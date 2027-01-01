"""Write avatar-maker/offline.json: every file the Grug Avatar Maker needs to work with no connection.

    python3 src/avatar-maker/offline.py        (run it after build.py and make_pwa.py; src/avatar-maker/README.md)

The service worker (sw.js) downloads this list in the background whenever it changes, so the installed app is always
ready offline. The list is:
  - every file in avatar-maker/ (the app's own pages, shell, icons, brand assets), not the install page's listing art;
  - the free General 1 character catalog and only its original downloads (the Characters page);
  - every same-site file the editor, the Characters page and the Sketch overlay load, found by using them in headless
    Chrome as the installed app: each editor tab, each Clothing kind scrolled, the outfit and export pages, the
    Characters page and its 3D viewer, and Sketch's drawing studio.
Each entry has the address, the size and a short hash of the file on disk; the version is a hash of them all, so it
changes exactly when a file the app uses changes. Addresses with no file in the repo (the /api/ functions) are left out:
the worker keeps a spare copy of those as they are used."""
import asyncio, functools, hashlib, http.server, json, pathlib, re, shutil, threading, urllib.parse

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent
APP = ROOT / 'avatar-maker'
PACK = ROOT / 'packs' / 'grug-characters-general-1' / 'files'
# whole folders the editor draws from (the wardrobe, the looks, the accessory engines, saved-outfit bodies, the brand)
DIRS = ['character/wardrobe', 'character/looks', 'character/acc', 'arcade/outfits', 'static/fonts']
# Extra brand assets used by specific editor states. The site's menu, store and examples are outside the PWA.
BRAND = ['fonts.css', 'grug.css', 'grug.js', 'logo-lockup.svg', 'logo-tile.svg', 'tools/roblox-import-demo-result.webp']
SKIP = {'store', 'store.json', 'offline.json', 'sw.js', '.DS_Store'}
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36'
STANDALONE = """(() => { const mm = window.matchMedia.bind(window);
  window.matchMedia = (q) => /display-mode:\\s*standalone/.test(q) ? mm('(min-width:0px)') : mm(q); })();"""


def disk(path):
    """The file a site address is served from, or None."""
    p = urllib.parse.unquote(path)
    f = ROOT / p.lstrip('/')
    if p.endswith('/'):
        f = f / 'index.html'
    try:
        f = f.resolve(); f.relative_to(ROOT)
    except Exception:
        return None
    return f if f.is_file() else None


