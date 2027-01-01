from PIL import Image
import os
O='/home/user/grugdigital/asmongold-game-jam/unlocked/'; os.makedirs(O,exist_ok=True)
W=Image.open('/tmp/w/u/all.png'); W.save(O+'models.webp',quality=80,method=6)
n=117; S=Image.new('RGBA',(13*150,9*120),(0,0,0,0))
for i in range(n): S.alpha_composite(W.crop((i%18*150,i//18*120,i%18*150+150,i//18*120+120)),(i%13*150,i//13*120))
S.save(O+'models-phone.webp',quality=78,method=6)
bb=None; L=[Image.open(f'/tmp/w/u/lid{i:02d}.png').convert('RGBA') for i in range(12)]
for im in L:
    b=im.getbbox(); bb=b if not bb else (min(bb[0],b[0]),min(bb[1],b[1]),max(bb[2],b[2]),max(bb[3],b[3]))
print(bb); w,h=bb[2]-bb[0],bb[3]-bb[1]
T=Image.new('RGBA',(w*12,h),(0,0,0,0))
for i,im in enumerate(L): T.alpha_composite(im.crop(bb),(i*w,0))
T.save(O+'chest.webp',quality=86,method=6); print(w,h,T.size)
for f in os.listdir(O): print(f,os.path.getsize(O+f)//1024,'KB')
C=Image.open('/mnt/project-files/asmongold-jam/credit-image/grug-digital-credit.png'); print(C.size,C.mode)
