"""Room plans, one character a block (the inside only; walls go round the edge by themselves).
 . floor    ~ hazard    _ hole    1 2 3 a solid step that many blocks up    a b c half, one and a half, two and a half up
 ^ spikes   # wall      x marked floor (something comes down or through here)   = road   f fire jet   * lamp post
Doors: (side, which section along it). Movers: (piece, col, row, height of its underside in blocks, motion)."""
def sl(dx=0,dz=0,dy=0,T=6,ph=0,sp=0): return dict(k='slide',d=(dx,dy,dz),T=T,ph=ph,**({'sp':sp} if sp else {}))
def loop(pts,T=8,ph=0): return dict(k='loop',p=[list(q) for q in pts],T=T,ph=ph)
def orbit(r,T=5,ph=0): return dict(k='orbit',r=r,T=T,ph=ph)
def pop(T=3,ph=0): return dict(k='pop',T=T,ph=ph)
def lift(dy,T=6,ph=0): return sl(dy=dy,T=T,ph=ph)
def crush(up,T=3,ph=0): return dict(k='crush',d=(0,up,0),T=T,ph=ph)
def spin(T=5,ph=0): return dict(k='spin',T=T,ph=ph)
def swing(a=55,T=3,ph=0,ax='z'): return dict(k='swing',a=a,T=T,ph=ph,ax=ax)
def roll(dx=0,dz=0,T=6,ph=0): return dict(k='roll',d=(dx,0,dz),T=T,ph=ph)
def fall(T=6,ph=0): return dict(k='fall',T=T,ph=ph)
F=.5   # a platform's underside when its top is level with the floor
ROOMS={
'Start_Room':dict(w=2,h=2,doors=[('N',1)],plan='''
........
........
*......*
........
........
........
*......*
........''',mv=[('Props/Start_Pad',1,4,1,None),('Props/Boost_Pad',6,1,1,None)]),
'Finish_Room':dict(w=2,h=2,doors=[('S',0)],plan='''
........
..aaaa..
*.a11a.*
..a11a..
..aaaa..
........
*......*
........''',mv=[('Props/Trophy',3,2,2,None),('Props/Finish_Arch',0,6,1,None)]),
'Stepping_Stones':dict(w=2,h=2,doors=[('S',0),('N',1)],plan='''
~~~~~...
~1~~~~~~
~~~~1~~1
~~1~~~~~
~~~~~1~~
1~~~~~~~
~~~1~~~~
...~~~~~''',mv=[]),
'Pillar_Climb':dict(w=2,h=2,doors=[('S',1),('N',1)],plan='''
~~~~~...
~~~~~~~~
~3~2~1~~
~~~~~~~~
~3~~~~~~
~~~~~~~~
~2~1~~~~
~~~~~...''',mv=[]),
'Sliding_Platforms':dict(w=2,h=3,doors=[('S',0),('N',1)],plan='''
~~~~~...
~~~~~~~~
~~~~~~~~
~~~~~~~~
~~~~~~~~
~~~~~~~~
~~~~~~..
~~~~~~..
~~~~~~~~
~~~~~~~~
~~~~~~~~
~~~~~~~~
...~~~~~''',mv=[('Platform_2x2',0,9,F,sl(dx=5,T=7)),('Platform_2x2',3,4,F,sl(dx=3,T=5)),('Platform_2x2',3,2,F,sl(dx=3,T=5,ph=.5))]),
'Zigzag_Beams':dict(w=2,h=3,doors=[('S',0),('N',1)],plan='''
_____...
______._
______._
.......#
.______#
.___...#
.___._.#
....._.#
______.#
.......#
.______#
.______#
...____#''',mv=[]),
'Falling_Floor':dict(w=2,h=2,doors=[('S',0),('N',1)],plan='''
_____...
________
________
________
________
________
________
...._____'''.replace('...._____','...._____'[:8]),mv=[(f'Platform_1x1',x,z,F,fall(T=7,ph=((x*3+z*5)%7)/7)) for x,z in ((1,5),(3,6),(3,4),(5,5),(5,3),(7,4),(1,3),(3,2),(7,2),(5,1),(1,1))]),
'Lift_Tower':dict(w=2,h=2,doors=[('S',0),('N',1)],plan='''
~~~~~...
~~~~~~~~
3333~2~1
3333~~~~
~~~~~~~~
~~~~~~~~
~~~~~~~~
...~~~~~''',mv=[('Lift_2x2',1,4,F,lift(3,T=7))]),
'Axe_Bridge':dict(w=2,h=3,doors=[('S',0),('N',1)],plan='''
___.....
___.____
___.____
___.____
___.____
__...___
__...___
___.____
___.____
___.____
___.____
___.____
....____''',mv=[('Props/Swing_Axe',2,z,1,swing(a=34,T=2.8,ph=p)) for z,p in ((2,0),(4,.3),(8,.6),(10,.9))]),
'Spike_Path':dict(w=3,h=2,doors=[('S',0),('N',2)],plan='''
^^^^^^^^^^...
^.....^^^^^.^
^.^^^.^...^.^
^.^^^.^.^.^.^
^.^^^...^...^
^.^^^^^^^^^^^
^.^^^^^^^^^^^
...^^^^^^^^^^''',mv=[]),
'Sweeper_Arena':dict(w=3,h=3,doors=[('S',1),('N',1)],plan='''
~~~~.....~~~~
~~.........~~
~...........~
~...........~
.............
.............
.............
.............
.............
~...........~
~...........~
~~.........~~
~~~~.....~~~~''',mv=[('Props/Sweeper_Long',1,6,1,spin(T=6))]),
'River_Rafts':dict(w=3,h=3,doors=[('S',1),('N',1)],plan='''
~~~~~...~~~~~
~~~~~~~~~~~~~
~~~~~~~~~~~~~
~~~~~~~~~~~~~
~~~~~~~~~~~~~
..~~~~~~~~~..
..~~~~~~~~~..
~~~~~~~~~~~~~
~~~~~~~~~~~~~
~~~~~~~~~~~~~
~~~~~~~~~~~~~
~~~~~~~~~~~~~
~~~~~...~~~~~''',mv=[('Props/Raft',0,9,F,sl(dx=10,T=8)),('Props/Raft',0,2,F,sl(dx=10,T=8,ph=.5)),('Props/Rolling_Log',1,6,0,sl(dx=7,T=6,ph=.25))]),
'Grand_Leap':dict(w=3,h=3,doors=[('S',1),('N',1)],plan='''
~~~~~...~~~~~
~~~~~~~~~~~~~
~1~~~~1~~~~1~
~~~~~~~~~~~~~
~~~2~~~~~2~~~
~~~~~~~~~~~~~
1~~~~333~~~~1
~~~~~333~~~~~
~~~2~~~~~2~~~
~~~~~~~~~~~~~
~1~~~~1~~~~1~
~~~~~~~~~~~~~
~~~~~...~~~~~''',mv=[('Platform_1x1',6,8,.5+1,lift(1.5,T=5)),('Platform_1x1',6,4,.5+1,lift(1.5,T=5,ph=.5))]),
'Rail_Ride':dict(w=2,h=3,doors=[('S',0),('N',0)],plan='''
...~~~~~
~~~~~~~~
~~~~.~~~
~~~~.~~~
~~~~.~~~
~~~~.~~~
~~~~.~~~
~~~~.~~~
~~~~.~~~
~~~~.~~~
~~~~.~~~
~~~~~~~~
...~~~~~''',mv=[('Props/Mine_Cart',3,9,1,sl(dz=-7,T=7))],rails=[(4,z) for z in range(2,11)]),
'Flame_Walk':dict(w=2,h=3,doors=[('S',1),('N',0)],plan='''
........
.f.ff.f.
........
f.ff.ff.
........
.ff.f.f.
........
f.f.ff.f
........
.f.ff.f.
........
ff.f.ff.
........''',mv=[]),
'Moving_Walls':dict(w=3,h=2,doors=[('S',0),('N',2)],plan='''
_____________
............_
............_
............_
............_
............_
.............
_____________'''.replace('_____________\n............_\n','__________...\n.............\n',1).replace('.............\n_____________','.............\n...__________'),mv=[('Pusher_3x1',3,z,1,sl(dx=d,T=T,ph=p)) for z,d,T,p in ((2,6,4.5,0),(4,6,5.5,.5))]),
'Island_Hop':dict(w=3,h=3,doors=[('S',0),('N',2)],plan='''
~~~~~~~~~~...
~~~~~~~~~~~~~
~~~~~~~~~~~~~
~~~22~~~~1~~~
~~~22~~~~~~~~
~~~~~~~~~~~~~
~~~~~~~*~~~~~
~~~~~~~~~~~~~
~11~~~~~~22~~
~11~~~~~~22~~
~~~~~~~~~~~~~
~~~~~~~~~~~~~
...~~~~~~~~~~''',mv=[('Platform_2x2',0,10,F,lift(1,T=5)) ,('Platform_2x2',4,8,1.5,sl(dx=3,T=5)),('Platform_2x2',9,5,1.5,sl(dx=-3,T=5.5)),('Platform_2x2',7,1,F,sl(dx=2,T=5))]),
'Danger_Crossing':dict(w=3,h=3,doors=[('S',1),('N',1)],plan="""
.............
.............
.............
.............
.............
.............
.............
.............
.............
.............
.............
.............
.............""",mv=[('Props/Hazard_Bar',0,2,1,sl(dx=10,T=6)),('Props/Spike_Cube',0,5,1,sl(dx=5,T=4)),('Props/Spike_Cube',7,5,1,sl(dx=5,T=4,ph=.5)),('Props/Buzz_Saw',0,9,1,sl(dx=11,T=5,ph=.3,sp=.9))]),
'Patrol_Yard':dict(w=3,h=3,doors=[('S',1),('N',1)],plan="""
.............
.............
.............
...*.....*...
.............
.............
.............
.............
.............
...*.....*...
.............
.............
.............""",mv=[('Props/Spike_Cube',1,1,1,loop([(0,0),(4,0),(4,4),(0,4)],T=7)),('Props/Fireball',7,1,1,loop([(0,0),(0,4),(4,4),(4,0)],T=7,ph=.25)),('Props/Fireball',1,7,1,loop([(0,0),(0,4),(4,4),(4,0)],T=7,ph=.6)),('Props/Spike_Cube',7,7,1,loop([(0,0),(4,0),(4,4),(0,4)],T=7,ph=.4))]),
'Pop_Spikes':dict(w=2,h=3,doors=[('S',0),('N',1)],plan="""
........
........
........
........
........
........
........
........
........
........
........
........
........""",mv=[('Props/Pop_Spikes',x,z,0,pop(T=3.2,ph=ph)) for z,cs in ((2,(0,4)),(5,(2,6)),(8,(0,4))) for x,ph in zip(cs,(0,.5))]),
'Laser_Hall':dict(w=2,h=3,doors=[('S',0),('N',1)],plan="""
........
........
........
........
........
........
........
........
........
........
........
........
........""",mv=[('Props/Laser_Bar',0,z,1,sl(dy=2,T=4,ph=p)) for z,p in ((2,0),(6,.33),(10,.66))]),
'Orbit_Garden':dict(w=3,h=3,doors=[('S',1),('N',1)],plan="""
~~.........~~
~...........~
.............
.............
.............
.............
......*......
.............
.............
.............
.............
~...........~
~~.........~~""",mv=[('Props/Danger_Orb',6,6,1,orbit(2.5,T=4,ph=p)) for p in (0,.5)]+[('Props/Danger_Orb',6,6,1,orbit(5,T=-8,ph=p)) for p in (0,.5)]),
'Stomper_Grid':dict(w=3,h=2,doors=[('S',0),('N',2)],plan="""
.............
.............
.............
.............
.............
.............
.............
.............""",mv=[('Props/Stomper',x,z,1,crush(2.5,T=3,ph=((x+z)%4)/4)) for x,z in ((1,1),(5,1),(9,2),(2,5),(6,5),(10,5))]),
'Fireball_Bridge':dict(w=2,h=3,doors=[('S',0),('N',1)],plan="""
~~~.....
~~~..~~~
~~~..~~~
~~~..~~~
~~~..~~~
~......~
~......~
~~~..~~~
~~~..~~~
~~~..~~~
~~~..~~~
~~~..~~~
.....~~~""",mv=[('Props/Fireball',0,z,1,sl(dx=7,T=3.6,ph=p)) for z,p in ((2,0),(9,.5))]),
'Roller_Run':dict(w=2,h=3,doors=[('S',0),('N',1)],plan="""
........
........
........
........
........
...##...
...##...
...##...
........
........
........
........
........""",mv=[('Props/Spike_Roller',0,1,1,roll(dz=9,T=6)),('Props/Spike_Roller',5,1,1,roll(dz=9,T=6,ph=.5))]),
'Two_Paths':dict(w=3,h=3,doors=[('S',1),('N',1)],plan="""
.............
.............
.....###~~~~~
.....###~1~~~
.....###~~~~~
.....###~~~1~
.....###~~~~~
.....###~1~~~
.....###~~~~~
.....###~~~1~
.....###~~~~~
.............
.............""",mv=[('Props/Hazard_Bar',0,4,1,sl(dx=2,T=2.6)),('Props/Hazard_Bar',0,8,1,sl(dx=2,T=2.6,ph=.5))]),
'Mace_Hall':dict(w=2,h=3,doors=[('S',0),('N',1)],plan="""
........
........
........
........
........
........
........
........
........
........
........
........
........""",mv=[('Props/Mace',3,z,1,swing(a=44,T=2.6,ph=p)) for z,p in ((2,0),(6,.33),(10,.66))]),
'Carousel':dict(w=3,h=3,doors=[('S',1),('N',1)],plan="""
~~~~~...~~~~~
~~~~~~~~~~~~~
~~~~~~~~~~~~~
~~~~~~~~~~~~~
~~~~~~~~~~~~~
~~~~~...~~~~~
~~~~~.*.~~~~~
~~~~~...~~~~~
~~~~~~~~~~~~~
~~~~~~~~~~~~~
~~~~~~~~~~~~~
~~~~~~~~~~~~~
~~~~~...~~~~~""",mv=[('Platform_2x2',2,2,F,loop([(0,0),(7,0),(7,7),(0,7)],T=14,ph=p/4)) for p in range(4)]),
'Crusher_Run':dict(w=2,h=3,doors=[('S',0),('N',1)],plan="""
........
........
........
........
........
........
........
........
........
........
........
........
........""",mv=[('Crusher_3x2',0,2,1,crush(3,T=3.2)),('Crusher_3x2',5,2,1,crush(3,T=3.2,ph=.5)),('Crusher_3x2',2,6,1,crush(3,T=3.2,ph=.25)),('Crusher_3x2',0,10,1,crush(3,T=3.2,ph=.5)),('Crusher_3x2',5,10,1,crush(3,T=3.2))]),
'Boulder_Alley':dict(w=2,h=3,doors=[('S',0),('N',1)],plan="""
........
........
...##...
........
........
........
...##...
........
........
........
...##...
........
........""",mv=[('Props/Boulder_Small',1,0,1,roll(dz=11,T=7)),('Props/Boulder_Small',5,0,1,roll(dz=11,T=7,ph=.5))]),
}
# one-section pieces: edges N E S W as in the interiors kit
SECTIONS={
'Hazard_Floor':('OOOO','~~~~~\n'*5),'Hazard_Wall':('WOOO','.....\n'+'~~~~~\n'*4),'Hazard_Corner':('WOOW','.....\n'+'.~~~~\n'*4),
'Hazard_Doorway':('DOOO','.....\n~...~\n'+'~~~~~\n'*3),'Hazard_Corner_Doorway_Left':('WOOD','.....\n..~~~\n..~~~\n..~~~\n.~~~~'),'Hazard_Corner_Doorway_Right':('DOOW','.....\n....~\n.~~~~\n.~~~~\n.~~~~'),
'Hole_Floor':('OOOO','.....\n.___.\n.___.\n.___.\n.....'),
'Hall_Hazard':('OWOW','.....\n.~~~.\n.~1~.\n.~~~.\n.....'),'Hall_Gap':('OWOW','.....\n.....\n.___.\n.___.\n.....'),'Hall_Beam':('OWOW','.....\n._._.\n._._.\n._._.\n.....'),
'Hall_Spikes':('OWOW','.....\n.^.^.\n.....\n.^^..\n.....'),'Hall_Climb':('OWOW','.aaa.\n.111.\n.222.\n.111.\n.aaa.'),'Hall_Slalom':('OWOW','.....\n.##..\n.....\n..##.\n.....'),'Hall_Flames':('OWOW','.....\n.f.f.\n.....\n..f..\n.....'),
}
SIZE={'Platform_1x1':(1,1,.5),'Platform_2x2':(2,2,.5),'Platform_3x1':(3,1,.5),'Platform_3x3':(3,3,.5),'Lift_2x2':(2,2,.5),'Crusher_3x2':(3,2,2),'Pusher_3x1':(3,1,2),'Gate_3x1':(3,1,2),
 'Props/Raft':(3,2,.5),'Props/Rolling_Log':(4,1,1),'Props/Mine_Cart':(3,3,.5),'Props/Boulder_Small':(2,2,2),'Props/Hazard_Bar':(3,1,1),'Props/Spike_Cube':(1,1,2),'Props/Fireball':(1,1,2),'Props/Buzz_Saw':(2,1,2),'Props/Danger_Orb':(1,1,1),'Props/Laser_Bar':(8,1,1),'Props/Stomper':(2,2,2),'Props/Pop_Spikes':(2,2,1),'Props/Mace':(1,1,4),'Props/Spike_Roller':(3,1,1),'Props/Swing_Axe':(3,1,4),'Props/Sweeper_Long':(11,1,1),
 'Props/Start_Pad':(3,3,.2),'Props/Finish_Arch':(3,1,3),'Props/Trophy':(2,2,2),'Props/Boost_Pad':(1,1,.2)}
