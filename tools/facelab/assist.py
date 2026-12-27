"""facelab の補助機能: スポイト、配色の自動合わせ、線形補間、XY レイヤー、後戻り検査。

  facelab.py pick 35 1571 [--view side] [--to brow_color --name brow]   設定画とモデルの色を拾う（--to で値に入れて試作）
  facelab.py palette -60 60 1580 1640 -k 5                              範囲の主要色
  facelab.py autocolor [--from 005]                                    測定点の色差から色パラメータを計算して試作
  facelab.py lerp 001 005 --steps 5 / lerp 004 005 --at 0.6 --name mid  2 つの試作のあいだを線形補間（1.0 超で外挿）
  facelab.py xy new NAME [--view side]      線の層を作る
  facelab.py xy add NAME "x,z x,z ..." --w 1.2 0 --mode shell --lift 1 .95 [--mirror]     2 次元で点を置く
  facelab.py xy depth NAME 線番号 0=-95 4=-80   点の奥行きを後から書く（間は線形補間）
  facelab.py xy mode NAME 線番号 face 6         奥行きを面に載せる方式へ戻す
  facelab.py xy snap NAME [--r 2.5]             点を設定画の近い線へ吸着
  facelab.py xy show NAME                       設定画の上に線と点番号、右に横から見た奥行きを描く
  facelab.py xy rm NAME [線番号]                線または層を消す
  facelab.py regress [--save]                   採用値を基準と比べ、悪くなった部位があれば失敗にする
"""
import json, os, sys, time
import numpy as np
from PIL import Image, ImageDraw
import facelab as F
from akane import params as PR, xy as XY

COLOR_MAP = {"虹彩の上": "iris_top", "虹彩の中": "iris_mid", "虹彩の下": "iris_low", "眉": "brow_color", "上唇": "lip_color", "顎": "skin", "首の影": "skin_shade"}


def hexs(c):
    return "#%02x%02x%02x" % tuple(int(round(float(np.clip(v, 0, 255)))) for v in c)


def sample(im, x, z, view, r):
    X, Y = (int(round(v)) for v in F.px(x, z, view))
    return np.median(np.asarray(im)[max(Y - r, 0):Y + r + 1, max(X - r, 0):X + r + 1].reshape(-1, 3), 0)


def current():
    ad = PR.load(PR.ADOPTED)
    for r in reversed(F.runs()):
        if json.load(open(os.path.join(r, "params.json"), encoding="utf-8")) == ad:
            return r
    return F.runs()[-1]


def need_ref(view):
    r = F.ref_view(view)
    if r is None:
        sys.exit("refs/ に設定画がありません（公開リポジトリには含めていません）")
    return r


def pick(o):
    ref = need_ref(o.view)
    a = sample(ref, o.x, o.z, o.view, o.r)
    p = os.path.join(current(), "private", f"{o.view}.png")
    line = f"({o.x}, {o.z}) 設定画 {hexs(a)}"
    if os.path.exists(p):
        b = sample(Image.open(p).convert("RGB"), o.x, o.z, o.view, o.r)
        line += f"  モデル {hexs(b)}  ΔE {np.linalg.norm(F.lab(a) - F.lab(b)):.1f}"
    print(line)
    if o.to:
        F.do_run(o.name or f"pick_{o.to}", F.parse([f"{o.to}={hexs(a)}"]), f"スポイトで {o.to} を ({o.x}, {o.z}) の色に")


def palette(o):
    from scipy.cluster.vq import kmeans2
    from skimage.color import rgb2lab, lab2rgb
    ref = np.asarray(need_ref(o.view))
    a, b = (np.clip(F.px(*v, o.view), 0, F.RES) for v in ((o.x0, o.z1), (o.x1, o.z0)))     # 画面の外は切り捨てる
    q = rgb2lab(ref[int(a[1]):int(b[1]), int(a[0]):int(b[0])].reshape(-1, 3)[::7] / 255.0)
    c, l = kmeans2(q, o.k, seed=1, minit="++")
    n = np.bincount(l, minlength=o.k)
    for i in np.argsort(-n):
        print(f"{hexs(lab2rgb(c[i][None])[0] * 255)}  {n[i] / n.sum():5.1%}")


def autocolor(o):
    """色パラメータ p を、モデルの測定色が設定画の測定色に近づく向きへ動かす（Lab で差を足し戻す）"""
    from skimage.color import rgb2lab, lab2rgb
    base = F.find(o.frm) if o.frm else current()
    S = json.load(open(os.path.join(base, "score.json"), encoding="utf-8"))["color"]
    P = PR.load(os.path.join(base, "params.json"))
    rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255.0
    L = lambda h: rgb2lab(rgb(h)[None])[0]
    sets = {}
    for n, k in COLOR_MAP.items():
        if S[n]["dE"] < o.tol:
            continue
        d = np.clip((L(S[n]["ref"]) - L(S[n]["model"])) * o.gain, -14, 14)
        sets[k] = hexs(lab2rgb((L(P[k]) + d)[None])[0] * 255)
        print(f"  {n}: ΔE {S[n]['dE']}  {k} {P[k]} → {sets[k]}")
    if sets:
        F.do_run(o.name, sets, "色差から自動計算した配色", os.path.basename(base)[:3])


