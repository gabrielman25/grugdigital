# Block Worlds: guide for Claude and other agents

Makes maps of themed zones out of whole blocks, for Roblox simulators and any engine that opens `.glb`. One command
writes a finished map. You choose the themes, the size and, if needed, a short spec for a theme that doesn't exist yet.
Don't place pieces by hand and don't read the source: the commands below are the whole tool.

## 1. Get it

```bash
mkdir -p ~/bw && cd ~/bw && (curl -sfL https://grugdigital.com/agents/worlds/tool.zip -o t.zip || curl -sfL https://raw.githubusercontent.com/gabrielman25/grugdigital/main/agents/worlds/tool.zip -o t.zip) && unzip -qo t.zip
```

Needs Python 3 and Node 18+. The first run installs numpy, opencv, rectpack and pillow with pip if they are missing.

## 2. Make something

| The person wants | Command |
| --- | --- |
| a map of zones | `python3 world.py map "Jungle, Temple, Pirate" --out map` |
| a big map | add `--scale big` (6 zones), `huge` (12) or `massive` (20). No theme names = a random mix |
| an obstacle course | `python3 world.py level "Volcano" --out level` |
| one building | `python3 world.py building "Crypt" --size 2-6 --out building` |
| one room | `python3 world.py room Shop --theme Farm --out rooms` |
| every piece of a theme | `python3 world.py kit "Sakura" --obstacles --out kits` |

Map options: `--zones 8` (how many; the themes repeat in order), `--size 8-12` (side of a zone in squares of 15 studs,
2 to 40), `--rooms 0..2`, `--props 0..2`, `--islands 0..2` (how full the edges of a zone are), `--locked` (a barrier in every gate),
`--seed 7` (the same seed and options always give the same map), `--name "Pet Planet"`.

A three-zone map takes about 15 seconds, twenty zones about two minutes.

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

Only `name` and `like` are needed. A good theme is `like` + 4 `colors` + 2 to 4 `pieces` that say what it is.

- `like`: the built-in theme whose shapes fit best. Mix them with `rooms`, `furnish`, `scenery`, `zone`, `obstacles`; each
  takes a theme, and `furnish` and `scenery` take a list to blend: `"scenery":["Space","Crystal"]`.
- `colors`: 3 to 5 hex colours. Dark blocks become the dark ones and light blocks the light ones.
- `wall`: the tall wall round the zone: [panel, frame]. `ground`: `g` ground, `g2` patches, `p` path, `e` path edge.
- `swap`: exact changes, `{"cobblestone":"bricks"}`. `leaves`: one kind for all trees (`blossom_leaves`, `autumn_leaves`, `jungle_leaves`...).
- `pieces`: the theme's own things, drawn as **layers from the bottom up**. A layer is rows from back to front split by `/`, one
  character a block, `.` empty. The front faces the last row.
  - `kind`: `prop` (a few stand at the edge of the ground, up to 5 x 5), `landmark` (10 x 10, up to 16 layers, gets its own ground, best for
    the one big thing), `scenery` (5 x 5, up to 16 layers, with `"tier":"Low"`, `Mid` or `High`), `centre` or `wall`
    (3 x 3 furniture for rooms).
  - `legend`: `block`, or `block:shape:facing`. Shapes: `cube slab slab_t stairs stairs_t fence wall carpet pane torch`.
    Facing for stairs is the high side: `n s e w`, corners `ne nw se sw`.

`python3 world.py check themes.json --out look` says whether it works and draws every piece: look at that picture once.
`python3 world.py blocks yellow` finds blocks by name. `python3 world.py palette Space` lists what a theme is made of.

## 4. Blank rooms

`python3 world.py rooms` lists them: Small_Room, Big_Hall, Shop, Arena, L_Room, Cross_Room, Courtyard, Stage_Room, Bridge_Room,
Maze, Stair_Tower, Parkour_Pit, Vault, Spawn_Hub.

- Dress one in a theme: `room Arena --theme Volcano` (or a spec's theme, with `--spec`). `room all` makes every one.
- Or say what it is made of: `room Shop --mat mid=bricks,top=oak_planks,floor=spruce_planks`. Slots: floor, floor2, low, mid,
  top (the wall's three rows), glass, light, post, step, slab, liquid, rail, accent, accent2.
- Or draw your own: copy a plan out of `templates.txt` into a text file, change the characters (the key is at the top of that
  file) and run `room my_plan.txt --theme Farm`.

## 5. What you hand over

| File | What it is |
| --- | --- |
| `Preview.html` | the map in 3D, in any browser: send this first |
| `top.png` | the map from above |
| `kits/*.glb` and `Build in Studio.luau` | for Roblox: import the kits, put them in ServerStorage, run the script |
| `map.glb` | the whole map as one model, for Blender, Unity, Godot and Unreal |
| `map.json` | every piece, its place and turn, if the game needs to read the layout |

Tell Roblox people these three steps: Studio > File > Import each `.glb` in `kits` (scale unit: Stud); move the imported models
to ServerStorage; paste `Build in Studio.luau` into the Command Bar. For a level, also keep the script in ServerScriptService:
it moves the platforms and hazards, and touching a hazard is fatal. If pieces face the wrong way set `TURN = 180` at its top.
Rooms need `CollisionFidelity = PreciseConvexDecomposition`, or players bump into doorways.

The textures are CC BY-SA 4.0 (Pixel Perfection by XSSheep): keep `Credits.txt` with the files.

## How a map is put together

1. Each zone is a square with one big **clear space** that nothing is ever placed on: that ground is for the game (eggs, coins, shops,
   players). `map.json` gives it as `clear` for every zone. Paths run round it and rooms open onto it or the paths.
   The only props are a few, at the edge, that say what the theme is. Don't fill the clear space unless asked.
2. Every square still empty gets scenery: low beside the ground, taller behind, landmarks where 2 x 2 squares are free.
3. One flat wall, 60 studs high in every theme, goes round the whole square. Zones touch wall to wall, with a gate 9 studs wide.
4. Sections are never rotated, because sand, planks and grass run one way. A piece that faces another way has its own copy
   (`Jungle_Wall_90`, `_180`, `_270`), so textures run on from one section to the next. Do the same if you place pieces by hand.
5. Every room and every bit of ground can be walked to from the first zone. No text is put in the world.

1 block is 3 studs. 1 square is 5 x 5 blocks, 15 x 15 studs. Room walls are 3 blocks high.
