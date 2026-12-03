"""Blocky Props: medieval fantasy level props made the way the Blockwear hats and Blocky Pets are made (see
src/blockwear/README.md, src/blockpets/README.md and the blocky-hats skill), sized for a blocky avatar with an 8x8 head.

Geometry in pixels (16 px = 1 block = 1 m in the downloads): the prop stands on y = 0, faces -z, built from cubes and
planes on the pixel grid, one texel per pixel, one Lospec palette (AAP-64, like the pets), each colour group its own ramp
(a recolour slot), flat colour with a one-texel lighter top edge and only the details that say what the prop is (iron
hoops, planks, a lock, embers). Flames, crystals and the brew glow (unlit). Planes are cut with a solid one-texel outline.

A prop is parts with pivots (pets.Pet), and two looping clips of 2 s each: use (the chest opens, the bucket drops, the
fire flares) and idle (the flame flickers, the banner sways). Besides the pets' channel kinds, hrx / hry / hrz turn one
way only (amp * |sin|), like hop does for rises: a lid that opens and shuts.

Checked on every build like the pets (whole pixels, turns in 22.5 degree steps, no two faces sharing a plane, rotated
pieces included). Parts that touch leave the touching face off (off=['down'] on a flame, off=['up'] on a chain).
"""
import json, math, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'src', 'blockpets'))
import pets
from pets import Pet, fill, mk, cut, RP, R, REG, hexs, RAMPS

pets.CLIPS.clear(); pets.CLIPS.update({'use': 2.0, 'idle': 2.0})        # entry() reads these
OUT = os.path.join(ROOT, 'blocky-props')
GLOW = ['north', 'south', 'east', 'west', 'up']

# ------------------------------------------------------------------ ramps (AAP-64, dark to light)
WOOD = lambda: RP(32, 33, 34, 35)
PLANK = lambda: RP(63, 62, 61, 60, 59)
IRON = lambda: RP(30, 42, 41, 40)
STONE = lambda: RP(42, 41, 40, 39, 38)
GOLD = lambda: RP(34, 7, 8, 9)
FIRE = lambda: RP(4, 5, 6, 7, 8, 9)


def mark(fn):
    """A mark from a test on (face, Pt) returning a colour or None."""
    return fn


def ax(face, Pt):
    """The face's horizontal coordinate (x on north/south, z on east/west)."""
    return Pt[0] if face in ('north', 'south', 'up', 'down') else Pt[2]


def flames(prop, part, y, sizes, F, name='flame'):
    """A stack of glowing flame cubes from y, each narrower: sizes are (half width, height). The lowest has no bottom."""
    for i, (hw, hgt) in enumerate(sizes):
        c = fill(F, min(len(F) - 1, 2 + i))
        prop.box(part, (-hw, y, -hw), (hw, y + hgt, hw), c, f'{name}_{i}', off=['down'] if i == 0 else [], glow=GLOW)
        y += hgt


# ===================================================================== props
def barrel():
    prop = Pet('barrel', 'Barrel')
    W, I = WOOD(), IRON()
    def staves(face, Pt):
        if face in ('up', 'down'):
            if max(abs(Pt[0]), abs(Pt[2])) > 4: return W[1]                 # the rim of the lid
            if math.floor(Pt[0]) % 3 == 0: return W[1]                       # its planks
            return None
        if math.floor(ax(face, Pt)) % 3 == 0: return W[1]
    def hoops(face, Pt):
        if face in ('up', 'down'): return None
        if math.floor(Pt[1]) in (1, 12, 4, 9): return I[2]
    body = prop.part('body', (0, 0, 0), use=[('rz', 5, 0, 2)])
    prop.box(body, (-5, 0, -5), (5, 14, 5), fill(W, 2, hoops, staves), 'staves')
    prop.box(body, (-6, 3, -6), (6, 11, 6), fill(W, 2, hoops, staves), 'belly')
    return prop


