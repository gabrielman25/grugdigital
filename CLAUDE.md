# Notes for Claude sessions working on this repo

`main` is the **new** Grug site, being built from scratch (static files on Cloudflare Pages, deploys on push to `main`).
The **old** site is on the `legacy` branch, unchanged, with its own long CLAUDE.md: read that one only when working on
the legacy branch. See `README.md` for how the two fit together.

**Must read before you change any page: [docs/MOBILE.md](docs/MOBILE.md).** On a phone this site is an app: an app bar, tabs, and a bar with previous, next, Full screen and Install. Full screen is offered, never asked for: no box over a page (the owner's call, December 30, 2026).
Shared files do that (`static/grug/phone-app.*`, put in by `functions/_middleware.js`), so:

1. Phones get the app, computers get the website. Never change one for the other.
2. No page makes its own bottom bar, Back button, full screen button, install button or toast.
3. A maker is one screen with no page scroll. Every choice has a picture. Brand kit colours and icons only.
4. Never break out of the frame (`target="_top"`, `window.top.location`), never use `alert` or `confirm`.
5. A new tool also gets its place in the phone store: a line in `static/grug/store.mjs` and `store-pages.mjs`, then `python3 src/phone/tools.py` (docs/MOBILE.md, "The store").
6. Before a push: `python3 src/brand/stamp.py`, then `cd src/phone && node check.mjs /the-page/`, and **look at the picture it makes**.

## Megan knows about new assets and tools

Megan's knowledge is generated from the canonical Asset Studio catalog and the shared public menu, finder and phone store. For every addition, rename, removal or metadata change, complete the normal asset/tool release (including its genuine name, description, aliases, real controls, menu/finder/store entry and existing index/receipt updates). Then **run `python3 src/megan/sync.py`** and commit the generated files in `asset-studio/megan/` with that release. It uses the original, hash-verified WordNet archive in a local cache, not an AI service. Add extra aliases or semantic facets in `src/megan/vocabulary.json` only when useful; never assign an arbitrary stand-in. The required brand stamp checks for stale Megan data and refuses to stamp an incomplete release. For exact instructions see [Megan's shared registry guide](src/megan/README.md). Test that the new item/tool is discoverable in signed-out Ask Megan on computer and phone and that actual capabilities/checkout are unchanged.

## The storefront (live on `main` since December 8, 2026)

