"""Generate the editable scene. Run with blender -b --factory-startup -P src/build.py"""
import bpy,sys,os,time,json,hashlib
from pathlib import Path
SRC=Path(__file__).resolve().parent
ROOT=SRC.parent
sys.path.insert(0,str(SRC))
from geom import *
import face
flags=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
draft='--draft' in flags
saves='--quick' not in flags
render='--no-render' not in flags
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.unit_settings.system='METRIC'
s.render.engine='CYCLES';s.cycles.samples=3 if draft else 36;s.cycles.max_bounces=0;s.cycles.use_denoising=False
s.cycles.use_adaptive_sampling=False
s.render.film_transparent=True
s.render.use_persistent_data=True
s.render.resolution_x=s.render.resolution_y=512 if draft else 1024
s.render.resolution_percentage=100;s.render.image_settings.file_format='PNG'
s.view_settings.view_transform='Standard'
s.world=bpy.data.worlds.new('Soft light');s.world.use_nodes=True
w=s.world.node_tree.nodes.get('Background');w.inputs[0].default_value=(1, .974,.972,1);w.inputs[1].default_value=.035
cam=bpy.data.objects.new('Orthographic',bpy.data.cameras.new('Lens'));groupcol('Studio').objects.link(cam)
s.camera=cam;cam.data.type='ORTHO';cam.data.clip_start=.015
def orient(o,loc,target):
    o.location=loc;o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
for name,loc,power,size in [('Softbox',(-3,-4,5.2),1.35,27),('Backlight',(2,2,3),1.36,33),('Fill',(2,-3,2.1),.48,32)]:
    d=bpy.data.lights.new(name,'SUN');d.energy=power;d.angle=radians(size)
    a=bpy.data.objects.new(name,d);groupcol('Studio').objects.link(a);orient(a,loc,(0,0,1.3))
def look(deg=0,face=False):
    a=radians(deg);z=1.565 if face else .85
    orient(cam,(-4*sin(a),-4*cos(a),z),(0,0,z));cam.data.ortho_scale=.35 if face else 1.8
def shot(path,deg=0,face=False,pitch=0,detail=None):
    look(deg,face)
    if not render:return
    if not draft:s.cycles.samples=48 if face else 32
    if pitch:
        a,b=radians(deg),radians(pitch)
        orient(cam,(-4*sin(a)*cos(b),-4*cos(a)*cos(b),1.565+4*sin(b)),(0,0,1.565))
    if detail:cam.location.z,cam.data.ortho_scale=detail
    target=ROOT/'renders'/path if not draft else ROOT.parent/'work'/'pre'/path
    target.parent.mkdir(parents=True,exist_ok=True)
    s.render.filepath=str(target)+'.png';bpy.ops.render.render(write_still=True)
def save(path):
    if not saves:return
    path=ROOT/path
    path.parent.mkdir(exist_ok=True,parents=True)
    s.render.filepath='//output/frame_'
    bpy.ops.wm.save_as_mainfile(filepath=str(path)+'.blend',compress=True)
def stage(i):
    if "--skip" not in flags or i>=5: shot('stages/%02d'%i,0,i<4)
    if not draft:
        s.render.resolution_percentage=100
    if i<6:save('versions/v%02d'%i)
def stop(x):
    if '--stop'+str(x) in flags:sys.exit(0)
obj=face.base();stage(1);stop(1)
bpy.data.objects.remove(obj,do_unlink=True);face.base(True);face.details();stage(2);stop(2)
import hair
hair.build();stage(3)
if '--preview' in flags:
    for a in [45,90,180]:shot('inspect/%03d'%a,a,True)
stop(3)
import upper,lower
upper.build();lower.build();stage(4)
if '--body' in flags:
    for a in [45,90,180]:shot('body/%03d'%a,a)
stop(4)
import rig
arm=rig.build()
rig.preset(arm,Smile=.9,Brow=.25)
stage(5)
rig.preset(arm)
rig.motion(arm)
s.frame_set(32);rig.preset(arm,Smile=.95,Open=.3);stage(6)
s.frame_set(1);rig.preset(arm)
def web():
    # Bake the modifiers on static components for glTF. Leave Blender sources fully editable.
    for ob in list(s.objects):
        if ob.type!='MESH':continue
        bpy.context.view_layer.objects.active=ob
        for m in list(ob.modifiers):
            if m.type=='SUBSURF':
                if ob.data.shape_keys or len(ob.data.vertices)>2000:ob.modifiers.remove(m);continue
                m.levels=1
                bpy.ops.object.modifier_apply(modifier=m.name)
        if ob.data.shape_keys:ob.data.shape_keys.animation_data_clear()
    bpy.context.view_layer.objects.active=arm
    bpy.ops.export_scene.gltf(filepath=str(ROOT/'docs'/'akane.glb'),export_format='GLB',export_materials='EXPORT',export_morph=True,export_morph_normal=True,export_morph_animation=False,export_animations=True,export_frame_range=True,export_animation_mode='ACTIVE_ACTIONS',export_nla_strips_merged_animation_name='Demo',export_force_sampling=True,export_frame_step=2,export_cameras=False,export_lights=False,export_texcoords=False)
look()
# Keep the material colors visible on first open, even without a GPU.
for scr in bpy.data.screens:
    for area in scr.areas:
        if area.type=='VIEW_3D':
            v=area.spaces.active
            v.region_3d.view_location=(0,0,.85)
            v.region_3d.view_rotation=cam.rotation_euler.to_quaternion()
            v.region_3d.view_distance=2.55
            v.region_3d.view_perspective='ORTHO'
            v.shading.color_type='MATERIAL'
            v.overlay.show_relationship_lines=False
            v.overlay.show_extras=False
            v.overlay.show_floor=False
            v.overlay.show_axis_x=False
            v.overlay.show_axis_y=False
            v.overlay.show_bones=False
            v.overlay.show_outline_selected=False
        if area.type=='PROPERTIES':
            area.spaces.active.context='OBJECT'
for n in ('build','face','geom','hair','upper','lower','rig'):
    t=bpy.data.texts.new(n+'.py')
    t.write((SRC/(n+'.py')).read_text(encoding='utf8'))
t=bpy.data.texts.new('00 - Read me')
t.write('Akane  /  170 cm  /  Blender 4.3.2\n1Fが設定ポーズ。スペースキーで再生。24fps。\nAkane_Rig のオブジェクトプロパティでカスタムプロパティを調整します。\nポーズモードでオーバーレイのボーンを表示してください。\n内蔵テキストは参照用です。再生成は同梱の src/build.py を使用します。')
s.render.resolution_x=s.render.resolution_y=1024
s.cycles.samples=48
save('model/Akane')
if render and not draft:
    for a in range(0,360,45):
        shot('turn/%03d'%a,a)
    for a in (0,45,90,270,315):shot('head/%03d'%a,a,True)
    for label,kw in [('Smile',dict(Smile=1,Brow=.45)),('Blink',dict(Blink=1)),('Open',dict(Open=1))]:
        rig.preset(arm,**kw);shot('expression/'+label,0,True)
    rig.preset(arm)
    for f in [48,85,94]:
        s.frame_set(f);shot('pose/%03d'%f,315 if f==94 else 0)
    s.frame_set(1)
    for k in ('Lift_R','Lift_L'):
        rig.preset(arm,**{k:1})
        for a in [45,0,315]:shot('motion/%s_%03d'%(k,a),a,detail=(1.242,.56))
    rig.preset(arm);look()

if '--web' in flags or (not draft and '--no-web' not in flags):
    (ROOT/'docs').mkdir(exist_ok=True)
    web()
