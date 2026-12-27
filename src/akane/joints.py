"""姿勢 (rig.Pose) から、解剖学の定義で関節角を測る。可動域の表と、歩き・走りの足滑りの検査。

角度は度。0 は解剖学的な基本肢位（まっすぐ立ち、前腕は親指が前の中間位）。
可動域の出典は analysis/motion_reference.md にまとめている。
"""
import numpy as np
from .core import *
from .limbs import A_, B_, C_
from .rig import Pose, ANKLE, BALL, TOE

# 名前: (最小, 最大, 説明)。+ の向きは説明の先に書いた動き
LIMITS = {
    "首 前屈": (-50, 60, "前屈 / 後屈"), "首 側屈": (-50, 50, "左右"), "首 回旋": (-60, 60, "左右"),
    "体幹 前屈": (-30, 45, "前屈 / 後屈"), "体幹 側屈": (-50, 50, "左右"), "体幹 回旋": (-40, 40, "左右"),
    "肩 挙上": (0, 172, "腕を上げる"), "肩 伸展": (0, 50, "腕を後ろへ引く"), "肩 水平屈曲": (-30, 135, "前へ回す / 後ろへ回す"), "肩 外旋": (-70, 90, "外旋 / 内旋"),
    "肘 屈曲": (0, 150, "曲げる"), "前腕 回内": (-90, 90, "回内 / 回外"), "手 掌屈": (-70, 90, "掌屈 / 背屈"), "手 橈屈": (-55, 25, "橈屈 / 尺屈"),
    "股 屈曲": (-18, 134, "屈曲 / 伸展"), "股 外転": (-20, 45, "外転 / 内転"), "膝 屈曲": (0, 142, "曲げる"), "足 背屈": (-50, 37, "背屈 / 底屈"),
}

# 体重で押し曲げる姿勢は、自分の力で曲げられる範囲を超える。正座は深いひざの屈曲と足首の底屈が要る姿勢なので、この動きだけ別の限界にする（数値は自分で決めた）
PASSIVE = {"Seiza": {"膝 屈曲": (0, 160), "足 背屈": (-80, 37)}}
PASSIVE["Kick"] = PASSIVE["SpinKick"] = {"股 外転": (-20, 72), "膝 屈曲": (0, 146)}          # 蹴りは勢いで脚が上がるので、ゆっくり動かしたときの範囲を超える（自分で決めた値）
PASSIVE["SeizaDown"] = PASSIVE["Seiza"]                                              # 最後が正座の姿勢なので同じ


def _euler(R):
    """Pose.rot と同じ順 (Rz Ry Rx) に分解して (x, y, z) を返す"""
    y = np.arcsin(np.clip(-R[2, 0], -1, 1))
    return np.degrees([np.arctan2(R[2, 1], R[2, 2]), y, np.arctan2(R[1, 0], R[0, 0])])


def _arc(a, b):
    """a を b へ重ねる最短の回転"""
    v, c = np.cross(a, b), float(a @ b)
    K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]])
    return np.eye(3) + K + K @ K / max(1 + c, 1e-6)


def angles(P):
    """{関節: 角度}。左右のある関節は名前の後ろに L / R が付く。定まらない角度は入れない"""
    W = P.world(); D = lambda v: float(np.degrees(v)); out = {}
    for n, r in (("体幹", W["Hips"][0].T @ W["Chest"][0]), ("首", W["Chest"][0].T @ W["Head"][0])):
        x, y, z = _euler(r); out[f"{n} 前屈"], out[f"{n} 側屈"], out[f"{n} 回旋"] = x, y, z
    for t, s in (("L", 1), ("R", -1)):
        M = np.diag([s, 1.0, 1.0])
        R = lambda n: M @ W[n][0] @ M                                               # 右側も左の向きで扱う
        o = lambda n: M @ W[n][1]
        put = lambda k, v: out.__setitem__(f"{k} {t}", float(v))
        # 股・膝・足
        th, sh = unit(o(f"LowerLeg_{t}") - o(f"UpperLeg_{t}")), unit(o(f"Foot_{t}") - o(f"LowerLeg_{t}"))
        d = R("Hips").T @ th; put("股 外転", D(np.arcsin(np.clip(d[0], -1, 1))))
        if abs(d[0]) < .77:                                                          # 脚が真横へ上がっているときは、前後の角度が定まらない
            put("股 屈曲", D(np.arctan2(-d[1], -d[2])))
        put("膝 屈曲", D(np.arccos(np.clip(th @ sh, -1, 1))))
        v = R(f"Foot_{t}").T @ -sh; put("足 背屈", D(np.arctan2(-v[1], v[2])))
        # 肩
        Rc = R("Chest"); u = unit(o(f"LowerArm_{t}") - o(f"UpperArm_{t}")); l = unit(o(f"Hand_{t}") - o(f"LowerArm_{t}")); q = Rc.T @ u
        up = D(np.arccos(np.clip(-q[2], -1, 1))); put("肩 挙上", up)
        if q[1] > 0 and q[2] < 0:
            put("肩 伸展", D(np.arctan2(q[1], -q[2])))
        if 60 < up < 150:
            put("肩 水平屈曲", D(np.arctan2(-q[1], q[0])))
        # 肘。曲げが浅いときは上腕の骨の向きから曲げる方向を決める
        c = float(np.clip(u @ l, -1, 1)); e = D(np.arccos(c)); put("肘 屈曲", e)
        f = l - u * c
        if e < 20:
            f = R(f"UpperArm_{t}") @ np.array([0, -1.0, 0]); f = f - u * (f @ u)
        f = unit(f); m = np.cross(u, f)                                              # f: 曲げる向き, m: 肘の内側
        if 12 < up < 100 and e >= 20:
            f0 = Rc @ _arc(np.array([0, 0, -1.0]), q) @ np.array([0, -1.0, 0])
            put("肩 外旋", D(np.arctan2(np.cross(f0, f) @ -u, f0 @ f)))
        # 前腕と手首
        H = R(f"Hand_{t}"); fin, palm = H @ A_, H @ -C_
        sup = -np.sin(np.radians(e)) * u + np.cos(np.radians(e)) * f if e >= 20 else f   # 手のひらがこの向きなら最大回外
        sup = unit(sup - l * (sup @ l)); p = unit(palm - l * (palm @ l)); put("前腕 回内", D(np.arctan2(-(p @ sup), p @ m)))
        put("手 掌屈", D(np.arcsin(np.clip(fin @ p, -1, 1)))); put("手 橈屈", D(np.arcsin(np.clip(fin @ np.cross(p, l), -1, 1))))
    return out


