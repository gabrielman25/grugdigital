import bpy, bmesh, sys, math, mathutils
from mathutils import Vector
bpy.ops.wm.open_mainfile(filepath='/home/claude/work/c644389c-cheep.blend')
CAP_BUST, CAP_BELLY, CAP_HIPS = 1.5, 1.5, 0.5   # bone scale max, bone scale max, fraction of BIGGERHIPS
arm=bpy.data.objects['Armature']; cube=bpy.data.objects['Cube']; me=cube.data
# mesh carries a 1.2x object scale; bake it so mesh coords == bone coords
for o in bpy.data.objects: o.select_set(False)
cube.select_set(True); bpy.context.view_layer.objects.active=cube
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
for o in list(bpy.data.objects):
    if o.type=='CAMERA' or o.name in ('ChocolateEgg','EggBasket','MarshmallowCheepYellow','Martini'): bpy.data.objects.remove(o)   # body only
# modifiers: drop outline solidify + dead armature (outline is redone in three.js)
for m in list(cube.modifiers):
    if m.type=='SOLIDIFY' or (m.type=='ARMATURE' and m.object is None): cube.modifiers.remove(m)
me.materials[0]=bpy.data.materials['Nekkid']
if len(me.materials)>1: me.materials.pop(index=1)

HEAD={'head','eye.L','eye.R','jaw','beak.000','beak.001','beak.002'}|{f'ear.{s}.{i:03d}' for s in 'LR' for i in range(5)}
gname={g.index:g.name for g in cube.vertex_groups}
ARMG={'upper_arm.L','lower_arm.L','hand.L','upper_arm.R','lower_arm.R','hand.R'}

ELBOW, WRIST, TIP = 0.545, 0.992, 1.085
NEWFORE = 0.27                       # human forearm for ~1.85 m total height
KF = NEWFORE/(WRIST-ELBOW); NWRIST = ELBOW+NEWFORE
def remap(ax):
    if ax<=ELBOW: return ax
    if ax<=WRIST: return ELBOW+(ax-ELBOW)*KF
    return NWRIST+(ax-WRIST)*0.3     # squash pointed wing tip into the wrist (hidden by ball)

bm=bmesh.new(); bm.from_mesh(me)
dl=bm.verts.layers.deform.active; shp=list(bm.verts.layers.shape.items()); uvl=bm.loops.layers.uv.active
# 1) delete head
kill=[]
for v in bm.verts:
    w=v[dl]
    if not w: continue
    dom=max(w.items(), key=lambda t:t[1])[0]
    if gname[dom] in HEAD: kill.append(v)
print("deleting head verts:",len(kill))
TAIL={f'Tail.{i:03d}' for i in range(5)}
tk=[]
for v in bm.verts:
    w=v[dl]
    if w and gname[max(w.items(), key=lambda t:t[1])[0]] in TAIL: tk.append(v)
print("deleting tail verts:",len(tk))
bmesh.ops.delete(bm, geom=kill+tk, context='VERTS')
tb=[e for e in bm.edges if e.is_boundary and all(0.85<vv.co.z<1.35 and vv.co.y>0.0 and abs(vv.co.x)<0.25 for vv in e.verts)]
print("tail boundary edges:",len(tb))
for f in bmesh.ops.holes_fill(bm, edges=tb, sides=0)['faces']: f.material_index=0
# cap neck hole(s)
bnd=[e for e in bm.edges if e.is_boundary and all(vv.co.z>1.5 and abs(vv.co.x)<0.25 for vv in e.verts)]
print("neck boundary edges:",len(bnd))
res=bmesh.ops.holes_fill(bm, edges=bnd, sides=0)
for f in res['faces']: f.material_index=0; f.smooth=False
# 1b) thin the wing-shaped forearm down to a round human forearm (uses original x, before shortening)
ZC=1.445
R_ELBOW, R_WRIST = 0.050, 0.038
armv=[]
for v in bm.verts:
    w=v[dl]
    if not w: continue
    if sum(val for gi,val in w.items() if gname[gi] in ARMG)>=0.5 and abs(v.co.x)>0.45: armv.append(v)
basis_co={v:v.co.copy() for v in armv}
import math as _m
def smooth_center(v, sigma=0.04):
    # gaussian-smoothed arm-axis centre (y) along x, same side only -> no slice-to-slice kinks
    bx=basis_co[v].x; sw=sy=0.0
    for u in armv:
        q=basis_co[u]
        if (q.x>0)!=(bx>0): continue
        w=_m.exp(-((q.x-bx)/sigma)**2); sw+=w; sy+=w*q.y
    return sy/sw
