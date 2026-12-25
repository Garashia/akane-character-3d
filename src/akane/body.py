"""工程 4: 腕と手、T シャツ、ジーンズ、スニーカー、イヤリング。

寸法は turnaround.png の行ごとの輪郭（analysis/measurements.json）を
1px = 2.88mm で換算した値。
"""
import numpy as np
from scipy.interpolate import RegularGridInterpolator
from .core import *
from .sdf import *
from .paint import *

# ------------------------------------------------------------------ 寸法表
Z_F = [1405, 1398, 1383, 1369, 1354, 1346, 1311, 1277, 1242, 1207, 1173, 1138, 1104, 1069, 1035, 1000, 965, 950]
FRONT_Y = [-14, -22, -33, -44, -54, -59, -76, -90, -100, -106, -113, -113, -110, -108.5, -111, -111.5, -110.5, -110.5]
BACK_Y = [68, 70, 76, 80, 84.5, 86.5, 92, 89, 81, 72, 64.5, 63, 65.5, 69, 83, 101, 116, 119]
HALF_W = [60, 70, 100, 116, 121, 122, 122, 121, 119, 114, 107.5, 101.5, 104, 117, 134, 148.5, 159, 161]
fF, fB, fW = curve(Z_F, FRONT_Y), curve(Z_F, BACK_Y), curve(Z_F, HALF_W)

SHOULDER = np.array([120.0, 20, 1338])
ELBOW = np.array([199.0, 27, 1102])
WRIST = np.array([281.0, 18, 936])
ARM_R = curve([0, .25, .45, .55, .62, .75, .88, 1.0], [38, 35, 32.5, 31.5, 32.5, 29.5, 22, 18.5])


def arm_axis(n):
    return spline([SHOULDER + [-14, -2, 24], SHOULDER, [146, 23, 1250], [172, 26, 1170], ELBOW, [232, 24, 1034], [260, 20, 976], WRIST], n)


def torso_sdf(p, bust=True, inset=0.0):
    z = p[:, 2]
    f, b, w = fF(z), fB(z), fW(z)
    cy = (f + b) / 2 + 6
    d = section(p, z, 0, cy, w, cy - f, b - cy, 2.35)
    d = np.maximum(d, z - 1420)
    if bust:
        q = np.abs(p) * [1, 0, 0] + p * [0, 1, 1]
        e = ellipsoid(q, (70, -80, 1245), (72, 84, 74))
        up = ellipsoid(q, (60, -50, 1276), (64, 73, 78))          # 襟から続く上側の斜面
        mid = ellipsoid(p, (0, -78, 1250), (84, 74, 64))          # 布は左右の間に張る
        d = smin(d, smin(smin(e, up, 20), mid, 30), 34)
    return d + inset


def sleeve_sdf(p):
    q = p * [1, 1, 1]
    q = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)
    a = capsule(q, (104, 20, 1345), (124, 21, 1322), 42, 43)
    b = capsule(q, (124, 21, 1322), (163, 24, 1208), 43, 41.5)
    t = capsule(q, (48, 30, 1358), (120, 21, 1346), 32, 38)       # 襟から肩先への稜線
    return smin(smin(a, b, 14), t, 16)


def shirt_sdf(p):
    return smin(torso_sdf(p), sleeve_sdf(p), 15)


