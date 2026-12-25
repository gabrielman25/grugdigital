// The Roblox model file (.rbxmx) as text. Used by the page and by tools/export.js.
// rbxmx(list, player): list of recipes, player: the text of roblox/EffectPlayer.lua. Refuses anything but standard parts.
'use strict';
const core = require('./core.js');
const lua = v => v === null || v === undefined ? 'nil' : typeof v === 'number' ? String(+v.toPrecision(12)) : typeof v === 'string' ? JSON.stringify(v) : typeof v === 'boolean' ? String(v)
  : Array.isArray(v) ? '{' + v.map(lua).join(', ') + '}' : '{ ' + Object.entries(v).filter(([, x]) => x !== null && x !== undefined).map(([k, x]) => `${k} = ${lua(x)}`).join(', ') + ' }';
const SHAPES = ['block', 'ball', 'cylinder', 'wedge', 'corner'], MATS = ['neon', 'plastic'];
const player = source => source.replace('--DEFAULTS--', 'local DEF = ' + lua(core.DEF));
// Only what plays: the preview figure, camera and page settings stay out.
function check(r) { for (const l of r.layers) { const s = l.shape || 'block', m = l.mat || 'neon'; if (!SHAPES.includes(s) || !MATS.includes(m)) throw new Error(`${r.id}: ${s}/${m} is not a standard part`); } return r; }
const recipe = r => `-- ${check(r).name}. ${core.length(r).toFixed(1)} seconds${r.loop ? ', loops' : ''}. Standard parts only.\n-- Made with the effects maker on grugdigital.com${r.code ? `. Its code there: ${r.code}` : ''}\nreturn {\n\tname = ${lua(r.name)}, seed = ${r.seed}, dur = ${r.dur}, speed = ${r.speed || 1}, scale = ${r.scale || 1}, loop = ${!!r.loop},\n\tpal = ${lua(r.pal)},\n\tlayers = {\n${r.layers.map(l => '\t\t' + lua(l) + ',').join('\n')}\n\t},\n}\n`;
const demo = r => `-- Plays the effect in front of the part named Origin. Move or turn Origin and the effect goes with it.
-- To play it when something happens in your game, turn this script off and do the same three steps in a client script of yours.
local model = script.Parent
local EffectPlayer = require(model:WaitForChild("EffectPlayer"))
local recipe = require(model:WaitForChild("Recipe"))
local origin = model:WaitForChild("Origin")
origin.Transparency = 1
${r.loop ? 'EffectPlayer.play(recipe, origin)' : `while origin.Parent do
	EffectPlayer.play(recipe, origin)
	task.wait(recipe.dur / recipe.speed + 0.5)
