"""服を組み立てる。

    python src/wear.py                 全部（4 着ずつ同時に）
    python src/wear.py sundress coat   選んだ服だけ

できるもの: web/public/model/wear/ に、素体 body.bin と、服ごとの .bin と絵。.cache/ に Blender で使う部品。
"""
import os, sys, subprocess, time, json
os.environ.setdefault("OMP_NUM_THREADS", "1")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import warnings; warnings.filterwarnings("ignore")
import bpy  # noqa: F401
from akane import wardrobe as R, cloth
from akane.core import MM, path

OUT = path("web", "public", "model", "wear")


def main(a):
    if a and a[0] == "--one":
        R.worker(a[1], OUT); return
    t0 = time.time(); b, W, P = R.body_cached(); print("素体 body.bin", round(R.pack_body(P, os.path.join(OUT, "body.bin")) / 1e6, 2), "MB", round(time.time() - t0, 1), "秒", flush=True)
    jobs, run, bad = list(a or R.NAMES), [], []
    while jobs or run:
        while jobs and len(run) < 4:
            j = jobs.pop(0); run.append((j, subprocess.Popen([sys.executable, os.path.abspath(__file__), "--one", j], stdout=subprocess.PIPE, stderr=subprocess.STDOUT)))
        for r in list(run):
            if r[1].poll() is not None:
                s = r[1].stdout.read().decode(); run.remove(r)
                if r[1].returncode:
                    bad.append(r[0]); print("失敗", r[0], s[-1800:], flush=True)
                else:
                    print(s.strip().splitlines()[-1], flush=True)
        time.sleep(.1)
    g = lambda q: [round(float(v) * MM, 5) for v in (q[0], q[2], -q[1])]
    info = dict(list=[], bones=[dict(n=n, h=g(h), t=g(t), p=p) for n, h, t, p in cloth.extra()], nodes=[[g(q) for q in c] for c in cloth.NODES], legs=cloth.leg_table())
    for n in R.NAMES:
        if os.path.exists(path(".cache", f"wear_{n}.pkl")):
            r = R.load(n); info["list"].append(dict(id=r["id"], label=r["label"], tints=r["tints"]))
    json.dump(info, open(os.path.join(OUT, "wear.json"), "w"), ensure_ascii=False, separators=(",", ":")); print("全部", round(time.time() - t0, 1), "秒", "失敗: " + " ".join(bad) if bad else "")
    sys.exit(bool(bad))


if __name__ == "__main__":
    main(sys.argv[1:])
