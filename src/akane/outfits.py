"""服装の一覧。1 着は、いくつかの Garment と、体のどこを隠すかでできている。"""
import numpy as np
from .core import *
from .sdf import *
from .paint import *
from .wear import *
from . import suit
from .suit import body_sdf, foot_sdf, to_foot, from_foot, SOLE
from .body import SHOULDER, ELBOW, WRIST, arm_axis, _fold
from .lower import FOOT_X


class Ctx:
    """体と、そのウェイト"""

    def __init__(self, b, W):
        from . import rig, cloth
        self.b = b; self.bones = list(W) + [n for n in [q[0] for q in rig.bones()] + [q[0] for q in cloth.bones() + cloth.extra()] if n not in W]
        self.W = np.stack([W.get(k, np.zeros(len(b.V))) for k in self.bones], 1); self.wt = (self.bones, self.W)

    def one(self, name, n):
        """1 本の骨に付ける"""
        W = np.zeros((n, len(self.bones))); W[:, self.bones.index(name)] = 1; return W

    def like(self, P, k=6, trunk=False):
        """体の近い所と同じウェイト。trunk: 腕を除く（帯や裾が、上げた腕に引かれないように）"""
        u = self.b.used & ((np.abs(self.b.part) != 1) if trunk else True); i, w = near(P, self.b.V[u], k); return pick(self.W[u], i, w)


class Outfit:
    def __init__(self, id, label, **k):
        self.id, self.label, self.parts, self.cover = id, label, [], None; self.lift = k.pop("lift", 0.0); self.info = k

    def hide(self, f):
        """f: 体の頂点ごとの、裾から内側への距離 mm。大きいほど深く覆われている"""
        self.cover = f if self.cover is None else np.maximum(self.cover, f)


def off(d, f=body_sdf):
    return lambda p: f(p) - d


# ------------------------------------------------------------------ 裾の線
def bottom_line(P, front, back, waist):
    """水着・下着型の下半身。front/back: 中心からの幅 → 脚の付け根の線の高さ"""
    ax, y, z = np.abs(P[:, 0]), P[:, 1], P[:, 2]
    a, b = line(ax, z, *front), line(ax, z, *back); t = smoothstep(-24, 30, y)
    return np.minimum(lerp(a, b, t), waist(P) - z)


# ------------------------------------------------------------------ 水着
CUP = [(5, 1197), (3, 1222), (16, 1262), (50, 1312), (64, 1327), (76, 1322), (96, 1283), (119, 1243), (128, 1212), (110, 1197), (64, 1184), (28, 1187)]


def brief_line(q):
    fr = ([0, 12, 22, 34, 62, 98, 130, 170], [822, 832, 850, 866, 890, 915, 932, 938]); bk = ([0, 12, 24, 48, 84, 118, 146, 170], [820, 828, 840, 846, 860, 892, 926, 938])      # 中央は底の面より低くして、底の布が欠けないようにする
    return bottom_line(q, fr, bk, lambda q: 972 - 9 * np.exp(-(q[:, 0] / 70) ** 2) * (q[:, 1] < 0) + 5 * (q[:, 1] > 0) * np.exp(-(q[:, 0] / 90) ** 2))


def plain_line(q):
    """素体がいつも着ている無地の肌着の縁。どの服にも隠れる大きさ"""
    arm = (1250 + 1.4 * (114 - np.abs(q[:, 0])) - q[:, 2]) / 1.72                                          # 袖ぐりの大きい服から、わきの角が出ないようにする
    return np.where(q[:, 2] > 1080, np.minimum(poly(np.abs(unroll(q)), q[:, 2], CUP, 64) - 5, arm), brief_line(q) - 5)


def bikini(cx):
    b = cx.b; o = Outfit("bikini", "ビキニ", kneel=True, lift=-SOLE + 13)
    P = b.V
    g = Garment("Bikini", 1024, dict(color="#2d4a7c", shade="#1c2f58", thr=.02, soft=.32, rim=.05, spec=.10)); g.sw = {0: None, 1: "#e9e6ee", 2: "#fbf7f4", 3: "#d9b46a"}
    def ftop(q):
        u, z = np.abs(unroll(q)), q[:, 2]
        strap = np.minimum(z - lerp(1190, 1200, smoothstep(90, 220, u)), lerp(1212, 1222, smoothstep(120, 200, u)) - z)
        strap = np.where(u > 88, strap, np.where(u < 12, np.minimum(z - 1196, 1213 - z), -30))
        return np.maximum(poly(u, z, CUP, 64), strap)
    sel = (b.part == 0) & (P[:, 2] > 1130) & (P[:, 2] < 1372)
    p = shell(b, sel, off(2.4), "top", W=cx.wt); p = cut(p, ftop(p.V))
    e = ftop(p.V); g.piece(p, e=e, thick=1.6, depth=5)
    for lp in p.loops():
        g.trim(p, lp, [(-3.2, -.4), (-3.2, .9), (-.2, 1.3), (.9, .4), (.6, -1.4)], 2)
    o.hide(np.where(b.part == 0, ftop(P), -99))
    fbot = brief_line
    sel = ((b.part == 0) | (np.abs(b.part) == 2)) & (P[:, 2] < 1030) & (P[:, 2] > 800)
    q = shell(b, sel, off(2.4), "pants", W=cx.wt); q = cut(q, fbot(q.V))
    for f in range(len(q.UV)):                                                  # 上下を 1 枚の絵に収める
        q.UV[f] = [(u, .03 + v * .36) for u, v in q.UV[f]]
    g.piece(q, e=fbot(q.V), tag="bottom", thick=1.6, depth=5)
    for lp in q.loops():
        g.trim(q, lp, [(-3.2, -.4), (-3.2, .9), (-.2, 1.3), (.9, .4), (.6, -1.4)], 2)
    o.hide(np.where((b.part == 0) | (np.abs(b.part) == 2), fbot(P), -99))
    # 肩ひも: 胸の上から肩を越えて、背中の帯まで
    for s in (1, -1):
        strap(cx, g, s, (63, 1305), (58, 1190), 9.0, sw=2, h=1.8, t=2.2)
    # 胸の中央と、腰の両わきの小さなリボン
    for c, n, k in [((0, -92, 1206), (0, -1, 0), .8), ((157, 6, 962), (1, -.1, .2), .9), ((-157, 6, 962), (-1, -.1, .2), .9)]:
        V, F, col = bow(onto(body_sdf, np.array([c], float), 4.5)[0], n, 17 * k, 9 * k); g.add(V, F, cx.like(V), sw=2, color=col)
    def pt(c, P, e):
        c.shade([.90, .88, .93], .5 * smoothstep(12, 3, e)); z, ax = P[..., 2], np.abs(P[..., 0])
        c.shade([.80, .78, .88], .55 * blob(ax, z, 60, 1190, 60, 9) * (P[..., 1] < -40)); c.shade([1.10, 1.09, 1.06], .35 * blob(ax, z, 60, 1268, 34, 24) * (P[..., 1] < -60))
    o.parts.append((g, pt)); o.parts.append(sandals(cx, o)); o.tints = {"ネイビー": {"Bikini": "#2d4a7c"}, "ミント": {"Bikini": "#58b7a6"}, "ホワイト": {"Bikini": "#f3f0ee"}, "ブラック": {"Bikini": "#2b2a33"}}
    return o


def strap(cx, g, s, a, b, w, sw=2, h=1.2, f=body_sdf, n=48, t=1.8):
    """肩ひも。a, b: 前と後ろの端の (x, z)。左右に平行な面で体を切った線に沿わせる"""
    x = lerp(a[0], b[0], smoothstep(0, 1, np.linspace(0, 1, n))); C = np.array([0, 22.0, 1284])
    d0 = np.arctan2(a[1] - C[2], -95.0); d1 = np.arctan2(b[1] - C[2], 62.0); q = np.linspace(d0, d1, n)
    P = np.array([suit.cast(lambda v: f(v) - h, np.array([x[i], 22, 1284.0]), np.array([[0, np.cos(q[i]), np.sin(q[i])]]))[0] for i in range(n)])
    for _ in range(4):
        P[1:-1] = lerp(P[1:-1], (P[:-2] + P[2:]) / 2, .5)
    P = spline(P, n, power=1.0); N = unit(grad(f, P)); V, F = ribbon(P * [s, 1, 1], N * [s, 1, 1], w, t); g.add(V, F, cx.like(V), sw=sw); return P


def bow(c, n, w, h, t=2.2):
    """蝶結び。c: 中心, n: 面の向き"""
    n = unit(np.asarray(n, float)); up = unit(np.array([0, 0, 1.0]) - n * n[2]); s = np.cross(up, n); V, F, C = [], [], []
    def put(v, f, col):
        o = sum(len(x) for x in V); V.append(v); F.extend([tuple(i + o for i in q) for q in f]); C.append(col)
    for k in (1, -1):
        u = np.linspace(0, 1, 9); prof = np.sin(np.pi * np.clip(u * .92 + .08, 0, 1)) ** .7 * h * .62 + h * .12
        ring = []
        for a, r in zip(u, prof):
            q = np.linspace(0, 2 * np.pi, 10, endpoint=False); ring.append(c + s * k * w * a + up * (h * .10 * np.sin(a * 3)) + n * (np.sin(a * np.pi) * h * .25) + up * np.cos(q)[:, None] * r + n * np.sin(q)[:, None] * (r * .42 + .6))
        v = np.vstack(ring); f = grid_faces(9, 10, wrap=True) + [tuple(range(80, 90))]
        if (vertex_normals(v, f)[40:50] * (v[40:50] - v[40:50].mean(0))).sum() < 0:
            f = [q[::-1] for q in f]
        put(v, f, np.repeat(lerp(.80, 1.0, smoothstep(0, .35, u)), 10))
        tl = spline(np.array([c, c + s * k * w * .30 - up * h * .9 + n * 1.5, c + s * k * w * .52 - up * h * 2.0 + n * .5]), 8); v, f = ribbon(tl, np.tile(n, (8, 1)), np.linspace(h * .35, h * .62, 8), 1.0); put(v, f, np.repeat(np.linspace(.84, 1.0, 8), 8))
    v, f, _ = tube(np.array([c - up * h * .32, c - up * h * .1, c + up * h * .1, c + up * h * .32]) + n * h * .18, [h * .22, h * .30, h * .30, h * .22], 10, up=n); put(v, f, np.full(len(v), .93))
    return np.vstack(V), F, np.concatenate(C)


# ------------------------------------------------------------------ はきもの
def foot_outline(grow, k=72, toe=0.0, z=SOLE + 3):
    """足裏の輪郭 (足の座標)。grow mm だけ外へ広げる"""
    a = np.linspace(0, 2 * np.pi, 220, endpoint=False); D = np.stack([np.sin(a) * .55, -np.cos(a), 0 * a], 1); D = unit(D); C = np.array([1.0, -14, SOLE + 9])
    r = suit.cast(foot_sdf, C, D, r1=150)[:, :2]; c = r.mean(0)
    from scipy.ndimage import gaussian_filter1d
    r = np.stack([gaussian_filter1d(r[:, i], 7, mode="wrap") for i in (0, 1)], 1)
    d = np.gradient(np.vstack([r[-1:], r, r[:1]]), axis=0)[1:-1]; n = unit(np.stack([d[:, 1], -d[:, 0]], 1)); n = n * np.sign(((r - c) * n).sum())
    r = r + n * grow; r[:, 1] -= toe * smoothstep(-60, -130, r[:, 1])
    return spline(r, k, closed=True, power=1.0)


def slab(O, z0, z1, round_=2.0, lift=None):
    """輪郭 O を z0 から z1 まで立ち上げた板"""
    k = len(O); c = O.mean(0); d = np.gradient(np.vstack([O[-1:], O, O[:1]]), axis=0)[1:-1]; n = unit(np.stack([d[:, 1], -d[:, 0]], 1)); n = n * np.sign(((O - c) * n).sum())
    prof = [(-round_ * 1.4, z0), (-round_ * .2, z0 + round_ * .4), (0, z0 + round_ * 1.2), (0, (z0 + z1) / 2), (0, z1 - round_ * 1.0), (-round_ * .4, z1 - round_ * .2), (-round_ * 1.6, z1)]
    L = 0 * O[:, 1] if lift is None else lift(O[:, 1]); R = [np.column_stack([O + n * a, z + L]) for a, z in prof]
    top = [np.column_stack([lerp(O + n * prof[-1][0], c + (O - c) * [.12, .8], t), z1 + L]) for t in (.35, .7, 1.0)]; bot = [np.column_stack([lerp(O + n * prof[0][0], c + (O - c) * [.12, .8], t), z0 + L]) for t in (1.0, .7, .35)]
    G = np.array(bot + R + top); m = len(G); V = G.reshape(-1, 3); F = grid_faces(m, k, wrap=True)
    for r in (0, m - 1):                                                        # 中央の細い穴を閉じる
        i = np.arange(k) + r * k; q = [(i[j], i[(j + 1) % k], i[k - 2 - j], i[k - 1 - j]) for j in range(k // 2 - 1)]; F += q
    return V, suit.Suit.orient(V, F), np.repeat(np.arange(m), k)


def foot_w(cx, V, side):
    """靴のウェイト。つま先は指の付け根で曲がる"""
    toe = smoothstep(-48, -84, V[:, 1]); t = "L" if side > 0 else "R"
    W = np.zeros((len(V), len(cx.bones))); W[:, cx.bones.index(f"Foot_{t}")] = 1 - toe; W[:, cx.bones.index(f"Toe_{t}")] = toe
    return W


def both(cx, g, V, F, sw=0, color=1.0, W=None, uv=None):
    """足の座標の部品を左右に付ける"""
    P = from_foot(np.asarray(V, float))
    for s in (1, -1):
        g.add(P * [s, 1, 1], F if s > 0 else [f[::-1] for f in F], foot_w(cx, P, s) if W is None else W(P * [s, 1, 1], s), sw=sw, color=color, uv=uv if uv is None or s > 0 else [q[::-1] for q in uv])


def sandals(cx, o):
    """ビーチサンダル。底の厚み 13mm"""
    g = Garment("Sandals", 256, dict(color="#fbf7f4", shade="#c9bccb", thr=.05, soft=.35, rim=.03)); g.sw = {0: None, 1: "#3d5f96", 2: "#e6dfe2"}
    O = foot_outline(5.0, toe=3); V, F, r = slab(O, SOLE - 13, SOLE, 2.2); both(cx, g, V, F, 0, color=np.where(r < 4, .86, np.where(r < 8, .93, 1.0)))
    f = lambda q: foot_sdf(q)
    for s in (1, -1):                                                           # 鼻緒: 親指と人差し指の間から左右の甲へ
        e = (-39, 2) if s < 0 else (39, -4)
        q = spline(np.array([(-11.5, -92, 46), (-12 + s * 8, -78, 52), (lerp(-12, e[0], .62), -48, 58), (e[0], -18, 46), (e[0], e[1], SOLE + 6)], float), 26); h = np.interp(np.linspace(0, 1, 26), [0, .1, .9, 1], [2.0, 2.0, 2.0, .5])
        q = project(lambda v: f(v) - 1.6, q, 8); n = unit(grad(f, q)); V, F = ribbon(q, n, np.interp(np.linspace(0, 1, 26), [0, .3, 1], [7, 13, 13]), 3.0); both(cx, g, V, F, 1)
    q = np.array([(-11.5, -92, SOLE - 1), (-11.5, -92, SOLE + 8), (-11.5, -91.5, 40), (-11.6, -91, 47)], float); V, F, _ = tube(q, 2.6, 8, up=np.array([0, 1.0, 0])); both(cx, g, V, F, 1)
    return g, None


# ------------------------------------------------------------------ 腕と脚にそった座標
_AX = arm_axis(160); _AS = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(_AX, axis=0), axis=1))]); _A0 = _AS[np.linalg.norm(_AX - SHOULDER, axis=1).argmin()]; _AS = _AS - _A0
WR = float(_AS[-1])                                              # 肩先から手首までの長さ mm


_AT = unit(np.gradient(_AX, axis=0))


def arm_s(P):
    """肩先からの長さ mm と、腕の軸からの向き"""
    from scipy.spatial import cKDTree
    P = np.asarray(P, float); q = np.stack([np.abs(P[..., 0]), P[..., 1], P[..., 2]], -1).reshape(-1, 3); j = cKDTree(_AX).query(q)[1]; d = q - _AX[j]
    return (_AS[j] + (d * _AT[j]).sum(1)).reshape(P.shape[:-1]), d.reshape(P.shape)


_ATREE = None


def sleeve(p, s, r):
    """腕の軸のまわりの筒。s: 肩先からの長さ, r: 半径"""
    global _ATREE
    if _ATREE is None:
        from scipy.spatial import cKDTree
        _ATREE = cKDTree(_AX)
    f = curve(s, r); q = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1); out = np.full(len(q), 400.0); m = q[:, 0] > 60
    if m.any():
        v = q[m]; j = _ATREE.query(v)[1]; d = v - _AX[j]; h = (d * _AT[j]).sum(1); a = _AS[j] + h; c = np.clip(a, s[0], s[-1] + 40); w = np.linalg.norm(d - h[:, None] * _AT[j], axis=1); o = np.where(a < s[0], s[0] - a, 0)
        out[m] = np.hypot(w, o) - f(np.clip(c, s[0], s[-1]))
    return out


