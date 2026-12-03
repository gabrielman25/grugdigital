"""Puts the Blocky Pets itch.io pack together from what make.mjs rendered (python3 src/blockpets/itch/assemble.py OUT).

Writes OUT/upload/:
  blocky-pets-full.zip        every pet: animated glTF and FBX, Blockbench (animated), OBJ in metres and in Roblox studs, the PNG
  blocky-pets-free.zip        the free tier (pack.json "free")
  blocky-pets-previewer.zip   the text-free 3D previewer (the page with data-icons), played in the browser on itch
  blocky-pets.gif             every pet walking and turning, each on its own vibrant colour
  blocky-pets-hero.gif        three pets, big
  blocky-pets-colours.gif     one pet recoloured
  blocky-pets-cover.gif       the cover (630 x 500): six pets at a time, a new six every 0.8 s, the logo below
"""
import json, os, random, re, shutil, sys, zipfile
from PIL import Image, ImageChops

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(os.path.join(HERE, '..', '..', '..'))
SITE = os.path.join(ROOT, 'blocky-pets')
OUT = sys.argv[1] if len(sys.argv) > 1 else 'itch-out'
UP = os.path.join(OUT, 'upload'); os.makedirs(UP, exist_ok=True)
CFG = json.load(open(os.path.join(HERE, os.environ.get('PACK', 'pack.json'))))   # PACK=pack-cats.json for the cats pack
TITLE, FOLDER = CFG.get('title', 'Blocky Pets'), CFG.get('folder', CFG.get('title', 'Blocky Pets'))
PRE = CFG['prefix']
PETS = json.load(open(os.path.join(SITE, 'pets.json')))['pets']
NAME = {p['id']: p['name'] for p in PETS}; IDS = CFG.get('pets') or [p['id'] for p in PETS]
VIBRANT = [(155, 227, 56), (79, 195, 247), (255, 111, 181), (255, 159, 64), (155, 108, 255), (255, 210, 63), (46, 196, 182), (255, 107, 107)]
LOGO = os.path.join(ROOT, 'src', 'blockwear', 'itch', 'grug-digital-logo.png')

# ------------------------------------------------------------------ the downloads
README = f"""{TITLE}, by Grug Digital (grugdigital.com)

{len(IDS)} animated pets built like Blockbench models: cubes and flat planes on the pixel grid, one texel per pixel
(the standard blocky 16 pixels a block), sized for a blocky avatar with an 8x8 head.

EACH PET (one folder each)
  <pet>.glb        glTF binary: the texture inside, pixel-sharp sampling, animations "walk" (1 s) and "idle" (2 s)
  <pet>.fbx        FBX 7.4 binary: the texture inside, the same two animations as takes, 24 frames a second
  <pet>.bbmodel    Blockbench (Generic Model): a group per body part at its pivot, both animations as keyframes
  <pet>.png        the texture
  OBJ/             OBJ + MTL + PNG, standing still, 1 unit = 1 m
  OBJ Roblox/      the same in Roblox studs (16 px = 3 studs, in scale with an R6 avatar with a 1.5-stud cube head)
  Every pet stands on the ground at the origin, facing -Z. glTF, FBX and OBJ: 1 unit = 1 block = 16 px = 1 m.
  The parts are separate meshes on a node tree (body, head, legs, tail, ears, wings), so they animate without bones.

IMPORTING
  Blender   File > Import > glTF 2.0 (.glb). The walk and idle are in the Action editor / NLA.
  Unity     Drop the .fbx (or the .glb with a glTF importer) into Assets; set the texture's Filter Mode to Point.
            The takes "walk" and "idle" show under the model's Animation tab: tick Loop Time on both.
  Godot     Drop the .glb into the project; the AnimationPlayer has walk and idle. Set the material's texture filter
            to Nearest for crisp pixels.
  Roblox    Use the 3D Importer on OBJ Roblox/<pet>.obj (or the .fbx, scaled by 3). The importer brings the meshes; animate
            the parts with your own scripts or the Animation Editor.
  Blockbench  Open the .bbmodel: the model, the texture and both animations are inside.

LICENCE
  Use them in your own games and projects, free or paid. Please don't resell or redistribute the files themselves.
"""

