"""動き。各クリップは「位相 0..1 → Pose」の関数で、Blender のアクションと Web の両方に使う。"""
import numpy as np
from .core import *
from .rig import Pose, ANKLE, axis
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


def idle(P, t):
    """立って待つ。呼吸は 4 秒に 1 回（毎分 15 回）"""
    w = S(2 * PI * t); b = S(2 * PI * t - 1.2)
    P.T = np.array([7 * w, 0, -3.5 + 1.2 * b])
    P.rot("Hips", 0, .9 * w, 1.2 * w).rot("Spine", -1 + .5 * b, -.8 * w, -.6 * w).rot("Chest", -.9 * b, -.6 * w, 0)
    P.rot("Neck", 2, 0, 0).rot("Head", -1 + .6 * b, .8 * w, 2.2 * S(2 * PI * t - .8))
    relaxed(P)
    for s, k in (("L", 1), ("R", -1)):
        P.rs("Shoulder", s, 0, -.9 * b, 0).rs("UpperArm", s, 1.2 * S(2 * PI * t + k * .6), -.4 * b, 0)
    return feet(P)


def gait(P, t, g, foot_x, tilt, lean, sway, drop, turn, chest, arm, elbow, run=False):
    """歩き・走り共通。足は gait.foot の軌道に固定し、骨盤と胸と腕をのせる。t=0 が左足の着地"""
    c, s1 = C(2 * PI * t), S(2 * PI * t)
    m, A, f = g["bob"]
    P.T = np.array([sway * S(2 * PI * (t - .05)), 0, m - A * C(4 * PI * (t - f))])                    # 体重を支える側へ寄る
    up = -drop * S(2 * PI * (t + .10))                                                               # 浮いた足の側が下がる
    P.rot("Hips", tilt, up, -turn * c)
    P.rot("Spine", (lean - tilt) * .6, -up * .7, (turn + chest) * .5 * c).rot("Chest", (lean - tilt) * .4, -up * .3, (turn + chest) * .5 * c)
    P.rot("Neck", -lean * .35, 0, -chest * .5 * c).rot("Head", -lean * .45 + 1.0 * C(4 * PI * (t - f - .06)), 0, -chest * .5 * c)
    for s, k in (("L", 1), ("R", -1)):
        sw = k * C(2 * PI * (t - .02))                                                                # 右足が前のとき左腕が前
        P.rs("UpperArm", s, arm[0] + arm[1] * sw, 3 if not run else -2, 0)
        P.rs("LowerArm", s, -elbow[0] + elbow[1] * k * C(2 * PI * (t - .06)), 3 if not run else 20, 0)
        P.twist(s, 0 if not run else 45).curl(s, (9, 14, 10) if not run else (34, 44, 28), thumb=8 if not run else 18)
        (y, z), p, toe = G.foot(t + (0 if k > 0 else .5), g)
        P.leg(s, [k * foot_x, y, z], (p, 0, 5 if not run else 3), toe=toe)
    return P


def walk(P, t):
    return gait(P, t, G.WALK, 66, 4, 2.5, 13, 5.0, 8, 4, (3, 14), (20, 7))


def run(P, t):
    return gait(P, t, G.RUN, 52, 6, 11.5, 6, 4.0, 8, 11, (12, 27), (98, 8), run=True)


def jump(P, t):
    """しゃがむ → 伸び上がる → 離れる（0.30 秒 = 位相 .5）→ 上昇の姿勢

    地面を押している 0.11 秒で腰を 158mm 加速し、離れる瞬間の速さを跳ぶ速さ（毎秒 2.9m）と同じにする。ここがずれると、押し出されたように見える。
    腕は先に後ろへ引き、足が離れたあとまで振り上げ続ける（反動の動きは体の中心から手先へ順に伝わる）。
    """
    T0 = .318; c = key(t, [(0, 0), (T0, 1), (1, 1)]); u = np.clip((t - T0) / (.5 - T0), 0, 1); h = u ** 1.5
    d = key(t, [(0, 0), (.26, 1), (.68, 0), (1, 0)]); a = key(t, [(0, 0), (.48, 0), (.90, 1), (1, 1)])
    back = key(t, [(0, 0), (.24, 1), (.50, 0), (1, 0)]); up = key(t, [(0, 0), (.22, 0), (.74, 1), (1, 1)])
    P.T = np.array([0, 20 * d - 6 * h, lerp(-104 * c, 54, u * u) - 4 * (1 - u * u)])
    P.rot("Hips", 20 * d - 3 * up).rot("Spine", 10 * d - 4 * up).rot("Chest", 4 * d - 4 * up).rot("Head", -18 * d + 2 * up)
    for s, k in (("L", 1), ("R", -1)):
        P.rs("UpperArm", s, 34 * back - (66 if k > 0 else 42) * up, 1 - 18 * up, 0).rs("LowerArm", s, -20 - 28 * up, 8, 0).curl(s, 16, thumb=10)
        y, z = G.BALL + G._r(46 * h) @ (G.ANKLE - G.BALL)
        tuck = np.array([k * 82, AN[1] + (-60 if k > 0 else 90), AN[2] + (175 if k > 0 else 78)])        # 空中: 片ひざを軽く引き上げる
        P.leg(s, lerp(np.array([k * AN[0], y, z]), tuck, a), (lerp(46 * h, 26 if k > 0 else 44, a), 0, 5), toe=-34 * h * (1 - a))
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


