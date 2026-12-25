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
LASH, LASH2 = FP.lash_color, "#6d2229"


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
    th = th * FP.lash_thick * (1 - .30 * shut)
    P = lid_frame(U, s)
    nrm = np.stack([np.interp(s, [0, .5, 1], [-.25, 0, .35]), np.ones_like(s)], 1)
    A = P + np.array([0, -.35]) * (1 - .4 * shut)
    B = P + nrm * th[:, None]
    mid = lerp(A, B, .55)
    red = smoothstep(.72, 1.05, s)[:, None] * .35
    ca = lerp(core, edge, red + .15); cm = lerp(core, edge, red); cb = lerp(core, edge, red + .25)
    strip(A, mid, np.full(34, .9), np.full(34, 1.5), ca, cm)
    strip(mid, B, np.full(34, 1.5), np.full(34, 1.0), cm, cb)
    # 目頭の払い: 白目より内側へ細く伸びる
    k = np.linspace(0, 1, 7)
    tip = U[0] + np.array([-3.4, .4 - .8 * shut])
    q = spline([tip, lerp(tip, U[4], .45) + [0, .9 * (1 - shut)], U[7] + [0, .5]], 7)
    t = ((.10 + .75 * k) * FP.lash_thick * .62)[:, None]
    strip(q - [0, 1] * t, q + [0, 1] * t, np.full(7, .95), np.full(7, .95), lerp(edge, core, k[:, None]), lerp(edge, core, k[:, None]))
    # 毛先
    for s0, w, (dx, dz), lf in UPPER_SPIKES:
        d = np.array([dx, dz], float) * (FP.lash_wing if s0 > .85 else FP.lash_spike)
        if b:
            d = lerp(d, np.array([d[0] * .85, -abs(d[1]) * .75 - .5]), b)
        if j:
            d = lerp(d, np.array([d[0] * .9, d[1] * .35]), j)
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
    t = np.interp(s, [.16, .5, .8, .92, 1.0], [.12, .40, .75, 1.35 * FP.lash_thick, 1.5 * FP.lash_thick]) * (1 - .8 * shut)
    lc = lerp(srgb("#8a3a40"), core, smoothstep(.35, .95, s)[:, None])
    strip(P + np.stack([0 * t, -t], 1), P + [0, .15], np.full(20, .7), np.full(20, .8), lc, lc)
    for s0, dx, dz in LOWER_SPIKES:
        k = np.linspace(0, 1, 4)
        c0 = lid_frame(L, s0) + [0, -.2]
        d = np.array([dx, dz]) * FP.lash_lower * (1 - .75 * shut)
        n = unit(np.array([-d[1], d[0]]))
        c = c0 + d * k[:, None] + n * (np.sin(k * np.pi) * .1 * np.linalg.norm(d))[:, None]
        hw = (.42 * (1 - k) ** .9 + .03)[:, None]
        lift = .8 + 1.3 * k
        cc = lerp(core, edge, (.45 + .5 * k)[:, None])
        strip(c - n * hw, c + n * hw, lift, lift, cc, cc)
    # 二重線
    c = spline(CREASE, 22)
    c = c + np.array([0, -2.6 * shut]) + np.array([0, 1.4 * e["wide"]]) - np.array([0, 1.0 * e["squint"]])
    t = (.62 * FP.crease_w * np.sin(np.linspace(.12, np.pi - .05, 22)) ** .6 * (1 - .45 * shut) + .02)[:, None]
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
    t = FP.brow_w * curve([0, .06, .25, .6, 1], [1.1, 2.0, 2.05, 1.5, .15])(s)[:, None]
    A, B = c - [0, 1] * t * .5, c + [0, 1] * t * .5
    X = np.stack([A, B], 1).reshape(-1, 2) * [side, 1]
    V = face.sk.on_face(X, .55)
    F = [(2 * k, 2 * k + 2, 2 * k + 3, 2 * k + 1) for k in range(n - 1)]
    if side < 0:
        F = [f[::-1] for f in F]
    col = lerp(srgb(FP.brow_color), lerp(srgb(FP.brow_color), srgb("#c0706a"), .35), np.repeat(s, 2)[:, None])
    return V, F, col


