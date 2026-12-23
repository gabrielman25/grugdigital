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
FLARE_Z = 0.80      # just under the crotch: the bell-bottom tube (Flare) is built from here down; the page chooses where it starts (mid-thigh by default)
SHORT_Z = 1.10      # the experimental short top's hem (just above the butt): a second clean line for the second layout
for z_, zr, xr in ((COLLAR_Z, (1.30, 1.62), 0.26), (HIP_Z, (0.70, 1.05), 0.50), (SHORT_Z, (0.98, 1.22), 0.34), (FLARE_Z, (0.6, 0.95), 0.36)):
    fs=[f for f in bm.faces if f.material_index==0 and all(zr[0]<v.co.z<zr[1] and abs(v.co.x)<xr for v in f.verts)]
    if z_ == FLARE_Z:   # where the bell-bottom legs leave the thigh: a clean ring round each leg
        fs = [f for f in bm.faces if f.material_index==0 and min(v.co.z for v in f.verts) < z_ < max(v.co.z for v in f.verts) and all(abs(v.co.x) < 0.36 for v in f.verts)]
    if z_ == SHORT_Z:   # the short top's hem: cut EVERY torso face that crosses the line (big ones too), so the hem is straight
        fs = [f for f in bm.faces if f.material_index==0 and min(v.co.z for v in f.verts) < z_ < max(v.co.z for v in f.verts) and all(abs(v.co.x) < 0.6 for v in f.verts)]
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
# --- ShirtDrape: with a top on, the shirt hangs straight from the bust: the cleavage, the crease under the bust and the
# hollow above it are pulled forward to the body's front envelope (the convex outline seen from the side, taken over a
# window across x so it spans the gap between the breasts). The page turns it on with a top and fades it with BustFlat.
def _drape():
    body_v = sorted(set(i for p_ in me.polygons if p_.material_index == 0 for i in p_.vertices))
    P = {i: B0[i] for i in body_v}
    win = [i for i in body_v if 1.12 <= P[i].z <= 1.48 and P[i].y < 0]     # above the base mesh's low belly bulge
    def envelope(x):
        pts = sorted((P[i].z, P[i].y) for i in win if abs(P[i].x - x) < 0.11)
        hull = []          # front chain = lower hull of (z, y): y smallest is furthest forward
        for q in pts:
            while len(hull) >= 2 and (hull[-1][0] - hull[-2][0]) * (q[1] - hull[-2][1]) - (hull[-1][1] - hull[-2][1]) * (q[0] - hull[-2][0]) <= 0: hull.pop()
            hull.append(q)
        return hull
    def at(h, z):
        for a_, b_ in zip(h, h[1:]):
            if a_[0] <= z <= b_[0]: t = (z - a_[0]) / max(b_[0] - a_[0], 1e-9); return a_[1] + t * (b_[1] - a_[1])
        return None
    cache = {}; disp = {}; full = {}
    for i in body_v:
        c = P[i]
        if not (1.12 < c.z < 1.47 and c.y < -0.02 and abs(c.x) < 0.24): continue
        key_ = round(c.x, 3); h = cache.get(key_) or cache.setdefault(key_, envelope(key_))
        ye = at(h, c.z)
        if ye is None or c.y <= ye: continue
        w = sstep(1.12, 1.19, c.z) * (1 - sstep(1.42, 1.47, c.z)) * (1 - sstep(0.07, 0.22, abs(c.x))) * sstep(-0.02, -0.10, c.y)
        disp[i] = (ye - c.y) * w; full[i] = ye - c.y
    nb = collections.defaultdict(set)
    for e in me.edges:
        a_, b_ = e.vertices; nb[a_].add(b_); nb[b_].add(a_)
    region = set(disp) | {j for i in disp for j in nb[i] if j in P}
    raw = dict(disp)
    # smooth the pull so the drape has no steps, but keep each point between its own pull (at least) and the
    # envelope (never past it: a point pushed in front of the bust's tip makes a bulge and a line)
    for _ in range(8):
        disp = {i: 0.5 * disp.get(i, 0) + 0.5 * sum(disp.get(j, 0) for j in nb[i]) / max(1, len(nb[i])) for i in region}
        disp = {i: max(min(v, raw.get(i, 0.0)), full.get(i, 0.0)) for i, v in disp.items()}
    print('ShirtDrape verts', sum(1 for v in disp.values() if abs(v) > 1e-4), 'max pull', round(-min(disp.values()), 3))
    return disp
