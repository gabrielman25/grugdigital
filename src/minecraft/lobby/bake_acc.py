"""Bake the Character Studio's Clothing tab pieces for the Roblox to Minecraft lobby (December 2026, the owner's call).

The lobby (roblox-to-minecraft/convert/play/) draws with its own WebGL, not the studio's, so it can't run the
accessory engines (character/acc/) itself. This opens the real Character Studio (served locally), wears each piece
there, and saves the piece exactly as the studio fitted it: its mesh and its picture.

  python3 -m http.server 8765        # from the repo root
  python3 src/minecraft/lobby/bake_acc.py

writes roblox-to-minecraft/convert/play/acc/: index.json and, per piece, <id>.bin (its mesh, per body for body pieces)
and one picture, <kind>-<n>.webp, shared by every body (the engines paint a piece the same whatever it sits on). Should a
body's picture ever come out different, it is kept as <id>.webp and its index entry names it ("tex"); the lobby reads that.
- Head pieces (glasses, earrings, headphones) are fitted to the bald blocky head (headSize 1), in the studio's units
  about the head; the lobby puts them on its blocky head and on the Kenney bodies' blocky head.
- Body pieces (necklaces, bags, swords) are fitted once per body: the blocky torso, and each Kenney body at its default
  shape (in that body's bind pose; the lobby moves them with the chest joint).
.bin: uint32 verts, uint32 tris, float32 lo[3], hi[3]; then per vertex uint16 x3 (position, over lo..hi), int8 x4
(normal, pad), uint16 x2 (uv); then uint16 x3 per triangle.
"""
import asyncio, base64, json, os, sys
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
OUT = os.path.join(ROOT, 'roblox-to-minecraft', 'convert', 'play', 'acc')
URL = os.environ.get('GRUG_URL', 'http://localhost:8765')
HOW_MANY = {'eyewear': 15, 'earrings': 10, 'sound': 10, 'necklaces': 10, 'purses': 8, 'back': 8}
HEAD = ['eyewear', 'earrings', 'sound']
BODY = ['necklaces', 'purses', 'back']
KENNEY = ['feminine', 'large', 'medium', 'small']

GRAB = r"""async ([kind, n]) => {
  await GrugStudio.accessories.wear(kind, n); await GrugAcc.ready();
  const it = GrugAcc.built()[kind], w = GrugAcc.worn()[kind]; if (!it) return null;
  const nv = it.p.length / 3, nt = it.i.length / 3; if (nv > 65535) return { skip: 'too many corners' };
  // the studio's own nudge for a kind (a sword is drawn at 78%): applied about the piece's middle, as fitM does
  const s = kind === 'back' ? 0.78 : 1, c = it.c, P = new Float32Array(it.p.length);
  for (let i = 0; i < it.p.length; i += 3) for (let k = 0; k < 3; k++) P[i + k] = c[k] + (it.p[i + k] - c[k]) * s;
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i < P.length; i += 3) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], P[i + k]); hi[k] = Math.max(hi[k], P[i + k]); }
  const buf = new ArrayBuffer(8 + 24 + nv * 14 + nt * 6 + 2), dv = new DataView(buf); let o = 0;
  dv.setUint32(o, nv, true); o += 4; dv.setUint32(o, nt, true); o += 4;
  for (const v of [...lo, ...hi]) { dv.setFloat32(o, v, true); o += 4; }
  for (let i = 0; i < nv; i++) {
    for (let k = 0; k < 3; k++) { const r = hi[k] - lo[k] || 1; dv.setUint16(o, Math.round((P[i * 3 + k] - lo[k]) / r * 65535), true); o += 2; }
    const nx = it.n[i * 3], ny = it.n[i * 3 + 1], nz = it.n[i * 3 + 2], l = Math.hypot(nx, ny, nz) || 1;
    for (const v of [nx / l, ny / l, nz / l, 0]) { dv.setInt8(o, Math.round(v * 127)); o += 1; }
    for (let k = 0; k < 2; k++) { dv.setUint16(o, Math.round(Math.min(1, Math.max(0, it.t[i * 2 + k])) * 65535), true); o += 2; }
  }
  for (let i = 0; i < it.i.length; i++) { dv.setUint16(o, it.i[i], true); o += 2; }
  const b = new Uint8Array(buf, 0, o); let bin = ''; for (let i = 0; i < b.length; i += 8192) bin += String.fromCharCode.apply(null, b.subarray(i, i + 8192));
  const src = it.canvas, side = Math.min(512, src.width), cv = document.createElement('canvas'); cv.width = cv.height = side;
  const x = cv.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, side, side);
  // the tile's picture: the piece alone, lit like the studio's own tiles (its thumb())
  let thumb = null;
  if (window.THREE) { try {
    const R = window.__thumbR || (window.__thumbR = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })); R.setSize(160, 160, false); R.setClearColor(0, 0);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(it.n), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(it.t.map((v, i) => i % 2 ? 1 - v : v)), 2)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(it.i), 1));
    const tx = new THREE.CanvasTexture(src); tx.flipY = true;
    const mat = new THREE.MeshLambertMaterial({ map: tx, side: THREE.DoubleSide, alphaTest: (it.mask || it.blend) ? 0.4 : 0 }), m = new THREE.Mesh(g, mat), sc = new THREE.Scene(); sc.add(m);
    sc.add(new THREE.AmbientLight(0xffffff, 2.1)); const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(-.4, .8, 1); sc.add(sun);
    const box = new THREE.Box3().setFromObject(m), cc = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3());
    const yaw = kind === 'back' ? Math.PI - .5 : kind === 'earrings' ? -1.1 : kind === 'sound' ? -.7 : -.45, dir = new THREE.Vector3(Math.sin(-yaw), .22, Math.cos(yaw)).normalize();
    const r = Math.max(sz.x, sz.y, sz.z) * .62 || 1, cam = new THREE.OrthographicCamera(-r, r, r, -r, .01, r * 20); cam.position.copy(cc).addScaledVector(dir, r * 8); cam.lookAt(cc);
    R.render(sc, cam); thumb = R.domElement.toDataURL('image/webp', 0.9); g.dispose(); mat.dispose(); tx.dispose();
  } catch (e) { thumb = null; } }
  return { thumb, bin: btoa(bin), tex: cv.toDataURL('image/webp', 0.9), name: w.name, frame: it.frame, mask: !!(it.mask || it.blend), nv, nt,
           lo: lo.map(v => +v.toFixed(4)), hi: hi.map(v => +v.toFixed(4)) };
}"""

