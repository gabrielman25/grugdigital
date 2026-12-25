// Writes the Roblox files. node export.js outdir recipe.json ...
//   EffectPlayer.lua with the shared defaults filled in, <id>.lua per recipe, <id>.rbxmx per effect
'use strict';
const fs = require('fs'), path = require('path'), F = require('../src/file.js');
const source = fs.readFileSync(path.join(__dirname, '../roblox/EffectPlayer.lua'), 'utf8');
module.exports = { player: () => F.player(source), recipe: F.recipe, rbxmx: r => F.rbxmx(r, source) };
if (require.main === module) {
  const [out, ...f] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'EffectPlayer.lua'), F.player(source));
  for (const x of f) { const r = JSON.parse(fs.readFileSync(x)); fs.writeFileSync(`${out}/${r.id}.lua`, F.recipe(r)); fs.writeFileSync(`${out}/${r.id}.rbxmx`, F.rbxmx(r, source)); }
}
