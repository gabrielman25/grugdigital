"""Round 7: rotation-aware z-fight check (incl. the skin's outer head layer), Santa fix,
three new hats with animated textures, user skin shown as-is."""
import math, json, os, shutil
from PIL import Image
import gen3, gen4, gen5
from gen3 import El, Hat, SIDES, shape_paint, mask_paint, cover, rotate, png_b64
from gen5 import REG, ramp, hat_model, normal, RAMPS
from gen4 import flat, edge_fill
from gen2 import lospec, R, FACES


# ------------------------------------------------------------------ z-fight check that understands rotation
def world_faces(hat):
    out = []
    for e in hat.els:
        for fc in e.faces:
            out.append((e.name, [rotate(p, e.rot) for p in e.corners(fc)], e.hole if e.plane else None))
    for nm, a, b in (('head', (-4, 0, -4), (4, 8, 4)), ('skin_hat_layer', (-4.5, -.5, -4.5), (4.5, 8.5, 4.5))):
        cube = El(a, b, None, nm)
        for fc in FACES: out.append((nm, cube.corners(fc), None))
    return out

def inside_quad(p, quad, n, eps=1e-3):
    for i in range(4):
        a, b = quad[i], quad[(i + 1) % 4]
        e = [b[k] - a[k] for k in range(3)]; w = [p[k] - a[k] for k in range(3)]
        c = [e[1] * w[2] - e[2] * w[1], e[2] * w[0] - e[0] * w[2], e[0] * w[1] - e[1] * w[0]]
        if sum(c[k] * n[k] for k in range(3)) > -eps: pass
        else: return False
    return True

def zcheck(hat):
    F = world_faces(hat)
    info = []
    for nm, q, hole in F:
        n = normal(q)
        info.append((nm, q, hole, n, sum(n[k] * q[0][k] for k in range(3))))
    for i in range(len(info)):
        for j in range(i + 1, len(info)):
            a, b = info[i], info[j]
            if a[0] == b[0] or {a[0], b[0]} == {'head', 'skin_hat_layer'}: continue
            d = sum(a[3][k] * b[3][k] for k in range(3))
            if abs(abs(d) - 1) > 1e-6: continue
            if abs(a[4] - math.copysign(1, d) * b[4]) > 1e-4: continue
            # coplanar: sample A, see whether any sample falls inside B (orientation-independent)
            qa, qb = a[1], b[1]
            nb = b[3]
            for s in range(1, 10):
                for t in range(1, 10):
                    p = [qa[0][k] + (qa[1][k] - qa[0][k]) * s / 10 + (qa[3][k] - qa[0][k]) * t / 10 for k in range(3)]
                    if any(h and h[0] < p[0] < h[1] and h[2] < p[2] < h[3] for h in (a[2], b[2])): continue
                    if inside_quad(p, qb, nb) or inside_quad(p, qb[::-1], nb):
                        raise AssertionError(f'{hat.name}: z-fight between {a[0]} and {b[0]}')


# ------------------------------------------------------------------ Santa, fixed
def santa():
    P = lospec('endesga-32')
    hat = Hat('santa_hat', 'Endesga 32')
    RED = ramp(P, 6, 7, 8, 29)
    FUR = ramp(P, 21, 20, 19)
    red, fur = flat(RED, 2), flat(FUR, 2)
    hat.add((-5, 7, -5), (5, 9, 5), fur, 'trim')
    hat.add((-4, 9, -4), (4, 12, 4), red, 'body_0')
    hat.add((-3, 12, -2), (3, 14, 3), red, 'body_1')
    s45 = math.sin(math.radians(45))
    # a z-axis rotation keeps front/back faces in their planes, so each rotated piece
    # gets its own depth: flop_0 +-1.5, flop_1 +-1, pompom -1.25..1.75 (body_1 is -2..3)
    hat.add((-2, 13, -1.5), (2, 17, 1.5), red, 'flop_0', rot=('z', -45, (0, 14, 0)), off=['down'])
    px, py = round(3 * s45, 3), round(14 + 3 * s45, 3)
    hat.add((px - 1, py - 1, -1), (px + 3, py + 1, 1), red, 'flop_1', rot=('z', -45, (px, py, 0)))
    ex, ey = round(px + 3 * s45, 3), round(py - 3 * s45, 3)
    hat.add((ex - 1.5, ey - 1.5, -1.25), (ex + 1.5, ey + 1.5, 1.75), fur, 'pompom', rot=('z', -45, (ex, ey, 0)))
    return hat


