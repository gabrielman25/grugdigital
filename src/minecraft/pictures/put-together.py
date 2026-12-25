#!/usr/bin/env python3
"""Puts the models of animals.mjs, shields.mjs, armor.mjs, wands.mjs, headpieces.mjs, weapons.mjs, horses.mjs, compasses.mjs, horse-armor.mjs, shulkers.mjs, beds.mjs, totem.mjs and tools.cjs together: python3 put-together.py <work folder>. Read README.md first.
A picture whose models are not in the work folder is left as it is."""
import glob, os, sys
from PIL import Image, ImageFilter

SPRITES = os.path.join(sys.argv[1], 'sprites')
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../static/pack-shack/pics')


def model(name):
    f = glob.glob(os.path.join(SPRITES, name + '.*'))[0]
    if f.endswith('.png'): im = Image.open(f).convert('RGBA')
    else:
        size = tuple(map(int, f.split('.')[-2].split('x')))
        im = Image.frombytes('RGBA', size, open(f, 'rb').read())
    return im.crop(im.getbbox())


def make(name, W, H, *models, quality=82):
    """models: (name, height, middle x, middle y, turn in degrees), back to front"""
    if not all(glob.glob(os.path.join(SPRITES, m[0] + '.*')) for m in models): return print(name, 'left as it is')
    o = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for n, h, cx, cy, turn in models:
        im = model(n).convert('RGBa')
        im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
        im = (im.rotate(turn, Image.BICUBIC, expand=True) if turn else im).convert('RGBA')
        layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        layer.paste(im, (round(cx - im.width / 2), round(cy - im.height / 2)), im)
        shadow = Image.new('L', (W, H), 0)
        shadow.paste(layer.split()[3].point(lambda v: int(v * .36)), (0, max(4, H // 70)))
        shadow = shadow.filter(ImageFilter.GaussianBlur(H / 90))
        o.alpha_composite(Image.merge('RGBA', [Image.new('L', (W, H), v) for v in (31, 26, 23)] + [shadow]))
        o.alpha_composite(layer)
    f = os.path.join(OUT, name)
    o.save(f, quality=quality, method=6, alpha_quality=85)
    print(name, os.path.getsize(f) // 1024, 'KB')


os.makedirs(OUT, exist_ok=True)
make('banner-tools.webp', 780, 520, ('axe-GRUAD', 390, 172, 280, 14), ('pickaxe-GRULK', 390, 586, 280, -14), ('sword-GRUHW', 500, 384, 256, 0))
make('banner-animals.webp', 700, 520, ('panda-black', 310, 510, 175, 0), ('zebra-black', 300, 185, 185, 0), ('axolotl-blue', 290, 370, 350, 0))
make('animals.webp', 1000, 620, ('fox-red', 335, 215, 185, 0), ('panda-black', 345, 775, 190, 0), ('tiger-orange', 400, 385, 405, 0), ('axolotl-pink', 340, 770, 435, 0))
make('tools.webp', 1120, 620, ('shovel-GRUHW', 450, 115, 325, 14), ('mace-GRUVJ', 450, 1005, 325, -14), ('axe-GRUAD', 455, 330, 322, 6), ('pickaxe-GRUXY', 455, 790, 322, -6), ('sword-GRUSV', 590, 560, 308, 0), quality=78)
make('pets.webp', 800, 460, ('zebra-black', 300, 170, 185, 0), ('redpanda-russet', 300, 640, 185, 0), ('frog-green', 285, 385, 305, 0))
make('cats.webp', 800, 460, ('cat-calico', 240, 220, 160, 0), ('cat-siamese', 240, 585, 150, 0), ('cat-tabby', 265, 415, 320, 0))
make('wolf-armor.webp', 800, 460, ('armor-fox', 375, 205, 225, 0), ('armor-tiger', 375, 585, 235, 0))
make('shields.webp', 1120, 620, ('shield-fullstop', 480, 235, 318, 13), ('shield-breacher', 480, 885, 318, -13), ('shield-frostwall', 570, 560, 306, 0))
make('armor.webp', 1120, 620, ('armor-crimsonshogun', 520, 215, 318, 0), ('armor-tigercomet', 520, 905, 318, 0), ('armor-plumduke', 590, 560, 306, 0))
make('wands.webp', 1120, 620, ('wand-candlestaff', 455, 150, 322, 14), ('wand-firelotus', 455, 970, 322, -14), ('wand-dragonclaw', 520, 345, 320, 7), ('wand-soulskull', 520, 775, 320, -7), ('wand-phoenix', 590, 560, 308, 0))
make('headpieces.webp', 1120, 620, ('head-stargazer', 340, 175, 205, 6), ('head-king', 260, 945, 215, -6), ('head-orbit', 330, 290, 440, 0), ('head-shogun', 300, 840, 455, 0), ('head-emeralddragon', 530, 560, 318, 0))
make('horses.webp', 800, 460, ('coat-nebula', 395, 212, 232, 0), ('coat-magma', 395, 588, 232, 0))
make('compasses.webp', 1120, 620, ('clock-goldfish-bowl', 370, 190, 250, -4), ('clock-little-world', 450, 935, 290, 5), ('clock-trail-phone', 450, 420, 350, -5), ('clock-cuckoo-clock', 580, 685, 312, 0))
make('horse-armor.webp', 800, 460, ('horse-ember-wyrm', 395, 212, 232, 0), ('horse-gilded-herald', 395, 588, 232, 0))
make('weapons.webp', 1120, 620, ('weapon-redhawk', 440, 160, 385, 0), ('weapon-arcline', 260, 915, 475, 0), ('weapon-goldrush', 210, 330, 130, 8), ('weapon-polaris', 235, 850, 150, 0), ('weapon-emberjaw', 350, 545, 385, 0), quality=80)
make('shulkers.webp', 1120, 620, ('shulker-winterbarrel', 245, 170, 200, 0), ('shulker-stripedholidaypresent', 245, 950, 200, 0), ('shulker-mintradio', 330, 260, 400, 0), ('shulker-glazedcake', 330, 860, 400, 0), ('shulker-treasure', 575, 560, 312, 0), quality=74)
p = Image.open(os.path.join(OUT, '../catalog/paintings/orchard.webp')).convert('RGBA')   # a finished painting, without its card and its shadow
p.crop(p.getchannel('A').point(lambda v: 255 if v > 250 else 0).getbbox()).save(os.path.join(SPRITES, 'painting-orchard.png'))
make('beds.webp', 1120, 620, ('bed-peacock', 500, 560, 262, 0), ('bed-captain', 400, 222, 400, 0), ('bed-cloud', 400, 898, 400, 0))
make('home.webp', 1120, 620, ('painting-orchard', 330, 800, 185, 0), ('bed-royal', 590, 372, 310, 0), ('shulker-gildeddragonchest', 330, 905, 435, 0), quality=80)
make('totem.webp', 1120, 620, ('totem-globe-1', 500, 265, 338, 0), ('totem-jack-1', 520, 858, 330, 0), ('totem-idol-1', 600, 560, 310, 0))
make('totems-and-clocks.webp', 1120, 620, ('clock-cuckoo-clock', 520, 215, 322, -5), ('clock-goldfish-bowl', 420, 905, 350, 5), ('totem-idol-1', 600, 560, 310, 0))
