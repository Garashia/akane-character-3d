"""揺れる布の骨と、その動き。

スカートの骨は、腰のまわりに 12 本の鎖を下ろし、1 本を 5 節に分ける。節の点を、位置ベースの
計算 (Müller ほか 2006, Position Based Dynamics) で動かす: 長さ・隣どうしの間隔・脚との当たりを順に満たす。
Web 版 (web/src/cloth.js) も同じ式を使う。長さは mm、時間は秒。
"""
import numpy as np
from .core import *
from . import suit

CH, Z = 12, np.array([985.0, 850, 700, 530, 330, 120])
SEG = len(Z) - 1
ANG = np.arange(CH) * 2 * np.pi / CH                             # 0 = 正面, + = 本人の左


_TH, _ZH = np.linspace(-np.pi, np.pi, 61), np.linspace(70, 1130, 90)


def _table():
    """中心 (0, 10) から外を見たときの、両脚と腰のいちばん外側までの距離"""
    T, H = np.meshgrid(_TH, _ZH); t, h = T.ravel(), H.ravel(); D = np.stack([np.sin(t), -np.cos(t), 0 * t], 1); C = np.stack([0 * t, 0 * t + 10, h], 1); hi = np.full(len(t), 60.0); done = np.zeros(len(t), bool)
    for r in np.arange(236, 40, -5.0):
        q = suit.body_sdf(C + D * r) < 0; hi = np.where(q & ~done, r + 2.5, hi); done |= q
    R = hi.reshape(T.shape); low = _ZH < 880                      # 脚の間はふくらんだ断面でつなぐ
    for k in np.where(low)[0]:
        cx, cy, hw, d = suit.leg_section(np.clip(_ZH[k], 90, 985)); w = cx + hw; s, c = np.abs(np.sin(_TH)), np.abs(np.cos(_TH)); e = np.where(np.cos(_TH) > 0, d - cy + 10, cy + d - 10); R[k] = np.maximum(R[k], ((s / w) ** 2.3 + (c / np.maximum(e, 20)) ** 2.3) ** (-1 / 2.3))
    from scipy.ndimage import gaussian_filter
    return gaussian_filter(np.pad(R, ((3, 3), (0, 0)), mode="edge"), (1.2, .8), mode=("nearest", "wrap"))[3:-3] + 1.0


_HULL = None


def hull(th, z):
    """両脚と腰をまとめて包む断面までの距離"""
    global _HULL
    if _HULL is None:
        from scipy.interpolate import RegularGridInterpolator
        _HULL = RegularGridInterpolator((_ZH, _TH), _table(), bounds_error=False, fill_value=None)
    th, z = np.broadcast_arrays(np.asarray(th, float), np.asarray(z, float)); a = np.angle(np.exp(1j * th))
    return _HULL(np.stack([np.clip(z, 70, 1130).ravel(), a.ravel()], 1)).reshape(th.shape)


def at(th, z, r):
    return np.stack([r * np.sin(th), 10 - r * np.cos(th), z + 0 * r], -1)


GAP = np.array([7.0, 16, 34, 62, 88, 108])
_r = np.stack([hull(ANG, z) + g for z, g in zip(Z, GAP)], 1)
for _k in range(1, SEG + 1):
    _r[:, _k] = np.maximum(_r[:, _k], _r[:, _k - 1] + 5)                                         # 下へ行くほど広げる
NODES = np.stack([at(ANG, np.full(CH, z), _r[:, k]) for k, z in enumerate(Z)], 1)               # (鎖, 節, 3)


def bones():
    return [(f"Skirt{c:02d}_{k + 1}", NODES[c, k], NODES[c, k + 1], f"Skirt{c:02d}_{k}" if k else "Hips") for c in range(CH) for k in range(SEG)]


def extra():
    """浴衣のたもとの骨"""
    from .outfits import SLV, SLV_E, _AX, _AS
    c = _AX[np.abs(_AS - (SLV["s0"] * .35 + SLV["s1"] * .65)).argmin()]
    return [(f"Sleeve_{t}", c * [s, 1, 1], (c + SLV_E * SLV["D"]) * [s, 1, 1], f"LowerArm_{t}") for t, s in (("L", 1), ("R", -1))]