cen={v:smooth_center(v) for v in armv}
n_thin=0
for v in armv:
    ax=abs(basis_co[v].x)
    t=min(1,max(0,(ax-0.50)/0.12)); t=t*t*(3-2*t)
    if t<=0: continue
    u=min(1,max(0,(ax-ELBOW)/(WRIST-ELBOW))); r=R_ELBOW+(R_WRIST-R_ELBOW)*u
    cy=cen[v]; d=_m.hypot(basis_co[v].y-cy, basis_co[v].z-ZC)
    kr=r/d if d>1e-5 else 1.0         # every forearm vertex lands on a round tube of radius r
    def g(p, cy=cy, kr=kr, t=t):
        p=p.copy()
        ny=(p.y-cy)*kr; nz=ZC+(p.z-ZC)*kr
        p.y=p.y+t*(ny-p.y); p.z=p.z+t*(nz-p.z); return p
    v.co=g(v.co)
    for nm,L in shp: v[L]=g(v[L])
    n_thin+=1
print("forearm verts thinned:",n_thin)
# 2) arms
n_arm=0
for v in bm.verts:
    w=v[dl]
    if not w: continue
    aw=sum(val for gi,val in w.items() if gname[gi] in ARMG)
    if aw<0.5 or abs(v.co.x)<=ELBOW: continue
    s=1 if v.co.x>0 else -1
    d=s*remap(abs(v.co.x))-v.co.x
    v.co.x+=d
    for nm,L in shp: v[L].x+=d
    n_arm+=1
print("arm verts remapped:",n_arm, "new wrist x:",NWRIST)
# 2b) human neck: bird neck is ~0.34 wide x 0.31 deep; target ~0.15 x 0.15,
#     back pulled forward most, blending into a trapezius slope at the shoulders
NECK_Z0, NECK_Z1 = 1.455, 1.56          # blend start (shoulders) -> full effect
SX, SY, Y0, CY = 0.44, 0.45, 0.025, -0.03
def sstep(a,b,x):
    t=min(1,max(0,(x-a)/(b-a))); return t*t*(3-2*t)
n_neck=0
for v in bm.verts:
    w=v[dl]
    if not w: continue
    aw=sum(val for gi,val in w.items() if gname[gi] in ARMG)
    if aw>0.3 or abs(v.co.x)>0.26: continue
    t=sstep(NECK_Z0,NECK_Z1,v.co.z)
    if t<=0: continue
    def f(p):
        p=p.copy()
        p.x=p.x*(1-t*(1-SX))
        p.y=p.y+t*((CY+(p.y-Y0)*SY)-p.y)
        return p
    v.co=f(v.co)
    for nm,L in shp: v[L]=f(v[L])
    n_neck+=1
print("neck verts reshaped:",n_neck)
# 3) ball hands — UVs point at a skin pixel that is plain skin in every outfit
SKIN_UV=(float(sys.argv[-2]), float(sys.argv[-1]))
R=0.06*1.6     # default hand = 1.6x the original ball
for s,bone in ((1,'hand.L'),(-1,'hand.R')):
    gi=cube.vertex_groups[bone].index
    c=Vector((s*NWRIST,0.0,1.445))          # centred on the wrist end so it overlaps the forearm
    r=bmesh.ops.create_uvsphere(bm,u_segments=12,v_segments=8,radius=R,matrix=mathutils.Matrix.Translation(c))
    for v in r['verts']:
        v[dl][gi]=1.0
        for nm,L in shp: v[L]=v.co.copy()
    faces={f for v in r['verts'] for f in v.link_faces}
    for f in faces:
        f.material_index=0; f.smooth=True
        for l in f.loops: l[uvl].uv=SKIN_UV
# 3b) feet: replace the cone feet with an extruded foot built from the user's drawing
sys.path.insert(0,'/home/claude/scripts'); import foot_builder
old_feet=[v for v in bm.verts if v.co.z<0.045 and abs(v.co.x)>0.05]
print("deleting old foot verts:",len(old_feet))
bmesh.ops.delete(bm, geom=old_feet, context='VERTS')
gi_map={g.name:g.index for g in cube.vertex_groups}
foot_faces=foot_builder.build_feet(bm, dl, shp, uvl, gi_map, 1)
foot_builder.shape_heels(bm, shp, foot_faces, gi_map, dl)
bm.verts.index_update()
ALT_IDX={v.index:ab for v,ab in foot_builder.ALT.items()}   # by index: bmesh ops below invalidate vertex handles
bmesh.ops.recalc_face_normals(bm, faces=foot_faces)
sole=[f for f in foot_faces if all(v.co.z<1e-6 for v in f.verts)]
if sum(f.normal.z for f in sole)>0: bmesh.ops.reverse_faces(bm, faces=foot_faces)   # sole must face down
# check the stitch: a ring edge must run opposite ways in the leg face and the foot face
bad=good=0
for e in {e for f in foot_faces for e in f.edges}:
    lf=[f for f in e.link_faces]
    if len(lf)!=2 or (lf[0] in foot_faces)==(lf[1] in foot_faces): continue
    d=[ (l.vert, l.link_loop_next.vert) for f in lf for l in f.loops if l.edge==e ]
    if d[0]==d[1]: bad+=1
    else: good+=1
