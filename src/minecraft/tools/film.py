"""Filming helpers for the itch.io GIFs (used by scenes.py): opens the LIVE converter with a fake clock (Playwright clock,
early afternoon), the sky held at day (?sky=day on the game frame) and the quality pinned to full (LOBBY.qualityPin(0)),
picks one of the start card's examples so every example shows, then steps the clock 83 ms a frame (12 fps) and saves JPEGs.
"""
import asyncio, os, sys, json, time
from playwright.async_api import async_playwright
BASE = 'https://grugdigital.com/roblox-to-minecraft/convert/'
async def setup(p, w=1920, h=1080, mobile=False):
    b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    ctx = await b.new_context(viewport={'width':w,'height':h}, is_mobile=mobile, has_touch=mobile, device_scale_factor=2 if mobile else 1)
    await ctx.add_init_script("localStorage.setItem('grug.lobby.v1', JSON.stringify({coins: 9000, owned: ['pet-fox@golden'], equip: {pet:'pet-fox@golden'}})); localStorage.setItem('grug.invites.v1', JSON.stringify({discord:1, roblox:1}))")
    import datetime; await ctx.clock.install(time=datetime.datetime(2026, 12, 13, 13, 0))   # fake timers (an early-afternoon sky) from the start, running in real time until a scene pauses them
    async def daylight(route):   # the lobby's sky held at day (?sky=day), for the pictures
        r = await route.fetch(); body = (await r.text()).replace('play/index.html?backdrop"', 'play/index.html?backdrop&sky=day"')
        await route.fulfill(response=r, body=body)
    await ctx.route(lambda u: u.rstrip('/').endswith('/roblox-to-minecraft/convert') or '/roblox-to-minecraft/convert/?' in u, daylight)
    pg = await ctx.new_page(); pg.errs = []
    pg.on('pageerror', lambda e: pg.errs.append(str(e)))
    await pg.goto(BASE); await pg.wait_for_timeout(5000)
    # the first visit: pick one of the start card's examples, so the page has a player and shows every example after a reload
    try:
        await pg.wait_for_selector('#tryList button', timeout=20000); await pg.evaluate("document.querySelector('#tryList button').click()")
        await pg.wait_for_selector('#pvOk', state='visible', timeout=20000); await pg.wait_for_timeout(1500); await pg.evaluate("document.getElementById('pvOk').click()")
        await pg.wait_for_timeout(5000); await pg.reload(); await pg.wait_for_timeout(6000)
    except Exception as e: print('start', e)
    await pg.evaluate("document.getElementById('start').hidden = true")
    await pg.add_style_tag(content='#rate,.toast{display:none!important}')
    fr = next(f for f in pg.frames if '/convert/play' in f.url)
    await fr.evaluate("LOBBY.qualityPin(0)")
    return b, ctx, pg, fr
async def frames(pg, ctx, out, n, step=83, clip=None, each=None):
    os.makedirs(out, exist_ok=True)
    for i in range(n):
        if each: await each(i)
        await ctx.clock.run_for(step)
        await pg.screenshot(path=f'{out}/{i:04d}.jpg', type='jpeg', quality=92, clip=clip)
async def test():
    async with async_playwright() as p:
        b, ctx, pg, fr = await setup(p)
        await pg.wait_for_timeout(15000)   # heads and pets arrive in real time
        await ctx.clock.install(); await ctx.clock.pause_at(int(time.time() * 1000) + 1000)
        t = time.time(); await frames(pg, ctx, '/home/claude/film/test', 6, clip={'x':0,'y':72,'width':1075,'height':848})
        print('6 frames in', round(time.time() - t, 1), 's', pg.errs or 'ok', await fr.evaluate("JSON.stringify(LOBBY.quality())"))
        await b.close()
if __name__ == '__main__': asyncio.run(test())
