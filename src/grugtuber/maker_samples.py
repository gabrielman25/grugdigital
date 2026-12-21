"""GrugTuber's samples from the VTuber & 3D Character Maker (/character/vtuber/): one character per style, made in the
maker itself and saved with its own .tuber writer (kind "rig"), so they are exactly what a visitor's Go live makes.

    python3 src/grugtuber/maker_samples.py      → grugtuber/samples/maker-<slug>.tuber, rows in samples.json
    python3 src/grugtuber/previews.py maker-    → their pictures

Serves the repo on a local port, opens the maker headless (Chrome, through the proxy for three.js on the CDN), and for
each character below sets her skin, head, hair and face, puts on the style's look, waits for the head and the pieces to
settle, and makes the .tuber. The rows go after samples.py's (a sample's place in the list is how GrugTuber remembers
the one in use, so the old ones keep theirs); samples.py keeps these when it runs. Change the characters here."""
import asyncio, base64, http.server, json, os, pathlib, threading
from functools import partial
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
APP = ROOT / 'grugtuber'

# slug, name, style, look, skin, studio head settings (studio option names; eyes / brows / mouth are part numbers)
CHARACTERS = [
    ('maker-catgirl-mochi', 'Mochi the Catgirl', 'catgirl', 'Paw dress', '#ffd9c0',
     {'head': 'Round', 'hair': 'Twin tails', 'hairColor': '#f2a7c4', 'eyes': 1, 'brows': 0, 'mouth': 7, 'browColor': '#5a3a3a'}),
    ('maker-demon-vexa', 'Vexa the Demon', 'demon', 'Little devil', '#c98a6b',
     {'head': 'Heart', 'hair': 'Wavy & long', 'hairColor': '#3a1424', 'eyes': 17, 'brows': 11, 'mouth': 3, 'browColor': '#1b1b1f'}),
    ('maker-goth-raven', 'Raven the Goth', 'goth', 'Lace dress', '#f3e2da',
     {'head': 'Egg', 'hair': 'Bob & fringe', 'hairColor': '#16161a', 'eyes': 11, 'brows': 1, 'mouth': 6, 'browColor': '#16161a'}),
    ('maker-maid-clover', 'Clover the Maid', 'maid', 'Classic maid', '#ffcfa8',
     {'head': 'Classic', 'hair': 'Twin buns', 'hairColor': '#c98a4b', 'eyes': 15, 'brows': 4, 'mouth': 1, 'browColor': '#6b4428'}),
]

MAKE = """async ([name, style, look, skin, studio]) => {
  const sleep = ms => new Promise(r => setTimeout(r, ms)), head = () => (__wip.headAnchor().children.find(o => o.name === 'Head') || {}).uuid;
  await __wip.importLook({ skin, studio }, true);
  const st = __oc.STYLES.find(s => s.id === style), L = st.looks.find(l => l.name === look);
  const h0 = head(); await __oc.wearLook(L, st, true);
  for (let i = 0; i < 100 && head() === h0; i++) await sleep(100);   // the head built again without the studio's glasses
  await sleep(2500);                                                 // the pieces refit to it
  const b = await GrugVTuber.make(name), u8 = new Uint8Array(await b.arrayBuffer());
  let s = ''; for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode.apply(null, u8.subarray(i, i + 32768));
  return btoa(s);
}"""


def serve():
    h = partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    h.log_message = lambda *a: None
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), h)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s


async def main():
    srv = serve(); port = srv.server_address[1]
    proxy = os.environ.get('HTTPS_PROXY', '')
    args = ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] + ([f'--proxy-server={proxy}', '--proxy-bypass-list=127.0.0.1;localhost'] if proxy else [])
    rows = []
    async with async_playwright() as p:
        b = await p.chromium.launch(channel='chrome', args=args)
        pg = await (await b.new_context(viewport={'width': 1280, 'height': 800})).new_page()
        await pg.goto(f'http://127.0.0.1:{port}/character/vtuber/?keep', timeout=180000)
        await pg.wait_for_function("window.GrugVTuber && window.__oc && window.__oc.wearLook && document.body.classList.contains('wb-ready')", timeout=300000)
        await pg.wait_for_timeout(5000)
        for slug, name, style, look, skin, studio in CHARACTERS:
            data = base64.b64decode(await pg.evaluate(MAKE, [name, style, look, skin, studio]))
            out = APP / 'samples' / (slug + '.tuber'); out.write_bytes(data)
            rows.append({'slug': slug, 'name': name, 'file': 'samples/' + out.name, 'preview': 'samples/' + slug + '.webp', 'bytes': len(data)})
            print('wrote', out.relative_to(ROOT), len(data))
        await b.close()
    srv.shutdown()
    old = json.loads((APP / 'samples.json').read_text())
    keep = [r for r in old if not r['slug'].startswith('maker-')]
    (APP / 'samples.json').write_text(json.dumps(keep + rows, indent=1) + '\n')


if __name__ == '__main__':
    asyncio.run(main())
