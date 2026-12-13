"""The Character Studio's own tile pictures for the converter's Head, Hair and Face tabs (Blocky and Kenney).

Opens the real studio (served locally; the browser gets a copy whose drawing code is patched to draw bigger and to hand
its two thumbnail functions out, the site's file is untouched) and has it make each choice's picture, bigger than the studio
shows them (its 3D thumbnails at 384 px; the face parts at 3x with their outlines smoothed), in their order, into
roblox-to-minecraft/convert/play/studio/<cat>-<k>.webp (cat: head, hair, eye, brow, mouth), 384 x 384 on the tiles'
light grey. The k-th picture is the studio's k-th choice (GrugStudio.options(): heads, hair, eyes, brows, mouths).
Re-run when the studio's choices or its look change.

  python3 -m http.server 8765        # from the repo root
  python3 src/minecraft/lobby/studio_tiles.py
"""
import asyncio, os, base64, io
from PIL import Image
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
OUT = os.path.join(ROOT, 'roblox-to-minecraft', 'convert', 'play', 'studio')
URL = os.environ.get('GRUG_URL', 'http://localhost:8765')
SIZE, BG = 384, (246, 244, 242)

DRAW = """([cat]) => {
  const T = window.__T, n = T.n()[cat];
  const cs = cat === 'head' || cat === 'hair' ? T.gt(cat, n) : Array.from({ length: n }, (_, i) => T.pt(cat, i));
  return cs.map(c => c.toDataURL('image/png'));
}"""

def patch(html):
    a = html.replace('S = 168, out = []', 'S = %d, out = []' % SIZE)
    hook = (
      # the face parts: the studio's partThumb drawn 3x, each part's 160 px picture enlarged with its outline smoothed
      # (the edge blurred, then made crisp again), so curves come out clean instead of stair-stepped
      "window.__T = { gt: glThumbs, n: () => ({ head: HEADS.length, hair: HAIR.length, eye: PT.eye.length, brow: PT.brow.length, mouth: PT.mouth.length }),"
      " pt: (part, i) => { const T = PT[part][i], c = cnv(504, 504), x = c.getContext('2d'); x.scale(3, 3);"
      "  x.fillStyle = $('#skin').value; x.beginPath(); x.arc(84, 86, 62, 0, 7); x.fill(); x.lineWidth = 3; x.strokeStyle = 'rgba(0,0,0,.08)'; x.stroke();"
      "  const up = blur => { const k = cnv(480, 480), kx = k.getContext('2d'); kx.imageSmoothingQuality = 'high'; if (blur) kx.filter = 'blur(' + blur + 'px)'; kx.drawImage(T.c, T.sx, T.sy, 160, 160, 0, 0, 480, 480); return kx.getImageData(0, 0, 480, 480); };"
      "  const a = up(0), b = up(3.2), o = new ImageData(480, 480);"
      "  for (let j = 0; j < o.data.length; j += 4) { const v = b.data[j + 3] / 255, t = Math.min(1, Math.max(0, (v - .32) / .36)), s = a.data[j + 3] > 200 ? a : b;"
      "   o.data[j] = s.data[j]; o.data[j + 1] = s.data[j + 1]; o.data[j + 2] = s.data[j + 2]; o.data[j + 3] = 255 * t * t * (3 - 2 * t); }"
      "  const k = cnv(480, 480), kx = k.getContext('2d'); kx.putImageData(o, 0, 0);"
      "  if (part === 'brow') { kx.globalCompositeOperation = 'source-in'; kx.fillStyle = FACE.brow.color; kx.fillRect(0, 0, 480, 480); }"
      "  const d = 160 * 1.08; x.drawImage(k, 0, 0, 480, 480, 84 - d / 2, 86 - d / 2, d, d); return c; } };\n")
    a = a.replace('function swatchRow(', hook + 'function swatchRow(', 1)
    assert a.count('window.__T') == 1 and ('S = %d' % SIZE) in a and 'function partThumb(part, i){' in a, 'the studio changed: update patch()'
    return a


async def main():
    os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 1300, 'height': 1000})
        async def route(r):
            resp = await r.fetch(); await r.fulfill(response=resp, body=patch(await resp.text()))
        await pg.route(lambda u: u.rstrip('/').endswith('/character') or u.endswith('/character/index.html'), route)
        await pg.goto(URL + '/character/')
        await pg.wait_for_function('window.GrugStudio', timeout=120000)
        await pg.evaluate("GrugStudio.set({ hair: 'None', head: 'Classic', skin: '#eab892' })")
        await pg.wait_for_timeout(2500)
        await pg.evaluate("document.querySelector('#cats .cat[data-c=head]').click()")
        await pg.wait_for_timeout(4000)
        await pg.wait_for_function('window.__T', timeout=10000)
        for cat in ['head', 'hair', 'eye', 'brow', 'mouth']:
            urls = await pg.evaluate(DRAW, [cat])
            for k, u in enumerate(urls):
                im = Image.open(io.BytesIO(base64.b64decode(u.split(',', 1)[1]))).convert('RGBA').resize((SIZE, SIZE), Image.LANCZOS)
                bg = Image.new('RGBA', im.size, BG + (255,)); bg.alpha_composite(im)
                bg.convert('RGB').save(os.path.join(OUT, f'{cat}-{k}.webp'), quality=90, method=6)
            print(cat, len(urls), flush=True)
        await b.close()
asyncio.run(main())
