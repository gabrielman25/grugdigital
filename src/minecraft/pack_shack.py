#!/usr/bin/env python3
"""Writes the Pack Shack pages (/pack-shack/ and everything under it).

    python3 src/minecraft/pack_shack.py

The categories, the makers and the ready switches come from static/pack-shack/data.js (read with node); the words search
engines and shared links show are WORDS below. It then runs the search tags (src/seo/seo_head.py) for these pages and the
sitemap. A page stays out of search until it works. Read src/minecraft/PACK-SHACK.md first.
"""
import colorsys, functools, glob, hashlib, html, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = 'https://grugdigital.com'
HOME = '/pack-shack/'
DATE = '2026-12-24'   # the sitemap's date for these pages: change it when they change
NOTICE = 'Not an official Minecraft product: not approved by or associated with Mojang or Microsoft.'

# id: (title, description). Minecraft's usage rules: its name says what a thing is for, it is never the name itself.
WORDS = {
    'front': ('Pack Shack: make your own resource pack for Minecraft', 'Make a resource pack for Minecraft in your browser. Make swords, tools, guns, bows, shields, armor, 3D headpieces, totems, flint and steel, beds, compasses, clocks, paintings, shulker boxes, pets, horses, wolf armor and horse armor, change them in 3D and download one free pack for Java.'),
    'held': ('Sword and tool makers for Minecraft packs', 'Make your own swords, pickaxes, axes, shovels, maces and hoes for a Minecraft resource pack, then add them to your pack. Free, in your browser.'),
    'shield': ('Shield makers for Minecraft packs', 'Make your own shield for a Minecraft resource pack, then add it to your pack. Free, in your browser.'),
    'weapon': ('Gun and bow makers for Minecraft packs', 'Make your own gun, bow and crossbow for a Minecraft resource pack, then add them to your pack. Free, in your browser.'),
    'wand': ('Flint and steel makers for Minecraft packs', 'Make your own flint and steel for a Minecraft resource pack, then add it to your pack. Free, in your browser.'),
    'clock': ('Totem, compass and clock makers for Minecraft packs', 'Make your own totem of undying, compass and clock for a Minecraft resource pack, then add them to your pack. Free, in your browser.'),
    'worn': ('Armor and carved pumpkin makers for Minecraft packs', 'Make your own armor and carved pumpkin view for a Minecraft resource pack, then add them to your pack. Free, in your browser.'),
    'headpiece': ('Headpiece makers for Minecraft packs', 'Make your own 3D headpiece for a Minecraft resource pack, then add it to your pack. Free, in your browser.'),
    'animals': ('Pet, horse and animal armor makers for Minecraft packs', 'Turn your pet wolf into a tiger, a red panda or 24 other animals, make cats, horses, wolf armor and horse armor, and add them to your own Minecraft resource pack. Free, in your browser.'),
    'home': ('Bed, painting and shulker box makers for Minecraft packs', 'Make your own 3D beds, paintings and shulker boxes for a Minecraft resource pack, then add them to your pack. Free, in your browser.'),
    'sound': ('Music disc and game sound makers for Minecraft packs', 'Make your own music discs and game sounds for a Minecraft resource pack, then add them to your pack. Free, in your browser.'),
    'tools': ('Custom sword and tool maker for Minecraft', 'Make a custom sword, pickaxe, axe, shovel, mace or hoe for Minecraft Java 1.20.1. Pick one of 76 designs, change it in 3D and add it to your own free resource pack.'),
    'shields': ('Custom shield maker for Minecraft', 'Make a custom shield for Minecraft Java: classic, police and SWAT, or road signs and scrap. Pick a finished one, change it in 3D, see it on your own skin and add it to your own free resource pack.'),
    'weapons': ('Custom gun and bow maker for Minecraft', 'Turn the bow and the crossbow in Minecraft Java into guns, bows and crossbows of your own: revolvers, muskets, blasters, rocket launchers, dragon guns and more, and every one loads in the game. Pick a finished one, change it in 3D, see it on your own skin and add it to your own free resource pack.'),
    'wands': ('Custom flint and steel maker for Minecraft', 'Your own flint and steel, in place of the one in Minecraft Java: dragon claws, phoenixes, lanterns, candles and burning skulls, with fire that moves, in any color. Pick a finished one, change it in 3D, see it on your own skin and add it to your own free resource pack.'),
    'compasses': ('Custom compass and clock maker for Minecraft', 'Your own 3D compass and clock for Minecraft Java, with a needle and a sun that turn: a GPS phone, a goldfish bowl, a rune sword, a cuckoo clock, a sleepy cat, a small world and 43 more kinds. Pick a finished one, change it in 3D, turn it by hand and add it to your own free resource pack.'),
    'headpieces': ('Custom 3D headpiece maker for Minecraft', 'Turn the carved pumpkin in Minecraft Java into a 3D headpiece you wear: knight helmets, samurai, dragons, crowns, space helmets, animal hoods and more. Pick a finished one, change it in 3D, see it on your own skin and add it to your own free resource pack.'),
    'totem': ('Custom totem maker for Minecraft', 'Turn your own character into the totem of undying in Minecraft Java: as it is, or as a golden idol, a snow globe, a bobblehead, an angel, a chess king and 20 more. Pick a finished one, pose it, choose how you hold it, see it save you and add it to your own free resource pack.'),
    'spyglass': ('Custom spyglass maker for Minecraft', 'Make a custom spyglass for Minecraft and add it to your own resource pack. Free, in your browser.'),
    'armor': ('Custom armor and armor trim maker for Minecraft', 'Make custom armor for Minecraft Java: knights, samurai, wizards, space marines and more, from leather to netherite, and your own armor trims. Pick a finished set, change it in 3D, see it on your own skin and add it to your own free resource pack.'),
    'pumpkin': ('Custom carved pumpkin view maker for Minecraft', 'Change what you see through a carved pumpkin in Minecraft and add it to your own resource pack. Free, in your browser.'),
    'pets': ('Custom pet maker for Minecraft', 'Turn your pet wolf in Minecraft Java into a tiger, a fox, an axolotl or 23 other animals, plain or in magma, frost, galaxy and ten more elements. Change it in 3D, add accessories and new cries, make cats, and add them to your own free resource pack.'),
    'wolf-armor': ('Custom wolf armor maker for Minecraft', 'Make custom wolf armor for Minecraft Java 1.20.5: eight designs in ten colors. See it on your pet in 3D and add it to your own free resource pack.'),
    'horses': ('Custom horse maker for Minecraft', 'Make your own horses for Minecraft Java: galaxy, lava, rainbow, zebra, skeleton or a real coat, with manes, tails, eyes, foals, donkeys and mules. Pick a finished one, change it in 3D and add it to your own free resource pack.'),
    'horse-armor': ('Custom horse armor maker for Minecraft', 'Make custom leather, iron, gold and diamond horse armor for Minecraft Java: knights, dragons, samurai, robots, leaves, lava and more, in 20 colors. Pick a finished one, change it in 3D and add it to your own free resource pack.'),
    'paintings': ('Custom painting maker for Minecraft', 'Put your own pictures on the paintings in Minecraft Java. Upload one or pick a landscape, a portrait or a still life, choose the size, make a frame, see it on a wall and add it to your own free resource pack.'),
    'beds': ('Custom 3D bed maker for Minecraft', 'Make custom 3D beds for Minecraft Java: castles, candy, pirate ships, tents, four-posters and more, with your own blankets and pillows. Pick a finished one, change it in 3D, choose which bed colors it replaces and add it to your own free resource pack.'),
    'shulkers': ('Custom shulker box maker for Minecraft', 'Make custom shulker boxes for Minecraft Java: treasure chests, barrels, crates, suitcases, radios, cakes, presents and more. Pick one of 800, change it in 3D with its lid open, give each color its own and add them to your own free resource pack.'),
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


def nav(d, m=None):
    """m: a maker with a catalog. Its bar has the name and the search, as the asset studio's has"""
    find = f"""  <a class="ps-here" href="{HOME}">Pack Shack</a>
  <form class="ps-search" role="search">{ic("magnifying_glass")}<input type="search" placeholder="{SEARCH[m]}" aria-label="{SEARCH[m]}" autocomplete="off" enterkeyhint="search"><button class="g-btn g-btn--brand">Search</button></form>
""" if m in CATALOG else ''
    return f"""<nav class="g-nav" aria-label="Grug Digital">
  <a href="/" aria-label="Grug Digital home"><span data-g-logo="lockup"></span></a>
{find}  <div class="g-nav-links">
    <button class="g-btn g-btn--sm ps-mine" type="button" data-open-pack aria-haspopup="dialog"{'' if d['ready'] else ' hidden'}><i data-g-icon="backpack"></i><span class="ps-mine-word">My pack</span><b class="g-num" data-count>0</b></button>
    <a class="g-btn g-btn--primary g-btn--sm" data-g-accent="purple" href="/gold/"><i data-g-icon="gem"></i>Gold</a>
    <button class="gm-open" type="button" aria-label="Menu" aria-expanded="false" aria-controls="gmenu"><span></span><span></span><span></span></button>
  </div>
</nav>"""


def fresh(f):
    """a file's address with a mark that changes when the file does, so a browser never puts a new page together with the styles it kept from the
    last visit. The license's two files keep their plain address: other pages share them"""
    return f if f in ('codes.js', 'license-table.js') else f + '?v=' + hashlib.sha1(open(os.path.join(ROOT, 'static/pack-shack', f), 'rb').read()).hexdigest()[:8]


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
    b += f'    <div class="g-grid{" g-grid--3" if len(d["shown"]) == 3 or len(d["shown"]) > 4 else ""} ps-doors{f" ps-doors--{len(d['shown'])}" if len(d["shown"]) in (7, 8, 9) else ""} s-gap">\n'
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
VIEWS = {'pets': [('pets', 'Wolf pets'), ('cats', 'Cats')], 'armor': [('armor', 'Armor'), ('trims', 'Armor trims')], 'compasses': [('compasses', 'Compasses'), ('clocks', 'Clocks')]}   # a maker with more than one list: the name of each


DOTS = {'red': '#d3202c', 'orange': '#f07a1c', 'yellow': '#f8cf30', 'green': '#3fa34a', 'teal': '#25b3a6', 'blue': '#2f62e0', 'purple': '#7a35d8', 'pink': '#ff7fbd', 'brown': '#83502b', 'white': '#f8f8f6', 'gray': '#8c8f94', 'black': '#232124'}   # the asset studio's
STYLES = {'tools': 'Styles', 'shields': 'Styles', 'armor': 'Materials', 'wands': 'Handles', 'weapons': 'Replaces', 'compasses': 'Kinds', 'clocks': 'Kinds', 'headpieces': 'Made of', 'paintings': 'Themes', 'totem': 'Themes', 'shulkers': 'Made of', 'beds': 'Frames'}   # the second filter's name. The others': Patterns
SORTS = [('', 'Featured'), ('az', 'A to Z'), ('color', 'Color')]
SEARCH = {'tools': 'Search for tools or tags', 'shields': 'Search for shields or tags', 'pets': 'Search for animals or tags', 'wolf-armor': 'Search for armor or tags', 'horses': 'Search for horses or tags', 'horse-armor': 'Search for horse armor or tags', 'armor': 'Search for armor or tags', 'wands': 'Search for flint and steel', 'weapons': 'Search for guns, bows or tags', 'headpieces': 'Search for headpieces or tags', 'totem': 'Search for totems or tags', 'compasses': 'Search for compasses or clocks', 'paintings': 'Search for paintings or tags', 'shulkers': 'Search for shulker boxes or tags', 'beds': 'Search for beds or tags'}
KIT = open(os.path.join(ROOT, 'src/brand/GrugDigital-BrandKit-v3.html'), encoding='utf-8').read()


def svg(n):
    """a brand kit icon that only the catalogs use, drawn straight into the page (grug.js holds the ones the whole site uses)"""
    return '<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true">' + json.loads(re.search(r'"' + n + r'":(\["(?:[^"\\]|\\.)*")', KIT).group(1) + ']')[0] + '</svg>'


# The card colors and the rule that hands them out are the asset studio's (asset-studio/studio.js, bold()), so both stores look alike. catalog.js has the same rule for a filtered list
CARDS = ['#9BE338', '#FFC833', '#4FD8C4', '#FF8FC2', '#2F4BE0', '#6C00FF', '#EF5023', '#2C7D46', '#F4E6C8', '#BFD9F2']
HELD = ('tools', 'shields')   # the lists whose things somebody holds, a picture of its own in the card's color
FRESH = {'pets': 'pets', 'armor': 'armor', 'trims': 'armor', 'wands': 'wands', 'headpieces': 'headpieces', 'weapons': 'weapons', 'horses': 'horses', 'horse-armor': 'horse-armor', 'shulkers': 'shulkers', 'beds': 'beds', 'compasses': 'compasses', 'clocks': 'compasses', 'totem': 'totem'}   # the lists without an end: after the finished ones, the maker's fresh.js makes new ones for as long as somebody scrolls (catalog.js)
WHO = dict(zip(CARDS, ['#3FA02A', '#F28A1C', '#1B94A6', '#D8408E', '#8CA0FF', '#B388FF', '#FFB04D', '#86C95B', '#DDA668', '#6D9EE0']))   # the one color of whoever holds the tool, on each of them (the same in catalog.js)

# some cards stand in a landscape (the owner's call, December 24, 2026): { list: { id: [place, its average color] } }, the picture is static/pack-shack/land/<list>/<id>.webp. And whoever holds the thing there
LAND = json.load(open(os.path.join(ROOT, 'src/minecraft/catalog/land.json'), encoding='utf-8')) if os.path.exists(os.path.join(ROOT, 'src/minecraft/catalog/land.json')) else {}
LAND_WHO = {'forest': '#FFC833', 'valley': '#FF8A3D', 'cliffs': '#1B94A6', 'peaks': '#2F6BE0', 'autumn': '#FFE08A', 'mesas': '#1FA89A', 'lava': '#FF7A2F', 'moonwood': '#9BE338', 'crystals': '#FF8FC2'}


def hsl(h):
    h, l, s = colorsys.rgb_to_hls(*(int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)))
    return h * 360, s * 100, l * 100


