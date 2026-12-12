"""The Allumeria player model for /allumeria-skin-creator/, and the hats fitted to its 6 x 6 x 6 head.

The body (boxes and their 64 x 64 texture layout) is taken from the Allumeria character model reference: head 6^3,
neck 4x1x3, torso 6x11x3, arms and legs 3x12x3, facing +Z, feet at y = 0. Here it is turned to face -Z like the
classic model, so the same hats and camera work for both.

Fitting a hat: every hat is drawn for the classic 8 x 8 x 8 head. For the 6-wide head each hat loses one pixel on each
side of the centre (x and z: |x| <= 1 stays, |x| >= 2 moves in by 1) and two pixels of height (y -> y - 2, the
bottom two rows of the head fold to 0). Textures are resampled the same way: a texel of the fitted hat shows the
classic hat's texel at the matching place, so nothing is stretched. Native is 1 texel per pixel, x2 is 2.
"""
import math, copy
from gen3 import El, Hat, SIDES, rotate
from gen2 import FACES, TAN
import gen7

HEAD = ((-3, 0, -3), (3, 6, 3))                    # head-local, like the classic hats (head bottom at y = 0)
HAT_LAYER = ((-3.5, -.5, -3.5), (3.5, 6.5, 3.5))   # the skin's 7^3 hat cube

def fx(x):
    a = abs(x)
    if a <= 1: return x
    if a < 2: return math.copysign(1, x)
    return x - math.copysign(1, x)

def fy(y): return max(0.0, y - 2)

def fx_inv(x): return x if abs(x) < 1 else x + math.copysign(1, x)
def fy_inv(y): return y + 2

def tf(p): return (fx(p[0]), fy(p[1]), fx(p[2]))
def tf_inv(p): return (fx_inv(p[0]), fy_inv(p[1]), fx_inv(p[2]))


class FitHat(Hat):
    """A hat on the Allumeria head: same checks as the classic ones, with this head's size."""
    def solid(self, p):
        (a, b) = HEAD
        if all(a[i] < p[i] < b[i] for i in range(3)): return True
        for e in self.els:
            if e.plane or e.rot: continue
            if all(e.f[i] < p[i] < e.t[i] for i in range(3)): return True
        return False

    def check(self):
        for e in self.els:
            if e.rot or e.plane: continue
            for i in range(3):
                assert e.f[i].is_integer() and e.t[i].is_integer(), (self.name, e.name, 'off grid')


