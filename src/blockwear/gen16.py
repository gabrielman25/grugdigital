"""Round 16: the mall pack. Eight head pieces made for the Grug Mall (/mall/), where a Roblox avatar turned Minecraft skin
walks about: the styles kids pick in avatar shops at the end of 2026 (a dinosaur hood, a chicken sitting on your head,
a traffic cone, a bear beanie, a gamer headset with a mic, little devil horns, a flat-brim snapback, a sprout).
Original designs: the trend, not anyone's item. Same rules as the rest (see gen9.py and the README): whole pixels,
no z-fighting (the head, the skin's outer head layer at +-4.5 and every rotated piece), cubes for bulk and planes for
thin things, hard-edged planes with a solid one-texel outline, flat colour with a lighter top edge, one Lospec palette
a hat, no painted icons.
Head: x/z -4..4, y 0..8, front toward -z (seen from the front, +x is on the viewer's left)."""
import math
import gen15
from gen3 import Hat
from gen5 import ramp
from gen4 import flat
from gen2 import lospec
from gen8 import outline_paint
from gen10 import ring


def dino_hood():
    """A lime dinosaur hood: it frames the face, a row of orange spikes runs from the brow down the back, two eyes sit
    on top and a row of white teeth hangs over the forehead."""
    P = lospec('endesga-32')
    hat = Hat('dino_hood', 'Endesga 32')
    G = ramp(P, 15, 14, 13, 12)
    SP = ramp(P, 0, 9, 10, 11)
    W = ramp(P, 21, 20, 19)
    K = ramp(P, 25, 24)
    skin = flat(G, 2)
    hat.add((-5, -1, -3), (5, 9, 5), skin, 'shell')
    def teeth(e, face, u, v, w, h, Pt, f, r):                      # the brow's front: teeth along its bottom row
        if face == 'north' and Pt[1] < 9.5 and math.floor(Pt[0]) % 2 == 0: return W[2]
    hat.add((-6, 9, -5), (6, 11, -3), flat(G, 2, teeth), 'brow')
    hat.add((-6, -1, -5), (-5, 9, -3), skin, 'cheek_left')
    hat.add((5, -1, -5), (6, 9, -3), skin, 'cheek_right')
    hat.add((-3, 9, -3), (3, 10, 4), skin, 'crown')
    for s, nm in ((-1, 'left'), (1, 'right')):                     # eyes on the top of the brow
        x0 = 2 if s > 0 else -4
        def eye(e, face, u, v, w, h, Pt, f, r, s=s):
            if face in ('north', 'up') and (Pt[0] * s) > 3: return K[0]
        hat.add((x0, 11, -5), (x0 + 2, 12, -4), flat(W, 2, eye), f'eye_{nm}')
    def spikes(z, y):
        if not (-3 <= z <= 7) or y < 10: return False
        k = (z + 3) / 2.5; fr = k - math.floor(k)
        top = 15 - .5 * max(0, z - 1)
        return y - 10 <= (top - 10) * (1 - abs(fr - .5) * 2)
    def sfill(e, face, u, v, w, h, Pt, f, r): return SP[3] if Pt[1] > 12.5 else SP[2]
    hat.add((0, 10, -3), (0, 15, 7), outline_paint(spikes, sfill, SP[0], ('z', 'y')), 'spikes', faces=['east'])
    def tail(z, y):                                               # the hood runs down the back in a short tail
        t = (z - 5) / 3
        return 0 <= t <= 1 and abs(y - (6 - 4 * t * t)) <= 1.8 * (1 - t) + .4
    hat.add((0, 0, 5), (0, 9, 8), outline_paint(tail, lambda *a: G[2], G[0], ('z', 'y')), 'tail', faces=['east'])
    return hat


