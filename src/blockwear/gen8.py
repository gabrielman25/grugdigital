"""Round 8: six more hats (pirate hat, bunny ears, frog hat, beret, alien antennae, ninja headband), made with the
same rules as the rest. Geometry in skin pixels: head x/z -4..4, y 0..8, front toward -z. Each hat uses one Lospec
palette; textures are flat colour with a one-texel light top edge (flat()), plus only the details that say what it is.
See the hat-making skill / README for the rules every hat has to pass (whole pixels, no z-fighting, Allumeria fit)."""
import math
import gen7
from gen3 import Hat, SIDES, shape_paint, cover
from gen5 import ramp
from gen4 import flat, edge_fill
from gen2 import lospec, R


def outline_paint(inside, fill, line, coords=('x', 'y')):
    """A plane cut to a shape with hard edges: a texel is in or out (its centre decides, no anti-alias shades), and
    every texel on the shape's border is one solid outline colour, one texel wide at any resolution.
    fill(e, face, u, v, w, h, P, f, r) paints the inside; line is a colour, or a function (P, f, r) -> colour."""
    ix = {'x': 0, 'y': 1, 'z': 2}
    a, b = ix[coords[0]], ix[coords[1]]
    def p(e, face, u, v, w, h, P, f, r):
        st = 1 / r
        if not inside(P[a], P[b]): return None
        if any(not inside(P[a] + dx * st, P[b] + dy * st) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
            return line(P, f, r) if callable(line) else line
        return fill(e, face, u, v, w, h, P, f, r)
    return p


def pirate():
    P = lospec('endesga-32')
    hat = Hat('pirate_hat', 'Endesga 32')
    BLK = ramp(P, 25, 24, 23, 22)
    GOLD = ramp(P, 9, 10, 11)
    BONE = ramp(P, 20, 19)
    hat.add((-5, 7, -5), (5, 9, 5), flat(BLK, 1), 'band')
    hat.add((-4, 9, -4), (4, 11, 4), flat(BLK, 1), 'crown')
    # front and back: upturned walls with a curved top, gold along the curve; a small skull on the front
    arch = lambda x, y: abs(x) <= 7.5 and 7 <= y <= 13 - 4.6 * (x / 7.5) ** 2
    SKULL = {12: '.WWW.', 11: 'WBWBW', 10: '.WWW.', 9: '.W.W.'}     # rows by height, columns at x -2 .. 2
    def wall(skull):
        def fill(e, face, u, v, w, h, Pt, f, r):
            x, y = Pt[0], Pt[1]
            if skull and abs(x) < 2.5 and math.floor(y) in SKULL:
                ch = SKULL[math.floor(y)][int(math.floor(x + 2.5))]
                if ch == 'W': return BONE[1]
                if ch == 'B': return BLK[0]
            return BLK[1]
        return outline_paint(arch, fill, GOLD[1])                     # a solid gold rim all round
    hat.add((-7.5, 7, -5.5), (7.5, 13, -5.5), wall(True), 'wall_front', faces=['north'])
    hat.add((-7.5, 7, 5.5), (7.5, 13, 5.5), wall(False), 'wall_back', faces=['south'])
    return hat


def bunny():
    P = lospec('pear36')
    hat = Hat('bunny_ears', 'Pear36')
    FUR = ramp(P, 18, 17, 16, 15)
    PINK = ramp(P, 33, 34, 35)
    band = flat(FUR, 2)
    hat.add((-4, 8, -1), (4, 9, 1), band, 'headband')
    hat.add((-5, 5, -1), (-4, 9, 1), band, 'band_left')
    hat.add((4, 5, -1), (5, 9, 1), band, 'band_right')
    def ear(cx):
        outer = lambda x, y: ((x - cx) / 1.6) ** 2 + ((y - 13.6) / 4.7) ** 2 <= 1
        inner = lambda x, y: ((x - cx) / .7) ** 2 + ((y - 13.4) / 3.3) ** 2 <= 1
        def fill(e, face, u, v, w, h, Pt, f, r):
            return PINK[1] if inner(Pt[0], Pt[1]) else FUR[2]
        return outline_paint(outer, fill, FUR[0])                     # a solid dark outline
    hat.add((-4, 9, 0), (-1, 19, 0), ear(-2.5), 'ear_left', faces=['north'], rot=('z', 22.5, (-2.5, 9, 0)))
    hat.add((1, 9, 0), (4, 19, 0), ear(2.5), 'ear_right', faces=['north'], rot=('z', -22.5, (2.5, 9, 0)))
    return hat


def frog():
    P = lospec('pear36')
    hat = Hat('frog_hat', 'Pear36')
    G = ramp(P, 8, 7, 6, 5)
    W = ramp(P, 16, 15)
    K = ramp(P, 20, 9)
    def mouth(e, face, u, v, w, h, Pt, f, r):
        if face != 'north': return None
        x, y = abs(Pt[0]), Pt[1]
        if (6 <= y < 7 and x < 2) or (7 <= y < 8 and 2 <= x < 3): return G[0]    # a wide smile
    def eye(e, face, u, v, w, h, Pt, f, r):
        if face == 'north':
            cx = -2.5 if Pt[0] < 0 else 2.5
            if abs(Pt[0] - cx) < .5 and 10.5 <= Pt[1] < 11.5: return K[0]       # pupil
            return W[1]
        return R(G, 2 + (1 if face == 'up' or (face in SIDES and v == 0) else 0) - (1 if face == 'down' else 0))
    hat.add((-5, 5, -5), (5, 10, 5), flat(G, 2, mouth), 'cap')
    hat.add((-4, 10, -3), (-1, 13, 0), eye, 'eye_left')
    hat.add((1, 10, -3), (4, 13, 0), eye, 'eye_right')
    return hat


def beret():
    P = lospec('resurrect-64')
    hat = Hat('beret', 'Resurrect 64')
    RED = ramp(P, 10, 14, 11, 15)
    hat.add((-4, 8, -4), (4, 9, 4), flat(RED, 1), 'band')
    hat.add((-5, 7, -5), (5, 10, 5), flat(RED, 2), 'puff', rot=('z', 22.5, (0, 8, 0)))     # tilted, drooping to one side
    hat.add((-1, 10, 0), (0, 11, 1), flat(RED, 1), 'stalk', rot=('z', 22.5, (0, 8, 0)), off=['down'])
    return hat


def antennae():
    P = lospec('sweetie-16')
    hat = Hat('alien_antennae', 'Sweetie 16', frames=8, ft=2)
    BAND = ramp(P, 0, 15, 14, 13)
    GLOW = ramp(P, 7, 6, 5, 12)
    PULSE = (0, 1, 2, 3, 3, 2, 1, 0)
    band = flat(BAND, 2)
    hat.add((-4, 8, -1), (4, 9, 1), band, 'headband')
    hat.add((-5, 5, -1), (-4, 9, 1), band, 'band_left')
    hat.add((4, 5, -1), (5, 9, 1), band, 'band_right')
    def ball(phase):
        def p(e, face, u, v, w, h, Pt, f, r):
            k = PULSE[(f + phase) % 8]
            if face == 'north' and u < r and v < r: return GLOW[3]                 # the catch-light
            return R(GLOW, k - (1 if face == 'down' else 0))
        return p
    for s, nm, ph in ((-1, 'left', 0), (1, 'right', 4)):
        x0 = -3 if s < 0 else 2
        hat.add((x0, 9, 0), (x0 + 1, 13, 1), band, f'stalk_{nm}')
        hat.add((x0 - 1, 13, -1), (x0 + 2, 16, 2), ball(ph), f'ball_{nm}', glow=['north', 'south', 'east', 'west', 'up'])
    return hat


def ninja():
    P = lospec('endesga-32')
    hat = Hat('ninja_headband', 'Endesga 32', frames=8, ft=2)
    RED = ramp(P, 6, 7, 8, 26)
    STEEL = ramp(P, 22, 21, 20, 19)
    def plate(e, face, u, v, w, h, Pt, f, r):
        if face == 'north' and abs(Pt[0]) < 2:
            if abs(Pt[0]) < 1 and 5 <= Pt[1] < 6: return STEEL[0]                 # the emblem
            return STEEL[3] if v == 0 else STEEL[2]
    hat.add((-5, 5, -5), (5, 7, 5), flat(RED, 2, plate), 'band')
    hat.add((-1, 5, 5), (1, 7, 6), flat(RED, 1), 'knot')
    # two tails fluttering back from the knot: one plane, the cloth's shape redrawn every frame
    def tails(e, face, u, v, w, h, Pt, f, r):
        a = f / 8 * 2 * math.pi
        def inside(z, y, f=f):
            if z < 6 or z > 12: return False
            t = z - 6
            y1 = 6.1 - .35 * t + .55 * math.sin(t * 1.3 - a)
            y2 = 4.9 - .75 * t + .55 * math.sin(t * 1.3 - a + 1.6)
            return (abs(y - y1) <= .55 and t <= 6) or (abs(y - y2) <= .55 and t <= 4.8)
        c = cover(inside, Pt[2], Pt[1], 1 / r)
        if c < .45: return None
        return RED[2] if c > .85 else RED[1]
    hat.add((0, 0, 6), (0, 7, 12), tails, 'tails', faces=['east'])
    return hat


NEW = [pirate, bunny, frog, beret, antennae, ninja]
HATS = list(gen7.HATS) + NEW
