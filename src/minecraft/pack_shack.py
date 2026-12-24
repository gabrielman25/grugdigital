#!/usr/bin/env python3
"""Writes the Pack Shack pages (/pack-shack/ and everything under it).

    python3 src/minecraft/pack_shack.py

The categories, the makers and the ready switches come from static/pack-shack/data.js (read with node); the words search
engines and shared links show are WORDS below. It then runs the search tags (src/seo/seo_head.py) for these pages and the
sitemap. A page stays out of search until it works. Read src/minecraft/PACK-SHACK.md first.
"""
import html, json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = 'https://grugdigital.com'
HOME = '/pack-shack/'
DATE = '2026-12-24'   # the sitemap's date for these pages: change it when they change
NOTICE = 'Not an official Minecraft product: not approved by or associated with Mojang or Microsoft.'

# id: (title, description). Minecraft's usage rules: its name says what a thing is for, it is never the name itself.
WORDS = {
    'front': ('Pack Shack: make your own resource pack for Minecraft', 'Make a resource pack for Minecraft in your browser. Make swords, tools, pets and wolf armor, change them in 3D and download one free pack for Java.'),
    'held': ('Sword and tool makers for Minecraft packs', 'Make your own swords, pickaxes, axes, shovels, maces and hoes for a Minecraft resource pack, then add them to your pack. Free, in your browser.'),
    'worn': ('Armor and carved pumpkin makers for Minecraft packs', 'Make your own armor and carved pumpkin view for a Minecraft resource pack, then add them to your pack. Free, in your browser.'),
    'animals': ('Pet and wolf armor makers for Minecraft packs', 'Turn your pet wolf into a tiger, a red panda or 24 other animals, make cats and wolf armor, and add them to your own Minecraft resource pack. Free, in your browser.'),
    'home': ('Painting, bed and shulker box makers for Minecraft packs', 'Make your own paintings, beds and shulker boxes for a Minecraft resource pack, then add them to your pack. Free, in your browser.'),
    'sound': ('Music disc and game sound makers for Minecraft packs', 'Make your own music discs and game sounds for a Minecraft resource pack, then add them to your pack. Free, in your browser.'),
    'tools': ('Custom sword and tool maker for Minecraft', 'Make a custom sword, pickaxe, axe, shovel, mace or hoe for Minecraft Java 1.20.1. Pick one of 76 designs, change it in 3D and add it to your own free resource pack.'),
    'totem': ('Custom totem maker for Minecraft', 'Make a custom totem for Minecraft and add it to your own resource pack. Free, in your browser.'),
    'spyglass': ('Custom spyglass maker for Minecraft', 'Make a custom spyglass for Minecraft and add it to your own resource pack. Free, in your browser.'),
    'armor': ('Custom armor maker for Minecraft', 'Make custom leather, iron, gold and diamond armor for Minecraft and add it to your own resource pack. Free, in your browser.'),
    'pumpkin': ('Custom carved pumpkin view maker for Minecraft', 'Change what you see through a carved pumpkin in Minecraft and add it to your own resource pack. Free, in your browser.'),
    'pets': ('Custom pet maker for Minecraft', 'Turn your pet wolf in Minecraft Java into a tiger, a fox, an axolotl or 23 other animals. Change it in 3D, add accessories and new cries, make cats, and add them to your own free resource pack.'),
    'wolf-armor': ('Custom wolf armor maker for Minecraft', 'Make custom wolf armor for Minecraft Java 1.20.5: eight designs in ten colors. See it on your pet in 3D and add it to your own free resource pack.'),
    'horse-armor': ('Custom horse armor maker for Minecraft', 'Make custom leather, iron, gold and diamond horse armor for Minecraft and add it to your own resource pack. Free, in your browser.'),
    'paintings': ('Custom painting maker for Minecraft', 'Make custom paintings for Minecraft, small, wide, tall or big, and add them to your own resource pack. Free, in your browser.'),
    'beds': ('Custom bed maker for Minecraft', 'Make custom beds for Minecraft and add them to your own resource pack. Free, in your browser.'),
    'shulkers': ('Custom shulker box maker for Minecraft', 'Make custom shulker boxes for Minecraft and add them to your own resource pack. Free, in your browser.'),
    'discs': ('Custom music disc maker for Minecraft', 'Put your own music on discs for Minecraft and add them to your own resource pack. Free, in your browser.'),
    'sounds': ('Custom game sound maker for Minecraft', 'Change door, chest, rain and footstep sounds in Minecraft with your own resource pack. Free, in your browser.'),
}

