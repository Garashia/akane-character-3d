"""顎の輪郭を設定画の実測線へ合わせる最小二乗。src/akane/head.py の SIDE に書く値を出力する。"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src"))
import numpy as np
from scipy.interpolate import RBFInterpolator
from scipy.optimize import least_squares
from akane.head import MID, SIDE, C, Skull
from akane.core import curve

TX = np.array([4, 7, 10, 14, 18, 22, 26, 30, 34, 38, 42, 46, 50, 54, 58, 61])
TZ = curve([0, 4, 10, 20, 30, 40, 50, 60, 63], [1446.6, 1447.3, 1450, 1456, 1462.8, 1470.3, 1481.5, 1497, 1505])(TX)
JAW = [i for i, (x, y, z) in enumerate(SIDE) if z < 1506 and y < 12]
T, P = np.meshgrid(np.linspace(0, 100, 81), np.linspace(-82, -18, 90))
D = Skull.dir(T, P)


def points(dr):
    S = np.array(SIDE, float)
    for k, i in enumerate(JAW):
        v = S[i] - C
        S[i] = C + v * (1 + dr[k] / np.linalg.norm(v))
    return S


def surface(S):
    p = np.vstack([[(0, y, z) for y, z in MID], S, S * [-1, 1, 1]])
    d = p - C; r = np.linalg.norm(d, axis=1)
    return C + D * RBFInterpolator(d / r[:, None], r, kernel="thin_plate_spline", smoothing=2e-4)(D.reshape(-1, 3)).reshape(T.shape)[..., None]


def outline(Q):
    x, z = Q[..., 0].ravel(), Q[..., 2].ravel()
    return np.array([np.min(z[np.abs(x - t) < 1.2] + 0) for t in TX])


def res(dr):
    o = outline(surface(points(dr)))
    e = o - TZ
    return np.concatenate([e, np.diff(e) * 1.5, np.asarray(dr) * .10])


if __name__ == "__main__":
    x0 = np.zeros(len(JAW))
    print("before", np.round(res(x0)[:len(TX)], 1))
    r = least_squares(res, x0, diff_step=.02, x_scale=2.0, max_nfev=25, bounds=(-9, 9))
    print("after ", np.round(res(r.x)[:len(TX)], 1)); print("dr", np.round(r.x, 1))
    S = points(r.x)
    for i in JAW:
        print(tuple(SIDE[i]), "->", tuple(round(float(v), 1) for v in S[i]))
