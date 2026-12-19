# Grug Avatar Maker (`/avatar-maker/`): the installable app

A progressive web app (Chrome only) with two pages: **Avatar** (`app.html`, the blocky avatar editor) and **Characters**
(`characters.html`: Grug Characters: General 1 in 3D with in-app downloads, and the newest itch.io packs). `index.html`
is the store-style install page. Opened in a browser tab, the pages send people to the install page; "Try the demo"
runs the app in the tab with every download switched off ("Install the app for unlimited downloads").

## Files

| File | What it is |
| --- | --- |
| `build.py` | Writes `avatar-maker/app.html` from `/character/` (the players' studio) with `shell.*` and `app.*`, copies the shell and Sketch (`avatar-maker/sketch.html`) into the app folder, writes `sw.js`, and puts the `.grugavatar` file handler into the manifest. `src/character/build.py` runs it too. |
| `shell.css`, `shell.js` | The app's look, the same on every page: the yellow band (the app's one accent, the kit's diamond pattern and tile logo), Avatar / Characters tabs, the buttons, and the offline bar and pill. |
| `app.css`, `app.js` | The editor as an app: Blocky only, nothing moving by itself, no hello / Next bar / Moves / AI agent door / My outfits / Pearls; Open, Save (`.grugavatar`), Export; Sketch over the editor for Make your own. |
| `sw.js` | The service worker: keeps the whole app for offline use and updates it in the background (below). |
| `offline.py` | Writes `avatar-maker/offline.json`: every file the app uses (found by using it in headless Chrome, plus whole folders it draws from and the pack's files), with sizes and hashes. |
| `art/` | The app icon (Ben from General 1 on the app's yellow) and the `.grugavatar` file icon. |
| `avatar-maker/characters.html` | Hand-written. |
| `avatar-maker/store.json` | The install page's words and screenshot captions (edit freely). |

The install page, `pwa-guard.js`, `pwa-assets/`, `icons/`, `store/` and the manifest come from the owner's
**pwa-app-lock** skill (`make_pwa.py`, `render_store_images.py`, `check_pwa.py`). Its `sw.js` is replaced by ours.

## Making a change

    python3 src/avatar-maker/build.py
    python3 <pwa-app-lock>/scripts/make_pwa.py avatar-maker --in-place --name "Grug Avatar Maker" --short-name "Avatar Maker" \
        --url https://grugdigital.com/avatar-maker/ --accent yellow --demo-downloads --icon src/avatar-maker/art/app-icon.png \
        --description "<as in the manifest>"
    cp src/avatar-maker/art/file-icon.png avatar-maker/icons/file-512.png
    python3 <pwa-app-lock>/scripts/render_store_images.py avatar-maker
    python3 src/avatar-maker/build.py          # again: the file handler, sw.js and sketch.html after make_pwa.py
    python3 src/avatar-maker/offline.py        # last: the offline list, so installed apps download the change

Check at 360, 390, 1024, 1280 and 1366 px wide: every editor tab and the app's buttons on one band, nothing cut off.

## .grugavatar files

JSON (`application/vnd.grugdigital.avatar+json`): `format: "grugavatar"`, `version`, the look (`GrugStudio.get()`
without its face text and accessories), the painted `shirt` and `pants` as PNG data URLs, `worn` (the Clothing tab's
pieces as `GrugAcc.worn()` gives them) and `sketch` (the Grug Sketch pieces worn, with their meshes and pictures, so the
file opens on another device). **Save** writes back to the file that was opened where the browser allows it (desktop
Chrome), otherwise downloads a new one; **Open** takes a picked file, a file dropped on the page, or one the computer
opens with the installed app (manifest `file_handlers` + `launchQueue`: Windows, Mac and ChromeOS; phones use Open).
Keys: Ctrl+S, Ctrl+Shift+S, Ctrl+O. Keep the format readable by older versions: add keys, don't rename them.

## Offline and updates

The installed app asks `sw.js` to check `offline.json` when it opens, when the connection comes back and every 30
minutes. A new version is downloaded into its own cache (files whose hash didn't change are copied over), and becomes the
app's version only when every file is in; the old one keeps working until then. The band shows a bar while files come
down, and a pill says "Saving for offline 42%", "Updating", "Ready offline" or "Offline, all saved"; tapping it explains
and can check for an update. A browser-tab demo never downloads the lot. Listed files are answered from the saved
version; anything else goes to the network, with a spare copy kept for offline.

## Characters

`/packs/grug-characters-general-1/files/` holds the pack unpacked (`files.json` lists it); a file several characters
share is kept once (`src`). The page zips a character or the whole pack in the browser; the whole pack matches the
itch.io full zip except the README (it points to the app) and the 27 MB offline previewer, which the app replaces.
