"""あごから頬の面をならす。制御点（head.py の SIDE）を、頭の中心からの向きに沿って少しだけ動かす。

    python tools/fair_jaw.py          → 高さ 1545mm より下の制御点の修正量（head.py の FAIR へ写す）

条件: 正面〜斜め 38 度から見た輪郭が、目の下からあご先までへこまず、曲がり方がゆっくり変わること。
      水平に切った断面の曲がり方も、ゆっくり変わること。もとの測定値からのずれは小さいこと（1mm を 1 とする）。
"""
import os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, "src"))
import numpy as np
from scipy.interpolate import RBFInterpolator
from scipy.optimize import least_squares
from akane import head as H
C = H.C; FAIR0 = dict(H.FAIR)                                 # いま入っている修正を外して、もとの測定値から求め直す
SLICE = 26                                                  # 断面のなめらかさの重み
AZ = (0, 8, 16, 24, 32, 38); ZZ = np.arange(1449.5, 1538, 1.5)
H.FAIR = {}; RAW = [tuple(np.array(p) - (np.array(p) - C) / np.linalg.norm(np.array(p) - C) * f) for p, f in ((p, FAIR0.get(i, 0)) for i, p in enumerate(H.SIDE))]; SD = np.array([H._shape_side(p) for p in RAW]); MD = np.array([(0, y, z) for y, z in H.MID], float)
FREE = np.where((SD[:, 2] < 1546) & (SD[:, 1] < 30))[0]
pts = np.vstack([MD, SD, SD * [-1, 1, 1]]); d = pts - C; r = np.linalg.norm(d, axis=1); D = d / r[:, None]; nm, ns = len(MD), len(SD)
th = np.concatenate([np.arange(0, 100, 2.0), np.arange(100, 161, 5.0)]); ph = np.arange(-86, 22, 1.0); T, P = np.meshgrid(th, ph); G = H.Skull.dir(T, P)
card = RBFInterpolator(D, np.eye(len(r)), kernel="thin_plate_spline", smoothing=2e-4)(G.reshape(-1, 3)); base = (card @ r).reshape(T.shape); J = np.stack([(card[:, nm + i] + card[:, nm + ns + i]).reshape(T.shape) for i in FREE], -1); sk = H.Skull.__new__(H.Skull)


def slices(q):
    X = C + G * (base + J @ q)[..., None]; X = X.copy(); X[..., 1] -= sk.relief(X); out = np.empty((len(ZZ), len(th), 2))
    for j in range(len(th)):
        i0 = X[:70, j, 2].argmin(); z = X[i0:, j, 2]                                   # いちばん低い所から上
        for k in (0, 1): out[:, j, k] = np.interp(ZZ, z, X[i0:, j, k], left=np.nan)
    return out


def edge(L, az):
    a = np.radians(az); s = L[..., 0] * np.cos(a) - L[..., 1] * np.sin(a); s = np.where(np.isnan(s), -1e3, s)               # 顔の奥側の輪郭
    k = np.clip(s.argmax(1), 1, s.shape[1] - 2); i = np.arange(len(s)); a_, b, c = s[i, k - 1], s[i, k], s[i, k + 1]; return b + np.where(np.minimum(a_, c) > -900, (a_ - c) ** 2 / (8 * np.maximum(2 * b - a_ - c, 1e-6)), 0)


def kurv(u, v):
    du, dv = np.gradient(u), np.gradient(v); g = np.hypot(du, dv); ddu, ddv = np.gradient(du), np.gradient(dv); return (du * ddv - dv * ddu) / (g ** 3 + 1e-9), g


def res(q, full=False):
    L = slices(q); out = [q * .9]
    for az in AZ:
        s = edge(L, az); k, g = kurv(s, ZZ); k = k[2:-2]; g = g[2:-2]
        out += [np.diff(k) / g[1:] * 220, np.maximum(.0025 - k, 0) * 260]
    for i in range(4, len(ZZ) - 2, 4):
        m = slice(5, 52); ok = ~np.isnan(L[i, m, 0]); k, g = kurv(np.where(ok, L[i, m, 0], 0), np.where(ok, L[i, m, 1], 0)); k = np.where(np.convolve(ok, np.ones(5), 'same') > 4.5, k, 0); k = k[2:-2]; dk = np.diff(k) * ((k[1:] != 0) & (k[:-1] != 0)); out.append(dk / np.maximum(g[3:-2], .8) * SLICE)
    return np.concatenate(out)


if __name__ == "__main__":
    q0 = np.zeros(len(FREE)); r0 = res(q0); print("自由な点", len(FREE), "残差", (r0 ** 2).sum())
    s = least_squares(res, q0, bounds=(-3.5, 3.5), diff_step=1e-2, x_scale=1.0, max_nfev=12, verbose=0); q = s.x; print("→", (s.fun ** 2).sum(), "ずれの最大 %.2f 平均 %.2f mm" % (np.abs(s.x).max(), np.abs(s.x).mean()))
    print("FAIR = {" + ", ".join(f"{i}: {v:.2f}" for i, v in zip(FREE, s.x)) + "}")
    for i, v in zip(FREE, s.x): print(np.round(RAW[i], 1), "%.2f" % v)
    for az in AZ:
        for nm_, qq in (("前", q0), ("後", q)): k, g = kurv(edge(slices(qq), az), ZZ); print(az, nm_, np.round(k[2::3] * 1000).astype(int))
