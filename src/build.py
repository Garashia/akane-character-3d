"""工程 1〜6 を通して再生成する。

    python src/build.py                 全部（生成 → 保存 → 書き出し → 画像 → 検査）
    python src/build.py --fast          テクスチャを描き直さず、今あるものを使う
    python src/build.py --only render   画像だけ（model/ と versions/ の .blend を読む）
    python src/build.py --only check    検査だけ

必要なもの: Python 3.11, bpy, numpy, scipy, scikit-image, pillow, opencv-python-headless
"""
import argparse, json, os, subprocess, sys, time, warnings
warnings.filterwarnings("ignore")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import bpy
from akane import blend as B, scene, rig, anim, armature, wardrobe, face_parts as fp
from akane.core import MM, path, vertex_normals
from akane.params import P as FP, SCHEMA

VERSION = "3.5.0"
SHAPE = ("2.0", "2.0", "2.0", "2.1")                                                     # 各工程の形を最後に変えた版
STAGES = ("01_head", "02_face", "03_hair", "04_body")
ANG = (0, 45, 90, 135, 180, 225, 270, 315)
T = path("textures")
W = lambda *a: path(*a)


def save(p, pack=False):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    if pack:
        bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=p, compress=True, copy=True)
    print("保存", os.path.relpath(p, path()), round(os.path.getsize(p) / 1e6, 2), "MB", flush=True)


def generate(paint=True):
    """工程ごとに組み立て、段階ごとの .blend を versions/ に残す"""
    t0 = time.time()
    B.reset()
    s = bpy.context.scene
    s.unit_settings.system = "METRIC"; s.render.fps = anim.FPS
    root = B.collection("Akane")
    head_c, hair_c, wear_c = B.collection("Head", root), B.collection("Hair", root), B.collection("Outfit", root)
    face, parts, obs = scene.head_objects(head_c, T, paint=paint)
    # 目の部品も Head の下へまとめる
    eyes = bpy.data.collections["Eyes"]
    for p in [s.collection, *bpy.data.collections]:
        if eyes.name in p.children and p is not head_c:
            p.children.unlink(eyes)
    if eyes.name not in head_c.children:
        head_c.children.link(eyes)
    # 工程 1: 髪も目もない素体の頭（テクスチャなし）
    skin = bpy.data.materials["AK_Skin"]
    clay = B.material("AK_Clay", color="#f1d9cf", shade="#cf9d92", thr=-.05, soft=.4)
    hide = [o for n, o in obs.items() if n not in ("Akane_Head", "Akane_Ears")]
    for o in hide:
        o.hide_render = o.hide_viewport = True
    obs["Akane_Head"].data.materials[0] = clay
    save(W("versions", f"v{SHAPE[0]}_{STAGES[0]}.blend"))
    # 工程 2: 目・鼻・口・輪郭
    obs["Akane_Head"].data.materials[0] = skin
    bpy.data.materials.remove(clay); B.MATS.pop("AK_Clay", None)
    for o in hide:
        o.hide_render = o.hide_viewport = False
    save(W("versions", f"v{SHAPE[1]}_{STAGES[1]}.blend"))
    # 工程 3: 髪
    hm, ho = scene.hair_objects(face, hair_c, T, paint=paint)
    parts.update({m.name: m for m in hm}); obs.update(ho)
    save(W("versions", f"v{SHAPE[2]}_{STAGES[2]}.blend"))
    # 工程 4: 体と服
    P, O = scene.body_objects(wear_c, T, paint=paint)
    parts.update(P); obs.update(O)
    acc = B.collection("Accessories", root)
    wear_c.objects.unlink(O["Akane_Earrings"]); acc.objects.link(O["Akane_Earrings"])
    save(W("versions", f"v{SHAPE[3]}_{STAGES[3]}.blend"))
    # 工程 5: 骨格・ウェイト・表情・動き
    bones = rig.bones(rig.hair_chains(hm[1]))
    rig.all_weights(face, parts)
    # 頭を、着せ替えの体とのつなぎ目で上下に分ける。下（首）は T シャツのときだけ使う
    face.whole = parts["Akane_Head"]; old = obs["Akane_Head"]; ms = list(old.data.materials); line = ms[3] if len(ms) > 3 else None; th = old.get("outline")
    for m in wardrobe.split_head(face.whole, face.nc, vertex_normals(face.whole.V, face.whole.F)):
        parts[m.name] = m; obs[m.name] = B.to_object(m, ms[:3], head_c, outline=th, line=line)
    for n, o in obs.items():
        for b, w in parts[n].W.items():
            vg = o.vertex_groups.new(name=b)
            for i in np.where(w > .004)[0]:
                vg.add([int(i)], float(w[i]), "REPLACE")
        a = o.data.attributes.new("_ow", "FLOAT", "POINT")                       # 輪郭線の太さの倍率（Web 用）
        ow = getattr(parts[n], "ow", None)
        a.data.foreach_set("value", np.ones(len(parts[n].V)) if ow is None else np.asarray(ow, float))
    rc = B.collection("Rig", root)
    arm = armature.make(bones, parts, obs, rc)
    armature.controls(arm, obs)
    armature.actions(arm, bones)
    print("生成", round(time.time() - t0, 1), "秒", flush=True)
    return face, parts, obs, bones, arm


