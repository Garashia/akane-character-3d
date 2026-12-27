"""動きだけを作り直して、公開用の GLB に差し替える（数秒）。

src/akane/anim.py の数値を直したら、フルビルド（約 15 分）を待たずにブラウザで確かめられる。
    python tools/clips.py && (cd web && node build.mjs)
    python tools/clips.py Kick Palm      # この 2 つだけ
Blender のファイル (.blend) と各検査は変わらないので、仕上げには src/build.py を通すこと。
"""
import json, os, struct, sys
from multiprocessing import Pool
import numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
sys.path.insert(0, os.path.join(ROOT, "src"))
from akane import anim, rig                                                        # noqa: E402
from akane.core import MM                                                          # noqa: E402

GLB, INFO = (os.path.join(ROOT, "web", "public", "model", f) for f in ("akane.glb", "akane.json"))
SIZE = {5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4}
YUP = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0.0]])                                # Blender (x, y, z) → glTF (x, z, -y)


def mat(q):
    x, y, z, w = q
    return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])


def quat(R):
    """(n, 3, 3) → (n, 4) xyzw。となりのコマと符号をそろえる"""
    K = np.zeros((len(R), 4, 4)); a = R
    K[:, 0, 0], K[:, 1, 1], K[:, 2, 2], K[:, 3, 3] = a[:, 0, 0] - a[:, 1, 1] - a[:, 2, 2], a[:, 1, 1] - a[:, 0, 0] - a[:, 2, 2], a[:, 2, 2] - a[:, 0, 0] - a[:, 1, 1], a[:, 0, 0] + a[:, 1, 1] + a[:, 2, 2]
    for i, j, v in ((0, 1, a[:, 1, 0] + a[:, 0, 1]), (0, 2, a[:, 2, 0] + a[:, 0, 2]), (1, 2, a[:, 2, 1] + a[:, 1, 2]), (0, 3, a[:, 2, 1] - a[:, 1, 2]), (1, 3, a[:, 0, 2] - a[:, 2, 0]), (2, 3, a[:, 1, 0] - a[:, 0, 1])):
        K[:, i, j] = K[:, j, i] = v
    q = np.linalg.eigh(K)[1][:, :, -1]
    for i in range(1, len(q)):
        if q[i] @ q[i - 1] < 0:
            q[i] *= -1
    return q


def sample(c):
    """クリップ c の [時刻], [コマごとの姿勢]"""
    _, sec, loop, _ = anim.CLIPS[c]; n = int(round(sec * anim.FPS)) * anim.RATE.get(c, 1); u = np.arange(n + 1) / n; BN = rig.bones(); P = [anim.pose(c, t, BN) for t in u]
    return c, u * sec, {b[0]: np.array([p.R.get(b[0], np.eye(3)) for p in P]) for b in BN}, np.array([p.T for p in P])


