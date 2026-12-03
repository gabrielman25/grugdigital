"""Round 13: hair, part two. Ten hairstyles for boys' characters: a buzz cut, a side part, a quiff, spiky hair, a
mohawk, a man bun, curtain bangs, shaggy hair, locs with gold cuffs and a high-top fade. Original designs.
Built with gen12's shell(), tips(), strands() and @hair (read gen12's notes): every inner face sits on the head or on
another piece and is culled, hair below the head hangs behind the torso, and @hair registers the Allumeria fit.
Head: x/z -4..4, y 0..8, front toward -z."""
import math
import gen12
from gen3 import Hat, SIDES
from gen5 import ramp
from gen4 import flat
from gen2 import lospec, R
from gen8 import outline_paint
from gen12 import hair, shell, tips, strands


def part_line(H, xs, base=2, every=3):
    """strands() with a parting: the top faces darker along the columns in xs."""
    st = strands(H, base, every)
    def p(e, fc, u, v, w, h, Pt, f, r):
        if fc == 'up' and math.floor(Pt[0]) in xs: return H[0]
        return st(e, fc, u, v, w, h, Pt, f, r)
    return p


@hair
def buzz_cut():
    """A very short buzz cut: one pixel of hair, the hairline high on the forehead."""
    P = lospec('apollo')
    hat = Hat('buzz_cut', 'Apollo')
    H = ramp(P, 37, 38, 39, 40)
    def stubble(e, fc, u, v, w, h, Pt, f, r):                                # short hair over the scalp, no shine
        a = Pt[0] if fc in ('north', 'south', 'up', 'down') else Pt[2]
        b = Pt[2] if fc in ('up', 'down') else Pt[1]
        return H[1] if (math.floor(a) + math.floor(b)) % 2 else H[2]
    shell(hat, stubble, top=9, fringe=7, side=4, back=2, dome=False)
    return hat


@hair
def side_part():
    """A neat short cut parted on one side, the top swept over to the other."""
    P = lospec('endesga-32')
    hat = Hat('side_part', 'Endesga 32')
    H = ramp(P, 6, 5, 4, 3)
    p = part_line(H, (-3,))
    shell(hat, p, fringe=7, side=3, back=1)
    tips(hat, p, [(1, 5, 6)], 7)
    hat.add((-2, 11, -4), (4, 12, 1), p, 'sweep')
    return hat


@hair
def quiff():
    """Short sides and a tall swept-up quiff at the front."""
    P = lospec('sweetie-16')
    hat = Hat('quiff', 'Sweetie 16')
    H = ramp(P, 0, 15, 14, 13)
    p = strands(H, 1)
    shell(hat, p, fringe=8, side=4, back=2)
    hat.add((-5, 10, -5), (5, 12, -2), p, 'quiff')
    hat.add((-4, 12, -5), (4, 13, -3), p, 'quiff_top')
    return hat


@hair
def spiky_hair():
    """Bright blue spiky hair: spikes standing up all over the top and a jagged fringe."""
    P = lospec('resurrect-64')
    hat = Hat('spiky_hair', 'Resurrect 64')
    H = ramp(P, 44, 45, 46, 47, 48)
    p = strands(H)
    shell(hat, p, fringe=7, side=3, back=1)
    tips(hat, p, [(-4, -2, 5), (-1, 1, 6), (2, 4, 5)], 7)
    for i, (x, z, hgt) in enumerate(((-4, -4, 3), (2, -4, 2), (-1, -1, 3), (-4, 2, 2), (2, 2, 3))):   # apart on both heads
        hat.add((x, 11, z), (x + 2, 11 + hgt, z + 2), p, f'spike_{i}')
        hat.add((x, 11 + hgt, z), (x + 1, 12 + hgt, z + 1), flat(H, 3), f'spike_{i}_tip')
    return hat


@hair
def mohawk():
    """A green mohawk: a strip of hair from the brow to the nape, standing up in spikes. The sides are bare."""
    P = lospec('resurrect-64')
    hat = Hat('mohawk', 'Resurrect 64')
    H = ramp(P, 29, 30, 31, 32)
    p = strands(H, 2, 2)
    hat.add((-1, 8, -4), (1, 11, 4), p, 'strip')
    hat.add((-1, 3, 4), (1, 11, 5), p, 'strip_back')
    def fin(z, y):
        if y < 11 or not -4 <= z <= 5: return False
        k = (z + 4) / 9 * 4.5                                          # four and a half spikes along the strip
        return y - 11 <= (3.6 - 1.2 * (z + 4) / 9) * (1 - abs(k - math.floor(k) - .5) * 2) + .3
    hat.add((0, 11, -4), (0, 15, 5), outline_paint(fin, lambda *a: H[2], H[0], ('z', 'y')), 'spikes', faces=['east'])
    return hat


