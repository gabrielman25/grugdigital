# Bake the naked texture (its painted shading) into the Roblox shirt/pants layout of body.glb's second UV set.
# Writes a 520 x 688 grey picture (white = no shade) in the body's strip layout.
import json, struct, numpy as np, sys
from PIL import Image
import cv2
GLB, TEX, OUT = sys.argv[1:4]
UVSET = sys.argv[4] if len(sys.argv) > 4 else 'TEXCOORD_1'     # TEXCOORD_2: the short-top layout
b = open(GLB, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); bin0 = 20 + n + 8
def acc(i):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]
    comp = {5126: np.float32, 5123: np.uint16, 5125: np.uint32, 5121: np.uint8}[a['componentType']]
    k = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
    off = bin0 + v.get('byteOffset', 0) + a.get('byteOffset', 0)
    return np.frombuffer(b, comp, a['count'] * k, off).reshape(a['count'], k) if k > 1 else np.frombuffer(b, comp, a['count'], off)
prim = next(p for p in j['meshes'][0]['primitives'] if j['materials'][p['material']]['name'] == 'Nekkid')
uv0, uv1, idx = acc(prim['attributes']['TEXCOORD_0']), acc(prim['attributes'][UVSET]), acc(prim['indices']).reshape(-1, 3)
src = np.array(Image.open(TEX).convert('RGBA')).astype(np.float32); SH, SW = src.shape[:2]
AW, AH, W = 540, 688, 520      # the strip layout (cheep_build.py STRIPS)
lum = src[..., :3] @ np.array([0.299, 0.587, 0.114], np.float32)
base = np.percentile(lum[src[..., 3] > 128], 90)            # the plain body colour (the light yellow)
shade = np.where(src[..., 3] > 128, np.clip(lum / base, 0, 1), 1.0)
shade = cv2.GaussianBlur(shade.astype(np.float32), (3, 3), 0.6)
out = np.zeros((AH, W), np.float32); got = np.zeros((AH, W), bool); depth = np.full((AH, W), -1.0)
for t in idx:
    d = uv1[t] * [AW, AH]; s = uv0[t] * [SW, SH]
    if d[:, 0].min() >= W - 1: continue                      # skin / clear columns
    x0, y0 = np.floor(d.min(0)).astype(int); x1, y1 = np.ceil(d.max(0)).astype(int)
    x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, W - 1), min(y1, AH - 1)
    if x1 < x0 or y1 < y0: continue
    ys, xs = np.mgrid[y0:y1 + 1, x0:x1 + 1]; P = np.stack([xs + .5, ys + .5], -1).reshape(-1, 2)
    a, bb, c = d; m = np.array([bb - a, c - a]).T
    if abs(np.linalg.det(m)) < 1e-9: continue
    l = (P - a) @ np.linalg.inv(m).T; w = np.stack([1 - l[:, 0] - l[:, 1], l[:, 0], l[:, 1]], -1)
    ins = (w >= -0.02).all(1); w = w[ins]; P = P[ins]
    if not len(P): continue
    q = w @ s - 0.5; fx, fy = np.floor(q[:, 0]), np.floor(q[:, 1]); ax, ay = q[:, 0] - fx, q[:, 1] - fy
    X0 = np.clip(fx.astype(int), 0, SW - 1); X1 = np.clip(X0 + 1, 0, SW - 1); Y0 = np.clip(fy.astype(int), 0, SH - 1); Y1 = np.clip(Y0 + 1, 0, SH - 1)
    v = (shade[Y0, X0] * (1 - ax) + shade[Y0, X1] * ax) * (1 - ay) + (shade[Y1, X0] * (1 - ax) + shade[Y1, X1] * ax) * ay   # bilinear
    px, py = P[:, 0].astype(int), P[:, 1].astype(int)
    out[py, px] = np.minimum(np.where(got[py, px], out[py, px], 1), v); got[py, px] = True
# fill the rest of each template rectangle from its painted edge, so the seams and gaps stay clean
img = (out * 255).astype(np.uint8)
mask = (~got).astype(np.uint8)
img = cv2.inpaint(img, mask, 6, cv2.INPAINT_TELEA)
Image.fromarray(img, 'L').save(OUT)
print('base lum', base, 'covered', got.mean().round(3))
