"""Contact sheet of the look.mjs pictures: python3 sheet.py DIR OUT.png [cols] (crops each to its content)."""
import os, sys
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 5
ims = []
for f in sorted(os.listdir(d)):
    if not f.endswith('.png') or f.startswith('_'): continue
    im = Image.open(os.path.join(d, f)).convert('RGBA'); bb = im.getbbox()
    if bb: im = im.crop(bb)
    im.thumbnail((240, 200)); ims.append((f[:-4], im))
rows = (len(ims) + cols - 1) // cols
S = Image.new('RGB', (cols * 250, rows * 225), 'white'); g = ImageDraw.Draw(S)
for i, (n, im) in enumerate(ims):
    x, y = i % cols * 250, i // cols * 225
    S.paste(im, (x + (250 - im.width) // 2, y + (205 - im.height) // 2), im); g.text((x + 6, y + 208), n, fill='black')
S.save(out)