def scatter(t):
    e = 2166136261
    for c in t: e = ((e ^ ord(c)) * 16777619) & 0xffffffff
    for n, k in ((16, 2246822507), (13, 3266489909)): e = ((e ^ e >> n) * k) & 0xffffffff
    return e ^ e >> 16


def card_colors(items, k):
    """one for each item, in the order they are on the page: the one that stands out from the item, and never one of the three before it, so a row of four has four
    colors (the studio looks back one card: its props are brighter than fur and steel, and vary more by themselves)"""
    last, out = [], []
    for it in items:
        if it['id'] in LAND.get(k, {}): out.append(''); continue   # it has a landscape
        h, s, l = hsl(it['hex'])
        def score(a):
            q = hsl(CARDS[a])
            return min(1, abs((q[0] - h + 540) % 360 - 180) / 90) * min(1, s / 40) + abs(q[2] - l) / 70 + scatter(f'{k}{it["id"]}{a}') % 100 / 95
        best = max((a for a in range(len(CARDS)) if a not in last), key=score); last = [*last, best][-3:]; out.append(CARDS[best])
    return out


def featured(l):
    """one of each type in turn, so the first rows show what there is"""
    if not l['groups']: return l['items']
    rows = [[it for it in l['items'] if it['g'] == g] for g, _ in l['groups']]
    return [r[i] for i in range(max(map(len, rows))) for r in rows if i < len(r)]


