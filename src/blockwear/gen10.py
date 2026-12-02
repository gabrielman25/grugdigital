"""Round 10: the cool pack. Ten hats in the masculine styles selling best in the avatar shops' headwear in late 2026
(horns, spiky headphones, hoods, ushankas, shades pushed up, black captain hats, knit beanies, caps, helmets).
Original designs: the trend, not anyone's item. Same rules as the rest (see gen9.py and the README).
Head: x/z -4..4, y 0..8, front toward -z."""
import math
import gen9
from gen3 import Hat
from gen5 import ramp
from gen4 import flat
from gen2 import lospec, R
from gen8 import outline_paint


def ring(hat, y0, y1, paint, name='ring'):
    """A band round the head, open on top (four cubes, so nothing lies on the head's top face)."""
    hat.add((-5, y0, -5), (5, y1, -4), paint, f'{name}_front')
    hat.add((-5, y0, 4), (5, y1, 5), paint, f'{name}_back')
    hat.add((-5, y0, -4), (-4, y1, 4), paint, f'{name}_left')
    hat.add((4, y0, -4), (5, y1, 4), paint, f'{name}_right')


def backwards_cap():
    """A baseball cap turned round, the peak over the back of the neck."""
    P = lospec('resurrect-64')
    hat = Hat('backwards_cap', 'Resurrect 64')
    RED = ramp(P, 10, 14, 15, 61)
    def gap(e, face, u, v, w, h, Pt, f, r):                     # the strap opening, now at the front
        if face == 'north' and abs(Pt[0]) < 1.5 and Pt[1] < 7.5: return RED[0]
    hat.add((-5, 6, -5), (5, 9, 5), flat(RED, 2, gap), 'crown')
    hat.add((-4, 9, -4), (4, 10, 4), flat(RED, 2), 'top')
    hat.add((-4, 6, 5), (4, 7, 8), flat(RED, 1), 'peak')
    hat.add((-3, 6, 8), (3, 7, 9), flat(RED, 1), 'peak_tip')
    return hat


def knit_beanie():
    """A ribbed charcoal beanie with a folded cuff and a slouch at the back."""
    P = lospec('resurrect-64')
    hat = Hat('knit_beanie', 'Resurrect 64')
    KNIT = ramp(P, 0, 1, 2, 6)
    def ribs(e, face, u, v, w, h, Pt, f, r):
        if face in ('north', 'south') and math.floor(Pt[0]) % 2 == 0: return KNIT[1]
        if face in ('east', 'west') and math.floor(Pt[2]) % 2 == 0: return KNIT[1]
    hat.add((-5, 5, -5), (5, 7, 5), flat(KNIT, 2, ribs), 'cuff')
    hat.add((-5, 7, -5), (5, 10, 5), flat(KNIT, 2), 'body')
    hat.add((-4, 10, -4), (4, 11, 4), flat(KNIT, 2), 'top')
    hat.add((-4, 8, 5), (4, 10, 6), flat(KNIT, 2), 'slouch')
    return hat


def trapper_ushanka():
    """A fur trapper hat: a leather crown, the fur brim turned up at the front, and fur ear flaps."""
    P = lospec('apollo')
    hat = Hat('trapper_ushanka', 'Apollo')
    LEATHER = ramp(P, 12, 13, 14, 15)
    FUR = ramp(P, 14, 15, 16, 17)
    fur = flat(FUR, 2)
    hat.add((-5, 7, -5), (5, 10, 5), flat(LEATHER, 1), 'crown')
    hat.add((-5, 7, -6), (5, 11, -5), fur, 'brim')
    hat.add((-6, 2, -3), (-5, 7, 3), fur, 'flap_left')
    hat.add((5, 2, -3), (6, 7, 3), fur, 'flap_right')
    hat.add((-5, 3, 5), (5, 7, 6), fur, 'back')                     # the neck flap, under the crown
    return hat


def iron_horns():
    """Dark iron horns sweeping up from a circlet, with a red gem at the brow."""
    P = lospec('endesga-32')
    hat = Hat('iron_horns', 'Endesga 32')
    IRON = ramp(P, 24, 23, 22, 21)
    GEM = ramp(P, 6, 7, 8, 26)
    ring(hat, 6, 7, flat(IRON, 2), 'circlet')
    def horn(s):
        pts = []
        for i in range(41):
            t = i / 40
            pts.append((s * (5 + 3.2 * math.sin(t * math.pi * .55)), 6.6 + 7.6 * t - 1.2 * t * t, 1.25 * (1 - t) + .2, t))
        def near(x, y):
            best = None
            for px, py, w, t in pts:
                d = math.hypot(x - px, y - py)
                if d <= w and (best is None or d < best[0]): best = (d, t)
            return best
        def fill(e, face, u, v, w, h, Pt, f, r):
            d, t = near(Pt[0], Pt[1])
            if (t * 40) % 8 < 1.2: return IRON[1]                    # the ridges
            return IRON[3] if t > .85 else IRON[2]
        return outline_paint(lambda x, y: near(x, y) is not None, fill, IRON[0])
    hat.add((-10, 6, 0), (-3, 15, 0), horn(-1), 'horn_left', faces=['north'])
    hat.add((3, 6, 0), (10, 15, 0), horn(1), 'horn_right', faces=['north'])
    gem = lambda x, y: abs(x) + abs(y - 7) * .9 <= 1.25
    def gfill(e, face, u, v, w, h, Pt, f, r): return GEM[3] if Pt[0] < 0 and Pt[1] > 7 else GEM[2]
    hat.add((-2, 5, -5.5), (2, 9, -5.5), outline_paint(gem, gfill, GEM[0]), 'gem', faces=['north'])
    return hat


