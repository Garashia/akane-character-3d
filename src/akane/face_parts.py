"""頭部グリッドを実際のメッシュにし、目・まつげ・眉・口内・耳と顔テクスチャを作る。"""
import numpy as np
from .core import *
from .head import *
from .paint import *

EXPR = {
    "Blink": dict(blink_l=1, blink_r=1), "Blink_L": dict(blink_l=1), "Blink_R": dict(blink_r=1),
    "Joy": dict(joy=1), "Wide": dict(wide=1), "Squint": dict(squint=1),
    "A": dict(mouth="A", w=1), "I": dict(mouth="I", w=1), "U": dict(mouth="U", w=1),
    "E": dict(mouth="E", w=1), "O": dict(mouth="O", w=1),
    "Close": dict(mouth="Close", w=1), "Smile": dict(mouth="Smile", w=1),
    "Laugh": dict(mouth="Laugh", w=1), "Frown": dict(mouth="Frown", w=1),
    "BrowUp": dict(brow="up", bw=1), "BrowAngry": dict(brow="angry", bw=1), "BrowSad": dict(brow="sad", bw=1),
}
LASH, LASH2 = "#2a0c11", "#6d2229"


def ex(**k):
    e = dict(NEUTRAL)
    e.update(k)
    return e


def eye_affecting(e):
    return any(e[k] for k in ("blink_l", "blink_r", "joy", "wide", "squint"))


# ---------------------------------------------------------------- lashes
def lid_frame(U, s):
    """上まぶた曲線 U 上の位置。s<0, s>1 は接線方向に延長する"""
    n = len(U)
    s = np.asarray(s, float)
    q = np.clip(s, 0, 1) * (n - 1)
    P = np.stack([np.interp(q, np.arange(n), U[:, k]) for k in range(2)], -1)
    L = np.linalg.norm(np.diff(U, axis=0), axis=1).sum()
    t0, t1 = unit(U[3] - U[0]), unit(U[-1] - U[-6])
    P = P + np.where(s < 0, s, 0)[..., None] * L * t0 + np.where(s > 1, s - 1, 0)[..., None] * L * t1
    return P


UPPER_SPIKES = [  # s, 根元の幅, (dx, dz), 浮き
    (.13, .018, (-.5, 2.0), 1.6), (.27, .02, (.5, 2.5), 2.0), (.40, .02, (1.2, 2.7), 2.3), (.53, .022, (2.0, 2.9), 2.5),
    (.66, .025, (3.3, 3.3), 2.8), (.78, .03, (5.0, 3.6), 3.0), (.88, .034, (7.0, 3.4), 3.2), (.95, .036, (8.8, 2.0), 3.4),
    (.985, .036, (9.2, .1), 3.2), (1.0, .032, (7.2, -1.7), 2.8), (.99, .026, (4.6, -3.0), 2.4),
]
LOWER_SPIKES = [(.28, .8, -1.2), (.38, .2, -1.7), (.48, .3, -2.1), (.57, .7, -2.0), (.66, 1.1, -2.5), (.74, 1.5, -2.2),
                (.82, 2.1, -2.7), (.90, 2.9, -2.2), (.96, 3.4, -1.4)]


