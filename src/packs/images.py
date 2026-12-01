#!/usr/bin/env python3
"""Pictures for the accessory pack pages (/packs/<slug>/ and /packs/blocky-hats/).

    python3 src/packs/images.py            # every pack in packs.json
    python3 src/packs/images.py hats-headgear
    python3 src/packs/images.py --tag      # only rewrite the metadata of the pictures already here

For each pack it downloads, from itch.io, the 315x250 cover (the URL in static/itch-assets.json: itch signs cover URLs
per size, so only that one works) and the first three screenshots on the pack's page, and writes:

    static/packs/<slug>/<slug>-<kw>-cover.webp        the cover
    static/packs/<slug>/<slug>-<kw>-preview-<n>.webp  the screenshots (a GIF's first frame), at most 480 px tall
    static/og/<slug>-<kw>.jpg                          the 1200x630 share card (cover, name, counts)
    static/og/blocky-hats-and-accessories.jpg          the share card of /packs/blocky-hats/ (the blocky covers)

Every picture gets XMP metadata (title, description, keywords, Creator, Credit Line, Copyright) for Google Images,
written with Pillow: see xmp().

<kw> is the pack's "kw" in packs.json (blocky-hats, avatar-accessories…): descriptive names help Google Images.
itch answers 429 to bursts, so this asks one file at a time with a pause. Needs Pillow, fontTools and brotli (to read
the Allo font for the share card). Then run build.py and src/seo/seo_head.py.
"""
import io, json, os, re, sys, time, urllib.request
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HERE = os.path.dirname(os.path.abspath(__file__))
UA = {'User-Agent': 'Mozilla/5.0 (grugdigital.com pack pages)'}


SITE = 'https://grugdigital.com'
CREATOR = 'Grug Digital'
CREDIT = 'Grug Digital (grugdigital.com)'
TERMS = SITE + '/terms.html'
KEYWORDS = ['Grug Digital', 'low poly', '3D models', 'game assets', 'avatar accessories', 'Roblox', 'Unity', 'Godot', 'Blender']


def esc(s): return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')


def xmp(p, title, desc, url, page):
    """The same XMP fields src/seo/tag_images.py writes with exiftool (Google Images reads Creator, Credit Line and
    Copyright Notice from them), written with Pillow so no exiftool is needed. Packs whose textures are third-party
    (Pixel Perfection, CC BY-SA 4.0) say so in the rights line instead of "All rights reserved"."""
    rights = '© 2026 Grug Digital. ' + (p['credit'] if p.get('credit') else 'All rights reserved.')
    kw = list(dict.fromkeys([p['name'], p['kind']] + (['blocky hats', 'blocky avatar', 'voxel', '8x8 head'] if p['blocky'] else ['avatar accessories']) + KEYWORDS))
    alt = lambda s: f'<rdf:Alt><rdf:li xml:lang="x-default">{esc(s)}</rdf:li></rdf:Alt>'
    x = f'''<?xpacket begin="﻿" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"
 xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/" xmlns:Iptc4xmpCore="http://iptc.org/std/Iptc4xmpCore/1.0/xmlns/"
 xmlns:plus="http://ns.useplus.org/ldf/xmp/1.0/" xmlns:xmp="http://ns.adobe.com/xap/1.0/"
 photoshop:Credit="{esc(CREDIT)}" photoshop:Headline="{esc(title)}" photoshop:Source="grugdigital.com"
 xmpRights:WebStatement="{TERMS}" xmpRights:Marked="True" xmp:Identifier="{esc(url)}">
<dc:title>{alt(title)}</dc:title><dc:description>{alt(desc)}</dc:description>
<dc:creator><rdf:Seq><rdf:li>{CREATOR}</rdf:li></rdf:Seq></dc:creator><dc:rights>{alt(rights)}</dc:rights>
<xmpRights:UsageTerms>{alt(rights + ' Models sold at ' + p['itch'])}</xmpRights:UsageTerms>
<dc:subject><rdf:Bag>{''.join(f'<rdf:li>{esc(k)}</rdf:li>' for k in kw)}</rdf:Bag></dc:subject>
<Iptc4xmpCore:CreatorContactInfo rdf:parseType="Resource"><Iptc4xmpCore:CiUrlWork>{SITE}/</Iptc4xmpCore:CiUrlWork></Iptc4xmpCore:CreatorContactInfo>
<plus:Licensor><rdf:Seq><rdf:li rdf:parseType="Resource"><plus:LicensorURL>{esc(page)}</plus:LicensorURL></rdf:li></rdf:Seq></plus:Licensor>
</rdf:Description></rdf:RDF></x:xmpmeta>
<?xpacket end="w"?>'''
    return x.encode('utf-8')


