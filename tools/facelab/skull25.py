"""25 方向（左右 5 × 上下 5）の頭部図と、モデルの頭・首・耳の輪郭を重ねて mm で比べる。

    python tools/facelab/skull25.py          角度と縮尺を推定し、方向別の一致率と部位ごとのずれを表示
                                             private_compare/skull25.png に重ね図（赤 = 設定画だけ、青 = モデルだけ）

図の角度は書かれていないので、コマごとに 3 軸の回転（うなずき・左右・見下ろし）を、
輪郭が最も重なる値として求める。左右のコマは鏡映なので片側だけ解く。
"""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, "src"))
import numpy as np
import cv2
from PIL import Image
from scipy import ndimage as nd
from scipy.optimize import minimize

R, N = .8, 360                                   # mm/px, 画面の大きさ
C = np.array([0, 22, 1540.0])
NECK_CUT = 1408.0
NECK_O = np.array([0, 25, 1476.0])                # 首と頭のつなぎ目の中心


def ref_masks():
    im = np.asarray(Image.open(os.path.join(ROOT, "refs", "parts", "head25.png")).convert("RGB")).astype(int)
    m = nd.binary_fill_holes(nd.binary_opening(im.min(-1) < 236, iterations=2)); l, _ = nd.label(m)
    bx = [(i + 1, s) for i, s in enumerate(nd.find_objects(l)) if (l[s] == i + 1).sum() > 5000]
    bx.sort(key=lambda t: (round((t[1][0].start + t[1][0].stop) / 2 / 251), t[1][1].start))
    assert len(bx) == 25, len(bx)
    return [(l[s] == i) for i, s in bx]


def rotm(nod, yaw, cam):
    """うなずき → 左右の向き → カメラの見下ろし。度。返り値の行は画面の (右, 上, 手前)"""
    p, a, e = np.radians([nod, yaw, cam]); c, s_ = np.cos, np.sin
    X = np.array([[1, 0, 0], [0, c(p), -s_(p)], [0, s_(p), c(p)]])                     # +nod でうつむき（−Y の額が下がる）
    Z = np.array([[c(a), -s_(a), 0], [s_(a), c(a), 0], [0, 0, 1]])                     # yaw=90 で画面右を向く
    E = np.array([[1, 0, 0], [0, s_(e), c(e)], [0, -c(e), s_(e)]])                     # cam=0 で真正面から
    return E @ Z @ X


def mask(V, F, ang, r=R, n=N):
    q = (V - C) @ rotm(*ang).T; p = np.round(np.stack([q[:, 0] / r + n / 2, n / 2 - q[:, 1] / r], 1) * 16).astype(np.int32)
    m = np.zeros((n, n), np.uint8)
    for f in p[F]:
        cv2.fillConvexPoly(m, f, 1, shift=4)
    return m


def put(c, k, R=R, N=N):
    h, w = c.shape
    M = np.float32([[k / R, 0, N / 2 - w / 2 * k / R], [0, k / R, N / 2 - h / 2 * k / R]])
    return cv2.warpAffine(c.astype(np.uint8), M, (N, N), flags=cv2.INTER_AREA)


def ignore(m, ang, r=R, n=N):
    """首が見える扇形。首は頭と別に動く（設定画は首を立てたまま頭だけ傾けている）ので、ここの赤は数えない"""
    M = rotm(*ang); o = (NECK_O - C) @ M.T; d = M @ np.array([0, .10, -1.0])
    yy, xx = np.mgrid[:n, :n]; x = (xx - n / 2) * r - o[0]; y = (n / 2 - yy) * r - o[1]
    L = np.hypot(d[0], d[1]); out = np.zeros((n, n), bool)
    for k in (1, .5, 0):                                                                 # 頭が傾いても首はまっすぐ下へ残ることがある
        v = np.array([d[0] * k, d[1] * k - (1 - k)]); v = v / max(np.hypot(*v), 1e-6)
        out |= x * v[0] + y * v[1] > np.cos(np.radians(62)) * np.hypot(x, y) - 6
    if L < .45:                                                                          # 真上・真下からは首がほぼ隠れる
        out = np.hypot(x, y) < 52
    return out & (m == 0)


def align(g, m, ign):
    """位置合わせ。首の扇形を除いた食い違いが最小になる平行移動。(動かした設定画, 一致率)"""
    w = m.astype(float) - ((m == 0) & ~ign)
    f = np.fft.irfft2(np.fft.rfft2(w) * np.conj(np.fft.rfft2(g.astype(float))), s=m.shape)
    i, j = np.unravel_index(np.argmax(f), f.shape); g = np.roll(g, (i, j), (0, 1))
    return g, (g & m).sum() / (((g | m) > 0) & ~ign).sum()


