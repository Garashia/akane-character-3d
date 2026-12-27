"""頭部グリッドを実際のメッシュにし、目・まつげ・眉・口内・耳と顔テクスチャを作る。"""
import numpy as np
from .core import *
from .head import *
from .head import C as HC
from .paint import *
from . import ear

EXPR = {
    "Blink": dict(blink_l=1, blink_r=1), "Blink_L": dict(blink_l=1), "Blink_R": dict(blink_r=1),
    "Wink_L": dict(wink_l=1), "Wink_R": dict(wink_r=1), "Joy": dict(joy=1), "Wide": dict(wide=1),
    "HalfLid": dict(squint=1), "EyeSad": dict(sad=1), "EyeAngry": dict(angry=1),
    **{k: dict(mouth=k, w=1) for k in ("JawOpen", "A", "I", "U", "E", "O", "Close", "Smile", "Grin", "Laugh", "Frown", "Pout")},
    "BrowUp": dict(brow="up", bw=1), "BrowAngry": dict(brow="angry", bw=1), "BrowSad": dict(brow="sad", bw=1),
}
LASH, LASH2 = FP.lash_color, "#6d2229"


def ex(**k):
    e = dict(NEUTRAL)
    e.update(k)
    return e


def eye_affecting(e):
    return bool(eye_weights(e, 1) or eye_weights(e, -1))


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


# 部品シートの毛を 1 本ずつなぞったもの（拡大図の px。x は目頭→目尻、y は下向き）: 根元, 途中, 毛先, 根元の太さ, 色の薄さ
U_STROKES = [
    ((400, 405), (360, 390), (335, 352), 26, .1), ((375, 432), (305, 448), (245, 452), 24, .2), ((605, 385), (638, 322), (656, 250), 26, 0),
    ((500, 392), (510, 350), (505, 318), 18, .35), ((735, 372), (800, 312), (826, 232), 30, 0), ((880, 372), (962, 312), (1016, 228), 32, 0),
    ((960, 380), (1040, 335), (1085, 282), 22, .3), ((1015, 392), (1185, 338), (1284, 232), 46, 0), ((1060, 430), (1275, 445), (1444, 340), 58, 0),
    ((1085, 480), (1300, 548), (1434, 503), 54, 0), ((1125, 535), (1225, 580), (1304, 590), 30, .15), ((1100, 425), (1235, 392), (1304, 342), 22, .75),
    ((1150, 500), (1275, 494), (1344, 462), 22, .6), ((1010, 372), (1095, 340), (1142, 300), 20, .7)]
L_STROKES = [
    ((390, 705), (386, 716), (378, 728), 9, .7), ((496, 726), (490, 742), (478, 756), 10, .5), ((615, 742), (626, 770), (624, 798), 17, .15),
    ((735, 757), (752, 800), (757, 856), 22, .05), ((722, 800), (722, 840), (706, 872), 8, .8), ((838, 762), (915, 800), (952, 895), 34, 0),
    ((838, 772), (868, 820), (880, 886), 11, .7), ((965, 740), (1000, 780), (1012, 822), 11, .75), ((1000, 722), (1065, 765), (1112, 842), 24, .05),
    ((1078, 640), (1150, 648), (1207, 720), 24, .05), ((1090, 622), (1135, 598), (1180, 602), 15, .3), ((1060, 690), (1110, 710), (1142, 748), 11, .7)]
TR = lambda p: (np.asarray(p, float) - [150, 0]) / 980.0                                 # 目頭 0 → 目尻 1（縦も同じ縮尺）


