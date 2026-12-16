"""Zone pieces: open ground, paths, a gate with a sign board, and the things a zone is full of. Same sections, same blocks."""
import zlib,numpy as np
from bake import Build
from pieces import TH,ring,AR
# g ground, g2 patches, d bits on the ground, p path, e path edge, w gate pillars, a arch, s sign board, l light, t trim, c two awning colours, v barrier, m gem, k wood
Z=dict(
 Dungeon=dict(g='stone',g2='mossy_cobblestone',d=('fern','brown_mushroom'),p='stone_bricks',e='cobblestone',w='stone_bricks',a='chiseled_stone_bricks',s='dark_oak_planks',l='glowstone',t='nether_bricks',c=('gray_wool','red_wool'),v='light_gray_stained_glass',m='emerald_block',k='spruce_planks'),
 Temple=dict(g='sand',g2='sandstone',d=('dead_bush','short_grass'),p='cut_sandstone',e='red_sandstone',w='sandstone',a='chiseled_sandstone',s='spruce_planks',l='glowstone',t='lapis_block',c=('orange_wool','white_wool'),v='orange_stained_glass',m='lapis_block',k='acacia_planks'),
 House=dict(g='grass_block',g2='coarse_dirt',d=('dandelion','rose','short_grass'),p='gravel',e='cobblestone',w='stripped_oak_log',a='dark_oak_planks',s='spruce_planks',l='glowstone',t='bricks',c=('red_wool','white_wool'),v='lime_stained_glass',m='emerald_block',k='oak_planks'),
 Crypt=dict(g='soul_sand',g2='gravel',d=('wither_rose','dead_bush'),p='end_stone_bricks',e='nether_bricks',w='nether_bricks',a='red_nether_bricks',s='dark_oak_planks',l='magma',t='obsidian',c=('purple_wool','black_wool'),v='purple_stained_glass',m='redstone_block',k='dark_oak_planks'),
 Sunken=dict(g='sand',g2='prismarine',d=('brain_coral','tube_coral','horn_coral'),p='prismarine_bricks',e='dark_prismarine',w='dark_prismarine',a='prismarine_bricks',s='dark_oak_planks',l='sea_lantern',t='prismarine',c=('cyan_wool','white_wool'),v='cyan_stained_glass',m='diamond_block',k='birch_planks'),
 Palace=dict(g='grass_block',g2='polished_diorite',d=('red_tulip','white_tulip','pink_tulip'),p='smooth_stone',e='chiseled_quartz_block',w='quartz_pillar',a='chiseled_quartz_block',s='purple_concrete',l='glowstone',t='gold_block',c=('purple_wool','yellow_wool'),v='magenta_stained_glass',m='diamond_block',k='birch_planks'),
 Factory=dict(g='gray_concrete',g2='gravel',d=(),p='smooth_stone',e='yellow_concrete',w='iron_block',a='orange_concrete',s='black_concrete',l='glowstone',t='iron_block',c=('orange_wool','black_wool'),v='yellow_stained_glass',m='redstone_block',k='spruce_planks'),
 Frost=dict(g='snow',g2='light_blue_terracotta',d=('spruce_sapling',),p='ice',e='light_blue_concrete',w='spruce_log',a='ice',s='spruce_planks',l='sea_lantern',t='light_blue_concrete',c=('light_blue_wool','white_wool'),v='light_blue_stained_glass',m='diamond_block',k='spruce_planks'),
 Jungle=dict(g='grass_block',g2='mossy_cobblestone',d=('fern','blue_orchid','tall_grass'),p='coarse_dirt',e='mossy_cobblestone',w='jungle_log',a='mossy_stone_bricks',s='jungle_planks',l='glowstone',t='jungle_leaves',c=('green_wool','yellow_wool'),v='green_stained_glass',m='emerald_block',k='jungle_planks'),
 Space=dict(g='light_gray_concrete',g2='gray_concrete',d=(),p='white_concrete',e='cyan_concrete',w='white_concrete',a='blue_concrete',s='black_concrete',l='sea_lantern',t='iron_block',c=('blue_wool','white_wool'),v='blue_stained_glass',m='diamond_block',k='birch_planks'),
 Candy=dict(g='pink_concrete',g2='white_concrete',d=('pink_tulip','allium'),p='white_terracotta',e='magenta_concrete',w='white_concrete',a='red_concrete',s='brown_concrete',l='glowstone',t='light_blue_concrete',c=('pink_wool','white_wool'),v='pink_stained_glass',m='emerald_block',k='birch_planks'),
 Volcano=dict(g='gray_concrete_powder',g2='coal_block',d=('dead_bush',),p='obsidian',e='red_nether_bricks',w='obsidian',a='netherrack',s='dark_oak_planks',l='magma',t='coal_block',c=('red_wool','black_wool'),v='red_stained_glass',m='redstone_block',k='dark_oak_planks'))