def spiky_headphones():
    """Big black headphones with red rings and a row of spikes along the band."""
    P = lospec('endesga-32')
    hat = Hat('spiky_headphones', 'Endesga 32')
    BLACK = ramp(P, 25, 24, 23, 22)
    RED = ramp(P, 6, 7, 8)
    band = flat(BLACK, 2)
    hat.add((-4, 8, -1), (4, 9, 1), band, 'band')
    hat.add((-5, 7, -1), (-4, 9, 1), band, 'band_left')            # down to the cups' tops
    hat.add((4, 7, -1), (5, 9, 1), band, 'band_right')
    def cup_paint(e, face, u, v, w, h, Pt, f, r):
        if face in ('east', 'west'):
            d = math.hypot(Pt[2], Pt[1] - 4)
            if 1.1 <= d < 1.9: return RED[1] if Pt[1] < 4 else RED[2]
    for s, nm in ((-1, 'left'), (1, 'right')):
        x0, x1 = (-6, -4) if s < 0 else (4, 6)
        hat.add((x0, 1, -2), (x1, 7, 2), flat(BLACK, 2, cup_paint), f'cup_{nm}')
        p0, p1 = (-7, -6) if s < 0 else (6, 7)
        hat.add((p0, 2, -1), (p1, 6, 1), flat(BLACK, 1), f'plate_{nm}')
    def spikes(x, y):
        if not (-4.5 <= x <= 4.5) or y < 9: return False
        k = (x + 4.5) / 1.8; fr = k - math.floor(k)
        return y - 9 <= 2.4 * (1 - abs(fr - .5) * 2)
    hat.add((-5, 9, 0), (5, 12, 0), outline_paint(spikes, lambda *a: BLACK[2], BLACK[0]), 'spikes', faces=['north'])
    return hat


def shades_up():
    """Sunglasses pushed up on top of the head, with sunset lenses."""
    P = lospec('sweetie-16')
    hat = Hat('shades_up', 'Sweetie 16')
    FRAME = ramp(P, 0, 15, 14)
    LENS = ramp(P, 1, 2, 3, 4, 12)
    hat.add((-5, 8, -4), (-4, 9, 3), flat(FRAME, 1), 'arm_left')
    hat.add((4, 8, -4), (5, 9, 3), flat(FRAME, 1), 'arm_right')
    def lens(x, y):
        for cx in (-2.5, 2.5):
            if abs(x - cx) <= 2.4 and 8 <= y <= 11 and not (abs(x - cx) > 1.6 and y < 8.8): return True
        return abs(x) <= 1 and 10 <= y <= 11                      # the bridge
    def fill(e, face, u, v, w, h, Pt, f, r):
        x, y = Pt[0], Pt[1]
        if abs(x) <= .1 + 1 and not any(abs(x - cx) <= 2.4 - .01 for cx in (-2.5, 2.5)): return FRAME[0]
        if abs((x - y) - (-11.2 + (0 if x < 0 else 5))) < .6: return LENS[4]    # a glint on each lens
        return LENS[3] if y >= 10 else LENS[2] if y >= 9 else LENS[1]
    hat.add((-5, 8, -4.5 - .5), (5, 12, -5), outline_paint(lens, fill, FRAME[0]), 'lenses', faces=['north'])
    return hat


def captain_hat():
    """A black captain's hat: a wide crown raised at the front, a glossy peak and a gold cord."""
    P = lospec('resurrect-64')
    hat = Hat('captain_hat', 'Resurrect 64')
    BLACK = ramp(P, 0, 1, 2, 6)
    GOLD = ramp(P, 17, 18, 23)
    def cord(e, face, u, v, w, h, Pt, f, r):
        if face in ('north', 'east', 'west') and 7 <= Pt[1] < 8 and Pt[2] < 1: return GOLD[1]
    hat.add((-5, 6, -5), (5, 9, 5), flat(BLACK, 1, cord), 'band')
    hat.add((-6, 9, -6), (6, 11, 6), flat(BLACK, 2), 'crown')
    hat.add((-5, 11, -6), (5, 12, -2), flat(BLACK, 2), 'front')
    hat.add((-4, 6, -8), (4, 7, -5), flat(BLACK, 1), 'peak')
    hat.add((-3, 6, -9), (3, 7, -8), flat(BLACK, 1), 'peak_tip')
    return hat


