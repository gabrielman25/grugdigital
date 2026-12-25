// Which tab each setting is on. Which of them do something right now, the generator knows itself (useful in gen/spec.js)
const { SPEC } = window.Ranged;
const sizes = ['long', 'barrel', 'size', 'drop', 'mag', 'curve', 'bands', 'barrels', 'rings', 'coils', 'vents', 'spikes', 'leaves', 'flare'];
export const TABS = { Shape: ['form', 'replaces', ...sizes, 'modern', 'twin'], Parts: ['sight', 'muzzle', 'butt', 'gripKind', 'string', 'trinket'], Colors: SPEC.filter(c => c.kind === 'color').map(c => c.id), Shot: ['shot', 'arrow'] };
for (const c of SPEC) if (!Object.values(TABS).some(t => t.includes(c.id))) TABS.Parts.push(c.id);
