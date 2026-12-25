"""Geometry primitives. Coordinates in centimetres, stored as metres."""
import bpy,bmesh
from mathutils import Vector
from math import *
def linear(x):
    return x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4
def mat(name,hexcolor,rough=.65,metal=0):
    if name in bpy.data.materials:return bpy.data.materials[name]
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    c=tuple(linear(int(hexcolor.lstrip('#')[i:i+2],16)/255.) for i in (0,2,4))+(1.,)
    p=m.node_tree.nodes.get('Principled BSDF').inputs
    p['Base Color'].default_value=c
    p['Roughness'].default_value=rough
    p['Metallic'].default_value=metal
    p['Emission Color'].default_value=c
    p['Emission Strength'].default_value=.46 if metal<.5 else .24
    p['Specular IOR Level'].default_value=.22 if metal<.3 else .45
    m.diffuse_color=c;m.roughness=rough;m.metallic=metal
    return m
def groupcol(name):
    if name not in bpy.data.collections:
        col=bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(col)
    return bpy.data.collections[name]
def mesh(name,verts,faces,material,group='Outfit',sub=0):
    d=bpy.data.meshes.new(name)
    d.from_pydata([(a*.01,b*.01,c*.01) for a,b,c in verts],[],faces)
    d.update()
    bm=bmesh.new();bm.from_mesh(d);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(d);bm.free()
    d.materials.append(material)
    d.polygons.foreach_set("use_smooth",[True]*len(d.polygons))
    o=bpy.data.objects.new(name,d);groupcol(group).objects.link(o)
    if sub:
        mod=o.modifiers.new('Surface','SUBSURF');mod.levels=sub;mod.render_levels=sub
    return o
def rings(name,rows,material,group='Outfit',sub=0,caps=True):
    n=len(rows[0]);l=len(rows)
    f=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(l-1) for j in range(n)]
    if caps:f += [tuple(reversed(range(n))),tuple(range((l-1)*n,l*n))]
    return mesh(name,[v for row in rows for v in row],f,material,group,sub)
def loft(name,rows,material,group='Outfit',n=40,sub=1):
    return rings(name,[[(x+rx*sin(j*tau/n),y-ry*cos(j*tau/n),z) for j in range(n)] for z,x,y,rx,ry in rows],material,group,sub)
def ball(name,center,radii,material,group='Outfit',n=24,m=16):
    x,y,z=center;a,b,c=radii
    rows=[]
    for i in range(m+1):
        t=(i/m-.5)*(pi-.02)
        rows.append((z+c*sin(t),x,y,a*cos(t),b*cos(t)))
    return loft(name,rows,material,group,n,0)
def tube(name,points,radii,material,group='Outfit',n=8,sub=1):
    pts=list(map(Vector,points));rows=[];u=None
    for i,p in enumerate(pts):
        t=(pts[min(len(pts)-1,i+1)]-pts[max(0,i-1)]).normalized()
        if u is None or abs(t.dot(u))>.997:u=t.orthogonal()
        v=t.cross(u).normalized();u=v.cross(t).normalized()
        r=float(radii) if isinstance(radii,(int,float)) else radii[i]
        rows.append([p+(u*cos(j*tau/n)+v*sin(j*tau/n))*r for j in range(n)])
    return rings(name,rows,material,group,sub)
def smooth(v,a,b):
    t=min(1,max(0,(v-a)/(b-a)))
    return t*t*(3-2*t)
def bell(x,s):return exp(-(x/s)**2)
def interp(rows,z):
    if z<=rows[0][0]:return rows[0][1:]
    for i,b in enumerate(rows[1:]):
        if z<=b[0]:
            a=rows[i];h=b[0]-a[0];t=(z-a[0])/h
            l=rows[max(i-1,0)];r=rows[min(i+2,len(rows)-1)]
            return tuple(a[k]+(b[k]-a[k])*t*t*(3-2*t)+h*t*(1-t)*((1-t)*(b[k]-l[k])/(b[0]-l[0])-t*(r[k]-a[k])/(r[0]-a[0])) for k in range(1,len(a)))
    return rows[-1][1:]
