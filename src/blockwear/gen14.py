"""Round 14: four head pieces to match four women's skins (two beach looks, two high-fashion looks): a straw sun hat
with a coral ribbon, a cobalt sun visor, a crimson fascinator with two feathers, and a wide-brim violet
fedora. Each hat's main ramp is the hue its skin is coloured in, so skin and hat match.
Same rules as the rest (see gen9.py and the README): whole pixels, no z-fighting (the head, the skin's outer head layer
at +-4.5 and every rotated piece), cubes for bulk and planes for thin things, hard-edged planes with a solid one-texel
outline, flat colour with a lighter top edge, one Lospec palette a hat, no painted icons.
Head: x/z -4..4, y 0..8, front toward -z (seen from the front, +x is on the viewer's left)."""
import math
import gen13
from gen3 import Hat
from gen5 import ramp
from gen4 import flat
from gen2 import lospec
from gen8 import outline_paint
from gen10 import ring


def sun_hat():
    """A wide straw sun hat with a coral ribbon round the crown, its two tails hanging down the back."""
    P = lospec('resurrect-64')
    hat = Hat('coral_sun_hat', 'Resurrect 64')
    STRAW = ramp(P, 20, 21, 22, 23)
    RIB = ramp(P, 11, 12, 13)
    def band(e, face, u, v, w, h, Pt, f, r):
        if face in ('north', 'south', 'east', 'west') and Pt[1] < 8.5: return RIB[1]
    hat.add((-5, 7, -5), (5, 10, 5), flat(STRAW, 2, band), 'crown', off=['down'])
    hat.add((-4, 10, -4), (4, 11, 4), flat(STRAW, 2), 'crown_top')
    R0 = 9.5
    brim = lambda x, z: x * x + z * z <= R0 * R0
    def bfill(e, face, u, v, w, h, Pt, f, r):
        d = math.hypot(Pt[0], Pt[2])
        return STRAW[2] if d > R0 - 2.2 else STRAW[3]                 # a darker straw ring toward the edge
    hat.add((-10, 7, -10), (10, 7, 10), outline_paint(brim, bfill, STRAW[0], ('x', 'z')), 'brim', faces=['up'])
    def tails(x, y):                                                   # two tails, each three texels wide, V-cut ends
        for cx, lean in ((-1.9, -.25), (1.9, .25)):
            c = cx + lean * (8 - y)
            if abs(x - c) <= 1.45 and 8 >= y >= 3.4 + 1.1 * (1 - abs(x - c) / 1.45): return True
        return False
    hat.add((-5, 3, 5.5), (5, 8, 5.5), outline_paint(tails, lambda *a: RIB[1], RIB[0]), 'ribbon_tails', faces=['south'])
    return hat


def sun_visor():
    """A cobalt sports visor: a band round the forehead with a white stripe, and a curved peak."""
    P = lospec('resurrect-64')
    hat = Hat('cobalt_sun_visor', 'Resurrect 64')
    BLUE = ramp(P, 44, 45, 46, 47, 48)
    WHITE = ramp(P, 7, 8, 9)
    def stripe(e, face, u, v, w, h, Pt, f, r):
        if face in ('north', 'south', 'east', 'west') and 5.5 <= Pt[1] < 6.5: return WHITE[2]
    ring(hat, 5, 7, flat(BLUE, 2, stripe), 'band')
    def peak(x, z):
        d = -5 - z                                                     # how far out from the band
        return 0 <= d <= 4 and abs(x) <= (4.6 if d < 2 else 4.6 - (d - 2) * 1.3)
    def pfill(e, face, u, v, w, h, Pt, f, r): return BLUE[3] if Pt[2] < -7.6 else BLUE[2]
    hat.add((-5, 5, -9), (5, 5, -5), outline_paint(peak, pfill, BLUE[0], ('x', 'z')), 'peak', faces=['up'],
            rot=('x', -22.5, (0, 5, -5)))                              # tipped down a little over the eyes
    return hat


def fascinator():
    """A crimson pillbox tipped on one side of the head, with a tall crimson feather and a short black one."""
    P = lospec('resurrect-64')
    hat = Hat('crimson_fascinator', 'Resurrect 64')
    RED = ramp(P, 10, 14, 15, 61)
    NET = ramp(P, 0, 1, 2)
    hat.add((0, 8, -3), (5, 10, 2), flat(RED, 2), 'pillbox', off=['down'], rot=('z', -22.5, (2.5, 8, 0)))
    def feather(cx0, bend, top, width):
        def shape(x, y):
            t = (y - 9) / (top - 9)                                     # 0 at the pillbox, 1 at the tip
            if not 0 <= t <= 1: return False
            return abs(x - (cx0 + bend * t * t)) <= width * math.sin(math.pi * min(1, t * 1.1 + .06))
        def fill(R):
            def p(e, face, u, v, w, h, Pt, f, r):
                t = (Pt[1] - 9) / (top - 9); c = cx0 + bend * t * t
                if abs(Pt[0] - c) < .5: return R[1]                     # the quill
                return R[min(len(R) - 1, 3)] if Pt[0] > c else R[2]
            return p
        return shape, fill
    shape, fill = feather(3.4, -2.8, 18, 2.1)
    hat.add((-2, 9, -1), (6, 18, -1), outline_paint(shape, fill(RED), RED[0]), 'feather', faces=['north'])
    shape2, fill2 = feather(2.2, 1.8, 14, 1.4)
    hat.add((0, 9, 0), (6, 14, 0), outline_paint(shape2, fill2(NET), NET[0]), 'feather_black', faces=['north'])
    return hat


def fedora():
    """A wide-brim violet fedora with a pinched crown, a black band and a black-bound brim."""
    P = lospec('resurrect-64')
    hat = Hat('violet_fedora', 'Resurrect 64')
    VIO = ramp(P, 49, 50, 51, 52)
    BLK = ramp(P, 0, 1, 2)
    def band(e, face, u, v, w, h, Pt, f, r):
        if face in ('north', 'south', 'east', 'west') and Pt[1] < 8.5: return BLK[1]
    def dent(e, face, u, v, w, h, Pt, f, r):
        if face == 'up' and abs(Pt[0]) < .5 and Pt[2] > -2: return VIO[1]   # the crease along the top
    hat.add((-5, 7, -5), (5, 11, 5), flat(VIO, 2, band), 'crown', off=['down'])
    hat.add((-4, 11, -3), (4, 12, 4), flat(VIO, 2, dent), 'crown_top')
    oval = lambda x, z: (x / 10) ** 2 + (z / 9) ** 2 <= 1
    hat.add((-10, 7, -9), (10, 7, 9), outline_paint(oval, lambda *a: VIO[2], BLK[0], ('x', 'z')), 'brim', faces=['up'])
    return hat


NEW = [sun_hat, sun_visor, fascinator, fedora]
HATS = list(gen13.HATS) + NEW
