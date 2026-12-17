"""The one kit: everything a theme is made of, on the same grid.
A block is 3 studs, a section is 5 x 5 blocks (15 studs), a tile is 3 x 3 sections (45 studs). Large pieces cover a whole tile.
Rooms, pools and paths are laid out in tiles, so there is always room for a player and the camera behind them."""
import zlib, numpy as np
from bake import Build, every_way
from blocks import B
from borders import borders
from outdoor import outdoor
from pieces import TH, section, sections, furnishings
# g ground, g2 patches, d bits on the ground, p path, e path edge, l light, v barrier
Z=dict(
 Dungeon=dict(g='stone',g2='mossy_cobblestone',d=('fern','brown_mushroom'),p='stone_bricks',e='cobblestone',l='glowstone',v='light_gray_stained_glass'),
 Temple=dict(g='sand',g2='sandstone',d=('dead_bush','short_grass'),p='cut_sandstone',e='red_sandstone',l='glowstone',v='orange_stained_glass'),
 House=dict(g='grass_block',g2='coarse_dirt',d=('dandelion','rose','short_grass'),p='gravel',e='cobblestone',l='glowstone',v='lime_stained_glass'),
 Crypt=dict(g='soul_sand',g2='gravel',d=('wither_rose','dead_bush'),p='end_stone_bricks',e='nether_bricks',l='magma',v='purple_stained_glass'),
 Sunken=dict(g='sand',g2='prismarine',d=('brain_coral','tube_coral','horn_coral'),p='prismarine_bricks',e='dark_prismarine',l='sea_lantern',v='cyan_stained_glass'),
 Palace=dict(g='grass_block',g2='polished_diorite',d=('red_tulip','white_tulip','pink_tulip'),p='smooth_stone',e='chiseled_quartz_block',l='glowstone',v='magenta_stained_glass'),
 Factory=dict(g='gray_concrete',g2='gravel',d=(),p='smooth_stone',e='yellow_concrete',l='glowstone',v='yellow_stained_glass'),
 Frost=dict(g='snow',g2='light_blue_terracotta',d=('spruce_sapling',),p='ice',e='light_blue_concrete',l='sea_lantern',v='light_blue_stained_glass'),
 Jungle=dict(g='grass_block',g2='mossy_cobblestone',d=('fern','blue_orchid','tall_grass'),p='coarse_dirt',e='mossy_cobblestone',l='glowstone',v='green_stained_glass'),
 Space=dict(g='light_gray_concrete',g2='gray_concrete',d=(),p='white_concrete',e='cyan_concrete',l='sea_lantern',v='blue_stained_glass'),
 Candy=dict(g='pink_concrete',g2='white_concrete',d=('pink_tulip','allium'),p='white_terracotta',e='magenta_concrete',l='glowstone',v='pink_stained_glass'),
 Volcano=dict(g='gray_concrete_powder',g2='coal_block',d=('dead_bush',),p='obsidian',e='red_nether_bricks',l='magma',v='red_stained_glass'))
HW=20   # the wall's height in blocks, the same for every theme
WALL=dict(Dungeon=('stone_bricks','polished_andesite'),Temple=('cut_sandstone','red_sandstone'),House=('bricks','stone_bricks'),Crypt=('nether_bricks','obsidian'),Sunken=('prismarine_bricks','dark_prismarine'),Palace=('white_concrete','purple_concrete'),
 Factory=('light_gray_concrete','orange_concrete'),Frost=('ice','snow'),Jungle=('mossy_stone_bricks','stone_bricks'),Space=('white_concrete','blue_concrete'),Candy=('pink_concrete','magenta_concrete'),Volcano=('obsidian','red_nether_bricks'))