def main(only=()):
    raw = open(GLB, "rb").read(); n = struct.unpack("<I", raw[12:16])[0]; J = json.loads(raw[20:20 + n]); B = raw[28 + n:]
    keep = lambda i: J["accessors"][i]
    stay = [a for a in J.get("animations", []) if only and a["name"] not in only and a["name"] in anim.CLIPS]
    refs = lambda A: {i for a in A for s in a["samplers"] for i in (s["input"], s["output"])}
    used = refs(J.get("animations", [])) - refs(stay)
    old = [i for i in range(len(J["accessors"])) if i not in used]; new_a, new_v, blob = [], [], bytearray(); index, views = {}, {}
    def move(v):                                                                    # 動き以外のデータを詰め直す
        if v not in views:
            w = dict(J["bufferViews"][v]); o = w.get("byteOffset", 0); blob.extend(b"\0" * (-len(blob) % 4)); w["byteOffset"] = len(blob); blob.extend(B[o:o + w["byteLength"]]); views[v] = len(new_v); new_v.append(w)
        return views[v]

    for i in old:
        a = dict(keep(i))
        if "bufferView" in a:
            a["bufferView"] = move(a["bufferView"])
        if "sparse" in a:
            a["sparse"] = dict(a["sparse"], **{k: dict(a["sparse"][k], bufferView=move(a["sparse"][k]["bufferView"])) for k in ("indices", "values")})
        index[i] = len(new_a); new_a.append(a)
    for m in J["meshes"]:
        for p in m["primitives"]:
            p["attributes"] = {k: index[i] for k, i in p["attributes"].items()}; p["indices"] = index[p["indices"]]
            for t in p.get("targets", []):
                t.update({k: index[i] for k, i in t.items()})
    for s in J.get("skins", []):
        s["inverseBindMatrices"] = index[s["inverseBindMatrices"]]

    def put(x, comp, typ, norm=False, mm=False):
        x = np.asarray(x); d = (np.round(x * 32767).astype("<i2") if comp == 5122 else x.astype("<f4")); blob.extend(b"\0" * (-len(blob) % 4)); b = d.tobytes()
        new_v.append(dict(buffer=0, byteOffset=len(blob), byteLength=len(b))); blob.extend(b)
        a = dict(bufferView=len(new_v) - 1, componentType=comp, count=len(d), type=typ)
        if norm:
            a["normalized"] = True
        if mm:
            a["min"], a["max"] = [float(d.min())], [float(d.max())]
        new_a.append(a); return len(new_a) - 1

    N = J["nodes"]; at = {x.get("name"): i for i, x in enumerate(N)}; par = {c: i for i, x in enumerate(N) for c in x.get("children", [])}
    def world(i):
        r = mat(N[i].get("rotation", [0, 0, 0, 1])); return world(par[i]) @ r if i in par else r
    names = [b[0] for b in rig.bones() if b[0] in at]; W = {b: world(at[b]) for b in names}; WP = {b: world(par[at[b]]) for b in names}
    times, out = {}, [dict(a, samplers=[dict(s, input=index[s["input"]], output=index[s["output"]]) for s in a["samplers"]]) for a in stay]; one = put([0.0], 5126, "SCALAR", mm=True)
    with Pool(min(4, os.cpu_count() or 1)) as pool:
        rows = pool.map(sample, [c for c in anim.CLIPS if c not in {a["name"] for a in stay}], chunksize=1)
    for c, T, RR, TT in rows:
        key = (len(T), round(float(T[-1]), 6)); S, C = [], []
        if key not in times:
            times[key] = put(T, 5126, "SCALAR", mm=True)
        def add(node, path, o, const):
            S.append(dict(input=one if const else times[key], output=o, interpolation="LINEAR")); C.append(dict(sampler=len(S) - 1, target=dict(node=node, path=path)))
        for b in names:
            q = quat(WP[b].T @ (YUP @ RR[b] @ YUP.T) @ W[b]); const = np.abs(q - q[0]).max() < 1e-5
            add(at[b], "rotation", put(q[:1] if const else q, 5122, "VEC4", norm=True), const)
        h = at["Hips"]; base = np.array(N[h].get("translation", [0, 0, 0])); add(h, "translation", put(base + TT @ (WP["Hips"].T @ YUP).T * MM, 5126, "VEC3"), False)
        out.append(dict(name=c, samplers=S, channels=C))
    out.sort(key=lambda a: list(anim.CLIPS).index(a["name"]))
    J["animations"] = out; J["accessors"] = new_a; J["bufferViews"] = new_v; blob += b"\0" * (-len(blob) % 4); J["buffers"] = [dict(byteLength=len(blob))]
    js = json.dumps(J, ensure_ascii=False, separators=(",", ":")).encode(); js += b" " * (-len(js) % 4)
    open(GLB, "wb").write(struct.pack("<III", 0x46546C67, 2, 28 + len(js) + len(blob)) + struct.pack("<II", len(js), 0x4E4F534A) + js + struct.pack("<II", len(blob), 0x004E4942) + bytes(blob))
    info = json.load(open(INFO)); info["clips"] = anim.table(); info["hand"] = anim.hand_table(); json.dump(info, open(INFO, "w"), ensure_ascii=False, separators=(",", ":"))
    print("GLB", round(os.path.getsize(GLB) / 1e6, 2), "MB  動き", len(out))


if __name__ == "__main__":
    main(sys.argv[1:])
