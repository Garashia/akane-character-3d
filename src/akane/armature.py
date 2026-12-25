"""骨格・アクション・顔の制御を Blender に作る。"""
import bpy, math
import numpy as np
from mathutils import Matrix, Quaternion, Vector
from .core import *
from . import rig, anim


def make(B, parts, obs, coll):
    """アーマチュアを作り、各オブジェクトにモディファイアを付ける"""
    ad = bpy.data.armatures.new("AkaneRig")
    ob = bpy.data.objects.new("AkaneRig", ad)
    coll.objects.link(ob)
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.mode_set(mode="EDIT")
    for n, h, t, p in B:
        b = ad.edit_bones.new(n)
        b.head, b.tail = Vector(h * MM), Vector(t * MM)
        if p:
            b.parent = ad.edit_bones[p]
            b.use_connect = bool(np.allclose(ad.edit_bones[p].tail, b.head, atol=1e-5))
    bpy.ops.object.mode_set(mode="OBJECT")
    groups = {"体幹": ("Hips", "Spine", "Chest", "Neck", "Head", "Shoulder"), "腕": ("UpperArm", "LowerArm", "Hand"), "指": tuple(rig.JOINTS), "脚": ("UpperLeg", "LowerLeg", "Foot", "Toe"),
              "目": ("Eye",), "揺れもの": ("Hair", "Earring", "Bust"), "補助": ("ArmHalf", "LegHalf")}
    for g, keys in groups.items():
        c = ad.collections.new(g)
        for b in ad.bones:
            if b.name.startswith(keys):
                c.assign(b)
    ad.display_type = "STICK"; ob.show_in_front = True
    for n, o in obs.items():
        o.parent = ob
        m = o.modifiers.new("Armature", "ARMATURE"); m.object = ob
        o.modifiers.move(len(o.modifiers) - 1, 0)
    for pb in ob.pose.bones:
        pb.rotation_mode = "QUATERNION"
    return ob


def basis(ob, P):
    """Pose → {骨名: (回転 quaternion, 移動)}"""
    out = {}
    for pb in ob.pose.bones:
        M = np.array(pb.bone.matrix_local.to_3x3())
        R = P.R.get(pb.name)
        q = Matrix((M.T @ R @ M).tolist()).to_quaternion() if R is not None else Quaternion()
        out[pb.name] = (q, Vector((M.T @ (P.T * MM)).tolist()) if pb.name == "Hips" else None)
    return out


def apply(ob, P):
    for n, (q, l) in basis(ob, P).items():
        ob.pose.bones[n].rotation_quaternion = q
        if l is not None:
            ob.pose.bones[n].location = l


def rest(ob):
    for pb in ob.pose.bones:
        pb.rotation_quaternion = (1, 0, 0, 0); pb.location = (0, 0, 0)


def actions(ob, B, names=None):
    """クリップをアクションにする。動かない骨のカーブは作らない"""
    ob.animation_data_create()
    for name in names or anim.CLIPS:
        f, sec, loop, _ = anim.CLIPS[name]
        fr = anim.frames_of(name)
        rows = [basis(ob, anim.pose(name, t, B)) for _, t in fr]
        act = bpy.data.actions.new(name); act.use_fake_user = True
        ob.animation_data.action = act
        for pb in ob.pose.bones:
            q = np.array([list(r[pb.name][0]) for r in rows])
            for i in range(1, len(q)):
                if q[i] @ q[i - 1] < 0:
                    q[i] = -q[i]
            if np.abs(q - [1, 0, 0, 0]).max() > 1e-4 or pb.name in ("Hips", "Spine", "Chest", "Neck", "Head"):
                curve_set(act, ob, f'pose.bones["{pb.name}"].rotation_quaternion', q, pb.name)
            if pb.name == "Hips":
                curve_set(act, ob, 'pose.bones["Hips"].location', np.array([list(r["Hips"][1]) for r in rows]), "Hips")
        # 一度つなぎ直してスロットを骨格用に確定させる（しないと GLB に動きが書き出されない）
        ob.animation_data.action = None; ob.animation_data.action = act
        if act.slots:
            ob.animation_data.action_slot = act.slots[0]
        act["loop"] = bool(loop)
        if loop:
            act.use_cyclic = True
        act.frame_range  # noqa
    ob.animation_data.action = None
    rest(ob)


def curve_set(act, ob, path, A, group):
    n = len(A)
    for k in range(A.shape[1]):
        fc = act.fcurves.new(path, index=k, action_group=group)
        fc.keyframe_points.add(n)
        co = np.empty(n * 2); co[::2] = np.arange(n); co[1::2] = A[:, k]
        fc.keyframe_points.foreach_set("co", co)
        fc.keyframe_points.foreach_set("interpolation", [1] * n)               # LINEAR
        fc.update()


def controls(ob, obs):
    """顔: リグの「顔」プロパティ 1 つで全部品の同名シェイプキーを動かす。足: IK を入切できる"""
    keys = []
    for o in obs.values():
        if o.data.shape_keys:
            keys += [k.name for k in o.data.shape_keys.key_blocks if k.name != "Basis" and k.name not in keys]
    for k in keys:
        p = f"face_{k}"
        ob[p] = 0.0
        ob.id_properties_ui(p).update(min=0.0, max=1.0, soft_min=0.0, soft_max=1.0, description=f"表情 {k}")
    for o in obs.values():
        if not o.data.shape_keys:
            continue
        for kb in o.data.shape_keys.key_blocks:
            if kb.name == "Basis":
                continue
            d = kb.driver_add("value").driver
            d.type = "SUM"
            v = d.variables.new(); v.name = "v"; v.type = "SINGLE_PROP"
            v.targets[0].id = ob; v.targets[0].data_path = f'["face_{kb.name}"]'
    ob["IK_feet"] = 0.0
    ob.id_properties_ui("IK_feet").update(min=0.0, max=1.0, description="1 で足を IK 制御")
    coll = ob.users_collection[0]
    for t in "LR":
        e = bpy.data.objects.new(f"IK_Foot_{t}", None)
        e.empty_display_type = "CUBE"; e.empty_display_size = .05
        e.location = ob.data.bones[f"Foot_{t}"].head_local
        coll.objects.link(e)
        pole = bpy.data.objects.new(f"IK_Knee_{t}", None)
        pole.empty_display_type = "SPHERE"; pole.empty_display_size = .03
        pole.location = ob.data.bones[f"LowerLeg_{t}"].head_local + Vector((0, -.5, 0))
        coll.objects.link(pole)
        c = ob.pose.bones[f"LowerLeg_{t}"].constraints.new("IK")
        c.target, c.pole_target, c.chain_count, c.pole_angle = e, pole, 2, math.radians(-90)
        d = c.driver_add("influence").driver
        d.type = "SUM"; v = d.variables.new(); v.type = "SINGLE_PROP"; v.targets[0].id = ob; v.targets[0].data_path = '["IK_feet"]'
    return keys
