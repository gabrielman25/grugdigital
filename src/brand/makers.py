#!/usr/bin/env python3
"""Pack Shack's makers on the home page, in the menu and in the directory, all from one list: makers.txt beside this file.

  python3 src/brand/makers.py

It writes the lines between the "makers" marks in the three files. If a maker has no page or no picture, or a mark is
missing, nothing is written."""
import html, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
PICS = '/static/pack-shack/pics/makers/'
makers = []
for line in pathlib.Path(__file__).with_name('makers.txt').read_text(encoding='utf-8').splitlines():
    if line.strip() and not line.startswith('#'):
        name, page, pic = (x.strip() for x in line.split('|'))
        if not (ROOT / page.strip('/') / 'index.html').is_file():
            sys.exit(f'{name}: there is no page at {page}. Nothing was written.')
        if not (ROOT / (PICS + pic).strip('/')).is_file():
            sys.exit(f'{name}: there is no picture {PICS}{pic}. Nothing was written.')
        makers.append((name, page, PICS + pic))
js = lambda s: "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"
h = html.escape

# file, the mark before the lines, the mark after them, the lines
PLACES = [
    ('index.html', '<!-- makers: src/brand/makers.py -->\n', '      <!-- /makers -->',
     ''.join(f'      <a href="{h(p)}"><img src="{h(i)}" alt="" width="400" height="320" loading="lazy">{h(n)}</a>\n' for n, p, i in makers)),
    ('static/grug/menu.js', '// makers: src/brand/makers.py\n', '      // /makers',
     ',\n'.join(f'      [{js(n)}, {js(p)}, {js(i)}]' for n, p, i in makers) + '\n'),
    ('directory/index.html', '<!-- makers: src/brand/makers.py -->\n', '<!-- /makers -->',
     ''.join(f'<LI><A HREF="{h(p)}">{h(n)}</A></LI>\n' for n, p, i in makers)),
]
out = {}
for file, a, z, lines in PLACES:
    text = (ROOT / file).read_text(encoding='utf-8')
    if text.count(a) != 1 or text.count(z) != 1:
        sys.exit(f'{file}: the marks are not there once each. Nothing was written.')
    head, rest = text.split(a)
    out[file] = head + a + lines + rest[rest.index(z):]
for file, text in out.items():
    (ROOT / file).write_text(text, encoding='utf-8')
print(len(makers), 'makers written into', ', '.join(out))
