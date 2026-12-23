# Fits Roxy's Rthro-cut garments onto Brenda's body (offline). python3 fit.py Name ... -> out/<Name>.npz and out/<Name>.json
import sys,os,json; sys.path.insert(0,'/home/user/lab')
from glb import *; import numpy as np, scipy.sparse as sp
from scipy.spatial import cKDTree
from scipy.interpolate import PchipInterpolator as PC
K='/home/user/roxy/clothes-kit/3d/'; OUT='/home/user/lab/out'; os.makedirs(OUT,exist_ok=True)
S=0.25                      # metres a stud, for thickness and folds
D=np.pi/3                   # her arms hang this far below the T in the pose the clothes are fitted in
def nrm(v): return v/np.maximum(1e-12,np.linalg.norm(v,axis=-1,keepdims=True))
def weld(P,tol=1e-4):
    k=np.round(P/tol).astype(np.int64); _,first,inv=np.unique(k,axis=0,return_index=True,return_inverse=True); return first,inv.reshape(-1)
def vnormals(P,T):
    a,b,c=P[T[:,0]],P[T[:,1]],P[T[:,2]]; fn=np.cross(b-a,c-a); N=np.zeros_like(P)
    for i in range(3): np.add.at(N,T[:,i],fn)
    return nrm(N)
def graph(n,T):
    e=np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); e=np.concatenate([e,e[:,::-1]]); A=sp.csr_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(n,n)); A.data[:]=1
    d=np.asarray(A.sum(1)).ravel(); return sp.diags(1/np.maximum(1,d))@A
def rotz(a): c,s=np.cos(a),np.sin(a); return np.array([[c,-s,0],[s,c,0],[0,0,1.]])
# ---------- her body, in the fitting pose ----------
SL=dict(Hips=-52,Waist=47,Bust=7,Belly=-26,FootSize=100,FootLength=145,FootWidth=14,FootHeight=-46,ToeLength=100,Ankle=59,Calf=-39,Thigh=-35)
def influences(sl):
    f={}
    for k,v in sl.items():
        if k=='Hips': f['Hips']=max(0,v)/100; f['HipsSlim']=max(0,-v)/125
        elif k=='Bust': f['Bust']=max(0,v)/100; f['BustFlat']=max(0,-v)/100
        else: f[k]=v/100
    return f