@functools.lru_cache(None)
def mark(k):
    """the same, for a list's pictures: they are made together, and a tool and whoever holds it must be of the same making"""
    h = hashlib.sha1()
    for f in sorted(glob.glob(os.path.join(ROOT, 'static/pack-shack/catalog', k, '**/*.webp'), recursive=True)): h.update(open(f, 'rb').read())
    return '?v=' + h.hexdigest()[:8]


def land_pic(k, i):
    f = f'static/pack-shack/land/{k}/{i}.webp'
    return f'<img class="ps-land" src="/{f}?v={hashlib.sha1(open(os.path.join(ROOT, f), "rb").read()).hexdigest()[:8]}" width="400" height="320" alt="" loading="lazy" decoding="async">'


def pick(it, color, k, lines, lazy):
    more = ''.join(f' data-{a}="{v}"' for a, v in (('g', it.get('g')), ('coat', it.get('coat')), ('tags', ' '.join(it.get('tags', []))), ('colors', ' '.join(it['colors'])), ('hex', it['hex'])) if v)
    src, who, land = f'/static/pack-shack/catalog/{k}/', '', LAND.get(k, {}).get(it['id'])
    if land: color = land[1]
    if k in HELD: who = f';--m:{LAND_WHO[land[0]] if land else WHO[color]}' + ('' if lazy else f';--f:url({src}figure/{it["id"]}.webp{mark(k)})')   # who holds it is a mask of its own; catalog.js fetches the ones further down
    pic = f'<img src="{src}{it["id"]}.webp{mark(k)}" width="400" height="320" alt=""{" loading=" + chr(34) + "lazy" + chr(34) if lazy else ""} decoding="async">'
    if land: pic = land_pic(k, it['id']) + (pic if k in HELD else '')   # behind the thing somebody holds. An animal stands in it, so there it is the whole picture
    return f'<a class="ps-pick" href="?start={it["id"]}" data-pick="{it["id"]}"{more}><span class="ps-pic" style="--c:{color}{who}">{pic}</span><b>{esc(it["name"])}</b>' + ''.join(f'<small>{x}</small>' for x in lines if x) + '</a>'


