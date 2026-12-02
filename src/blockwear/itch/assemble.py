"""Puts the itch.io asset pack together from what make.mjs rendered (python3 src/blockwear/itch/assemble.py OUT_DIR).

Writes into OUT_DIR/upload/:
  blockwear-hats-outfits-full.zip   every hat (Blockbench, OBJ, glTF, FBX; classic 8x8, Allumeria 6x6, Roblox studs;
                                    1x only) and the pack's outfits
  blockwear-hats-outfits-free.zip   the free tier (pack.json "free")
  blockwear-previewer.zip           the text-free 3D previewer (the page with data-icons), played in the browser on itch
  *.gif, cover.png, logo.png        the pictures for the page: no words in them but the Grug Digital logo
"""
import io, json, os, re, shutil, sys, zipfile
from PIL import Image, ImageChops

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(os.path.join(HERE, '..', '..', '..'))
SITE = os.path.join(ROOT, 'allumeria-skin-creator')
OUT = sys.argv[1] if len(sys.argv) > 1 else 'itch-out'
UP = os.path.join(OUT, 'upload'); os.makedirs(UP, exist_ok=True)
CFG = json.load(open(os.path.join(HERE, os.environ.get('PACK', 'pack.json'))))   # PACK=pack-cute.json for the cute pack
PRE = CFG.get('prefix', 'blockwear')                       # the uploads' file names start with it
ZIP = CFG.get('zip', 'blockwear-hats-outfits')
SELL_OUTFITS = CFG.get('sell_outfits', True)               # False: the zips are hats only, the outfits only dress the dummies
sys.path.insert(0, os.path.dirname(HERE)); from build import NAMES
BG = (255, 255, 255)
# every picture gets its own vibrant background (and every hat in the grid its own)
VIBRANT = [(155, 227, 56), (79, 195, 247), (255, 111, 181), (255, 159, 64), (155, 108, 255), (255, 210, 63), (46, 196, 182), (255, 107, 107)]
LOGO = os.path.join(HERE, 'grug-digital-logo.png')

# ------------------------------------------------------------------ the downloads
AVATARS = {'classic': 'Classic 8x8 head', 'allumeria': 'Allumeria 6x6 head', 'roblox': 'Roblox R6 (studs)'}
OUTFIT_NAMES = dict(CFG['outfits'])
README = CFG.get('readme_title', 'Blockwear: Blocky Hats & Outfits') + """, by Grug Digital (grugdigital.com)

HATS
  Hats/<avatar>/<hat>/
    .bbmodel   Blockbench model (textures embedded; animated hats keep their animation)
    .obj       OBJ + .mtl + .png
    .glb       glTF binary (texture embedded, pixel-sharp sampling)
    .fbx       FBX 7.4 binary (texture embedded)
  Avatars:
    Classic 8x8 head     fits 64x64 blocky skins (8x8 head); 1 unit = 1 block (16 px)
    Allumeria 6x6 head   fitted to the Allumeria player's 6x6 head, facing +Z; 1 unit = 1 block (16 px)
    Roblox R6 (studs)    for an R6 avatar with a cube head 1.5 studs across; 1 unit = 1 stud
  One texel per pixel, the standard blocky resolution.
  Each hat stands on the head's base, centred, facing the avatar's front.
""" + CFG.get('readme_animated', """  Animated hats (flame crown, rainbow beanie, cyber visor, crown, halo, headphones, propeller beanie, alien antennae,
  ninja headband) keep their first frame in OBJ, glTF and FBX.
""") + ("""
OUTFITS
  Outfits/<outfit>/
    classic-64.png                         clothes for a 64x64 classic skin layout, clothes only
    allumeria-64.png                       the same on Allumeria's skin layout
    roblox-shirt.png, roblox-pants.png     Roblox classic shirt and pants templates (585x559)
  The outfits are clothes only: put them over your own base skin.
""" if SELL_OUTFITS else "") + """
LICENCE
  Use them in your own games and projects, free or paid. Please don't resell or redistribute the files themselves.

Blockwear is not affiliated with Mojang, Microsoft, Roblox Corporation or the makers of Allumeria.
"""

