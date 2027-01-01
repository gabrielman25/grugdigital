import sys; sys.path.insert(0,'/tmp/w'); from lib import *
mode=sys.argv[1]; out=sys.argv[2]; q=float(sys.argv[3]) if len(sys.argv)>3 else .5
random.seed(7); R=random.uniform
SIZE={'wide':(1920,1080),'tall':(1080,1350),'og':(1200,630)}[mode]
s=reset(int(SIZE[0]*q),int(SIZE[1]*q),24 if q<1 else 32)
W=bpy.data.worlds.new('w'); s.world=W; W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(.0075,.0085,.024,1); W.node_tree.nodes['Background'].inputs[1].default_value=1
# the pile
def H(x,y): return 1.55*math.exp(-((x/2.5)**2+((y-.5)/1.7)**2)) + .5*math.exp(-(((x-2.2)/1.1)**2+((y+.1)/1.0)**2)) + .38*math.exp(-(((x+2.1)/1.1)**2+((y+.2)/1.0)**2))
def N(x,y):
    e=.05; return (-(H(x+e,y)-H(x-e,y))/(2*e), -(H(x,y+e)-H(x,y-e))/(2*e))
def on(n,x,y,yaw=0,size=.5,sink=0,k=.8,lift=.12,**o):
    gx,gy=N(x,y); return put(n,x,y,H(x,y)-sink,yaw,size,tilt=(-math.atan(gy)*-1*k*-1, math.atan(gx)*k),lift=lift,**o)
# ground under it, flat dark stone; gold core so no hole shows
def grid():
    n=90; v=[];f=[]
    for j in range(n+1):
        for i in range(n+1): x=-5+10*i/n; y=-4+8*j/n; v.append((x,y,H(x,y)-.13))
    for j in range(n):
        for i in range(n): a=j*(n+1)+i; f.append((a,a+1,a+n+2,a+n+1))
    m=bpy.data.meshes.new('g'); m.from_pydata(v,[],f); k=bpy.data.materials.new('g'); k.use_nodes=True; b=k.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(.30,.13,.02,1); b.inputs['Roughness'].default_value=1; m.materials.append(k); o=bpy.data.objects.new('g',m); s.collection.objects.link(o)
grid()
BG=(.0075,.0085,.024)
def fog(k,b,a=9,z=17):
    N_=k.node_tree.nodes; L=k.node_tree.links.new; o=next(x for x in N_ if x.type=='OUTPUT_MATERIAL'); c=N_.new('ShaderNodeCameraData'); r=N_.new('ShaderNodeMapRange'); r.interpolation_type='SMOOTHSTEP'; r.inputs[1].default_value=a; r.inputs[2].default_value=z; L(c.outputs['View Distance'],r.inputs[0]); e=N_.new('ShaderNodeEmission'); e.inputs[0].default_value=(*BG,1); m=N_.new('ShaderNodeMixShader'); L(r.outputs[0],m.inputs[0]); L(b.outputs[0],m.inputs[1]); L(e.outputs[0],m.inputs[2]); L(m.outputs[0],o.inputs[0])
def plane():
    m=bpy.data.meshes.new('p'); m.from_pydata([(-40,-20,.0),(40,-20,.0),(40,40,.0),(-40,40,.0)],[],[(0,1,2,3)]); k=bpy.data.materials.new('p'); k.use_nodes=True; b=k.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(.009,.009,.024,1); b.inputs['Roughness'].default_value=1; fog(k,b); m.materials.append(k); s.collection.objects.link(bpy.data.objects.new('p',m))
plane()
# coins all over it
n=0
while n<760:
    x=R(-4.2,4.2); y=R(-2.6,2.2); h=H(x,y)
    if h<.10 and R(0,1)>.22: continue
    if h<.04 and (abs(x)>3.9 or y<-2.2): continue
    on(random.choices(['gold-coins-7','gold-coins-3','gold-bars-0','coins-7'],[9,3,.35,1.2])[0],x,y,R(0,6.28),R(.42,.62),.04,lift=.16); n+=1
