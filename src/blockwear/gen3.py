"""Optimised Blockbench-style hats.

Geometry is in skin pixels (head = 8 x 8 x 8, x/z in [-4,4], y in [0,8],
face toward -z) and is IDENTICAL for both versions; only the texture density
changes: r = 1 texel per pixel (8x8 head) or r = 2 (16x16 HD head).
Every cube/plane edge sits on the pixel grid in its own plane, every face's UV
is exactly (size * r) texels -> no mixels. Hidden faces are removed and a check
rejects any two faces (head included) that share a plane and overlap -> no
z-fighting, even with double-sided materials.
"""
import math, json, os, uuid
from PIL import Image
from gen import hx
from gen2 import lospec, ramp, R, rotate, pack, png_b64, head_paint, FACES, NORM, TAN

SIDES = ('north', 'south', 'east', 'west')
AXIS = {'north': 2, 'south': 2, 'east': 0, 'west': 0, 'up': 1, 'down': 1}


class El:
    def __init__(self, a, b, paint, name, faces=None, off=(), rot=None, glow=(), hole=None):
        self.hole = hole
        self.f = tuple(float(min(a[i], b[i])) for i in range(3))
        self.t = tuple(float(max(a[i], b[i])) for i in range(3))
        flat = [i for i in range(3) if self.t[i] == self.f[i]]
        assert len(flat) <= 1, name
        self.plane = bool(flat)
        if self.plane:
            assert faces and len(faces) == 1, name
        self.faces = list(faces) if faces else [f for f in FACES if f not in off]
        self.paint, self.name, self.rot, self.glow = paint, name, rot, set(glow)

    def dims(self, face):
        dx, dy, dz = (self.t[i] - self.f[i] for i in range(3))
        return {'north': (dx, dy), 'south': (dx, dy), 'east': (dz, dy), 'west': (dz, dy),
                'up': (dx, dz), 'down': (dx, dz)}[face]

    def corners(self, face):
        (x1, y1, z1), (x2, y2, z2) = self.f, self.t
        return {'north': [(x2, y2, z1), (x1, y2, z1), (x1, y1, z1), (x2, y1, z1)],
                'south': [(x1, y2, z2), (x2, y2, z2), (x2, y1, z2), (x1, y1, z2)],
                'east':  [(x2, y2, z2), (x2, y2, z1), (x2, y1, z1), (x2, y1, z2)],
                'west':  [(x1, y2, z1), (x1, y2, z2), (x1, y1, z2), (x1, y1, z1)],
                'up':    [(x1, y2, z1), (x2, y2, z1), (x2, y2, z2), (x1, y2, z2)],
                'down':  [(x1, y1, z2), (x2, y1, z2), (x2, y1, z1), (x1, y1, z1)]}[face]

    def point(self, face, s, t):
        """Point at (s,t) pixels from the face's top-left corner."""
        tl = self.corners(face)[0]; a, b = TAN[face]
        return tuple(tl[i] + a[i] * s + b[i] * t for i in range(3))

    def rect(self, face):
        ax = AXIS[face]; o = [i for i in range(3) if i != ax]
        c = self.t[ax] if NORM[face][ax] > 0 else self.f[ax]
        if self.plane: c = self.f[ax]
        return ax, c, (self.f[o[0]], self.t[o[0]], self.f[o[1]], self.t[o[1]])