print("foot faces:",len(foot_faces),"stitch edges consistent:",good,"flipped:",bad)
# 3c) lower leg: add two rings between the ankle and the calf so the shin curves smoothly into the instep
leg_new=0
for s_,side in ((1,'L'),(-1,'R')):
    ffs=set(foot_faces)
    ring=[v for v in bm.verts if any(f in ffs for f in v.link_faces) and v[dl].get(gi_map['lower_leg.'+side],0)>0.01]
    up=[e for v in ring for e in v.link_edges if e.other_vert(v).co.z>0.15 and not any(f in ffs for f in e.link_faces)]
    cols={}
    for e in up:
        a_=e.verts[0] if e.verts[0] in ring else e.verts[1]; b_=e.other_vert(a_); cols[e]=(a_.co.copy(),b_.co.copy())
    r=bmesh.ops.subdivide_edges(bm, edges=up, cuts=2, use_grid_fill=True)
    newv=[g for g in r['geom_inner']+r['geom_split'] if isinstance(g,bmesh.types.BMVert)]
    segs=list(cols.values())
    for v in set(newv):
        # which column is it on, and how far up (f)?
        best=None
        for A,Bc in segs:
            d_=(Bc-A); f=max(0,min(1,(v.co-A).dot(d_)/d_.length_squared)); err=(A+d_*f-v.co).length
            if best is None or err<best[0]: best=(err,A,Bc,f)
        _,A,Bc,f=best
        hc_=Vector((s_*0.148, foot_builder.INFO['hole_cy'], 0)); dv=(A-hc_); dv.z=0
        diry=dv.normalized().y if dv.length>1e-6 else 0.0      # +1 back (Achilles) .. -1 front (shin)
        g_=f**(1.2+0.6*diry)                         # front flares early (fills the shin/instep notch), back stays slim
        new=Vector((A.x+(Bc.x-A.x)*g_, A.y+(Bc.y-A.y)*g_, A.z+(Bc.z-A.z)*f))
        d_=new-v.co; v.co=new
        for nm,L in shp: v[L]=v[L]+d_
        leg_new+=1
print("lower-leg verts added:",leg_new)
# 3d) round off the ankle: Taubin smoothing around each ankle so the shin flows into the instep and heel
nsm=0
for s_ in (1,-1):
    C=Vector((s_*0.148, foot_builder.INFO['hole_cy'], 0.10)); RAD=0.065
    reg={v:(1-(v.co-C).length/RAD)**2 for v in bm.verts if (v.co-C).length<RAD and v.co.z>0.03}
    for it in range(8):
        for lam in (0.5,-0.53):
            new={}
            for v,w in reg.items():
                ns=[e.other_vert(v) for e in v.link_edges]
                if not ns: continue
                avgp=sum((u.co for u in ns),Vector())/len(ns)
                new[v]=v.co+(avgp-v.co)*lam*w
            for v,c in new.items():
                d_=c-v.co; v.co=c
                for nm,L in shp: v[L]=v[L]+d_
    nsm+=len(reg)
print("ankle verts smoothed:",nsm)
# 3f) level cuts for Roblox clothing: the collar (shirt stops, bare neck above) and the hip line (shirt/torso above, pants legs below)
COLLAR_Z, HIP_Z = 1.47, 0.875
for z_, zr, xr in ((COLLAR_Z, (1.30, 1.62), 0.26), (HIP_Z, (0.70, 1.05), 0.50)):
    fs=[f for f in bm.faces if f.material_index==0 and all(zr[0]<v.co.z<zr[1] and abs(v.co.x)<xr for v in f.verts)]
    es={e for f in fs for e in f.edges}; vs={v for f in fs for v in f.verts}
    bmesh.ops.bisect_plane(bm, geom=list(vs)+list(es)+fs, plane_co=(0,0,z_), plane_no=(0,0,1))
