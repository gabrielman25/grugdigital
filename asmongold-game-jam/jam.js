// The jam kit's page: one claim address for every button, the bar that keeps it in view, the rows that slide with the page,
// the moving hoard, and what the page says once the kit has ended.
(() => {
  const $ = (s) => document.querySelector(s), all = (s) => [...document.querySelectorAll(s)];
  const claim = $('#claim'), bar = $('.jk-bar'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  const past = (k) => Date.now() >= Date.parse(document.body.dataset[k]), over = () => past('ends');

  const sale = $('#packs-sale').href;
  for (const a of all('[data-claim]')) { a.href = claim.href; a.rel = 'noopener'; }
  for (const a of all('[data-pack]')) { a.href = sale; a.rel = 'noopener'; }

  function end() {
    document.body.classList.add('is-over');
    for (const a of all('[data-claim]')) a.removeAttribute('href');
    for (const s of ['#claim', '.jk-until', '.jk-price']) $(s).hidden = true;
    $('.jk-over').hidden = false;
    bar.hidden = true;
  }
  const packs = () => { if (past('packsEnd')) $('#packs').hidden = true; };
  packs(); setInterval(packs, 60000);
  if (over()) end();
  else setInterval(() => over() && !bar.hidden && end(), 60000);

  // the bar comes in when the big button has left the screen
  new IntersectionObserver(([e]) => {
    const on = !e.isIntersecting;
    bar.classList.toggle('on', on);
    bar.inert = !on;
  }).observe(claim);

  // the rows of models move only when the page does
  const rows = all('.jk-wall>div');
  let due = 0;
  const slide = () => {
    due = 0;
    const r = $('.jk-wall').getBoundingClientRect(), h = innerHeight;
    if (r.bottom < -50 || r.top > h + 50) return;
    const k = (h - r.top) / (h + r.height);
    rows.forEach((row, i) => { row.style.transform = `translate3d(${(i % 2 ? -1 : 1) * (k - .5) * 420}px,0,0)`; });
  };
  const ask = () => { due ||= requestAnimationFrame(slide); };
  if (!calm.matches) { addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); slide(); }

  // the hoard turns slowly; the still picture stays for phones, saved data and visitors who ask for less motion
  const v = $('video.jk-hoard');
  if (!calm.matches && !navigator.connection?.saveData && matchMedia('(min-width:761px)').matches) {
    v.src = v.dataset.src;
    v.addEventListener('playing', () => { v.hidden = false; }, { once: true });
    new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }).observe($('.jk-hero'));
  }

  $('#copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('#credit').textContent); GRUG.said('Copied'); }
    catch { getSelection().selectAllChildren($('#credit')); GRUG.said('Selected'); }
  });
})();
