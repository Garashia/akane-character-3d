"""Deformation groups, facial expression controls and the looping 5 s demonstration."""
from geom import *
from upper import key
from mathutils import Quaternion
import face
SHAPES={'Blink':'まばたき','Brow':'眉を上げる','Smile':'口角を上げる','Open':'開口','Lift_R':'Tシャツ・右上げ','Lift_L':'Tシャツ・左上げ'}
def blend(a,b,u):return {a:1-u,b:u}
def weights(o,g,p):
    x,y,z=p;d=abs(x);s='.L' if x>0 else '.R'
    if g in ('Eyes','Hair','Head','Brows','Lips','Jewels'):return {'head':1.}
    if g in ('Shoes','SkinLegs','Denim'):
        if g=='Shoes':return {'foot'+s:1}
        if z<24:return blend('foot'+s,'shin'+s,smooth(z,8,15))
        if z<73:return blend('shin'+s,'thigh'+s,smooth(z,48,59))
        return blend('thigh'+s,'pelvis',smooth(z,82,96))
    if g=='Arms':
        if o.name.startswith('Finger') or o.name.startswith('Thumb'):
            root='thumb' if o.name.startswith('Thumb') else 'digit'+o.name[6]
            return blend(root+s,'hand'+s,smooth(z,86 if root=='thumb' else 85,92 if root=='thumb' else 90))
        if z<104:return blend('hand'+s,'forearm'+s,smooth(z,92,98))
        return blend('forearm'+s,'upper_arm'+s,smooth(z,108,115))
    if g=='Sleeves':
        return blend('chest','upper_arm'+s,max(smooth(d,8.6,15.8),smooth(z,136,126)))
    if g=='Body' and o.name=='Neck':
        if z>=142:return blend('neck','head',smooth(z,142,147))
        return blend('chest','neck',smooth(z,138,142))
    if z<108:return blend('pelvis','spine',smooth(z,99,107))
    if z<123:return blend('spine','chest',smooth(z,108,120))
    if z>=127 and d>8 and y>-6 and y<5:
        return blend('chest','upper_arm'+s,.44*smooth(d,9,14.7)*smooth(z,127,133)*smooth(y,-6,-3)*smooth(y,5,3))
    return {'chest':1.}
def expression(o,g,rig):
    def deform(p,k):
        x,y,z=p;xx,zz=x,z
        if k=='Blink':
            c=154.94+.092*(abs(x)-3.69)
            zz=c+.042*(z-c)
            if o.name.startswith('Upper'):
                # Preserve thickness of the eyelid tube as the eye closes.
                u=(abs(x)-3.69)/2.16
                zz=c-.13*max(0,1-u*u)+.84*(z-(155.13+.22*u+.927*max(0,1-u*u)**.67)) if u<1 else c+.05+(z-155.35)*.63
                y-=.055
            if o.name.startswith('Eyelash'):zz+=.043
            if not o.name.startswith(('Upper','Lower','Eyelash')):y+=.06
        if k=='Brow':zz+=.61+.16*cos(x)
        if k=='Smile':
            zz+=.56*(abs(x)/1.37)**1.7;xx=x*1.177
        if k=='Open':
            u=max(0,1-(x/1.34)**2)
            f=(z-149.37+.15*(x/1.34)**2)/(.159*u+.002)
            zz+=(-.226+max(-.5,min(.5,f))*.95)*u
        return xx,y+face.front(xx,zz)-face.front(x,z),zz
    for k in {'Lips':['Smile','Open'],'Eyes':['Blink'],'Brows':['Brow']}.get(g,[]):
        key(o,k,lambda p:deform(p,k))
    if o.data.shape_keys:
        for k in list(o.data.shape_keys.key_blocks)[1:]:
            dr=k.driver_add('value').driver;dr.type='AVERAGE'
            v=dr.variables.new();v.name='amount';v.type='SINGLE_PROP'
            v.targets[0].id=rig;v.targets[0].data_path='["'+k.name+'"]'