RIDE={'Platform_1x1','Platform_2x2','Platform_3x1','Platform_3x3','Lift_2x2','Props/Raft','Props/Rolling_Log','Props/Mine_Cart'}
import math
def ease(x): return .5-.5*math.cos(2*math.pi*x)
def along(p,x):
    L=[math.dist(p[i],p[(i+1)%len(p)]) for i in range(len(p))]; s=(x%1)*sum(L)
    for i,l in enumerate(L):
        if s<=l: a,b=p[i],p[(i+1)%len(p)]; return a[0]+(b[0]-a[0])*s/l,a[1]+(b[1]-a[1])*s/l
        s-=l
    return p[0]
def at(m,t):
    """offset (x, y, z) and whether it can hurt you from the floor"""
    x=(t/m['T']+m['ph'])%1; k=m['k']
    if k in('slide','roll'): e=ease(x); return m['d'][0]*e,m['d'][1]*e,m['d'][2]*e
    if k=='crush': e=1-(x/.12)**2 if x<.12 else 0 if x<.34 else (x-.34)/.51 if x<.85 else 1; return 0,m['d'][1]*e,0
    if k=='loop': a=along(m['p'],x); return a[0],0,a[1]
    if k=='orbit': return math.cos(x*2*math.pi)*m['r'],0,math.sin(x*2*math.pi)*m['r']
    if k=='swing': a=math.sin(x*2*math.pi)*math.radians(m['a']); return 4*math.sin(a),4-4*math.cos(a),0
    if k=='pop': return 0,0 if x<.5 else 1,0
    return 0,0,0
