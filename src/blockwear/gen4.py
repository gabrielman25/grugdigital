"""Simplified textures: flat palette colours, a one-texel light edge on top of
side faces, a darker underside, and only the details that say what the hat is.
Geometry rules are unchanged from gen3 (shared geometry, planes, culling, checks).
"""
import math, json, os
import gen3
from gen3 import El, Hat, SIDES, shape_paint, mask_paint, cover, bake, viewer_model, bbmodel
from gen2 import lospec, ramp, R, FACES
from gen import FRONT8, FRONT16, PAL as SKIN


# ------------------------------------------------------------------ clean head (no noise)
def head_el(N):
    s = N // 8
    front = FRONT8 if N == 8 else FRONT16
    def p(e, face, u, v, w, h, Pt, f, r):
        y, z = Pt[1] * r, Pt[2] * r
        row = N - 1 - math.floor(y)
        if face == 'north': return SKIN[front[v][u]]
        if face == 'up': return SKIN['H']
        if face == 'down': return SKIN['n']
        if face == 'south': return SKIN['H'] if row < N - 2 * s else SKIN['S']
        back = z + N / 2
        rows = 3 * s if back > 2 * s else 2 * s
        return SKIN['H'] if (row < rows or (back > N - 2 * s and row < N - 2 * s)) else SKIN['S']
    return El((-4, 0, -4), (4, 8, 4), p, 'head')
gen3.head_el = head_el


# ------------------------------------------------------------------ the one shading rule
def lvl(face, v, r):
    """+1 on the top texel row of side faces, -1 on undersides, 0 otherwise."""
    if face in SIDES: return 1 if v == 0 else 0
    if face == 'down': return -1
    return 0

def flat(rmp, base, detail=None):
    def p(e, face, u, v, w, h, Pt, f, r):
        if detail:
            c = detail(e, face, u, v, w, h, Pt, f, r)
            if c is not None: return c
        return R(rmp, base + lvl(face, v, r))
    return p

def edge_fill(rmp, base, edge_up=1):
    def fill(e, face, u, v, w, h, Pt, f, r, edge):
        return R(rmp, base + (edge_up if edge else 0))
    return fill


