"""工程 4 の土台: 首から足先までの体（素体）。

服は、この格子の一部を切り出してふくらませて作る。頂点の並びとウェイトが体と同じなので、
関節を曲げても体と服が同じ動きをする。寸法は mm。

設定画には服を着た姿しかないので、体の寸法は服の寸法から布の厚みとゆとりを引いて決めた。
"""
import os
import numpy as np
from .core import *
from .sdf import *
from .body import SHOULDER, ELBOW, WRIST, ARM_R, arm_axis
from .lower import CROTCH, FOOT_X
from . import limbs

N, HC, A0, A1, TOP = 104, 7, 36, 50, 58              # 胴の列数、袖ぐりの半列、袖ぐりの下端と上端、首の付け根の行
NA, ML = 56, 62                                      # 腕と脚の 1 周の列数
SOLE = 26.0                                          # 足裏の高さ（スニーカーの底の厚み。はだしのときは体ごと下げる）

# ------------------------------------------------------------------ 寸法表
_z = [1352, 1311, 1277, 1242, 1207, 1173, 1138, 1104, 1069, 1035, 1000, 965, 937, 902, 880, 850]
_tf = curve(_z, [-38, -57, -69, -76, -79, -79, -77, -77, -80, -86, -91.5, -95, -96, -95, -94, -93])
_tb = curve(_z, [84, 87, 84, 76, 67, 59.5, 57, 59, 64, 74, 87.5, 101, 109, 110, 104, 92])
_tw = curve(_z, [108, 112, 111, 109, 105, 99.5, 95.5, 97, 107, 122, 136.5, 148.5, 157, 163, 165, 165])
_n = [1318, 1340, 1356, 1370, 1384, 1398, 1415, 1440]
_nw, _nf, _nb = curve(_n, [128, 112, 87, 60, 46.5, 41.5, 40, 40]), curve(_n, [-54, -42, -31, -21, -13, -8.5, -10.5, -17]), curve(_n, [92, 90, 86, 80, 73, 67, 63, 64])
LG = np.array([  # z, 中心 x, 半幅, 前 y, 後 y — 膝から下はジーンズより細い、ふくらはぎと足首の形
    (985, 74, 70, -92, 99), (937, 80, 78, -96, 109), (902, 84, 80, -95.5, 109), (867, 86, 79, -96, 100), (833, 85.8, 77.5, -93, 89), (798, 84.8, 75, -90, 85),
    (764, 82, 71.5, -84.5, 83), (729, 79, 67, -77.5, 80), (694, 76, 62, -70.5, 75.5), (660, 73.4, 57.2, -62, 70), (625, 71.8, 52.6, -53.5, 66), (591, 69.8, 49.3, -46, 65),
    (556, 69.4, 47, -39, 69), (522, 72, 46.4, -28, 73), (487, 75.5, 45.4, -17.5, 79), (452, 80, 47.6, -11.5, 89), (418, 83.6, 49.4, -7.5, 96), (383, 85.6, 48.6, -4, 98),
    (349, 87, 45.4, -.5, 95.5), (314, 88, 41, 3, 91), (280, 88, 36.4, 6, 86), (245, 88, 32.4, 8.5, 82), (210, 88, 29.4, 10.5, 79), (176, 88, 27.6, 11.5, 78),
    (141, 88, 27, 12, 80), (110, 88, 28.4, 10, 86), (80, 88, 29, 6, 92)], float)
_l = [curve(LG[:, 0], LG[:, k]) for k in range(1, 5)]
TOES = [  # 根元 (x, y, z), 先端, 根元と先端の太さ。足の中心からの位置で、-x が内側
    ((-23, -84, 38), (-20.5, -115, 36.2), 12.4, 10.4), ((-4.5, -88, 37), (-1.5, -119, 34.2), 9.4, 8.2), ((9, -84, 36), (12.5, -113.5, 33.8), 8.8, 7.8),
    ((21, -78, 35.4), (24.5, -105, 33.4), 8.4, 7.4), ((31.5, -70, 35), (35, -95, 33), 8.6, 7.4)]


def _tip(x):
    return np.interp(x, [t[1][0] for t in TOES], [t[1][1] - t[3] for t in TOES]) + 127.4


