# Grug Skins renders (`/skins/renders/`)

The skin cards on `/skins/` show a picture of each skin in real 3D, in one of six poses, with an ink outline.
The card's colour comes from the skin's `accent` in `skins/data.js`; the picture itself is transparent.

1. Serve the repo root: `python3 -m http.server 8765 --bind 127.0.0.1`
2. Write `jobs.json`: one `{url, slim, pose, turn, out}` per skin, `url` = `/skins/tex/<nid>.png`,
   `pose` one of `stand walk wave cheer run point` (by position in the list, so neighbours differ), `turn` 0.5 or -0.5.
3. `python3 src/skins/shoot.py jobs.json raw` renders 720x920 PNGs with skinview3d in headless Chrome (`render.html`).
4. `python3 src/skins/outline.py` (run next to `raw/`) adds the outline, centres each picture and writes `out/<nid>.webp`
   (400x500). Copy them to `skins/renders/`.

Look at every new skin before it goes on the site: no underwear, blood, drugs or other things that don't suit kids.
