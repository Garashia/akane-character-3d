"""動き。各クリップは「位相 0..1 → Pose」の関数で、Blender のアクションと Web の両方に使う。"""
import numpy as np
from .core import *
from .rig import Pose, ANKLE, blend
from . import gait as G

FPS = 30
S, C, PI = np.sin, np.cos, np.pi
AN = ANKLE


def w01(t, a, b):
    """t が a→b で 0→1"""
    return float(smoothstep(a, b, t))


def key(t, ks):
    """[(時刻, 値...)] をなめらかに補間する"""
    ks = np.array(ks, float)
    out = []
    for k in range(1, ks.shape[1]):
        i = int(np.clip(np.searchsorted(ks[:, 0], t, "right") - 1, 0, len(ks) - 2))
        u = np.clip((t - ks[i, 0]) / max(ks[i + 1, 0] - ks[i, 0], 1e-9), 0, 1)
        out.append(lerp(ks[i, k], ks[i + 1, k], u * u * (3 - 2 * u)))
    return out[0] if len(out) == 1 else np.array(out)


def flow(t, ks):
    """[(時刻, 値...)] を、途中の点で止まらずに通り抜ける曲線でつなぐ（単調 3 次）。両端では止まる"""
    k = np.array(ks, float); x, y = k[:, 0], k[:, 1:]; h = np.diff(x)[:, None]; d = np.diff(y, axis=0) / h; m = np.zeros_like(y)
    a, b, wa, wb = d[:-1], d[1:], 2 * h[1:] + h[:-1], h[1:] + 2 * h[:-1]
    with np.errstate(divide="ignore", invalid="ignore"):
        m[1:-1] = np.where(a * b > 0, (wa + wb) / (wa / a + wb / b), 0)
    i = int(np.clip(np.searchsorted(x, t, "right") - 1, 0, len(x) - 2)); u = np.clip((t - x[i]) / h[i, 0], 0, 1); u2, u3 = u * u, u * u * u
    r = (2 * u3 - 3 * u2 + 1) * y[i] + (u3 - 2 * u2 + u) * h[i] * m[i] + (3 * u2 - 2 * u3) * y[i + 1] + (u3 - u2) * h[i] * m[i + 1]
    return float(r[0]) if len(r) == 1 else r


def relaxed(P, arms=True):
    """力を抜いた立ち姿の腕と指"""
    for s in "LR":
        if arms:
            P.rs("UpperArm", s, 1, 1.5, 0).rs("LowerArm", s, -12, 1.5, -10).rs("Hand", s, 0, 4, 0)
        P.curl(s, (9, 14, 10), thumb=8)
    return P


def feet(P, dz=0.0):
    for s, k in (("L", 1), ("R", -1)):
        P.leg(s, AN * [k, 1, 1] + [0, 0, dz], (0, 0, 6), knee_out=4)
    return P


def tiptoe(P, side, pitch, x=None, yaw=6, **kw):
    """母指球を地面に着けたまま、かかとを pitch 度上げる"""
    k = 1 if side == "L" else -1
    y, z = G.BALL + G._r(pitch) @ (G.ANKLE - G.BALL)
    return P.leg(side, [k * (AN[0] if x is None else x), y, z], (pitch, 0, yaw), toe=-pitch, **kw)


def stand(P, e=1.0):
    """左足に体重をのせた立ち方。浮いた右側の腰が下がり、肩は逆に傾き、右ひざがゆるむ（コントラポスト）。e=0 で左右対称"""
    P.T = P.T + np.array([20 * e, 0, -2 * e])
    P.rot("Hips", 0, -3.2 * e, -4 * e).rot("Spine", 0, 3.4 * e, 2 * e).rot("Chest", 0, 1.6 * e, 2 * e).rot("Neck", 0, -.8 * e, 0).rot("Head", 0, -1.0 * e, 0)
    P.leg("L", AN + [-4 * e, 0, 0], (0, 0, 6 + 2 * e), knee_out=4)
    return P.leg("R", [-AN[0] - 30 * e, AN[1] - 44 * e, AN[2]], (0, 0, 6 + 14 * e), knee_out=4 + 10 * e)


def idle(P, t):
    """立って待つ。呼吸は 4 秒に 1 回（毎分 15 回）。体重は左足、右足は軽く外へ開いて休ませる"""
    w = S(2 * PI * t); b = S(2 * PI * t - 1.2)
    P.T = np.array([6 * w, 0, -5.5 + 1.2 * b])
    P.rot("Hips", 0, .7 * w, 1.0 * w).rot("Spine", -1 + .5 * b, -.6 * w, -.5 * w).rot("Chest", -.9 * b, -.5 * w, 0)
    P.rot("Neck", 2, 0, 0).rot("Head", -1 + .6 * b, .6 * w, 1.2 * S(2 * PI * t - .8))
    relaxed(P)
    for s, k in (("L", 1), ("R", -1)):
        P.rs("Shoulder", s, 0, -.9 * b, 0).rs("UpperArm", s, 1.2 * S(2 * PI * t + k * .6) + (2 if k > 0 else -3), -.4 * b, 0).rs("LowerArm", s, 0 if k > 0 else -5, 0, 0)
    return stand(P)


def shift(P, t):
    """待っているあいだの、立ち直し。体重を右足へ移して腰をひねり、肩を回してから元へ戻る"""
    e = key(t, [(0, 0), (.24, 1), (.66, 1), (1, 0)]); r = key(t, [(0, 0), (.20, 0), (.40, 1), (.58, 0), (1, 0)]); u = key(t, [(0, 0), (.30, 0), (.46, 1), (.70, 1), (.90, 0), (1, 0)])
    P.T = np.array([-34 * e, 0, -5.5 - 6 * S(PI * e)])
    P.rot("Hips", 0, 5.4 * e, 6 * e).rot("Spine", -3 * r, -5 * e, 2 * u).rot("Chest", -4 * r, -2 * e, 5 * u).rot("Neck", 2, 0, 0).rot("Head", -1 + 2 * r, 2 * e, 3 * u)
    relaxed(P)
    for s, k in (("L", 1), ("R", -1)):
        P.rs("Shoulder", s, -5 * r, -7 * r, 0).rs("UpperArm", s, 6 * r, -5 * r, 0).rs("LowerArm", s, -10 * r, 0, 0)
    stand(P, 1 - e)
    P.leg("L", AN + [22 * e, -34 * e, 0], (0, 0, 8 + 10 * e), knee_out=4 + 8 * e)
    return P.leg("R", [-AN[0] - 30, AN[1] - 44, AN[2]], (0, 0, 20), knee_out=14 - 6 * e)


def gait(P, t, g, foot_x, tilt, lean, sway, drop, turn, chest, arm, elbow, run=False, fist=(34, 44, 28), nod=.80):
    """歩き・走り共通。足は gait.foot の軌道に固定し、骨盤と胸と腕をのせる。t=0 が左足の着地"""
    c, s1 = C(2 * PI * t), S(2 * PI * t)
    m, A, f = g["bob"]
    P.T = np.array([sway * S(2 * PI * (t - .05)), 0, m - A * C(4 * PI * (t - f))])                    # 体重を支える側へ寄る
    up = -drop * S(2 * PI * (t + .10))                                                               # 浮いた足の側が下がる
    P.rot("Hips", tilt, up, -turn * c)
    P.rot("Spine", (lean - tilt) * .6, -up * .7, (turn + chest) * .5 * c).rot("Chest", (lean - tilt) * .4, -up * .3, (turn + chest) * .5 * c)
    P.rot("Neck", -lean * nod * .44, 0, -chest * .5 * c).rot("Head", -lean * nod * .56 + 1.0 * C(4 * PI * (t - f - .06)), 0, -chest * .5 * c)
    for s, k in (("L", 1), ("R", -1)):
        sw = k * C(2 * PI * (t - .02))                                                                # 右足が前のとき左腕が前
        P.rs("UpperArm", s, arm[0] + arm[1] * sw, 3 if not run else -2, 0)
        P.rs("LowerArm", s, -elbow[0] + elbow[1] * k * C(2 * PI * (t - .06)), 3 if not run else 20, 0)
        P.twist(s, 0 if not run else 45).curl(s, (9, 14, 10) if not run else fist, thumb=8 if not run else 18)
        (y, z), p, toe = G.foot(t + (0 if k > 0 else .5), g)
        P.leg(s, [k * foot_x, y, z], (p, 0, 5 if not run else 3), toe=toe)
    return P


def walk(P, t):
    return gait(P, t, G.WALK, 66, 4, 2.5, 13, 5.0, 8, 4, (3, 14), (20, 7))


def run(P, t):
    """軽い走り。肩は前後に合わせて約 70 度振り、ひじは前で曲がり、後ろで開く"""
    return gait(P, t, G.RUN, 52, 7, 13, 6, 4.0, 9, 13, (8, 35), (93, 17), run=True)


def dash(P, t):
    """全力疾走。骨盤を前へ倒して、体の前で脚を使う。肩の振り幅は約 110 度、ひじは前で約 105 度・後ろで約 50 度"""
    return gait(P, t, G.DASH, 46, 12, 16, 4, 4.0, 12, 19, (-5, 50), (78, 27), run=True, fist=(12, 20, 14), nod=.92)