import collections
_DR = _drape()
add_key('ShirtDrape', lambda i, c: c + Vector((0, _DR.get(i, 0.0), 0)))
# --- Shoe shell (boots, sneakers, slippers): one material, 'Shoe'. Per foot, the convex hull of the foot (a closed toe
# box: no separate toes), and a copy of the leg's skin from the ankle to the top of the thigh, 3 mm out. Copies keep the
# shape keys and the bone weights, so every slider and pose moves them. The page cuts the shell at the cuff height and
# puffs it out along its normals per kind of shoe (shader), and puts the sandal's footbed under it.
import bmesh as _bm, numpy as _np
from PIL import Image as _Img
_nek = _np.array(_Img.open('/home/claude/work/tex/cheepNEKKID.png').convert('RGBA'))
_sm = bpy.data.materials.get('Shoe') or bpy.data.materials.new('Shoe'); me.materials.append(_sm); SHOE_MI = len(me.materials) - 1
bm = _bm.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table()
uvl = bm.loops.layers.uv['UVMap']; dl = bm.verts.layers.deform.active; shp = list(bm.verts.layers.shape.values())
def _wsum(v, prefix): return sum(w for g_, w in v[dl].items() if gl[g_].startswith(prefix))
def _opaque(f):
    u_ = sum((l[uvl].uv for l in f.loops), Vector((0, 0))) / len(f.loops)
    return _nek[min(511, max(0, int((1 - u_.y) * 512))), min(511, max(0, int(u_.x * 512))), 3] >= 128
leg_f = [f for f in bm.faces if f.material_index == 0 and 0.06 < f.calc_center_median().z < 0.87 and _opaque(f)
         and _wsum(f.verts[0], 'lower_leg') + _wsum(f.verts[0], 'upper_leg') > 0.5]
dup = _bm.ops.duplicate(bm, geom=leg_f + list({e for f in leg_f for e in f.edges}) + list({v for f in leg_f for v in f.verts}))
nv = [g_ for g_ in dup['geom'] if isinstance(g_, _bm.types.BMVert)]
for f in (g_ for g_ in dup['geom'] if isinstance(g_, _bm.types.BMFace)): f.material_index = SHOE_MI; f.smooth = True
bm.normal_update()
for v in nv:
    n_ = v.normal.copy() * 0.003
    v.co += n_
    for L in shp: v[L] += n_
hulls = 0
def _taubin(vs, iters, lam=0.5, mu=-0.53):
    """smooth the shell's rest shape; every shape key gets the same move, so the keys' deltas are kept"""
    nbr = {v: [e.other_vert(v) for e in v.link_edges if e.other_vert(v) in vs] for v in vs}
    for _ in range(iters):
        for f_ in (lam, mu):
            mv = {v: (sum((u.co for u in nbr[v]), Vector()) / len(nbr[v]) - v.co) * f_ for v in vs if nbr[v]}
            for v, d in mv.items():
                v.co += d
                for L in shp: v[L] += d
