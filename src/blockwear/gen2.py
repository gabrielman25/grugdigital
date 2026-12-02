"""Blockbench-style head accessories: textured cuboids on the head's pixel grid.

Grid units: head is N x N x N (N = 8 or 16), 1 grid unit = 1 texel.
  x in [-N/2, N/2], y in [0, N], z in [-N/2, N/2], face (north) at z = -N/2.
Every cube has integer bounds and every face is UV-mapped to a texture region of
exactly the same size in texels -> uniform texel density, zero mixels.
No two axis-aligned cubes share volume and none enter the head -> no z-fighting.
Every colour comes from one Lospec palette per hat.
"""
import math, json, os, io, base64, uuid
from PIL import Image
from gen import hx, FRONT8, FRONT16, PAL as SKINPAL, C as HEX

FACES = ['north', 'south', 'east', 'west', 'up', 'down']
NORM = {'north': (0, 0, -1), 'south': (0, 0, 1), 'east': (1, 0, 0), 'west': (-1, 0, 0), 'up': (0, 1, 0), 'down': (0, -1, 0)}
TAN = {'north': ((-1, 0, 0), (0, -1, 0)), 'south': ((1, 0, 0), (0, -1, 0)), 'east': ((0, 0, -1), (0, -1, 0)),
       'west': ((0, 0, 1), (0, -1, 0)), 'up': ((1, 0, 0), (0, 0, 1)), 'down': ((1, 0, 0), (0, 0, -1))}

def lospec(name):
    return [HEX(c) for c in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'palettes', f'{name}.json')))['colors']]

def ramp(pal, *idx):
    return [pal[i] for i in idx]

def R(r, i):
    return r[max(0, min(len(r) - 1, int(i)))]


class Cube:
    def __init__(self, a, b, paint, name='cube', rot=None, glow=False):
        self.f = tuple(min(a[i], b[i]) for i in range(3))
        self.t = tuple(max(a[i], b[i]) for i in range(3))
        assert all(float(v).is_integer() for v in self.f + self.t), (name, a, b)
        assert all(self.t[i] > self.f[i] for i in range(3)), (name, a, b)
        self.paint, self.name, self.rot, self.glow = paint, name, rot, glow

    def dims(self, face):
        dx, dy, dz = (self.t[i] - self.f[i] for i in range(3))
        return {'north': (dx, dy), 'south': (dx, dy), 'east': (dz, dy), 'west': (dz, dy), 'up': (dx, dz), 'down': (dx, dz)}[face]

    def corners(self, face):
        (x1, y1, z1), (x2, y2, z2) = self.f, self.t
        return {'north': [(x2, y2, z1), (x1, y2, z1), (x1, y1, z1), (x2, y1, z1)],
                'south': [(x1, y2, z2), (x2, y2, z2), (x2, y1, z2), (x1, y1, z2)],
                'east':  [(x2, y2, z2), (x2, y2, z1), (x2, y1, z1), (x2, y1, z2)],
                'west':  [(x1, y2, z1), (x1, y2, z2), (x1, y1, z2), (x1, y1, z1)],
                'up':    [(x1, y2, z1), (x2, y2, z1), (x2, y2, z2), (x1, y2, z2)],
                'down':  [(x1, y1, z2), (x2, y1, z2), (x2, y1, z1), (x1, y1, z1)]}[face]

    def texel(self, face, u, v):
        tl = self.corners(face)[0]
        a, b = TAN[face]
        return tuple(tl[i] + a[i] * (u + .5) + b[i] * (v + .5) for i in range(3))


def rotate(p, rot):
    if not rot: return p
    axis, deg, o = rot
    a = math.radians(deg); c, s = math.cos(a), math.sin(a)
    x, y, z = p[0] - o[0], p[1] - o[1], p[2] - o[2]
    if axis == 'x': y, z = y * c - z * s, y * s + z * c
    elif axis == 'y': x, z = x * c + z * s, -x * s + z * c
    else: x, y = x * c - y * s, x * s + y * c
    return (x + o[0], y + o[1], z + o[2])


