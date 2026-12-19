"""Build grugdigital.com/arcade/wizard-arcade/ from the game's one file and the site's own assets.

    python3 src/wizard-arcade/build.py                       the kept copy, src/wizard-arcade/wizard-arcade.html
    python3 src/wizard-arcade/build.py path/to/new.html      a new version (it is copied over the kept one first)
    python3 src/wizard-arcade/build.py --single OUT.html     also write the one file that runs by double-clicking it

The game is one file whose pictures and models travel in a "pak" block at its end. **The pak is not kept in the repo**
(one source, the owner's call, December 2026): every asset in it is a file the site already has (the Wardrobe, the
looks, the Kenney bodies, the lobby's skies, pets, hats and baked accessories, the /skins/ skins), plus the game's own
few files in arcade/wizard-arcade/assets/ (your avatar: you.json, you.bin, you-skin.png, you-face.png, npc-face.png).
pak.json here lists the names the game asks for, in order; the build reads each from the site and packs them.

- On the site the pak is a file of its own, pak-<hash>.bin (a quarter smaller than base64, kept by the browser between
  visits: _headers), and the page gets its head. Writes index.html and the .bin.
- --single writes the double-clickable file (the pak back inside it): what to send the owner, or to play from a disk.
- A new version from the owner arrives with its own pak. The build takes it in: each entry must match what the site has
  (the same bytes, the same pixels, or the same JSON); the game's own files go to arcade/wizard-arcade/assets/; then the
  pak is dropped from the kept copy. If an entry differs from the site's file, the build stops and names it: put the new
  one on the site (in its own folder, for every page that uses it) and run the build again.
Never edit index.html or the .bin by hand: change the kept file or the site's assets and run this.
"""
import base64, gzip, hashlib, io, json, pathlib, re, shutil, struct, sys

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent
KEPT = HERE / 'wizard-arcade.html'
NAMES = HERE / 'pak.json'
OUT = ROOT / 'arcade' / 'wizard-arcade'
OWN = OUT / 'assets'                                        # the game's own files (nothing else on the site has them)
PLAY = ROOT / 'roblox-to-minecraft' / 'convert' / 'play'    # the lobby template's assets: names without a leading /
OPEN, CLOSE = '<script type="text/plain" id="pak">', '</script>'

args = sys.argv[1:]
single = None
if '--single' in args:
    k = args.index('--single'); single = pathlib.Path(args[k + 1]).resolve(); del args[k:k + 2]
if args:
    shutil.copyfile(pathlib.Path(args[0]).resolve(), KEPT)
src = KEPT.read_text(encoding='utf-8')


def rep(s, a, b):
    if s.count(a) != 1:
        sys.exit(f'build.py: expected 1 of {a[:80]!r}, found {s.count(a)}')
    return s.replace(a, b)


# ---------- where each name in the pak comes from ----------
def derived(name, names):
    """the two small lists the game keeps in its own shape, made from the site's"""
    if name == '/skins/data.json':   # the /skins/ catalogue (skins/data.js), only what the game needs
        t = (ROOT / 'skins' / 'data.js').read_text(encoding='utf-8'); i = t.index('window.GS_DATA=')
        skins = json.loads(t[i + 15:].strip().rstrip(';'))['skins']
        return json.dumps([{'nid': s['nid'], 'model': s.get('model')} for s in skins if s and s.get('nid')], separators=(',', ':')).encode()
    if name == 'acc/index.json':     # the baked accessories the game carries (play/acc/index.json), id and size
        have = {n[4:-4] for n in names if n.startswith('acc/') and n.endswith('.bin')}
        idx = json.loads((PLAY / 'acc' / 'index.json').read_text(encoding='utf-8'))
        return json.dumps([{'id': e['id'], 'tris': e['tris']} for e in idx if e['id'] in have], separators=(',', ':')).encode()
    if name.startswith('/character/looks/') and name.endswith('.png'):   # the looks' templates, packed as lossless WebP
        from PIL import Image                                                  # (the same pixels in two thirds the bytes)
        out = io.BytesIO(); Image.open(ROOT / name[1:]).save(out, 'WEBP', lossless=True, quality=100, method=6, exact=True)
        return out.getvalue()
    return None


def path_of(name):
    if name.startswith('/'):
        return ROOT / name[1:]
    p = PLAY / name
    if p.exists():
        return p
    m = re.fullmatch(r'acc/([a-z]+-\d+)-[a-z]+\.webp', name)   # a body piece's picture: one file for every body
    if m and (PLAY / 'acc' / (m.group(1) + '.webp')).exists():
        return PLAY / 'acc' / (m.group(1) + '.webp')
    return OWN / name


def read(name, names):
    d = derived(name, names)
    return d if d is not None else path_of(name).read_bytes()


