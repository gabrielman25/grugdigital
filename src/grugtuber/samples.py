"""Make GrugTuber's four "Try a model" characters from Grug Characters: General 1 (the pack is the one source).

    python3 src/grugtuber/samples.py          → grugtuber/samples/<slug>.tuber and samples.json

Each sample is the character's own R6 .glb from packs/grug-characters-general-1/files/fantasy/, turned into a .tuber
the same way the Avatar Maker's ".tuber" export makes one:

- four faces as KHR_materials_variants on the Head: neutral, blink, talk, talk_blink. The pack's faces are baked into
  the head picture, so blink squashes the eye marks to a line (as the studio's own blink does) and talk swaps the mouth
  for the studio's "big open laugh" mouth (its own sprite sheet, read from character/index.html);
- the GRUG_tuber extension, listed in extensionsRequired, so only GrugTuber opens the file (other glTF readers refuse a
  required extension they don't know).
Run it again after the pack changes."""
import base64, io, json, pathlib, re, struct
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
PACK = ROOT / 'packs' / 'grug-characters-general-1' / 'files'
OUT = ROOT / 'grugtuber' / 'samples'
PICKS = ['fantasy-16-morwen-the-witch', 'fantasy-02-elara-the-mage', 'fantasy-12-thorgar-the-viking', 'fantasy-01-sir-rowan']
FACES = ['neutral', 'blink', 'talk', 'talk_blink']
TALK_MOUTH = 2            # "big open laugh" in the studio's mouth sheet
FACE_H = 164              # the face is drawn in the head picture's top 512 x 164 (the front of the head)


def read_glb(b):
    n = struct.unpack('<I', b[12:16])[0]
    j = json.loads(b[20:20 + n])
    m = struct.unpack('<I', b[20 + n:24 + n])[0]
    return j, bytearray(b[28 + n:28 + n + m])


def write_glb(j, binv):
    while len(binv) % 4: binv.append(0)
    j['buffers'] = [{'byteLength': len(binv)}]
    js = json.dumps(j, separators=(',', ':')).encode()
    js += b' ' * ((4 - len(js) % 4) % 4)
    total = 12 + 8 + len(js) + 8 + len(binv)
    return (struct.pack('<III', 0x46546C67, 2, total) + struct.pack('<II', len(js), 0x4E4F534A) + js
            + struct.pack('<II', len(binv), 0x004E4942) + bytes(binv))


def sheet(kind):
    s = (ROOT / 'character' / 'index.html').read_text(encoding='utf-8')
    line = s[s.index('const FP = '):]; line = line[:line.index('\n')]
    meta = json.loads(re.search(r'meta: (\{[^}]*\})', line).group(1))
    data = re.search(r'"%s": "data:image/png;base64,([^"]+)"' % kind, line).group(1)
    return Image.open(io.BytesIO(base64.b64decode(data))).convert('RGBA'), meta


def blobs(img, skin):
    """Marks on the face (ink, eye whites, colours that aren't skin) as connected pieces, in the face area only."""
    w = img.width; px = img.load(); seen = set(); out = []
    def off(x, y):
        r, g, b, a = px[x, y]
        return a > 0 and abs(r - skin[0]) + abs(g - skin[1]) + abs(b - skin[2]) > 60
    for y in range(FACE_H):
        for x in range(w):
            if (x, y) in seen or not off(x, y): continue
            st = [(x, y)]; seen.add((x, y)); pts = []
            while st:
                cx, cy = st.pop(); pts.append((cx, cy))
                for dx in (-1, 0, 1):
                    for dy in (-1, 0, 1):
                        nx, ny = cx + dx, cy + dy
                        if 0 <= nx < w and 0 <= ny < FACE_H and (nx, ny) not in seen and off(nx, ny):
                            seen.add((nx, ny)); st.append((nx, ny))
            if len(pts) > 6: out.append(pts)
    return out


def box(pts):
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    return min(xs), min(ys), max(xs), max(ys)


