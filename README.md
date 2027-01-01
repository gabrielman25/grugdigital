# Grug

The Grug site: https://grugdigital.com/ (Cloudflare Pages, deploys on every push to `main`; also reachable at grugdigital.pages.dev).

The site is being rebuilt from scratch on `main`. The old site is kept, unchanged, on the **`legacy`** branch.

**December 8, 2026:** the home page is the new storefront (brand kit v3: `/`, `/packs/`, `/gold/`, `/wallet/`, `/toolbox/`; see CLAUDE.md). The storefront has a Games section since January 1, 2027 (the Arcade stays unlinked), and the Avatar Studio and the Minecraft Skin Studio are one **Character Studio** (`/studio/`) in the same look. No accounts, and money only through itch.io and Gumroad. Before that, from December 4, the home page (`index.html`) is a blank page while the new storefront is built. Its **Site history**
button opens `/history/`, which lists every earlier home page with its dates and opens each as a full working copy of
the site, served by Cloudflare Pages from a frozen `history-*` branch (see CLAUDE.md, "Site history").

## How the two fit together

- **`main`** is the new site, in three sections with the home page (`index.html`) as their directory:
  **players** (`arcade/`, `character/`), **game developers** (`agents/`, `agents/studio/`, `packs/`) and **restaurants**
  (`restaurants/`, whose tools are still served from the legacy deploy). Only the Arcade side keeps the classic 2011
  look; everything else is modern (`static/modern.css`). See CLAUDE.md, "Three sections, one directory" and "The look".
- **`legacy`** is the old site exactly as it was. Cloudflare deploys it to https://legacy.grugdigital.pages.dev.
- **`functions/_middleware.js`** joins them: any address that `main` doesn't have a file for is served from the legacy
  deploy, at the same address, with a banner on top saying it's the legacy version (linking to the new site). So every
  old link, QR code, NFC tag and installed app keeps working, and people keep their saved games, avatar and Pearls.
- The old home page is at **`/legacy`**.

## Building the new site

- Add files to `main` as usual. A file on `main` always wins over the legacy page at the same address, so building a new
  page at an old path (say `games/`) replaces the old one there.