def leg_section(z):
    """高さ z の脚の断面 (中心 x, 中心 y, 半幅, 半奥行き)"""
    cx, hw, a, b = (f(z) for f in _l)
    return cx, (a + b) / 2, hw, (b - a) / 2


def leg_sdf(p):
    x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]
    cx, cy, hw, d = leg_section(z)
    s = section(np.stack([x, y, z], 1), z, cx, cy, hw, d, d, 2.1)
    # 膝の皿とすね
    s = smin(s, ellipsoid(np.stack([x, y, z], 1), (70, -22, 554), (29, 20, 38)), 16)
    return s


def to_foot(p):
    """全体座標 → 足の座標（つま先を 4 度外へ向ける前）"""
    q = np.stack([np.abs(p[:, 0]) - FOOT_X, p[:, 1], p[:, 2]], 1)
    return q @ rot("z", 4.0)


def from_foot(q):
    return q @ rot("z", 4.0).T + [FOOT_X, 0, 0]


def foot_sdf(q):
    """足の座標での足の形"""
    d = ellipsoid(q, (0, 62, 56), (28.5, 36, 34))
    d = smin(d, capsule(q, (0, 44, 100), (0, 16, 84), 29.5, 28), 20)
    d = smin(d, capsule(q, (0, 16, 80), (1, -46, 49), 29, 21), 20)
    d = smin(d, ellipsoid(q, (2, -56, 46), (43, 40, 19.5)), 16)
    d = smin(d, ellipsoid(q, (9, 8, 42), (31, 70, 20)), 20)
    t = np.full(len(q), 1e9)
    for a, b, ra, rb in TOES:
        t = smin(t, capsule(q, a, b, ra, rb), 1.6)
    d = smin(d, t, 5)
    k = 5.0                                          # 足裏を平らに
    return -smin(-d, -(SOLE - q[:, 2]), k)


def arm_part(p):
    out = np.full(len(p), 400.0); m = p[:, 0] > 70
    if m.any():
        out[m] = _arm(p[m])
    return out


_AX = arm_axis(240)[16:92]; _AR = np.minimum(ARM_R(np.linspace(0, 1, 240)[16:92]), 34.6); _AT = unit(np.gradient(_AX, axis=0)); _TREE = None


def _arm(p):
    global _TREE
    if _TREE is None:
        from scipy.spatial import cKDTree
        _TREE = cKDTree(_AX)
    j = _TREE.query(p)[1]; d = p - _AX[j]; e = (j == 0) | (j == len(_AX) - 1); d = d - ((d * _AT[j]).sum(1) * ~e)[:, None] * _AT[j]
    return np.linalg.norm(d, axis=1) - _AR[j]


def body_sdf(p):
    """胴・肩・上腕・脚（足首まで）"""
    z = p[:, 2]
    q = np.stack([np.abs(p[:, 0]), p[:, 1], z], 1)
    f, b, w = _tf(z), _tb(z), _tw(z); cy = (f + b) / 2 + 4
    d = np.maximum(section(p, z, 0, cy, w, cy - f, b - cy, 2.3), z - 1354)
    # 胸
    d = smin(d, smin(ellipsoid(q, (59, -62, 1241), (58, 72, 60)), ellipsoid(q, (58, -46, 1274), (54, 58, 68)), 34), 30)
    # 首と、僧帽筋から肩先へ
    nw, nf, nb = _nw(z), _nf(z), _nb(z); cn = (nf + nb) / 2 + 2
    d = smin(d, np.maximum(section(p, z, 0, cn, nw, cn - nf, nb - cn, 2.0 + .35 * smoothstep(1384, 1340, z)), 1330 - z), 8)
    d = smin(d, capsule(q, (30, 44, 1362), (104, 24, 1334), 18, 26), 18)
    d = smin(d, smin(capsule(q, (104, 22, 1333), (120, 20, 1323), 29, 34), arm_part(q), 10), 16)
    # 腰
    d = smin(d, ellipsoid(q, (68, 44, 914), (74, 66, 74)), 34)
    d = -smin(-d, -(CROTCH + 14 * np.clip(np.abs(p[:, 1]) / 90, 0, 1) - z), 9)
    return smin(d, np.maximum(leg_sdf(p), z - 975), lerp(20, 5, smoothstep(66, 125, q[:, 0])))


