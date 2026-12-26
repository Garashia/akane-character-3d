# あかねの着せ替えパネル（.blend の中に入っているスクリプト）
#
# 使い方: 3D ビューで N キー → 「あかね」タブ。服・色・動きを選ぶだけ。
# タブが出ないときは、この画面の ▶（スクリプトを実行）を 1 回押す。
# スクリプトを使わなくても、リグ AkaneRig のカスタムプロパティ「outfit」の数字を変えれば服は替わる。
import json
import bpy

FACE = {"Sit": "すわる", "Seiza": "正座", "Idle": "立つ", "Walk": "歩く", "Run": "走る", "Jump": "跳ぶ", "Fall": "落ちる", "Land": "着地", "Wave": "手をふる", "Cheer": "やったー", "Bow": "おじぎ",
        "Think": "かんがえる", "Stretch": "のびー", "Dance": "おどる"}


def rig():
    return bpy.data.objects.get("AkaneRig")


def wear_list():
    return json.loads(rig()["wardrobe"])


def play(clip, scene=None):
    """動きを選ぶ。布の揺れは、その服のために計算ずみの動きを NLA で重ねる"""
    r = rig(); s = scene or bpy.context.scene; clips = json.loads(r["clips"]); w = wear_list()[r["outfit"]]
    if clip in ("Sit", "Seiza"):                                 # スカートの服は正座
        clip = "Seiza" if w["kneel"] else "Sit"
    ad = r.animation_data or r.animation_data_create()
    for t in [t for t in ad.nla_tracks if t.name == "布"]:
        ad.nla_tracks.remove(t)
    for b in r.pose.bones:
        b.rotation_quaternion = (1, 0, 0, 0); b.location = (0, 0, 0)
    a = bpy.data.actions[clip]; ad.action = a
    if a.slots:
        ad.action_slot = a.slots[0]
    c = bpy.data.actions.get(f"布_{w['id']}_{clip}")
    if c:
        t = ad.nla_tracks.new(); t.name = "布"; k = t.strips.new(c.name, 0, c); k.extrapolation = "HOLD"
        if c.slots:
            k.action_slot = c.slots[0]
    s.frame_start, s.frame_end = 0, clips[clip]["n"] - (1 if clips[clip]["loop"] else 0); r["motion"] = clip; r["sit"] = int(clip in ("Sit", "Seiza")); r.update_tag()


def dress(i, scene=None):
    """服を替える。i は番号"""
    r = rig(); r["outfit"] = int(i); r.update_tag()
    if r.get("motion"):
        play(r["motion"], scene)


def paint(name):
    """布地の色を替える"""
    w = wear_list()[rig()["outfit"]]; t = w["tints"][name]
    for p, base in w["base"].items():
        m = bpy.data.materials.get(f"AK_{w['id']}_{p}"); n = m and m.node_tree.nodes.get("布地の色")
        if n:
            h = t.get(p, base).lstrip("#"); n.outputs[0].default_value = (*(int(h[k:k + 2], 16) / 255 for k in (0, 2, 4)), 1)


class AKANE_OT_dress(bpy.types.Operator):
    bl_idname = "akane.dress"; bl_label = "服を替える"; bl_options = {"REGISTER", "UNDO"}
    index: bpy.props.IntProperty()

    def execute(self, context):
        dress(self.index, context.scene); return {"FINISHED"}


class AKANE_OT_play(bpy.types.Operator):
    bl_idname = "akane.play"; bl_label = "動きを選ぶ"; bl_options = {"REGISTER", "UNDO"}
    clip: bpy.props.StringProperty()

    def execute(self, context):
        play(self.clip, context.scene); return {"FINISHED"}


class AKANE_OT_paint(bpy.types.Operator):
    bl_idname = "akane.paint"; bl_label = "色を替える"; bl_options = {"REGISTER", "UNDO"}
    tint: bpy.props.StringProperty()

    def execute(self, context):
        paint(self.tint); return {"FINISHED"}


class AKANE_PT_panel(bpy.types.Panel):
    bl_label = "着せ替え"; bl_idname = "AKANE_PT_panel"; bl_space_type = "VIEW_3D"; bl_region_type = "UI"; bl_category = "あかね"

    @classmethod
    def poll(cls, context):
        return rig() is not None and "wardrobe" in rig()

    def draw(self, context):
        r, L, y = rig(), wear_list(), self.layout; g = y.box(); g.label(text="服"); g = g.column(align=True)
        for i, w in enumerate(L):
            g.operator("akane.dress", text=w["label"], depress=r["outfit"] == i).index = i
        if L[r["outfit"]]["tints"]:
            g = y.box(); g.label(text="色"); g = g.grid_flow(columns=3, align=True)
            for n in L[r["outfit"]]["tints"]:
                g.operator("akane.paint", text=n).tint = n
        g = y.box(); g.label(text="動き"); g = g.grid_flow(columns=2, align=True)
        for n in json.loads(r["clips"]):
            if n != "Seiza":
                g.operator("akane.play", text=FACE.get(n, n), depress=r.get("motion") in ((n, "Seiza") if n == "Sit" else (n,))).clip = n


CLASSES = (AKANE_OT_dress, AKANE_OT_play, AKANE_OT_paint, AKANE_PT_panel)


def register():
    for c in CLASSES:
        old = getattr(bpy.types, c.__name__, None)
        if old:
            bpy.utils.unregister_class(old)
        bpy.utils.register_class(c)


if __name__ in ("__main__", "着せ替え", "着せ替え.py"):
    register()
