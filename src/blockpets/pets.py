"""Blocky Pets: animated pets made the way the Blockwear hats are made (see src/blockwear/README.md and the blocky-hats
skill), for a blocky 8x8-head avatar.

Geometry is in pixels (16 px = 1 block = 1 m in the downloads): the pet stands on y = 0, faces -z, and is built from
cubes and planes on the pixel grid, one texel per pixel. Every colour comes from one Lospec palette (AAP-64), each
colour group its own ramp (a recolour slot in the previewer), painted flat with a one-texel lighter top edge and only the
details that say what the animal is (eyes, a nose, a patch, a stripe). Planes are cut with a solid one-texel outline.

A pet is a few parts (body, head, legs, tail, ears, wings), each with a pivot and a parent, and two looping clips:
walk and idle. A channel is (kind, amplitude, phase, cycles): kind rx / ry / rz in degrees, ty in pixels, hop (ty that
only goes up). value = amp * sin(2 pi (cycles * t / T + phase)).

Checked on every build (the build stops otherwise): whole pixels, and no two faces sharing a plane and overlapping,
rotated pieces included (the rest pose). Joints that touch are flush with the inner face left off (a leg's top), or
overlap by a pixel into a part of another size (a head into its body), so nothing z-fights.
"""
import json, math, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'src', 'blockwear'))
import gen5                                                     # noqa: F401 (makes gen4.ramp the slot ramp)
from gen5 import REG, bake2, normal, shade_of, ramp, hexs
from gen3 import El, SIDES, rotate, png_b64
from gen2 import lospec, R, FACES, NORM
from gen4 import lvl
from gen7 import inside_quad
from gen8 import outline_paint

OUT = os.path.join(ROOT, 'blocky-pets')
P = lospec('aap-64')
CLIPS = {'walk': 1.0, 'idle': 2.0}          # seconds per loop


# ------------------------------------------------------------------ the model
class Part:
    def __init__(self, name, piv, parent, anim):
        self.name, self.piv, self.parent, self.anim = name, tuple(float(v) for v in piv), parent, anim or {}


class Pet:
    def __init__(self, pid, name):
        self.name, self.id, self.title = pid, pid, name      # bake2 reads .name and .F
        self.F, self.ft = 1, 2
        self.parts, self.els = [], []

    def part(self, name, piv, parent=None, **anim):
        p = Part(name, piv, parent, anim); self.parts.append(p); return p

    def box(self, part, a, b, paint, name, **k):
        e = El(a, b, paint, name, **k); e.part = part; self.els.append(e); return e

    def plane(self, part, a, b, face, paint, name, **k):
        return self.box(part, a, b, paint, name, faces=[face], **k)

    # hidden faces: a cube face covered all over by cubes of the same part (they never move apart)
    def cull(self):
        for e in self.els:
            if e.plane or e.rot: continue
            mates = [o for o in self.els if o is not e and o.part is e.part and not o.plane and not o.rot]
            keep = []
            for fc in e.faces:
                w, h = e.dims(fc); n = NORM[fc]
                pts = [e.point(fc, (i + .5) / 2, (j + .5) / 2) for i in range(int(w * 2)) for j in range(int(h * 2))]
                if pts and all(any(all(o.f[k] < p[k] + n[k] * .01 < o.t[k] for k in range(3)) for o in mates) for p in pts):
                    continue
                keep.append(fc)
            e.faces = keep

    def check(self):
        for e in self.els:
            ax = [i for i in range(3) if e.t[i] != e.f[i]]
            for i in range(3):
                if e.rot: continue
                if i in ax or not e.plane: assert e.f[i].is_integer() and e.t[i].is_integer(), (self.id, e.name, 'off grid')
                else: assert (e.f[i] * 2).is_integer(), (self.id, e.name, 'plane off the half-pixel grid')
            if e.rot: assert abs(e.rot[1] / 22.5 - round(e.rot[1] / 22.5)) < 1e-9, (self.id, e.name, 'rotation not 22.5')
        info = []
        for e in self.els:
            for fc in e.faces:
                q = [rotate(p, e.rot) for p in e.corners(fc)]
                n = normal(q); info.append((e.name, q, n, sum(n[k] * q[0][k] for k in range(3))))
        bad = []
        for i in range(len(info)):
            for j in range(i + 1, len(info)):
                a, b = info[i], info[j]
                if a[0] == b[0] or (a[0], b[0]) in bad: continue
                d = sum(a[2][k] * b[2][k] for k in range(3))
                if abs(abs(d) - 1) > 1e-6 or abs(a[3] - math.copysign(1, d) * b[3]) > 1e-4: continue
                qa, qb = a[1], b[1]
                for s in range(1, 12):
                    for t in range(1, 12):
                        p = [qa[0][k] + (qa[1][k] - qa[0][k]) * s / 12 + (qa[3][k] - qa[0][k]) * t / 12 for k in range(3)]
                        if (inside_quad(p, qb, b[2]) or inside_quad(p, qb[::-1], b[2])) and (a[0], b[0]) not in bad:
                            bad.append((a[0], b[0]))
        if bad: raise AssertionError(f'{self.id}: z-fight between ' + ', '.join(f'{x} and {y}' for x, y in bad))


# ------------------------------------------------------------------ painting
AXES = {'north': (0, 1), 'south': (0, 1), 'east': (2, 1), 'west': (2, 1), 'up': (0, 2), 'down': (0, 2)}

def mk(faces, a0, a1, b0, b1, col):
    """A rectangle of one colour on some faces, in the face's own pixel axes (north/south x,y; east/west z,y; up/down x,z)."""
    fs = set(faces.split())
    def m(face, Pt):
        if face in fs:
            i, j = AXES[face]
            if a0 <= Pt[i] < a1 and b0 <= Pt[j] < b1: return col
    return m

def fill(rmp, base, *marks):
    """Flat colour with a one-texel lighter top edge and a darker underside, plus the marks on top."""
    def p(e, face, u, v, w, h, Pt, f, r):
        for m in marks:
            c = m(face, Pt)
            if c is not None: return c
        return R(rmp, base + lvl(face, v, r))
    return p

def eyes(y0, xs, dark, light, h=2, face='north', w=1, shine=True):
    """Eyes; xs are the eyes' left edges (smallest x). Small eyes (one pixel wide) are a single black pixel at the eye's top
    row. Wider eyes are w x h with a one-texel shine in the same corner of both: the top right as you look at the pet
    (the front faces -z, so the viewer's right is the eye's smaller x)."""
    out = []
    for x0 in xs:
        if w == 1:
            out.append(mk(face, x0, x0 + 1, y0 + h - 1, y0 + h, dark)); continue
        if shine and h >= 2: out.append(mk(face, x0, x0 + 1, y0 + h - 1, y0 + h, light))
        out.append(mk(face, x0, x0 + w, y0, y0 + h, dark))
    return out

def cut(inside, rmp, base, line, coords=('x', 'y'), marks=()):
    """A plane cut to a shape with a solid one-texel outline."""
    def f(e, face, u, v, w, h, Pt, fr, r):
        for m in marks:
            c = m(face, Pt)
            if c is not None: return c
        return R(rmp, base)
    return outline_paint(inside, f, line, coords)


# ------------------------------------------------------------------ ramps (AAP-64, dark to light)
def RP(*i): return ramp(P, *i)
INK, SHINE = 0, 22           # eye colours: the palette's black and white

def legs4(pet, body, xs, zs, w, h, d, paint, swing=32, name='leg'):
    """Four legs, flush under the body (their tops left off), swinging in diagonal pairs."""
    spots = [('front_r', xs[1], zs[0], 0), ('front_l', xs[0], zs[0], .5), ('back_r', xs[1], zs[1], .5), ('back_l', xs[0], zs[1], 0)]
    for nm, x0, z0, ph in spots:
        p = pet.part(f'{name}_{nm}', (x0 + w / 2, h, z0 + d / 2), body, walk=[('rx', swing, ph)])
        pet.box(p, (x0, 0, z0), (x0 + w, h, z0 + d), paint, f'{name}_{nm}', off=['up'])

def legs2(pet, body, xs, z0, w, h, d, paint, swing=30):
    for nm, x0, ph in (('r', xs[1], 0), ('l', xs[0], .5)):
        p = pet.part(f'leg_{nm}', (x0 + w / 2, h, z0 + d / 2), body, walk=[('rx', swing, ph)])
        pet.box(p, (x0, 0, z0), (x0 + w, h, z0 + d), paint, f'leg_{nm}', off=['up'])

WALK_BODY = [('ty', .5, 0, 2)]
IDLE_BODY = [('ty', .25, 0, 1)]
HEAD_WALK = [('rx', 3, .25, 2)]
HEAD_IDLE = [('ry', 9, 0, 1), ('rx', 3, .25, 2)]
TAIL_WALK = [('ry', 16, 0, 2)]
TAIL_IDLE = [('ry', 22, 0, 2)]


