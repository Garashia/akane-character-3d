"""腕・手・爪とイヤリング。指は 1 本ずつ関節用の輪を持つ連続メッシュ。"""
import numpy as np
from .core import *
from .sdf import *
from .body import SHOULDER, ELBOW, WRIST, ARM_R, arm_axis

# 手のローカル軸: a=指先方向, b=親指側(前), c=甲側(外)
A_ = unit(np.array([36.0, -4, -139]))
B_ = unit(np.array([.10, -1.0, .05]) - A_ * (np.array([.10, -1.0, .05]) @ A_))
C_ = unit(np.cross(B_, A_)); C_ = C_ if C_[0] > 0 else -C_

FINGERS = {  # 付け根 (a, b, c), 各節の長さ, 半径, 広がり角, 曲げ角
    "Index": ((74, 23.5, 1), (32, 20, 16.5), (8.3, 7.5, 6.6, 5.2), 5, (10, 13, 9)),
    "Middle": ((77, 7.8, 2.5), (35, 22, 17.5), (8.5, 7.7, 6.8, 5.3), 1, (12, 15, 10)),
    "Ring": ((74.5, -8, 1.5), (32.5, 20.5, 17), (8.2, 7.4, 6.5, 5.1), -3, (15, 18, 12)),
    "Little": ((68, -22.5, -1), (25, 16, 14.5), (7.3, 6.5, 5.7, 4.6), -8, (18, 20, 13)),
}
THUMB = dict(base=(17, 21, -7), dir=(.70, .62, -.34), L=(33, 26, 22), r=(12.5, 9.6, 8.6, 6.4), bend=(0, 10, 10))


def hand_joints():
    """左手の関節位置 (mm)。リグの骨もこの座標を使う"""
    J = {}
    M = np.stack([A_, B_, C_])
    for k, (base, L, r, sp, bend) in FINGERS.items():
        p = np.array(base, float)
        pts = [p]
        pitch = 0
        for l, b in zip(L, bend):
            pitch += b
            d = np.array([np.cos(np.radians(pitch)) * np.cos(np.radians(sp)), np.sin(np.radians(sp)), -np.sin(np.radians(pitch))])
            p = p + d * l; pts.append(p)
        J[k] = WRIST + np.array(pts) @ M
    d = unit(np.array(THUMB["dir"])); p = np.array(THUMB["base"], float); pts = [p]
    ax = unit(np.cross(d, [0, 0, 1.0]))
    ang = 0
    for l, b in zip(THUMB["L"], THUMB["bend"]):
        ang += b
        t = np.radians(ang)
        q = unit(d * np.cos(t) + np.array([.55, -.45, -.30]) * np.sin(t))
        p = p + q * l; pts.append(p)
    J["Thumb"] = WRIST + np.array(pts) @ M
    return J


JOINTS = hand_joints()


def finger_sdf(p, k):
    J = JOINTS[k]
    r = THUMB["r"] if k == "Thumb" else FINGERS[k][2]
    d = capsule(p, J[0], J[1], r[0], r[1])
    d = smin(d, capsule(p, J[1], J[2], r[1], r[2]), 2)
    return smin(d, capsule(p, J[2], J[3], r[2], r[3]), 2)


def palm_sdf(p):
    M = np.stack([A_, B_, C_])
    w = lambda *q: WRIST + np.array(q, float) @ M
    d = 1e9 + 0 * p[:, 0]
    for k, (base, *_r) in FINGERS.items():
        b = np.array(base, float)
        d = smin(d, capsule(p, w(6, b[1] * .42, 0), w(b[0] - 5, b[1] * .98, b[2] - 1), 13.5, 10.5), 9)
    d = smin(d, capsule(p, w(12, 13, -5), w(42, 25, -8), 12.5, 10.5), 9)      # 母指球
    d = smin(d, capsule(p, w(16, -15, -4), w(52, -21, -4), 11, 9), 9)
    return d


