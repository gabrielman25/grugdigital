#!/usr/bin/env python3
"""Search and sharing tags for the site's pages, plus sitemap.xml (with images) and robots.txt.

    python3 src/seo/seo_head.py

For each page in PAGES it writes one block in <head>, between <!-- seo --> and <!-- /seo -->: Open Graph and Twitter
cards (the picture other sites, Discord and chats show for a link), and JSON-LD structured data (Grug Digital as the
organisation, the games, the studios, and the promotional images with their creator, credit and copyright). Running it
again replaces the block, so it's safe to re-run, and it must be re-run after src/character/build.py regenerates the two
studio pages (/character/ and /agents/studio/). The games come from GAMES in arcade/arcade.js (read with node), the image texts from images.json.
See src/seo/README.md.
"""
import html, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = 'https://grugdigital.com'
TODAY = '2026-11-26'
IMAGES = {k: v for k, v in json.load(open(os.path.join(ROOT, 'src/seo/images.json'), encoding='utf-8')).items() if not k.startswith('_')}
COPYRIGHT = '© 2026 Grug Digital. All rights reserved.'
KEYWORDS = 'Grug Digital, custom avatar, Roblox alternative, Roblox asset creator, free 3D game assets, Roblox avatar maker, R6 avatar, blocky games, browser games, low poly'
ORG = {'@type': 'Organization', '@id': SITE + '/#org', 'name': 'Grug Digital', 'alternateName': 'Grug', 'url': SITE + '/',
       'logo': {'@type': 'ImageObject', 'url': SITE + '/static/arcade/grug-digital-logo.png'},
       'sameAs': ['https://www.youtube.com/@PolySwitchOfficial', 'https://www.instagram.com/grugdigital', 'https://discord.gg/3ENePvNGJy', 'https://polysw.itch.io/']}
OG = {'home': 'static/og/grug-digital-custom-avatars-and-free-games.jpg', 'arcade': 'static/og/grug-arcade-free-blocky-games.jpg',
      'studio': 'static/og/grug-avatar-studio-custom-roblox-avatars.jpg'}


def games():
    js = r"""const fs=require('fs'),vm=require('vm');const w={addEventListener(){},matchMedia:()=>({matches:false}),localStorage:{getItem:()=>null,setItem(){}},location:{pathname:'/'}};
const c={window:w,document:{getElementById:()=>null,querySelector:()=>null,addEventListener(){}},localStorage:w.localStorage,navigator:{},location:w.location,console,setTimeout,addEventListener(){}};
vm.createContext(c);vm.runInContext(fs.readFileSync('arcade/arcade.js','utf8'),c);const A=c.window.GrugArcade;
console.log(JSON.stringify(A.GAMES.map(g=>({slug:g.slug,name:g.name,tag:g.tag,about:g.about||[],alt:g.alt,genres:g.genres.map(A.gname).filter(x=>x!=='All'),coop:!!g.coop,added:g.added,updated:g.updated}))))"""
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT, text=True))


def img(path):
    m = IMAGES[path]
    o = {'@type': 'ImageObject', 'contentUrl': f'{SITE}/{path}', 'url': f'{SITE}/{path}', 'name': m['title'], 'caption': m['description'],
         'description': m['description'], 'creator': {'@id': SITE + '/#org'}, 'creditText': 'Grug Digital', 'copyrightNotice': COPYRIGHT,
         'copyrightHolder': {'@id': SITE + '/#org'}, 'license': SITE + '/terms.html', 'acquireLicensePage': SITE + '/terms.html',
         'keywords': ', '.join(m.get('keywords', []) + ['Grug Digital'])}
    return o


def first_sentences(paras, n=300):
    t = ' '.join(paras)
    if len(t) <= n: return t
    cut = t[:n].rsplit('. ', 1)[0]
    return cut + '.' if not cut.endswith('.') else cut


