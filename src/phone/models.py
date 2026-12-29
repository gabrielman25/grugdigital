"""Megan's chat on phones (static/grug/phone-ask.js) finds 3D models in the browser: this makes her list and their small pictures from the
asset studio's own files, so a phone doesn't load the whole catalog. Run after a new build of /asset-studio/: python3 src/phone/models.py
Writes static/grug/store/models.json ([address words, name, group, search words] in order) and models-0.webp… (8 x 6 pictures, 200 x 160 each)."""
import glob, json, os, re
from PIL import Image
OUT, W, H, COLS, ROWS = 'static/grug/store/', 200, 160, 8, 6
kinds = [k for k in json.load(open('asset-studio/catalog.json'))['kinds'] if k.get('ready')]
for f in glob.glob(OUT + 'models-*.webp'): os.remove(f)
rows, sheet = [], None
def cell(path):
    im = Image.open(path).convert('RGBA'); w = im.width // 6 if im.width in (2400, 2880) else 400
    h = 320 if im.height % 320 == 0 else 500 if im.height == 3000 else 300   # people: the top half
    return im.crop((0, 0, w, h))
for i, k in enumerate(kinds):
    n = i % (COLS * ROWS)
    if n == 0:
        if sheet: sheet.save(f'{OUT}models-{i // (COLS * ROWS) - 1}.webp', quality=72, method=6)
        sheet = Image.new('RGB', (W * COLS, H * ROWS), '#E9E9E5')
    im = cell(f'asset-studio/pics/{k["id"]}.webp'); s = max(W / im.width, H / im.height) if k.get('scene') else min(W / im.width, H / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    if im.width > W or im.height > H: x, y = (im.width - W) // 2, (im.height - H) // 2; im = im.crop((x, y, x + W, y + H))
    sheet.paste(im, (n % COLS * W + (W - im.width) // 2, n // COLS * H + (H - im.height) // 2), im)
    seen, words = set(re.findall(r'[a-z0-9]+', (k['name'] + ' ' + k['group']).lower())), []
    for w in re.findall(r'[a-z0-9]+', k.get('words', '').lower()):
        if w not in seen and len(w) > 2: seen.add(w); words.append(w)
    rows.append([k['name'], k['group'], ' '.join(words)])
sheet.save(f'{OUT}models-{(len(kinds) - 1) // (COLS * ROWS)}.webp', quality=72, method=6)
json.dump(rows, open(OUT + 'models.json', 'w'), separators=(',', ':'), ensure_ascii=False)
print(len(rows), 'models', os.path.getsize(OUT + 'models.json') // 1024, 'KB,', [os.path.getsize(f) // 1024 for f in sorted(glob.glob(OUT + 'models-*.webp'))])
