from PIL import Image
import glob
R='/home/user/grugdigital/'; D=R+'asmongold-game-jam/pics/'
src=sorted(glob.glob('/tmp/claude-tool-results/*/mcp-remote-browser-blob-1798775302738*.jpg'))[0]
a=Image.open(src).convert('RGB'); print(a.size); k=a.width/1440; teal=a.getpixel((int(20*k),int(400*k)))
W=Image.new('RGB',(700,556),teal)
for (x0,y0,x1,y1),(cx,cy) in (((368,80,716,357),(178,142)),((722,80,1062,357),(522,142)),((1082,78,1430,360),(178,414)),((580,422,902,722),(522,414))):
    c=a.crop(tuple(int(v*k) for v in (x0,y0,x1,y1))); s=min(340/c.width,262/c.height); c=c.resize((round(c.width*s),round(c.height*s)),Image.LANCZOS); W.paste(c,(cx-c.width//2,cy-c.height//2))
W.save(D+'data-entry.webp',quality=88)
P=R+'asset-studio/pics/'
def spr(k,i,w=200):
    im=Image.open(P+k+'.webp').convert('RGBA'); c=im.crop((i%6*400,i//6*320,i%6*400+400,i//6*320+320)); return c.resize((w,round(w*.8)),Image.LANCZOS)
rows=[
 [('chest',5),('magicsword',5),('monstertoad',1),('sofa',4),('potion',3),('crown',0),('doordungeon',0),('handheld',3),('gem',2),('plmaple',7),('knightshield',2),('computer',0),('goblet',5),('firepillar',1),('monsterpelican',8),('medievalsword',3),('spharmacypaste',0),('idol',2)],
 [('monstercrab',2),('bookshelf',22),('key',3),('roundshield',4),('trcrystals',7),('dshake',13),('katana',2),('monsterspider',1),('knitchair',14),('pouch',3),('crown',3),('trarch',1),('arcade',0),('potion',11),('coins',0),('monstersheep',10),('lock',2),('plsunflower',0)],
 [('monsterpuffer',18),('bars',0),('elfshield',1),('doorvault',1),('monstersnail',2),('greatsword',5),('pillar',2),('crystal',2),('monsterpenguin',2),('doorhouse',2),('troutcrop',1),('goblinsword',1),('monsterjelly',2),('relic',2),('brazier',1),('monstermoth',3),('trspires',1),('orb',1)]]
import os
for n,r in enumerate(rows):
    r=[x for x in r if os.path.exists(P+x[0]+'.webp') or print('no',x)]
    W=Image.new('RGBA',(220*len(r),176),(0,0,0,0))
    for i,(k,j) in enumerate(r): W.alpha_composite(spr(k,j,210),(i*220+5,4))
    W.save(D+f'wall-{n+1}.webp',quality=82); print(W.size,os.path.getsize(D+f'wall-{n+1}.webp')//1024)
W=Image.new('RGBA',(6*200,3*160),(0,0,0,0))
for i in range(18): W.alpha_composite(spr('chest',i,200),(i%6*200,i//6*160))
W.save(D+'chests.webp',quality=84)