Z.update(
 Western=dict(g='red_sand',g2='coarse_dirt',d=('dead_bush','short_grass'),p='gravel',e='terracotta',l='glowstone',v='yellow_stained_glass'),
 Farm=dict(g='grass_block',g2='farmland',d=('wheat7','dandelion','wheat7'),p='coarse_dirt',e='gravel',l='glowstone',v='white_stained_glass'),
 Sakura=dict(g='grass_block',g2='pink_concrete_powder',d=('pink_tulip','allium','fern'),p='smooth_stone',e='stone_bricks',l='glowstone',v='pink_stained_glass'),
 Pirate=dict(g='sand',g2='gravel',d=('dead_bush','short_grass'),p='stripped_oak_log',e='dark_oak_planks',l='glowstone',v='light_blue_stained_glass'),
 Mushroom=dict(g='green_terracotta',g2='lime_terracotta',d=('red_mushroom','brown_mushroom','fern'),p='coarse_dirt',e='brown_mushroom_block',l='glowstone',v='lime_stained_glass'),
 Crystal=dict(g='purple_terracotta',g2='purpur_block',d=('bubble_coral','allium'),p='purpur_block',e='diamond_block',l='sea_lantern',v='magenta_stained_glass'),
 Haunted=dict(g='coarse_dirt',g2='soul_sand',d=('dead_bush','wither_rose','brown_mushroom'),p='cobblestone',e='gray_concrete',l='jack_o_lantern',v='orange_stained_glass'),
 Cloud=dict(g='snow',g2='light_blue_wool',d=('white_tulip','azure_bluet'),p='light_blue_concrete',e='gold_block',l='sea_lantern',v='light_blue_stained_glass'))
WALL.update(Western=('jungle_planks','dark_oak_planks'),Farm=('red_concrete','white_concrete'),Sakura=('white_terracotta','red_concrete'),Pirate=('spruce_planks','birch_planks'),Mushroom=('white_terracotta','red_mushroom_block'),Crystal=('purple_terracotta','diamond_block'),Haunted=('purple_terracotta','dark_oak_planks'),Cloud=('light_blue_concrete','snow'))
X={ # what each theme's hazards and steps are made of
 'Dungeon':dict(haz='lava',step='chiseled_stone_bricks',slab='smooth_stone',plat='chiseled_stone_bricks',crush='polished_andesite',rail='dark_oak_planks'),
 'Temple':dict(haz='lava',step='chiseled_sandstone',slab='cut_sandstone',plat='gold_block',crush='chiseled_sandstone',rail='birch_planks'),
 'House':dict(haz='lava',step='bookshelf',slab='birch_planks',plat='birch_planks',crush='white_concrete',rail='spruce_planks'),
 'Crypt':dict(haz='lava',step='obsidian',slab='red_nether_bricks',plat='red_nether_bricks',crush='obsidian',rail='dark_oak_planks'),
 'Sunken':dict(haz='water',step='dark_prismarine',slab='dark_prismarine',plat='gold_block',crush='dark_prismarine',rail='birch_planks'),
 'Factory':dict(haz='slime_block',step='light_gray_concrete',slab='orange_concrete',plat='orange_concrete',crush='gray_concrete',rail='dark_oak_planks'),
 'Frost':dict(haz='water',step='light_blue_concrete',slab='spruce_planks',plat='spruce_planks',crush='ice',rail='spruce_planks'),
 'Jungle':dict(haz='lava',step='mossy_cobblestone',slab='jungle_planks',plat='jungle_planks',crush='mossy_stone_bricks',rail='jungle_planks'),
 'Space':dict(haz='plasma',step='white_concrete',slab='cyan_concrete',plat='cyan_concrete',crush='blue_concrete',rail='birch_planks'),
 'Candy':dict(haz='lava',step='lime_concrete',slab='light_blue_concrete',plat='light_blue_concrete',crush='magenta_concrete',rail='birch_planks'),
 'Volcano':dict(haz='lava',step='obsidian',slab='cobblestone',plat='cobblestone',crush='obsidian',rail='dark_oak_planks'),
 'Palace':dict(haz='slime_block',step='chiseled_quartz_block',slab='chiseled_quartz_block',plat='gold_block',crush='purple_concrete',rail='birch_planks'),
}
X.update({
 'Western':dict(haz='lava',step='terracotta',slab='jungle_planks',plat='jungle_planks',crush='brown_terracotta',rail='spruce_planks'),
 'Farm':dict(haz='water',step='straw_block',slab='oak_planks',plat='oak_planks',crush='cobblestone',rail='oak_planks'),
 'Sakura':dict(haz='water',step='smooth_stone',slab='red_concrete',plat='red_concrete',crush='stone_bricks',rail='dark_oak_planks'),
 'Pirate':dict(haz='water',step='stripped_spruce_log',slab='birch_planks',plat='birch_planks',crush='dark_oak_planks',rail='spruce_planks'),
 'Mushroom':dict(haz='slime_block',step='red_mushroom_block',slab='brown_mushroom_block',plat='red_mushroom_block',crush='coarse_dirt',rail='spruce_planks'),
 'Crystal':dict(haz='plasma',step='diamond_block',slab='diamond_block',plat='diamond_block',crush='obsidian',rail='birch_planks'),
 'Haunted':dict(haz='slime_block',step='gray_concrete',slab='orange_terracotta',plat='orange_terracotta',crush='gray_concrete',rail='dark_oak_planks'),
 'Cloud':dict(haz='water',step='chiseled_quartz_block',slab='gold_block',plat='gold_block',crush='chiseled_quartz_block',rail='birch_planks'),
})

