"""The four kinds of characters on the jam kit's unlock page (asmongold-game-jam/unlocked/people-*.webp), all our own 3D renders. Run from the repo's root:
python3 src/jam-kit/people.py"""
import glob,numpy as np
from collections import deque
from PIL import Image,ImageFilter,ImageDraw
W,H=640,512; OUT='asmongold-game-jam/unlocked/people-'
def scene(f,x,w):                     # an empty stretch of one of our own landscapes, a little out of focus
    return Image.open(f).convert('RGB').crop((x,552-round(w*H/W),x+w,552)).resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.6)).convert('RGBA')
def put(bg,im,cx,foot,h,flip=0):
    if flip: im=im.transpose(0)
    im=im.crop(im.getchannel('A').point(lambda v:255*(v>200)).getbbox()); w=round(im.width*h/im.height); im=im.resize((w,h),Image.LANCZOS)
    a=np.array(im)[-max(4,h//14):,:,3]>128; xs=np.where(a.any(0))[0]; l,r=cx-w//2+xs.min(),cx-w//2+xs.max()
    s=Image.new('RGBA',bg.size,(0,0,0,0)); ImageDraw.Draw(s).ellipse((l-14,foot-20,r+14,foot+10),fill=(10,10,30,150)); bg.alpha_composite(s.filter(ImageFilter.GaussianBlur(7)))
    t=Image.new('RGBA',bg.size,(0,0,0,0)); t.paste(im,(cx-w//2,foot-h)); bg.alpha_composite(t)
def toon(k,i):
    im=Image.open(f'asset-studio/pics/{k}.webp').convert('RGBA'); x,y=i%6*400,i//6*500; c=im.crop((x,y,x+400,y+500)); a=np.array(c); a[...,3]=np.where(a[...,3]>150,a[...,3],0); return Image.fromarray(a)
def block(slug):                      # a character of ours in the classic blocky shape, cut from its plain backdrop
    im=Image.open(glob.glob(f'packs/grug-characters-general-1/files/*/{slug}/preview.png')[0]).convert('RGB'); a=np.array(im).astype(int); h,w=a.shape[:2]; yy,xx=np.mgrid[:h,:w]
    sat=a.max(2)-a.min(2); like=(np.abs(a-a[2,2]).max(2)<14)|((sat<14)&(a.sum(2)>420)&((xx<180)|(yy>405))); seen=np.zeros_like(like); q=deque([(y,x) for x in range(w) for y in (0,h-1)]+[(y,x) for y in range(h) for x in (0,w-1)])
    while q:
        y,x=q.popleft()
        if 0<=y<h and 0<=x<w and like[y,x] and not seen[y,x]: seen[y,x]=1; q.extend([(y+1,x),(y-1,x),(y,x+1),(y,x-1)])
    im.putalpha(Image.fromarray((~seen*255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.7))); return im
def save(im,n): im.convert('RGB').save(f'{OUT}{n}.webp',quality=86,method=6)
def cut(f,x,w): return Image.open(f).convert('RGB').crop((x,0,x+w,552)).resize((W,H),Image.LANCZOS)
save(cut('static/grug/tools/grugsapiens.webp',1112,690),'real')
save(cut('static/grug/experimental/minecraft-skin-renderer.webp',420,690),'minecraft')
b=scene('static/grug/tools/asset-studio-desert.webp',0,600); put(b,toon('toonman',17),140,470,372); put(b,toon('toonorc',6),492,470,398,1); put(b,toon('toonwoman',20),306,492,425); save(b,'cartoon')
b=scene('static/grug/tools/banner-valley.webp',0,680); put(b,block('fantasy-01-sir-rowan'),133,470,350); put(b,block('fantasy-06-king-aldric'),512,470,350); put(b,block('fantasy-02-elara-the-mage'),322,494,385); save(b,'roblox')
