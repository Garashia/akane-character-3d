"""Scalp, swept bob, fringe and tapered face-framing locks."""
from geom import *
import random
def build():
    rng=random.Random(231)
    panels=[mat('Red velvet','#8a2035',.39),mat('Lacquer','#ac2b3c',.375),mat('Crimson','#a12439',.42),mat('Cinnabar','#bd3543',.42)]
    base=mat('Roots','#63182c',.53);shine=mat('Silk','#d74d54',.35)
    dark=mat('Parting','#791a30',.4)
    def lock(name,ps,ws,ns,mt,detail=0):
        keys=[(i,*p,ws[i]) for i,p in enumerate(ps)]
        def at(t):
            x,y,z,w=interp(keys,t*(len(ps)-1))
            return Vector((x,y,z)),max(.009,w)
        rs=[];details=[];n=10
        for j in range(25):
            t=j/24;p,w=at(t)
            d=(at(t+.0003)[0]-at(t-.0003)[0]).normalized()
            normal=Vector(ns(p) if callable(ns) else ns).normalized()
            b=d.cross(normal).normalized()
            a=b.cross(d).normalized()
            h=min(w*.47,.49)
            rs.append([p+b*(w*cos(tau*k/n))+a*(h*sin(tau*k/n)) for k in range(n)])
            details.append(p+b*(w*.23)+a*h*.976)
        ob=rings(name,rs,mt,'Hair',0)
        if detail:
            lo=5+rng.randint(0,2);hi=lo+6
            if detail>1:lo=3;hi=22
            tube(name+' • glint',details[lo:hi],[min(.054,.013+.041*sin(pi*j/(hi-lo-1))) for j in range(hi-lo)],shine if detail==1 else dark,'Hair',5,0)
    # Crown closes the gaps underneath individual ribbons
    def edge(t):
        return 162.45-6.2*smooth(abs(t),.55,1.4)-9.1*smooth(abs(t),1.48,2.65)
    def section(t,u):
        e=edge(t);a=u*acos((max(e,156.6)-156.6)/12.55)
        scale=1-.28*smooth(u,.87,1)*smooth(abs(t),1.46,2.1); x=9.92*sin(a)*sin(t)*scale; y=-11.41*sin(a)*cos(t)*scale
        return (x+.58*cos(a)**2,y-.45,156.6+12.55*cos(a)+min(0,e-156.6)*u**6)
    rings('Scalp • lining',[[section(j*2*pi/96-pi,u/26) for j in range(96)] for u in range(1,27)],base,'Hair',1,False)
    # Centre anchoring and tapered tips are intentionally non-symmetric.
    for i in range(29):
        t=1.085+i*(2*pi-2.17)/28
        if t>pi:t-=tau
        s=1 if t>=0 else -1;wave=rng.uniform(-.1,.1)
        u=abs(t);end=rng.uniform(143.65,147.1)+1.52*bell(u-1.1,.43)
        if u<1.53:end+=1.6
        path=[]
        for k,(r,z) in enumerate([(.006,169.36),(.31,168.98),(.61,167.45),(.85,164.7),(1.,161.25),(1.044,157.45),(1.012,153.75),(.945,151.15),(.851,148.39),(.777,end)]):
            f=k/9;theta=t+wave*sin(f*pi)+.106*cos(f*4.1+t*3)*sin(f*pi)
            if k>5 and u<1.64:theta+=s*(.18+.08*rng.random())*(k-5)/4
            r+=rng.uniform(-.02,.024)*sin(pi*f)
            x=.6*(1-r)+r*10.66*sin(theta);y=-r*(12.1 if cos(theta)>0 else 11.5)*cos(theta)-.5
            if k>=6:
                y+=max(0,2.95-(u-1.)*3.1)*((k-5)/4)
                if k==9:x+=rng.uniform(-1.52,1.5);y+=rng.uniform(-.6,.6)
            if k>=7 and u<1.4:z=max(z,end+(9-k)*1.28)
            path.append((x,y,z))
        lock('Bob.%02d'%i,path,[.16,.82,1.25,1.39,1.51,1.53,1.37,1.07,.71,.014],(sin(t),-cos(t),.25),rng.choice(panels[:3]),rng.choice([0,1,2]))
    # Each front lock is drawn in its own plane, leaving a triangular gap over her left eyebrow.
    for j,(endx,endz,bulge,w,r,mi) in enumerate([(-8.72,154.85,-3.35,1.05,0,1),(-7.15,155.4,-2.94,.9,.2,0),(-6.3,157.49,-2.48,.87,.51,2),(-3.94,157.36,-2.16,.84,.39,1),(-1.93,155.7,-2.04,.82,.47,3),(-.59,154.7,-1.55,1.24,.2,1),(.86,154.15,-1.22,.74,.76,2),(-1.09,154.25,1.19,.57,.85,1),(-.18,154.39,1.65,1.02,.08,2),(1.92,156.46,1.46,.77,.1,0),(5.91,156.74,1.42,1.0,-.1,3),(6.38,153.77,1.78,.79,.48,1),(7.02,151.62,2.1,.71,.2,2),(8.36,153.15,2.45,1.38,.05,1)]):
        path=[]
        for k in range(9):
            u=k/8;t=u*1.55
            x=.6+(endx-.6)*u**1.24+bulge*sin(pi*u)
            z=endz+(169.48-endz)*cos(u*pi/2)
            rr=sqrt(max(.025,1-((z-156.65)/13.22)**2))
            y=-.58-(12.02+r)*sqrt(max(.05*rr*rr,rr*rr-(x/11.5)**2))
            if k==0:y=-.65
            if k>5:y+=.38*(k-5)+.64*min(1,abs(x)/6.)*(k-5)
            if k>4 and abs(x)>4.9:y=max(y,-8.15+1.05*(abs(x)-5.55)-.81*max(0,z-156.65))
            path.append((x,y,z))
        lock('Fringe.%02d'%j,path,[.11,.52,w*.96,w*1.07,w,w*.91,w*.65,w*.38,.008],lambda p:(p.x*.087,-1,.3),panels[mi],1 if j%3==0 else 2)
    for s in (-1,1):
        for j in range(3):
            off=.43*j
            path=[(.6,-.57,169.44),(s*4.8,-4.65,167.8),(s*(7.67+off),-6.5,164.55),(s*(8.6+off),-6.92,160.44),(s*(8.6+off),-6.62,156.35),(s*(7.55+off),-6.59,152.7),(s*(5.4+j),-7.89+j*.68,151.04-1.21*j+.45*s)]
            lock('Temple.%d.%d'%(s,j),path,[.041,.87,1.22,1.02,.72,.43,.01],(s*.81,-.64,.2),panels[(1+j)%3],1 if j==1 else 0)
        for j in range(6):
            h=rng.uniform(143.55,151.8);v=1 if j%2==0 else -1
            a=rng.uniform(-6,5)
            path=[(s*2,-2,169.28),(s*rng.uniform(7.1,8.3),a,167.08),(s*rng.uniform(11,12),a-1,160),(s*(12+rng.uniform(-.75,1.3)),a-1.6,155),(s*rng.uniform(10.6,13.8),a,152),(s*rng.uniform(8.7,11.42),a+.47,h+1.5),(s*rng.uniform(8.15,11.74),a+.18,h)]
            tube('Wisp.%d.%d'%(s,j),path,[.012,.045,.082,.096,.069,.038,.006],panels[j%3],'Hair',6,2)
