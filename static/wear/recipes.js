/* What a visitor can pick: the starting shapes made from parts, the parts themselves, and how Shuffle mixes them so that it still looks good.
   A new shape is one line in SHAPES. make: see PLAIN in make.js. c: main, trim, soft (belts, laces, a pattern's third color), metal. may: what Shuffle can swap. */
const GOLD = '#e3b341', SILVER = '#cfd5dd', COPPER = '#c98a3c', STEEL = '#aeb8c6', BROWN = '#5b3422', BLACK = '#23252d', WHITE = '#f6f4ee';
const long = ['long', 'balloon', 'bell'], short = ['none', 'cap', 'short', 'puff', 'elbow'];
export const SHAPES = {
  shirt: {
    tank: ['Tank top', 'Shirts', { sleeve: 'none', neck: 'scoop', extra: ['trim'] }, ['#f28c28', WHITE, BLACK, SILVER], { neck: ['scoop', 'v', 'square'], extra: ['trim', 'stripe'] }],
    crop: ['Crop top', 'Shirts', { sleeve: 'cap', neck: 'square', long: .22 }, ['#ef6f9f', WHITE, '#7a2348', SILVER], { sleeve: short, neck: ['square', 'scoop', 'v', 'boat'], extra: ['trim', 'bow'] }],
    tee: ['Ringer tee', 'Shirts', { sleeve: 'short', extra: ['trim'] }, ['#fff6df', '#d6412f', BLACK, SILVER], { sleeve: ['cap', 'short', 'elbow'], neck: ['crew', 'v', 'boat'], pocket: ['none', 'chest'], extra: ['trim', 'stripe'] }],
    shirt: ['Work shirt', 'Shirts', { sleeve: 'rolled', collar: 'shirt', front: 'buttons', pocket: 'two', mat: 'denim' }, ['#3f6fa3', '#3f6fa3', BROWN, COPPER], { sleeve: ['rolled', 'long', 'short'], mat: ['denim', 'cotton'], pocket: ['none', 'chest', 'two'], extra: ['tie'] }],
    hoodie: ['Zip hoodie', 'Shirts', { sleeve: 'long', collar: 'hood', front: 'zip', pocket: 'slant', wide: .6 }, ['#3a7d5b', WHITE, BLACK, SILVER], { front: ['zip', 'closed'], collar: ['hood', 'hoodup'], pocket: ['slant', 'kangaroo'], extra: ['stripe'] }],
    vest: ['Vest', 'Jackets', { sleeve: 'none', neck: 'v', front: 'buttons', mat: 'quilt' }, ['#55713a', '#2f4022', BROWN, COPPER], { front: ['buttons', 'zip', 'open'], mat: ['quilt', 'leather', 'denim', 'knit'], collar: ['none', 'stand'], pocket: ['slant', 'two', 'none'] }],
    coat: ['Long coat', 'Jackets', { sleeve: 'long', front: 'open', collar: 'lapel', long: .92, pocket: 'slant', extra: ['belt'] }, ['#a9783f', '#7d5428', BROWN, GOLD], { front: ['open', 'double'], collar: ['lapel', 'shawl', 'stand'], mat: ['cotton', 'leather', 'knit'], extra: ['belt'] }],
    captain: ['Captain coat', 'Jackets', { sleeve: 'long', front: 'double', collar: 'stand', long: .8, extra: ['epaulettes', 'trim', 'belt'] }, ['#24386f', '#d8b04a', '#e9e4d6', GOLD], { extra: ['epaulettes', 'trim', 'belt', 'cape', 'sash'] }],
    puffer: ['Puffer', 'Jackets', { sleeve: 'long', chest: 'puffer', front: 'zip', collar: 'stand', armwide: .5 }, ['#2f6fe0', BLACK, WHITE, SILVER], { sleeve: ['long', 'none'], collar: ['stand', 'hood', 'scarf'], mat: ['cotton', 'silk', 'leather'] }],
    robe: ['Wizard robe', 'Dresses', { sleeve: 'kimono', collar: 'hoodup', skirt: 'aline', long: .95, mat: 'velvet', extra: ['sash'] }, ['#2c2a72', '#f2c12e', '#7ad0ff', GOLD], { collar: ['hoodup', 'hood', 'shawl', 'none'], sleeve: ['kimono', 'bell'], mat: ['velvet', 'cotton', 'silk'], extra: ['sash', 'cape', 'trim'] }, 'stars'],
    dress: ['Dress', 'Dresses', { sleeve: 'puff', neck: 'square', skirt: 'full', long: .32, extra: ['bow', 'trim'] }, ['#7fb7ee', WHITE, '#e2557b', SILVER], { sleeve: short, neck: ['square', 'scoop', 'v', 'boat', 'sweetheart'], skirt: ['full', 'aline', 'tiered', 'pleated'], collar: ['none', 'none', 'shirt', 'ruffle'], mat: ['cotton', 'silk', 'velvet'], extra: ['bow', 'trim', 'sash', 'belt'] }],
    sundress: ['Sundress', 'Dresses', { sleeve: 'none', neck: 'sweetheart', skirt: 'tiered', long: .6, extra: ['straps', 'sash'] }, ['#ffe08a', '#ef7f45', '#ffffff', GOLD], { skirt: ['tiered', 'aline', 'full'], extra: ['straps', 'sash', 'trim'], pat: 1 }, 'floral'],
    gown: ['Ball gown', 'Dresses', { sleeve: 'none', neck: 'sweetheart', chest: 'corset', skirt: 'full', long: 1, flare: .85, mat: 'silk', extra: ['bow', 'trim'] }, ['#c2305f', '#f6d7a0', '#5a1030', GOLD], { sleeve: ['none', 'puff', 'cap'], skirt: ['full', 'tiered', 'mermaid'], mat: ['silk', 'velvet', 'sequins'], extra: ['bow', 'trim', 'cape', 'sash'] }],
    party: ['Party dress', 'Dresses', { sleeve: 'none', neck: 'halter', skirt: 'tutu', long: .16, mat: 'sequins', extra: ['sash'] }, ['#8f4fe0', '#ff8ac6', '#ffe28a', SILVER], { neck: ['halter', 'sweetheart', 'scoop'], skirt: ['tutu', 'full', 'straight', 'mermaid'], mat: ['sequins', 'silk'], extra: ['sash', 'bow', 'trim'] }],
    knight: ['Knight armor', 'Armor', { sleeve: 'plate', chest: 'plate', collar: 'gorget', skirt: 'lames', long: .1, mat: 'metal', extra: ['pauldrons', 'belt', 'cape'] }, [STEEL, '#b32638', BROWN, GOLD], { collar: ['gorget', 'none', 'hoodup'], extra: ['pauldrons', 'belt', 'cape', 'spikes', 'sash'], skirt: ['lames', 'none', 'straight'] }],
    mail: ['Chainmail', 'Armor', { sleeve: 'elbow', skirt: 'straight', long: .18, mat: 'chainmail', collar: 'hoodup', extra: ['belt'] }, ['#a4afbd', '#7a1f2b', BROWN, GOLD], { sleeve: ['short', 'elbow', 'long'], collar: ['hoodup', 'gorget', 'none'], extra: ['belt', 'pauldrons', 'cape', 'sash'] }],
    hero: ['Hero suit', 'Armor', { sleeve: 'long', chest: 'muscle', collar: 'stand', armwide: .1, wide: .2, extra: ['cape', 'belt'] }, ['#2456c9', '#d8302f', '#f2c12e', GOLD], { chest: ['muscle', 'plate'], extra: ['cape', 'belt', 'pauldrons', 'trim'], collar: ['stand', 'none', 'hoodup'] }],
    dragon: ['Dragon armor', 'Armor', { sleeve: 'plate', mat: 'scales', skirt: 'lames', long: .2, collar: 'gorget', extra: ['pauldrons', 'spikes', 'belt'] }, ['#2f8f63', '#143c2c', '#3a2320', GOLD], { chest: ['plain', 'plate'], extra: ['pauldrons', 'spikes', 'belt', 'cape'] }],
  },
  pants: {
    jeans: ['Straight jeans', 'Long', { leg: 'straight', mat: 'denim' }, ['#355c8c', WHITE, BROWN, COPPER], { leg: ['straight', 'skinny', 'wide', 'flare'], waist: ['mid', 'high', 'low'], extra: ['belt', 'cuffs', 'chain'] }],
    bells: ['Bell bottoms', 'Long', { leg: 'flare', flare: .85, waist: 'high', mat: 'denim', extra: ['belt'] }, ['#5a7fae', '#f0a13a', BROWN, GOLD], { mat: ['denim', 'velvet', 'cotton', 'silk'], extra: ['belt', 'stripe', 'trim'] }],
    wide: ['Wide leg', 'Long', { leg: 'wide', waist: 'high', wide: .6, flare: .6, pocket: 'slant' }, ['#d8c3a0', '#6b4a2f', BROWN, GOLD], { waist: ['high', 'paper'], mat: ['cotton', 'silk', 'velvet'], extra: ['belt', 'bow', 'stripe'] }],
    skinny: ['Leggings', 'Long', { leg: 'skinny', wide: 0, pocket: 'none', extra: ['stripe'] }, ['#3b2a63', '#ff7ab8', BLACK, SILVER], { mat: ['cotton', 'leather', 'silk', 'scales'], extra: ['stripe', 'knees'] }],
    jogger: ['Track pants', 'Long', { leg: 'jogger', wide: .45, pocket: 'slant', extra: ['stripe'] }, [BLACK, WHITE, '#d6412f', SILVER], { mat: ['cotton', 'velvet', 'knit'], extra: ['stripe', 'trim', 'knees'] }],
    balloon: ['Balloon pants', 'Long', { leg: 'balloon', flare: .7, mat: 'silk', pocket: 'none', extra: ['overskirt'] }, ['#1fa294', '#f2c12e', '#7a1f5c', GOLD], { mat: ['silk', 'velvet', 'cotton'], extra: ['overskirt', 'trim', 'bow'] }],
    cargo: ['Cargo pants', 'Long', { leg: 'wide', wide: .5, flare: .2, pocket: 'slant', extra: ['cargo', 'belt'] }, ['#6d7446', '#3f4528', BROWN, COPPER], { extra: ['cargo', 'belt', 'chain', 'knees', 'cuffs'], mat: ['cotton', 'denim', 'leather'] }],
    overall: ['Braces', 'Long', { leg: 'straight', waist: 'high', extra: ['braces', 'cuffs'] }, ['#8a5a2f', '#d9b98a', BROWN, GOLD], { mat: ['cotton', 'denim', 'knit'], extra: ['braces', 'cuffs', 'belt', 'bow'] }],
    shorts: ['Shorts', 'Shorts', { leg: 'straight', long: .22, wide: .5 }, ['#ef7f45', WHITE, BROWN, COPPER], { leg: ['straight', 'wide'], mat: ['cotton', 'denim'], pocket: ['jeans', 'slant'], extra: ['belt', 'stripe', 'cuffs', 'trim'] }],
    bloomers: ['Bloomers', 'Shorts', { leg: 'balloon', long: .3, flare: .6, waist: 'paper', pocket: 'none', extra: ['trim', 'bow'] }, [WHITE, '#ef8fb4', BROWN, SILVER], { mat: ['cotton', 'silk'], extra: ['trim', 'bow'] }],
    pleats: ['Pleated skirt', 'Skirts', { leg: 'skirt', skirt: 'pleated', long: .25, waist: 'high' }, ['#b3262f', '#1f2a44', WHITE, SILVER], { extra: ['belt', 'bow', 'trim', 'chain'], pat: 1 }, 'plaid'],
    kilt: ['Kilt', 'Skirts', { leg: 'skirt', skirt: 'pleated', long: .4, flare: .35, mat: 'knit', extra: ['belt', 'apron'] }, ['#2d6a4f', '#13294b', '#f2c12e', SILVER], { extra: ['belt', 'apron'], pat: 1 }, 'plaid'],
    circle: ['Circle skirt', 'Skirts', { leg: 'skirt', skirt: 'full', long: .4, waist: 'high', extra: ['bow'] }, ['#f7a6c4', WHITE, '#d6412f', SILVER], { skirt: ['full', 'aline', 'tiered'], mat: ['cotton', 'silk', 'velvet', 'sequins'], extra: ['bow', 'trim', 'belt'] }, 'dots'],
    tutu: ['Tutu', 'Skirts', { leg: 'skirt', skirt: 'tutu', long: .12, flare: .8, mat: 'silk', extra: ['bow'] }, ['#c9a4f5', '#ffffff', '#ff8ac6', SILVER], { mat: ['silk', 'sequins'], extra: ['bow', 'trim'] }],
    maxi: ['Long skirt', 'Skirts', { leg: 'skirt', skirt: 'mermaid', long: 1, waist: 'high', flare: .7, mat: 'velvet', extra: ['trim'] }, ['#7a1f5c', '#f2c12e', BLACK, GOLD], { skirt: ['mermaid', 'aline', 'full', 'tiered', 'straight'], mat: ['velvet', 'silk', 'cotton', 'sequins'], extra: ['trim', 'belt', 'bow'] }],
    greaves: ['Knight legs', 'Armor', { leg: 'plate', mat: 'metal', extra: ['tassets', 'knees', 'belt'] }, [STEEL, '#3a2a2c', BROWN, GOLD], { extra: ['tassets', 'knees', 'belt', 'overskirt', 'chain'] }],
    faulds: ['Armor skirt', 'Armor', { leg: 'skirt', skirt: 'lames', long: .3, mat: 'metal', extra: ['belt'] }, ['#c8a24a', '#7a1f2b', BROWN, SILVER], { extra: ['belt', 'apron', 'chain'] }],
    scale: ['Dragon legs', 'Armor', { leg: 'skinny', wide: .2, mat: 'scales', pocket: 'none', extra: ['knees', 'tassets', 'belt'] }, ['#2f8f63', '#143c2c', '#3a2320', GOLD], { mat: ['scales', 'chainmail'], extra: ['knees', 'tassets', 'belt', 'overskirt'] }],
  },
};
/* the painted garments of the Avatar Maker have no parts to swap: the first part picked turns one into its twin here, in the same colors */
export const TWIN = { TShirt: { sleeve: 'short' }, LongSleeveTee: { sleeve: 'long' }, Polo: { sleeve: 'short', collar: 'shirt', front: 'buttons' }, PlaidShirt: { sleeve: 'long', collar: 'shirt', front: 'buttons', pocket: 'chest' }, Sweater: { sleeve: 'long', mat: 'knit', wide: .5 }, Hoodie: { sleeve: 'long', collar: 'hood', pocket: 'kangaroo', wide: .6 },
  DenimJacket: { sleeve: 'long', collar: 'shirt', front: 'buttons', pocket: 'two', mat: 'denim' }, BomberJacket: { sleeve: 'long', front: 'zip', collar: 'stand', pocket: 'slant', wide: .6, extra: ['trim'] }, VarsityJacket: { sleeve: 'long', front: 'buttons', pocket: 'slant', extra: ['trim'], wide: .55 }, BikerJacket: { sleeve: 'long', front: 'zip', collar: 'lapel', mat: 'leather', extra: ['belt'] }, PufferJacket: { sleeve: 'long', chest: 'puffer', front: 'zip', collar: 'stand', armwide: .5 }, TrackJacket: { sleeve: 'long', front: 'zip', collar: 'stand', extra: ['stripe'] }, Blazer: { sleeve: 'long', front: 'double', collar: 'lapel', pocket: 'chest' },
  Jeans: { mat: 'denim' }, CargoPants: { leg: 'wide', flare: .15, wide: .5, extra: ['cargo'] }, CarpenterPants: { leg: 'wide', flare: .15, wide: .5, mat: 'denim' }, Joggers: { leg: 'jogger', wide: .45, pocket: 'slant' }, Chinos: { pocket: 'slant' }, LeatherPants: { leg: 'skinny', mat: 'leather' }, Shorts: { long: .22, wide: .5 }, SportShorts: { long: .2, wide: .6, leg: 'wide', pocket: 'none', waist: 'paper', extra: ['stripe'] }, Skirt: { leg: 'skirt', skirt: 'aline', long: .3 } };