class Hat:
    def __init__(self, name, palette, frames=1, ft=2):
        self.name, self.palette, self.F, self.ft = name, palette, frames, ft
        self.els = []

    def add(self, *a, **k):
        e = El(*a, **k); self.els.append(e); return e

    def solid(self, p):
        x, y, z = p
        if -4 < x < 4 and 0 < y < 8 and -4 < z < 4: return True
        for e in self.els:
            if e.plane or e.rot: continue
            if all(e.f[i] < p[i] < e.t[i] for i in range(3)): return True
        return False

    def cull(self):
        """Drop cube faces that are fully covered by the head or by other cubes."""
        for e in self.els:
            if e.plane or e.rot: continue
            keep = []
            for fc in e.faces:
                w, h = e.dims(fc); n = NORM[fc]
                pts = [e.point(fc, (i + .5) / 2, (j + .5) / 2) for i in range(int(w * 2)) for j in range(int(h * 2))]
                if all(self.solid(tuple(p[k] + n[k] * .01 for k in range(3))) for p in pts):
                    continue
                keep.append(fc)
            e.faces = keep

    def check(self):
        rects = [('head', fc, *El((-4, 0, -4), (4, 8, 4), None, 'h').rect(fc), None) for fc in FACES]
        for e in self.els:
            if e.rot: continue
            for fc in e.faces: rects.append((e.name, fc, *e.rect(fc), e.hole))
        for i in range(len(rects)):
            for j in range(i + 1, len(rects)):
                a, b = rects[i], rects[j]
                if a[0] == b[0] or a[2] != b[2] or abs(a[3] - b[3]) > 1e-9: continue
                (p1, p2, q1, q2), (s1, s2, t1, t2) = a[4], b[4]
                ox = (max(p1, s1), min(p2, s2), max(q1, t1), min(q2, t2))
                if any(h and h[0] <= ox[0] and ox[1] <= h[1] and h[2] <= ox[2] and ox[3] <= h[3] for h in (a[5], b[5])):
                    continue
                if min(p2, s2) - max(p1, s1) > 1e-9 and min(q2, t2) - max(q1, t1) > 1e-9:
                    raise AssertionError(f'{self.name}: coplanar overlap {a[:2]} vs {b[:2]}')
        for e in self.els:
            if e.rot or e.plane: continue
            for i in range(3):
                assert e.f[i].is_integer() and e.t[i].is_integer(), (self.name, e.name, 'off grid')


# ------------------------------------------------------------------ painting helpers
def bevel(face, u, v, w, h):
    if face in SIDES: return 1 if v == 0 else (-1 if v == h - 1 and h >= 3 else 0)
    if face == 'up': return 1 if (u in (0, w - 1) or v in (0, h - 1)) else 0
    return -1

def dith(P, seed, amt=.07):
    r = hx(P[0] * 4, P[1] * 4, P[2] * 4, seed)
    return -1 if r < amt / 2 else (1 if r > 1 - amt / 2 else 0)

def solid_mat(rmp, base, seed=1, amt=.07):
    def p(e, face, u, v, w, h, P, f, r):
        return R(rmp, base + bevel(face, u, v, w, h) + dith(P, seed, amt))
    return p

def cover(inside, cx, cy, step):
    """Fraction of a texel (centre cx,cy, size step) inside a shape."""
    n = 0
    for i in range(4):
        for j in range(4):
            n += inside(cx + (i - 1.5) / 4 * step, cy + (j - 1.5) / 4 * step)
    return n / 16

