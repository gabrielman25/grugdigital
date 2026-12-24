#!/usr/bin/env python3
"""The name of the people maker at /asset-studio/characters/, in one place.

  python3 src/brand/creator_name.py "New Name"   keep the name in creator_name.txt and write it everywhere it shows
  python3 src/brand/creator_name.py              write the kept name again (after copying in a new build of the page)

Each place below must be found exactly once, or nothing is written."""
import html, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
KEPT = pathlib.Path(__file__).with_name('creator_name.txt')
name = ' '.join((sys.argv[1] if len(sys.argv) > 1 else KEPT.read_text()).split())
if not name:
    sys.exit('no name')
h = html.escape(name)
js = name.replace('\\', '\\\\').replace("'", "\\'")

# file, what stands before the name, what stands after it, the name as that file writes it
PLACES = [
    ('asset-studio/characters/index.html', r'<b class="maker">', r'</b>', h, r'[^<]*'),
    ('static/grug/menu.js', r"\['", r"', '/asset-studio/characters/'", js, r"(?:[^'\\\n]|\\.)+"),
    ('index.html', r'href="/asset-studio/characters/">\s*<div class="g-cover">.*?<span class="g-cover-word">', r'</span>', h, r'[^<]+'),
    ('index.html', r'src="/static/grug/tools/grugsapiens\.webp" alt="[^"]*, made in ', r'"', h, r'[^"]+'),
    ('directory/index.html', r'<A HREF="/asset-studio/characters/">', r'</A>', h, r'[^<]+'),
    ('asset-studio/characters/index.html', r'<title>', r': Grug asset studio</title>', h, r'[^<]+?'),
]
# The page's own build has no heading with the name: it is added to the top bar here, with its style. A phone's bar has
# room for the logo's mark and the name, not for both words.
PAGE = 'asset-studio/characters/index.html'
STYLE = ('.maker{font-weight:900;font-size:22px;letter-spacing:-.02em;line-height:1;white-space:nowrap;padding-left:4px}'
         '@media (max-width:640px){.logo{width:24px;overflow:hidden;flex:none;justify-content:flex-start}.logo svg{flex:none;height:24px!important}.maker{font-size:18px;padding-left:0}}'
         '@media (max-width:420px){.maker{font-size:16px}}'
         '@media (max-height:480px){.maker{font-size:18px}}')
page = (ROOT / PAGE).read_text(encoding='utf-8')
if 'class="maker"' not in page:
    if page.count('</a><span class="gap"></span>') != 1:
        sys.exit(PAGE + ': the top bar is not as expected. Nothing was written.')
    page = page.replace('</a><span class="gap"></span>', '</a><b class="maker"></b><span class="gap"></span>').replace('</style>', STYLE + '\n</style>', 1)

out = {PAGE: page}
for file, before, after, value, old in PLACES:
    text = out.get(file) or (ROOT / file).read_text(encoding='utf-8')
    text, n = re.subn('(' + before + ')' + old + '(' + after + ')', lambda m: m[1] + value + m[2], text, flags=re.S)
    if n != 1:
        sys.exit('%s: the name was found %d times, not once. Nothing was written.' % (file, n))
    out[file] = text
for file, text in out.items():
    (ROOT / file).write_text(text, encoding='utf-8')
KEPT.write_text(name + '\n', encoding='utf-8')
print('"%s" is in %d places' % (name, len(PLACES)))