def filters(k, l):
    """the left side: what a list can be narrowed down by. Only what its items really have"""
    fold = lambda n, inside: f'<details open><summary>{svg("arrow_down")}{n}</summary>{inside}</details>'
    row = lambda f, v, n: f'<button type="button" class="ps-row-f" data-filter="{f}" data-value="{v}" aria-pressed="false">{ic("tag")}<span>{n}</span></button>'
    has = {c for it in l['items'] for c in it['colors']}
    b = fold('Types', ''.join(row('type', g, n) for g, n in l['groups'])) if l['groups'] else ''
    if l.get('elements'): b += fold('Elements', ''.join(row('element', e, n) for e, n in l['elements']))
    b += fold(STYLES.get(k, 'Patterns'), ''.join(row('style', t, n) for t, n in l['styles'] if any(t in it.get('tags', []) for it in l['items'])))
    return b + fold('Colors', '<div class="ps-dots">' + ''.join(f'<button type="button" data-filter="color" data-value="{c}" aria-pressed="false" aria-label="{c.capitalize()}" title="{c.capitalize()}"><i style="--c:{h}"></i></button>' for c, h in DOTS.items() if c in has) + '</div>')


def lists(d):
    """every catalog there is, for the menu in the title: (list, its name, its address)"""
    return [(k, n or m['name'], f'{HOME}{c["slug"]}/{m["slug"]}/' + ('' if k == m['id'] else '#all-' + k)) for c in d['shown'] for m in c['makers'] if m['id'] in CATALOG and m['ready'] for k, n in VIEWS.get(m['id'], [(m['id'], '')])]


