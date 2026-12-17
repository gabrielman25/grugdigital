"""Bakes a whole theme at once: every piece shares one 1024 sheet, and edges that meet a neighbour are left flat so joins vanish."""
import numpy as np, cv2, rectpack
from blocks import B,TILES
from bake import Build,shape,face_tile,JOIN,D,F,K,CK,vec,rects,TEX,PX,R
def tidy(w):
    """a whole face: keep which of its four sides run on, so faces that look the same share their pixels"""
    o=np.ones_like(w); u,d,l,r=(w[:3,3:-3].mean()>.5,w[-3:,3:-3].mean()>.5,w[3:-3,:3].mean()>.5,w[3:-3,-3:].mean()>.5)
    if not u: o[:3]=0
    if not d: o[-3:]=0
    if not l: o[:,:3]=0
    if not r: o[:,-3:]=0
    return o
def collect(M):
    real=[(c,v,0) for c,v in M.c.items() if v[1] not in('cross','ladder','crop','rail')]; ghost=[(c,v,1) for c,v in getattr(M,'ghost',{}).items() if v[1] not in('cross','ladder','crop','rail')]
    thin=[(c,v) for c,v in M.c.items() if v[1] in('cross','ladder','crop','rail')]+[(c,(v[2],'cross','pot','y')) for c,v in M.c.items() if v[1]=='pot' and v[2] in B]
    allc={**getattr(M,'ghost',{}),**M.c}; C=np.array(list(M.c)); lo=C.min(0)-2; hi=C.max(0)+3; G=np.zeros((hi-lo)*16,np.int16); S_=np.zeros((hi-lo)*16,bool); info=[None]
    for (x,y,z),(b,sh,f,ax),gh in real+ghost:
        def nb(d):
            q=allc.get((x+D[d][0],y,z+D[d][2])); return bool(q) and f!='x' and q[2]!='x' and (q[1] in JOIN or q[1]=='cube') and not q[0].endswith('leaves')
        if not gh: info.append((b,f,ax))
        o=(np.array((x,y,z))-lo)*16
        for a in ([(a2,a1,a0,b2,b1,b0) for a0,a1,a2,b0,b1,b2 in shape(sh,f,nb)] if sh=='gate' and ax=='z' else shape(sh,f,nb)):
            sl=tuple(slice(o[i]+a[i],o[i]+a[i+3]) for i in range(3)); S_[sl]=True
            if not gh: G[sl]=len(info)-1
    isl={}; faces=[]; th=[]
    for f,(n,ns,t,ts,b,bs) in F.items():
        O=np.transpose(G,(n,b,t))[::ns,::bs,::ts]; Q=np.transpose(S_,(n,b,t))[::ns,::bs,::ts]; N=vec(n,ns);Tv=vec(t,ts);Bv=vec(b,bs); org=np.array([lo[i]*16 if s>0 else -hi[i]*16 for i,s in ((n,ns),(b,bs),(t,ts))],float)
        vis=(O[:-1]>0)&(O[1:]==0)
        for k in np.nonzero(vis.any((1,2)))[0]:
            v=vis[k]; s=Q[k]; H,W=v.shape
            for cy in range(16,H-16,16):
                for cx in range(16,W-16,16):
                    m=v[cy:cy+16,cx:cx+16]
                    if not m.any(): continue
                    idx=O[k][cy:cy+16,cx:cx+16]; bid=int(idx[m][0]); bl,fr,ax=info[bid]; m=m&(idx==bid); tl,rot=face_tile(bl,f,fr,ax)
                    ys,xs=np.nonzero(m); x0,y0,x1,y1=xs.min(),ys.min(),xs.max()+1,ys.max()+1; win=s[cy+y0-3:cy+y1+3,cx+x0-3:cx+x1+3]; win=tidy(win) if getattr(M,'simple',0) and win.shape==(22,22) else win; key=(tl,rot,x0,y0,x1,y1,win.tobytes(),B[bl]['emis'],B[bl]['rough'])
                    if key not in isl: isl[key]=dict(w=int(x1-x0),h=int(y1-y0),x0=x0,y0=y0,win=win.astype(float),tl=tl,rot=rot,e=B[bl]['emis'],r=B[bl]['rough'])
                    for q in rects(m[y0:y1,x0:x1]): faces.append((key,org[0]+k+1,org[1]+cy+y0,org[2]+cx+x0,*q,N,Tv,Bv))
    for (x,y,z),(b,sh,f,ax) in thin:
        c,m=TILES[B[b]['cross']]; mm=m[::-1]; ys,xs=np.nonzero(mm); x0,y0,x1,y1=xs.min(),ys.min(),xs.max()+1,ys.max()+1; key=('thin',b)
        isl[key]=dict(w=int(x1-x0),h=int(y1-y0),x0=x0,y0=y0,win=None,tl=B[b]['cross'],rot=0,e=B[b]['emis'],r=B[b]['rough'])
        p=np.array((x,y,z),float)*16; q=.5**.5; u_=M.c.get((x,y-1,z)); p[1]+=5 if f=='pot' else 0
        if sh=='rail':
            o=p+np.array((0,1,16)) ; t=np.array((1.,0,0)); u=np.array((0,0,-1.))
            if ax=='x': o=p+np.array((0,1,0)); t=np.array((0,0,1.)); u=np.array((1.,0,0))
            for q_ in rects(mm[y0:y1,x0:x1]): th.append((key,o+t*x0+u*y0,t,1,*q_,u))
            continue
        if sh=='ladder': n_=.8; planes=[(p+np.array({'n':(16,0,n_),'s':(0,0,16-n_),'w':(n_,0,0),'e':(16-n_,0,16)}[f]),np.array({'n':(-1,0,0),'s':(1,0,0),'w':(0,0,1),'e':(0,0,-1)}[f],float))]
        else: planes=[(p+np.array((8-8*q,0,8-8*q)),np.array((q,0,q))),(p+np.array((8-8*q,0,8+8*q)),np.array((q,0,-q)))]
        for o,t in planes:
            for sg in (1,-1):
                for q_ in rects(mm[y0:y1,x0:x1]): th.append((key,o+t*x0,t,sg,*q_,np.array((0,1.,0))))
    return dict(M=M,isl=isl,faces=faces,th=th)
