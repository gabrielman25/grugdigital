# Grug block textures

309 Minecraft-style block textures in one sheet, plus three animated strips.

- `blocks.png`: 16 x 20 tiles of 16 x 16 px (256 x 320). Transparent where a block is see-through (glass, leaves, flowers, torches).
- `blocks.json`: every tile's name and its `[col, row]` in the sheet, the size, and the animated strips.
- `water.png`, `lava.png`, `fire.png`: animation frames top to bottom (16 x 16 each); frame times in `blocks.json`. The sheet holds each one's first frame.
- `blocks-preview.png`: every tile, big, with its name and `[col, row]`.

Names follow modern Minecraft where there is one (`oak_planks`, `stone_bricks`, `white_concrete`, `grass_block_top`...).
Blocks with different faces have `_top`, `_side`, `_bottom` (and `_front` for chests, furnaces, pumpkins, crafting tables).
`grass_block_top` and the oak leaves are already tinted green (the plains colours).

## Using it (three.js)

```js
const meta = await (await fetch('blocks.json')).json();
const tex = new THREE.TextureLoader().load('blocks.png');
tex.magFilter = tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false;
function tileUV(name) {   // u0, v0, u1, v1 for a face (flipY on, so v counts from the bottom)
  const [c, r] = meta.tiles[name], C = meta.columns, R = meta.rows;
  return [c / C, 1 - (r + 1) / R, (c + 1) / C, 1 - r / R];
}
```

For a block that repeats over a big face, cut the tile out into its own canvas and use `RepeatWrapping` (a sheet can't
repeat one tile by itself).

## Credit (keep this when you use them)

Textures: **"Pixel Perfection" by XSSheep**, licensed CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/),
adapted for the Blockbase engine (rearranged, redstone and water tinted, chest faces composed) and rearranged again
into this sheet. Share any changes to the textures under the same licence.
