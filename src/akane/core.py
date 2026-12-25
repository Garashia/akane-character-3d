"""造形の共通部品: 補間、メッシュ生成、調和写像グリッド、Blender への受け渡し。

座標系は Blender と同じ（単位 m、+Z 上、キャラクターの正面が -Y、本人の左が +X）。
造形パラメータは設定画から測った mm で書き、`MM` を掛けて m にする。
"""
import json, os
import numpy as np
from scipy.interpolate import PchipInterpolator, CubicSpline, RBFInterpolator
import scipy.sparse as sp
import scipy.sparse.linalg as spla

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MM = 0.001


def path(*a):
    p = os.path.join(ROOT, *a)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    return p


# ------------------------------------------------------------------ math
def smoothstep(a, b, x):
    t = np.clip((np.asarray(x, float) - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def lerp(a, b, t):
    return a + (b - a) * t


def unit(v, axis=-1):
    v = np.asarray(v, float)
    return v / np.maximum(np.linalg.norm(v, axis=axis, keepdims=True), 1e-12)


def curve(xs, ys, kind="pchip"):
    """制御点を通る 1 次元の滑らかな関数"""
    xs, ys = np.asarray(xs, float), np.asarray(ys, float)
    o = np.argsort(xs)
    f = PchipInterpolator(xs[o], ys[o], axis=0) if kind == "pchip" else CubicSpline(xs[o], ys[o], axis=0)
    lo, hi = xs[o][0], xs[o][-1]
    return lambda x: f(np.clip(x, lo, hi))


def spline(points, n, closed=False, power=0.5):
    """制御点を通る曲線を n 点に等弧長で再標本化"""
    p = np.asarray(points, float)
    if closed:
        p = np.vstack([p, p[:1]])
    t = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1) ** power)])
    f = CubicSpline(t, p, bc_type="periodic" if closed else "natural")
    s = np.linspace(0, t[-1], 400)
    q = f(s)
    L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))])
    u = np.linspace(0, L[-1], n + 1)[:-1] if closed else np.linspace(0, L[-1], n)
    return np.stack([np.interp(u, L, q[:, k]) for k in range(p.shape[1])], 1)


def resample(poly, n):
    p = np.asarray(poly, float)
    L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))])
    u = np.linspace(0, L[-1], n) if np.isscalar(n) else np.asarray(n) * L[-1]
    return np.stack([np.interp(u, L, p[:, k]) for k in range(p.shape[1])], 1)


def rot(axis, deg):
    a = np.radians(deg)
    c, s = np.cos(a), np.sin(a)
    if axis == "x":
        return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])
    if axis == "y":
        return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])


def frames(P, up):
    """曲線に沿った接線 T、面内 S、法線 N。up は各点での法線の目安"""
    P = np.asarray(P, float)
    T = unit(np.gradient(P, axis=0))
    N = np.asarray(up, float) - (np.asarray(up, float) * T).sum(1, keepdims=True) * T
    N = unit(N)
    S = np.cross(T, N)
    return T, S, N


# ------------------------------------------------------------------ grid
class Harmonic:
    """構造グリッド上の変位を滑らかに拡散する解法（遮蔽ポアソン方程式）。

    目や口の輪郭にあたる頂点の移動量を与えると、周囲の皮膚の頂点が
    なめらかに追従する。まばたきや口形も同じ仕組みで作るので、
    表情を変えてもトポロジーと周辺形状が崩れない。
    """

    def __init__(self, nr, nc, wrap, fixed, screen=0.002, inactive=None):
        self.shape = (nr, nc)
        n = nr * nc
        idx = np.arange(n).reshape(nr, nc)
        I, J = [], []
        def link(a, b):
            I.extend([a, b]); J.extend([b, a])
        for A, B in ((idx[:-1], idx[1:]), (idx[:, :-1], idx[:, 1:])):
            I.append(A.ravel()); J.append(B.ravel()); I.append(B.ravel()); J.append(A.ravel())
        if wrap:
            I.append(idx[:, -1]); J.append(idx[:, 0]); I.append(idx[:, 0]); J.append(idx[:, -1])
        I, J = np.concatenate(I), np.concatenate(J)
        W = sp.csr_matrix((np.ones(len(I)), (I, J)), (n, n))
        D = sp.diags(np.asarray(W.sum(1)).ravel() * (1 + screen))
        L = (D - W).tocsr()
        self.fixed = np.asarray(fixed).ravel()
        self.free = ~self.fixed
        self.A = L[self.free][:, self.free].tocsc()
        self.B = L[self.free][:, self.fixed]
        self.lu = spla.splu(self.A)

    def solve(self, disp):
        """disp: (nr, nc, k)。fixed の値だけが使われる"""
        d = np.asarray(disp, float).reshape(self.shape[0] * self.shape[1], -1).copy()
        d[self.free] = self.lu.solve(-(self.B @ d[self.fixed]))
        return d.reshape(self.shape + (-1,))


