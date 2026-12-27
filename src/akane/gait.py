"""歩きと走りの足の軌道。かかと → 足裏全体 → 母指球 → つま先と転がし、触れている点は地面に止めておく。

座標は体といっしょに進む前後 (y, 前が -) と高さ (z)。長さは mm、角度は度、時刻は 1 周期を 0..1 とする。
数値は tools/fit_gait.py が、女性の歩行と走行の実測値（analysis/motion_reference.md）へ合わせて決めた。
"""
import numpy as np
from .core import *

ANKLE, BALL = np.array([48.0, 92]), np.array([-62.0, 30])                             # rig.py の足首・母指球の (y, z)
HEEL, TIP = np.array([106.0, 6]), np.array([-140.0, 8])

# L: 1 周期で進む距離, sec: 1 周期の秒, duty: 接地の割合, y0: 足首の置き場所, p0: 着地の足の角度, flat: 足裏が着く時刻,
# off: かかとが浮き始める時刻, p1: 離れるときの足の角度, ease: 浮き方, toe: つま先の反り, lift/peak: 遊脚の持ち上げ
# bob: 骨盤の (平均, 振幅, 最も低い時刻)
WALK = dict(L=1370, sec=31 / 30, duty=.629, y0=-328.9, p0=-26.0, flat=.120, off=.360, p1=66.0, ease=1.826, toe=34, lift=43.7, peak=.2, bob=(-20.5, 15.2, .022))
RUN = dict(L=2242, sec=22 / 30, duty=.341, y0=-144.6, p0=-16.0, flat=.02, off=.08, p1=73.9, ease=1.425, toe=34, lift=133.7, peak=.3185, bob=(-32.2, 27.0, .21))
# 全力疾走。速さ 6.0 m/s、毎秒 4 歩、接地 0.13 秒、滞空 0.12 秒。前足部から着き、着地の約 0.14 秒前にひざがいちばん高く上がる
# p0 が + なら前足部から着く。drive: ひざを前へ引き上げる分 (前へ, 上へ, 時刻)、cock: 着く前につま先を起こす分 (角度, 時刻)
DASH = dict(L=3000, sec=.50, duty=.26, y0=-150.4, p0=12.0, flat=.0345, off=.07, p1=76.6, ease=1.459, toe=34, lift=296.8, peak=.3403, bob=(-30.0, 26.0, .16), drive=(65.8, 103.0, .80), cock=(35.8, .806))


def _r(a):
    a = np.radians(a); c, s = np.cos(a), np.sin(a)                                    # x 軸まわり。+ でつま先が下がる
    return np.array([[c, -s], [s, c]])


def _stance(u, G):
    ya = G["y0"] + G["L"] * u                                                         # 足裏を着けたままのときの足首
    g = np.array([ya - ANKLE[0], 0.0])                                                # 休止姿勢からのずれ
    if u < G["flat"]:
        p = G["p0"] * (1 - float(smoothstep(0, 1, u / G["flat"]))); O = HEEL if p < 0 else BALL           # かかとから着くか、前足部から着くか
        return O + g + _r(p) @ (ANKLE - O), p, 0.0
    if u <= G["off"]:
        return ANKLE + g, 0.0, 0.0
    p = G["p1"] * ((u - G["off"]) / (G["duty"] - G["off"])) ** G["ease"]
    t = min(p, G["toe"]); ball = TIP + g + _r(p - t) @ (BALL - TIP)
    return ball + _r(p) @ (ANKLE - BALL), p, -t


def _herm(v, a, da, b, db):
    v2, v3 = v * v, v ** 3
    return a * (2 * v3 - 3 * v2 + 1) + da * (v3 - 2 * v2 + v) + b * (3 * v2 - 2 * v3) + db * (v3 - v2)


def foot(u, G):
    """時刻 u (0..1) の (足首の y, z), 足の角度, つま先の反り"""
    u = u % 1.0; D = G["duty"]
    if u <= D:
        return _stance(u, G)
    h = 1e-3; (a, pa, ta), (a0, qa, _) = _stance(D, G), _stance(D - h, G); (b, pb, _), (b1, qb, _) = _stance(0.0, G), _stance(h, G)
    v = (u - D) / (1 - D); k = (1 - D) / h
    q = _herm(v, a, (a - a0) * k * [1, .5], b, (b1 - b) * k * [.8, 0])                 # 離れる速さと着く速さをつなぐ
    c = np.log(.5) / np.log(G["peak"]); q[1] += G["lift"] * np.sin(np.pi * v ** c) ** 2 * (1 if v < 1 else 0)
    if "drive" in G:                                                                  # ひざを前へ引き上げる分 (前へ, 上へ, いちばん大きい時刻)
        y, z, at = G["drive"]; b2 = np.sin(np.pi * v ** (np.log(.5) / np.log(at))) ** 2 if v > 0 else 0.0; q = q + b2 * np.array([-y, z])
    p = _herm(v, pa, (pa - qa) * k * .25, pb, 0.0)
    if "cock" in G:                                                                   # 足が前へ出る間、つま先を起こしておく (角度, いちばん大きい時刻)
        c, at = G["cock"]; p -= c * (np.sin(np.pi * v ** (np.log(.5) / np.log(at))) ** 2 if v > 0 else 0.0)
    return q, float(p), float(ta * (1 - smoothstep(0, .35, v)))
