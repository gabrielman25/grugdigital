# Handoff: the Roblox to Minecraft Skin Converter (December 13, 2026)

Everything another agent needs to pick up work on the converter: where it lives, how it's built and deployed, how
to test it, what's waiting, and the owner's rules. Read this first, then the repo's `CLAUDE.md` (the owner's rules for
the whole site) and `src/minecraft/README.md` (a dated log of every change, newest at the bottom).

## Where it is

| What | Where |
| --- | --- |
| The converter, live | https://grugdigital.com/roblox-to-minecraft/convert/ |
| Its search landing page | https://grugdigital.com/roblox-to-minecraft/ |
| The branch preview (same code as live) | https://experimental-rtm-lobby.grugdigital.pages.dev/roblox-to-minecraft/convert/ |
| The itch.io page (Public) | https://polysw.itch.io/roblox-to-minecraft (edit it from the owner's itch.io dashboard, signed in as the owner) |
| The repo | https://github.com/gabrielman25/grugdigital (static site on Cloudflare Pages + Pages Functions) |
| The working branch | `experimental-rtm-lobby` (main is fast-forwarded to it) |
| The Discord | https://discord.gg/3ENePvNGJy (server id 1243977533133820045) |
| The Roblox group | https://www.roblox.com/communities/1037127693/Grug-Digital#!/about |
| YouTube | https://www.youtube.com/@PolySwitchOfficial |

## Deploying (the owner's standing instruction for this converter: push to main)

1. Commit on `experimental-rtm-lobby`, push it.
2. Wait for the commit's **Cloudflare Pages** check:
   `gh api repos/gabrielman25/grugdigital/commits/$(git rev-parse HEAD)/check-runs --jq '.check_runs[] | select(.name=="Cloudflare Pages") | {status, conclusion}'`
3. `git fetch origin main && git merge-base --is-ancestor origin/main HEAD && git push origin experimental-rtm-lobby:main`
   (a fast-forward; if main has moved, merge it into the branch first). Main deploys to grugdigital.com in a minute or two.
4. Check the live file with a cache-buster: `curl -s "https://grugdigital.com/roblox-to-minecraft/convert/play/lobby.js?v=$(date +%s)" | grep -c <something new>`.

The site's general rule is "work on a branch, don't push to main unless the owner says so"; for this converter he has
said so, every time. Never push to, rebase or delete a `history-*` branch.

## The files

| File | What it is |
| --- | --- |
| `roblox-to-minecraft/convert/index.html` | The converter page: top bar, editor panel (tabs, tiles), bottom bar (username box, Back to game, x8 / x16, Download), pop-ups (skin, pets shop, invites), chat log, all its CSS and script. The main script is one IIFE; blocks added later sit after it with their own `$` / `stageWin` helpers. |
| `roblox-to-minecraft/convert/play/index.html` | The voxel engine (raw WebGL2, Blockbase), run in the page's `#scenery` iframe as `play/index.html?backdrop` (`&sky=day` holds the sky). |
| `roblox-to-minecraft/convert/play/lobby.js` | The lobby game on that engine: world, minigames, the other players (NPCs), characters and their drawing (`box`, `rimQuad`, `emitChar`, `drawPieces`), pets, camera (`CAM_FAR`), automatic quality (`QA`), portraits (`portraitPass`). `window.LOBBY`. |
| `roblox-to-minecraft/convert/play/gear.js` | Pets, banners, odds, finishes (`VARIANTS`), Coins (`localStorage 'grug.lobby.v1'`), `pull` / `roll`. `window.GrugGear`. `PEARL_PULLS` switches paid pulls. |
| `roblox-to-minecraft/convert/headmaker.js` | Runs the real Character Studio (`/character/?embed`) in a hidden frame to make heads, faces and hair: `GrugHeadMaker.make` (yours) and `makeFor` (the other players', a lower-priority queue). |
| `roblox-to-minecraft/convert/vcursor.js` | The virtual cursor (pointer lock with a drawn cursor, contextual Kenney cursors in `cursors/`). |
| `roblox-to-minecraft/convert/studio.js` | The Minecraft skin engine copy (`window.GrugMinecraft`: `set`, `download`, `skinDataURL`, `importRoblox`…). |
| `roblox-to-minecraft/convert/play/{pets,hats,acc,studio}/` | Kenney Cube Pets (CC0), Blockwear hats, Clothing-tab accessories, Head/Hair/Face thumbnails (384 px). |
| `functions/api/discord.js` | Discord online count (Discord often refuses Cloudflare; the page then asks Discord from the browser). |
| `functions/api/hello.js` | Forwards the itch.io page's "What do you play?" answer to staff Discord via the secret `DISCORD_WEBHOOK`. |
| `functions/api/roblox.js` | Roblox lookups the converter uses (examples, avatars, thumbnails). |
| `src/minecraft/lobby/*.py` | Bakers: `kenney_pets.py`, `blockwear_hats.py`, `bake_acc.py`, `studio_tiles.py` (re-run when the studio's look changes). |
| `src/minecraft/itch/` | The itch.io page's own HTML (a forwarder that asks "What do you play?" and opens the converter), zipped by `pack.py`. `itch/page/description.html` and `theme.txt` are the new page text and theme (not applied yet, see below). |
| `static/itch/roblox-to-minecraft/` | The itch.io media, hosted so the description can show them: `cover.gif`, `banner.png`, `dress/heads/play/pets.gif`, `cta-*.png`, `shot-*.png` (screenshots). |
| `src/minecraft/tools/` | `layout_check.py` (eight screen sizes, overlaps), `film.py` + `scenes.py` (films the itch GIFs from the live site). |

### Messages between the page and the game frame (postMessage)

Page → game: `grug-avatar`, `grug-head` (studio head mesh), `grug-mcface`, `grug-mchead` ({round}), `grug-npchead`,
`grug-portrait-req`, `grug-banner`, `grug-play`, `grug-edit`, `grug-status`, `grug-view`, `grug-orbit-spin`.
Game → page: `grug-hud`, `grug-coins`, `grug-esc`, `grug-key`, `grug-claimed`, `grug-reward`, `grug-feed` (pet pulls),
`grug-npchead-req`, `grug-portrait`.

### Saved in the visitor's browser (no server stores anything about visitors)

`grug.rtm.v1` (the converter: players, worn items, look incl. `mcHead`, `res`), `grug.lobby.v1` (Coins, pets),
`grug.pearls.v1` (Pearls wallet, shared with the site), `grug.invites.v1` (invites accepted), `grug.wide`,
`grug.discord.count` (five-minute cache).

## Testing

- Local: `python3 -m http.server 8765` from the repo root, open `http://localhost:8765/roblox-to-minecraft/convert/`.
  Pages Functions (`/api/*`) don't run locally, so the example avatars and username lookups only work on a deploy.
- Playwright + headless Chromium with `--use-gl=swiftshader --enable-webgl --ignore-gpu-blocklist`. In tests: hide the
  first-visit card (`document.getElementById('start').hidden = true`), reach the game frame by its URL
  (`/convert/play`), call `LOBBY.qualityPin(0)` (the slow test machine otherwise drops quality), and wait about 30 s
  for the other players' heads.
- `python3 src/minecraft/tools/layout_check.py` must print `ok` for every size before pushing a layout change.
- Headless Chromium hides scrollbars, so the tabs' lime scrollbar can't be checked there.
- Check at 390 px wide (phone portrait) and 844 x 390 (phone landscape) as well as desktop.

## Waiting on the owner or on a browser

1. **The itch.io page** isn't updated yet (the owner's computer was offline). To do: in the owner's Chrome (Claude in
   Chrome) or the desktop app's browser, open the page's Edit page, then
   - upload `static/itch/roblox-to-minecraft/cover.gif` as the cover and `shot-editor/play/pets/hats/phone.png` from the same folder as the screenshots (re-take them with `scenes.py` if needed),
   - paste `src/minecraft/itch/page/description.html` into the description's HTML view (it shows images hosted on grugdigital.com: check itch.io actually displays them; if not, upload them in the editor instead),
   - set the theme from `src/minecraft/itch/page/theme.txt` (banner: `banner.png`),
   - **leave Visibility as it is (Public)**, and save. See the owner's itch-io-draft-only skill: never change an existing page's visibility.
   The itch.io description editor is Redactor: after setting its HTML, click into it and type a space and Backspace so it saves.