def pack_zip(name, hats, outfits):
    path = os.path.join(UP, name)
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        top = CFG.get('folder', 'Blockwear Hats & Outfits') + '/'
        z.writestr(top + 'README.txt', README)
        for av, avname in AVATARS.items():
            for hat in hats:
                src = os.path.join(OUT, 'files', 'hats', av, hat)
                for f in sorted(os.listdir(src)):
                    z.write(os.path.join(src, f), f'{top}Hats/{avname}/{NAMES[hat]}/{f}')
        for o in outfits:
            src = os.path.join(OUT, 'files', 'outfits', o)
            for f in sorted(os.listdir(src)):
                n = f.replace('allumeria', 'allumeria')
                z.write(os.path.join(src, f), f'{top}Outfits/{OUTFIT_NAMES[o]}/{n}')
    print(name, round(os.path.getsize(path) / 1e6, 2), 'MB')

hats_all = CFG.get('hats') or sorted(os.listdir(os.path.join(OUT, 'files', 'hats', 'classic')), key=lambda h: list(NAMES).index(h))
pack_zip(f'{ZIP}-full.zip', hats_all, [o for o, _ in CFG['outfits']] if SELL_OUTFITS else [])
pack_zip(f'{ZIP}-free.zip', CFG['free']['hats'], CFG['free']['outfits'] if SELL_OUTFITS else [])

# ------------------------------------------------------------------ the previewer (the page, text-free, with its data)
def previewer():
    d = os.path.join(OUT, 'previewer'); shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    html = open(os.path.join(SITE, 'index.html')).read()
    html = html.replace('<html lang="en">', '<html lang="en" data-icons>', 1)
    html = re.sub(r'<link rel="preload" href="/static/fonts/[^>]*>\s*<link rel="stylesheet" href="/static/fonts/allo.css">\s*', '', html)
    html = re.sub(r'<!-- seo:.*?<!-- /seo -->\s*', '', html, flags=re.S)
    html = re.sub(r'<link rel="icon"[^>]*>\s*', '', html)
    html = re.sub(r'<title>.*?</title>', '<title>' + CFG.get('previewer_title', 'Blockwear') + '</title>', html)
    html = html.replace("body: 'natural', ctab", "body: 'snow', ctab", 1)
    html = re.sub(r'<div class="seg" role="group" aria-label="Texture detail">.*?</div>', '', html, count=1)   # 1x only
    assert 'S.x2 = !!S.x2;' in html; html = html.replace('S.x2 = !!S.x2;', 'S.x2 = false;', 1)                  # the very light mannequin, as in the pictures
    open(os.path.join(d, 'index.html'), 'w').write(html)
    for f in ('export.js', 'mannequin.png', 'mannequin-allumeria.png'): shutil.copy(os.path.join(SITE, f), d)
    hj = json.load(open(os.path.join(SITE, 'hats.json')))
    hj['hats'] = [h for h in hj['hats'] if h['id'] in hats_all]                    # only this pack's hats, 1x only
    for h in hj['hats']:
        for k in ('classic2', 'allum2'): h['v'].pop(k, None)
    json.dump(hj, open(os.path.join(d, 'hats.json'), 'w'), separators=(',', ':'))
    keep = [o for o, _ in CFG['outfits']]
    clothes = [c for c in json.load(open(os.path.join(SITE, 'clothes.json'))) if c['id'] in keep]
    os.makedirs(os.path.join(d, 'rbx'))
    for c in clothes:
        for k, src in enumerate(c['rbx']):
            ext = os.path.splitext(src)[1]; rel = f"rbx/{c['id']}-{'shirt' if k == 0 else 'pants'}{ext}"
            shutil.copy(os.path.join(ROOT, src.lstrip('/')), os.path.join(d, rel)); c['rbx'][k] = rel
    json.dump(clothes, open(os.path.join(d, 'clothes.json'), 'w'), separators=(',', ':'))
    for sub in ('clothes', 'clothes-allumeria'):
        os.makedirs(os.path.join(d, sub))
        for o in keep: shutil.copy(os.path.join(SITE, sub, o + '.png'), os.path.join(d, sub))
    path = os.path.join(UP, f'{PRE}-previewer.zip')
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for base, _, files in os.walk(d):
            for f in files: z.write(os.path.join(base, f), os.path.relpath(os.path.join(base, f), d))
    print(f'{PRE}-previewer.zip', round(os.path.getsize(path) / 1e6, 2), 'MB')
previewer()

