"""制作の記録のページ (web/gallery) に載せる、もらった絵と今のモデルを突き合わせた画像を作る。

    python tools/gallery_refs.py              全部（4 つずつ同時に）
    python tools/gallery_refs.py face trace   一部だけ

  face     9 方向の顔の絵と、正面・斜め・横の見比べ（ref_* = 絵、now_* = モデル）、半透明の重ねと線の差
  parts    部品シート 6 枚と表情シート 2 枚の見比べ
  skull    髪のない頭部図（5 方向、25 方向）と、輪郭の重ね
  turn     全身図の切り抜き、色による部位分け、輪郭の幅、8 方向の重ね
  points   顔の絵から読み取った位置と、色を拾った場所
  project  目の絵を光線で顔へ貼る投影
  trace    絵の上でなぞった線（耳、口、まぶた、まつげ、髪）と、立体に載せた毛束
  ear      耳の高さの絵と網目
  xy       XY ツールの画面
  shape    形の決め方の図（目へ寄せる重み、距離関数の断面、網目の緩和）
  unwrap   顔の絵の展開
  weight   骨の効き方（指、ひざ）

もらった絵が refs/ に必要。出力は web/gallery/img/。絵とモデルの画角は tools/facelab/ の値でそろえる。
9 方向のモデル側（ref_heads_3d.webp）は cd web && node test/shots.mjs sheet で撮る。
"""
import os, subprocess, sys, tempfile, warnings
warnings.filterwarnings("ignore")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path[:0] = [os.path.join(ROOT, "tools", "facelab"), os.path.join(ROOT, "src"), os.path.join(ROOT, "tools")]
import numpy as np
from PIL import Image, ImageDraw

OUT, REFS, PC = os.path.join(ROOT, "web", "gallery", "img"), os.path.join(ROOT, "refs"), os.path.join(ROOT, "private_compare")
RED, BLUE, GOLD, INK = (214, 40, 70), (30, 100, 220), (214, 140, 20), (70, 48, 58)
ref = lambda n: Image.open(os.path.join(REFS, n)).convert("RGB")
tool = lambda *a, **k: subprocess.run([sys.executable, *(os.path.join(ROOT, "tools", "facelab", a[0]), *a[1:])], check=True, stdout=subprocess.DEVNULL, cwd=ROOT, **k)