for sgn in (1, -1):
    # a thinned-out set of the foot's points (one per 2.6 cm cell) gives a hull without slivers
    cells = {}
    for f in bm.faces:
        if f.material_index != 1: continue
        for v in f.verts:
            if v.co.x * sgn <= 0: continue
            k_ = (round(v.co.x / 0.026), round(v.co.y / 0.026), round(v.co.z / 0.026))
            if k_ not in cells or v.co.z < cells[k_].co.z: cells[k_] = v
    d2 = _bm.ops.duplicate(bm, geom=list(cells.values()))
    hv = [g_ for g_ in d2['geom'] if isinstance(g_, _bm.types.BMVert)]
    h = _bm.ops.convex_hull(bm, input=hv, use_existing_faces=False)
    _bm.ops.delete(bm, geom=list({g_ for g_ in h['geom_interior'] + h['geom_unused'] if isinstance(g_, _bm.types.BMVert)}), context='VERTS')
    hf = [g_ for g_ in h['geom'] if isinstance(g_, _bm.types.BMFace) and g_.is_valid]
    # The hull's long thin triangles shaded as jagged slivers, so the toe box is a regular grid wrapped round it: rays from
    # the foot's middle in evenly spread directions (stretched to the foot's shape), each grid point put where its ray
    # meets the hull, taking that hull triangle's shape keys and bone weights in proportion (barycentric).
    import mathutils as _mu
    from mathutils.bvhtree import BVHTree as _BVH
    tris = [[v for v in f.verts] for f in hf]
    hverts = list({v for t in tris for v in t}); vidx = {v: i for i, v in enumerate(hverts)}
    tree = _BVH.FromPolygons([v.co.copy() for v in hverts], [[vidx[v] for v in t] for t in tris])
    lo_ = _mu.Vector((min(v.co.x for v in hverts), min(v.co.y for v in hverts), min(v.co.z for v in hverts)))
    hi_ = _mu.Vector((max(v.co.x for v in hverts), max(v.co.y for v in hverts), max(v.co.z for v in hverts)))
    ctr = (lo_ + hi_) / 2; ext = (hi_ - lo_) / 2
    NT, NP = 14, 24          # rings from heel to toe, points round each ring
    def place(dirv):
        hit, nrm, fi, dist = tree.ray_cast(ctr, dirv.normalized(), 1.0)
        t = tris[fi]; P = [v.co for v in t]
        w = _mu.geometry.barycentric_coords(hit, P[0], P[1], P[2]) if hasattr(_mu.geometry, 'barycentric_coords') else None
        if w is None:
            a__, b__, c__ = P; v0, v1, v2 = b__ - a__, c__ - a__, hit - a__
            d00, d01, d11, d20, d21 = v0.dot(v0), v0.dot(v1), v1.dot(v1), v2.dot(v0), v2.dot(v1)
            den = d00 * d11 - d01 * d01 or 1e-12; wb = (d11 * d20 - d01 * d21) / den; wc = (d00 * d21 - d01 * d20) / den; w = (1 - wb - wc, wb, wc)
        nv_ = bm.verts.new(hit)
        for L in shp: nv_[L] = sum((t[k][L] * w[k] for k in range(3)), _mu.Vector())
        grp = {}
        for k in range(3):
            for g_, ww in t[k][dl].items(): grp[g_] = grp.get(g_, 0) + ww * w[k]
        for g_, ww in grp.items(): nv_[dl][g_] = ww
        return nv_
    rings = []
    for i in range(1, NT):
        th = _m.pi * i / NT; row = []
        for j in range(NP):
            ph = 2 * _m.pi * j / NP
            row.append(place(_mu.Vector((_m.sin(th) * _m.cos(ph) * ext.x, -_m.cos(th) * ext.y, _m.sin(th) * _m.sin(ph) * ext.z))))
        rings.append(row)
    toe = place(_mu.Vector((0, -ext.y, 0))); heel = place(_mu.Vector((0, ext.y, 0)))
    gf = []
    for i in range(len(rings) - 1):
        for j in range(NP):
            gf.append(bm.faces.new((rings[i][j], rings[i][(j + 1) % NP], rings[i + 1][(j + 1) % NP], rings[i + 1][j])))
    for j in range(NP):
        gf.append(bm.faces.new((toe, rings[0][(j + 1) % NP], rings[0][j])))
        gf.append(bm.faces.new((heel, rings[-1][j], rings[-1][(j + 1) % NP])))
    _bm.ops.delete(bm, geom=hverts, context='VERTS')          # the hull itself goes
    hf = gf
    hvs = {v for f in hf for v in f.verts}
    _taubin(hvs, 4)
    for f in hf: f.material_index = SHOE_MI; f.smooth = True     # shared, smooth normals: flat faces split apart when the page puffs the shoe out
    _bm.ops.recalc_face_normals(bm, faces=hf); hulls += len(hf)
