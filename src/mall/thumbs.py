"""Renders the Accessories tab's pictures (mall/acc/thumbs.webp): every piece in mall/acc/index.json on a bare head,
drawn by the page itself (GrugMall.accThumbs), packed 16 to a row in index order (each piece's `cell`).
Serve the repo first (python3 -m http.server 8765), then: python3 src/mall/thumbs.py [base URL]"""
import asyncio, base64, io, math, os, sys
from PIL import Image
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8765'
SIZE, COLS = 96, 16

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'),
                                    args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await (await b.new_context(viewport={'width': 800, 'height': 600})).new_page()
        await pg.route('**/api/roblox**', lambda r: r.fulfill(content_type='application/json', body='{"thumbs":{}}'))
        await pg.goto(BASE + '/mall/')
        await pg.wait_for_function('window.GrugMall', timeout=30000)
        shots = await pg.evaluate(f'GrugMall.accThumbs({SIZE})')
        await b.close()
    rows = math.ceil(len(shots) / COLS)
    atlas = Image.new('RGBA', (COLS * SIZE, rows * SIZE), (0, 0, 0, 0))
    for i, u in enumerate(shots):
        im = Image.open(io.BytesIO(base64.b64decode(u.split(',', 1)[1]))).convert('RGBA')
        atlas.paste(im, ((i % COLS) * SIZE, (i // COLS) * SIZE))
    out = os.path.join(ROOT, 'mall', 'acc', 'thumbs.webp')
    atlas.save(out, 'WEBP', quality=88, method=6)
    print(len(shots), 'pictures ->', out, os.path.getsize(out) // 1024, 'KB')

asyncio.run(main())
