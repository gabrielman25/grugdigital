"""The Paintings card's picture (static/pack-shack/pics/paintings.webp, 1120 x 620): three finished ones from the catalog, as they come out at x16, on a clear ground.
    python3 src/minecraft/pictures/paintings.py     after src/minecraft/painting-maker/cards.mjs"""
import os
from PIL import Image, ImageFilter
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..'); C = os.path.join(R, 'static/pack-shack/catalog/paintings')
def one(i):   # the painting itself, without its card and its shadow
    m = Image.open(os.path.join(C, i + '.webp')).convert('RGBA'); a = m.getchannel('A').point(lambda v: 255 if v > 250 else 0); return m.crop(a.getbbox())
o = Image.new('RGBA', (1120, 620))
for i, w, x, y in [('orchard', 470, 325, 30), ('gorrak', 340, 45, 235), ('laundromat', 340, 735, 235)]:
    m = one(i); m = m.resize((w, round(m.height * w / m.width)), Image.LANCZOS); s = Image.new('L', o.size); s.paste(80, (x + 5, y + 14, x + 5 + m.width, y + 14 + m.height)); o.alpha_composite(Image.merge('RGBA', [Image.new('L', o.size, v) for v in (31, 26, 23)] + [s.filter(ImageFilter.GaussianBlur(10))])); o.alpha_composite(m, (x, y))
o.save(os.path.join(R, 'static/pack-shack/pics/paintings.webp'), quality=84, method=6)
