/* The VTuber & 3D Character Maker's own layer over the new body's editor (/character/vtuber/): the Styles tab and the
   three model buttons (.glb for games and 3D projects, .tuber for GrugTuber, Go live). Read character/vtuber/README.md. */
import { startStyles } from './styles.js';
import { makeTuber, makeGLB, sendToGrugTuber } from './tuber.js';

const $ = s => document.querySelector(s);
const toast = (m, ms) => { try { GRUG.toast(m, ms || 2600); } catch (e) { console.log(m); } };
const fileName = (n, ext = '.tuber') => (String(n || 'My character').replace(/[^\p{L}\p{N} ._-]+/gu, ' ').replace(/\s+/g, ' ').trim() || 'My character') + ext;

const ready = startStyles().catch(e => { console.error('styles', e); toast('The styles did not load'); });

// a small card while the model is made (a few seconds: faces, two clips, the file)
function busyCard() {
  const c = document.createElement('div'); c.className = 'wb-loader oc-busy'; c.setAttribute('role', 'status');
  c.innerHTML = '<div class="wb-loader-card"><span class="wb-loader-logo" data-g-logo="tile"></span><b>Making her 3D model</b><div class="wb-loader-bar"><i></i></div><span class="oc-step">Starting…</span></div>';
  document.body.append(c); if (window.GRUG && GRUG.hydrate) GRUG.hydrate(c);
  return { step: (t, f) => { c.querySelector('.oc-step').textContent = t; c.querySelector('.wb-loader-bar i').style.width = Math.round(f * 100) + '%'; }, done: () => c.remove() };
}
let making = false;
async function build(make = makeTuber) {
  await ready;
  const name = (window.__oc && window.__oc.lastLook) || 'My character', card = busyCard();
  try { const blob = await make({ name, onStep: card.step }); return { blob, name }; }
  finally { card.done(); }
}
const download = (blob, n) => { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = n; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 10000); };
$('#glbSave').onclick = async () => {
  if (making) return; making = true;
  try { const { blob, name } = await build(makeGLB), n = fileName(name, '.glb'); download(blob, n); toast('Saved ' + n + ': rigged, with 11 animations'); }
  catch (e) { console.error(e); toast("Couldn't make the .glb: " + String(e.message || e).slice(0, 80)); }
  making = false;
};
$('#tuberSave').onclick = async () => {
  if (making) return; making = true;
  try {
    const { blob, name } = await build(), n = fileName(name);
    download(blob, n);
    toast('Saved ' + n + ': open it in GrugTuber');
  } catch (e) { console.error(e); toast("Couldn't make the .tuber: " + String(e.message || e).slice(0, 80)); }
  making = false;
};
$('#tuberLive').onclick = async () => {
  if (making) return; making = true;
  const w = window.open('', '_blank');   // opened now, while the click still counts, and pointed at GrugTuber once she is ready
  try {
    const { blob, name } = await build();
    await sendToGrugTuber(blob, name);
    const url = '/grugtuber/app?from=vtuber';
    if (w) w.location.href = url; else location.href = url;
  } catch (e) { console.error(e); if (w) w.close(); toast("Couldn't make the model: " + String(e.message || e).slice(0, 80)); }
  making = false;
};
window.GrugVTuber = { make: name => makeTuber({ name }), glb: name => makeGLB({ name }), ready };   // for tests and agents: resolve to the file's Blob
