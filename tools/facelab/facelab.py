#!/usr/bin/env python3
"""facelab — 顔の試作と設定画の比較を 1 コマンドで行う道具。

  facelab.py run  --name iris_up --set iris_z=1546.6 lash_thick=1.5 --note "虹彩を上へ"
  facelab.py run  --from 003 --set ...     003 の値から始める（既定は採用済みの値）
  facelab.py sweep lash_thick=1,1.5,2      1 項目を振って一覧を作る
  facelab.py list                          試作と点数の一覧
  facelab.py adopt 003                     その値を本番モデルの値にする
  pick / palette / autocolor / lerp / xy / regress は assist.py を参照

run のたびに facelab/runs/NNN_名前/ ができ、次のものが入る。
  params.json   使った全パラメータ       changes.md    前の値との差と点数
  front/q45/side/back45.jpg  描画        score.json    設定画との差（mm と色差）
  private/      設定画を含む比較画像（Git には入らない）
"""
import argparse, glob, json, os, shutil, subprocess, sys, time
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
RUNS = os.path.join(ROOT, "facelab", "runs")
REFS = os.path.join(ROOT, "refs")
sys.path.insert(0, os.path.join(ROOT, "src"))
from akane import params as PR

REF = json.load(open(os.path.join(HERE, "reference.json"), encoding="utf-8"))
RES = 1000
VIEWS = {  # 設定画のどこを、描画のどこへ重ねるか: (シート, 基準点 px, mm/px, 基準点の描画座標 (mm 右, z), 画面中心 z, 幅)
    "front": ("heads.png", (642.06, 747.7), .7237, (0.0, 1447.0), 1515.0, 200.0),
    "q45": ("heads.png", (303.0, 743.0), .7237, (51.0, 1447.0), 1535.0, 300.0),
    "side": ("sides.png", (453.6, 396.9), .651, (121.0, 1447.0), 1535.0, 300.0),
}
CROPS = {"eyes": (-66, 66, 1526, 1578), "eye_l": (12, 74, 1528, 1562), "mouth": (-32, 32, 1470, 1526)}


def font(s):
    for p in ("/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf", "/usr/share/fonts/truetype/fonts-japanese-gothic.ttf",
              "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc", "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"):
        if os.path.exists(p):
            return ImageFont.truetype(p, s)
    return ImageFont.load_default()


def ref_view(name):
    """設定画を描画と同じ画角・縮尺へ写した画像。原画が無い環境では None"""
    sheet, src, mm, (ax, az), cz, w = VIEWS[name]
    p = os.path.join(REFS, sheet)
    if not os.path.exists(p):
        return None
    k = RES / w                                             # 描画の px/mm
    d = (RES / 2 + ax * k, RES / 2 - (az - cz) * k)
    inv = 1 / (mm * k)
    return Image.open(p).convert("RGB").transform((RES, RES), Image.AFFINE,
        (inv, 0, src[0] - d[0] * inv, 0, inv, src[1] - d[1] * inv), Image.BICUBIC, fillcolor=(255, 255, 255))


def edge_map(im):
    import cv2
    g = cv2.GaussianBlur(cv2.cvtColor(np.asarray(im), cv2.COLOR_RGB2GRAY), (0, 0), 2.6)
    return cv2.Canny(g, 25, 60) > 0


def edge_overlay(ref, ren):
    a, b = edge_map(ref), edge_map(ren)
    o = np.asarray(ren).astype(float) * .35 + 255 * .65
    from scipy.ndimage import binary_dilation
    a, b = binary_dilation(a, iterations=1), binary_dilation(b, iterations=1)
    o[b] = (30, 110, 230); o[a] = (225, 40, 60); o[a & b] = (40, 160, 70)
    return Image.fromarray(o.astype(np.uint8))


def lab(rgb):
    from skimage.color import rgb2lab
    return rgb2lab(np.asarray(rgb, float)[None, None] / 255)[0, 0]


def px(x, z, view="front"):
    _, _, _, _, cz, w = VIEWS[view]
    k = RES / w
    return RES / 2 + x * k, RES / 2 - (z - cz) * k


