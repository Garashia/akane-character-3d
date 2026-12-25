"""Indigo jeans and canvas trainers for Akane. Dimensions in centimetres.

A single connected trouser surface splits at a saddle in the inseam. Decorative
panels and stitches are fitted to the evaluated surface in rest space, before
the common skinning pass. No shrinkwrap modifier needs to remain live.
"""
import bpy
from math import sin, cos, pi, exp, copysign, sqrt
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from geom import mesh, mat, loft

TAU = 2*pi
D, S = 'Denim', 'Shoes'
def clamp(t): return max(0., min(1.,t))
def smooth(t):
    t=clamp(t)
    return t*t*(3-2*t)
def signpower(x, e): return copysign(abs(x)**e, x)

def grid(name, rows, material, group=D, sub=0, close=False, base=False, cap=False):
    m=len(rows[0])
    f=[(i*m+j, i*m+(j+1)%m, (i+1)*m+(j+1)%m, (i+1)*m+j)
       for i in range(len(rows)-1) for j in range(m if close else m-1)]
    if base: f.append(tuple(reversed(range(m))))
    if cap: f.append(tuple(range(m*(len(rows)-1), m*len(rows))))
    return mesh(name, [tuple(p) for r in rows for p in r],f,material,group,sub)

def trim(name, paths, radius, material, group=D, count=6):
    """Several round piping paths in one editable mesh."""
    verts=[]; faces=[]
    for path in paths:
        pts=[Vector(tuple(p)) for p in path]
        pts=[p for i,p in enumerate(pts) if not i or (p-pts[i-1]).length>1e-5]
        if len(pts)<2: continue
        u=None
        for j,p in enumerate(pts):
            t=(pts[min(len(pts)-1,j+1)] - pts[max(0,j-1)]).normalized()
            if u is None: u=t.orthogonal().normalized()
            v=t.cross(u).normalized()
            u=v.cross(t).normalized()
            start=len(verts)
            for k in range(count):
                a=TAU*k/count
                verts.append(tuple(p+radius*(u*cos(a)+v*sin(a))))
                if j:
                    p0=start+k; p1=start+(k+1)%count
                    faces.append((p0-count,p1-count,p1,p0))
    if faces: return mesh(name,verts,faces,material,group,0)

def surface(obj):
    dg=bpy.context.evaluated_depsgraph_get()
    dg.update()
    ob=obj.evaluated_get(dg)
    bvh=BVHTree.FromPolygons([tuple(v.co * 100) for v in ob.data.vertices],
                             [tuple(f.vertices) for f in ob.data.polygons])
    def fit(p,axis,off):
        hit,n,idx,d=bvh.ray_cast(p,axis,150)
        if hit is None: raise ValueError('Missed '+obj.name+' surface at '+str(p))
        if n.dot(Vector(axis))>0: n=-n
        return hit+n*off
    return fit