# Grug's own packs on itch.io, one that fits each category (none for Sound). The price comes from static/itch-assets.json,
# and the page asks /api/itch-assets for today's.
SHOP = {
    'held': ('Pixel Armory: Weapons & Loot', 'https://polysw.itch.io/pixel-armory', 'swords', 'orange'),
    'worn': ('Hats & Headgear', 'https://polysw.itch.io/hats-headgear', 'armor_helmet', 'pink'),
    'animals': ('Pet Pals: Dogs, Cats & Critters', 'https://polysw.itch.io/pet-pals', 'cat', 'teal'),
    'home': ('Village & Nature Props', 'https://polysw.itch.io/village-nature-props', 'tree', 'orange'),
}


def esc(s): return html.escape(s, quote=True)


def data():
    js = ("const vm=require('vm'),c={};vm.createContext(c);vm.runInContext(require('fs').readFileSync('static/pack-shack/data.js','utf8'),c);"
          "console.log(JSON.stringify({cats:c.CATS,pack:c.PACK_READY,soon:c.SHOW_SOON}))")
    d = json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT, text=True))
    for c in d['cats']:
        for m in c['makers']: m['ready'] = bool(m.get('ready'))
        c['ready'] = any(m['ready'] for m in c['makers'])
        c['shown'] = [m for m in c['makers'] if m['ready'] or d['soon']]   # what people see: SHOW_SOON in data.js
    d['ready'] = any(c['ready'] for c in d['cats'])
    d['shown'] = [c for c in d['cats'] if c['shown']]
    if d['ready'] and not d['pack']: sys.exit('data.js: a maker is ready but PACK_READY is false, so its pack could not be downloaded')
    return d


# ---------- parts ----------
def ic(n): return f'<i data-g-icon="{n}"></i>'
def icons(l): return '<span class="g-cover-icon ps-icons">' + ''.join(map(ic, l)) + '</span>'
def art(p, eager=False): return f'<img class="ps-art" src="/static/pack-shack/pics/{p[0]}" width="{p[1]}" height="{p[2]}" alt="{esc(p[3])}"{"" if eager else " loading=" + chr(34) + "lazy" + chr(34)} decoding="async">'
def pat(n): return f'<div class="g-pattern" data-g-pattern="{n}"></div>'


FOLLOW = """    <section class="s-sec g-card s-join">
      <h2 class="g-h2">Get new packs and tools first</h2>
      <div class="s-row">
        <a class="g-btn g-btn--primary" data-g-accent="blue" href="https://discord.gg/3ENePvNGJy" rel="noopener"><i data-g-icon="speech_bubble"></i>Join the Discord</a>
        <a class="g-btn g-btn--primary" data-g-accent="orange" href="https://polysw.itch.io/" rel="noopener"><i data-g-icon="heart"></i>Follow on itch.io</a>
      </div>
    </section>
"""


def nav(d):
    return f"""<nav class="g-nav" aria-label="Grug Digital">
  <a href="/" aria-label="Grug Digital home"><span data-g-logo="lockup"></span></a>
  <div class="g-nav-links">
    <button class="g-btn g-btn--sm ps-mine" type="button" data-open-pack aria-haspopup="dialog"{'' if d['ready'] else ' hidden'}><i data-g-icon="backpack"></i><span class="ps-mine-word">My pack</span><b class="g-num" data-count>0</b></button>
    <a class="g-btn g-btn--primary g-btn--sm" data-g-accent="purple" href="/gold/"><i data-g-icon="gem"></i>Gold</a>
    <button class="gm-open" type="button" aria-label="Menu" aria-expanded="false" aria-controls="gmenu"><span></span><span></span><span></span></button>
  </div>
</nav>"""


def footer():
    """the storefront's footer, taken from the home page so the two stay in step, with the Minecraft line added"""
    s = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    f = s[s.index('<footer class="g-footer">'):s.index('</footer>') + 9]
    line = 'Not sponsored or endorsed by Roblox Corporation.'
    assert line in f, 'the home page footer changed: look at footer() in pack_shack.py'
    return f.replace(line, line + '<br>' + NOTICE)


def alone(c): return len(c['shown']) == 1   # one maker on show: the category's page would only add a click, so it isn't there


