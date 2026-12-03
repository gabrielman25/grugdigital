"""Round 11: medieval and fantasy. Ten hats: a knight's great helm, a jester's hat, a hennin, elf ears, druid antlers,
a unicorn horn, an archer's cap, a kettle helm, a winged helm and an arcane circlet (its crystal floats and glows).
Original designs. Same rules as the rest (see gen9.py and the README): whole pixels, no z-fighting, cubes for bulk and
planes for thin things, hard-edged planes with a solid one-texel outline, flat colour with a lighter top edge, one Lospec
palette a hat, every colour group its own ramp (a colour slot), no painted icons.
Head: x/z -4..4, y 0..8, front toward -z."""
import math
import gen10
from gen3 import Hat, SIDES
from gen5 import ramp
from gen4 import flat
from gen2 import lospec, R
from gen8 import outline_paint
from gen10 import ring


def seg_dist(x, y, a, b):
    """Distance from (x, y) to the segment a-b, and how far along it (0..1) the nearest point is."""
    dx, dy = b[0] - a[0], b[1] - a[1]
    t = max(0., min(1., ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)))
    return math.hypot(x - a[0] - t * dx, y - a[1] - t * dy), t


def zchain(hat, x, y, segs, paint, name):
    """A floppy point made of cubes turned about z (each a multiple of 22.5 degrees), each starting where the last one
    ends. segs: (angle, length, thickness, (z0, z1)); a z-turn keeps front and back faces in z planes, so every piece
    gets its own depth. Returns the end point."""
    for i, (ang, L, t, (z0, z1)) in enumerate(segs):
        o = 1 if i else 0                                              # overlap the joint so no gap opens
        hat.add((x - t / 2, y - o, z0), (x + t / 2, y + L, z1), paint, f'{name}_{i}', rot=('z', ang, (x, y, 0)),
                off=['down'] if i else ())
        a = math.radians(ang)
        x, y = round(x - L * math.sin(a), 4), round(y + L * math.cos(a), 4)
    return x, y


def xchain(hat, y, z, segs, paint, name):
    """As zchain, turned about x (toward +z, the back). segs: (angle, length, thickness, (x0, x1))."""
    for i, (ang, L, t, (x0, x1)) in enumerate(segs):
        o = 1 if i else 0
        hat.add((x0, y - o, z - t / 2), (x1, y + L, z + t / 2), paint, f'{name}_{i}', rot=('x', ang, (0, y, z)),
                off=['down'] if i else ())
        a = math.radians(ang)
        y, z = round(y + L * math.cos(a), 4), round(z + L * math.sin(a), 4)
    return y, z


# ------------------------------------------------------------------ medieval
def great_helm():
    """A knight's great helm: a steel barrel over the whole head, an eye slit, a brass brow band and centre strap,
    breathing holes on one cheek, and a red crest on top."""
    P = lospec('endesga-32')
    hat = Hat('great_helm', 'Endesga 32')
    STEEL = ramp(P, 24, 23, 22, 21, 20)
    BRASS = ramp(P, 4, 9, 10, 11)
    PLUME = ramp(P, 6, 7, 8, 29)
    def face(e, fc, u, v, w, h, Pt, f, r):
        x, y = Pt[0], Pt[1]
        if fc in SIDES and 5 <= y < 6: return BRASS[2]                         # the brow band
        if fc == 'north':
            if abs(x) < 1 and y < 5: return R(BRASS, 2)                        # the centre strap
            if 4 <= y < 5 and abs(x) < 4: return STEEL[0]                      # the eye slit
    hat.add((-5, -1, -5), (5, 9, 5), flat(STEEL, 2, face), 'shell')
    hat.add((-4, 9, -4), (4, 10, 4), flat(STEEL, 3), 'top')
    # a plume rising from the top and falling down the back
    path = [(-2.5, 10), (-1, 13.4), (2, 15), (5.5, 13.6), (8, 9.5), (8.6, 6.5)]
    def near(z, y):
        best = None
        for i in range(len(path) - 1):
            d, t = seg_dist(z, y, path[i], path[i + 1])
            k = (i + t) / (len(path) - 1)
            w = 2.1 * math.sin(math.pi * min(1, .18 + k * .9)) ** .7 + .25
            if d <= w and (best is None or d - w < best[0]): best = (d - w, k)
        return best
    def cfill(e, fc, u, v, w, h, Pt, f, r):
        z, y = Pt[2], Pt[1]
        if math.floor(z + y * .7) % 3 == 0: return PLUME[1]                    # feather streaks
        return PLUME[3] if y > 14 else PLUME[2]
    hat.add((0, 6, -4), (0, 17, 10), outline_paint(lambda z, y: y >= 10 and near(z, y) is not None or (z > 4.5 and near(z, y) is not None),
                                                  cfill, PLUME[0], ('z', 'y')), 'crest', faces=['east'])
    return hat