def meta(p, items):
    """Title and description of each picture of a pack: shared by the XMP above and the pages' alt text (build.py)."""
    n, free = len(items), sum(1 for i in items if i['free'])
    who = 'a blocky avatar' if p['blocky'] else 'an avatar'
    base = f'{p["slug"]}-{p["kw"]}'
    out = {f'{base}-cover.webp': (f'{p["name"]}: {p["kind"]} (asset pack cover)',
                                  f'{p["name"]}, a low-poly 3D asset pack by Grug Digital: {n} {p["kind"]}, {free} of them free. {p["short"]}')}
    for k in (1, 2, 3):
        out[f'{base}-preview-{k}.webp'] = (f'{p["name"]} preview {k}: {who} wearing {p["kind"]}',
                                           f'{who[0].upper() + who[1:]} wearing models from {p["name"]}, a low-poly 3D asset pack by Grug Digital ({n} models, {free} free).')
    out[f'{base}.jpg'] = (f'{p["name"]} by Grug Digital: {n} {p["kind"]}', f'{p["name"]}: {n} low-poly {p["kind"]} by Grug Digital, {free} free to download. {p["formats"]}.')
    return out


def get(url):
    time.sleep(1.5)
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read()


def font(size, weight):
    from fontTools.ttLib import TTFont
    ttf = '/tmp/allo-grug.ttf'
    if not os.path.exists(ttf):
        f = TTFont(os.path.join(ROOT, 'static/fonts/allo-latin.woff2')); f.flavor = None; f.save(ttf)
    ft = ImageFont.truetype(ttf, size)
    try: ft.set_variation_by_axes([min(32, max(9, size)), weight])
    except Exception: pass
    return ft


def tag_existing(p, items):
    """Rewrite the metadata of the pictures already in the repo (no download): python3 src/packs/images.py --tag"""
    page = f'{SITE}/packs/{p["slug"]}/'
    for name, (title, desc) in meta(p, items).items():
        rel = ('static/og/' if name.endswith('.jpg') else f'static/packs/{p["slug"]}/') + name
        f = os.path.join(ROOT, rel)
        im = Image.open(f); im.load()
        x = xmp(p, title, desc, f'{SITE}/{rel}', page)
        if name.endswith('.jpg'): im.save(f, quality=86, optimize=True, progressive=True, xmp=x)
        else: im.save(f, quality=90 if 'cover' in name else 86, method=6, xmp=x)


