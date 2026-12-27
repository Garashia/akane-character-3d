"""着せ替え: 素体と 12 着の服を組み立て、Blender 用の部品と、ブラウザ用の軽いファイルにする。

体は、服に深く隠れる面を消し、裾の近くの面は少し内側へ引っ込める。隠れた面は動いても出てこない。
"""
import hashlib, json, os, pickle
import numpy as np
from .core import *
from .wear import *
from . import suit, rig, cloth, limbs, outfits
from .suit import body_sdf, foot_sdf, from_foot, TOES

ROW = 77                                                         # 頭と体のつなぎ目。頭のメッシュの行（首の輪 NECK_T の 6.4 の所）
K = 1.2                                                          # 絵の明るさの余裕（1 より明るい所を残すため、K で割って保存する）
SEEN, TUCK, UNIT = 20.0, 3.2, .05                                           # 裾からこれより奥の体は消す mm、引っ込める深さ mm


def sub(m, sel, name, N=None):
    """面の一部だけのメッシュ。形状キー、ウェイト、法線も引き継ぐ"""
    F = [m.F[i] for i in sel]; u = np.unique(np.concatenate([np.array(f) for f in F])); mp = np.full(len(m.V), -1); mp[u] = np.arange(len(u))
    o = Mesh(name); o.V, o.C = m.V[u], m.C[u]; o.F = [tuple(int(mp[i]) for i in f) for f in F]; o.UV = [m.UV[i] for i in sel]; o.M = [m.M[i] for i in sel]
    o.keys = {k: d[u] for k, d in m.keys.items()}; o.W = {k: w[u] for k, w in m.W.items()}; o.N = None if N is None else N[u]; o.idx = u
    if getattr(m, "ow", None) is not None:
        o.ow = np.asarray(m.ow)[u]
    return o


def split_head(head, nc, N):
    """頭を、体とのつなぎ目で上下に分ける。下は T シャツのときに使う首"""
    lim = ROW * nc; n0 = head.tag["skin"][1]; low = [i for i, f in enumerate(head.F) if lim <= min(f) and max(f) < n0]; s = set(low)
    a, b = sub(head, [i for i in range(len(head.F)) if i not in s], "Akane_Head", N), sub(head, low, "Akane_Neck", N)
    b.keys = {}; a.tag = {"skin": (0, int((a.idx < n0).sum()))}; return a, b


# ------------------------------------------------------------------ 素体
def tint(P, part):
    """関節と指先の赤み"""
    q = np.abs(P * [1, 0, 0]) + P * [0, 1, 1]; red = np.zeros(len(P)); g = lambda c, r, k, s=(1, 1, 1): k * np.exp(-(np.linalg.norm((q - c) / s, axis=1) / r) ** 2)
    arm, leg = np.abs(part) == 1, np.abs(part) == 2; H = (q - limbs.WRIST) @ np.stack([limbs.A_, limbs.B_, limbs.C_]).T
    for k, J in limbs.JOINTS.items():
        for i, a in ((0, .55), (1, .55), (2, .4), (3, .8)):
            red = np.maximum(red, arm * g(J[i], 11, a) * (1 if i else (H[:, 2] > 0)))
    red = np.maximum(red, arm * g(limbs.ELBOW + [4, 30, 0], 28, .30)); red = np.maximum(red, g(suit.SHOULDER + [22, 0, 22], 34, .16))
    red = np.maximum(red, leg * g((70, -40, 552), 1, .34, (30, 40, 40))); t = suit.to_foot(P)
    for a, b, *_ in TOES:
        red = np.maximum(red, leg * .55 * np.exp(-(np.linalg.norm(t - np.array(b), axis=1) / 13) ** 2))
    red = np.maximum(red, leg * .40 * np.exp(-(np.linalg.norm((t - [0, 88, 44]) / [1, 1, 1.2], axis=1) / 24) ** 2))
    return lerp(np.ones(3), np.array([1.0, .80, .76]), red[:, None])