# ------------------------------------------------------------------ new, animated
def flamecrown():
    P = lospec('aap-64')
    hat = Hat('flame_crown', 'AAP-64', frames=8, ft=2)
    IRON = ramp(P, 30, 42, 41, 40)
    FIRE = ramp(P, 4, 5, 6, 7, 8, 9)
    def band(e, face, u, v, w, h, Pt, f, r):
        if face in SIDES and v == 0: return FIRE[2 + (1 if (f + int(Pt[0] + Pt[2])) % 4 == 0 else 0)]   # ember rim
        return R(IRON, 2 if face != 'down' else 1)
    # flame tongues: per-column height wobbling over 8 frames; colour by height
    def flame(e, face, u, v, w, h, Pt, f, r):
        a = Pt[0] if face in ('north', 'south') else Pt[2]
        col = math.floor(a + 5)
        hgt = 2.2 + 1.3 * math.sin(col * 1.9 + f / 8 * 2 * math.pi) + .9 * math.sin(col * 3.7 - f / 8 * 4 * math.pi)
        hgt += 1.2 if col in (0, 9, 4, 5) else 0                        # taller at corners and centre
        y = Pt[1] - 9
        if y > hgt: return None
        k = y / max(hgt, .1)
        return FIRE[5] if k < .25 else FIRE[4] if k < .5 else FIRE[3] if k < .75 else FIRE[2]
    hat.add((-5, 6, -5), (5, 9, 5), band, 'band')
    for nm, a, b, fc in (('front', (-5, 9, -4.5), (5, 15, -4.5), 'north'), ('back', (-5, 9, 4.5), (5, 15, 4.5), 'south'),
                         ('left', (-4.5, 9, -5), (-4.5, 15, 5), 'west'), ('right', (4.5, 9, -5), (4.5, 15, 5), 'east')):
        hat.add(a, b, flame, f'flames_{nm}', faces=[fc], glow=[fc])
    return hat


def rainbow():
    P = lospec('sweetie-16')
    hat = Hat('rainbow_beanie', 'Sweetie 16', frames=6, ft=3)
    BANDS = [ramp(P, 1, 2, 3), ramp(P, 2, 3, 4), ramp(P, 3, 4, 12), ramp(P, 6, 5, 12), ramp(P, 8, 10, 11), ramp(P, 0, 1, 2)]
    CUFF = ramp(P, 14, 13, 12)
    def stripes(e, face, u, v, w, h, Pt, f, r):
        k = math.floor(Pt[1] - f) % 6                                  # 1px stripes climbing one pixel per frame
        hi = 1 if (face in SIDES and v == 0) or face == 'up' else 0
        return R(BANDS[k], 1 + hi - (1 if face == 'down' else 0))
    def cuff(e, face, u, v, w, h, Pt, f, r):
        if face in SIDES:
            a = Pt[0] if face in ('north', 'south') else Pt[2]
            return CUFF[1] if math.floor(a) % 2 else CUFF[2]           # ribbing
        return CUFF[1]
    hat.add((-5, 5, -5), (5, 7, 5), cuff, 'cuff')
    hat.add((-5, 7, -5), (5, 10, 5), stripes, 'body')
    hat.add((-4, 10, -4), (4, 12, 4), stripes, 'crown')
    hat.add((-3, 12, -3), (3, 13, 3), stripes, 'top')
    hat.add((-1, 13, -1), (1, 15, 1), stripes, 'pompom', rot=('y', 45, (0, 13, 0)), off=['down'])
    return hat


def visor():
    P = lospec('endesga-32')
    hat = Hat('cyber_visor', 'Endesga 32', frames=10, ft=1)
    SHELL = ramp(P, 25, 24, 23, 22)
    GLASS = ramp(P, 25, 15, 16, 17, 18, 19)
    LED = ramp(P, 6, 7, 26)
    seq = [0, 1, 2, 3, 4, 5, 4, 3, 2, 1]              # scanner ping-pongs across the lens
    def band(e, face, u, v, w, h, Pt, f, r):
        if face == 'north':
            if v in (0, h - 1): return SHELL[2]
            if v in (1, 2):                              # the scan line
                pos = -4.5 + seq[f] * 1.8
                d = abs(Pt[0] - pos)
                return GLASS[5] if d < .6 else GLASS[4] if d < 1.6 else GLASS[3] if d < 2.8 else GLASS[1]
            return GLASS[1]
        return R(SHELL, 1 + (1 if face in SIDES and v == 0 else 0) - (1 if face == 'down' else 0))
    def ear(e, face, u, v, w, h, Pt, f, r):
        if face in ('east', 'west') and abs(Pt[0]) > 5.5 and u == w // 2 and v == 1:
            return LED[2] if f < 5 else LED[0]          # blinking light
        return R(SHELL, 2 + (1 if face in SIDES and v == 0 else 0))
    hat.add((-5, 1, -5), (5, 5, 5), band, 'visor', glow=['north'])
    hat.add((-6, 1, -1), (-5, 5, 1), ear, 'ear_left', glow=['west'])
    hat.add((5, 1, -1), (6, 5, 1), ear, 'ear_right', glow=['east'])
    return hat


HATS = list(gen5.HATS)
HATS[HATS.index(gen5.santa)] = santa
HATS += [flamecrown, rainbow, visor]


