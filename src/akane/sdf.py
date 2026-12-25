"""距離関数 (SDF) と、面の流れを保ったまま SDF 表面へ合わせる緩和処理。"""
import numpy as np
from .core import *


def smin(a, b, k):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1)
    return b * (1 - h) + a * h - k * h * (1 - h)


def capsule(p, a, b, ra, rb=None):
    a, b = np.asarray(a, float), np.asarray(b, float)
    rb = ra if rb is None else rb
    d = b - a
    t = np.clip(((p - a) @ d) / (d @ d), 0, 1)
    return np.linalg.norm(p - a - t[:, None] * d, axis=1) - lerp(ra, rb, t)


def ellipsoid(p, c, r):
    q = (p - np.asarray(c, float)) / np.asarray(r, float)
    k0 = np.linalg.norm(q, axis=1)
    k1 = np.linalg.norm(q / np.asarray(r, float), axis=1)
    return k0 * (k0 - 1) / np.maximum(k1, 1e-9)


def section(p, z, cx, cy, hw, df, db, n=2.2):
    """高さ z ごとの断面 (中心 cx,cy、半幅 hw、前 df・後 db) からなる柱の近似距離"""
    x, y = p[:, 0] - cx, p[:, 1] - cy
    d = np.where(y < 0, df, db)
    q = (np.abs(x / hw) ** n + np.abs(y / d) ** n) ** (1 / n)
    # 勾配で割って距離に近づける
    e = 1e-6
    gx = np.abs(x / hw) ** (n - 1) / hw
    gy = np.abs(y / d) ** (n - 1) / d
    g = np.maximum(q, e) ** (1 - n) * np.hypot(gx, gy)
    return (q - 1) / np.maximum(g, 1 / 400)


def grad(f, p, e=.4):
    g = np.zeros_like(p)
    for k in range(3):
        o = np.zeros(3); o[k] = e
        g[:, k] = f(p + o) - f(p - o)
    return g / (2 * e)


def project(f, p, iters=4, step=1.0, limit=12):
    for _ in range(iters):
        d = f(p)
        g = grad(f, p)
        n2 = np.maximum((g * g).sum(1), .05)
        m = (d / n2)[:, None] * g * step
        L = np.linalg.norm(m, axis=1, keepdims=True)
        p = p - m * np.minimum(1, limit / np.maximum(L, 1e-9))
    return p


def relax(V, F, f, fixed, iters=30, amount=.5, inner=1, keep=None):
    """接線方向の平滑化と SDF への投影を交互に行う。fixed の頂点は動かない"""
    V = np.asarray(V, float).copy()
    L = laplacian_matrix(len(V), F)
    free = ~np.asarray(fixed)
    for it in range(iters):
        T = L @ V - V
        N = grad(f, V[free])
        N = unit(N)
        t = T[free]
        t = t - (t * N).sum(1, keepdims=True) * N
        w = amount if keep is None else amount * keep[free][:, None]
        V[free] = V[free] + t * w
        V[free] = project(f, V[free], inner)
    V[free] = project(f, V[free], 4)
    return V