HW=20   # the wall's height in blocks, the same for every theme
WALL=dict(Dungeon=('stone_bricks','polished_andesite'),Temple=('cut_sandstone','red_sandstone'),House=('bricks','stone_bricks'),Crypt=('nether_bricks','obsidian'),Sunken=('prismarine_bricks','dark_prismarine'),Palace=('white_concrete','purple_concrete'),
 Factory=('light_gray_concrete','orange_concrete'),Frost=('ice','snow'),Jungle=('mossy_stone_bricks','stone_bricks'),Space=('white_concrete','blue_concrete'),Candy=('pink_concrete','magenta_concrete'),Volcano=('obsidian','red_nether_bricks'))
Z.update(
 Western=dict(g='red_sand',g2='coarse_dirt',d=('dead_bush','short_grass'),p='gravel',e='terracotta',w='dark_oak_log',a='jungle_planks',s='spruce_planks',l='glowstone',t='brown_terracotta',c=('brown_wool','white_wool'),v='yellow_stained_glass',m='gold_ore',k='jungle_planks'),
 Farm=dict(g='grass_block',g2='farmland',d=('wheat7','dandelion','wheat7'),p='coarse_dirt',e='gravel',w='stripped_birch_log',a='birch_planks',s='oak_planks',l='glowstone',t='straw_block',c=('red_wool','white_wool'),v='white_stained_glass',m='pumpkin',k='oak_planks'),
 Sakura=dict(g='grass_block',g2='pink_concrete_powder',d=('pink_tulip','allium','fern'),p='smooth_stone',e='stone_bricks',w='red_concrete',a='dark_oak_planks',s='dark_oak_planks',l='glowstone',t='black_concrete',c=('red_wool','pink_wool'),v='pink_stained_glass',m='emerald_block',k='dark_oak_planks'),
 Pirate=dict(g='sand',g2='gravel',d=('dead_bush','short_grass'),p='stripped_oak_log',e='dark_oak_planks',w='spruce_log',a='birch_planks',s='spruce_planks',l='glowstone',t='black_concrete',c=('black_wool','white_wool'),v='light_blue_stained_glass',m='redstone_block',k='spruce_planks'),
 Mushroom=dict(g='green_terracotta',g2='lime_terracotta',d=('red_mushroom','brown_mushroom','fern'),p='coarse_dirt',e='brown_mushroom_block',w='white_terracotta',a='red_mushroom_block',s='spruce_planks',l='glowstone',t='brown_mushroom_block',c=('red_wool','white_wool'),v='lime_stained_glass',m='emerald_block',k='spruce_planks'),
 Crystal=dict(g='purple_terracotta',g2='purpur_block',d=('bubble_coral','allium'),p='purpur_block',e='diamond_block',w='purpur_pillar',a='obsidian',s='obsidian',l='sea_lantern',t='diamond_block',c=('purple_wool','light_blue_wool'),v='magenta_stained_glass',m='diamond_block',k='birch_planks'),
 Haunted=dict(g='coarse_dirt',g2='soul_sand',d=('dead_bush','wither_rose','brown_mushroom'),p='cobblestone',e='gray_concrete',w='dark_oak_log',a='purple_terracotta',s='dark_oak_planks',l='jack_o_lantern',t='orange_terracotta',c=('orange_wool','purple_wool'),v='orange_stained_glass',m='emerald_block',k='dark_oak_planks'),
 Cloud=dict(g='snow',g2='light_blue_wool',d=('white_tulip','azure_bluet'),p='light_blue_concrete',e='gold_block',w='quartz_pillar',a='chiseled_quartz_block',s='gold_block',l='sea_lantern',t='gold_block',c=('yellow_wool','white_wool'),v='light_blue_stained_glass',m='diamond_block',k='birch_planks'))
