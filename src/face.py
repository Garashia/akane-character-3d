"""Cross sections of the skull, parametric face and conformal ocular patches."""
from geom import *
# z, half breadth, front, rear (front is -Y). Head/body sheets averaged.
skull=[(145.1,.25,-8.52,-7.85),(145.4,1.56,-8.97,-5.86),(146.4,3.38,-9.25,-2.62),(147.7,4.89,-9.28,1.85),(149.6,6.12,-9.65,5.22),(152,7.2,-9.83,7.1),(154,7.61,-9.6,8.17),(156,7.71,-9.63,8.95),(158.5,7.83,-10.02,9.08),(161,7.77,-9.74,8.88),(163.4,7.1,-8.65,7.75),(165.5,5.38,-6.72,5.42),(167,2.84,-3.7,2.6),(167.48,.35,-1.03,-.1)]
def front(x,z,detail=True):
    w,f,b=interp(skull,z);q=min(1,abs(x)/w)
    rim=(1-q**2.28)**.5
    y=(b+f)*.5+(f-b)*rim*.5
    if detail:
        y-=1.93*bell(x,.68)*bell(z-152.15,.82)+.81*bell(x,.62)*bell(z-153.45,1.86)
        y-=.42*bell(x,1.)*bell(z-151.77,.44)
        y+=.41*bell(abs(x)-3.52,1.97)*bell(z-155.17,1.24)
        y-=.29*bell(abs(x)-3.95,2.04)*bell(z-152.73,1.61)
        y-=.42*bell(x,1.51)*bell(z-149.42,.68)
    return y
def base(fine=False):
    skin=mat('Skin • peach','#ffe1d1')
    rs=[];n=112
    for i in range(83):
        z=145.1+(167.48-145.1)*i/82
        w,f,b=interp(skull,z);row=[]
        for j in range(n):
            t=tau*j/n;x=w*sin(t)
            y=front(x,z,fine) if cos(t)>=0 else (b+f)*.5-(b-f)*.5*cos(t)
            row.append((x,y,z))
        rs.append(row)
    return rings('Head • contour',rs,skin,'Head',1)
def patch(name,grid,mt,g):
    k=len(grid[0])
    fs=[(i*k+j,i*k+j+1,(i+1)*k+j+1,(i+1)*k+j) for i in range(len(grid)-1) for j in range(k-1)]
    ob=mesh(name,[p for r in grid for p in r],fs,mt,g)
    if sum(p.normal.y for p in ob.data.polygons)>0:ob.data.flip_normals()
    return ob
