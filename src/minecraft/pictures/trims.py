"""The picture of the armor trims' own list (static/pack-shack/pics/makers/trims.webp, 400 x 320, for the store): python3 trims.py <work folder>, after
node armor.mjs <work folder> trim:rhino@0. The cats' (cats.webp) is one of the cats that stand in a landscape, static/pack-shack/land/cats/."""
import glob, os, sys
from PIL import Image, ImageFilter
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))) + '/static/pack-shack/'
f = glob.glob(sys.argv[1] + '/sprites/armor-trim-rhino.*')[0]; w, h = map(int, f.split('.')[-2].split('x'))
m = Image.frombytes('RGBA', (w, h), open(f, 'rb').read()); m = m.crop(m.getbbox()); k = 328 / m.width
b = Image.open(R + 'land/shields/plantforce.webp').convert('RGBA'); g = m.convert('RGBa').resize((round(m.width * k), round(m.height * k)), Image.LANCZOS).convert('RGBA')
L = Image.new('RGBA', b.size, (0, 0, 0, 0)); L.paste(g, ((400 - g.width) // 2, 8), g)
s = Image.new('L', b.size, 0); s.paste(L.split()[3].point(lambda v: int(v * .4)), (0, 5)); s = s.filter(ImageFilter.GaussianBlur(5)); z = Image.new('RGBA', b.size, (20, 16, 14, 0)); z.putalpha(s)
b.alpha_composite(z); b.alpha_composite(L); b.convert('RGB').save(R + 'pics/makers/trims.webp', quality=82, method=6)