class Body:
    def __init__(s,sl=SL):
        B=G('/home/user/grugdigital/character/brenda/body.glb'); b=B.prim(0,0); s.W=B.worlds(); sk=B.j['skins'][0]['joints']; s.names=[B.j['nodes'][i]['name'] for i in sk]
        s.jp={B.j['nodes'][i]['name']:s.W[i][:3,3] for i in sk}; s.mn=B.j['meshes'][0]['extras']['targetNames']; s.raw=b
        P=b['POSITION'].astype(float).copy()
        for k,v in influences(sl).items():
            if v: P+=v*b['targets'][s.mn.index(k)]['POSITION']
        s.rest=P; vis=b['TEXCOORD_1'][:,0]<(530-2)/540; T=b['idx']; s.vis=vis; T=T[vis[T].all(1)]; s.T=T
        s.J=b['JOINTS_0'].astype(int); s.w=b['WEIGHTS_0'].astype(float); s.w/=s.w.sum(1,keepdims=True)
        s.F=np.stack([s.fitM(n) for n in s.names]); s.P=s.pose(P,s.J,s.w)
        f,inv=weld(s.rest); s.first,s.inv=f,inv; Tw=inv[T]; N=vnormals(s.P[f],Tw); s.N=N[inv]
        ln=np.array(s.names); W=np.zeros((len(P),len(ln))); np.add.at(W,(np.arange(len(P))[:,None],s.J),s.w); s.Wd=W
        isx=lambda pat:np.array([any(q in n for q in pat) for n in ln]); 
        s.arm=W[:,isx(['upper_arm','lower_arm','hand'])].sum(1); s.hand=W[:,isx(['hand'])].sum(1); s.sho=W[:,isx(['shoulder'])].sum(1); s.leg=W[:,isx(['leg','foot','toes'])].sum(1); s.neck=W[:,isx(['neck','head'])].sum(1)
        # dense samples of the surface
        rng=np.random.default_rng(1); a,b_,c=s.P[T[:,0]],s.P[T[:,1]],s.P[T[:,2]]; ar=np.linalg.norm(np.cross(b_-a,c-a),axis=1); cnt=np.maximum(6,(ar/ar.sum()*160000).astype(int)); s.ti=np.repeat(np.arange(len(T)),cnt)
        u=rng.random((len(s.ti),2)); fl=u.sum(1)>1; u[fl]=1-u[fl]; s.bc=np.stack([1-u.sum(1),u[:,0],u[:,1]],1); tv=T[s.ti]; I=lambda X:(X[tv]*s.bc.reshape(len(tv),3,*([1]*(X.ndim-1)))).sum(1); s.I=I
        s.sp=I(s.P); s.sn=nrm(I(s.N)); s.sarm=I(s.arm); s.shand=I(s.hand); s.ssho=I(s.sho); s.sleg=I(s.leg); s.sneck=I(s.neck); s.sw=I(W); s.sx=s.sp[:,0]
    def fitM(s,n):
        M=np.eye(4)
        if any(q in n for q in('upper_arm','lower_arm','hand')):
            sg=1 if n.endswith('.L') else -1; o=s.jp['upper_arm.'+n[-1]]; R=rotz(-sg*D); M[:3,:3]=R; M[:3,3]=o-R@o
        return M
    def blend(s,J,w): return (s.F[J]*w[...,None,None]).sum(1)
    def pose(s,P,J,w): M=s.blend(J,w); return np.einsum('nij,nj->ni',M[:,:3,:3],P)+M[:,:3,3]
    def unpose(s,P,J,w): M=s.blend(J,w); return np.einsum('nij,nj->ni',np.linalg.inv(M[:,:3,:3]),P-M[:,:3,3])
class Near:   # nearest skin, looked for only among the parts a vertex belongs to
    def __init__(s,B,cls,sets):
        s.B=B; s.cls=cls; s.ix={}; s.tr={}
        for k,m in sets.items():
            ii=np.flatnonzero(m); s.ix[k]=ii; s.tr[k]=cKDTree(B.sp[ii])
    def __call__(s,X):
        o=np.zeros(len(X),int)
        for k in s.ix:
            m=s.cls==k
            if m.any(): o[m]=s.ix[k][s.tr[k].query(X[m])[1]]
        return o
# ---------- Roxy's mannequin, only to read how far each piece stands off the body ----------
R=G(K+'roblox-files/Body_Rthro.glb'); rb=R.prim(); RW=R.worlds(); rj=[R.j['nodes'][i]['name'] for i in R.j['skins'][0]['joints']]; RJ={R.j['nodes'][i]['name']:RW[i][:3,3] for i in R.j['skins'][0]['joints']}
TOPS=['TShirt','LongSleeveTee','Polo','PlaidShirt','Sweater','Hoodie']; JACKETS=['BikerJacket','Blazer','BomberJacket','DenimJacket','PufferJacket','TrackJacket','VarsityJacket']
BOTTOMS=['Jeans','CargoPants','CarpenterPants','Chinos','Joggers','LeatherPants','Shorts','SportShorts','Skirt']
def rth_offsets(P):
    Pb=rb['POSITION'].astype(float); T=rb['idx']; f,inv=weld(Pb); N=vnormals(Pb[f],inv[T])[inv]; a,b,c=[Pb[T[:,i]] for i in range(3)]; rng=np.random.default_rng(2)
    ti=np.repeat(np.arange(len(T)),12); u=rng.random((len(ti),2)); fl=u.sum(1)>1; u[fl]=1-u[fl]; bc=np.stack([1-u.sum(1),u[:,0],u[:,1]],1); q=(Pb[T[ti]]*bc[...,None]).sum(1); n=nrm((N[T[ti]]*bc[...,None]).sum(1))
    d,i=cKDTree(q).query(P); return np.einsum('ij,ij->i',P-q[i],n[i]),n[i]