def build():
    s=bpy.context.scene
    data=bpy.data.armatures.new('Akane • FK')
    rig=bpy.data.objects.new('Akane_Rig',data);groupcol('Rig').objects.link(rig)
    bpy.context.view_layer.objects.active=rig;rig.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    def bone(n,a,b,par=None):
        eb=data.edit_bones.new(n)
        eb.head=Vector(a)*.01;eb.tail=Vector(b)*.01
        if par:eb.parent=data.edit_bones[par]
    bone('root',(0,0,0),(0,0,12))
    bone('pelvis',(0,-1.2,87),(0,-1.2,101),'root')
    bone('spine',(0,-1.2,101),(0,-2,115),'pelvis')
    bone('chest',(0,-2,115),(0,-.65,138.5),'spine')
    bone('neck',(0,-.65,138.5),(0,-.9,146),'chest')
    bone('head',(0,-.9,146),(0,-.9,165),'neck')
    for a in [-1,1]:
        tag='.L' if a==1 else '.R'
        bone('clavicle'+tag,(a*2,0,135),(a*12.6,0,133.2),'chest')
        bone('upper_arm'+tag,(a*12.6,0,133.2),(a*18.25,.6,112.45),'clavicle'+tag)
        bone('forearm'+tag,(a*18.25,.6,112.45),(a*27.75,-.35,95.6),'upper_arm'+tag)
        bone('hand'+tag,(a*27.75,-.35,95.6),(a*30,-.48,88.2),'forearm'+tag)
        for j,y in enumerate([-2.88,-1.07,.64,2.15]):
            bone('digit'+str(j)+tag,(a*(30-.2*j),y,88.4),(a*(31.6-.2*j),y+(j-1.5)*.36,80.2+abs(j-1)*.65),'hand'+tag)
        bone('thumb'+tag,(a*29,-2,92),(a*28.3,-4.85,85.73),'hand'+tag)
        bone('thigh'+tag,(a*8.1,-1,88),(a*7.3,0,53.5),'pelvis')
        bone('shin'+tag,(a*7.3,0,53.5),(a*8.9,2.9,9.6),'thigh'+tag)
        bone('foot'+tag,(a*8.9,2.9,9.6),(a*9.4,-12,3),'shin'+tag)
    bpy.ops.object.mode_set(mode='OBJECT')
    data.display_type='STICK'
    for k,n in SHAPES.items():
        rig[k]=0.;rig.id_properties_ui(k).update(min=0.,max=1.,description=n)
    for ob in list(s.objects):
        if ob.type!='MESH':continue
        g=ob.users_collection[0].name
        expression(ob,g,rig)
        groups={}
        for v in ob.data.vertices:
            for b,w in weights(ob,g,v.co*100).items():
                if w<=.000001:continue
                if b not in groups:groups[b]=ob.vertex_groups.new(name=b)
                groups[b].add([v.index],min(1,w),'REPLACE')
        ob.parent=rig
        mod=ob.modifiers.new('FK • skin','ARMATURE');mod.object=rig
    s.render.fps=24;s.frame_start=1;s.frame_end=121
    bpy.context.view_layer.update()
    return rig
def motion(rig):
    s=bpy.context.scene
    def put(n,ang,f):
        pb=rig.pose.bones[n];pb.rotation_mode='QUATERNION'
        r=pb.bone.matrix_local.to_quaternion()
        from mathutils import Euler
        q=Euler(tuple(map(radians,ang)),'XYZ').to_quaternion()
        pb.rotation_quaternion=r.inverted()@q@r
        pb.keyframe_insert('rotation_quaternion',frame=f,group=n)
    for f,r,v,nod,turn,step in [(1,0,0,0,0,0),(12,.21,0,4,-3,0),(24,.88,0,0,-7,0),(32,1,12,0,-6,0),(40,1,-12,0,-4,0),(48,1,11,1,0,0),(56,1,-9,3,2,0),(66,.52,0,0,6,0),(76,0,0,0,9,0),(85,0,0,9,7,.38),(94,0,0,2,2,1),(103,0,0,0,-1,.57),(112,0,0,-2,-1,0),(121,0,0,0,0,0)]:
        put('upper_arm.R',(-18*r,39*r,3*r),f)
        put('forearm.R',(-13*r,100*r+v,4*r),f)
        put('hand.R',(4*r,11*r+v*.68,59*r),f)
        put('upper_arm.L',(-7*step,-4*r,0),f)
        put('head',(-nod,-5*r,turn),f)
        put('chest',(0,0,-4.4*r+2.8*step),f)
        put('thigh.L',(-19*step,0,0),f)
        put('shin.L',(29*step,0,0),f)
        put('foot.L',(-11*step,0,0),f)
    rig.animation_data.action.name='Demo'
    for f,k in [(1,'Reference'),(32,'Wave'),(48,'Wave II'),(85,'Nod'),(94,'Step'),(121,'Loop')]:s.timeline_markers.new(k,frame=f)
    s.frame_set(1)
def preset(r,**kwargs):
    for k in SHAPES:r[k]=float(kwargs.get(k,0))
    r.update_tag();bpy.context.view_layer.update()
