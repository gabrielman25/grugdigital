#!/usr/bin/env python3
"""Bake Kenney's Animated Characters (CC0, www.kenney.nl) for the Character Studio's Kenney maker.

    python3 src/character/kenney/bake.py "path/to/kenny Characters"

Writes into character/kenney/:

  <body>.json   one per body (feminine, large, medium, small): the rigged model in its bind pose (the T-pose), scaled to
                the blocky avatar's height (5.25) with the feet on the floor.
                  joints   names, parent (index, -1 at the top), and each joint's rest translation / rotation / scale
                           relative to its parent
                  v        the vertices: p, n, t (the pack's own texture coordinates), j and w (four joints and weights)
                  upper    torso and arms: i (three vertex numbers per triangle) and t (a place on the 585 x 559 shirt
                           template for every corner): drawn with the studio's own shirt texture
                  legs     legs and feet, the same on the pants template: drawn with the studio's own pants texture
                  skin     hands and neck (i only): drawn in the skin colour
                           (Kenney's own head is left out: the studio's blocky head goes on the neck)
                  hip, neckJ, neck (where the head starts), headZ
  anims.json    the pack's ten clips, shared by every body: for each, fps, frame count, whether it loops, per joint name a
                flat list of rotations (4 numbers a frame; joints that never leave their rest rotation are left out),
                and the hips' movement as an offset from rest in units of the medium body's hip height. The neck and head
                are left out on purpose: the head stays stiff on the chest (hair hangs straight down from it).
  License.txt   the pack's licence.

How a body part gets its template pixel: each triangle belongs to the part its bones weigh most (torso, an arm, a leg),
its face (front, back, the character's right, left) is read from its normal, and its place on that face from where it
sits in the part's box. Arms are measured along the T-pose arm (shoulder to wrist is top to bottom of the sleeve; hands
stay bare). Feet belong to the legs, and a foot's top counts as the leg's front, so the bottom of the pants (the shoes)
covers the whole foot. Triangles that cross the hip line, the neck joint or the start of the head are cut along it, so
the hem, the collar and the rim under the head are level. The pack's own body texture coordinates are not used: they are
flat projections where front and back share pixels, so a shirt could not have a back.
"""
import json, os, shutil, struct, sys
import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
OUT = os.path.join(ROOT, 'character', 'kenney')
BODIES = {'feminine': 'character-feminine', 'large': 'character-large', 'medium': 'character-medium', 'small': 'character-small'}
CLIPS = [('idle', 'Idle', True), ('walk', 'Walk', True), ('run', 'Run', True), ('jump', 'Jump', False), ('crouch', 'Crouch', False),
         ('punch', 'Punch', False), ('kick', 'Kick', False), ('attack', 'Attack', False), ('shoot', 'Shoot', False), ('death', 'Death', False)]
HEIGHT, FPS = 5.25, 24

TORSO = dict(F=(231, 74, 128, 128), B=(427, 74, 128, 128), R=(165, 74, 64, 128), L=(361, 74, 64, 128), U=(231, 8, 128, 64))
RLIMB = dict(L=(19, 355, 64, 128), B=(85, 355, 64, 128), R=(151, 355, 64, 128), F=(217, 355, 64, 128), U=(217, 289, 64, 64), D=(217, 485, 64, 64))
LLIMB = dict(F=(308, 355, 64, 128), L=(374, 355, 64, 128), B=(440, 355, 64, 128), R=(506, 355, 64, 128), U=(308, 289, 64, 64), D=(308, 485, 64, 64))
KEEP, SHIRT, PANTS, BOTH, SKIN, COLLAR = 0, 1, 2, 3, 4, 5
COMP = {5120: ('b', 1), 5121: ('B', 1), 5122: ('h', 2), 5123: ('H', 2), 5125: ('I', 4), 5126: ('f', 4)}
NUM = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}


def glb(path):
    b = open(path, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]
    j = json.loads(b[20:20 + n]); bin_ = b[20 + n + 8:]

    def acc(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; c, size = COMP[a['componentType']]; k = NUM[a['type']]
        off = v.get('byteOffset', 0) + a.get('byteOffset', 0); stride = v.get('byteStride') or size * k
        raw = np.frombuffer(bin_, dtype=np.uint8, count=stride * (a['count'] - 1) + size * k, offset=off)
        idx = (np.arange(a['count'])[:, None] * stride + np.arange(size * k)[None, :]).reshape(-1)
        out = raw[idx].view(np.dtype('<' + c)).reshape(a['count'], k).astype(np.float64)
        if a.get('normalized'): out /= {'B': 255, 'H': 65535, 'b': 127, 'h': 32767}[c]
        return out
    return j, acc


def qmat(q):
    x, y, z, w = q
    return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])