@hair
def man_bun():
    """Shoulder-length hair pulled back into a bun at the back of the head, tied with a dark band."""
    P = lospec('apollo')
    hat = Hat('man_bun', 'Apollo')
    H = ramp(P, 19, 20, 21, 22)
    TIE = ramp(P, 24, 25, 31)
    p = strands(H)
    shell(hat, p, fringe=8, side=4, back=2)
    def tie(e, fc, u, v, w, h, Pt, f, r):
        if fc in SIDES and Pt[2] < 6: return R(TIE, 1 + (1 if v == 0 else 0))
    hat.add((-2, 7, 5), (2, 10, 8), flat(H, 2, tie), 'bun')
    hat.add((-1, 10, 6), (1, 11, 7), p, 'bun_top')
    return hat


@hair
def curtain_bangs():
    """A middle part with long curtain bangs falling either side of the face."""
    P = lospec('apollo')
    hat = Hat('curtain_bangs', 'Apollo')
    H = ramp(P, 12, 13, 14, 15)
    p = part_line(H, (0,))
    def parted(e, fc, u, v, w, h, Pt, f, r):
        if fc == 'north' and 0 <= Pt[0] < 1 and v > 0: return H[0]
        return p(e, fc, u, v, w, h, Pt, f, r)
    shell(hat, parted, fringe=7, side=3, back=1)
    tips(hat, p, [(-5, -2, 4), (2, 5, 4), (-2, -1, 6), (1, 2, 6)], 7)
    return hat


@hair
def shaggy_hair():
    """Messy ginger hair down to the collar, with an uneven fringe and uneven ends."""
    P = lospec('pear36')
    hat = Hat('shaggy_hair', 'Pear36')
    H = ramp(P, 22, 23, 24, 26)
    p = strands(H)
    shell(hat, p, fringe=6, side=0, back=0, deep=2)
    tips(hat, p, [(-5, -3, 5), (-2, 0, 4), (1, 3, 5), (3, 5, 4)], 6)
    hang = strands(H, edge=False)
    hat.add((-5, -3, 3), (5, 0, 6), hang, 'collar')
    hat.add((-4, -4, 3), (-1, -3, 6), hang, 'ends_left')
    hat.add((1, -4, 3), (4, -3, 6), hang, 'ends_right')
    return hat


@hair
def locs():
    """Locs hanging down the back and over the ears, each with a gold cuff at its end."""
    P = lospec('apollo')
    hat = Hat('locs', 'Apollo')
    H = ramp(P, 37, 38, 39, 40)
    CUFF = ramp(P, 21, 22, 23)
    p = strands(H, 2, 2)
    def loc(e, fc, u, v, w, h, Pt, f, r):
        if Pt[1] < e.f[1] + 1: return R(CUFF, 1 + (1 if fc in ('north', 'west') else 0))
        return R(H, 2 if fc in SIDES and math.floor(Pt[1]) % 2 else 1)    # the twists
    shell(hat, p, fringe=8, side=4, back=0, deep=2)
    for i, x in enumerate(range(-5, 5)):                                   # down the back, two staggered rows
        L = (6, 8, 7, 9, 8, 8, 9, 7, 8, 6)[i]
        z = 4 + (x % 2)
        hat.add((x, -L, z), (x + 1, 0, z + 1), loc, f'loc_back_{i}')
    for s, nm in ((-1, 'left'), (1, 'right')):                             # over the ears
        x0 = -5 if s < 0 else 4
        for j, z in enumerate((-3, -1, 1, 3)):
            hat.add((x0, 4 - (3 if j % 2 else 4), z), (x0 + 1, 4, z + 1), loc, f'loc_{nm}_{j}')
    return hat


@hair
def high_top_fade():
    """A tall flat-topped high top over short faded sides."""
    P = lospec('apollo')
    hat = Hat('high_top_fade', 'Apollo')
    H = ramp(P, 18, 12, 13, 14)
    def fade(e, fc, u, v, w, h, Pt, f, r):
        if e.name.startswith(('side', 'back')) and fc in SIDES and Pt[1] < 6: return H[1]   # the fade
    shell(hat, flat(H, 2, fade), top=9, fringe=7, side=4, back=2, dome=False)
    def curls(e, fc, u, v, w, h, Pt, f, r):
        a = Pt[0] if fc in ('north', 'south', 'up', 'down') else Pt[2]
        b = Pt[2] if fc in ('up', 'down') else Pt[1]
        if (math.floor(a) + 2 * math.floor(b)) % 4 == 0: return H[3]
    hat.add((-5, 9, -5), (5, 14, 5), flat(H, 2, curls), 'high_top')            # flush with the sides, no ledge
    return hat


NEW = [buzz_cut, side_part, quiff, spiky_hair, mohawk, man_bun, curtain_bangs, shaggy_hair, locs, high_top_fade]
HATS = list(gen12.HATS) + NEW