class Hat:
    def __init__(self, N, name, palette, frames=1, frame_time=2):
        self.N, self.s, self.h = N, N // 8, N // 2
        self.name, self.palette, self.F, self.ft = name, palette, frames, frame_time
        self.cubes = []

    def B(self, a, b, paint, name='cube', rot=None, glow=False):
        c = Cube(a, b, paint, name, rot, glow); self.cubes.append(c); return c

    def ring(self, y1, y2, ox, oz, paint, name, t=None):
        """Four cubes hugging the head (outer half-extents ox, oz)."""
        h = self.h
        self.B((-ox, y1, -oz), (ox, y2, -h), paint, name + '_front')
        self.B((-ox, y1, h), (ox, y2, oz), paint, name + '_back')
        self.B((-ox, y1, -h), (-h, y2, h), paint, name + '_left')
        self.B((h, y1, -h), (ox, y2, h), paint, name + '_right')

    def layer(self, cells, y1, y2, paint, name, glow=False):
        """Greedy-merge a set of (x,z) cells into as few cubes as possible."""
        cells = set(cells); used = set(); n = 0
        for z, x in sorted((z, x) for x, z in cells):
            if (x, z) in used: continue
            x2 = x
            while (x2 + 1, z) in cells and (x2 + 1, z) not in used: x2 += 1
            z2 = z
            while all((xx, z2 + 1) in cells and (xx, z2 + 1) not in used for xx in range(x, x2 + 1)): z2 += 1
            for xx in range(x, x2 + 1):
                for zz in range(z, z2 + 1): used.add((xx, zz))
            self.B((x, y1, z), (x2 + 1, y2, z2 + 1), paint, f'{name}_{n}', glow=glow); n += 1

    def solid(self, p):
        x, y, z = p; h, N = self.h, self.N
        if -h < x < h and 0 < y < N and -h < z < h: return True
        for c in self.cubes:
            if c.rot: continue
            if c.f[0] < x < c.t[0] and c.f[1] < y < c.t[1] and c.f[2] < z < c.t[2]: return True
        return False

    def validate(self):
        occ = {}
        for c in self.cubes:
            if c.rot: continue
            for x in range(int(c.f[0]), int(c.t[0])):
                for y in range(int(c.f[1]), int(c.t[1])):
                    for z in range(int(c.f[2]), int(c.t[2])):
                        assert not (-self.h <= x < self.h and 0 <= y < self.N and -self.h <= z < self.h), (self.name, c.name, 'enters head')
                        assert (x, y, z) not in occ, (self.name, c.name, 'overlaps', occ[(x, y, z)])
                        occ[(x, y, z)] = c.name

    # -- shading helpers shared by painters -------------------------------
    def edge(self, face, u, v, w, hgt, P):
        """+1 on convex top/outer edges, -1 on convex bottom edges and in creases."""
        n = NORM[face]; a, b = TAN[face]
        cell = tuple(P[i] - n[i] * .5 for i in range(3))
        conv = 0; conc = 0
        for t in (a, tuple(-k for k in a), b, tuple(-k for k in b)):
            q = tuple(cell[i] + t[i] for i in range(3))
            if not self.solid(q):
                if face == 'up' or t[1] > 0: conv = max(conv, 1)
                elif t[1] < 0 and hgt >= 3: conv = min(conv, -1) if conv <= 0 else conv
            elif self.solid(tuple(q[i] + n[i] for i in range(3))):
                conc = -1
        lvl = conv + conc
        if face == 'down': lvl -= 1
        return lvl


def mat(hat, rmp, base, dither=.07, seed=1, edges=True):
    def p(c, face, u, v, w, h, P, f):
        i = base + (hat.edge(face, u, v, w, h, P) if edges else 0)
        r = hx(P[0] * 2, P[1] * 2, P[2] * 2, seed)
        if r < dither / 2: i -= 1
        elif r > 1 - dither / 2: i += 1
        return R(rmp, i)
    return p


def disk(r, cx=0, cz=0):
    out = []
    for x in range(math.floor(cx - r) - 1, math.ceil(cx + r) + 1):
        for z in range(math.floor(cz - r) - 1, math.ceil(cz + r) + 1):
            if (x + .5 - cx) ** 2 + (z + .5 - cz) ** 2 <= r * r: out.append((x, z))
    return out

def outside_head(cells, h):
    return [(x, z) for x, z in cells if not (-h <= x < h and -h <= z < h)]