def crate():
    prop = Pet('crate', 'Wooden Crate')
    W = PLANK()
    def frame(face, Pt):
        i, j = pets.AXES[face]
        a, b = Pt[i], Pt[j] - (7 if j == 1 else 0)
        if max(abs(a), abs(b)) > 5.5: return W[3]                           # the frame round each side
        if abs(a - b) < .8 or abs(a + b) < .8: return W[1]                  # the cross brace
        if math.floor(b) % 4 == 0: return W[1]                              # the planks behind
    body = prop.part('body', (0, 0, 0), use=[('hop', 2, 0, 2), ('rz', 3, 0, 1)])
    prop.box(body, (-7, 0, -7), (7, 14, 7), fill(W, 2, frame), 'crate')
    return prop


def treasure_chest():
    prop = Pet('treasure_chest', 'Treasure Chest')
    W, I, G = WOOD(), IRON(), GOLD()
    def bands(face, Pt):
        if face in ('north', 'south', 'up') and 3 <= abs(Pt[0]) < 4: return I[2]   # iron straps
        if face in ('east', 'west') and 3 <= abs(Pt[2]) < 4: return I[2]
    def coins(face, Pt):                                                   # the treasure, seen when the lid opens
        if face == 'up': return G[3] if (math.floor(Pt[0]) + math.floor(Pt[2])) % 3 == 0 else G[2]
    plate = mk('north', -1, 1, 6, 8, G[2])
    base = prop.part('base', (0, 0, 0))
    prop.box(base, (-7, 0, -5), (7, 8, 5), fill(W, 2, coins, plate, bands), 'base')
    lid = prop.part('lid', (0, 8, 5), base, use=[('hrx', 75, 0, 1)], idle=[('hrx', 4, 0, 2)])
    prop.box(lid, (-7, 8, -5), (7, 11, 5), fill(W, 2, bands), 'lid', off=['down'])
    prop.box(lid, (-7, 11, -4), (7, 12, 4), fill(W, 2, bands), 'lid_top')
    prop.box(lid, (-1, 8, -6), (1, 10, -5), fill(G, 2), 'lock')
    return prop


def brazier():
    prop = Pet('brazier', 'Brazier')
    I, F = IRON(), FIRE()
    embers = mk('up', -4, 4, -4, 4, F[1])
    stand = prop.part('stand', (0, 0, 0))
    prop.box(stand, (-4, 0, -4), (4, 1, 4), fill(I, 1), 'foot')
    prop.box(stand, (-1, 1, -1), (1, 9, 1), fill(I, 2), 'post')
    prop.box(stand, (-4, 9, -4), (4, 10, 4), fill(I, 1), 'bowl_base')
    prop.box(stand, (-5, 10, -5), (5, 13, 5), fill(I, 2, embers), 'bowl')
    fire = prop.part('fire', (0, 13, 0), stand, idle=[('ty', .6, 0, 5), ('ry', 10, 0, 3)], use=[('hop', 1, 0, 4), ('ry', 14, 0, 2)])
    flames(prop, fire, 13, [(3, 3), (2, 3), (1, 2)], F)
    return prop


def banner():
    prop = Pet('banner', 'Banner')
    W, G = WOOD(), GOLD()
    RED = RP(2, 3, 4, 5)
    pole = prop.part('pole', (0, 0, 0))
    prop.box(pole, (-1, 0, -1), (1, 36, 1), fill(W, 2), 'pole')
    prop.box(pole, (-7, 36, -1), (7, 37, 1), fill(W, 2), 'crossbar')
    prop.box(pole, (-1, 37, -1), (1, 39, 1), fill(G, 2), 'finial')
    def inside(x, y): return abs(x) <= 6 and 18 + 4 * (1 - abs(x) / 6) <= y <= 36   # a swallow-tail point at the bottom
    def cloth(e, face, u, v, w, h, Pt, f, r):
        if 31 <= Pt[1] < 33: return G[2]                                    # a gold band across
        return RED[2] if abs(Pt[0]) < 3 else RED[3] if Pt[0] < 0 else RED[1]  # the middle stripe, lit from one side
    from gen8 import outline_paint
    flag = prop.part('cloth', (0, 36, -1.5), pole, idle=[('rx', 5, 0, 1), ('rz', 2, .25, 1)], use=[('rx', 14, 0, 2), ('rz', 4, .25, 2)])
    prop.plane(flag, (-6, 18, -1.5), (6, 36, -1.5), 'north', outline_paint(inside, cloth, G[1]), 'cloth')
    return prop


