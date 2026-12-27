"""制作の記録のページ (web/gallery) に載せる、最初にもらった顔の絵と今のモデルの見比べ用の画像を作る。

    python tools/gallery_refs.py

refs/heads.png（9 方向の顔）と refs/sides.png（横顔。頭の部分だけ使う）が必要。
出力は web/gallery/img/ の ref_heads.webp と、正面・斜め・横の ref_*.webp（絵）、now_*.webp（モデル）。
絵とモデルの画角と縮尺は tools/facelab/facelab.py の VIEWS でそろえる。
9 方向のモデル側（ref_heads_3d.webp）は cd web && node test/shots.mjs sheet で撮る。
"""
import os, subprocess, sys, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(ROOT, "tools", "facelab"))
from PIL import Image
import facelab as F

OUT = os.path.join(ROOT, "web", "gallery", "img")


def save(name, im):
    p = os.path.join(OUT, name + ".webp"); im.convert("RGB").save(p, quality=86, method=6); print(name, im.size, os.path.getsize(p) // 1024, "KB")


def main():
    sheet = os.path.join(F.REFS, "heads.png")
    if not os.path.exists(sheet):
        sys.exit("refs/ に設定画がありません")
    save("ref_heads", Image.open(sheet))
    with tempfile.TemporaryDirectory() as d:
        env = {**os.environ, "AKANE_FACE": os.path.join(ROOT, "src", "akane", "face_params.json")}
        subprocess.run([sys.executable, os.path.join(ROOT, "tools", "facelab", "render.py"), d], env=env, check=True, stdout=subprocess.DEVNULL)
        for n in F.VIEWS:
            for k, im in (("ref", F.ref_view(n)), ("now", Image.open(os.path.join(d, n + ".png")))):
                save(f"{k}_{n}", im)


if __name__ == "__main__":
    main()