# =====================================================================  hats
def crown(N):
    P = lospec('resurrect-64')
    hat = Hat(N, 'crown', 'Resurrect 64', frames=12, frame_time=2)
    s, h = hat.s, hat.h
    GOLD = ramp(P, 20, 21, 17, 18, 28)          # rust -> orange -> gold -> pale
    VEL = ramp(P, 49, 19, 58, 59, 60)
    GEM = {'r': ramp(P, 10, 14, 15, 61, 9), 'b': ramp(P, 44, 46, 47, 48, 9), 'g': ramp(P, 29, 30, 31, 32, 9)}
    PEARL = ramp(P, 7, 8, 9)
    gold_base = mat(hat, GOLD, 3, seed=3)
    F = hat.F

    def glint(Pt, f):
        d = (Pt[0] + Pt[1] * 1.4 - Pt[2] * .3) / s
        ph = -9 + f * 3.2
        return abs(d - ph) < .7 and f < 7

    def gold(c, face, u, v, w, hh, Pt, f):
        col = gold_base(c, face, u, v, w, hh, Pt, f)
        if glint(Pt, f): return P[9] if abs((Pt[0] + Pt[1] * 1.4 - Pt[2] * .3) / s - (-9 + f * 3.2)) < .35 else GOLD[4]
        return col

    def band(c, face, u, v, w, hh, Pt, f):
        x, y, z = Pt
        side = 'r' if face == 'north' else 'g' if face == 'south' else 'b' if face in ('east', 'west') else None
        a = x if face in ('north', 'south') else z
        yb0 = N - (2 * s + (1 if s > 1 else 0))
        if side and face in ('north', 'south', 'east', 'west'):
            mid = yb0 + (N - yb0) / 2
            if s == 1 and abs(a) < 1:
                return R(GEM[side], 2 + (1 if y > mid else 0) + (1 if (f == 3 and y > mid and a < 0) else 0))
            if s > 1:
                for gx in ((-5.5, 5.5) if face in ('north', 'south') else (0,)):
                    if abs(a - gx) < 1 and abs(y - mid) < 1:
                        lv = 2 + (1 if y > mid else 0) + (1 if (a - gx) * (1 if face in ('south', 'west') else -1) < 0 and y > mid else 0)
                        if f in (4, 5) and y > mid: lv = 4
                        return R(GEM['b' if face in ('north', 'south') else side], lv)
        return gold(c, face, u, v, w, hh, Pt, f)

    def gem(key):
        def p(c, face, u, v, w, hh, Pt, f):
            lv = 2 + (1 if v == 0 else 0) + (1 if (u == 0 and v == 0) else 0) - (1 if v == hh - 1 and hh > 1 else 0)
            if f in (8, 9) and v == 0: lv = 4
            return R(GEM[key], lv)
        return p

    bh = 2 * s + (1 if s > 1 else 0)
    hat.ring(N - bh, N, h + 1, h + 1, band, 'band')
    if s > 1:
        hat.B((-1, N - 4, -h - 2), (1, N - 2, -h - 1), gem('r'), 'front_gem')

    # points: (a1, a2, y1, y2) relative to the top of the head, on each side
    if s == 1:
        fb = [(-5, -4, 0, 3), (4, 5, 0, 3), (-1, 1, 0, 3), (-3, -2, 0, 1), (2, 3, 0, 1)]
        lr = [(-1, 1, 0, 3), (-3, -2, 0, 1), (2, 3, 0, 1)]
    else:
        common = [(-2, 2, 0, 4), (-1, 1, 4, 7), (-6, -4, 0, 3), (4, 6, 0, 3), (-4, -2, 0, 1), (2, 4, 0, 1)]
        fb = [(-9, -8, 0, 6), (8, 9, 0, 6), (-8, -6, 0, 1), (6, 8, 0, 1)] + common
        lr = [(-8, -6, 0, 1), (6, 8, 0, 1)] + common
    for side, spikes in (('front', fb), ('back', fb), ('left', lr), ('right', lr)):
        for i, (a1, a2, y1, y2) in enumerate(spikes):
            if side == 'front':  a, b = (a1, N + y1, -h - 1), (a2, N + y2, -h)
            elif side == 'back': a, b = (a1, N + y1, h), (a2, N + y2, h + 1)
            elif side == 'left': a, b = (-h - 1, N + y1, a1), (-h, N + y2, a2)
            else:                a, b = (h, N + y1, a1), (h + 1, N + y2, a2)
            hat.B(a, b, gold, f'point_{side}_{i}')
    if s > 1:
        pearl = mat(hat, PEARL, 1, seed=5)
        for sx in (-1, 1):
            for sz in (-1, 1):
                x0 = -h - 2 if sx < 0 else h; z0 = -h - 2 if sz < 0 else h
                hat.B((x0, N + 6, z0), (x0 + 2, N + 8, z0 + 2), pearl, 'pearl')
    vel = mat(hat, VEL, 2, seed=7)
    hat.B((-h, N, -h), (h, N + s, h), vel, 'velvet')
    hat.B((-h + s, N + s, -h + s), (h - s, N + 2 * s, h - s), vel, 'velvet_dome')
    if s == 1:
        hat.B((-1, N + 2, -1), (1, N + 3, 1), gold, 'nub')
    else:
        hat.B((-4, N + 4, -4), (4, N + 5, 4), vel, 'velvet_top')
        hat.B((-2, N + 5, -2), (2, N + 9, 2), gold, 'orb')
        hat.B((-1, N + 9, -1), (1, N + 13, 1), gold, 'cross')
        hat.B((-3, N + 10, -1), (-1, N + 12, 1), gold, 'cross_l')
        hat.B((1, N + 10, -1), (3, N + 12, 1), gold, 'cross_r')
    return hat


