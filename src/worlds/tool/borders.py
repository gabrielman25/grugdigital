"""World borders: scenery on the same 15 stud sections as the rooms, so it drops into every empty square.
Each theme has low, mid, high and peak sections plus two landmarks of 2 x 2 sections. Whole blocks on the grid only."""
import numpy as np, zlib
from bake import Build
from pieces import TH
PIECES={}
def piece(t,tier,n=5):
    def d(f): PIECES.setdefault(t,[]).append((tier,n,f)); return f
    return d
class P(Build):
    """a build that never spills out of its square and never minds a cell that is already taken"""
    def __init__(s,name,n): super().__init__(name,''); s.n=n; s.r=np.random.default_rng(zlib.crc32(name.encode())); s.join=False
    def at(s,x,y,z,b,sh='cube',f='s',axis='y',over=True):
        if 0<=x<s.n and 0<=z<s.n and y>=0 and (over or (x,y,z) not in s.c): s.rm(x,y,z); s.put(x,y,z,b,sh,f,axis)
        return s
    def box(s,x0,y0,z0,x1,y1,z1,b,sh='cube',f='s',axis='y'):
        for x in range(x0,x1+1):
            for y in range(y0,y1+1):
                for z in range(z0,z1+1): s.at(x,y,z,b(x,y,z) if callable(b) else b,sh,f,axis)
        return s
    def cut(s,*ys):
        """take whole layers out and close up, to bring a tall piece down under the wall"""
        c={}
        for (x,y,z),v in s.c.items():
            if y not in ys: c[x,y-sum(q<y for q in ys),z]=v
        s.c=c; return s
    def top(s,x,z):
        h=getattr(s,'H',{}).get((x,z)); return h-1 if h else s.scan(x,z)
    def scan(s,x,z): return max((y for (a,y,c) in s.c if a==x and c==z),default=-1)
    def i(s,a,b): return int(s.r.integers(a,b+1))
    def pick(s,a): return a[int(s.r.integers(len(a)))]
def smooth(r,n,step=3):
    """gentle noise over n x n x 40, values -1 to 1"""
    k=n//step+3; g=r.uniform(-1,1,(k,18,k)); o=np.zeros((n,44,n))
    f=lambda v:(v*v*(3-2*v))
    for x in range(n):
        for y in range(44):
            for z in range(n):
                a,b,c=x/step,y/step,z/step; i,j,l=int(a),int(b),int(c); u,v,w=f(a-i),f(b-j),f(c-l); q=g[i:i+2,j:j+2,l:l+2]; q=q[0]*(1-u)+q[1]*u; q=q[0]*(1-v)+q[1]*v; o[x,y,z]=q[0]*(1-w)+q[1]*w
    return o
def hill(b,lo,hi,mat,top=None,c=None,power=1.,rough=1.2,flat=0):
    """ground that rises to one summit: lo at the rim, hi at the top"""
    n=b.n; c=c or (b.r.uniform(n*.3,n*.7)-.5,b.r.uniform(n*.3,n*.7)-.5); N=smooth(b.r,n); R=n*.62; H={}
    for x in range(n):
        for z in range(n):
            d=min(1,max(0,(np.hypot(x-c[0],z-c[1])-flat)/R)); H[x,z]=max(4,int(round(lo+(hi-lo)*(1-d)**power+N[x,5,z]*rough)))
    for (x,z),h in H.items():
        for y in range(h): b.put(x,y,z,(top(x,y,z,h,N) if top and y==h-1 else None) or mat(x,y,z,h,N))
    b.H=H; b.join=True; return H
