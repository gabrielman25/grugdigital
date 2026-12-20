  /* Blind Box Simulator (src/blind-box/bloom.js): the brand kit's colours as blocks, on the ids of blocks this game never places (ores and the like). Not iron_ore, coal_ore or diamond_ore: the template
     reuses those ids for pastel_books, cliff and mossy_cliff.
     bb_: the pack's concrete tile in a brand colour, for walls and plinths. sg_: the pack's wool, bright by itself (like the signs), for lit panels. */
  { const SPARE = ['gold_ore', 'sponge', 'emerald_block', 'note_block', 'redstone_ore', 'tnt', 'netherrack', 'soul_sand', 'end_stone', 'end_stone_bricks', 'purpur_block', 'purpur_pillar', 'prismarine', 'prismarine_bricks', 'dark_prismarine', 'obsidian'].map(k => ID_OF[k]);
    let n = 0; const next = () => { const id = SPARE[n++]; if (id === undefined) throw new Error('no spare block id'); return id; };
    for (const [key, hex] of [['teal', '#4FD8C4'], ['pink', '#FF8FC2'], ['purple', '#6C00FF'], ['blue', '#2F4BE0'], ['yellow', '#FFC833'], ['orange', '#EF5023'], ['ink', '#1F1A17'], ['paper', '#EFEFEF']]) tint(next(), 'bb_' + key, 'concrete', hex);
    for (const [key, hex] of [['teal', '#4FD8C4'], ['pink', '#FF8FC2'], ['purple', '#8F4DFF'], ['blue', '#4A66F0'], ['yellow', '#FFC833'], ['lime', '#9BE338'], ['white', '#FFFFFF'], ['orange', '#EF5023']]) add(next(), 'sg_' + key, { tex: TL.fabric, tint3: hex, self: true, snd: 'cloth' }); }
