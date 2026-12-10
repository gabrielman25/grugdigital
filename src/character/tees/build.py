"""Graphic tees: plain t-shirts with a pixel-art print on the chest, for the Character Studio's Wardrobe (Tops only).

    python3 src/character/tees/build.py              # templates, Minecraft layers and both catalogs
    python3 src/character/tees/build.py --previews   # also the avatar pictures (serve the repo on localhost:8765 first)

The prints are drawn with Sprite Smith (the owner's pixel-art tool) from the shape specs in tees_rig.py, with Rich
anti-aliasing, and kept here as prints/<id>-<size>.png (render_tees.py makes them, from a copy of the Sprite Smith bench):
  - 32 px for the Roblox classic shirt: the torso front is 128 x 128, so the print goes on at 3x (96 x 96).
  - 16 px for the HD Minecraft skin (x16): the chest is 16 x 24, the print fills its width, 1:1.
  - 8 px for the classic Minecraft skin (x8): the chest is 8 x 12. At 8 pixels Sprite Smith's outline would eat half the
    print, so these are placed by hand (tees_rig.py, P8) and given stair-step anti-aliasing by render_tees.py.

For every tee this writes
  character/wardrobe/<id>/shirt.webp   the 585 x 559 Roblox shirt template (lossless, so the print stays sharp)
  character/wardrobe/<id>/pants.webp   the plain charcoal basics (the studio wants a pair; tees are Tops only)
  character/wardrobe/<id>/top.webp     the avatar wearing it (--previews)
  agents/minecraft/skins/<id>-64.png and -128.png   the Minecraft clothing layers, drawn pixel for pixel (not resized)
and adds the tee to character/wardrobe/wardrobe.json and agents/minecraft/skins/outfits.json with
"only": "top" (the Bottoms tab leaves it out) and "pixel": true (src/minecraft/convert.py keeps these layers as they are).
"""
import asyncio, base64, colorsys, io, json, pathlib, sys
from PIL import Image

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
WD = ROOT / 'character' / 'wardrobe'
MC = ROOT / 'agents' / 'minecraft' / 'skins'
THEME = 'Graphic tees'
TEES = json.loads((HERE / 'tees.json').read_text())

# Roblox classic clothing template rects [x, y, w, h] (the studio's TORSO / RLIMB / LLIMB)
TW, TH = 585, 559
TORSO = dict(F=(231, 74, 128, 128), B=(427, 74, 128, 128), R=(165, 74, 64, 128), L=(361, 74, 64, 128), U=(231, 8, 128, 64), D=(231, 204, 128, 64))
RLIMB = dict(L=(19, 355, 64, 128), B=(85, 355, 64, 128), R=(151, 355, 64, 128), F=(217, 355, 64, 128), U=(217, 289, 64, 64), D=(217, 485, 64, 64))
LLIMB = dict(F=(308, 355, 64, 128), L=(374, 355, 64, 128), B=(440, 355, 64, 128), R=(506, 355, 64, 128), U=(308, 289, 64, 64), D=(308, 485, 64, 64))

def box(u, v, w, h, d):
    return dict(U=(u + d, v, w, d), D=(u + d + w, v, w, d), R=(u, v + d, d, h), F=(u + d, v + d, w, h), L=(u + d + w, v + d, d, h), B=(u + 2 * d + w, v + d, w, h))
MCB = dict(body=box(16, 16, 8, 12, 4), rarm=box(40, 16, 4, 12, 4), larm=box(32, 48, 4, 12, 4))

def rgb(h): return tuple(int(h[k:k + 2], 16) for k in (1, 3, 5))
def shade(h):
    """The tee's second shade (collar and hems): a little darker, or a little lighter on a very dark tee."""
    r, g, b = (v / 255 for v in rgb(h)); hh, l, s = colorsys.rgb_to_hls(r, g, b)
    l = l + 0.12 if l < 0.22 else l * 0.8
    return tuple(round(v * 255) for v in colorsys.hls_to_rgb(hh, l, s))

def fill(im, rect, col):
    x, y, w, h = rect; im.paste(col + (255,), (x, y, x + w, y + h))