# ------------------------------------------------------------------ the pictures
def frames(sub):
    d = os.path.join(OUT, 'frames', sub)
    return [Image.open(os.path.join(d, f)).convert('RGBA') for f in sorted(os.listdir(d)) if f.endswith('.png')]

def top_part(box, frac):                             # the top of a figure: the hat leads, the outfit only dresses it
    x0, y0, x1, y1 = box; return (x0, y0, x1, y0 + round((y1 - y0) * frac))

def hat_box(ims, frac, pad=8):                      # the hat, the head and a little shoulder; as wide as the hat, not the arms
    u = ims[0].split()[3]
    for im in ims[1:]: u = ImageChops.lighter(u, im.split()[3])
    x0, y0, x1, y1 = u.getbbox(); yb = y0 + round((y1 - y0) * frac)
    hx0, _, hx1, _ = u.crop((0, y0, u.width, y0 + round((yb - y0) * .6))).getbbox()
    return (max(0, hx0 - pad), max(0, y0 - pad), hx1 + pad, yb)

def union_box(ims, pad=6):
    boxes = [im.getbbox() for im in ims if im.getbbox()]
    x0, y0 = min(b[0] for b in boxes), min(b[1] for b in boxes); x1, y1 = max(b[2] for b in boxes), max(b[3] for b in boxes)
    return (max(0, x0 - pad), max(0, y0 - pad), x1 + pad, y1 + pad)

def fit(im, w, h):
    k = min(w / im.width, h / im.height); return im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)

def save_gif(name, ims, ms, colors=255, bg=BG):
    out = []
    for im in ims:
        can = Image.new('RGB', im.size, bg); can.paste(im, mask=im.split()[3] if im.mode == 'RGBA' else None)
        out.append(can.quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE))
    path = os.path.join(UP, name)
    out[0].save(path, save_all=True, append_images=out[1:], duration=ms, loop=0, optimize=True, disposal=1)
    print(name, out[0].size, len(out), 'frames', round(os.path.getsize(path) / 1e6, 2), 'MB')

