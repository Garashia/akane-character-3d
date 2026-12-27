"""工程 1-2: 髪のない頭部、目・鼻・口・耳、表情の形状。

頭部は「中心 C からの半径」を RBF で補間した曲面。制御点は設定画の
側面シルエット、正面の輪郭、斜め 45 度の頬線から測った mm 値。
その上に経緯度グリッドを張り、目と口の輪郭へ頂点を調和写像で寄せる。
"""
import numpy as np
from scipy.ndimage import map_coordinates, spline_filter
from .core import *
from .params import P as FP

C = np.array([0.0, 22.0, 1558.0])          # 頭部の中心 (mm)
CHIN_Z = 1447.0

# --------------------------------------------------------- 頭蓋と顔の制御点
MID = [  # 正中線（鼻を除いた側面輪郭）: y, z
    (-79, 1576), (-80, 1592), (-76, 1612), (-63, 1635), (-36, 1655), (0, 1667), (38, 1669),
    (78, 1655), (110, 1624), (126, 1582), (123, 1542), (108, 1508), (92, 1486),
    (-77.5, 1557), (-77.5, 1540), (-81, 1524), (-85.5, 1508), (-87, 1496), (-85.5, 1488), (-83.5, 1480),
    (-79.0, 1470), (-76.5, 1461), (-73, 1453.0), (-66, 1447.4), (-52, 1448.6), (-22, 1455),
]
SIDE = [  # x, y, z（右半分は鏡像）
    # 正面から見た輪郭
    (7.9, -66.4, 1451.0), (17, -58, 1455.1), (31.9, -40.8, 1464.6), (44.7, -21.3, 1476.4), (54.5, -7.7, 1489.1), (61.6, 2, 1503.9),
    (66, 6, 1522), (70.5, 12, 1545), (73.5, 22, 1575), (71, 30, 1608), (55, 36, 1640), (32, 38, 1660),
    # 斜め 45 度の頬と額
    (15, -80.6, 1500), (14, -77.6, 1486), (12.1, -73.2, 1465.4), (21.9, -64.5, 1475.5), (28, -69, 1496), (30, -71, 1512),
    (40, -57, 1500), (37.6, -53.6, 1477.8), (44, -58.5, 1520), (52, -44, 1512), (54, -32, 1498),
    (20, -75.5, 1540), (38, -65.5, 1544), (56, -46, 1545), (64, -26, 1545), (61, -34, 1524),
    (20, -78, 1575), (40, -68, 1575), (58, -48, 1575), (69, -18, 1575),
    (22, -76, 1595), (44, -62, 1597), (62, -32, 1600), (26, -58, 1630), (48, -32, 1632), (28, -22, 1655),
    # 後頭部
    (68, 62, 1575), (52, 95, 1578), (28, 118, 1580), (62, 62, 1610), (44, 88, 1622), (30, 70, 1652),
    (66, 55, 1545), (52, 85, 1535), (28, 110, 1535), (56, 45, 1508), (46, 74, 1498), (26, 96, 1495),
    # 顎の裏
    (16.2, -42.8, 1455.2), (32.4, -16.5, 1468.8), (45.7, 10.1, 1480.4), (17.8, -14.6, 1461.2),
]
NECK_RING = [(0, -20, 1452.5), (23, -14, 1457), (39.0, 7, 1470.5), (41, 27, 1482), (34, 49, 1489), (18.5, 64, 1492), (0, 69, 1492.5)]


def _cranium(p):
    """髪のない頭部の 5 方向図に合わせて、頭蓋を横へ広げ、後ろへの長さを詰める。顔の正面は動かさない"""
    x, y, z = p
    w = np.interp(z, [1500, 1515, 1529, 1545, 1575, 1604, 1634, 1664], CRANIUM_W) * float(smoothstep(-54, -12, y))
    if y > 14:
        y = 14 + (y - 14) * np.interp(z, [1486, 1508, 1542, 1582, 1624, 1655], CRANIUM_B)
    return x * (1 + w), y, z


CRANIUM_W = [.02, .05, .10, .15, .16, .145, .16, .15]            # 高さごとの横の増し分
CRANIUM_B = [.64, .71, .82, .84, .84, .80]                     # 高さごとの後頭部の縮め率
MID = [_cranium((0, y, z))[1:] for y, z in MID]
SIDE = [_cranium(q) for q in SIDE]
# 頬からあごの面をならす分: 制御点の番号 → 頭の中心から外への移動 mm。tools/fair_jaw.py が、斜めから見た輪郭にへこみが残らないように求めた
FAIR = {0: -0.75, 1: -0.27, 2: -0.33, 3: -0.64, 4: -0.42, 5: 0.07, 6: 0.81, 7: -0.53, 12: 0.21, 13: -0.46, 14: -0.75, 15: 2.90, 16: -0.70, 17: -0.21, 18: 1.03, 19: -1.35,
        20: -0.49, 21: 1.30, 22: 0.93, 23: -0.20, 24: 0.82, 25: 0.34, 26: -0.08, 27: -0.38, 50: 0.84, 51: 0.72, 52: 0.16, 53: 0.24}


def _fair(i, p):
    d = np.array(p, float) - C; return tuple(np.array(p) + d / np.linalg.norm(d) * FAIR.get(i, 0.0))


