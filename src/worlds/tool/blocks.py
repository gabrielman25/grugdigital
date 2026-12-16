"""The kit's blocks: whole 16 x 16 tiles with the kit's colour grade and nothing else done to them.
Only two things differ from the kit, both because alpha is not allowed: leaves have their holes painted in, and
glass panes are painted solid."""
import numpy as np, json, os
from PIL import Image
HERE=os.path.join(os.path.dirname(os.path.abspath(__file__)),'data')+'/'; A=np.asarray(Image.open(HERE+'atlas.png').convert('RGBA')).astype(np.float32)/255; LUM=np.array([.299,.587,.114],np.float32)
def grade(c,sat=1.22,vib=.65,con=1.1,lift=.84,warm=.04):
    l=(c*LUM).sum(-1,keepdims=True); s=c.max(-1,keepdims=True)-c.min(-1,keepdims=True)
    c=(c-l)*(con*sat*(1+vib)-con*sat*vib*sat*s)+(l*con+.5-.5*con)
    return np.clip(np.power(np.clip(c,0,1),lift)*(1+l*np.array([warm,warm*.4,-warm*.6],np.float32)),0,1)
def raw(i): r,c=divmod(i,16); return A[r*16:r*16+16,c*16:c*16+16].copy()
TILES={}   # id -> colour 16x16x3, mask
def tile(i,tint=None,fill=None):
    key=f'{i}{tint or ""}{fill or ""}'
    if key in TILES: return key
    t=raw(i) if isinstance(i,int) else np.asarray(Image.open(HERE+f'anim_{i}.png').convert('RGBA')).astype(np.float32)[:16]/255
    c=t[...,:3]*(np.array(tint,np.float32) if tint else 1); a=t[...,3]; m=a>.5
    if fill=='leaf':      # a hole: the colour of the leaves beside it, darker the deeper it is
        g=grade(np.clip(c,0,1)); g[~m]=0; W=m.astype(np.float32); acc=np.zeros_like(g); wt=np.zeros((16,16,1),np.float32)
        for dx in range(-2,3):
            for dy in range(-2,3): k=1/(1+dx*dx+dy*dy); acc+=np.roll(g,(dy,dx),(0,1))*k; wt+=np.roll(W,(dy,dx),(0,1))[...,None]*k
        nb=sum(np.roll(m,s,x).astype(int) for s,x in ((1,0),(-1,0),(1,1),(-1,1))); k=np.where(nb>=3,.86,np.where(nb>=1,.76,.68))[...,None]
        c=np.where(m[...,None],g,acc/np.maximum(wt,1e-6)*k); m=np.ones((16,16),bool)
    elif fill=='glass':   # a pane you can't see through: pale sky, two glints
        y,x=np.mgrid[0:16,0:16]; p=np.full((16,16,3),(.70,.86,.95),np.float32); d=(x+y)%16; p[(d==4)|(d==5)|(d==8)]=(.88,.96,1.)
        c=c*a[...,None]+p*(1-a[...,None]); c=grade(np.clip(c,0,1)); m=np.ones((16,16),bool)
    elif fill=='solid':   # a few stray clear pixels on the rim of a tile: the colour next to them
        c=c.copy()
        while not m.all():
            for s,x in ((1,0),(-1,0),(1,1),(-1,1)): r=np.roll(m,s,x)&~m; c[r]=np.roll(c,s,x)[r]; m=m|r
        c=grade(np.clip(c,0,1))
    else: c=grade(np.clip(c,0,1))
    TILES[key]=(c.astype(np.float32),m); return key
T=lambda x,y:y*16+x
B={}   # name -> dict(side, top, bottom, front, axis, emis, rough)
def add(n,side,top=None,bottom=None,front=None,log=False,emis=0.,rough=.46,**k):
    f=lambda i: None if i is None else tile(i,k.get('tint'),k.get('fill'))
    top=side if top is None else top; B[n]=dict(side=f(side),top=f(top),bottom=f(top if bottom is None else bottom),front=f(front),log=log,emis=emis,rough=rough)
for b in json.load(open(HERE+'extra.json')):
    _,k,_,s,t,bt,kind,tr,light,snd,_=b
    if kind=='cross': B[k]=dict(cross=tile(s),rough=.55,emis=0.); continue
    add(k,s,t,bt,log=k.endswith('_log') or k.endswith('_pillar'),emis=.75 if k in('sea_lantern','redstone_lamp') else 0.,fill='leaf' if kind=='leaves' else 'glass' if kind=='glass' else 'solid',rough={'wood':.48,'stone':.55,'cloth':.75,'sand':.65,'grass':.7,'gravel':.65,'glass':.25,'metal':.3}.get(snd,.5))
