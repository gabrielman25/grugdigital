import numpy as np
from bake import Build
OK='oak_planks';SP='spruce_planks';DK='dark_oak_planks';BI='birch_planks';SB='stone_bricks';CO='cobblestone';WC='white_concrete'
def h(*a): return (a[0]*73+a[1]*37+a[2]*91+a[0]*a[2]*17)%11
# ------------------------------------------------ what each theme is made of
TH={
 'Dungeon':dict(wall=lambda i,y:{1:['mossy_stone_bricks',SB,'cracked_stone_bricks',SB,SB][(i*3+1)%5],2:SB if i!=3 else 'cracked_stone_bricks',3:'polished_andesite'}[y],stair=SB,light='glowstone',post='chiseled_stone_bricks',
   floor=dict(Plain=lambda x,z:CO if h(x,1,z)>3 else 'mossy_cobblestone' if h(x,2,z)==1 else 'stone',Tiled=lambda x,z:'smooth_stone' if (x+z)%2 else 'andesite',Worn=lambda x,z:[CO,'gravel','mossy_cobblestone',CO,'stone'][h(x,5,z)%5]),
   pool='water',rim=CO,feature=('Barred',{(1,2):('nether_bricks','fence'),(2,2):('nether_bricks','fence'),(3,2):('nether_bricks','fence')}),door=None),
 'Temple':dict(wall=lambda i,y:{1:'sandstone',2:'chiseled_sandstone' if i%2==0 else 'cut_sandstone',3:'red_sandstone'}[y],stair='sandstone',light='glowstone',post='quartz_pillar',
   floor=dict(Plain=lambda x,z:'cut_sandstone',Tiled=lambda x,z:'cyan_terracotta' if (x,z)==(2,2) else 'orange_terracotta' if max(abs(x-2),abs(z-2))==1 else 'cut_sandstone',Worn=lambda x,z:'sand' if h(x,3,z)>6 else 'sandstone'),
   pool='water',rim='chiseled_sandstone',feature=('Relief',{(1,2):('lapis_block','cube'),(2,2):('gold_block','cube'),(3,2):('lapis_block','cube')}),door=None),
 'House':dict(wall=lambda i,y:{1:SP,2:'white_terracotta',3:'stripped_dark_oak_log'}[y],stair=DK,light='sea_lantern',post='stripped_oak_log',
   floor=dict(Plain=lambda x,z:OK,Tiled=lambda x,z:'white_concrete' if (x+z)%2 else 'light_gray_concrete',Worn=lambda x,z:BI),
   pool='water',rim='bricks',feature=('Window',{(1,2):('glass','pane'),(2,2):('glass','pane'),(3,2):('glass','pane')}),door='oak'),
 'Crypt':dict(wall=lambda i,y:{1:'nether_bricks',2:'red_nether_bricks' if i%2 else 'nether_bricks',3:'obsidian'}[y],stair='nether_bricks',light='magma',post='obsidian',
   floor=dict(Plain=lambda x,z:'end_stone_bricks',Tiled=lambda x,z:'red_nether_bricks' if x==2 or z==2 else 'end_stone_bricks',Worn=lambda x,z:'soul_sand' if h(x,7,z)>6 else 'end_stone' if h(x,7,z)<3 else 'end_stone_bricks'),
   pool='lava',rim='nether_bricks',feature=('Coffin_Niche',{(1,2):(DK,'slab'),(2,2):(DK,'slab'),(3,2):(DK,'slab')}),door='iron'),
 'Sunken':dict(wall=lambda i,y:{1:'dark_prismarine',2:'prismarine_bricks',3:'prismarine'}[y],stair='prismarine_bricks',light='sea_lantern',post='dark_prismarine',
   floor=dict(Plain=lambda x,z:'prismarine_bricks',Tiled=lambda x,z:'dark_prismarine' if (x+z)%2 else 'prismarine_bricks',Worn=lambda x,z:'sand' if h(x,3,z)>5 else 'prismarine'),
   pool='water',rim='dark_prismarine',feature=('Coral',{(1,2):('brain_coral_block','cube'),(2,2):('tube_coral_block','cube'),(3,2):('horn_coral_block','cube')}),door=None),
 'Palace':dict(wall=lambda i,y:{1:'chiseled_quartz_block',2:WC,3:'purple_concrete'}[y],stair='chiseled_quartz_block',light='glowstone',post='quartz_pillar',
   floor=dict(Plain=lambda x,z:'polished_diorite',Tiled=lambda x,z:'smooth_stone' if (x+z)%2 else 'white_concrete',Worn=lambda x,z:'red_concrete' if 1<=x<=3 else 'polished_diorite'),
   pool='water',rim='gold_block',feature=('Banner',{(1,2):('red_wool','cube'),(2,2):('yellow_wool','cube'),(3,2):('red_wool','cube')}),door=None),
 'Factory':dict(wall=lambda i,y:{1:'gray_concrete',2:'light_gray_concrete',3:'orange_concrete'}[y],stair='smooth_stone',light='glowstone',post='black_concrete',
   floor=dict(Plain=lambda x,z:'smooth_stone',Tiled=lambda x,z:'light_gray_concrete' if (x+z)%2 else 'gray_concrete',Worn=lambda x,z:'gravel' if h(x,3,z)>7 else 'smooth_stone'),
   pool='lava',rim='iron_block',feature=('Vents',{(1,2):('iron_block','cube'),(2,2):('black_concrete','cube'),(3,2):('iron_block','cube')}),door='iron'),
 'Frost':dict(wall=lambda i,y:{1:'light_blue_concrete',2:'ice',3:'snow'}[y],stair='snow',light='sea_lantern',post='spruce_log',
   floor=dict(Plain=lambda x,z:'ice' if h(x,3,z)==0 else 'snow',Tiled=lambda x,z:'ice' if (x+z)%2 else 'snow',Worn=lambda x,z:'light_blue_terracotta' if h(x,5,z)>7 else 'snow'),
   pool='water',rim='ice',feature=('Frozen_Glass',{(1,2):('blue_stained_glass','cube'),(2,2):('light_blue_stained_glass','cube'),(3,2):('blue_stained_glass','cube')}),door=None),
 'Jungle':dict(wall=lambda i,y:{1:'mossy_cobblestone',2:'mossy_stone_bricks' if i%2 else 'cracked_stone_bricks',3:'jungle_leaves'}[y],stair='cobblestone',light='glowstone',post='jungle_log',
   floor=dict(Plain=lambda x,z:'grass_block',Tiled=lambda x,z:'mossy_stone_bricks' if (x+z)%2 else 'stone_bricks',Worn=lambda x,z:'coarse_dirt' if h(x,7,z)>5 else 'grass_block'),
   pool='water',rim='mossy_cobblestone',feature=('Carvings',{(1,2):('chiseled_stone_bricks','cube'),(2,2):('gold_block','cube'),(3,2):('chiseled_stone_bricks','cube')}),door=None),
 'Space':dict(wall=lambda i,y:{1:'white_concrete',2:'cyan_concrete' if i in(0,4) else 'light_gray_concrete',3:'blue_concrete'}[y],stair='white_concrete',light='sea_lantern',post='white_concrete',
   floor=dict(Plain=lambda x,z:'light_gray_concrete',Tiled=lambda x,z:'white_concrete' if (x+z)%2 else 'light_gray_concrete',Worn=lambda x,z:'cyan_concrete' if x==2 else 'light_gray_concrete'),
   pool='plasma',rim='iron_block',feature=('Viewport',{(1,2):('black_stained_glass','cube'),(2,2):('black_stained_glass','cube'),(3,2):('black_stained_glass','cube')}),door='iron'),
 'Candy':dict(wall=lambda i,y:{1:'pink_concrete',2:'white_concrete',3:'magenta_concrete'}[y],stair='pink_concrete',light='glowstone',post='white_concrete',
   floor=dict(Plain=lambda x,z:'white_terracotta',Tiled=lambda x,z:'pink_concrete' if (x+z)%2 else 'white_concrete',Worn=lambda x,z:'lime_concrete' if h(x,3,z)>8 else 'light_blue_concrete' if h(x,3,z)<2 else 'white_terracotta'),
   pool='lava',rim='brown_concrete',feature=('Sweets',{(1,2):('lime_concrete','cube'),(2,2):('yellow_concrete','cube'),(3,2):('light_blue_concrete','cube')}),door=None),
 'Volcano':dict(wall=lambda i,y:{1:'obsidian',2:'coal_block',3:'netherrack'}[y],stair='nether_bricks',light='glowstone',post='obsidian',
   floor=dict(Plain=lambda x,z:'gray_concrete_powder',Tiled=lambda x,z:'coal_block' if (x+z)%2 else 'gray_concrete_powder',Worn=lambda x,z:'gravel' if h(x,3,z)>6 else 'gray_concrete_powder'),
   pool='lava',rim='obsidian',feature=('Magma_Crack',{(1,2):('magma','cube'),(2,2):('magma','cube'),(3,2):('magma','cube')}),door=None),
}
FLOORNAME={'Dungeon':('Cobble','Tiled','Rubble'),'Temple':('Sandstone','Mosaic','Sandy'),'House':('Oak','Checker','Birch'),'Crypt':('Bone_Brick','Cross','Grave_Soil'),'Sunken':('Brick','Checker','Sandy'),'Palace':('Diorite','Checker','Red_Carpet'),'Factory':('Plate','Checker','Gravel'),'Frost':('Snow','Ice_Checker','Frozen'),'Jungle':('Grass','Temple_Brick','Trail'),'Space':('Deck','Checker','Guide_Line'),'Candy':('Cream','Checker','Sprinkles'),'Volcano':('Ash','Checker','Cinder')}
SIDE={'N':(lambda i:(i,0),'w','e'),'S':(lambda i:(i,4),'w','e'),'W':(lambda i:(0,i),'n','s'),'E':(lambda i:(4,i),'n','s')}
OUT={'N':(0,-1),'S':(0,1),'W':(-1,0),'E':(1,0)}
def section(t,name,edges,posts=(),fl='Plain',over=None,pool=False):
    """edges: N E S W, each W (wall), D (doorway) or O (open)"""
    T=TH[t]; b=Build(f'{t}_{name}','') ; F=T['floor'][fl]
    for x in range(5):
        for z in range(5):
            if pool and 1<=x<=3 and 1<=z<=3: b.put(x,0,z,T['pool'],'fluid') if not(x in(1,3) and z in(1,3)) else b.put(x,0,z,T['rim'])
            else: b.put(x,0,z,F(x,z))
    ed=dict(zip('NESW',edges))
    for s in 'NESW':
        at,lo,hi=SIDE[s]
        if ed[s]=='W':
            for i in range(5):
                x,z=at(i)
                for y in (1,2,3):
                    m,sh=(over or {}).get((i,y),(None,None)) if s=='N' else (None,None); m,sh=(m,sh) if m else (T['wall'](i,y),'cube'); b.put(x,y,z,m,sh,'x' if sh=='pane' and s in 'NS' else 'z' if sh=='pane' else 's',axis='y',keep=True)
        elif ed[s]=='D':
            for i in range(5):
                x,z=at(i)
                if i in(0,4):
                    for y in (1,2,3): b.put(x,y,z,T['post'] if y<3 else T['wall'](i,y),keep=True)
                else: b.put(x,3,z,*((T['stair'],'stairs_t',lo) if i==1 else (T['stair'],'stairs_t',hi) if i==3 else (T['wall'](i,3),'cube')))
            if T['door']:
                for i,f in ((1,lo),(3,hi)): x,z=at(i); b.put(x,1,z,T['door']+'_door_bottom','door',f).put(x,2,z,T['door']+'_door_top','door',f)
    for x,z in posts:
        for y in (1,2,3): b.put(x,y,z,T['post'] if y<3 else T['wall'](0,y),keep=True)
    g={}
    for s in 'NESW':
        dx,dz=OUT[s]
        for i in range(5):
            x,z=SIDE[s][0](i)
            for y in range(4):
                if (x,y,z) in b.c and (ed[s]=='O' or (ed[s]=='D' and y==0)): g[x+dx,y,z+dz]=b.c[x,y,z]
    for sx,a in ((-1,'W'),(5,'E')):
        for sz,c in ((-1,'N'),(5,'S')):
            if ed[a]!='W' and ed[c]!='W': g[sx,0,sz]=(F(0,0),'cube','s','y')
    b.ghost=g; b.edges=edges; b.centre=(2.5,2.5); return b
