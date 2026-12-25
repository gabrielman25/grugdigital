// The paintings of the game, as blank canvases: which there are, how many blocks they take, and the names people know them by. No picture of the game's is used anywhere.
// These are the 26 that can be hung in 1.20.1. since: a later version that brought it (none is offered yet: a pack with one would have to move up to that version, see NEEDS in static/pack-shack/data.js)
/* id: the file's name in textures/painting/. [width, height, name, the title the game gives it] */
export const CANVASES = {
  kebab: [1, 1, 'Kebab', 'Kebab med tre pepperoni'], aztec: [1, 1, 'Aztec', 'de_aztec'], alban: [1, 1, 'Albanian', 'Albanian'], aztec2: [1, 1, 'Aztec 2', 'de_aztec'], bomb: [1, 1, 'Target', 'Target Successfully Bombed'], plant: [1, 1, 'Plant', 'Paradistr\u00e4d'], wasteland: [1, 1, 'Wasteland', 'Wasteland'],
  wanderer: [1, 2, 'Wanderer', 'Wanderer'], graham: [1, 2, 'Graham', 'Graham'],
  pool: [2, 1, 'Pool', 'The Pool'], courbet: [2, 1, 'Courbet', 'Bonjour Monsieur Courbet'], sea: [2, 1, 'Seaside', 'Seaside'], sunset: [2, 1, 'Sunset', 'sunset_dense'], creebet: [2, 1, 'Creebet', 'Creebet'],
  match: [2, 2, 'Match', 'Match'], bust: [2, 2, 'Bust', 'Bust'], stage: [2, 2, 'Stage', 'The stage is set'], void: [2, 2, 'Void', 'The void'], skull_and_roses: [2, 2, 'Roses', 'Skull and Roses'], wither: [2, 2, 'Wither', 'Wither'],
  fighters: [4, 2, 'Fighters', 'Fighters'],
  skeleton: [4, 3, 'Mortal Coil', 'Mortal Coil'], donkey_kong: [4, 3, 'Kong', 'Kong'],
  pointer: [4, 4, 'Pointer', 'Pointer'], pigscene: [4, 4, 'Pigscene', 'Pigscene'], burning_skull: [4, 4, 'Skull', 'Skull On Fire']
};
export const sizeOf = id => CANVASES[id].slice(0, 2), same = id => Object.keys(CANVASES).filter(k => sizeOf(k).join() === sizeOf(id).join());
/* [[width, height, [ids]]], from small to big */
export const SIZES = Object.keys(CANVASES).reduce((L, id) => { const [w, h] = sizeOf(id), g = L.find(o => o[0] === w && o[1] === h); g ? g[2].push(id) : L.push([w, h, [id]]); return L; }, []);
export const DENSITY = [8, 16, 32];