# ===================================================================== dogs
def pug():
    pet = Pet('pug', 'Pug')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    FAWN, MASK = RP(33, 34, 35, 36), RP(1, 30, 29, 41)
    body = pet.part('body', (0, 7, 0), walk=WALK_BODY, idle=IDLE_BODY)
    pet.box(body, (-3, 4, -4), (3, 10, 5), fill(FAWN, 2), 'body')
    legs4(pet, body, (-3, 1), (-3, 2), 2, 4, 2, fill(FAWN, 2, mk('north south east west', -9, 9, 0, 1, MASK[1])))
    head = pet.part('head', (0, 10, -3), body, walk=HEAD_WALK, idle=HEAD_IDLE)
    pet.box(head, (-4, 7, -9), (4, 14, -3), fill(FAWN, 2, *eyes(10, (-3, 2), K[0], K[1], w=1),
                                              mk('north', -1, 1, 12, 13, FAWN[1])), 'head')
    pet.box(head, (-2, 6, -10), (2, 10, -8), fill(MASK, 1, mk('north', -1, 1, 8, 10, MASK[0])), 'muzzle')
    for s, x0 in (('r', 4), ('l', -5)):
        pet.box(head, (x0, 11, -7), (x0 + 1, 14, -5), fill(MASK, 1), f'ear_{s}')
    tail = pet.part('tail', (0, 9, 5), body, walk=TAIL_WALK, idle=TAIL_IDLE)
    pet.box(tail, (-1, 9, 4), (1, 12, 6), fill(FAWN, 2, mk('up north south east west', -1, 1, 11, 12, FAWN[1])), 'tail')
    return pet


def dachshund():
    pet = Pet('dachshund', 'Dachshund')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    BLK, TAN = RP(1, 30, 29, 41), RP(33, 34, 35, 36)
    body = pet.part('body', (0, 6, 0), walk=WALK_BODY, idle=IDLE_BODY)
    pet.box(body, (-3, 3, -7), (3, 8, 7), fill(BLK, 1, mk('down', -3, 3, -7, 7, TAN[1]), mk('north', -3, 3, 3, 6, TAN[1])), 'body')
    legs4(pet, body, (-3, 1), (-6, 4), 2, 3, 2, fill(TAN, 2), swing=36)
    head = pet.part('head', (0, 8, -6), body, walk=HEAD_WALK, idle=HEAD_IDLE)
    pet.box(head, (-3, 6, -12), (3, 12, -6), fill(BLK, 1, *eyes(9, (-2, 1), K[0], K[1], w=1),
            mk('north', -3, -2, 10, 11, TAN[2]), mk('north', 2, 3, 10, 11, TAN[2])), 'head')
    pet.box(head, (-2, 7, -15), (2, 10, -11), fill(TAN, 2, mk('north', -1, 1, 8, 10, K[0]), mk('up', -1, 1, -15, -14, K[0])), 'snout')
    for s, x0 in (('r', 3), ('l', -4)):
        pet.box(head, (x0, 6, -10), (x0 + 1, 12, -7), fill(BLK, 1), f'ear_{s}')
    tail = pet.part('tail', (0, 7, 7), body, walk=TAIL_WALK, idle=TAIL_IDLE)
    pet.box(tail, (-.5 - .5, 7, 6), (1, 8, 12), fill(BLK, 1), 'tail', rot=('x', 22.5, (0, 7, 6)))
    return pet


# ===================================================================== cats
def cat(pid, name, FUR, base, CHEST, chest_base, stripes=False, socks=False):
    pet = Pet(pid, name)
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    PINK = RP(26, 25, 24)
    body = pet.part('body', (0, 7, 0), walk=WALK_BODY, idle=IDLE_BODY)
    stripe = [mk('up east west', -9, 9, z, z + 1, FUR[base - 1]) for z in (-2, 1, 4)] if stripes else []
    pet.box(body, (-3, 5, -5), (3, 10, 6), fill(FUR, base, *stripe, mk('north', -2, 2, 5, 9, CHEST[chest_base]),
                                                    mk('down', -2, 2, -5, 3, CHEST[chest_base])), 'body')
    sock = [mk('north south east west', -9, 9, 0, 2, CHEST[chest_base])] if socks else []
    legs4(pet, body, (-3, 1), (-4, 3), 2, 5, 2, fill(FUR, base, *sock))
    head = pet.part('head', (0, 10, -4), body, walk=HEAD_WALK, idle=HEAD_IDLE)
    face = [*eyes(11, (-3, 1), K[0], K[1], w=2)]
    if stripes: face += [mk('north', -1, 1, 13, 15, FUR[base - 1])]
    pet.box(head, (-4, 8, -9), (4, 15, -3), fill(FUR, base, *face, mk('north', -2, 2, 8, 10, CHEST[chest_base])), 'head')
    pet.box(head, (-1, 9, -10), (1, 11, -8), fill(CHEST, chest_base, mk('north', -1, 1, 10, 11, PINK[1])), 'nose')
    for s, x0 in (('r', 1), ('l', -4)):
        pet.box(head, (x0, 15, -6), (x0 + 3, 17, -5), fill(FUR, base, mk('north', x0 + 1, x0 + 2, 15, 16, PINK[1])), f'ear_{s}', off=['down'])
        pet.box(head, (x0 + 1, 17, -6), (x0 + 2, 18, -5), fill(FUR, base), f'ear_tip_{s}', off=['down'])
    tail = pet.part('tail', (0, 9, 6), body, walk=TAIL_WALK, idle=[('ry', 18, 0, 1), ('rx', 8, .25, 1)])
    tip = [mk('north south east west up', -9, 9, 15, 17, CHEST[chest_base])] if socks else []
    pet.box(tail, (-1, 7, 5), (1, 9, 7), fill(FUR, base), 'tail_0', off=['south'])
    pet.box(tail, (-1, 7, 7), (1, 17, 9), fill(FUR, base, *tip), 'tail_1')
    return pet

def ginger_cat(): return cat('ginger_cat', 'Ginger Cat', RP(4, 5, 6, 7, 8), 2, RP(59, 58, 23), 1, stripes=True)
def tuxedo_cat(): return cat('tuxedo_cat', 'Tuxedo Cat', RP(1, 30, 29, 41), 1, RP(38, 37, 22), 1, socks=True)


# ===================================================================== small pets
def guinea_pig():
    pet = Pet('guinea_pig', 'Guinea Pig')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    WH, GIN, CHOC = RP(39, 38, 37, 22), RP(33, 34, 35, 36), RP(31, 32, 33)
    PINK = RP(26, 25, 24)
    body = pet.part('body', (0, 4, 0), walk=[('ty', .5, 0, 2), ('rz', 3, 0, 1)], idle=IDLE_BODY)
    pet.box(body, (-4, 1, -4), (4, 8, 7), fill(WH, 2, mk('east west up south', 0, 9, -4, 9, GIN[2]), mk('up east', -1, 9, 1, 4, GIN[2]),
            mk('west up', -9, 0, 2, 7, CHOC[1]), mk('south', -4, 0, 1, 8, CHOC[1])), 'body')
    for nm, x0, z0, ph in (('front_r', 1, -3, 0), ('front_l', -3, -3, .5), ('back_r', 1, 4, .5), ('back_l', -3, 4, 0)):
        p = pet.part(f'foot_{nm}', (x0 + 1, 1, z0 + 1), body, walk=[('rx', 30, ph)])
        pet.box(p, (x0, 0, z0), (x0 + 2, 1, z0 + 2), fill(PINK, 1), f'foot_{nm}', off=['up'])
    head = pet.part('head', (0, 5, -4), body, walk=HEAD_WALK, idle=[('ry', 10, 0, 1), ('rx', 4, 0, 4)])
    pet.box(head, (-3, 2, -8), (3, 7, -3), fill(GIN, 2, *eyes(4, (-3, 2), K[0], K[1], w=1), mk('north', -1, 1, 2, 4, WH[2]),
            mk('up', -1, 1, -8, -3, WH[2])), 'head')
    pet.box(head, (-1, 3, -9), (1, 5, -7), fill(WH, 2, mk('north', -1, 1, 4, 5, PINK[1])), 'nose')
    for s, x0 in (('r', 2), ('l', -4)):
        pet.box(head, (x0, 6, -6), (x0 + 2, 8, -5), fill(PINK, 1), f'ear_{s}')
    return pet


def hedgehog():
    pet = Pet('hedgehog', 'Hedgehog')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    FACE, SPINE, PINK = RP(60, 59, 58, 23), RP(31, 32, 33, 61, 59), RP(26, 25, 24)
    body = pet.part('body', (0, 4, 0), walk=[('ty', .5, 0, 2)], idle=[('ty', .4, 0, 1)])
    tips = lambda faces: mk(faces, -99, 99, -99, 99, None)
    def quills(e, face, u, v, w, h, Pt, f, r):
        if face == 'down': return FACE[1]
        if face == 'up': return SPINE[3] if math.floor(Pt[2]) % 2 else SPINE[1]
        along = Pt[0] if face in ('north', 'south') else Pt[2]
        if v == 0: return SPINE[3]
        return SPINE[2] if math.floor(along) % 2 else SPINE[1]
    pet.box(body, (-4, 2, -3), (4, 7, 7), quills, 'spines')
    pet.box(body, (-3, 7, -2), (3, 9, 6), quills, 'spines_top', off=['down'])
    for nm, x0, z0, ph in (('front_r', 1, -1, 0), ('front_l', -3, -1, .5), ('back_r', 1, 4, .5), ('back_l', -3, 4, 0)):
        p = pet.part(f'foot_{nm}', (x0 + 1, 2, z0 + 1), body, walk=[('rx', 34, ph)])
        pet.box(p, (x0, 0, z0), (x0 + 2, 2, z0 + 2), fill(FACE, 0), f'foot_{nm}', off=['up'])
    head = pet.part('head', (0, 4, -3), body, walk=HEAD_WALK, idle=[('ry', 12, 0, 1)])
    pet.box(head, (-3, 1, -7), (3, 6, -2), fill(FACE, 2, *eyes(3, (-3, 2), K[0], K[1], w=1)), 'head')
    pet.box(head, (-1, 2, -9), (1, 4, -6), fill(FACE, 2, mk('north', -1, 1, 3, 4, K[0]), mk('up', -1, 1, -9, -8, K[0])), 'snout')
    for s, x0 in (('r', 2), ('l', -3)):
        pet.box(head, (x0, 6, -5), (x0 + 1, 7, -4), fill(PINK, 1), f'ear_{s}', off=['down'])
    return pet