def store_title(d, k, here, first):
    """"Top [Swords and tools]", with the other catalogs in a menu behind it. The page's heading is the first list's"""
    h = 'h1' if first else 'p'
    return f'<details class="ps-types"><summary><{h} class="ps-top-h"{"" if first else " role=" + chr(34) + "heading" + chr(34) + " aria-level=" + chr(34) + "1" + chr(34)}>Top <span>{next(n for x, n, _ in lists(d) if x == k)}{svg("arrow_down")}</span></{h}></summary><nav aria-label="Other catalogs">' + ''.join(
        f'<a href="{u}"' + (f' data-view="{x}"' if x in here else '') + (' aria-current="true"' if x == k else '') + f'>{n}</a>' for x, n, u in lists(d)) + '</nav></details>'


def twin(k, views):
    """compasses and clocks are two halves of one maker: a button from each to the other, beside the title, or nobody would look for the clocks in the title's menu"""
    return ''.join(f'<a class="g-btn g-btn--sm" href="#all-{x}" data-view="{x}">{ic("clock" if x == "clocks" else "globe")}{n}</a>' for x, n in views if x != k) if k in ('compasses', 'clocks') else ''


# a first card for what isn't there yet: a picture of the visitor's own. catalog.js hands it to the maker, and it never leaves the browser
YOURS = {'paintings': f'            <button type="button" class="ps-pick ps-yours" data-yours><span class="ps-pic">{ic("folder_open")}</span><b>Your own picture</b><small>Pick, drop or paste one</small></button>\n'}


