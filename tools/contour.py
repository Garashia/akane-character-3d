"""顔の輪郭線のなめらかさを数値にする。

    python tools/contour.py [出力画像]

頭蓋の面（髪と首を除く）を、正面 0 度から横 90 度まで回して、こめかみからあご先までの輪郭線を取り出し、
曲がり方（曲率 1/mm）が行き来する量を測る。ガタつき = 5mm 幅でならした線との差の最大 (mm)、うねり = 曲率の向きが変わる回数。
"""
import os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, "src"))
import numpy as np
from akane import head as H


def outline(sk, az, el=0.0, lo=-88.0, hi=6.0, n=189, f=None):
    """方位 az（+ で本人の左を向く）から見た、カメラの右側（顔の奥側）の輪郭。返り値 (横, 縦) mm。上から下へ"""
    a, e = np.radians(az), np.radians(el); view = np.array([np.sin(a) * np.cos(e), -np.cos(a) * np.cos(e), np.sin(e)]); right = np.array([np.cos(a), np.sin(a), 0]); up = np.cross(view, right) * -1
    if up[2] < 0: up = -up
    th = np.linspace(-180, 180, 721); ph = np.linspace(-89, 40, 517); T, P = np.meshgrid(th, ph); X = (f or sk.surf)(T, P); u, v = (X - H.C) @ -right, (X - H.C) @ up
    out = []
    for q in np.radians(np.linspace(hi, lo, n)):                                       # 中心から見た角度ごとに、いちばん外の点
        d = np.array([np.cos(q), np.sin(q)]); s = u * d[0] + v * d[1]; k = np.unravel_index(np.argmax(s), s.shape); out.append((u[k], v[k], s[k]))
    q = np.radians(np.linspace(hi, lo, n)); s = np.array([o[2] for o in out]); ds = np.gradient(s, q)          # 支持関数から、包絡線（凸な部分）
    return np.stack([s * np.cos(q) - ds * np.sin(q), s * np.sin(q) + ds * np.cos(q)], 1), u, v


def silhouette(sk, az, f=None, z0=1449.0, z1=1560.0, step=.5):
    """高さごとの、いちばん外の点（へこみも残る）。カメラの奥側（本人の右頬〜あご）"""
    a = np.radians(az); right = np.array([np.cos(a), np.sin(a), 0]); th = np.linspace(-180, 180, 1441); ph = np.linspace(-85, 10, 761); T, P = np.meshgrid(th, ph); X = (f or sk.surf)(T, P)
    s = -(X @ right); z = X[..., 2]; zz = np.arange(z0, z1, step); out = np.full(len(zz), -1e9); k = np.round((z - z0) / step).astype(int); ok = (k >= 0) & (k < len(zz)); np.maximum.at(out, k[ok], s[ok]); return zz, out


def rough(zz, s):
    """(ガタつき mm, 曲率の向きが変わる回数, 曲率)"""
    from scipy.ndimage import gaussian_filter1d as G
    p = np.stack([s, zz], 1); L = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; l = np.arange(0, L[-1], .5); q = np.stack([np.interp(l, L, p[:, i]) for i in (0, 1)], 1)
    a = np.stack([G(q[:, i], 3, mode="nearest") for i in (0, 1)], 1); d = np.gradient(a, .5, axis=0); dd = np.gradient(d, .5, axis=0); k = (d[:, 0] * dd[:, 1] - d[:, 1] * dd[:, 0]) / (np.hypot(*d.T) ** 3 + 1e-9)
    b = np.stack([G(q[:, i], 14, mode="nearest") for i in (0, 1)], 1); m = slice(30, -30); e = np.hypot(*(a - b).T)[m]; kk = k[12:-12]; big = kk[np.abs(kk) > .002]; return float(np.ptp(np.gradient(kk, .5)) * 100), int((np.diff(np.sign(big)) != 0).sum()), a, k


if __name__ == "__main__":
    import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
    sk = H.Skull(); A = (0, 15, 25, 33, 45, 60, 75, 90); F, ax = plt.subplots(2, len(A), figsize=(3 * len(A), 8))
    for i, az in enumerate(A):
        zz, s = silhouette(sk, az); r, n, a, k = rough(zz, s); print(f"{az:3d} 度  曲率の変化 {r:.2f}  向きが変わる回数 {n}"); ax[0, i].plot(a[:, 0], a[:, 1], "k", lw=1); ax[0, i].set_aspect("equal"); ax[0, i].set_title(f"{az}"); ax[1, i].plot(k, a[:, 1], "r", lw=.8); ax[1, i].axvline(0, c="gray", lw=.5); ax[1, i].set_xlim(-.08, .08)
    plt.tight_layout(); plt.savefig(sys.argv[1] if len(sys.argv) > 1 else "contour.png", dpi=70)