async def main():
    os.makedirs(OUT, exist_ok=True)
    index = []
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'])
        async def page(make):
            pg = await b.new_page(viewport={'width': 1000, 'height': 700})
            pg.on('pageerror', lambda e: print('page error', e))
            await pg.goto(URL + '/character/' + ('?make=kenney' if make == 'kenney' else ''))
            await pg.wait_for_function('window.GrugStudio && GrugStudio.accessories && window.GrugAcc', timeout=120000)
            await pg.evaluate("GrugStudio.set({ hair: 'None', headSize: 1, head: 'Classic', accessories: {} })")
            return pg
        def save(rec, kind, n, body):
            pid = f'{kind}-{n}' + (f'-{body}' if body else '')
            open(os.path.join(OUT, pid + '.bin'), 'wb').write(base64.b64decode(rec['bin']))
            pic, tex = os.path.join(OUT, f'{kind}-{n}.webp'), base64.b64decode(rec['tex'].split(',', 1)[1])
            own = None
            if body in (None, 'blocky'): open(pic, 'wb').write(tex)   # the picture every body shares
            elif open(pic, 'rb').read() != tex: own = pid; open(os.path.join(OUT, pid + '.webp'), 'wb').write(tex)
            if rec.get('thumb') and body in (None, 'blocky'): open(os.path.join(OUT, f'{kind}-{n}-t.webp'), 'wb').write(base64.b64decode(rec['thumb'].split(',', 1)[1]))
            index.append({'id': pid, 'kind': kind, 'n': n, 'name': rec['name'], 'frame': rec['frame'], 'body': body or ('head' if kind in HEAD else 'blocky'),
                          'mask': rec['mask'], 'verts': rec['nv'], 'tris': rec['nt']} | ({'tex': own} if own else {}))
            print(pid, rec['name'], rec['nv'], rec['nt'], flush=True)
        pg = await page('avatar')
        for kind in HEAD + BODY:
            for n in range(HOW_MANY[kind]):
                rec = await pg.evaluate(GRAB, [kind, n])
                if rec and 'bin' in rec: save(rec, kind, n, None if kind in HEAD else 'blocky')
            await pg.evaluate(f"GrugStudio.accessories.remove('{kind}')")
        await pg.close()
        pg = await page('kenney')
        for body in KENNEY:
            await pg.evaluate("b => GrugMerge.setKenney({ body: b })", body)
            await pg.wait_for_function("b => GrugMerge.kenney().ready && GrugMerge.kenney().body === b", arg=body, timeout=60000)
            for kind in BODY:
                for n in range(HOW_MANY[kind]):
                    rec = await pg.evaluate(GRAB, [kind, n])
                    if rec and 'bin' in rec: save(rec, kind, n, body)
                await pg.evaluate(f"GrugStudio.accessories.remove('{kind}')")
        await b.close()
    json.dump(index, open(os.path.join(OUT, 'index.json'), 'w'), indent=0)
    print(len(index), 'pieces')

asyncio.run(main())