CFG={ # hang: how much the waist is bridged between bust and hem; k: thickness; base: least distance from skin (m)
 'top':dict(hang=.45,k=.9,base=.007),'jacket':dict(hang=.7,k=1.0,base=.012),'bottom':dict(hang=0,k=.8,base=.005)}
PER={'TShirt':dict(hang=.4),'LongSleeveTee':dict(hang=.3,k=.8),'Polo':dict(hang=.4),'Hoodie':dict(hang=.6),'Sweater':dict(hang=.55),'PufferJacket':dict(hang=.75),'Blazer':dict(hang=.45),'BikerJacket':dict(hang=.5)}
B=Body()
def rays(O,Dn,P,T,tmax,tmin=1e-3,chunk=400):   # for each ray: a bool matrix-free test; gives hit distance (inf: none) and the triangle
    v0=P[T[:,0]]; e1=P[T[:,1]]-v0; e2=P[T[:,2]]-v0; best=np.full(len(O),np.inf); tri=np.full(len(O),-1)
    for s0 in range(0,len(O),chunk):
        o=O[s0:s0+chunk,None]; d=Dn[s0:s0+chunk,None]; h=np.cross(d,e2[None]); a=(e1[None]*h).sum(-1); f=1/np.where(abs(a)<1e-12,1e-12,a); q0=o-v0[None]; u=f*(q0*h).sum(-1); q=np.cross(q0,e1[None]); v=f*(d*q).sum(-1); t=f*(e2[None]*q).sum(-1)
        ok=(abs(a)>1e-12)&(u>=-1e-6)&(v>=-1e-6)&(u+v<=1+1e-6)&(t>tmin)&(t<tmax); t=np.where(ok,t,np.inf); k=t.argmin(1); m=t[np.arange(len(k)),k]; best[s0:s0+chunk]=m; tri[s0:s0+chunk]=np.where(np.isfinite(m),k,-1)
    return best,tri
def outer(name,P,T,UV):
    # the lining goes (the outside is drawn from both sides). Her painter gives the lining small copies in the picture
    # (0.3 of the size), so an island of triangles with few texels a square metre is lining
    from scipy.sparse.csgraph import connected_components
    A=sp.csr_matrix((np.ones(len(T)*2),(np.r_[T[:,0],T[:,1]],np.r_[T[:,1],T[:,2]])),(len(P),len(P))); _,l=connected_components(A,False); isl=l[T[:,0]]
    a3=np.linalg.norm(np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]),axis=1); e=UV[T[:,1]]-UV[T[:,0]]; f=UV[T[:,2]]-UV[T[:,0]]; a2=abs(e[:,0]*f[:,1]-e[:,1]*f[:,0])
    n=l.max()+1; big=np.bincount(isl,minlength=n)>=6; d=np.bincount(isl,a2,n)/np.maximum(1e-9,np.bincount(isl,a3,n)); sz=np.bincount(isl,a3,n); cn=np.bincount(isl,minlength=n); ref=np.sort(d[cn>200])[-2]; lin=((d<ref*.35)&(cn>40))[isl]
    return T[~lin]
