"""Writes the tools' own pages in the store: store/<id>/index.html, app.webmanifest and its icons, and static/grug/store/apps.mjs (the list that
functions/_middleware.js and the store read). One template, src/phone/tool-page.html; the words are in static/grug/store.mjs and static/grug/store-pages.mjs.
Run after a change to any of those, or to a tool's name or picture in the menu:   python3 src/phone/tools.py"""
import html, json, os, re, subprocess
from datetime import datetime
from PIL import Image, ImageDraw
JS = """import fs from 'fs'; import { tools } from './static/grug/store.mjs'; import { PAGES } from './static/grug/store-pages.mjs';
const menu = (0, eval)(/var MENU = (\\[[\\s\\S]*?\\n  \\]);\\n/.exec(fs.readFileSync('static/grug/menu.js', 'utf8'))[1]);
console.log(JSON.stringify(tools(menu).filter(t => PAGES[t.id]).map(({ w, ...t }) => ({ ...t, ...PAGES[t.id] }))));"""
tools = json.loads(subprocess.run(['node', '--input-type=module', '-e', JS], capture_output=True, text=True, check=True).stdout)
page = open('src/phone/tool-page.html').read(); e = lambda s: html.escape(str(s), quote=True)
CARDS = ['purple', 'orange', 'teal', 'pink', 'blue', 'green', 'yellow', 'lime']
PATTERNS = {'lime': 'mosaic', 'yellow': 'diamond', 'orange': 'flame', 'purple': 'spiral', 'green': 'wave', 'teal': 'hexagone', 'pink': 'star', 'blue': 'grid'}
LEGAL = {'roblox': ' · Not sponsored or endorsed by Roblox Corporation', 'minecraft': ' · Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft'}
def icons(t, out):
    im = Image.open(t['pic'].lstrip('/')).convert('RGB'); s = min(im.size); x = float((t['pos'] or '50% 50%').split('%')[0]) / 100
    left = round((im.width - s) * x); top = (im.height - s) // 2; im = im.crop((left, top, left + s, top + s)); big = im.resize((512, 512), Image.LANCZOS)
    for n in (512, 192):
        m = Image.new('L', (n * 4, n * 4), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, n * 4 - 1, n * 4 - 1), n * 4 * .22, fill=255)
        o = big.resize((n, n), Image.LANCZOS).convert('RGBA'); o.putalpha(m.resize((n, n), Image.LANCZOS)); o.quantize(256, method=Image.Quantize.FASTOCTREE).save(f'{out}/icon-{n}.png', optimize=True)
    big.quantize(256).save(f'{out}/maskable-512.png', optimize=True)
apps = []
for t in tools:
    out = 'store/' + t['id']; os.makedirs(out, exist_ok=True); icons(t, out); cards = ''
    for i, (title, sub) in enumerate(t['cards']):
        a = CARDS[i % 8]; cards += (f'<figure class="shot g-has-pattern" data-g-accent="{a}" style="--g-pattern:url(/avatar-maker/pwa-assets/patterns/{PATTERNS[a]}.png)" tabindex="0" role="button" aria-label="Enlarge: {e(title)}">'
            f'<div class="g-pattern"></div><figcaption class="cap"><h3>{e(title)}</h3><p>{e(sub)}</p></figcaption><div class="phone-wrap"><div class="phone"><img src="/static/grug/store/{t["id"]}-{i + 1}.webp" width="546" height="980" alt="" decoding="async"{" loading=lazy" if i > 1 else ""} style="object-position:center top"></div></div></figure>')
    when = subprocess.run(['git', 'log', '-1', '--format=%cs', '--', t['folder']], capture_output=True, text=True).stdout.strip()
    f = {'id': t['id'], 'name': e(t['name']), 'description': e(t['about'][0]), 'what': e(t['what']), 'n': len(t['facts']), 'facts': ''.join(f'<li><b>{e(v)}</b><span>{e(l)}</span></li>' for v, l in t['facts']), 'href': e(t['href']), 'cards': cards,
         'about': e('\n\n'.join(t['about'])), 'tags': ''.join(f'<span class="g-pill g-pill--sm">{e(x)}</span>' for x in t['tags']), 'date': datetime.strptime(when, '%Y-%m-%d').strftime('%b %-d, %Y'), 'file': ''.join(f'<li><span>{e(x)}</span></li>' for x in t['file']), 'offer': {'roblox': 'roblox', 'minecraft': 'minecraft'}.get('minecraft' if t.get('group2') == 'minecraft' else t['group'], 'engine'), 'legal': LEGAL.get('minecraft' if t.get('group2') == 'minecraft' else t['group'], '')}
    open(out + '/index.html', 'w').write(re.sub(r'\{\{(\w+)\}\}', lambda m: str(f[m[1]]), page))
    scope = t['href'].split('?')[0].split('#')[0]; start = scope + ('?' + t['href'].split('?')[1].split('#')[0] + '&' if '?' in t['href'] else '?') + 'app=' + t['id'] + ('#' + t['href'].split('#')[1] if '#' in t['href'] else '')
    url = f'/store/{t["id"]}/'
    json.dump({'id': '/app/' + t['id'], 'name': t['name'], 'short_name': t['name'], 'description': t['about'][0], 'start_url': start, 'scope': scope, 'display': 'fullscreen', 'orientation': 'any', 'background_color': '#EFEFEF', 'theme_color': '#EFEFEF',
        'icons': [{'src': url + 'icon-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'any'}, {'src': url + 'icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any'}, {'src': url + 'maskable-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}],
        'related_applications': [{'platform': 'webapp', 'url': 'https://grugdigital.com' + url + 'app.webmanifest'}, {'platform': 'webapp', 'url': 'https://grugdigital.com/static/grug/app.webmanifest'}]}, open(out + '/app.webmanifest', 'w'), indent=1, ensure_ascii=False)
    apps.append({'id': t['id'], 'name': t['name'], 'path': scope, 'page': url, 'icon': url + 'icon-192.png', 'manifest': url + 'app.webmanifest'})
open('static/grug/store/apps.mjs', 'w').write('/* Written by src/phone/tools.py: the tools that have a page in the store and are an app of their own. */\nexport default ' + json.dumps(apps, indent=1, ensure_ascii=False) + ';\n')
print(len(apps), 'pages:', ', '.join(a['id'] for a in apps))