# ===================================================================== hats
def crown():
    P = lospec('resurrect-64')
    hat = Hat('crown', 'Resurrect 64', frames=8, ft=3)
    GOLD = ramp(P, 20, 21, 17, 18, 28)
    VEL = ramp(P, 49, 19, 58, 59)
    RED, BLUE = ramp(P, 10, 14, 15, 61, 9), ramp(P, 44, 46, 47, 48, 9)
    PEARL = ramp(P, 7, 8, 9)

    def gem(e, face, u, v, w, h, Pt, f, r):
        x, y, z = Pt
        if face == 'up':
            return R(VEL, 2) if abs(x) < 4 and abs(z) < 4 else None
        if face not in SIDES or not (7 <= y < 8): return None
        if not (w // 2 - r <= u < w // 2 + r): return None
        g = RED if face in ('north', 'south') else BLUE
        if u == w // 2 - r and v == r:                   # catch-light, glints in frames 2-3
            return g[4] if f in (2, 3) else g[3]
        return g[2]

    def spike_col(ch, nb, u, v, Pt, f, r):
        if ch == 'o': return R(PEARL, 2 if not nb(0, -1) else 1)
        return R(GOLD, 3 + (1 if not nb(0, -1) else 0))

    spikes = {1: ["o...oo...o",
                  "#...##...#",
                  "#.#.##.#.#",
                  "##########"],
              2: ["oo.......oo.......oo",
                  "oo.......oo.......oo",
                  "##.......##.......##",
                  "##......####......##",
                  "##...#..####..#...##",
                  "###.###.####.###.###",
                  "####################",
                  "####################"]}
    cross = {1: [".##.", "####", ".##."],
             2: ["...##...", "...##...", "########", "########", "...##...", "...##..."]}
    sp, cr = mask_paint(spikes, spike_col), mask_paint(cross, spike_col)
    hat.add((-5, 6, -5), (5, 9, 5), flat(GOLD, 3, gem), 'band')
    hat.add((-5, 9, -4.5), (5, 13, -4.5), sp, 'points_front', faces=['north'])
    hat.add((-5, 9, 4.5), (5, 13, 4.5), sp, 'points_back', faces=['south'])
    hat.add((-4.5, 9, -5), (-4.5, 13, 5), sp, 'points_left', faces=['west'])
    hat.add((4.5, 9, -5), (4.5, 13, 5), sp, 'points_right', faces=['east'])
    hat.add((-3, 9, -3), (3, 11, 3), flat(VEL, 2), 'velvet')
    hat.add((-1, 11, -1), (1, 13, 1), flat(GOLD, 3), 'orb')
    hat.add((-2, 13, 0), (2, 16, 0), cr, 'cross_a', faces=['north'])
    hat.add((0, 13, -2), (0, 16, 2), cr, 'cross_b', faces=['west'])
    return hat


def tophat():
    P = lospec('endesga-32')
    hat = Hat('top_hat', 'Endesga 32')
    BLK = ramp(P, 25, 24, 23, 22)
    RED = ramp(P, 6, 7, 8, 29)
    GOLD = ramp(P, 4, 9, 10, 11)

    def ribbon(e, face, u, v, w, h, Pt, f, r):
        x, y = Pt[0], Pt[1]
        if face not in SIDES or y >= 9.5: return None
        if face == 'north' and abs(x) < 1:
            if r == 2 and abs(x) < .5 and 8.5 <= y < 9: return RED[1]     # buckle opening
            return GOLD[3] if y >= 9 else GOLD[2]
        return RED[2] if y >= 9 else RED[1]

    def inside(x, z):
        if -4 < x < 4 and -4 < z < 4: return False
        return math.hypot(max(abs(x) - 4, 0), max(abs(z) - 4, 0)) <= 3
    hat.add((-7, 8, -7), (7, 8, 7), shape_paint(inside, edge_fill(BLK, 1), BLK, 1), 'brim',
            faces=['up'], hole=(-4, 4, -4, 4))
    hat.add((-4, 8, -4), (4, 15, 4), flat(BLK, 1, ribbon), 'crown')
    return hat


def wizard():
    P = lospec('apollo')
    hat = Hat('wizard_hat', 'Apollo')
    PUR = ramp(P, 24, 31, 32, 33, 34)
    GOLD = ramp(P, 20, 21, 22, 23)
    def ribbon(e, face, u, v, w, h, Pt, f, r):
        if face in SIDES and 7 <= Pt[1] < 8: return GOLD[3] if (r == 2 and Pt[1] >= 7.5) else GOLD[2]
    disc = lambda x, z: math.hypot(x, z) <= 7.6
    hat.add((-8, 6, -8), (8, 6, 8), shape_paint(disc, edge_fill(PUR, 1), PUR, 2), 'brim', faces=['up'])
    hat.add((-5, 6, -5), (5, 9, 5), flat(PUR, 2, ribbon), 'band', off=['down'])
    hat.add((-4, 9, -4), (4, 12, 4), flat(PUR, 2), 'cone_0')
    hat.add((-3, 12, -2), (3, 15, 4), flat(PUR, 2), 'cone_1')
    hat.add((-2, 15, 0), (2, 18, 4), flat(PUR, 2), 'cone_2')
    hat.add((-1, 18, 1), (1, 22, 3), flat(PUR, 2), 'tip', rot=('x', 22.5, (0, 18, 2)), off=['down'])
    return hat


def viking():
    P = lospec('aap-64')
    hat = Hat('viking_helmet', 'AAP-64')
    STEEL = ramp(P, 41, 40, 39, 38, 37)
    BRONZE = ramp(P, 33, 34, 35, 36)
    HORN = ramp(P, 62, 61, 59, 58)
    def rim(e, face, u, v, w, h, Pt, f, r):
        if face in SIDES and Pt[1] < 6: return BRONZE[2] if Pt[1] >= 6 - 1 / r else BRONZE[1]
        if abs(Pt[0]) < 1 and face in ('north', 'south', 'up'):
            return BRONZE[2] if (face == 'up' or v == 0) else BRONZE[1]
    hat.add((-5, 5, -5), (5, 10, 5), flat(STEEL, 2, rim), 'helm')
    hat.add((-1, 2, -5), (1, 5, -4), flat(STEEL, 2), 'nasal')

    pts = []
    for i in range(81):
        t = i / 80
        p0, p1, p2 = (-4.6, 7.2), (-10.0, 6.6), (-9.3, 13.6)
        x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0]
        y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]
        pts.append((x, y, 1.65 * (1 - t) + .45 * t, t))
    def near(x, y):
        return min(((math.hypot(x - px, y - py) - rad, t) for px, py, rad, t in pts))
    def make(sign):
        inside = lambda x, y: near(x * sign, y)[0] <= 0
        def fill(e, face, u, v, w, h, Pt, f, r, edge):
            t = near(Pt[0] * sign, Pt[1])[1]
            i = 3 if t < .62 else 2 if t < .84 else 1           # bone fading to a dark tip
            above_out = near(Pt[0] * sign, Pt[1] + 1 / r)[0] > 0
            return R(HORN, i + (1 if edge and above_out else 0))
        return shape_paint(inside, fill, HORN, 2, coords=('x', 'y'))
    hat.add((-11, 5, 0), (-5, 15, 0), make(1), 'horn_left', faces=['north'])
    hat.add((5, 5, 0), (11, 15, 0), make(-1), 'horn_right', faces=['north'])
    return hat


