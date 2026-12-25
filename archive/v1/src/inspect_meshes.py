"""Run: blender -b model/Akane.blend --python-exit-code 1 -P src/inspect_meshes.py

Checks evaluated world-space triangles (armature, modifiers and shape keys).
Never rewrites the source .blend. The only product is analysis/intersections.json.
"""
import bpy
from pathlib import Path
from mathutils.bvhtree import BVHTree
import numpy as np
import json, hashlib, itertools, collections

SCENE=bpy.context.scene
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'analysis'/'intersections.json'
BLEND=Path(bpy.data.filepath)
KEYS=('Lift_L','Lift_R')
MESHES=sorted((o for o in SCENE.objects if o.type=='MESH'),key=lambda o:o.name)
groups=collections.defaultdict(set)
for o in MESHES:
    for col in o.users_collection: groups[col.name].add(o.name)

def names(*cols):
    return set().union(*(groups[c] for c in cols))
def starts(objects,*stems):
    return {n for n in objects if n.startswith(stems)}
hair=names('Hair')
head=names('Head')
eyes=names('Eyes','Brows','Lips')
tee=names('Outfit')
sleeves=names('Sleeves')
trousers=names('Denim')
torso=starts(names('Body'),'Torso')
neck=starts(names('Body'),'Neck')
arms=starts(names('Arms'),'Arm')
digits=names('Arms')-arms
earrings=names('Jewels')
ankles=names('SkinLegs')
shoes=names('Shoes')
# Contact at an assembly seam is reported separately, not silently excluded.
TESTS=[
    ('hair_head',hair,head,None),
    ('hair_eyes_brows_lips',hair,eyes,None),
    ('hair_outfit',hair,tee|sleeves|trousers,None),
    ('hair_body',hair,torso|neck,None),
    ('hair_earrings',hair,earrings,None),
    ('head_outfit',head|eyes,tee|sleeves|trousers,None),
    ('earrings_outfit',earrings,tee|sleeves,None),
    ('torso_tee',torso,tee,None),
    ('torso_sleeves',torso,sleeves,'Sleeve roots sit inside the main shirt. Inspect underarm openings.'),
    ('tee_jeans',tee,trousers,None),
    ('sleeves_arms',sleeves,arms,None),
    ('arms_hair_head',arms|digits,hair|head|eyes|earrings,None),
    ('digits_shirt',digits,tee|sleeves,None),
    ('arms_jeans',arms|digits,trousers,None),
    ('jeans_ankles',trousers,ankles,None),
    ('shoes_jeans',shoes,trousers,None),
    ('head_neck',head,neck,'Neck joins the underside of the jaw.'),
    ('neck_tee',neck,tee,'Neck exits through the collar. Check the neckline.'),
    ('torso_jeans',torso,trousers,'Hidden foundation meets the waistband.'),
    ('sleeves_tee',sleeves,tee,'Sleeves are inset into the shirt at each shoulder.'),
    ('upper_arms_tee',arms,tee,'Arm roots extend to the shoulders under the sleeves.'),
    ('earrings_head',earrings,head,'Stud lies inside the ear.'),
    ('shoes_ankles',shoes,ankles,'Ankles meet the footwear inside its opening.'),
]
# Capture triangles as arrays so transforms are honored even when some pieces
# are parented. Face IDs below index these evaluated triangles, not edit meshes.
class Probe:
    def __init__(self,o,dg):
        obj=o.evaluated_get(dg)
        m=obj.data
        v=np.empty(len(m.vertices)*3,dtype=np.float32)
        m.vertices.foreach_get('co',v)
        w=np.asarray(obj.matrix_world,dtype=np.float32)
        self.xyz=v.reshape(-1,3)@w[:3,:3].T + w[:3,3]
        self.lo=self.xyz.min(axis=0)
        self.hi=self.xyz.max(axis=0)
        self.obj=obj
        self.tree=None

    def load(self):
        if self.tree is None:
            m=self.obj.data
            m.calc_loop_triangles()
            f=np.empty(len(m.loop_triangles)*3,dtype=np.int32)
            m.loop_triangles.foreach_get('vertices',f)
            self.f=f.reshape(-1,3)
            self.tree=BVHTree.FromPolygons(self.xyz.tolist(),self.f.tolist(),all_triangles=True,epsilon=0)
        return self.tree

