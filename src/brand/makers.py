#!/usr/bin/env python3
"""Three lists on the home page, in the menu and in the directory, each from one file beside this one:
Pack Shack's makers (makers.txt), the games (games.txt) and the pages in Experimental (experimental.txt).

  python3 src/brand/makers.py          all three
  python3 src/brand/makers.py games    only that one (or: makers, experimental)

It writes the lines between the "makers", the "games" and the "experimental" marks in the three files. If an entry has no page or no
picture, or a mark is missing, nothing is written."""
import html, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
def read(name, folder, parts, more=0):
    """[name, address, the picture's address, ...] for every line of the list"""
    rows = []
    for line in pathlib.Path(__file__).with_name(name).read_text(encoding='utf-8').splitlines():
        if line.strip() and not line.startswith('#'):
            row = [x.strip() for x in line.split('|')]
            if len(row) not in (parts, parts + more) or not all(row):
                sys.exit(f'{name}: this line needs {parts} parts: {line}. Nothing was written.')
            if not (ROOT / row[1].strip('/') / 'index.html').is_file():
                sys.exit(f'{row[0]}: there is no page at {row[1]}. Nothing was written.')
            row[2] = folder + row[2]
            if not (ROOT / row[2].strip('/')).is_file():
                sys.exit(f'{row[0]}: there is no picture {row[2]}. Nothing was written.')
            if more and len(row) == parts:
                row.append('')
            if more and row[-1]:
                row[-1] = folder + row[-1]
                if not (ROOT / row[-1].strip('/')).is_file():
                    sys.exit(f'{row[0]}: there is no logo {row[-1]}. Nothing was written.')
            rows.append(row)
    return rows


makers = read('makers.txt', '/static/pack-shack/pics/makers/', 3)
games = read('games.txt', '/static/grug/games/', 6, 1)
pages = read('experimental.txt', '/static/grug/experimental/', 6)
js = lambda s: "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"
h = html.escape
links = lambda rows: ',\n'.join(f'      [{js(r[0])}, {js(r[1])}, {js(r[2])}]' for r in rows) + '\n'
low = lambda s: s[0].lower() + s[1:]
def art(i, alt):
    """the card's picture; with a moving copy beside it (<name>-moving.webp), that one plays unless the visitor turned motion off"""
    img = f'<img class="s-art" loading="lazy" src="{h(i)}" alt="{h(alt)}" width="1840" height="552">'
    moving = i.replace('.webp', '-moving.webp')
    return f'<picture><source media="(prefers-reduced-motion: no-preference)" srcset="{h(moving)}" type="image/webp">{img}</picture>' if (ROOT / moving.strip('/')).is_file() else img


cards = lambda rows: ''.join(f'''        <a class="g-item" data-g-accent="ink" href="{h(p)}">
          <div class="g-cover">{art(i, alt)}{f'<span class="g-cover-word is-logo"><img src="{h(logo[0])}" alt="{h(n)}" width="960" height="375" loading="lazy"></span>' if logo and logo[0] else f'<span class="g-cover-word">{h(n)}</span>'}</div>
          <h3 class="g-title"><b>{h(b)}</b> <span class="g-by">{h(rest)}</span></h3>
        </a>
''' for n, p, i, b, rest, alt, *logo in rows)

# file, the mark before the lines, the mark after them, the lines
PLACES = [
    ('index.html', '<!-- makers: src/brand/makers.py -->\n', '      <!-- /makers -->',
     ''.join(f'      <a href="{h(p)}"><img src="{h(i)}" alt="" width="400" height="320" loading="lazy">{h(n)}</a>\n' for n, p, i in makers)),
    ('static/grug/menu.js', '// makers: src/brand/makers.py\n', '      // /makers',
     links(makers)),
    ('directory/index.html', '<!-- makers: src/brand/makers.py -->\n', '<!-- /makers -->',
     ''.join(f'<LI><A HREF="{h(p)}">{h(n)}</A></LI>\n' for n, p, i in makers)),
    ('index.html', '<!-- games: src/brand/makers.py -->\n', '        <!-- /games -->', cards(games)),
    ('static/grug/menu.js', '// games: src/brand/makers.py\n', '      // /games', links(games)),
    ('directory/index.html', '<!-- games: src/brand/makers.py -->\n', '<!-- /games -->',
     ''.join(f'<LI><B><A HREF="{h(p)}">{h(n)}</A></B> - {h(low(b))} {h(rest)}</LI>\n' for n, p, i, b, rest, alt, *logo in games)),
    ('index.html', '<!-- experimental: src/brand/makers.py -->\n', '        <!-- /experimental -->',
     cards(pages)),
    ('static/grug/menu.js', '// experimental: src/brand/makers.py\n', '      // /experimental', links(pages)),
    ('directory/index.html', '<!-- experimental: src/brand/makers.py -->\n', '<!-- /experimental -->',
     ''.join(f'<LI><B><A HREF="{h(p)}">{h(n)}</A></B> - {h(low(b))} {h(rest)} (experimental)</LI>\n' for n, p, i, b, rest, alt in pages)),
]
only = sys.argv[1:]
if set(only) - {'makers', 'games', 'experimental'}:
    sys.exit('The lists are: makers, games, experimental. Nothing was written.')
out = {}
for file, a, z, lines in PLACES:
    if only and not any(f' {x}: ' in a for x in only):
        continue
    text = out.get(file) or (ROOT / file).read_text(encoding='utf-8')
    if text.count(a) != 1 or text.count(z) != 1:
        sys.exit(f'{file}: the marks are not there once each. Nothing was written.')
    head, rest = text.split(a)
    out[file] = head + a + lines + rest[rest.index(z):]
for file, text in out.items():
    (ROOT / file).write_text(text, encoding='utf-8')
print(', '.join(f'{len(r)} {n}' for n, r in [('makers', makers), ('games', games), ('experimental pages', pages)] if not only or n.split()[0] in only), 'written into', ', '.join(out))
