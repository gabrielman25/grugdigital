import numpy as np
from bake import Build,B
from pieces import TH,SIDE,OUT,AR,ring
from rooms import ROOMS,SECTIONS,rows,zone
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
RED='danger';YE='yellow_concrete';BK='black_concrete';GY='gray_concrete'
def cell(b,t,x,z,c,post=True):
    T=TH[t];q=X[t];F=T['floor']['Plain']
    if c=='_': return
    if c=='~': b.put(x,0,z,q['haz'],'fluid'); return
    if c in '#*':
        b.put(x,0,z,F(x%5,z%5))
        for y in (1,2,3): b.put(x,y,z,T['light'] if c=='*' and y==3 else T['post'] if c=='*' else T['wall'](x%5 if y!=3 else 0,y) if T['wall'](x%5,y) in B else F(0,0))
        return
    if c=='x': b.put(x,0,z,'yellow_concrete' if (x+z)%3==0 else BK); return
    if c=='=': b.put(x,0,z,GY if z%4!=2 or x%3 else 'white_concrete'); return
    if c=='^': b.put(x,0,z,BK).put(x,1,z,RED,'fence','x'); return
    if c=='f': b.put(x,0,z,'netherrack').put(x,1,z,'fire'); return
    if c=='.': b.put(x,0,z,F(x%5,z%5)); return
    if c in '123':
        for y in range(int(c)+1): b.put(x,y,z,q['step'])
        return
    n='abc'.index(c); b.put(x,0,z,F(x%5,z%5))
    for y in range(1,n+1): b.put(x,y,z,q['step'])
    b.put(x,n+1,z,q['slab'],'slab')
def arch(b,t,s,off,at):
    T=TH[t]; lo,hi=SIDE[s][1:]
    for i in range(5):
        x,z=at(off+i)
        if i in(0,4):
            for y in (1,2,3): b.put(x,y,z,T['post'] if y<3 else T['wall'](i,y),keep=True)
        else: b.put(x,3,z,*((T['stair'],'stairs_t',lo) if i==1 else (T['stair'],'stairs_t',hi) if i==3 else (T['wall'](i,3),'cube')))
    if T['door']:
        for i,f in ((1,lo),(3,hi)): x,z=at(off+i); b.put(x,1,z,T['door']+'_door_bottom','door',f).put(x,2,z,T['door']+'_door_top','door',f)
