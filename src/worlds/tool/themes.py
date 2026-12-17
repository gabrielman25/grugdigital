"""Themes: the twenty built in, and new ones made on the spot from a short spec.
A spec borrows its shapes from built-in themes and changes what they are made of, then adds a few pieces of its own."""
import numpy as np, difflib, json, os
from blocks import B,TILES
from bake import Build
from pieces import TH
from borders import ground4,P as Square
from kit import Z,WALL,MAKE,KINDS,FLOOR
BUILTIN=list(TH)
ABOUT=dict(Dungeon='grey stone, pines, snowy peaks, watchtower',Temple='sandstone, mesas, pyramid, obelisks',House='cosy wood, green hills, oaks, windmill',Crypt='black brick, graves, dead trees, cathedral',Sunken='teal ruins, coral, sea stacks',Palace='white and purple castle, hedges, keep',
 Factory='concrete and orange, chimneys, tanks, containers',Frost='snow, ice spikes, white mountains',Jungle='mossy stone, giant trees, lost temple',Space='white and blue tech, skyscrapers',Candy='pink, lollipops, cake hills',Volcano='black rock, lava, craters',
 Western='saloon wood, red desert, cactus, fort',Farm='red barns, silos, wheat, hay',Sakura='red and white pagodas, blossom, bamboo',Pirate='ship planks, palms, lighthouse, ship',Mushroom='giant mushrooms, moss',Crystal='purple and cyan gems, geode',Haunted='purple and orange, pumpkins, mansion',Cloud='white clouds, gold columns, rainbow')
# ---------------------------------------------------------------- words people use -> a close built-in theme, and colours to push it there
WORDS={}
def w(names,like,*cols,**k): [WORDS.__setitem__(n,dict(like=like,**({'colors':list(cols)} if cols else {}),**k)) for n in names.split()]
w('city town urban modern downtown future futuristic tech scifi robot','Space'); w('neon cyber cyberpunk arcade disco synthwave vaporwave club','Space','#14101f','#2a1c4a','#ff2fa8','#18e0ff')
w('school office hospital mall airport lab laboratory bank museum','Space','#f2efe6','#c9b48a','#4a7fb5','#d9d9d9'); w('prison jail military army bunker base','Factory','#5d6650','#3d4438','#8a8f7a','#c9c4a8')
w('toy toys playroom lego nursery kids playground','Candy','#e23b3b','#ffd23a','#3a86ff','#57c84d'); w('circus carnival fair themepark amusement clown','Candy','#e02b2b','#fff6e0','#ffc928','#2f6fd0')
w('christmas xmas winter holiday santa north pole','Frost','#f4fbff','#d42a2a','#2f8f3e','#ffd65a'); w('snow ice arctic tundra glacier mountain mountains ski','Frost')
w('ocean sea underwater reef atlantis aquarium coral mermaid','Sunken'); w('beach island tropical summer ship boat','Pirate'); w('desert egypt egyptian pharaoh sand sahara pyramid savanna safari','Temple')
w('mars moon alien galaxy planet','Volcano','#b4472a','#7a2d1e','#d98a4e','#3a2a2a'); w('void shadow dark abyss','Crystal','#15101c','#2b1a3d','#5a2d82','#0a0a0e')
w('forest woods nature garden park meadow spring','House'); w('autumn fall harvest thanksgiving','House','#b5541c','#8a5a2b','#e0a030','#6b3a1e',leaves='autumn_leaves'); w('swamp bog marsh mud','Mushroom','#4f5b34','#6b5a3a','#7d8f3f','#3a3f2a')
w('cave mine mining underground quarry','Dungeon'); w('medieval castle knight kingdom royal king queen','Palace'); w('fantasy magic wizard fairy enchanted elf','Mushroom','#6a4fb3','#e7dcf7','#3fb8a8','#f0c04a')
w('heaven sky angel olympus greek roman','Cloud'); w('hell lava fire inferno demon nether magma','Volcano'); w('halloween spooky ghost horror witch vampire zombie graveyard monster','Haunted')
w('japan japanese ninja samurai china chinese asian anime cherry blossom dojo','Sakura'); w('cowboy wild west canyon gold goldrush ranch','Western'); w('barn village country crops','Farm')
w('toxic radioactive sewer slime acid nuclear waste','Factory','#3b4a2e','#7ed321','#c7f24a','#4a4a4a'); w('steampunk clockwork gear gears brass','Factory','#8a5a2b','#c98a3a','#5b3a24','#d9b36a')
w('food kitchen pizza burger restaurant bakery diner','Candy','#e8b04a','#c0392b','#fff1d0','#6ab04c'); w('fruit banana tropicalfruit juice','Candy','#ffd93a','#ff7a3a','#7ed957','#fff3c4'); w('honey bee bees hive','Mushroom','#f2b21b','#c97f12','#ffe08a','#5a3a14')
w('dinosaur dino prehistoric jurassic ancient','Jungle'); w('gem gems jewel diamond amethyst cavern ice-cave','Crystal'); w('valentine valentines love heart hearts pink','Candy','#ff6fa5','#fff0f5','#d6336c','#ffb3cc')
w('rainbow unicorn pastel','Cloud','#ffb3c7','#b3e5ff','#fff3b0','#d1b3ff'); w('gold rich money treasure luxury casino vegas','Palace','#8a1420','#f2c230','#1c1a1a','#fff4d6'); w('sports stadium gym soccer football','Space','#2f9e44','#ffffff','#e03131','#343a40')
w('rust ruins abandoned apocalypse wasteland post','Factory','#8a4b2b','#6d6459','#b08a5a','#4a423a'); w('storm rain thunder','Dungeon','#3c4a5a','#5a6b80','#8fa3b8','#e8d44a')
# ---------------------------------------------------------------- colours
def lab(c):
    c=np.asarray(c,float); c=np.where(c>.04045,((c+.055)/1.055)**2.4,c/12.92); x=np.array([[.4124,.3576,.1805],[.2126,.7152,.0722],[.0193,.1192,.9505]])@c/np.array([.9505,1,1.089]); f=np.where(x>.008856,np.cbrt(x),7.787*x+16/116); return np.array([116*f[1]-16,500*(f[0]-f[1]),200*(f[1]-f[2])])