def strokes():
    """鎖骨とへその線。ペンの入り抜きをつけた細い帯"""
    out = []
    for s in (1, -1):
        out.append(([(15, 1354), (34, 1356), (60, 1361), (84, 1367)], 2.0, s))
    out += [([(0, 1046), (.6, 1038), (0, 1030)], 3.2, 1)]
    R = []
    for pts, w, s in out:
        q = spline(np.array([(x, -60.0, z) for x, z in pts], float), 26); y = suit.cast(body_sdf, np.stack([q[:, 0], 0 * q[:, 0] + 20, q[:, 2]], 1), np.tile([0, -1.0, 0], (26, 1))); n = unit(grad(body_sdf, y)); t = np.linspace(0, 1, 26)
        V, F = ribbon((y + n * .35) * [s, 1, 1], n * [s, 1, 1], w * np.sin(np.pi * np.clip(t * .9 + .05, 0, 1)) ** .7, .25, seg=3); R.append((V, F))
    return R


def toenails():
    V_, F_ = [], []
    for a, b, ra, rb in TOES:
        a, b = np.array(a, float), np.array(b, float); d = unit(b - a); up = unit(np.array([0, 0, 1.0]) - d * d[2]); s = np.cross(d, up); U, L = np.meshgrid(np.linspace(-1, 1, 7), np.linspace(0, 1, 6)); w = .66 * (1 - .28 * np.abs(L * 2 - 1) ** 3)
        q = b + d * ((L - .42) * rb * 1.25)[..., None] + s * (U * w * rb)[..., None] + up * (rb * np.sqrt(np.clip(1 - (U * w) ** 2, 0, 1)))[..., None]; q = project(lambda p: foot_sdf(p) - .55, q.reshape(-1, 3), 6); f = grid_faces(6, 7)
        if (vertex_normals(q, f) * up).sum() < 0:
            f = [x[::-1] for x in f]
        V_.append(from_foot(q)); F_.append(f)
    return V_, F_


def body(neck, top=None, nn=None, log=print):
    """素体の部品。neck: 頭のつなぎ目の輪 mm, top: そのウェイト, nn: その法線。
    戻り値: 素体の格子 b、ウェイト W、部品 {名前: Mesh}（idx は、かくれ具合を写す元の頂点）"""
    b = suit.load(neck); W = rig.body_weights(b, top); P = b.V; wt = (list(W), np.stack([W[k] for k in W], 1)); pl = outfits.plain_line(P); pl = np.where(np.abs(b.part) == 1, -99, pl)
    m = Mesh("Akane_Body"); m.add(P * MM, [f for f in b.F if min(pl[list(f)]) < 7], color=tint(P, b.part)); m.W = dict(W); m.src = np.arange(len(P)); N = vertex_normals(P, b.F)
    if nn is not None:
        N[b.idx[suit.TOP]] = nn
    m.N = N; m.ow = np.ones(len(P)); m.ow[b.idx[suit.TOP]] = .999
    from scipy.spatial import cKDTree
    T = cKDTree(P[b.used]); u = np.where(b.used)[0]
    def stick(o, V, F, col, flip=False):
        i, w = near(V, P[u], 6); k = o.add(V * MM, [f[::-1] for f in F] if flip else F, color=col); o.src = np.concatenate([o.src, u[T.query(V)[1]]]); ww = pick(wt[1][u], i, w)
        for j, n in enumerate(wt[0]):
            o.W[n] = np.concatenate([o.W.get(n, np.zeros(k)), ww[:, j]])
        o.ow = np.concatenate([o.ow, np.zeros(len(V))])
    n0 = len(P)
    for V, F in strokes():
        stick(m, V, F, np.array([.80, .60, .55]))
    m.N = np.vstack([N, vertex_normals(m.V, m.F)[n0:]])
    nail = Mesh("Akane_Nails"); nail.src = np.zeros(0, int); nail.ow = np.zeros(0); h = limbs.nails(); tv, tf = toenails()
    for s in (1, -1):
        stick(nail, h.V * [s, 1, 1], h.F, h.C[:, :3], s < 0)
        for V, F in zip(tv, tf):
            stick(nail, V * [s, 1, 1], F, np.tile(srgb("#f3b3ab"), (len(V), 1)), s < 0)
    # 無地の肌着。ビキニの内側に収まる形で、素体からは外さない
    sel = (pl > -14) & (np.abs(b.part) != 1); f = lambda q: outfits.plain_line(q); inner = Mesh("Akane_Plain"); inner.src = np.zeros(0, int); inner.ow = np.zeros(0)
    for up in (True, False):
        q = shell(b, sel & ((P[:, 2] > 1080) == up), lambda p: body_sdf(p) - .8, "top" if up else "pants", W=wt, iters=6); q = cut(q, f(q.V)); stick(inner, q.V, q.F, np.ones(3))
    log("素体", len(m.V), "爪", len(nail.V), "肌着", len(inner.V)); return b, W, {o.name: o for o in (m, nail, inner)}