def cowboy():
    P = lospec('apollo')
    hat = Hat('cowboy_hat', 'Apollo')
    LEATH = ramp(P, 12, 13, 14, 15, 16)
    BAND = ramp(P, 24, 18, 12)
    def band(e, face, u, v, w, h, Pt, f, r):
        if face in SIDES and Pt[1] < 7: return BAND[1]
    def crease(e, face, u, v, w, h, Pt, f, r):
        if face == 'up' and abs(Pt[0]) < .5 * (2 / r if r == 1 else 1) and Pt[2] > -2: return LEATH[1]
    RX, RZ = 9.3, 7.6
    oval = lambda x, z: (abs(x) / RX) ** 3 + (z / RZ) ** 2 <= 1
    fill = edge_fill(LEATH, 2)
    hat.add((-6, 6, -8), (6, 6, 8), shape_paint(lambda x, z: abs(x) <= 6 and oval(x, z), fill, LEATH, 2), 'brim', faces=['up'])
    side = shape_paint(lambda x, z: 6 <= abs(x) <= 9 and abs(z) <= 6.6 - 1.6 * ((abs(x) - 6) / 3) ** 2, fill, LEATH, 2)
    hat.add((-9, 6, -8), (-6, 6, 8), side, 'brim_left', faces=['up'], rot=('z', -22.5, (-6, 6, 0)))
    hat.add((6, 6, -8), (9, 6, 8), side, 'brim_right', faces=['up'], rot=('z', 22.5, (6, 6, 0)))
    hat.add((-5, 6, -5), (5, 9, 5), flat(LEATH, 2, band), 'crown', off=['down'])
    hat.add((-4, 9, -3), (4, 11, 4), flat(LEATH, 2, crease), 'crown_top')
    return hat


def headphones():
    P = lospec('sweetie-16')
    hat = Hat('headphones', 'Sweetie 16', frames=8, ft=2)
    DARK = ramp(P, 0, 15, 14, 13)
    SHELL = ramp(P, 8, 9, 10, 11, 12)
    def cup(e, face, u, v, w, h, Pt, f, r):
        x, y, z = Pt
        if face in ('east', 'west') and abs(x) > 6.5:
            d = math.hypot(y - 3.5, z)
            pulse = (0, 1, 2, 2, 1, 0, 0, 0)[f]
            if d < (.9 if r == 2 else 1.0): return SHELL[2 + pulse]
            return SHELL[1]
        if abs(x) < 5 and face != 'up' or (face == 'up' and abs(x) < 5): return DARK[1]   # cushion
        return None
    band = flat(DARK, 2)
    hat.add((-4, 8, -1), (4, 9, 1), band, 'headband')
    for s, nm in ((-1, 'left'), (1, 'right')):
        x0, x1 = sorted((4 * s, 5 * s)); c0, c1 = sorted((4 * s, 7 * s))
        hat.add((x0, 6, -1), (x1, 9, 1), band, f'slider_{nm}')
        hat.add((c0, 1, -2), (c1, 6, 2), flat(SHELL, 1, cup), f'cup_{nm}', glow=['west' if s < 0 else 'east'])
    return hat