def cast(f, C, D, r1=130.0, n=44):
    """中心 C から向き D へ進み、面に当たる位置"""
    lo = np.zeros(len(D)); hi = np.full(len(D), r1); found = np.zeros(len(D), bool)
    for r in np.linspace(3, r1, n):
        out = f(C + D * r) > 0
        hi = np.where(out & ~found, r, hi); lo = np.where(~out & ~found, r, lo); found |= out
    for _ in range(14):
        m = (lo + hi) / 2; out = f(C + D * m[:, None]) > 0
        hi = np.where(out, m, hi); lo = np.where(out, lo, m)
    return C + D * ((lo + hi) / 2)[:, None]


def load(neck):
    """作るのに 30 秒ほどかかるので、式と寸法が同じなら前回の結果を使う"""
    import hashlib, pickle
    h = hashlib.sha256(np.round(np.asarray(neck, float), 2).tobytes())
    for f in ("suit", "limbs", "sdf"):
        h.update(open(path("src", "akane", f + ".py"), "rb").read())
    h.update(repr((CROTCH, FOOT_X, SHOULDER, ELBOW, WRIST)).encode())
    p = path(".cache", f"suit_{h.hexdigest()[:12]}.pkl")
    if os.path.exists(p):
        return pickle.load(open(p, "rb"))
    b = Suit(neck); os.makedirs(path(".cache"), exist_ok=True); pickle.dump(b, open(p, "wb"))
    return b