def campfire():
    prop = Pet('campfire', 'Campfire')
    W, S, F = WOOD(), STONE(), FIRE()
    def charred(face, Pt):
        if abs(Pt[0]) < 3 and abs(Pt[2]) < 3: return W[0]                   # burnt where the fire is
    logs = prop.part('logs', (0, 0, 0))
    prop.box(logs, (-6, 0, -1), (6, 2, 1), fill(W, 2, charred), 'log_a')
    prop.box(logs, (-1, 1, -6), (1, 3, 6), fill(W, 2, charred), 'log_b')
    for i in range(8):
        a = i * math.pi / 4
        x, z = round(7.5 * math.cos(a)), round(7.5 * math.sin(a))
        prop.box(logs, (x - 1, 0, z - 1), (x + 1, 2, z + 1), fill(S, 2), f'stone_{i}')
    fire = prop.part('fire', (0, 3, 0), logs, idle=[('ty', .6, 0, 5), ('ry', 10, 0, 3)], use=[('hop', 1, 0, 4), ('ry', 16, 0, 2)])
    flames(prop, fire, 3, [(2, 3), (1, 3)], F)
    return prop


def lantern_post():
    prop = Pet('lantern_post', 'Lantern Post')
    W, S, I = WOOD(), STONE(), IRON()
    LIGHT = RP(7, 8, 9, 23)
    post = prop.part('post', (0, 0, 0))
    prop.box(post, (-3, 0, -3), (3, 2, 3), fill(S, 2), 'base')
    prop.box(post, (-1, 2, -1), (1, 28, 1), fill(W, 2), 'post')
    prop.box(post, (-1, 26, -8), (1, 27, -1), fill(W, 2), 'arm')
    lamp = prop.part('lantern', (0, 26, -6), post, idle=[('rz', 6, 0, 1)], use=[('rx', 16, 0, 2)])
    prop.box(lamp, (-1, 22, -7), (1, 26, -5), fill(I, 1), 'hook', off=['up'])
    prop.box(lamp, (-3, 21, -9), (3, 22, -3), fill(I, 2), 'roof')
    def frame(face, Pt):
        if face in ('up', 'down'): return None
        if abs(ax(face, Pt) - (0 if face in ('north', 'south') else -6)) >= 1.5: return I[1]   # the iron corners
    prop.box(lamp, (-2, 17, -8), (2, 21, -4), fill(LIGHT, 2, frame), 'glass', glow=['north', 'south', 'east', 'west'])
    prop.box(lamp, (-3, 16, -9), (3, 17, -3), fill(I, 2), 'floor')
    return prop


def cauldron():
    prop = Pet('cauldron', 'Witch\'s Cauldron')
    I = IRON()
    BREW = RP(15, 14, 13, 12, 11)
    def brew(face, Pt):
        if face == 'up': return BREW[3] if (math.floor(Pt[0]) * 2 + math.floor(Pt[2])) % 5 == 0 else BREW[2]
    pot = prop.part('pot', (0, 0, 0))
    prop.box(pot, (-6, 1, -6), (6, 9, 6), fill(I, 1, brew), 'pot', glow=['up'])
    prop.box(pot, (-7, 3, -7), (7, 7, 7), fill(I, 1), 'belly')
    for nm, a, b in (('front', (-7, 9, -7), (7, 10, -6)), ('back', (-7, 9, 6), (7, 10, 7)),
                     ('left', (-7, 9, -6), (-6, 10, 6)), ('right', (6, 9, -6), (7, 10, 6))):
        prop.box(pot, a, b, fill(I, 2), f'rim_{nm}')
    for i, (x, z) in enumerate(((-5, -5), (3, -5), (-5, 3), (3, 3))):
        prop.box(pot, (x, 0, z), (x + 2, 1, z + 2), fill(I, 0), f'foot_{i}', off=['up'])
    for i, (x, z, s, ph) in enumerate(((-3, -2, 2, 0), (2, 1, 1, .35), (-1, 3, 1, .7))):
        b = prop.part(f'bubble_{i}', (x, 9, z), pot, idle=[('hop', 2, ph, 1)], use=[('hop', 4, ph, 3)])
        prop.box(b, (x, 9, z), (x + s, 9 + s, z + s), fill(BREW, 3), f'bubble_{i}', off=['down'], glow=GLOW)
    return prop