def export(face, parts, obs, bones, arm):
    """GLB と、Web 版が使う材質・骨・動きの JSON"""
    out = W("web", "public", "model")
    os.makedirs(out, exist_ok=True)
    glb = os.path.join(out, "akane.glb")
    # 輪郭線の材質は Web 側で作るので外しておく
    lines = {}
    for n, o in obs.items():
        ms = o.data.materials
        if o.get("outline"):
            lm = ms[len(ms) - 1]; lines[n] = dict(w=round(o["outline"], 6), mat=lm.name, color=[round(float(x), 4) for x in lm.diffuse_color[:3]])
            ms.pop(index=len(ms) - 1)
    for m in bpy.data.materials:                                                   # 書き出し用に標準材質へ差し替え
        if m.name in B.MATS:
            tex = m.node_tree.nodes.get("BaseTex"); nrm = m.node_tree.nodes.get("NormalTex"); lif = m.node_tree.nodes.get("LiftTex")
            B.MATS[m.name]["map"] = os.path.basename(tex.image["src"]) if tex else None
            B.MATS[m.name]["normalMap"] = os.path.basename(nrm.image["src"]) if nrm else None
            if lif:
                B.MATS[m.name]["liftMap"] = os.path.basename(lif.image["src"])
            N, L = m.node_tree.nodes, m.node_tree.links
            N.clear()
            p = N.new("ShaderNodeBsdfPrincipled"); o = N.new("ShaderNodeOutputMaterial"); L.new(p.outputs[0], o.inputs[0])
            p.inputs["Base Color"].default_value = m.diffuse_color
    arm.animation_data.action = None
    bpy.ops.object.select_all(action="DESELECT")
    for o in [arm, *obs.values()]:
        o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=glb, export_format="GLB", use_selection=True, export_apply=False, export_yup=True, export_attributes=True,
                              export_vertex_color="ACTIVE", export_all_vertex_colors=False, export_morph=True, export_morph_normal=False, export_skins=True,
                              export_influence_nb=4, export_animations=True, export_animation_mode="ACTIONS", export_force_sampling=False,
                              export_optimize_animation_size=True, export_extras=False, export_materials="EXPORT", export_image_format="NONE")
    info = dict(version=VERSION, height=1.68, materials=B.MATS, outlines=lines,
                clips=anim.table(), hand=anim.hand_table(),
                bones=[dict(n=n, h=[round(float(x) * MM, 5) for x in h], t=[round(float(x) * MM, 5) for x in t], p=p) for n, h, t, p in bones],
                expressions=sorted({k for m in parts.values() for k in m.keys}),
                head=head_table(face), eye=eye_table())
    json.dump(info, open(os.path.join(out, "akane.json"), "w"), ensure_ascii=False, separators=(",", ":"))
    textures(os.path.join(out, "tex"))
    import struct
    raw = open(glb, "rb").read(); head = json.loads(raw[20:20 + struct.unpack("<I", raw[12:16])[0]])
    lost = set(anim.CLIPS) - {x["name"] for x in head.get("animations", [])}
    if lost:
        raise SystemExit(f"GLB に入っていない動き: {sorted(lost)}")
    print("GLB", round(os.path.getsize(glb) / 1e6, 2), "MB  動き", len(head["animations"]), flush=True)
    subprocess.run([sys.executable, path("tools", "clips.py")], check=True)                       # 速い動きは細かいコマで書き直す