def jump(P, t):
    """しゃがむ → 伸び上がる → 離れる（0.30 秒 = 位相 .5）→ 上昇の姿勢

    地面を押している 0.13 秒で腰を 186mm 加速し、離れる瞬間の速さを跳ぶ速さ（毎秒 2.9m）と同じにする。ここがずれると、押し出されたように見える。
    腕は先に後ろへ引き、足が離れたあとまで振り上げ続ける（反動の動きは体の中心から手先へ順に伝わる）。
    """
    T0 = .277; c = key(t, [(0, 0), (T0, 1), (1, 1)]); u = np.clip((t - T0) / (.5 - T0), 0, 1); h = u ** 1.5
    d = key(t, [(0, 0), (.24, 1), (.60, 0), (1, 0)]); a = key(t, [(0, 0), (.48, 0), (.90, 1), (1, 1)])
    back = key(t, [(0, 0), (.26, 1), (.62, 0), (1, 0)]); up = key(t, [(0, 0), (.24, 0), (.94, 1), (1, 1)])
    P.T = np.array([0, 20 * d - 6 * h, lerp(-132 * c, 54, u * u) - 4 * (1 - u * u)])
    P.rot("Hips", 20 * d - 4 * up).rot("Spine", 8 * d - 7 * up).rot("Chest", 4 * d - 7 * up).rot("Head", -22 * d + 6 * up)
    for s, k in (("L", 1), ("R", -1)):
        P.rs("Shoulder", s, 0, -8 * up, 0).rs("UpperArm", s, 40 * back - (112 if k > 0 else 74) * up, 1 - 14 * back - 26 * up, 0).rs("LowerArm", s, -20 - 24 * up, 8, 0).curl(s, 16 - 8 * up, spread=5 * up, thumb=10)
        y, z = G.BALL + G._r(46 * h) @ (G.ANKLE - G.BALL)
        tuck = np.array([k * 82, AN[1] + (-60 if k > 0 else 90), AN[2] + (175 if k > 0 else 78)])        # 空中: 片ひざを軽く引き上げる
        P.leg(s, lerp(np.array([k * AN[0], y, z]), tuck, a), (lerp(46 * h, 26 if k > 0 else 44, a), 0, 5), toe=-34 * h * (1 - a))
    return P


def jump_deep(P, t):
    """反動を深くつけた跳躍（押したままのジャンプ）。0〜.66 秒が地面にいる時間（位相 .6875 で離れる）

    垂直跳びの反動は、しゃがみ始めから離れるまで約 0.66 秒、そのうち伸び上がりが 0.2〜0.3 秒。腰を 300mm 下げ、0.21 秒で
    354mm 押し上げて、毎秒 3.4m で離れる（v = 2 × 0.354 / 0.21）。腕は後ろへ大きく引き、伸び上がりに合わせて前から上へ振り抜く。
    """
    T0, TO = .469, .6875; c = key(t, [(0, 0), (T0, 1), (1, 1)]); u = np.clip((t - T0) / (TO - T0), 0, 1); h = u ** 1.5
    d = key(t, [(0, 0), (T0 - .02, 1), (.76, 0), (1, 0)]); a = key(t, [(0, 0), (.675, 0), (.93, 1), (1, 1)])
    back = key(t, [(0, 0), (.42, 1), (.72, 0), (1, 0)]); up = key(t, [(0, 0), (.42, 0), (.95, 1), (1, 1)])
    P.T = np.array([0, 44 * d - 6 * h, lerp(-300 * c, 54, u * u) - 4 * (1 - u * u)])
    P.rot("Hips", 25 * d - 4 * up).rot("Spine", 9 * d - 8 * up).rot("Chest", 3 * d - 8 * up).rot("Head", -27 * d + 8 * up)
    for s, k in (("L", 1), ("R", -1)):
        P.rs("Shoulder", s, 6 * back, -9 * up, 0).rs("UpperArm", s, 34 * back - (128 if k > 0 else 104) * up, 1 - 6 * back - 24 * up, 0).rs("LowerArm", s, -16 - 26 * up, 8, 0).curl(s, 20 - 12 * up, spread=6 * up, thumb=10)
        heel = lerp(13 * c, 46, h)                                                   # 深く沈むと、かかとが少し浮く（足首の背屈の限界 37° に収める）
        y, z = G.BALL + G._r(heel) @ (G.ANKLE - G.BALL)
        tuck = np.array([k * 82, AN[1] + (-60 if k > 0 else 90), AN[2] + (175 if k > 0 else 78)])
        P.leg(s, lerp(np.array([k * AN[0], y, z]), tuck, a), (lerp(heel, 26 if k > 0 else 44, a), 0, 5 + 3 * d), toe=-lerp(11 * c, 34, h) * (1 - a))
    return P


def fall(P, t):
    w = S(2 * PI * t)
    P.T = np.array([0, 0, -6])
    P.rot("Hips", 6).rot("Spine", 5 + w).rot("Chest", 2).rot("Head", 8)
    for s, k in (("L", 1), ("R", -1)):
        P.rs("UpperArm", s, -16 + 3 * w * k, -50 + 4 * w, 0).rs("LowerArm", s, -30, -8, 0).curl(s, (4, 8, 8), spread=5, thumb=0)
        P.leg(s, [k * 84, AN[1] + (-60 if k > 0 else 70) + 6 * w * k, AN[2] + (90 if k > 0 else 40)], (26 if k > 0 else 40, 0, 4))
    return P


def land(P, t):
    """つま先から着き、沈み込んで受け止め、立ち上がる。落ちてきた勢いで沈む分は、画面側（motion.js）が速さに合わせて足す"""
    d = key(t, [(0, .10), (.34, 1), (1, 0)]); h = 18 * (1 - w01(t, 0, .12)); m = key(t, [(0, .2), (.40, 1), (1, 0)])
    P.T = np.array([0, 20 * d, -88 * d - 3])
    P.rot("Hips", 22 * d).rot("Spine", 10 * m).rot("Chest", 5 * m).rot("Neck", 3 * m).rot("Head", -22 * d - 1)
    for s in "LR":
        P.rs("UpperArm", s, 1 + 12 * m, 1.5 - 24 * m, 0).rs("LowerArm", s, -12 - 32 * m, 1.5, -10 * (1 - m)).curl(s, (9, 14, 10), thumb=8)
        tiptoe(P, s, h, knee_out=4)
    return P


def base(P, z=-4.0):
    P.T = np.array([0, 0, z])
    return P


def wave(P, t):
    """ひじを支点に前腕を振る。1 秒に 2 往復、手首は少し遅れて付いてくる"""
    e = key(t, [(0, 0), (.20, 1), (.80, 1), (1, 0)]); on = w01(t, .17, .26) * (1 - w01(t, .74, .83))
    q = 2 * PI * (t - .2) * 2.8 * 2; w, lag = S(q) * on, S(q - .7) * on
    base(P, -5.5).rot("Hips", 0, -1.5 * e, 0).rot("Spine", 0, 2 * e, 0).rot("Chest", -2 * e, 2 * e, 0).rot("Head", 0, 7 * e, -3 * e)
    relaxed(stand(P))
    P.reach("R", (250 + 48 * w, -128, 1448 - 7 * w * w), (.6, .1, -1), palm=(-.15, -1, 0), fingers=(.10 + .34 * lag, -.05, 1), e=e)
    return P.uncurl("R", e).curl("R", (4 * e, 5 * e, 4 * e), spread=7 * e)


def cheer(P, t):
    b = abs(S(2 * PI * t * 2.0)) * w01(t, .28, .36) * (1 - w01(t, .76, .84))
    d = .35 * key(t, [(0, 0), (.15, 1), (.31, 0), (1, 0)]); up = key(t, [(0, 0), (.11, 0), (.36, 1), (.80, 1), (1, 0)])
    P.T = np.array([0, 0, -4 - 120 * d + 26 * b])
    P.rot("Hips", 12 * d - 2 * up).rot("Spine", 8 * d - 5 * up).rot("Chest", -6 * up).rot("Head", -8 * d - 6 * up)
    relaxed(P)
    for s in "LR":
        P.reach(s, (215, -40, 1690 + 18 * b), (1, .1, -.3), palm=(-.35, -1, 0), fingers=(.18, 0, 1), e=up)
        P.uncurl(s, up).curl(s, (3, 4, 3), spread=8 * up)
        tiptoe(P, s, 20 * b, knee_out=6)
    return P


def bow(P, t):
    """敬礼: 上体 30 度。1.2 秒で倒し、1.6 秒止め、1.5 秒で起こす。首は背中とまっすぐ"""
    return bend(P, key(t, [(0, 0), (1.22 / 4.3, 1), (2.83 / 4.3, 1), (1, 0)]), key(t, [(0, 0), (.20, 1), (.80, 1), (1, 0)]))


def bend(P, e, h):
    """上体を倒す割合 e と、手を前で重ねる割合 h"""
    P.T = np.array([0, 34 * e, -4 - 4 * e])
    P.rot("Hips", 21 * e).rot("Spine", 6 * e).rot("Chest", 3 * e)
    relaxed(P)
    for s in "LR":
        a, b = HANDS["Bow"][s]; q = lerp(np.array(a), np.array(b), e)
        P.reach(s, q[:3], (1, q[3], 0), palm=(0, 1, 0), fingers=(-q[4], -.05, -1), e=h)
    return feet(P)


def think(P, t):
    """右手をあごに添え、左手で右ひじを支える"""
    e = key(t, [(0, 0), (.18, 1), (.84, 1), (1, 0)])
    n = S(2 * PI * t * 2) * e
    base(P).rot("Hips", 0, 2 * e, 0).rot("Spine", 2 * e, -2 * e, 4 * e).rot("Chest", 2 * e, -1 * e, 3 * e).rot("Neck", 2 * e).rot("Head", 4 * e + n, -7 * e, 6 * e)
    relaxed(P)
    q, l = HANDS["Think"]["R"], HANDS["Think"]["L"]
    P.reach("R", np.array(q[:3]) + [0, 0, 1.5 * n], (q[3], q[4], -1), palm=(-.3, 1, .2), fingers=(-q[5], q[6], 1), e=e)
    P.uncurl("R", e).curl("R", (30 * e, 40 * e, 24 * e), fingers=("Middle", "Ring", "Little"), thumb=6).curl("R", (12 * e, 26 * e, 12 * e), fingers=("Index",))
    P.reach("L", l[:3], (1, l[3], -.4), palm=(0, .5, 1), fingers=(-1, l[4], .1), e=e)
    return feet(P)