print("level cuts done")
# 3e) sandals (sole + strap) inside the body mesh so every foot key moves them too
sole_f,strap_f,sole_bottom,sandal_verts=foot_builder.build_sandals(bm, dl, shp, uvl, gi_map, 2, 3)
bmesh.ops.recalc_face_normals(bm, faces=strap_f)
bmesh.ops.recalc_face_normals(bm, faces=sole_f)
print("sandal faces: sole",len(sole_f),"strap",len(strap_f))
bm.verts.index_update()
SOLE_BOTTOM_IDX=set(v.index for v in sole_bottom)
SANDAL_IDX=set(v.index for v in sandal_verts)
bm.to_mesh(me); bm.free(); me.update()
foot_mat=bpy.data.materials.new('Foot'); foot_mat.use_nodes=True
nt=foot_mat.node_tree; tex=nt.nodes.new('ShaderNodeTexImage')
tex.image=bpy.data.images.load('/home/claude/foot/FootTopBottom_padded.png')   # same drawing, opaque, colours bled past the edges; tex.image.pack()
bsdf=nt.nodes['Principled BSDF']; nt.links.new(tex.outputs['Color'],bsdf.inputs['Base Color']); nt.links.new(tex.outputs['Alpha'],bsdf.inputs['Alpha'])
me.materials.append(foot_mat)
for nm_,col_ in (('SandalSole',(0.95,0.93,0.88,1)),('SandalStrap',(0.20,0.45,0.85,1))):
    m_=bpy.data.materials.new(nm_); m_.use_nodes=True; m_.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=col_
    me.materials.append(m_)
print("materials:",[m.name for m in me.materials])
# 4) bones
bpy.context.view_layer.objects.active=arm; arm.select_set(True)
bpy.ops.object.mode_set(mode='EDIT')
eb=arm.data.edit_bones
for s,side in ((1,'L'),(-1,'R')):
    eb[f'lower_arm.{side}'].tail.x=s*NWRIST
    h=eb[f'hand.{side}']; h.head.x=s*NWRIST; h.tail.x=s*(NWRIST+R)   # bone head = ball centre, so scaling keeps the hand on the wrist
for n in list((HEAD-{'head'})|TAIL):
    if n in eb: eb.remove(eb[n])
for s_,side in ((1,'L'),(-1,'R')):          # foot/toes bones follow the new foot: ankle -> ball -> toe tip
    eb[f'foot.{side}'].tail=Vector((s_*0.148,-0.085,0.02)); eb[f'toes.{side}'].head=Vector((s_*0.148,-0.085,0.02)); eb[f'toes.{side}'].tail=Vector((s_*0.148,-0.17,0.02))
bpy.ops.object.mode_set(mode='OBJECT')
for n in (HEAD-{'head'})|TAIL:
    g=cube.vertex_groups.get(n)
    if g: cube.vertex_groups.remove(g)
# 5) shape keys: drop face/head ones, cap hips
kb=me.shape_keys.key_blocks
basis=[v.co.copy() for v in kb['Basis'].data]
for name in [b.name for b in kb]:
    if name.startswith('Eyes.') or name=='BIGGERHEAD':
        cube.shape_key_remove(kb[name])
kb=me.shape_keys.key_blocks
for b in kb:
    if b.name=='Basis': continue
    mx=max((b.data[i].co-basis[i]).length for i in range(len(basis)))
    print("key",b.name,"max displacement",round(mx,4))
hk=kb['BIGGERHIPS']
for i,d in enumerate(hk.data): d.co=basis[i]+(d.co-basis[i])*CAP_HIPS
hk.name='Hips'
# 6) bake bone toggles into shape keys
bpy.context.view_layer.objects.active=cube
for b in kb: b.value=0
def bake(name, setup):
    bpy.context.view_layer.objects.active=arm; bpy.ops.object.mode_set(mode='POSE')
    for pb in arm.pose.bones: pb.location=(0,0,0); pb.scale=(1,1,1); pb.rotation_quaternion=(1,0,0,0); pb.rotation_euler=(0,0,0)
    setup(arm.pose.bones)
    bpy.ops.object.mode_set(mode='OBJECT')
    bpy.context.view_layer.objects.active=cube; cube.select_set(True)
    mod=[m for m in cube.modifiers if m.type=='ARMATURE'][0].name
    bpy.ops.object.modifier_apply_as_shapekey(modifier=mod, keep_modifier=True)
    me.shape_keys.key_blocks[-1].name=name
def bust(p):
    for s in 'LR': p[f'Boob.{s}.000'].scale=(CAP_BUST,)*3
def belly(p): p['Belly.000'].scale=(CAP_BELLY,)*3
def tail(p): p['Tail.000'].location=(0,0.02,-0.33)   # Unity BiggerTail: local (0,.265,-.06)->(0,.285,-.39)
bake('Bust',bust); bake('Belly',belly)
# --- HipsSlim: a dedicated, rounded "slimmer hips + glutes" target (replaces running Hips in reverse) ---
from collections import defaultdict
SLIM=1.85; BOOTY=1.0   # SLIM is pre-blur strength; blur softens it back to about the old -1.25 width
def booty(p):
    for nm in ('booty.l.000','booty.r.000'): p[nm].scale=(BOOTY,)*3