def sections(t):
    T=TH[t]; n=FLOORNAME[t]; L={(2,2):(T['light'],'cube')}
    S=[(f'Floor_{n[0]}','OOOO',{}),(f'Floor_{n[1]}','OOOO',dict(fl='Tiled')),(f'Floor_{n[2]}','OOOO',dict(fl='Worn')),('Floor_Lava_Pool' if T['pool']=='lava' else 'Floor_Plasma_Pool' if T['pool']=='plasma' else 'Floor_Pool','OOOO',dict(pool=True)),
       ('Wall','WOOO',{}),('Wall_Light','WOOO',dict(over=L)),('Wall_'+T['feature'][0],'WOOO',dict(over=T['feature'][1])),('Corner','WOOW',{}),('Doorway','DOOO',{}),('Corner_Doorway_Left','WOOD',{}),('Corner_Doorway_Right','DOOW',{}),
       ('Hall','OWOW',{}),('Hall_Light','OWOW',{}),('Hall_Corner','WOOW',dict(posts=[(4,4)])),('Hall_T','WOOO',dict(posts=[(0,4),(4,4)])),('Hall_Cross','OOOO',dict(posts=[(0,0),(4,0),(0,4),(4,4)])),('Hall_End','WWOW',dict(over=L))]
    out=[]
    for nm,e,k in S:
        b=section(t,nm,e,**k)
        if nm=='Hall_Light':
            for x in (0,4): b.rm(x,2,2).put(x,2,2,T['light'])
        out.append(b)
    return out
def sections_turned(t):
    from bake import every_way
    return [o for b in sections(t) for o in every_way(b,b.edges)]
# ------------------------------------------------ furnishings: 3 x 3 blocks, the back towards north, as tall as they like
FURN={}
def furn(t,n,kind='centre'):
    def d(f): FURN.setdefault(t,[]).append((n,kind,f)); return f
    return d
AR=((2,1,'w'),(0,1,'e'),(1,2,'n'),(1,0,'s'),(2,2,'nw'),(0,2,'ne'),(2,0,'sw'),(0,0,'se'))
def ring(b,y,m,sh='stairs'): [b.put(x,y,z,m,sh,f if sh.startswith('stairs') else 's') for x,z,f in AR]
def pillar(b,m,cap,n=4,light=None):
    b.put(1,0,1,cap); ring(b,0,cap); b.fill(1,1,1,1,n-1,1,m); b.put(1,n,1,light or cap); ring(b,n,cap,'stairs_t') if not light else [b.put(x,n,z,cap,'slab') for x,z,f in AR if len(f)==1]
# Dungeon
@furn('Dungeon','Pillar')
def _(b): pillar(b,SB,SB)
@furn('Dungeon','Cage','wall')
def _(b):
    M='nether_bricks'; b.fill(0,0,0,2,0,0,M,'fence').fill(0,0,1,0,0,2,M,'fence').fill(2,0,1,2,0,2,M,'fence').put(1,0,2,M,'gate'); b.fill(0,1,0,2,1,0,M,'fence').fill(0,1,1,0,1,2,M,'fence').fill(2,1,1,2,1,2,M,'fence').put(1,1,2,M,'fence'); b.fill(0,2,0,2,2,2,CO,'slab')