def sheet(cols,gap=8):
    """gap: the least space between two faces on the sheet, in texels"""
    isl={}
    for c in cols:
        for k,v in c['isl'].items(): isl.setdefault(k,v)
    ks=list(isl)
    for S in (16,14,12,10,8,7,6,5,4):
        g=max(2,-(-gap//S)); pk=rectpack.newPacker(rotation=False,sort_algo=rectpack.SORT_SSIDE); n=TEX//S
        for i,k in enumerate(ks): pk.add_rect(isl[k]['w']+g,isl[k]['h']+g,i)
        pk.add_bin(n,n); pk.pack(); Rr=pk.rect_list()
        if len(Rr)==len(ks): break
    else: return dict(S=0)
    mp=np.zeros((TEX,TEX,9),np.float32); ok=np.zeros((TEX,TEX),np.uint8); up=lambda a: np.repeat(np.repeat(a,S,0),S,1)
    def km(cnt,n): x=3+(np.arange(n*S)+.5)/S; d=x[:,None]-np.arange(cnt)[None]; return CK(d,R)-CK(d-1,R),K(d,R)-K(d-1,R)
    for _,X,Y,_w,_h,i in Rr:
        q=isl[ks[i]]; w,h=q['w'],q['h']; q['px'],q['py']=X*S+g//2*S,Y*S+g//2*S; col,m=TILES[q['tl']]
        if q['rot']: col=np.rot90(col);m=np.rot90(m)
        cr=lambda a: a[::-1][q['y0']:q['y0']+h,q['x0']:q['x0']+w]
        if q['win'] is None: a=b=np.zeros((h*S,w*S)); mk=up(cr(m))
        else: Ku,Du=km(w+6,w); Kv,Dv=km(h+6,h); W_=q['win']; gn=np.maximum(Kv@W_@Ku.T*K(0.,R),1e-4); a=-(Kv@W_@Du.T)*.5/gn; b=-(Dv@W_@Ku.T)*.5/gn; mk=np.ones((h*S,w*S),bool)
        il=1/np.sqrt(1+a*a+b*b); blk=np.dstack([up(cr(col)),a*il,b*il,il,np.full_like(il,q['r']),np.zeros_like(il),np.full_like(il,q['e'])])[::-1]; mk=mk[::-1]; yy=TEX-q['py']-h*S
        mp[yy:yy+h*S,q['px']:q['px']+w*S][mk]=blk[mk]; ok[yy:yy+h*S,q['px']:q['px']+w*S][mk]=1
    _,lab=cv2.distanceTransformWithLabels(1-ok,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); yy,xx=np.nonzero(ok); lut=np.zeros((lab.max()+1,2),int); lut[lab[yy,xx]]=np.stack([yy,xx],1); j=lut[lab]; mp=mp[j[...,0],j[...,1]]
    u8=lambda a:np.clip(np.round(a*255),0,255).astype(np.uint8); T=dict(ALB=u8(mp[...,:3]),NOR=u8(mp[...,3:6]*.5+.5),RGH=u8(mp[...,6]),MET=u8(mp[...,7]))
    if mp[...,8].max()>.01: T['EMI']=u8(mp[...,8])
    return dict(isl=isl,S=S,tex=T,n=len(ks),use=float(ok.mean()))
def mesh(c,sh,centre):
    """centre: the middle of the piece's footprint in blocks (x, z); it becomes the origin"""
    isl,S=sh['isl'],sh['S']; V=[];NN=[];TT=[];UV=[];I=[]; pts=set(); P=lambda fc,u,v: fc[1]*fc[8]+(fc[2]+v)*fc[10]+(fc[3]+u)*fc[9]
    for fc in c['faces']:
        x,y,w,h=fc[4:8]
        for u,v in ((x,y),(x+w,y),(x,y+h),(x+w,y+h)): pts.add(tuple(P(fc,u,v).astype(int)))
    uv=lambda q,u,v: [(q['px']+u*S)/TEX,1-(q['py']+v*S)/TEX]
    for fc in c['faces']:
        q=isl[fc[0]]; x,y,w,h=fc[4:8]; e=[]
        for (ax,ay),(dx,dy),L in (((x,y),(1,0),w),((x+w,y),(0,1),h),((x+w,y+h),(-1,0),w),((x,y+h),(0,-1),h)):
            for s in range(L):
                u,v=ax+dx*s,ay+dy*s
                if s==0 or tuple(P(fc,u,v).astype(int)) in pts: e.append((u,v))
        if len(e)>4: e.append((x+w/2,y+h/2))
        b=len(V)
        for u,v in e: V.append(P(fc,u,v));NN.append(fc[8]);TT.append([*fc[9],1]);UV.append(uv(q,u,v))
        if len(e)==4: I+=[b,b+1,b+2,b,b+2,b+3]
        else: n=len(e)-1; I+=[z for a in range(n) for z in (b+n,b+a,b+(a+1)%n)]
    for key,o,t,sg,rx,ry,rw,rh,up in c['th']:
        q=isl[key]; nr=np.cross(t,up)*sg; b=len(V)
        for u,v in ((rx,ry),(rx+rw,ry),(rx+rw,ry+rh),(rx,ry+rh)): V.append(o+t*u+up*v+nr*.02);NN.append(nr);TT.append([*t,sg]);UV.append(uv(q,u,v))
        I+=[b,b+1,b+2,b,b+2,b+3] if sg>0 else [b,b+2,b+1,b,b+3,b+2]
    V=np.array(V,float)-np.array((centre[0]*16,0,centre[1]*16)); V=(V*PX).astype(np.float32); V[np.abs(V)<1e-5]=0
    return dict(V=V,N=np.array(NN,np.float32),T=np.array(TT,np.float32),UV=np.array(UV,np.float32),I=np.array(I,np.uint32),tris=len(I)//3)