def arm_sdf(p, _ax=arm_axis(60)):
    """上腕から手首。軸に最も近い点での半径"""
    t = np.linspace(0, 1, len(_ax))
    D = np.linalg.norm(p[:, None] - _ax[None], axis=2)
    i = D.argmin(1)
    i = np.clip(i, 1, len(_ax) - 2)
    best = np.full(len(p), 1e9)
    for o in (-1, 0):
        a, b = _ax[i + o], _ax[i + o + 1]
        d = b - a
        s = np.clip(((p - a) * d).sum(1) / (d * d).sum(1), 0, 1)
        best = np.minimum(best, np.linalg.norm(p - a - s[:, None] * d, axis=1) - ARM_R(lerp(t[i + o], t[i + o + 1], s)))
    return best


def hand_sdf(p):
    d = smin(arm_sdf(p), palm_sdf(p), 12)
    for k in FINGERS:
        d = np.minimum(d, 1e9)
        d = smin(d, finger_sdf(p, k), 2.2)
    return smin(d, finger_sdf(p, "Thumb"), 7)


def arm_mesh(full=False):
    """左腕。上腕→手首→手のひらは 28 列の筒、各指は 10 列。full: 体とつなぐため、付け根を細めずまっすぐ切る"""
    M = np.stack([A_, B_, C_])
    ax = arm_axis(200)
    L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(ax, axis=0), axis=1))]); L /= L[-1]
    ts = np.concatenate([np.concatenate([[.285, .304] if full else [.274, .290, .304], np.linspace(.325, .46, 7)]), np.linspace(.49, .66, 8), np.linspace(.70, .985, 9)])
    T = unit(np.gradient(ax, axis=0))
    # 断面の角度: 甲側 12 分割, 親指側 2, 手のひら 12, 小指側 2
    dors = [(lerp(-1, 1, k / 12), 1) for k in range(13)]          # b: 小指側 → 親指側
    prof = dors + [(1.12, 0)] + [(lerp(1, -1, k / 12), -1) for k in range(13)] + [(-1.12, 0)]
    prof = np.array(prof, float)                                     # 28 点
    n = len(prof)
    ang = np.arctan2(prof[:, 1], prof[:, 0])
    rows = []
    for t in ts:
        c = np.array([np.interp(t, L, ax[:, k]) for k in range(3)])
        tt = unit(np.array([np.interp(t, L, T[:, k]) for k in range(3)]))
        b = unit(B_ - tt * (B_ @ tt)); cc = np.cross(b, tt); cc = cc if cc @ C_ > 0 else -cc
        r = float(ARM_R(t)) * (1 if full else lerp(.70, 1, float(smoothstep(.274, .304, t))))                 # 腕は袖口の 18mm 奥から始め、始まりは細くする（袖の布を突き抜けない）
        o = np.cos(ang)[:, None] * b + np.sin(ang)[:, None] * cc
        u = unit(tt * tt[0] - np.array([1.0, 0, 0]))                                       # 体の側。わきの縫い目が袖口の近くまで来ているので、こちらは袖口寄りから始める
        rows.append(c + o * r + (0 if full else 1) * tt * (18 * np.clip(o @ u, 0, 1) * (1 - smoothstep(.274, .345, t)))[:, None])
    # 手のひら
    pa = np.array([4, 14, 24, 33, 42, 51, 60, 68.0])
    for a in pa:
        k = smoothstep(0, 60, a)
        hb = lerp(19, 33, k); hc = lerp(16, 10.5, k)
        off = np.interp(prof[:, 0], [-1.12, 0, 1.12], [-9, 0, -2]) * k * smoothstep(40, 70, a)
        q = np.stack([a + off, prof[:, 0] * hb, prof[:, 1] * hc], 1)
        rows.append(WRIST + q @ M)
    G = np.array(rows)
    nr = len(G)
    V = G.reshape(-1, 3).copy()
    idx = np.arange(nr * n).reshape(nr, n)
    # 親指の穴: 親指側の中央 (列 13) の左右 1 列ずつ × 3 行
    r0 = len(ts) + 2
    mask = np.ones((nr - 1, n), bool)
    mask[r0:r0 + 3, 12:14] = False
    F = grid_faces(nr, n, wrap=True, mask=mask)
    hole = [idx[r0, 12], idx[r0, 13], idx[r0, 14], idx[r0 + 1, 14], idx[r0 + 2, 14], idx[r0 + 3, 14], idx[r0 + 3, 13], idx[r0 + 3, 12], idx[r0 + 2, 12], idx[r0 + 1, 12]]
    unused = [idx[r0 + 1, 13], idx[r0 + 2, 13]]
    tips = {}
    def grow(ring, k, rad):
        nonlocal V, F
        J = JOINTS[k]
        pts = np.vstack([J[:1] - unit(J[1] - J[0]) * 0, J[1:]])
        s = [.30, .62, .86, 1.0, 1.14, 1.45, 1.80, 2.0, 2.16, 2.5, 2.8, 2.97]
        ring = np.array(ring); m = len(ring)
        P0 = V[ring]
        prev = ring; rr = [ring]
        for q in s:
            i = min(int(q), 2); f = q - i
            c = lerp(J[i], J[i + 1], f)
            d = unit(J[i + 1] - J[i]) if 0 < i < 3 else unit(J[1] - J[0])
            if abs(q - round(q)) < .2 and 0 < round(q) < 3:
                j = int(round(q)); d = unit(unit(J[j + 1] - J[j]) + unit(J[j] - J[j - 1]))
            r = np.interp(q, [0, 1, 2, 3], rad)
            u = P0 - P0.mean(0)
            u = u - (u @ d)[:, None] * d
            u = unit(u)
            shrink = 1.0 if q < 2.9 else .86
            V = np.vstack([V, c + u * r * shrink]); cur = np.arange(len(V) - m, len(V)); rr.append(cur)
            for j in range(m):
                F.append((prev[j], prev[(j + 1) % m], cur[(j + 1) % m], cur[j]))
            prev = cur
        # 指先
        c = J[3] + unit(J[3] - J[2]) * rad[3] * .55
        V = np.vstack([V, lerp(V[prev], c, .55) + unit(J[3] - J[2]) * rad[3] * .30]); cur = np.arange(len(V) - m, len(V))
        for j in range(m):
            F.append((prev[j], prev[(j + 1) % m], cur[(j + 1) % m], cur[j]))
        V = np.vstack([V, J[3] + unit(J[3] - J[2]) * rad[3]]); e = len(V) - 1
        for j in range(0, m, 2):
            F.append((cur[j], cur[(j + 1) % m], cur[(j + 2) % m], e))
        tips[k] = rr + [cur, np.array([e])]
    last = idx[-1]
    webs = {0: last[27], 4: last[13]}
    for k in (1, 2, 3):
        p = (V[last[3 * k]] + V[last[14 + 12 - 3 * k]]) / 2 + A_ * 3.5
        V = np.vstack([V, p]); webs[k] = len(V) - 1
    names = ["Little", "Ring", "Middle", "Index"]
    for f, k in enumerate(names):
        dv = [last[3 * f + j] for j in range(4)]
        pv = [last[14 + 12 - 3 * f - j] for j in range(4)]
        ring = dv + [webs[f + 1]] + pv[::-1] + [webs[f]]
        grow(ring, k, FINGERS[k][2])
    grow(hole, "Thumb", THUMB["r"])
    used = np.zeros(len(V), bool)
    for f in F:
        used[list(f)] = True
    fixed = ~used
    fixed[idx[0]] = True
    # 向きを揃えてから緩和
    Fq = [f for f in F]
    A = np.array([(f + f[-1:])[:4] if len(f) < 4 else f[:4] for f in Fq])
    keep = np.ones(len(V))
    for k, rr in tips.items():                                     # 指先の輪は崩さない
        for r in rr[1:]:
            keep[r] = .35
    V = relax(V, F, hand_sdf, fixed, iters=22, amount=.45, keep=keep)
    n_ = np.cross(V[A[:, 2]] - V[A[:, 0]], V[A[:, 3]] - V[A[:, 1]])
    g = grad(hand_sdf, V[A].mean(1))
    F = [f if s > 0 else f[::-1] for f, s in zip(F, (n_ * g).sum(1))]
    # 使わない頂点を除去
    remap = np.cumsum(used) - 1
    V = V[used]; F = [tuple(int(remap[i]) for i in f) for f in F]
    # 指の輪郭が角張らないよう 1 段細分して、面へ戻す
    V, F = subdivide(V, F)
    cnt = {}
    for f in F:
        for i in range(4):
            k = tuple(sorted((f[i], f[(i + 1) % 4]))); cnt[k] = cnt.get(k, 0) + 1
    edge = np.zeros(len(V), bool)
    for k, c in cnt.items():
        if c == 1:
            edge[list(k)] = True
    V = relax(V, F, hand_sdf, edge, iters=3, amount=.30)
    return V, F, tips


