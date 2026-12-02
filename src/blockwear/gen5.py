"""Round 5: recolourable hats (slot-indexed textures), a full player model in the
guide's soft-shaded style with five eye types, skin tones, and three new hats."""
import math, json, os, io, base64
from collections import Counter
from PIL import Image
import gen3, gen4
from gen3 import El, Hat, SIDES, shape_paint, mask_paint, cover, rotate, pack, png_b64

def shade_of(n):
    """Soft front-lit shading like the guide: faces toward the viewer stay white."""
    nx, ny, nz = n
    return round(nx * nx * .86 + (nz * nz) * (1.0 if nz < 0 else .8) + ny * ny * (.93 if ny > 0 else .62), 3)
from gen2 import lospec, FACES, R, HEX
from gen4 import flat, edge_fill, lvl


# ------------------------------------------------------------------ colour slots
class Tok(tuple):
    def __new__(cls, rgb, slot, idx):
        t = super().__new__(cls, rgb); t.slot = slot; t.idx = idx; return t

REG = []
class SlotRamp(list):
    def __init__(self, cols):
        self.slot = len(REG); REG.append(self)
        super().__init__(Tok(c, self.slot, i) for i, c in enumerate(cols))

def slot_ramp(P, *idx):
    return SlotRamp([P[i] for i in idx])
gen4.ramp = slot_ramp
ramp = slot_ramp
hexs = lambda c: '%02x%02x%02x' % tuple(c)


# ------------------------------------------------------------------ hats (new / changed)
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
    # the top bends back in steps: 0 -> 22.5 -> 45 degrees (all Java-legal angles)
    a = math.radians(22.5)
    hat.add((-2, 14, 0), (2, 18, 4), flat(PUR, 2), 'cone_2', rot=('x', 22.5, (0, 15, 0)), off=['down'])
    ty, tz = 15 + 3 * math.cos(a) - 2 * math.sin(a), 3 * math.sin(a) + 2 * math.cos(a)
    ty, tz = round(ty, 3), round(tz, 3)
    hat.add((-1, ty - 1, tz - 1), (1, ty + 5, tz + 1), flat(PUR, 2), 'tip', rot=('x', 45, (0, ty, tz)), off=['down'])
    return hat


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
    # the tip flops over to the wearer's side: 0 -> 45 degrees, then hangs down at -45
    hat.add((-2, 13, -2), (2, 17, 2), red, 'flop_0', rot=('z', -45, (0, 14, 0)), off=['down'])
    px, py = round(3 * s45, 3), round(14 + 3 * s45, 3)
    hat.add((px - 1, py - 1, -1), (px + 3, py + 1, 1), red, 'flop_1', rot=('z', -45, (px, py, 0)))
    ex, ey = round(px + 3 * s45, 3), round(py - 3 * s45, 3)
    hat.add((ex - 1.5, ey - 1.5, -1.5), (ex + 1.5, ey + 1.5, 1.5), fur, 'pompom', rot=('z', -45, (ex, ey, 0)))
    return hat


def chef():
    P = lospec('apollo')
    hat = Hat('chef_hat', 'Apollo')
    WH = ramp(P, 41, 42, 43, 44, 45)
    def pleats(e, face, u, v, w, h, Pt, f, r):
        if face in SIDES:
            a = Pt[0] if face in ('north', 'south') else Pt[2]
            if (math.floor(a) % 2 == 0) and (r == 1 or (a % 1) < .5): return WH[3]
    hat.add((-4, 8, -4), (4, 10, 4), flat(WH, 4, pleats), 'band')
    hat.add((-5, 10, -5), (5, 14, 5), flat(WH, 4), 'puff')
    hat.add((-4, 14, -4), (4, 15, 4), flat(WH, 4), 'top')
    return hat


def mushroom():
    P = lospec('pear36')
    hat = Hat('mushroom_cap', 'Pear36')
    RED = ramp(P, 29, 28, 27, 26)
    SPOT = ramp(P, 16, 15)
    GILL = ramp(P, 2, 3, 25)
    spots = [(-2, 12, -1), (2, 12, 2), (2, 11, -4), (-4, 11, 2), (-5, 10, -3), (5, 10, -1),
             (1, 10, 5), (6, 9, 2), (-6, 9, -2), (2, 9, -6), (-3, 9, 6)]       # 2x2 spots on pixel corners
    def spot(e, face, u, v, w, h, Pt, f, r):
        if face == 'down':
            return GILL[1] if max(abs(Pt[0]), abs(Pt[2])) < 5 else GILL[2]
        for s in spots:
            if math.dist(Pt, s) < 1.0:
                return SPOT[1]
    hat.add((-6, 7, -6), (6, 10, 6), flat(RED, 2, spot), 'cap')
    hat.add((-4, 10, -4), (4, 12, 4), flat(RED, 2, spot), 'dome')
    return hat


