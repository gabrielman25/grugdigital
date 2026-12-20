/* Katy Break Countdown (/katy/). Reads two files next to this one:
   dates.json  - the school year (official dates, typed in from the district's PDF)
   events.json - local events, edited by the owner (see katy/README.md)
   No accounts, nothing stored, nothing sent. ?today=YYYY-MM-DD pretends it is another day (for testing). */
(() => {
  const BASE = window.KATY_BASE || '/katy/';
  const COLORS = ['teal', 'pink', 'orange', 'purple', 'green', 'blue', 'lime'];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const day = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
  const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const diff = (a, b) => Math.round((b - a) / 864e5);
  const fmt = (d) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const span = (a, b) => (key(a) === key(b) ? fmt(a) : `${fmt(a)} to ${fmt(b)}`);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  const q = new URLSearchParams(location.search).get('today');
  const now = new Date();
  const today = q && /^\d{4}-\d{2}-\d{2}$/.test(q) ? day(q) : new Date(now.getFullYear(), now.getMonth(), now.getDate());

  // window.KATY_FALLBACK (the itch.io build, src/katy/itch.py) holds a copy of the files for when grugdigital.com can't be reached.
  async function load(name, empty) {
    const spare = (window.KATY_FALLBACK || {})[name] || empty;
    try {
      const r = await fetch(BASE + name, { cache: 'no-cache' });
      return r.ok ? await r.json() : spare;
    } catch (e) { return spare; }
  }

  function stretches(cal) {
    const first = day(cal.first), last = day(cal.last);
    const off = new Set();
    for (const it of cal.days) if (it.kind === 'off') for (let d = day(it.start); d <= day(it.end || it.start); d = add(d, 1)) off.add(key(d));
    const school = (d) => d >= first && d <= last && d.getDay() % 6 !== 0 && !off.has(key(d));
    const out = [];
    for (const it of cal.days) {
      if (it.kind !== 'off') continue;
      let a = day(it.start), b = day(it.end || it.start);
      while (!school(add(a, -1)) && add(a, -1) >= first) a = add(a, -1);
      while (!school(add(b, 1)) && add(b, 1) <= last) b = add(b, 1);
      const prev = out[out.length - 1];
      if (prev && a <= add(prev.end, 1)) { prev.end = b > prev.end ? b : prev.end; prev.names.push(it.name); }
      else out.push({ start: a, end: b, names: [it.name] });
    }
    for (const s of out) {
      const n = diff(s.start, s.end) + 1;
      s.days = n;
      s.name = s.names.find((x) => /break/i.test(x)) || (n >= 4 ? `${n}-day weekend` : s.names.find((x) => x !== 'Teacher day') || 'No school');
    }
    out.push({ start: add(last, 1), end: add(last, 80), days: 0, name: 'Summer break', summer: true });
    return out;
  }

  function facts(cal) {
    const first = day(cal.first), last = day(cal.last);
    const off = new Set();
    for (const it of cal.days) if (it.kind === 'off') for (let d = day(it.start); d <= day(it.end || it.start); d = add(d, 1)) off.add(key(d));
    const school = [];
    for (let d = first; d <= last; d = add(d, 1)) if (d.getDay() % 6 !== 0 && !off.has(key(d))) school.push(d);
    const left = school.filter((d) => d >= today).length;
    const hundred = school[99];
    const cards = [];
    if (left && today >= first) cards.push(['blue', `${left}`, plural(left, 'school day').replace(/^\d+ /, '') + ' left', `Last day ${fmt(last)}`]);
    if (hundred && hundred >= today) cards.push(['purple', '100th day', diff(today, hundred) === 0 ? 'Today!' : `in ${plural(diff(today, hundred), 'day')}`, fmt(hundred)]);
    $('kFacts').hidden = !cards.length;
    $('kFacts').innerHTML = cards.map(([c, big, small, by]) => `<div class="g-item" data-g-accent="${c}"><div class="g-cover"><span class="k-days">${big}</span><span class="k-when">${small}</span></div><h3 class="g-title"><b>${big === '100th day' ? '100th day of school' : 'School days left'}</b> <span class="g-by">${by}</span></h3></div>`).join('');
  }

  function hero(cal, list) {
    const first = day(cal.first);
    let label = 'Next break', num = '', unit = '', what = '';
    const cur = list.find((s) => today >= s.start && today <= s.end);
    if (today < first) {
      num = diff(today, first); label = 'School starts'; what = fmt(first);
    } else if (cur && cur.summer) {
      label = "School's out"; num = 'Summer'; what = 'Have a great one';
    } else if (cur) {
      const back = add(cur.end, 1);
      num = diff(today, back); label = 'Back to school'; what = `${cur.name} · back ${fmt(back)}`;
    } else {
      const nx = list.find((s) => s.start > today);
      num = diff(today, nx.start); what = `${nx.name} · ${fmt(nx.start)}`;
    }
    if (typeof num === 'number') unit = num === 1 ? 'day' : 'days';
    $('kLabel').textContent = label;
    $('kNum').textContent = num;
    $('kUnit').textContent = unit;
    $('kWhat').textContent = what;
    document.title = typeof num === 'number' ? `${num} ${unit}: ${label.toLowerCase()} · Katy ISD Calendar 26-27 Countdown` : document.title;
  }

  function cards(cal, list) {
    const items = list.filter((s) => !s.summer || today <= s.start)
      .map((s) => ({ ...s, kind: 'off' }))
      .concat(cal.days.filter((d) => d.kind === 'early').map((d) => ({ start: day(d.start), end: day(d.start), name: d.name, kind: 'early' })))
      .filter((s) => s.end >= today)
      .sort((a, b) => a.start - b.start);
    $('kBreaks').closest('section').hidden = !items.length;
    $('kBreaks').innerHTML = items.map((s, i) => {
      const c = COLORS[i % COLORS.length];
      const away = diff(today, s.start);
      const when = s.start <= today ? 'Now' : away === 1 ? 'Tomorrow' : `in ${plural(away, 'day')}`;
      const big = s.kind === 'early' ? 'Early out' : s.summer ? 'Summer' : `${s.days} <small>days off</small>`;
      const dates = s.summer ? `from ${fmt(s.start)}` : span(s.start, s.end);
      return `<div class="g-item" data-g-accent="${c}"><div class="g-cover"><span class="k-days">${big}</span><span class="k-when">${when}</span></div><h3 class="g-title"><b>${esc(s.name)}</b> <span class="g-by">${dates}</span></h3></div>`;
    }).join('');
  }

  function events(ev) {
    const list = (ev.events || []).filter((e) => e && e.title && /^\d{4}-\d{2}-\d{2}$/.test(e.date || ''))
      .filter((e) => day(e.end || e.date) >= today)
      .sort((a, b) => day(a.date) - day(b.date));
    $('kEventsSec').hidden = !list.length;
    $('kEvents').innerHTML = list.map((e, i) => {
      const d = day(e.date);
      const bits = [e.end ? span(d, day(e.end)) : fmt(d), e.time, e.place].filter(Boolean).map(esc).join(' · ');
      const link = /^https?:\/\//.test(e.link || '') ? ` <a href="${esc(e.link)}" rel="noopener">More</a>` : '';
      return `<div class="k-ev"><div class="k-date" data-g-accent="${COLORS[i % COLORS.length]}"><div><span>${d.toLocaleDateString('en-US', { month: 'short' })}</span><br><b>${d.getDate()}</b></div></div><div><h3>${esc(e.title)}</h3><p>${bits}${link}</p></div></div>`;
    }).join('');
    return list;
  }

  function ics(cal, evs) {
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const val = (d) => key(d).replace(/-/g, '');
    const clean = (s) => String(s).replace(/[\\;,]/g, (c) => '\\' + c).replace(/\n/g, '\\n');
    const rows = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Grug Digital//Katy Break Countdown//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Katy breaks (unofficial)'];
    const one = (id, a, b, title, note) => rows.push('BEGIN:VEVENT', `UID:${id}@grugdigital.com`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${val(a)}`, `DTEND;VALUE=DATE:${val(add(b, 1))}`, `SUMMARY:${clean(title)}`, `DESCRIPTION:${clean(note)}`, 'END:VEVENT');
    const note = 'Unofficial. Check katyisd.org.';
    one(`katy-${cal.first}-first`, day(cal.first), day(cal.first), 'First day of school', note);
    for (const d of cal.days) one(`katy-${d.start}-${d.kind}`, day(d.start), day(d.end || d.start), d.kind === 'early' ? d.name : `No school: ${d.name}`, note);
    evs.forEach((e, i) => one(`katy-event-${e.date}-${i}`, day(e.date), day(e.end || e.date), e.title, [e.time, e.place, e.link].filter(Boolean).join(' · ')));
    rows.push('END:VCALENDAR');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([rows.join('\r\n')], { type: 'text/calendar' }));
    a.download = `katy-breaks-${cal.year}.ics`;
    document.body.append(a); a.click(); a.remove();
  }

  Promise.all([load('dates.json', null), load('events.json', { events: [] })]).then(([cal, ev]) => {
    if (!cal) { $('kLabel').textContent = 'Could not load the dates'; $('kNum').textContent = ''; $('kUnit').textContent = ''; return; }
    const list = stretches(cal);
    hero(cal, list);
    facts(cal);
    cards(cal, list);
    const evs = events(ev);
    $('kIcs').addEventListener('click', () => ics(cal, evs));
  });
})();