def same(a, b, name):
    if a == b:
        return True
    if name.endswith('.json'):
        try:
            return json.loads(a) == json.loads(b)
        except Exception:
            return False
    if name.endswith(('.png', '.webp', '.jpg')):
        try:
            from PIL import Image
            x, y = Image.open(io.BytesIO(a)).convert('RGBA'), Image.open(io.BytesIO(b)).convert('RGBA')
            return x.size == y.size and x.tobytes() == y.tobytes()
        except Exception:
            return False
    return False


def unpak(d):
    n = struct.unpack('<I', d[:4])[0]; ix = json.loads(d[4:4 + n])
    get = lambda e: gzip.decompress(d[e[0]:e[0] + e[1]]) if len(e) > 2 and e[2] else d[e[0]:e[0] + e[1]]
    return {k: get(e) for k, e in ix.items()}


def pak(names):
    """the game's format: uint32 n, the index (JSON, padded to n), then the files; .json and .bin gzipped (mtime 0, so
    the same files give the same pak and the same name)"""
    files = {k: read(k, names) for k in names}
    z = {k: (gzip.compress(v, 9, mtime=0), 1) if k.endswith(('.json', '.bin')) else (v, 0) for k, v in files.items()}
    at = {}; parts = []; size = 0
    for k, (v, q) in z.items():
        if v not in at:
            at[v] = size; parts.append(v); size += len(v)
    n = 0
    while True:
        j = json.dumps({k: [4 + n + at[v], len(v)] + ([1] if q else []) for k, (v, q) in z.items()}, separators=(',', ':')).encode()
        if len(j) <= n:
            break
        n = len(j)
    return struct.pack('<I', n) + j.ljust(n) + b''.join(parts)


# ---------- a version that still carries its pak: take it in ----------
if 'const SHOPS = (() => {' not in src:
    sys.exit('build.py: this copy has no "shops" script: the skins page and /ugc/ need it. Put it back first (see README.md).')
i = src.rindex(OPEN) + len(OPEN); j = src.index(CLOSE, i)
inside = src[i:j].strip()
if inside:
    files = unpak(base64.b64decode(inside)); names = list(files)
    bad = []
    for k, v in files.items():
        p = path_of(k) if derived(k, names) is None else None
        if p is not None and OWN in p.parents:
            OWN.mkdir(parents=True, exist_ok=True)
            if not p.exists() or p.read_bytes() != v:
                p.parent.mkdir(parents=True, exist_ok=True); p.write_bytes(v); print('the game\'s own file:', p.relative_to(ROOT))
            continue
        if not same(v, read(k, names), k):
            bad.append(k)
    if bad:
        sys.exit('build.py: these differ from the site\'s files; put the new ones on the site first:\n  ' + '\n  '.join(bad))
    NAMES.write_text(json.dumps(names, indent=0) + '\n', encoding='utf-8')
    src = src[:i] + src[j:]
    KEPT.write_text(src, encoding='utf-8')
    print(f'took in the pak: {len(names)} names in pak.json, the kept copy no longer carries it')

names = json.loads(NAMES.read_text(encoding='utf-8'))
data = pak(names)
name = 'pak-' + hashlib.sha256(data).hexdigest()[:10] + '.bin'
for old in OUT.glob('pak-*.bin'):
    old.unlink()
(OUT / name).write_bytes(data)
i = src.rindex(OPEN); j = src.index(CLOSE, i)
page = src[:i] + src[j + len(CLOSE):]
page = rep(page, "const PAK_URL = '';", f"const PAK_URL = '/arcade/wizard-arcade/{name}';")
# the long guide for whoever works on the file stays in the source
page = re.sub(r'<!--\n=+\n WIZARD ARCADE.*?-->\n', '<!-- Generated by src/wizard-arcade/build.py from src/wizard-arcade/wizard-arcade.html. Don\'t edit: change that file and run the build. -->\n', page, count=1, flags=re.S)
page = re.sub(r'<meta name="claude:search"[^>]*>\n', '', page, count=1)
page = rep(page, '<title>Wizard Arcade</title>\n', f'''<title>Wizard Arcade · Grug Digital</title>
<meta name="description" content="A blocky fantasy world with eight minigames: Bed Wars, SkyWars, Survival Games, Murder Mystery, Skyblock, Prison, Spleef and The Bridge. Play as your own skin, in your browser.">
<link rel="canonical" href="https://grugdigital.com/arcade/wizard-arcade/">
<link rel="icon" href="/favicon.png">
<link rel="preload" href="/arcade/wizard-arcade/{name}" as="fetch" type="application/octet-stream" crossorigin>
''')
(OUT / 'index.html').write_text(page, encoding='utf-8')
print(f'arcade/wizard-arcade/: index.html {len(page)}, {name} {len(data)} ({len(names)} assets)')
if single:
    k = src.rindex(OPEN) + len(OPEN)
    single.write_text(src[:k] + base64.b64encode(data).decode() + src[k:], encoding='utf-8')
    print(f'{single}: the one file, {single.stat().st_size // 1024} KB')