# ------------------------------------------------------------------ T シャツ
class Shirt:
    N, HEM, ARM0, ARM1, TOP = 112, 0, 28, 42, 50
    HC = 8                     # 袖ぐりの半列数
    NS = 13                    # 袖の行数

    def __init__(self):
        self.build()

    def neck(self, th):
        s, c = np.sin(th), np.cos(th)
        x = 61 * np.sign(s) * np.abs(s) ** .92
        y = np.where(c > 0, 22 - 70 * np.abs(c) ** .92, 22 + 52 * np.abs(c) ** .92)
        z = np.where(c > 0, 1394 - 29 * np.abs(c) ** 1.25, 1394 + 4 * np.abs(c))
        return np.stack([x, y, z], 1)

    def build(self):
        N, A0, A1, T = self.N, self.ARM0, self.ARM1, self.TOP
        # 列の角度: 0 = 正面, +90 = 本人の左
        th = np.linspace(-np.pi, np.pi, N, endpoint=False)
        self.th = th
        s, c = np.sin(th), np.cos(th)
        rows = []
        for i in range(A0 + 1):
            z = lerp(957, 1262, (i / A0))
            f, b, w = fF(z), fB(z), fW(z)
            cy = (f + b) / 2 + 6
            nn = 2.35
            q = (np.abs(s) ** nn + np.abs(c) ** nn) ** (-1 / nn)
            rows.append(np.stack([w * s * q, cy + np.where(c > 0, -(cy - f), b - cy) * np.abs(c) * q, z + 0 * s], 1))
        # 袖ぐりの上端の輪と首の輪
        side = np.abs(s) ** 3
        top = np.stack([lerp(118, 126, side) * s, np.where(c > 0, -72 * c, 82 * -c) + 18 * side, lerp(np.where(c > 0, 1330, 1345), 1378, side)], 1)
        nk = self.neck(th)
        for i in range(1, A1 - A0 + 1):
            rows.append(lerp(rows[A0], top, i / (A1 - A0)))
        for i in range(1, T - A1 + 1):
            rows.append(lerp(top, nk, i / (T - A1)))
        G = np.array(rows)
        jl, jr = N // 2 + N // 4, N // 4                         # +90, -90 の列
        self.blocks = {}
        mask = np.ones((T, N), bool)
        inner = np.zeros((T + 1, N), bool)
        for sg, j in ((1, jl), (-1, jr)):
            mask[A0:A1, j - self.HC:j + self.HC] = False
            inner[A0 + 1:A1, j - self.HC + 1:j + self.HC] = True
            r, q0, h, w = A0, j - self.HC, A1 - A0, 2 * self.HC
            loop = [(r, q0 + k) for k in range(w)] + [(r + k, q0 + w) for k in range(h)] + [(r + h, q0 + w - k) for k in range(w)] + [(r + h - k, q0) for k in range(h)]
            self.blocks[sg] = np.array(loop)
            # 袖ぐりを腕まわりの楕円に置く
            m = len(loop)
            ang = np.linspace(0, 2 * np.pi, m, endpoint=False)
            # loop は下辺→(列増)→上辺→(列減)。列が増える方向は +90 側で前→後ろ
            u = np.array([(q - j) / self.HC for _, q in loop]); v = np.array([(i - r) / h * 2 - 1 for i, _ in loop])
            a = np.arctan2(v, u)
            fwd = u * 1.0
            y = 20 + sg * np.cos(a) * 46
            z = 1318 + np.sin(a) * 54
            x = sg * (122 - .02 * (z - 1318))
            G[self.blocks[sg][:, 0], self.blocks[sg][:, 1]] = np.stack([x, y, z], 1)
        nv = (T + 1) * N
        V = G.reshape(-1, 3).copy()
        idx = np.arange(nv).reshape(T + 1, N)
        F = grid_faces(T + 1, N, wrap=True, mask=mask)
        # 袖
        self.sleeve = {}
        ax = np.array([[104, 20, 1345], [124, 21, 1322], [163, 24, 1208], [170, 24.5, 1188]], float)
        cut = np.array([157.0, 24, 1226]); axis = unit(np.array([39.0, 3, -114]))
        for sg in (1, -1):
            lp = self.blocks[sg]
            base = idx[lp[:, 0], lp[:, 1]]
            P0 = V[base]
            m = len(lp)
            mir = np.array([sg, 1, 1.0])
            c1 = cut * mir; ax1 = axis * mir
            u = P0 - (np.array([122, 20, 1318]) * mir)
            u = u - (u @ ax1)[:, None] * ax1
            ring = c1 + unit(u) * 44
            # 袖口は軸に直交、外側がわずかに高い
            RR = [base]
            for k in range(1, self.NS + 1):
                P = lerp(P0, ring, k / self.NS)
                V = np.vstack([V, P]); RR.append(np.arange(len(V) - m, len(V)))
            RR = np.array(RR)
            self.sleeve[sg] = RR
            f2 = []
            for i in range(self.NS):
                for j in range(m):
                    k = (j + 1) % m
                    f2.append((RR[i, j], RR[i + 1, j], RR[i + 1, k], RR[i, k]))
            F = F + f2
        used = np.zeros(len(V), bool)
        for f in F:
            used[list(f)] = True
        fixed = ~used
        fixed[idx[0]] = True; fixed[idx[T]] = True
        # 裾と袖口は平面上に固定（位置は SDF の輪郭）
        V[idx[0]] = project_plane(shirt_sdf, V[idx[0]], np.array([0, 0, 1.0]), 957)
        for sg in (1, -1):
            r = self.sleeve[sg][-1]
            n = axis * [sg, 1, 1]
            V[r] = project_plane(sleeve_sdf, V[r], n, float((cut * [sg, 1, 1]) @ n))
            fixed[r] = True
        V = relax(V, F, shirt_sdf, fixed, iters=36, amount=.5)
        V = (V + 0)
        self.V, self.F, self.idx, self.mask, self.inner = V, F, idx, mask, inner
        self.fixed = fixed