def model(step=3, cut=NECK_CUT, neck=False):
    import warnings; warnings.filterwarnings("ignore")
    import bpy                                   # noqa: F401
    from akane.head import Face
    from akane.core import grid_faces
    from akane import face_parts as fp, ear
    face = Face(); P = face.head_points(fp.ex())[0]; nk = face.neck_points(P[-1], P[-2]); G = np.concatenate([P, nk]) if neck else P
    # 首は平面 z=cut で切る。列ごとに切り口との交点を求め、それより下の点はそこへ集める
    for j in range(G.shape[1] if neck else 0):
        lo = np.where(G[:, j, 2] < cut)[0]
        if len(lo):
            i = lo[0]; t = (G[i - 1, j, 2] - cut) / (G[i - 1, j, 2] - G[i, j, 2]); G[i:, j] = G[i - 1, j] + (G[i, j] - G[i - 1, j]) * t
    last = len(G) - 1 if not neck else int(max(np.where(G[:, j, 2] <= cut + 1e-6)[0][0] for j in range(G.shape[1])))
    G = G[:last + 1]
    rows = np.unique(np.r_[np.arange(0, len(P), step), len(P) - 1, np.arange(len(P), len(G), 2), len(G) - 1])
    G = G[rows][:, ::step]; G = np.concatenate([G, np.repeat(G[-1:].mean(1, keepdims=True), G.shape[1], 1)])
    F = [f for f in grid_faces(len(G), G.shape[1], wrap=True)]
    V = [G.reshape(-1, 3)]; n = len(V[0])
    for s in (1, -1):
        e = ear.mesh(s, na=28, nr=12); F += [tuple(i + n for i in f) for f in e[1] if len(f) == 4]; V.append(e[0]); n += len(e[0])
    return np.concatenate(V), np.array(F), face


# 行ごとの初期値。横向き・斜めは左側（画面右向き）の列だけ求め、反対側は鏡映にする
NOD0 = [60, 28, 2, -14, -36]
TOL = [(14, 14, 10), (10, 12, 6), (6, 12, 4), (8, 12, 5), (10, 12, 6)]            # 初期値から離れてよい角度。左右対称な輪郭の裏返し解を防ぐ


def _cell(job):
    V, F, g, k, r, c, starts = job
    gs = put(g, k, 1.6, 180); best = (0, None)
    sym = c == 2
    def f(q, fine=False):
        ang = (q[0], 0 if sym else q[1], 0 if sym else q[-1])
        o = (R, N) if fine else (1.6, 180); m = mask(V, F, ang, *o)
        return align(gf if fine else gs, m, ignore(m, ang, *o))[1]
    gf = put(g, k)
    tol = np.array(TOL[r][:1] if sym else TOL[r], float)
    for s0, p0 in starts:
        s0 = np.array(s0[:1] if sym else s0, float); p0 = np.array(p0[:1] if sym else p0, float)
        sx = np.vstack([s0] + [s0 + 9 * e for e in np.eye(len(s0))])
        o = minimize(lambda q: -f(q) + .003 * np.maximum(0, np.abs(q - p0) - tol).sum(), s0, method="Nelder-Mead", options=dict(initial_simplex=sx, maxfev=70, xatol=.4, fatol=3e-4))
        if -o.fun > best[0]:
            best = (-o.fun, o.x)
    q = best[1]; ang = [float(q[0]), 0. if sym else float(q[1]), 0. if sym else float(q[-1])]
    return r, c, ang, float(f(q, True))


def fit(V, F, ref, k, pool, prev=None):
    jobs = []
    for r in range(5):
        for c in range(3):
            y = (90, 40, 0)[c]; n = NOD0[r]
            pr = [(n, y, 0)] + ([(n + 12, y - 28, 8), (n + 20, y - 45, 0)] if r == 0 and c < 2 else [(n, y - 12, 0)] if c < 2 else [])
            st = [(prev[r][c], min(pr, key=lambda q: np.abs(np.array(q) - prev[r][c]).sum()))] if prev else [(q, q) for q in pr]
            jobs.append((V, F, ref[r * 5 + c], k, r, c, st))
    A = [[None] * 5 for _ in range(5)]; I = np.zeros((5, 5))
    for r, c, a, i in pool.imap_unordered(_cell, jobs):
        A[r][c] = a; I[r, c] = i
        if c < 2:
            A[r][4 - c] = [a[0], -a[1], a[2]]; I[r, 4 - c] = i
    return A, I


def picture(V, F, ref, A, k, out):
    rows = []
    for r in range(5):
        row = []
        for c in range(5):
            m = mask(V, F, A[r][c]); ig = ignore(m, A[r][c]); g = align(put(ref[r * 5 + c], k), m, ig)[0]
            im = np.full((N, N, 3), 255, np.uint8); im[(g > 0) & (m > 0)] = (232, 225, 228); im[(g > 0) & (m == 0)] = (225, 90, 90); im[(g == 0) & (m > 0)] = (90, 120, 225); im[(g > 0) & ig] = (244, 236, 214)
            row.append(im)
        rows.append(np.hstack(row))
    Image.fromarray(np.vstack(rows)).save(out)


if __name__ == "__main__":
    import time
    from multiprocessing import Pool
    cv2.setNumThreads(1); t = time.time()
    V, F, face = model(3); ref = ref_masks(); print("面", len(F), round(time.time() - t, 1), "s")
    js = os.path.join(ROOT, "private_compare", "skull25.json"); prev = json.load(open(js)) if os.path.exists(js) and "--fresh" not in sys.argv else {}
    best = None
    with Pool(4) as pool:
        ks = [prev["k"]] if prev.get("ang") else (1.10, 1.125, 1.15)
        for k in ks:
            A, I = fit(V, F, ref, k, pool, prev.get("ang")); print("縮尺", k, "平均", round(I.mean(), 4), round(time.time() - t, 1), "s", flush=True)
            if best is None or I.mean() > best[2].mean():
                best = (k, A, I)
    k, A, I = best
    print(np.round(I, 3), "平均", round(float(I.mean()), 4), "最低", round(float(I.min()), 3))
    for r in range(5):
        print("行", r + 1, " ".join("%s" % np.round(A[r][c], 0) for c in range(3)))
    json.dump({"k": k, "ang": A}, open(js, "w"))
    picture(V, F, ref, A, k, js.replace(".json", ".png")); print(round(time.time() - t, 1), "s")