SKIN = dict(thr=-.16, soft=.26, rim=.05)
BODY_MAT = {"Akane_Body": ("AK_SkinFull", dict(color=None, **SKIN), .8, "#7a3a34"), "Akane_Nails": ("AK_Nail", dict(color="#ffffff", shade="#e8b8b0", spec=.5, thr=.05, soft=.25, rim=.06), 0, None),
            "Akane_Plain": ("AK_Plain", dict(color="#d9d3dc", shade="#a99fb4", thr=.05, soft=.35, rim=0), 0, None)}


def slim(P, sk):
    """スカートの中の脚と肌着を細くする量 mm。布が脚に寄ったときの、突き抜けに対する最後の余裕"""
    if not sk:
        return np.zeros(len(P))
    z, z1 = P[:, 2], sk["z1"]; return (9.0 if z1 < 300 else 5.0) * smoothstep(z1 + 10, z1 + 130, z) * smoothstep(985, 900, z) * (np.abs(P[:, 0]) < 170)


def tuck(o, src, P, part, sk, seen=None):
    """体の頂点ごとの引っ込め量 mm。消す所は nan。src: 部品の頂点 → 素体の頂点"""
    c = o.cover if o.cover is not None else np.full(len(P), -99.0); t = np.maximum(smoothstep(0, 12, c) * TUCK + smoothstep(9, SEEN, c) * 6, slim(P, sk) * (np.abs(part) != 1)); return np.where(c > (seen or SEEN), np.nan, t)[src]


# ------------------------------------------------------------------ ブラウザ用のファイル
def tris(F):
    A = np.array([(f + f[-1:])[:4] if len(f) <= 4 else f[:4] for f in F], int); ex = [(f[0], f[k], f[k + 1]) for f in F if len(f) > 4 for k in range(2, len(f) - 1)]
    T = np.concatenate([A[:, [0, 1, 2]], A[:, [0, 2, 3]]] + ([np.array(ex, int)] if ex else [])); return T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]