# Measured sections (z, medial x, lateral x, front y, back y). Extra rows
# around the folded knees and cuffs give the denim some compression relief.
SECTIONS=[
(11.6,5.37,12.46,-1.77,7.4),(11.8,5.22,12.6,-1.93,7.52),
(12.35,5.22,12.6,-1.98,7.48),(13.1,5.39,12.43,-1.84,7.24),
(13.55,5.17,12.55,-1.86,7.42),(14.1,5.22,12.43,-1.76,7.16),
(15,5.4,12.29,-1.49,7.27),(16.1,5.34,12.38,-1.54,7.35),
(17,5.18,12.46,-1.6,7.55),(17.64,5.37,12.3,-1.47,7.4),
(18.5,5.3,12.4,-1.48,7.5),(21.3,5.3,12.46,-1.43,7.51),
(24.3,5.29,12.65,-1.42,7.78),(27.2,5.09,13,-1.7,8.12),
(30.1,4.78,13.37,-2,8.38),(33,4.44,13.58,-2.33,8.66),
(35.8,4.15,13.91,-2.56,8.92),(38.7,3.64,14.23,-2.91,9.01),
(41.5,3.32,14.36,-3.2,8.99),(44.4,3.3,14.18,-3.34,8.29),
(47,3.49,13.74,-3.62,7.63),(48.6,3.4,13.22,-3.99,7.06),
(49.4,3.07,13.15,-4.18,6.96),(50,3.19,12.8,-4.09,6.71),
(50.5,2.73,12.86,-4.67,6.85),(51.3,2.66,12.4,-4.93,5.91),
(51.9,2.51,12.61,-5.16,6.21),(52.56,2.56,12.34,-5.26,5.53),
(53.3,2.4,12.44,-5.71,5.92),(54,2.29,12.27,-5.94,5.28),
(54.76,2.04,12.5,-6.23,5.58),(55.45,2.17,12.2,-6.26,5.26),
(56.2,2.03,12.47,-6.37,5.51),(57.63,1.94,12.23,-6.55,5.01),
(59.6,1.91,12.28,-6.88,4.88),(61.75,1.84,12.56,-7.52,4.89),
(64.68,1.57,13.17,-8.38,5.25),(67.5,1.48,13.78,-8.98,5.75),
(70.4,1.26,14.27,-9.55,6.07),(73.3,.98,14.98,-10.29,6.35),
(76.2,.75,15.67,-10.95,6.62),(79.2,.48,16.15,-11.31,6.74),
(81.2,.36,16.52,-11.57,6.89),(83.35,.34,16.75,-11.8,6.92),
(84.9,.3,16.86,-11.8,7.27),(86.4,.24,16.9,-11.78,8.16),
(87.25,.13,16.92,-11.75,8.6),(87.65,0,16.92,-11.73,8.73),
(88.36,0,16.9,-11.71,9.01),(89.3,0,16.87,-11.75,9.27),
(90.7,0,16.73,-11.87,9.45),(92.1,0,16.51,-11.98,9.5),
(93.7,0,16.11,-12,9.35),(94.8,0,15.8,-11.88,9.22),
(95.4,0,15.57,-11.63,9.03),(97.8,0,14.49,-10.47,8.36),
(98.2,0,14.31,-10.22,8.15)]

def denim(blue):
    verts=[]; faces=[]; join={}; N=48; Q=36
    for s in (-1,1):
        old=[]
        # Turn each cuff inward, leaving the ankle separate from its sleeve.
        for z,rx,ry in [(12.08,3.12,4.02),(11.64,3.14,4.05),
                        (11.52,3.2,4.15),(11.52,3.45,4.48)]:
            row=[]
            for j in range(N):
                t=TAU*(j-Q/2)/N
                row.append(len(verts))
                verts.append((s*(8.905+rx*cos(t)),2.805+ry*sin(t),z))
            if old:
                for j in range(N):
                    k=(j+1)%N
                    quad=old[j],old[k],row[k],row[j]
                    faces.append(quad if s==1 else quad[::-1])
            old=row
        for i,(z,inn,out,f,b) in enumerate(SECTIONS):
            hip=z>=87.65
            w=.5*(out-inn); cy=.5*(b+f); dep=.5*(b-f)
            row=[]
            for j in range(Q+1 if z>87.65 else N):
                t=TAU*(j-Q/2)/N
                center=(hip and (j==0 or j>=Q))
                if center and s==1:
                    row.append(join[i,j])
                    continue
                x=inn+w*(1+cos(t))
                y=cy+dep*sin(t)
                # Transition pair of thigh loops to a common pelvis loop.
                if j<=Q:
                    phi=pi*(j/Q-.5)
                    k=smooth((z-82.7)/4.95)
                    u=smooth((z-87.65)/8.55)
                    c=(cos(t)+.70710678)/1.70710678
                    x=(1-k)*x+k*(inn+(out-inn)*c)
                    x+=u*(out*signpower(cos(phi),.91)-x)
                    v=smooth((z-87.65)/5.5)*(.62 if phi>0 else 1.)
                    y+=v*(cy+dep*signpower(sin(phi),.96)-y)
                    # The waistband tucks inside the shirt. The saddle folds
                    # progressively into a single smooth elliptical section.
                    if center: x=0
                    if z>87.65:
                        if phi<0: y-=.62*sin(pi*v)*sin(phi)**4
                        q=smooth((z-88.2)/5.5)
                        r=smooth((z-91)/4.5)
                        edge=(1 if phi>0 else -1)*sqrt(max(0.,1-(x/out)**2))
                        y=(1-q)*y+q*(-1.2+(dep-.09*r)*edge)
                        x-=.08*r*(x/out)
                else:
                    k=smooth((z-82.5)/5.15)
                    arc=2*(j-Q)/(N-Q)-1
                    x=(1-k)*x+k*inn
                    y=(1-k)*y+k*(cy-dep*arc*.70710678)
                # Folds are deliberately shallow, keeping the measured silhouette.
                knee=exp(-((z-52.2)/3.8)**2)
                ankle=exp(-((z-15.2)/2.15)**2)
                fold=(knee+ankle)*sin(z*3.7+.6*s+.92*cos(t))*sin(t)**2*.26
                y+=fold*sin(t)
                zz=z+(.65*knee+.58*ankle)*cos(t)*sin(t+.4*s)+(.10*knee+.15*ankle)*s
                if center: join[i,j]=len(verts)
                row.append(len(verts))
                verts.append((s*x,y,zz))
            if old:
                for j in range(Q if z>87.65 else N):
                    k=(j+1)%N
                    q=(old[j],old[k],row[k],row[j])
                    faces.append(q if s==1 else q[::-1])
            old=row
    return mesh('Jeans • fitted indigo',verts,faces,blue,D,1)

