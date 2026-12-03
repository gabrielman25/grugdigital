"""Round 12: hair. Ten hairstyles for girls' characters, worn like a hat: long hair with blunt bangs, a high ponytail,
space buns, twin tails, a bob, a messy bun, a long braid, wavy hair, a pixie cut and a curly afro with a headband.
Original designs. Same rules as the rest (see gen9.py and the README).

How hair is built (so nothing z-fights with the head or the skin's outer head layer):
- shell(): a cap of cubes round the head, open at the face: a top block over the head, a fringe across the front,
  a side block over each ear and a back block. Each block's inner face sits on the head's face and is culled.
- Hair below the head (y < 0) hangs behind the torso, from z = 3: its top face is covered by the head and the back
  block, so it needs side = back = 0 above it. Rows below that step in or out (each row's footprint inside or around
  the next), so only one face of each touching pair survives the culling.
- Never on the mannequin: hair hangs behind the torso (z >= 3) or out to the sides, never on the body's paint.
- @hair registers the Allumeria fit for each style (allumeria.OVERRIDE): hair below the head (top at y <= 0) keeps its height there
  (the Allumeria neck and torso are as tall as the classic ones), and turned pieces keep their depth along the axis
  they turn about, so the tapering pieces of a tail never land in one plane.
Head: x/z -4..4, y 0..8, front toward -z."""
import math
import gen11, allumeria
from gen3 import Hat, SIDES
from gen5 import ramp
from gen4 import flat
from gen2 import lospec, R
from gen9 import bow_shape, crease
from gen11 import zchain, xchain

AX = 'xyz'


def hair(fn):
    """Builds the style and registers its Allumeria fit (see the module notes)."""
    def make():
        hat = fn()
        for e in hat.els:
            if e.rot:
                k = AX.index(e.rot[0]); allumeria.OVERRIDE[(hat.name, e.name)] = {k: (e.f[k], e.t[k])}
            elif e.t[1] <= 0:
                allumeria.OVERRIDE[(hat.name, e.name)] = {1: (e.f[1], e.t[1])}
        return hat
    make.__name__ = fn.__name__
    return make


def strands(H, base=2, every=3, edge=True):
    """Flat hair colour, a lighter top edge, and a darker strand line every few texels down the sides.
    edge=False: no lighter top edge (for hair hanging on from the piece above, where it would show as a seam)."""
    def detail(e, fc, u, v, w, h, Pt, f, r):
        if fc in SIDES and (v > 0 or not edge):
            a = Pt[0] if fc in ('north', 'south') else Pt[2]
            return R(H, base - 1) if math.floor(a) % every == 0 else (None if v > 0 else R(H, base))
    return flat(H, base, detail)


def shell(hat, paint, top=10, fringe=7, side=0, back=0, deep=1, dome=True):
    """The cap round the head. fringe/side/back: how low the front, the sides (over the ears) and the back come.
    If the back comes lower than the sides, its lower part is the head's width so its inner face stays on the head.
    dome: the middle stands a pixel above the rim, so the hair is rounded rather than flat like a hat."""
    assert 0 <= side <= fringe and back >= 0
    hat.add((-4, 8, -4), (4, top + (1 if dome else 0), 4), paint, 'top')
    hat.add((-5, fringe, -5), (5, top, -4), paint, 'fringe')
    hat.add((-5, side, -4), (-4, top, 4), paint, 'side_left')
    hat.add((4, side, -4), (5, top, 4), paint, 'side_right')
    if back >= side:
        hat.add((-5, back, 4), (5, top, 4 + deep), paint, 'back')
    else:
        hat.add((-5, side, 4), (5, top, 4 + deep), paint, 'back')
        hat.add((-4, back, 4), (4, side, 4 + deep), paint, 'back_low')


def tips(hat, paint, spans, y, name='tip'):
    """Locks hanging under the fringe: (x0, x1, bottom) each, up to the fringe's bottom y."""
    for i, (x0, x1, y0) in enumerate(spans):
        hat.add((x0, y0, -5), (x1, y, -4), paint, f'{name}_{i}')


# ------------------------------------------------------------------ the styles
@hair
def long_hair():
    """Long straight hair with blunt bangs, down to the middle of the back."""
    P = lospec('apollo')
    hat = Hat('long_hair', 'Apollo')
    H = ramp(P, 18, 19, 20, 21)
    p = strands(H)
    shell(hat, p, fringe=6, side=0, back=0, deep=2)
    hang = strands(H, edge=False)
    hat.add((-5, -9, 3), (5, 0, 6), hang, 'length')
    hat.add((-4, -10, 3), (4, -9, 6), hang, 'ends')
    return hat