def project_plane(f, p, n, c, iters=14):
    """平面 n・x=c の上で SDF=0 を求める"""
    for _ in range(iters):
        p = p - ((p @ n) - c)[:, None] * n
        d, g = f(p), grad(f, p)
        g = g - (g @ n)[:, None] * n
        p = p - (d / np.maximum((g * g).sum(1), .05))[:, None] * g
    return p - ((p @ n) - c)[:, None] * n


# ------------------------------------------------------------------ 皺
def _fold(P, pts, w, amp, front):
    """正面図の折れ線に沿う皺。前後どちらの面かを front で選ぶ"""
    x, y, z = P[..., 0], P[..., 1], P[..., 2]
    Q = spline(np.asarray(pts, float), 12)
    out = np.zeros(x.shape)
    lo, hi = Q.min(0) - 2.6 * w, Q.max(0) + 2.6 * w
    sel = (x > lo[0]) & (x < hi[0]) & (z > lo[1]) & (z < hi[1]) & ((y < 22) if front else (y > -6))
    if not sel.any():
        return out
    q = np.stack([x[sel], z[sel]], -1)
    best = np.full(len(q), 1e9); tt = np.zeros(len(q))
    n = len(Q) - 1
    for k in range(n):
        d = Q[k + 1] - Q[k]
        r = q - Q[k]
        t = np.clip((r @ d) / (d @ d), 0, 1)
        dist = (r[:, 0] - t * d[0]) ** 2 + (r[:, 1] - t * d[1]) ** 2
        m = dist < best
        best = np.where(m, dist, best); tt = np.where(m, (k + t) / n, tt)
    side = smoothstep(-6, 14, (y[sel] - 8) * (-1 if front else 1))
    taper = np.sin(np.clip(tt, 0, 1) * np.pi) ** .7
    out[sel] = amp * np.exp(-best / (w * (.55 + .45 * taper)) ** 2) * taper * side
    return out