def chicken_hat():
    """A white hen sitting on your head: a fat body, a tail at the back, a red comb, a yellow beak and two eyes."""
    P = lospec('resurrect-64')
    hat = Hat('chicken_hat', 'Resurrect 64')
    W = ramp(P, 6, 7, 8, 9)
    RED = ramp(P, 10, 14, 15)
    BEAK = ramp(P, 20, 17, 18, 23)
    K = ramp(P, 0, 1)
    def wing(e, face, u, v, w, h, Pt, f, r):                       # the folded wings, one shade down
        if face in ('east', 'west') and 9 <= Pt[1] < 11 and -2 < Pt[2] < 3: return W[1]
    hat.add((-3, 8, -3), (3, 12, 4), flat(W, 2, wing), 'body')
    hat.add((-2, 11, -4), (2, 15, 0), flat(W, 2), 'hen_head')
    hat.add((-2, 10, 3), (2, 14, 6), flat(W, 2), 'tail')
    hat.add((-1, 14, -3), (1, 17, -1), flat(RED, 1), 'comb')
    hat.add((-1, 13, -6), (1, 14, -3), flat(BEAK, 2), 'beak')
    hat.add((-1, 12, -5), (1, 13, -3), flat(RED, 1), 'wattle')
    def eyes(x, y): return 13 <= y <= 14 and 1 <= abs(x) <= 2
    hat.add((-2, 13, -4.5), (2, 15, -4.5), outline_paint(eyes, lambda *a: K[0], K[0]), 'eyes', faces=['north'])
    hat.add((-4, 8, -4), (-2, 9, 0), flat(BEAK, 1), 'foot_left')   # toes curled over the head's top
    hat.add((2, 8, -4), (4, 9, 0), flat(BEAK, 1), 'foot_right')
    return hat


def traffic_cone():
    """A traffic cone worn as a hat: an orange cone in three steps with white bands, on a black square base."""
    P = lospec('resurrect-64')
    hat = Hat('traffic_cone', 'Resurrect 64')
    OR = ramp(P, 10, 12, 16, 17)
    WH = ramp(P, 7, 8, 9)
    BK = ramp(P, 0, 1, 34)
    hat.add((-5, 7, -5), (5, 9, 5), flat(BK, 1), 'base')
    def band(lo, hi):
        def p(e, face, u, v, w, h, Pt, f, r):
            if face != 'up' and face != 'down' and lo <= Pt[1] < hi: return WH[1] if face in ('east', 'west') else WH[2]
        return p
    hat.add((-4, 9, -4), (4, 12, 4), flat(OR, 2, band(10, 11)), 'step1')
    hat.add((-3, 12, -3), (3, 15, 3), flat(OR, 2, band(13, 14)), 'step2')
    hat.add((-2, 15, -2), (2, 18, 2), flat(OR, 2), 'step3')
    hat.add((-1, 18, -1), (1, 19, 1), flat(OR, 3), 'tip')
    return hat


def bear_beanie():
    """A brown knit beanie with two round bear ears and a cream cuff."""
    P = lospec('resurrect-64')
    hat = Hat('bear_beanie', 'Resurrect 64')
    BR = ramp(P, 24, 20, 21, 22)
    IN = ramp(P, 55, 56, 57)
    def ribs(e, face, u, v, w, h, Pt, f, r):
        if face in ('north', 'south') and math.floor(Pt[0]) % 2 == 0: return BR[0]
        if face in ('east', 'west') and math.floor(Pt[2]) % 2 == 0: return BR[0]
    hat.add((-5, 5, -5), (5, 7, 5), flat(BR, 1, ribs), 'cuff')
    hat.add((-5, 7, -5), (5, 10, 5), flat(BR, 2), 'body')
    hat.add((-4, 10, -4), (4, 11, 4), flat(BR, 2), 'top')
    for s, nm in ((-1, 'left'), (1, 'right')):
        x0, x1 = (-5, -2) if s < 0 else (2, 5)
        def ear(e, face, u, v, w, h, Pt, f, r, x0=x0):
            if face == 'north' and x0 + .8 < Pt[0] < x0 + 2.2 and Pt[1] < 12.5: return IN[1]
        hat.add((x0, 10, -1), (x1, 13, 1), flat(BR, 2, ear), f'ear_{nm}')
    return hat


def gamer_headset():
    """A black gaming headset with teal rings on the cups and a mic on a boom in front of the mouth."""
    P = lospec('endesga-32')
    hat = Hat('gamer_headset', 'Endesga 32')
    BK = ramp(P, 25, 24, 23, 22)
    TL = ramp(P, 16, 17, 18)
    band = flat(BK, 2)
    hat.add((-4, 8, -1), (4, 9, 1), band, 'band')
    hat.add((-5, 7, -1), (-4, 9, 1), band, 'band_left')
    hat.add((4, 7, -1), (5, 9, 1), band, 'band_right')
    def ringp(e, face, u, v, w, h, Pt, f, r):
        if face in ('east', 'west'):
            d = max(abs(Pt[2]), abs(Pt[1] - 4))
            if 1 <= d < 2: return TL[2] if Pt[1] > 4 else TL[1]
    hat.add((-6, 1, -3), (-4, 7, 3), flat(BK, 2, ringp), 'cup_right')
    hat.add((4, 1, -3), (6, 7, 3), flat(BK, 2, ringp), 'cup_left')
    # the boom: a thin plane just outside the left cup, forward to the mic beside the mouth
    hat.add((6.5, 2, -7), (6.5, 3, -2), outline_paint(lambda z, y: True, lambda *a: BK[2], BK[1], ('z', 'y')), 'boom', faces=['east'])
    hat.add((5, 1, -9), (8, 4, -6), flat(TL, 1), 'mic')
    return hat