def trs(n):
    if 'matrix' in n: return np.array(n['matrix'], float).reshape(4, 4).T
    m = np.eye(4); m[:3, :3] = qmat(n.get('rotation', [0, 0, 0, 1])) * np.array(n.get('scale', [1, 1, 1]))[None, :]; m[:3, 3] = n.get('translation', [0, 0, 0]); return m


def mat_q(R):
    R = R / np.cbrt(max(np.linalg.det(R), 1e-12)); t = np.trace(R)
    if t > 0: s = np.sqrt(t + 1) * 2; q = [(R[2, 1] - R[1, 2]) / s, (R[0, 2] - R[2, 0]) / s, (R[1, 0] - R[0, 1]) / s, s / 4]
    else:
        i = int(np.argmax(np.diag(R))); j_, k = (i + 1) % 3, (i + 2) % 3; s = np.sqrt(max(1 + R[i, i] - R[j_, j_] - R[k, k], 1e-12)) * 2
        q = [0, 0, 0, 0]; q[i] = s / 4; q[j_] = (R[j_, i] + R[i, j_]) / s; q[k] = (R[k, i] + R[i, k]) / s; q[3] = (R[k, j_] - R[j_, k]) / s
    q = np.array(q); return q / np.linalg.norm(q)


def skeleton(j):
    """The skin's joints in the skin's order: names, parents (joint index or -1) and world rest matrices."""
    nodes = j['nodes']; par = {}
    for i, n in enumerate(nodes):
        for c in n.get('children', []): par[c] = i
    world = {}
    def W(i):
        if i not in world: world[i] = (W(par[i]) if i in par else np.eye(4)) @ trs(nodes[i])
        return world[i]
    js = j['skins'][0]['joints']; where = {n: k for k, n in enumerate(js)}
    def jpar(i):
        while i in par:
            i = par[i]
            if i in where: return where[i]
        return -1
    return [nodes[i].get('name', '') for i in js], [jpar(i) for i in js], [W(i) for i in js], js


def part_of(n):
    if n == 'Head': return 'head'
    if n == 'Neck': return 'neck'
    for side, tag in (('Right', 'r'), ('Left', 'l')):
        if n.startswith(side):
            rest = n[len(side):]
            if rest.startswith('Hand'): return tag + 'hand'
            if rest.startswith(('Arm', 'ForeArm')): return tag + 'arm'
            if rest.startswith(('UpLeg', 'Leg')): return tag + 'leg'
            if rest.startswith(('Foot', 'Toe', 'Heel', 'Knee')): return tag + 'foot'
    return 'torso'


def r4(a): return [round(float(v), 4) for v in np.asarray(a).reshape(-1)]


