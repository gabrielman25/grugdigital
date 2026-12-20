const SFX = (() => {
  let bus = null;
  const ok = () => typeof AC !== 'undefined' && AC && AC.state === 'running' && opts.sound !== false && !document.hidden;
  const out = () => { if (!bus) { bus = AC.createGain(); bus.gain.value = 0.7; bus.connect(AC.destination); } return bus; };
  function tone(type, f0, f1, at, dur, v, attack) {
    const t = AC.currentTime + (at || 0), o = AC.createOscillator(), g = AC.createGain(); o.type = type;
    o.frequency.setValueAtTime(f0, t); if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (attack || 0.008)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(out()); o.start(t); o.stop(t + dur + 0.05); }
  function hiss(at, dur, v, type, f0, f1, q) {
    if (typeof NOISE === 'undefined' || !NOISE) return; const t = AC.currentTime + (at || 0), s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
    s.buffer = NOISE; f.type = type; f.Q.value = q || 0.8; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(out()); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05); }
  const note = n => 440 * Math.pow(2, (n - 69) / 12);
  const play = f => { try { if (ok()) f(); } catch (e) {} };
  return {
    tap: () => play(() => tone('sine', 560, 420, 0, 0.07, 0.05)),
    thump: () => play(() => { tone('sine', 150, 55, 0, 0.22, 0.28); hiss(0, 0.09, 0.07, 'lowpass', 700); }),
    rattle: (r, k) => play(() => { const n = 6 + k * 2; for (let i = 0; i < n; i++) { const at = i * 0.055 + Math.random() * 0.02;
      if (r === 'secret') { tone('sine', 120 + Math.random() * 40, 70, at, 0.12, 0.16); hiss(at, 0.05, 0.05, 'bandpass', 900, 0, 2); }
      else hiss(at, 0.035, r === 'rare' ? 0.09 : 0.12, 'bandpass', 2600 + Math.random() * 1600, 0, 3);
      if (r !== 'common' && i % 2) tone('sine', note(88 + (Math.random() * 7 | 0)), 0, at, 0.25, r === 'secret' ? 0.035 : 0.05); } }),
    rip: () => play(() => { hiss(0, 0.32, 0.18, 'highpass', 700, 5200, 0.7); tone('sine', 240, 820, 0.26, 0.12, 0.2); }),
    reveal: r => play(() => { const seq = r === 'secret' ? [72, 76, 79, 84, 88, 91] : r === 'rare' ? [72, 76, 79, 84] : [76, 83];
      seq.forEach((n, i) => { tone('triangle', note(n), 0, i * (r === 'secret' ? 0.09 : 0.08), r === 'secret' ? 0.9 : 0.6, 0.09); tone('sine', note(n + 12), 0, i * 0.08 + 0.01, 0.4, 0.03); });
      if (r === 'secret') for (let i = 0; i < 10; i++) tone('sine', note(96 + (Math.random() * 12 | 0)), 0, 0.5 + i * 0.07, 0.3, 0.025); }),
    coin: (v) => play(() => { tone('square', 1568, 1568, 0, 0.06, 0.025 * (v || 1)); tone('square', 2093, 2093, 0.06, 0.16, 0.025 * (v || 1)); tone('sine', 2093, 0, 0.06, 0.3, 0.05 * (v || 1)); }),
    gem: k => play(() => { const n = 79 + Math.min(14, k); tone('sine', note(n), 0, 0, 0.18, 0.08); tone('triangle', note(n + 7), 0, 0.04, 0.2, 0.04); }),
    bad: () => play(() => { tone('sine', 110, 45, 0, 0.3, 0.3); hiss(0, 0.15, 0.08, 'lowpass', 400); }),
    deny: () => play(() => tone('sine', 300, 220, 0, 0.12, 0.06)),
    win: () => play(() => [72, 76, 79, 84, 79, 84].forEach((n, i) => tone('triangle', note(n), 0, i * 0.1, 0.35, 0.08))),
    complete: () => play(() => [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => { tone('triangle', note(n), 0, i * 0.08, 0.7, 0.08); tone('sine', note(n + 12), 0, i * 0.08, 0.5, 0.03); })),
  };
})();