def lash_mesh(face, cv, e, side):
    """上下のまつげ、二重線を (x, z, 浮き, 色) で組み、顔表面へ投影する"""
    name = "eye_l" if side > 0 else "eye_r"
    U, L = cv[name][0] * [side, 1], cv[name][1] * [side, 1]
    b = max(e["blink_l"] if side > 0 else e["blink_r"], 0)
    j = e["joy"]
    shut = max(b, j)
    X, LIFT, F, COL = [], [], [], []
    core, edge = srgb(LASH), srgb(LASH2)

    def strip(A, B, la, lb, ca, cb):
        o = len(X)
        for p, q, l1, l2, c1, c2 in zip(A, B, la, lb, ca, cb):
            X.extend([p, q]); LIFT.extend([l1, l2]); COL.extend([c1, c2])
        for k in range(len(A) - 1):
            F.append((o + 2 * k, o + 2 * k + 2, o + 2 * k + 3, o + 2 * k + 1))

    # 上まつげの帯
    s = np.linspace(-.03, 1.07, 34)
    th = curve([-.03, .06, .18, .32, .5, .7, .86, .97, 1.07], [.2, .75, 1.6, 2.2, 2.5, 2.7, 3.0, 2.5, .3])(s)
    th = th * (1 - .30 * shut)
    P = lid_frame(U, s)
    nrm = np.stack([np.interp(s, [0, .5, 1], [-.25, 0, .35]), np.ones_like(s)], 1)
    A = P + np.array([0, -.35]) * (1 - .4 * shut)
    B = P + nrm * th[:, None]
    mid = lerp(A, B, .55)
    red = smoothstep(.72, 1.05, s)[:, None] * .35
    ca = lerp(core, edge, red + .15); cm = lerp(core, edge, red); cb = lerp(core, edge, red + .25)
    strip(A, mid, np.full(34, .9), np.full(34, 1.5), ca, cm)
    strip(mid, B, np.full(34, 1.5), np.full(34, 1.0), cm, cb)
    # 毛先
    for s0, w, (dx, dz), lf in UPPER_SPIKES:
        d = np.array([dx, dz], float)
        if b:
            d = lerp(d, np.array([dx * .85, -abs(dz) * .75 - .5]), b)
        if j:
            d = lerp(d, np.array([dx * .9, dz * .35]), j)
        k = np.linspace(0, 1, 5)
        c0 = lid_frame(U, s0) + np.array([0, float(np.interp(s0, s, th)) * .45])
        a0, a1 = lid_frame(U, s0 - w), lid_frame(U, s0 + w)
        half = np.linalg.norm(a1 - a0) / 2
        n = unit(np.array([-d[1], d[0]]))
        c = c0 + d * k[:, None] + n * (np.sin(k * np.pi) * .16 * np.linalg.norm(d) * (1 if dz > 0 else -1))[:, None]
        hw = (half * (1 - k) ** .8 + .03)[:, None]
        lift = 1.3 + (lf - 1.0) * k ** 1.2
        cc = lerp(core, edge, (k * .8)[:, None])
        strip(c - n * hw, c + n * hw, lift, lift, cc, cc)
    # 下まつげ
    s = np.linspace(.16, 1.0, 20)
    P = lid_frame(L, s)
    t = np.interp(s, [.16, .5, .9, 1.0], [.15, .5, .85, .5]) * (1 - .8 * shut)
    lc = lerp(core, edge, .65)
    strip(P + np.stack([0 * t, -t], 1), P + [0, .15], np.full(20, .7), np.full(20, .8), np.tile(lc, (20, 1)), np.tile(lc, (20, 1)))
    for s0, dx, dz in LOWER_SPIKES:
        k = np.linspace(0, 1, 4)
        c0 = lid_frame(L, s0) + [0, -.2]
        d = np.array([dx, dz]) * (1 - .75 * shut)
        n = unit(np.array([-d[1], d[0]]))
        c = c0 + d * k[:, None] + n * (np.sin(k * np.pi) * .1 * np.linalg.norm(d))[:, None]
        hw = (.42 * (1 - k) ** .9 + .03)[:, None]
        lift = .8 + 1.3 * k
        cc = lerp(core, edge, (.45 + .5 * k)[:, None])
        strip(c - n * hw, c + n * hw, lift, lift, cc, cc)
    # 二重線
    c = spline(CREASE, 22)
    c = c + np.array([0, -2.6 * shut]) + np.array([0, 1.4 * e["wide"]]) - np.array([0, 1.0 * e["squint"]])
    t = (.62 * np.sin(np.linspace(.12, np.pi - .05, 22)) ** .6 * (1 - .45 * shut) + .02)[:, None]
    cc = np.tile(srgb("#8d4640"), (22, 1))
    strip(c - [0, 1] * t / 2, c + [0, 1] * t / 2, np.full(22, .5), np.full(22, .5), cc, cc)

    X = np.array(X) * [side, 1]
    V = face.sk.on_face(X, np.array(LIFT))
    V[:, 1] -= .9 * shut * np.exp(-((np.abs(X[:, 0]) - 38) / 15) ** 2)
    if side < 0:
        F = [f[::-1] for f in F]
    return V, F, np.array(COL)


