"""3D 位置を使ったテクスチャ描画。画像ファイルは使わず、すべて計算で描く。"""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
from .core import *


class Canvas:
    def __init__(self, h, w, color):
        self.a = np.ones((h, w, 3)) * srgb(color)

    def mix(self, color, m):
        m = np.clip(m, 0, 1)[..., None]
        c = srgb(color)
        self.a = self.a * (1 - m) + c * m
        return self

    def mul(self, color, m):
        m = np.clip(m, 0, 1)[..., None]
        self.a = self.a * (1 - m + srgb(color) * m)
        return self

    def add(self, v):
        self.a = self.a + (v[..., None] if np.ndim(v) == 2 else v)
        return self

    def save(self, p, alpha=None, bleed=None):
        a = np.clip(self.a, 0, 1)
        if alpha is not None:
            a = np.dstack([a, np.clip(alpha, 0, 1)])
        Image.fromarray((a[::-1] * 255 + .5).astype(np.uint8)).save(p, optimize=True)
        return p


def blob(x, z, cx, cz, sx, sz, p=2):
    return np.exp(-(np.abs((x - cx) / sx) ** p + np.abs((z - cz) / sz) ** p))


def stroke(x, z, pts, width, soft=.3):
    """折れ線からの距離による線。width は線幅（始点から終点への配列でも可）"""
    P = np.asarray(pts, float)
    W = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, np.size(width)), np.atleast_1d(width)) / 2
    lo, hi = P.min(0) - W.max() - soft * 2, P.max(0) + W.max() + soft * 2
    out = np.zeros(x.shape)
    sel = (x > lo[0]) & (x < hi[0]) & (z > lo[1]) & (z < hi[1])
    if not sel.any():
        return out
    q = np.stack([x[sel], z[sel]], 1)
    best = np.full(len(q), 9e9)
    for a, b, wa, wb in zip(P[:-1], P[1:], W[:-1], W[1:]):
        d = b - a
        t = np.clip(((q - a) @ d) / max(d @ d, 1e-9), 0, 1)
        dist = np.linalg.norm(q - a - t[:, None] * d, axis=1) - lerp(wa, wb, t)
        best = np.minimum(best, dist)
    out[sel] = smoothstep(soft, -soft, best)
    return out


def noise(h, w, scale, seed=0, wrap=True):
    r = np.random.default_rng(seed).standard_normal((h, w))
    n = gaussian_filter(r, scale, mode="wrap" if wrap else "reflect")
    return n / (n.std() + 1e-9)


def normal_map(H, P, strength=1.0):
    """高さ H (mm) と各テクセルの 3D 位置 P (mm) から接空間法線マップを作る。

    v は画像の上方向。P の偏微分からテクセルの実寸を求めるので、
    展開の伸縮があっても皺の深さが一定になる。
    """
    su = np.linalg.norm(np.gradient(P, axis=1), axis=2)
    sv = np.linalg.norm(np.gradient(P, axis=0), axis=2)
    dhx = np.gradient(H, axis=1) / np.maximum(su, 1e-3)
    dhy = np.gradient(H, axis=0) / np.maximum(sv, 1e-3)
    n = unit(np.dstack([-dhx * strength, -dhy * strength, np.ones_like(H)]))
    return n * .5 + .5


def save_rgb(a, p):
    Image.fromarray((np.clip(a, 0, 1)[::-1] * 255 + .5).astype(np.uint8)).save(p, optimize=True)
    return p
