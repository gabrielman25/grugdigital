#!/usr/bin/env python3
"""Writes the pack cards into the HTML of the storefront's pack grids, so the packs are on the page before any script runs.

    python3 src/packs/storefront.py

/packs/ (<div data-packs="all">) and the home page (<div data-packs="4">) fill their grids from /api/itch-assets with
static/grug/site.js. Search engines that run scripts see the cards that way, but most AI crawlers (ChatGPT search's
among them) read only the HTML the server sends, and found an empty grid. This script puts the same cards, built the
same way as card() in static/grug/offers.js, into those divs from static/grug/offers.json; site.js then replaces them with the live
list as before. Re-run it after changing offers.json, and keep the card markup in step with offers.js.
"""
import html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
e = lambda s: html.escape(str(s if s is not None else ''), quote=True)
OFFERS = json.load(open(os.path.join(ROOT, 'static/grug/offers.json'), encoding='utf-8'))
PACKS = ('characters', 'accessories', 'pets', 'kits', 'textures')
TINT = {'characters': 'yellow', 'accessories': 'pink', 'pets': 'teal', 'kits': 'orange', 'textures': 'blue'}


def card(it):
    """The same markup as card() in static/grug/offers.js, with the usual price (a sale ends; this HTML stays)."""
    p = it.get('price'); money = lambda n: '$' + (f'{n:.2f}' if n % 1 else str(int(n)))
    buy = 'See it' if p is None else 'Get it free' if p == 0 else 'Buy ' + money(p)
    more = ' · '.join(x for x in (it.get('get'), it.get('note')) if x); free = f'<span class="of-free">{e(it["free"])}</span>' if it.get('free') else ''
    return (f'<a class="g-item of" data-g-accent="{TINT[it["cat"]]}" href="{e(OFFERS["store"] + it["slug"])}" target="_blank" rel="noopener">'
            f'<div class="g-cover"><img class="s-art of-art" src="{e(it["pic"])}" data-name="{e(it["name"])}" alt="{e(it["name"])}: {e(it["what"])}" loading="lazy" decoding="async"></div>'
            f'<div class="of-words"><h3 class="of-name">{e(it["name"])}</h3><p class="of-what">{e(it["what"])}</p><p class="of-more">{e(more)}</p>'
            f'<p class="of-go"><span class="g-btn g-btn--ink g-btn--sm of-buy">{buy}</span>{free}</p></div></a>')


def fill(rel, n):
    f = os.path.join(ROOT, rel); s = open(f, encoding='utf-8').read()
    items = sorted((x for x in OFFERS['items'] if x['cat'] in PACKS), key=lambda x: -x.get('id', 0))
    if n != 'all': items = items[:int(n)]
    cards = ''.join(card(it) for it in items)
    # the cards sit between the grid's opening tag and <!-- /packs -->: replace them (or add them on the first run)
    m = re.search(r'<div[^>]*data-packs="' + re.escape(n) + r'"[^>]*>', s); assert m, rel
    start = m.end(); end = s.index('<!-- /packs -->', start) if '<!-- /packs -->' in s[start:] else start
    s = s[:start] + '<!-- packs: written by src/packs/storefront.py from static/grug/offers.json; site.js replaces them with the live list -->' + cards + '<!-- /packs -->' + s[end + (len('<!-- /packs -->') if end != start else 0):]
    open(f, 'w', encoding='utf-8').write(s); print(f'{rel}: {len(items)} cards')


if __name__ == '__main__':
    fill('packs/index.html', 'all')
    fill('index.html', '4')
