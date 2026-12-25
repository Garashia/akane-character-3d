"""設定画とレンダリングの重ね合わせ、シルエット一致率 (IoU) の計算。

private_compare/ に出力する画像は設定画を含むため Git には入れない。
analysis/ には輪郭と数値だけを保存する。
"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from measure import ROOT, REF, TURN, load, silhouette

# heads.png の各コマ: 顎先・目の中点から求めた 顔の基準点 (px) と mm/px
HEAD_MM = 0.7237


def head_ref(col, row, size, scale_m, cx, cz_chin):
    """頭部シートの 1 コマを、レンダリングと同じ画角・縮尺に変換して返す"""
    im = Image.open(os.path.join(REF, "heads.png")).convert("RGB")
    return im


def fit(im, src_xy, dst_xy, k, size):
    """src の点 src_xy が dst の dst_xy に来るよう k 倍して貼る"""
    w, h = size
    inv = 1 / k
    return im.transform((w, h), Image.AFFINE,
                        (inv, 0, src_xy[0] - dst_xy[0] * inv, 0, inv, src_xy[1] - dst_xy[1] * inv),
                        Image.BICUBIC, fillcolor=(255, 255, 255))


def edges(m):
    from scipy.ndimage import binary_erosion
    return m & ~binary_erosion(m, iterations=2)


def overlay(ref, ren, out, alpha=.5):
    """左: 設定画、中: 半透明の重ね合わせ、右: レンダリング"""
    w, h = ref.size
    S = Image.new("RGB", (w * 3, h), "white")
    r = Image.new("RGB", (w, h), "white")
    ren = ren.convert("RGBA")
    r.paste(ren, (0, 0), ren)
    S.paste(ref, (0, 0)); S.paste(Image.blend(ref, r, alpha), (w, 0)); S.paste(r, (w * 2, 0))
    S.save(out)


def iou(a, b):
    return float((a & b).sum() / max((a | b).sum(), 1))
