"""Things that stand on open ground and say where you are: trees, rocks, lamps, carts. Whole blocks, at most 5 x 5 of them."""
from bake import Build
AR=((2,1,'w'),(0,1,'e'),(1,2,'n'),(1,0,'s'),(2,2,'nw'),(0,2,'ne'),(2,0,'sw'),(0,0,'se'))
def tree(b,log,leaf,h=4,top=None):
    b.fill(2,0,2,2,h,2,log)
    for x in range(5):
        for z in range(5):
            d=abs(x-2)+abs(z-2)
            if d and d<4: b.put(x,h-1,z,leaf)
            if d and d<3 and max(abs(x-2),abs(z-2))<2: b.put(x,h,z,leaf)
            if d<2: b.put(x,h+1,z,top or leaf)
def pine(b,log,leaf,cap='snow'):
    b.fill(2,0,2,2,5,2,log)
    for y,r in ((2,3),(3,2),(4,2),(5,1)): [b.put(x,y,z,leaf) for x in range(5) for z in range(5) if 0<abs(x-2)+abs(z-2)<=r and (r!=2 or y%2 or max(abs(x-2),abs(z-2))<2)]
    b.put(2,6,2,leaf); b.put(2,7,2,cap,'slab') if cap else None
def dead(b,log): b.fill(2,0,2,2,5,2,log).fill(1,3,2,1,3,2,log,axis='x').put(0,3,2,log).put(0,4,2,log).put(3,4,2,log,axis='x').put(4,4,2,log).put(4,5,2,log).put(2,4,1,log,axis='z').put(2,5,1,log)
def palm(b,log='jungle_log',leaf='jungle_leaves'):
    b.fill(2,0,2,2,5,2,log).put(2,6,2,leaf)
    for x,z in ((1,2),(3,2),(2,1),(2,3)): b.put(x,6,z,leaf)
    for x,z in ((0,2),(4,2),(2,0),(2,4)): b.put(x,5,z,leaf)
def rocks(b,a,c,plant='fern'):
    b.fill(1,0,1,2,0,2,a).put(1,1,1,c).put(2,1,1,a,'stairs','w').put(1,1,2,a,'slab').put(3,0,1,c,'slab').put(3,0,2,a,'stairs','w').put(0,0,2,c,'slab').put(1,0,3,a,'stairs','n').put(4,0,4,c,'slab').put(3,0,4,a)
    if plant: b.put(0,0,0,plant).put(4,0,0,plant)
def bushes(b,leaf,flower): b.put(0,0,0,leaf).put(1,0,0,leaf).put(1,1,0,leaf,'slab').put(0,0,1,leaf,'slab').put(3,0,2,leaf).put(2,0,3,leaf,'slab').put(3,0,0,flower).put(1,0,2,flower).put(0,0,3,flower)
def bed(b,edge,soil,*plants):
    for x in range(5):
        for z in range(3): b.put(x,0,z,edge if x in(0,4) or z in(0,2) else soil,'cube' if not(x in(0,4) or z in(0,2)) else 'slab')
    for i,x in enumerate((1,2,3)): b.put(x,1,1,plants[i%len(plants)])
def lamp(b,base,post,light,cap): b.put(1,0,1,base); [b.put(x,0,z,base,'slab') for x,z,f in AR if len(f)==1]; b.fill(1,1,1,1,3,1,post,'fence').put(1,4,1,light).put(1,5,1,cap,'slab')
def bench(b,m,leg): [b.put(x,0,1,m,'stairs','n') for x in range(4)]; b.put(0,0,0,leg,'slab').put(3,0,0,leg,'slab')
def well(b,stone,wood,wet='water'):
    for x,z,f in AR: b.put(x,0,z,stone)
    b.put(1,0,1,wet,'fluid')
    for x,z in ((0,1),(2,1)): b.fill(x,1,z,x,2,z,wood,'fence')
    for x in range(3): b.put(x,3,0,wood,'stairs','s').put(x,3,1,wood).put(x,3,2,wood,'stairs','n')
def cart(b,wood,load):
    for x in (0,4): b.put(x,0,1,'dark_oak_planks','fence')
    for x in range(1,4):
        for z in range(3): b.put(x,0,z,wood,'slab_t' if z==1 else 'cube')
    for x in (1,2,3): b.put(x,1,1,load)
    b.put(2,2,1,load,'slab').put(1,1,0,wood,'slab').put(2,1,0,wood,'slab').put(3,1,0,wood,'slab').put(1,1,2,wood,'slab').put(2,1,2,wood,'slab').put(3,1,2,wood,'slab')
