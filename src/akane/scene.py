"""部品のメッシュを Blender のオブジェクトにまとめる。本番ビルドと facelab が共用する。"""
import os
import numpy as np
from .core import *
from .params import P as FP
from . import blend as B


def face_materials(tex):
    t = lambda n: os.path.join(tex, n)
    M = {}
    M["skin"] = B.material("AK_Skin", tex=t("face.png"), color=FP.skin, shade=FP.skin_shade, thr=-.16, soft=.26, rim=.05, lift=t("face_lift.png"), liftk=round(.75 * FP.shade_lift, 4))
    M["wall"] = B.material("AK_LidWall", color="#ffffff", shade="#d0b0b0", rim=0)
    for k, dbl in (("Lash", True), ("Brow", True), ("Eye", False), ("Mouth", True)):
        M[k.lower()] = B.material(f"AK_{k}", color="#ffffff", shade="#ffffff", rim=0, double=dbl)
    M["ear"] = B.material("AK_Ear", tex=t("ear.png"), color=FP.skin, shade=FP.skin_shade, thr=-.16, soft=.26)
    M["line_skin"] = B.line_material("AK_LineSkin", "#7a3a34")
    return M


def head_objects(coll, tex, size=2048, paint=True):
    from .head import Face
    from . import face_parts as fp, ear
    face = Face()
    parts = fp.build(face)
    if paint:
        fp.paint_face(face, os.path.join(tex, "face.png"), size)
        ear.paint(os.path.join(tex, "ear.png"))
    fp.paint_lift(face, os.path.join(tex, "face_lift.png"))
    M = face_materials(tex)
    mats = dict(Akane_Head=[M["skin"], M["wall"], M["mouth"]], Akane_Lashes=M["lash"], Akane_Brows=M["brow"], Akane_Mouth=M["mouth"],
                Akane_MouthLine=M["lash"], Akane_Ears=M["ear"])
    obs = {}
    eyes = B.collection("Eyes")
    for n in parts:
        if n.startswith("Akane_Eye_"):
            obs[n] = B.to_object(parts[n], M["eye"], eyes)
    for n, m in mats.items():
        o = FP.line_skin * MM if n in ("Akane_Head", "Akane_Ears") and FP.line_skin > 0 else None
        obs[n] = B.to_object(parts[n], m, coll, outline=o, line=M["line_skin"])
    return face, parts, obs


def hair_objects(face, coll, tex, paint=True):
    from .hair import Hair, paint_hair
    cap, hair, fly = Hair(face.sk).build()
    p = os.path.join(tex, "hair.png")
    if paint:
        paint_hair(p)
    hm = B.hair_material(tex=p)
    hl = B.line_material("AK_LineHair", FP.line_hair_c)
    obs = {}
    for m in (cap, hair, fly):
        o = B.to_object(m, hm, coll, outline=FP.line_hair * MM if m is not cap and FP.line_hair > 0 else None, line=hl)
        B.add_uv2(o, np.stack([m.attr["hl"], m.attr["t"]], 1) if hasattr(m, "attr") else np.zeros((len(m.V), 2)))
        obs[m.name if hasattr(m, "name") else o.name] = o
    return (cap, hair, fly), obs


def body_objects(coll, tex, paint=True, size=1536):
    """T シャツ・ジーンズ・靴・腕・イヤリング"""
    from . import body, lower, limbs
    t = lambda n: os.path.join(tex, n)
    lc, ls = B.line_material("AK_LineCloth", "#5d4a55"), B.line_material("AK_LineSkin", "#7a3a34")
    shirt, sm = body.shirt_mesh()
    jeans, jm, _ = lower.jeans_mesh()
    shoes, ankles = lower.shoes()
    if paint:
        body.paint_shirt(sm, t("shirt.png"), t("shirt_n.png"), size)
        lower.paint_jeans(jm, t("jeans.png"), t("jeans_n.png"), size)
        lower.paint_shoe(t("shoe.png"))
    skin = B.material("AK_SkinBody", color=FP.skin, shade=FP.skin_shade, thr=-.10, soft=.30, rim=.05)
    arms, ear = limbs.arms(), limbs.earrings()
    P = [
        (shirt, B.material("AK_Shirt", tex=t("shirt.png"), normal=t("shirt_n.png"), color="#f6f1f2", shade="#c9bcc8", thr=.16, soft=.50, rim=0, nstr=.8), .9, lc),
        (jeans, B.material("AK_Denim", tex=t("jeans.png"), normal=t("jeans_n.png"), color="#454b63", shade="#242839", thr=.02, soft=.45, rim=.05, nstr=.9), 1.0, B.line_material("AK_LineDenim", "#171a2a")),
        (shoes, B.material("AK_Shoe", tex=t("shoe.png"), color="#f4f0f0", shade="#c2b6bf", thr=.10, soft=.35, rim=0), .9, lc),
        (ankles, skin, .8, ls),
        (arms, [skin, B.material("AK_Nail", color="#ffffff", shade="#e8b8b0", spec=.5)], .8, ls),
        (ear, [B.material("AK_Silver", color="#ffffff", shade="#6d7080", thr=.2, soft=.3, spec=.9), B.material("AK_Gem", color="#ffffff", shade="#8d9ab8", thr=.1, soft=.4, spec=1.0, rim=.3)], .4, B.line_material("AK_LineMetal", "#3a3a48")),
    ]
    obs, parts = {}, {}
    for m, mat, w, ln in P:
        obs[m.name] = B.to_object(m, mat, coll, smooth=m is not ear, outline=w * MM, line=ln)
        parts[m.name] = m
    return parts, obs