def nails():
    """左手の爪。指先の甲側に貼る小さな曲面"""
    M_ = Mesh("n")
    for k in JOINTS:
        J = JOINTS[k]
        r = (THUMB["r"] if k == "Thumb" else FINGERS[k][2])[3]
        d = unit(J[3] - J[2])
        up = C_ if k != "Thumb" else unit(C_ * .55 + B_ * .15 - A_ * .1 + np.array([0, -.5, 0]))
        up = unit(up - d * (up @ d)); s = np.cross(d, up)
        U, W = np.meshgrid(np.linspace(-1, 1, 7), np.linspace(0, 1, 6))
        half = 1 - .22 * np.abs(W - .4) ** 2 - .55 * smoothstep(.72, 1, W) ** 2
        a = U * half * .95
        L = r * 2.15
        P = J[3] + d * (L * (W[..., None] - .62) * 1.0) + (s * np.sin(a)[..., None] + up * np.cos(a)[..., None]) * (r + 1.3 + .1 - .5 * W[..., None] ** 2)
        P = P.reshape(-1, 3)
        # 皮膚の少し上へ合わせる
        P = project(lambda q: hand_sdf(q) - .62, P, 6)
        F = grid_faces(6, 7)
        if (vertex_normals(P, F) * up).sum() < 0:
            F = [f[::-1] for f in F]
        M_.add(P, F, color=lerp(srgb("#f7c3ba"), srgb("#fdeae6"), smoothstep(.78, .95, W).reshape(-1, 1)), tag=f"nail{k}")
    return M_


