"""服を作る道具。

服は「形を決める距離関数」と「どこまで覆うかを決める関数（裾の線が 0、内側が正、mm）」で書く。
体の格子を距離関数の面へ移し、裾の線で切り、縁を折り返す。ウェイトは体の同じ頂点から引き継ぐ。
"""
import numpy as np
from .core import *
from .sdf import *
from .paint import *


class Piece:
    """1 枚の布。V: mm、UV: 面コーナー、A: 頂点ごとの値（W: ウェイト行列, e: 縁からの距離 など）"""

    def __init__(self, V, F, UV, A=None, bones=None):
        self.V, self.F, self.UV, self.A, self.bones = np.asarray(V, float), list(F), list(UV), dict(A or {}), bones

    def copy(self):
        return Piece(self.V.copy(), self.F, self.UV, {k: v.copy() for k, v in self.A.items()}, self.bones)

    def normals(self):
        return vertex_normals(self.V, self.F)

    def compact(self):
        used = np.zeros(len(self.V), bool)
        for f in self.F:
            used[list(f)] = True
        mp = np.cumsum(used) - 1
        self.V = self.V[used]; self.A = {k: v[used] for k, v in self.A.items()}
        self.F = [tuple(int(mp[i]) for i in f) for f in self.F]
        return self

    def loops(self):
        """開いた縁を、面の向きに沿った順で返す"""
        c = {}
        for f in self.F:
            for i in range(len(f)):
                a, b = f[i], f[(i + 1) % len(f)]; c[(a, b)] = 1
        nx = {}
        for a, b in c:
            if (b, a) not in c:
                nx.setdefault(a, []).append(b)
        out = []
        while nx:
            s = next(iter(nx)); lp = [s]; cur = s
            while cur in nx:
                b = nx[cur].pop()
                if not nx[cur]:
                    del nx[cur]
                if b == s:
                    break
                lp.append(b); cur = b
            out.append(np.array(lp))
        return out


def cut(p, f, snap=.34, smooth=8):
    """f > 0 の側を残す。線に近い頂点は線の上へ寄せて、細い三角形を作らない"""
    p = p.copy(); f = np.asarray(f, float).copy()
    E = np.array(sorted({tuple(sorted((q[i], q[(i + 1) % len(q)]))) for q in p.F for i in range(len(q))}))
    a, b = E[:, 0], E[:, 1]; x = (f[a] > 0) != (f[b] > 0)
    a, b = a[x], b[x]; t = np.abs(f[a]) / np.maximum(np.abs(f[a]) + np.abs(f[b]), 1e-9)
    best = np.full(len(f), 9.0); to = np.full(len(f), -1); 
    for i, j, u in ((a, b, t), (b, a, 1 - t)):
        for q in np.argsort(-u):
            if u[q] < best[i[q]]:
                best[i[q]] = u[q]; to[i[q]] = j[q]
    s = np.where(best < snap)[0]
    V0 = p.V.copy(); A0 = {k: v.copy() for k, v in p.A.items()}; moved = {}
    for i in s:
        j, u = to[i], best[i]; p.V[i] = lerp(V0[i], V0[j], u); f[i] = 0; moved[i] = (j, u)
        for k in p.A:
            p.A[k][i] = lerp(A0[k][i], A0[k][j], u)
    V, A = list(p.V), {k: list(v) for k, v in p.A.items()}; new = {}
    F, UV = [], []
    def mid(i, j):
        k = (min(i, j), max(i, j))
        if k not in new:
            i, j = k; u = f[i] / (f[i] - f[j]); new[k] = (len(V), u); V.append(lerp(p.V[i], p.V[j], u))
            for q in A:
                A[q].append(lerp(p.A[q][i], p.A[q][j], u))
        return new[k]
    for q, uv in zip(p.F, p.UV):
        g = f[list(q)]
        if (g <= 0).all():
            continue
        # 寄せた頂点の UV も、同じ面の中で寄せる
        uv = [np.asarray(c, float) for c in uv]; uv0 = list(uv)
        for k, i in enumerate(q):
            if i in moved and moved[i][0] in q:
                uv[k] = lerp(uv0[k], uv0[q.index(moved[i][0])], moved[i][1])
        if (g >= 0).all():
            F.append(tuple(q)); UV.append([tuple(c) for c in uv]); continue
        P, U = [], []
        n = len(q)
        for k in range(n):
            i, j = q[k], q[(k + 1) % n]
            if f[i] >= 0:
                P.append(i); U.append(tuple(uv[k]))
            if f[i] * f[j] < 0:
                m, u = mid(i, j); u = u if i < j else 1 - u
                P.append(m); U.append(tuple(lerp(uv[k], uv[(k + 1) % n], u)))
        if len(set(P)) >= 3:
            F.append(tuple(P)); UV.append(U)
    return tidy(Piece(np.array(V), F, UV, {k: np.array(v) for k, v in A.items()}, p.bones).compact(), smooth)