bake('BootyTmp',booty)
kb=me.shape_keys.key_blocks
N=len(me.vertices)
B0=[kb['Basis'].data[i].co.copy() for i in range(N)]
HD=[kb['Hips'].data[i].co-B0[i] for i in range(N)]
BT=[kb['BootyTmp'].data[i].co-B0[i] for i in range(N)]
cube.shape_key_remove(kb['BootyTmp']); kb=me.shape_keys.key_blocks
# weld coincident verts (outfit layers share positions) so they move together
node_of={}; nodes=[]
for i,c in enumerate(B0):
    key=(round(c.x,4),round(c.y,4),round(c.z,4))
    if key not in node_of: node_of[key]=len(nodes); nodes.append([])
    nodes[node_of[key]].append(i)
vn=[0]*N
for ni,vs in enumerate(nodes):
    for i in vs: vn[i]=ni
nbr=defaultdict(set)
for e in me.edges:
    a_,b_=vn[e.vertices[0]],vn[e.vertices[1]]
    if a_!=b_: nbr[a_].add(b_); nbr[b_].add(a_)
M=len(nodes)
avg=lambda vecs:(sum(vecs,Vector())/len(vecs))
S=[avg([-SLIM*HD[i] for i in nodes[n]]) for n in range(M)]
T=[avg([BT[i] for i in nodes[n]]) for n in range(M)]
region=[n for n in range(M) if S[n].length>1e-5 or T[n].length>1e-5]
inR=set(region)
# 1) blur the displacement field inside the region (removes the abrupt neighbour-to-neighbour differences)
for it in range(8):
    new={}
    for n in region:
        ns=[m for m in nbr[n] if m in inR]      # only average inside the region: keeps full slimming strength
        if not ns: continue
        new[n]=S[n]*0.5+avg([S[m] for m in ns])*0.5
    for n,v in new.items(): S[n]=v
# 2) target positions, then Taubin smoothing (rounds without shrinking), tapered by how much each vertex moves
P=[B0[nodes[n][0]]+S[n]+T[n] for n in range(M)]
disp=[(S[n]+T[n]).length for n in range(M)]
for it in range(8):
    for lam in (0.5,-0.53):
        new={}
        for n in region:
            ns=list(nbr[n])
            if not ns: continue
            w=min(1.0,disp[n]/0.015)
            new[n]=P[n]+(avg([P[m] for m in ns])-P[n])*lam*w
        for n,v in new.items(): P[n]=v
k=cube.shape_key_add(name='HipsSlim',from_mix=False)
for i in range(N): k.data[i].co=P[vn[i]]
print("HipsSlim region nodes:",len(region),"max move",round(max(disp),3))
# --- Waist: widen (+) / pinch (-) the torso around its narrowest point, smooth falloff into ribcage and hips ---
ZW, SIG_UP, SIG_DN, AMT, YC = 1.17, 0.065, 0.10, 0.35, -0.06
ARMN=('shoulder','upper_arm','lower_arm','hand')
gl={g.index:g.name for g in cube.vertex_groups}
kw=cube.shape_key_add(name='Waist',from_mix=False)
for i,v in enumerate(me.vertices):
    aw=sum(g.weight for g in v.groups if gl[g.group].startswith(ARMN))
    c=kb['Basis'].data[i].co.copy()
    if aw>=0.3: kw.data[i].co=c; continue
    sg=SIG_UP if c.z>ZW else SIG_DN
    f=_m.exp(-((c.z-ZW)/sg)**2)*AMT*(1-aw/0.3)
    kw.data[i].co=Vector((c.x*(1+f), YC+(c.y-YC)*(1+0.4*f), c.z))
print("Waist key added")
# --- BustFlat: press the bust back onto a gently curved flat chest, then round it off ---
YC0, CURV, Z0, Z1, XMAX = -0.160, 1.8, 1.17, 1.47, 0.24
def chest_y(x): return YC0 + CURV*x*x
def zfade(z): 
    t=min(1,max(0,(z-Z0)/0.05))*min(1,max(0,(Z1-z)/0.05)); return t*t*(3-2*t)
B0=[kb['Basis'].data[i].co.copy() for i in range(N)]
Pn=[B0[nodes[n][0]].copy() for n in range(M)]
moved=[0.0]*M
for n in range(M):
    c=Pn[n]
    if abs(c.x)>XMAX or not (Z0<c.z<Z1): continue
    if any(sum(g.weight for g in me.vertices[i].groups if gl[g.group].startswith(ARMN))>=0.3 for i in nodes[n]): continue
    yp=chest_y(c.x)
    if c.y<yp:
        isbust=any(sum(g.weight for g in me.vertices[i].groups if gl[g.group].startswith('Boob'))>0.01 for i in nodes[n])
        f=(1.0 if isbust else zfade(c.z))*min(1,(XMAX-abs(c.x))/0.04)   # anything the bust bones move flattens fully (no under-bust ledge)
        ny=c.y+(yp-c.y)*f; moved[n]=abs(ny-c.y); Pn[n]=Vector((c.x,ny,c.z))
