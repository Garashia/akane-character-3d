"""renders/ の画像を Web 用に縮めて web/gallery/img へ置く。設定画を含む画像は扱わない。

    python tools/export_gallery.py
"""
import os
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(ROOT, "web", "gallery", "img"); os.makedirs(out, exist_ok=True)
SRC = {"hero_full": 900, "hero_face": 900, "stage_01_head": 1840, "stage_02_face": 1840, "stage_03_hair": 1840, "stage_05_expressions": 1500, "stage_06_poses": 2400, "stage_07_wear": 1980, "cloth_before_after": 1830, "stage_07_wear_motion": 1980, "motion_before_after": 2000,
       "action_dash_combo_seat": 1680, "cheek_shadow_before_after": 1200, "face_before_after": 1513, "gaze_before_after": 1800, "hair_nose_before_after": 1500, "transition_before_after": 1680}
def save(im, n, w):
    im = im.convert("RGB"); im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if im.width > w else im
    im.save(os.path.join(out, n + ".webp"), quality=84, method=6); print(n, im.size, os.path.getsize(os.path.join(out, n + ".webp")) // 1024, "KB")
for n, w in SRC.items():
    save(Image.open(os.path.join(ROOT, "renders", n + ".png")), n, w)
save(Image.open(os.path.join(ROOT, "renders", "stage_04_body.png")), "turn", 2400)