def tidy(p, n=8):
    """切った縁のガタつきを、面に沿ってならす"""
    N = p.normals()
    for lp in p.loops():
        if len(lp) < 12:
            continue
        P = p.V[lp].copy(); Q = P.copy()
        for i in range(n):
            Q = Q + (.52 if i % 2 == 0 else -.50) * ((np.roll(Q, 1, 0) + np.roll(Q, -1, 0)) / 2 - Q)
        for _ in range(2):
            Q = Q + .5 * ((np.roll(Q, 1, 0) + np.roll(Q, -1, 0)) / 2 - Q)
        d = Q - P; m = N[lp]; d = d - (d * m).sum(1, keepdims=True) * m; k = np.linalg.norm(d, axis=1, keepdims=True); p.V[lp] = P + d * np.minimum(1, 4 / np.maximum(k, 1e-9))
    return p


RECTS = {  # 部位 → UV の枠 (u0, v0, u1, v1)。v1 が上端
    "top": {"torso": (.004, .40, .996, .996), "arm1": (.004, .004, .496, .39), "arm-1": (.504, .004, .996, .39)},
    "pants": {"torso": (.004, .80, .996, .996), "leg1": (.004, .004, .496, .79), "leg-1": (.504, .004, .996, .79)},
    "full": {"torso": (.004, .62, .996, .996), "arm1": (.004, .004, .245, .61), "arm-1": (.255, .004, .495, .61), "leg1": (.505, .004, .745, .61), "leg-1": (.755, .004, .996, .61)},
}


def settle(V, F, f, fixed, iters=24, amount=.5, keep=None):
    """接線方向にならしながら面 f へ寄せる。傾きの計算を 1 回にまとめて速くしたもの"""
    V = np.asarray(V, float).copy(); L = laplacian_matrix(len(V), F); i = np.where(~np.asarray(fixed))[0]; w = amount if keep is None else amount * keep[i][:, None]
    for _ in range(iters):
        P = V[i]; g = grad(f, P); d = f(P); n2 = np.maximum((g * g).sum(1, keepdims=True), .05); m = d[:, None] / n2 * g; m *= np.minimum(1, 12 / np.maximum(np.linalg.norm(m, axis=1, keepdims=True), 1e-9))
        t = (L @ V - V)[i]; t = t - (t * g).sum(1, keepdims=True) / n2 * g; V[i] = P + t * w - m
    V[i] = project(f, V[i], 2); return V


def shell(b, sel, f, layout="top", iters=24, W=None, keep=None, amount=.5):
    """体の格子のうち sel の頂点だけでできる面を取り出し、距離関数 f の面へ移す"""
    faces = [i for i, q in enumerate(b.F) if all(sel[k] for k in q)]
    rect = RECTS[layout]; UV, F = [], []
    ext = {}
    for i in faces:
        ext.setdefault(b.block[i], []).extend(b.F[i])
    rng = {k: (np.nanmin(b.param[k][v, 1]), np.nanmax(b.param[k][v, 1])) for k, v in ext.items()}
    for i in faces:
        k = b.block[i]
        if k not in rect:
            continue
        q = b.param[k][list(b.F[i])].copy(); u0, v0, u1, v1 = rect[k]; lo, hi = rng[k]
        if np.isnan(q).any():
            q = np.where(np.isnan(q), np.nanmean(q, axis=0), q)
        if np.ptp(q[:, 0]) > .5:
            q[:, 0] += (q[:, 0] < .5)
        F.append(b.F[i]); UV.append([(lerp(u0, u1, min(u, 1.0)), lerp(v1, v0, (s - lo) / max(hi - lo, 1e-6))) for u, s in q])
    A = {"id": np.arange(len(b.V), dtype=float), "part": b.part.astype(float), "V0": b.V.copy()}
    if W is not None:
        A["W"] = W[1].copy()
    p = Piece(b.V, F, UV, A, W and W[0]).compact()
    if f is not None:
        edge = np.zeros(len(p.V), bool)
        for lp in p.loops():
            edge[lp] = True
        V = project(f, p.V, 7, limit=24)
        p.V = settle(V, p.F, f, edge, iters=iters, amount=amount, keep=keep)
    return p


