// Checks the exported pets: every .glb through the Khronos glTF validator (and that it has walk + idle), every .fbx and
// .obj through assimp (meshes, and animations for the FBX), every .bbmodel parses with its animations.
//   node verify.mjs OUT/files
import fs from 'fs'; import path from 'path';
import validator from 'gltf-validator';
import assimpjs from 'assimpjs';
const DIR = process.argv[2];
const ajs = await assimpjs();
let bad = 0;
const fail = (f, m) => { bad++; console.log('FAIL', f, m); };
function assimp(files) {
  const list = new ajs.FileList();
  for (const f of files) list.AddFile(path.basename(f), new Uint8Array(fs.readFileSync(f)));
  const r = ajs.ConvertFileList(list, 'assjson');
  if (!r.IsSuccess() || r.FileCount() === 0) return null;
  return JSON.parse(new TextDecoder().decode(r.GetFile(0).GetContent()));
}
for (const f of fs.readdirSync(path.join(DIR, 'glb'))) {
  const r = await validator.validateBytes(new Uint8Array(fs.readFileSync(path.join(DIR, 'glb', f))));
  const g = JSON.parse(Buffer.from(fs.readFileSync(path.join(DIR, 'glb', f))).subarray(20, 20 + fs.readFileSync(path.join(DIR, 'glb', f)).readUInt32LE(12)).toString());
  const names = (g.animations || []).map(a => a.name).join(',');
  if (r.issues.numErrors || names !== 'walk,idle') fail(f, `${r.issues.numErrors} errors ${JSON.stringify(r.issues.messages.slice(0, 3))} anims ${names}`);
  else if (r.issues.numWarnings) console.log('warn', f, r.issues.messages.filter(m => m.severity === 1).slice(0, 2).map(m => m.code).join(','));
}
for (const f of fs.readdirSync(path.join(DIR, 'fbx'))) {
  const j = assimp([path.join(DIR, 'fbx', f)]);
  const n = j && (j.meshes || []).length, a = j && (j.animations || []).map(x => x.name.replace(/^AnimStack::/, '')).join(',');
  if (!j || !n || !/walk/.test(a) || !/idle/.test(a)) fail(f, `meshes ${n} anims ${a}`);
}
for (const kind of ['obj', 'obj-roblox']) for (const d of fs.readdirSync(path.join(DIR, kind))) {
  const j = assimp(fs.readdirSync(path.join(DIR, kind, d)).map(x => path.join(DIR, kind, d, x)));
  if (!j || !(j.meshes || []).length) fail(`${kind}/${d}`, 'no mesh');
}
for (const f of fs.readdirSync(path.join(DIR, 'blockbench'))) {
  const j = JSON.parse(fs.readFileSync(path.join(DIR, 'blockbench', f)));
  if (!j.elements.length || j.animations.map(a => a.name).join(',') !== 'walk,idle') fail(f, 'bbmodel');
}
console.log(bad ? `${bad} problems` : 'all files check out');