def drape(e=0.0, es=0.0, s=(0, 100, 230, 350, WR - 10), r=(44, 45, 42, 38, 32), waist=0.0, k=15, arms=True):
    """ゆったりした上着の形。T シャツの胴の形に、ゆとり e と、くびれを埋める量 waist を足す"""
    from .body import torso_sdf
    def f(p):
        z = p[:, 2]; d = bridge(torso_sdf(softx(p)), p, 3) - e - waist * np.exp(-((z - 1110) / 75) ** 2)
        q = np.stack([np.abs(p[:, 0]), p[:, 1], z], 1)
        t = capsule(q, (44, 34, 1352), (106, 22, 1335), 24 + e * .6 + es, 31 + e * .6 + es)
        if not arms:
            return d
        return smin(smin(d, t, 16), smin(capsule(q, (104, 21, 1334), (122, 21, 1318), r[0] - 6, r[0]), sleeve(p, s, r), 12), k)
    return f


def sel_top(b, s1, z0, z1=1384):
    """上着に使う頂点。s1: 袖の先の位置, z0: 裾"""
    a, _ = arm_s(b.V); return ((b.part == 0) & (b.V[:, 2] > z0) & (b.V[:, 2] <= z1 + 1)) | ((np.abs(b.part) == 1) & (a < s1))


def neck_line(P, front, back, side):
    """襟ぐり。front/back: 正面と背中の高さ、side: 首の横の幅 (x)。襟から外側が正"""
    x, y, z = np.abs(P[:, 0]), P[:, 1], P[:, 2]; t = np.clip(x / side, 0, 1); zs = np.interp(side, [41.5, 46.5, 60, 87, 112], [1396, 1382, 1369, 1355, 1340]) - 1
    zf = lerp(front, zs, t ** 2.2); zb = lerp(min(back, 1382), zs, t ** 2.6); return np.maximum(x - side, 0) * .5 + lerp(zf, zb, smoothstep(0, 34, y)) - z


def hem_z(P, z0):
    """胴の裾からの距離。袖にはかからない"""
    x, z = np.abs(P[:, 0]), P[:, 2]; ax = np.interp(z, _AX[::-1, 2], _AX[::-1, 0]); return np.where((x > ax - 64) & (z < 1215), 99, z - (z0(P) if callable(z0) else z0))


def softx(p):
    """胸の谷で布が折れないよう、左右の中央だけ x を丸める"""
    c = 24 * smoothstep(1165, 1195, p[:, 2]) * smoothstep(1350, 1315, p[:, 2]) * (p[:, 1] < 0); return np.column_stack([np.sqrt(p[:, 0] ** 2 + c ** 2), p[:, 1], p[:, 2]])


def taut(d, k=26):
    """体に沿う上着の面。胸の間は布が張って橋渡しになる"""
    d = d if callable(d) else (lambda p, d=d: d)
    return lambda p: bridge(body_sdf(softx(p)), p, 0, k) - d(p)


def bridge(d, p, e=0.0, k=26):
    return smin(smin(d, capsule(p, (-36, -85, 1238), (36, -85, 1238), 35 + e, 35 + e), k), capsule(p, (-30, -60, 1284), (30, -60, 1284), 26 + e, 26 + e), k)


def hug(f, h=5.0):
    """首の付け根では、ゆとりのある服も体に沿わせる"""
    def g(p):
        d = f(p); t = smoothstep(132, 52, np.abs(p[:, 0])) * smoothstep(1332, 1366, p[:, 2]); m = t > 0
        if m.any():
            d = d.copy(); d[m] = lerp(d[m], body_sdf(p[m]) - h, t[m])
        return d
    return g


def legs_sdf(table, hip=3.0, k=10):
    """ズボン。table: (高さ, 左右のゆとり, 前後のゆとり) の表"""
    T = np.array(table, float); a, b = curve(T[::-1, 0], T[::-1, 1]), curve(T[::-1, 0], T[::-1, 2])
    def f(p):
        z = p[:, 2]; cx, cy, hw, d = suit.leg_section(np.clip(z, 80, 985)); q = np.stack([np.abs(p[:, 0]), p[:, 1], z], 1); zc = np.clip(z, T[-1, 0], T[0, 0]); e, g = a(zc), b(zc)
        s = section(q, z, cx + e * .25, cy, hw + e, d + g, d + g, 2.2); h = body_sdf(p) - hip
        return smin(h, np.maximum(s, z - 960), k)
    return f


def skirt(cx, g, z0, z1, flare, gap0=4.0, pleat=None, K=144, rows=30, rect=(.004, .04, .996, .996), hem=None, power=1.0, open_=None, tag="skirt", sw=None, info=None, thick=1.6, minr=None):
    """スカート。flare: 裾で、脚を包む断面からさらに広げる量 (前, 横, 後ろ)。pleat: ("knife"|"gather", 本数, 深さ)"""
    from . import cloth
    th = np.linspace(0, 2 * np.pi, K, endpoint=False); dep = np.zeros(K); col = np.ones(K)
    if pleat and pleat[0] == "knife":                           # 片ひだ。1 つのひだを 6 列で折る
        n = pleat[1]; pr = np.array([(0, .05), (.40, .16), (.80, .27), (1.09, .36), (1.01, -.74), (.96, -.60)]); K = n * 6
        th = ((np.arange(n)[:, None] + pr[None, :, 0]) / n * 2 * np.pi).ravel(); dep = np.tile(pr[:, 1], n) * pleat[2]; col = np.tile([.90, 1, 1, 1, .70, .74], n)
    elif pleat:
        r = np.random.default_rng(7); n = pleat[1]; ph = r.uniform(0, 6.28, 3); dep = pleat[2] * (np.sin(th * n + ph[0] + .8 * np.sin(th * 3 + ph[1])) * (.75 + .25 * np.sin(th * 2 + ph[2]))); col = lerp(.86, 1.0, smoothstep(-.9, .2, dep / max(pleat[2], 1e-6)))
    fl = np.interp(np.abs(np.angle(np.exp(1j * th))), [0, np.pi / 2, np.pi], flare); zs = lerp(z0, z1, np.linspace(0, 1, rows) ** .92)
    r0 = cloth.hull(th, z0) + gap0; h1 = cloth.hull(th, z1) + fl; R = []
    if minr is not None:
        h1 = np.maximum(h1, minr)
    for z in zs:
        t = (z0 - z) / (z0 - z1); zz = z + (hem(th) * t if hem is not None else 0); ln = lerp(r0, h1, t ** power); hu = cloth.hull(th, np.maximum(zz, 95)) + gap0 + 5 * smoothstep(0, .12, t)
        r = np.maximum(ln, hu); r = r + 8 * np.log1p(np.exp(-np.abs(ln - hu) / 8)) * smoothstep(0, .1, t) * .6 + dep * smoothstep(0, .16, t) * lerp(.35, 1, t); R.append(cloth.at(th, zz, r))
    G = np.array(R); V = G.reshape(-1, 3); wrap = open_ is None; mask = None
    if open_ is not None:                                            # 前あき: 角度 open_ より内側の列を抜く
        a = np.abs(np.angle(np.exp(1j * th))); keep = a >= open_; j0 = int(np.argmax(keep & ~np.roll(keep, 1))); ix = (j0 + np.arange(keep.sum())) % len(th); G = G[:, ix]; V = G.reshape(-1, 3); col = col[ix]; th = th[ix]
    nr, nc = G.shape[:2]; F = grid_faces(nr, nc, wrap=wrap); u0, v0, u1, v1 = rect
    UV = grid_uv(nr, nc, wrap, np.linspace(u0, u1, nc + 1), lerp(v1, v0, np.linspace(0, 1, nr)))
    if (vertex_normals(V, F) * (V - [0, 10, 0]) * [1, 1, 0]).sum() < 0:
        F = [f[::-1] for f in F]; UV = [q[::-1] for q in UV]
    W = cloth.weights(V, cx.bones, cx.like(V, trunk=True)); e = (V[:, 2] - z1) if hem is None else np.repeat(zs - z1, nc)
    g.add(V, F, W, uv=UV if sw is None else None, sw=sw, color=np.tile(col, nr), tag=tag, e=e)
    n = vertex_normals(V, F); i = np.arange(nc) + (nr - 1) * nc; j = i - nc; P = V[i]; L = np.vstack([P, P - n[i] * thick, V[j] - n[j] * (thick + 1.2)]); f = grid_faces(3, nc, wrap=wrap); N = vertex_normals(L, f)
    if N[:nc, 2].mean() > 0:
        f = [q[::-1] for q in f]
    g.add(L, f, W[np.tile(i, 3)], sw=1, color=np.repeat([.95, .7, .6], nc))
    # 揺れの計算で使う余裕: 節の点より内側に布がある分だけ広げる
    N_, Z_ = cloth.NODES, cloth.Z; m = np.zeros((cloth.CH, cloth.SEG)); rr = np.linalg.norm((V - [0, 10, 0])[:, :2], axis=1)
    tv = np.arctan2(V[:, 0], -(V[:, 1] - 10))
    for c in range(cloth.CH):
        for k in range(cloth.SEG):
            z = max(Z_[k + 1], z1 + 6); s = (np.abs(np.angle(np.exp(1j * (tv - cloth.ANG[c])))) < .28) & (np.abs(V[:, 2] - z) < 30); rn = np.linalg.norm((N_[c, k + 1] - [0, 10, 0])[:2]); m[c, k] = 7 + max(0, rn - rr[s].min()) if s.any() else 12
    m = np.minimum(m, cloth.clearance() - 1); m = np.maximum(m, 4);
    g.info = dict(margin=m.round(1).tolist(), z1=z1, **(info or {})); return G, th


def inner_shorts(cx, o, color="#3a3640", z=800):
    """スカートの下に必ずはく、ひざ上のペチパンツ"""
    b = cx.b; P = b.V; g = Garment("Inner", 128, dict(color=color, shade="#1d1a24", thr=.05, soft=.4, rim=0)); g.sw = {0: None, 1: "#1d1a24"}; f = lambda q: np.minimum(q[:, 2] - z, 962 - q[:, 2])
    sel = ((b.part == 0) | (np.abs(b.part) == 2)) & (P[:, 2] > z - 40) & (P[:, 2] < 985); p = shell(b, sel, off(1.6), "pants", W=cx.wt, iters=6); p = cut(p, f(p.V)); g.piece(p, sw=0, depth=4, thick=1.2)
    o.hide(np.where((b.part == 0) | (np.abs(b.part) == 2), f(P), -99)); o.parts.append((g, None)); return g


# ------------------------------------------------------------------ 皺
def sleeve_folds(P, amp=1.0, elbow=235.0, end=WR - 20):
    """ひじの内側から広がる皺と、袖口の上にたまる皺"""
    s, d = arm_s(P); a = np.arctan2(d[..., 1], d[..., 0]); q = s + 16 * np.cos(a + .6) + 5 * np.sin(2 * a + s * .02)
    f = lambda lam, ph: np.maximum(np.sin(q / lam * 2 * np.pi + ph), -.3) ** 1.0
    m = np.abs(P[..., 0]) > 95
    e = np.exp(-((s - elbow) / 62) ** 2) * (.55 + .45 * np.cos(a - np.pi)); c = np.exp(-((s - end) / 42) ** 2); u = np.exp(-((s - 40) / 60) ** 2) * .5
    return m * amp * (1.5 * e * f(34, .4) + 1.2 * c * f(22, 1.3) + 1.1 * u * f(46, 2.2))


def top_folds(P, amp=1.0, **k):
    from .body import shirt_height
    return shirt_height(P) * amp * smoothstep(118, 100, np.abs(P[..., 0]) - 60 * smoothstep(1190, 1120, P[..., 2])) + sleeve_folds(P, amp, **k)


def raise_(p, h, keep=None):
    """皺の高さだけ、面を外へ動かす"""
    n = p.normals(); h = h(p.V) if callable(h) else h; m = np.ones(len(p.V))
    for lp in p.loops():
        m[lp] = 0
    p.V = p.V + n * (h * m)[:, None]; return p


def rib(c, P, m, axis, pitch=5.0, amp=.8):
    """ゴム編み。axis: うねの並ぶ向きの長さ"""
    w = np.cos(axis / pitch * 2 * np.pi); c.h = c.h + amp * w * m; c.shade([.86, .85, .88], m * smoothstep(-.2, -.9, w)); return c


def seam(c, d, m=1.0, dark=.72, stitch=None, w=.9):
    """縫い目の線。d: 線までの距離"""
    c.shade([dark, dark * .98, dark * 1.02], m * smoothstep(w, w * .3, np.abs(d))); return c


# ------------------------------------------------------------------ 小さな部品
def button(cx, g, P, n, r=6.5, sw=2, t=2.4, holes=True):
    n = unit(np.asarray(n, float)); a = unit(np.cross(n, [0, 0, 1.0]) + 1e-6); b = np.cross(n, a); q = np.linspace(0, 2 * np.pi, 16, endpoint=False)
    V = np.vstack([P + (a * np.cos(q)[:, None] + b * np.sin(q)[:, None]) * r * k + n * h for k, h in ((1, -.5), (1.03, t * .6), (.88, t), (.74, t * .9), (.68, t * .55), (.1, t * .55))]); F = grid_faces(6, 16, wrap=True) + [tuple(range(80, 96))]
    F = suit.Suit.orient(V, F + [tuple(range(16))]); g.add(V, F, cx.like(V), sw=sw, color=np.repeat([.8, .95, 1, .92, .84, .84], 16)); return g


def ring_at(f, z, n=96, h=0.0, a0=0.0, a1=2 * np.pi, c=(0, 24), closed=True, r1=260.0):
    """高さ z(向き) で面 f を切った輪"""
    th = np.linspace(a0, a1, n, endpoint=not closed); zz = z(th) if callable(z) else np.full(n, float(z)); D = np.stack([np.sin(th), -np.cos(th), 0 * th], 1)
    return suit.cast(lambda p: f(p) - h, np.stack([0 * th + c[0], 0 * th + c[1], zz], 1), D, r1=r1), D, th


def loft(rows, wrap=True):
    G = np.array(rows); nr, nc = G.shape[:2]; V = G.reshape(-1, 3); F = grid_faces(nr, nc, wrap=wrap); return V, F, nr, nc


def belt(cx, g, f, z, w, t=4.0, sw=1, h=1.0, n=120, uv=None, tag=None, shade=True):
    """胴に巻く帯。z: 高さ（向きの関数でもよい）, w: 幅"""
    zf = z if callable(z) else (lambda a: np.full(len(a), float(z))); R = []
    for dz, hh in ((-w / 2 + .5, h - 1.5), (-w / 2, h + t * .5), (-w / 2 + 1.5, h + t), (0, h + t * 1.12), (w / 2 - 1.5, h + t), (w / 2, h + t * .5), (w / 2 - .5, h - 1.5)):
        R.append(ring_at(f, lambda a, d=dz: zf(a) + d, n, hh)[0])
    V, F, nr, nc = loft(R); N = vertex_normals(V, F)
    if (N[3 * n:4 * n] * (V[3 * n:4 * n] - [0, 20, 0]) * [1, 1, 0]).sum() < 0:
        F = [q[::-1] for q in F]
    g.add(V, F, cx.like(V, trunk=True), sw=sw, uv=uv, color=np.repeat([.7, .86, .97, 1, .97, .86, .7], n), tag=tag); return V.reshape(nr, nc, 3)


def walk(f, P, d, w, h, n=8):
    """面 f の上を、向き d へ長さ w だけ進んだ点（面から h 浮かせる）"""
    P = P.copy(); w = np.broadcast_to(w, len(P)) / n
    for _ in range(n):
        N = unit(grad(f, P)); t = unit(d - (d * N).sum(1, keepdims=True) * N); P = P + t * w[:, None]; P = P - unit(grad(f, P)) * f(P)[:, None]
    return P + unit(grad(f, P)) * h


def even(P, k=2.0, mode="nearest"):
    """点の列をなめらかにする"""
    from scipy.ndimage import gaussian_filter1d
    return gaussian_filter1d(np.asarray(P, float), k, axis=0, mode=mode)


def neck_ring(f, zz, th, h=6.0, k=2.0):
    """襟ぐりに沿う線を、首の側から服の面 f へ下ろす。肩へ飛ばない"""
    z = zz(th) if callable(zz) else np.full(len(th), float(zz)); D = np.stack([np.sin(th), -np.cos(th), 0 * th], 1); B = suit.cast(off(h), np.stack([0 * th, 0 * th + 24, z], 1), D, r1=100)
    return even(project(f, even(project(f, B, 8), k), 4), .6), D