def lip(p, thick=1.8, depth=7.0, loops=None, dark=.62):
    """縁を内側へ折り返して厚みを付ける。戻り値は (V, F, 元の頂点, 明るさ)"""
    n = p.normals(); out = []
    L = laplacian_matrix(len(p.V), p.F)
    inn = unit(L @ p.V - p.V)                                                # 縁から布の内側へ向かう向き
    for lp in (p.loops() if loops is None else loops):
        k = len(lp)
        if k < 6:
            continue
        P, nn = p.V[lp], n[lp]; d = inn[lp]; d = unit(d - (d * nn).sum(1, keepdims=True) * nn)
        for _ in range(3):
            d = unit(d + .5 * (np.roll(d, 1, 0) + np.roll(d, -1, 0)))
        V = np.vstack([P, P - nn * thick * .5 - d * thick * .35, P - nn * thick, P - nn * (thick + .5) + d * depth])
        F = [(j + (i + 1) * k, j + i * k, (j + 1) % k + i * k, (j + 1) % k + (i + 1) * k) for i in range(3) for j in range(k)]
        F = [f[::-1] for f in F]
        out.append((V, F, np.tile(lp, 4), np.repeat([1.0, .92, dark + .1, dark], k)))
    return out


def band(p, lp, prof, closed=True, out_dir=None, taper=None):
    """縁 lp に沿って断面 prof（(縁から外への長さ, 面からの高さ) の列）を巡らせる。襟、袖口、縁取り"""
    n = p.normals()[lp]; L = laplacian_matrix(len(p.V), p.F); d = -unit(L @ p.V - p.V)[lp]
    d = unit(d - (d * n).sum(1, keepdims=True) * n)
    for _ in range(4):
        d = unit(d + .5 * (np.roll(d, 1, 0) + np.roll(d, -1, 0))); n = unit(n + .25 * (np.roll(n, 1, 0) + np.roll(n, -1, 0)))
    if out_dir is not None:
        d = unit(d + np.asarray(out_dir, float))
    k, P = len(lp), p.V[lp]; m = len(prof); s = np.ones(k) if taper is None else taper
    V = np.vstack([P + d * a * s[:, None] + n * h * s[:, None] for a, h in prof])
    F = grid_faces(m, k, wrap=closed)
    N = vertex_normals(V, F); c = V.reshape(m, k, 3).mean(0)
    if ((V.reshape(m, k, 3) - c) * N.reshape(m, k, 3)).sum() < 0:
        F = [f[::-1] for f in F]
    ln = np.concatenate([[0], np.cumsum(np.linalg.norm(np.roll(P, -1, 0) - P, axis=1))])
    return V, F, np.tile(lp, m), np.tile(ln[:-1], m), np.repeat(np.linspace(0, 1, m), k)


def near(P, Q, k=6):
    """P の各点に近い Q の点と重み"""
    from scipy.spatial import cKDTree
    d, i = cKDTree(Q).query(P, k=min(k, len(Q))); w = 1 / np.maximum(d, .5) ** 2
    return i, w / w.sum(1, keepdims=True)


def pick(W, i, w):
    return (W[i] * w[..., None]).sum(1)


def onto(f, P, h):
    """点を距離関数の面から h mm 浮いた位置へ"""
    return project(lambda q: f(q) - h, np.asarray(P, float), 10, limit=25)


def ribbon(P, N, w, t=1.6, seg=4):
    """中心線 P と面の向き N に沿う、幅 w・厚み t の平たい帯"""
    P = np.asarray(P, float); n = len(P); T = unit(np.gradient(P, axis=0)); N = unit(N - (N * T).sum(1, keepdims=True) * T); S = np.cross(T, N)
    w = np.broadcast_to(w, (n,)); a = np.linspace(-.5, .5, seg)
    up = [P + S * (w * x)[:, None] + N * (t * (1 - (2 * x) ** 4 * .5)) for x in a]; dn = [P + S * (w * x)[:, None] for x in a[::-1]]
    V = np.stack(up + dn, 1).reshape(-1, 3); m = 2 * seg
    F = grid_faces(n, m, wrap=True) + [tuple(range(m)), tuple(range((n - 1) * m, n * m))[::-1]]
    if (vertex_normals(V, F).reshape(n, m, 3)[:, 1] * N).sum() < 0:
        F = [f[::-1] for f in F]
    return V, F