def base(P, sway=0.0):
    P.T = np.array([0, 0, -4.0])
    return P


def wave(P, t):
    """ひじを支点に前腕を振る。1 秒に 2 往復、手首は少し遅れて付いてくる"""
    e = key(t, [(0, 0), (.20, 1), (.80, 1), (1, 0)]); on = w01(t, .17, .26) * (1 - w01(t, .74, .83))
    q = 2 * PI * (t - .2) * 2.8 * 2; w, lag = S(q) * on, S(q - .7) * on
    base(P).rot("Hips", 0, -1.5 * e, 0).rot("Spine", 0, 2 * e, 0).rot("Chest", -2 * e, 2 * e, 0).rot("Head", 0, 7 * e, -3 * e)
    relaxed(P)
    P.reach("R", (262 + 48 * w, -128, 1448 - 7 * w * w), (.6, .1, -1), palm=(-.15, -1, 0), fingers=(.10 + .34 * lag, -.05, 1), e=e)
    P.uncurl("R", e).curl("R", (4 * e, 5 * e, 4 * e), spread=7 * e)
    return feet(P)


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
    "Think": {"L": [38.6, -186.0, 1165.1, 0, -.37], "R": [32.6, -163.0, 1321.8, .59, -1.21, .81, .21]},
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


def dance(P, t):
    """2 小節のかんたんなステップ（4 秒, 8 拍）"""
    b = t * 8
    k2, k1 = S(PI * b), abs(S(PI * b))
    side = S(PI * b / 2)
    P.T = np.array([58 * side, 0, -34 + 26 * k1])
    P.rot("Hips", 2, 6 * side, 8 * side).rot("Spine", 2, -5 * side, -4 * side).rot("Chest", -2 + 2 * k1, -4 * side, -8 * side)
    P.rot("Head", 3 * k1, 6 * side, 6 * side)
    first = t < .5
    for s, k in (("L", 1), ("R", -1)):
        out = max(k * side, 0)
        x = k * (96 + 60 * max(-k * side, 0) * 0) + (0 if first else 0)
        lift = 70 * max(-k * side, 0) ** 1.5
        P.leg(s, [x, AN[1] - 30 * max(-k * side, 0), AN[2] + lift], (30 * max(-k * side, 0), 0, 10), knee_out=10, toe=-12 * max(-k * side, 0))
        a1 = np.array([330, -90, 1420 + 150 * out + 24 * k2]); a2 = np.array([262, -78 - 16 * k2, 1092 + 10 * k1])
        u = w01((t * 2) % 2, .92, 1.0) - w01((t * 2) % 2, 1.92, 2.0)
        P.arm(s, lerp(a1, a2, u) + [k * P.T[0] + 26 * S(PI * u), -40 * S(PI * u), 0], (1, .1, -.5), None)
        P.curl(s, (30, 36, 22), thumb=16)
    return P


# 名前: (関数, 秒, ループするか, 進む速さ m/s)
CLIPS = {
    "Idle": (idle, 4.0, True, 0), "Walk": (walk, G.WALK["sec"], True, G.WALK["L"] / 1000 / G.WALK["sec"]), "Run": (run, G.RUN["sec"], True, G.RUN["L"] / 1000 / G.RUN["sec"]),
    "Jump": (jump, .60, False, 0), "Fall": (fall, 1.2, True, 0), "Land": (land, .80, False, 0),
    "Wave": (wave, 2.8, False, 0), "Cheer": (cheer, 2.6, False, 0), "Bow": (bow, 4.3, False, 0), "Think": (think, 3.6, False, 0),
    "Stretch": (stretch, 3.4, False, 0), "Sit": (sit, 4.0, True, 0), "Seiza": (seiza, 4.0, True, 0), "SitDown": (sit_down, 1.3, False, 0), "SeizaDown": (seiza_down, 1.7, False, 0), "Dance": (dance, 4.0, True, 0),
}


def pose(name, t, B):
    """クリップ name の位相 t の姿勢"""
    return CLIPS[name][0](Pose(B), t).finish()


def frames_of(name):
    f, sec, loop, _ = CLIPS[name]
    n = int(round(sec * FPS))
    return [(k, k / n) for k in range(n + 1)]
