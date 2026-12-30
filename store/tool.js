/* A tool's page in the store: the pictures (sideways, and the full-size viewer) and the install button's states. The Avatar Maker's page, with its words in the HTML
   (src/phone/tools.py) and the installing in /static/grug/app-install.js (window.GrugApp). */
(function () {
  var $ = function (id) { return document.getElementById(id); }, html = document.documentElement, A = window.GrugApp, T = A && A.tool;
  /* ---------- the pictures ---------- */
  var row = $('shots'), cards = [].slice.call(row.children), V = $('viewer'), VR = $('v-row'), VD = $('v-dots'), back = null;
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { root: row, threshold: .35 }); cards.forEach(function (c) { io.observe(c); }); }
  else cards.forEach(function (c) { c.classList.add('is-in'); });
  var atCard = function () { var x = row.scrollLeft, best = 0; cards.forEach(function (c, k) { if (Math.abs(c.offsetLeft - row.offsetLeft - x) < Math.abs(cards[best].offsetLeft - row.offsetLeft - x)) best = k; }); return best; };
  var ends = function () { document.querySelector('.shots-btn.prev').disabled = row.scrollLeft < 4; document.querySelector('.shots-btn.next').disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 4; };
  document.querySelectorAll('.shots-btn').forEach(function (b) { b.addEventListener('click', function () { var k = Math.max(0, Math.min(cards.length - 1, atCard() + (b.classList.contains('next') ? 1 : -1))); row.scrollTo({ left: cards[k].offsetLeft - row.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft), behavior: 'smooth' }); }); });
  row.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); setTimeout(ends, 50);
  cards.forEach(function (c, i) {
    var v = c.cloneNode(true); v.classList.add('is-in'); v.removeAttribute('tabindex'); v.removeAttribute('role'); v.removeAttribute('aria-label'); VR.appendChild(v); VD.appendChild(document.createElement('i'));
    c.addEventListener('click', function () { openViewer(i); }); c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openViewer(i); } });
  });
  var vAt = function () { var mid = VR.scrollLeft + VR.clientWidth / 2, best = 0, bd = 1e9; [].forEach.call(VR.children, function (c, k) { var d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = k; } }); return best; };
  var vShow = function () { var k = vAt(); [].forEach.call(VD.children, function (d, j) { d.classList.toggle('on', j === k); }); [].forEach.call(VR.children, function (c, j) { c.classList.toggle('on', j === k); }); $('v-prev').disabled = k === 0; $('v-next').disabled = k === cards.length - 1; };
  var vGo = function (k, smooth) { var c = VR.children[k]; if (c) VR.scrollTo({ left: c.offsetLeft - (VR.clientWidth - c.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' }); };
  function openViewer(i) { back = document.activeElement; V.hidden = false; html.classList.add('v-open'); requestAnimationFrame(function () { vGo(i, false); vShow(); $('v-close').focus(); }); }
  function closeViewer() { V.hidden = true; html.classList.remove('v-open'); if (back && back.focus) back.focus(); }
  $('v-close').addEventListener('click', closeViewer); $('v-prev').addEventListener('click', function () { vGo(vAt() - 1, true); }); $('v-next').addEventListener('click', function () { vGo(vAt() + 1, true); });
  VR.addEventListener('scroll', vShow, { passive: true });
  var drag = null, dragged = false;
  V.addEventListener('click', function (e) { if (dragged) { dragged = false; return; } var c = e.target.closest('.v-row .shot'); if (c && !c.classList.contains('on')) return vGo([].indexOf.call(VR.children, c), true); if (e.target === V || e.target === VR) closeViewer(); });
  VR.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button !== 0) return; drag = { x: e.clientX, left: VR.scrollLeft, k: vAt() }; dragged = false; });
  addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x; if (Math.abs(dx) > 6) { dragged = true; VR.classList.add('dragging'); } if (dragged) VR.scrollLeft = drag.left - dx; });
  addEventListener('pointerup', function (e) { if (!drag) return; var dx = e.clientX - drag.x, k = drag.k; drag = null; VR.classList.remove('dragging'); if (dragged) vGo(Math.abs(dx) > 60 ? k + (dx < 0 ? 1 : -1) : k, true); });
  addEventListener('keydown', function (e) { if (V.hidden) return; if (e.key === 'Escape') closeViewer(); else if (e.key === 'ArrowRight') vGo(vAt() + 1, true); else if (e.key === 'ArrowLeft') vGo(vAt() - 1, true); });

  /* one matching offer, last on the page */
  if (document.querySelector('[data-offers]')) { var l = document.createElement('link'), o = document.createElement('script'); l.rel = 'stylesheet'; l.href = '/static/grug/offers.css'; o.src = '/static/grug/offers.js'; document.head.append(l, o); }

  /* ---------- installing: one of these shows ---------- */
  if (!A) { $('s-full').hidden = false; $('demo').hidden = true; return; }
  function popup(title, body) { $('pop-title').textContent = title; $('pop-body').innerHTML = body; $('pop').showModal(); }
  $('pop-ok').addEventListener('click', function () { $('pop').close(); }); $('pop').addEventListener('click', function (e) { if (e.target === this) this.close(); });
  if (!A.android && !A.ios) { document.querySelector('#s-install .note').textContent = 'Already installed? Open ' + T.name + ' from your apps.'; }
  function draw() {
    var s = A.full() ? 's-full' : A.ios ? 's-ios' : A.can ? 's-install' : 's-blocked';
    ['s-full', 's-ios', 's-install', 's-blocked'].forEach(function (id) { $(id).hidden = id !== s; }); $('demo').hidden = s === 's-full';
  }
  $('install').addEventListener('click', function () { if (!A.install()) popup('Install ' + T.name, 'Open your browser’s menu <b>&#8942;</b>, then choose <b>Install app</b>. Already installed? Open it from your ' + (A.android ? 'home screen.' : 'apps.')); });
  if (A.android) { $('open-chrome').hidden = false; $('open-chrome').href = 'intent://' + location.href.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;end'; $('get-chrome').classList.remove('g-btn--primary'); }
  $('copy').addEventListener('click', function () { var l = this.querySelector('span'); navigator.clipboard.writeText(location.href).then(function () { l.textContent = 'Copied'; }, function () {}); });
  addEventListener('grugapp', draw); draw();
})();