- Until you mean to replace them, avoid the old site's top-level names: `alchemy app assets avatar business coco community
  crafthouse create for games labs links make managers me partners play profile restaurant rewards rodeo shop showcase
  site soluna teahouse tools work`, and `sw.js`, `offline.html`, `pearls.html`, `credits.html`. (`privacy.html`,
  `terms.html` and `support.html` are on `main` now, in the modern look: they took the old pages' addresses over.)
  `managers/` is printed on business cards: keep it working.
- The new site's own files so far live in `static/` (the Allo font in `static/fonts/`, the Pearls wallet, the itch fallback list).

## Asset packs from itch.io (`/packs/`)

`/packs/` (the developers' section) lists the asset packs on https://polysw.itch.io/, live, so a new upload shows up on its own (within about
5 minutes; open `/api/itch-assets?refresh=1` to fetch it right away).

- `functions/api/itch-assets.js` serves `/api/itch-assets`: reads itch, keeps a copy in Cloudflare's cache, refreshes it
  every 5 minutes, keeps serving the last good copy if itch is down.
- `src/itch/itch.js` decides what shows: every asset pack on the itch profile (games and tools are left out; hide a
  project from the profile and it leaves the site too). The **categories are itch collections**, listed by number in
  `ITCH.COLLECTIONS` at the top of that file: Avatar Accessories, Characters & Avatars, Pets & Creatures, Game Kits &
  Props. Add a new upload to one of them on itch (the "Add to collection" button on its page) and it moves into that
  category on the site; until then it shows under "All" and "Just added". Renames and reordering on itch carry over.
- `static/itch-assets.json` is the fallback copy the page uses if the live feed can't be reached. Refresh it with
  `NODE_USE_ENV_PROXY=1 node src/itch/snapshot.mjs` (Node 18+; drop the variable if you're not behind a proxy).

## Building Studio (retired)

`/build/` was a studio for painting textured buildings. It was retired in November 2026: the address shows a short note,
and only `build/core.js` is left, for the Grug Studio game's "Make a Building" pad (`python3 src/build/build.py` writes
it from `src/build/core.js`). The last commit with the whole studio is `100f36c`.

## Avatar Studio (`/character/` for players, `/agents/studio/` for agents)

The Roblox character maker: hair, face, a custom shirt and pants painted with Gemini (Nano Banana), and a rigged R6
`.glb` download. It comes in two versions built from the same file:

- `character/index.html`: **the players' studio**, made for kids and hobbyists (tabs with words under them, a wardrobe,
  Back / Next, My outfits, "Play in the Arcade"). Generated, so don't hand-edit it: see `src/character/README.md`.
- `agents/studio/index.html`: **the agents' studio**: no pickers, sliders or tabs, just the 3D view and a console with
  the three steps (look, outfit, export). Someone can paste https://grugdigital.com/agents/studio/ into a Claude chat,
  describe a character, and Claude makes it. Generated by `src/character/agent_studio.py`.
- `agents/studio/claude.md` (also written to `character/claude.md`, which older prompts and skills fetch): the guide
  Claude and other AI agents follow. Linked from the page and from `/llms.txt`.
- `window.GrugStudio` is the agent API on both pages; recipe links like `/agents/studio/?hair=ponytail&outfit=…` open
  the studio with a character already set up.
- A new studio version: `python3 src/character/build.py path/to/studio.html` (no path: refresh the layers only), then
  `python3 src/seo/seo_head.py`.
- Pearls: since December 2026 they come only with the Grug Gold membership, and Pearl packs (Stripe) are switched off:
  `CFG.memberOnly` and `CFG.shop` in `static/pearls.js` (the shared wallet, daily Pearls, the starting balance and the `/tizzy` promo),
  `character/pearls/` (the studio's Pearls page: packs, Grug Gold, daily Pearls), `tizzy/` and `itch/` (the promo landing pages; `itch/` is where the ads on the itch.io pages and zoos land,
  see `static/ads/`).
  R6 exports cost Pearls; making and saving characters is free.
- The Claude skill: `src/skill/` (served as `/character/roblox-characters.zip`, linked from `/agents/`).

- Starter outfits: every look in `character/looks/looks.json` (Gemini-painted, with `arcade/outfits/<id>.glb`) is saved
  into a new browser's My outfits once (`GrugOutfits.seed()`); Grug (`default: true`) is who they play as. A new look:
  paint it in the studio, put shirt/pants PNGs in `character/looks/<id>/`, add it to `looks.json`, then build its .glb and
  preview headlessly from the studio (`buildCharacterGLB()`, animation clips stripped).
- The studio's Gemini reference shows the front avatar standing (`src/character/patch_pose.py`; soles and leg tops come
  out black).
- `static/showcase/`: Blender Cycles renders of the outfits in action poses (transparent WebP) and scenes from the
  games, used on `/agents/` and in the `/packs/` tiles.
- `static/slop/`: characters an agent made on its own, from the owner: the "before" row on `/agents/`, above the same
  showcase renders.
- Saved outfits ("My outfits": save, edit, rename, delete, **Play as**): `static/outfits.js` (`window.GrugOutfits`, an
  IndexedDB store per browser) and the studio layer `src/character/outfits.js`, injected by
  `src/character/patch_outfits.py`. Ready-made game looks: `character/looks/` (`looks.json` + the clothing PNGs).

## Grug Arcade (`/arcade/`)

Browser games in the classic blocky style, each one self-contained: `arcade/slide-999/`, `arcade/zombie-zones/`, and
the list at `arcade/index.html` (with the "Playing as" outfit picker). Every game also has its own page,
`/arcade/place/?id=<slug>` (laid out like a classic place page: screenshot, Play, description, controls, details,
Recommendations); the list's tiles open it. The game data for both is `GAMES` in `arcade/arcade.js`, and their shared look
is `arcade/arcade.css`.

- `static/outfit-rig.js` (`window.GrugOutfitRig`) dresses a game's blocky rig in a saved outfit; the player wears the
  one they picked, other saved outfits become the other players (and, tinted green, Zombie Zones' zombies).
  `arcade/outfits/*.glb` are the games' own outfits (each with its own head shape), built from `character/looks/`.
- Pearls in games: `GrugPearls.reward(game, n, cooldown)` (Slide 999 KM's Rebirth: 2 Pearls, once per 24 hours) and
  `static/pearl-popup.js` (`window.GrugPearlPopup`: the "You got X Pearls" pop-up and the "Buy for X Pearls?" box for
  in-game cash). Games never show a Pearl balance on screen.
- `arcade/claude.md` is the guide for Claude sessions building a game for the site ("push it to the site").

## Grug Studio (`/arcade/grug-studio/`)

A baseplate game: create your avatar (the players' Avatar Studio opens over the baseplate, `/character/?embed`) and make a
building with the block builder (`build/core.js`, changed live with sliders while you walk around it at true scale).
See CLAUDE.md.

## Grug for restaurants (`/restaurants/`)

The restaurants' front door on the new site: the one-tap setup, the free rewards card, website and dashboard, the
managers' tour and the custom games offer. The tools it opens are the legacy deploy's (`/restaurant/`, `/rewards/`,
`/business/`, `/managers/`, `/partners/`), served with a "Grug for restaurants" bar by `functions/_middleware.js`.

## Changing the legacy site

Push to the `legacy` branch. It redeploys to the legacy address and the main address picks it up straight away.
