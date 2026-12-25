"""貫通検査: 各クリップの姿勢でスキニングした頂点が、相手の面の内側へ入っていないかを測る。"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import bpy  # noqa: F401  mathutils はこれで使えるようになる
from mathutils.bvhtree import BVHTree
from mathutils import Vector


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


def run(pose, parts, bones, clips, per=4, step=3):
    """parts: 名前 → Mesh。戻り値は {組: {clip: 最大の深さ, 頂点の割合}}"""
    A, J, S = parts["Akane_Arms"], parts["Akane_Jeans"], parts["Akane_Shirt"]
    MM = 1e-3
    za = A.V[:, 2] / MM
    hand = np.where((np.abs(A.V[:, 0]) / MM > 0) & (za < 1180))[0][::step]              # 袖の外に出ている腕
    waist = np.where((J.V[:, 2] / MM > 964) & (J.V[:, 2] / MM < 985))[0]                 # シャツに隠れるべき腰
    SF = [f for f in S.F if max(f) < S.tag["cloth"][1] and max(S.srow[list(f)]) < 0]     # 身頃だけ（袖と折り返しは除く）
    R = {k: {} for k in ("腕→シャツ", "腕→ジーンズ", "腰→シャツの外")}
    for c in clips:
        for t in np.linspace(0, 1, per, endpoint=False) + .5 / per:
            P = pose(c, float(t), bones)
            a, j, s = (P.skin(m) for m in (A, J, S))
            tj, ts = bvh(j, J.F), bvh(s, SF)
            for k, tree, q in (("腕→シャツ", ts, a[hand]), ("腕→ジーンズ", tj, a[hand])):
                d = depth(tree, q)
                o = R[k].setdefault(c, [0.0, 0.0])
                o[0] = max(o[0], round(float(d.max()), 1)); o[1] = max(o[1], round(float((d > 2).mean()), 3))
            d = np.zeros(len(waist))
            for i, p in enumerate(j[waist]):
                q, n, _, dd = ts.find_nearest(Vector(p), 60)
                if q is not None and (Vector(p) - q).dot(n) > 0:
                    d[i] = dd
            o = R["腰→シャツの外"].setdefault(c, [0.0, 0.0])
            o[0] = max(o[0], round(float(d.max()), 1)); o[1] = max(o[1], round(float((d > 1).mean()), 3))
    return R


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
    # 視線を左右 3.5mm・上下 1.6mm 動かしても虹彩が白目に沈まないか
    from akane.face_parts import eye_meshes, eye_pivot
    from akane.core import rot
    p, I = eye_pivot(), eye_meshes(1)["Iris"][0]; R0 = np.linalg.norm(I.mean(0) - p); lo = 9.
    for a in (-3.5, 0, 3.5):
        for b in (-1.6, 0, 1.6):
            W = (I - p) @ rot("z", np.degrees(a / R0)).T @ rot("x", np.degrees(b / R0)).T + p; lo = min(lo, float((eye_ball(W[:, 0], W[:, 2]) - W[:, 1]).min()))
    out["虹彩→白目"] = dict(max_mm=round(max(-lo, 0), 2), clearance_min=round(lo, 2))
    N = Q[(Q[:, 2] < 1350)]
    out["首→シャツ"] = dict(max_mm=round(float(max(shirt_sdf(N).max(), 0)), 2))
    return out
