#!/usr/bin/env python3
"""The character pack pages in the developers' section: /packs/<slug>/ for each pack in characters.json
(today one: Grug Characters: General 1).

    python3 src/packs/characters.py                 # write the pages
    python3 src/packs/characters.py --images DIR    # first: make the pictures from the renders in DIR (see render/README.md)
    python3 src/seo/seo_head.py                     # always after: share card, JSON-LD (Product + FAQPage) and sitemap

Never hand-edit the pages: change characters.json (the words) or this file. The pages wear the storefront's catalog
look (brand kit v3: static/grug/grug.css + site.css, the s-* detail-page pieces at the bottom of site.css), with the
storefront's nav, follow card and footer: keep those in step with packs/index.html. They exist so that people,
search engines and AI assistants (ChatGPT search reads the page's HTML, not what scripts add) find one plain page that
says exactly what is in the pack: so everything is written into the HTML, the facts are stated once and plainly, and
the questions people ask are answered on the page (the same answers go into the FAQPage JSON-LD).
"""
import html, importlib.util, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('pack_build', os.path.join(HERE, 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
CFG = json.load(open(os.path.join(HERE, 'characters.json'), encoding='utf-8'))
PACKS = CFG['packs']
SITE = 'https://grugdigital.com'
e = lambda s: html.escape(str(s), quote=True)


def base(p): return f'{p["slug"]}-{p["kw"]}'
def img(p, name, ext='webp'): return f'/static/packs/{p["slug"]}/{base(p)}-{name}.{ext}'
def og(p): return f'static/og/{base(p)}.jpg'
LABELS = {'Jump': 'Jump (whole)', 'Jump_Loop': 'Jump, in the air', 'Death01': 'Death', 'Spell_Simple_Shoot': 'Cast a spell', 'PickUp_Table': 'Pick up', 'Hit_Chest': 'Hit in the chest'}
def anim_label(a): return LABELS.get(a) or a.replace('_Loop', '').replace('_Fwd', ' forward').replace('_', ' ').replace('Death01', 'Death').replace('PickUp', 'Pick up').strip()


def meta(p):
    """Title and description of every picture: the alt text on the page and the XMP in the file."""
    n, a = p['count'], p['anims']
    out = {f'{base(p)}-lineup.webp': (f'{p["name"]}: ten blocky R6 characters standing together',
                                      f'The ten main characters of {p["name"]} by Grug Digital, rigged blocky R6 characters in a group: ' +
                                      ', '.join(f'{c["name"]} ({c["outfit"]})' for c in p['characters']) + '.'),
           f'{base(p)}-cover.webp': (f'{p["name"]} cover: {n} rigged blocky R6 characters',
                                     f'{p["name"]} by Grug Digital: {n} rigged blocky R6 characters with {a} animations each, as GLB.')}
    for c in p['characters']:
        out[f'{base(p)}-{c["id"]}.webp'] = (f'{c["name"]}, a rigged blocky R6 character from {p["name"]}',
                                            f'{c["name"]} from {p["name"]} by Grug Digital: a blocky R6 character in a {c["outfit"]}, rigged with {a} animations, as a GLB file.')
    for _, g in p['anim_groups']:
        for clip in g:
            c = next(c for c in p['characters'] if c['id'] == p['anim_cast'][clip])
            for suf in ('', '-still'):
                out[f'{base(p)}-anim-{clip.lower().replace("_", "-")}{suf}.webp'] = (
                    f'{c["name"]} playing the {clip} animation ({anim_label(clip).lower()}), a blocky R6 character from {p["name"]}',
                    f'{c["name"]} from {p["name"]} by Grug Digital playing the {clip} animation, one of the {a} animations inside every character’s .glb.')
    out[f'{base(p)}-lineup-dance.webp'] = (f'{p["name"]}: the ten main blocky R6 characters dancing (Dance_Loop)',
                                           f'The ten main characters of {p["name"]} by Grug Digital playing the Dance_Loop animation together.')
    out[f'{base(p)}.jpg'] = (f'{p["name"]} by Grug Digital: {n} rigged blocky R6 characters', p['desc'])
    return out


def alt(p, name): return meta(p)[f'{base(p)}-{name}.webp'][0]
def clip_slug(c): return 'anim-' + c.lower().replace('_', '-')
def anim_images(p): return [clip_slug(c) for _, g in p['anim_groups'] for c in g]
def who(p, cid): return next(c for c in p['characters'] if c['id'] == cid)


def xmp(p, title, desc, url):
    """The XMP fields Google Images reads (Creator, Credit Line, Copyright), as src/packs/images.py writes them."""
    x = lambda s: s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')
    alt_ = lambda s: f'<rdf:Alt><rdf:li xml:lang="x-default">{x(s)}</rdf:li></rdf:Alt>'
    rights = '© 2026 Grug Digital. All rights reserved.'
    kw = [p['name'], 'blocky R6 characters', 'R6 character', 'rigged character', 'animated character', 'GLB', 'Roblox', 'Godot', 'Unity',
          'Unreal Engine', 'Blender', 'low poly', 'game assets', 'NPC', 'Grug Digital']
    return f'''<?xpacket begin="﻿" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"
 xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/" xmlns:Iptc4xmpCore="http://iptc.org/std/Iptc4xmpCore/1.0/xmlns/"
 xmlns:plus="http://ns.useplus.org/ldf/xmp/1.0/" xmlns:xmp="http://ns.adobe.com/xap/1.0/"
 photoshop:Credit="Grug Digital (grugdigital.com)" photoshop:Headline="{x(title)}" photoshop:Source="grugdigital.com"
 xmpRights:WebStatement="{SITE}/terms.html" xmpRights:Marked="True" xmp:Identifier="{x(url)}">
<dc:title>{alt_(title)}</dc:title><dc:description>{alt_(desc)}</dc:description>
<dc:creator><rdf:Seq><rdf:li>Grug Digital</rdf:li></rdf:Seq></dc:creator><dc:rights>{alt_(rights)}</dc:rights>
<xmpRights:UsageTerms>{alt_(rights + ' Models sold at ' + p['itch'])}</xmpRights:UsageTerms>
<dc:subject><rdf:Bag>{''.join(f'<rdf:li>{x(k)}</rdf:li>' for k in kw)}</rdf:Bag></dc:subject>
<Iptc4xmpCore:CreatorContactInfo rdf:parseType="Resource"><Iptc4xmpCore:CiUrlWork>{SITE}/</Iptc4xmpCore:CiUrlWork></Iptc4xmpCore:CreatorContactInfo>
<plus:Licensor><rdf:Seq><rdf:li rdf:parseType="Resource"><plus:LicensorURL>{x(SITE + "/packs/" + p["slug"] + "/")}</plus:LicensorURL></rdf:li></rdf:Seq></plus:Licensor>
</rdf:Description></rdf:RDF></x:xmpmeta>
<?xpacket end="w"?>'''.encode('utf-8')


def make_images(p, src):
    """From the renders in src (render/README.md): lineup.png (1600x900), cover.png (630x500), og.png (1200x630),
    char-<id>.png and anim-<Clip>.png (600x600 each)."""
    from PIL import Image, ImageDraw
    d = os.path.join(ROOT, 'static/packs', p['slug']); os.makedirs(d, exist_ok=True)
    M = meta(p)
    def save(im, name, q=86):
        rel = f'static/packs/{p["slug"]}/{name}'; t, desc = M[name]
        im.save(os.path.join(ROOT, rel), quality=q, method=6, xmp=xmp(p, t, desc, f'{SITE}/{rel}'))
    sq = lambda f: Image.open(os.path.join(src, f)).convert('RGB').crop((75, 40, 525, 490)).resize((360, 360), Image.LANCZOS)
    save(Image.open(os.path.join(src, 'lineup.png')).convert('RGB').crop((0, 225, 1600, 705)).resize((1200, 360), Image.LANCZOS), f'{base(p)}-lineup.webp', 88)
    save(Image.open(os.path.join(src, 'cover.png')).convert('RGB'), f'{base(p)}-cover.webp', 88)
    for c in p['characters']: save(sq(f'char-{c["id"]}.png'), f'{base(p)}-{c["id"]}.webp')
    # the animations: animated WebPs (and a still of each, for reduced motion) made by render/anims.py into <src>/webp/
    def save_anim(srcfile, name):
        rel = f'static/packs/{p["slug"]}/{name}'; t, desc = M[name]
        im = Image.open(srcfile); frames, dur = [], []
        for k in range(getattr(im, 'n_frames', 1)):
            im.seek(k); frames.append(im.convert('RGB')); dur.append(im.info.get('duration', 80))
        frames[0].save(os.path.join(ROOT, rel), save_all=True, append_images=frames[1:], duration=dur, loop=0, quality=80, method=6,
                       xmp=xmp(p, t, desc, f'{SITE}/{rel}'))
    W = os.path.join(src, 'webp')
    for _, g in p['anim_groups']:
        for clip in g:
            save_anim(os.path.join(W, f'{clip}.webp'), f'{base(p)}-{clip_slug(clip)}.webp')
            save(Image.open(os.path.join(W, f'{clip}-still.webp')).convert('RGB'), f'{base(p)}-{clip_slug(clip)}-still.webp')
    save_anim(os.path.join(W, 'lineup-dance.webp'), f'{base(p)}-lineup-dance.webp')
    # the share card: the lineup with the name and the counts on a dark strip
    W, H = 1200, 630
    card = Image.new('RGB', (W, H), '#0d0e10'); card.paste(Image.open(os.path.join(src, 'og.png')).convert('RGB').crop((0, 40, 1200, 520)), (0, 0))
    dr = ImageDraw.Draw(card); F = B.pack_images.font
    dr.text((48, 500), p['name'], font=F(46, 650), fill='#ecedef')
    dr.text((48, 562), f'{p["count"]} rigged blocky R6 characters · {p["anims"]} animations each · GLB', font=F(28, 450), fill='#9da1a9')
    dr.rounded_rectangle((W - 318, 512, W - 48, 566), radius=12, fill='#9be33c')
    dr.text((W - 296, 520), 'grugdigital.com', font=F(30, 650), fill='#10200a')
    t, desc = M[f'{base(p)}.jpg']
    card.save(os.path.join(ROOT, og(p)), quality=86, optimize=True, progressive=True, xmp=xmp(p, t, desc, f'{SITE}/{og(p)}'))
    print('pictures for', p['slug'])


def faq(p):
    """The questions people (and AI assistants) ask about the pack, answered plainly. Also the FAQPage JSON-LD."""
    f = p['free']
    return [
        ('What is in Grug Characters: General 1?',
         f'{p["count"]} rigged blocky R6 characters ({p["main"]} main, {p["bonus"]} bonus), each a .glb with {p["anims"]} animations and its Roblox shirt and pants templates. Plus an R6 setup script for Roblox Studio.'),
        ('Are these real 3D models or just renders?',
         'Real 3D models: rigged .glb files you can open, edit and put in a game. The pictures here are rendered from them.'),
        ('Do they work in Roblox Studio?',
         'Yes. Import the .glb with the 3D Importer and run the R6 setup script in the Command Bar: it adds the Motor6D joints and an R6 Humanoid. The shirt and pants templates also dress a standard avatar.'),
        ('Can I use them outside Roblox, in Godot, Unity, Unreal or Blender?',
         'Yes. Godot and Blender open .glb directly, Unreal Engine 5 imports glTF, and Unity reads it with a glTF importer such as glTFast. The animations come in as separate clips.'),
        ('Are they R6 or R15?',
         'R6: six rigid parts (Head, Torso, two arms, two legs) under a HumanoidRootPart, on the R6 Motor6D pivots. No skinned mesh, so in Unity use a Generic rig.'),
        ('What scale are they?',
         '1 unit = 1 stud (Roblox scale), origin at the HumanoidRootPart, facing -Z.'),
        ('Is there an FBX version?',
         'No, GLB (glTF 2.0). Blender can export FBX from it.'),
        ('Can I use them in a game I sell?',
         'Yes, in any personal or commercial project. Please don’t resell or redistribute the files.'),
        ('Can I try one before buying?',
         f'Yes. {f["name"]} is the free download on the itch.io page, with all {p["anims"]} animations. The page also has a 3D previewer of the ten main characters.'),
        ('Was AI used to make them?',
         'For the outfit textures, painted with Google Gemini in the Grug Avatar Studio. The animations are retargeted from Quaternius’s CC0 Universal Animation Library.'),
        ('How much is it?',
         f'{p["price"]} on itch.io, or in the {p["bundle"]["name"]}: {p["bundle"]["line"].lower()}.'),
    ]


STORE_HEAD = """<!DOCTYPE html>
<html lang="en" data-g-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="icon" href="/favicon.png">
<link rel="canonical" href="https://grugdigital.com{url}">
<meta name="theme-color" content="#FFC833">
<link rel="stylesheet" href="/static/grug/grug.css">
<link rel="stylesheet" href="/static/grug/menu.css">
<link rel="stylesheet" href="/static/grug/jub.css">
<link rel="stylesheet" href="/static/grug/site.css">
<script src="/static/grug/grug.js" defer></script>
<script src="/static/grug/menu.js" defer></script>
<script src="/static/grug/jub.js" defer></script>
</head>
"""

STORE_FOOT = """<footer class="g-footer">
  <span class="g-brandmark" aria-hidden="true"></span>
  <p class="g-footer-small">© 2026 Grug Digital. Not sponsored or endorsed by Roblox Corporation.</p>
  <div class="g-footer-cols">
    <ul>
      <li><a href="/packs/">Packs</a></li>
      <li><a href="/gold/">Grug Gold</a></li>
      <li><a href="/wallet/">Wallet</a></li>
    </ul>
    <ul>
      <li><a href="/toolbox/">Tools</a></li>
      <li><a href="/studio/">Character Studio</a></li>
      <li><a href="/restaurants/">For restaurants</a></li>
    </ul>
    <ul>
      <li><a href="https://discord.gg/3ENePvNGJy" rel="noopener">Discord</a></li>
      <li><a href="https://polysw.itch.io/" rel="noopener">itch.io</a></li>
      <li><a href="https://www.youtube.com/@PolySwitchOfficial" rel="noopener">YouTube</a></li>
    </ul>
    <ul>
      <li><a href="/directory/">Site directory</a></li>
      <li><a href="/history/">Site history</a></li>
      <li><a href="/support.html">Help</a></li>
      <li><a href="/privacy.html">Privacy</a></li>
      <li><a href="/terms.html">Terms</a></li>
    </ul>
  </div>
</footer>
</body>
</html>
"""


def page(p):
    """The storefront's catalog look (brand kit v3, static/grug/grug.css + site.css): a detail page that opens with a
    band in the Characters colour (yellow, CATS in site.js), cover cards with their names underneath, pills, and a few
    words per card. The facts are all on the page as plain HTML (short tables and one-line answers) for search engines
    and AI assistants, which read the HTML and not what scripts add."""
    n, a, f = p['count'], p['anims'], p['free']
    url = f'/packs/{p["slug"]}/'
    itch = e(p['itch'])
    cast = ''.join(
        f'<a class="g-item" href="{itch}" rel="noopener">'
        + (f'<div class="g-sticker g-sticker--fun" data-g-accent="lime"><span>Free</span><b>Try me</b></div>' if c.get('free') else '')
        + f'<div class="g-cover s-sq"><img class="s-art" src="{img(p, c["id"])}" alt="{e(alt(p, c["id"]))}" width="360" height="360" loading="lazy"></div>'
        f'<h3 class="g-title"><b>{e(c["name"])}</b> <span class="g-by">{e(c["short"])}</span></h3></a>' for c in p['characters'])
    def anim_card(c):
        ch = who(p, p['anim_cast'][c]); a_ = clip_slug(c)
        return (f'<div class="g-item"><div class="g-cover s-sq"><picture><source media="(prefers-reduced-motion: reduce)" srcset="{img(p, a_ + "-still")}">'
                f'<img class="s-art" src="{img(p, a_)}" alt="{e(alt(p, a_))}" width="320" height="320" loading="lazy"></picture></div>'
                f'<h3 class="g-title"><b>{e(anim_label(c))}</b> <span class="g-by g-mono">{e(c)}</span></h3></div>')
    moves = ''.join(f'<h3 class="g-h4 s-group">{e(t)}</h3><div class="g-grid g-grid--4">' + ''.join(anim_card(c) for c in g) + '</div>' for t, g in p['anim_groups'])
    use = [('Roblox Studio', 'Import the .glb with the 3D Importer, then run the R6 setup script in the Command Bar. It adds the joints and an R6 Humanoid.'),
           ('Godot', 'Drag the .glb into your project. The animations are in its AnimationPlayer.'),
           ('Blender', 'File › Import › glTF 2.0.'),
           ('Unreal Engine 5', 'Import the .glb (glTF).'),
           ('Unity', 'Use a glTF importer such as glTFast, as a Generic rig.')]
    specs = [('Characters', f'{n}: {p["main"]} main, {p["bonus"]} bonus'), ('Animations', f'{a} in every character, inside the .glb'),
             ('File', 'GLB (glTF 2.0), one per character'), ('Rig', 'Roblox R6: HumanoidRootPart, Torso, Head, two arms, two legs'),
             ('Joints', 'R6 Motor6D pivots: RootJoint, Neck, Shoulders, Hips'), ('Scale', '1 unit = 1 stud'),
             ('Clothes', 'Roblox shirt and pants templates (585 x 559 PNG) for every character'), ('Roblox', 'R6 setup script for Roblox Studio'),
             ('Licence', 'Any personal or commercial project. Don’t resell the files.'), ('Made with', p['credit'])]
    qa = ''.join(f'<div><h3 class="g-h4">{e(q)}</h3><p>{e(ans)}</p></div>' for q, ans in faq(p))
    s = STORE_HEAD.format(title=e(p['title']), desc=e(p['desc']), url=url)
    s += f"""<body class="g-root" data-g-accent="yellow">
<header class="g-band g-has-pattern">
  <div class="g-pattern" data-g-pattern="diamond"></div>
  <nav class="g-nav" aria-label="Grug Digital">
    <a href="/" aria-label="Grug Digital home"><span data-g-logo="lockup" data-g-scheme="ink"></span></a>
    <div class="g-nav-links">
      <a class="g-btn g-btn--ink g-btn--sm" href="/gold/"><i data-g-icon="gem"></i>Gold</a>
      <button class="gm-open" type="button" aria-label="Menu" aria-expanded="false" aria-controls="gmenu"><span></span><span></span><span></span></button>
    </div>
  </nav>
  <div class="s-band-body">
    <nav class="g-crumbs" aria-label="Breadcrumb"><a href="/packs/">Packs</a><i data-g-icon="arrow_right"></i><span>Characters</span></nav>
    <h1 class="g-shout s-name">{e(p["name"])}</h1>
    <p class="s-sub">{n} rigged blocky R6 characters · {a} animations each · GLB</p>
    <div class="s-row">
      <a class="g-btn g-btn--ink g-btn--lg" href="{itch}" rel="noopener"><i data-g-icon="shopping_bag"></i>Get all {n} <span class="g-price">{e(p["price"])}</span></a>
      <a class="g-btn g-btn--outline g-btn--lg" href="#free"><i data-g-icon="gift"></i>{e(f["name"])} is free</a>
    </div>
  </div>
</header>
<main>
  <div class="s-col s-top">

    <div class="g-item is-wide">
      <div class="g-cover s-line"><picture><source media="(prefers-reduced-motion: reduce)" srcset="{img(p, "lineup")}"><img class="s-art" src="{img(p, "lineup-dance")}" alt="{e(alt(p, "lineup-dance"))}" width="1200" height="360"></picture></div>
      <p class="g-title"><b>The ten main characters</b> <span class="g-by">and {p["bonus"]} bonus ones in the pack</span></p>
    </div>

    <div class="g-grid g-grid--4 s-facts s-gap">
      <a class="g-item" href="#characters" data-g-accent="yellow"><div class="g-cover"><div class="g-pattern" data-g-pattern="diamond"></div><span class="g-cover-icon"><i data-g-icon="people"></i></span><span class="g-cover-word">{n}</span></div><h2 class="g-title"><b>Characters</b> <span class="g-by">rigged R6</span></h2></a>
      <a class="g-item" href="#animations" data-g-accent="purple"><div class="g-cover"><div class="g-pattern" data-g-pattern="wave"></div><span class="g-cover-icon"><i data-g-icon="play"></i></span><span class="g-cover-word">{a}</span></div><h2 class="g-title"><b>Animations</b> <span class="g-by">in every one</span></h2></a>
      <div class="g-item" data-g-accent="teal"><div class="g-cover"><div class="g-pattern" data-g-pattern="voronoi"></div><span class="g-cover-icon"><i data-g-icon="cube"></i></span><span class="g-cover-word">GLB</span></div><h2 class="g-title"><b>1 unit = 1 stud</b> <span class="g-by">glTF 2.0</span></h2></div>
      <div class="g-item" data-g-accent="pink"><div class="g-cover"><div class="g-pattern" data-g-pattern="star"></div><span class="g-cover-icon"><i data-g-icon="shirt"></i></span><span class="g-cover-word">Shirts</span></div><h2 class="g-title"><b>Roblox templates</b> <span class="g-by">shirt and pants</span></h2></div>
    </div>

    <section class="s-sec" id="characters">
      <div class="s-head"><h2 class="g-h2">The characters</h2><a class="g-pill" href="{itch}" rel="noopener">See them in 3D</a></div>
      <div class="g-grid g-grid--4">{cast}</div>
    </section>

    <section class="s-sec" id="animations">
      <div class="s-head"><h2 class="g-h2">{a} animations</h2><span class="g-small">in every character, same names</span></div>
      {moves}
    </section>

    <section class="s-sec g-card s-free" id="free">
      <img src="{img(p, f["id"])}" alt="{e(alt(p, f["id"]))}" width="360" height="360" loading="lazy">
      <div>
        <h2 class="g-h2">{e(f["name"])} is free</h2>
        <p class="g-lede">The same rigged .glb, all {a} animations, his shirt and pants and the setup script.</p>
        <div class="s-row s-left">
          <a class="g-btn g-btn--primary g-btn--lg" href="{itch}" rel="noopener"><i data-g-icon="arrow_down_to_bracket"></i>Download {e(f["name"])}</a>
          <a class="g-btn g-btn--lg" href="{itch}" rel="noopener">Get all {n} <span class="g-price">{e(p["price"])}</span></a>
        </div>
      </div>
    </section>

    <section class="s-sec" id="use">
      <div class="s-head"><h2 class="g-h2">Works in</h2></div>
      <div class="g-card"><table class="s-compare"><tbody>{"".join(f"<tr><td>{e(k)}</td><td>{e(v)}</td></tr>" for k, v in use)}</tbody></table></div>
    </section>

    <section class="s-sec" id="specs">
      <div class="s-head"><h2 class="g-h2">What’s in it</h2></div>
      <div class="g-card"><table class="s-compare"><tbody>{"".join(f"<tr><td>{e(k)}</td><td>{e(v)}</td></tr>" for k, v in specs)}</tbody></table></div>
    </section>

    <section class="s-sec" id="questions">
      <div class="s-head"><h2 class="g-h2">Questions</h2><a class="g-pill" href="/support.html">Help</a></div>
      <div class="g-card s-qa">{qa}</div>
    </section>

    <section class="s-sec g-card s-join">
      <h2 class="g-h2">Get new packs and tools first</h2>
      <div class="s-row">
        <a class="g-btn g-btn--primary" data-g-accent="blue" href="https://discord.gg/3ENePvNGJy" rel="noopener"><i data-g-icon="speech_bubble"></i>Join the Discord</a>
        <a class="g-btn g-btn--primary" data-g-accent="orange" href="https://polysw.itch.io/" rel="noopener"><i data-g-icon="heart"></i>Follow on itch.io</a>
      </div>
    </section>

  </div>
</main>
"""
    return s + STORE_FOOT


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--images' in a:
        src = a[a.index('--images') + 1]
        for p in PACKS: make_images(p, src)
    for p in PACKS: B.write(f'packs/{p["slug"]}/index.html', page(p))
    print('now run: python3 src/seo/seo_head.py')
