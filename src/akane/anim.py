"""動き。各クリップは「位相 0..1 → Pose」の関数で、Blender のアクションと Web の両方に使う。"""
import numpy as np
from .core import *
from .rig import Pose, ANKLE, axis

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


def idle(P, t):
    b, w = S(2 * PI * t * 2), S(2 * PI * t)
    P.T = np.array([7 * w, 0, -3.5 + 1.2 * b])
    P.rot("Hips", 0, .9 * w, 1.2 * w).rot("Spine", -1 + .5 * b, -.8 * w, -.6 * w).rot("Chest", -.6 * b, -.6 * w, 0)
    P.rot("Neck", 2, 0, 0).rot("Head", -1 + .5 * b, .8 * w, 2.2 * S(2 * PI * t - .8))
    relaxed(P)
    for s, k in (("L", 1), ("R", -1)):
        P.rs("Shoulder", s, 0, -.8 * b, 0).rs("UpperArm", s, 1.2 * S(2 * PI * t + k * .6), -.6 * b, 0)
    return feet(P)


def gait(P, t, stride, lift, duty, bob, lean, arm, elbow, hip_drop, twist, run=False):
    """歩き・走り共通。足首の軌道を決めて IK で脚を解く"""
    for s, k, ph in (("L", 1, 0.0), ("R", -1, .5)):
        u = (t + ph) % 1.0
        if u < duty:                                                     # 接地: 後ろへ等速
            v = u / duty
            y = lerp(-stride / 2, stride / 2, v)
            heel = w01(v, .55, 1.0) if not run else w01(v, .35, 1.0)
            pitch = (-16 * (1 - w01(v, 0, .16)) if not run else -4 * (1 - w01(v, 0, .2))) + heel * (34 if not run else 42)
            z = heel * (34 if not run else 48) + (4 * (1 - w01(v, 0, .16)))
            toe = -heel * 26
        else:                                                            # 遊脚
            v = (u - duty) / (1 - duty)
            e = v - S(2 * PI * v) / (2 * PI) * .55
            y = lerp(stride / 2, -stride / 2, e) + (60 * S(PI * v) if run else 0) - (18 * S(PI * v) if not run else 0)
            z = lerp(34 if not run else 48, 4, w01(v, 0, .9)) + lift * S(PI * v ** .85)
            pitch = lerp(34 if not run else 42, -16 if not run else -4, w01(v, .15, .95)) + (32 * S(PI * v ** .8) if run else 6 * S(PI * v))
            toe = -26 * (1 - w01(v, 0, .25))
        P._foot = getattr(P, "_foot", {}); P._foot[s] = (np.array([k * (70 if not run else 58), AN[1] + y * 1.0, AN[2] + z]), pitch, toe)
    c, s2 = C(2 * PI * t), S(2 * PI * t)
    P.T = np.array([-hip_drop * 5 * S(2 * PI * t + .3), 0, bob[0] + bob[1] * C(4 * PI * (t - bob[2]))])
    P.rot("Hips", lean * .45, hip_drop * S(2 * PI * t), -twist * c)
    P.rot("Spine", lean * .35, -hip_drop * .7 * S(2 * PI * t), twist * .9 * c).rot("Chest", lean * .20, -hip_drop * .3 * S(2 * PI * t), twist * .9 * c)
    P.rot("Neck", -lean * .3, 0, -twist * .4 * c).rot("Head", -lean * .45 + 1.2 * C(4 * PI * (t - bob[2] - .06)), 0, -twist * .4 * c)
    for s, k in (("L", 1), ("R", -1)):
        sw = k * c                                                        # 右足が前のとき左腕が前
        P.rs("UpperArm", s, arm * sw + (6 if run else 0), 5 if not run else 4, 0)
        P.rs("LowerArm", s, -elbow - (arm * .35 * max(-sw, 0) if not run else 10 * -sw), 3 if not run else 24, 0)
        P.curl(s, (9, 14, 10) if not run else (38, 48, 30), thumb=8 if not run else 20)
    for s in "LR":
        a, p, toe = P._foot[s]
        P.leg(s, a, (p, 0, 3), toe=toe)
    return P