def fit(name,verbose=True):
    kind='top' if name in TOPS else 'jacket' if name in JACKETS else 'bottom'; C={**CFG[kind],**PER.get(name,{})}
    g=G(f'{K}garments/{name}_Rthro.glb'); q=g.prim(); P0=q['POSITION'].astype(float); T0=q['idx']; T0=outer(name,P0,T0,q['TEXCOORD_0']); gj=[g.j['nodes'][i]['name'] for i in g.j['skins'][0]['joints']]
    used=np.unique(T0); rm=np.full(len(P0),-1); rm[used]=np.arange(len(used)); P0=P0[used]; T0=rm[T0]; q={k:(v[used] if k in('NORMAL','TEXCOORD_0','JOINTS_0','WEIGHTS_0') else v) for k,v in q.items()}
    first,inv=weld(P0,2e-4); P=P0[first]; T=inv[T0]; ok=(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2]); n=len(P); L=graph(n,T[ok])
    w=np.zeros((n,len(gj))); np.add.at(w,(np.arange(n)[:,None],q['JOINTS_0'][first].astype(int)),q['WEIGHTS_0'][first].astype(float)); w/=w.sum(1,keepdims=True)
    W={k:w[:,i] for i,k in enumerate(gj)}; h=rth_offsets(P)[0]
    # ----- 1. the warp: each part onto hers
    if kind!='bottom':
        for sd in('Left','Right'):
            for p in('UpperLeg','LowerLeg','Foot'): W['LowerTorso']=W['LowerTorso']+W[sd+p]; W[sd+p]=np.zeros(n)
    if kind=='bottom': ty=PC([-1.2,-.52,-.242,.139,.6],[.60,.745,.89,1.065,1.2])
    else: ty=PC([-.9,-.33,.3,1.02,1.401,1.75,2.1],[.80,.965,1.12,1.38,1.45,1.515,1.59])
    zc=PC([.7,.9,1.05,1.17,1.3,1.45,1.6],[-.04,-.04,-.02,.0,.03,.0,.0]); X=np.zeros_like(P); TW=np.zeros(n)
    tw=W['LowerTorso']+W['UpperTorso']+W['Head']; y=ty(np.clip(P[:,1],-1.2,2.1)); rz=PC([-1,0,.6,1,1.5,2],[0,0,.03,-.03,-.09,-.1])
    X+=tw[:,None]*np.stack([P[:,0]*S,y,(P[:,2]-rz(P[:,1]))*S+zc(np.clip(y,.7,1.6))],1)
    for sd,sg in(('Left',1),('Right',-1)):
        s='L' if sg>0 else 'R'; a,b,c=[RJ[sd+k] for k in('UpperArm','LowerArm','Hand')]; 
        A=B.pose(np.stack([B.jp['upper_arm.'+s],B.jp['lower_arm.'+s],np.array([sg*.742,1.445,0])]),np.full((3,4),B.names.index('upper_arm.'+s)),np.tile([1.,0,0,0],(3,1)))
        for (p0,p1),(q0,q1),wt in(((a,b),(A[0],A[1]),W[sd+'UpperArm']),((b,c),(A[1],A[2]),W[sd+'LowerArm']+W[sd+'Hand'])):
            d0=nrm(p1-p0); d1=nrm(q1-q0); t=(P-p0)@d0; off=P-p0-t[:,None]*d0; v=np.cross(d0,d1); cs=d0@d1; Vx=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); Ro=np.eye(3)+Vx+Vx@Vx/(1+cs)
            X+=wt[:,None]*(q0+(t*np.linalg.norm(q1-q0)/np.linalg.norm(p1-p0))[:,None]*d1+(off@Ro.T)*S)
        hip,kn,an=[RJ[sd+k] for k in('UpperLeg','LowerLeg','Foot')]; wt=W[sd+'UpperLeg']+W[sd+'LowerLeg']+W[sd+'Foot']; ly=PC([-3.4,-3.12,-1.571,-.52,-.242,.3],[.03,.105,.479,.745,.89,1.1])
        yl=ly(np.clip(P[:,1],-3.4,.3)); cx=np.interp(P[:,1],[-3.3,-2.3,-1.571,-.55],[.335,.33,.31,.33]); cz=np.interp(P[:,1],[-3.1,-2.4,-1.571,-.5],[-.16,-.17,-.03,-.01]); bx=np.interp(yl,[.1,.3,.479,.65,.85],[.146,.145,.142,.155,.165]); bz=np.interp(yl,[.1,.3,.479,.65,.85],[-.01,-.015,.0,-.025,-.045])
        X+=wt[:,None]*np.stack([sg*bx+(P[:,0]-sg*cx)*S,yl,bz+(P[:,2]-cz)*S],1)
    # ----- 2. where each vertex may look for skin
    wa={s:W[sd+'UpperArm']+W[sd+'LowerArm']+W[sd+'Hand'] for sd,s in(('Left','L'),('Right','R'))}; wl={s:W[sd+'UpperLeg']+W[sd+'LowerLeg']+W[sd+'Foot'] for sd,s in(('Left','L'),('Right','R'))}
    cls=np.full(n,'T   ',object); nohand=B.shand<.3; sets={}
    side={'L':B.sx>0,'R':B.sx<0}
    for s in 'LR':
        cls[wa[s]>.3]='S'+s; cls[wa[s]>.75]='A'+s
        if kind=='bottom' and name!='Skirt': cls[wl[s]>.45]='G'+s
        sets['A'+s]=(B.sarm>.45)&side[s]&nohand; sets['S'+s]=((B.sarm>.2)|(B.ssho>.2)|(B.sleg<.3))&side[s]&nohand; sets['G'+s]=((B.sleg>.35)|(B.sp[:,1]<1.0))&side[s]&(B.sarm<.2)
    cls=np.array([c.strip() for c in cls]); sets['T']=(B.sarm<.35)&nohand
    near=Near(B,cls,sets)
    # ----- 3. push every vertex to its distance off the skin, moving the cloth as one soft sheet
    tgt=np.maximum(C['base'],h*S*C['k']+C['base']*.5); 
    def step(X,smooth,oneside=False,amt=1.0):
        i=near(X); d=X-B.sp[i]; nn=B.sn[i]; sd=np.einsum('ij,ij->i',d,nn); e=tgt-sd
        # far from the surface sideways (past an edge of the search set): trust it less
        lat=np.linalg.norm(d-sd[:,None]*nn,axis=1); conf=np.exp(-(lat/.03)**2)
        if oneside: e=np.maximum(0,np.minimum(tgt,C['base'])-sd)
        dirn=nn.copy(); dirn[flat,1]=0; dirn=nrm(dirn); e=e/np.maximum(.45,np.einsum('ij,ij->i',dirn,nn))     # round her middle the cloth moves straight out, so a hem stays level
        V=(e*conf)[:,None]*dirn*amt; c=conf.copy()
        for _ in range(smooth): V=.5*V+.5*(L@V); c=.5*c+.5*(L@c)
        return X+V/np.maximum(.15,c)[:,None], sd
    if kind!='bottom': X=inflate(X,cls,tgt)
    flat=(cls=='T')&((X[:,1]<1.14) if kind!='bottom' else (X[:,1]>.86)); flat|=(name=='Skirt')
    for it,sm in enumerate([60]*6+[40]*8+[25]*8+[12]*10+[6]*10): X,sd=step(X,sm,amt=.8)
    for _ in range(3): X=X+.5*((L@X)-X)*(.35)
    if C['hang'] or name=='Skirt': X=hang(X,cls,C['hang'],name)
    # legs keep to their own side
    for s,sg in(('L',1),('R',-1)):
        m=cls=='G'+s; low=m&(X[:,1]<.74); X[low,0]=sg*np.maximum(sg*X[low,0],.004)
    for _ in range(12): X,sd=step(X,2,oneside=True)
    for _ in range(8): X=under(X,T,ok,cls,C['base'],L)
    sd=np.einsum('ij,ij->i',X-B.sp[near(X)],B.sn[near(X)])
    # ----- 4. bone weights and the skin each vertex follows
    i=near(X); Wg=B.sw[i].copy()
    for _ in range(8 if kind!='jacket' else 12): Wg=.4*Wg+.6*(L@Wg)
    ln=B.names; ix=lambda k:ln.index(k)
    if name=='Skirt':   # hangs from the hips; front and back follow both thighs, the sides the nearer
        t=np.clip((X[:,1]-.62)/(1.0-.62),0,1); t=t*t*(3-2*t); u=np.clip(X[:,0]/.09*.5+.5,0,1); u=u*u*(3-2*u); Wg[:]=0; Wg[:,ix('hips')]=.25+.75*t; Wg[:,ix('upper_leg.L')]=(1-Wg[:,ix('hips')])*u; Wg[:,ix('upper_leg.R')]=(1-Wg[:,ix('hips')])*(1-u)
    if kind!='bottom':   # the hem of a top rides the hips and spine, not a thigh
        for s in 'LR': Wg[:,ix('hips')]+=.75*Wg[:,ix('upper_leg.'+s)]; Wg[:,ix('upper_leg.'+s)]*=.25
        for s in 'LR': Wg[:,ix('lower_arm.'+s)]+=Wg[:,ix('hand.'+s)]; Wg[:,ix('hand.'+s)]=0
        Wg[:,ix('chest')]+=.6*Wg[:,ix('neck')]; Wg[:,ix('neck')]*=.4
    J=np.argsort(-Wg,1)[:,:4]; w4=np.take_along_axis(Wg,J,1); w4/=w4.sum(1,keepdims=True)
    rest=B.unpose(X,J,w4); bt=B.T[B.ti[i]]; bb=B.bc[i]
    np.savez(f'{OUT}/{name}.npz',X=X,rest=rest,J=J,w=w4,bt=bt,bb=bb,inv=inv,T=T0,uv=q['TEXCOORD_0'],tgt=tgt,h=h,cls=cls,sd=sd,nrm0=q['NORMAL'])
    if verbose: print(name,kind,'verts',n,'/',len(P0),'tris',len(T0),'gap mm: min %.1f  5%% %.1f  median %.1f'%(sd.min()*1e3,np.percentile(sd,5)*1e3,np.median(sd)*1e3),'y %.3f..%.3f'%(X[:,1].min(),X[:,1].max()))
