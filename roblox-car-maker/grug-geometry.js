// Grug Digital Pocket Racer geometry functions, extracted from Asset Studio shelf.js.
// Upstream Git blob d36aee715518f8f948bf34ee5ea736cb5f45576f. No generator workers or appearance textures.
/* Grug Digital uses Earcut 3.3.0 for profile triangulation.
ISC License

Copyright (c) 2026, Mapbox

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.
*/
function j0(e) {
  let t = 2166136261;
  e = String(e);
  for (let a = 0; a < e.length; a++)
    (t ^= e.charCodeAt(a)), (t = Math.imul(t, 16777619));
  return (
    (t ^= t >>> 16),
    (t = Math.imul(t, 2246822507)),
    (t ^= t >>> 13),
    (t = Math.imul(t, 3266489909)),
    (t ^= t >>> 16),
    t >>> 0
  );
}
var Ce = class e {
  constructor(t) {
    let a = typeof t == "number" ? t >>> 0 : j0(t);
    this.seed = a;
    let n = () => {
      a = (a + 2654435769) | 0;
      let i = a ^ (a >>> 16);
      return (
        (i = Math.imul(i, 569420461)),
        (i ^= i >>> 15),
        (i = Math.imul(i, 1935289751)),
        (i ^ (i >>> 15)) >>> 0
      );
    };
    (this.a = n()), (this.b = n()), (this.c = n()), (this.d = n());
    for (let i = 0; i < 8; i++) this.u32();
  }
  u32() {
    (this.a |= 0), (this.b |= 0), (this.c |= 0), (this.d |= 0);
    let t = (((this.a + this.b) | 0) + this.d) | 0;
    return (
      (this.d = (this.d + 1) | 0),
      (this.a = this.b ^ (this.b >>> 9)),
      (this.b = (this.c + (this.c << 3)) | 0),
      (this.c = (this.c << 21) | (this.c >>> 11)),
      (this.c = (this.c + t) | 0),
      t >>> 0
    );
  }
  f() {
    return this.u32() / 4294967296;
  }
  range(t, a) {
    return t + (a - t) * this.f();
  }
  int(t, a) {
    return t + Math.floor(this.f() * (a - t + 1));
  }
  chance(t) {
    return this.f() < t;
  }
  sign() {
    return this.f() < 0.5 ? -1 : 1;
  }
  pick(t) {
    return t[Math.floor(this.f() * t.length)];
  }
  weighted(t) {
    let a = 0;
    for (let i of t) a += i[1];
    let n = this.f() * a;
    for (let i of t) if ((n -= i[1]) < 0) return i[0];
    return t[0][0];
  }
  gauss() {
    return (
      Math.sqrt(-2 * Math.log(1 - this.f())) *
      Math.cos(6.283185307179586 * this.f())
    );
  }
  shuffle(t) {
    for (let a = t.length - 1; a > 0; a--) {
      let n = Math.floor(this.f() * (a + 1));
      [t[a], t[n]] = [t[n], t[a]];
    }
    return t;
  }
  fork(t) {
    return new e(j0(this.seed + ":" + t));
  }
};
function K(e, t, a) {
  let n = (a - e) / (t - e);
  return (n = n < 0 ? 0 : n > 1 ? 1 : n), n * n * (3 - 2 * n);
}
var q = {
  add: (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]],
  sub: (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]],
  mul: (e, t) => [e[0] * t, e[1] * t, e[2] * t],
  mad: (e, t, a) => [e[0] + t[0] * a, e[1] + t[1] * a, e[2] + t[2] * a],
  dot: (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  cross: (e, t) => [
    e[1] * t[2] - e[2] * t[1],
    e[2] * t[0] - e[0] * t[2],
    e[0] * t[1] - e[1] * t[0],
  ],
  len: (e) => Math.hypot(e[0], e[1], e[2]),
  dist: (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]),
  norm: (e) => {
    let t = Math.hypot(e[0], e[1], e[2]) || 1;
    return [e[0] / t, e[1] / t, e[2] / t];
  },
  lerp: (e, t, a) => [
    e[0] + (t[0] - e[0]) * a,
    e[1] + (t[1] - e[1]) * a,
    e[2] + (t[2] - e[2]) * a,
  ],
};
var O = {
  id: () => [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
  mul: (e, t) => {
    let a = new Array(12);
    for (let n = 0; n < 4; n++)
      for (let i = 0; i < 3; i++)
        a[n * 3 + i] =
          e[i] * t[n * 3] +
          e[3 + i] * t[n * 3 + 1] +
          e[6 + i] * t[n * 3 + 2] +
          (n === 3 ? e[9 + i] : 0);
    return a;
  },
  chain: (...e) => e.reduce(O.mul),
  move: (e, t, a) => [1, 0, 0, 0, 1, 0, 0, 0, 1, e, t, a],
  scale: (e, t = e, a = e) => [e, 0, 0, 0, t, 0, 0, 0, a, 0, 0, 0],
  rx: (e) => {
    let t = Math.cos(e),
      a = Math.sin(e);
    return [1, 0, 0, 0, t, a, 0, -a, t, 0, 0, 0];
  },
  ry: (e) => {
    let t = Math.cos(e),
      a = Math.sin(e);
    return [t, 0, -a, 0, 1, 0, a, 0, t, 0, 0, 0];
  },
  rz: (e) => {
    let t = Math.cos(e),
      a = Math.sin(e);
    return [t, a, 0, -a, t, 0, 0, 0, 1, 0, 0, 0];
  },
  axis: (e, t) => {
    let [a, n, i] = q.norm(e),
      r = Math.cos(t),
      s = Math.sin(t),
      o = 1 - r;
    return [
      o * a * a + r,
      o * a * n + s * i,
      o * a * i - s * n,
      o * a * n - s * i,
      o * n * n + r,
      o * n * i + s * a,
      o * a * i + s * n,
      o * n * i - s * a,
      o * i * i + r,
      0,
      0,
      0,
    ];
  },
  face: (e, t, a = [0, 1, 0]) => {
    let n = q.norm(t),
      i = q.cross(a, n);
    q.len(i) < 1e-6 && (i = q.cross([0, 0, -1], n)), (i = q.norm(i));
    let r = q.cross(n, i);
    return [...i, ...r, ...n, ...e];
  },
  frame: (e, t, a, n) => [...e, ...t, ...a, ...n],
  pt: (e, t) => [
    e[0] * t[0] + e[3] * t[1] + e[6] * t[2] + e[9],
    e[1] * t[0] + e[4] * t[1] + e[7] * t[2] + e[10],
    e[2] * t[0] + e[5] * t[1] + e[8] * t[2] + e[11],
  ],
  dir: (e, t) => [
    e[0] * t[0] + e[3] * t[1] + e[6] * t[2],
    e[1] * t[0] + e[4] * t[1] + e[7] * t[2],
    e[2] * t[0] + e[5] * t[1] + e[8] * t[2],
  ],
  det: (e) =>
    e[0] * (e[4] * e[8] - e[7] * e[5]) -
    e[3] * (e[1] * e[8] - e[7] * e[2]) +
    e[6] * (e[1] * e[5] - e[4] * e[2]),
  inv: (e) => {
    let t = 1 / O.det(e),
      a = e,
      n = [
        (a[4] * a[8] - a[7] * a[5]) * t,
        (a[7] * a[2] - a[1] * a[8]) * t,
        (a[1] * a[5] - a[4] * a[2]) * t,
        (a[6] * a[5] - a[3] * a[8]) * t,
        (a[0] * a[8] - a[6] * a[2]) * t,
        (a[3] * a[2] - a[0] * a[5]) * t,
        (a[3] * a[7] - a[6] * a[4]) * t,
        (a[6] * a[1] - a[0] * a[7]) * t,
        (a[0] * a[4] - a[3] * a[1]) * t,
      ];
    return [
      ...n,
      -(n[0] * a[9] + n[3] * a[10] + n[6] * a[11]),
      -(n[1] * a[9] + n[4] * a[10] + n[7] * a[11]),
      -(n[2] * a[9] + n[5] * a[10] + n[8] * a[11]),
    ];
  },
};
var Ra = new Set();
var m8 = [];
var g8 = !1;
var d9 = 0;
var k8 = 0;
function S8(e, t, a = 2) {
  let n = t && t.length,
    i = n ? t[0] * a : e.length;
  Ra.size && Ra.clear(), (d9 = k8 = 0);
  let r = f9(e, 0, i, a, !0),
    s = [];
  if (!r || r.next === r.prev) return s;
  let o = 0,
    c = 0,
    Q = 0;
  if ((n && (r = Xh(e, t, r, a)), e.length > 80 * a)) {
    (o = e[0]), (c = e[1]);
    let l = o,
      L = c;
    for (let d = a; d < i; d += a) {
      let f = e[d],
        h = e[d + 1];
      f < o && (o = f), h < c && (c = h), f > l && (l = f), h > L && (L = h);
    }
    (Q = Math.max(l - o, L - c)), (Q = Q !== 0 ? 32767 / Q : 0);
  }
  for (c9(r, s, o, c, Q); m8.length; ) c9(m8.pop(), s, o, c, Q);
  return s;
}
function f9(e, t, a, n, i) {
  let r = null,
    s = lu(e, t, a, n);
  if (((d9 += i ? Math.abs(s) : -Math.abs(s)), i === s > 0))
    for (let o = t; o < a; o += n) r = L9((o / n) | 0, e[o], e[o + 1], r);
  else
    for (let o = a - n; o >= t; o -= n) r = L9((o / n) | 0, e[o], e[o + 1], r);
  return r && Ca(r, r.next) && (Ia(r), (r = r.next)), r;
}
function v0(e, t = e) {
  let a = t === e,
    n = e,
    i;
  do
    (i = !1),
      n !== n.next &&
      (Ra.size === 0 || !Ra.has(n)) &&
      (Ca(n, n.next) || Re(n.prev, n, n.next) === 0)
        ? ((a || n === t) && (t = n.prev),
          (g8 = !0),
          Ia(n),
          (n = n.prev),
          (i = !0))
        : (a || n !== t) && ((n = n.next), (i = !a));
  while (i || n !== t);
  return t;
}
function c9(e, t, a, n, i) {
  i && nu(e, a, n, i);
  let r = e,
    s = !1,
    o = i ? Gh(e) : !1,
    c = 0;
  for (; e.prev !== e.next; ) {
    let Q = e.prev,
      l = e.next,
      L = Re(Q, e, l);
    if (L < 0 && (o || (i ? qh(e, a, n, i) : Hh(e)))) {
      t.push(Q.i, e.i, l.i), (c -= L), Ia(e), (e = l), (r = l);
      continue;
    }
    if (((o = !1), (e = l), e === r)) {
      if (((g8 = !1), (e = v0(e)), g8)) {
        r = e;
        continue;
      }
      if (!s) {
        (e = Yh(e, t)), (r = e), (s = !0);
        continue;
      }
      Kh(e);
      break;
    }
  }
  k8 += c;
}
function Gh(e) {
  let t = e;
  do {
    if (Re(t.prev, t, t.next) >= 0) return !1;
    t = t.next;
  } while (t !== e);
  return !0;
}
function Hh(e) {
  let t = e.prev,
    a = e,
    n = e.next,
    i = t.x,
    r = a.x,
    s = n.x,
    o = t.y,
    c = a.y,
    Q = n.y,
    l = Math.min(i, r, s),
    L = Math.min(o, c, Q),
    d = Math.max(i, r, s),
    f = Math.max(o, c, Q),
    h = n.next;
  for (; h !== t; ) {
    if (
      h.x >= l &&
      h.x <= d &&
      h.y >= L &&
      h.y <= f &&
      !(i === h.x && o === h.y) &&
      un(i, o, r, c, s, Q, h.x, h.y) &&
      Re(h.prev, h, h.next) >= 0
    )
      return !1;
    h = h.next;
  }
  return !0;
}
function qh(e, t, a, n) {
  let i = e.prev,
    r = e,
    s = e.next,
    o = i.x,
    c = r.x,
    Q = s.x,
    l = i.y,
    L = r.y,
    d = s.y,
    f = Math.min(o, c, Q),
    h = Math.min(l, L, d),
    u = Math.max(o, c, Q),
    b = Math.max(l, L, d),
    m = v8(f, h, t, a, n),
    y = v8(u, b, t, a, n),
    p = e.prevZ;
  for (; p && p.z >= m; ) {
    if (
      p.x >= f &&
      p.x <= u &&
      p.y >= h &&
      p.y <= b &&
      p !== s &&
      !(o === p.x && l === p.y) &&
      un(o, l, c, L, Q, d, p.x, p.y) &&
      Re(p.prev, p, p.next) >= 0
    )
      return !1;
    p = p.prevZ;
  }
  let g = e.nextZ;
  for (; g && g.z <= y; ) {
    if (
      g.x >= f &&
      g.x <= u &&
      g.y >= h &&
      g.y <= b &&
      g !== s &&
      !(o === g.x && l === g.y) &&
      un(o, l, c, L, Q, d, g.x, g.y) &&
      Re(g.prev, g, g.next) >= 0
    )
      return !1;
    g = g.nextZ;
  }
  return !0;
}
function Yh(e, t) {
  let a = e,
    n = !1;
  do {
    let i = a.prev,
      r = a.next.next;
    p9(i, a, a.next, r, !1) &&
      Ta(i, r) &&
      Ta(r, i) &&
      (t.push(i.i, a.i, r.i),
      (k8 += Math.abs(Re(i, a, r))),
      Ia(a),
      Ia(a.next),
      (a = e = r),
      (n = !0)),
      (a = a.next);
  } while (a !== e);
  return n ? v0(a) : a;
}
function Kh(e) {
  let t = e;
  do {
    let a = t.next.next;
    for (; a !== t.prev; ) {
      if (t.i !== a.i && su(t, a)) {
        let n = b9(t, a);
        (t = v0(t, t.next)), (n = v0(n, n.next)), m8.push(n, t);
        return;
      }
      a = a.next;
    }
    t = t.next;
  } while (t !== e);
}
var M8 = !1;
function Xh(e, t, a, n) {
  let i = [];
  for (let r = 0, s = t.length; r < s; r++) {
    let o = t[r] * n,
      c = r < s - 1 ? t[r + 1] * n : e.length,
      Q = f9(e, o, c, n, !1);
    Q === Q.next && Ra.add(Q), i.push(ru(Q));
  }
  i.sort(Jh), $h(e.length / n, t.length), u9(a, a), (M8 = !0);
  for (let r = 0; r < i.length; r++) a = _h(i[r], a);
  return (M8 = !1), v0(a);
}
function Jh(e, t) {
  return (
    e.x - t.x ||
    e.y - t.y ||
    (e.next.y - e.y) / (e.next.x - e.x) - (t.next.y - t.y) / (t.next.x - t.x)
  );
}
function _h(e, t) {
  let a = tu(e, t);
  if (!a) return t;
  let n = b9(a, e),
    i = n.next;
  u9(a, i.next), v0(n.prev, n);
  let r = a.prev;
  return Re(r, a, e) === 0 &&
    (r.x - a.x) * (e.x - a.x) + (r.y - a.y) * (e.y - a.y) < 0
    ? a
    : v0(a, a.next);
}
var h9 = 16;
var Te = new Float64Array(0);
var hn = 0;
var y8 = [];
var x8 = [];
function $h(e, t) {
  let a = Math.ceil((e + 2 * t) / h9) + t + 2;
  Te.length < a * 4 && (Te = new Float64Array(a * 4)), (hn = 0);
}
function u9(e, t) {
  let a = e;
  do {
    let n = hn++;
    y8[n] = a;
    let i = a.x,
      r = a.y,
      s = a.x,
      o = a.y,
      c = 0;
    do {
      let l = a.next;
      (a.z = n),
        l.x < i && (i = l.x),
        l.x > s && (s = l.x),
        l.y < r && (r = l.y),
        l.y > o && (o = l.y),
        (a = l);
    } while (++c < h9 && a !== t);
    x8[n] = a;
    let Q = n * 4;
    (Te[Q] = i), (Te[Q + 1] = r), (Te[Q + 2] = s), (Te[Q + 3] = o);
  } while (a !== t);
}
function eu(e, t) {
  let a = e.z * 4;
  t.x < Te[a] && (Te[a] = t.x),
    t.y < Te[a + 1] && (Te[a + 1] = t.y),
    t.x > Te[a + 2] && (Te[a + 2] = t.x),
    t.y > Te[a + 3] && (Te[a + 3] = t.y);
}
function l9(e) {
  let t = x8[e];
  for (; t.prev.next !== t; ) t = t.next;
  return (x8[e] = t), t;
}
function Q9(e) {
  let t = y8[e];
  for (; t.prev.next !== t; ) t = t.next;
  return (y8[e] = t), t;
}
function tu(e, t) {
  let a = t,
    n = e.x,
    i = e.y,
    r = -1 / 0,
    s;
  if (Ca(e, a)) return a;
  for (let d = 0, f = 0; d < hn; d++, f += 4) {
    if (i < Te[f + 1] || i > Te[f + 3] || Te[f] > n || Te[f + 2] <= r) continue;
    let h = l9(d);
    a = Q9(d);
    do {
      if (Ca(e, a.next)) return a.next;
      if (i <= a.y && i >= a.next.y && a.next.y !== a.y) {
        let u = a.x + ((i - a.y) * (a.next.x - a.x)) / (a.next.y - a.y);
        if (
          u <= n &&
          u > r &&
          ((r = u), (s = a.x < a.next.x ? a : a.next), u === n)
        )
          return s;
      }
      a = a.next;
    } while (a !== h);
  }
  if (!s) return null;
  let o = s.x,
    c = s.y,
    Q = Math.min(i, c),
    l = Math.max(i, c),
    L = 1 / 0;
  for (let d = 0, f = 0; d < hn; d++, f += 4) {
    if (Te[f + 2] < o || Te[f] > n || Te[f + 3] < Q || Te[f + 1] > l) continue;
    let h = l9(d);
    a = Q9(d);
    do {
      if (
        n >= a.x &&
        a.x >= o &&
        n !== a.x &&
        un(i < c ? n : r, i, o, c, i < c ? r : n, i, a.x, a.y)
      ) {
        let u = Math.abs(i - a.y) / (n - a.x);
        (Ta(a, e) || (a.y === i && a.next.y === i && a.next.x > n)) &&
          (u < L || (u === L && (a.x > s.x || (a.x === s.x && au(s, a))))) &&
          ((s = a), (L = u));
      }
      a = a.next;
    } while (a !== h);
  }
  return s;
}
function au(e, t) {
  return Re(e.prev, e, t.prev) < 0 && Re(t.next, e, e.next) < 0;
}
var tt = [];
var M5 = [];
var x0 = new Uint32Array(0);
var Aa = new Uint32Array(0);
var Ea = new Uint32Array(256);
function nu(e, t, a, n) {
  let i = e,
    r = 0;
  do (i.z = v8(i.x, i.y, t, a, n)), (tt[r++] = i), (i = i.next);
  while (i !== e);
  iu(r);
  let s = null;
  for (let o = 0; o < r; o++) {
    let c = tt[o];
    (c.prevZ = s), s && (s.nextZ = c), (s = c);
  }
  (s.nextZ = null), tt.fill(null, 0, r), M5.fill(null, 0, r);
}
function iu(e) {
  if (e <= 32) {
    for (let t = 1; t < e; t++) {
      let a = tt[t],
        n = a.z,
        i = t - 1;
      for (; i >= 0 && tt[i].z > n; ) (tt[i + 1] = tt[i]), i--;
      tt[i + 1] = a;
    }
    return;
  }
  x0.length < e &&
    ((x0 = new Uint32Array(e)), (Aa = new Uint32Array(e)), (M5 = new Array(e)));
  for (let t = 0; t < e; t++) x0[t] = tt[t].z;
  dn(e, tt, x0, M5, Aa, 0),
    dn(e, M5, Aa, tt, x0, 8),
    dn(e, tt, x0, M5, Aa, 16),
    dn(e, M5, Aa, tt, x0, 24);
}
function dn(e, t, a, n, i, r) {
  Ea.fill(0);
  for (let o = 0; o < e; o++) Ea[(a[o] >>> r) & 255]++;
  let s = 0;
  for (let o = 0; o < 256; o++) {
    let c = Ea[o];
    (Ea[o] = s), (s += c);
  }
  for (let o = 0; o < e; o++) {
    let c = a[o],
      Q = Ea[(c >>> r) & 255]++;
    (n[Q] = t[o]), (i[Q] = c);
  }
}
function v8(e, t, a, n, i) {
  return (
    (e = ((e - a) * i) | 0),
    (t = ((t - n) * i) | 0),
    (e = (e | (e << 8)) & 16711935),
    (e = (e | (e << 4)) & 252645135),
    (e = (e | (e << 2)) & 858993459),
    (e = (e | (e << 1)) & 1431655765),
    (t = (t | (t << 8)) & 16711935),
    (t = (t | (t << 4)) & 252645135),
    (t = (t | (t << 2)) & 858993459),
    (t = (t | (t << 1)) & 1431655765),
    e | (t << 1)
  );
}
function ru(e) {
  let t = e,
    a = e;
  do (t.x < a.x || (t.x === a.x && t.y < a.y)) && (a = t), (t = t.next);
  while (t !== e);
  return a;
}
function un(e, t, a, n, i, r, s, o) {
  return (
    (i - s) * (t - o) >= (e - s) * (r - o) &&
    (e - s) * (n - o) >= (a - s) * (t - o) &&
    (a - s) * (r - o) >= (i - s) * (n - o)
  );
}
function su(e, t) {
  let a = Ca(e, t) && Re(e.prev, e, e.next) > 0 && Re(t.prev, t, t.next) > 0;
  return (
    e.next.i !== t.i &&
    (a ||
      (Ta(e, t) &&
        Ta(t, e) &&
        (Re(e.prev, e, t.prev) !== 0 || Re(e, t.prev, t) !== 0))) &&
    !ou(e, t) &&
    (a || cu(e, t))
  );
}
function Re(e, t, a) {
  return (t.y - e.y) * (a.x - t.x) - (t.x - e.x) * (a.y - t.y);
}
function Ca(e, t) {
  return e.x === t.x && e.y === t.y;
}
function p9(e, t, a, n, i = !0) {
  let r = Re(e, t, a),
    s = Re(e, t, n),
    o = Re(a, n, e),
    c = Re(a, n, t);
  return ((r > 0 && s < 0) || (r < 0 && s > 0)) &&
    ((o > 0 && c < 0) || (o < 0 && c > 0))
    ? !0
    : i
      ? !!(
          (r === 0 && fn(e, a, t)) ||
          (s === 0 && fn(e, n, t)) ||
          (o === 0 && fn(a, e, n)) ||
          (c === 0 && fn(a, t, n))
        )
      : !1;
}
function fn(e, t, a) {
  return (
    t.x <= Math.max(e.x, a.x) &&
    t.x >= Math.min(e.x, a.x) &&
    t.y <= Math.max(e.y, a.y) &&
    t.y >= Math.min(e.y, a.y)
  );
}
function ou(e, t) {
  let a = Math.min(e.x, t.x),
    n = Math.max(e.x, t.x),
    i = Math.min(e.y, t.y),
    r = Math.max(e.y, t.y),
    s = e;
  do {
    let o = s.next;
    if (
      (s.x > n && o.x > n) ||
      (s.x < a && o.x < a) ||
      (s.y > r && o.y > r) ||
      (s.y < i && o.y < i)
    ) {
      s = o;
      continue;
    }
    if (
      s.i !== e.i &&
      o.i !== e.i &&
      s.i !== t.i &&
      o.i !== t.i &&
      p9(s, o, e, t)
    )
      return !0;
    s = o;
  } while (s !== e);
  return !1;
}
function Ta(e, t) {
  return Re(e.prev, e, e.next) < 0
    ? Re(e, t, e.next) >= 0 && Re(e, e.prev, t) >= 0
    : Re(e, t, e.prev) < 0 || Re(e, e.next, t) < 0;
}
function cu(e, t) {
  let a = e,
    n = !1,
    i = (e.x + t.x) / 2,
    r = (e.y + t.y) / 2;
  do {
    let s = a.next;
    a.y > r != s.y > r &&
      i < ((s.x - a.x) * (r - a.y)) / (s.y - a.y) + a.x &&
      (n = !n),
      (a = s);
  } while (a !== e);
  return n;
}
function b9(e, t) {
  let a = w8(e.i, e.x, e.y),
    n = w8(t.i, t.x, t.y),
    i = e.next,
    r = t.prev;
  return (
    (e.next = t),
    (t.prev = e),
    (a.next = i),
    (i.prev = a),
    (n.next = a),
    (a.prev = n),
    (r.next = n),
    (n.prev = r),
    n
  );
}
function L9(e, t, a, n) {
  let i = w8(e, t, a);
  return (
    n
      ? ((i.next = n.next), (i.prev = n), (n.next.prev = i), (n.next = i))
      : ((i.prev = i), (i.next = i)),
    i
  );
}
function Ia(e) {
  (e.next.prev = e.prev),
    (e.prev.next = e.next),
    e.prevZ && (e.prevZ.nextZ = e.nextZ),
    e.nextZ && (e.nextZ.prevZ = e.prevZ),
    M8 && eu(e.prev, e.next);
}
function w8(e, t, a) {
  return {
    i: e,
    x: t,
    y: a,
    prev: null,
    next: null,
    z: 0,
    prevZ: null,
    nextZ: null,
  };
}
function lu(e, t, a, n) {
  let i = e[t + 1],
    r = 0;
  for (let s = t, o = a - n; s < a; s += n)
    (r += (e[o] - e[s]) * (e[s + 1] - i + (e[o + 1] - i))), (o = s);
  return r;
}
var I2 = class e {
  constructor() {
    (this.p = []),
      (this.n = []),
      (this.u = []),
      (this.c = []),
      (this.i = []),
      (this.charts = 0),
      (this.tags = null),
      (this.rods = null);
  }
  get tris() {
    return this.i.length / 3;
  }
  get verts() {
    return this.c.length;
  }
  chart() {
    return this.charts++;
  }
  v(t, a, n, i, r) {
    return (
      this.p.push(t[0], t[1], t[2]),
      this.n.push(a[0], a[1], a[2]),
      this.u.push(n, i),
      this.c.push(r),
      this.c.length - 1
    );
  }
  tri(t, a, n) {
    if (t === a || a === n || t === n) return;
    let i = this.p,
      r = this.n;
    (t *= 3), (a *= 3), (n *= 3);
    let s = i[a] - i[t],
      o = i[a + 1] - i[t + 1],
      c = i[a + 2] - i[t + 2],
      Q = i[n] - i[t],
      l = i[n + 1] - i[t + 1],
      L = i[n + 2] - i[t + 2],
      d = o * L - c * l,
      f = c * Q - s * L,
      h = s * l - o * Q;
    if (d * d + f * f + h * h < 1e-20) return;
    d * (r[t] + r[a] + r[n]) +
      f * (r[t + 1] + r[a + 1] + r[n + 1]) +
      h * (r[t + 2] + r[a + 2] + r[n + 2]) >=
    0
      ? this.i.push(t / 3, a / 3, n / 3)
      : this.i.push(t / 3, n / 3, a / 3);
  }
  quad(t, a, n, i) {
    let r = this.p,
      s = (o, c) =>
        (r[o * 3] - r[c * 3]) ** 2 +
        (r[o * 3 + 1] - r[c * 3 + 1]) ** 2 +
        (r[o * 3 + 2] - r[c * 3 + 2]) ** 2;
    s(t, n) <= s(a, i)
      ? (this.tri(t, a, n), this.tri(t, n, i))
      : (this.tri(t, a, i), this.tri(a, n, i));
  }
  strip(t, a, n = !1) {
    let i = t.length;
    for (let r = 0; r < i - (n ? 0 : 1); r++) {
      let s = (r + 1) % i;
      this.quad(t[r], t[s], a[s], a[r]);
    }
  }
  planar(t, a, n, i = this.chart()) {
    let r = [],
      s = [],
      o = [],
      c = q.norm([t[6], t[7], t[8]]),
      Q = (L) => {
        r.push(L[0], L[1]),
          o.push(this.v(O.pt(t, [L[0], L[1], 0]), c, L[0], L[1], i));
      };
    a.forEach(Q);
    for (let L of n) s.push(r.length / 2), L.forEach(Q);
    let l = S8(r, s);
    for (let L = 0; L < l.length; L += 3)
      this.tri(o[l[L]], o[l[L + 1]], o[l[L + 2]]);
    return o;
  }
  add(t, a) {
    a && (t = t.clone().apply(a));
    let n = this.verts,
      i = this.charts;
    for (let r of ["p", "n", "u"])
      for (let s = 0; s < t[r].length; s++) this[r].push(t[r][s]);
    for (let r of t.c) this.c.push(r + i);
    for (let r of t.i) this.i.push(r + n);
    return (
      (this.charts += t.charts),
      t.rods &&
        (this.rods ||= []).push(
          ...t.rods.map((r) => ({ ...r, p: r.p.map((s) => s.slice()) })),
        ),
      this
    );
  }
  clone() {
    let t = new e();
    for (let a of ["p", "n", "u", "c", "i"]) t[a] = this[a].slice();
    return (
      (t.charts = this.charts),
      this.rods &&
        (t.rods = this.rods.map((a) => ({
          ...a,
          p: a.p.map((n) => n.slice()),
          r: a.r.slice(),
        }))),
      t
    );
  }
  apply(t) {
    let a = O.det(t),
      n = Math.cbrt(Math.abs(a)),
      i = O.inv(t),
      r = this.p,
      s = this.n;
    for (let o = 0; o < r.length; o += 3) {
      let c = O.pt(t, [r[o], r[o + 1], r[o + 2]]);
      (r[o] = c[0]), (r[o + 1] = c[1]), (r[o + 2] = c[2]);
      let Q = s[o],
        l = s[o + 1],
        L = s[o + 2],
        d = q.norm([
          i[0] * Q + i[1] * l + i[2] * L,
          i[3] * Q + i[4] * l + i[5] * L,
          i[6] * Q + i[7] * l + i[8] * L,
        ]);
      (s[o] = d[0]), (s[o + 1] = d[1]), (s[o + 2] = d[2]);
    }
    if (this.rods)
      for (let o of this.rods)
        (o.p = o.p.map((c) => O.pt(t, c))), (o.r = o.r.map((c) => c * n));
    if (Math.abs(n - 1) > 1e-9)
      for (let o = 0; o < this.u.length; o++) this.u[o] *= n;
    if (a < 0)
      for (let o = 0; o < this.i.length; o += 3) {
        let c = this.i[o + 1];
        (this.i[o + 1] = this.i[o + 2]), (this.i[o + 2] = c);
      }
    return this;
  }
  move(t, a, n) {
    return this.apply(O.move(t, a, n));
  }
  deform(t) {
    let a = this.p,
      n = this.n,
      i = 2e-5;
    if (this.rods) for (let r of this.rods) r.p = r.p.map((s) => t(s));
    for (let r = 0; r < a.length; r += 3) {
      let s = [a[r], a[r + 1], a[r + 2]],
        o = [n[r], n[r + 1], n[r + 2]],
        c = q.norm(q.cross(Math.abs(o[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], o)),
        Q = q.cross(o, c),
        l = t(s),
        L = q.sub(t(q.mad(s, c, i)), t(q.mad(s, c, -i))),
        d = q.sub(t(q.mad(s, Q, i)), t(q.mad(s, Q, -i))),
        f = q.norm(q.cross(L, d));
      (a[r] = l[0]),
        (a[r + 1] = l[1]),
        (a[r + 2] = l[2]),
        f[0] === f[0] && ((n[r] = f[0]), (n[r + 1] = f[1]), (n[r + 2] = f[2]));
    }
    return this;
  }
  subdivide(t) {
    for (let a = 0; a < 9; a++) {
      let n = new Map(),
        i = this.i,
        r = [],
        s = this.p,
        o = (l, L) =>
          Math.hypot(
            s[l * 3] - s[L * 3],
            s[l * 3 + 1] - s[L * 3 + 1],
            s[l * 3 + 2] - s[L * 3 + 2],
          ),
        c = (l, L) => {
          if (o(l, L) <= t) return -1;
          let d = l < L ? l + "_" + L : L + "_" + l,
            f = n.get(d);
          if (f === void 0) {
            let h = (u, b) => {
              let m = [];
              for (let y = 0; y < b; y++)
                m.push((u[l * b + y] + u[L * b + y]) / 2);
              return m;
            };
            (f = this.v(
              h(s, 3),
              q.norm(h(this.n, 3)),
              ...h(this.u, 2),
              this.c[l],
            )),
              n.set(d, f);
          }
          return f;
        },
        Q = !1;
      for (let l = 0; l < i.length; l += 3) {
        let L = i[l],
          d = i[l + 1],
          f = i[l + 2],
          h = c(L, d),
          u = c(d, f),
          b = c(f, L),
          m = (h >= 0) + (u >= 0) + (b >= 0);
        m && (Q = !0);
        let y = (...p) => r.push(...p);
        m
          ? m === 3
            ? y(L, h, b, h, d, u, b, u, f, h, u, b)
            : m === 1
              ? h >= 0
                ? y(L, h, f, h, d, f)
                : u >= 0
                  ? y(d, u, L, u, f, L)
                  : y(f, b, d, b, L, d)
              : h < 0
                ? y(f, b, u, b, L, d, b, d, u)
                : u < 0
                  ? y(L, h, b, h, d, f, h, f, b)
                  : y(d, u, h, u, f, L, u, L, h)
          : y(L, d, f);
      }
      if (((this.i = r), !Q)) break;
    }
    return this;
  }
  bounds() {
    let t = [1e9, 1e9, 1e9],
      a = [-1e9, -1e9, -1e9];
    for (let n = 0; n < this.p.length; n++) {
      let i = n % 3;
      this.p[n] < t[i] && (t[i] = this.p[n]),
        this.p[n] > a[i] && (a[i] = this.p[n]);
    }
    return { lo: t, hi: a };
  }
  smooth(t = 60) {
    let a = this.p,
      n = this.i,
      i = (Q) =>
        Math.round(a[Q * 3] * 1e5) +
        "," +
        Math.round(a[Q * 3 + 1] * 1e5) +
        "," +
        Math.round(a[Q * 3 + 2] * 1e5),
      r = new Map(),
      s = Math.cos((t * Math.PI) / 180),
      o = [];
    for (let Q = 0; Q < n.length; Q += 3) {
      let l = (b) => [
          a[n[Q + b] * 3],
          a[n[Q + b] * 3 + 1],
          a[n[Q + b] * 3 + 2],
        ],
        L = l(0),
        d = l(1),
        f = l(2),
        h = q.cross(q.sub(d, L), q.sub(f, L)),
        u = q.norm(h);
      o.push({ x: h, un: u });
      for (let b = 0; b < 3; b++) {
        let m = i(n[Q + b]),
          y = r.get(m);
        y || r.set(m, (y = [])), y.push(Q / 3);
      }
    }
    let c = new Set();
    for (let Q = 0; Q < n.length; Q++) {
      let l = n[Q];
      if (c.has(l)) continue;
      c.add(l);
      let L = o[(Q / 3) | 0].un,
        d = [0, 0, 0];
      for (let f of r.get(i(l)))
        q.dot(o[f].un, L) >= s && (d = q.add(d, o[f].x));
      (d = q.norm(d)),
        (this.n[l * 3] = d[0]),
        (this.n[l * 3 + 1] = d[1]),
        (this.n[l * 3 + 2] = d[2]);
    }
    return this;
  }
};
var {
  abs: A8,
  max: Za,
  min: pn,
  cos: bn,
  sin: mn,
  PI: E8,
  hypot: y5,
  sqrt: rE,
  sign: Qu,
} = Math;
function m1(e, t, { wrap: a = 0, chartAt: n = [] } = {}) {
  let i = new I2(),
    r = e.length,
    s = (d) => {
      let f = e[d],
        h = e[d + 1],
        u = h[0] - f[0],
        b = h[1] - f[1],
        m = y5(u, b) || 1;
      return [b / m, -u / m];
    },
    o = null,
    c = -1,
    Q = null,
    l = 0,
    L = 1;
  for (let d = 0; d < r - 1; d++) {
    let x = function (M, v) {
        let k = [];
        for (let w = 0; w <= t; w++) {
          let S = (w / t) * 2 * E8 + E8,
            A = mn(S),
            C = bn(S);
          k.push(
            i.v(
              [M[0] * A, M[1], M[0] * C],
              q.norm([v[0] * A, v[1], v[0] * C]),
              b ? M[0] * A * (u[1] < 0 ? -1 : 1) : S * L,
              b ? -M[0] * C : l,
              c,
            ),
          );
        }
        return k;
      },
      f = e[d],
      h = e[d + 1],
      u = s(d),
      b = A8(u[1]) > 0.82,
      m = y5(f[0] - h[0], f[1] - h[1]);
    if (m < 1e-8) continue;
    let y = !f[2] && d ? m9(u, s(d - 1)) : u,
      p = !h[2] && d < r - 2 ? m9(u, s(d + 1)) : u;
    if (Q !== b || f[2] || n.includes(d)) {
      if (Q !== b || n.includes(d)) {
        (Q = b), (c = i.chart()), (l = 0), (L = 0);
        for (
          let M = d;
          M < r && (M === d || A8(s(pn(M - 1, r - 2))[1]) > 0.82 === b);
          M++
        )
          L = Za(L, e[M][0]);
      }
      o = x(f, y);
    }
    l += m;
    let g = x(h, p);
    i.strip(o, g), (o = g);
  }
  return i;
}
var m9 = (e, t) => {
  let a = e[0] + t[0],
    n = e[1] + t[1],
    i = y5(a, n) || 1;
  return [a / i, n / i];
};
var g9 = { tol: 22e-5 };
var Y4 = (e, t, a = g9.tol) =>
  e <= 1e-6
    ? 1
    : Math.max(
        1,
        Math.ceil(
          Math.abs(t) / (2 * Math.acos(Math.max(0.2, 1 - a / e))) - 1e-6,
        ),
      );
var gn = (e, t, a, n, i, r, s, o, c) => ({
  x: e,
  y: t,
  nx: a,
  ny: n,
  r: i,
  mx: r,
  my: s,
  conv: o,
  edge: c,
});
function xe(
  e,
  { min: t = 5e-4, segs: a = 0, open: n = !1, tol: i = g9.tol } = {},
) {
  let r = e.length,
    s = [],
    o = (Q) => (Q + r) % r,
    c = (Q, l) => {
      let L = l[0] - Q[0],
        d = l[1] - Q[1],
        f = Math.hypot(L, d) || 1;
      return [L / f, d / f, f];
    };
  for (let Q = 0; Q < r; Q++) {
    let l = e[Q];
    if (n && (Q === 0 || Q === r - 1)) {
      let E = Q ? c(e[Q - 1], l) : c(l, e[1]);
      s.push(gn(l[0], l[1], E[1], -E[0], 0, E[1], -E[0], !0, Q));
      continue;
    }
    let L = c(e[o(Q - 1)], l),
      d = c(l, e[o(Q + 1)]),
      f = [L[1], -L[0]],
      h = [d[1], -d[0]],
      u = L[0] * d[1] - L[1] * d[0],
      b = L[0] * d[0] + L[1] * d[1],
      m = Math.atan2(u, b),
      y = 1 / Math.max(0.05, 1 + b),
      p = [(f[0] + h[0]) * y, (f[1] + h[1]) * y];
    if (Math.abs(m) < 1e-4) {
      s.push(gn(l[0], l[1], h[0], h[1], 1e9, h[0], h[1], !0, Q));
      continue;
    }
    let g = Math.max(l[2] || 0, t),
      x = Math.tan(Math.abs(m) / 2),
      M = Math.min(L[2], d[2]) * 0.499;
    g * x > M && (g = M / x);
    let v = g * x,
      k = m > 0,
      w = k ? 1 : -1,
      S = [l[0] - L[0] * v, l[1] - L[1] * v],
      A = [S[0] - f[0] * g * w, S[1] - f[1] * g * w],
      C = a || Y4(g, m, i);
    for (let E = 0; E <= C; E++) {
      let R = (m * E) / C,
        Z = Math.cos(R),
        U = Math.sin(R),
        P = f[0] * Z - f[1] * U,
        z = f[0] * U + f[1] * Z;
      s.push(
        gn(
          A[0] + P * g * w,
          A[1] + z * g * w,
          P,
          z,
          g,
          p[0],
          p[1],
          k,
          E === C ? Q : -1,
        ),
      );
    }
  }
  return (s.pts = e), (s.open = n), s;
}
var q2 = (e, t, a = 0, n) =>
  xe(
    [
      [-e / 2, -t / 2, a],
      [e / 2, -t / 2, a],
      [e / 2, t / 2, a],
      [-e / 2, t / 2, a],
    ],
    n,
  );
function Mn(e, t) {
  if (e.conv ? t > e.r : -t > e.r) {
    let a = e.conv ? 1 : -1;
    return [
      e.x - e.nx * e.r * a - e.mx * (t - e.r * a),
      e.y - e.ny * e.r * a - e.my * (t - e.r * a),
    ];
  }
  return [e.x - e.nx * t, e.y - e.ny * t];
}
function C8(e, t, a, n = 0) {
  let i = Math.cos(n),
    r = Math.sin(n),
    s = (c, Q) => [c * i - Q * r, c * r + Q * i],
    o = e.map((c) => {
      let Q = s(c.x, c.y),
        l = s(c.nx, c.ny),
        L = s(c.mx, c.my);
      return {
        ...c,
        x: Q[0] + t,
        y: Q[1] + a,
        nx: l[0],
        ny: l[1],
        mx: L[0],
        my: L[1],
      };
    });
  return (o.pts = e.pts), o;
}
var y9 = (e) => {
  let t = e.map((a) => ({ ...a, x: -a.x, nx: -a.nx, mx: -a.mx })).reverse();
  return (t.pts = e.pts), t;
};
var T8 = (e, t) => e.map((a) => Mn(a, t));
function I8(e, t, a) {
  let n = C8(a.c, a.at?.[0] || 0, a.at?.[1] || 0, a.rot || 0),
    i = a.bevel ?? 6e-4,
    r = a.depth ?? 0.002,
    s = a.segs || Y4(i, Math.PI / 2),
    o = [0, 0, 1],
    c = a.floor === !1 ? 0 : a.fillet || 0,
    Q = Math.tan(((a.draft || 0) * Math.PI) / 180);
  if (!a.rimOnly) {
    let l = e.chart(),
      L = [0];
    for (let m = 0; m < n.length; m++) {
      let y = (m + 1) % n.length;
      L.push(L[m] + Math.hypot(n[y].x - n[m].x, n[y].y - n[m].y));
    }
    let d = (m, y, p) => {
        let g = [];
        for (let x = 0; x <= n.length; x++) {
          let M = n[x % n.length],
            v = Mn(M, m);
          g.push(
            e.v(
              O.pt(t, [v[0], v[1], -y]),
              q.norm(
                O.dir(t, [
                  -M.nx * p,
                  -M.ny * p,
                  Math.sqrt(Math.max(0, 1 - p * p)),
                ]),
              ),
              L[x],
              y,
              l,
            ),
          );
        }
        return g;
      },
      f = null,
      h = (m) => {
        f && e.strip(f, m), (f = m);
      };
    if (i > 0)
      for (let m = 0; m <= s; m++) {
        let y = ((m / s) * Math.PI) / 2;
        h(d(-i + i * Math.sin(y), i - i * Math.cos(y), Math.sin(y)));
      }
    else h(d(0, 0, 1));
    let u = r - c;
    if (u > i + 1e-7) {
      let m = a.wallSegs || 1;
      for (let y = 1; y <= m; y++) {
        let p = i + ((u - i) * y) / m;
        h(d((p - i) * Q, p, 1));
      }
    }
    let b = Math.max(0, u - i) * Q;
    if (c) {
      let m = a.fs || Y4(c, Math.PI / 2);
      for (let y = 1; y <= m; y++) {
        let p = ((y / m) * Math.PI) / 2;
        h(d(b + c * (1 - Math.cos(p)), u + c * Math.sin(p), Math.cos(p)));
      }
    }
    if (a.floor !== !1) {
      let m = O.chain(
          t,
          O.move(a.at?.[0] || 0, a.at?.[1] || 0, -r),
          O.rz(a.rot || 0),
        ),
        y = [];
      for (let p of a.holes || []) y.push(I8(e, m, p));
      e.planar(
        m,
        T8(a.c, b + c),
        y.map((p) => p.slice().reverse()),
      );
    }
  }
  return T8(n, a.rimOnly ? 0 : -i);
}
function N2(e, t, a = {}) {
  let n = (x) =>
    (x || [])
      .filter((M) => M.floor === !1 && M.depth >= t - 1e-7)
      .map((M) => ({
        c: y9(C8(M.c, M.at?.[0] || 0, M.at?.[1] || 0, M.rot || 0)),
        rimOnly: !0,
      }));
  a = { ...a, backHoles: [...(a.backHoles || []), ...n(a.holes)] };
  let i = new I2(),
    r = a.bevel ?? 0.001,
    s = a.bevelBack ?? r,
    o = e.length,
    c = a.segs || Y4(r, Math.PI / 2),
    Q = a.segs || Y4(s, Math.PI / 2),
    l = Math.PI / 2,
    L = (x, M, v, k) => {
      let w = i.chart(),
        S = x ? 1 : -1,
        A = x ? t : 0,
        C = x ? O.move(0, 0, t) : [-1, 0, 0, 0, 1, 0, 0, 0, -1, 0, 0, 0],
        E = null;
      if (M > 0)
        for (let U = 0; U <= v; U++) {
          let P = (U / v) * l,
            z = Math.cos(P),
            B = Math.sin(P),
            N = [];
          for (let D = 0; D <= o; D++) {
            let V = e[D % o],
              F = Mn(V, M * (1 - z)),
              G = M * 0.35 * (1 - B);
            N.push(
              i.v(
                [F[0], F[1], A - S * M * (1 - B)],
                [V.nx * z, V.ny * z, S * B],
                S * (F[0] + V.nx * G),
                F[1] + V.ny * G,
                w,
              ),
            );
          }
          E && i.strip(E, N), (E = N);
        }
      let R = (k || []).map((U) => I8(i, C, U).slice().reverse()),
        Z = T8(e, M);
      x || (Z = Z.map((U) => [-U[0], U[1]]).reverse()), i.planar(C, Z, R, w);
    },
    d = a.capBack === !1 && !a.bevelBack ? 0 : s,
    f = a.capFront === !1 && !a.bevelFront ? t : t - r,
    h = i.chart(),
    u = 0,
    b = 0;
  for (; b < o && e[b].edge < 0; ) b++;
  b === o && (b = 0);
  let m = null,
    y = (d + f) / 2,
    p = a.depthSegs
      ? Array.from(
          { length: a.depthSegs + 1 },
          (x, M) => d + ((f - d) * M) / a.depthSegs,
        )
      : [d, f],
    g = (x) => p.map((M) => i.v([x.x, x.y, M], [x.nx, x.ny, 0], u, M, h));
  for (let x = 0; x < o; x++) {
    let M = (b + x) % o,
      v = (M + 1) % o,
      k = e[M],
      w = e[v],
      S = Math.hypot(w.x - k.x, w.y - k.y),
      A = k.edge >= 0 && Math.abs(k.nx * w.nx + k.ny * w.ny - 1) < 1e-6,
      C = A && a.facet?.[k.edge];
    if (
      (A &&
        x &&
        (S > 0.06 || C || u > 0.3) &&
        ((h = i.chart()), (u = 0), (m = null)),
      C)
    ) {
      let Z = [e.pts[k.edge], e.pts[(k.edge + 1) % e.pts.length]],
        U = [(Z[0][0] + Z[1][0]) / 2, (Z[0][1] + Z[1][1]) / 2],
        P = (w.x - k.x) / S,
        z = (w.y - k.y) / S,
        B = O.frame([P, z, 0], [0, 0, 1], [z, -P, 0], [U[0], U[1], y]),
        N = (Y) => (Y.x - U[0]) * P + (Y.y - U[1]) * z,
        D = N(k),
        V = N(w),
        F = d - y,
        G = f - y;
      i.planar(
        B,
        [
          [D, F],
          [V, F],
          [V, G],
          [D, G],
        ],
        C.map((Y) => I8(i, B, Y).slice().reverse()),
        h,
      ),
        (h = i.chart()),
        (u = 0),
        (m = null);
      continue;
    }
    let E = m || g(k);
    u += S;
    let R = g(w);
    for (let Z = 0; Z < p.length - 1; Z++)
      i.quad(E[Z], R[Z], R[Z + 1], E[Z + 1]);
    m = R;
  }
  return (
    a.capBack !== !1 && L(!1, s, Q, a.backHoles),
    a.capFront !== !1 && L(!0, r, c, a.holes),
    i
  );
}
var {
  min: He,
  max: l3,
  abs: ne,
  sin: de,
  cos: w4,
  PI: i2,
  hypot: J4,
  round: hR,
  floor: uR,
  sqrt: Ua,
  sign: k5,
} = Math;
var H = (e) => e / 1e3;
export {
  xe as roundedProfile,
  N2 as extrudeProfile,
  m1 as lathe,
  q2 as boxProfile,
  Ce as Seeded,
  H as mm,
  He as minimum,
  K as smoothstep,
};