/* the parts, in the order a visitor sees them. key: what it sets, many: any number at once, slide: the sliders that go with it */
const W = o => Object.entries(o);
export const PARTS = {
  shirt: {
    Sleeves: { key: 'sleeve', of: W({ none: 'None', cap: 'Cap', short: 'Short', elbow: 'Elbow', long: 'Long', rolled: 'Rolled', puff: 'Puff', balloon: 'Balloon', bell: 'Bell', kimono: 'Kimono', plate: 'Armor' }), slide: [['arm', 'Longer', m => m.sleeve !== 'none', 0, 1], ['armwide', 'Wider', m => m.sleeve !== 'none', 0, 1]] },
    Bottom: { key: 'skirt', of: W({ none: 'Shirt', straight: 'Straight', aline: 'A-line', full: 'Full', tiered: 'Tiers', pleated: 'Pleats', mermaid: 'Mermaid', tutu: 'Tutu', lames: 'Armor' }), slide: [['long', 'Length', () => true, 0, 1], ['flare', 'Flare', m => m.skirt !== 'none', 0, 1]] },
    Chest: { key: 'chest', of: W({ plain: 'Plain', corset: 'Corset', puffer: 'Puffer', muscle: 'Muscle', plate: 'Armor' }), slide: [['wide', 'Wider', () => true, 0, 1]] },
    Neck: { key: 'neck', of: W({ crew: 'Round', scoop: 'Scoop', v: 'V-neck', square: 'Square', boat: 'Boat', sweetheart: 'Heart', halter: 'Halter' }) },
    Collar: { key: 'collar', of: W({ none: 'None', shirt: 'Shirt', stand: 'Stand', turtle: 'Turtle', hood: 'Hood down', hoodup: 'Hood up', lapel: 'Lapels', shawl: 'Shawl', ruffle: 'Ruffles', scarf: 'Scarf', gorget: 'Armor' }) },
    Front: { key: 'front', of: W({ closed: 'Plain', buttons: 'Buttons', zip: 'Zip', open: 'Open', double: 'Double', laces: 'Laces' }) },
    Pockets: { key: 'pocket', of: W({ none: 'None', chest: 'One', two: 'Two', kangaroo: 'Pouch', slant: 'Slanted' }) },
    Extras: { key: 'extra', many: true, of: W({ belt: 'Belt', trim: 'Trim', stripe: 'Stripes', straps: 'Straps', sash: 'Sash', bow: 'Bow', cape: 'Cape', tie: 'Tie', pauldrons: 'Pauldrons', spikes: 'Spikes', epaulettes: 'Epaulettes', pouches: 'Pouches' }) },
  },
  pants: {
    Legs: { key: 'leg', of: W({ skinny: 'Skinny', straight: 'Straight', wide: 'Wide', flare: 'Flared', jogger: 'Joggers', balloon: 'Balloon', plate: 'Armor' }), slide: [['long', 'Length', () => true, 0, 1], ['wide', 'Wider', m => m.leg !== 'skirt', 0, 1], ['flare', 'Flare', m => ['wide', 'flare', 'balloon', 'skirt'].includes(m.leg), 0, 1]] },
    Skirts: { key: 'skirt', with: { leg: 'skirt' }, of: W({ straight: 'Straight', aline: 'A-line', full: 'Full', tiered: 'Tiers', pleated: 'Pleats', mermaid: 'Mermaid', tutu: 'Tutu', lames: 'Armor' }), slide: [['long', 'Length', () => true, 0, 1], ['flare', 'Flare', m => m.leg === 'skirt', 0, 1]] },
    Waist: { key: 'waist', of: W({ low: 'Low', mid: 'Middle', high: 'High', paper: 'Gathered' }) },
    Pockets: { key: 'pocket', of: W({ none: 'None', jeans: 'Jeans', slant: 'Slanted' }) },
    Extras: { key: 'extra', many: true, of: W({ belt: 'Belt', trim: 'Trim', stripe: 'Stripes', cuffs: 'Cuffs', cargo: 'Cargo', knees: 'Knee pads', braces: 'Braces', chain: 'Chain', bow: 'Bow', apron: 'Apron', overskirt: 'Overskirt', tassets: 'Tassets' }) },
  },
};
export const CLOTH = { cotton: 'Cotton', denim: 'Denim', knit: 'Knit', leather: 'Leather', silk: 'Silk', velvet: 'Velvet', quilt: 'Quilted', sequins: 'Sequins', metal: 'Metal', chainmail: 'Chainmail', scales: 'Scales' };