def pack_zip(name, ids):
    path = os.path.join(UP, name); F = os.path.join(OUT, 'files'); top = FOLDER + '/'
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        z.writestr(top + 'README.txt', README)
        for i in ids:
            d = f'{top}{NAME[i]}/'
            z.write(f'{F}/glb/{i}.glb', d + f'{i}.glb'); z.write(f'{F}/fbx/{i}.fbx', d + f'{i}.fbx')
            z.write(f'{F}/blockbench/{i}.bbmodel', d + f'{i}.bbmodel'); z.write(f'{F}/textures/{i}.png', d + f'{i}.png')
            for sub, label in (('obj', 'OBJ'), ('obj-roblox', 'OBJ Roblox')):
                for f in sorted(os.listdir(f'{F}/{sub}/{i}')): z.write(f'{F}/{sub}/{i}/{f}', f'{d}{label}/{f}')
    print(name, round(os.path.getsize(path) / 1e6, 2), 'MB')

pack_zip(f'{PRE}-full.zip', IDS)
pack_zip(f'{PRE}-free.zip', CFG['free'])

def previewer():
    d = os.path.join(OUT, 'previewer'); shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    html = open(os.path.join(SITE, 'index.html')).read()
    html = html.replace('<html lang="en">', '<html lang="en" data-icons>', 1)
    html = re.sub(r'<link rel="preload" href="/static/fonts/[^>]*>\s*<link rel="stylesheet" href="/static/fonts/allo.css">\s*', '', html)
    html = re.sub(r'<link rel="icon"[^>]*>\s*', '', html)
    html = re.sub(r'<title>.*?</title>', f'<title>{TITLE}</title>', html)
    open(os.path.join(d, 'index.html'), 'w').write(html)
    shutil.copy(os.path.join(SITE, 'export.js'), d)
    pj = json.load(open(os.path.join(SITE, 'pets.json'))); pj['pets'] = [p for p in pj['pets'] if p['id'] in IDS]   # only this pack's pets
    json.dump(pj, open(os.path.join(d, 'pets.json'), 'w'), separators=(',', ':'))
    path = os.path.join(UP, f'{PRE}-previewer.zip')
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for f in sorted(os.listdir(d)): z.write(os.path.join(d, f), f)
    print(f'{PRE}-previewer.zip', round(os.path.getsize(path) / 1e6, 2), 'MB')
previewer()

# ------------------------------------------------------------------ the pictures
def frames(sub, size, pad=24):
    """A sequence cropped to one square round everything that moves (so the pet stays put) and scaled to size x size."""
    d = os.path.join(OUT, 'frames', sub); fs = [os.path.join(d, f) for f in sorted(os.listdir(d)) if f.endswith('.png')]
    box = None
    for f in fs:
        b = Image.open(f).getchannel('A').getbbox()
        if b: box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
    x0, y0, x1, y1 = box; s = max(x1 - x0, y1 - y0) + 2 * pad; cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    sq = (cx - s // 2, cy - s // 2, cx - s // 2 + s, cy - s // 2 + s)
    return [Image.open(f).convert('RGBA').crop(sq).resize((size, size), Image.LANCZOS) for f in fs]

def fit(im, w, h):
    k = min(w / im.width, h / im.height); return im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)

def save_gif(name, ims, ms, colors=255):
    out = [im.convert('RGB').quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE) for im in ims]
    path = os.path.join(UP, name)
    out[0].save(path, save_all=True, append_images=out[1:], duration=ms, loop=0, optimize=True, disposal=1)
    print(name, out[0].size, len(out), 'frames', round(os.path.getsize(path) / 1e6, 2), 'MB')

spin = {i: frames(f'spin/{i}', 200) for i in IDS}; TURN = len(spin[IDS[0]])
cell = lambda i, f, s: spin[i][f % TURN] if s == 200 else spin[i][f % TURN].resize((s, s), Image.LANCZOS)

