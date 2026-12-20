# Bakes the chosen Accessory Generator pieces (pick.json: which .glb from the pool, its name, gold for the secret) into what
# the game carries: out/pieces.bin.gz (every piece's mesh, simplified with meshoptimizer and quantised) and out/<series>-<nn>.webp
# (its picture, 256 px; lenses made solid, the secret turned gold). Usage: python3 bake.py <folder of .glb from extract.py>
# Bakes the chosen generator pieces into one compact binary + one texture atlas per piece (webp), for the game.
import os, meshoptimizer, sys, json, struct, gzip, io, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from glb import read_glb
from PIL import Image
import os
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'pool')   # the .glb files extract.py saved
OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
SERIES = json.load(open(os.path.join(HERE, 'pick.json')))
TEX = 256
def goldify(im):
    a = np.asarray(im.convert('RGBA')).astype(np.float32) / 255
    l = (0.3 * a[..., 0] + 0.55 * a[..., 1] + 0.15 * a[..., 2])
    l = np.clip(0.25 + l * 0.95, 0, 1)
    lo, mid, hi = np.array([0.42, 0.27, 0.04]), np.array([0.85, 0.63, 0.13]), np.array([1.0, 0.95, 0.62])
    t = l[..., None]
    c = np.where(t < 0.55, lo + (mid - lo) * (t / 0.55), mid + (hi - mid) * ((t - 0.55) / 0.45))
    out = np.concatenate([c, a[..., 3:4]], -1)
    return Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8), 'RGBA')
blob = bytearray(); index = []
for s in SERIES:
    for k, p in enumerate(s['pieces']):
        P, N, T, I, png, am = read_glb(f"{SRC}/{p['src']}.glb")
        # weld identical vertices
        key = np.concatenate([np.round(P, 4), np.round(N, 2), np.round(T, 4)], 1)
        _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True)
        P, N, T, I = P[first], N[first], T[first], inv.reshape(-1)[I].astype(np.uint32)
        lo, hi = P.min(0), P.max(0); c = (lo + hi) / 2; ext = (hi - lo).max()
        Q = ((P - c) / ext).astype(np.float32)   # biggest side 1, centred
        dst = np.zeros(len(I), np.uint32)
        k2 = meshoptimizer.simplify(dst, I.astype(np.uint32), Q, target_index_count=int(len(I) * 0.4) // 3 * 3, target_error=0.003)
        I2 = dst[:k2]; used = np.unique(I2); remap = np.full(len(Q), 0, np.uint32); remap[used] = np.arange(len(used))
        Q, N, T, I = Q[used], N[used], T[used], remap[I2]
        qp = np.clip(np.round(Q * 2 * 32767), -32767, 32767).astype(np.int16)
        n = N / np.maximum(1e-6, np.linalg.norm(N, axis=1, keepdims=True)); qn = np.round(n * 127).astype(np.int8)
        qt = np.clip(np.round(T * 65535), 0, 65535).astype(np.uint16)
        im = Image.open(io.BytesIO(png)).convert('RGBA')
        if am == 'BLEND':   # lenses: solid tinted glass (the game's objects are cut-outs)
            a = np.asarray(im).copy(); m = a[..., 3] > 30; a[..., 3] = np.where(m, 255, 0); im = Image.fromarray(a, 'RGBA')
        if p.get('gold'): im = goldify(im)
        im = im.resize((TEX, TEX), Image.LANCZOS)
        b = io.BytesIO(); im.save(b, 'WEBP', quality=88, method=6); tex = b.getvalue()
        name = f"bb/{s['id']}-{k:02d}.webp"; open(f"{OUT}/{s['id']}-{k:02d}.webp", 'wb').write(tex)
        off = len(blob); nv, ni = len(qp), len(I)
        big = nv > 65535
        blob += struct.pack('<IIffff', nv, ni | (0x80000000 if big else 0), float(ext), float(hi[0] - lo[0]) / ext, float(hi[1] - lo[1]) / ext, float(hi[2] - lo[2]) / ext)
        blob += qp.tobytes(); blob += qn.tobytes(); blob += b'\0' * ((4 - len(blob) % 4) % 4)
        blob += qt.tobytes(); blob += (I.astype(np.uint32) if big else I.astype(np.uint16)).tobytes(); blob += b'\0' * ((4 - len(blob) % 4) % 4)
        index.append({'s': s['id'], 'i': k, 'off': off, 'nv': nv, 'ni': ni, 'tex': len(tex)})
raw = bytes(blob); gz = gzip.compress(raw, 9)
open(f'{OUT}/pieces.bin.gz', 'wb').write(gz)
print('verts', sum(x['nv'] for x in index), 'raw', len(raw), 'gz', len(gz), 'tex', sum(x['tex'] for x in index))
