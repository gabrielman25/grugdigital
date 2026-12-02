"""Daily Roblox → Minecraft run, step 2: convert the picked items into Minecraft skins.

Serves the repo locally, opens the agents' Minecraft Skin Studio (/agents/minecraft/) in headless Chrome, and runs each
picked catalog picture through GrugMinecraft.importRoblox. For every item it writes:
  <name>-<id>-hd.png / -standard.png   a whole skin to try on (a shirt with bare legs, pants with no top)
  <name>-<id>-layer-hd.png / -standard.png   just the clothes, transparent everywhere else (for the Wardrobe)
and one preview sheet (the catalog picture next to the skin's front and back), then zips the lot.

    python3 src/minecraft/daily/make.py CAND_DIR OUT_DIR shirts:ID,ID,... pants:ID,ID,...

CAND_DIR is find.py's output (the pictures and candidates.json). Needs Chrome (/usr/bin/google-chrome or Playwright's).
"""
import asyncio, base64, io, json, os, re, socket, subprocess, sys, time, zipfile
from PIL import Image, ImageDraw

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
sys.path.insert(0, os.path.join(REPO, 'src', 'minecraft')); from convert import MC   # the skin's UV boxes (64 x 64 units)
TONE_A, TONE_B = '#eab892', '#123456'   # two skin tones: the layer is what doesn't change between them

def img(d): return Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA')
def durl(p): return 'data:image/png;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
def slug(s): return (re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')[:40] or 'item')

def view(sk, face, s):
    """The skin's front or back, 16 x 32 units, as the character stands."""
    k = sk.size[0] // 64; im = Image.new('RGBA', (16 * k, 32 * k))
    pos = {'head': (4, 0), 'body': (4, 8), 'rarm': (0, 8), 'larm': (12, 8), 'rleg': (4, 20), 'lleg': (8, 20)}
    for part, (x, y) in pos.items():
        if face == 'B': x = 12 - x if part not in ('head', 'body') else x
        u, v, w, h = MC[part][face]
        im.paste(sk.crop((u * k, v * k, (u + w) * k, (v + h) * k)), (x * k, y * k))
    return im.resize((16 * s, 32 * s), Image.NEAREST)

def free_port():
    with socket.socket() as so: so.bind(('127.0.0.1', 0)); return so.getsockname()[1]

async def run(jobs, out):
    from playwright.async_api import async_playwright
    port = free_port()
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port)], cwd=REPO, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.5)
    done = []
    try:
        async with async_playwright() as p:
            exe = '/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None
            b = await p.chromium.launch(executable_path=exe, args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
            pg = await b.new_page(viewport={'width': 1200, 'height': 800})
            await pg.goto(f'http://127.0.0.1:{port}/agents/minecraft/', wait_until='load'); await pg.evaluate('GrugMinecraft.whenReady')
            for kind, it, path in jobs:
                as_ = 'shirt' if kind == 'shirts' else 'pants'
                await pg.evaluate("GrugMinecraft.set({look:'none'})")
                try:
                    r = await pg.evaluate("([s, o]) => GrugMinecraft.importRoblox(s, o)", [durl(path), {'as': as_, 'name': it['name'][:24]}])
                except Exception as e:
                    print('skip', it['id'], e); continue
                if as_ == 'shirt': await pg.evaluate("GrugMinecraft.set({bottom:'none'})")
                else: await pg.evaluate("GrugMinecraft.set({top:'none'})")
                skins = {}
                for res in (128, 64):
                    for tone in (TONE_A, TONE_B):
                        await pg.evaluate(f"GrugMinecraft.set({{res:{res}, skin:'{tone}'}})")
                        skins[(res, tone)] = img(await pg.evaluate('GrugMinecraft.skinDataURL()'))
                base = f"{slug(it['name'])}-{it['id']}"
                files = []
                for res, tag in ((128, 'hd'), (64, 'standard')):
                    a, bb = skins[(res, TONE_A)], skins[(res, TONE_B)]
                    a.save(os.path.join(out, f'{base}-{tag}.png')); files.append(f'{base}-{tag}.png')
                    A, B = a.load(), bb.load(); lay = a.copy(); L = lay.load()
                    for y in range(res):
                        for x in range(res):
                            if A[x, y][:3] != B[x, y][:3]: L[x, y] = (0, 0, 0, 0)
                    lay.save(os.path.join(out, f'{base}-layer-{tag}.png')); files.append(f'{base}-layer-{tag}.png')
                done.append({**it, 'kind': as_, 'files': files, 'match': r.get('match'), 'skin': skins[(128, TONE_A)], 'pic': path})
                print('made', as_, it['id'], it['name'])
            await b.close()
    finally:
        srv.terminate()
    return done

def main():
    cand, out = sys.argv[1], sys.argv[2]
    picks = {}
    for a in sys.argv[3:]:
        k, ids = a.split(':', 1); picks[k] = [i for i in ids.split(',') if i]
    C = json.load(open(os.path.join(cand, 'candidates.json')))
    os.makedirs(out, exist_ok=True)
    jobs = []
    for kind, ids in picks.items():
        by = {str(i['id']): i for i in C[kind]}
        for i in ids:
            if i in by: jobs.append((kind, by[i], os.path.join(cand, kind, f'{i}.png')))
            else: print('not a candidate:', kind, i)
    done = asyncio.run(run(jobs, out))
    # the preview sheet: picture | front | back, two items a row
    S = 3; W = 200 + 2 * 16 * 4 * S // 2 + 60
    rows = (len(done) + 1) // 2
    sh = Image.new('RGB', (2 * W, rows * 230 + 10), (36, 38, 42)); d = ImageDraw.Draw(sh)
    for j, it in enumerate(done):
        x, y = (j % 2) * W + 10, (j // 2) * 230 + 10
        pic = Image.open(it['pic']).convert('RGBA'); bg = Image.new('RGBA', pic.size, (235, 235, 235, 255)); bg.alpha_composite(pic)
        sh.paste(bg.convert('RGB').resize((190, 190)), (x, y + 24))
        f, bk = view(it['skin'], 'F', 6), view(it['skin'], 'B', 6)
        sh.paste(f, (x + 200, y + 18), f); sh.paste(bk, (x + 200 + 96 + 10, y + 18), bk)
        d.text((x, y + 4), f"{it['kind']}: {it['name'][:40]}", fill=(255, 255, 255))
    sh.save(os.path.join(out, 'preview.png'))
    meta = [{k: it[k] for k in ('id', 'name', 'creatorName', 'price', 'kind', 'files', 'match')} | {'url': f"https://www.roblox.com/catalog/{it['id']}"} for it in done]
    json.dump(meta, open(os.path.join(out, 'items.json'), 'w'), indent=1)
    zp = os.path.join(out, 'minecraft-skins.zip')
    with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
        for it in meta:
            for f in it['files']: z.write(os.path.join(out, f), f)
        z.write(os.path.join(out, 'items.json'), 'items.json'); z.write(os.path.join(out, 'preview.png'), 'preview.png')
    print(json.dumps({'made': len(done), 'zip': zp, 'preview': os.path.join(out, 'preview.png'), 'ids': [m['id'] for m in meta]}))

if __name__ == '__main__':
    main()