def jester_hat():
    """A two-colour jester's hat with a gold trim and three floppy points, each ending in a gold bell."""
    P = lospec('resurrect-64')
    hat = Hat('jester_hat', 'Resurrect 64')
    PURPLE = ramp(P, 49, 50, 51, 52)
    GREEN = ramp(P, 29, 30, 31, 32)
    GOLD = ramp(P, 20, 17, 18, 27)
    def halves(e, fc, u, v, w, h, Pt, f, r):
        if fc in SIDES and Pt[1] < 7: return R(GOLD, 2 + (1 if v == 0 else 0))  # the trim
        left = Pt[0] < 0 if fc in ('north', 'south', 'up', 'down') else fc == 'west'
        return R(PURPLE if left else GREEN, 2 + (1 if fc in SIDES and v == 0 else 0) - (1 if fc == 'down' else 0))
    hat.add((-5, 6, -5), (5, 10, 5), halves, 'cap')
    hat.add((-4, 10, -4), (4, 11, 4), halves, 'top')
    bell = flat(GOLD, 2)
    def point(s, rmp, nm):
        segs = [(s * 45, 4, 3, (-1.5, 1.5)), (s * 90, 3, 2, (-1, 1)), (s * 135, 3, 2, (-.75, 1.25))]
        ex, ey = zchain(hat, s * -2.5, 10.5, segs, flat(rmp, 2), nm)
        a = math.radians(s * 135); bx, by = ex - math.sin(a), ey + math.cos(a)
        hat.add((bx - 1.5, by - 1.5, -1.25), (bx + 1.5, by + 1.5, .75), bell, f'{nm}_bell', rot=('z', s * 135, (bx, by, 0)))
    point(1, GREEN, 'point_left')                     # the opposite colour to the cap's half under it
    point(-1, PURPLE, 'point_right')
    segs = [(45, 4, 3, (-1.5, 1.5)), (90, 3, 2, (-1, 1)), (135, 3, 2, (-.75, 1.25))]
    ey, ez = xchain(hat, 10.5, .5, segs, flat(PURPLE, 2), 'point_back')
    a = math.radians(135); by, bz = ey + math.cos(a), ez + math.sin(a)
    hat.add((-1.25, by - 1.5, bz - 1.5), (.75, by + 1.5, bz + 1.5), bell, 'point_back_bell', rot=('x', 135, (0, by, bz)))
    return hat


def hennin():
    """A tall cone hat leaning back, on a gold band, with a long veil flowing from its tip."""
    P = lospec('pear36')
    hat = Hat('hennin', 'Pear36')
    ROSE = ramp(P, 30, 32, 33, 34, 35)
    GOLD = ramp(P, 2, 3, 4)
    VEIL = ramp(P, 33, 35, 15)
    hat.add((-5, 7, -5), (5, 9, 5), flat(GOLD, 1), 'band')
    rose = flat(ROSE, 2)
    for i, (a, b) in enumerate((((-4, 9, -4), (4, 11, 4)), ((-3, 11, -2), (3, 14, 4)), ((-2, 14, 0), (2, 17, 4)),
                                ((-1, 17, 1), (1, 20, 4)), ((-1, 20, 2), (1, 22, 4)))):
        hat.add(a, b, rose, f'cone_{i}')
    def centre(y): return 3.5 + 6 * math.sin((21.5 - y) / 18.5 * math.pi / 2)
    def veil(z, y):
        if not 3 <= y <= 21.5: return False
        return abs(z - centre(y)) <= .7 + 2.1 * (21.5 - y) / 18.5
    def vfill(e, fc, u, v, w, h, Pt, f, r):
        z, y = Pt[2], Pt[1]
        if abs(z - centre(y) - .3) < .5 and y < 18: return VEIL[1]                # a fold down the middle
        return VEIL[2]
    hat.add((0, 3, 3), (0, 22, 12), outline_paint(veil, vfill, VEIL[0], ('z', 'y')), 'veil', faces=['east'])
    return hat