def inflate(X,cls,tgt,cz=.02):
    # start from outside her: round her middle, no vertex begins inside what she reaches at its height and angle
    NY,NA=60,72; m=(B.sarm<.3)&(B.sneck<.5)&(B.sp[:,1]>.8)&(B.sp[:,1]<1.44); p=B.sp[m]; ys=np.linspace(.8,1.44,NY); E=np.zeros((NY,NA)); a=np.arctan2(p[:,0],p[:,2]-cz); r=np.hypot(p[:,0],p[:,2]-cz)
    np.maximum.at(E,(np.clip(((p[:,1]-.8)/.64*NY).astype(int),0,NY-1),((a+np.pi)/(2*np.pi)*NA).astype(int)%NA),r)
    F=E.copy()
    for d in(-2,-1,1,2): F=np.maximum(F,np.roll(E,d,1)*.99); 
    G_=F.copy(); G_[1:]=np.maximum(G_[1:],F[:-1]); G_[:-1]=np.maximum(G_[:-1],F[1:]); E=G_
    for _ in range(2): E=.5*E+.25*(np.roll(E,1,1)+np.roll(E,-1,1))
    a=np.arctan2(X[:,0],X[:,2]-cz); r=np.hypot(X[:,0],X[:,2]-cz); e=E[np.clip(((X[:,1]-.8)/.64*NY).astype(int),0,NY-1),((a+np.pi)/(2*np.pi)*NA).astype(int)%NA]
    t=(cls=='T')&(X[:,1]<1.42); fade=np.clip((1.44-X[:,1])/.06,0,1); r2=np.where(t,r+fade*np.maximum(0,e+tgt-r),r); Y=X.copy(); Y[:,0]=np.sin(a)*r2; Y[:,2]=cz+np.cos(a)*r2; return Y
