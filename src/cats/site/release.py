"""After add-cats.mjs: brings what reads the Asset Studio up to date. Run in the site's folder: python3 .../release.py
Phone model list, agents' receipt and index, Megan's word map, the menu. Safe to run twice."""
import json, re, subprocess, sys, hashlib
from pathlib import Path
from PIL import Image
R = Path('.'); ST = R/'asset-studio'; here = Path(__file__).resolve().parent
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
run = lambda *a: print(subprocess.check_output(a, text=True).strip()[-400:])
# 1 the menu, with its pictures
P = R/'static/grug/menu-previews'
def cell(b, r): return Image.open(ST/f'pics/cat{b}.webp').convert('RGBA').crop((r%6*400, r//6*320, r%6*400+400, r//6*320+320))
wide = Image.new('RGB', (400, 150))
for i, (b, r, bg) in enumerate([('house', 0, '#BFD9F2'), ('fluffy', 1, '#FF8FC2'), ('house', 6, '#4FD8C4')]):
    x, w = [0, 133, 267][i], [133, 134, 133][i]; c = cell(b, r).resize((210, 168), Image.LANCZOS); o = Image.new('RGB', (w, 150), bg); o.paste(c, (-22, -10), c); wide.paste(o, (x, 0))
wide.save(P/'featured-cats.webp', quality=86, method=6)
c = cell('house', 0).resize((260, 208), Image.LANCZOS); o = Image.new('RGB', (120, 96), '#FFC833'); o.paste(c, (-62, -14), c); o.save(P/'cats.webp', quality=86, method=6)
m = R/'static/grug/menu.js'; t = m.read_text()
def once(a, b):
    global t
    if b in t: return
    assert t.count(a) == 1, a
    t = t.replace(a, b)
a = "      ['Landscapes', '/asset-studio/#search-everything&type=landscapes', '/static/grug/menu-previews/featured-landscapes.webp'],\n"
once(a, "      ['Cats', '/asset-studio/#search-everything&type=cats', '/static/grug/menu-previews/featured-cats.webp'],\n"+a)
once("      ['Farm crops', 'farm-crops', 25]\n", "      ['Farm crops', 'farm-crops', 25],\n      ['Cats', 'cats', 'cats']\n")
m.write_text(t)
# 2 the phone's own list of models
run(sys.executable, 'src/phone/models.py')
# 3 the agents: the receipt names the exact files and what is free, then their index is made from it
f = R/'src/asset-agent/shelf.json'; S = json.loads(f.read_text()); js = (ST/'studio.js').read_text(); i = js.index('var Ay={')
S['free'] = sorted(set(x.replace(':', '-') for x in re.findall(r'"([a-z0-9]+:[A-Za-z0-9]+)"', js[i:js.index('}}', i)])))
names = ['studio.js','catalog.json','stock.json','voxel/roblox.js','voxel/raster.js','voxel/mode.js','voxel/collision.js','voxel/world.js','voxel/texture.js','voxel/capture.js','voxel/blocks.js','voxel/cart-jobs.js','zip-readme.md','free-readme.md'] + sorted('gens/'+p.name for p in (ST/'gens').glob('*.js'))
S['release'] = hashlib.sha256(json.dumps({n: sha(ST/n) for n in names}, sort_keys=True).encode()).hexdigest()[:24]
S['catalog'], S['stock'], S['runtime'] = sha(ST/'catalog.json'), sha(ST/'stock.json'), sha(ST/'studio.js')
f.write_text(json.dumps(S, indent=2, ensure_ascii=False) + '\n')
run(sys.executable, 'src/asset-agent/build-index.py')
# 4 Megan: "cat" is a real cat now. The word book itself stays as it is, so only her list of models and this one word change
v = R/'src/megan/vocabulary.json'; t = v.read_text()
once('"object:cat": {"names":["cat","kitten","cat pet"],"sense":"cat.1","asset":"robloxpetcat","depth":3}', '"object:cat": {"names":["cat","kitten","cat pet"],"sense":"cat.1","asset":"cathouse","depth":3}')
once('"category:animal": {"sense":"animal.1","groups":["Roblox Pets"]', '"category:animal": {"sense":"animal.1","groups":["Roblox Pets","Cats"]')
v.write_text(t)
sys.path.insert(0, str((R/'src/megan').resolve())); import build as B
g = ST/'megan/registry.mjs'; head, body = g.read_text().split('export default ', 1); X = json.loads(body.rstrip().rstrip(';'))
_, kinds, models, groups, count, release, pages = B.sources()
raw = json.loads(v.read_text())
for p in pages:
    if p['url'] in raw['pages']: p['aliases'] = raw['pages'][p['url']]
X.update(release=release, models=models, groups=groups, pages=pages); X['concepts']['object:cat']['asset'] = 'cathouse'; X['categories']['category:animal']['groups'] = ['Roblox Pets', 'Cats']; X['coverage']['seededCatalog'] = count
known = {'house cat': 'n', 'kitten': 'n'}
for k in models.values(): X['pos'].setdefault(k[0], known.get(k[0], ''))
X['pos'] = dict(sorted(X['pos'].items()))
out = B.compact(X); out = out.decode() if isinstance(out, bytes) else out
g.write_text(head + 'export default ' + out)
run(sys.executable, 'src/brand/stamp.py')
