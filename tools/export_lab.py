"""ブラウザ版ラボ (web/lab) が使うデータを書き出す: 顔の奥行き表、部品の輪郭、正面と横の画像。

    python tools/export_lab.py
"""
import json, os, sys, warnings
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path[:0] = [os.path.join(ROOT, "src"), os.path.join(ROOT, "tools", "facelab")]
warnings.filterwarnings("ignore")
import bpy                                                                   # noqa: F401,E402
import numpy as np                                                           # noqa: E402
from PIL import Image                                                        # noqa: E402
from akane import head as H, face_parts as FP                                # noqa: E402
from akane.core import spline                                                # noqa: E402

out = os.path.join(ROOT, "web", "lab"); os.makedirs(out, exist_ok=True)
face = H.Face(); G = face.head_points(FP.ex())[0]
# 正面から見える面だけを、2 mm 間隔の (x, z) → y の表にする
from scipy.interpolate import LinearNDInterpolator                           # noqa: E402
N = np.cross(np.roll(G, -1, 1) - np.roll(G, 1, 1), np.gradient(G, axis=0)); N *= np.sign((N * (G - H.C)).sum(-1, keepdims=True))
sel = (N[..., 1] < 0) & (G[..., 1] < 25); P = G[sel]
_, k = np.unique(np.round(P[:, [0, 2]], 1), axis=0, return_index=True); P = P[k]
xs, zs = np.arange(-84, 85, 2), np.arange(1440, 1672, 2)
X, Z = np.meshgrid(xs, zs); Y = LinearNDInterpolator(P[:, [0, 2]], P[:, 1])(X, Z)
curves = {}
def both(name, q, closed=False):
    q = np.asarray(q, float); curves[name + "_L"] = np.round(q, 1).tolist(); curves[name + "_R"] = np.round(q * [-1, 1], 1).tolist()
both("上まぶた", spline(H.EYE_UP, 24)); both("下まぶた", spline(H.EYE_LO, 24)); both("眉", spline(H.BROW, 16))
mirror = lambda q: np.concatenate([(np.asarray(q)[1:] * [-1, 1])[::-1], q])
curves["口の上"] = np.round(mirror(H.MOUTH_UP), 1).tolist(); curves["口の下"] = np.round(mirror(H.MOUTH_LO), 1).tolist()
a = np.linspace(0, 2 * np.pi, 33)
for s, t in ((1, "L"), (-1, "R")):
    curves["虹彩_" + t] = np.round(np.stack([FP.IRIS["x"] * s + FP.IRIS["r"] * np.cos(a), FP.IRIS["z"] + FP.IRIS["r"] * FP.FP.iris_tall * np.sin(a)], 1), 1).tolist()
out_l = []
for z in np.arange(1448, 1668, 4.0):                                         # 顔の外形: 高さごとの最大幅
    # 縦の列ごとに高さ z を横切る点を線形補間で求め、その最大の x を採る
    a_, b_ = G[:-1], G[1:]; t = (z - a_[..., 2]) / np.where(np.abs(b_[..., 2] - a_[..., 2]) < 1e-6, 1e-6, b_[..., 2] - a_[..., 2]); hit = (t >= 0) & (t <= 1)
    out_l.append((float((a_[..., 0] + (b_[..., 0] - a_[..., 0]) * t)[hit].max()) if hit.any() else 0, float(z)))
curves["輪郭"] = np.round(np.concatenate([[(-x, z) for x, z in out_l[::-1]], [(0, H.CHIN_Z)], out_l]), 1).tolist()
json.dump(dict(x0=-84, z0=1440, step=2, nx=len(xs), nz=len(zs), y=[None if np.isnan(v) else round(float(v), 1) for v in Y.ravel()], curves=curves,
               view=dict(front=dict(cz=1515, w=200), side=dict(cz=1535, w=300))), open(os.path.join(out, "face.json"), "w"), ensure_ascii=False, separators=(",", ":"))
runs = os.path.join(ROOT, "facelab", "runs"); last = sorted(os.listdir(runs))[-1]
for n in ("front", "side"):
    Image.open(os.path.join(runs, last, n + ".jpg")).save(os.path.join(out, n + ".webp"), quality=88)
print("web/lab へ書き出し", last, os.path.getsize(os.path.join(out, "face.json")) // 1024, "KB")
