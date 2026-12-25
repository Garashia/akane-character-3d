"""髪も目鼻もない頭部の 5 方向図と、モデルの頭の輪郭を重ねて、ずれを mm で測る。

    python tools/facelab/skull.py            点数を表示し、private_compare/skull.png に重ね図を出す

輪郭は面を直接塗りつぶして求めるので 1〜2 秒で終わる。赤 = 設定画、青 = モデル。
"""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, "src"))
import numpy as np
import cv2
from PIL import Image

CELLS = {90: (0, 442), 45: (442, 872), 0: (872, 1298), -45: (1298, 1730), -90: (1730, 2172)}        # x の範囲 (px)
R = .5                                                                                         # 塗りつぶしの解像度 mm/px
N = 640


def ref_masks():
    im = np.asarray(Image.open(os.path.join(ROOT, "refs", "parts", "head.png")).convert("RGB")).astype(int)
    m = (im.min(2) < 243).astype(np.uint8)
    out = {}
    for a, (x0, x1) in CELLS.items():
        c = m[:, x0:x1]
        n, lab, st, _ = cv2.connectedComponentsWithStats(c)
        c = (lab == 1 + np.argmax(st[1:, 4])).astype(np.uint8)
        c = cv2.morphologyEx(c, cv2.MORPH_CLOSE, np.ones((9, 9)))
        ff = np.pad(c, 1); cv2.floodFill(ff, None, (0, 0), 2); c = (ff[1:-1, 1:-1] != 2).astype(np.uint8)
        out[a] = c
    return out


def model_mask(V, F, az):
    """V: mm。az=90 で画面右を向く。中心は x=0, z=1540"""
    a = np.radians(az); x = V[:, 0] * np.cos(a) - V[:, 1] * np.sin(a)
    p = np.stack([x / R + N / 2, (1540 - V[:, 2]) / R + N / 2], 1)
    m = np.zeros((N, N), np.uint8)
    for f in F:
        cv2.fillConvexPoly(m, np.round(p[list(f)] * 16).astype(np.int32), 1, shift=4)
    return m


def place(c, k, top):
    """設定画の輪郭を、頭頂 top (mm)・縮尺 k (mm/px) でモデルと同じ画面に置く"""
    y = np.where(c.any(1))[0][0]
    M = np.float32([[k / R, 0, 0], [0, k / R, (1540 - top) / R + N / 2 - y * k / R]])
    return M


def edges(m):
    """各行の左右端 (px)。無い行は nan"""
    on = m.any(1); L = np.where(on, m.argmax(1), np.nan); Rr = np.where(on, m.shape[1] - 1 - m[:, ::-1].argmax(1), np.nan)
    return L, Rr


def compare(V, F, save=True, zcut=1440, scale=None):
    ref = ref_masks()
    f = ref[0]; ys = np.where(f.any(1))[0]
    # 縮尺: 正面図の頭頂〜顎先をモデルの頭頂〜顎先に合わせる（シートの顎先は y=540）
    top, chin = V[:, 2].max(), 1447.0
    k = scale or (top - chin) / (540 - ys[0])
    rows, ims = {}, []
    for a, c in ref.items():
        m = model_mask(V, F, a)
        M = place(c, k, top if a in (0, 45, -45) else top)
        y0 = np.where(c.any(1))[0][0] - ys[0]                         # 横向きのコマは頭頂が少し低い
        M[1, 2] += y0 * k / R
        cut = int((1540 - zcut) / R + N / 2)
        best = None
        base = cv2.warpAffine(c, M, (N, N), flags=cv2.INTER_NEAREST)
        x0 = np.where(base.any(0))[0].mean()
        for dx in np.arange(-24, 25, 1.0):                                  # 左右の置き場所だけは最も重なる所を探す
            s = int(round(N / 2 - x0 + dx)); g = np.roll(base, s, 1)
            i = (g[:cut] & m[:cut]).sum() / (g[:cut] | m[:cut]).sum()
            if best is None or i > best[0]:
                best = (i, g)
        iou, g = best
        gl, gr = edges(g); ml, mr = edges(m)
        z = 1540 - (np.arange(N) - N / 2) * R
        row = []
        for zz in range(int(top) - 5, zcut, -15):
            i = int(np.argmin(np.abs(z - zz)))
            row.append((zz, round(float((gl[i] - ml[i]) * R), 1), round(float((gr[i] - mr[i]) * R), 1)))
        rows[a] = (round(float(iou), 4), row)
        im = np.full((N, N, 3), 255, np.uint8); im[(g > 0) & (m > 0)] = (232, 225, 228); im[(g > 0) & (m == 0)] = (225, 90, 90); im[(g == 0) & (m > 0)] = (90, 120, 225)
        ims.append(im)
    if save:
        os.makedirs(os.path.join(ROOT, "private_compare"), exist_ok=True)
        Image.fromarray(np.hstack(ims)[60:560]).save(os.path.join(ROOT, "private_compare", "skull.png"))
    return k, rows


if __name__ == "__main__":
    import warnings; warnings.filterwarnings("ignore")
    import bpy                                                            # noqa: F401
    from akane.head import Face
    from akane.core import grid_faces
    from akane import face_parts as fp
    face = Face(); P = face.head_points(fp.ex())[0]; nk = face.neck_points(P[-1], P[-2]); G = np.concatenate([P, nk])
    F = grid_faces(len(G), G.shape[1], wrap=True) + [tuple(range(G.shape[1]))]
    k, rows = compare(G.reshape(-1, 3), F)
    print("縮尺", round(k, 4), "mm/px   頭頂", round(float(G[..., 2].max()), 1))
    for a, (i, r) in rows.items():
        print(f"{a:4d}°  一致率 {i}   高さ: 左端差/右端差 mm  " + "  ".join(f"{z}:{l:+.0f}/{q:+.0f}" for z, l, q in r))