SHIRT_FOLDS = [  # (点列 x,z), 幅, 高さ, 前面か
    # 胸の間に張る横皺
    ([(-58, 1262), (0, 1256), (58, 1262)], 5.5, 1.4, 1), ([(-44, 1240), (0, 1236), (46, 1241)], 5, 1.0, 1), ([(-50, 1282), (0, 1279), (48, 1283)], 5, .8, 1),
    # 脇から胸へ
    ([(116, 1296), (98, 1290), (78, 1286)], 5, 1.7, 1), ([(118, 1276), (102, 1264), (90, 1258)], 5, 1.5, 1),
    ([(-116, 1296), (-98, 1290), (-78, 1286)], 5, 1.7, 1), ([(-118, 1276), (-102, 1264), (-90, 1258)], 5, 1.5, 1),
    ([(112, 1330), (86, 1316), (60, 1310)], 6, 1.1, 1), ([(-112, 1330), (-86, 1316), (-60, 1310)], 6, 1.1, 1),
    # 胸の下から腰へ流れる皺
    ([(-62, 1178), (-52, 1140), (-28, 1104), (6, 1078)], 7, 2.3, 1), ([(-44, 1176), (-34, 1146), (-14, 1118)], 6, 1.6, 1),
    ([(60, 1180), (50, 1144), (30, 1110), (2, 1092)], 7, 2.2, 1), ([(36, 1172), (28, 1146), (12, 1124)], 5.5, 1.4, 1),
    ([(-96, 1160), (-84, 1128), (-60, 1100)], 6, 1.8, 1), ([(96, 1162), (82, 1130), (62, 1106)], 6, 1.8, 1),
    # くびれの横皺
    ([(-104, 1122), (-78, 1108), (-40, 1102)], 5, 2.5, 1), ([(-108, 1102), (-80, 1084), (-36, 1074)], 6, 2.6, 1), ([(104, 1118), (76, 1100), (34, 1090)], 5.5, 2.6, 1),
    ([(110, 1096), (84, 1074), (44, 1062)], 6, 2.6, 1), ([(-118, 1078), (-84, 1056), (-30, 1050)], 6.5, 2.2, 1), ([(120, 1072), (86, 1048), (28, 1040)], 6.5, 2.2, 1),
    ([(-130, 1044), (-80, 1022), (-8, 1018)], 7, 2.0, 1), ([(134, 1040), (84, 1016), (18, 1012)], 7, 2.0, 1), ([(-140, 1016), (-90, 996), (-20, 994)], 7, 1.5, 1),
    ([(142, 1012), (96, 992), (36, 988)], 7, 1.5, 1), ([(-60, 1036), (0, 1030), (64, 1038)], 7, 1.3, 1),
    # 背中
    ([(64, 1300), (40, 1240), (-10, 1186), (-60, 1160)], 10, 1.9, 0), ([(-70, 1310), (-52, 1262), (-20, 1226)], 9, 1.4, 0),
    ([(100, 1268), (84, 1230), (76, 1190)], 7, 1.4, 0), ([(-100, 1268), (-84, 1230), (-76, 1190)], 7, 1.4, 0),
    ([(-104, 1122), (-60, 1106), (0, 1112), (50, 1104), (104, 1124)], 6, 2.6, 0), ([(-108, 1096), (-56, 1080), (10, 1088)], 6.5, 2.4, 0),
    ([(110, 1092), (64, 1072), (4, 1070)], 6.5, 2.4, 0), ([(-120, 1066), (-70, 1048), (-6, 1052)], 7, 2.0, 0), ([(124, 1060), (76, 1040), (10, 1042)], 7, 2.0, 0),
    ([(-140, 1024), (-60, 1004), (40, 1012)], 8, 1.3, 0), ([(142, 1018), (80, 998), (0, 1000)], 8, 1.3, 0),
]


def shirt_height(P):
    h = np.zeros(P.shape[:-1])
    for pts, w, a, fr in SHIRT_FOLDS:
        h += _fold(P, pts, w, a, fr)
    # 袖: 袖ぐりから下へ放射する皺
    ax, z, y = np.abs(P[..., 0]), P[..., 2], P[..., 1]
    s = smoothstep(108, 126, ax) * smoothstep(1378, 1350, z)
    ang = np.arctan2(y - 22, ax - lerp(120, 158, np.clip((1330 - z) / 110, 0, 1)))
    h += s * 1.25 * np.sin(ang * 5 + (z - 1220) * .035) * smoothstep(1216, 1262, z) * smoothstep(1350, 1300, z)
    return h


