"""着せ替えの貫通検査。

服ごとに、すべての動きの姿勢で、布の揺れまで計算し、「見えている体」が布の外へ出ていないかを測る。
体の頂点のうち、休み姿勢で布に覆われている所について、
  ・外向きの光線が、布にも体にも当たらず抜ける（＝外から見えている）
  ・内向きの光線が、覆っていたはずの布に 45 mm 以内で当たる（＝布が皮ふの下へ潜っている）
の両方がそろったものを「突き抜け」と数え、潜った深さ mm を記録する。
えり・そで口・すその先に肌が見えるのは、内側に布が無いので数えない。地面に付いている所も、外から見えないので数えない。

    python src/fitcheck.py                 全部（4 つ同時に）
    python src/fitcheck.py yukata dress    選んだ服だけ
"""
import json, os, subprocess, sys, time
os.environ.setdefault("OMP_NUM_THREADS", "1")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import bpy  # noqa: F401  mathutils を使えるようにする
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from akane import wardrobe as R, cloth, rig, anim
from akane.core import MM, path, vertex_normals

LIM = 2.0                                                        # これより深いものを数える mm
NEAR = 60                                                        # 地面までこれより近く、下を向いている所は、外から見えないので数えない mm
FR = 10                                                          # 1 つの動きで測るコマ数


def clothes(r):
    return [(q["name"], q["mesh"]) for q in r["parts"]]


def scene(r, B, body, P, tk):
    """姿勢 P での体（引っ込めた後）と、服をまとめた面"""
    n0 = body.N; V0 = body.V; body.V = V0 - n0 * (tk * MM)[:, None]; b = P.skin(body); body.V = V0; VS, FS, own, o = [], [], [], 0
    for i, (n, m) in enumerate(clothes(r)):
        VS.append(P.skin(m)); FS += [tuple(k + o for k in f) for f in m.F]; own += [i] * len(m.F); o += len(m.V)
    V = np.vstack(VS); return b, V, FS, own


def run(name, step=9):
    r = R.load(name); b, W, parts = R.body_cached(); body = parts["Akane_Body"]; h = r["hide"]["Akane_Body"].astype(float); BN = rig.bones() + cloth.bones() + cloth.extra(); tk = np.where(h == 255, 3.2, h * R.UNIT)
    F = [f for f in body.F if not all(h[i] == 255 for i in f)]; vis = np.zeros(len(body.V), bool)
    for f in F:
        vis[list(f)] = True
    P0 = rig.Pose(BN).finish(); q, V, FS, own = scene(r, BN, body, P0, tk); N = vertex_normals(q, F); T = BVHTree.FromPolygons([tuple(v) for v in V], FS)
    # 休み姿勢で布の内側にある頂点
    ids = np.where(vis)[0]; cov = np.full(len(q), -1); own = np.array(own); FI = [np.where(own == j)[0] for j in range(own.max() + 1)]
    for i in ids:
        a = T.ray_cast(Vector(q[i] - N[i] * 1.0), Vector(N[i]), 260)
        if a[0] is not None and (a[1].dot(Vector(N[i])) > -.2 or a[3] < 60):
            cov[i] = own[a[2]]
    TP = {j: BVHTree.FromPolygons([tuple(v) for v in V], [FS[f] for f in FI[j]]) for j in set(cov[ids]) if j >= 0}
    for i in ids[cov[ids] >= 0]:                                 # 休み姿勢でも内側に同じ布がある所（ひもと靴底にはさまれた足の甲、わきの下）は、潜ったかどうかを判定できない
        if TP[cov[i]].ray_cast(Vector(q[i]), Vector(-N[i]), 60)[0] is not None:
            cov[i] = -1
    out, jobs, names = {}, [], [c for c in anim.CLIPS if not c.startswith("Sit" if r["kneel"] else "Seiza")]                     # スカートの服は正座、ほかは体育座り
    for c in names:
        _, sec, loop, _ = anim.CLIPS[c]; n = max(FR, int(sec * 24)); jobs.append(([anim.pose(c, k / n, BN) for k in range(n)], sec / n, loop))
    cloth.Dress(dict(r["skirt"], floor=cloth.ground(names, r["lift"])) if r["skirt"] else None, any("Sleeve_L" in m.W for _, m in clothes(r))).many(jobs)
    for c, (ps, _, _) in zip(names, jobs):
        n = len(ps); worst = (0.0, 0, None, 0); tot = 0; cnt = 0
        for k in np.linspace(0, n - 1, FR).round().astype(int):
            q, V, FS, own = scene(r, BN, body, ps[k], tk); N = vertex_normals(q, F); T = BVHTree.FromPolygons([tuple(v) for v in V], FS); TB = None; ix = ids[k % step::step]; ix = ix[cov[ix] >= 0]; bad = 0; TP = {j: BVHTree.FromPolygons([tuple(v) for v in V], [FS[f] for f in FI[j]]) for j in set(cov[ix])}
            for i in ix:
                p, d = q[i], N[i]; hit, hn, fi, dist = TP[cov[i]].ray_cast(Vector(p), Vector(-d), 45)      # 休み姿勢で覆っていた布が、皮ふの内側に潜っているか
                if hit is None or dist < LIM or hn.dot(Vector(d)) < .2:
                    continue
                if d[2] < -.1 and (p[2] + r["lift"]) / -d[2] < NEAR:                      # 地面を向いていて、すぐ下が地面（正座のすねや足の甲）
                    continue
                o1 = Vector(p + d * .8)
                if T.ray_cast(o1, Vector(d), 400)[0] is not None:                             # さらに外側に布がある
                    continue
                TB = TB or BVHTree.FromPolygons([tuple(v) for v in q], F)
                if TB.ray_cast(o1, Vector(d), 400)[0] is not None:
                    continue
                bad += 1
                if dist > worst[0]:
                    worst = (round(float(dist), 1), int(i), [round(float(x)) for x in body.V[i] / MM], round(float(k / n), 2), clothes(r)[cov[i]][0])
            tot += bad; cnt += len(ix)
        out[c] = dict(mm=worst[0], rate=round(tot / max(cnt, 1), 5), at=worst[2], t=worst[3], part=worst[4] if len(worst) > 4 else None)
    return out


def main(a):
    if a and a[0] == "--one":
        print(json.dumps(run(a[1]))); return
    t0 = time.time(); jobs, live, res = list(a or R.NAMES), [], {}
    while jobs or live:
        while jobs and len(live) < 4:
            j = jobs.pop(0); live.append((j, subprocess.Popen([sys.executable, os.path.abspath(__file__), "--one", j], stdout=subprocess.PIPE, stderr=subprocess.PIPE)))
        for x in list(live):
            if x[1].poll() is not None:
                live.remove(x); so, se = x[1].stdout.read().decode(), x[1].stderr.read().decode()
                if x[1].returncode:
                    print("失敗", x[0], se[-1500:]); continue
                d = res[x[0]] = json.loads(so.strip().splitlines()[-1]); w = sorted(d.items(), key=lambda q: -q[1]["mm"])[:4]
                print(x[0], round(time.time() - t0), "秒 最大", max(v["mm"] for v in d.values()), "mm  割合", round(float(np.mean([v["rate"] for v in d.values()])) * 100, 3), "%", [(c, v["mm"], v["rate"], v["at"], v["t"], v["part"]) for c, v in w if v["mm"]], flush=True)
        time.sleep(.05)
    p = path("analysis", "wear_check.json"); old = json.load(open(p)) if os.path.exists(p) else {}; old.update(res); json.dump({k: old[k] for k in R.NAMES if k in old}, open(p, "w"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main(sys.argv[1:])