def crumbs(c=None):
    if c and alone(c): c = None
    return f'    <p class="g-crumbs ps-crumbs"><a href="{HOME}">{"" if c else ic("arrow_left")}Pack Shack</a>' + (ic('arrow_right') + f'<a href="{HOME}{c["slug"]}/">{c["name"]}</a>' if c else '') + '</p>\n'


def pieces(m):
    return ', '.join(p[1].lower() for p in m['pieces']) if len(m['pieces']) > 1 else 'one design'


def card(accent, href, pattern, icon, pic, name, by, act=None, has='', h=2, eager=False):
    """a picture card: the real models when there is a picture, the icon when there isn't one yet"""
    count = f' data-in="{esc(has)}"' if has else ''
    return f'<a class="g-item" data-g-accent="{accent}" href="{href}"><div class="g-cover ps-door">{pat(pattern)}' + (f'<span class="g-cover-word">{name}</span>' if act else '') + \
        (art(pic, eager) if pic else icons(icon)) + f'</div><h{h} class="g-title"><b>{act[0] if act else name}</b> <span class="g-by"{count}>{act[1] if act else by}</span></h{h}></a>\n'


def maker_cards(c, m, h=2, first_only=False):
    """a maker's cards on its category's page: one, or one for each of its doors"""
    href = f'{HOME}{c["slug"]}/{m["slug"]}/'
    doors = m.get('doors') or [dict(name=m['name'], by=m.get('by') or pieces(m), has=f'^{m["id"]}/')]
    return [card(c['accent'], href + o.get('go', ''), c['pattern'], m['icon'], o.get('pic') or m.get('pic'), o['name'], o['by'] if m['ready'] else 'coming soon', has=o['has'], h=h, eager=h == 2)
            for o in (doors[:1] if first_only else doors)]


def category_card(d, c, big=False, **k):
    """a category's card on the front page. With one maker on show it is that maker's: its name, its picture, straight to it"""
    one = c['shown'][0] if alone(c) else c
    if big: k['act'] = one['act'] if one['ready'] and one.get('act') else [one['name'], one.get('by', '') if one['ready'] else 'coming soon']
    if alone(c):
        m = c['shown'][0]
        return card(c['accent'], f'{HOME}{c["slug"]}/{m["slug"]}/', c['pattern'], m['icon'], m.get('pic'), m['name'], m.get('by') or pieces(m) if m['ready'] or not d['ready'] else 'coming soon', **k)
    return card(c['accent'], f'{HOME}{c["slug"]}/', c['pattern'], c['icon'], c.get('pic'), c['name'], c['by'] if c['ready'] or not d['ready'] else 'coming soon', **k)


# ---------- the pages ----------
# the banner: tools on one side of the name, animals on the other
BANNER = [('banner-tools.webp', 780, 520, 'A battle axe, a crystal sword and a pickaxe'), ('banner-animals.webp', 700, 520, 'A zebra, a panda and a blue axolotl')]


def front(d):
    b = '  <div class="s-col s-top">\n'
    b += f'    <div class="g-grid"><div class="g-item is-wide" data-g-accent="orange"><div class="g-cover ps-hero ps-banner">{pat("iso")}{art(BANNER[0], True)}<h1 class="g-cover-word">Pack <br>Shack</h1>{art(BANNER[1], True)}</div>\n'
    b += f'      <p class="g-title"><b>Make your own resource pack</b> <span class="g-by">for Minecraft, free{"" if d["ready"] else ". Coming soon"}</span></p></div></div>\n'
    b += '    <div class="g-grid ps-doors s-gap">\n'
    # animals first (the owner's order), then the rest as in data.js; what works comes before what doesn't
    for c in sorted(d['shown'], key=lambda c: (not c['ready'], c['id'] != 'animals')):
        b += '      ' + category_card(d, c, big=True, eager=True)
    b += '    </div>\n    <p class="ps-notice">' + NOTICE + '</p>\n'
    b += f"""    <!-- the rest of the site, quiet and under the two doors. /minecraft/ used to open the skin converter: keep this way to it -->
    <div class="s-sec ps-also">
      <section class="g-card ps-offer ps-offer--quiet" data-g-accent="lime" aria-labelledby="h-skins"><span class="ps-offer-icon">{ic('magic_wand')}</span><div><h2 class="g-h4" id="h-skins">Roblox to Minecraft</h2><p>Your avatar as a skin</p></div>
        <div class="s-row"><a class="g-btn g-btn--sm" href="/skins/">Make my skin</a></div></section>
      <section class="g-card ps-offer ps-offer--quiet" data-g-accent="purple" aria-labelledby="h-gold"><span class="ps-offer-icon">{ic('gem')}</span><div><h2 class="g-h4" id="h-gold">Grug Gold</h2><p>The only way to get Pearls</p></div>
        <div class="s-row"><a class="g-btn g-btn--sm" href="/gold/">Join the club</a></div></section>
    </div>
"""
    return b + FOLLOW + '  </div>\n'


