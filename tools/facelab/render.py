"""facelab の描画係。環境変数 AKANE_FACE の値で頭部を組み、決まった画角で書き出す。

使い方: AKANE_FACE=<params.json> python render.py <出力フォルダ> [--fast] [--nohair]
"""
import json, os, shutil, sys, time, warnings
warnings.filterwarnings("ignore")
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, "src"))
import numpy as np
from akane import blend as B, scene
from akane.core import spline
from akane import head as H

VIEWS = {  # 名前: (画角, 画面中心 z, 幅 mm)
    "front": (0, 1515.0, 200.0), "q45": (33, 1535.0, 300.0), "side": (90, 1535.0, 300.0), "back45": (-33, 1535.0, 300.0),
}
RES = 1000


def landmarks(G):
    """モデル側の基準点 (mm)。設定画側の reference.json と同じキーで返す"""
    up, lo, br = spline(H.EYE_UP, 200), spline(H.EYE_LO, 200), spline(H.BROW, 200)
    mu, ml, _ = H.mouth_curves()
    at = lambda c, x: float(np.interp(x, c[:, 0], c[:, 1]))
    # 顎の輪郭: 首を除いた頭部グリッドを正面から見た下側の包絡線
    g = G[:H.Face.rows]
    seg = np.concatenate([np.stack([g[:-1], g[1:]], 2).reshape(-1, 2, 3), np.stack([g[:, :-1], g[:, 1:]], 2).reshape(-1, 2, 3)])
    half = {}
    for x in (0, 10, 20, 30, 40, 50, 60):
        q = seg[(seg[:, 0, 0] - x) * (seg[:, 1, 0] - x) <= 0]
        t = (x - q[:, 0, 0]) / (q[:, 1, 0] - q[:, 0, 0] + 1e-9)
        half[str(x)] = float(np.min(q[:, 0, 2] + t * (q[:, 1, 2] - q[:, 0, 2])))
    return dict(lid_up={x: at(up, float(x)) for x in ("26.5", "32", "38.5", "45.4", "52.3")},
                lid_lo={x: at(lo, float(x)) for x in ("26.8", "32.3", "38", "43.4", "48", "53")},
                brow={x: at(br, float(x)) for x in ("21.3", "31.7", "42", "48.9", "55.8")},
                iris=dict(x=H.IRIS["x"], z=H.IRIS["z"], r=H.IRIS["r"]),
                mouth=dict(corner_x=float(mu[-1, 0]), corner_z=float(mu[-1, 1]), top=at(mu, 0), bottom=at(ml, 0)),
                chin=half)


def main():
    out = sys.argv[1]
    fast, nohair = "--fast" in sys.argv, "--nohair" in sys.argv
    tex = os.path.join(out, "tex")
    os.makedirs(tex, exist_ok=True)
    t = time.time()
    B.reset()
    c = B.collection("Head")
    face, parts, obs = scene.head_objects(c, tex, 1024)
    if not nohair:
        hp = os.path.join(ROOT, "textures", "hair.png")
        if os.path.exists(hp):
            shutil.copy(hp, os.path.join(tex, "hair.png"))
        scene.hair_objects(face, c, tex, paint=not os.path.exists(hp))
    H.Face.rows = face.nhd
    json.dump(landmarks(face.uv_grid[2]), open(os.path.join(out, "landmarks.json"), "w"), indent=1)
    B.setup_render((RES, RES), 10, bg="#ffffff")
    for n in (["front"] if fast else VIEWS):
        a, z, w = VIEWS[n]
        B.shot(os.path.join(out, f"{n}.png"), azimuth=a, target=(0, .02 if w > 250 else 0, z / 1000), scale=w / 1000)
    print("render", round(time.time() - t, 1), "s")


if __name__ == "__main__":
    main()
