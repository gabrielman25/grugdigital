# Grug Avatar Maker

The free app lives at `/avatar-maker/`. Keep its manifest ID and scope at `./`, the start URL at
`./characters.html`, the file handler at `./app.html` and the service worker at `/avatar-maker/sw.js`.
An ordinary Chrome tab opens the install page. **Try the demo** allows editing in the tab with downloads disabled.
The installed app opens **Characters** with the original 47 free characters. **Create** opens the R6 and R15 editor.

## Create

Choose a named Classic set, separate shirts and pants or **New mixes**. The Classic generator uses the original
PS1 pass from Roblox Clothing Generator. All three views continue as you scroll. The first 129 looks
have cached thumbnails. The generator paints later mixes on demand. Thumbnails never supply exported textures.
Choose **Match 3D** on a Kimiland set to fit both pieces or choose **Classic only** to take them off.
**3D wear** includes 22 Grug garment shapes and 88 starting styles, followed by generated styles. The original
Hair Maker provides styles, fringes and extras. Faces include the 47 illustrated originals, Grug Face Maker
presets and a custom image option. Gear opens the existing accessory maker and Grug Sketch.

Export a GLB, a ZIP or a PNG. Each ZIP contains 585 × 559 Classic templates, a 1024 × 1024 face PNG,
the animated Classic model and, when worn, an animated model with fitted garments. R6 also includes a
rigid Classic model for the Studio setup script. The fitted GLBs use weights on the character's own skeleton.
They do not implement Roblox Marketplace cages. Test Studio imports separately. R15 uses Grug's 15-joint
garment rig. Animations use Quaternius CC0 motion. See the README in each ZIP for file-specific details.
The pack exporter makes 2 to 40 new looks. Select a tile to reroll it before exporting.
The outfit matcher pairs Street and Grug templates with the corresponding kit pieces.
For Military and Medieval looks it samples the painted Classic panels for fabric colors
and fits the nearest available kit silhouettes. The kit does not include separate armor meshes.

## Files

| File | What it is |
| --- | --- |
| `build.py` | Writes `avatar-maker/app.html` from `/character/` (the players' studio) with `shell.*` and `app.*`, copies the shell and Sketch (`avatar-maker/sketch.html`) into the app folder, writes `sw.js`, and puts the `.grugavatar` file handler into the manifest. `src/character/build.py` runs it too. |
| `shell.css`, `shell.js` | The app's look, the same on every page: the yellow band (the app's one accent, the kit's diamond pattern and tile logo), Avatar / Characters tabs, the buttons, and the offline bar and pill. |
| `app.css`, `app.js` | Studio integration, clothing and face atlas, file handling and Sketch. |
| `generator/` | Editor UI, rolling shelves, camera, rig assembly, animation and export. Build copies runtime modules to `avatar-maker/creator/`. |
| `prepare.py` | Imports the original generators into `avatar-maker/engines/` from pinned owner sources. |
| `portraits.py` | Copies the original illustrated face images from the free character files. |
| `bake.py`, `rack.py`, `thumbnails.py` | Produce the starter textures and thumbnails. |
| `sw.js` | The service worker: keeps the whole app for offline use and updates it in the background (below). |
| `offline.py` | Writes `avatar-maker/offline.json`: every file the app uses (found by using it in headless Chrome, plus whole folders it draws from and the pack's files), with sizes and hashes. |
| `art/` | The app icon (Ben from General 1 on the app's yellow) and the `.grugavatar` file icon. |
| `avatar-maker/characters.html` | Hand-written. |
| `avatar-maker/store.json` | The install page's words and screenshot captions (edit freely). |

The install page, `pwa-guard.js`, `pwa-assets/`, `icons/`, `store/` and the manifest come from the owner's
**pwa-app-lock** skill (`make_pwa.py`, `render_store_images.py`, `check_pwa.py`). Its `sw.js` is replaced by ours.

## Making a change

Use Python 3, Playwright and Chrome or Chromium. Run from the repository root. The engines and baked images
are checked in. Ordinary code edits only need the following two commands. Always run the second one last,
after changing any asset the app uses.

    python3 src/avatar-maker/build.py
    python3 src/avatar-maker/offline.py

Keep the existing lock, manifest, page routes and icons when updating the app. Regenerating the entire installer
is unnecessary for a normal release. When the original engines change, first review the source hashes and
the extraction points in `prepare.py`. External inputs are private owner sources. Keep them outside the site.
The module bundle uses three 0.170.0, fflate 0.8.2 and esbuild 0.25.12. A full refresh uses an empty staging
directory for the starter files so that the bake cannot reuse outdated images.

    python3 src/avatar-maker/prepare.py "/path/to/Roblox Clothing Generator.html" /path/to/hair-embed.html /path/to/maker/wear /path/to/node_modules
    python3 src/avatar-maker/build.py
    python3 src/avatar-maker/bake.py
    python3 src/avatar-maker/rack.py --sets
    python3 src/avatar-maker/thumbnails.py
    python3 src/avatar-maker/offline.py

Check at 360, 390, 1024, 1280 and 1366 px wide: every editor tab and the app's buttons on one band, nothing cut off.

## .grugavatar files

JSON (`application/vnd.grugdigital.avatar+json`): `format: "grugavatar"`, `version`, the look (`GrugStudio.get()`
without its face text and accessories), the painted `shirt` and `pants` as PNG data URLs, `worn` (the Clothing tab's
pieces as `GrugAcc.worn()` gives them) and `sketch` (the Grug Sketch pieces worn, with their meshes and pictures, so the
file opens on another device). **Save** writes back to the file that was opened where the browser allows it (desktop
Chrome), otherwise downloads a new one; **Open** takes a picked file, a file dropped on the page, or one the computer
opens with the installed app (manifest `file_handlers` + `launchQueue`: Windows, Mac and ChromeOS; phones use Open).
Use Ctrl+S, Ctrl+Shift+S and Ctrl+O. Keep the old keys and raw template PNGs. The optional `maker` object
holds the rig, hair, face, procedural settings and wearable pieces. Version 1 files without that object
continue to open, including their painted clothing and original hair.

## Offline and updates

The offline build stamps the four HTML pages with their source revisions. The host adds scripts to HTML, so the
worker verifies the stamp for pages and the file size and hash for other assets. This keeps a stale page or a
missing model from replacing an installed version.

The installed app asks `sw.js` to check `offline.json` when it opens, when the connection comes back and every 30
minutes. A new version is downloaded into its own cache (files whose hash didn't change are copied over), and becomes the
app's version only when every file is in; the old one keeps working until then. The band shows a bar while files come
down, and a pill says "Saving for offline 42%", "Updating", "Ready offline" or "Offline, all saved"; tapping it explains
and can check for an update. A browser-tab demo never downloads the lot. Listed files are answered from the saved
version; anything else goes to the network, with a spare copy kept for offline.

## Characters

`/packs/grug-characters-general-1/files/` holds the original free collection. Its `files.json` indexes the
47 characters and shared files. The app builds each download in the browser. Keep this inventory separate
from the paid 40-character itch.io collection and its two samples. The generator only needs the original
free collection, Grug's creator assets and the code in this app. The offline build checks the free inventory
and rejects extra pack files, generator ZIPs and misplaced models.
