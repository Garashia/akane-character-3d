"""着せ替えを .blend に組み込む。リグの「outfit」の番号を変えると、服・体の隠す所・背の高さがそろって切り替わる。"""
import json, os, pickle
import bpy
import numpy as np
from mathutils import Matrix, Vector
from .core import *
from . import blend as B, rig, anim, armature, cloth, wardrobe as R
from .params import P as FP

STEP = 2                                                         # 布の動きは、2 コマ（1/15 秒）ごとにキーを打つ
MAT = ("color", "shade", "thr", "soft", "rim", "spec", "nstr", "double", "alpha")


# ------------------------------------------------------------------ 布の動き
def bake(name):
    """布の骨の動きを、全部の動きについて計算して .cache に置く"""
    r = R.load(name); BN = rig.bones() + cloth.bones() + cloth.extra(); sl = any("Sleeve_L" in q["mesh"].W for q in r["parts"]); jobs = []; clips = list(anim.CLIPS)
    if not r["skirt"] and not sl:
        return
    for c in clips:
        n = len(anim.frames_of(c)) - 1; loop = anim.CLIPS[c][2]; jobs.append(([anim.pose(c, k / n, BN) for k in range(n if loop else n + 1)], 1 / anim.FPS, loop))
    cloth.Dress(dict(r["skirt"], floor=cloth.ground(clips, r["lift"])) if r["skirt"] else None, sl).many(jobs)
    names = ([b[0] for b in cloth.bones()] if r["skirt"] else []) + ([b[0] for b in cloth.extra()] if sl else []); out = {}
    for c, (ps, _, loop) in zip(clips, jobs):
        ps = ps + ps[:1] if loop else ps; ix = sorted({*range(0, len(ps), STEP), len(ps) - 1}); out[c] = (np.array(ix), np.array([[ps[i].R[n] for n in names] for i in ix]).astype(np.float32))
    pickle.dump((names, out), open(path(".cache", f"cloth_{name}.pkl"), "wb"))


def quats(R_):
    """回転行列 [..., 3, 3] → 四元数 (w, x, y, z)"""
    from scipy.spatial.transform import Rotation
    q = Rotation.from_matrix(R_.reshape(-1, 3, 3)).as_quat()[:, [3, 0, 1, 2]].reshape(*R_.shape[:-2], 4)
    for i in range(1, len(q)):
        q[i] *= np.where((q[i] * q[i - 1]).sum(-1) < 0, -1, 1)[..., None]
    return q


def cloth_actions(arm, r):
    names, clips = pickle.load(open(path(".cache", f"cloth_{r['id']}.pkl"), "rb")); M = np.array([np.array(arm.data.bones[n].matrix_local.to_3x3()) for n in names])
    for c, (ix, R_) in clips.items():
        q = np.round(quats(M.transpose(0, 2, 1) @ R_ @ M) * 8192) / 8192; act = bpy.data.actions.new(f"布_{r['id']}_{c}"); act.use_fake_user = True; arm.animation_data.action = act
        for j, n in enumerate(names):
            for k in range(4):
                fc = act.fcurves.new(f'pose.bones["{n}"].rotation_quaternion', index=k, action_group=n); fc.keyframe_points.add(len(ix)); co = np.empty(len(ix) * 2); co[::2] = ix; co[1::2] = q[:, j, k]
                fc.keyframe_points.foreach_set("co", co); fc.keyframe_points.foreach_set("interpolation", [1] * len(ix)); fc.update()
        arm.animation_data.action = None


# ------------------------------------------------------------------ 組み立て
def drive(owner, prop, arm, expr):
    d = owner.driver_add(prop).driver; d.type = "SCRIPTED"; v = d.variables.new(); v.name = "o"; v.type = "SINGLE_PROP"; v.targets[0].id = arm; v.targets[0].data_path = '["outfit"]'; d.expression = expr


def visible(ob, arm, ids):
    """服の番号が ids のどれかのときだけ見せる"""
    e = "not(" + " or ".join(f"o=={i}" for i in ids) + ")"
    for p in ("hide_viewport", "hide_render"):
        drive(ob, p, arm, e)


def add_bones(arm):
    bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode="EDIT"); ad = arm.data
    for n, h, t, p in cloth.bones() + cloth.extra():
        b = ad.edit_bones.new(n); b.head, b.tail = Vector(np.asarray(h) * MM), Vector(np.asarray(t) * MM); b.parent = ad.edit_bones[p]; b.use_connect = p.startswith("Skirt")
    bpy.ops.object.mode_set(mode="OBJECT")
    for g, k in (("スカート", "Skirt"), ("たもと", "Sleeve")):
        c = ad.collections.new(g); c.is_visible = False
        for b in ad.bones:
            if b.name.startswith(k):
                c.assign(b)
    for pb in arm.pose.bones:
        pb.rotation_mode = "QUATERNION"