@hair
def high_ponytail():
    """Hair swept up into a high ponytail with a pink tie, a lock framing the face."""
    P = lospec('resurrect-64')
    hat = Hat('high_ponytail', 'Resurrect 64')
    H = ramp(P, 21, 22, 23, 28)
    TIE = ramp(P, 55, 56, 57)
    p = strands(H)
    shell(hat, p, fringe=8, side=4, back=2)
    hat.add((-5, 1, -5), (-4, 8, -4), p, 'lock')
    hat.add((-1, 8, 5), (1, 10, 6), flat(TIE, 1), 'tie')
    segs = [(45, 2, 3, (-1.5, 1.5)), (112.5, 5, 3, (-2, 2)), (157.5, 6, 2, (-1, 1)), (180, 4, 1, (-.5, .5))]
    xchain(hat, 9, 6, segs, p, 'tail')
    return hat


@hair
def space_buns():
    """Two buns on top with ties at their base, and a fringe of short bangs."""
    P = lospec('pear36')
    hat = Hat('space_buns', 'Pear36')
    H = ramp(P, 29, 33, 34, 35)
    TIE = ramp(P, 12, 13, 14)
    p = strands(H)
    shell(hat, p, fringe=7, side=2, back=1, dome=False)
    tips(hat, p, [(-4, -2, 6), (0, 2, 6)], 7)
    def bun_tie(e, fc, u, v, w, h, Pt, f, r):
        if fc in SIDES and Pt[1] < 11: return R(TIE, 1 + (1 if v == 0 else 0))
    for s, nm in ((-1, 'left'), (1, 'right')):
        x0, x1 = sorted((s * 1, s * 5))
        hat.add((x0, 10, -2), (x1, 13, 2), flat(H, 2, bun_tie), f'bun_{nm}')
        t0, t1 = sorted((s * 2, s * 4))
        hat.add((t0, 13, -1), (t1, 14, 1), p, f'bun_{nm}_top')
    return hat


@hair
def twin_tails():
    """Long twin tails flaring out from red ties at the sides, with bangs."""
    P = lospec('endesga-32')
    hat = Hat('twin_tails', 'Endesga 32')
    H = ramp(P, 25, 24, 23, 22)
    TIE = ramp(P, 6, 7, 8)
    p = strands(H)
    shell(hat, p, fringe=6, side=3, back=1)
    tips(hat, p, [(-1, 1, 5)], 6)
    tie = flat(TIE, 1)
    for s, nm in ((-1, 'left'), (1, 'right')):
        x0, x1 = sorted((s * 5, s * 6))
        hat.add((x0, 6, -1), (x1, 8, 1), tie, f'tie_{nm}')
        segs = [(-s * 112.5, 3, 3, (-1.5, 1.5)), (-s * 157.5, 6, 3, (-2, 2)), (-s * 180, 6, 2, (-1, 1)),
                (-s * 180, 3, 1, (-.5, .5))]
        zchain(hat, s * 5.5, 7, segs, p, f'tail_{nm}')
    return hat


@hair
def bob_cut():
    """A sleek A-line bob with straight bangs, longer at the front than at the back."""
    P = lospec('sweetie-16')
    hat = Hat('bob_cut', 'Sweetie 16')
    H = ramp(P, 0, 15, 14, 13)
    p = strands(H, 1)
    shell(hat, p, fringe=6, side=2, back=3)
    hat.add((-5, 0, -5), (-4, 6, -4), p, 'point_left')                  # longer at the front corners
    hat.add((4, 0, -5), (5, 6, -4), p, 'point_right')
    return hat


@hair
def messy_bun():
    """Hair pulled up into a big messy bun with a green scrunchie, two loose locks at the front."""
    P = lospec('resurrect-64')
    hat = Hat('messy_bun', 'Resurrect 64')
    H = ramp(P, 10, 20, 21, 22)
    TIE = ramp(P, 29, 30, 31)
    p = strands(H)
    shell(hat, p, fringe=8, side=4, back=2)
    hat.add((-5, 3, -5), (-4, 8, -4), p, 'lock_left')
    hat.add((4, 4, -5), (5, 8, -4), p, 'lock_right')
    hat.add((-3, 11, -1), (3, 12, 4), flat(TIE, 1), 'scrunchie')
    hat.add((-2, 12, 0), (2, 15, 4), p, 'bun')
    hat.add((-1, 15, 1), (2, 16, 3), p, 'bun_top')
    return hat