WALL.update(Western=('jungle_planks','dark_oak_planks'),Farm=('red_concrete','white_concrete'),Sakura=('white_terracotta','red_concrete'),Pirate=('spruce_planks','birch_planks'),Mushroom=('white_terracotta','red_mushroom_block'),Crystal=('purple_terracotta','diamond_block'),Haunted=('purple_terracotta','dark_oak_planks'),Cloud=('light_blue_concrete','snow'))
def ground(b,t,mask='',bits=0):
    """mask: which sides a path runs to"""
    q=Z[t]; r=np.random.default_rng(zlib.crc32((b.name).encode())); on=lambda x,z:bool(mask) and ((1<=x<=3 and 1<=z<=3) or ('N' in mask and z<1 and 1<=x<=3) or ('S' in mask and z>3 and 1<=x<=3) or ('W' in mask and x<1 and 1<=z<=3) or ('E' in mask and x>3 and 1<=z<=3))
    spots=[]
    if bits: c=r.integers(0,4,2); spots=[(c[0],c[1]),(c[0]+1,c[1]),(c[0],c[1]+1)][:3]
    for x in range(5):
        for z in range(5):
            if on(x,z):
                side=lambda a,c:not on(a,c) and 0<=a<5 and 0<=c<5; rim=side(x-1,z) or side(x+1,z) or side(x,z-1) or side(x,z+1)
                b.put(x,0,z,q['e'] if rim and (x+z)%2==0 else q['p'])
            else: b.put(x,0,z,q['g2'] if (x,z) in spots else q['g'])
    if bits and q['d']:
        free=[(x,z) for x in range(5) for z in range(5) if (x,z) not in [tuple(map(int,c)) for c in spots]]
        for k,i in enumerate(r.permutation(len(free))[:3]): b.put(free[i][0],1,free[i][1],q['d'][k%len(q['d'])])