# ===================================================================== water friends
def frog():
    pet = Pet('frog', 'Frog')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    G, BELLY, PINK = RP(14, 13, 12, 11, 10), RP(11, 10, 23), RP(26, 25)
    body = pet.part('body', (0, 3, 0), walk=[('hop', 3, 0, 2)], idle=[('ty', .35, 0, 2)])
    pet.box(body, (-4, 1, -4), (4, 6, 4), fill(G, 2, mk('north', -4, 4, 1, 3, BELLY[1]), mk('down', -4, 4, -4, 4, BELLY[1]),
            mk('north', -3, 3, 3, 4, G[0]), mk('up', -2, 0, 0, 2, G[1]), mk('up', 1, 3, 2, 3, G[1])), 'body')
    for s, x0 in (('r', 1), ('l', -4)):
        pet.box(body, (x0, 6, -4), (x0 + 3, 8, -1), fill(G, 2, mk('north', x0 + 1, x0 + 2, 6, 7, K[0]), mk('north', x0, x0 + 3, 6, 8, K[1]),
                mk('up', x0 + 1, x0 + 2, -4, -3, K[0])), f'eye_{s}', off=['down'])
    for nm, x0, z0, ph, dz in (('front_r', 2, -4, 0, 2), ('front_l', -4, -4, 0, 2), ('back_r', 3, 0, .25, 3), ('back_l', -6, 0, .25, 3)):
        w = 3 if 'back' in nm else 2
        p = pet.part(f'leg_{nm}', (x0 + w / 2, 1, z0 + dz / 2), body, walk=[('rx', 40 if 'back' in nm else 20, ph, 2)])
        pet.box(p, (x0, 0, z0), (x0 + w, 1 if 'front' in nm else 2, z0 + dz), fill(G, 1), f'leg_{nm}', off=['up'] if 'front' in nm else ())
    return pet


def axolotl():
    pet = Pet('axolotl', 'Axolotl')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    PK, GILL = RP(26, 25, 24, 23), RP(28, 27, 26)
    body = pet.part('body', (0, 3, 0), walk=[('ry', 6, 0, 1)], idle=[('ty', .3, 0, 1)])
    pet.box(body, (-2, 2, -3), (2, 6, 6), fill(PK, 1, mk('down', -2, 2, -3, 6, PK[2])), 'body')
    legs4(pet, body, (-3, 2), (-1, 4), 1, 2, 1, fill(PK, 0), swing=40)
    head = pet.part('head', (0, 3, -3), body, walk=[('ry', -6, 0, 1)], idle=[('ry', 8, 0, 1)])
    pet.box(head, (-4, 1, -8), (4, 7, -2), fill(PK, 1, *eyes(4, (-3, 2), K[0], K[1], w=1, h=1, shine=False),
            mk('north', -2, 2, 2, 3, PK[0])), 'head')
    gill = lambda x, y: True
    for s, sx in (('r', 1), ('l', -1)):
        xs = (4, 7) if sx > 0 else (-7, -4)
        g = lambda x, y, sx=sx: 0 <= y - 1 - 1.4 * abs(x - 5.5 * sx) and y <= 8 - .6 * abs(x - 5.5 * sx) or (abs(x - 5.5 * sx) < .9 and 1 <= y <= 9)
        g = lambda x, y, sx=sx: abs(x - 5.5 * sx) <= 1.5 and 1 <= y <= 9 - (1.5 if abs(x - 5.5 * sx) > .6 else 0)
        pet.plane(head, (xs[0], 1, -5), (xs[1], 9, -5), 'north',
                  cut(lambda x, y, sx=sx: (abs(x - 5.5 * sx) < 1.5 and 1 <= y < 9) and not (abs(x - 5.5 * sx) > .5 and int(y) % 3 == 0),
                      GILL, 1, GILL[0]), f'gills_{s}')
    tail = pet.part('tail', (0, 3, 6), body, walk=[('ry', 22, 0, 2)], idle=[('ry', 12, 0, 1)])
    pet.box(tail, (-1, 3, 5), (1, 5, 10), fill(PK, 1), 'tail')
    pet.plane(tail, (0, 1, 6), (0, 7, 12), 'east',
              cut(lambda z, y: 6 <= z < 12 and 1 + (z - 6) * .3 <= y < 7 - (z - 6) * .45, PK, 2, PK[0], coords=('z', 'y')), 'tail_fin')
    return pet


def turtle():
    pet = Pet('turtle', 'Turtle')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    SKIN, SHELL, RIM = RP(53, 54, 55, 56), RP(32, 33, 34, 35), RP(59, 58, 23)
    body = pet.part('body', (0, 4, 0), walk=[('ty', .3, 0, 2), ('rz', 2, 0, 1)], idle=[('ty', .2, 0, 1)])
    def shell(e, face, u, v, w, h, Pt, f, r):
        a, b = AXES[face]
        if face == 'down': return RIM[0]
        if face in SIDES: return RIM[1] if v == h - 1 else SHELL[2] if v == 0 else SHELL[1]
        x, z = Pt[0], Pt[2]
        if abs(x) < 2 and abs(z - 1.5) < 2: return SHELL[3]
        return SHELL[2] if (math.floor(x) + math.floor(z)) % 2 == 0 and max(abs(x), abs(z - 1.5)) > 3 else SHELL[1]
    pet.box(body, (-5, 2, -4), (5, 6, 7), shell, 'shell')
    pet.box(body, (-4, 6, -3), (4, 8, 6), shell, 'shell_top', off=['down'])
    legs4(pet, body, (-5, 3), (-4, 4), 2, 2, 2, fill(SKIN, 1), swing=24)
    head = pet.part('head', (0, 5, -4), body, walk=[('rx', 4, .25, 2)], idle=[('ry', 10, 0, 1)])
    pet.box(head, (-2, 3, -9), (2, 7, -2), fill(SKIN, 1, *eyes(5, (-2, 1), K[0], K[1], w=1), mk('north', -1, 1, 4, 5, SKIN[0])), 'head')
    tail = pet.part('tail', (0, 3, 7), body, walk=TAIL_WALK, idle=TAIL_IDLE)
    pet.box(tail, (-1, 1, 7), (1, 2, 10), fill(SKIN, 1), 'tail')
    return pet


def otter():
    pet = Pet('otter', 'Otter')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    FUR, FACE = RP(63, 62, 61, 60), RP(60, 59, 58, 23)
    body = pet.part('body', (0, 6, 0), walk=WALK_BODY, idle=IDLE_BODY)
    pet.box(body, (-3, 3, -5), (3, 8, 7), fill(FUR, 1, mk('down', -2, 2, -5, 6, FACE[1]), mk('north', -2, 2, 3, 7, FACE[1])), 'body')
    legs4(pet, body, (-3, 1), (-4, 5), 2, 3, 2, fill(FUR, 0))
    head = pet.part('head', (0, 7, -5), body, walk=HEAD_WALK, idle=HEAD_IDLE)
    pet.box(head, (-4, 5, -10), (4, 12, -4), fill(FUR, 1, *eyes(8, (-3, 2), K[0], K[1], w=1), mk('north', -3, 3, 5, 8, FACE[2])), 'head')
    pet.box(head, (-2, 6, -11), (2, 9, -9), fill(FACE, 2, mk('north', -1, 1, 8, 9, K[0]), mk('up', -1, 1, -11, -10, K[0])), 'muzzle')
    for s, x0 in (('r', 3), ('l', -4)):
        pet.box(head, (x0, 12, -7), (x0 + 1, 13, -6), fill(FUR, 0), f'ear_{s}', off=['down'])
    tail = pet.part('tail', (0, 5, 7), body, walk=TAIL_WALK, idle=TAIL_IDLE)
    pet.box(tail, (-2, 4, 6), (2, 6, 10), fill(FUR, 1), 'tail_0')
    pet.box(tail, (-1, 4, 10), (1, 5, 14), fill(FUR, 1), 'tail_1')
    return pet


# ===================================================================== farm friends
def goat_kid():
    pet = Pet('goat_kid', 'Goat Kid')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    WH, HORN, HOOF, PINK = RP(39, 38, 37, 22), RP(61, 60, 59, 58), RP(63, 62, 61), RP(26, 25, 24)
    body = pet.part('body', (0, 10, 0), walk=WALK_BODY, idle=IDLE_BODY)
    pet.box(body, (-2, 7, -5), (2, 12, 6), fill(WH, 2, mk('up', -1, 1, -5, 6, HORN[1])), 'body')
    legs4(pet, body, (-2, 1), (-4, 4), 1, 7, 2, fill(WH, 2, mk('north south east west', -9, 9, 0, 2, HOOF[1])))
    head = pet.part('head', (0, 13, -5), body, walk=HEAD_WALK, idle=[('ry', 9, 0, 1), ('rx', 6, 0, 4)])
    pet.box(head, (-3, 11, -10), (3, 17, -4), fill(WH, 2, *eyes(14, (-3, 2), K[0], K[1], w=1)), 'head')
    pet.box(head, (-2, 12, -12), (2, 15, -9), fill(WH, 2, mk('north', -1, 1, 14, 15, PINK[1])), 'muzzle')
    pet.box(head, (-1, 10, -12), (1, 12, -11), fill(WH, 1), 'beard', off=['up'])
    for s, x0 in (('r', 1), ('l', -2)):
        pet.box(head, (x0, 17, -7), (x0 + 1, 19, -5), fill(HORN, 1), f'horn_{s}', off=['down'])
    for s, x0 in (('r', 3), ('l', -5)):
        pet.box(head, (x0, 14, -7), (x0 + 2, 15, -6), fill(WH, 2, mk('north', x0, x0 + 2, 14, 15, PINK[1])), f'ear_{s}')
    tail = pet.part('tail', (0, 12, 6), body, walk=[('rx', 20, 0, 4)], idle=[('rx', 25, 0, 6)])
    pet.box(tail, (-1, 11, 5), (1, 14, 7), fill(WH, 2), 'tail')
    return pet


