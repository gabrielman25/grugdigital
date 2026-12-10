"""Round 15: four beach head pieces to match four more women's skins: a snorkel mask with its tube, a sunny bucket
hat, a hibiscus hair clip and a knotted headscarf. As in gen14, each hat's main ramp is the hue its skin is coloured in.
Same rules as the rest (see gen9.py and the README): whole pixels, no z-fighting (the head, the skin's outer head layer
at +-4.5 and every rotated piece), cubes for bulk and planes for thin things, hard-edged planes with a solid one-texel
outline, flat colour with a lighter top edge, one Lospec palette a hat, no painted icons.
Head: x/z -4..4, y 0..8, front toward -z (seen from the front, +x is on the viewer's left). The skin's eyes sit at
x +-1.5, y 2..4, and each lash one pixel up and toward -x of its eye."""
import math
import gen14
from gen3 import Hat
from gen5 import ramp
from gen4 import flat
from gen2 import lospec
from gen8 import outline_paint
from gen10 import ring


def snorkel_mask():
    """A dive mask over the eyes (an open frame, so the eyes and lashes show), its strap round the head, and a snorkel
    tube up the side with a mouthpiece."""
    P = lospec('resurrect-64')
    hat = Hat('snorkel_mask', 'Resurrect 64')
    AQUA = ramp(P, 39, 40, 41, 42, 43)
    DARK = ramp(P, 0, 1, 34)
    strap = flat(DARK, 2)
    hat.add((-5, 3, -4), (-4, 5, 4), strap, 'strap_left')             # beside the head (inner face hidden by it)
    hat.add((4, 3, -4), (5, 5, 4), strap, 'strap_right')
    hat.add((-5, 3, -6), (-4, 5, -4), strap, 'strap_left_front')      # forward to the mask
    hat.add((4, 3, -6), (5, 5, -4), strap, 'strap_right_front')
    hat.add((-5, 3, 4), (5, 5, 5), strap, 'strap_back')
    frame = lambda x, y: -5 <= x <= 5 and 1 <= y <= 6 and not (-3 <= x <= 3 and 2 <= y <= 5)
    def rim(Pt, f, r):                                                  # aqua on the inner edge, dark on the outer one
        x, y = Pt[0], Pt[1]
        return AQUA[3] if (abs(x) < 3.5 and 1.5 < y < 5.5) or (2.5 < abs(x) < 4 and 1.5 < y < 5.5) else AQUA[0]
    hat.add((-5, 1, -5.5), (5, 6, -5.5), outline_paint(frame, lambda *a: AQUA[2], rim), 'mask', faces=['north'])
    def band(e, face, u, v, w, h, Pt, f, r):
        if face in ('north', 'south', 'east', 'west') and 10 <= Pt[1] < 11: return AQUA[0]
    hat.add((6, 2, -3), (7, 13, -2), flat(AQUA, 3, band), 'tube')
    hat.add((5, 3, -3), (6, 5, -2), flat(DARK, 2), 'clip')                # tube to strap
    hat.add((6, 1, -6), (7, 2, -2), flat(DARK, 2), 'elbow')
    hat.add((1, 1, -6), (6, 2, -5), flat(DARK, 1), 'mouthpiece')
    return hat