def stretch(P, t):
    e = key(t, [(0, 0), (.30, 1), (.72, 1), (1, 0)])
    w = S(2 * PI * t) * e
    P.T = np.array([0, 0, -4 + 14 * e])
    P.rot("Hips", -2 * e).rot("Spine", -7 * e, 2 * w).rot("Chest", -9 * e, 3 * w).rot("Neck", -4 * e).rot("Head", -8 * e, 2 * w)
    relaxed(P)
    for s in "LR":
        P.reach(s, (62, -20, 1775), (1, -.3, 0), palm=(-1, -.5, 0), fingers=(-.15, 0, 1), e=e)
        tiptoe(P, s, 14 * e, knee_out=4)
    return P


def sit(P, t):
    """草の上に座り、すねの前で手を重ねる。骨盤は後ろへ倒れ、背中が丸くなる"""
    w = S(2 * PI * t)
    P.T = np.array([0, 150, SIT_Z + 1.5 * w])
    P.rot("Hips", -14).rot("Spine", 24 + .8 * w).rot("Chest", 16 + .6 * w).rot("Neck", 0).rot("Head", -20, 2 * w, 5 * S(2 * PI * t - 1))
    for s, k in (("L", 1), ("R", -1)):
        P.leg(s, [k * 70, -378 + (0 if k > 0 else 26), AN[2]], (0, 0, 6), pole=(.10, -.35, 1))
        q = HANDS["Sit"][s]
        P.reach(s, np.array(q[:3]) + [0, 0, 1.5 * w], (1, q[3], q[4]), palm=(0, 1, -.35), fingers=(-1, q[5], q[6])).curl(s, (18, 24, 14), thumb=10)
    return P


def seiza(P, t):
    """正座。ひざをそろえて、かかとの上に座り、手を太ももに置く。スカートや浴衣のときの座り方"""
    w = S(2 * PI * t); B = P.B; h, z = B["UpperLeg_L"][0][2], 180.0
    P.T = np.array([0, 50, z - h + 1.2 * w])
    P.rot("Hips", 6).rot("Spine", -2 + .5 * w).rot("Chest", -3 - .7 * w).rot("Neck", 2).rot("Head", -2 + .5 * w, 1.5 * w, 4 * S(2 * PI * t - 1))
    for s, k in (("L", 1), ("R", -1)):
        P.leg(s, [k * 52, 138, 40], (174, 0, -8), pole=(.10, -1, .35))
        P.reach(s, (100, -106, 290 + 1.2 * w), (1, .6, .2), palm=(-.10, .45, -1), fingers=(-.34, -1, -.50)).curl(s, (10, 14, 10), spread=-2, thumb=6)
    return P


SIT_Z = -806.0
# 手首の位置 (mm) と、ひじ・指先の向き。体や反対の手に触れる手前で止まるよう tools/fit_hands.py が決めた
HANDS = {
    "Bow": {"L": ([116.2, -163.5, 962.6, .38, 1.08], [63.9, -167.9, 926.7, .34, 1.16]), "R": ([69.1, -150.9, 999.2, .40, .60], [85.7, -110.7, 898.3, .61, .24])},
    "Think": {"L": [38.6, -190.0, 1165.1, 0, -.37], "R": [32.6, -166.0, 1321.8, .59, -1.5, .81, .21]},
    "Sit": {"L": [115.5, -249.5, 346.8, -.31, -.12, -.07, .23], "R": [114.7, -261.6, 327.1, .16, -.06, -.45, .05]},
}


def sit_down(P, t):
    """立つ → 片足を前へ出してしゃがみ、右手を床につく → 腰を下ろす → 反対の足を寄せる。逆に再生すると立ち上がる動きになる

    まっすぐ下へ動かすと「見えない椅子」に座って見えるので、体重を足から手へ移しながら、腰を弧をえがいて下ろす。
    """
    y, z = flow(t, [(0, 0, -4), (.30, 34, -170), (.56, 104, -520), (.86, 156, SIT_Z), (1, 150, SIT_Z)])
    P.T = np.array([0, y, z])
    hip, sp, ch, hd = flow(t, [(0, 0, 0, 0, 0), (.34, 30, 18, 8, -26), (.56, 9, 30, 16, -24), (.82, -13, 24, 16, -20), (1, -14, 24, 16, -20)])
    tw = key(t, [(0, 0), (.36, 0), (.58, 1), (.74, 1), (.94, 0), (1, 0)])
    P.rot("Hips", hip).rot("Spine", sp, 0, -7 * tw).rot("Chest", ch, 0, -9 * tw).rot("Head", hd, 0, 10 * tw)
    for s, k, a, b in (("L", 1, .04, .30), ("R", -1, .46, .74)):                          # 左足を先に出し、右足はあとから寄せる
        e = key(t, [(0, 0), (a, 0), (b, 1), (1, 1)]); up = 46 * S(PI * e); heel = 0 if k > 0 else 30 * key(t, [(0, 0), (.14, 0), (.44, 1), (.70, 0), (1, 0)])
        A = lerp(np.array([k * AN[0], AN[1], AN[2]]), np.array([k * 70, -378 + (0 if k > 0 else 26), AN[2]]), e)
        d = G.BALL + G._r(heel) @ (G.ANKLE - G.BALL) - G.ANKLE; A = A + [0, d[0], d[1] + up]
        P.leg(s, A, (heel + 10 * S(PI * e), 0, 6), pole=lerp(np.array([.12, -1, .25]), np.array([.10, -.35, 1]), key(t, [(0, 0), (.45, 0), (.85, 1), (1, 1)])))
        q = HANDS["Sit"][s]; r = key(t, [(0, 0), (.24, 1), (.70, 1), (.92, 0), (1, 0)]); f = key(t, [(0, 0), (.64 if k > 0 else .72, 0), (1, 1)])
        P.rs("UpperArm", s, (-34 if k > 0 else 10) * r + 1, 1.5 - (20 if k > 0 else 38) * r, 0).rs("LowerArm", s, -12 - 14 * r, 1.5, 0).curl(s, 12, thumb=8)
        if k < 0:
            P.reach(s, (300, 250, 80), (1, .1, .9), palm=(.1, .2, -1), fingers=(.55, .8, -.12), e=key(t, [(0, 0), (.26, 0), (.55, 1), (.70, 1), (.94, 0), (1, 0)]))
        P.reach(s, np.array(q[:3]) + np.array([0, -60, 110]) * (1 - f), (1, q[3], q[4]), palm=(0, 1, -.35), fingers=(-1, q[5], q[6]), e=f)      # ひざの上を越えてから手を下ろす
    return P


def seiza_down(P, t):
    """立つ → 足を片方ずつ引く → 両ひざをつく（ひざ立ち）→ 足の甲を寝かせて、かかとに腰を下ろす

    ももを立てたまま下りるので、短いスカートでもひざが裾から出ない。
    """
    B = P.B; h = B["UpperLeg_L"][0][2]; low = 180.0 - h
    y, z = flow(t, [(0, 0, -4), (.26, -46, -40), (.46, -105, -190), (.68, -178, 470 - h), (.82, -84, 372 - h), (1, 50, low)]); P.T = np.array([0, y, z])
    hip, sp, ch, hd = flow(t, [(0, 0, 0, 0, 0), (.42, 9, 9, 4, -12), (.66, 2, 3, 0, -4), (.84, 9, 2, 0, -8), (1, 6, -2, -3, -2)])
    P.rot("Hips", hip).rot("Spine", sp).rot("Chest", ch).rot("Head", hd)
    t82 = G.BALL + G._r(82) @ (G.ANKLE - G.BALL)
    for s, k, a, b in (("L", 1, .02, .27), ("R", -1, .22, .47)):
        e = key(t, [(0, 0), (a, 0), (b, 1), (1, 1)]); m = key(t, [(0, 0), (.70, 0), (.98, 1), (1, 1)]); pitch = 82 * e
        d = G.BALL + G._r(pitch) @ (G.ANKLE - G.BALL)
        A = np.array([k * lerp(AN[0], 52, e), d[0] + (132 - t82[0]) * e, d[1] + 38 * S(PI * e)])
        P.leg(s, lerp(A, np.array([k * 52, 138, 40]), m), (lerp(pitch, 174, m), 0, lerp(5, -8, e)), toe=-min(pitch, 60) * .7 * (1 - m), pole=(.10, -1, lerp(.05, -.5, e) + .85 * m))
        r = key(t, [(0, 0), (.36, 1), (.74, 0), (1, 0)]); P.rs("UpperArm", s, 1 - 8 * r, 1.5 - 4 * r, 0).rs("LowerArm", s, -12 - 20 * r, 1.5, 0).curl(s, 12, thumb=8)
        u = 1 - key(t, [(0, 0), (.68, 0), (.96, 1), (1, 1)]); W = P.world(); o = W[f"UpperLeg_{s}"][1]; d = W[f"LowerLeg_{s}"][1] - o; d = np.array([0, d[1], d[2]]) / np.hypot(d[1], d[2]); n = np.array([0, d[2], -d[1]])     # ももに沿う向きと、ももの表の向き
        P.reach(s, np.array([100 + 112 * u, o[1], o[2]]) + (91 - 60 * u) * d + 171 * n, (1, .6, .2), palm=-1.09 * n + .10 * d + [-.10, 0, 0], fingers=1.115 * d + .055 * n + [-.34, 0, 0], e=key(t, [(0, 0), (.44, 0), (.78, 1), (1, 1)]))
    return P


