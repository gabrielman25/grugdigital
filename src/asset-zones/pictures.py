"""The pictures of the home page's Asset Studio buttons (static/grug/zones/): our own PS1 style models, cut from the studio's cards (asset-studio/pics), on brand kit colours.
Run from the repo's root: python3 src/asset-zones/pictures.py . static/grug/zones"""
import sys,os,numpy as np
from PIL import Image
R=sys.argv[1]; P=R+'/asset-studio/pics/'; O=sys.argv[2]+'/'; os.makedirs(O,exist_ok=True)
C=dict(orange='#EF5023',purple='#6C00FF',teal='#4FD8C4',blue='#2F4BE0',green='#2C7D46',pink='#FF8FC2',lime='#9BE338',yellow='#FFC833',ink='#1F1A17')
S=2
def cell(k,i):
    im=Image.open(P+k+'.webp').convert('RGBA'); ch=500 if k.startswith('toon') else 320; x,y=i%6,i//6; c=im.crop((x*400,y*ch,x*400+400,y*ch+ch))
    if k.startswith(('room','land')): return c
    a=np.array(c).astype(float); h,w=a.shape[:2]; yy,xx=np.mgrid[:h,:w]; d=np.minimum(np.minimum(xx,w-1-xx),np.minimum(yy,h-1-yy)); f=np.clip(d/46,0,1); f=f*f*(3-2*f)
    al=a[...,3]; a[...,3]=np.where(al>200,al,al*f*.8); return Image.fromarray(a.astype('uint8'))
def put(bg,k,i,cx,foot,h,flip=0,rot=0):
    c=cell(k,i)
    if flip: c=c.transpose(0)
    if rot: c=c.rotate(rot,Image.BICUBIC,expand=True)
    a=np.array(c)[...,3]>200; ys,xs=np.where(a); b=(xs.min(),ys.min(),xs.max()+1,ys.max()+1); s=h*S/(b[3]-b[1])
    q=c.resize((round(c.width*s),round(c.height*s)),Image.LANCZOS); l=Image.new('RGBA',bg.size,(0,0,0,0)); l.paste(q,(round(cx*S-(b[0]+b[2])/2*s),round(foot*S-b[3]*s))); bg.alpha_composite(l)
def flat(col,L,n,w=280):
    im=Image.new('RGBA',(w*S,160*S),C[col])
    for t in L: put(im,*t)
    im.convert('RGB').save(O+n+'.webp',quality=86,method=6); return im
def full(k,i,n,z=1.0,dx=0,dy=0):
    c=cell(k,i).convert('RGB'); h=400*160/280/z; w=400/z; x=200-w/2+dx; y=160-h/2+dy
    c.crop((round(x),round(y),round(x+w),round(y+h))).resize((280*S,160*S),Image.LANCZOS).save(O+n+'.webp',quality=86,method=6)
def wide(L,n,g=0):
    w=(560*S-g*(len(L)-1))/len(L); im=Image.new('RGB',(560*S,160*S),C['teal'])
    for j,(k,i,dy) in enumerate(L):
        c=cell(k,i).convert('RGB'); cw=w/(160*S)*320; x0=round(j*(w+g)); q=c.crop((round(200-cw/2+dy),0,round(200+cw/2+dy),320)).resize((round(w),160*S),Image.LANCZOS); im.paste(q,(x0,0))
    im.save(O+n+'.webp',quality=86,method=6)
flat('orange',[('magicsword',28,78,136,112),('knightshield',5,222,140,108),('magicsword',24,150,150,136)],'weapons')
flat('purple',[('monsterspider',2,222,112,84),('monstersheep',7,62,120,92),('monstercroc',3,146,152,106)],'monsters')
flat('teal',[('toonorc',17,214,152,132),('toonman',1,70,152,134),('toonwoman',35,142,156,138)],'people')
flat('blue',[('crown',0,70,88,58),('chest',5,150,142,118),('goblet',0,48,150,58),('gem',0,232,148,42),('coins',13,218,98,26),('potion',1,238,92,0.1)][:5],'treasure')
full('roomkitchen',7,'rooms',1.06,0,2)
flat('pink',[('bookshelf',4,232,126,108),('sofa',8,138,144,90),('ffloorlamp',2,40,128,112)],'furniture')
flat('lime',[('trboulders',16,218,140,84),('plmaple',6,74,142,128),('plsunflower',7,138,151,92)],'nature')
flat('yellow',[('mcake',9,62,118,70),('dshake',7,226,128,112),('mburger',9,148,150,96)],'food')
wide([('landforest',3,0),('landlava',13,0),('landdesert',8,0)],'landscapes')
full('landforest',3,'landscapes-phone',1.0,0,6)
flat('ink',[('bookshelf',3,60,120,100),('plpalm',9,505,138,130),('sofa',17,140,148,70),('computer',0,232,128,92),('chest',7,318,146,92),('monstertoad',1,408,150,104),('mburger',3,478,152,50)],'everything',560)
flat('ink',[('plpalm',9,26,120,108),('computer',0,232,108,82),('sofa',17,72,146,66),('chest',7,212,150,80),('monstertoad',1,138,152,98)],'everything-phone')
