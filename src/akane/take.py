# ブラウザ版で記録した動き（.akt）を、この .blend に取りこむスクリプト（.blend の中に入っている）
#
# 使い方: 3D ビューで N キー → 「あかね」タブ → 「ブラウザの記録を読みこむ」。
# ・体・髪・指・表情・置き場所は、1 秒 30 コマのキーフレーム（アクション「記録_…」）になる。あとから自由に直せる
# ・布（スカート・上着の裾・襟・ひも・たもと）は、頂点の動きをファイル（.pc2）に書き、メッシュキャッシュで再生する
#   .pc2 は、記録と同じ場所の「名前_cloth」フォルダーに置く。.blend と一緒に動かすときは、このフォルダーも動かす
import gzip, json, os, struct
import bpy
import numpy as np

CACHE = "記録の布"
YUP = np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0.0]])                 # glTF (x, y, z) → Blender (x, -z, y)


def read(path):
    b = open(path, "rb").read(); b = gzip.decompress(b) if b[:2] == b"\x1f\x8b" else b
    if b[:4] != b"AKT1":
        raise ValueError("あかねの記録ファイルではありません")
    n = struct.unpack("<I", b[4:8])[0]; h = json.loads(b[8:8 + n]); o = 8 + n; at = lambda t, r: np.frombuffer(b, t, r[1], o + r[0])
    nb, F, E = len(h["bones"]), at("<f4", h["rows"]).reshape(h["frames"], -1).astype(float), at("<i2", h["cloths"]).reshape(h["frames"], h["extra"], 3, 4) / 32767.0 * np.array([2, 2, 2, 4.0])
    return h, F[:, 0], F[:, 1:8], F[:, 8:8 + nb * 7].reshape(-1, nb, 7), F[:, 8 + nb * 7:], E, [dict(c, pos=at("<f4", c["pos"]).reshape(-1, 3), ji=at("<u2", c["ji"]).reshape(-1, 4), jw=at("<f4", c["jw"]).reshape(-1, 4)) for c in h["cloth"]]


def even(t, X, fps, quat=()):
    """不ぞろいな時刻の記録を、1 秒 fps コマにならす。quat: 四元数の始まる列"""
    T = np.arange(int((t[-1] - t[0]) * fps + 1e-6) + 1) / fps + t[0]; i = np.clip(np.searchsorted(t, T, "right") - 1, 0, len(t) - 2); u = ((T - t[i]) / np.maximum(t[i + 1] - t[i], 1e-6)).reshape(-1, *[1] * (X.ndim - 1)); A, B = X[i], X[i + 1].copy()
    for q in quat:
        B[..., q:q + 4] *= np.where((A[..., q:q + 4] * B[..., q:q + 4]).sum(-1, keepdims=True) < 0, -1, 1)
    Y = A * (1 - u) + B * u
    for q in quat:
        Y[..., q:q + 4] /= np.linalg.norm(Y[..., q:q + 4], axis=-1, keepdims=True)
    return Y


def mats(q):
    x, y, z, w = np.moveaxis(q, -1, 0); return np.stack([np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], -1), np.stack([2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], -1), np.stack([2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], -1)], -2)


def quats(R):
    """回転行列 [コマ, 3, 3] → (w, x, y, z)。となりのコマと符号をそろえる"""
    from mathutils import Matrix
    q = np.array([Matrix(m.tolist()).to_quaternion() for m in R]); s = np.cumprod(np.where((q[1:] * q[:-1]).sum(1) < 0, -1, 1)); q[1:] *= s[:, None]; return q


def curves(act, path, X, group):
    n = len(X)
    for k in range(X.shape[1]):
        fc = act.fcurves.new(path, index=k, action_group=group) if X.shape[1] > 1 else act.fcurves.new(path, action_group=group); fc.keyframe_points.add(n); co = np.empty(n * 2); co[::2] = np.arange(n); co[1::2] = X[:, k]; fc.keyframe_points.foreach_set("co", co); fc.keyframe_points.foreach_set("interpolation", [1] * n); fc.update()


def clear(rig=None):
    """取りこんだ布と置き場所をやめて、もとの動きに戻す"""
    rig = rig or bpy.data.objects["AkaneRig"]
    for o in bpy.data.objects:
        m = o.modifiers.get(CACHE) if o.type == "MESH" else None
        if m:
            o.modifiers.remove(m); a = o.modifiers.get("Armature"); a.show_viewport = a.show_render = True
    if "take" in rig:
        del rig["take"]; rig.location = (0, 0, 0); rig.rotation_euler = (0, 0, 0)


def nearest(P, Q):
    """Q の点ごとに、いちばん近い P の番号"""
    from mathutils.kdtree import KDTree
    t = KDTree(len(P)); [t.insert(p, i) for i, p in enumerate(P)]; t.balance(); return np.array([t.find(q)[1] for q in Q])


