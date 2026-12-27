"""動きの角度を、論文の表と同じ決め方で測る。

    python tools/gait_angles.py            全力疾走・蹴り・深い跳躍・正座の角度を、資料の値と並べて表示

全力疾走: Bissas ら 2021（2017 年世界選手権の女子 100m 決勝、本文の表）と Slawinski らの集計（女子 19 人、PMC8580521 本文の表）
蹴り: PMC5571909 本文の表 2　跳躍: PMC8949185 本文の表 1　正座: PMC8961915 本文
"""
import os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(R, "src"))
import warnings; warnings.filterwarnings("ignore")
import numpy as np
from akane import anim, rig, joints as J
B = rig.bones(); D = np.degrees


def seg(P, a, b, W):
    """前向き (−Y) と下向き (−Z) の面での、骨の向き。0 = 真下、+ = 前"""
    d = W[b][1] - W[a][1]; return float(D(np.arctan2(-d[1], -d[2])))


def run(clip, n=96):
    out = []
    for i in range(n):
        P = anim.pose(clip, i / n, B); W = P.world(); A = J.angles(P); r = {"体幹": 90 - float(D(np.arctan2(-(W["Neck"][1] - W["Hips"][1])[1], (W["Neck"][1] - W["Hips"][1])[2])))}
        for s in "LR":
            r["もも" + s] = seg(P, "UpperLeg_" + s, "LowerLeg_" + s, W); r["すね" + s] = seg(P, "LowerLeg_" + s, "Foot_" + s, W); r["ひざ" + s] = A["膝 屈曲 " + s]; r["足首" + s] = A["足 背屈 " + s]; r["股" + s] = A.get("股 屈曲 " + s, np.nan); r["開き" + s] = A["股 外転 " + s]
        out.append(r)
    return out


if __name__ == "__main__":
    import akane.gait as G
    R_ = run("Dash"); d = G.DASH; print({k: v for k, v in vars(d).items()} if hasattr(d, "__dict__") else d)
    L = np.array([r["ももL"] for r in R_]); print("疾走 もも: 前 %.0f 後ろ %.0f（資料 73.5±4.4 / −28±6） ひざ最大 %.0f  体幹 %.0f〜%.0f（資料 79〜83）" % (L.max(), L.min(), max(r["ひざL"] for r in R_), min(r["体幹"] for r in R_), max(r["体幹"] for r in R_)))
    for i in range(0, 96, 6): r = R_[i]; print("%.2f " % (i / 96) + "  ".join(f"{k} {v:.0f}" for k, v in r.items() if not k.endswith("R") and not k.startswith("開き")))
    for c in ("Kick", "SpinKick", "JumpDeep", "Jump", "Seiza"):
        if c not in anim.CLIPS: continue
        Q = run(c, 48); print(c, "  ".join(f"{k} {np.nanmin([r[k] for r in Q]):.0f}〜{np.nanmax([r[k] for r in Q]):.0f}" for k in Q[0]))
