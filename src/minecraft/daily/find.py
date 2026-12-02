"""Daily Roblox → Minecraft run, step 1: find candidates.

Searches the Roblox catalog (bestselling, paid only) for cute girl-styled shirts and pants, drops names that look like
brands or characters, items already done (seen.json from the `minecraft-daily` branch) and mostly white or pale items
(the converter can't tell plain white cloth from the bare body), downloads the catalog pictures and draws a numbered
contact sheet per kind for a person (or a Claude session) to check by eye for logos, characters and anything not
kid-friendly before picking.

    python3 -I src/minecraft/daily/find.py OUT_DIR [SEEN_JSON] [--n 16]

Writes OUT_DIR/candidates.json, OUT_DIR/<kind>/<id>.png and OUT_DIR/candidates-<kind>.png.
"""
import json, os, re, sys, time, datetime, random, urllib.request, urllib.parse
import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
MANNEQUIN = os.path.join(HERE, '..', '..', '..', 'agents', 'minecraft', 'roblox-mannequin.png')
TAX = {'shirts': '2a2rf9qyeTd8W5iegK2Prc', 'pants': '49cFNAJWuwiJJVUSADG6DR'}
KW = {'shirts': ['cute crop top', 'coquette top', 'kawaii shirt', 'y2k girl top', 'babydoll top', 'cottagecore top', 'cute sweater',
                 'pastel top', 'cute dress', 'school uniform girl', 'cute hoodie girl', 'lace top'],
      'pants': ['cute skirt', 'pleated skirt', 'coquette skirt', 'kawaii skirt', 'y2k flare jeans', 'cute shorts', 'cute overalls',
                'plaid skirt', 'cute dress', 'cottagecore skirt', 'jean skirt', 'cute pants girl']}
# brands, characters, franchises and anything not for kids: skipped by name before anyone looks
BLOCK = re.compile(r"spider|kitty|sanrio|kuromi|cinnamoroll|my ?melody|pompompurin|pochacco|keroppi|monster|supreme|mcdonald|true relig|nike|adidas|gucci|louis|\blv\b|chanel|prada|balenciaga|jordan|puma|off.?white|bape|palace|st[uü]ssy|carhartt|ralph|polo\b|champion|north face|disney|marvel|\bdc\b|batman|superman|naruto|pok[eé]|pikachu|sonic|mario|minecraft|coca|pepsi|starbucks|hollister|abercrombie|tommy|calvin|versace|dior|burberry|fendi|yeezy|converse|\bvans\b|nasa|ferrari|bmw|playboy|guess|levi|dickies|essentials|fear of god|chrome hearts|hellstar|sp5der|corteiz|trapstar|gallery dept|rhude|amiri|vlone|spongebob|sesame|barbie|care bear|star wars|harry potter|demon slayer|jujutsu|one piece|dragon ball|titan|genshin|among us|fnaf|five nights|miku|sailor moon|stitch|mickey|minnie|frozen|totoro|ghibli|bluey|kirby|zelda|\bnba\b|\bnfl\b|lakers|madrid|barcelona|manchester|juventus|psg|venom|deadpool|goku|luffy|gojo|jersey|ed hardy|von dutch|juicy|victoria|skims|lululemon|uniqlo|zara|shein|garfield|snoopy|peanuts|shrek|simpsons|rick and|morty|scooby|looney|tweety|undertale|bleach|chainsaw|evangelion|vocaloid|\bbts\b|blackpink|taylor swift|nirvana|metallica|slipknot|thrasher|obey|kappa|fila|reebok|new balance|under armour|old navy|american eagle|aeropostale|forever 21|hot topic|roblox|pusheen|chiikawa|rilakkuma|sumikko|yandere|bella swan|twilight|wednesday|addams|squid game|bratz|monster high|my little pony|mlp|winx|lol surprise|sex|sexy|nsfw|bikini|lingerie|bra\b|thong|slutty|onlyfans|baddie|boobs|thicc|drug|weed|420|blood|gun|knife|nazi|swastika|senpai|daddy|mommy|milan|rockstar|anime|domo|bwin|fc\b|club")
UA = {'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json'}

def get(u):
    for t in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30) as r: return r.read()
        except Exception as e:
            print('retry', u[:80], e, file=sys.stderr); time.sleep(4 * (t + 1))
    raise SystemExit('failed: ' + u)

def search(kind, kw, pages=2):
    out, cursor = [], ''
    for _ in range(pages):
        u = (f'https://catalog.roblox.com/v2/search/items/details?taxonomy={TAX[kind]}&keyword={urllib.parse.quote(kw)}'
             f'&salesTypeFilter=1&SortType=2&SortAggregation=3&limit=30' + (f'&cursor={urllib.parse.quote(cursor)}' if cursor else ''))
        d = json.loads(get(u)); time.sleep(1.5)
        out += d.get('data') or []
        cursor = d.get('nextPageCursor')
        if not cursor: break
    return out