def weights(P, names, base):
    """スカートの頂点のウェイト。腰より上は base（体のウェイト）を使う"""
    n = len(P); W = np.zeros((n, len(names))); th = np.arctan2(P[:, 0], -(P[:, 1] - 10)) % (2 * np.pi); z = P[:, 2]
    u = th / (2 * np.pi) * CH; c0 = np.floor(u).astype(int) % CH; fu = u - np.floor(u)
    lv = np.zeros((n, SEG))
    for k in range(SEG):
        a = 1.0 if k == 0 else smoothstep(Z[k] + 34, Z[k] - 34, z); b = 0.0 if k == SEG - 1 else smoothstep(Z[k + 1] + 34, Z[k + 1] - 34, z); lv[:, k] = a - b
    top = smoothstep(995, 930, z)                                                              # 1 = すべてスカートの骨
    ix = {q: i for i, q in enumerate(names)}
    for k in range(SEG):
        for c, w in ((c0, 1 - fu), ((c0 + 1) % CH, fu)):
            for q in range(CH):
                m = c == q
                W[m, ix[f"Skirt{q:02d}_{k + 1}"]] += (w * lv[:, k] * top)[m]
    return W + base * (1 - top)[:, None]


# ------------------------------------------------------------------ 脚との当たり（骨の休み姿勢の座標で測る）
LEGZ = {"UpperLeg": (505.0, 905.0), "LowerLeg": (110.0, 520.0)}


def leg_table(n=33):
    """脚の断面の表 [中心 x, 中心 y, 半幅, 半奥行き] (mm)。ブラウザ側で使う"""
    out = {}
    for b, (z0, z1) in LEGZ.items():
        z = np.linspace(z0, z1, n); out[b] = dict(z=[z0, z1], t=np.stack(suit.leg_section(z), 1).round(2).tolist())
    return out


_LEG = {}


def _sec(bone, t):
    """脚の断面を表から引く（ブラウザ側と同じ 33 点の表）"""
    if bone not in _LEG:
        z0, z1 = LEGZ[bone]; _LEG[bone] = np.stack(suit.leg_section(np.linspace(z0, z1, 33)), 1)
    z0, z1 = LEGZ[bone]; f = (t - z0) / (z1 - z0) * 32; i = np.minimum(f.astype(int), 31); u = (f - i)[:, None]; T = _LEG[bone]; return (T[i] * (1 - u) + T[i + 1] * u).T


DIR = np.stack([np.sin(ANG), -np.cos(ANG)], 1)                                                 # 鎖ごとの、外向き (x, y)
MID = unit(DIR + np.roll(DIR, -1, 0))


def push(q, bone, side, m, D, turn=True):
    """脚の断面の外へ押し出す。q は脚の骨の休み姿勢の座標、m は余裕、D は布があるべき側（脚から見た向き）。

    前の鎖は脚の前、後ろの鎖は脚の後ろにあるはずなので、反対側へ回りこんだ点は D の向きへ戻す。
    turn: その戻しをするか（ももの高さの布はももだけ、すねの高さの布はすねだけを見る。座ると、すねが布の裏へ来るため）
    戻り値: 位置, 動かしたか, 反対側から戻したか
    """
    z0, z1 = LEGZ[bone]; x, y, z = q[:, 0] * side, q[:, 1], q[:, 2]; t = np.minimum(np.maximum(z, z0), z1); o = np.abs(z - t) / 60.0; k2 = 1 - o * o; near_ = k2 > .01
    if not near_.any():
        return q, near_, near_
    cx, cy, hw, d = _sec(bone, t); k = np.sqrt(np.maximum(k2, 1e-4)); a, b = np.maximum((hw + m) * k, 1e-3), np.maximum((d + m) * k, 1e-3); U, V, dx, dy = (x - cx) / a, (y - cy) / b, D[:, 0] * side / a, D[:, 1] / b
    A, Bb, C = dx * dx + dy * dy, U * dx + V * dy, U * U + V * V - 1; disc = Bb * Bb - A * C; hit = near_ & (disc > 0) & ((C < 0) | ((Bb < 0) & turn))
    if not hit.any():
        return q, hit, hit
    back = hit & (Bb < 0) & turn; s = (np.sqrt(np.maximum(disc, 0)) - Bb) / A; r = 1 / np.sqrt(np.maximum(C + 1, .015)); X = np.where(back, x + D[:, 0] * side * s, cx + (x - cx) * r); Y = np.where(back, y + D[:, 1] * s, cy + (y - cy) * r)
    return np.where(hit[:, None], np.stack([X * side, Y, z], 1), q), hit, back


