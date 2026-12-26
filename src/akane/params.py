"""顔の調整パラメータ。

既定値は下の表、採用済みの値は src/akane/face_params.json にある。
tools/facelab/facelab.py が試作のたびに別の JSON を環境変数 AKANE_FACE で渡すので、
試作と本番のモデルは必ず同じコードを通る。
"""
import json, os
from collections import OrderedDict

# キー: (日本語名, 既定値, 最小, 最大, グループ)   長さは mm、比率は 1 が基準
SCHEMA = OrderedDict([
    # 目の輪郭
    ("eye_x", ("目の左右位置", 0.0, -5, 5, "目")),
    ("eye_z", ("目の高さ", 0.0, -6, 6, "目")),
    ("eye_w", ("目の横幅", 1.0, .8, 1.25, "目")),
    ("eye_top", ("上まぶたの高さ", 0.0, -4, 4, "目")),
    ("eye_bottom", ("下まぶたの高さ（+で上がる）", 0.0, -3, 3, "目")),
    ("eye_outer", ("目尻の高さ（+でつり目）", 0.0, -4, 4, "目")),
    ("eye_box", ("目尻側の角ばり", 0.0, 0, 1, "目")),
    # 眼球（先に置く独立オブジェクト。顔の側がこれに沿う）
    ("eye_tint", ("目の周りの赤み", 1.0, 0, 2, "目")),
    ("ball_y", ("眼球の前後位置（-で前へ）", -60.0, -72, -50, "眼球")),
    ("ball_yaw", ("眼球の外向きの傾き（度）", 22.0, 0, 40, "眼球")),
    ("ball_round", ("眼球のふくらみ", 13.0, 2, 26, "眼球")),
    ("ball_fit", ("顔を眼球へ沿わせる範囲 mm", 9.0, 2, 20, "眼球")),
    ("lid", ("まぶたの厚み", 1.4, .4, 4, "眼球")),
    # 虹彩
    ("iris_x", ("虹彩の左右", 37.6, 32, 42, "虹彩")),
    ("iris_z", ("虹彩の高さ", 1545.0, 1540, 1552, "虹彩")),
    ("iris_r", ("虹彩の半径", 9.8, 7, 13, "虹彩")),
    ("iris_tall", ("虹彩の縦長さ", 1.03, .9, 1.3, "虹彩")),
    ("iris_top", ("虹彩 上の色", "#5a1a25", None, None, "虹彩")),
    ("iris_mid", ("虹彩 中の色", "#c0545e", None, None, "虹彩")),
    ("iris_low", ("虹彩 下の色", "#f0989c", None, None, "虹彩")),
    ("iris_ring", ("虹彩 縁の色", "#2a0a10", None, None, "虹彩")),
    ("iris_ray", ("虹彩の放射線の強さ", 1.0, 0, 1, "虹彩")),
    ("pupil", ("瞳孔の大きさ", 1.0, .4, 1.6, "虹彩")),
    ("hl_r", ("主ハイライトの半径", 1.75, .4, 3, "虹彩")),
    ("hl_x", ("主ハイライトの左右", 3.0, -6, 6, "虹彩")),
    ("hl_z", ("主ハイライトの高さ", 3.4, -6, 6, "虹彩")),
    # まつげ・二重
    ("lash_thick", ("上まつげの太さ", 1.0, .3, 2.5, "まつげ")),
    ("lash_wing", ("目尻のはね上げ", 1.0, 0, 2, "まつげ")),
    ("lash_spike", ("上の毛先の長さ", 1.0, 0, 2, "まつげ")),
    ("lash_lower", ("下まつげの長さ", 1.0, 0, 2, "まつげ")),
    ("lash_lift", ("毛先が顔から離れる量", 1.0, 0, 2, "まつげ")),
    ("lash_color", ("まつげの色", "#2a0c11", None, None, "まつげ")),
    ("crease_gap", ("二重の高さ", 0.0, -4, 4, "まつげ")),
    ("crease_w", ("二重の線の太さ", 1.0, 0, 2.5, "まつげ")),
    # 眉
    ("brow_z", ("眉の高さ", 0.0, -8, 8, "眉")),
    ("brow_tilt", ("眉の傾き（+で眉尻が上がる）", 0.0, -5, 5, "眉")),
    ("brow_w", ("眉の太さ", 1.0, .3, 2.5, "眉")),
    ("brow_color", ("眉の色", "#5b2224", None, None, "眉")),
    # 鼻
    ("nose_h", ("鼻の高さ", 1.0, .4, 1.5, "鼻")),
    ("nose_line", ("鼻の線の濃さ", 1.0, 0, 1.5, "鼻")),
    ("nose_shadow", ("鼻の影の濃さ", 1.0, 0, 1.5, "鼻")),
    ("nostril", ("鼻の穴の濃さ（見上げたとき）", 1.0, 0, 1.5, "鼻")),
    ("nose_ala", ("小鼻のふくらみ", 1.0, 0, 2.5, "鼻")),
    # 口
    ("mouth_z", ("口の高さ", 0.0, -5, 5, "口")),
    ("mouth_w", ("口の横幅", 1.0, .7, 1.4, "口")),
    ("mouth_open", ("口の開き", 1.0, 0, 2, "口")),
    ("mouth_line", ("口角の線の太さ", 1.0, 0, 2.5, "口")),
    ("lip_up", ("上唇の厚み", 1.0, .4, 1.6, "口")),
    ("lip_lo", ("下唇の厚み", 1.0, .4, 1.6, "口")),
    ("lip_a", ("唇の色の濃さ", 1.0, 0, 1.4, "口")),
    ("lip_color", ("唇の色", "#e88f85", None, None, "口")),
    # 耳
    ("ear_open", ("耳の開き（度）", 38.0, 10, 65, "耳")),
    # 輪郭
    ("chin_w", ("顎先の幅", 1.0, .6, 1.4, "輪郭")),
    ("chin_z", ("顎先の高さ", 0.0, -5, 5, "輪郭")),
    ("jaw_w", ("えらの幅", 1.0, .9, 1.1, "輪郭")),
    ("cheek", ("頬のふくらみ", 1.0, 0, 2, "輪郭")),
    # 肌
    ("skin", ("肌の色", "#fae0d4", None, None, "肌")),
    ("skin_shade", ("肌の影の色", "#e2aa9d", None, None, "肌")),
    ("blush", ("頬の赤みの強さ", 1.0, 0, 2, "肌")),
    ("blush_size", ("頬の赤みの広さ", 1.0, .5, 2.5, "肌")),
    ("shade_lift", ("顔の影をおさえる強さ", 1.0, 0, 2, "肌")),
    ("lift_w", ("影をおさえる広さ", 1.0, .4, 2, "肌")),
    ("fringe", ("前髪の影の濃さ", 1.0, 0, 2, "肌")),
    # 線
    ("line_skin", ("顔の輪郭線の太さ", .7, 0, 1.5, "線")),
    ("line_hair", ("髪の輪郭線の太さ", .5, 0, 1.2, "線")),
    ("line_hair_c", ("髪の輪郭線の色", "#4d141c", None, None, "線")),
])

ADOPTED = os.path.join(os.path.dirname(os.path.abspath(__file__)), "face_params.json")


def defaults():
    return {k: v[1] for k, v in SCHEMA.items()}


def check(d):
    for k, v in d.items():
        if k not in SCHEMA:
            raise KeyError(f"不明なパラメータ: {k}")
        _, _, lo, hi, _ = SCHEMA[k]
        if lo is not None and not lo <= v <= hi:
            raise ValueError(f"{k}={v} は範囲 {lo}..{hi} の外です")
    return d


def load(path=None):
    path = path or os.environ.get("AKANE_FACE") or ADOPTED
    d = defaults()
    if os.path.exists(path):
        d.update(check(json.load(open(path, encoding="utf-8"))))
    return d


class Namespace(dict):
    __getattr__ = dict.__getitem__


P = Namespace(load())