bm.to_mesh(me); bm.free(); me.update()
print('shoe shell: leg faces', len(leg_f), 'hull faces', hulls)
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
AW, AH = 540, 688   # strip layout (see STRIPS)
SHOULDER_TOP = 1.56
SKIN_PX, CLEAR_PX = (525, 340), (535, 340)
TORSO_R = dict(F=(231,74,128,128), B=(427,74,128,128), R=(165,74,64,128), L=(361,74,64,128), U=(231,8,128,64))
RLIMB = dict(L=(19,355,64,128), B=(85,355,64,128), R=(151,355,64,128), F=(217,355,64,128), U=(217,289,64,64), D=(217,485,64,64))
LLIMB = dict(F=(308,355,64,128), L=(374,355,64,128), B=(440,355,64,128), R=(506,355,64,128), U=(308,289,64,64), D=(308,485,64,64))
nek=_np.array(_Img.open('/home/claude/work/tex/cheepNEKKID.png').convert('RGBA'))
me.uv_layers.new(name='Roblox'); me.uv_layers.new(name='RobloxShort')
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
# the outfit layer that spans the bust (painted by the jeans, lifeguard, party and sports outfits): a shirt panel
_outfits = [_np.array(_Img.open(f'/home/claude/work/tex/cheep{n}.png').convert('RGBA')) for n in ('JEANS', 'SPORTS', 'PARTY', 'LIFEGUARD')]
_pm = bpy.data.materials.get('ShirtPanel') or bpy.data.materials.new('ShirtPanel'); me.materials.append(_pm); PANEL_MI = len(me.materials) - 1
for p_ in me.polygons:
    if p_.material_index != 0: continue
    c_ = p_.center
    uvc = sum((uv0[li].uv for li in p_.loop_indices), Vector((0, 0))) / p_.loop_total
    _px = (min(511, max(0, int((1 - uvc.y) * 512))), min(511, max(0, int(uvc.x * 512))))
    if nek[_px][3] < 128 and sum(t[_px][3] >= 128 for t in _outfits) >= 2 and abs(c_.x) < 0.06 and 1.2 < c_.z < 1.44:
        p_.material_index = PANEL_MI
print('shirt panel faces', sum(1 for p_ in me.polygons if p_.material_index == PANEL_MI))
for _LAYER, HEM in (('Roblox', HIP_Z), ('RobloxShort', SHORT_Z)):
    uv0 = me.uv_layers['UVMap'].data; ruv = me.uv_layers[_LAYER].data
    exec(open('/home/claude/scripts/uv_step.py').read(), globals())
# --- Flare: the pants' legs below mid-thigh as a loose tube (bell bottoms). A copy of each leg's skin from FLARE_Z to the
# ankle, with every UV map, shape key and bone weight, so it wears the same pants strips and follows every slider and pose.
# The tube is smoothed (it hangs, it doesn't hug the calf) and its hem dropped over the ankle; the page pushes it out from
# the leg's line by a flare amount (shader) and draws bare skin on the leg inside it.
import bmesh as _bm2
_fm = bpy.data.materials.get('Flare') or bpy.data.materials.new('Flare'); me.materials.append(_fm); FLARE_MI = len(me.materials) - 1
bm = _bm2.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table()
dl = bm.verts.layers.deform.active; shp = list(bm.verts.layers.shape.values()); uvl = bm.loops.layers.uv['UVMap']
_gn = {g.index: g.name for g in cube.vertex_groups}
def _legw(v): return sum(w for g_, w in v[dl].items() if _gn[g_].startswith(('upper_leg', 'lower_leg')))
def _opq(f):
    u_ = sum((l[uvl].uv for l in f.loops), Vector((0, 0))) / len(f.loops)
    return nek[min(511, max(0, int((1 - u_.y) * 512))), min(511, max(0, int(u_.x * 512))), 3] >= 128
fl_f = [f for f in bm.faces if f.material_index == 0 and f.calc_center_median().z < FLARE_Z and f.calc_center_median().z > 0.05
        and abs(f.calc_center_median().x) < 0.36 and _opq(f) and sum(_legw(v) for v in f.verts) / len(f.verts) > 0.5]
dup = _bm2.ops.duplicate(bm, geom=fl_f + list({e for f in fl_f for e in f.edges}) + list({v for f in fl_f for v in f.verts}))
fv = [g_ for g_ in dup['geom'] if isinstance(g_, _bm2.types.BMVert)]
for f in (g_ for g_ in dup['geom'] if isinstance(g_, _bm2.types.BMFace)): f.material_index = FLARE_MI; f.smooth = True
# the leg is coarse (about 60 faces a leg here): one cut more, so the flare bends smoothly (UVs, keys, weights interpolated)
_fe = list({e for g_ in dup['geom'] if isinstance(g_, _bm2.types.BMFace) for e in g_.edges})
_sd = _bm2.ops.subdivide_edges(bm, edges=_fe, cuts=1, use_grid_fill=True)
fv = list({v for f in bm.faces if f.material_index == FLARE_MI for v in f.verts})
fvs = set(fv); low = min(v.co.z for v in fv)
def _mv(v, d):
    v.co += d
    for L in shp: v[L] += d
