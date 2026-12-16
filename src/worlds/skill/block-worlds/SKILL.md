---
name: block-worlds
description: Use when asked to make a blocky map, world, zones, level or rooms for a Roblox simulator or other game, in any theme, big or small.
---

# Block Worlds

Makes whole maps of themed zones with one command, using the tool at https://grugdigital.com/agents/worlds/. Never place pieces by hand, read the tool's source or build meshes yourself.

## 1. Get the tool (once a session)

```bash
mkdir -p ~/bw && cd ~/bw && (curl -sfL https://grugdigital.com/agents/worlds/tool.zip -o t.zip || curl -sfL https://raw.githubusercontent.com/gabrielman25/grugdigital/main/agents/worlds/tool.zip -o t.zip) && unzip -qo t.zip
```

If both downloads fail, say which address was refused and stop. Don't rebuild the tool.

## 2. Run one command

| Asked for | Run |
| --- | --- |
| a map of zones | `python3 world.py map "Jungle, Temple, Pirate" --out map` |
| a big map | add `--scale big` (6 zones), `huge` (12) or `massive` (20). Leave the themes out for a mix |
| an obstacle course | `python3 world.py level "Volcano" --out level` |
| a building | `python3 world.py building "Crypt" --size 2-6 --out building` |
| a room | `python3 world.py room Shop --theme Farm --out rooms` (`world.py rooms` lists the blank ones) |
| a whole theme's pieces | `python3 world.py kit "Sakura" --obstacles --out kits` |

Useful: `--zones 8`, `--size 8-12` (side of a zone in 15-stud squares, 2 to 40), `--seed 7`, `--locked`, `--rooms 0..2`, `--props 0..2`, `--name "..."`.

Pick sensible settings and run it; ask only if the theme is missing. Say which themes and size you chose.

## 3. Themes

Dungeon, Temple (desert), House (woods and cosy), Crypt, Sunken (underwater), Palace, Factory, Frost, Jungle, Space (city, sci-fi), Candy, Volcano, Western, Farm, Sakura (Japan), Pirate (beach), Mushroom, Crystal, Haunted, Cloud.

**For a theme that isn't there, write a short spec** so it has things of its own, save it as `themes.json` and add `--spec themes.json`:

```json
{"themes":[{"name":"Bee Hive","like":"Mushroom","colors":["#f2b21b","#c97f12","#ffe08a","#5a3a14"],
 "wall":["yellow_concrete","black_concrete"],"ground":{"g":"grass_block","p":"yellow_concrete_powder","e":"orange_concrete"},
 "pieces":[{"name":"Honey Pot","kind":"prop","legend":{"o":"orange_terracotta","y":"yellow_concrete","s":"yellow_concrete:slab"},
  "layers":["ooo/ooo/ooo","ooo/oyo/ooo",".../.s./..."]}]}]}
```

- `like`: the built-in theme with the closest shapes. `rooms`, `furnish`, `scenery` can each borrow from another one (`"scenery":["Space","Candy"]`).
- `pieces`: 2 to 4 things that say what the theme is: one `landmark` (10 x 10 blocks, up to 16 layers) and a few `prop`s (up to 5 x 5). Layers go from the bottom up; rows go back to front, split by `/`; `.` is empty.
- `python3 world.py blocks yellow` finds block names. `python3 world.py check themes.json --out look` draws the pieces: look at that picture once and fix what doesn't read.

More (all spec keys, room plans, materials): `GUIDE.md` in the same folder. Open it only if you need it.

## 4. Check and hand over

Look at `top.png` once. To change the layout, run again with another `--seed`.

Send `Preview.html` first (the map in 3D), then a zip of the folder. For Roblox, give these steps:

1. Studio > File > Import each `.glb` in `kits`, scale unit Stud, and put the imported models in ServerStorage.
2. Paste `Build in Studio.luau` into the Command Bar. For a level, also keep it as a Script in ServerScriptService so the platforms and hazards move.
3. If pieces face the wrong way, set `TURN = 180` at the top and run it again. Set CollisionFidelity to PreciseConvexDecomposition on rooms with doorways.

Other engines open `map.glb`. Keep `Credits.txt` with the files: the textures are CC BY-SA 4.0.
