"""工程 5: 骨格、スキンウェイト、Blender のアーマチュア、姿勢の計算。

座標は mm。骨は (名前, 始点, 終点, 親)。左右は _L / _R で終わる。
"""
import numpy as np
from .core import *
from .limbs import JOINTS, FINGERS, EAR_HOOK
from .body import SHOULDER, ELBOW, WRIST, arm_axis

HIPJ, KNEE, ANKLE, BALL, TOE = (np.array(v, float) for v in ((84, 8, 902), (75, 17, 512), (88, 48, 92), (84, -62, 30), (82, -138, 26)))
HAIR_G = {"F": 0, "FL": 46, "SL": 96, "BL": 140, "B": 180, "BR": -140, "SR": -96, "FR": -46}


def bones(hair=None):
    from .face_parts import eye_pivot, IRIS
    EYE_P = eye_pivot()
    B = [("Hips", (0, 10, 930), (0, 8, 1010), None), ("Spine", (0, 8, 1010), (0, 4, 1130), "Hips"), ("Chest", (0, 4, 1130), (0, 22, 1345), "Spine"),
         ("Neck", (0, 32, 1372), (0, 22, 1468), "Chest"), ("Head", (0, 22, 1468), (0, 22, 1680), "Neck")]
    for s, t in ((1, "L"), (-1, "R")):
        m = np.array([s, 1, 1.0])
        B += [(f"Eye_{t}", EYE_P * m, EYE_P * m + (np.array([IRIS["x"], -60, IRIS["z"]]) - EYE_P) * m * .5, "Head"),
              (f"Shoulder_{t}", np.array([22, 14, 1352]) * m, SHOULDER * m + [0, 0, -2], "Chest"),
              (f"UpperArm_{t}", SHOULDER * m, ELBOW * m, f"Shoulder_{t}"), (f"LowerArm_{t}", ELBOW * m, WRIST * m, f"UpperArm_{t}"),
              (f"Hand_{t}", WRIST * m, (WRIST + (JOINTS["Middle"][0] - WRIST) * .92) * m, f"LowerArm_{t}")]
        for f, J in JOINTS.items():
            p = f"Hand_{t}"
            for k in range(3):
                B.append((f"{f}{k + 1}_{t}", J[k] * m, J[k + 1] * m, p)); p = f"{f}{k + 1}_{t}"
        B += [(f"UpperLeg_{t}", HIPJ * m, KNEE * m, "Hips"), (f"LowerLeg_{t}", KNEE * m, ANKLE * m, f"UpperLeg_{t}"),
              (f"Foot_{t}", ANKLE * m, BALL * m, f"LowerLeg_{t}"), (f"Toe_{t}", BALL * m, TOE * m, f"Foot_{t}"),
              # 肩と股の補助骨: 腕・腿の回転の半分だけ回り、布のつぶれと角を防ぐ
              (f"ArmHalf_{t}", SHOULDER * m, lerp(SHOULDER, ELBOW, .30) * m, f"Shoulder_{t}"), (f"LegHalf_{t}", HIPJ * m, lerp(HIPJ, KNEE, .22) * m, "Hips"),
              # 前腕の補助骨: 手のひねりの半分だけ回り、手首のねじれを前腕全体へ散らす
              (f"ForeHalf_{t}", lerp(ELBOW, WRIST, .45) * m, WRIST * m, f"LowerArm_{t}"),
              (f"Bust_{t}", np.array([56, -40, 1262]) * m, np.array([72, -140, 1240]) * m, "Chest"),
              (f"Earring1_{t}", (EAR_HOOK + [0, 0, 3]) * m, (EAR_HOOK + [0, 0, -12]) * m, "Head"),
              (f"Earring2_{t}", (EAR_HOOK + [0, 0, -12]) * m, (EAR_HOOK + [0, 0, -52]) * m, f"Earring1_{t}")]
    if hair:
        for g, (a, b, c) in hair.items():
            B += [(f"Hair{g}1", a, b, "Head"), (f"Hair{g}2", b, c, f"Hair{g}1")]
    return [(n, np.asarray(h, float), np.asarray(t, float), p) for n, h, t, p in B]