def load(path, dress=None, scene=None):
    """記録を取りこむ。dress(id, tint) は服を替える関数"""
    rig = bpy.data.objects["AkaneRig"]; s = scene or bpy.context.scene; fps = s.render.fps / s.render.fps_base; h, t, root, pose, morph, E, cloth = read(path); name = os.path.splitext(os.path.basename(path))[0]; clear(rig)
    if dress:
        dress(h["outfit"], h.get("tint"))
    root, pose, morph, E = even(t, root, fps, [3]), even(t, pose, fps, [3]), even(t, morph, fps), even(t, E, fps); n = len(root); ad = rig.animation_data or rig.animation_data_create()
    for x in [x for x in ad.nla_tracks if x.name == "布"]:
        ad.nla_tracks.remove(x)
    for b in rig.pose.bones:
        b.rotation_mode = "QUATERNION"; b.rotation_quaternion = (1, 0, 0, 0); b.location = (0, 0, 0)
    old = bpy.data.actions.get(f"記録_{name}")
    if old:
        bpy.data.actions.remove(old)
    act = bpy.data.actions.new(f"記録_{name}"); act.use_fake_user = True; ad.action = act; rig["sit"] = 0
    # 体の骨: 「休み姿勢 → 今」の変換から、親に対する動きを求める
    R, T = YUP @ mats(pose[..., 3:]) @ YUP.T, pose[..., :3] @ YUP.T; W = {}
    for i, b in enumerate(h["bones"]):
        if b in rig.data.bones:
            W[b] = R[:, i], T[:, i]
    eye = (np.broadcast_to(np.eye(3), (n, 3, 3)), np.zeros((n, 3)))
    for b in rig.data.bones:                                          # 親 → 子の順に並んでいる
        if b.name not in W:
            W[b.name] = W[b.parent.name] if b.parent else eye; continue
        Rp, tp = W[b.parent.name] if b.parent else eye; Rb, tb = W[b.name]; L = np.array(b.matrix_local); A, h0 = L[:3, :3], L[:3, 3]; Rp_ = Rp.transpose(0, 2, 1); D = Rp_ @ Rb; d = np.einsum("nij,nj->ni", Rp_, tb - tp) + D @ h0 - h0
        curves(act, f'pose.bones["{b.name}"].rotation_quaternion', quats(A.T @ D @ A), b.name)
        if np.abs(d).max() > 2e-5:
            curves(act, f'pose.bones["{b.name}"].location', d @ A, b.name)
    for k, m in enumerate(h["morphs"]):
        if f"face_{m}" in rig:
            curves(act, f'["face_{m}"]', morph[:, k:k + 1], "表情")
    # 体の置き場所。履き物の厚みの分はリグが自分で足すので、引いておく
    from mathutils import Matrix, Euler
    eu, last = [], Euler((0, 0, 0))
    for m in YUP @ mats(root[:, 3:]) @ YUP.T:
        last = Matrix(m.tolist()).to_euler("XYZ", last); eu.append(tuple(last))
    curves(act, "location", root[:, :3] @ YUP.T - np.array([0, 0, h["lift"]]), "置き場所"); curves(act, "rotation_euler", np.array(eu), "置き場所")
    if act.slots:
        ad.action_slot = act.slots[0]
    # 布: 重みの付いた骨から頂点の位置を求めて書き出す
    out = os.path.splitext(os.path.abspath(path))[0] + "_cloth"; done = []
    for c in cloth:
        o = bpy.data.objects.get(c["name"])
        if not o:
            continue
        V = np.empty(len(o.data.vertices) * 3); o.data.vertices.foreach_get("co", V); V = V.reshape(-1, 3); ix = nearest(c["pos"] @ YUP.T, V); J, w = c["ji"][ix], c["jw"][ix]; w = w / w.sum(1, keepdims=True); X = np.zeros((n, len(V), 3)); V1 = np.c_[V @ YUP, np.ones(len(V))]
        for j in np.unique(J[w > 0]):
            b = c["joints"][j]; S = E[:, b] if isinstance(b, int) else np.concatenate([mats(pose[:, h["bones"].index(b), 3:]), pose[:, h["bones"].index(b), :3, None]], 2); wj = (w * (J == j)).sum(1); k = wj > 0; X[:, k] += np.einsum("nij,vj->nvi", S, V1[k] * wj[k, None])
        os.makedirs(out, exist_ok=True); f = os.path.join(out, c["name"] + ".pc2")
        with open(f, "wb") as g:
            g.write(struct.pack("<12siiffi", b"POINTCACHE2\0", 1, len(V), 0.0, 1.0, n)); g.write((X @ YUP.T).astype("<f4").tobytes())
        a = o.modifiers["Armature"]; a.show_viewport = a.show_render = False; m = o.modifiers.new(CACHE, "MESH_CACHE"); m.cache_format = "PC2"; m.filepath = f; m.forward_axis, m.up_axis = "POS_Y", "POS_Z"; m.frame_start = 0; o.modifiers.move(len(o.modifiers) - 1, list(o.modifiers).index(a) + 1); done.append(c["name"])
    rig["take"] = name; s.frame_start, s.frame_end = 0, n - 1; s.frame_set(0); return dict(frames=n, outfit=h["outfit"], cloth=done)