def survey(pose, clips, bones, per=24):
    """{クリップ: {関節: (最小, 最大)}}"""
    R = {}
    for c in clips:
        r = R[c] = {}
        for t in np.linspace(0, 1, per + 1):
            for k, v in angles(pose(c, float(t), bones)).items():
                a, b = r.get(k, (v, v)); r[k] = (min(a, v), max(b, v))
    return R


def over(R, tol=1.0):
    """可動域を外れた関節 {クリップ: {関節: (角度, 限界)}}"""
    out = {}
    for c, r in R.items():
        for k, (a, b) in r.items():
            j = k[:-2] if k[-2:] in (" L", " R") else k; lo, hi = PASSIVE.get(c, {}).get(j, LIMITS[j][:2])
            if a < lo - tol:
                out.setdefault(c, {})[k] = (round(a, 1), lo)
            if b > hi + tol:
                out.setdefault(c, {})[k] = (round(b, 1), hi)
    return out


# 靴底の点: かかとは足の骨、母指球とつま先はつま先の骨に付く
HEEL = np.array([88.0, 106, 6]); BALL0 = np.array([84.0, -62, 4]); TIP = np.array([82.0, -140, 8])


def sole(P):
    W = P.world(); out = {}
    for t, s in (("L", 1), ("R", -1)):
        m = np.array([s, 1, 1.0])
        for n, p, b, o in (("かかと", HEEL, "Foot", ANKLE), ("母指球", BALL0, "Toe", BALL), ("つま先", TIP, "Toe", BALL)):
            R, q = W[f"{b}_{t}"]; out[n, t] = q + R @ ((p - o) * m)
    return out


def slip(pose, clip, bones, sec, speed, n=120, near=1.0):
    """進む速さで体を動かしたとき、地面に触れている靴底が前後に滑る速さ。

    戻り値: 接地中の平均 (mm/s)、最大のめり込み (mm)、接地の割合、上下動 (mm)"""
    T = np.arange(n + 1) / n
    F = [sole(pose(clip, float(t % 1.0), bones)) for t in T]; Q = {k: np.array([f[k] for f in F]) for k in F[0]}
    v = []; touch = {t: np.zeros(n, bool) for t in "LR"}
    rest = {"かかと": HEEL[2], "母指球": BALL0[2], "つま先": TIP[2]}
    for (k, t), q in Q.items():
        ground = rest[k] + near                                                      # 地面に着いているとみなす高さ
        y = q[:, 1] - speed * 1000 * T * sec                                         # 前は -Y
        on = (q[:-1, 2] < ground) & (q[1:, 2] < ground); touch[t] |= on
        v += list(np.abs(np.diff(y))[on] / (sec / n))
    hips = np.array([pose(clip, float(t), bones).T[2] for t in T])
    return dict(slip=round(float(np.mean(v)), 1) if v else 0.0, sink=round(float(max(0, -min(q[:, 2].min() for q in Q.values()))), 1),
                duty=round(float(np.mean([touch[t].mean() for t in "LR"])), 3), bob=round(float(np.ptp(hips)), 1))
