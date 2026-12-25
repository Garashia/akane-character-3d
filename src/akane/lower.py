"""工程 4 続き: ジーンズ、足首、スニーカー。"""
import numpy as np
from .core import *
from .sdf import *
from .paint import *
from .body import position_map, project_plane, orient_parts, _fold, torso_sdf

# 脚の断面 (z, 中心x, 半幅, 前y, 後y) — 正面図と側面図の行から
LEG = np.array([
    (985, 74, 74, -98, 104), (937, 80, 82.5, -101, 114), (902, 84, 84.5, -100.5, 114), (867, 86, 83.5, -101, 105), (833, 85.5, 82.5, -98, 94),
    (798, 84.5, 80, -95, 90), (764, 81.5, 76, -89, 88), (729, 78.5, 71, -82, 85.5), (694, 75.5, 66, -75, 81), (660, 73, 61, -66.5, 76),
    (625, 71.5, 56, -58, 72), (591, 69.5, 52.5, -50, 71), (556, 69, 50.5, -43, 77), (522, 72.5, 51.5, -31, 82.5), (487, 76.5, 51, -20.5, 91),
    (452, 82, 54.5, -14.5, 103), (418, 86, 57, -11.5, 109), (383, 86.5, 54, -8.5, 112), (349, 87.5, 50.5, -6, 109.5), (314, 88.5, 46.5, -3, 107),
    (280, 88, 42.5, 0, 104), (245, 88, 39.5, 3, 101), (210, 88, 37, 5.5, 98), (176, 87.5, 37.5, 5, 97), (141, 87.5, 37.5, 3, 95), (110, 87.5, 37.5, 3, 95)], float)
_l = [curve(LEG[:, 0], LEG[:, k]) for k in range(1, 5)]
HIP = np.array([(1010, 146, -106, 96), (985, 152, -105, 105), (957, 156.5, -104.5, 113.5), (937, 162, -103, 117), (902, 168, -100.5, 116), (880, 170, -99, 110), (850, 170, -98, 98)], float)
_h = [curve(HIP[:, 0], HIP[:, k]) for k in range(1, 4)]
CROTCH = 872.0


def leg_center(z):
    return np.array([float(_l[0](z)), float((_l[2](z) + _l[3](z)) / 2)])


def leg_sdf(p):
    z = p[:, 2]
    x = np.abs(p[:, 0])
    cx, hw, yf, yb = (f(z) for f in _l)
    q = np.stack([x, p[:, 1], z], 1)
    cy = (yf + yb) / 2
    return section(q, z, cx, cy, hw, cy - yf, yb - cy, 2.12)


def jeans_sdf(p):
    z = p[:, 2]
    hw, yf, yb = (f(z) for f in _h)
    cy = (yf + yb) / 2 + 6
    hip = section(p, z, 0, cy, hw, cy - yf, yb - cy, 2.3)
    # 臀部の丸みと、前後の中央の谷
    q = np.stack([np.abs(p[:, 0]), p[:, 1], z], 1)
    but = ellipsoid(q, (66, 52, 906), (76, 66, 62))
    hip = smin(hip, but, 26)
    hip = smin(hip, 12 + 0 * z, 1) if False else hip
    cut = CROTCH + 14 * np.clip(np.abs(p[:, 1]) / 90, 0, 1) - z        # 股より下は脚だけ
    hip = np.maximum(hip, cut)
    legs = leg_sdf(p)
    d = smin(hip, legs, lerp(16, 3, smoothstep(70, 125, np.abs(p[:, 0]))))
    # シャツの裾より上は、必ずシャツの内側へ収める
    return np.maximum(d, torso_sdf(p, bust=False) + 7 - 60 * smoothstep(957, 938, z))


