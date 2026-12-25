# Roblox face maker

Visitors scroll a wall of faces without an end, open one or make their own on one still screen, see it on a plain head, and save it as a see-through 1024 x 1024 PNG for a Roblox decal. Everything is drawn in the visitor's browser: no server, no WebGL, no accounts, no outside scripts. No Roblox asset or logo is used.

## Where things are

| Folder | What it is |
| --- | --- |
| `/roblox-faces/` | The finished page. `maker.js`, `worker.js`, `maker.css`, `gate.js`, `index.html` and `share.jpg` are written by the build: change them here, not there. It loads the site's own `/static/grug/` files `grug.css`, `menu.css`, `site.css`, `grug.js` and `menu.js`. |
| `roblox-face.mjs` | The generator. `randomFace(seed, options)` gives settings, `facePNG(settings)` the finished decal, `drawFace(settings, { size })` pixels. Same seed, same face. Runs in a browser and in node. |
| `presets.mjs` | The ready-made eyes, brows and mouths of the Character Studio as outlines (the page's Doodle style). |
| `head.mjs` | The plain head, drawn without WebGL. |
| `page/` | The page's source, its build and its test. The bar and the footer in `page/index.html` are the storefront's: keep them in step with the skybox maker's. |
| `tools/` | Checks and picture tools. |
| `pictures/` | `share.jpg` 1200 x 630 (link previews, also in the page's folder), `menu.webp` 1120 x 620 and `square.webp` 256 x 256 (menu and home page), `wide.webp` 1840 x 552 and `wide-phone.webp` 1050 x 315 (the home page's big card). The line under the name there: **Make a face** for your Roblox character and save it as a decal |

## Build and test

```
cd src/roblox/face-maker && npm install
npm run build       # writes /roblox-faces/
npm test            # uses the page like a person at six sizes, about a minute. ONLY=phone runs one of them
npm run check       # every choice and 1,000 seeds
npm run pictures    # the pictures above; build again after it
```

## Keep as it is (the owner's choices)

- Faces start in black and white with a pink tongue. Colors, stamps and face paint are the visitor's choice.
- No nose unless it is switched on. No white outlines. No hair on the head.
- One size everywhere: the head wears the very 1024 x 1024 picture that gets saved.
- Saving is free. `page/gate.js` is the one place for a license check, and it is off.
- The maker never scrolls and Save PNG is always in view. On a very low screen the site's bar goes away in the maker, and the back arrow leads to it.
- The wall has no end, so its footer stays out of reach. That is why the Roblox line also stands under the title.

## Kept in the browser

`sessionStorage`: where the wall starts, and the open face, so a reload keeps both. Nothing is sent anywhere. `?start=1001` opens the wall at a fixed face, for pictures and tests.

`#angry-9-1` opens one face: its kind, its seed and its skin. `../store.mjs` lists the named ones for the site's store, with pictures in `/roblox-faces/pics/`. `?in=store` takes the bar and the footer away inside the store (`/static/grug/in-store.js`).

## Not tested

- **Roblox Studio.** The page says so. How the picture wraps round the head there is an estimate, and Roblox may show faces softer on characters. Flat faces work as decals inside games; Roblox's Marketplace takes only 3D heads.
- A real phone, Safari, Firefox.
