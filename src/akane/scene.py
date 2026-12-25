"""部品のメッシュを Blender のオブジェクトにまとめる。本番ビルドと facelab が共用する。"""
import os
import numpy as np
from .core import *
from .params import P as FP
from . import blend as B


def face_materials(tex):
    t = lambda n: os.path.join(tex, n)
    M = {}
    M["skin"] = B.material("AK_Skin", tex=t("face.png"), color=FP.skin, shade=FP.skin_shade, thr=-.16, soft=.26, rim=.05)
    M["wall"] = B.material("AK_LidWall", color="#ffffff", shade="#d0b0b0")
    for k, dbl in (("Lash", True), ("Brow", True), ("Eye", False), ("Mouth", True)):
        M[k.lower()] = B.material(f"AK_{k}", color="#ffffff", shade="#ffffff", rim=0, double=dbl)
    M["ear"] = B.material("AK_Ear", color=FP.skin, shade=FP.skin_shade, thr=-.16, soft=.26)
    M["line_skin"] = B.line_material("AK_LineSkin", "#7a3a34")
    return M


def head_objects(coll, tex, size=2048, paint=True):
    from .head import Face
    from . import face_parts as fp
    face = Face()
    parts = fp.build(face)
    if paint:
        fp.paint_face(face, os.path.join(tex, "face.png"), size)
    M = face_materials(tex)
    mats = dict(Akane_Head=[M["skin"], M["wall"]], Akane_Lashes=M["lash"], Akane_Brows=M["brow"], Akane_Mouth=M["mouth"],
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
