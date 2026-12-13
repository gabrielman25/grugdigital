"""Kenney's Cube Pets (CC0, www.kenney.nl) for the lobby's shop: the owner's pet pack, December 2026.

  python3 src/minecraft/lobby/kenney_pets.py "<pack folder>"

reads the pack's OBJ models (Models/OBJ format), its one colour map and its preview pictures, and writes
roblox-to-minecraft/convert/play/pets/: <animal>.json per pet, colormap.png, <animal>.png (the pack's preview, for the
shop's tiles) and the pack's License.txt. A pet is its OBJ groups, each a list of triangles (position, normal, uv):
legs swing, wings flap and a tail wags about a pivot worked out here (the top of a leg, the inner edge of a wing, the end
of a tail nearest the body); the rest ("body", "Group") stays still. Units are the pack's (about 1.5 tall), facing +z.
"""
import json, os, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
OUT = os.path.join(ROOT, 'roblox-to-minecraft', 'convert', 'play', 'pets')
src = sys.argv[1]; objs = os.path.join(src, 'Models', 'OBJ format')
os.makedirs(OUT, exist_ok=True)
names = []
for f in sorted(os.listdir(objs)):
    if not f.endswith('.obj'): continue
    V, VT, VN, groups, g = [], [], [], [], None
    for line in open(os.path.join(objs, f)):
        p = line.split()
        if not p: continue
        if p[0] == 'v': V.append([float(x) for x in p[1:4]])
        elif p[0] == 'vt': VT.append([float(x) for x in p[1:3]])
        elif p[0] == 'vn': VN.append([float(x) for x in p[1:4]])
        elif p[0] == 'g': g = {'name': p[1] if len(p) > 1 else 'body', 'p': [], 'n': [], 't': []}; groups.append(g)
        elif p[0] == 'f':
            if g is None: g = {'name': 'body', 'p': [], 'n': [], 't': []}; groups.append(g)
            idx = [[int(x) if x else 0 for x in c.split('/')] for c in p[1:]]
            for k in range(1, len(idx) - 1):
                for c in (idx[0], idx[k], idx[k + 1]):
                    g['p'] += V[c[0] - 1]; g['t'] += VT[c[1] - 1] if len(c) > 1 and c[1] else [0, 0]; g['n'] += VN[c[2] - 1] if len(c) > 2 and c[2] else [0, 1, 0]
    out = []
    for g in groups:
        if not g['p']: continue
        P = g['p']; xs, ys, zs = P[0::3], P[1::3], P[2::3]
        n = g['name']; kind = 'leg' if n.startswith('leg') else 'wing' if n.startswith('wing') else 'tail' if n == 'tail' else 'body'
        side = -1 if n.endswith('left') else 1 if n.endswith('right') else 0
        cx, cz = (min(xs) + max(xs)) / 2, (min(zs) + max(zs)) / 2
        if kind == 'leg': piv = [cx, max(ys), cz]
        elif kind == 'wing': piv = [min(xs, key=abs), (min(ys) + max(ys)) / 2, cz]   # its inner edge
        elif kind == 'tail': piv = [cx, (min(ys) + max(ys)) / 2, min(zs, key=abs)]   # the end nearest the body
        else: piv = [0, 0, 0]
        r = lambda a: [round(v, 4) for v in a]
        out.append({'k': kind, 'side': side, 'piv': r(piv), 'p': r(P), 'n': r(g['n']), 't': r(g['t'])})
    name = f[:-4].replace('animal-', '')
    json.dump({'name': name, 'groups': out}, open(os.path.join(OUT, name + '.json'), 'w'), separators=(',', ':'))
    pv = os.path.join(src, 'Previews', f[:-4] + '.png')
    if os.path.exists(pv): shutil.copy(pv, os.path.join(OUT, name + '.png'))
    names.append(name)
shutil.copy(os.path.join(objs, 'Textures', 'colormap.png'), os.path.join(OUT, 'colormap.png'))
shutil.copy(os.path.join(src, 'License.txt'), os.path.join(OUT, 'License.txt'))
print(len(names), names)
