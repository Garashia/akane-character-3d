"""Tailored cotton shell, foundation, motion targets, arms and articulated digits."""
from geom import *
# z, width radius, forward distance, back distance
shape=[(94,16.78,12.75,10.35),(98,15.88,12.18,9.72),(103,13.8,12.56,6.98),
       (108,11.24,12.54,5.13),(112.1,10.43,12.15,4.9),(116.4,11.02,12.24,4.65),
       (119.4,12.04,12.38,5.32),(123.6,13.51,12.42,5.69),(127,13.87,11.73,6.13),
       (130.8,13.98,10.22,6.42),(134.8,14.59,8.39,6.25),(136.31,14.28,7.37,5.9),
       (137.6,12.22,6.43,5.57),(138.7,8.16,6.25,5.03),(139.12,5.52,6.04,4.75)]
def cloth(z,t,inside=False):
    w,front,back=interp(shape,z)
    c=cos(t);x=w*sin(t)
    y=(back-front)/2-(front+back)*c/2
    # broad, tensioned bridge with separate side lobes
    lift=exp(-abs((z-125.43)/7.31)**2.45)
    h=max(0,c)
    y-=h**.88*lift*(3.98+3.82*bell((abs(x)-6.68),5.58))
    x+=1.17*sin(t)*lift*h**.95
    if inside:
        k=1-.26*smooth(z,132,137)
        return x*.902*k,(y+1.15)*.86*k-1.15,z
    detail=smooth(z,98,100)*smooth(z,138,135)
    f=abs(sin(t));u=z-.69*x
    fold=.29*sin(z*1.35+4.1*f+.27*x)*bell(z-102.4,4.01)+.14*cos(u*1.64)*bell(z-108,3.43)
    fold+=.28*bell(z-114+abs(x)*.45,1.2)-.24*bell(z-115+abs(x)*.45,.75)
    fold+= (.205*sin((z-.87*abs(x))*2.08)*bell(z-128.6,4.38)+.13*sin(.98*z+2.2*f))*f**2
    fold+=.12*sin(z*1.66+f*3.8)*bell(z-117,2.9)
    fold*=detail
    return (x+sin(t)*fold,y-c*fold,z-smooth(z,136.15,139.12)*1.6*h**3)
def liftpoint(p,s):
    x,y,z=p
    k=smooth(z,105,120)*smooth(z,136.5,127)*smooth(y,-3,-12.3)*smooth(s*x,-5.3,5.8)
    return x,y-.29*k,z+3.82*k
def key(o,name,fn):
    if not o.data.shape_keys:o.shape_key_add(name='Basis',from_mix=False)
    k=o.shape_key_add(name=name,from_mix=False)
    for v,w in zip(o.data.vertices,k.data):
        w.co=Vector(fn(v.co*100))*.01
    return k