# ---------------------------------------------------------------- 眼球（独立オブジェクト）
# 白目・虹彩・縁・瞳孔・光を別々のメッシュにする。色は頂点カラーで持ち、顔のテクスチャには混ぜない
EYE_PARTS = ("Sclera", "Iris", "Pupil", "Ring", "Light")
EYE_LIFT = dict(Sclera=0.0, Iris=.45, Pupil=.62, Ring=.75, Light=1.0)       # 眼球面から前へ出す量


def disc_mesh(P, col, side, lift, F):
    """目の局所座標 P（虹彩の中心が原点、半径 1）の面を眼球の上へ載せる"""
    x, z = IRIS["x"] * side + P[:, 0] * IRIS["r"], IRIS["z"] + P[:, 1] * IRIS["r"] * FP.iris_tall
    V = np.stack([x, eye_ball(x * side, z) - lift, z], 1)
    if vertex_normals(V, F)[:, 1].mean() > 0:
        F = [f[::-1] for f in F]
    return V, F, np.clip(col, 0, 1)


def ring_grid(rr, n):
    a = np.linspace(0, 2 * np.pi, n, endpoint=False)
    P = np.array([(q * np.cos(t), q * np.sin(t)) for q in rr for t in a])
    return P, grid_faces(len(rr), n, wrap=True)


def fan(P):
    """中心を加えて閉じた輪郭を塗りつぶす面"""
    n = len(P)
    return np.vstack([P, P.mean(0)]), [(k, (k + 1) % n, n) for k in range(n)]


