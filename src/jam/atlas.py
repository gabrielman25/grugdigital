# the unlocked page's models: one real PS1 model per kind, groups taking turns, so any stretch of the sheet is varied
from PIL import Image
import json,os,numpy as np
from multiprocessing import Pool
R='/home/user/grugdigital/'; P=R+'asset-studio/pics/'; OUT=R+'asmongold-game-jam/unlocked/'
c=json.load(open(R+'asset-studio/catalog.json'))['kinds']; st=json.load(open(R+'asset-studio/stock.json'))['kinds']
SKIP=set('artcanvas artplinth elf goblin orc devil toonwoman toonman toonorc arttube artunfinished potteryunfired aquatweezers aquascissors aquaspatula trmounds trhill trdune trbank ottoman fvent foutlet wpawnsign wpostsign wrepairsign wlaundromatsign artpainting poster pictureframe deskframe humaneveryday humanmedieval kitleaflet kitdecals knitpattern'.split())
BIG={'Rooms':9,'Landscapes':8,'Monsters':21,'Swords':9,'Shields':7,'Treasure':9,'Gems and crystals':4,'Potions':1,'Groceries':3,'Household':2,'Pharmacy':1,'Hardware':1,'Pets':1,'Electronics':2,'Dairy and eggs':2,'Meat and deli':1,'Frozen food':3,'Terrain':3,'Fixtures':9,'Kitchen and bathroom':8,'Vegetable garden':10,'Pottery':8,'Model kits':9,'Aquariums':8,'Sewing and knitting':8,'Art supplies':8,'Drinks':9,'Flowers':4,'Cats':8,'Roblox Pets':12,'Food':12,'Furniture':14,'Doors':9,'Trees':8,'Rocks and ores':8,'Dungeon and temple':6,'Computers':5,'Game room':4,'Fantasy people':4,'Cartoony':3}
g={}
for k in c:
    if k['id'] in SKIP or not os.path.exists(P+k['id']+'.webp') or k['id'] not in st: continue
    g.setdefault(k['group'],[]).append(k['id'])
from PIL import ImageDraw,ImageChops
def rnd(t):
    if t.getpixel((1,1))[3]<250 or t.getpixel((t.width-2,t.height-2))[3]<250: return t
    m=Image.new('L',(t.width*4,t.height*4),0); ImageDraw.Draw(m).rounded_rectangle((0,0,m.width-1,m.height-1),44,fill=255); t.putalpha(m.resize(t.size,Image.LANCZOS)); return t
def feather(t,n=14):
    a=np.asarray(t).copy().astype(float); h,w=a.shape[:2]; y,x=np.mgrid[:h,:w]; e=np.minimum(np.minimum(x,w-1-x),np.minimum(y,h-1-y))/n; dark=(a[...,:3].max(2)<40)&(a[...,3]<235); a[...,3]=np.where(dark,a[...,3]*np.clip(e,0,1)*.8,a[...,3]); return Image.fromarray(a.astype('uint8'),'RGBA')
HUE=[215,0,130,275,50,175,330,25]
NAT={'Trees':110,'Fruit trees':110,'Vegetable garden':110,'Farm crops':90,'Leafy plants':110,'Rooms':None,'Landscapes':None,'Food':None}
GR={k['id']:k['group'] for k in c}
import colorsys,math
def best(a):
    n0,k=a; tg=NAT.get(GR[k],HUE[n0%8])
    im=Image.open(P+k+'.webp').convert('RGBA'); cw=im.width//6; ch=300 if cw==480 else 320; n=min(len(st[k]['rows']),6*(im.height//ch)); b=(-1,0)
    cut=lambda i: im.crop((i%6*cw,i//6*ch,i%6*cw+cw,i//6*ch+ch))
    for i in range(min(n,24)):
        t=cut(i).resize((50,40)); a=np.asarray(t,float); m=a[...,3]>120
        if m.sum()<60: continue
        rgb=a[m][:,:3]; sat=(rgb.max(1)-rgb.min(1)).mean(); h,_,_=colorsys.rgb_to_hsv(*(rgb.mean(0)/255)); s=.45*min(sat,110)+.25*rgb.mean()+.02*m.sum()+(0 if tg is None else 70*math.cos(math.radians(h*360-tg)))
        b=max(b,(s,i))
    i=b[1]; t=cut(i); t.thumbnail((150,120),Image.LANCZOS); card=t.getpixel((1,1))[3]>=250; t=rnd(t) if card else feather(t); o=Image.new('RGBA',(150,120),(0,0,0,0)); o.alpha_composite(t,((150-t.width)//2,(120-t.height)//2)); return k,im.size,i,o
if __name__=='__main__':
    order=[]; pools={a:v[:BIG.get(a,6)] for a,v in g.items()}
    lead=['Swords','Monsters','Food','Rooms','Trees','Treasure','Shields','Cats','Furniture','Potions','Landscapes','Doors','Fantasy people','Gems and crystals','Roblox Pets','Computers','Rocks and ores','Dungeon and temple','Game room','Cartoony']
    lead=[a for a in lead if a in pools]; names=lead+[a for a in pools if a not in lead]
    while len(order)<288 and any(pools.values()):
        for a in names:
            if pools[a] and len(order)<288: order.append(pools[a].pop(0))
    with Pool(4) as p: got=p.map(best,list(enumerate(order)),chunksize=4)
    print(len(got),{s for _,s,_,_ in got if s[0]!=2400})
    json.dump([(k,i) for k,_,i,_ in got],open('/tmp/w/u/order.json','w'))
    W=Image.new('RGBA',(18*150,16*120),(0,0,0,0))
    for n,(_,_,_,t) in enumerate(got): W.alpha_composite(t,(n%18*150,n//18*120))
    W.save('/tmp/w/u/all.png'); b=Image.new('RGBA',W.size,(22,24,42,255)); b.alpha_composite(W); b.convert('RGB').resize((1800,1280)).save('/tmp/w/u/look.jpg')