class Suit:
    """V, F と、部位ごとの格子の番号。part: 0 胴, ±1 腕, ±2 脚, ±3 手"""

    def __init__(self, neck):
        self.build(np.asarray(neck, float))

    def build(self, neck):
        th = np.linspace(-np.pi, np.pi, N, endpoint=False)               # 0 = 正面, + = 本人の左。頭のメッシュの列と同じ並び
        s, c = np.sin(th), np.cos(th)
        self.th = th
        rows = []
        for i in range(A0 + 1):
            z = lerp(880, 1262, i / A0)
            f, b, w = float(_tf(z)), float(_tb(z)), float(_tw(z))
            cy = (f + b) / 2 + 5
            q = (np.abs(s) ** 2.3 + np.abs(c) ** 2.3) ** (-1 / 2.3)
            dip = -8 * smoothstep(930, 880, z) * np.exp(-(s / .35) ** 2)
            rows.append(np.stack([w * s * q, cy + np.where(c > 0, -(cy - f), b - cy) * np.abs(c) * q, z + dip], 1))
        side = np.abs(s) ** 3
        top = np.stack([lerp(108, 114, side) * s, np.where(c > 0, -62 * c, 82 * -c) + 18 * side, lerp(np.where(c > 0, 1326, 1342), 1360, side)], 1)
        for i in range(1, A1 - A0 + 1):
            rows.append(lerp(rows[A0], top, i / (A1 - A0)))
        for i in range(1, TOP - A1 + 1):
            rows.append(lerp(top, neck, i / (TOP - A1)))
        G = np.array(rows)
        mask = np.ones((TOP, N), bool)
        inner = np.zeros((TOP + 1, N), bool)
        loops = {}
        for sg, j in ((1, N // 2 + N // 4), (-1, N // 4)):
            mask[A0:A1, j - HC:j + HC] = False
            inner[A0 + 1:A1, j - HC + 1:j + HC] = True
            r, q0, h, w = A0, j - HC, A1 - A0, 2 * HC
            lp = np.array([(r, q0 + k) for k in range(w)] + [(r + k, q0 + w) for k in range(h)] + [(r + h, q0 + w - k) for k in range(w)] + [(r + h - k, q0) for k in range(h)])
            loops[sg] = lp
            u = (lp[:, 1] - j) / HC; v = (lp[:, 0] - r) / h * 2 - 1
            a = np.arctan2(v, u)
            G[lp[:, 0], lp[:, 1]] = np.stack([sg * (116 - .03 * np.sin(a) * 48), 20 + sg * np.cos(a) * 41, 1318 + np.sin(a) * 47], 1)
        idx = np.arange((TOP + 1) * N).reshape(TOP + 1, N)
        V = G.reshape(-1, 3).copy()
        F = grid_faces(TOP + 1, N, wrap=True, mask=mask)
        part = [np.zeros(len(V))]; row = [np.repeat(np.arange(TOP + 1), N)]
        fixed = [np.zeros(len(V), bool)]
        fixed[0][idx[TOP]] = True
        fixed[0][idx[inner]] = True
        # 腕
        AV, AF, _ = limbs.arm_mesh(full=True)
        cnt = {}
        for f in AF:
            for i in range(4):
                e = (f[i], f[(i + 1) % 4]); k = tuple(sorted(e)); cnt.setdefault(k, []).append(e)
        nxt = {e[0][0]: e[0][1] for e in cnt.values() if len(e) == 1}
        ring = [next(iter(nxt))]
        while nxt[ring[-1]] != ring[0]:
            ring.append(nxt[ring[-1]])
        ring = np.array(ring); assert len(ring) == NA
        NS = 9
        self.arm, self.hand = {}, {}
        axis = unit(ELBOW - SHOULDER)
        for sg in (1, -1):
            mir = np.array([sg, 1, 1.0])
            base = idx[loops[sg][:, 0], loops[sg][:, 1]]
            P0 = V[base]
            o = len(V)
            V = np.vstack([V, AV * mir]); F += [tuple(int(i) + o for i in (f if sg > 0 else f[::-1])) for f in AF]
            part.append(np.full(len(AV), 1.0 * sg)); row.append(np.full(len(AV), 100)); fixed.append(np.ones(len(AV), bool))
            # 輪の向きと位置を合わせる
            best = None
            for d in (1, -1):
                r2 = ring[::d] + o
                for k in range(NA):
                    q = np.roll(r2, k); e = ((V[q] - V[q].mean(0) - (P0 - P0.mean(0))) ** 2).sum()
                    if best is None or e < best[0]:
                        best = (e, q)
            end = best[1]
            RR = [base]
            ax = np.array([[112, 20, 1332], [122, 20, 1326], [136, 21.5, 1284]]) * mir
            c1 = V[end].mean(0); t1 = axis * mir
            u1 = V[end] - c1; r1 = np.linalg.norm(u1, axis=1, keepdims=True); u1 = u1 / r1
            for k in range(1, NS):
                t = k / NS
                P = lerp(P0, V[end], t) + np.array([0, 0, 0])
                V = np.vstack([V, P]); RR.append(np.arange(len(V) - NA, len(V)))
                part.append(np.full(NA, 1.0 * sg)); row.append(np.full(NA, k)); fixed.append(np.zeros(NA, bool))
            RR.append(end); RR = np.array(RR)
            self.arm[sg] = RR
            for i in range(NS):
                for j in range(NA):
                    k = (j + 1) % NA
                    F.append((RR[i, j], RR[i + 1, j], RR[i + 1, k], RR[i, k]))
        # 脚
        M = 10; j0, jb = N // 2, 0
        a, b = V[idx[0, j0]], V[idx[0, jb]]
        t = np.linspace(0, 1, M + 1)[1:-1]
        bridge = np.stack([0 * t, lerp(a[1], b[1], t) * (1 - .10 * np.sin(t * np.pi)), lerp(a[2], b[2], t) - 16 * np.sin(t * np.pi) ** .6], 1)
        bi = np.arange(len(V), len(V) + M - 1)
        V = np.vstack([V, bridge]); part.append(np.zeros(M - 1)); row.append(np.zeros(M - 1)); fixed.append(np.zeros(M - 1, bool))
        lz = np.concatenate([np.linspace(858, 640, 15), np.linspace(626, 505, 11), np.linspace(490, 215, 18), np.linspace(202, 118, 7)])
        self.leg = {}
        for sg in (1, -1):
            outer = [idx[0, (j0 + sg * k) % N] for k in range(N // 2 + 1)]
            ring0 = np.array(outer + list(bi[::-1])); m = len(ring0); assert m == ML
            P0 = V[ring0] * [sg, 1, 1]
            phi0 = np.unwrap(np.arctan2(P0[:, 0] - 86.0, -(P0[:, 1] - 5)))
            even = np.linspace(phi0[0], phi0[0] + 2 * np.pi * (m - 1) / m, m); even = even + (phi0 - even).mean()
            even0 = even
            R = [ring0]; Q = []; tagf = []
            for k, z in enumerate(lz):
                ph = lerp(phi0, even, smoothstep(0, 9, k + 1))
                cx, cy, hw, d = (float(v) for v in leg_section(z))
                ss, cc = np.sin(ph), np.cos(ph)
                q = (np.abs(ss) ** 2.1 + np.abs(cc) ** 2.1) ** (-1 / 2.1)
                Q.append(np.stack([cx + hw * ss * q, cy - d * cc * q, z + 0 * ss], 1)); tagf.append(False)
            # 足: 足首の前を軸に、輪を水平から垂直へ回して、つま先まで進む
            sn, cs = np.sin(even0), np.cos(even0)
            piv = np.array([0, -8.0, 113.0])
            full = lambda q: smin(foot_sdf(q), leg_sdf(from_foot(q)) + 200 * smoothstep(92, 60, q[:, 2]), 10)
            for ph in np.linspace(0, 90, 13)[1:]:
                f = np.radians(ph); e2 = np.array([0, np.cos(f), -np.sin(f)])
                C = piv + e2 * lerp(55, 53, ph / 90)
                D = sn[:, None] * np.array([1.0, 0, 0]) - cs[:, None] * e2
                Q.append(from_foot(cast(full, C, D))); tagf.append(True)
            warp = lambda q: np.stack([q[:, 0], q[:, 1] + _tip(q[:, 0]) * smoothstep(-50, -112, q[:, 1]), q[:, 2]], 1)
            for y in np.concatenate([np.linspace(-15, -78, 9), np.linspace(-83, -123, 11), [-125.6, -126.8]]):
                C = np.array([lerp(2, 5, smoothstep(-20, -90, y)), y, np.interp(y, [-126, -80, -40, -8], [34.5, 37, 46, 56])])
                D = np.stack([sn, 0 * sn, cs], 1) * [1.6, 1, 1]; D = unit(D)
                Q.append(from_foot(warp(cast(lambda q: foot_sdf(warp(q)), C, D, r1=70)))); tagf.append(True)
            # つま先を上下で閉じる
            last = to_foot(Q[-1]); half = (last + last[(ML - np.arange(ML) + 0) % ML]) / 2
            for q, ft in zip(Q, tagf):
                V = np.vstack([V, q * [sg, 1, 1]]); R.append(np.arange(len(V) - m, len(V)))
                part.append(np.full(m, 2.0 * sg)); row.append(np.full(m, len(R) - 1)); fixed.append(np.full(m, ft))
            R = np.array(R); self.leg[sg] = R
            for i in range(len(R) - 1):
                for j in range(m):
                    k = (j + 1) % m
                    F.append((R[i, j], R[i + 1, j], R[i + 1, k], R[i, k]))
            e = R[-1]
            j1 = int(np.argmin(np.abs(np.angle(np.exp(1j * (even0 - np.pi / 2)))))); j2 = int(np.argmin(np.abs(np.angle(np.exp(1j * (even0 + np.pi / 2))))))
            a_, b_ = j1, j1 + 1
            while (b_ - a_) < m - 1:                                            # 外側の角から、上下の列を順に縫い合わせる
                F.append((e[a_ % m], e[b_ % m], e[(b_ + 1) % m], e[(a_ - 1) % m])); a_ -= 1; b_ += 1
        self.legrows = len(lz)
        V = np.asarray(V); self.part = np.concatenate(part); self.row = np.concatenate(row); fixed = np.concatenate(fixed)
        used = np.zeros(len(V), bool)
        for f in F:
            used[list(f)] = True
        fixed |= ~used
        F = [f for f in F if len(set(f)) >= 3]
        free = ~fixed
        V = relax(V, F, body_sdf, fixed, iters=40, amount=.5)
        # 腕の付け根と足のつなぎ目をならす
        soft = np.zeros(len(V)); L = laplacian_matrix(len(V), F)
        for sg in (1, -1):
            soft[self.arm[sg][-2:]] = 1; soft[self.leg[sg][self.legrows - 2:self.legrows + 6]] = 1; soft[self.leg[sg][-6:]] = .25
        for _ in range(6):
            V = V + (L @ V - V) * (soft * .35)[:, None]
        # 面を外向きに揃える
        A = np.array([(f + f[-1:])[:4] for f in F]); n = np.cross(V[A[:, 2]] - V[A[:, 0]], V[A[:, 3]] - V[A[:, 1]])
        F = self.orient(V, F)
        self.V, self.F, self.idx, self.loops, self.inner, self.used = V, F, idx, loops, idx[inner], used
        self.top = idx[TOP]
        self.params()

    def params(self):
        """UV の元になる座標。部位ごとに (1 周の位置 0..1, 上端からの長さ mm)"""
        V, n = self.V, len(self.V)
        pa = {k: np.full((n, 2), np.nan) for k in ("torso", "arm1", "arm-1", "leg1", "leg-1")}
        L = np.linalg.norm(np.diff(V[self.idx].mean(1), axis=0), axis=1); L = np.concatenate([[0], np.cumsum(L)])
        pa["torso"][self.idx.ravel()] = np.stack([np.tile(np.arange(N) / N, TOP + 1), np.repeat(L[-1] - L, N)], 1)
        for sg in (1, -1):
            R = self.leg[sg]; c = V[R].mean(1); L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))])
            pa[f"leg{sg}"][R.ravel()] = np.stack([np.tile(np.arange(ML) / ML, len(R)), np.repeat(L, ML)], 1)
            R = self.arm[sg]; mir = np.array([sg, 1, 1.0]); ax = unit(ELBOW - SHOULDER) * mir
            c = V[R].mean(1); L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]); q = pa[f"arm{sg}"]
            # 腕のメッシュは、つなぎ目の輪の角度と並びをそろえる
            i = np.where((self.part == sg) & (self.row == 100))[0]; A = arm_axis(200) * mir; T = unit(np.gradient(A, axis=0))
            j = np.linalg.norm(V[i][:, None] - A[None], axis=2).argmin(1); S = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(A, axis=0), axis=1))])
            e1 = unit(np.array([0, 1.0, 0]) - T * T[:, 1:2]); e2 = np.cross(T, e1); d = V[i] - A[j]
            an = np.arctan2((d * e2[j]).sum(1), (d * e1[j]).sum(1)); pos = S[j] + (d * T[j]).sum(1)
            at = {int(v): (a, p) for v, a, p in zip(i, an, pos)}
            ra = np.unwrap([at[int(v)][0] for v in R[-1]]); s0 = np.mean([at[int(v)][1] for v in R[-1]])
            f = np.sign(ra[-1] - ra[0]); g = (an - ra[0]) * f % (2 * np.pi)
            q[i] = np.stack([np.interp(g, np.append((ra - ra[0]) * f, 2 * np.pi), np.append(np.arange(NA), NA) / NA) % 1, L[-1] + pos - s0], 1)
            q[R.ravel()] = np.stack([np.tile(np.arange(NA) / NA, len(R)), np.repeat(L, NA)], 1)
        self.param = pa
        self.block = []                                               # 面 → 部位
        P = self.part
        for f in self.F:
            k = [P[i] for i in f]; m = max(k, key=abs)
            self.block.append("torso" if m == 0 else f"leg{int(np.sign(m))}" if abs(m) == 2 else f"arm{int(np.sign(m))}")

    @staticmethod
    def orient(V, F):
        """隣り合う面の向きを順にそろえ、全体の体積が正になる側を外とする"""
        e = {}
        for i, f in enumerate(F):
            for k in range(len(f)):
                e.setdefault(tuple(sorted((f[k], f[(k + 1) % len(f)]))), []).append((i, f[k] < f[(k + 1) % len(f)]))
        F = list(F); state = np.zeros(len(F), int)
        for s0 in range(len(F)):
            if state[s0]:
                continue
            state[s0] = 1; st = [s0]; comp = [s0]
            while st:
                i = st.pop(); f = F[i]
                for k in range(len(f)):
                    key = tuple(sorted((f[k], f[(k + 1) % len(f)])))
                    me = next(d for j, d in e[key] if j == i)
                    for j, d in e[key]:
                        if not state[j]:
                            state[j] = state[i] * (1 if d != me else -1); st.append(j); comp.append(j)
            vol = 0.0
            for i in comp:
                f = F[i][::state[i]]
                for k in range(1, len(f) - 1):
                    vol += np.dot(V[f[0]], np.cross(V[f[k]], V[f[k + 1]]))
            for i in comp:
                F[i] = F[i][::state[i] * (1 if vol > 0 else -1)]
        return F