def foot(R,pc,c,r,y,m,t):
    """the blocks of floor a hazard covers at time t while it is low enough to hit someone standing there"""
    w,d,h=SIZE[pc]; o=at(m,t); x0,z0=c+o[0],r+o[2]; low=y+o[1]
    if low>2.6 or (m['k']=='pop' and o[1]<.5): return set()
    if m['k']=='spin':
        a=t/m['T']*2*math.pi; cx,cz=c+w/2,r+d/2; return {(int(cx+math.cos(a)*q),int(cz+math.sin(a)*q)) for q in [i/2-w/2 for i in range(int(w)*2+1)]}
    return {(x,z) for x in range(math.floor(x0+.02),math.ceil(x0+w-.02)) for z in range(math.floor(z0+.02),math.ceil(z0+d-.02))}
HURT=lambda pc,m: bool(m) and pc not in RIDE
def zone(R):
    """every floor block a hazard can ever reach"""
    z=set()
    for pc,c,r,y,m in R['mv']:
        if HURT(pc,m) and m['k']!='spin':
            for i in range(160): z|=foot(R,pc,c,r,y,m,i/160*abs(m['T']))
    return z
def crowd(R):
    """the most and the average share of the walkable floor that hazards cover at once"""
    P=rows(R['plan']); fl={(x,z) for z in range(len(P)) for x in range(len(P[0])) if P[z][x] in '.x=123abc'}; s=[]
    for i in range(240):
        u=set()
        for pc,c,r,y,m in R['mv']:
            if HURT(pc,m): u|=foot(R,pc,c,r,y,m,i/8)
        s.append(len(u&fl)/len(fl))
    return max(s),sum(s)/len(s),len(fl)