tone={k:lab(TILES[v['side']][0].mean((0,1))) for k,v in B.items() if 'side' in v}
KEEP={'danger','plasma','lava','water','magma','chest','furnace','lit_furnace','crafting_table','note_block','bookshelf','tnt','gold_block','jack_o_lantern','pumpkin','cactus','farmland','slime_block','ladder','oak_door_top','oak_door_bottom','iron_door_top','iron_door_bottom','torch','iron_block'}
def family(n):
    for s in ('stained_glass','glazed_terracotta','concrete_powder','concrete','terracotta','wool','planks','log','leaves','coral_block','_ore'):
        if n.endswith(s): return s
    return 'glass' if n=='glass' else 'rock'
PAINT=[n for n in tone if family(n) in('concrete','concrete_powder','terracotta','wool','planks','rock','log') and B[n]['emis']==0 and n not in KEEP and not n.startswith('straw') and n not in('sponge','wet_sponge','redstone_block','lapis_block','emerald_block','diamond_block','coal_block','chiseled_sandstone')]
def recolour(uses,cols):
    """uses: block -> how often. Light blocks go to light colours and dark to dark, so the shapes still read."""
    P_=sorted((lab([int(c.lstrip('#')[i:i+2],16)/255 for i in (0,2,4)]) for c in cols),key=lambda v:v[0]); out={}; taken={}
    src=sorted((n for n in uses if n in tone and n not in KEEP and B[n]['emis']==0 and family(n) not in('leaves','_ore','coral_block')),key=lambda n:tone[n][0]); tot=sum(uses[n] for n in src) or 1; cum=0
    for n in src:
        q=(cum+uses[n]/2)/tot; cum+=uses[n]; i=min(len(P_)-1,int(q*len(P_))); want=P_[i]; f=family(n)
        pool=[k for k in tone if family(k)=='stained_glass'] if f in('stained_glass','glass') else PAINT; d=lambda k: np.linalg.norm((tone[k]-want)*(.7,1,1))+(0 if family(k)==f else 5 if family(k) in('concrete','terracotta','wool','concrete_powder') else 9)+9*taken.get((i,k),0)
        k=min(pool,key=d); taken[i,k]=taken.get((i,k),0)+1; out[n]=k
    return out
def close(n):
    """a block much like this one, but not quite"""
    if n not in tone: return n
    return min((k for k in PAINT if k!=n and family(k) not in('planks','log')),key=lambda k:abs(np.linalg.norm(tone[k]-tone[n])-7))
# ---------------------------------------------------------------- custom pieces, drawn as layers of characters
def check(n):
    if n in B: return n
    raise SystemExit(f"No block called '{n}'. Close: {', '.join(difflib.get_close_matches(n,B,5,.4)) or 'run: world.py blocks'}")
