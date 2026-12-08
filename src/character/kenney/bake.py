#!/usr/bin/env python3
"""Bake Kenney's Animated Characters (CC0, www.kenney.nl) for the Character Studio's Kenney maker.

    python3 src/character/kenney/bake.py "path/to/kenny Characters"

For each of the pack's four bodies (feminine, large, medium, small) it writes character/kenney/<body>.json: the model as
the studio's renderer wants it, arms lowered from the T-pose, scaled to the blocky avatar's height (5.25), feet on the
floor, cut into four meshes (each {p, n, t}, three corners per triangle):

  upper   torso and arms, mapped onto the 585 x 559 shirt template: drawn with the studio's own shirt texture
  legs    legs and feet, mapped onto the pants template: drawn with the studio's own pants texture
  skin    hands and neck: drawn in the skin colour
  head    the Kenney head with the pack's own texture coordinates: drawn with one of the pack's skins, or left out
          and the blocky head put on in its place

plus where the neck ends, how wide the head is, and (for the proportion sliders) the joints and, per corner, how much
of it is arm (`a`, negative on the character's right), leg (`l`) and head (`h`). It also copies the pack's five skins (only their heads are used) and
its licence. The pack's own body texture coordinates are not used: they are flat projections where front and back
share pixels, so a shirt could not have a back.

How a body part gets its template pixel: each triangle belongs to the part its bones weigh most (torso, an arm, a leg),
its face (front, back, the character's right, left, top, bottom) is read from its normal in the rest pose, and its place
on that face from where it sits in the part's box. Arms are measured along the T-pose arm (shoulder to wrist is top
to bottom of the sleeve; the hands stay bare). Feet belong to the legs, and a foot's top counts as the leg's front, so the bottom of the pants
(the shoes) covers the whole foot. The head is left alone, so clothes can never cover the face.
"""
import json, os, shutil, struct, sys
import numpy as np
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
OUT = os.path.join(ROOT, 'character', 'kenney')
BODIES = {'feminine': 'character-feminine', 'large': 'character-large', 'medium': 'character-medium', 'small': 'character-small'}
SKINS = ['adventurer', 'criminal-masculine', 'cyborg-feminine', 'skater-feminine', 'skater-masculine']
HEIGHT, ARM_DOWN = 5.25, np.radians(72)

# Roblox classic clothing template rects [x, y, w, h] (the studio's TORSO / RLIMB / LLIMB)
TORSO = dict(F=(231, 74, 128, 128), B=(427, 74, 128, 128), R=(165, 74, 64, 128), L=(361, 74, 64, 128), U=(231, 8, 128, 64), D=(231, 204, 128, 64))
RLIMB = dict(L=(19, 355, 64, 128), B=(85, 355, 64, 128), R=(151, 355, 64, 128), F=(217, 355, 64, 128), U=(217, 289, 64, 64), D=(217, 485, 64, 64))
LLIMB = dict(F=(308, 355, 64, 128), L=(374, 355, 64, 128), B=(440, 355, 64, 128), R=(506, 355, 64, 128), U=(308, 289, 64, 64), D=(308, 485, 64, 64))
KEEP, SHIRT, PANTS, BOTH, SKIN = 0, 1, 2, 3, 4

COMP = {5120: ('b', 1), 5121: ('B', 1), 5122: ('h', 2), 5123: ('H', 2), 5125: ('I', 4), 5126: ('f', 4)}
NUM = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}