ROLL = (80, -282, 1210, 50)                                                            # 胸の前で手を回す円の中心と半径（胸の骨から見た位置）
TUCK = ((80, -300, 1244), (2, -.4, -.8))                                          # 回転するとき、胸の前へ引き寄せた手と、ひじの向き


def dance(P, t):
    """8 拍 = 4 秒。左右へ踏み出して腕を振り上げる（1〜4）→ 手を回しながら、かかとで床を打つ（5・6）→ 1 回転して決める（7・8）

    拍の頭で沈み、腰 → 胸 → 腕の順に少しずつ遅らせて、体の中を動きが伝わるようにする。
    """
    b = t * 8; B = lambda ks, lag=0.0: seq((b - lag) % 8.0, ks); on = 1 - w01(b, 5.9, 6.2) * (1 - w01(b, 7.3, 7.8))
    dip = (.5 + .5 * C(2 * PI * b)) * on; side = [(0, 0), (.55, 1), (1.1, .9), (2, 0), (2.55, -1), (3.1, -.9), (4, 0), (4.5, .35), (5, -.2), (5.5, -.35), (6, 0), (7.1, 0), (7.5, .55), (8, 0)]
    sx, cx, hx = B(side)[0], B(side, .16)[0], B(side, .30)[0]; spin = B([(0, 0), (5.85, 0), (6.1, -26), (6.65, 190), (7.2, 372), (7.5, 360), (8, 360)])[0]; lead = B([(0, 0), (5.8, 0), (6.05, 12), (6.4, 34), (7.0, 16), (7.4, -8), (7.8, 0), (8, 0)])[0]
    P.T = np.array([-64 * sx, -4, -22 - 40 * dip - 22 * w01(b, 5.8, 6.1) * (1 - w01(b, 6.2, 6.5))])
    P.rot("Hips", 5 * dip, -9 * sx, spin + 12 * sx).rot("Spine", 3 * dip, 8 * cx, lead * .4 - 8 * cx).rot("Chest", -4 + 5 * (.5 + .5 * C(2 * PI * (b - .2))) * on, 5 * cx, lead * .6 - 16 * cx).rot("Neck", 2).rot("Head", 1 - 4 * dip, -7 * hx, 10 * cx + lead * .8)
    st = lambda a, c: S(PI * np.clip((b - a) / (c - a), 0, 1)); q = lambda *k: key(b, list(k)); r = np.radians(spin); sp = w01(b, 6.0, 6.25) * (1 - w01(b, 7.05, 7.3)); pit = 30 * sp
    for s, k in (("L", 1), ("R", -1)):
        o = q((0, 0), (.12, 0), (.6, 1), (1.4, 1), (1.95, 0), (8, 0)) if k < 0 else q((0, 0), (2.12, 0), (2.6, 1), (3.4, 1), (3.95, 0), (8, 0)); tap = q((0, 0), (4.1, 0), (4.5, 1), (4.95, 0), (8, 0)) if k > 0 else q((0, 0), (5.1, 0), (5.5, 1), (5.95, 0), (8, 0))
        up = 46 * ((st(.12, .6) + st(1.4, 1.95)) if k < 0 else (st(2.12, 2.6) + st(3.4, 3.95))) + 44 * (st(4.1, 4.5) + st(4.5, 4.95) if k > 0 else st(5.1, 5.5) + st(5.5, 5.95)); x, y = 92 + 150 * o, AN[1] - 10 * o - 250 * tap
        rest = (q((0, 0), (.6, 0), (1.0, 1), (1.4, 0), (8, 0)) if k > 0 else q((0, 0), (2.6, 0), (3.0, 1), (3.4, 0), (8, 0)))                                       # 反対の足は、かかとを上げて引き寄せる
        x = x * (1 - .30 * sp); X = np.array([k * x, y - 30 * sp]); X = np.array([X[0] * C(r) - (X[1] - AN[1]) * S(r), AN[1] + X[0] * S(r) + (X[1] - AN[1]) * C(r)]) if spin else X
        foot(P, s, k * X[0], X[1], up=up, pitch=pit + 24 * rest - 20 * tap, yaw=12 + 6 * o + k * spin, out=10)
    c, o0 = P.world()["Chest"]; put = lambda s, v, el, e=1.0: P.reach(s, (o0 + c @ (np.array(v, float) * [1 if s == "L" else -1, 1, 1] - [0, 4, 1130])) * [1 if s == "L" else -1, 1, 1], turned(c, 1 if s == "L" else -1, el), pron=30, e=e)
    ph = 2 * PI * (b - 4) * 1.0; roll = w01(b, 3.9, 4.3) * (1 - w01(b, 5.7, 6.0)); tuck = w01(b, 5.8, 6.1) * (1 - w01(b, 6.9, 7.3)); pose_ = w01(b, 7.0, 7.4) * (1 - w01(b, 7.6, 8.0))
    for s, k in (("L", 1), ("R", -1)):
        a = max(hx * -k, 0)                                                              # 踏み出した側の腕を、遅れて振り上げる
        v = lerp(np.array([236, -170, 1070 + 26 * dip]), np.array([330, -110, 1640.0]), a) + np.array([70, -60, 0]) * S(PI * a); v = lerp(v, np.array([ROLL[0], ROLL[1] + ROLL[3] * C(ph + PI * (k > 0)), ROLL[2] + ROLL[3] * S(ph + PI * (k > 0))]), roll); v = lerp(v, np.array(TUCK[0], float), tuck); v = lerp(v, np.array([230, -120, 1690.0]) if k < 0 else np.array([400, -120, 1240.0]), pose_)
        put(s, v, lerp(np.array([1, .25, -.6]), np.array(TUCK[1]), max(roll, tuck))); g = 1 - max(a, pose_); P.curl(s, (8 + 26 * g, 10 + 30 * g, 8 + 18 * g), spread=5 * (1 - g), thumb=4 + 12 * g)
    return P


# ---------------------------------------------------------------- 勢いのある動き
# 手と足の値は「体の外側が +」。前は -y。step(t) は、そのクリップの間に体ごと前（-）へ進む距離 mm。クリップの中では差し引いておき、ブラウザ側で同じだけ進める
FIST = (62, 78, 44)


def seq(t, ks):
    """key の速さ違い。[(時刻, 値...)] を、途中で止まらずに通り抜けて結び、配列で返す"""
    return np.atleast_1d(flow(t, ks))


def body(P, T, hips, spine, chest, head):
    P.T = np.array(T, float)
    return P.rot("Hips", *hips).rot("Spine", *spine).rot("Chest", *chest).rot("Head", *head)


def foot(P, s, x, y, up=0.0, pitch=0.0, yaw=6.0, out=6.0, pole=None):
    """足を置く。pitch > 0 は母指球を軸にかかとを上げ、< 0 はかかとを軸につま先を上げる"""
    k = 1 if s == "L" else -1; piv = G.BALL if pitch > 0 else G.HEEL; a = np.radians(yaw * k); d = piv + G._r(pitch) @ (G.ANKLE - piv) - G.ANKLE
    return P.leg(s, [k * x - d[0] * S(a), y + d[0] * C(a), AN[2] + d[1] + up], (pitch, 0, yaw), knee_out=out, toe=-min(max(pitch, 0), 60) * (1 if up < 20 else .4), pole=pole)


def limb(P, s, ankle, pole, point=30.0):
    """宙の足。足の甲はすねの先へ伸ばす"""
    P.ik(f"UpperLeg_{s}", f"LowerLeg_{s}", f"Foot_{s}", np.array(ankle, float) * [1 if s == "L" else -1, 1, 1], np.array(pole, float) * [1 if s == "L" else -1, 1, 1], (0, -1.0, 0))
    return P.rot(f"Foot_{s}", point).rot(f"Toe_{s}", 6)


def turned(c, m, v):
    """胸 c と一緒に回る向き。reach に渡せるよう、左側の値で返す"""
    return (c @ (np.array(v) * [m, 1, 1])) * [m, 1, 1]


# 構えの手の位置（胸の骨から見た位置、左 / 右）と、ひじの向き（外, 後ろ, 上）
GARM = {"L": ((94, -294, 1300), (1.1, -.2, -1)), "R": ((94, -194, 1262), (.8, 0, -1))}


def guard_arm(P, s, e=1.0):
    """こぶしを顔の前に置く構え。手もひじも、胸の向きに付いて回る"""
    c, o = P.world()["Chest"]; m = 1 if s == "L" else -1; (x, y, z), pole = GARM[s]; q = o + c @ (np.array([m * x, y, z]) - P.B["Chest"][0])
    return P.reach(s, q * [m, 1, 1], turned(c, m, pole), pron=20, e=e)


# 釣り合いを取るために振る腕（胸の骨から見た手の位置と、ひじの向き）
SWING = {"Kick": ((-300, 60, 60), (.3, .9, -.8)), "SpinKick": ((-300, 60, 60), (.3, .9, -.8)), "Palm": ((252, -60, -60), (.5, 1, -.5))}
GUARD = dict(T=(0, 26, -74), hips=(4, 0, -34), spine=(5, 0, -3), chest=(4, 0, -5), head=(-8, 2, 36))