def shape_paint(inside, fill, rmp, base, seed=3, coords=('x', 'z')):
    """Alpha-cut plane: full texels get fill(), interior edge texels go one shade
    darker, partially covered texels become dark anti-alias pixels."""
    ix = {'x': 0, 'y': 1, 'z': 2}
    a, b = ix[coords[0]], ix[coords[1]]
    def p(e, face, u, v, w, h, P, f, r):
        st = 1 / r
        c = cover(inside, P[a], P[b], st)
        if c < .4: return None
        if c < .85: return R(rmp, base - 1)
        edge = any(cover(inside, P[a] + dx * st, P[b] + dy * st, st) < .4
                   for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        return fill(e, face, u, v, w, h, P, f, r, edge)
    return p

def mask_paint(masks, colour):
    """Hand-drawn alpha masks, one per resolution (rows top->bottom)."""
    def p(e, face, u, v, w, h, P, f, r):
        m = masks[r]; ch = m[v][u]
        if ch == '.': return None
        nb = lambda du, dv: (0 <= v + dv < len(m) and 0 <= u + du < len(m[0]) and m[v + dv][u + du] != '.')
        return colour(ch, nb, u, v, P, f, r)
    return p


# ===================================================================== hats
def crown():
    P = lospec('resurrect-64')
    hat = Hat('crown', 'Resurrect 64', frames=12, ft=2)
    GOLD = ramp(P, 20, 21, 17, 18, 28)
    VEL = ramp(P, 49, 19, 58, 59, 60)
    RED, BLUE = ramp(P, 10, 14, 15, 61, 9), ramp(P, 44, 46, 47, 48, 9)
    PEARL = ramp(P, 7, 8, 9)

    def glint(Pt, f):
        d = Pt[0] + Pt[1] * 1.3 - Pt[2] * .4 - (-11 + f * 3.4)
        return 2 if abs(d) < .35 else 1 if abs(d) < .9 else 0

    def gold(i, Pt, f):
        g = glint(Pt, f) if f < 7 else 0
        return P[9] if g == 2 else R(GOLD, i + g)

    def body(e, face, u, v, w, h, Pt, f, r):
        x, y, z = Pt
        if face == 'up':
            if abs(x) < 4 and abs(z) < 4:
                return R(VEL, 2 + (1 if (abs(x) > 3.4 or abs(z) > 3.4) else 0) * -1 + dith(Pt, 5))
            return gold(4 if (u in (0, w - 1) or v in (0, h - 1)) else 3, Pt, f)
        if face == 'down': return R(GOLD, 1)
        a = x if face in ('north', 'south') else z
        # jewels: centre stone + two small side stones
        if 7 <= y < 8:
            if abs(a) < 1:
                key = RED if face in ('north', 'south') else BLUE
                lv = 2 + (1 if (r == 2 and v == h // 2 - 1) else 0) + (1 if r == 2 and u == w // 2 - 2 and v == h // 2 - 1 else 0)
                if f in (8, 9) and v == h // 2 - 1: lv = 4
                return R(key, lv)
            if 2.5 < abs(a) < 3.5 and (r == 1 or 7.0 <= y < 8.0):
                return R(BLUE if face in ('north', 'south') else RED, 2 + (1 if r == 2 and y >= 7.5 else 0))
        return gold(3 + bevel(face, u, v, w, h), Pt, f)

    def spike_col(ch, nb, u, v, Pt, f, r):
        if ch == 'o': return R(PEARL, 1 + (1 if not nb(0, -1) else 0) - (1 if not nb(1, 0) else 0))
        i = 3 + (1 if not nb(0, -1) or not nb(-1, 0) else 0) - (1 if not nb(1, 0) else 0)
        return gold(i, Pt, f)

    spikes = {1: ["o...oo...o",
                  "#...##...#",
                  "#.#.##.#.#",
                  "##########"],
              2: ["oo.......oo.......oo",
                  "oo.......oo.......oo",
                  "##.......##.......##",
                  "##......####......##",
                  "###..#..####..#..###",
                  "###.###.####.###.###",
                  "####################",
                  "####################"]}
    cross = {1: [".##.", "####", ".##."],
             2: ["...##...", "...##...", "########", "########", "...##...", "...##..."]}
    sp, cr = mask_paint(spikes, spike_col), mask_paint(cross, spike_col)

    hat.add((-5, 6, -5), (5, 9, 5), body, 'band')
    hat.add((-5, 9, -4.5), (5, 13, -4.5), sp, 'points_front', faces=['north'])
    hat.add((-5, 9, 4.5), (5, 13, 4.5), sp, 'points_back', faces=['south'])
    hat.add((-4.5, 9, -5), (-4.5, 13, 5), sp, 'points_left', faces=['west'])
    hat.add((4.5, 9, -5), (4.5, 13, 5), sp, 'points_right', faces=['east'])

    def dome(e, face, u, v, w, h, Pt, f, r):
        a = Pt[0] if face in ('north', 'south', 'up') else Pt[2]
        if r == 2 and (abs(a) < .5 or (face == 'up' and abs(Pt[2]) < .5)): return gold(3, Pt, f)
        return R(VEL, 2 + bevel(face, u, v, w, h) + dith(Pt, 6))
    hat.add((-3, 9, -3), (3, 11, 3), dome, 'velvet')
    hat.add((-1, 11, -1), (1, 13, 1), lambda e, fc, u, v, w, h, Pt, f, r: gold(3 + bevel(fc, u, v, w, h), Pt, f), 'orb')
    hat.add((-2, 13, 0), (2, 16, 0), cr, 'cross_a', faces=['north'])
    hat.add((0, 13, -2), (0, 16, 2), cr, 'cross_b', faces=['west'])
    return hat


def tophat():
    P = lospec('endesga-32')
    hat = Hat('top_hat', 'Endesga 32')
    BLK = ramp(P, 25, 24, 23, 22, 21)
    RED = ramp(P, 6, 7, 8, 29)
    GOLD = ramp(P, 4, 9, 10, 11)

    def crown(e, face, u, v, w, h, Pt, f, r):
        x, y, z = Pt
        if face == 'up': return R(BLK, 1 + bevel(face, u, v, w, h))
        a = x if face in ('north', 'south') else z
        band_top = 9.5 if r == 2 else 9
        if y < band_top:
            if face == 'north' and abs(x) < 1:
                if r == 2 and abs(x) < .5 and 8.5 <= y < 9: return RED[1]
                return R(GOLD, 2 + (1 if y >= band_top - 1 / r else 0))
            return R(RED, 1 + (1 if y >= band_top - 1 / r else 0))
        i = 1 + bevel(face, u, v, w, h)
        if (-2.5 <= a < -1.5) if face in ('north', 'east') else (1.5 <= a < 2.5): i += 1
        return R(BLK, i + dith(Pt, 2, .03))

    def inside(x, z):
        if -4 < x < 4 and -4 < z < 4: return False
        qx, qz = abs(x) - 4, abs(z) - 4
        return math.hypot(max(qx, 0), max(qz, 0)) <= 3
    def brimfill(e, face, u, v, w, h, Pt, f, r, edge):
        d = max(abs(Pt[0]), abs(Pt[2]))
        if edge: return BLK[3]
        return R(BLK, 2 if d > 5.6 else 1)
    hat.add((-7, 8, -7), (7, 8, 7), shape_paint(inside, brimfill, BLK, 2), 'brim', faces=['up'], hole=(-4, 4, -4, 4))
    hat.add((-4, 8, -4), (4, 15, 4), crown, 'crown')
    return hat


def wizard():
    P = lospec('apollo')
    hat = Hat('wizard_hat', 'Apollo', frames=8, ft=3)
    PUR = ramp(P, 24, 31, 32, 33, 34)
    GOLD = ramp(P, 20, 21, 22, 23)
    STAR = (P[22], P[23], P[45])

    def starry(e, face, u, v, w, h, Pt, f, r):
        base = R(PUR, 2 + bevel(face, u, v, w, h) + dith(Pt, 9))
        if face == 'down': return base
        seed = sum(map(ord, e.name)) + FACES.index(face) * 31
        if r == 1:
            if 0 < u < w - 1 and 0 < v and hx(u, v, seed) > .86:
                on = (f + int(hx(u, v, seed, 2) * 8)) % 8 < 3
                return STAR[2] if on else STAR[1]
            return base
        for du, dv in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)):
            cu, cv = u + du, v + dv
            if cu % 4 == 2 and cv % 4 == 2 and 0 < cu < w - 1 and 0 < cv < h - 1 and hx(cu, cv, seed) > .5:
                on = (f + int(hx(cu, cv, seed, 2) * 8)) % 8 < 3
                if (du, dv) == (0, 0): return STAR[2] if on else STAR[1]
                return STAR[1] if on else base
        return base

    def band(e, face, u, v, w, h, Pt, f, r):
        if face in SIDES and 7 <= Pt[1] < 8:
            return R(GOLD, 2 + (1 if (r == 2 and Pt[1] >= 7.5) else 0))
        return R(PUR, 2 + bevel(face, u, v, w, h) + dith(Pt, 8))

    def tip(e, face, u, v, w, h, Pt, f, r):
        if Pt[1] > 21: return STAR[2] if f % 4 < 2 else STAR[1]
        return starry(e, face, u, v, w, h, Pt, f, r)

    def brimfill(e, face, u, v, w, h, Pt, f, r, edge):
        d = math.hypot(Pt[0], Pt[2])
        if edge: return PUR[3]
        return R(PUR, 2 if d > 6.2 else 1)
    disc = lambda x, z: math.hypot(x, z) <= 7.6
    hat.add((-8, 6, -8), (8, 6, 8), shape_paint(disc, brimfill, PUR, 2), 'brim', faces=['up'])
    hat.add((-5, 6, -5), (5, 9, 5), band, 'band', off=['down'])
    hat.add((-4, 9, -4), (4, 12, 4), starry, 'cone_0')
    hat.add((-3, 12, -2), (3, 15, 4), starry, 'cone_1')
    hat.add((-2, 15, 0), (2, 18, 4), starry, 'cone_2')
    hat.add((-1, 18, 1), (1, 22, 3), tip, 'tip', rot=('x', 22.5, (0, 18, 2)), off=['down'])
    return hat


def viking():
    P = lospec('aap-64')
    hat = Hat('viking_helmet', 'AAP-64')
    STEEL = ramp(P, 42, 41, 40, 39, 38, 37)
    BRONZE = ramp(P, 44, 33, 34, 35, 36)
    HORN = ramp(P, 63, 62, 61, 60, 59, 58)

    def helm(e, face, u, v, w, h, Pt, f, r):
        x, y, z = Pt
        if face == 'down': return STEEL[1]
        if face == 'up':
            if abs(x) < 1 and abs(z) < 1: return R(BRONZE, 4 if (r == 1 or (abs(x) < .5 and abs(z) < .5)) else 3)
            if abs(x) < 1 or abs(z) < 1:
                riv = r == 2 and (abs(x) < 1 and abs(z) % 1.5 < .5 or abs(z) < 1 and abs(x) % 1.5 < .5) and (abs(x) < .5 or abs(z) < .5)
                return R(BRONZE, 3 if riv else 2)
            return R(STEEL, 3 + bevel(face, u, v, w, h) + dith(Pt, 21))
        a = x if face in ('north', 'south') else z
        if y < 6:                                         # bronze rim with rivets
            riv = (math.floor(a * r) % (2 * r) == 0) and (r == 1 or 5.25 <= y < 5.75)
            return R(BRONZE, (4 if riv else 2) + (1 if v == h - 1 - (2 * r - 1) and not riv and r == 2 else 0) - (1 if v == h - 1 else 0))
        if abs(a) < 1:                                    # vertical strap
            riv = r == 2 and abs(a) < .5 and (y * 2) % 3 < 1
            return R(BRONZE, 3 if (riv or v == 0) else 2)
        g = 3 + (1 if y > 9 else 0) + bevel(face, u, v, w, h) + dith(Pt, 22)
        return R(STEEL, g)

    hat.add((-5, 5, -5), (5, 10, 5), helm, 'helm')
    hat.add((-1, 2, -5), (1, 5, -4), solid_mat(STEEL, 3, 23), 'nasal')

    # horn: a curved tapered stroke, painted on a plane that faces forward
    pts = []
    for i in range(81):
        t = i / 80
        p0, p1, p2 = (-4.6, 7.2), (-10.0, 6.6), (-9.3, 13.6)
        x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0]
        y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]
        pts.append((x, y, 1.65 * (1 - t) + .45 * t, t))
    def near(x, y):
        best = None
        for px, py, rad, t in pts:
            d = math.hypot(x - px, y - py) - rad
            if best is None or d < best[0]: best = (d, t)
        return best
    def make(sign):
        inside = lambda x, y: near(x * sign, y)[0] <= 0
        def fill(e, face, u, v, w, h, Pt, f, r, edge):
            d, t = near(Pt[0] * sign, Pt[1])
            i = 4 if t < .5 else 3 if t < .68 else 2 if t < .82 else 1 if t < .93 else 0
            if r == 2 and .1 < t < .7 and int(t * 26) % 3 == 0: i -= 1       # growth rings
            above = near(Pt[0] * sign, Pt[1] + 1 / r)[0] > 0
            if edge: i = i + 1 if above else i - 1
            return R(HORN, i)
        return shape_paint(inside, fill, HORN, 2, coords=('x', 'y'))
    hat.add((-11, 5, 0), (-5, 15, 0), make(1), 'horn_left', faces=['north'])
    hat.add((5, 5, 0), (11, 15, 0), make(-1), 'horn_right', faces=['north'])
    return hat