def grid_faces(nr, nc, wrap=False, mask=None, offset=0, flip=False):
    """(nr, nc) の頂点格子から四角面を作る。mask[i, j] が False の面は作らない"""
    F = []
    cols = nc if wrap else nc - 1
    for i in range(nr - 1):
        for j in range(cols):
            if mask is not None and not mask[i, j]:
                continue
            k = (j + 1) % nc
            f = (i * nc + j, i * nc + k, (i + 1) * nc + k, (i + 1) * nc + j)
            F.append(tuple(offset + q for q in (f[::-1] if flip else f)))
    return F


def subdivide(V, F):
    """すべての面を中点で 4 角形へ割る（線形）。戻り値は (V, F)"""
    V = np.asarray(V, float)
    e, out, new = {}, [], []
    n = len(V)
    def mid(a, b):
        k = (min(a, b), max(a, b))
        if k not in e:
            e[k] = n + len(new); new.append((V[a] + V[b]) / 2)
        return e[k]
    for f in F:
        c = n + len(new); new.append(V[list(f)].mean(0))
        m = [mid(f[i], f[(i + 1) % len(f)]) for i in range(len(f))]
        for i in range(len(f)):
            out.append((f[i], m[i], c, m[i - 1]))
    return np.vstack([V, np.array(new)]), out


def vertex_normals(V, F):
    V = np.asarray(V)
    N = np.zeros_like(V)
    q = np.array([f for f in F if len(f) == 4], int).reshape(-1, 4)
    t = np.array([f for f in F if len(f) == 3], int).reshape(-1, 3)
    if len(q):
        n = np.cross(V[q[:, 2]] - V[q[:, 0]], V[q[:, 3]] - V[q[:, 1]])
        for k in range(4):
            np.add.at(N, q[:, k], n)
    if len(t):
        n = np.cross(V[t[:, 1]] - V[t[:, 0]], V[t[:, 2]] - V[t[:, 0]])
        for k in range(3):
            np.add.at(N, t[:, k], n)
    return unit(N)


def laplacian_matrix(n, F):
    I, J = [], []
    for f in F:
        m = len(f)
        for a in range(m):
            I += [f[a], f[(a + 1) % m]]
            J += [f[(a + 1) % m], f[a]]
    W = sp.csr_matrix((np.ones(len(I)), (I, J)), (n, n))
    W.data[:] = 1
    d = np.maximum(np.asarray(W.sum(1)).ravel(), 1)
    return sp.diags(1 / d) @ W