S=dict(fill='solid')
add('stone',T(1,0),rough=.55);add('cobblestone',T(0,1),rough=.55);add('mossy_cobblestone',T(4,2),rough=.6);add('gravel',T(3,1),rough=.65);add('sand',T(2,1),rough=.65);add('dirt',T(2,0),rough=.65)
add('diamond_ore',T(2,3),rough=.55);add('gold_ore',T(0,2),rough=.55);add('oak_planks',T(4,0));add('oak_log',T(4,1),T(5,1),log=True,rough=.55);add('bricks',T(7,0),rough=.5);add('bookshelf',T(3,2),T(4,0));add('white_wool',T(0,4),rough=.75);add('smooth_stone',T(5,0),T(6,0),rough=.45)
add('gold_block',T(7,2),T(7,1),T(7,3),rough=.3);add('iron_block',T(6,2),T(6,1),T(6,3),rough=.3);add('diamond_block',T(8,2),T(8,1),T(8,3),rough=.3);add('snow',T(2,4),rough=.5);add('netherrack',T(7,6),rough=.6);add('glowstone',T(9,6),emis=.8,rough=.45)
add('pumpkin',T(6,7),T(6,6),front=T(7,7));add('jack_o_lantern',T(6,7),T(6,6),front=T(8,7));add('furnace',T(13,2),T(3,9),front=T(12,2),rough=.5);add('lit_furnace',T(13,2),T(3,9),front=T(13,3),rough=.5)
add('crafting_table',T(12,3),T(11,2),T(4,0),front=T(12,3));add('chest',T(10,1),T(9,1),front=T(11,1));add('cactus',T(6,4),T(5,4),T(7,4),**S);add('glass',T(1,3),fill='glass',rough=.2)
add('grass_block',T(3,0),T(0,0),T(2,0),rough=.65)
def grass():   # the top is tinted, as the kit does; the side keeps its own green
    B['grass_block']['top']=tile(T(0,0),(.55,.78,.36))
grass()
add('oak_leaves',T(4,3),fill='leaf',tint=(.38,.65,.22),rough=.7);add('birch_leaves_green',T(4,3),fill='leaf',tint=(.52,.74,.28),rough=.7);add('blossom_leaves',T(4,3),fill='leaf',tint=(1.45,.92,1.12),rough=.7);add('autumn_leaves',T(4,3),fill='leaf',tint=(.95,.33,.16),rough=.7)
add('jungle_leaves',166,fill='leaf',tint=(.42,.78,.24),rough=.7)
add('water','water',fill='solid',rough=.12);add('lava','lava',fill='solid',emis=.7);add('torch',T(0,5));add('oak_door_top',T(1,5),fill='glass');add('oak_door_bottom',T(1,6),**S);add('iron_door_top',T(2,5),fill='glass');add('iron_door_bottom',T(2,6),**S)
for n,i in dict(dandelion=T(13,0),rose=T(12,0),red_mushroom=T(12,1),brown_mushroom=T(13,1),oak_sapling=T(15,0),tall_grass=T(13,5),short_grass=T(10,5),reeds=T(9,4),fire=T(15,1)).items(): B[n]=dict(cross=tile(i),rough=.55,emis=.9 if n=='fire' else 0.)
B['pumpkin']['front']=None;add('straw_block',321,322,log=True,rough=.75,tint=(1.16,1.0,.46));B['magma']['emis']=.4;add('danger',285,rough=.4,emis=.55);add('plasma',348,emis=.7,rough=.4);add('ice',T(3,4),fill='solid',rough=.15);add('soul_sand',T(8,6),rough=.7);add('obsidian',T(5,2),rough=.3);add('farmland',T(2,0),T(6,5),T(2,0),rough=.7);add('sponge',T(0,3),rough=.7);add('clay',T(8,4),rough=.6);None
for i in range(8):   # the kit's eight stages of wheat, standing as one solid tuft: the gaps between the stems are painted in darker green
    c,m=TILES[tile(88+i)]; c=c.copy(); sky=np.zeros_like(m)
    for x in range(16):
        r=np.nonzero(m[:,x])[0]
        if len(r): sky[r[0]:,x]=True
    h=sky&~m; c[~m]=0; W=m.astype(np.float32); acc=np.zeros_like(c); wt=np.zeros((16,16,1),np.float32)
    for dx in range(-2,3):
        for dy in range(-2,3): k=1/(1+dx*dx+dy*dy); acc+=np.roll(c,(dy,dx),(0,1))*k; wt+=np.roll(W,(dy,dx),(0,1))[...,None]*k
    c[h]=(acc/np.maximum(wt,1e-6)*.74)[h]; TILES[f'wheat{i}']=(c.astype(np.float32),sky); B[f'wheat{i}']=dict(cross=f'wheat{i}',rough=.6,emis=0.)
B['rail']=dict(cross=tile(T(0,8)),rough=.5,emis=0.);B['rail_curve']=dict(cross=tile(T(0,7)),rough=.5,emis=0.)
B['fern']['cross']=tile(200,(.55,.86,.36)); B['ladder']=dict(cross=tile(T(3,5)),rough=.5,emis=0.)