def mix(a, b, t):
    if isinstance(a, str):
        A, B = (np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) for h in (a, b))
        return hexs(A + (B - A) * t)
    return round(a + (b - a) * t, 4)


def lerp(o):
    A, B = (PR.load(os.path.join(F.find(i), "params.json")) for i in (o.a, o.b))
    def at(t):
        d = {k: mix(A[k], B[k], t) for k in A}
        for k, v in d.items():                                     # 外挿しても範囲を出ない
            lo, hi = PR.SCHEMA[k][2:4]
            if lo is not None:
                d[k] = min(max(v, lo), hi)
        return d
    if o.at is not None:
        F.do_run(o.name or f"lerp_{o.a}_{o.b}", at(o.at), f"{o.a} と {o.b} の線形補間 t={o.at}", o.b)
        return
    F.sheet_of([(f"t={t:.2f}", at(t)) for t in np.linspace(0, 1, o.steps)], f"lerp_{o.a}_{o.b}")


# ---------------------------------------------------------------- XY レイヤー
def xy(o):
    a = o.args
    if o.op == "list":
        for n in XY.names():
            d = XY.load(n); print(f"{n:16s} {d.get('view')}  {len(d['paths'])} 本")
        return
    name = a[0]
    if o.op == "new":
        XY.save(name, dict(view=o.view, kind=o.kind, paths=[])); return
    if o.op == "rm":
        if len(a) == 1:
            os.remove(XY.path_of(name)); return
        d = XY.load(name); d["paths"].pop(int(a[1])); XY.save(name, d); return
    d = XY.load(name)
    if o.op == "add":
        for s in a[1:]:
            pts = [[float(v) for v in q.split(",")] for q in s.split()]
            p = dict(pts=pts, mode=o.mode, lift=o.lift if len(o.lift) > 1 else o.lift[0], w=o.w)
            if o.mirror:
                p["mirror"] = True
            d["paths"].append(p)
    elif o.op == "depth":
        p = d["paths"][int(a[1])]
        dep = p.get("depth") or [None] * len(p["pts"])
        for s in a[2:]:
            i, v = s.split("=")
            dep[int(i)] = None if v in ("", "-") else float(v)
        p["depth"] = dep
    elif o.op == "mode":
        p = d["paths"][int(a[1])]; p.pop("depth", None); p["mode"] = a[2]
        v = [float(x) for x in a[3:]] or [1.0]; p["lift"] = v if len(v) > 1 else v[0]
    elif o.op == "snap":
        from scipy.ndimage import distance_transform_edt as edt
        ref = need_ref(d["view"])
        dist, (iy, ix) = edt(~ridge(ref), return_indices=True)
        k = F.RES / F.VIEWS[d["view"]][5]
        n = 0
        for p in d["paths"]:
            for q in p["pts"][1:]:
                X, Y = (int(round(v)) for v in F.px(q[0], q[1], d["view"]))
                if 0 <= X < F.RES and 0 <= Y < F.RES and dist[Y, X] / k < o.r:
                    cz, w = F.VIEWS[d["view"]][4:]
                    q[0] = round((ix[Y, X] - F.RES / 2) / k, 2); q[1] = round(cz - (iy[Y, X] - F.RES / 2) / k, 2); n += 1
        print(f"{n} 点を吸着")
    if o.op != "show":
        XY.save(name, d)
    show(name)


def ridge(ref):
    """細い暗線（毛束やしわ）の中心線を取り出す"""
    from skimage.filters import sato
    from skimage.morphology import skeletonize, remove_small_objects
    from skimage.color import rgb2gray
    r = sato(rgb2gray(np.asarray(ref)), sigmas=(3, 4, 5), black_ridges=True)
    return skeletonize(remove_small_objects(r > np.percentile(r, 90), 120))