def collar(cx, g, f, z=(1366, 1392), stand=22, w=(20, 40), a0=.16, sw=2, h=2.4, n=64, spread=.55, lean=2.0, t=1.6, base=None):
    """折り襟。z: 襟ぐりの高さ (正面, 背中)、stand: 台襟、w: 羽根の幅 (背中, 襟先)、spread: 襟先の開き"""
    zz = lambda a: lerp(z[0], z[1], smoothstep(.1, 2.0, np.minimum(a, 2 * np.pi - a))); q0 = lambda p: body_sdf(p) - (3 if base is None else base); B, D, th = ring_at(q0, zz, n, 0, a0, 2 * np.pi - a0, closed=False, r1=130)
    q = np.minimum(th, 2 * np.pi - th); fr = smoothstep(1.15, a0, q); sd = np.sign(np.sin(th)); up = np.array([0, 0, 1.0]); T = B + up * (stand * lerp(1, .74, fr))[:, None] + D * (lean + 1.0)
    d = D * lerp(1.0, .25, fr)[:, None] - up * lerp(.9, 1.0, fr)[:, None] + np.stack([sd * fr * spread, 0 * sd, 0 * sd], 1); P0 = neck_ring(f, zz, th)[0]
    E = walk(f, P0, even(d, 3), w[0] + (w[1] - w[0]) * fr ** 1.6, 0); i = slice(3, -3); E[i] = even(E, 2.2)[i]; E = project(f, E, 4); E = E + unit(grad(f, E)) * h; M = lerp(T, E, .42) + D * lerp(5.0, 3.5, fr)[:, None] + up * 2.0; e = f(M) - h - 1.5; M += np.where(e < 0, -e, 0)[:, None] * unit(grad(f, M)); M2 = lerp(M, E, .55); e = f(M2) - h - .8; M2 -= e[:, None] * unit(grad(f, M2)) * .8
    nE = unit(grad(f, E)); rows = [B - D * 1.0, T - D * 2.6 - up * 1.5, T + up * 1.2, T + D * 2.2 + up * .4, M, M2, E, E - nE * t, M2 - nE * t, M - D * t - up * t, T + D * .2 - up * 2.5, B + D * .6]
    V, F, nr, nc = loft(rows, wrap=False); N = vertex_normals(V, F)
    if (N[4 * nc:5 * nc] * D).sum() < 0:
        F = [q[::-1] for q in F]
    W = cx.like(V); k = (smoothstep(z[0] + 4, z[0] + 40, V[:, 2]) * .5)[:, None]; g.add(V, F, W * (1 - k) + cx.one("Neck", len(V)) * k, sw=sw, color=np.repeat([.80, .92, 1, 1, 1, 1, 1, .8, .7, .66, .66, .7], nc)); return E


def neck_tube(cx, g, z=(1372, 1392), hgt=34, t=5.0, h=3.0, sw=0, roll=True, n=96, uv=None):
    """立ち襟・タートルネック"""
    zz = lambda a: lerp(z[0], z[1], .5 - .5 * np.cos(a)); L = [(0, h), (0, h + t * .8), (hgt * .5, h + t), (hgt, h + t), (hgt + 3, h + t * .6), (hgt + 2, h), (hgt - 10, h - 1.0)]
    if roll:
        L = [(0, h), (2, h + t * .7), (hgt * .30, h + t), (hgt * .26, h + t * 1.75), (hgt * .5, h + t * 2.0), (hgt * .92, h + t * 1.8), (hgt + 3, h + t * .9), (hgt + 1, h), (hgt - 10, h - 1.0)]
    base = lambda p: body_sdf(np.column_stack([p[:, 0], p[:, 1], np.minimum(p[:, 2], 1424)])); R = [ring_at(base, lambda a, d=d: zz(a) + d, n, k, r1=110)[0] for d, k in L]; V, F, nr, nc = loft(R); N = vertex_normals(V, F); m = nr // 2 * n
    if (N[m:m + n] * (V[m:m + n] - [0, 24, 0]) * [1, 1, 0]).sum() < 0:
        F = [q[::-1] for q in F]
    V[:n] += (V[:n] - [0, 24, 0]) * [.10, .10, 0] - [0, 0, 7.0]; P = V.copy(); W = cx.like(P); f = smoothstep(1384, 1420, V[:, 2])[:, None]; W = W * (1 - f * .6) + cx.one("Neck", len(V)) * f * .6
    g.add(V, F, W, sw=sw, color=np.repeat(np.where(np.arange(nr) >= nr - 2, .7, np.where((np.arange(nr) == 2) & roll, .74, 1.0)), n)); return R


# ------------------------------------------------------------------ 靴
def shoe_sdf(q, g=4.0, toe=0.0):
    """靴の甲。いちばん張り出す高さより下はまっすぐ底へ落とす"""
    q = np.column_stack([q[:, 0], q[:, 1], np.maximum(q[:, 2], 43.0)]); d = ellipsoid(q, (0, 61, 58), (28 + g, 36 + g, 36 + g)); d = smin(d, capsule(q, (0, 44, 100), (0, 16, 84), 29 + g, 27.5 + g), 20); d = smin(d, capsule(q, (0, 16, 78), (1, -46, 49), 29 + g, 20.5 + g), 22)
    d = smin(d, ellipsoid(q, (3, -58, 45), (43 + g, 48 + g, 19 + g)), 18); d = smin(d, foot_sdf(q) - g, 8); return smin(d, ellipsoid(q, (1 - toe * .2, -92 - toe * .3, 42), (32 + g - toe * .5, 37 + g + toe * .7, 16.5 + g * .8)), 16)


HS, NH, NS, NT = 30, 9, 11, 10                                   # 靴の片側の列数と、かかと・横・つま先への割り当て


def shoe_grid(s, zb, zr=108.0, rows=13, shaft=()):
    """足の座標で、底の縁から甲と足首までの格子を作る。s: 面。shaft: 足首から上の輪の高さ"""
    j = np.arange(HS + 1); y = np.interp(j, [0, NH, NH + NS, HS], [42, 42, -72, -72]); az = np.interp(j, [0, NH, NH + NS, HS], [0, 90, 90, 180]) * np.pi / 180; jc = NH + 5; x0 = np.interp(y, [-72, -50, 40], [1.5, 2, 0])
    C = np.stack([x0, y, 0 * y + 41], 1); H = np.stack([np.sin(az), np.cos(az), 0 * az], 1); ang = np.interp(j, [0, jc], [0, np.pi]); f = lambda sg: (lambda p: s(p * [1, 1, 1]))
    def side(sg):
        R = [suit.cast(s, C * [1, 1, 0] + [0, 0, z], H * [sg, 1, 1], r1=90) for z in np.linspace(zb, 41, 4)]; A = R[-1]
        zz = zr + 10 * np.interp(j, [0, jc], [-1, 1]); ring = suit.cast(s, np.stack([0 * y, 0 * y + 46, zz], 1), np.stack([np.sin(ang) * sg, np.cos(ang), 0 * ang], 1), r1=110)
        yr = np.interp(j, [jc, HS], [0, -101.0]); top = suit.cast(s, np.stack([np.interp(yr, [-100, -50, 20], [1, 2, 0]), yr, 0 * yr + 40], 1), np.tile([0, 0, 1.0], (HS + 1, 1)), r1=110)
        E = np.where((j < jc)[:, None], ring, top); E[jc] = ring[jc]
        for k in (1, 2, 3):                                         # 足首の輪から甲の峰へなめらかに
            E[jc + k] = suit.cast(s, C[[jc + k]], unit(lerp(ring[jc], top[jc + 4], k / 4)[None] - C[[jc + k]]), r1=130)[0]
        for t in np.linspace(0, 1, rows)[1:]:
            P = lerp(A, E, t) + unit(lerp(A, E, .5) - C) * (22 * np.sin(np.pi * t))[..., None]; R.append(E if t == 1 else suit.cast(s, C, unit(P - C), r1=140))
        for z in shaft:
            zq = np.where(j <= jc, z + 0 * j, 0); q = suit.cast(s, np.stack([0 * y, 0 * y + np.interp(z, [100, 200, 300, 420], [47, 46, 46, 44]), zq + (zr - z + 0) * 0], 1), np.stack([np.sin(ang) * sg, np.cos(ang), 0 * ang], 1), r1=120); R.append(q)
        return np.array(R)
    a, b = side(1), side(-1); nr = 4 + rows - 1; K = 2 * HS; V = [np.concatenate([a[r], b[r][1:HS][::-1]]) for r in range(nr)]; idx = np.arange(nr * K).reshape(nr, K); q = idx[nr - 1].copy()
    for k in range(jc, HS):
        q[K - k] = q[k]
    idx[nr - 1] = q; F = [tuple(int(idx[r + u, (c + w) % K]) for u, w in ((0, 0), (0, 1), (1, 1), (1, 0))) for r in range(nr - 1) for c in range(K)]; n0 = nr * K; ring = [k for k in range(jc + 1)] + [K - k for k in range(jc - 1, 0, -1)]; prev = [int(q[k]) for k in ring]; m = len(ring); V = [np.vstack(V)]
    for z in range(len(shaft)):
        V.append(np.vstack([a[nr + z][: jc + 1], b[nr + z][1:jc][::-1]])); cur = [n0 + z * m + k for k in range(m)]; F += [(prev[k], prev[(k + 1) % m], cur[(k + 1) % m], cur[k]) for k in range(m)]; prev = cur
    return np.vstack(V), F


def shoes(cx, o, name, color, shade, top, g=3.0, sole=(SOLE - 18, SOLE + 2), solecol="#2c2830", grow=2.0, toe=0.0, shaft=None, trim=None, spec=.06, arch=0.0, paint=None, sw=None, size=256, line="#1f1a24", rim=True):
    """靴。top: 足の前後位置 y → 履き口の高さ。shaft: ブーツの筒 (高さ, ゆとり)。sole: 底の下と上の高さ。arch: 土踏まずの下のすき間"""
    b = cx.b; P = b.V; G = Garment(name, size, dict(color=color, shade=shade, thr=.08, soft=.30, rim=.06, spec=spec, line=line)); G.sw = {0: None, 1: "#3a3138", 2: solecol, 3: trim or "#ffffff", **(sw or {})}
    ys, zs = zip(*top); f = lambda q: np.interp(q[:, 1], ys, zs) - q[:, 2]; s = lambda q: shoe_sdf(q, g, toe); hi = []
    if shaft:
        hs, es = zip(*shaft); s0 = s; s = lambda q: smin(np.maximum(s0(q), q[:, 2] - 150), np.maximum(suit.leg_sdf(from_foot(q)) - np.interp(q[:, 2], hs, es), 86 - q[:, 2]), 14); ht = max(z for z in zs) + 14; hi = np.linspace(128, ht, max(2, int((ht - 118) / 16)))
    V, F = shoe_grid(s, sole[1] - 3, shaft=hi); L = laplacian_matrix(len(V), F); used = np.unique([i for q in F for i in q]); e = np.zeros(len(V), bool)
    F = suit.Suit.orient(V, F); N = vertex_normals(V, F); k = np.arange(HS * 2) + 2 * HS * 2
    if (N[k] * (V[k] - V[k].mean(0))).sum() < 0:
        F = [q[::-1] for q in F]
    for q in Piece(V, F, F, {}).loops():
        e[q] = True
    V[used] = relax(V, F, s, e, iters=10)[used]; vz = V[:, 2]; u = np.arctan2(V[:, 0], V[:, 1] + 10) / (2 * np.pi) + .5; zm = vz.max(); UV = []
    for q in F:
        a = u[list(q)].copy(); a += (np.ptp(a) > .5) * (a < .5); UV.append([(float(np.clip(.02 + .92 * x, 0, .995)), float(lerp(.05, .98, (vz[i] - 20) / (zm - 20)))) for x, i in zip(a, q)])
    for sg in (1, -1):
        Pw = from_foot(V) * [sg, 1, 1]; W = foot_w(cx, V, sg); t = smoothstep(84, 112, V[:, 2])[:, None]; W = W * (1 - t) + cx.like(Pw) * t; T = [tuple(q) if sg > 0 else tuple(q[::-1]) for q in F]; U = UV if sg > 0 else [q[::-1] for q in UV]
        p = Piece(Pw, T, U, {"W": W, "part": np.full(len(V), 2.0 * sg)}, cx.bones).compact(); fw = lambda x: f(to_foot(x)); p = cut(p, fw(p.V)); lp = [q for q in p.loops() if p.V[q, 2].mean() > sole[1] + 6 or np.ptp(p.V[q, 2]) > 12]; G.piece(p, e=fw(p.V), thick=2.0, depth=9, loops=lp)
        if trim and rim:
            for q in lp:
                G.trim(p, q, [(-4, -.4), (-4, 1.0), (-.2, 1.4), (1, .4), (.4, -1.6)], 3)
    o.hide(np.where(np.abs(b.part) == 2, f(to_foot(P)) + 2, -99))
    j = np.linspace(0, 2 * np.pi, 160, endpoint=False); D = unit(np.stack([np.sin(j) * .5, np.cos(j), 0 * j], 1)); O = suit.cast(s, np.tile([1.0, -14, 41], (160, 1)), D, r1=150)[:, :2]; d = np.gradient(np.vstack([O[-1:], O, O[:1]]), axis=0)[1:-1]; n = unit(np.stack([d[:, 1], -d[:, 0]], 1)); n *= np.sign(((O - O.mean(0)) * n).sum()); O = spline(O + n * grow, 88, closed=True, power=1.0)
    z0, z1 = sole; V, F, r = slab(O, z0, z1, 2.0); h = 1 - np.clip((V[:, 2] - z0) / (z1 - z0), 0, 1); y = V[:, 1]; V[:, 2] += h * (arch * smoothstep(36, 32, y) * smoothstep(-44, -2, y) + 4.0 * smoothstep(-88, -140, y)); both(cx, G, V, F, 2, color=np.where(r < 3, .7, np.where(r < 8, .95, 1.0)))
    o.parts.append((G, paint)); o.lift = -z0; return G


SLIP_ON = [(-150, 200), (-86, 200), (-74, 78), (-60, 58), (-20, 50), (20, 55), (58, 76), (100, 84)]


# ------------------------------------------------------------------ 運動着
def sport(cx):
    b = cx.b; P = b.V; o = Outfit("sport", "スポーツウェア", base=["Akane_Shoes"]); base_shoes(cx, o)
    g = Garment("SportTop", 1024, dict(color="#f0ecee", shade="#bdb2c4", thr=.05, soft=.34, rim=.04)); g.sw = {0: None, 1: "#b7adbd", 2: "#36b39a"}
    def ft(q):
        x, y, z = np.abs(q[:, 0]), q[:, 1], q[:, 2]; bk = smoothstep(0, 40, y); xf = np.interp(z, [1240, 1275, 1300, 1340, 1385], [150, 118, 99, 87, 80]); xb = np.interp(z, [1240, 1275, 1300, 1340, 1385], [150, 104, 80, 64, 66])
        return np.minimum(np.minimum(neck_line(q, 1318, 1336, 60), z - 968), lerp(xf, xb, bk) - x)
    f = taut(lambda q: lerp(5.0, 2.8, smoothstep(1080, 1190, q[:, 2])))
    sel = (b.part == 0) & (P[:, 2] > 940) & (P[:, 2] < 1384.5); p = shell(b, sel, f, "top", W=cx.wt); p = cut(p, ft(p.V)); p = raise_(p, lambda v: top_folds(v, .35)); g.piece(p, e=ft(p.V), thick=1.6, depth=5)
    for lp in p.loops():
        if p.V[lp, 2].mean() > 1200:
            g.trim(p, lp, [(-7, -.3), (-7, .9), (-.2, 1.2), (.8, .3), (.4, -1.4)], 2)
    def pt(c, P, e):
        u, z, y = unroll(P), P[..., 2], P[..., 1]; au = np.abs(u); c.h = top_folds(P, .55); c.folds(P); side = np.interp(z, [960, 1120, 1262, 1300], [128, 118, 134, 150])
        c.ink("#36b39a", smoothstep(-.8, .8, np.minimum(au - side, side + 62 - au)) * (z < 1290)); seam(c, au - side, z < 1290); seam(c, au - side - 62, z < 1290); seam(c, e - 14, z < 1000, .84)
        t = poly(u, z, [(44, 1296), (52, 1300), (62, 1308), (58, 1298), (70, 1300), (56, 1290), (50, 1292)]); c.ink("#36b39a", smoothstep(-.5, .5, t))
    o.parts.append((g, pt)); o.hide(np.where(b.part == 0, ft(P), -99))
    k = Garment("Leggings", 1024, dict(color="#34343f", shade="#17171f", thr=.0, soft=.34, rim=.07, spec=.06, line="#101018")); k.sw = {0: None, 1: "#15151c", 2: "#36b39a"}
    fl = lambda q: np.minimum(q[:, 2] - (292 + 10 * (q[:, 1] < 40)), 992 - q[:, 2]); sel = ((b.part == 0) | (np.abs(b.part) == 2)) & (P[:, 2] < 1030) & (P[:, 2] > 240); p = shell(b, sel, off(1.9), "pants", W=cx.wt, iters=8); p = cut(p, fl(p.V)); k.piece(p, e=fl(p.V), thick=1.4, depth=5)
    def pl(c, P, e):
        x, y, z = np.abs(P[..., 0]), P[..., 1], P[..., 2]; cx_, cy, hw, d = suit.leg_section(np.clip(z, 100, 985)); a = np.arctan2(x - cx_, -(y - cy)); leg = smoothstep(900, 800, z)
        w = np.interp(z, [290, 480, 700, 880, 990], [.30, .22, .30, .42, .5]); aa = lerp(np.arctan2(x, -(y - 10)), a, leg); m = smoothstep(.05, -.05, np.abs(aa - 1.62) - w); c.ink("#36b39a", m * .0 + smoothstep(.03, -.03, np.abs(np.abs(aa - 1.62) - w) - .035) * (x > 30)); c.shade([1.5, 1.5, 1.55], m * .55 * (x > 30))
        c.h = _legfolds(P) * .5; c.folds(P, 1.6, .35); c.shade([1.7, 1.7, 1.75], .35 * np.exp(-((a + .15) / .35) ** 2) * leg); seam(c, e - 12, z < 330, .7)
    o.parts.append((k, pl)); o.hide(np.where((b.part == 0) | (np.abs(b.part) == 2), fl(P), -99)); socks(cx, o, 150); wrist(cx, g, 2)
    o.tints = {"ホワイト × ミント": {}, "ブラック": {"SportTop": "#3c3c49"}, "サックス": {"SportTop": "#8fb8de"}}; return o


