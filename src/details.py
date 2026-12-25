"""Supplement the model sheets with elevated head cameras and profile motion samples.
Usage: blender -b model/Akane.blend -P src/details.py
"""
from pathlib import Path
import sys,bpy
from math import sin,cos,radians
from mathutils import Vector
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'src'))
import rig
s=bpy.context.scene
s.frame_set(1)
s.render.use_persistent_data=True
arm=bpy.data.objects['Akane_Rig']
s.cycles.samples=32
cam=s.camera
def render(a,e,z,scale,name):
    az,el=map(radians,(a,e))
    target=Vector((0,0,z))
    cam.location=target+Vector((-sin(az)*cos(el),-cos(az)*cos(el),sin(el)))*4
    cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.ortho_scale=scale
    s.render.filepath=str(ROOT/'renders'/name)+'.png'
    bpy.ops.render.render(write_still=True)
for k in ('Lift_R','Lift_L'):
    rig.preset(arm,**{k:1.})
    for a in [90,270]:
        render(a,0,1.242,.56,'motion/%s_%03d'%(k,a))
rig.preset(arm)
for e,tag in [(30,'high'),(-30,'low')]:
    for a in [45,0,315]:
        render(a,e,1.565,.35,'head/%s_%03d'%(tag,a))