def price(url):
    for it in json.load(open(os.path.join(ROOT, 'static/itch-assets.json'), encoding='utf-8'))['items']:
        if it['url'] == url: return it['price']
    sys.exit(f'{url} is not in static/itch-assets.json: pick another pack in SHOP')


def category(d, c):
    b = f'  <div class="s-col s-top" data-g-accent="{c["accent"]}">\n' + crumbs()
    b += f'    <h1 class="g-h1 ps-maker-h">{c["name"]}</h1>\n'
    cards = [k for m in c['shown'] for k in maker_cards(c, m)]
    b += f'    <div class="g-grid ps-makers{" g-grid--3" if len(cards) % 3 == 0 else ""}">\n' + ''.join('      ' + k for k in cards) + '    </div>\n'
    if c['id'] in SHOP:
        n, url, icon, accent = SHOP[c['id']]
        b += f'    <section class="s-sec g-card ps-offer ps-offer--quiet" data-g-accent="{accent}"><span class="ps-offer-icon">{ic(icon)}</span><div><h2 class="g-h4">{esc(n)}</h2><p>3D models for game makers, not for Minecraft. <span class="ps-ad">Ad</span></p></div><a class="g-btn g-btn--sm" data-ad href="{url}" rel="noopener"><span><span data-price>{price(url)}</span> on itch.io</span></a></section>\n'
    return b + FOLLOW + '  </div>\n'


def also(cards):
    """the way to the other makers, with their pictures: one download holds the things of all of them"""
    return '    <section class="s-sec ps-more"><h2 class="g-h3">Add more to your pack</h2><div class="ps-small">\n' + ''.join('      ' + k for k in cards) + '    </div></section>\n'


def soon(accent, pattern, icon, words=''):
    return f'<div class="g-grid"><div class="g-item is-wide" data-g-accent="{accent}"><div class="g-cover ps-hero">{pat(pattern)}{icons(icon)}</div><p class="g-title"><b>Coming soon</b>{f" <span class={chr(34)}g-by{chr(34)}>{words}</span>" if words else ""}</p></div></div>'


NOSCRIPT = '<noscript><p class="ps-notice">This page needs JavaScript.</p></noscript>'


CATALOG = json.load(open(os.path.join(ROOT, 'src/minecraft/catalog/catalog.json'), encoding='utf-8'))   # the finished designs, by src/minecraft/catalog/make.mjs
VIEWS = {'pets': [('pets', 'Wolf pets'), ('cats', 'Cats')]}   # a maker with more than one list: the name on each one's switch


def pick(it, folder, height, lazy):
    more = ''.join(f' data-{a}="{it[k]}"' for a, k in (('g', 'g'), ('coat', 'coat')) if k in it)
    wait = ' loading="lazy"' if lazy else ''
    return f'<a class="ps-pick" href="?start={it["id"]}" data-pick="{it["id"]}"{more}><img src="{folder}{it["id"]}.webp" width="320" height="{height}" alt=""{wait} decoding="async"><b>{esc(it["name"])}</b></a>'


def catalog(m):
    """the finished designs people pick from first (the owner's call): the maker opens on the one they pick. static/pack-shack/catalog.js runs it"""
    views = VIEWS.get(m['id'], [(m['id'], '')])
    b = f'    <div class="ps-cat" id="catalog">\n      <div class="ps-cat-top"><p class="ps-cat-say">Pick one to start with. Then make it yours.</p><a class="g-btn g-btn--sm" href="?make" data-resume hidden>Carry on with my last one{ic("arrow_right")}</a></div>\n'
    if len(views) > 1:
        b += '      <div class="g-seg ps-cat-views">' + ''.join(f'<button type="button" data-view="{k}" aria-pressed="{"true" if i == 0 else "false"}">{n}</button>' for i, (k, n) in enumerate(views)) + '</div>\n'
    for i, (k, _) in enumerate(views):
        l, folder = CATALOG[k], f'/static/pack-shack/catalog/{k}/'
        b += f'      <div class="ps-cat-list" data-list="{k}"{" hidden" if i else ""}>\n'
        if l['groups']:
            b += '        <div class="ps-chips ps-cat-groups" role="group" aria-label="Show">' + ''.join(f'<button type="button" class="g-pill {"g-pill--line" if g else "g-pill--solid"}" data-group="{g}" aria-pressed="{"false" if g else "true"}">{n}</button>' for g, n in [('', 'All')] + l['groups']) + '</div>\n'
        b += f'        <div class="ps-picks{" is-tall" if k == "tools" else ""}">\n' + ''.join(
            '          ' + pick(it, folder, 320 if k == 'tools' else 280, lazy=i or n > 5) + '\n' for n, it in enumerate(l['items'])) + '        </div>\n      </div>\n'
    return b + '    </div>\n'


