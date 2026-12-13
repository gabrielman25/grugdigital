/* The lobby's accessories (December 2026): hats and face pieces for the blocky and Kenney characters, built from
   boxes the way Minecraft builds everything. Shared by the converter's panel (its tile pictures) and the world
   (lobby.js draws them on the head). A Minecraft skin keeps its own clothes: these are not painted onto a skin.

   Each box: [x0, y0, z0, x1, y1, z1, colour, tile?] in head units: the head is -0.5..0.5 across (x, the character's
   left is +x), 0..1 up (y) and -0.5..0.5 front to back (z, the face is at +z). tile 'wool' (default) is Minecraft's
   white wool tinted with the colour; 'gold' and 'iron' are those blocks. */
window.GRUG_ACC = (() => {
  const box = (x0, y0, z0, x1, y1, z1, c, tile) => [x0, y0, z0, x1, y1, z1, c, tile || 'wool'];
  const cap = (c, d) => [box(-0.54, 0.7, -0.54, 0.54, 1.06, 0.54, c), box(-0.46, 0.7, 0.5, 0.46, 0.78, 0.96, d)];
  const beanie = (c, p) => [box(-0.55, 0.62, -0.55, 0.55, 1.1, 0.55, c), box(-0.55, 0.62, -0.55, 0.55, 0.74, 0.55, p), box(-0.13, 1.1, -0.13, 0.13, 1.32, 0.13, p)];
  const spikes = [[-0.46, -0.46], [0.46, -0.46], [-0.46, 0.46], [0.46, 0.46], [0, 0.48], [0, -0.48], [0.48, 0], [-0.48, 0]];
  return [
    { id: 'cap-red', slot: 'hat', name: 'Red cap', boxes: cap('#d8362f', '#a8231e') },
    { id: 'cap-blue', slot: 'hat', name: 'Blue cap', boxes: cap('#2f6fd8', '#1f4fa8') },
    { id: 'cap-lime', slot: 'hat', name: 'Lime cap', boxes: cap('#8fd43a', '#5fa01e') },
    { id: 'tophat', slot: 'hat', name: 'Top hat', boxes: [box(-0.66, 0.98, -0.66, 0.66, 1.05, 0.66, '#1d1d22'), box(-0.42, 1.05, -0.42, 0.42, 1.68, 0.42, '#1d1d22'), box(-0.43, 1.05, -0.43, 0.43, 1.17, 0.43, '#c8342e')] },
    { id: 'beanie-pink', slot: 'hat', name: 'Pink beanie', boxes: beanie('#f27fb2', '#ffffff') },
    { id: 'beanie-green', slot: 'hat', name: 'Green beanie', boxes: beanie('#3e9b4f', '#f2d24a') },
    { id: 'crown', slot: 'hat', name: 'Crown', boxes: [box(-0.53, 0.95, -0.53, 0.53, 1.14, 0.53, '#ffffff', 'gold')].concat(spikes.map(([x, z]) => box(x - 0.08, 1.14, z - 0.08, x + 0.08, 1.32, z + 0.08, '#ffffff', 'gold'))) },
    { id: 'party', slot: 'hat', name: 'Party hat', boxes: [box(-0.34, 1, -0.34, 0.34, 1.18, 0.34, '#7a4cf0'), box(-0.24, 1.18, -0.24, 0.24, 1.36, 0.24, '#f2d24a'), box(-0.14, 1.36, -0.14, 0.14, 1.54, 0.14, '#7a4cf0'), box(-0.06, 1.54, -0.06, 0.06, 1.66, 0.06, '#ffffff')] },
    { id: 'headphones', slot: 'hat', name: 'Headphones', boxes: [box(-0.6, 1, -0.09, 0.6, 1.1, 0.09, '#26262c'), box(-0.66, 0.3, -0.2, -0.5, 0.7, 0.2, '#26c6da'), box(0.5, 0.3, -0.2, 0.66, 0.7, 0.2, '#26c6da'), box(-0.62, 0.7, -0.06, -0.52, 1.02, 0.06, '#26262c'), box(0.52, 0.7, -0.06, 0.62, 1.02, 0.06, '#26262c')] },
    { id: 'shades', slot: 'face', name: 'Shades', boxes: [box(-0.47, 0.5, 0.5, -0.05, 0.66, 0.57, '#111116'), box(0.05, 0.5, 0.5, 0.47, 0.66, 0.57, '#111116'), box(-0.05, 0.6, 0.5, 0.05, 0.64, 0.56, '#111116'), box(-0.52, 0.6, -0.3, -0.5, 0.64, 0.55, '#111116'), box(0.5, 0.6, -0.3, 0.52, 0.64, 0.55, '#111116')] },
    { id: 'goggles', slot: 'face', name: 'Goggles', boxes: [box(-0.53, 0.5, -0.53, 0.53, 0.62, 0.53, '#3a3a42'), box(-0.42, 0.46, 0.5, -0.06, 0.7, 0.62, '#ffb02e'), box(0.06, 0.46, 0.5, 0.42, 0.7, 0.62, '#ffb02e')] },
    { id: 'mask', slot: 'face', name: 'Hero mask', boxes: [box(-0.5, 0.52, 0.5, 0.5, 0.7, 0.56, '#d8362f'), box(-0.53, 0.58, -0.53, 0.53, 0.64, 0.53, '#d8362f')] },
  ];
})();