def clearance():
    """休み姿勢で、節の点が脚の断面からどれだけ離れているか mm。余裕 m をこれより大きくすると、立っているだけで布が押されてしまう"""
    out = np.full((CH, SEG), 150.0)
    for k in range(1, SEG + 1):
        for b in LEGZ:
            for s in (1, -1):
                lo, hi = np.zeros(CH), np.full(CH, 150.0)
                for _ in range(13):
                    m = (lo + hi) / 2; _, h, _ = push(NODES[:, k], b, s, m, DIR); hi = np.where(h, m, hi); lo = np.where(h, lo, m)
                out[:, k - 1] = np.minimum(out[:, k - 1], lo)
    return out


class Sim:
    """節の点の動き。M(bone) は骨の姿勢 (R, t)、休み姿勢の座標 → 今の座標"""

    def __init__(self, info=None):
        i = info or {}
        self.stiff = np.asarray(i.get("stiff", [.60, .22, .10, .06, .05])); self.damp = i.get("damp", .10); self.grav = i.get("grav", 6.0); self.spread = i.get("spread", (.72, 1.22)); self.floor = i.get("floor", 0.0) + 5
        self.m = np.asarray(i.get("margin", np.full((CH, SEG), 12.0))); self.p = None
        self.len = np.linalg.norm(np.diff(NODES, axis=1), axis=2); self.side = np.linalg.norm(np.roll(NODES, -1, 0) - NODES, axis=2)

    def goal(self, M):
        """布が戻ろうとする位置。脚を深く曲げると、前の鎖は太ももとすねの上に乗る（座ったときに、ひざの上へ布が残る）"""
        R, t = M("Hips"); G = NODES @ R.T + t; self.k = np.broadcast_to(self.stiff, (CH, SEG)).copy(); front = smoothstep(-.5, .2, np.cos(ANG)); f, A = np.zeros((CH, SEG)), np.zeros((CH, SEG, 3))
        for s, n in ((1, "L"), (-1, "R")):
            Ru, tu = M(f"UpperLeg_{n}"); Rl, tl = M(f"LowerLeg_{n}"); fl = smoothstep(.55, .05, R[:, 2] @ Ru[:, 2]); w = (np.clip(.5 + s * np.sin(ANG) * 1.2, 0, 1) * front * fl)[:, None]; Q = NODES[:, 1:]
            f += w; A += w[..., None] * np.where((Q[..., 2] > 505)[..., None], Q @ Ru.T + tu, Q @ Rl.T + tl)
        G[:, 1:] += A - f[..., None] * G[:, 1:]; self.f = f; self.k = lerp(self.k, np.maximum(self.k, .5), f); return G

    def step(self, M, dt, wind=(0, 0, 0)):
        G = self.goal(M)
        if self.p is None:
            self.p = G.copy(); self.q = G.copy(); [self.solve(M) for _ in range(6)]; self.q = self.p.copy()
        n = max(1, int(np.ceil(dt / .0125))); h = dt / n
        for _ in range(n):
            v = (self.p - self.q) * (1 - self.damp) ** (h * 60); self.q = self.p.copy()
            self.p = self.p + v + np.array([wind[0], wind[1], wind[2] - self.grav * 1000 * .25]) * h * h; k = 1 - (1 - self.k) ** (h * 60)
            self.p[:, 1:] += (G[:, 1:] - self.p[:, 1:]) * k[..., None]; self.p[:, 0] = G[:, 0]
            for it in range(3):
                self.solve(M)
        return self.p

    def solve(self, M):
        p = self.p; nb = np.roll(np.arange(CH), -1)
        for k in range(1, SEG + 1):                                # 節ごとに: 隣との間隔 → 脚との当たり（節の点、隣との中点）
            d = p[nb, k] - p[:, k]; L = np.linalg.norm(d, axis=1); lo, hi = self.side[:, k] * self.spread[0], self.side[:, k] * self.spread[1]
            g = d * (np.where(L < lo, L - lo, np.where(L > hi, L - hi, 0)) / np.maximum(L, 1e-6) * .4)[:, None]; p[:, k] += g; p[nb, k] -= g
            g, w = self.out(M, p[:, k], self.m[:, k - 1], DIR, k); self.q[:, k] += (g - p[:, k]) * w; p[:, k] = g; q = (p[:, k] + p[nb, k]) / 2; g = (self.out(M, q, (self.m[:, k - 1] + self.m[nb, k - 1]) / 2, MID, k)[0] - q) * .75; p[:, k] += g; p[nb, k] += g; p[:, k, 2] = np.maximum(p[:, k, 2], self.floor)
        for k in range(SEG):                                       # 節と節の間。ひざの角が布を突き抜けないように
            m0, m1 = self.m[:, max(k - 1, 0)], self.m[:, k]
            for t in (1 / 3, 2 / 3):
                q = lerp(p[:, k], p[:, k + 1], t); g = (self.out(M, q, lerp(m0, m1, t), DIR, k + t)[0] - q) * .9
                if k:
                    w = (1 - t) ** 2 + t * t; p[:, k] += g * (1 - t) / w; p[:, k + 1] += g * t / w
                else:
                    p[:, k + 1] += g / t
        for k in range(SEG):                                       # 上から順に長さを守る
            d = p[:, k + 1] - p[:, k]; p[:, k + 1] = p[:, k] + d * (self.len[:, k] / np.maximum(np.linalg.norm(d, axis=1), 1e-6))[:, None]

    @staticmethod
    def out(M, q, m, D, lv):
        bk = np.zeros(len(q), bool)
        for b in LEGZ:
            for s, t in ((1, "L"), (-1, "R")):
                R, o = M(f"{b}_{t}"); r, hit, w = push((q - o) @ R, b, s, m, D, lv <= 3.2 if b == "UpperLeg" else lv >= 2.8)
                if hit.any():
                    q = np.where(hit[:, None], r @ R.T + o, q); bk |= w
        return q, bk[:, None]

    def rotations(self, M):
        """鎖ごとの骨の向き（全体座標の回転行列）。(鎖, 節) → 3x3"""
        R0, _ = M("Hips"); out = np.zeros((CH, SEG, 3, 3)); a = unit(np.diff(NODES, axis=1)); b = unit(np.diff(self.p, axis=1))
        for c in range(CH):
            R = R0
            for k in range(SEG):
                u, v = R @ a[c, k], b[c, k]; w = np.cross(u, v); s = u @ v; K = np.array([[0, -w[2], w[1]], [w[2], 0, -w[0]], [-w[1], w[0], 0]])
                R = (np.eye(3) + K + K @ K / max(1 + s, 1e-6)) @ R; out[c, k] = R
        return out