/* ---- colors that go together: main, trim, soft ---- */
const SETS = ['#c2305f,#f6d7a0,#5a1030', '#24386f,#e3b341,#f6f4ee', '#1f7a6d,#f6e7c1,#0f3d3a', '#f28c28,#fff3df,#5b2a12', '#7fb7ee,#ffffff,#e2557b', '#8f4fe0,#ffd1ec,#3a1a66', '#23252d,#e8452f,#f6f4ee', '#f6f4ee,#23252d,#b32638', '#ffe08a,#ef7f45,#7a3b16', '#b3262f,#1f2a44,#f6f4ee', '#55713a,#f0e2b6,#2f3a1c', '#ef8fb4,#fff7ef,#9c2f5c', '#2456c9,#f2c12e,#d8302f', '#5a3a28,#e8c79a,#23160f', '#3a7d5b,#f6f4ee,#f2c12e', '#6fd0c5,#ffffff,#f27a5a', '#3b2a63,#7ad0ff,#ff8ac6', '#d8c3a0,#6b4a2f,#a8452e', '#e8452f,#ffd54a,#23252d', '#101114,#8f4fe0,#6fe0d0', '#9fb4c8,#2b3a4d,#f28c28', '#c9a4f5,#ffffff,#6a3fb0'].map(s => s.split(','));
const PLATES = ['#aeb8c6,#b32638,#5b3422,#e3b341', '#3b4150,#8f1f2c,#2a1a14,#d9dee6', '#d9b04a,#24386f,#5b3422,#f6e7b0', '#8c6239,#2f4a3a,#3a2418,#e3b341', '#e4e8ee,#2456c9,#5b3422,#e3b341', '#4b5f7d,#f28c28,#2a1a14,#cfd5dd', '#7a2230,#23252d,#3a1c14,#e3b341', '#2f8f63,#143c2c,#3a2320,#e3b341', '#5a3f7d,#23252d,#2a1a14,#cfd5dd'].map(s => s.split(','));
const DENIM = ['#355c8c', '#4f7fb5', '#23314a', '#8fb0d2', '#3a3d45', '#d9dde2'], METALS = [GOLD, SILVER, COPPER, GOLD, '#2b2d33'], LEATHERS = [BROWN, '#2a1a14', '#8a5a2f', '#23252d'];
const CALM = ['stripes', 'pinstripe', 'plaid', 'checks', 'dots', 'fade'], LOUD = ['camo', 'tie-dye', 'half', 'blocks', 'floral', 'stars', 'zigzag', 'splatter'], HARD = ['metal', 'chainmail', 'scales'];

