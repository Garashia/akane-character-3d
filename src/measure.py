"""設定画から輪郭・寸法・比率を測定し analysis/measurements.json に保存する。

    python src/measure.py            (refs/*.png が必要)

以降の造形スクリプトは測定結果の JSON だけを読むので、設定画が手元に
なくてもモデルを再生成できる。長さはすべて「設定画のピクセル」で記録し、
メートルへの変換係数を同じファイルに保存する。
"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REF = os.path.join(ROOT, "refs")
OUT = os.path.join(ROOT, "analysis", "measurements.json")

# 身長（つむじから靴底、アホ毛を除く）を 1.68 m と置く
HEIGHT_M = 1.68

# turnaround.png の 8 方向。値は (x0, y0, x1, y1)。角度は「カメラの方位」
# 0=正面 45=右前 90=右側面 135=右後ろ 180=背面 225=左後ろ 270=左側面 315=左前
TURN = {
    0:   (40, 0, 300, 612),   45:  (370, 0, 600, 612),
    90:  (720, 0, 870, 612),  135: (1000, 0, 1190, 612),
    180: (40, 625, 300, 1245), 225: (370, 625, 560, 1245),
    270: (700, 625, 840, 1245), 315: (960, 625, 1200, 1245),
}


def load(name):
    return np.asarray(Image.open(os.path.join(REF, name)).convert("RGB")).astype(float)


def silhouette(img, thr=246):
    """外周から連続する白だけを背景とみなす（白い T シャツを背景にしない）"""
    bright = img.min(axis=2) >= thr
    lab, n = ndi.label(bright)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    bg = np.isin(lab, edge[edge > 0])
    m = ndi.binary_opening(~bg, iterations=1)
    lab, n = ndi.label(m)
    if n > 1:
        size = ndi.sum(m, lab, range(1, n + 1))
        m = np.isin(lab, 1 + np.where(size > size.max() * 0.02)[0])
    return ndi.binary_fill_holes(m) if False else m


def part_masks(img, m):
    r, g, b = img[..., 0], img[..., 1], img[..., 2]
    mx, mn = img.max(2), img.min(2)
    sat = (mx - mn) / np.maximum(mx, 1)
    hair = m & (r > g * 1.55) & (r > b * 1.35) & (sat > .42)
    jeans = m & (b > r * 1.12) & (mx < 150)
    skin = m & ~hair & (r > 200) & (r - b > 24) & (sat < .42)
    shirt = m & (sat < .09) & (mn > 150)
    return dict(hair=hair, jeans=jeans, skin=skin, shirt=shirt)


def runs(row):
    d = np.diff(np.concatenate([[0], row.astype(int), [0]]))
    return [(int(a), int(b)) for a, b in zip(np.where(d == 1)[0], np.where(d == -1)[0]) if b - a > 1]


def main():
    turn = load("turnaround.png")
    data = {"height_m": HEIGHT_M, "turnaround": {}, "note": "px 単位。turnaround の行は各ビューの切り出し原点からの相対値"}
    for ang, (x0, y0, x1, y1) in TURN.items():
        im = turn[y0:y1, x0:x1]
        m = silhouette(im)
        p = part_masks(im, m)
        ys = np.where(m.any(1))[0]
        hy = np.where(p["hair"].sum(1) > 14)[0]
        top, sole = int(hy.min()), int(ys.max())
        rows = {str(y): runs(m[y]) for y in range(ys.min(), ys.max() + 1)}
        part = {}
        for k, pm in p.items():
            yy = np.where(pm.sum(1) > 3)[0]
            part[k] = dict(ymin=int(yy.min()), ymax=int(yy.max()))
        data["turnaround"][str(ang)] = dict(box=[x0, y0, x1, y1], hair_top=top, sole=sole,
                                            tip_top=int(ys.min()), runs=rows, parts=part)
    f = data["turnaround"]["0"]
    data["m_per_px_turn"] = HEIGHT_M / (f["sole"] - f["hair_top"])
    json.dump(data, open(OUT, "w"))
    print("m/px", data["m_per_px_turn"])
    for a in TURN:
        d = data["turnaround"][str(a)]
        print(a, d["hair_top"], d["sole"], d["parts"])
    return data


if __name__ == "__main__":
    main()
