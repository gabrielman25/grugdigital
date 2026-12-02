"""Round 9: the cute pack. Ten hats in the styles selling best in the avatar shops in late 2026 (coquette bows,
berets with bows, lace bonnets, fawn ears, princess tiaras, polka-dot bow headbands, fluffy earmuffs, a pink Santa hat,
a flower crown, a strawberry hat). Original designs: the trend, not anyone's item.

Same rules as the rest (see the hat-making skill / README): whole pixels, no z-fighting (the head, the skin's outer head
layer at +-4.5 and every rotated piece), cubes for bulk and planes for thin things, hard-edged planes with a solid
one-texel outline (gen8.outline_paint), flat colour with a lighter top edge, one Lospec palette a hat, no painted icons.
Head: x/z -4..4, y 0..8, front toward -z."""
import math
import gen8
from gen3 import Hat
from gen5 import ramp
from gen4 import flat
from gen2 import lospec, R
from gen8 import outline_paint


# ------------------------------------------------------------------ shared pieces
def bow_shape(cx, cy, span, base=.7, lift=.45, cap=2.6, knot=.8, tails=0.):
    """A ribbon bow seen from the front, in one plane: two loops widening outward from a knot, and (tails > 0) two
    tails hanging from it. Returns region(a, b) -> 'knot' | 'loop' | 'tail' | None (a, b: the plane's two axes)."""
    def region(a, b):
        da, db = a - cx, b - cy; aa = abs(da)
        if aa <= knot and abs(db) <= knot + .2: return 'knot'
        if knot < aa <= span:
            hh = min(cap, base + lift * (aa - knot))
            if aa > span - .9: hh = min(hh, cap - .9)            # round the loop's end off
            if abs(db) <= hh: return 'loop'
        if tails and cy - knot - tails <= b < cy - knot:
            t = cy - knot - b
            if abs(aa - (knot * .5 + .45 * t)) <= .75: return 'tail'
        return None
    return region


def bow_paint(region, RMP, coords=('x', 'y'), dots=None):
    """Paints a bow_shape: base colour RMP[2], a lighter rim under the top outline, a crease along each loop, an
    outlined knot. RMP: dark (outline), crease, base, light. dots(a, b) -> True puts a polka dot (RMP[4])."""
    ins = lambda a, b: region(a, b) is not None
    def fill(e, face, u, v, w, h, Pt, f, r):
        ix = {'x': 0, 'y': 1, 'z': 2}; a, b = Pt[ix[coords[0]]], Pt[ix[coords[1]]]; st = 1 / r
        reg = region(a, b)
        if reg == 'knot' and any(region(a + d, b) == 'loop' for d in (st, -st)): return RMP[0]
        if dots and reg == 'loop' and dots(a, b): return RMP[4]
        if not ins(a, b + 2 * st) and reg != 'tail': return RMP[3]
        return RMP[2]
    return outline_paint(ins, fill, RMP[0], coords)


def crease(region, cy, RMP, coords=('x', 'y'), dots=None):
    """bow_paint plus the crease: the middle row of each loop one shade darker."""
    base = bow_paint(region, RMP, coords, dots)
    ix = {'x': 0, 'y': 1, 'z': 2}
    def p(e, face, u, v, w, h, Pt, f, r):
        c = base(e, face, u, v, w, h, Pt, f, r)
        if c == RMP[2] and region(Pt[ix[coords[0]]], Pt[ix[coords[1]]]) == 'loop' and abs(Pt[ix[coords[1]]] - cy) < .5 / r + .01:
            return RMP[1]
        return c
    return p


def headband(hat, paint, top=9):
    """The thin band over the top with a piece down each side (the bunny ears' band)."""
    hat.add((-4, 8, -1), (4, 9, 1), paint, 'headband')
    hat.add((-5, 5, -1), (-4, 9, 1), paint, 'band_left')
    hat.add((4, 5, -1), (5, 9, 1), paint, 'band_right')


