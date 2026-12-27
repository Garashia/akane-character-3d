"""貫通検査: 各クリップの姿勢でスキニングした頂点が、相手の面の内側へ入っていないかを測る。"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import bpy  # noqa: F401  mathutils はこれで使えるようになる
from mathutils.bvhtree import BVHTree
from mathutils import Vector
from akane.core import unit


def bvh(V, F):
    return BVHTree.FromPolygons([tuple(v) for v in V], [tuple(f) for f in F])


def depth(tree, P, reach=60.0):
    """面の裏側へ入った深さ (mm)。外側なら 0。開口部の縁が最近点のときは数えない"""
    out = np.zeros(len(P))
    for i, p in enumerate(P):
        q, n, _, d = tree.find_nearest(Vector(p), reach)
        if q is not None and (Vector(p) - q).dot(n) < -.6 * d:
            out[i] = d
    return out


def normals(V, F):
    N = np.zeros_like(V)
    for f in F:
        f = list(f); n = np.cross(V[f[1]] - V[f[0]], V[f[2]] - V[f[0]])
        N[f] += n
    return unit(N)


def run(pose, parts, bones, clips, per=4, step=3):
    """parts: 名前 → Mesh。戻り値は {組: {clip: 最大の深さ, 頂点の割合}}"""
    A, J, S = parts["Akane_Arms"], parts["Akane_Jeans"], parts["Akane_Shirt"]
    MM = 1e-3
    za = A.V[:, 2] / MM
    hand = np.where((np.abs(A.V[:, 0]) / MM > 0) & (za < 1180))[0][::step]              # 袖の外に出ている腕
    waist = np.where((J.V[:, 2] / MM > 964) & (J.V[:, 2] / MM < 985))[0]                 # シャツに隠れるべき腰
    SF = [f for f in S.F if max(f) < S.tag["cloth"][1] and max(S.srow[list(f)]) < 0]     # 身頃だけ（袖と折り返しは除く）
    R = {k: {} for k in ("腕→シャツ", "腕→ジーンズ", "腰→シャツの外", "腕→袖の外")}
    from akane.body import SHOULDER, ELBOW
    ax = unit(ELBOW - SHOULDER); side = np.sign(A.V[:, 0]); pos = (np.abs(A.V / MM * [1, 0, 0]) + A.V / MM * [0, 1, 1] - SHOULDER) @ ax
    under = {s: np.where((side == s) & (pos > 0) & (pos < 112))[0] for s in (1, -1)}      # 袖の中にある腕
    AF = [f for f in A.F if max(pos[list(f)]) < 140 and min(np.abs(pos[list(f)])) > 0]
    SL = {s: [f for f in S.F if max(f) < S.tag["cloth"][1] and min(S.srow[list(f)]) >= 1 and np.sign(S.V[f[0], 0]) == s] for s in (1, -1)}
    RAYS = [unit(np.array([x, y, z], float)) for x in (-1, 0, 1) for y in (-1, 0, 1) for z in (-1, 0, 1) if x or y or z]
    for c in clips:
        per_ = per * 3 if c.endswith("Down") else per                                        # 姿勢が大きく変わる動きは細かく見る
        for t in np.linspace(0, 1, per_, endpoint=False) + .5 / per_:
            P = pose(c, float(t), bones)
            a, j, s = (P.skin(m) for m in (A, J, S))
            tj, ts, all_ = bvh(j, J.F), bvh(s, SF), bvh(s, S.F)
            for k, tree, q in (("腕→シャツ", ts, a[hand]), ("腕→ジーンズ", tj, a[hand])):
                d = depth(tree, q)
                o = R[k].setdefault(c, [0.0, 0.0])
                o[0] = max(o[0], round(float(d.max()), 1)); o[1] = max(o[1], round(float((d > 2).mean()), 3))
            d = np.zeros(len(waist))
            for i, p in enumerate(j[waist]):
                q, n, _, dd = ts.find_nearest(Vector(p), 60)
                if q is not None and (Vector(p) - q).dot(n) > 0:
                    d[i] = dd
            o = R["腕→袖の外"].setdefault(c, [0.0, 0.0])
            an = normals(a, AF)
            for k, i in under.items():
                T = bvh(s, SL[k]); e = np.zeros(len(i))
                down = unit(a[(side == k) & (pos > 150) & (pos < 180)].mean(0) - a[(side == k) & (pos > 110) & (pos < 135)].mean(0))     # 袖口の開く向き
                rays = [r for r in RAYS if r @ down < .05]                                # 開いた口からのぞく向きは除く
                for m, p in enumerate(a[i]):
                    q, n, fi, dd = T.find_nearest(Vector(p), 30)
                    if q is not None and max(S.srow[list(SL[k][fi])]) < 12 and an[i[m]] @ np.array(n) > .2 and (Vector(p) - q).dot(n) > .6 * dd:              # 布の外（袖口の縁と、わきの折り返しは除く）
                        o1 = Vector(p) + n * .05                                             # 外から見えるときだけ数える（身頃と袖の間に隠れるものは除く）
                        b, bn, _, _ = ts.find_nearest(Vector(p), 200)
                        inside = b is not None and (Vector(p) - b).dot(bn) < 0              # 身頃の内側（襟から抜ける光線を数えない）
                        e[m] = dd if not inside and any(all_.ray_cast(o1, Vector(r))[0] is None for r in rays if r @ np.array(n) > .2) else 0
                o[0] = max(o[0], round(float(e.max()), 1)); o[1] = max(o[1], round(float((e > 1).mean()), 3))
            o = R["腰→シャツの外"].setdefault(c, [0.0, 0.0])
            o[0] = max(o[0], round(float(d.max()), 1)); o[1] = max(o[1], round(float((d > 1).mean()), 3))
    return R


def posture(pose, bones, clips):
    """関節角と可動域、歩き・走りの足滑り。clips は anim.CLIPS"""
    from akane import joints as J
    R = J.survey(pose, clips, bones)
    gait = {c: J.slip(pose, c, bones, clips[c][1], clips[c][3]) for c in ("Walk", "Run")}
    ang = {c: {k: [round(a), round(b)] for k, (a, b) in sorted(r.items())} for c, r in R.items()}
    return dict(over={c: {k: list(v) for k, v in o.items()} for c, o in J.over(R).items()}, gait=gait, angles=ang)


def dents(sk, angles=(0, 8, 16, 24, 32, 38), lo=1451.0, hi=1515.0):
    """頬からあご先までの輪郭のへこみ mm。正面から斜め 38 度までの向きごとに、顔の奥側の輪郭と、その凸包との差の最大"""
    T, P = np.meshgrid(np.linspace(-2, 120, 489), np.linspace(-80, 0, 641)); X = sk.surf(T, P); zz = np.arange(lo, hi, .5); out = {}
    k = np.round((X[..., 2] - lo) / .5).astype(int); ok = (k >= 0) & (k < len(zz))
    for a in angles:
        s = X[..., 0] * np.cos(np.radians(a)) - X[..., 1] * np.sin(np.radians(a)); q = np.full(len(zz), -1e9); np.maximum.at(q, k[ok], s[ok]); h = [0]
        for i in range(1, len(zz)):
            while len(h) > 1 and (q[h[-1]] - q[h[-2]]) * (zz[i] - zz[h[-2]]) <= (q[i] - q[h[-2]]) * (zz[h[-1]] - zz[h[-2]]): h.pop()
            h.append(i)
        out[a] = round(float((np.interp(zz, zz[h], q[h]) - q).max()), 2)
    return out


def static(face, parts):
    """髪と頭、眼球とまぶた、首とシャツの静止時の検査"""
    from akane.head import Skull, eye_ball
    from akane.body import shirt_sdf
    MM = 1e-3
    out = {}
    H = parts["Akane_Hair"].V / MM
    d = H - np.array([0, 22, 1558.0]); r = np.linalg.norm(d, axis=1)
    th, ph = Skull.ang(d)
    P = face.sk.surf(th, ph); rs = np.linalg.norm(P - np.array([0, 22, 1558.0]), axis=1)
    v = (rs - r)[H[:, 2] > 1480]
    out["髪→頭"] = dict(max_mm=round(float(max(v.max(), 0)), 1), ratio=round(float((v > 1).mean()), 4))
    G = parts["Akane_Head"]; a, b = G.tag["skin"]; Q = G.V[a:b] / MM
    sel = (np.abs(np.abs(Q[:, 0]) - 38) < 17) & (np.abs(Q[:, 2] - 1544) < 9) & (Q[:, 1] < -30)
    g = eye_ball(np.abs(Q[sel, 0]), Q[sel, 2]) - Q[sel, 1]
    out["まぶた→眼球"] = dict(max_mm=round(float(max((-g).max(), 0)), 2), clearance_min=round(float(g.min()), 2))
    m = parts["Akane_Head"]; Q0 = [f for f, k in zip(m.F, m.M) if k == 0]; T = np.array([f[:3] for f in Q0] + [(f[0], f[2], f[3]) for f in Q0 if len(f) == 4]);          # 皮ふの面だけ（口の中は数えない）
    c = m.V[T].mean(1) / MM; T = T[(np.abs(np.abs(c[:, 0]) - 12) < 10) & (np.abs(c[:, 2] - 1487) < 10) & (c[:, 1] < -70)]
    fl = lambda V: np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]])[:, 1]; n0 = fl(m.V); out["口角の面の裏返り"] = dict(max=max([int(((fl(m.V + d) / MM ** 2 > .04) & (n0 < 0)).sum()) for d in m.keys.values()] + [0]))
    # 視線を左右 3.5mm・上下 1.6mm 動かしても虹彩が白目に沈まないか
    from akane.face_parts import eye_meshes, eye_pivot
    from akane.core import rot
    p, I = eye_pivot(), eye_meshes(1)["Iris"][0]; R0 = np.linalg.norm(I.mean(0) - p); lo = 9.
    for a in (-3.5, 0, 3.5):
        for b in (-1.6, 0, 1.6):
            W = (I - p) @ rot("z", np.degrees(a / R0)).T @ rot("x", np.degrees(b / R0)).T + p; lo = min(lo, float((eye_ball(W[:, 0], W[:, 2]) - W[:, 1]).min()))
    out["虹彩→白目"] = dict(max_mm=round(max(-lo, 0), 2), clearance_min=round(lo, 2))
    out["輪郭のへこみ"] = dents(face.sk)
    N = Q[(Q[:, 2] < 1350)]
    out["首→シャツ"] = dict(max_mm=round(float(max(shirt_sdf(N).max(), 0)), 2))
    return out
