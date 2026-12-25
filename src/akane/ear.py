"""耳。部品シート（正面を向いた右耳）の線をなぞった 2 次元の輪郭から、高さの場を作ってメッシュにする。

座標はシートの px（1 px = K mm）。左が後ろ、上が上。XY ツールと同じ「先に 2 次元、奥行きは後」の作り方。
"""
import numpy as np
from scipy.ndimage import gaussian_filter, map_coordinates
from .core import *
from .params import P as FP

K = .2154
X0, Y0, NX, NY = 25, 480, 185, 270                     # 高さの場の範囲 (px)
SS = 3                                                 # 1px あたりの格子
OUTLINE = [(105, 491), (125, 496), (150, 511), (170, 533), (185, 555), (194, 580), (190, 605), (186, 630), (186, 660), (185, 685), (182, 705), (178, 722),
           (170, 733), (157, 738), (142, 734), (125, 724), (108, 706), (92, 688), (76, 672), (62, 650), (52, 625), (43, 600), (38.5, 572), (42, 545), (50, 522),
           (62, 505), (80, 495)]
# 耳輪の内側の縁（濃い線）
HELIX_IN = [(57, 604), (53, 588), (52, 573), (53, 560), (58, 545), (66, 530), (78, 521), (95, 517.5), (112, 521), (130, 533), (148, 549), (160, 562), (164.5, 575), (161, 588), (152, 598), (141, 607)]
SCAPHA = [(66, 530), (60, 552), (58, 575), (61, 600), (66, 620)]                     # 耳輪と対耳輪の間の溝
ANTI = [(158, 668), (147, 658), (136, 653), (120, 652), (104, 650), (90, 642), (80, 628), (76, 610), (78, 588), (84, 568), (91, 552), (97, 543)]
CRUS = [(84, 582), (98, 574), (118, 568), (138, 566), (152, 566)]                    # 対耳輪の下脚
CONCHA = [(158, 572), (140, 578), (122, 584), (110, 590), (101, 600), (97, 612), (99, 625), (106, 637), (115, 645), (127, 648), (138, 650), (147, 656), (155, 667),
          (161, 674), (167, 674), (170, 667), (166, 656), (159, 647), (156, 637), (158, 625), (160, 613), (157, 603), (161, 588), (164.5, 577)]
LINES = [  # 線画: (点列, 太さ, 濃さ)
    (HELIX_IN[2:], [.4, 1.5, 2.2, 2.4, 2.2, 1.6, .9, .2], .95), ([(158, 572), (140, 578), (122, 584), (110, 590), (101, 600), (97, 612), (98, 624), (105, 638)], [.2, 1.5, 1.9, 1.7, 1.2, .3], .85),
    ([(103, 645), (118, 648), (132, 648), (144, 653), (153, 664), (160, 673), (167, 674), (170, 666), (166, 656), (159, 647), (156, 636), (158, 625), (162, 616), (159, 610)], [.3, 1.2, 1.7, 1.9, 1.9, 1.4, .3], .85),
    ([(67, 612), (70, 632), (80, 648), (96, 661), (112, 668)], [.2, 1.1, .9, .2], .45), ([(150, 600), (140, 607)], [1.0, .2], .5),
]


def field():
    """高さ (mm) と、影の濃さ 0..1 の 2 枚を返す"""
    from skimage.draw import polygon
    H = np.zeros((NY * SS, NX * SS))
    yy, xx = np.mgrid[0:NY * SS, 0:NX * SS]
    x, y = X0 + (xx + .5) / SS, Y0 + (yy + .5) / SS

    def mask(pts, sig):
        q = spline(np.array(pts, float), 220, closed=True)
        m = np.zeros_like(H); r, c = polygon((q[:, 1] - Y0) * SS, (q[:, 0] - X0) * SS, H.shape); m[r, c] = 1
        return gaussian_filter(m, sig * SS) if sig else m

    def dist(pts, n=160):
        q = spline(np.array(pts, float), n)
        d = np.full(H.shape, 1e9); t = np.zeros(H.shape)
        for k, (a, b) in enumerate(q):
            e = (x - a) ** 2 + (y - b) ** 2; s = e < d; d[s] = e[s]; t[s] = k / (n - 1)
        return np.sqrt(d), t

    inner = HELIX_IN + [(125, 625), (90, 640)]                                     # 耳輪の内側（溝の底になる範囲）
    basin = np.maximum(mask(inner, 2.2), mask(CONCHA, 1.8))
    out = mask(OUTLINE, 0)
    from scipy.ndimage import distance_transform_edt
    edge = distance_transform_edt(out) / SS                                          # 外周からの距離 px
    h = 3.2 * np.sqrt(np.clip(1 - (1 - np.clip(edge / 13, 0, 1)) ** 2, 0, 1))          # 縁の丸み
    h = h - 1.0 * smoothstep(13, 34, edge)
    front = smoothstep(168, 192, x) * smoothstep(545, 575, y)                         # 前側は頬へなだらかに下りる
    h = h - 2.6 * front
    h = h - 4.6 * basin
    d, t = dist(ANTI); w = curve([0, .2, .45, .75, 1], [7, 8, 9, 10, 13])(t)
    h = h + curve([0, .12, .3, .6, .9, 1], [1.0, 2.2, 1.9, 3.8, 3.4, 1.6])(t) * np.exp(-(d / w) ** 2)
    d, t = dist(CRUS); h = h + curve([0, .3, 1], [.8, 2.6, .2])(t) * np.exp(-(d / 7.5) ** 2)
    d, t = dist(SCAPHA); h = h - .9 * np.exp(-(d / 5) ** 2)
    con = mask(CONCHA, 1.8)
    h = h - (4.6 + 2.2 * blob_(x, y, 126, 606, 26, 24)) * con
    h = h + 2.6 * np.exp(-(dist([(160, 598), (146, 605), (132, 610)])[0] / 8) ** 2)       # 耳輪脚
    h = h + 2.4 * blob_(x, y, 170, 628, 10, 15) + 1.0 * blob_(x, y, 136, 658, 12, 8)      # 耳珠・対珠
    h = h + 2.2 * blob_(x, y, 150, 708, 26, 22)                                         # 耳たぶ
    # 影: まわりより低い所ほど濃い
    occ = np.clip((gaussian_filter(h, 7 * SS) - gaussian_filter(h, 1.0 * SS)) / 3.6, 0, 1)
    occ = np.clip(occ + .55 * con * smoothstep(640, 575, y) + .35 * basin * smoothstep(570, 520, y), 0, 1)
    return h, occ, (x, y)