# Pieces whose fitted size is set by hand (fitted coordinates, by axis 0 x, 1 y, 2 z): where the automatic fit
# would put two faces in one plane, or where the piece belongs at this head's eyes.
OVERRIDE = {
    ('wizard_hat', 'tip'): {0: (-.5, .5)},              # narrower than the cone under it (both turn about x)
    ('santa_hat', 'flop_0'): {2: (-1.5, 1.5)},          # each z-turned piece keeps its own depth
    ('santa_hat', 'flop_1'): {2: (-.5, .5)},
    ('santa_hat', 'pompom'): {2: (-1.25, 1.75)},
    ('crown', 'cross_a'): {0: (-2, 2)},                 # the cross on top keeps its arms
    ('crown', 'cross_b'): {2: (-2, 2)},
    ('cyber_visor', 'visor'): {1: (1, 4)},              # over this head's eye rows
    ('cyber_visor', 'ear_left'): {1: (1, 4)},
    ('cyber_visor', 'ear_right'): {1: (1, 4)},
    ('lace_bonnet', 'shell'): {1: (1, 7)},              # its rim stays clear of this head's base
    ('lace_bonnet', 'brim_left'): {1: (1, 7)},
    ('lace_bonnet', 'brim_right'): {1: (1, 7)},
    ('fawn_ears', 'bow'): {2: (-1.5, -1.5)},           # stays half a pixel in front of the band
    ('princess_tiara', 'crest'): {2: (-1.5, -1.5)},
    ('pink_santa_hat', 'flop_0'): {2: (-1.5, 1.5)},     # as the Santa hat
    ('pink_santa_hat', 'flop_1'): {2: (-.5, .5)},
    ('pink_santa_hat', 'pompom'): {2: (-1.25, 1.75)},
    ('wanderer_hood', 'shell'): {1: (-1, 7)},             # hangs below this head's base, as on the classic head
    ('wanderer_hood', 'brim_left'): {1: (-1, 7)},
    ('wanderer_hood', 'brim_right'): {1: (-1, 7)},
    ('space_helmet', 'shell'): {1: (-1, 7)},
    ('dino_hood', 'shell'): {1: (-1, 7)},                 # the mall pack's hood hangs below the base like the wanderer's
    ('dino_hood', 'cheek_left'): {1: (-1, 7)},
    ('dino_hood', 'cheek_right'): {1: (-1, 7)},
    ('chicken_hat', 'body'): {0: (-3, 3)},                # the hen keeps her classic width, so her head and comb
    ('chicken_hat', 'hen_head'): {0: (-2, 2)},            # stay narrower than the body under them
    ('chicken_hat', 'foot_left'): {0: (-4, -2)},
    ('chicken_hat', 'foot_right'): {0: (2, 4)},
    ('gamer_headset', 'boom'): {1: (1, 2)},               # the mic's boom keeps a little height on this head
    ('gamer_headset', 'mic'): {1: (0, 3)},
    ('great_helm', 'shell'): {1: (-1, 7)},
    ('unicorn_horn', 'mane_top'): {2: (2, 5)},          # clear of the band
    ('unicorn_horn', 'horn_0'): {0: (-1.5, 1.5)},       # keeps its width, clear of the ears              # covers the whole head, as on the classic head
    ('jester_hat', 'point_left_0'): {2: (-1.5, 1.5)},        # each turned piece keeps its own depth (as the Santa hat)
    ('jester_hat', 'point_left_1'): {2: (-1, 1)},
    ('jester_hat', 'point_left_2'): {2: (-0.75, 1.25)},
    ('jester_hat', 'point_left_bell'): {2: (-1.25, 0.75)},
    ('jester_hat', 'point_right_0'): {2: (-1.5, 1.5)},
    ('jester_hat', 'point_right_1'): {2: (-1, 1)},
    ('jester_hat', 'point_right_2'): {2: (-0.75, 1.25)},
    ('jester_hat', 'point_right_bell'): {2: (-1.25, 0.75)},
    ('jester_hat', 'point_back_0'): {0: (-1.5, 1.5)},
    ('jester_hat', 'point_back_1'): {0: (-1, 1)},
    ('jester_hat', 'point_back_2'): {0: (-0.75, 1.25)},
    ('jester_hat', 'point_back_bell'): {0: (-1.25, 0.75)},
}
AX = 'xyz'

def wrap(old, maps):
    """Paint the fitted element by sampling the classic element's texture at the matching place.
    maps[k] is how axis k was fitted: ('fit',), ('shift', d) or ('rel', old_lo, old_hi, new_lo, new_hi)."""
    def back(Pt):
        q = []
        for k in range(3):
            m = maps[k]
            if m[0] == 'fit': q.append(fy_inv(Pt[k]) if k == 1 else fx_inv(Pt[k]))
            elif m[0] == 'shift': q.append(Pt[k] - m[1])
            elif m[4] == m[3]: q.append(m[1])                  # a plane's own axis
            else: q.append(m[1] + (Pt[k] - m[3]) / (m[4] - m[3]) * (m[2] - m[1]))
        return q
    def p(e, face, u, v, w, h, Pt, f, r):
        q = back(Pt)
        tl = old.corners(face)[0]; a, b = TAN[face]
        ow, oh = (int(round(d * r)) for d in old.dims(face))
        uo = min(ow - 1, max(0, math.floor(sum((q[k] - tl[k]) * a[k] for k in range(3)) * r)))
        vo = min(oh - 1, max(0, math.floor(sum((q[k] - tl[k]) * b[k] for k in range(3)) * r)))
        return old.paint(old, face, uo, vo, ow, oh, old.point(face, (uo + .5) / r, (vo + .5) / r), f, r)
    return p