# ------------------------------------------------------------------ the hats
def coquette_bow():
    """A big satin bow on the back of the head with long tails: the coquette bow."""
    P = lospec('pear36')
    hat = Hat('coquette_bow', 'Pear36')
    PINK = ramp(P, 28, 33, 34, 35)
    hat.add((-1, 6, 4), (1, 8, 6), flat(PINK, 2), 'knot')
    shape = bow_shape(0, 7, 6, base=.9, lift=.42, cap=3, knot=1, tails=5)
    hat.add((-6, 1, 5), (6, 10, 5), crease(shape, 7, PINK), 'bow', faces=['south'])
    return hat


def bow_beret():
    """A mocha beret slouched to the left, with a pink bow on the right."""
    P = lospec('apollo')
    hat = Hat('bow_beret', 'Apollo')
    BROWN = ramp(P, 12, 13, 14, 15)
    PINK = ramp(P, 33, 34, 35, 45)
    felt = flat(BROWN, 2)
    hat.add((-5, 7, -5), (5, 8, 5), flat(BROWN, 1), 'band')
    hat.add((-6, 8, -5), (5, 10, 5), felt, 'puff')
    hat.add((-7, 8, -4), (-6, 10, 4), felt, 'puff_left')              # the slouched side's corners cut
    hat.add((-6, 7, -5), (-5, 8, 5), felt, 'slouch')
    hat.add((-7, 7, -4), (-6, 8, 4), felt, 'slouch_left')
    hat.add((-5, 10, -4), (3, 11, 4), felt, 'top')
    hat.add((-1, 11, 0), (0, 12, 1), flat(BROWN, 1), 'stalk', off=['down'])
    shape = bow_shape(-1, 8, 3.2, base=.6, lift=.5, cap=1.9, knot=.6, tails=2.2)
    hat.add((5.5, 5, -5), (5.5, 10, 3), crease(shape, 8, PINK, ('z', 'y')), 'bow', faces=['east'])
    return hat


def lace_bonnet():
    """A white bonnet with a scalloped lace frill round the face and pink ribbon ties."""
    P = lospec('pear36')
    hat = Hat('lace_bonnet', 'Pear36')
    CREAM = ramp(P, 18, 17, 16, 15)
    PINK = ramp(P, 28, 33, 34, 35)
    def ribbon(e, face, u, v, w, h, Pt, f, r):
        if face in ('up', 'east', 'west') and -2 <= Pt[2] < -1: return PINK[2]
    hat.add((-5, 1, -3), (5, 9, 5), flat(CREAM, 3, ribbon), 'shell')
    hat.add((-6, 9, -5), (6, 10, -3), flat(CREAM, 3), 'brim_top')
    hat.add((-6, 1, -5), (-5, 9, -3), flat(CREAM, 3), 'brim_left')
    hat.add((5, 1, -5), (6, 9, -3), flat(CREAM, 3), 'brim_right')
    cy = 4.5
    def frill(x, y):
        if y < 1: return False
        a = math.atan2(y - cy, x)
        k = 8.1 - .6 * abs(math.sin(a * 9))                   # scalloped edge
        out = (abs(x) / k) ** 4 + (abs(y - cy) / (k - .3)) ** 4 <= 1
        hole = abs(x) <= 4.5 and y <= 8.5
        return out and not hole
    def tie(x, y): return -2 <= y < 1.5 and abs(abs(x) - 6) <= .6
    ins = lambda x, y: frill(x, y) or tie(x, y)
    def fill(e, face, u, v, w, h, Pt, f, r):
        x, y = Pt[0], Pt[1]
        if tie(x, y) and not frill(x, y): return PINK[2]
        d = max(abs(x) - 4.5, y - 8.5)                          # how far out from the face's opening
        if 1 <= d < 2 and (math.floor(x) + math.floor(y)) % 2 == 0: return PINK[3]     # a row of pink eyelets
        return CREAM[3]
    line = lambda Pt, f, r: PINK[0] if tie(Pt[0], Pt[1]) and not frill(Pt[0], Pt[1]) else CREAM[2]
    hat.add((-9, -2, -5.5), (9, 13, -5.5), outline_paint(ins, fill, line), 'frill', faces=['north'])
    return hat