def arms():
    V, F, tips = arm_mesh()
    N = nails()
    m = Mesh("Akane_Arms")
    n = vertex_normals(V, F)
    q = (V - WRIST) @ np.stack([A_, B_, C_]).T
    # 関節・指先・肘の赤み、手のひら側の影
    red = np.zeros(len(V))
    for k, J in JOINTS.items():
        for i, a in ((0, .55), (1, .55), (2, .4), (3, .8)):
            red = np.maximum(red, a * np.exp(-(np.linalg.norm(V - J[i], axis=1) / 11) ** 2) * (1 if i else (q[:, 2] > 0)))
    red = np.maximum(red, .22 * np.exp(-(np.linalg.norm(V - (ELBOW + [4, 30, 0]), axis=1) / 26) ** 2))
    col = lerp(np.ones(3), np.array([1.0, .80, .76]), red[:, None])
    col = col * lerp(1, srgb("#e6b9ac"), smoothstep(1192, 1232, V[:, 2])[:, None] * .85)      # 袖の影
    for sg, tg in ((1, "L"), (-1, "R")):
        m.add(V * [sg, 1, 1] * MM, F if sg > 0 else [f[::-1] for f in F], color=col, tag=tg)
        m.add(N.V * [sg, 1, 1] * MM, N.F if sg > 0 else [f[::-1] for f in N.F], color=N.C[:, :3], tag=f"nail_{tg}", mat=1)
    return m


# ------------------------------------------------------------------ イヤリング
EAR_HOOK = np.array([70.5, 21.0, 1496.0])