def details(pants, blue2, seam, yarn):
    fit=surface(pants)
    ridges=[]; stitches=[]; gaps=[]
    for s in (-1,1):
        side='.L' if s>0 else '.R'
        def back(u,v,h=.12):
            xx=(3.8+u*10.45)*(1-v)+(4.38+u*9.05)*v
            zz=(94.95-1.0*u)*(1-v)+(86.42+2.17*abs(2*u-1))*v
            return fit((s*xx,30,zz),(0,-1,0),h)
        seq=[i/12 for i in range(13)]
        grid('Patch pocket'+side,[[back(u,v) for u in seq] for v in seq],blue2,D,0)
        # Trim paths are parameterized independently for an even folded margin.
        def border(d,h):
            return ([back(d,v*(1-d),h) for v in seq]+
                    [back(d+u*(1-2*d),1-d,h) for u in seq]+
                    [back(1-d,v*(1-d),h) for v in reversed(seq)])
        ridges.extend([border(0,.11), [back(u,0,.11) for u in seq]])
        stitches.extend([border(.024,.165),border(.055,.165),[back(u,.09,.164) for u in seq]])
        # Scoop of hip pocket.
        for dz in (0,.27):
            stitches.append([fit((s*(7.3+8.38*u),-30,95.37-4.85*u**.64+dz),(0,1,0),.058) for u in seq])
        # French seam down each outer leg. Keep enough samples at knee and cuff.
        for dy in (-.21,0,.21):
            path=[]
            for i,(z,inn,out,f,b) in enumerate(SECTIONS[:-1]):
                zz2,ii,oo,ff,bb=SECTIONS[i+1]
                for u in [0,.5]:
                    zz=z*(1-u)+zz2*u
                    yy=.5*((f+b)*(1-u)+(ff+bb)*u) + dy - .4 + .85*smooth((zz-54)/28)
                    path.append(fit((s*32,yy,max(11.91,zz)),(-s,0,0),.018 if dy else .002))
            (stitches if dy else gaps).append(path)
        # Hem. Project radially around each separated ankle.
        for zz in [11.96,12.38]:
            loop=[]
            for i in range(55):
                a=TAU*i/54; xx=cos(a); yy=sin(a)
                loop.append(fit((s*(8.9+6.1*xx),2.82+6.1*yy,zz),(-s*xx,-yy,0),.042))
            stitches.append(loop)
        # Back rise seam.
        stitches.append([fit((s*.35,30,87.94+i*.34),(0,-1,0),.084) for i in range(29)])
    gaps.append([fit((0,-30,88.0+i*.3),(0,1,0),.056) for i in range(30)])
    stitches.append([fit((.15+2.35*min(1,i*.108)**.48,-30,88.04+i*.272),(0,1,0),.073) for i in range(32)])
    trim('Jeans • pocket welts',ridges,.113,seam)
    trim('Jeans • rise & side welts',gaps,.097,seam)
    trim('Jeans • ochre topstitching',stitches,.036,yarn,count=5)