def devil_horns():
    """Two small red devil horns on a thin black headband."""
    P = lospec('resurrect-64')
    hat = Hat('devil_horns', 'Resurrect 64')
    RED = ramp(P, 10, 14, 15, 61)
    BK = ramp(P, 0, 1, 34)
    hat.add((-5, 5, -1), (-4, 8, 1), flat(BK, 1), 'band_left')
    hat.add((4, 5, -1), (5, 8, 1), flat(BK, 1), 'band_right')
    hat.add((-5, 8, -1), (5, 9, 1), flat(BK, 1), 'band_top')
    def horn(cx, s):
        def inside(x, y):
            t = (y - 9) / 5
            if t < 0 or t > 1: return False
            c = cx + s * 1.6 * t * t
            return abs(x - c) <= 1.6 * (1 - t) + .35
        return inside
    for cx, s, nm in ((-2.5, -1, 'left'), (2.5, 1, 'right')):
        hat.add((cx - 2, 9, -1.5), (cx + 3, 14, -1.5) if s > 0 else (cx + 2, 14, -1.5),
                outline_paint(horn(cx, s), lambda e, face, u, v, w, h, Pt, f, r: RED[3] if Pt[1] < 11 else RED[2], RED[0]),
                f'horn_{nm}', faces=['north'])
    return hat


def flat_snapback():
    """A black and lime snapback worn forwards: a tall front panel, a dead-flat brim, and a lime button on top."""
    P = lospec('endesga-32')
    hat = Hat('flat_snapback', 'Endesga 32')
    BK = ramp(P, 25, 24, 23, 22)
    LM = ramp(P, 14, 13, 12, 11)
    def panel(e, face, u, v, w, h, Pt, f, r):
        if face == 'north' and Pt[1] >= 8: return LM[2]
    hat.add((-5, 6, -5), (5, 10, 5), flat(BK, 2, panel), 'crown')
    hat.add((-4, 10, -4), (4, 11, 4), flat(BK, 2), 'top')
    hat.add((-1, 11, -1), (1, 12, 1), flat(LM, 2), 'button')
    def brim(x, z): return -5 <= x <= 5 and -10 <= z <= -5
    hat.add((-5, 6, -10), (5, 7, -5), flat(LM, 2), 'brim')
    def strap(e, face, u, v, w, h, Pt, f, r):
        if face == 'south' and abs(Pt[0]) < 1.5 and Pt[1] < 8: return BK[0]
    hat.add((-5, 6, 5), (5, 7, 6), flat(BK, 1, strap), 'back')
    return hat


def sprout():
    """A little green sprout growing out of the top of the head: a stem and two leaves."""
    P = lospec('resurrect-64')
    hat = Hat('sprout', 'Resurrect 64')
    G = ramp(P, 29, 30, 31, 32, 33)
    hat.add((0, 8, 0), (1, 11, 1), flat(G, 1), 'stem')
    def leaf(cx, s):
        def inside(x, y):
            u = (x - cx) * s
            if u < 0 or u > 4.2: return False
            return abs(y - (11.2 + .35 * u)) <= 1.5 * math.sin(math.pi * u / 4.2) + .2
        return inside
    both = lambda x, y: leaf(.5, -1)(x, y) or leaf(.5, 1)(x, y)       # one plane through the stem's middle
    hat.add((-4, 10, .5), (5, 14, .5), outline_paint(both, lambda *a: G[3], G[0]), 'leaves', faces=['north'])
    return hat


NEW = [dino_hood, chicken_hat, traffic_cone, bear_beanie, gamer_headset, devil_horns, flat_snapback, sprout]
HATS = list(gen15.HATS) + NEW