def fit(hat):
    """The classic hat -> the same hat fitted to the Allumeria head. Plain pieces are fitted on every axis. A turned
    piece moves with its pivot and keeps its size, except along the axis it turns about, which is fitted (so its size
    in pixels, and with it the texel count, never becomes fractional)."""
    out = FitHat(hat.name, hat.palette, hat.F, hat.ft)
    for e in hat.els:
        piv = e.rot[2] if e.rot else None
        npiv = tf(piv) if piv else None
        a, b, maps = [0] * 3, [0] * 3, [None] * 3
        for k in range(3):
            fk = fy if k == 1 else fx
            if e.rot and AX[k] != e.rot[0]:
                d = npiv[k] - piv[k]; a[k], b[k] = e.f[k] + d, e.t[k] + d; maps[k] = ('shift', d)
            else:
                a[k], b[k] = fk(e.f[k]), fk(e.t[k]); maps[k] = ('fit',)
            o = OVERRIDE.get((hat.name, e.name), {}).get(k)
            if o:
                a[k], b[k] = o; maps[k] = ('rel', e.f[k], e.t[k], o[0], o[1])
        thin = [k for k in range(3) if b[k] - a[k] < 1e-9]
        if len(thin) > (1 if e.plane else 0) or (e.plane and not thin):
            continue                                            # folded away entirely
        for k in range(3):                                      # whole pixels, so texels stay square
            assert abs((b[k] - a[k]) - round(b[k] - a[k])) < 1e-6, (hat.name, e.name, AX[k], b[k] - a[k])
        rot = (e.rot[0], e.rot[1], npiv) if e.rot else None
        n = El(tuple(a), tuple(b), None, e.name, faces=list(e.faces) if e.plane else None,
               off=[fc for fc in FACES if fc not in e.faces] if not e.plane else (), rot=rot, glow=e.glow,
               hole=(fx(e.hole[0]), fx(e.hole[1]), fx(e.hole[2]), fx(e.hole[3])) if e.hole else None)
        n.paint = wrap(e, maps)
        out.els.append(n)
    return out


def zcheck(hat):
    """gen7.zcheck with this head and hat layer."""
    def world_faces(h):
        out = []
        for e in h.els:
            for fc in e.faces:
                out.append((e.name, [rotate(p, e.rot) for p in e.corners(fc)], e.hole if e.plane else None))
        for nm, (a, b) in (('head', HEAD), ('skin_hat_layer', HAT_LAYER)):
            cube = El(a, b, None, nm)
            for fc in FACES: out.append((nm, cube.corners(fc), None))
        return out
    saved = gen7.world_faces
    gen7.world_faces = world_faces
    try: gen7.zcheck(hat)
    finally: gen7.world_faces = saved


# ------------------------------------------------------------------ the body
BOXES = {   # size, texture uv, centre (Allumeria's own coordinates: facing +Z)
    'head':  ([6, 6, 6], [0, 0], [0, 27, 0]),
    'neck':  ([4, 1, 3], [0, 26], [0, 23.5, 0]),
    'torso': ([6, 11, 3], [0, 12], [0, 17.5, 0]),
    'armL':  ([3, 12, 3], [40, 49], [-4.5, 17, 0]),
    'armR':  ([3, 12, 3], [52, 49], [4.5, 17, 0]),
    'legL':  ([3, 12, 3], [0, 49], [-1.5, 6, 0]),
    'legR':  ([3, 12, 3], [12, 49], [1.5, 6, 0]),
}
LEG_INSET = .02   # legs pulled in and down by a fiftieth of a pixel: no shared planes with the torso or each other

def box_faces(size, uv, c, inset=0):
    """Allumeria's box net: (name, corners TL TR BR BL as seen from outside, texture rect)."""
    w, h, d = size; u, v = uv; x, y, z = w / 2, h / 2, d / 2
    xi, zi, top = x - inset, z - inset, y - inset
    P = lambda a, b, cc: (c[0] + a, c[1] + b, c[2] + cc)
    return [('top',    [P(-xi, top, -zi), P(xi, top, -zi), P(xi, top, zi), P(-xi, top, zi)], (u + d, v, w, d)),
            ('bottom', [P(-xi, -y, zi), P(xi, -y, zi), P(xi, -y, -zi), P(-xi, -y, -zi)], (u + d + w, v, w, d)),
            ('left',   [P(-xi, top, -zi), P(-xi, top, zi), P(-xi, -y, zi), P(-xi, -y, -zi)], (u, v + d, d, h)),
            ('front',  [P(-xi, top, zi), P(xi, top, zi), P(xi, -y, zi), P(-xi, -y, zi)], (u + d, v + d, w, h)),
            ('right',  [P(xi, top, zi), P(xi, top, -zi), P(xi, -y, -zi), P(xi, -y, zi)], (u + d + w, v + d, d, h)),
            ('back',   [P(xi, top, -zi), P(-xi, top, -zi), P(-xi, -y, -zi), P(xi, -y, -zi)], (u + 2 * d + w, v + d, w, h))]

