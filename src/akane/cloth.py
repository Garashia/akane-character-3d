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
    z0, z1 = LEGZ[bone]; f = (t - z0) / (z1 - z0) * 32; i = np.minimum(f.astype(int), 31); u = (f - i)[..., None]; T = _LEG[bone]; return np.moveaxis(T[i] * (1 - u) + T[i + 1] * u, -1, 0)


DIR = np.stack([np.sin(ANG), -np.cos(ANG)], 1)                                                 # 鎖ごとの、外向き (x, y)
MID = unit(DIR + np.roll(DIR, -1, 0)); FRONT = np.cos(ANG) > .05
MIDS = [(1 / 3, 2 / 3)] * 3 + [(.13, .42, .72), (1 / 3, 2 / 3)]                             # 節と節の間で当たりを見る所。4 番目はひざのすぐ上から始まる


def push(q, bone, side, m, D, turn=True):
    """脚の断面の外へ押し出す。q は脚の骨の休み姿勢の座標、m は余裕、D は布があるべき側（脚から見た向き）。

    前の鎖は脚の前、後ろの鎖は脚の後ろにあるはずなので、反対側へ回りこんだ点は D の向きへ戻す。
    turn: その戻しをするか（ももの高さの布はももだけ、すねの高さの布はすねだけを見る。座ると、すねが布の裏へ来るため）
    戻り値: 位置, 動かしたか, 反対側から戻したか
    """
    z0, z1 = LEGZ[bone]; x, y, z = q[..., 0] * side, q[..., 1], q[..., 2]; t = np.minimum(np.maximum(z, z0), z1); o = np.abs(z - t) / 60.0; k2 = 1 - o * o; near_ = k2 > .01
    if not near_.any():
        return q, near_, near_
    cx, cy, hw, d = _sec(bone, t); k = np.sqrt(np.maximum(k2, 1e-4)); a, b = np.maximum((hw + m) * k, 1e-3), np.maximum((d + m) * k, 1e-3); U, V, dx, dy = (x - cx) / a, (y - cy) / b, D[..., 0] * side / a, D[..., 1] / b
    A, Bb, C = dx * dx + dy * dy, U * dx + V * dy, U * U + V * V - 1; disc = Bb * Bb - A * C; hit = near_ & (disc > 0) & ((C < 0) | ((Bb < 0) & turn))
    if not hit.any():
        return q, hit, hit
    back = hit & (Bb < 0) & turn; s = (np.sqrt(np.maximum(disc, 0)) - Bb) / A; r = 1 / np.sqrt(np.maximum(C + 1, .015)); X = np.where(back, x + D[..., 0] * side * s, cx + (x - cx) * r); Y = np.where(back, y + D[..., 1] * s, cy + (y - cy) * r)
    return np.where(hit[..., None], np.stack([X * side, Y, z], -1), q), hit, back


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
    """節の点の動き。いくつもの動きを同時に計算できるよう、配列の先頭は「動きの番号」（1 つだけなら大きさ 1）。

    M(bone) は骨の姿勢 (R [n,3,3], t [n,3])。休み姿勢の座標 → 今の座標
    """

    def __init__(self, info=None):
        i = info or {}
        self.stiff = np.asarray(i.get("stiff", [.60, .22, .10, .06, .05])); self.damp = i.get("damp", .10); self.grav = i.get("grav", 6.0); self.spread = i.get("spread", (.72, 1.22)); self.floor = np.asarray(i.get("floor", 0.0), float).reshape(-1, 1) + 14          # 地面の高さ mm（動きごとに違ってよい）
        self.m = np.asarray(i.get("margin", np.full((CH, SEG), 12.0))); self.p = None; self.fold = {}
        self.len = np.linalg.norm(np.diff(NODES, axis=1), axis=2); self.side = np.linalg.norm(np.roll(NODES, -1, 0) - NODES, axis=2)

    @staticmethod
    def put(M, Q):
        """休み姿勢の点 Q → 今の座標"""
        R, t = M; return np.einsum("nij,...j->n...i", R, Q) + t.reshape(len(t), *[1] * (Q.ndim - 1), 3)

    def goal(self, M):
        """布が戻ろうとする位置。

        ・脚を深く曲げると、前の鎖は太ももの上に乗る（座ったときに、ひざの上へ布が残る）
        ・ひざから先は、すねが前へ出ていればその上に乗り、そうでなければ真下へ垂れる
        ・地面より下へ行く分は、外側へ広がって地面に置かれる
        """
        R, t = M("Hips"); B = len(R); G = self.put((R, t), NODES); front = smoothstep(-.5, .2, np.cos(ANG)); f, A, H = np.zeros((B, CH)), np.zeros((B, CH, SEG, 3)), np.zeros((B, CH)); Q = NODES[:, 1:]; over = (Q[..., 2] > 505)[None, ..., None]
        for s, n in ((1, "L"), (-1, "R")):
            U, L = M(f"UpperLeg_{n}"), M(f"LowerLeg_{n}"); Ru, Rl = U[0], L[0]; fl = smoothstep(.72, .38, (R[:, :, 2] * Ru[:, :, 2]).sum(1)); self.fold[n] = ((Ru[:, :, 2] * Rl[:, :, 2]).sum(1) < -.6)[:, None]
            w = np.clip(.5 + s * np.sin(ANG) * 1.2, 0, 1) * front * fl[:, None]; H += w * (1 - smoothstep(.1, .5, -Rl[:, 2, 1]))[:, None]; f += w; A += w[..., None, None] * np.where(over, self.put(U, Q), self.put(L, Q))
        G[:, :, 1:] += A - f[..., None, None] * G[:, :, 1:]; self.k = lerp(self.stiff, np.maximum(self.stiff, .5), f[..., None]); D = np.einsum("nij,cj->nci", R, np.hstack([DIR, np.zeros((CH, 1))])); D[..., 2] = 0; D = unit(D)
        for k in range(1, SEG + 1):
            a = G[:, :, k - 1]
            if k >= 4 and H.any():
                G[:, :, k] = lerp(G[:, :, k], a - np.array([0, 0, 1.0]) * self.len[:, k - 1, None], H[..., None])
            lo = G[:, :, k, 2] < self.floor
            if lo.any():
                dz = self.floor - a[..., 2]; q = a + D * np.sqrt(np.maximum(self.len[:, k - 1] ** 2 - dz ** 2, 0))[..., None]; q[..., 2] = self.floor; G[:, :, k] = np.where(lo[..., None], q, G[:, :, k])
        return np.where((f > 1e-3).any(1)[:, None, None, None], self.lay(G), G)

    def lay(self, G):
        """道のり G に沿って、布の長さのとおりに節を置き直す。曲げたひざや腰で道のりが縮んだ分、すそが先へ進む（たるみを余らせない）"""
        d = np.diff(G, axis=2); L = np.linalg.norm(d, axis=3); a = np.concatenate([np.zeros((*L.shape[:2], 1)), np.cumsum(L, 2)], 2); u = d / np.maximum(L, 1e-6)[..., None]; s = np.cumsum(self.len, 1); O = G.copy(); n, c = np.ogrid[:len(G), :CH]
        for k in range(SEG):
            i = np.minimum((a[:, :, 1:] < s[:, k, None]).sum(2), SEG - 1); O[:, :, k + 1] = G[n, c, i] + u[n, c, i] * (s[:, k] - a[n, c, i])[..., None]
        O[:, :, 1:, 2] = np.maximum(O[:, :, 1:, 2], self.floor[..., None]); return O

    def step(self, M, dt, wind=(0, 0, 0)):
        """dt は秒（動きごとに違ってよい）"""
        G = self.goal(M); dt = np.broadcast_to(np.asarray(dt, float), (len(G),))
        if self.p is None:
            self.p = G.copy(); self.q = G.copy(); [self.solve(M) for _ in range(6)]; self.q = self.p.copy()
        n = max(1, int(np.ceil(dt.max() / .0125 - 1e-6))); h = (dt / n)[:, None, None, None]; k = 1 - (1 - self.k[..., None]) ** (h * 60); w = np.array([wind[0], wind[1], wind[2] - self.grav * 1000 * .25])
        for _ in range(n):
            v = (self.p - self.q) * (1 - self.damp) ** (h * 60); self.q = self.p.copy(); self.p = self.p + v + w * h * h
            self.p[:, :, 1:] += (G[:, :, 1:] - self.p[:, :, 1:]) * k; self.p[:, :, 0] = G[:, :, 0]
            for it in range(3):
                self.solve(M)
        return self.p

    def solve(self, M):
        p = self.p; nb = np.roll(np.arange(CH), -1); pv = np.roll(np.arange(CH), 1)
        for k in range(1, SEG + 1):                                # 節ごとに: 隣との間隔 → 脚との当たり（節の点、隣との中点）
            x = p[:, :, k]; d = x[:, nb] - x; L = np.linalg.norm(d, axis=2); lo, hi = self.side[:, k] * self.spread[0], self.side[:, k] * self.spread[1]
            g = d * (np.where(L < lo, L - lo, np.where(L > hi, L - hi, 0)) / np.maximum(L, 1e-6) * .4)[..., None]; x = x + g - g[:, pv]
            y, w = self.out(M, x, self.m[:, k - 1], DIR, k); self.q[:, :, k] += (y - x) * w; x = y; q = (x + x[:, nb]) / 2; g = (self.out(M, q, (self.m[:, k - 1] + self.m[nb, k - 1]) / 2, MID, k)[0] - q) * .75; p[:, :, k] = x + g + g[:, pv]
        for k in range(SEG):                                       # 節と節の間。ひざの角が布を突き抜けないように
            m0, m1 = self.m[:, max(k - 1, 0)], self.m[:, k]
            for t in MIDS[k]:
                q = lerp(p[:, :, k], p[:, :, k + 1], t); g = (self.out(M, q, lerp(m0, m1, t), DIR, k + t)[0] - q) * .9
                if k:
                    w = (1 - t) ** 2 + t * t; p[:, :, k] += g * (1 - t) / w; p[:, :, k + 1] += g * t / w
                else:
                    p[:, :, k + 1] += g / t
        for k in range(SEG):                                       # 上から順に長さを守る
            d = p[:, :, k + 1] - p[:, :, k]; p[:, :, k + 1] = p[:, :, k] + d * (self.len[:, k] / np.maximum(np.linalg.norm(d, axis=2), 1e-6))[..., None]; p[:, :, k + 1, 2] = np.maximum(p[:, :, k + 1, 2], self.floor)

    def out(self, M, q, m, D, lv):
        bk = np.zeros(q.shape[:2], bool)
        for b in LEGZ:
            for s, t in ((1, "L"), (-1, "R")):
                R, o = M(f"{b}_{t}"); r, hit, w = push((q - o[:, None]) @ R, b, s, m, D, lv <= 3.2 if b == "UpperLeg" else (lv >= 2.8) & ~(self.fold[t] & FRONT))      # 正座では、すねの前側が地面を向くので、前の布は相手にしない
                if hit.any():
                    q = np.where(hit[..., None], r @ R.transpose(0, 2, 1) + o[:, None], q); bk |= w
        return q, bk[..., None]

    def rotations(self, M):
        """鎖ごとの骨の向き（全体座標の回転行列）。[動き, 鎖, 節, 3, 3]"""
        R0, _ = M("Hips"); B = len(R0); out = np.zeros((B, CH, SEG, 3, 3)); a = unit(np.diff(NODES, axis=1)); b = unit(np.diff(self.p, axis=2)); R = np.repeat(R0[:, None], CH, 1)
        for k in range(SEG):
            R = turn(np.einsum("ncij,cj->nci", R, a[:, k]), b[:, :, k]) @ R; out[:, :, k] = R
        return out


