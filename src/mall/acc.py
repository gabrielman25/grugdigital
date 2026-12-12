"""The Grug Mall's head accessories (/mall/acc/): blocky pieces made for the Minecraft character's 8 x 8 head.

Two sources, both Grug's own:
- Blockwear's hats (src/blockwear/ on the `blockwear*` branches: read its README). The build's hats.json is read here and
  only its `classic` version (the 8 x 8 head, one texel a pixel) is kept, with the texture already in its own colours.
- The older voxel packs on itch.io (Hats & Headgear, Kawaii Critter Hats, Winter Wonderland Hats, Y2K & Pastel Goth
  Headwear, Bows, Buns & Blooms): every head piece from each pack's public asset zoo (assets/<k>/<k>.obj + .png, and
  _emissive.png), fetched once into a folder (see fetch_voxel below) and turned into small JSON meshes.

    python3 src/mall/acc.py --hats <blockwear hats.json> --vox <folder of fetched zoo files>

writes mall/acc/index.json (the groups the Accessories tab shows, each piece's pack and file), mall/acc/bw.json (every
Blockwear piece) and mall/acc/vox/<id>.json + .png. The tab's pictures (mall/acc/thumbs.webp) are rendered from the
page itself by src/mall/thumbs.py afterwards.

Coordinates: a Blockwear quad is in head units (1 = 8 skin pixels), the head's centre at 0, front toward -z. A voxel OBJ
is in metres (1 m = 16 skin pixels), its origin the top of the head, front toward +z. The page turns both onto its own
head (front +z inside the model)."""
import argparse, base64, io, json, os, re
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'mall', 'acc')

# Blockwear's hats.json is in build order (gen8 ... gen16): which run of it is which group, and its itch.io pack
BW_GROUPS = [
    ('new', 'New', 81, 89, None),
    ('party', 'Party', 0, 23, ('Party Pack', 'https://polysw.itch.io/blockwear-blocky-hats')),
    ('cute', 'Cute', 23, 33, ('Cute Blocky Hats', 'https://polysw.itch.io/blockwear-cute-blocky-hats')),
    ('cool', 'Cool', 33, 43, None),
    ('fantasy', 'Fantasy', 43, 53, None),
    ('summer', 'Summer', 73, 81, None),
    ('hair', 'Hair', 53, 73, None),
]
# the voxel packs: zoo upload id on itch.zone (read from the iframe on each pack's page), slug, chip word
VOX = [
    (20783683, 'hats-headgear', 'Hats & Headgear', 'Headgear'),
    (20783638, 'kawaii-critter-hats', 'Kawaii Critter Hats', 'Critters'),
    (20783729, 'winter-wonderland-hats', 'Winter Wonderland Hats', 'Winter'),
    (20783722, 'y2k-pastel-goth-headwear', 'Y2K & Pastel Goth Headwear', 'Y2K'),
    (20783628, 'bows-buns-blooms', 'Bows, Buns & Blooms', 'Blooms'),
]
CREDIT = {'hats-headgear': 'Textures based on Pixel Perfection by XSSheep, CC BY-SA 4.0'}


def fetch_voxel(dest):
    """Downloads every head piece of the voxel packs into dest (zoo.json per pack, <slug>__<k>.obj/.png). Slow on
    purpose: itch.zone is asked one file at a time."""
    import subprocess, time
    os.makedirs(dest, exist_ok=True)
    for zid, slug, _, _ in VOX:
        zj = os.path.join(dest, f'{slug}.zoo.json')
        subprocess.run(['curl', '-sf', '-o', zj, f'https://html-classic.itch.zone/html/{zid}/zoo.json'], check=True)
        for it in json.load(open(zj))['items']:
            if it.get('wear') != 'head': continue
            k = it['k']
            for f in [k + '.obj', k + '.png'] + ([k + '_emissive.png'] if it.get('emi') else []):
                out = os.path.join(dest, f'{slug}__{f}')
                if not os.path.exists(out):
                    subprocess.run(['curl', '-sf', '-o', out, f'https://html-classic.itch.zone/html/{zid}/assets/{k}/{f}'])
                    time.sleep(.15)