PIVOTS = {'armL': (-4.5, 21.5, 0), 'armR': (4.5, 21.5, 0), 'legL': (-1.5, 12, 0), 'legR': (1.5, 12, 0)}   # shoulders, hips

def body_parts(shade, normal):
    """Quads per body part, in viewer space: turned to face -Z, head centre (y 27) at the origin, 8 pixels = 1.
    Each part carries its swing pivot (viewer space) for the walk."""
    W = lambda p: (-p[0] / 8, (p[1] - 27) / 8, -p[2] / 8)
    out = {}
    for name, (size, uv, c) in BOXES.items():
        q = []
        for face, C, (u, v, w, h) in box_faces(size, uv, c, LEG_INSET if name.startswith('leg') else 0):
            C = [(-p[0], p[1], -p[2]) for p in C]
            wp = [(p[0] / 8, (p[1] - 27) / 8, p[2] / 8) for p in C]
            UV = [(u, v), (u + w, v), (u + w, v + h), (u, v + h)]
            q.append([round(k, 4) for p in wp for k in p] + [k for p in UV for k in p] + [shade(normal(C))])
        out[name] = {'q': q, 'pivot': [round(k, 4) for k in W(PIVOTS[name])] if name in PIVOTS else None}
    return out

# which classic part and face each Allumeria face takes its clothes from (character's right = classic 'R')
PART_FROM = {'torso': 'body', 'armL': 'rarm', 'armR': 'larm', 'legL': 'rleg', 'legR': 'lleg'}
FACE_FROM = {'front': 'F', 'back': 'B', 'left': 'R', 'right': 'L', 'top': 'U', 'bottom': 'D'}
CLASSIC_UV = {'head': (0, 0, 8, 8, 8), 'body': (16, 16, 8, 12, 4), 'rarm': (40, 16, 4, 12, 4), 'larm': (32, 48, 4, 12, 4),
              'rleg': (0, 16, 4, 12, 4), 'lleg': (16, 48, 4, 12, 4)}

def classic_rect(part, f):
    u, v, w, h, d = CLASSIC_UV[part]
    return {'U': (u + d, v, w, d), 'D': (u + d + w, v, w, d), 'R': (u, v + d, d, h), 'F': (u + d, v + d, w, h),
            'L': (u + d + w, v + d, d, h), 'B': (u + 2 * d + w, v + d, w, h)}[f]

def convert_clothes(src, scale=1, whole=False):
    """A classic clothing layer (64 x 64, or 128 x 128 with scale 2) -> the Allumeria layout at the same scale. Faces are resampled at evenly spaced texel centres
    (8 -> 6 keeps columns 0 2 3 4 6 7), so edges and the centre seam survive. Bottoms are flipped to match."""
    from PIL import Image
    k = scale
    out = Image.new('RGBA', (64 * k, 64 * k), (0, 0, 0, 0)); ps, po = src.load(), out.load()
    parts = dict(PART_FROM, head='head', neck='body') if whole else PART_FROM      # whole: a full skin (the mannequin), head and neck too
    for name, part in parts.items():
        size, uv, c = BOXES[name]
        for face, _, rect in box_faces(size, uv, c):
            u, v, w, h = (x * k for x in rect)
            su, sv, sw, sh = (x * k for x in classic_rect(part, FACE_FROM[face]))
            for s in range(w):
                for t in range(h):
                    x = su + min(sw - 1, int((s + .5) * sw / w))
                    tt = (h - 1 - t) if face == 'bottom' else t
                    y = sv + min(sh - 1, int((tt + .5) * sh / h))
                    po[u + s, v + t] = ps[x, y]
    return out

ALLUM_REGIONS = {name: {face: rect for face, _, rect in box_faces(size, uv, c)} for name, (size, uv, c) in BOXES.items()}
