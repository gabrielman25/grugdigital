"""Daily run, step 3: turn the converted Roblox items into ORIGINAL pixel-art clothes for the site.

A converted catalog item (make.py's layers) is only a guide here. Two things are kept from it, and nothing else:
  * the cut: which rows of the body, arms and legs the garment covers (a tube top, a t-shirt, a long sweater, a skirt,
    a dress), cleaned up and made symmetrical, with straps and front panels (an apron, a bib) where the item has them;
  * its broad colours: up to four colour areas, each moved to the nearest bright colour of a Lospec palette
    (palettes.json, credited there).
Everything drawn on top is new: hand-made pixel sprites (strawberries, hearts, stars...), lace and frilled hems, knit
ribs, pleats, gingham, stripes, bows, as chosen per item in a small recipe. The 64 x 64 and 128 x 128 layers are each
drawn at their own size (the sprites and trims exist at both), never scaled from one another.

    python3 src/minecraft/daily/originals.py RECIPE.json MAKE_OUT OUT [--publish]

RECIPE.json: {"date": "YYYY-MM-DD", "items": [{"id": "<catalog id from make.py>", "name": "Strawberry Picnic Dress",
  "desc": "pink dress with a strawberry print and a lace hem", "motif": "strawberry", "layout": "scatter"|"band",
  "fill": "plain"|"gingham"|"stripes", "trim": "lace"|"frill"|"stripe"|"none", "texture": "knit"|"pleats"|"none",
  "bow": "neck"|"waist"|"none", "palette": "<palette id>" (optional: the best fit otherwise), "accent": "#hex" (optional)}]}
Motifs: strawberry, heart, star, snowflake, flower, cherry, dot, none. Optional too: "areas": the most colour areas to
keep (1 for a sweater whose pattern is drawn new), "merge": how alike two areas may be before they become one (0.1),
"colours": ["#hex", ...] the colours as seen in the catalog picture (each area takes the nearest), "motif_colours":
{"a": "#hex", ...} for the sprite's letters, "sleeves": "auto"|"none"|"short"|"long" when the conversion got them wrong.

OUT gets, per item, <slug>-64.png / -128.png (the clothes layer, transparent elsewhere), <slug>-skin-hd.png /
-skin-standard.png (a whole skin to try), and preview.png (catalog picture | first conversion | the original design).
--publish also copies the layers into agents/minecraft/skins/daily/ and lists them in agents/minecraft/skins/daily.json,
where the Minecraft studios (/minecraft/ and /agents/minecraft/) show them under "New every day". The site never gets
the catalog id, name, picture or the first conversion: only the new design and its own name.
"""
import json, os, re, sys
import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
sys.path.insert(0, os.path.join(REPO, 'src', 'minecraft')); from convert import MC
SITE_DIR = os.path.join(REPO, 'agents', 'minecraft', 'skins', 'daily')
SITE_JSON = os.path.join(REPO, 'agents', 'minecraft', 'skins', 'daily.json')
THEME = 'New every day'
TONE = (234, 184, 146)

# ---------------------------------------------------------------- colour (OKLab)
def to_lab(rgb):
    c = np.asarray(rgb, float) / 255
    c = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    l = 0.4122214708 * c[..., 0] + 0.5363325363 * c[..., 1] + 0.0514459929 * c[..., 2]
    m = 0.2119034982 * c[..., 0] + 0.6806995451 * c[..., 1] + 0.1073969566 * c[..., 2]
    s = 0.0883024619 * c[..., 0] + 0.2817188376 * c[..., 1] + 0.6299787005 * c[..., 2]
    l, m, s = np.cbrt(l), np.cbrt(m), np.cbrt(s)
    return np.stack([0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
                     1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
                     0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s], -1)