def ghosts(b,t,W,D,ed):
    F=TH[t]['floor']['Plain']; g={}
    for s in 'NESW':
        dx,dz=OUT[s]; n=W if s in 'NS' else D
        for i in range(n):
            x,z=(i,0 if s=='N' else D-1) if s in 'NS' else (0 if s=='W' else W-1,i); e=ed[s][i//5]
            for y in range(4):
                if (x,y,z) in b.c and (e=='O' or (e=='D' and y==0)): g[x+dx,y,z+dz]=b.c[x,y,z]
    b.ghost=g
def room(t,name):
    R=ROOMS[name]; w,h=R['w'],R['h']; W,D=w*5,h*5; P=[list(q) for q in rows(R['plan'])]; T=TH[t]; b=Build(f'{t}_{name}','')
    for x,z in zone(R):
        if 0<=z<len(P) and 0<=x<len(P[0]) and P[z][x]=='.': P[z][x]='x'
    F=T['floor']['Plain']
    for z in range(D):
        for x in range(W):
            if 0<x<W-1 and 0<z<D-1: cell(b,t,x,z,P[z-1][x-1])
            else: b.put(x,0,z,F(x%5,z%5))
    ed={s:['W']*(w if s in 'NS' else h) for s in 'NESW'}
    for s,i in R['doors']: ed[s][i]='D'
    at={'N':lambda i:(i,0),'S':lambda i:(i,D-1),'W':lambda i:(0,i),'E':lambda i:(W-1,i)}
    for s in 'NESW':
        for k,e in enumerate(ed[s]):
            if e=='D': arch(b,t,s,k*5,at[s])
    for s in 'NESW':
        for k,e in enumerate(ed[s]):
            if e!='D':
                for i in range(5):
                    x,z=at[s](k*5+i)
                    for y in (1,2,3): b.put(x,y,z,T['light'] if i==2 and y==2 and (k+(s in 'NS'))%2==0 else T['wall'](i,y),keep=True)
    for x,z in R.get('rails',()): b.put(x+1,1,z+1,'rail')
    ghosts(b,t,W,D,ed); b.centre=(W/2,D/2); b.edges=None; b.kind='room'; b.room=dict(w=w,h=h,doors=[[s,i] for s,i in R['doors']],mv=R['mv']); return b
def sect(t,name):
    e,plan=SECTIONS[name]; P=rows(plan); T=TH[t]; b=Build(f'{t}_{name}',''); ed=dict(zip('NESW',e))
    for z in range(5):
        for x in range(5):
            c=P[z][x]; edge=(z==0 and ed['N']!='O') or (z==4 and ed['S']!='O') or (x==0 and ed['W']!='O') or (x==4 and ed['E']!='O'); cell(b,t,x,z,'.' if edge else c)
    at={s:SIDE[s][0] for s in 'NESW'}
    for s in 'NESW':
        if ed[s]=='D': arch(b,t,s,0,at[s])
    for s in 'NESW':
        if ed[s]=='W':
            for i in range(5):
                x,z=at[s](i)
                for y in (1,2,3): b.put(x,y,z,T['wall'](i,y),keep=True)
    ghosts(b,t,5,5,{s:[ed[s]] for s in 'NESW'}); b.centre=(2.5,2.5); b.edges=e; b.kind='section'; b.room=None; return b
def movers(t):
    q=X[t]; out=[]
    def mk(n,w,d,f): b=Build(f'{t}_{n}',''); f(b); b.centre=(w/2,d/2); b.ghost={}; b.edges=None; b.kind='mover'; b.room=None; out.append(b)
    p=q['plat'];s=q['slab'];c=q['crush']
    mk('Platform_1x1',1,1,lambda b:b.put(0,0,0,p,'slab')); mk('Platform_2x2',2,2,lambda b:b.fill(0,0,0,1,0,1,p,'slab')); mk('Platform_3x1',3,1,lambda b:b.fill(0,0,0,2,0,0,p,'slab'))
    mk('Platform_3x3',3,3,lambda b:[b.put(x,0,z,s if (x,z)==(1,1) else p,'slab') for x in range(3) for z in range(3)])
    mk('Lift_2x2',2,2,lambda b:b.fill(0,0,0,1,0,1,q['step'],'slab') if q['step']!='bookshelf' else b.fill(0,0,0,1,0,1,'dark_oak_planks','slab'))
    mk('Crusher_3x2',3,2,lambda b:[b.put(x,0,z,RED,'fence','x') for x in range(3) for z in (0,1)]+[b.put(x,1,z,YE if (x+z)%2 else BK) for x in range(3) for z in (0,1)])
    mk('Pusher_3x1',3,1,lambda b:[b.put(x,y,0,RED if (x+y)%2 else 'white_concrete') for x in range(3) for y in (0,1)])
    mk('Gate_3x1',3,1,lambda b:b.fill(0,0,0,2,1,0,q['rail'],'fence'))
    return out
def props():
    out=[]
    def mk(n,w,d,kind='mover'):
        def dd(f): b=Build('Props_'+n,''); f(b); b.centre=(w/2,d/2); b.ghost={}; b.edges=None; b.kind=kind; b.room=None; out.append(b); return f
        return dd
    @mk('Mine_Cart',3,3)
    def _(b):
        None
        for x in range(3):
            for z in range(3): b.put(x,0,z,BK if x!=1 and z!=1 else 'gray_concrete' if (x,z)!=(1,1) else 'spruce_planks','slab')
    @mk('Raft',3,2)
    def _(b): [b.put(x,0,z,'spruce_planks' if x!=1 else 'oak_planks','slab') for x in range(3) for z in range(2)]
    @mk('Row_Boat',5,3)
    def _(b):
        m='oak_planks'; b.fill(1,0,1,3,0,1,m,'slab'); [b.put(x,0,0,m,'stairs','n').put(x,0,2,m,'stairs','s') for x in (1,2,3)]; b.put(4,0,1,m,'stairs','e').put(0,0,1,m,'stairs','w')
    @mk('Magic_Carpet',3,2)
    def _(b): [b.put(x,0,z,'purple_wool' if x!=1 else 'yellow_wool','carpet') for x in range(3) for z in range(2)]
    @mk('Boulder',3,3)
    def _(b):
        m='magma'; ring(b,0,m,'stairs_t'); b.put(1,0,1,m); [b.put(x,1,z,m) for x in range(3) for z in range(3)]; ring(b,2,m); b.put(1,2,1,m)
    @mk('Boulder_Small',2,2)
    def _(b):
        for y,s in ((0,'stairs_t'),(1,'stairs')):
            for x,z,f in ((0,0,'se'),(1,0,'sw'),(0,1,'ne'),(1,1,'nw')): b.put(x,y,z,'magma',s,'in_'+f)
    @mk('Hazard_Bar',3,1)
    def _(b): b.put(0,0,0,RED).put(1,0,0,'white_concrete').put(2,0,0,RED)
    @mk('Spike_Cube',1,1)
    def _(b): b.put(0,0,0,RED).put(0,1,0,RED,'fence')
    @mk('Fireball',1,1)
    def _(b): b.put(0,0,0,'magma').put(0,1,0,'fire')
    @mk('Buzz_Saw',2,1)
    def _(b): b.put(0,0,0,RED,'stairs_t','e').put(1,0,0,RED,'stairs_t','w').put(0,1,0,RED,'stairs','e').put(1,1,0,RED,'stairs','w')
    @mk('Danger_Orb',1,1)
    def _(b): b.put(0,0,0,RED)
    @mk('Laser_Bar',8,1)
    def _(b): b.put(0,0,0,BK).put(7,0,0,BK).fill(1,0,0,6,0,0,RED,'fence')
    @mk('Stomper',2,2)
    def _(b): b.fill(0,0,0,1,0,1,RED).fill(0,1,0,1,1,1,YE,'slab')
    @mk('Pop_Spikes',2,2)
    def _(b): b.fill(0,0,0,1,0,1,RED,'fence','x')
    @mk('Mace',1,1)
    def _(b): b.put(0,0,0,RED).fill(0,1,0,0,3,0,BK,'fence')
    @mk('Rolling_Log',4,1)
    def _(b): b.fill(0,0,0,3,0,0,'oak_log',axis='x')
    @mk('Swing_Axe',3,1)
    def _(b): b.put(1,3,0,'dark_oak_planks','fence').put(1,2,0,'dark_oak_planks','fence').put(1,1,0,'dark_oak_planks','fence') ; b.fill(0,0,0,2,0,0,RED) ; b.rm(0,0,0).rm(2,0,0).put(0,0,0,RED,'stairs_t','e').put(2,0,0,RED,'stairs_t','w')
    @mk('Wrecking_Ball',3,3)
    def _(b): ring(b,0,RED,'stairs_t'); b.put(1,0,1,RED); ring(b,1,RED); b.put(1,1,1,RED); b.fill(1,2,1,1,4,1,'iron_block','fence')
    @mk('Sweeper_Long',11,1)
    def _(b): [b.put(x,0,0,'iron_block' if x==5 else RED if x%2 else 'white_concrete') for x in range(11)]
    @mk('Sweeper_Short',5,1)
    def _(b): [b.put(x,0,0,'iron_block' if x==2 else RED if x%2 else 'white_concrete') for x in range(5)]
    @mk('Spinner_Cross',7,7)
    def _(b):
        b.put(3,0,3,'iron_block')
        for i in range(7):
            if i!=3: b.put(i,0,3,RED if i%2 else 'white_concrete').put(3,0,i,RED if i%2 else 'white_concrete')
    @mk('Saw_Blade',3,1)
    def _(b):
        m=RED; b.put(0,0,0,m,'stairs_t','e').put(1,0,0,m).put(2,0,0,m,'stairs_t','w').put(0,1,0,m).put(1,1,0,'white_concrete').put(2,1,0,m).put(0,2,0,m,'stairs','e').put(1,2,0,m).put(2,2,0,m,'stairs','w')
    @mk('Spike_Roller',3,1)
    def _(b): b.fill(0,0,0,2,0,0,RED,'fence')
    @mk('Falling_Anvil',2,2)
    def _(b): b.fill(0,0,0,1,0,1,'iron_block').fill(0,1,0,1,1,1,RED,'slab')
    @mk('Spike_Strip',3,1,'prop')
    def _(b): b.fill(0,0,0,2,0,0,RED,'fence','x')
    @mk('Spike_Patch',3,3,'prop')
    def _(b): b.fill(0,0,0,2,0,2,RED,'fence','x')
    @mk('Cactus_Row',3,1,'prop')
    def _(b): b.put(0,0,0,'cactus','cactus').put(0,1,0,'cactus','cactus').put(2,0,0,'cactus','cactus').put(1,0,0,'dead_bush')
    @mk('Fire_Jet',1,1,'prop')
    def _(b): b.put(0,0,0,'netherrack').put(0,1,0,'fire')
    @mk('Flame_Tower',1,1,'prop')
    def _(b): b.put(0,0,0,'nether_bricks').put(0,1,0,'magma').put(0,2,0,'netherrack').put(0,3,0,'fire')
    @mk('Laser_Gate',5,1,'prop')
    def _(b): b.fill(0,0,0,0,1,0,GY).fill(4,0,0,4,1,0,GY).fill(1,0,0,3,0,0,'redstone_block','fence').put(0,2,0,'redstone_lamp').put(4,2,0,'redstone_lamp')
    @mk('Cannon',2,2,'prop')
    def _(b): b.put(0,0,0,BK,axis='y').put(1,0,0,BK,'stairs_t','w').put(0,0,1,'spruce_planks','stairs','w').put(0,1,0,BK,'slab')
    @mk('Bounce_Pad',2,2,'prop')
    def _(b): b.fill(0,0,0,1,0,1,'slime_block','slab')
    @mk('Boost_Pad',1,1,'prop')
    def _(b): b.put(0,0,0,'magenta_glazed_terracotta','carpet')
    @mk('Button',1,1,'prop')
    def _(b): b.put(0,0,0,RED,'plate')
    @mk('Checkpoint',3,1,'prop')
    def _(b): b.put(0,0,0,'birch_planks','fence').put(0,1,0,'birch_planks','fence').put(0,2,0,'birch_planks','fence').put(1,2,0,'lime_wool').put(2,2,0,'lime_wool')
    @mk('Start_Pad',3,3,'prop')
    def _(b): [b.put(x,0,z,'lime_concrete' if (x,z)!=(1,1) else 'white_concrete','carpet') for x in range(3) for z in range(3)]
    @mk('Finish_Arch',3,1,'prop')
    def _(b):
        for x in (0,2): b.fill(x,0,0,x,2,0,'quartz_pillar')
        [b.put(x,3,0,BK if x%2 else 'white_concrete') for x in range(3)]; [b.put(x,4,0,'white_concrete' if x%2 else BK,'slab') for x in range(3)]
    @mk('Trophy',2,2,'prop')
    def _(b): b.fill(0,0,0,1,0,1,'chiseled_quartz_block').fill(0,1,0,1,1,1,'gold_block').fill(0,2,0,1,2,1,'glowstone','slab')
    @mk('Gold_Coin',1,1,'prop')
    def _(b): b.put(0,0,0,'gold_block','pane','x')
    @mk('Rail_Straight',5,1,'prop')
    def _(b): b.fill(0,0,0,4,0,0,'rail',axis='x')
    @mk('Rail_Bridge',5,3,'prop')
    def _(b): b.fill(0,0,0,4,0,2,'spruce_planks').fill(0,1,1,4,1,1,'rail',axis='x')
    return out