def spire(b,x,z,h,m,w=1):
    """a rough needle of rock"""
    for a in range(-w,w+1):
        for c in range(-w,w+1):
            k=h-(abs(a)+abs(c))*max(2,h//(w*2+2))+b.i(-1,1)
            for y in range(max(k,0)): b.at(x+a,y,z+c,m(x+a,y,z+c) if callable(m) else m)
def blob(b,x,y,z,r,m,fl=.8):
    R=int(np.ceil(r))
    for a in range(-R,R+1):
        for e in range(-R,R+1):
            for c in range(-R,R+1):
                if (a*a+(e/fl)**2+c*c)<=r*r+.4 and not(abs(a)==R and abs(c)==R and b.r.random()<.6): b.at(x+a,y+e,z+c,m,over=False)
def tree(b,x,z,h,log,leaf,r=2.,y=None):
    y=b.top(x,z)+1 if y is None else y
    for k in range(h): b.at(x,y+k,z,log)
    blob(b,x,y+h-1,z,r,leaf)
def fir(b,x,z,h,log='spruce_log',leaf='spruce_leaves',snow=False):
    y=b.top(x,z)+1
    for k in range(h): b.at(x,y+k,z,log)
    for k in range(2,h+2):
        w=0 if k>=h else 1 if (h-k)%3 or h-k<3 else 2
        for a in range(-w,w+1):
            for c in range(-w,w+1):
                if abs(a)+abs(c)<=w: b.at(x+a,y+k,z+c,leaf,over=False)
    if snow: b.at(x,y+h+2,z,'snow','slab')
def deadtree(b,x,z,h,log='dark_oak_log'):
    y=b.top(x,z)+1
    for k in range(h): b.at(x,y+k,z,log)
    for k,(dx,dz) in zip((h-1,h-2,h-3,h-1),((1,0),(-1,0),(0,1),(0,-1))):
        if k<1: continue
        b.at(x+dx,y+k,z+dz,log,axis='x' if dx else 'z',over=False); b.at(x+2*dx,y+k+1,z+2*dz,log,over=False); b.at(x+2*dx,y+k,z+2*dz,log,axis='x' if dx else 'z',over=False)
def roof(b,x0,z0,x1,z1,y,m,cap=None):
    """a hipped roof of stairs"""
    while x0<=x1 and z0<=z1:
        if x0==x1 or z0==z1: b.box(x0,y,z0,x1,y,z1,m); y+=1; break
        for x in range(x0,x1+1):
            for z in range(z0,z1+1):
                f=('s' if z==z0 else 'n' if z==z1 else '')+('e' if x==x0 else 'w' if x==x1 else ''); b.at(x,y,z,m,'stairs',f) if f else b.at(x,y,z,m)
        x0+=1;z0+=1;x1-=1;z1-=1;y+=1
    if cap: b.at((x0+x1)//2,y,(z0+z1)//2,cap,'fence'); 
    return y
def teeth(b,x0,z0,x1,z1,y,m):
    for x in range(x0,x1+1):
        for z in range(z0,z1+1):
            if x in(x0,x1) or z in(z0,z1):
                if (x-x0+z-z0)%2==0: b.at(x,y,z,m)
tiers=lambda: (('Low_1',4,6),('Low_2',4,6),('Low_3',4,7),('Low_4',4,5),('Mid_1',6,11),('Mid_2',7,12),('Mid_3',6,10),('High_1',9,17),('High_2',10,18),('High_3',8,16),('Peak_1',13,26),('Peak_2',12,23))
def land(t,style,extra=None,power=1.,rough=1.2):
    """one hill for every tier, dressed by the theme"""
    for n,lo,hi in tiers():
        def f(b,n=n,lo=lo,hi=hi):
            mat,top=style; hill(b,lo,hi,mat,top,power=power,rough=rough); extra and extra(b,n.split('_')[0],int(n[-1]))
        piece(t,n)(f)
tall=lambda b: sorted(((b.top(x,z),x,z) for x in range(1,b.n-1) for z in range(1,b.n-1)),reverse=True)
edge=lambda b: sorted((b.top(x,z),x,z) for x in range(1,b.n-1) for z in range(1,b.n-1))
# ---------------------------------------------------------------- Dungeon: grey mountains
def rock(x,y,z,h,N):
    v=N[x,y,z]; return 'cobblestone' if v>.52 else 'andesite' if v<-.45 else 'mossy_cobblestone' if y<5 and v>.36 else 'stone'
def rocktop(x,y,z,h,N): return 'grass_block' if h<8 else 'snow' if h>=15 else 'gravel' if N[x,9,z]>.4 else None
def _x(b,t,i):
    if t=='Low': [fir(b,x,z,b.i(4,6)) for _,x,z in edge(b)[:1 if i!=4 else 0]]; i==4 and b.at(2,b.top(2,2)+1,2,'mossy_cobblestone','stairs','n').at(3,b.top(3,2)+1,2,'cobblestone').at(1,b.top(1,3)+1,3,'fern')
    elif t=='Mid' and i<3: fir(b,*edge(b)[0][1:],b.i(5,7))
    if t in('High','Mid'):   # a vein of ore in the face
        o=b.pick(['gold_ore','diamond_ore','emerald_ore']); s=b.i(0,3); a=b.i(1,3); y=b.i(3,6)
        for k in range(3): p=(a+(k==2),0) if s<2 else (a+(k==2),4); q=(p[0],y+(k==1),p[1]); q=q if s%2 else (q[2],q[1],q[0]); (q in b.c) and b.at(*q,o)
land('Dungeon',(rock,rocktop),_x,power=1.1)
@piece('Dungeon','Great_Peak',10)
def _(b): hill(b,7,20,rock,rocktop,c=(4.7,4.4),power=1.1,rough=1.4); [fir(b,x,z,5) for x,z in ((1,1),(8,7))]
@piece('Dungeon','Watchtower',10)
def _(b):
    hill(b,5,11,rock,rocktop,c=(5,5),power=.8,flat=2); y=11
    b.box(3,6,3,6,y+5,6,lambda x,y,z:'stone_bricks' if (x*3+y*5+z*7)%6 else 'cracked_stone_bricks'); b.box(2,y+6,2,7,y+6,7,'stone_bricks'); teeth(b,2,2,7,7,y+7,'stone_bricks')
    for k in (y+1,y+4):
        for x,z in ((3,4),(6,5),(4,3),(5,6)): b.at(x,k,z,'glowstone')
    b.at(4,y+7,4,'spruce_planks').at(4,y+8,4,'fire')
# ---------------------------------------------------------------- Temple: banded mesas and pyramids
BAND=['sandstone','sandstone','cut_red_sandstone','orange_terracotta','red_sandstone','white_terracotta','orange_terracotta','terracotta','red_sandstone','yellow_terracotta']
def mesa(b,h,top='red_sand',inset=0,steps=2):
    n=b.n; N=smooth(b.r,n); 
    for x in range(n):
        for z in range(n):
            e=min(x,z,n-1-x,n-1-z)+N[x,4,z]*1.3; k=h if e>=inset+.2 else h-(2+steps) if e>-.4 else h-2*(2+steps); k=max(4,int(k))
            for y in range(k): b.put(x,y,z,top if y==k-1 else BAND[y%10])
    b.join=True
for n,lo,hi in tiers():
    def f(b,n=n,hi=hi):
        t,i=n.split('_'); mesa(b,hi+(-1 if t=='Low' else 0),'sand' if t=='Low' else 'red_sand',inset=0 if t=='Low' else .6,steps=0 if t=='Low' else int(i)+(2 if t=='Peak' else 0))
        if t=='Low' or i=='3':
            _,x,z=edge(b)[b.i(0,3)]; y=b.top(x,z)+1
            if i=='4': b.at(x,y,z,'dead_bush'); b.at(2,b.top(2,2)+1,2,'sandstone','slab')
            else: [b.at(x,y+k,z,'cactus','cactus') for k in range(b.i(2,4))]
    piece('Temple',n)(f)
@piece('Temple','Pyramid',10)
def _(b):
    b.box(0,0,0,9,2,9,'sandstone'); b.box(0,3,0,9,3,9,'sand')
    for k in range(5):
        for j in range(3): b.box(k,4+k*3+j,k,9-k,4+k*3+j,9-k,'chiseled_sandstone' if j==2 else 'cut_sandstone')
    b.box(4,19,4,5,19,5,'gold_block'); b.box(4,4,0,5,6,0,'lapis_block'); b.box(4,4,9,5,6,9,'lapis_block'); b.box(0,4,4,0,6,5,'lapis_block'); b.box(9,4,4,9,6,5,'lapis_block')
@piece('Temple','Obelisks',10)
def _(b):
    mesa(b,5,'sand',inset=0,steps=0)
    for x,z,h in ((2,2,9),(6,6,12)):
        y=b.top(x,z)+1; b.box(x-1,y,z-1,x+2,y,z+2,'cut_sandstone'); b.box(x,y+1,z,x+1,y+h,z+1,lambda a,k,c:'lapis_block' if (k-y)%6==4 else 'sandstone'); roof(b,x,z,x+1,z+1,y+h+1,'sandstone'); b.box(x,y+h+1,z,x+1,y+h+1,z+1,'gold_block')
# ---------------------------------------------------------------- House: green hills and woods
dirt=lambda x,y,z,h,N:'dirt' if y>=h-4 else 'stone' if N[x,y,z]>-.3 else 'cobblestone'
green=lambda x,y,z,h,N:'grass_block'
WOOD=[('oak_log','oak_leaves'),('birch_log','birch_leaves_green'),('oak_log','autumn_leaves'),('dark_oak_log','dark_oak_leaves')]
def _x(b,t,i):
    e=edge(b)
    if t=='Low':
        if i==4: [b.at(x,b.top(x,z)+1,z,f) for (_,x,z),f in zip(e[::2],('rose','dandelion','oxeye_daisy','short_grass'))]
        else: tree(b,2,2,b.i(4,5),*WOOD[i-1],r=2.2)
    elif t=='Mid': tree(b,b.i(1,3),b.i(1,3),b.i(5,7),*WOOD[i-1],r=2.3)
    elif t=='High': fir(b,*tall(b)[0][1:],7) if i==2 else tree(b,2,2,6,*WOOD[i],r=2.4)
    else: fir(b,*tall(b)[0][1:],7); fir(b,*e[0][1:],6)
land('House',(dirt,green),_x,power=.9)
@piece('House','Great_Oak',10)
def _(b):
    hill(b,5,9,dirt,green,c=(4.5,4.5)); y=7; b.box(4,y,4,5,y+7,5,'oak_log')
    for x,z in ((3,4),(6,5),(4,6),(5,3)): b.box(x,y-2,z,x,y+1+(x%2),z,'oak_log')
    for x,z,k,r in ((4,5,9,3.8),(2,3,6,2.4),(7,6,7,2.5),(6,2,8,2.4),(3,7,6,2.4)): blob(b,x,y+k,z,r,'oak_leaves')
@piece('House','Windmill_Hill',10)
def _(b):
    hill(b,4,8,dirt,green,c=(4.5,5),power=.7,flat=2); y=7; b.box(3,y-3,4,6,y+1,7,'cobblestone'); b.box(3,y+2,4,6,y+7,7,lambda x,k,z:'spruce_log' if x in(3,6) and z in(4,7) else 'white_terracotta'); roof(b,2,3,7,8,y+8,'dark_oak_planks')
    cx,cz,cy=4,3,y+7; b.at(cx,cy,cz,'spruce_log',axis='z')
    for dx,dy in ((1,1),(-1,1),(1,-1),(-1,-1)):
        for k in range(1,6): b.at(cx+dx*k,cy+dy*k,cz,'spruce_planks','fence','x'); k>1 and b.at(cx+dx*k,cy+dy*(k-1),cz,'white_wool',over=False)
    tree(b,1,8,5,'oak_log','oak_leaves',2)
# ---------------------------------------------------------------- Crypt: black spires and dead woods
def grave(x,y,z,h,N): v=N[x,y,z]; return 'coal_block' if v>.4 else 'nether_bricks' if v<-.55 else 'obsidian'
def gravetop(x,y,z,h,N): return 'soul_sand' if h<12 else None
def _x(b,t,i):
    if t=='Low':
        if i==4:
            for x,z in ((1,1),(3,1),(1,3),(3,3)): y=b.top(x,z)+1; b.at(x,y,z,'stone_bricks').at(x,y+1,z,'stone_bricks','slab')
        else: deadtree(b,2,2,b.i(4,6))
    elif t=='Mid':
        if i==1: deadtree(b,*tall(b)[0][1:],6)
        else: spire(b,2,2,15+i,lambda x,y,z:'end_stone_bricks' if y%5==4 else 'nether_bricks')
    else:
        y=b.top(2,2); h=(17,19,16)[i-1] if t=='High' else (25,22)[i-1]; b.box(1,y-3,1,3,h,3,'nether_bricks'); [b.at(x,h-3+k,z,'magma') for k in (0,1) for x,z in ((2,1),(2,3),(1,2),(3,2))]
        b.box(0,h+1,0,4,h+1,4,'red_nether_bricks'); teeth(b,0,0,4,4,h+2,'nether_bricks') if i==2 else (roof(b,0,0,4,4,h+2,'nether_bricks'),b.at(2,h+5,2,'nether_bricks','fence').at(2,h+6,2,'nether_bricks','fence'))
for n,lo,hi in tiers():
    def f(b,n=n,lo=lo,hi=hi):
        t,i=n.split('_'); hill(b,min(lo,7),hi if t=='Low' else min(hi,11),grave,gravetop,rough=1.2); _x2(b,t,int(i))
    piece('Crypt',n)(f)
_x2=_x
@piece('Crypt','Cathedral',10)
def _(b):
    b.box(0,0,0,9,4,9,'obsidian'); b.box(0,5,0,9,5,9,'soul_sand'); M='nether_bricks'
    b.box(2,6,1,7,15,9,lambda x,y,z:'red_nether_bricks' if y in(6,15) else M)
    for z in (2,4,6,8):
        for x in (2,7): b.box(x,9,z,x,12,z,'magma'); b.at(1 if x==2 else 8,6,z-1,M).at(1 if x==2 else 8,7,z-1,M).at(1 if x==2 else 8,8,z-1,M,'stairs','e' if x==2 else 'w')
    for k in range(3): b.box(2+k,16+k,1,2+k,16+k,9,M,'stairs','e'); b.box(7-k,16+k,1,7-k,16+k,9,M,'stairs','w'); b.box(3+k,16+k,1,6-k,16+k,9,M)
    for x in (1,6): b.box(x,6,0,x+2,22,2,M); [b.at(x+1,k,0,'magma') for k in (17,18,19)]; roof(b,x,0,x+2,2,23,'red_nether_bricks'); b.at(x+1,25,1,M,'fence').at(x+1,26,1,M,'fence')
    b.box(4,6,1,5,8,1,'dark_oak_planks'); b.at(4,11,1,'redstone_lamp').at(5,11,1,'redstone_lamp').at(4,12,1,'redstone_lamp').at(5,12,1,'redstone_lamp'); b.cut(1,2,3,13,14,15,21)
@piece('Crypt','Giant_Dead_Tree',10)
def _(b):
    hill(b,5,7,grave,gravetop,c=(4.5,4.5),rough=.6); L='dark_oak_log'; b.box(4,5,4,5,20,5,L)
    for x,z in ((3,4),(6,5),(5,3),(4,6)): b.box(x,4,z,x,10,z,L)
    for dx,dz,y,l in ((1,0,13,4),(-1,0,16,4),(0,1,15,4),(0,-1,18,4),(1,0,20,3),(-1,0,11,3)):
        x,z=(5 if dx>0 else 4),(5 if dz>0 else 4)
        for k in range(1,l+1): b.at(x+dx*k,y+k//2,z+dz*k,L,axis='x' if dx else 'z')
        for k in range(1,4): b.at(x+dx*l,y+l//2+k,z+dz*l,L)
    b.box(4,21,4,4,24,4,L); b.box(5,21,5,5,22,5,L); b.cut(1,7,8,9,10)
# ---------------------------------------------------------------- Sunken: sea stacks and coral
def reef(x,y,z,h,N): v=N[x,y,z]; return 'prismarine_bricks' if v>.5 else 'dark_prismarine' if v<-.3 else 'prismarine'
def reeftop(x,y,z,h,N): return 'sand' if h<8 else 'wet_sponge' if N[x,9,z]>.55 else None
CORAL=['brain_coral_block','tube_coral_block','horn_coral_block','bubble_coral_block']; SPRIG=['brain_coral','tube_coral','horn_coral','bubble_coral']
def coral(b,x,z,h,m):
    y=b.top(x,z)+1; b.box(x,y,z,x,y+h-1,z,m)
    for k,(dx,dz) in enumerate(((1,0),(0,1),(-1,0),(0,-1))):
        q=y+1+(k*2)%max(1,h-1); b.at(x+dx,q,z+dz,m); k%2==0 and b.at(x+dx,q+1,z+dz,m); k%2 and b.at(x+2*dx,q,z+2*dz,m).at(x+2*dx,q+1,z+2*dz,m)
def _x(b,t,i):
    if t=='Low':
        if i<4: coral(b,2,2,b.i(3,5),CORAL[i-1])
        for j,(x,z) in enumerate(((0,1),(4,3),(1,4),(3,0))): b.at(x,b.top(x,z)+1,z,SPRIG[(j+i)%4],over=False)
    elif t=='Mid': coral(b,*tall(b)[0][1:],5,CORAL[i]); coral(b,*edge(b)[0][1:],3,CORAL[(i+2)%4])
    else:
        for k in range(2): x,z=b.i(0,4),b.i(0,4); b.at(x,b.top(x,z)+1,z,CORAL[(i+k)%4])
        b.at(2,b.top(2,2),2,'sea_lantern')
land('Sunken',(reef,reeftop),_x,power=1.5,rough=1.5)
@piece('Sunken','Coral_Tree',10)
def _(b):
    hill(b,5,9,reef,reeftop,c=(4.5,4.5)); M='brain_coral_block'; b.box(4,6,4,5,17,5,M)
    for dx,dz,y,l,m in ((1,0,11,3,M),(-1,0,13,3,M),(0,1,12,3,M),(0,-1,14,3,M)):
        x,z=(5 if dx>0 else 4),(5 if dz>0 else 4); [b.at(x+dx*k,y,z+dz*k,m) for k in range(1,l+1)]; b.box(x+dx*l,y,z+dz*l,x+dx*l,y+5,z+dz*l,m); blob(b,x+dx*l,y+6,z+dz*l,1.2,'bubble_coral_block')
    blob(b,4,19,4,2.2,'bubble_coral_block'); coral(b,1,1,4,'tube_coral_block'); coral(b,8,8,4,'horn_coral_block'); b.cut(1,2)
@piece('Sunken','Drowned_Temple',10)
def _(b):
    b.box(0,0,0,9,4,9,reef2); b.box(0,5,0,9,5,9,'sand'); b.box(1,6,1,8,7,8,'prismarine_bricks')
    for x in (1,4,5,8):
        for z in (1,8): b.box(x,8,z,x,16,z,'dark_prismarine'); b.box(z,8,x,z,16,x,'dark_prismarine')
    b.box(3,8,3,6,16,6,'prismarine_bricks'); [b.at(x,12,z,'sea_lantern').at(x,11,z,'sea_lantern') for x,z in ((3,4),(6,5),(4,3),(5,6))]
    b.box(0,17,0,9,17,9,'prismarine_bricks'); roof(b,0,0,9,9,18,'prismarine'); b.box(4,22,4,5,23,5,'sea_lantern'); b.at(8,6,0,'brain_coral').at(0,6,4,'tube_coral').at(9,6,7,'horn_coral'); b.cut(1,2,10,14)
reef2=lambda x,y,z:'dark_prismarine' if (x*5+y*3+z*7)%9<3 else 'prismarine'
# ---------------------------------------------------------------- Palace: a walled city
WC='white_concrete';PU='purple_concrete';QZ='chiseled_quartz_block'
def keep(b,x0,z0,x1,z1,y0,h,cap='roof',m=WC,band='yellow_concrete',flag=True):
    b.box(x0,y0,z0,x1,y0+h-1,z1,lambda x,y,z:'quartz_pillar' if (x in(x0,x1) and z in(z0,z1)) else band if y==y0+h-2 else m); cx,cz=(x0+x1)//2,(z0+z1)//2
    for y in range(y0+3,y0+h-3,4):
        for k in (0,1):
            for x,z in ((cx,z0),(cx,z1),(x0,cz),(x1,cz)): b.at(x,y+k,z,'blue_stained_glass')
    y=y0+h
    if cap=='roof':
        y=roof(b,x0,z0,x1,z1,y,PU)
        if flag: b.at(cx,y,cz,'gold_block','fence').at(cx,y+1,cz,'gold_block','fence')
    else: teeth(b,x0,z0,x1,z1,y,m)
def base(b,h,g='grass_block',m='stone_bricks'): b.box(0,0,0,b.n-1,h-2,b.n-1,m); b.box(0,h-1,0,b.n-1,h-1,b.n-1,g); b.join=True
@piece('Palace','Low_1')
def _(b): base(b,4); b.box(0,4,0,4,4,4,'birch_leaves_green'); [b.rm(x,4,z).at(x,4,z,'red_tulip' if (x+z)%2 else 'white_tulip') for x in (1,2,3) for z in (1,2,3)]
@piece('Palace','Low_2')
def _(b): b.H={(2,2):4}; base(b,4,QZ); b.at(2,3,2,'grass_block'); tree(b,2,2,4,'birch_log','blossom_leaves',2.2)
@piece('Palace','Low_3')
def _(b): b.box(0,0,0,4,4,4,WC); b.box(0,4,0,4,4,4,'yellow_concrete'); b.box(0,5,0,4,5,4,WC); teeth(b,0,0,4,4,6,WC)
@piece('Palace','Low_4')
def _(b): base(b,4); [b.box(x,4,z,x,5+(x+z)//4,z,'birch_leaves_green') for x in (0,2,4) for z in (0,2,4)]
@piece('Palace','Mid_1')
def _(b): keep(b,0,0,4,4,0,10,'teeth')
@piece('Palace','Mid_2')
def _(b): b.box(0,0,0,4,6,4,WC); keep(b,0,0,4,4,0,7)
@piece('Palace','Mid_3')
def _(b): base(b,4); keep(b,0,0,4,4,3,8,m='light_gray_concrete')
@piece('Palace','High_1')
def _(b): keep(b,0,0,4,4,0,14)
@piece('Palace','High_2')
def _(b): b.box(0,0,0,4,8,4,WC); teeth(b,0,0,4,4,9,WC); keep(b,1,1,3,3,9,8)
@piece('Palace','High_3')
def _(b): keep(b,0,0,4,4,0,16,'teeth',m='light_gray_concrete'); b.at(2,16,2,'spruce_planks','fence').at(2,17,2,'red_wool').at(2,18,2,'red_wool')
@piece('Palace','Peak_1')
def _(b): b.box(0,0,0,4,15,4,WC); b.box(0,15,0,4,15,4,'yellow_concrete'); teeth(b,0,0,4,4,16,WC); keep(b,1,1,3,3,16,8)
@piece('Palace','Peak_2')
def _(b): keep(b,0,0,4,4,0,20)
@piece('Palace','Great_Keep',10)
def _(b):
    base(b,4); keep(b,1,1,8,8,0,18,'teeth'); keep(b,3,3,6,6,18,9)
    for x in (0,7):
        for z in (0,7): keep(b,x,z,x+2,z+2,0,21,flag=False)
    b.cut(1,2,*range(5,13),19)
@piece('Palace','Gatehouse',10)
def _(b):
    base(b,4); b.box(0,3,2,9,12,7,WC); b.box(0,12,2,9,12,7,'yellow_concrete'); teeth(b,0,2,9,7,13,WC)
    for z in (2,7): b.box(3,4,z,6,8,z,'dark_oak_planks'); b.at(3,8,z,QZ).at(6,8,z,QZ); b.box(3,9,z,6,10,z,PU); b.at(4,9,z,'gold_block').at(5,9,z,'gold_block')
    for x in (0,7): keep(b,x,1,x+2,3,3,15); keep(b,x,6,x+2,8,3,15)
    b.cut(1,2)
# ---------------------------------------------------------------- Factory: chimneys, tanks and stacks of containers
BR='bricks';IR='iron_block';GC='gray_concrete'
def slabs(b,h=4): b.box(0,0,0,b.n-1,h-1,b.n-1,lambda x,y,z:'smooth_stone' if y==h-1 else 'cobblestone'); b.join=True
def chimney(b,x,z,y,h):
    b.box(x-1,y,z-1,x+1,y+h-1,z+1,lambda a,k,c:('red_concrete' if ((y+h-1-k)//2)%2==0 else 'white_concrete') if k>=y+h-6 else BR); b.at(x,y+h-1,z,'magma').at(x,y+h,z,'fire')
def boxes(b,y,rows,cols=('red_concrete','blue_concrete','orange_concrete','green_concrete','light_blue_concrete','yellow_concrete')):
    for r in range(rows):
        for k,(z0,z1) in enumerate(((0,1),(3,4))):
            c=b.pick(cols); x0=b.i(0,1) if r else 0
            for yy in (0,1): b.box(x0,y+r*2+yy,z0,x0+(4 if not x0 else 3),y+r*2+yy,z1,c)
        b.box(0,y+r*2,2,4,y+r*2+1,2,GC) if r<rows-1 else 0
def plant(b,h,m=BR,saw=True):
    b.box(0,0,0,4,h-1,4,lambda x,y,z:GC if y==0 or (x in(0,4) and z in(0,4)) else 'glowstone' if y%4==2 and (x+z)%2==0 else 'black_stained_glass' if y%4==2 else m); b.box(0,h,0,4,h,4,'smooth_stone')
    if saw: [b.box(0,h+1,z,4,h+1,z,IR,'stairs','n' if z%2 else 's') for z in (0,1,3,4)]
def tank(b,y,h,band='yellow_concrete'):
    for x in range(5):
        for z in range(5):
            if (x in(0,4))+(z in(0,4))<2: b.box(x,y,z,x,y+h-1,z,lambda a,k,c:band if k==y+h-2 else 'light_gray_concrete'); b.at(x,y+h,z,'light_gray_concrete','slab')
@piece('Factory','Low_1')
def _(b): slabs(b); boxes(b,4,1)
@piece('Factory','Low_2')
def _(b): plant(b,5)
@piece('Factory','Low_3')
def _(b): slabs(b); tank(b,4,4)
@piece('Factory','Low_4')
def _(b): slabs(b); b.box(0,4,0,4,4,0,IR).box(0,4,4,4,5,4,'orange_concrete'); b.box(1,4,2,2,5,2,'stripped_spruce_log',axis='z'); b.at(4,4,2,'orange_concrete').at(1,6,2,'oak_planks','slab')
@piece('Factory','Mid_1')
def _(b): plant(b,9)
@piece('Factory','Mid_2')
def _(b): slabs(b); tank(b,4,8,'red_concrete')
@piece('Factory','Mid_3')
def _(b): slabs(b); boxes(b,4,4)
@piece('Factory','High_1')
def _(b): plant(b,8,saw=False); chimney(b,2,2,9,12)
@piece('Factory','High_2')
def _(b): plant(b,15,m='light_gray_concrete'); 
@piece('Factory','High_3')
def _(b): slabs(b); tank(b,4,12,'orange_concrete'); b.box(2,17,2,2,19,2,IR,'fence'); b.at(2,20,2,'danger')
@piece('Factory','Peak_1')
def _(b): plant(b,12,saw=False); chimney(b,2,2,13,15)
@piece('Factory','Peak_2')
def _(b): plant(b,18,saw=False,m='gray_concrete'); b.box(0,19,0,4,19,4,'orange_concrete'); b.box(1,20,1,1,24,1,IR,'fence'); b.at(1,25,1,'danger'); b.box(3,20,2,4,21,4,IR)
@piece('Factory','Cooling_Towers',10)
def _(b):
    slabs(b)
    for cx,cz,h in ((4.5,4.5,17),):
        for y in range(4,h+3):
            t=(y-4)/(h-1); r=4.9-2.2*np.sin(min(1,t*1.25)*np.pi/2)+max(0,t-.75)*2.4
            for x in range(10):
                for z in range(10):
                    d=np.hypot(x-cx,z-cz)
                    if d<=r and (d>r-1.5 or y==h): b.at(x,y,z,'red_concrete' if y in(h+1,h+2) else 'white_concrete' if y>h-2 else 'light_gray_concrete' if y>6 else GC)
@piece('Factory','Power_Station',10)
def _(b):
    b.box(0,0,0,9,11,5,lambda x,y,z:GC if y==0 or x%3==0 else 'glowstone' if y%4==2 else 'black_stained_glass' if y%4==3 else BR); b.box(0,12,0,9,12,5,'smooth_stone'); b.box(0,0,6,9,3,9,lambda x,y,z:'smooth_stone' if y==3 else 'cobblestone')
    for x,h in ((1,5),(4,6),(7,5)): chimney(b,x,2,13,h)
    for x in (1,4,7): b.box(x,4,7,x+1,7,8,'light_gray_concrete'); b.box(x,6,7,x+1,6,8,'yellow_concrete'); b.box(x,8,7,x+1,8,8,IR,'slab')
# ---------------------------------------------------------------- Frost: white peaks and ice
def ice(x,y,z,h,N): v=N[x,y,z]; return 'snow' if y>=h-2 and v>-.4 else 'ice' if v<-.5 else 'cobblestone' if v>.4 else 'stone'
def icetop(x,y,z,h,N): return 'snow'
def _x(b,t,i):
    if t=='Low': fir(b,2,2,b.i(5,7),snow=True) if i<4 else [spire(b,x,z,b.top(x,z)+h,'ice',0) for x,z,h in ((1,1,4),(3,2,6),(2,4,3))]
    elif t=='Mid': fir(b,*edge(b)[0][1:],6,snow=True) if i<3 else spire(b,2,2,15,'ice')
    elif t=='High' and i==3: spire(b,2,2,22,'ice')
    elif t=='High': fir(b,*edge(b)[0][1:],6,snow=True)
land('Frost',(ice,icetop),_x,power=1.2)
@piece('Frost','White_Horn',10)
def _(b): hill(b,7,20,ice,icetop,c=(4.4,4.8),power=1.2,rough=1.4); [fir(b,x,z,6,snow=True) for x,z in ((1,8),(8,1))]
@piece('Frost','Ice_Crown',10)
def _(b):
    hill(b,6,9,ice,icetop,c=(4.5,4.5))
    for x,z,h,w in ((4,4,18,2),(1,2,12,1),(8,3,14,1),(2,7,13,1),(7,7,15,1)): spire(b,x,z,h,lambda x,y,z:'ice' if (x+y*2+z)%7 else 'ice',w)
# ---------------------------------------------------------------- Jungle: giant trees and lost temples
soil=lambda x,y,z,h,N:'dirt' if y>=h-3 else 'mossy_cobblestone' if N[x,y,z]>0 else 'cobblestone'
def giant(b,x,z,h,r=2.4,log='jungle_log',leaf='jungle_leaves',y=None):
    y=b.top(x,z)+1 if y is None else y; b.box(x,y,z,x,y+h,z,log)
    blob(b,x,y+h,z,r,leaf,.6); blob(b,x,y+h+2,z,r*.6,leaf)
    for _ in range(4):   # hanging vines of leaves
        a,c=b.i(0,b.n-1),b.i(0,b.n-1); t=[k for (p,k,q) in b.c if p==a and q==c and b.c[p,k,q][0]==leaf]
        if t:
            for k in range(b.i(1,3)): b.at(a,min(t)-1-k,c,leaf,over=False) if min(t)-1-k>b.H.get((a,c),0)+1 else 0
def _x(b,t,i):
    if t=='Low':
        if i==4: [blob(b,x,b.top(x,z)+1,z,1.1,'jungle_leaves') for x,z in ((1,1),(3,3))]; b.at(3,b.top(3,1)+1,1,'fern').at(1,b.top(1,3)+1,3,'blue_orchid')
        else: giant(b,2,2,b.i(4,6),2.3); b.at(0,b.top(0,4)+1,4,'fern',over=False)
    elif t=='Mid': giant(b,b.i(1,3),b.i(1,3),8+i,2.5); blob(b,*[(q[1],q[0]+1,q[2]) for q in edge(b)[:1]][0],1,'oak_leaves')
    elif t=='High': giant(b,2,2,8+i,2.5); giant(b,1,3,5,1.8,'oak_log','oak_leaves')
    else: giant(b,2,2,16+i,2.8); giant(b,3,1,10,2.,'dark_oak_log','dark_oak_leaves')
for n,lo,hi in tiers():
    def f(b,n=n,lo=lo,hi=hi): t,i=n.split('_'); hill(b,{'Low':4,'Mid':4,'High':5,'Peak':6}[t],{'Low':6,'Mid':7,'High':9,'Peak':10}[t],soil,green); _x3(b,t,int(i))
    piece('Jungle',n)(f)
_x3=_x
@piece('Jungle','Lost_Temple',10)
def _(b):
    b.box(0,0,0,9,3,9,'mossy_cobblestone'); b.box(0,4,0,9,4,9,'grass_block'); m=lambda x,y,z:['stone_bricks','mossy_stone_bricks','stone_bricks','mossy_cobblestone','cracked_stone_bricks'][(x*3+y*5+z*7)%5]
    for k in range(4): b.box(k,5+k*4,k,9-k,8+k*4,9-k,m)
    for y in range(16): d=y//4; b.at(4,5+y,d,'cobblestone').at(5,5+y,d,'cobblestone')
    b.box(3,21,3,6,24,6,m); b.box(4,21,3,5,23,3,'obsidian'); b.box(2,25,2,7,25,7,'chiseled_stone_bricks'); b.box(4,26,4,5,26,5,'gold_block'); [blob(b,x,y,z,1.3,'jungle_leaves') for x,y,z in ((0,6,8),(9,6,2),(8,13,8),(2,17,7))]; b.cut(1,2,8,12,16,20,22)
@piece('Jungle','Giant_Tree',10)
def _(b):
    hill(b,5,9,soil,green,c=(4.5,4.5)); L='jungle_log'; b.box(4,5,4,5,16,5,L)
    for x,z in ((3,4),(6,5),(5,3),(4,6),(3,5),(6,4)): b.box(x,4,z,x,8+(x*z)%5,z,L)
    for x,z,y,r in ((4,4,16,4.2),(1,4,11,2.3),(8,5,12,2.4),(5,8,10,2.3),(4,1,13,2.3)): blob(b,x,y,z,r,'jungle_leaves',.6)
    for dx,dz,y in ((-1,0,10),(1,0,11),(0,1,9),(0,-1,12)): [b.at((5 if dx>0 else 4)+dx*k,y,(5 if dz>0 else 4)+dz*k,L,axis='x' if dx else 'z') for k in (1,2)]
    b.at(1,b.top(1,8)+1,8,'fern',over=False)
# ---------------------------------------------------------------- Space: skyscrapers
def sky(b,x0,z0,x1,z1,y0,h,wall,glass,lit='glowstone',style=0,p=.16,roofm=None):
    """a tower block: piers at the corners, floors of glass, some windows lit"""
    for y in range(y0,y0+h):
        for x in range(x0,x1+1):
            for z in range(z0,z1+1):
                e=(x in(x0,x1))+(z in(z0,z1)); 
                if not e and y!=y0+h-1: b.at(x,y,z,wall); continue
                k=y-y0; i=(x-x0) if z in(z0,z1) else (z-z0)
                band=k==0 or k==h-1 or (style==0 and k%3==0) or (style==1 and i%2==0) or (style==2 and k%5==0) or (style==3 and k%2==0)
                b.at(x,y,z,wall if e==2 and style!=3 or band or not e else lit if b.r.random()<p else glass)
    if roofm: b.box(x0,y0+h,z0,x1,y0+h,z1,roofm,'slab')
def mast(b,x,z,y,h): b.box(x,y,z,x,y+h-1,z,IR,'fence'); b.at(x,y+h,z,'danger')
pave=lambda b: (b.box(0,0,0,b.n-1,1,b.n-1,lambda x,y,z:'light_gray_concrete' if y else 'stone'),setattr(b,'join',True))
BG='blue_stained_glass';CG='cyan_stained_glass';KG='black_stained_glass';LG='light_blue_stained_glass'
@piece('Space','Low_1')
def _(b): sky(b,0,0,4,4,0,6,WC,BG,style=0); b.box(1,6,1,2,6,2,IR)
@piece('Space','Low_2')
def _(b): sky(b,0,0,4,4,0,5,'light_gray_concrete',KG,style=3,p=.3); b.box(0,5,0,4,5,4,'cyan_concrete','slab')
@piece('Space','Low_3')
def _(b): pave(b); b.box(0,2,0,4,3,4,'gray_concrete'); b.box(0,4,0,4,4,4,'grass_block'); tree(b,2,2,3,'birch_log','birch_leaves_green',1.6)
@piece('Space','Low_4')
def _(b): sky(b,0,0,4,4,0,4,WC,CG,'sea_lantern',style=1,p=.3); b.box(1,4,1,3,4,3,IR,'slab'); b.at(0,4,0,'sea_lantern').at(4,4,4,'sea_lantern')
@piece('Space','Mid_1')
def _(b): sky(b,0,0,4,4,0,11,'light_gray_concrete',BG,style=0); b.box(3,11,3,4,11,4,IR)
@piece('Space','Mid_2')
def _(b): sky(b,0,0,4,4,0,8,WC,KG,style=1); sky(b,1,1,3,3,8,4,WC,KG,style=0)
@piece('Space','Mid_3')
def _(b): sky(b,0,0,4,4,0,9,'blue_concrete',LG,style=3); b.box(0,9,0,4,9,4,WC,'slab')
@piece('Space','High_1')
def _(b): sky(b,0,0,4,4,0,17,'gray_concrete',LG,style=0); mast(b,2,2,17,3)
@piece('Space','High_2')
def _(b): sky(b,0,0,4,4,0,12,WC,BG,style=2); sky(b,1,1,3,3,12,6,WC,BG,style=2); mast(b,2,2,18,2)
@piece('Space','High_3')
def _(b): sky(b,0,0,4,4,0,16,'cyan_concrete',KG,style=1); b.box(1,16,1,3,16,3,'cyan_concrete'); b.at(2,17,2,'sea_lantern')
@piece('Space','Peak_1')
def _(b): sky(b,0,0,4,4,0,18,'light_gray_concrete',BG,style=0); sky(b,0,0,3,3,18,5,'light_gray_concrete',BG,style=0); sky(b,1,1,2,2,23,3,WC,BG,style=0); mast(b,1,1,26,4)
@piece('Space','Peak_2')
def _(b): sky(b,0,0,4,4,0,25,'black_concrete',CG,style=1,p=.22); b.box(1,25,1,3,25,3,'black_concrete')
@piece('Space','Twin_Towers',10)
def _(b):
    pave(b); b.box(0,2,0,9,5,9,lambda x,y,z:'glowstone' if y==3 and (x+z)%3==0 else KG if y in(3,4) else WC)
    sky(b,0,2,3,7,6,10,WC,BG,style=0); sky(b,6,2,9,7,6,13,WC,BG,style=0); b.box(4,10,4,5,12,5,lambda x,y,z:CG if y==11 else 'blue_concrete'); mast(b,1,4,16,2); b.at(8,19,5,'danger')
@piece('Space','Sky_Spire',10)
def _(b):
    pave(b); sky(b,0,0,9,9,2,7,'light_gray_concrete',KG,style=0); sky(b,1,1,8,8,9,4,'light_gray_concrete',KG,style=0); sky(b,3,3,6,6,13,4,WC,LG,style=0); mast(b,4,4,17,2)
# ---------------------------------------------------------------- Candy: cake hills and giant sweets
CK=['brown_concrete','brown_concrete','pink_concrete','brown_concrete','brown_concrete','white_concrete']
cake=lambda x,y,z,h,N:'magenta_concrete' if y==h-2 and N[x,12,z]>-.1 else 'magenta_concrete' if y==h-3 and N[x,12,z]>.35 else CK[y%6]
ice_=lambda x,y,z,h,N:'magenta_concrete'
def lolly(b,x,z,h,a,c):
    y=b.top(x,z)+1; b.box(x,y,z,x,y+h-1,z,'quartz_pillar'); cy=y+h+1
    for u in range(-2,3):
        for v in range(-2,3):
            if abs(u)+abs(v)<4: m=a if max(abs(u),abs(v))==2 or (u,v)==(0,0) else c; b.at(x+u,cy+v,z,m)
def cane(b,x,z,h):
    y=b.top(x,z)+1; [b.at(x,y+k,z,'red_concrete' if (k//2)%2 else WC) for k in range(h)]; b.at(x+1,y+h-1,z,WC).at(x+2,y+h-1,z,'red_concrete').at(x+2,y+h-2,z,WC)
SW=['red_concrete','lime_concrete','yellow_concrete','light_blue_concrete','orange_concrete']
def _x(b,t,i):
    if t=='Low':
        if i==1: cane(b,1,2,5)
        elif i==2: lolly(b,2,2,3,'red_concrete',WC)
        else: [b.at(x,b.top(x,z)+1,z,SW[(k+i)%5]) for k,(x,z) in enumerate(((1,1),(3,2),(1,4)))]
    elif t=='Mid': lolly(b,2,2,4,SW[i],WC) if i==1 else cane(b,1,2,6) if i==2 else b.at(2,b.top(2,2)+1,2,'red_concrete')
    elif t=='High': lolly(b,2,2,4,SW[i],'pink_concrete') if i==2 else [b.at(x,b.top(x,z)+1,z,SW[k]) for k,(x,z) in enumerate(((1,1),(3,3),(0,3)))]
    else: b.box(2,b.top(2,2)+1,2,2,b.top(2,2)+2,2,'red_concrete')
land('Candy',(cake,ice_),_x,power=.8)
@piece('Candy','Layer_Cake',10)
def _(b):
    for k,(y,h) in enumerate(((0,6),(6,5),(11,5))):
        i=k+ (k>1); b.box(i,y,i,9-i,y+h-1,9-i,lambda x,q,z:['magenta_concrete',WC,'light_blue_concrete'][k] if q==y+h-1 or (q==y+h-2 and (x+z)%2==0) or (q==y+h-3 and (x+z)%4==0) else 'pink_concrete' if q==y+2 else 'brown_concrete' if k!=1 else 'white_terracotta')
        for x,z in ((i,i),(9-i,i),(i,9-i),(9-i,9-i)): b.at(x,y+h,z,SW[k])
    for x,z in ((4,4),(6,5),(5,3)): b.box(x,16,z,x,17,z,SW[x%5]); b.at(x,18,z,'fire')
@piece('Candy','Ice_Cream_Mountain',10)
def _(b): 
    hill(b,5,18,lambda x,y,z,h,N:'white_concrete' if y>12 else 'pink_concrete' if y>8 else 'light_blue_concrete' if y>4 else 'brown_concrete',lambda x,y,z,h,N:'white_concrete' if h>12 else 'pink_concrete' if h>8 else 'light_blue_concrete',c=(4.5,4.5),power=.95,rough=.9); y=b.top(4,4); b.box(4,y+1,4,5,y+2,5,'red_concrete'); [b.at(x,b.top(x,z)+1,z,SW[k%5]) for k,(x,z) in enumerate(((1,2),(7,1),(8,6),(2,7),(6,8)))]
# ---------------------------------------------------------------- Volcano: black rock split by lava
def ash(x,y,z,h,N): v=N[x,y,z]; u=N[(x*2+1)%5 if N.shape[0]==5 else (x+3)%10,(y//2+20)%44,z]; return 'magma' if abs(v)<.07 and y<h-1 else 'obsidian' if v>.35 else 'gray_concrete_powder' if v<-.5 else 'coal_block'
ashtop=lambda x,y,z,h,N:'gray_concrete_powder' if N[x,9,z]>.1 else 'gravel' if N[x,9,z]<-.5 else None
def flow(b,x,z,dx,dz):
    """a lava stream down one side"""
    while 0<=x<b.n and 0<=z<b.n:
        t=b.scan(x,z); n=b.scan(x+dx,z+dz) if 0<=x+dx<b.n and 0<=z+dz<b.n else 0
        for y in range(max(0,min(n,t)),t+1): b.at(x,y,z,'lava')
        x+=dx; z+=dz
def _x(b,t,i):
    if t=='Low' and i in(1,3): deadtree(b,2,2,4)
    elif t=='Low' and i==2: b.at(2,b.top(2,2)+1,2,'magma').at(2,b.top(2,2)+1,2,'fire')
    elif t!='Low' and i!=3: _,x,z=tall(b)[0]; flow(b,x,z,*b.pick(((1,0),(-1,0),(0,1),(0,-1))))
land('Volcano',(ash,ashtop),_x,power=1.2)
@piece('Volcano','Great_Volcano',10)
def _(b):
    hill(b,7,23,ash,ashtop,c=(4.5,4.5),power=.95,rough=.9)
    for x in range(3,7):
        for z in range(3,7):
            t=b.scan(x,z); [b.rm(x,y,z) for y in range(18,t+1)]; b.at(x,17,z,'lava')
    for x,z,dx,dz in ((4,2,0,-1),(2,5,-1,0),(7,4,1,0),(5,7,0,1)): flow(b,x,z,dx,dz)
@piece('Volcano','Split_Rock',10)
def _(b):
    b.box(0,0,0,9,3,9,'coal_block'); N=smooth(b.r,10)
    for x in range(10):
        for z in range(10):
            c=4.5+np.sin(x*.7)*1.1; d=abs(z-c)
            if d<1: b.at(x,3,z,'lava').at(x,4,z,'lava'); continue
            h=int(7+min(4,d)*2.9*(1-abs(x-4.5)/9)+N[x,3,z]*1.5); [b.at(x,y,z,'magma' if d<2 and (x+y)%4==0 else ash(x,y,z,h,N)) for y in range(4,h)]
# ================================================================ eight more themes
def ground4(b,g,m,h=4): b.box(0,0,0,b.n-1,h-2,b.n-1,m); b.box(0,h-1,0,b.n-1,h-1,b.n-1,g); b.H={(x,z):h for x in range(b.n) for z in range(b.n)}; b.join=True
def palm(b,x,z,h,lean=1,leaf='jungle_leaves'):
    y=b.top(x,z)+1
    for k in range(h): b.at(x+(lean if k>h//2 else 0),y+k,z,'jungle_log')
    x+=lean if h>1 else 0; y+=h; b.at(x,y,z,leaf)
    for dx,dz in ((1,0),(-1,0),(0,1),(0,-1)): b.at(x+dx,y,z+dz,leaf,over=False); b.at(x+2*dx,y-1,z+2*dz,leaf,over=False); b.at(x+dx,y-1,z+dz,leaf,over=False) if dx else 0
    b.at(x,y+1,z,leaf)
def mushroom(b,x,z,h,r,cap,y=None,stem='white_terracotta'):
    y=b.top(x,z)+1 if y is None else y; b.box(x,y,z,x,y+h-1,z,stem)
    for a in range(-r,r+1):
        for c in range(-r,r+1):
            e=abs(a)==r and abs(c)==r
            if cap.startswith('red'):
                if max(abs(a),abs(c))==r and not e: b.at(x+a,y+h-1,z+c,cap,over=False); r>1 and b.at(x+a,y+h-2,z+c,cap,over=False)
                if max(abs(a),abs(c))<r: b.at(x+a,y+h,z+c,cap)
            elif not(e and r>1): b.at(x+a,y+h,z+c,cap)
def flat_tower(b,x0,z0,x1,z1,y0,h,wall,post,win,step=4,first=2,two=True):
    cx,cz=(x0+x1)//2,(z0+z1)//2
    b.box(x0,y0,z0,x1,y0+h-1,z1,lambda x,y,z: post if x in(x0,x1) and z in(z0,z1) else wall)
    for y in range(y0+first,y0+h-1,step):
        for k in range(2 if two else 1):
            if y+k<y0+h-1: [b.at(x,y+k,z,win) for x,z in ((cx,z0),(cx,z1),(x0,cz),(x1,cz))]
def eaves(b,x0,z0,x1,z1,y,m,ridge):
    """one storey's roof of a pagoda: wide stairs, then the storey above stands on it"""
    for x in range(x0,x1+1):
        for z in range(z0,z1+1):
            f=('s' if z==z0 else 'n' if z==z1 else '')+('e' if x==x0 else 'w' if x==x1 else ''); b.at(x,y,z,m,'stairs',f) if f else b.at(x,y,z,ridge)
def crystal(b,x,z,h,m,w=0):
    y=b.top(x,z)+1; b.box(x,y,z,x,y+h-1,z,m)
    if w: [b.box(x+dx,y,z+dz,x+dx,y+max(1,int(h*k))-1,z+dz,m) for dx,dz,k in ((1,0,.7),(-1,0,.5),(0,1,.6),(0,-1,.4))]
def puff(b,x,y,z,r,m='white_wool'): blob(b,x,y,z,r,m,.7)
RS='red_sand';TE='terracotta';SPK='spruce_planks';DOP='dark_oak_planks'
# ---------------------------------------------------------------- Western
def front(b,h,wall,post,sign,y0=0):
    b.box(0,y0,0,4,y0+h-1,4,lambda x,y,z: post if x in(0,4) and z in(0,4) else wall)
    for y in range(y0+2,y0+h-2,4): [b.at(x,y+k,z,'glass') for k in (0,1) for x,z in ((1,0),(3,0),(1,4),(3,4),(0,2),(4,2))]
    b.box(0,y0+h-1,0,4,y0+h-1,4,sign)
@piece('Western','Low_1')
def _(b): ground4(b,RS,TE); [b.at(2,4+k,2,'cactus','cactus') for k in range(4)]; b.at(1,5,2,'cactus','cactus').at(3,6,2,'cactus','cactus'); b.at(0,4,4,'dead_bush')
@piece('Western','Low_2')
def _(b): front(b,6,'jungle_planks','dark_oak_log','brown_terracotta'); b.box(0,6,0,4,6,0,'jungle_planks').box(1,7,0,3,7,0,'yellow_terracotta')
@piece('Western','Low_3')
def _(b): ground4(b,RS,TE); b.box(0,4,1,3,4,3,SPK); [b.box(x,5,1,x,6,1,'white_wool') and b.box(x,5,3,x,6,3,'white_wool') for x in range(4)]; b.box(0,7,1,3,7,3,'white_wool'); b.at(4,4,2,'dark_oak_log',axis='x')
@piece('Western','Low_4')
def _(b): ground4(b,'coarse_dirt',TE); b.box(0,4,0,4,4,0,DOP,'fence').box(0,4,4,4,4,4,DOP,'fence'); [b.at(0,4,z,DOP,'fence').at(4,4,z,DOP,'fence') for z in (1,2,3)]; b.at(1,4,2,'straw_block').at(2,4,2,'straw_block',axis='x').at(1,5,2,'straw_block',axis='z').at(3,4,3,'stripped_spruce_log')
@piece('Western','Mid_1')
def _(b): front(b,10,'jungle_planks','dark_oak_log',DOP); b.box(0,10,0,4,11,0,'jungle_planks').box(1,12,0,3,12,0,'yellow_terracotta'); b.box(0,5,0,4,5,4,SPK)
@piece('Western','Mid_2')
def _(b): mesa(b,11,RS,inset=.5,steps=2)
@piece('Western','Mid_3')
def _(b):
    ground4(b,RS,TE); [b.box(x,4,z,x,9,z,'dark_oak_log') for x in (0,4) for z in (0,4)]; b.box(0,7,0,4,7,4,DOP,'fence'); b.box(0,10,0,4,10,4,SPK)
    b.box(0,11,0,4,13,4,lambda x,y,z:'stripped_spruce_log'); [b.rm(x,y,z) for x in (0,4) for z in (0,4) for y in (11,12,13)]; roof(b,0,0,4,4,14,DOP)
@piece('Western','High_1')
def _(b): mesa(b,18,RS,inset=.6,steps=3)
@piece('Western','High_2')
def _(b): front(b,10,'bricks','smooth_stone','smooth_stone'); flat_tower(b,1,1,3,3,10,6,'bricks','smooth_stone','yellow_concrete',6,2,False); b.box(0,16,0,4,16,4,'smooth_stone','slab'); roof(b,1,1,3,3,16,DOP)
@piece('Western','High_3')
def _(b):
    ground4(b,RS,TE); L='dark_oak_log'
    for k in range(3):
        i=min(k,1) if k<2 else 1; [b.box(x,4+k*4,z,x,7+k*4,z,L) for x in (i,4-i) for z in (i,4-i)]; b.box(i,7+k*4,i,4-i,7+k*4,4-i,SPK,'slab'); [b.at(x,7+k*4,z,L) for x in (i,4-i) for z in (i,4-i)]
    b.box(2,4,2,2,16,2,'iron_block','fence'); b.box(1,16,1,3,16,3,SPK); b.at(2,17,2,'coal_block').at(2,18,2,'coal_block')
@piece('Western','Canyon_Arch',10)
def _(b):
    N=smooth(b.r,10)
    for x in range(10):
        for z in range(10):
            h=4; d=abs(z-4.5)+N[x,4,z]*.8
            if d<2.6: h=int(18-abs(x-4.5)*.5+N[x,9,z]*1.5); lo=0 if x<3 or x>6 else int(12-abs(x-4.5)*1.4)
            else: h=4+int(max(0,(3.9-d))*3*(x<3 or x>6)); lo=0
            for y in range(h):
                if y<3 or y>=lo: b.at(x,y,z,RS if y==h-1 or (y==2 and lo>3) else BAND[y%10])
    for x,z in ((4,1),(6,8)): [b.at(x,4+k,z,'cactus','cactus') for k in range(3)]
@piece('Western','Frontier_Fort',10)
def _(b):
    ground4(b,'coarse_dirt',TE); L='stripped_spruce_log'
    for x in range(10):
        for z in range(10):
            if x in(0,9) or z in(0,9): h=6 if (x+z)%2 else 5; b.box(x,4,z,x,3+h,z,L)
    for x in (0,7):
        for z in (0,7): b.box(x,4,z,x+2,11,z+2,L); b.box(x,12,z,x+2,12,z+2,DOP); [b.box(a,13,c,a,13,c,DOP,'fence') for a in (x,x+2) for c in (z,z+2)]; roof(b,x,z,x+2,z+2,14,'red_terracotta')
    b.box(3,4,3,6,9,6,'jungle_planks'); b.box(3,6,3,6,7,6,lambda x,y,z:'glass' if (x+z)%2 else 'jungle_planks'); roof(b,2,2,7,7,10,DOP); b.box(4,13,4,4,18,4,'dark_oak_log'); b.box(5,16,4,7,18,4,lambda x,y,z:'red_wool' if y%2 else 'white_wool')
# ---------------------------------------------------------------- Farm
def field(b,crop='wheat7'): ground4(b,'farmland','dirt'); [b.at(x,4,z,crop) for x in range(5) for z in range(5) if x!=2]; [b.at(2,3,z,'water') for z in range(5)]
def silo(b,y,h,m='light_gray_concrete',band='red_concrete'):
    for x in range(5):
        for z in range(5):
            if (x in(0,4))+(z in(0,4))<2: b.box(x,y,z,x,y+h-1,z,lambda a,k,c:band if (k-y)%5==4 else m)
    b.box(1,y+h,1,3,y+h,3,band); b.at(2,y+h+1,2,band)
def barn(b,x0,z0,x1,z1,y,h):
    R_='red_concrete'; b.box(x0,y,z0,x1,y+h-1,z1,lambda x,k,z:WC if (x in(x0,x1) and z in(z0,z1)) or k==y+h-1 else R_); w=(x1-x0)//2; k=0; a,c=x0,x1
    while a<c: b.box(a,y+h+k,z0,a,y+h+k,z1,DOP,'stairs','e'); b.box(c,y+h+k,z0,c,y+h+k,z1,DOP,'stairs','w'); b.box(a+1,y+h+k,z0,c-1,y+h+k,z1,R_); a+=1;c-=1;k+=1
    if a==c: b.box(a,y+h+k,z0,a,y+h+k,z1,DOP)
    m=(x0+x1)//2
    for z in (z0,z1): b.box(m,y,z,m+(x1-x0)%2,y+2,z,WC); b.at(m,y+h,z,'straw_block')
@piece('Farm','Low_1')
def _(b): field(b)
@piece('Farm','Low_2')
def _(b): ground4(b,'grass_block','dirt'); S_='straw_block'; b.box(0,4,1,4,4,3,S_,axis='x'); b.box(1,5,1,3,5,3,S_,axis='z'); b.box(2,6,2,3,6,2,S_,axis='x')
@piece('Farm','Low_3')
def _(b): ground4(b,'grass_block','dirt'); tree(b,2,2,4,'oak_log','oak_leaves',2.1); [b.at(x,y,z,'red_concrete') for x,y,z in ((0,7,2),(3,8,0),(4,7,3),(2,7,4)) if b.has(x,y,z)]
@piece('Farm','Low_4')
def _(b): ground4(b,'grass_block','dirt'); b.box(0,4,0,4,4,0,'birch_planks','fence').box(0,4,4,4,4,4,'birch_planks','fence'); [b.at(x,4,z,m) for x,z,m in ((1,2,'pumpkin'),(3,2,'pumpkin'),(2,3,'jack_o_lantern'),(2,1,'pumpkin'))]
@piece('Farm','Mid_1')
def _(b): ground4(b,'grass_block','dirt'); barn(b,0,0,4,4,4,5)
@piece('Farm','Mid_2')
def _(b): ground4(b,'grass_block','dirt'); silo(b,4,7)
@piece('Farm','Mid_3')
def _(b): b.box(0,0,0,4,8,4,lambda x,y,z:'stripped_oak_log' if x in(0,4) and z in(0,4) else 'straw_block'); b.box(0,9,0,4,9,4,SPK); roof(b,0,0,4,4,10,DOP)
@piece('Farm','High_1')
def _(b): ground4(b,'grass_block','dirt'); silo(b,4,13,WC,'red_concrete')
@piece('Farm','High_2')
def _(b):
    ground4(b,'grass_block','dirt'); [b.box(x,4,z,x,12,z,'birch_planks','fence','x') for x in (1,3) for z in (1,3)]; [b.box(1,y,1,3,y,3,'birch_planks','slab') for y in (7,10)]; [b.at(x,y,z,'stripped_birch_log') for x in (1,3) for z in (1,3) for y in (7,10)]; b.box(1,13,1,3,13,3,OKP); b.box(2,14,2,2,15,2,OKP)
    for dx,dy in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1)): b.at(2+dx*2,15+dy*2,1,'iron_block','trap','n'); b.at(2+dx,15+dy,1,'white_wool','trap','n')
    b.at(2,15,1,'red_concrete').at(2,15,3,'red_concrete').at(2,15,4,'red_wool','trap','n')
OKP='oak_planks'
@piece('Farm','High_3')
def _(b): b.box(0,0,0,4,3,4,'cobblestone'); barn(b,0,0,4,4,4,10); [b.at(x,9,z,'glowstone') for x,z in ((2,0),(2,4),(0,2),(4,2))]
@piece('Farm','Big_Barn',10)
def _(b):
    ground4(b,'grass_block','dirt'); barn(b,1,1,8,8,4,8); [b.box(x,8,z,x,9,z,WC) for x in (1,8) for z in (3,6)]; [b.at(x,8,z,'glass') for x in (1,8) for z in (3,6)]; b.box(4,16,4,5,17,5,'red_concrete'); roof(b,3,3,6,6,18,DOP); b.at(0,4,9,'straw_block').at(9,4,0,'straw_block').at(9,4,9,'pumpkin')
@piece('Farm','Grain_Mill',10)
def _(b):
    ground4(b,'farmland','dirt'); [b.at(x,4,z,'wheat7') for x in range(10) for z in range(10) if (x+z)%1==0]
    for cx,h in ((2,11),(7,13)):
        for x in range(cx-2,cx+3):
            for z in range(1,6):
                if (x in(cx-2,cx+2))+(z in(1,5))<2: b.box(x,4,z,x,3+h,z,lambda a,k,c:'red_concrete' if k%5==3 else 'light_gray_concrete'); b.at(x,4+h,z,'iron_block','slab')
    b.box(2,4,6,7,9,8,lambda x,y,z:WC if x in(2,7) and z==8 else 'red_concrete'); b.box(2,10,6,7,10,8,DOP,'slab'); b.box(4,15,3,5,15,3,SPK); b.box(3,4,8,4,6,8,WC); b.at(5,7,8,'glass').at(6,7,8,'glass')
# ---------------------------------------------------------------- Sakura
def torii(b,x0,x1,y,z,h): b.box(x0,y,z,x0,y+h-1,z,'red_concrete'); b.box(x1,y,z,x1,y+h-1,z,'red_concrete'); b.box(x0,y+h-2,z,x1,y+h-2,z,'red_concrete'); b.box(max(0,x0-1),y+h,z,min(b.n-1,x1+1),y+h,z,'black_concrete')
def pagoda(b,y,n,x0,z0,x1,z1,wide=True,wh=3):
    for k in range(n):
        i=k//2 if wide else 0; a,c,d,e=x0+i,z0+i,x1-i,z1-i; b.box(a+1,y,c+1,d-1,y+wh-1,e-1,lambda x,q,z:'red_concrete' if x in(a+1,d-1) and z in(c+1,e-1) else 'glowstone' if q==y+1 and (x+z)%2==0 else WC); eaves(b,a,c,d,e,y+wh,'dark_oak_planks' if wide else 'dark_oak_planks','dark_oak_planks'); y+=wh+1
    i=(n-1)//2 if wide else 0; cx,cz=(x0+x1)//2,(z0+z1)//2; b.at(cx,y,cz,'gold_block').at(cx,y+1,cz,'gold_block','fence'); return y
moss=lambda x,y,z,h,N:'dirt' if y>=h-3 else 'stone'
petal=lambda x,y,z,h,N:'pink_concrete_powder' if N[x,9,z]>.35 else 'grass_block'
def blossom(b,x,z,h,r): tree(b,x,z,h,'dark_oak_log','blossom_leaves',r)
@piece('Sakura','Low_1')
def _(b): hill(b,4,6,moss,petal); blossom(b,2,2,4,2.3)
@piece('Sakura','Low_2')
def _(b): ground4(b,'gravel','stone_bricks'); S_='stone_bricks'; b.at(1,4,1,S_).at(1,5,1,S_,'wall').at(1,6,1,'glowstone').at(1,7,1,S_,'slab'); b.box(3,4,3,4,5,4,'cobblestone').at(3,6,4,'mossy_cobblestone','slab').at(1,4,3,'cobblestone').at(4,4,1,'pink_tulip').at(3,4,0,'fern')
@piece('Sakura','Low_3')
def _(b): ground4(b,'grass_block','dirt'); [(b.box(x,4,z,x,4+k,z,'lime_concrete','fence','x'),b.at(x,5+k,z,'birch_leaves_green')) for x,z,k in ((0,0,5),(2,1,7),(4,0,4),(1,3,6),(3,3,5),(4,4,7),(0,4,4))]
@piece('Sakura','Low_4')
def _(b): ground4(b,'grass_block','dirt'); b.box(1,3,0,3,3,4,'smooth_stone'); torii(b,0,4,4,2,6)
@piece('Sakura','Mid_1')
def _(b): ground4(b,'gravel','stone_bricks'); pagoda(b,4,1,0,0,4,4,wh=4)
@piece('Sakura','Mid_2')
def _(b): hill(b,5,8,moss,petal); blossom(b,2,2,6,2.6)
@piece('Sakura','Mid_3')
def _(b): ground4(b,'grass_block','dirt'); [(b.box(x,4,z,x,4+k,z,'lime_concrete','fence','x'),b.at(x,5+k,z,'birch_leaves_green')) for x,z,k in ((0,0,9),(2,0,11),(4,1,8),(1,2,12),(3,3,10),(4,4,12),(0,4,9),(2,4,7))]
@piece('Sakura','High_1')
def _(b): ground4(b,'grass_block','stone_bricks'); pagoda(b,4,3,0,0,4,4,False)
@piece('Sakura','High_2')
def _(b): hill(b,7,11,moss,petal); blossom(b,2,2,6,2.6)
@piece('Sakura','High_3')
def _(b): b.box(0,0,0,4,7,4,'stone_bricks'); pagoda(b,8,2,0,0,4,4,False,4)
@piece('Sakura','Great_Pagoda',10)
def _(b): ground4(b,'gravel','stone_bricks'); pagoda(b,4,3,0,0,9,9) and 0; b.H={}; [b.at(x,4,z,'stone_bricks').at(x,5,z,'glowstone') for x,z in ((0,0),(9,0),(0,9),(9,9))]
@piece('Sakura','Sacred_Mountain',10)
def _(b): hill(b,5,21,lambda x,y,z,h,N:'snow' if y>12+N[x,9,z]*2 else 'light_blue_terracotta' if y>5 else 'stone',lambda x,y,z,h,N:'snow' if h>12 else 'grass_block' if h<7 else None,c=(4.5,4.5),power=1.15,rough=.8); blossom(b,1,1,3,1.7); blossom(b,8,7,3,1.7); torii(b,3,6,b.top(4,0)+1,0,5)
# ---------------------------------------------------------------- Pirate
cliff=lambda x,y,z,h,N:'sandstone' if N[x,y,z]>.3 else 'stone' if N[x,y,z]>-.4 else 'cobblestone'
shore=lambda x,y,z,h,N:'sand' if h<9 else 'grass_block'
def sail(b,x,z,y,h,w,m='white_wool',wide='x'):
    for k in range(h): [b.at(x+i if wide=='x' else x,y+k,z if wide=='x' else z+i,m if k%3!=1 else 'red_wool') for i in range(-w,w+1)]
@piece('Pirate','Low_1')
def _(b): hill(b,4,5,cliff,shore); palm(b,2,2,5)
@piece('Pirate','Low_2')
def _(b): ground4(b,'stripped_oak_log','dark_oak_log'); b.at(0,4,0,SPK).at(1,4,0,OKP).at(0,5,0,OKP).at(0,4,1,'stripped_oak_log',axis='z').at(3,4,2,SPK).at(3,5,1,'black_concrete').at(3,5,2,'black_concrete').at(3,5,3,'black_concrete').at(4,4,4,'stripped_spruce_log')
@piece('Pirate','Low_3')
def _(b): hill(b,4,7,cliff,shore); palm(b,3,2,4,-1)
@piece('Pirate','Low_4')
def _(b):   # a rowboat pulled up on the sand
    ground4(b,'sand','sandstone'); b.box(1,4,1,3,4,3,'stripped_oak_log'); b.box(1,4,0,3,4,0,SPK,'stairs','s').box(1,4,4,3,4,4,SPK,'stairs','n'); b.box(0,4,1,0,4,3,SPK,'stairs','e').box(4,4,1,4,4,3,SPK,'stairs','w'); b.box(1,5,2,3,5,2,DOP,'slab'); b.at(0,4,0,'dead_bush').at(4,4,4,'short_grass')
@piece('Pirate','Mid_1')
def _(b): hill(b,6,11,cliff,shore); palm(b,2,2,4)
@piece('Pirate','Mid_2')
def _(b): ground4(b,'stripped_oak_log','dark_oak_log'); b.box(2,4,2,2,14,2,'spruce_log'); sail(b,2,1,6,7,2); b.at(2,15,2,'black_wool').at(3,15,2,'black_wool')
@piece('Pirate','Mid_3')
def _(b): ground4(b,'sand','sandstone'); [b.box(x,4,z,x,7,z,'spruce_log') for x in (0,4) for z in (0,4)]; b.box(0,7,0,4,7,4,SPK); flat_tower(b,0,0,4,4,8,4,'stripped_oak_log','spruce_log','glass',9,1); roof(b,0,0,4,4,12,'birch_planks')
@piece('Pirate','High_1')
def _(b): b.box(0,0,0,4,3,4,cl2); b.box(1,4,1,3,14,3,lambda x,y,z:'red_concrete' if (y//3)%2 else WC); b.box(0,15,0,4,15,4,DOP,'slab'); b.box(1,15,1,3,15,3,DOP); b.box(1,16,1,3,17,3,'glowstone'); roof(b,1,1,3,3,18,DOP)
cl2=lambda x,y,z:'cobblestone' if (x*3+y*5+z)%4==0 else 'stone'
@piece('Pirate','High_2')
def _(b): ground4(b,'stripped_oak_log','dark_oak_log'); b.box(2,4,2,2,18,2,'spruce_log'); sail(b,2,1,5,6,2); sail(b,2,1,12,5,1); b.box(1,17,1,3,17,3,SPK,'slab').at(2,17,2,'spruce_log').at(2,19,2,'black_wool').at(3,19,2,'black_wool')
@piece('Pirate','High_3')
def _(b): hill(b,9,15,cliff,shore); palm(b,2,2,4,-1)
@piece('Pirate','Pirate_Ship',10)
def _(b):
    ground4(b,'water','sandstone'); H_=DOP
    for x in range(10):
        w=[1,2,3,3,3,3,3,3,2,1][x]
        for z in range(5-w,4+w+1-0):
            if 0<=z<10: b.box(x,3,z,x,5,z,H_); b.at(x,6,z,'stripped_oak_log') if 5-w<z<4+w else b.box(x,6,z,x,7,z,SPK if x%3 else 'gold_block')
    b.box(0,7,3,2,9,6,DOP); b.box(0,10,3,2,10,6,SPK,'slab'); [b.at(0,8,z,'glowstone') for z in (4,5)]
    for x,h in ((3,12),(7,10)): b.box(x,7,4,x,6+h,4,'spruce_log'); sail(b,x,4,9,5,3,wide='z') ; b.box(x,9,4,x,13,4,'spruce_log'); sail(b,x,4,15,3,2,wide='z') if x==3 else 0
    b.at(3,19,4,'black_wool').at(4,19,4,'black_wool')
@piece('Pirate','Skull_Rock',10)
def _(b):
    ground4(b,'sand','sandstone'); blob(b,5,11,4,5.2,'stone',.95); b.box(2,4,2,7,8,6,cl2)
    for x in (2,6): b.box(x,10,0,x+1,12,2,'black_concrete')
    for x in range(1,9):
        for z in range(0,3): [b.rm(x,y,z) for y in range(9,14) if (x in(2,3,6,7) and y in(10,11,12) and z<1)]
    b.box(4,8,0,5,9,0,'black_concrete') if b.has(4,9,1) else 0; b.box(3,4,1,6,6,2,lambda x,y,z:'black_concrete' if y<6 else WC if x%2 else 'black_concrete'); palm(b,1,8,4)
# ---------------------------------------------------------------- Mushroom
forest=lambda x,y,z,h,N:'coarse_dirt' if y>=h-3 else 'dirt' if N[x,y,z]>0 else 'mossy_cobblestone'
mossy=lambda x,y,z,h,N:'green_terracotta' if N[x,9,z]>-.25 else 'lime_terracotta'
RM='red_mushroom_block';BM='brown_mushroom_block'
def fl(b,n=3):
    for k in range(n): x,z=b.i(0,4),b.i(0,4); b.at(x,b.top(x,z)+1,z,['red_mushroom','brown_mushroom','fern'][k%3],over=False)
for i,(lo,hi,h,r,c) in enumerate(((4,6,3,2,RM),(4,6,3,2,BM),(4,5,2,1,RM)),1):
    def f(b,lo=lo,hi=hi,h=h,r=r,c=c,i=i): hill(b,lo,hi,forest,mossy); mushroom(b,2,2,h+1,r,c); i==3 and mushroom(b,4,0,2,1,BM); fl(b)
    piece('Mushroom',f'Low_{i}')(f)
@piece('Mushroom','Low_4')
def _(b): hill(b,4,5,forest,mossy); y=b.top(2,2)+1; b.box(0,y,2,4,y,2,'dark_oak_log',axis='x'); b.at(1,y+1,2,'red_mushroom').at(3,y+1,2,'glowstone','slab'); fl(b,4)
@piece('Mushroom','Mid_1')
def _(b): hill(b,5,7,forest,mossy); mushroom(b,2,2,6,2,RM); fl(b)
@piece('Mushroom','Mid_2')
def _(b): hill(b,5,7,forest,mossy); mushroom(b,2,2,7,2,BM); mushroom(b,0,4,3,1,RM); fl(b)
@piece('Mushroom','Mid_3')
def _(b): hill(b,5,8,forest,mossy); mushroom(b,3,1,4,1,RM); mushroom(b,1,3,6,1,BM); fl(b)
@piece('Mushroom','High_1')
def _(b): hill(b,6,8,forest,mossy); mushroom(b,2,2,10,2,RM); mushroom(b,0,0,4,1,BM)
@piece('Mushroom','High_2')
def _(b): hill(b,6,8,forest,mossy); mushroom(b,2,2,10,2,BM); y=b.H[2,2]+5; [b.at(x,y,z,BM) for x in (1,2,3) for z in (1,2,3) if (x,z)!=(2,2)]
@piece('Mushroom','High_3')
def _(b): hill(b,7,10,forest,mossy); mushroom(b,1,1,8,1,RM); mushroom(b,3,3,6,1,BM); fl(b)
@piece('Mushroom','Giant_Mushroom',10)
def _(b):
    hill(b,5,7,forest,mossy,c=(4.5,4.5)); b.box(4,5,4,5,15,5,'white_terracotta')
    for y,r in ((13,4.7),(14,4.9),(15,4.6),(16,4.),(17,3.),(18,1.8)):
        for x in range(10):
            for z in range(10):
                d=np.hypot(x-4.5,z-4.5)
                if d<=r and (y>14 or d>r-1.3): b.at(x,y,z,RM if b.r.random()>.14 else WC)
    b.box(3,14,3,6,14,6,'glowstone'); b.box(4,14,4,5,14,5,'white_terracotta'); mushroom(b,1,8,4,1,BM); mushroom(b,8,1,3,1,RM)
@piece('Mushroom','Toadstool_House',10)
def _(b):
    hill(b,5,6,forest,mossy,c=(4.5,4.5),rough=.6); b.box(2,5,2,7,12,7,'white_terracotta'); [b.rm(x,y,z) for x in (2,7) for z in (2,7) for y in range(5,13)]
    for x,z in ((4,2),(4,7),(2,4),(7,4)): [b.at(x+(i if z in(2,7) else 0),y,z+(i if z not in(2,7) else 0),'glowstone') for i in (0,1) for y in (9,10)]
    b.box(4,6,2,5,8,2,DOP)
    for k,(i,y) in enumerate(((0,12),(0,13),(1,14),(2,15),(3,16),(3,17))):
        for x in range(i,10-i):
            for z in range(i,10-i):
                if (x in(i,9-i) and z in(i,9-i)) and i<3: continue
                if k==0 and 1<x<8 and 1<z<8: continue
                b.at(x,y,z,WC if (x*7+z*5+y*3)%11==0 else RM)
# ---------------------------------------------------------------- Crystal
cave=lambda x,y,z,h,N:'obsidian' if N[x,y,z]>.25 else 'purple_terracotta' if N[x,y,z]>-.35 else 'andesite'
cavetop=lambda x,y,z,h,N:'purpur_block' if N[x,9,z]>0 else None
PG='purple_stained_glass';MG='magenta_stained_glass';DB='diamond_block'
@piece('Crystal','Low_1')
def _(b): hill(b,4,5,cave,cavetop); crystal(b,2,2,5,PG,1); b.at(4,b.top(4,4)+1,4,'bubble_coral')
@piece('Crystal','Low_2')
def _(b): hill(b,4,6,cave,cavetop); crystal(b,1,3,4,DB); crystal(b,3,1,3,DB); crystal(b,3,3,2,DB)
@piece('Crystal','Low_3')
def _(b): hill(b,4,6,cave,cavetop); crystal(b,2,2,4,MG,1)
@piece('Crystal','Low_4')
def _(b): ground4(b,'purpur_block','obsidian'); b.box(1,4,1,3,4,3,'obsidian').box(2,4,0,2,4,0,'sea_lantern'); b.box(1,5,1,3,5,3,'purpur_block','slab'); b.at(2,5,2,DB)
@piece('Crystal','Mid_1')
def _(b): hill(b,6,10,cave,cavetop); crystal(b,2,2,5,DB,1)
@piece('Crystal','Mid_2')
def _(b): hill(b,5,7,cave,cavetop); crystal(b,2,2,9,PG,1); crystal(b,0,4,3,MG)
@piece('Crystal','Mid_3')
def _(b): hill(b,6,9,cave,cavetop); [crystal(b,x,z,k,m) for x,z,k,m in ((0,1,5,MG),(2,3,7,PG),(4,1,4,DB),(3,4,3,MG))]
@piece('Crystal','High_1')
def _(b): hill(b,6,9,cave,cavetop); spire(b,2,2,19,PG)
@piece('Crystal','High_2')
def _(b): hill(b,8,14,cave,cavetop); crystal(b,2,2,5,DB,1)
@piece('Crystal','High_3')
def _(b): hill(b,6,8,cave,cavetop); spire(b,1,2,18,DB); crystal(b,4,3,8,MG); crystal(b,3,0,5,PG)
@piece('Crystal','Crystal_Heart',10)
def _(b):
    hill(b,5,7,cave,cavetop,c=(4.5,4.5))
    for x,z,h,w,m in ((4,4,19,2,PG),(1,2,12,1,MG),(8,3,14,1,DB),(2,7,13,1,DB),(7,7,15,1,MG)): spire(b,x,z,h,m,w)
@piece('Crystal','Open_Geode',10)
def _(b):
    ground4(b,'purpur_block','obsidian')
    for x in range(10):
        for y in range(4,20):
            for z in range(10):
                d=np.sqrt((x-4.5)**2+((y-10.5)*.62)**2+(z-5.5)**2)
                if d<5 and z>1:
                    if d>3.9: b.at(x,y,z,'obsidian' if d>4.4 else 'purpur_block')
                    elif d>2.9 and (x*3+y*5+z*7)%3: b.at(x,y,z,(PG,MG,DB)[(x+y+z)%3])
    [b.at(x,y,9,'obsidian',over=False) for x in (3,4,5,6) for y in range(6,15)]; b.box(4,8,6,5,12,6,'sea_lantern')
# ---------------------------------------------------------------- Haunted
gloom=lambda x,y,z,h,N:'coarse_dirt' if y>=h-3 else 'gray_concrete' if N[x,y,z]>-.2 else 'cobblestone'
gloomtop=lambda x,y,z,h,N:'soul_sand' if N[x,9,z]>.2 else 'coarse_dirt'
PT='purple_terracotta';JL='jack_o_lantern'
@piece('Haunted','Low_1')
def _(b): hill(b,4,5,gloom,gloomtop,rough=.7); [b.at(x,b.top(x,z)+1,z,m) for x,z,m in ((1,1,'pumpkin'),(3,2,JL),(1,3,JL),(4,4,'pumpkin'),(0,0,'dead_bush'))]; y=b.top(3,2)+2; b.at(3,y,2,'pumpkin')
@piece('Haunted','Low_2')
def _(b): hill(b,4,6,gloom,gloomtop); deadtree(b,2,2,5); b.at(4,b.top(4,0)+1,0,JL)
@piece('Haunted','Low_3')
def _(b): ground4(b,'soul_sand','gray_concrete'); b.box(0,4,0,4,4,0,'iron_block','fence').box(0,4,4,4,4,4,'iron_block','fence'); [b.at(x,4,2,'stone_bricks').at(x,5,2,'stone_bricks').at(x,6,2,'stone_bricks','slab') for x in (1,3)]; b.at(2,4,3,'wither_rose').at(2,4,1,JL)
@piece('Haunted','Low_4')
def _(b): b.box(0,0,0,4,2,4,'cobblestone'); flat_tower(b,0,0,4,4,3,4,PT,'dark_oak_log','glowstone',9,1,False); b.box(0,7,0,4,7,4,DOP,'slab'); b.at(0,7,0,JL).at(4,7,4,JL)
def witch(b,x0,z0,x1,z1,y,h,m=PT):
    flat_tower(b,x0,z0,x1,z1,y,h,m,'dark_oak_log','glowstone',4,2); b.box(max(0,x0-1),y+h,max(0,z0-1),min(b.n-1,x1+1),y+h,min(b.n-1,z1+1),DOP,'slab_t'); return roof(b,x0,z0,x1,z1,y+h+1,'orange_terracotta')
@piece('Haunted','Mid_1')
def _(b): b.box(0,0,0,4,2,4,'cobblestone'); witch(b,0,0,4,4,3,6)
@piece('Haunted','Mid_2')
def _(b): hill(b,5,8,gloom,gloomtop); deadtree(b,2,2,7)
@piece('Haunted','Mid_3')
def _(b): b.box(0,0,0,4,6,4,'gray_concrete'); teeth(b,0,0,4,4,7,'gray_concrete'); [b.at(x,4,z,JL,f=f) for x,z,f in ((2,0,'n'),(2,4,'s'),(0,2,'w'),(4,2,'e'))]; b.box(1,7,1,3,9,3,PT); roof(b,1,1,3,3,10,'orange_terracotta')
@piece('Haunted','High_1')
def _(b): b.box(0,0,0,4,2,4,'cobblestone'); witch(b,0,0,4,4,3,12)
@piece('Haunted','High_2')
def _(b): b.box(0,0,0,4,8,4,'gray_concrete'); teeth(b,0,0,4,4,9,'gray_concrete'); y=witch(b,1,1,3,3,9,6); b.at(2,y,2,DOP,'fence')
@piece('Haunted','High_3')
def _(b): hill(b,7,11,gloom,gloomtop); deadtree(b,2,2,7)
@piece('Haunted','Haunted_Mansion',10)
def _(b):
    b.box(0,0,0,9,2,9,'cobblestone'); b.box(0,3,0,9,3,9,'coarse_dirt')
    flat_tower(b,1,3,8,8,4,7,PT,'dark_oak_log','glowstone',4,2)
    for x in (3,6): [b.at(x,y,z,'glowstone') for y in (6,7) for z in (3,8)]
    b.box(0,11,2,9,11,9,DOP,'slab_t')
    for k in range(3): b.box(1+k,12+k,3+k,8-k,12+k,8-k,DOP)
    roof(b,1,3,8,8,12,'orange_terracotta'); y=0
    flat_tower(b,0,1,2,3,4,11,'gray_concrete','dark_oak_log','glowstone',4,2); roof(b,0,1,2,3,15,DOP,DOP); flat_tower(b,7,1,9,3,4,9,'gray_concrete','dark_oak_log','glowstone',4,2); roof(b,7,1,9,3,13,DOP,DOP)
    b.box(4,4,2,5,6,3,DOP); b.at(3,4,1,JL,f='n').at(6,4,1,JL,f='n').at(0,4,9,'dead_bush').at(9,4,9,JL)
@piece('Haunted','Giant_Pumpkin',10)
def _(b):
    ground4(b,'coarse_dirt','gray_concrete')
    for x in range(10):
        for y in range(4,17):
            for z in range(10):
                d=np.sqrt((x-4.5)**2+((y-9.5)*.85)**2+(z-4.5)**2)
                if d<5.1: b.at(x,y,z,'orange_terracotta' if min(abs(x-4.5),abs(z-4.5))>1.9 and (x+z)%3==0 else 'orange_concrete')
    def face(x,y):
        for z in range(10):
            if b.has(x,y,z): b.at(x,y,z,'glowstone'); b.at(x,y,z+1,'glowstone'); break
    for x,y in ((2,11),(3,11),(3,12),(6,11),(7,11),(6,12),(2,7),(3,6),(4,6),(5,6),(6,6),(7,7),(4,7),(5,9),(4,9)): face(x,y)
    b.box(4,15,4,5,18,5,'dark_oak_log'); b.at(6,18,5,'dark_oak_log',axis='x'); b.at(0,4,0,'pumpkin').at(9,4,9,JL).at(9,4,0,'dead_bush')
# ---------------------------------------------------------------- Cloud
WW='snow';GB='gold_block'
def heap(b,lo,hi):
    hill(b,lo,hi,lambda x,y,z,h,N:'light_blue_wool' if y<2 else WW,lambda x,y,z,h,N:WW,rough=1.6,power=.7)
@piece('Cloud','Low_1')
def _(b): heap(b,4,7)
@piece('Cloud','Low_2')
def _(b): heap(b,4,5); [b.box(x,5,z,x,7,z,'quartz_pillar') for x,z in ((1,1),(3,3))]; b.at(1,8,1,GB,'slab').at(3,8,3,GB,'slab')
@piece('Cloud','Low_3')
def _(b): heap(b,4,5); tree(b,2,2,3,'birch_log','light_blue_wool',1.8)
@piece('Cloud','Low_4')
def _(b): ground4(b,QZ,'light_blue_concrete'); b.box(1,4,1,3,4,3,QZ).box(2,5,2,2,6,2,GB).at(2,7,2,'glowstone')
def stack(b,hs):
    heap(b,4,5); 
    for k,(x,y,z,r) in enumerate(hs): puff(b,x,y,z,r,WW if k%2==0 else 'light_blue_wool' if k%4==3 else WW)
@piece('Cloud','Mid_1')
def _(b): stack(b,((2,6,2,2.6),(1,9,2,2.),(3,11,2,1.5)))
@piece('Cloud','Mid_2')
def _(b): heap(b,4,5); b.box(0,5,0,4,5,4,QZ); [b.box(x,6,z,x,10,z,'quartz_pillar') for x in (0,4) for z in (0,4)]; b.box(0,11,0,4,11,4,QZ); b.box(1,12,1,3,12,3,GB); b.at(2,13,2,GB); b.box(2,6,2,2,7,2,'sea_lantern')
@piece('Cloud','Mid_3')
def _(b): stack(b,((2,6,2,2.4),(2,9,3,2.),(1,12,1,1.6)))
@piece('Cloud','High_1')
def _(b): heap(b,5,7); flat_tower(b,1,1,3,3,6,9,WC,'quartz_pillar','light_blue_stained_glass',4,2); b.box(0,15,0,4,15,4,QZ,'slab'); b.box(1,15,1,3,15,3,QZ); b.box(1,16,1,3,17,3,GB); b.at(2,18,2,GB).at(2,19,2,GB,'fence')
@piece('Cloud','High_2')
def _(b): stack(b,((2,6,2,2.6),(1,9,2,2.2),(3,12,2,2.),(2,15,3,1.7)))
@piece('Cloud','High_3')
def _(b): heap(b,10,17)
@piece('Cloud','Sky_Temple',10)
def _(b):
    b.box(0,0,0,9,2,9,'light_blue_wool'); b.box(0,3,0,9,4,9,WW); b.box(1,5,1,8,5,8,QZ); b.box(1,6,1,8,6,8,QZ)
    for x in (1,3,6,8):
        for z in (1,3,6,8):
            if x in(1,8) or z in(1,8): b.box(x,7,z,x,12,z,'quartz_pillar')
    b.box(3,7,3,6,12,6,WC); b.box(4,7,3,5,9,3,GB); b.box(1,13,1,8,13,8,QZ)
    for k in range(4): b.box(1,14+k,1+k,8,14+k,8-k,WC); b.box(1,14+k,1+k,8,14+k,1+k,GB,'stairs','s') if k<3 else b.box(1,17,4,8,17,5,GB); k<3 and b.box(1,14+k,8-k,8,14+k,8-k,GB,'stairs','n')
    for x,z in ((0,0),(9,0),(0,9),(9,9)): b.box(x,5,z,x,6,z,WW)
@piece('Cloud','Rainbow',10)
def _(b):
    b.box(0,0,0,9,2,9,'light_blue_wool'); b.box(0,3,0,9,4,9,WW); C_=['red_concrete','orange_concrete','yellow_concrete','lime_concrete','light_blue_concrete','purple_concrete']
    for x in range(-2,12):
        for y in range(4,20):
            d=np.hypot(x-4.5,(y-5)*.48); k=int((7.0-d)/.62)
            if 0<=k<6 and d<=7: [b.at(x,y,z,C_[k]) for z in (4,5)]
    for x,y,z,r in ((1,6,4,2.4),(8,6,5,2.4),(2,5,7,1.8),(7,5,2,1.8)): puff(b,x,y,z,r)
FRONT={'Windmill_Hill','Cathedral','Gatehouse','Power_Station','Lost_Temple','Big_Barn','Grain_Mill','Skull_Rock','Toadstool_House','Open_Geode','Haunted_Mansion','Giant_Pumpkin','Drowned_Temple'}   # landmarks with a face: one for each way it can look
def borders(t):
    out=[]
    for tier,n,f in PIECES[t]:
        if tier.startswith('Peak'): continue   # taller than the zone wall
        b=P(f'{t}_Border_{tier}',n); b.H={}; f(b); h=max(c[1] for c in b.c)+1; h>20 and b.cut(*range(1,h-19)); b.centre=(n/2,n/2); b.tier=tier.split('_')[0] if n==5 else 'Landmark'; g={}
        if b.join:   # ground that runs on: the rim is shaded as if the next square were there
            for (x,y,z),v in b.c.items():
                if v[1]!='cube' or v[0].endswith(('leaves','log')): continue
                for dx,dz in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)):
                    q=(x+dx,y,z+dz)
                    if (dx==0 or not 0<=q[0]<n) and (dz==0 or not 0<=q[2]<n) and not(0<=q[0]<n and 0<=q[2]<n): g[q]=v
        b.ghost=g; b.simple=True; out.append(b)
        if tier in FRONT: from bake import every_way; out+=every_way(b,None)
    return out