# ------------------------------------------------------------------ mesh
class Mesh:
    """頂点・面・面コーナー UV・頂点カラー・形状キー・ウェイトをまとめて持つ"""

    def __init__(self, name):
        self.name = name
        self.V = np.zeros((0, 3))
        self.F, self.UV, self.M = [], [], []
        self.C = np.zeros((0, 4))
        self.keys = {}
        self.W = {}
        self.N = None
        self.tag = {}

    def add(self, V, F, uv=None, mat=0, color=None, keys=None, tag=None):
        """uv は頂点ごと (n,2) か、面コーナーごとの list"""
        V = np.asarray(V, float).reshape(-1, 3)
        o = len(self.V)
        self.V = np.vstack([self.V, V])
        for f_i, f in enumerate(F):
            self.F.append(tuple(int(i) + o for i in f))
            self.M.append(mat)
            if uv is None:
                self.UV.append([(0, 0)] * len(f))
            elif isinstance(uv, list):
                self.UV.append([tuple(c) for c in uv[f_i]])
            else:
                self.UV.append([tuple(uv[i]) for i in f])
        c = np.ones((len(V), 4)) if color is None else np.asarray(color, float)
        if c.ndim == 1:
            c = np.tile(c, (len(V), 1))
        if c.shape[1] == 3:
            c = np.hstack([c, np.ones((len(c), 1))])
        self.C = np.vstack([self.C, c])
        for k in set(self.keys) | set(keys or {}):
            old = self.keys.get(k, np.zeros((o, 3)))
            new = (np.asarray(keys[k]) - V) if keys and k in keys else np.zeros_like(V)
            self.keys[k] = np.vstack([old, new])
        if tag:
            self.tag[tag] = (o, o + len(V))
        return o

    def merge(self, other):
        o = len(self.V)
        keys = {k: other.V + d for k, d in other.keys.items()}
        uv = other.UV
        base = self.add(other.V, other.F, uv=uv, color=other.C, keys=keys)
        self.M[-len(other.F):] = other.M
        for k, (a, b) in other.tag.items():
            self.tag[k] = (a + o, b + o)
        return base

    def normals(self):
        return vertex_normals(self.V, self.F)

    def tris(self):
        T = []
        for f in self.F:
            for k in range(1, len(f) - 1):
                T.append((f[0], f[k], f[k + 1]))
        return np.array(T, int)


def grid_uv(nr, nc, wrap, u, v, mask=None, flip=False):
    """継ぎ目で折り返さない面コーナー UV。u は長さ nc(+1), v は長さ nr"""
    out = []
    cols = nc if wrap else nc - 1
    for i in range(nr - 1):
        for j in range(cols):
            if mask is not None and not mask[i, j]:
                continue
            q = [(u[j], v[i]), (u[j + 1], v[i]), (u[j + 1], v[i + 1]), (u[j], v[i + 1])]
            out.append(q[::-1] if flip else q)
    return out


def tube(P, R, sides=8, up=None, cap=True):
    """曲線 P に沿う筒。R は半径（スカラー、配列、または (n,2) の楕円半径）"""
    P = np.asarray(P, float)
    n = len(P)
    up = np.tile([0.0, 0.0, 1.0], (n, 1)) if up is None else np.broadcast_to(up, (n, 3))
    T, S, N = frames(P, up)
    R = np.asarray(R, float)
    if R.ndim < 2:
        R = np.repeat(np.broadcast_to(R, (n,))[:, None], 2, 1)
    a = np.linspace(0, 2 * np.pi, sides, endpoint=False)
    V = (P[:, None] + S[:, None] * (np.cos(a)[None, :, None] * R[:, None, :1])
         + N[:, None] * (np.sin(a)[None, :, None] * R[:, None, 1:]))
    F = grid_faces(n, sides, wrap=True)
    V = V.reshape(-1, 3)
    if cap:
        F.append(tuple(range(sides))[::-1][::-1])
        F.append(tuple(range((n - 1) * sides, n * sides))[::-1])
    # 外向きに揃える
    c = vertex_normals(V, F)
    if (c[sides:2 * sides] * (V[sides:2 * sides] - P[1])).sum() < 0:
        F = [f[::-1] for f in F]
    uv = np.stack([np.tile(np.arange(sides) / sides, n), np.repeat(np.linspace(0, 1, n), sides)], 1)
    return V, F, uv


# ------------------------------------------------------------------ colour
def srgb(h):
    if isinstance(h, str):
        h = h.lstrip("#")
        return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)]) / 255.0
    return np.asarray(h, float)


def to_lin(c):
    c = np.asarray(c, float)
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
