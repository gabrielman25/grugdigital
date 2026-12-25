# The Roblox effects maker

Effects for Roblox games made of nothing but plain parts: 55 kinds (15 of them slashes), 22 elements, any color, and a seed
that makes each one different. A page to scroll through them without end, make one yours and take it home as a model file.
Its place in the repo is `src/roblox/effects-maker/`, and the page is served from `/roblox-effects/`.

**Nobody has opened one of the files in Roblox Studio yet, or tried the page on a real phone.** What was checked, and how, is at the end.

```
node tools/build-page.js                 # writes ../../../roblox-effects/ and page/effects-maker.html (one file for trying it, not kept in the repo)
node tools/build-page.js <repo> [out]    # from anywhere else
```

The build uses Node alone, nothing to install. It takes the font, colors, icons and logo from `static/grug/grug.css` and `grug.js`.

## The page

| File in `/roblox-effects/` | What it is | Size (zipped) |
|---|---|---|
| `index.html` | head, the site's bar, an empty place for the page, the site's footer (`page/foot.html`) | 5 KB (2) |
| `style.css` | its own look on top of the brand kit | 14 KB (4) |
| `app.js` | generator, graphics and page in one script | 190 KB (60) |
| `data.js` | icons, the Luau player, and the generator again as text for background workers | 155 KB (47) |
| `share.jpg` | 1200 x 630, for links to the page | 66 KB |

`pictures/` holds `share.jpg`, `menu.webp` 1120 x 620, `square.webp` 256 x 256, and `wide.webp` 1840 x 552 with `wide-phone.webp` 1050 x 315 for the home page's big card. The line
under the name there: **Make an effect** for your Roblox game and take it into Studio

- **From the site it loads** `/static/grug/grug.css`, `menu.css`, `site.css`, `grug.js`, `menu.js` and `/favicon.png`, and, when a code is typed or kept, `/static/pack-shack/codes.js` and `license-table.js`. Nothing from other addresses.
- **The bar and the footer** are the storefront's. The catalog has no end, so the footer stays out of reach: the Roblox line and "results may vary" also stand under the title.
  On a very low screen the bar goes away in the maker, and Catalog leads back to it.
- **`page/effects-maker.html`** is the same page as one file with the font and colors inside and a plain logo bar, for looking at it
  before it is live. `FX_SITE` in the first script tells the page which of the two it is.
- **Links:** `/roblox-effects/#slash-frost-1042` opens that very effect. Whatever was changed by hand follows after `~`, as in
  `#slash-frost-1042~reach5.2~tempo1.2`. A damaged link opens the catalog. The browser's Back button leads from the maker to the catalog.
- **Kept and sent:** the last effect, the picked ones, locks and two switches stay in the visitor's own browser
  (`localStorage`, `grug.effects.v1`). Nothing is sent anywhere, and the page has no code that could send something.
- **Embedding it elsewhere:** it needs a page of its own, since the maker fills the whole screen.
- **License:** `page/license.js` is the one place that says which ten designs are free. The rest asks for the $15 license of Pack Shack and the asset studio, with the same codes and the same saved box.
  Playing, changing and picking stay open. `codes.js` and `license-table.js` are shared with other pages: never change them for this one.

### What needs 3D, and what is slow
- The previews use WebGL 1 with instancing, which nearly every browser has. Without it the page draws flat still pictures, slower and
  without glow, and everything else works.
- Building an effect takes about 20 ms, up to 0.3 s for a few, mostly for the flicker guard. It runs in up to three background
  workers, or in the page itself where workers aren't allowed.
- The catalog moves only cards in view: 3 to begin with on a phone, 6 elsewhere, then more or fewer (1 to 12) by how smoothly the device
  keeps up. The rest show the effect at its fullest moment. Far cards give their memory back.
- One graphics context draws everything, at most twice the screen's plain resolution.

### Flashing
Every effect goes through `src/calm.js` whenever it is built, so also for every position of every slider and every color. It estimates how much of the picture would flicker, in brightness and
in strong red, over the whole picture and in its busiest spot, and slows, softens or thins the effect until that is low. So an effect can play slower than asked. For three kinds the estimate is too kind,
so their speed has a ceiling (`TOP`). `checks/check-flash.mjs` measures the drawn picture against WCAG 2.3.1: run it after any change to a kind. For visitors whose device asks for less motion nothing moves until they press Play.

## What a visitor downloads

`Frost slash.rbxmx`, or `My effects.rbxmx` with a folder of up to 24. (Inside Claude it comes in a zip with a short how-to, because
that place refuses the file type.) Each model holds:

- `Origin`, a flat part. The effect plays where it is and follows it.
- `EffectPlayer`, a ModuleScript of about 390 commented lines: `EffectPlayer.play(recipe, part)`, then `:Stop()`.
- `Recipe`, a ModuleScript with the numbers of this effect.
- `Play`, a Script with RunContext Client that plays it over and over as a demonstration.

