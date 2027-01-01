from PIL import Image,ImageDraw,ImageFont
im=Image.open('/tmp/w/og2.png').convert('RGB'); d=ImageDraw.Draw(im); F=lambda s:ImageFont.truetype('/tmp/f/jer.ttf',s)
G=(255,200,51);C=(255,243,214);I=(31,26,23); x=48
def t(y,s,tx,c):
    f=F(s); b=d.textbbox((0,0),tx,font=f); d.text((x-b[0],y-b[1]),tx,font=f,fill=c); return b[3]-b[1],b[2]-b[0]
t(40,70,'Free kit for the',C); print(t(104,160,'Asmongold',G)); print(t(232,123,'AI Game Jam',G)); print(t(346,92,'10,000+ assets',C))
f=F(76); b=d.textbbox((0,0),'Completely free',font=f); w,h=b[2]-b[0],b[3]-b[1]; y=438; d.rectangle((x,y,x+w+40,y+h+28),fill=G); d.text((x+20-b[0],y+14-b[1]),'Completely free',font=f,fill=I)
L=Image.open('/mnt/project-files/.task-notes/cmsg_01UY2VX9mvbTwjV92DzGvRfW2Ea9rhS1GdXJ544dPiEgZA/tools/art/lockup.png').convert('RGBA'); k=46/L.height; L=L.resize((round(L.width*k),46),Image.LANCZOS); 
px=L.load()
for a in range(46):
    for b_ in range(46): px[a,b_]=(155,227,56,px[a,b_][3])
im.paste(L,(x,556),L)
im.save('/home/user/grugdigital/asmongold-game-jam/asmongold-ai-game-jam-free-kit.jpg',quality=90,optimize=True,progressive=False); im.save('/tmp/w/ogf.png')
s=im.resize((300,158),Image.LANCZOS); q=Image.new('RGB',(1200,800),(49,51,56)); q.paste(im,(0,0)); q.paste(s,(20,640)); q.save('/tmp/w/c.png')
