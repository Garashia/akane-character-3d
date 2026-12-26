"""着せ替えを Blender のファイルに組み込む。

    python src/closet.py             布の動きを計算し（4 着ずつ同時に）、.cache/base.blend に服を足して model/Akane.blend を保存する
    python src/closet.py --fast      布の動きは前に計算したものを使う
"""
import os, sys, subprocess, time
os.environ.setdefault("OMP_NUM_THREADS", "1")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import warnings; warnings.filterwarnings("ignore")
import bpy
from akane import closet as C, wardrobe as R, blend as B
from akane.core import path

BASE = path(".cache", "base.blend")


def main(a):
    if a and a[0] == "--bake":
        C.bake(a[1]); return
    t0 = time.time(); jobs, live = [] if "--fast" in a else [n for n in R.NAMES if R.load(n)["skirt"]], []
    while jobs or live:
        while jobs and len(live) < 4:
            j = jobs.pop(0); live.append((j, subprocess.Popen([sys.executable, os.path.abspath(__file__), "--bake", j], stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)))
        for x in list(live):
            if x[1].poll() is not None:
                live.remove(x); e = x[1].stderr.read().decode()
                if x[1].returncode:
                    raise SystemExit(f"布の計算に失敗: {x[0]}\n{e[-1500:]}")
                print("布", x[0], round(time.time() - t0), "秒", flush=True)
        time.sleep(.05)
    bpy.ops.wm.open_mainfile(filepath=BASE); arm = bpy.data.objects["AkaneRig"]; C.build(arm, bpy.data.collections["Akane"]); print("服", round(time.time() - t0), "秒", flush=True)
    out = path("model", "Akane.blend"); bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=out, compress=True, copy=True); print("保存 model/Akane.blend", round(os.path.getsize(out) / 1e6, 2), "MB", round(time.time() - t0), "秒", flush=True)


if __name__ == "__main__":
    main(sys.argv[1:])