def archer_cap():
    """A green archer's cap: a pointed peak at the front, the back brim turned up, a leather band and a long red feather."""
    P = lospec('apollo')
    hat = Hat('archer_cap', 'Apollo')
    GREEN = ramp(P, 6, 7, 8, 9)
    LEATHER = ramp(P, 19, 20, 21)
    FEATHER = ramp(P, 25, 26, 27, 28)
    def band(e, fc, u, v, w, h, Pt, f, r):
        if fc in SIDES and 7 <= Pt[1] < 8: return LEATHER[1]
    green = flat(GREEN, 2)
    hat.add((-5, 7, -5), (5, 10, 5), flat(GREEN, 2, band), 'crown')
    hat.add((-4, 10, -4), (4, 11, 4), green, 'top')
    hat.add((-2, 11, -3), (2, 12, 3), green, 'ridge')
    hat.add((-3, 7, -7), (3, 8, -5), flat(GREEN, 1), 'peak')
    hat.add((-1, 7, -8), (1, 8, -7), flat(GREEN, 1), 'peak_tip')
    hat.add((-5, 7, 5), (5, 12, 6), green, 'brim_back')
    a, b = (-3, 8.5), (8.5, 15.2)
    def feather(z, y):
        d, t = seg_dist(z, y, a, b)
        return d <= 1.5 * math.sin(math.pi * t) ** .6 + .15
    def ffill(e, fc, u, v, w, h, Pt, f, r):
        d, t = seg_dist(Pt[2], Pt[1], a, b)
        return FEATHER[1] if d < .45 else FEATHER[2]                            # the quill
    hat.add((5.5, 7, -4), (5.5, 16, 10), outline_paint(feather, ffill, FEATHER[0], ('z', 'y')), 'feather', faces=['east'])
    return hat


def kettle_helm():
    """A kettle helm: a round steel cap with a comb on top, a ring of rivets and a wide flat brim."""
    P = lospec('endesga-32')
    hat = Hat('kettle_helm', 'Endesga 32')
    STEEL = ramp(P, 24, 23, 22, 21, 20)
    def rivets(e, fc, u, v, w, h, Pt, f, r):
        if fc in SIDES and 7 <= Pt[1] < 8:
            a = Pt[0] if fc in ('north', 'south') else Pt[2]
            if math.floor(a) % 3 == 0: return STEEL[4]
    hat.add((-5, 6, -5), (5, 9, 5), flat(STEEL, 2, rivets), 'dome')
    hat.add((-4, 9, -4), (4, 10, 4), flat(STEEL, 2), 'top')
    hat.add((-1, 10, -3), (1, 11, 3), flat(STEEL, 3), 'comb')
    brim = lambda x, z: abs(x) <= 7 and abs(z) <= 7 and abs(x) + abs(z) <= 11.5
    hat.add((-7, 6.5, -7), (7, 6.5, 7), outline_paint(brim, lambda *k: STEEL[2], STEEL[0], ('x', 'z')), 'brim', faces=['up'])
    return hat


# ------------------------------------------------------------------ fantasy
def elf_ears():
    """Long pointed elf ears swept back, and a gold circlet with three leaves at the brow."""
    P = lospec('apollo')
    hat = Hat('elf_ears', 'Apollo')
    SKIN = ramp(P, 14, 15, 16, 17)
    GOLD = ramp(P, 20, 21, 22, 23)
    LEAF = ramp(P, 7, 8, 9, 10)
    a, b = (1.2, 4.2), (4.6, 11.8)
    def ear(z, y):
        d, t = seg_dist(z, y, a, b)
        return d <= 2 * (1 - t) ** .75 + .2
    def efill(e, fc, u, v, w, h, Pt, f, r):
        d, t = seg_dist(Pt[2], Pt[1], a, b)
        return SKIN[1] if d < .5 and .1 < t < .55 else SKIN[2]                 # the fold inside the ear
    for s, nm, fc in ((-1, 'left', 'west'), (1, 'right', 'east')):
        hat.add((s * 4.5, 1, .5), (s * 4.5, 13, 6.5), outline_paint(ear, efill, SKIN[0], ('z', 'y')), f'ear_{nm}',
                faces=[fc], rot=('y', s * 45, (s * 4.5, 6, .5)))
    ring(hat, 6, 7, flat(GOLD, 2), 'circlet')
    def leaves(x, y):
        if abs(x) <= .9 and 6 <= y <= 9.6 - abs(x) * 1.2: return True         # the middle leaf, upright
        for s in (-1, 1):
            d, t = seg_dist(x, y, (s * .8, 6.4), (s * 3.2, 8.2))
            if d <= .95 * math.sin(math.pi * min(1, t + .15)) + .1: return True
        return False
    def lfill(e, fc, u, v, w, h, Pt, f, r): return LEAF[3] if Pt[1] > 7.5 and Pt[0] < 0 else LEAF[2]
    hat.add((-4, 6, -5.5), (4, 10, -5.5), outline_paint(leaves, lfill, LEAF[0]), 'leaves', faces=['north'])
    return hat


