# Block Worlds: guide for Claude and other agents

Makes maps of themed zones out of whole blocks, for Roblox simulators and any engine that opens `.glb`. One command
writes a finished map. You choose the themes, the size and, if needed, a short spec for a theme that doesn't exist yet.
Don't place pieces by hand and don't read the source: the commands below are the whole tool.

## 1. Get it

```bash
mkdir -p ~/bw && cd ~/bw && for b in main block-worlds; do curl -sfL https://raw.githubusercontent.com/gabrielman25/grugdigital/$b/agents/worlds/tool.zip -o t.zip && unzip -qo t.zip && break; done; ls world.py
```

Needs Python 3 and Node 18+. The first run installs numpy, opencv, rectpack and pillow with pip if they are missing.

## 2. Make something

| The person wants | Command |
| --- | --- |
| a loop of zones | `python3 world.py map "Jungle, Temple, Pirate" --out map` |
| zones for a purpose | `python3 world.py map "Jungle:open, Volcano:obstacles, Crypt:rooms" --out map` |
| a big map | add `--scale big` (6 zones), `huge` (12) or `massive` (20). No theme names = a random mix |
| an obby | `python3 world.py level "Volcano" --out obby` |
| one room | `python3 world.py room Shop --theme Farm --out rooms` |
| every piece of a theme | `python3 world.py kit "Sakura" --out kits`; `kit hazards` for the moving pieces all themes share |

What a zone is for: `mixed` (the default: open ground, a room or two, a short obstacle run), `open` (nearly all ground), `rooms`
(a building of big rooms), `obstacles` (a long obstacle run). Put it after a theme's name, or use `--kind` for all of them.

Other options: `--zones 8` (how many; the themes repeat in order), `--size 360-450` (side of a zone in studs, 315 to 1080),
`--rooms 0..2`, `--props 0..2` (0 is bare ground), `--islands 0..2` (clumps of scenery in the bigger zones), `--locked` (a barrier in every
gate), `--seed 7` (the same seed and options always give the same map), `--name "Pet Planet"`.

One zone takes about 10 seconds, three about 30, twenty about 3 minutes.

**Then look at `top.png` once.** If the person dislikes the layout, run again with another `--seed`. Change one thing at a
time; nothing needs rebuilding by hand.

## 3. Themes

Built in: Dungeon, Temple, House, Crypt, Sunken, Palace, Factory, Frost, Jungle, Space (a city), Candy, Volcano, Western,
Farm, Sakura, Pirate, Mushroom, Crystal, Haunted, Cloud. Use the name that fits: "desert" is Temple, "city" is Space,
"beach" is Pirate.

Any other name works too. Common words (neon, toy, christmas, school, mars, swamp, bees, casino...) are made on the spot;
the command prints the spec it used. An unknown word gets a guess and says **NOT RECOGNISED**: write it a spec.

### A spec for a new theme

Save as `themes.json`, then add `--spec themes.json` and use the name like any other.

```json
{"themes":[{
  "name":"Bee Hive",
  "like":"Mushroom",
  "colors":["#f2b21b","#c97f12","#ffe08a","#5a3a14"],
  "wall":["yellow_concrete","black_concrete"],
  "ground":{"g":"grass_block","p":"yellow_concrete_powder","e":"orange_concrete"},
  "pieces":[
    {"name":"Honey Pot","kind":"prop","legend":{"o":"orange_terracotta","y":"yellow_concrete","s":"yellow_concrete:slab"},
     "layers":["ooo/ooo/ooo","ooo/oyo/ooo",".../.s./..."]}
  ]
}]}
```

Only `name` and `like` are needed. A good theme is `like` + 4 `colors` + 3 to 5 `pieces` that say what it is.

- `like`: the built-in theme whose shapes fit best. Mix them with `rooms`, `zone`, `furnish`, `scenery`; each takes a theme, and
  `furnish` and `scenery` take a list to blend: `"scenery":["Space","Crystal"]`.
- `colors`: 3 to 5 hex colours. Dark blocks become the dark ones and light blocks the light ones.
- `wall`: the tall wall round the zone: [panel, frame]. `ground`: `g` ground, `g2` patches, `p` path, `e` path edge.
- `swap`: exact changes, `{"cobblestone":"bricks"}`. `leaves`: one kind for all trees (`blossom_leaves`, `autumn_leaves`, `jungle_leaves`...).
- `pieces`: the theme's own things, drawn as **layers from the bottom up**. A layer is rows from back to front split by `/`, one
  character a block, `.` empty. The front faces the last row.
  - `kind`: `prop` (stands on the open ground, up to 5 x 5), `landmark` (10 x 10, up to 16 layers, gets its own ground, best for
    the one big thing), `scenery` (5 x 5, up to 16 layers, with `"tier":"Low"`, `Mid` or `High`), `centre` or `wall`
    (3 x 3 furniture for rooms).
  - `legend`: `block`, or `block:shape:facing`. Shapes: `cube slab slab_t stairs stairs_t fence wall carpet pane torch`.
    Facing for stairs is the high side: `n s e w`, corners `ne nw se sw`.