def pony():
    pet = Pet('pony', 'Pony')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    COAT, MANE, HOOF, SNOUT = RP(44, 45, 46, 47), RP(31, 32, 33), RP(31, 32), RP(46, 47, 24)
    body = pet.part('body', (0, 12, 0), walk=WALK_BODY, idle=IDLE_BODY)
    pet.box(body, (-3, 9, -6), (3, 15, 7), fill(COAT, 1), 'body')
    legs4(pet, body, (-3, 1), (-5, 4), 2, 9, 2, fill(COAT, 1, mk('north south east west', -9, 9, 0, 1, HOOF[1]), mk('north south east west', -9, 9, 1, 2, K[1])))
    head = pet.part('head', (0, 15, -5), body, walk=HEAD_WALK, idle=[('rx', 8, 0, 1), ('ry', 6, .25, 1)])
    pet.box(head, (-2, 14, -9), (2, 22, -4), fill(COAT, 1, *eyes(19, (-2, 1), K[0], K[1], w=1)), 'neck_head')
    pet.box(head, (-2, 15, -12), (2, 19, -9), fill(SNOUT, 1, mk('north', -2, -1, 17, 18, COAT[0]), mk('north', 1, 2, 17, 18, COAT[0])), 'snout', off=['south'])
    for s, x0 in (('r', 1), ('l', -2)):
        pet.box(head, (x0, 22, -6), (x0 + 1, 24, -5), fill(COAT, 1), f'ear_{s}', off=['down'])
    pet.box(head, (-1, 16, -5), (1, 24, -3), fill(MANE, 1), 'mane')
    tail = pet.part('tail', (0, 14, 8), body, walk=[('ry', 14, 0, 2)], idle=[('ry', 18, 0, 1)])
    pet.box(tail, (-1, 5, 7), (1, 14, 9), fill(MANE, 1), 'tail', rot=('x', -22.5, (0, 14, 8)))
    return pet


def chick():
    pet = Pet('chick', 'Chick')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    Y, BEAK, FOOT = RP(7, 8, 9, 23), RP(5, 6, 7), RP(5, 6)
    body = pet.part('body', (0, 2, 0), walk=[('ty', .5, 0, 2), ('rz', 6, 0, 1)], idle=[('rx', 5, 0, 2)])
    pet.box(body, (-3, 2, -3), (3, 8, 3), fill(Y, 1, *eyes(5, (-3, 2), K[0], K[1], w=1)), 'body')
    pet.box(body, (-1, 4, -5), (1, 5, -2), fill(BEAK, 1), 'beak')
    pet.box(body, (-1, 8, -1), (1, 9, 1), fill(Y, 1), 'tuft', off=['down'])
    legs2(pet, body, (-2, 1), -1, 1, 2, 1, fill(FOOT, 1), swing=34)
    for s, x0, sg in (('r', 3, 1), ('l', -4, -1)):
        w = pet.part(f'wing_{s}', (x0 + .5, 7, 0), body, walk=[('rz', 20 * sg, 0, 4)], idle=[('rz', 8 * sg, 0, 1)])
        pet.box(w, (x0 - 1 if x0 > 0 else x0, 3, -2), (x0 + 1 if x0 > 0 else x0 + 2, 7, 2), fill(Y, 0), f'wing_{s}')
    return pet


def parrot():
    pet = Pet('parrot', 'Parrot')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    RED, BLUE, YEL, BEAK, FACE = RP(3, 4, 5, 6), RP(17, 18, 19, 20), RP(7, 8, 9), RP(1, 61, 59, 58), RP(38, 37, 22)
    body = pet.part('body', (0, 3, 0), walk=[('ty', .5, 0, 2), ('rz', 6, 0, 1)], idle=[('rx', 5, 0, 1)])
    pet.box(body, (-2, 3, -2), (2, 10, 3), fill(RED, 2), 'body')
    head = pet.part('head', (0, 10, 0), body, walk=[('rx', 6, 0, 2)], idle=[('ry', 18, 0, 1)])
    pet.box(head, (-3, 9, -3), (3, 14, 2), fill(RED, 2, mk('north', -3, 3, 10, 13, FACE[1]), *eyes(11, (-2, 1), K[0], K[1], w=1)), 'head')
    pet.box(head, (-1, 10, -5), (1, 13, -2), fill(BEAK, 2, mk('north south east west', -9, 9, 10, 11, BEAK[0])), 'beak')
    legs2(pet, body, (-2, 1), -1, 1, 3, 1, fill(BEAK, 1), swing=26)
    for s, x0, sg in (('r', 2, 1), ('l', -3, -1)):
        w = pet.part(f'wing_{s}', (x0 + .5, 9, 0), body, walk=[('rz', 14 * sg, 0, 2)], idle=[('rz', 30 * sg, 0, 4)])
        pet.box(w, (x0 - 1 if x0 > 0 else x0, 4, -1), (x0 + 1 if x0 > 0 else x0 + 2, 8, 2), fill(BLUE, 2, mk('east west', -9, 9, 7, 8, YEL[1])), f'wing_{s}')
    tail = pet.part('tail', (0, 4, 3), body, walk=[('rx', 8, 0, 2)], idle=[('rx', 6, 0, 1)])
    pet.box(tail, (-1, 2, 3), (1, 4, 10), fill(BLUE, 2, mk('up', -1, 1, 7, 10, RED[2])), 'tail', rot=('x', -22.5, (0, 4, 3)))
    return pet


# ===================================================================== wild friends
def bear_cub():
    pet = Pet('bear_cub', 'Bear Cub')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    FUR, MUZ = RP(31, 32, 33, 34), RP(34, 35, 36)
    body = pet.part('body', (0, 8, 0), walk=WALK_BODY, idle=IDLE_BODY)
    pet.box(body, (-4, 4, -5), (4, 11, 6), fill(FUR, 2), 'body')
    legs4(pet, body, (-4, 1), (-4, 3), 3, 4, 3, fill(FUR, 2, mk('down', -9, 9, -9, 9, FUR[0])), swing=26)
    head = pet.part('head', (0, 10, -5), body, walk=HEAD_WALK, idle=HEAD_IDLE)
    pet.box(head, (-5, 8, -11), (3 + 2, 16, -4), fill(FUR, 2, *eyes(12, (-3, 2), K[0], K[1], w=1)), 'head')
    pet.box(head, (-2, 7, -13), (2, 10, -10), fill(MUZ, 1, mk('north', -1, 1, 8, 10, K[0]), mk('up', -1, 1, -13, -12, K[0])), 'muzzle')
    for s, x0 in (('r', 3), ('l', -5)):
        pet.box(head, (x0, 16, -8), (x0 + 2, 18, -7), fill(FUR, 2, mk('north', x0, x0 + 2, 16, 17, MUZ[0])), f'ear_{s}', off=['down'])
    tail = pet.part('tail', (0, 9, 6), body, walk=TAIL_WALK, idle=TAIL_IDLE)
    pet.box(tail, (-1, 8, 5), (1, 10, 7), fill(FUR, 2), 'tail')
    return pet


def sloth():
    pet = Pet('sloth', 'Sloth')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    FUR, FACE = RP(62, 61, 60, 59), RP(59, 58, 23)
    body = pet.part('body', (0, 6, 0), walk=[('ty', .3, 0, 2), ('rz', 3, 0, 1)], idle=[('ty', .2, 0, 1)])
    pet.box(body, (-4, 3, -4), (4, 10, 5), fill(FUR, 1), 'body')
    for nm, x0, z0, ph in (('front_r', 2, -3, 0), ('front_l', -4, -3, .5), ('back_r', 2, 2, .5), ('back_l', -4, 2, 0)):
        p = pet.part(f'leg_{nm}', (x0 + 1, 3, z0 + 1), body, walk=[('rx', 18, ph)])
        pet.box(p, (x0, 0, z0), (x0 + 2, 3, z0 + 2), fill(FUR, 1, mk('north', -9, 9, 0, 1, FACE[2])), f'leg_{nm}', off=['up'])
    head = pet.part('head', (0, 9, -4), body, walk=[('rz', 4, 0, 1)], idle=[('rz', 9, 0, 1)])
    pet.box(head, (-3, 7, -9), (3, 13, -3), fill(FUR, 1, mk('north', -1, 1, 8, 9, K[0]), *eyes(9, (-3, 1), K[0], K[1], w=2),
            mk('north', -3, 3, 7, 12, FACE[1])), 'head')
    return pet