def rows(p): return [r for r in p.strip('\n').split('\n')]
H={'.':1,'x':1,'=':1,'1':2,'2':3,'3':4,'a':1.5,'b':2.5,'c':3.5}
def solve(name,R):
    """can you get from every doorway to every other with a default jump? (7.2 studs high, 16 studs a second)"""
    P=rows(R['plan']); W,D=R['w']*5-2,R['h']*5-2; assert len(P)==D and all(len(r)==W for r in P),(name,[len(r) for r in P],len(P))
    S={(x,z):{H[P[z][x]]} for z in range(D) for x in range(W) if P[z][x] in H}; ride=[]
    for pc,c,r,y,m in R['mv']:
        if pc in RIDE:
            w,d,t=SIZE[pc]; cells=set(); n=24
            if m is None or m['k'] in('fall',): steps=[(0,0,0)]
            elif m['k']=='loop': N_=sum(int(math.dist(m['p'][i],m['p'][(i+1)%len(m['p'])])) for i in range(len(m['p']))); steps=[(a,0,b) for a,b in (along(m['p'],i/N_) for i in range(N_))]
            else: steps=[tuple(m['d'][a]*i/n for a in range(3)) for i in range(n+1)]
            for dx,dy,dz in steps:
                for a in range(w):
                    for b in range(d):
                        if abs(dx-round(dx))<1e-6 and abs(dz-round(dz))<1e-6 or m['k']!='slide': cells.add((c+a+round(dx),r+b+round(dz),round((y+t+dy)*2)/2))
            assert all(0<=x<W and 0<=z<D for x,z,_ in cells),(name,pc,'leaves the room'); ride.append(cells)
            for x,z,h in cells: S.setdefault((x,z),set()).add(h)
        elif m and m['k'] in('loop','orbit','swing'):
            for i in range(160): assert all(0<=x<W and 0<=z<D for x,z in foot(R,pc,c,r,y,m,i/160*abs(m['T']))),(name,pc,'leaves the room')
        elif m and 'd' in m:
            w,d,t=SIZE[pc]; assert 0<=min(c,c+m['d'][0]) and max(c,c+m['d'][0])+w<=W and 0<=min(r,r+m['d'][2]) and max(r,r+m['d'][2])+d<=D,(name,pc,'leaves the room')
    N=[(x,z,h) for (x,z),hs in S.items() for h in hs]; wall={(x,z) for z in range(D) for x in range(W) if P[z][x] in '#*'}
    def ok(a,b):
        dx,dz=abs(a[0]-b[0]),abs(a[1]-b[1]); g=((max(0,dx-1))**2+(max(0,dz-1))**2)**.5; up=b[2]-a[2]
        if not (g<=2.05 if up<=0 else g<=1.5 if up<=1 else g==0 if up<=2 else False): return False
        n=max(dx,dz)*2; return not any((round(a[0]+(b[0]-a[0])*i/n),round(a[1]+(b[1]-a[1])*i/n)) in wall for i in range(1,n)) if n>1 else True
    def flood(st):
        seen=set(st);Q=list(st); rd=[c for c in ride]
        while Q:
            a=Q.pop()
            for c in rd:
                if a in c:
                    for b in c:
                        if b not in seen: seen.add(b);Q.append(b)
            for b in N:
                if b not in seen and ok(a,b): seen.add(b);Q.append(b)
        return seen
    def door(s,i): return [(i*5+q,0 if s=='N' else D-1,1) if s in 'NS' else (0 if s=='W' else W-1,i*5+q,1) for q in range(3)]
    ds=[door(*d) for d in R['doors']]
    for d in ds: assert all(q in N for q in d),(name,'no landing at a doorway',d)
    for a in ds:
        s=flood(a)
        for b in ds: assert all(q in s for q in b),(name,'cannot be crossed')
    return len(N)