def score(run, ims):
    lm = json.load(open(os.path.join(run, "landmarks.json")))
    S = {"mm": {}, "color": {}}
    jp = dict(lid_up="上まぶた", lid_lo="下まぶた", brow="眉", iris="虹彩", mouth="口", chin="顎の輪郭")
    for g, n in jp.items():
        d = {k: lm[g][k] - v for k, v in REF[g].items()}
        S["mm"][n] = dict(rms=round(float(np.sqrt(np.mean(np.square(list(d.values()))))), 2), diff={k: round(v, 2) for k, v in d.items()})
    if ims.get("front"):
        ref, ren = (np.asarray(i).astype(float) for i in ims["front"])
        for n, pts in REF["patch"].items():
            e = []
            for x, z in pts:
                a = x, z
                if n.startswith("虹彩"):                      # 寄り目をやめた分、モデルの虹彩は設定画より外にある。虹彩の中心からの位置をそろえて比べる
                    a = x + (lm["iris"]["x"] - REF["iris"]["x"]) * np.sign(x), z + lm["iris"]["z"] - REF["iris"]["z"]
                q = [np.median(im[Y - 4:Y + 5, X - 4:X + 5].reshape(-1, 3), 0) for im, (X, Y) in ((im, [int(round(v)) for v in px(*w)]) for im, w in ((ref, (x, z)), (ren, a)))]
                e.append((float(np.linalg.norm(lab(q[0]) - lab(q[1]))), *("#%02x%02x%02x" % tuple(int(v) for v in c) for c in q)))
            S["color"][n] = dict(dE=round(float(np.mean([v[0] for v in e])), 1), ref=e[0][1], model=e[0][2])
        from scipy.ndimage import distance_transform_edt as edt
        x0, y0 = px(-60, 1578); x1, y1 = px(60, 1446)
        a, b = (edge_map(i)[int(y0):int(y1), int(x0):int(x1)] for i in ims["front"])
        k = RES / 200
        S["edge_mm"] = round(float((np.minimum(edt(~b), 60)[a].mean() + np.minimum(edt(~a), 60)[b].mean()) / 2 / k), 2)
        from skimage.metrics import structural_similarity as ssim
        import cv2
        g = [cv2.GaussianBlur(cv2.cvtColor(np.asarray(i), cv2.COLOR_RGB2GRAY), (0, 0), 3) for i in ims["front"]]
        S["ssim"] = round(float(ssim(g[0][int(y0):int(y1), int(x0):int(x1)], g[1][int(y0):int(y1), int(x0):int(x1)])), 3)
    S["mm_total"] = round(float(np.mean([v["rms"] for v in S["mm"].values()])), 2)
    if S["color"]:
        S["color_total"] = round(float(np.mean([v["dE"] for v in S["color"].values()])), 1)
    return S


def label(im, texts):
    d = ImageDraw.Draw(im)
    w = im.width // len(texts)
    for i, t in enumerate(texts):
        d.rectangle((i * w, 0, i * w + 190, 34), fill=(30, 30, 36)); d.text((i * w + 10, 5), t, fill="white", font=font(22))
    return im