def gem(c, w, h, top=.38, n=6, d=None):
    """上下に尖った多面カットの石"""
    d = w * .8 if d is None else d
    a = np.linspace(0, 2 * np.pi, n, endpoint=False)
    ring = np.stack([np.cos(a) * w, np.sin(a) * d, np.zeros(n)], 1)
    V = np.vstack([[[0, 0, h * top]], ring * .62 + [0, 0, h * top * .62], ring, [[0, 0, -h * (1 - top)]]]) + c
    F = [(0, 1 + k, 1 + (k + 1) % n) for k in range(n)]
    F += [(1 + k, 1 + n + k, 1 + n + (k + 1) % n, 1 + (k + 1) % n) for k in range(n)]
    F += [(1 + n + k, 1 + 2 * n, 1 + n + (k + 1) % n) for k in range(n)]
    N = vertex_normals(V, F)
    if ((V - np.asarray(c)) * N).sum() < 0:
        F = [f[::-1] for f in F]
    return V, F


def earrings():
    """フープ、小さな石の房、雫形の石。正面シートの三連の形"""
    m = Mesh("Akane_Earrings")
    metal, dark, stone = np.array([.86, .87, .91]), np.array([.62, .63, .70]), np.array([.95, .97, 1.0])
    rng = np.random.default_rng(3)
    for sg, tg in ((1, "L"), (-1, "R")):
        o = EAR_HOOK * [sg, 1, 1]
        start = len(m.V)
        def add(V, F, c, mat=0, seg="a"):
            # 面ごとに明るさを変えてカットを見せる
            VV = np.array([V[i] for f in F for i in f]); FF = []; cc = []; k = 0
            for f in F:
                q = 1 + rng.uniform(-.16, .12) if mat else 1 + rng.uniform(-.06, .06)
                FF.append(tuple(range(k, k + len(f)))); k += len(f); cc += [c * q] * len(f)
            m.add(VV * MM, FF, color=np.clip(np.array(cc), 0, 1.05), mat=mat, tag=f"{seg}{len(m.V)}_{tg}")
        a = np.linspace(0, 2 * np.pi, 21)[:-1]
        hoop = o + np.stack([np.zeros(20), np.sin(a) * 5.2, np.cos(a) * 6.8 - 3.0], 1)
        V, F, _ = tube(np.vstack([hoop, hoop[:1]]), 1.75, 8, up=np.tile([1.0, 0, 0], (21, 1)), cap=False)
        m.add(V * MM, F, color=metal, tag=f"hoop_{tg}")
        for k in range(5):                                          # フープの石
            p = o + np.array([sg * 1.9, np.sin(1.2 + k * .48) * 5.2, np.cos(1.2 + k * .48) * 6.8 - 3.0])
        z = o[2] - 11.5
        def link(p0, p1, r=.7):
            V, F, _ = tube(np.linspace(p0, p1, 5), r, 6, up=np.tile([1.0, 0, 0], (5, 1)))
            m.add(V * MM, F, color=dark, tag=f"link{len(m.V)}_{tg}")
        c = np.array([o[0], o[1], z])
        link(c + [0, 0, 3.5], c - [0, 0, 5])
        add(*gem(c + [0, 0, -4.5], 3.0, 9), stone, 1)
        for dx, dy in ((4.0, 0), (-4.0, 0), (0, 4.0), (0, -4.0)):
            add(*gem(c + [dx, dy, -13.0], 2.9, 9.5), stone * .97, 1)
            link(c + [dx * .15, dy * .15, -5], c + [dx, dy, -10])
        add(*gem(c + [0, 0, -16.5], 2.4, 7), metal, 0)
        link(c + [0, 0, -18], c + [0, 0, -25.5])
        for dx in (2.6, -2.6):
            add(*gem(c + [0, dx, -23.5], 1.8, 6), stone, 1)
        add(*gem(c + [0, 0, -31.5], 3.6, 17, top=.34), stone, 1)
        m.tag[f"all_{tg}"] = (start, len(m.V))
    return m