class Pack:
    """頭に JSON、後ろに数値の列を並べた 1 つのファイル。位置は 16 bit に丸める（誤差 0.02 mm 以下）"""

    def __init__(self, **head):
        self.h, self.b, self.n = dict(head, meshes=[], joints=[]), [], 0

    def put(self, a):
        a = np.ascontiguousarray(a); o = self.n; r = a.tobytes(); r += b"\0" * (-len(r) % 4); self.b.append(r); self.n += len(r); return [o, a.size]

    def mesh(self, m, uv=True, **k):
        V, n = np.asarray(m.V, float), len(m.V); N = m.N if m.N is not None else vertex_normals(V, m.F); T = None
        if uv:                                                    # 絵の切れ目で頂点を分ける
            c = np.array([i for f in m.F for i in f]); t = np.array([p for f in m.UV for p in f], float) * [1, -1] + [0, 1]; q = np.round(np.clip(t, 0, 1) * 65535).astype(np.int64); key = c * (1 << 32) + (q[:, 0] << 16) + q[:, 1]
            _, first, inv = np.unique(key, return_index=True, return_inverse=True); src = c[first]; T = q[first]; F, j = [], 0
            for f in m.F:
                F.append(tuple(inv[j:j + len(f)])); j += len(f)
        else:
            src = np.arange(n); F = m.F
        I = tris(F); V, N = V[src][:, [0, 2, 1]] * [1, 1, -1], N[src][:, [0, 2, 1]] * [1, 1, -1]; lo, hi = V.min(0), V.max(0); s = np.maximum(hi - lo, 1e-6)
        names = [w for w in m.W if m.W[w].max() > .003]; W = np.stack([m.W[w][src] for w in names], 1); o = np.argsort(-W, 1)[:, :4]; o = np.pad(o, ((0, 0), (0, 4 - o.shape[1]))); w = np.take_along_axis(W, o, 1); w[:, W.shape[1]:] = 0; w = w / np.maximum(w.sum(1, keepdims=True), 1e-9)
        wi = np.floor(w * 255 + .5).astype(int); wi[:, 0] += 255 - wi.sum(1); J = self.h["joints"]
        for q in names:
            if q not in J:
                J.append(q)
        ji = np.array([J.index(q) for q in names])[o]; ow = getattr(m, "ow", None); ow = np.ones(n) if ow is None else np.asarray(ow, float); C = np.concatenate([np.clip(m.C[src][:, :3], 0, 1.27) / 1.27 * 255, ow[src][:, None] * 255], 1)
        assert len(J) < 256 and wi.min() >= 0
        d = dict(name=m.name, n=len(src), box=[lo.round(6).tolist(), hi.round(6).tolist()], pos=self.put(np.round((V - lo) / s * 65535).astype("<u2")), nrm=self.put(np.round(np.pad(N, ((0, 0), (0, 1))) * 127).astype("i1")),
                 col=self.put(np.round(C).astype("u1")), ji=self.put(ji.astype("u1")), jw=self.put(wi.astype("u1")), idx=self.put(I.astype("<u2" if len(src) < 65536 else "<u4")), **k)
        if T is not None:
            d["uv"] = self.put(T.astype("<u2"))
        self.h["meshes"].append(d); return src

    def save(self, p):
        j = json.dumps(self.h, ensure_ascii=False, separators=(",", ":")).encode(); j += b" " * (-(len(j) + 8) % 4); os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, "wb").write(b"AKW1" + len(j).to_bytes(4, "little") + j + b"".join(self.b)); return os.path.getsize(p)


def mat_info(mt):
    """Blender の材質と同じ数値の決め方"""
    d = dict(color="#ffffff", shade="#b08090", thr=.05, soft=.25, rim=.06, spec=0.0, nstr=1.0, double=False); d.update({k: v for k, v in mt.items() if k in d}); d["shade"] = [round(float(x), 4) for x in np.clip(to_lin(srgb(d["shade"])) / np.maximum(to_lin(srgb(d["color"])), 1e-3), 0, 1)]; return d


def key():
    h = hashlib.sha256()
    for f in ("core", "sdf", "paint", "body", "lower", "limbs", "suit", "rig", "wear", "cloth", "outfits", "wardrobe"):
        h.update(open(path("src", "akane", f + ".py"), "rb").read())
    return h.hexdigest()[:12]


def pack_body(parts, out):
    from .params import P as FP
    p = Pack(id="body"); R = {}
    for n, m in parts.items():
        mn, mt, lw, lc = BODY_MAT[n]; mt = dict(mt)
        if mt["color"] is None:
            mt.update(color=FP.skin, shade=FP.skin_shade)
        p.mesh(m, uv=False, mat=dict(mat_info(mt), name=mn), line=dict(w=lw * MM, color=lc) if lw else None)
    return p.save(out)