def eye_meshes(side):
    """片目ぶんの {部品: (V, F, 頂点カラー)}"""
    top, mid, low, ring = map(srgb, (FP.iris_top, FP.iris_mid, FP.iris_low, FP.iris_ring))
    out = {}
    # 白目: 眼球面のうち、開口部より少し広い範囲
    nx, nz = 41, 23
    up, lo = spline(EYE_UP, 80), spline(EYE_LO, 80)
    xs = np.linspace(up[0, 0] - 2.2, up[-1, 0] + 1.2, nx)
    hi = np.interp(xs, up[:, 0], up[:, 1]) + 3.2
    lw = np.interp(xs, lo[:, 0], lo[:, 1]) - 2.4
    X = np.tile(xs, (nz, 1)); Z = lw + (hi - lw) * np.linspace(0, 1, nz)[:, None]
    Yb = eye_ball(X, Z)
    V = np.stack([X * side, Yb, Z], -1).reshape(-1, 3)
    d = (np.interp(X, up[:, 0], up[:, 1]) - Z).ravel(); x = X.ravel(); z = Z.ravel()
    c = np.tile(srgb("#f8f0ee"), (len(x), 1))
    def mix(c, col, m):
        m = np.clip(m, 0, 1)[:, None]; return c * (1 - m) + srgb(col) * m
    t = (x - up[0, 0]) / (up[-1, 0] - up[0, 0])
    c = mix(c, "#d9c6c6", .55 * smoothstep(.55, 1.0, t))
    c = mix(c, "#b98f92", .80 * smoothstep(5.0, .4, d))
    c = mix(c, "#80525a", .55 * smoothstep(2.2, .0, d))
    c = mix(c, "#e5a9a2", .75 * smoothstep(.16, .0, t))
    c = mix(c, "#dba9a6", .55 * smoothstep(.90, 1.0, t))
    F = grid_faces(nz, nx, flip=side < 0)
    if vertex_normals(V, F)[:, 1].mean() > 0:
        F = [f[::-1] for f in F]
    out["Sclera"] = (V, F, c)
    # 虹彩: 上は暗く、中段は赤、下は桃色。光の面を左下に 1 枚
    rr = np.concatenate([[.02], np.linspace(.12, .96, 13)])
    P, F = ring_grid(rr, 56)
    x, z = P.T
    r = np.hypot(x, z)
    c = np.tile(mid, (len(P), 1))
    c = mix(c, lerp(top, mid, .45), smoothstep(-.32, .22, z))
    c = mix(c, top, smoothstep(.0, .50, z + .22 * x ** 2))
    c = mix(c, low, .95 * smoothstep(-.10, -.62, z) * smoothstep(1.02, .66, r))
    c = mix(c, lerp(low, srgb("#fff0ec"), .45), .80 * blob(x, z, -.20, -.62, .32, .20, 2.6))
    c = mix(c, lerp(ring, mid, .35), .50 * smoothstep(.66, .95, r) * smoothstep(-.45, .1, z))
    out["Iris"] = disc_mesh(P, c, side, EYE_LIFT["Iris"], F)
    # 瞳孔: 上は暗部へ溶け、下は丸くすぼまる多角形
    q = np.array([(.0, -.40), (.13, -.34), (.24, -.20), (.30, .02), (.29, .22), (.18, .36), (0, .40),
                  (-.18, .36), (-.29, .22), (-.30, .02), (-.24, -.20), (-.13, -.34)]) * FP.pupil
    P, F = fan(spline(q, 36, closed=True) + [0, -.03])
    n = len(P) - 1
    halo, _ = fan((P[:n] - P[n]) * 1.22 + P[n])
    A = np.vstack([halo, P]); F2 = F + [tuple(i + n + 1 for i in f) for f in F]
    c = np.vstack([np.tile(lerp(mid, srgb("#7e1a27"), .75), (n + 1, 1)), lerp(srgb("#3a0b13"), srgb("#8c2a35"), .8 * blob(P[:, 0], P[:, 1], .03, -.17, .16, .10)[:, None])])
    fade = smoothstep(.10, .42, A[:, 1])[:, None]
    c = c * (1 - fade) + top * .80 * fade
    V, F2, c = disc_mesh(A, c, side, EYE_LIFT["Pupil"], F2)
    V[n + 1:, 1] -= .08
    out["Pupil"] = (V, F2, c)
    # 縁: 左右と上は太く、下は細く明るい
    P, F = ring_grid(np.array([.01, .5, 1.0]), 64)
    a = np.arctan2(P[:, 1], P[:, 0]); k = np.round(np.hypot(*P.T), 1)
    lowk = smoothstep(-.25, -.85, np.sin(a))
    inner = lerp(.875, .935, lowk)
    P = np.stack([np.cos(a), np.sin(a)], 1) * (inner + (1.0 - inner) * k)[:, None]
    c = lerp(ring, lerp(ring, mid, .45), lowk[:, None])
    out["Ring"] = disc_mesh(P, c, side, EYE_LIFT["Ring"], F)
    # 光: 主ハイライトと、画面左の縁を横切る光
    Vs, Fs = [], []
    for dx, dz, rx, rz in ((FP.hl_x, FP.hl_z, FP.hl_r, FP.hl_r * 1.08), (-FP.iris_r * .80, -FP.iris_r * .26, 1.95, .78)):
        a = np.linspace(0, 2 * np.pi, 20, endpoint=False)
        P, F = fan(np.stack([dx + np.cos(a) * rx, dz + np.sin(a) * rz], 1) / IRIS["r"] / [1, FP.iris_tall])
        Fs += [tuple(i + sum(map(len, Vs)) for i in f) for f in F]; Vs.append(P)
    P = np.vstack(Vs)
    out["Light"] = disc_mesh(P, np.ones((len(P), 3)), side, EYE_LIFT["Light"], Fs)
    return out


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
    parts = {k: Mesh(k) for k in ("Akane_Head", "Akane_Lashes", "Akane_Brows", "Akane_Mouth", "Akane_MouthLine", "Akane_Ears")}
    # 目を先に置く。顔の表面 (Skull.fit_eye) はこの面に沿って作られる
    for side, tg in ((1, "L"), (-1, "R")):
        for k, (V, F, c) in eye_meshes(side).items():
            m = parts[f"Akane_Eye_{tg}_{k}"] = Mesh(f"Akane_Eye_{tg}_{k}")
            m.add(V * MM, F, color=c, tag=tg)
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
                # まぶたの厚みは眼球の面に触れるところで終わる
                inn = q + d * FP.lid * .7 + (q - c) * [.01, 0, .03]
                far = q + (q - c) * [.03, 0, .10]
                far[:, 1] = eye_ball(np.abs(far[:, 0]), far[:, 2]) + .8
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
            c0 = np.where(t[:, None] > 0, srgb("#7a2a30"), srgb("#d9766c")); c1 = np.tile(srgb("#7a2a2c"), (n, 1))
        else:
            c0 = np.where(t[:, None] > 0, srgb("#6b2a2d"), srgb("#e7a99c")); c1 = np.where(t[:, None] > 0, srgb("#3a1418"), srgb("#c98a80"))
        cc = np.vstack([c0, c1, c1])
        ks = {k: ring(s[0]).reshape(-1, 3) * MM for k, s in sol.items() if k}
        H.add(W.reshape(-1, 3) * MM, fw, uv=np.tile([[.001, .999]], (3 * n, 1)), color=cc, keys=ks, tag=f"wall_{name}", mat=1)
    H.N = None
    ow = np.ones(len(H.V)); ow[len(base):] = 0
    for up, lo in face.peri.values():
        for r_, c_ in np.vstack([up, lo]):
            ow[np.ravel(idx[max(r_ - 1, 0):r_ + 2, max(c_ - 1, 0):c_ + 2])] = 0
    H.ow = ow
    V, F, c = mouth_line(face, P0, ex())
    parts["Akane_MouthLine"].add(V * MM, F, color=c, keys={k: mouth_line(face, sol[k][0], e)[0] * MM for k, e in exprs.items() if k and e["mouth"]})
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
        V, F, c = ear_mesh(side); parts["Akane_Ears"].add(V * MM, F, color=c, tag=tg)
    mouth_inside(parts["Akane_Mouth"], face)
    return parts


