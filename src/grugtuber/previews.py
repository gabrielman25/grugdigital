"""Draw the samples' pictures (grugtuber/samples/<slug>.webp) with GrugTuber's own 3D renderer, on a clear background.

    python3 src/grugtuber/previews.py        (after samples.py and build.py; needs Playwright and Chrome)
    python3 src/grugtuber/previews.py maker- (only the samples whose slug starts with that)

Serves the repo on a local port, opens grugtuber/app.html headless, loads each sample .tuber and renders the whole
character facing three-quarters to the camera, standing in its idle pose."""
import asyncio, base64, http.server, io, json, pathlib, threading
from functools import partial
from PIL import Image
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
APP = ROOT / 'grugtuber'


def serve():
    h = partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    h.log_message = lambda *a: None
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), h)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s


SHOT = """async (file) => {
  const M = window.GrugTuber3D;
  await window.GrugTuberLoad3(await (await fetch(file)).arrayBuffer());
  const T = window.GrugTuberThree, W = 720, H = 900;
  M.r.setSize(W, H, false); M.r.setClearColor(0, 0);
  const cam = new T.PerspectiveCamera(22, W / H, .1, 100);
  M.root.position.set(0, 0, 0); M.root.scale.setScalar(1); M.turn.rotation.set(0, -.45, 0);
  M.mixer.update(.4);
  const box = new T.Box3(); M.hit.forEach(o => box.expandByObject(o));
  const c = box.getCenter(new T.Vector3()), size = box.getSize(new T.Vector3());
  const d = (size.y * 1.12 / 2) / Math.tan(T.MathUtils.degToRad(11));
  cam.position.set(c.x, c.y + size.y * .04, c.z + d); cam.lookAt(c.x, c.y, c.z);
  M.r.render(M.scene, cam);
  return M.r.domElement.toDataURL('image/png');
}"""


async def main():
    srv = serve(); port = srv.server_address[1]
    import sys
    only = sys.argv[1] if len(sys.argv) > 1 else ''
    rows = [r for r in json.loads((APP / 'samples.json').read_text()) if r['slug'].startswith(only)]
    async with async_playwright() as p:
        b = await p.chromium.launch(channel='chrome', args=['--enable-unsafe-swiftshader', '--use-angle=swiftshader'])
        pg = await (await b.new_context(viewport={'width': 900, 'height': 900})).new_page()
        await pg.goto(f'http://127.0.0.1:{port}/grugtuber/app.html')
        await pg.wait_for_function('typeof window.GrugTuberLoad3 === "function"')
        for r in rows:
            url = await pg.evaluate(SHOT, f'/grugtuber/{r["file"]}')
            im = Image.open(io.BytesIO(base64.b64decode(url.split(',')[1]))).convert('RGBA')
            im = im.crop(im.getbbox()); im.thumbnail((360, 360))
            im.save(APP / r['preview'], 'WEBP', quality=90); print('wrote', r['preview'], im.size)
        await b.close()
    srv.shutdown()


if __name__ == '__main__':
    asyncio.run(main())
