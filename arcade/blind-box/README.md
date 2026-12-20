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

## What v3 does (December 20, 2026): an RNG game in ten towns

The owner's notes on v2 (playing it): make it an RNG game, no shift lock, bigger and more obvious buttons (like a Roblox
game, good in portrait and on desktop), a high-fantasy town with dense detail and dramatic light instead of a sparse
modern garden, players and townsfolk wearing their pieces with their rolls over their heads, an explosion for anything
rare or a new rarity, a clear difference between open and locked shelves, no gallery, and later: **the shop moves to new
towns as you grow** (ten of them, the first being the market town).

- **ROLL** (the giant button, E or Enter): free. A box drops in front of you; its tier is rolled too (Wooden 60%, Silver
  25%, Golden 10%, Royal 4%, Dragon 1%; Box Luck moves these) and its card shows the odds of each rarity inside.
  **OPEN** (same button, a click on the box, E): it shakes, bursts, the piece rises. Rare or better, or a rarity you have
  never had: a flash of its colour, rings of sparks, the camera shakes, a banner ("New rarity!" / "Legendary!").
- **KEEP** (E) puts it in your items and you wear it if it beats what you wear in that slot. **SELL** (X) puts it on the
  next free shelf of your shop; with every open shelf full it waits in the **queue** (the pill under the coins) and fills
  the next shelf that empties. Customers walk up, buy (the price floats up, a burst of gold, coins fly into the counter),
  and walk off wearing it. Coins only come from selling.
- **Shelves**: 12 pedestals along the shop wall; 3 open at the start (lit lime pads, the tier's colour with a piece on
  it). Locked ones are bare stone with a dark lock card; the next one shows its price and has an Unlock prompt when you
  stand in front of it (or buy More Shelves in Upgrades).
- **Upgrades** (9, ten levels each, `UPGRADES` in `data.js`): Box Luck, Lucky Rolls, Shiny Finishes, Rare Colours, Fancy
  Patterns, Odd Shapes, Giants & Minis, More Shelves, More Customers. The sheet shows your next box's tier odds.
- **Towns** (`TOWNS` in `data.js`, one file each in `src/blind-box/zones/`): Market Town (start), Roman Forum (1,500),
  Mushroom Grove (5,000), Desert Bazaar (12,000), Frost Harbor (25,000), Wizard's Spire (50,000), Pirate Cove (90,000),
  Blossom Shrine (150,000), Crystal Caverns (250,000), Cloud Kingdom (400,000). Opened in order; **Move here** takes
  your shop (shelves and queue come along) to any you've opened, by reloading the page in that town. Each later town
  pays ×0.5 more per step and brings customers sooner. The Towns sheet shows every town's picture
  (`arcade/blind-box/towns/<id>.webp`, shot by `python3 src/blind-box/postcards.py`: retake a town's when it changes), locked ones greyed with their price, so players always see the next one coming.
- **People**: the townsfolk (12, `TOWNSFOLK`) roll their own boxes every 10 to 30 seconds and wear their best; their
  last roll shows over their heads for a few seconds (a big one near you goes off too). Click anyone, or yourself (or
  **Me**), to see what they wear, each piece's tier and its rarest trait.
- **Items** (the old Collection): newest or rarest, counts by tier, a detail page (every trait's "1 in N", Wear / Take
  off, Sell to a shelf).
- **Camera**: from above, following you; it moves in on your box while you open it and shakes for the big ones.
  **Shift lock is off** (Shift does nothing). Jump is hidden on phones.
- **Save**: `localStorage 'grug.blindbox.v4'` (a fresh start: v3 saves aren't read). `?town=<id>` in the address shows a
  town without opening it (for testing).
- **Test handle**: `GrugBlindBox` (`state()`, `give(n)`, `roll(force)`, `open()`, `keep()`, `sell()`, `inv()`, `up()`,
  `who(npc|null)`, `towns()`, `travel(id)`, `grant(n, boost)`, `shelve(n, boost)`, `buyUp(id)`, `at(x, z)`, `reset()`).

### Open items
- **The two CTAs in the menu are placeholders** (`#bbCtaChar`, `#bbCtaPacks`, `data-todo` says which itch.io page
  each needs). The owner asked to leave them without a function until he is back on his own PC: then look up the
  right itch.io pages (a character generator and the accessory packs the pieces come from) and link them.
- **No itch.io work until the owner says he's back on his own PC** (his message, December 20).
- For an itch.io build, `gen.js` and `/character/acc/` (engines, `swords.bin`) have to be bundled or served with CORS.
- Not done yet: voices, the world bake for phones (`LOBBY.BAKE.make()`), trading, hats.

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