def druid_antlers():
    """Branching antlers rising out of a leafy wreath with a few red berries."""
    P = lospec('endesga-32')
    hat = Hat('druid_antlers', 'Endesga 32')
    BONE = ramp(P, 5, 4, 3, 2)
    LEAF = ramp(P, 15, 14, 13, 12)
    BERRY = ramp(P, 6, 7, 8)
    def wreath(e, fc, u, v, w, h, Pt, f, r):
        a = Pt[0] if fc in ('north', 'south') else Pt[2]
        k = math.floor(a) + math.floor(Pt[1])
        if fc in SIDES and math.floor(Pt[1]) == 6 and math.floor(a) % 4 == 1: return BERRY[2]
        if k % 3 == 0: return LEAF[3 if fc != 'down' else 1]                  # leaf tips catching the light
    ring(hat, 6, 8, flat(LEAF, 2, wreath), 'wreath')
    def antler(s):
        beam = [(s * 3.6, 7.2), (s * 6, 10), (s * 7.4, 13.2), (s * 7, 16.3)]
        tines = [((s * 6.5, 11), (s * 9.6, 12.6)), ((s * 7.3, 13.4), (s * 10, 16)), ((s * 7.3, 14), (s * 5, 16.4))]
        parts = [(beam[i], beam[i + 1], .95 - .12 * i) for i in range(3)] + [(p, q, .7) for p, q in tines]
        def inside(x, y):
            for p, q, wd in parts:
                d, t = seg_dist(x, y, p, q)
                if d <= wd - .15 * t: return True
            return False
        def fill(e, fc, u, v, w, h, Pt, f, r): return BONE[3] if Pt[1] > 14.5 else BONE[2]
        return outline_paint(inside, fill, BONE[0])
    hat.add((-11, 7, 0), (-3, 17, 0), antler(-1), 'antler_left', faces=['north'])
    hat.add((3, 7, 0), (11, 17, 0), antler(1), 'antler_right', faces=['north'])
    return hat


def unicorn_horn():
    """A pearl and gold spiral horn on a headband, with two little ears and a pink mane down the back."""
    P = lospec('pear36')
    hat = Hat('unicorn_horn', 'Pear36')
    PEARL = ramp(P, 17, 16, 15)
    GOLD = ramp(P, 2, 3, 4)
    MANE = ramp(P, 32, 33, 34, 35)
    band = flat(PEARL, 1)
    hat.add((-4, 8, -1), (4, 9, 1), band, 'band')
    hat.add((-5, 5, -1), (-4, 9, 1), band, 'band_left')
    hat.add((4, 5, -1), (5, 9, 1), band, 'band_right')
    def spiral(e, fc, u, v, w, h, Pt, f, r):
        a = Pt[0] if fc in ('north', 'south') else Pt[2]
        turn = {'north': 0, 'east': 1, 'south': 2, 'west': 3}.get(fc, 0)
        if fc in SIDES and (math.floor(Pt[1]) + turn) % 3 == 0: return GOLD[2]    # the spiral, a step a side
        return R(PEARL, 2 if fc != 'down' else 1)
    rot = ('x', -22.5, (0, 8, -2.5))
    hat.add((-1.5, 8, -4), (1.5, 11, -1), spiral, 'horn_0', rot=rot, off=['down'])
    hat.add((-1, 11, -3.5), (1, 14, -1.5), spiral, 'horn_1', rot=rot, off=['down'])
    hat.add((-.5, 14, -3), (.5, 16, -2), spiral, 'horn_2', rot=rot, off=['down'])
    def inner(e, fc, u, v, w, h, Pt, f, r):
        if fc == 'north' and Pt[1] < 10 and 2 <= abs(Pt[0]) < 3: return MANE[2]
    for s, nm in ((-1, 'left'), (1, 'right')):
        x0, x1 = sorted((s * 2, s * 4))
        hat.add((x0, 9, -1), (x1, 11, 0), flat(PEARL, 2, inner), f'ear_{nm}')
        tx0, tx1 = sorted((s * 3, s * 4))
        hat.add((tx0, 11, -1), (tx1, 12, 0), flat(PEARL, 2), f'ear_{nm}_tip')
    def streak(e, fc, u, v, w, h, Pt, f, r):
        if fc in SIDES and 0 <= Pt[0] < 1 and fc in ('east', 'west', 'up'): return None
        if 0 <= Pt[0] < 1 and fc in ('north', 'south', 'up'): return MANE[3]
    mane = flat(MANE, 2, streak)
    hat.add((-1, 8, 2), (1, 10, 5), mane, 'mane_top')
    hat.add((-1, 1, 4), (1, 8, 6), mane, 'mane_back')
    return hat