def brow_mesh(face, e, side):
    n = 20
    c = spline(BROW, n)
    s = np.linspace(0, 1, n)
    if e["brow"] == "up":
        c = c + np.stack([0 * s, 3.6 + .8 * np.sin(s * np.pi)], 1) * e["bw"]
    if e["brow"] == "angry":
        c = c + np.stack([-1.8 * (1 - s), -4.6 * (1 - s) ** 1.2 + 1.8 * s], 1) * e["bw"]
    if e["brow"] == "sad":
        c = c + np.stack([-.6 * (1 - s), 3.8 * (1 - s) ** 1.3 - 2.0 * s], 1) * e["bw"]
    if e["joy"]:
        c = c + np.stack([0 * s, 1.6 + 0 * s], 1) * e["joy"]
    t = curve([0, .06, .25, .6, 1], [1.1, 2.0, 2.05, 1.5, .15])(s)[:, None]
    A, B = c - [0, 1] * t * .5, c + [0, 1] * t * .5
    X = np.stack([A, B], 1).reshape(-1, 2) * [side, 1]
    V = face.sk.on_face(X, .55)
    F = [(2 * k, 2 * k + 2, 2 * k + 3, 2 * k + 1) for k in range(n - 1)]
    if side < 0:
        F = [f[::-1] for f in F]
    col = lerp(srgb("#5b2224"), srgb("#8a3c3d"), np.repeat(s, 2)[:, None])
    return V, F, col


# ---------------------------------------------------------------- eyeball
def eye_plane(x, z):
    """虹彩が載る面の奥行き (y)。側面図の虹彩幅から傾き 25 度と求めた"""
    return -58.2 + (np.abs(x) - IRIS["x"]) * .47


def sclera_mesh(side):
    nx, nz = 17, 11
    xs, zs = np.linspace(14, 62, nx), np.linspace(1530, 1560, nz)
    X, Z = np.meshgrid(xs, zs)
    y = curve([12, 19.4, 28, 37.6, 47, 57, 63], [-73, -69, -61.2, -56.4, -51.6, -40.5, -33])(X)
    y = y + ((Z - 1545) / 15) ** 2 * 1.5
    V = np.stack([X * side, y, Z], -1).reshape(-1, 3)
    F = grid_faces(nz, nx, flip=side < 0)
    # 開口部からはみ出す面は作らない（まぶたの外へ白目が漏れるのを防ぐ）
    up, lo = spline(EYE_UP, 60), spline(EYE_LO, 60)
    c = V.reshape(nz, nx, 3)[..., [0, 2]] * [side, 1]
    hi = np.interp(c[..., 0], up[:, 0], up[:, 1]) + 3.6
    lw = np.interp(c[..., 0], lo[:, 0], lo[:, 1]) - 2.2
    V = V.reshape(nz, nx, 3)
    V[..., 2] = np.clip(V[..., 2], lw, hi)
    V[..., 0] = np.clip(V[..., 0] * side, 17.0, 57.6) * side
    V = V.reshape(-1, 3)
    uv = np.stack([(V[:, 0] * side - 14) / 48, (V[:, 2] - 1530) / 30], -1)
    return V, F, uv


def iris_mesh(side):
    r, n = IRIS["r"], 40
    rr = np.linspace(0, 1, 6)[1:]
    a = np.linspace(0, 2 * np.pi, n, endpoint=False)
    P = [(0.0, 0.0)] + [(q * np.cos(t), q * np.sin(t)) for q in rr for t in a]
    P = np.array(P)
    x, z = IRIS["x"] * side + P[:, 0] * r, IRIS["z"] + P[:, 1] * r * 1.03
    y = eye_plane(x * side, z) - .9 * (1 - (P ** 2).sum(1))
    V = np.stack([x, y, z], 1)
    F = [(0, 1 + (k + 1) % n, 1 + k) for k in range(n)]
    for i in range(len(rr) - 1):
        for k in range(n):
            q = (k + 1) % n
            F.append((1 + i * n + k, 1 + i * n + q, 1 + (i + 1) * n + q, 1 + (i + 1) * n + k))
    F = [f[::-1] for f in F[:n]] + F[n:]
    N = vertex_normals(V, F)
    if N[:, 1].mean() > 0:
        F = [f[::-1] for f in F]
    return V, F, P * .5 + .5