def piece(t,n): b=Build(f'{t}_{n}',''); b.kind=None; b.edges=None; b.centre=(2.5,2.5); return b
def flatghost(b): b.ghost={(x+dx,0,z+dz):b.c[x,0,z] for x in range(5) for z in range(5) for dx in (-1,0,1) for dz in (-1,0,1) if not(0<=x+dx<5 and 0<=z+dz<5)}; return b
def zone(t):
    q=Z[t]; o=[]
    for n,m,k in (('Ground','',0),('Ground_Detail_1','',1),('Ground_Detail_2','',1),('Path','NS',0),('Path_Corner','NE',0),('Path_T','WES',0),('Path_Cross','NESW',0),('Path_End','S',0)):
        b=piece(t,n); ground(b,t,m,k); b.edges='OOOO'; b.kind='ground'; o.append(flatghost(b))
    # the wall round a zone: whole sections, one height everywhere, so it runs straight and turns corners with the same piece
    W=WALL[t]
    def wall(n,light=False,gate=False):
        b=piece(t,n); b.edges='WWWW' if not gate else 'OWOW'; b.kind='wall'
        for x in range(5):
            for z in range(5):
                rim=x in(0,4) or z in(0,4); post=x in(0,4) and z in(0,4)
                for y in range(HW):
                    if gate and 1<=x<=3 and y<=5:
                        if y==0: b.put(x,0,z,q['e'] if x!=2 and z%2==0 else q['p'])
                        elif y==5 and x!=2: b.put(x,5,z,W[1],'stairs_t','w' if x==1 else 'e')
                        continue
                    frame=gate and z in(0,4) and ((y==6 and 1<=x<=3) or (x in(0,4) and 1<=y<=6))
                    b.put(x,y,z,q['l'] if (light and y in(9,10) and not post and (x==2 or z==2)) or (gate and z in(0,4) and y==6 and x==2) else W[1] if frame or post or y in(0,HW-1) else W[0])
        g={}
        for (x,y,z),v in b.c.items():
            for dx in (-1,0,1):
                for dz in (-1,0,1):
                    if not(0<=x+dx<5 and 0<=z+dz<5) and (dx==0 or not 0<=x+dx<5) and (dz==0 or not 0<=z+dz<5): g[x+dx,y,z+dz]=v
        b.ghost=g; return b
    o+=[wall('Outer_Wall'),wall('Outer_Wall_Light',light=True),wall('Outer_Gate',gate=True)]
    b=piece(t,'Gate_Barrier'); b.centre=(1.5,.5); b.kind='barrier'
    for x in range(3):
        for y in range(4): b.put(x,y,0,'gold_block' if (x,y) in((1,1),(1,2)) else q['v'])
    o.append(b)
    b=piece(t,'Stand'); b.kind='prop'; b.centre=(1.5,1.5); ring(b,0,q['w'] if q['w'] in SOLID else q['a']); b.put(1,0,1,q['a']); b.put(1,1,1,q['l']); b.put(1,2,1,q['t'],'slab'); [b.put(x,1,z,q['t'],'fence') for x,z in ((0,0),(2,0),(0,2),(2,2))]; o.append(b)
    b=piece(t,'Booth'); b.kind='prop'; b.centre=(2.5,1.5)
    for x in range(5): b.put(x,0,2,q['k']); 
    for x in (0,4): b.put(x,0,0,q['k'],'fence').put(x,1,0,q['k'],'fence').put(x,2,0,q['k'],'fence').put(x,1,2,q['k'],'fence').put(x,2,2,q['k'],'fence').put(x,0,1,q['k'])
    b.put(1,1,2,q['m']).put(3,1,2,'gold_block','slab')
    for x in range(5): c=q['c'][x%2]; b.put(x,3,0,c).put(x,3,1,c).put(x,3,2,c,'slab')
    o.append(b)
    b=piece(t,'Portal'); b.kind='prop'; b.centre=(2.5,1.5); b.fill(0,0,0,4,0,2,q['a']); b.fill(0,1,1,0,5,1,q['w']).fill(4,1,1,4,5,1,q['w']).fill(1,5,1,3,5,1,q['w']); b.fill(1,1,1,3,4,1,'plasma'); b.put(0,6,1,q['l']).put(4,6,1,q['l']).put(2,6,1,q['t']); o.append(b)
    b=piece(t,'Big_Chest'); b.kind='prop'; b.centre=(1.5,1.)
    for x in range(3):
        for z in range(2): b.put(x,0,z,q['k'] if x!=1 else 'gold_block'); b.put(x,1,z,'gold_block' if x!=1 or z==0 else q['m']); b.put(x,2,z,q['k'] if x!=1 else 'gold_block','slab')
    o.append(b)
    for n,m in (('Coin_Pile','gold_block'),('Gem_Pile',q['m'])):
        b=piece(t,n); b.kind='prop'; b.centre=(1.5,1.5); b.put(1,0,1,m).put(1,1,1,m,'slab').put(0,0,1,m,'slab').put(2,0,1,m,'stairs','w').put(1,0,0,m,'slab').put(1,0,2,m,'stairs','n').put(2,0,2,m,'slab'); o.append(b)
    b=piece(t,'Crate_Pile'); b.kind='prop'; b.centre=(1.5,1.5); b.put(0,0,0,q['k']).put(1,0,0,q['k']).put(0,0,1,q['k']).put(0,1,0,q['k']).put(2,0,2,q['k']).put(1,1,0,q['m'],'slab').put(2,1,2,'gold_block','slab'); o.append(b)
    b=piece(t,'Spawn_Pad'); b.kind='prop'; ring5(b,q['a']); b.fill(1,0,1,3,0,3,q['p'],'slab'); b.rm(2,0,2).put(2,0,2,q['l'],'slab'); o.append(b)
    for b in o: b.simple=True
    from bake import every_way
    side=dict(Path='NS',Path_Corner='NE',Path_T='WES',Path_End='S'); n=len(t)+1
    for b in list(o):
        m=side.get(b.name[n:]); e=[q in m for q in 'NESW'] if m else b.edges if b.name.endswith('Outer_Gate') else None
        if e: o+=every_way(b,e)
    return o
SOLID={k for q in Z.values() for k in (q['w'],q['a'])}-{'x'}
def ring5(b,m): [b.put(x,0,z,m,'slab') for x in range(5) for z in range(5) if max(abs(x-2),abs(z-2))==2 and not (abs(x-2)==2 and abs(z-2)==2)]