def blob_(x, y, cx, cy, sx, sy):
    return np.exp(-((x - cx) / sx) ** 2 - ((y - cy) / sy) ** 2)


_F = None


def cached():
    global _F
    if _F is None:
        h, occ, xy = field()
        _F = (gaussian_filter(h, 1.4 * SS), occ, xy)
    return _F


def mesh(side, na=84, nr=30):
    """(V mm, F, UV(面の頂点ごと), 頂点カラー)"""
    h, _, _ = cached()
    O = spline(np.array(OUTLINE, float), na, closed=True)
    cen = np.array([118.0, 612.0])
    # 溝の多い中ほどから外周へ密に取る
    rho = np.concatenate([[.01], np.linspace(.09, .80, nr - 8), [.85, .895, .93, .96, .982, .995, 1.0]])
    G = cen + (O - cen) * rho[:, None, None]                                             # (環, 角度, xy)
    z = map_coordinates(h, [(G[..., 1] - Y0) * SS - .5, (G[..., 0] - X0) * SS - .5], order=1, mode="nearest")
    z[-1] = np.minimum(z[-1], .4)
    u = (157 - G[..., 0]) * K + 1.5; v = 27 - (G[..., 1] - 491) * K
    V = [np.stack([u, v, z], -1)]
    uv = [np.stack([(G[..., 0] - X0) / NX, 1 - (G[..., 1] - Y0) / NY], -1)]
    # 裏側: 縁を回り込み、付け根へすぼまる
    cu, cv = V[0][0].mean(0)[:2]
    for q, zz in ((.985, -1.0), (.94, -2.4), (.84, -4.0), (.68, -7.5), (.52, -12), (.42, -17)):
        P = V[0][len(rho) - 1].copy()
        P[:, 0] = cu + (P[:, 0] - cu) * q; P[:, 1] = cv + (P[:, 1] - cv) * q; P[:, 2] = zz
        V.append(P[None]); uv.append(np.tile([.03, .97], (1, na, 1)))
    V, uv = np.concatenate(V), np.concatenate(uv)
    n = len(V); V = V.reshape(-1, 3); uv = uv.reshape(-1, 2)
    F = grid_faces(n, na, wrap=True) + [tuple(range(na))]                                 # 中心をふさぐ
    a = np.radians(FP.ear_open)
    # 局所 (後ろ, 上, 外) → 頭部。後ろ側が外へ開く
    B = np.array([[np.sin(a), np.cos(a), 0], unit(np.array([.10, -.06, .99])), [np.cos(a), -np.sin(a), 0]])
    P = V @ B + np.array([69.0, 27.0, 1521.5])
    P[:, 0] *= side
    N = vertex_normals(P, F)
    if (N[(len(rho) - 6) * na:(len(rho) - 5) * na, 0] * side).sum() < 0:
        F = [f[::-1] for f in F]
    UV = [[tuple(uv[i]) for i in f] for f in F]
    c = np.ones((len(P), 3)); c[len(rho) * na:] = srgb("#ecc9bc")
    ow = np.ones(len(P)); ow[: (len(rho) - 5) * na] = 0                                  # 輪郭線は外周だけ。内側の線はテクスチャで描く
    return P, F, UV, c, ow


def paint(out, size=768):
    """耳の色。高さの場から影を、なぞった線から線画を描く"""
    from .paint import Canvas, stroke
    _, occ, _ = cached()
    H, W = size, int(size * NX / NY)
    v, u = np.mgrid[0:H, 0:W]
    x, y = X0 + (u + .5) / W * NX, Y0 + (1 - (v + .5) / H) * NY
    o = map_coordinates(occ, [(y - Y0) * SS - .5, (x - X0) * SS - .5], order=1, mode="nearest")
    c = Canvas(H, W, FP.skin)
    c.mix("#eeb7a6", .30 * (1 - blob_(x, y, 125, 600, 70, 95)))
    c.mix("#fff1ea", .55 * blob_(x, y, 135, 509, 26, 7) + .50 * blob_(x, y, 153, 707, 17, 11) + .40 * blob_(x, y, 172, 624, 7, 11) + .35 * blob_(x, y, 92, 558, 7, 14))
    c.mix("#dd9c8c", .80 * smoothstep(.05, .55, o)); c.mix("#b9675b", .75 * smoothstep(.40, 1.0, o))
    for pts, w, a in LINES:
        c.mix("#74312b", a * stroke(x, y, spline(np.array(pts, float), 40), w, 1.0))
    c.save(out)
