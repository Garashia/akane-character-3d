"""XY レイヤー: 先に正面（または側面）の 2 次元で点を置き、奥行きは後から決める線の集まり。

src/akane/xy/<名前>.json
  view   "front"（点は [x, z]）または "side"（点は [y, z]）
  paths  [{pts: [[a, z], ...], depth: [null | mm, ...], mode, lift, w: [太さ...], mirror}]

奥行きの決め方（正面図なら y、側面図なら x を求める）
  1. depth に数値を入れた点は、その値をそのまま使う
  2. 数値のない点は、両隣の数値から線の長さに沿って線形補間する
  3. どこにも数値がなければ mode の面に載せる
     face  顔の表面から lift mm 浮かせる     shell 髪の外形の lift 倍の位置     plane lift の一定値
"""
import glob, json, os
import numpy as np
from .core import *

DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "xy")


def path_of(name):
    return os.path.join(DIR, f"{name}.json")


def load(name):
    return json.load(open(path_of(name), encoding="utf-8"))


def save(name, d):
    os.makedirs(DIR, exist_ok=True)
    rows = [json.dumps(p, ensure_ascii=False) for p in d["paths"]]
    head = {k: v for k, v in d.items() if k != "paths"}
    s = json.dumps(head, ensure_ascii=False)[:-1] + (", " if head else "") + '"paths": [\n ' + ",\n ".join(rows) + "\n]}\n"
    open(path_of(name), "w", encoding="utf-8").write(s)


def names():
    return sorted(os.path.basename(p)[:-5] for p in glob.glob(os.path.join(DIR, "*.json")))


def lerp_depth(pts, depth):
    """数値のある点のあいだを、線の長さに沿って線形補間する。端は最寄りの値を延長する"""
    pts = np.asarray(pts, float)
    s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))])
    k = [i for i, v in enumerate(depth) if v is not None]
    return np.interp(s, s[k], [depth[i] for i in k])


def resolve(p, view, skull, shell=None):
    """1 本の線を 3D の点列 (mm) にする"""
    pts = np.asarray(p["pts"], float)
    dep = p.get("depth") or [None] * len(pts)
    a, z = pts[:, 0], pts[:, 1]
    if any(v is not None for v in dep):
        d = lerp_depth(pts, dep)
    else:
        mode, lift = p.get("mode", "face"), p.get("lift", 1.0)
        if mode == "plane":
            d = np.full(len(pts), float(lift))
        elif view != "front":
            raise ValueError("側面図の線には depth（x の値）か mode=plane が必要です")
        elif mode == "face":
            return skull.on_face(pts, lift)
        else:
            q = np.linspace(*np.broadcast_to(lift, 2), len(pts))
            return shell.cast(pts, 1, -1, q)
    return np.stack([a, d, z], 1) if view == "front" else np.stack([d, a, z], 1)


def paths(name, skull, shell=None):
    """(3D 点列, 太さの配列) を順に返す。mirror なら左右反転も返す"""
    d = load(name)
    for p in d["paths"]:
        P = resolve(p, d.get("view", "front"), skull, shell)
        w = np.asarray(p.get("w", [1.0, 0.0]), float)
        yield P, w, p
        if p.get("mirror"):
            yield P * [-1, 1, 1], w, p