def catalog(d, m):
    """the finished designs people pick from first (the owner's call), laid out like the asset studio's store, which is laid out like itch.io:
    filters on the left, the title with a menu, sorting, tags, the grid. The maker opens on the one they pick. static/pack-shack/catalog.js runs it"""
    views = VIEWS.get(m['id'], [(m['id'], '')]); here = [k for k, _ in views]
    b = '    <div class="ps-cat" id="catalog">\n'
    for i, k in enumerate(here):
        l = CATALOG[k]; items = featured(l); types, styles = dict(l['groups']), dict(l.get('elements', []) + l['styles'])
        tag = lambda t: styles.get(t) or t.replace('-', ' ').capitalize()
        chip = lambda t: f'<button type="button" data-filter="tag" data-value="{t}" aria-pressed="false">{tag(t)}</button>'
        b += f'      <div class="ps-store" data-list="{k}"{f' data-fresh="/static/pack-shack/{FRESH[k]}/fresh.js"' if k in FRESH else ""}{" hidden" if i else ""}>\n        <aside class="ps-side" id="filters-{k}" aria-label="Filter results"><div><h2>Filter results</h2>{filters(k, l)}<button type="button" class="g-btn g-btn--primary ps-side-done" data-fold>Show <span data-count>{len(items)}</span></button></div></aside>\n        <div class="ps-results">\n'
        b += f'          <div class="ps-top">{store_title(d, k, here, not i)}<span class="ps-count" aria-live="polite">(<span data-count>{len(items)}</span> <span data-word>results</span>)</span>{twin(k, views)}<a class="g-btn g-btn--sm" href="?make" data-resume hidden>Carry on with my last one{ic("arrow_right")}</a></div>\n'
        b += f'          <div class="ps-sortbar"><button type="button" class="ps-fold" data-fold aria-expanded="false" aria-controls="filters-{k}">{svg("filter")}Filter<span data-on></span></button>{svg("list_unordered")}<span class="ps-by">Sort by</span><div class="ps-sorts" role="group" aria-label="Sort by">' + ''.join(f'<button type="button" data-sort="{v}" aria-pressed="{"false" if v else "true"}">{n}</button>' for v, n in SORTS) + f'</div><button type="button" class="ps-mix" data-sort="mix" aria-pressed="false">{svg("dice")}Shuffle</button></div>\n'
        b += f'          <div class="ps-tagbar">{ic("tag")}<div class="ps-tagpick"><input type="text" placeholder="Select a tag..." aria-label="Select a tag, or type one" autocomplete="off" enterkeyhint="done">{svg("arrow_down")}<div class="ps-taglist" role="group" aria-label="All tags" hidden>' + ''.join(map(chip, sorted({t for it in l['items'] for t in it.get('tags', [])}, key=tag))) + '</div></div><div class="ps-tags" role="group" aria-label="Tags">' + ''.join(map(chip, l['suggest'])) + '</div><button type="button" class="ps-all" data-all-tags>View all tags</button></div>\n'
        b += f'          <div class="ps-on" hidden></div>\n          <div class="ps-picks{" is-tools" if k in HELD else ""}">\n' + YOURS.get(k, '') + ''.join(
            '            ' + pick(it, col, k, [it.get('by') or ', '.join([styles[t] for t in it.get('tags', []) if t in styles][:3] or [tag(t) for t in it.get('tags', [])[:2]]), types.get(it.get('g'), 'Cats')], lazy=i or n > 9) + '\n' for n, (it, col) in enumerate(zip(items, card_colors(items, k))))
        b += '          </div>\n          <div class="ps-none" hidden><p>Nothing like that yet.</p><button type="button" class="g-btn g-btn--primary" data-clear>Show everything</button></div>\n        </div>\n      </div>\n'
    return b + '    </div>\n'


