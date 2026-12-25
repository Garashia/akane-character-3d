"""部品シート（耳・目・髪・口・眉・鼻 × 左右 3 方向 × 上下 3 方向）と同じ画角でモデルを描き、横に並べる。

    python tools/facelab/parts.py eye mouth ...      省略時は全部品
    python tools/facelab/parts.py expr_eye expr_mouth   表情シート（目 9 種・口 9 種）との比較

左が設定画、右がモデル。設定画を含むので private_compare/parts/ に出し、Git には入れない。
"""
import os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, "src"))
YAW, PITCH = 40, 25
# 部品: (段階の .blend, 中心 mm, mm/px, 見せる物, 列の中心 px, 行の中心 px)
PARTS = {
    "eye": ("02_face", (0, -58, 1546), .352, None, (205, 629, 1050), (222, 628, 1040)),
    "mouth": ("02_face", (0, -78, 1476), .131, None, (232, 630, 1028), (232, 640, 1058)),
    "nose": ("02_face", (0, -84, 1503), .131, None, (215, 628, 1040), (270, 660, 1070)),
    "brow": ("02_face", (0, -58, 1590), .352, None, (195, 626, 1060), (215, 600, 1010)),
    "ear": ("02_face", (0, 14, 1520), .2154, ("Akane_Ears",), (205, 629, 1050), (225, 615, 1020)),
    "hair": ("03_hair", (0, 14, 1545), .745, ("Akane_Hair", "Akane_HairCap", "Akane_HairFly"), (208, 625, 1045), (205, 620, 1045)),
}


# 表情シート 2 枚: コマの順のシェイプキー
EXPR = {
    "expr_eye": ((0, -58, 1545.2), .348, (209, 629, 1050), (222, 636, 1052),
                 ("", "Blink", "Wide", "EyeSad+BrowSad", "Joy", "EyeAngry+BrowAngry", "HalfLid", "Wink_R", "Wink_L")),
    "expr_mouth": ((0, -78, 1487.0), .118, (217, 628, 1042), (222, 634, 1050),
                   ("", "Close", "Smile", "Grin", "Frown", "Pout", "A", "I", "O")),
}


def expressions(name):
    """表情シートと同じ並びで、モデルの表情を描いて比べる"""
    import bpy
    from PIL import Image
    from akane import blend as B
    c, k, cx, cy, keys = EXPR[name]
    bpy.ops.wm.open_mainfile(filepath=os.path.join(ROOT, "versions", "v2.0_02_face.blend"))
    N, H = 400, 230
    B.setup_render((N, H), 8, bg="#ffffff")
    ref = Image.open(os.path.join(ROOT, "refs", "parts", name + ".png")).convert("RGB")
    out = os.path.join(ROOT, "private_compare", "parts"); os.makedirs(out, exist_ok=True)
    S = Image.new("RGB", (N * 6 + 12, H * 3), "white")
    obs = [o.data.shape_keys.key_blocks for o in bpy.data.objects if o.type == "MESH" and o.data.shape_keys]
    for n, ks in enumerate(keys):
        i, j = divmod(n, 3)
        for kb in obs:
            for b in kb[1:]:
                b.value = float(b.name in ks.split("+"))
        f = os.path.join(out, f"_{name}_{n}.png")
        B.shot(f, azimuth=0, target=tuple(v / 1000 for v in c), scale=N * k / 1000)
        S.paste(ref.crop((cx[j] - N // 2, cy[i] - H // 2, cx[j] + N // 2, cy[i] + H // 2)), (j * N, i * H))
        S.paste(Image.open(f), (N * 3 + 12 + j * N, i * H)); os.remove(f)
    S.save(os.path.join(out, name + ".png"))


def one(name):
    if name in EXPR:
        return expressions(name)
    import bpy
    import numpy as np
    from PIL import Image
    from akane import blend as B
    st, c, k, only, cx, cy = PARTS[name]
    bpy.ops.wm.open_mainfile(filepath=os.path.join(ROOT, "versions", f"v2.0_{st}.blend"))
    if only:
        for o in bpy.data.objects:
            if o.type == "MESH":
                o.hide_render = o.name not in only
    N = 400
    B.setup_render((N, N), 8, bg="#ffffff")
    ref = Image.open(os.path.join(ROOT, "refs", "parts", name + ".png")).convert("RGB")
    out = os.path.join(ROOT, "private_compare", "parts"); os.makedirs(out, exist_ok=True)
    S = Image.new("RGB", (N * 6 + 12, N * 3), "white")
    for i, el in enumerate((PITCH, 0, -PITCH)):
        for j, az in enumerate((YAW, 0, -YAW)):
            f = os.path.join(out, f"_{name}_{i}{j}.png")
            if name == "ear":                                                 # シートの左右の耳は実際より寄せて描かれているので、片耳ずつ描いて並べる
                im = Image.new("RGB", (N, N), "white")
                for h, sx in ((0, -1), (1, 1)):
                    B.shot(f, azimuth=az, elevation=el, target=(sx * .080, .030, 1.521), scale=N * k / 1000)
                    im.paste(Image.open(f).convert("RGB").crop((N // 4, 0, N * 3 // 4, N)), (h * N // 2, 0))
                im.save(f)
            else:
                B.shot(f, azimuth=az, elevation=el, target=tuple(v / 1000 for v in c), scale=N * k / 1000)
            S.paste(ref.crop((cx[j] - N // 2, cy[i] - N // 2, cx[j] + N // 2, cy[i] + N // 2)), (j * N, i * N))
            S.paste(Image.open(f), (N * 3 + 12 + j * N, i * N)); os.remove(f)
    S.save(os.path.join(out, name + ".png"))


if __name__ == "__main__":
    a = sys.argv[1:] or list(PARTS) + list(EXPR)
    if len(a) == 1:
        one(a[0])
    else:
        ps = [subprocess.Popen([sys.executable, __file__, n], stdout=subprocess.DEVNULL) for n in a]
        for p in ps:
            p.wait()
