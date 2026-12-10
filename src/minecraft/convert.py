#!/usr/bin/env python3
"""Turn the Avatar Studio's Wardrobe (Roblox classic shirt + pants templates, 585 x 559) into Minecraft clothing layers.

    python3 src/minecraft/convert.py            # writes agents/minecraft/skins/<id>-64.png, <id>-128.png and outfits.json

Each output is a Minecraft skin with only the clothes on it: every pixel that is bare skin (the head, the hands, and the
skin the Gemini painting left showing: necklines, forearms, bare legs) is transparent, so the Minecraft studio can lay the
person's chosen skin tone under it. Standard skins are 64 x 64 (8 x 8 head), HD Bedrock skins 128 x 128 (16 x 16 head);
the layout is the same, twice the pixels. Only the base layer is used (no hat, jacket, sleeve or pants overlay).

How a Roblox face becomes a Minecraft face:
  - The Roblox torso (2 x 2 x 1 studs) and limbs (1 x 2 x 1) unfold the same way a Minecraft box does (the side to the
    left of the front strip is the character's right), so each face maps onto the face of the same name and is resized
    (area average, then the most common colour wins where one colour fills most of a pixel, which keeps stripes crisp).
  - Bare skin is found per outfit: the bottom rows of each sleeve are the painted hands, which gives the skin colour as it
    was painted on each kind of face (lit fronts, darker sides). Pixels close to that colour, in blobs big and thick
    enough to be skin rather than a seam, are cleared.
  - The sides were painted darker than the front (baked light). Half of that is taken back out, using the same hands.
  - Tall white strips down one side of a face (background Gemini left showing) are filled from the cloth beside them.
  - Two pixels are trimmed off every face's edges first (Gemini's seams bleed into them).
  - The hands: the bottom 1/12 of every arm side (1 px at 64, 2 px at 128) and the arm ends are always skin.
"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'agents', 'minecraft', 'skins')

# Roblox classic clothing template rects [x, y, w, h] (same as the studio's TORSO / RLIMB / LLIMB)
TORSO = dict(F=(231, 74, 128, 128), B=(427, 74, 128, 128), R=(165, 74, 64, 128), L=(361, 74, 64, 128), U=(231, 8, 128, 64), D=(231, 204, 128, 64))
RLIMB = dict(L=(19, 355, 64, 128), B=(85, 355, 64, 128), R=(151, 355, 64, 128), F=(217, 355, 64, 128), U=(217, 289, 64, 64), D=(217, 485, 64, 64))
LLIMB = dict(F=(308, 355, 64, 128), L=(374, 355, 64, 128), B=(440, 355, 64, 128), R=(506, 355, 64, 128), U=(308, 289, 64, 64), D=(308, 485, 64, 64))


def box(u, v, w, h, d):
    """Minecraft box UV layout at 64 x 64 (u, v = top-left of the box's area; w, h, d = width, height, depth)."""
    return dict(U=(u + d, v, w, d), D=(u + d + w, v, w, d), R=(u, v + d, d, h), F=(u + d, v + d, w, h),
                L=(u + d + w, v + d, d, h), B=(u + 2 * d + w, v + d, w, h))


MC = dict(
    head=box(0, 0, 8, 8, 8),
    body=box(16, 16, 8, 12, 4),
    rarm=box(40, 16, 4, 12, 4),
    larm=box(32, 48, 4, 12, 4),
    rleg=box(0, 16, 4, 12, 4),
    lleg=box(16, 48, 4, 12, 4),
)
# Which template part fills which Minecraft part
PARTS = [('body', 'shirt', TORSO), ('rarm', 'shirt', RLIMB), ('larm', 'shirt', LLIMB), ('rleg', 'pants', RLIMB), ('lleg', 'pants', LLIMB)]

# The skin colour the Wardrobe was painted with (Light orange, #eab892) as it came out on each kind of face
DEF = dict(F=[243, 197, 162], B=[243, 197, 162], L=[140, 90, 62], R=[140, 90, 62], U=[185, 144, 117], D=[185, 144, 117])
TOL = 24          # how close (RGB distance) a pixel must be to that face's skin colour to count as skin
INSET = 2         # pixels trimmed off every face edge before resizing
DESHADE = 0.5     # how much of the baked side shading to take back out (0 = none, 1 = all)


def lum(c):
    c = np.asarray(c, float)
    return 0.2126 * c[..., 0] + 0.7152 * c[..., 1] + 0.0722 * c[..., 2]


def crop(a, r):
    x, y, w, h = r
    return a[y:y + h, x:x + w]


def calibrate(shirt):
    """The painted skin colour on each kind of face, read from the hands (bottom rows of the sleeves)."""
    cal = {}
    for k in 'FBLR':
        px = np.concatenate([crop(shirt, L[k])[-6:-1, 8:-8, :3].reshape(-1, 3) for L in (RLIMB, LLIMB)])
        med = np.median(px, 0)
        cal[k] = med if np.linalg.norm(med - DEF[k]) < 45 else None
    px = np.concatenate([crop(shirt, L['D'])[8:-8, 8:-8, :3].reshape(-1, 3) for L in (RLIMB, LLIMB)])
    med = np.median(px, 0)
    cal['U'] = cal['D'] = med if np.linalg.norm(med - DEF['D']) < 45 else None
    return {k: np.array(DEF[k] if v is None else v, float) for k, v in cal.items()}


def skin_mask(face, c):
    d = np.linalg.norm(face[..., :3] - c, axis=-1)
    m = (d < TOL) & (face[..., 3] > 128)
    lab, n = ndimage.label(m)
    if n:
        sizes = ndimage.sum(m, lab, range(1, n + 1))
        m = np.isin(lab, np.where(sizes >= 30)[0] + 1)
    return ndimage.binary_opening(m, np.ones((3, 3)), iterations=2)


def fix_edge_leaks(face):
    """Gemini sometimes leaves a white strip down one side of a face (the background showing through). Fill it from the
    cloth next to it. Only tall white strips that touch one side (and are narrow, or stop short of the bottom) count (white shoes, collars and
    all-white garments are left alone)."""
    white = (face[..., :3].min(-1) > 222) & (face[..., 3] > 128)
    lab, n = ndimage.label(white)
    H, W = white.shape
    bad = np.zeros_like(white)
    for i in range(1, n + 1):
        m = lab == i
        ys, xs = np.nonzero(m)
        left, right, bottom = xs.min() == 0, xs.max() == W - 1, ys.max() >= H - 2
        narrow = (xs.max() - xs.min()) < 0.35 * W
        if (left != right) and (ys.max() - ys.min()) > 0.5 * H and (narrow or (not bottom and m.mean() < 0.35)):
            bad |= m
    bad = ndimage.binary_dilation(bad, iterations=2) if bad.any() else bad   # and the half-white pixels along its edge
    if bad.any() and not bad.all():
        idx = ndimage.distance_transform_edt(bad, return_distances=False, return_indices=True)
        face[bad] = face[idx[0][bad], idx[1][bad]]
    return face


def resample(face, w, h):
    """face: H x W x 4 float (alpha 0..255; skin already cleared). Returns h x w x 4 uint8, alpha 0 or 255."""
    H, W = face.shape[:2]
    out = np.zeros((h, w, 4), np.uint8)
    ys = np.linspace(0, H, h + 1)
    xs = np.linspace(0, W, w + 1)
    for j in range(h):
        y0, y1 = int(round(ys[j])), max(int(round(ys[j])) + 1, int(round(ys[j + 1])))
        for i in range(w):
            x0, x1 = int(round(xs[i])), max(int(round(xs[i])) + 1, int(round(xs[i + 1])))
            cell = face[y0:y1, x0:x1].reshape(-1, 4)
            a = cell[:, 3] > 128
            if a.mean() < 0.5:          # mostly skin (or empty): leave it to the skin tone
                continue
            px = cell[a, :3]
            # the most common colour wins when it fills most of the pixel (crisp stripes, letters, trims)
            q = (px // 24).astype(int)
            key = q[:, 0] * 10000 + q[:, 1] * 100 + q[:, 2]
            vals, counts = np.unique(key, return_counts=True)
            top = vals[counts.argmax()]
            if counts.max() / len(px) >= 0.45:
                col = px[key == top].mean(0) * 0.7 + px.mean(0) * 0.3
            else:
                col = px.mean(0)
            out[j, i, :3] = np.clip(col, 0, 255).round()
            out[j, i, 3] = 255
    return out


def convert(shirt, pants, scale):
    """shirt, pants: 559 x 585 x 4 float arrays. Returns the clothing layer, (64*scale) square, uint8 RGBA."""
    S = 64 * scale
    out = np.zeros((S, S, 4), np.uint8)
    cal = calibrate(shirt)
    front = lum(cal['F'])
    gain = {k: (front / max(lum(cal[k]), 1)) ** DESHADE for k in cal}
    for part, src, R in PARTS:
        tpl = shirt if src == 'shirt' else pants
        for k, rect in R.items():
            face = crop(tpl, rect).copy()
            if part == 'body' and src == 'shirt':   # where the shirt leaves the torso bare, the pants' torso (a belt, a waistband) shows
                under = crop(pants, rect)
                hole = (face[..., 3] < 128) & (under[..., 3] >= 128)
                face[hole] = under[hole]
            face[skin_mask(face, cal[k]), 3] = 0
            face[..., :3] = np.clip(face[..., :3] * gain[k], 0, 255)
            u, v, w, h = MC[part][k]
            face = fix_edge_leaks(face[INSET:-INSET, INSET:-INSET])   # the outer pixels of a painted face often carry the neighbour's colour
            px = resample(face, w * scale, h * scale)
            if k == 'D':
                px = px[::-1]          # Minecraft's bottom faces run back to front
            out[v * scale:(v + h) * scale, u * scale:(u + w) * scale] = px
    # the hands: the bottom 1/12 of each arm side and the arm ends are always skin
    for part in ('rarm', 'larm'):
        for k in 'FBLR':
            u, v, w, h = MC[part][k]
            out[(v + h) * scale - scale:(v + h) * scale, u * scale:(u + w) * scale] = 0
        u, v, w, h = MC[part]['D']
        out[v * scale:(v + h) * scale, u * scale:(u + w) * scale] = 0
    return out


def load(path):
    return np.asarray(Image.open(path).convert('RGBA')).astype(float)


def main():
    wd = json.load(open(os.path.join(ROOT, 'character', 'wardrobe', 'wardrobe.json')))
    os.makedirs(OUT, exist_ok=True)
    items = []
    for it in wd['items']:
        if it.get('pixel'):   # drawn pixel for pixel by src/character/tees/build.py: keep its layers as they are
            items.append({k: it[k] for k in ('id', 'name', 'theme', 'desc', 'only', 'pixel') if k in it}); continue
        if it.get('look'):
            base = os.path.join(ROOT, 'character', 'looks', it['look'])
            shirt, pants = load(os.path.join(base, 'shirt.png')), load(os.path.join(base, 'pants.png'))
        else:
            base = os.path.join(ROOT, 'character', 'wardrobe', it['id'])
            shirt, pants = load(os.path.join(base, 'shirt.webp')), load(os.path.join(base, 'pants.webp'))
        for scale in (1, 2):
            Image.fromarray(convert(shirt, pants, scale)).save(os.path.join(OUT, f"{it['id']}-{64 * scale}.png"), optimize=True)
        items.append({k: it[k] for k in ('id', 'name', 'theme', 'desc') if k in it})
        print(it['id'], file=sys.stderr)
    json.dump({'themes': wd['themes'], 'items': items}, open(os.path.join(OUT, 'outfits.json'), 'w'), indent=1)
    print(f'{len(items)} outfits -> {os.path.relpath(OUT, ROOT)}')


if __name__ == '__main__':
    main()