def fawn_ears():
    """A headband with soft fawn ears drooping out to the sides, and a little pink bow."""
    P = lospec('apollo')
    hat = Hat('fawn_ears', 'Apollo')
    BROWN = ramp(P, 12, 13, 14, 15)
    CREAM = ramp(P, 16, 17, 45)
    PINK = ramp(P, 33, 34, 35, 45)
    headband(hat, flat(BROWN, 2))
    def ear(s):
        cx, cy = 7.2 * s, 8
        def shape(x, y, rx=2.9, ry=1.5):
            t = (x - cx) / rx * s                               # -1 at the base, +1 at the tip
            k = ry * (1 - .45 * max(0., t))                     # narrowing to a soft point
            return t * t + ((y - cy) / k) ** 2 <= 1
        inner = lambda x, y: shape(x + .3 * s, y, 1.9, .7)
        def fill(e, face, u, v, w, h, Pt, f, r):
            return CREAM[1] if inner(Pt[0], Pt[1]) else BROWN[2]
        return outline_paint(lambda x, y: shape(x, y), fill, BROWN[0])
    hat.add((4, 6, 0), (11, 10, 0), ear(1), 'ear_right', faces=['north'], rot=('z', -22.5, (4.5, 8, 0)))
    hat.add((-11, 6, 0), (-4, 10, 0), ear(-1), 'ear_left', faces=['north'], rot=('z', 22.5, (-4.5, 8, 0)))
    shape = bow_shape(-2, 9.5, 2.4, base=.5, lift=.5, cap=1.5, knot=.5)
    hat.add((-5, 8, -1.5), (1, 11, -1.5), crease(shape, 9.5, PINK), 'bow', faces=['north'])
    return hat


def princess_tiara():
    """A silver tiara with five points, a pink heart gem in the middle and a row of pearls."""
    P = lospec('endesga-32')
    hat = Hat('princess_tiara', 'Endesga 32')
    SILVER = ramp(P, 22, 21, 20, 19)
    PINK = ramp(P, 27, 28, 29)
    PEARL = ramp(P, 20, 19)
    headband(hat, flat(SILVER, 2))
    PEAKS = ((0, 14, 1.6), (-2.6, 12, 1.3), (2.6, 12, 1.3), (-4.6, 10.6, 1), (4.6, 10.6, 1))
    def top(x): return max([9.6] + [9.6 + (h - 9.6) * max(0., 1 - abs(x - p) / w) for p, h, w in PEAKS])
    ins = lambda x, y: abs(x) <= 5 and 8 <= y <= top(x)
    def heart(x, y):
        x, y = abs(x), y - 11.6
        return (x - .6) ** 2 + (y - .35) ** 2 <= .5 or (y <= .45 and y >= -1.2 + x * 1.1 and x <= 1.15)
    def fill(e, face, u, v, w, h, Pt, f, r):
        x, y = Pt[0], Pt[1]
        if heart(x, y): return PINK[2] if (x < 0 and y > 11.2) else PINK[1]
        if abs(abs(x) - 2.6) <= .55 and abs(y - 10.3) <= .55: return PINK[1]
        if 8 <= y < 9: return PEARL[1] if math.floor(x) % 2 == 0 else SILVER[1]
        return SILVER[3] if not ins(x, y + 2 / r) else SILVER[2]
    hat.add((-5, 8, -1.5), (5, 15, -1.5), outline_paint(ins, fill, SILVER[0]), 'crest', faces=['north'])
    return hat