def roblox(t):
    tee, sh = rgb(t['tee']), shade(t['tee']); im = Image.new('RGBA', (TW, TH), (0, 0, 0, 0))
    for f, r in TORSO.items(): fill(im, r, tee)
    for f in 'FBLR':   # hem along the bottom
        x, y, w, h = TORSO[f]; fill(im, (x, y + h - 6, w, 6), sh)
    for f in 'FB':     # crew collar
        x, y, w, h = TORSO[f]; fill(im, (x + 40, y, 48, 6), sh)
    for L in (RLIMB, LLIMB):   # short sleeves: the top 54 px of each side, with a hem
        for f in 'FBLR':
            x, y, w, h = L[f]; fill(im, (x, y, w, 54), tee); fill(im, (x, y + 48, w, 6), sh)
        fill(im, L['U'], tee)
    p = Image.open(HERE / 'prints' / f"{t['id']}-32.png").convert('RGBA').resize((96, 96), Image.NEAREST)
    x, y, w, h = TORSO['F']; im.alpha_composite(p, (x + 16, y + 14))
    return im

def basics():
    """The plain charcoal trousers with dark shoes worn under a top in the Wardrobe's previews (as in wardrobe.py)."""
    im = Image.new('RGBA', (TW, TH), (0, 0, 0, 0))
    for L in (RLIMB, LLIMB):
        for f, r in L.items(): fill(im, r, rgb('#4b4f58'))
        for f in 'FBLR':
            x, y, w, h = L[f]; fill(im, (x, y + h - 18, w, 18), rgb('#24252a'))
        fill(im, L['D'], rgb('#24252a'))
    return im

def minecraft(t, res):
    """The clothing layer: the tee on the body and the top of both arms, the print on the chest, the rest see-through."""
    k = res // 64; tee, sh = rgb(t['tee']), shade(t['tee']); im = Image.new('RGBA', (res, res), (0, 0, 0, 0))
    R = lambda r: tuple(v * k for v in r)
    for f, r in MCB['body'].items(): fill(im, R(r), tee)
    for f in 'FBLR':
        u, v, w, h = R(MCB['body'][f]); fill(im, (u, v + h - k, w, k), sh)   # hem
    for f in 'FB':
        u, v, w, h = R(MCB['body'][f]); fill(im, (u + w // 4, v, w // 2, k), sh)   # collar
    for a in ('rarm', 'larm'):
        fill(im, R(MCB[a]['U']), tee)
        for f in 'FBLR':
            u, v, w, h = R(MCB[a][f]); fill(im, (u, v, w, 4 * k), tee); fill(im, (u, v + 3 * k, w, k), sh)
    n = 8 * k; p = Image.open(HERE / 'prints' / f"{t['id']}-{n}.png").convert('RGBA')
    u, v, w, h = R(MCB['body']['F']); im.alpha_composite(p, (u, v + (2 if k == 1 else 3)))
    return im

def entry(t):
    return {'id': t['id'], 'name': t['name'], 'theme': THEME, 'desc': t['desc'], 'only': 'top', 'pixel': True}

def catalog(path, first_after='Streetwear'):
    w = json.loads(path.read_text())
    if THEME not in w['themes']: w['themes'].insert(w['themes'].index(first_after) + 1 if first_after in w['themes'] else 0, THEME)
    ids = {t['id'] for t in TEES}; rest = [i for i in w['items'] if i['id'] not in ids]
    order = {th: n for n, th in enumerate(w['themes'])}
    at = next((n for n, i in enumerate(rest) if order.get(i['theme'], 99) > order[THEME]), len(rest))
    w['items'] = rest[:at] + [entry(t) for t in TEES] + rest[at:]
    path.write_text(json.dumps(w, indent=1, ensure_ascii=False) + '\n')

async def previews():
    sys.path.insert(0, str(HERE.parent)); import wardrobe as W
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await br.new_page(viewport={'width': 1300, 'height': 900})
        await pg.goto(W.URL); await pg.evaluate('GrugStudio.whenReady')
        await pg.evaluate(f'GrugStudio.set({json.dumps(W.LOOK)})'); await pg.evaluate(W.SETUP)
        for t in TEES:
            d = f"/character/wardrobe/{t['id']}/"
            pv = await pg.evaluate('([s, p]) => __previews(s, p)', [d + 'shirt.webp', d + 'pants.webp'])
            W.save_preview(W.b64img(pv['top']), WD / t['id'] / 'top.webp'); print(t['id'], 'preview', flush=True)
        await br.close()

def main():
    for t in TEES:
        d = WD / t['id']; d.mkdir(parents=True, exist_ok=True)
        roblox(t).save(d / 'shirt.webp', 'WEBP', lossless=True, method=6)
        basics().save(d / 'pants.webp', 'WEBP', lossless=True, method=6)
        for res in (64, 128): minecraft(t, res).save(MC / f"{t['id']}-{res}.png", optimize=True)
        print(t['id'])
    catalog(WD / 'wardrobe.json'); catalog(MC / 'outfits.json')
    if '--previews' in sys.argv: asyncio.run(previews())
    print(len(TEES), 'graphic tees')

if __name__ == '__main__':
    main()
