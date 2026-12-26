"""Blender 側の処理: オブジェクト化、トゥーン材質、カメラ、レンダリング。"""
import math, os
import bpy
import numpy as np
from mathutils import Vector
from .core import *

LIGHT = unit(np.array([0.22, -0.78, 0.60]))   # 影を決める主光源の向き（正面・左上）


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.unit_settings.system = "METRIC"
    s.render.fps = 30


def collection(name, parent=None):
    c = bpy.data.collections.get(name)
    if c is None:
        c = bpy.data.collections.new(name)
        (parent or bpy.context.scene.collection).children.link(c)
    return c


# ------------------------------------------------------------------ materials
def toon_group():
    """N・L のランプで影色へ混ぜる共通ノード。Cycles と EEVEE で同じ見た目になる"""
    g = bpy.data.node_groups.get("AK_Toon")
    if g:
        return g
    g = bpy.data.node_groups.new("AK_Toon", "ShaderNodeTree")
    I = g.interface
    def sock(n, t, d=None, out=False):
        s = I.new_socket(n, in_out="OUTPUT" if out else "INPUT", socket_type=t)
        if d is not None:
            s.default_value = d
    sock("Color", "NodeSocketColor", (1, 1, 1, 1))
    sock("Shade", "NodeSocketColor", (.6, .5, .6, 1))
    sock("Threshold", "NodeSocketFloat", .0)
    sock("Softness", "NodeSocketFloat", .25)
    sock("Rim", "NodeSocketFloat", .1)
    sock("Spec", "NodeSocketFloat", 0.0)
    sock("Normal", "NodeSocketVector")
    sock("Shader", "NodeSocketShader", out=True)
    N, L = g.nodes, g.links
    gi, go = N.new("NodeGroupInput"), N.new("NodeGroupOutput")
    light = N.new("ShaderNodeCombineXYZ"); light.name = light.label = "KeyLight"
    for k in range(3):
        light.inputs[k].default_value = LIGHT[k]
    dot = N.new("ShaderNodeVectorMath"); dot.operation = "DOT_PRODUCT"
    L.new(gi.outputs["Normal"], dot.inputs[0]); L.new(light.outputs[0], dot.inputs[1])
    sub = N.new("ShaderNodeMath"); sub.operation = "SUBTRACT"
    L.new(gi.outputs["Threshold"], sub.inputs[0]); L.new(gi.outputs["Softness"], sub.inputs[1])
    add = N.new("ShaderNodeMath"); add.operation = "ADD"
    L.new(gi.outputs["Threshold"], add.inputs[0]); L.new(gi.outputs["Softness"], add.inputs[1])
    mr = N.new("ShaderNodeMapRange"); mr.interpolation_type = "SMOOTHSTEP"
    L.new(dot.outputs["Value"], mr.inputs["Value"])
    L.new(sub.outputs[0], mr.inputs["From Min"]); L.new(add.outputs[0], mr.inputs["From Max"])
    mul = N.new("ShaderNodeMix"); mul.data_type = "RGBA"; mul.blend_type = "MULTIPLY"
    mul.inputs["Factor"].default_value = 1
    L.new(gi.outputs["Color"], mul.inputs["A"]); L.new(gi.outputs["Shade"], mul.inputs["B"])
    mix = N.new("ShaderNodeMix"); mix.data_type = "RGBA"
    L.new(mr.outputs["Result"], mix.inputs["Factor"])
    L.new(mul.outputs["Result"], mix.inputs["A"]); L.new(gi.outputs["Color"], mix.inputs["B"])
    # 縁の明るみ
    geo = N.new("ShaderNodeNewGeometry")
    dv = N.new("ShaderNodeVectorMath"); dv.operation = "DOT_PRODUCT"
    L.new(gi.outputs["Normal"], dv.inputs[0]); L.new(geo.outputs["Incoming"], dv.inputs[1])
    inv = N.new("ShaderNodeMapRange"); inv.interpolation_type = "SMOOTHSTEP"
    inv.inputs["From Min"].default_value = .45; inv.inputs["From Max"].default_value = .05
    L.new(dv.outputs["Value"], inv.inputs["Value"])
    rim = N.new("ShaderNodeMath"); rim.operation = "MULTIPLY"
    L.new(inv.outputs["Result"], rim.inputs[0]); L.new(gi.outputs["Rim"], rim.inputs[1])
    # 半角ベクトルのハイライト
    hv = N.new("ShaderNodeVectorMath"); hv.operation = "ADD"
    L.new(geo.outputs["Incoming"], hv.inputs[0]); L.new(light.outputs[0], hv.inputs[1])
    hn = N.new("ShaderNodeVectorMath"); hn.operation = "NORMALIZE"; L.new(hv.outputs[0], hn.inputs[0])
    dh = N.new("ShaderNodeVectorMath"); dh.operation = "DOT_PRODUCT"
    L.new(hn.outputs[0], dh.inputs[0]); L.new(gi.outputs["Normal"], dh.inputs[1])
    sp_ = N.new("ShaderNodeMapRange"); sp_.interpolation_type = "SMOOTHSTEP"
    sp_.inputs["From Min"].default_value = .90; sp_.inputs["From Max"].default_value = .985
    L.new(dh.outputs["Value"], sp_.inputs["Value"])
    sm = N.new("ShaderNodeMath"); sm.operation = "MULTIPLY"
    L.new(sp_.outputs["Result"], sm.inputs[0]); L.new(gi.outputs["Spec"], sm.inputs[1])
    tot = N.new("ShaderNodeMath"); tot.operation = "ADD"
    L.new(rim.outputs[0], tot.inputs[0]); L.new(sm.outputs[0], tot.inputs[1])
    scr = N.new("ShaderNodeMix"); scr.data_type = "RGBA"; scr.blend_type = "SCREEN"
    scr.inputs["B"].default_value = (1, .93, .92, 1)
    L.new(tot.outputs[0], scr.inputs["Factor"]); L.new(mix.outputs["Result"], scr.inputs["A"])
    em = N.new("ShaderNodeEmission")
    L.new(scr.outputs["Result"], em.inputs["Color"])
    L.new(em.outputs[0], go.inputs["Shader"])
    for k, n in enumerate(N):
        n.location = (k % 7 * 190 - 600, -(k // 7) * 220)
    return g


# 材質の一覧。Web 版も同じ数値を使う（export 時に JSON へ書き出す）
MATS = {}


def material(name, color="#ffffff", shade="#b08090", tex=None, normal=None, thr=0.05, soft=.25,
             rim=.06, spec=0.0, vcol=True, nstr=1.0, double=False, alpha=False, flat=False, lift=None, liftk=0.0):
    """tex: 画像パス / normal: 法線マップ / vcol: 頂点カラーを乗算 / lift: 影をおさえる絵（白い所ほど影が付きにくい）、liftk: その強さ"""
    # shade は「影になったときの色」。基準色との比をリニア空間で求めて乗算する
    mul = np.clip(to_lin(srgb(shade)) / np.maximum(to_lin(srgb(color)), 1e-3), 0, 1)
    MATS[name] = dict(color=color, shade=[round(float(x), 4) for x in mul], thr=thr, soft=soft, rim=rim, spec=spec, vcol=vcol,
                      double=double, alpha=alpha, flat=flat, nstr=nstr, **(dict(lift=liftk) if lift else {}))
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    m.use_backface_culling = not double
    N, L = m.node_tree.nodes, m.node_tree.links
    N.clear()
    out = N.new("ShaderNodeOutputMaterial"); out.location = (700, 0)
    g = N.new("ShaderNodeGroup"); g.node_tree = toon_group(); g.location = (450, 0); g.name = "Toon"
    g.inputs["Shade"].default_value = (*mul, 1)
    g.inputs["Threshold"].default_value = thr
    g.inputs["Softness"].default_value = soft
    g.inputs["Rim"].default_value = rim
    g.inputs["Spec"].default_value = spec
    base = (*to_lin(srgb(color)), 1)
    m.diffuse_color = base
    src = None
    if tex:
        t = N.new("ShaderNodeTexImage"); t.location = (-300, 200); t.name = "BaseTex"
        t.image = image(tex)
        src = t.outputs["Color"]
    if vcol:
        a = N.new("ShaderNodeVertexColor"); a.layer_name = "Col"; a.location = (-300, -60)
        if src is None:
            rgb = N.new("ShaderNodeRGB"); rgb.outputs[0].default_value = base; src = rgb.outputs[0]
            rgb.location = (-300, 100); rgb.name = "BaseRGB"
        x = N.new("ShaderNodeMix"); x.data_type = "RGBA"; x.blend_type = "MULTIPLY"; x.location = (0, 100)
        x.inputs["Factor"].default_value = 1
        L.new(src, x.inputs["A"]); L.new(a.outputs["Color"], x.inputs["B"])
        src = x.outputs["Result"]
    if src is not None:
        L.new(src, g.inputs["Color"])
    else:
        g.inputs["Color"].default_value = base
    if lift:                                                                       # 影になる境目を、絵の明るさのぶんだけ遠ざける
        t = N.new("ShaderNodeTexImage"); t.image = image(lift, data=True); t.location = (-300, -420); t.name = "LiftTex"; t.label = "影をおさえる絵"
        k = N.new("ShaderNodeMath"); k.operation = "MULTIPLY_ADD"; k.location = (150, -420); k.name = k.label = "影をおさえる強さ"
        L.new(t.outputs["Color"], k.inputs[0]); k.inputs[1].default_value = -liftk; k.inputs[2].default_value = thr; L.new(k.outputs[0], g.inputs["Threshold"])
    if normal:
        t = N.new("ShaderNodeTexImage"); t.image = image(normal, data=True); t.location = (-300, -300); t.name = "NormalTex"
        nm = N.new("ShaderNodeNormalMap"); nm.location = (100, -300); nm.inputs["Strength"].default_value = nstr
        L.new(t.outputs["Color"], nm.inputs["Color"]); L.new(nm.outputs[0], g.inputs["Normal"])
    else:
        geo = N.new("ShaderNodeNewGeometry"); geo.location = (100, -250)
        L.new(geo.outputs["Normal"], g.inputs["Normal"])
    if alpha and tex:
        tr = N.new("ShaderNodeBsdfTransparent"); mx = N.new("ShaderNodeMixShader")
        L.new(t.outputs["Alpha"] if not normal else N["BaseTex"].outputs["Alpha"], mx.inputs[0])
        L.new(tr.outputs[0], mx.inputs[1]); L.new(g.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], out.inputs[0])
    else:
        L.new(g.outputs[0], out.inputs["Surface"])
    return m


def line_material(name="AK_Line", color="#4a1a20"):
    """反転ハル用。手前を向いた面を透明にして輪郭線だけを残す"""
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    m.use_backface_culling = True
    N, L = m.node_tree.nodes, m.node_tree.links
    N.clear()
    out = N.new("ShaderNodeOutputMaterial")
    em = N.new("ShaderNodeEmission"); em.inputs[0].default_value = (*to_lin(srgb(color)), 1)
    tr = N.new("ShaderNodeBsdfTransparent")
    geo = N.new("ShaderNodeNewGeometry")
    mx = N.new("ShaderNodeMixShader")
    L.new(geo.outputs["Backfacing"], mx.inputs[0]); L.new(em.outputs[0], mx.inputs[1]); L.new(tr.outputs[0], mx.inputs[2])
    L.new(mx.outputs[0], out.inputs[0])
    m.diffuse_color = (*to_lin(srgb(color)), 1)
    return m


def image(p, data=False):
    p = os.path.abspath(p)
    for i in bpy.data.images:
        if i.get("src") == p:
            if i.packed_file is None:
                i.reload()
            return i
    i = bpy.data.images.load(p)
    i["src"] = p
    i.name = os.path.basename(p)
    if data:
        i.colorspace_settings.name = "Non-Color"
    return i


# ------------------------------------------------------------------ objects
def to_object(mesh, mats, coll, smooth=True, outline=None, line=None, normals=None):
    """core.Mesh を Blender オブジェクトにする。outline は輪郭線の太さ (m)"""
    old = bpy.data.objects.get(mesh.name)
    if old:
        bpy.data.objects.remove(old, do_unlink=True)
    me = bpy.data.meshes.new(mesh.name)
    me.from_pydata([tuple(v) for v in mesh.V], [], [tuple(f) for f in mesh.F])
    uv = me.uv_layers.new(name="UVMap")
    uv.data.foreach_set("uv", np.array([c for f in mesh.UV for c in f], float).ravel())
    col = me.color_attributes.new("Col", "FLOAT_COLOR", "POINT")
    lin = np.asarray(mesh.C, float).copy()
    lin[:, :3] = to_lin(lin[:, :3])                       # 頂点カラーはリニアで持つ
    col.data.foreach_set("color", lin.ravel())
    me.polygons.foreach_set("material_index", np.array(mesh.M, int))
    me.polygons.foreach_set("use_smooth", np.full(len(mesh.F), bool(smooth)))
    me.update()
    me.validate(clean_customdata=False)
    nn = mesh.N if normals is None else normals
    if nn is not None:
        me.normals_split_custom_set_from_vertices([tuple(n) for n in nn])
    ob = bpy.data.objects.new(mesh.name, me)
    coll.objects.link(ob)
    for m in (mats if isinstance(mats, (list, tuple)) else [mats]):
        me.materials.append(m)
    if mesh.keys:
        ob.shape_key_add(name="Basis", from_mix=False)
        for k, d in mesh.keys.items():
            if np.abs(d).max() < 1e-7:
                continue
            sk = ob.shape_key_add(name=k, from_mix=False)
            sk.data.foreach_set("co", (mesh.V + d).ravel())
            sk.value = 0
    if outline:
        nm = len(me.materials)
        me.materials.append(line or line_material())
        s = ob.modifiers.new("Outline", "SOLIDIFY")
        s.thickness = outline
        s.offset = 1
        s.use_flip_normals = True
        s.use_rim = False
        s.use_quality_normals = True
        s.material_offset = nm
        s.show_viewport = True
        ob["outline"] = outline
        if getattr(mesh, "ow", None) is not None:             # 0 の頂点には輪郭線を出さない（目や口の穴の縁）
            vg = ob.vertex_groups.new(name="OutlineW")
            for w in (0.0, 1.0):
                vg.add(np.where((mesh.ow > .5) == bool(w))[0].tolist(), w or .015, "REPLACE")
            s.vertex_group = "OutlineW"
    if mesh.W:
        for b, w in mesh.W.items():
            vg = ob.vertex_groups.new(name=b)
            idx = np.where(w > 1e-4)[0]
            for i in idx:
                vg.add([int(i)], float(w[i]), "REPLACE")
    return ob


# ------------------------------------------------------------------ render
def setup_render(res=(800, 800), samples=12, bg=None):
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    c = s.cycles
    c.device = "CPU"
    c.samples = samples
    c.use_adaptive_sampling = False
    c.use_denoising = False
    c.max_bounces = 0
    c.transparent_max_bounces = 128
    c.pixel_filter_type = "BLACKMAN_HARRIS"
    s.render.film_transparent = bg is None
    s.render.resolution_x, s.render.resolution_y = res
    s.render.resolution_percentage = 100
    s.render.image_settings.file_format = "PNG"
    s.render.image_settings.color_mode = "RGBA" if bg is None else "RGB"
    s.view_settings.view_transform = "Standard"
    s.view_settings.look = "None"
    s.render.use_persistent_data = True
    if s.world is None:
        s.world = bpy.data.worlds.new("World")
    s.world.use_nodes = True
    b = s.world.node_tree.nodes.get("Background")
    if b and bg is not None:
        b.inputs[0].default_value = (*to_lin(srgb(bg)), 1); b.inputs[1].default_value = 1


def camera(azimuth=0, elevation=0, target=(0, 0, .84), scale=1.8, dist=6):
    """平行投影カメラ。azimuth は設定画と同じ向き（90 で画面右を向く側面）"""
    s = bpy.context.scene
    cam = bpy.data.objects.get("Cam")
    if cam is None:
        cam = bpy.data.objects.new("Cam", bpy.data.cameras.new("Cam"))
        s.collection.objects.link(cam)
    cam.data.type = "ORTHO"
    cam.data.ortho_scale = scale
    cam.data.clip_end = 100
    a, e = math.radians(-azimuth), math.radians(elevation)
    d = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
    cam.location = Vector(target) + d * dist
    cam.rotation_euler = (-d).to_track_quat("-Z", "Y").to_euler()
    s.camera = cam
    return cam


def shot(out, follow=True, **kw):
    # 設定画は各方向とも正面から光が当たるので、光源をカメラと一緒に回す
    g = bpy.data.node_groups.get("AK_Toon")
    if g:
        l = rot("z", -kw.get("azimuth", 0)) @ LIGHT if follow else LIGHT
        for k in range(3):
            g.nodes["KeyLight"].inputs[k].default_value = l[k]
    camera(**kw)
    s = bpy.context.scene
    s.render.filepath = os.path.abspath(out)
    bpy.ops.render.render(write_still=True)
    return out


def sheet(files, out, cols, bg=(255, 255, 255), labels=None):
    from PIL import Image, ImageDraw
    ims = [Image.open(f).convert("RGBA") for f in files]
    w, h = ims[0].size
    rows = -(-len(ims) // cols)
    S = Image.new("RGB", (w * cols, h * rows), bg)
    for k, i in enumerate(ims):
        S.paste(i, (k % cols * w, k // cols * h), i)
        if labels:
            ImageDraw.Draw(S).text((k % cols * w + 10, k // cols * h + 8), labels[k], fill=(90, 90, 100))
    S.save(out)
    return out


def hair_material(name="AK_Hair", tex=None, shade="#74222b", hl="#ffc2c0"):
    """髪: トゥーンに天使の輪を加える。輪の位置は UV2.x、筋は毛筋テクスチャのアルファ"""
    m = material(name, tex=tex, color="#bf3f49", shade=shade, thr=-.02, soft=.38, rim=0)
    N, L = m.node_tree.nodes, m.node_tree.links
    g = N["Toon"]
    src = g.inputs["Color"].links[0].from_socket
    uv = N.new("ShaderNodeUVMap"); uv.uv_map = "Hair"; uv.location = (-300, 420)
    sep = N.new("ShaderNodeSeparateXYZ"); L.new(uv.outputs[0], sep.inputs[0])
    t = N["BaseTex"]
    geo = N.new("ShaderNodeNewGeometry")
    dv = N.new("ShaderNodeVectorMath"); dv.operation = "DOT_PRODUCT"
    L.new(geo.outputs["Normal"], dv.inputs[0]); L.new(geo.outputs["Incoming"], dv.inputs[1])
    fac = N.new("ShaderNodeMapRange"); fac.inputs["From Min"].default_value = .15; fac.inputs["From Max"].default_value = .75
    L.new(dv.outputs["Value"], fac.inputs["Value"])
    a1 = N.new("ShaderNodeMath"); a1.operation = "MULTIPLY"; L.new(sep.outputs[0], a1.inputs[0]); L.new(fac.outputs[0], a1.inputs[1])
    a2 = N.new("ShaderNodeMath"); a2.operation = "ADD"; L.new(a1.outputs[0], a2.inputs[0]); L.new(t.outputs["Alpha"], a2.inputs[1])
    mr = N.new("ShaderNodeMapRange"); mr.interpolation_type = "SMOOTHSTEP"
    mr.inputs["From Min"].default_value = 1.02; mr.inputs["From Max"].default_value = 1.62; mr.inputs["To Max"].default_value = .80
    L.new(a2.outputs[0], mr.inputs["Value"])
    mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.name = "Highlight"
    mx.inputs["B"].default_value = (*to_lin(srgb(hl)), 1)
    L.new(mr.outputs[0], mx.inputs["Factor"]); L.new(src, mx.inputs["A"]); L.new(mx.outputs["Result"], g.inputs["Color"])
    MATS[name].update(kind="hair", hl=hl)
    return m


def add_uv2(ob, values, name="Hair"):
    """頂点ごとの 2 値を 2 枚目の UV に保存（glTF では TEXCOORD_1）"""
    me = ob.data
    uv = me.uv_layers.new(name=name)
    vi = np.empty(len(me.loops), int)
    me.loops.foreach_get("vertex_index", vi)
    uv.data.foreach_set("uv", np.asarray(values, float)[vi].ravel())
    me.uv_layers.active_index = 0
    me.uv_layers["UVMap"].active_render = True
