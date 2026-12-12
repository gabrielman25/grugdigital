"""Builds the hat catalog for /allumeria-skin-creator/ (python3 src/allumeria-skin-creator/build.py).

Writes, next to allumeria-skin-creator/index.html:
  hats.json     every hat: index-coded texture strip (each texel = colour slot + shade, so the page can recolour it),
                its colour slots, the quads the page draws, and a Blockbench template the page fills in to download
  clothes.json  the shirts and pants (the Wardrobe outfits): clothes/ and clothes-hd/ (their 64 and 128 clothing layers),
                clothes-allumeria/ and clothes-allumeria-hd/ (the same on the Allumeria layout, see allumeria.py), and for
                the Roblox model the paths of the Avatar Studio's own shirt and pants templates (/character/...)
Every hat comes three ways: classic (8 x 8 head), and fitted to the Allumeria 6 x 6 head at 1 and 2 texels a pixel.
"""
import json, math, os, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
import gen5, gen7, gen8, gen9, gen10, gen11, gen12, gen13, gen14, gen15, gen16, allumeria
from PIL import Image
from gen5 import REG, bake2, normal, shade_of, RAMPS
from gen3 import rotate, png_b64
from gen2 import FACES

OUT = os.path.join(ROOT, 'allumeria-skin-creator')
NAMES = {'crown': 'Crown', 'top_hat': 'Top Hat', 'wizard_hat': 'Wizard Hat', 'viking_helmet': 'Viking Helmet',
         'cowboy_hat': 'Cowboy Hat', 'headphones': 'Headphones', 'party_hat': 'Party Hat', 'halo': 'Halo',
         'graduation_cap': 'Graduation Cap', 'propeller_beanie': 'Propeller Beanie', 'cat_ears': 'Cat Ears',
         'santa_hat': 'Santa Hat', 'chef_hat': 'Chef Hat', 'mushroom_cap': 'Mushroom Cap', 'flame_crown': 'Flame Crown',
         'rainbow_beanie': 'Rainbow Beanie', 'cyber_visor': 'Cyber Visor', 'pirate_hat': 'Pirate Hat', 'bunny_ears': 'Bunny Ears',
         'frog_hat': 'Frog Hat', 'beret': 'Beret', 'alien_antennae': 'Alien Antennae', 'ninja_headband': 'Ninja Headband',
         'coquette_bow': 'Coquette Bow', 'bow_beret': 'Bow Beret', 'lace_bonnet': 'Lace Bonnet', 'fawn_ears': 'Fawn Ears',
         'princess_tiara': 'Princess Tiara', 'bow_headband': 'Polka Bow Headband', 'fluffy_earmuffs': 'Fluffy Earmuffs',
         'pink_santa_hat': 'Pink Santa Hat', 'flower_crown': 'Flower Crown', 'strawberry_hat': 'Strawberry Hat',
         'backwards_cap': 'Backwards Cap', 'knit_beanie': 'Knit Beanie', 'trapper_ushanka': 'Trapper Ushanka',
         'iron_horns': 'Iron Horns', 'spiky_headphones': 'Spiky Headphones', 'shades_up': 'Shades Up',
         'captain_hat': 'Captain Hat', 'wanderer_hood': 'Wanderer Hood', 'space_helmet': 'Space Helmet',
         'tactical_helmet': 'Tactical Helmet', 'great_helm': "Knight's Great Helm", 'jester_hat': 'Jester Hat',
         'hennin': 'Hennin', 'archer_cap': "Archer's Cap", 'kettle_helm': 'Kettle Helm', 'elf_ears': 'Elf Ears',
         'druid_antlers': 'Druid Antlers', 'unicorn_horn': 'Unicorn Horn', 'winged_helm': 'Winged Helm',
         'arcane_circlet': 'Arcane Circlet', 'long_hair': 'Long Hair', 'high_ponytail': 'High Ponytail',
         'space_buns': 'Space Buns', 'twin_tails': 'Twin Tails', 'bob_cut': 'Bob Cut', 'messy_bun': 'Messy Bun',
         'long_braid': 'Long Braid', 'wavy_hair': 'Wavy Hair', 'pixie_cut': 'Pixie Cut', 'curly_afro': 'Curly Afro',
         'buzz_cut': 'Buzz Cut', 'side_part': 'Side Part', 'quiff': 'Quiff', 'spiky_hair': 'Spiky Hair', 'mohawk': 'Mohawk',
         'man_bun': 'Man Bun', 'curtain_bangs': 'Curtain Bangs', 'shaggy_hair': 'Shaggy Hair', 'locs': 'Locs',
         'high_top_fade': 'High-Top Fade',
         'coral_sun_hat': 'Coral Sun Hat', 'cobalt_sun_visor': 'Cobalt Sun Visor', 'crimson_fascinator': 'Crimson Fascinator',
         'violet_fedora': 'Violet Fedora',
         'snorkel_mask': 'Snorkel Mask', 'sunny_bucket_hat': 'Sunny Bucket Hat', 'hibiscus_clip': 'Hibiscus Clip',
         'breeze_headscarf': 'Breeze Headscarf',
         'dino_hood': 'Dino Hood', 'chicken_hat': 'Chicken Hat', 'traffic_cone': 'Traffic Cone', 'bear_beanie': 'Bear Beanie',
         'gamer_headset': 'Gamer Headset', 'devil_horns': 'Devil Horns', 'flat_snapback': 'Flat Snapback', 'sprout': 'Sprout'}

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