2. **Discord server widget**: Server Settings → Widget → Enable Server Widget. Until then the chat log shows no
   "is online" lines (the code asks `https://discord.com/api/guilds/1243977533133820045/widget.json` from the browser).
3. **`DISCORD_WEBHOOK`**: a Cloudflare Pages secret for `/api/hello`; check it's set. Never commit it.
4. **Legal switch**: paid random pet pulls with Pearls are loot boxes (banned in Belgium, restricted elsewhere).
   `PEARL_PULLS` in `play/gear.js` turns them off (Coins only).
5. **Cursor licence**: `convert/cursors/` came from Kenney's Cursor Pack with no licence file; assumed CC0 like Kenney's
   other packs, not confirmed.

## What's built (the short version; details in `src/minecraft/README.md`)

- Type a Roblox username → a Minecraft skin (x8 = 64 × 64, x16 = 128 × 128 HD), downloadable; the pop-up compares both.
- Three bodies (Minecraft, Blocky, Kenney) in one editor; Minecraft has a **round head** by default (the studio's,
  80% size) or the **Minecraft head** with Blockwear hats.
- A live lobby around the editor: other players (bots: about three in four with round heads and glasses), minigames
  (Tag, Spleef, Hot Potato and more), pets from banners with listed odds and rare finishes, Coins.
- Social: Discord online count, chat log (online names once the widget is on; pet unboxings), invites from the bots to
  the Discord or Roblox group, **marked BOT**, with a 3D bust of the inviter; YouTube / Roblox / Discord / Grug buttons.
- Installable as an app (Settings → App; `manifest.webmanifest`, `sw.js` scoped to the converter). Phones get 6 bots.
- Polish: soft rounded edges on every cube but plants and pets, a close camera in the editor (`CAM_FAR` 1.9 blocks), far zoom and pinch in play (`PLAY_FAR`, `setupTouch`), automatic quality
  for 60 fps, an Effects setting (off by default on phones), hidden tabs keep the lobby going cheaply, a desktop "wider view".

## The owner's rules that matter most here (from CLAUDE.md and this project)

- No accounts, no sign-ups, no server that stores anything about a visitor; the owner's legal safety comes first.
- Money only through itch.io and Gumroad; Pearls only with Grug Gold (`static/pearls.js` switches), except the 50-Pearl
  visit rewards the owner allowed here. Never write "free Pearls" or "buy Pearls".
- Keep it simple, no tutorial text, no coloured dots next to text, no accent lines. One scene for every maker.
- Brand kit: never hand-edit `static/grug/grug.css` / `grug.js`, never retype the logo.
- The bots are bots: anything they "say" to a visitor must say so.
- Don't commit secrets; never put the webhook on the itch.io page.