def glint_mesh(side):
    m = Mesh("g")
    for (dx, dz, rx, rz, tilt) in [(3.0, 3.4, 1.75, 1.85, 0), (-6.4, -2.2, 2.1, .95, 12), (4.9, -4.6, .75, .6, 0)]:
        a = np.linspace(0, 2 * np.pi, 16, endpoint=False)
        p = np.stack([np.cos(a) * rx, np.sin(a) * rz], 1) @ rot("z", tilt)[:2, :2].T
        x, z = IRIS["x"] * side + dx + p[:, 0], IRIS["z"] + dz + p[:, 1]
        y = eye_plane(x * side, z) - 1.6
        V = np.vstack([np.stack([x, y, z], 1), [[x.mean(), y.mean() - .1, z.mean()]]])
        F = [(k, (k + 1) % 16, 16) for k in range(16)]
        if vertex_normals(V, F)[:, 1].mean() > 0:
            F = [f[::-1] for f in F]
        m.add(V, F)
    return m


# ---------------------------------------------------------------- ear
def ear_mesh(side):
    """耳輪・対耳輪・耳甲介を持つ耳。側面図の輪郭（高さ 52, 幅 32 mm）"""
    out = np.array([  # (前後 u: + が後ろ, 上下 v)
        (-6, 9), (-4, 19), (2, 25.5), (10, 27), (17.5, 23.5), (21.5, 15), (21.5, 5), (18.5, -5), (13.5, -14), (7.5, -22),
        (1.5, -26), (-4.5, -25), (-7, -19), (-7, -10), (-8.5, -3), (-8, 3)], float)
    n = 48
    O = spline(out, n, closed=True)
    cen = np.array([2.5, -1.5])
    rho = np.array([0, .16, .30, .40, .50, .60, .70, .78, .86, .93, 1.0])
    V, col = [], []
    ang = np.arctan2(O[:, 1] - cen[1], O[:, 0] - cen[0])
    lobe = smoothstep(-12, -20, O[:, 1])                       # 耳たぶは平ら
    front = smoothstep(2, -6, O[:, 0]) * smoothstep(20, 10, O[:, 1])
    for q in rho:
        h = curve([0, .3, .42, .56, .68, .78, .9, 1.0], [-6.0, -5.2, -1.5, 2.4, 1.0, -.4, 3.6, 2.2])(q) * np.ones(n)
        flat = curve([0, .4, .7, 1], [-4, -1.0, 1.2, 1.4])(q)
        h = lerp(h, flat, lobe)
        h = lerp(h, curve([0, .5, 1], [-5, -1, -1.0])(q), front)
        p = cen + (O - cen) * q
        V.append(np.stack([p[:, 0], p[:, 1], h], 1))
        occ = curve([0, .3, .45, .58, .72, .8, .9, 1], [.95, .8, .45, .02, .35, .55, .0, .05])(q) * (1 - .75 * lobe) * (1 - .4 * front)
        col.append(lerp(np.ones(3), srgb("#c98676"), np.asarray(occ)[:, None] if np.ndim(occ) else np.full((n, 1), occ)))
    # 裏側へ回り込む
    for q, h in ((.98, -1.2), (.86, -3.5), (.62, -8), (.45, -15)):
        p = cen + (O - cen) * q
        V.append(np.stack([p[:, 0], p[:, 1], np.full(n, h)], 1)); col.append(np.tile(srgb("#e9c4b6"), (n, 1)))
    nr = len(V)
    V, col = np.array(V).reshape(-1, 3), np.array(col).reshape(-1, 3)
    F = grid_faces(nr, n, wrap=True)
    # 局所 (u 後ろ, v 上, h 外) → 頭部。後ろ側が外へ開く
    B = np.array([[np.sin(np.radians(32)), np.cos(np.radians(32)), 0], [0.10, -.06, .99], [np.cos(np.radians(32)), -np.sin(np.radians(32)), 0]])
    B[1] = unit(B[1]); 
    P = (V * [1.12, 1.03, 1.0]) @ B + np.array([72.0, 27.0, 1521.5])
    P[:, 0] *= side
    c = np.array([72.5 * side, 28, 1520])
    N = vertex_normals(P, F)
    k = slice(9 * n, 10 * n)
    if ((P[k] - c) * N[k]).sum() < 0:
        F = [f[::-1] for f in F]
    return P, F, col


