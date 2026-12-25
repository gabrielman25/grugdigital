# Roblox skybox maker

Visitors pick a finished sky from a catalog, change or shuffle it on one still screen, look around in it, and save the six pictures a Roblox `Sky` needs. Everything runs in the visitor's browser. No server, no accounts, no outside scripts. All models, pictures and shapes are our own; no Roblox asset or logo is used.

## Where things are

| Folder | What it is |
| --- | --- |
| `/roblox-skyboxes/` | The finished page. It loads the site's own `/static/grug/` files `grug.css`, `menu.css`, `site.css`, `grug.js` and `menu.js`. |
| here | The maker's source: the page, the landscape and sky code, and the terrain and tree code its tools use. |
| `pictures/` | `share.jpg` 1200 x 630 (also in the page's folder), `menu.webp` 1120 x 620 for the menu and home page, `square.webp` 256 x 256. |

The catalog pictures live in `roblox-skyboxes/pics` and aren't repeated here.

## Build and test

```
cd src/roblox/skybox-maker && npm install
node tools/skybox/build.mjs <out> --sets=packs --pics=../../../roblox-skyboxes/pics --site=/roblox-skyboxes/        # the site's page
node tools/skybox/build.mjs <out> --sets=packs --pics=../../../roblox-skyboxes/pics --kit=<brand kit folder>        # on its own in any folder, font and logo inside
node tools/skybox/ui-test.mjs <out> --part=1    # catalog and maker, about 30 seconds
node tools/skybox/ui-test.mjs <out> --part=2    # the six files, 1 to 3 minutes. --phone tests the phone's way
node tools/skybox/shot.mjs 9 --seed=b --out=out/lagoon      # one theme's six faces, and the edge test
node tools/skybox/thumbs.mjs --part=0/4 --out=../../../roblox-skyboxes/pics          # draws the catalog pictures again (parts 0 to 3 side by side)
node tools/skybox/promo.mjs pictures                        # share, menu and square pictures
```

The tests need Python 3 with Pillow and a machine that runs the `gl` package. The page itself needs neither.

## How it works

- `src/skybox/worlds.js`: 15 skies, 14 lands, 20 named themes, `roll(seed)` for endless random ones, `recipe()` that turns settings and a seed into numbers. The same seed and settings always give the same sky.
- `src/skybox/land.js`: the land round the visitor, and what stands on it (our own terrain pieces and trees). `src/skybox/sky.js`: air, clouds, stars, northern lights, planets. `src/skybox/scene.js`: draws them, face by face. `src/skybox/faces.js`: the six directions and the edge test.
- `src/skybox/app/`: the page. `site-head.html`, `site-nav.html`, `site-foot.html` are what the site's version adds.
- The first 72 cards are ready pictures. **After a change to `worlds.js`, `land.js`, `sky.js` or `scene.js`, draw the catalog pictures again**, or the cards no longer show what opens. "More skies" draws new cards on the visitor's device, one at a time, only while they are in sight.
- Drawing is cut into strips that grow or shrink with the speed of the graphics card, so a slow one is never held for long. Phones draw the land once per pixel instead of four times.
- `?in=store` takes the bar and the footer away inside the site's store (`/static/grug/in-store.js`). The store's list of the finished skies, by their names, is `../store.mjs`: run it after new catalog pictures.
- `#sky-12` opens the 13th sky. The last sky is kept in `localStorage` (`grug.skybox.v1`), the turn of top and bottom in `grug.skybox.turn.v1`.

## The six files

`SkyboxBk`, `SkyboxDn`, `SkyboxFt`, `SkyboxLf`, `SkyboxRt`, `SkyboxUp`, PNG, 1024 x 1024, in one ZIP with `how-to.txt`, or one by one.

- **Directions:** Ft looks to -Z, Lf to +X, Bk to +Z, Rt to -X. The top edge of Up points to +X, the top edge of Dn to -X. Taken from the Roblox staff guide "Custom Skyboxes 101", a camera script made for Studio and an open Roblox renderer, which agree.
- **Size:** Roblox's docs allow larger textures, but creators report that decal uploads and skies stop at 1024.
- **Upload:** the page opens Roblox's own decal upload page. Importing all six in Studio's Asset Manager is faster and gives the image ids a `Sky` needs. For ids from the web upload, the line for the Command Bar looks up each decal's image.

## Tested

- 38 checks on the built page with a simulated browser and real WebGL: catalog, filters, maker, sliders, Undo, Random, downloads, ZIP, the turn of Up and Dn.
- The six finished 1024 pictures share the very same pixels on all 12 edges.
- Time without any graphics card, on 4 processor cores: about 44 seconds for the six files. After a download, `SKYBOX.times` in the browser's console shows the times on that device, in milliseconds.

## Not tested

- **Roblox Studio.** Nobody has opened one of these skies there, or run the Command Bar line. The page says so, and lets the visitor turn the top or bottom picture.
- **A real browser, a real phone, a real graphics card.** The layout is made for 1366x768, 390x844 and 360x640 without a scroll bar, but it was worked out, not seen. Look at it on a phone first, and at the memory: a phone needs roughly 150 MB on the graphics card while it makes the files, a computer roughly 300 MB (worked out, not measured).
- The Roblox upload page itself: it needs a sign-in, so only its address was checked.

## Known weak spots

- Rock looks soft close up, and some rock steps end abruptly. The near ground is plain on purpose, since a game's own map covers it.