def shirt_mesh():
    S = Shirt()
    V = S.V.copy()
    N, T = S.N, S.TOP
    idx = S.idx
    n = vertex_normals(V, S.F)
    V = V + n * (shirt_height(V) * .85)[:, None] * (~S.fixed)[:, None]
    m = Mesh("Akane_Shirt")
    # UV: 身頃は下 72%、袖は上を左右に分ける
    u = np.linspace(0, 1, N + 1)
    v = np.linspace(.004, .715, T + 1)
    UV = grid_uv(T + 1, N, True, u, v, mask=S.mask)
    maps = [dict(P=np.concatenate([V[idx], V[idx][:, :1]], 1), u=u, v=v)]
    for sg, u0 in ((1, .0), (-1, .5)):
        RR = S.sleeve[sg]; ns, mm = RR.shape
        us = u0 + .004 + np.linspace(0, .492, mm + 1)
        vs = np.linspace(.996, .735, ns)
        for i in range(ns - 1):
            for j in range(mm):
                UV.append([(us[j], vs[i]), (us[j], vs[i + 1]), (us[j + 1], vs[i + 1]), (us[j + 1], vs[i])])
        maps.append(dict(P=np.concatenate([V[RR], V[RR][:, :1]], 1)[::-1], u=us, v=vs[::-1]))
    # 面の向き（身頃と袖をそれぞれ外向きに揃える）
    F, UV = orient_parts(V, S.F, UV, int(S.mask.sum()), shirt_sdf)
    nn = vertex_normals(V, F)
    base = m.add(V * MM, F, uv=UV, color=np.ones((len(V), 3)), tag="cloth")
    # 袖の法線は別に確認
    # 裾・袖口・襟の折り返し（厚み）
    def lip(loop, prev, name, col=.78):
        P = V[loop]; nr = nn[loop]
        c = P.mean(0)
        k = len(loop)
        ring1 = P - nr * 1.7
        ring2 = V[prev] - nn[prev] * 2.6
        W = np.vstack([P, ring1, ring2])
        fw = grid_faces(3, k, wrap=True)
        Nf = vertex_normals(W, fw)
        if ((W[k:2 * k] - c) * Nf[k:2 * k]).sum() > 0 and True:
            fw = [f[::-1] for f in fw]
        cc = np.vstack([np.ones((k, 3)), np.full((k, 3), .86), np.full((k, 3), col * .8)])
        m.add(W * MM, fw, uv=np.tile([[.5, .725]], (3 * k, 1)), color=cc, tag=name)
    lip(idx[0], idx[1], "hem")
    for sg in (1, -1):
        lip(S.sleeve[sg][-1], S.sleeve[sg][-2], f"cuff{sg}")
    # 襟のリブ
    P = V[idx[T]]; k = len(P)
    c = P.mean(0)
    out = unit((P - c) * [1, 1, 0])
    prev = V[idx[T - 1]]
    tang = unit(P - prev)
    prof = [(-1.5, -1.0), (-1.0, 1.4), (4.5, 2.0), (10.0, 1.4), (12.0, -.2), (11.0, -2.0), (2.0, -2.6)]
    W, cc = [], []
    nr = nn[idx[T]]
    d = unit(tang * .45 + np.array([0, 0, .75]) - out * .30)
    for a, b in prof:
        W.append(P + d * a + unit(nr * .6 + out * .4) * b); cc.append(np.full((k, 3), .99 if b > 0 else .80))
    W = np.array(W); q = len(prof)
    fw = grid_faces(q, k, wrap=True)
    Nf = vertex_normals(W.reshape(-1, 3), fw)
    if (Nf[2 * k:3 * k] * out).sum() < 0:
        fw = [f[::-1] for f in fw]
    uvr = np.stack([np.tile(np.linspace(0, 1, k), q), np.repeat(np.linspace(.7165, .7215, q), k)], 1)
    m.add(W.reshape(-1, 3) * MM, fw, uv=uvr, color=np.vstack(cc), tag="collar")
    # ウェイト用: 頂点ごとの袖の段（身頃は -1）と側
    m.srow = np.full(len(m.V), -1.0); m.sside = np.zeros(len(m.V))
    for sg in (1, -1):
        for k, r in enumerate(S.sleeve[sg]):
            m.srow[r] = k; m.sside[r] = sg
        a, b = m.tag[f"cuff{sg}"]
        m.srow[a:b] = S.NS; m.sside[a:b] = sg
    return m, maps


def orient_parts(V, F, UV, split, sdf):
    """面を SDF の外側へ向ける。split は最初のパーツの面数。残りは面ごとに判定"""
    F, UV = list(F), list(UV)
    A = np.array([f[:4] for f in F])
    n = np.cross(V[A[:, 2]] - V[A[:, 0]], V[A[:, 3]] - V[A[:, 1]])
    c = V[A].mean(1)
    g = grad(sdf, c)
    s = (n * g).sum(1)
    half = split + (len(F) - split) // 2
    for a, b in ((0, split), (split, half), (half, len(F))):
        if b > a and np.sign(s[a:b]).sum() < 0:
            for i in range(a, b):
                F[i] = F[i][::-1]; UV[i] = UV[i][::-1]
    return F, UV


def position_map(maps, size):
    """UV テクセル → 3D 位置 (mm)。各パーツの格子を双一次補間する"""
    P = np.full((size, size, 3), np.nan)
    uu = (np.arange(size) + .5) / size
    owner = np.full((size, size), -1)
    for k, mp in enumerate(maps):
        a = (uu >= mp["u"][0] - .004) & (uu <= mp["u"][-1] + .004)
        b = (uu >= mp["v"][0] - .004) & (uu <= mp["v"][-1] + .004)
        f = RegularGridInterpolator((mp["v"], mp["u"]), mp["P"], bounds_error=False, fill_value=None)
        U, W = np.meshgrid(np.clip(uu[a], mp["u"][0], mp["u"][-1]), np.clip(uu[b], mp["v"][0], mp["v"][-1]))
        P[np.ix_(b, a)] = f(np.stack([W, U], -1))
        owner[np.ix_(b, a)] = k
    return P, owner