def trainer(side, skin, ivory, sole, tread, welt, cord, eyelet):
    s=1 if side=='.L' else -1
    cx=8.9
    loft('Ankle'+side,
         [(7.55,s*cx,2.5,2.84,3.85),(9.4,s*cx,2.65,2.99,3.84),
          (10.6,s*cx,2.75,3,3.87),(11.7,s*cx,2.8,2.93,3.84),
          (13.4,s*cx,2.87,3.08,3.88),(14.5,s*cx,2.9,3.17,3.97)],
          skin,'SkinLegs',28,1)
    def ring(z,f,b,w,shaping,tilt,tilt2,n=48):
        row=[]
        for i in range(n):
            a=i*TAU/n
            # heel and toe are round but broader than a simple ellipse
            fy=signpower(cos(a),.80)
            fx=signpower(sin(a),.66)
            y=f*(1+fy)/2+b*(1-fy)/2
            t=clamp((1-y)/12.)
            width=w*(1+shaping*(.091*t-.027*fy-.083*exp(-((y+.25)/4)**2)))
            x=cx+.41*t+width*fx
            zz=z+tilt*clamp((-y-10)/6)**2+tilt2*cos(2*a)
            row.append((s*x,y,zz))
        return row
    # Chamfered outsole and raised foxing.
    grid('Outsole'+side,[ring(z,f,b,w,1,.85,0) for z,f,b,w in [
        (0,-15.97,8.13,4.67),(.03,-16.15,8.35,4.83),(.11,-16.28,8.46,4.90),
        (.28,-16.31,8.49,4.91),(.35,-16.22,8.42,4.85)]],tread,S,0,True,True,True)
    grid('Rubber • midsole'+side,[ring(z,f,b,w,1,.74,0) for z,f,b,w in [
        (.3,-16.2,8.4,4.83),(.38,-16.36,8.56,4.99),
        (.58,-16.42,8.6,5.03),(1.3,-16.43,8.59,5.03),
        (2.26,-16.39,8.51,4.98),(2.48,-16.31,8.48,4.94),
        (2.56,-16.23,8.37,4.82),(2.59,-15.9,8.05,4.62)]],
        sole,S,0,True,False,True)
    bead=ring(2.18,-16.38,8.53,5.0,1,.74,0)
    trim('Foxing • line'+side,[bead+bead[:1]],.047,welt,S,6)
    sections=[
        (2.28,-16.03,8.25,4.8,1,.74,0),(3.15,-16,8.2,4.77,1,.45,0),
        (4.35,-15.8,8.16,4.72,1,.27,0),(5.42,-15.15,8.09,4.63,1,.05,0),
        (6.07,-13.87,8.03,4.55,1,0,0),(6.42,-11.83,8,4.48,1,0,0),
        (6.9,-9.28,7.95,4.41,.9,0,0),(7.32,-7.58,7.90,4.21,.7,0,0),
        (8.26,-5.76,7.78,4.06,.42,0,0),(9,-4.14,7.67,3.94,.1,0,.28),
        (9.57,-2.91,7.52,3.75,0,0,.64),(9.76,-2.52,7.39,3.57,0,0,.67),
        (9.7,-2.06,7.16,3.33,0,0,.62),(9.32,-1.54,6.78,3.12,0,0,.51),
        (8.56,-.94,6.42,2.84,0,0,.32),(8.05,-.68,6.21,2.6,0,0,.3)]
    upper=grid('Sneaker • upper'+side,[ring(*r) for r in sections],ivory,S,1,True,False,True)
    fit=surface(upper)
    def top(x,y,h=.08):return fit((s*(cx+.41*clamp((1-y)/12.)+x),y,18),(0,0,-1),h)
    lines=[]
    for a in (-1,1):
        flanks=[]
        for j in range(13):
            v=j/12
            flanks.append([top(a*(1.6+.16*v+1.43*u/3),-10.14+7.4*v+1.8*(u/3)*v,.082) for u in range(4)])
        grid(('Vamp outer' if a==1 else 'Vamp inner')+side,flanks,sole,S,0)
        lines+=[[r[t] for r in flanks] for t in (0,-1)]+[flanks[0]]
        # Sweep along the side and back of the heel.
        flank=lambda y,z:fit((s*(cx+10*a),y,z),(-a*s,0,0),.06)
        lines.append([flank(-7.48+.42*sin(u*pi),2.63+3.9*u) for u in [i/9 for i in range(10)]])
        lines.append([flank(2.36+4*u,2.58+4.79*u**.65) for u in [i/10 for i in range(11)]])
        lines.append([flank(-1.08+1.88*u,5.08+3.34*u) for u in [i/9 for i in range(10)]])
        lines.append([flank(-6.96+2.5*u,2.63+2.93*u) for u in [i/9 for i in range(10)]])
        lines.append([fit((s*(cx+a*.81),15,2.58+7.42*i/12),(0,-1,0),.068) for i in range(13)])
    toe=[top(-3.79+7.58*u,-10.62+.78*(2*u-1)**2,.068) for u in [i/20 for i in range(21)]]
    lines.append(toe)
    trim('Sneaker • panel seams'+side,lines,.047,welt,S,5)
    rows=[-9.68,-8.38,-7.1,-5.87,-4.67,-3.56]
    def xpos(y): return 2.08+.22*(y+9.68)/6.12
    eyes=[]
    for y in rows:
        for a in (-1,1):
            eyes.append([top(a*xpos(y)+.26*cos(k*TAU/10),y+.25*sin(k*TAU/10),.195)
                          for k in range(11)])
    trim('Sneaker • eyelets'+side,eyes,.069,eyelet,S,5)
    laces=[]
    for j in range(len(rows)):
        for a in ((1,-1) if j else (1,)):
            path=[]
            y0=rows[max(j-1,0)];y1=rows[j]
            for k in range(13):
                t=k/12
                x=a*((1-t)*xpos(y0)-t*xpos(y1))
                y=y0*(1-t)+y1*t
                h=.215+sin(pi*t)*(.33 if a>0 and j else .07)
                path.append(top(x,y,h))
            laces.append(path)
    trim('Sneaker • cross laces'+side,laces,.128,cord,S,7)

def build():
    blue=mat('Indigo | Denim','#2C344E',.81)
    blue2=mat('Indigo | Pockets','#323B54',.79)
    seam=mat('Indigo | Seam','#20263B',.85)
    yarn=mat('Indigo | Topstitch','#A17B5A',.78)
    pants=denim(blue)
    details(pants,blue2,seam,yarn)
    skin=mat('Skin • peach','#ffe1d1',.65)
    ivory=mat('Sneaker | Leather','#F3EEEC',.66)
    sole=mat('Sneaker | Sole','#FDFBF9',.8)
    tread=mat('Sneaker | Tread','#CBC2C3',.89)
    welt=mat('Sneaker | Piping','#BBABAB',.84)
    cord=mat('Sneaker | Cord','#FFFEFA',.78)
    eyelet=mat('Sneaker | Eyelets','#ABA1A2',.43,.5)
    for side in ('.L','.R'):
        trainer(side,skin,ivory,sole,tread,welt,cord,eyelet)