def wanderer_hood():
    """A green ranger's hood that frames the face, with a long pointed tail down the back."""
    P = lospec('apollo')
    hat = Hat('wanderer_hood', 'Apollo')
    G = ramp(P, 6, 7, 8, 9)
    cloth = flat(G, 2)
    hat.add((-5, -1, -3), (5, 9, 5), cloth, 'shell')
    hat.add((-6, 9, -5), (6, 10, -3), cloth, 'brim_top')
    hat.add((-6, -1, -5), (-5, 9, -3), cloth, 'brim_left')
    hat.add((5, -1, -5), (6, 9, -3), cloth, 'brim_right')
    hat.add((-3, 9, -1), (3, 10, 4), cloth, 'crown')
    def tail(z, y):
        t = (z - 5) / 4.5
        if t < 0 or t > 1: return False
        yc = 9 - 5.5 * t * t
        return abs(y - yc) <= 1.6 * (1 - t) + .3
    hat.add((0, 3, 5), (0, 10, 10), outline_paint(tail, lambda *a: G[2], G[0], ('z', 'y')), 'tail', faces=['east'])
    return hat


def space_helmet():
    """A white space helmet with a blue visor."""
    P = lospec('endesga-32')
    hat = Hat('space_helmet', 'Endesga 32')
    WHITE = ramp(P, 22, 21, 20, 19)
    VISOR = ramp(P, 23, 16, 17, 18, 19)
    hat.add((-5, -1, -5), (5, 9, 5), flat(WHITE, 2), 'shell')
    hat.add((-4, 9, -4), (4, 10, 4), flat(WHITE, 2), 'dome')
    hat.add((-6, 2, -2), (-5, 6, 2), flat(WHITE, 1), 'ear_left')
    hat.add((5, 2, -2), (6, 6, 2), flat(WHITE, 1), 'ear_right')
    vis = lambda x, y: abs(x) <= 4.2 and 1 <= y <= 7.6 and not (abs(x) > 3.3 and (y < 1.8 or y > 6.8))
    def fill(e, face, u, v, w, h, Pt, f, r):
        x, y = Pt[0], Pt[1]
        if abs((y - x) - 5.6) < .55 or abs((y - x) - 4.2) < .3: return VISOR[4]      # glints
        return VISOR[3] if y > 6 else VISOR[2] if y > 3.5 else VISOR[1]
    hat.add((-5, 1, -5.5), (5, 8, -5.5), outline_paint(vis, fill, VISOR[0]), 'visor', faces=['north'])
    return hat


def tactical_helmet():
    """An olive helmet with a front lip, chin straps and goggles."""
    P = lospec('resurrect-64')
    hat = Hat('tactical_helmet', 'Resurrect 64')
    OLIVE = ramp(P, 24, 25, 26, 33)
    STRAP = ramp(P, 0, 34, 24)
    LENS = ramp(P, 16, 17, 18, 9)
    shell = flat(OLIVE, 2)
    hat.add((-5, 5, -5), (5, 9, 5), shell, 'shell')
    hat.add((-5, 3, -2), (5, 5, 5), shell, 'back')
    hat.add((-4, 9, -4), (4, 10, 4), shell, 'dome')
    hat.add((-5, 5, -6), (5, 6, -5), flat(OLIVE, 1), 'lip')
    hat.add((-5, 0, -1), (-4, 3, 0), flat(STRAP, 1), 'strap_left')
    hat.add((4, 0, -1), (5, 3, 0), flat(STRAP, 1), 'strap_right')
    def gog(x, y): return 6 <= y <= 8.6 and any(abs(x - cx) <= 1.7 for cx in (-2, 2)) or (abs(x) <= .5 and 6.8 <= y <= 7.8)
    def fill(e, face, u, v, w, h, Pt, f, r):
        x, y = Pt[0], Pt[1]
        if abs(x) <= .5: return STRAP[0]
        return LENS[3] if y > 8 and (x % 4) < 2 else LENS[2] if y > 7.3 else LENS[1]
    hat.add((-4, 6, -5.5), (4, 9, -5.5), outline_paint(gog, fill, STRAP[0]), 'goggles', faces=['north'])
    return hat


NEW = [backwards_cap, knit_beanie, trapper_ushanka, iron_horns, spiky_headphones, shades_up, captain_hat,
       wanderer_hood, space_helmet, tactical_helmet]
HATS = list(gen9.HATS) + NEW