def eye_table():
    """黒目をブラウザで動かすための、虹彩の中心と眼球の面の式 (m)。head.eye_ball と同じ形"""
    from akane.head import eye_ball
    from akane.core import spline
    k = lambda *a: [round(float(x), 6) for x in a]
    lo = spline(fp.EYE_LO, 400); lo = np.polyfit((lo[:, 0] - 38) / 20, lo[:, 1] * MM, 7)[::-1]          # 下まぶたの縁
    return dict(c=k(fp.IRIS["x"] * MM, fp.IRIS["z"] * MM), front=k(-eye_ball(fp.IRIS["x"], fp.IRIS["z"]) * MM)[0],
                ball=k((37 + FP.eye_x) * MM, (1544 + FP.eye_z) * MM, -FP.ball_y * MM, np.tan(np.radians(FP.ball_yaw))), ball2=k(31 * MM, 27 * MM, FP.ball_round * MM), lo=k(*lo))


def head_table(face):
    """髪が顔に埋まらないように、ブラウザが使う「頭の中心から表面までの距離」の表（0.005 mm 単位）"""
    import base64
    a = fp.head_radius(face); return dict(c=[0, round(fp.HC[2] * MM, 4), round(-fp.HC[1] * MM, 4)], n=[a.shape[1], a.shape[0]], r=base64.b64encode(np.round(a * 200).astype("<u2").tobytes()).decode())


def textures(out):
    """Web 用に縮小・変換する"""
    from PIL import Image
    os.makedirs(out, exist_ok=True)
    for f in sorted(os.listdir(T)):
        im = Image.open(os.path.join(T, f)); k = 1024 if f.startswith(("face", "shirt", "jeans")) else 512
        if max(im.size) > k:
            im = im.resize([max(1, round(x * k / max(im.size))) for x in im.size], Image.LANCZOS)
        im.save(os.path.join(out, f[:-4] + ".webp"), quality=90 if "_n" not in f else 94, method=6, exact=True)


# ------------------------------------------------------------------ 画像
def pose_all(arm, name=None, t=0.0, bones=None):
    armature.rest(arm)
    if name:
        armature.apply(arm, anim.pose(name, t, bones))


SHOTS = {
    "head": ("01_head", (460, 460), [(a, dict(azimuth=a, target=(0, .01, 1.555), scale=.32)) for a in ANG], 4),
    "face": ("02_face", (460, 460), [(a, dict(azimuth=a, target=(0, .01, 1.555), scale=.32)) for a in ANG], 4),
    "hair": ("03_hair", (460, 460), [(a, dict(azimuth=a, target=(0, .02, 1.55), scale=.36)) for a in ANG], 4),
    "body": ("04_body", (400, 860), [(a, dict(azimuth=a, target=(0, 0, .85), scale=1.76)) for a in ANG], 8),
}
POSES = [("Idle", 0, 20), ("Walk", .0, 90), ("Walk", .25, 90), ("Run", .0, 90), ("Run", .2, 60), ("Jump", .35, 60), ("Jump", 1, 45), ("Land", .28, 45),
         ("Wave", .5, 0), ("Cheer", .6, 0), ("Bow", .5, 45), ("Think", .5, 20), ("Stretch", .5, 0), ("Sit", 0, 45), ("Seiza", 0, 45), ("Dance", .6, 30),
         ("Dash", .12, 90), ("TurnL", .4, 45), ("Leap", 1, 60), ("OneTwo", .5, 60), ("SpinKick", .5, 60), ("Dodge", .5, 90), ("Chair", 0, 45), ("ChairLean", 0, 60)]
WEAR = [(0, k, "Idle", 0, 18) for k in range(1, 13)] + [(1, 5, "Walk", 3, 60), (1, 5, "Seiza", 0, 45), (1, 6, "Run", 6, 60), (1, 10, "Walk", 4, 50), (1, 10, "Seiza", 0, 35), (1, 11, "Dance", 30, 20), (1, 11, "Jump", 14, 60), (1, 2, "Run", 14, 70), (1, 7, "Walk", 14, 110), (1, 9, "Think", 50, 20), (1, 3, "Run", 6, 70), (1, 12, "Stretch", 50, 20)]
FACES = ["", "Blink", "Wink_L+Smile", "Joy+Grin", "Joy+Laugh", "Smile", "Wide+O", "EyeAngry+BrowAngry+I", "EyeSad+BrowSad+Frown", "HalfLid+Pout", "A", "I", "U", "E", "O", "Close"]