def faces(head):
    """neutral, blink, talk, talk_blink from one baked head picture."""
    img = head.convert('RGBA')
    hist = {}
    for y in range(FACE_H):
        for x in range(0, img.width, 4):
            c = img.getpixel((x, y))[:3]; hist[c] = hist.get(c, 0) + 1
    skin = max(hist, key=hist.get)
    parts = blobs(img, skin)
    # sort the marks by the studio's face layout: the face picture is drawn half size into the head, so brows sit
    # near y 44, eyes near 68 and the mouth near 111; tiny dots (freckles) are left as they are
    cy = lambda p: (box(p)[1] + box(p)[3]) / 2
    near = lambda p: min((44, 'brow'), (68, 'eye'), (111, 'mouth'), key=lambda c: abs(cy(p) - c[0]))[1]
    mouth = [p for p in parts if near(p) == 'mouth' and len(p) >= 40]
    big = max(mouth, key=len); bx0, _, bx1, _ = box(big)
    mouth = [p for p in mouth if bx0 - 12 <= (box(p)[0] + box(p)[2]) / 2 <= bx1 + 12]
    eyes = [p for p in parts if near(p) == 'eye' and box(p)[3] - box(p)[1] >= 6]

    def erase(im, pts):
        d = im.load()
        for x, y in pts: d[x, y] = skin + (255,)

    def blink(im):
        src = im.copy()
        for group in eyes:
            x0, y0, x1, y1 = box(group)
            piece = Image.new('RGBA', (x1 - x0 + 1, y1 - y0 + 1), (0, 0, 0, 0)); pd = piece.load(); sd = src.load()
            for x, y in group: pd[x - x0, y - y0] = sd[x, y]
            erase(im, group)
            h = max(3, round((y1 - y0 + 1) * .14))
            flat = piece.resize((piece.width, h), Image.LANCZOS)
            im.alpha_composite(flat, (x0, round((y0 + y1) / 2 - h / 2)))
        return im

    mouths, meta = sheet('mouths')
    t = meta['tile']; cols = meta['cols']
    tile = mouths.crop(((TALK_MOUTH % cols) * t, (TALK_MOUTH // cols) * t, (TALK_MOUTH % cols + 1) * t, (TALK_MOUTH // cols + 1) * t))
    ink = tile.getbbox(); tile = tile.crop(ink)

    def talk(im):
        allm = [p for g in mouth for p in g]
        x0, y0, x1, y1 = box(allm)
        erase(im, allm)
        w = max(40, round((x1 - x0 + 1) * .95)); h = round(tile.height * w / tile.width)
        m = tile.resize((w, h), Image.LANCZOS)
        ink_rgb = (27, 27, 31)
        px = m.load()
        for yy in range(m.height):
            for xx in range(m.width):
                r, g, b, a = px[xx, yy]
                if a: px[xx, yy] = ink_rgb + (a,) if r + g + b < 200 else (r, g, b, a)
        im.alpha_composite(m, (round((x0 + x1) / 2 - w / 2), round((y0 + y1) / 2 - h * .35)))
        return im

    n = img.copy()
    return {'neutral': n, 'blink': blink(img.copy()), 'talk': talk(img.copy()), 'talk_blink': talk(blink(img.copy()))}


def cutout(im):
    """The pack's previews sit on a flat light grey with a soft floor shadow: clear both from the edges inwards,
    stopping at anything with colour or real darkness (the character)."""
    w, h = im.size; px = im.load(); bg = px[0, 0][:3]
    lum = sum(bg) / 3
    grey = lambda c: max(c[:3]) - min(c[:3]) < 14 and 150 < sum(c[:3]) / 3 <= lum + 4   # brighter than the backdrop is the character's (a white bag)
    seen = set(); st = [(x, y) for x in range(w) for y in (0, h - 1)] + [(x, y) for y in range(h) for x in (0, w - 1)]
    while st:
        x, y = st.pop()
        if (x, y) in seen or not (0 <= x < w and 0 <= y < h): continue
        seen.add((x, y)); c = px[x, y]
        if not grey(c): continue
        px[x, y] = (0, 0, 0, 0); st += [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
    return im


def png(im):
    b = io.BytesIO(); im.save(b, 'PNG'); return b.getvalue()


def make(slug):
    folder = PACK / 'fantasy' / slug
    meta = next(c for c in json.loads((PACK / 'files.json').read_text())['characters'] if c['slug'] == slug)
    j, binv = read_glb((folder / meta['glb']).read_bytes())
    head_mat = next(i for i, m in enumerate(j['materials']) if m['name'].startswith('Face_'))
    mat = j['materials'][head_mat]
    tex = j['textures'][mat['pbrMetallicRoughness']['baseColorTexture']['index']]
    img = j['images'][tex['source']]; bv = j['bufferViews'][img['bufferView']]
    head = Image.open(io.BytesIO(bytes(binv[bv.get('byteOffset', 0):bv.get('byteOffset', 0) + bv['byteLength']])))
    f = faces(head)
    mats = []
    for k, name in enumerate(FACES):
        if k == 0:
            mat['name'] = 'Face_neutral'; img['name'] = 'Face_neutral'; mats.append(head_mat); continue
        data = png(f[name])
        while len(binv) % 4: binv.append(0)
        j['bufferViews'].append({'buffer': 0, 'byteOffset': len(binv), 'byteLength': len(data)}); binv += data
        j['images'].append({'bufferView': len(j['bufferViews']) - 1, 'mimeType': 'image/png', 'name': 'Face_' + name})
        j['textures'].append(dict(tex, source=len(j['images']) - 1))
        m = json.loads(json.dumps(mat)); m['name'] = 'Face_' + name
        m['pbrMetallicRoughness']['baseColorTexture']['index'] = len(j['textures']) - 1
        j['materials'].append(m); mats.append(len(j['materials']) - 1)
    for mesh in j['meshes']:
        for prim in mesh['primitives']:
            if prim.get('material') == head_mat:
                prim.setdefault('extensions', {})['KHR_materials_variants'] = {'mappings': [{'material': m, 'variants': [k]} for k, m in enumerate(mats)]}
    j.setdefault('extensions', {})['KHR_materials_variants'] = {'variants': [{'name': n} for n in FACES]}
    j['extensions']['GRUG_tuber'] = tuber_info(meta['name'], j)
    j['extensionsUsed'] = sorted(set(j.get('extensionsUsed', []) + ['KHR_materials_variants', 'GRUG_tuber']))
    j['extensionsRequired'] = sorted(set(j.get('extensionsRequired', []) + ['GRUG_tuber']))
    j['asset']['extras']['faces'] = FACES; j['asset']['extras']['talk'] = ['talk', 'talk_blink']
    OUT.mkdir(parents=True, exist_ok=True)
    out = OUT / (slug + '.tuber'); out.write_bytes(write_glb(j, binv))
    # the pack's own preview, small, for the 3D cover and the "Need to go 3D?" card
    pv = cutout(Image.open(folder / 'preview.png').convert('RGBA')); pv = pv.crop(pv.getbbox()); pv.thumbnail((360, 360))
    pv.save(OUT / (slug + '.webp'), 'WEBP', quality=88)
    return {'slug': slug, 'name': meta['name'], 'file': 'samples/' + out.name, 'preview': 'samples/' + slug + '.webp', 'bytes': out.stat().st_size}, f


def tuber_info(name, j):
    clips = [a.get('name') for a in j.get('animations', [])]
    return {'version': 1, 'kind': 'r6', 'app': 'Grug Avatar Maker', 'name': name, 'faces': FACES, 'head': 'Head',
            'idle': 'Idle_Loop' if 'Idle_Loop' in clips else None, 'talk': 'Idle_Talking_Loop' if 'Idle_Talking_Loop' in clips else None,
            'about': 'A Grug character for GrugTuber (grugdigital.com/grugtuber/). Faces are KHR_materials_variants on the Head.'}


if __name__ == '__main__':
    import sys
    rows = []
    for slug in PICKS:
        row, f = make(slug); rows.append(row); print('wrote', row['file'], row['bytes'])
        if '--preview' in sys.argv:
            strip = Image.new('RGBA', (512 * 4, FACE_H), 'white')
            for i, k in enumerate(FACES): strip.alpha_composite(f[k].crop((0, 0, 512, FACE_H)), (512 * i, 0))
            strip.save(f'/tmp/faces-{slug}.png')
    # keep the samples other scripts wrote (maker_samples.py: the VTuber & 3D Character Maker's), after these
    old = json.loads((OUT.parent / 'samples.json').read_text()) if (OUT.parent / 'samples.json').exists() else []
    rows += [r for r in old if r['slug'] not in PICKS and not any(r['slug'] == x['slug'] for x in rows)]
    (OUT.parent / 'samples.json').write_text(json.dumps(rows, indent=1) + '\n')