def lash_mesh(face, cv, e, side):
    """上下のまつげ、二重線を (x, z, 浮き, 色) で組み、顔表面へ投影する"""
    name = "eye_l" if side > 0 else "eye_r"
    U, L = cv[name][0] * [side, 1], cv[name][1] * [side, 1]
    sh = eye_weights(e, side)
    b, j, wk = sh.get("shut", 0), sh.get("joy", 0), sh.get("wink", 0)
    shut = max(b, j, wk)
    X, LIFT, F, COL, FREE = [], [], [], [], []
    core, edge = srgb(LASH), srgb(LASH2)

    def strip(A, B, la, lb, ca, cb):
        o = len(X)
        for p, q, l1, l2, c1, c2 in zip(A, B, la, lb, ca, cb):
            X.extend([p, q]); LIFT.extend([l1, l2]); COL.extend([c1, c2])
        for k in range(len(A) - 1):
            F.append((o + 2 * k, o + 2 * k + 2, o + 2 * k + 3, o + 2 * k + 1))

    # 上まつげの帯
    s = np.linspace(-.03, 1.07, 34)
    th = curve([-.03, .06, .18, .32, .5, .7, .86, .97, 1.07], [.2, .5, 1.0, 1.6, 2.3, 2.7, 3.0, 2.5, .3])(s)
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
    # 毛先: 1 本ずつ、根元を帯に埋めて外へ反らせる
    W = U[-1, 0] - U[0, 0]

    def hair(curve2, root, k_len, w0, light, base, bend, n=7):
        """なぞった 3 点を、根元 root からの曲線として置く"""
        p0, p1, p2 = (TR(q) * [W, -W] for q in curve2)
        d1, d2 = (p1 - p0) * k_len, (p2 - p0) * k_len
        d1, d2 = bend(d1), bend(d2)
        k = np.linspace(0, 1, n)[:, None]
        c = root + 2 * k * (1 - k) * d1 * 1.0 + k ** 2 * d2
        T = unit(np.gradient(c, axis=0)); m = np.stack([-T[:, 1], T[:, 0]], 1)
        hw = (w0 / 980 * W * .5 * (1 - k) ** .85 + .035)
        ln = np.linalg.norm(d2)
        lift = base + FP.lash_lift * (.34 * ln) * k[:, 0] ** 1.35
        c0 = lerp(core, srgb("#a8544f"), light); cc = lerp(c0, lerp(edge, srgb("#b7655e"), light), k ** 1.5 * .8)
        o = len(X)
        strip(c - m * hw, c + m * hw, lift, lift, cc, cc)
        FREE.append((o, len(X), root, np.repeat(c[:, 0] - root[0], 2), np.repeat(lift, 2)))

    def bend_up(d):
        q = d
        if b:
            q = lerp(q, np.array([d[0] * .9, -abs(d[1]) * 1.05 - .10 * abs(d[0])]), b)
        if j:
            q = lerp(q, np.array([d[0] * .95, d[1] * .72]), j)
        if wk:
            q = lerp(q, np.array([d[0], d[1] * .40]), wk)
        return q
    for p0, p1, p2, w0, light in U_STROKES:
        s0 = float(np.clip(TR(p0)[0], 0, 1.0))
        root = lid_frame(U, s0) + [0, float(np.interp(s0, s, th)) * lerp(.5 if light < .5 else .8, .1, b)]
        hair((p0, p1, p2), root, FP.lash_wing if s0 > .85 else lerp(FP.lash_spike, .80, b), w0, light, 1.2, bend_up)
    # 帯の上の縁をぼかす短い毛（帯がべた塗りの線に見えないように）
    r = np.random.default_rng(11)
    for s0 in np.linspace(.10, 1.0, 30):
        s0 = float(np.clip(s0 + r.uniform(-.012, .012), 0, 1))
        a = np.radians(np.interp(s0, [0, .25, .5, .75, 1], [118, 104, 84, 58, 30]) + r.uniform(-13, 13))
        ln, p = r.uniform(34, 66) * np.interp(s0, [.1, .3, 1], [.6, 1, 1.25]), np.array([150 + 980 * s0, 0.0])
        q1, q2 = p + ln * .52 * np.array([np.cos(a) * .7, -np.sin(a)]), p + ln * np.array([np.cos(a), -np.sin(a) * .92])
        root = lid_frame(U, s0) + [0, float(np.interp(s0, s, th)) * lerp(.72, .1, b)]
        hair((p, q1, q2), root, 1.0, r.uniform(13, 22), r.uniform(.1, .6), 1.25, bend_up, n=5)
    # 下まぶたの粘膜: 白目と肌の間の桃色の縁。目頭で広がる
    s = np.linspace(-.02, 1.0, 26)
    P = lid_frame(L, s)
    t = np.interp(s, [-.02, .06, .2, .6, .9, 1], [.10, 1.1, .75, .80, .95, .3]) * (1 - .9 * shut)
    wl = lerp(srgb("#e79f97"), srgb("#c97a72"), smoothstep(.55, 1, s)[:, None])
    strip(P + [0, -.10], P + np.stack([0 * t, t], 1), np.full(26, .35), np.full(26, .15), wl, lerp(wl, srgb("#f7dcd6"), .45))
    strip(P + [0, -.60], P + [0, -.10], np.full(26, .12), np.full(26, .35), np.tile(srgb("#f3bfb2"), (26, 1)), wl)              # 肌の上まで伸ばして、下から見たときに白目の線がのぞかないようにする
    # 下まつげ
    s = np.linspace(.16, 1.0, 20)
    P = lid_frame(L, s)
    t = np.interp(s, [.16, .28, .5, .8, .92, 1.0], [.0, .13, .22, .42, .85, 1.0 * FP.lash_thick]) * (1 - .8 * shut)
    lc = lerp(srgb("#c27a72"), lerp(core, edge, .45), smoothstep(.55, 1.0, s)[:, None])
    strip(P + np.stack([0 * t, -t], 1), P + np.stack([0 * t, .15 * smoothstep(.16, .30, s)], 1), np.full(20, .32), np.full(20, .55), lc, lc)
    for p0, p1, p2, w0, light in L_STROKES:
        s0 = float(np.clip(TR(p0)[0], 0, 1.0))
        hair((p0, p1, p2), lid_frame(L, s0) + [0, -.1], FP.lash_lower * (1 - .6 * shut), w0, light, .8, lambda d: d)
    # 二重線
    c = resample(cv["crease" + name[3:]], 22)
    t = (.62 * FP.crease_w * np.sin(np.linspace(.12, np.pi - .05, 22)) ** .6 * (1 - .25 * shut) + .02)[:, None]
    cc = np.tile(srgb("#8d4640"), (22, 1))
    strip(c - [0, 1] * t / 2, c + [0, 1] * t / 2, np.full(22, .5), np.full(22, .5), cc, cc)
    # 二重線の上の浅いしわ
    c2 = c + np.stack([(c[:, 0] - 38) * .05, 2.7 + .5 * np.sin(np.linspace(0, np.pi, 22))], 1)
    t2 = t * .55
    cc = lerp(srgb(FP.skin), srgb("#b56a5e"), (.75 * np.sin(np.linspace(.15, np.pi - .15, 22)) ** .7)[:, None])
    strip(c2 - [0, 1] * t2 / 2, c2 + [0, 1] * t2 / 2, np.full(22, .45), np.full(22, .45), cc, cc)

    X = np.array(X) * [side, 1]
    V = face.sk.on_face(X, np.array(LIFT))
    # 毛先は顔に沿わせず、根元から外へ張り出させる（斜めや横から見ても長さが変わらない）
    R0 = face.sk.on_face(np.array([f[2] for f in FREE]) * [side, 1], 0.0)
    for (a, z, _, dx, lf), r0 in zip(FREE, R0):
        y = r0[1] + .50 * np.maximum(dx, 0) - lf
        near = face.sk.on_face(X[a:z], .7)[:, 1]
        V[a:z] = np.stack([X[a:z, 0], np.minimum(y, near), X[a:z, 1]], 1)
    V[:, 1] -= .9 * shut * np.exp(-((np.abs(X[:, 0]) - 38) / 15) ** 2)
    if side < 0:
        F = [f[::-1] for f in F]
    return V, F, np.array(COL)


