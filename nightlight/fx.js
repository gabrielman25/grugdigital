/* fx.js - "Cool JavaScript Effects!!" v2.1 - free to use, link back please :)
   Usage (all optional):
     <body data-trail="*+."  data-trail-color="#ff0,#f0f"> cursor trail
     <body data-snow=".*"    data-snow-color="#ffc">        falling stuff
     <body data-status="scrolling status bar text">          fake status bar
     <span class="rainbow">text</span>   <span class="wave">text</span>
     <span class="typewriter">text</span>
     <span class="odometer" data-to="008192">000000</span>
     <pre class="fx-anim" data-ms="150">frame1@@frame2@@frame3</pre>
     <span class="fx-midi" data-name="GLOWWORM.MID" data-notes="E5 G5 A5 -"></span>
*/
{
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = document.createElement('style');
  css.textContent =
    'blink{animation:fxb 1s steps(1) infinite}@keyframes fxb{50%{visibility:hidden}}' +
    '.fx-dot{position:fixed;pointer-events:none;z-index:9999;font:bold 14px "Courier New",monospace;transition:transform .9s linear,opacity .9s linear;text-shadow:0 0 4px currentColor}' +
    '.fx-snow{position:fixed;top:-20px;pointer-events:none;z-index:9998;font:13px "Courier New",monospace;animation:fxfall linear forwards}' +
    '@keyframes fxfall{to{transform:translateY(112vh) translateX(30px)}}' +
    '#fx-status{position:fixed;left:0;right:0;bottom:0;height:20px;background:#c0c0c0;border-top:2px solid #fff;box-shadow:0 -1px 0 #808080;font:11px Tahoma,Arial,sans-serif;color:#000;z-index:9997;display:flex;align-items:center;overflow:hidden;white-space:nowrap}' +
    '#fx-status b{flex:none;padding:0 6px;border-right:1px solid #808080;font-weight:normal}' +
    '#fx-status span{display:inline-block;padding-left:100%;animation:fxst 24s linear infinite}' +
    '@keyframes fxst{to{transform:translateX(-100%)}}' +
    'body.fx-has-status{padding-bottom:26px}' +
    '.rainbow span{animation:fxrb 1.8s linear infinite}' +
    '@keyframes fxrb{0%{color:#f33}16%{color:#f93}33%{color:#ff3}50%{color:#3f3}66%{color:#3ff}83%{color:#99f}100%{color:#f3f}}' +
    '.wave span{display:inline-block;animation:fxw 1.1s ease-in-out infinite}@keyframes fxw{50%{transform:translateY(-5px)}}' +
    '.typewriter:after{content:"_";animation:fxb 1s steps(1) infinite}' +
    '.fx-midi{display:inline-flex;align-items:center;gap:6px;background:#c0c0c0;border:2px outset #fff;padding:2px 6px;font:11px Tahoma,Arial;color:#000;vertical-align:middle}' +
    '.fx-midi button{font:11px Tahoma,Arial;min-width:28px;min-height:22px;background:#c0c0c0;border:2px outset #fff;cursor:pointer;color:#000}' +
    '.fx-midi button:active{border-style:inset}.fx-midi i{font-style:normal;background:#000;color:#0f0;padding:1px 5px;font-family:"Courier New",monospace}';
  document.head.appendChild(css);

  const body = document.body;

  /* split text into letters for rainbow / wave */
  for (const el of document.querySelectorAll('.rainbow, .wave')) {
    const t = el.textContent; el.textContent = '';
    [...t].forEach((ch, i) => {
      const s = document.createElement('span');
      s.textContent = ch === ' ' ? '\u00a0' : ch;
      s.style.animationDelay = (i * -0.09) + 's';
      el.appendChild(s);
    });
  }

  /* typewriter */
  for (const el of document.querySelectorAll('.typewriter')) {
    if (reduce) continue;
    const t = el.textContent; el.textContent = ''; let i = 0;
    const tick = () => { el.textContent = t.slice(0, ++i); if (i < t.length) setTimeout(tick, 45 + Math.random() * 70); };
    setTimeout(tick, 600);
  }

  /* odometer hit counter */
  for (const el of document.querySelectorAll('.odometer')) {
    const to = el.dataset.to || el.textContent; const n = parseInt(to, 10) || 0; const w = to.length;
    if (reduce) { el.textContent = to; continue; }
    let v = 0; const step = Math.max(1, Math.round(n / 60));
    const run = setInterval(() => { v = Math.min(n, v + step); el.textContent = String(v).padStart(w, '0'); if (v >= n) clearInterval(run); }, 30);
  }

  /* ascii flip-book animation */
  for (const el of document.querySelectorAll('.fx-anim')) {
    const frames = el.innerHTML.split('@@').map(f => f.replace(/^\n/, ''));
    let k = 0; el.innerHTML = frames[0];
    if (reduce || frames.length < 2) continue;
    setInterval(() => { k = (k + 1) % frames.length; el.innerHTML = frames[k]; }, parseInt(el.dataset.ms || '160', 10));
  }

  const pick = s => s[Math.floor(Math.random() * s.length)];
  const colors = (attr, dflt) => (body.getAttribute(attr) || dflt).split(',');

  /* cursor trail */
  if (body.dataset.trail && !reduce) {
    const chars = [...body.dataset.trail]; const cols = colors('data-trail-color', '#ffff66,#ff66cc,#66ffff');
    let last = 0;
    const spawn = (x, y) => {
      const now = Date.now(); if (now - last < 35) return; last = now;
      const d = document.createElement('span');
      d.className = 'fx-dot'; d.textContent = pick(chars); d.style.color = pick(cols);
      d.style.left = (x + 8) + 'px'; d.style.top = (y + 8) + 'px';
      body.appendChild(d);
      requestAnimationFrame(() => { d.style.transform = 'translate(' + (Math.random() * 30 - 15) + 'px,' + (20 + Math.random() * 30) + 'px)'; d.style.opacity = '0'; });
      setTimeout(() => d.remove(), 950);
    };
    addEventListener('mousemove', e => spawn(e.clientX, e.clientY));
    addEventListener('touchmove', e => { const t = e.touches[0]; if (t) spawn(t.clientX, t.clientY); }, { passive: true });
  }

  /* falling snow / stars / leaves */
  if (body.dataset.snow && !reduce) {
    const chars = [...body.dataset.snow]; const cols = colors('data-snow-color', '#ffffff');
    setInterval(() => {
      if (document.querySelectorAll('.fx-snow').length > 40) return;
      const f = document.createElement('span');
      f.className = 'fx-snow'; f.textContent = pick(chars); f.style.color = pick(cols);
      f.style.left = (Math.random() * 100) + 'vw';
      f.style.fontSize = (10 + Math.random() * 10) + 'px';
      const dur = 7 + Math.random() * 7; f.style.animationDuration = dur + 's';
      body.appendChild(f); setTimeout(() => f.remove(), dur * 1000);
    }, 420);
  }

  /* fake browser status bar */
  if (body.dataset.status) {
    const bar = document.createElement('div'); bar.id = 'fx-status';
    const b = document.createElement('b'); b.textContent = 'Document: Done';
    const s = document.createElement('span'); s.textContent = body.dataset.status;
    bar.append(b, s); body.appendChild(bar); body.classList.add('fx-has-status');
  }

  /* now and then a strange banner shows up at the bottom of the page (always with ?spooky in the address) */
  if (Math.random() < 0.08 || /[?&]spooky\b/.test(location.search)) {
    const S = [
      ['https://rentahitman.com/rent-a-hitman', 1, 'background:#000;color:#cc0000;border:2px solid #cc0000', '<b style="font:bold 18px Courier New,monospace">RENT-A-HITMAN.COM</b><br><span style="font:11px Courier New,monospace;color:#aaa">Problems? We make them go away. Discreet consultations, 24/7.</span>'],
      ['https://enricks-mirror.github.io/index.html', 1, 'background:#0b0b0b;color:#c8c8c8;border:2px solid #333', '<b style="font:bold 18px Courier New,monospace">ENRICK\'S MIRROR</b><br><b style="font:bold 18px Courier New,monospace;display:inline-block;transform:scaleY(-1);opacity:.2">ENRICK\'S MIRROR</b><br><span style="font:11px Courier New,monospace;color:#666">look into it. it has already looked into you.</span>'],
      ['/nightlight/orientation.html', 0, 'background:#dfeee6;color:#1d3b33;border:2px solid #7a9a8a', '<b style="font:bold 18px Courier New,monospace">PATIENT ORIENTATION</b><br><span style="font:11px Courier New,monospace">Your stay begins soon. Please watch the video before you are admitted.</span>']];
    const [href, ext, style, html] = S[Math.floor(Math.random() * S.length)];
    const box = document.createElement('div');
    box.style.cssText = 'width:468px;max-width:96%;margin:22px auto;text-align:center';
    box.innerHTML = '<div style="font:9px Verdana,sans-serif;letter-spacing:2px;color:#999">ADVERTISEMENT</div><a href="' + href + '"' + (ext ? ' target="_blank" rel="noopener"' : '') +
      ' style="display:block;box-sizing:border-box;height:60px;padding:6px;text-decoration:none;overflow:hidden;' + style + '">' + html + '</a>';
    const last = [...body.children].reverse().find(e => e.tagName !== 'SCRIPT' && e.id !== 'fx-status');
    if (last && last.parentNode) last.parentNode.insertBefore(box, last.nextSibling); else body.appendChild(box);
  }

  /* "MIDI" player: square-wave beeps through WebAudio, started by a click */
  const NOTE = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 };
  const freq = n => { const m = /^([A-G])(#?)(\d)$/.exec(n); if (!m) return 0; return 440 * Math.pow(2, (NOTE[m[1]] + (m[2] ? 1 : 0) + (parseInt(m[3], 10) - 4) * 12) / 12); };
  let ctx = null;
  for (const el of document.querySelectorAll('.fx-midi')) {
    const name = el.dataset.name || 'SONG.MID';
    const notes = (el.dataset.notes || 'C5 E5 G5 E5 C5 - G4 -').split(/\s+/);
    const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = '▶';
    const lab = document.createElement('i'); lab.textContent = name;
    el.textContent = ''; el.append(btn, lab);
    let playing = null;
    btn.addEventListener('click', () => {
      try {
        if (playing) { playing.stop(); playing = null; btn.textContent = '▶'; return; }
        ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
        const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'square'; g.gain.value = 0;
        o.connect(g); g.connect(ctx.destination);
        const beat = 0.18; let t = ctx.currentTime + 0.05;
        for (let r = 0; r < 4; r++) for (const n of notes) {
          const f = freq(n);
          if (f) { o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.06, t); g.gain.setValueAtTime(0, t + beat * 0.85); }
          t += beat;
        }
        o.start(); o.stop(t); playing = o; btn.textContent = '■';
        o.onended = () => { playing = null; btn.textContent = '▶'; };
      } catch (e) { lab.textContent = name + ' (no sound card?)'; }
    });
  }
}
