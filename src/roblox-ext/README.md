# Grug Digital: Roblox to Minecraft Skin Converter (Chrome extension 1.0)

Grug Digital's own extension (the owner's call, January 1, 2027: "the official face of Grug Digital"). Until 0.6 it was called Grug Skins. **Its name and description keep the
words "Roblox to Minecraft skin converter"**: that is what most people look for.

**Behind the toolbar button** (`popup.*`), in the brand kit's look:

- **Today's skin**: a present to open once a day, a Minecraft skin from the site's own generator, another one for everybody and another kind each day of the week. Keep it or trash it.
- **Make my skin**, somebody else's by username, Find shirts, Find pants. The skin opens in the site's converter page.
- **My skins**: the last four. **See all** opens **grugdigital.com/my-skins/**, a page of the site with the site's top bar.
- **Their Roblox picture**, which is also their picture in the top bar of grugdigital.com. A switch turns that off.
- **News**, and the way to grugdigital.com.
- **One ad at a time**, another one each time it opens: our Roblox games and our itch.io packs. A switch turns it off.

**On roblox.com** (`content.js`), in Roblox's own look, as before:

- a small button on every classic shirt, T-shirt and pants card, and a big one on an item's own page; **Minecraft skin** on a profile; **Skins** in the top menu. Each opens the converter in a panel on the right.
- **Wear with**: the last shirt, T-shirt and pants made are remembered, so pants can be worn with the shirt made before.
- **Nothing of our games, packs or news goes into Roblox's own pages** (the owner's call, January 1, 2027).

## Install (for testing, or from the itch.io zip)

1. Unzip `grug-skins-extension.zip` into a folder you'll keep.
2. Open `chrome://extensions`, turn on **Developer mode** (top right).
3. **Load unpacked** → pick the folder with `manifest.json` in it.
4. Pin it (the puzzle-piece menu → the pin), then open roblox.com.

Works in Chrome, Edge, Brave and Opera (anything built on Chromium).

## Where people get it

grugdigital.com/skins/ has it in the bar on every screen ("Chrome extension"): a card with the download, these steps and a line about our
games and packs. The file is `static/roblox-ext/grug-skins-extension.zip`. **After any change to the extension, run `python3 src/roblox-ext/build.py`** and commit
that zip with it: the build writes it there. The itch.io page has its own copy, uploaded by hand.

## How it works

The extension is small on purpose: the converting is done by **grugdigital.com/skins/ext/**, shown in the panel, with
the same engine as grugdigital.com/skins/. So when the converter gets better, everyone who installed the extension gets
it, with no new version to download (that matters for a zip from itch.io, which never updates itself).

- **The panel's page** is written once, in `site.js` (`GRUG_PANEL`): `skins/ext/`, which every installed copy loads, 0.3.0 too. A change to
  it, to `skins/ext/config.json`, or to the heads and the engine it reads (`skins/experimental/heads/`, `skins/experimental/engine/`: one source
  with the draft web converter) reaches everyone at once. Try a new panel at another address first, opened only by a test build:

      python3 src/roblox-ext/build.py --site https://<branch>.grugdigital.pages.dev --panel /skins/<folder>/

  The messages between the two are listed at the top of `skins/ext/index.html`.
- `skins/ext/to-site.js`: a skin's way from the converter's page to the catalog on /skins/. The skin is in the address, after the `#`, which no server gets. No username, Roblox number or name goes along. The other
  side is `skins/kit/from-ext.js`; change the two together, and keep reading what older copies write.
- **`bridge.js`**, on grugdigital.com only: it gives the site's pages the Roblox picture, My skins and the daily skin, when they ask with `window.GrugExt` (`static/grug/ext.js`, which
  says how, and keeps the same things in the browser for people without the extension). See "For our games" below.
- **Today's skin** is the site's `/my-skins/today/`, in a frame: `today.js` is the card, `skin.js` makes the skin (the generator in `skins/feed/`), `my-skins/days.js` has the kinds. A change there
  reaches every copy at once. The window shows the day's colour and a present until it is there.
- **News** is `skins/ext/news.json`, four at most, newest first. Only what is live. The button counts the ones a person hasn't seen.
- **Ads** come from `games` in `skins/ext/config.json` and from `static/grug/offers.json` (every asset pack with a picture; not the license, the tools or the patterns). A game about one time in three; never the same twice running.
- `kit/` in the zip is the site's own `grug.css`, `grug.js` and `my-skins/days.js`, put in by `build.py`. No copy is kept here.
- `render3d.js`: the 3D pictures of My skins. Written by `build.py` from `skins/experimental/heads/render3d.js`: change it there.
- `manifest.json`: Manifest V3. Permissions: `storage`, `downloads` (saving skins); hosts: www.roblox.com (the buttons), users.roblox.com (who is signed in, who a typed name is), thumbnails.roblox.com and rbxcdn.com
  (the picture), grugdigital.com (what an item is, the converter, the daily skin, news, the bridge).
- `content.js`: the buttons on roblox.com and the panel (in a shadow root, so Roblox's styles can't reach it). Card
  buttons need no lookup: a card's picture address names its type (`…/420/420/Shirt/…`, `Tshirt`, `Pants`). An item
  page is checked with `grugdigital.com/api/roblox?item=<id>`.
- `background.js`: asks grugdigital.com what an item is, asks Roblox who is signed in and for their picture (again when it is three hours old), saves downloads.
- `popup.html` / `.css` / `.js`: the toolbar button's window, 384 x 596, and shorter on a low screen.

## For our games: bringing the Roblox character

```html
<script src="/static/grug/ext.js"></script>
<script>
  GrugExt.me()          // { id, name, display, head } or null; head is a picture for an <img>
  GrugExt.character()   // what they wear on Roblox: { shirt, pants, tshirt, items: [{ type, thumb … }], body: { head: '#rrggbb' … } } or null
  GrugExt.skins()       // their Minecraft skins: [{ key, name, kind, x8, x16 … }]
  GrugExt.on(f)         // called with 'me', 'skins' or 'today' after a change
</script>
```

It works on grugdigital.com, in a page or in a frame of it, with or without the extension. No game uses it yet. `character()` asks `/api/roblox` with the player's Roblox number, so **the first game that calls it gets a line in
privacy.html#extension**. A game on another site (itch.io) can't ask: the bridge runs on grugdigital.com only.

If Roblox changes its pages and a button goes missing, the places to look are in `content.js`: `.item-card-container`
(cards), `.item-card-thumb-container` (where the card button goes) and `.item-purchase-btns-container` (under Buy).

## Our games

Which Roblox games take their turn as the ad is the `games` section of `skins/ext/config.json`, so one is added or taken out with no new download: `on` and `ids` (the numbers from `roblox.com/games/<number>/`). Names and pictures
come from `grugdigital.com/api/roblox?games=`. `tag`, `about` and `most` are read by 0.6, which showed up to four in a row.

**Versions 0.3 to 0.5 put these games in Roblox's Charts**, and those copies are still out there (a zip never updates itself). They go by the rest of the
section: `pages` says which Roblox pages get games, and the others where on the page. So `pages` is `["/none"]` and the others `.grug-none`, which is nowhere,
and every old copy stopped within about an hour. **Never change or remove those keys**: without them an old copy goes back to the Charts places
it came with. `test/config.test.cjs` checks it. `extension.latest` is what makes their window show **Update**.

## Privacy

In this browser: the skins, today's skin, the Roblox name and picture, the last username typed, the news seen, the switches. To make a skin it sends the item's number or the player's username or number to grugdigital.com, which works
like grugdigital.com/skins/: each skin made is posted, with the Roblox username and avatar picture when there is one, to the Grug Digital staff's Discord so we can check it (see grugdigital.com/privacy.html). **The daily skin is not**:
it is made in the browser and nobody is told. The Roblox picture goes from Roblox to the browser, never through us. Opening the window reads the news, the list of packs and our games' names from grugdigital.com, with nothing about the
person. No ad is counted. It never sees the Roblox password.

Not made by, affiliated with or endorsed by Roblox Corporation or Mojang / Microsoft.

## Tested, version 1.0 (January 2, 2027)

In Chrome 160 with the extension loaded, against stand-ins for Roblox's answers and a copy of the site on the same computer: the real window from the toolbar button, the present (open, keep, trash, bring back, each day of the week),
Make my skin, news, the ads, the picture in the site's top bar, /my-skins/ on a computer and on a phone with and without the extension, the panel on a stand-in Roblox page. **Not tested yet:** the real roblox.com, signed in.

## Tested, version 0.1 (December 14, 2026)

In Chrome for Testing 158 with the extension loaded, on the real roblox.com (signed out): the Classic Shirts list (120
of 120 cards got the button), a T-shirt search (119 of 119), the Y2k shirt page, the Black Jeans pants page with the
shirt worn too, a profile (builderman), the toolbar button by username, and Download. **Not tested yet:** signed in to
Roblox (the avatar editor's button and the toolbar button's "your outfit"); without a sign-in they ask for a username.
