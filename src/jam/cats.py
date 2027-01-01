# the jam page's "what's inside" tiles: three real models a tile, on one flat colour each
from PIL import Image
import json
P='/home/user/grugdigital/asset-studio/pics/'; D='/home/user/grugdigital/asmongold-game-jam/pics/'
st=json.load(open('/home/user/grugdigital/asset-studio/stock.json'))['kinds']; c=json.load(open('/home/user/grugdigital/asset-studio/catalog.json'))['kinds']
G={}
for k in c: G.setdefault(k['group'],[]).append(k['id'])
def spr(k,i,w):
    im=Image.open(P+k+'.webp').convert('RGBA'); cw=im.width//6; ch=300 if cw==480 else 320
    t=im.crop((i%6*cw,i//6*ch,i%6*cw+cw,i//6*ch+ch)); b=t.getchannel('A').point(lambda v:255 if v>150 else 0).getbbox(); s=w/max(b[2]-b[0],(b[3]-b[1])*1.1); return t.resize((round(t.width*s),round(t.height*s)),Image.LANCZOS),[round(v*s) for v in b]
T={'weapons':('#7A1F3D',[('roundshield',4,300),('greatsword',5,330),('magicsword',5,300)],['Swords','Shields']),
 'creatures':('#1F6B4F',[('monsterpuffer',18,210),('monstertoad',1,250),('monsterpelican',8,230)],['Monsters','Roblox Pets','Cats']),
 'treasure':('#3B1D8F',[('crown',3,200),('chest',5,290),('potion',11,190)],['Treasure','Potions','Gems and crystals','Keys and locks','Dungeon and temple']),
 'nature':('#1E5A8A',[('plmaple',7,250),('trcrystals',7,230),('plsunflower',0,250)],['Trees','Fruit trees','Flowers','Leafy plants','Vegetable garden','Farm crops','Terrain','Rocks and ores','Landscapes']),
 'home':('#8A4B14',[('sofa',4,300),('bookshelf',22,230),('ftablelamp',2,190)],['Furniture','Doors','Lights','Fixtures','Kitchen and bathroom','Outdoors','Rooms']),
 'food':('#A3321F',[('mburger',0,250),('dshake',13,230),('mpizza',2,250)],['Food','Drinks','Fruit and vegetables','Groceries','Bakery','Frozen food','Dairy and eggs','Meat and deli'])}
for n,(col,ms,gs) in T.items():
    W=Image.new('RGB',(700,480),col)
    for (k,i,w),cx in zip([ms[0],ms[2],ms[1]],(165,535,350)):
        t,b=spr(k,min(i,len(st[k]['rows'])-1),w*1.3); W.paste(t,(cx-(b[0]+b[2])//2,425-b[3]+(20 if cx==350 else 0)),t)
    W.save(D+f'in-{n}.webp',quality=86); print(n,sum(len(st[x]['rows']) for g in gs for x in G[g] if x in st))
a=[Image.open(D+f'in-{n}.webp') for n in T]; W=Image.new('RGB',(2100,960))
for i,x in enumerate(a): W.paste(x,(i%3*700,i//3*480))
W.resize((1400,640)).save('in.jpg')