def mouth_line(face, G, e):
    """口の上辺をなぞる線。口角で太く、中央で細い。表情ごとの輪郭にそのまま追従する"""
    up, lo = face.peri["mouth"]
    n = 25
    q = resample(G[up[:, 0], up[:, 1]], n)
    p = resample(G[lo[:, 0], lo[:, 1]], n)
    s = np.abs(np.linspace(-1, 1, n))
    t = curve([0, .32, .50, .75, .93, 1], [.20, .24, .50, .62, .50, .10])(s) * FP.mouth_line
    out = q - [0, .30, 0]
    ext = np.sign(q[:, 0]) * smoothstep(.9, 1, s) * .3                # 口角の外へわずかに払う
    out[:, 0] += ext
    A, B = out - np.stack([0 * t, 0 * t, t * .9], 1), out + np.stack([0 * t, 0 * t, t], 1)
    V = np.stack([A, B], 1).reshape(-1, 3)
    F = [(2 * k, 2 * k + 2, 2 * k + 3, 2 * k + 1) for k in range(n - 1)]
    c = np.repeat(lerp(srgb("#a04a48"), srgb("#4a141b"), smoothstep(.22, .50, s)[:, None]), 2, 0)
    # 開いた口の下辺
    o = p - [0, .28, 0]
    gap = np.clip((q[:, 2] - p[:, 2]) / 6, 0, 1)
    t2 = .30 * gap * (1 - s ** 4)
    V = np.vstack([V, np.stack([o - np.stack([0 * t2, 0 * t2, t2], 1), o + np.stack([0 * t2, 0 * t2, t2 * .4], 1)], 1).reshape(-1, 3)])
    F += [tuple(i + 2 * n for i in f) for f in F]
    return V, F, np.vstack([c, np.tile(srgb("#b5564f"), (2 * n, 1))])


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
    c = lerp(srgb("#efe3e4"), srgb("#c9a9ab"), Zz.reshape(-1, 1))
    c = lerp(c, srgb("#4a151c"), smoothstep(4.6, 7.6, np.abs(V[:, :1])))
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
    c = Canvas(s, s, FP.skin)
    lite = lerp(srgb(FP.skin), srgb("#fff4ec"), .55)
    c.mix(lite, .55 * blob(x, z, 0, 1595, 40, 26) * front)
    c.mix(lite, .35 * blob(ax, z, 34, 1488, 18, 12) * front)
    # 輪郭側と顎下の落ち影
    c.mix("#eebfae", .45 * smoothstep(52, 74, ax) * smoothstep(1450, 1500, z))
    # 頬と目元の赤み
    bs, ba = FP.blush_size, FP.blush
    c.mix("#f0a698", .40 * ba * blob(ax, z, 45, 1526, 16 * bs, 9.0 * bs) * front)
    c.mix("#ee9d94", .22 * ba * blob(ax, z, 38, 1532, 20 * bs, 6.0) * front)
    c.mix("#e59c8f", .30 * blob(ax, z, 42, 1556 + FP.eye_z, 19, 6.0) * front)
    c.mix("#d98a80", .30 * blob(ax, z, 56, 1546 + FP.eye_z, 8, 9) * front)
    # 頬の斜線（原画の細い 2 本）
    for sd in (1, -1):
        for x0, z0 in ((41.5, 1504.5), (46.0, 1507.5)):
            c.mix("#dc9186", .55 * ba * stroke(x * sd, z, [(x0 - 3.0, z0 - 1.6), (x0, z0), (x0 + 2.4, z0 + 1.9)], [.08, .34, .08], .30) * front)
    # 鼻: 本人の右側に落ちる影、中央の線、鼻孔、鼻先の光
    ns_, nl = FP.nose_shadow, FP.nose_line
    c.mix("#e2a898", .62 * ns_ * smoothstep(1.0, -.8, np.hypot((x + 2.0) / 8.6, (z - 1515.5) / 9.6) * 3 - 2.2) * smoothstep(-.7, -2.1, x) * front)
    c.mix("#e8b9a9", .30 * ns_ * blob(x, z, 3.0, 1509.0, 3.4, 3.0) * front)
    c.mix("#e8b5a5", .30 * ns_ * blob(ax, z, 13.5, 1553, 6.5, 9) * front)
    c.mix("#ffffff", .90 * blob(x, z, 3.0, 1519.2, 3.3, 3.5, 2.4) * front)
    c.mix("#ffffff", .22 * blob(x, z, 2.0, 1532, 2.2, 11) * front)
    c.mix("#8a4038", .85 * nl * stroke(x, z, [(-1.5, 1516.2), (-1.4, 1512.0), (-1.1, 1507.8)], [.20, 1.0, .35], .36) * front)
    for sd in (1, -1):
        c.mix("#8a4038", .85 * nl * stroke(x * sd, z, [(2.9, 1510.4), (4.0, 1511.0), (5.6, 1509.7)], [.5, 1.25, .15], .36) * front)
    # 口唇（mouth_w, mouth_z に追従）
    mx, mz = x / FP.mouth_w, z - FP.mouth_z
    amx = np.abs(mx)
    lip_u = 1488.6 + (np.interp(amx, [0, 3.6, 5.4, 9, 12.0], [1493.7, 1493.9, 1492.8, 1489.3, 1487.0]) - 1488.6) * FP.lip_up
    lip_l = 1487.4 + (np.interp(amx, [0, 4, 7, 9.5, 12.0], [1481.2, 1481.6, 1483.2, 1485.2, 1486.8]) - 1487.4) * FP.lip_lo
    inside = smoothstep(.8, -1.2, mz - lip_u) * smoothstep(-1.6, 2.6, mz - lip_l) * smoothstep(12.5, 5.5, amx) ** .7 * front
    upper = smoothstep(1487.0, 1489.2, mz)
    c.mix(FP.lip_color, .92 * FP.lip_a * inside * upper)
    c.mix(lerp(srgb(FP.lip_color), srgb("#ffc0b4"), .30), .88 * FP.lip_a * inside * (1 - upper))
    c.mix("#ffffff", .92 * blob(mx, mz, 4.6, 1485.4, 1.35, .80, 2.6) * front)
    c.mix("#ffffff", .45 * blob(mx, mz, -3.6, 1485.2, 1.0, .6) * front)
    c.mix("#d79c8b", .62 * blob(mx, mz, .4, 1478.6, 6.2, 2.2, 2.8) * front)
    c.mix("#eebcac", .30 * blob(mx, mz, 0, 1498.5, 2.0, 3.6) * front)
    # 前髪が額に落とす影
    fringe = 1586 + 3 * np.sin(x * .22) - .010 * (x + 8) ** 2
    c.mix("#d9968a", .34 * FP.fringe * smoothstep(-12, 12, z - fringe) * smoothstep(8, -14, y))
    c.mix("#dda193", .40 * FP.fringe * smoothstep(58, 70, ax) * smoothstep(1478, 1520, z))
    # 首: 顎の落ち影
    neck = ns.astype(float)
    shade = 1404 + .016 * x ** 2 + .12 * x
    c.mix("#c98878", .80 * neck * smoothstep(-9, 9, z - shade) * smoothstep(40, 15, y))
    c.mix("#cf9384", .55 * neck * smoothstep(20, 60, y) * smoothstep(1395, 1420, z))
    c.mix("#e3ad9d", .55 * stroke(ax, z, [(6, 1358), (16, 1354), (40, 1352), (70, 1357)], [2.0, 3.0, 2.4, 1.0], 1.8) * smoothstep(10, -10, y))
    c.mix("#e3ad9d", .5 * blob(x, z, 0, 1356, 5.5, 6) * smoothstep(10, -10, y) * ns)
    c.a += noise(s, s, 2, 1)[..., None] * .0018
    return c.save(out)