JEAN_FOLDS = []
for _s in (1, -1):
    JEAN_FOLDS += [
        # 股から放射する皺
        ([(8 * _s, 884), (40 * _s, 890), (82 * _s, 906)], 6, 1.8, 1), ([(6 * _s, 872), (44 * _s, 868), (92 * _s, 876)], 7, 1.7, 1),
        ([(12 * _s, 858), (48 * _s, 846), (88 * _s, 846)], 7, 1.3, 1), ([(140 * _s, 930), (104 * _s, 918), (66 * _s, 912)], 6, 1.3, 1),
        # 膝
        ([(30 * _s, 612), (66 * _s, 604), (112 * _s, 616)], 6, 1.6, 1), ([(24 * _s, 588), (62 * _s, 576), (108 * _s, 590)], 6, 2.1, 1),
        ([(28 * _s, 562), (72 * _s, 552), (114 * _s, 566)], 6, 2.3, 1), ([(32 * _s, 540), (80 * _s, 530), (120 * _s, 542)], 6, 1.8, 1),
        ([(26 * _s, 606), (70 * _s, 598), (116 * _s, 610)], 6, 2.4, 0), ([(26 * _s, 584), (66 * _s, 574), (114 * _s, 586)], 6, 2.8, 0),
        ([(28 * _s, 560), (72 * _s, 550), (116 * _s, 562)], 6, 2.8, 0), ([(30 * _s, 536), (76 * _s, 528), (118 * _s, 538)], 6, 2.0, 0),
        # 臀部の下
        ([(14 * _s, 862), (60 * _s, 848), (120 * _s, 860)], 6, 2.2, 0), ([(20 * _s, 842), (66 * _s, 830), (110 * _s, 838)], 7, 1.3, 0),
        # 足首
        ([(58 * _s, 190), (88 * _s, 180), (118 * _s, 188)], 5.5, 1.9, 1), ([(56 * _s, 168), (92 * _s, 158), (118 * _s, 170)], 5.5, 2.1, 1), ([(58 * _s, 148), (84 * _s, 142), (116 * _s, 150)], 5, 1.6, 1),
        ([(58 * _s, 194), (88 * _s, 184), (118 * _s, 192)], 5.5, 1.9, 0), ([(56 * _s, 170), (90 * _s, 160), (118 * _s, 172)], 5.5, 2.1, 0),
    ]


def jeans_height(P):
    h = np.zeros(P.shape[:-1])
    for pts, w, a, fr in JEAN_FOLDS:
        h += _fold(P - np.array([0, 24, 0]) * np.ones(3), pts, w, a, fr)
    return h