def share_card(p, cover, items, out):
    """1200x630: the cover at 2x (crisp pixels) on the developers' near-black, with the pack's name and counts."""
    W, H = 1200, 630
    im = Image.new('RGB', (W, H), '#0d0e10'); d = ImageDraw.Draw(im)
    c = cover.convert('RGB').resize((cover.width * 2, cover.height * 2), Image.NEAREST)
    im.paste(c, (56, (H - c.height) // 2))
    x = 56 + c.width + 48; maxw = W - x - 48
    name = p['name']; size = 60
    while font(size, 650).getlength(name) > maxw and size > 36: size -= 2
    lines, cur = [], ''
    for w in name.split(' '):
        t = (cur + ' ' + w).strip()
        if font(size, 650).getlength(t) <= maxw: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur)
    y = 150
    for l in lines:
        d.text((x, y), l, font=font(size, 650), fill='#ecedef'); y += int(size * 1.12)
    y += 18
    n, free = len(items), sum(1 for i in items if i['free'])
    sub = [f'{n} {"blocky " if p["blocky"] else ""}models', f'{free} free to download', p['formats'].split(',')[0].replace(' in metres and in Roblox studs', ' in metres and studs')]
    for s in sub:
        d.text((x, y), s, font=font(30, 450), fill='#9da1a9'); y += 42
    d.rounded_rectangle((x, H - 120, x + 270, H - 66), radius=12, fill='#9be33c')
    d.text((x + 22, H - 110), 'grugdigital.com', font=font(30, 650), fill='#10200a')
    im.save(out, quality=86, optimize=True, progressive=True)


def main(only):
    cfg = json.load(open(os.path.join(HERE, 'packs.json'), encoding='utf-8'))
    items = json.load(open(os.path.join(HERE, 'items.json'), encoding='utf-8'))
    covers = {i['url'].rstrip('/').rsplit('/', 1)[1]: i['cover'] for i in json.load(open(os.path.join(ROOT, 'static/itch-assets.json'), encoding='utf-8'))['items']}
    for p in cfg['packs']:
        if only and p['slug'] not in only: continue
        slug, base = p['slug'], f'{p["slug"]}-{p["kw"]}'
        d = os.path.join(ROOT, 'static/packs', slug); os.makedirs(d, exist_ok=True)
        cover = Image.open(io.BytesIO(get(covers[slug])))
        cover.convert('RGBA').save(os.path.join(d, f'{base}-cover.webp'), quality=90, method=6)
        page = get(p['itch']).decode('utf-8', 'replace')
        box = re.search(r'class="screenshot_list".*?</div>', page, re.S)
        shots = re.findall(r'href="(https://img\.itch\.zone/[^"]+)"', box.group(0)) if box else []
        for n, u in enumerate(shots[:3], 1):
            im = Image.open(io.BytesIO(get(u))); im.seek(0); im = im.convert('RGBA')
            if im.height > 480: im = im.resize((round(im.width * 480 / im.height), 480), Image.LANCZOS)
            im.save(os.path.join(d, f'{base}-preview-{n}.webp'), quality=86, method=6)
        share_card(p, cover, items[slug]['items'], os.path.join(ROOT, 'static/og', f'{base}.jpg'))
        tag_existing(p, items[slug]['items'])
        print(slug, 'cover +', min(3, len(shots)), 'previews + share card, tagged')


HUB_CARD = 'static/og/blocky-hats-and-accessories.jpg'


def hub_card(cfg, items):
    """The share card of /packs/blocky-hats/: the blocky packs' covers in a 3x2 grid."""
    W, H = 1200, 630
    im = Image.new('RGB', (W, H), '#0d0e10')
    blocky = [p for p in cfg['packs'] if p['blocky']][:6]
    cw, ch, g = 372, 295, 12
    x0 = (W - 3 * cw - 2 * g) // 2; y0 = (H - 2 * ch - g) // 2
    for k, p in enumerate(blocky):
        c = Image.open(os.path.join(ROOT, f'static/packs/{p["slug"]}/{p["slug"]}-{p["kw"]}-cover.webp')).convert('RGB').resize((cw, ch), Image.LANCZOS)
        im.paste(c, (x0 + (k % 3) * (cw + g), y0 + (k // 3) * (ch + g)))
    n = sum(len(items[p['slug']]['items']) for p in blocky); f = sum(1 for p in blocky for i in items[p['slug']]['items'] if i['free'])
    rights = '© 2026 Grug Digital. Hats & Headgear and Wings, Capes & Pet Gear textures: Pixel Perfection by XSSheep, CC BY-SA 4.0.'
    p = {'name': 'Blocky hats and accessories', 'kind': 'blocky hats and accessories', 'blocky': True, 'credit': rights[len('© 2026 Grug Digital. '):],
         'itch': 'https://polysw.itch.io/'}
    x = xmp(p, 'Blocky hats and accessories by Grug Digital', f'{len(blocky)} low-poly asset packs of blocky hats, hair, headwear and wings by Grug Digital: {n} models, {f} free.',
            f'{SITE}/{HUB_CARD}', f'{SITE}/packs/blocky-hats/')
    im.save(os.path.join(ROOT, HUB_CARD), quality=86, optimize=True, progressive=True, xmp=x)


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--tag' in a:
        cfg = json.load(open(os.path.join(HERE, 'packs.json'), encoding='utf-8'))
        items = json.load(open(os.path.join(HERE, 'items.json'), encoding='utf-8'))
        for p in cfg['packs']:
            if [s for s in a if s != '--tag'] and p['slug'] not in a: continue
            tag_existing(p, items[p['slug']]['items']); print('tagged', p['slug'])
        hub_card(cfg, items); print('hub card')
    else:
        main(a)
        hub_card(json.load(open(os.path.join(HERE, 'packs.json'), encoding='utf-8')), json.load(open(os.path.join(HERE, 'items.json'), encoding='utf-8')))