def guard(P, t):
    """構え。左足を前に、かかとを軽く浮かせて、ひざで小さく弾む"""
    b = S(4 * PI * t); w = S(2 * PI * t); g = GUARD
    body(P, np.array(g["T"]) + [7 * w, 0, 8 * b], g["hips"], g["spine"], g["chest"], g["head"])
    foot(P, "L", 74, -140, pitch=5 + 2 * b, yaw=4); foot(P, "R", 104, 236, pitch=18 + 3 * b, yaw=34)
    for s in "LR":
        guard_arm(P, s).curl(s, FIST, thumb=26)
    return P


def onetwo_step(t):
    return -250 * key(t, [(0, 0), (.04, 0), (.46, 1), (1, 1)])


def onetwo(P, t):
    """左・右の 2 連打（0.72 秒）。腰 → 胸 → 肩 → こぶしの順に回り、伸びきった所から素早く引く"""
    d = onetwo_step(t); hy = seq(t, [(0, -34), (.07, -26), (.20, -48), (.31, -36), (.47, 36), (.60, 40), (1, -34)])[0]
    cy = seq(t, [(0, -8), (.10, -2), (.22, -30), (.33, -26), (.50, 32), (.62, 34), (1, -8)])[0]; y, z, f = seq(t, [(0, 26, -74, 4), (.20, -90, -92, 8), (.33, -110, -96, 9), (.50, -262, -118, 15), (.62, -258, -112, 14), (1, -224, -74, 4)])
    body(P, (6 * S(PI * t), y - d, z), (f, 0, hy), (f * .6, 0, cy * .45), (f * .3, 0, cy * .55), (-f * 1.4, 0, -(hy + cy) * .78))
    lu = key(t, [(0, 0), (.03, 0), (.19, 1), (1, 1)]); ru = key(t, [(0, 0), (.24, 0), (.44, 1), (1, 1)]); r2 = key(t, [(0, 0), (.62, 0), (.98, 1), (1, 1)])
    foot(P, "L", 74, -140 - 250 * lu - d, up=36 * S(PI * lu), pitch=5 * (1 - S(PI * lu)), yaw=4 + 10 * ru * (1 - r2))
    foot(P, "R", 104, 236 - 250 * ru - d, up=16 * S(PI * ru), pitch=18 + 34 * key(t, [(0, 0), (.36, 0), (.50, 1), (.66, 1), (1, 0)]), yaw=34 - 34 * ru * (1 - r2))
    for s in "LR":
        guard_arm(P, s).curl(s, FIST, thumb=26)
    W = P.world(); jab, cross = key(t, [(0, 0), (.06, 0), (.21, 1), (.24, 1), (.46, 0), (1, 0)]), key(t, [(0, 0), (.34, 0), (.50, 1), (.56, 1), (.78, 0), (1, 0)])
    for s, e, m in (("L", jab, 1), ("R", cross, -1)):
        o = W[f"UpperArm_{s}"][1]; q = o + np.array([-m * 72, -418, -16 + 10 * m]); P.reach(s, q * [m, 1, 1], (.8, 0, -.6), pron=62, e=e)
    return P


def kick_step(t):
    return -170 * key(t, [(0, 0), (.30, 1), (1, 1)])


def kick(P, t):
    """右の回し蹴り（0.92 秒）。軸足のかかとを返して腰を開き、ひざ → すねの順に伸ばす。当てたあとは振り抜いてから足を引く

    引きつけのひざ約 110 度・当てる瞬間のひざ約 20 度・股の外転約 45 度は、熟練者の実測（99±6 度・15±6〜43±7 度・50±7 度）に合わせた。
    """
    d = kick_step(t); yaw, rl, x, y, z, ln = seq(t, [(0, -34, 0, 0, 26, -74, 6), (.10, -44, 0, 10, 0, -96, 10), (.27, 0, 10, 56, -170, -36, 0), (.40, 36, 26, 66, -196, -4, -10), (.50, 50, 24, 62, -190, -10, -10), (.68, 16, 8, 40, -160, -50, 2), (.86, -26, 0, 6, -140, -92, 8), (1, -34, 0, 0, -144, -74, 4)])
    body(P, (x, y - d, z), (ln, rl, yaw), (4, -rl * .45, -yaw * .10), (2, -rl * .30, -yaw * .16 - 6), (-6, -rl * .12, -yaw * .62 + 8))
    lu = key(t, [(0, 0), (.02, 0), (.20, 1), (1, 1)]); foot(P, "L", 74 - 20 * S(PI * min(t / .86, 1)), -140 - 170 * lu - d, up=26 * S(PI * lu), pitch=5 + 17 * key(t, [(0, 0), (.16, 0), (.38, 1), (.60, 1), (.84, 0), (1, 0)]), yaw=4 + 76 * key(t, [(0, 0), (.08, 0), (.38, 1), (.60, 1), (.90, 0), (1, 0)]), out=0)
    air = key(t, [(0, 0), (.12, 0), (.20, 1), (.74, 1), (.86, 0), (1, 0)])
    if air < 1:
        foot(P, "R", 104, 236 - 170 * w01(t, .6, .9) - d, up=30 * S(PI * w01(t, .10, .2)) * (t < .5), pitch=18 + 34 * w01(t, .06, .16) * (t < .5) + 22 * (1 - w01(t, .76, .94)) * (t > .5), yaw=34)
        R0 = {k: P.R[k] for k in ("UpperLeg_R", "LowerLeg_R", "Foot_R", "Toe_R")}
    if air > 0:                                                                        # x は右が +。当てる瞬間に正面の遠くへ届く
        ax, ay, az, px, py, pz = seq(t, [(.10, 100, 210, 190, .1, -1, .2), (.18, 270, 230, 400, .8, -1, .5), (.28, 470, -150, 700, 1.1, -.9, .6), (.385, 20, -1036, 1006, .4, -.6, .9), (.47, -170, -930, 970, .4, -.3, .8), (.58, 60, -560, 560, 0, -1, .6), (.72, 140, -130, 300, .1, -1, .3), (.88, 104, 60, 120, .1, -1, .1)])
        limb(P, "R", (ax, ay - d, az), (px, py, pz), 34 - 20 * w01(t, .66, .84))
        if air < 1:
            for k, r in R0.items():
                P.R[k] = blend(r, P.R[k], air)
    b = key(t, [(0, 0), (.14, 0), (.36, 1), (.54, 1), (.84, 0), (1, 0)])
    for s in "LR":
        guard_arm(P, s).curl(s, FIST, thumb=26)
    c, o = P.world()["Chest"]; q = o + c @ np.array(SWING["Kick"][0], float); P.reach("R", q * [-1, 1, 1], turned(c, -1, SWING["Kick"][1]), pron=20, e=b)                # 右腕は脚と逆へ振って釣り合いを取る
    return P


def turn_yaw(t):
    """回り技の腰の向き。右回りに 1 回転"""
    return seq(t, [(0, -34), (.12, -14), (.34, -170), (.52, -292), (.66, -374), (.80, -402), (1, -394)])[0]


def about(P, s, r, ang, z, up):
    """腰を中心に、角度 ang（度。0 が正面、+ が左）の向きへ半径 r の所"""
    a = np.radians(ang); return np.array([S(a) * r, -C(a) * r, z])


def spin_legs(P, t, d, yaw, lift):
    """左足の母指球で回り、右足は床の近くを大きく回して後ろへ着く"""
    foot(P, "L", 74 - 44 * S(PI * t), -140 - 130 * key(t, [(0, 0), (.02, 0), (.18, 1), (1, 1)]) - d, up=22 * S(PI * w01(t, .02, .18)), pitch=5 + 22 * key(t, [(0, 0), (.14, 0), (.26, 1), (.66, 1), (.82, 0), (1, 0)]), yaw=seq(t, [(0, 4), (.14, 24), (.36, -150), (.54, -262), (.68, -340), (.82, -356), (1, -356)])[0], out=0)


def spinkick_step(t):
    return -130 * key(t, [(0, 0), (.22, 1), (1, 1)])


def spinkick(P, t):
    """後ろ回し蹴り（1.05 秒）。先に頭と肩が回り、腰、脚の順に追いかける。左足の母指球を軸に 1 回転する"""
    d = spinkick_step(t); yaw = turn_yaw(t); rl, x, y, z, ln = seq(t, [(0, 0, 0, 26, -74, 5), (.14, 0, 14, -20, -112, 12), (.36, 14, 30, -120, -40, 4), (.52, 40, 26, -150, -6, -6), (.62, 34, 30, -150, -20, -4), (.78, 4, 14, -110, -96, 10), (1, 0, 0, -104, -74, 4)])
    lead = seq(t, [(0, -8), (.10, 14), (.24, -40), (.44, -34), (.60, 6), (.80, 8), (1, -8)])[0]
    body(P, (x, y - d, z), (ln, rl, yaw), (4, -rl * .5, lead * .45), (2, -rl * .35, lead * .55), (-6, -rl * .1, float(np.clip(((-yaw - lead + 180) % 360) - 180, -46, 46)) * .8))
    spin_legs(P, t, d, yaw, 0); o = P.world()["UpperLeg_R"][1]
    e = key(t, [(0, 0), (.16, 0), (.26, 1), (.70, 1), (.84, 0), (1, 0)])
    if e < 1:
        foot(P, "R", 104, 236 - 130 * w01(t, .5, .8) - d, pitch=18 + 30 * w01(t, .10, .24) * (t < .5) + 20 * (1 - w01(t, .74, .92)) * (t > .5), yaw=34); R0 = {k: P.R[k] for k in ("UpperLeg_R", "LowerLeg_R", "Foot_R", "Toe_R")}
    if e > 0:                                                                          # 脚は腰の右横に伸びるので、腰が -270 度を向くとき正面へ届く
        r, side, h, bend_ = seq(t, [(.16, 300, 40, 150, 1), (.28, 330, 30, 330, 1), (.40, 560, -10, 760, .6), (.50, 770, -6, 985, .2), (.60, 760, 8, 960, .2), (.70, 420, 24, 520, .8), (.84, 300, 60, 130, 1)])
        q = o + about(P, "R", r, yaw - 90 + side, 0, 0); q[2] = h; f = about(P, "R", 1, yaw, 0, 0); P.ik("UpperLeg_R", "LowerLeg_R", "Foot_R", q, f + [0, 0, .5], (0, -1.0, 0)); P.rot("Foot_R", 10 + 14 * bend_).rot("Toe_R", 4)
        if e < 1:
            for k, r_ in R0.items():
                P.R[k] = blend(r_, P.R[k], e)
    b = key(t, [(0, 0), (.16, 0), (.40, 1), (.64, 1), (.86, 0), (1, 0)])
    for s in "LR":
        guard_arm(P, s).curl(s, FIST, thumb=26)
    c, o = P.world()["Chest"]
    P.reach("R", (o + c @ np.array(SWING["SpinKick"][0], float)) * [-1, 1, 1], turned(c, -1, SWING["SpinKick"][1]), pron=20, e=b)
    return P


