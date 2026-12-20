# Grug Blind Box: handoff for the next Claude session

This file is the starting point for a Claude session that works **only on the blind box game**. Read it all, then read
the repo's `CLAUDE.md` (its rules still apply here). The owner will also hand you 3D assets and environments to use.

## Where things are

| What | Where |
| --- | --- |
| The game (one file) | `arcade/blind-box/index.html` |
| Its branch | `blind-box` in `gabrielman25/grugdigital` (not merged into `main`; nothing is live on grugdigital.com yet) |
| Preview | https://blind-box.grugdigital.pages.dev/arcade/blind-box/ (Cloudflare Pages builds every pushed branch) |
| Prize engine | `agents/accessories/gen.js` → `window.GrugAccessories` (guide: `agents/accessories/claude.md`) |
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

## What the first draft does (December 20, 2026)

- **Three series** of 12, each rolled by the Accessory Generator from a built-in theme: Deep Sea (`ocean`), Sweet Shop
  (`sweet`), Night Owl (`night`). Pieces 0-8 common, 9-10 rare, 11 the **secret**: a gold piece rolled from its own
  gold theme. Seeds are fixed (`grug-blindbox-<id>-s1`, `-secret`), so a series is always the same pieces and the save
  only stores which ones you have.
- **Opening:** a box costs 100 coins; tap 3 times (shake, a rarity hint line, open), a burst in the rarity's colour,
  the piece turning (8 frames), its name, rarity, and "New" or "Duplicate +30".
- **Odds on every box:** Common 80%, Rare 17%, Secret 3%. Pity: a rare or better at least every 10 boxes; the secret
  by box 40 of a series.
- **Shelf:** a 12-slot checklist per series; unfound pieces show as grey silhouettes of their real shape. Finishing a
  series pays 500 coins once.
- **Earn coins:** Charm Catch, 30 seconds, tap the falling charms (+1), avoid the red spikes (-3); 5 coins a charm.
- **Start:** 300 coins (3 boxes). Save: `localStorage 'grug.blindbox.v1'` (`coins, own{sid:{i:count}}, done, pity,
  sinceSecret, best`).
- **Test handle:** `window.GrugBlindBox` (`state()`, `game()`, `series(id)`, `SERIES`).
- **Look:** brand kit (`/static/grug/grug.css`): paper grey, flat colour cards, Fredoka for big words and numbers,
  Schibsted Grotesk for text, pill buttons. Ends with the follow card (Discord, itch.io), as every page must.
- **Generator change:** `GrugAccessories.mannequin(false)` renders a piece without the white mannequin (the game turns
  it off while rolling a series, then back on). The generator page itself is unchanged.

How the game gets prizes (see `series()` in the script):

```js
await GrugAccessories.whenReady; GrugAccessories.mannequin(false);
const set = await GrugAccessories.makeSet({ name, theme: 'ocean', count: 11, seed: 'grug-blindbox-ocean-s1' });
GrugAccessories.shot(i, frame)   // a data: URL of one frame of piece i turning (16 frames, 256 px)
// makeSet clears the previous set, so copy the frames out before rolling the next one.
```

Kinds: `eyewear` (glasses, goggles), `earrings`, `necklaces`, `sound` (headphones), `purses` (bags), `back` (swords).
Themes: valentines, christmas, halloween, sweet, classic, ocean, forest, night, or your own `{ cols, metal, charm }`.

Tested headless (Playwright with `/usr/bin/google-chrome`, flags `--use-angle=swiftshader --enable-unsafe-swiftshader`,
the repo served on `localhost`): boxes, open, reveal, shelf and Charm Catch all ran with no page errors.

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
- **The itch.io build needs work first:** `gen.js` loads its engines from `/character/acc/` (relative) and
  `jewelry.js` fetches `swords.bin` and cloth `.bin` files. On itch.io those must come from
  `https://grugdigital.com/character/acc/` with `Access-Control-Allow-Origin: *` for the fetched files (add an entry
  in `_headers`, as `katy/` and `packs/…/files/` have), or be bundled into the zip. `src/katy/itch.py` is an example
  of a small build script that writes an itch zip.

## Backlog, roughly in order

1. Rename to Blind Box Simulator; present the pieces as **charms** (earrings, necklaces and headphones fit the rising
   charm / bag charm / keychain searches).
2. A **cat** series (and a squishy-cute one), each with a named character on the box.
3. A **daily free box** (date in the save; no server).
4. Use the owner's 3D assets and environments: a real shelf / room to display the collection, nicer box models.
5. "Try it on": show a piece on a character (the generator can render with the mannequin; the Character Studio's
   Clothing tab uses the same engines).
6. More mini games for coins; a shop / tycoon layer if the owner wants it.
7. The itch.io build and its Draft page (above).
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