# ------------------------------------------------------------------ ウェイト
def norm4(W, n):
    """上位 4 本だけ残して正規化する"""
    names = list(W)
    A = np.stack([np.broadcast_to(W[k], (n,)) for k in names], 1).copy()
    A = np.clip(A, 0, None)
    if A.shape[1] > 4:
        cut = np.sort(A, axis=1)[:, -4][:, None]
        A[A < cut] = 0
    A[A < .004] = 0
    A /= np.maximum(A.sum(1, keepdims=True), 1e-9)
    return {k: A[:, i] for i, k in enumerate(names) if A[:, i].max() > 0}


def smooth(W, V, F, iters, amount=.5, hold=None):
    L = laplacian_matrix(len(V), F)
    names = list(W)
    A = np.stack([np.broadcast_to(W[k], (len(V),)) for k in names], 1).copy()
    A0 = A.copy()
    for _ in range(iters):
        A = A + (L @ A - A) * amount
        if hold is not None:
            A = lerp(A, A0, hold[:, None])
    return {k: A[:, i] for i, k in enumerate(names)}


def torso(P):
    """胴の Hips / Spine / Chest / Neck"""
    z = P[:, 2]
    a, b, c = smoothstep(965, 1055, z), smoothstep(1085, 1190, z), smoothstep(1368, 1412, z)
    return {"Hips": 1 - a, "Spine": a * (1 - b), "Chest": a * b * (1 - c), "Neck": c}


def leg_split(P):
    x, y, z = P.T
    side = smoothstep(-16, 16, x)
    # 前は鼠径部、後ろは臀部の下で曲がる
    top = np.where(y < 10, 940, 925) - 8 * smoothstep(60, 0, np.abs(x))
    leg = smoothstep(top, top - 118, z)
    knee = smoothstep(KNEE[2] + 62, KNEE[2] - 62, z + (y - 20) * .12)
    W = {"Hips": 1 - leg}
    half = 4 * leg * (1 - leg) * .80                                       # 付け根の中間だけ補助骨へ
    W["Hips"] = W["Hips"] * (1 - half)
    for t, s in (("L", side), ("R", 1 - side)):
        W[f"LegHalf_{t}"] = half * s
        W[f"UpperLeg_{t}"] = leg * s * (1 - knee) * (1 - half); W[f"LowerLeg_{t}"] = leg * s * knee * (1 - half)
    return W


def shirt_weights(m):
    """身頃と袖。腕の影響は「袖ぐりからの段数」で決め、胸や脇へ漏らさない"""
    P = m.V / MM
    W = torso(P)
    n = len(P)
    W["Chest"] = W["Chest"] + W.pop("Neck")
    for t, s in (("L", 1), ("R", -1)):
        q = P * [s, 1, 1]
        on = (m.sside == s)
        ring = q[on & (m.srow == 0)]
        d = np.min(np.linalg.norm(q[:, None] - ring[None], axis=2), axis=1)
        top = smoothstep(1285, 1365, q[:, 2])
        r0 = lerp(.22, .46, top)                                                          # 脇の下は弱く、肩の上は強く
        a = np.where(on, lerp(r0, 1, smoothstep(0, 5.5, m.srow)), r0 * np.exp(-(d / lerp(20, 34, top)) ** 2) * (q[:, 0] > 0))
        full = smoothstep(.42, 1.0, a); half = np.clip(a / .5, 0, 1) * (1 - full)
        half = np.where(a < .5, smoothstep(0, .5, a), 1 - full)
        clav = .70 * smoothstep(20, 100, q[:, 0]) * smoothstep(1275, 1350, q[:, 2])
        rest = 1 - np.clip(full + half, 0, 1)
        for k in list(W):
            if not k.endswith(("_L", "_R")) or k.startswith("Bust"):
                W[k] = W[k] * np.where(q[:, 0] > 0, rest * (1 - clav), 1)
        W[f"UpperArm_{t}"] = full; W[f"ArmHalf_{t}"] = half; W[f"Shoulder_{t}"] = rest * clav * (q[:, 0] > 0)
        bust = .62 * np.exp(-((q[:, 0] - 66) / 46) ** 2 - ((q[:, 2] - 1240) / 48) ** 2) * smoothstep(-70, -125, q[:, 1])
        W[f"Bust_{t}"] = bust; W["Chest"] = np.clip(W["Chest"] - bust, 0, 1)
    # 裾はジーンズと同じ動きにする（脚を上げても突き抜けない）
    lw = leg_split(P)
    h = smoothstep(1035, 965, P[:, 2])
    for k in set(W) | set(lw):
        W[k] = W.get(k, 0) * (1 - h) + lw.get(k, 0) * h
    return norm4(smooth(W, m.V, m.F, 4), n)


