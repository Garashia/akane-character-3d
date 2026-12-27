"""制作の記録のページ (web/gallery) に載せる図を、モデルの作り方のコードから直接描く。設定画は使わない。

    python tools/gallery_figures.py            全部
    python tools/gallery_figures.py head hair  一部だけ（head / hair / hand / tex / faces / gait）

出力は web/gallery/img/fig_*.webp と、歩き方のグラフの値 web/gallery/gait.json。
"""
import json, os, sys, warnings
warnings.filterwarnings("ignore")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(ROOT, "src"))
import numpy as np
from PIL import Image, ImageDraw

OUT = os.path.join(ROOT, "web", "gallery", "img"); os.makedirs(OUT, exist_ok=True)
INK, ROSE, BLUE, GOLD, BG = (70, 48, 58), (192, 63, 92), (59, 111, 182), (183, 121, 31), (255, 255, 255)
SS = 2                                              # この倍率で描いてから縮める


class View:
    """正面から yaw 度まわり、pitch 度見下ろした、平行投影の絵"""
    def __init__(self, yaw, pitch, center, span, size=(760, 760)):
        a, b = np.radians(yaw), np.radians(pitch); w, h = size
        self.right = np.array([np.cos(a), np.sin(a), 0]); f = np.array([-np.sin(a) * np.cos(b), np.cos(a) * np.cos(b), -np.sin(b)])   # f: 見る向き
        self.f, self.up = f, np.cross(self.right, f); self.c = np.asarray(center, float); self.k = h * SS / span; self.wh = (w * SS, h * SS); self.size = size
        self.im = Image.new("RGB", self.wh, BG); self.d = ImageDraw.Draw(self.im)

    def at(self, P):
        q = np.asarray(P, float) - self.c
        return np.stack([self.wh[0] / 2 + q @ self.right * self.k, self.wh[1] / 2 - q @ self.up * self.k], -1), q @ self.f

    def mesh(self, items, line=1.0, light=(-.35, -.75, .55)):
        """items: (V, F, 面の色, 線の色 か None)。画素ごとに奥行きを比べて塗る。線は四角の辺だけで、分割の斜めの線は描かない"""
        L = np.array(light) / np.linalg.norm(light); w, h = self.wh; A = np.array(self.im, float); Z = np.full((h, w), 1e9)
        for V, F, col, ln in items:
            V = np.asarray(V, float); xy, z = self.at(V); col = np.asarray(col, float); ln = None if ln is None else np.asarray(ln, float)
            for f in F:
                f = list(f); p = V[f]; n = np.cross(p[1] - p[0], p[2] - p[0]) if len(f) == 3 else np.cross(p[2] - p[0], p[3] - p[1]); m = np.linalg.norm(n)
                if m < 1e-12 or n @ self.f > 0: continue
                c = np.clip(col * (np.array([.93, .89, .90]) + np.array([.07, .11, .10]) * (n @ L / m)), 0, 255)
                for k in range(1, len(f) - 1):
                    t = [f[0], f[k], f[k + 1]]; q = xy[t]; x0, y0 = np.maximum(np.floor(q.min(0)).astype(int), 0); x1, y1 = np.minimum(np.ceil(q.max(0)).astype(int) + 1, (w, h))
                    if x0 >= x1 or y0 >= y1: continue
                    (ax, ay), (bx, by), (cx, cy) = q; D = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay)
                    if abs(D) < 1e-9: continue
                    X, Y = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5); v = ((X - ax) * (cy - ay) - (cx - ax) * (Y - ay)) / D; u = ((bx - ax) * (Y - ay) - (X - ax) * (by - ay)) / D; o = 1 - u - v
                    d = z[t[0]] * o + z[t[1]] * v + z[t[2]] * u; on = (u >= 0) & (v >= 0) & (o >= 0) & (d < Z[y0:y1, x0:x1])
                    if not on.any(): continue
                    e = np.full(X.shape, 9.)                      # 辺までの距離（画素）
                    if ln is not None:
                        for s, i, j, yes in ((u, 0, 1, k == 1), (o, 1, 2, True), (v, 2, 0, k == len(f) - 2)):
                            if yes: e = np.minimum(e, s * abs(D) / max(np.hypot(*(q[j] - q[i])), 1e-6))
                    Z[y0:y1, x0:x1][on] = d[on]; A[y0:y1, x0:x1][on] = np.where((e < line)[..., None], ln, c)[on] if ln is not None else c
        self.im = Image.fromarray(A.astype(np.uint8)); self.d = ImageDraw.Draw(self.im); return self

    def dots(self, P, col, r=5, ring=True):
        xy, _ = self.at(P)
        for x, y in xy:
            R = r * SS
            if ring: self.d.ellipse((x - R - 3, y - R - 3, x + R + 3, y + R + 3), fill=BG)
            self.d.ellipse((x - R, y - R, x + R, y + R), fill=col)
        return self

    def line(self, P, col, w=2):
        xy, _ = self.at(P); self.d.line([tuple(q) for q in xy], fill=col, width=w * SS, joint="curve"); return self

    def save(self, name, q=84):
        im = self.im.resize(self.size, Image.LANCZOS); p = os.path.join(OUT, name + ".webp"); im.save(p, quality=q, method=6); print(name, im.size, os.path.getsize(p) // 1024, "KB", flush=True)


def grid(n, m): return [(i * m + j, i * m + j + 1, (i + 1) * m + j + 1, (i + 1) * m + j) for i in range(n - 1) for j in range(m - 1)]
SKIN, WIRE = (250, 226, 216), (176, 128, 122)


def head():
    from akane import head as H
    s = H.Skull(); c, sp, yaw = (0, 25, 1552), 262, 38
    th, ph = np.meshgrid(np.linspace(-180, 180, 73), np.linspace(-62, 89.5, 45)); base = s.base(th, ph).reshape(-1, 3); F = grid(*th.shape)
    v = View(yaw, 6, c, sp).mesh([(base, F, SKIN, None)])
    side = np.array(H.SIDE, float); near = lambda P: P[(s.base(*s.ang(P - H.C)) - H.C) @ v.f < 12]
    v.dots(near(np.concatenate([side, side * [-1, 1, 1]])), BLUE, 5); v.dots(np.array([(0, y, z) for y, z in H.MID], float), ROSE, 5); v.save("fig_head_points")
    View(yaw, 6, c, sp).mesh([(base, F, SKIN, WIRE)]).save("fig_head_base")
    from akane import face_parts
    from akane.core import MM
    m = face_parts.build(H.Face())["Akane_Head"]; V, Fq = np.asarray(m.V) / MM, m.F
    View(yaw, 6, c, sp).mesh([(V, Fq, SKIN, WIRE)]).save("fig_head_wire")
    View(16, 0, (34, -40, 1546), 88).mesh([(V, Fq, SKIN, WIRE)], line=1.6).save("fig_head_wire_eye")
    return s


def hair(s=None):
    from akane import head as H, hair as R
    from akane.core import MM
    s = s or H.Skull(); h = R.Hair(s); h.build(); lay, clump = h.attr["layer"], h.attr["clump"]; V, F = np.asarray(h.mesh.V) / MM, h.mesh.F
    th, ph = np.meshgrid(np.linspace(-180, 180, 73), np.linspace(-62, 89.5, 45)); base = (s.base(th, ph).reshape(-1, 3), grid(*th.shape), (246, 232, 228), None); c, sp, yaw = (0, 30, 1556), 300, 38
    tone = {1: (120, 36, 52), 2: (196, 62, 84), 3: (222, 96, 112), 4: (240, 148, 154)}; k = np.array([lay[f[0]] for f in F])
    for name, on in (("fig_hair_1", (1,)), ("fig_hair_2", (1, 2)), ("fig_hair_3", (1, 2, 3, 4))):
        items = [base] + [(V, [f for f, q in zip(F, k) if q == L], tone[L], None) for L in on]; View(yaw, 6, c, sp).mesh(items).save(name)
    # 毛束 1 本。まっすぐに伸ばした見本
    t = np.linspace(0, 1, 17); P = np.stack([120 * (t - .5) * 1.5, 16 * np.sin(t * 2.6), 26 * np.cos(t * 1.7) - 8], 1); N = np.tile([0., -.4, .9], (17, 1))
    b = R.blade(P, 30, N, .30); View(-24, 34, (2, 6, 4), 66, (960, 340)).mesh([(b[0], b[1], (222, 96, 112), (120, 36, 52))], line=1.6).save("fig_hair_blade")
    print("毛束", int(clump.max()) + 1, "本  後れ毛", len(set(h.fattr["clump"])), "本", {int(q): len(set(clump[lay == q])) for q in np.unique(lay)})


def hand():
    V, F = _part("Akane_Arms"); f = [q for q in F if V[list(q)][:, 0].mean() > 0]; lo = V[:, 2].min()
    View(-52, 8, (V[V[:, 2] < lo + 150][:, 0].max() - 30, 8, lo + 82), 210).mesh([(V, f, SKIN, WIRE)], line=1.4).save("fig_hand_wire")
    V, F = _part("Akane_Shoes"); f = [q for q in F if V[list(q)][:, 0].mean() > 0]; c = V[V[:, 0] > 0].mean(0)
    View(-52, 16, (c[0], c[1], c[2] + 4), 250).mesh([(V, f, (246, 244, 248), (150, 140, 156))], line=1.2).save("fig_shoe_wire")


PARTS = {}


def _part(n):
    if not PARTS:
        import build, akane.blend as B, akane.scene as scene
        B.reset(); PARTS.update(scene.body_objects(B.collection("Akane"), build.T, paint=False)[0])
    from akane.core import MM
    return np.asarray(PARTS[n].V) / MM, PARTS[n].F


def tex():
    P = os.path.join(ROOT, "textures")
    for n, w in (("face", 760), ("face_lift", 760), ("hair", 520), ("shirt_n", 520), ("jeans", 520), ("jeans_n", 520), ("ear", 380), ("shoe", 520)):
        im = Image.open(os.path.join(P, n + ".png")).convert("RGB"); im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS); p = os.path.join(OUT, f"fig_tex_{n}.webp"); im.save(p, quality=84, method=6); print(n, im.size, os.path.getsize(p) // 1024, "KB")


def faces():
    """顔の試作の 14 回を 1 枚に。撮り方は回ごとに同じ（公開済みの試作の記録から）"""
    R = os.path.join(ROOT, "facelab", "runs"); L = sorted(os.listdir(R)); s, g = 300, 8; W = 7; im = Image.new("RGB", (W * (s + g) - g, 2 * (s + g) - g), BG)
    for i, n in enumerate(L):
        q = Image.open(os.path.join(R, n, "q45.jpg")).convert("RGB").resize((s, s), Image.LANCZOS); d = ImageDraw.Draw(q); d.rounded_rectangle((8, 8, 44, 34), 8, fill=(255, 255, 255)); d.text((26, 21), str(i + 1), fill=INK, anchor="mm", font_size=18); im.paste(q, (i % W * (s + g), i // W * (s + g)))
    p = os.path.join(OUT, "fig_face_runs.webp"); im.save(p, quality=84, method=6); print("faces", len(L), im.size, os.path.getsize(p) // 1024, "KB")


def gait():
    """歩く・走る・全力疾走の、1 周期ぶんの腿とひざの角度"""
    from akane import anim, rig, joints as J
    B = rig.bones(); out = {"n": 48, "clips": {}}; D = np.degrees
    for c in ("Walk", "Run", "Dash"):
        T, K = [], []
        for i in range(48):
            P = anim.pose(c, i / 48, B); W = P.world(); d = W["LowerLeg_L"][1] - W["UpperLeg_L"][1]; T.append(round(float(D(np.arctan2(-d[1], -d[2]))), 1)); K.append(round(float(J.angles(P)["膝 屈曲 L"]), 1))
        out["clips"][c] = {"thigh": T, "knee": K}; print(c, "もも", min(T), max(T), "ひざ", min(K), max(K))
    json.dump(out, open(os.path.join(ROOT, "web", "gallery", "gait.json"), "w"), separators=(",", ":"))


if __name__ == "__main__":
    want = sys.argv[1:] or ["head", "hair", "hand", "tex", "faces", "gait"]
    for n in want: globals()[n]()
    sys.stdout.flush(); os._exit(0)
