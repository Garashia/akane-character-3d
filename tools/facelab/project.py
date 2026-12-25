"""設定画をカメラからレイで飛ばし、実際のメッシュの上に貼って確かめる（投影マッピング）。

    python tools/facelab/project.py eye            部品シートの正面の目を貼り、左右から見る
    python tools/facelab/project.py eye --part     目・まつ毛の部品も表示して重なりを見る

貼った画像を斜めから見た形が、部品シートの斜めの絵と同じになれば、その面の向きと丸みは正しい。
目頭・目尻の奥行きは、左右を向いた絵のずれからも逆算して、モデルの面と数値で比べる。
設定画を含む画像は private_compare/project/ に出し、Git には入れない。
"""
import os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, "src"))
import numpy as np

# 部品シートの目頭・目尻の x (px)。各コマ [画面左の目の目尻, 目頭, 画面右の目の目頭, 目尻]
EYE_MARK = {0: (464, 589, 670, 794), 1: (75, 212, 285, 356), -1: (901, 971, 1045, 1185)}
SHEET = dict(cx=629.2, cy=624.0, k=.360, z=1546.7)                # 正面のコマ: 虹彩の中心をモデルに合わせる


def measure():
    """左右を向いたコマでの目頭・目尻のずれから、絵が前提にしている目の面の角度を求める"""
    f = np.array(EYE_MARK[0], float)
    xi, xo = (f[2] - f[1]) / 2, (f[3] - f[0]) / 2
    out = []
    for s in (1, -1):
        m = np.array(EYE_MARK[s], float)
        hi, ho = (m[2] - m[1]) / 2, (m[3] - m[0]) / 2
        th = np.arccos((hi + ho) / (xi + xo))                      # 顔の回転角
        d = ((m[1] + m[2]) - (m[0] + m[3])) / 2 * s / np.sin(th)   # 目頭が目尻より前にある量 (px)
        out.append((np.degrees(th), np.degrees(np.arctan2(d, xo - xi))))
    return np.mean(out, 0), out


def model_angle(sk):
    P = sk.on_face(np.array([[19.4, 1541.0], [56.6, 1542.8]]), 0.0)
    return float(np.degrees(np.arctan2(P[1, 1] - P[0, 1], P[1, 0] - P[0, 0])))


def project(name, part=False):
    import bpy
    from mathutils import Vector
    from mathutils.bvhtree import BVHTree
    from PIL import Image
    from akane import blend as B
    from akane.head import Skull
    (yaw, want), each = measure()
    print(f"シートの顔の向き {yaw:.1f}°  シートの目の面 {want:.1f}°（左右 {each[0][1]:.1f} / {each[1][1]:.1f}）  モデルの目の面 {model_angle(Skull()):.1f}°")
    bpy.ops.wm.open_mainfile(filepath=os.path.join(ROOT, "versions", "v2.0_02_face.blend"))
    dg = bpy.context.evaluated_depsgraph_get()
    V, F = [], []
    for o in bpy.data.objects:                                       # レイを当てる相手: 顔と白目
        if o.type == "MESH" and (o.name == "Akane_Head" or "Sclera" in o.name):
            n = len(V)
            V += [o.matrix_world @ v.co for v in o.data.vertices]
            F += [tuple(n + i for i in p.vertices) for p in o.data.polygons]
    tree = BVHTree.FromPolygons(V, F)
    ref = np.asarray(Image.open(os.path.join(ROOT, "refs", "parts", name + ".png")).convert("RGB")) / 255.0
    S = SHEET
    xs, ys = np.arange(424, 834), np.arange(560, 690)
    P, C, idx = [], [], -np.ones((len(ys), len(xs)), int)
    for i, y in enumerate(ys):
        for j, x in enumerate(xs):
            X, Z = (x - S["cx"]) * S["k"] / 1000, (S["z"] - (y - S["cy"]) * S["k"]) / 1000
            h = tree.ray_cast(Vector((X, -.4, Z)), Vector((0, 1, 0)))
            if h[0] is not None and h[0].y < 0:
                idx[i, j] = len(P); P.append((h[0].x, h[0].y - .0004, h[0].z)); C.append(ref[y, x])
    P = np.array(P)
    q = np.stack([idx[:-1, :-1], idx[1:, :-1], idx[1:, 1:], idx[:-1, 1:]], -1).reshape(-1, 4)
    q = q[(q >= 0).all(1)]
    q = q[np.ptp(P[:, 1][q], 1) < .003]                             # 前後に飛んでいる面は貼らない
    me = bpy.data.meshes.new("Projected"); me.from_pydata([tuple(p) for p in P], [], [tuple(int(k) for k in f) for f in q])
    at = me.color_attributes.new("Col", "FLOAT_COLOR", "POINT")
    lin = np.where(np.array(C) <= .04045, np.array(C) / 12.92, ((np.array(C) + .055) / 1.055) ** 2.4)
    at.data.foreach_set("color", np.hstack([lin, np.ones((len(lin), 1))]).astype(np.float32).ravel())
    ob = bpy.data.objects.new("Projected", me); bpy.context.scene.collection.objects.link(ob)
    m = bpy.data.materials.new("Projected"); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links
    N.clear(); a = N.new("ShaderNodeAttribute"); a.attribute_name = "Col"; e = N.new("ShaderNodeEmission"); o = N.new("ShaderNodeOutputMaterial")
    L.new(a.outputs["Color"], e.inputs["Color"]); L.new(e.outputs[0], o.inputs["Surface"]); me.materials.append(m)
    W, H = 410, 190
    B.setup_render((W, H), 8, bg="#ffffff")
    out = os.path.join(ROOT, "private_compare", "project"); os.makedirs(out, exist_ok=True)
    sheet = Image.fromarray((ref * 255).astype(np.uint8))
    rows = [("絵", None), ("貼り付け", True), ("モデル", False)]
    im = Image.new("RGB", (W * 3, H * 3), "white")
    names = {o.name: o for o in bpy.data.objects if o.type == "MESH"}
    for r, (_, pr) in enumerate(rows):
        for c, (az, cx) in enumerate(((yaw, 205), (0, 629), (-yaw, 1050))):
            if pr is None:
                im.paste(sheet.crop((cx - W // 2, 628 - H // 2, cx + W // 2, 628 + H // 2)), (c * W, r * H)); continue
            for n, o in names.items():
                eye = any(k in n for k in ("Eye", "Lash"))
                o.hide_render = (n == "Projected") != pr if n == "Projected" else (pr and eye and "Sclera" not in n and not part)
            f = os.path.join(out, "_t.png")
            B.shot(f, azimuth=az, target=(0, -.058, 1.5453), scale=W * S["k"] / 1000)
            im.paste(Image.open(f), (c * W, r * H)); os.remove(f)
    im = im.resize((W * 6, H * 6), 3); im.save(os.path.join(out, name + ".png"))


if __name__ == "__main__":
    a = [x for x in sys.argv[1:] if not x.startswith("--")] or ["eye"]
    import bpy                                                      # noqa: F401  mathutils より先に読む
    project(a[0], "--part" in sys.argv)
