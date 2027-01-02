# Grug Skins: Roblox to Minecraft (Chrome extension 0.6)

Turns Roblox classic clothing and outfits into Minecraft skins right on roblox.com.

- **On any list of items** (the Marketplace, search, recommendations): every classic shirt, T-shirt and pants card gets
  a small button that opens out to **Minecraft shirt** (or T-shirt, or pants). The skin opens in a panel on the right, in 3D.
- **On a classic shirt, T-shirt or pants page**: the same button, full width, under Add to cart.
- **Wear with**: the last shirt, T-shirt and pants you made are remembered, so pants can be worn with the shirt made before.
- **Skins** in Roblox's top menu, and the toolbar button: your own outfit, anyone's by username, Find shirts, Find pants, My
  skins. On a profile, **Minecraft skin** next to Add Friend.
- **In the panel**: a head that goes with the clothes on every skin, seven reels with arrows (a press on a picture
  locks it), Random, Browse catalog (hats, glasses, necklaces on the armor layer; skin, hair, color, eyes, mouth), Male / Female arms, 8x / 16x, Download, Play.
- **My skins** keeps every skin made, with its head and accessories, and opens it again to change.
- **Customize on Grug Digital** (in the panel) and **Customize** (on each of My skins, new in 0.5) open that skin in the big catalog on
  grugdigital.com/skins/, wearing the same clothes and head.
- **Our Roblox games**, in the toolbar button's window only (new in 0.6): a picture, a name and Play for each, and a line that says whose they are
  and why they're there. **Nothing of them goes into Roblox's own pages** (the owner's call, January 1, 2027): see "Our games" below.

## Install (for testing, or from the itch.io zip)

1. Unzip `grug-skins-extension.zip` into a folder you'll keep.
2. Open `chrome://extensions`, turn on **Developer mode** (top right).
3. **Load unpacked** → pick the folder with `manifest.json` in it.
4. Pin it (the puzzle-piece menu → the pin), then open roblox.com.

Works in Chrome, Edge, Brave and Opera (anything built on Chromium).

## Where people get it

grugdigital.com/skins/ has it in the bar on every screen ("Chrome extension"): a card with the download, these steps and a line about our
games. The file is `static/roblox-ext/grug-skins-extension.zip`. **After any change to the extension, run `python3 src/roblox-ext/build.py`** and commit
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
- `to-site.js`: a skin's way to the site's catalog. The skin is in the address, after the `#`, which no server gets: the panel is a frame inside
  roblox.com, so the browser keeps its storage apart from the site's. No username, Roblox number or name goes along. Written by `build.py` from
  `skins/ext/to-site.js`: change it there. The site's side is `skins/kit/from-ext.js`; change the two together, and keep reading what older copies write.
- `render3d.js`: the 3D pictures of My skins. Written by `build.py` from `skins/experimental/heads/render3d.js`: change it there.
- `manifest.json`: Manifest V3. Permissions: `storage` (the remembered shirt / pants), `downloads` (saving skins);
  hosts: www.roblox.com (the buttons), users.roblox.com (who is signed in, for the toolbar button), grugdigital.com
  (what an item is, and the panel).
- `content.js`: the buttons on roblox.com and the panel (in a shadow root, so Roblox's styles can't reach it). Card
  buttons need no lookup: a card's picture address names its type (`…/420/420/Shirt/…`, `Tshirt`, `Pants`). An item
  page is checked with `grugdigital.com/api/roblox?item=<id>`.
- `background.js`: asks grugdigital.com what an item is, asks Roblox who is signed in, saves downloads.
- `popup.html` / `popup.js`: the toolbar button.

If Roblox changes its pages and a button goes missing, the places to look are in `content.js`: `.item-card-container`
(cards), `.item-card-thumb-container` (where the card button goes) and `.item-purchase-btns-container` (under Buy).

## Our games

Which ones is the `games` section of `skins/ext/config.json`, so a game is added or taken out with no new download: `on`, `ids` (the numbers from
`roblox.com/games/<number>/`) and `most` (the window shows four at most, in one row, picked at random when there are more; one or two get a wide card).
`tag` is the heading and `about` the line under it, which always names Grug Digital and the extension. Names and pictures come from
`grugdigital.com/api/roblox?games=`. People turn them off with "Show Grug Digital games" in the window.

**Versions 0.3 to 0.5 put these games in Roblox's Charts**, and those copies are still out there (a zip never updates itself). They go by the rest of the
section: `pages` says which Roblox pages get games, and the others where on the page. So `pages` is `["/none"]` and the others `.grug-none`, which is nowhere,
and every old copy stopped within about an hour. **Never change or remove those keys**: without them an old copy goes back to the Charts places
it came with. `test/config.test.cjs` checks it. `extension.latest` is what makes their window show **Update**.

## Privacy

The extension keeps the skins you made (with how their heads are set) and the last shirt, T-shirt and pants, in this browser. To make a skin it sends the
item's number or the player's username or number to grugdigital.com, which works like grugdigital.com/skins/: each skin
made is posted, with the Roblox username when there is one, to the Grug Digital staff's Discord so we can check it (see
grugdigital.com/privacy.html). Opening the toolbar button's window asks grugdigital.com for the
names and pictures of our games, with nothing about the person. It doesn't read anything else on Roblox, and it never sees your Roblox password.

Not made by, affiliated with or endorsed by Roblox Corporation or Mojang / Microsoft.

## Tested, version 0.1 (December 14, 2026)

In Chrome for Testing 158 with the extension loaded, on the real roblox.com (signed out): the Classic Shirts list (120
of 120 cards got the button), a T-shirt search (119 of 119), the Y2k shirt page, the Black Jeans pants page with the
shirt worn too, a profile (builderman), the toolbar button by username, and Download. **Not tested yet:** signed in to
Roblox (the avatar editor's button and the toolbar button's "your outfit"); without a sign-in they ask for a username.
