# Minecraft Skin Renderer

The tool at `/minecraft-skin-renderer/`: upload a skin, pose it, pick a block scene or a color, render a picture.
`node src/skin-renderer/build.js` writes `index.html`, `page.css` and `app.js` there. Change the files here, not those.
Then `python3 src/brand/stamp.py`.

- `src/world.js`, `src/scenes.js`: the eight block scenes, built from the game template's blocks (`data/blocks.json`, `data/atlas.png`), and the light that reaches each cell.
- `src/skin.js`: a skin picture made into squares, the outer layer as small blocks.
- `src/pose.js`: poses. A pose is seven turns, five bends (waist, elbows, knees) and where the hips are. Nothing is tied to the floor. Also pulling a hand or a foot, an elbow or a knee, and the ready poses.
- `src/live.js`: the 3D view (WebGL 2, no libraries). `src/still.js`: Render, which is the same view drawn many times over and added up, in short pieces with pauses. No heavier way of rendering: two devices froze on one.
- `src/ui.js`: the page, the dots, rings and arrows. `src/site.html`: the page's head and bar.

Block textures: "Pixel Perfection" by XSSheep, CC BY-SA 4.0, some recolored. The credit on the page has to stay. The skins in `data/skins/` are our own.