def monkey():
    pet = Pet('monkey', 'Monkey')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    FUR, FACE = RP(31, 32, 33, 34), RP(46, 47, 24)
    body = pet.part('body', (0, 8, 0), walk=WALK_BODY, idle=IDLE_BODY)
    pet.box(body, (-3, 5, -4), (3, 11, 4), fill(FUR, 2, mk('north', -2, 2, 6, 10, FACE[1])), 'body')
    legs4(pet, body, (-3, 1), (-3, 2), 2, 5, 2, fill(FUR, 2))
    head = pet.part('head', (0, 11, -3), body, walk=HEAD_WALK, idle=[('ry', 14, 0, 1)])
    pet.box(head, (-4, 9, -9), (4, 16, -3), fill(FUR, 2, *eyes(12, (-3, 2), K[0], K[1], w=1),
            mk('north', -3, 3, 9, 14, FACE[1]), mk('north', -1, 1, 14, 15, FACE[1])), 'head')
    pet.box(head, (-2, 8, -10), (2, 11, -8), fill(FACE, 1, mk('north', -1, 1, 9, 10, FACE[0])), 'muzzle')
    for s, x0 in (('r', 4), ('l', -6)):
        pet.box(head, (x0, 11, -7), (x0 + 2, 14, -6), fill(FUR, 2, mk('north', -9, 9, 11, 14, FACE[1])), f'ear_{s}')
    tail = pet.part('tail', (0, 9, 4), body, walk=[('rx', 10, 0, 2)], idle=[('rz', 16, 0, 1)])
    pet.box(tail, (-1, 8, 3), (1, 9, 7), fill(FUR, 2), 'tail_0', off=['south'])
    pet.box(tail, (-1, 8, 7), (1, 16, 9), fill(FUR, 2), 'tail_1')
    pet.box(tail, (-1, 14, 5), (1, 16, 7), fill(FUR, 2), 'tail_2', off=['south'])
    return pet


def fruit_bat():
    pet = Pet('fruit_bat', 'Fruit Bat')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    FUR, WING, FACE = RP(33, 34, 35, 36), RP(1, 30, 29, 41), RP(32, 33, 34)
    body = pet.part('body', (0, 9, 0), walk=[('ty', 1.5, 0, 2)], idle=[('ty', 1, 0, 1)])
    pet.box(body, (-2, 5, -2), (2, 11, 2), fill(FUR, 2), 'body')
    head = pet.part('head', (0, 11, 0), body, walk=[('rx', 4, 0, 2)], idle=[('ry', 14, 0, 1)])
    pet.box(head, (-3, 10, -3), (3, 16, 3), fill(FUR, 2, *eyes(13, (-2, 1), K[0], K[1], w=1)), 'head')
    pet.box(head, (-1, 11, -4), (1, 13, -2), fill(FACE, 1, mk('north', -1, 1, 12, 13, K[0])), 'snout')
    for s, x0 in (('r', 1), ('l', -3)):
        pet.box(head, (x0, 16, -1), (x0 + 2, 19, 0), fill(WING, 1, mk('north', x0 + .5 if x0 > 0 else x0 + 1, x0 + 1 if x0 > 0 else x0 + 1.5, 16, 18, FACE[2])), f'ear_{s}', off=['down'])
    for s, sg in (('r', 1), ('l', -1)):
        w = pet.part(f'wing_{s}', (2 * sg, 10, 0), body, walk=[('rz', 40 * sg, 0, 4)], idle=[('rz', 20 * sg, 0, 2)])
        inside = lambda x, y, sg=sg: 2 <= x * sg < 12 and 3 + (x * sg - 2) * .25 <= y < 11 - (x * sg - 2) * .1 and not (
            x * sg > 4 and y < 3 + (x * sg - 2) * .25 + (2 if (math.floor(x * sg) - 4) % 4 < 2 else 0))
        a, b = (2, 12) if sg > 0 else (-12, -2)
        pet.plane(w, (a, 3, 0), (b, 11, 0), 'north', cut(inside, WING, 1, WING[0]), f'wing_{s}')
    for s, x0 in (('r', 0), ('l', -2)):
        pet.box(body, (x0, 3, -1), (x0 + 2, 5, 1), fill(WING, 1), f'foot_{s}', off=['up'])
    return pet


# ===================================================================== fantasy friends
def baby_dragon():
    pet = Pet('baby_dragon', 'Baby Dragon')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    SC, BELLY, HORN, WING = RP(16, 53, 54, 55, 56), RP(6, 7, 8, 9), RP(59, 58, 23), RP(54, 55, 56, 57)
    body = pet.part('body', (0, 8, 0), walk=WALK_BODY, idle=IDLE_BODY)
    pet.box(body, (-3, 4, -5), (3, 10, 6), fill(SC, 2, mk('north', -2, 2, 4, 9, BELLY[1]), mk('down', -2, 2, -5, 6, BELLY[1])), 'body')
    for z in (-3, 0, 3):
        pet.box(body, (-.5 - .5, 10, z), (1, 11, z + 2), fill(HORN, 1), f'spike_{z + 3}', off=['down'])
    legs4(pet, body, (-3, 1), (-4, 3), 2, 4, 2, fill(SC, 2, mk('north', -9, 9, 0, 1, HORN[1])))
    head = pet.part('head', (0, 10, -5), body, walk=HEAD_WALK, idle=HEAD_IDLE)
    pet.box(head, (-4, 8, -11), (4, 15, -4), fill(SC, 2, *eyes(11, (-3, 1), K[0], K[1], w=2)), 'head')
    pet.box(head, (-2, 9, -13), (2, 12, -10), fill(SC, 2, mk('north', -2, -1, 11, 12, SC[0]), mk('north', 1, 2, 11, 12, SC[0])), 'snout')
    for s, x0 in (('r', 2), ('l', -3)):
        pet.box(head, (x0, 15, -7), (x0 + 1, 18, -6), fill(HORN, 1), f'horn_{s}', off=['down'], rot=('x', 22.5, (x0 + .5, 15, -6.5)))
    tail = pet.part('tail', (0, 7, 6), body, walk=TAIL_WALK, idle=TAIL_IDLE)
    pet.box(tail, (-2, 5, 5), (2, 8, 9), fill(SC, 2), 'tail_0')
    pet.box(tail, (-1, 5, 9), (1, 7, 14), fill(SC, 2), 'tail_1', off=['north'])
    pet.plane(tail, (0, 4, 13), (0, 9, 17), 'east', cut(lambda z, y: 13 <= z < 17 and abs(y - 6.5) < 2.5 - (z - 13) * .55, HORN, 1, HORN[0], coords=('z', 'y')), 'tail_tip')
    for s, sg in (('r', 1), ('l', -1)):
        w = pet.part(f'wing_{s}', (2 * sg, 10, -1), body, walk=[('rz', 18 * sg, 0, 2)], idle=[('rz', 26 * sg, 0, 2)])
        inside = lambda x, z, sg=sg: 0 <= x * sg - 2 < 7 and -4 <= z < 3 - (x * sg - 2) * .45 and z >= -4 + (x * sg - 2) * .55 - 2 * (1 if (math.floor(x * sg) % 3 == 0) else 0) * 0
        a, b = (2, 9) if sg > 0 else (-9, -2)
        pet.plane(w, (a, 11, -4), (b, 11, 3), 'up', cut(lambda x, z, sg=sg: 2 <= x * sg < 9 and -4 + (x * sg - 2) * .7 <= z < 3 - (x * sg - 2) * .2,
                  WING, 1, SC[1], coords=('x', 'z')), f'wing_{s}', rot=('z', 22.5 * sg, (2 * sg, 11, 0)))
    return pet