def partyhat():
    P = lospec('pear36')
    hat = Hat('party_hat', 'Pear36')
    PINK = ramp(P, 32, 33, 34, 35)
    YEL = ramp(P, 3, 4, 15)
    TEAL = ramp(P, 8, 7, 14)
    WHITE = ramp(P, 16, 15)
    def stripes(e, face, u, v, w, h, Pt, f, r):
        if face == 'down': return PINK[1]
        k = (Pt[1] - Pt[0] * .5) % 3
        hi = 1 if (face in SIDES and v == 0) or face == 'up' else 0
        return R(YEL, 1 + hi) if k < 1 else R(PINK, 2 + hi)
    def frill(e, face, u, v, w, h, Pt, f, r):
        if face == 'up': return TEAL[2]
        a = Pt[0] if face in ('north', 'south') else Pt[2]
        return TEAL[1] if math.floor(a) % 2 else WHITE[1]
    hat.add((-4, 8, -4), (4, 9, 4), frill, 'frill')
    hat.add((-3, 9, -3), (3, 12, 3), stripes, 'cone_0')
    hat.add((-2, 12, -2), (2, 15, 2), stripes, 'cone_1')
    hat.add((-1, 15, -1), (1, 17, 1), stripes, 'cone_2')
    hat.add((-1, 17, -1), (1, 19, 1), flat(WHITE, 1), 'pompom', rot=('y', 45, (0, 17, 0)), off=['down'])
    return hat


def halo():
    P = lospec('slso8')
    hat = Hat('halo', 'SLSO8', frames=10, ft=2)
    G = ramp(P, 4, 5, 6, 7)
    ring = lambda x, z: 2.9 <= math.hypot(x, z) <= 4.7
    def fill(e, face, u, v, w, h, Pt, f, r, edge):
        ang = (math.atan2(Pt[2], Pt[0]) + math.pi) / (2 * math.pi)
        d = min(abs(ang - f / 10), 1 - abs(ang - f / 10))
        return G[3] if d < .05 else G[2] if (d < .12 or edge) else G[1]
    hat.add((-5, 11, -5), (5, 11, 5), shape_paint(ring, fill, G, 1), 'halo', faces=['up'], glow=['up'])
    return hat


# ----------------------------------------------------------------- new
def gradcap():
    P = lospec('slso8')
    hat = Hat('graduation_cap', 'SLSO8')
    NAVY = ramp(P, 0, 1, 2)
    GOLD = ramp(P, 4, 5, 6, 7)
    cord = [(0, 0), (-6, -4)]
    def board_detail(e, face, u, v, w, h, Pt, f, r):
        if face != 'up': return None
        (x0, z0), (x1, z1) = cord
        t = max(0, min(1, ((Pt[0] - x0) * (x1 - x0) + (Pt[2] - z0) * (z1 - z0)) / ((x1 - x0) ** 2 + (z1 - z0) ** 2)))
        d = math.hypot(Pt[0] - (x0 + t * (x1 - x0)), Pt[2] - (z0 + t * (z1 - z0)))
        if d < .5 / r + .05: return GOLD[1]
    def tassel(e, face, u, v, w, h, Pt, f, r):
        z, y = Pt[2], Pt[1]
        zc = -4
        if y >= 7: return GOLD[1] if abs(z - zc) < .5 / r + .01 else None       # cord
        if y >= 4 and abs(z - zc) < 1: return GOLD[2] if y >= 6.5 else GOLD[1]  # tassel
        return None
    hat.add((-5, 6, -5), (5, 9, 5), flat(NAVY, 1), 'skullcap')
    hat.add((-6, 9, -6), (6, 10, 6), flat(NAVY, 1, board_detail), 'board')
    hat.add((-1, 10, -1), (1, 11, 1), flat(GOLD, 1), 'button')
    hat.add((-6.5, 4, -5), (-6.5, 10, -3), tassel, 'tassel', faces=['west'])
    return hat