# ---------------------------------------------------------------- assemble
def build(face):
    """顔まわりの部品を {名前: Mesh} で返す（単位 m）"""
    parts = {k: Mesh(k) for k in ("Akane_Head", "Akane_Lashes", "Akane_Brows", "Akane_Sclera", "Akane_Iris",
                                  "Akane_Glint", "Akane_Mouth", "Akane_Ears")}
    exprs = {"": ex()}
    exprs.update({k: ex(**v) for k, v in EXPR.items()})
    sol = {k: face.head_points(e) for k, e in exprs.items()}
    P0, cv0, _ = sol[""]
    neck = face.neck_points(P0[-1], P0[-2])
    nr, nc = P0.shape[:2]
    G = np.concatenate([P0, neck])
    R = len(G)
    mask = np.ones((R - 1, nc), bool)
    mask[: nr - 1] = face.mask
    th, ph, _, _ = face.solve(ex())
    u, v = face.uv_of(th, ph)
    F, UV = [], []
    vn = np.linspace(.20, .0, R - nr + 1)
    u_all = np.vstack([u, np.tile(face.uv_of(face.th0, 0)[0], (R - nr, 1))])
    # 首の付け根では方位が円環へずれているので元の列方位を使う
    u_all[nr - 4:nr] = face.uv_of(face.th0, 0)[0]
    v_all = np.vstack([v, np.tile(vn[1:, None], (1, nc))])
    face.uv_grid = (u_all, v_all, G)
    idx = np.arange(R * nc).reshape(R, nc)
    for i in range(R - 1):
        for j in range(nc):
            if not mask[i, j]:
                continue
            k = (j + 1) % nc
            F.append((idx[i, j], idx[i + 1, j], idx[i + 1, k], idx[i, k]))
            uk = 1.0 if k == 0 else None
            UV.append([(u_all[i, j], v_all[i, j]), (u_all[i + 1, j], v_all[i + 1, j]),
                       (uk or u_all[i + 1, k], v_all[i + 1, k]), (uk or u_all[i, k], v_all[i, k])])
    # 頭頂をふさぐ
    F.append(tuple(idx[0])); UV.append([(u_all[0, j], .999) for j in range(nc)])
    base = G.reshape(-1, 3)
    H = parts["Akane_Head"]
    keysV = {k: np.vstack([s[0].reshape(-1, 3), neck.reshape(-1, 3)]) * MM for k, s in sol.items() if k}
    col = np.ones((len(base), 3))
    H.add(base * MM, F, uv=UV, color=col, keys=keysV, tag="skin")
    # 穴の縁から内側への壁
    for name, (up, lo) in face.peri.items():
        loop = np.vstack([up, lo[::-1][1:-1]])
        n = len(loop)
        def ring(P):
            q = P[loop[:, 0], loop[:, 1]]
            c = q.mean(0)
            if name == "mouth":
                inn = q + (q - c) * [.04, 0, .04] + [0, 4.2, 0]
                far = q + (q - c) * [.10, 0, .30] + [0, 11, 0]
            else:
                d = unit(np.array([-.25 * np.sign(c[0]), 1, 0]))
                inn = q + d * 3.2 + (q - c) * [.01, 0, .04]
                far = q + d * 9.5 + (q - c) * [.05, 0, .16]
            return np.stack([q, inn, far])
        W = ring(P0)
        fw = grid_faces(3, n, wrap=True)
        Nn = vertex_normals(W.reshape(-1, 3), fw)
        cen = W[0].mean(0)
        if ((W.reshape(-1, 3) - cen) * Nn)[:, [0, 2]].sum() > 0:
            fw = [f[::-1] for f in fw]
        upn = len(up)
        t = np.zeros(n); t[:upn] = 1
        if name == "mouth":
            c0 = np.tile(srgb("#c9685f"), (n, 1)); c1 = np.tile(srgb("#7a2a2c"), (n, 1))
        else:
            c0 = np.where(t[:, None] > 0, srgb("#6b2a2d"), srgb("#e7a99c")); c1 = np.where(t[:, None] > 0, srgb("#3a1418"), srgb("#c98a80"))
        cc = np.vstack([c0, c1, c1])
        ks = {k: ring(s[0]).reshape(-1, 3) * MM for k, s in sol.items() if k}
        H.add(W.reshape(-1, 3) * MM, fw, uv=np.tile([[.001, .999]], (3 * n, 1)), color=cc, keys=ks, tag=f"wall_{name}", mat=1)
    H.N = None
    # まつげと眉
    for side in (1, -1):
        V, F, c = lash_mesh(face, cv0, ex(), side)
        ks = {}
        for k, e in exprs.items():
            if k and eye_affecting(e):
                ks[k] = lash_mesh(face, sol[k][1], e, side)[0] * MM
        parts["Akane_Lashes"].add(V * MM, F, color=c, keys=ks)
        V, F, c = brow_mesh(face, ex(), side)
        ks = {k: brow_mesh(face, e, side)[0] * MM for k, e in exprs.items() if k and (e["brow"] or e["joy"])}
        parts["Akane_Brows"].add(V * MM, F, color=c, keys=ks)
        tg = "L" if side > 0 else "R"
        V, F, uv = sclera_mesh(side); parts["Akane_Sclera"].add(V * MM, F, uv=uv, tag=tg)
        V, F, uv = iris_mesh(side); parts["Akane_Iris"].add(V * MM, F, uv=uv, tag=tg)
        g = glint_mesh(side); parts["Akane_Glint"].add(g.V * MM, g.F, tag=tg)
        V, F, c = ear_mesh(side); parts["Akane_Ears"].add(V * MM, F, color=c, tag=tg)
    mouth_inside(parts["Akane_Mouth"], face)
    return parts