class Sleeve:
    """浴衣のたもと。前腕からぶら下がる 1 本の振り子"""

    def __init__(self, bone):
        _, h, t, self.parent = bone; self.h, self.len = np.asarray(h, float), float(np.linalg.norm(np.subtract(t, h))); self.axis = unit(np.subtract(t, h)); self.tip = None

    def step(self, M, dt, wind=(0, 0, 0)):
        R, o = M(self.parent); c = R @ self.h + o; d = R @ self.axis; g = c + unit(d * .45 + np.array([0, 0, -1.0])) * self.len
        if self.tip is None:
            self.tip, self.vel = g.copy(), np.zeros(3)
        n = max(1, int(np.ceil(dt / .0125))); h = dt / n
        for _ in range(n):
            self.vel = self.vel + ((g - self.tip) * 90 - self.vel * 9 + np.asarray(wind, float) * 500) * h; self.tip = self.tip + self.vel * h
        t = unit(self.tip - c); self.tip = c + t * self.len; w = np.cross(d, t); K = np.array([[0, -w[2], w[1]], [w[2], 0, -w[0]], [-w[1], w[0], 0]]); return (np.eye(3) + K + K @ K / max(1 + d @ t, 1e-6)) @ R


class Dress:
    """1 着の揺れる骨をまとめて動かし、姿勢 (rig.Pose) に書き込む"""

    def __init__(self, info=None, sleeves=False):
        self.sim = Sim(info) if info else None; self.sl = [(b[0], Sleeve(b)) for b in extra()] if sleeves else []

    def step(self, P, dt, wind=(0, 0, 0)):
        W = P.world(); M = lambda n: (W[n][0], W[n][1] - W[n][0] @ P.B[n][0])
        if self.sim:
            self.sim.step(M, dt, wind); R = self.sim.rotations(M)
            for c in range(CH):
                pr = W["Hips"][0]
                for k in range(SEG):
                    P.R[f"Skirt{c:02d}_{k + 1}"] = pr.T @ R[c, k]; pr = R[c, k]
        for n, s in self.sl:
            P.R[n] = W[s.parent][0].T @ s.step(M, dt, wind)
        return P

    def run(self, poses, dt, loop=True, warm=2):
        """姿勢の列に、布の動きを付ける。繰り返す動きは、落ち着くまで何周か回してから記録する"""
        for P in (poses * int(warm) + poses[len(poses) - int(len(poses) * (warm % 1)):] if loop else poses[:1] * 20):
            self.step(P, dt)
        for P in poses:
            self.step(P, dt)
        return poses