T=math.pi
# the big things
on('chest-5',-1.15,-.62,-.28,1.75,.12,.35); on('chest-2',1.55,-.55,.30,1.6,.12,.35); on('chest-4',-.05,.9,.05,1.45,.02,.2)
on('chest-10',-2.75,-.35,-.5,1.25,.06,.3); on('chest-7',3.05,-.2,.55,1.3,.06,.3)
on('crown-0',.28,-1.05,.2,.95,.05); on('crown-3',-2.15,-1.25,.4,.62,.02)
on('goblet-0',.95,-1.45,2.6,.62,.03,.5); on('goblet-8',-.35,-1.55,.5,.56,.02,.5); on('goblet-0',-3.3,-1.1,.2,.55,0)
on('bars-0',1.95,-1.55,.9,.85,.02,.5); on('bars-0',-1.35,-1.75,-.6,.7,.0,.5)
on('pouch-7',2.75,-1.25,-.2,.75,0,.4); on('pouch-3',-2.9,-1.35,.4,.7,0,.4)
on('idol-3',-.55,-.95,-.25,.5,.02,.5); on('idol-1',2.35,-.95,.3,.5,.02,.5)
for g,x,y,z in (('gem-0',.0,-1.75,.3),('gem-1',-.95,-1.45,.32),('gem-2',1.45,-1.25,.34),('gem-3',-1.85,-1.75,.3),('gem-10',2.35,-1.75,.3),('gem-1',.62,-1.85,.24),('gem-0',-2.5,-1.8,.26),('gem-2',3.2,-1.6,.28)): on(g,x,y,R(0,6),z,.02,lift=.45)
for c,x,y,z in (('crystal-2',-1.95,.35,1.15),('crystal-3',2.45,.55,1.3),('crystal-8',.95,.35,.7),('crystal-2',3.6,-.9,.6),('crystal-8',-3.7,-.7,.6)): on(c,x,y,R(0,6),z,.05,.3,lift=.5)
# swords stood in the pile, point down
def sword(n,x,y,lean,yaw,size,up): 
    e=put(n,x,y,H(x,y)+up,yaw,size,tilt=(math.pi+lean[0],lean[1]),center=True,lift=.2)
for a in (('magicsword-10',-.75,.55,(.05,.26),.15,1.9,.9),('greatsword-1',1.0,.9,(-.05,-.2),-.1,2.7,1.0),('magicsword-2',2.2,.55,(.0,-.36),-.2,1.9,.95),('magicsword-0',-1.95,.3,(0,.42),.2,1.9,.95)): sword(*a)
put('roundshield-0',-.1,-.28,H(-.1,-.28)+.18,.1,.9,tilt=(-.55,0),center=True,lift=.15)
if os.path.exists('glb/toad.glb'): put('toad',.12,1.0,2.12,-.15,1.35,lift=.25)
if os.path.exists('glb/potion-1.glb'):
    for p,x,y in (('potion-0',-1.75,-1.0),('potion-1',1.05,-.95),('potion-2',-3.35,-1.75),('potion-8',3.55,-1.5)):
        if os.path.exists(f'glb/{p}.glb'): put(p,x,y,H(x,y)-.02,R(-.4,.4),.55,lift=.25)
# the cave behind
for c,x,y,sz,yaw in (('trcrystals-7',5.6,5.0,4.6,-.5),('trcrystals-10',-2.6,8.5,5.6,1.2),('trcrystals-7',1.9,9.5,6,2.2),('trcrystals-10',9.5,7.5,6,.2),)+((('trcrystals-7',-10.5,8,6,1.9),('trcrystals-1',-9.3,7.5,3.6,.4)) if mode!='og' else ()): put(c,x,y,-.25,yaw,sz,lift=.10)
for c in [c for c in ('trcrystals-1','trcrystals-7','trcrystals-10') if c in P]:
    for me,_ in P[c][0]:
        for m in me.materials: fog(m,next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'),15,27)
# light: warm on the gold, violet and blue behind
light('AREA',(-3.5,-5.5,5.2),(1,.80,.50),620,3,(0,0,.8)); light('AREA',(4.8,-3.8,2.6),(1,.66,.30),190,2,(0.6,0,.6))
light('AREA',(0,5.5,6.5),(.50,.34,1),1100,4,(0,.4,1)); light('POINT',(-5.5,3.8,2.2),(.45,.30,1),420,.6); light('POINT',(5.2,3.4,2.4),(.25,.48,1),420,.6); light('POINT',(0,7.2,2.5),(.55,.25,1),700,.8)
light('POINT',(0,.1,2.9),(1,.75,.32),60,.4)
if mode=='wide': cam((0,-15.2,4.3),(0,0,1.25),50,(-.27,.015))
if mode=='og': cam((0,-16.4,4.5),(0,0,1.3),54,(-.285,.0))
if mode=='tall': cam((0,-13.5,4),(-.15,0,1.0),60,(0,.20))
if len(sys.argv)>4:
    a,b,st=map(int,sys.argv[4].split(',')); c=s.camera; L0=c.location.copy(); import numpy
    s.cycles.samples=12; s.render.image_settings.file_format='JPEG'; s.render.image_settings.quality=95
    for i in range(a,b,st):
        f=f'{out}/{i:03d}.jpg'
        if os.path.exists(f): continue
        k=math.sin((i/71-.5)*math.pi); ang=k*.085; c.location=(L0.x*math.cos(ang)-L0.y*math.sin(ang),L0.x*math.sin(ang)+L0.y*math.cos(ang),L0.z+.12*k); c.rotation_euler=(c.location-Vector((0,0,1.25))).to_track_quat('Z','Y').to_euler(); shot(f)
else: shot(out)