# ------------------------------------------------------------------ 塗り
def bake(V, F, UV, size, extra=()):
    """UV のテクセルごとに、面の上の位置と頂点の値を求める。戻り値: P (h,w,3), 値の一覧, 覆われたか"""
    X = np.concatenate([np.asarray(V, float)] + [np.asarray(e, float).reshape(len(V), -1) for e in extra], 1); m = X.shape[1]
    B = np.zeros((size, size, m)); ok = np.zeros((size, size), bool)
    for f, uv in zip(F, UV):
        uv = np.asarray(uv) * size - .5
        for k in range(1, len(f) - 1):
            a, b, c = uv[0], uv[k], uv[k + 1]; d = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
            if abs(d) < 1e-9:
                continue
            x0, y0 = np.floor(np.minimum(np.minimum(a, b), c) - .5).astype(int); x1, y1 = np.ceil(np.maximum(np.maximum(a, b), c) + .5).astype(int)
            x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, size - 1), min(y1, size - 1)
            if x1 < x0 or y1 < y0:
                continue
            gx, gy = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1))
            w1 = ((gx - a[0]) * (c[1] - a[1]) - (gy - a[1]) * (c[0] - a[0])) / d; w2 = ((b[0] - a[0]) * (gy - a[1]) - (b[1] - a[1]) * (gx - a[0])) / d; w0 = 1 - w1 - w2
            s = (w0 > -.02) & (w1 > -.02) & (w2 > -.02)
            if s.any():
                yy, xx = gy[s], gx[s]; B[yy, xx] = w0[s][:, None] * X[f[0]] + w1[s][:, None] * X[f[k]] + w2[s][:, None] * X[f[k + 1]]; ok[yy, xx] = True
    # 継ぎ目の外へ少し広げる
    from scipy.ndimage import distance_transform_edt
    if ok.any() and not ok.all():
        dist, (iy, ix) = distance_transform_edt(~ok, return_indices=True); B = np.where((dist < 14)[..., None], B[iy, ix], B); near_ = dist < 14
    else:
        near_ = ok
    return B[..., :3], B[..., 3:], near_


class Cloth:
    """布の塗り。L は布地の色に掛ける明るさ、C と a は布地の色に左右されない色（縁取り、ボタンなど）"""

    def __init__(self, size):
        self.s = size; self.L = np.ones((size, size, 3)); self.C = np.ones((size, size, 3)); self.a = np.zeros((size, size)); self.h = np.zeros((size, size))

    def shade(self, k, m):
        """k 倍に暗く（明るく）。m はかかり具合"""
        k = np.broadcast_to(np.asarray(k, float), (3,)); m = np.clip(m, 0, 1)[..., None]
        self.L = self.L * (1 - m) + self.L * k * m; return self

    def ink(self, color, m):
        m = np.clip(m, 0, 1); a = m + self.a * (1 - m); c = srgb(color)
        self.C = np.where(a[..., None] > 1e-6, (c * m[..., None] + self.C * (self.a * (1 - m))[..., None]) / np.maximum(a, 1e-6)[..., None], self.C); self.a = a
        return self

    def web(self):
        """布地の色を後から掛けられる絵。A が 1 の所だけ布地の色が掛かる"""
        return np.concatenate([np.clip(self.L * (1 - self.a[..., None]) + self.C * self.a[..., None], 0, 1), (1 - self.a)[..., None]], 2)

    def flat(self, color):
        c = srgb(color); return np.clip(self.L * c * (1 - self.a[..., None]) + self.C * self.a[..., None], 0, 1)

    def folds(self, P, lit=.55, dark=.30, k=1.0):
        """高さ h の傾きから、皺の影と光を描く"""
        su, sv = np.maximum(np.linalg.norm(np.gradient(P, axis=1), axis=2), .08), np.maximum(np.linalg.norm(np.gradient(P, axis=0), axis=2), .08)
        gx, gy = np.gradient(self.h, axis=1) / su, np.gradient(self.h, axis=0) / sv
        Px, Py = np.gradient(P, axis=1), np.gradient(P, axis=0)
        # 上から当たる光: 高さが下へ向かって増える側が明るい
        zx, zy = Px[..., 2] / su, Py[..., 2] / sv; up = -(gx * zx + gy * zy) * k
        self.shade([1 - dark, 1 - dark * 1.12, 1 - dark * .86], smoothstep(.05, .55, -up)); self.shade([1 + .10 * lit, 1 + .09 * lit, 1 + .07 * lit], smoothstep(.06, .5, up))
        return self