def body_weights(b, top=None):
    """素体。b は suit.Suit、top は頭のメッシュ側の首の輪のウェイト（つなぎ目をそろえる）"""
    from .suit import TOP, N
    P, n = b.V, len(b.V)
    W = {k: np.asarray(v, float).copy() for k, v in torso(P).items()}
    lw = leg_split(P); h = smoothstep(1035, 965, P[:, 2]) * (np.abs(b.part) != 1); h = np.where(np.abs(b.part) == 2, 1, h)
    for k in set(W) | set(lw):
        W[k] = W.get(k, 0 * h) * (1 - h) + lw.get(k, 0 * h) * h
    for t, s in (("L", 1), ("R", -1)):
        q = P * [s, 1, 1]; on = b.part == s; R = b.arm[s]
        srow = np.where(on, b.row, -1.0); srow[R[0]] = 0; srow[R[-1]] = len(R) - 1
        d = np.min(np.linalg.norm(q[:, None] - q[R[0]][None], axis=2), axis=1)
        tp = smoothstep(1280, 1350, q[:, 2]); r0 = lerp(.22, .46, tp); near = (b.part == 0) & (q[:, 0] > 0)
        a = np.where(on, lerp(r0, 1, smoothstep(0, 5.5, srow)), r0 * np.exp(-(d / lerp(18, 32, tp)) ** 2) * near)
        full = smoothstep(.42, 1.0, a); half = np.where(a < .5, smoothstep(0, .5, a), 1 - full)
        clav = .70 * smoothstep(20, 100, q[:, 0]) * smoothstep(1275, 1345, q[:, 2]) * (near | on)
        rest = 1 - np.clip(full + half, 0, 1)
        for k in W:
            if not k.endswith(("_L", "_R")):
                W[k] = np.where(near | on, W[k] * rest * (1 - clav), W[k])
        W[f"UpperArm_{t}"] = full; W[f"ArmHalf_{t}"] = half; W[f"Shoulder_{t}"] = rest * clav
        bust = .62 * np.exp(-((q[:, 0] - 62) / 44) ** 2 - ((q[:, 2] - 1240) / 46) ** 2) * smoothstep(-62, -112, q[:, 1]) * (b.part == 0)
        W[f"Bust_{t}"] = bust; W["Chest"] = np.clip(W["Chest"] - bust, 0, 1)
        # 足先
        L = b.part == 2 * s; f = smoothstep(134, 88, P[:, 2]) * L
        toe = smoothstep(-48, -84, P[:, 1]) * L
        W[f"LowerLeg_{t}"] = W[f"LowerLeg_{t}"] * (1 - f); W[f"Foot_{t}"] = f * (1 - toe); W[f"Toe_{t}"] = f * toe
    hold = (b.row == 100) & (np.abs(b.part) == 1)
    W = smooth(W, P, b.F, 5, hold=hold * 1.0)
    # 前腕と手
    m = Mesh("a"); i = np.where(hold)[0]; mp = np.full(n, -1); mp[i] = np.arange(len(i))
    m.V = P[i] * MM; m.F = [tuple(int(mp[k]) for k in f) for f in b.F if all(hold[k] for k in f)]
    A = arm_weights(m)
    for k, v in A.items():
        W.setdefault(k, np.zeros(n)); W[k][i] = v
    for k in W:
        if k not in A:
            W[k][i] = 0
    W = norm4(W, n)
    if top is not None:
        for r in range(6):
            t = 1 - r / 6; ix = b.idx[TOP - r]
            for k in set(W) | set(top):
                W.setdefault(k, np.zeros(n)); W[k][ix] = lerp(W[k][ix], top.get(k, np.zeros(N)), t)
        W = norm4(W, n)
    return W


def jeans_weights(m):
    return norm4(smooth(leg_split(m.V / MM), m.V, m.F, 5), len(m.V))