SIDE = [_fair(i, p) for i, p in enumerate(SIDE)]

# --------------------------------------------------------- 目・眉・口（正面図, mm）
# 基準の輪郭。FP（顔パラメータ）で動かした結果を以後のすべての処理が使う
_UP = [(19.4, 1541.0), (24.4, 1547.4), (30.6, 1551.0), (37.8, 1552.2), (45.0, 1551.2), (51.6, 1548.0), (56.6, 1542.8)]
_LO = [(19.4, 1541.0), (26.0, 1538.6), (33.0, 1536.8), (40.5, 1535.9), (47.5, 1536.4), (53.2, 1538.8), (56.6, 1542.8)]
_CREASE = [(21.5, 1550.6), (26.5, 1555.2), (33.5, 1557.8), (41.5, 1558.0), (49, 1556.2), (55.8, 1552.0)]
_BROW = [(14.5, 1566.2), (24, 1568.8), (36, 1570.9), (48, 1570.8), (57, 1569.0), (65, 1565.8)]


def _eye(c, top=0.0):
    """目の輪郭に、幅・位置・上下・目尻・角ばりの調整を掛ける"""
    c = np.array(c, float)
    t = np.clip((c[:, 0] - 19.4) / 37.2, 0, 1)
    c[:, 1] += top * np.sin(np.pi * t) ** .7 + FP.eye_outer * smoothstep(.35, 1, t)
    if FP.eye_box:                       # 目尻側だけ外へふくらませる
        s = np.sign(c[:, 1] - np.interp(c[:, 0], [19.4, 56.6], [1541.0, 1542.8]))
        c[:, 1] += s * FP.eye_box * 1.3 * np.exp(-((t - .90) / .085) ** 2)
    c[:, 0] = 38.0 + (c[:, 0] - 38.0) * FP.eye_w + FP.eye_x
    c[:, 1] += FP.eye_z
    return c


EYE_UP, EYE_LO = _eye(_UP, FP.eye_top), _eye(_LO, FP.eye_bottom)
CREASE = _eye(_CREASE, FP.eye_top) + [0, FP.crease_gap]
IRIS = dict(x=FP.iris_x, z=FP.iris_z, r=FP.iris_r)
BROW = np.array(_BROW, float)
BROW[:, 1] += FP.brow_z + FP.brow_tilt * np.linspace(-1, 1, len(BROW))
MOUTH_UP = np.array([(0, 1489.9), (2.4, 1490.2), (5.0, 1489.9), (8.0, 1488.2), (11.6, 1486.6)])
MOUTH_LO = np.array([(0, 1488.3), (2.4, 1488.2), (5.0, 1488.0), (8.0, 1487.4), (11.6, 1486.6)])
_c = (MOUTH_UP + MOUTH_LO) / 2
MOUTH_UP, MOUTH_LO = _c + (MOUTH_UP - _c) * [1, FP.mouth_open], _c + (MOUTH_LO - _c) * [1, FP.mouth_open]
MOUTH_ADJ = lambda c: np.asarray(c, float) * [FP.mouth_w, 1] + [0, FP.mouth_z]


def eye_ball(x, z):
    """独立した眼球の前面の奥行き y。x は本人の左目を正とした値。

    顔より先に置き、まぶた・目の周りの皮膚・まつげはすべてこの面を基準にする。
    """
    u, v = np.asarray(x, float) - 37.0 - FP.eye_x, np.asarray(z, float) - 1544.0 - FP.eye_z
    k = np.clip(1 - (u / 31) ** 2 - (v / 27) ** 2, .06, 1)
    return FP.ball_y + np.tan(np.radians(FP.ball_yaw)) * u + FP.ball_round * (1 - np.sqrt(k))


def _shape_side(p):
    """輪郭の制御点に顎先とえらの調整を掛ける"""
    x, y, z = p
    c = float(smoothstep(1470, 1452, z))
    x *= 1 + (FP.chin_w - 1) * c
    x *= 1 + (FP.jaw_w - 1) * float(smoothstep(1458, 1468, z) * smoothstep(1512, 1492, z))
    return x, y, z + FP.chin_z * c