def bow_headband():
    """A padded headband with a big polka-dot bow on top."""
    P = lospec('resurrect-64')
    hat = Hat('bow_headband', 'Resurrect 64')
    RED = ramp(P, 10, 14, 15, 61, 9)
    hat.add((-5, 8, -1), (5, 9, 1), flat(RED, 2), 'headband')
    hat.add((-5, 5, -1), (-4, 8, 1), flat(RED, 2), 'band_left')
    hat.add((4, 5, -1), (5, 8, 1), flat(RED, 2), 'band_right')
    hat.add((-1, 9, -1), (1, 11, 1), flat(RED, 2), 'knot')
    shape = bow_shape(0, 11, 5.6, base=.9, lift=.5, cap=3, knot=1)
    dots = lambda x, y: (math.floor(x) % 2 == 0) and ((math.floor(y) + math.floor(x) // 2) % 2 == 0)
    hat.add((-6, 7, 0), (6, 15, 0), crease(shape, 11, RED, dots=dots), 'bow', faces=['north'])
    return hat


def fluffy_earmuffs():
    """Fluffy pink earmuffs on a white band."""
    P = lospec('pear36')
    hat = Hat('fluffy_earmuffs', 'Pear36')
    FUR = ramp(P, 33, 34, 35, 15)
    BAND = ramp(P, 17, 16, 15)
    fur, band = flat(FUR, 2), flat(BAND, 1)
    hat.add((-5, 8, -1), (5, 9, 1), band, 'band')
    hat.add((-5, 6, -1), (-4, 8, 1), band, 'band_left')
    hat.add((4, 6, -1), (5, 8, 1), band, 'band_right')
    for s, nm in ((-1, 'left'), (1, 'right')):
        x0, x1 = (-6, -4) if s < 0 else (4, 6)
        hat.add((x0, 1, -3), (x1, 5, 3), fur, f'muff_{nm}')
        hat.add((x0, 5, -2), (x1, 6, 2), fur, f'muff_{nm}_top')
        hat.add((x0, 0, -2), (x1, 1, 2), fur, f'muff_{nm}_bottom')
        px = (-7, -6) if s < 0 else (6, 7)
        hat.add((px[0], 2, -2), (px[1], 4, 2), fur, f'muff_{nm}_puff')
    return hat


def pink_santa_hat():
    """The Santa hat in pink with a berry-red bow on the trim."""
    P = lospec('pear36')
    hat = Hat('pink_santa_hat', 'Pear36')
    PINK = ramp(P, 28, 33, 34, 35)
    FUR = ramp(P, 16, 15, 15)
    BOW = ramp(P, 23, 28, 27, 24)
    pink, fur = flat(PINK, 2), flat(FUR, 1)
    hat.add((-5, 7, -5), (5, 9, 5), fur, 'trim')
    hat.add((-4, 9, -4), (4, 12, 4), pink, 'body_0')
    hat.add((-3, 12, -2), (3, 14, 3), pink, 'body_1')
    s45 = math.sin(math.radians(45))
    hat.add((-2, 13, -1.5), (2, 17, 1.5), pink, 'flop_0', rot=('z', -45, (0, 14, 0)), off=['down'])
    px, py = round(3 * s45, 3), round(14 + 3 * s45, 3)
    hat.add((px - 1, py - 1, -1), (px + 3, py + 1, 1), pink, 'flop_1', rot=('z', -45, (px, py, 0)))
    ex, ey = round(px + 3 * s45, 3), round(py - 3 * s45, 3)
    hat.add((ex - 1.5, ey - 1.5, -1.25), (ex + 1.5, ey + 1.5, 1.75), fur, 'pompom', rot=('z', -45, (ex, ey, 0)))
    shape = bow_shape(2.5, 8, 3.3, base=.7, lift=.5, cap=2.1, knot=.7, tails=2.2)
    hat.add((-1, 5, -5.5), (6, 11, -5.5), crease(shape, 8, BOW), 'bow', faces=['north'])
    return hat


def flower_crown():
    """A ring of vine with pink, peach and white blossoms all round."""
    P = lospec('pear36')
    hat = Hat('flower_crown', 'Pear36')
    LEAF = ramp(P, 8, 7, 6, 5)
    BLOOMS = [ramp(P, 28, 34, 35), ramp(P, 2, 3, 25), ramp(P, 17, 16, 15)]
    CENTRE = ramp(P, 3, 4)
    vine = flat(LEAF, 1)                                        # a ring round the head, open on top
    hat.add((-5, 7, -5), (5, 8, -4), vine, 'vine_front')
    hat.add((-5, 7, 4), (5, 8, 5), vine, 'vine_back')
    hat.add((-5, 7, -4), (-4, 8, 4), vine, 'vine_left')
    hat.add((4, 7, -4), (5, 8, 4), vine, 'vine_right')
    US, Y = (-3.5, 0, 3.5), 7.5
    def petal(du, dy):
        a = math.atan2(dy, du); rr = 1.35 + .5 * abs(math.cos(2.5 * a))
        return du * du + dy * dy <= rr * rr
    def leaf(du, dy): return (du / 1.1) ** 2 + (dy / .55) ** 2 <= 1
    def side(k):
        def which(a, b):
            for i, uc in enumerate(US):
                if petal(a - uc, b - Y): return ('bloom', (i + k) % 3, a - uc, b - Y)
            for uc in (-1.75, 1.75):
                if leaf(a - uc, b - Y + .4): return ('leaf', 0, 0, 0)
            return None
        ins = lambda a, b: which(a, b) is not None
        def fill(e, face, u, v, w, h, Pt, f, r):
            a, b = (Pt[0] if face in ('north', 'south') else Pt[2]), Pt[1]
            kind, i, du, dy = which(a, b)
            if kind == 'leaf': return LEAF[2]
            if du * du + dy * dy <= .45: return CENTRE[1]
            return BLOOMS[i][2] if not ins(a, b + 2 / r) else BLOOMS[i][1]
        def line(Pt, f, r):
            a = Pt[0] if abs(Pt[2]) > 5 else Pt[2]
            hit = which(a, Pt[1])
            return BLOOMS[hit[1]][0] if hit and hit[0] == 'bloom' else LEAF[0]
        return outline_paint(ins, fill, line, ('x', 'y') if k in (0, 2) else ('z', 'y'))
    hat.add((-6, 5, -5.5), (6, 10, -5.5), side(0), 'flowers_front', faces=['north'])
    hat.add((-5.5, 5, -6), (-5.5, 10, 6), side(1), 'flowers_left', faces=['west'])
    hat.add((-6, 5, 5.5), (6, 10, 5.5), side(2), 'flowers_back', faces=['south'])
    hat.add((5.5, 5, -6), (5.5, 10, 6), side(4), 'flowers_right', faces=['east'])
    return hat


def strawberry_hat():
    """A strawberry beanie: red with yellow seeds and a leafy green top."""
    P = lospec('pear36')
    hat = Hat('strawberry_hat', 'Pear36')
    RED = ramp(P, 22, 28, 27, 26)
    SEED = ramp(P, 4, 4)
    LEAF = ramp(P, 8, 7, 6, 5)
    def seeds(e, face, u, v, w, h, Pt, f, r):
        if face == 'down' or (face != 'up' and v < r): return None
        a, b = {'north': (0, 1), 'south': (0, 1), 'east': (2, 1), 'west': (2, 1), 'up': (0, 2)}[face]
        ia, ib = math.floor(Pt[a]), math.floor(Pt[b])
        if ia % 2 == 0 and (ib + ia // 2) % 3 == 0: return SEED[0]
    hat.add((-5, 5, -5), (5, 10, 5), flat(RED, 2, seeds), 'cap')
    hat.add((-4, 10, -4), (4, 11, 4), flat(RED, 2, seeds), 'top')
    def leaves(x, z):
        a = math.atan2(z, x); d = math.hypot(x, z)
        return d <= 1.3 + 3.4 * max(0., math.cos(2.5 * a)) ** 2
    hat.add((-5, 11.5, -5), (5, 11.5, 5), outline_paint(leaves, lambda *a: LEAF[2], LEAF[0], ('x', 'z')), 'leaves', faces=['up'])
    hat.add((-1, 11, -1), (1, 13, 1), flat(LEAF, 1), 'stem', off=['down'])
    return hat


NEW = [coquette_bow, bow_beret, lace_bonnet, fawn_ears, princess_tiara, bow_headband, fluffy_earmuffs, pink_santa_hat,
       flower_crown, strawberry_hat]
HATS = list(gen8.HATS) + NEW