def arm_weights(m):
    P = m.V / MM
    n = len(P)
    W = {}
    ax = arm_axis(300)
    kE = int(np.argmin(np.linalg.norm(ax - ELBOW, axis=1)))
    L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(ax, axis=0), axis=1))])
    for t, s in (("L", 1), ("R", -1)):
        sel = P[:, 0] * s > 0
        q = P * [s, 1, 1]
        D = np.linalg.norm(q[:, None] - ax[None, ::3], axis=2); pos = L[::3][D.argmin(1)]
        # 手首より先は手の軸で測る
        A = unit(JOINTS["Middle"][0] - WRIST)
        h = (q - WRIST) @ A
        el = smoothstep(L[kE] - 34, L[kE] + 34, pos)
        wr = smoothstep(-20, 16, h)
        up, lo, hand = (1 - el), el * (1 - wr), wr
        fing = {}
        seg = []
        for f, J in JOINTS.items():
            for k in range(3):
                a, b = J[k], J[k + 1]
                d = b - a; u = np.clip(((q - a) @ d) / (d @ d), 0, 1)
                seg.append((f, k, np.linalg.norm(q - a - u[:, None] * d, axis=1), ((q - a) @ unit(d))))
        dist = np.stack([v[2] for v in seg], 1)
        own = dist.reshape(n, 5, 3).min(2).argmin(1)                                     # 最も近い指
        for i, (f, J) in enumerate(JOINTS.items()):
            me = own == i
            g = np.stack([(q - J[k]) @ unit(J[k + 1] - J[k]) for k in range(3)], 1)
            w = 6.0 if f != "Thumb" else 8.0
            e1 = smoothstep(-w, w, g[:, 0]) * me * (smoothstep(20, 13, dist[:, 3 * i:3 * i + 3].min(1)) if f == "Thumb" else 1)
            e2 = smoothstep(-5, 5, g[:, 1]) * e1; e3 = smoothstep(-4.5, 4.5, g[:, 2]) * e2
            for k, v in ((1, e1 - e2), (2, e2 - e3), (3, e3)):
                fing[f"{f}{k}"] = v * hand
            hand = hand * (1 - e1)
        fh = smoothstep(L[kE] + 30, L[kE] + .86 * np.linalg.norm(WRIST - ELBOW), pos)        # 手首へ近いほどひねりに付いていく
        for k, v in dict(UpperArm=up, LowerArm=lo * (1 - fh), ForeHalf=lo * fh, Hand=hand, **fing).items():
            W[f"{k}_{t}"] = v * sel
    W = norm4(smooth(W, m.V, m.F, 2, .4), n)
    return W


def head_weights(m, nhd, nc):
    """顔は頭、首の下は胸へ"""
    P = m.V / MM
    x, y, z = P.T
    front = smoothstep(30, -30, y)
    j = smoothstep(lerp(1500, 1452, front), lerp(1428, 1408, front), z)                   # 頭→首
    j = np.where(np.arange(len(P)) < (nhd - 2) * nc, np.minimum(j, .55 * smoothstep(1482, 1455, z) * smoothstep(-40, 10, y)), j)
    c = smoothstep(1408, 1366, z)
    W = {"Head": 1 - j, "Neck": j * (1 - c), "Chest": j * c}
    n0 = m.tag["skin"][1]
    W = smooth(W, m.V, m.F, 3, .4, hold=(np.arange(len(P)) < (nhd - 8) * nc) * 1.0)
    for k in W:                                                                             # 目や口の内壁は頭に固定
        W[k][n0:] = 1.0 if k == "Head" else 0.0
    return norm4(W, len(P))


def hair_flow(m, main):
    """細い毛の、揺れの割り当てに使う位置 0..1。毛の長さではなく、まわりの毛束の値を写す。

    短い毛に長い毛束と同じ割り当てをすると、数 cm の間で根元から毛先までの動きがそろわず、折れ曲がる
    """
    from scipy.ndimage import gaussian_filter1d
    from scipy.spatial import cKDTree
    k = main.attr["layer"] >= 2; T = cKDTree(main.V[k] / MM); d, i = T.query(m.V / MM, 60); w = np.exp(-(d / np.maximum(d[:, :1] + 12, 1)) ** 2); q = (main.attr["t"][k][i] * w).sum(1) / w.sum(1)
    c, t, out = m.attr["clump"], np.round(m.attr["t"], 5), np.zeros(len(q))
    for j in np.unique(c):
        s = np.where(c == j)[0]; u, inv = np.unique(t[s], return_inverse=True); f = np.bincount(inv, q[s]) / np.bincount(inv)
        out[s] = np.maximum.accumulate(gaussian_filter1d(f, 5, mode="nearest"))[inv]
    return out