def maker(d, c, m):
    first = m['id'] in CATALOG and m['ready']
    b = f'  <div class="s-col s-top{" ps-maker has-editor" if m.get("editor") else ""}" data-g-accent="{c["accent"]}">\n' + crumbs(c)
    b += (f'    <div class="ps-maker-top"><h1 class="g-h1 ps-maker-h">{m["name"]}</h1><a class="g-btn g-btn--sm ps-again" href="./" data-again-pick>{ic("arrow_left")}Pick another</a></div>\n' if first else f'    <h1 class="g-h1 ps-maker-h">{m["name"]}</h1>\n')
    if first: b += catalog(m)
    b += f'    <div id="bench">{NOSCRIPT if m["ready"] else soon(c["accent"], c["pattern"], m["icon"], pieces(m) if len(m["pieces"]) > 1 else "")}</div>\n'
    # the other makers of this category, then the other categories
    more = [k for o in c['shown'] if o is not m for k in maker_cards(c, o, 3, True)] + [category_card(d, o, h=3) for o in d['shown'] if o is not c]
    if more: b += also(more)
    return b + ('' if m['ready'] else FOLLOW) + '  </div>\n'


def finish(d):
    return '  <div class="s-col s-top" data-g-accent="orange">\n' + crumbs() + '    <h1 class="g-h1 ps-maker-h">Finish your pack</h1>\n' + \
        f'    <div id="finish">{NOSCRIPT if d["ready"] else soon("orange", "iso", ["backpack"])}</div>\n  </div>\n'


def done(d):
    return f'  <div class="s-col s-top" data-g-accent="orange">\n    <div id="done">{NOSCRIPT}</div>\n' + FOLLOW + '  </div>\n'


def pages():
    """every page: file, address, title, description, whether search may list it, its body. seo_head.py reads this too."""
    d, P = data(), []

    def add(path, kind, body, ready, title, desc, trail=(), scripts=(), attrs='', keep_out=False, to=''):   # to: nothing to see here now, go there
        t = title + ' · Grug Digital' if kind == 'front' else title + ' · Pack Shack'
        P.append(dict(path=path, file='pack-shack/' + path + 'index.html', url=SITE + HOME + path, kind=kind, body=body, index=ready and not keep_out, ready=ready,
                      title=t if ready or keep_out else t.replace(' · ', ' (coming soon) · ', 1), desc=desc if ready or keep_out else 'Coming soon. ' + desc, trail=trail, scripts=scripts, attrs=attrs, to=to))
    top = ('Pack Shack', SITE + HOME)
    add('', 'front', front(d), d['ready'], *WORDS['front'], trail=[top])
    for c in d['cats']:
        ct, home = (c['name'], f'{SITE}{HOME}{c["slug"]}/'), f'{HOME}{c["slug"]}/'
        near = HOME if not c['shown'] else f'{home}{c["shown"][0]["slug"]}/' if alone(c) else home   # the nearest page that works
        to = '' if near == home else near
        add(c['slug'] + '/', 'category', '' if to else category(d, c), c['ready'] and not to, *WORDS[c['id']], trail=[top, ct], to=to)
        for m in c['makers']:
            p, on = f'{c["slug"]}/{m["slug"]}/', m in c['shown']
            add(p, 'maker', maker(d, c, m) if on else '', m['ready'], *WORDS[m['id']], trail=[top] + ([] if alone(c) else [ct]) + [(m['name'], SITE + HOME + p)], attrs=f' data-maker="{m["id"]}"', scripts=((['catalog/tools.js'] if m['id'] == 'tools' else []) + ['catalog.js']) if on and m['ready'] and m['id'] in CATALOG else (), to='' if on else near)
    # a visitor's own pack: never in search
    add('finish/', 'finish', finish(d), d['ready'], 'Finish your pack', 'Your resource pack: name it and download it.', scripts=['codes.js', 'license-table.js'], keep_out=True)
    add('done/', 'done', done(d), d['ready'], 'Pack ready', 'Your resource pack is ready.', keep_out=True)
    return P