def paint_shirt(maps, out, nout, size=1536):
    P, ow = position_map(maps, size)
    ok = ow >= 0
    P = np.where(np.isnan(P), 0, P)
    x, y, z = P[..., 0], P[..., 1], P[..., 2]
    h = shirt_height(P)
    c = Canvas(size, size, "#f6f1f2")
    # 皺の陰影: 高さの勾配を上からの光で評価
    su = np.maximum(np.linalg.norm(np.gradient(P, axis=1), axis=2), .05)
    sv = np.maximum(np.linalg.norm(np.gradient(P, axis=0), axis=2), .05)
    gz = np.gradient(h, axis=0) / sv * np.where(ow == 0, 1, -1)
    gx = np.gradient(h, axis=1) / su
    shade = np.clip(gz * 1.9 + np.abs(gx) * .35, 0, 1)
    c.mix("#cbbfc8", .95 * smoothstep(.10, .85, shade))
    c.mix("#ffffff", .8 * smoothstep(.12, .7, -gz * 1.6))
    body = (ow == 0)
    # 胸の下と脇の柔らかい影
    ax = np.abs(x)
    c.mix("#cdc0ca", .62 * body * blob(ax, z, 60, 1178, 62, 15) * smoothstep(-40, -80, y))
    c.mix("#d3c8d0", .45 * body * blob(ax, z, 118, 1240, 22, 60) * smoothstep(40, -20, y))
    c.mix("#d6cbd2", .45 * body * smoothstep(72, 112, ax) * smoothstep(1200, 1150, z) * smoothstep(1030, 1090, z))
    c.mix("#dcd3d9", .35 * body * blob(x, z, 0, 1130, 60, 40) * smoothstep(0, -40, y))
    c.mix("#d9cfd6", .40 * body * smoothstep(40, 80, y) * blob(x, z, 0, 1220, 26, 90))
    c.mix("#d6cbd3", .5 * (~body) * ok * smoothstep(150, 128, ax) * smoothstep(1330, 1250, z))
    # 袖ぐりの縫い目（袖 UV の上端が縫い目にあたる）
    vv = ((np.arange(size) + .5) / size)[:, None] * np.ones(size)
    c.mix("#a797a3", .75 * smoothstep(.9895, .9925, vv) * smoothstep(1255, 1275, z))
    c.mix("#cdbfca", .5 * smoothstep(.962, .99, vv) * smoothstep(1255, 1275, z))
    # 脇の縫い目、裾と袖口のステッチ
    c.mix("#c0b2ba", .5 * body * smoothstep(1.3, .3, np.abs(y - (12 + (z - 1100) * .02))) * smoothstep(1262, 1240, z) * smoothstep(60, 90, ax))
    dash = (np.sin((np.arctan2(x, -y) * 160)) > -.2)
    c.mix("#bdb0b8", .75 * body * dash * (smoothstep(1.0, .3, np.abs(z - 970)) + smoothstep(1.0, .3, np.abs(z - 973.4))))
    sl = np.zeros_like(x)
    axis = unit(np.array([39.0, 3, -114]))
    d = ((np.stack([ax, y, z], -1) - np.array([157.0, 24, 1226])) @ axis)
    c.mix("#bdb0b8", .75 * (~body) * ok * (smoothstep(1.0, .3, np.abs(d + 13)) + smoothstep(1.0, .3, np.abs(d + 16.2))))
    # 襟のリブ
    vv = (np.arange(size) + .5) / size
    rib = (vv > .7155) & (vv < .7235)
    c.a[rib] = srgb("#efe9eb")
    c.a[rib] *= (1 - .05 * (np.sin(np.arange(size) * .55) > .3))[None, :, None]
    weave = noise(size, size, .8, 3) * .006
    c.a += weave[..., None]
    nm = normal_map(np.where(ok, h, 0) * 1.0, P)
    nm[~ok] = [.5, .5, 1]
    # 継ぎ目の外は平らに
    c.save(out); save_rgb(nm, nout)
    return P, ow