def cellspec(s): a=(s.split(':')+['','','',''])[:4]; return check(a[0]),a[1] or 'cube',a[2] or 's',a[3] or 'y'
def drawn(name,q,g,g2):
    kind=q.get('kind','prop'); n={'landmark':10,'scenery':5}.get(kind); leg={k:cellspec(v) for k,v in q['legend'].items()}; b=Square(name,n or 5); b.H={}; y0=0
    if n: ground4(b,g,g2); y0=4
    for y,layer in enumerate(q['layers']):
        for z,row in enumerate(layer.split('/') if isinstance(layer,str) else layer):
            for x,ch in enumerate(row):
                if ch in '. ': continue
                if ch not in leg: raise SystemExit(f"{name}: '{ch}' is not in its legend")
                if max(x,z)>=(n or (3 if kind in('wall','centre') else 5)): raise SystemExit(f"{name}: a {kind} piece must fit in {(n or (3 if kind in('wall','centre') else 5))} x {(n or (3 if kind in('wall','centre') else 5))} blocks")
                b.at(x,y+y0,z,*leg[ch])
    h=max(c[1] for c in b.c)+1
    if n and h>20: raise SystemExit(f'{name}: {h} blocks tall with its ground; the zone wall is 20, so use at most 16 layers')
    b.simple=True; b.ghost={}; b.edges=None; b.kind=kind if not n else None; b.n=n or 5; xs=[c[0] for c in b.c]; zs=[c[2] for c in b.c]
    b.centre=(n/2,n/2) if n else (1.5,1.5) if kind in('wall','centre') else ((min(xs)+max(xs)+1)/2,(min(zs)+max(zs)+1)/2); b.tier='Landmark' if kind=='landmark' else q.get('tier','Low') if n else None; return b
# ---------------------------------------------------------------- one theme, as lists of builds
class Theme:
    def __init__(s,name,spec=None): s.name=name.replace(' ','_'); s.spec=spec or {}; s.built={}; s.map=None
    def parts(s,kind):
        q=s.spec; like=q.get('like','House'); v=q.get(dict(Rooms='rooms',Furnish='furnish',Scenery='scenery',Ground='zone',Walls='zone',Pools='rooms',Standing='rooms')[kind],like); v=v if isinstance(v,list) else [v]
        bad=[t for t in v if t not in TH]
        if bad: raise SystemExit(f"{s.name}: '{bad[0]}' is not a built-in theme to borrow from. They are: {', '.join(BUILTIN)}")
        return v
    def raw(s,kind,t): return MAKE[kind](t)
    def get(s,kind):
        if kind in s.built: return s.built[kind]
        if s.name in TH and not s.spec: out=s.raw(kind,s.name)
        else:
            P_=s.parts(kind); sets=[s.raw(kind,t) for t in P_]; out=[]
            if len(sets)==1 or kind not in('Scenery','Furnish'): out=[(b,P_[0]) for b in sets[0]]
            elif kind=='Scenery':
                for i,b in enumerate(sets[0]): j=i%len(sets); out.append((sets[j][i],P_[j]))
            else: out=[(sets[i%len(sets)][i],P_[i%len(sets)]) for i in range(len(sets[0]))]
            for b,t in out: b.name=s.name+b.name[len(t):]
            out=[b for b,_ in out]; m=s.swaps(); calm={}
            if s.spec.get('colors') and kind in('Ground','Rooms','Pools'):   # the second block of a floor stays close to the first, so patches read as wear and not as a pattern
                q=FLOOR[P_[0]]; main,two=(s.spec.get('ground',{}).get('g') or m.get(Z[P_[0]]['g'],Z[P_[0]]['g']),q['n']) if kind=='Ground' else (m.get(q['a'],q['a']),q['b']); calm={two:close(main)}
            for b in out:
                for d in (b.c,getattr(b,'ghost',{})):
                    for c,v in list(d.items()):
                        n=calm.get(v[0]) if c[1]==0 else None; n=n or m.get(v[0]); 
                        if n and ('cross' in B[n])==('cross' in B[v[0]]): d[c]=(n,*v[1:])
            t0=s.parts('Ground')[0]; roles={**{Z[t0][k]:check(v) for k,v in s.spec.get('ground',{}).items() if k in Z[t0]}} if kind=='Ground' else dict(zip(WALL[t0],map(check,s.spec['wall']))) if kind=='Walls' and s.spec.get('wall') else {}
            if roles:
                roles={m.get(a,a):b for a,b in roles.items()}
                for b in out:
                    if 1:
                        for d in (b.c,b.ghost):
                            for c,v in list(d.items()):
                                if v[0] in roles: d[c]=(roles[v[0]],*v[1:])
            g=s.spec.get('ground',{}).get('g') or m.get(Z[s.parts('Ground')[0]]['g'],Z[s.parts('Ground')[0]]['g']); g2={'grass_block':'dirt','snow':'snow'}.get(g,g)
            for q in s.spec.get('pieces',[]):
                k=q.get('kind','prop')
                if {'prop':'Furnish','scenery':'Scenery','landmark':'Scenery','wall':'Furnish','centre':'Furnish'}.get(k)!=kind: continue
                nm=q['name'].replace(' ','_'); b=drawn(f"{s.name}_{'Border_' if kind=='Scenery' else ''}{nm}",q,g,g2); b.custom=True; b.outdoors=k=='prop'; b.w=b.d=b.n; out.append(b)
        s.built[kind]=out; return out
    def meta(s):
        """what the layout needs to know about the theme's pieces"""
        n=len(s.name)+1; o=dict(name=s.name,Low=[],Mid=[],High=[],Mark=[],Turn=[]); 
        o['feature']=next(b.name[n:] for b in s.get('Rooms') if b.kind=='room' and b.name[n:].startswith('Wall_') and not b.name[n:].startswith('Wall_Light') and not getattr(b,'turn',0))
        for b in s.get('Scenery'):
            q=o['Turn' if getattr(b,'turn',0) else 'Mark' if b.tier=='Landmark' else b.tier]; q.insert(0,b.name[n:]) if b.tier=='Landmark' and getattr(b,'custom',0) else q.extend([b.name[n:]]*(3 if getattr(b,'custom',0) else 1))
        o['furn']=[dict(n=b.name[n:],k=b.kind,o=int(getattr(b,'outdoors',0))) for b in s.get('Furnish') for _ in range(2 if getattr(b,'custom',0) else 1)]; return o
    def swaps(s):
        if s.map is not None: return s.map
        m={}; q=s.spec; uses={}
        for k in KINDS:
            for t in dict.fromkeys(s.parts(k)):
                for b in s.raw(k,t):
                    for v in b.c.values(): uses[v[0]]=uses.get(v[0],0)+1
        s.uses=uses
        if q.get('colors'): m=recolour(uses,q['colors'])
        if q.get('leaves'): m.update({n:check(q['leaves']) for n in uses if n.endswith('_leaves') or 'leaves' in n})
        for role,n in q.get('ground',{}).items():   # g ground, g2 patches, p path, e path edge
            if role not in('g','g2','p','e'): raise SystemExit(f"{s.name}: ground takes g, g2, p and e")
        for a,b in q.get('swap',{}).items(): m[check(a)]=check(b)
        s.map=m; return m
