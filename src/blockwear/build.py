"""Builds the hat catalog for /blockwear/ (python3 src/blockwear/build.py).

Writes, next to blockwear/index.html:
  hats.json     every hat: index-coded texture strip (each texel = colour slot + shade, so the page can recolour it),
                its colour slots, the quads the page draws, and a Blockbench template the page fills in to download
  clothes.json  the shirts and pants (the Wardrobe outfits) and clothes/<id>.png, their 64 x 64 clothing layers;
                clothes-allumeria/<id>.png, the same clothes on the Allumeria layout (see allumeria.py)
Every hat comes three ways: classic (8 x 8 head), and fitted to the Allumeria 6 x 6 head at 1 and 2 texels a pixel.
"""
import json, math, os, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
import gen5, gen7, allumeria
from PIL import Image
from gen5 import REG, bake2, normal, shade_of, RAMPS
from gen3 import rotate, png_b64
from gen2 import FACES

OUT = os.path.join(ROOT, 'blockwear')
NAMES = {'crown': 'Crown', 'top_hat': 'Top Hat', 'wizard_hat': 'Wizard Hat', 'viking_helmet': 'Viking Helmet',
         'cowboy_hat': 'Cowboy Hat', 'headphones': 'Headphones', 'party_hat': 'Party Hat', 'halo': 'Halo',
         'graduation_cap': 'Graduation Cap', 'propeller_beanie': 'Propeller Beanie', 'cat_ears': 'Cat Ears',
         'santa_hat': 'Santa Hat', 'chef_hat': 'Chef Hat', 'mushroom_cap': 'Mushroom Cap', 'flame_crown': 'Flame Crown',
         'rainbow_beanie': 'Rainbow Beanie', 'cyber_visor': 'Cyber Visor'}

def hat_entry(hat, r=1, cy=4, allum=False):
    """cy: the head's centre height in hat coordinates (4 classic, 3 Allumeria). allum: export facing +Z."""
    col, idx, W, H, uv, slots = bake2(hat, hat.els, r, 32 * r)
    q, lo, hi, els = [], [9] * 3, [-9] * 3, []
    for e in hat.els:
        for fc in e.faces:
            pts = [rotate(p, e.rot) for p in e.corners(fc)]
            wp = [(p[0] / 8, (p[1] - cy) / 8, p[2] / 8) for p in pts]          # head centre at the origin, 8 px = 1
            for p in wp:
                for i in range(3): lo[i] = min(lo[i], p[i]); hi[i] = max(hi[i], p[i])
            u1, v1, u2, v2 = uv[(id(e), fc)]
            UV = [(u1, v1), (u2, v1), (u2, v2), (u1, v2)]
            n = normal(pts)
            sides = [((0, 1, 2, 3), n)] + ([((1, 0, 3, 2), [-k for k in n])] if e.plane else [])
            for order, nn in sides:
                q.append([round(c, 4) for i in order for c in wp[i]] + [c for i in order for c in UV[i]] +
                         [1.0 if fc in e.glow else shade_of(nn)])
        # Blockbench template: head pivot at y 24. The Allumeria model faces +Z, so its hats are turned round.
        if not allum:
            lift = lambda p: [round(p[0], 4), round(p[1] + 24, 4), round(p[2], 4)]
            el = {'n': e.name, 'f': lift(e.f), 't': lift(e.t), 'uv': {fc: list(uv[(id(e), fc)]) for fc in e.faces}}
            if e.rot: el['o'] = lift(e.rot[2]); el['r'] = [e.rot[1] if e.rot[0] == a else 0 for a in 'xyz']
        else:
            turn = lambda p: [round(-p[0], 4) + 0.0, round(p[1] + 24, 4), round(-p[2], 4) + 0.0]
            fa, ta = turn(e.f), turn(e.t)
            SW = {'north': 'south', 'south': 'north', 'east': 'west', 'west': 'east', 'up': 'up', 'down': 'down'}
            el = {'n': e.name, 'f': [min(fa[i], ta[i]) for i in range(3)], 't': [max(fa[i], ta[i]) for i in range(3)],
                  'uv': {SW[fc]: list(uv[(id(e), fc)]) + ([180] if fc in ('up', 'down') else []) for fc in e.faces}}
            if e.rot:
                el['o'] = turn(e.rot[2]); ax = e.rot[0]
                el['r'] = [(-e.rot[1] if ax in 'xz' else e.rot[1]) if ax == a else 0 for a in 'xyz']
        els.append(el)
    return {'tw': W, 'th': H, 'F': hat.F, 'ft': hat.ft, 'idx': 'data:image/png;base64,' + png_b64(idx),
            'slots': slots, 'q': q, 'lo': lo, 'hi': hi, 'bb': els}

def main():
    hats = []
    for fn in gen7.HATS:
        REG.clear()
        hat = fn(); hat.cull(); hat.check(); gen7.zcheck(hat)
        fitted = allumeria.fit(hat); fitted.cull(); fitted.check(); allumeria.zcheck(fitted)
        hats.append({'id': hat.name, 'name': NAMES[hat.name], 'v': {
            'classic': hat_entry(hat),                                    # 8 x 8 head
            'allum1': hat_entry(fitted, 1, 3, True),                      # Allumeria 6 x 6 head, native
            'allum2': hat_entry(fitted, 2, 3, True)}})                    # Allumeria, twice the texels
        print(f'  {hat.name:17s} classic {len(hat.els):2d} parts, Allumeria {len(fitted.els):2d}')
    body = {'allum': allumeria.body_quads(shade_of, normal), 'allumRegions': allumeria.ALLUM_REGIONS}
    json.dump({'hats': hats, 'ramps': RAMPS, 'body': body}, open(os.path.join(OUT, 'hats.json'), 'w'), separators=(',', ':'))
    # the shirts and pants: the Wardrobe's 64 x 64 clothing layers (made by src/minecraft/convert.py)
    src = os.path.join(ROOT, 'agents', 'minecraft', 'skins')
    os.makedirs(os.path.join(OUT, 'clothes'), exist_ok=True)
    items = json.load(open(os.path.join(src, 'outfits.json')))['items']
    os.makedirs(os.path.join(OUT, 'clothes-allumeria'), exist_ok=True)
    for it in items:
        shutil.copyfile(os.path.join(src, it['id'] + '-64.png'), os.path.join(OUT, 'clothes', it['id'] + '.png'))
        allumeria.convert_clothes(Image.open(os.path.join(src, it['id'] + '-64.png')).convert('RGBA')).save(
            os.path.join(OUT, 'clothes-allumeria', it['id'] + '.png'), optimize=True)
    json.dump([{'id': it['id'], 'name': it['name']} for it in items], open(os.path.join(OUT, 'clothes.json'), 'w'), separators=(',', ':'))
    print(len(hats), 'hats,', len(items), 'outfits ->', OUT)

if __name__ == '__main__':
    main()