def _legfolds(P):
    from .lower import jeans_height
    return jeans_height(P)


def wrist(cx, g, sw, s0=WR - 34, w=30):
    """手首のバンド"""
    for s in (1,):
        A = _AX[np.abs(_AS - s0).argmin()]; T = _AT[np.abs(_AS - s0).argmin()]; e1 = unit(np.array([0, 1.0, 0]) - T * T[1]); e2 = np.cross(T, e1); q = np.linspace(0, 2 * np.pi, 28, endpoint=False); D = np.cos(q)[:, None] * e1 + np.sin(q)[:, None] * e2
        R = [suit.cast(lambda p: limb_arm(p) - h, A + T * d, D, r1=60) for d, h in ((0, -1), (0, 3), (3, 5), (w / 2, 5.6), (w - 3, 5), (w, 3), (w, -1))]; V, F, nr, nc = loft(R); F = suit.Suit.orient(V, F)
        if (vertex_normals(V, F)[3 * 28:4 * 28] * D).sum() < 0:
            F = [f[::-1] for f in F]
        g.add(V, F, cx.like(V), sw=sw, color=np.repeat([.7, .9, 1, 1, 1, .9, .7], 28))


def limb_arm(p):
    from .limbs import arm_sdf
    return arm_sdf(p)


def base_shoes(cx, o):
    """もとのスニーカーをはく"""
    b = cx.b; o.hide(np.where(np.abs(b.part) == 2, 108 - b.V[:, 2], -99)); o.lift = 0.0


def socks(cx, o, z=190, color="#f6f3f4", shade="#c3b9c8", name="Socks", foot=False, d=1.8, ribs=True):
    b = cx.b; P = b.V; g = Garment(name, 256, dict(color=color, shade=shade, thr=.05, soft=.35, rim=.02)); g.sw = {0: None, 1: shade}; f = lambda q: np.minimum(z - q[:, 2], q[:, 2] - (-9 if foot else 74)); s = lambda p: smin(foot_sdf(to_foot(p)), np.maximum(suit.leg_sdf(p), 84 - p[:, 2]), 10) - d
    p = shell(b, (np.abs(b.part) == 2) & (P[:, 2] < z + 40) & (P[:, 2] > (-1 if foot else 50)), s, "pants", W=cx.wt, iters=6); p = cut(p, f(p.V)) if not foot else cut(p, z - p.V[:, 2]); g.piece(p, e=z - p.V[:, 2], thick=1.5, depth=5)
    def pt(c, P, e):
        x, y = np.abs(P[..., 0]) - 88, P[..., 1] - 46
        if ribs:
            rib(c, P, smoothstep(34, 30, e), np.arctan2(x, y) * 32, 5.4, .5)
    o.parts.append((g, pt)); o.hide(np.where(np.abs(b.part) == 2, z - P[:, 2], -99)); return g


# ------------------------------------------------------------------ パーカーとショートパンツ
def hoodie(cx):
    b = cx.b; P = b.V; o = Outfit("hoodie", "パーカー", base=["Akane_Shoes"]); base_shoes(cx, o); a_, _ = arm_s(P)
    g = Garment("Hoodie", 1024, dict(color="#84b8ac", shade="#4f7f84", thr=.06, soft=.36, rim=.04)); g.sw = {0: None, 1: "#4a6f70", 2: "#f5f1ec", 3: "#c9c3c0"}
    S, R = (0, 90, 200, 300, WR - 52, WR - 26, WR - 6), (50, 51, 49, 47, 46, 35, 31); top = drape(4, 5, S, R, waist=10)
    f = lambda q: smin(top(q) - 9 * np.exp(-((q[:, 2] - 1012) / 26) ** 2) + 3 * smoothstep(985, 965, q[:, 2]), body_sdf(q) - 7, 12); f = hug(f, 6)
    ff = lambda q: np.minimum(np.minimum(neck_line(q, 1366, 1392, 56), hem_z(q, 938)), WR - 8 - arm_s(q)[0]); p = shell(b, sel_top(b, WR + 14, 915), f, "top", W=cx.wt); p = cut(p, ff(p.V)); p = raise_(p, lambda v: top_folds(v, 1.0, end=WR - 60) * smoothstep(985, 1005, v[:, 2])); g.piece(p, e=ff(p.V), thick=2.6, depth=9)
    k = p.copy(); u, z = np.abs(unroll(k.V)), k.V[:, 2]; fp = np.minimum(poly(u, z, [(-90, 992), (90, 992), (90, 1022), (58, 1082), (-58, 1082), (-90, 1022)]), np.where(k.V[:, 1] < 0, 99, -99)); k = cut(k, fp); k.V = k.V + k.normals() * 3.2; k.UV = [[(x * .30 + .35, y) for x, y in q] for q in k.UV]
    g.piece(k, e=np.full(len(k.V), 60.0), tag="pocket", thick=3.5, depth=3)
    hood(cx, g, f)
    for s in (1, -1):                                              # ひも
        c = spline(np.array([(20 * s, -62, 1372), (22 * s, -84, 1350), (24 * s, -112, 1312), (23 * s, -140, 1270), (24 * s, -146, 1238)], float), 24); c = np.array([v + unit(grad(f, v[None]))[0] * max(0, 4.2 - f(v[None])[0]) for v in c]); V, F, _ = tube(c, 2.4, 8); g.add(V, F, cx.like(V), sw=2); V, F, _ = tube(np.array([c[-1] + [0, 0, 2], c[-1] - [0, 0, 6], c[-1] - [0, 0, 14]]), 3.4, 8); g.add(V, F, cx.like(V), sw=3)
    def pt(c, P, e):
        u, z, y = unroll(P), P[..., 2], P[..., 1]; s, d = arm_s(P); arm = c.arm; an = np.arctan2(d[..., 1], d[..., 0]); hem = smoothstep(982, 978, z) * (~arm); cu = arm * smoothstep(WR - 38, WR - 34, s)
        c.h = top_folds(P, 1.1, end=WR - 60) * (1 - hem) * (1 - cu); c.folds(P); rib(c, P, hem, u, 6.0, .7); rib(c, P, cu, an * 34, 5.4, .6); seam(c, z - 980, ~arm, .66); seam(c, s - WR + 36, arm, .66); seam(c, np.abs(u) - 157, (z < 1255) & ~arm, .82)
        q = (np.abs(e - 60) < 2.0) & (z < 1100); c.shade([.94, .94, .95], q * 1.0); w = poly(np.abs(u), z, [(-90, 992), (90, 992), (90, 1022), (58, 1082), (-58, 1082), (-90, 1022)]); seam(c, w - 5, q, .72); c.shade([.62, .62, .66], (~q) * smoothstep(4, -1, np.abs(w)) * (z < 1100) * (y < 0) * (z > 985))
    o.parts.append((g, pt)); o.hide(np.where((np.abs(b.part) == 1) | (b.part == 0), ff(P), -99)); shorts(cx, o); socks(cx, o, 205); o.tints = {"ミント": {}, "オートミール": {"Hoodie": "#e6ddcf"}, "ネイビー": {"Hoodie": "#46557c"}, "ラベンダー": {"Hoodie": "#b9a7d3"}}; return o


def hood(cx, g, f):
    """背中へ倒したフード。襟ぐりに沿う筒で、正面で合わさり、背中で大きく垂れる"""
    n, m = 72, 22; a = np.linspace(-np.pi + .05, np.pi - .05, n); q = np.linspace(0, 2 * np.pi, m, endpoint=False); bk = .5 + .5 * np.cos(a); D = np.stack([np.sin(a), np.cos(a), 0 * a], 1); up = np.array([0, 0, 1.0])
    P, _ = neck_ring(f, lambda t: lerp(1366, 1384, smoothstep(0, .45, bk)), np.pi - a, 6, 3); r1 = lerp(8, 26, bk ** 1.5) * lerp(.55, 1, smoothstep(0, .12, bk)); r2 = lerp(11, 34, bk ** 1.4) * lerp(.55, 1, smoothstep(0, .12, bk)); P = even(walk(f, P, D * .8 - up, r2 * lerp(.15, .95, bk), 0, 6), 3.5)
    N = unit(even(unit(grad(f, P)), 4.0)); T = unit(np.gradient(P, axis=0)); N = unit(N - (N * T).sum(1, keepdims=True) * T); S = np.cross(T, N); S = S * np.sign(S[:, 2:3]); C = P + N * (r1 * .80)[:, None]; R = []
    for i in range(n):
        e = np.sign(np.cos(q)) * np.abs(np.cos(q)) ** .85 * r1[i]; w = np.sin(q) * r2[i]; w = np.where(w < 0, w * (1 + .30 * bk[i]), w); R.append(C[i] + N[i] * (e * (1 + .10 * bk[i] * np.sin(3 * a[i])))[:, None] + S[i] * w[:, None])
    V = np.array(R).reshape(-1, 3); F = grid_faces(n, m, wrap=True) + [tuple(range(m)), tuple(range((n - 1) * m, n * m))]; F = suit.Suit.orient(V, F); lp = np.tile(q, n); B = np.repeat(bk, m)
    if (vertex_normals(V, F)[10 * m:20 * m] * (V[10 * m:20 * m] - np.repeat(C[10:20], m, 0))).sum() < 0:
        F = [x[::-1] for x in F]
    mouth = np.exp(-((lp - 1.45) / .26) ** 2); V = V - np.repeat(S, m, 0) * (mouth * np.repeat(r2, m) * .34)[:, None]; g.add(V, F, cx.like(V), sw=0, color=1 - .46 * mouth - .20 * smoothstep(-.35, -.95, np.sin(lp)), tag="hood")


def shorts(cx, o, color="#5b6f98", shade="#2f3b5f", z=772):
    b = cx.b; P = b.V; g = Garment("Shorts", 1024, dict(color=color, shade=shade, thr=.03, soft=.36, rim=.04, line="#1b2036")); g.sw = {0: None, 1: "#39466b", 2: "#d9dbe2", 3: "#c08a55"}; f = legs_sdf([(985, 3, 3), (900, 5, 5), (840, 10, 9), (770, 17, 15), (700, 20, 18)], 3.6); zl = lambda q: z - 12 * smoothstep(60, 150, np.abs(q[:, 0])) * -1; ff = lambda q: np.minimum(q[:, 2] - zl(q), 1000 - q[:, 2])
    sel = ((b.part == 0) | (np.abs(b.part) == 2)) & (P[:, 2] < 1030) & (P[:, 2] > 720); p = shell(b, sel, f, "pants", W=cx.wt); p = cut(p, ff(p.V)); p = raise_(p, lambda v: _legfolds(v) * .8); g.piece(p, e=ff(p.V), thick=2.4, depth=12)
    for lp in p.loops():
        if p.V[lp, 2].mean() < 850:
            g.trim(p, lp, [(-15, -.5), (-15, 2.2), (-13, 3.2), (-1.5, 3.4), (0, 2.0), (0, -1)], 0, color=np.repeat([.6, .82, 1.06, 1.06, .9, .6], len(lp)))
    def pt(c, P, e):
        from .paint import noise; x, y, z = np.abs(P[..., 0]), P[..., 1], P[..., 2]; n = c.s; c.h = _legfolds(P); c.L *= 1 + (noise(n, n, (18, .7), 3) * .035 + noise(n, n, (.7, 14), 4) * .025)[..., None]; c.folds(P, .9, .32); c.shade([1.28, 1.24, 1.16], .55 * blob(x, z, 84, 830, 40, 50)); fr = y < -20
        for w, a in ((22, .9), (26, .9)):
            c.ink("#c9965f", a * fr * stroke(x, z, spline([(w, 985), (w, 930), (w * .7, 906), (4, 892)], 14), 1.3, .5) * (P[..., 0] > 0))
        c.shade([.55, .55, .6], fr * smoothstep(1.5, .5, x) * (z > 868)); c.ink("#c9965f", .9 * (y < 20) * stroke(x, z, spline([(92, 985), (98, 962), (118, 944), (152, 936)], 14), 1.3, .5)); c.shade([.5, .5, .56], (y < 20) * stroke(x, z, spline([(90, 985), (95.5, 964), (116, 947), (152, 939.5)], 14), 1.8, .8))
        bk = y > 40; pk = poly(x, z, [(44, 962), (140, 960), (143, 893), (98, 868), (53, 892)]); c.h = c.h + .9 * smoothstep(-.5, .5, pk) * bk; c.shade([.5, .5, .56], bk * smoothstep(1.6, .6, np.abs(pk))); c.ink("#c9965f", .9 * bk * smoothstep(1.0, .4, np.abs(pk - 4)))
    o.parts.append((g, pt)); o.hide(np.where((b.part == 0) | (np.abs(b.part) == 2), ff(P), -99)); return g


# ------------------------------------------------------------------ 夏のワンピース
def sundress(cx):
    b = cx.b; P = b.V; o = Outfit("sundress", "夏のワンピース", kneel=True); g = Garment("DressTop", 1024, dict(color="#f7f4f2", shade="#c0b4cc", thr=.10, soft=.42, rim=.02)); g.sw = {0: None, 1: "#b9aec6", 2: "#8fb4dd", 3: "#fffdfb"}
    def ff(q):
        x, y, z = np.abs(q[:, 0]), q[:, 1], q[:, 2]; bk = smoothstep(0, 40, y); st = np.minimum(x - 56, 84 - x); body = lerp(1300 + 8 * np.exp(-((x - 62) / 30) ** 2) - 6 * np.exp(-(x / 16) ** 2), 1296, bk) - z; body = np.where(x > 100, np.minimum(body, 1268 - z + (118 - x) * .4), body); return np.minimum(np.maximum(body, st), z - 1070)
    f = taut(lambda q: lerp(6.0, 3.4, smoothstep(1100, 1200, q[:, 2]))); p = shell(b, (b.part == 0) & (P[:, 2] > 1040) & (P[:, 2] < 1384.5), f, "top", W=cx.wt); p = cut(p, ff(p.V)); g.piece(p, e=ff(p.V), thick=2.0, depth=6)
    for lp in p.loops():
        if p.V[lp, 2].mean() > 1150:
            g.trim(p, lp, [(-4.5, -.3), (-4.5, 1.0), (-.2, 1.4), (.9, .4), (.5, -1.5)], 3)
    def flowers(c, u, v, m, seed=3, pitch=46.0, sc=1.0, cols=("#7fa8d8", "#a9c5e8")):
        r = np.random.default_rng(seed); gx, gy = np.floor(u / pitch), np.floor(v / pitch)
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                i, j = gx + dx, gy + dy; h = np.sin(i * 12.9898 + j * 78.233 + seed) * 43758.5453; h = h - np.floor(h); h2 = np.modf(h * 57.31)[0]; h3 = np.modf(h * 131.7)[0]; x, y = u - (i + .5 + (h - .5) * .55) * pitch, v - (j + .5 + (h2 - .5) * .55) * pitch
                rr, an = np.hypot(x, y), np.arctan2(y, x) + h3 * 6.28; pet = (6.2 + 2.2 * np.cos(5 * an)) * sc * (.75 + .5 * h2); k = h3 > .22
                for q, cc in enumerate(cols):
                    c.ink(cc, m * k * ((h2 > .5) == bool(q)) * smoothstep(.7, -.7, rr - pet)); 
                c.ink("#fff3c4", m * k * smoothstep(.6, -.6, rr - 1.9 * sc)); lf = np.abs(y - 9 * sc) / 2.2 + np.abs(x - 6 * sc) / 5.5; c.ink("#9cc39a", m * k * smoothstep(1.15, .85, lf))
    def pt(c, P, e):
        u, z = unroll(P), P[..., 2]; from .body import shirt_height; c.h = shirt_height(P) * .4 + .9 * np.sin(u * .32) * np.exp(-((z - 1080) / 26) ** 2); c.folds(P); flowers(c, u, z, 1.0); seam(c, np.abs(np.abs(u) - 62 - (z - 1180) * .10), z < 1210, .84)
    o.parts.append((g, pt)); k = Garment("DressSkirt", 1024, dict(color="#f7f4f2", shade="#c0b4cc", thr=.10, soft=.42, rim=.02, double=True)); k.sw = {0: None, 1: "#b9aec6", 2: "#8fb4dd"}
    skirt(cx, k, 1084, 566, (92, 118, 100), 5.0, ("gather", 15, 9.0), K=168, rows=34, power=.86, info=dict(stiff=[.5, .16, .08, .05, .05], grav=5.0))
    def ps(c, P, e):
        th = np.arctan2(P[..., 0], -(P[..., 1] - 10)); u = th * 190; z = P[..., 2]; flowers(c, u, z, 1.0, 5); c.ink("#8fb4dd", smoothstep(.8, -.8, np.abs(e - 24) - 2.2)); c.shade([.86, .84, .92], smoothstep(1.2, .3, np.abs(e - 10))); c.shade([.90, .88, .95], .6 * smoothstep(1060, 1088, z))
    o.parts.append((k, ps)); t = Garment("DressBelt", 128, dict(color="#8fb4dd", shade="#5a78ac", thr=.05, soft=.35, rim=.04)); t.sw = {0: None, 1: "#5a78ac"}; belt(cx, t, lambda q: body_sdf(q) - 6, 1082, 30, 3.0, 0); V, F, col = bow(np.array([0, 78.0, 1084]), (0, 1, 0), 62, 30); t.add(V, F, cx.like(V), sw=0, color=col); o.parts.append((t, None)); o.hide(np.where(b.part == 0, ff(P), -99)); inner_shorts(cx, o, "#efe9ee", 812)
    strap_sandals(cx, o); o.tints = {"ホワイト": {}, "レモン": {"DressTop": "#f8edb5", "DressSkirt": "#f8edb5"}, "ピンク": {"DressTop": "#f6d3d6", "DressSkirt": "#f6d3d6"}}; return o


