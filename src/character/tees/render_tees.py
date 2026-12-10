"""Render every (Rich anti-aliasing at every size: the owner's call) tees_rig.py print at 8, 16 and 48 px into out/<id>-<N>.png (transparent where empty),
plus out/contact.png: each print zoomed, on its own tee colour, for looking at."""
import asyncio, base64, json, os, subprocess, sys
from PIL import Image
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
TEES = json.loads(subprocess.run([sys.executable, os.path.join(HERE, 'tees_rig.py')], capture_output=True, text=True, check=True).stdout)
SIZES = [8, 16, 32]

import colorsys
def rgb(h): return [int(h[k:k + 2], 16) / 255 for k in (1, 3, 5)]
def mix(a, b, f):
    """f of the way from tee colour a to print colour b. Where both are strongly coloured and far apart in hue (a red fin
    on a blue tee), a straight mix would invent a third colour (purple), so only the tee's lightness moves instead."""
    A, B = rgb(a), rgb(b); ha, la, sa = colorsys.rgb_to_hls(*A); hb, lb, sb = colorsys.rgb_to_hls(*B)
    dh = min(abs(ha - hb), 1 - abs(ha - hb)) * 360
    if sa > 0.25 and sb > 0.25 and dh > 50: C = colorsys.hls_to_rgb(ha, la + (lb - la) * f, sa)
    else: C = [x + (y - x) * f for x, y in zip(A, B)]
    return '#' + ''.join('%02x' % round(max(0, min(1, v)) * 255) for v in C)

def aa8(px, tee):
    """Rich anti-aliasing for the hand-placed 8 px prints: every inner stair-step corner (an empty pixel with print
    on two sides that meet) gets the print's colour half-mixed into the tee; a corner closed on three sides gets more."""
    N = 8; at = lambda x, y: px[y * N + x] if 0 <= x < N and 0 <= y < N else None; out = list(px)
    for y in range(N):
        for x in range(N):
            if px[y * N + x]: continue
            nb = {d: at(x + dx, y + dy) for d, (dx, dy) in dict(u=(0, -1), d=(0, 1), l=(-1, 0), r=(1, 0)).items()}
            pairs = [(a, b) for a, b in (('u', 'l'), ('u', 'r'), ('d', 'l'), ('d', 'r')) if nb[a] and nb[b]]
            if not pairs: continue
            c = nb[pairs[0][0]]; n = sum(1 for v in nb.values() if v)
            out[y * N + x] = mix(tee, c, 0.62 if n >= 3 else 0.42)
    return out

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg = await b.new_page()
        await pg.goto('file://' + HERE + '/test.html'); await pg.wait_for_timeout(1000)
        res = await pg.evaluate("""([tees,sizes])=>tees.map(t=>sizes.map(N=>{const sp={name:t.name,colors:t.colors,shapes:t.shapes};window.__ss.setSpec(sp);window.__ss.S.lines=true;window.__ss.S.aa=2;const r=window.__ss.build(sp,N);window.__ss.S.aa=1;return r.px}))""", [TEES, SIZES])
        await b.close()
    rows = []
    for t, per in zip(TEES, res):
        ims = []
        for N, px in zip(SIZES, per):
            im = Image.new('RGBA', (N, N), (0, 0, 0, 0))
            if N == 8:   # hand-placed grid; 'D' is the outline colour the renderer picked at 16
                ol = min((c for c in per[1] if c), key=lambda c: sum(int(c[k:k + 2], 16) for k in (1, 3, 5)))
                cols = dict(t['colors'], D=ol); px = [None if ch == '.' else cols[ch] for row in t['px8'] for ch in row]
                px = aa8(px, t['tee'])
            for i, c in enumerate(px):
                if c: im.putpixel((i % N, i // N), tuple(int(c[k:k + 2], 16) for k in (1, 3, 5)) + (255,))
            im.save(os.path.join(OUT, f"{t['id']}-{N}.png")); ims.append(im)
        rows.append((t, ims))
    Z = 192; sheet = Image.new('RGB', (len(SIZES) * (Z + 16) + 16, len(rows) * (Z + 16) + 16), '#888')
    for r, (t, ims) in enumerate(rows):
        for c, im in enumerate(ims):
            bg = Image.new('RGBA', (Z, Z), t['tee']); big = im.resize((Z, Z), Image.NEAREST); bg.alpha_composite(big)
            sheet.paste(bg.convert('RGB'), (16 + c * (Z + 16), 16 + r * (Z + 16)))
    sheet.save(os.path.join(OUT, 'contact.png')); print('ok', len(rows))

asyncio.run(main())