**The scripts make no web requests, and `require()` only the two modules beside them.** No asset ids, no other services than RunService,
no RemoteEvents, no loadstring. `safe()` in `src/file.js` looks for all of that, and the checks run it on real files.
The gray figure is only for previews and is never in a file.

## Using the generator

```js
const { make, entry } = require('./src/catalog.js'), { decode } = require('./src/code.js');
make(entry(7));                                    // the 7th effect of the catalog. entry(7, 'slash', 'ice') filters
make({ family: 'portal', theme: 'Hex', seed: 5 }); // or anything: colors, settings, tempo, scale, amount too
make(decode('slash-frost-1042~reach5.2'));         // from a code
```

A recipe is plain data. `sample(recipe, seconds)` in `src/core.js` gives every part's place, turn, size and color. Nothing is simulated, so
the same code always gives the same effect, and loops join because everything in them runs a whole number of times.

| File | What it is |
|---|---|
| `src/core.js` | recipe + time -> parts |
| `src/elements.js` | 22 themes over 12 kinds of matter, each with its own burst, flow, tail and blade |
| `src/families.js`, `pieces.js` | the 55 kinds with their settings, and the layers they share |
| `src/figure.js` | the plain gray figure that acts out each effect |
| `src/calm.js` | the flicker guard |
| `src/catalog.js`, `code.js` | `make`, the endless catalog, `clean` for anything from outside, and the codes |
| `src/show.js` | an effect's fullest moment, and where a one-shot starts and ends so it isn't empty for more than about 0.6 s |
| `src/file.js` | the .rbxmx, the check of its scripts, a small zip writer |
| `roblox/EffectPlayer.lua` | the same math in Luau, plus `play()` |
| `page/app.js`, `view.js`, `work.js`, `style.css`, `page.html` | the page, its graphics, its workers |
| `page/license.js`, `page/foot.html` | the license, the site's footer |
| `tools/` | the build, the pictures, `export.js` for .rbxmx files from Node, `compare.py` (used by a check) |

A new layer setting has to go into both `core.js` and `EffectPlayer.lua`; `check-lua.js` shows whether they agree. A new kind in
`families.js` shows up everywhere by itself, picture included.

## Roblox facts, looked up December 24 and 25, 2026
From Roblox's own documentation unless marked.

- Shapes: Ball 0, Block 1, Cylinder 2 (lies along X), Wedge 3, CornerWedge 4. Materials: Neon 288, SmoothPlastic 272. RunContext: Client 2.
- Client scripts: the docs name ReplicatedStorage as a place where they run and don't mention Workspace. **So the first thing to try in Studio
  is whether the demo script runs from Workspace.**
- `WorldRoot:BulkMoveTo` is documented as a very fast way to move many parts. Size changes rebuild clusters, so the player skips
  those nobody would see. No official number for a sensible part count was found.
- Neon glows less or not at all on low graphics settings (a staff post from 2017, may have changed).
- .rbxmx layout: from the rbx-dom project's description (unofficial). **Insert from File**, on the Model tab, partly under Advanced: from a forum
  thread. No official page was found for either.

## Checks

```
node checks/check-gen.js 6                                     # every kind, sliders at both ends and in between. PART=1/3 runs a third
npm install                                                    # for the next ones: a headless Chromium and playwright-core
node checks/check-browser.mjs ../../.. /tmp/shots laptop       # uses the page like a person, with 3D. Also phone, small, browser, low, sideways
node checks/check-flash.mjs ../../.. 0 6                       # draws effects and measures flashes. 0 to 5 are the six parts
node checks/check-lua.js 60                                    # Luau against JavaScript. Needs Python with lupa
```

Last run, December 25, 2026:

- **Generator:** 990 effects, a third of them with every slider at an end. No broken numbers, only standard parts, loops join, codes give the same effect again, scripts clean.
- **Page, in Chromium with software 3D:** 1366 x 768, 390 x 844, 360 x 640, 390 x 664, 360 x 560 and 760 x 360. Catalog without an end, filters, all four tabs and every leaf of them, sliders, Undo, Random with a
  kept color, links, the license card with a wrong code, the file, Back to the same place, less motion, nothing asked from other addresses, nothing cut off, no scrolling in the maker. Once without 3D.
- **Flashes, drawn:** 220 effects, four of every kind, half of them at the wildest settings and a quarter in strong red. More than three flashes a second cover at most 21 percent of the busiest spot (about 340 x 256
  pixels). The limit of WCAG 2.3.1 is 25.
- **Luau against JavaScript:** 90 effects from real .rbxmx files, the same to nine decimals (before the last change to `calm.js`, which neither of the two contains).

## Nobody has seen or tried yet
- **Roblox Studio and Roblox itself:** the import, the demo script, the look of the glow, the frame rate, phones. Try a one-shot, a loop and a
  big one first (`slash-frost-1042`, `portal-hex-5`, `meteor-magma-3`).
- **A real phone, Safari, Firefox,** and how many previews a real graphics card moves with ease.
- **A real license code on this page.** The way after it was tried with a stand-in.