def strap_sandals(cx, o, color="#c99a6a", shade="#8a5f45"):
    g = Garment("StrapSandals", 128, dict(color=color, shade=shade, thr=.05, soft=.32, rim=.04, spec=.12)); g.sw = {0: None, 1: "#8a5f45", 2: "#e8d3b4", 3: "#e2c46b"}; O = foot_outline(4.0, toe=2); V, F, r = slab(O, SOLE - 16, SOLE - 1, 2.0); both(cx, g, V, F, 2, color=np.where(r < 5, .72, 1.0)); f = foot_sdf
    full = lambda q: smin(foot_sdf(q), np.maximum(suit.leg_sdf(from_foot(q)), 84 - q[:, 2]), 10)
    for y0, dy, w in ((-78, 10, 15), (-40, -14, 13)):
        a = np.linspace(-1.75, 1.75, 34); D = unit(np.stack([np.sin(a) * 1.4, 0 * a, np.cos(a)], 1)); y = y0 + dy * np.sin(a); C = np.stack([0 * a + 2, y, 0 * a + 40], 1); q = suit.cast(lambda v: f(v) - 1.2, C, D, r1=80); q[:, 2] = np.maximum(q[:, 2], SOLE - 2); q = spline(q, 34, power=1.0); n = unit(grad(f, q)); V, F = ribbon(q, n, w, 2.4); both(cx, g, V, F, 0)
    a = np.linspace(0, 2 * np.pi, 41); q = np.stack([np.sin(a), -np.cos(a), 0 * a], 1); C = np.array([0, 47, 0]) + np.stack([0 * a, 0 * a, 104 + 5 * np.cos(a)], 1); q = suit.cast(lambda v: full(v) - 1.0, C, q, r1=80); n = unit(grad(full, q)); V, F = ribbon(q, n, 9, 2.2); both(cx, g, V, F, 0, W=lambda v, s: cx.like(v)); V, F, _ = tube(np.array([[-33, 40, 100], [-35.5, 40, 100]], float), 6, 12); both(cx, g, V, F, 3, W=lambda v, s: cx.like(v))
    q = spline(np.array([(0, -44, 80), (0, -20, 88), (0, 6, 100)], float), 14); q = project(lambda v: full(v) - 1.0, q, 6); n = unit(grad(full, q)); V, F = ribbon(q, n, 8, 2.2); both(cx, g, V, F, 0); o.parts.append((g, None)); o.lift = -(SOLE - 16.0)


def path_on(f, pts, n, h, c=(0, 24)):
    """(向き 度, 高さ) の列を結ぶ、面 f の上の線と面の向き"""
    q = spline(np.array(pts, float), n, power=1.0); a = np.radians(q[:, 0]); D = np.stack([np.sin(a), -np.cos(a), 0 * a], 1)
    P = suit.cast(lambda p: f(p) - h, np.stack([0 * a + c[0], 0 * a + c[1], q[:, 1]], 1), D, r1=260); P = spline(P, n, power=1.0)
    return P, unit(grad(f, P))


def top(cx, g, f, ff, s1, z0, folds=1.0, thick=2.2, depth=8, end=WR - 20, iters=24, cuff=None):
    b = cx.b; p = shell(b, sel_top(b, s1 + 22, z0 - 24), f, "top", W=cx.wt, iters=iters); e = ff(p.V)
    if cuff:
        e = np.where(np.abs(p.A["part"]) == 1, np.minimum(e, cuff - arm_s(p.V)[0]), e)
    p = cut(p, e)
    if folds:
        p = raise_(p, lambda v: top_folds(v, folds, end=end))
    lp = p.loops(); hi = [q for q in lp if p.V[q, 2].mean() > 1300]; lo = [q for q in lp if p.V[q, 2].mean() <= 1300]; g.piece(p, e=ff(p.V), thick=thick, depth=depth, loops=lo)
    for V, F, i, c in lip(p, min(thick, 2.0), 5.0, loops=hi):
        g.add(V, F, p.A["W"][i], sw=1, color=c)
    return p


def cover_top(cx, o, ff, cuff=None):
    b = cx.b; e = ff(b.V)
    if cuff:
        e = np.where(np.abs(b.part) == 1, np.minimum(e, cuff - arm_s(b.V)[0]), e)
    o.hide(np.where((np.abs(b.part) == 1) | (b.part == 0), e, -99))


def pants(cx, o, name, table, zhem, color, shade, hip=3.6, folds=.8, line="#1a1a26", crease=False, waist=1000, paint=None, sw=None, spec=0):
    """長ズボン"""
    b = cx.b; P = b.V; g = Garment(name, 1024, dict(color=color, shade=shade, thr=.04, soft=.36, rim=.05, spec=spec, line=line)); g.sw = {0: None, 1: shade, 2: "#f5f1ec", **(sw or {})}; f = legs_sdf(table, hip); ff = lambda q: np.minimum(q[:, 2] - zhem - (20 * smoothstep(20, -30, q[:, 1]) if zhem < 118 else 0), waist - q[:, 2])
    s = f if zhem > 118 else lambda p: f(p); sel = ((b.part == 0) | (np.abs(b.part) == 2)) & (P[:, 2] < waist + 30) & ((P[:, 2] > zhem - 40) & (np.abs(b.row) < 200)); base = P.copy()
    if zhem < 118:                                                # 足首より下は、足の格子を縦の筒に置き直してから使う
        for sg in (1, -1):
            R = b.leg[sg]; k0 = b.legrows - 6; zz = np.linspace(P[R[k0], 2].mean(), zhem - 25, 22)
            for i, z in enumerate(zz):
                r = R[k0 + i]; base[r] = P[R[k0]]; base[r, 2] = z
        sel = ((b.part == 0) | (np.abs(b.part) == 2)) & (P[:, 2] < waist + 30)
        for sg in (1, -1):
            sel[b.leg[sg][k0 + 22:].ravel()] = False
    f0 = f; f = f0 if zhem >= 118 else (lambda p: smin(f0(p), np.maximum(foot_sdf(to_foot(p)) - 9, p[:, 2] - 118), 16)); b2 = b if zhem >= 118 else type("S", (), dict(V=base, F=b.F, part=b.part, param=b.param, block=b.block))(); p = shell(b2, sel, f, "pants", W=cx.wt); p = cut(p, ff(p.V))
    if zhem < 118:
        i = p.V[:, 2] < 175; W = p.A["W"]; t = np.zeros_like(W[i])
        for s_, n in ((1, "L"), (-1, "R")):
            t[p.V[i, 0] * s_ > 0, cx.bones.index(f"LowerLeg_{n}")] = 1
        W[i] = t
    p = raise_(p, lambda v: _legfolds(v) * folds); g.piece(p, e=ff(p.V), thick=2.2, depth=12)
    def pt(c, P, e):
        x, y, z = np.abs(P[..., 0]), P[..., 1], P[..., 2]; cx_, cy, hw, d = suit.leg_section(np.clip(z, 100, 985)); a = np.arctan2(x - cx_, -(y - cy)); leg = smoothstep(905, 840, z); c.h = _legfolds(P) * folds; c.folds(P); seam(c, (np.abs(a) - np.pi / 2) * (hw + 10), leg, .76); c.shade([.80, .80, .84], .7 * smoothstep(34, 4, x) * blob(z, z * 0, 868, 0, 44, 1)); c.shade([.6, .6, .65], (np.abs(y) > 30) * smoothstep(1.5, .5, x) * (z > 868))
        if crease:
            c.shade([1.22, 1.22, 1.24], .8 * leg * smoothstep(1.4, .3, np.abs(a) * hw)); c.shade([.80, .80, .85], .7 * leg * smoothstep(16, 3, a * hw) * (a > 0) * (a < .5))
        c.shade([.6, .6, .66], (y < 20) * stroke(x, z, spline([(90, 985), (104, 962), (128, 930)], 14), 1.6, .6)); seam(c, e - 16, z < 400, .8)
        if paint:
            paint(c, P, e, a, leg)
    o.parts.append((g, pt)); o.hide(np.where((b.part == 0) | (np.abs(b.part) == 2), ff(P), -99)); return g


STRAIGHT = [(985, 3, 3), (880, 5, 5), (700, 10, 8), (520, 15, 12), (400, 13, 9), (250, 22, 14), (110, 26, 14), (40, 27, 15)]
SLIM = [(985, 3, 3), (880, 4, 4), (700, 5, 4), (520, 6, 4), (300, 6, 4), (150, 7, 5), (90, 7, 5)]


# ------------------------------------------------------------------ ニットとプリーツスカート
def knit(cx):
    b = cx.b; P = b.V; o = Outfit("knit", "ニット × プリーツ", kneel=True); g = Garment("Sweater", 1024, dict(color="#f0e6d6", shade="#b89f98", thr=.08, soft=.40, rim=.03)); g.sw = {0: None, 1: "#a89488"}
    S, R = (0, 90, 200, 300, WR - 56, WR - 26, WR + 4), (50, 50, 48, 46, 45, 34, 31); t0 = drape(8, 6, S, R, waist=16); f = lambda q: smin(t0(q) - 8 * np.exp(-((q[:, 2] - 1016) / 26) ** 2), body_sdf(q) - 13, 12); f = hug(f, 7)
    ff = lambda q: np.minimum(np.minimum(neck_line(q, 1378, 1394, 50), hem_z(q, 956)), WR + 2 - arm_s(q)[0]); top(cx, g, f, ff, WR + 2, 956, .8, 3.2, 10, WR - 60); neck_tube(cx, g, (1368, 1384), 38, 5.5, 4.0, 0)
    def pt(c, P, e):
        u, z = unroll(P), P[..., 2]; s, d = arm_s(P); an = np.arctan2(d[..., 1], d[..., 0]) * 40; arm = c.arm; hem = (~arm) * smoothstep(990, 986, z); cu = arm * smoothstep(WR - 38, WR - 34, s); m = 1 - np.maximum(hem, cu)
        x = np.where(arm, an, u); y = np.where(arm, -s, z); c.h = top_folds(P, .8, end=WR - 60) * m; c.folds(P, .5, .26)
        k = np.zeros_like(x)
        for x0 in ((-64, 0, 64) if True else ()):                  # 縄編み: 2 本の束が交差する
            for ph in (0, np.pi):
                q = x - np.where(arm, x0 * .9, x0) - 7.5 * np.sin(y / 17 + ph); k = np.maximum(k, np.sqrt(np.clip(1 - (q / 6.6) ** 2, 0, 1)) * (.62 + .38 * np.cos(y / 17 + ph)))
            r = np.abs(np.abs(x - np.where(arm, x0 * .9, x0)) - 19); k = np.maximum(k, .6 * np.sqrt(np.clip(1 - (r / 2.6) ** 2, 0, 1)))
        c.h = c.h + k * 2.2 * m; gy = np.gradient(k, axis=1); c.shade([.86, .82, .83], m * .85 * smoothstep(.34, .05, k) * (np.minimum(np.abs(np.abs(x) - 64), np.abs(x)) < 24)); bg = np.abs(np.abs(np.where(np.abs(x) > 32, np.abs(x) - 64, x))) > 23
        w = np.sin(x * 1.05) * np.sin(y * .9); c.h = c.h + .35 * w * bg * m; c.shade([.93, .91, .92], m * bg * smoothstep(.1, -.6, w) * .8); rib(c, P, hem, u, 6.2, .8); rib(c, P, cu, an, 5.6, .7); seam(c, z - 988, ~arm, .76); seam(c, s - WR + 36, arm, .76)
    o.parts.append((g, pt)); cover_top(cx, o, ff)
    k = Garment("Pleats", 1024, dict(color="#43536f", shade="#212a44", thr=.06, soft=.36, rim=.03, double=True, line="#161b2c")); k.sw = {0: None, 1: "#1c2338"}; N_ = 22
    skirt(cx, k, 1000, 604, (104, 122, 112), 4.0, ("knife", N_, 17.0), rows=26, power=.78, info=dict(stiff=[.6, .22, .10, .06, .05], grav=7.0))
    def ps(c, P, e):
        n = c.s; uu = ((np.arange(n) + .5) / n - .004) / .992 * N_ * 6; uu = np.broadcast_to(uu[None], (n, n)); q = np.interp(uu % 6, [0, 1, 2, 3, 4, 5, 6], [0, .40, .80, 1.09, 1.10, 1.2, 1.30]); x = (np.floor(uu / 6) + q / 1.3) * 60; z = P[..., 2]                  # ひだを開いた布の上の位置
        for v, off_ in ((x, 0), (z, 12)):                          # 格子柄
            for p0, w, col, a in ((0, 9, "#c6a7a0", .55), (30, 1.6, "#f0e7dc", .85), (15, 1.4, "#a5474f", .9), (-15, 1.4, "#a5474f", .9)):
                r = np.abs((v - p0 - off_ + 30) % 60 - 30); c.ink(col, a * smoothstep(w / 2 + .6, w / 2 - .6, r))
        tw = np.sin((x + z) * 1.6); c.shade([.93, .93, .94], .5 * smoothstep(0, .6, tw)); fo = uu % 6; c.shade([.50, .50, .58], smoothstep(.16, .04, np.abs(fo - 3.02)) * (z < 985)); c.shade([.70, .69, .76], .85 * smoothstep(.95, .0, fo) * (z < 985)); c.shade([1.22, 1.22, 1.22], .7 * smoothstep(2.3, 2.95, fo) * (fo < 3) * (z < 985)); seam(c, z - 972, 1, .6)
    o.parts.append((k, ps)); tights(cx, o); inner_shorts(cx, o, "#2f2b33", 806); shoes(cx, o, "ShortBoots", "#6f4636", "#3b2326", [(-150, 400), (-60, 400), (-20, 190), (100, 196)], 3.6, (SOLE - 24, SOLE + 4), "#2e2526", 3.0, shaft=[(80, 8), (110, 7), (150, 8), (200, 11), (260, 13)], trim="#4b2e27", arch=9)
    o.tints = {"アイボリー": {}, "ボルドー": {"Sweater": "#8d3a4a"}, "グレー": {"Sweater": "#b9bcc6"}, "モカ": {"Sweater": "#a98a73"}}; return o


def tights(cx, o, color="#3a333d", shade="#1c1820", z=975):
    b = cx.b; P = b.V; g = Garment("Tights", 256, dict(color=color, shade=shade, thr=.0, soft=.40, rim=.10, line="#141017")); g.sw = {0: None, 1: shade}; f = lambda q: np.minimum(z - q[:, 2], q[:, 2] - 70); sel = ((b.part == 0) | (np.abs(b.part) == 2)) & (P[:, 2] < 1000) & (P[:, 2] > 50)
    p = shell(b, sel, off(1.2), "pants", W=cx.wt, iters=4); p = cut(p, f(p.V)); g.piece(p, e=f(p.V), thick=1.0, depth=4)
    def pt(c, P, e):
        x, y, z = np.abs(P[..., 0]), P[..., 1], P[..., 2]; cx_, cy, hw, d = suit.leg_section(np.clip(z, 100, 985)); a = np.arctan2(x - cx_, -(y - cy)); c.shade([1.5, 1.42, 1.42], .5 * np.exp(-((a + .1) / .4) ** 2) * smoothstep(900, 820, z)); c.shade([1.3, 1.25, 1.25], .5 * blob(z, z * 0, 556, 0, 40, 1) * np.exp(-(a / .6) ** 2))
    o.parts.append((g, pt)); o.hide(np.where((b.part == 0) | (np.abs(b.part) == 2), f(P), -99)); return g