def bake(body, src):
    j, acc = glb(os.path.join(src, 'Models', 'GLB format', BODIES[body] + '.glb'))
    names, parent, world, _ = skeleton(j)
    pr = j['meshes'][0]['primitives'][0]; at = pr['attributes']
    P0, N0, T, JN, JW = acc(at['POSITION']), acc(at['NORMAL']), acc(at['TEXCOORD_0']), acc(at['JOINTS_0']).astype(int), acc(at['WEIGHTS_0'])
    I = acc(pr['indices']).astype(int).reshape(-1, 3)
    JW = JW / np.maximum(JW.sum(1, keepdims=True), 1e-9)
    ibm = acc(j['skins'][0]['inverseBindMatrices']).reshape(-1, 4, 4).transpose(0, 2, 1)
    # the mesh as it stands in the bind pose
    M = np.einsum('vc,vcij->vij', JW, np.array([world[k] @ ibm[k] for k in range(len(names))])[JN])
    P = np.einsum('vij,vj->vi', M[:, :3, :3], P0) + M[:, :3, 3]; N = np.einsum('vij,vj->vi', M[:, :3, :3], N0); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
    jpos = np.array([w[:3, 3] for w in world])
    assert jpos[names.index('RightArm')][0] < 0, "the character's right should be -x"

    parts = [part_of(n) for n in names]; kinds = sorted(set(parts) | {'neck'})
    W = {k: np.zeros(len(P)) for k in kinds}
    for c in range(4):
        for v in range(len(P)):
            if JW[v, c] > 0: W[parts[JN[v, c]]][v] += JW[v, c]
    tri_part = []
    for tri in I:
        s = {k: W[k][tri].sum() for k in kinds}; tri_part.append(max(s, key=s.get))
    tri_part = np.array(tri_part, dtype=object)
    hip, neck_y = (jpos[names.index('LeftUpLeg')][1] + jpos[names.index('RightUpLeg')][1]) / 2, jpos[names.index('Neck')][1]

    def mid(i, k_, level):
        nonlocal P, N, T, JN, JW
        t = (level - P[i, 1]) / (P[k_, 1] - P[i, 1]); mixv = lambda A: A[i] + (A[k_] - A[i]) * t
        P = np.vstack([P, mixv(P)]); N = np.vstack([N, mixv(N)]); T = np.vstack([T, mixv(T)])
        for kk in kinds: W[kk] = np.append(W[kk], mixv(W[kk]))
        both = {}                                                    # the two ends' bone weights, mixed, strongest four kept
        for v, f in ((i, 1 - t), (k_, t)):
            for c in range(4):
                if JW[v, c] > 0: both[JN[v, c]] = both.get(JN[v, c], 0) + JW[v, c] * f
        top = sorted(both.items(), key=lambda kv: -kv[1])[:4]; top += [(0, 0.0)] * (4 - len(top)); tot = sum(w for _, w in top)
        JN = np.vstack([JN, [k for k, _ in top]]); JW = np.vstack([JW, [w / tot for _, w in top]])
        return len(P) - 1
    head_y = P[np.unique(I[tri_part == 'head'])][:, 1].min()        # where the head's own triangles start
    neck_y = min(neck_y, head_y - 0.045 * (P[:, 1].max() - P[:, 1].min()))     # the collar: at the neck joint, but always leaving a band of bare neck under the head
    arm_top = max(P[np.unique(I[tri_part == k])][:, 1].max() for k in ('rarm', 'larm'))
    neck_y = min(max(neck_y, arm_top + 1e-4), head_y - 1e-3)     # ...and never below the tops of the sleeves (the small body's shoulders reach its head): a collar that dips between them is ragged
    for level, who in ((hip, ('torso', 'rleg', 'lleg')), (neck_y, ('torso', 'neck')), (head_y, ('torso', 'neck', 'rarm', 'larm'))):     # the hem, the collar, then under the head
        newI, newPart = [], []
        for tri, part in zip(I, tri_part):
            ys = P[tri, 1]; up = ys > level + 1e-6; dn = ys < level - 1e-6
            if part not in who or not up.any() or not dn.any(): newI.append(list(tri)); newPart.append(part); continue
            if not (up | dn).all():     # one corner sits right on the line (the head's own edge does): cut from it to the far side
                on = int(np.where(~(up | dn))[0][0]); a_, b_, c_ = tri[on], tri[(on + 1) % 3], tri[(on + 2) % 3]; bc = mid(b_, c_, level)
                newI += [[a_, b_, bc], [a_, bc, c_]]; newPart += [part] * 2; continue
            lone = int(np.where(up == (up.sum() == 1))[0][0]); a_, b_, c_ = tri[lone], tri[(lone + 1) % 3], tri[(lone + 2) % 3]
            ab, ac = mid(a_, b_, level), mid(a_, c_, level)
            newI += [[a_, ab, ac], [ab, b_, c_], [ab, c_, ac]]; newPart += [part] * 3
        I, tri_part = np.array(newI), np.array(newPart, dtype=object)
    cen = P[I].mean(1)
    # between torso and legs the hip line decides. The shirt stops at the neck joint, level; above it the neck is bare skin
    # up to where the head starts, level again, so the blocky head sits on a clean rim. Kenney's own head, and whatever of
    # the neck reaches up into it, is left out: the studio's blocky head is the only head (the owner's call).
    for f in range(len(I)):
        if tri_part[f] in ('torso', 'rleg', 'lleg'):
            if cen[f, 1] < hip: tri_part[f] = 'rleg' if cen[f, 0] < 0 else 'lleg'
            else: tri_part[f] = 'gone' if cen[f, 1] > head_y else 'neck' if cen[f, 1] > neck_y else 'torso'
        elif tri_part[f] == 'neck': tri_part[f] = 'gone' if cen[f, 1] > head_y else 'neck' if cen[f, 1] > neck_y else 'torso'
        elif tri_part[f] in ('rarm', 'larm') and cen[f, 1] > head_y: tri_part[f] = 'gone'     # a shoulder that climbs past the start of the head (the small body) stops there
    fn = np.cross(P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]]); fn /= np.maximum(np.linalg.norm(fn, axis=1, keepdims=True), 1e-9)

    def box(sel):
        v = np.zeros(len(P), bool)
        for k in sel: v |= W.get(k, np.zeros(len(P))) > 0.5
        return P[v].min(0), P[v].max(0)
    def unit(a, lo, hi): return np.clip((a - lo) / max(hi - lo, 1e-6), 0.03, 0.97)

    code = np.zeros(len(I), int); TX = np.zeros((len(I), 3, 2))
    tri_box = {k: (P[np.unique(I[tri_part == k])].min(0), P[np.unique(I[tri_part == k])].max(0)) for k in ('rarm', 'larm')}
    for f, (tri, part) in enumerate(zip(I, tri_part)):
        nx, ny, nz = fn[f]; ax, ay, az = abs(nx), abs(ny), abs(nz); p = P[tri]
        if part in ('head', 'gone'): code[f] = KEEP; continue
        if part in ('neck', 'rhand', 'lhand'): code[f] = SKIN; continue
        if part == 'torso':
            lo, hi = box(['torso']); R = TORSO; code[f] = BOTH
            if ny > 0.8: face = 'U'                    # the tops of the shoulders: the shirt's own top square, not a smear of its top row
            else: face = ('F' if nz > 0 else 'B') if az >= ax else ('L' if nx > 0 else 'R')
            x, y, z = unit(p[:, 0], lo[0], hi[0]), unit(p[:, 1], hip, neck_y), unit(p[:, 2], lo[2], hi[2])
            u, v = {'F': (x, 1 - y), 'B': (1 - x, 1 - y), 'R': (z, 1 - y), 'L': (1 - z, 1 - y), 'U': (x, z)}[face]
        elif part in ('rleg', 'lleg', 'rfoot', 'lfoot'):
            s = part[0]; lo, hi = box([s + 'leg']); flo, _ = box([s + 'leg', s + 'foot']); R = RLIMB if s == 'r' else LLIMB; code[f] = PANTS
            foot = part.endswith('foot')
            if foot and ay >= ax and ay >= az: face = 'F' if ny > 0 else 'D'
            else: face = ('F' if nz > 0 else 'B') if az >= ax else ('L' if nx > 0 else 'R')
            x, y, z = unit(p[:, 0], lo[0], hi[0]), unit(p[:, 1], flo[1], hip), unit(p[:, 2], lo[2], hi[2])
            if foot: y = np.minimum(y, 0.12)
            u, v = {'F': (x, 1 - y), 'B': (1 - x, 1 - y), 'R': (z, 1 - y), 'L': (1 - z, 1 - y), 'D': (x, 1 - z)}[face]
        else:
            s = part[0]; lo, hi = tri_box[part]; R = RLIMB if s == 'r' else LLIMB; code[f] = SHIRT      # measured over the sleeve's own triangles: nothing falls outside and smears
            down = unit(p[:, 0], lo[0], hi[0]); down = down if s == 'l' else 1 - down
            y, z = unit(p[:, 1], lo[1], hi[1]), unit(p[:, 2], lo[2], hi[2])
            inward = ax > ay and ax > az and (nx < 0) != (s == 'r')      # facing the neck: no end square there, take the nearest side (an end square beside the collar reads as spikes)
            if (az >= ax and az >= ay) or (inward and az >= ay): face = 'F' if nz > 0 else 'B'
            elif ay >= ax or inward: face = ('R' if s == 'r' else 'L') if ny > 0 else ('L' if s == 'r' else 'R')
            else: face = 'D'
            if face in 'FB': u, v = {('r', 'F'): 1 - y, ('r', 'B'): y, ('l', 'F'): y, ('l', 'B'): 1 - y}[(s, face)], down
            elif face == 'R': u, v = z, down
            elif face == 'L': u, v = 1 - z, down
            else: u, v = y, z
        r = R[face]; TX[f, :, 0] = r[0] + u * r[2]; TX[f, :, 1] = r[1] + v * r[3]

    # ---- to the studio's size: 5.25 tall, feet on the floor
    floor = P[:, 1].min(); k = HEIGHT / (P[:, 1].max() - floor); S = lambda q: (np.asarray(q) - [0, floor, 0]) * k
    Wn = []
    for w in world: m = w.copy(); m[:3, 3] = S(w[:3, 3]); Wn.append(m)
    loc = [(np.linalg.inv(Wn[parent[i]]) @ Wn[i]) if parent[i] >= 0 else Wn[i] for i in range(len(names))]
    def TRS(m):
        sc = np.linalg.norm(m[:3, :3], axis=0); return r4(m[:3, 3]), [round(float(v), 5) for v in mat_q(m[:3, :3] / sc)], [round(float(v), 4) for v in sc]
    tr = [TRS(m) for m in loc]
    N = N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
    headv = W['head'] > 0.5; Ps = S(P)
    def grp(sel, clothes):
        tris = np.where(sel)[0]; g = dict(i=[int(v) for v in I[tris].reshape(-1)])
        if clothes: g['t'] = [round(float(v), 5) for v in (TX[tris].reshape(-1, 2) / [585, 559]).reshape(-1)]
        return g
    info = dict(body=body, height=HEIGHT, hip=round(float((hip - floor) * k), 4), neckJ=round(float((neck_y - floor) * k), 4), neck=round(float(Ps[headv, 1].min()), 4), headZ=round(float(Ps[headv, 2].mean()), 4),
                joints=dict(names=names, parent=parent, t=[x[0] for x in tr], r=[x[1] for x in tr], s=[x[2] for x in tr]),
                v=dict(p=r4(Ps), n=[round(float(v), 4) for v in N.reshape(-1)], t=[round(float(v), 5) for v in T.reshape(-1)], j=[int(v) for v in JN.reshape(-1)], w=[round(float(v), 3) for v in JW.reshape(-1)]),
                upper=grp((code == SHIRT) | (code == BOTH), True), legs=grp(code == PANTS, True), skin=grp(code == SKIN, False))
    json.dump(info, open(os.path.join(OUT, body + '.json'), 'w'), separators=(',', ':'))
    print(body, 'verts', len(P), 'tris', len(I), 'neck', info['neck'])