reg=[n for n in range(M) if moved[n]>1e-5]
# include one ring of neighbours so the edge of the flattened area blends
ring=set(reg)
for n in reg: ring|=nbr[n]
reg=list(ring)
for it in range(10):
    for lam in (0.5,-0.53):
        new={}
        for n in reg:
            ns=list(nbr[n])
            if not ns: continue
            w=min(1.0,0.35+moved[n]/0.02)
            new[n]=Pn[n]+(avg([Pn[m] for m in ns])-Pn[n])*lam*w
        for n,v in new.items(): Pn[n]=v
kf=cube.shape_key_add(name='BustFlat',from_mix=False)
for i in range(N): kf.data[i].co=Pn[vn[i]]
print("BustFlat moved nodes:",sum(1 for m in moved if m>1e-5),"max push",round(max(moved),3))
# --- leg & foot shape keys (+1 = bigger, the viewer also runs them negative for smaller) ---
B0=[kb['Basis'].data[i].co.copy() for i in range(N)]
footv=set(i for p_ in me.polygons if p_.material_index in (1,2,3) for i in p_.vertices)   # feet + sandals
def gsum(v,prefix): return sum(g.weight for g in v.groups if gl[g.group].startswith(prefix))
ringv=set(i for i in footv if gsum(me.vertices[i],'lower_leg')>0.01)
HOLE_CY, R_ANK, Y0F = foot_builder.Y_HEEL-foot_builder.HEEL_BACK_TO_ANKLE, foot_builder.R_ANKLE, 0.0
def sstep(a_,b_,x):
    t=min(1,max(0,(x-a_)/(b_-a_))); return t*t*(3-2*t)
def add_key(name, fn):
    k=cube.shape_key_add(name=name,from_mix=False)
    for i in range(N): k.data[i].co=fn(i,B0[i].copy())
    mx=max((k.data[i].co-B0[i]).length for i in range(N)); print("key",name,"max move",round(mx,3))
def side_ax(c): return 0.148 if c.x>0 else -0.148
def foot_size(i,c):
    if i not in footv: return c
    P0=Vector((side_ax(c),HOLE_CY,0.0)); return P0+(c-P0)*1.25
def ring_blend(c):   # 0 at the ankle stitch -> 1 a few cm away, keeps the join smooth
    return sstep(R_ANK, R_ANK+0.035, math.hypot(c.x-side_ax(c), c.y-HOLE_CY))
def foot_width(i,c):
    if i not in footv or i in ringv: return c
    ax_=side_ax(c); c.x=ax_+(c.x-ax_)*(1+0.30*ring_blend(c)); return c
def foot_height(i,c):
    if i not in footv or i in ringv or c.z<0: return c
    c.z=c.z*(1+0.35*ring_blend(c)); return c
def ankle(i,c):
    ax_=side_ax(c); v=me.vertices[i]
    if i in footv: f=1-ring_blend(c)
    elif gsum(v,'lower_leg')>0.5: f=1-sstep(0.10,0.24,c.z)
    else: return c
    k_=1+0.35*f; c.x=ax_+(c.x-ax_)*k_; c.y=HOLE_CY+(c.y-HOLE_CY)*k_ if i in footv else c.y*k_; return c
def calf(i,c):
    v=me.vertices[i]
    if i in footv or gsum(v,'lower_leg')<0.5: return c
    g_=math.exp(-((c.z-0.30)/0.11)**2); ax_=side_ax(c)
    c.x=ax_+(c.x-ax_)*(1+0.30*g_); c.y=c.y*(1+0.30*g_); return c
def thigh(i,c):
    v=me.vertices[i]
    if i in footv or gsum(v,'upper_leg')<0.5 or c.z>0.86: return c
    g_=math.exp(-((c.z-0.64)/0.13)**2); ax_=side_ax(c)
    inner = abs(c.x)<abs(ax_)
    c.x=ax_+(c.x-ax_)*(1+0.25*g_*(0.3 if inner else 1)); c.y=c.y*(1+0.25*g_); return c
# foot length: stretch the midfoot (ankle -> ball), toes ride along; heel and ankle stay put
PY_ANKLE_FRONT, PY_BALL = 330, 200
def foot_length(i,c):
    if i not in footv or i in ringv: return c
    px,py=foot_builder.to_px(c.x,c.y); c.y-=0.045*sstep(PY_ANKLE_FRONT,PY_BALL,py); return c
