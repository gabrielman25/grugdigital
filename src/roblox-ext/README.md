# Grug Skins: Roblox to Minecraft (Chrome extension, prototype 0.1)

Turns Roblox classic clothing and outfits into Minecraft skins right on roblox.com.

- **On any list of items** (the Marketplace, search, recommendations): every classic shirt, T-shirt and pants card gets
  a small green **MC skin** button. Tap it and the skin opens in a panel on the right, turning in 3D.
- **On a classic shirt, T-shirt or pants page**: a **Make a Minecraft skin** button under Buy / Add to cart.
- **Wear with**: the last shirt, T-shirt and pants you made are remembered, so making pants after a shirt gives one skin
  wearing both (tap the chip to take a piece off).
- **On the avatar editor** (roblox.com/my/avatar): **Make my outfit a Minecraft skin**. **On a profile**: **Make this
  avatar a Minecraft skin**.
- **The toolbar button**: your current outfit as a skin (when you're signed in to Roblox), or anyone's by username.
- In the panel: x8 (64 × 64, classic) or x16 (128 × 128, HD), **Download** (into Downloads), **Play in minigames**.

## Install (for testing, or from the itch.io zip)

1. Unzip `grug-skins-extension.zip` into a folder you'll keep.
2. Open `chrome://extensions`, turn on **Developer mode** (top right).
3. **Load unpacked** → pick the folder with `manifest.json` in it.
4. Pin it (the puzzle-piece menu → the pin), then open roblox.com.

Works in Chrome, Edge, Brave and Opera (anything built on Chromium).

## How it works

The extension is small on purpose: the converting is done by **grugdigital.com/skins/ext/**, shown in the panel, with
the same engine as grugdigital.com/skins/. So when the converter gets better, everyone who installed the extension gets
it, with no new version to download (that matters for a zip from itch.io, which never updates itself).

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

## Privacy

The extension keeps only the last shirt, T-shirt and pants you made, in this browser. To make a skin it sends the
item's number or the player's username or number to grugdigital.com, which works like grugdigital.com/skins/: each skin
made is posted, with the Roblox username when there is one, to the Grug Digital staff's Discord so we can check it (see
grugdigital.com/privacy.html). It doesn't read anything else on Roblox, and it never sees your Roblox password.

Not made by, affiliated with or endorsed by Roblox Corporation or Mojang / Microsoft.

## Tested (December 14, 2026)

In Chrome for Testing 158 with the extension loaded, on the real roblox.com (signed out): the Classic Shirts list (120
of 120 cards got the button), a T-shirt search (119 of 119), the Y2k shirt page, the Black Jeans pants page with the
shirt worn too, a profile (builderman), the toolbar button by username, and Download. **Not tested yet:** signed in to
Roblox (the avatar editor's button and the toolbar button's "your outfit"); without a sign-in they ask for a username.
