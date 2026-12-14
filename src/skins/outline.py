import glob, os
from PIL import Image, ImageFilter, ImageChops
INK=(31,26,23,255); R=7
W,H=720,900
for f in sorted(glob.glob('raw/*.png')):
    im=Image.open(f).convert('RGBA')
    bb=im.getchannel('A').point(lambda a:255 if a>8 else 0).getbbox()
    pad=R+4; im=im.crop((bb[0]-pad,bb[1]-pad,bb[2]+pad,bb[3]+pad))
    a=im.getchannel('A').point(lambda a:255 if a>8 else 0)
    grow=a.filter(ImageFilter.MaxFilter(2*R+1))
    # round the outline's corners a little
    grow=grow.filter(ImageFilter.GaussianBlur(1.2)).point(lambda v:255 if v>110 else 0)
    base=Image.new('RGBA',im.size,(0,0,0,0)); ink=Image.new('RGBA',im.size,INK)
    base.paste(ink,(0,0),grow); base.alpha_composite(im)
    c=Image.new('RGBA',(W,H),(0,0,0,0))
    c.alpha_composite(base,((W-base.width)//2,(H-base.height)//2))
    c=c.resize((400,500),Image.LANCZOS)
    c.save('out/'+os.path.basename(f)[:-4]+'.webp','WEBP',quality=88,method=6)
print(len(glob.glob('out/*.webp')), sum(os.path.getsize(x) for x in glob.glob('out/*.webp'))//1024,'KB')
