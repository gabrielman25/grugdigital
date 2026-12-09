# Character pack renders (`src/packs/render/`)

Pictures of the character packs rendered from the pack's own `.glb` files with three.js in headless Chrome, so every
picture on `/packs/<slug>/` and the itch.io cover shows the real models.

    sh src/packs/render/fetch-models.sh                  # the ten main characters, from the pack's public 3D previewer
    python3 -m http.server 8765                           # from the repo root
    cd src/packs/render && npm i puppeteer-core@23        # once (node_modules is gitignored)
    node shoot.mjs "layout=lineup&bg=efefef&d=46" out/lineup.png 1600 900
    node shoot.mjs "layout=lineup&bg=efefef&d=42" out/og.png 1200 630
    node shoot.mjs "layout=stack&ids=03-tilly,04-sam,07-zed,02-cass,05-kai,09-yara,08-tess,01-ben,06-cleo,10-elio&bg=efefef&d=37" out/cover.png 630 500
    node shoot.mjs "layout=single&ids=01-ben&bg=efefef&clip=Idle_Loop&t=0.5&yaw=-20" out/char-01-ben.png 600 600     # each character
    node shoot.mjs "layout=single&ids=09-yara&bg=efefef&clip=Walk_Loop&t=0.3&yaw=-25" out/anim-Walk_Loop.png 600 600  # each clip in anim_shots
    python3 ../characters.py --images out && python3 ../../seo/seo_head.py

`render.html` parameters: `layout` (`lineup`: two staggered rows; `stack`: rows of 3, 4, 3 for a near-square cover;
`row`; `single`), `ids`, `w`/`h`, `bg` (no `bg` = transparent), `clip` and `t` (the animation and its time in seconds),
`stagger` (seconds added per character, so a group isn't in step), `d` (camera distance), `yaw`, and `frames`
(comma-separated times: `frames.mjs` saves one PNG per time, for animated GIFs).

**The itch.io cover** (630 x 500, animated) is the `stack` layout dancing (`clip=Dance_Loop`, 20 frames over the
clip's one second, `stagger=0.13`, rendered 630 x 420) over a dark strip with the Grug Digital logo
(`static/arcade/grug-digital-logo.png`, 40 px tall), 50 ms a frame, 128 colours: about 1.4 MB.

Run with `--use-angle=swiftshader` (in the scripts): no GPU needed.

**The animation previews**: `python3 anims.py` renders all 27 clips (each on a different character, `out/anim_cast.json`:
copy it into `characters.json` as `anim_cast`), writes `out/webp/<Clip>.webp` (animated, 320 x 320) and
`<Clip>-still.webp`, and the dancing lineup `out/webp/lineup-dance.webp` (1200 x 360). `characters.py --images out`
reads them from `out/webp/`. The page shows the stills to people who ask their system for reduced motion.