class Skull:
    def __init__(self):
        pts = [(0, y, z + (FP.chin_z * float(smoothstep(1470, 1452, z)) if y < -30 else 0)) for y, z in MID]
        for x, y, z in map(_shape_side, SIDE):
            pts += [(x, y, z), (-x, y, z)]
        d = np.array(pts, float) - C
        r = np.linalg.norm(d, axis=1)
        self.rbf = RBFInterpolator(d / r[:, None], r, kernel="thin_plate_spline", smoothing=2e-4)
        # 頻繁に引くので経緯度表に焼いておく
        self.th = np.linspace(-180, 180, 361)
        self.ph = np.linspace(-90, 90, 361)
        T, P = np.meshgrid(self.th, self.ph)
        self.tab = self.rbf(self.dir(T, P).reshape(-1, 3)).reshape(T.shape)
        self.tab = (self.tab + self.tab[:, ::-1]) / 2
        self.coef = spline_filter(self.tab, order=3, mode="nearest")
        self.fit_table()

    @staticmethod
    def dir(th, ph):
        """方位 th（0=正面, +90=本人の左）と仰角 ph から単位ベクトル"""
        t, p = np.radians(th), np.radians(ph)
        return np.stack([np.sin(t) * np.cos(p), -np.cos(t) * np.cos(p), np.sin(p)], -1)

    @staticmethod
    def ang(d):
        d = unit(d)
        return np.degrees(np.arctan2(d[..., 0], -d[..., 1])), np.degrees(np.arcsin(np.clip(d[..., 2], -1, 1)))

    def radius(self, th, ph):
        th = (np.asarray(th, float) + 180) % 360 - 180
        i = (np.asarray(ph, float) + 90) / 180 * 360
        return map_coordinates(self.coef, [i, th + 180], order=3, mode="nearest", prefilter=False)

    def base(self, th, ph):
        return C + self.dir(th, ph) * self.radius(th, ph)[..., None]

    def relief(self, P):
        """鼻・眼窩・唇など、前方向 (-Y) への起伏 (mm)"""
        x, z = P[..., 0], P[..., 2]
        a = np.abs(x)
        front = smoothstep(-10, -45, P[..., 1])
        # 鼻: 側面図の鼻筋と鼻先。底は急に戻る
        prof = curve([1504, 1506.5, 1509, 1511.5, 1514.5, 1518, 1524, 1531, 1538, 1546, 1554, 1562],
                     [0, 1.8, 7.2, 12.4, 15.6, 14.6, 10.6, 7.0, 4.0, 2.0, .8, 0])(z) * FP.nose_h
        wid = curve([1505, 1510, 1515, 1522, 1532, 1545], [5.2, 5.8, 5.2, 4.3, 4.0, 5.5])(z)
        nose = prof * np.exp(-(a / wid) ** 1.75)
        # 小鼻
        ala = 2.9 * FP.nose_ala * np.exp(-((a - 6.2) / 2.5) ** 2 - ((z - 1511.2) / 3.0) ** 2)
        # 眼窩: 目の外側の輪郭がわずかにくぼむ
        sock = -2.6 * np.exp(-((a - 42) / 19) ** 2 - ((z - 1548) / 11) ** 2)
        sock += -1.6 * np.exp(-((a - 17) / 7) ** 2 - ((z - 1546) / 11) ** 2)
        brow = 1.0 * np.exp(-((a - 34) / 24) ** 2 - ((z - 1571) / 7) ** 2)
        cheek = 1.8 * FP.cheek * np.exp(-((a - 42) / 13) ** 2 - ((z - 1518) / 12) ** 2)
        # 唇
        x, z = x / FP.mouth_w, z - FP.mouth_z
        a = np.abs(x)
        lu = 1.15 * np.exp(-(a / 8.2) ** 2.4 - ((z - 1491.4) / 2.3) ** 2)
        ll = 1.75 * np.exp(-(a / 7.6) ** 2.4 - ((z - 1484.4) / 2.7) ** 2)
        phil = -.55 * np.exp(-(a / 2.4) ** 2 - ((z - 1498.5) / 3.6) ** 2)
        dent = -1.0 * np.exp(-(a / 8) ** 2 - ((z - 1477.5) / 2.8) ** 2)
        corner = -1.3 * np.exp(-((a - 12) / 2.6) ** 2 - ((z - 1486.6) / 3.0) ** 2)
        return front * (nose + ala + sock + brow + cheek + lu + ll + phil + dent + corner)

    def fit_table(self):
        """目の開口部からの距離に応じて、顔の表面を眼球へ寄せる重みと目標の奥行き"""
        from scipy.ndimage import distance_transform_edt, gaussian_filter
        self.fx, self.fz = np.arange(0, 90, .5), np.arange(1505, 1595, .5)
        X, Z = np.meshgrid(self.fx, self.fz)
        up, lo = spline(EYE_UP, 120), spline(EYE_LO, 120)
        hi, lw = (np.interp(self.fx, c[:, 0], c[:, 1], left=0, right=0) for c in (up, lo))
        inside = (Z < hi) & (Z > lw)
        d, (iz, ix) = distance_transform_edt(~inside, return_indices=True)
        d = d * .5
        near = eye_ball(self.fx[ix], self.fz[iz]) - FP.lid
        # 開口部の外では、面の傾きを保ったまま延長する
        near = near + np.tan(np.radians(FP.ball_yaw)) * .6 * (X - self.fx[ix])
        w = np.exp(-(np.maximum(d - 1.0, 0) / FP.ball_fit) ** 2)
        self.fit_w, self.fit_y = gaussian_filter(w, 1.2), gaussian_filter(near, 1.6)

    def fit_eye(self, P):
        a, z = np.abs(P[..., 0]), P[..., 2]
        c = [(z - 1505) * 2, a * 2]
        w = map_coordinates(self.fit_w, c, order=1, mode="constant") * smoothstep(-8, -26, P[..., 1])
        return P[..., 1] + w * (map_coordinates(self.fit_y, c, order=1, mode="nearest") - P[..., 1])

    def surf(self, th, ph):
        P = self.base(th, ph)
        P = P.copy()
        P[..., 1] -= self.relief(P)
        P[..., 1] = self.fit_eye(P)
        return P

    def solve_xz(self, xz, iters=14):
        """正面図の (x, z) に写る顔表面の (th, ph) を求める"""
        xz = np.asarray(xz, float)
        q = np.stack([xz[..., 0], np.full(xz.shape[:-1], -70.0), xz[..., 1]], -1)
        for _ in range(iters):
            th, ph = self.ang(q - C)
            P = self.surf(th, ph)
            q[..., 0] += xz[..., 0] - P[..., 0]
            q[..., 2] += xz[..., 1] - P[..., 2]
            q[..., 1] = P[..., 1]
        return self.ang(q - C)

    def on_face(self, xz, lift=0.0):
        """正面図の位置を顔表面に投影し、法線方向に lift mm 浮かせる"""
        xz = np.asarray(xz, float)
        th, ph = self.solve_xz(xz)
        P = self.surf(th, ph)
        e = .6
        a = self.surf(th + e, ph) - self.surf(th - e, ph)
        b = self.surf(th, ph + e) - self.surf(th, ph - e)
        n = unit(np.cross(a, b))
        n = np.where(((P - C) * n).sum(-1, keepdims=True) < 0, -n, n)
        return P + n * np.asarray(lift)[..., None] if np.ndim(lift) else P + n * lift


