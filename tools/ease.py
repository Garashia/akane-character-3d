"""服のゆとり（服の周り − 体の周り, cm）を、バスト・ウエスト・腰・二の腕で測り、型紙の標準値と比べる。

    python tools/ease.py            全部の服の表を出し、analysis/ease.json に保存

周りの長さは、メジャーを巻いたときと同じ「外側を結んだ長さ」（断面の凸包）で測る。
標準値は The Perfect Fit Guide（In-House Patterns, 2019, 2 版）の表。伸びない布の、着心地を保てる「最小」のゆとりなので、
下回った所だけを × にする（箱形の服は、胴がこれより大きく余るのが普通）。
"""
import json, os, struct, sys
import numpy as np
from scipy.spatial import ConvexHull
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); W = os.path.join(R, "web", "public", "model", "wear")
#            バスト       ウエスト     腰          二の腕
STD = {"体に沿う": ((0, 3.8), (1.3, 2.5), (2.5, 5), (2.5, 3.8)), "ふつう": ((3.8, 5), (2.5, 3.8), (5, 7), (3.8, 5)), "ゆったり": ((7.5, 15), (7.5, 15), (7.5, 40), (5, 20)),
       "ジャケット": ((5, 10), (5, 10), (5, 10), (5, 7)), "コート": ((10, 15), (10, 15), (10, 40), (6, 20))}


#        服, 部品, 分類, 測る所
WEAR = [("office", "Blouse", "ふつう", "胸腕"), ("office", "Jacket", "ジャケット", "胸胴腰腕"), ("office", "Slacks", "ふつう", "腰"), ("cafe", "CafeShirt", "ふつう", "胸胴腕"), ("cafe", "CafePants", "ふつう", "腰"),
        ("coat", "Coat", "コート", "胸胴腕"), ("coat", "CoatSkirt", "コート", "腰"), ("hoodie", "Hoodie", "ゆったり", "胸胴腕"), ("hoodie", "Shorts", "ふつう", "腰"), ("pajama", "PajamaTop", "ゆったり", "胸胴腕"), ("pajama", "PajamaPants", "ゆったり", "腰"),
        ("knit", "Sweater", "ゆったり", "胸胴腕"), ("knit", "Pleats", "ゆったり", "腰"), ("sundress", "DressTop", "体に沿う", "胸"), ("sundress", "DressSkirt", "ゆったり", "腰"), ("dress", "GownTop", "体に沿う", "胸"), ("dress", "GownSkirt", "ふつう", "腰")]
KEY = {"胸": 0, "胴": 1, "腰": 2, "腕": 3}


def read(f):
    b = open(f, "rb").read(); n = struct.unpack("<I", b[4:8])[0]; h = json.loads(b[8:8 + n]); o = 8 + n; out = {}; arm = np.array([j.startswith(("UpperArm", "ArmHalf", "LowerArm", "ForeHalf", "Hand", "Sleeve", "Thumb", "Index", "Middle", "Ring", "Little")) for j in h["joints"]])
    for d in h["meshes"]:
        at = lambda t, q: np.frombuffer(b, t, q[1], o + q[0])
        q = at("<u2", d["pos"]).reshape(-1, 3) / 65535; lo, hi = map(np.array, d["box"]); P = (lo + q * (hi - lo)) * 1000; J = at("u1", d["ji"]).reshape(-1, 4); W = at("u1", d["jw"]).reshape(-1, 4) / 255
        out[d["name"]] = (np.c_[P[:, 0], -P[:, 2], P[:, 1]], at("<u2" if d["n"] < 65536 else "<u4", d["idx"]).reshape(-1, 3), (arm[J] * W).sum(1))
    return out


def girth(m, o, n, arm=0):
    """点 o を通り向き n の面で切った断面のうち、胴（arm=0）か左腕（arm=1）の周りの長さ cm"""
    P, F, A = m; o = np.array(o, float); n = np.array(n, float); n /= np.linalg.norm(n); u = np.cross(n, [0, 1, 0]); u /= np.linalg.norm(u); v = np.cross(n, u); s = (P - o) @ n; a = s[F]; Q = []
    for i, j in ((0, 1), (1, 2), (2, 0)):
        k = a[:, i] * a[:, j] < 0; t = (a[k, i] / (a[k, i] - a[k, j]))[:, None]; p, q = F[k, i], F[k, j]; Q.append(np.c_[P[p] + (P[q] - P[p]) * t, A[p] + (A[q] - A[p]) * t[:, 0]])
    Q = np.vstack(Q); Q = Q[(Q[:, 3] > .5) & (Q[:, 0] > 0)] if arm else Q[Q[:, 3] < .5]
    if arm: Q = Q[np.linalg.norm(Q[:, :3] - o, axis=1) < 130]
    if len(Q) < 8: return None
    q = np.c_[(Q[:, :3] - o) @ u, (Q[:, :3] - o) @ v]; return float(ConvexHull(q).area) / 10          # 2 次元では area が周の長さ


def levels(body):
    """体の、バスト（前へいちばん出る高さ）・ウエスト（いちばん細い）・腰（いちばん太い）・二の腕の断面"""
    P, _, A = body; t = P[(A < .5) & (P[:, 2] > 1170) & (P[:, 2] < 1290)]; bust = min(float(t[t[:, 1].argmin(), 2]), 1212)                # わきより上では腕とつながるので、腕が離れる高さまで下げる
    g = lambda z: girth(body, (0, 0, z), (0, 0, 1))
    a, b = np.array([120, 20, 1338.0]), np.array([199, 27, 1102.0])
    return [((0, 0, bust), (0, 0, 1), 0), ((0, 0, min(range(1040, 1150, 5), key=g)), (0, 0, 1), 0), ((0, 0, max(range(870, 960, 5), key=g)), (0, 0, 1), 0), (a + (b - a) * .5, b - a, 1)]


if __name__ == "__main__":
    body = read(os.path.join(W, "body.bin"))["Akane_Body"]; L = levels(body); G = [girth(body, *l) for l in L]; print("体の周り cm  バスト %.1f（高さ %.0f）  ウエスト %.1f（%.0f）  腰 %.1f（%.0f）  二の腕 %.1f" % (G[0], L[0][0][2], G[1], L[1][0][2], G[2], L[2][0][2], G[3])); out = {"体": [round(g, 1) for g in G]}
    for id, name, kind, where in WEAR:
        m = read(os.path.join(W, id + ".bin"))[name]; r = {}
        for c in where:
            k = KEY[c]; g = girth(m, *L[k])
            if g: lo, hi = STD[kind][k]; e = g - G[k]; r["バスト ウエスト 腰 二の腕".split()[k]] = dict(ease=round(e, 1), std=[lo, hi], ok=bool(e >= lo - .6))
        out[f"{id}/{name}"] = dict(kind=kind, **r); print(f"{id + '/' + name:20s} {kind:8s}" + "  ".join(f"{k} {v['ease']:+.1f}（{v['std'][0]}〜{v['std'][1]}）{'' if v['ok'] else ' ×'}" for k, v in r.items()))
    json.dump(out, open(os.path.join(R, "analysis", "ease.json"), "w"), ensure_ascii=False, indent=1)