def hair_weights(m, main=None):
    t, th = hair_flow(m, main) if main is not None else m.attr["t"], m.attr["th"]
    ang = np.array(list(HAIR_G.values()), float)
    names = list(HAIR_G)
    d = np.abs((th[:, None] - ang[None] + 180) % 360 - 180)
    w = np.clip(1 - d / 48, 0, None); w /= np.maximum(w.sum(1, keepdims=True), 1e-9)
    a = smoothstep(.34, .62, t); b = smoothstep(.62, .90, t)
    W = {"Head": 1 - a}
    for i, g in enumerate(names):
        W[f"Hair{g}1"] = a * (1 - b) * w[:, i]; W[f"Hair{g}2"] = a * b * w[:, i]
    return norm4(W, len(t))


def hair_chains(hair):
    """毛束の実際の位置から、房ごとの骨 2 本を決める"""
    t, th, P = hair.attr["t"], hair.attr["th"], hair.V / MM
    ly = hair.attr["layer"]
    out = {}
    for g, a in HAIR_G.items():
        d = np.abs((th - a + 180) % 360 - 180)
        pts = []
        for lo, hi in ((.34, .46), (.60, .72), (.93, 1.01)):
            s = (d < 26) & (t >= lo) & (t < hi) & (ly >= 2)
            pts.append(P[s].mean(0))
        if g in ("F", "B"):
            for p in pts:
                p[0] = 0
        out[g] = pts
    for a, b in (("FL", "FR"), ("SL", "SR"), ("BL", "BR")):                              # 左右対称に揃える
        for i in range(3):
            q = (out[a][i] + out[b][i] * [-1, 1, 1]) / 2
            out[a][i], out[b][i] = q, q * [-1, 1, 1]
    return out


def simple(m, f):
    """tag の範囲ごとに 1 本の骨へ割り当てる"""
    W = {}
    n = len(m.V)
    for tag, (a, b) in m.tag.items():
        k = f(tag)
        if k:
            W.setdefault(k, np.zeros(n))[a:b] = 1
    return W


def all_weights(face, parts):
    """全部品の mesh.W を埋める"""
    for n, m in parts.items():
        if n == "Akane_Head":
            m.W = head_weights(m, face.nhd, face.nc)
        elif n.startswith("Akane_Eye_") and not n.endswith("Sclera"):
            m.W = {f"Eye_{n.split('_')[2]}": np.ones(len(m.V))}
        elif n in ("Akane_Hair", "Akane_HairFly"):
            m.W = hair_weights(m, parts["Akane_Hair"] if n == "Akane_HairFly" else None)
        elif n == "Akane_Shirt":
            m.W = shirt_weights(m)
        elif n == "Akane_Jeans":
            m.W = jeans_weights(m)
        elif n == "Akane_Arms":
            m.W = arm_weights(m)
        elif n == "Akane_Shoes":
            P = m.V / MM
            toe = smoothstep(-48, -84, P[:, 1]) * smoothstep(75, 45, P[:, 2] - 20 * smoothstep(-60, -100, P[:, 1]))
            L = P[:, 0] > 0
            m.W = norm4({"Foot_L": (1 - toe) * L, "Toe_L": toe * L, "Foot_R": (1 - toe) * ~L, "Toe_R": toe * ~L}, len(P))
        elif n == "Akane_Ankles":
            P = m.V / MM; f = smoothstep(132, 86, P[:, 2]); L = P[:, 0] > 0
            m.W = norm4({"LowerLeg_L": (1 - f) * L, "Foot_L": f * L, "LowerLeg_R": (1 - f) * ~L, "Foot_R": f * ~L}, len(P))
        elif n == "Akane_Earrings":
            P = m.V / MM; L = P[:, 0] > 0; k = smoothstep(EAR_HOOK[2] - 9, EAR_HOOK[2] - 15, P[:, 2])
            m.W = norm4({"Earring1_L": (1 - k) * L, "Earring2_L": k * L, "Earring1_R": (1 - k) * ~L, "Earring2_R": k * ~L}, len(P))
        else:
            m.W = {"Head": np.ones(len(m.V))}