# toes in the drawing (left-foot pixels): x centre, membership boundaries, and where each toe starts
TOE_BOUNDS=[(500,1e9),(443,500),(405,443),(374,405),(-1e9,374)]       # big toe .. little toe (x ranges)
TOE_BASE_PY=[125,125,135,150,185]
def toe_member(px,k):
    lo,hi=TOE_BOUNDS[k]; return sstep(lo-6,lo+6,px)*(1-sstep(hi-6,hi+6,px))
def toe_shift(i,c,k,amt):
    if i not in footv or i in SANDAL_IDX: return c   # the footbed keeps its smooth shape
    px,py=foot_builder.to_px(c.x,c.y)
    w=toe_member(px,k)*sstep(TOE_BASE_PY[k]+12,TOE_BASE_PY[k]-28,py)
    c.y-=amt*w; return c
def toe_length(i,c):
    if i in SANDAL_IDX:          # sandal: slide the whole front forward smoothly so long toes stay on the footbed
        px,py=foot_builder.to_px(c.x,c.y); c.y-=0.018*sstep(230,150,py); return c
    for k in range(5): c=toe_shift(i,c,k,0.018)
    return c
for nm_,fn_ in (('FootSize',foot_size),('FootLength',foot_length),('FootWidth',foot_width),('FootHeight',foot_height),('ToeLength',toe_length),('Ankle',ankle),('Calf',calf),('Thigh',thigh)):
    add_key(nm_,fn_)
for k in range(5):      # one key per toe (+1 = 1.5 cm longer) -> toe-shape presets in the viewer
    add_key(f'Toe{k+1}', lambda i,c,k=k: toe_shift(i,c,k,0.015))
# edge roundness of the foot rim: +1 sharp/square, +1 on EdgeRound = extra round
add_key('EdgeSharp', lambda i,c: ALT_IDX[i][0].copy() if i in ALT_IDX else c)
add_key('EdgeRound', lambda i,c: ALT_IDX[i][1].copy() if i in ALT_IDX else c)
# sandals: platform (sole bottom down 4 cm) and wedge (fills under the heel when the viewer tips the foot forward)
Y_BALL=-0.085
def depth_frac(c): return min(1.0,max(0.0,-c.z/foot_builder.SOLE_T))
add_key('SandalPlatform', lambda i,c: (c-Vector((0,0,0.04*depth_frac(c)))) if i in SOLE_BOTTOM_IDX else c)
# (heel wedge is now exact: the viewer pins the sole bottom to a flat plane)
bpy.context.view_layer.objects.active=arm; bpy.ops.object.mode_set(mode='POSE')
for pb in arm.pose.bones: pb.location=(0,0,0); pb.scale=(1,1,1)
bpy.ops.object.mode_set(mode='OBJECT')
print("final keys:",[b.name for b in me.shape_keys.key_blocks], "verts",len(me.vertices),"tris",sum(len(p.vertices)-2 for p in me.polygons))
for o in bpy.data.objects:
    if o.parent_type=='BONE': print("prop",o.name,tuple(round(x,3) for x in o.matrix_world.translation))
# 6) second UV map 'Roblox': the body on a 1190 x 559 atlas = shirt template (0..585) | pants template (585..1170) | skin | clear.
#    Torso: shirt over the pants' torso (the viewer composites that). Arms: sleeves. Legs: pants legs. Neck above the collar
#    and the hands: skin. Outfit-only overlay pieces (transparent in the base texture): the clear pixel, so they stay hidden.
from PIL import Image as _Img
import numpy as _np
AW, AH = 1190, 559
SHOULDER_TOP = 1.56
SKIN_PX, CLEAR_PX = (1175, 280), (1185, 280)
TORSO_R = dict(F=(231,74,128,128), B=(427,74,128,128), R=(165,74,64,128), L=(361,74,64,128), U=(231,8,128,64))
RLIMB = dict(L=(19,355,64,128), B=(85,355,64,128), R=(151,355,64,128), F=(217,355,64,128), U=(217,289,64,64), D=(217,485,64,64))
LLIMB = dict(F=(308,355,64,128), L=(374,355,64,128), B=(440,355,64,128), R=(506,355,64,128), U=(308,289,64,64), D=(308,485,64,64))
nek=_np.array(_Img.open('/home/claude/work/tex/cheepNEKKID.png').convert('RGBA'))
me.uv_layers.new(name='Roblox')
uv0=me.uv_layers['UVMap'].data; ruv=me.uv_layers['Roblox'].data   # fetched after adding (adding a layer moves the data)
glr={g.index:g.name for g in cube.vertex_groups}
def part_of(p_):
    s_=collections.Counter()
    for vi in p_.vertices:
        for g in me.vertices[vi].groups: s_[glr[g.group]]+=g.weight
    if not s_: return 'torso'
    best=max(s_,key=s_.get)
    if best.startswith('hand'): return 'skin'
    if best=='neck': return 'neck'
    if best.startswith(('upper_arm','lower_arm')): return 'rarm' if best.endswith('.R') else 'larm'
    return 'torso'