const KEYS = kind => kind === 'shirt' ? ['t1', 't2', 't3', 't4', 'pat', 'folds'] : ['b1', 'b2', 't3', 't4', 'bpat', 'bfolds'];
export function design(kind, id, make, c, pat = 'plain') { const k = KEYS(kind); return { name: 'Made', p: { make: { kind: kind === 'shirt' ? 'top' : 'bottom', id, extra: [], ...make }, [k[0]]: c[0], [k[1]]: c[1], [k[2]]: c[2], [k[3]]: c[3], [k[4]]: pat, [k[5]]: 1, size: 1, pics: [] } }; }
export const start = (kind, id) => { const [, , make, c, , pat] = SHAPES[kind][id]; return design(kind, id, { ...make, extra: [...(make.extra || [])] }, c, pat); };
export const title = (kind, id) => SHAPES[kind][id]?.[0];
export const group = (kind, id) => SHAPES[kind][id]?.[1];
// a new one of its kind: swap a few parts, move the sizes a little, pick colors that go together
export function shuffle(kind, id, seed) {
  let s = seed >>> 0 || 1; const rnd = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, pick = a => a[Math.floor(rnd() * a.length)];
  const [, , base, , may, pat0] = SHAPES[kind][id], m = { ...base, extra: [...(base.extra || [])], seed: 1 + Math.floor(rnd() * 60) };
  for (const k in may) if (k !== 'extra' && k !== 'pat' && rnd() < .55) m[k] = pick(may[k]);
  if (may.extra) { m.extra = m.extra.filter(() => rnd() < .75); for (const e of may.extra) if (!m.extra.includes(e) && rnd() < .28 && m.extra.length < 4) m.extra.push(e); }
  for (const k of ['long', 'wide', 'armwide', 'flare']) { const v = m[k] ?? { long: kind === 'shirt' ? .58 : .9, wide: .35, armwide: .35, flare: .5 }[k]; m[k] = +Math.min(1, Math.max(0, v + (rnd() - .5) * (k === 'long' ? .18 : .4))).toFixed(2); }
  if (m.neck === 'sweetheart' && m.sleeve === 'none' && !m.extra.includes('straps') && rnd() < .4) m.extra.push('straps'); if (['hoodup', 'gorget'].includes(m.collar)) m.extra = m.extra.filter(e => e !== 'tie'); if (m.extra.includes('sash')) m.extra = m.extra.filter(e => e !== 'belt');
  const hard = HARD.includes(m.mat) || m.chest === 'plate' || m.leg === 'plate'; let c; if (hard) c = [...pick(PLATES)]; else { c = [...pick(SETS), pick(METALS)]; if (m.mat === 'denim') { c[0] = pick(DENIM); c[1] = pick([c[0], WHITE, c[1]]); c[2] = pick(LEATHERS); c[3] = COPPER; } if (m.extra.includes('belt')) c[2] = pick(LEATHERS); if (rnd() < .3) [c[0], c[1]] = [c[1], c[0]]; }
  const pat = hard || ['denim', 'sequins', 'leather', 'quilt'].includes(m.mat) ? 'plain' : pat0 && rnd() < .6 ? pat0 : rnd() < (may.pat ? .8 : .38) ? pick(rnd() < .6 ? CALM : LOUD) : 'plain'; return design(kind, id, m, c, pat);
}
export function twin(kind, name, p) { const k = KEYS(kind), leather = v => v || BROWN; return design(kind, name, { ...TWIN[name], extra: [...(TWIN[name].extra || [])] }, [p[k[0]], p[k[1]] || p[k[0]], leather(p.t3), kind === 'shirt' && p.t4 || SILVER], p[k[4]] || 'plain'); }