def winged_helm():
    """A steel helm with a gold brow band and nose guard, and a white feathered wing on each side."""
    P = lospec('endesga-32')
    hat = Hat('winged_helm', 'Endesga 32')
    STEEL = ramp(P, 25, 24, 23, 22, 21)
    GOLD = ramp(P, 4, 9, 10, 11)
    WING = ramp(P, 21, 20, 19)
    hat.add((-5, 5, -5), (5, 9, 5), flat(STEEL, 3), 'shell')
    hat.add((-4, 9, -4), (4, 10, 4), flat(STEEL, 3), 'dome')
    hat.add((-1, 10, -3), (1, 11, 4), flat(GOLD, 2), 'comb')
    hat.add((-5, 5, -6), (5, 6, -5), flat(GOLD, 2), 'brow')
    def wing_in(z, y):
        if not 0 <= z <= 8.2: return False
        k = z / 8.2
        top = 9 + 7.4 * k ** .5                                          # the leading edge, up and back
        bot = 6 + 8.6 * k ** 2.2 - 1.2 * abs(math.sin(z * math.pi / 2.7))   # the feathers' scalloped ends
        return bot <= y <= top
    def wfill(e, fc, u, v, w, h, Pt, f, r):
        z, y = Pt[2], Pt[1]
        if y > 9 + 7.4 * (max(z, 0) / 8.2) ** .5 - 2: return WING[2]           # the covert feathers along the top
        return WING[2] if math.floor(z / 2.7) % 2 == 0 else WING[1]
    wing = outline_paint(wing_in, wfill, WING[0], ('z', 'y'))
    hat.add((-5.5, 5, -1), (-5.5, 17, 9), wing, 'wing_left', faces=['west'], rot=('y', -22.5, (-5.5, 0, 0)))
    hat.add((5.5, 5, -1), (5.5, 17, 9), wing, 'wing_right', faces=['east'], rot=('y', 22.5, (5.5, 0, 0)))
    return hat


def arcane_circlet():
    """A silver circlet with a diamond stone at the brow and a glowing crystal floating above the head (it pulses)."""
    P = lospec('endesga-32')
    hat = Hat('arcane_circlet', 'Endesga 32', frames=8, ft=2)
    SILVER = ramp(P, 23, 22, 21, 20)
    CRYSTAL = ramp(P, 16, 17, 18, 19)
    PULSE = (0, 0, 1, 1, 1, 1, 0, 0)
    def stone(e, fc, u, v, w, h, Pt, f, r):
        if fc == 'north' and abs(Pt[0]) < 1: return CRYSTAL[2 + PULSE[f]]       # the stone set at the brow
    ring(hat, 6, 7, flat(SILVER, 2, stone), 'circlet')
    def gem(e, fc, u, v, w, h, Pt, f, r):
        if (f + math.floor(Pt[1])) % 8 == 0: return CRYSTAL[3]                  # light running up the facets
        if e.name != 'crystal': return CRYSTAL[2 + PULSE[f]] if fc in ('north', 'east', 'up') else CRYSTAL[1]
        if fc in ('north', 'east', 'up'): return CRYSTAL[2] if v or fc == 'up' else CRYSTAL[3]
        return CRYSTAL[1 + PULSE[f]]
    rot = ('y', 45, (0, 13, -1.5))
    glow = ['north', 'south', 'east', 'west', 'up']
    hat.add((-1, 11, -2.5), (1, 15, -.5), gem, 'crystal', rot=rot, glow=glow)
    hat.add((-.5, 15, -2), (.5, 16, -1), gem, 'crystal_top', rot=rot, glow=glow, off=['down'])
    hat.add((-.5, 10, -2), (.5, 11, -1), gem, 'crystal_tip', rot=rot, glow=glow, off=['up'])
    return hat


NEW = [great_helm, jester_hat, hennin, archer_cap, kettle_helm, elf_ears, druid_antlers, unicorn_horn, winged_helm,
       arcane_circlet]
HATS = list(gen10.HATS) + NEW
