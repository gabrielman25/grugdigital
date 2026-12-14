import asyncio, base64, sys, json
from playwright.async_api import async_playwright
jobs=json.load(open(sys.argv[1])); outdir=sys.argv[2]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    pg=await b.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.goto('http://127.0.0.1:8765/src/skins/render.html'); await pg.wait_for_timeout(500); await pg.evaluate('()=>{window.CAMY=3;window.LOOKY=0;}')
    for j in jobs:
      d=await pg.evaluate('([u,s,p,t])=>renderSkin(u,s,p,t)',[j['url'],j['slim'],j['pose'],j['turn']])
      open(f"{outdir}/{j['out']}.png",'wb').write(base64.b64decode(d.split(',',1)[1]))
    print('errors',errs); await b.close()
asyncio.run(main())