The site's front, in the brand kit v3 catalog look (`src/brand/GrugDigital-BrandKit-v3.html`: read the brief in the
comment at its top before designing anything). One nav (Packs, Tools, and the Gold pill), one footer. **The storefront has a Games section**
(the owner's call, January 1, 2027; before that it had none): on the home page, in the menu, in the directory, on `/toolbox/` and in the
store. Don't take it out. Its first game is `/book-restoration-simulator/`, and the owner says which games join it ("Games", below).
**The Arcade stays unlinked** (the owner's call, December 2026): `/arcade/` and its games still work at their addresses, but
nothing on the storefront, the Tools page or the Character Studio links to them. Don't add that link back unasked.

| Page | What it is | Colour it owns |
| --- | --- | --- |
| `/` (`index.html`) | "What do you want to make?" (a search box, six platform pills, pictured choices), then "Ready-made to buy" (four offers for that platform), the wide tool cards, the makers, Discord and itch.io, the Gold card, new packs, Experimental, the follow card | lime |
| `/packs/` | every itch.io pack: pictured categories that really filter, a search box, sort pills, cards with what is inside, the file types, the price and what is free | teal |
| `/gold/` | Grug Gold: the offer, Join on Gumroad, and the box where a member types their licence key | purple |
| `/wallet/` | the name, the PIN, the Pearls and Gold status, all in this browser | yellow |
| `/toolbox/` | **All tools**: the same finder as the home page with every tool, Experimental ones in their own part, and offers underneath. `?for=roblox` and `?q=chat` open it filtered. (`tools/` is a legacy address, so the page is `toolbox/`) | blue |
| `/pack-shack/` | **Pack Shack**: make a resource pack for Minecraft (a front page with nine doors, **Animals**, **Swords and tools**, **Guns and bows**, **Shields**, **Flint and steel** (`fire-wands/`, `wand-maker/` in the code), **Totems and clocks** (the visitor's own character as their totem of undying, compasses and clocks: two doors on a page of its own), **Armor**, **Headpieces** and **Home**, then the makers and the finish page). The makers are `src/minecraft/tool-maker/`, `src/minecraft/shield-maker/`, `src/minecraft/wand-maker/` (they replace flint and steel), `src/minecraft/totem-maker/`, `src/minecraft/compass-maker/` (a compass and a clock that turn in 3D), `src/minecraft/armor-maker/` (armor and trims), `src/minecraft/headpiece-maker/` (3D headpieces, worn as the carved pumpkin), `src/minecraft/weapon-maker/` (guns, bows and crossbows that replace the bow and the crossbow), `src/minecraft/painting-maker/`, `src/minecraft/bed-maker/` and `src/minecraft/shulker-maker/` (paintings, 3D beds and shulker boxes, the three doors on the Home page), `src/minecraft/pet-maker/` (pets, cats, wolf armor), `src/minecraft/horse-maker/` (horses) and `src/minecraft/horse-armor-maker/` (horse armor), doors on the Animals page. The ones that aren't made yet are hidden everywhere by one switch (the owner's call): read `src/minecraft/PACK-SHACK.md` | orange |
| `/studio/` | the Character Studio's start page: "What do you want to make?" and the three makers | (none) |

- **`static/grug/grug.css` and `grug.js` are the brand kit**, written by `python3 src/brand/build.py` (fonts, tokens,
  components, the logo, patterns and only the icons named in `src/brand/icons.txt`). Never edit them by hand, never
  retype the logo, never add a colour or an icon set the kit doesn't have.
- **No message ever floats over a page: no toast, no snackbar, no pill, no dot** (the owner's call, December 24, 2026). `GRUG.said('Saved')` makes the
  button that was pressed say it for a moment, in its own size; an error stands as plain text right beside the button or field it is about until it is dealt
  with (`{ at, bad, undo, hush }`: the comment above `said` in the brand kit). Undo goes where the thing was. `GRUG.toast` is the old name for the same.
  Pages without the kit load `static/grug/said.js` (`GRUG_SAID`), which `src/brand/build.py` writes too. A page can put `data-g-said-here` on the element
  where messages should go when the pressed button is no longer on show. The Arcade games keep their own in-game text; `/asset-studio/` is built elsewhere.
- **`static/grug/site.css` and `site.js`** are the storefront's own layout and script (pack cards from
  `/api/itch-assets`, the tray, the wallet page, the Gold page). Pack categories are the itch collections; each owns
  one accent (`CATS` in `site.js`).
- **Joining the Discord and following on itch.io are what the owner most wants from a visit.** Every storefront page
  ends with the follow card ("Get new packs and tools first": the two buttons), the home page has the two big follow
  covers under the doors, and the footer lists both. Keep them on any new page.
- **The Character Studio is ONE editor: `/character/`** (the owner's call, December 2026; he likes the Avatar Studio's
  interface, so that panel is the editor). A switch under the top bar picks **Blocky avatar** or **Minecraft skin**; the
  panel on the right stays the same, and **what you are wearing and your skin colour follow you across**. The Roblox to
  Minecraft converter is the wardrobe's first tile, **Import from Roblox**: a sheet with a looping demo (a picture
  dragged onto the box, then the character wearing it), a drop zone and four examples; what it converts is worn by both
  characters. It is `src/character/merge.js` + `merge.css` (read the comment at the top of `merge.js`): the Minecraft
  engine runs out of sight in a same-origin frame, `/minecraft/view/`, and only makes the skin picture; **the mannequin
  is drawn by the studio's own renderer in the studio's own scene** (the same sky and grey studded baseplate and the
  same camera: the owner's rule is one scene for every maker, so never give a maker its own background). An **x16 / x8**
  switch (`#mcRes`: HD 128 x 128 or the classic 64 x 64) sits under the maker switch. A third maker, **Kenney**
  (`?make=kenney`), dresses Kenney's CC0 characters in the same clothes: `src/character/kenney/bake.py "<pack folder>"`
  cuts the pack's four bodies (Feminine, Masculine = the pack's "large", Medium, Small) into `character/kenney/<body>.json`
  with the torso, arms, legs and feet mapped onto the shirt and pants templates, so they are drawn with the textures the
  avatar is wearing. The feet are part of the pants; hands and the neck are the skin colour: the shirt stops level at
  the collar and the neck is bare skin up to a level rim under the head (the owner's call; the Small body has almost no
  neck by its shape). **The head is always the studio's blocky head**, with its faces and hair: Kenney's own heads are no
  longer offered and the pack's skins are not in the repo (`#knBar` is the body choice and the Shape card). The bodies are rigged (`bake.py` also writes `anims.json`, the pack's ten clips); the studio skins them on
  the processor every frame (`knPose`), the Moves page lists the clips, and a **Shape** card has five sliders (shoulders,
  shoulder height, arms, legs, head) that move the bind pose and its joints (`knPoint`, `knBuild`).
  **Hair hangs straight down and the head is stiff** (the owner's call): `patch_outfits.straight_hair` turns off the hair's
  shoulder slide and drape in the studio file and stops the avatar's head turning in the preview, and the bake leaves the
  neck and head out of every Kenney clip. **Every maker has a model download**: the avatar's own R6 `.glb`, a Minecraft
  `.glb` (`mcGLB`: six boxes on joints with the skin) and a Kenney `.glb` (`knGLB`: rig, clothes as textures, ten clips,
  the blocky head and hair taken from the avatar's file). The two new ones go through the studio's own Pearls price sheet
  (`paidModel` presses `#dlGLB` with the download caught); the Minecraft skin PNG and the Kenney picture stay free. Wardrobe pieces are set in the
  engine by id, anything else is converted face by face between the 585 x 559 shirt / pants templates and
  the Minecraft skin layout. In the Minecraft maker (`body.mc`) the hair, face and Moves tabs are put away, Head becomes
  Skin (the colour swatches), and Done is the skin download (HD or Classic). `/character/?make=minecraft` opens it
  directly, `&import=roblox` opens the import sheet (`/minecraft/` redirects there). `/studio/` is still the start
  page with the three picture cards (its bar and cards: `static/grug/studio.css`). Tool pictures are
  `static/grug/tools/*.webp` (960x576): retake them when the studio's look changes. Test after any change to either
  engine: switch makers with a wardrobe top on, with the starting outfit, and after an import; change the skin colour
  in the Minecraft maker; download a skin.
- **The Clothing tab (`src/character/accessories.js`, December 2026)**: the old catalog's accessories, ported at the
  owner's request: glasses, shades and goggles, earrings, necklaces, headphones, bags and swords, on the blocky avatar
  and on every Kenney body (the tab is put away in the Minecraft maker: a skin is a flat picture). The old engines are
  kept unchanged in `character/acc/` (read its README) and loaded on first use; the layer hands them a stand-in body
  built from the studio's own shapes, so each piece is fitted to the head shape, the hair and the body it is on, and
  built again when any of those change. **Make it fit**: seven sliders per piece (up and down, forward and back, left
  and right, tilt, turn, lean, size). The old Hair department was left out on purpose (the studio makes its own hair),
  and so were the sandals and the old 3D clothes (shaped for the old body). The pieces are in the avatar's and the
  Kenney `.glb` downloads and in a saved character's picture, **but the games don't show them yet**: `static/outfit-rig.js`
  takes only the six body parts from a saved `.glb`. **Agents have the same pieces with no tab**: the layer also runs
  in the agents' studio, and adds `GrugStudio.accessories` (`browse`, `wear`, `fit`, `check`, `look`, `remove`) and an
  `accessories` key to `GrugStudio.get()` / `set()` / `options()` on both pages, so a saved look carries its pieces.
  The guide's "Accessories" section (`claude.md.tmpl`, step 2b) tells agents how to pick a piece and when to move it
  (hair over the lenses, a request for bigger or higher); keep it, the skill and `GrugStudio.help()` in step with the API.
  Test after a change: wear one of each kind, switch to Kenney and
  back, change the head shape and the hair, download both `.glb` files, and look at 390px wide.
- **Packs for itch.io (December 2026): the two generators make the page's pictures themselves**, so an agent doesn't
  spend its turns on screenshots. `static/itch-media.js` (`GrugItchMedia.kit`) turns a list of things, each a turn of
  16 pictures, into one `<slug>-itch-kit.zip`: `media/cover.gif` and `cover.png` (630 x 500, up to six things on vibrant
  colours over the brand kit's lockup on a white strip), `media/all.gif`, 1280 x 720 screenshots, `upload/` full and
  free zips, and `page.md` (the page's settings and words: Draft, AI disclosure Yes, white theme). It has its own GIF
  encoder and zip writer; no words go in the pictures.
  **The Accessory Generator, `/agents/accessories/`** (`gen.js`, `window.GrugAccessories`, guide `claude.md` next to
  it): themed sets of the Clothing tab's pieces, from the same engines (`character/acc/`), on a white mannequin with **the
  classic Roblox cylinder head** (1.25 studs across; the owner's call: Roblox users won't take to another head, so the
  packs are made for that one, not for the studio's rounded block). A theme
  is colours, metals and a charm family; `makeSet` rolls the set, `kit()` downloads it with each piece as a `.glb`
  placed about the HumanoidRootPart, facing -Z. Its stand-in body is a copy of the one in `accessories.js`: change them
  together. **`GrugStudio.pack`** (`src/character/itchpack.js`, both studios) does the same for characters: `sheet()`
  (four sides in one picture), `add()` (a turn and the `.glb`, at `downloadR6`'s price and rules), `kit()`.
  Keep the two guides and the owner's two skills (character packs, accessory packs) in step with these APIs.
- **Hats in the Character Studio: asked for, not built.** The owner wants every maker to wear the hats from the hat
  packs. The repo has no hat models (the pack pages only list them) and the Avatar Studio has no hat slot, so it needs
  the hat `.glb` files from the owner first; a Minecraft skin is a flat picture, so a hat there can only be painted on
  the head.
- **The game jam banner** is the first thing in the home page's `<main>` (the owner's call, January 1, 2027): it opens the kit's itch.io page and takes itself down at midnight
  Central after February 1, 2027, the same moment the free kit closes (`ENDED` in `static/pack-shack/jam-codes.js`; change the two together). Every visitor sees it, license or not. Keep it on top, in its own block, until then.
- **Keep it simple enough for a five-year-old**: one column, big colour cards with one word and one picture, titles
  under the covers, a few words per card. No paragraphs, no explainer text, no pop-ups.
- **No accounts, no sign-ups, no server that stores anything about a visitor. This is the owner's rule and it comes
  before profit**: his legal safety is the priority, so other companies hold the data. Never add an email form, a
  login, a database, KV or analytics that identifies people. Yes, a browser wallet can be edited to get free things:
  the owner accepts that. Following for news happens on itch.io and Discord, not on a list of ours.
- **Money comes through itch.io and Gumroad only, and Pearls come ONLY with the Grug Gold membership** (the owner's
  rule, December 2026). Two switches in `static/pearls.js` carry it: `CFG.memberOnly` (on: no welcome, promo or free
  daily Pearls for anyone, and a game's `reward()` pays members only, refusing others with `.code 'gold'`) and
  `CFG.shop` (off: the Pearl packs on `/character/pearls/` are hidden). The legacy `/pearls.html` has the same switch,
  `SHOP`. **Stripe is switched off, not removed**: the Payment Links, the "before you buy" step and the code that
  credits a returning purchase all stay in the files in case the owner turns it back on, so don't delete them and don't
  add new Stripe links. Pearls already in a wallet stay. Never write "free Pearls", "buy Pearls" or a promo amount
  anywhere while these switches are as they are; older notes below that describe 80 starting Pearls, 5 a day, the
  `/itch` and `/tizzy` bonuses or Pearl packs describe what the switches turned off. The animated itch.io ads in
  `src/ads/` still say "275 free Pearls": they need new art before they are used again.
- **Grug Gold is the Gumroad membership as it is sold today**, and its settings live in ONE place: `CLUB` in the legacy
  site's `assets/gold.js` (the product, the link, $3 a month, 200 Pearls a month, 2 devices), with the daily Pearls in
  `static/pearls.js` (`dailyGold`). `/gold/` loads that module (`/assets/gold.js` reaches main through the legacy
  pass-through) and fills its numbers from it; the numbers typed in `gold/index.html` are only what shows before the
  script runs, so change them together. The key is checked from the browser with Gumroad's public licence API and
  kept in the Pearls wallet (`localStorage 'grug.pearls.v1'` → `club`); the month's Pearls are added once per calendar
  month (`club.granted`), the same way the legacy `/pearls.html` does it.
- **The "account" is `/wallet/`**: a name and an optional PIN kept in this browser (`static/grug/profile.js`,
  `localStorage 'grug.profile.v1'`). The PIN is a household lock: `static/pearls.js` refuses to spend while it is locked.
- The strategy doc proposes a bigger Gold (packs for Pearls, three a month). None of that is built or promised on the
  site: the owner decides it on Gumroad first.
- The home page keeps the legacy Home-button script at the top of `<head>`.
- `/character/` and `/pack-shack/` wear the brand kit (below). The other older pages (`/arcade/`, `/agents/`,
  `/character/pearls/`, `/packs/<pack>/`…) still wear their earlier looks.
- **`/packs/grug-characters-general-1/`** (December 2026) is the first pack detail page in the brand kit look:
  `src/packs/characters.py` writes it (band in the Characters yellow, cover cards, short tables, the questions people
  ask, Product + FAQPage JSON-LD from `seo_head.py`), with pictures rendered from the pack's own `.glb` files
  (`src/packs/render/`). `src/packs/storefront.py` writes the pack cards into the HTML of `/packs/` and the home page so
  crawlers that don't run scripts (ChatGPT search) see them. See `src/packs/README.md`.
- **`/roblox-to-minecraft/`** (December 2026): the search landing page for the **Roblox to Minecraft Skin Converter**,
  which lives on itch.io (https://polysw.itch.io/roblox-to-minecraft, a separate HTML build that is not in this repo).
  Brand kit look in lime, every button sends people to the itch.io page, and it promotes Grug Characters: General 1
  (whose shirt and pants templates go through the converter). Hand-written; its head (WebApplication, VideoObject for
  the YouTube tutorial, HowTo, FAQPage) comes from `roblox_to_minecraft()` in `src/seo/seo_head.py`, whose `RTM_FAQ`
  must match the page's Questions word for word. Pictures in `static/tools/roblox-to-minecraft/` (rendered from the real
  converter), tagged through `images.json`.
- `/history/` shows every earlier home page. The blank "under construction" home (December 4 to 8, 2026) is the last
  commit before this one on `main` if it ever needs a place there.

## Offers and the finder (December 30, 2026)

The site's goal, in the owner's words: visitors get a clear start, and end at something they can buy. Two shared files carry it.

- **Pack pictures come from this site, never straight from itch.io** (December 30, 2026: covers didn't load on the owner's phone). Every pack has a still copy, `static/grug/packs/<slug>.webp`, which is its `pic` in
  `offers.json`; `python3 src/itch/covers.py` makes them after a new pack or cover, then `python3 src/packs/storefront.py`. A picture that fails becomes the pack's name (`broken()` in `offers.js`). Check: `cd src/phone && node covers.mjs`.
- **`static/grug/offers.json` is the only list of what is for sale.** Every product, its price, what is inside, what it is for and what is free, read from its
  itch.io listing. Never type a price or a pack's contents into a page. A new product is one entry here, only once its listing is public. `price` is null
  where the usual price could not be read: the card then has no price. `sale` prices stop showing by themselves at `saleEnds`.
- **`static/grug/offers.js`** draws them: `<div data-offers="roblox" data-n="4"></div>` (`wear`, `engine`, `minecraft`, `print`, or `auto` for what the visitor
  picked). `src/packs/storefront.py` writes the same cards into the HTML of `/packs/` and the home page for search engines: run it after a change to the list.
- **An offer comes after the free thing, beside it, and never in its way** (the owner's yes, December 30): no pop-up, no timer, no wait before a free download.
  Both skin converters show theirs under the finished skin.
- **"Watch ad and download"** (the owner's call, December 30): the skin file comes at once, and `skins/after.js` opens one of the owner's Roblox and Minecraft
  tool pages on itch.io in a new tab, at random. **A newly public tool page is one line in `PAGES` there.** Tools only, never an asset pack or a draft.
- Only say that a file works in Roblox, Minecraft or an engine if its listing or a real test says so. No made-up urgency, reviews or counts.
- **`static/grug/finder.js`** is the list of tools (`THINGS`: name, address, picture, platforms, what you get, other words, experimental). A new tool gets one
  line here besides its menu tile. An experimental one is marked with the 1 and shows on `/toolbox/` only, never on the home page.
- **`/api/itch-assets` may make about 50 requests a call** (Cloudflare's limit). It froze the pack list for five days in December: keep the caps in `src/itch/itch.js`.

## On a phone the site is an app (December 2026)

The owner's call, and all of it is in [docs/MOBILE.md](docs/MOBILE.md): what a visitor sees, the files that own it, how a new page joins, the look, what breaks full
screen, and the check to run. Keep that page true when you change `static/grug/phone-app.js` or `.css`.

## Every public page is reachable from the home page (the owner's rule, December 2026)

A page that goes public gets its link in the same push: a tile in the menu (`MENU` in `static/grug/menu.js`, shared by
every storefront page), a way to it on the home page and a line on `/directory/`. A new page that isn't finished yet goes
in an **Experimental** section of the menu (add it when the first such page needs it); only the owner moves a page out of
it. A page that was replaced but stays up goes in **Legacy**, the menu's last section.

**Pack Shack's makers** stand one by one on the home page (small pictures under the Pack Shack card), in the menu and on
`/directory/`, all from one list. A new maker is one line in `src/brand/makers.txt` and one picture (400 x 320, about 20 KB)
in `static/pack-shack/pics/makers/`; then `python3 src/brand/makers.py` writes all three. Don't edit between the "makers"
marks by hand. Finished makers only, no placeholders. "Flint and steel" keeps its first address, `/pack-shack/fire-wands/`.

**Games work the same way** (the owner's call, January 1, 2027): one line in `src/brand/games.txt` and one picture from the game
(1840 x 552, up to about 200 KB) in `static/grug/games/`, then `python3 src/brand/makers.py games`. A game with a logo of its own
names it at the end of its line, and the card shows it in place of the name. A game also gets a line in
`static/grug/finder.js` (x: 2) and one in `static/grug/store.mjs` (group `games`). Only games the owner puts there: not the Arcade, and
Shardwild stays in Experimental until the owner moves it. **No site top bar on any game page** (the owner's call, January 1, 2027:
"Screen space is vitally important"): no `.g-nav`, `<body class="g-root" data-game>`, the game in the whole window, and a "Visit site"
link in the game's own settings menu instead, which saves first. **No bar at the bottom on phones either** (the owner's call, January 1, 2027): the page's address goes into `BARE` in `static/grug/phone-app.js`, and
the game's menu gets Full screen (`GrugPhone.canFull()`, `.full()`, `.turnFull()`) and Install (`.offered()`, `.install()`, on iPhones a few words on how).
Shardwild has no menu of its own yet, so it keeps the bottom bar. Every new game follows this;
the unlinked Arcade is left as it is. `/book-restoration-simulator/` is a small page around `play.html`, and `play.html`, `covers/`, `gens/` and `front/` are one build of a game made elsewhere: replace the four together, never by hand.

**The Asset Studio's zones on the home page** (the owner's call, January 1, 2027: "big buttons that take them to certain zones"): nine pictured buttons and See all, first under the jam banner,
on phones too (`.az` in `index.html`, one block). Each opens one of the studio's own filters in Standard mode. Their pictures are `static/grug/zones/`, made by `src/asset-zones/pictures.py` from the
studio's own PS1 style cards: run it again with other models, never draw one.

**Experimental works the same way** (home page, menu and directory): one line in `src/brand/experimental.txt` and one picture
(1840 x 552, up to about 200 KB) in `static/grug/experimental/`, then `python3 src/brand/makers.py`. The first line gets the
wide card (the Roblox skyboxes, the owner's call). `/roblox-skyboxes/` has its source in `src/roblox/skybox-maker/`.

**The look of the maker pages** is `static/grug/maker.css` (December 2026, the owner's call: a new tool gets its base built first, then this look).
`<body class="g-root mk">`, then `.mk-bar`, `.mk-main` with `.mk-stage` and `.mk-panel`, round `.mk-act` buttons, pictured `.tile` choices, `.mk-sheet`
dialogs: one screen, no page scroll, hardly any words. The comment at its top lists the pieces; `maker.js` beside it has the pills and tabs. After a change
to a maker page or the kit run `python3 src/brand/stamp.py` (it gives the css and js a new `?v=`). First page: `/roblox-custom-chain-maker/`.

**The Voxel Pet Maker** (`/voxel-pet-maker/`, January 1, 2027, the owner's call: on the site and on the home page) is in **Experimental**. Its code is `src/voxel-pets/`,
built into the page's `app.js`: change it there and read its README. Ten ready pets are free, everything else comes with the commercial license, like the cats in the Asset Studio.

**The Minecraft Skin Renderer** (`/minecraft-skin-renderer/`, January 1, 2027, the owner's call) belongs in **Experimental** (Megan doesn't know it, by the owner's choice on January 1, 2027: the named exception is `LEFT_OUT` in `src/megan/pages.mjs`). Its code is `src/skin-renderer/`: change it there,
run `node src/skin-renderer/build.js`, and read its README. Render must stay light (the 3D view drawn many times over, in short pieces): a heavier way froze two devices.

**Connect your AI** (`/agents/asset-studio/`, January 1, 2027, the owner's call: easy for a beginner, and out of Experimental) shows visitors how to connect Claude Code, Codex, Gemini CLI or Cursor
to the Asset Studio's MCP server (`functions/api/asset-studio/`, `src/asset-agent/`). Ways in: the top bar and the wide card under the zones on the home page, the menu's Asset studio section, the
Studio's own bar (`asset-studio/voxel/switch.js`). One screen: pick your AI, add Grug, ask. **The way with no terminal comes first** (the owner's ask, January 1, 2027): three clicks for Claude (a custom connector, which also reaches Claude Code), a prompt to paste for Codex and Cursor; the terminal line is behind a switch. Pictures: `src/asset-agent/pictures.py`. **Agents can save three free models today and get links for everything else**, because
the site has no `GRUG_AGENT_DB`, `GRUG_AGENT_SECRET`, `GRUG_ACCOUNT_ID` and `GRUG_BROWSER_TOKEN` in Cloudflare yet. The license part of the page stays hidden until `status` says `redemptionAvailable`. The paid path was run end to end on a copy on January 1, 2027 (27 of 27 model families, about 6 seconds a model; 12,604 of the 13,968 models, not people, cats, rooms or scenes). After a change to a Studio generator, the catalog or the stock, renew the receipt: `src/asset-agent/receipt.py`. An edit to `studio.js` alone needs nothing. Promise nothing on the page that an agent can't do.
**License owners connect with no token** (the owner's yes, January 1, 2027; on a branch until his Cloudflare settings are in): their apps use `/api/asset-studio/v1/licensed`, which opens `/agents/asset-studio/connect/` for the code from their key file. It is the
apps' own sign-in standard (OAuth 2.1 as MCP uses it), all in `src/asset-agent/connect.js`: read its comments before a change, and never loosen the list of apps a pass may go back to (`APPS`). No account: the database (`schema.sql`) keeps scrambled passes, the app's name and dates, no name, email or code.
A connection ends after 30 days, from **Your connections** on the page, when the app signs out, and within the hour when `license-table.js` is replaced. The free address never asks for a sign-in: keep it so. `GRUG_DAILY_MODELS` in Cloudflare sets the daily limit (six without it).

**The level editor** (`/level-editor/`, December 2026) is in **Experimental** too. It is built
elsewhere and copied in: change nothing in that folder but the lines between `<!-- site: … -->` and `<!-- /site -->`, the `.home` rules and
the mark's link home, and put those back when a new build comes. `CREDITS.txt` has to stay beside the page (the palette's licence).

**The papercraft maker** (`/papercraft/`, December 2026) turns a Minecraft skin into a printable paper figure. Page, converter part
(`skins/kit/papercraft-*.js`) and pictures are all built from `src/minecraft/papercraft/` (read its README). It uses the sword and tool maker and the
shield maker as they are in the repo: after a change to one of them, build it again.

**The 3D shirt maker and the 3D pants maker** (`/roblox-3d-shirt-maker/`, `/roblox-3d-pants-maker/`, December 31, 2026, the owner's call: two single-purpose
tools out of the Avatar Maker) are one app with two pages. Both are written by `src/roblox/wear-maker/build.py`; the code is `static/wear/`. Two kinds of garment:
the 22 painted ones are read from `/avatar-maker/`, never copied; everything else (dresses, armor, coats, flares, skirts and any mix of parts) is made on the spot by
`make.js` and `cloth.js` from the lists in `recipes.js`. **The UGC download is Roblox layered clothing with both cages, but nothing of Roblox's may be on this site or
in this repo**: the visitor drops in Roblox's own mannequin file once. Never commit `static/wear/ugc.json`, a cage or a mannequin. Don't claim a file was tried in
Roblox Studio, or that Roblox will accept it, until someone has done it. No KimiLAND here. **No faces on the people, and nothing can be pressed before it works** (the owner's calls). Read `src/roblox/wear-maker/README.md`.

**The people maker's name** (`/asset-studio/characters/`) is set in one place: `python3 src/brand/creator_name.py "<Name>"`
writes it into the menu, the home page card and its picture words, `/directory/` and the page's own title. Run it with no
name after copying in a new build of that page, to put the name back.

## The site directory (`/directory/`, December 2026)

**Every page on the site is listed on `/directory/`** (the owner's call): the shop, the pack pages, the Character Studio
(with its `?make=` links), the agent tools and their guides, the Arcade, the restaurants, the Nightlight Ring, help, the
old versions and the legacy site. It is one hand-written page in a 1998 look (stars tile, silver boxes, navy title bars,
Times and Verdana) decorated with the `/nightlight/gif/` GIFs (third-party: decoration only). **A new page goes in the
section it belongs to there.** Left out on purpose: the legacy pages made for real businesses (`work/`, the rewards and
demo pages named after real shops), templates, the Nightlight `game_*.html` pages, `labs/hair-studio-x8f3k2/`, and the
placeholder 18+ game.

- **The link at the bottom of every page comes from `functions/_middleware.js`** (`DIRLINK`, `withDirLink`): every HTML
  page main or the legacy deploy serves gets a small script that puts a "Site directory" link in the page's own footer
  (`footer`, `.g-footer`, `.foot`, `#footer`, `#Footer`, `.footer`; inside its `.wrap` column if it has one), or, with no
  footer, in a small grey bar at the end of the page. It skips frames, the GUEST pages, `/directory/` itself and
  full-screen pages (a page that can't scroll, or one a canvas fills: the games and the studios), so nothing covers a game.
  New pages get it with no work.
- The storefront's six footers (`/`, `/packs/`, `/gold/`, `/wallet/`, `/toolbox/`, `/studio/`; Pack Shack copies the home
  page's when it is built) have the link typed in, in the last column; the script leaves a footer that already links `/directory/` alone. Keep them in step.

## `/history/` keeps every earlier home page (December 2026)

**Update, December 8: the blank page described here has been replaced by the storefront (the section above).** The
rest of this section, about `/history/` and its branches, still holds.

The owner is starting the storefront over: **`index.html` is a blank page** (the Grug mark, a "Site history" button and an
empty `<main>` where the new storefront gets built). It keeps the legacy Home-button script at the top of `<head>` (it
sends people who tap Home on a legacy page back to `/legacy`): keep that script in any new home page. It carries none
of the 90s layers (`retro*.css`, `retro.js`, `itch-ads.js`, `archive.js`) on purpose. Everything else on the site is
still live and unchanged; the sections below describe it. Where they call the home page "the directory", that is now
the `history-directory` version (below), not `/`.

**Site history (`/history/`)**: every earlier home page, newest first, with the dates it was the home page, a screenshot
and a "Visit this version" link that opens a full, working copy of the site as it was. Each copy is a **branch frozen at
the last commit of that design**, which Cloudflare Pages deploys at `https://history-<name>.grugdigital.pages.dev/`
(middleware, games, studios and the legacy fallback all run there as they did):

| Branch | Commit | Home page from (Central time) |
| --- | --- | --- |
| `history-legacy` | `772b908` | October to Nov 23, 2026, 1:52 AM: the original Grug site (the `legacy` branch) |
| `history-under-construction` | `0b49144` | Nov 23, 1:52 AM to 9:29 AM: "Something new is on the way" |
| `history-game-assets` | `cf96fd8` | Nov 23, 9:29 AM to 8:07 PM: "Make your game look great, faster" |
| `history-claude-slop` | `bb9e7aa` | Nov 23, 8:07 PM to Nov 24, 4:10 PM: "Stop the Claude slop" |
| `history-classic` | `100f36c` | Nov 24, 4:10 PM to Nov 26, 4:40 PM: the 2011 games site |
| `history-directory` | `c06ecd0` | Nov 26, 4:40 PM to Dec 3, 9:47 PM: the three-door directory (same commit as `archive-2026-12-03`) |
| `history-nightlight` | `ac280e5` | Dec 3, 10:01 PM to Dec 4: the 90s look and the Nightlight Ring |

- **Never push to, rebase or delete a `history-*` branch**: it is what visitors open. Fix nothing in them; they are kept
  exactly as they were, bugs included.
- **To add a version** when the home page changes a lot: push the last commit of the outgoing design as
  `history-<name>` (`git push origin <sha>:refs/heads/history-<name>`, 28 characters at most), screenshot its home page at
  1280x800 into `history/<name>.webp` (960x600, WebP), add an `<li class="era">` at the top of the list in
  `history/index.html` with its dates, and move the "now" entry's date.
- The copies live on another address, so saved data there (Pearls, outfits, games) is separate from grugdigital.com's.
  Branch deploys are `noindex`, so they don't compete with the main site in search.

## Three sections, one directory (keep them apart)

The site is three places for three audiences, and the home page (`index.html`) is the directory that sends people to
them: three doors, then every page listed by section. Put a new page in the section it belongs to, link it from that
section's nav and from the directory, and don't cross-sell another section's tools inside it.

| Section | Who | Pages | Look |
| --- | --- | --- | --- |
| **Players** | people who want to play and dress an avatar | `/arcade/` (and every game), `/character/` (the players' Avatar Studio), `/pack-shack/` (Pack Shack, brand kit look), `/character/pearls/`, the promo pages | **classic** (the 2011 games site, green nav) |
| **Game developers** | people whose AI agent makes characters for their game | `/agents/`, `/agents/studio/` (the agents' Avatar Studio), `/packs/` (the itch.io asset packs) | **modern**, dark (`data-theme="dev"`) |
| **Restaurants** | owners and managers | `/restaurants/`, and the tools it opens on the legacy deploy | **modern**, white and tomato (`data-theme="rest"`) |
| the directory | everyone | `/` (home), `support.html` (Help and contact), `privacy.html`, `terms.html`, `404.html`, `build/` | **modern**, light grey and Grug's green |

- **Only the Arcade side is classic** (the games, and the players' studio and Pearls pages that go with them). Everything
  that isn't about the Arcade wears the modern look (see "The look").
- Every section's top bar names the section and has a way back to **Grug home**. On the Arcade's classic pages that is
  `<li class="sect">` at the start and `<li class="end">` at the end of the green bar (`arcade/arcade.css`); on the modern
  pages it is the brand ("Grug for restaurants", "Grug for agents") and a "Grug home" link in the bar.
- **The agentic tools are the Avatar Studio and the Accessory Generator** (`/agents/accessories/`, added at the owner's
  request in December 2026: see below). The Building Studio was retired (below): don't link it, and don't add another
  agent tool without the owner asking.
- The Avatar Studio comes in **two versions built from one file** (below): never add agent or Claude panels to the
  players' one, and never add pickers or sliders to the agents' one.

## The Nightlight Ring (`/nightlight/`): a fourth section (December 2026)

Added at the owner's request: a 1994 to 2009 "web dream" (a webring hub, a 1996 shareware site and its diary, a 2006-09 blog,
a small fan wiki about the VTech V.Flash, Atari 2600 / Game Boy Color / NES homebrew pages, game pages with empty
`GAME GOES HERE` slots for games the owner will add, and a few deliberately strange pages, including the WG-7 site in
`nightlight/wg7/`). It has a door and a directory column on the home page and a link in the directory's nav and footer.

- **It keeps its own period look on purpose**: old HTML, tiled backgrounds, Times / Comic Sans / Verdana, no Allo and no
  modern bar (the hub has a small "back to grugdigital.com" link instead). Don't restyle it in the modern or classic look.
- Each page's tile is embedded in its `<style id="tile">` as a data URI (the owner's tile pictures), so there are no tile files.
- `nightlight/gif/` are animated GIFs found on GifCities (the Internet Archive's GeoCities GIFs): third-party images, so
  never tag them in `src/seo/` or use them as promotional images. `fx.js` is the section's own effects script (cursor trail,
  falling sparkles, rainbow / wavy / typewriter text, the fake status bar, the beeping "MIDI" player).
- The V.Flash wiki's facts are real (checked in December 2026); everything else (Pinwheel, Wes, Dana, kestrel, tpell, R.,
  their games) is fiction. Keep the wiki's real facts accurate if you edit it.
- **Every fictional game and download links to `nightlight/not-found.html?f=<the missing file>`** (an old Apache "Not
  Found", the owner's call). The `game_*.html` pages are kept, unlinked, with their `GAME GOES HERE` slots: when the owner
  adds a real game, point that game's links back at its page. `not-found.html` is not named `404.html` on purpose: a
  nested 404 page would get in the way of the legacy pass-through.
- `src/seo/seo_head.py` lists its pages in the sitemap only (it leaves their heads alone).

## The legacy pass-through (don't break it)

`functions/_middleware.js` serves every address `main` has no file for from the legacy deploy
(https://legacy.grugdigital.pages.dev), at the same address, with a "legacy version" banner (the restaurants' tools get a
"Grug for restaurants" bar instead: see that section). That keeps every old link,
printed QR code (`managers/`), NFC tag and installed app working, and keeps people's saved data (it is tied to the address).

- `main` must keep a `404.html`: without one Cloudflare Pages answers unknown paths with the home page (status 200), and the
  middleware would never fall back to the legacy site.
- Never add `sw.js`, `app/` or the old manifests to `main` unless the new site is deliberately taking over the installed
  apps: phones that installed the old apps still load them from those paths.
- `/` is the new home page; the old one is at `/legacy`; `/?pwa=…` (the installed apps' start page) still gets the old one.
- A file on `main` takes over the old page at the same path. Avoid the old top-level names (listed in README.md) until you
  mean to replace them.

## Avatar Studio: two versions of one studio (`/character/` and `/agents/studio/`)

Both pages are generated from the owner's Grug Avatar Studio file plus the layers in `src/character/`. Never hand-edit
them: change the sources and run `python3 src/character/build.py` (add the path to a new studio file when the owner
sends one; without it the layers are refreshed in place). Read `src/character/README.md` first, and run
`python3 src/seo/seo_head.py` afterwards.

- **`/character/`, the players' studio: made for kids and hobbyists.** The owner's studio in the **brand kit v3 look**
  (`src/character/skin.css`, which replaced `classic.css` in December 2026: Schibsted Grotesk from
  `static/grug/fonts.css`, white pill top bar, pill buttons, lime for what is picked, flat colour, one soft shadow), with the
  My outfits and Wardrobe layers, and `players.css` / `players.js` on top: words under the tab icons, a Back / Next bar
  that walks the tabs in order (the last page has its own buttons; "Play in the Arcade" is gone while the Arcade
  is unlinked), a short hello for first-timers, plain-words copy, and a
  note that the Gemini step needs a grown-up for under-13s. It has **no** "Make with Claude" sheet, skill panel or agent
  instructions (`patch_studio.py` no longer adds them, and `patch_outfits.py` strips them from an older build). Old
  `?claude` and `?skill` links go to `/agents/`. **The one door for agents is `#agentDoor`** (`players.js`): a small,
  quiet "AI agent?" button under My outfits, top left, that opens `/agents/studio/`. The owner asked for it in place of
  a separate "Grug for agents" tool card; keep it small and out of the way. (`#forAgents` is the page's own hidden
  note for agents: a different thing, don't reuse the id.) The arcade card (`#toArcade`) is hidden while the
  Arcade is unlinked.
- **`/agents/studio/`, the agents' studio: clean and minimal.** `agent_studio.py` copies the players' page, sets
  `body.agent`, hides every picker, slider and tab (`agent_studio.css`) and adds one console (`agent_studio.js`): the
  agent's instructions first in `<body>` (an AI that only fetches the link reads them), a **Next** box, and three steps
  that open one at a time: the look as JSON, the Gemini round trip, the export. It wears the `/agents/` look (dark, one
  green), not the classic one. The alignment sheet keeps only the picture, the match and Wear it.
- **`window.GrugStudio` (`agent.js`) is the same on both**, with the same saved characters and Pearls (same address).
  It announces every change as a `grug:studio` event, which the console redraws from. Old prompts and installed skills
  that open `/character/` keep working.
- **The guide** is `claude.md.tmpl`, written by `build.py` to `agents/studio/claude.md` and to `character/claude.md` (the
  address older prompts and skills fetch). Keep it accurate when the studio, the console or the API changes, and test
  the whole flow headless on both pages (set → wear an image → downloadR6) before pushing.

## Minecraft skins (the Character Studio for players, `/agents/minecraft/` for agents)

One engine, `agents/minecraft/studio.js` (`window.GrugMinecraft`). `/agents/minecraft/` is the full studio for agents
(Wardrobe, Gemini, From Roblox, colour sliders, the API), in the agents' dark look. **People make skins in the Character
Studio** (`/character/?make=minecraft`, above): `/minecraft/` redirects to the converter, and `/minecraft/view/` is the bare
3D mannequin that the Character Studio frames and drives (`data-plain` on `<html>` gives the engine plain words; every
control it doesn't find on a page is a stub). `GrugMinecraft.wearLayer(part, { 64, 128 })` and `layerOf(part)` are how the
Character Studio hands a clothing layer over and takes an imported one back. Downloads are free. Read
`src/minecraft/README.md`. **The daily Roblox run** (`src/minecraft/daily/`: `find.py` then `make.py`) is for the owner:
it converts bestselling paid catalog items into Minecraft skins and sends them to him. Those are other creators' designs:
never put them on the site unless the owner says so for a specific item.

## Building Studio: retired (November 2026)

`/build/` shows a short "retired" page, and `functions/_middleware.js` sends its other old addresses (examples, guide,
skill zip) there. The pages, the example buildings, `build/claude.md`, the `game-buildings` skill and most of `src/build/`
are gone from `main`; the last commit with them is `100f36c`. **`build/core.js` stays**: the Grug Studio game's "Make a
Building" pad uses it (generated from `src/build/core.js` by `python3 src/build/build.py`). Don't link the Building
Studio from anywhere, and don't describe the site as making buildings.

## Pearls on the new site (`static/pearls.js`)

The new pages share the legacy site's Pearls wallet (`localStorage 'grug.pearls.v1'`, same address, so the same data):
never rename it or drop fields you don't know (the legacy pages keep `buys`, `code`, `club`, `ret` there). The numbers
live in `CFG` at the top of `static/pearls.js`: new players start with 80, `/tizzy` (any capitalisation, see the middleware)
gives 600 bonus Pearls (the $9.99 pack) on top: new players start at 680, existing wallets get +600; `/itch` (the
landing page for the ads on the polysw.itch.io pages and asset zoos, `static/ads/`) gives 275 (the $4.99 pack) the same
way. Each promo works once per wallet (`promosUsed`); everyone gets 5 Pearls once per calendar day they visit (20 for Grug Gold members,
checked with the legacy `/assets/gold.js`), no cap. In the Avatar Studio, making and saving characters is free and an R6
export (`.glb` or the zip) costs 25 Pearls once per character (re-downloads are free); the shirt/pants/face PNGs stay
free. `character/pearls/` sells the same Stripe packs as the legacy `/pearls.html`; Stripe returns buyers to
`/pearls.html` (set per link in Stripe), which credits the wallet and links back. Keep the packs in step with it. There's
no server: the wallet is per browser, like the rest of Grug. Claude sessions must ask the person before spending Pearls
(`downloadR6(null, { spendPearls: true })`) and never buy Pearls for them.

## The Asset Studio (`/asset-studio/`, December 2026)

A shop front of PS1 style 3D props that are made in the visitor's browser: search ("red toothpaste"), change an item with
sliders, add it to the cart, and get everything as one zip of `.glb` files. No server, and it has its own look and script.

- **Its files are built elsewhere and copied in whole: never edit them by hand** (`studio.js`, `catalog.json`,
  `stock.json`, `gens/`, `pics/`). A change comes as a new build that replaces the folder.
- **Searching and customizing are free; downloading needs a license code**, which comes from the commercial license's key
  file on itch.io. The cart checks it with `static/pack-shack/codes.js` and `license-table.js`. Those two are shared
  with other pages, so keep them byte for byte as they are and at that address. The table holds only fingerprints of the
  codes, through December 31, 2027: never put the key file or its secret in this repo.
- **Cats** (December 2026) are added on top of the build, from `src/cats/`: 11 breeds made in code, 10 free designs like the other groups. After a new
  build of this folder, run the two commands in `src/cats/site/README.md` to put them back.
- The page fills the window (`overflow: hidden`), so the middleware's "Site directory" bar stays off it.

## Injuries and falls in the two people makers (January 1, 2027, the owner's call)

- **GrugSapiens** (`/asset-studio/characters/`): **Face > Injury** is the slider, and it stays on show in that row, never behind More. The download tab shows
  **Injury: As shown / All levels** only for somebody who is hurt. **Moves > Falls** has **Toes** and **Fingers**, Random or Idle (`S.calm`, `CALM` in `core.js`);
  saved animations follow them. A new build of that folder has to bring all of this along.
- **The cartoony maker** (`/asset-studio/cartoon/`): the slider is `injury.js` (read the comment at its top), over the drawn injuries in `data/hurt-<head>.bin`, which
  `src/cartoon/injury.py` takes out of the big head files. How the fuller creator takes it over: `src/cartoon/README.md`.

## Search and Google Images (`src/seo/`)

Promotional images (game covers, character and building renders, game scenes, the logo, the share pictures) have
descriptive file names, alt text and embedded Grug Digital metadata; pages carry share cards and JSON-LD; `sitemap.xml`
and `robots.txt` list it all. Read `src/seo/README.md` before adding or renaming an image: list new promotional images in
`src/seo/images.json`, run `python3 src/seo/tag_images.py`, then `python3 src/seo/seo_head.py` (also after rebuilding the
Avatar Studio). Renamed images keep their old address through `MOVED` in `functions/_middleware.js`.
Don't tag textures, placeholders or third-party images.

## Grug for agents (`/agents/`): the developers' section

`agents/index.html` is the landing page for people who use AI agents: an "Ask your agent" box with prompts to copy (the
`PROMPTS` object in its script), the agents' studio next to the players' one (screenshots in `static/agents/`: retake them
when either changes), the Claude skill (`src/skill/`) and links to the source on GitHub. It set the modern look the rest of the non-Arcade site now wears (`static/modern.css` was drawn from it): dark, Allo
throughout. It is still one self-contained file with its own copy of those styles, so keep the two in step. Keep its prompts
and facts in step with `agents/studio/claude.md` when the studio or its API changes.

`/packs/` is the section's other page: the itch.io asset pack catalog (it used to be on the home page), in the same dark
look as `/agents/` (`static/modern.css`, `data-theme="dev"`). See "The itch.io asset list" below.

**Links to it:** the home page's Game developers door and directory, the footers ("Game developers"), `/packs/`, the last
page of the players' studio ("Making a game with an AI agent?"), `llms.txt` and the skill. The players' pages don't
advertise it beyond that.

## Grug for restaurants (`/restaurants/`): the restaurants' section

`restaurants/index.html` is the front door for owners and managers, in the modern look (`data-theme="rest"`: white, warm
ink, tomato): a stamp card you can stamp in the opener, the one-tap setup, the three free tools (rewards card, website,
dashboard), how it works, the managers' tour, custom games for restaurants near Katy, and the number to text. Its
pictures are drawn in CSS with a made-up shop ("Rosa's Tacos"): no real business's name, logo or photos (see "Frozen" in the legacy branch's CLAUDE.md, which still applies).

**The tools themselves still live on the legacy deploy** (`/restaurant/`, `/rewards/`, `/business/`, `/managers/`,
`/for/managers/`, `/partners/`), because printed QR codes, NFC tags and the installed Daypart, Bubble Tea and Café apps
open those addresses. The middleware serves them there with a **"Grug for restaurants" bar** linking back to
`/restaurants/` instead of the "legacy version" banner (`REST` and `BAR_REST` in `functions/_middleware.js`), and the pages
a shop's own guests open (`/site/`, `/rewards/card/`: `GUEST`) get no bar at all. Keep this page's facts in step with those
pages, and don't promise a price, a plan or a membership here: send people to `/partners/` or the phone number.

## The font: Allo (`static/fonts/`)

The whole site is set in **Allo** (https://github.com/joshpuckett/allo, SIL Open Font License 1.1: keep
`static/fonts/OFL.txt` next to the files). Every page links it in `<head>`, right after `<meta charset>`:

```html
<link rel="preload" href="/static/fonts/allo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/static/fonts/allo.css">
```

and every font stack starts with it, the old font kept as the fallback: `font:bold 14px Allo,Arial,Helvetica,sans-serif`,
including canvas text (`ctx.font = 'bold 20px Allo,Arial'`). Monospace stays monospace. A new page or game does the same.

- `allo-latin.woff2` (187 KB, cached for a year) is the variable font cut down to Latin, punctuation, arrows, maths and the
  symbols the site uses (✓ ✕ ★ ▶ ◀ ● ⚠ ⌘ ♥ ↻); `allo.woff2` is the whole font and loads only for characters outside that
  range. If a page starts loading `allo.woff2`, add its character to the range: `static/fonts/allo.css` says how.
- The Avatar Studio (both versions) gets the link and its own font stacks from `src/character/patch_studio.py`
  (the players' one is now set in the brand kit's Schibsted Grotesk by `skin.css`; the agents' console sets Allo in `agent_studio.css`). The legacy banner (`functions/_middleware.js`) adds the stylesheet to the page, since a shadow
  root ignores `@font-face`; the itch.io asset zoos load `static/ads/zoo-ad.js` from grugdigital.com (since December 2026 it
  shows no ads, only a quiet logo link: customers found the pop-up annoying; keep ads out of the previewers). `src/ads/` renders its GIFs with it too (copy `allo-latin.woff2` next to the sources).

## Always send the owner a preview link (not just screenshots)

Work on a branch and push it (not `main`, unless the owner says to). Cloudflare Pages builds every pushed branch at
`https://<branch>.grugdigital.pages.dev/` (lower case, anything that isn't a letter or number turned into `-`, cut to 28
characters). Get the exact addresses from the commit's **Cloudflare Pages** check once it finishes:
`gh api repos/gabrielman25/grugdigital/commits/$(git rev-parse HEAD)/check-runs --jq '.check_runs[] | select(.name=="Cloudflare Pages") | {status, conclusion, summary: .output.summary}'`
and link straight to the pages that changed. A preview also falls back to the legacy site, so old pages work there too.

## The 90s look over everything (December 2026, the owner's call)

The owner had the whole site rethemed in a 1990s style, with the old site archived first on the branch
`archive-2026-12-03` (the commit that was live before). It is a **layer of stylesheets over the looks below, never a
rewrite**: each page keeps its markup and scripts and loads, just before `</head>`:

```html
<link rel="stylesheet" href="/static/retro.css">
<link rel="stylesheet" href="/static/retro-modern.css">   <!-- or retro-classic.css (the Arcade) / retro-site.css (site.css pages) -->
<script src="/static/retro.js" defer></script>
```

- `retro-modern.css` goes over `static/modern.css` and `/agents/`'s own copy (the directory, help, legal, 404, /build/,
  /restaurants/, /packs/ and every pack page: `src/packs/build.py` writes the lines, so keep them there). `retro-classic.css`
  over `arcade/arcade.css` (`/arcade/`, `/arcade/place/`). `retro-site.css` over `static/site.css` (Pearls, /tizzy, /itch,
  /minecraft/). The games themselves, both Avatar Studios and `/agents/minecraft/` are left alone.
- The look: the owner's tiles in `static/retro/` (stars for the directory, chain-link for the developers, kitchen tile for
  the restaurants, parchment for privacy and terms, green mesh for the Arcade, a green carpet for the small pages), content
  in bevelled boxes on the tile, grey Windows bars and buttons, navy title bars, Times headings, Verdana text, blue links.
  It overrides the font stacks, so Allo is still linked but these pages show Verdana and Times.
- `retro.js` adds the **Nightlight Ring box** above the footer (Grug Digital is member #10 of the ring; Prev / Random /
  List / Next go to `/nightlight/` pages), a fake status bar along the bottom (`<body data-status="...">` sets its line) and
  a star trail after the mouse (mouse only; off for reduced motion or `<body data-no-trail>`). It only adds elements.
- A new page in any section adds the three lines (today five: also `static/itch-ads.js` before `retro.js`, and
  `static/archive.js` after it) and `<meta name="viewport" content="width=1000">`. To undo the whole thing, take them out.
- **Fixed width, like the old days**: the column is always 960 px on the modern pages and the Arcade keeps its 920 px;
  these pages set `width=1000` in their viewport tag, so a phone shows the whole page zoomed out (the owner's call:
  the phone layouts under 940 px don't apply on these pages any more).
- **The archive banner** (`static/archive.js`, also on every `/nightlight/` page): a strip along the top saying the page
  is an archived copy, with a capture date between 1998-10-31 and 2009-03-14 worked out from the address. Generic on
  purpose: never a real archive's name, logo or look. "Hide" puts it away for the session.
- **Ads for the itch.io asset packs** (`static/itch-ads.js`, `window.GrugItchAds`; most of Grug's revenue, the owner's call):
  read from `/api/itch-assets` (falling back to `static/itch-assets.json`), so every pack, new uploads too, takes turns.
  On the Arcade they share the slots with Warpdrive (`arcade/arcade.js`): Warpdrive keeps its half of the 728x90 and the
  300x250, the packs get most of the rest, and two pack skyscrapers join each side's rotation (the sky click handler
  leaves `a.itchad` alone). On every other rethemed page `retro.js` puts a 468x60 pack banner under the header and above
  the ring box. The Arcade's own house ads (Discord, YouTube, Instagram, the "Your avatar" banner) wear the 90s look
  too; Warpdrive and KimiLand keep their own.
- **The strange ads** (`SPOOKS` in `static/retro.js`, and the same three in `nightlight/fx.js`): rarely (6% of pages; 8% on
  `/nightlight/`; always with `?spooky` in the address) one banner is Rent-A-Hitman (a parody site), Enrick's Mirror,
  or the patient orientation page (`nightlight/orientation.html`, the owner's YouTube video embedded). Only on the
  directory, help, legal and developers' pages and in `/nightlight/`: never on the Arcade, the kids' and Pearls pages or
  the restaurants' page. The directory (`index.html`, Nightlight Ring column) also lists all three
  plainly (the owner's call), the two outside sites marked "not ours".
- **The GIFs** are `/nightlight/gif/` ones (third-party, decoration only), added by `retro.js` per section.

## The look: classic for the Arcade, modern for everything else

**The Arcade side is the only part of the site in the classic look.** Everything that isn't about the Arcade is modern
(the owner's call, November 2026). The players' Avatar Studio and the Pearls pages were left classic with the Arcade
they feed into; ask the owner before changing that.

**Modern** (`static/modern.css`): the home directory, `/restaurants/`, `/packs/`, `support.html`, `privacy.html`, `terms.html`, `404.html`,
`build/index.html`, plus `/agents/` and `/agents/studio/`, which carry their own copies. One system, three palettes set
with `data-theme` on `<html>`: none (light grey, ink, Grug's green: the directory and company pages), `dev` (near-black:
the developers), `rest` (white, warm ink, tomato: the restaurants). A sticky top bar (`.nav`: the mark, the section's
name, its links, one button), full-width bands on a 1120px column (`.sec`, `.sec-head`), left-aligned type in Allo,
bordered strips rather than rows of floating cards (`.facts`, `.steps`), flat buttons (`.btn`, `.btn.go` for the one main
action), the footer (`.foot`). On light pages the brand mark is `.mark` (the lime tile with the dino cut out). Numbered
steps only for a real sequence. Pictures of the restaurants' tools are drawn in CSS. The 88x31 stamps sit in the modern
footers. New non-Arcade pages use this file and add only their own pieces in a `<style>`.

**Classic** (a 2011-style games site): the Arcade (`/arcade/`, its game page and every game), the players' Avatar Studio
(`/character/`), and the Pearls and promo pages (`character/pearls/`, `tizzy/`, `itch/`). A 920px column over slow pans
of Grug City (`.bgfx`), the 728x90 house ad, the logo banner with the R6 crowd, the shiny green nav bar, the orange
announcement strip, dark shiny box tabs (`.StandardBoxHeader`) over light gradient boxes, shiny gradient buttons, the
social skyscrapers in the gutters, and the grey footer. No dark mode there.

In both looks: Allo (with Arial as the fallback, see above), **no coloured dots next to text and no coloured accent lines
or lips** (the owner finds them ugly), and **phones matter**: check every page at 390px wide. Under 940px
`arcade/arcade.css` (bottom block) reflows the classic column into one (scrolling nav, stacked columns, a 2-up tile grid,
the house ad zoomed to fit), and `modern.css` stacks its grids and hides the bar's links (the footer and the page carry them).

- `arcade/arcade.css` + `GrugArcade.chrome()` (`arcade/arcade.js`) are the classic header, background, side ads, Pearls
  button and footer. Keep the players' nav in step across `arcade/index.html` and `arcade/place/index.html` (Games with
  its genre menu, My Avatar, My Outfits, Grug Studio, Pearls, Help, Grug home). `chrome()` copes with a page that has no
  Games menu.
- The modern pages copy their top bar and footer in by hand too: keep the directory's (`index.html`, `support.html`, `privacy.html`,
  `terms.html`, `404.html`, `build/index.html`), the developers' (`agents/index.html`, `packs/index.html`) and the
  restaurants' (`restaurants/index.html`) in step with each other.
- `static/classic.css`: classic pieces outside the Arcade's own stylesheet (`.gbtn` buttons: green, `.gray`, `.claude`,
  `.blue`; `.Sec` tabbed boxes of any width; `.chips`). `static/legal.css`: the privacy/terms document, in the modern look.
- `static/site.css`: the classic look for the players' small card pages (`character/pearls/`, `tizzy/`, `itch/`): the city
  background fading into green, a `.site-top` logo + nav strip, boxes whose first `h2` becomes a dark shiny title bar.
- The players' Avatar Studio's theme is `src/character/skin.css` (the brand kit look since December 2026; two rows on
  phones), put in by `patch_outfits.py`. Rebuild after changing it.
- Keep the nav in step on the small pages too (`.site-top` in `tizzy/`, `itch/`, `character/pearls/`).

## Partners, sponsors and the stamps

- **Warpdrive** (https://warpdrive.team/, an indie console family; our partner): `WDAD` in `arcade/arcade.js` builds their ads
  (styles: the Warpdrive block in `arcade/arcade.css`): a skyscraper on each side (in the rotation), the 728x90 banner and the
  300x250 box (each Warpdrive about half the time, the page's own ad otherwise) on the Arcade's classic pages, and a tile
  among the packs on `/packs/` (modern, written in that page's script).
  Pre-orders aren't open: the ads send people to see it, never "buy". Every link: `target=_blank rel="noopener sponsored"`.
- **KimiLand** (Roblox UGC sponsor): a skyscraper each side on the classic pages, and the sponsor box under the packs on `/packs/`.
- **The 88x31 stamps** (`static/stamps/`: Warpdrive → their site, YouTube and Discord → ours): `GrugArcade.chrome()` puts them
  top right of the banner and in the footer of every classic page; the small card pages have them as `.site-stamps`, and
  the modern pages have them in their footer (`.foot .stamps`).

## The itch.io asset list (`/packs/`)

`/api/itch-assets` (`functions/api/itch-assets.js` + `src/itch/itch.js`) reads https://polysw.itch.io/ and four itch
collections (the categories, by number in `ITCH.COLLECTIONS`). itch answers 429 to bursts: keep the requests one at a
time and cached, never fan out. `static/itch-assets.json` is the fallback; see README.md. itch cover URLs are signed per
size, so only the `315x250` covers itch gives us work: don't rewrite them to other sizes.

## Grug Studio (`/arcade/grug-studio/`): the Avatar Studio and a block builder on one baseplate

An Arcade game built from the Grug Baseplate template (same engine, light, plastic, camera, controls, GUI and NPC players;
the zoo stations swapped for two pads and a plot). You walk around a studded baseplate as your saved outfit. **Create an Avatar** (the green pad, or the top
button) zooms the camera in on you and opens the real Avatar Studio over the baseplate in a frame (`/character/?embed`,
`src/character/embed.js`): it opens the outfit you play as, and its **Wear it** button saves it
(`GrugStudio.saveAndPlay`, the same save as the arcade card) and messages the game, which dresses you and zooms out.
**Make a Building** (the blue pad) spawns the block builder kept from the retired Building Studio (`build/core.js`, generated from
`src/build/core.js` by `build.py`, wrapped as `window.GrugBuildCore` so its names don't clash with the game's), scaled by its figure (1.8 m = 5.2 studs) so it's true to size next to you;
the sliders change it live, and its settings are saved as `grug.build.v2`. The building stays in the game: there is no
painting or download step any more. The game's sky and baseplate match the Avatar Studio's, so the hand-over looks seamless.

## Games that play in your tab (`/arcade/tab/`) and the Arcade's categories

The Arcade has categories (`CATS` in `arcade/arcade.js`): Plays in Your Tab (3D games marked `tab: true`), 3D Games,
Nintendo 64 Games (`cat: 'n64'`: see "Nintendo 64 games" below) and Nintendo DS Games (under construction, no games yet).
They're listed in the left column of `/arcade/`, and a link can open one directly (`#plays-in-your-tab`, `#3d-games`,
`#n64-games`, `#ds-games`). (The "What do you feel like playing?" pop-up that
asked on arrival was taken off in November 2026 at the owner's request: don't bring it back unasked.) A tab game keeps going in the browser
tab (favicon + title) on the `GrugTab` engine (`arcade/tab/tab.js`): read section 8 of `arcade/claude.md`. The first is
**Sunny Patch** (`arcade/sunny-patch/`, a Baseplate game: the farm is `window.FarmCore`, saved in `grug.sunny-patch.v1`;
the player's settings in `grug.sunny-patch.player.v1`). It has no other players (just you and Poppy), solid black UI
panels, roofless buildings with interiors (Poppy's home, the Seed Shop, the Upgrade Shed, the Wardrobe) and a 50% default
3D resolution (a Game Settings button: 50 / 75 / 100%). The category's shown name is `TAB_BRAND` in `arcade/arcade.js`.

## Nintendo 64 games (`cat: 'n64'`, `src/n64/`)

Real Nintendo 64 ROMs made by Grug, listed in the Arcade under **Nintendo 64 Games**. Each one plays in the browser in
an emulator and can be downloaded to play on a real console. The owner's plan is a simple N64 version of each of the
site's games, and in time for those to be the main ones. The first is **Grug Baseplate 64** (`arcade/grug-64/`): the
Baseplate's physics, stations, voices and sounds, in C. **Read `src/n64/README.md` before making or changing one**: how
to start a game, what is already there, and the rules.

- **The section is experimental** (the owner's call, November 2026): `experimental: true` on its `CATS` entry labels
  it "Experimental" in the Arcade's category list and puts `EXPERIMENTAL_NOTE` (`arcade/arcade.js`: still under
  development, expect bugs, not tried on a console) at the top of the category, on each game's page, and in each play
  page's sidebar (copied by `new-game.py`). Take the flag and the sidebar note off only when the owner says the games
  are stable.
- **A game is the kit plus one file.** `src/n64/kit/` is the engine every game shares (physics, renderer, sound, the
  outfit slot, the console and PC ends, the tools; `kit/README.md` is its reference). A game is `src/n64/<slug>/`:
  `game.c`, a test script, a three-line Makefile. **`python3 src/n64/kit/tools/new-game.py <slug> "<Name>"` starts
  one** from Grug Baseplate 64 (its source and its play page) and prints what is left to do. The game itself goes
  between the marks in `game.c` (`THIS GAME'S AREAS`).
- **250 parts an area** (the owner's rule, November 2026: `PART_GOAL` in `kit/game.h`). A few more are allowed when
  something that has to be there needs them (up to 300, `PART_LIMIT`; past that parts are left out and `make check`
  fails): say what needed them in the game's README. **A big game is several areas joined by doors** (`door(...)`: a
  doorway you walk into, which builds the other area and puts you in it), each with its own 250, never one big world.
  The rest of the rules (one part for the work of several, studs only where they show, a character counts as 40 parts,
  measure in the emulator and write the number down) are in `src/n64/README.md`: keep to them, they are what keeps the
  games playable in a browser.
- **The ROM** is `arcade/<slug>/<name>.z64`, named by `rom` in the game's `GAMES` entry. `make install` in the game's
  source folder builds it and copies it there (needs libdragon; `make check`, the tests, needs only a C compiler).
  Commit the rebuilt ROM with the source change that made it: the site serves the file, it isn't built on deploy.
  A change in the kit reaches a game when that game is rebuilt: rebuild and commit every game's ROM after one.
- **The boot stage is Grug's patched one** (`src/n64/boot/`, read its `README.md`): a stock libdragon ROM does not
  boot in the browser emulator (black screen, `couldn't allocate memory for cached interpreter` in the console). Don't
  switch back to libdragon's default without testing the page.
- **`arcade/<slug>/index.html` is the page that plays it**, not the game: the game on the right in EmulatorJS
  (GPL-3.0, loaded from its CDN at a pinned version unless a copy is at `/static/vendor/emulatorjs/data/`), and a
  **sidebar on the left with the keys** (the owner's layout: nothing over the picture), Download ROM in it. On a phone
  the keys go and the game takes the screen.
- **Players there have a keyboard and a mouse, not an N64 controller.** The sidebar says which key is which button; the
  mouse is the camera (the page drives a second controller's stick with it: click the game to lock the pointer), the
  arrows and Q / E turn it too, a click swings, the wheel zooms. The page also tells the ROM it is a keyboard, and the
  ROM then names keys, not buttons, in its own hints, signs, Help and menu. Any text in a ROM that names a control needs
  both wordings (`KB()` in `game.c`).
- **The Download ROM button is required before the game goes full screen** (the owner's rule): it is on the game's page
  (`arcade/place/`, for any game with `rom`) and in the play page's sidebar. Don't remove either.
- **One ROM, two ways to draw**: on the console's graphics chip when it answers at boot, otherwise all in software,
  which is what a browser emulator gets. Sound is mixed by the CPU. Holding Z at start forces software. **The
  hardware path and real consoles are untested** (November 2026): say so until someone has tried ares or a console.
- **Speed in the browser is the software renderer on an interpreted CPU**: keep `kit/rast.c` and the HUD lean (the FPS row
  in the Game Menu shows where a frame goes), and keep the play page's `OPTIONS` (`CountPerOp` 1: about 35 frames a
  second in the console's time, against half that at the core's default). **Studs cost about a quarter of that** (26
  against 35): the Game Menu can turn them off. Test a change by playing the page headless (Playwright + Chrome through the
  proxy, as for the other games) and reading that row.
- **Sound: the ROM queues its own audio buffers, by physical address** (`snd_feed` in `kit/n64/main.c`). libdragon's audio
  queue is silent with a callback until something queues the first buffer, and the address it gives the hardware
  crashes the browser emulator's core. Measure sound at the emulator's output when testing (an AnalyserNode on what
  connects to the AudioContext's destination): "the AudioContext is running" proved nothing the first time.
- **Same physics as the web games**: `kit/phys.c` is AmbientCore ported line for line, and `kit/tools/physdiff.cjs` checks it
  against the Baseplate's own script. Voices and sounds are baked from `static/voice.js`, `static/sfx.js` and the clips
  by `kit/tools/mkaudio.py`: re-run it (`make assets`) after new Voice Lab numbers, then rebuild the ROM.
- **You wear the outfit you play as on the site, through the ROM's outfit slot**: 128 KB at a fixed place in the ROM
  file (1 MB in) with the shirt, pants and face as small 256-colour pictures and the head's shape as a few rings of
  points. The file on the site has Grug in it (`kit/assets/outfit-default.fit`, made by `make assets`); the play page and the
  game's page write the player's own over it in a copy in the tab (`GrugOutfit64.wear`, `static/outfit64.js`),
  and that copy is what plays and what **Download ROM** gives. No other outfit goes into a ROM, and the head is measured
  from the outfit's own `.glb`, so there is no list of shapes to keep. The slot's layout is in two places that must
  match (`static/outfit64.js`, `kit/outfit.h` / `kit/outfit.c`): change them together and bump the version (it is 2).
  **Every character is bald and drawn unlit** (the owner's call, November 2026: no hair until it can be done well, and
  no per-face light on characters, which made heads look faceted; `CHAR_HOW` in `game.c`). The hardware path draws one
  colour a face.
- **The Game Menu's Stress test** swaps the zoo for a world of 100 to 4000 bricks to see what the machine can take
  (`?stress=N` or `?stress=sweep` on the play page; a test reads `game_stat` out of the emulator's memory). In the
  browser a polygon costs about 45 microseconds: 250 parts plays like the zoo, 500 at about 20 frames a second, 1000 at
  about 13. The table is in `src/n64/kit/README.md`: it is where the 250-part rule comes from.
- The usual Arcade rules still hold inside the ROM: no title screen, the 2010 GUI, red means danger, a Game Menu.
  What can't apply on a console is left out: Pearls, saving.
- "Nintendo 64" is written in plain text with the trademark line, never Nintendo's logos or artwork, and every
  character, sound and picture in a ROM is Grug's own.

## The accessory pack pages (`/packs/blocky-hats/`, `/packs/<slug>/`, `src/packs/`)

Search pages for the avatar accessory packs, in the developers' section (same look and bar as `/packs/`):
`/packs/blocky-hats/` lists the blocky packs side by side with their free models, and each pack has a page with every
model in it. **Generated** by `python3 src/packs/build.py` from `src/packs/packs.json` (the words) and `items.json` (the
models, from each pack's asset zoo); pictures and their Google Images metadata by `src/packs/images.py`. Run
`python3 src/seo/seo_head.py` after either. Only packs made for the blocky 8x8 head are called blocky: Cozy Christmas
Accessories and Shred Season Goggles are for rounded heads and are listed apart. Read `src/packs/README.md` first.

## Grug Arcade (`/arcade/`)

Games live in `arcade/<slug>/index.html`; follow `arcade/claude.md` (no title screens, flat classic UI, retro
animations, the player wears their saved outfit via `GrugOutfitRig`, Pearls only through `GrugPearls.reward` /
`GrugPearlPopup`, never a Pearl balance on screen). Every game's frame loop asks for the next frame first and catches a
frame's errors (`frameStep`/`loopStep` + a small wrapper, errors counted in `window.GrugLoopErrors`): a loop that scheduled
itself on its last line froze for good on any error while the Game Menu kept working. Keep it that way in new games. Saved outfits are `static/outfits.js` (IndexedDB `grug-outfits`,
active id `grug.outfit.active`); the studio's My outfits layer is `src/character/outfits.js`, put into
`character/index.html` by `patch_outfits.py` (also run by `patch_studio.py`/`build.py`).

## Player voices (`static/voice.js`): in every Arcade game

`window.GrugVoice` plays the voice actress's player lines (`static/voice/player/*.mp3`: jump, dodge, attack, death,
the laugh) for actions: jump, dodge, attack (a swing), hurt, death, fall (fell to death / off the map),
laugh (got an elimination). Each action has a chance, cooldown, delay, priority, volume/speed/pitch ranges and a clip
pool: all in `DEFAULTS` at the top of the file. Players pick their avatar's pitch (and speed) inside a safe zone
(`grug.voice.v1`); other players get a voice from their name (`voiceFor`).

**Every game has them** (November 2026; they started in Zone Royale). A game loads `/static/voice.js`, calls
`GrugVoice.attach(ctx, out)` once its AudioContext exists, and has a small `Voice` object just above `Snd`:
`Voice.say(who, line)` (you: your avatar voice; anyone else: `GrugVoice.say(line, { name, id, dest })`, from where they
stand) and, in most games, `Voice.died(who, killer)` (death or fall, and the killer's laugh). Monsters, zombies, bugs and
dummies don't speak. The Game Menu has a **Voices: On / Just mine / Off** button (`#mVoice`, `GrugVoice.menuButton`; a
`#sVoice` row in Slide 999; Zone Royale keeps its own voice settings rows), kept in `grug.voice.v1` for every game.
A new game gets all of this from the Starter (below): call `Voice.say` where the thing happens and leave the chances,
cooldowns and volumes to `DEFAULTS`.

The owner tunes it in the Voice Lab (`arcade/zone-royale/voice-lab/`, built from `src/voice/` by
`python3 src/voice/build.py`; rebuild after changing `static/voice.js`, `static/sfx.js` or the clips) and sends back its
exported JSON: put those values into `DEFAULTS` (and its `sfx` part into `static/sfx.js`, below). The lab's "Use in the
games" saves `grug.voice.tuning.v1` (and `grug.sfx.tuning.v1`), which override the defaults in that browser until reset
(Zone Royale's Game Settings shows a "Voice Lab tuning" row with the button).
**The voice cinematic** (`/arcade/zone-royale/?cinematic`): `Cine` in Zone Royale directs a hero (your voice and outfit)
and three rivals (names picked for a low, a high and a middle voice) through one shot per action on a clear stretch of the
spawn island; only the shot's action speaks, and every line plays. `python3 src/voice/build.py --cinematic FILE` writes a
single-file copy (voices built in, classic looks) to send around.

## The soft tap and the soft thud (`static/sfx.js`): the menu and falling-apart sounds

Every game used to share two loud sound files: `tick` (a ringing ping, played for menus, buttons and countdowns) and
`fall` (a plop, played when a character fell apart and when you respawned). The owner found them too loud: **both files
are gone from every game** (November 2026), replaced by `window.GrugSfx`, a small synth: `GrugSfx.tap(ctx, dest,
{ kind })` (a short, soft "tok"; kinds `select`, `open`, `close`, `count`, `deny`, `hover` are the same sound at another
pitch and length) and `GrugSfx.thud(ctx, dest)` (a low, soft thump with a puff of air; the voices carry the death
itself). In the games they are `Snd.play('tick' | 'click' | 'open' | 'close' | 'count')` and `Snd.play('oof', x, y, z)`
(`Snd.tap()` / `Snd.thud(v)` in Slide 999). Everything about how they sound is `DEFAULTS` at the top of the file
(volume, note, length, how far the note falls, brightness, the puff), tuned by ear in the Voice Lab's "Menu tap and
falling-apart thud" box, or from the console (`GrugSfx.setConfig({ tap: { volume: 0.06 } })`). Never bring the old files
back, and don't add a loud beep for a menu or a death in a new game.

## The Grug Starter (`/arcade/starter/`): the bare baseplate new games start from

`arcade/starter/index.html` is **generated** by `python3 src/starter/build.py` from the Grug Baseplate
(`arcade/baseplate/index.html`, the zoo of every station): the same engine with the stations taken out, so it is just
the baseplate, you, three other players (`NPCS`), a damage pad, a kill brick and a training dummy to swing at (F, a
click or a tap), which between them play every voice line and both soft sounds. Never hand-edit it: change the Baseplate
(the engine) or `src/starter/build.py` (what the Starter leaves out and adds) and run the build; it stops if the
Baseplate no longer matches what it expects. `--single FILE` also writes one self-contained file (three.js, the voices,
the sounds and the font built in; the Pearls wallet and saved outfits left out, so everyone wears the classic looks)
that plays opened from a disk: that is the file to send the owner when they ask for "the template". New games copy the
Starter (see `arcade/claude.md`, section 0); neither it nor the Baseplate is listed in the Arcade.

## Help and contact (`support.html`)

The modern customer support page (the directory's look), which took over the legacy `/support.html`: where to reach us
(Discord, text 954-459-6301), what to send (the purchase code from the bottom of `/character/pearls/`), common questions
by section (players, game developers, restaurants), the refund policy (`#refunds`: `terms.html` links to it; keep its
wording in step with the terms) and who we are. Every "Help" link on the site goes here.