def bw_texture(v):
    """A Blockwear index texture (texel = colour slot + shade) in the hat's own colours, as a PNG data URL."""
    raw = base64.b64decode(v['idx'].split(',', 1)[1])
    im = Image.open(io.BytesIO(raw)).convert('RGBA')
    slots = {s['id']: s for s in v['slots']}
    px = im.load(); out = Image.new('RGBA', im.size, (0, 0, 0, 0)); po = out.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            if a < 128: continue
            s = slots.get(round((r - 8) / 16))
            if not s: continue
            c = s['cols'][min(round((g - 8) / 16), len(s['cols']) - 1)]
            po[x, y] = (int(c[0:2], 16), int(c[2:4], 16), int(c[4:6], 16), 255)
    buf = io.BytesIO(); out.save(buf, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode()


def obj_mesh(path):
    """An OBJ (v / vt / vn, triangles or quads) -> {v, t, n, i} with shared corners merged."""
    V, T, N, out, idx, seen = [], [], [], {'v': [], 't': [], 'n': []}, [], {}
    for line in open(path):
        p = line.split()
        if not p: continue
        if p[0] == 'v': V.append([float(x) for x in p[1:4]])
        elif p[0] == 'vt': T.append([float(x) for x in p[1:3]])
        elif p[0] == 'vn': N.append([float(x) for x in p[1:4]])
        elif p[0] == 'f':
            corners = []
            for c in p[1:]:
                a = (c.split('/') + ['', ''])[:3]
                key = tuple(int(x) if x else 0 for x in a)
                if key not in seen:
                    seen[key] = len(out['v']) // 3
                    out['v'] += [round(x, 4) for x in V[key[0] - 1]]
                    out['t'] += [round(x, 5) for x in (T[key[1] - 1] if key[1] else (0, 0))]
                    out['n'] += [round(x) for x in (N[key[2] - 1] if key[2] else (0, 1, 0))]
                corners.append(seen[key])
            for k in range(1, len(corners) - 1): idx += [corners[0], corners[k], corners[k + 1]]
    out['i'] = idx
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--hats', required=True)
    ap.add_argument('--vox', required=True)
    ap.add_argument('--fetch', action='store_true', help='download the voxel packs into --vox first')
    a = ap.parse_args()
    if a.fetch: fetch_voxel(a.vox)
    os.makedirs(os.path.join(OUT, 'vox'), exist_ok=True)
    groups, items, bw = [], [], {}
    hats = json.load(open(a.hats))['hats']
    for gid, word, i0, i1, pack in BW_GROUPS:
        ids = []
        for h in hats[i0:i1]:
            v = h['v']['classic']
            bw[h['id']] = {'q': [[round(x, 4) for x in q] for q in v['q']], 'tw': v['tw'], 'th': v['th'], 'F': v['F'], 'ft': v['ft'],
                           'tex': bw_texture(v)}
            items.append({'id': h['id'], 'name': h['name'], 'src': 'bw', 'group': gid, 'slot': 'hair' if gid == 'hair' else 'hat',
                          'pack': pack[0] if pack else None, 'url': pack[1] if pack else None})
            ids.append(h['id'])
        groups.append({'id': gid, 'word': word, 'items': ids})
    for zid, slug, title, word in VOX:
        zj = os.path.join(a.vox, f'{slug}.zoo.json')
        if not os.path.exists(zj): zj = os.path.join(a.vox, '..', f'z{zid}', 'zoo.json')
        ids = []
        for it in json.load(open(zj))['items']:
            if it.get('wear') != 'head': continue
            k = it['k']; iid = 'v-' + k
            src = os.path.join(a.vox, f'{slug}__{k}')
            if not os.path.exists(src + '.obj'): print('missing', slug, k); continue
            m = obj_mesh(src + '.obj')
            json.dump(m, open(os.path.join(OUT, 'vox', iid + '.json'), 'w'), separators=(',', ':'))
            Image.open(src + '.png').save(os.path.join(OUT, 'vox', iid + '.png'), optimize=True)
            emi = os.path.exists(src + '_emissive.png')
            if emi: Image.open(src + '_emissive.png').save(os.path.join(OUT, 'vox', iid + '_e.png'), optimize=True)
            hair = k.startswith('hair_')
            items.append({'id': iid, 'name': it['name'], 'src': 'vox', 'group': slug, 'slot': 'hair' if hair else 'hat', 'emi': emi,
                          'glass': bool(it.get('glass')), 'pack': title, 'url': f'https://polysw.itch.io/{slug}', 'credit': CREDIT.get(slug)})
            ids.append(iid)
        groups.append({'id': slug, 'word': word, 'items': ids})
    for i, it in enumerate(items): it['cell'] = i
    json.dump({'groups': groups, 'items': items}, open(os.path.join(OUT, 'index.json'), 'w'), separators=(',', ':'))
    json.dump(bw, open(os.path.join(OUT, 'bw.json'), 'w'), separators=(',', ':'))
    print(len(items), 'pieces:', ', '.join(f"{g['word']} {len(g['items'])}" for g in groups))


if __name__ == '__main__':
    main()
