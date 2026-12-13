"""Layout check for the converter: opens it at eight screen sizes (local server on :8765, from the repo root) and reports
anything in the bottom row outside its bar or past the game view, overlapping buttons, and round buttons that aren't round.
  python3 -m http.server 8765 &   then   python3 src/minecraft/tools/layout_check.py [shots]   (shots: saves fit-<width>.png)
"""
import asyncio, sys, json
from playwright.async_api import async_playwright
SIZES=[(1920,1080),(1600,900),(1440,900),(1366,768),(1280,800),(1024,768),(390,844),(844,390)]
JS="""() => { const r = s => { const e = document.querySelector(s); if (!e || !e.offsetParent && getComputedStyle(e).position!=='fixed') return null; const b = e.getBoundingClientRect(); return b.width ? [Math.round(b.left),Math.round(b.top),Math.round(b.right),Math.round(b.bottom)] : null; };
 const o = {}; for (const [k,s] of Object.entries({stage:'.stage',bar:'.bar',bot:'.botbar',lock:'.botbar .lockup',play:'#playGo',save:'#save',resx:'.resx',undo:'.botbar .undo',redo:'#redo',who:'#who',rbx:'#rbx',dc:'#market',logo:'.bar .logo',seg:'#bodySw',ttl:'.bar .ttl'})) o[k]=r(s); return o; }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
        for w,h in SIZES:
            pg = await b.new_page(viewport={'width':w,'height':h}, is_mobile=w<600, has_touch=w<900 and h<900 and w<h or w<600)
            await pg.goto('http://localhost:8765/roblox-to-minecraft/convert/'); await pg.wait_for_timeout(5000)
            o = await pg.evaluate(JS); bad=[]
            st, bot = o['stage'], o['bot']
            for k in ['lock','play','save','resx','undo','redo','who']:
                v=o[k]
                if not v: continue
                if bot and (v[1]<bot[1]-1 or v[3]>bot[3]+1): bad.append(k+' out of bottom bar vert')
                if st and v[2]>st[2]+1: bad.append(k+' past stage right')
            ks=['lock','play','save','resx','undo']
            for i in range(len(ks)):
                for j in range(i+1,len(ks)):
                    a,c=o[ks[i]],o[ks[j]]
                    if a and c and a[0]<c[2] and c[0]<a[2] and a[1]<c[3] and c[1]<a[3]: bad.append(ks[i]+' overlaps '+ks[j])
            for k in ['rbx','dc','logo']:
                v=o[k]
                if v and abs((v[2]-v[0])-(v[3]-v[1]))>1: bad.append(k+' not round %dx%d'%(v[2]-v[0],v[3]-v[1]))
            if o['seg'] and o['ttl'] and o['seg'][0]<o['ttl'][2]: bad.append('seg overlaps title')
            if o['seg'] and o['rbx'] and o['seg'][2]>o['rbx'][0]: bad.append('seg overlaps rbx')
            print(w,h, bad or 'ok')
            if len(sys.argv)>1: await pg.screenshot(path=f'fit-{w}.png')
            await pg.close()
        await b.close()
asyncio.run(main())