def mouth_inside(M, face):
    # 口腔: 暗い内壁
    a = np.linspace(-1, 1, 15); b = np.linspace(-1, 1, 9)
    X, Zz = np.meshgrid(a, b)
    y = -76 + 9 * X ** 2 + 2.5 * Zz ** 2
    V = np.stack([X * 19, y, 1483 + Zz * 11.5], -1).reshape(-1, 3)
    jd = np.zeros_like(V); jd[:, 2] = -7 * smoothstep(1484, 1474, V[:, 2])
    c = lerp(srgb("#74262b"), srgb("#4a1319"), smoothstep(1478, 1490, V[:, 2])[:, None])
    keys = {k: (V + jd * w) * MM for k, w in (("A", 1), ("O", .7), ("E", .5), ("Laugh", .8))}
    M.add(V * MM, grid_faces(9, 15), color=c, keys=keys)
    # 上の歯
    X, Zz = np.meshgrid(np.linspace(-1, 1, 15), np.linspace(0, 1, 4))
    y = -81.5 + 9.5 * X ** 2 + .8 * Zz
    V = np.stack([X * 13, y, 1488.75 + Zz * 5.5 + .5 * X ** 2], -1).reshape(-1, 3)
    c = lerp(srgb("#fbf4f2"), srgb("#d8b9b6"), Zz.reshape(-1, 1))
    ks = {}
    d = np.zeros_like(V); d[:, 2] = 1.4
    for k in ("Close", "Smile", "U", "Frown"):
        ks[k] = (V + d * (3 if k in ("Close", "Smile") else 1.8)) * MM
    M.add(V * MM, grid_faces(4, 15), color=c, keys=ks)
    # 舌
    X, Zz = np.meshgrid(np.linspace(-1, 1, 11), np.linspace(-1, 1, 7))
    h = np.sqrt(np.clip(1 - X ** 2 * .9 - Zz ** 2 * .9, 0, 1))
    V = np.stack([X * 9.0, -74.2 - 3.0 * h + 4 * X ** 2, 1476 + Zz * 4.2 + h], -1).reshape(-1, 3)
    d = np.zeros_like(V); d[:, 2] = -3.6; d[:, 1] = .5
    c = lerp(srgb("#c9646a"), srgb("#e08d8c"), h.reshape(-1, 1))
    M.add(V * MM, grid_faces(7, 11), color=c, keys={k: (V + d * w) * MM for k, w in (("A", 1), ("O", .8), ("E", .4), ("Laugh", .9))})