@furn('Dungeon','Treasure','wall')
def _(b): b.put(1,0,0,'chest').put(0,0,0,'gold_block').put(2,0,0,'gold_block','slab').put(2,0,1,'chest',f='w').put(0,1,0,'gold_block','slab').put(0,0,1,'emerald_block','slab')
@furn('Dungeon','Guard_Table')
def _(b): b.put(0,0,1,DK,'stairs_t','w').put(1,0,1,DK,'slab_t').put(2,0,1,DK,'stairs_t','e').put(1,0,0,SP,'stairs','n').put(1,0,2,SP,'stairs','s').put(0,1,1,'torch','torch')
@furn('Dungeon','Crates','wall')
def _(b): b.put(0,0,0,'stripped_spruce_log').put(1,0,0,OK).put(0,1,0,OK).put(2,0,0,'stripped_spruce_log',axis='x').put(0,0,1,SP,'slab').put(2,1,0,'brown_mushroom')
@furn('Dungeon','Rubble')
def _(b): b.put(1,0,1,CO).put(1,1,1,'mossy_cobblestone','slab').put(0,0,1,'mossy_cobblestone','stairs','e').put(2,0,1,CO,'stairs','w').put(1,0,0,CO,'slab').put(1,0,2,SB,'stairs','n').put(2,0,2,CO,'slab').put(0,0,2,'fern').put(2,0,0,'brown_mushroom')
@furn('Dungeon','Spiral_Stair')
def _(b):
    b.fill(1,0,1,1,5,1,SB); o=[(0,2),(0,1),(0,0),(1,0),(2,0),(2,1),(2,2),(1,2)]
    for i in range(11): x,z=o[i%8]; b.put(x,i//2,z,CO,'slab' if i%2==0 else 'slab_t')
@furn('Dungeon','Knight_Statue','wall')
def _(b):
    a='andesite';p='polished_andesite'; b.fill(0,0,0,2,0,0,SB).fill(0,0,1,2,0,1,SB,'stairs','n'); b.put(1,1,0,a,'wall').put(1,2,0,p).put(0,2,0,p,'stairs_t','e').put(2,2,0,p,'stairs_t','w').put(1,3,0,a).put(1,4,0,'red_wool','slab').put(2,1,0,'iron_block','wall').put(0,1,0,a,'wall')
@furn('Dungeon','Forge','wall')
def _(b): b.put(0,0,0,'lit_furnace').put(1,0,0,'lit_furnace').fill(0,1,0,1,1,0,'bricks').put(0,2,0,'bricks','stairs','e').fill(1,2,0,1,4,0,'bricks').put(2,0,0,'crafting_table').put(1,0,2,'iron_block').put(2,0,2,'oak_log')
# Temple
@furn('Temple','Column')
def _(b): pillar(b,'quartz_pillar','chiseled_quartz_block',5)
@furn('Temple','Obelisk')
def _(b): b.put(1,0,1,'cut_sandstone'); ring(b,0,'sandstone'); b.fill(1,1,1,1,5,1,'chiseled_sandstone').put(1,6,1,'gold_block','slab')
@furn('Temple','Altar','wall')
def _(b): b.put(0,0,0,'cut_sandstone').put(1,0,0,'gold_block').put(2,0,0,'cut_sandstone').put(0,1,0,'torch','torch').put(2,1,0,'torch','torch').put(1,1,0,'terracotta','pot','red_tulip'); b.fill(0,0,1,2,0,1,'sandstone','stairs','n')
@furn('Temple','Sarcophagus')
def _(b): 
    b.put(1,0,0,'gold_block').put(1,0,1,'lapis_block').put(1,0,2,'gold_block').put(1,1,0,'gold_block','slab').put(1,1,1,'chiseled_sandstone','slab').put(1,1,2,'chiseled_sandstone','slab')
    for z in range(3): b.put(0,0,z,'sandstone','stairs','e').put(2,0,z,'sandstone','stairs','w')
@furn('Temple','Great_Idol','wall')
def _(b):
    g='gold_block';s='cut_sandstone'; b.fill(0,0,0,2,0,0,s).put(1,0,1,s,'stairs','n').put(0,0,1,s,'slab').put(2,0,1,s,'slab').put(0,1,0,s).put(2,1,0,s).put(1,1,0,g).fill(0,2,0,2,2,0,s).put(1,3,0,g).put(0,3,0,'lapis_block').put(2,3,0,'lapis_block').put(0,4,0,s,'stairs','e').put(1,4,0,g).put(2,4,0,s,'stairs','w').put(1,5,0,'glowstone','slab')
@furn('Temple','Brazier')
def _(b): b.put(1,0,1,'cut_sandstone'); ring(b,0,'sandstone'); b.put(1,1,1,'sandstone','wall').put(1,2,1,'netherrack').put(1,3,1,'fire'); [b.put(x,2,z,'sandstone','stairs_t',f) for x,z,f in AR if len(f)==1]
@furn('Temple','Urns','wall')
def _(b): b.put(0,0,0,'terracotta').put(0,1,0,'terracotta','pot','dead_bush').put(1,0,0,'orange_terracotta').put(2,0,0,'terracotta').put(2,1,0,'terracotta','pot','fern').put(2,0,1,'orange_terracotta','slab').put(1,1,0,'orange_terracotta','slab')
@furn('Temple','Palm_Planter')
def _(b): b.put(1,0,1,'sand'); [b.put(x,0,z,'cut_sandstone','slab') for x,z,f in AR]; b.fill(1,1,1,1,4,1,'jungle_log'); b.put(1,5,1,'jungle_leaves'); [b.put(x,5,z,'jungle_leaves') for x,z,f in AR if len(f)==1]; [b.put(x,4,z,'jungle_leaves') for x,z,f in AR if len(f)==1]
@furn('Temple','Step_Pyramid')
def _(b): ring(b,0,'sandstone'); b.put(1,0,1,'cut_sandstone').put(1,1,1,'chiseled_sandstone').put(1,2,1,'glowstone').put(1,3,1,'gold_block','slab')
# House
@furn('House','Bed','wall')
def _(b): [b.put(x,0,0,'white_wool','slab').put(x,0,1,'red_wool','slab').put(x,0,2,'red_wool','slab') for x in (0,1)]; b.put(2,0,0,DK).put(2,1,0,'torch','torch')
@furn('House','Dining_Table')
def _(b): b.put(0,0,1,SP,'stairs_t','w').put(1,0,1,SP,'slab_t').put(2,0,1,SP,'stairs_t','e'); [b.put(x,0,0,OK,'stairs','n').put(x,0,2,OK,'stairs','s') for x in (0,2)]; b.put(1,1,1,'terracotta','pot','dandelion')
@furn('House','Kitchen','wall')
def _(b): b.put(0,0,0,'lit_furnace').put(1,0,0,'crafting_table').put(2,0,0,'smooth_stone').put(2,1,0,'terracotta','pot','fern').put(0,1,0,'iron_block','trap','n').fill(0,2,0,2,2,0,OK).fill(0,3,0,2,3,0,DK,'slab').put(1,1,0,'torch','torch')
@furn('House','Bookshelves','wall')
def _(b): b.fill(0,0,0,2,2,0,'bookshelf').fill(0,3,0,2,3,0,DK,'slab').put(1,0,2,'cyan_wool','stairs','s')
@furn('House','Fireplace','wall')
def _(b): b.put(0,0,0,'bricks').put(2,0,0,'bricks').put(1,0,0,'lit_furnace').fill(0,1,0,2,1,0,'bricks').put(0,2,0,'bricks','stairs','e').put(2,2,0,'bricks','stairs','w').fill(1,2,0,1,5,0,'bricks').put(0,0,1,SB,'slab').put(1,0,1,SB,'slab').put(2,0,1,SB,'slab')
@furn('House','Sofa','wall')
def _(b): b.put(0,0,0,'cyan_wool','stairs','in_nw').put(1,0,0,'cyan_wool','stairs','n').put(2,0,0,'cyan_wool','stairs','in_ne').put(1,0,2,DK,'slab'); [b.put(x,0,1,'white_wool','carpet') for x in range(3)]; b.put(0,0,2,'white_wool','carpet').put(2,0,2,'white_wool','carpet')
@furn('House','Desk','wall')
def _(b): b.put(0,0,0,'crafting_table').put(1,0,0,OK,'slab_t').put(2,0,0,OK,'stairs_t','e').put(0,1,0,'bookshelf').put(2,1,0,'torch','torch').put(1,0,1,SP,'stairs','s')
@furn('House','Wardrobe','wall')
def _(b): b.fill(0,0,0,1,1,0,SP); [b.put(x,0,1,'oak_door_bottom','door','n').put(x,1,1,'oak_door_top','door','n') for x in (0,1)]; b.fill(0,2,0,1,2,0,DK,'slab').put(2,0,0,'terracotta').put(2,1,0,'oak_leaves')
@furn('House','Staircase')
def _(b):
    for x in (0,1,2):
        for y in range(3):
            b.put(x,y,2-y,OK,'stairs','n'); [b.put(x,j,2-y,SP) for j in range(y)]
    None
@furn('House','Indoor_Tree')
def _(b): b.put(1,0,1,'grass_block'); [b.put(x,0,z,SP,'trap',{'w':'w','e':'e','n':'n','s':'s'}[f]) for x,z,f in AR if len(f)==1]; b.fill(1,1,1,1,2,1,'oak_log'); [b.put(x,3,z,'oak_leaves') for x,z,f in AR]; b.put(1,3,1,'oak_leaves').put(1,4,1,'oak_leaves')
# Crypt
@furn('Crypt','Pillar')
def _(b): pillar(b,'obsidian','nether_bricks',4)
@furn('Crypt','Coffin','wall')
def _(b): b.fill(1,0,0,1,0,2,DK,'slab').fill(1,0,0,1,0,0,DK,'slab',keep=True).put(0,0,0,'nether_bricks').put(2,0,0,'nether_bricks').put(0,1,0,'torch','torch').put(2,1,0,'torch','torch')
@furn('Crypt','Open_Coffin')
def _(b): 
    b.fill(1,0,0,1,0,2,'red_wool','slab') 
    for z in range(3): b.put(0,0,z,DK,'trap','e').put(2,0,z,DK,'trap','w')
@furn('Crypt','Dark_Throne','wall')
def _(b): b.put(1,0,0,'obsidian','stairs','n').put(0,0,0,'nether_bricks').put(2,0,0,'nether_bricks').put(0,1,0,'nether_bricks','wall').put(2,1,0,'nether_bricks','wall').put(1,1,0,'obsidian').put(0,2,0,'magma').put(2,2,0,'magma').put(1,2,0,'obsidian').put(1,3,0,'redstone_block').put(1,4,0,'obsidian','slab').put(1,0,1,'red_wool','carpet').put(1,0,2,'red_wool','carpet')
@furn('Crypt','Lava_Brazier')
def _(b): b.put(1,0,1,'nether_bricks'); ring(b,0,'nether_bricks'); b.put(1,1,1,'nether_bricks','wall').put(1,2,1,'netherrack').put(1,3,1,'fire'); [b.put(x,2,z,'nether_bricks','stairs_t',f) for x,z,f in AR if len(f)==1]
@furn('Crypt','Grave_Stones','wall')
def _(b): [b.put(x,0,0,'cracked_stone_bricks' if x else SB).put(x,1,0,SB,'slab').put(x,0,1,'coarse_dirt','slab') for x in (0,2)]; b.put(0,0,2,'wither_rose').put(2,0,2,'dead_bush')
@furn('Crypt','Dark_Arch','wall')
def _(b): b.fill(0,0,0,2,0,0,'obsidian'); [b.fill(x,1,0,x,3,0,'obsidian') for x in (0,2)]; b.fill(0,4,0,2,4,0,'obsidian').fill(1,1,0,1,3,0,'purple_stained_glass').fill(0,0,1,2,0,1,'nether_bricks','stairs','n')
@furn('Crypt','Dark_Library','wall')
def _(b): b.fill(0,0,0,2,3,0,'bookshelf').put(0,4,0,DK,'stairs','e').put(1,4,0,DK).put(2,4,0,DK,'stairs','w').put(0,0,1,DK,'fence').put(0,1,1,'jack_o_lantern')
@furn('Crypt','Ritual_Circle')
def _(b): [b.put(x,0,z,'redstone_block' if len(f)==1 else 'obsidian','slab') for x,z,f in AR]; b.put(1,0,1,'magma').put(1,1,1,'fire')
# Sunken
@furn('Sunken','Pillar')
def _(b): pillar(b,'prismarine_bricks','dark_prismarine',4)
@furn('Sunken','Lantern_Pillar')
def _(b): b.put(1,0,1,'dark_prismarine'); ring(b,0,'dark_prismarine'); b.put(1,1,1,'prismarine_bricks').put(1,2,1,'sea_lantern').put(1,3,1,'prismarine_bricks').put(1,4,1,'sea_lantern').put(1,5,1,'dark_prismarine','slab')
@furn('Sunken','Coral_Garden')
def _(b): b.put(1,0,1,'brain_coral_block').put(0,0,1,'tube_coral_block').put(1,0,0,'bubble_coral_block').put(2,0,1,'horn_coral_block').put(1,1,1,'bubble_coral').put(0,1,1,'tube_coral').put(1,1,0,'brain_coral').put(2,1,1,'horn_coral').put(0,0,0,'brain_coral').put(2,0,2,'tube_coral').put(0,0,2,'horn_coral').put(2,0,0,'bubble_coral').put(1,0,2,'sponge')
@furn('Sunken','Fountain')
def _(b): ring(b,0,'prismarine_bricks'); b.put(1,0,1,'prismarine_bricks').put(1,1,1,'prismarine_bricks','wall').put(1,2,1,'sea_lantern'); [b.put(x,2,z,'prismarine','stairs_t',f) for x,z,f in AR if len(f)==1]; b.put(1,3,1,'water','fluid')
@furn('Sunken','Pearl_Altar','wall')
def _(b): b.fill(0,0,0,2,0,0,'dark_prismarine').fill(0,0,1,2,0,1,'prismarine_bricks','stairs','n').put(0,1,0,'prismarine_bricks').put(2,1,0,'prismarine_bricks').put(1,1,0,'sea_lantern').put(0,2,0,'prismarine_bricks','stairs_t','w').put(2,2,0,'prismarine_bricks','stairs_t','e').fill(0,3,0,2,3,0,'dark_prismarine','slab')
@furn('Sunken','Sea_King','wall')
def _(b):
    p='prismarine_bricks';d='dark_prismarine'; b.fill(0,0,0,2,0,0,d).put(1,0,1,d,'stairs','n').put(1,1,0,d).put(1,2,0,p).put(0,2,0,p,'stairs_t','e').put(2,2,0,p,'stairs_t','w').put(1,3,0,p).put(1,4,0,'gold_block','slab').put(0,0,1,d,'slab').put(2,0,1,d,'slab').put(2,1,0,'gold_block','wall').put(0,1,0,d,'wall')
@furn('Sunken','Sunken_Treasure','wall')
def _(b): b.put(1,0,0,'chest').put(0,0,0,'sand').put(2,0,0,'sand').put(2,1,0,'gold_block','slab').put(0,1,0,'tube_coral').put(2,0,1,'gold_block','slab').put(0,0,1,'brain_coral')
@furn('Sunken','Reed_Planter')
def _(b): b.put(1,0,1,'sand'); [b.put(x,0,z,'dark_prismarine','trap',f) for x,z,f in AR if len(f)==1]; b.fill(1,1,1,1,3,1,'reeds')
@furn('Sunken','Broken_Column')
def _(b): ring(b,0,'dark_prismarine'); b.put(1,0,1,'dark_prismarine').put(1,1,1,'prismarine_bricks').put(1,2,1,'prismarine_bricks','stairs','w')
# Palace
@furn('Palace','Column')
def _(b): pillar(b,'quartz_pillar','chiseled_quartz_block',5)
@furn('Palace','Throne','wall')
def _(b): b.fill(0,0,0,2,0,0,'chiseled_quartz_block').fill(0,0,1,2,0,1,'chiseled_quartz_block','stairs','n').put(1,1,0,'red_wool','stairs','n').put(0,1,0,'gold_block').put(2,1,0,'gold_block').put(0,2,0,'gold_block','wall').put(2,2,0,'gold_block','wall').put(1,2,0,'red_wool').put(1,3,0,'red_wool').put(0,3,0,'glowstone').put(2,3,0,'glowstone').put(1,4,0,'gold_block','slab').put(1,0,2,'red_wool','carpet')
@furn('Palace','Banquet_Table')
def _(b): b.put(0,0,1,BI,'stairs_t','w').put(1,0,1,BI,'slab_t').put(2,0,1,BI,'stairs_t','e'); [b.put(x,0,0,'purple_wool','stairs','n').put(x,0,2,'purple_wool','stairs','s') for x in range(3)]; b.put(0,1,1,'torch','torch').put(2,1,1,'torch','torch').put(1,1,1,'gold_block','plate')
@furn('Palace','Canopy_Bed','wall')
def _(b):
    for x in (0,2):
        for z in (0,2): b.fill(x,0,z,x,2,z,BI,'fence','x')
    b.put(1,0,0,'white_wool','slab').fill(1,0,1,1,0,2,'purple_wool','slab'); b.fill(0,3,0,2,3,2,'purple_wool','slab')
@furn('Palace','Grand_Piano')
def _(b): K='black_concrete'; b.fill(0,0,0,2,0,0,K,'slab_t').put(0,0,1,WC,'slab_t').put(1,0,1,WC,'slab_t').put(2,0,1,WC,'slab_t').fill(0,1,0,2,1,0,K).put(1,0,2,'red_wool','slab')
@furn('Palace','King_Statue','wall')
def _(b):
    q='chiseled_quartz_block';w=WC; b.fill(0,0,0,2,0,0,q).fill(0,0,1,2,0,1,q,'stairs','n').put(1,1,0,w).put(0,1,0,w,'stairs','e').put(2,1,0,w,'stairs','w').put(1,2,0,w).put(1,3,0,w).put(0,3,0,w,'stairs_t','e').put(2,3,0,w,'stairs_t','w').put(1,4,0,w).put(1,5,0,'gold_block','slab').put(1,1,1,'gold_block','wall')
@furn('Palace','Tall_Library','wall')
def _(b): b.fill(0,0,0,2,4,0,'bookshelf').fill(0,5,0,2,5,0,BI,'slab'); [b.put(2,y,1,'ladder','ladder','n') for y in range(5)]
@furn('Palace','Gold_Fountain')
def _(b): ring(b,0,'chiseled_quartz_block'); b.put(1,0,1,'chiseled_quartz_block').put(1,1,1,'gold_block').put(1,2,1,'chiseled_quartz_block','wall'); [b.put(x,3,z,'chiseled_quartz_block','stairs_t',f) for x,z,f in AR if len(f)==1]; b.put(1,3,1,'gold_block').put(1,4,1,'water','fluid')
@furn('Palace','Crown_Display','wall')
def _(b): b.put(1,0,0,'chiseled_quartz_block').put(1,1,0,'red_wool','slab').put(0,0,0,'quartz_pillar').put(2,0,0,'quartz_pillar').put(0,1,0,'quartz_pillar').put(2,1,0,'quartz_pillar').put(0,2,0,'glowstone').put(2,2,0,'glowstone')
# Factory
GY='gray_concrete';LG='light_gray_concrete';BK='black_concrete';OR='orange_concrete'
@furn('Factory','Machine','wall')
def _(b): b.fill(0,0,0,2,1,0,GY).fill(0,0,1,1,0,1,LG).put(2,0,1,OR).put(2,1,1,'redstone_lamp').put(0,2,0,OR,'slab').put(1,2,0,BK,'wall').put(1,3,0,BK,'wall').put(2,2,0,OR,'slab')
@furn('Factory','Conveyor')
def _(b): [b.put(x,0,1,BK,'slab') for x in range(3)]; [b.put(x,0,z,'iron_block','slab') for x in (0,2) for z in (0,2)]; b.put(1,0,0,GY,'slab').put(1,0,2,GY,'slab')
@furn('Factory','Pipes','wall')
def _(b): [b.fill(x,0,0,x,4-(x==1),0,m,'wall','x') for x,m in ((0,OR),(1,LG),(2,OR))]; b.put(0,0,1,GY,'slab').put(1,0,1,GY,'slab').put(2,0,1,GY,'slab')
@furn('Factory','Control_Desk','wall')
def _(b): b.fill(0,0,0,2,0,0,GY).put(0,1,0,'light_blue_stained_glass').put(1,1,0,'redstone_lamp').put(2,1,0,'light_blue_stained_glass').fill(0,0,1,2,0,1,LG,'stairs','n').put(1,0,2,OR,'stairs','s')
@furn('Factory','Tank')
def _(b): [b.put(x,0,z,'iron_block','slab') for x,z,f in AR]; b.put(1,0,1,'iron_block').fill(1,1,1,1,3,1,'lime_stained_glass').put(1,4,1,'iron_block'); [b.put(x,4,z,'iron_block','slab') for x,z,f in AR if len(f)==1]
@furn('Factory','Crates','wall')
def _(b): b.put(0,0,0,'spruce_planks').put(1,0,0,'oak_planks').put(0,1,0,'oak_planks').put(2,0,0,OR).put(2,0,1,'spruce_planks','slab').put(2,1,0,'spruce_planks')
@furn('Factory','Smoke_Stack')
def _(b): b.put(1,0,1,'bricks'); ring(b,0,'bricks'); b.fill(1,1,1,1,4,1,'bricks').put(1,5,1,BK,'wall')
# Frost
@furn('Frost','Ice_Pillar')
def _(b): pillar(b,'ice','snow',4)
@furn('Frost','Frozen_Fountain')
def _(b): ring(b,0,'light_blue_concrete'); b.put(1,0,1,'light_blue_concrete').fill(1,1,1,1,2,1,'ice').put(1,3,1,'snow','slab'); [b.put(x,1,z,'ice','stairs_t',f) for x,z,f in AR if len(f)==1]
@furn('Frost','Snowman')
def _(b): b.put(1,0,1,'snow').put(1,1,1,'snow').put(1,2,1,'pumpkin').rm(1,2,1).put(1,2,1,'jack_o_lantern').put(0,1,1,'spruce_planks','fence').put(2,1,1,'spruce_planks','fence').put(1,3,1,'black_wool','slab')
@furn('Frost','Snowy_Spruce')
def _(b): b.fill(1,0,1,1,1,1,'spruce_log'); [b.put(x,1,z,'spruce_leaves') for x,z,f in AR]; [b.put(x,2,z,'spruce_leaves') for x,z,f in AR if len(f)==1]; b.put(1,2,1,'spruce_leaves').put(1,3,1,'spruce_leaves').put(1,4,1,'snow','slab')
@furn('Frost','Ice_Throne','wall')
def _(b): b.put(1,0,0,'ice','stairs','n').put(0,0,0,'light_blue_concrete').put(2,0,0,'light_blue_concrete').put(0,1,0,'ice','wall').put(2,1,0,'ice','wall').fill(1,1,0,1,3,0,'light_blue_concrete').put(1,4,0,'ice','slab').put(0,2,0,'sea_lantern').put(2,2,0,'sea_lantern').put(1,0,1,'blue_wool','carpet')
@furn('Frost','Crystals','wall')
def _(b): b.fill(0,0,0,0,2,0,'diamond_block').put(1,0,0,'diamond_block').put(1,1,0,'ice','slab').fill(2,0,0,2,1,0,'ice').put(1,0,1,'ice','slab').put(0,3,0,'ice','slab').put(2,0,1,'diamond_block','slab')
@furn('Frost','Camp_Stove','wall')
def _(b): b.put(0,0,0,'spruce_planks').put(1,0,0,'lit_furnace').put(2,0,0,'spruce_planks').fill(1,1,0,1,3,0,'cobblestone','wall').put(0,1,0,'white_wool','slab').put(0,0,2,'spruce_log').put(2,0,2,'spruce_log')
# Jungle
@furn('Jungle','Totem')
def _(b): b.put(1,0,1,'mossy_cobblestone'); ring(b,0,'cobblestone'); b.put(1,1,1,'jungle_log').put(1,2,1,'jack_o_lantern').put(1,3,1,'jungle_log').put(1,4,1,'jack_o_lantern').put(0,4,1,'red_wool','slab').put(2,4,1,'red_wool','slab').put(1,5,1,'gold_block','slab')
@furn('Jungle','Overgrown_Pillar')
def _(b): pillar(b,'mossy_stone_bricks','mossy_cobblestone',4); b.put(1,5,1,'jungle_leaves')
@furn('Jungle','Stone_Altar','wall')
def _(b): b.fill(0,0,0,2,0,0,'mossy_stone_bricks').fill(0,0,1,2,0,1,'cobblestone','stairs','n').put(1,1,0,'gold_block').put(0,1,0,'torch','torch').put(2,1,0,'torch','torch')
@furn('Jungle','Palm')
def _(b): b.fill(1,0,1,1,3,1,'jungle_log').put(1,4,1,'jungle_leaves'); [b.put(x,4,z,'jungle_leaves') for x,z,f in AR if len(f)==1]; [b.put(x,3,z,'jungle_leaves') for x,z,f in AR if len(f)==1]; b.put(0,0,0,'fern').put(2,0,2,'fern')
@furn('Jungle','Explorer_Camp','wall')
def _(b): b.put(0,0,0,'chest').put(1,0,0,'jungle_planks').put(1,1,0,'torch','torch').put(2,0,0,'white_wool','slab').put(2,0,1,'green_wool','slab').put(2,0,2,'green_wool','slab').put(0,0,2,'fern')
@furn('Jungle','Stone_Head','wall')
def _(b): b.fill(0,0,0,2,0,0,'mossy_cobblestone').put(0,1,0,'cobblestone').put(2,1,0,'cobblestone').put(1,1,0,'black_concrete').put(0,2,0,'glowstone').put(1,2,0,'mossy_cobblestone').put(2,2,0,'glowstone').fill(0,3,0,2,3,0,'cobblestone').fill(0,4,0,2,4,0,'mossy_cobblestone','slab').fill(0,0,1,2,0,1,'cobblestone','stairs','n')
@furn('Jungle','Fern_Bed','wall')
def _(b): [b.put(x,0,0,'jungle_leaves') for x in range(3)]; b.put(0,1,0,'fern').put(2,1,0,'blue_orchid').put(0,0,1,'fern').put(1,0,1,'tall_grass').put(2,0,1,'fern').put(1,1,0,'red_mushroom')
# Space
@furn('Space','Console','wall')
def _(b): b.fill(0,0,0,2,0,0,WC).put(0,1,0,'cyan_stained_glass').put(1,1,0,'sea_lantern').put(2,1,0,'cyan_stained_glass').fill(0,0,1,2,0,1,LG,'stairs','n').put(1,0,2,'blue_concrete','stairs','s').fill(0,2,0,2,2,0,'blue_concrete','slab')
@furn('Space','Reactor')
def _(b): b.put(1,0,1,'iron_block'); ring(b,0,LG); b.fill(1,1,1,1,3,1,'plasma').put(1,4,1,'iron_block'); [b.put(x,4,z,LG,'stairs_t',f) for x,z,f in AR if len(f)==1]; b.put(1,5,1,'sea_lantern','slab')
@furn('Space','Sleep_Pod','wall')
def _(b): b.fill(0,0,0,1,0,0,WC).put(0,0,1,'light_blue_concrete','slab').put(1,0,1,'light_blue_concrete','slab').put(0,0,2,'light_blue_concrete','slab').put(1,0,2,'light_blue_concrete','slab').fill(0,1,0,1,1,0,'cyan_stained_glass').fill(0,2,0,1,2,0,WC,'slab').put(2,0,0,LG).put(2,1,0,'sea_lantern')
@furn('Space','Satellite_Dish')
def _(b): b.put(1,0,1,LG).put(1,1,1,LG,'wall'); ring(b,2,WC,'stairs_t'); b.put(1,2,1,WC).put(1,3,1,LG,'wall').put(1,4,1,'danger','slab')
@furn('Space','Plant_Lab','wall')
def _(b): b.fill(0,0,0,2,0,0,WC); [b.put(x,1,0,'terracotta','pot',f) for x,f in ((0,'fern'),(1,'blue_orchid'),(2,'allium'))]; b.fill(0,3,0,2,3,0,WC,'slab').fill(0,2,0,0,2,0,WC,'wall').fill(2,2,0,2,2,0,WC,'wall')
@furn('Space','Airlock','wall')
def _(b): [b.fill(x,0,0,x,3,0,WC) for x in (0,2)]; b.fill(0,4,0,2,4,0,'blue_concrete').fill(1,0,0,1,2,0,'iron_block').put(1,3,0,'sea_lantern').fill(0,0,1,2,0,1,'yellow_concrete','carpet')
@furn('Space','Cargo')
def _(b): b.put(0,0,0,'cyan_concrete').put(1,0,0,'cyan_concrete').put(0,1,0,'orange_concrete').put(2,0,2,WC).put(1,0,1,LG,'slab').put(0,0,2,'orange_concrete','slab')
# Candy
@furn('Candy','Lollipop')
def _(b): b.fill(1,0,1,1,2,1,WC,'fence','x').fill(0,3,1,2,5,1,'pink_concrete') ; b.rm(1,4,1).put(1,4,1,WC)
@furn('Candy','Cupcake')
def _(b): [b.put(x,0,z,'brown_concrete') for x in range(3) for z in range(3)]; ring(b,1,'pink_concrete'); b.put(1,1,1,'pink_concrete').put(1,2,1,'pink_concrete').put(1,3,1,'red_concrete','slab')
@furn('Candy','Candy_Cane','wall')
def _(b): [b.put(0,y,0,'red_concrete' if y%2 else WC) for y in range(4)]; b.put(1,4,0,'red_concrete').put(0,4,0,WC).put(2,4,0,WC).put(2,3,0,'red_concrete','slab_t')
@furn('Candy','Cake_Table','wall')
def _(b): b.fill(0,0,0,2,0,0,'light_blue_concrete').put(1,1,0,'brown_concrete').put(1,2,0,'pink_concrete','slab').put(0,1,0,'yellow_concrete','slab').put(2,1,0,'lime_concrete','slab')
@furn('Candy','Gumball_Machine','wall')
def _(b): b.put(1,0,0,'red_concrete').put(1,1,0,'red_concrete').put(1,2,0,'light_blue_stained_glass').put(1,3,0,'light_blue_stained_glass').put(1,4,0,'red_concrete','slab').put(0,0,0,'lime_concrete','slab').put(2,0,0,'yellow_concrete','slab')
@furn('Candy','Marshmallow_Sofa','wall')
def _(b): b.put(0,0,0,'pink_wool','stairs','in_nw').put(1,0,0,'pink_wool','stairs','n').put(2,0,0,'pink_wool','stairs','in_ne'); [b.put(x,0,2,'white_wool','carpet') for x in range(3)]
@furn('Candy','Jelly')
def _(b): [b.put(x,0,z,'lime_concrete' if (x+z)%2 else 'slime_block') for x in range(3) for z in range(3)]; ring(b,1,'slime_block'); b.put(1,1,1,'slime_block')
# Volcano
@furn('Volcano','Basalt_Columns')
def _(b): [b.fill(x,0,z,x,hh,z,'obsidian' if (x+z)%2 else 'coal_block') for x,z,hh in ((1,1,4),(0,1,2),(1,0,3),(2,1,1),(1,2,0),(0,0,1))]
@furn('Volcano','Lava_Spring')
def _(b): ring(b,0,'obsidian'); b.put(1,0,1,'obsidian').put(1,1,1,'magma').put(1,2,1,'lava','fluid')
@furn('Volcano','Obsidian_Throne','wall')
def _(b): b.put(1,0,0,'nether_bricks','stairs','n').put(0,0,0,'obsidian').put(2,0,0,'obsidian').fill(0,1,0,0,2,0,'obsidian').fill(2,1,0,2,2,0,'obsidian').fill(1,1,0,1,3,0,'nether_bricks').put(0,3,0,'magma').put(2,3,0,'magma').put(1,4,0,'gold_block','slab')
@furn('Volcano','Forge','wall')
def _(b): b.put(0,0,0,'lit_furnace').put(1,0,0,'lit_furnace').fill(0,1,0,1,1,0,'nether_bricks').fill(0,2,0,0,4,0,'nether_bricks').put(1,2,0,'nether_bricks','stairs','w').put(2,0,0,'obsidian').put(2,1,0,'iron_block','slab').put(1,0,2,'iron_block')
@furn('Volcano','Ember_Tree')
def _(b): b.fill(1,0,1,1,3,1,'dark_oak_log').put(0,2,1,'dark_oak_log',axis='x').put(2,3,1,'dark_oak_log',axis='x').put(0,3,1,'magma').put(2,4,1,'magma').put(1,4,1,'dark_oak_planks','fence')
@furn('Volcano','Magma_Altar','wall')
def _(b): b.fill(0,0,0,2,0,0,'obsidian').put(1,1,0,'netherrack').put(1,2,0,'fire').put(0,1,0,'nether_bricks','wall').put(2,1,0,'nether_bricks','wall').fill(0,0,1,2,0,1,'nether_bricks','stairs','n')
@furn('Volcano','Cooled_Rubble','wall')
def _(b): b.put(0,0,0,'coal_block').put(1,0,0,'obsidian').put(0,1,0,'coal_block','slab').put(2,0,0,'coal_block','slab').put(1,0,1,'cobblestone','slab').put(1,1,0,'cobblestone','slab')
# ================================================ eight more themes
def speck(a,b,k): return lambda x,z: b if h(x,k,z)>7 else a
def check(a,b): return lambda x,z: a if (x+z)%2 else b
def look(t,w,stair,light,post,plain,tiled,worn,pool,rim,feat,names,door=None):
    """w: the wall's three rows"""
    n,c=feat; TH[t]=dict(wall=lambda i,y:w[y-1],stair=stair,light=light,post=post,floor=dict(Plain=plain,Tiled=tiled,Worn=worn),pool=pool,rim=rim,feature=(n,{(i+1,2):(m,'cube') for i,m in enumerate(c)}),door=door); FLOORNAME[t]=names
look('Western',('stripped_spruce_log','jungle_planks','brown_terracotta'),DK,'glowstone','dark_oak_log',lambda x,z:SP,check('jungle_planks',SP),speck('coarse_dirt','gravel',3),'water','terracotta',('Posters',('yellow_terracotta','white_terracotta','yellow_terracotta')),('Boards','Checker','Dirt'),'oak')
look('Farm',(CO,'red_concrete',WC),'birch_planks','glowstone','stripped_birch_log',lambda x,z:'coarse_dirt' if h(x,5,z)<8 else 'straw_block',check(OK,SP),speck('straw_block','coarse_dirt',2),'water','cobblestone',('Hay_Loft',('straw_block','straw_block','straw_block')),('Barn','Checker','Straw'),'oak')
look('Sakura',(DK,WC,'red_concrete'),DK,'glowstone','red_concrete',lambda x,z:BI,lambda x,z:'lime_terracotta' if 0<x<4 and 0<z<4 else BI,speck('gravel','pink_concrete_powder',3),'water','smooth_stone',('Shoji',('white_stained_glass','white_stained_glass','white_stained_glass')),('Birch','Tatami','Petal'))
look('Pirate',(DK,SP,BI),SP,'glowstone','spruce_log',lambda x,z:'stripped_oak_log',check('stripped_oak_log',DK),speck('sand','gravel',3),'water',DK,('Portholes',('gold_block','light_blue_stained_glass','gold_block')),('Deck','Checker','Sandy'))
look('Mushroom',('coarse_dirt','white_terracotta','red_mushroom_block'),'white_terracotta','glowstone','white_terracotta',lambda x,z:'green_terracotta',check('brown_mushroom_block','green_terracotta'),speck('coarse_dirt','lime_terracotta',3),'water','coarse_dirt',('Spores',('brown_mushroom_block','glowstone','brown_mushroom_block')),('Moss','Cap_Checker','Forest'))
look('Crystal',('obsidian','purple_terracotta','diamond_block'),'purpur_block','sea_lantern','purpur_pillar',lambda x,z:'purpur_block',check('purpur_block','obsidian'),speck('purple_terracotta','purpur_block',3),'plasma','obsidian',('Geode',('magenta_stained_glass','diamond_block','magenta_stained_glass')),('Purpur','Checker','Violet'))
look('Haunted',('gray_concrete','purple_terracotta','orange_terracotta'),DK,'glowstone','dark_oak_log',lambda x,z:DK,check('purple_terracotta','gray_concrete'),speck(DK,'soul_sand',3),'lava','gray_concrete',('Pumpkins',('jack_o_lantern','pumpkin','jack_o_lantern')),('Floorboard','Checker','Rotten'),'oak')
look('Cloud',('snow','light_blue_concrete','gold_block'),'chiseled_quartz_block','sea_lantern','quartz_pillar',lambda x,z:'snow',check('light_blue_concrete',WC),speck('snow','light_blue_wool',3),'water','gold_block',('Sky_Glass',('light_blue_stained_glass',)*3),('Cloud','Checker','Wisp'))
Q='chiseled_quartz_block'
# Western
@furn('Western','Bar_Counter','wall')
def _(b): b.fill(0,0,0,2,2,0,DK).rm(0,1,0).rm(2,1,0).put(0,1,0,'lime_stained_glass').put(2,1,0,'orange_stained_glass').fill(0,3,0,2,3,0,SP,'slab').fill(0,0,2,2,0,2,'jungle_planks').put(0,1,2,'yellow_concrete','plate').put(2,1,2,'torch','torch')
@furn('Western','Poker_Table')
def _(b): ring(b,0,DK,'stairs_t'); b.rm(0,0,0).rm(2,0,0).rm(0,0,2).rm(2,0,2); [b.put(x,0,z,DK,'slab_t') for x in (0,2) for z in (0,2)]; b.put(1,0,1,DK); [b.put(x,1,z,'green_wool','carpet') for x in range(3) for z in range(3) if (x,z)!=(1,1)]; b.put(1,1,1,'gold_block','slab')
@furn('Western','Barrels','wall')
def _(b): b.put(0,0,0,'stripped_spruce_log').put(1,0,0,'stripped_spruce_log').put(0,1,0,'stripped_spruce_log',axis='z').put(2,0,0,'stripped_spruce_log',axis='x').put(0,0,1,'stripped_spruce_log',axis='x').put(1,1,0,SP,'slab')
@furn('Western','Jail_Cell','wall')
def _(b): b.fill(0,0,0,2,3,0,'bricks').fill(0,0,1,0,2,2,'iron_block','fence').fill(2,0,1,2,2,2,'iron_block','fence').fill(1,1,2,1,2,2,'iron_block','fence').put(1,0,1,'red_wool','slab').put(1,0,2,'iron_block','fence'); [b.put(x,3,z,'bricks','slab') for x in range(3) for z in (1,2)]
@furn('Western','Cactus_Pot')
def _(b): ring(b,0,'terracotta','slab'); b.put(1,0,1,'terracotta').fill(1,1,1,1,3,1,'cactus','cactus')
@furn('Western','Upright_Piano','wall')
def _(b): b.fill(0,0,0,2,1,0,'jungle_planks').fill(0,2,0,2,2,0,DK,'slab').put(0,0,1,WC,'slab_t').put(1,0,1,WC,'slab_t').put(2,0,1,WC,'slab_t').put(1,0,2,'red_wool','slab')
@furn('Western','Gold_Cart')
def _(b): [b.put(x,0,z,'iron_block','slab') for x in (0,2) for z in range(3)]; b.put(1,0,0,DK,'slab').put(1,0,2,DK,'slab').put(1,0,1,DK); [b.put(x,1,z,'gray_concrete') for x in (0,2) for z in range(3)]; b.put(1,1,0,'gray_concrete').put(1,1,2,'gray_concrete').put(1,1,1,'gold_block').put(1,2,1,'gold_block','slab')
# Farm
@furn('Farm','Hay_Stack','wall')
def _(b): b.put(0,0,0,'straw_block',axis='x').put(1,0,0,'straw_block').put(2,0,0,'straw_block',axis='z').put(0,1,0,'straw_block').put(1,1,0,'straw_block',axis='x').put(0,0,1,'straw_block',axis='z').put(2,0,1,'straw_block','slab')
@furn('Farm','Feed_Trough')
def _(b): [b.put(x,0,z,SP,'slab') for x in range(3) for z in (0,2)]; b.put(0,0,1,SP).put(2,0,1,SP).put(1,0,1,'straw_block','slab')
@furn('Farm','Stall','wall')
def _(b): b.fill(0,0,0,0,1,2,OK,'fence','x').fill(2,0,0,2,1,2,OK,'fence','x').put(1,0,2,OK,'gate').put(1,0,0,'straw_block').put(1,0,1,'straw_block','slab').fill(0,2,0,2,2,0,OK,'slab')
@furn('Farm','Pumpkin_Display')
def _(b): b.put(1,0,1,'straw_block').put(1,1,1,'jack_o_lantern').put(0,0,1,'pumpkin').put(2,0,1,'pumpkin').put(1,0,2,'pumpkin').put(1,0,0,'straw_block','slab')
@furn('Farm','Tool_Rack','wall')
def _(b): b.fill(0,0,0,2,0,0,SP).fill(0,1,0,0,3,0,OK,'fence').put(1,1,0,'iron_block','fence').put(1,2,0,OK,'fence').fill(2,1,0,2,3,0,OK,'fence').put(1,3,0,'iron_block','slab').put(0,0,1,'chest')
@furn('Farm','Milk_Churns','wall')
def _(b): [b.put(x,0,0,'iron_block').put(x,1,0,WC,'slab') for x in range(3)]; b.put(0,0,1,'iron_block','slab').put(2,0,1,SP)
@furn('Farm','Crop_Bed')
def _(b): [b.put(x,0,z,'farmland' if z!=1 else SP,'cube' if z!=1 else 'slab') for x in range(3) for z in range(3)]; [b.put(x,1,z,'wheat7') for x in range(3) for z in (0,2)]
# Sakura
@furn('Sakura','Blossom_Tree')
def _(b): b.put(1,0,1,'grass_block'); ring(b,0,'smooth_stone','slab'); b.fill(1,1,1,1,3,1,'dark_oak_log'); [b.put(x,4,z,'blossom_leaves') for x,z,f in AR]; b.put(1,4,1,'blossom_leaves').put(1,5,1,'blossom_leaves'); [b.put(x,5,z,'blossom_leaves') for x,z,f in AR if len(f)==1]; b.put(0,3,1,'blossom_leaves')
@furn('Sakura','Stone_Lantern')
def _(b): b.put(1,0,1,'stone_bricks').put(1,1,1,'stone_bricks','wall').put(1,2,1,'glowstone'); ring(b,3,'stone_bricks'); b.put(1,3,1,'stone_bricks').put(1,4,1,'stone_bricks','slab'); [b.put(x,0,z,'stone_bricks','slab') for x,z,f in AR if len(f)==1]
@furn('Sakura','Tea_Table')
def _(b): b.put(1,0,1,DK,'slab_t').put(0,0,1,DK,'slab_t').put(2,0,1,DK,'slab_t').put(1,1,1,'terracotta','pot','pink_tulip').put(0,1,1,'white_concrete','plate'); [b.put(x,0,z,'red_wool','slab') for x in (0,2) for z in (0,2)]
@furn('Sakura','Folding_Screen','wall')
def _(b): [b.fill(x,0,z,x,2,z,m) for x,z,m in ((0,0,'white_stained_glass'),(1,0,'pink_concrete'),(2,0,'white_stained_glass'))]; b.fill(0,3,0,2,3,0,'red_concrete','slab').put(0,0,1,BI,'stairs_t','n').put(1,0,1,'terracotta','pot','allium')
@furn('Sakura','Shrine','wall')
def _(b): b.fill(0,0,0,2,0,0,'stone_bricks').fill(0,0,1,2,0,1,'stone_bricks','stairs','n').fill(0,1,0,0,2,0,'red_concrete').fill(2,1,0,2,2,0,'red_concrete').put(1,1,0,'gold_block').put(1,2,0,'glowstone').fill(0,3,0,2,3,0,DK).put(0,4,0,DK,'stairs','e').put(1,4,0,DK).put(2,4,0,DK,'stairs','w')
@furn('Sakura','Koi_Pond')
def _(b): [b.put(x,0,z,'smooth_stone','slab') for x,z,f in AR if len(f)==2]; [b.put(x,0,z,'smooth_stone') for x,z,f in AR if f in('n','s')]; b.put(0,0,1,'water','fluid').put(1,0,1,'water','fluid').put(2,0,1,'water','fluid').put(1,1,0,'lime_concrete','plate').put(1,1,2,'pink_tulip')
@furn('Sakura','Gong','wall')
def _(b): b.fill(0,0,0,0,3,0,'red_concrete').fill(2,0,0,2,3,0,'red_concrete').fill(0,4,0,2,4,0,DK,'slab').put(1,3,0,DK,'fence').put(1,2,0,'gold_block').put(1,1,0,'gold_block','slab_t')
# Pirate
@furn('Pirate','Cannon')
def _(b): b.put(1,0,1,SP).put(0,0,1,DK,'stairs','e').put(2,0,1,DK,'stairs','w').put(1,0,0,SP,'slab').put(1,1,0,'black_concrete').put(1,1,1,'black_concrete').put(1,1,2,'black_concrete')
@furn('Pirate','Treasure_Pile','wall')
def _(b): b.put(1,0,0,'chest').put(0,0,0,'gold_block').put(2,0,0,'gold_block','stairs','w').put(0,0,1,'gold_block','slab').put(1,0,1,'gold_block','slab').put(0,1,0,'emerald_block','slab').put(2,0,1,'redstone_block','slab')
@furn('Pirate','Ship_Wheel','wall')
def _(b): b.put(1,0,0,DK).put(1,1,0,'gold_block').put(0,1,0,SP,'trap','n').put(2,1,0,SP,'trap','n').put(1,2,0,SP,'trap','n').put(0,0,0,SP,'slab').put(2,0,0,SP,'slab').put(0,2,0,SP,'fence').put(2,2,0,SP,'fence')
@furn('Pirate','Rum_Barrels','wall')
def _(b): b.put(0,0,0,'stripped_oak_log',axis='z').put(1,0,0,'stripped_oak_log',axis='z').put(2,0,0,'stripped_oak_log',axis='z').put(0,1,0,'stripped_oak_log',axis='z').put(1,1,0,'stripped_oak_log',axis='z').put(2,0,1,'stripped_spruce_log').put(2,1,1,DK,'slab')
@furn('Pirate','Mast')
def _(b): b.fill(1,0,1,1,6,1,'spruce_log'); [b.put(x,0,z,DK,'slab') for x,z,f in AR if len(f)==1]; b.put(0,5,1,'white_wool').put(2,5,1,'white_wool').put(0,4,1,'red_wool').put(2,4,1,'red_wool').put(0,3,1,'white_wool').put(2,3,1,'white_wool').put(1,7,1,'black_wool')
@furn('Pirate','Captain_Desk','wall')
def _(b): b.put(0,0,0,DK,'stairs_t','w').put(1,0,0,DK,'slab_t').put(2,0,0,DK,'stairs_t','e').put(0,1,0,'torch','torch').put(1,1,0,'yellow_terracotta','plate').put(2,1,0,'gold_block','slab').put(1,0,1,'red_wool','stairs','s')
@furn('Pirate','Cargo_Net')
def _(b): b.put(0,0,0,SP).put(1,0,0,OK).put(0,0,1,OK).put(1,0,1,SP).put(0,1,0,OK).put(1,1,1,SP,'slab').put(2,0,2,'stripped_oak_log').put(2,0,0,OK,'slab').put(1,1,0,'spruce_log','cube',axis='x')
# Mushroom
def mush(b,x,z,n,cap,y=0): b.fill(x,y,z,x,y+n-1,z,'white_terracotta')
@furn('Mushroom','Red_Mushroom')
def _(b): mush(b,1,1,3,0); [b.put(x,2,z,'red_mushroom_block') for x,z,f in AR]; [b.put(x,3,z,'red_mushroom_block') for x in range(3) for z in range(3) if abs(x-1)+abs(z-1)<2]
@furn('Mushroom','Brown_Mushroom')
def _(b): mush(b,1,1,4,0); [b.put(x,4,z,'brown_mushroom_block') for x in range(3) for z in range(3)]
@furn('Mushroom','Toadstool_Seats')
def _(b): b.put(1,0,1,'white_terracotta').put(1,1,1,'brown_mushroom_block','slab'); [b.put(x,0,z,'red_mushroom_block','slab') for x in (0,2) for z in (0,2)]
@furn('Mushroom','Glow_Fungus','wall')
def _(b): b.put(0,0,0,'coarse_dirt').put(1,0,0,'white_terracotta').put(1,1,0,'white_terracotta').put(1,2,0,'glowstone').put(0,1,0,'glowstone','slab').put(2,0,0,'glowstone').put(0,0,1,'brown_mushroom').put(2,0,1,'red_mushroom')
@furn('Mushroom','Mossy_Log','wall')
def _(b): b.fill(0,0,0,2,0,0,'dark_oak_log',axis='x').put(0,1,0,'oak_leaves','slab').put(2,1,0,'red_mushroom').put(0,0,1,'fern').put(1,0,1,'brown_mushroom').put(1,1,0,'brown_mushroom')
@furn('Mushroom','Snug_Bed','wall')
def _(b): b.put(0,0,0,'white_terracotta').put(2,0,0,'white_terracotta').put(0,1,0,'red_mushroom_block').put(2,1,0,'red_mushroom_block').put(1,0,0,'white_wool','slab').put(1,0,1,'lime_wool','slab').put(1,0,2,'lime_wool','slab').put(1,1,0,'red_mushroom_block','slab_t')
@furn('Mushroom','Fairy_Ring')
def _(b): [b.put(x,0,z,'red_mushroom' if len(f)==2 else 'brown_mushroom') for x,z,f in AR]; b.put(1,0,1,'glowstone','slab')
# Crystal
@furn('Crystal','Amethyst_Cluster')
def _(b): b.fill(1,0,1,1,4,1,'purple_stained_glass').fill(0,0,1,0,2,1,'magenta_stained_glass').fill(1,0,2,1,1,2,'purple_stained_glass').fill(2,0,1,2,1,1,'diamond_block').put(1,0,0,'purple_stained_glass').put(0,0,0,'purpur_block','slab').put(2,0,2,'purpur_block','slab')
@furn('Crystal','Floating_Gem')
def _(b): ring(b,0,'purpur_block'); b.put(1,0,1,'purpur_block').put(1,1,1,'sea_lantern','slab').put(1,2,1,'purpur_block','wall').put(1,3,1,'diamond_block'); [b.put(x,3,z,'diamond_block','stairs_t',f) for x,z,f in AR if len(f)==1]; b.put(1,4,1,'diamond_block','slab')
@furn('Crystal','Geode_Wall','wall')
def _(b): b.fill(0,0,0,2,0,0,'obsidian').put(0,1,0,'obsidian').put(1,1,0,'magenta_stained_glass').put(2,1,0,'obsidian').put(0,2,0,'obsidian').put(1,2,0,'diamond_block').put(2,2,0,'obsidian').fill(0,3,0,2,3,0,'obsidian','slab').put(1,0,1,'magenta_stained_glass')
@furn('Crystal','Prism_Pillar')
def _(b): pillar(b,'purpur_pillar','purpur_block',4,light='sea_lantern')
@furn('Crystal','Gem_Throne','wall')
def _(b): b.put(1,0,0,'purple_wool','stairs','n').put(0,0,0,'purpur_block').put(2,0,0,'purpur_block').put(0,1,0,'diamond_block','slab').put(2,1,0,'diamond_block','slab').fill(1,1,0,1,3,0,'purple_stained_glass').put(1,4,0,'diamond_block','slab').put(1,0,1,'magenta_wool','carpet')
@furn('Crystal','Gem_Cart')
def _(b): [b.put(x,0,z,'obsidian','slab') for x in (0,2) for z in range(3)]; b.put(1,0,0,'obsidian','slab').put(1,0,2,'obsidian','slab').put(1,0,1,'obsidian'); [b.put(x,1,z,'purple_terracotta') for x in (0,2) for z in range(3)]; b.put(1,1,0,'purple_terracotta').put(1,1,2,'purple_terracotta').put(1,1,1,'emerald_block').put(1,2,1,'redstone_block','slab')
@furn('Crystal','Shard_Bed','wall')
def _(b): b.fill(0,0,0,0,2,0,'diamond_block').put(1,0,0,'purple_stained_glass').fill(2,0,0,2,1,0,'magenta_stained_glass').put(0,0,1,'diamond_block','slab').put(1,0,1,'bubble_coral').put(1,1,0,'diamond_block','slab')
# Haunted
@furn('Haunted','Coffin','wall')
def _(b): b.put(1,0,0,DK).put(1,0,1,DK).put(1,0,2,DK).put(1,1,0,'purple_wool','slab').put(1,1,1,DK,'slab').put(1,1,2,DK,'slab').put(0,0,0,'glowstone','slab').put(2,0,0,'glowstone','slab')
@furn('Haunted','Pumpkin_Stack')
def _(b): b.put(1,0,1,'pumpkin').put(1,1,1,'jack_o_lantern').put(1,2,1,'pumpkin').put(0,0,1,'jack_o_lantern').put(2,0,1,'pumpkin').put(1,0,2,'jack_o_lantern').put(1,0,0,'pumpkin').put(0,1,1,'orange_concrete','slab')
@furn('Haunted','Cauldron')
def _(b): ring(b,0,'black_concrete','stairs_t'); b.put(1,0,1,'black_concrete'); [b.put(x,1,z,'black_concrete') for x,z,f in AR if len(f)==1]; [b.put(x,1,z,'black_concrete','slab') for x,z,f in AR if len(f)==2]; b.put(1,1,1,'slime_block').put(1,2,1,'lime_concrete','slab')
@furn('Haunted','Dead_Tree')
def _(b): b.fill(1,0,1,1,4,1,'dark_oak_log').put(0,3,1,'dark_oak_log',axis='x').put(2,2,1,'dark_oak_log',axis='x').put(0,4,1,DK,'fence').put(2,3,1,DK,'fence').put(1,3,2,'dark_oak_log',axis='z').put(1,4,2,DK,'fence').put(1,5,1,DK,'fence')
@furn('Haunted','Crooked_Clock','wall')
def _(b): b.fill(1,0,0,1,2,0,DK).put(1,3,0,'yellow_concrete').put(1,4,0,DK,'slab').put(0,0,0,DK,'slab').put(2,0,0,DK,'slab').put(0,3,0,'purple_terracotta').put(2,3,0,'purple_terracotta')
@furn('Haunted','Organ','wall')
def _(b): [b.fill(x,0,0,x,y,0,'gray_concrete','wall','x') for x,y in ((0,3),(1,5),(2,4))]; b.put(0,0,1,DK,'slab_t').put(1,0,1,WC,'slab_t').put(2,0,1,DK,'slab_t').put(1,0,2,'purple_wool','slab')
@furn('Haunted','Tombs','wall')
def _(b): [b.put(x,0,0,'stone_bricks').put(x,1,0,'stone_bricks','slab') for x in (0,2)]; [b.put(x,0,z,'soul_sand','slab') for x in (0,2) for z in (1,2)]; b.put(1,0,0,'wither_rose').put(1,0,2,'dead_bush')
# Cloud
@furn('Cloud','Gold_Column')
def _(b): pillar(b,'quartz_pillar','gold_block',4)
@furn('Cloud','Cloud_Sofa','wall')
def _(b): [b.put(x,0,0,'snow').put(x,1,0,'snow','slab') for x in range(3)]; [b.put(x,0,1,'snow','slab') for x in range(3)]; b.put(0,0,2,'light_blue_wool','carpet').put(1,0,2,'light_blue_wool','carpet')
@furn('Cloud','Harp','wall')
def _(b): b.put(0,0,0,'gold_block').put(1,0,0,'gold_block').put(2,0,0,'gold_block').fill(0,1,0,0,4,0,'gold_block').put(1,4,0,'gold_block').put(2,3,0,'gold_block').fill(1,1,0,1,3,0,WC,'fence','x').fill(2,1,0,2,2,0,WC,'fence','x')
@furn('Cloud','Star_Lamp')
def _(b): b.put(1,0,1,Q).put(1,1,1,'gold_block','fence').put(1,2,1,'gold_block','fence').put(1,3,1,'glowstone'); [b.put(x,3,z,'yellow_concrete','slab') for x,z,f in AR if len(f)==1]; b.put(1,4,1,'yellow_concrete','slab')
@furn('Cloud','Sky_Fountain')
def _(b): ring(b,0,Q); b.put(1,0,1,Q).put(1,1,1,'light_blue_concrete').put(1,2,1,'water','fluid'); [b.put(x,1,z,'gold_block','slab') for x,z,f in AR if len(f)==2]
@furn('Cloud','Sun_Throne','wall')
def _(b): b.put(1,0,0,'light_blue_wool','stairs','n').put(0,0,0,Q).put(2,0,0,Q).put(0,1,0,'gold_block','slab').put(2,1,0,'gold_block','slab').fill(1,1,0,1,2,0,Q).put(1,3,0,'gold_block').put(0,3,0,'gold_block').put(2,3,0,'gold_block').put(1,4,0,'gold_block').put(0,2,0,'quartz_pillar').put(2,2,0,'quartz_pillar')
@furn('Cloud','Cloud_Puff')
def _(b): [b.put(x,0,z,'snow') for x,z in ((1,1),(0,1),(2,1),(1,0),(1,2))]; b.put(1,1,1,'snow').put(2,1,1,'snow','slab').put(0,0,0,'snow','slab').put(2,0,2,'snow','slab').put(1,1,2,'snow','slab')
def furnishings(t):
    out=[]
    for n,kind,f in FURN[t]:
        b=Build(f'{t}_{n}',''); f(b); b.kind=kind; b.centre=(1.5,1.5); b.ghost={}
        bad=[c for c in b.c if not(0<=c[0]<=2 and 0<=c[2]<=2)]; assert not bad,(b.name,bad); out.append(b)
    return out