# ------------------------------------------------------------------ 冬のコート
def coat(cx):
    b = cx.b; P = b.V; o = Outfit("coat", "冬のコート", kneel=True); g = Garment("Coat", 1024, dict(color="#c69e72", shade="#7e5a4e", thr=.07, soft=.38, rim=.04)); g.sw = {0: None, 1: "#6d4a3c", 2: "#4a332c", 3: "#8a6446"}
    S, R = (0, 90, 200, 300, WR - 40, WR - 6), (58, 57, 55, 52, 50, 48); t0 = drape(12, 10, S, R, waist=4); f = lambda q: smin(t0(q), body_sdf(q) - 18, 14); f = hug(f, 11); ff = lambda q: np.minimum(np.minimum(neck_line(q, 1352, 1392, 58), hem_z(q, 1046)), WR - 6 - arm_s(q)[0]); top(cx, g, f, ff, WR - 6, 1046, .8, 3.4, 26, WR - 40)
    k = Garment("CoatSkirt", 1024, dict(color="#c69e72", shade="#7e5a4e", thr=.07, soft=.38, rim=.04, double=True)); k.sw = {0: None, 1: "#6d4a3c"}
    skirt(cx, k, 1062, 640, (52, 74, 66), 19.0, ("gather", 9, 5.0), K=132, rows=26, power=.95, info=dict(stiff=[.7, .34, .16, .10, .08], grav=6.0), thick=4.0)
    t1 = drape(12, 10, S, R, waist=4, arms=False); fb = lambda q: smin(t1(q), body_sdf(q) - 21, 10); belt(cx, g, fb, 1066, 44, 4.0, 0); y0 = ring_at(fb, 1066, 3, 7.5)[0][0]; Vb = np.array([[y0[0] + 27 * np.sign(np.cos(a)) * np.abs(np.cos(a)) ** .5, y0[1] - 2, 1066 + 27 * np.sign(np.sin(a)) * np.abs(np.sin(a)) ** .5] for a in np.linspace(0, 2 * np.pi, 33)]); V, F, _ = tube(Vb, 3.4, 8, up=np.array([0, 1.0, 0]), cap=False); g.add(V, F, cx.like(V), sw=2)
    collar(cx, g, f, (1356, 1384), 14, (58, 92), .30, 0, 4.0, 72, .9, 14.0, 3.0, 12)
    for s in (1, -1):
        for z in (1292, 1217, 1142):                                  # いちばん下は、かがんだときの腰の折れ目より上に置く
            q, n = path_on(f, [(s * 33, z - 5), (s * 33, z), (s * 33, z + 5)], 3, .5); button(cx, g, q[1], n[1], 12, 2, 4.0)
    def pt(c, P, e):
        u, z, y = unroll(P), P[..., 2], P[..., 1]; s, d = arm_s(P); arm = c.arm; low = (~arm) & (z < 1050); c.h = top_folds(P, .8, end=WR - 40) * ~low; c.folds(P); r = np.random.default_rng(1); from .paint import noise
        c.L *= 1 + noise(c.s, c.s, 1.0, 8)[..., None] * .018; fx = P[..., 0] - np.interp(z, [640, 1100, 1352], [-34, -40, -52]); seam(c, fx, (y < 0) & ~arm, .52, w=1.4); c.shade([.84, .82, .84], .8 * (y < 0) * ~arm * smoothstep(-9, 0, fx) * (fx < 0)); seam(c, fx - 9, (y < 0) & ~arm, .78)
        seam(c, s - WR + 58, arm, .62, w=1.2); c.shade([.9, .88, .9], arm * smoothstep(WR - 60, WR - 56, s) * .5); pk = poly(np.abs(u) - 92 + (z - 940) * .18, z, [(-9, 890), (9, 890), (9, 1000), (-9, 1000)]); seam(c, pk, low * (y < 10), .55, w=1.3); seam(c, z - 654, low, .8); seam(c, np.abs(u) - 157, ~arm & (z < 1255), .84); seam(c, u - 314 * np.sign(u), low, .7)
    o.parts.append((g, pt)); o.parts.append((k, pt)); cover_top(cx, o, ff); scarf(cx, o, f); pants(cx, o, "SlimPants", [(985, -3, -1), (940, -6, -1), (860, -6, 0), (760, 0, 3), (700, 4, 4), (520, 6, 4), (300, 6, 4)], 262, "#3d3a48", "#1d1a28", 2.4, .6, waist=985); inner_shorts(cx, o, "#2f2b33", 806); o.parts.pop()
    shoes(cx, o, "LongBoots", "#3f3036", "#1e1520", [(-150, 500), (-60, 500), (-20, 336), (100, 340)], 3.6, (SOLE - 24, SOLE + 4), "#241b20", 3.0, shaft=[(80, 8), (110, 8), (160, 10), (240, 12), (350, 13), (400, 13)], trim="#2a1f25", arch=9); o.tints = {"キャメル": {}, "ネイビー": {"Coat": "#3f4d73", "CoatSkirt": "#3f4d73"}, "グレー": {"Coat": "#a3a4ae", "CoatSkirt": "#a3a4ae"}, "ボルドー": {"Coat": "#7d3442", "CoatSkirt": "#7d3442"}}; return o