def tophat(N):
    P = lospec('endesga-32')
    hat = Hat(N, 'top_hat', 'Endesga 32')
    s, h = hat.s, hat.h
    BLK = ramp(P, 25, 24, 23, 22, 21)
    RED = ramp(P, 6, 7, 8, 29)
    GOLD = ramp(P, 4, 9, 10, 11)
    blk_base = mat(hat, BLK, 1, dither=.025, seed=2)
    def black(c, face, u, v, w, hh, Pt, f):
        col = blk_base(c, face, u, v, w, hh, Pt, f)
        # vertical satin sheen on the crown
        if face in ('north', 'south', 'east', 'west') and Pt[1] > N + 1:
            a = Pt[0] if face in ('north', 'south') else Pt[2]
            if -h + 1.5 * s < a < -h + 2.5 * s: return R(BLK, BLK.index(col) + 1)
        return col
    red = mat(hat, RED, 1, seed=4)
    def band(c, face, u, v, w, hh, Pt, f):
        if s == 1 and face == 'north' and abs(Pt[0]) < 1: return GOLD[2 if v == 0 else 1]
        return red(c, face, u, v, w, hh, Pt, f)
    def buckle(c, face, u, v, w, hh, Pt, f):
        if face == 'north' and 0 < u < w - 1 and 0 < v < hh - 1: return RED[0]
        return R(GOLD, 2 + (1 if v == 0 else 0) - (1 if v == hh - 1 else 0))

    cells = []
    R0, rad = h + 2 * s, 2 * s
    for x in range(-R0, R0):
        for z in range(-R0, R0):
            px, pz = abs(x + .5) - (R0 - rad), abs(z + .5) - (R0 - rad)
            if math.hypot(max(px, 0), max(pz, 0)) <= rad: cells.append((x, z))
    hat.layer(cells, N, N + 1, black, 'brim')
    if s > 1:
        hat.B((-R0, N + 1, -h + 2), (-R0 + 1, N + 2, h - 2), black, 'brim_curl_l')
        hat.B((R0 - 1, N + 1, -h + 2), (R0, N + 2, h - 2), black, 'brim_curl_r')
    w = h - s
    bh = 1 if s == 1 else 3
    hat.B((-w, N + 1, -w), (w, N + 1 + bh, w), band, 'band')
    top = N + 1 + 6 * s - (1 if s > 1 else 0)
    hat.B((-w, N + 1 + bh, -w), (w, top, w), black, 'crown')
    if s > 1:
        hat.B((-w - 1, top, -w - 1), (w + 1, top + 2, w + 1), black, 'crown_lip')
        hat.B((-2, N + 1, -w - 1), (2, N + 4, -w), buckle, 'buckle')
    return hat