def anvil():
    prop = Pet('anvil', 'Anvil')
    W, I = WOOD(), IRON()
    def rings(face, Pt):
        if face == 'up' and math.floor(math.hypot(Pt[0], Pt[2])) % 2 == 0: return W[1]   # the stump's growth rings
    stump = prop.part('stump', (0, 0, 0))
    prop.box(stump, (-5, 0, -5), (5, 6, 5), fill(W, 2, rings), 'stump')
    a = prop.part('anvil', (0, 6, 0), stump, use=[('rz', 1.5, 0, 8), ('hop', .5, 0, 8)])
    prop.box(a, (-4, 6, -3), (4, 8, 3), fill(I, 1), 'foot', off=['down'])
    prop.box(a, (-2, 8, -2), (2, 12, 2), fill(I, 1), 'waist')
    prop.box(a, (-6, 12, -3), (5, 15, 3), fill(I, 2), 'face')
    prop.box(a, (5, 13, -2), (8, 15, 2), fill(I, 2), 'horn')
    prop.box(a, (8, 14, -1), (10, 15, 1), fill(I, 2), 'horn_tip')
    return prop


def stone_well():
    prop = Pet('stone_well', 'Stone Well')
    W, S, I = WOOD(), STONE(), IRON()
    WATER = RP(17, 18, 19)
    def blocks(face, Pt):
        if face in ('up', 'down'): return None
        row = math.floor(Pt[1] / 2)
        if math.floor(Pt[1]) % 2 == 1 and (math.floor(ax(face, Pt)) + 2 * row) % 4 == 0: return S[1]   # the mortar
    well = prop.part('well', (0, 0, 0))
    for nm, a, b in (('front', (-8, 0, -8), (8, 8, -6)), ('back', (-8, 0, 6), (8, 8, 8)),
                     ('left', (-8, 0, -6), (-6, 8, 6)), ('right', (6, 0, -6), (8, 8, 6))):
        prop.box(well, a, b, fill(S, 2, blocks), f'wall_{nm}')
    prop.box(well, (-6, 0, -6), (6, 5, 6), fill(WATER, 1), 'water')
    prop.box(well, (-7, 8, -1), (-6, 20, 1), fill(W, 2), 'post_left')
    prop.box(well, (6, 8, -1), (7, 20, 1), fill(W, 2), 'post_right')
    prop.box(well, (-8, 20, -2), (8, 21, 2), fill(W, 2), 'beam')
    R2 = PLANK()
    for i, hw in enumerate((9, 7, 5, 3, 1)):
        prop.box(well, (-hw, 21 + i, -5), (hw, 22 + i, 5), fill(R2, 2), f'roof_{i}')
    pail = prop.part('bucket', (-.5, 20, -.5), well, use=[('ty', 3, 0, 1)], idle=[('rz', 4, 0, 1)])
    prop.box(pail, (-1, 12, -1), (0, 24, 0), fill(RP(61, 60, 59, 58), 1), 'rope', off=['up'])
    prop.box(pail, (-2, 9, -2), (1, 12, 1), fill(W, 2, mk('north south east west', -9, 9, 10, 11, I[2]), mk('up', -9, 9, -9, 9, WATER[2])), 'bucket')
    return prop


