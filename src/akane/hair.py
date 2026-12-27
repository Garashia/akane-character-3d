"""工程 3: 髪。

1. 設定画の正面・側面シルエットから髪全体の外形（シェル）を復元する
2. 原画でトレースした毛束の線を、正面図・側面図の座標のままシェルへ投影する
3. 隙間を埋める内側の毛束と、輪郭の外へ跳ねる後れ毛を加える

毛束は 1 本ずつ独立した閉じたメッシュで、先端へ細くなる。
"""
import numpy as np
from scipy.ndimage import map_coordinates, spline_filter, gaussian_filter1d
from .core import *
from .head import C, Skull

RNG = np.random.default_rng(20261225)

# 髪の外形 (mm): 正中線は側面図、横は正面図の主要な塊の輪郭
SHELL_MID = [(-32, 1679), (-61, 1668), (-80, 1655), (-93, 1636), (-101, 1612), (-104, 1584), (-102, 1553), (-99, 1525), (-94, 1495),
             (20, 1686), (62, 1680), (97, 1664), (123, 1637), (142, 1605), (153, 1575), (157, 1543), (154, 1520),
             (134, 1497), (110, 1475), (94, 1450), (85, 1425)]
SHELL_SIDE = [(41, 10, 1672), (72, 20, 1652), (89, 28, 1634), (100, 36, 1615), (107, 42, 1598), (111, 46, 1580), (113.5, 50, 1562),
              (115, 52, 1545), (114.5, 54, 1527), (112, 55, 1510), (108, 56, 1494), (100, 57, 1477), (85, 58, 1457), (62, 58, 1434),
              # 顔の横（耳より前）は顔に沿わせる
              (84, -14, 1590), (86, -12, 1560), (82, -14, 1530), (74, -22, 1500), (60, -30, 1470),
              (64, -62, 1592), (66, -58, 1560), (63, -56, 1530), (55, -56, 1500), (36, -90, 1592), (37, -87, 1556), (35, -83, 1520),
              (60, -45, 1632), (38, -72, 1640), (30, -45, 1668), (72, -20, 1632),
              # 後ろ
              (96, 95, 1575), (92, 98, 1540), (84, 92, 1505), (60, 130, 1575), (58, 128, 1535), (52, 112, 1498),
              (74, 82, 1636), (45, 104, 1645), (66, 76, 1472), (40, 96, 1470), (46, 78, 1440), (24, 88, 1440)]

FRONT_U = 0.1764     # 正面シート拡大図 (h_front) の 1px あたり mm
SIDE_U = 0.2150      # 側面シート拡大図 (s_right) の 1px あたり mm


def fx(p):
    """正面拡大図の px → (x, z) mm"""
    p = np.asarray(p, float)
    return np.stack([(p[:, 0] - 868) * FRONT_U, 1447 + (1365 - p[:, 1]) * FRONT_U], 1)


def sx(p):
    """側面拡大図の px → (y, z) mm"""
    p = np.asarray(p, float)
    return np.stack([-101 + (1360 - p[:, 0]) * .217, 1447 + (1190 - p[:, 1]) * .2125], 1)


class Shell:
    def __init__(self, skull):
        self.sk = skull
        pts = [(0, y, z) for y, z in SHELL_MID]
        for x, y, z in SHELL_SIDE:
            pts += [(x, y, z), (-x, y, z)]
        d = np.array(pts, float) - C
        r = np.linalg.norm(d, axis=1)
        rbf = RBFInterpolator(d / r[:, None], r, kernel="thin_plate_spline", smoothing=1e-3)
        T, P = np.meshgrid(skull.th, skull.ph)
        self.tab = rbf(Skull.dir(T, P).reshape(-1, 3)).reshape(T.shape)
        self.tab = (self.tab + self.tab[:, ::-1]) / 2
        self.coef = spline_filter(self.tab, order=3, mode="nearest")

    def radius(self, d):
        th, ph = Skull.ang(d)
        i, j = (ph + 90) * 2, th + 180
        return map_coordinates(self.coef, [i, j], order=3, mode="nearest", prefilter=False)

    def R(self, d, q=1.0):
        """q=1 で髪の外形、q=0 で頭皮の 3 mm 上"""
        th, ph = Skull.ang(d)
        h = self.sk.radius(th, ph) + 3.0
        return h + (self.radius(d) - h) * q

    def at(self, d, q=1.0):
        d = unit(d)
        if d.ndim == 1:
            return self.at(d[None], q)[0]
        return C + d * self.R(d, q)[..., None]

    def normal(self, P):
        d = unit(np.asarray(P) - C)
        e = 1e-2
        a = unit(np.cross(d, [0.0, 0.0, 1.0]) + 1e-9)
        b = np.cross(d, a)
        A = self.at(d + a * e) - self.at(d - a * e)
        B = self.at(d + b * e) - self.at(d - b * e)
        n = unit(np.cross(A, B))
        return np.where((n * d).sum(-1, keepdims=True) < 0, -n, n)

    def cast(self, uv, axis, sign, q=1.0):
        """正面図 (axis=1) / 側面図 (axis=0) の座標をシェル面へ投影する"""
        uv = np.asarray(uv, float)
        q = np.broadcast_to(q, (len(uv),))
        k = [i for i in range(3) if i != axis]
        # 外形の外にある点は、縁の少し内側へ寄せる
        lo, hi = np.zeros(len(uv)), np.full(len(uv), 220.0)
        P = np.zeros((len(uv), 3)); P[:, k] = uv
        for _ in range(30):                         # まず輪郭内へ
            P[:, axis] = C[axis] + sign * .5
            d = P - C
            rr = np.linalg.norm(d, axis=1)
            lim = self.R(d, q) * .985
            over = rr > lim
            if not over.any():
                break
            P[over] = C + d[over] * (lim[over] / rr[over])[:, None]
        for _ in range(36):
            m = (lo + hi) / 2
            P[:, axis] = C[axis] + sign * m
            d = P - C
            inside = np.linalg.norm(d, axis=1) < self.R(d, q)
            lo = np.where(inside, m, lo); hi = np.where(inside, hi, m)
        return P


