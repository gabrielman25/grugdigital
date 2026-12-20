# Blind Box Simulator (was Grug Blind Box): handoff for the next Claude session

This file is the starting point for a Claude session that works **only on the blind box game**. Read it all, then read
the repo's `CLAUDE.md` (its rules still apply here). The owner will also hand you 3D assets and environments to use.

## Where things are

| What | Where |
| --- | --- |
| The game (one file, **generated**) | `arcade/blind-box/index.html`, built by `python3 src/blind-box/build.py` from `src/blind-box/` (read its README) |
| Its branch | `blind-box` in `gabrielman25/grugdigital` (not merged into `main`; nothing is live on grugdigital.com yet) |
| Preview | https://blind-box.grugdigital.pages.dev/arcade/blind-box/ (Cloudflare Pages builds every pushed branch) |
| Prize engine | `agents/accessories/gen.js` → `window.GrugAccessories` (guide: `agents/accessories/claude.md`); v1 bakes its pieces into the page (`src/blind-box/pieces/`) |
| The engines under it | `character/acc/` (three.js, `eyewear.js`, `jewelry.js`, swords; read its README) |
| Site directory entry | `directory/index.html`, games list: "Grug Blind Box … (first draft)" |

Work on the `blind-box` branch (or a branch off it), push, and give the owner the preview link from the commit's
Cloudflare Pages check (command in `CLAUDE.md`). Don't merge to `main` unless the owner says so.

## What a blind box game is (the owner is new to this; keep this distinction)

A cosmetic shop sells you an item you can see. In a blind box game the contents are unknown, and the game *is*:

1. **The series checklist.** Each series is a fixed set (about 12) with one rare **secret** hidden in it. An unfinished
   shelf is what keeps people opening (Labubu / Pop Mart work this way).