def mm(v):
    return [round(float(k)*1000,3) for k in v]

def overlaps(a,b):
    if np.any(a.lo>b.hi) or np.any(b.lo>a.hi):
        return None
    pairs=sorted(a.load().overlap(b.load()))
    if not pairs: return None
    # Conservative XYZ bounds for the contacts from intersecting triangle boxes.
    ix=np.asarray(pairs)
    A=a.xyz[a.f[ix[:,0]]]
    B=b.xyz[b.f[ix[:,1]]]
    low=np.maximum(A.min(axis=1),B.min(axis=1)).min(axis=0)
    high=np.minimum(A.max(axis=1),B.max(axis=1)).max(axis=0)
    return dict(triangle_pairs=len(pairs),bounds_mm=[mm(low),mm(high)],
                sample_triangle_ids=pairs[:4])

def run(frame,lift=None):
    SCENE.frame_set(frame)
    if lift:
        for o in drivers:
            for key in KEYS:
                if key in o:o[key]=float(key==lift)
            o.update_tag()
        if not drivers:
            for k in controls:k.value=float(k.name==lift)
    bpy.context.view_layer.update()
    dg=bpy.context.evaluated_depsgraph_get()
    probe={o.name:Probe(o,dg) for o in MESHES}
    checks={}
    cautions=[]
    attachments=[]
    for code,left,right,reason in TESTS:
        hits=[]
        for p,q in itertools.product(sorted(left),sorted(right)):
            row=overlaps(probe[p],probe[q])
            if row:
                hits.append(dict(objects=[p,q],**row))
        n=len(left)*len(right)
        if not n: state='not_available'
        elif not hits: state='clear'
        elif reason: state='attachment'
        else: state='review'
        if hits: (attachments if reason else cautions).append(code)
        checks[code]=dict(state=state,object_pairs=n,
                          triangle_pairs=sum(r['triangle_pairs'] for r in hits),
                          collisions=hits)
    values={f'{k.id_data.name}/{k.name}':round(k.value,5) for k in controls}
    if lift and any(abs(k.value-float(k.name==lift))>.0001 for k in controls):
        raise RuntimeError('Lift key overridden by animation: '+lift)
    print('Surface checks',frame,lift or '-',cautions,flush=True)
    return dict(frame=frame,target=lift,values=values,review=cautions,
                attachments=attachments,checks=checks)

controls=[key for o in MESHES if o.data.shape_keys
          for key in o.data.shape_keys.key_blocks if key.name in KEYS]
drivers=[o for o in SCENE.objects if o.type=='ARMATURE' and any(k in o for k in KEYS)]
old_drivers=[(o,k,o[k]) for o in drivers for k in KEYS if k in o]
old_values=[k.value for k in controls]
original_frame=SCENE.frame_current
rigged=any(o.type=='ARMATURE' for o in SCENE.objects)
frames=[1,32,48,80,85,94,109] if rigged else [1]
runs=[]
try:
    for fr in frames:
        runs.append(run(fr))
    for key in KEYS:
        if any(k.name==key for k in controls):
            runs.append(run(1,key))
finally:
    for o,k,v in old_drivers:
        o[k]=v
        o.update_tag()
    if not drivers:
        for k,v in zip(controls,old_values):k.value=v
    SCENE.frame_set(original_frame)

report=dict(source=BLEND.name,sha256=hashlib.sha256(BLEND.read_bytes()).hexdigest(),
    blender=bpy.app.version_string,rigged=rigged,mesh_count=len(MESHES),
    method='Evaluated world-space triangle BVHs. Zero tolerance. Collision bounds are conservative AABBs in mm. Triangle IDs refer to evaluated geometry.',
    limitations=['Only the listed group pairs and sampled poses are checked.',
        'This is a surface intersection test. Full enclosure, proximity, self-contact and untested frames are not assessed.',
        'Attachment classifications describe expected joins. They do not exclude local clipping. Inspect visually.'],
    attachment_rationale={code:reason for code,a,b,reason in TESTS if reason},
    groups={c:sorted(items) for c,items in groups.items()},
    runs=runs)
OUT.parent.mkdir(exist_ok=True)
OUT.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('Wrote',OUT,flush=True)