def render(job):
    tmp = path("renders", "_tmp"); os.makedirs(tmp, exist_ok=True)
    if job in SHOTS:
        st, res, views, cols = SHOTS[job]
        bpy.ops.wm.open_mainfile(filepath=W("versions", f"v{SHAPE[STAGES.index(st)]}_{st}.blend"))
        fs = []
        B.setup_render(res, 8, bg="#ffffff")
        for a, kw in views:
            f = os.path.join(tmp, f"{job}_{a:03d}.png"); B.shot(f, **kw); fs.append(f)
        B.sheet(fs, path("renders", f"stage_{st}.png"), cols, labels=[f"{a}" for a, _ in views])
        return
    bpy.ops.wm.open_mainfile(filepath=path("model", "Akane.blend"))
    arm = bpy.data.objects["AkaneRig"]
    bones = [(b.name, np.array(b.head_local) / MM, np.array(b.tail_local) / MM, b.parent.name if b.parent else None) for b in arm.data.bones]
    if job == "poses":
        B.setup_render((400, 520), 6, bg="#ffffff"); fs = []
        for k, (n, t, a) in enumerate(POSES):
            pose_all(arm, n, t, bones); bpy.context.view_layer.update()
            f = os.path.join(tmp, f"pose_{k:02d}.png"); B.shot(f, azimuth=a, target=(0, 0, .93), scale=2.1); fs.append(f)
        B.sheet(fs, path("renders", "stage_06_poses.png"), 8, labels=[f"{n} {t}" for n, t, _ in POSES])
    if job == "expressions":
        B.setup_render((360, 360), 6, bg="#ffffff"); fs = []
        pose_all(arm)
        keys = [k for k in arm.keys() if k.startswith("face_")]
        for k, e in enumerate(FACES):
            for q in keys:
                arm[q] = 1.0 if q[5:] in e.split("+") else 0.0
            arm.update_tag(); bpy.context.view_layer.update()
            f = os.path.join(tmp, f"expr_{k:02d}.png"); B.shot(f, azimuth=8, target=(0, 0, 1.535), scale=.23); fs.append(f)
        B.sheet(fs, path("renders", "stage_05_expressions.png"), 5, labels=[e or "Basis" for e in FACES])
    if job == "wear":                                                                    # できあがった .blend の中のスクリプトで着替えて撮る
        ns = {"__name__": "panel"}; exec(bpy.data.texts["着せ替え.py"].as_string(), ns); L = ns["wear_list"](); B.setup_render((330, 560), 6, bg="#ffffff"); fs, lab = [], []
        for t, k, c, f, a in WEAR:
            ns["dress"](k); ns["play"](c); bpy.context.scene.frame_set(f); bpy.context.view_layer.update(); p = os.path.join(tmp, f"wear_{len(fs):02d}.png"); B.shot(p, azimuth=a, target=(0, 0, .86), scale=2.0); fs.append(p); lab.append(f"{L[k]['id']} {c}")
        B.sheet(fs[:12], path("renders", "stage_07_wear.png"), 6, labels=lab[:12]); B.sheet(fs[12:], path("renders", "stage_07_wear_motion.png"), 6, labels=lab[12:])
    if job == "iou":
        B.setup_render((560, 960), 1, bg=None); pose_all(arm)
        for a in ANG:
            B.shot(os.path.join(tmp, f"sil_{a:03d}.png"), azimuth=a, target=(0, 0, .84), scale=1.8)
    if job == "hero":
        B.setup_render((900, 1200), 16, bg="#ffffff")
        pose_all(arm, "Idle", .1, bones); bpy.context.view_layer.update()
        B.shot(path("renders", "hero_full.png"), azimuth=18, target=(0, 0, .86), scale=1.82)
        B.shot(path("renders", "hero_face.png"), azimuth=14, target=(0, 0, 1.52), scale=.46)


# ------------------------------------------------------------------ 検査
def silhouettes():
    """設定画の輪郭（measurements.json の数値だけを使う）との一致率"""
    from PIL import Image
    M = json.load(open(path("analysis", "measurements.json")))
    k = M["m_per_px_turn"]; px = 1.8 / 960
    out = {}
    for a in ANG:
        d = M["turnaround"][str(a)]
        r = np.asarray(Image.open(path("renders", "_tmp", f"sil_{a:03d}.png")))[:, :, 3] > 100
        ys = np.arange(960); z = .84 + (480 - ys - .5) * px
        rows = {int(y): v for y, v in d["runs"].items()}
        xs = np.arange(560)
        # 足裏を z=0 に、左右は最も重なる位置に合わせる
        g = np.zeros_like(r)
        cx = np.mean([(v[0][0] + v[-1][1]) / 2 for y, v in rows.items() if v])
        for y, zz in zip(ys, z):
            q = rows.get(int(round(d["sole"] - zz / k)))
            if q:
                for x0, x1 in q:
                    i0, i1 = ((x0 - cx) * k / px + 280, (x1 + 1 - cx) * k / px + 280)
                    g[y, max(int(round(i0)), 0):int(round(i1))] = True
        best = max((float((np.roll(g, s, 1) & r).sum() / (np.roll(g, s, 1) | r).sum()), s) for s in range(-40, 41))
        out[str(a)] = round(best[0], 4)
    out["mean"] = round(float(np.mean([v for v in out.values()])), 4)
    return out


