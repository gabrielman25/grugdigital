# python3 -I cross.py <folder with Skybox*.png> <out.png> [title]   The six pictures as a labeled cross, none of them turned: Up and Dn sit above and below Rt
import sys
from PIL import Image, ImageDraw, ImageFont
d,o=sys.argv[1:3];t=sys.argv[3] if len(sys.argv)>3 else '';S=480;P=16;T=70
f=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n)
m=Image.new('RGB',(S*4+P*2,S*3+P*2+T),(24,26,32));g=ImageDraw.Draw(m)
if t: g.text((P,16),t,font=f(34),fill=(240,240,245))
for k,(x,y) in dict(Up=(1,0),Bk=(0,1),Rt=(1,1),Ft=(2,1),Lf=(3,1),Dn=(1,2)).items():
    q=(P+x*S,T+P+y*S);m.paste(Image.open(f'{d}/Skybox{k}.png').convert('RGB').resize((S,S),Image.LANCZOS),q)
    l='Skybox'+k;w=g.textlength(l,font=f(24));g.rectangle((q[0]+8,q[1]+8,q[0]+w+24,q[1]+44),fill=(0,0,0));g.text((q[0]+16,q[1]+11),l,font=f(24),fill=(255,255,255))
m.save(o,quality=90)