def signpost():
    prop = Pet('signpost', 'Signpost')
    W, P2 = WOOD(), PLANK()
    def planks(face, Pt):
        if face in ('north', 'south') and math.floor(Pt[1]) % 2 == 0 and 1 < abs(Pt[0]) < 7: return P2[1]   # the grain
    sign = prop.part('sign', (0, 0, 0), idle=[('rz', 1.2, 0, 1)])
    prop.box(sign, (-1, 0, -1), (1, 24, 1), fill(W, 2), 'post')
    boards = prop.part('boards', (0, 17, 0), sign, use=[('ry', 8, 0, 1)])
    prop.box(boards, (-9, 18, -2), (5, 22, 0), fill(P2, 3, planks), 'board_left')
    prop.box(boards, (-10, 19, -2), (-9, 21, 0), fill(P2, 3), 'board_left_tip')
    prop.box(boards, (-5, 12, 0), (9, 16, 2), fill(P2, 3, planks), 'board_right')
    prop.box(boards, (9, 13, 0), (10, 15, 2), fill(P2, 3), 'board_right_tip')
    return prop


def magic_crystals():
    prop = Pet('magic_crystals', 'Magic Crystals')
    S = STONE()
    C = RP(17, 18, 19, 20, 21)
    def facet(face, Pt):
        if face in ('east', 'west'): return C[2]                            # the darker facets
    rock = prop.part('rock', (0, 0, 0))
    prop.box(rock, (-6, 0, -5), (6, 3, 5), fill(S, 2), 'rock')
    prop.box(rock, (-4, 3, -3), (3, 4, 3), fill(S, 2), 'rock_top')
    c = fill(C, 3, facet)
    prop.box(rock, (-2, 2, -2), (2, 15, 2), c, 'crystal_a', rot=('y', 45, (0, 2, 0)), glow=GLOW)
    prop.box(rock, (-1, 15, -1), (1, 17, 1), c, 'crystal_a_tip', rot=('y', 45, (0, 2, 0)), off=['down'], glow=GLOW)
    prop.box(rock, (3, 1, -1), (5, 11, 1), c, 'crystal_b', rot=('z', -22.5, (4, 2, 0)), glow=GLOW)
    prop.box(rock, (3.5, 11, -.5), (4.5, 13, .5), c, 'crystal_b_tip', rot=('z', -22.5, (4, 2, 0)), off=['down'], glow=GLOW)
    prop.box(rock, (-5, 1, -4), (-2, 9, -1), c, 'crystal_c', rot=('z', 22.5, (-3.5, 2, -2.5)), glow=GLOW)
    prop.box(rock, (-4, 9, -3), (-3, 11, -2), c, 'crystal_c_tip', rot=('z', 22.5, (-3.5, 2, -2.5)), off=['down'], glow=GLOW)
    prop.box(rock, (0, 1, -5), (2, 7, -3), c, 'crystal_d', rot=('x', -22.5, (1, 2, -4)), glow=GLOW)
    shard = prop.part('shard', (0, 20, 0), rock, idle=[('ty', 1, 0, 1), ('ry', 20, 0, 1)], use=[('ty', 2.5, 0, 2), ('ry', 40, 0, 1)])
    prop.box(shard, (-1, 19, -1), (1, 22, 1), c, 'shard', rot=('y', 45, (0, 20, 0)), glow=GLOW + ['down'])
    return prop


PROPS = [treasure_chest, barrel, crate, brazier, banner, campfire, lantern_post, cauldron, anvil, stone_well, signpost,
         magic_crystals]


def main(only=None):
    os.makedirs(OUT, exist_ok=True)
    out, fails = [], []
    for fn in PROPS:
        REG.clear()
        prop = fn()
        if only and prop.id not in only: continue
        prop.cull()
        try: prop.check()
        except AssertionError as err: print('  FAIL', err); fails.append(prop.id); continue
        e, col = pets.entry(prop)
        out.append(e)
        print(f'  {prop.id:15s} {len(prop.parts):2d} parts, {len(prop.els):2d} pieces, {e["tris"]:4d} triangles, texture {e["tw"]}x{e["th"]}, {len(e["slots"])} colours')
    if fails: sys.exit('failed: ' + ', '.join(fails))
    json.dump({'pets': out, 'ramps': [[hexs(c) for c in r] for r in RAMPS], 'clips': pets.CLIPS},
              open(os.path.join(OUT, 'props.json'), 'w'), separators=(',', ':'))
    print('wrote', os.path.relpath(os.path.join(OUT, 'props.json'), ROOT), len(out), 'props')


if __name__ == '__main__':
    main(sys.argv[1:] or None)
