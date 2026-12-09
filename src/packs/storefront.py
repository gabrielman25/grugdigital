#!/usr/bin/env python3
"""Writes the pack cards into the HTML of the storefront's pack grids, so the packs are on the page before any script runs.

    python3 src/packs/storefront.py

/packs/ (<div data-packs="all">) and the home page (<div data-packs="4">) fill their grids from /api/itch-assets with
static/grug/site.js. Search engines that run scripts see the cards that way, but most AI crawlers (ChatGPT search's
among them) read only the HTML the server sends, and found an empty grid. This script puts the same cards, built the
same way as card() in site.js, into those divs from static/itch-assets.json; site.js then replaces them with the live
list as before. Re-run it after refreshing static/itch-assets.json (src/itch/snapshot.mjs), and keep the card markup in
step with card() in site.js.
"""
import html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
e = lambda s: html.escape(str(s if s is not None else ''), quote=True)
# the same table as CATS in static/grug/site.js
CATS = {8550309: ('characters', 'Characters', 'characters', 'yellow'), 8515954: ('accessories', 'Hats', 'hats and accessories', 'pink'),
        8550318: ('pets', 'Pets', 'pets', 'teal'), 8550322: ('kits', 'Kits', 'kits and props', 'orange')}
OTHER = ('more', 'More', 'asset pack', 'blue')


def cat(it): return CATS.get((it.get('cats') or [None])[0], OTHER)
def safe(u): return u if re.match(r'^https://', u or '') else '#'


def card(it):
    key, name, by, accent = cat(it)
    free = not re.search(r'[\d.]+', it.get('price') or '') or it.get('price') == 'Free'
    if free: sticker = f'<div class="g-sticker g-sticker--fun" data-g-accent="lime"><span>Free</span><b>{e(name)}</b></div>'
    else: sticker = (f'<div class="g-sticker" data-g-accent="{"purple" if it.get("new") else accent}"><span>{e(it["price"])}</span>'
                     f'<b>{"New" if it.get("new") else e(name)}</b></div>')
    cover = (f'<img class="s-art" src="{e(safe(it["cover"]))}" alt="{e(it["title"])}: {e(it.get("text", ""))}" loading="lazy">' if it.get('cover')
             else f'<span class="g-cover-word">{e(it["title"])}</span>')
    return (f'<a class="g-item" data-g-accent="{accent}" href="{e(safe(it["url"]))}" rel="noopener">{sticker}<div class="g-cover">{cover}</div>'
            f'<h3 class="g-title"><b>{e(it["title"])}</b> <span class="g-by">{e(by)}</span></h3></a>')


def fill(rel, n):
    f = os.path.join(ROOT, rel); s = open(f, encoding='utf-8').read()
    items = json.load(open(os.path.join(ROOT, 'static/itch-assets.json'), encoding='utf-8'))['items']
    if n != 'all': items = items[:int(n)]
    cards = ''.join(card(it) for it in items)
    # the cards sit between the grid's opening tag and <!-- /packs -->: replace them (or add them on the first run)
    m = re.search(r'<div[^>]*data-packs="' + re.escape(n) + r'"[^>]*>', s); assert m, rel
    start = m.end(); end = s.index('<!-- /packs -->', start) if '<!-- /packs -->' in s[start:] else start
    s = s[:start] + '<!-- packs: written by src/packs/storefront.py from static/itch-assets.json; site.js replaces them with the live list -->' + cards + '<!-- /packs -->' + s[end + (len('<!-- /packs -->') if end != start else 0):]
    open(f, 'w', encoding='utf-8').write(s); print(f'{rel}: {len(items)} cards')


if __name__ == '__main__':
    fill('packs/index.html', 'all')
    fill('index.html', '4')
