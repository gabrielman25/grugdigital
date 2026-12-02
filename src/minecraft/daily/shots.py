"""Daily run, step 4: screenshots of the day's New every day clothes, worn on the players' page (/minecraft/).

Serves the repo locally, opens /minecraft/ in headless Chrome, and wears each of the day's tops with one of the day's
bottoms (in order), then each dress (a bottom with a top half) on its own; front and back of the 3D view for each.

    python3 src/minecraft/daily/shots.py DATE OUT.png

DATE is the "added" date in agents/minecraft/skins/daily.json (YYYY-MM-DD).
"""
import asyncio, json, os, socket, subprocess, sys, tempfile, time
from PIL import Image, ImageDraw, ImageFont

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))

def free_port():
    with socket.socket() as so: so.bind(('127.0.0.1', 0)); return so.getsockname()[1]

async def shoot(pairs, tmp):
    from playwright.async_api import async_playwright
    port = free_port()
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port)], cwd=REPO, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2); shots = []
    try:
        async with async_playwright() as p:
            exe = '/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None
            b = await p.chromium.launch(executable_path=exe, args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
            pg = await b.new_page(viewport={'width': 1280, 'height': 900}, device_scale_factor=2)
            errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto(f'http://127.0.0.1:{port}/minecraft/', wait_until='load'); await pg.evaluate('GrugMinecraft.whenReady')
            for n, (top, bottom, label) in enumerate(pairs):
                await pg.evaluate("([t, b]) => GrugMinecraft.set({ top: t, bottom: b, res: 128 })", [top, bottom])
                for side in ('Front', 'Back'):
                    await pg.get_by_role('button', name=side, exact=True).click(); await pg.wait_for_timeout(900)
                    f = os.path.join(tmp, f'{n}-{side}.png'); await (await pg.query_selector('#view')).screenshot(path=f)
                    shots.append(f)
            await b.close()
            if errs: print('page errors:', errs)
    finally:
        srv.terminate()
    return shots

def main():
    date, out = sys.argv[1], sys.argv[2]
    items = [i for i in json.load(open(os.path.join(REPO, 'agents', 'minecraft', 'skins', 'daily.json')))['items'] if i.get('added') == date]
    tops = [i for i in items if i['part'] == 'top']; bottoms = [i for i in items if i['part'] == 'bottom']
    pairs = []
    for j in range(max(len(tops), len(bottoms))):
        t = tops[j] if j < len(tops) else None; bt = bottoms[j] if j < len(bottoms) else None
        pairs.append((t['id'] if t else 'none', bt['id'] if bt else 'none', ' + '.join(x['name'] for x in (t, bt) if x)))
    pairs += [('none', i['id'], i['name']) for i in bottoms if i.get('under')]
    if not pairs: raise SystemExit(f'nothing added on {date}')
    with tempfile.TemporaryDirectory() as tmp:
        shots = asyncio.run(shoot(pairs, tmp))
        ims = [Image.open(f).convert('RGB') for f in shots]
        w, h = ims[0].size; box = (int(w * 0.33), int(h * 0.12), int(w * 0.67), int(h * 0.92))
        ims = [im.crop(box) for im in ims]; cw, ch = ims[0].size
        cols = min(4, len(pairs)); rows = (len(pairs) + cols - 1) // cols; pad = 24
        sheet = Image.new('RGB', (cols * (2 * cw + pad) + pad, rows * (ch + 70) + pad), (245, 245, 245)); d = ImageDraw.Draw(sheet)
        try: font = ImageFont.truetype(os.path.join(REPO, 'static', 'fonts', 'allo-latin.woff2'), 30)
        except Exception: font = ImageFont.load_default()
        for n, (_, _, label) in enumerate(pairs):
            x, y = pad + (n % cols) * (2 * cw + pad), pad + (n // cols) * (ch + 70)
            sheet.paste(ims[2 * n], (x, y)); sheet.paste(ims[2 * n + 1], (x + cw, y)); d.text((x, y + ch + 14), label, fill=(30, 30, 30), font=font)
        sheet.save(out)
    print(json.dumps({'outfits': len(pairs), 'sheet': out}))

if __name__ == '__main__':
    main()