# every pet: a grid, each cell its own colour, all walking and turning together (2 s, 32 frames)
COLS = CFG.get('grid_cols', 5); C, G = 124, 4
rows = (len(IDS) + COLS - 1) // COLS; W, H = COLS * C + (COLS - 1) * G, rows * C + (rows - 1) * G
rnd = random.Random(3); colours = [VIBRANT[(k + rnd.randrange(2)) % len(VIBRANT)] for k in range(len(IDS))]
for k in range(1, len(IDS)):                         # no two neighbours the same colour
    while colours[k] == colours[k - 1] or (k >= COLS and colours[k] == colours[k - COLS]): colours[k] = rnd.choice(VIBRANT)
ims = []
for f in range(TURN):
    can = Image.new('RGBA', (W, H), (255, 255, 255, 255))
    for k, i in enumerate(IDS):
        x, y = k % COLS * (C + G), k // COLS * (C + G)
        can.paste(colours[k] + (255,), (x, y, x + C, y + C)); can.alpha_composite(cell(i, f, C), (x, y))
    ims.append(can)
save_gif(f'{PRE}.gif', ims, 62, 160)

# the hero: three pets big, each on its own colour
HC = 210; ims = []
hero = [frames(f'hero/{k}', HC, 30) for k in range(len(CFG['hero']))]
for f in range(len(hero[0])):
    can = Image.new('RGBA', (3 * HC + 2 * 5, HC), (255, 255, 255, 255))
    for k, h in enumerate(hero):
        x = k * (HC + 5); can.paste(VIBRANT[[2, 1, 4][k]] + (255,), (x, 0, x + HC, HC))
        can.alpha_composite(h[f], (x, 0))
    ims.append(can)
save_gif(f'{PRE}-hero.gif', ims, 62, 160)

# colours: one pet idling as its main colour changes
cf = frames('colours', 300, 30)
save_gif(f'{PRE}-colours.gif', [Image.alpha_composite(Image.new('RGBA', (300, 300), VIBRANT[6] + (255,)), f) for f in cf], 90, 128)

# the cover (630 x 500): six pets walking and turning, a new six and new colours every 0.8 s; the loop is whole turns
order = list(CFG.get('cover') or IDS); sets = [order[i:i + 6] for i in range(0, len(order), 6)]
if len(sets[-1]) < 6: sets[-1] += [i for i in order if i not in sets[-1]][:6 - len(sets[-1])]
STEPS, MS = 16, 50
while len(sets) * STEPS % TURN: sets.append(order[(len(sets) * 6) % len(order):][:6] + order[:max(0, 6 - len(order[(len(sets) * 6) % len(order):]))])   # whole turns
assert len(sets) * STEPS % TURN == 0, 'the loop must end on a whole turn'
CELL, GAP = 200, 6; X0 = (630 - 3 * CELL - 2 * GAP) // 2; Y0 = 8
logo = fit(Image.open(LOGO).convert('RGBA'), 220, 52)
prev = [None] * 6; ims = []; g = 0; rnd = random.Random(7)
for ps in sets:
    while True:
        cols = rnd.sample(VIBRANT, 6)
        if all(c != p for c, p in zip(cols, prev)): break
    prev = cols
    for f in range(STEPS):
        can = Image.new('RGBA', (630, 500), (255, 255, 255, 255))
        for k, i in enumerate(ps):
            x, y = X0 + (k % 3) * (CELL + GAP), Y0 + (k // 3) * (CELL + GAP)
            can.paste(cols[k] + (255,), (x, y, x + CELL, y + CELL)); can.alpha_composite(cell(i, g, CELL), (x, y))
        can.alpha_composite(logo, ((630 - logo.width) // 2, Y0 + 2 * CELL + GAP + (500 - (Y0 + 2 * CELL + GAP) - logo.height) // 2))
        ims.append(can); g += 1
save_gif(f'{PRE}-cover.gif', ims, MS, 128)
fit(Image.open(LOGO).convert('RGBA'), 480, 120).save(os.path.join(UP, 'grug-digital-logo.png'))
print('done')