def bake_anims(src):
    out = {}
    for fname, label, loop in CLIPS:
        j, acc = glb(os.path.join(src, 'Animations', 'GLB format', fname + '.glb'))
        names, parent, world, jnodes = skeleton(j); node_joint = {n: k for k, n in enumerate(jnodes)}
        a = [x for x in j['animations'] if not x.get('name', '').startswith('0.')][0]
        dur = max(j['accessors'][s['input']]['max'][0] for s in a['samplers']); nf = max(2, int(round(dur * FPS)) + 1); times = np.linspace(0, dur, nf)
        rot, hips = {}, None
        hipsN = names.index('HipsCtrl') if 'HipsCtrl' in names else names.index('Hips')
        hip_h = (world[names.index('LeftUpLeg')][1, 3] + world[names.index('RightUpLeg')][1, 3]) / 2
        for c in a['channels']:
            k = node_joint.get(c['target'].get('node')); path = c['target']['path']
            if k is None or path == 'scale': continue
            s = a['samplers'][c['sampler']]; tin = acc(s['input'])[:, 0]; val = acc(s['output']); step = s.get('interpolation') == 'STEP'
            if s.get('interpolation') == 'CUBICSPLINE': val = val[1::3]
            idx = np.clip(np.searchsorted(tin, times, side='right') - 1, 0, len(tin) - 1); nxt = np.minimum(idx + 1, len(tin) - 1)
            f = np.where(tin[nxt] > tin[idx], (times - tin[idx]) / np.maximum(tin[nxt] - tin[idx], 1e-9), 0); f = np.clip(0 if step else f, 0, 1)
            if path == 'rotation':
                if names[k] in ('Head', 'Neck'): continue                    # the head stays stiff on the chest
                q0, q1 = val[idx], val[nxt].copy(); q1[(q0 * q1).sum(1) < 0] *= -1
                q = q0 + (q1 - q0) * np.asarray(f).reshape(-1, 1); q /= np.linalg.norm(q, axis=1, keepdims=True)
                rest = np.array(j['nodes'][jnodes[k]].get('rotation', [0, 0, 0, 1]))
                if np.abs(np.abs(q @ rest) - 1).max() < 2e-5: continue        # never leaves its rest
                rot[names[k]] = [round(float(v), 4) for v in q.reshape(-1)]
            elif path == 'translation' and k == hipsN:
                v = val[idx] + (val[nxt] - val[idx]) * np.asarray(f).reshape(-1, 1); rest = np.array(j['nodes'][jnodes[k]].get('translation', [0, 0, 0]))
                d = (v - rest) / hip_h
                if np.abs(d).max() > 1e-4: hips = [round(float(x), 4) for x in d.reshape(-1)]
        out[fname] = dict(label=label, loop=loop, fps=FPS, frames=nf, hipsJoint=names[hipsN], rot=rot, hips=hips)
        print(fname, 'frames', nf, 'joints', len(rot), 'hips' if hips else '')
    json.dump(dict(order=[c[0] for c in CLIPS], clips=out), open(os.path.join(OUT, 'anims.json'), 'w'), separators=(',', ':'))


if __name__ == '__main__':
    src = sys.argv[1]
    os.makedirs(OUT, exist_ok=True)
    for b in BODIES: bake(b, src)
    bake_anims(src)
    shutil.copy(os.path.join(src, 'License.txt'), os.path.join(OUT, 'License.txt'))
