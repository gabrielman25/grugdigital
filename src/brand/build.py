#!/usr/bin/env python3
"""Writes static/grug/grug.css, static/grug/fonts.css, static/grug/grug.js and static/grug/said.js from the brand kit (src/brand/GrugDigital-BrandKit-v3.html).

grug.css = the kit's font, token, asset and component blocks. grug.js = its data (logo, patterns and only the icons
listed in src/brand/icons.txt, one name per line), colours and runtime. Run it again after adding an icon name to
icons.txt or when the owner sends a new kit:  python3 src/brand/build.py
"""
import json, os, re, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
KIT = os.path.join(HERE, 'GrugDigital-BrandKit-v3.html')
OUT = os.path.join(ROOT, 'static', 'grug')


def block(src, tag, ident):
    m = re.search(r'<%s id="%s"[^>]*>(.*?)</%s>' % (tag, ident, tag), src, re.S)
    if not m:
        sys.exit('brand kit has no <%s id="%s">' % (tag, ident))
    return m.group(1).strip() + '\n'


def main():
    src = open(KIT, encoding='utf-8').read()
    src = src[src.index('-->') + 3:]          # the brief at the top names the blocks in prose: skip it
    css = ''.join(block(src, 'style', i) for i in ('grug-font', 'grug-tokens', 'grug-assets', 'grug-components'))
    data, colors, js = (block(src, 'script', i) for i in ('grug-data', 'grug-colors', 'grug-js'))
    want = [l.strip() for l in open(os.path.join(HERE, 'icons.txt'), encoding='utf-8') if l.strip() and not l.startswith('#')]
    trim = ('const window={};' + data + ';const D=window.GRUG_DATA,W=%s,I={},miss=[];'
            'W.forEach(n=>{if(D.icons[n])I[n]=D.icons[n];else miss.push(n)});D.icons=I;'
            'process.stdout.write(JSON.stringify({d:D,miss:miss}))') % json.dumps(want)
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as t:
        t.write(trim)
    try:
        r = json.loads(subprocess.run(['node', t.name], capture_output=True, text=True, check=True).stdout)
    finally:
        os.unlink(t.name)
    if r['miss']:
        print('not in the kit, left out:', ', '.join(r['miss']))
    os.makedirs(OUT, exist_ok=True)
    open(os.path.join(OUT, 'grug.css'), 'w', encoding='utf-8').write('/* Grug Digital brand kit v3. Written by src/brand/build.py: do not edit by hand. */\n' + css)
    open(os.path.join(OUT, 'grug.js'), 'w', encoding='utf-8').write(
        '/* Grug Digital brand kit v3. Written by src/brand/build.py: do not edit by hand. */\n'
        'window.GRUG_DATA=' + json.dumps(r['d'], separators=(',', ':')) + ';\n' + colors + js)
    # GRUG.said alone (what happened, said in the button that was pressed), for pages without the kit's script
    m = re.search(r"/\* said:start.*?\*/\n(.*?)  /\* said:end \*/", js, re.S)
    if not m:
        sys.exit('brand kit has no said:start ... said:end in its script')
    open(os.path.join(OUT, 'said.js'), 'w', encoding='utf-8').write(
        "/* GRUG.said for pages without the kit: window.GRUG_SAID('Saved'). Written by src/brand/build.py: do not edit by hand. */\n"
        "(function(){\n  'use strict';\n" + m.group(1) + '  window.GRUG_SAID = said;\n})();\n')
    # the fonts alone, for pages that have their own styles but wear the kit's type (the Character Studio pages)
    open(os.path.join(OUT, 'fonts.css'), 'w', encoding='utf-8').write('/* Grug Digital brand kit v3 fonts. Written by src/brand/build.py: do not edit by hand. */\n' + block(src, 'style', 'grug-font'))
    # the logo as files (light scheme), for pages that can't run the kit's script (the Character Studio has its own GRUG)
    logos = ("const fs=require('fs');const document={addEventListener(){},readyState:'loading',querySelectorAll(){return[]},documentElement:{dataset:{},style:{}},"
             "createElement(){return{style:{},setAttribute(){},appendChild(){}}},head:{appendChild(){}},body:null};"
             "const window={document,addEventListener(){},matchMedia(){return{matches:false,addEventListener(){}}}};"
             "new Function('window','document','navigator',fs.readFileSync(%s,'utf8'))(window,document,{});"
             "for(const v of ['lockup','tile'])fs.writeFileSync(%s+'/logo-'+v+'.svg',window.GRUG.logo(v,'light',{cls:false}));") % (json.dumps(os.path.join(OUT, 'grug.js')), json.dumps(OUT))
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as t:
        t.write(logos)
    try:
        subprocess.run(['node', t.name], check=True)
    finally:
        os.unlink(t.name)
    for f in ('grug.css', 'grug.js', 'said.js', 'fonts.css', 'logo-lockup.svg', 'logo-tile.svg'):
        print(f, os.path.getsize(os.path.join(OUT, f)) // 1024, 'KB')


if __name__ == '__main__':
    main()