2. **The opening ritual.** Shake, listen, tear, reveal. Good games hint at the rarity before you see it (Secret Shelf:
   the box sounds light, jingly or heavy, and the light from the box takes the rarity's colour).
3. **Showing off and duplicates.** A shelf or cabinet to display the collection; duplicates are sold or traded.
4. **Fairness systems.** Odds shown up front, and a **pity** counter that guarantees a rare or the secret eventually.

The "shop" is only where boxes come from. Comparable games: Blind Box Shop Simulator (Steam, May 2026, $9.99:
stock and sell boxes, open your own, display cabinet; players liked the cute pieces and rarity systems, disliked bugs
and no guidance), Gacha Shop Simulator (Steam: ~25 blind box + ~25 gachapon series, common / rare / secret, pity),
Secret Shelf (coming to Steam, co-op, the shake-and-listen reveal), Blind Box Empire: Idle Tycoon (mobile), the Roblox
experience "UnBox BlindBoxes!", and "Mystery Box Simulator" on itch.io (mieczyslaw-rakowski), which already ranks on
Google page 1 for the game searches below.

## What v1 does (December 20, 2026): a walk-around island on the owner's Grug Game Template

The owner sent his **Grug Game Template** (a block world: WebGL 2, one file, no libraries; KimiLAND's engine) and asked
for the game to be built on it, with a tycoon side so it isn't shallow, each part in its own zone, minimal UI, satisfying
animations and sounds, and the brand kit for every bit of interface. So v1 is not on the Arcade Starter (three.js): the
template is kept as he sent it in `src/blind-box/template.html`, and `build.py` puts the game into it.

- **The island** (`map.js`, layout in `data.js` `BB.L`): spawn on a plaza facing north. Zone names float over each
  building from afar (white pills), and a prompt card shows over whatever you stand next to (E, a click or a tap).
  - **Box Bar** (north): a lime-roofed pavilion, a poster and a tower of 6 boxes per series, a counter. **Open** (100
    coins): the camera comes in close, the box drops on the counter, **tap** to shake (it rattles, and light leaking out
    of it takes the rarity's colour: white, purple, gold; the secret rattles heavy), tap again, tap to tear: the lid
    flies, confetti, the piece rises and turns, a card with a rarity sticker, the name, New or Duplicate +30, n / 12,
    **Open another** / Done. Odds on every box's prompt (Common 80 · Rare 17 · Secret 3%); pity as before (a rare or
    better by the 10th box of a series, the secret by the 40th).
  - **Collection Hall** (west): a shelf unit of 12 cubbies per series; owned pieces stand in them as real 3D models,
    turning; missing ones are dark silhouettes of their real shape; a star over a finished series turns gold. Finishing
    a series pays 500 once.
  - **My Shop** (east): four tables, one per series (the first open; 300 / 700 / 1500 to unlock). **Stock up**: 6 boxes
    for 120. Customers (the template's NPCs, `PLAY.npc`) walk in, take a box from a stocked table, pay 40 at the till;
    coins pile up there and fly to you when you **Collect**. The board on the north wall: **Bigger sign** (250 / 700 /
    1800) brings customers sooner (`BB.CUSTOMER_GAP`).
  - **Charm Rain** (south-west, hedged lawn): step on the lime pad, **Play**: 30 seconds of charms falling (their shadows
    show where), +1 each, orange spikes -3; 5 coins a charm; best score kept.
  - **Free box** on the plaza's east plinth: one a day (`S.daily`), a random series, in a lime gift box.
- **Prizes**: 4 series of 12 (Deep Sea, Sweet Shop, Night Owl, Snow Day; teal, pink, purple, blue), 9 common, 2 rare,
  1 golden secret. Picked from pools rolled with the Accessory Generator (glasses, goggles, over-ear headphones, bags,
  swords: the thin earrings and chains read badly as collectibles), renamed to suit each series, baked as simplified
  meshes + 256 px pictures (`src/blind-box/pieces/`, about 790 KB in the page). The game no longer loads `gen.js`.
- **Interface**: brand kit v3, dark theme (links `/static/grug/grug.css` and `grug.js`), kit icons only, Fredoka for
  numbers, names and stickers. The template's loading screen and touch buttons wear the kit too (Jump and the menu only).
  **Menu** (cog, or Esc): Back to game, Sound, two **placeholder CTAs** (Make your own character, Get these as 3D packs:
  no link yet, see below), the odds, "Coins come from playing. No real money.", Discord and itch.io follow buttons.
- **Sounds**: soft synth sounds on the engine's AudioContext (`SFX` in `play.js`): tap, thump, rattle by rarity, rip,
  reveal chimes, coin, charm pitches rising with a streak, spike thud.
- **Save**: `localStorage 'grug.blindbox.v2'` (coins, own, done, pity, since, opened, best, daily, shop {open, stock,
  till, sign, sold}); a v1 save's coins carry over. Start: 300 coins.
- **Test handle**: `GrugBlindBox` (`state()`, `give(n)`, `open(series, piece)`, `tap()`, `rain()`, `go(x, z, yaw)`,
  `reset()`). Tested headless (Playwright, Chrome with swiftshader, the repo served on localhost): walking after about
  1.2 s, every zone played through, phone layout at 412 px, no page errors; `PERF.check()` ok (0.2 ms of JavaScript a frame).

### Open items from v1
- **The two CTAs in the menu are placeholders** (`#bbCtaChar`, `#bbCtaPacks`, `data-todo` says which itch.io page
  each needs). The owner asked to leave them without a function until he is back on his own PC: then look up the
  right itch.io pages (a character generator and the accessory packs the pieces come from) and link them.
- **No itch.io work until the owner says he's back on his own PC** (his message, December 20).
- Not done yet: the Arcade's player voices (`static/voice.js`), the world bake for phones (`LOBBY.BAKE.make()`: redo it
  after every change to the code in "bloom", "sea" or "lobby"), a cat series, trading duplicates.

## Rules that matter here (from CLAUDE.md and the owner)

- **No real money for boxes, ever.** Coins come only from play. Don't sell coins or boxes, and don't use Pearls (they
  come only with the Grug Gold membership). This also keeps it clear of loot box rules for a kids' audience.
- **No accounts, no server that stores anything about a player.** Browser storage only.
- **itch.io pages are always saved as Draft**; the owner publishes. Screenshots go in the sidebar (Edit theme).
- Brand kit look, **no coloured accent lines** (stripes, underline bars, offset shadows), no emoji icons.
- Keep it simple enough for a five-year-old: big cards, few words, no explainer paragraphs or pop-ups.
- If it becomes a walk-around 3D game with the owner's environments, it is then an Arcade game: start from the Grug
  Starter and follow `arcade/claude.md` (no title screen, Game Menu, voices, soft sounds, outfits).
- Don't put brand names (Labubu, Pop Mart, Aldi, Sanrio, Pokémon, Miniso) in the game, its title or its tags.

## Search research (Google Trends, US, last 12 months unless noted, checked Dec 20, 2026)

All numbers are **relative Trends values inside one comparison** (0-100), not search counts. Compare them only within
the same row's comparison.

- **"blind box" is growing:** 5-year line from about 3 to 60; peak 100 the week of Jun 21, 2026; 52-60 now, its
  highest apart from that spike. "mystery box" stayed flat at about 13-37.
- What drives it is brands: top related queries aldi blind box (100), miniso (92), mystery box (74), cat blind box (66),
  disney (62), pop mart (61), hello kitty (50), squishy (43), labubu (40), blind box figures (38), pokemon (36).
  Breakouts: hyojo, nook nooks, aldi, daise, hydrojug, emi jay, crazy kitten, weepy, niffler, sassy woof, behold my cat.

| Comparison | Averages |
| --- | --- |
| Box words | blind box 35 · mystery box 24 · blind bag 8 · surprise box 5 · loot box 1 |
| Game words | gacha game 64 · blind box game 7 · unboxing game 6 · case opening simulator 1 · blind box simulator 0 |
| Game words, narrower | blind box game 44 · blind box online 21 · mystery box simulator 0 · loot box simulator 0 · virtual blind box 0 |
| Roblox angle | roblox ugc 45 · roblox accessories 39 · roblox gacha 8 · free roblox accessories 1 · roblox blind box 0 |
| Prize kinds | plush blind box 43 · keychain 23 · charm 6 · jewelry 1 · sticker 0 |
| Prize kinds 2 | figure blind box 35 · keychain 32 · squishy 17 · bag charm 2 · accessories blind box 1 |
| One shared scale | blind box 35 · gacha game 3 · roblox ugc 3 · plush blind box 2 · blind box game under 1 |

- **Rising prize kinds:** squishy blind box (0-6 a year ago, 23 now), charm blind box (6 to 13), bag charm blind box
  (0 to 9), keychain blind box (44 to 59). Earlier research also found "blind box game" at about 1/8 of "paper
  squishy" and the kids' squishy / fidget trading trend (fidget trading boards, paper squishies) still strong.
- **"blind box game" is mostly franchise toys** (pokemon blind box, game stop, game of thrones, one piece, squid game),
  not games.
- **Google page 1** for "blind box game", "blind box opening simulator online", "virtual blind box opening free":
  mobile apps (Blind Bag Game, Blind Box Empire: Idle Tycoon, Blind Box Shop Simulator), Steam, the itch.io Mystery Box
  Simulator, thin web games (everytoys.com, blindboxgame.app, sekai.ai, meshy.ai, wordwall, yiv), blindboxdle.com (a
  daily guessing game), the Roblox "UnBox BlindBoxes!", and a Reddit r/CozyGamers post **looking for a blind box
  simulator**. People also search: blind box game online / free / download, blind box opening simulator online free /
  multiplayer / unboxing, mystery box opening game.
- **"avatar accessories blind box" returns the Avatar film's toys.** Keep "avatar" out of the title.
- **The gap:** no free browser blind box opener with collectible 3D pieces you keep, and an itch.io page already ranks
  for these searches, so a better one can.

What the searches suggest players want: cute themed series with named characters (**cats** especially, and
squishy-style cute pieces), rarity tiers with a **secret** chase piece, a **shelf** to show off, a shop / tycoon loop,
a **daily** free box or daily guess, maybe multiplayer later, and a "free and safe" framing.

## The itch.io page (to make as a Draft when the owner asks)

- **Title:** `Blind Box Simulator: Open Mystery Boxes Online Free` (lead with "Blind Box Simulator"; it can carry a
  short brand line such as "Grug Blind Box" in the description). Avoid "loot box", "case opening" and "avatar".
- **Short description:** `Shake, open and collect cute 3D charms. Find the secret, fill your shelf. Free, no sign-up.`
- **Classification:** Games. **Kind:** HTML (zip with `index.html` at the root), played in the browser; mobile
  friendly, fullscreen button, autostart.
- **Tags (10 max):** blind-box, gacha, collecting, cute, casual, simulation, 3d, kids, free, roblox (itch may swap some
  for its own: check the field after typing).
- **AI disclosure:** Yes, Code and Text (only what is true at the time).
- **Description outline:**
  1. One line: a free blind box simulator you play in your browser: shake the box, open it, collect every piece.
  2. What's inside: series of 12 with a secret, rarity hints when you shake, a shelf checklist, coin mini games, odds
     shown on every box, no real money and no sign-up.
  3. The series list (names, what kinds of pieces).
  4. A line linking the 3D accessory packs on https://polysw.itch.io/ (the pieces come from the same generator).
  5. Keywords worked in naturally, once each: blind box game online, mystery box opening, gacha, unboxing, collect.
- **Theme:** its own colours and fonts like the Katy calendar page had (Fredoka headings, Schibsted Grotesk text),
  screenshots in the sidebar.
- **The itch.io build** (v1 note): the pieces are baked into the page now, so `gen.js` and `/character/acc/` are no
  longer needed. Only `/static/grug/grug.css` and `grug.js` are linked: inline them (or the kit's blocks) for the zip.
  `src/katy/itch.py` is an example of a small build script that writes an itch zip.

## Backlog, roughly in order

1. Link the two menu CTAs (see Open items) once the owner is back.
2. A **cat** series (and a squishy-cute one), each with a named character on the box and its poster.
3. Show off: a "Try it on" mirror in the Collection Hall (the template has bare bodies to dress, `man()`), a photo spot.
4. Duplicates: a trade table (swap 3 duplicates for a box of your choice) instead of only +30.
5. More shop: customers who ask for a series, a display window, a helper who restocks.
6. Bake the world for phones; voices; the owner's own 3D assets and environments when he sends them.
7. The itch.io build (one file: inline grug.css and grug.js, everything else is in the page already) and its Draft page.
8. Ask the owner before listing it in the Arcade (`arcade/arcade.js` `GAMES`): the storefront has no Games section
   for now.

## Sources

- Blind Box Shop Simulator: https://store.steampowered.com/app/4284570 and its review summary
  https://vaporlens.app/app/4284570/blind_box_shop_simulator
- Gacha Shop Simulator: https://store.steampowered.com/app/4417480/
- Secret Shelf: https://www.moddb.com/games/secret-shelf
- Why blind boxes hook people (series of 12+ with a secret, the unfinished-set pull):
  https://uxdesign.cc/why-are-we-obsessed-with-labubu-and-blind-boxes-66003032b207
- Google Trends and Google results as above, checked Dec 20, 2026.