def spinhand(P, t):
    """裏拳（1.0 秒）。体を 1 回転させ、右の腕を遅れて振り出す。足は床の近くだけを回るので、スカートでも使える"""
    d = spinkick_step(t); yaw = turn_yaw(t); x, y, z, ln = seq(t, [(0, 0, 26, -74, 5), (.14, 12, -20, -126, 13), (.36, 20, -80, -86, 8), (.54, 16, -110, -78, 6), (.78, 10, -100, -112, 10), (1, 0, -104, -74, 4)])
    lead = seq(t, [(0, -8), (.10, 16), (.24, -38), (.42, -35), (.56, -14), (.80, 10), (1, -8)])[0]
    body(P, (x, y - d, z), (ln, 0, yaw), (5, 0, lead * .45), (3, 0, lead * .55), (-8, 0, float(np.clip(((-yaw - lead + 180) % 360) - 180, -46, 46)) * .8)); spin_legs(P, t, d, yaw, 0)
    a = seq(t, [(0, 180 - 24), (.16, 150), (.30, 60), (.48, -80), (.62, -170), (.80, -200), (1, -204)])[0]; r = seq(t, [(0, 258), (.22, 300), (.44, 330), (.62, 330), (.82, 262), (1, 258)])[0]     # 右足: 後ろ → 左横 → 前 → 右 → 後ろ
    ang = np.radians(a); lift = 44 * key(t, [(0, 0), (.14, 0), (.30, 1), (.60, 1), (.76, 0), (1, 0)]); c0 = np.array([0, -20 - 130 * w01(t, .1, .6) - d]) * 1.0
    fx, fy = c0 + r * np.array([S(ang) * -1 * -1, -C(ang)]); foot(P, "R", -fx, fy, up=lift, pitch=18 + 12 * S(PI * t), yaw=float(-(yaw + 34) + 34), out=4)
    for s in "LR":
        guard_arm(P, s).curl(s, FIST, thumb=26)
    e = key(t, [(0, 0), (.24, 0), (.48, 1), (.60, 1), (.82, 0), (1, 0)]); c, o = P.world()["Chest"]; q = P.world()["UpperArm_R"][1] + c @ np.array([-404, 60 - 90 * w01(t, .44, .56), 24.0]); P.reach("R", q * [-1, 1, 1], (.2, .9, -.7), pron=-10, e=e)
    return P


def palm_step(t):
    return -330 * key(t, [(0, 0), (.08, 0), (.42, 1), (1, 1)])


def palm(P, t):
    """掌底（0.74 秒）。沈みながら踏み込み、後ろ足から腰・肩・手のひらへ押し出す"""
    d = palm_step(t); yaw, cy, x, y, z, f = seq(t, [(0, -34, -8, 0, 26, -74, 6), (.16, -52, -22, 0, 34, -104, 10), (.40, 22, 16, 6, -330, -150, 17), (.54, 28, 24, 6, -346, -146, 13), (.70, 20, 16, 4, -330, -120, 9), (1, -34, -8, 0, -304, -74, 5)])
    body(P, (x, y - d, z), (f, 0, yaw), (f * .5, 0, cy * .45), (f * .2, 0, cy * .55), (-f * 1.3, 0, -(yaw + cy) * .78))
    lu = key(t, [(0, 0), (.06, 0), (.36, 1), (1, 1)]); ru = key(t, [(0, 0), (.50, 0), (.82, 1), (1, 1)]); foot(P, "L", 74, -140 - 330 * lu - d, up=52 * S(PI * lu), pitch=5 * (1 - lu) - 16 * S(PI * lu), yaw=4); foot(P, "R", 104, 236 - 330 * ru - d, up=18 * S(PI * ru), pitch=18 + 36 * key(t, [(0, 0), (.20, 0), (.42, 1), (.56, 1), (.9, 0), (1, 0)]), yaw=34)
    for s in "LR":
        guard_arm(P, s).curl(s, FIST, thumb=26)
    e = key(t, [(0, 0), (.24, 0), (.42, 1), (.58, 1), (.90, 0), (1, 0)]); pre = key(t, [(0, 0), (.18, 1), (.34, 0), (1, 0)]); c, o = P.world()["Chest"]
    P.reach("R", (o + c @ np.array([-196, -96, -130.0])) * [-1, 1, 1], (.05, 1, -.6), pron=20, flex=-50, e=pre)
    q = P.world()["UpperArm_R"][1] + np.array([84, -404, -34.0]); P.reach("R", q * [-1, 1, 1], (.9, .1, -.5), pron=58, flex=-62, e=e); P.uncurl("R", max(e, pre)).curl("R", (6 * e, 20 * e, 14 * e), spread=3 * e, thumb=12 * e)
    P.reach("L", o + c @ np.array(SWING["Palm"][0], float), turned(c, 1, SWING["Palm"][1]), pron=0, e=e)
    return P


def dodge_step(t):
    return 820 * key(t, [(0, 0), (.08, 0), (.74, 1), (1, 1)])


def dodge(P, t):
    """低く後ろへ跳びのく（0.58 秒）。前足で床を蹴り、後ろ足から着く"""
    d = dodge_step(t); y, z, f, r = seq(t, [(0, 26, -74, 4, 0), (.16, 4, -124, 13, 0), (.42, -40, -94, 19, 4), (.72, 64, -164, 22, 0), (.88, 40, -120, 12, 0), (1, 26, -74, 4, 0)])
    body(P, (0, y, z), (f, r, -34), (f * .5, 0, -3), (f * .2, 0, -5), (-f * 1.5, 2, 36))
    lu = key(t, [(0, 0), (.20, 0), (.80, 1), (1, 1)]); ru = key(t, [(0, 0), (.06, 0), (.66, 1), (1, 1)]); foot(P, "L", 74, -140 + 820 * lu - d, up=84 * S(PI * lu), pitch=5 + 40 * key(t, [(0, 0), (.24, 1), (.60, 0), (1, 0)]), yaw=4); foot(P, "R", 104, 236 + 820 * ru - d, up=70 * S(PI * ru), pitch=18 + 14 * S(PI * ru), yaw=34)
    b = S(PI * min(t / .9, 1))
    for s in "LR":
        guard_arm(P, s).curl(s, FIST, thumb=26); P.rs("UpperArm", s, 0, -16 * b, 0)
    return P


def brake_step(t):
    return -250 * key(t, [(0, 0), (.20, 0), (.94, 1), (1, 1)])


def brake(P, t, f="L"):
    """走りから急に止まる（0.70 秒）。f の足を前へ突き、上体を後ろへ残して踏ん張り、起き上がりながら反対の足を引き寄せる"""
    d = brake_step(t); e = key(t, [(0, 0), (.20, 1), (.42, 1), (1, 0)]); m = 1 if f == "L" else -1; y, z, hx, sp = seq(t, [(0, 0, -56, 9, 12), (.28, 92, -172, -11, 11), (.50, 20, -180, -8, 15), (.74, -140, -92, 3, 8), (.92, -240, -18, 0, 0), (1, -250, -7.5, 0, -1)])
    r = key(t, [(0, 0), (.62, 0), (1, 1)]); P.T = np.array([10 * e * m, y - d, z]); P.rot("Hips", hx, 0, 14 * e * m).rot("Spine", sp, 0, -6 * e * m).rot("Chest", sp * .4, 0, -8 * e * m).rot("Head", -(hx + sp * 1.4) * .7, 0, 0).rot("Neck", 2 * r)
    relaxed(P); stand(P, r); g = "R" if m > 0 else "L"; end = {"L": (80, AN[1], 8), "R": (AN[0] + 30, AN[1] - 44, 20)}
    foot(P, f, lerp(84, end[f][0], r), lerp(-250, -250 + end[f][1], w01(t, .30, .5)) - d - 48 * (1 - w01(t, .3, .5)), pitch=-20 * key(t, [(0, 1), (.16, .8), (.36, 0), (1, 0)]), yaw=lerp(6, end[f][2], r), out=6)
    u = key(t, [(0, 0), (.46, 0), (.92, 1), (1, 1)]); foot(P, g, lerp(108, end[g][0], u), lerp(250, -250 + end[g][1], u) - d, up=54 * S(PI * u), pitch=40 * (1 - u) + 14 * S(PI * u), yaw=lerp(16, end[g][2], u), out=14)
    for s, k in ((f, 1), (g, -1)):
        P.rs("UpperArm", s, (12 if k > 0 else -34) * e, -36 * e, 0).rs("LowerArm", s, -34 * e, 0, 0).curl(s, (4 * e, 2 * e, 0), spread=4 * e)
    return P


