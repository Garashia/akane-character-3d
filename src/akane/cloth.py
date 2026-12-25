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


def push(q, bone, side, m):
    """脚の断面の外へ押し出す。q は脚の骨の休み姿勢の座標、m は余裕"""
    z0, z1 = LEGZ[bone]; x, y, z = q[:, 0] * side, q[:, 1], q[:, 2]; t = np.clip(z, z0, z1); cx, cy, hw, d = suit.leg_section(t)
    o = np.abs(z - t) / 60.0; k = np.sqrt(np.clip(1 - o * o, 0, 1)); a, b = (hw + m) * k, (d + m) * k
    u, v = x - cx, y - cy; e = np.hypot(u / np.maximum(a, 1e-3), v / np.maximum(b, 1e-3)); s = np.where((e < 1) & (k > .05), 1 / np.maximum(e, .12), 1)
    return np.stack([(cx + u * s) * side, cy + v * s, z], 1), s > 1


class Sim:
    """節の点の動き。M(bone) は骨の姿勢 (R, t)、休み姿勢の座標 → 今の座標"""

    def __init__(self, info=None):
        i = info or {}
        self.stiff = np.asarray(i.get("stiff", [.60, .22, .10, .06, .05])); self.damp = i.get("damp", .10); self.grav = i.get("grav", 6.0); self.spread = i.get("spread", (.72, 1.22))
        self.m = np.asarray(i.get("margin", np.full((CH, SEG), 12.0))); self.p = None
        self.len = np.linalg.norm(np.diff(NODES, axis=1), axis=2); self.side = np.linalg.norm(np.roll(NODES, -1, 0) - NODES, axis=2)

    def goal(self, M):
        R, t = M("Hips"); return NODES @ R.T + t

    def step(self, M, dt, wind=(0, 0, 0)):
        G = self.goal(M)
        if self.p is None:
            self.p = G.copy(); self.q = G.copy()
        n = max(1, int(np.ceil(dt / .0125))); h = dt / n
        for _ in range(n):
            v = (self.p - self.q) * (1 - self.damp) ** (h * 60); self.q = self.p.copy()
            self.p = self.p + v + np.array([wind[0], wind[1], wind[2] - self.grav * 1000 * .25]) * h * h; k = 1 - (1 - self.stiff) ** (h * 60)
            self.p[:, 1:] += (G[:, 1:] - self.p[:, 1:]) * k[None, :, None]; self.p[:, 0] = G[:, 0]
            for it in range(3):
                self.solve(M)
        return self.p

    def solve(self, M):
        p = self.p
        nb = np.roll(p, -1, 0); d = nb - p; L = np.linalg.norm(d, axis=2); lo, hi = self.side * self.spread[0], self.side * self.spread[1]
        c = np.where(L < lo, L - lo, np.where(L > hi, L - hi, 0)) / np.maximum(L, 1e-6) * .5; c[:, 0] = 0; g = d * c[..., None] * .8; p += g; p -= np.roll(g, 1, 0)
        for k in (0, .5):                                        # 節の点と、隣の節との中点
            q = lerp(p, np.roll(p, -1, 0), k)[:, 1:].reshape(-1, 3); m = lerp(self.m, np.roll(self.m, -1, 0), k).ravel(); q0 = q.copy()
            for b in LEGZ:
                for s, t in ((1, "L"), (-1, "R")):
                    R, o = M(f"{b}_{t}"); r, hit = push((q - o) @ R, b, s, m); q = np.where(hit[:, None], r @ R.T + o, q)
            g = (q - q0).reshape(CH, SEG, 3); p[:, 1:] += g * (1 if k == 0 else .75)
            if k:
                p[:, 1:] += np.roll(g, 1, 0) * .75
        for k in range(SEG):                                       # 上から順に長さを守る
            d = p[:, k + 1] - p[:, k]; p[:, k + 1] = p[:, k] + d * (self.len[:, k] / np.maximum(np.linalg.norm(d, axis=1), 1e-6))[:, None]

    def rotations(self, M):
        """鎖ごとの骨の向き（全体座標の回転行列）。(鎖, 節) → 3x3"""
        R0, _ = M("Hips"); out = np.zeros((CH, SEG, 3, 3)); a = unit(np.diff(NODES, axis=1)); b = unit(np.diff(self.p, axis=1))
        for c in range(CH):
            R = R0
            for k in range(SEG):
                u, v = R @ a[c, k], b[c, k]; w = np.cross(u, v); s = u @ v; K = np.array([[0, -w[2], w[1]], [w[2], 0, -w[0]], [-w[1], w[0], 0]])
                R = (np.eye(3) + K + K @ K / max(1 + s, 1e-6)) @ R; out[c, k] = R
        return out