# --------------------------------------------------------- 表情ごとの輪郭
NEUTRAL = dict(blink_l=0, blink_r=0, wink_l=0, wink_r=0, joy=0, wide=0, squint=0, sad=0, angry=0, mouth=None, w=0, brow=None, bw=0)
PX = .118                                            # 表情シートの口の縮尺 (mm/px)


def _lip(z0, up, lo=None, jaw=0.0, k=1.0):
    """シートの px（中心からの距離, 高さ）を (x mm, z mm) に直す。z0 は up の中央の高さ"""
    f = lambda c: [(x * PX * k, z0 - (y - up[0][1]) * PX * k) for x, y in c]
    u = f(up)
    return (u, f(lo) if lo else [(x, z - .15 * (x < u[-1][0])) for x, z in u], jaw)


VISEMES = {  # 口形: 上唇・下唇の輪郭（表情シートからなぞった右半分）と顎の回転（度）
    "JawOpen": (None, None, 6.5),                                                   # 顎だけを開く。唇は力を抜いて付いていく
    "Close": _lip(1487.45, [(0, 221), (33, 217.5), (62, 221), (82, 224.3), (104, 225.4)]),
    "Smile": _lip(1487.3, [(0, 222), (28, 218.8), (62, 217.6), (88, 215), (114, 207.6)]),
    "Frown": _lip(1487.6, [(0, 627), (33, 625), (60, 629), (81, 636), (102, 643)]),
    "Pout": _lip(1487.4, [(0, 630), (27, 627.3), (50, 630), (68, 634), (83.5, 635.8)]),
    "Grin": _lip(1489.5, [(0, 616), (30, 613.8), (72, 616.2), (98, 614.5), (115, 610)],
                 [(0, 639.5), (40, 636), (70, 629.5), (95, 620), (115, 610)], .8),
    "A": _lip(1490.9, [(0, 1003), (25, 1001), (45, 1007), (68, 1022), (94, 1045.5)],
              [(0, 1088), (40, 1085), (65, 1074), (82, 1060.5), (94, 1045.5)], 4.8),
    "I": _lip(1490.4, [(0, 1023), (25, 1021), (62, 1026.5), (90, 1032.5), (114, 1039)],
              [(0, 1061), (40, 1059), (74, 1054.5), (97, 1048), (114, 1039)], 1.1),
    "E": _lip(1490.6, [(0, 1010), (25, 1008), (52, 1014), (80, 1026), (104, 1038)],
              [(0, 1063), (40, 1061), (68, 1055), (90, 1047.5), (104, 1038)], 2.3),
    "O": _lip(1490.2, [(0, 1026.5), (19, 1026), (32, 1031.5), (42, 1041), (50, 1049)],
              [(0, 1070), (22, 1067), (35, 1060.5), (44, 1054), (50, 1049)], 3.2, 1.03),
    "U": _lip(1489.5, [(0, 1034), (16, 1033.4), (28, 1036.5), (37, 1042.5), (44, 1048)],
              [(0, 1061), (18, 1059.8), (30, 1056), (38, 1052), (44, 1048)], 1.4, .88),
    "Laugh": _lip(1489.9, [(0, 1010), (30, 1008), (68, 1010), (97, 1010), (117, 1005)],
                  [(0, 1090), (42, 1086), (74, 1067), (98, 1038), (117, 1005)], 4.8),
}
JAW_PIVOT = np.array([12.0, 1492.0])                 # 顎関節の (前後 y, 高さ z)。耳のすぐ前


def jaw_move(P, deg, w=1.0):
    """顎関節まわりに下顎を deg 度開いたときの移動量 (mm)。w は頂点ごとの追従率"""
    a = np.radians(deg)
    y, z = P[..., 1] - JAW_PIVOT[0], P[..., 2] - JAW_PIVOT[1]
    d = np.zeros(np.shape(P))
    d[..., 1] = y * np.cos(a) - z * np.sin(a) - y
    d[..., 2] = y * np.sin(a) + z * np.cos(a) - z
    return d * np.asarray(w)[..., None]