def scatter(c, P, pitch, r, seed=0):
    """絵の全体に、間隔 pitch mm で模様の中心を散らす。中心の面に沿った座標 X, Z で描くので、展開の伸びに左右されない。
    1 つごとに (中心, X, Z, put) を返す。put(色, 濃さ) で塗る"""
    from scipy.spatial import cKDTree
    n = np.cross(np.gradient(P, axis=1), np.gradient(P, axis=0)); n = n / np.maximum(np.linalg.norm(n, axis=-1, keepdims=True), 1e-9); from scipy.ndimage import binary_erosion; good = binary_erosion(c.ok, iterations=2) & (np.linalg.norm(np.gradient(P, axis=1), axis=-1) < 6) & (np.linalg.norm(np.gradient(P, axis=0), axis=-1) < 6); ij = np.argwhere(c.ok); I, J = ij[:, 0], ij[:, 1]; Q, N = P[I, J], n[I, J]
    T = cKDTree(Q); rng = np.random.default_rng(seed); free = good[I, J] & (np.linalg.norm(N, axis=1) > .5)
    for k in rng.permutation(len(Q)):
        if not free[k]:
            continue
        w = np.array(T.query_ball_point(Q[k], pitch)); near_ = w[(N[w] @ N[k]) > .2]; free[near_] = False; free[k] = False; a = N[near_[np.linalg.norm(Q[near_] - Q[k], axis=1) < 12]].mean(0); a = unit(a)
        w = np.array(T.query_ball_point(Q[k], r)); w = w[(N[w] @ a) > .15]; d = Q[w] - Q[k]; t2 = np.array([0, 0, 1.0]) - a * a[2]; t2 = unit(t2) if np.linalg.norm(t2) > .2 else unit(np.array([0, 1.0, 0]) - a * a[1]); t1 = np.cross(t2, a)
        def put(col, m, w=w):
            i, j = I[w], J[w]; m = np.clip(m, 0, 1); b = c.a[i, j]; q = m + b * (1 - m); c.C[i, j] = np.where(q[:, None] > 1e-6, (srgb(col) * m[:, None] + c.C[i, j] * (b * (1 - m))[:, None]) / np.maximum(q, 1e-6)[:, None], c.C[i, j]); c.a[i, j] = q
        yield Q[k], d @ t1, d @ t2, put


def save_png(a, p):
    from PIL import Image
    a = np.asarray(a)[::-1]; Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).save(p)


# ------------------------------------------------------------------ 裾の線を描くための座標
def unroll(P, y0=10.0, R=100.0):
    """胴を開いた平面。u: 正面 0、わき ±157、背中 ±314（mm 相当）"""
    return np.arctan2(P[..., 0], -(P[..., 1] - y0)) * R


def poly(x, z, pts, smooth=0):
    """閉じた図形の縁までの距離。内側が正"""
    Q = np.asarray(pts, float)
    if smooth:
        Q = spline(Q, smooth, closed=True)
    x, z = np.asarray(x, float), np.asarray(z, float); best = np.full(x.shape, 1e18); ins = np.zeros(x.shape, bool)
    for a, b in zip(Q, np.roll(Q, -1, 0)):
        d = b - a; t = np.clip(((x - a[0]) * d[0] + (z - a[1]) * d[1]) / max(d @ d, 1e-9), 0, 1)
        best = np.minimum(best, (x - a[0] - t * d[0]) ** 2 + (z - a[1] - t * d[1]) ** 2)
        c = (a[1] > z) != (b[1] > z)
        with np.errstate(divide="ignore", invalid="ignore"):
            ins ^= c & (x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0])
    return np.where(ins, 1, -1) * np.sqrt(best)


