"""The Character Studio's own tile pictures for the converter's Head, Hair and Face tabs (Blocky and Kenney).

Opens the real studio (served locally), and photographs each tile of its Head, Hair, Eyes, Brows and Mouth pages, in
their order, into roblox-to-minecraft/convert/play/studio/<cat>-<k>.webp (cat: head, hair, eye, brow, mouth). The k-th
picture is the studio's k-th choice (GrugStudio.options(): heads, hair, eyes, brows, mouths). Re-run when the studio's
choices or its look change.

  python3 -m http.server 8765        # from the repo root
  python3 src/minecraft/lobby/studio_tiles.py
"""
import asyncio, os
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
OUT = os.path.join(ROOT, 'roblox-to-minecraft', 'convert', 'play', 'studio')
URL = os.environ.get('GRUG_URL', 'http://localhost:8765')
CATS = [('head', 'head'), ('hair', 'hair'), ('eye', 'eye'), ('brow', 'brow'), ('mouth', 'mouth')]

async def main():
    os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 1300, 'height': 1000}, device_scale_factor=1)
        await pg.goto(URL + '/character/')
        await pg.wait_for_function('window.GrugStudio', timeout=120000)
        await pg.evaluate("GrugStudio.set({ hair: 'None', head: 'Classic', skin: '#eab892' })")
        await pg.wait_for_timeout(2500)
        for c, name in CATS:
            await pg.evaluate(f"document.querySelector('#cats .cat[data-c={c}]').click()")
            await pg.wait_for_timeout(4000)   # the tiles draw their pictures
            n = await pg.evaluate("document.querySelectorAll('#crTiles > *').length")
            for k in range(n):
                el = await pg.query_selector(f'#crTiles > *:nth-child({k + 1})')
                await el.scroll_into_view_if_needed(); await pg.wait_for_timeout(120)
                png = os.path.join(OUT, f'{name}-{k}.png'); await el.screenshot(path=png)
                from PIL import Image
                im = Image.open(png).convert('RGB'); s = min(im.size); im = im.crop(((im.width - s) // 2, (im.height - s) // 2, (im.width + s) // 2, (im.height + s) // 2)).resize((112, 112), Image.LANCZOS)
                im.save(os.path.join(OUT, f'{name}-{k}.webp'), quality=86); os.remove(png)
            print(name, n, flush=True)
        await b.close()
asyncio.run(main())