# ---------------------------------------------------------------- textures
def paint_face(face, out, size=2048):
    """顔と首のテクスチャ。各テクセルの 3D 位置に対して描く"""
    s = size
    U, Vv = np.meshgrid((np.arange(s) + .5) / s, (np.arange(s) + .5) / s)
    a = (U - .5) * 2
    inv_u = curve([0, .80, 1], [0, 75 / 180, 1])
    g = np.linspace(0, 1, 400)
    fu = curve([0, 75 / 180, 1], [0, .80, 1])(g)
    th = np.sign(a) * np.interp(np.abs(a), fu, g) * 180
    p = np.linspace(-90, 90, 800)
    ph = np.interp(Vv, curve([-90, -70, 45, 90], [.20, .24, .90, 1.0])(p), p)
    P = face.sk.surf(th, ph)
    # 首: 行方向に補間
    ug, vg, G = face.uv_grid
    nr = face.nhd
    ns = Vv < .20
    from scipy.interpolate import RegularGridInterpolator
    th0 = np.concatenate([face.th0, [180.0]])
    GN = G[nr - 1:]
    GN = np.concatenate([GN, GN[:, :1]], 1)
    vn = np.linspace(.20, 0, len(GN))
    f = RegularGridInterpolator((vn[::-1], th0), GN[::-1], bounds_error=False, fill_value=None)
    P[ns] = f(np.stack([Vv[ns], th[ns]], 1))
    x, y, z = P[..., 0], P[..., 1], P[..., 2]
    ax = np.abs(x)
    front = smoothstep(-5, -30, y)
    c = Canvas(s, s, "#fae0d4")
    c.mix("#fdeae0", .55 * blob(x, z, 0, 1595, 40, 26) * front)
    c.mix("#fbe6db", .5 * blob(ax, z, 30, 1500, 20, 12) * front)
    # 輪郭側と顎下の落ち影
    c.mix("#eebfae", .45 * smoothstep(52, 74, ax) * smoothstep(1450, 1500, z))
    # 頬と目元の赤み
    c.mix("#f0a298", .50 * blob(ax, z, 44, 1524, 16, 9.5) * front)
    c.mix("#ec9a92", .28 * blob(ax, z, 38, 1530, 20, 6.5) * front)
    c.mix("#e59c8f", .34 * blob(ax, z, 42, 1556, 19, 6.0) * front)
    c.mix("#d98a80", .30 * blob(ax, z, 56, 1546, 8, 9) * front)
    # 頬の斜線（控えめ）と鼻
    c.mix("#dd9a89", .62 * blob(x, z, -5.2, 1519, 4.2, 9.5) * front)
    c.mix("#e6ab9b", .34 * blob(x, z, 5.4, 1512, 4.0, 5.0) * front)
    c.mix("#e8b0a0", .40 * blob(ax, z, 13.5, 1553, 6.5, 9) * front)
    c.mix("#ffffff", .92 * blob(x, z, 2.3, 1519.0, 2.0, 3.6) * front)
    c.mix("#ffffff", .28 * blob(x, z, 1.6, 1532, 1.8, 11) * front)
    c.mix("#9c4f45", .62 * stroke(x, z, [(-.5, 1514.0), (-.7, 1509.5), (-.3, 1507.2)], [.25, .8, .2], .35) * front)
    for sd in (1, -1):
        c.mix("#8f443c", .78 * stroke(x * sd, z, [(3.0, 1508.6), (4.4, 1509.6), (5.9, 1508.8)], [.4, 1.15, .3], .35) * front)
    c.mix("#d99587", .45 * blob(x, z, 0, 1505.8, 7.5, 1.8) * front)
    # 口唇
    lip_u = np.interp(ax, [0, 2.2, 5, 9, 12.4], [1493.9, 1494.4, 1493.2, 1489.8, 1486.6])
    lip_l = np.interp(ax, [0, 4, 8, 11, 12.4], [1481.6, 1482.0, 1484.0, 1485.8, 1486.6])
    inside = smoothstep(.9, -.9, z - lip_u) * smoothstep(-1.1, 1.1, z - lip_l) * smoothstep(13.5, 10.5, ax) * front
    upper = smoothstep(1487.6, 1489.4, z)
    c.mix("#e88f85", .80 * inside * upper)
    c.mix("#f0a196", .74 * inside * (1 - upper))
    c.mix("#ffffff", .85 * blob(x, z, 4.0, 1485.0, 1.6, .8) * front)
    c.mix("#ffffff", .55 * blob(x, z, -3.6, 1484.9, 1.2, .6) * front)
    c.mix("#b45a53", .85 * stroke(ax, z, [(4.8, 1488.2), (8.0, 1487.5), (11.6, 1486.5)], [.2, .5, .5], .3) * front)
    c.mix("#dc9c8c", .55 * blob(x, z, 0, 1478.4, 7.0, 2.0, 2.4) * front)
    c.mix("#f0bdae", .35 * blob(x, z, 0, 1498.5, 2.0, 3.6) * front)
    # 前髪が額に落とす影
    fringe = 1586 + 3 * np.sin(x * .22) - .010 * (x + 8) ** 2
    c.mix("#d9968a", .34 * smoothstep(-12, 12, z - fringe) * smoothstep(8, -14, y))
    c.mix("#dda193", .40 * smoothstep(58, 70, ax) * smoothstep(1478, 1520, z))
    # 首: 顎の落ち影
    neck = ns.astype(float)
    shade = 1404 + .016 * x ** 2 + .12 * x
    c.mix("#c98878", .80 * neck * smoothstep(-9, 9, z - shade) * smoothstep(40, 15, y))
    c.mix("#cf9384", .55 * neck * smoothstep(20, 60, y) * smoothstep(1395, 1420, z))
    c.mix("#e3ad9d", .55 * stroke(ax, z, [(6, 1358), (16, 1354), (40, 1352), (70, 1357)], [2.0, 3.0, 2.4, 1.0], 1.8) * smoothstep(10, -10, y))
    c.mix("#e3ad9d", .5 * blob(x, z, 0, 1356, 5.5, 6) * smoothstep(10, -10, y) * ns)
    c.a += noise(s, s, 2, 1)[..., None] * .0018
    return c.save(out)