def under(X,T,ok,cls,gap,L):
    # the other way round: every bit of skin close under a triangle is under it by the gap (big triangles over a round part)
    Tk=T[ok]; bcs=np.array([[1/3,1/3,1/3],[.6,.2,.2],[.2,.6,.2],[.2,.2,.6],[.45,.45,.1],[.1,.45,.45],[.45,.1,.45]]); GP=np.einsum('kj,njd->nkd',bcs,X[Tk]).reshape(-1,3); GN=np.repeat(nrm(np.cross(X[Tk[:,1]]-X[Tk[:,0]],X[Tk[:,2]]-X[Tk[:,0]])),7,0); TI=np.repeat(np.arange(len(Tk)),7)
    S=np.arange(0,len(B.sp),5); arm=np.array([c[0] in 'A' for c in cls])[Tk].all(1)[TI]; Y=np.zeros(len(X))
    sl=np.array([c[0]=='S' for c in cls])[Tk].any(1)[TI]
    for a in(True,False):
        g=np.flatnonzero((arm==a)&~sl); m=S[(B.sarm[S]>.5) if a else (B.sarm[S]<.5)]; m=m[B.shand[m]<.2]
        if len(g)<10: continue
        d,k=cKDTree(GP[g]).query(B.sp[m],distance_upper_bound=.015); o=np.isfinite(d); m=m[o]; k=g[k[o]]; al=np.einsum('ij,ij->i',GN[k],B.sn[m]); o=al>.75; m=m[o]; k=k[o]; out=np.einsum('ij,ij->i',B.sp[m]-GP[k],GN[k])+gap*.6; o=(out>0)&(out<.016)
        for j in range(3): np.maximum.at(Y,Tk[TI[k[o]],j],out[o])
    N=vnormals(X,Tk); Z=Y.copy()
    for _ in range(3): Z=np.maximum(Y,L@Z)*1.0
    return X+N*np.minimum(Z,.008)[:,None]*.8