def details():
    skin=mat('Skin • peach','#ffe1d1')
    shade=mat('Shell • inner','#e39989');ink=mat('Cilia','#351521',.8)
    lip=mat('Rosewood','#ce6b68'); lip2=mat('Peony','#f09788')
    shine=mat('Glint','#fffefd',.38);iris=mat('Garnet','#aa283b')
    whites=mat('Sclera','#fff8f5');ruby=mat('Vermilion','#f35d54');dark=mat('Wine','#611124')
    brow=mat('Brows','#743134'); silver=mat('Sterling','#d6ddea',.24,.8)
    jewel=mat('Moonstone','#c1e3f9',.18,.4)
    for s in (-1,1):
        suffix='.R' if s<0 else '.L'
        ball('Pinna'+suffix,(s*7.46,-.14,153.03),(1.01,1.11,2.04),skin,'Head')
        ball('Concha'+suffix,(s*7.9,-.83,153.19),(.47,.38,1.24),shade,'Head')
        tube('Helix'+suffix,[(s*x,y,z) for x,y,z in [(7.1,-1,153.8),(7.9,-1.08,155.1),(8.5,-.69,154.37),(8.54,-.74,153),(7.8,-.99,151.82)]],[.04,.2,.23,.13,.05],skin,'Head',8,2)
        ball('Stud'+suffix,(s*7.78,-.86,151.35),(.32,.32,.35),silver,'Jewels')
        for k in range(2):
            z0=150.64-k*.85
            tube('Filigree'+suffix+str(k),[(s*(7.78+.23*cos(a*.25)), -1.02+.15*cos(a*.25),z0+.55*sin(a*.25)) for a in range(27)],.066,silver,'Jewels',6,1)
        loft('Pendant'+suffix,[(z,s*7.78,-1,r,r) for z,r in [(147.14,.012),(147.72,.46),(148.03,.48),(149.4,.06)]],jewel,'Jewels',8,0)
        for j in (-1,1):
            tube('Cradle'+suffix+str(j),[(s*7.78+j*dx,-1.07,z) for dx,z in [(0,149.48),(.49,148.2),(.53,147.72),(0,147.08)]],.052,silver,'Jewels',6)
        # Eyelids and the eye artwork are curved in both axes, following the orbital rim.
        def limits(u):
            c=155.13+.22*u
            a=max(0,1-u*u)
            return c-.799*a**.83,c+.927*a**.67
        def pt(u,z,delta=0):
            x=s*(3.69+2.16*u)
            base=front(x,z)-.079-.355*max(0,1-u*u)*bell(z-155.19,1.07)
            return (x,base-delta,z)
        us=[-.999+i*1.998/36 for i in range(37)]
        grid=[[pt(u,limits(u)[0]+(limits(u)[1]-limits(u)[0])*v/12) for u in us] for v in range(13)]
        patch('Porcelain'+suffix,grid,whites,'Eyes')
        for label,rad,d,mt,zo,ox in [('Limbus',1.06,.038,dark,.11,-.056),('Iris',.914,.066,iris,.11,-.056),('Light',.73,.09,ruby,-.086,-.056),('Core',.565,.118,dark,.19,-.056),('Pupil',.391,.146,ink,.21,-.056),('Catch',.21,.19,shine,.42,-.056-s*.21),('Spark',.105,.18,shine,-.38,-.056+s*.20)]:
            grid=[]
            for i in range(11):
                a=-1.568+3.136*i/10;row=[]
                for j in range(21):
                    b=-1.564+3.128*j/20
                    u=ox+rad*sin(b)/2.16
                    lo,hi=limits(u)
                    z=min(hi-.019,max(lo+.019,155.13+zo+rad*sin(a)*cos(b)))
                    row.append(pt(u,z,d))
                grid.append(row)
            patch(label+suffix,grid,mt,'Eyes')
        for k in (0,1):
            pts=[pt(u,limits(u)[k],.155) for u in us]
            rr=[(.025+.064*((u+1)/2)**2 if not k else .055+.114*((u+1)/2)+.035*(1-u*u)) for u in us]
            if k:pts.extend([pt(1.1,155.44,.15),pt(1.22,155.72,.15)]);rr.extend([.093,.006])
            tube(('Upper' if k else 'Lower')+suffix,pts,rr,ink if k else brow,'Eyes',8,0)
        for j,u in enumerate([.62,.78,.9,.98]):
            z=limits(u)[1]
            tube('Eyelash'+str(j)+suffix,[pt(u,z,.15),pt(u+.125,z+.11,.22),pt(u+.22,z+.27,.3)],[.09,.065,.002],ink,'Eyes',6,0)
        line=[(s*x,front(s*x,z)-.087,z) for x,z in [(1.65,157.64),(2.3,157.66),(3.6,157.98),(4.8,158.17),(5.77,157.96),(6.32,157.66)]]
        tube('Arch'+suffix,line,[.039,.121,.136,.105,.071,.01],brow,'Brows',8,1)
        tube('Naris'+suffix,[(s*x,front(x,z)-.027,z) for x,z in [(.37,151.52),(.56,151.64),(.7,151.61)]],[.015,.057,.009],brow,'Head',6,1)
    for k,mt in enumerate([lip,ink,lip2]):
        grid=[]
        for j in range(6):
            row=[]
            for i in range(35):
                u=(i-17)/17.;x=u*1.34;w=1-u*u
                c=149.37-.15*u*u
                z0=[c+w*(.24+.1*bell(abs(u)-.32,.27)),c+.082*w,c-.097*w,c-.386*w][k]
                z1=[c+.082*w,c-.097*w,c-.386*w][k]
                z=z0+(z1-z0)*j/5
                row.append((x,front(x,z)-.058-w*(.056 if k==1 else (.073+.09*sin(j*pi/5))),z))
            grid.append(row)
        patch(['Lip • upper','Mouth','Lip • lower'][k],grid,mt,'Lips')
    ball('Lip glint',(-.19,front(.19,149.16)-.234,149.16),(.2,.019,.035),shine,'Lips',12,6)
