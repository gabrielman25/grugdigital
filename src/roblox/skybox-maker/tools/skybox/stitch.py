# python3 -I stitch.py out.png cols w h a.png b.png ...   puts pictures side by side
import sys
from PIL import Image
o,c,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);f=sys.argv[5:];r=-(-len(f)//c);m=Image.new('RGB',(w*c,h*r))
for i,p in enumerate(f): m.paste(Image.open(p).convert('RGB').resize((w,h),Image.LANCZOS),(i%c*w,i//c*h))
m.save(o)