# The Avatar Studio's shirt templates paint bare skin (hands, short sleeves, necklines) in its peach. On the mannequin
# that paint is cleared, so the wood shows: skin-coloured pixels joined to an arm's cuff, the arm's underside, the
# front's neckline or the top. Saved as runs [y, x, length] per shirt and cleared in the page before the studio's look.
RB_TORSO = {'F': (231, 74, 128, 128), 'U': (231, 8, 128, 64)}
RB_LIMBS = [{'L': (19, 355, 64, 128), 'B': (85, 355, 64, 128), 'R': (151, 355, 64, 128), 'F': (217, 355, 64, 128), 'D': (217, 485, 64, 64)},
            {'F': (308, 355, 64, 128), 'L': (374, 355, 64, 128), 'B': (440, 355, 64, 128), 'R': (506, 355, 64, 128), 'D': (308, 485, 64, 64)}]

def skin_key(path):
    import colorsys
    im = Image.open(path).convert('RGBA'); px = im.load(); m = set()
    def skin(p):
        r, g, b, a = p
        if a < 128: return False
        h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        return 15 / 360 <= h <= 34 / 360 and .22 <= s <= .5 and v >= .55
    def fill(rect, seeds):
        x0, y0, w, h = rect; st = [p for p in seeds if skin(px[p])]
        while st:
            x, y = st.pop()
            if (x, y) in m: continue
            m.add((x, y))
            for X, Y in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if x0 <= X < x0 + w and y0 <= Y < y0 + h and (X, Y) not in m and skin(px[X, Y]): st.append((X, Y))
    every = lambda r: [(x, y) for x in range(r[0], r[0] + r[2]) for y in range(r[1], r[1] + r[3])]
    for L in RB_LIMBS:
        for f in 'FBLR': x0, y0, w, h = L[f]; fill(L[f], [(x, y0 + h - 1) for x in range(x0, x0 + w)])
        fill(L['D'], every(L['D']))
    x0, y0, w, h = RB_TORSO['F']; fill(RB_TORSO['F'], [(x, y0) for x in range(x0, x0 + w)])
    fill(RB_TORSO['U'], every(RB_TORSO['U']))
    runs = []
    for y in sorted({p[1] for p in m}):
        xs = sorted(p[0] for p in m if p[1] == y); start = prev = xs[0]
        for x in xs[1:] + [None]:
            if x is not None and x == prev + 1: prev = x; continue
            runs.append([y, start, prev - start + 1])
            if x is not None: start = prev = x
    return runs