def jeans_mesh():
    N, M = 80, 10                       # 腰まわりの列数、股の橋渡しの分割
    th = np.linspace(-np.pi, np.pi, N, endpoint=False)          # 0=正面, +=本人の左
    s, c = np.sin(th), np.cos(th)
    zs = np.array([992, 980, 968, 956, 945, 934, 923, 912, 901, 890, 880])
    rows = []
    for z in zs:
        hw, yf, yb = (float(f(z)) for f in _h)
        cy = (yf + yb) / 2 + 6
        n = 2.3
        q = (np.abs(s) ** n + np.abs(c) ** n) ** (-1 / n)
        # 前後の中央は股へ向かって下がる
        dip = -8 * smoothstep(930, 880, z) * np.exp(-(s / .35) ** 2)
        rows.append(np.stack([hw * s * q, cy + np.where(c > 0, -(cy - yf), yb - cy) * np.abs(c) * q, z + dip], 1))
    V = np.array(rows).reshape(-1, 3)
    nr = len(zs)
    idx = np.arange(nr * N).reshape(nr, N)
    F = grid_faces(nr, N, wrap=True)
    j0, jb = N // 2, 0                                              # 正面中央、背面中央
    a, b = V[idx[-1, j0]], V[idx[-1, jb]]
    t = np.linspace(0, 1, M + 1)[1:-1]
    bridge = np.stack([0 * t, lerp(a[1], b[1], t) * (1 - .10 * np.sin(t * np.pi)), lerp(a[2], b[2], t) - 16 * np.sin(t * np.pi) ** .6], 1)
    bi = np.arange(len(V), len(V) + M - 1)
    V = np.vstack([V, bridge])
    legs = {}
    lz = np.concatenate([np.linspace(858, 640, 15), np.linspace(626, 505, 13), np.linspace(490, 215, 18), np.linspace(202, 127, 8)])
    for sg in (1, -1):
        # 脚の輪: 正面中央 → 外側 → 背面中央 → 股の橋 → 正面
        if sg > 0:
            outer = [idx[-1, (j0 + k) % N] for k in range(N // 2 + 1)]
        else:
            outer = [idx[-1, (j0 - k) % N] for k in range(N // 2 + 1)]
        ring0 = np.array(outer + list(bi[::-1]))
        m = len(ring0)
        P0 = V[ring0]
        c0 = np.array([sg * 86.0, 5])
        phi0 = np.unwrap(np.arctan2(P0[:, 0] - c0[0], -(P0[:, 1] - c0[1])))
        # 下の輪では角度を均等に近づける
        even = np.linspace(phi0[0], phi0[0] + sg * 2 * np.pi * (m - 1) / m, m)
        off = (phi0 - even).mean(); even = even + off
        R = [ring0]
        for k, z in enumerate(lz):
            w = smoothstep(0, 9, k + 1)
            ph = lerp(phi0, even, w)
            cx, hw, yf, yb = (float(f(z)) for f in _l)
            cy = (yf + yb) / 2; n = 2.12
            ss, cc = np.sin(ph), np.cos(ph)
            q = (np.abs(ss) ** n + np.abs(cc) ** n) ** (-1 / n)
            P = np.stack([sg * cx + hw * ss * q, cy + np.where(cc > 0, -(cy - yf), yb - cy) * np.abs(cc) * q, z + 0 * ss], 1)
            V = np.vstack([V, P]); R.append(np.arange(len(V) - m, len(V)))
        R = np.array(R); legs[sg] = R
        for i in range(len(R) - 1):
            for j in range(m):
                k = (j + 1) % m
                F.append((R[i, j], R[i + 1, j], R[i + 1, k], R[i, k]))
    fixed = np.zeros(len(V), bool)
    V[idx[0]] = project_plane(jeans_sdf, V[idx[0]], np.array([0, 0, 1.0]), 992)
    fixed[idx[0]] = True
    for sg in (1, -1):
        r = legs[sg][-1]; V[r] = project_plane(leg_sdf, V[r], np.array([0, 0, 1.0]), 127); fixed[r] = True
    keep = np.ones(len(V))
    V = relax(V, F, jeans_sdf, fixed, iters=26, amount=.5)
    # UV と位置マップ: 腰は上 22%、脚は左右
    u = np.linspace(0, 1, N + 1); v = np.linspace(.995, .79, nr)
    UV = grid_uv(nr, N, True, u, v)
    G = V[idx]
    maps = [dict(P=np.concatenate([G, G[:, :1]], 1)[::-1], u=u, v=v[::-1])]
    for sg, u0 in ((1, 0.0), (-1, .5)):
        R = legs[sg]; m = R.shape[1]
        us = u0 + .003 + np.linspace(0, .494, m + 1)
        L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(V[R].mean(1), axis=0), axis=1))])
        vs = lerp(.775, .004, L / L[-1])
        for i in range(len(R) - 1):
            for j in range(m):
                UV.append([(us[j], vs[i]), (us[j], vs[i + 1]), (us[j + 1], vs[i + 1]), (us[j + 1], vs[i])])
        G = V[R]
        maps.append(dict(P=np.concatenate([G, G[:, :1]], 1)[::-1], u=us, v=vs[::-1]))
    F, UV = orient_parts(V, F, UV, (nr - 1) * N, jeans_sdf)
    n = vertex_normals(V, F)
    V = V + n * (jeans_height(V) * .8)[:, None] * (~fixed)[:, None]
    n = vertex_normals(V, F)
    M_ = Mesh("Akane_Jeans")
    M_.add(V * MM, F, uv=UV, color=np.ones((len(V), 3)), tag="cloth")
    for sg in (1, -1):                                              # 裾の厚み
        loop, prev = legs[sg][-1], legs[sg][-2]
        P = V[loop]; k = len(loop)
        W = np.vstack([P, P - n[loop] * 1.9, V[prev] - n[prev] * 2.6])
        fw = grid_faces(3, k, wrap=True)
        Nf = vertex_normals(W, fw)
        if ((W[k:2 * k] - P.mean(0)) * Nf[k:2 * k]).sum() > 0:
            fw = [f[::-1] for f in fw]
        cc = np.vstack([np.ones((k, 3)), np.full((k, 3), .7), np.full((k, 3), .4)])
        M_.add(W * MM, fw, uv=np.tile([[.25, .782]], (3 * k, 1)), color=cc, tag=f"hem{sg}")
    return M_, maps, dict(idx=idx, legs=legs, V=V)