HATS = [gen4.crown, gen4.tophat, wizard, gen4.viking, gen4.cowboy, gen4.headphones, gen4.partyhat,
        gen4.halo, gen4.gradcap, gen4.propeller, gen4.catears, santa, chef, mushroom]


# ------------------------------------------------------------------ baking with slot indices
def bake2(hat, els, r, W):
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
    col = Image.new('RGBA', (W, H * hat.F), (0, 0, 0, 0))
    idx = Image.new('RGBA', (W, H * hat.F), (0, 0, 0, 0))
    pc, pi = col.load(), idx.load()
    use, hist = Counter(), {}
    for f in range(hat.F):
        for (e, fc), (w, h), (ax, ay) in zip(faces, rects, pos):
            y0 = ay + f * H
            for u in range(w):
                for v in range(h):
                    c = e.paint(e, fc, u, v, w, h, e.point(fc, (u + .5) / r, (v + .5) / r), f, r)
                    if c is None: continue
                    assert isinstance(c, Tok), (hat.name, e.name)
                    pc[ax + u, y0 + v] = tuple(c) + (255,)
                    pi[ax + u, y0 + v] = (c.slot * 16 + 8, c.idx * 16 + 8, 0, 255)
                    if f == 0:
                        use[c.slot] += 1; hist.setdefault(c.slot, Counter())[c.idx] += 1
            for img in (pc, pi):
                for u in range(-1, w + 1):
                    for v in (-1, h):
                        img[ax + u, y0 + v] = img[ax + min(max(u, 0), w - 1), y0 + min(max(v, 0), h - 1)]
                for v in range(h):
                    for u in (-1, w):
                        img[ax + u, y0 + v] = img[ax + min(max(u, 0), w - 1), y0 + v]
    uv = {(id(e), fc): (ax, ay, ax + w, ay + h) for (e, fc), (w, h), (ax, ay) in zip(faces, rects, pos)}
    slots = [{'id': s, 'cols': [hexs(c) for c in REG[s]], 'base': hist[s].most_common(1)[0][0], 'n': n}
             for s, n in use.most_common()]
    return col, idx, W, H, uv, slots


def hat_model(hat, g, N):
    r = N // 8
    col, idx, W, H, uv, slots = bake2(hat, hat.els, r, 32 * r)
    q, lo, hi = [], [9] * 3, [-9] * 3
    for e in hat.els:
        for fc in e.faces:
            pts = [rotate(p, e.rot) for p in e.corners(fc)]
            wp = [(p[0] / 8, (p[1] - 4) / 8, p[2] / 8) for p in pts]
            for p in wp:
                for i in range(3): lo[i] = min(lo[i], p[i]); hi[i] = max(hi[i], p[i])
            u1, v1, u2, v2 = uv[(id(e), fc)]
            UV = [(u1, v1), (u2, v1), (u2, v2), (u1, v2)]
            n = normal(pts)
            glow = fc in e.glow
            sides = [((0, 1, 2, 3), n)] + ([((1, 0, 3, 2), [-k for k in n])] if e.plane else [])
            for order, nn in sides:
                q.append([round(c, 4) for i in order for c in wp[i]] + [c for i in order for c in UV[i]] +
                         [1.0 if glow else round(shade_of(nn), 3)])
    return {'n': N, 'g': g, 'name': hat.name, 'tw': W, 'th': H, 'F': hat.F, 'ft': hat.ft,
            'idx': 'data:image/png;base64,' + png_b64(idx), 'slots': slots, 'q': q, 'lo': lo, 'hi': hi}, col


def normal(pts):
    e1 = [pts[1][i] - pts[0][i] for i in range(3)]; e2 = [pts[3][i] - pts[0][i] for i in range(3)]
    n = [e2[1] * e1[2] - e2[2] * e1[1], e2[2] * e1[0] - e2[0] * e1[2], e2[0] * e1[1] - e2[1] * e1[0]]
    L = math.sqrt(sum(k * k for k in n)); return [k / L for k in n]