# ------------------------------------------------------------ 原画の毛束
# (線の座標, 最大幅 mm, 頭皮からの高さ q の始点→終点, 層)
FRONT = [
    # 中央の前髪。つむじから扇状に出て、毛先は眉間へ集まる
    ([(858, 160), (800, 260), (735, 420), (700, 600), (715, 720), (770, 820), (800, 888)], 11, (1, .96), 2),
    ([(860, 160), (820, 270), (775, 430), (750, 600), (760, 720), (800, 810), (852, 872)], 11, (1.02, 1.0), 3),
    ([(862, 160), (850, 280), (830, 440), (812, 600), (800, 720), (770, 810), (712, 884)], 12, (1.0, .97), 2),
    ([(865, 160), (880, 280), (880, 430), (868, 590), (845, 710), (805, 800), (745, 880)], 12, (1.03, 1.02), 3),
    ([(866, 160), (905, 270), (925, 420), (918, 580), (890, 700), (850, 790), (790, 868)], 11, (1.0, .98), 2),
    ([(868, 160), (930, 270), (965, 400), (972, 560), (950, 690), (905, 790), (842, 862)], 11, (1.02, 1.0), 3),
    ([(868, 160), (945, 280), (985, 420), (998, 580), (985, 700), (958, 790), (910, 858)], 8, (.98, .96), 1),
    ([(858, 165), (790, 270), (715, 430), (665, 600), (655, 720), (690, 800), (735, 850)], 10, (.98, .95), 1),
    # 左目側（画面左）の長い前髪
    ([(852, 160), (740, 270), (640, 420), (580, 590), (560, 740), (590, 850), (640, 905)], 12, (1.0, .92), 2),
    ([(850, 160), (710, 260), (600, 410), (535, 590), (510, 760), (530, 920), (580, 1005), (640, 1046)], 9, (1.02, .84), 3),
    ([(848, 160), (690, 250), (560, 400), (490, 600), (470, 780), (485, 940), (530, 1050), (606, 1122)], 16, (1.0, .80), 2),
    ([(846, 158), (670, 240), (530, 390), (455, 590), (440, 780), (448, 930), (474, 1010), (506, 1050)], 12, (1.02, .84), 3),
    ([(850, 160), (725, 265), (625, 420), (560, 600), (545, 730), (575, 800), (610, 830)], 7, (1.05, 1.0), 3),
    # 右目側（画面右）。額が三角に見える隙間を残す
    ([(870, 158), (985, 270), (1060, 400), (1100, 540), (1125, 660), (1135, 760)], 9, (1.0, .95), 2),
    ([(872, 156), (1010, 260), (1105, 390), (1160, 540), (1190, 690), (1195, 830), (1168, 950), (1098, 1055)], 13, (1.02, .84), 3),
    ([(872, 155), (1040, 250), (1150, 390), (1210, 560), (1240, 740), (1235, 900), (1206, 1030), (1130, 1125)], 14, (1.0, .80), 2),
    ([(874, 154), (1070, 240), (1190, 380), (1255, 560), (1280, 740), (1275, 880), (1250, 990)], 15, (1.02, .85), 3),
    ([(871, 158), (1000, 280), (1085, 420), (1130, 560), (1160, 700), (1175, 800)], 8, (1.05, 1.0), 3),
    ([(872, 156), (1025, 280), (1130, 440), (1175, 620), (1185, 760), (1160, 860)], 7, (1.06, .98), 4),
]
SIDE = [  # 側面図でのトレース。左右とも使い、少しずつ変える
    ([(1030, 122), (820, 78), (600, 120), (420, 250), (285, 430), (205, 640), (180, 800), (205, 940), (290, 1068)], 24, (1, 1), 2),
    ([(1030, 122), (840, 105), (650, 185), (490, 330), (360, 520), (290, 720), (290, 880), (340, 1020), (432, 1185)], 25, (1.0, .98), 3),
    ([(1032, 124), (880, 130), (725, 230), (575, 400), (460, 600), (405, 800), (420, 950), (475, 1090), (520, 1235)], 25, (1.0, .97), 2),
    ([(1035, 125), (930, 160), (800, 280), (670, 450), (555, 640), (495, 820), (500, 960), (545, 1110), (555, 1290)], 25, (1.01, .97), 3),
    ([(1040, 126), (965, 190), (855, 315), (745, 490), (640, 670), (565, 840), (560, 980), (590, 1120), (585, 1305)], 24, (1.0, .95), 2),
    ([(1045, 130), (985, 215), (895, 345), (800, 505), (705, 655), (610, 760), (505, 832)], 17, (1.03, 1.03), 4),
    ([(1050, 132), (1015, 235), (940, 385), (860, 540), (760, 675), (660, 752), (545, 785)], 17, (1.02, 1.05), 3),
    ([(1040, 130), (900, 260), (760, 480), (660, 700), (600, 880), (620, 1040), (700, 1180), (818, 1262)], 19, (.96, .80), 1),
    ([(1038, 130), (880, 260), (720, 480), (620, 700), (565, 880), (590, 1060), (640, 1200), (705, 1284)], 19, (.97, .85), 1),
    ([(1042, 130), (900, 280), (740, 500), (640, 690), (590, 860), (612, 1000), (690, 1085), (785, 1112)], 17, (.95, .84), 1),
    ([(1040, 130), (900, 270), (740, 500), (640, 720), (585, 900), (600, 990), (640, 1040), (700, 1060)], 16, (1.0, 1.0), 3),
    # 耳の前の長い毛束（顔に沿う）
    ([(1130, 176), (1020, 300), (950, 460), (905, 640), (885, 800), (900, 950), (940, 1080), (1000, 1185)], 18, (1.0, .42), 2),
    ([(1140, 178), (1045, 310), (975, 470), (930, 640), (915, 790), (930, 910), (962, 1010)], 13, (.98, .36), 1),
    # こめかみから耳の上へ流れる毛束
    ([(1165, 186), (1140, 350), (1090, 520), (1020, 655), (930, 742), (840, 795), (765, 838)], 14, (1.04, .92), 4),
    ([(1168, 186), (1180, 350), (1155, 510), (1095, 650), (1010, 738), (915, 790), (835, 812)], 12, (1.05, .96), 4),
    ([(1060, 140), (975, 320), (895, 490), (840, 600), (790, 690)], 15, (1.02, 1.02), 3),
    ([(1105, 165), (1010, 330), (930, 490), (875, 610), (822, 700)], 15, (1.0, .92), 2),
]
FLY_FRONT = [
    [(850, 62), (700, 34), (480, 110), (300, 255), (172, 420), (130, 580), (165, 720)],
    [(830, 70), (640, 66), (430, 175), (290, 310), (225, 430), (235, 540)],
    [(700, 120), (420, 335), (250, 440), (110, 600), (58, 765), (76, 862), (134, 904)],
    [(680, 140), (460, 360), (280, 490), (142, 700), (78, 880), (88, 1012), (166, 1064)],
    [(660, 180), (500, 430), (330, 620), (200, 830), (166, 1000), (196, 1125), (312, 1254)],
    [(700, 200), (520, 460), (380, 680), (290, 900), (270, 1080), (320, 1230), (362, 1330)],
    [(940, 66), (1130, 130), (1300, 280), (1410, 420), (1428, 520)],
    [(980, 90), (1290, 330), (1450, 500), (1530, 680), (1524, 770), (1480, 800)],
    [(1010, 120), (1330, 420), (1480, 640), (1552, 872), (1540, 1005), (1470, 1068)],
    [(1020, 150), (1370, 520), (1500, 800), (1484, 1000), (1388, 1192)],
    [(1040, 200), (1380, 640), (1450, 900), (1410, 1110), (1300, 1252)],
    [(1030, 160), (1260, 420), (1420, 760), (1440, 940), (1400, 1080)],
]
# 全身図の、向かって右へ大きくふくらむ後れ毛（左の輪と対になる）
FLY_WIDE = [
    ([(1000, 96), (1210, 178), (1420, 340), (1570, 540), (1640, 730), (1652, 880), (1606, 984)], .95),
    ([(1010, 110), (1260, 260), (1460, 430), (1580, 640), (1612, 820), (1584, 930)], .75),
]
FLY_SIDE = [
    ([(1030, 120), (965, 42), (800, 13), (600, 50), (400, 170), (200, 302), (92, 450), (62, 590), (86, 680)], 14),
    ([(1030, 120), (700, 88), (480, 170), (290, 280), (140, 470), (84, 690), (102, 830), (156, 880)], -12),
    ([(1030, 126), (1070, 92), (1115, 88), (1155, 112), (1178, 168)], 4),
    ([(700, 120), (330, 270), (190, 480), (132, 680), (138, 830), (170, 930)], 40),
    ([(700, 120), (340, 260), (200, 460), (150, 660), (150, 800), (185, 900)], -44),
]


