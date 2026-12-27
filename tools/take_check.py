"""ブラウザの記録（.akt）を Blender に読みこんで、頂点の位置が画面と一致するかを確かめる。

    python tools/take_check.py                       5 着（T シャツ・ニット・コート・浴衣・ドレス）
    python tools/take_check.py hoodie office         服を選ぶ
先に web/build.mjs で docs/ を作り、src/build.py で model/Akane.blend を作っておくこと。
体・髪・顔・布の全部品から頂点を拾い、4 つの時刻でくらべる。合格は最大 0.5 mm 以内（時刻のずれによる差を含む）。
"""
import json, os, subprocess, sys, tempfile
import numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
LIMIT = .5


def compare(name, akt):
    import bpy
    bpy.ops.wm.open_mainfile(filepath=os.path.join(ROOT, "model", "Akane.blend")); P = bpy.data.texts["着せ替え.py"].as_module(); T = bpy.data.texts["記録の読みこみ.py"].as_module(); s = bpy.context.scene; bad, n, top = [], 0, 0.0
    for o in bpy.data.objects:                                        # 輪郭線と、隠した肌を消す処理は、頂点の数が変わるので外してくらべる
        for m in list(o.modifiers) if o.type == "MESH" else []:
            if m.type in ("SOLIDIFY", "MASK"):
                o.modifiers.remove(m)
    info = P.take(akt); t0 = T.read(akt)[1][0]
    for t, parts in json.load(open(akt + ".json")):
        x = (t - t0) * s.render.fps; s.frame_set(int(x), subframe=x - int(x)); dg = bpy.context.evaluated_depsgraph_get()
        for nm, pts in parts:
            m, p = nm.replace("wear_", "").split("|"); o = next((o for o in bpy.data.objects if o.type == "MESH" and (o.name in (m, p, f"{name}_{m}") or m.startswith(o.name + "_"))), None)
            if m == "Inner" or o is None:                             # スカートの裏地は、ブラウザの側で裾を細くしているので対象外
                continue
            tuck = o.data.shape_keys and o.data.shape_keys.key_blocks.get(f"fit_{name}")
            if tuck:                                                  # 服の下の肌を引っこめる量は、ブラウザでは描くときに足すので、ここでは外す
                tuck.driver_remove("value"); tuck.value = 0; dg = bpy.context.evaluated_depsgraph_get()
            e = o.evaluated_get(dg); k = len(o.data.vertices); V, B = np.empty(k * 3), np.empty(k * 3); e.data.vertices.foreach_get("co", V); (o.data.shape_keys.reference_key.data if o.data.shape_keys else o.data.vertices).foreach_get("co", B)
            V = (np.c_[V.reshape(-1, 3), np.ones(k)] @ np.array(e.matrix_world).T)[:, :3]; B = B.reshape(-1, 3); q = np.array(pts); ix = T.nearest(B, q[:, :3] @ T.YUP.T); ok = np.linalg.norm(B[ix] - q[:, :3] @ T.YUP.T, axis=1) < 2e-4
            d = np.linalg.norm(V[ix] - q[:, 3:] @ T.YUP.T, axis=1)[ok] * 1000; n += len(d); top = max(top, d.max(initial=0)); bad += [(round(t, 2), o.name, round(float(d.max()), 2))] if d.max(initial=0) > LIMIT else []
    print("RESULT", json.dumps(dict(name=name, points=n, top=round(float(top), 3), bad=bad[:6], cloth=info["cloth"], frames=info["frames"]), ensure_ascii=False), flush=True)


def main(names):
    ng = 0
    with tempfile.TemporaryDirectory() as d:
        for n in names:
            f = os.path.join(d, n + ".akt"); subprocess.run(["node", os.path.join(ROOT, "web", "test", "take.mjs"), os.path.join(ROOT, "docs"), n, f], check=True)
            r = subprocess.run([sys.executable, __file__, "--one", n, f], capture_output=True, text=True); L = [x for x in r.stdout.splitlines() if x.startswith("RESULT")]
            if not L:
                raise SystemExit(r.stderr[-1500:])
            R = json.loads(L[0][7:]); ng += bool(R["bad"]); print("NG" if R["bad"] else "○", n, f"{R['frames']} コマ、{R['points']} 点、ずれ最大 {R['top']} mm、布 {len(R['cloth'])} 点 {R['cloth']}", *R["bad"], flush=True)
    print("不合格" if ng else "合格"); return ng


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["--one"]:
        compare(*a[1:]); sys.stdout.flush(); os._exit(0)               # Blender の後片づけを待たずに終わる
    sys.exit(main(a or ["casual", "knit", "coat", "yukata", "dress"]))
