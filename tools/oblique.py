"""斜めの設定画が、実際には何度で描かれているかを調べる。

    python tools/oblique.py         model/Akane.blend を 4° きざみで撮り、全身の輪郭がいちばん重なる向きを探して analysis/oblique.json に保存

設定画の「45°」は絵なので、正確な 45° とは限らない。重なりの一致率が低いとき、形が違うのか、描かれた向きが違うのかを、これで分ける。
使うのは輪郭の数値（analysis/measurements.json）だけ。
"""
import json, os, sys, tempfile
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, "src"))
import bpy
import numpy as np
from PIL import Image
from akane import blend as B
M = json.load(open(os.path.join(R, "analysis", "measurements.json"))); K, PX = M["m_per_px_turn"], 1.8 / 960
OUT = os.path.join(R, "analysis", "oblique.json")


def ref(a):
    d = M["turnaround"][str(a)]; rows = {int(y): v for y, v in d["runs"].items()}; g = np.zeros((960, 560), bool); cx = np.mean([(v[0][0] + v[-1][1]) / 2 for v in rows.values() if v])
    for y in range(960):
        for x0, x1 in rows.get(int(round(d["sole"] - (.84 + (480 - y - .5) * PX) / K))) or []:
            g[y, max(int(round((x0 - cx) * K / PX + 280)), 0):int(round((x1 + 1 - cx) * K / PX + 280))] = True
    return g


def iou(g, r): return max((float((np.roll(g, t, 1) & r).sum() / (np.roll(g, t, 1) | r).sum()), t) for t in range(-40, 41))


def look(az, f):
    B.shot(f, azimuth=az % 360, target=(0, 0, .84), scale=1.8); return np.asarray(Image.open(f))[:, :, 3] > 100


if __name__ == "__main__":
    bpy.ops.wm.open_mainfile(filepath=os.path.join(R, "model", "Akane.blend")); B.setup_render((560, 960), 1, bg=None); t = tempfile.mkdtemp(); f = os.path.join(t, "a.png"); out = {}
    for a in map(int, sys.argv[1:] or ["45", "135", "225", "315"]):
        g = ref(a); q = {d: iou(g, look(a + d, f))[0] for d in range(-28, 29, 4)}; b = max(q, key=q.get); q.update({b + e: iou(g, look(a + b + e, f))[0] for e in (-2, 2)}); b = max(q, key=q.get)
        out[str(a)] = dict(iou=round(q[0], 3), best=(a + b) % 360, best_iou=round(q[b], 3)); print(f"設定画 {a}°: そのままの一致率 {q[0]:.3f}   いちばん重なる向き {(a + b) % 360}°（{q[b]:.3f}）", flush=True)
    old = json.load(open(OUT)) if os.path.exists(OUT) else {}; old.update(out); json.dump(old, open(OUT, "w"), ensure_ascii=False, indent=1); sys.stdout.flush(); os._exit(0)