def paint_jeans(maps, out, nout, size=1536):
    P, ow = position_map(maps, size)
    ok = ow >= 0
    P = np.where(np.isnan(P), 0, P)
    x, y, z = P[..., 0], P[..., 1], P[..., 2]
    ax = np.abs(x)
    h = jeans_height(P)
    c = Canvas(size, size, "#454b63")
    r = np.random.default_rng(5)
    # デニムの縦糸のむら
    from scipy.ndimage import gaussian_filter
    slub = gaussian_filter(r.standard_normal((size, size)), (26, .7), mode="wrap"); slub /= slub.std()
    slub2 = gaussian_filter(r.standard_normal((size, size)), (.7, 20), mode="wrap"); slub2 /= slub2.std()
    twill = np.sin((np.arange(size)[None] + np.arange(size)[:, None]) * 1.9)
    c.a += (slub * .012 + slub2 * .008 + twill * .006)[..., None] * [1, 1, 1.05]
    cx = _l[0](z); cy = (_l[2](z) + _l[3](z)) / 2
    leg = smoothstep(906, 846, z)                                      # 腰と脚の境目に段差を出さない
    phi = np.arctan2(ax - cx, -(y - cy))                              # 0 = 前, +90 = 外側
    # 太ももと膝の色落ち
    fr = smoothstep(.1, .9, np.cos(phi)) * leg
    c.mix("#626a86", .34 * fr * blob(z, z * 0, 745, 0, 130, 1))
    c.mix("#5e6682", .24 * fr * blob(z, z * 0, 470, 0, 90, 1))
    c.mix("#59617c", .24 * smoothstep(-.1, -.8, np.cos(phi)) * leg * blob(z, z * 0, 760, 0, 90, 1))
    c.mix("#2c3046", .55 * smoothstep(.80, 1.0, np.abs(np.sin(phi))) * leg)
    c.mix("#2a2e44", .45 * smoothstep(40, 6, ax) * blob(z, z * 0, 868, 0, 46, 1))
    c.mix("#2b2f45", .35 * smoothstep(220, 130, z))
    c.mix("#5e6681", .35 * (y > 30) * blob(ax, z, 82, 912, 44, 34))
    # 皺
    sv = np.maximum(np.linalg.norm(np.gradient(P, axis=0), axis=2), .05)
    gz = np.gradient(h, axis=0) / sv
    c.mix("#23273b", .75 * smoothstep(.06, .62, gz))
    c.mix("#7a84a2", .42 * smoothstep(.08, .62, -gz))
    # ステッチ
    st, dk = "#a5794f", "#262a3e"
    def dash(t, f=1.35):
        return smoothstep(-.5, .1, np.sin(t * f))
    rad = np.hypot(ax - cx, y - cy)
    for a0, both in ((np.pi / 2, 1), (-np.pi / 2, 0)):
        d = (np.angle(np.exp(1j * (phi - a0)))) * rad
        on = (z < (940 if both else 850)) * (np.abs(d) < 12)
        c.mix(dk, .8 * on * smoothstep(1.5, .5, np.abs(d)))
        c.mix(st, .85 * on * dash(z) * smoothstep(1.0, .35, np.abs(d - 3.0)))
        if both:
            c.mix(st, .85 * on * dash(z) * smoothstep(1.0, .35, np.abs(d + 3.0)))
    # 前中心、比翼、前ポケット
    front, back = y < -40, y > 40
    c.mix(dk, .85 * front * smoothstep(1.6, .5, ax) * (z > 868))
    fly = stroke(x, z, spline([(22, 985), (22, 930), (17, 908), (4, 894)], 14), 1.5, .5)
    c.mix(st, .85 * front * fly * dash(z + x, 1.2))
    fly = stroke(x, z, spline([(26, 985), (26, 929), (20, 904), (5, 889)], 14), 1.5, .5)
    c.mix(st, .85 * front * fly * dash(z + x, 1.2))
    for off in (0, 4.5):
        pk = stroke(ax, z, spline([(92, 985), (98, 962), (118, 944 - off), (152, 936 - off)], 14), 1.5, .5)
        c.mix(st, .85 * (y < 20) * pk * dash(ax, 1.2))
    pk = stroke(ax, z, spline([(90, 985), (95.5, 963), (116.5, 947), (152, 939.5)], 14), 1.6, .8)
    c.mix(dk, .7 * (y < 20) * pk)
    # 後ろポケット
    pent = np.array([(44, 962), (140, 960), (143, 893), (98, 868), (53, 892), (44, 962)], float)
    inner = np.array([(48.5, 957.5), (135.5, 955.5), (138, 896), (98, 873.6), (57, 895), (48.5, 957.5)], float)
    from matplotlib.path import Path as _P
    ins = _P(pent).contains_points(np.stack([ax.ravel(), z.ravel()], 1)).reshape(ax.shape) & back
    c.mix("#535b77", .35 * ins)
    c.mix(dk, .9 * back * stroke(ax, z, pent, 1.9, .5))
    for q in (inner, inner * [1, 1] + np.array([(3.6, -3.6), (-3.6, -3.6), (-3.8, 2.2), (0, 4.2), (3.6, 2.2), (3.6, -3.6)])):
        c.mix(st, .85 * back * stroke(ax, z, q, 1.5, .5) * dash(ax + z, 1.2))
    h = h + .9 * ins
    c.mix(dk, .85 * back * smoothstep(1.6, .5, ax) * (z > 868))
    c.mix(st, .8 * back * dash(z) * smoothstep(1.0, .35, np.abs(x - 3.6)) * (z > 878))
    yoke = np.interp(ax, [0, 160], [966, 982])
    # 裾
    c.mix(st, .85 * dash(phi * 40, 1.0) * smoothstep(1.1, .4, np.abs(z - 141)))
    c.mix("#2c3046", .6 * smoothstep(143, 139, z) * .5)
    h = h + .8 * smoothstep(143, 140, z) * leg
    # 帯状の余白
    vv = ((np.arange(size) + .5) / size)
    c.a[(vv > .777) & (vv < .788)] = srgb("#353a50")
    nm = normal_map(np.where(ok, h, 0), P)
    nm[~ok] = [.5, .5, 1]
    nm[(vv > .777) & (vv < .788)] = [.5, .5, 1]
    c.save(out); save_rgb(nm, nout)