def bucket_hat():
    """A sunny yellow bucket hat: a round-topped crown with a band, and a brim that slopes down all round."""
    P = lospec('resurrect-64')
    hat = Hat('sunny_bucket_hat', 'Resurrect 64')
    Y = ramp(P, 21, 17, 18, 23, 28)
    def band(e, face, u, v, w, h, Pt, f, r):
        if face in ('north', 'south', 'east', 'west') and Pt[1] < 8: return Y[1]
    hat.add((-5, 7, -5), (5, 10, 5), flat(Y, 3, band), 'crown', off=['down'])
    hat.add((-4, 10, -4), (4, 11, 4), flat(Y, 3), 'crown_top')
    fill = lambda *a: Y[2]
    rect = lambda a0, a1, b0, b1: (lambda a, b: a0 <= a <= a1 and b0 <= b <= b1)
    hat.add((-6, 7, -8), (6, 7, -5), outline_paint(rect(-6, 6, -8, -5), fill, Y[0], ('x', 'z')), 'brim_front', faces=['up'],
            rot=('x', -22.5, (0, 7, -5)))
    hat.add((-6, 7, 5), (6, 7, 8), outline_paint(rect(-6, 6, 5, 8), fill, Y[0], ('x', 'z')), 'brim_back', faces=['up'],
            rot=('x', 22.5, (0, 7, 5)))
    hat.add((5, 7, -5), (8, 7, 5), outline_paint(rect(5, 8, -5, 5), fill, Y[0], ('x', 'z')), 'brim_left', faces=['up'],
            rot=('z', -22.5, (5, 7, 0)))
    hat.add((-8, 7, -5), (-5, 7, 5), outline_paint(rect(-8, -5, -5, 5), fill, Y[0], ('x', 'z')), 'brim_right', faces=['up'],
            rot=('z', 22.5, (-5, 7, 0)))
    return hat


def hibiscus_clip():
    """A big hibiscus over one ear, with two leaves, turned a little toward the front."""
    P = lospec('resurrect-64')
    hat = Hat('hibiscus_clip', 'Resurrect 64')
    G = ramp(P, 29, 30, 31, 32)
    RED = ramp(P, 14, 15, 60, 61)
    YEL = ramp(P, 17, 18, 23)
    cz, cy = 0, 5.5
    def petals(z, y):
        d = math.hypot(z - cz, y - cy); a = math.atan2(y - cy, z - cz)
        return d <= 3.5 * (.72 + .28 * abs(math.cos(2.5 * a)))
    def leaves(z, y):
        for sz, ang in ((1, .5), (-1, 2.6)):
            dz, dy = z - cz, y - cy
            u = dz * math.cos(ang) + dy * math.sin(ang); v = -dz * math.sin(ang) + dy * math.cos(ang)
            if 2 < u < 6 and abs(v) <= 1.4 * math.sin(math.pi * (u - 2) / 4): return True
        return False
    inside = lambda z, y: petals(z, y) or leaves(z, y)
    def fill(e, face, u, v, w, h, Pt, f, r):
        z, y = Pt[2], Pt[1]
        if not petals(z, y): return G[2]
        if math.hypot(z - cz, y - cy) < 1.1: return YEL[1]               # the stamen
        return RED[3] if y > cy + .6 else RED[2]
    line = lambda Pt, f, r: RED[0] if petals(Pt[2], Pt[1]) else G[0]
    hat.add((5.5, -1, -7), (5.5, 12, 7), outline_paint(inside, fill, line, ('z', 'y')), 'flower', faces=['east'],
            rot=('y', 22.5, (5.5, 5.5, 0)))
    return hat


def headscarf():
    """A pink headscarf tied round the head, knotted at the back with two short tails."""
    P = lospec('resurrect-64')
    hat = Hat('breeze_headscarf', 'Resurrect 64')
    PINK = ramp(P, 54, 55, 56, 57, 62)
    def edge(e, face, u, v, w, h, Pt, f, r):
        if face in ('north', 'south', 'east', 'west') and Pt[1] < 5.5: return PINK[2]
    ring(hat, 5, 8, flat(PINK, 3, edge), 'scarf')
    hat.add((-4, 8, -4), (4, 9, 4), flat(PINK, 3), 'scarf_top')
    hat.add((-1, 5, 5), (1, 7, 6), flat(PINK, 2), 'knot')
    def tails(x, y):
        for cx, lean in ((-1.7, -.35), (1.7, .35)):                   # three texels wide, V-cut ends
            c = cx + lean * (5 - y)
            if abs(x - c) <= 1.45 and 5 >= y >= 1.4 + 1.1 * (1 - abs(x - c) / 1.45): return True
        return False
    hat.add((-5, 1, 6.5), (5, 5, 6.5), outline_paint(tails, lambda *a: PINK[3], PINK[1]), 'tails', faces=['south'])
    return hat


NEW = [snorkel_mask, bucket_hat, hibiscus_clip, headscarf]
HATS = list(gen14.HATS) + NEW