`python3 world.py check themes.json --out look` says whether it works and draws every piece: look at that picture once.
`python3 world.py blocks yellow` finds blocks by name. `python3 world.py palette Space` lists what a theme is made of.

## 4. Blank rooms

`python3 world.py rooms` lists them: Small_Room, Big_Hall, Shop, Arena, Courtyard, Stage_Room, Bridge_Room, Vault, Spawn_Hub. The smallest is
90 x 90 studs.

- Dress one in a theme: `room Arena --theme Volcano` (or a spec's theme, with `--spec`). `room all` makes every one.
- Or say what it is made of: `room Shop --mat mid=bricks,top=oak_planks,floor=spruce_planks`. Slots: floor, floor2, low, mid,
  top (the wall's three rows), glass, light, post, step, slab, liquid, rail, accent, accent2.
- Or draw your own: copy a plan out of `templates.txt` into a text file, change the characters (the key is at the top of that
  file) and run `room my_plan.txt --theme Farm`. Keep doorways 9 blocks wide or more and the middle of the floor clear.

## 5. What you hand over

| File | What it is |
| --- | --- |
| `Preview.html` | the map in 3D, in any browser, with a Play button to walk around in it among simulated players: send this first |
| `top.png` | the map from above |
| `kits/*.glb` and `Build in Studio.luau` | for Roblox: import the kits, put them in ServerStorage, run the script |
| `map.glb` | the whole map as one model, for Blender, Unity, Godot and Unreal |
| `map.json` | every piece, its place and turn, the moving pieces and how they move, each zone's clear area, rooms and gates |

Every piece is its own named mesh at stud scale, under 5,000 triangles, with one 1024 x 1024 material and its origin on the grid.

Tell Roblox people these three steps: Studio > File > Import each `.glb` in `kits` (scale unit: Stud); move the imported models
to ServerStorage; paste `Build in Studio.luau` into the Command Bar. Also keep the script in ServerScriptService:
it moves the platforms and hazards, and touching a hazard or a pool is fatal. If pieces face the wrong way set `TURN = 180` at its top.
Walls, steps and gates need `CollisionFidelity = PreciseConvexDecomposition`. Set `WalkSpeed` to 24. The script has not been tried in
Studio yet: say so.

The textures are CC BY-SA 4.0 (Pixel Perfection by XSSheep): keep `Credits.txt` with the files.

## How a map is put together

1 block is 3 studs, 1 section is 5 x 5 blocks (15 studs), 1 tile is 3 x 3 sections (45 studs). Rooms, gates and paths are planned in tiles, so
there is always room for a player and the camera behind them. The ground is 3 studs up.

1. Each zone is a square with **open ground** to build a game on. Props stand all along its sides; out in the middle each quarter has one
   or two, and now and then one quarter has four to eight. `map.json` gives the biggest block of it as `clear`.
2. **Rooms** are 90 studs across or more, with doorways 24 studs wide or more, lit posts each side, and furniture against the walls.
3. **Obstacle rooms** are either a pool with one way over it or open floor with a few hazards. Every one can be crossed, both ways, with the
   default jump. A run of them starts on the open ground and comes back to it somewhere else. The way into every zone is one of them, so
   nobody walks straight through.
4. **No dead ends.** The zones make a loop: each has one way in from the zone before and one way out to the next, and the last leads back to
   the first. Every room has two ways out or more. Close any one doorway and everywhere can still be reached. A single zone has no gates.
5. Everything else in the square is scenery: low beside the ground, taller behind, landmarks where 2 x 2 sections are free.
6. One flat wall, 60 studs high in every theme, goes round the whole square. Zones touch wall to wall, with a gate 33 studs wide.
7. Sections are never rotated, because sand, planks and grass run one way. A piece that faces another way has its own copy
   (`Jungle_Wall_90`, `_180`, `_270`). Props on the ground can be turned. Do the same if you place pieces by hand.
8. No two things share a place, standing or moving. No text is put in the world, and no stalls, chests or piles.