def paint_iris(out, s=512):
    x, z = np.meshgrid(np.linspace(-1, 1, s), np.linspace(-1, 1, s))
    r = np.hypot(x, z)
    c = Canvas(s, s, "#c0545e")
    c.mix("#5a1a25", smoothstep(-.25, .75, z))
    c.mix("#f0989c", 1.0 * smoothstep(.22, -.62, z) * smoothstep(1.02, .55, r))
    c.mix("#ffc9c4", .75 * blob(x, z, 0, -.62, .46, .20))
    ang = np.arctan2(z, x)
    ray = .5 + .5 * np.sin(ang * 46 + 3 * np.sin(ang * 7))
    c.mix("#7c2430", .30 * ray * smoothstep(.30, .55, r) * smoothstep(.95, .7, r))
    c.mix("#ffdcd6", .18 * (1 - ray) * smoothstep(.35, .55, r) * smoothstep(.9, .7, r) * smoothstep(.2, -.4, z))
    # 瞳孔: 原画の縦に長い菱形気味の形
    pu = (np.abs(x / .27) ** 1.55 + np.abs((z - .10) / .37) ** 1.55)
    c.mix("#c23a44", .6 * smoothstep(2.2, 1.0, pu))
    c.mix("#3a0a12", smoothstep(1.12, .92, pu))
    c.mix("#8f1f2c", .75 * blob(x, z, 0, -.10, .13, .12))
    c.mix("#2a0a10", .94 * smoothstep(.86, .97, r))
    c.mix("#6a2a34", .42 * smoothstep(.70, .95, r))
    c.mix("#240910", .66 * smoothstep(.38, .95, z))
    return c.save(out)


def paint_sclera(out, s=256):
    x, z = np.meshgrid(14 + 48 * (np.arange(s) + .5) / s, 1530 + 30 * (np.arange(s) + .5) / s)
    c = Canvas(s, s, "#f7efee")
    up = spline(EYE_UP, 60)
    top = np.interp(x, up[:, 0], up[:, 1], left=1541, right=1543)
    c.mix("#b98f92", .85 * smoothstep(6.0, .5, top - z))
    c.mix("#8a5c62", .55 * smoothstep(2.6, .0, top - z))
    c.mix("#dcbcb9", .55 * smoothstep(50, 58, x))
    c.mix("#e5a9a2", .75 * smoothstep(25, 19, x))
    c.mix("#dfc3c0", .4 * smoothstep(1540, 1535, z))
    return c.save(out)