def cowboy():
    P = lospec('apollo')
    hat = Hat('cowboy_hat', 'Apollo')
    LEATH = ramp(P, 18, 12, 13, 14, 15, 16)
    BAND = ramp(P, 24, 18, 12, 19)
    SILV = ramp(P, 40, 41, 42, 44, 45)

    def crown(e, face, u, v, w, h, Pt, f, r):
        x, y, z = Pt
        if face in SIDES and y < 7:
            if face == 'north' and abs(x) < 1:
                return R(SILV, 3 + (1 if (r == 2 and x < 0 and y >= 6.5) else 0) - (1 if (r == 2 and x > .5) else 0))
            return R(BAND, 2 if (r == 2 and y >= 6.5) else 1)
        return R(LEATH, 3 + bevel(face, u, v, w, h) + dith(Pt, 31))

    def top(e, face, u, v, w, h, Pt, f, r):
        x, z = Pt[0], Pt[2]
        if face == 'up':
            if abs(x) < (.5 if r == 2 else 1) and z > -2: return LEATH[1]       # crease
            if r == 2 and .5 <= abs(x) < 1 and z > -2: return LEATH[2]
            return R(LEATH, 4 + (1 if (u in (0, w - 1) or v in (0, h - 1)) else 0))
        return R(LEATH, 3 + bevel(face, u, v, w, h) + dith(Pt, 32))

    RX, RZ = 9.3, 7.6
    def oval(x, z): return (abs(x) / RX) ** 3 + (z / RZ) ** 2 <= 1
    def brimfill(e, face, u, v, w, h, Pt, f, r, edge):
        if edge: return LEATH[3]
        if r == 2:
            ex = (abs(Pt[0]) / RX) ** 3 + (Pt[2] / RZ) ** 2
            if .74 < ex < .82 and (u + v) % 2 == 0: return LEATH[5]          # stitching
        return R(LEATH, 3 if abs(Pt[0]) < 5.2 and abs(Pt[2]) < 5.2 else 4)
    flat = shape_paint(lambda x, z: abs(x) <= 6 and oval(x, z), brimfill, LEATH, 3)
    def flap(sign):
        # the flap is laid out flat in its own coordinates, then rotated up
        def inside(x, z): return oval(x, z) and abs(x) >= 6
        return shape_paint(inside, brimfill, LEATH, 3)
    hat.add((-6, 6, -8), (6, 6, 8), flat, 'brim', faces=['up'])
    hat.add((-9, 6, -8), (-6, 6, 8), flap(-1), 'brim_left', faces=['up'], rot=('z', -45, (-6, 6, 0)))
    hat.add((6, 6, -8), (9, 6, 8), flap(1), 'brim_right', faces=['up'], rot=('z', 45, (6, 6, 0)))
    hat.add((-5, 6, -5), (5, 9, 5), crown, 'crown', off=['down'])
    hat.add((-4, 9, -3), (4, 11, 4), top, 'crown_top')
    return hat


