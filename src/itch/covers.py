"""The itch.io packs' covers, kept on our own site for the billboards in the Wizard Arcade's lobby (static/ads/lobby/).

    python3 src/itch/covers.py

itch.io's picture server doesn't let a 3D world use its pictures (no CORS), so each pack's cover is copied here, 512 x 406 WebP (a moving
cover: its first picture), with index.json: [{ slug, title, price, url }]. The billboards show the packs that are in both index.json and
the live list (/api/itch-assets), with the live title and price, so a price change shows at once and a pack taken down goes away. Run it
again after a new pack goes up (needs Pillow)."""
import io, json, pathlib, time, urllib.request
from PIL import Image

OUT = pathlib.Path(__file__).resolve().parent.parent.parent / 'static' / 'ads' / 'lobby'
OUT.mkdir(parents=True, exist_ok=True)


def get(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (grugdigital.com covers)'}), timeout=60) as r:
        return r.read()


items = json.loads(get('https://grugdigital.com/api/itch-assets'))['items']
index, keep = [], {'index.json'}
for p in items:
    slug = p['url'].rstrip('/').split('/')[-1]
    try:
        im = Image.open(io.BytesIO(get(p['cover']))); im.seek(0); im = im.convert('RGB')
    except Exception as e:
        print('left out', slug, e); continue
    w, h = im.size; k = max(512 / w, 406 / h); im = im.resize((round(w * k), round(h * k)), Image.LANCZOS); x, y = (im.width - 512) // 2, (im.height - 406) // 2
    im.crop((x, y, x + 512, y + 406)).save(OUT / f'{slug}.webp', quality=80, method=6); keep.add(f'{slug}.webp')
    index.append({'slug': slug, 'title': p['title'], 'price': p['price'], 'url': p['url']}); time.sleep(.3)
for f in OUT.iterdir():
    if f.name not in keep: f.unlink()
(OUT / 'index.json').write_text(json.dumps(index, ensure_ascii=False, indent=0), encoding='utf-8')
print(len(index), 'covers,', sum(f.stat().st_size for f in OUT.iterdir()) // 1024, 'KB')