# ------------------------------------------------------------------ 姿勢の計算（numpy）
def blend(A, B, t):
    """回転行列どうしの球面線形補間"""
    from scipy.spatial.transform import Rotation as Ro
    a = Ro.from_matrix(A)
    return (a * Ro.from_rotvec((a.inv() * Ro.from_matrix(B)).as_rotvec() * t)).as_matrix()


def axis(v, deg):
    """任意軸まわりの回転行列"""
    v = unit(np.asarray(v, float)); a = np.radians(deg)
    K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]])
    return np.eye(3) + np.sin(a) * K + (1 - np.cos(a)) * K @ K


class Pose:
    """骨の回転を「親の姿勢の中での、全体座標軸まわりの回転」で持つ簡易 FK"""

    def __init__(self, B):
        self.B = {n: (h, t, p) for n, h, t, p in B}
        self.order = [n for n, *_ in B]
        self.R = {}
        self.T = np.zeros(3)                       # Hips の移動 mm

    def rot(self, name, x=0, y=0, z=0):
        """度。x: 前後（+で前へ倒す）, y: 左右の傾き, z: ひねり。続けて呼ぶと重なる"""
        r = rot("z", z) @ rot("y", y) @ rot("x", x)
        self.R[name] = r @ self.R.get(name, np.eye(3))
        return self

    def finish(self):
        """補助骨の回転を決める。クリップの最後に必ず呼ぶ"""
        for t in "LR":
            for h, b in (("ArmHalf", "UpperArm"), ("LegHalf", "UpperLeg")):
                self.R[f"{h}_{t}"] = blend(np.eye(3), self.R.get(f"{b}_{t}", np.eye(3)), .5)
            R = self.R.get(f"Hand_{t}")
            if R is not None:                                                # 手の回転から、前腕の軸まわりのひねりだけを取り出す
                a = unit(self.B[f"Hand_{t}"][0] - self.B[f"LowerArm_{t}"][0])
                v = np.array([R[2, 1] - R[1, 2], R[0, 2] - R[2, 0], R[1, 0] - R[0, 1]]) @ a
                self.R[f"ForeHalf_{t}"] = axis(a, np.degrees(np.arctan2(v, 1 + np.trace(R))) )
        return self

    def world(self):
        W = {}
        for n in self.order:
            h, t, p = self.B[n]
            r = self.R.get(n, np.eye(3))
            if p is None:
                W[n] = (r, h + self.T)
            else:
                Rp, op = W[p]
                W[n] = (Rp @ r, op + Rp @ (h - self.B[p][0]))
        return W

    def carry(self, names):
        """骨ごとの「休み姿勢の座標 → 今の座標」(R, t)。必要な骨とその親だけを計算する"""
        W = {}

        def go(n):
            if n not in W:
                h, _, p = self.B[n]; r = self.R.get(n, np.eye(3))
                if p is None:
                    W[n] = (r, h + self.T - r @ h)
                else:
                    Rp, tp = go(p); R = Rp @ r; W[n] = (R, Rp @ h + tp - R @ h)
            return W[n]
        return {n: go(n) for n in names}

    def rs(self, name, side, x=0, y=0, z=0):
        """左側の値で書き、右側では鏡像にする"""
        k = 1 if side == "L" else -1
        return self.rot(f"{name}_{side}", x, y * k, z * k)

    def curl(self, side, deg, fingers=("Index", "Middle", "Ring", "Little"), spread=0.0, thumb=0.0):
        """指を曲げる。deg は 1 節あたりの角度（数値か 3 節分の列）"""
        from .limbs import B_, C_
        M = np.diag([-1.0, 1, 1]) if side == "R" else np.eye(3)
        for i, f in enumerate(("Index", "Middle", "Ring", "Little")):
            if f in fingers:
                for k, a in enumerate(np.broadcast_to(deg, 3)):
                    r = axis(-B_, a)
                    if k == 0 and spread:
                        r = axis(C_, (1.4 - i) * -spread) @ r
                    n = f"{f}{k + 1}_{side}"; self.R[n] = M @ r @ M @ self.R.get(n, np.eye(3))
        if thumb:
            J = JOINTS["Thumb"]; ax = unit(np.cross(J[2] - J[0], (JOINTS["Little"][0] - J[1])))
            for k, a in enumerate((.5, 1.0, .9)):
                n = f"Thumb{k + 1}_{side}"; self.R[n] = M @ axis(ax, thumb * a) @ M @ self.R.get(n, np.eye(3))
        return self

    def ik(self, up, lo, end, target, pole, pole0, end_rot=None):
        """2 本骨の IK。end の始点を target (mm) へ置き、関節を pole の向きへ曲げる"""
        W = self.world()
        par = self.B[up][2]
        Rp = W[par][0]
        h0, k0, a0 = self.B[up][0], self.B[lo][0], self.B[end][0]
        hip = W[up][1]
        l1, l2 = np.linalg.norm(k0 - h0), np.linalg.norm(a0 - k0)
        d = np.asarray(target, float) - hip
        D = min(np.linalg.norm(d), (l1 + l2) * .9995)
        d = unit(d)
        ca = np.clip((l1 ** 2 + D ** 2 - l2 ** 2) / (2 * l1 * D), -1, 1)
        def hinge(d, p):
            n = unit(p - d * (p @ d))
            return n, np.cross(d, n)
        n, lat = hinge(d, np.asarray(pole, float))
        k = hip + l1 * (d * ca + n * np.sqrt(1 - ca ** 2))
        a = hip + d * D
        _, lat0 = hinge(unit(a0 - h0), np.asarray(pole0, float))
        def align(v0, v1):
            f = lambda v, x: np.stack([(e := unit(x - unit(v) * (x @ unit(v)))), unit(v), np.cross(e, unit(v))], 1)
            return f(v1, lat) @ f(v0, lat0).T
        R1, R2 = align(k0 - h0, k - hip), align(a0 - k0, a - k)
        self.R[up], self.R[lo] = Rp.T @ R1, R1.T @ R2
        if end_rot is not None:
            self.R[end] = R2.T @ end_rot
        return self

    def leg(self, side, ankle, foot=(0, 0, 0), knee_out=0.0, toe=0.0, pole=None):
        """足首を ankle (mm, 全体座標) へ。foot は足の全体座標での回転（度）、toe はつま先の反り"""
        s = 1 if side == "L" else -1
        f = np.array(foot, float) * [1, s, s]
        yaw = self.world()["Hips"][0] @ np.array([0, -1.0, 0]) * .5 + rot("z", f[2]) @ np.array([0, -1.0, 0]) * .5
        self.ik(f"UpperLeg_{side}", f"LowerLeg_{side}", f"Foot_{side}", ankle, rot("z", s * knee_out) @ yaw if pole is None else np.array(pole, float) * [s, 1, 1], (0, -1.0, 0),
                rot("z", f[2]) @ rot("y", f[1]) @ rot("x", f[0]))
        self.R[f"Toe_{side}"] = rot("x", toe)
        return self

    def arm(self, side, wrist, elbow=(.5, .6, -.6), hand=None):
        """手首を wrist へ。左手の値で書き、右手は鏡像。elbow は肘を向ける方向"""
        m = np.array([1 if side == "L" else -1, 1, 1.0])
        r = None
        if hand is not None:
            r = rot("z", hand[2] * m[0]) @ rot("y", hand[1] * m[0]) @ rot("x", hand[0])
        def solve():
            self.ik(f"UpperArm_{side}", f"LowerArm_{side}", f"Hand_{side}", np.array(wrist, float) * m, np.array(elbow, float) * m,
                    np.array([.25, 1.0, 0]) * m, r)
        self.R.pop(f"Shoulder_{side}", None)
        solve()
        # 腕を上げるほど肩甲骨も上がる
        W = self.world(); Rc = W["Chest"][0]
        up = float((Rc.T @ (W[f"LowerArm_{side}"][1] - W[f"UpperArm_{side}"][1]))[2]) / 238
        e = float(smoothstep(-.6, .95, up))
        if e > 0:
            self.R[f"Shoulder_{side}"] = rot("y", -30 * e * m[0]); solve()
        return self

    def reach(self, side, wrist, elbow, palm=None, fingers=None, e=1.0, pron=None, flex=0.0, dev=0.0):
        """手首を wrist へ伸ばし、手のひらを palm、指先を fingers の向きへ、関節の可動域の中でできるだけ向ける。

        値は左手で書き、右手は鏡像。pron（回内 +）, flex（掌屈 +）, dev（橈屈 +）で直接決めることもできる。
        e (0..1) は今の姿勢からの割合"""
        from .limbs import A_, B_, C_
        if e <= 0:
            return self
        q = self.copy(); q.arm(side, wrist, elbow, None)
        W = q.world(); M = np.diag([1.0 if side == "L" else -1.0, 1, 1])
        o = lambda n: M @ W[f"{n}_{side}"][1]
        u, l = unit(o("LowerArm") - o("UpperArm")), unit(o("Hand") - o("LowerArm"))
        f = unit(l - u * (l @ u)); m = np.cross(u, f); c = l @ u
        sup = -np.sqrt(max(1 - c * c, 0)) * u + c * f
        if pron is None:
            d = np.asarray(palm, float); pron = float(np.clip(np.degrees(np.arctan2(-(d @ sup), d @ m)), -80, 80))
        a = np.radians(pron); p = np.cos(a) * m - np.sin(a) * sup
        if fingers is not None:
            d = unit(np.asarray(fingers, float)); flex, dev = (float(np.degrees(np.arcsin(np.clip(d @ v, -1, 1)))) for v in (p, np.cross(p, l)))
        a, b = np.sin(np.radians(np.clip(flex, -60, 70))), np.sin(np.radians(np.clip(dev, -35, 20)))
        fin = unit(np.sqrt(max(1 - a * a - b * b, .01)) * l + a * p + b * np.cross(p, l)); p = unit(p - fin * (p @ fin))
        k = np.sign(np.cross(-C_, A_) @ B_)
        H = np.stack([fin, p, k * np.cross(p, fin)], 1) @ np.stack([A_, -C_, B_], 1).T
        q.R[f"Hand_{side}"] = W[f"LowerArm_{side}"][0].T @ (M @ H @ M)
        for n in ("Shoulder", "UpperArm", "LowerArm", "Hand"):
            n = f"{n}_{side}"; self.R[n] = blend(self.R.get(n, np.eye(3)), q.R.get(n, np.eye(3)), min(e, 1.0))
        return self

    def twist(self, side, deg):
        """前腕をひねる。+ で回内"""
        a = unit(self.B[f"Hand_{side}"][0] - self.B[f"LowerArm_{side}"][0])
        self.R[f"Hand_{side}"] = axis(a, deg if side == "L" else -deg) @ self.R.get(f"Hand_{side}", np.eye(3))
        return self

    def copy(self):
        q = Pose.__new__(Pose); q.B, q.order, q.R, q.T = self.B, self.order, {k: v.copy() for k, v in self.R.items()}, self.T.copy()
        return q

    def mix_arm(self, side, wrist, elbow, hand, e):
        """今の腕の姿勢から、IK で決めた姿勢へ e (0..1) だけ寄せる"""
        if e <= 0:
            return self
        q = self.copy(); q.arm(side, wrist, elbow, hand)
        for n in ("Shoulder", "UpperArm", "LowerArm", "Hand"):
            n = f"{n}_{side}"
            self.R[n] = blend(self.R.get(n, np.eye(3)), q.R.get(n, np.eye(3)), min(e, 1.0))
        return self

    def uncurl(self, side, e):
        """指の曲げを e の割合だけ戻す"""
        for f in JOINTS:
            for k in "123":
                n = f"{f}{k}_{side}"
                if n in self.R:
                    self.R[n] = blend(self.R[n], np.eye(3), e)
        return self

    def skin(self, m):
        """線形ブレンドスキニングした頂点 (mm)。貫通検査に使う"""
        W = self.world(); V = m.V / MM
        out = np.zeros_like(V)
        for b, w in m.W.items():
            i = w > 0
            r, o = W[b]
            out[i] += w[i, None] * ((V[i] - self.B[b][0]) @ r.T + o)
        return out
