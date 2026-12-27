"""歩きと走りの足の軌道を、実測の関節角へ合わせる。

    python tools/fit_gait.py walk     結果の値を src/akane/gait.py の WALK へ写す
    python tools/fit_gait.py run      # dash（全力疾走）も同じ
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src"))
import numpy as np
from scipy.optimize import least_squares
from akane import gait as G

HIP, L1, L2 = np.array([8.0, 902]), np.hypot(9, 390), np.hypot(31, 420)               # 股関節、腿とすねの長さ（矢状面）
N = 50
# (股 最大屈曲, 最大伸展, 膝 着地, 荷重応答, 立脚中期, 離地, 遊脚の最大, 足首 最大背屈, 最大底屈)
SPEC = dict(walk=dict(tilt=4.0, rot=8.0, hip=(33.3, -13.0), knee=((0, 4), (.13, 16), (.40, 6), (.62, 38), (.97, 4)), kmax=61.5, kat=.73, ank=(14.5, -19.3)),
            run=dict(tilt=6.0, rot=8.0, hip=(42.0, -17.0), knee=((0, 15), (.06, 30), (.15, 42), (.25, 33), (.34, 20), (.42, 38), (.97, 17)), kmax=88.0, kat=.68, ank=(20.8, -30.0)),
            dash=dict(tilt=12.0, rot=12.0, thigh=(72.0, -27.0, 28.0, -23.0, .76), knee=((0, 25), (.06, 36), (.12, 41), (.20, 31), (.26, 27), (.36, 64), (.97, 24)), kmax=118.0, kat=.55, ank=(22.0, -36.0), ank0=-10.0))
# dash の thigh: もも（鉛直から、+ が前）の (前の最大, 後ろの最大, 着地, 離地, 前の最大の時刻)。女子短距離選手の実測 73.5 / -28 / 33 / -25、着地の 0.11 秒前（PMC8580521）と 29.7 / -22.8（Bissas ら 2021）
FREE = dict(walk=dict(y0=(-420, -200), p0=(-26, -12), flat=(.06, .14), off=(.25, .45), p1=(40, 66), ease=(1.2, 3), lift=(0, 160), peak=(.2, .6)),
            run=dict(y0=(-420, -120), p0=(-16, 0), flat=(.02, .08), off=(.08, .22), p1=(40, 80), ease=(1.0, 3), lift=(60, 420), peak=(.2, .65)),
            dash=dict(y0=(-420, -90), p0=(4, 16), flat=(.02, .06), off=(.07, .16), p1=(50, 88), ease=(1.0, 3), lift=(120, 520), peak=(.2, .6), dy=(0, 260), dz=(-60, 240), at=(.5, .8), cock=(10, 60), ct=(.6, .86)))
BOB = dict(walk=((-60, 0), (8, 22), (-.02, .14)), run=((-110, -20), (27, 34), (.13, .21)), dash=((-120, -30), (26, 34), (.11, .16)))


def curves(g, tilt, rot):
    u = np.arange(N) / N; out = []
    for t in u:
        a, p, _ = G.foot(t, g); m, A, f = g["bob"]
        h = HIP + [-84 * np.sin(np.radians(rot)) * np.cos(2 * np.pi * t), m - A * np.cos(4 * np.pi * (t - f))]
        d = a - h; D = np.hypot(*d); k = np.degrees(np.arccos(np.clip((L1 ** 2 + L2 ** 2 - D ** 2) / (2 * L1 * L2), -1, 1)))
        b = np.degrees(np.arccos(np.clip((L1 ** 2 + min(D, L1 + L2) ** 2 - L2 ** 2) / (2 * L1 * min(D, L1 + L2)), -1, 1)))
        th = np.degrees(np.arctan2(-d[0], -d[1])) + b; sh = th - (180 - k)             # 腿とすねの、鉛直からの前向きの角度
        out.append((th + tilt, 180 - k, -sh - p, max(D - (L1 + L2) * .999, 0), a[1], th))
    return u, np.array(out).T


def main(mode):
    s, g0 = SPEC[mode], dict(getattr(G, mode.upper())); names = list(FREE[mode]); bd = list(FREE[mode].values()) + list(BOB[mode])
    def unpack(x):
        g = dict(g0); g.update(zip(names, map(float, x[:len(names)]))); g["bob"] = tuple(map(float, x[-3:]))
        if "dy" in g: g["drive"] = (g.pop("dy"), g.pop("dz"), g.pop("at")); g["cock"] = (g.pop("cock"), g.pop("ct"))
        return g
    def res(x):
        u, (h, k, a, far, z, th) = curves(unpack(x), s["tilt"], s["rot"]); D = g0["duty"]
        r = [(h.max() - s["hip"][0]) / 2, (h.min() - s["hip"][1]) / 2] if "hip" in s else [(th.max() - s["thigh"][0]) / 1.5, (th.min() - s["thigh"][1]) / 2, (th[0] - s["thigh"][2]) / 1.5, (np.interp(D, u, th) - s["thigh"][3]) / 1.5, (np.interp(s["thigh"][4], u, th) - s["thigh"][0]) / 3, (a[0] - s["ank0"]) / 3]
        r += [(a.max() - s["ank"][0]) / 2, (a.min() - s["ank"][1]) / 3]
        r += [(np.interp(t, u, k) - v) / 3 for t, v in s["knee"]] + [(k.max() - s["kmax"]) / 1.5, (np.interp(s["kat"], u, k) - s["kmax"]) / 4]
        if "thigh" in s: r += list(np.clip(np.abs(a[(u > .5) & (u < .95)] - 2) - 7, 0, None) / 6)      # 遊脚では足首をほぼ直角に保つ
        dd = np.diff(np.concatenate([k, k[:2]]), 2)
        return np.array(r + list(far / 2) + list(dd / 12) + [np.maximum(18 - z[u > g0["duty"]] + 80, 0).max() / 10])
    lo, hi = np.array(bd, float).T; best = None
    for seed in range(8):
        x0 = lo + (hi - lo) * np.random.default_rng(seed).uniform(.25, .75, len(lo)); r = least_squares(res, x0, bounds=(lo, hi), diff_step=1e-3, max_nfev=60, x_scale=hi - lo)
        best = r if best is None or r.cost < best.cost else best
    g = unpack(best.x); u, (h, k, a, far, z, th) = curves(g, s["tilt"], s["rot"])
    print(mode.upper(), "= dict(" + ", ".join(f"{n}={tuple(round(q, 3) for q in v) if isinstance(v, tuple) else round(v, 4)}" for n, v in g.items()) + ")")
    print(f"誤差 {best.cost:.2f}  股 {h.max():.1f}/{h.min():.1f}  膝 {k.min():.1f}〜{k.max():.1f} (最大 {u[k.argmax()]:.2f})  足首 {a.max():.1f}/{a.min():.1f}  届かない {far.max():.1f} mm")
    print(f"もも 前 {th.max():.1f} ({u[th.argmax()]:.2f}) 後ろ {th.min():.1f} 着地 {th[0]:.1f} 離地 {np.interp(g['duty'], u, th):.1f}"); print("膝", " ".join(f"{v:.0f}" for v in k[::2])); print("足首", " ".join(f"{v:.0f}" for v in a[::2]))


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "walk")