def wizard(N):
    P = lospec('apollo')
    hat = Hat(N, 'wizard_hat', 'Apollo', frames=8, frame_time=3)
    s, h = hat.s, hat.h
    PUR = ramp(P, 24, 31, 32, 33, 34)
    GOLD = ramp(P, 20, 21, 22, 23)
    STAR = (P[23], P[45])
    base = mat(hat, PUR, 2, seed=9)
    gold = mat(hat, GOLD, 2, seed=11)

    def starry(c, face, u, v, w, hh, Pt, f):
        col = base(c, face, u, v, w, hh, Pt, f)
        if face in ('up', 'down') or Pt[1] < N + s: return col
        sp = 3 if s == 1 else 5
        for du, dv in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)):
            cu, cv = u + du, v + dv
            if cu % sp == 1 and cv % sp == (1 + (cu // sp)) % sp and hx(sum(map(ord, c.name)), FACES.index(face), cu, cv) > .45:
                ph = int(hx(cu, cv, FACES.index(face), 4) * hat.F)
                bright = (f + ph) % hat.F < 3
                if (du, dv) == (0, 0): return STAR[1] if bright else STAR[0]
                if s > 1 and bright: return STAR[0]
        return col

    def shell(c, face, u, v, w, hh, Pt, f):
        if s == 1 or abs(Pt[1] - (N - 2 * s + 1 + 1.5)) < 1: return gold(c, face, u, v, w, hh, Pt, f)
        return base(c, face, u, v, w, hh, Pt, f)

    def tip(c, face, u, v, w, hh, Pt, f):
        if v < s: return STAR[1] if f % 4 < 2 else STAR[0]
        return starry(c, face, u, v, w, hh, Pt, f)

    yb = N - 2 * s
    hat.layer(outside_head(disk(h + 3 * s), h), yb, yb + 1, mat(hat, PUR, 1, seed=13), 'brim')
    hat.ring(yb + 1, N, h + 1, h + 1, shell, 'band')
    hat.B((-h - 1, N, -h - 1), (h + 1, N + s, h + 1), base, 'cap')
    tiers = [(3, 2, 0), (2, 2, 1), (1, 2, 2)] if s == 1 else \
            [(7, 3, 0), (6, 3, 0), (5, 3, 1), (4, 3, 2), (3, 3, 3), (2, 3, 5)]
    y = N + s
    for i, (hw, ht, zo) in enumerate(tiers):
        hat.B((-hw, y, -hw + zo), (hw, y + ht, hw + zo), starry, f'tier_{i}'); y += ht
    hw, zo = tiers[-1][0], tiers[-1][2]
    tl = 3 if s == 1 else 5
    zc = zo  # tip sits centred on the last tier, leaning back
    hat.B((-1, y, zc - 1), (1, y + tl, zc + 1), tip, 'tip', rot=('x', 22.5, (0, y, zc)), glow=False)
    return hat


def viking(N):
    P = lospec('aap-64')
    hat = Hat(N, 'viking_helmet', 'AAP-64')
    s, h = hat.s, hat.h
    STEEL = ramp(P, 42, 41, 40, 39, 38, 37)
    BRONZE = ramp(P, 44, 33, 34, 35, 36)
    HORN = ramp(P, 62, 61, 60, 59, 58)
    steel_b = mat(hat, STEEL, 3, seed=21)
    bronze = mat(hat, BRONZE, 2, seed=22)
    def rim(c, face, u, v, w, hh, Pt, f):
        col = bronze(c, face, u, v, w, hh, Pt, f)
        if face in ('north', 'south', 'east', 'west'):
            a = Pt[0] if face in ('north', 'south') else Pt[2]
            if s > 1 and abs(Pt[1] - (y0 + 1)) < .6 and int(math.floor(a)) % 3 == 0: return BRONZE[4]
            if s == 1 and int(math.floor(a)) % 3 == 0 and face in ('north', 'south'): return BRONZE[3]
        return col
    def dome(c, face, u, v, w, hh, Pt, f):
        if abs(Pt[0]) < s * .99 or (face == 'up' and abs(Pt[2]) < s * .99):
            return bronze(c, face, u, v, w, hh, Pt, f)
        return steel_b(c, face, u, v, w, hh, Pt, f)
    def horn(c, face, u, v, w, hh, Pt, f):
        reach = (abs(Pt[0]) - h) / (4 * s) + (Pt[1] - N) / (5 * s)
        i = 4 - reach * 2.2 + (hat.edge(face, u, v, w, hh, Pt) if not c.rot else 0)
        if s > 1 and int(Pt[1]) % 3 == 0 and reach < 1.2: i -= 1
        if hx(*Pt, 23) > .9: i -= 1
        return R(HORN, i)

    y0 = N - 3 * s
    t = 1 if s == 1 else 2
    hat.ring(y0, y0 + s, h + t, h + t, rim, 'rim')
    hat.ring(y0 + s, N, h + 1, h + 1, steel_b, 'shell')
    tiers = [(5, 1), (4, 1), (3, 1)] if s == 1 else [(9, 2), (8, 2), (7, 1), (5, 1)]
    y = N
    for i, (hw, ht) in enumerate(tiers):
        hat.B((-hw, y, -hw), (hw, y + ht, hw), dome, f'dome_{i}'); y += ht
    hat.B((-1, y, -1), (1, y + 1, 1), bronze, 'knob')
    hat.B((-1, y0 - 2 * s, -h - 1), (1, y0, -h), steel_b, 'nasal')
    if s == 1:
        segs = [((-7, 6, -1), (-5, 8, 1)), ((-8, 8, -1), (-6, 10, 1))]
        tip = ((-8, 10, -1), (-7, 12, 0)); torg = (-7.5, 10, -.5)
    else:
        segs = [((-13, 12, -2), (-9, 16, 2)), ((-16, 14, -2), (-13, 18, 2)), ((-16, 18, -1), (-13, 22, 2))]
        tip = ((-15, 22, 0), (-13, 25, 2)); torg = (-14, 22, 1)
    for mirror in (1, -1):
        nm = 'horn_l' if mirror == 1 else 'horn_r'
        for i, (a, b) in enumerate(segs):
            hat.B((a[0] * mirror, a[1], a[2]), (b[0] * mirror, b[1], b[2]), horn, f'{nm}_{i}')
        a, b = tip
        hat.B((a[0] * mirror, a[1], a[2]), (b[0] * mirror, b[1], b[2]), horn, f'{nm}_tip',
              rot=('z', -22.5 * mirror, (torg[0] * mirror, torg[1], torg[2])))
    return hat


def cowboy(N):
    P = lospec('apollo')
    hat = Hat(N, 'cowboy_hat', 'Apollo')
    s, h = hat.s, hat.h
    LEATH = ramp(P, 18, 12, 13, 14, 15, 16)
    BAND = ramp(P, 24, 18, 12, 19)
    SILV = ramp(P, 40, 41, 42, 44, 45)
    leather_b = mat(hat, LEATH, 3, seed=31)
    def leather(c, face, u, v, w, hh, Pt, f):
        col = leather_b(c, face, u, v, w, hh, Pt, f)
        if s > 1 and face == 'up' and Pt[1] < N:
            e = (Pt[0] / (h + 3 * s + .5)) ** 2 + (Pt[2] / (h + 2.5 * s + .5)) ** 2
            if .72 < e < .86 and int(math.floor(Pt[0] + Pt[2])) % 2 == 0: return LEATH[5]
        return col
    band_b = mat(hat, BAND, 1, seed=32)
    def band(c, face, u, v, w, hh, Pt, f):
        if s == 1 and face == 'north' and abs(Pt[0]) < 1: return SILV[3]
        return band_b(c, face, u, v, w, hh, Pt, f)
    def concho(c, face, u, v, w, hh, Pt, f):
        return R(SILV, 3 + (1 if (u == 0 and v == 0) else 0) - (1 if (u == w - 1 or v == hh - 1) else 0))

    yb = N - 2 * s
    ox, oz = h + 3 * s + .5, h + 2.5 * s + .5
    oval = [(x, z) for x in range(-int(ox) - 1, int(ox) + 1) for z in range(-int(oz) - 1, int(oz) + 1)
            if ((x + .5) / ox) ** 2 + ((z + .5) / oz) ** 2 <= 1]
    hat.layer(outside_head(oval, h), yb, yb + 1, leather, 'brim')
    curl = [(x, z) for x, z in oval if abs(x + .5) > h + 2 * s - .5 * s]
    hat.layer(curl, yb + 1, yb + 2, leather, 'brim_curl')
    if s > 1:
        curl2 = [(x, z) for x, z in oval if abs(x + .5) > h + 2.6 * s]
        hat.layer(curl2, yb + 2, yb + 3, leather, 'brim_curl2')
    hat.ring(yb + 1, N, h + 1, h + 1, band, 'band')
    hat.B((-h - 1, N, -h - 1), (h + 1, N + 2 * s, h + 1), leather, 'crown')
    zt = -h + s
    hat.B((-h, N + 2 * s, zt), (-s // 2 - (1 if s == 1 else 0), N + 3 * s, h), leather, 'crown_top_l')
    hat.B((s // 2 + (1 if s == 1 else 0), N + 3 * s, zt), (h, N + 2 * s, h), leather, 'crown_top_r')
    if s > 1:
        hat.B((-1, yb + 1, -h - 2), (1, yb + 3, -h - 1), concho, 'concho')
    return hat


def headphones(N):
    P = lospec('sweetie-16')
    hat = Hat(N, 'headphones', 'Sweetie 16', frames=8, frame_time=2)
    s, h = hat.s, hat.h
    DARK = ramp(P, 0, 15, 14, 13)
    PAD = ramp(P, 0, 15, 14)
    SHELL = ramp(P, 8, 9, 10, 11)
    EQ = ramp(P, 6, 5, 4, 3, 2)
    band = mat(hat, DARK, 1, seed=41)
    pad = mat(hat, PAD, 1, dither=.3, seed=42)
    shell = mat(hat, SHELL, 1, seed=43)

    def eq(c, face, u, v, w, hh, Pt, f):
        if face not in ('east', 'west'): return shell(c, face, u, v, w, hh, Pt, f)
        if u in (0, w - 1) or v in (0, hh - 1): return SHELL[2] if v == 0 else SHELL[1]
        cols, rows = w - 2, hh - 2
        k = u - 1
        lvl = 1 + int(hx(k, f, 5) * rows * .6 + (rows * .4) * (.5 + .5 * math.sin(f / hat.F * 2 * math.pi + k * 1.3)))
        r = rows - (v - 1)          # 1 = bottom row
        if r <= lvl:
            return EQ[min(len(EQ) - 1, (r - 1) * len(EQ) // rows)]
        return P[0]

    def build(m):
        X = lambda x: x * m
        def Bm(a, b, p, nm, glow=False):
            hat.B((X(a[0]), a[1], a[2]), (X(b[0]), b[1], b[2]), p, nm, glow=glow)
        side = 'l' if m == 1 else 'r'
        if s == 1:
            Bm((-5, 8, -1), (-3, 9, 1), band, f'shoulder_{side}')
            Bm((-5, 5, -1), (-4, 8, 1), band, f'slider_{side}')
            Bm((-5, 1, -2), (-4, 5, 2), pad, f'pad_{side}')
            Bm((-7, 1, -2), (-5, 5, 2), eq, f'cup_{side}', glow=True)
        else:
            Bm((-10, 16, -2), (-6, 18, 2), band, f'shoulder_{side}')
            Bm((-10, 10, -2), (-8, 16, 2), band, f'slider_{side}')
            Bm((-10, 2, -3), (-8, 10, 3), pad, f'pad_{side}')
            Bm((-10, 3, -4), (-8, 9, -3), pad, f'pad_{side}_a')
            Bm((-10, 3, 3), (-8, 9, 4), pad, f'pad_{side}_b')
            Bm((-12, 2, -3), (-10, 10, 3), shell, f'cup_{side}')
            Bm((-12, 3, -4), (-10, 9, -3), shell, f'cup_{side}_a')
            Bm((-12, 3, 3), (-10, 9, 4), shell, f'cup_{side}_b')
            Bm((-14, 2, -4), (-12, 10, 4), eq, f'panel_{side}', glow=True)
    if s == 1:
        hat.B((-3, 9, -1), (3, 10, 1), band, 'headband')
    else:
        hat.B((-6, 18, -2), (6, 20, 2), band, 'headband')
        hat.B((-4, 20, -1), (4, 21, 1), mat(hat, PAD, 2, seed=44), 'headband_top')
    build(1); build(-1)
    return hat


def partyhat(N):
    P = lospec('pear36')
    hat = Hat(N, 'party_hat', 'Pear36')
    s, h = hat.s, hat.h
    PINK = ramp(P, 31, 32, 33, 34, 35)
    YEL = ramp(P, 2, 3, 4, 15)
    TEAL = ramp(P, 8, 7, 14, 15)
    WHITE = ramp(P, 16, 15)
    def stripes(c, face, u, v, w, hh, Pt, f):
        e = hat.edge(face, u, v, w, hh, Pt)
        k = math.floor((Pt[1] - Pt[0] * .7 + Pt[2] * .35) / (1.5 * s))
        rmp, b = (PINK, 3) if k % 2 else (YEL, 2)
        if s > 1 and face != 'up' and hx(math.floor(Pt[0] / 2), math.floor(Pt[1] / 2), math.floor(Pt[2] / 2), 6) > .97 and int(Pt[0] + Pt[1] + Pt[2]) % 2 == 0: return WHITE[1]
        return R(rmp, b + e)
    def frill(c, face, u, v, w, hh, Pt, f):
        ang = math.atan2(Pt[2], Pt[0])
        k = int((ang + math.pi) / (2 * math.pi) * 8 * s)
        return R(TEAL, 1 + hat.edge(face, u, v, w, hh, Pt)) if k % 2 else R(WHITE, 1 + min(0, hat.edge(face, u, v, w, hh, Pt)))
    def pom(c, face, u, v, w, hh, Pt, f):
        r = hx(*Pt, 8)
        return WHITE[0] if (r < .3 or v == hh - 1) else WHITE[1]
    hat.layer(disk(3.4 * s), N, N + 1, frill, 'frill')
    if s == 1:
        hat.B((-2, 9, -2), (2, 12, 2), stripes, 'cone_0')
        hat.B((-1, 12, -1), (1, 15, 1), stripes, 'cone_1')
        hat.B((-1, 15, -1), (1, 17, 1), pom, 'pompom', rot=('y', 45, (0, 15, 0)))
    else:
        tiers = [((-5, -5), (5, 5)), ((-4, -4), (4, 4)), ((-2, -3), (4, 3)), ((-1, -2), (3, 2)), ((0, -1), (2, 1))]
        y = N + 1
        for i, (a, b) in enumerate(tiers):
            hat.B((a[0], y, a[1]), (b[0], y + 3, b[1]), stripes, f'cone_{i}'); y += 3
        hat.B((-1, y, -2), (3, y + 4, 2), pom, 'pompom', rot=('y', 45, (1, y, 0)))
    return hat


def halo(N):
    P = lospec('slso8')
    hat = Hat(N, 'halo', 'SLSO8', frames=10, frame_time=2)
    s, h = hat.s, hat.h
    G = ramp(P, 3, 4, 5, 6, 7)
    def glow(c, face, u, v, w, hh, Pt, f):
        e = hat.edge(face, u, v, w, hh, Pt)
        ang = (math.atan2(Pt[2], Pt[0]) + math.pi) / (2 * math.pi)
        ph = f / hat.F
        d = min(abs(ang - ph), 1 - abs(ang - ph))
        i = 2 + max(-1, min(1, e)) + (2 if d < .06 else 1 if d < .14 else 0)
        return R(G, i)
    ri, ro = (2.6, 3.9) if s == 1 else (5.4, 7.8)
    cells = [(x, z) for x, z in disk(ro) if (x + .5) ** 2 + (z + .5) ** 2 >= ri * ri]
    hat.layer(cells, N + 2 * s, N + 3 * s, glow, 'ring', glow=True)
    return hat


HATS = [crown, tophat, wizard, viking, cowboy, headphones, partyhat, halo]


# =====================================================================  head (viewer only)
def head_paint(N):
    s, h = N // 8, N // 2
    front = FRONT8 if N == 8 else FRONT16
    HAIR, HAIR_L, SKIN, SKIN_D = SKINPAL['H'], SKINPAL['h'], SKINPAL['S'], SKINPAL['n']
    def p(c, face, u, v, w, hh, Pt, f):
        x, y, z = Pt
        r = N - 1 - math.floor(y)
        if face == 'north': col = SKINPAL[front[v][u]]
        elif face == 'up': col = HAIR_L if hx(u, v, 7) > .8 else HAIR
        elif face == 'down': col = SKIN_D
        elif face == 'south': col = HAIR if r < N - 2 * s else SKIN
        else:
            back = z + h                       # distance from the face
            hair_rows = 3 * s if back > 2 * s else 2 * s
            col = HAIR if (r < hair_rows or (back > N - 2 * s and r < N - 2 * s)) else SKIN
        k = 1 + (hx(u, v, FACES.index(face), N) - .5) * .09
        return tuple(max(0, min(255, round(cc * k))) for cc in col)
    return p


# =====================================================================  texture atlas
def pack(rects, W):
    order = sorted(range(len(rects)), key=lambda i: (-rects[i][1], -rects[i][0]))
    pos = [None] * len(rects); x = y = rowh = 0
    for i in order:
        w, h = rects[i]
        if w > W: raise ValueError
        if x + w > W: x, y, rowh = 0, y + rowh, 0
        pos[i] = (x, y); x += w; rowh = max(rowh, h)
    H = 1
    while H < y + rowh: H *= 2
    return pos, H


def bake(hat, cubes, W):
    faces = [(c, fc) for c in cubes for fc in FACES]
    rects = [tuple(int(d) for d in c.dims(fc)) for c, fc in faces]
    while True:
        try:
            pos, H = pack(rects, W)
            if H <= W * 2: break
        except ValueError:
            pass
        W *= 2
    frames = []
    for f in range(hat.F):
        img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        px = img.load()
        for (c, fc), (w, hh), (ax, ay) in zip(faces, rects, pos):
            for u in range(w):
                for v in range(hh):
                    col = c.paint(c, fc, u, v, w, hh, c.texel(fc, u, v), f)
                    px[ax + u, ay + v] = tuple(col) + (255,)
        frames.append(img)
    strip = Image.new('RGBA', (W, H * hat.F))
    for i, im in enumerate(frames): strip.paste(im, (0, i * H))
    uv = {(id(c), fc): (ax, ay, ax + w, ay + hh) for (c, fc), (w, hh), (ax, ay) in zip(faces, rects, pos)}
    return strip, W, H, uv


def png_b64(img):
    b = io.BytesIO(); img.save(b, 'PNG', optimize=True)
    return base64.b64encode(b.getvalue()).decode()


def shade_of(n):
    nx, ny, nz = n
    return nx * nx * .62 + nz * nz * .82 + ny * ny * (1.0 if ny > 0 else .5)


def viewer_model(hat, g):
    N = hat.N
    head = Cube((-hat.h, 0, -hat.h), (hat.h, N, hat.h), head_paint(N), 'head')
    strip, W, H, uv = bake(hat, hat.cubes + [head], 64 if N == 8 else 128)
    q = []
    lo, hi = [9] * 3, [-9] * 3
    for c in hat.cubes + [head]:
        for fc in FACES:
            pts = [rotate(p, c.rot) for p in c.corners(fc)]
            wp = [(p[0] / N, (p[1] - N / 2) / N, p[2] / N) for p in pts]
            for p in wp:
                for i in range(3): lo[i] = min(lo[i], p[i]); hi[i] = max(hi[i], p[i])
            e1 = [pts[1][i] - pts[0][i] for i in range(3)]; e2 = [pts[3][i] - pts[0][i] for i in range(3)]
            n = [e2[1] * e1[2] - e2[2] * e1[1], e2[2] * e1[0] - e2[0] * e1[2], e2[0] * e1[1] - e2[1] * e1[0]]
            L = math.sqrt(sum(k * k for k in n)); n = [k / L for k in n]
            q.append([round(k, 5) for p in wp for k in p] + list(uv[(id(c), fc)]) +
                     [1.0 if c.glow else round(shade_of(n), 3)])
    return {'n': N, 'g': g, 'tw': W, 'th': H, 'F': hat.F, 'ft': hat.ft,
            'img': 'data:image/png;base64,' + png_b64(strip), 'q': q, 'lo': lo, 'hi': hi}


# =====================================================================  Blockbench export
def bbmodel(hat, path):
    N, u = hat.N, 8 / hat.N
    strip, W, H, uv = bake(hat, hat.cubes, 32 if N == 8 else 64)
    mc = lambda p: [round(p[0] * u, 4), round(24 + p[1] * u, 4), round(p[2] * u, 4)]
    els, ids = [], []
    for c in hat.cubes:
        e = {'name': c.name, 'box_uv': False, 'rescale': False, 'locked': False, 'render_order': 'default',
             'allow_mirror_modeling': True, 'from': mc(c.f), 'to': mc(c.t), 'autouv': 0, 'color': 0,
             'origin': mc(c.rot[2]) if c.rot else [0, 24, 0],
             'faces': {fc: {'uv': list(uv[(id(c), fc)]), 'texture': 0} for fc in FACES},
             'type': 'cube', 'uuid': str(uuid.uuid4())}
        if c.rot:
            e['rotation'] = [c.rot[1] if c.rot[0] == 'x' else 0, c.rot[1] if c.rot[0] == 'y' else 0, c.rot[1] if c.rot[0] == 'z' else 0]
        els.append(e); ids.append(e['uuid'])
    name = f'{hat.name}_{N}x{N}'
    tex = {'path': '', 'name': name + '.png', 'folder': '', 'namespace': '', 'id': '0',
           'width': W, 'height': H * hat.F, 'uv_width': W, 'uv_height': H,
           'particle': False, 'use_as_default': True, 'layers_enabled': False, 'render_mode': 'default',
           'render_sides': 'auto', 'frame_time': hat.ft, 'frame_order_type': 'loop', 'frame_order': '',
           'frame_interpolate': False, 'visible': True, 'internal': True, 'saved': False,
           'uuid': str(uuid.uuid4()), 'source': 'data:image/png;base64,' + png_b64(strip)}
    doc = {'meta': {'format_version': '4.10', 'model_format': 'bedrock', 'box_uv': False},
           'name': name, 'model_identifier': name, 'visible_box': [2, 2, 1],
           'variable_placeholders': '', 'variable_placeholder_buttons': [], 'timeline_setups': [],
           'unhandled_root_fields': {}, 'resolution': {'width': W, 'height': H},
           'elements': els,
           'outliner': [{'name': 'head', 'origin': [0, 24, 0], 'color': 0, 'uuid': str(uuid.uuid4()),
                         'export': True, 'mirror_uv': False, 'isOpen': True, 'locked': False,
                         'visibility': True, 'autouv': 0,
                         'children': [{'name': hat.name, 'origin': [0, 24, 0], 'color': 0, 'uuid': str(uuid.uuid4()),
                                       'export': True, 'mirror_uv': False, 'isOpen': True, 'locked': False,
                                       'visibility': True, 'autouv': 0, 'children': ids}]}],
           'textures': [tex]}
    json.dump(doc, open(path + '.bbmodel', 'w'), indent=1)
    strip.save(path + '.png')
    return W, H