# floors: a most of it, b mixed in, c worn patches, t borders, m the middle of an inlay, k the two colours of the tiled one. n: a second block for open ground
def _f(a,b,c,t,m,k,n): return dict(a=a,b=b,c=c,t=t,m=m,k=k,n=n)
FLOOR=dict(
 Dungeon=_f('stone_bricks','cracked_stone_bricks','mossy_cobblestone','polished_andesite','chiseled_stone_bricks',('andesite','stone_bricks'),'andesite'),
 Temple=_f('sandstone','cut_sandstone','sand','red_sandstone','lapis_block',('cut_sandstone','orange_terracotta'),'sandstone'),
 House=_f('oak_planks','spruce_planks','birch_planks','dark_oak_planks','bricks',('white_concrete','light_gray_concrete'),'green_terracotta'),
 Crypt=_f('end_stone_bricks','end_stone','soul_sand','nether_bricks','red_nether_bricks',('nether_bricks','end_stone_bricks'),'coarse_dirt'),
 Sunken=_f('prismarine_bricks','prismarine','sand','dark_prismarine','diamond_block',('prismarine','dark_prismarine'),'sandstone'),
 Palace=_f('white_concrete','light_gray_concrete','polished_diorite','purple_concrete','gold_block',('white_concrete','light_gray_terracotta'),'green_terracotta'),
 Factory=_f('light_gray_concrete','light_gray_terracotta','gravel','yellow_concrete','iron_block',('light_gray_concrete','gray_concrete'),'gray_terracotta'),
 Frost=_f('snow','light_blue_terracotta','ice','light_blue_concrete','diamond_block',('snow','ice'),'light_blue_concrete'),
 Jungle=_f('stone_bricks','mossy_stone_bricks','grass_block','mossy_cobblestone','chiseled_stone_bricks',('stone_bricks','green_terracotta'),'green_terracotta'),
 Space=_f('light_gray_concrete','white_concrete','gray_concrete','cyan_concrete','blue_concrete',('white_concrete','light_gray_concrete'),'white_concrete'),
 Candy=_f('white_terracotta','pink_terracotta','light_blue_concrete','magenta_concrete','yellow_concrete',('white_concrete','pink_concrete'),'pink_terracotta'),
 Volcano=_f('gray_concrete_powder','gravel','coal_block','obsidian','magma',('gray_concrete_powder','coal_block'),'gravel'),
 Western=_f('spruce_planks','oak_planks','coarse_dirt','dark_oak_planks','terracotta',('terracotta','brown_terracotta'),'red_sandstone'),
 Farm=_f('coarse_dirt','dirt','straw_block','oak_planks','cobblestone',('oak_planks','spruce_planks'),'green_terracotta'),
 Sakura=_f('birch_planks','oak_planks','white_terracotta','dark_oak_planks','red_concrete',('white_terracotta','light_gray_terracotta'),'green_terracotta'),
 Pirate=_f('spruce_planks','oak_planks','sand','dark_oak_planks','gold_block',('oak_planks','dark_oak_planks'),'sandstone'),
 Mushroom=_f('lime_terracotta','green_terracotta','coarse_dirt','brown_mushroom_block','red_mushroom_block',('white_terracotta','lime_terracotta'),'lime_terracotta'),
 Crystal=_f('purple_terracotta','purple_concrete','magenta_terracotta','purpur_block','diamond_block',('purpur_block','purple_terracotta'),'purple_concrete'),
 Haunted=_f('dark_oak_planks','spruce_planks','coarse_dirt','gray_concrete','orange_terracotta',('purple_terracotta','gray_concrete'),'dirt'),
 Cloud=_f('snow','light_blue_concrete','light_blue_terracotta','gold_block','yellow_concrete',('snow','light_blue_concrete'),'light_blue_concrete'))
