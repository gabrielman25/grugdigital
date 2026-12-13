"""Blockwear's hats and hairstyles for the Minecraft character in the Roblox to Minecraft lobby (the owner's call,
December 2026: Blockwear's pieces are for the Minecraft character only; Blocky and Kenney wear the Clothing tab's).

Blockwear lives on the branch blockwear-mall-hats (allumeria-skin-creator/hats.json, built by src/blockwear/build.py
there). This takes each piece's classic version (the 8 x 8 head, one texel a pixel) with its own colours and writes
roblox-to-minecraft/convert/play/hats/: index.json (quads, in head units: x and z -0.5..0.5, y 0 at the middle of the head,
the front at -z, as Blockwear has them) and one PNG per piece (every animation frame, stacked).

  git show origin/blockwear-mall-hats:allumeria-skin-creator/hats.json > /tmp/hats.json
  python3 src/minecraft/lobby/blockwear_hats.py /tmp/hats.json
"""
import base64, io, json, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
OUT = os.path.join(ROOT, 'roblox-to-minecraft', 'convert', 'play', 'hats')
HAIR = {'long_hair', 'high_ponytail', 'space_buns', 'twin_tails', 'bob_cut', 'messy_bun', 'long_braid', 'wavy_hair', 'pixie_cut', 'curly_afro',
        'buzz_cut', 'side_part', 'quiff', 'spiky_hair', 'mohawk', 'man_bun', 'curtain_bangs', 'shaggy_hair', 'locs', 'high_top_fade'}
d = json.load(open(sys.argv[1]))
os.makedirs(OUT, exist_ok=True)
index = []
for h in d['hats']:
    v = h['v']['classic']
    im = Image.open(io.BytesIO(base64.b64decode(v['idx'].split(',', 1)[1]))).convert('RGBA')
    slots = {s['id']: s for s in v['slots']}
    px = im.load(); out = Image.new('RGBA', im.size, (0, 0, 0, 0)); po = out.load()
    for y in range(im.size[1]):
        for x in range(im.size[0]):
            r, g, b, a = px[x, y]
            if a < 128: continue
            s = slots.get(round((r - 8) / 16))
            if not s: continue
            c = s['cols'][min(round((g - 8) / 16), len(s['cols']) - 1)]
            po[x, y] = (int(c[0:2], 16), int(c[2:4], 16), int(c[4:6], 16), 255)
    out.save(os.path.join(OUT, h['id'] + '.png'))
    index.append({'id': h['id'], 'name': h['name'], 'kind': 'hair' if h['id'] in HAIR else 'hat', 'tw': v['tw'], 'th': v['th'], 'F': v['F'], 'ft': v['ft'],
                  'q': [[round(n, 4) for n in a] for a in v['q']]})
json.dump(index, open(os.path.join(OUT, 'index.json'), 'w'), separators=(',', ':'))
print(len(index), 'pieces', sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)) // 1024, 'KB')