def propeller():
    P = lospec('sweetie-16')
    hat = Hat('propeller_beanie', 'Sweetie 16', frames=8, ft=1)
    RED, YEL, BLUE, GRN = ramp(P, 1, 2, 3), ramp(P, 3, 4), ramp(P, 8, 9, 10), ramp(P, 7, 6, 5)
    GREY = ramp(P, 15, 14, 13)
    def quad(x, z):
        return (RED if x < 0 else YEL) if z < 0 else (BLUE if x < 0 else GRN)
    def cap(e, face, u, v, w, h, Pt, f, r):
        q = quad(Pt[0], Pt[2])
        return q[min(len(q) - 1, 1 + lvl(face, v, r))]
    def blades(e, face, u, v, w, h, Pt, f, r):
        x, z = Pt[0], Pt[2]
        if abs(x) < 1 and abs(z) < 1: return None
        a = f / 8 * math.pi
        ca, sa = math.cos(a), math.sin(a)
        def inside(px, pz):
            s = px * ca + pz * sa; t = -px * sa + pz * ca
            return .9 <= abs(s) <= 4.9 and abs(t) <= .8 + .35 * (abs(s) > 3.2)
        c = cover(inside, x, z, 1 / r)
        if c < .45: return None
        s = x * ca + z * sa
        return (RED if s > 0 else BLUE)[2 if c > .85 else 1]
    hat.add((-5, 6, -5), (5, 9, 5), cap, 'cap')
    hat.add((-4, 9, -4), (4, 10, 4), cap, 'crown')
    hat.add((-3, 6, -7), (3, 7, -5), flat(YEL, 0), 'visor')
    hat.add((-1, 10, -1), (1, 12, 1), flat(GREY, 1), 'stem')
    hat.add((-5, 12, -5), (5, 12, 5), blades, 'propeller', faces=['up'], hole=(-1, 1, -1, 1))
    return hat


def catears():
    P = lospec('pear36')
    hat = Hat('cat_ears', 'Pear36')
    FUR = ramp(P, 19, 18, 17, 16)
    PINK = ramp(P, 33, 34, 35)
    def ear(sign):
        # outer triangle, apex leaning outward; inner pink triangle inset
        def tri(x, y, inset):
            bx0, bx1, ax, ay = .6, 4.4, 3.4, 14.0           # base on y = 9, apex
            X = x * sign
            if y < 9 or y > ay - inset * 1.4: return False
            t = (y - 9) / (ay - 9)
            lo = bx0 + (ax - bx0) * t + inset; hi = bx1 + (ax - bx1) * t - inset
            return lo <= X <= hi
        def p(e, face, u, v, w, h, Pt, f, r):
            x, y = Pt[0], Pt[1]
            c = cover(lambda a, b: tri(a, b, 0), x, y, 1 / r)
            if c < .45: return None
            if c < .85: return FUR[0]
            if cover(lambda a, b: tri(a, b, 1.0), x, y, 1 / r) > .6 and y < 12.6: return PINK[1]
            return FUR[2] if cover(lambda a, b: tri(a, b, 0), x, y + 1 / r, 1 / r) < .45 else FUR[1]
        return p
    band = flat(FUR, 1)
    hat.add((-4, 8, -1), (4, 9, 1), band, 'headband')
    hat.add((-5, 5, -1), (-4, 9, 1), band, 'band_left')
    hat.add((4, 5, -1), (5, 9, 1), band, 'band_right')
    hat.add((-5, 9, 0), (0, 14, 0), ear(-1), 'ear_left', faces=['north'])
    hat.add((0, 9, 0), (5, 14, 0), ear(1), 'ear_right', faces=['north'])
    return hat


HATS = [crown, tophat, wizard, viking, cowboy, headphones, partyhat, halo, gradcap, propeller, catears]