async def crawl(base):
    from playwright.async_api import async_playwright
    seen = set()
    async with async_playwright() as p:
        chrome = shutil.which('google-chrome') or shutil.which('chromium')
        b = await p.chromium.launch(executable_path=chrome, args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        for vw, vh in ((1366, 800), (390, 844)):
            ctx = await b.new_context(viewport={'width': vw, 'height': vh}, service_workers='block')
            await ctx.add_init_script(STANDALONE)
            pg = await ctx.new_page()
            cdp = await ctx.new_cdp_session(pg)
            await cdp.send('Emulation.setUserAgentOverride', {'userAgent': UA, 'userAgentMetadata': {
                'brands': [{'brand': 'Google Chrome', 'version': '143'}], 'fullVersion': '143.0.0.0', 'platform': 'Windows',
                'platformVersion': '10', 'architecture': '', 'model': '', 'mobile': False}})
            ctx.on('request', lambda r: seen.add(r.url))
            await pg.goto(base + 'avatar-maker/app.html')
            await pg.wait_for_function('window.GrugStudio && GrugStudio.whenReady', timeout=90000)
            await pg.evaluate('GrugStudio.whenReady')
            await pg.wait_for_function('window.AvatarMaker?.shown && mkView.dataset.drawn==="true"', timeout=90000)
            for tab in ('classic', 'wear', 'hair', 'face', 'gear', 'body'):
                await pg.click('#mkTabs [data-tab="' + tab + '"]')
                if tab == 'gear':
                    await pg.wait_for_selector('#accTiles [data-seed]', timeout=30000)
                elif tab != 'body':
                    await pg.wait_for_selector('#mkGrid [data-ready]', timeout=30000)
                    await pg.evaluate('mkShelf.scrollTop=mkShelf.scrollHeight')
                    await pg.wait_for_timeout(160)
            await pg.click('#mkBar [data-do="studio"]')
            await pg.wait_for_function('!AvatarMaker.shown')
            for cat in ('head', 'hair', 'hairShape', 'hairTuft', 'brow', 'eye', 'mouth', 'shirt', 'acc', 'finish'):
                try:
                    await pg.evaluate("c => __creator.setCat(c)", cat); await pg.wait_for_timeout(1200)
                    for b2 in await pg.query_selector_all('#panel .subtab:visible, #panel .chips button:visible, #panel [data-slot]:visible, #panel .wd-tabs button:visible'):
                        try: await b2.click(timeout=800); await pg.wait_for_timeout(500)
                        except Exception: pass
                    await pg.evaluate("() => document.querySelectorAll('#panel *').forEach(e => { if (e.scrollHeight > e.clientHeight + 40) e.scrollTop = e.scrollHeight; })")
                    await pg.wait_for_timeout(1500)
                except Exception as e:
                    print('  tab', cat, e)
            try:   # Sketch over the editor, straight into its drawing studio
                await pg.evaluate("() => { const a = document.querySelector('a.acc-new') || Object.assign(document.createElement('a'), { className: 'acc-new', href: '/ugc/' }); document.body.appendChild(a); a.click(); }")
                await pg.wait_for_timeout(9000)
            except Exception as e:
                print('  sketch', e)
            await pg.goto(base + 'avatar-maker/characters.html?presets=1'); await pg.wait_for_timeout(3000)
            try:
                await pg.click('.ch >> nth=0'); await pg.wait_for_timeout(3000)
            except Exception as e:
                print('  viewer', e)
            await ctx.close()
        await b.close()
    return seen


def mark_page(path):
    # Production adds scripts to HTML. Preserve the source revision across those changes
    # so a stale or unrelated HTML response cannot be mistaken for a complete update.
    old = path.read_bytes()
    body = re.sub(rb'\n<meta name="am-page" content="am-page-[0-9a-f]{12}">', b'', old)
    if b'</title>' not in body:
        raise ValueError('Missing page title in ' + str(path))
    revision = hashlib.sha1(body).hexdigest()[:12]
    marker = b'\n<meta name="am-page" content="am-page-' + revision.encode() + b'">'
    tagged = body.replace(b'</title>', b'</title>' + marker, 1)
    if tagged != old:
        path.write_bytes(tagged)
    return revision


def main():
    pages = {APP / name: mark_page(APP / name) for name in ('app.html', 'index.html', 'characters.html', 'sketch.html')}
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = 'http://127.0.0.1:%d/' % srv.server_address[1]
    urls = asyncio.run(crawl(base))
    srv.shutdown()

    paths = set()
    for u in urls:
        if u.startswith(base):
            paths.add(urllib.parse.urlsplit(u).path)
    for f in APP.rglob('*'):
        rel = f.relative_to(APP)
        if f.is_file() and not (set(rel.parts) & SKIP):
            paths.add('/avatar-maker/' + rel.as_posix())
    paths.update(['/avatar-maker/', '/favicon.png', *('/static/grug/' + name for name in BRAND)])
    paths.add('/agents/minecraft/roblox-mannequin.png')  # Neutral catalog reference for the optional clothing importer
    # Existing public checkout verifier. No generated keys or credentials are part of the app.
    for name in ('codes.js', 'license-table.js', 'jam-codes.js'):
        path = '/static/pack-shack/' + name
        if not disk(path):
            raise ValueError('Missing checkout verifier ' + name)
        paths.add(path)
    for d in DIRS:
        for f in (ROOT / d).rglob('*'):
            if f.is_file() and not f.name.startswith('.') and f.suffix.lower() not in ('.md', '.py', '.txt'):
                paths.add('/' + f.relative_to(ROOT).as_posix())
    # Restrict downloads to the free catalog. A sale archive or unrelated test model blocks the build.
    free = json.loads((PACK / 'files.json').read_text())
    assert len(free['characters']) == 47, 'Expected the original 47 free characters'
    allowed = {'files.json', 'character-README.txt'} | {e['path'] for e in free['extra']}
    for row in free['characters']:
        for item in row['files']:
            allowed.add(item.get('src') or '/'.join((row['group'], row['slug'], item['name'])))
    present = {f.relative_to(PACK).as_posix() for f in PACK.rglob('*') if f.is_file() and not f.name.startswith('.')}
    if allowed != present:
        raise ValueError('Unexpected or missing free files: ' + str(sorted(present ^ allowed)))
    for name in allowed:
        paths.add('/' + (PACK / name).relative_to(ROOT).as_posix())
    if any(p.startswith('/avatar-maker/') and (p.lower().endswith('.zip') or
            (p.lower().endswith('.glb') and not p.startswith('/avatar-maker/engines/garments/'))) for p in paths):
        raise ValueError('Unexpected archive or model in the generator')
    files, indexed = [], set()
    for p in sorted(paths):
        if p.startswith('/api/') or p == '/avatar-maker/offline.json' or p == '/avatar-maker/sw.js':
            continue
        f = disk(p)
        if not f:
            continue
        url = urllib.parse.quote(urllib.parse.unquote(p))
        if url in indexed:
            continue
        indexed.add(url)
        b = f.read_bytes()
        row = {'u': url, 's': len(b), 'h': hashlib.sha1(b).hexdigest()[:12]}
        if f in pages:
            row['page'] = pages[f]
        files.append(row)
    version = hashlib.sha1(''.join(x['u'] + x['h'] for x in files).encode()).hexdigest()[:12]
    out = {'_about': 'Written by src/avatar-maker/offline.py: what the installed app keeps for offline use (sw.js). Do not edit.',
           'version': version, 'bytes': sum(x['s'] for x in files), 'files': files}
    (APP / 'offline.json').write_text(json.dumps(out, separators=(',', ':')) + '\n')
    # The worker is not itself in offline.json. Changing even a single asset now
    # changes the worker, so existing installs hear about the release promptly.
    worker = (HERE / 'sw.js').read_text()
    assert worker.count('__AM_BUILD__') == 1
    (APP / 'sw.js').write_text(worker.replace('__AM_BUILD__', version))
    print('offline.json: %d files, %.1f MB, version %s' % (len(files), out['bytes'] / 1e6, version))


if __name__ == '__main__':
    main()
