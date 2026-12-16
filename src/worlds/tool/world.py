#!/usr/bin/env python3
"""Block Worlds: maps of themed zones, built from whole blocks, for Roblox and any other engine.

  world.py map  "Jungle, Temple, Pirate" [--scale big] [--spec my.json]    a map of zones, joined by gates
  world.py level "Volcano"                                                 an obstacle level with moving parts
  world.py building "Crypt" --size 2-6                                     rooms and halls
  world.py room Shop --theme Farm [--mat mid=bricks,floor=sand]            one room from a blank plan
  world.py kit "Jungle"                                                    every piece of a theme as one .glb (kit moving: platforms, saws, crushers)
  world.py themes | palette Jungle | blocks red | rooms | check my.json    short lists to pick from
"""
import sys,os,json,argparse,subprocess,time,gzip,base64,re,random
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
def need():
    try: import numpy,cv2,rectpack,PIL
    except ImportError: subprocess.run([sys.executable,'-m','pip','install','-q','--break-system-packages','numpy','opencv-python-headless','rectpack','pillow'],check=True)
need()
import numpy as np
from kitbake import collect,sheet,mesh
from bake import Build,PX
from blocks import B,TILES
from themes import Theme,resolve,palette,ABOUT,BUILTIN,check,tone,TH
from glb import kitglb,mapglb
KINDS=('Sections','Furnish','Borders','Zone','Walls')
SCALES=dict(small=(1,8,10),medium=(3,8,12),big=(6,10,14),huge=(12,12,18),massive=(20,14,22))
def bake(groups):
    """groups: [(sheet name, builds)]. Pieces share a sheet until it is too crowded to stay crisp."""
    todo=[(k,b,[collect(x) for x in b]) for k,b in groups if b]; done=[]; n={}; out={}
    while todo:
        k,b,C=todo.pop(0); S=sheet(C)
        if S['S']<4 and len(b)>1: h=(len(b)+1)//2; todo[:0]=[(k,b[:h],C[:h]),(k,b[h:],C[h:])]; continue
        if not S['S']: raise SystemExit(f'{b[0].name} uses too many different blocks for one texture sheet')
        done.append((k,b,C,S))
    for k,b,C,S in done:
        n[k]=n.get(k,0)+1; nm=k if sum(d[0]==k for d in done)==1 else f'{k}_{n[k]}'; P=[]
        for x,c in zip(b,C): m=mesh(c,S,x.centre); V=m['V']; lo,hi=V.min(0),V.max(0); P.append(dict(name=x.name,m=m,size=(hi-lo).round(3).tolist(),mid=((hi+lo)/2).round(3).tolist(),edges=getattr(x,'edges',None),kind=getattr(x,'kind',None),n=(getattr(x,'n',5) or 5)//5))
        out[nm]=dict(tex=S['tex'],pieces=P)
    return out
def load_specs(path):
    if not path: return {}
    q=json.load(open(path)); q=q if isinstance(q,list) else q.get('themes') or [q]; return {x['name']:{k:v for k,v in x.items() if k!='name'} for x in q}
def pick(args):
    specs=load_specs(args.spec); names=[x.strip() for x in (args.themes or '').split(',') if x.strip()] or list(specs); T=[]; by={}
    for n in names:
        if n.lower() in('any','random'): n=random.Random(args.seed*31+len(T)).choice([t for t in BUILTIN if t not in by] or BUILTIN)
        t,note=resolve(n,specs)
        if t.name not in by: by[t.name]=t; note and print('!',note)
        T.append(by[t.name])
    return T
def meta(th):
    """what the layout needs to know about each theme's pieces"""
    I=[];S=[];X=[]
    for k,t in enumerate(th):
        for b in t.get('Sections')+t.get('Furnish'): I.append(dict(name=b.name,k=k,cat=t.name,e=getattr(b,'edges',None),f=getattr(b,'kind',None)))
        o=dict(Low=[],Mid=[],High=[],Mark=[],Turn=[])
        for b in t.get('Borders'):
            q=o['Turn' if getattr(b,'turn',0) else 'Mark' if b.tier=='Landmark' else b.tier]; n=b.name[len(t.name)+1:]; q.insert(0,n) if b.tier=='Landmark' and getattr(b,'custom',0) else q.extend([n]*(3 if getattr(b,'custom',0) else 1))
        S.append(o); X.append([b.name[len(t.name)+1:] for b in t.get('Zone') if getattr(b,'custom',0)])
    return I,S,X
def gen(q): 
    r=subprocess.run(['node',HERE+'/gen.mjs'],input=json.dumps(q),capture_output=True,text=True)
    if r.returncode: raise SystemExit('layout failed (this needs Node 18 or newer): '+r.stderr[-600:])
    return json.loads(r.stdout)
def finish(args,title,th,P,baked,extra=None,moving=None):
    """write everything for a layout"""
    P['moving']=moving or []
    from out import top_view,luau,preview
    O=args.out or re.sub(r'\W+','_',title).strip('_'); os.makedirs(O+'/kits',exist_ok=True); L=[dict(o,src='b') for o in P['border']]+P['out']
    for t in th: open(f'{O}/kits/{t.name}.glb','wb').write(kitglb(t.name,baked[t.name]))
    open(O+'/map.glb','wb').write(mapglb(title,th,P,L,baked)); s=luau(title,th,P,L,baked,moving); open(O+'/Build in Studio.luau','w').write(s); len(s)>195000 and print('! The build script is longer than a Roblox script may be (200,000 characters). Import map.glb instead, or make two smaller maps.')
    json.dump(dict(title=title,seed=args.seed,unit='1 square = 15 studs; y in studs; r = quarter turns, counter-clockwise from above',themes=[t.name for t in th],zones=[dict(theme=th[z['t']].name,x=z['x'],z=z['z'],w=z['w'],h=z['h'],middle=z['hub'],clear=z.get('clear')) for z in P['zones']],gates=[[g['x'],g['z']] for g in P['gates']],pieces=[[th[o['t']].name+'_'+o['n'],o['x'],o['y'] if 'y' in o else 0,o['z'],o['r']] for o in L],moving=moving or []),open(O+'/map.json','w'),separators=(',',':'))
    img=top_view(th,P,L); img.save(O+'/top.png'); preview(title,th,P,L,baked,O+'/Preview.html'); write_notes(O)
    tri=sum(sz[0] for sz in [count(baked,th,o) for o in L]); kinds=len({(o['t'],o['n']) for o in L}); W=[z['w']*15 for z in P['zones']]
    print(f"{title}: {len(P['zones'])} zone{'s'*(len(P['zones'])>1)}, {P['tiles']} squares, {len(L)} pieces ({kinds} different), {tri:,} triangles, {min(W)} to {max(W)} studs a side"); print('in',O+'/:',', '.join(sorted(os.listdir(O)))); print('Look at top.png once to check it.')
def count(baked,th,o):
    n=th[o['t']].name+'_'+o['n']
    if not hasattr(count,'m'): count.m={p['name']:p['m']['tris'] for R in baked.values() for S in R.values() for p in S['pieces']}
    return (count.m[n],)
def write_notes(O): open(O+'/Credits.txt','w').write(open(HERE+'/Credits.txt').read())
def bake_used(th,L):
    used={t.name:{th[o['t']].name+'_'+o['n'] for o in L if o['t']==i} for i,t in enumerate(th)}; return used
def c_map(args):
    T=pick(args); n,lo,hi=SCALES[args.scale]
    if args.size: a=args.size.split('-'); lo,hi=int(a[0]),int(a[-1])
    if not 2<=lo<=hi<=40: raise SystemExit('--size is the side of a zone in squares, from 2 to 40, like 8-12')
    n=args.zones or max(n if args.scale!='medium' or not T else len(T),len(T)); th=list(dict.fromkeys(T)); left=[t for t in BUILTIN if t not in {x.name for x in th}]; random.Random(args.seed).shuffle(left)
    if not T: th=T=[Theme(x) for x in left[:min(n,20)]]
    order=[T[i%len(T)] for i in range(n)]; I,S,X=meta(th)
    P=gen(dict(cmd='world',seed=args.seed,want=[th.index(t) for t in order],min=lo,max=hi,themes=[t.name for t in th],int=I,sc=S,opt=dict(rooms=args.rooms,props=args.props,islands=args.islands,gates=args.locked,extra=X,like=[t.parts('Furnish') if t.spec else [t.name] for t in th])))
    L=P['border']+P['out']; used=bake_used(th,L); baked={t.name:bake([(k,[b for b in t.get(k) if b.name in used[t.name]]) for k in KINDS]) for t in th}; finish(args,args.name or 'Map of '+' and '.join([t.name.replace('_',' ') for t in th[:3]])+(' and more' if len(th)>3 else ''),th,P,baked)
def c_building(args):
    T=pick(args)[:1] or [Theme('House')]; a=(args.size or '2-4').split('-'); I,S,X=meta(T); P=gen(dict(cmd='building',seed=args.seed,want=[0],min=int(a[0]),max=int(a[-1]),themes=[T[0].name],int=I,sc=S)); used=bake_used(T,P['border']+P['out'])
    finish(args,args.name or T[0].name.replace('_',' ')+' building',T,P,{t.name:bake([(k,[b for b in t.get(k) if b.name in used[t.name]]) for k in KINDS]) for t in T})
def c_level(args):
    from make import props; from rooms import SIZE
    T=pick(args)[:1] or [Theme('Dungeon')]; t=T[0]; I,S,X=meta(T); O=t.get('Obstacles'); PR=props()
    LS=[dict(name=b.name,cat=t.name,k=0,e=b.edges,f=b.kind,**({'room':dict(w=b.room['w'],h=b.room['h'],doors=b.room['doors'])} if b.room else {})) for b in O]+I
    P=gen(dict(cmd='level',seed=args.seed,want=[0],themes=[t.name],int=I,sc=S,list=LS)); L=P['border']+P['out']; used={t.name+'_'+o['n'] for o in L}; by={b.name:b for b in O}; mv=[]
    import math
    for o in P['out']:
        b=by.get(t.name+'_'+o['n'])
        if not b or not b.room: continue
        for n,x,z,y,m in b.room['mv']:
            nm=('Props_'+n[6:]) if n.startswith('Props/') else t.name+'_'+n; key=n if n in SIZE else n; w,d=SIZE.get(n,(1,1))[:2]; px,pz=(x+1+w/2-b.room['w']*2.5)*3,(z+1+d/2-b.room['h']*2.5)*3; a=o['r']*math.pi/2
            mv.append(dict(name=nm,at=[round(o['x']*15+px*math.cos(a)+pz*math.sin(a),3),round(y*3,3),round(o['z']*15-px*math.sin(a)+pz*math.cos(a),3)],turn=o['r'],motion=m)); used.add(nm)
    G=[(k,[b for b in t.get(k) if b.name in used]) for k in KINDS if k!='Zone']+[('Obstacles',[b for b in O if b.name in used and b.kind!='mover']),('Moving',[b for b in O if b.name in used and b.kind=='mover']+[b for b in PR if b.name in used])]
    finish(args,args.name or t.name.replace('_',' ')+' level',T,P,{t.name:bake(G)},moving=mv)
def plans():
    R={}; n=None
    for l in open(HERE+'/templates.txt').read().split('\n'):
        if l.startswith('==='): n=l[3:].strip(); R[n]=[]
        elif n and l.strip(): R[n].append(l.rstrip('\n'))
    return R
SLOTS='floor floor2 low mid top glass light post step slab liquid rail accent accent2'.split()
BLANK=dict(floor='light_gray_concrete',floor2='white_concrete',low='gray_concrete',mid='light_gray_concrete',top='white_concrete',glass='white_stained_glass',light='sea_lantern',post='gray_concrete',step='white_concrete',slab='light_gray_concrete',liquid='water',rail='birch_planks',accent='gray_concrete',accent2='white_wool')
def most(f,k=0):
    from collections import Counter; c=Counter(f(x,z) for x in range(5) for z in range(5)).most_common(); return c[min(k,len(c)-1)][0]
def slots(t):
    """what a theme would make a blank room of"""
    from make import X; like=t.parts('Sections')[0] if t.spec else t.name; q,x=TH[like],X[like]; m=t.swaps() if t.spec else {}; f=lambda b:m.get(b,b); w=q['wall']
    return {k:f(v) for k,v in dict(floor=most(q['floor']['Plain']),floor2=most(q['floor']['Tiled'],1),low=w(1,1),mid=w(1,2),top=w(1,3),glass='glass',light=q['light'],post=q['post'],step=x['step'],slab=x['slab'],liquid=x['haz'],rail=x['rail'],accent=w(1,3),accent2=x['crush']).items()}
def build_room(name,plan,m):
    b=Build(name,''); H=len(plan); W=max(map(len,plan)); g=lambda x,z: plan[z][x] if 0<=z<H and 0<=x<len(plan[z]) else ' '
    for z in range(H):
        for x in range(W):
            c=g(x,z)
            if c in ' _': continue
            b.put(x,0,z,m['liquid'],'fluid') if c=='~' else b.put(x,0,z,m['floor2'] if c==',' else m['floor'])
            up=dict(W=('low','mid','top'),G=('low','glass','top'),w=('low',),P=('post',)*3,C=('accent',),B=('accent2',)).get(c)
            if c=='*': up=('low','light','top')
            if c=='L': up=('post','post','light')
            if c in '123': up=('step',)*int(c)
            if c in 'abc': up=('step',)*'abc'.index(c); b.put(x,1+len(up),z,m['slab'],'slab')
            for y,k in enumerate(up or ()): b.put(x,y+1,z,m[k])
            if c=='D': n=g(x-1,z) in 'DWG*' ; b.put(x,3,z,m['top'])
            if c=='T': b.put(x,1,z,m['slab'],'slab_t')
            if c=='F': b.put(x,1,z,m['rail'],'fence')
            if c=='R': b.put(x,1,z,m['accent2'],'carpet')
            if c=='^': b.put(x,1,z,'danger','fence','x')
            if c not in ' .,~_WGw*PCBL123abcDTFR^': raise SystemExit(f"'{c}' means nothing in a plan; see the top of templates.txt")
    b.centre=(W/2,H/2); b.ghost={}; b.edges=None; b.kind='room'; b.simple=True; b.n=5*max(1,round(max(W,H)/5)); return b
def c_room(args):
    from out import stills
    R=plans(); names=[x.strip() for x in args.themes.split(',')]; bs=[]; mats={}
    for a in (args.mat or '').split(','):
        if '=' in a:
            k,v=a.split('=',1)
            if k.strip() not in SLOTS: raise SystemExit(f"'{k}' is not a slot. Slots: {', '.join(SLOTS)}")
            mats[k.strip()]=check(v.strip())
    t,note=resolve(args.theme,load_specs(args.spec)) if args.theme else (None,None); note and print('!',note); m={**(slots(t) if t else BLANK),**mats}
    for n in (list(R) if names==['all'] else names):
        if os.path.exists(n): nm=os.path.splitext(os.path.basename(n))[0]; plan=[l.rstrip('\n') for l in open(n) if l.strip() and l[0] not in '#=']
        else:
            hit=[k for k in R if k.lower()==n.lower().replace(' ','_')]
            if not hit: raise SystemExit(f"No blank room '{n}'. They are: {', '.join(R)}. Or give a text file with your own plan.")
            nm,plan=hit[0],R[hit[0]]
        bs.append(build_room((t.name if t else 'Blank')+'_'+nm,plan,m))
    O=args.out or 'rooms'; os.makedirs(O,exist_ok=True); f=(t.name if t else 'Blank')+('_Rooms' if len(bs)>1 else '_'+bs[0].name.split('_',1)[1] if not t else bs[0].name[len(t.name):]); baked=bake([('Rooms',bs)]); open(f'{O}/{f}.glb','wb').write(kitglb(f,baked,gap=max(b.n for b in bs)*3+12)); stills(bs).save(f'{O}/{f}.png'); write_notes(O); print(f'{O}/{f}.glb, {O}/{f}.png:',', '.join(f"{p['name']} {p['size'][0]:g} x {p['size'][2]:g} studs" for S in baked.values() for p in S['pieces'])); print('made of',', '.join(f'{k}={v}' for k,v in m.items()))
def c_kit(args):
    if args.themes.lower() in('moving','props'): from make import props; args.themes=''; R=bake([('Moving',props())]); O=args.out or 'kits'; os.makedirs(O,exist_ok=True); open(O+'/Moving_Pieces.glb','wb').write(kitglb('Moving_Pieces',R)); print(O+'/Moving_Pieces.glb:',sum(len(S['pieces']) for S in R.values()),'pieces'); return
    for t in pick(args): O=args.out or 'kits'; os.makedirs(O,exist_ok=True); R=bake([(k,t.get(k)) for k in KINDS]+([('Obstacles',t.get('Obstacles'))] if args.obstacles else [])); open(f'{O}/{t.name}.glb','wb').write(kitglb(t.name,R)); write_notes(O); print(f"{O}/{t.name}.glb: {sum(len(S['pieces']) for S in R.values())} pieces, {len(R)} texture sheets")
def c_themes(args): print('\n'.join(f'{t}: {ABOUT[t]}' for t in BUILTIN)); from themes import WORDS; print('\nAlso understood, made on the spot: '+' '.join(sorted(WORDS)))
def c_palette(args):
    for t in (args.themes or '').split(','): t=resolve(t,{})[0]; print(t.name+':',', '.join(f"{n} ({'+'.join(k.lower() for k in u)})" for n,u in palette(t.name if t.name in BUILTIN else t.parts('Zone')[0])[:34]))
def c_blocks(args):
    from blocks import B; q=(args.themes or '').lower(); import colorsys; L=[]
    for n in sorted(B):
        c=TILES[B[n].get('side') or B[n]['cross']][0].mean((0,1)); h='#%02x%02x%02x'%tuple(int(v*255) for v in c)
        if not q or q in n: L.append(f"{n}{'*' if 'cross' in B[n] else ''} {h}")
    print(', '.join(L)); print('* = a plant: stands on a block, never used as one')
def c_rooms(args): [print(f"{n}: {max(map(len,p))} x {len(p)} blocks") for n,p in plans().items()]; print('Slots:',', '.join(SLOTS))
def c_check(args):
    for n,q in load_specs(args.themes).items():
        t=Theme(n,q); k={x:len(t.get(x)) for x in KINDS}; print(f"{t.name}: ok, {sum(k.values())} pieces, {sum(getattr(b,'custom',0) for x in KINDS for b in t.get(x))} of its own"); m=t.swaps(); m and print('  '+', '.join(f'{a}>{b}' for a,b in sorted(m.items(),key=lambda v:-t.uses.get(v[0],0))[:16]))
        from out import stills; O=args.out or '.'; os.makedirs(O,exist_ok=True); bs=[b for x in ('Borders','Zone','Walls','Furnish') for b in t.get(x) if not getattr(b,'turn',0) and (x!='Zone' or not b.name.endswith(('Path_T','Path_Cross','Path_Corner','Path_End','Detail_2','Coin_Pile','Crates')))]; stills(sorted(bs,key=lambda b:not getattr(b,'custom',0))[:40]).save(f'{O}/{t.name}.png'); print(f'  {O}/{t.name}.png shows its pieces')
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__,formatter_class=argparse.RawDescriptionHelpFormatter); p.add_argument('cmd',choices='map level building room kit themes palette blocks rooms check'.split()); p.add_argument('themes',nargs='?',default='')
    a=p.add_argument; a('--scale',choices=list(SCALES),default='medium',help='small 1 zone, medium one zone a theme, big 6, huge 12, massive 20'); a('--zones',type=int); a('--size',help='side of a zone in squares of 15 studs, like 8-12'); a('--seed',type=int,default=None); a('--spec',help='a .json with new themes'); a('--out'); a('--name')
    a('--rooms',type=float,default=1,help='0 none, 1 normal, 2 many'); a('--props',type=float,default=1); a('--islands',type=float,default=1); a('--locked',action='store_true',help='close every gate with a barrier'); a('--theme',help='for room'); a('--mat',help='for room: slot=block,slot=block'); a('--obstacles',action='store_true',help='for kit: add the obstacle rooms')
    args=p.parse_args(); args.seed=args.seed if args.seed is not None else random.randrange(1,99999); t0=time.time(); globals()['c_'+args.cmd](args)
    if args.cmd in('map','level','building'): print(f'seed {args.seed}, {time.time()-t0:.0f}s')