# ------------------------------------------------------------------ 足首と靴
SHOE = np.array([  # y, 中心のずれ x, 半幅, 上面の高さ
    (-146, 4, 9, 44), (-141, 4, 21, 52), (-131, 4, 31.5, 57), (-115, 3.5, 40, 61.5), (-95, 2.5, 45.5, 67), (-72, 1.5, 48, 76), (-50, 0, 47, 88),
    (-28, -1, 44.5, 103), (-8, -1.5, 41.5, 119), (8, -1.5, 39.5, 126), (26, -1, 38, 112), (46, 0, 37.5, 103), (66, 0, 36.5, 102), (84, 0, 33.5, 106),
    (97, 0, 27, 106), (105, 0, 18, 98), (109, 0, 9, 84)], float)
_s = [curve(SHOE[:, 0], SHOE[:, k]) for k in (1, 2, 3)]
FOOT_X = 88.0
SOLE_H = 32.0


def shoe_mesh(side):
    """靴 1 足。甲は「かかと→つま先」に断面を並べた格子、底は別の帯"""
    m = Mesh("shoe")
    ys = np.concatenate([np.linspace(109, 92, 5), np.linspace(84, 12, 11), np.linspace(4, -112, 17), np.linspace(-119, -146, 7)])
    na = 24
    a = np.linspace(0, np.pi, na + 1)
    G = []
    for y in ys:
        cx, w, h = (float(f(y)) for f in _s)
        ex = lerp(.62, .82, smoothstep(-60, 10, y))
        x = np.cos(a); z = np.sin(a)
        X = np.sign(x) * np.abs(x) ** .80 * w
        Z = SOLE_H - 6 + (h - SOLE_H + 6) * np.abs(z) ** ex
        # 側面は底から少し立ち上がってから甲へ入る
        # 履き口: 足首の楕円の内側を沈める
        r = np.hypot(X / 28, (y - 44) / 36)
        Z = Z - 40 * smoothstep(1.0, .66, r) * (z > .35)
        G.append(np.stack([cx + X, np.full_like(X, y), Z], 1))
    # かかととつま先を閉じる
    def cap(row, dy):
        q = row.mean(0) + (row - row.mean(0)) * [.04, 1, 1]
        return q + [0, dy, 0]
    G = [cap(G[0], 1.6)] + G + [cap(G[-1], -1.6)]
    G = np.array(G)
    nr, nc = G.shape[:2]
    F = grid_faces(nr, nc)
    u = np.linspace(0, .62, nc); v = np.linspace(0, 1, nr)
    uv = np.stack([np.tile(u, nr), np.repeat(v, nc)], 1)
    V = G.reshape(-1, 3)
    n = vertex_normals(V, F)
    if n[nr // 2 * nc + nc // 2, 2] < 0:
        F = [f[::-1] for f in F]
    m.add(V, F, uv=uv, tag="upper")
    # 底: 外形をわずかに広げた帯
    k = 64
    lo = [( _s[0](y) + s_ * _s[1](y), y) for s_, seq in ((1, ys), (-1, ys[::-1])) for y in seq]
    O = spline(np.array([(float(p[0]), float(p[1])) for p in lo]), k, closed=True)
    cen = O.mean(0)
    d = np.gradient(np.vstack([O[-1:], O, O[:1]]), axis=0)[1:-1]
    nn = unit(np.stack([d[:, 1], -d[:, 0]], 1))
    if ((O - cen) * nn).sum() < 0:
        nn = -nn
    prof = [(-3, SOLE_H - 5), (1.6, SOLE_H + 1.5), (3.6, SOLE_H - 1), (4.4, 24), (4.6, 10), (3.4, 2.4), (0, 0), (-14, 0)]
    W, cc = [], []
    for q, zz in prof:
        lift = 5.0 * smoothstep(-95, -150, O[:, 1]) * (zz < 20)
        W.append(np.column_stack([O + nn * q, np.full(k, zz) + lift])); cc.append(np.full((k, 3), .96 if zz > 8 else .74))
    fw = grid_faces(len(prof), k, wrap=True)
    W = np.array(W).reshape(-1, 3)
    Nf = vertex_normals(W, fw)
    if (Nf[3 * k:4 * k, :2] * nn).sum() < 0:
        fw = [f[::-1] for f in fw]
    fw.append(tuple(range((len(prof) - 1) * k, len(prof) * k)))
    if np.cross(W[fw[-1][8]] - W[fw[-1][0]], W[fw[-1][16]] - W[fw[-1][0]])[2] > 0:
        fw[-1] = fw[-1][::-1]
    uvs = np.stack([np.tile(np.linspace(.66, .99, k), len(prof)), np.repeat(np.linspace(.98, .55, len(prof)), k)], 1)
    m.add(W, fw, uv=uvs, color=np.vstack(cc), tag="sole")
    # 靴紐
    def surf(x, y, lift):
        cx, w, h = (float(f(y)) for f in _s)
        s_ = np.clip(np.abs((x - cx) / w), 0, .98)
        c_ = s_ ** (1 / .80)
        zz = np.sqrt(np.maximum(1 - c_ ** 2, 0))
        ex = lerp(.62, .82, smoothstep(-60, 10, y))
        return np.array([x, y, SOLE_H - 6 + (h - SOLE_H + 6) * zz ** ex + lift])
    lace = "#f4f1f1"
    rows = np.linspace(-58, 2, 5)
    for i, y in enumerate(rows):
        w = lerp(17, 14, i / 4)
        for sg in (1, -1):
            y2 = y + 13.5 if i < 4 else y + 6
            pts = [surf(-1.5 + sg * lerp(-w, w, t), lerp(y, y2, t), 2.0 + 2.2 * np.sin(np.pi * t) + (1.0 if sg > 0 else 0)) for t in np.linspace(0, 1, 9)]
            VV, FF, uu = tube(np.array(pts), np.tile([2.6, 1.2], (9, 1)), 6)
            m.add(VV, FF, uv=np.tile([[.8, .9]], (len(VV), 1)), color=np.tile([1.04, 1.02, 1.03], (len(VV), 1)), tag=f"lace{i}{sg}")
    top = surf(-1.5, 5, 5.0)
    for sg in (1, -1):                                                 # 蝶結び
        loop = spline(np.array([top, top + [sg * 9, -3, 4], top + [sg * 21, -8, -3], top + [sg * 23, -15, -12], top + [sg * 12, -10, -5], top + [sg * 2, -2, 1]]), 18)
        VV, FF, uu = tube(loop, np.tile([2.2, 1.1], (18, 1)), 6)
        m.add(VV, FF, uv=np.tile([[.8, .9]], (len(VV), 1)), color=np.tile([1.04, 1.02, 1.03], (len(VV), 1)))
        tail = spline(np.array([top, top + [sg * 7, -8, 0], top + [sg * 15, -20, -11], top + [sg * 17, -31, -21]]), 12)
        VV, FF, uu = tube(tail, np.tile([2.0, 1.1], (12, 1)), 6)
        m.add(VV, FF, uv=np.tile([[.8, .9]], (len(VV), 1)), color=np.tile([1.02, 1.0, 1.01], (len(VV), 1)))
    # 履き口のパッド
    a = np.linspace(0, 2 * np.pi, 28, endpoint=False)
    y = 44 + 37 * np.cos(a); x = 28.5 * np.sin(a)
    ring = np.array([surf(p, q, 1.5) for p, q in zip(x, y)])                # 履き口の縁に沿わせる
    T, S_, N_ = frames(np.vstack([ring[-1:], ring, ring[:1]]), np.array([0, 0, 1.0]) * np.ones((30, 1)))
    b = np.linspace(0, 2 * np.pi, 8, endpoint=False)
    R = (ring[:, None] + S_[1:-1, None] * (np.cos(b)[None, :, None] * 4.0) + N_[1:-1, None] * (np.sin(b)[None, :, None] * 4.6))
    VV = R.reshape(-1, 3)
    FF = grid_faces(28, 8, wrap=True) + [(27 * 8 + j, 27 * 8 + (j + 1) % 8, (j + 1) % 8, j) for j in range(8)]
    N2 = vertex_normals(VV, FF)
    if ((VV - np.repeat(ring, 8, 0)) * N2).sum() < 0:
        FF = [f[::-1] for f in FF]
    m.add(VV, FF, uv=np.tile([[.8, .9]], (len(VV), 1)), color=np.tile([1.0, .98, .99], (len(VV), 1)), tag="collar")
    # 舌革
    ty = np.linspace(-14, 13, 6); tx = np.linspace(-1, 1, 7)
    X, Y = np.meshgrid(tx, ty)
    Zt = np.interp(Y, [-14, 0, 13], [116, 129, 137]) - 4.5 * X ** 2
    VV = np.stack([-1.5 + X * 17, Y - 2, Zt], -1).reshape(-1, 3)
    FF = grid_faces(6, 7)
    back = VV - [0, -2.0, 3.4]
    nn_ = vertex_normals(VV, FF)
    if nn_[:, 2].mean() < 0:
        FF = [f[::-1] for f in FF]
    m.add(np.vstack([VV, back]), FF + [tuple(i + 42 for i in f[::-1]) for f in FF], uv=np.tile([[.8, .9]], (84, 1)), color=np.tile([1.0, .98, .99], (84, 1)), tag="tongue")
    # 足の向き: つま先をわずかに外へ
    V = m.V @ rot("z", 4.0).T
    V[:, 0] = V[:, 0] * side + FOOT_X * side
    m.V = V
    if side < 0:
        m.F = [f[::-1] for f in m.F]; m.UV = [q[::-1] for q in m.UV]
    return m


def shoes():
    M_ = Mesh("Akane_Shoes")
    for side in (1, -1):
        s = shoe_mesh(side)
        s.V = s.V * MM
        s.tag = {f"{k}_{'L' if side > 0 else 'R'}": v for k, v in s.tag.items()}
        M_.merge(s)
    # 足首
    A = Mesh("Akane_Ankles")
    for side in (1, -1):
        zs = np.linspace(168, 66, 9)
        P = np.stack([np.full(9, FOOT_X * side), np.interp(zs, [66, 100, 168], [44, 47, 50]), zs], 1)
        R = np.stack([np.interp(zs, [66, 100, 168], [27, 25.5, 28]), np.interp(zs, [66, 100, 168], [37, 33, 36])], 1)
        V, F, uv = tube(P, R, 20, up=np.array([0, 1.0, 0]))
        A.add(V * MM, F, uv=uv, color=np.tile(lerp(srgb("#e2ada0"), np.ones(3), smoothstep(128, 104, V[:, 2])[:, None] * .9), (1, 1)), tag="L" if side > 0 else "R")
    return M_, A


def paint_shoe(out, s=768):
    u, v = np.meshgrid((np.arange(s) + .5) / s, (np.arange(s) + .5) / s)
    c = Canvas(s, s, "#f4f0f0")
    up = u < .63
    a = u / .62                                    # 0..1 = 外側→甲→内側
    y = v * 40                                     # 行番号
    mid = np.abs(a - .5)
    line = "#a99aa0"
    ln = lambda d, w=.004: smoothstep(w, w * .3, np.abs(d))
    # つま先の切り替え、紐を通す部分、かかと
    toe = 32.4 - 9 * np.clip(mid * 2, 0, 1) ** 2.2
    c.mix(line, .85 * up * ln((y - toe) / 40, .0035)); c.mix(line, .5 * up * ln((y - toe - .55) / 40, .002))
    c.mix("#e2d9dc", .5 * up * smoothstep(0, 1.6, y - toe) * smoothstep(3.2, 1.0, y - toe))
    stay = np.interp(y, [14, 17, 25, 27.6], [.17, .155, .15, .0])
    c.mix(line, .85 * up * ln(mid - stay, .0045) * (y > 14) * (y < 27.6))
    c.mix("#eae2e6", .6 * up * (mid < stay) * (y > 15) * (y < 27.2))
    heel = 6.6 + 5 * (mid * 2) ** 2
    c.mix(line, .85 * up * ln((y - heel) / 40, .0035) * (mid > .1))
    for sg in (-1, 1):
        d = (a - .5) - sg * np.interp(y, [6, 22], [.40, .24])
        c.mix(line, .6 * up * ln(d, .004) * (y > 8) * (y < 23))
    c.mix("#cfc3c9", .55 * up * smoothstep(.40, .5, mid))
    c.mix("#dcd2d7", .4 * up * smoothstep(6, 2, y))
    # 底
    so = u > .64
    c.mix("#efeaea", so)
    c.mix(line, .8 * so * ln(v - .835, .004)); c.mix("#d3c8cd", .5 * so * smoothstep(.76, .62, v))
    c.a += noise(s, s, 1, 9)[..., None] * .004
    return c.save(out)