# ------------------------------------------------------------------ player
# skin ramps follow the guide: [deep, bead, soft, band, base] -- cool shadows on a light base
TONES = [
    ['2b1f33', '3f2b3a', '4f3439', '5f3d36', '6b4436'],
    ['3c2a38', '583a3e', '6e4740', '82533f', '8f5c43'],
    ['4e3540', '704b45', '8c5c48', 'a26b4b', 'b07650'],
    ['634a52', '8e675d', 'ad7c63', 'c58f66', 'd39b6c'],
    ['6a5862', '977b70', 'b8957c', 'cfa883', 'dcb48a'],
    ['806a78', 'b49290', 'd5b0a0', 'ecc6a8', 'f6d2b0'],
    ['8f7c94', 'c3a3ae', 'e2c3c0', 'f6dccf', 'ffe8d8'],
    ['6d93b8', 'a3c4df', 'c6dff1', 'eaf4fc', 'ffffff'],      # the guide's own colours
]
EYE_RAMPS = [   # [deep, lash, mid, iris, light]
    ['2c4462', '46698e', '5f92c2', '00a2ff', '8fd8ff'],
    ['173c3c', '2a5f5a', '3f8c7f', '12c9a6', '8ff2dc'],
    ['1c3a2a', '2e5e42', '4a8a5c', '3fcf63', 'b2f2a4'],
    ['2e1d16', '4a2f22', '734a33', 'b5703a', 'f0b878'],
    ['2e2346', '4a3a70', '6f58a3', 'a46cff', 'd9c2ff'],
    ['3e1a24', '6a2a36', '9c3c48', 'ff3d5a', 'ffb0b8'],
    ['24242c', '3c3c48', '5e5e6e', '9a9aae', 'dadae6'],
]
WHITE = ['c6dff1', 'ffffff']
EYES = ['chibi', 'tall', 'classic', 'big', 'layer']
EYE_MASKS = {   # (base layer rows, second layer rows), row 0 = top of the face
    'chibi':   ({5: "..L..L.."}, {}),
    'tall':    ({3: "..L..L..", 4: "..I..I..", 5: "..I..I.."}, {}),
    'classic': ({4: ".LL..LL.", 5: ".WI..IW."}, {}),
    'big':     ({3: ".LL..LL.", 4: ".DI..ID.", 5: ".DI..ID."}, {4: "..S..S.."}),
    'layer':   ({4: ".LL..LL.", 5: ".DW..WD."}, {5: "..P..P.."}),
}
TOK = {'L': (1, 1), 'D': (1, 2), 'I': (1, 3), 'P': (1, 3), 'W': (2, 1), 'S': (2, 1)}

def parts(arms):
    aw = 4 if arms == 'wide' else 3
    base = [('head', (0, 0), (8, 8, 8), (-4, 24, -4), (4, 32, 4), 0),
            ('body', (16, 16), (8, 12, 4), (-4, 12, -2), (4, 24, 2), 0),
            ('arm_r', (40, 16), (aw, 12, 4), (4, 12, -2), (4 + aw, 24, 2), 0),
            ('arm_l', (32, 48), (aw, 12, 4), (-4 - aw, 12, -2), (-4, 24, 2), 0),
            ('leg_r', (0, 16), (4, 12, 4), (0, 0, -2), (4, 12, 2), 0),
            ('leg_l', (16, 48), (4, 12, 4), (-4, 0, -2), (0, 12, 2), 0)]
    layer = {'head': ('hat', (32, 0), .5), 'body': ('jacket', (16, 32), .25), 'arm_r': ('sleeve_r', (40, 32), .25),
             'arm_l': ('sleeve_l', (48, 48), .25), 'leg_r': ('pants_r', (0, 32), .25), 'leg_l': ('pants_l', (0, 48), .25)}
    out = list(base)
    for name, uv0, dims, f, t, _ in base:
        nm, uv, k = layer[name]
        out.append((nm, uv, dims, tuple(c - k for c in f), tuple(c + k for c in t), 1))
    return out

def regions(uv0, dims):
    u0, v0 = uv0; w, h, d = dims
    return {'up': (u0 + d, v0, w, d), 'down': (u0 + d + w, v0, w, d), 'east': (u0, v0 + d, d, h),
            'north': (u0 + d, v0 + d, w, h), 'west': (u0 + d + w, v0 + d, d, h), 'south': (u0 + 2 * d + w, v0 + d, w, h)}

def skin_corners(f, t, face):
    (x1, y1, z1), (x2, y2, z2) = f, t
    return {'north': [(x2, y2, z1), (x1, y2, z1), (x1, y1, z1), (x2, y1, z1)],
            'south': [(x1, y2, z2), (x2, y2, z2), (x2, y1, z2), (x1, y1, z2)],
            'east':  [(x2, y2, z2), (x2, y2, z1), (x2, y1, z1), (x2, y1, z2)],
            'west':  [(x1, y2, z1), (x1, y2, z2), (x1, y1, z2), (x1, y1, z1)],
            'up':    [(x2, y2, z2), (x1, y2, z2), (x1, y2, z1), (x2, y2, z1)],
            'down':  [(x2, y1, z1), (x1, y1, z1), (x1, y1, z2), (x2, y1, z2)]}[face]