def split_folds(F, UV, base, keys, r=9.0):
    """口角のまわりの四角い面を、どの表情でも裏返らない向きの対角線で 2 つに分ける（分け方を描画側へ任せると、大きく開けた口で片方が折り返す）"""
    X, out, uvs = [base] + keys, [], []; c = np.array([[sg * 12.0, -78.5, 1487.0] for sg in (-1, 1)])
    for f, u in zip(F, UV):
        P = base[list(f)]
        if len(f) == 4 and np.abs(P.mean(0) - c).max(1).min() < r:
            n0 = np.cross(P[2] - P[0], P[3] - P[1]); worst = []
            for d in (((0, 1, 2), (0, 2, 3)), ((0, 1, 3), (1, 2, 3))):           # それぞれの分け方で、いちばん裏返りに近い表情を見る
                worst.append(min((np.cross(V[f[t[1]]] - V[f[t[0]]], V[f[t[2]]] - V[f[t[0]]]) @ n0) / (n0 @ n0) for V in X for t in d))
            for t in (((0, 1, 2), (0, 2, 3)), ((0, 1, 3), (1, 2, 3)))[int(worst[1] > worst[0])]:
                out.append(tuple(f[i] for i in t)); uvs.append([u[i] for i in t])
            continue
        out.append(f); uvs.append(u)
    return out, uvs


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
    t = FP.brow_w * 1.18 * curve([0, .06, .25, .6, .85, 1], [2.0, 2.9, 2.9, 1.9, 1.0, .12])(s)
    S = lambda q: np.stack([np.interp(q, s, c[:, k]) for k in range(2)], -1)              # 中心線
    X, F, COL, LF = [], [], [], []

    def add(A, B, col, lift):
        o = len(X); X.extend(np.stack([A, B], 1).reshape(-1, 2)); COL.extend(np.repeat(col, 2, 0)); LF.extend([lift] * (2 * len(A)))
        F.extend((o + 2 * k, o + 2 * k + 2, o + 2 * k + 3, o + 2 * k + 1) for k in range(len(A) - 1))
    dark, pale = srgb(FP.brow_color), lerp(srgb(FP.brow_color), srgb("#c9625f"), .50)
    # 地: 肌に近い薄い色。眉頭は消えていく
    q = np.linspace(.05, .97, n)
    fill = lerp(srgb(FP.skin), pale, (.62 * smoothstep(.0, .30, q))[:, None])
    h = np.interp(q, s, t)[:, None] * .40
    add(S(q) - [0, 1] * h, S(q) + [0, 1] * h, fill, .42)
    # 毛: 下の縁から生えて、上の縁へ寝ながら流れる
    r = np.random.default_rng(5)
    roots = np.concatenate([np.linspace(-.01, .30, 15), np.linspace(.32, .80, 13)])
    for i, s0 in enumerate(roots):
        ln = lerp(.12, .30, smoothstep(0, .35, s0)) * r.uniform(.85, 1.15)
        v0 = r.uniform(-.52, -.25) if i % 3 else r.uniform(-.1, .2)
        v1 = np.clip(v0 + r.uniform(.65, .95), -.2, .52)
        k = np.linspace(0, 1, 6)
        q = np.minimum(s0 + ln * k, 1.0)
        e_ = lerp(k, k ** .75, 1 - smoothstep(0, .3, s0))
        P = S(np.clip(q, 0, 1)) + np.stack([np.minimum(q, 0) * 50, np.interp(q, s, t) * lerp(v0, v1, e_)], 1)
        w = .62 * FP.brow_w * np.sin(np.pi * np.clip(k * .86 + .14, 0, 1)) ** .8 * r.uniform(.75, 1.15) * lerp(.7, 1, smoothstep(0, .15, s0)) + .02
        T = unit(np.gradient(P, axis=0)); m = np.stack([-T[:, 1], T[:, 0]], 1) * w[:, None] * .5
        add(P - m, P + m, np.tile(lerp(dark, pale, r.uniform(0, .75)), (6, 1)), .60 + .02 * (i % 5))
    # 眉尻を細くまとめる 1 本
    q = np.linspace(.55, 1, 9); h = np.interp(q, s, t)[:, None] * .24 + .03
    add(S(q) - [0, 1] * h, S(q) + [0, 1] * h, np.tile(lerp(dark, pale, .15), (9, 1)), .72)
    X = np.array(X) * [side, 1]
    V = face.sk.on_face(X, np.array(LF))
    if side < 0:
        F = [f[::-1] for f in F]
    return V, F, np.array(COL)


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