def strip(sub, w, h, bg, frac=1):                         # one sequence, cropped to where it moves, fitted into w x h
    ims = frames(sub); box = hat_box(ims, frac) if frac < 1 else union_box(ims)
    res = []
    for im in ims:
        c = fit(im.crop(box), w - 24, h - 24); can = Image.new('RGBA', (w, h), bg + (255,)); can.alpha_composite(c, ((w - c.width) // 2, h - 12 - c.height)); res.append(can)
    return res

W = 640
# hero: the three avatars side by side
seqs = [frames(f'hero/{i}') for i in range(len(CFG['hero']))]
boxes = [hat_box(s, .45) for s in seqs]
hmax = max(b[3] - b[1] for b in boxes)
hero = []; cw = W // len(seqs)
kh = min(390 / hmax, min((cw - 8) / (b[2] - b[0]) for b in boxes)); HH = round(hmax * kh) + 16
for f in range(len(seqs[0])):
    can = Image.new('RGBA', (W, HH), (0, 0, 0, 0))
    for i, s in enumerate(seqs):
        c = s[f].crop(boxes[i]); c = c.resize((round(c.width * kh), round(c.height * kh)), Image.LANCZOS)
        can.alpha_composite(c, (i * cw + (cw - c.width) // 2, HH - c.height))
    hero.append(can)
save_gif(f'{PRE}-hero.gif', hero, 48, 160, VIBRANT[1])
# every hat turning, in a grid
hats = hats_all; cols = CFG.get('grid_cols', 6); rows = -(-len(hats) // cols); cell = W // cols
seqs = {h: frames(f'hats/{h}') for h in hats}; boxes = {}
for h in hats:                                         # the hat and the head under it: a square from the top of what moves
    x0, y0, x1, y1 = union_box(seqs[h]); side = x1 - x0; boxes[h] = (x0, y0, x1, min(y1, y0 + side))
grid = []
for f in range(36):
    can = Image.new('RGBA', (W, rows * cell), BG + (255,))
    for i, h in enumerate(hats):
        can.paste(VIBRANT[(i + i // cols) % len(VIBRANT)] + (255,), ((i % cols) * cell + 2, (i // cols) * cell + 2, (i % cols + 1) * cell - 2, (i // cols + 1) * cell - 2))
        c = fit(seqs[h][f].crop(boxes[h]), cell - 10, cell - 10)
        can.alpha_composite(c, ((i % cols) * cell + (cell - c.width) // 2, (i // cols) * cell + (cell - c.height) // 2))
    grid.append(can)
save_gif(f'{PRE}-hats.gif', grid, 60, 96)               # itch takes up to about 3.8 MB a file
save_gif(f'{PRE}-looks.gif', strip('looks', 400, 400, VIBRANT[2], .5), 50, 160)
save_gif(f'{PRE}-avatars.gif', strip('models', 400, 400, VIBRANT[3], .5), 50)
save_gif(f'{PRE}-colours.gif', strip('colours', 400, 400, VIBRANT[4]), 60)

# the cover (630 x 500): the logo and the featured hats (pack.json "cover"), chest up so the hats lead
cover = Image.new('RGBA', (630, 500), VIBRANT[5] + (255,))
logo = fit(Image.open(LOGO).convert('RGBA'), 230, 60); cover.alpha_composite(logo, (24, 22))
figs = [frames('cover')[i] for i in range(len(CFG['cover']))]
crops = []
for im in figs:
    crops.append(im.crop(hat_box([im], .42)))
# the middle hat stands at the back and up, the other two in front of it, left and right: big enough to lead
def scale(c, w): k = w / c.width; return c.resize((round(c.width * k), round(c.height * k)), Image.LANCZOS)
back = scale(crops[0], 270); left, right = scale(crops[1], 300), scale(crops[2], 300)
cover.alpha_composite(back, ((630 - back.width) // 2, 88))
cover.alpha_composite(left, (6, 500 - left.height)); cover.alpha_composite(right, (630 - 6 - right.width, 500 - right.height))
cover.convert('RGB').save(os.path.join(UP, f'{PRE}-cover.png'))
fit(Image.open(LOGO).convert('RGBA'), 480, 120).save(os.path.join(UP, 'grug-digital-logo.png'))
print('cover and logo written')

# the animated cover (630 x 500): six hats turning on heads that never move (frames/spin: every hat framed the same),
# a new random six with new colours every 0.8 s, one turn every 1.6 s, so the loop is two seamless turns; the logo below
import random
spin = {h: frames(f'spin/{h}') for h in hats}; TURN = len(spin[hats[0]])
u = None
for h in hats:
    for im in spin[h]: a = im.split()[3]; u = a if u is None else ImageChops.lighter(u, a)
x0, y0, x1, y1 = u.getbbox(); side = round((x1 - x0 + 16) * 1.18); cx = (x0 + x1) // 2   # a little room below for the shoulders
SPIN_BOX = (cx - side // 2, y0 - 8, cx + side // 2, y0 - 8 + side)   # one square for every hat and frame: the head stays put
rnd = random.Random(7); order = list(hats); rnd.shuffle(order)
sets = [order[i:i + 6] for i in range(0, len(order), 6)]
if len(sets[-1]) < 6: sets[-1] += [h for h in order if h not in sets[-1]][:6 - len(sets[-1])]
STEPS, MS = 16, 50                                         # 16 frames of 50 ms = 0.8 s a set
assert len(sets) * STEPS % TURN == 0, 'the loop must end on a whole turn'
CELL, GAP = 200, 6; X0 = (630 - 3 * CELL - 2 * GAP) // 2; Y0 = 8
logo = fit(Image.open(LOGO).convert('RGBA'), 220, 52)
prev = [None] * 6; ims = []; g = 0
for hs in sets:
    while True:
        cols = rnd.sample(VIBRANT, 6)
        if all(c != p for c, p in zip(cols, prev)): break
    prev = cols
    for f in range(STEPS):
        can = Image.new('RGBA', (630, 500), (255, 255, 255, 255))
        for i, h in enumerate(hs):
            x, y = X0 + (i % 3) * (CELL + GAP), Y0 + (i // 3) * (CELL + GAP)
            can.paste(cols[i] + (255,), (x, y, x + CELL, y + CELL))
            can.alpha_composite(spin[h][g % TURN].crop(SPIN_BOX).resize((CELL, CELL), Image.LANCZOS), (x, y))
        can.alpha_composite(logo, ((630 - logo.width) // 2, Y0 + 2 * CELL + GAP + (500 - (Y0 + 2 * CELL + GAP) - logo.height) // 2))
        ims.append(can); g += 1
save_gif(f'{PRE}-cover.gif', ims, MS, 128, (255, 255, 255))