def load(path):
    b = open(path, 'rb').read()
    n = struct.unpack('<I', b[12:16])[0]
    j = json.loads(b[20:20 + n]); bin_ = b[20 + n + 8:]

    def acc(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; c, size = COMP[a['componentType']]; k = NUM[a['type']]
        off = v.get('byteOffset', 0) + a.get('byteOffset', 0); stride = v.get('byteStride') or size * k
        raw = np.frombuffer(bin_, dtype=np.uint8, count=stride * (a['count'] - 1) + size * k, offset=off)
        idx = (np.arange(a['count'])[:, None] * stride + np.arange(size * k)[None, :]).reshape(-1)
        out = raw[idx].view(np.dtype('<' + c)).reshape(a['count'], k).astype(np.float64)
        if a.get('normalized'): out /= {'B': 255, 'H': 65535, 'b': 127, 'h': 32767}[c]
        return out
    pr = j['meshes'][0]['primitives'][0]; at = pr['attributes']; sk = j['skins'][0]
    names = [j['nodes'][n].get('name', '') for n in sk['joints']]
    ibm = acc(sk['inverseBindMatrices']).reshape(-1, 4, 4).transpose(0, 2, 1)      # column-major in the file
    jpos = np.array([np.linalg.inv(m)[:3, 3] for m in ibm])
    return dict(p=acc(at['POSITION']), n=acc(at['NORMAL']), t=acc(at['TEXCOORD_0']), j=acc(at['JOINTS_0']).astype(int), w=acc(at['WEIGHTS_0']),
                i=acc(pr['indices']).astype(int).reshape(-1, 3), names=names, jpos=jpos)


def part_of(name):
    n = name
    if n in ('Head',): return 'head'
    if n in ('Neck',): return 'neck'
    for side, tag in (('Right', 'r'), ('Left', 'l')):
        if n.startswith(side):
            rest = n[len(side):]
            if rest.startswith('Hand'): return tag + 'hand'
            if rest.startswith(('Arm', 'ForeArm')): return tag + 'arm'
            if rest.startswith(('UpLeg', 'Leg')): return tag + 'leg'
            if rest.startswith(('Foot', 'Toe')): return tag + 'foot'
            if rest.startswith('Shoulder'): return 'torso'
    return 'torso'


def bake(body, src):
    m = load(os.path.join(src, 'Models', 'GLB format', BODIES[body] + '.glb'))
    P, N, T, I = m['p'], m['n'], m['t'], m['i']
    parts = [part_of(n) for n in m['names']]; kinds = sorted(set(parts))
    # how much of each vertex belongs to each part
    W = {k: np.zeros(len(P)) for k in kinds}
    for c in range(4):
        for v, (j, w) in enumerate(zip(m['j'][:, c], m['w'][:, c])):
            if w > 0: W[parts[j]][v] += w
    tri_part = []
    for tri in I:
        s = {k: W[k][tri].sum() for k in kinds}; tri_part.append(max(s, key=s.get))
    tri_part = np.array(tri_part)
    # a straight hem and a bare neck: between torso and legs the hip joints' height decides, not the bone weights (which
    # zigzag from triangle to triangle), and whatever of the torso is above the neck joint is skin
    jy = lambda n: m['jpos'][m['names'].index(n)][1]
    hip, neck_y = (jy('LeftUpLeg') + jy('RightUpLeg')) / 2, jy('Neck')
    # cut every triangle that crosses the hip line or the neck line along it, so the hem and the collar are level lines
    def mid(i, j, level):
        nonlocal P, N, T
        t = (level - P[i, 1]) / (P[j, 1] - P[i, 1]); mixv = lambda A: A[i] + (A[j] - A[i]) * t
        P = np.vstack([P, mixv(P)]); N = np.vstack([N, mixv(N)]); T = np.vstack([T, mixv(T)])
        for kk in kinds: W[kk] = np.append(W[kk], mixv(W[kk]))
        return len(P) - 1
    for level, who in ((hip, ('torso', 'rleg', 'lleg')), (neck_y, ('torso',))):     # the hem, then the collar
        newI, newPart = [], []
        for tri, part in zip(I, tri_part):
            ys = P[tri, 1]; up = ys > level
            if part not in who or up.all() or (~up).all() or np.abs(ys - level).min() < 1e-6: newI.append(list(tri)); newPart.append(part); continue
            lone = int(np.where(up == (up.sum() == 1))[0][0]); a_, b_, c_ = tri[lone], tri[(lone + 1) % 3], tri[(lone + 2) % 3]
            ab, ac = mid(a_, b_, level), mid(a_, c_, level)
            newI += [[a_, ab, ac], [ab, b_, c_], [ab, c_, ac]]; newPart += [part] * 3
        I, tri_part = np.array(newI), np.array(newPart)
    cen = P[I].mean(1)
    for f in range(len(I)):
        if tri_part[f] in ('torso', 'rleg', 'lleg'):
            if cen[f, 1] < hip: tri_part[f] = 'rleg' if cen[f, 0] < 0 else 'lleg'
            else: tri_part[f] = 'neck' if cen[f, 1] > neck_y else 'torso'
    fn = np.cross(P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]]); fn /= np.maximum(np.linalg.norm(fn, axis=1, keepdims=True), 1e-9)

    def box(sel):   # the box around the vertices that mostly belong to these parts
        v = np.zeros(len(P), bool)
        for k in sel: v |= W.get(k, np.zeros(len(P))) > 0.5
        return P[v].min(0), P[v].max(0)

    def unit(a, lo, hi): return np.clip((a - lo) / max(hi - lo, 1e-6), 0.03, 0.97)

    code = np.zeros(len(I), int); TX = np.zeros((len(I), 3, 2))
    for f, (tri, part) in enumerate(zip(I, tri_part)):
        nx, ny, nz = fn[f]; ax, ay, az = abs(nx), abs(ny), abs(nz); p = P[tri]
        if part == 'head': code[f] = KEEP; continue
        if part in ('neck', 'rhand', 'lhand'): code[f] = SKIN; continue      # hands stay bare: a long sleeve stops at the wrist
        if part == 'torso':
            lo, hi = box(['torso']); R = TORSO; code[f] = BOTH
            face = ('F' if nz > 0 else 'B') if az >= ax else ('L' if nx > 0 else 'R')     # shoulders and crotch take the nearest side: the template's top and bottom squares are not clothes
            x, y, z = unit(p[:, 0], lo[0], hi[0]), unit(p[:, 1], hip, neck_y), unit(p[:, 2], lo[2], hi[2])
            u, v = {'F': (x, 1 - y), 'B': (1 - x, 1 - y), 'R': (z, 1 - y), 'L': (1 - z, 1 - y), 'U': (x, z), 'D': (x, 1 - z)}[face]
        elif part in ('rleg', 'lleg', 'rfoot', 'lfoot'):
            s = part[0]; lo, hi = box([s + 'leg']); flo, fhi = box([s + 'leg', s + 'foot']); R = RLIMB if s == 'r' else LLIMB; code[f] = PANTS
            foot = part.endswith('foot')
            if foot and ay >= ax and ay >= az: face = 'F' if ny > 0 else 'D'          # the top of a foot is the front of the shoe
            else: face = ('F' if nz > 0 else 'B') if az >= ax else ('L' if nx > 0 else 'R')
            x, y, z = unit(p[:, 0], lo[0], hi[0]), unit(p[:, 1], flo[1], hip), unit(p[:, 2], lo[2], hi[2])
            if foot: y = np.minimum(y, 0.12)                                           # the whole foot sits in the shoe rows at the bottom
            u, v = {'F': (x, 1 - y), 'B': (1 - x, 1 - y), 'R': (z, 1 - y), 'L': (1 - z, 1 - y), 'D': (x, 1 - z)}[face]
        else:   # an arm, measured along the T-pose arm
            s = part[0]; lo, hi = box([part]); R = RLIMB if s == 'r' else LLIMB; code[f] = SHIRT
            down = unit(p[:, 0], lo[0], hi[0]); down = down if s == 'l' else 1 - down     # 0 at the shoulder, 1 at the wrist
            y, z = unit(p[:, 1], lo[1], hi[1]), unit(p[:, 2], lo[2], hi[2])
            if az >= ax and az >= ay: face = 'F' if nz > 0 else 'B'
            elif ay >= ax: face = ('R' if s == 'r' else 'L') if ny > 0 else ('L' if s == 'r' else 'R')   # up is the arm's outer side
            else: face = 'D' if (nx < 0) == (s == 'r') else 'U'
            outer_left = {('r', 'F'): 1 - y, ('r', 'B'): y, ('l', 'F'): y, ('l', 'B'): 1 - y}
            if face in 'FB': u, v = outer_left[(s, face)], down
            elif face == 'R': u, v = z, down
            elif face == 'L': u, v = 1 - z, down
            else: u, v = y, z
        r = R[face]; TX[f, :, 0] = r[0] + u * r[2]; TX[f, :, 1] = r[1] + v * r[3]

    # ---- the pose: arms down from the T-pose, blended at the shoulder by the bone weights
    Pp, Np = P.copy(), N.copy()
    for s, ang in (('r', ARM_DOWN), ('l', -ARM_DOWN)):
        pivot = m['jpos'][m['names'].index(('Right' if s == 'r' else 'Left') + 'Arm')]
        w = (W[s + 'arm'] + W[s + 'hand'])[:, None]; c, sn = np.cos(ang), np.sin(ang); Rm = np.array([[c, -sn, 0], [sn, c, 0], [0, 0, 1]])
        Pp = Pp + w * (((Pp - pivot) @ Rm.T + pivot) - Pp); Np = Np + w * ((Np @ Rm.T) - Np)
    Np /= np.maximum(np.linalg.norm(Np, axis=1, keepdims=True), 1e-9)
    floor_y = Pp[:, 1].min(); k = HEIGHT / (Pp[:, 1].max() - floor_y); Pp = (Pp - [0, floor_y, 0]) * k
    headv = W['head'] > 0.5
    assert m['jpos'][m['names'].index('RightArm')][0] < 0, "the character's right should be -x"
    # for the proportion sliders: how much of each corner is arm (signed: the character's right is negative), leg, head,
    # and where the joints are once posed and scaled
    arm_w = (W['larm'] + W['lhand']) - (W['rarm'] + W['rhand']); leg_w = W['lleg'] + W['lfoot'] + W['rleg'] + W['rfoot']
    base = np.array([0, floor_y, 0])
    jp = lambda n: [round(float(v), 4) for v in (m['jpos'][m['names'].index(n)] - base) * k]
    joints = dict(shR=jp('RightArm'), shL=jp('LeftArm'), hip=round(float((hip - floor_y) * k), 4), neckJ=round(float((neck_y - floor_y) * k), 4),
                  armDir=[round(float(-np.cos(ARM_DOWN)), 4), round(float(-np.sin(ARM_DOWN)), 4), 0])
    def cut(sel, clothes):
        tris = np.where(sel)[0]; vi = I[tris].reshape(-1)
        t = (TX[tris].reshape(-1, 2) / [585, 559]) if clothes else T[vi]
        return dict(a=[round(float(v), 2) for v in arm_w[vi]], l=[round(float(v), 2) for v in leg_w[vi]], h=[round(float(v), 2) for v in W['head'][vi]],
                    p=[round(float(v), 4) for v in Pp[vi].reshape(-1)], n=[round(float(v), 3) for v in Np[vi].reshape(-1)], t=[round(float(v), 5) for v in np.asarray(t).reshape(-1)])
    info = dict(body=body, height=HEIGHT, joints=joints, neck=round(float(Pp[headv, 1].min()), 4), headWidth=round(float(np.ptp(Pp[headv, 0])), 4), headZ=round(float(Pp[headv, 2].mean()), 4),
                upper=cut((code == SHIRT) | (code == BOTH), True), legs=cut(code == PANTS, True), skin=cut(code == SKIN, False), head=cut(code == KEEP, False))
    json.dump(info, open(os.path.join(OUT, body + '.json'), 'w'), separators=(',', ':'))
    print(body, 'verts', len(P), 'tris', len(I), {k: int((tri_part == k).sum()) for k in kinds}, 'neck', info['neck'], 'head width', info['headWidth'])


if __name__ == '__main__':
    src = sys.argv[1]
    os.makedirs(OUT, exist_ok=True)
    for b in BODIES: bake(b, src)
    for s in SKINS: Image.open(os.path.join(src, 'Skins', s + '.png')).convert('RGB').save(os.path.join(OUT, 'skin-' + s + '.png'), optimize=True)
    shutil.copy(os.path.join(src, 'License.txt'), os.path.join(OUT, 'License.txt'))