def compare(run):
    """描画と設定画の比較画像を private/ に作る"""
    pv = os.path.join(run, "private")
    os.makedirs(pv, exist_ok=True)
    ims = {}
    for n in VIEWS:
        p = os.path.join(run, f"{n}.png")
        if not os.path.exists(p):
            continue
        ren, ref = Image.open(p).convert("RGB"), ref_view(n)
        if ref is None:
            continue
        ims[n] = (ref, ren)
        row = [ref, ren, Image.blend(ref, ren, .5), edge_overlay(ref, ren)]
        O = Image.new("RGB", (RES * 4, RES))
        for i, x in enumerate(row):
            O.paste(x, (i * RES, 0))
        label(O, ["設定画", "モデル", "重ね合わせ", "線の差 赤=設定画"]).resize((RES * 2, RES // 2), Image.LANCZOS).save(os.path.join(pv, f"compare_{n}.png"))
        ref.save(os.path.join(pv, f"ref_{n}.jpg"), quality=92)
    if "front" in ims:
        for n, (x0, x1, z0, z1) in CROPS.items():
            a, b = px(x0, z1), px(x1, z0)
            box = tuple(int(v) for v in (*a, *b))
            W = 1100 if n == "eyes" else 760
            c = [i.crop(box).resize((W, int(W * (box[3] - box[1]) / (box[2] - box[0]))), Image.LANCZOS) for i in ims["front"]]
            wide = n == "eyes"
            O = Image.new("RGB", (W, c[0].height * 2 + 6) if wide else (W * 2 + 6, c[0].height), "white")
            O.paste(c[0], (0, 0)); O.paste(c[1], (0, c[0].height + 6) if wide else (W + 6, 0))
            O.save(os.path.join(pv, f"crop_{n}.png"))
    return ims


def runs():
    return sorted(glob.glob(os.path.join(RUNS, "[0-9][0-9][0-9]_*")))


def find(i):
    if i == "last":
        return runs()[-1]
    r = [p for p in runs() if os.path.basename(p).startswith(str(i).zfill(3))]
    if not r:
        sys.exit(f"試作 {i} が見つかりません")
    return r[0]


def parse(kv):
    d = {}
    for s in kv or []:
        k, v = s.split("=", 1)
        if k not in PR.SCHEMA:
            sys.exit(f"不明なパラメータ: {k}\n使えるもの: {', '.join(PR.SCHEMA)}")
        d[k] = v if isinstance(PR.SCHEMA[k][1], str) else float(v)
    return PR.check(d)


def render(run, *flags):
    env = dict(os.environ, AKANE_FACE=os.path.join(run, "params.json"))
    r = subprocess.run([sys.executable, os.path.join(HERE, "render.py"), run, *flags], env=env, capture_output=True, text=True)
    if r.returncode:
        sys.exit(r.stderr[-3000:])


def changes_md(run, name, note, base, old, new, S):
    ch = [k for k in new if new[k] != old.get(k)]
    L = [f"# {name}", "", note or "", "", f"起点: {base}", "", "| 項目 | キー | 変更前 | 変更後 |", "|---|---|---|---|"]
    L += [f"| {PR.SCHEMA[k][0]} | `{k}` | {old.get(k)} | {new[k]} |" for k in ch] or ["| （変更なし） | | | |"]
    L += ["", "## 設定画との差", "", "| 部位 | ずれ rms (mm) |", "|---|---|"]
    L += [f"| {k} | {v['rms']} |" for k, v in S["mm"].items()]
    if S["color"]:
        L += ["", "| 色の測定点 | 色差 ΔE | 設定画 | モデル |", "|---|---|---|---|"]
        L += [f"| {k} | {v['dE']} | {v['ref']} | {v['model']} |" for k, v in S["color"].items()]
        L += ["", f"線の距離 {S['edge_mm']} mm、構造の一致度 SSIM {S['ssim']}"]
    open(os.path.join(run, "changes.md"), "w", encoding="utf-8").write("\n".join(L) + "\n")
    return ch


def finish(run, keep=False):
    for n in ("front", "q45", "side", "back45"):
        p = os.path.join(run, f"{n}.png")
        if os.path.exists(p):
            Image.open(p).convert("RGB").resize((720, 720), Image.LANCZOS).save(p[:-4] + ".jpg", quality=88)
            shutil.move(p, os.path.join(run, "private", f"{n}.png"))
    shutil.rmtree(os.path.join(run, "tex"), ignore_errors=True)


def do_run(name, sets, note="", frm=None, flags=(), quiet=False):
    os.makedirs(RUNS, exist_ok=True)
    base = find(frm) if frm else None
    old = PR.load(os.path.join(base, "params.json")) if base else PR.load(PR.ADOPTED)
    new = dict(old); new.update(sets)
    n = int(os.path.basename(runs()[-1])[:3]) + 1 if runs() else 1
    run = os.path.join(RUNS, f"{n:03d}_{name}")
    os.makedirs(run)
    json.dump(new, open(os.path.join(run, "params.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    t = time.time()
    render(run, *flags)
    S = score(run, compare(run))
    json.dump(S, open(os.path.join(run, "score.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    changes_md(run, os.path.basename(run), note, os.path.basename(base) if base else "採用済みの値", old, new, S)
    finish(run)
    os.remove(os.path.join(run, "landmarks.json"))
    gallery()
    if not quiet:
        print(f"{os.path.basename(run)}  {time.time() - t:.0f}s  位置 {S['mm_total']}mm  色差 {S.get('color_total')}  線 {S.get('edge_mm')}mm  SSIM {S.get('ssim')}")
        print("  " + "  ".join(f"{k} {v['rms']}" for k, v in S["mm"].items()))
        print("  " + "  ".join(f"{k} {v['dE']}({v['ref']}→{v['model']})" for k, v in S["color"].items() if v["dE"] > 6))
    return run, S


def sheet_of(variants, name):
    """[(見出し, 全パラメータ)] を正面だけ並列に描き、設定画と横に並べる"""
    from concurrent.futures import ThreadPoolExecutor
    d = os.path.join(ROOT, "facelab", "sweeps", f"{name}_{time.strftime('%H%M%S')}")
    def one(iv):
        i, (t, p) = iv
        r = os.path.join(d, f"v{i}"); os.makedirs(r)
        json.dump(p, open(os.path.join(r, "params.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        render(r, "--fast")
        im = Image.open(os.path.join(r, "front.png")).convert("RGB")
        shutil.rmtree(r)
        return t, im
    with ThreadPoolExecutor(3) as ex:
        ims = list(ex.map(one, enumerate(variants)))
    ref = ref_view("front")
    cols = ([("設定画", ref)] if ref else []) + ims
    O = Image.new("RGB", (600 * len(cols), 600))
    for i, (t, x) in enumerate(cols):
        O.paste(x.crop((130, 130, 870, 870)).resize((600, 600), Image.LANCZOS), (i * 600, 0))
    p = os.path.join(d, "sheet_private.png")
    label(O, [t for t, _ in cols]).save(p); print(p)


def do_sweep(spec, frm):
    k, vs = spec.split("=")
    old = PR.load(os.path.join(find(frm), "params.json") if frm else PR.ADOPTED)
    sheet_of([(f"{k}={v}", dict(old, **parse([f"{k}={v}"]))) for v in vs.split(",")], k)


def gallery():
    """facelab/index.html: 試作を並べ、スライダーで前後比較する。設定画は手元にあるときだけ重なる"""
    ad = PR.load(PR.ADOPTED)
    items = []
    for r in runs():
        p, s = json.load(open(os.path.join(r, "params.json"), encoding="utf-8")), json.load(open(os.path.join(r, "score.json"), encoding="utf-8"))
        md = open(os.path.join(r, "changes.md"), encoding="utf-8").read().split("\n")
        items.append(dict(id=os.path.basename(r), note=md[2], base=md[4], adopted=p == ad, params=p, score=s,
                          views=[v for v in ("front", "q45", "side", "back45") if os.path.exists(os.path.join(r, f"{v}.jpg"))]))
    labels = {k: [v[0], v[4]] for k, v in PR.SCHEMA.items()}
    t = open(os.path.join(HERE, "gallery.html"), encoding="utf-8").read()
    t = t.replace("/*DATA*/", "const RUNS=" + json.dumps(items, ensure_ascii=False) + ";const LABELS=" + json.dumps(labels, ensure_ascii=False) + ";")
    open(os.path.join(ROOT, "facelab", "index.html"), "w", encoding="utf-8").write(t)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest="cmd", required=True)
    a = sp.add_parser("run"); a.add_argument("--name", default="try"); a.add_argument("--set", nargs="*", default=[]); a.add_argument("--note", default="")
    a.add_argument("--from", dest="frm"); a.add_argument("--fast", action="store_true"); a.add_argument("--nohair", action="store_true")
    a = sp.add_parser("sweep"); a.add_argument("spec"); a.add_argument("--from", dest="frm")
    a = sp.add_parser("adopt"); a.add_argument("id")
    sp.add_parser("list"); sp.add_parser("gallery"); sp.add_parser("params")
    sys.modules.setdefault("facelab", sys.modules[__name__])
    import assist
    assist.register(sp)
    o = ap.parse_args()
    if hasattr(o, "fn"):
        o.fn(o)
    elif o.cmd == "run":
        do_run(o.name, parse(o.set), o.note, o.frm, [f for f, v in (("--fast", o.fast), ("--nohair", o.nohair)) if v])
    elif o.cmd == "sweep":
        do_sweep(o.spec, o.frm)
    elif o.cmd == "adopt":
        r = find(o.id)
        shutil.copy(os.path.join(r, "params.json"), PR.ADOPTED); gallery()
        print("採用:", os.path.basename(r))
    elif o.cmd == "list":
        for r in runs():
            s = json.load(open(os.path.join(r, "score.json"), encoding="utf-8"))
            print(f"{os.path.basename(r):32s} 位置 {s['mm_total']:5.2f}mm  色差 {s.get('color_total', 0):5.1f}  線 {s.get('edge_mm', 0):4.2f}mm  SSIM {s.get('ssim', 0)}")
    elif o.cmd == "params":
        for k, (n, d, lo, hi, g) in PR.SCHEMA.items():
            print(f"{g:4s} {k:12s} {n}  既定 {d}" + (f"  範囲 {lo}..{hi}" if lo is not None else ""))
    else:
        gallery()


if __name__ == "__main__":
    main()