def brake_r(P, t):
    """右足を前に出す急停止"""
    return brake(P, t, "R")


def turn_l(P, t):
    """走りながら左へ折り返す（0.70 秒）。横向きになって右足で踏ん張り、行く先へ体を倒してから、その足で蹴り出す。体の向きを変えるのはブラウザ側"""
    x, y, z, roll, f = seq(t, [(0, 0, 0, -50, 0, 12), (.26, 40, 10, -176, 19, 10), (.48, 40, -60, -170, 14, 22), (.74, 10, -40, -96, 2, 26), (1, 0, 0, -44, 0, 16)])
    e = key(t, [(0, 0), (.34, 1), (.46, 1), (.90, 0), (1, 0)]); P.T = np.array([x, y, z]); P.rot("Hips", f * .5, roll, 10 * e).rot("Spine", f * .3, -roll * .35, 8 * e).rot("Chest", f * .2, -roll * .25, 12 * e).rot("Head", -f * .7, -roll * .3, 22 * e)
    foot(P, "R", seq(t, [(0, 70), (.24, 330), (.46, 330), (.80, 90), (1, 70)])[0], seq(t, [(0, 40), (.24, 40), (.44, 120), (.72, 470), (.86, 380), (1, 100)])[0], up=seq(t, [(0, 30), (.18, 6), (.24, 0), (.62, 0), (.84, 190), (1, 330)])[0], pitch=seq(t, [(0, 0), (.24, 0), (.44, 14), (.70, 66), (1, 60)])[0], yaw=8, out=8)
    foot(P, "L", seq(t, [(0, 70), (.26, 110), (.52, 84), (1, 60)])[0], seq(t, [(0, 60), (.26, 40), (.46, 10), (.74, -330), (1, -120)])[0], up=seq(t, [(0, 80), (.26, 10), (.42, 30), (.62, 210), (.86, 70), (1, 8)])[0], pitch=seq(t, [(0, 30), (.26, 10), (.50, 34), (.74, 0), (1, 0)])[0], yaw=6, out=8)
    c = seq(t, [(0, 0), (.30, .4), (.66, 1), (1, .7)])[0]
    for s, k in (("L", 1), ("R", -1)):
        P.rs("UpperArm", s, (-46 if k < 0 else 20) * e + (22 if k > 0 else -40) * c * (1 - e * .5), (-30 if k < 0 else -24) * e - 4, 0).rs("LowerArm", s, -84 + (22 if k < 0 else 44) * e, 10, 0).twist(s, 30).curl(s, (20, 26, 18), thumb=12)
    return P


def mirror(f):
    """左右を入れかえた動きを作る"""
    def g(P, t):
        q = f(P, t); M = np.diag([-1.0, 1, 1]); sw = lambda n: n[:-1] + ("R" if n[-1] == "L" else "L") if n[-2:] in ("_L", "_R") else n
        q.R = {sw(n): M @ r @ M for n, r in q.R.items()}; q.T = q.T * [-1, 1, 1]
        return q
    g.__doc__ = "左右を逆にした " + f.__name__
    return g


def leap(P, t):
    """走りながらの跳び込み（0.60 秒）。右足で蹴り（0.10 秒）、左ひざを引き上げ、空中で前後に大きく開く"""
    f, y = seq(t, [(0, 16, 0), (.167, 12, -14), (.45, 9, 0), (1, 13, 0)]); u = min(t / .1667, 1); z = lerp(-94, 50, u * u) - 58 * w01(t, .1667, 1)     # 蹴る 0.10 秒で腰を持ち上げ、離れる瞬間の速さを跳ぶ速さにそろえる
    op = key(t, [(0, 0), (.10, 0), (.55, 1), (1, .85)])
    P.T = np.array([0, y, z]); tw = seq(t, [(0, 10), (.30, -14), (.60, -10), (1, 6)])[0]; P.rot("Hips", f * .6, 0, tw * .5).rot("Spine", f * .3 - 3 * op, 0, -tw).rot("Chest", f * .1 - 4 * op, 0, -tw * .9).rot("Head", -f * .7 + 3 * op, 0, tw)
    ly, lz, lp = seq(t, [(0, 190, 300, 50), (.167, -190, 470, 10), (.50, -470, 400, -6), (1, -300, 176, -8)]); ry, rz, rp = seq(t, [(0, 190, 128, 24), (.167, 372, 214, 66), (.50, 424, 452, 74), (1, 392, 424, 60)])
    P.leg("L", [72, ly, lz], (lp, 0, 4), toe=0); P.leg("R", [-72, ry, rz], (rp, 0, 4), toe=-10)
    for s, k in (("L", 1), ("R", -1)):
        a = seq(t, [(0, -20 * k), (.20, 36 * k), (.55, 38 * k), (1, 22 * k)])[0]; P.rs("Shoulder", s, 0, -6 * op, 0).rs("UpperArm", s, a - 14, -8 - 30 * op, 0).rs("LowerArm", s, -76 + 40 * op, 12, 0).twist(s, 30).curl(s, (10, 14, 10), spread=4 * op, thumb=8)
    return P


def leapfall(P, t):
    """跳び込みのあと、左足から着く用意"""
    leap(P, 1.0); w = S(2 * PI * t)
    for s, k in (("L", 1), ("R", -1)):
        P.rs("UpperArm", s, 2 * w * k, -3 * w, 0)
    return P


# ---------------------------------------------------------------- 腰掛ける
SEAT = 440.0                                                                           # 座面の高さの基準 mm。違う高さの席には、ブラウザ側で腰の高さと脚を合わせる
CHAIR = np.array([0, 408.0, SEAT + 96 - 902])


def lap(P, s, u=.56, w=0.0, side=0.0, e=1.0, lift=0.0):
    """手のひらを太ももの上に置く。u は股からひざまでの割合"""
    W = P.world(); h, k = W[f"UpperLeg_{s}"][1], W[f"LowerLeg_{s}"][1]; m = 1 if s == "L" else -1; d = unit(k - h); n = unit(np.array([0, d[2], -d[1]])); q = h + (k - h) * u + n * (123 + lift + 1.2 * w) + d * -60
    return P.reach(s, q * [m, 1, 1] + [side, 0, 0], (1.25, .30, -.1), palm=-n + [-.12 - .0010 * max(side - 16, 0), 0, 0], fingers=d * [1, 1, 1] + [-.16 + .0030 * max(side - 16, 0), 0, .02], e=e)


def chair_legs(P, l=(56, 30), r=(56, 30), yaw=(5, 5), pitch=(0, 0), up=(0, 0), knee=.02):
    for i, (s, q) in enumerate((("L", l), ("R", r))):
        foot(P, s, q[0], q[1], pitch=pitch[i], yaw=yaw[i], up=up[i], pole=(knee, -1, .9))
    return P


def chair(P, t):
    """腰掛けて休む。骨盤は少し後ろへ倒れ、背中がゆるく丸まる。手は太ももの上"""
    w = S(2 * PI * t); b = S(4 * PI * t - 1.0)
    P.T = CHAIR + [3 * w, 0, .8 * b]; P.rot("Hips", -9, .4 * w, 0).rot("Spine", 12 + .6 * b, -.6 * w, 0).rot("Chest", 6 - .7 * b, 0, 1.5 * w).rot("Neck", 1).rot("Head", -8 + .5 * b, 1.2 * w, 2.5 * S(2 * PI * t - 1))
    chair_legs(P, (58, 34), (58, 58), pitch=(0, 0))
    for s in "LR":
        lap(P, s, .64 if s == "L" else .68, b, side=16).curl(s, (13, 18, 11), spread=-1, thumb=7)
    return P


def chair_down(P, t):
    """腰掛ける（1.35 秒）。まず右肩ごしに座る所を見て、上体を前へ倒しながら腰を後ろへ送り、着いてから体を起こす。逆に再生すると立ち上がる"""
    y, z = flow(t, [(0, 0, -5.5), (.18, 34, -26), (.44, 226, -190), (.66, 388, -350), (.74, 404, CHAIR[2] - 7), (.86, 408, CHAIR[2] + 1), (1, 408, CHAIR[2])]); hip, sp, ch = flow(t, [(0, 0, -1, 0), (.24, 16, 9, 4), (.48, 30, 14, 6), (.66, 24, 17, 8), (.84, -4, 14, 8), (1, -9, 12, 6)])
    lk = key(t, [(0, 0), (.16, 1), (.40, .8), (.66, 0), (1, 0)]); P.T = np.array([0, y, z]); P.rot("Hips", hip, 0, -5 * lk).rot("Spine", sp, 0, -9 * lk).rot("Chest", ch, 0, -12 * lk).rot("Neck", 1.5).rot("Head", -(hip + sp + ch) * (.62 - .3 * lk) - 2, 0, -26 * lk)
    a, b = key(t, [(0, 0), (.02, 0), (.22, 1), (1, 1)]), key(t, [(0, 0), (.72, 0), (.96, 1), (1, 1)])
    chair_legs(P, (lerp(AN[0], 58, b), lerp(AN[1], 34, b)), (lerp(AN[0] + 30, 58, a), lerp(AN[1] - 44, 58, a)), yaw=(lerp(8, 5, b), lerp(20, 5, a)), up=(10 * S(PI * b), 34 * S(PI * a)))
    r = key(t, [(0, 0), (.30, 1), (.62, 1), (.86, 0), (1, 0)]); f = key(t, [(0, 0), (.42, 0), (.72, 1), (1, 1)]); up = key(t, [(0, 1), (.74, 1), (.96, 0), (1, 0)])
    for s, k in (("L", 1), ("R", -1)):
        P.rs("UpperArm", s, (30 if k < 0 else -14) * r + 1, 1.5 - (20 if k < 0 else 8) * r, 0).rs("LowerArm", s, -12 - 16 * r, 1.5, -10 * (1 - r)).curl(s, (13 - 4 * (1 - f), 18 - 4 * (1 - f), 11), spread=-f, thumb=8 - f)
        lap(P, s, .64 if s == "L" else .68, e=f, lift=14 * up + 70 * S(PI * up), side=16 + 130 * up)
    return P