def eye_pivot(side=1):
    """視線を動かすときの回転中心 (mm)。眼球面は真球ではないので、虹彩が白目に沈まない曲率中心を最小二乗で求める"""
    from scipy.optimize import least_squares
    P = IRIS["r"] * ring_grid(np.array([.05, .5, .95]), 24)[0]; x, z = IRIS["x"] + P[:, 0], IRIS["z"] + P[:, 1]
    V = np.stack([x, eye_ball(x, z), z], -1); c = np.array([IRIS["x"], eye_ball(IRIS["x"], IRIS["z"]), IRIS["z"]])
    def res(p):
        R = np.linalg.norm(c - p)
        return np.concatenate([(lambda W: eye_ball(W[:, 0], W[:, 2]) - W[:, 1])((V - p) @ rot("z", np.degrees(a / R)).T @ rot("x", np.degrees(b / R)).T + p) for a in (-4, 0, 4) for b in (-2, 0, 2)])
    p = least_squares(res, c + [-36, 71, -3]).x
    return p * [side, 1, 1]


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
    P, F = ring_grid(rr, 96)
    x, z = P.T
    r = np.hypot(x, z)
    c = np.tile(mid, (len(P), 1))
    c = mix(c, lerp(top, mid, .38), smoothstep(-.30, .02, z))
    c = mix(c, top, smoothstep(-.06, .40, z + .10 * x ** 2))
    c = mix(c, low, .95 * smoothstep(-.30, -.64, z) * smoothstep(1.02, .66, r))
    c = mix(c, lerp(low, srgb("#fff0ec"), .45), .80 * blob(x, z, -.20, -.62, .32, .20, 2.6))
    c = mix(c, lerp(ring, mid, .35), .50 * smoothstep(.66, .95, r) * smoothstep(-.45, .1, z))
    an = np.arctan2(z, x)
    ray = np.clip(.5 + .5 * np.sin(an * 17 + 1.3 * np.sin(an * 5)) * np.cos(an * 7 + .6), 0, 1) ** 2.2          # 放射状の光の筋
    c = mix(c, lerp(low, srgb("#ffe6e0"), .55), FP.iris_ray * .50 * ray * smoothstep(.36, .55, r) * smoothstep(.93, .78, r) * smoothstep(-.12, -.52, z))
    c = mix(c, "#b32634", FP.iris_ray * .60 * smoothstep(.62, .44, r) * smoothstep(.05, -.22, z))                     # 瞳孔のまわりの濃い赤
    out["Iris"] = disc_mesh(P, c, side, EYE_LIFT["Iris"], F)
    # 瞳孔: 上は暗部へ溶け、下は丸くすぼまる多角形
    q = np.array([(.0, -.40), (.13, -.34), (.24, -.20), (.30, .02), (.29, .22), (.18, .36), (0, .40),
                  (-.18, .36), (-.29, .22), (-.30, .02), (-.24, -.20), (-.13, -.34)]) * FP.pupil
    P, F = fan(spline(q, 36, closed=True) + [0, -.03])
    n = len(P) - 1
    halo, _ = fan((P[:n] - P[n]) * 1.22 + P[n])
    A = np.vstack([halo, P]); F2 = F + [tuple(i + n + 1 for i in f) for f in F]
    c = np.vstack([np.tile(lerp(mid, srgb("#7e1a27"), .75), (n + 1, 1)), lerp(srgb("#451019"), srgb("#a02433"), .9 * blob(P[:, 0], P[:, 1], .02, -.20, .20, .13)[:, None])])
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
    face.rest = P0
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
    col = np.ones((len(base), 3)); F, UV = split_folds(F, UV, base, [k / MM for k in keysV.values()])
    H.add(base * MM, F, uv=UV, color=col, keys=keysV, tag="skin")
    # 穴の縁から内側への壁
    for name, (up, lo) in face.peri.items():
        loop = np.vstack([up, lo[::-1][1:-1]])
        n = len(loop)
        def ring(P):
            q = P[loop[:, 0], loop[:, 1]]
            c = q.mean(0)
            if name == "mouth":
                # 口の中は唇の縁からつながった袋。上下に広がってから奥で閉じる
                k = np.sqrt(np.clip(1 - np.concatenate([np.linspace(-1, 1, len(up)), np.linspace(1, -1, len(lo))[1:-1]]) ** 2, 0, 1))
                dz = np.stack([0 * k, 0 * k, np.where(np.arange(len(q)) < len(up), 5.0, -6.0) * k], 1)
                inn = q + (q - c) * [.04, 0, .04] + [0, 4.2, 0]
                return np.stack([q, inn, inn + (q - c) * [.22, 0, 0] + [0, 3.0, 0] + dz, inn + (q - c) * [.22, 0, 0] + [0, 14, 0] + dz,
                                 c + (q - c) * [.55, 0, .55] + dz * .5 + [0, 25, 0]])
            else:
                d = unit(np.array([-.25 * np.sign(c[0]), 1, 0]))
                # まぶたの厚みは眼球の面に触れるところで終わる
                inn = q + d * FP.lid * .7 + (q - c) * [.01, 0, .03]
                far = q + (q - c) * [.03, 0, .10]
                far[:, 1] = eye_ball(np.abs(far[:, 0]), far[:, 2]) + .8
            return np.stack([q, inn, far])
        W = ring(P0)
        rn = len(W)
        fw = grid_faces(rn, n, wrap=True) + ([tuple((rn - 1) * n + i for i in range(n))[::-1]] if name == "mouth" else [])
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
        cc = np.vstack([c0, c1, c1] if name != "mouth" else [c0, c1, np.tile(srgb("#4a151a"), (n, 1)), np.tile(srgb("#561a1d"), (n, 1)), np.tile(srgb("#5c1e20"), (n, 1))])
        ks = {k: ring(s[0]).reshape(-1, 3) * MM for k, s in sol.items() if k}
        H.add(W.reshape(-1, 3) * MM, fw, uv=np.tile([[.001, .999]], (rn * n, 1)), color=cc, keys=ks, tag=f"wall_{name}", mat=2 if name == "mouth" else 1)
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
        V, F, uv, c, w_ = ear.mesh(side); parts["Akane_Ears"].add(V * MM, F, uv=uv, color=c, tag=tg)
        parts["Akane_Ears"].ow = np.concatenate([getattr(parts["Akane_Ears"], "ow", np.zeros(0)), w_])
    mouth_inside(parts["Akane_Mouth"], face)
    return parts


