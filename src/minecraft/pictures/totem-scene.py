#!/usr/bin/env python3
"""The totem on the home page and in the menu (static/pack-shack/pics/makers/totems.webp): one golden idol on the ground of a wood at night. python3 totem-scene.py <work folder>, after totem.mjs. Needs Pillow."""
import os, sys
from PIL import Image, ImageDraw, ImageFilter
ROOT, K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../static/pack-shack/'), 2   # drawn at twice the size
with open(os.path.join(sys.argv[1], 'sprites/totem-idol-1.900x1000.rgba'), 'rb') as f: idol = Image.frombytes('RGBA', (900, 1000), f.read())
idol = idol.crop(idol.getbbox())
ground = Image.open(ROOT + 'land/shields/sixtysix.webp').convert('RGB').resize((400 * K, 320 * K), Image.LANCZOS).filter(ImageFilter.GaussianBlur(2.6)).convert('RGBA')
h = 262 * K; w = round(idol.width * h / idol.height); idol = idol.resize((w, h), Image.LANCZOS); x, y = 190 * K - w // 2, 300 * K - h
foot = idol.crop((0, int(h * .86), w, h)).getbbox(); a, b = x + foot[0], x + foot[2]
for box, dark, soft in (((a - 10 * K, y + h - 34 * K, b + 34 * K, y + h + 3 * K), 150, 7), ((a, y + h - 28 * K, b + 6 * K, y + h), 170, 3)):   # its shadow: a wide one, and a dark one where it stands
    m = Image.new('L', ground.size, 0); ImageDraw.Draw(m).ellipse(box, fill=dark); ground.paste((18, 24, 14, 255), (0, 0, *ground.size), m.filter(ImageFilter.GaussianBlur(soft * K)))
ground.alpha_composite(idol, (x, y)); ground.convert('RGB').resize((400, 320), Image.LANCZOS).save(ROOT + 'pics/makers/totems.webp', quality=86, method=6)