def scarf(cx, o, f):
    g = Garment("Scarf", 512, dict(color="#f0e7dc", shade="#b09aa4", thr=.08, soft=.40, rim=.03)); g.sw = {0: None, 1: "#9b8590", 2: "#a5474f"}; base = lambda p: body_sdf(np.column_stack([p[:, 0], p[:, 1], np.minimum(p[:, 2], 1424)]))
    def loop(z, tilt, ph, r, hx, hz, uv, n=80, m=18):
        a = np.linspace(0, 2 * np.pi, n, endpoint=False); R = []; q = np.linspace(0, 2 * np.pi, m, endpoint=False)
        for i in range(n):
            D = np.array([np.sin(a[i]), -np.cos(a[i]), 0]); zc = z + tilt * np.cos(a[i] - ph) + 2.5 * np.sin(3 * a[i]); p0 = suit.cast(base, np.array([0, 24, min(zc, 1424)]), D[None], r1=120)[0]; p0[2] = zc; w = 1 + .10 * np.sin(5 * a[i] + ph * 3); R.append(p0 + D * (r + hx) + D * (np.cos(q) * hx * w)[:, None] + np.array([0, 0, 1.0]) * (np.sin(q) * hz * w + 2.0 * np.sin(3 * q + a[i] * 2))[:, None])
        V = np.array(R).reshape(-1, 3); F = grid_faces(n, m, wrap=True) + [((n - 1) * m + j, (n - 1) * m + (j + 1) % m, (j + 1) % m, j) for j in range(m)]; F = suit.Suit.orient(V, F); u0, v0, u1, v1 = uv
        C = []
        for q_ in F:
            i = np.array([k // m for k in q_], float); j = np.array([k % m for k in q_], float); i += (np.ptp(i) > n / 2) * (i < n / 2) * n; j += (np.ptp(j) > m / 2) * (j < m / 2) * m; C.append([(lerp(u0, u1, x / n), lerp(v0, v1, y / m)) for x, y in zip(i, j)])
        W = cx.one("Chest", len(V)) * .55 + cx.one("Neck", len(V)) * .45; g.add(V, F, W, uv=C, color=lerp(.72, 1, smoothstep(-1.0, .1, np.tile(np.cos(q) + .4 * np.sin(q), n))))
    loop(1386, 13, np.pi, 2, 17, 24, (.004, .04, .996, .30)); loop(1404, 10, np.pi * .85, 1, 15, 20, (.004, .31, .996, .55))
    fs = lambda p: f(p) - 13; c, n = path_on(fs, [(20, 1392), (21, 1374), (22, 1330), (20, 1270), (19, 1200), (19, 1120), (19, 1060)], 40, .5); w = np.interp(np.linspace(0, 1, 40), [0, .06, .20, 1], [16, 26, 64, 74]); V, F = ribbon(c - n * (34 * smoothstep(.17, .03, np.linspace(0, 1, 40)))[:, None], n, w, 9.0, seg=8); m = 16; uv = [[(lerp(.004, .30, min(k % m, 15 - k % m) / 7), lerp(.60, .99, (k // m) / 39)) for k in q] for q in F]; g.add(V, F, cx.like(V), uv=uv)
    e = c[-1]; T = unit(c[-1] - c[-4]); S_ = np.cross(T, n[-1])
    for x in np.linspace(-34, 34, 10):
        V, F, _ = tube(np.array([e + S_ * x + n[-1] * 4, e + S_ * x + T * 14 + n[-1] * 4, e + S_ * (x * 1.03) + T * 32 + n[-1] * 3]), [2.8, 3.2, 1.6], 6); g.add(V, F, cx.like(V), sw=0)
    def pt(c, P, e):
        n = c.s; v, u = np.meshgrid((np.arange(n) + .5) / n, (np.arange(n) + .5) / n, indexing="ij"); t = np.where(v > .58, (v - .60) / .39 * 330, u * 480)
        for p0, w, col in ((0, 26, "#a5474f"), (0, 5, "#f0e7dc"), (40, 5, "#43536f")):
            r = np.abs((t - p0 + 55) % 110 - 55); c.ink(col, smoothstep(w / 2 + .8, w / 2 - .8, r))
        k = np.sin(np.where(v > .58, u, v) * n * .55); c.h = k * .7; c.shade([.88, .86, .88], .7 * smoothstep(-.2, -.9, k))
    o.parts.append((g, pt)); return g


# ------------------------------------------------------------------ オフィス
def blouse_front(cx, g, f, zs, sw=2, r=5.2, th=0.0):
    for z in zs:
        q, n = path_on(f, [(th, z - 4), (th, z), (th, z + 4)], 3, .3); button(cx, g, q[1], n[1], r, sw, 1.8)


def office(cx):
    b = cx.b; P = b.V; o = Outfit("office", "オフィス"); w = Garment("Blouse", 512, dict(color="#fbf8f8", shade="#bcb3cb", thr=.12, soft=.42, rim=.0)); w.sw = {0: None, 1: "#b3a9c0", 2: "#fdfbfb", 3: "#e3dbe6"}
    fb = lambda q: smin(drape(-3)(q), body_sdf(q) - 4, 10); fb = hug(fb, 3); fw = lambda q: np.minimum(np.minimum(neck_line(q, 1372, 1390, 50), q[:, 2] - 1095), 104 - np.abs(q[:, 0])); p = shell(b, (b.part == 0) & (P[:, 2] > 1060), fb, "top", W=cx.wt); p = cut(p, fw(p.V)); w.piece(p, e=fw(p.V), thick=1.8, depth=6); collar(cx, w, fb, (1370, 1390), 19, (6, 42), .18, 0, 2.0, 64, .5, .5); blouse_front(cx, w, fb, (1318, 1262, 1208, 1154))
    def pw(c, P, e):
        from .body import shirt_height; c.h = shirt_height(P) * .7; c.folds(P); seam(c, np.abs(P[..., 0]) - 13, P[..., 1] < 0, .82)
    o.parts.append((w, pw)); cover_top(cx, o, fw)
    g = Garment("Jacket", 1024, dict(color="#434b68", shade="#212742", thr=.05, soft=.34, rim=.05, line="#161a2b")); g.sw = {0: None, 1: "#20253c", 2: "#2a2e42", 3: "#fbf8f8"}; S, R = (0, 90, 200, 300, WR - 20), (47, 45, 42, 39, 35); t0 = drape(7, 3, S, R, waist=-6); f = lambda q: smin(t0(q), body_sdf(q) - 11, 12); f = hug(f, 8)
    vx = lambda z: np.interp(z, [1118, 1140, 1210, 1300, 1370, 1396], [-3, 6, 30, 48, 56, 60]); hemc = lambda q: 914 + 24 * np.exp(-(q[:, 0] / 34) ** 2) * (q[:, 1] < 0)
    ff = lambda q: np.minimum(np.minimum(np.minimum(neck_line(q, 1450, 1390, 58), hem_z(q, hemc)), WR - 16 - arm_s(q)[0]), np.where((q[:, 1] < 20) & (q[:, 2] > 1112), (np.abs(q[:, 0]) - vx(q[:, 2])) * .92, 99)); p = top(cx, g, f, ff, WR - 16, 900, .7, 2.6, 12, WR - 40)
    # 下襟と上襟
    q = shell(b, (b.part == 0) & (P[:, 2] > 1060), f, "top", W=cx.wt, iters=16)
    for s in (1, -1):
        X, Z_ = q.V[:, 0] * s, q.V[:, 2]; v = vx(Z_); lap = poly(X, Z_, [(vx(1122) - 1, 1122), (vx(1210) - 1, 1210), (vx(1300) - 1, 1300), (vx(1352) - 1, 1352), (80, 1341), (101, 1337), (93, 1280), (64, 1205), (30, 1150)]); k = cut(q, np.where(q.V[:, 1] < 25, lap, -99), smooth=2); k.V = k.V + k.normals() * (2.2 + 2.0 * smoothstep(0, 20, np.abs(k.V[:, 0]) - vx(k.V[:, 2])))[:, None]; k.UV = [[(x, y) for x, y in u] for u in k.UV]; g.piece(k, e=np.full(len(k.V), 60.0), tag=f"lapel{s}", thick=3.0, depth=2, sw=0)
        k = cut(q, np.where(q.V[:, 1] < 30, poly(X, Z_, [(vx(1350) - 1, 1350), (60, 1396), (80, 1386), (97, 1358), (88, 1343), (78, 1340)]), -99), smooth=2); k.V = k.V + k.normals() * 4.2; g.piece(k, e=np.full(len(k.V), 60.0), tag=f"collar{s}", thick=4.0, depth=2, sw=0)
    th = np.radians(np.linspace(72, 288, 56)); c, D = neck_ring(f, lambda t: lerp(1372, 1386, smoothstep(.2, 1, -np.cos(t) + .3)), th, 8); up = np.array([0, 0, 1.0]); c0 = c + up * 5 + unit(grad(f, c)) * 3; c1 = walk(f, c, even(D - up, 3), 14, 4.5); c2 = walk(f, c, even(D - up, 3), 29, 3.0); rows = [c - up * 6 - D * 1, c0 - D * 2, c0 + up * 1.5, c0 + D * 2.5, c1, c2, c2 - unit(grad(f, c2)) * 2.4, c1 - unit(grad(f, c1)) * 3]; V, F, nr, nc = loft(rows, wrap=False)
    if (vertex_normals(V, F)[4 * nc:5 * nc] * D).sum() < 0:
        F = [x[::-1] for x in F]
    g.add(V, F, cx.like(V), sw=0, color=np.repeat([.7, .85, 1, 1, 1, 1, .7, .7], nc))
    for z in (1106, 1040):
        q_, n = path_on(f, [(-1.0, z - 4), (-1.0, z), (-1.0, z + 4)], 3, .3); button(cx, g, q_[1], n[1], 9.5, 2, 3.2)
    def pt(c, P, e):
        u, z, y = unroll(P), P[..., 2], P[..., 1]; s, d = arm_s(P); arm = c.arm; c.h = top_folds(P, .7, end=WR - 40); c.folds(P, .9, .30); fx = P[..., 0] + 14; seam(c, fx, (y < 0) & ~arm & (z < 1120), .5, w=1.3); c.shade([.8, .8, .84], .7 * (y < 0) * ~arm * (z < 1120) * smoothstep(-8, 0, fx) * (fx < 0)); dart = np.abs(np.abs(u) - 60 - (z - 1100) * .06); seam(c, dart, ~arm & (z < 1215) & (y < 0), .66); seam(c, np.abs(np.abs(u) - 235 - 14 * np.sin((z - 960) / 90)), ~arm & (y > 0), .7)
        pk = poly(np.abs(u), z, [(62, 990), (132, 984), (132, 1002), (62, 1008)]); c.shade([1.12, 1.12, 1.14], smoothstep(-.4, .4, pk) * (y < 20) * ~arm); seam(c, pk, (y < 20) & ~arm, .5, w=1.2); seam(c, s - WR + 24, arm, .8); seam(c, u - 314 * np.sign(u), ~arm, .6); wp = poly(u, z, [(66, 1262), (104, 1268), (104, 1278), (66, 1272)]); seam(c, wp, ~arm, .55, w=1.1)
    o.parts.append((g, pt)); o.hide(np.where((np.abs(b.part) == 1) | ((b.part == 0) & (P[:, 2] < 1100)), ff(P), -99)); pants(cx, o, "Slacks", STRAIGHT, 58, "#434b68", "#212742", 3.4, .55, crease=True, line="#161a2b"); shoes(cx, o, "Pumps", "#2b2530", "#120e18", SLIP_ON, 2.4, (SOLE - 13, SOLE + 1), "#1a161f", .8, 4.0, trim="#2b2530", arch=7); o.tints = {"ネイビー": {}, "グレー": {"Jacket": "#8b8e9c", "Slacks": "#8b8e9c"}, "ベージュ": {"Jacket": "#cdb89d", "Slacks": "#cdb89d"}}; return o


# ------------------------------------------------------------------ カフェ
def cafe(cx):
    b = cx.b; P = b.V; o = Outfit("cafe", "カフェ店員", kneel=True); g = Garment("CafeShirt", 1024, dict(color="#fbf9f8", shade="#bfb6c8", thr=.12, soft=.42, rim=.0)); g.sw = {0: None, 1: "#b3a9c0", 2: "#e9e2e6", 3: "#2c2932"}
    S, R = (0, 90, 180, 262), (45, 44, 43, 42); t0 = drape(0, 1, S, R, waist=6); f = lambda q: smin(t0(q), body_sdf(q) - 5.5, 12); f = hug(f, 3.5); ff = lambda q: np.minimum(np.minimum(neck_line(q, 1372, 1391, 50), hem_z(q, 1036)), 246 - arm_s(q)[0]); p = top(cx, g, f, ff, 246, 1036, .9, 2.0, 7, 236)
    for lp in p.loops():                                           # 折り返した袖
        if np.abs(p.V[lp, 0]).mean() > 130:
            g.trim(p, lp, [(-46, -1), (-46, 2.4), (-43, 4), (-3, 4.6), (0, 3), (0, -1)], 0, color=np.repeat([.6, .85, 1, 1, .9, .6], len(lp)))
    collar(cx, g, f, (1370, 1391), 23, (22, 44), .15, 0, 2.2); blouse_front(cx, g, f, (1300, 1240, 1182, 1126))
    V, F, col = bow(path_on(f, [(0, 1356), (0, 1360), (0, 1364)], 3, 9.0)[0][1], (0, -1, .25), 36, 15); g.add(V, F, cx.like(V), sw=3, color=col)
    def pt(c, P, e):
        s, d = arm_s(P); c.h = top_folds(P, 1.0, end=205, elbow=150); c.folds(P); seam(c, np.abs(P[..., 0]) - 14, (P[..., 1] < 0) & ~c.arm, .80); seam(c, np.abs(unroll(P)) - 157, (P[..., 2] < 1255) & ~c.arm, .86); c.shade([.90, .88, .93], .7 * smoothstep(1120, 1060, P[..., 2]) * ~c.arm)
    o.parts.append((g, pt)); cover_top(cx, o, ff); pants(cx, o, "CafePants", [(985, 3, 3), (880, 5, 5), (700, 8, 6), (520, 11, 8), (300, 14, 10), (110, 18, 12), (40, 18, 12)], 66, "#37343f", "#19161f", 3.4, .7, waist=1044)
    a = Garment("Apron", 1024, dict(color="#5d4238", shade="#33211f", thr=.05, soft=.36, rim=.04, double=True, line="#22151a")); a.sw = {0: None, 1: "#33211f", 2: "#d8b98a"}
    G, th = skirt(cx, a, 1052, 560, (34, 52, 60), 10.0, ("gather", 7, 3.0), K=150, rows=28, open_=None, rect=(.004, .04, .996, .996), info=dict(stiff=[.7, .30, .12, .07, .06], grav=7.5), power=.95, hem=None)
    keep = np.abs(np.angle(np.exp(1j * th))) < 1.95; clip_open(a, keep, len(th)); t1 = drape(0, 1, S, R, waist=6, arms=False); fb = lambda q: smin(t1(q), body_sdf(q) - 10, 10); belt(cx, a, fb, 1046, 36, 3.4, 0); V, F, col = bow(ring_at(fb, 1046, 3, 9, np.pi, np.pi + .1)[0][0], (0, 1, 0), 64, 24); a.add(V, F, cx.like(V), sw=0, color=col)
    def pa(c, P, e):
        x, z, y = P[..., 0], P[..., 2], P[..., 1]; u = np.arctan2(x, -(y - 10)) * 170; pk = poly(np.abs(u - 74), z, [(-52, 800), (52, 800), (52, 912), (-52, 912)]); c.h = 1.4 * smoothstep(-.6, .6, pk); c.shade([.6, .58, .6], smoothstep(1.5, .5, np.abs(pk))); c.ink("#d8b98a", .8 * smoothstep(.9, .3, np.abs(pk - 4)) * (np.sin(u * 1.1 + z * 1.1) > -.3)); c.ink("#d8b98a", .8 * smoothstep(.9, .3, np.abs(e - 12)) * (np.sin(u * 1.1) > -.3))
        m = np.hypot(u + 74, z - 900) - 24; c.ink("#d8b98a", .95 * smoothstep(1.0, .2, np.abs(m)) + .95 * smoothstep(.5, -.5, poly(u + 74, z, [(-11, 890), (8, 890), (10, 908), (-13, 908)]) * -1) + .9 * smoothstep(1.0, .3, np.abs(np.hypot(u + 74 - 12, z - 900) - 5)) * (u + 74 > 9)); from .paint import noise; c.L *= 1 + noise(c.s, c.s, 1, 5)[..., None] * .02
    o.parts.append((a, pa)); shoes(cx, o, "Loafers", "#2f2a33", "#141018", [(-150, 200), (-60, 200), (-48, 92), (-30, 70), (20, 62), (58, 80), (100, 88)], 3.2, (SOLE - 18, SOLE + 3), "#1b171f", 3.0, 0.0, trim="#2f2a33", arch=6); o.tints = {"ブラウン": {}, "ブラック": {"Apron": "#35323c"}, "グリーン": {"Apron": "#3f6350"}, "ネイビー": {"Apron": "#3b4768"}}; return o


def clip_open(g, keep, K):
    """スカートの列のうち keep だけを残す（前掛けなど）"""
    a, b = g.tag["skirt"]; cnt = (b - a) // K; F, UV = [], []
    for f, uv in zip(g.F, g.UV):
        i = np.array(f); s = (i >= a) & (i < b + 3 * K)
        if s.all() and not all(keep[(k - a) % K] for k in i):
            continue
        F.append(f); UV.append(uv)
    g.F, g.UV = F, UV


# ------------------------------------------------------------------ 浴衣
def yukata(cx):
    b = cx.b; P = b.V; o = Outfit("yukata", "浴衣", kneel=True, stride=.62); g = Garment("Yukata", 1024, dict(color="#f5f2ee", shade="#b5abc6", thr=.12, soft=.42, rim=.0, double=True)); g.sw = {0: None, 1: "#b1a7c2", 2: "#e8e2ea"}
    S, R = (0, 60, 130), (50, 54, 56); t0 = drape(5, 5, S, R, waist=18); fb = lambda q: np.maximum(body_sdf(q) - 17 - 15 * np.exp(-((q[:, 2] - 1112) / 58) ** 2), np.abs(q[:, 0]) - 137 - 60 * smoothstep(1070, 1000, q[:, 2]))
    def f0(q):
        d = smin(t0(q), body_sdf(q) - 9, 14) - 9 * smoothstep(1050, 1012, q[:, 2]); w = smoothstep(1206, 1172, q[:, 2]) * smoothstep(998, 1020, q[:, 2]) * (np.abs(q[:, 0]) < 150); return lerp(d, fb(q) + 6, w)      # 帯の下は締める
    f = hug(f0, 6); vx = lambda z: np.interp(z, [1272, 1300, 1350, 1396], [-2, 8, 36, 56])
    ff = lambda q: np.minimum(np.minimum(neck_line(q, 1450, 1386, 60), hem_z(q, 948)), np.where((q[:, 1] < 26) & (q[:, 2] > 1268), np.abs(q[:, 0]) - vx(q[:, 2]), 99)); p = top(cx, g, f, ff, 108, 948, .35, 5.0, 12, 400, cuff=108)
    for s, h, e in ((-1, 1.2, 1), (1, 3.4, 1)):                     # 衿。本人の左を上に重ねる（右前）
        c, n = path_on(f, [(180 + s * 14, 1391), (180, 1391), (180 - s * 50, 1392), (180 - s * 92, 1392), (180 - s * 122, 1377), (180 - s * 142, 1350), (180 - s * 160, 1318), (180 - s * 177, 1282), (180 - s * 194, 1236), (180 - s * 210, 1184), (180 - s * 222, 1130)], 84, h); c = even(c, 3.0); n = unit(even(n, 6.0)); d = f(c) - h; c = c + n * np.maximum(-d, 0)[:, None]; V, F = ribbon(c, n, np.interp(np.linspace(0, 1, 84), [0, .3, 1], [38, 42, 46]), 2.8, 6); g.add(V, F, cx.like(V), sw=0)
    sleeve_bag(cx, g, f)
    def flowers(c, P, m, seed):
        cols = ("#4d66b8", "#8a78c4", "#5f8fcf", "#4d66b8", "#c78bb6")
        for k, (q, X, Z, put) in enumerate(scatter(c, P, 70, 48, seed)):
            i = k * 7; r = 19 + (i * 5 % 11); d, an = np.hypot(X, Z), np.arctan2(Z, X); e = r * (1 + .06 * np.cos(5 * an + i)); t = i * 1.3; lx, ly = X - r * np.cos(t), Z - r * np.sin(t)
            put("#7fa58f", .85 * smoothstep(.8, -.8, np.hypot(lx * np.cos(t) + ly * np.sin(t), (ly * np.cos(t) - lx * np.sin(t)) * 1.7) - r * .62)); put(cols[k % 5], smoothstep(.8, -.8, d - e))
            put("#f7f3f4", .9 * smoothstep(1.4, .2, np.abs(np.sin(2.5 * an + i * .5 + np.pi / 2)) * d * .9) * (d < e * .92) * (d > r * .2)); put("#fbf6ee", smoothstep(.8, -.8, d - r * .30))
    def pt(c, P, e):
        s, d = arm_s(P); u, z = unroll(P), P[..., 2]; c.h = top_folds(P, .5, end=400, elbow=900); c.folds(P); flowers(c, P, 1.0, 5); seam(c, u - 314 * np.sign(u), ~c.arm, .8)
    o.parts.append((g, pt)); cover_top(cx, o, ff, SLV["s1"] - 40); k = Garment("YukataSkirt", 1024, dict(color="#f5f2ee", shade="#b5abc6", thr=.12, soft=.42, rim=.0, double=True)); k.sw = {0: None, 1: "#b1a7c2"}
    skirt(cx, k, 1010, 92, (8, 6, 10), 9.0, ("gather", 5, 2.0), K=140, rows=44, info=dict(stiff=[.8, .42, .24, .16, .12], grav=9.0, damp=.16), hem=lambda th: 26 * np.exp(-((np.angle(np.exp(1j * (th + .55)))) / .22) ** 2))
    def ps(c, P, e):
        a = np.arctan2(P[..., 0], -(P[..., 1] - 10)); z = P[..., 2]; flowers(c, P, 1.0, 9); d = (a + .55) * 170; seam(c, d, 1, .5, w=1.5); c.shade([.80, .77, .86], .8 * smoothstep(-16, 0, d) * (d < 0)); seam(c, np.abs(a) * 170 - 267, 1, .84)
    o.parts.append((k, ps)); t = Garment("Obi", 512, dict(color="#34406f", shade="#1a2145", thr=.04, soft=.34, rim=.05, line="#141930")); t.sw = {0: None, 1: "#1a2145", 2: "#e6b64c", 3: "#c9505e"}; n_ = 120
    uv = np.stack([np.tile(np.linspace(.004, .9, n_), 7), np.repeat([.05, .1, .15, .5, .85, .9, .95], n_)], 1); belt(cx, t, fb, 1092, 152, 7.0, 0, uv=uv, n=n_); belt(cx, t, lambda q: fb(q) - 6.5, 1090, 11, 4.0, 2); q = ring_at(fb, 1090, 3, 12)[0][0]; V, F, _ = tube(np.array([q + [-7, 0, 0], q + [0, -3, 0], q + [7, 0, 0]]), 8.5, 12); t.add(V, F, cx.like(V), sw=2)
    y = ring_at(fb, 1120, 3, 8, np.pi, np.pi + .1)[0][0]                                              # 文庫結び
    for s in (1, -1):
        for w, h, dz, tl in ((168, 74, 10, 12), (140, 62, -8, 5)):
            R_ = [];
            for i, a in enumerate(np.linspace(0, 1, 12)):
                q = np.linspace(0, 2 * np.pi, 16, endpoint=False); c = y + [s * w * a, tl + 10 * np.sin(a * 2.6), dz - 34 * a ** 2]; hh = h * (.34 + .66 * smoothstep(0, .5, a)) * .5; R_.append(c + np.stack([0 * q, np.sign(np.sin(q)) * np.abs(np.sin(q)) ** .8 * (4 + 9 * np.sin(np.pi * min(a + .1, 1))), np.sign(np.cos(q)) * np.abs(np.cos(q)) ** .6 * hh], 1))
            V, F, nr, nc = loft(R_); F = suit.Suit.orient(V, F + [tuple(range(16)), tuple(range(11 * 16, 12 * 16))]); t.add(V, F, cx.like(V * 0 + [0, 90, 1115], trunk=True), sw=0, color=np.repeat(lerp(.78, 1.05, smoothstep(0, .5, np.linspace(0, 1, 12))), 16))
    R_ = [y + np.stack([30 * np.cos(q), 12 + 0 * q + 14 * np.sin(q) * .9, z + 0 * q], 1) for z in (-74, -70, -20, 30, 52, 56) for q in [np.linspace(0, 2 * np.pi, 20, endpoint=False)]]; V, F, nr, nc = loft(R_); F = suit.Suit.orient(V, F + [tuple(range(20)), tuple(range(100, 120))]); t.add(V, F, cx.like(V * 0 + [0, 90, 1115], trunk=True), sw=0)
    def po(c, P, e):
        u, z = unroll(P), P[..., 2]
        for z0 in (1040, 1140):
            c.ink("#e6b64c", .9 * smoothstep(1.4, .4, np.abs(z - z0))); c.ink("#c9505e", .9 * smoothstep(2.0, 1.0, np.abs(z - z0 - 7)))
        r = np.abs((u + 12) % 24 - 12) + np.abs((z - 1090 + 12) % 24 - 12); c.shade([1.5, 1.5, 1.45], .6 * smoothstep(1.4, .3, np.abs(r - 9)) * (np.abs(z - 1090) < 44))
    o.parts.append((t, po)); inner_shorts(cx, o, "#efe9ee", 700); geta(cx, o); hairpin(cx, o); o.tints = {"白地に朝顔": {}, "藍": {"Yukata": "#41508a", "YukataSkirt": "#41508a"}, "桜色": {"Yukata": "#f2cfd6", "YukataSkirt": "#f2cfd6"}}; return o


SLV = dict(s0=88.0, s1=WR - 22, D=190.0)                          # 浴衣の袖: 付け根と袖口の位置、たもとの長さ
SLV_E = unit(np.array([.10, .50, -.86]))                          # たもとの垂れる向き（少し後ろ、下へ）


def sleeve_bag(cx, g, f):
    """たもとのある袖。断面は、腕のまわりの丸と、後ろ下へ下がる薄い袋をつないだ形"""
    n, m = 36, 48; ss = np.concatenate([[SLV["s0"] - 9, SLV["s0"] - 8], np.linspace(SLV["s0"] - 6, SLV["s1"], n - 2)]); up = np.linspace(0, 1, m // 2 + 1)
    for s in (1, -1):
        R, dep = [], []
        for i, a in enumerate(ss):
            j = np.abs(_AS - a).argmin(); c = _AX[j] + _AT[j] * (a - _AS[j]); t = _AT[j]; E = SLV_E - t * (SLV_E @ t); L = np.linalg.norm(E); E = E / L; w = np.cross(t, E); u = i / (n - 1)
            ra = lerp(58.5, 43, smoothstep(0, .9, u)) - (7 if i == 0 else 2 if i == 1 else 0); K = max(ra, SLV["D"] * L * smoothstep(-.02, .20, u) * lerp(.80, 1, u)); b = lerp(17, 11, u)
            k = np.where(up < .5, -ra * np.cos(np.pi * up), lerp(0, K, np.clip(up * 2 - 1, 0, 1) ** 1.05)); k[-1] = K; h1 = np.sqrt(np.clip(ra * ra - k * k, 0, None)); x = np.clip((k - (K - b)) / b, 0, 1); h2 = b * np.sqrt(np.clip(1 - x * x, 0, None)) * smoothstep(-ra * .2, ra * .5, k); h = np.maximum(h1, h2) + 5 * np.exp(-((h1 - h2) / 9) ** 2) * (k > 0) * (x < .8); h[0] = h[-1] = 0
            sh = (SLV_E @ t) / L * np.maximum(k - ra * .45, 0); k, h, sh = (np.concatenate([v, v[1:-1][::-1]]) for v in (k, h, sh)); sg = np.concatenate([np.ones(len(up)), -np.ones(len(up) - 2)]); R.append(c + E * k[:, None] + w * (h * sg)[:, None] + t * sh[:, None]); dep.append(np.clip(k / max(K, 1), 0, 1) * smoothstep(ra, ra + 40, K))
        V, F, nr, nc = loft(R); V = V * [s, 1, 1]; F = suit.Suit.orient(V, F); k = np.concatenate(dep)
        if (vertex_normals(V, F)[5 * m:20 * m] * (V[5 * m:20 * m] - np.repeat(V.reshape(n, m, 3)[5:20].mean(1), m, 0))).sum() < 0:
            F = [x[::-1] for x in F]
        W = cx.like(V / [1, 1, 1], 8); sl = smoothstep(.25, .85, k)[:, None]; W = W * (1 - sl) + cx.one(f"Sleeve_{'L' if s > 0 else 'R'}", len(V)) * sl; u0, v0 = (.004, .004) if s > 0 else (.504, .004)
        uv = []
        for f_ in F:
            i = np.array([x // m for x in f_], float); j = np.array([x % m for x in f_], float); j += (np.ptp(j) > m / 2) * (j < m / 2) * m; uv.append([(u0 + .49 * y / m, .034 + .355 * x / (n - 1)) for x, y in zip(i, j)])
        g.add(V, F, W, uv=uv, color=1.0, e=np.full(len(V), 20.0), tag=f"sleeve{s}", arm=np.ones(len(V)))
        V2 = V.copy(); nn = vertex_normals(V, F); L = np.vstack([V[-m:], V[-m:] - nn[-m:] * 2.5, V[-m:] - nn[-m:] * 3 - unit(WRIST - ELBOW) * [s, 1, 1] * 26]); f3 = grid_faces(3, m, wrap=True); f3 = f3 if (vertex_normals(L, f3)[m:2 * m] * nn[-m:]).sum() < 0 else [x[::-1] for x in f3]; g.add(L, f3, np.tile(W[-m:], (3, 1)), sw=1, color=np.repeat([1, .8, .7], m))


def geta(cx, o):
    g = Garment("Geta", 128, dict(color="#a8764f", shade="#5e3a30", thr=.05, soft=.32, rim=.03, spec=.12)); g.sw = {0: None, 1: "#5e3a30", 2: "#c9505e"}; O = foot_outline(5.0, toe=2); V, F, r = slab(O, SOLE - 18, SOLE - 1, 3.0); both(cx, g, V, F, 0, color=np.where(r < 4, .75, 1.0))
    for y in (-62, 42):
        q = np.array([(-34, y - 9), (34, y - 9), (34, y + 9), (-34, y + 9)], float); q = spline(np.repeat(q, 2, 0) + np.tile([[0, 0], [.01, .01]], (4, 1)), 40, closed=True, power=1.0); V, F, r = slab(q, SOLE - 46, SOLE - 17, 1.5); both(cx, g, V, F, 0, color=.82)
    f = foot_sdf
    for s in (1, -1):
        e = (-39, 2) if s < 0 else (39, -4); q = spline(np.array([(-11.5, -92, 46), (-12 + s * 8, -78, 52), (lerp(-12, e[0], .62), -48, 58), (e[0], -18, 46), (e[0], e[1], SOLE + 6)], float), 26); q = project(lambda v: f(v) - 2.4, q, 8); n = unit(grad(f, q)); V, F = ribbon(q, n, np.interp(np.linspace(0, 1, 26), [0, .3, 1], [8, 15, 15]), 5.0); both(cx, g, V, F, 2)
    V, F, _ = tube(np.array([(-11.5, -92, SOLE - 1), (-11.5, -92, SOLE + 8), (-11.5, -91.5, 40), (-11.6, -91, 48)], float), 3.2, 8, up=np.array([0, 1.0, 0])); both(cx, g, V, F, 2); o.parts.append((g, None)); o.lift = 46 - SOLE


def hairpin(cx, o, c=(84, -34, 1606)):
    """髪飾り。髪の外側に付ける"""
    g = Garment("Hairpin", 128, dict(color="#f7f1f3", shade="#b9a8c8", thr=.08, soft=.35, rim=.02)); g.sw = {0: None, 1: "#c9a94f", 2: "#c9505e", 3: "#8a78c4"}; C = np.array(c, float); n = unit(C - [0, 22, 1575]); a = unit(np.cross(n, [0, 0, 1.0])); b = np.cross(n, a)
    for (x, y, r, sw) in ((0, 0, 22, 0), (24, -20, 15, 3), (-20, -22, 14, 2)):
        for k in range(5):
            t = k * 2 * np.pi / 5 + x; d = a * np.cos(t) + b * np.sin(t); s = np.cross(n, d); u, v = np.meshgrid(np.linspace(0, 1, 6), np.linspace(-1, 1, 6), indexing="ij"); w = np.sin(np.pi * (.12 + .80 * u)) ** .8 * r * .52; V = C + a * x + b * y + d * (u * r)[..., None] + s * (v * w)[..., None] + n * (5 + 6 * np.sin(u * 2.4) - 3 * v ** 2)[..., None]; V = V.reshape(-1, 3); F = grid_faces(6, 6); F = F if (vertex_normals(V, F) @ n).sum() > 0 else [q[::-1] for q in F]; g.add(np.vstack([V, V - n * 1.2]), F + [tuple(i + 36 for i in q[::-1]) for q in F], cx.one("Head", 72), sw=sw, color=np.tile(lerp(.78, 1, u.ravel()), 2))
        V, F, _ = tube(np.array([C + a * x + b * y + n * 4, C + a * x + b * y + n * 9, C + a * x + b * y + n * 11]), [4.5, 4.2, 2], 10); g.add(V, F, cx.one("Head", len(V)), sw=1)
    o.parts.append((g, None))


# ------------------------------------------------------------------ ドレス
def dress(cx):
    b = cx.b; P = b.V; o = Outfit("dress", "イブニングドレス", kneel=True, stride=.80); g = Garment("GownTop", 1024, dict(color="#1f6d5c", shade="#0d3540", thr=.04, soft=.30, rim=.08, spec=.09, line="#0a2027")); g.sw = {0: None, 1: "#0d3540", 2: "#d9b867"}
    def ff(q):
        x, y, z = np.abs(q[:, 0]), q[:, 1], q[:, 2]; bk = smoothstep(0, 40, y); nk = neck_line(q, 1322, 1330, 62); xl = lerp(np.interp(z, [1240, 1275, 1310, 1385], [150, 116, 98, 88]), np.interp(z, [1240, 1275, 1310, 1385], [150, 108, 92, 86]), bk); return np.minimum(np.minimum(nk, xl - x), z - 1052)
    f = taut(lambda q: lerp(4.2, 3.0, smoothstep(1100, 1200, q[:, 2]))); p = shell(b, (b.part == 0) & (P[:, 2] > 1020) & (P[:, 2] < 1384.5), f, "top", W=cx.wt); p = cut(p, ff(p.V))
    dr = lambda v: 1.5 * np.sin((v[..., 2] + 34 * np.cos(v[..., 0] / 52) - v[..., 0] * .25) / 7.5) * smoothstep(1064, 1090, v[..., 2]) * smoothstep(1300, 1240, v[..., 2]); p = raise_(p, dr); g.piece(p, e=ff(p.V), thick=2.0, depth=6)
    for lp in p.loops():
        if p.V[lp, 2].mean() > 1150:
            g.trim(p, lp, [(-3.0, -.3), (-3.0, 1.0), (-.2, 1.6), (.9, .4), (.5, -1.5)], 2)
    def pt(c, P, e):
        c.h = dr(P); c.folds(P, .9, .34)
    o.parts.append((g, pt)); cover_top(cx, o, ff); o.cover = np.where(np.abs(b.part) == 1, -99, o.cover); k = Garment("GownSkirt", 1024, dict(color="#1f6d5c", shade="#0d3540", thr=.04, soft=.30, rim=.08, spec=.09, double=True, line="#0a2027")); k.sw = {0: None, 1: "#0d3540"}
    skirt(cx, k, 1070, 84, (118, 138, 178), 4.0, ("gather", 13, 11.0), K=168, rows=50, power=1.75, info=dict(stiff=[.6, .22, .10, .06, .05], grav=6.0))
    def ps(c, P, e):
        a = np.arctan2(P[..., 0], -(P[..., 1] - 10)); z = P[..., 2]; s = np.sin(a * 13 + .8 * np.sin(a * 3)); c.shade([1.35, 1.32, 1.30], .45 * smoothstep(.55, .95, np.sin(a * 13 + 1.2)) * smoothstep(1040, 800, z)); c.shade([.78, .80, .84], .5 * smoothstep(1030, 1070, z))
    o.parts.append((k, ps)); t = Garment("GownBelt", 128, dict(color="#d9b867", shade="#8a6238", thr=.05, soft=.30, rim=.05, spec=.5)); t.sw = {0: None, 1: "#8a6238", 2: "#f7f0e4"}; belt(cx, t, lambda q: body_sdf(q) - 5.4, 1064, 13, 3.0, 0)
    a = np.linspace(0, 2 * np.pi, 65)[:-1]; q = ring_at(body_sdf, lambda x: 1388 - 24 * np.maximum(np.cos(x), 0) ** 1.5, 64, 1.6, r1=140)[0]; q = np.vstack([q, q[:1]]); V, F, _ = tube(q, 1.5, 6, cap=False); t.add(V, F, cx.like(V), sw=0)                     # 首飾り
    q0 = q[0]; V, F, _ = tube(np.array([q0 + [0, -2, 0], q0 + [0, -3, -5], q0 + [0, -3.5, -12], q0 + [0, -3, -18]]), [2.0, 4.6, 5.4, 1.0], 12, up=np.array([0, 1.0, 0])); t.add(V, F, cx.like(V), sw=2); o.parts.append((t, None)); inner_shorts(cx, o, "#143f3b", 806)
    shoes(cx, o, "GownPumps", "#d9c08a", "#8d6b48", SLIP_ON, 2.4, (SOLE - 15, SOLE + 1), "#8d6b48", .8, 4.0, trim="#d9c08a", arch=8); o.tints = {"エメラルド": {}, "ミッドナイト": {"GownTop": "#2a3468", "GownSkirt": "#2a3468"}, "ワイン": {"GownTop": "#7a2438", "GownSkirt": "#7a2438"}, "ブラック": {"GownTop": "#2a2831", "GownSkirt": "#2a2831"}}; return o


# ------------------------------------------------------------------ パジャマ
def pajama(cx):
    b = cx.b; P = b.V; o = Outfit("pajama", "パジャマ"); g = Garment("PajamaTop", 1024, dict(color="#b9cfe8", shade="#7487b8", thr=.10, soft=.42, rim=.02)); g.sw = {0: None, 1: "#6d7fae", 2: "#fbf8f6"}; S, R = (0, 90, 200, 300, WR - 24), (50, 50, 49, 47, 45); t0 = drape(5, 4, S, R, waist=12); f = lambda q: smin(t0(q), body_sdf(q) - 11, 14); f = hug(f, 6)
    vx = lambda z: np.interp(z, [1290, 1330, 1396], [-2, 24, 56]); ff = lambda q: np.minimum(np.minimum(np.minimum(neck_line(q, 1450, 1390, 58), hem_z(q, 918)), WR - 22 - arm_s(q)[0]), np.where((q[:, 1] < 26) & (q[:, 2] > 1286), np.abs(q[:, 0]) - vx(q[:, 2]), 99)); p = top(cx, g, f, ff, WR - 22, 918, 1.0, 2.4, 12, WR - 40)
    for lp in p.loops():
        g.trim(p, lp, [(-3.6, -.3), (-3.6, 1.2), (-.2, 1.8), (1.2, .4), (.6, -1.6)], 2)
    collar(cx, g, f, (1350, 1388), 9, (42, 58), .42, 0, 3.0, 72, 1.3, 4.0, 2.0, 5); blouse_front(cx, g, f, (1262, 1196, 1130, 1064, 998), 2, 7.0)
    stripe = lambda c, x: c.ink("#fbf8f6", .85 * smoothstep(1.7, .9, np.abs((x + 9) % 18 - 9)))
    def pt(c, P, e):
        s, d = arm_s(P); an = np.arctan2(d[..., 1], d[..., 0]) * 44; stripe(c, np.where(c.arm, an, unroll(P))); c.h = top_folds(P, 1.1, end=WR - 40); c.folds(P); seam(c, P[..., 0] + 15, (P[..., 1] < 0) & ~c.arm & (P[..., 2] < 1290), .66); pk = poly(unroll(P), P[..., 2], [(38, 1212), (92, 1212), (92, 1268), (38, 1268)]); seam(c, pk, ~c.arm, .62)
    o.parts.append((g, pt)); cover_top(cx, o, ff)
    pants(cx, o, "PajamaPants", [(985, 4, 4), (880, 12, 10), (700, 17, 14), (520, 22, 18), (300, 24, 18), (110, 27, 18), (60, 27, 18)], 92, "#b9cfe8", "#7487b8", 4.0, 1.1, line="#3a4468", sw={2: "#fbf8f6"}, paint=lambda c, P, e, a, leg: stripe(c, lerp(np.arctan2(np.abs(P[..., 0]), -(P[..., 1] - 10)) * 150, a * 82, leg)))
    shoes(cx, o, "Slippers", "#f4ece6", "#b9a3ac", [(-150, 200), (-34, 200), (-22, 92), (-10, SOLE - 40), (100, SOLE - 40)], 5.5, (SOLE - 14, SOLE + 1), "#c9b6b8", 1.5, 0.0, trim="#b9cfe8", spec=0.0); o.tints = {"ブルー": {}, "ピンク": {"PajamaTop": "#efc3cd", "PajamaPants": "#efc3cd"}, "ミント": {"PajamaTop": "#b7dccb", "PajamaPants": "#b7dccb"}}; return o


# ------------------------------------------------------------------ 水着とパレオ
def pareo(cx):
    b = cx.b; P = b.V; o = Outfit("pareo", "水着とパレオ", kneel=True); g = Garment("Swimsuit", 1024, dict(color="#2c2f45", shade="#141629", thr=.02, soft=.32, rim=.06, spec=0, line="#0d0e1a")); g.sw = {0: None, 1: "#141629", 2: "#f3eee9", 3: "#d9b46a"}
    fr = ([0, 22, 34, 62, 98, 130, 170], [842, 850, 866, 888, 910, 922, 926]); bk = ([0, 24, 48, 84, 118, 146, 170], [838, 842, 846, 858, 886, 914, 926])
    def ff(q):
        x, y, z = np.abs(q[:, 0]), q[:, 1], q[:, 2]; t = smoothstep(0, 40, y); nk = neck_line(q, 1300, 1232, 60); xl = lerp(np.interp(z, [1236, 1270, 1305, 1385], [150, 118, 96, 84]), np.interp(z, [1236, 1270, 1305, 1385], [150, 112, 92, 84]), t); return np.minimum(np.minimum(nk, xl - x), bottom_line(q, fr, bk, lambda v: 2000 + 0 * v[:, 2]))
    p = shell(b, ((b.part == 0) | (np.abs(b.part) == 2)) & (P[:, 2] > 800) & (P[:, 2] < 1384.5), taut(2.3), "full", W=cx.wt, iters=16); p = cut(p, ff(p.V)); g.piece(p, e=ff(p.V), thick=1.6, depth=5)
    for lp in p.loops():
        g.trim(p, lp, [(-3.6, -.4), (-3.6, .9), (-.2, 1.3), (.9, .4), (.6, -1.4)], 2)
    def pt(c, P, e):
        u, z = unroll(P), P[..., 2]; c.ink("#f3eee9", smoothstep(.8, -.8, np.abs(np.abs(u) - 98 - 26 * np.cos((z - 1110) / 70)) - 2.2) * (z > 930) * (z < 1240)); c.shade([1.25, 1.25, 1.28], .3 * blob(u, z, 0, 1120, 46, 80))
    o.parts.append((g, pt)); o.hide(np.where((b.part == 0) | (np.abs(b.part) == 2), ff(P), -99)); k = Garment("Pareo", 1024, dict(color="#fbf6f0", shade="#c3b3c6", thr=.10, soft=.42, rim=.02, double=True)); k.sw = {0: None, 1: "#c3b3c6"}; cut_a = .95
    G, th = skirt(cx, k, 984, 470, (62, 72, 74), 10.0, ("gather", 8, 5.0), K=150, rows=32, info=dict(stiff=[.5, .14, .06, .04, .04], grav=4.5), hem=lambda a: 210 * np.exp(-(np.abs(np.angle(np.exp(1j * (a - cut_a)))) / .62) ** 1.3))
    d = np.angle(np.exp(1j * (th - cut_a))); clip_open(k, np.abs(d) > .035, len(th)); q = G[0][np.abs(d).argmin()]; V, F, col = bow(q + [7, -7, -6], (.8, -.6, 0), 34, 20); k.add(V, F, cx.like(V), sw=0, color=col)
    def ps(c, P, e):
        a = np.arctan2(P[..., 0], -(P[..., 1] - 10)); x = a * 190; z = P[..., 2]; rr = np.random.default_rng(4); W_, H_ = 300.0, 260.0
        for i in range(5):
            cx_, cz, r, col = i * W_ / 5 + rr.uniform(0, 20), rr.uniform(0, H_), rr.uniform(30, 44), ("#e8707a", "#f09a6e", "#4aa79b", "#e8707a", "#f2b25c")[i]
            for dx in (-W_, 0, W_):
                X = (x % W_) - cx_ - dx; Y = ((z + 1040) % H_) - cz; Y = np.where(Y > H_ / 2, Y - H_, np.where(Y < -H_ / 2, Y + H_, Y)); d_, an = np.hypot(X, Y), np.arctan2(Y, X) + i
                for q_ in range(3):
                    L = np.hypot((X * np.cos(i + q_ * 2.1) + Y * np.sin(i + q_ * 2.1)) - r * 1.15, (-X * np.sin(i + q_ * 2.1) + Y * np.cos(i + q_ * 2.1)) * 2.6) - r * .62; c.ink("#5fa58d", .8 * smoothstep(.8, -.8, L))
                e_ = r * (.62 + .38 * np.abs(np.cos(2.5 * an)) ** .6); c.ink(col, smoothstep(.8, -.8, d_ - e_)); c.ink("#fff2d8", .9 * smoothstep(.8, -.8, d_ - r * .20)); c.shade([.9, .84, .86], .0 * d_)
    o.parts.append((k, ps)); o.parts.append(sandals(cx, o)); o.lift = -SOLE + 13; o.tints = {"ブラック": {}, "ネイビー": {"Swimsuit": "#33498a"}, "ボルドー": {"Swimsuit": "#7d2f44"}}; return o


ALL = [bikini, pareo, sport, hoodie, sundress, knit, coat, office, cafe, yukata, dress, pajama]
