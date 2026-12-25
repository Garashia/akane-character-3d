"""手の置き場所を決める。相手の面に入らず、触れる手前で止まる位置を探す。

    python tools/fit_hands.py Think       Think / Sit / Bow。結果の値を src/akane/anim.py の HANDS へ写す
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src"))
import numpy as np
import bpy                                                                   # noqa: F401
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from akane import anim, blend as B, core, joints as J, rig, scene


class Part:
    def __init__(self, V, W):
        self.V, self.W = V, {b: w for b, w in W.items() if w.max() > 0}


def cut(m, keep):
    """頂点の一部だけの部品と、その中だけで閉じる面"""
    V, F, W = m[0], m[1], m[2]; i = np.where(keep)[0]; new = -np.ones(len(V), int); new[i] = np.arange(len(i))
    return Part(V[i], {b: w[i] for b, w in W.items()}), [tuple(int(new[k]) for k in f) for f in F if all(new[k] >= 0 for k in f)]


def signed(tree, P, reach=90.0):
    """面からの距離。外が +、中が -"""
    o = np.full(len(P), reach)
    for i, p in enumerate(P):
        q, n, _, d = tree.find_nearest(Vector(p), reach)
        if q is not None:
            v = (Vector(p) - q).dot(n); o[i] = d if v > -.6 * d else -d
    return o


tree = lambda P, part, F: BVHTree.FromPolygons([tuple(v) for v in P.skin(part)], F)


def build():
    """骨と、ウェイトの付いたメッシュ（テクスチャは作らない）"""
    B.reset(); c, T = B.collection("Akane"), core.path("textures")
    face, parts, _ = scene.head_objects(c, T, paint=False); hm, _ = scene.hair_objects(face, c, T, paint=False)
    P, _ = scene.body_objects(c, T, paint=False); parts.update(P); parts.update({m.name: m for m in hm})
    bones = rig.bones(rig.hair_chains(hm[1])); rig.all_weights(face, parts)
    return bones, {n: (m.V, m.F, m.W, m.tag, getattr(m, "srow", None)) for n, m in parts.items()}


def main(clip):
    bones, M = build(); H0 = anim.HANDS[clip]
    A, SH, JN, HD = (M[f"Akane_{n}"] for n in ("Arms", "Shirt", "Jeans", "Head"))
    x, z = A[0][:, 0] * 1000, A[0][:, 2] * 1000
    arm = {s: cut(A, (x * k > 0) & (z < 1175)) for s, k in (("L", 1), ("R", -1))}
    pal = {s: np.where(arm[s][0].V[:, 2] * 1000 < 915)[0] for s in "LR"}
    body = [f for f in SH[1] if max(f) < SH[3]["cloth"][1] and max(SH[4][list(f)]) < 0]
    SP, JP, HP = (Part(m[0], m[2]) for m in (SH, JN, HD)); skin = HD[3]["skin"]; hf = [f for f in HD[1] if max(f) < skin[1] and min(f) >= skin[0]]
    step = lambda a: a[::3]

    def solve(t, h0, setter):
        n = {s: len(h0[s]) for s in "LR"}; x0 = np.array(list(h0["L"]) + list(h0["R"]), float); sc = np.array(([22] * 3 + [.25] * (n["L"] - 3)) + ([22] * 3 + [.25] * (n["R"] - 3)))
        P = anim.pose(clip, t, bones); shirt, jeans, head = tree(P, SP, body), tree(P, JP, JN[1]), tree(P, HP, hf)
        def cost(v, show=False):
            setter({"L": list(v[:n["L"]]), "R": list(v[n["L"]:])}); P = anim.pose(clip, t, bones); Q = {s: P.skin(arm[s][0]) for s in "LR"}
            tR = BVHTree.FromPolygons([tuple(q) for q in Q["R"]], arm["R"][1]); d = {}
            for s in "LR":
                d["服", s] = signed(shirt, step(Q[s])); d["ズボン", s] = signed(jeans, step(Q[s])) if clip != "Think" else np.array([90.0])
            d["頭", "R"] = signed(head, Q["R"][pal["R"]][::2]) if clip == "Think" else np.array([90.0])
            d["右手", "L"] = signed(tR, Q["L"][pal["L"]][::2]); d["左前腕と右手", "L"] = signed(tR, step(Q["L"]))
            c = sum(np.minimum(q - 1.0, 0).__pow__(2).mean() * 60 + max(1.0 - q.min(), 0) ** 2 * .6 for q in d.values())
            touch = ([("頭", "R"), ("右手", "L")] if clip == "Think" else [("ズボン", "R"), ("右手", "L")])
            c += sum(max(d[k].min() - 2.0, 0) ** 2 * .10 + .02 * np.sort(d[k])[:40].mean() for k in touch)
            o = J.over({clip: {k: (a, a) for k, a in J.angles(P).items()}}, 0).get(clip, {}); c += sum(abs(a - b) ** 2 * .3 for a, b in o.values())
            c += .004 * (((v - x0) / sc) ** 2).sum() * 10
            return (c, {"/".join(k): round(float(q.min()), 1) for k, q in d.items()}, o) if show else c
        rng = np.random.default_rng(1); m, sig, best = x0.copy(), sc.copy(), (cost(x0), x0)
        for it in range(26):                                                 # 良い候補の平均と広がりで絞り込む
            X = m + sig * rng.standard_normal((28, len(m))); X[0] = best[1]; c = np.array([cost(v) for v in X]); k = c.argsort()[:7]
            best = min(best, (c[k[0]], X[k[0]]), key=lambda q: q[0]); m = X[k].mean(0); sig = .6 * sig + .4 * (X[k].std(0) + 1e-3)
        v = best[1]; print(clip, t, "初め", round(cost(x0), 1), "→", *cost(v, True)); setter({"L": list(v[:n["L"]]), "R": list(v[n["L"]:])})
        r = lambda q: [round(float(a), 1 if i < 3 else 2) for i, a in enumerate(q)]; return {"L": r(v[:n["L"]]), "R": r(v[n["L"]:])}

    if clip == "Bow":
        anim.CLIPS["Bow"] = (lambda P, t: anim.bend(P, t, 1.0),) + anim.CLIPS["Bow"][1:]
    if clip == "Bow":                                                        # 立った姿勢と倒した姿勢の 2 つを決めて、あいだは補間
        out = [solve(t, {s: H0[s][i] for s in "LR"}, lambda q, i=i: [H0.__setitem__(s, tuple(q[s] if j == i else H0[s][j] for j in (0, 1))) for s in "LR"]) for i, t in ((0, 0.0), (1, 1.0))]
        print({s: (out[0][s], out[1][s]) for s in "LR"})
    else:
        print(solve(.5 if clip == "Think" else 0.0, dict(H0), lambda q: H0.update(q)))


if __name__ == "__main__":
    main(sys.argv[1])