def unhex(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def dist(a, b): return float(np.linalg.norm(np.asarray(a) - np.asarray(b)))

PALETTES = json.load(open(os.path.join(HERE, 'palettes.json')))['palettes']
for p in PALETTES:
    p['rgb'] = [unhex(c) for c in p['colors']]; p['lab'] = to_lab(p['rgb'])

def vivid(lab):
    """The colour the new design aims for: a cleaner, brighter version of the item's colour."""
    L, a, b = lab; C = np.hypot(a, b)
    if C > 0.02:   # catalog renders and the conversion wash colours out: give them back their colour
        k = min(0.24, max(C * 1.8, 0.11)) / C; a, b = a * k, b * k
    L = min(0.96, 0.1 + (L - 0.1) * 1.18) if L > 0.1 else L   # and their light
    return np.array([L, a, b])

def nearest(pal, lab, avoid=()):
    d = np.linalg.norm(pal['lab'] - lab, axis=1)
    for i in avoid: d[i] = 9
    return int(np.argmin(d))

def shade_of(pal, i, darker=True):
    """The palette colour to shade (or light) colour i with: same family, clearly darker (lighter)."""
    L0, a0, b0 = pal['lab'][i]; best, bd = None, 9
    for j, (L, a, b) in enumerate(pal['lab']):
        dL = (L0 - L) if darker else (L - L0)
        if dL < 0.06: continue
        d = abs(dL - 0.14) * 1.2 + np.hypot(a - a0, b - b0) * 2.2
        if d < bd: best, bd = j, d
    return best if best is not None else i

# ---------------------------------------------------------------- the skin's parts, as rings (R F L B side by side)
def part_box(p):
    R, F = MC[p]['R'], MC[p]['F']
    return dict(u=R[0], v=F[1] - R[2], d=R[2], w=F[2], h=F[3])
FACES = lambda b: {'R': (0, b['d']), 'F': (b['d'], b['w']), 'L': (b['d'] + b['w'], b['d']), 'B': (2 * b['d'] + b['w'], b['w'])}

def ring(arr, p, k):
    b = part_box(p); x0, y0 = b['u'] * k, (b['v'] + b['d']) * k
    return arr[y0:y0 + b['h'] * k, x0:x0 + (2 * b['d'] + 2 * b['w']) * k]

# ---------------------------------------------------------------- 1. the cut (at 64: one cell = one Standard pixel)
def cut(L64, parts):
    """{part: bool[h, ringW]} cleaned and symmetrical, plus rows kinds; arms and legs are made identical pairs."""
    A = L64[..., 3] > 0
    out = {}
    def rows_cov(p): r = ring(A, p, 1); return r.mean(1)
    for pair in (('rarm', 'larm'), ('rleg', 'lleg')):
        if pair[0] not in parts: continue
        b = part_box(pair[0]); W = 2 * b['d'] + 2 * b['w']
        cov = (rows_cov(pair[0]) + rows_cov(pair[1])) / 2
        rows = cov >= 0.42
        if pair[0] == 'rarm': rows[-1] = False   # the hands
        rows = fill_gaps(rows)
        m = np.repeat(rows[:, None], W, 1)
        out[pair[0]] = m; out[pair[1]] = m.copy()
    if 'body' in parts:
        b = part_box('body'); f = FACES(b); W = 2 * b['d'] + 2 * b['w']
        r = ring(A, 'body', 1); m = np.zeros_like(r)
        fx, fw = f['F']; bx, bw = f['B']
        for y in range(b['h']):
            if r[y].mean() >= 0.55: m[y] = True; continue
            front = r[y, fx:fx + fw]
            if front.mean() < 0.2: continue
            fr = front | front[::-1]
            m[y, fx:fx + fw] = fr
            back = r[y, bx:bx + bw]
            if back.mean() >= 0.15: m[y, bx:bx + bw] = back | back[::-1]
            for s in ('R', 'L'):
                sx, sw = f[s]
                if r[y, sx:sx + sw].mean() >= 0.5: m[y, sx:sx + sw] = True
        # whole rows sandwiched between cloth are cloth (holes left by pale cloth)
        full = m.mean(1) >= 0.99; anyc = m.any(1)
        for y in range(1, b['h'] - 1):
            if not full[y] and full[:y].any() and full[y + 1:].any() and (anyc[y] or (full[y - 1] and full[y + 1])):
                m[y] = True
        m = tidy(m)
        if m.sum() >= 6: out['body'] = m
    return out

def fill_gaps(rows):
    rows = rows.copy(); idx = np.where(rows)[0]
    if len(idx) == 0: return rows
    for y in range(idx[0], idx[-1] + 1):
        if not rows[y] and y > 0 and y + 1 < len(rows) and rows[y - 1] and rows[y + 1]: rows[y] = True
    # drop a lone cloth row floating away from the rest (but keep a bottom row: shoes)
    for y in idx:
        lone = not (y > 0 and rows[y - 1]) and not (y + 1 < len(rows) and rows[y + 1])
        if lone and y != len(rows) - 1 and len(idx) > 1: rows[y] = False
    return rows

def tidy(m):
    m = m.copy(); H, W = m.shape
    for _ in range(2):
        n = np.zeros((H, W), int)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            n += np.roll(np.roll(m, dy, 0), dx, 1) & (np.arange(H)[:, None] - dy >= 0) & (np.arange(H)[:, None] - dy < H)
        m = np.where(m & (n == 0), False, m)     # lone specks go
        m = np.where(~m & (n >= 3), True, m)     # pinholes fill
    return m

# ---------------------------------------------------------------- 2. the colour areas
def kmeans(X, k, it=25):
    rng = np.random.default_rng(1)
    C = X[rng.choice(len(X), k, replace=False)]
    for _ in range(it):
        lab = np.argmin(((X[:, None] - C[None]) ** 2).sum(-1), 1)
        for j in range(k):
            if (lab == j).any(): C[j] = X[lab == j].mean(0)
    return C, lab

def areas(L128, shape, most=3, merge=0.1):
    """Row labels per part (and a front panel on the body), with each label's average colour in OKLab."""
    cells = {}   # part -> (h, W, list of lab samples per cell)
    X = []
    for p, m in shape.items():
        r = ring(L128, p, 2).astype(float)
        H, W = m.shape
        for y in range(H):
            for x in range(W):
                if not m[y, x]: continue
                px = r[2 * y:2 * y + 2, 2 * x:2 * x + 2].reshape(-1, 4)
                px = px[px[:, 3] > 0]
                if len(px): X.append((p, y, x, px[:, :3].mean(0)))
    if not X: raise SystemExit('nothing to read')
    lab = to_lab(np.array([c for *_, c in X]))
    k = min(most, max(1, len(X) // 12))
    C, lb = kmeans(lab, k)
    # merge areas that are nearly the same colour, drop tiny ones
    changed = True
    while changed:
        changed = False; ids = sorted(set(lb))
        for i in ids:
            for j in ids:
                if i < j and dist(C[i], C[j]) < merge:
                    lb[lb == j] = i; C[i] = lab[lb == i].mean(0); changed = True; break
            if changed: break
        for i in sorted(set(lb)):
            if (lb == i).mean() < 0.06 and len(set(lb)) > 1:
                rest = [j for j in set(lb) if j != i]
                for n in np.where(lb == i)[0]: lb[n] = min(rest, key=lambda j: dist(lab[n], C[j]))
                changed = True; break
    cell = {(p, y, x): l for (p, y, x, _), l in zip(X, lb)}
    rows, panel = {}, {}
    for p, m in shape.items():
        H, W = m.shape; lab_rows = []
        sides = [x for fc in ('R', 'L') for x in range(FACES(part_box(p))[fc][0], sum(FACES(part_box(p))[fc]))] if p == 'body' else []
        for y in range(H):
            v = [cell[(p, y, x)] for x in sides if (p, y, x) in cell]
            if not v: v = [cell[(q, y, x)] for q in (PAIR.get(p, (p,))) for x in range(W) if (q, y, x) in cell]
            lab_rows.append(max(set(v), key=v.count) if v else -1)
        rows[p] = smooth_rows(lab_rows)
    if 'body' in shape:
        b = part_box('body'); fx, fw = FACES(b)['F']; H = b['h']
        cand = []
        for y in range(H):
            mid = [cell.get(('body', y, x)) for x in range(fx + fw // 4, fx + fw - fw // 4)]
            mid = [c for c in mid if c is not None]
            if not mid: cand.append(None); continue
            c = max(set(mid), key=mid.count)
            if c != rows['body'][y] and mid.count(c) >= len(mid) * 0.6:
                n = sum(1 for x in range(fx, fx + fw) if cell.get(('body', y, x)) == c)
                cand.append((c, max(2, min(fw - 2, int(round(n / 2)) * 2))))
            else: cand.append(None)
        y = 0
        while y < H:   # a panel needs 3 rows of the same colour running down the front
            if cand[y] is None: y += 1; continue
            c = cand[y][0]; z = y
            while z < H and cand[z] is not None and cand[z][0] == c: z += 1
            if z - y >= 3:
                ws = [cand[i][1] for i in range(y, z)]
                for i in range(y, z): panel[i] = (c, int(np.median(ws[max(0, i - y - 1):i - y + 2])) // 2 * 2)
            y = z
    centres = {int(i): lab[lb == i].mean(0) for i in set(lb)}
    weight = {int(i): float((lb == i).mean()) for i in set(lb)}
    return rows, panel, centres, weight

PAIR = {'rarm': ('rarm', 'larm'), 'larm': ('rarm', 'larm'), 'rleg': ('rleg', 'lleg'), 'lleg': ('rleg', 'lleg')}

def smooth_rows(lr):
    lr = list(lr); n = len(lr)
    for y in range(1, n - 1):   # a one-row stripe of another colour in the middle of a run is noise
        if lr[y] != -1 and lr[y - 1] == lr[y + 1] != -1 and lr[y] != lr[y - 1]: lr[y] = lr[y - 1]
    return lr

# ---------------------------------------------------------------- 3. the sprites (hand-drawn, one set per size)
SPR = {
 64: {
  'strawberry': [".bb.", "aaaa", "acaa", ".aa."],
  'heart':      ["a..a", "aaaa", ".aa."],
  'star':       [".aa.", "aaaa", ".aa.", "a..a"],
  'snowflake':  ["a..a", ".aa.", ".aa.", "a..a"],
  'flower':     [".aa.", "abba", ".aa."],
  'cherry':     [".cc.", "c..c", "a..a"],
  'dot':        ["aa", "aa"],
  'bow':        ["aa..aa", "aaccaa", "aa..aa"],
  'mini':       ["aa"],
 },
 128: {
  'strawberry': ["..bb..", ".bbbb.", "acaaca", "aaacaa", ".caaa.", ".aaaa.", "..aa.."],
  'heart':      ["ab..aa", "aaaaaa", "aaaaaa", ".aaaa.", "..aa.."],
  'star':       ["..aa..", "..aa..", "aaaaaa", ".aaaa.", ".aaaa.", "aa..aa"],
  'snowflake':  ["..aa..", "a.aa.a", ".aaaa.", ".aaaa.", "a.aa.a", "..aa.."],
  'flower':     ["..aa..", "..aa..", "aabbaa", "aabbaa", "..aa..", "..aa.."],
  'cherry':     ["..cc..", ".c..c.", ".c..c.", "ba..ba", "aa..aa"],
  'dot':        [".aa.", "aaaa", "aaaa", ".aa."],
  'bow':        ["aaa....aaa", "aaaa..aaaa", "aaaaccaaaa", "aaaa..aaaa", "aaa....aaa"],
  'mini':       ["aa", "aa"],
 }}
# what each sprite's letters are, as colours to look for in the palette (OKLab targets from plain sRGB)
MOTIF_COLOURS = {
 'strawberry': {'a': (226, 38, 64), 'b': (70, 170, 70), 'c': (255, 230, 140)},
 'heart':      {'a': (240, 70, 120), 'b': (255, 210, 225)},
 'star':       {'a': (255, 214, 64)},
 'snowflake':  {'a': (245, 250, 255)},
 'flower':     {'a': (255, 255, 255), 'b': (255, 205, 60)},
 'cherry':     {'a': (220, 30, 50), 'b': (255, 170, 170), 'c': (60, 140, 60)},
 'dot':        {'a': (255, 255, 255)},
}

# ---------------------------------------------------------------- 4. drawing
class Canvas:
    def __init__(self, k, pal):
        self.k, self.pal = k, pal
        self.rgba = np.zeros((64 * k, 64 * k, 4), np.uint8)
    def put(self, p, x, y, ci):   # x, y in ring pixels of this canvas
        b = part_box(p); k = self.k
        X, Y = b['u'] * k + x, (b['v'] + b['d']) * k + y
        if ci is None: self.rgba[Y, X] = 0
        else: self.rgba[Y, X] = (*self.pal['rgb'][ci], 255)
    def put_face(self, p, face, x, y, ci):   # U / D faces, x, y in face pixels
        U = MC[p][face]; k = self.k
        self.rgba[U[1] * k + y, U[0] * k + x] = (*self.pal['rgb'][ci], 255)

def design(item, L64, L128, recipe, kind):
    parts = ['body', 'rarm', 'larm'] if kind == 'shirt' else ['rleg', 'lleg', 'body']
    shape = cut(L64, parts)
    under = False
    if kind == 'pants' and 'body' in shape:
        under = True   # pants paint the waist (and a dress the whole torso): shown wherever the top leaves skin
    sl = recipe.get('sleeves', 'auto')
    if kind == 'shirt' and sl != 'auto':
        for a in ('rarm', 'larm'):
            if sl == 'none': shape.pop(a, None); continue
            b = part_box(a); W = 2 * b['d'] + 2 * b['w']; m = np.zeros((b['h'], W), bool)
            m[:4 if sl == 'short' else b['h'] - 1] = True; shape[a] = m
    if not shape: raise ValueError('nothing left after cleaning')
    rows, panel, centres, weight = areas(L128, shape, int(recipe.get('areas', 3)), float(recipe.get('merge', 0.1)))
    # the palette: as asked, else the one whose bright colours fit this item best
    targets = {i: vivid(c) for i, c in centres.items()}
    if recipe.get('colours'):   # the colours as seen in the catalog picture, biggest area first
        want = sorted((to_lab(unhex(h)) for h in recipe['colours']), key=lambda c: c[0])
        big = sorted(sorted(weight, key=lambda i: -weight[i])[:len(want)], key=lambda i: centres[i][0])
        for i, c in zip(big, want): targets[i] = c   # the biggest areas, matched darkest to darkest
    def fit(pal):
        used, err, m = [], 0, {}
        for i in sorted(targets, key=lambda i: -weight[i]):
            j = nearest(pal, targets[i], used); used.append(j); m[i] = j
            err += weight[i] * dist(pal['lab'][j], targets[i])
        return err, m
    pals = [p for p in PALETTES if p['id'] == recipe.get('palette')] or PALETTES
    pal = min(pals, key=lambda p: fit(p)[0]); colour = fit(pal)[1]
    main = max(weight, key=weight.get)
    lab = pal['lab']
    def contrast(i, j): return dist(lab[i], lab[j])
    def pick(rgb, against, need=0.16):
        j = nearest(pal, to_lab(rgb))
        if contrast(j, against) >= need: return j
        # the nearest colour of the right family that stands out from the cloth
        order = np.argsort(np.linalg.norm(lab - to_lab(rgb), axis=1))
        for o in order:
            if contrast(o, against) >= need: return int(o)
        return j
    base = colour[main]
    if recipe.get('accent'): accent = nearest(pal, to_lab(unhex(recipe['accent'])))
    else:
        others = [colour[i] for i in sorted(weight, key=lambda i: -weight[i]) if i != main and contrast(colour[i], base) > 0.18]
        accent = others[0] if others else pick((255, 255, 255) if lab[base][0] < 0.62 else (60, 40, 80), base, 0.25)
    motif = recipe.get('motif', 'none')
    mcol = {}
    if motif in MOTIF_COLOURS:
        for letter, rgb in MOTIF_COLOURS[motif].items():
            if letter in recipe.get('motif_colours', {}): mcol[letter] = nearest(pal, to_lab(unhex(recipe['motif_colours'][letter])))
            else: mcol[letter] = pick(rgb, base, 0.14 if letter != 'a' else 0.18)
    out = {}
    for k in (1, 2):
        cv = Canvas(k, pal)
        paint(cv, shape, rows, panel, colour, base, accent, mcol, recipe, kind, k)
        out[64 * k] = cv.rgba
    meta = {'palette': pal, 'under': under, 'colours': [pal['colors'][colour[i]] for i in sorted(weight, key=lambda i: -weight[i])],
            'accent': pal['colors'][accent]}
    return out, meta

def paint(cv, shape, rows, panel, colour, base, accent, mcol, recipe, kind, k):
    pal = cv.pal
    trim = recipe.get('trim', 'none'); texture = recipe.get('texture', 'none'); fill = recipe.get('fill', 'plain')
    motif = recipe.get('motif', 'none'); layout = recipe.get('layout', 'scatter'); bow = recipe.get('bow', 'none')
    shade = {}
    def S(i): shade.setdefault(i, shade_of(pal, i)); return shade[i]
    light = {}
    def Lt(i): light.setdefault(i, shade_of(pal, i, False)); return light[i]
    # what colour each cell is, and where each part's garment runs (blocks of cloth rows)
    for p, m in shape.items():
        b = part_box(p); f = FACES(b); H, W = m.shape
        def cell_colour(y, x):
            c = rows[p][y]
            if p == 'body' and y in panel:
                pc, pw = panel[y]; fx, fw = f['F']; lo = fx + (fw - pw) // 2
                if lo <= x < lo + pw: c = pc
            return colour.get(c, base) if c != -1 else base
        grid = np.full((H * k, W * k), -1)
        for y in range(H):
            for x in range(W):
                if m[y, x]: grid[y * k:(y + 1) * k, x * k:(x + 1) * k] = cell_colour(y, x)
        # fills: gingham and stripes on the main colour
        if fill in ('gingham', 'stripes'):
            blk = 2 * k
            for Y in range(H * k):
                for X in range(W * k):
                    if grid[Y, X] != base: continue
                    if fill == 'gingham':
                        a, bb = (X // blk) % 2, (Y // blk) % 2
                        grid[Y, X] = base if a and bb else Lt(base) if not a and not bb else mix_pick(pal, base, Lt(base))
                    elif Y % (3 * k) < k: grid[Y, X] = accent
        # motifs on the main colour
        if motif in SPR[64 * k] and mcol:
            stamp_motifs(grid, m, f, H, W, k, motif, mcol, base, layout, accent)
        # the hems: where a sleeve, a top or a skirt ends (holes in lace only where skin shows below)
        hems = []
        legs_cloth = any(q in shape and shape[q].any() for q in ('rleg', 'lleg'))
        for (y0, y1) in runs(m.any(1)):
            if p == 'body' and kind == 'pants' and legs_cloth and y1 >= H: continue
            if p in ('rleg', 'lleg') and y0 == 0:
                r = y0
                while r < y1 and rows[p][r] == rows[p][y0]: r += 1
                if r < y1:
                    if r - y0 >= 2: hems.append((y0, r, False))   # a skirt over tights: its hem
                    continue
                if y1 < H: hems.append((y0, y1, True))
                continue
            if p in ('rleg', 'lleg') and y1 >= H: continue   # trousers, socks and shoes end at the foot
            hems.append((y0, y1, True))
        for (y0, y1, skin_below) in hems:
            if texture == 'knit' and y1 - y0 >= 3:
                for Y in range(y1 * k - (1 if k == 1 else 3), y1 * k):
                    for X in range(W * k):
                        if grid[Y, X] >= 0 and X % 2: grid[Y, X] = S(grid[Y, X])
            if trim == 'lace':
                lace(grid, ["aaaa", ".aa."] if k == 2 else ["a."], y1 * k - (2 if k == 2 else 1), W * k, accent, holes=skin_below)
            elif trim == 'frill':
                lace(grid, ["aaaa", "a..a"] if k == 2 else ["aa"], y1 * k - (2 if k == 2 else 1), W * k, accent, holes=False)
            elif trim == 'stripe':
                for Y in range(y1 * k - (2 if k == 2 else 1), y1 * k):
                    for X in range(W * k):
                        if grid[Y, X] >= 0: grid[Y, X] = accent
            elif texture != 'knit' and y1 - y0 >= 3:
                for X in range(W * k):   # a quiet hem line in the shade of its colour
                    if grid[y1 * k - 1, X] >= 0: grid[y1 * k - 1, X] = S(grid[y1 * k - 1, X])
        pleated = list(hems) if p in ('rleg', 'lleg') else [(y0, y1, 0) for (y0, y1) in runs(m.any(1)) if kind == 'pants' and y0 >= H // 2] if p == 'body' else []
        if texture == 'pleats' and k == 2:   # a skirt's pleats, from the waist (on the torso) to its hem
            for (y0, y1, _) in pleated:
                for Y in range(y0 * k + (1 if p != 'body' else 3), y1 * k - (2 if p != 'body' else 0)):
                    for X in range(W * k):
                        if grid[Y, X] >= 0 and X % 4 == 3: grid[Y, X] = S(grid[Y, X])
        # a bow at the neckline or the waist, front only
        if bow != 'none' and p == 'body':
            spr = SPR[64 * k]['bow']; sw, sh = len(spr[0]), len(spr); fx, fw = f['F']
            ys = [y for y in range(H) if m[y].any()]
            if ys:
                if bow == 'neck': top = ys[0] * k
                else:   # where the top meets the skirt, else the bottom of the torso
                    ch = [y for y in range(H // 2, H) if rows[p][y] != rows[p][y - 1] and rows[p][y] != -1]
                    top = (ch[-1] * k - sh // 2) if ch else (ys[-1] + 1) * k - sh
                left = fx * k + (fw * k - sw) // 2
                under_bow = int(grid[min(top + sh // 2, H * k - 1), left + sw // 2])
                if under_bow < 0: under_bow = base
                bowc = accent if contrast_ok(pal, accent, under_bow) else pick_far(pal, under_bow)
                for yy, row in enumerate(spr):
                    for xx, ch_ in enumerate(row):
                        Y, X = top + yy, left + xx
                        if ch_ != '.' and 0 <= Y < H * k and grid[Y, X] >= 0: grid[Y, X] = bowc if ch_ == 'a' else S(bowc)
        for Y in range(H * k):
            for X in range(W * k):
                if grid[Y, X] == -2: cv.put(p, X, Y, None)
                elif grid[Y, X] >= 0: cv.put(p, X, Y, int(grid[Y, X]))
        # tops and bottoms of the boxes
        if m[0].any():
            Uf = MC[p]['U']; fx, fw = f['F']
            for y in range(Uf[3] * k):
                for x in range(Uf[2] * k):
                    if m[0, fx + x // k]: cv.put_face(p, 'U', x, y, int(grid[0, fx * k + x]) if grid[0, fx * k + x] >= 0 else base)
        if p != 'rarm' and p != 'larm' and m[-1].all():
            Df = MC[p]['D']; c = S(colour.get(rows[p][-1], base))
            for y in range(Df[3] * k):
                for x in range(Df[2] * k): cv.put_face(p, 'D', x, y, c)

def contrast_ok(pal, i, j): return dist(pal['lab'][i], pal['lab'][j]) > 0.18
def pick_far(pal, i):
    d = np.linalg.norm(pal['lab'] - pal['lab'][i], axis=1); return int(np.argmax(d))
def mix_pick(pal, i, j):
    t = (pal['lab'][i] + pal['lab'][j]) / 2; return nearest(pal, t)

def runs(rows):
    out, y = [], 0
    while y < len(rows):
        if rows[y]:
            z = y
            while z < len(rows) and rows[z]: z += 1
            out.append((y, z)); y = z
        else: y += 1
    return out

def lace(grid, pat, top, W, colour, holes, under=None):
    for yy, row in enumerate(pat):
        Y = top + yy
        if Y < 0 or Y >= grid.shape[0]: continue
        for X in range(W):
            if grid[Y, X] < 0: continue
            ch = row[X % len(row)]
            if ch == 'a': grid[Y, X] = colour
            elif holes: grid[Y, X] = -2

def stamp_motifs(grid, m, f, H, W, k, motif, mcol, base, layout, accent):
    spr = SPR[64 * k][motif]; mini = SPR[64 * k]['mini']
    sw, sh = len(spr[0]), len(spr); gap = 1 if k == 1 else 3
    def stamp(s, left, top, flip=False):
        for yy, row in enumerate(s):
            if flip: row = row[::-1]
            for xx, ch in enumerate(row):
                Y, X = top + yy, left + xx
                if ch == '.' or not (0 <= Y < grid.shape[0] and 0 <= X < grid.shape[1]): continue
                if grid[Y, X] != base: continue
                c = mcol.get(ch, mcol.get('a'))
                if c is not None: grid[Y, X] = c
    # the main colour's rows
    rowsb = [Y for Y in range(H * k) if (grid[Y] == base).sum() >= 2]
    if not rowsb: return
    for y0, y1 in runs(np.isin(np.arange(H * k), rowsb)):
        hgt = y1 - y0
        if hgt < sh: continue
        if layout == 'band':
            top = y0 + (hgt - sh) // 2
            for face, (fx, fw) in f.items():
                Wf = fw * k; X0 = fx * k
                if Wf >= 2 * sw + 2: stamp(spr, X0 + Wf // 4 - sw // 2 + (0 if k == 1 else 0), top); stamp(spr, X0 + Wf - Wf // 4 - sw // 2 - (sw % 2), top, True)
                elif k == 1 and Wf < 6: stamp(mini, X0 + (Wf - len(mini[0])) // 2, top + (sh - len(mini)) // 2)
                elif Wf >= sw: stamp(spr, X0 + (Wf - sw) // 2, top)
                for Y in (top - 1 - (k - 1), top + sh + (k - 1)):   # a line above and below the band
                    if y0 <= Y < y1:
                        for X in range(X0, X0 + Wf):
                            if grid[Y, X] == base: grid[Y, X] = accent if accent is not None else mcol['a']
            continue
        n = max(1, (hgt + gap) // (sh + gap)); top0 = y0 + (hgt - (n * (sh + gap) - gap)) // 2
        for r in range(n):
            top = top0 + r * (sh + gap)
            for face, (fx, fw) in f.items():
                Wf = fw * k; X0 = fx * k
                wide = Wf >= 2 * sw + 2
                if k == 1 and Wf < 6:   # Standard's 4-pixel arms, legs and sides: a whole sprite would be a blob
                    mw, mh = len(mini[0]), len(mini)
                    if r % 2 == 0: stamp(mini, X0 + (Wf - mw) // 2, top + (sh - mh) // 2)
                elif r % 2 == 0:
                    if Wf >= sw: stamp(spr, X0 + (Wf - sw) // 2, top)
                else:
                    if wide:
                        q = Wf // 4
                        stamp(spr, X0 + Wf // 2 - q - sw // 2, top); stamp(spr, X0 + Wf // 2 + q - sw // 2, top, True)
                    else:
                        mw, mh = len(mini[0]), len(mini)
                        stamp(mini, X0 + (Wf - mw) // 2, top + (sh - mh) // 2)

# ---------------------------------------------------------------- whole skins, views and the run
def whole(layer):
    res = layer.shape[0]; k = res // 64
    im = Image.new('RGBA', (res, res), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for p in ('head', 'body', 'rarm', 'larm', 'rleg', 'lleg'):
        for f, (u, v, w, h) in MC[p].items(): d.rectangle([u * k, v * k, (u + w) * k - 1, (v + h) * k - 1], fill=TONE + (255,))
    im.alpha_composite(Image.fromarray(layer, 'RGBA'))
    d = ImageDraw.Draw(im)
    for p in ('rarm', 'larm'):   # the hands
        for f in 'FBLR':
            u, v, w, h = MC[p][f]; d.rectangle([u * k, (v + h - 1) * k, (u + w) * k - 1, (v + h) * k - 1], fill=TONE + (255,))
        u, v, w, h = MC[p]['D']; d.rectangle([u * k, v * k, (u + w) * k - 1, (v + h) * k - 1], fill=TONE + (255,))
    return im

def view(sk, face, s):
    k = sk.size[0] // 64; im = Image.new('RGBA', (16 * k, 32 * k))
    pos = {'head': (4, 0), 'body': (4, 8), 'rarm': (0, 8), 'larm': (12, 8), 'rleg': (4, 20), 'lleg': (8, 20)}
    for part, (x, y) in pos.items():
        if face == 'B': x = 12 - x if part not in ('head', 'body') else x
        u, v, w, h = MC[part][face]
        im.paste(sk.crop((u * k, v * k, (u + w) * k, (v + h) * k)), (x * k, y * k))
    return im.resize((16 * s, 32 * s), Image.NEAREST)

def slug(s): return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')[:40] or 'item'

def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    publish = '--publish' in sys.argv
    recipe_path, made, out = args
    R = json.load(open(recipe_path)); date = R.get('date', '')
    items = {str(i['id']): i for i in json.load(open(os.path.join(made, 'items.json')))}
    os.makedirs(out, exist_ok=True)
    done = []
    for rc in R['items']:
        it = items.get(str(rc['id']))
        if not it: print('not in items.json:', rc['id']); continue
        lay = {t: np.array(Image.open(os.path.join(made, f)).convert('RGBA')) for f in it['files'] for t in ('hd', 'standard') if f.endswith(f'-layer-{t}.png')}
        try: layers, meta = design(it, lay['standard'], lay['hd'], rc, it['kind'])
        except Exception as e: print('skip', rc['id'], e); continue
        s = slug(rc['name'])
        files = {}
        for res, tag in ((64, 'standard'), (128, 'hd')):
            Image.fromarray(layers[res], 'RGBA').save(os.path.join(out, f'{s}-{res}.png'))
            whole(layers[res]).save(os.path.join(out, f'{s}-skin-{tag}.png'))
            files[res] = os.path.join(out, f'{s}-{res}.png')
        done.append({'rc': rc, 'it': it, 'slug': s, 'meta': meta, 'files': files})
        print('designed', it['kind'], rc['id'], '->', rc['name'], '|', meta['palette']['name'], meta['colours'], 'under' if meta['under'] else '')
    # the owner's preview: catalog picture | first conversion | the new design at HD and Standard
    S = 5; cw = 16 * S
    sh = Image.new('RGB', (2 * (200 + 4 * cw + 70), ((len(done) + 1) // 2) * (32 * S + 40) + 10), (36, 38, 42)); d = ImageDraw.Draw(sh)
    for j, e in enumerate(done):
        x, y = (j % 2) * (200 + 4 * cw + 70) + 10, (j // 2) * (32 * S + 40) + 10
        first = Image.open(os.path.join(made, [f for f in e['it']['files'] if f.endswith('-hd.png') and '-layer-' not in f][0])).convert('RGBA')
        sk_hd = Image.open(os.path.join(out, f"{e['slug']}-skin-hd.png")); sk_sd = Image.open(os.path.join(out, f"{e['slug']}-skin-standard.png"))
        panes = [view(first, 'F', S), view(sk_hd, 'F', S), view(sk_hd, 'B', S), view(sk_sd, 'F', S)]
        for i, im in enumerate(panes): sh.paste(im, (x + i * (cw + 10), y + 22), im)
        d.text((x, y + 4), f"{e['rc']['name']}  ({e['it']['kind']}, {e['meta']['palette']['name']})", fill=(255, 255, 255))
        d.text((x + 4 * (cw + 10), y + 30), "first conversion |\nnew HD front |\nnew HD back |\nnew Standard", fill=(150, 150, 150))
    sh.save(os.path.join(out, 'preview.png'))
    if publish:
        os.makedirs(SITE_DIR, exist_ok=True)
        cat = json.load(open(SITE_JSON)) if os.path.exists(SITE_JSON) else {'theme': THEME, 'items': []}
        have = {i['id'] for i in cat['items']}
        new = []
        for e in done:
            iid = 'new-' + e['slug']; n = 2
            while iid in have: iid = f"new-{e['slug']}-{n}"; n += 1
            have.add(iid)
            for res in (64, 128): Image.open(e['files'][res]).save(os.path.join(SITE_DIR, f'{iid}-{res}.png'), optimize=True)
            pal = e['meta']['palette']
            new.append({'id': iid, 'name': e['rc']['name'], 'theme': THEME, 'part': 'top' if e['it']['kind'] == 'shirt' else 'bottom',
                        **({'under': True} if e['meta']['under'] else {}), 'desc': e['rc'].get('desc', e['rc']['name']),
                        'palette': f"{pal['name']} by {pal['author']}", 'added': date})
        cat['items'] = new + cat['items']   # newest first
        json.dump(cat, open(SITE_JSON, 'w'), indent=1, ensure_ascii=False); open(SITE_JSON, 'a').write('\n')
        print('published', len(new), 'to', SITE_JSON)
    print(json.dumps({'made': len(done), 'preview': os.path.join(out, 'preview.png')}))

if __name__ == '__main__':
    main()