def skin_to(ob, m, arm):
    for b, w in m.W.items():
        vg = ob.vertex_groups.new(name=b); w = np.asarray(w)
        for v in np.unique(np.round(w[w > .004], 3)):                                       # 同じ重さの頂点はまとめて入れる
            vg.add(np.where(np.round(w, 3) == v)[0].tolist(), float(v), "REPLACE")
    ob.parent = arm; a = ob.modifiers.new("Armature", "ARMATURE"); a.object = arm; ob.modifiers.move(len(ob.modifiers) - 1, 0)


def tint_nodes(m, color):
    """服の絵 × 布地の色。絵の A が大きい所だけに「布地の色」が掛かる（toon.js の TINT と同じ式）"""
    N, L = m.node_tree.nodes, m.node_tree.links; t = N["BaseTex"]; t.image.colorspace_settings.name = "Non-Color"; t.image.alpha_mode = "CHANNEL_PACKED"; to = [k.to_socket for k in t.outputs["Color"].links]
    c = N.new("ShaderNodeRGB"); c.name = c.label = "布地の色"; c.location = (-700, 420); c.outputs[0].default_value = (*srgb(color), 1)      # sRGB のままの値で掛け、最後にリニアへ直す
    f = N.new("ShaderNodeMapRange"); f.location = (-520, 60); f.inputs["From Min"].default_value = .5; f.inputs["From Max"].default_value = 1
    x = N.new("ShaderNodeMix"); x.data_type = "RGBA"; x.location = (-340, 420); x.inputs["A"].default_value = (1, 1, 1, 1)
    k = N.new("ShaderNodeVectorMath"); k.operation = "SCALE"; k.location = (-160, 260); k.inputs["Scale"].default_value = R.K
    y = N.new("ShaderNodeVectorMath"); y.operation = "MULTIPLY"; y.location = (0, 300); g = N.new("ShaderNodeGamma"); g.location = (160, 300); g.inputs["Gamma"].default_value = 2.2; t.location = (-700, 200)
    L.new(t.outputs["Alpha"], f.inputs["Value"]); L.new(f.outputs["Result"], x.inputs["Factor"]); L.new(c.outputs[0], x.inputs["B"]); L.new(t.outputs["Color"], k.inputs[0]); L.new(k.outputs[0], y.inputs[0]); L.new(x.outputs["Result"], y.inputs[1]); L.new(y.outputs[0], g.inputs["Color"])
    for s in to:
        L.new(g.outputs[0], s)


def body(arm, coll, D):
    """素体。服ごとに、隠す頂点のグループと、引っ込める形状キーを持つ"""
    _, _, parts = R.body_cached(); n = len(D)
    for name, m in parts.items():
        mn, mt, lw, lc = R.BODY_MAT[name]; mt = dict(mt)
        if mt["color"] is None:
            mt.update(color=FP.skin, shade=FP.skin_shade)
        N = m.N if m.N is not None else vertex_normals(m.V, m.F); m.N = N; m.keys = {}
        for r in D:
            h = r["hide"][name].astype(float)
            if h.max() > 0:
                m.keys[f"fit_{r['id']}"] = -N * (h * R.UNIT * MM)[:, None]
        o = B.to_object(m, B.material(mn, **{k: v for k, v in mt.items() if k in MAT}), coll, outline=lw * MM if lw else None, line=B.line_material("AK_Line_" + name, lc) if lw else None); visible(o, arm, range(1, n + 1)); keys = o.data.shape_keys.key_blocks if o.data.shape_keys else {}
        for i, r in enumerate(D, 1):
            if f"fit_{r['id']}" in keys:
                kb = keys[f"fit_{r['id']}"]; kb.slider_max = 1; drive(kb, "value", arm, f"o=={i}")
            off = r["hide"][name] == 255
            if off.any():                                        # まわりの面が全部消える頂点だけを消す
                keep = np.zeros(len(off), bool)
                for f in m.F:
                    f = list(f)
                    if not off[f].all():
                        keep[f] = True
                g = o.vertex_groups.new(name=f"hide_{r['id']}"); g.add(np.where(~keep)[0].tolist(), 1.0, "REPLACE"); q = o.modifiers.new(f"隠す {r['label']}", "MASK"); q.vertex_group = g.name; q.invert_vertex_group = True; q.show_expanded = False
                for p in ("show_viewport", "show_render"):
                    drive(q, p, arm, f"o=={i}")
        while o.modifiers.find("Outline") not in (-1, len(o.modifiers) - 1):               # 輪郭線は最後に付ける
            o.modifiers.move(o.modifiers.find("Outline"), len(o.modifiers) - 1)
        skin_to(o, m, arm)