def chair_warm(P, t):
    """たき火に手をかざす。ときどき手をこすり合わせ、また火へ向ける"""
    w = S(2 * PI * t); r = key(t, [(0, 0), (.44, 0), (.54, 1), (.72, 1), (.82, 0), (1, 0)]); rub = S(2 * PI * (t - .54) * 28) * r
    P.T = CHAIR + [0, -6, 0]; P.rot("Hips", 5 + 1.2 * w).rot("Spine", 17 + 2 * r).rot("Chest", 9 + 2 * r).rot("Neck", 3).rot("Head", -15 + 5 * r, 2 * w, 3 * S(2 * PI * t - 1))
    chair_legs(P, (56, 34), (56, 62), knee=-.03)
    for s, k in (("L", 1), ("R", -1)):
        q = lerp(np.array([108, -212 + 10 * w * k, 768 + 14 * S(2 * PI * t * 2 + k)]), np.array([14, -200 + 22 * rub * k, 800]), r)
        P.reach(s, q, (1, .25, -1), palm=lerp(np.array([-.05, -.62, -.78]), np.array([-1, 0, 0.0]), r), fingers=lerp(np.array([-.05, -.78, .62]), np.array([0, -.92, -.35]), min(1, r * 2.2))).curl(s, (6 + 3 * w, 8, 6), spread=5 * (1 - r), thumb=2)
    return P


def chair_lean(P, t):
    """両手を腰の横について、空を見上げる。脚を前へ伸ばし、つま先をゆっくり揺らす"""
    w = S(2 * PI * t); b = S(4 * PI * t - 1.0)
    P.T = CHAIR + [4 * w, 14, 1.0 * b]; P.rot("Hips", -15, .8 * w, 0).rot("Spine", 1 + .6 * b, -1 * w, 0).rot("Chest", -7 - .7 * b, 0, 2 * w).rot("Neck", -2).rot("Head", -3 + 1.5 * w, 2 * w, 5 * S(2 * PI * t - 1))
    for s, k in (("L", 1), ("R", -1)):
        foot(P, s, 50, -150 if k > 0 else -128, pitch=-(9 + 8 * S(2 * PI * t * 3 + (0 if k > 0 else PI))) * key(t, [(0, 0), (.1, 1), (.42, 1), (.5, 0), (1, 0)]), yaw=5, pole=(.02, -1, .9))
        P.rs("Shoulder", s, 0, -5, 0).reach(s, (236, 452, SEAT + 62), (.5, 1, .2), palm=(-.1, .15, -1), fingers=(.75, -.65, -.15)).curl(s, (10, 14, 12), spread=3, thumb=2)
    return P


# ---------------------------------------------------------------- 手の見せ場。指の動きそのものは web/src/fingers.js
def sign(P, t):
    """右手を胸の高さへ上げて、手のひらを見せる"""
    w = S(2 * PI * t); base(P, -5.5).rot("Hips", 0, .5 * w, 0).rot("Spine", 0, 1.5, 1).rot("Chest", -1, 1.5 + .4 * w, 2).rot("Head", 1, 5 + w, -4)
    relaxed(stand(P)); P.reach("R", (214, -226 + 3 * w, 1338 + 3 * w), (.5, .5, -1), palm=(-.10, -1, .06), fingers=(-.06, -.05, 1)).uncurl("R", 1)
    return P


def coin(P, t):
    """右手の甲を上にして、胸の前へ出す"""
    w = S(2 * PI * t); base(P, -5.5).rot("Hips", 0, .5 * w, 0).rot("Spine", 2, 1.5, 1).rot("Chest", 2, 1 + .4 * w, 3).rot("Neck", 5).rot("Head", 9, 5, -7)
    relaxed(stand(P)); P.reach("R", (116, -276, 1186 + 2 * w), (.9, .6, -.8), palm=(-.10, .55, -1), fingers=(-.72, -.80, -.12)).uncurl("R", 1)
    return P


def snap(P, t):
    """指を鳴らす。手首をためてから返し、鳴ったあとに指先が流れる（鳴るのは 0.62 秒）"""
    e = key(t, [(0, 0), (.22, 1), (.78, 1), (1, 0)]); c = key(t, [(0, 0), (.24, 0), (.38, 1), (.45, -1), (.60, -.35), (.80, 0), (1, 0)])
    base(P, -5.5).rot("Hips", 0, -1 * e, 0).rot("Spine", 0, 2 * e, 2 * e).rot("Chest", -1 * e, 2 * e, 4 * e - 2 * c).rot("Head", 0, 6 * e, -5 * e); relaxed(stand(P))
    P.reach("R", (214 - 12 * c, -236 - 16 * c, 1312 + 26 * c), (.5, .4, -1), palm=(-.9, -.55 - .3 * c, 0), fingers=(-.12, -.35 - .25 * -c, 1), e=e).uncurl("R", e)
    return P


STEP = {"OneTwo": onetwo_step, "Kick": kick_step, "SpinKick": spinkick_step, "SpinHand": spinkick_step, "Palm": palm_step, "Dodge": dodge_step, "Brake": brake_step, "BrakeR": brake_step}
RATE = {"Walk": 2, "Run": 2, "Dash": 4, "SpinKick": 2, "SpinHand": 2, "Kick": 2, "OneTwo": 2, "Palm": 2, "Dodge": 2, "Jump": 2, "JumpDeep": 2, "Leap": 2, "LeapR": 2, "Brake": 2, "BrakeR": 2, "TurnL": 2, "TurnR": 2}                   # 公開用のデータで、1 秒 30 コマの何倍の細かさで記録するか


# 名前: (関数, 秒, ループするか, 進む速さ m/s)
CLIPS = {
    "Idle": (idle, 4.0, True, 0), "Walk": (walk, G.WALK["sec"], True, G.WALK["L"] / 1000 / G.WALK["sec"]), "Run": (run, G.RUN["sec"], True, G.RUN["L"] / 1000 / G.RUN["sec"]),
    "Dash": (dash, G.DASH["sec"], True, G.DASH["L"] / 1000 / G.DASH["sec"]), "Brake": (brake, .70, False, 0), "BrakeR": (brake_r, .70, False, 0), "TurnL": (turn_l, .70, False, 0), "TurnR": (mirror(turn_l), .70, False, 0), "Leap": (leap, .60, False, 0), "LeapFall": (leapfall, 1.2, True, 0), "LeapR": (mirror(leap), .60, False, 0), "LeapFallR": (mirror(leapfall), 1.2, True, 0),
    "Jump": (jump, .60, False, 0), "JumpDeep": (jump_deep, .96, False, 0), "Fall": (fall, 1.2, True, 0), "Land": (land, .80, False, 0),
    "Wave": (wave, 2.8, False, 0), "Cheer": (cheer, 2.6, False, 0), "Bow": (bow, 4.3, False, 0), "Think": (think, 3.6, False, 0),
    "Stretch": (stretch, 3.4, False, 0), "Sit": (sit, 4.0, True, 0), "Seiza": (seiza, 4.0, True, 0), "SitDown": (sit_down, 1.3, False, 0), "SeizaDown": (seiza_down, 1.7, False, 0), "Dance": (dance, 4.0, True, 0), "Shift": (shift, 3.0, False, 0),
    "Guard": (guard, 1.2, True, 0), "OneTwo": (onetwo, .72, False, 0), "Kick": (kick, .92, False, 0), "SpinKick": (spinkick, 1.05, False, 0), "Palm": (palm, .74, False, 0), "SpinHand": (spinhand, 1.0, False, 0), "Dodge": (dodge, .58, False, 0),
    "Chair": (chair, 6.0, True, 0), "ChairDown": (chair_down, 1.35, False, 0), "ChairWarm": (chair_warm, 9.0, True, 0), "ChairLean": (chair_lean, 9.0, True, 0),
    "Sign": (sign, 4.0, True, 0), "Coin": (coin, 4.0, True, 0), "Snap": (snap, 1.4, False, 0),
}


def pose(name, t, B):
    """クリップ name の位相 t の姿勢"""
    return CLIPS[name][0](Pose(B), t).finish()


def frames_of(name):
    f, sec, loop, _ = CLIPS[name]
    n = int(round(sec * FPS))
    return [(k, k / n) for k in range(n + 1)]


def table():
    """ブラウザへ渡す、動きの一覧。step は体ごと前へ進む距離 m（等間隔）"""
    return {n: dict(sec=sec, loop=loop, speed=round(v, 3), **({"step": [round(-float(STEP[n](t)) / 1000, 4) for t in np.linspace(0, 1, int(round(sec * FPS)) * RATE.get(n, 1) + 1)]} if n in STEP else {})) for n, (_, sec, loop, v) in CLIPS.items()}


def hand_table():
    """ブラウザの指の計算に渡す、左手の軸（全体座標、右手は鏡像）。flex: 指を曲げる軸, side: 広げる軸, along: 手首から指先, thumb: 親指を曲げる軸"""
    from .limbs import A_, B_, C_, JOINTS as J
    v = lambda a: [round(float(x), 5) for x in a]
    return dict(flex=v(-B_), side=v(C_), along=v(A_), thumb=v(unit(np.cross(J["Thumb"][2] - J["Thumb"][0], J["Little"][0] - J["Thumb"][1]))))