def pale(path, man):
    """How much of what differs from the bare mannequin is white or pale grey cloth (0..1), and how much differs at all."""
    a = np.asarray(Image.open(path).convert('RGBA').resize((420, 420))).astype(int)
    rgb, op = a[..., :3], a[..., 3] > 128
    diff = np.abs(rgb - man[..., :3]).max(-1)
    cloth = op & (diff > 6) & (man[..., 3] > 128)
    luma = rgb @ [0.2126, 0.7152, 0.0722]; mluma = man[..., :3] @ [0.2126, 0.7152, 0.0722]
    pal = (rgb.max(-1) - rgb.min(-1) < 30) & (luma > mluma + 12)
    n = int(cloth.sum())
    return float((pal & cloth).sum() / max(n, 1)), n

def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    out = args[0]; seen_path = args[1] if len(args) > 1 else None
    N = int(sys.argv[sys.argv.index('--n') + 1]) if '--n' in sys.argv else 16
    seen = set(map(str, json.load(open(seen_path)))) if seen_path and os.path.exists(seen_path) else set()
    man = np.asarray(Image.open(MANNEQUIN).convert('RGBA')).astype(int)
    rnd = random.Random(datetime.date.today().toordinal())
    res = {}
    for kind in TAX:
        os.makedirs(os.path.join(out, kind), exist_ok=True)
        kws = KW[kind][:]; rnd.shuffle(kws)
        picked, ids = [], set()
        for kw in kws:
            if len(picked) >= N * 2: break
            for it in search(kind, kw):
                sid = str(it.get('id'))
                if sid in ids or sid in seen or not (it.get('price') or 0) > 0 or it.get('assetType') not in (11, 12): continue
                if BLOCK.search((it.get('name', '') + ' ' + (it.get('description') or '') + ' ' + (it.get('creatorName') or '')).lower()): continue
                ids.add(sid); picked.append({k: it.get(k) for k in ('id', 'name', 'creatorName', 'price')} | {'keyword': kw})
        # pictures, 25 at a time
        for i in range(0, len(picked), 25):
            batch = [str(p['id']) for p in picked[i:i + 25]]
            for _ in range(6):
                d = json.loads(get('https://thumbnails.roblox.com/v1/assets?assetIds=' + ','.join(batch) + '&returnPolicy=PlaceHolder&size=420x420&format=Png&isCircular=false'))
                if all(x['state'] == 'Completed' for x in d['data']): break
                time.sleep(3)
            for x in d['data']:
                if x['state'] == 'Completed':
                    open(os.path.join(out, kind, f"{x['targetId']}.png"), 'wb').write(get(x['imageUrl'])); time.sleep(0.3)
            time.sleep(1)
        keep = []
        for p in picked:
            f = os.path.join(out, kind, f"{p['id']}.png")
            if not os.path.exists(f): continue
            p['pale'], p['cloth'] = pale(f, man)
            if p['pale'] > 0.2 or p['cloth'] < 2500: os.remove(f); continue   # mostly white, or hardly anything on the body
            keep.append(p)
            if len(keep) >= N: break
        for p in picked:
            if p not in keep:
                f = os.path.join(out, kind, f"{p['id']}.png")
                if os.path.exists(f): os.remove(f)
        res[kind] = keep
        # the contact sheet: number, picture, name
        S, C = 220, 4
        im = Image.new('RGB', (C * S, ((len(keep) + C - 1) // C) * (S + 34) or 1), (60, 60, 60)); dr = ImageDraw.Draw(im)
        for j, p in enumerate(keep):
            t = Image.open(os.path.join(out, kind, f"{p['id']}.png")).convert('RGBA').crop((60, 50, 360, 370)).resize((S, S))
            bg = Image.new('RGBA', (S, S), (235, 235, 235, 255)); bg.alpha_composite(t)
            x, y = (j % C) * S, (j // C) * (S + 34)
            im.paste(bg.convert('RGB'), (x, y))
            dr.text((x + 4, y + 4), str(j), fill=(200, 0, 0))
            dr.text((x + 4, y + S + 3), p['name'][:34], fill=(255, 255, 255)); dr.text((x + 4, y + S + 17), f"pale {p['pale']:.2f}", fill=(200, 200, 200))
        im.save(os.path.join(out, f'candidates-{kind}.png'))
        print(kind, len(keep), 'candidates')
    json.dump(res, open(os.path.join(out, 'candidates.json'), 'w'), indent=1)

if __name__ == '__main__':
    main()