end`}
`;
const esc = s => s.replace(/[^\x20-\x7e]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cd = s => '<![CDATA[' + s.replace(/]]>/g, ']]]]><![CDATA[>') + ']]>';
function rbxmx(list, source) {
  if (!Array.isArray(list)) list = [list];
  let id = 0; const ref = () => 'FX' + String(++id).padStart(8, '0'), code = player(source);
  const script = (cls, name, src, extra = '') => `<Item class="${cls}" referent="${ref()}"><Properties><string name="Name">${name}</string><ProtectedString name="Source">${cd(src)}</ProtectedString>${extra}</Properties></Item>`;
  // several stand in rows of four, 30 studs apart, so none plays inside another
  const model = (r, i) => `<Item class="Model" referent="${ref()}"><Properties><string name="Name">${esc(r.name)}</string></Properties>
<Item class="Part" referent="${ref()}"><Properties><string name="Name">Origin</string><bool name="Anchored">true</bool><bool name="CanCollide">false</bool><bool name="CanTouch">false</bool><bool name="CanQuery">false</bool><bool name="CastShadow">false</bool><CoordinateFrame name="CFrame"><X>${i % 4 * 30}</X><Y>0</Y><Z>${Math.floor(i / 4) * 30}</Z><R00>1</R00><R01>0</R01><R02>0</R02><R10>0</R10><R11>1</R11><R12>0</R12><R20>0</R20><R21>0</R21><R22>1</R22></CoordinateFrame><Color3uint8 name="Color3uint8">${(0xFF000000 + r.pal[1].reduce((a, v) => a * 256 + Math.round(v * 255), 0))}</Color3uint8><token name="Material">288</token><token name="shape">1</token><Vector3 name="size"><X>2</X><Y>0.2</Y><Z>2</Z></Vector3></Properties></Item>
${script('ModuleScript', 'EffectPlayer', code)}
${script('ModuleScript', 'Recipe', recipe(r))}
${script('Script', 'Play', demo(r), '<token name="RunContext">2</token>')}
</Item>`;
  const items = list.map(model).join('\n');
  return `<roblox version="4">\n<Meta name="ExplicitAutoJoints">true</Meta>\n${list.length > 1 ? `<Item class="Folder" referent="${ref()}"><Properties><string name="Name">My effects</string></Properties>\n${items}\n</Item>` : items}\n</roblox>\n`;
}
// what every script in a file must keep to: nothing from the web, nothing from outside the model
function safe(xml) {
  const bad = [], src = [...xml.matchAll(/<!\[CDATA\[([\s\S]*?)\]\]><\/ProtectedString>/g)].map(m => m[1]);
  for (const s of src) {
    const code = s.replace(/--[^\n]*/g, '');
    for (const w of ['HttpService', 'GetAsync', 'PostAsync', 'RequestAsync', 'http', 'loadstring', 'getfenv', 'setfenv', 'InsertService', 'LoadAsset', 'MarketplaceService', 'TeleportService', 'DataStore', 'rbxasset', 'RemoteEvent', 'FireServer']) if (code.includes(w)) bad.push('uses ' + w);
    for (const m of code.matchAll(/require\s*\(([^\n]*)\)/g)) if (!/^model:WaitForChild\("(EffectPlayer|Recipe)"\)$/.test(m[1])) bad.push('require of ' + m[1]);
    for (const m of code.matchAll(/GetService\(([^)]*)\)/g)) if (m[1] !== '"RunService"') bad.push('service ' + m[1]);
  }
  return { scripts: src.length, bad };
}
// a zip without compression: [[name, text or bytes]] -> bytes
const TABLE = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
function zip(files) {
  const enc = new TextEncoder(), head = [], tail = []; let at = 0;
  const num = L => { const o = []; for (const [v, n] of L) for (let i = 0; i < n; i++) o.push(Math.floor(v / 2 ** (8 * i)) & 255); return Uint8Array.from(o); };
  for (const [name, data] of files) {
    const d = typeof data === 'string' ? enc.encode(data) : data, n = enc.encode(name); let c = -1; for (let i = 0; i < d.length; i++) c = TABLE[(c ^ d[i]) & 255] ^ (c >>> 8);
    const same = [[20, 2], [2048, 2], [0, 2], [0, 2], [23585, 2], [~c >>> 0, 4], [d.length, 4], [d.length, 4], [n.length, 2], [0, 2]];
    head.push(num([[0x04034b50, 4], ...same]), n, d); tail.push(num([[0x02014b50, 4], [20, 2], ...same, [0, 2], [0, 2], [0, 2], [0, 4], [at, 4]]), n); at += 30 + n.length + d.length;
  }
  const size = tail.reduce((s, b) => s + b.length, 0), all = [...head, ...tail, num([[0x06054b50, 4], [0, 2], [0, 2], [files.length, 2], [files.length, 2], [size, 4], [at, 4], [0, 2]])], out = new Uint8Array(at + size + 22);
  let p = 0; for (const b of all) { out.set(b, p); p += b.length; } return out;
}
module.exports = { player, recipe, rbxmx, safe, zip };