# 目の表情: 表情シート（9 種）の拡大図からなぞった輪郭。目頭→目尻の順、px。各コマの虹彩の位置をそろえてある
# (上まぶたの縁, 下まぶたの縁, 二重の線)。上下が同じ線なら閉じ目
_N_UP = [(163, 239), (155, 226), (145, 215), (130, 205), (115, 200), (100, 199), (80, 201), (65, 207), (55, 213), (50, 220)]
_N_LO = [(163, 239), (155, 242), (140, 244), (120, 246), (100, 247), (80, 245), (65, 239), (55, 231), (50, 220)]
_N_CR = [(163, 208), (155, 196), (140, 182), (120, 173), (100, 170), (80, 171), (60, 178), (45, 188)]
_C = {"shut": [(163, 237), (152, 233), (137, 232), (122, 234), (102, 236), (82, 234), (66, 229), (50, 222)],
      "joy": [(163, 238), (152, 230), (137, 221), (122, 215.5), (107, 213.5), (92, 214.5), (77, 218), (62, 225), (50, 233)],
      "wink": [(163, 238), (147, 231), (127, 225), (107, 222), (87, 221.5), (69, 224), (57, 228), (50, 233)]}
EYE_SHAPES = {
    "wide": ([(159, 242), (152, 226), (144, 212), (129, 196), (114, 187), (99, 184.5), (79, 187), (64, 196), (54, 207), (49, 219)],
             [(159, 242), (144, 247), (129, 252), (109, 256), (89, 255), (71, 249), (59, 241), (52, 231), (49, 219)],
             [(159, 213), (151, 200), (139, 182), (119, 167), (99, 163), (79, 164), (59, 170), (44, 180)]),
    "sad": ([(163, 239), (155, 226), (145, 214.5), (130, 204), (115, 200), (100, 201), (85, 205), (70, 211), (55, 220), (50, 226)],
            [(163, 239), (155, 240), (140, 241), (120, 242), (100, 243), (80, 242), (65, 238), (55, 232), (50, 226)],
            [(163, 210), (150, 187), (135, 175), (120, 173), (100, 176), (75, 183), (58, 190), (45, 196)]),
    "angry": ([(163, 240), (155, 233), (145, 227), (130, 217), (115, 212), (100, 209), (80, 208), (65, 208.5), (53, 211), (48, 215)],
              [(163, 240), (155, 241), (140, 241.5), (120, 242), (100, 243), (80, 241), (65, 235), (53, 224), (48, 215)],
              [(163, 225), (150, 213), (135, 204), (120, 196), (90, 188), (60, 185), (30, 187)]),
    "half": ([(163, 236), (155, 226), (140, 219.5), (120, 217), (100, 217), (80, 218.5), (60, 222), (50, 227)],
             [(163, 236), (155, 239), (140, 241), (120, 243), (100, 243.5), (80, 241), (65, 236), (55, 231), (50, 227)],
             [(163, 224), (150, 208), (130, 197), (105, 194), (80, 196), (60, 200), (40, 206)]),
    "shut": (_C["shut"], _C["shut"], [(163, 229), (152, 223), (137, 218), (122, 215.5), (102, 217), (82, 216), (62, 214), (44, 211)]),
    "joy": (_C["joy"], _C["joy"], [(163, 218), (151, 206), (137, 198), (117, 188), (97, 185), (82, 186), (62, 191), (47, 197)]),
    "wink": (_C["wink"], _C["wink"], [(163, 229), (147, 219), (127, 206), (107, 198), (87, 196), (67, 198), (52, 202)]),
}


def eye_frame(q):
    """表情シートの px を正面図の mm に直す。目頭と目尻を結ぶ線が重なるように合わせる"""
    q = np.asarray(q, float)
    t = (163 - q[:, 0]) / 113
    return np.stack([19.4 + 37.2 * t, lerp(1541.0, 1542.8, t) + 37.2 / 113 * (lerp(239, 220, t) - q[:, 1])], 1)


def eye_weights(e, side):
    """表情 e のうち、side の目（+1 = 本人の左）に掛かる形と強さ"""
    tg = "l" if side > 0 else "r"
    d = dict(shut=e["blink_" + tg], wink=e["wink_" + tg], joy=e["joy"], wide=e["wide"], half=e["squint"], sad=e["sad"], angry=e["angry"])
    return {k: v for k, v in d.items() if v}


def lid_curves(sh=None):
    """形の重み sh から、上まぶた・下まぶた・二重の線を求める"""
    n = 60
    U, L, C = spline(EYE_UP, n), spline(EYE_LO, n), spline(CREASE, n)
    T = lambda c: spline(eye_frame(c), n)
    nu, nl, nc = T(_N_UP), T(_N_LO), T(_N_CR)
    for k, w in (sh or {}).items():
        up, lo, cr = EYE_SHAPES[k]
        C = C + w * (T(cr) - nc)
        if up is lo:
            c = spline(_eye(eye_frame(up)), n)
            U, L = lerp(U, c + [0, .10], w), lerp(L, c - [0, .10], w)
        else:
            U, L = U + w * (T(up) - nu), L + w * (T(lo) - nl)
    return U, L, C


def mouth_curves(shape=None, w=0):
    up, lo, jaw = np.array(MOUTH_UP, float), np.array(MOUTH_LO, float), 0
    if shape:
        u2, l2, j2 = VISEMES[shape]
        jaw = j2 * w
        if u2 is not None:
            up, lo = lerp(up, np.array(u2), w), lerp(lo, np.array(l2), w)
    def full(c):
        return spline(np.vstack([c[::-1] * [-1, 1], c[1:]]), 81)
    return full(MOUTH_ADJ(up)), full(MOUTH_ADJ(lo)), jaw