# hang straight: Taubin-smooth the tube, the top ring kept where it is so it meets the thigh
nbr = {v: [e.other_vert(v) for e in v.link_edges if e.other_vert(v) in fvs] for v in fv}
bm.edges.ensure_lookup_table()
# held still while smoothing: the whole ragged top under the hip (it is only shown when the tube starts that high) and
# every open edge except the hem, so nothing is dragged down into spikes
top = {v for v in fv if v.co.z > FLARE_Z - 0.07} | {v for e in bm.edges if e.is_boundary for v in e.verts if v in fvs and v.co.z > low + 0.06}
for _ in range(6):
    for k_ in (0.5, -0.53):
        mv = {v: (sum((u.co for u in nbr[v]), Vector()) / len(nbr[v]) - v.co) * k_ for v in fv if nbr[v] and v not in top}
        for v, d in mv.items(): _mv(v, d)
# never inside the leg: out from the leg's line (the middle of its slice) to at least the leg's own widest point at that
# angle plus a gap, so the smoothing can't sink it into the knee or calf
_legv = [v for v in bm.verts if v not in fvs and any(f.material_index == 0 and _opq(f) for f in v.link_faces) and v.co.z < FLARE_Z + 0.01 and abs(v.co.x) < 0.36 and _legw(v) > 0.5]
import math as _m
def _ctr(sx, z):
    pts = [v.co for v in _legv if (v.co.x > 0) == (sx > 0) and abs(v.co.z - z) < 0.02] or [Vector((0.148 * (1 if sx > 0 else -1), 0, z))]
    return sum((Vector((p.x, p.y, 0)) for p in pts), Vector()) / len(pts)
_cache = {}
def ctr(sx, z):
    k_ = (sx > 0, round(z / 0.01)); 
    if k_ not in _cache: _cache[k_] = _ctr(sx, k_[1] * 0.01)
    return _cache[k_]
def _reach(sx, z, ang):          # how far the leg's skin reaches from its line in this direction, near this height
    c = ctr(sx, z); best = 0.0
    for v in _legv:
        if (v.co.x > 0) != (sx > 0) or abs(v.co.z - z) > 0.025 or v.co.z > FLARE_Z: continue
        d = Vector((v.co.x - c.x, v.co.y - c.y, 0)); a2 = _m.atan2(d.y, d.x)
        if abs((a2 - ang + _m.pi) % (2 * _m.pi) - _m.pi) < 0.45: best = max(best, d.length)
    return best
for v in fv:
    t = max(0.0, min(1.0, (FLARE_Z - v.co.z) / (FLARE_Z - low)))
    c = ctr(v.co.x, v.co.z); d = Vector((v.co.x - c.x, v.co.y - c.y, 0)); r = d.length
    if r < 1e-6: continue
    if v in top: continue
    need = _reach(v.co.x, v.co.z, _m.atan2(d.y, d.x)) + 0.004 + 0.004 * t
    ease = min(1.0, (FLARE_Z - v.co.z) / 0.07); ease = ease * ease * (3 - 2 * ease)   # from the joint at mid-thigh, eased in
    ease *= max(0.0, min(1.0, (0.60 - v.co.z) / 0.04))   # not up the thigh: the butt's curve there would pull it out into spikes
    if r < need: _mv(v, d / r * min(0.015, need - r) * ease)
# a level hem a little over the ankle: the tube's open bottom edge is put on one height
bm.edges.ensure_lookup_table()
_rim = {v for e in bm.edges if e.is_boundary for v in e.verts if v in fvs and v.co.z < low + 0.06}   # only the bottom edge (the top's edge is ragged under the hip)
HEM_Z = low - 0.02
for v in _rim: _mv(v, Vector((0, 0, HEM_Z - v.co.z)))
for v in fv:                      # the ring above the rim eased down with it, so the last row isn't stretched
    if v in _rim: continue
    if v.co.z < low + 0.05: _mv(v, Vector((0, 0, -0.5 * (1 - (v.co.z - low) / 0.05) * 0.02)))
print('Flare faces', len(fl_f), 'lowest', round(low, 3))
bm.to_mesh(me); bm.free(); me.update()
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/out/cheep_clean.blend')