def walk(P, t):
    return gait(P, t, 640, 62, .60, (-16, 9, .20), 3.5, 21, 14, 2.6, 6)


def run(P, t):
    return gait(P, t, 820, 190, .36, (-42, 24, .43), 13, 40, 82, 3.0, 11, run=True)


def jump(P, t):
    """踏み切りから上昇の姿勢まで（1 回再生）"""
    d, a = key(t, [(0, 0, 0), (.35, 1, 0), (.62, 0, 1), (1, 0, 1)])
    P.T = np.array([0, -10 * d, -165 * d - 4])
    P.rot("Hips", 22 * d - 4 * a).rot("Spine", 16 * d - 4 * a).rot("Chest", 6 * d - 5 * a).rot("Head", -24 * d + 4 * a)
    for s, k in (("L", 1), ("R", -1)):
        P.rs("UpperArm", s, 46 * d - (62 if k > 0 else 38) * a, 2 - 22 * a, 0).rs("LowerArm", s, -26 - 22 * a, 8, 0).curl(s, 16, thumb=10)
        lift = a * (150 if k > 0 else 10)
        P.leg(s, [k * 80, AN[1] + (-70 if k > 0 else 90) * a, AN[2] + lift], ((26 if k > 0 else 48) * a, 0, 4), toe=0)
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
    d = key(t, [(0, .35), (.28, 1), (1, 0)])
    P.T = np.array([0, 10 * d, -150 * d - 3])
    P.rot("Hips", 20 * d).rot("Spine", 15 * d).rot("Chest", 5 * d).rot("Neck", 2).rot("Head", -20 * d - 1)
    for s in "LR":
        P.rs("UpperArm", s, 1 + 18 * d, 1.5 - 30 * d, 0).rs("LowerArm", s, -12 - 34 * d, 1.5, -10).curl(s, (9, 14, 10), thumb=8)
    return feet(P)


def base(P, sway=0.0):
    P.T = np.array([0, 0, -4.0])
    return P


def wave(P, t):
    e = key(t, [(0, 0), (.20, 1), (.80, 1), (1, 0)])
    w = S(2 * PI * (t - .2) * 5) * w01(t, .16, .24) * (1 - w01(t, .76, .84))
    base(P).rot("Hips", 0, -1.5 * e, 0).rot("Spine", 0, 2 * e, 0).rot("Chest", -2 * e, 2 * e, 0).rot("Head", 0, 7 * e, -3 * e)
    relaxed(P)
    r = rot("y", 0)
    if e > 0:
        Q = P.copy()
        # 右手を顔の横へ。手のひらを前へ向け、肘から先を振る
        P.mix_arm("R", (232 + 46 * w, -110, 1500), (.55, .30, -.9), (0, -172 - 13 * w, 84), e)
        P.uncurl("R", e).curl("R", (4 * e, 5 * e, 4 * e), spread=7 * e)
    return feet(P)


def cheer(P, t):
    e = key(t, [(0, 0), (.16, -.35), (.32, 1), (.80, 1), (1, 0)])
    b = abs(S(2 * PI * t * 2.0)) * w01(t, .28, .36) * (1 - w01(t, .76, .84))
    d = max(-e, 0)
    up = max(e, 0)
    P.T = np.array([0, 0, -4 - 120 * d + 26 * b])
    P.rot("Hips", 12 * d - 2 * up).rot("Spine", 8 * d - 5 * up).rot("Chest", -6 * up).rot("Head", -8 * d - 6 * up)
    relaxed(P)
    for s in "LR":
        P.mix_arm(s, (205, -20, 1690 + 18 * b), (1, .2, -.3), (-10, -168, 40), up)
        P.uncurl(s, up).curl(s, (3, 4, 3), spread=8 * up)
    for s, k in (("L", 1), ("R", -1)):
        P.leg(s, AN * [k, 1, 1] + [0, 0, 22 * b], (18 * b, 0, 6), knee_out=6, toe=-18 * b)
    return P


