"""Build GrugTuber, the VTuber app (/grugtuber/), from this folder.

    python3 src/grugtuber/build.py              → grugtuber/app.html (the installed app's page)
    python3 src/grugtuber/build.py --itch DIR   → DIR/index.html + vendor/ + samples/: the browser copy for itch.io,
                                                  everything works and nothing is kept ("Get the app" sticker); zip DIR

app.template.html is the page, three-mode.js the 3D characters (put in at /*@THREE_MODE@*/), and the brand kit's
blocks (src/brand/GrugDigital-BrandKit-v3.html: one font, the tokens, the components, the logo and only the icons the
page names) go in at the two KIT markers. The installed-app lock that make_pwa.py puts in the head is kept across
rebuilds, as in the Avatar Maker. Read README.md here."""
import json, pathlib, re, shutil, sys

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent
APP = ROOT / 'grugtuber'
KIT = ROOT / 'src' / 'brand' / 'GrugDigital-BrandKit-v3.html'
LOCK = re.compile(r'<!-- pwa-app-lock -->.*?<!-- /pwa-app-lock -->', re.S)


def page(web=False):
    kit = KIT.read_text(encoding='utf-8'); kit = kit[kit.index('-->') + 3:]   # past the brief, which names the blocks too
    block = lambda tag, i: re.search(r'<%s id="%s">(.*?)</%s>' % (tag, i, tag), kit, re.S).group(1)
    tpl = (HERE / 'app.template.html').read_text(encoding='utf-8')
    tpl = tpl.replace('/*@THREE_MODE@*/', (HERE / 'three-mode.js').read_text(encoding='utf-8'))
    font = '\n'.join(l for l in block('style', 'grug-font').splitlines() if 'Schibsted' in l)
    mark = re.search(r'(--g-mark-url:url\("data:image/svg\+xml,.*?"\))', block('style', 'grug-assets'), re.S).group(1)
    data = json.loads(re.match(r'\s*window\.GRUG_DATA\s*=\s*(\{.*\})\s*;?\s*$', block('script', 'grug-data'), re.S).group(1))
    used = sorted(set(re.findall(r'''(?:data-g-icon="|GRUG\.icon\(')([a-z0-9_]+)''', tpl)))
    missing = [n for n in used if n not in data['icons']]
    if missing: raise SystemExit('icons not in the kit: %s' % missing)
    data = {'logo': data['logo'], 'icons': {n: data['icons'][n] for n in used}, 'patterns': {}}
    styles = ('<style id="grug-font">\n%s\n</style>\n<style id="grug-tokens">%s</style>\n<style id="grug-assets">:root{%s}</style>\n'
              '<style id="grug-components">%s</style>') % (font, block('style', 'grug-tokens'), mark, block('style', 'grug-components'))
    scripts = ('<script id="grug-data">window.GRUG_DATA = %s;</script>\n<script id="grug-colors">%s</script>\n<script id="grug-js">%s</script>'
               % (json.dumps(data, separators=(',', ':')).replace('<', '\\u003c'), block('script', 'grug-colors'), block('script', 'grug-js')))
    if web:
        scripts = '<script>window.GRUGTUBER_WEB = true;</script>\n' + scripts
    return tpl.replace('<!--@KIT_STYLES@-->', styles).replace('<!--@KIT_SCRIPTS@-->', scripts)


def build_app():
    s = page()
    out = APP / 'app.html'
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    m = LOCK.search(old)
    if m:   # keep the installed-app lock make_pwa.py put in, right after <meta charset>
        c = re.search(r'<meta[^>]+charset[^>]*>', s, flags=re.I)
        s = s[:c.end()] + '\n' + m.group(0) + '\n' + s[c.end():]
    APP.mkdir(exist_ok=True)
    out.write_text(s, encoding='utf-8')
    print('wrote', out.relative_to(ROOT), len(s), '(lock kept)' if m else '(no lock yet: run make_pwa.py)')


def build_itch(dest):
    dest = pathlib.Path(dest); dest.mkdir(parents=True, exist_ok=True)
    (dest / 'index.html').write_text(page(web=True), encoding='utf-8')
    for d in ('vendor', 'samples'):
        if (dest / d).exists(): shutil.rmtree(dest / d)
        shutil.copytree(APP / d, dest / d)
    shutil.copy(APP / 'samples.json', dest / 'samples.json')
    print('wrote', dest)


if __name__ == '__main__':
    if '--itch' in sys.argv: build_itch(sys.argv[sys.argv.index('--itch') + 1])
    else: build_app()
