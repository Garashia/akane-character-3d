"""布の計算の「曲げにくさ」を、実際の布の試験と同じ方法で測る。

    python tools/bending.py        → analysis/bending.json

試験: 布を台から水平に張り出し、先端が 41.5 度まで垂れたときの長さ L を測る。曲げ長さ c = L / 2（ASTM D1388、JIS L 1096 の 45 度カンチレバー法と同じ考え方）。
計算の布（web/src/drape.js）は、縦の間隔 h の点を、伸びない糸と、1 つ飛ばしの糸（かたさ 1 / bend）でつないだもの。点の重さは 1 としている。
同じ点の列を張り出し、位置エネルギーと曲げのエネルギーの和が最小になる形を求める。
"""
import json, os, re
import numpy as np
from scipy.optimize import minimize
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
G = 9.8


def droop(L, h, bend):
    """長さ L を張り出したときの、先端の垂れの角度（度）"""
    n = max(int(np.ceil(L / h - 1e-6)), 8); s = L / n; m = s / h                       # 点の重さは、受け持つ長さに比例
    def E(th):                                                                       # th: 糸ごとの下向きの角度
        y = np.cumsum(-np.sin(th) * s); w = np.full(n, m); w[-1] *= .5
        a = np.concatenate([[0], th]); d = 2 * s * (1 - np.cos(np.diff(a) / 2)); return float((w * G * y).sum() + (d * d / (2 * bend * (s / h) ** 5)).sum())      # 1 つ飛ばしの糸の縮みは曲がりの 2 乗 × 間隔の 3 乗。同じ長さあたりのかたさになるようにそろえる
    r = min((minimize(E, x0, method="L-BFGS-B", options=dict(maxiter=400)) for x0 in (np.linspace(.05, .3, n), np.linspace(.4, 1.4, n))), key=lambda r: r.fun)
    x, y = (np.cos(r.x) * s).sum(), (-np.sin(r.x) * s).sum(); return np.degrees(np.arctan2(-y, x))


def bending_length(h, bend):
    lo, hi = .01, .6
    for _ in range(26):
        L = (lo + hi) / 2
        if droop(L, h, bend) > 41.5: hi = L
        else: lo = L
    return (lo + hi) / 2 * 50                                                        # cm


if __name__ == "__main__":
    read = lambda n: open(os.path.join(R, "web/src", n)).read(); num = lambda t, k: float(re.search(rf"\b{k}: ([\d.e-]+)", t).group(1))
    wear = read("wear.js"); blocks = (("すそ", "drape.js", re.search(r"const CLOTH = \{(.*?)\n\};", wear, re.S)[1]), ("上着の裾", "hem.js", re.search(r"const HEMS = \{(.*?)\n\};", wear, re.S)[1])); out = {}
    for kind, f, body in blocks:
        t = read(f); base, row = num(t, "bend"), num(t, "row"); print(f"{kind} 標準 bend {base:g} 間隔 {row * 100:.1f}cm → 曲げ長さ {bending_length(row, base):.2f} cm")
        for m in re.finditer(r"(\w+): \{([^{}]*)\}", body):
            b = re.search(r"bend: ([\d.e-]+)", m[2]); b = float(b[1]) if b else base; out[f"{m[1]} {kind}"] = round(bending_length(row, b), 2); print(f"  {m[1]:9s} bend {b:g} → {out[f'{m[1]} {kind}']:.2f} cm")
    json.dump(out, open(os.path.join(R, "analysis/bending.json"), "w"), indent=1, ensure_ascii=False)