def build():
    skin=mat('Skin • peach','#ffe1d1')
    tee=mat('Cotton','#fcf9ff',.89);hem=mat('Rib knit','#e9e5f1',.84)
    thread=mat('Piping','#d9d2dd',.85)
    n=84
    def shell(name,zs,mt,group,inside=False,delta=0):
        rows=[]
        for z in zs:
            row=[]
            for j in range(n):
                t=tau*j/n;x,y,u=cloth(z,t,inside)
                row.append((x+delta*sin(t),y-delta*cos(t),u))
            rows.append(row)
        return rings(name,rows,mt,group,0,False)
    shirt=shell('Tee • body',[94+45.12*i/88 for i in range(89)],tee,'Outfit')
    under=shell('Torso • foundation',[95+41.55*i/55 for i in range(56)],skin,'Body',True)
    for side,tag in [(1,'L'),(-1,'R')]:
        for ob in (shirt,under):key(ob,'Lift_'+tag,lambda p:liftpoint(p,side))
    for z,d in [(94.24,.45),(95.13,.13),(138.63,.68)]:
        shell('Tee • rib %.2f'%z,[z-d/2,z,z+d/2],hem if d>.2 else thread,'Outfit',False,.055)
    # Tapering neckline, inside the cutaway of the tee.
    loft('Neck',[(135.9,0,-.63,6.38,6.49),(137.1,0,-.61,6.18,5.92),(139.12,0,-.64,5.29,5.44),(140.88,0,-.61,4.01,4.18),(143.15,0,-.67,3.51,3.9),(146,0,-.83,3.47,4.24),(148.65,0,-1.26,4.07,5.39),(151,0,-1.43,4.4,5.4)],skin,'Body',48,2)
    for s in (-1,1):
        suf='.L' if s>0 else '.R'
        armshape=[(87.5,30.1,-.47,.63,2.58),(88.2,30.1,-.47,1.24,3.04),(90.87,29.48,-.72,1.54,3.58),(93.07,28.43,-.7,1.74,3.19),
        (95.88,27.68,-.33,1.78,2.73),(98,26.37,-.19,1.93,2.6),(101,24.53,-.04,2.47,2.96),
        (105.1,21.93,.08,3.33,3.41),(108.12,20.21,.28,3.54,3.48),(110.55,19,.52,3.13,3.3),(112.48,18.22,.65,2.96,3.07),
        (114.9,17.52,.5,3.23,3.51),(119,16.15,.25,3.41,3.82),(123,14.93,.12,3.68,4.11),(127.5,13.62,.36,3.81,4.18),(131.38,12.94,.21,3.56,4.23),(134,12.3,0,2.93,3.47),(135,12,0,.7,1.82)]
        loft('Arm'+suf,[(z,s*x,y,w,h) for z,x,y,w,h in armshape],skin,'Arms',32,2)
        # Individual relaxed fingers, palm facing thigh, thumb anterior.
        for j,(length,y) in enumerate([(8.76,-2.88),(9.42,-1.07),(8.73,.64),(6.91,2.15)]):
            r=[.84,.87,.79,.65][j];z0=89.-.48*max(0,j-1)
            rows=[]
            for v,th in [(0,.76),(.13,1.),(.33,.84),(.48,.87),(.57,.8),(.75,.71),(.9,.64),(.98,.46),(1,.07)]:
                x=29.96+v*3.31-1.62*v*v-.25*j+.39*sin(v*pi)
                rows.append((z0-v*length,s*x,y+(j-1.5)*v*.36,r*th,r*th))
            loft('Finger%d'%j+suf,rows[::-1],skin,'Arms',12,1)
        tube('Thumb'+suf,[(s*x,y,z) for x,y,z in [(28.85,-2.1,92.65),(28.35,-3.1,91),(28.16,-3.83,89.3),(28.11,-4.56,87.8),(28.26,-4.85,86.11),(28.4,-4.89,85.82)]],[.89,1.31,1.14,1.05,.81,.15],skin,'Arms',12,2)
        def cap(z,x,r,h,offset):
            return [(s*(x+r*sin(tau*i/40)),.07-h*cos(tau*i/40),z-offset*sin(tau*i/40)) for i in range(40)]
        rows=[(123.44,15.19,4.63,5.26,1.27),(123.6,15.19,4.68,5.31,1.27),(125.15,14.73,4.55,5.24,1.27),(129,13.5,4.49,5.38,.96),(132.87,12.65,4.39,5.28,.67),(135.17,12.17,4.09,4.95,.45),(137.14,11.71,2.93,3.69,.4),(137.43,11.38,1.16,2.25,.1)]
        rings('Tee • sleeve'+suf,[cap(*v) for v in rows],tee,'Sleeves',2,False)
        rings('Tee • welt'+suf,[cap(123.43+k,15.2-.27*k,4.71-.085*k,5.33-.06*k,1.27) for k in [0,.16,.62,.72]],hem,'Sleeves',1,False)