# --------------------------------------------------------- 頭部グリッド
class Face:
    NH = 52                      # 片側の列数
    EC, EW, EH = None, 14, 6     # 目の穴（列数 × 行数）
    MW, MH = 12, 4
    NECK_T = [.7, 1.1, 1.5, 1.85, 2.2, 2.6, 3.0, 3.4, 3.9, 4.4, 4.9, 5.4, 5.9, 6.4, 6.9, 7.4, 7.9, 8.4, 9.4, 10.4, 11.4, 12.4]      # 首の輪の並び。粗いと、横から見た首の線に角が出る

    def __init__(self):
        self.sk = Skull()
        self.grid()

    def grid(self):
        # 列: 正面を細かく、後頭部を粗く
        t = np.linspace(0, 1, self.NH + 1)
        f = curve([0, .5, .62, .8, 1], [0, 47, 64, 108, 180])(t)
        self.nc = 2 * self.NH
        self.th0 = np.concatenate([-f[::-1][:-1], [0.0], f[1:-1]])      # -180 .. <180
        self.jm = self.NH                                                    # th=0 の列
        # 行: 正面列での仰角
        ph = np.concatenate([np.linspace(88, 32, 14), np.linspace(29.6, 8, 10)[0:], np.linspace(6.2, -53, 37), [-56.5, -60.5, -64.5]])
        self.ring = self.ring_curve(self.th0)
        th_r, ph_r = Skull.ang(self.ring - C)
        g = (88 - ph) / (88 + 68)
        g = g / g[-1]
        end = ph_r
        self.nhd = len(ph)
        PH = 88 - (88 - end)[None, :] * g[:, None]
        TH = np.tile(self.th0, (self.nhd, 1))
        # 首の付け根では円環の方位へ寄せる
        k = smoothstep(.86, 1, g)[:, None]
        d = (th_r - self.th0 + 180) % 360 - 180
        TH = TH + d[None] * k
        self.TH0, self.PH0 = TH, PH
        # 目と口の穴
        self.holes = {}
        mid = self.jm
        def row_at(z):
            P = self.sk.surf(TH[:, mid + 12], PH[:, mid + 12])
            return int(np.argmin(np.abs(P[:, 2] - z)))
        def col_at(x):
            r = row_at(1544)
            P = self.sk.surf(TH[r], PH[r])
            j = np.arange(mid, mid + 45)
            return int(j[np.argmin(np.abs(P[j, 0] - x))])
        r0 = row_at(1544.6) - self.EH // 2
        c0 = col_at(38.0) - self.EW // 2
        self.holes["eye_l"] = (r0, c0, self.EH, self.EW)
        self.holes["eye_r"] = (r0, 2 * mid - c0 - self.EW, self.EH, self.EW)
        P = self.sk.surf(TH[:, mid], PH[:, mid])
        rm = int(np.argmin(np.abs(P[:, 2] - 1488.6))) - self.MH // 2
        self.holes["mouth"] = (rm, mid - self.MW // 2, self.MH, self.MW)
        fixed = np.zeros((self.nhd, self.nc), bool)
        fixed[:3] = True
        fixed[-4:] = True
        mask = np.ones((self.nhd - 1, self.nc), bool)
        inner = np.zeros_like(fixed)
        for r, c, h, w in self.holes.values():
            fixed[r:r + h + 1, c:c + w + 1] = True
            mask[r:r + h, c:c + w] = False
            inner[r + 1:r + h, c + 1:c + w] = True
        # 口角の外どなりの列。口角を中心に扇形へ並べ、閉じた口でも面が折り返らないようにする
        r, c, h, w = self.holes["mouth"]
        k = np.arange(h + 1)
        self.fan = [(sg, r + k, np.full(h + 1, cc), (k / h * 2 - 1) * np.radians(dg), R) for sg, cc, dg, R in ((-1, c - 1, 30, 1.2), (1, c + w + 1, 30, 1.2))]
        for _, i, j, _, _ in self.fan:
            fixed[i, j] = True
        self.fixed, self.mask, self.inner = fixed, mask, inner
        self.H = Harmonic(self.nhd, self.nc, True, fixed, screen=.012)
        self.peri = {k: self.perimeter(*v) for k, v in self.holes.items()}
        self.jw = self.jaw_weight()

    def ring_curve(self, th):
        n = np.array(NECK_RING, float)
        full = np.vstack([n, (n[1:-1] * [-1, 1, 1])[::-1]])
        a = np.degrees(np.arctan2(full[:, 0], -(full[:, 1] - 34)))
        P = spline(full, 720, closed=True)
        ang = np.degrees(np.arctan2(P[:, 0], -(P[:, 1] - 34)))
        o = np.argsort(ang)
        ang, P = ang[o], P[o]
        ang = np.concatenate([ang - 360, ang, ang + 360]); P = np.vstack([P, P, P])
        return np.stack([np.interp(th, ang, P[:, k]) for k in range(3)], 1)

    @staticmethod
    def perimeter(r, c, h, w):
        """穴の縁の頂点を (行, 列, 上下, 0..1) の順に返す。左の中央から始まる"""
        up = [(r + i, c) for i in range(h // 2, 0, -1)] + [(r, c + j) for j in range(w)] + [(r + i, c + w) for i in range(0, h // 2 + 1)]
        lo = [(r + i, c) for i in range(h // 2, h)] + [(r + h, c + j) for j in range(w)] + [(r + i, c + w) for i in range(h, h // 2 - 1, -1)]
        return np.array(up), np.array(lo)

    def solve(self, e):
        """表情パラメータ e から、頭部グリッドの (th, ph) と顎の下がりを求める"""
        D = np.zeros((self.nhd, self.nc, 2))
        curves = {}
        for side, name in ((1, "eye_l"), (-1, "eye_r")):
            U, L, C_ = lid_curves(eye_weights(e, side))
            curves["crease" + name[3:]] = C_
            curves[name] = (U * [side, 1], L * [side, 1])
        mu, ml, jaw = mouth_curves(e["mouth"], e["w"])
        curves["mouth"] = (mu, ml)
        raw = e["mouth"] == "JawOpen"
        for name, (up, lo) in self.peri.items():
            for idx, cv in ((up, curves[name][0]), (lo, curves[name][1])):
                pts = resample(cv, len(idx))
                if name == "mouth" and jaw and not raw:                              # 顎の回転は最後に加えるので、その分を引いておく
                    pts = self.unjaw(pts, jaw, self.jw[idx[:, 0], idx[:, 1]])
                if name == "eye_r":
                    pts = pts[::-1]
                th, ph = self.sk.solve_xz(pts)
                D[idx[:, 0], idx[:, 1], 0] = th - self.TH0[idx[:, 0], idx[:, 1]]
                D[idx[:, 0], idx[:, 1], 1] = ph - self.PH0[idx[:, 0], idx[:, 1]]
        mu, ml = curves["mouth"]
        o = np.argsort(np.abs(ml[:, 0])); c1 = np.abs(ml[o[-1]]) if ml[o[-1], 0] < 0 else ml[o[-1]]
        near = [np.interp(abs(c1[0]) - 2.0, np.sort(np.abs(q[q[:, 0] > 0, 0])), q[q[:, 0] > 0, 1][np.argsort(np.abs(q[q[:, 0] > 0, 0]))]) for q in (mu, ml)]
        if jaw and not raw:
            c1 = self.unjaw(c1[None], jaw, np.array([.5]))[0]
        base = np.clip(np.arctan2(c1[1] - np.mean(near), 2.0), -.7, .7)                     # 唇の線をそのまま外へ延ばした向き
        for sg, i, j, a, R in self.fan:
            xz = np.stack([sg * (abs(c1[0]) + R * np.cos(a - base)), c1[1] - R * np.sin(a - base)], 1)
            th, ph = self.sk.solve_xz(xz)
            D[i, j, 0] = th - self.TH0[i, j]; D[i, j, 1] = ph - self.PH0[i, j]
        D = self.H.solve(D)
        return self.TH0 + D[..., 0], self.PH0 + D[..., 1], jaw, curves

    @staticmethod
    def unjaw(q, jaw, w):
        """顎が動いた後に q（正面図）へ来る、動く前の位置"""
        p = q.copy()
        for _ in range(4):
            P = np.stack([p[:, 0], np.full(len(p), -82.0), p[:, 1]], 1)
            p[:, 1] = q[:, 1] - jaw_move(P, jaw, w)[:, 2]
        return p

    def jaw_weight(self):
        """頂点ごとの顎への追従率。下唇は 1、上唇は 0、口角は 1/2 から頬へなだらかにつなぐ"""
        up, lo = self.peri["mouth"]
        n = np.zeros((self.nhd, self.nc, 1))
        for idx, a in ((up, 0.0), (lo, 1.0)):
            t = np.abs(np.linspace(-1, 1, len(idx)))
            n[idx[:, 0], idx[:, 1], 0] = .5 + (a - .5) * np.sqrt(1 - t ** 2)          # 楕円状に開く（角ばらない）
        for _, i, j, a, _ in self.fan:
            n[i, j, 0] = .5 + .32 * a / np.abs(a).max()
        near = self.H.solve(n)[..., 0]
        P = self.sk.surf(self.TH0, self.PH0)
        x, y, z = np.abs(P[..., 0]), P[..., 1], P[..., 2]
        far = smoothstep(10, -13, z - (1487 + (y + 80) * .16)) * smoothstep(16, -36, y) * smoothstep(-2, -58, y - .9 * x)
        d = np.hypot(x / 15, (z - 1487.5) / 8)
        w = lerp(near, far, smoothstep(.9, 2.1, d))
        w[-4:] = 0
        return w

    def expression_offset(self, P, e, jaw):
        """口と頬の追加変形 (mm)"""
        o = np.zeros_like(P)
        a = np.abs(P[..., 0])
        if jaw:
            o += jaw_move(P, jaw, self.jw)
            # 開くほど頬が縦に伸びて、少しこける
            c = np.exp(-((a - 43) / 13) ** 2 - ((P[..., 2] - 1494) / 17) ** 2) * smoothstep(5, -20, P[..., 1])
            o[..., 0] -= np.sign(P[..., 0]) * .20 * jaw * c
        if e["mouth"] in ("Smile", "Laugh"):
            c = np.exp(-((a - 34) / 14) ** 2 - ((P[..., 2] - 1512) / 13) ** 2) * smoothstep(-20, -45, P[..., 1])
            o[..., 1] -= 1.6 * c * e["w"]; o[..., 2] += 1.8 * c * e["w"]
        if e["mouth"] in ("U", "O"):
            c = np.exp(-(a / 10) ** 2 - ((P[..., 2] - 1485) / 9) ** 2) * smoothstep(-20, -45, P[..., 1])
            o[..., 1] -= (2.6 if e["mouth"] == "U" else 1.6) * c * e["w"]
        return o

    def head_points(self, e):
        th, ph, jaw, cv = self.solve(e)
        P = self.sk.surf(th, ph)
        # 閉じたまぶたは眼球に沿ってふくらむ
        bul = np.zeros(P.shape[:2])
        for s in (1, -1):
            sh = eye_weights(e, s)
            k = max(sh.get("shut", 0), sh.get("joy", 0), sh.get("wink", 0))
            if k:
                bul += .35 * k * np.exp(-((P[..., 0] * s - 38) / 15) ** 2 - ((P[..., 2] - 1545) / 8) ** 2) * (P[..., 1] < -10)
        P[..., 1] -= bul
        P = P + self.expression_offset(P, e, jaw)
        return P, cv, jaw

    # ----------------------------------------------------- 首から襟元
    def neck_points(self, last, prev):
        """頭部の最後の輪から、襟の内側に隠れる位置まで"""
        th = np.radians(self.th0)
        out = []
        zc = np.array([1440, 1425, 1410, 1396, 1384, 1373, 1362, 1350, 1335, 1318])
        # 首の断面（正面図の幅 43mm、側面図の前後 43mm、下で肩へ広がる）
        hw = curve([1318, 1340, 1356, 1370, 1384, 1398, 1415, 1440], [128, 112, 87, 60, 46.5, 41.5, 40, 40], "pchip")
        yf = curve([1318, 1340, 1356, 1370, 1384, 1398, 1415, 1440], [-54, -42, -31, -21, -13, -8.5, -10.5, -17])
        yb = curve([1318, 1340, 1356, 1370, 1384, 1398, 1415, 1440], [92, 90, 86, 80, 73, 67, 63, 64])
        rings = []
        for z in zc:
            w, f, b = float(hw(z)), float(yf(z)), float(yb(z))
            cy = (f + b) / 2 + 2
            dy = np.where(np.cos(th) > 0, cy - f, b - cy)
            nexp = 2.0 + .35 * smoothstep(1384, 1340, z)
            s, c = np.sin(th), np.cos(th)
            q = (np.abs(s) ** nexp + np.abs(c) ** nexp) ** (-1 / nexp)
            x, y = w * s * q, cy - dy * c * q
            zz = z + 0 * x
            # 肩側は低く、僧帽筋の線をつくる
            tilt = smoothstep(1390, 1340, z)
            zz = zz + tilt * (np.abs(s) ** 1.5 * -4 + 6 * (c < 0) * np.abs(c))
            rings.append(np.stack([x, y, zz], 1))
        R = np.array(rings)
        # 顎下の輪 → 首の最初の輪をなめらかに接続
        A = np.concatenate([prev[None], last[None], R], 0)
        t = np.array([-1, 0, 2.2] + [3.4 + k for k in range(len(R) - 1)], float)
        cs = CubicSpline(t, A, axis=0)
        ts = np.array(self.NECK_T)
        N = cs(ts)
        # 鎖骨
        a, z, y = np.abs(N[..., 0]), N[..., 2], N[..., 1]
        clav = 3.2 * np.exp(-((z - (1353 + .06 * a)) / 4.2) ** 2) * smoothstep(8, 20, a) * smoothstep(105, 70, a) * smoothstep(10, -10, y)
        pit = -3.4 * np.exp(-(a / 8) ** 2 - ((z - 1357) / 7) ** 2) * smoothstep(10, -5, y)
        stern = 1.8 * np.exp(-((a - (12 + (z - 1360) * .42)) / 5) ** 2) * smoothstep(1360, 1372, z) * smoothstep(1445, 1420, z) * smoothstep(5, -8, y)
        N[..., 1] -= clav + pit + stern
        # シャツに隠れる部分は、必ずシャツの 6 mm 以上内側へ収める
        from .body import shirt_sdf
        from .sdf import grad
        ang = np.radians(self.th0)
        line = np.where(np.cos(ang) > 0, 1394 - 29 * np.abs(np.cos(ang)) ** 1.25, 1394 + 4 * np.abs(np.cos(ang)))
        S = N.reshape(-1, 3); zl = np.tile(line, len(N))
        for _ in range(8):
            d = shirt_sdf(S) + 6
            m = smoothstep(2, -8, S[:, 2] - zl) * np.maximum(d, 0)
            S = S - grad(shirt_sdf, S) * m[:, None] * .8
        return S.reshape(N.shape)

    # ----------------------------------------------------- UV
    @staticmethod
    def uv_of(th, ph):
        """顔の正面に解像度を集中させた展開"""
        a = np.abs(th) / 180
        g = curve([0, 75 / 180, 1], [0, .80, 1], "pchip")(a)
        u = .5 + np.sign(th) * g * .5
        v = curve([-90, -70, 45, 90], [.20, .24, .90, 1.0])(ph)
        return u, v