def unicorn():
    pet = Pet('unicorn', 'Unicorn')
    K = RP(0, 37)                                  # eyes: black and a soft white shine
    COAT, MANE, MANE2, HORN, HOOF = RP(38, 37, 22), RP(27, 26, 25), RP(50, 49, 48), RP(7, 8, 9), RP(49, 48)
    body = pet.part('body', (0, 12, 0), walk=WALK_BODY, idle=IDLE_BODY)
    pet.box(body, (-3, 9, -6), (3, 15, 7), fill(COAT, 1), 'body')
    legs4(pet, body, (-3, 1), (-5, 4), 2, 9, 2, fill(COAT, 1, mk('north south east west', -9, 9, 0, 1, MANE2[0])))
    head = pet.part('head', (0, 15, -5), body, walk=HEAD_WALK, idle=[('rx', 8, 0, 1), ('ry', 6, .25, 1)])
    pet.box(head, (-2, 14, -9), (2, 22, -4), fill(COAT, 1, *eyes(19, (-2, 1), K[0], K[1], w=1)), 'neck_head')
    pet.box(head, (-2, 15, -12), (2, 19, -9), fill(COAT, 1, mk('north', -2, -1, 17, 18, MANE[1]), mk('north', 1, 2, 17, 18, MANE[1])), 'snout', off=['south'])
    pet.box(head, (-1, 22, -9), (1, 23, -7), fill(HORN, 1), 'horn_0', off=['down'])
    pet.box(head, (-.5 - .5, 23, -9), (0 + 1, 25, -8), fill(HORN, 1, mk('north east west south', -9, 9, 24, 25, HORN[2])), 'horn_1', off=['down'])
    for s, x0 in (('r', 1), ('l', -2)):
        pet.box(head, (x0, 22, -6), (x0 + 1, 24, -5), fill(COAT, 1), f'ear_{s}', off=['down'])
    stripe = lambda z, y: MANE2[1] if (math.floor(y) // 2) % 2 else None
    pet.box(head, (-1, 16, -5), (1, 24, -3), fill(MANE, 1, mk('north south east west up', -9, 9, 16, 18, MANE2[1]), mk('north south east west up', -9, 9, 20, 22, MANE2[1])), 'mane')
    tail = pet.part('tail', (0, 14, 8), body, walk=[('ry', 14, 0, 2)], idle=[('ry', 18, 0, 1)])
    pet.box(tail, (-1, 5, 7), (1, 14, 9), fill(MANE, 1, mk('north south east west', -9, 99, 7, 9, MANE2[1]), mk('north south east west', -9, 99, 11, 13, MANE2[1])),
            'tail', rot=('x', -22.5, (0, 14, 8)))
    return pet


# ===================================================================== felines (the Blocky Cats pack)
def ring(faces, z0, z1, col):
    """A band round a part running along z (a tail): on its sides and top and bottom."""
    out = []
    if set(faces) & {'east', 'west'}: out.append(mk('east west', z0, z1, -99, 99, col))
    if set(faces) & {'up', 'down'}: out.append(mk('up down', -99, 99, z0, z1, col))
    return out

def spots(faces, pts, col, w=2, h=1):
    """Regular spots (rosettes) at the given (a, b) corners, w x h, in each face's own axes."""
    return [mk(faces, a, a + w, b, b + h, col) for a, b in pts]

def feline(pet, K, FUR, base, *, L=5, bw=6, bh=5, z0=-5, z1=6, lw=2, hw=8, hh=7, hd=6, eye_w=2,
           ears='point', ew=None, EAR=None, EARIN=None, tail='up', tl=10, TAIL=None, mw=2, mh=2, MUZ=None, NOSE=None,
           body=(), head=(), legs=(), tailm=(), earm=(), swing=32):
    """A cat: body, four legs, a head overlapping the body by a pixel, a muzzle, ears and a tail, from a few numbers.
    Returns the head part and the numbers extras need."""
    TAIL, EAR = TAIL or (FUR, base), EAR or (FUR, base)
    bpart = pet.part('body', (0, L + bh / 2, 0), walk=WALK_BODY, idle=IDLE_BODY)
    pet.box(bpart, (-bw / 2, L, z0), (bw / 2, L + bh, z1), fill(FUR, base, *body), 'body')
    legs4(pet, bpart, (-bw / 2, bw / 2 - lw), (z0 + 1, z1 - 1 - lw), lw, L, lw, fill(FUR, base, *legs), swing=swing)
    hy0, hz0 = L + bh - 2, z0 - hd + 1; hy1 = hy0 + hh
    hp = pet.part('head', (0, hy0 + 2, z0 + 1), bpart, walk=HEAD_WALK, idle=HEAD_IDLE)
    ey = hy0 + hh - 4
    xs = ((-3, 1) if eye_w == 2 else (-2, 1)) if hw >= 8 else ((-2, 1) if eye_w == 1 else (-3, 1))
    pet.box(hp, (-hw / 2, hy0, hz0), (hw / 2, hy1, z0 + 1), fill(FUR, base, *eyes(ey, xs, K[0], K[1], w=eye_w), *head), 'head')
    if mw:
        M = MUZ or (FUR, base)
        top = hy0 + 1 + mh
        pet.box(hp, (-mw / 2, hy0 + 1, hz0 - 1), (mw / 2, top, hz0 + 1),
                fill(M[0], M[1], mk('north', -1, 1, top - 1, top, NOSE[1] if NOSE else K[0]), mk('up', -1, 1, hz0 - 1, hz0, NOSE[1] if NOSE else K[0])), 'muzzle')
    ew = ew or (3 if hw >= 8 else 2); ez = hz0 + 2
    ER, EB = EAR
    for s in ('r', 'l'):
        if ears == 'side':
            x0 = hw / 2 if s == 'r' else -hw / 2 - 1
            pet.box(hp, (x0, hy1 - 3, ez), (x0 + 1, hy1 - 1, ez + 2), fill(ER, EB, *earm), f'ear_{s}', off=['west' if s == 'r' else 'east'])
            continue
        if ears == 'fold':
            x0 = hw / 2 - ew - 1 if s == 'r' else -hw / 2 + 1
            pet.box(hp, (x0, hy1, ez - 1), (x0 + ew, hy1 + 1, ez + 1), fill(ER, EB, *earm), f'ear_{s}', off=['down'])
            continue
        x0 = hw / 2 - ew if s == 'r' else -hw / 2
        tall = {'point': 2, 'tuft': 2, 'big': 3, 'round': 2}[ears]
        inner = [mk('north', x0 + 1, x0 + ew - 1 if ew > 2 else x0 + ew, hy1, hy1 + tall - 1, EARIN[1])] if EARIN else []
        if ew == 2 and EARIN: inner = [mk('north', (x0 + 1 if s == 'l' else x0), (x0 + 2 if s == 'l' else x0 + 1), hy1, hy1 + 1, EARIN[1])]
        tilt = ('z', -22.5 if s == 'r' else 22.5, (x0 + ew / 2, hy1, ez + .5)) if ears == 'big' else None
        pet.box(hp, (x0, hy1, ez), (x0 + ew, hy1 + tall, ez + 1), fill(ER, EB, *inner, *earm), f'ear_{s}', off=['down'], rot=tilt)
        if ears in ('point', 'tuft') and ew == 3:
            pet.box(hp, (x0 + 1, hy1 + 2, ez), (x0 + 2, hy1 + 3, ez + 1), fill(ER, EB, *earm), f'ear_tip_{s}', off=['down'])
        if ears == 'tuft':
            pet.box(hp, (x0 + 1, hy1 + 3, ez), (x0 + 2, hy1 + 5, ez + 1), fill(K, 0), f'ear_tuft_{s}', off=['down'])
    TR, TB = TAIL
    if tail == 'up':
        ty = L + bh - 3
        tp = pet.part('tail', (0, ty + 1, z1), bpart, walk=TAIL_WALK, idle=[('ry', 18, 0, 1), ('rx', 8, .25, 1)])
        pet.box(tp, (-1, ty, z1 - 1), (1, ty + 2, z1 + 1), fill(TR, TB), 'tail_0', off=['south'])
        pet.box(tp, (-1, ty, z1 + 1), (1, ty + tl, z1 + 3), fill(TR, TB, *tailm), 'tail_1')
    elif tail == 'bushy':
        ty = L + bh - 4
        tp = pet.part('tail', (0, ty + 1, z1), bpart, walk=TAIL_WALK, idle=[('ry', 16, 0, 1), ('rx', 6, .25, 1)])
        pet.box(tp, (-2, ty, z1 - 1), (2, ty + 3, z1 + 1), fill(TR, TB), 'tail_0', off=['south'])
        pet.box(tp, (-2, ty, z1 + 1), (2, ty + tl, z1 + 4), fill(TR, TB, *tailm), 'tail_1')
    elif tail == 'bob':
        ty = L + bh - 3
        tp = pet.part('tail', (0, ty + 1, z1), bpart, walk=[('rx', 18, 0, 4)], idle=[('rx', 20, 0, 4)])
        pet.box(tp, (-1, ty, z1 - 1), (1, ty + 2, z1 + 2), fill(TR, TB, *tailm), 'tail')
    elif tail in ('long', 'thick'):
        t = 1 if tail == 'long' else 2
        ty = L + bh - 2 - 2 * t
        tp = pet.part('tail', (0, ty + t, z1), bpart, walk=[('ry', 14, 0, 2)], idle=[('ry', 20, 0, 1), ('rx', -6, .25, 1)])
        pet.box(tp, (-t, ty, z1 - 1), (t, ty + 2 * t, z1 + tl), fill(TR, TB, *tailm), 'tail', rot=('x', 22.5, (0, ty + t, z1)))
    return hp, dict(hy0=hy0, hy1=hy1, hz0=hz0, ey=ey, L=L, bh=bh, z0=z0, z1=z1)


def persian():
    pet = Pet('persian', 'Persian')
    K = RP(0, 37)
    WH, PINK, NOSE = RP(39, 38, 37, 22), RP(26, 25, 24), RP(26, 25)
    feline(pet, K, WH, 2, L=4, bw=8, bh=6, z0=-5, z1=6, lw=2, hw=10, hh=8, hd=6, ears='round', ew=2, EARIN=PINK,
           tail='bushy', tl=8, mw=4, mh=2, MUZ=(WH, 3), NOSE=NOSE, swing=26)
    return pet

def maine_coon():
    pet = Pet('maine_coon', 'Maine Coon')
    K = RP(0, 37)
    FUR, CHEST, PINK = RP(31, 32, 33, 34), RP(60, 59, 58, 23), RP(26, 25)
    stripes = [mk('up east west', -9, 9, z, z + 1, FUR[1]) for z in (-4, -1, 2, 5)]
    feline(pet, K, FUR, 2, L=6, bw=8, bh=6, z0=-6, z1=7, lw=2, hw=10, hh=8, hd=6, ears='tuft', EARIN=PINK,
           tail='bushy', tl=11, TAIL=(FUR, 2), mw=4, mh=2, MUZ=(CHEST, 2), NOSE=PINK,
           body=[*stripes, mk('north', -3, 3, 6, 11, CHEST[2])], head=[mk('north', -1, 1, 14, 17, FUR[1])],
           tailm=[mk('east west north south', -99, 99, y, y + 1, FUR[1]) for y in (11, 14, 17)])
    return pet

def sphynx():
    pet = Pet('sphynx', 'Sphynx')
    K = RP(0, 37)
    SKIN, PINK = RP(45, 46, 47, 24), RP(26, 25)
    feline(pet, K, SKIN, 2, L=6, bw=4, bh=5, z0=-5, z1=6, lw=1, hw=6, hh=7, hd=5, eye_w=1, ears='big', ew=2, EARIN=PINK,
           tail='up', tl=11, mw=2, mh=2, NOSE=PINK,
           head=[mk('north', -2, 2, 13, 14, SKIN[1]), mk('north', -1, 1, 15, 16, SKIN[1])])
    return pet

def russian_blue():
    pet = Pet('russian_blue', 'Russian Blue')
    K = RP(0, 37)
    FUR, PINK = RP(42, 41, 40, 39), RP(40, 39)
    feline(pet, K, FUR, 2, L=6, bw=6, bh=5, ears='point', EARIN=FUR and RP(41, 40), tail='up', tl=11, NOSE=PINK)
    return pet

def bengal():
    pet = Pet('bengal', 'Bengal')
    K = RP(0, 37)
    FUR, SP, CHEST, PINK = RP(33, 34, 35, 36), RP(31, 32, 33), RP(59, 58, 23), RP(26, 25)
    side = spots('east west', [(-4, 9), (0, 8), (3, 9), (-2, 7)], SP[1])
    top = spots('up', [(-2, -3), (0, 1), (-2, 4)], SP[1])
    feline(pet, K, FUR, 1, L=6, bw=6, bh=5, ears='point', EARIN=PINK, tail='long', tl=11, MUZ=(CHEST, 1), NOSE=PINK,
           body=[*side, *top, mk('north', -2, 2, 7, 10, CHEST[1])], head=[mk('north', -1, 1, 14, 16, SP[1])],
           tailm=[*ring('east west up down', 9, 10, SP[1]), *ring('east west up down', 12, 13, SP[1]), *ring('east west up down', 15, 17, SP[0])])
    return pet

def scottish_fold():
    pet = Pet('scottish_fold', 'Scottish Fold')
    K = RP(0, 37)
    FUR, PINK = RP(41, 40, 39, 38), RP(26, 25)
    stripes = [mk('up east west', -9, 9, z, z + 1, FUR[1]) for z in (-2, 1, 4)]
    feline(pet, K, FUR, 2, L=5, bw=6, bh=5, hw=8, hh=8, ears='fold', ew=3, tail='up', tl=9, mw=2, NOSE=PINK,
           body=stripes, head=[mk('north', -1, 1, 15, 17, FUR[1])])
    return pet

def ragdoll():
    pet = Pet('ragdoll', 'Ragdoll')
    K = RP(0, 37)
    CREAM, PT, MITT, PINK = RP(59, 58, 23, 22), RP(63, 62, 61), RP(38, 37, 22), RP(26, 25)
    feline(pet, K, CREAM, 1, L=5, bw=8, bh=6, z0=-5, z1=7, lw=2, hw=10, hh=8, hd=6, ears='point', EAR=(PT, 1),
           tail='bushy', tl=9, TAIL=(PT, 1), mw=4, mh=2, MUZ=(MITT, 1), NOSE=PINK,
           head=[mk('north', -4, 4, 13, 16, PT[1]), mk('north', -1, 1, 16, 17, PT[1])], legs=[mk('north south east west', -9, 9, 0, 2, MITT[1])])
    return pet

def tortoiseshell():
    pet = Pet('tortoiseshell', 'Tortoiseshell')
    K = RP(0, 37)
    BLK, ORG, PINK = RP(1, 30, 29), RP(5, 6, 7, 8), RP(26, 25)
    patches = [mk('up east west south', -9, 9, -6, -1, ORG[1]), mk('up east', -1, 9, 2, 6, ORG[2]), mk('west south', -9, 9, 3, 9, BLK[1])]
    feline(pet, K, BLK, 1, L=6, bw=6, bh=5, ears='point', EARIN=PINK, tail='up', tl=10, MUZ=(ORG, 2), NOSE=PINK,
           body=[mk('up east west', -9, 9, -5, -1, ORG[1]), mk('up east', 0, 9, 2, 5, ORG[2])],
           head=[mk('north', -4, 0, 9, 16, ORG[2]), mk('north', 0, 4, 9, 12, ORG[1])],
           legs=[mk('north south east west', 1, 9, -99, 99, ORG[1])], tailm=[mk('north south east west up', -9, 9, 14, 21, ORG[1])])
    return pet

def pallas_cat():
    pet = Pet('pallas_cat', "Pallas's Cat")
    K = RP(0, 37)
    FUR, MUZ, BAR = RP(41, 40, 39, 38), RP(38, 37, 22), RP(42, 41)
    feline(pet, K, FUR, 2, L=3, bw=8, bh=6, z0=-5, z1=6, lw=2, hw=10, hh=7, hd=6, ears='round', ew=2, tail='thick', tl=9,
           mw=4, mh=2, MUZ=(MUZ, 1), NOSE=RP(43, 44), swing=24,
           head=[mk('north', -5, -3, 8, 9, BAR[0]), mk('north', 3, 5, 8, 9, BAR[0]), mk('north', -1, 1, 12, 14, BAR[0])],
           tailm=[*ring('east west up down', 9, 10, BAR[0]), *ring('east west up down', 11, 12, BAR[0]), *ring('east west up down', 13, 15, BAR[0])])
    return pet

def lion_cub():
    pet = Pet('lion_cub', 'Lion Cub')
    K = RP(0, 37)
    FUR, MUZ, TUFT, NOSE = RP(61, 60, 59, 58), RP(58, 23, 22), RP(32, 33, 34), RP(44, 45)
    _, v = feline(pet, K, FUR, 1, L=5, bw=8, bh=6, z0=-5, z1=6, lw=3, hw=10, hh=8, hd=6, ears='round', ew=2, EAR=(TUFT, 2),
           tail='long', tl=12, mw=4, mh=2, MUZ=(MUZ, 1), NOSE=NOSE, swing=26,
           body=[mk('down', -9, 9, -9, 9, MUZ[0])], tailm=[mk('east west up down south', -99, 99, 15, 18, TUFT[1]), mk('south', -9, 9, -99, 99, TUFT[1])])
    head = next(p for p in pet.parts if p.name == 'head')
    pet.box(head, (-6, v['hy0'] - 1, v['z0'] - 1), (6, v['hy1'] + 1, v['z0'] + 2), fill(TUFT, 2), 'mane')
    return pet

def snow_leopard():
    pet = Pet('snow_leopard', 'Snow Leopard Cub')
    K = RP(0, 37)
    FUR, SP, PINK = RP(39, 38, 37, 48), RP(41, 40, 39), RP(26, 25)
    side = spots('east west', [(-4, 9), (-1, 7), (2, 9), (4, 7)], SP[1])
    top = spots('up', [(-2, -3), (1, 0), (-3, 3)], SP[1])
    feline(pet, K, FUR, 2, L=5, bw=8, bh=6, z0=-5, z1=6, lw=3, hw=10, hh=8, hd=6, ears='round', ew=2,
           tail='thick', tl=13, mw=4, mh=2, NOSE=PINK, swing=26,
           body=[*side, *top], head=[mk('north', -1, 1, 16, 17, SP[1])],
           tailm=[*ring('east west up down', 9, 10, SP[1]), *ring('east west up down', 12, 13, SP[1]), *ring('east west up down', 15, 19, SP[0])])
    return pet

def cheetah_cub():
    pet = Pet('cheetah_cub', 'Cheetah Cub')
    K = RP(0, 37)
    FUR, SP, BELLY = RP(34, 35, 36, 23), RP(0, 1, 30), RP(58, 23, 22)
    side = spots('east west', [(-4, 10), (-1, 12), (2, 10), (5, 12), (0, 9)], SP[1], w=1)
    top = spots('up', [(-2, -3), (1, -1), (-1, 2), (1, 5)], SP[1], w=1)
    feline(pet, K, FUR, 1, L=8, bw=6, bh=5, z0=-5, z1=6, lw=2, hw=8, hh=7, hd=6, ears='round', ew=2,
           tail='long', tl=12, mw=2, mh=2, MUZ=(BELLY, 1), swing=36,
           body=[*side, *top, mk('down', -9, 9, -9, 9, BELLY[1])],
           head=[mk('north', -3, -2, 12, 14, SP[1]), mk('north', 2, 3, 12, 14, SP[1])],
           tailm=[*ring('east west up down', 9, 10, SP[1]), *ring('east west up down', 12, 13, SP[1]), mk('south east west up down', -99, 99, 16, 18, BELLY[2]), mk('south', -9, 9, -99, 99, BELLY[2])])
    return pet

def lynx():
    pet = Pet('lynx', 'Lynx')
    K = RP(0, 37)
    FUR, CHEST, SP, PINK = RP(63, 62, 61, 60), RP(59, 58, 23), RP(32, 63), RP(26, 25)
    feline(pet, K, FUR, 2, L=7, bw=6, bh=5, z0=-5, z1=6, lw=2, hw=8, hh=7, hd=6, ears='tuft', EARIN=PINK,
           tail='bob', TAIL=(FUR, 2), mw=4, mh=2, MUZ=(CHEST, 1), NOSE=PINK,
           body=[*spots('east west', [(-3, 10), (1, 9), (3, 11)], SP[0], w=1), mk('north', -2, 2, 8, 11, CHEST[1])],
           tailm=[mk('south up', -9, 9, -99, 99, K[0])])
    return pet

def serval():
    pet = Pet('serval', 'Serval')
    K = RP(0, 37)
    FUR, SP, BELLY, PINK = RP(5, 6, 7, 8), RP(0, 1, 30), RP(58, 23, 22), RP(26, 25)
    feline(pet, K, FUR, 2, L=9, bw=4, bh=5, z0=-5, z1=6, lw=1, hw=6, hh=6, hd=5, eye_w=1, ears='big', ew=2, EARIN=PINK,
           tail='long', tl=9, MUZ=(BELLY, 1), NOSE=PINK, swing=34,
           body=[*spots('east west', [(-4, 11), (-1, 13), (2, 11), (4, 13)], SP[1], w=1), *[mk('up', x, x + 1, -5, 6, SP[1]) for x in (-1, 0)]],
           head=[mk('north', -1, 1, 17, 18, SP[1])],
           tailm=[*ring('east west up down', 8, 9, SP[1]), *ring('east west up down', 11, 12, SP[1]), *ring('east west up down', 13, 15, SP[1])])
    return pet

def sand_cat():
    pet = Pet('sand_cat', 'Sand Cat')
    K = RP(0, 37)
    FUR, CHEST, BAR, PINK = RP(60, 59, 58, 23), RP(58, 23, 22), RP(61, 60), RP(26, 25)
    feline(pet, K, FUR, 1, L=3, bw=4, bh=4, z0=-4, z1=4, lw=1, hw=6, hh=6, hd=5, eye_w=1, ears='big', ew=2, EARIN=PINK,
           tail='long', tl=8, mw=2, mh=2, MUZ=(CHEST, 1), NOSE=PINK, swing=36,
           body=[mk('east west', -9, 9, 4, 5, BAR[0])],
           tailm=[*ring('east west up down', 7, 8, BAR[0]), mk('south east west up down', -99, 99, 9, 11, K[0]), mk('south', -9, 9, -99, 99, K[0])])
    return pet

def lucky_cat():
    """A beckoning-cat figurine: sitting upright, one paw raised that waves, a red collar painted on and a gold bell."""
    pet = Pet('lucky_cat', 'Lucky Cat')
    K = RP(0, 37)
    WH, RED, GOLD, ORG, BLK, PINK = RP(39, 38, 37, 22), RP(3, 4, 5), RP(7, 8, 9), RP(5, 6, 7), RP(1, 30), RP(26, 25)
    body = pet.part('body', (0, 0, 0), walk=[('hop', 1.5, 0, 2)], idle=[('rz', 2, 0, 1)])
    pet.box(body, (-3, 0, -3), (3, 7, 3), fill(WH, 2, mk('north south east west', -9, 9, 5, 6, RED[1]), mk('east up', 0, 9, -1, 3, ORG[1]), mk('south', -9, 9, 1, 4, BLK[1])), 'body')
    pet.box(body, (-1, 3, -4), (1, 5, -2), fill(GOLD, 1), 'bell')
    for s, x0 in (('r', 0), ('l', -3)):
        pet.box(body, (x0 + (1 if s == 'r' else 0), 0, -5), (x0 + (3 if s == 'r' else 2), 2, -3), fill(WH, 2), f'foot_{s}', off=['south'])
    head = pet.part('head', (0, 7, 0), body, walk=[('rx', 4, 0, 2)], idle=[('rz', 5, 0, 1)])
    pet.box(head, (-4, 6, -4), (4, 13, 2), fill(WH, 2, *eyes(9, (-3, 1), K[0], K[1], w=2), mk('north', 1, 4, 11, 13, ORG[1]), mk('north', -4, -2, 11, 13, BLK[1]),
            mk('up', 0, 4, -4, 2, ORG[1]), mk('up', -4, -1, -1, 2, BLK[1])), 'head')
    pet.box(head, (-1, 7, -5), (1, 9, -3), fill(WH, 3, mk('north', -1, 1, 8, 9, PINK[1])), 'muzzle')
    for s, x0 in (('r', 1), ('l', -4)):
        pet.box(head, (x0, 13, -2), (x0 + 3, 15, -1), fill(WH, 2, mk('north', x0 + 1, x0 + 2, 13, 14, PINK[1])), f'ear_{s}', off=['down'])
    paw = pet.part('paw', (4, 6, -1), body, walk=[('rx', -10, 0, 2)], idle=[('rx', -28, 0, 2)])
    pet.box(paw, (3, 4, -2), (5, 12, 0), fill(WH, 2, mk('north south east up', -9, 99, 11, 12, PINK[1])), 'paw', off=['west'])
    tail = pet.part('tail', (0, 1, 3), body, walk=[('ry', 10, 0, 2)], idle=[('ry', 16, 0, 1)])
    pet.box(tail, (-1, 1, 2), (1, 3, 6), fill(WH, 2, mk('south up', -9, 9, -99, 99, BLK[1])), 'tail')
    return pet


FELINES = [persian, maine_coon, sphynx, russian_blue, bengal, scottish_fold, ragdoll, tortoiseshell,
           pallas_cat, lucky_cat, lion_cub, snow_leopard, cheetah_cub, lynx, serval, sand_cat]


PETS = [pug, dachshund, ginger_cat, tuxedo_cat, guinea_pig, hedgehog, frog, axolotl, turtle, otter,
        goat_kid, pony, chick, parrot, bear_cub, sloth, monkey, fruit_bat, baby_dragon, unicorn] + FELINES

# recolour ramps for the previewer's Colours tab (AAP-64, five shades, dark to light; the middle one is the base)
RAMPS = [[P[i] for i in r] for r in (
    (0, 1, 30, 29, 41), (30, 29, 41, 40, 39), (41, 40, 39, 38, 37), (39, 38, 37, 48, 22), (60, 59, 58, 23, 22),
    (33, 34, 35, 36, 23), (31, 32, 33, 34, 35), (43, 44, 45, 46, 47), (63, 62, 61, 60, 59), (4, 5, 6, 7, 8),
    (6, 7, 8, 9, 23), (27, 26, 25, 24, 23), (2, 3, 4, 5, 6), (15, 14, 13, 12, 11), (16, 53, 54, 55, 56),
    (17, 18, 19, 20, 21), (17, 51, 50, 49, 48), (2, 28, 27, 25, 24))]


# ------------------------------------------------------------------ build
U = 16.0       # pixels per unit (1 block = 1 m)

def entry(pet):
    col, idx, W, H, uv, slots = bake2(pet, pet.els, 1, 32)
    index = {p: i for i, p in enumerate(pet.parts)}
    parts, lo, hi = [], [9] * 3, [-9] * 3
    for p in pet.parts:
        q, bb = [], []
        for e in (e for e in pet.els if e.part is p):
            for fc in e.faces:
                pts = [rotate(c, e.rot) for c in e.corners(fc)]
                wp = [tuple(c / U for c in pt) for pt in pts]
                for pt in wp:
                    for i in range(3): lo[i] = min(lo[i], pt[i]); hi[i] = max(hi[i], pt[i])
                u1, v1, u2, v2 = uv[(id(e), fc)]
                UV = [(u1, v1), (u2, v1), (u2, v2), (u1, v2)]
                n = normal(pts)
                sides = [((0, 1, 2, 3), n)] + ([((1, 0, 3, 2), [-k for k in n])] if e.plane else [])
                for order, nn in sides:
                    q.append([round(c, 5) for i in order for c in wp[i]] + [c for i in order for c in UV[i]] + [shade_of(nn)])
            el = {'n': e.name, 'f': list(e.f), 't': list(e.t), 'uv': {fc: list(uv[(id(e), fc)]) for fc in e.faces}}
            if e.rot: el['o'] = list(e.rot[2]); el['r'] = [e.rot[1] if e.rot[0] == a else 0 for a in 'xyz']
            bb.append(el)
        parts.append({'n': p.name, 'piv': [round(c / U, 5) for c in p.piv], 'pivpx': list(p.piv),
                      'par': index[p.parent] if p.parent else -1, 'q': q, 'bb': bb})
    anims = {}
    for clip, T in CLIPS.items():
        ch = [[i, *(list(c) + [0, 1][len(c) - 2:])[:4]] for i, p in enumerate(pet.parts) for c in p.anim.get(clip, [])]
        for c in ch:
            if c[1] in ('ty', 'hop'): c[2] = round(c[2] / U, 5)
        anims[clip] = {'T': T, 'ch': ch}
    return {'id': pet.id, 'name': pet.title, 'palette': 'AAP-64', 'tw': W, 'th': H, 'idx': 'data:image/png;base64,' + png_b64(idx),
            'slots': slots, 'parts': parts, 'anims': anims, 'lo': lo, 'hi': hi,
            'tris': sum(len(p['q']) for p in parts) * 2}, col


def main(only=None):
    os.makedirs(OUT, exist_ok=True)
    pets, sheet, fails = [], [], []
    for fn in PETS:
        REG.clear()
        pet = fn()
        if only and pet.id not in only: continue
        pet.cull()
        try: pet.check()
        except AssertionError as err: print('  FAIL', err); fails.append(pet.id); continue
        e, col = entry(pet)
        pets.append(e); sheet.append((pet.id, col))
        print(f'  {pet.id:12s} {len(pet.parts):2d} parts, {len(pet.els):2d} pieces, {e["tris"]:4d} triangles, texture {e["tw"]}x{e["th"]}, {len(e["slots"])} colours')
    if fails: sys.exit('failed: ' + ', '.join(fails))
    json.dump({'pets': pets, 'ramps': [[hexs(c) for c in r] for r in RAMPS], 'clips': CLIPS},
              open(os.path.join(OUT, 'pets.json'), 'w'), separators=(',', ':'))
    print('wrote', os.path.relpath(os.path.join(OUT, 'pets.json'), ROOT), len(pets), 'pets')


if __name__ == '__main__':
    main(sys.argv[1:] or None)