def maker(d, c, m):
    first = m['id'] in CATALOG and m['ready']
    b = f'  <div class="s-col s-top{" ps-maker has-editor" if m.get("editor") else ""}" data-g-accent="{c["accent"]}">\n' + crumbs(c)
    b += (f'    <div class="ps-maker-top"><p class="g-h1 ps-maker-h">{m["name"]}</p><a class="g-btn g-btn--sm ps-again" href="./" data-again-pick>{ic("arrow_left")}Pick another</a></div>\n' if first else f'    <h1 class="g-h1 ps-maker-h">{m["name"]}</h1>\n')
    if first: b += catalog(d, m)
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
                      title=t if ready or keep_out else t.replace(' · ', ' (coming soon) · ', 1), desc=desc if ready or keep_out else 'Coming soon. ' + desc, trail=trail, scripts=scripts, attrs=attrs, to=to, store=path.count('/') and re.search(r'data-maker="([^"]+)"', attrs).group(1) if 'catalog.js' in scripts else ''))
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


MOVED = {'held-items/totem/': HOME + 'clocks/totem-maker/'}   # an address from before its maker worked, when it was going to be under Held items

# before the first paint: hide the catalog when the address says the maker is wanted (or might be: catalog.js decides)
MAKING = '<script>if(/[?&](start|make)(=|&|$)/.test(location.search)||location.hash)document.documentElement.classList.add("ps-making")</script>\n'


# before the first paint too: a maker or the finish page inside the site's one store (/store/), which has the bar, the way back and the footer itself. The rest is in shack.js
IN_STORE = '<script>try{if(parent!==window&&/[?&]in=store(&|$)/.test(location.search)&&parent.location.origin===location.origin)document.documentElement.classList.add("in-store")}catch(e){}</script>\n'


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


OWN_SCREEN = ('shields', 'weapons', 'armor', 'wands', 'compasses', 'headpieces', 'paintings', 'horses', 'horse-armor', 'shulkers', 'beds', 'totem')   # a maker's page never scrolls: still.js and still.css see to that, unless the maker brings a one-screen layout of its own


def write():
    d, foot = data(), footer()
    P = pages()
    for p in P:
        base, one = '/static/pack-shack/', p['store'] and p['store'] not in OWN_SCREEN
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
<link rel="stylesheet" href="{base}{fresh('shack.css')}">
{f'<link rel="stylesheet" href="{base}{fresh("still.css")}">{chr(10)}' if one else ''}{MAKING if 'catalog.js' in p['scripts'] else ''}{IN_STORE if p['kind'] in ('maker', 'finish', 'done') else ''}<script src="/static/grug/grug.js" defer></script>
<script src="/static/grug/menu.js" defer></script>
<script src="/static/grug/jub.js" defer></script>
<script src="{base}{fresh('data.js')}" defer></script>
{''.join(f'<script src="{base}{fresh(x)}" defer></script>{chr(10)}' for x in p['scripts'])}{f'<script src="{base}{fresh("still.js")}" defer></script>{chr(10)}' if one else ''}<script src="{base}{fresh('shack.js')}" defer></script>
</head>
<body class="g-root{" ps-storefront" if p["store"] else ""}">
{nav(d, p['store'])}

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
    for path, to in MOVED.items(): open(os.path.join(ROOT, 'pack-shack', path, 'index.html'), 'w', encoding='utf-8').write(forward({'to': to}))
    print(len([p for p in P if not p['to']]), 'Pack Shack pages,', len([p for p in P if p['to']]), 'old addresses sent on')


if __name__ == '__main__':
    write()
    subprocess.run([sys.executable, os.path.join(ROOT, 'src/minecraft/store_feed.py')], check=True)   # static/pack-shack/store.json: the same makers, for the store
    sys.path.insert(0, os.path.join(ROOT, 'src', 'seo'))
    import seo_head as S
    P = S.build_pages(S.games())
    for p in P:
        if p.get('file', '').startswith('pack-shack/'): S.write_page(p)
    S.sitemap(P)
