"""The drawn injuries of the cartoony heads, one small file a head: asset-studio/cartoon/data/hurt-<head>.bin (about 180 KB, fetched only when somebody is hurt).
Everything in them was drawn by the head maker and is already inside the big head files of the fuller creator (Head.extras.hurt); this only takes it out.
python3 src/cartoon/injury.py <folder with <head>.glb>      the files of character/brenda/toon/ on the branch claude/brenda-character-mbr492
"""
import gzip, io, json, os, struct, sys
from PIL import Image
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../asset-studio/cartoon/data')
FACES = ['Neutral', 'Smile', 'Surprised', 'Angry', 'Sad', 'Scared', 'Blink']
total = 0
for f in sorted(os.listdir(OUT)):
    if not (f.startswith('head-') and f.endswith('.bin')): continue
    name = f[5:-4]; d = open(os.path.join(sys.argv[1], name + '.glb'), 'rb').read(); n = struct.unpack('<I', d[12:16])[0]; g, B = json.loads(d[20:20 + n]), d[28 + n:]
    X = next(x for x in g['nodes'] if x.get('name') == 'Head')['extras']; U = X['hurt']; side = 0 if U['eye'] == 'Right' else 1; used, out, at = [], [], 0
    def pic(p):
        if not p: return None
        if p[0] not in used: used.append(p[0])
        return [used.index(p[0]), p[1], p[2]]
    faces = {}
    for k in FACES:
        q = X['looks']['main']['faces']['Neutral' if k == 'Blink' else k]; e = q['blink'][1] if k == 'Blink' else q['pic']['e']; L = e[side]; p = q['pic']
        faces[k] = {**{i: p[i] for i in ('nose', 'cut', 'bruise', 'lip')}, 'at': p['at'][:8], 'e': [pic(L[min(i, len(L) - 1)]) for i in (1, 2, 3)]}
    hurt = {'eye': U['eye'], 'noseAt': U['noseAt'], 'eyeAt': U['eyeAt'], 'beard': 'cloth' in X, 'pieces': {k: [pic(p) for p in v] for k, v in U['pieces'].items()}}; pics = []
    for i in used:
        v = g['bufferViews'][g['images'][i]['bufferView']]; o = v.get('byteOffset', 0); b = io.BytesIO(); Image.open(io.BytesIO(B[o:o + v['byteLength']])).convert('RGBA').save(b, 'WEBP', lossless=True, quality=75, method=4)
        while at % 4: out.append(b'\0'); at += 1
        z = b.getvalue(); pics.append([at, len(z), 'webp']); out.append(z); at += len(z)
    h = json.dumps({'id': name, 'side': side, 'hurt': hurt, 'faces': faces, 'pics': pics}, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4); z = gzip.compress(struct.pack('<I', len(h)) + h + b''.join(out), 9, mtime=0)
    open(os.path.join(OUT, 'hurt-' + name + '.bin'), 'wb').write(z); total += len(z); print(name, len(z), len(pics))
print(total)