def turn(u, v):
    """u を v へ重ねる最小の回転"""
    w = np.cross(u, v); s = (u * v).sum(-1)[..., None, None]; K = np.zeros((*w.shape, 3)); K[..., 0, 1], K[..., 0, 2], K[..., 1, 0], K[..., 1, 2], K[..., 2, 0], K[..., 2, 1] = -w[..., 2], w[..., 1], w[..., 2], -w[..., 0], -w[..., 1], w[..., 0]
    return np.eye(3) + K + K @ K / np.maximum(1 + s, 1e-6)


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
        self.sim = Sim(info) if info else None; self.sleeves = sleeves; self.sl = None

    def step(self, Ps, dt, wind=(0, 0, 0)):
        """Ps: 同時に進める姿勢の列（動きごとに 1 つ）"""
        Ps = Ps if isinstance(Ps, (list, tuple)) else [Ps]; dt = np.broadcast_to(np.asarray(dt, float), (len(Ps),)); names = ["Hips"] + [f"{b}_{t}" for b in LEGZ for t in "LR"] + ([b[3] for b in extra()] if self.sleeves else []); W = [P.carry(names) for P in Ps]; mem = {}
        def M(n):
            if n not in mem:
                mem[n] = np.stack([w[n][0] for w in W]), np.stack([w[n][1] for w in W])
            return mem[n]
        if self.sim:
            self.sim.step(M, dt, wind); R = self.sim.rotations(M); H = M("Hips")[0][:, None]; L = np.concatenate([np.broadcast_to(H[:, :, None], (len(Ps), CH, 1, 3, 3)), R[:, :, :-1]], 2).transpose(0, 1, 2, 4, 3) @ R
            for i, P in enumerate(Ps):
                P.R.update({f"Skirt{c:02d}_{k + 1}": L[i, c, k] for c in range(CH) for k in range(SEG)})
        if self.sleeves:
            self.sl = self.sl or [[(b[0], Sleeve(b)) for b in extra()] for _ in Ps]
            for i, P in enumerate(Ps):
                for n, s in self.sl[i]:
                    P.R[n] = W[i][s.parent][0].T @ s.step(W[i].__getitem__, dt[i], wind)
        return Ps

    def run(self, poses, dt, loop=True, warm=.5):
        """1 つの動きに、布の揺れを付ける"""
        self.many([(poses, dt, loop)], warm); return poses

    def many(self, jobs, warm=.5):
        """いくつもの動き (姿勢の列, 1 コマの秒, 繰り返すか) をまとめて計算する。繰り返す動きは、終わりの warm 周ぶんを先に回して落ち着かせる"""
        pre = [ps[len(ps) - max(1, int(len(ps) * warm)):] if loop else ps[:1] * 20 for ps, _, loop in jobs]; dt = np.array([d for _, d, _ in jobs]); n0, n1 = max(map(len, pre)), max(len(ps) for ps, _, _ in jobs); spare = lambda P: P.copy()
        for i in range(n0):                                        # 長さの違う動きは、短いほうを最初の姿勢で待たせる
            self.step([spare(q[max(0, i - n0 + len(q))]) for q in pre], dt)
        for i in range(n1):
            self.step([ps[i] if i < len(ps) else spare(ps[-1]) for ps, _, _ in jobs], dt)
        return [ps for ps, _, _ in jobs]