import collections
parts={}; cen={}
for p_ in me.polygons:
    if p_.material_index!=0: continue
    c_=p_.center; cen[p_.index]=c_
    pt=part_of(p_)
    uvc=sum((uv0[li].uv for li in p_.loop_indices), Vector((0,0)))/p_.loop_total
    px_=min(511,max(0,int(uvc.x*512))); py_=min(511,max(0,int((1-uvc.y)*512)))
    if nek[py_,px_,3]<128: pt='clear'                      # outfit-only overlay (hidden in the base texture)
    elif pt in ('torso','neck'):
        # bare skin: the neck itself above the collar; the shoulder tops stay shirt (as on R6)
        if c_.z>COLLAR_Z and (pt=='neck' or abs(c_.x)<0.11): pt='skin'
        elif c_.z<HIP_Z: pt='rleg' if c_.x<0 else 'lleg'
        else: pt='torso'
    parts[p_.index]=pt
def vbox(sel):
    pts=[me.vertices[vi].co for i_,pt in parts.items() if pt in sel for vi in me.polygons[i_].vertices]
    return Vector([min(q[k] for q in pts) for k in range(3)]), Vector([max(q[k] for q in pts) for k in range(3)])
BOX={k:vbox({k}) for k in ('torso','rarm','larm','rleg','lleg')}
unit=lambda a_,lo,hi: min(0.97,max(0.03,(a_-lo)/max(hi-lo,1e-6)))
def put(li, rect, u, v, off=0):
    ruv[li].uv=((off+rect[0]+u*rect[2])/AW, 1-(rect[1]+v*rect[3])/AH)
counts=collections.Counter()
for i_,pt in parts.items():
    p_=me.polygons[i_]; n_=p_.normal; counts[pt]+=1
    if pt in ('skin','clear'):
        q=SKIN_PX if pt=='skin' else CLEAR_PX
        for li in p_.loop_indices: ruv[li].uv=((q[0]+0.5)/AW, 1-(q[1]+0.5)/AH)
        continue
    ax_,ay_,az_=abs(n_.x),abs(n_.y),abs(n_.z); lo,hi=BOX[pt]
    for li in p_.loop_indices:
        co=me.vertices[me.loops[li].vertex_index].co
        if pt=='torso':
            if n_.z>0.8: face='U'
            else: face=('F' if n_.y<0 else 'B') if ay_>=ax_ else ('L' if n_.x>0 else 'R')
            x,y,z=unit(co.x,lo.x,hi.x),unit(co.y,lo.y,hi.y),unit(co.z,HIP_Z,SHOULDER_TOP)
            u,v={'F':(x,1-z),'B':(1-x,1-z),'R':(1-y,1-z),'L':(y,1-z),'U':(x,1-y)}[face]
            put(li,TORSO_R[face],u,v,0)
        elif pt in ('rleg','lleg'):
            R_=RLIMB if pt=='rleg' else LLIMB
            face=('F' if n_.y<0 else 'B') if ay_>=ax_ else ('L' if n_.x>0 else 'R')
            x,y,z=unit(co.x,lo.x,hi.x),unit(co.y,lo.y,hi.y),unit(co.z,lo.z,HIP_Z)
            u,v={'F':(x,1-z),'B':(1-x,1-z),'R':(1-y,1-z),'L':(y,1-z)}[face]
            put(li,R_[face],u,v,585)
        else:   # T-pose arms along x: shoulder = top of the sleeve; the arm's top is its outer side when it hangs down
            sd='r' if pt=='rarm' else 'l'; R_=RLIMB if sd=='r' else LLIMB
            down=unit(co.x,lo.x,hi.x); down=down if sd=='l' else 1-down
            y,z=unit(co.y,lo.y,hi.y),unit(co.z,lo.z,hi.z)
            if ay_>=ax_ and ay_>=az_: face='F' if n_.y<0 else 'B'
            elif az_>=ax_: face=('R' if sd=='r' else 'L') if n_.z>0 else ('L' if sd=='r' else 'R')
            else: face='D'
            if face in 'FB': u,v={('r','F'):1-z,('r','B'):z,('l','F'):z,('l','B'):1-z}[(sd,face)],down
            elif face=='R': u,v=1-y,down
            elif face=='L': u,v=y,down
            else: u,v=1-y,z
            put(li,R_[face],u,v,0)
# feet / sandals: any pixel (their materials don't use this map)
for p_ in me.polygons:
    if p_.material_index!=0:
        for li in p_.loop_indices: ruv[li].uv=(0.0,0.0)
print("Roblox UV parts:",dict(counts))
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/out/cheep_clean.blend')