def spot(*a): return zlib.crc32(repr(a).encode())%1000/1000
def blobs(w,seed,much,edge=1):
    """soft patches, none of them cut off at the side of a piece. Returns the cells, 0 to w-1 both ways"""
    r=np.random.default_rng(seed); f=np.zeros((w,w)); g=np.arange(w)
    for _ in range(max(1,w*w//45)): x,z=r.uniform(edge+.6,w-1.6-edge,2); s=r.uniform(.8,1.9 if w>5 else 1.1); f=np.maximum(f,np.exp(-(((g[:,None]-x)/s)**2+((g[None]-z)/(s*r.uniform(.6,1.3)))**2)))
    f+=r.uniform(-.1,.1,(w,w)); f[:edge]=f[w-edge:]=0; f[:,:edge]=f[:,w-edge:]=0; n=int(w*w*much); t=np.sort(f.ravel())[-n-1]; return {(x,z) for x in range(w) for z in range(w) if f[x,z]>max(t,.3)}
def field(t): q=FLOOR[t]; return lambda x,z:q['b'] if spot(t,x,z)<.14 else q['a']
for _t in TH: TH[_t]['floor']=dict(Plain=field(_t),Tiled=field(_t),Worn=field(_t))
def piece(t,n,w=5,d=5,kind=None,e=None): b=Build(f'{t}_{n}' if t else 'Props_'+n,''); b.kind=kind; b.edges=e; b.centre=(w/2,d/2); b.ghost={}; b.simple=True; b.w=w; b.d=d; b.n=max(w,d); return b
def runon(b,w,d,wall=False):
    """what stands next door, so shading runs across the joins: the same again on every side"""
    g={}
    for (x,y,z),v in b.c.items():
        for dx in (-1,0,1):
            for dz in (-1,0,1):
                X,Z_=x+dx,z+dz
                if (0<=X<w and 0<=Z_<d): continue
                if (dx and 0<=X<w) or (dz and 0<=Z_<d): continue
                if y==0 or wall: g[X,y,Z_]=v
    b.ghost=g; return b
# ---------------------------------------------------------------- ground
def ground(b,t,w,mask='',bits=0):
    """mask: which sides a path runs to. A path fills its section: 15 studs wide"""
    q=Z[t]; r=np.random.default_rng(zlib.crc32(b.name.encode())); spots=[]
    if bits: c=r.integers(0,4,2); spots=[(c[0],c[1]),(c[0]+1,c[1]),(c[0],c[1]+1)]
    for x in range(w):
        for z in range(w):
            if mask:
                at=[s for s,on in (('N',z==0),('S',z==4),('W',x==0),('E',x==4)) if on]; rim=(len(at)==1 and at[0] not in mask and (z if at[0] in 'EW' else x) in(1,3)) or (len(at)==2 and not any(s in mask for s in at))
                bend=len(at)==2 and all(s in mask for s in at)     # the inside of a bend
                b.put(x,0,z,q['e'] if rim or bend else q['p'])
            else: b.put(x,0,z,q['g2'] if (x,z) in spots else q['g'])
    if bits and q['d']:
        free=[(x,z) for x in range(5) for z in range(5) if (x,z) not in [tuple(map(int,c)) for c in spots]]
        for k,i in enumerate(r.permutation(len(free))[:3]): b.put(free[i][0],1,free[i][1],q['d'][k%len(q['d'])])
    return runon(b,w,w)
def open_ground(b,t,w,seed,near,far):
    """a whole tile of it: patches of a second block that is close to the first, and a little of the theme's other ground"""
    q=Z[t]; N=blobs(w,seed,near); F=blobs(w,seed+9,far,2) if far else set()
    for x in range(w):
        for z in range(w): b.put(x,0,z,q['g2'] if (x,z) in F else FLOOR[t]['n'] if (x,z) in N else q['g'])
    return runon(b,w,w)
def grounds(t):
    k=zlib.crc32(t.encode())%1000; o=[open_ground(piece(t,n,15,15,'ground'),t,15,k+i,near,far) for i,(n,near,far) in enumerate((('Ground_Large',.16,0),('Ground_Large_2',.1,.06),('Ground_Large_3',.24,0)))]
    o+=[ground(piece(t,'Ground',kind='ground'),t,5)]+[ground(piece(t,f'Ground_Detail_{k}',kind='ground'),t,5,bits=1) for k in (1,2)]
    for n,m in (('Path','NS'),('Path_Corner','NE'),('Path_T','WES'),('Path_Cross','NESW'),('Path_End','S')): b=ground(piece(t,n,kind='ground'),t,5,m); o.append(b); o+=every_way(b,[q in m for q in 'NESW'])
    return o
# ---------------------------------------------------------------- rooms
def floors(t):
    """plain and worn floor to mix, a border to run round a room, and two inlays"""
    q=FLOOR[t]; F=field(t); k=zlib.crc32(t.encode())%997; o=[]
    def mk(n,f,w=5):
        b=piece(t,n,w,w,'floor'); [b.put(x,0,z,f(x,z)) for x in range(w) for z in range(w)]; o.append(runon(b,w,w)); return b
    big=lambda seed,much,wild: (lambda P,Q:lambda x,z:q['c'] if (x,z) in P else q['b'] if (x,z) in Q or spot(t,seed,x,z)<.05 else q['a'])(blobs(15,seed,wild,2) if wild else set(),blobs(15,seed+5,much))
    small=lambda seed,m,much: (lambda P:lambda x,z:m if (x,z) in P else F(x,z))(blobs(5,seed,much))
    mk('Floor_Large',big(k,.12,0),15); mk('Floor_Large_2',big(k+1,.14,.06),15); mk('Floor_Large_3',big(k+2,.2,.03),15); mk('Floor',F); mk('Floor_Worn_1',small(k+3,q['c'],.2)); mk('Floor_Worn_2',small(k+4,q['b'],.28))
    d=lambda x,z:abs(x-2)+abs(z-2); mk('Floor_Tiled',lambda x,z:q['k'][0 if d(x,z) in(0,1,4) else 1]); mk('Floor_Inlay',lambda x,z:q['m'] if d(x,z)==0 else q['t'] if d(x,z)==2 else q['a'])
    for n,e,f in (('Floor_Border','ON',lambda x,z:q['t'] if z==0 else F(x,z)),('Floor_Border_Corner','NW',lambda x,z:q['t'] if z==0 or x==0 else F(x,z))): b=mk(n,f); o.extend(every_way(b,[c in e for c in 'NESW']))
    return o
def rooms(t):
    """A doorway is a gap: leave two wall sections out, with a Door Post at each end of the gap"""
    T=TH[t]; o=floors(t)
    for b in sections(t):
        k=b.name[len(t)+1:]
        if k in('Wall','Wall_Light','Corner') or k=='Wall_'+T['feature'][0]: b.kind='room'; b.w=b.d=b.n=5; o.append(b); o+=every_way(b,b.edges)
    b=piece(t,'Door_Post',1,1,'post')
    for y in range(3): b.put(0,y,0,T['post'])
    b.put(0,3,0,T['light']); o.append(b); return o
# ---------------------------------------------------------------- pools, and the ways over them
def pools(t):
    T=TH[t]; q=X[t]; h=q['haz']; o=[]; F=T['floor']['Plain']
    def water(b,w,keep=()):
        for x in range(w):
            for z in range(w):
                if (x,z) not in keep: b.put(x,0,z,h,'fluid',keep=True)
        return b
    def over(b,w):   # the pool runs on under every side that has no wall
        g={(x,0,z):(h,'fluid','s','y') for x in range(-1,w+1) for z in range(-1,w+1) if not(0<=x<w and 0<=z<w)}
        for (x,y,z),v in list(b.c.items()):
            if y and (x in(0,w-1) or z in(0,w-1)):
                for dx in (-1,0,1):
                    for dz in (-1,0,1):
                        if not(0<=x+dx<w and 0<=z+dz<w) and (dx==0 or not 0<=x+dx<w) and (dz==0 or not 0<=z+dz<w) and 'W' in (b.edges or ''): g[x+dx,y,z+dz]=v
        b.ghost=g; return b
    o+=[over(water(piece(t,'Pool_Large',15,15,'pool'),15),15),over(water(piece(t,'Pool',kind='pool'),5),5)]
    for nm,e in (('Pool_Wall','WOOO'),('Pool_Corner','WOOW')):
        s=section(t,'x',e); b=piece(t,nm,kind='pool',e=e); b.ghost=dict(s.ghost); b.ghost.update({c:(h,'fluid','s','y') for c in s.ghost if c[1]==0 and not(c[2]<=0 or (e=='WOOW' and c[0]<=0))})
        for (x,y,z),v in s.c.items(): b.c[x,y,z]=v if y or z==0 or (e=='WOOW' and x==0) else (h,'fluid','s','y')
        o.append(b); o+=every_way(b,e)
    for nm,up in (('Step_Low',0),('Step_Mid',1),('Step_High',2)):
        b=piece(t,nm,kind='step')
        for x in range(1,4):
            for z in range(1,4):
                for y in range(up+1): b.put(x,y,z,q['step'])
        o.append(over(water(b,5),5))
    b=piece(t,'Bridge',kind='step',e='NS')
    for z in range(5):
        for x in range(1,4): b.put(x,0,z,q['plat'] if x==2 else q['step'] if q['step']!=q['plat'] else F(x,z))
    water(b,5); over(b,5); [b.ghost.__setitem__((x,0,z),b.c[x,0,0]) for x in (1,2,3) for z in (-1,5)]; o.append(b); o+=every_way(b,[1,0,1,0])
    b=piece(t,'Platform',3,3,'mover'); [b.put(x,0,z,q['slab'] if (x,z)==(1,1) else q['plat'],'slab') for x in range(3) for z in range(3)]; o.append(b)
    return o
def standing(t):
    """walls without a floor under them, and steps without a pool: to stand anywhere, at any angle"""
    T=TH[t]; o=[]; f='Wall_'+T['feature'][0]
    for b in sections(t):
        k=b.name[len(t)+1:]
        if k not in('Wall','Wall_Light','Corner',f): continue
        c=piece(t,'Standing_'+k,5,5 if k=='Corner' else 1,'standing')
        for (x,y,z),v in b.c.items():
            if y: c.put(x,y-1,z,v[0],v[1],v[2],v[3])
        o.append(c)
    for n,h in (('Low_Step',1),('High_Step',2)): b=piece(t,n,3,3,'standing'); b.fill(0,0,0,2,h-1,2,X[t]['step']); o.append(b)
    return o
# ---------------------------------------------------------------- the wall round a zone
HW=20; GW,GH=11,11     # wall height; the way through a gate: 33 studs wide and 33 high
def walls(t):
    q=Z[t]; W=WALL[t]; o=[]
    for nm,light in (('Outer_Wall',False),('Outer_Wall_Light',True)):
        b=piece(t,nm,kind='wall',e='WWWW')
        for x in range(5):
            for z in range(5):
                for y in range(HW): b.put(x,y,z,q['l'] if light and y in(9,10) and ((x==2)!=(z==2)) and (x in(0,4) or z in(0,4)) else W[1] if (x in(0,4) and z in(0,4)) or y in(0,HW-1) else W[0])
        o.append(runon(b,5,5,True))
    b=piece(t,'Outer_Gate',15,5,'gate','OWOW'); a=(15-GW)//2
    for x in range(15):
        for z in range(5):
            for y in range(HW):
                inn=a<=x<15-a; top=GH-(1 if x in(a,14-a) else 0)
                if inn and 1<=y<=top: continue
                if inn and y==0: b.put(x,0,z,q['e'] if x in(a,14-a) and z in(1,3) else q['p']); continue
                frame=z in(0,4) and a-1<=x<=15-a and y<=GH+1
                b.put(x,y,z,q['l'] if z in(0,4) and (x,y) in((a-1,6),(15-a,6),(7,GH+1)) else W[1] if frame or y in(0,HW-1) or (x in(0,4,5,9,10,14) and z in(0,4)) else W[0])
    runon(b,15,5,True); b.ghost={c:v for c,v in b.ghost.items() if c[0]<0 or c[0]>14}; o.append(b); o+=every_way(b,'OWOW')
    b=piece(t,'Gate_Barrier',GW,1,'barrier'); [b.put(x,y,0,'gold_block' if 4<=x<=6 and 4<=y<=6 else q['v']) for x in range(GW) for y in range(GH) if not(x in(0,GW-1) and y==GH-1)]; o.append(b); return o
# ---------------------------------------------------------------- one set of hazards and markers for every theme
RED='danger';BK='black_concrete';WH='white_concrete';YE='yellow_concrete'
SHARED={}
def props():
    out=[]; SHARED.clear()
    def mk(n,w,d,h,f,kind='hazard'): b=piece('',n,w,d,kind); f(b); out.append(b); SHARED[n]=(w,d,h)
    mk('Hazard_Bar',3,1,1,lambda b:b.put(0,0,0,RED).put(1,0,0,WH).put(2,0,0,RED))
    mk('Spike_Cube',1,1,2,lambda b:b.put(0,0,0,RED).put(0,1,0,RED,'fence'))
    mk('Fireball',1,1,2,lambda b:b.put(0,0,0,'magma').put(0,1,0,'fire'))
    mk('Buzz_Saw',2,1,2,lambda b:b.put(0,0,0,RED,'stairs_t','e').put(1,0,0,RED,'stairs_t','w').put(0,1,0,RED,'stairs','e').put(1,1,0,RED,'stairs','w'))
    mk('Danger_Orb',1,1,1,lambda b:b.put(0,0,0,RED))
    mk('Stomper',2,2,2,lambda b:b.fill(0,0,0,1,0,1,RED).fill(0,1,0,1,1,1,YE,'slab'))
    mk('Crusher',3,2,2,lambda b:[b.put(x,0,z,RED,'fence','x') for x in range(3) for z in (0,1)]+[b.put(x,1,z,YE if (x+z)%2 else BK) for x in range(3) for z in (0,1)])
    mk('Pusher',3,1,2,lambda b:[b.put(x,y,0,RED if (x+y)%2 else WH) for x in range(3) for y in (0,1)])
    mk('Mace',1,1,4,lambda b:b.put(0,0,0,RED).fill(0,1,0,0,3,0,BK,'fence'))
    mk('Swing_Axe',3,1,4,lambda b:b.fill(1,1,0,1,3,0,'dark_oak_planks','fence').put(1,0,0,RED).put(0,0,0,RED,'stairs_t','e').put(2,0,0,RED,'stairs_t','w'))
    mk('Spike_Roller',3,1,1,lambda b:b.fill(0,0,0,2,0,0,RED,'fence'))
    mk('Boulder',2,2,2,lambda b:[b.put(x,y,z,'magma',s,'in_'+f) for y,s in ((0,'stairs_t'),(1,'stairs')) for x,z,f in ((0,0,'se'),(1,0,'sw'),(0,1,'ne'),(1,1,'nw'))])
    mk('Sweeper',11,1,1,lambda b:[b.put(x,0,0,'iron_block' if x==5 else RED if x%2 else WH) for x in range(11)])
    mk('Spike_Patch',3,3,1,lambda b:b.fill(0,0,0,2,0,2,RED,'fence','x'),'spikes')
    mk('Fire_Jet',1,1,2,lambda b:b.put(0,0,0,'netherrack').put(0,1,0,'fire'),'spikes')
    mk('Start_Pad',5,5,.1,lambda b:[b.put(x,0,z,'lime_concrete' if max(abs(x-2),abs(z-2))==2 else WH,'carpet') for x in range(5) for z in range(5)],'marker')
    def flag(b): b.fill(0,0,0,0,4,0,'birch_planks','fence').fill(1,3,0,3,4,0,'lime_wool')
    mk('Checkpoint',4,1,5,flag,'marker')
    def arch(b):
        for x in (0,8): b.fill(x,0,0,x,5,0,'quartz_pillar')
        [b.put(x,6+k,0,BK if (x+k)%2 else WH) for x in range(9) for k in (0,1)]
    mk('Finish_Arch',9,1,8,arch,'marker'); return out
# ---------------------------------------------------------------- furniture worth keeping, and what may stand outdoors
CUT=dict(Dungeon='Treasure Spiral_Stair Crates',Temple='Altar Step_Pyramid Sarcophagus',House='Wardrobe Desk Staircase',Crypt='Pillar Dark_Arch Coffin',Sunken='Pillar Sunken_Treasure Fountain',Palace='Crown_Display Canopy_Bed Tall_Library',Factory='Crates',Frost='Frozen_Fountain',Jungle='Explorer_Camp',Space='Airlock',Candy='Jelly',
 Volcano='Forge',Western='Gold_Cart',Farm='Feed_Trough',Sakura='Gong',Pirate='Treasure_Pile',Mushroom='Toadstool_Seats',Crystal='Gem_Cart',Haunted='Crooked_Clock',Cloud='Sky_Fountain')
OUTDOORS=dict(Dungeon='Rubble Pillar Knight_Statue',Temple='Column Palm_Planter Brazier Urns Obelisk',House='Indoor_Tree',Crypt='Grave_Stones Lava_Brazier Open_Coffin',Sunken='Coral_Garden Broken_Column Reed_Planter Lantern_Pillar',Palace='Column King_Statue',Factory='Tank Pipes Smoke_Stack Machine',
 Frost='Snowy_Spruce Snowman Ice_Pillar Crystals',Jungle='Totem Overgrown_Pillar Palm Stone_Head Fern_Bed',Space='Satellite_Dish Cargo',Candy='Lollipop Cupcake Candy_Cane',Volcano='Basalt_Columns Ember_Tree Cooled_Rubble Lava_Spring',Western='Barrels Cactus_Pot',Farm='Hay_Stack Pumpkin_Display Crop_Bed',
 Sakura='Blossom_Tree Stone_Lantern Koi_Pond',Pirate='Rum_Barrels Cannon Mast Cargo_Net',Mushroom='Red_Mushroom Brown_Mushroom Mossy_Log Fairy_Ring',Crystal='Amethyst_Cluster Prism_Pillar',Haunted='Dead_Tree Pumpkin_Stack Tombs',Cloud='Cloud_Puff Star_Lamp')
def furnish(t):
    cut=CUT[t].split(); out=[b for b in furnishings(t) if b.name[len(t)+1:] not in cut]; names={b.name[len(t)+1:] for b in out}; assert set(OUTDOORS[t].split())<=names,(t,set(OUTDOORS[t].split())-names)
    for b in out: b.w=b.d=b.n=3; b.outdoors=b.name[len(t)+1:] in OUTDOORS[t].split()
    new=outdoor(t); assert not names&{b.name[len(t)+1:] for b in new},(t,names&{b.name[len(t)+1:] for b in new}); return out+new
def scenery(t):
    out=borders(t)
    for b in out: b.w=b.d=b.n
    return out
MAKE=dict(Ground=grounds,Rooms=rooms,Pools=pools,Walls=walls,Scenery=scenery,Furnish=furnish,Standing=standing)
KINDS=('Ground','Rooms','Pools','Walls','Scenery','Furnish','Standing')
# ---------------------------------------------------------------- what you can stand on, for the play mode
def solid(b):
    """boxes in sixteenths of a block from the piece's origin: [what stops you], [what hurts you]"""
    from bake import shape,JOIN,D
    cubes={c for c,v in b.c.items() if v[1]=='cube' and 'cross' not in B[v[0]]}; wet={c for c,v in b.c.items() if v[1]=='fluid'}; o=[]; l=[]; k=b.name.split('_',1)[1]; kill=k.startswith(('Pool','Step','Bridge')); hurts=k in('Spike_Patch','Fire_Jet')
    if not kill: cubes|=wet; wet=set()
    def merge(S,top,out):
        S=set(S)
        while S:
            x,y,z=min(S,key=lambda c:(c[1],c[2],c[0])); X=x
            while (X+1,y,z) in S: X+=1
            Z=z
            while all((q,y,Z+1) in S for q in range(x,X+1)): Z+=1
            Y=y
            while top==16 and all((q,Y+1,w) in S for q in range(x,X+1) for w in range(z,Z+1)): Y+=1
            S-={(q,h,w) for q in range(x,X+1) for h in range(y,Y+1) for w in range(z,Z+1)}; out.append([x*16,y*16,z*16,X*16+16,Y*16+top,Z*16+16])
    merge(cubes,16,o); merge(wet,14,l)
    for (x,y,z),(m,sh,f,ax) in b.c.items():
        if sh in('cube','fluid','rail','carpet') or 'cross' in B[m]: continue
        nb=lambda d:(lambda q:bool(q) and f!='x' and q[2]!='x' and (q[1] in JOIN or q[1]=='cube'))(b.c.get((x+D[d][0],y,z+D[d][2])))
        for a in shape(sh,f,nb): o.append([x*16+a[0],y*16+a[1],z*16+a[2],x*16+a[3],y*16+a[4],z*16+a[5]])
    cx,cz=int(b.centre[0]*16),int(b.centre[1]*16); q=lambda L:[v for a in L for v in (a[0]-cx,a[1],a[2]-cz,a[3]-cx,a[4],a[5]-cz)]
    return [[],q(o)] if hurts else [q(o),q(l)] if l else [q(o)]