def ground(clips, lift):
    """動きごとの、体の原点から見た地面の高さ mm。履き物の厚みの分だけ下にあるが、座る動きでは腰が地面に着くので 0"""
    return [0.0 if c in ("Sit", "Seiza") else -lift for c in clips]


def embed():
    """.blend に入れる「布の計算.py」の中身。上の計算をそのまま写し、体の形から求めた数値だけを書き込む"""
    import inspect, json
    from . import core
    for b in LEGZ:
        _sec(b, np.array([sum(LEGZ[b]) / 2]))
    js = lambda a: json.dumps(np.round(np.asarray(a, float), 2).tolist(), separators=(",", ":")); src = lambda *f: "\n\n\n".join(inspect.getsource(x).rstrip() for x in f)
    head = f"""# スカートとたもとの布の計算（.blend の中に入っているスクリプト。src/akane/cloth.py から自動で作る）
#
# 使い方: 3D ビューで N キー → 「あかね」タブ → 「いまの動きで布を計算」。長さは mm、時間は秒。
import numpy as np

CH, SEG = {CH}, {SEG}
ANG = np.arange(CH) * 2 * np.pi / CH
NODES = np.array({js(NODES)})
LEGZ = {LEGZ!r}
_LEG = {{{", ".join(f"{k!r}: np.array({js(v)})" for k, v in _LEG.items())}}}
MIDS = {MIDS!r}
SLEEVES = {[(n, np.round(h, 2).tolist(), np.round(t, 2).tolist(), p) for n, h, t, p in extra()]!r}
"""
    mid = "\n\nDIR = np.stack([np.sin(ANG), -np.cos(ANG)], 1)\nMID = unit(DIR + np.roll(DIR, -1, 0)); FRONT = np.cos(ANG) > .05\n\n\n"
    return head + "\n\n" + src(core.smoothstep, core.lerp, core.unit) + mid + src(_sec, push, Sim, turn, Sleeve) + "\n\n\n" + open(core.path("src", "akane", "sway.py"), encoding="utf8").read()