def fire(b,stone,log): [b.put(x,0,z,stone,'slab') for x,z in ((2,0),(2,4),(0,2),(4,2),(1,1),(3,1),(1,3),(3,3))]; b.put(2,0,2,'netherrack').put(2,1,2,'fire').put(0,0,4,log,axis='x').put(4,0,0,log,axis='z')
def fallen(b,log,top): b.fill(0,0,1,3,0,1,log,axis='x').put(4,0,3,log).put(1,1,1,top).put(3,1,1,top).put(4,1,3,top) if top else b.fill(0,0,1,3,0,1,log,axis='x').put(4,0,3,log)
def fence(b,wood,post): [b.fill(x,0,0,x,1 if x%2==0 else 0,0,wood,'fence') for x in range(5)]; b.put(0,2,0,post,'slab').put(4,2,0,post,'slab')
def spikes(b,a,c,light=None): b.fill(2,0,2,2,3,2,a).put(2,4,2,a,'slab').fill(1,0,2,1,1,2,c).put(1,2,2,c,'slab').fill(2,0,1,2,2,1,c).put(3,0,2,a).put(3,1,2,a,'slab').put(2,0,3,light or c).put(0,0,3,a,'slab').put(3,0,0,c,'slab').put(4,0,3,c)
def mast(b,m,light,trim): b.put(1,0,1,trim); [b.put(x,0,z,m,'slab') for x,z,f in AR if len(f)==1]; b.fill(1,1,1,1,5,1,m,'wall').put(1,6,1,trim).put(0,6,1,light).put(2,6,1,light)
def wall(b,a,c): b.fill(0,0,0,4,0,0,a).fill(0,1,0,2,1,0,c).put(3,1,0,a,'slab').put(0,2,0,a).put(1,2,0,c,'slab').put(4,0,2,c,'slab').put(2,0,2,a,'stairs','n')
def stack(b,a,c): b.fill(0,0,0,1,0,1,a).put(2,0,0,c).put(0,1,0,c).put(1,1,0,a).put(2,0,2,a).put(0,2,0,a,'slab').put(2,1,0,a,'slab')
def scarecrow(b): b.fill(1,0,1,1,1,1,'oak_planks','fence').put(1,2,1,'brown_wool').put(0,2,1,'oak_planks','fence').put(2,2,1,'oak_planks','fence').put(1,3,1,'jack_o_lantern').put(1,4,1,'straw_block','slab')
def boat(b,m): [b.put(x,0,0,m,'stairs','n').put(x,0,2,m,'stairs','s').put(x,0,1,m,'slab') for x in (1,2,3)]; b.put(4,0,1,m,'stairs','e').put(0,0,1,m,'stairs','w').put(2,1,1,'dark_oak_planks','slab')
def panel(b): [b.put(x,1,z,'blue_concrete' if (x+z)%2 else 'lapis_block','slab') for x in range(5) for z in range(3)]; b.put(1,0,1,'iron_block','wall').put(3,0,1,'iron_block','wall')
def gum(b): b.put(1,0,1,'lime_concrete').put(1,1,1,'lime_concrete','slab').put(3,0,0,'yellow_concrete','slab').put(3,0,3,'light_blue_concrete').put(3,1,3,'light_blue_concrete','slab').put(0,0,3,'magenta_concrete','slab')
def balloon(b): b.put(2,0,2,'spruce_planks').fill(2,1,2,2,3,2,'birch_planks','fence'); [b.put(x,y,z,'yellow_concrete' if y%2 else 'white_wool') for y in (4,5,6) for x in range(1,4) for z in range(1,4) if not(y!=5 and abs(x-2)+abs(z-2)==2)]
def stump(b,log,axe='iron_block'): b.put(1,0,1,log).put(1,1,1,axe,'slab').put(3,0,0,log,axis='x').put(3,0,1,log,axis='x').put(2,0,3,log,axis='z')
def pumpkins(b): b.fill(1,0,1,2,1,2,'pumpkin').put(1,2,1,'oak_log').put(4,0,2,'pumpkin').put(0,0,4,'jack_o_lantern').put(3,0,4,'pumpkin','slab').put(3,0,1,'oak_leaves','slab')
def bamboo(b):
    for x,z,h in ((0,1,5),(2,0,6),(3,2,4),(1,3,6),(4,4,5)): b.fill(x,0,z,x,h,z,'reeds')
    b.put(0,0,0,'oak_leaves','slab').put(4,0,1,'oak_leaves','slab').put(2,0,2,'oak_leaves','slab')