def line(x, z, xs, zs):
    """折れ線 z(x) より上なら正。傾きを考えた、おおよその距離"""
    c = curve(xs, zs); x = np.clip(x, xs[0], xs[-1]); e = .5
    s = (c(np.clip(x + e, xs[0], xs[-1])) - c(np.clip(x - e, xs[0], xs[-1]))) / (2 * e)
    return (z - c(x)) / np.sqrt(1 + s ** 2)


SW = 16                                                          # 単色の見本を並べる帯（v < .03）


def swatch(i):
    return ((i + .5) / SW, .014)


class Garment:
    """部品を集めて、1 つのメッシュと 1 枚の絵にする"""

    def __init__(self, name, size=1024, mat=None):
        self.name, self.size, self.mat = name, size, dict(mat or {})
        self.V, self.F, self.UV, self.C, self.Wm, self.N, self.X, self.tag, self.n = [], [], [], [], [], [], [], {}, 0
        self.sw = {}; self.painters = []

    def add(self, V, F, W, uv=None, color=1.0, sw=None, tag=None, e=None, arm=None):
        """uv: 面コーナー。sw: 単色の見本の番号"""
        n = len(V); V = np.asarray(V, float)
        if uv is None:
            s = swatch(sw or 0); uv = [[s] * len(f) for f in F]
        elif isinstance(uv, np.ndarray):
            uv = [[tuple(uv[i]) for i in f] for f in F]
        c = np.asarray(color, float); c = np.full((n, 3), float(c)) if c.ndim == 0 else np.repeat(c[:, None], 3, 1) if c.ndim == 1 else c
        self.V.append(V); self.F += [tuple(int(i) + self.n for i in f) for f in F]; self.UV += list(uv); self.C.append(c); self.Wm.append(np.asarray(W, float))
        self.X.append(np.stack([np.zeros(n) if e is None else np.asarray(e, float), np.zeros(n) if arm is None else np.asarray(arm, float)], 1))
        if tag:
            self.tag[tag] = (self.n, self.n + n)
        self.n += n
        return self

    def piece(self, p, e=None, tag="cloth", thick=1.8, depth=7.0, hem=True, sw=None, loops=None, inner=1):
        """布と、その縁の折り返し"""
        self.add(p.V, p.F, p.A["W"], uv=p.UV if sw is None else None, sw=sw, tag=tag, e=e, arm=(np.abs(p.A["part"]) == 1) * 1.0)
        if hem:
            for V, F, i, c in lip(p, thick, depth, loops=loops):
                self.add(V, F, p.A["W"][i], sw=inner, color=c)
        return self

    def trim(self, p, lp, prof, sw, color=None, **k):
        V, F, i, s, t = band(p, lp, prof, **k); self.add(V, F, p.A["W"][i], sw=sw, color=1.0 if color is None else color); return self

    def mesh(self, bones):
        m = Mesh(self.name); V = np.vstack(self.V)
        m.add(V * MM, self.F, uv=self.UV, color=np.vstack(self.C)); W = np.vstack(self.Wm)
        W = np.where(W < .004, 0, W)
        if W.shape[1] > 4:
            c = np.sort(W, 1)[:, -4][:, None]; W = np.where(W < c, 0, W)
        W = W / np.maximum(W.sum(1, keepdims=True), 1e-9)
        m.W = {b: W[:, i] for i, b in enumerate(bones) if W[:, i].max() > 0}; m.tag = dict(self.tag); m.garment = self
        return m

    def paint(self, fn=None, color="#ffffff"):
        """fn(c, P, n) で塗る。P は面の上の位置、n は縁からの距離。戻り値は Cloth と法線マップ"""
        V = np.vstack(self.V); P, X, ok = bake(V, self.F, self.UV, self.size, extra=[np.concatenate(self.X)])
        c = Cloth(self.size); vv = ((np.arange(self.size) + .5) / self.size)[:, None]; cell = (np.arange(self.size) * SW // self.size)[None, :]
        c.ok = ok & (vv > .03); c.P = P
        if fn:
            c.arm = X[..., 1] > .5; fn(c, P, X[..., 0])
        c.h = np.where(c.ok, c.h, 0)
        nm = normal_map(c.h, P); nm[~c.ok] = [.5, .5, 1]
        strip = np.broadcast_to(vv < .03, c.a.shape)
        c.L[strip] = 1; c.a[strip] = 0
        for i, col in self.sw.items():
            s = strip & (np.broadcast_to(cell, c.a.shape) == i)
            if col is not None:
                c.C[s] = srgb(col); c.a[s] = 1
        return c, nm