def check(face, parts, bones):
    import checks
    return dict(static=checks.static(face, dict(parts, Akane_Head=face.whole)), motion=checks.run(anim.pose, parts, bones, list(anim.CLIPS), per=6), posture=checks.posture(anim.pose, bones, anim.CLIPS))


SLIP = dict(Walk=10, Run=60)                                                         # 足滑りの上限 mm/s


def report(chk, iou=True):
    p = path("analysis", "quality.json")
    old = json.load(open(p)) if os.path.exists(p) else None
    chk = dict(chk) if chk else None; old = old or {}
    pos = chk.pop("posture") if chk else old.get("posture"); msg = []
    new = dict(version=VERSION, iou=silhouettes() if iou else old.get("iou"), penetration=chk or old.get("penetration"), posture=pos)
    if pos:
        msg += [f"退行: {c} の {k} が可動域の外 {v[0]}°（限界 {v[1]}°）" for c, o in pos["over"].items() for k, v in o.items()]
        msg += [f"退行: {c} の足滑り 毎秒 {g['slip']} mm" for c, g in pos["gait"].items() if g["slip"] > SLIP[c]]
    if new["penetration"]:
        st = new["penetration"]["static"]; msg += [f"退行: 頬からあごの輪郭が {a}° で {v} mm へこむ" for a, v in st.get("輪郭のへこみ", {}).items() if v > .3]
        if st.get("口角の面の裏返り", {}).get("max", 0) > 0: msg.append(f"退行: 口角の面が {st['口角の面の裏返り']['max']} 枚裏返る")
        msg += [f"退行: {c} の {k} が {v[0]} mm 重なる" for k in ("腕→シャツ", "腕→ジーンズ") for c, v in new["penetration"]["motion"][k].items() if v[0] > 5]
    if old.get("iou"):
        for a, v in new["iou"].items():
            if v < old["iou"].get(a, 0) - .006:
                msg.append(f"退行: 輪郭 {a}° {old['iou'][a]} → {v}")
    json.dump(new, open(p, "w"), ensure_ascii=False, indent=1)
    print("IoU", new["iou"]); print("足", pos and pos["gait"]); print("\n".join(msg) or "以前の修正からの退行なし")


def main():
    a = argparse.ArgumentParser(); a.add_argument("--fast", action="store_true"); a.add_argument("--only"); a.add_argument("--job"); o = a.parse_args()
    if o.job:
        render(o.job); return
    chk = None
    if o.only in (None, "generate", "check"):
        g = generate(paint=not o.fast)
        chk = check(g[0], g[1], g[3])
        print(json.dumps(chk["static"], ensure_ascii=False))
        for k, v in chk["motion"].items():
            print(k, {c: x for c, x in v.items() if x[0] > 2})
        if o.only != "check":
            save(path(".cache", "base.blend"), pack=True)
            export(*g)
            subprocess.run([sys.executable, path("src", "wear.py")], check=True); subprocess.run([sys.executable, path("src", "closet.py")], check=True)      # 服を作り、組み込んで model/Akane.blend を保存する
            if not o.only is None:
                report(chk, iou=False); chk = None
    if o.only in (None, "render"):
        jobs = ["wear", "body", "poses", "expressions", "hair", "face", "hero", "iou", "head"]
        run, t0 = [], time.time()
        while jobs or run:
            while jobs and len(run) < 4:
                j = jobs.pop(0)
                run.append((j, subprocess.Popen([sys.executable, os.path.abspath(__file__), "--job", j], stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)))
            time.sleep(.3)
            for r in list(run):
                if r[1].poll() is not None:
                    e = r[1].stderr.read().decode()
                    print("画像", r[0], "完了" if r[1].returncode == 0 and "Error" not in e else "失敗\n" + e[-1500:], round(time.time() - t0), "秒", flush=True); run.remove(r)
    if o.only in (None, "render", "check"):
        report(chk)


if __name__ == "__main__":
    main()
