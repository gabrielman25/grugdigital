#!/usr/bin/env python3
"""Writes static/pack-shack/store.json: what the site's one store (/store/) needs to know to show every maker's finished designs.

    python3 src/minecraft/store_feed.py      (src/minecraft/pack_shack.py and src/brand/makers.py run it too)

A list of lists, each one catalog:

    id, name            horses, "Horses"
    of                  minecraft or roblox
    page                the maker. ?start=<item> opens it on a finished one, #<new one><end> on one that fresh.js made, and in=store takes the
                        page's own bar and footer away. A Roblox maker opens on #<item>
    pic                 the list's own picture, 400 x 320
    pics, ext           where the items' pictures are: pics + item + ext
    lands               where the landscapes behind some of them are: lands + item + .webp
    fresh, end          the worker that makes new ones without end, and what the link to one of those ends with. null: there are none
    words               what else people may type to find the list
    held                somebody holds the thing: pics + figure/<item>.webp is a mask of who
    solo                the name of a type says enough by itself ("Swords")
    groups, styles      [[id, name]]: the types, and the second filter
    items               [[id, name, type, hex, "colors", "tags", what it replaces, the landscape behind it]]

A new maker joins by itself: it is in src/minecraft/catalog/catalog.json and ready in static/pack-shack/data.js. Its picture and name come from its line in
src/brand/makers.txt. store: false on a maker in data.js keeps it out, and its page stays as it is (compass and clock, the owner's call, December 25, 2026).
Roblox's lists are in src/roblox/store.json, by src/roblox/store.mjs."""
import json, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pack_shack as P

OUT = 'static/pack-shack/store.json'
SOLO = ('tools', 'weapons')
# what people may type and no name, type, color or tag says. A maker that isn't here gets the names of its pieces
SAYS = {'tools': 'weapon blade tool', 'weapons': 'weapon shooter gun bow', 'shields': 'shield', 'wands': 'fire wand staff lighter', 'armor': 'armor suit', 'trims': 'armor trim',
        'headpieces': 'helmet hat mask pumpkin', 'pets': 'animal pet wolf dog', 'cats': 'animal pet kitten', 'wolf-armor': 'armor wolf dog', 'horses': 'animal pony donkey mule foal',
        'horse-armor': 'armor horse', 'paintings': 'painting picture art poster', 'shulkers': 'shulker box chest storage', 'beds': 'bed furniture sleep', 'totem': 'totem undying'}


def has(url): return os.path.isfile(os.path.join(P.ROOT, url.strip('/')))


def ends():
    """what the link to a new one ends with, from the script that writes those links"""
    js = open(os.path.join(P.ROOT, 'static/pack-shack/catalog.js'), encoding='utf-8').read()
    m = re.search(r"\(\{([^{}]*)\}\[list\.dataset\.list\] \|\| '([^']+)'\)", js)
    assert m, 'catalog.js: the ends of the links to new ones are not where they were. Look at ends() in store_feed.py'
    return dict((a or b, c) for a, b, c in re.findall(r"(?:'([\w-]+)'|(\w+)): '([^']+)'", m[1])), m[2]


def lists():
    known, rest = ends()
    door = {}   # a maker's page: its name and picture on the home page
    for line in open(os.path.join(P.ROOT, 'src/brand/makers.txt'), encoding='utf-8'):
        if line.strip() and line[0] != '#': n, page, pic = (x.strip() for x in line.split('|')); door[page] = n, pic
    out, d = [], P.data()
    for c in d['cats']:
        for m in c['makers']:
            if not m['ready'] or m['id'] not in P.CATALOG or m.get('store') is False: continue
            page = f'{P.HOME}{c["slug"]}/{m["slug"]}/'
            for k, name in P.VIEWS.get(m['id'], [(m['id'], '')]):
                l, land, first, pics = P.CATALOG[k], P.LAND.get(k, {}), k == m['id'], f'/static/pack-shack/catalog/{k}/'
                name, pic = door.get(page, (name or m['name'], '')) if first else (name, k + '.webp')
                pic = '/static/pack-shack/pics/makers/' + pic
                if not has(pic): pic = f'{pics}{l["items"][0]["id"]}.webp'   # not made yet: a finished one, for now
                fresh = f'/static/pack-shack/{P.FRESH[k]}/fresh.js' if k in P.FRESH else None
                held = has(f'{pics}figure/{l["items"][0]["id"]}.webp')
                out.append(dict(id=k, name=name, of='minecraft', page=page, pic=pic, pics=pics, ext='.webp', lands=f'/static/pack-shack/land/{k}/' if land else '', fresh=fresh, end=known.get(k, rest) if fresh else None,
                                words=SAYS.get(k) or ' '.join(p[1].lower() for p in m['pieces']), held=held, solo=k in SOLO, groups=l['groups'], styles=l.get('elements', []) + l['styles'],
                                items=[[i['id'], i['name'], i.get('g', ''), i['hex'], ' '.join(i.get('colors', [])), ' '.join(i.get('tags', [])), i.get('by', ''), land.get(i['id'], [''])[0]] for i in l['items']]))
    return out


def check(all):
    """nothing in the store may lead nowhere"""
    assert len({l['id'] for l in all}) == len(all), 'store.json: two lists with one id'
    for l in all:
        need = [l['page'] + 'index.html', l['pic']] + ([l['fresh']] if l['fresh'] else [])
        for i in l['items']:
            need += [f'{l["pics"]}{i[0]}{l["ext"]}'] + ([f'{l["pics"]}figure/{i[0]}.webp'] if l['held'] else []) + ([f'{l["lands"]}{i[0]}.webp'] if i[7] else [])
        gone = [f for f in need if not has(f)]
        assert not gone, f'store.json: {l["id"]} needs {len(gone)} files that are not there, like {gone[0]}'
        assert len({i[0] for i in l['items']}) == len(l['items']), f'store.json: {l["id"]} has an item twice'
        assert not l['groups'] or {i[2] for i in l['items']} <= {g for g, _ in l['groups']}, f'store.json: {l["id"]} has a type without a name'


def write():
    f = os.path.join(P.ROOT, 'src/roblox/store.json')
    all = lists() + (json.load(open(f, encoding='utf-8')) if os.path.exists(f) else [])
    check(all)
    with open(os.path.join(P.ROOT, OUT), 'w', encoding='utf-8') as o:   # one item on a line, so a change shows what changed
        o.write('[' + ',\n'.join('{' + ','.join(json.dumps(k) + ':' + ('[\n' + ',\n'.join(json.dumps(i, ensure_ascii=False, separators=(',', ':')) for i in v) + ']' if k == 'items' else json.dumps(v, ensure_ascii=False, separators=(',', ':'))) for k, v in l.items()) + '}' for l in all) + ']\n')
    print(OUT + ':', len(all), 'lists,', sum(len(l['items']) for l in all), 'things')


if __name__ == '__main__': write()