def seo_pages(kw):
    """for src/seo/seo_head.py: the share cards, the structured data, and the sitemap for the pages that are ready"""
    out = []
    for p in pages():
        if p['to']: continue
        g = [{'@type': 'CollectionPage' if p['kind'] in ('front', 'category') else 'WebPage', 'url': p['url'], 'name': p['title'], 'description': p['desc'], 'isPartOf': {'@id': SITE + '/#site'}, 'publisher': {'@id': SITE + '/#org'}}]
        if p['kind'] == 'maker' and p['ready']:
            g.append({'@type': 'WebApplication', 'name': p['title'].split(' · ')[0], 'url': p['url'], 'description': p['desc'], 'applicationCategory': 'DesignApplication', 'operatingSystem': 'Any (web browser)',
                      'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'USD'}, 'publisher': {'@id': SITE + '/#org'}})
        if len(p['trail']) > 1:
            g.append({'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u} for i, (n, u) in enumerate(p['trail'])]})
        out.append(dict(file=p['file'], url=p['url'], title=None, desc=None, graph=g, images=[], nositemap=not p['index'], lastmod=DATE, **kw))
    return out


# before the first paint: hide the catalog when the address says the maker is wanted (or might be: catalog.js decides)
MAKING = '<script>if(/[?&](start|make)(=|&|$)/.test(location.search)||location.hash)document.documentElement.classList.add("ps-making")</script>\n'


def forward(p):
    """the page of something that isn't on show: whoever has its address lands on the nearest page that works"""
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Pack Shack · Grug Digital</title>
<!-- written by src/minecraft/pack_shack.py. This page comes back by itself: see SHOW_SOON in static/pack-shack/data.js -->
<link rel="canonical" href="{SITE}{p['to']}">
<meta http-equiv="refresh" content="0;url={p['to']}">
<meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body><p><a href="{p['to']}">Pack Shack</a></p></body>
</html>
"""


def write():
    d, foot = data(), footer()
    P = pages()
    for p in P:
        base = '/static/pack-shack/'
        s = f"""<!DOCTYPE html>
<html lang="en" data-g-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(p['title'])}</title>
<!-- this page is written by src/minecraft/pack_shack.py: change it there, don't edit by hand -->
<meta name="description" content="{esc(p['desc'])}">
<link rel="icon" href="/favicon.png">
<link rel="canonical" href="{p['url']}">
{'' if p['index'] else '<meta name="robots" content="noindex">' + chr(10)}<meta name="theme-color" content="#EFEFEF">
<link rel="stylesheet" href="/static/grug/grug.css">
<link rel="stylesheet" href="/static/grug/menu.css">
<link rel="stylesheet" href="/static/grug/jub.css">
<link rel="stylesheet" href="/static/grug/site.css">
<link rel="stylesheet" href="{base}shack.css">
{MAKING if 'catalog.js' in p['scripts'] else ''}<script src="/static/grug/grug.js" defer></script>
<script src="/static/grug/menu.js" defer></script>
<script src="/static/grug/jub.js" defer></script>
<script src="{base}data.js" defer></script>
{''.join(f'<script src="{base}{x}" defer></script>{chr(10)}' for x in p['scripts'])}<script src="{base}shack.js" defer></script>
</head>
<body class="g-root">
{nav(d)}

<main data-page="{p['kind']}"{p['attrs']}>
{p['body']}  <div class="ps-jub" data-gj-host></div>
</main>
{foot}
</body>
</html>
"""
        if p['to']: s = forward(p)
        f = os.path.join(ROOT, p['file'])
        os.makedirs(os.path.dirname(f), exist_ok=True)
        open(f, 'w', encoding='utf-8').write(s)
    print(len([p for p in P if not p['to']]), 'Pack Shack pages,', len([p for p in P if p['to']]), 'old addresses sent on')


if __name__ == '__main__':
    write()
    sys.path.insert(0, os.path.join(ROOT, 'src', 'seo'))
    import seo_head as S
    P = S.build_pages(S.games())
    for p in P:
        if p.get('file', '').startswith('pack-shack/'): S.write_page(p)
    S.sitemap(P)