@hair
def long_braid():
    """One long braid down the back, tied with a blue ribbon bow; a side-swept fringe."""
    P = lospec('apollo')
    hat = Hat('long_braid', 'Apollo')
    H = ramp(P, 26, 27, 28, 29)
    RIB = ramp(P, 1, 2, 3, 4)
    p = strands(H)
    shell(hat, p, fringe=7, side=1, back=0, deep=2)
    tips(hat, p, [(-5, -1, 5), (-1, 2, 6)], 7)
    hat.add((-3, -2, 3), (3, 0, 6), strands(H, edge=False), 'gather')
    y = -2
    for i in range(3):                                     # the plaits: wide, narrow, wide...
        hat.add((-2, y - 2, 4), (2, y, 6), p, f'plait_{i}')
        hat.add((-1, y - 3, 4), (1, y - 2, 6), p, f'plait_{i}_join')
        y -= 3
    hat.add((-2, y - 1, 4), (2, y, 6), flat(RIB, 2), 'ribbon')
    hat.add((-2, y - 3, 4), (2, y - 1, 6), p, 'tuft')
    hat.add((-1, y - 4, 4), (1, y - 3, 6), p, 'tuft_end')
    region = bow_shape(0, y - .5, 3.4, base=.8, lift=.5, cap=1.6, knot=.7)
    hat.add((-4, y - 3, 6.5), (4, y + 2, 6.5), crease(region, y - .5, RIB), 'bow', faces=['south'])
    return hat


@hair
def wavy_hair():
    """Long wavy hair with a side-swept fringe; the waves step in and out down the back."""
    P = lospec('endesga-32')
    hat = Hat('wavy_hair', 'Endesga 32')
    H = ramp(P, 6, 5, 4, 3)
    p = strands(H)
    shell(hat, p, fringe=7, side=0, back=0, deep=2)
    tips(hat, p, [(-5, -2, 5), (-2, 1, 6)], 7)
    hat.add((-5, -2, 3), (5, 0, 6), strands(H, edge=False), 'wave_0')
    hat.add((-6, -4, 3), (6, -2, 7), p, 'wave_1')
    hat.add((-5, -6, 3), (5, -4, 6), p, 'wave_2')
    hat.add((-6, -8, 3), (6, -6, 7), p, 'wave_3')
    hat.add((-4, -9, 3), (4, -8, 6), p, 'ends')
    return hat


@hair
def pixie_cut():
    """A short pale blonde pixie cut with a swoop of fringe, a lock at the temple and a little lift on top."""
    P = lospec('endesga-32')
    hat = Hat('pixie_cut', 'Endesga 32')
    H = ramp(P, 5, 4, 3, 2)
    p = strands(H, 2, 4)
    shell(hat, p, top=9, fringe=7, side=3, back=2)
    tips(hat, p, [(0, 5, 6)], 7)
    hat.add((3, 5, -5), (5, 6, -4), p, 'swoop')
    hat.add((-5, 3, -5), (-4, 7, -4), p, 'lock_left')
    hat.add((-3, 10, -4), (2, 11, 0), p, 'lift')
    return hat


@hair
def curly_afro():
    """Big round curly hair with an orange headband."""
    P = lospec('apollo')
    hat = Hat('curly_afro', 'Apollo')
    H = ramp(P, 18, 12, 13, 14)
    BAND = ramp(P, 21, 22, 23)
    def curls(e, fc, u, v, w, h, Pt, f, r):
        if fc in ('north', 'east', 'west') and 8 <= Pt[1] < 9 and Pt[2] < 4: return BAND[1 if fc != 'north' else 2]
        a = Pt[0] if fc in ('north', 'south', 'up', 'down') else Pt[2]
        b = Pt[2] if fc in ('up', 'down') else Pt[1]
        if (math.floor(a) + 2 * math.floor(b)) % 4 == 0: return H[3]            # the curls catching the light
    p = flat(H, 2, curls)
    hat.add((-4, 8, -4), (4, 11, 4), p, 'top')
    hat.add((-5, 8, -6), (5, 11, -4), p, 'front')
    hat.add((-6, 0, -4), (-4, 11, 5), p, 'side_left')
    hat.add((4, 0, -4), (6, 11, 5), p, 'side_right')
    hat.add((-4, 0, 4), (4, 11, 7), p, 'back')
    hat.add((-5, 11, -5), (5, 13, 5), p, 'crown')
    hat.add((-3, 13, -3), (3, 14, 4), p, 'crown_top')
    return hat


NEW = [long_hair, high_ponytail, space_buns, twin_tails, bob_cut, messy_bun, long_braid, wavy_hair, pixie_cut,
       curly_afro]
HATS = list(gen11.HATS) + NEW
