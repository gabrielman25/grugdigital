"""Build the Grug Avatar Maker app's editor, avatar-maker/app.html, from the players' studio (character/index.html).

    python3 src/avatar-maker/build.py        (src/character/build.py runs it too, after refreshing /character/)

Same studio, same window.GrugStudio and the same saved data (same site address). The page gets body.app, keeps only
the Blocky avatar maker, loses the hello, the Back / Next bar, Moves, the AI agent door, My outfits, Pearls and every
animation that isn't the person's own doing, and gains this folder's app.css and app.js: the app's two tabs (Avatar,
Characters), .grugavatar files (Open, Save, Save as, opened by the installed app from the computer's files), and Grug
Sketch opened over the editor instead of on another page. Read README.md here.

The installed-app lock (the <!-- pwa-app-lock --> block that make_pwa.py puts in the head) is kept across rebuilds:
re-run make_pwa.py afterwards anyway, so the service worker's cache name changes and installed apps update."""
import json, pathlib, re, shutil

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent
OUT = ROOT / 'avatar-maker' / 'app.html'
LOCK = re.compile(r'<!-- pwa-app-lock -->.*?<!-- /pwa-app-lock -->', re.S)
KIT = ROOT / 'src' / 'brand' / 'GrugDigital-BrandKit-v3.html'
ICONS = ['person', 'people', 'video_camera', 'folder_open', 'floppy_disk', 'file_plus', 'arrow_down_to_line', 'cross', 'magic_wand', 'pencil', 'cloud_arrow_down', 'checkmark', 'signal', 'rotate']   # the studio page carries a trimmed icon set
# the .grugavatar file type: the manifest's file_handlers (make_pwa.py writes the manifest; this puts them back)
FILE_HANDLERS = [{'action': './app.html', 'accept': {'application/vnd.grugdigital.avatar+json': ['.grugavatar']},
                  'icons': [{'src': 'icons/file-512.png', 'sizes': '512x512', 'type': 'image/png'}], 'launch_type': 'single-client'}]


def build():
    s = (ROOT / 'character' / 'index.html').read_text(encoding='utf-8')

    def sub(old, new):
        nonlocal s
        n = s.count(old); assert n == 1, f'expected 1 of {old[:70]!r}, found {n}'
        s = s.replace(old, new)

    # the players' note for agents and the share card belong to /character/, not to the app
    s = re.sub(r'<!--go:note-->.*?<!--/go:note-->', '', s, flags=re.S)
    s = re.sub(r'\n?<!-- seo: written by src/seo/seo_head\.py.*?<!-- /seo -->', '', s, flags=re.S)
    s, n = re.subn(r'<title>[^<]*</title>', '<title>Grug Avatar Maker</title>', s, count=1); assert n == 1
    s, n = re.subn(r'<meta name="description" content="[^"]*">',
                   '<meta name="description" content="Make a blocky avatar: face, hair, outfit and accessories. Save it as a .grugavatar file and keep working on it.">'
                   '\n<meta name="robots" content="noindex">', s, count=1); assert n == 1
    s = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="https://grugdigital.com/avatar-maker/">', s, count=1)
    sub('</head>', '<style id="avatar-maker">\n' + (HERE / 'shell.css').read_text(encoding='utf-8') + (HERE / 'app.css').read_text(encoding='utf-8') + '</style>\n</head>')
    # the app owns one accent: yellow (brand kit: one accent per thing, kept everywhere)
    s, n = re.subn(r'(<html[^>]*data-g-accent=")lime(")', r'\1yellow\2', s, count=1); assert n == 1
    # the kit's icons the app's bar uses, added to the studio's trimmed set
    kit = KIT.read_text(encoding='utf-8'); kit = kit[kit.index('-->') + 3:]
    data = json.loads(re.search(r'<script id="grug-data">\s*window\.GRUG_DATA\s*=\s*(\{.*?\})\s*;?\s*</script>', kit, re.S).group(1))
    extra = {k: data['icons'][k] for k in ICONS}
    s, n = re.subn(r'(<script id="grug-data">.*?</script>)', lambda m: m.group(1) + '\n<script id="am-icons">Object.assign(GRUG_DATA.icons, ' + json.dumps(extra) + ');</script>', s, count=1, flags=re.S); assert n == 1
    s, n = re.subn(r'<body class="g-root flat"', '<body class="g-root flat app"', s, count=1); assert n == 1
    sub('<!--/go:js--></body>', '<!--/go:js--><script id="avatar-maker-js">\n' + (HERE / 'shell.js').read_text(encoding='utf-8') + (HERE / 'app.js').read_text(encoding='utf-8') + '</script>\n</body>')
    for f in ('shell.css', 'shell.js'):   # the same shell for characters.html
        shutil.copy(HERE / f, ROOT / 'avatar-maker' / f)
    # Grug Sketch inside the app's folder, so the service worker can keep it for offline use; it is opened only in the
    # editor's overlay, so it carries no installed-app lock (make_pwa.py adds one to every page: taken out again here)
    sk = (ROOT / 'sketch' / 'index.html').read_text(encoding='utf-8')
    sk = sk.replace('<head>', '<head>\n<!-- A copy of /sketch/ (src/sketch/build.py) made by src/avatar-maker/build.py for the app\'s offline use. Do not edit. -->', 1)
    (ROOT / 'avatar-maker' / 'sketch.html').write_text(sk, encoding='utf-8')
    # the service worker: offline use and updates (make_pwa.py writes a plainer one; this replaces it)
    (ROOT / 'avatar-maker' / 'sw.js').write_text((HERE / 'sw.js').read_text(encoding='utf-8'), encoding='utf-8')

    old = OUT.read_text(encoding='utf-8') if OUT.exists() else ''
    m = LOCK.search(old)
    if m:   # keep the installed-app lock make_pwa.py put in, right after <meta charset>
        c = re.search(r'<meta[^>]+charset[^>]*>', s, flags=re.I)
        s = s[:c.end()] + '\n' + m.group(0) + '\n' + s[c.end():]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(s, encoding='utf-8'); print('wrote', OUT.relative_to(ROOT), len(s), '(lock kept)' if m else '(no lock yet: run make_pwa.py)')
    handlers()


def handlers():
    """Put the .grugavatar file handler back into the manifest (make_pwa.py rewrites the manifest without it)."""
    p = ROOT / 'avatar-maker' / 'manifest.webmanifest'
    if not p.exists():
        return
    m = json.loads(p.read_text())
    if m.get('file_handlers') != FILE_HANDLERS:
        m['file_handlers'] = FILE_HANDLERS
        p.write_text(json.dumps(m, indent=2) + '\n'); print('manifest: .grugavatar file handler')


if __name__ == '__main__':
    build()
