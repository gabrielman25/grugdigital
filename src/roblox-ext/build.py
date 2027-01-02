#!/usr/bin/env python3
"""Packs the Grug Digital Chrome extension (Grug Skins until 0.6: the zip keeps that name, people have links to it).

  python3 src/roblox-ext/build.py                 → src/roblox-ext/dist/grug-skins-extension.zip, and the same file in
                                                    static/roblox-ext/, where grugdigital.com/skins/ offers it
  python3 src/roblox-ext/build.py --site URL      → dist/test/ (a folder to Load unpacked) that talks to URL, e.g. a
                                                    branch preview, instead of grugdigital.com
  python3 src/roblox-ext/build.py --site URL --panel /skins/ext-draft/
                                                  → the same, opening another panel page than /skins/ext/ (test builds only)

The settings are written once, in skins/ext/config.json (the live file on the site). This copies them into the extension
as the ones it starts with (less what only older copies read), with the brand kit and the days of the daily skin from the site (KIT). The 3D pictures of My skins are drawn by the site's skins/experimental/heads/render3d.js: this writes it
into render3d.js here, as a plain script, so there is one source. Where that file is missing the copy here stays.
"""
import argparse, hashlib, json, re, shutil, sys, zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
LIVE = HERE.parents[1] / 'skins/ext/config.json'
FILES = ['manifest.json', 'site.js', 'config.js', 'config.json', 'background.js', 'render3d.js', 'ui.js', 'content.js', 'bridge.js', 'popup.html', 'popup.js',
         'icons/16.png', 'icons/32.png', 'icons/48.png', 'icons/128.png']
KIT = {'kit/grug.css': 'static/grug/grug.css', 'kit/grug.js': 'static/grug/grug.js', 'kit/days.js': 'my-skins/days.js', 'kit/ext.js': 'static/grug/ext.js', 'window.css': 'skins/ext/window/window.css', 'window.js': 'skins/ext/window/window.js', 'window.html': None}   # the site's own files, as they are: no copy is kept here
SITE = 'https://grugdigital.com'
PANEL = '/skins/ext/'
DRAW = HERE.parents[1] / 'skins/experimental/heads/render3d.js'

ap = argparse.ArgumentParser()
ap.add_argument('--site')
ap.add_argument('--panel')
a = ap.parse_args()
if a.panel and not a.site:
    sys.exit('--panel is for a test build: give --site too')
if a.panel and not re.fullmatch(r'/([a-z0-9_-]+/)+', a.panel):
    sys.exit('--panel wants a page on the site, like /skins/ext-draft/')

if DRAW.exists():
    code = re.sub(r'^export ', '', DRAW.read_text(), flags=re.M)
    (HERE / 'render3d.js').write_text('/* Written by build.py from skins/experimental/heads/render3d.js. Change it there. */\n'
                                      'var Grug3D = (function () {\n\'use strict\';\n' + code + '\nreturn { render, body };\n})();\n')

# the window's page on the site (skins/ext/window/) uses two files of the extension, and gets a ?v= on all of them so a browser never pairs a new page with an old copy
WINDOW = HERE.parents[1] / 'skins/ext/window'
for n in ('ui.js', 'render3d.js'):
    (WINDOW / n).write_text(f'/* Written by src/roblox-ext/build.py from src/roblox-ext/{n}. Change it there. */\n' + (HERE / n).read_text())
def stamped(m):
    f = HERE.parents[1] / m[2][1:] if m[2][0] == '/' else WINDOW / m[2]
    return f'{m[1]}="{m[2]}?v={hashlib.sha256(f.read_bytes()).hexdigest()[:10]}"'
page = re.sub(r'\b(href|src)="((?:/static/|/my-skins/)?[\w/.-]+\.(?:css|js))(?:\?v=\w+)?"', stamped, (WINDOW / 'index.html').read_text())
(WINDOW / 'index.html').write_text(page)
# ... and the copy that goes in the extension, for when the site can't be reached
own = re.sub(r'\?v=\w+', '', page).replace('/static/grug/', 'kit/').replace('/my-skins/days.js', 'kit/days.js').replace('<script src="window.js">', '<script src="site.js"></script>\n<script src="bridge.js"></script>\n<script src="window.js">')
own = re.sub(r'<!-- What is in.*?-->\n', '', own, flags=re.S)
assert not re.search(r'(?:href|src)="/(?!")', own.replace('data-site="/', '')), 'the window asks for a file the extension does not carry: add it to KIT'
(HERE / 'window.html').write_text(own)

json.loads(LIVE.read_text())   # stop here if it isn't JSON
# "games" in the live file also says, for copies 0.3 to 0.5, where on Roblox's page a game goes (nowhere any more): not for this one
text = re.sub(r'("most": \d+),\n(?:    "(?:pages|row|tile|picture|name|stats)": .*\n)+', r'\1\n', LIVE.read_text())
text = re.sub(r'    "contact": .*\n', '', text)
assert set(json.loads(text)['games']) == {'on', 'ids', 'tag', 'about', 'most'}, 'the "games" section of skins/ext/config.json changed shape'
(HERE / 'config.json').write_text(text)
version = json.loads((HERE / 'manifest.json').read_text())['version']
dist = HERE / 'dist'
source = lambda n: HERE.parents[1] / KIT[n] if KIT.get(n) else HERE / n

if a.site:
    site = a.site.rstrip('/')
    if not re.fullmatch(r'https?://[A-Za-z0-9.:-]+', site):
        sys.exit('--site wants an address like https://branch.grugdigital.pages.dev')
    out = dist / 'test'
    shutil.rmtree(out, ignore_errors=True)
    for f in [*FILES, *KIT]:
        (out / f).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source(f), out / f)
    (out / 'site.js').write_text((out / 'site.js').read_text().replace(SITE, site).replace(f"'{PANEL}'", f"'{a.panel or PANEL}'"))
    m = json.loads((out / 'manifest.json').read_text())
    m['name'] += ' (test)'
    own = re.sub(r':\d+$', '', site) + '/*'   # a permission has no port
    m['host_permissions'] = [own if h.startswith(SITE) else h for h in m['host_permissions']]
    for c in m['content_scripts']:
        c['matches'] = [own if h.startswith(SITE) else h for h in c['matches']]
    (out / 'manifest.json').write_text(json.dumps(m, indent=2))
    print(out)
else:
    dist.mkdir(exist_ok=True)
    z = dist / 'grug-skins-extension.zip'
    with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as f:
        for n in [*FILES, *KIT]:
            f.writestr(zipfile.ZipInfo(n, (2026, 1, 1, 0, 0, 0)), source(n).read_bytes(), zipfile.ZIP_DEFLATED)
    served = HERE.parents[1] / 'static/roblox-ext' / z.name
    served.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(z, served)
    print(z, version, z.stat().st_size, 'bytes')