def save(name, im, w=0, q=86):
    im = im.convert("RGB")
    if w and im.width != w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    p = os.path.join(OUT, name + ".webp"); im.save(p, quality=q, method=6); print(name, im.size, os.path.getsize(p) // 1024, "KB", flush=True)


# ---------------------------------------------------------------- 顔
def face():
    import facelab as F
    save("ref_heads", ref("heads.png")); R = os.path.join(ROOT, "facelab", "ref"); os.makedirs(R, exist_ok=True)         # 試作の一覧のページでも、元の絵と見比べられるように
    with tempfile.TemporaryDirectory() as d:
        tool("render.py", d, env={**os.environ, "AKANE_FACE": os.path.join(ROOT, "src", "akane", "face_params.json")})
        for n in F.VIEWS:
            a, b = F.ref_view(n), Image.open(os.path.join(d, n + ".png")).convert("RGB")
            save("ref_" + n, a); save("now_" + n, b); a.resize((720, 720), Image.LANCZOS).save(os.path.join(R, n + ".jpg"), quality=90)
            if n == "front":
                save("fig_over_blend", Image.blend(a, b, .5), 760); save("fig_over_edge", F.edge_overlay(a, b), 760)


# ---------------------------------------------------------------- 部品シートと表情シート
def parts():
    import parts as P
    names = list(P.PARTS) + list(P.EXPR)
    tool("parts.py", *names)
    for n in names:
        im = Image.open(os.path.join(PC, "parts", n + ".png")).convert("RGB"); w = (im.width - 12) // 2
        a = np.array(im.crop((0, 0, w, im.height))); m = a.max(-1); a[m.mean(1) < 40] = 255; a[:, m.mean(0) < 40] = 255       # シートの外にはみ出した黒い帯を白へ
        save("ref_" + n, Image.fromarray(a), 1000); save("now_" + n, im.crop((w + 12, 0, w * 2 + 12, im.height)), 1000)


# ---------------------------------------------------------------- 髪のない頭
def skull():
    ps = [subprocess.Popen([sys.executable, os.path.join(ROOT, "tools", "facelab", n)], stdout=subprocess.DEVNULL, cwd=ROOT) for n in ("skull.py", "skull25.py")]
    assert not any(p.wait() for p in ps)
    save("ref_head5", ref("parts/head.png"), 1400); save("fig_over_head5", Image.open(os.path.join(PC, "skull.png")), 1400)
    save("ref_head25", ref("parts/head25.png"), 1000); save("fig_over_head25", Image.open(os.path.join(PC, "skull25.png")), 1000)


# ---------------------------------------------------------------- 全身図
def turn():
    import json, bpy
    import measure as M
    from akane import armature, blend as B
    data = json.load(open(os.path.join(ROOT, "analysis", "measurements.json"))); k = data["m_per_px_turn"]
    im = M.load("turnaround.png"); save("ref_turn", ref("turnaround.png"))
    x0, y0, x1, y1 = M.TURN[0]; c = im[y0:y1, x0:x1]; m = M.silhouette(c); p = M.part_masks(c, m); Z = 3
    big = lambda a: Image.fromarray(a.astype(np.uint8)).resize((a.shape[1] * Z, a.shape[0] * Z), Image.LANCZOS)
    from scipy.ndimage import binary_erosion
    naive = c.min(2) >= 246; q = c.copy(); q[naive] = (120, 170, 235); save("fig_turn_1", big(q), 520)       # 白をすべて背景とみなすと、シャツに穴があく
    q = c.copy(); q[~m] = (120, 170, 235); save("fig_turn_2", big(q), 520)
    q = np.full(c.shape, 255.0); q[m] = (214, 206, 210)
    for n, col in (("shirt", (150, 178, 214)), ("jeans", (62, 84, 140)), ("skin", (240, 182, 160)), ("hair", (196, 62, 84))): q[p[n]] = col
    save("fig_turn_3", big(q), 520)
    a = big(c * .45 + 255 * .55); d = ImageDraw.Draw(a); d0 = data["turnaround"]["0"]; import facelab as F
    e = np.argwhere(m & ~binary_erosion(m, iterations=1)); [d.rectangle((x * Z, y * Z, x * Z + Z, y * Z + Z), fill=RED) for y, x in e]
    for z in (1555, 1330, 1060, 750, 480, 130):                                                              # 高さ mm。その行の区間の幅を mm で書く
        y = round(d0["sole"] - z / 1000 / k); r = d0["runs"][str(y)]
        for u, v in r: d.line((u * Z, y * Z, v * Z, y * Z), fill=BLUE, width=4)
        u, v = max(r, key=lambda t: t[1] - t[0]); d.text((x1 - x0) * Z and (min(max(r)[1] * Z + 10, (x1 - x0) * Z - 120), y * Z - 14), f"{(v - u) * k * 1000:.0f} mm", fill=BLUE, font=F.font(28), stroke_width=4, stroke_fill="white")
    save("fig_turn_4", a, 520)
    # 8 方向の重ね: 灰 = 重なり、赤 = 絵だけ、青 = モデルだけ
    bpy.ops.wm.open_mainfile(filepath=os.path.join(ROOT, "model", "Akane.blend")); B.setup_render((560, 960), 1, bg=None); armature.rest(bpy.data.objects["AkaneRig"])
    px = 1.8 / 960; H = []
    with tempfile.TemporaryDirectory() as t:
        for a in M.TURN:
            f = os.path.join(t, "s.png"); B.shot(f, azimuth=a, target=(0, 0, .84), scale=1.8); r = np.asarray(Image.open(f))[:, :, 3] > 100
            d = data["turnaround"][str(a)]; rows = {int(y): v for y, v in d["runs"].items()}; cx = np.mean([(v[0][0] + v[-1][1]) / 2 for v in rows.values() if v]); g = np.zeros_like(r)
            for y in range(960):
                for u, v in rows.get(int(round(d["sole"] - (.84 + (480 - y - .5) * px) / k)), []):
                    g[y, max(int(round((u - cx) * k / px + 280)), 0):int(round((v + 1 - cx) * k / px + 280))] = True
            _, s = max((float((np.roll(g, s, 1) & r).sum() / (np.roll(g, s, 1) | r).sum()), s) for s in range(-40, 41)); g = np.roll(g, s, 1)
            o = np.full((960, 560, 3), 255, np.uint8); o[g & r] = (226, 218, 222); o[g & ~r] = (225, 80, 90); o[~g & r] = (80, 115, 225); H.append(o[20:950, 60:500])
    save("fig_over_turn", Image.fromarray(np.vstack([np.hstack(H[:4]), np.hstack(H[4:])])), 1200)


# ---------------------------------------------------------------- 読み取った 30 の数字と、色を拾った所
def points():
    import facelab as F
    im = F.ref_view("front"); Z = 2; box = (130, 190, 870, 930); base = Image.blend(im, Image.new("RGB", im.size, "white"), .35).crop(box).resize((740 * Z, 740 * Z), Image.BICUBIC)
    T = lambda x, z: tuple((v - o) * Z for v, o in zip(F.px(x, z), box)); R, a = F.REF, base.copy(); d = ImageDraw.Draw(a); n = 0
    def dot(x, z, col, r=9): u, v = T(x, z); d.ellipse((u - r, v - r, u + r, v + r), fill=col, outline="white", width=3)
    for g, col in (("lid_up", RED), ("lid_lo", BLUE), ("brow", GOLD), ("chin", (40, 140, 90))):
        P = [(float(x), z) for x, z in R[g].items()]; n += len(P)
        for s in (1, -1): d.line([T(s * x, z) for x, z in P], fill=col, width=4); [dot(s * x, z, col) for x, z in P]
    i, m = R["iris"], R["mouth"]; n += len(i) + len(m); print("読み取った値", n)
    for s in (1, -1):
        (u, v), r = T(s * i["x"], i["z"]), i["r"] * F.RES / 200 * Z; d.ellipse((u - r, v - r, u + r, v + r), outline=(130, 70, 190), width=5); dot(s * i["x"], i["z"], (130, 70, 190)); dot(s * m["corner_x"], m["corner_z"], INK)
    dot(0, m["top"], INK); dot(0, m["bottom"], INK); save("fig_points", a, 760)
    a = base.copy(); d = ImageDraw.Draw(a); f = F.font(26)
    for k, (name, P) in enumerate(R["patch"].items(), 1):
        for x, z in P:
            u, v = T(x, z); d.ellipse((u - 17, v - 17, u + 17, v + 17), fill="white", outline=INK, width=3); d.text((u, v), str(k), fill=INK, font=f, anchor="mm")
    save("fig_patch", a, 900)


# ---------------------------------------------------------------- 光線で貼る投影
def project():
    tool("project.py", "eye")
    im = Image.open(os.path.join(PC, "project", "eye.png")).convert("RGB"); h = im.height // 3
    for i in range(3): save(f"fig_project_{i + 1}", im.crop((0, i * h, im.width - 4, (i + 1) * h)), 1230)


# ---------------------------------------------------------------- 絵の上でなぞった線
def lines(im, box, Z, L, dots=True, w=3, fade=0, rim=0):
    """im の box を Z 倍に拡大し、線 (点の列 px, 色) を描く。fade = 絵を白へ薄める割合、rim = 線の白いふち"""
    from akane.core import spline
    x0, y0, x1, y1 = box; a = im.crop(box).resize(((x1 - x0) * Z, (y1 - y0) * Z), Image.BICUBIC); a = Image.blend(a, Image.new("RGB", a.size, "white"), fade); d = ImageDraw.Draw(a); T = lambda P: [((x - x0) * Z, (y - y0) * Z) for x, y in P]
    for P, col, closed in L:
        if rim:
            d.line(T(spline(np.array(P, float), 160)), fill="white", width=w + rim, joint="curve")
        d.line(T(spline(np.array(P, float), 160, closed=closed) if len(P) > 2 else P), fill=col, width=w, joint="curve")
        if dots:
            for x, y in T(P): d.ellipse((x - 6, y - 6, x + 6, y + 6), fill="white", outline=col, width=3)
    return a


def trace():
    from akane import ear as E, face_parts as FP, hair as R, head as H
    from akane.core import spline
    import parts as P
    L = [(E.OUTLINE, RED, True), (E.HELIX_IN, BLUE, False), (E.SCAPHA, GOLD, False), (E.ANTI, (40, 140, 90), False), (E.CRUS, (40, 140, 90), False), (E.CONCHA, (130, 70, 190), True)]
    save("fig_ear_1", lines(ref("parts/ear.png"), (20, 478, 210, 750), 4, L), 520)
    # 口: シートの中心からの px。唇の線だけをなぞってある
    _, k, cx, cy, _ = P.EXPR["expr_mouth"]; im = ref("parts/expr_mouth.png"); W = 290; O = Image.new("RGB", (W * 9, 200 * 6), "white")
    src = {"Close": (0, 1, [(0, 221), (33, 217.5), (62, 221), (82, 224.3), (104, 225.4)], None), "Smile": (0, 2, [(0, 222), (28, 218.8), (62, 217.6), (88, 215), (114, 207.6)], None),
           "Grin": (1, 0, [(0, 616), (30, 613.8), (72, 616.2), (98, 614.5), (115, 610)], [(0, 639.5), (40, 636), (70, 629.5), (95, 620), (115, 610)]),
           "A": (2, 0, [(0, 1003), (25, 1001), (45, 1007), (68, 1022), (94, 1045.5)], [(0, 1088), (40, 1085), (65, 1074), (82, 1060.5), (94, 1045.5)]),
           "I": (2, 1, [(0, 1023), (25, 1021), (62, 1026.5), (90, 1032.5), (114, 1039)], [(0, 1061), (40, 1059), (74, 1054.5), (97, 1048), (114, 1039)]),
           "O": (2, 2, [(0, 1026.5), (19, 1026), (32, 1031.5), (42, 1041), (50, 1049)], [(0, 1070), (22, 1067), (35, 1060.5), (44, 1054), (50, 1049)])}
    for n, (key, (i, j, up, lo)) in enumerate(src.items()):
        got = np.array(H.VISEMES[key][0]); assert np.allclose(got[:, 0], np.array(up)[:, 0] * got[1, 0] / up[1][0]), key       # 図の線が、モデルの値と同じであること
        full = lambda c: [(cx[j] - x, y) for x, y in c[::-1]] + [(cx[j] + x, y) for x, y in c[1:]]
        q = lines(im, (cx[j] - W // 2, cy[i] - 100, cx[j] + W // 2, cy[i] + 100), 3, [(full(up), RED, False)] + ([(full(lo), BLUE, False)] if lo else []), w=4)
        O.paste(q, (n % 3 * W * 3, n // 3 * 600))
    save("fig_mouth_trace", O, 1300)
    # まぶた: なぞった線を、モデルの目の幅にそろえた mm から、シートの px へ戻す
    c, k, cx, cy, _ = P.EXPR["expr_eye"]; im = ref("parts/expr_eye.png"); O = Image.new("RGB", (400 * 2 * 3, 170 * 2 * 2), "white")
    for n, (key, i, j) in enumerate((("shut", 0, 1), ("wide", 0, 2), ("sad", 1, 0), ("joy", 1, 1), ("angry", 1, 2), ("half", 2, 0))):
        up, lo, cr = H.EYE_SHAPES[key]; L = []
        for q, col in ((up, RED), (lo, BLUE), (cr, GOLD)):
            if q is lo and up is lo: continue
            m = H.eye_frame(q); L += [([(cx[j] + s * x / k, cy[i] - (z - c[2]) / k) for x, z in m], col, False) for s in (1, -1)]
        O.paste(lines(im, (cx[j] - 200, cy[i] - 85, cx[j] + 200, cy[i] + 85), 2, L, dots=False, w=3), (n % 3 * 800, n // 3 * 340))
    save("fig_lid_trace", O, 1300)
    # まつげ: なぞったときの拡大図 (8.05 倍) の px → シートの px
    T = lambda q: (q[0] / 8.05 + 654.5, q[1] / 8.05 + 560); L = []
    for S, col in ((FP.U_STROKES, RED), (FP.L_STROKES, BLUE)):
        for a, b, e, w, l in S: L.append(([T(a), T(b), T(e)], col, False))
    save("fig_lash_trace", lines(ref("parts/eye.png"), (650, 575, 850, 680), 8, L, w=5), 1000)
    # 髪: mm → シートの px（顎先を基準に、facelab と同じ縮尺）
    im = ref("heads.png"); f = lambda pts: [(642.06 + x / .7237, 747.7 - (z - 1447) / .7237) for x, z in R.fx(np.array(pts, float))]
    save("fig_hair_trace_1", lines(im, (440, 415, 850, 805), 3, [(f(s[0]), (RED, BLUE, GOLD)[s[3] % 3], False) for s in R.FRONT], w=5, fade=.45, rim=5), 800)
    im = ref("sides.png"); g = lambda pts: [(453.6 + (20 - y - 121) / .651, 396.9 - (z - 1447) / .651) for y, z in R.sx(np.array(pts, float))]
    save("fig_hair_trace_2", lines(im, (10, 0, 480, 447), 3, [(g(s[0]), (RED, BLUE, GOLD)[s[3] % 3], False) for s in R.SIDE], w=5, fade=.45, rim=5), 800)
    # なぞった線を、髪の外側の面へ投影したところ
    import gallery_figures as G
    s = H.Skull(); sh = R.Shell(s); th, ph = np.meshgrid(np.linspace(-180, 180, 73), np.linspace(-62, 89.5, 45)); FQ = G.grid(*th.shape); base = s.base(th, ph).reshape(-1, 3)
    for n, (yaw, pitch) in enumerate(((0, 4), (40, 8))):
        v = G.View(yaw, pitch, (0, 25, 1552), 290).mesh([(base, FQ, (246, 226, 218), None)])
        for t in R.FRONT:
            p = sh.cast(spline(R.fx(np.array(t[0], float)), 40), 1, -1, np.linspace(*t[2], 40)); v.line(p, (RED, BLUE, GOLD)[t[3] % 3], 3)
        v.save(f"fig_hair_cast_{n + 1}")


def ear():
    from akane import ear as E
    import gallery_figures as G
    h, occ, _ = E.cached(); lo, hi = np.percentile(h, 2), h.max(); t = np.clip((h - lo) / (hi - lo), 0, 1)[..., None]
    save("fig_ear_2", Image.fromarray((np.array([64, 38, 70]) * (1 - t) + np.array([255, 236, 214]) * t).astype(np.uint8)), 520)
    V, F, _, _, _ = E.mesh(1); c = V.mean(0)
    G.View(82, 0, tuple(c), 64, (532, 760)).mesh([(V, F, G.SKIN, G.WIRE)], line=1.2).save("fig_ear_3")
    im = Image.open(os.path.join(ROOT, "textures", "ear.png")).convert("RGB"); save("fig_ear_4", im, 520)


def xy():
    tool("facelab.py", "xy", "show", "bangs_fine"); im = Image.open(os.path.join(PC, "xy_bangs_fine.png")).convert("RGB")
    save("fig_xy_1", im.crop((180, 0, 820, 640)), 800); save("fig_xy_2", im.crop((1000 + 330, 0, 1000 + 970, 640)), 800)


# ---------------------------------------------------------------- 形の決め方
def shape():
    from akane import face_parts, head as H, limbs as Lm, sdf
    from akane.core import MM, spline
    import gallery_figures as G
    from scipy.ndimage import map_coordinates
    # 目の穴からの距離で、顔の面を眼球へ寄せる重み
    s = H.Skull(); X, Z = np.meshgrid(np.linspace(-80, 80, 960), np.linspace(1592, 1506, 516)); w = map_coordinates(s.fit_w, [(Z - 1505) * 2, np.abs(X) * 2], order=1, mode="constant")[..., None]
    im = Image.fromarray((np.array([252, 240, 234]) * (1 - w) + np.array([201, 72, 96]) * w).astype(np.uint8)); d = ImageDraw.Draw(im); T = lambda c, m: [((m * x + 80) * 6, (1592 - z) * 6) for x, z in c]
    for m in (1, -1):
        up, lo = spline(H.EYE_UP, 80), spline(H.EYE_LO, 80); d.polygon(T(up, m) + T(lo[::-1], m), fill="white"); d.line(T(up, m), fill=INK, width=5); d.line(T(lo, m), fill=INK, width=3)
    save("fig_fit_eye", im, 960)
    # 手の距離関数を、人差し指から小指までを通る面で切った断面。線は 2mm おき
    from akane.limbs import A_, B_, C_, WRIST
    a, b = np.meshgrid(np.linspace(-12, 168, 900), np.linspace(66, -54, 600)); P = WRIST + np.stack([a, b, -.20 * np.clip(a - 60, 0, None) + 0 * a], -1).reshape(-1, 3) @ np.stack([A_, B_, C_]); f = Lm.hand_sdf(P).reshape(a.shape)
    t = np.clip(f / 26, -1, 1)[..., None]; im = np.where(t < 0, np.array([250, 214, 200]) * (1 + .22 * t), np.array([255, 255, 255]) * (1 - .28 * t) + np.array([90, 130, 200]) * .28 * t); g = np.hypot(*np.gradient(f)) + 1e-6
    im[(np.abs((f + 1) % 2 - 1) / g < .55)] *= .84; im[np.abs(f) / g < 2.2] = RED; save("fig_sdf", Image.fromarray(np.clip(im, 0, 255).astype(np.uint8)), 900)
    # 網目の緩和の前と後
    keep, real = {}, Lm.relax
    def spy(V, F, *q, **k):
        r = real(V, F, *q, **k); keep.setdefault("a", (np.array(V), F, r)); return r
    Lm.relax = spy; Lm.arm_mesh(); Lm.relax = real; V0, F, V1 = keep["a"]; lo = V1[:, 2].min(); use = [q for q in F if V1[list(q)][:, 2].mean() < lo + 215]
    for n, V in ((1, V0), (2, V1)): G.View(-52, 8, (V1[V1[:, 2] < lo + 150][:, 0].max() - 30, 8, lo + 90), 205).mesh([(V, use, G.SKIN, G.WIRE)], line=1.5).save(f"fig_relax_{n}")


def weight():
    """骨の効き方。できあがった .blend の頂点グループをそのまま塗る"""
    import bpy
    import gallery_figures as G
    bpy.ops.wm.open_mainfile(filepath=os.path.join(ROOT, "model", "Akane.blend"))
    def read(n):
        o = bpy.data.objects[n]; me = o.data; V = np.empty(len(me.vertices) * 3); me.vertices.foreach_get("co", V); g = {v.index: v.name for v in o.vertex_groups}; W = {}
        for v in me.vertices:
            for q in v.groups: W.setdefault(g[q.group], np.zeros(len(me.vertices)))[v.index] = q.weight
        return V.reshape(-1, 3) * 1000, [tuple(p.vertices) for p in me.polygons], W
    # 指: 骨ごとに色を決め、効く割合で混ぜる
    V, F, W = read("Akane_Arms"); names = [n for n in W if n.endswith("_L")]; print(names)
    base = [np.array(c, float) for c in ((214, 40, 70), (240, 176, 60), (60, 150, 110), (30, 100, 220), (150, 90, 200))]; key = lambda n: next((i for i, k in enumerate(("Thumb", "Index", "Middle", "Ring", "Little")) if k in n), None)
    C = np.zeros((len(V), 3)); T = np.zeros(len(V))
    for n in names:
        i = key(n); c = np.array((236, 214, 208), float) if i is None else base[i] * (1 - .27 * (int([ch for ch in n if ch.isdigit()][0]) - 1)) + 255 * .27 * (int([ch for ch in n if ch.isdigit()][0]) - 1)
        C += W[n][:, None] * c; T += W[n]
    C /= np.maximum(T, 1e-6)[:, None]; L = V[:, 0] > 0; lo = V[L][:, 2].min(); use = [f for f in F if V[list(f)][:, 0].mean() > 0 and V[list(f)][:, 2].mean() < lo + 215]
    c0 = V[L & (V[:, 2] < lo + 150)]; paint(G.View(-52, 8, (c0[:, 0].max() - 30, 8, lo + 90), 205), V, use, C).save("fig_weight_hand")
    # ひざ: すねの骨が効く割合
    V, F, W = read("Akane_Jeans"); w = W["LowerLeg_L"][:, None]; C = np.array([244, 236, 238]) * (1 - w) + np.array([201, 72, 96]) * w; use = [f for f in F if V[list(f)][:, 0].mean() > 0 and 330 < V[list(f)][:, 2].mean() < 640]
    q = V[(V[:, 0] > 0) & (V[:, 2] > 330) & (V[:, 2] < 640)].mean(0); paint(G.View(60, 0, tuple(q), 300), V, use, C).save("fig_weight_knee")


def paint(view, V, F, C):
    """面ごとに、頂点の色の平均で塗る"""
    groups = {}
    for f in F: groups.setdefault(tuple((C[list(f)].mean(0) / 4).round().astype(int) * 4), []).append(f)
    return view.mesh([(V, fs, tuple(int(min(x, 255)) for x in c), (150, 120, 128)) for c, fs in groups.items()], line=1)


# ---------------------------------------------------------------- 顔の絵の展開
def unwrap():
    from akane import face_parts, head as H
    m = face_parts.build(H.Face())["Akane_Head"]; im = Image.open(os.path.join(ROOT, "textures", "face.png")).convert("RGB").resize((1400, 1400), Image.LANCZOS); d = ImageDraw.Draw(im)
    for uv in m.UV:
        q = [(u * 1400, (1 - v) * 1400) for u, v in uv]; d.line(q + q[:1], fill=(150, 96, 104), width=1)
    save("fig_unwrap", im, 1000)


JOBS = ["turn", "points", "parts", "skull", "face", "trace", "shape", "project", "xy", "ear", "unwrap", "weight"]
if __name__ == "__main__":
    if not os.path.exists(os.path.join(REFS, "heads.png")):
        sys.exit("refs/ に設定画がありません")
    want = sys.argv[1:] or JOBS
    if len(want) == 1:
        globals()[want[0]](); sys.stdout.flush(); os._exit(0)
    live, bad = [], []
    while want or live:
        while want and len(live) < 4: n = want.pop(0); live.append((n, subprocess.Popen([sys.executable, os.path.abspath(__file__), n])))
        n, p = live.pop(0)
        if p.wait(): bad.append(n)
    sys.exit("失敗: " + " ".join(bad) if bad else 0)
