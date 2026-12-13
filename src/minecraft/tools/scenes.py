"""Films the itch.io scenes from the live converter: python3 src/minecraft/tools/scenes.py dress heads play pets phone
(each scene into FILM_DIR/<scene>/0000.jpg..., stills as FILM_DIR/still-*.png). Encode with ffmpeg, e.g.
  ffmpeg -framerate 12 -i film/dress/%04d.jpg -vf "scale=800:450:flags=lanczos,split[a][b];[a]palettegen=max_colors=200:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle" dress.gif
The cover: crop=890:706:95:150,scale=630:500. Keep each file under about 3.8 MB.
"""
import asyncio, os, sys, time, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from film import setup, frames
from playwright.async_api import async_playwright
F = os.environ.get('FILM_DIR', 'film')   # frames and stills go here
FULL = {'x':0,'y':0,'width':1920,'height':1080}
async def freeze(ctx):
    pg = ctx.pages[0]; now = await pg.evaluate('Date.now()'); await ctx.clock.pause_at(int(now) + 200)
async def dress(p):
    b, ctx, pg, fr = await setup(p); await pg.wait_for_timeout(16000); await freeze(ctx)
    tiles = await pg.evaluate("document.querySelectorAll('#players > *').length"); print('tiles', tiles)
    order = [3, 4, 5, 6, 7, 8, 2]
    async def each(i):
        if i % 16 == 4: k = order[(i // 16) % len(order)]; await pg.evaluate(f"(document.querySelector('#players > *:nth-child({k}) button') || document.querySelector('#players > *:nth-child({k})')).click()")
        if i == 60: await pg.screenshot(path=f'{F}/still-editor.png')
    await frames(pg, ctx, f'{F}/dress', 112, each=each, clip=FULL)
    print('dress', pg.errs or 'ok'); await b.close()
async def play(p):
    b, ctx, pg, fr = await setup(p); await pg.wait_for_timeout(16000)
    await pg.evaluate("document.getElementById('playGo').click()"); await pg.wait_for_timeout(1500)
    if not await pg.evaluate("document.getElementById('app').classList.contains('wide')"): await pg.evaluate("document.getElementById('wideBtn').click()")
    await pg.wait_for_timeout(1500); await freeze(ctx)
    async def each(i):
        await fr.evaluate("P.yaw += 0.012")
        if i == 40: await pg.screenshot(path=f'{F}/still-play.png')
    await frames(pg, ctx, f'{F}/play', 108, each=each, clip=FULL)
    print('play', pg.errs or 'ok'); await b.close()
async def heads(p):
    b, ctx, pg, fr = await setup(p); await pg.wait_for_timeout(16000)
    await pg.evaluate("[...document.querySelectorAll('.tabs button')].find(b => b.dataset.tab === 'head' && getComputedStyle(b).display !== 'none').click()")
    await pg.wait_for_timeout(1000); await freeze(ctx)
    hats = [2, 3, 4, 6, 8, 12]
    async def each(i):
        if i == 14: await pg.evaluate("document.querySelector('.pane[data-pane=head] .mhchips [data-mh=cube]').click()")
        if i >= 30 and (i - 30) % 14 == 0 and (i - 30) // 14 < len(hats):
            k = hats[(i - 30) // 14]; await pg.evaluate(f"document.querySelector('#bwHats > *:nth-child({k})').click()")
        if i == 120: await pg.evaluate("document.querySelector('.pane[data-pane=hats] .mhchips [data-mh=round]').click()")
        if i == 100: await pg.screenshot(path=f'{F}/still-hats.png')
        await ctx.clock.run_for(1)
        await pg.wait_for_timeout(60 if i in (14, 120) else 0)
    await frames(pg, ctx, f'{F}/heads', 140, each=each, clip=FULL)
    print('heads', pg.errs or 'ok'); await b.close()
async def pets(p):
    b, ctx, pg, fr = await setup(p); await pg.wait_for_timeout(16000)
    await pg.evaluate("document.getElementById('playGo').click()"); await pg.wait_for_timeout(1500)
    await freeze(ctx)
    async def each(i):
        if i == 10: await pg.evaluate("document.getElementById('playShop').click()")
        if i == 34: await pg.screenshot(path=f'{F}/still-pets.png')
        if i == 40: await pg.evaluate("document.querySelector('[data-pull=jungle][data-how=coins]').click()")
        if i == 74: await pg.evaluate("document.getElementById('rvOk').click()")
        if i == 82: await pg.evaluate("document.querySelector('[data-pull=royal][data-how=coins]').click()")
        if i == 116: await pg.evaluate("document.getElementById('rvOk').click()")
        if i == 122: await pg.evaluate("document.getElementById('shopX').click()")
    await frames(pg, ctx, f'{F}/pets', 150, each=each, clip=FULL)
    print('pets', pg.errs or 'ok'); await b.close()
async def phone(p):
    b, ctx, pg, fr = await setup(p, 390, 844, True); await pg.wait_for_timeout(16000)
    await pg.screenshot(path=f'{F}/still-phone.png'); await b.close()
async def main(which):
    async with async_playwright() as p:
        for w in which: await globals()[w](p)
asyncio.run(main(sys.argv[1:]))
