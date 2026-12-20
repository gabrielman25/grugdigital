# Rolls the pools of pieces the series were picked from, with the Accessory Generator (/agents/accessories/) in headless Chrome,
# the repo served on localhost:8766. Saves every piece's .glb and a picture; pick.json then says which ones each series uses.
import asyncio, json, base64
from playwright.async_api import async_playwright
import os, sys
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pool'); os.makedirs(OUT, exist_ok=True)
GOLD = {"label":"Gold","cols":["#d4af37","#fff1a8","#8a6a12","#ffffff"],"metal":["#d4af37"],"charm":None}
JOBS = [
 ('ocean', {"name":"Grug Blind Box Deep Sea","theme":"ocean","count":20,"seed":"gbb-ocean-v2","kinds":["eyewear","sound","purses","necklaces","back"]}),
 ('sweet', {"name":"Grug Blind Box Sweet Shop","theme":"sweet","count":20,"seed":"gbb-sweet-v2","kinds":["eyewear","sound","purses","necklaces","back"]}),
 ('night', {"name":"Grug Blind Box Night Owl","theme":"night","count":20,"seed":"gbb-night-v2","kinds":["eyewear","sound","purses","necklaces","back"]}),
 ('snow',  {"name":"Grug Blind Box Snow Day","theme":"christmas","count":20,"seed":"gbb-snow-v2","kinds":["eyewear","sound","purses","necklaces","back"]}),
 ('gold',  {"name":"Golden Secrets","theme":GOLD,"count":12,"seed":"gbb-gold-v2","kinds":["eyewear","sound","purses","back"]}),
]
JS = '''async (o) => { await GrugAccessories.makeSet(o);
  const L0 = GrugAccessories.list();
  for (const it of L0) if (it.kind === 'sound') { const d = GrugAccessories.design(it.i); if (d.kind !== 'over') await GrugAccessories.update(it.i, { kind: 'over' }); }
  const f = await GrugAccessories.files(); const L = GrugAccessories.list();
  const toB64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  const glbs = f.filter(x => x.name.endsWith('.glb')).map(x => toB64(x.data instanceof Uint8Array ? x.data : new Uint8Array(x.data)));
  return { list: L, glbs, shots: L.map(it => GrugAccessories.shot(it.i, 2)), designs: L.map(it => GrugAccessories.design(it.i)) }; }'''
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 1000, 'height': 800})
        pg.on('pageerror', lambda e: print('PAGEERROR', e))
        await pg.goto('http://localhost:8766/agents/accessories/')
        await pg.evaluate('GrugAccessories.whenReady'); await pg.evaluate('GrugAccessories.mannequin(false)')
        meta = {}
        for key, o in JOBS:
            r = await pg.evaluate(JS, o)
            meta[key] = [dict(x, design=r['designs'][i]) for i, x in enumerate(r['list'])]
            for i in range(len(r['list'])):
                open(f"{OUT}/{key}-{i:02d}.glb", 'wb').write(base64.b64decode(r['glbs'][i]))
                open(f"{OUT}/{key}-{i:02d}.png", 'wb').write(base64.b64decode(r['shots'][i].split(',')[1]))
            print(key, [(i, x['kind'], x['name'], x['triangles']) for i, x in enumerate(r['list'])], flush=True)
        json.dump(meta, open(f'{OUT}/meta.json', 'w'), indent=1)
        await b.close()
asyncio.run(main())