def bow(P, t):
    e = key(t, [(0, 0), (.30, 1), (.62, 1), (1, 0)])
    P.T = np.array([0, 46 * e, -4 - 6 * e])
    P.rot("Hips", 24 * e).rot("Spine", 12 * e).rot("Chest", 7 * e).rot("Neck", 5 * e).rot("Head", 6 * e)
    relaxed(P)
    for s in "LR":
        P.mix_arm(s, (80, -120 - 52 * e, 902 - 26 * e), (1, .35, 0), (-22, 0, -76), e)
    return feet(P)


def think(P, t):
    e = key(t, [(0, 0), (.18, 1), (.84, 1), (1, 0)])
    n = S(2 * PI * t * 2) * e
    base(P).rot("Hips", 0, 2 * e, 0).rot("Spine", 2 * e, -2 * e, 4 * e).rot("Chest", 2 * e, -1 * e, 3 * e).rot("Neck", 2 * e).rot("Head", 4 * e + n, -7 * e, 6 * e)
    relaxed(P)
    P.mix_arm("R", (58, -196, 1312 + 2 * n), (.75, -.2, -1), (0, -158, 36), e)
    P.uncurl("R", e).curl("R", (30 * e, 40 * e, 24 * e), fingers=("Middle", "Ring", "Little"), thumb=6).curl("R", (12 * e, 26 * e, 12 * e), fingers=("Index",))
    P.mix_arm("L", (-34, -226, 1132), (1, -.25, -.7), (-90, 60, -20), e)
    return feet(P)


def stretch(P, t):
    e = key(t, [(0, 0), (.30, 1), (.72, 1), (1, 0)])
    w = S(2 * PI * t) * e
    P.T = np.array([0, 0, -4 + 12 * e])
    P.rot("Hips", -2 * e).rot("Spine", -7 * e, 2 * w).rot("Chest", -9 * e, 3 * w).rot("Neck", -4 * e).rot("Head", -8 * e, 2 * w)
    relaxed(P)
    for s in "LR":
        P.mix_arm(s, (42, -14, 1786), (1, .1, 0), (0, -150, 90), e)
    for s, k in (("L", 1), ("R", -1)):
        P.leg(s, AN * [k, 1, 1] + [0, 0, 22 * e], (14 * e, 0, 6), knee_out=4, toe=-14 * e)
    return P


def sit(P, t):
    """草の上に座る（ひざを軽く抱える）"""
    w = S(2 * PI * t)
    P.T = np.array([0, 150, -806 + 1.5 * w])
    P.rot("Hips", 4).rot("Spine", 16 + .8 * w).rot("Chest", 12 + .6 * w).rot("Neck", 2).rot("Head", -22, 2 * w, 5 * S(2 * PI * t - 1))
    for s, k in (("L", 1), ("R", -1)):
        P.leg(s, [k * 70, -378 + (0 if k > 0 else 26), AN[2]], (0, 0, 6), pole=(.10, -.35, 1))
        P.curl(s, (16, 22, 14), thumb=10)
    P.arm("L", (104, -300, 306 + 1.5 * w), (1, .2, -.25), (-50, 62, 30))
    P.arm("R", (98, -292, 282 + 1.5 * w), (1, .2, -.25), (-50, 62, 30))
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
    "Idle": (idle, 4.0, True, 0), "Walk": (walk, 1.0, True, 640 / .60 / 1000), "Run": (run, .68, True, 820 / .36 / 1000 / .68),
    "Jump": (jump, .42, False, 0), "Fall": (fall, 1.2, True, 0), "Land": (land, .42, False, 0),
    "Wave": (wave, 2.6, False, 0), "Cheer": (cheer, 2.6, False, 0), "Bow": (bow, 2.4, False, 0), "Think": (think, 3.6, False, 0),
    "Stretch": (stretch, 3.4, False, 0), "Sit": (sit, 4.0, True, 0), "Dance": (dance, 4.0, True, 0),
}


def pose(name, t, B):
    """クリップ name の位相 t の姿勢"""
    return CLIPS[name][0](Pose(B), t).finish()


def frames_of(name):
    f, sec, loop, _ = CLIPS[name]
    n = int(round(sec * FPS))
    return [(k, k / n) for k in range(n + 1)]