def outfit(arm, coll, r, i):
    c = B.collection(f"{i:02d} {r['label']}", coll)
    for q in r["parts"]:
        m, mt, n = q["mesh"], q["mat"], f"{r['id']}_{q['name']}"; m.name = n; m.keys = {}; m.M = [0] * len(m.F); d = path("web", "public", "model", "wear", n)
        mat = B.material("AK_" + n, tex=d + ".webp", normal=d + "_n.webp" if q["nrm"] else None, **{k: v for k, v in mt.items() if k in MAT}); tint_nodes(mat, mt.get("color", "#ffffff"))
        o = B.to_object(m, mat, c, outline=q["lw"] * MM if q["lw"] else None, line=B.line_material("AK_Line_" + n, q["line"]) if q["lw"] else None); o["part"] = q["name"]; visible(o, arm, [i]); skin_to(o, m, arm)


def plain(x):
    """JSON に書ける形にする"""
    return {k: np.round(v, 3).tolist() if isinstance(v, (np.ndarray, list, tuple)) else float(v) for k, v in x.items() if k != "floor"} if x else None


def texts():
    """.blend の中に入れるスクリプト"""
    f = lambda n: open(path("src", "akane", n), encoding="utf8").read(); return {"着せ替え.py": f("panel.py"), "記録の読みこみ.py": f("take.py"), "布の計算.py": cloth.embed()}


def build(arm, root):
    """開いている .blend へ、素体と全部の服を足す"""
    D = [R.load(n) for n in R.NAMES]; add_bones(arm); top = B.collection("Wardrobe", root)
    arm["outfit"] = 0; arm.id_properties_ui("outfit").update(min=0, max=len(D), soft_min=0, soft_max=len(D), description="服の番号  0: Tシャツとジーンズ  " + "  ".join(f"{i}: {r['label']}" for i, r in enumerate(D, 1)))
    shoes = [0] + [i for i, r in enumerate(D, 1) if "Akane_Shoes" in r["info"].get("base", [])]
    for n in ("Akane_Shirt", "Akane_Jeans", "Akane_Arms", "Akane_Ankles", "Akane_Neck", "Akane_Shoes"):
        visible(bpy.data.objects[n], arm, shoes if n == "Akane_Shoes" else [0])
    body(arm, B.collection("素体", top), D)
    for i, r in enumerate(D, 1):
        outfit(arm, top, r, i)
    d = arm.driver_add("delta_location", 2).driver; d.type = "SCRIPTED"; arm["sit"] = 0; arm.id_properties_ui("sit").update(min=0, max=1, description="座っている間は 1（履き物の厚みの分を上げない）")
    for k, p in (("o", "outfit"), ("s", "sit")):                 # 履き物の厚みの分、体の高さを合わせる
        v = d.variables.new(); v.name = k; v.type = "SINGLE_PROP"; v.targets[0].id = arm; v.targets[0].data_path = f'["{p}"]'
    d.expression = "(1 - s) * (" + (" + ".join(f"(o=={i})*{r['lift'] * MM:.5f}" for i, r in enumerate(D, 1) if abs(r["lift"]) > .01) or "0") + ")"
    arm.animation_data_create()
    for r in D:
        if os.path.exists(path(".cache", f"cloth_{r['id']}.pkl")):
            cloth_actions(arm, r)
    armature.rest(arm)
    arm["wardrobe"] = json.dumps([dict(id="casual", label="Tシャツとジーンズ", tints={}, kneel=False)] + [dict(id=r["id"], label=r["label"], tints=r["tints"], kneel=r["kneel"], skirt=plain(r["skirt"]), sleeves=any("Sleeve_L" in q["mesh"].W for q in r["parts"]), base={q["name"]: q["mat"].get("color", "#ffffff") for q in r["parts"]}) for r in D], ensure_ascii=False)
    arm["clips"] = json.dumps({n: dict(n=len(anim.frames_of(n)) - 1, loop=bool(l)) for n, (_, s, l, _) in anim.CLIPS.items()}, ensure_ascii=False)
    for n, src in texts().items():
        t = bpy.data.texts.new(n); t.write(src); t.use_module = n == "着せ替え.py"