def build_pages(G):
    P = []
    # the storefront (December 2026): /, /packs/, /gold/ and /toolbox/ in the brand kit's catalog look
    HOME_T = 'Grug Digital · Characters, pets and hats for your game'
    HOME_D = 'Characters, pets and hats for Roblox, Godot and Unity. One rig, every piece fits. Asset packs and free tools from Grug Digital.'
    P.append(dict(file='index.html', url=SITE + '/', title=HOME_T, desc=HOME_D, lastmod='2026-12-07',
                  og=OG['home'], og_alt='Grug Digital characters Ranger, Skater and Grug over Grug City',
                  graph=[{'@type': 'WebSite', '@id': SITE + '/#site', 'url': SITE + '/', 'name': 'Grug Digital', 'alternateName': 'Grug', 'publisher': {'@id': SITE + '/#org'}, 'inLanguage': 'en'},
                         {'@type': 'WebPage', 'url': SITE + '/', 'name': HOME_T, 'isPartOf': {'@id': SITE + '/#site'}, 'about': {'@id': SITE + '/#org'}}],
                  images=[OG['home'], 'static/arcade/grug-digital-logo.png']))
    P.append(dict(file='history/index.html', url=SITE + '/history/', title='Site history · Grug Digital', lastmod='2026-12-04',
                  desc='Every earlier version of grugdigital.com, with the dates each one was the home page. Each opens as a full, working copy of the site as it was.',
                  og=OG['home'], og_alt='Grug Digital characters Ranger, Skater and Grug over Grug City',
                  graph=[{'@type': 'WebPage', 'url': SITE + '/history/', 'name': 'Site history', 'isPartOf': {'@id': SITE + '/#site'}, 'about': {'@id': SITE + '/#org'}}]))
    listed = [g for g in G]
    P.append(dict(file='arcade/index.html', url=SITE + '/arcade/', title='Grug Arcade · Free blocky games by Grug Digital',
                  desc='Free blocky games in your browser from Grug Digital, a Roblox alternative with nothing to download: Zone Royale, Slide 999 KM, Zombie Zones, Grug City RP, Brickbound, Grug Kingdom and Pet Zones. Play as your own custom avatar, with friends on one screen.',
                  og=OG['arcade'], og_alt='Grug Digital characters Medic and Racer over Zone Royale',
                  graph=[{'@type': 'CollectionPage', 'url': SITE + '/arcade/', 'name': 'Grug Arcade · Free blocky games by Grug Digital', 'publisher': {'@id': SITE + '/#org'}, 'keywords': KEYWORDS,
                          'primaryImageOfPage': img(OG['arcade']),
                          'mainEntity': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'url': f'{SITE}/arcade/place/?id={g["slug"]}', 'name': g['name'],
                                                                                  'image': f'{SITE}/arcade/{g["slug"]}/{g["slug"]}-grug-arcade.jpg'} for i, g in enumerate(listed)]},
                          'image': [img(f'arcade/{g["slug"]}/{g["slug"]}-grug-arcade.jpg') for g in listed]}],
                  images=[OG['arcade']] + [f'arcade/{g["slug"]}/{g["slug"]}-grug-arcade.jpg' for g in listed]
                         + [f'static/arcade/{n}.jpg' for n in ['grug-city-rp-aerial-view', 'grug-city-rp-ice-cream-shop', 'grug-city-rp-pizza-shop', 'grug-city-rp-salon']]
                         + [f'static/arcade/{c}.webp' for c in ['grug', 'ranger', 'skater', 'medic', 'snow-rider', 'racer']]))
    P.append(dict(file='arcade/place/index.html', url=SITE + '/arcade/place/', title=None, desc=None, og=OG['arcade'], og_alt='Grug Digital characters Medic and Racer over Zone Royale',
                  og_title='Grug Arcade · Free blocky games by Grug Digital', graph=None, images=[], nositemap=True, nocanon=True))   # each game's own address, data and title are set by the page's script
    for g in G:
        cover = f'arcade/{g["slug"]}/{g["slug"]}-grug-arcade.jpg'
        url = f'{SITE}/arcade/{g["slug"]}/'
        desc = first_sentences(g['about'] or [g['tag']], 240)
        game = {'@type': 'VideoGame', '@id': url + '#game', 'name': g['name'], 'url': url, 'description': ' '.join(g['about']) or g['tag'],
                'image': img(cover), 'genre': g['genres'], 'gamePlatform': 'Web browser', 'applicationCategory': 'Game', 'operatingSystem': 'Any (web browser)',
                'playMode': ['SinglePlayer'] + (['CoOp', 'MultiPlayer'] if g['coop'] else []), 'isAccessibleForFree': True,
                'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock', 'url': url},
                'author': {'@id': SITE + '/#org'}, 'publisher': {'@id': SITE + '/#org'}, 'datePublished': g['added'][:10], 'dateModified': g['updated'][:10],
                'keywords': f'{g["name"]}, ' + KEYWORDS}
        P.append(dict(file=f'arcade/{g["slug"]}/index.html', url=url, title=f'{g["name"]} · Free in the Grug Arcade by Grug Digital',
                      desc=f'{g["name"]}: {desc} Free in your browser, a Grug Arcade game by Grug Digital.', og=cover, og_w=960, og_h=540,
                      og_alt=f'{g["name"]}, a free game in the Grug Arcade: {g["alt"]}', graph=[game], images=[cover], keep_title=False))
        P.append(dict(sitemap_only=True, url=f'{SITE}/arcade/place/?id={g["slug"]}', images=[cover]))
    P.append(dict(file='character/index.html', url=SITE + '/character/', title=None,
                  desc=None, og=OG['studio'], og_alt='Custom Roblox R6 avatars Snow Rider, Grug and Skater, made in the Grug Avatar Studio',
                  og_title='Grug Avatar Studio · Make your own character, free',
                  og_desc='The free custom avatar maker from Grug Digital: pick a face and hair, dress up from the wardrobe or paint an outfit of your own, then play as your character in the Grug games or take it to Roblox as a rigged R6 .glb.',
                  graph=[{'@type': 'WebApplication', 'name': 'Grug Avatar Studio', 'url': SITE + '/character/', 'applicationCategory': 'DesignApplication', 'operatingSystem': 'Any (web browser)',
                          'description': 'A free custom avatar maker and Roblox asset creator: make blocky Roblox R6 characters, paint custom shirts and pants, and export a rigged .glb.',
                          'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'USD'}, 'publisher': {'@id': SITE + '/#org'}, 'keywords': KEYWORDS, 'image': [img(OG['studio'])]
                          + [img(f'character/looks/{n}/preview.png') for n in ['grug', 'flannel', 'medic', 'racer', 'ranger', 'scavenger', 'skater', 'snow-rider']]}],
                  images=[OG['studio']] + [f'character/looks/{n}/preview.png' for n in ['grug', 'flannel', 'medic', 'racer', 'ranger', 'scavenger', 'skater', 'snow-rider']]))
    cast = [f'static/showcase/grug-digital-avatar-{c}.webp' for c in ['grug', 'ranger', 'skater', 'medic', 'snow-rider', 'racer']]
    P.append(dict(file='agents/index.html', url=SITE + '/agents/', title=None, desc=None, og=OG['studio'],
                  og_alt='Custom Roblox avatars made in the Grug Avatar Studio', og_title='Grug for agents · Roblox characters your AI agent can make',
                  og_desc='Grug Avatar Studio has a version built for AI agents: no sliders, just the steps and an API. Copy a prompt, send it to Claude or any agent that can use a browser, and get a rigged Roblox R6 character back as a .glb.',
                  graph=[{'@type': 'WebPage', 'url': SITE + '/agents/', 'name': 'Grug for agents', 'publisher': {'@id': SITE + '/#org'}, 'keywords': KEYWORDS, 'image': [img(c) for c in cast]}],
                  images=cast + ['static/agents/agent-avatar-studio-for-ai-agents.webp', 'static/agents/grug-avatar-studio-for-players.webp']))
    P.append(dict(file='agents/studio/index.html', url=SITE + '/agents/studio/', title=None, desc=None, og=OG['studio'],
                  og_alt='Custom Roblox avatars made in the Grug Avatar Studio', og_title='Grug Avatar Studio for agents · Roblox R6 characters from one prompt',
                  og_desc='The Grug Avatar Studio with the hand controls taken away, for AI agents: set a look with window.GrugStudio, paint a shirt and pants in Gemini, and export a rigged Roblox R6 .glb.',
                  graph=[{'@type': 'WebApplication', 'name': 'Grug Avatar Studio for agents', 'url': SITE + '/agents/studio/', 'applicationCategory': 'DeveloperApplication', 'operatingSystem': 'Any (web browser)',
                          'description': 'The Grug Avatar Studio for AI agents: no pickers or sliders, a JavaScript API (window.GrugStudio) and the steps on the page. Makes rigged Roblox R6 characters with painted outfits.',
                          'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'USD'}, 'publisher': {'@id': SITE + '/#org'}, 'keywords': KEYWORDS, 'image': [img(OG['studio'])]}],
                  images=[OG['studio'], 'static/agents/agent-avatar-studio-for-ai-agents.webp']))
    P.append(dict(file='agents/accessories/index.html', url=SITE + '/agents/accessories/', title=None, desc=None, og=OG['studio'],
                  og_alt='Custom Roblox avatars made in the Grug Avatar Studio', og_title='Grug Accessory Generator · themed accessory packs for Roblox-style characters',
                  og_desc='Make a themed set of glasses, goggles, jewellery, headphones, bags and swords for the classic Roblox cylinder head, and download the .glb files with the cover, GIFs and screenshots for an itch.io page.',
                  graph=[{'@type': 'WebApplication', 'name': 'Grug Accessory Generator', 'url': SITE + '/agents/accessories/', 'applicationCategory': 'DeveloperApplication', 'operatingSystem': 'Any (web browser)',
                          'description': 'Themed sets of accessories for Roblox-style characters as .glb files, with itch.io cover, GIFs and screenshots. A JavaScript API (window.GrugAccessories) for AI agents.',
                          'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'USD'}, 'publisher': {'@id': SITE + '/#org'}, 'keywords': KEYWORDS, 'image': [img(OG['studio'])]}],
                  images=[OG['studio']]))
    P.append(dict(file='agents/minecraft/index.html', url=SITE + '/agents/minecraft/', title=None, desc=None, og=OG['studio'],
                  og_alt='Custom avatars made in the Grug Avatar Studio', og_title='Minecraft Skin Studio · Grug for agents',
                  og_desc='Dress a blocky mannequin from the Grug Wardrobe, paint an outfit in Gemini, or convert a Roblox shirt or pants, then download a Minecraft skin: HD 128 x 128 for Bedrock or Standard 64 x 64.',
                  graph=[{'@type': 'WebApplication', 'name': 'Grug Minecraft Skin Studio', 'url': SITE + '/agents/minecraft/', 'applicationCategory': 'DesignApplication', 'operatingSystem': 'Any (web browser)',
                          'description': 'Makes Minecraft skins of a featureless blocky mannequin in a shirt and trousers: HD 128x128 (Bedrock) or Standard 64x64. Outfits from a wardrobe, painted in Gemini, or converted from a Roblox catalog picture. A JavaScript API (window.GrugMinecraft) for AI agents.',
                          'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'USD'}, 'publisher': {'@id': SITE + '/#org'}, 'keywords': KEYWORDS}],
                  images=[]))
    # Pack Shack (/pack-shack/, December 2026): written by src/minecraft/pack_shack.py; a page is in the sitemap once it works
    sys.path.insert(0, os.path.join(ROOT, 'src', 'minecraft'))
    import pack_shack
    P += pack_shack.seo_pages(dict(og=OG['home'], og_alt='Grug Digital'))
    P.append(dict(file='packs/index.html', url=SITE + '/packs/', title=None, desc=None, og=OG['home'], og_alt='Grug Digital characters Ranger, Skater and Grug over Grug City',
                  og_title='Asset packs · Low-poly 3D models for Roblox, Unity and Godot · Grug Digital',
                  graph=[{'@type': 'CollectionPage', 'url': SITE + '/packs/', 'name': 'Grug Digital asset packs', 'publisher': {'@id': SITE + '/#org'}, 'keywords': KEYWORDS,
                          'description': 'Low-poly 3D asset packs for Roblox, Unity, Godot and other engines: characters, pets, hats and props, from the Grug Digital store on itch.io.'}],
                  images=[]))
    P += pack_pages()
    P += character_pages()
    P.append(dict(file='restaurants/index.html', url=SITE + '/restaurants/', title=None, desc=None, og=OG['home'], og_alt='Grug Digital',
                  og_title='Grug for restaurants · A free rewards card, website and dashboard',
                  graph=[{'@type': 'WebPage', 'url': SITE + '/restaurants/', 'name': 'Grug for restaurants', 'publisher': {'@id': SITE + '/#org'},
                          'description': 'Free tools for cafés, bars and restaurants: a stamp card guests scan, a website made from it, and a dashboard for schedules, checklists and temperatures.',
                          'audience': {'@type': 'BusinessAudience', 'name': 'Restaurant, café and bar owners and managers'}}],
                  images=[]))
    for f, u, t, og in [('character/pearls/index.html', '/character/pearls/', 'Pearls · Grug Avatar Studio', OG['studio']), ('support.html', '/support.html', 'Help and contact · Grug Digital', OG['home']),
                        ('privacy.html', '/privacy.html', 'Privacy policy · Grug Digital', OG['home']),
                        ('terms.html', '/terms.html', 'Terms of service · Grug Digital', OG['home'])]:
        P.append(dict(file=f, url=SITE + u, title=None, desc=None, og=og, og_alt='Grug Digital', og_title=t, graph=[{'@type': 'WebPage', 'url': SITE + u, 'name': t, 'publisher': {'@id': SITE + '/#org'}}], images=[]))
    for f, u, t in [('gold/index.html', '/gold/', 'Grug Gold · More Pearls every day · Grug Digital'), ('toolbox/index.html', '/toolbox/', 'Free tools for making games · Grug Digital'),
                    ('wallet/index.html', '/wallet/', 'Wallet · Grug Digital'), ('my-skins/index.html', '/my-skins/', 'My skins · A new Minecraft skin every day · Grug Digital'),
                    ('studio/index.html', '/studio/', 'Character Studio · Blocky avatars and Minecraft skins · Grug')]:
        P.append(dict(file=f, url=SITE + u, title=None, desc=None, og=OG['home'], og_alt='Grug Digital', og_title=t, lastmod='2027-01-02' if u == '/my-skins/' else '2026-12-07',
                      graph=[{'@type': 'WebPage', 'url': SITE + u, 'name': t, 'isPartOf': {'@id': SITE + '/#site'}, 'publisher': {'@id': SITE + '/#org'}}], images=[]))
    P.append(roblox_to_minecraft())
    P.append(dict(sitemap_only=True, url=SITE + '/roblox-to-minecraft/convert/', images=[]))
    # /skins/ (December 2026): skins, the editor, servers, capes and the converter box; its head is written by hand
    P.append(dict(sitemap_only=True, url=SITE + '/skins/unlock/', images=[]))     # the same converter in three simple screens
    P.append(dict(sitemap_only=True, url=SITE + '/skins/', images=[]))     # the one-screen converter
    P.append(dict(sitemap_only=True, url=SITE + '/mcskins/', images=[]))   # skins, the editor, servers, capes
    # December 2026: the Wizard Arcade and its two shops (Grug Sketch; /sketch/ itself sends people to /ugc/)
    P.append(dict(sitemap_only=True, url=SITE + '/ugc/', images=[]))
    P.append(dict(sitemap_only=True, url=SITE + '/roblox-skyboxes/', lastmod='2026-12-24', images=[]))   # the Roblox skybox maker; its head is written by hand
    P.append(dict(sitemap_only=True, url=SITE + '/roblox-faces/', lastmod='2026-12-25', images=[]))   # the Roblox face maker; its head is written by hand
    P.append(dict(sitemap_only=True, url=SITE + '/living-wallpaper/', lastmod='2026-12-28', images=[]))
    P.append(dict(sitemap_only=True, url=SITE + '/papercraft/', lastmod='2026-12-25', images=[]))   # the papercraft maker; its head is written by hand (src/minecraft/papercraft/page/index.html)
    P.append(dict(sitemap_only=True, url=SITE + '/arcade/wizard-arcade/', images=[]))
    for f, u in [('tizzy/index.html', '/tizzy/'), ('itch/index.html', '/itch/')]:   # promo landing pages (noindex): just the share card
        P.append(dict(file=f, url=SITE + u, title=None, desc=None, og=OG['studio'], og_alt='Custom Roblox avatars made in the Grug Avatar Studio', graph=None, images=[], nositemap=True))
    # the site directory (/directory/): every page in a 1998 look; its head is written by hand, so it is in the sitemap only
    P.append(dict(sitemap_only=True, url=SITE + '/directory/', lastmod='2026-12-09', images=[]))
    # the Nightlight Ring (/nightlight/): a 1990s web dream with its own period pages; listed in the sitemap only, its heads are left as they are
    for n in ['', 'pinwheel.html', 'pinwheel_diary.html', 'dana2600.html', 'kestrel_gbc.html', 'nesdev_thirdhour.html', 'sleepymoth.html',
              'vflash.html', 'vflash_wackyrace.html', 'vflash_spiderman.html', 'links.html', 'guestbook.html', 'ringmaster.html', 'glowshrine.html',
              'tidepool_faq.html', 'wg7/']:
        P.append(dict(sitemap_only=True, url=f'{SITE}/nightlight/{n}', images=[]))
    # Public hand-authored creator editors. Keep WIP/noindex pages out until approved.
    for path in ('/roblox-3d-shirt-maker/', '/roblox-3d-pants-maker/', '/roblox-custom-chain-maker/', '/roblox-custom-lanyard-maker/', '/roblox-custom-cursor-maker/', '/roblox-custom-chat-ui-maker/', '/roblox-custom-inventory-and-hotbar-maker/', '/roblox-custom-proximity-prompt-maker/', '/roblox-studio-dialogue-maker/', '/roblox-health-bar-and-nametag-maker/', '/roblox-screen-transition-maker/', '/roblox-car-maker/', '/roblox-pet-maker/', '/voxel-pet-maker/', '/minecraft-skin-renderer/', '/asset-studio/', '/roblox-classic-clothing/', '/minecraft-skins/', '/level-editor/', '/avatar-maker/'):
        P.append(dict(sitemap_only=True, url=SITE + path, lastmod='2026-12-29', images=[]))
    P.append(dict(sitemap_only=True, url=SITE + '/agents/asset-studio/', lastmod='2027-01-01', images=['static/grug/tools/connect-your-ai.webp']))   # Connect your AI; its head is written by hand
    P.append(dict(sitemap_only=True, url=SITE + '/book-restoration-simulator/', lastmod='2027-01-01', images=['book-restoration-simulator/share.jpg']))   # the game; its head is written by hand
    return P


RTM_APP = SITE + '/roblox-to-minecraft/convert/'   # the converter itself (the itch.io page is now a button to it)
RTM_FAQ = [   # the same questions and answers as the page's Questions section (roblox-to-minecraft/index.html): keep them in step
    ('Is the Roblox to Minecraft skin converter free?', "Yes. It's free on grugdigital.com. No account or sign-up."),
    ('Does it work for Minecraft Java and Bedrock?', 'Yes. Standard 64 × 64 skins work in both. Bedrock HD 128 × 128 skins are for Bedrock Edition.'),
    ('How do I turn my Roblox avatar into a Minecraft skin?', "Type your Roblox username. Your classic shirt, T-shirt, pants and body colours go on the character, then press Save. The head stays plain, so you can add a face in any Minecraft skin editor."),
    ('Which Roblox clothes work?', "Classic shirts, T-shirts and pants. 3D layered clothing and accessories aren't converted."),
    ('Do I need to download anything?', 'No. The converter runs in your browser on grugdigital.com, on a computer, phone or tablet.'),
    ('Is anything uploaded?', 'No. We ask Roblox what the player is wearing and keep nothing. The skin is made on your own device.'),
    ('Can I try the skin before I use it?', "Yes. The walking button under the player's picture opens a small blocky world where you walk around in it. It follows your changes while it's open."),
    ('Is it made by Roblox or Mojang?', "No. It's made by Grug Digital and isn't affiliated with Roblox Corporation or Mojang. Only convert clothes you have the right to use."),
]


def roblox_to_minecraft():
    """/roblox-to-minecraft/: the search landing page for the Roblox to Minecraft skin converter (/roblox-to-minecraft/convert/).
    The tool as a WebApplication (free, its URL the converter), the tutorial video, the questions as FAQPage data."""
    url = SITE + '/roblox-to-minecraft/'
    T = 'static/tools/roblox-to-minecraft/'
    shots = [T + n for n in ['roblox-to-minecraft-skin-converter.webp', 'how-to-convert-roblox-shirt-to-minecraft-skin.webp',
                             'roblox-skin-in-minecraft-test-world.webp', 'standard-64x64-vs-bedrock-hd-128x128-minecraft-skin.webp',
                             'roblox-outfits-as-minecraft-skins.webp', 'roblox-to-minecraft-skin-converter-still.webp',
                             'how-to-convert-roblox-shirt-to-minecraft-skin-still.webp', 'roblox-skin-in-minecraft-test-world-still.webp']]
    og = 'static/og/roblox-to-minecraft-skin-converter.jpg'
    desc = ('Free Roblox to Minecraft skin converter. Type a Roblox username and their classic shirt, T-shirt, pants and body colours become '
            'a Minecraft skin PNG for Java or Bedrock, including Bedrock HD 128×128. Runs in your browser, no download or sign-up.')
    app = {'@type': 'WebApplication', '@id': url + '#app', 'name': 'Roblox to Minecraft Skin Converter', 'alternateName': ['Roblox to Minecraft skin converter', 'Roblox to Minecraft'],
           'url': RTM_APP, 'sameAs': [url, 'https://polysw.itch.io/roblox-to-minecraft'], 'description': desc, 'applicationCategory': 'DesignApplication', 'applicationSubCategory': 'Minecraft skin maker',
           'operatingSystem': 'Any (web browser)', 'browserRequirements': 'A modern web browser with WebGL', 'isAccessibleForFree': True,
           'inLanguage': 'en', 'author': {'@id': SITE + '/#org'}, 'publisher': {'@id': SITE + '/#org'},
           'featureList': ["Converts a Roblox player's classic shirt, T-shirt and pants into a Minecraft skin", 'Finds what a player wears from their Roblox username',
                           "Carries over the player's Roblox body colours",
                           'Standard 64 × 64 skins for Java and Bedrock', 'Bedrock HD 128 × 128 skins', 'Live 3D preview',
                           'Test world to walk around in the skin', 'Laid out like the Roblox avatar editor'],
           'screenshot': [img(s) for s in shots[:5]], 'image': f'{SITE}/{og}',
           'keywords': 'Roblox to Minecraft skin converter, Roblox to Minecraft skin, convert Roblox shirt to Minecraft skin, Roblox avatar to Minecraft skin, '
                       'Roblox clothes to Minecraft skin, Roblox pants to Minecraft skin, Minecraft Bedrock HD skin, 128x128 Minecraft skin, Minecraft Java skin, Grug Digital',
           'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'USD', 'url': RTM_APP, 'availability': 'https://schema.org/InStock', 'seller': {'@id': SITE + '/#org'}},
           'video': {'@id': url + '#video'}}
    video = {'@type': 'VideoObject', '@id': url + '#video', 'name': 'Roblox to Minecraft skin converter: video tutorial',
             'description': 'How to turn a Roblox shirt and pants into a Minecraft skin with the free Roblox to Minecraft skin converter by Grug Digital.',
             'thumbnailUrl': ['https://i.ytimg.com/vi/FcGmWQxEHzc/maxresdefault.jpg', 'https://i.ytimg.com/vi/FcGmWQxEHzc/hqdefault.jpg'],
             'embedUrl': 'https://www.youtube.com/embed/FcGmWQxEHzc', 'contentUrl': 'https://www.youtube.com/watch?v=FcGmWQxEHzc',
             'duration': 'PT3M34S', 'publisher': {'@id': SITE + '/#org'}}
    howto = {'@type': 'HowTo', 'name': 'How to convert a Roblox shirt to a Minecraft skin', 'totalTime': 'PT1M', 'tool': {'@type': 'HowToTool', 'name': 'Roblox to Minecraft Skin Converter'},
             'image': img(shots[1]), 'step': [{'@type': 'HowToStep', 'position': k + 1, 'name': n, 'text': t, 'url': url + '#how'} for k, (n, t) in enumerate([
                 ('Type a Roblox username', "Type yours, or any player's, in the box on the converter page."),
                 ('Their outfit becomes a skin', 'Their classic shirt, T-shirt, pants and body colours go on a Minecraft character in 3D.'),
                 ('Pick a size', 'x8 (64 × 64) for Java and Bedrock, or HD x16 (128 × 128) for Bedrock.'),
                 ('Download it, or play', 'Save the skin, or wear it in the online minigames.')])]}
    faq = {'@type': 'FAQPage', 'url': url + '#questions', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in RTM_FAQ]}
    page = {'@type': 'WebPage', '@id': url, 'url': url, 'name': 'Roblox to Minecraft Skin Converter', 'description': desc, 'isPartOf': {'@id': SITE + '/#site'},
            'publisher': {'@id': SITE + '/#org'}, 'about': {'@id': url + '#app'}, 'mainEntity': {'@id': url + '#app'}, 'primaryImageOfPage': img(og), 'inLanguage': 'en'}
    crumbs = {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Tools', 'item': SITE + '/toolbox/'},
                                                             {'@type': 'ListItem', 'position': 2, 'name': 'Roblox to Minecraft', 'item': url}]}
    return dict(file='roblox-to-minecraft/index.html', url=url, title=None, desc=None, og=og, og_alt='Roblox to Minecraft skin converter by Grug Digital: a Roblox jacket and jeans turned into a Minecraft skin',
                lastmod='2026-12-11', graph=[page, app, video, howto, faq, crumbs], images=[og] + shots)


def pack_pages():
    """The accessory pages written by src/packs/build.py: /packs/blocky-hats/ and one page per pack. Their pictures carry
    their own XMP (src/packs/images.py), and here they get ImageObject data that names the itch.io page as the place to
    get a licence, which is what Google Images shows as "Licensable"."""
    import importlib.util
    spec = importlib.util.spec_from_file_location('pack_build', os.path.join(ROOT, 'src/packs/build.py'))
    B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
    LASTMOD = '2026-12-01'
    crumbs = lambda *L: {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': k + 1, 'name': n, 'item': SITE + u} for k, (n, u) in enumerate(L)]}

    def pimg(p, name):
        rel = f'static/packs/{p["slug"]}/{p["slug"]}-{p["kw"]}-{name}.webp'
        title, desc = B.pack_images.meta(p, B.items(p))[rel.rsplit('/', 1)[1]]
        rights = '© 2026 Grug Digital. ' + (p['credit'] if p.get('credit') else 'All rights reserved.')
        return rel, {'@type': 'ImageObject', 'contentUrl': f'{SITE}/{rel}', 'url': f'{SITE}/{rel}', 'name': title, 'caption': desc, 'description': desc,
                     'creator': {'@id': SITE + '/#org'}, 'creditText': 'Grug Digital', 'copyrightNotice': rights, 'copyrightHolder': {'@id': SITE + '/#org'},
                     'license': p['itch'], 'acquireLicensePage': p['itch']}

    P = []
    H = B.CFG['hub']
    hub_imgs = [pimg(p, 'cover') for p in B.BLOCKY + B.ROUND]
    P.append(dict(file='packs/blocky-hats/index.html', url=SITE + H['url'], title=None, desc=None, og='static/og/blocky-hats-and-accessories.jpg',
                  og_alt='Covers of six Grug Digital asset packs of blocky hats and accessories', lastmod=LASTMOD,
                  graph=[{'@type': 'CollectionPage', 'url': SITE + H['url'], 'name': H['h1'], 'description': H['desc'], 'publisher': {'@id': SITE + '/#org'},
                          'keywords': 'blocky hats, blocky accessories, blocky avatar hats, low poly hats, voxel hats, Roblox hats OBJ, free 3D hats, 8x8 head, Grug Digital',
                          'mainEntity': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': k + 1, 'url': f'{SITE}/packs/{p["slug"]}/', 'name': p['name']}
                                                                                  for k, p in enumerate(B.BLOCKY + B.ROUND)]},
                          'image': [o for _, o in hub_imgs]},
                         crumbs(('Asset packs', '/packs/'), ('Blocky hats and accessories', H['url']))],
                  images=['static/og/blocky-hats-and-accessories.jpg'] + [r for r, _ in hub_imgs]))
    for p in B.PACKS:
        url = f'/packs/{p["slug"]}/'
        ims = [pimg(p, n) for n in ('cover', 'preview-1', 'preview-2', 'preview-3')]
        og = f'static/og/{p["slug"]}-{p["kw"]}.jpg'
        P.append(dict(file=f'packs/{p["slug"]}/index.html', url=SITE + url, title=None, desc=None, og=og, og_alt=ims[0][1]['name'], lastmod=LASTMOD,
                      graph=[{'@type': 'Product', '@id': SITE + url + '#pack', 'name': p['name'], 'url': SITE + url, 'description': p['intro'],
                              'category': '3D models > Avatar accessories', 'brand': {'@type': 'Brand', 'name': 'Grug Digital'}, 'manufacturer': {'@id': SITE + '/#org'},
                              'image': [o for _, o in ims],
                              'keywords': ', '.join([p['kind'], 'low poly', '3D models', 'game assets'] + (['blocky hats', 'blocky avatar', '8x8 head', 'voxel'] if p['blocky'] else ['avatar accessories'])
                                                    + ['Roblox', 'Unity', 'Godot', 'Blender']),
                              'offers': {'@type': 'Offer', 'url': p['itch'], 'price': p['price'].lstrip('$'), 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock',
                                         'seller': {'@id': SITE + '/#org'}}},
                             crumbs(('Asset packs', '/packs/'), ('Blocky hats and accessories' if p['blocky'] else 'Avatar accessories', H['url'] if p['blocky'] else H['url'] + '#rounded'),
                                    (p['name'], url))],
                      images=[og] + [r for r, _ in ims]))
    return P


def character_pages():
    """The character pack pages written by src/packs/characters.py (/packs/grug-characters-general-1/): Product data
    with every picture, the offer on itch.io, and the page's questions as FAQPage data, so search engines and AI
    assistants get the same plain facts the page states."""
    import importlib.util
    spec = importlib.util.spec_from_file_location('char_build', os.path.join(ROOT, 'src/packs/characters.py'))
    C = importlib.util.module_from_spec(spec); spec.loader.exec_module(C)
    crumbs = lambda *L: {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': k + 1, 'name': n, 'item': SITE + u} for k, (n, u) in enumerate(L)]}
    P = []
    for p in C.PACKS:
        url = f'/packs/{p["slug"]}/'
        cover = p['cover']
        ims = []
        for picture in (cover, p['sample']):
            rel = picture['src'].lstrip('/')
            title = desc = picture['alt']
            ims.append((rel, {'@type': 'ImageObject', 'contentUrl': f'{SITE}/{rel}', 'url': f'{SITE}/{rel}', 'name': title, 'caption': desc, 'description': desc,
                              'creator': {'@id': SITE + '/#org'}, 'creditText': 'Grug Digital', 'copyrightNotice': COPYRIGHT, 'copyrightHolder': {'@id': SITE + '/#org'},
                              'license': p['itch'], 'acquireLicensePage': p['itch']}))
        product = {'@type': 'Product', '@id': SITE + url + '#pack', 'name': p['name'], 'url': SITE + url, 'description': p['intro'], 'sku': p['slug'],
                   'category': '3D models > Characters', 'brand': {'@type': 'Brand', 'name': 'Grug Digital'}, 'manufacturer': {'@id': SITE + '/#org'},
                   'image': [o for _, o in ims[:12]], 'releaseDate': p['published'],
                   'keywords': 'blocky R6 characters, Roblox R6 character models, rigged characters, animated characters, GLB, glTF, low poly characters, NPC pack, '
                               'Roblox shirt and pants templates, Godot characters, Unity characters, Unreal Engine characters, Blender characters, Grug Digital',
                   'additionalProperty': [{'@type': 'PropertyValue', 'name': k, 'value': v} for k, v in
                                          [('Characters', p['count']), ('Animations per character', p['anims']), ('File format', 'GLB (glTF 2.0)'), ('Rig', 'Roblox R6'),
                                           ('Scale', '1 unit = 1 stud'), ('Engines', 'Roblox Studio, Godot, Unity, Unreal Engine, Blender'), ('Free characters', p['free']['name']), ('Outfits', 'Classic and fitted 3D')]],
                   'offers': [{'@type': 'Offer', 'name': p['name'] + ' (all ' + str(p['count']) + ' characters)', 'url': p['itch'], 'price': p['price'].lstrip('$'), 'priceCurrency': 'USD',
                               'availability': 'https://schema.org/InStock', 'seller': {'@id': SITE + '/#org'}},
                              {'@type': 'Offer', 'name': p['free']['name'] + ' (free characters)', 'url': p['free']['url'], 'price': '0', 'priceCurrency': 'USD',
                               'availability': 'https://schema.org/InStock', 'seller': {'@id': SITE + '/#org'}}]}
        faq = {'@type': 'FAQPage', 'url': SITE + url + '#questions', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in C.faq(p)]}
        P.append(dict(file=f'packs/{p["slug"]}/index.html', url=SITE + url, title=None, desc=None, og=cover['src'].lstrip('/'), og_alt=cover['alt'],
                      og_w=cover['width'], og_h=cover['height'], lastmod=p['updated'],
                      graph=[product, faq, crumbs(('Asset packs', '/packs/'), (p['name'], url))],
                      images=[r for r, _ in ims] + [C.img(p, n).lstrip('/') for n in C.anim_images(p)]))
    return P


def esc(s): return html.escape(s, quote=True)


def head_block(p, s):
    m = re.search(r'<title>([^<]*)</title>', s); title = p.get('og_title') or p.get('title') or (html.unescape(m.group(1)) if m else 'Grug Digital')
    d = re.search(r'<meta name="description" content="([^"]*)"', s); desc = p.get('og_desc') or p.get('desc') or (html.unescape(d.group(1)) if d else '')
    og = p['og']; w, h = p.get('og_w', 1200), p.get('og_h', 630)
    L = ['<!-- seo: written by src/seo/seo_head.py (re-run it, don\'t edit by hand) -->',
         '<meta property="og:site_name" content="Grug Digital">', '<meta property="og:type" content="website">',
         f'<meta property="og:title" content="{esc(title)}">', f'<meta property="og:description" content="{esc(desc)}">', f'<meta property="og:url" content="{p["url"]}">',
         f'<meta property="og:image" content="{SITE}/{og}">']
    if w: L += [f'<meta property="og:image:width" content="{w}">', f'<meta property="og:image:height" content="{h}">']
    L += [f'<meta property="og:image:alt" content="{esc(p["og_alt"])}">', '<meta name="twitter:card" content="summary_large_image">',
          f'<meta name="twitter:title" content="{esc(title)}">', f'<meta name="twitter:description" content="{esc(desc)}">', f'<meta name="twitter:image" content="{SITE}/{og}">',
          f'<meta name="twitter:image:alt" content="{esc(p["og_alt"])}">']
    if not p.get('nocanon') and not re.search(r'rel="canonical"', s): L.append(f'<link rel="canonical" href="{p["url"]}">')
    if p.get('desc') is not None and not d: L.append(f'<meta name="description" content="{esc(p["desc"])}">')
    if p.get('graph'):
        data = {'@context': 'https://schema.org', '@graph': [ORG] + p['graph']}
        L.append('<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script>')
    L.append('<!-- /seo -->')
    return '\n'.join(L)


def write_page(p):
    f = os.path.join(ROOT, p['file']); s = open(f, encoding='utf-8').read()
    s = re.sub(r'\n?<!-- seo: written by src/seo/seo_head\.py.*?<!-- /seo -->', '', s, flags=re.S)
    if p.get('title'): s = re.sub(r'<title>[^<]*</title>', f'<title>{esc(p["title"])}</title>', s, count=1)
    if p.get('desc') and re.search(r'<meta name="description" content="[^"]*">', s):
        s = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{esc(p["desc"])}">', s, count=1)
    block = head_block(p, s)
    i = s.find('</title>'); assert i > 0, p['file']
    j = s.find('\n', i) + 1
    s = s[:j] + block + '\n' + s[j:]
    open(f, 'w', encoding='utf-8').write(s)
    print('head', p['file'])


def sitemap(P):
    out = ['<?xml version="1.0" encoding="UTF-8"?>', '<!-- written by src/seo/seo_head.py -->',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">']
    for p in P:
        if p.get('nositemap'): continue
        out.append('  <url>'); out.append(f'    <loc>{esc(p["url"])}</loc>'); out.append(f'    <lastmod>{p.get("lastmod", TODAY)}</lastmod>')
        for i in dict.fromkeys(p.get('images', [])): out.append(f'    <image:image><image:loc>{SITE}/{i}</image:loc></image:image>')
        out.append('  </url>')
    out.append('</urlset>')
    open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8').write('\n'.join(out) + '\n')
    open(os.path.join(ROOT, 'robots.txt'), 'w', encoding='utf-8').write('# Grug Digital (written by src/seo/seo_head.py)\nUser-agent: *\nAllow: /\n\nSitemap: https://grugdigital.com/sitemap.xml\n')
    print('sitemap.xml + robots.txt')


if __name__ == '__main__':
    P = build_pages(games())
    for p in P:
        if not p.get('sitemap_only'): write_page(p)
    sitemap(P)
