# ---- ここから下は Blender の動きに布の揺れを付ける部分（src/akane/sway.py）----
# 選んでいる動き（自分で作ったアクションでもよい）を頭から再生し、腰と脚の動きに合わせてスカート・たもとの骨を計算する。
# 結果は「布_服_アクション名」という別のアクションに書き、NLA の「布」トラックで重ねる。元の動きは変えない。
import bpy
from mathutils import Matrix


def sway(info, name="", sleeves=False, scene=None, wind=(0, 0, 0)):
    """info: 布の性質（着せ替えの一覧に入っている）。動きの範囲はシーンの開始・終了フレーム。戻り値は、書いたアクション"""
    rig = bpy.data.objects["AkaneRig"]; s = scene or bpy.context.scene; ad = rig.animation_data; base = ad.action.name if ad and ad.action else "いまの姿勢"; f0, f1 = s.frame_start, s.frame_end; keep = s.frame_current; dt = 1 / (s.render.fps / s.render.fps_base)
    for t in [t for t in ad.nla_tracks if t.name == "布"]:
        ad.nla_tracks.remove(t)
    need = ["Hips"] + [f"{b}_{t}" for b in LEGZ for t in "LR"] + ([b[3] for b in SLEEVES] if sleeves else []); rest = {n: rig.data.bones[n].matrix_local.inverted() for n in need}; frames = []
    for f in range(f0, f1 + 1):                                       # 骨の姿勢を世界座標 (mm) で集める
        s.frame_set(f); G = rig.matrix_world.copy(); W = {n: np.array(G @ rig.pose.bones[n].matrix @ rest[n]) for n in need}; frames.append((np.array(G.to_3x3()), rig.location.z * 1000, {n: (m[:3, :3], m[:3, 3] * 1000) for n, m in W.items()}))
    s.frame_set(keep); gap = lambda A, B: max(np.abs(A[n][0] - B[n][0]).max() + np.linalg.norm(A[n][1] - B[n][1]) / 200 for n in need); P = [w for _, _, w in frames]
    loop = len(P) > 8 and gap(P[0], P[-1]) <= max(1.6 * max(gap(a, b) for a, b in zip(P, P[1:])), .03) and gap(P[0], P[len(P) // 2]) > gap(P[0], P[-1])   # 終わりが始まりへつながる動きか
    warm = frames[len(frames) // 2:] if loop else frames[:1] * 20              # 繰り返す動きは、半周ぶん先に回して落ち着かせる
    sim = Sim(info) if info else None; sl = [(x, Sleeve(x)) for x in SLEEVES] if sleeves else []; out = {}; H = lambda n: np.array(rig.data.bones[n].matrix_local.to_3x3())
    def one(F, save):
        G, z, W = F
        if sim:
            sim.floor = np.array([[z + 14.0]]); M = lambda n: (W[n][0][None], W[n][1][None]); sim.step(M, dt, wind); R = sim.rotations(M)[0]
            for c in range(CH):
                for k in range(SEG):
                    if save:
                        out.setdefault(f"Skirt{c:02d}_{k + 1}", []).append((R[c, k - 1] if k else W["Hips"][0]).T @ R[c, k])
        for x, q in sl:
            R = q.step(W.__getitem__, dt, wind)
            if save:
                out.setdefault(x[0], []).append(W[x[3]][0].T @ R)
    for F in warm:
        one(F, False)
    for F in frames:
        one(F, True)
    n = f"布_{name}_{base}"; old = bpy.data.actions.get(n)
    if old:
        bpy.data.actions.remove(old)
    act = bpy.data.actions.new(n); act.use_fake_user = True; T = np.arange(f0, f1 + 1)
    for b, L in out.items():
        A = H(b); q = np.array([Matrix((A.T @ r @ A).tolist()).to_quaternion() for r in L]); q[1:] *= np.cumprod(np.where((q[1:] * q[:-1]).sum(1) < 0, -1, 1))[:, None]
        for k in range(4):
            fc = act.fcurves.new(f'pose.bones["{b}"].rotation_quaternion', index=k, action_group=b); fc.keyframe_points.add(len(T)); co = np.empty(len(T) * 2); co[::2] = T; co[1::2] = q[:, k]; fc.keyframe_points.foreach_set("co", co); fc.keyframe_points.foreach_set("interpolation", [1] * len(T)); fc.update()
    t = ad.nla_tracks.new(); t.name = "布"; k = t.strips.new(n, f0, act); k.extrapolation = "HOLD"
    if act.slots:
        k.action_slot = act.slots[0]
    s.frame_set(keep); return act
