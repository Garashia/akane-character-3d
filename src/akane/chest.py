"""胸の形。T シャツ（body.py）と服の下の体（suit.py）で同じ作り方を使う。

鎖骨の下から頂点までは「まっすぐな斜面」、頂点から下は「丸いふくらみ」になるよう、上が細く下が太い
しずく形で作る。左右の向きは肋骨の丸みに沿って少し外へ開く。数値はここだけ直せばよい（単位 mm）。
"""
import numpy as np
from .core import smoothstep
from .sdf import capsule, ellipsoid, smin

#  peak: いちばん前に出る高さ  out: 左右の中心  depth: 中心の前後  r: 下側の丸み  drop: 丸みを下へ伸ばす割合
#  top: 斜面の始まり (x, y, z, 太さ)  open: 外への開き（度）  blend: 胴とのなじみ
SHIRT = dict(peak=1235.5, out=65.5, depth=-88., r=75.5, drop=1.09, top=(44., -7., 1352., 29.), open=8., blend=26.5, bridge=(-78., 1236., 84., 74., 66.), hang=((42., -70., 1156.), (62., 53., 50.), 30.))
BODY = dict(peak=1235., out=59., depth=-73., r=61., drop=1.09, top=(46., -2., 1334., 27.), open=8., blend=26., bridge=None, hang=None)


def chest_sdf(p, c):
    q = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1); C = np.array([c["out"], c["depth"], c["peak"]])
    s, k = np.sin(np.radians(c["open"])), np.cos(np.radians(c["open"])); v = q - C
    v = np.stack([v[:, 0] * k + v[:, 1] * s, -v[:, 0] * s + v[:, 1] * k, v[:, 2]], 1); v[:, 2] = np.where(v[:, 2] < 0, v[:, 2] / c["drop"], v[:, 2])
    t = np.array(c["top"][:3]) - C; d = capsule(v, (0, 0, 0), t, c["r"], c["top"][3])
    if c["bridge"]:                                             # 布は左右の間に張る
        y, z, *r = c["bridge"]; d = smin(d, ellipsoid(p, (0, y, z), r), 26)
    if c["hang"]:                                               # 布は胸の下へ吸い付かず、ふわっと垂れる
        o, r, k = c["hang"]; d = smin(d, ellipsoid(q, o, r), k)
    return d


def chest_weight(q, c, front, amount=.62):
    """揺れる骨が受け持つ割合。胸の中心ほど大きく、胸の壁・鎖骨・脇へ向かって 0 になる（上は長く、下は短くなじませる）"""
    dz = q[:, 2] - (c["peak"] - 2); sz = np.where(dz > 0, 54., 46.)
    return amount * np.exp(-((q[:, 0] - c["out"] - 1) / 46) ** 2 - (dz / sz) ** 2) * smoothstep(*front, q[:, 1])
