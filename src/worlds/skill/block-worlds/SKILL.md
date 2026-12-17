---
name: block-worlds
description: Use when asked to make a blocky map, world, zone, obby or themed rooms for a Roblox simulator or other game, in any theme, including ones that don't exist yet.
---

# Block Worlds

Makes walled, themed zones out of whole blocks with one command: open ground to build a game on, big rooms, obstacle rooms with moving parts, scenery, and gates that join the zones in a loop. The result is a 3D preview you can walk around in, and `.glb` models ready for Roblox Studio.

Never place pieces by hand, build meshes yourself, or read the tool's source. The commands below are the whole tool.

## 1. Get the tool (once a session)

```bash
mkdir -p ~/bw && cd ~/bw && for b in main block-worlds; do curl -sfL https://raw.githubusercontent.com/gabrielman25/grugdigital/$b/agents/worlds/tool.zip -o t.zip && unzip -qo t.zip && break; done; [ -f world.py ] || { git clone -q --depth 1 --filter=blob:none --sparse -b block-worlds https://github.com/gabrielman25/grugdigital g && git -C g sparse-checkout set src/worlds/tool && cp -r g/src/worlds/tool/. .; }; ls world.py
```

It needs Python 3 and Node 18 or newer, and installs its own Python packages. If nothing downloads, say which address was refused and stop: don't rebuild the tool.

## 2. Run one command

| Asked for | Run |
| --- | --- |
| zones | `python3 world.py map "Jungle, Temple, Pirate" --out map` |
| a zone for one purpose | add it after the theme: `"Jungle:open, Volcano:obstacles, Crypt:rooms"`. Plain names are `mixed` |
| a big map | add `--scale big` (6 zones), `huge` (12) or `massive` (20). Leave the themes out for a mix |
| an obby | `python3 world.py level "Volcano" --out obby` |
| one room | `python3 world.py room Shop --theme Farm --out rooms` (`world.py rooms` lists the blank ones) |
| a theme's pieces to build with | `python3 world.py kit "Sakura" --out kits`, and `kit hazards` for the moving ones |

Options: `--zones 8`, `--size 360-450` (side of a zone in studs, 315 to 1080), `--seed 7`, `--locked` (a barrier in every gate), `--rooms 0..2`, `--props 0..2`, `--name "..."`.

Pick sensible settings and run it. Ask only if no theme was given. One zone takes about 10 seconds, three about 30, twenty about 3 minutes.

## 3. Themes

Dungeon, Temple (desert), House (woods and cosy), Crypt, Sunken (underwater), Palace, Factory, Frost, Jungle, Space (city, sci-fi), Candy, Volcano, Western, Farm, Sakura (Japan), Pirate (beach), Mushroom, Crystal, Haunted, Cloud.

**Any other theme: write a short spec** so it has things of its own. Save it as `themes.json` and add `--spec themes.json`:

```json
{"themes":[{"name":"Bee Hive","like":"Mushroom","colors":["#f2b21b","#c97f12","#ffe08a","#5a3a14"],
 "wall":["yellow_concrete","black_concrete"],"ground":{"g":"grass_block","p":"yellow_concrete_powder","e":"orange_concrete"},
 "pieces":[{"name":"Honey Pot","kind":"prop","legend":{"o":"orange_terracotta","y":"yellow_concrete","s":"yellow_concrete:slab"},
  "layers":["ooo/ooo/ooo","ooo/oyo/ooo",".../.s./..."]}]}]}
```

- `like`: the built-in theme with the closest shapes. `rooms`, `furnish` and `scenery` can each borrow from another (`"scenery":["Space","Candy"]`).
- `pieces`: 3 to 5 things that say what the place is: one `landmark` (10 x 10 blocks, up to 16 layers) and some `prop`s (up to 5 x 5). Layers go from the bottom up; rows go back to front, split by `/`; `.` is empty.
- `python3 world.py blocks yellow` finds block names. `python3 world.py check themes.json --out look` draws every piece: look at that picture once and fix what doesn't read.

More keys, room plans and materials are in `GUIDE.md` beside the tool. Open it only if you need it.

## 4. What every map keeps to

The tool already does all of this. Keep to it in anything you add, and don't offer to change it unless asked.

- **It should feel like the place, and be ready to build on.** Props stand all along the sides of the open ground. Out in the middle each quarter has 1 or 2, and sometimes one quarter has 4 to 8. The rest stays empty for the person's own game.
- **Room for a third-person camera.** Rooms are 90 studs across or more, doorways 24 or more, hazards well apart.
- **No dead ends.** Zones make a loop: each has one way in from the zone before and one way out to the next, and the last leads back to the first. Inside a zone every obstacle run starts and ends on the open ground, and every room has two ways out or more.
- **An obstacle guards every way between zones.** The gate into each zone opens into a room with a pool that has to be crossed.
- **Every jump can be made** with Roblox's default jump. Maps are tuned for `WalkSpeed = 24`.
- **Nothing overlaps**, standing or moving, so nothing flickers or clips.
- **Whole blocks on the block grid only**: no smaller blocks, no smooth meshes.
- **Sections are never rotated**, so sand and planks run on from one to the next. A piece that faces another way is its own model (`Jungle_Wall_90`).
- **Floors vary**: mixed blocks, worn patches, borders, inlays. Never one busy tile repeated.
- **One flat wall, the same height all round.** No text or signs in the world. No market stalls, chests or coin piles.

## 5. Check and hand over

Look at `top.png` once. For another layout, run again with a different `--seed`.

Send `Preview.html` first: it's the map in 3D, and **Play** drops you in with simulated players (WASD and Space, or thumbs on a phone). Then send a zip of the folder.

The models are ready for Roblox Studio: `kits/*.glb` has every piece as its own named mesh at stud scale, under 5,000 triangles, one 1024 x 1024 material each, origin on the grid. To put the map in a place:

1. Studio > File > Import each `.glb` in `kits` (scale unit: Stud), and move the imported models to ServerStorage.
2. Paste `Build in Studio.luau` into the Command Bar to lay the map out. Keep it as a Script in ServerScriptService too, so platforms and hazards move.
3. If pieces face the wrong way, set `TURN = 180` at the top and run it again. Set CollisionFidelity to PreciseConvexDecomposition on walls, steps and gates.

The build script hasn't been tried in Studio yet: say so, and ask to hear how it goes. Other engines open `map.glb`.

**Adding features afterwards** (eggs, shops, spawns, portals): `map.json` has each zone's `clear` area, its `rooms` with their `doors` (`gate: true` guards an entrance), the `gates` (`way`: in or out), and every piece with its place. x and z are in sections of 15 studs; the ground is 3 studs up. Put new things in the open ground, clear of doorways and paths.

Keep `Credits.txt` with the files: the textures are CC BY-SA 4.0.