def headphones():
    P = lospec('sweetie-16')
    hat = Hat('headphones', 'Sweetie 16', frames=8, ft=2)
    DARK = ramp(P, 0, 15, 14, 13)
    SHELL = ramp(P, 8, 9, 10, 11)
    EQ = ramp(P, 6, 5, 4, 3, 2)
    band = solid_mat(DARK, 1, 41)

    def cup(e, face, u, v, w, h, Pt, f, r):
        x = Pt[0]
        if face in ('east', 'west') and abs(x) > 6.5:
            if u < r or u >= w - r or v < r or v >= h - r:
                return SHELL[3] if v < r else SHELL[2]
            cols, rows = w - 2 * r, h - 2 * r
            k = u - r
            lvl = .25 + .75 * (.5 + .5 * math.sin(f / 8 * 2 * math.pi * (1 + k % 3) + k * 1.7)) * (.55 + .45 * hx(k, f, 5))
            rr = rows - (v - r)
            if rr <= max(1, round(lvl * rows)):
                return EQ[min(4, (rr - 1) * 5 // rows)]
            return P[0]
        if face in SIDES or face in ('up', 'down'):
            if abs(x) < 5: return R(DARK, 1 + dith(Pt, 42, .3))         # ear cushion
        return R(SHELL, 1 + bevel(face, u, v, w, h))

    hat.add((-4, 8, -1), (4, 9, 1), band, 'headband')
    for s, nm in ((-1, 'left'), (1, 'right')):
        x0, x1 = sorted((4 * s, 5 * s)); c0, c1 = sorted((4 * s, 7 * s))
        hat.add((x0, 6, -1), (x1, 9, 1), band, f'slider_{nm}')
        hat.add((c0, 1, -2), (c1, 6, 2), cup, f'cup_{nm}', glow=['west' if s < 0 else 'east'])
    return hat


def partyhat():
    P = lospec('pear36')
    hat = Hat('party_hat', 'Pear36')
    PINK = ramp(P, 31, 32, 33, 34, 35)
    YEL = ramp(P, 2, 3, 4, 15)
    TEAL = ramp(P, 8, 7, 14, 15)
    WHITE = ramp(P, 16, 15)

    def cone(e, face, u, v, w, h, Pt, f, r):
        b = bevel(face, u, v, w, h)
        k = math.floor((Pt[1] - Pt[0] * .6 + Pt[2] * .3) / 1.5)
        if r == 2 and face in SIDES and hx(math.floor(Pt[0] * 2), math.floor(Pt[1] * 2), math.floor(Pt[2] * 2), 6) > .965:
            return WHITE[1]
        return R(PINK, 3 + b) if k % 2 else R(YEL, 2 + b)

    def frill(e, face, u, v, w, h, Pt, f, r):
        if face == 'up':
            ang = math.atan2(Pt[2], Pt[0])
            k = int((ang + math.pi) / (2 * math.pi) * 16)
            return R(TEAL, 2) if k % 2 else WHITE[1]
        a = Pt[0] if face in ('north', 'south') else Pt[2]
        if r == 1: return R(TEAL, 1) if math.floor(a) % 2 else WHITE[1]
        tri = (a % 2) if (a % 2) < 1 else 2 - (a % 2)        # zig-zag edge
        return R(TEAL, 1 + (1 if v == 0 else 0)) if (1 - (Pt[1] - 8)) > tri else WHITE[1]

    def pom(e, face, u, v, w, h, Pt, f, r):
        return WHITE[0] if (hx(u, v, FACES.index(face), 8) < .3 or v == h - 1) else WHITE[1]

    hat.add((-4, 8, -4), (4, 9, 4), frill, 'frill')
    hat.add((-3, 9, -3), (3, 12, 3), cone, 'cone_0')
    hat.add((-2, 12, -2), (2, 15, 2), cone, 'cone_1')
    hat.add((-1, 15, -1), (1, 17, 1), cone, 'cone_2')
    hat.add((-1, 17, -1), (1, 19, 1), pom, 'pompom', rot=('y', 45, (0, 17, 0)), off=['down'])
    return hat


def halo():
    P = lospec('slso8')
    hat = Hat('halo', 'SLSO8', frames=10, ft=2)
    G = ramp(P, 3, 4, 5, 6, 7)
    ring = lambda x, z: 2.9 <= math.hypot(x, z) <= 4.7
    def fill(e, face, u, v, w, h, Pt, f, r, edge):
        ang = (math.atan2(Pt[2], Pt[0]) + math.pi) / (2 * math.pi)
        d = min(abs(ang - f / 10), 1 - abs(ang - f / 10))
        return R(G, (2 if edge else 3) + (1 if d < .07 else 0) + (1 if d < .03 else 0))
    hat.add((-5, 11, -5), (5, 11, 5), shape_paint(ring, fill, G, 3), 'halo', faces=['up'], glow=['up'])
    return hat


HATS = [crown, tophat, wizard, viking, cowboy, headphones, partyhat, halo]


# ===================================================================== baking
def bake(hat, els, r, W):
    faces = [(e, fc) for e in els for fc in e.faces]
    rects = [tuple(int(round(d * r)) for d in e.dims(fc)) for e, fc in faces]
    while True:
        try:
            pos, H = pack([(w + 2, h + 2) for w, h in rects], W)
            pos = [(x + 1, y + 1) for x, y in pos]
            if H <= W * 2: break
        except ValueError:
            pass
        W *= 2
    strip = Image.new('RGBA', (W, H * hat.F), (0, 0, 0, 0))
    px = strip.load()
    for f in range(hat.F):
        for (e, fc), (w, h), (ax, ay) in zip(faces, rects, pos):
            for u in range(w):
                for v in range(h):
                    Pt = e.point(fc, (u + .5) / r, (v + .5) / r)
                    col = e.paint(e, fc, u, v, w, h, Pt, f, r)
                    if col is not None:
                        px[ax + u, ay + f * H + v] = tuple(col) + (255,)
            # extrude edges into the 1-texel gutter so filtering never bleeds
            y0 = ay + f * H
            for u in range(-1, w + 1):
                for v in (-1, h):
                    px[ax + u, y0 + v] = px[ax + min(max(u, 0), w - 1), y0 + min(max(v, 0), h - 1)]
            for v in range(0, h):
                for u in (-1, w):
                    px[ax + u, y0 + v] = px[ax + min(max(u, 0), w - 1), y0 + v]
    uv = {(id(e), fc): (ax, ay, ax + w, ay + h) for (e, fc), (w, h), (ax, ay) in zip(faces, rects, pos)}
    return strip, W, H, uv


def head_el(N):
    hp = head_paint(N)
    def p(e, face, u, v, w, h, Pt, f, r):
        return hp(e, face, u, v, w, h, tuple(c * r for c in Pt), f)
    return El((-4, 0, -4), (4, 8, 4), p, 'head')


def shade_of(n):
    nx, ny, nz = n
    return nx * nx * .62 + nz * nz * .82 + ny * ny * (1.0 if ny > 0 else .5)


def viewer_model(hat, g, N):
    r = N // 8
    head = head_el(N)
    strip, W, H, uv = bake(hat, hat.els + [head], r, 64 if r == 1 else 128)
    q, lo, hi = [], [9] * 3, [-9] * 3
    for e in hat.els + [head]:
        for fc in e.faces:
            pts = [rotate(p, e.rot) for p in e.corners(fc)]
            wp = [(p[0] / 8, (p[1] - 4) / 8, p[2] / 8) for p in pts]
            for p in wp:
                for i in range(3): lo[i] = min(lo[i], p[i]); hi[i] = max(hi[i], p[i])
            u1, v1, u2, v2 = uv[(id(e), fc)]
            UV = [(u1, v1), (u2, v1), (u2, v2), (u1, v2)]
            e1 = [pts[1][i] - pts[0][i] for i in range(3)]; e2 = [pts[3][i] - pts[0][i] for i in range(3)]
            n = [e2[1] * e1[2] - e2[2] * e1[1], e2[2] * e1[0] - e2[0] * e1[2], e2[0] * e1[1] - e2[1] * e1[0]]
            L = math.sqrt(sum(k * k for k in n)); n = [k / L for k in n]
            glow = fc in e.glow
            sides = [((0, 1, 2, 3), n)] + ([((1, 0, 3, 2), [-k for k in n])] if e.plane else [])
            for order, nn in sides:
                q.append([round(c, 5) for i in order for c in wp[i]] + [c for i in order for c in UV[i]] +
                         [1.0 if glow else round(shade_of(nn), 3)])
    return {'n': N, 'g': g, 'tw': W, 'th': H, 'F': hat.F, 'ft': hat.ft,
            'img': 'data:image/png;base64,' + png_b64(strip), 'q': q, 'lo': lo, 'hi': hi}


def bbmodel(hat, N, path):
    r = N // 8
    strip, W, H, uv = bake(hat, hat.els, r, 16 * r)
    els, ids = [], []
    for e in hat.els:
        faces = {}
        for fc in FACES:
            if fc in e.faces: faces[fc] = {'uv': list(uv[(id(e), fc)]), 'texture': 0}
            else: faces[fc] = {'uv': [0, 0, 0, 0], 'texture': None}
        el = {'name': e.name, 'box_uv': False, 'rescale': False, 'locked': False, 'render_order': 'default',
              'allow_mirror_modeling': True, 'from': list(e.f), 'to': list(e.t), 'autouv': 0, 'color': 0,
              'origin': list(e.rot[2]) if e.rot else [0, 0, 0], 'faces': faces, 'type': 'cube', 'uuid': str(uuid.uuid4())}
        if e.rot:
            el['rotation'] = [e.rot[1] if e.rot[0] == ax else 0 for ax in 'xyz']
        els.append(el); ids.append(el['uuid'])
    # Blockbench coordinates: head pivot at y = 24
    for el in els:
        el['from'][1] += 24; el['to'][1] += 24; el['origin'][1] += 24
    name = f'{hat.name}_{N}x{N}'
    tex = {'path': '', 'name': name + '.png', 'folder': '', 'namespace': '', 'id': '0',
           'width': W, 'height': H * hat.F, 'uv_width': W, 'uv_height': H, 'particle': False,
           'use_as_default': True, 'layers_enabled': False, 'render_mode': 'default', 'render_sides': 'double',
           'frame_time': hat.ft, 'frame_order_type': 'loop', 'frame_order': '', 'frame_interpolate': False,
           'visible': True, 'internal': True, 'saved': False, 'uuid': str(uuid.uuid4()),
           'source': 'data:image/png;base64,' + png_b64(strip)}
    grp = lambda nm, ch: {'name': nm, 'origin': [0, 24, 0], 'color': 0, 'uuid': str(uuid.uuid4()), 'export': True,
                          'mirror_uv': False, 'isOpen': True, 'locked': False, 'visibility': True, 'autouv': 0, 'children': ch}
    doc = {'meta': {'format_version': '4.10', 'model_format': 'bedrock', 'box_uv': False},
           'name': name, 'model_identifier': name, 'visible_box': [2, 3, 1],
           'variable_placeholders': '', 'variable_placeholder_buttons': [], 'timeline_setups': [],
           'unhandled_root_fields': {}, 'resolution': {'width': W, 'height': H},
           'elements': els, 'outliner': [grp('head', [grp(hat.name, ids)])], 'textures': [tex]}
    json.dump(doc, open(path + '.bbmodel', 'w'), indent=1)
    strip.save(path + '.png')
    return W, H