# ------------------------------------------------------------ 毛束の形
def blade(P, W, N, thick=.20, across=5, sweep=0.0, root=.30, peak=.45):
    """中心線 P、最大幅 W、法線 N の毛束。断面は表がふくらむレンズ形、先端は 1 点"""
    n = len(P)
    t = np.linspace(0, 1, n)
    T, S, Nn = frames(P, N)
    a = sweep * np.sin(np.pi * t)
    S, Nn = S * np.cos(a)[:, None] + Nn * np.sin(a)[:, None], Nn * np.cos(a)[:, None] - S * np.sin(a)[:, None]
    w = np.where(t < peak, lerp(root, 1, np.sin(np.clip(t / peak, 0, 1) * np.pi / 2)), np.clip((1 - t) / (1 - peak), 0, 1) ** .72)
    w = w * W / 2
    s = np.linspace(-1, 1, across)
    top = P[:, None] + S[:, None] * (s[None, :, None] * w[:, None, None]) + Nn[:, None] * ((1 - s ** 2)[None, :, None] * (w * thick * 2)[:, None, None])
    bot = P - Nn * (w * thick * .7)[:, None]
    ring = np.concatenate([top, bot[:, None]], 1)[:-1]
    m = across + 1
    V = np.vstack([ring.reshape(-1, 3), P[-1:]])
    F = []
    for i in range(n - 2):
        for j in range(m):
            k = (j + 1) % m
            F.append((i * m + j, i * m + k, (i + 1) * m + k, (i + 1) * m + j))
    e = (n - 2) * m
    for j in range(m):
        F.append((e + j, e + (j + 1) % m, len(V) - 1))
    F.append(tuple(range(m))[::-1])
    # 面の向きを外側へ
    nn = vertex_normals(V, F)
    mid = (n // 2) * m + across // 2
    if (nn[mid] * Nn[n // 2]).sum() < 0:
        F = [f[::-1] for f in F]
    tt = np.concatenate([np.repeat(t[:-1], m), [1.0]])
    ss = np.concatenate([np.tile(np.concatenate([s, [0.0]]), n - 1), [0.0]])
    under = np.concatenate([np.tile(np.concatenate([np.zeros(across), [1.0]]), n - 1), [0.0]])
    return V, F, tt, ss, under


class Hair:
    def __init__(self, skull):
        self.shell = Shell(skull)
        self.mesh = Mesh("Akane_Hair")
        self.fly = Mesh("Akane_HairFly")
        self.attr = {k: [] for k in ("t", "th", "ph", "layer", "hl", "sn", "clump")}
        self.fattr = {k: [] for k in ("t", "th", "ph", "layer", "hl", "sn", "clump")}
        self.nc = 0

    # 天使の輪の高さ。側頭部は高く、前髪では低い
    @staticmethod
    def band(P):
        th = np.degrees(np.arctan2(P[:, 0], -(P[:, 1] - 22)))
        zc = np.interp(np.abs(th), [0, 25, 50, 90, 130, 180], [1597, 1600, 1617, 1634, 1640, 1640])
        return np.exp(-((P[:, 2] - zc) / 13.5) ** 2)

    def put(self, line, W, layer=2, seg=17, thick=.20, sweep=0.0, shade=1.0, root=.30, peak=.45, tip_out=0.0, hook=0.0):
        L0 = resample(line, 60)
        L1 = gaussian_filter1d(L0, 2.6, axis=0, mode="nearest")
        k = smoothstep(0, .08, np.linspace(0, 1, 60)) * smoothstep(1, .92, np.linspace(0, 1, 60))
        P = resample(lerp(L0, L1, k[:, None]), seg)
        N = self.shell.normal(P)
        if tip_out:
            t = np.linspace(0, 1, seg)
            P = P + N * (tip_out * smoothstep(.62, 1, t) ** 1.4)[:, None]
        if hook:                                              # 毛先を横へ反らせる（部品シートの S 字の毛先）
            t = np.linspace(0, 1, seg)
            S = unit(np.cross(unit(np.gradient(P, axis=0)), N))
            P = P + S * (hook * (smoothstep(.58, 1, t) ** 1.6 - .35 * np.sin(np.pi * smoothstep(.40, .92, t))))[:, None]
        V, F, t, s, under = blade(P, W, N, thick, sweep=sweep, root=root, peak=peak)
        k = self.nc; self.nc += 1
        r = RNG.random()
        # 影: 根元、毛先、裏側、下の層を暗く
        val = shade * lerp(.94, 1.05, r)
        val = val * lerp(1, .70, smoothstep(.16, .0, t)) * lerp(1, .82, smoothstep(.72, 1, t)) * lerp(1, .55, under)
        val = val * lerp(1, .74 if layer > 1 else .86, np.abs(s) ** 3.0)                       # 束の縁を暗くして、束どうしを分ける
        z = V[:, 2]
        val = np.maximum(val * lerp(.90, 1, smoothstep(1452, 1530, z)), .55)
        tint = np.array([1.0, lerp(.965, 1.035, RNG.random()), lerp(.965, 1.035, RNG.random())])
        col = np.clip(val[:, None] * tint, 0, 1.3)
        u0 = RNG.random()
        uv = np.stack([u0 + (s * .5 + .5) * W / 60, t], 1)
        self.mesh.add(V * MM, F, uv=uv, color=col)
        nl = vertex_normals(V, F)
        ns = self.shell.normal(V)
        sn = unit(nl * .62 + ns * .55)
        sn[under > .5] = nl[under > .5]
        th, ph = Skull.ang(P[-1] - C)
        a = self.attr
        a["t"].append(t); a["th"].append(np.full(len(t), th)); a["ph"].append(np.full(len(t), ph))
        a["layer"].append(np.full(len(t), layer)); a["clump"].append(np.full(len(t), k))
        a["hl"].append(self.band(V) * (1 - under) * (1 - .55 * np.abs(s) ** 2) * (1 if layer > 1 else .35))
        a["sn"].append(sn)
        return P

    def strand(self, P, r, seg=26):
        P = spline(P, seg)
        t = np.linspace(0, 1, seg)
        if np.ndim(r):                                         # 太さの列（直径 mm）を線形補間し、先端をとがらせる
            R = np.interp(t, np.linspace(0, 1, len(r)), r) / 2 * np.clip((1 - t) / .12, 0, 1) ** .5 + .03
        else:
            R = r * np.where(t < .5, .75 + .5 * t, 1) * np.clip((1 - t) / .55, 0, 1) ** .6 + .05
        V, F, uv = tube(P, np.stack([R * 1.35, R * .8], 1), 5, up=unit(P - C))
        k = self.nc; self.nc += 1
        tt = uv[:, 1]
        col = np.tile(lerp(1.08, .92, tt)[:, None], (1, 3))
        self.fly.add(V * MM, F, uv=np.stack([uv[:, 0] * .05 + RNG.random(), tt], 1), color=col)
        th, ph = Skull.ang(P[-1] - C)
        a = self.fattr
        a["t"].append(tt); a["th"].append(np.full(len(tt), th)); a["ph"].append(np.full(len(tt), ph))
        a["layer"].append(np.full(len(tt), 5)); a["clump"].append(np.full(len(tt), k)); a["hl"].append(self.band(V) * .7)
        a["sn"].append(vertex_normals(V, F))

    def arc(self, d0, d1, q0, q1, n=24, bend=0.0):
        """つむじ d0 から毛先 d1 への大円に沿う線。bend で横へふくらませる"""
        d0, d1 = unit(d0), unit(d1)
        w = np.arccos(np.clip(d0 @ d1, -1, 1))
        t = np.linspace(0, 1, n)
        D = (np.sin((1 - t) * w)[:, None] * d0 + np.sin(t * w)[:, None] * d1) / np.sin(w)
        side = unit(np.cross(d0, d1))
        D = unit(D + side * (bend * np.sin(np.pi * t))[:, None])
        return self.shell.at(D, lerp(q0, q1, t))

    def over(self, a, d1, q0, q1, bend=0.0, n=40):
        """つむじから頭頂を越えて後ろへ下りる線。方位 a の子午線に沿わせる"""
        d0 = Skull.dir(a * .02, 66)
        r = np.radians(np.clip((abs(a) - 90) / 90, 0, 1) * 90)
        dm = Skull.dir(a, lerp(50, 74, np.sin(r)))
        dn = Skull.dir(a, lerp(20, 34, np.sin(r)))
        K = np.array([d0, unit(d0 + dm * .9), dm, dn, unit(dn + unit(d1)), unit(d1)])
        D = unit(spline(K, n, power=1.0))
        t = np.linspace(0, 1, n)
        side = unit(np.cross(dm, dn))
        D = unit(D + side * (bend * np.sin(np.pi * t))[:, None])
        return self.shell.at(D, lerp(q0, q1, t))

    def build(self):
        sh = self.shell
        d = lambda th, ph: Skull.dir(th, ph)
        # --- 1 層目: 隙間を埋める内側の毛束
        # 後頭部〜側頭部。毛先の高さは背面図の V 字の襟足に合わせる
        def tip_z(th):
            return np.interp(abs(th), [70, 95, 110, 130, 150, 180], [1520, 1497, 1480, 1461, 1448, 1436])
        def to_dir(th, z):
            ph = -20.0
            for _ in range(40):
                P = sh.at(d(th, ph))
                ph += (z - P[2]) * .35
                ph = np.clip(ph, -80, 60)
            return d(th, ph)
        for th in np.arange(-180, 180, 11.5):
            if abs(th) < 113:
                continue
            z = tip_z(th) + RNG.uniform(-3, 7)
            L = self.over(th, to_dir(th, z), .88, .72, bend=RNG.uniform(-.04, .04))
            self.put(L, 25, layer=1, shade=.74, thick=.16, hook=RNG.uniform(9, 17) * RNG.choice([-1, 1]), tip_out=RNG.uniform(-5, 4))
        # 襟足の中央。首の後ろを埋める短い束
        for th in np.arange(142, 219, 8.5):
            a = th - 360 if th > 180 else th
            L = self.over(a, to_dir(a, tip_z(a) + RNG.uniform(-4, 10)), .92, .84, bend=RNG.uniform(-.03, .03))
            self.put(L, 15, layer=2, shade=RNG.uniform(.80, .90), thick=.22, hook=RNG.uniform(6, 14) * RNG.choice([-1, 1]), tip_out=RNG.uniform(-3, 4))
        # 側頭部の内側（耳の上まで）
        for th in (46, 54, 62, 70, 78, 87):
            for sg in (1, -1):
                L = self.arc(d(sg * 6, 58), to_dir(sg * th, (1546 if th < 74 else 1564) + RNG.uniform(-3, 5)), .90, 1.0)
                self.put(L, 24, layer=1, shade=.60, thick=.14)
        # 前髪の内側（額の上部だけ）
        for th in range(-44, 45, 11):
            if 14 < th < 34:
                continue
            L = self.arc(d(th * .1, 54), to_dir(th, 1592 + RNG.uniform(-6, 6)), .86, .80)
            self.put(L, 19, layer=1, shade=.62, thick=.12)
        # --- 背面の主要な毛束
        for k, th in enumerate(np.arange(126, 235, 12)):
            th = th - 360 if th > 180 else th
            for lay, (dz, sh_, w, q) in enumerate([(0, .92, 27, .99), (30, 1.0, 22, 1.05)]):
                a = th + (6 if lay else 0) + RNG.uniform(-2, 2)
                a = (a + 180) % 360 - 180
                L = self.over(a, to_dir(a, tip_z(a) + dz + RNG.uniform(-6, 9)), .96 + .05 * lay, q + .012 * (k % 2), bend=np.sign(a) * RNG.uniform(-.01, .05))
                self.put(L, w, layer=2 + lay, shade=sh_, sweep=RNG.uniform(-.25, .25), tip_out=RNG.uniform(-2, 5), thick=.27, hook=np.sign(a) * RNG.uniform(5, 15))
        # --- 横から見て後ろ、正面から見て左右の丸みを作る毛束。毛先は内へ巻く
        for sg in (1, -1):
            for a, z, w, q, curl in ((106, 1478, 17, 1.03, -13), (113, 1462, 20, 1.05, -15), (121, 1468, 19, 1.06, -10), (117, 1492, 12, 1.09, 6),
                                     (128, 1452, 20, 1.03, -9), (110, 1500, 9, 1.10, 8)):
                L = self.over(sg * (a + RNG.uniform(-2, 2)), to_dir(sg * a, z + RNG.uniform(-4, 4)), .98, q, bend=sg * RNG.uniform(-.02, .02))
                self.put(L, w, layer=3, shade=RNG.uniform(.92, 1.0), tip_out=curl, thick=.26, hook=sg * RNG.uniform(-4, 9))
        # --- 襟足の外へはねる細い束（正面・斜めから見える）
        for sg in (1, -1):
            for k, a in enumerate(np.linspace(98, 158, 13)):
                z = np.interp(a, [98, 125, 158], [1484, 1455, 1442]) + RNG.uniform(-9, 9)
                L = self.over(sg * (a + RNG.uniform(-3, 3)), to_dir(sg * a, z), 1.0, RNG.uniform(1.02, 1.10), bend=sg * RNG.uniform(-.03, .05))
                self.put(L, RNG.uniform(5, 9), layer=4, shade=RNG.uniform(1.0, 1.14), seg=24, tip_out=RNG.uniform(-2, 11), hook=RNG.uniform(7, 16) * RNG.choice([-1, 1, 1]) * sg)
        # --- 側面図のトレース
        for sg in (1, -1):
            for k, (pts, W, (q0, q1), layer) in enumerate(SIDE):
                j = RNG.normal(0, 1, (len(pts), 2)) * (0 if sg < 0 else 9) * np.linspace(0, 1, len(pts))[:, None]
                line = spline(sx(np.array(pts, float) + j), 40)
                q = lerp(q0, q1, np.linspace(0, 1, 40) ** 1.6) + .012 * (k % 3)
                P = sh.cast(line, 0, sg, q)
                # 根元は正中線の分け目から始める
                r = smoothstep(0, .16, np.linspace(0, 1, 40))
                P[:, 0] *= r
                P = C + unit(P - C) * sh.R(P - C, q)[:, None]
                shd = {1: .72, 2: .95, 3: 1.0, 4: 1.05}[layer]
                self.put(P, W, layer=layer, shade=shd, seg=20, sweep=RNG.uniform(-.18, .18) * sg, tip_out=3.0 if k in (0, 1, 2, 3) else 0, thick=.26 if layer > 1 else .18, hook=sg * RNG.uniform(2, 7) if k < 11 else 0)
        # --- 正面図のトレース（前髪）
        for pts, W, (q0, q1), layer in FRONT:
            line = spline(fx(pts), 40)
            q = lerp(q0, q1, np.linspace(0, 1, 40))
            P = sh.cast(line, 1, -1, q)
            shd = {1: .74, 2: .95, 3: 1.02, 4: 1.06}[layer]
            if layer < 2 or W < 5:
                self.put(P, W, layer=layer, shade=shd, seg=24, sweep=RNG.uniform(-.15, .15), peak=.40)
                continue
            # 太い束 1 本ではなく、根元を共有して毛先で分かれる細い束 3 本にする
            t = np.linspace(0, 1, 40)
            T = unit(np.gradient(P, axis=0)); S = unit(np.cross(T, self.shell.normal(P)))
            for off, wk, ln, dq in ((0, .54, 1.0, 0), (-1, .32, RNG.uniform(.84, .97), .010), (1, .32, RNG.uniform(.82, .96), .014)):
                o = off * W * (.24 + .12 * t + RNG.uniform(.02, .20) * smoothstep(.55, 1, t))
                Q = resample(P + S * o[:, None], 80)[:max(int(80 * ln), 8)]
                Q = Q + self.shell.normal(Q) * (dq * 100)
                self.put(Q, W * wk, layer=layer, shade=shd * RNG.uniform(.95, 1.06), seg=24 if off == 0 else 20,
                         sweep=RNG.uniform(-.12, .12), peak=.40)
        # --- 分け目から左右へ盛り上がって流れる頭頂の束（部品シートの見下ろし）
        for sg in (1, -1):
            for k, a in enumerate((74, 92, 110, 128, 146, 164)):
                a = a + RNG.uniform(-4, 4)
                L = self.over(sg * a, to_dir(sg * a, 1560 + 6 * (k % 2) + RNG.uniform(-14, 14)), 1.01, 1.05, bend=sg * RNG.uniform(.05, .11))
                self.put(L, RNG.uniform(13, 18), layer=4, shade=RNG.uniform(.98, 1.06), thick=.30, seg=22, root=.45, peak=.34, tip_out=RNG.uniform(0, 4), hook=sg * RNG.uniform(0, 8))
        # --- 表面の細い毛束で流れを足す
        for k in range(30):
            sg = 1 if k % 2 else -1
            a = np.linspace(58, 172, 15)[k // 2] + RNG.uniform(-4, 4)
            long = a > 114
            q1 = RNG.uniform(1.05, 1.09)
            if long:
                L = self.over(sg * a, to_dir(sg * a, RNG.uniform(1478, 1545)), 1.07, q1 + .02, bend=sg * RNG.uniform(-.02, .06))
            else:
                L = self.arc(d(sg * 6, RNG.uniform(56, 66)), to_dir(sg * a, RNG.uniform(1562, 1585)), 1.05, q1, bend=RNG.uniform(-.08, .08))
            self.put(L, RNG.uniform(5, 10), layer=4, shade=RNG.uniform(.98, 1.10), thick=.15, tip_out=RNG.uniform(0, 5))
        # --- 後れ毛
        for pts in FLY_FRONT:
            p = fx(np.array(pts, float))
            t = np.linspace(0, 1, len(p))
            y = lerp(-46, 36, smoothstep(0, .75, t)) + RNG.uniform(-10, 10)
            self.strand(np.stack([p[:, 0], y, p[:, 1]], 1), RNG.uniform(.75, 1.15))
        for pts, x in FLY_SIDE:
            p = sx(np.array(pts, float))
            t = np.linspace(0, 1, len(p))
            if x == 4:                                          # 頭頂の小さな輪は横へ寝かせる（正面で棒に見えないように）
                x = 26 * t
            self.strand(np.stack([x * smoothstep(0, .4, t), p[:, 0], p[:, 1]], 1), RNG.uniform(.85, 1.2))
        # --- XY レイヤー（設定画の上で 2 次元に置き、奥行きを後から決めた細い束）
        from . import xy
        for name in xy.names():
            if xy.load(name).get("kind") == "hair":
                for P, w, _ in xy.paths(name, sh.sk, sh):
                    self.strand(P, w, seg=22)
        for i, (pts, r) in enumerate(FLY_WIDE):
            p = fx(np.array(pts, float)); self.strand(np.stack([p[:, 0], lerp(-40, 14 - 26 * i, smoothstep(0, .75, np.linspace(0, 1, len(p)))), p[:, 1]], 1), r)
        for m, a in ((self.mesh, self.attr), (self.fly, self.fattr)):
            for k in a:
                a[k] = np.concatenate(a[k])
            m.N = a["sn"]
            m.attr = a
        return self.cap(), self.mesh, self.fly

    def cap(self):
        """頭皮を覆う暗い下地。生え際より内側だけを覆い、額と耳には出ない"""
        m = Mesh("Akane_HairCap")
        nr, nc = 26, 64
        th = np.linspace(-180, 180, nc, endpoint=False)
        ph_end = np.interp(np.abs(th), [0, 20, 40, 62, 84, 100, 118, 140, 180], [36, 42, 31, 14, 8, -4, -30, -44, -47])
        V = []
        for v in np.linspace(0, 1, nr):
            ph = 89 - (89 - ph_end) * v
            V.append(self.shell.at(Skull.dir(th, ph), np.interp(v, [0, .7, 1], [.55, .40, .06])))
        V = np.array(V).reshape(-1, 3)
        F = grid_faces(nr, nc, wrap=True) + [tuple(range(nc))[::-1]]
        N = vertex_normals(V, F)
        if (N * (V - C)).sum() < 0:
            F = [f[::-1] for f in F]
        m.add(V * MM, F, color=np.tile([.55, .55, .55], (len(V), 1)), uv=np.stack([np.tile(np.arange(nc) / nc * 6, nr), np.repeat(np.linspace(0, 1, nr), nc)], 1))
        return m


def paint_hair(out, s=1024):
    """毛筋。u 方向に繰り返し可能、v は根元→毛先"""
    from .paint import Canvas, noise
    from scipy.ndimage import gaussian_filter1d
    r = np.random.default_rng(7)
    def lines(k, sig):
        a = gaussian_filter1d(r.standard_normal(s), sig, mode="wrap")
        return a / a.std()
    u = np.arange(s)
    v = np.linspace(0, 1, s)[:, None]
    f = .34 * lines(0, 2.4) + .80 * lines(1, 7) + .75 * lines(2, 19)
    warp = (6 * np.sin(v * 5.0) + 4 * np.sin(v * 11 + 1)).astype(int)
    idx = (u[None] + warp) % s
    F = f[idx]
    F = F / F.std()
    c = Canvas(s, s, "#bf3f49")
    c.mix("#7d222c", .62 * smoothstep(.25, 1.9, -F))
    c.mix("#dd6269", .55 * smoothstep(.45, 2.0, F))
    c.mix("#8a2832", .30 * smoothstep(.75, 1.0, v) * np.ones((s, s)))
    fine = lines(3, .9)[idx]
    c.a += (fine * .012)[..., None]
    # アルファにハイライトの筋を入れる
    g = .6 * lines(4, 3) + .8 * lines(5, 9)
    al = np.clip(.5 + .22 * g[idx], 0, 1)
    return c.save(out, alpha=al)
