/* The papercraft part of the skin converter: the answer to the short question, and at Finish the PDF with a small picture of the folded figure. Built into skins/kit/papercraft-finish.js as window.GrugPapercraft.
   Nothing is sent anywhere. It reads the character ('grug.myskin.v1') and what they made on the way ('grug.packshack.v1') and writes neither. The answer lies in 'grug.papercraft.v1', beside the paper size.

   GrugPapercraft.answer()          true, false, or null when they were not asked yet
   GrugPapercraft.answer(true)      keeps it. null forgets it
   GrugPapercraft.ask(done)         a ready-made question to put on the page: their own figure in paper, Yes and No. done(true or false) after the press; the answer is kept already
   await GrugPapercraft.make(o)     null without a character, else { picture, name, pages, holds, pdf() }: picture is a canvas with a see-through background, pdf() gives a Blob
        o: { skin: { pixels, width, height, slim } instead of the kept one, pose, base, paper, width, height }. All of it can be left out
   await GrugPapercraft.save(made)  the download, 'saved', 'no' or 'cannot' */
import { model, file, sheets } from './sheets.js'; import { figure2d } from './figure2d.js'; import { kept } from './skins.js'; import { save as give } from './save.js'; import * as T from './things.js';
const KEY = 'grug.papercraft.v1', LETTER = /-(US|CA|MX|PH|CL|CO|VE|GT|CR|PA|DO|PR|SV|HN|NI)\b/i, canvas = (w = 1, h = 1) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
let mine = {};   // without storage: at least until the page is closed
const read = () => { try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object' && !Array.isArray(o)) return o; } catch { } return mine; }, write = o => { mine = o; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch { } };
export function answer(v) { const o = { ...read() }; if (v === undefined) return typeof o.want === 'boolean' ? o.want : null; if (v === null) delete o.want; else o.want = !!v; write(o); return v === null ? null : !!v; }
// what they made on the way: the newest tool in the right hand, the shield in the left one. The makers load only when there is something
async function made() { if (!T.waiting().length) return {}; try { await T.makers(); const L = T.own(), t = L.filter(x => !x.shield).pop(), s = L.find(x => x.shield); return { R: t?.flat, L: s?.flat }; } catch (e) { console.error(e); return {}; } }
export async function make({ skin, pose, base = 'grass', paper, width = 320, height = 400 } = {}) {
  const k = skin || await kept(); if (!k) return null; const hold = await made(), p = read().paper; paper ||= p === 'a4' || p === 'letter' ? p : LETTER.test(navigator.language || '') ? 'letter' : 'a4';
  const input = { pixels: k.pixels, width: k.width, height: k.height, slim: k.slim, pose: pose || (hold.R ? 'point' : hold.L ? 'stand' : 'wave'), base, hold, paper }; let m; try { m = model(input); } catch (e) { if (!e?.code) console.error(e); return null; }   // not a skin
  const picture = canvas(width, height); figure2d(picture.getContext('2d'), width, height, m, sheets(m, canvas, Math.min(5, Math.max(2, height / 110)))); let pdf; return { picture, name: 'my-character-papercraft.pdf', pages: m.pages.length, holds: { right: !!hold.R, left: !!hold.L }, pdf: () => pdf ||= file(input).then(b => new Blob([b], { type: 'application/pdf' })) };
}
export const save = async m => give(m.name, await m.pdf());
export function ask(done = () => { }) {
  const el = (t, c, ...k) => { const e = document.createElement(t); if (c) e.className = c; e.append(...k); return e; }, say = v => { answer(v); done(v); }, btn = (w, v, c) => { const b = el('button', 'g-btn g-btn--lg ' + c, w); b.type = 'button'; b.addEventListener('click', () => say(v)); return b; };
  const pic = el('div', 'gp-pic'), box = el('div', 'gp-ask', pic, el('h2', 'gp-q', 'Want your character in paper too?'), el('div', 'gp-row', btn('Yes', true, 'g-btn--primary'), btn('No', false, 'g-btn--outline'))); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Paper figure'); pic.style.cssText = 'aspect-ratio:4/5;height:min(40vh,20rem);margin:0 auto'; box.style.cssText = 'text-align:center'; box.lastChild.style.cssText = 'display:flex;gap:.6rem;justify-content:center';
  make({ width: 480, height: 600 }).then(m => { if (m) { m.picture.style.cssText = 'width:100%;height:100%'; m.picture.setAttribute('role', 'img'); m.picture.setAttribute('aria-label', 'Your character, folded in paper'); pic.append(m.picture); } }); return box;
}