def skin_tok(part, face, s, t, Wt, Ht, r, P, eye):
    """(slot, shade): slot 0 skin [deep,bead,soft,band,base], 1 eyes, 2 white."""
    base, over = EYE_MASKS[eye]
    x = P[0]
    corner = s in (0, Wt - 1) and t in (0, Ht - 1)
    if part == 'hat':                                   # second layer: eye sparkle / pupils + corner beads
        if face == 'north' and t in over and over[t][s] != '.': return TOK[over[t][s]]
        return (0, 2) if corner else None
    if part in ('sleeve_r', 'sleeve_l'):
        return (0, 2) if corner and abs(abs(x) - 4) > .8 else None
    if part in ('pants_r', 'pants_l'):
        return (0, 2) if corner and abs(x) > .8 else None
    if part == 'jacket': return None
    if part == 'head':
        if face == 'north' and t in base and base[t][s] != '.': return TOK[base[t][s]]
        return (0, 4)
    if part == 'body':
        return (0, 3) if (face in SIDES and t < 2) or face == 'down' else (0, 4)
    inner = abs(abs(x) - 4) < 1 if part.startswith('arm') else abs(x) < 1        # column next to body / other leg
    near = abs(abs(x) - 4) < 2 if part.startswith('arm') else abs(x) < 2
    if face in ('north', 'south') and 1 <= t <= 10:
        if inner: return (0, 1) if t in (1, 10) else (0, 2)                       # the crease "bracket"
        if near and t in (1, 10): return (0, 1)
    if part.startswith('leg') and face in SIDES and t < 1: return (0, 3)
    return (0, 4)

def player_skin(r, arms, eye):
    S = 64 * r
    img = Image.new('RGBA', (S, S), (0, 0, 0, 0)); px = img.load()
    for name, uv0, dims, f, t, layer in parts(arms):
        for face, (ru, rv, rw, rh) in regions(uv0, dims).items():
            C = skin_corners(f, t, face)
            Wt, Ht = rw * r, rh * r
            for s in range(Wt):
                for tt in range(Ht):
                    a, b = (s + .5) / Wt, (tt + .5) / Ht
                    P = tuple(C[0][i] + (C[1][i] - C[0][i]) * a + (C[3][i] - C[0][i]) * b for i in range(3))
                    tok = skin_tok(name, face, s, tt, Wt, Ht, r, P, eye)
                    if tok: px[ru * r + s, rv * r + tt] = (tok[0] * 16 + 8, tok[1] * 16 + 8, 0, 255)
    return img

def colourise(idx, tone, eyeramp=0):
    """Apply a skin tone / eye colour to an index-coded skin."""
    out = Image.new('RGBA', idx.size, (0, 0, 0, 0)); po, pi = out.load(), idx.load()
    ramps = [TONES[tone], EYE_RAMPS[eyeramp], WHITE]
    for x in range(idx.size[0]):
        for y in range(idx.size[1]):
            p = pi[x, y]
            if p[3]: po[x, y] = HEX(ramps[(p[0] - 8) // 16][(p[1] - 8) // 16]) + (255,)
    return out

def player_quads(r, arms):
    q = []
    for name, uv0, dims, f, t, layer in parts(arms):
        if name == 'jacket': continue
        for face, (ru, rv, rw, rh) in regions(uv0, dims).items():
            C = skin_corners(f, t, face)
            wp = [(p[0] / 8, (p[1] - 28) / 8, p[2] / 8) for p in C]
            u1, v1, u2, v2 = ru * r, rv * r, (ru + rw) * r, (rv + rh) * r
            UV = [(u1, v1), (u2, v1), (u2, v2), (u1, v2)]
            q.append([round(c, 4) for p in wp for c in p] + [c for p in UV for c in p] + [round(shade_of(normal(C)), 3)])
    return q


# ------------------------------------------------------------------ recolour palette (Resurrect 64 ramps)
RES = lospec('resurrect-64')
RAMPS = [[hexs(RES[i]) for i in ix] for ix in [
    (0, 1, 2, 6, 7), (6, 7, 8, 9, 9), (10, 11, 12, 13, 63), (14, 15, 16, 17, 18), (19, 20, 21, 22, 23),
    (20, 17, 18, 28, 9), (24, 25, 26, 27, 28), (29, 30, 31, 32, 33), (34, 35, 36, 37, 38),
    (39, 40, 41, 42, 43), (44, 45, 46, 47, 48), (49, 50, 51, 52, 53), (54, 55, 56, 57, 62),
    (58, 59, 60, 61, 62), (0, 49, 54, 3, 4)]]