def main():
    hats = []
    for fn in gen16.HATS:
        REG.clear()
        hat = fn(); hat.cull(); hat.check(); gen7.zcheck(hat)
        fitted = allumeria.fit(hat); fitted.cull(); fitted.check(); allumeria.zcheck(fitted)
        hats.append({'id': hat.name, 'name': NAMES[hat.name], 'v': {
            'classic': hat_entry(hat),                                    # 8 x 8 head (Minecraft and Roblox models)
            'classic2': hat_entry(hat, 2),                                # the same, twice the texels (16 x 16 head detail)
            'allum1': hat_entry(fitted, 1, 3, True),                      # Allumeria 6 x 6 head, native
            'allum2': hat_entry(fitted, 2, 3, True)}})                    # Allumeria, twice the texels
        print(f'  {hat.name:17s} classic {len(hat.els):2d} parts, Allumeria {len(fitted.els):2d}')
    body = {'allum': allumeria.body_parts(shade_of, normal), 'allumRegions': allumeria.ALLUM_REGIONS}
    json.dump({'hats': hats, 'ramps': RAMPS, 'body': body}, open(os.path.join(OUT, 'hats.json'), 'w'), separators=(',', ':'))

    # the shirts and pants: the Wardrobe's clothing layers (made by src/minecraft/convert.py) at 64 and 128, the same
    # moved onto the Allumeria layout, and for the Roblox model the Avatar Studio's own templates (used where they are)
    src = os.path.join(ROOT, 'agents', 'minecraft', 'skins')
    dirs = {d: os.path.join(OUT, d) for d in ('clothes', 'clothes-hd', 'clothes-allumeria', 'clothes-allumeria-hd')}
    for d in dirs.values(): os.makedirs(d, exist_ok=True)
    items = json.load(open(os.path.join(src, 'outfits.json')))['items']
    out = []
    for it in items:
        i = it['id']
        lo, hi = os.path.join(src, i + '-64.png'), os.path.join(src, i + '-128.png')
        shutil.copyfile(lo, os.path.join(dirs['clothes'], i + '.png'))
        shutil.copyfile(hi, os.path.join(dirs['clothes-hd'], i + '.png'))
        allumeria.convert_clothes(Image.open(lo).convert('RGBA')).save(os.path.join(dirs['clothes-allumeria'], i + '.png'), optimize=True)
        allumeria.convert_clothes(Image.open(hi).convert('RGBA'), 2).save(os.path.join(dirs['clothes-allumeria-hd'], i + '.png'), optimize=True)
        if i.startswith('look-'):
            base = f'/character/looks/{i[5:]}/'; shirt, pants = base + 'shirt.png', base + 'pants.png'
        else:
            base = f'/character/wardrobe/{i}/'; shirt, pants = base + 'shirt.webp', base + 'pants.webp'
        for f in (shirt, pants): assert os.path.exists(os.path.join(ROOT, f.lstrip('/'))), f
        out.append({'id': i, 'name': it['name'], 'rbx': [shirt, pants], 'key': skin_key(os.path.join(ROOT, shirt.lstrip('/')))})
    json.dump(out, open(os.path.join(OUT, 'clothes.json'), 'w'), separators=(',', ':'))

    # the mannequin: the owner's base skin, under the clothes on every avatar (tinted in the page, never in a download)
    mq = Image.open(os.path.join(HERE, 'mannequin.png')).convert('RGBA')
    mq.save(os.path.join(OUT, 'mannequin.png'), optimize=True)
    allumeria.convert_clothes(mq, 1, whole=True).save(os.path.join(OUT, 'mannequin-allumeria.png'), optimize=True)
    print(len(hats), 'hats,', len(items), 'outfits ->', OUT)

if __name__ == '__main__':
    main()