def build(name, b, W, parts, out):
    """1 着を組み立てて保存する。戻り値は Blender で使う部品"""
    from PIL import Image
    cx = outfits.Ctx(b, W); o = getattr(outfits, name)(cx); info = dict(o.info); sk = next((g.info for g, _ in o.parts if getattr(g, "info", None)), None); T = {}
    p = Pack(id=o.id, label=o.label, lift=round(o.lift, 2), base=info.get("base", []), stride=info.get("stride", 1.0), kneel=int(info.get("kneel", False)), tints=o.tints, skirt=sk, k=K); R = []; os.makedirs(out, exist_ok=True)
    for g, fn in o.parts:
        if g.name == "Inner":
            V = np.vstack(g.V); s = slim(V, sk); g.V = [V - vertex_normals(V, g.F) * s[:, None]]
        m = g.mesh(cx.bones); c, nm = g.paint(fn); tex = c.web(); tex[..., 3] = .5 + .5 * tex[..., 3]; tex[..., :3] = np.clip((c.L * (1 - c.a[..., None]) + c.C * c.a[..., None]) / K, 0, 1); plain = fn is None and max(g.sw or {0: 0}) == 0
        lum = np.ptp(nm.reshape(-1, 3), axis=0).max() > .02
        for t, a, q in ((f"{o.id}_{g.name}", tex, 90),) + (((f"{o.id}_{g.name}_n", nm, 92),) if lum else ()):
            im = Image.fromarray((np.clip(np.asarray(a)[::-1], 0, 1) * 255 + .5).astype(np.uint8)); im.save(os.path.join(out, t + ".webp"), quality=q, method=5, exact=True); T[t] = im
        mt = dict(g.mat); lw, lc = mt.get("lw", .9), mt.get("line", "#3a2f42")
        p.mesh(m, tex=f"{o.id}_{g.name}", ntex=f"{o.id}_{g.name}_n" if lum else None, mat=dict(mat_info(mt), name="AK_" + g.name), line=dict(w=round(lw * MM, 6), color=lc), g=g.name)
        m.garment = None; R.append(dict(name=g.name, mesh=m, mat=mt, lw=lw, line=lc, nrm=lum))
    hide = {}
    for n, m in parts.items():
        t = tuck(o, m.src, b.V, b.part, sk, 14 if n == "Akane_Plain" else None); hide[n] = np.where(np.isnan(t), 255, np.round(np.nan_to_num(t) / UNIT)).astype("u1"); p.h.setdefault("tuck", {})[n] = p.put(hide[n])
    p.h["unit"] = UNIT; size = p.save(os.path.join(out, o.id + ".bin"))
    return dict(id=o.id, label=o.label, lift=o.lift, kneel=bool(info.get("kneel")), info=info, tints=o.tints, skirt=sk, parts=R, hide=hide, tex=T, size=size, cover=o.cover)


def neck_data():
    """頭のつなぎ目の輪の位置・ウェイト・法線"""
    from . import face_parts as fp
    from .head import Face
    h = hashlib.sha256()
    for f in ("core", "sdf", "head", "face_parts", "params", "rig"):
        h.update(open(path("src", "akane", f + ".py"), "rb").read())
    p = path(".cache", f"neck_{h.hexdigest()[:12]}.pkl")
    if os.path.exists(p):
        return pickle.load(open(p, "rb"))
    face = Face(); m = fp.build(face)["Akane_Head"]; W = rig.head_weights(m, face.nhd, face.nc); N = vertex_normals(m.V, m.F); r = slice(ROW * face.nc, (ROW + 1) * face.nc)
    d = dict(neck=m.V[r] / MM, top={k: w[r] for k, w in W.items()}, nn=N[r], nc=face.nc); os.makedirs(path(".cache"), exist_ok=True); pickle.dump(d, open(p, "wb")); return d


def body_cached():
    d = neck_data(); p = path(".cache", f"body_{key()}.pkl")
    if os.path.exists(p):
        return pickle.load(open(p, "rb"))
    r = body(d["neck"], d["top"], d["nn"]); q = p + f".{os.getpid()}"; pickle.dump(r, open(q, "wb")); os.replace(q, p); return r


NAMES = [f.__name__ for f in outfits.ALL]


def worker(name, out):
    import time
    t = time.time(); b, W, P = body_cached(); r = build(name, b, W, P, out); r["key"] = key(); pickle.dump(r, open(path(".cache", f"wear_{name}.pkl"), "wb"))
    print(name, r["label"], round(time.time() - t, 1), "秒", round(r["size"] / 1e6, 2), "MB", {q["name"]: len(q["mesh"].V) for q in r["parts"]}, flush=True)


def load(name):
    return pickle.load(open(path(".cache", f"wear_{name}.pkl"), "rb"))