def hang(X,cls,k,name):
    # cloth bridges hollows: round her middle, each angle's reach at a height is at least a straight line between what is above and below
    m=np.isin(cls,['T','SL','SR']) if name!='Skirt' else np.ones(len(X),bool); cz=0.0; NA=48; ys=np.linspace(X[m,1].min(),X[m,1].max(),40); a=np.arctan2(X[:,0],X[:,2]-cz); r=np.hypot(X[:,0],X[:,2]-cz)
    E=np.full((40,NA),np.nan); yi=np.clip(np.searchsorted(ys,X[:,1])-1,0,39); ai=((a+np.pi)/(2*np.pi)*NA).astype(int)%NA; mm=m&(cls=='T') if name!='Skirt' else m
    for y_,a_,r_ in zip(yi[mm],ai[mm],r[mm]): E[y_,a_]=np.nanmax([E[y_,a_],r_])
    Hs=np.zeros((40,NA)); 
    for j in range(NA):
        c=E[:,j]; o=~np.isnan(c)
        if o.sum()<3: Hs[:,j]=0; continue
        yy=ys[o]; cc=c[o]
        if name=='Skirt':   # straight down from the widest point
            c2=np.interp(ys,yy,cc); hu=np.maximum.accumulate(c2[::-1])[::-1]; hu=c2+(hu-c2)*1.0
        else:   # upper hull over height
            hull=[]
            for p in zip(yy,cc):
                while len(hull)>=2 and (hull[-1][1]-hull[-2][1])*(p[0]-hull[-2][0])<=(p[1]-hull[-2][1])*(hull[-1][0]-hull[-2][0]): hull.pop()
                hull.append(p)
            hu=np.interp(ys,[p[0] for p in hull],[p[1] for p in hull])
        base=np.interp(ys,yy,cc); Hs[:,j]=np.maximum(0,hu-base)
    for _ in range(6): Hs=.5*Hs+.25*(np.roll(Hs,1,1)+np.roll(Hs,-1,1)); Hs[1:-1]=.5*Hs[1:-1]+.25*(Hs[2:]+Hs[:-2])
    fy=np.interp(X[:,1],ys,np.arange(40)); y0=np.clip(fy.astype(int),0,38); ty=fy-y0; fa=(a+np.pi)/(2*np.pi)*NA-.5; a0=np.floor(fa).astype(int); ta=fa-a0
    g=lambda i,j:Hs[i,j%NA]; add=(1-ty)*((1-ta)*g(y0,a0)+ta*g(y0,a0+1))+ty*((1-ta)*g(y0+1,a0)+ta*g(y0+1,a0+1)); kk=1.0 if name=='Skirt' else k
    f=np.where(m,1.0,0.0)*(np.where(cls=='T',1.0,.3) if name!='Skirt' else 1.0); add=add*kk*f; Y=X.copy(); Y[:,0]+=np.sin(a)*add; Y[:,2]+=np.cos(a)*add; return Y
if __name__=='__main__':
    for n in (sys.argv[1:] or TOPS+JACKETS+BOTTOMS): fit(n)
