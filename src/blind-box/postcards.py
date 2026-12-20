#!/usr/bin/env python3
"""The towns' pictures for the Towns screen: arcade/blind-box/towns/<id>.webp (640 x 400), each town from the game's camera
pulled back, with no interface. Serve the repo first (python3 -m http.server 8766 from its root), then:
    python3 src/blind-box/postcards.py [town id ...]        (no ids: all ten)
Needs Playwright for Python and Chrome (headless, swiftshader). Retake a town's picture whenever the town changes."""
import asyncio, json, os, re, sys
from playwright.async_api import async_playwright
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(ROOT, 'arcade', 'blind-box', 'towns')
URL = os.environ.get('BB_URL', 'http://localhost:8766/arcade/blind-box/')
ids = sys.argv[1:] or re.findall(r"\{ id: '([a-z]+)', name:", open(os.path.join(HERE, 'data.js')).read())
async def main():
    os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for t in ids:
            pg = await b.new_page(viewport={'width': 1280, 'height': 800})
            await pg.goto(f'{URL}?town={t}')
            await pg.wait_for_function('window.GrugBlindBox && GrugBlindBox.ready()', timeout=120000)
            await pg.evaluate("LOBBY.zoomBy(LOBBY.camTarget(), 2.4); for (const id of ['bb', 'hud', 'joy', 'tJump']) { const e = document.getElementById(id); if (e) e.style.visibility = 'hidden'; }")
            await pg.wait_for_timeout(4000)
            png = f'/tmp/bb-postcard-{t}.png'; await pg.screenshot(path=png)
            Image.open(png).convert('RGB').resize((640, 400), Image.LANCZOS).save(os.path.join(OUT, t + '.webp'), 'WEBP', quality=82)
            print('wrote', t); await pg.close()
        await b.close()
asyncio.run(main())