N=lambda n,f,*a,**k:(n,lambda b:f(b,*a,**k))
MORE=dict(
 Dungeon=[N('Pine',pine,'spruce_log','spruce_leaves',None),N('Boulders',rocks,'stone','mossy_cobblestone','fern'),N('Torch_Post',lamp,'cobblestone','dark_oak_planks','glowstone','stone_bricks'),N('Broken_Wall',wall,'stone_bricks','mossy_stone_bricks'),N('Campfire',fire,'cobblestone','spruce_log')],
 Temple=[N('Date_Palm',palm),N('Red_Rocks',rocks,'sandstone','red_sandstone','dead_bush'),N('Broken_Wall',wall,'cut_sandstone','sandstone'),N('Torch_Post',lamp,'cut_sandstone','spruce_planks','glowstone','gold_block')],
 House=[N('Oak_Tree',tree,'oak_log','oak_leaves',4),N('Birch_Tree',tree,'birch_log','birch_leaves_green',5),N('Flower_Bed',bed,'spruce_planks','grass_block','red_tulip','dandelion','allium'),N('Well',well,'cobblestone','spruce_planks'),N('Garden_Bench',bench,'oak_planks','dark_oak_planks'),N('Lamp_Post',lamp,'stone_bricks','dark_oak_planks','glowstone','dark_oak_planks'),N('Bushes',bushes,'oak_leaves','rose'),N('Chopping_Block',stump,'oak_log')],
 Crypt=[N('Dead_Tree',dead,'dark_oak_log'),N('Bone_Rocks',rocks,'end_stone','end_stone_bricks','wither_rose'),N('Grave_Lamp',lamp,'nether_bricks','nether_bricks','magma','obsidian'),N('Broken_Wall',wall,'nether_bricks','red_nether_bricks'),N('Iron_Fence',fence,'nether_bricks','obsidian')],
 Sunken=[N('Sea_Rocks',rocks,'prismarine','dark_prismarine','tube_coral'),N('Broken_Wall',wall,'prismarine_bricks','dark_prismarine'),N('Coral_Spikes',spikes,'brain_coral_block','tube_coral_block','sea_lantern'),N('Sunken_Boat',boat,'birch_planks')],
 Palace=[N('Round_Tree',tree,'birch_log','birch_leaves_green',3),N('Blossom_Tree',tree,'birch_log','blossom_leaves',4),N('Flower_Bed',bed,'chiseled_quartz_block','grass_block','pink_tulip','white_tulip','red_tulip'),N('Garden_Bench',bench,'chiseled_quartz_block','gold_block'),N('Gold_Lamp',lamp,'gold_block','birch_planks','glowstone','gold_block'),N('Hedges',bushes,'oak_leaves','allium')],
 Factory=[N('Light_Mast',mast,'iron_block','glowstone','orange_concrete'),N('Containers',stack,'orange_concrete','blue_concrete'),N('Barrier',fence,'iron_block','yellow_concrete'),N('Scrap',rocks,'iron_block','gray_concrete',None)],
 Frost=[N('Tall_Spruce',pine,'spruce_log','spruce_leaves'),N('Ice_Rocks',rocks,'snow','ice','spruce_sapling'),N('Ice_Spikes',spikes,'ice','light_blue_concrete','sea_lantern'),N('Campfire',fire,'cobblestone','spruce_log'),N('Frozen_Lamp',lamp,'ice','spruce_planks','sea_lantern','snow'),N('Wood_Pile',stump,'spruce_log','snow')],
 Jungle=[N('Jungle_Tree',tree,'jungle_log','jungle_leaves',5),N('Mossy_Rocks',rocks,'mossy_cobblestone','stone','fern'),N('Broken_Wall',wall,'mossy_stone_bricks','stone_bricks'),N('Bushes',bushes,'jungle_leaves','blue_orchid')],
 Space=[N('Light_Mast',mast,'white_concrete','sea_lantern','blue_concrete'),N('Solar_Panel',panel),N('Planter',tree,'birch_log','birch_leaves_green',3),N('Supply_Crates',stack,'white_concrete','cyan_concrete'),N('Street_Bench',bench,'light_gray_concrete','blue_concrete'),N('Barrier',fence,'iron_block','cyan_concrete')],
 Candy=[N('Candyfloss_Tree',tree,'birch_log','pink_wool',4),N('Mint_Tree',tree,'birch_log','cyan_wool',3,'white_wool'),N('Gumdrops',gum),N('Sweet_Rocks',rocks,'magenta_concrete','pink_concrete','pink_tulip'),N('Wafer_Bench',bench,'brown_concrete','white_concrete')],
 Volcano=[N('Lava_Rocks',rocks,'obsidian','magma','dead_bush'),N('Burnt_Tree',dead,'dark_oak_log'),N('Basalt_Spikes',spikes,'obsidian','coal_block','magma'),N('Campfire',fire,'obsidian','dark_oak_log')],
 Western=[N('Dead_Tree',dead,'acacia_log'),N('Red_Rocks',rocks,'red_sandstone','terracotta','dead_bush'),N('Wagon',cart,'spruce_planks','straw_block'),N('Campfire',fire,'cobblestone','oak_log'),N('Ranch_Fence',fence,'spruce_planks','dark_oak_planks'),N('Street_Lamp',lamp,'spruce_planks','dark_oak_planks','glowstone','brown_terracotta')],
 Farm=[N('Apple_Tree',tree,'oak_log','oak_leaves',4,'autumn_leaves'),N('Scarecrow',scarecrow),N('Hay_Cart',cart,'oak_planks','straw_block'),N('Farm_Fence',fence,'oak_planks','spruce_planks'),N('Well',well,'cobblestone','oak_planks'),N('Veg_Bed',bed,'oak_planks','coarse_dirt','wheat7','red_tulip','wheat5')],
 Sakura=[N('Great_Blossom',tree,'dark_oak_log','blossom_leaves',5),N('Bamboo',bamboo),N('Rock_Garden',rocks,'stone','andesite','pink_tulip'),N('Garden_Bench',bench,'dark_oak_planks','red_concrete'),N('Red_Lamp',lamp,'stone_bricks','dark_oak_planks','glowstone','red_concrete')],
 Pirate=[N('Palm_Tree',palm),N('Beach_Rocks',rocks,'stone','sandstone','dead_bush'),N('Rowing_Boat',boat,'spruce_planks'),N('Campfire',fire,'cobblestone','stripped_oak_log'),N('Dock_Lamp',lamp,'spruce_planks','dark_oak_planks','glowstone','dark_oak_planks')],
 Mushroom=[N('Mossy_Rocks',rocks,'mossy_cobblestone','green_terracotta','red_mushroom'),N('Old_Oak',tree,'dark_oak_log','oak_leaves',4),N('Toadstool_Bench',bench,'red_mushroom_block','white_terracotta'),N('Glow_Lamp',lamp,'brown_mushroom_block','spruce_planks','glowstone','red_mushroom_block')],
 Crystal=[N('Great_Crystal',spikes,'diamond_block','purple_stained_glass','sea_lantern'),N('Violet_Crystal',spikes,'purple_concrete','magenta_concrete','sea_lantern'),N('Violet_Rocks',rocks,'purpur_block','purple_terracotta','allium'),N('Crystal_Tree',tree,'purpur_pillar','purple_stained_glass',3,'magenta_stained_glass'),N('Shard_Lamp',lamp,'obsidian','dark_oak_planks','sea_lantern','diamond_block')],
 Haunted=[N('Pumpkins',pumpkins),N('Crooked_Fence',fence,'dark_oak_planks','orange_terracotta'),N('Lantern_Post',lamp,'cobblestone','dark_oak_planks','jack_o_lantern','purple_terracotta'),N('Autumn_Tree',tree,'dark_oak_log','autumn_leaves',4),N('Grave_Rocks',rocks,'cobblestone','gray_concrete','wither_rose')],
 Cloud=[N('Cloud_Tree',tree,'birch_log','white_wool',4),N('Gold_Lamp',lamp,'gold_block','birch_planks','sea_lantern','gold_block'),N('Cloud_Bench',bench,'snow','gold_block'),N('Balloon',balloon),N('Cloud_Rocks',rocks,'snow','light_blue_concrete','white_tulip')])
def outdoor(t):
    out=[]
    for n,f in MORE[t]:
        b=Build(f'{t}_{n}',''); f(b); xs=[c[0] for c in b.c]; zs=[c[2] for c in b.c]; w,d=max(xs)+1,max(zs)+1; assert min(xs)>=0 and min(zs)>=0 and w<=5 and d<=5,(b.name,w,d); w+=1-w%2; d+=1-d%2
        b.kind='prop'; b.outdoors=True; b.ghost={}; b.edges=None; b.simple=True; b.w,b.d,b.n=w,d,max(w,d); b.centre=(w/2,d/2); out.append(b)
    return out