def mouth_line(face, G, e):
    """口の上辺をなぞる線。口角で太く、中央で細い。表情ごとの輪郭にそのまま追従する"""
    up, lo = face.peri["mouth"]
    n = 25
    q = resample(G[up[:, 0], up[:, 1]], n)
    p = resample(G[lo[:, 0], lo[:, 1]], n)
    s = np.abs(np.linspace(-1, 1, n))
    t = curve([0, .32, .50, .75, .93, 1], [.18, .22, .42, .42, .22, .04])(s) * FP.mouth_line
    t = t * lerp(.42, 1, float(np.clip((q[n // 2, 2] - p[n // 2, 2]) / 1.3, 0, 1)))        # 閉じた口は細い 1 本の線にする
    out = q - [0, .30, 0]
    ext = np.sign(q[:, 0]) * smoothstep(.88, 1, s) * .5                # 口角の外へわずかに払う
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
    """口の中。上の歯は頭に固定し、下の歯・舌・口腔の下半分は顎と一緒に回る"""
    jaws = {k: v[2] for k, v in VISEMES.items() if v[2]}

    def keys(V, w, extra=None):
        out = {k: (V + jaw_move(V, a, w)) for k, a in jaws.items()}
        for k, d in (extra or {}).items():
            out[k] = out.get(k, V) + d
        return {k: v * MM for k, v in out.items()}
    up, lo = face.peri["mouth"]
    lip = {}
    for k, idx in (("up", up), ("lo", lo)):
        q = face.rest[idx[:, 0], idx[:, 1]]; lip[k] = q[np.argsort(q[:, 0])]
    y0 = float(np.interp(0, lip["up"][:, 0], lip["up"][:, 1]))
    gx = np.linspace(0, 20, 41)
    skin = np.max([face.sk.on_face(np.stack([gx, np.full(41, z)], 1), 0.0)[:, 1] for z in (1480, 1484, 1488, 1492)], 0)
    skin = np.maximum(skin - skin[0], .030 * gx ** 2) + y0                               # 顔の丸みより必ず内側に並べる

    def arch(x, back):
        """歯列の奥行き。中央は唇のすぐ裏、脇ほど奥へ回る"""
        return np.interp(np.abs(x), gx, skin) + back + .05 * np.abs(x)

    def tooth(x0, x1, z0, z1, back, cut, tone):
        """1 本の歯。角を丸め、中央をわずかにふくらませる。z0 が先端側"""
        X, T = np.meshgrid(np.linspace(-1, 1, 5), np.linspace(0, 1, 4))
        w = (x1 - x0) / 2 - .06
        x = (x0 + x1) / 2 + X * w * lerp(.985, 1, np.minimum(T * 3, 1))
        z = lerp(z0 + cut * np.abs(X) ** 3 * np.sign(z1 - z0), z1, T)
        V = np.stack([x, arch(x, back) - .35 * (1 - X ** 2), z], -1).reshape(-1, 3)
        c = lerp(srgb("#eee0de"), srgb("#c79f9e"), np.clip(smoothstep(.0, .75, T.reshape(-1, 1)) + .35 * np.abs(X.reshape(-1, 1)) ** 3, 0, 1))
        return V, grid_faces(4, 5), lerp(c, srgb("#6d2f33"), tone)
    # 上の歯: 頭に固定。見本どおり中央の 2 本が大きく、脇は暗く沈む
    for sg in (1, -1):
        x = 0.0
        for k, w in enumerate((4.6, 3.6, 3.6, 3.0)):
            V, F, c = tooth(*sorted((sg * x, sg * (x + w))), 1488.4 + (0, .30, .05, .45)[k], 1494.6, 1.5, .32, (0, .05, .20, .50)[k])
            hide = np.zeros_like(V); hide[:, 2] = 2.4                                    # すぼめた口では唇の裏に隠れる
            M.add(V * MM, F, color=c, keys={**{q: (V + hide) * MM for q in ("O", "U", "Pout")}, "Grin": (V - hide * .55) * MM}); x += w
        x = 0.0
        # 下の歯: 上の歯のすぐ裏に隠れていて、顎と一緒に下がると見える
        for k, w in enumerate((3.0, 3.2, 3.4, 3.2)):
            V, F, c = tooth(*sorted((sg * x, sg * (x + w))), 1489.4 - (0, .05, .1, .3)[k], 1485.0, 3.1 + .10 * k, .25, (.12, .17, .32, .58)[k])
            sink = np.zeros_like(V); sink[:, 2] = -1.2
            M.add(V * MM, F, color=c, keys=keys(V, np.ones(len(V)), {"A": sink, "Laugh": sink, "O": 2 * sink, "U": 2 * sink, "Grin": 1.6 * sink})); x += w
    # 舌: 先は下の歯の裏、奥へ向かって盛り上がり、暗くなる
    X, T = np.meshgrid(np.linspace(-1, 1, 13), np.linspace(0, 1, 9))
    hw = 9.6 * np.sqrt(np.clip(1 - (1 - np.minimum(T * 2.6, 1)) ** 2 * .75, 0, 1))
    V = np.stack([X * hw, y0 + 6.2 + 14 * T + 2.2 * X ** 2 * (1 - T),
                  1484.4 + 6.0 * np.sin(T * np.pi * .52) - 2.4 * np.abs(X) ** 2.4 - .7 * np.exp(-(X / .16) ** 2)], -1).reshape(-1, 3)
    t = np.clip(T + .30 * np.abs(X) ** 3, 0, 1).reshape(-1, 1)
    c = lerp(lerp(srgb("#d07c74"), srgb("#a8443f"), smoothstep(0, .55, t)), srgb("#5a1c1e"), smoothstep(.50, 1.0, t))
    up_ = np.zeros_like(V); up_[:, 2] = 1.0 + 1.6 * T.reshape(-1)
    flat = np.zeros_like(V); flat[:, 2] = -1.6 * T.reshape(-1)
    M.add(V * MM, grid_faces(9, 13), color=c, keys=keys(V, np.full(len(V), .80), {"A": up_, "Laugh": up_ * .8, "O": up_ * .4, "U": flat}))


# ---------------------------------------------------------------- textures
def texels(face, s):
    """顔の絵の 1 点ずつが、頭と首のどこに当たるか。(位置 mm, 首かどうか, 左右の角度)"""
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
    return P, ns, th


def head_radius(face, nu=240, nv=180):
    """頭の中心から見た、方向ごとの表面までの距離 (mm)。揺れた髪が顔に埋まらないように、ブラウザが使う表。行は真下から真上、列は左右 -180..180 度"""
    from scipy.interpolate import griddata
    P = face.sk.surf(*np.meshgrid(np.linspace(-180, 180, 361), np.linspace(-90, 90, 361))).reshape(-1, 3); d = P - HC; r = np.linalg.norm(d, axis=1); th, ph = face.sk.ang(d)
    T = np.concatenate([th - 360, th, th + 360]); k = np.abs(T) < 200; Q = np.stack([T, np.tile(ph, 3)], 1)[k]; r = np.tile(r, 3)[k]
    g = np.meshgrid((np.arange(nu) + .5) / nu * 360 - 180, (np.arange(nv) + .5) / nv * 180 - 90); a = griddata(Q, r, tuple(g), "linear")
    return np.where(np.isnan(a), griddata(Q, r, tuple(g), "nearest"), a)


def facing_up(P):
    """面の向きの上下成分。下を向いた面で -1"""
    N_ = np.cross(np.gradient(P, axis=1), np.gradient(P, axis=0)); N_ /= np.linalg.norm(N_, axis=-1, keepdims=True) + 1e-9
    return N_[..., 2] * np.where((N_ * (P - [0, 20, 1530])).sum(-1) < 0, -1, 1)


def paint_lift(face, out, size=1024):
    """影をおさえる絵。白い所ほど影が付きにくく、黒い所は光の向きどおりに影が付く。

    頬の面は光の境目がまだらになりやすく、斜めの影が乗ると凹んで見える。顔の前面を白くし、
    耳の側とあごの裏へ向かって黒くすることで、影の境目が輪郭に沿ったなめらかな線になる。
    """
    P, ns, th = texels(face, size); x, y, z = P[..., 0], P[..., 1], P[..., 2]
    jaw = 1447 + (y + 66) * .72                                                      # あごの線の高さ
    m = smoothstep(88, 88 - 34 * FP.lift_w, np.abs(th)) * smoothstep(1650, 1612, z)
    m = m * (1 - smoothstep(-.30, -.78, facing_up(P)) * smoothstep(16, 6, z - jaw)) * ~ns
    from scipy.ndimage import gaussian_filter
    m = gaussian_filter(m, size * .006, mode="nearest"); m[ns] = 0
    Image.fromarray((np.clip(m[::-1], 0, 1) * 255 + .5).astype(np.uint8)).save(out)


def paint_face(face, out, size=2048):
    """顔と首のテクスチャ。各テクセルの 3D 位置に対して描く"""
    s = size; P, ns, th = texels(face, s)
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
    c.mix("#e08f86", .42 * FP.eye_tint * blob(ax, z, 45, 1534.0 + FP.eye_z, 17, 4.2) * front)                # 下まぶたの赤み
    c.mix("#d9877d", .34 * FP.eye_tint * blob(ax, z, 40, 1554.0 + FP.eye_z, 19, 4.0) * front)                # 二重の幅の赤み
    # 頬の斜線（原画の細い 2 本）
    for sd in (1, -1):
        for x0, z0 in ((41.0, 1514.0), (45.4, 1514.6)):
            c.mix("#dc9186", .50 * ba * stroke(x * sd, z, [(x0 - 1.5, z0 - 2.4), (x0, z0), (x0 + 1.3, z0 + 2.6)], [.05, .30, .05], .35) * front)
    # 鼻: 本人の右側に落ちる影、中央の線、鼻孔、鼻先の光
    ns_, nl = FP.nose_shadow, FP.nose_line
    c.mix("#e2a898", .62 * ns_ * smoothstep(1.0, -.8, np.hypot((x + 2.0) / 8.6, (z - 1515.5) / 9.6) * 3 - 2.2) * smoothstep(-.7, -2.1, x) * front)
    c.mix("#e8b9a9", .30 * ns_ * blob(x, z, 3.0, 1509.0, 3.4, 3.0) * front)
    c.mix("#e8b5a5", .30 * ns_ * blob(ax, z, 13.5, 1553, 6.5, 9) * front)
    c.mix("#ffffff", .90 * blob(x, z, 3.0, 1519.2, 3.3, 3.5, 2.4) * front)
    c.mix("#ffffff", .22 * blob(x, z, 2.0, 1532, 2.2, 11) * front)
    c.mix("#8a4038", .85 * nl * stroke(x, z, [(-1.5, 1516.2), (-1.4, 1512.0), (-1.1, 1507.8)], [.20, 1.0, .35], .36) * front)
    for sd in (1, -1):
        c.mix("#8a4038", .55 * nl * FP.nostril * stroke(x * sd, z, [(2.9, 1510.0), (4.0, 1510.7), (5.8, 1509.5)], [.5, 1.25, .15], .36) * front)
    # 鼻の下のやわらかい影。鼻先の裏を向いた面だけに置き、穴を描かなくても鼻の高さが分かるようにする
    under = smoothstep(.05, -.45, facing_up(P)) * smoothstep(1514.0, 1509.5, z) * smoothstep(1503.0, 1507.0, z) * smoothstep(6.8, 2.2, ax) * front
    c.mix("#e39d92", .62 * FP.nose_under * under)
    # 鼻の穴（ふだんは描かない）: 下を向いた面に描くので、正面では細く、見上げると開いて見える
    for sd in (1, -1):
        q = face.sk.on_face(np.array([[4.1 * sd, 1509.4]]), 0.0)[0]
        n_ = unit(face.sk.on_face(np.array([[4.1 * sd, 1509.4]]), 1.0)[0] - q)
        e1 = unit(np.array([.96 * sd, .30, 0]) - n_ * (np.array([.96 * sd, .30, 0]) @ n_)); e2 = np.cross(n_, e1)
        D = P - q
        r_ = np.sqrt((D @ e1 / 2.15) ** 2 + (D @ e2 / 1.35) ** 2)
        c.mix("#c98a7d", .55 * FP.nostril * smoothstep(1.55, .85, r_) * front)
        c.mix("#7c332e", .85 * FP.nostril * smoothstep(1.02, .72, r_) * front)
        c.mix("#e0a393", .42 * FP.nose_shadow * stroke(x * sd, z, [(8.3, 1514.5), (9.3, 1511.6), (8.5, 1508.6), (6.4, 1507.4)], [.2, 1.1, .9, .2], .8) * front)
    # 口唇（mouth_w, mouth_z に追従）
    mx, mz = x / FP.mouth_w, z - FP.mouth_z
    amx = np.abs(mx)
    lip_u = 1488.6 + (np.interp(amx, [0, 3.6, 5.4, 9, 12.0], [1493.7, 1493.9, 1492.8, 1489.3, 1487.0]) - 1488.6) * FP.lip_up
    lip_l = 1487.4 + (np.interp(amx, [0, 4, 7, 9.5, 12.0], [1481.2, 1481.6, 1483.2, 1485.2, 1486.8]) - 1487.4) * FP.lip_lo
    inside = smoothstep(.8, -1.2, mz - lip_u) * smoothstep(-1.6, 2.6, mz - lip_l) * smoothstep(12.5, 5.5, amx) ** .7 * front
    upper = smoothstep(1487.0, 1489.2, mz)
    c.mix(FP.lip_color, .92 * FP.lip_a * inside * upper)
    c.mix(lerp(srgb(FP.lip_color), srgb("#ffc0b4"), .16), .88 * FP.lip_a * inside * (1 - upper))
    c.mix("#e4696a", .80 * FP.lip_a * smoothstep(1484.4, 1487.4, mz) * smoothstep(9.5, 4.0, amx) * inside * (1 - upper))             # 合わせ目に近いほど赤い
    c.mix("#ffffff", .92 * blob(mx, mz, 4.6, 1485.4, 1.35, .80, 2.6) * front)
    c.mix("#ffffff", .45 * blob(mx, mz, -3.6, 1485.2, 1.0, .6) * front)
    c.mix("#d79c8b", .62 * blob(mx, mz, .4, 1478.6, 6.2, 2.2, 2.8) * front)
    c.mix("#eebcac", .30 * blob(mx, mz, 0, 1498.5, 2.0, 3.6) * front)
    # 前髪が額に落とす影
    fringe = 1586 + 3 * np.sin(x * .22) - .010 * (x + 8) ** 2
    scalp = np.maximum(smoothstep(-12, 12, z - fringe), smoothstep(60, 74, ax) * smoothstep(1478, 1520, z))
    scalp = np.maximum(scalp, smoothstep(10, 40, y) * smoothstep(1484, 1510, z))                     # 髪に隠れる頭皮は一様な影にする
    c.mix("#d9968a", .36 * FP.fringe * scalp)
    # 顎の裏: 下を向いた面は首と同じ影の色へつなぐ
    nz = facing_up(P)
    c.mix("#dba292", .50 * (~ns) * smoothstep(-.50, -.86, nz) * smoothstep(1500, 1480, z) * smoothstep(-74, -56, y))
    jl = z - (1475.4 + .47 * y)                                                 # 顎の線と首の付け根の間
    c.mix("#c98878", .80 * (~ns) * smoothstep(1.0, -6.5, jl) * smoothstep(40, 15, y) * smoothstep(-52, -40, y))
    # 首: 顎の落ち影
    neck = ns.astype(float)
    shade = 1404 + .016 * x ** 2 + .12 * x
    c.mix("#c98878", .80 * neck * smoothstep(-9, 9, z - shade) * smoothstep(40, 15, y))
    c.mix("#cf9384", .55 * neck * smoothstep(20, 60, y) * smoothstep(1395, 1420, z))
    c.mix("#e3ad9d", .55 * stroke(ax, z, [(6, 1358), (16, 1354), (40, 1352), (70, 1357)], [2.0, 3.0, 2.4, 1.0], 1.8) * smoothstep(10, -10, y))
    c.mix("#e3ad9d", .5 * blob(x, z, 0, 1356, 5.5, 6) * smoothstep(10, -10, y) * ns)
    c.a += noise(s, s, 2, 1)[..., None] * .0018
    return c.save(out)
