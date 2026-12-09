#!/usr/bin/env python3
"""The character pack pages in the developers' section: /packs/<slug>/ for each pack in characters.json
(today one: Grug Characters: General 1).

    python3 src/packs/characters.py                 # write the pages
    python3 src/packs/characters.py --images DIR    # first: make the pictures from the renders in DIR (see render/README.md)
    python3 src/seo/seo_head.py                     # always after: share card, JSON-LD (Product + FAQPage) and sitemap

Never hand-edit the pages: change characters.json (the words) or this file. The pages wear the developers' modern look,
with the same head, top bar and footer as the accessory pages (HEAD and FOOT in build.py). They exist so that people,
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
    for clip, what in p['anim_shots']:
        out[f'{base(p)}-anim-{clip.lower().replace("_", "-")}.webp'] = (f'A blocky R6 character {what} ({clip} animation)',
                                                                        f'Yara from {p["name"]} playing the {clip} animation, one of the {a} animations every character in the pack has.')
    out[f'{base(p)}.jpg'] = (f'{p["name"]} by Grug Digital: {n} rigged blocky R6 characters', p['desc'])
    return out


def alt(p, name): return meta(p)[f'{base(p)}-{name}.webp'][0]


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
    for clip, _ in p['anim_shots']: save(sq(f'anim-{clip}.png'), f'{base(p)}-anim-{clip.lower().replace("_", "-")}.webp')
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
         f'{p["count"]} rigged blocky R6 characters ({p["main"]} main and {p["bonus"]} bonus), each with {p["anims"]} animations. For every character you get a .glb file, '
         'its Roblox classic shirt and pants templates (585 x 559), and the pack has an R6 setup script for Roblox Studio.'),
        ('Are these real 3D models or just renders?',
         'Real 3D models. Each character is a rigged glTF 2.0 (.glb) file with its animations inside, which you can open, edit and use in a game. The pictures on this page are rendered from those same files.'),
        ('Do they work in Roblox Studio?',
         'Yes. Import the .glb with the 3D Importer, select the model and run the R6 setup script in the Command Bar: it names the parts, adds the Motor6D joints and an R6 Humanoid. '
         'You can also upload the shirt and pants templates to dress a standard avatar.'),
        ('Can I use them outside Roblox, in Godot, Unity, Unreal or Blender?',
         'Yes. They are plain glTF 2.0 files: Godot and Blender open .glb directly, Unreal Engine 5 imports glTF, and Unity reads it with a glTF importer package such as glTFast. '
         'The animations come in as separate clips.'),
        ('Are they R6 or R15?',
         'R6: six parts (Head, Torso, two arms, two legs) under a HumanoidRootPart, with the pivots of the R6 Motor6D joints. Each body part is a rigid mesh moved by its joint, as in Roblox R6, so there is no skinned mesh; in Unity use it as a Generic rig.'),
        ('What scale are they?',
         '1 unit = 1 stud, the Roblox scale, with the origin at the HumanoidRootPart (the middle of the torso). The rig faces -Z with the right arm on +X.'),
        ('Which animations are included?',
         f'All {p["anims"]}, in every character: ' + ', '.join(a for _, g in p['anim_groups'] for a in g) + '.'),
        ('Is there an FBX version?',
         'No, the pack is GLB (glTF 2.0). If your tool needs FBX, open the .glb in Blender and export FBX from there.'),
        ('Can I use them in a game I sell?',
         'Yes. Use them in any personal or commercial project. Please don’t resell or redistribute the files themselves.'),
        ('Can I try one before buying?',
         f'Yes. {f["name"]} is free: the same rigged .glb with all {p["anims"]} animations, his shirt and pants templates and the setup script. He is the free download on the itch.io page, which also has a 3D previewer of the ten main characters.'),
        ('Was AI used to make them?',
         'For the outfit textures: they were painted with AI (Google Gemini) in the Grug Avatar Studio. The animations are retargeted from Quaternius’s CC0 Universal Animation Library. The models and rigs are Grug Digital’s.'),
        ('How much is it?',
         f'{p["price"]} on itch.io (sale prices show there), or in the {p["bundle"]["name"]} on itch.io: {p["bundle"]["line"].lower()}.'),
    ]


def page(p):
    n, a, f = p['count'], p['anims'], p['free']
    url = f'/packs/{p["slug"]}/'
    s = B.HEAD.format(title=e(p['title']), desc=e(p['desc']), url=url)
    s = s.replace('</style>', '''.hero{margin:0;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:#efefef}
.hero img{width:100%;height:auto}
.cast{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
.cast figure{margin:0;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--panel)}
.cast img{width:100%;height:auto;background:#efefef}
.cast figcaption{padding:10px 14px 14px;font-size:.9rem;color:var(--mute)}
.cast figcaption b{display:block;color:var(--text);font:600 1.02rem/1.3 var(--display)}
.cast.seven{grid-template-columns:repeat(7,minmax(0,1fr))}
.free{display:grid;grid-template-columns:260px minmax(0,1fr);gap:28px;align-items:center;border:1px solid var(--line);border-radius:16px;background:var(--panel);padding:22px}
.free img{border-radius:12px;background:#efefef}
.free p{color:var(--mute);margin-top:8px}
.free ul{margin:12px 0 0;padding-left:20px;color:var(--mute)}
.steps2{margin:0;padding-left:22px;color:var(--mute)}
.steps2 li{margin-top:6px}
@media (max-width:940px){.cast,.cast.seven{grid-template-columns:repeat(3,minmax(0,1fr))}.free{grid-template-columns:1fr}}
@media (max-width:520px){.cast,.cast.seven{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style>''', 1)
    rows = ''.join(f'<div class="grp"><h3>{e(t)} <span class="mute">({len(g)})</span></h3><table class="items"><thead><tr><th>Animation</th><th class="d">Clip name in the file</th></tr></thead><tbody>'
                   + ''.join(f'<tr><td class="n">{e(anim_label(c))}<small>{e(c)}</small></td><td class="d"><code>{e(c)}</code></td></tr>' for c in g) + '</tbody></table></div>'
                   for t, g in p['anim_groups'])
    cast = ''.join(f'<figure><img src="{img(p, c["id"])}" alt="{e(alt(p, c["id"]))}" width="360" height="360" loading="lazy">'
                   f'<figcaption><b>{e(c["name"])}{" · Free" if c.get("free") else ""}</b>{e(c["outfit"][0].upper() + c["outfit"][1:])}</figcaption></figure>' for c in p['characters'])
    shots = ''.join(f'<figure><img src="{img(p, "anim-" + clip.lower().replace("_", "-"))}" alt="{e(alt(p, "anim-" + clip.lower().replace("_", "-")))}" width="360" height="360" loading="lazy">'
                    f'<figcaption><b>{e(anim_label(clip))}</b><code>{e(clip)}</code></figcaption></figure>' for clip, _ in p['anim_shots'])
    use = [('Roblox Studio', '<ol class="steps2"><li>Import the character’s .glb with the 3D Importer (Import 3D).</li><li>Select the imported model, open View › Command Bar, paste the R6 setup script and press Enter.</li>'
            '<li>The script names the parts, adds the Motor6D joints and an R6 Humanoid, so normal R6 animations and Humanoid movement work.</li></ol>'),
           ('Godot and Blender', '<p>Open the .glb directly (Godot: drag it into the project; Blender: File › Import › glTF 2.0). The animations arrive as separate clips: in Godot they are in the AnimationPlayer.</p>'),
           ('Unity and Unreal', '<p>Unreal Engine 5 imports glTF. Unity reads it with a glTF importer package such as glTFast. Each body part is a rigid mesh on its joint, so in Unity use it as a Generic rig.</p>'),
           ('Licence', f'<p>Use the characters in any personal or commercial project, free or paid. Please don’t resell or redistribute the files. {e(p["credit"])}</p>')]
    specs = [('Characters', f'{n}: {p["main"]} main and {p["bonus"]} bonus'), ('Animations', f'{a} per character, inside each .glb'),
             ('Format', 'glTF 2.0 binary (.glb), one file per character'), ('Rig', 'Roblox R6: HumanoidRootPart › Torso › Head, Right Arm, Left Arm, Right Leg, Left Leg'),
             ('Joints', 'R6 Motor6D pivots: RootJoint, Neck, Right and Left Shoulder, Right and Left Hip'), ('Scale', '1 unit = 1 stud, origin at the HumanoidRootPart, facing -Z'),
             ('Textures', 'Shirt, pants and face inside each .glb (shirt and pants with normal maps), plus the Roblox shirt and pants templates (585 x 559) as PNG'),
             ('Roblox', 'R6 setup script for Roblox Studio (Command Bar)'), ('Engines', 'Roblox Studio, Godot, Unity, Unreal Engine, Blender'), ('Price', f'{p["price"]} on itch.io; {f["name"]} free')]
    s += f'''<header class="top">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/packs/">Asset packs</a> › Characters › {e(p["name"])}</nav>
    <h1>{e(p["name"])}</h1>
    <p class="sub">{n} rigged blocky R6 characters, {a} animations each, as GLB. {e(f["name"])} is free.</p>
    <p class="lead">{e(p["intro"])}</p>
    <div class="cta"><a class="btn lg go" href="{e(p["itch"])}" target="_blank" rel="noopener">Get it on itch.io · {e(p["price"])}</a><a class="btn lg" href="#free">Download {e(f["name"])} free</a><a class="btn lg" href="#characters">See the characters</a></div>
    <p class="fine">{e(p["price"])} for all {n} on itch.io (sale prices show there), or {e(p["bundle"]["line"].lower())} in the <a href="{e(p["bundle"]["url"])}" target="_blank" rel="noopener">{e(p["bundle"]["name"])}</a>. The itch.io page has a 3D previewer of the ten main characters and {e(f["name"])} as a free download.</p>
  </div>
</header>

<section class="sec tight">
  <div class="wrap">
    <figure class="hero"><img src="{img(p, "lineup")}" alt="{e(alt(p, "lineup"))}" width="1200" height="360"></figure>
  </div>
</section>

<section class="sec tight">
  <div class="wrap">
    <div class="facts four">
      <div><b>{n}</b><p>rigged blocky R6 characters</p></div>
      <div><b>{a}</b><p>animations in every character</p></div>
      <div><b>GLB</b><p>glTF 2.0, 1 unit = 1 stud</p></div>
      <div><b>R6</b><p>joint pivots, setup script for Roblox Studio</p></div>
    </div>
  </div>
</section>

<section class="sec" id="characters">
  <div class="wrap">
    <div class="sec-head"><h2>The ten main characters</h2><p>{e(p["best"])} The pack also has {p["bonus"]} bonus characters, set up the same way.</p></div>
    <div class="cast">{cast}</div>
  </div>
</section>

<section class="sec" id="animations">
  <div class="wrap">
    <div class="sec-head"><h2>{a} animations in every character</h2><p>The clips are inside each .glb, named as below, and the same in all {n} characters, so one animation setup drives the whole cast.</p></div>
    <div class="cast seven" style="margin-bottom:40px">{shots}</div>
    {rows}
  </div>
</section>

<section class="sec" id="free">
  <div class="wrap">
    <div class="sec-head"><h2>{e(f["name"])} is free</h2><p>Try one character in your own game before you buy the pack.</p></div>
    <div class="free">
      <img src="{img(p, f["id"])}" alt="{e(alt(p, f["id"]))}" width="260" height="260" loading="lazy">
      <div>
        <h3>{e(f["name"])}: the free character from {e(p["name"])}</h3>
        <p>{e(f["what"])}</p>
        <ul><li>{e(f["name"])}.glb, rigged, {a} animations, 1 unit = 1 stud</li><li>shirt.png and pants.png (585 x 559 Roblox templates) and the face texture</li><li>R6-setup.lua for Roblox Studio, and a readme</li></ul>
        <div class="cta" style="margin-top:18px"><a class="btn go" href="{e(p["itch"])}" target="_blank" rel="noopener">Download {e(f["name"])} free on itch.io</a><a class="btn" href="{e(p["itch"])}" target="_blank" rel="noopener">Get all {n} · {e(p["price"])}</a></div>
      </div>
    </div>
  </div>
</section>

<section class="sec" id="use">
  <div class="wrap">
    <div class="sec-head"><h2>Using them in your game</h2><p>The same .glb works in Roblox Studio and in other engines.</p></div>
    <div class="facts two">{"".join(f"<div><h3>{e(t)}</h3>{b}</div>" for t, b in use)}</div>
  </div>
</section>

<section class="sec" id="specs">
  <div class="wrap">
    <div class="sec-head"><h2>Specifications</h2><p>Everything in the download, in one place.</p></div>
    <table class="which"><tbody>{"".join(f"<tr><td>{e(k)}</td><td>{e(v)}</td></tr>" for k, v in specs)}</tbody></table>
  </div>
</section>

<section class="sec faq" id="questions">
  <div class="wrap">
    <div class="sec-head"><h2>Questions</h2><p>Anything else: <a href="/support.html">Help and contact</a>.</p></div>
    <div class="facts two">{"".join(f"<div><h3>{e(q)}</h3><p>{e(a_)}</p></div>" for q, a_ in faq(p))}</div>
    <div class="cta" style="margin-top:26px"><a class="btn go" href="{e(p["itch"])}" target="_blank" rel="noopener">Get {e(p["name"])} on itch.io</a></div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="sec-head"><h2>More from Grug Digital</h2><p>More characters, and hats for the same blocky head. <a href="/packs/">Every pack</a>.</p></div>
    <div class="facts">{"".join(f'<div><h3><a href="{e(r["url"])}"{"" if r["url"].startswith("/") else " target=_blank rel=noopener"}>{e(r["name"])}</a></h3><p>{e(r["short"])}</p></div>' for r in p["related"])}</div>
  </div>
</section>
'''
    return s + B.FOOT


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--images' in a:
        src = a[a.index('--images') + 1]
        for p in PACKS: make_images(p, src)
    for p in PACKS: B.write(f'packs/{p["slug"]}/index.html', page(p))
    print('now run: python3 src/seo/seo_head.py')
