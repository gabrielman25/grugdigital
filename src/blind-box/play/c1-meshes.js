const STALL_COLS = [['#4FD8C4', '#1F1A17'], ['#FF8FC2', '#1F1A17'], ['#6C00FF', '#FFFFFF'], ['#2F4BE0', '#FFFFFF']];   // My Stall's four tables
function makeMeshes() {
  let g = geo(); cuboid(g, BOX.w, BOX.h, BOX.w, 0, UV.side, UV.bot, UV.bot); G.body = toMesh(g);
  g = geo(); cuboid(g, BOX.lw, BOX.lid, BOX.lw, 0, UV.lid, UV.top, UV.lid); G.lid = toMesh(g);
  g = geo(); coinGeo(g, 0.13, 0.035); G.coin = toMesh(g);
  g = geo(); octa(g, 0, 0, 0, 0.17, 0.26, 0.17); G.gem = toMesh(g);
  g = geo(); octa(g, 0, 0, 0, 0.42, 0.09, 0.09); octa(g, 0, 0, 0, 0.09, 0.42, 0.09); octa(g, 0, 0, 0, 0.09, 0.09, 0.42); octa(g, 0, 0, 0, 0.2, 0.2, 0.2); G.spike = toMesh(g);
  g = geo(); quadF(g, [-0.5, -0.25, 0], [0.5, -0.25, 0], [0.5, 0.25, 0], [-0.5, 0.25, 0], [0, 0, 1], [0, 0, 1, 1]); G.quad = toMesh(g);
  g = geo(); quadF(g, [-0.5, -0.5, 0], [0.5, -0.5, 0], [0.5, 0.5, 0], [-0.5, 0.5, 0], [0, 0, 1], [0, 0, 1, 1]); G.sq = toMesh(g);   // a square card (the locked shelves)
  g = geo(); quadF(g, [-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, 0.5], [0, 1, 0], [0, 0, 1, 1]); G.flat = toMesh(g);   // lying flat, facing up
  const white = cnv(4, 4), wx = white.getContext('2d'); wx.fillStyle = '#fff'; wx.fillRect(0, 0, 4, 4); G.white = LOBBY.texture(white, true);
  paint();
}
function paint() {   // the pictures that need Fredoka (drawn again once the font has loaded)
  G.stall = STALL_COLS.map(c => LOBBY.texture(boxArt(c[0], c[1], '?'), true));
  G.posters = { shop: LOBBY.texture(poster('Box Shop', '#9BE338', '#1F1A17', 'shop'), true), town: BB.TOWN.posters.map(p => LOBBY.texture(poster(p[0], p[1], '#1F1A17', p[2]), true)) };   // the town's own signs (data.js)
  G.boxTex = new Map(); G.lock = null; G.lockKey = '';
}
// a sign, 512 x 256: a flat colour card, the kit's faint pixel pattern, an icon on a white sticker, the name in Fredoka
function poster(text, bg, fg, icon) {
  const c = cnv(512, 256), x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, 512, 256);
  x.globalAlpha = 0.07; x.fillStyle = fg; for (let j = 0; j < 16; j++) for (let i = 0; i < 32; i++) if ((i + j) % 3 === 0) x.fillRect(i * 16 + 4, j * 16 + 4, 6, 6); x.globalAlpha = 1;
  x.save(); x.translate(92, 128); x.rotate(-4 * PI / 180); x.fillStyle = '#ffffff'; rrect(x, -54, -54, 108, 108, 14); x.fill(); const im = iconImg(icon, '#1F1A17'); if (im.complete) x.drawImage(im, -36, -36, 72, 72); x.restore();
  x.fillStyle = fg; x.textAlign = 'left'; x.textBaseline = 'middle'; let fs = 92; x.font = `700 ${fs}px Fredoka, ui-rounded, sans-serif`; while (x.measureText(text).width > 320 && fs > 40) { fs -= 4; x.font = `700 ${fs}px Fredoka, ui-rounded, sans-serif`; }
  x.fillText(text, 172, 132); return c;
}
// a shop box's picture, from its seed's colours and icon
function boxTexOf(box) { let t = G.boxTex.get(box.id); if (!t) { t = LOBBY.texture(boxPic(box, 256), true); G.boxTex.set(box.id, t); } return t; }
function boxPic(box, n) {
  const c = boxArt(box.cols[0], lum(box.cols[0]) > 0.55 ? '#1F1A17' : '#FFFFFF', null, box.cols[2] || box.cols[1]), x = c.getContext('2d'), im = iconImg(box.icon, '#1F1A17');
  for (const [cx, cy, s] of [[64, 66, 60], [192, 64, 44]]) { x.save(); x.translate(cx, cy); x.rotate(-4 * PI / 180); x.fillStyle = '#ffffff'; rrect(x, -s / 2, -s / 2, s, s, s * 0.16); x.fill(); if (im.complete) x.drawImage(im, -s * 0.33, -s * 0.33, s * 0.66, s * 0.66); x.restore(); }
  return c;
}
const lum = h => { const n = parseInt(h.slice(1), 16); return (0.3 * (n >> 16 & 255) + 0.55 * (n >> 8 & 255) + 0.15 * (n & 255)) / 255; };
// the same box drawn flat for the shop's cards: a box in three-quarter view
function boxCard(box, w) {
  const c = cnv(w, w), x = c.getContext('2d'), s = w / 200, side = box.cols[0], top = shade(box.cols[0], 0.25), dark = shade(box.cols[0], -0.22), rib = box.cols[1];
  x.scale(s, s); x.lineJoin = 'round';
  const poly = (pts, f) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.fillStyle = f; x.fill(); };
  poly([[100, 40], [176, 74], [100, 108], [24, 74]], top); poly([[24, 74], [100, 108], [100, 188], [24, 154]], side); poly([[176, 74], [100, 108], [100, 188], [176, 154]], dark);
  poly([[62, 57], [138, 91], [138, 99], [62, 65]], rib); poly([[138, 57], [62, 91], [62, 99], [138, 65]], rib);   // the ribbon on the lid
  poly([[58, 89], [70, 94], [70, 174], [58, 169]], rib); poly([[130, 94], [142, 89], [142, 169], [130, 174]], rib);
  x.save(); x.translate(64, 136); x.transform(1, 0.45, 0, 1, 0, 0); x.rotate(-4 * PI / 180); x.fillStyle = '#fff'; rrect(x, -20, -20, 40, 40, 7); x.fill(); const im = iconImg(box.icon, '#1F1A17'); if (im.complete) x.drawImage(im, -13, -13, 26, 26); x.restore();
  return c;
}

// the card on a locked shelf: dark, a lock, and the price if it is the next one to open
function lockPic(price) {
  const c = cnv(256, 256), x = c.getContext('2d'); x.fillStyle = '#1F1A17'; rrect(x, 8, 8, 240, 240, 36); x.fill();
  const im = iconImg('lock', '#FFFFFF'); if (im.complete) x.drawImage(im, 78, price ? 30 : 58, 100, 100);
  if (price) { x.fillStyle = '#FFC833'; rrect(x, 30, 150, 196, 76, 38); x.fill(); x.fillStyle = '#1F1A17'; x.font = '700 50px Fredoka, ui-rounded, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(price.toLocaleString(), 128, 190); }
  return c;
}