def show(name):
    from akane.head import Skull
    from akane.hair import Shell
    d = XY.load(name)
    sk = Skull(); sh = Shell(sk)
    Z = 2
    ref = F.ref_view(d["view"]) or Image.new("RGB", (F.RES, F.RES), "white")
    im = ref.resize((F.RES * Z, F.RES * Z), Image.BICUBIC)
    side = Image.new("RGB", im.size, "white")
    A, B = ImageDraw.Draw(im), ImageDraw.Draw(side)
    cz, w = F.VIEWS[d["view"]][4:]
    k = F.RES / w * Z
    c = im.width / 2
    # 右の図: 顔の中心線と、線を横（正面図の線なら y）から見たもの
    z = np.linspace(1440, 1640, 160)
    prof = sk.on_face(np.stack([0 * z, z], 1))
    if d["view"] == "front":
        B.line([(c + 400 + (q[1] + 60) * k, c - (q[2] - cz) * k) for q in prof], fill=(150, 150, 150), width=3)
    for i, p in enumerate(d["paths"]):
        P = XY.resolve(p, d["view"], sk, sh)
        q = np.asarray(p["pts"], float)
        col = tuple(int(v) for v in np.random.default_rng(i).integers(0, 200, 3))
        A.line([(c + a * k, c - (b - cz) * k) for a, b in q], fill=(20, 90, 255), width=4)
        for j, (a, b) in enumerate(q):
            X, Y = c + a * k, c - (b - cz) * k
            A.ellipse((X - 6, Y - 6, X + 6, Y + 6), fill=(255, 220, 0) if (p.get("depth") or [None] * 99)[j] is not None else "white", outline=(20, 90, 255), width=3)
        A.text((c + q[0, 0] * k + 8, c - (q[0, 1] - cz) * k - 26), str(i), fill=(0, 60, 220), font=F.font(26))
        dep = P[:, 1] if d["view"] == "front" else P[:, 0]
        B.line([(c + 400 + (v + 60) * k, c - (b - cz) * k) for v, b in zip(dep, P[:, 2])], fill=col, width=4)
        print(f"  {i}: 奥行き {dep.min():.0f}..{dep.max():.0f}  {p.get('mode')} {p.get('lift')} 太さ {p.get('w')}")
    out = os.path.join(F.ROOT, "private_compare"); os.makedirs(out, exist_ok=True)
    O = Image.new("RGB", (im.width * 2, im.height)); O.paste(im, (0, 0)); O.paste(side, (im.width, 0))
    O.resize((im.width, im.height // 2), Image.LANCZOS).save(os.path.join(out, f"xy_{name}.png"))
    print(os.path.join(out, f"xy_{name}.png"))


# ---------------------------------------------------------------- 後戻り検査
def regress(o):
    p = os.path.join(F.ROOT, "facelab", "baseline.json")
    S = json.load(open(os.path.join(current(), "score.json"), encoding="utf-8"))
    now = {**{k: v["rms"] for k, v in S["mm"].items()}, "色差": S.get("color_total"), "線": S.get("edge_mm")}
    if o.save or not os.path.exists(p):
        json.dump(dict(run=os.path.basename(current()), values=now), open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        print("基準を保存:", os.path.basename(current())); return
    base = json.load(open(p, encoding="utf-8"))
    bad = []
    for k, v in now.items():
        b = base["values"].get(k)
        if v is None or b is None:
            continue
        ng = v > b * 1.10 + (.5 if k == "色差" else .05)
        bad += [k] if ng else []
        print(f"  {'悪化' if ng else '維持'} {k}: {b} → {v}")
    sys.exit(f"後戻りあり: {', '.join(bad)}" if bad else 0)


def register(sp):
    a = sp.add_parser("pick"); a.add_argument("x", type=float); a.add_argument("z", type=float); a.add_argument("--view", default="front"); a.add_argument("--r", type=int, default=4)
    a.add_argument("--to"); a.add_argument("--name"); a.set_defaults(fn=pick)
    a = sp.add_parser("palette")
    for k in ("x0", "x1", "z0", "z1"):
        a.add_argument(k, type=float)
    a.add_argument("-k", type=int, default=5); a.add_argument("--view", default="front"); a.set_defaults(fn=palette)
    a = sp.add_parser("autocolor"); a.add_argument("--from", dest="frm"); a.add_argument("--gain", type=float, default=.8); a.add_argument("--tol", type=float, default=3.0)
    a.add_argument("--name", default="autocolor"); a.set_defaults(fn=autocolor)
    a = sp.add_parser("lerp"); a.add_argument("a"); a.add_argument("b"); a.add_argument("--steps", type=int, default=4); a.add_argument("--at", type=float); a.add_argument("--name"); a.set_defaults(fn=lerp)
    a = sp.add_parser("xy"); a.add_argument("op", choices="new add depth mode snap show rm list".split()); a.add_argument("args", nargs="*")
    a.add_argument("--view", default="front"); a.add_argument("--kind", default="hair"); a.add_argument("--mode", default="shell"); a.add_argument("--lift", type=float, nargs="+", default=[1.0])
    a.add_argument("--w", type=float, nargs="+", default=[1.2, 0.0]); a.add_argument("--r", type=float, default=2.5); a.add_argument("--mirror", action="store_true"); a.set_defaults(fn=xy)
    a = sp.add_parser("regress"); a.add_argument("--save", action="store_true"); a.set_defaults(fn=regress)