def palette(t):
    u={}
    for k in KINDS:
        for b in Theme(t).raw(k,t):
            for v in b.c.values(): u.setdefault(v[0],{}).setdefault(k,0); u[v[0]][k]+=1
    return sorted(u.items(),key=lambda q:-sum(q[1].values()))
def resolve(text,specs):
    """a theme from whatever the person called it"""
    k=text.strip(); 
    for n,q in specs.items():
        if n.lower()==k.lower(): return Theme(n,q),None
    for t in BUILTIN:
        if t.lower()==k.lower().replace(' ','_'): return Theme(t),None
    hits=[WORDS[x] for x in k.lower().replace('-',' ').replace('_',' ').split() if x in WORDS]+[dict(like=t) for x in k.lower().split() for t in BUILTIN if t.lower()==x or t.lower()+'s'==x]
    name='_'.join(x.capitalize() for x in k.replace('-',' ').split())
    if hits:
        q=dict(hits[0])
        for o in hits[1:]:
            if o['like']!=q['like']: q.setdefault('furnish',o['like']); q['scenery']=[q['like'],o['like']]
            q.setdefault('colors',o.get('colors')) if o.get('colors') else 0
        if set(q)=={'like'} and len(k.split())==1: return Theme(name,q),f"{name}: no such theme, so it uses {q['like']}'s shapes as they are"
        return Theme(name,q),f"{name}: made from {json.dumps(q)}"
    h=sum(map(ord,k)); like=BUILTIN[h%len(BUILTIN)]; import colorsys
    cols=['#%02x%02x%02x'%tuple(int(v*255) for v in colorsys.hsv_to_rgb(((h*37)%360)/360+d,s_,v_)) for d,s_,v_ in ((0,.55,.35),(0,.5,.6),(.08,.35,.85),(.5,.6,.8))]
    return Theme(name,dict(like=like,colors=cols)),f"{name}: NOT RECOGNISED, guessed {like} with made-up colours. Write it a spec (see themes.md) so it looks like what it is"
