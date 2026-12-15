#!/usr/bin/env python3
"""Packs the Grug Skins Chrome extension.

  python3 src/roblox-ext/build.py                 → src/roblox-ext/dist/grug-skins-extension.zip
  python3 src/roblox-ext/build.py --site URL      → dist/test/ (a folder to Load unpacked) that talks to URL, e.g. a
                                                    branch preview, instead of grugdigital.com

The settings are written once, in skins/ext/config.json (the live file on the site). This copies them into the extension
as the ones it starts with.
"""
import argparse, json, re, shutil, sys, zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
LIVE = HERE.parents[1] / 'skins/ext/config.json'
FILES = ['manifest.json', 'site.js', 'config.js', 'config.json', 'background.js', 'ui.js', 'content.js', 'popup.html', 'popup.js',
         'gallery.html', 'gallery.js',
         'icons/16.png', 'icons/32.png', 'icons/48.png', 'icons/128.png']
SITE = 'https://grugdigital.com'

ap = argparse.ArgumentParser()
ap.add_argument('--site')
a = ap.parse_args()

json.loads(LIVE.read_text())   # stop here if it isn't JSON
shutil.copyfile(LIVE, HERE / 'config.json')
version = json.loads((HERE / 'manifest.json').read_text())['version']
dist = HERE / 'dist'

if a.site:
    site = a.site.rstrip('/')
    if not re.fullmatch(r'https?://[A-Za-z0-9.:-]+', site):
        sys.exit('--site wants an address like https://branch.grugdigital.pages.dev')
    out = dist / 'test'
    shutil.rmtree(out, ignore_errors=True)
    for f in FILES:
        (out / f).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(HERE / f, out / f)
    (out / 'site.js').write_text((out / 'site.js').read_text().replace(SITE, site))
    m = json.loads((out / 'manifest.json').read_text())
    m['name'] += ' (test)'
    own = re.sub(r':\d+$', '', site) + '/*'   # a permission has no port
    m['host_permissions'] = [own if h.startswith(SITE) else h for h in m['host_permissions']]
    (out / 'manifest.json').write_text(json.dumps(m, indent=2))
    print(out)
else:
    dist.mkdir(exist_ok=True)
    z = dist / 'grug-skins-extension.zip'
    with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as f:
        for n in FILES:
            f.writestr(zipfile.ZipInfo(n, (2026, 1, 1, 0, 0, 0)), (HERE / n).read_bytes(), zipfile.ZIP_DEFLATED)
    print(z, version, z.stat().st_size, 'bytes')
