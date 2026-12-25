"""Read-only Blender scene and GLB smoke test. No external packages."""
import bpy, json, hashlib, struct
from pathlib import Path
from math import isfinite
ROOT=Path(__file__).resolve().parents[1]
b=ROOT/'docs'/'akane.glb'
raw=b.read_bytes()
magic,version,size,length,typ=struct.unpack('<4sIII4s',raw[:20])
assert magic==b'glTF' and version==2 and size==len(raw) and typ==b'JSON'
gl=json.loads(raw[20:20+length])
geos=[o for o in bpy.context.scene.objects if o.type=='MESH']
arm=bpy.data.objects['Akane_Rig'];s=bpy.context.scene
s.frame_set(1)
assert len(geos)==len(gl['meshes'])
assert len(gl['skins'])==1 and len(gl['skins'][0]['joints'])==len(arm.data.bones)
keys={k for m in gl['meshes'] for k in m.get('extras',{}).get('targetNames',[])}
assert keys=={'Smile','Blink','Brow','Open','Lift_L','Lift_R'}
assert gl['animations'][0]['name']=='Demo'
def stats():
    dg=bpy.context.evaluated_depsgraph_get()
    xyz=[(ob.matrix_world @ v.co) for o in geos for ob in [o.evaluated_get(dg)] for v in ob.data.vertices]
    assert all(isfinite(c) for v in xyz for c in v)
    return {'extent_cm':[[round(min(v[j] for v in xyz)*100,4),round(max(v[j] for v in xyz)*100,4)] for j in range(3)],'vertices':len(xyz)}
def checksum():
    return hashlib.sha256(Path(bpy.data.filepath).read_bytes()).hexdigest()
measured=stats()
rigged=sum(1 for o in geos if any(m.type=='ARMATURE' and m.object==arm for m in o.modifiers))
assert rigged==len(geos)
dev=max(abs(1-sum(g.weight for g in v.groups)) for o in geos for v in o.data.vertices)
assert dev<.0001
positions={}
for f in range(1,122):
    s.frame_set(f)
    q=arm.pose.bones
    positions[f]=[q[n].tail.copy() for n in ('hand.R','foot.L','head')]
    assert all(isfinite(c) for v in positions[f] for c in v)
assert max((a-b).length for a,b in zip(positions[1],positions[121]))<.0001
def dist(x):return round(max((positions[f][x]-positions[1][x]).length for f in positions)*100,3)
assert dist(0)>30 and dist(1)>1
s.frame_set(1)
summary=dict(blender=bpy.app.version_string,sha256_blend=checksum(),sha256_glb=hashlib.sha256(raw).hexdigest(),rest=measured,rigged_meshes=rigged,bones=len(arm.data.bones),max_vertex_weight_error=dev,shape_controls=sorted(keys),sampled_frames=121,max_hand_movement_cm=dist(0),max_foot_movement_cm=dist(1),animation=gl['animations'][0]['name'],web_triangles=sum(gl['accessors'][p['indices']]['count']//3 for m in gl['meshes'] for p in m['primitives']))
print(summary)
out=ROOT/'analysis';out.mkdir(exist_ok=True)
(out/'validation.json').write_text(json.dumps(summary,indent=2)+'\n')
