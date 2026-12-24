/* Kıvılcım devre motoru: düğüm gerilimleri yöntemi (MNA) + Newton + geri Euler */
(function (root) {
'use strict';
const P2 = [[0, 0], [4, 0]], P3 = [[0, 0], [2, -2], [2, 2]], PG = [[0, -1], [0, 1], [4, 0]];
const p = (k, u, d, min, max, log) => ({ k, u, d, min, max, log });
const LEDS = { red: [1.9, '#ff3b30'], yellow: [2.05, '#ffc400'], green: [2.2, '#22c55e'], blue: [3.0, '#3b82f6'], white: [3.1, '#ffffff'] };
const DEF = {
  bat: { g: 'source', pins: P2, props: [p('V', 'V', 9, 0, 48)] },
  ac: { g: 'source', pins: P2, props: [p('V', 'V', 10, 0, 400), p('f', 'Hz', 50, 0.1, 20000, 1)] },
  sq: { g: 'source', pins: P2, props: [p('V', 'V', 5, 0, 48), p('f', 'Hz', 1, 0.1, 20000, 1), p('d', '%', 50, 1, 99)] },
  gnd: { g: 'source', pins: [[0,0]], props: [] },
  res: { g: 'basic', pins: P2, props: [p('R', 'Ω', 1000, 0.1, 10000000, 1)] },
  pot: { g: 'basic', pins: [[0,0],[4,0],[2,2]], props: [p('R', 'Ω', 10000, 10, 1000000, 1), p('k', '%', 50, 0, 100)] },
  cap: { g: 'basic', pins: P2, props: [p('C', 'F', 0.0001, 1e-12, 1, 1)] },
  ind: { g: 'basic', pins: P2, props: [p('L', 'H', 0.1, 0.000001, 100, 1)] },
  trafo: { g: 'basic', pins: [[0,0],[0,4],[4,0],[4,4]], props: [p('n', '×', 0.5, 0.01, 20, 1)] },
  sw: { g: 'basic', pins: P2, props: [], on: 0 },
  btn: { g: 'basic', pins: P2, props: [] },
  spdt: { g: 'basic', pins: [[0,0],[4,-1],[4,1]], props: [], on: 0 },
  fuse: { g: 'basic', pins: P2, props: [p('A', 'A', 1, 0.05, 63, 1)] },
  rly: { g: 'basic', pins: [[0,0],[0,4],[3,4],[2,0],[4,0]], props: [p('V', 'V', 5, 3, 48)] },
  lamp: { g: 'output', pins: P2, props: [p('V', 'V', 9, 1, 400), p('W', 'W', 1, 0.05, 200, 1)] },
  led: { g: 'output', pins: P2, props: [{ k: 'c', d: 'red', opts: Object.keys(LEDS) }] },
  motor: { g: 'output', pins: P2, props: [p('V', 'V', 6, 1, 48), p('R', 'Ω', 30, 1, 1000, 1)] },
  buz: { g: 'output', pins: P2, props: [p('V', 'V', 5, 1, 24)] },
  ldr: { g: 'sensor', pins: P2, props: [p('x', '%', 50, 0, 100)] },
  ntc: { g: 'sensor', pins: P2, props: [p('T', '°C', 25, -20, 120)] },
  dio: { g: 'semi', pins: P2, props: [] },
  zen: { g: 'semi', pins: P2, props: [p('Vz', 'V', 5.1, 2, 100)] },
  npn: { g: 'semi', pins: P3, props: [p('b', '', 100, 10, 500)] },
  pnp: { g: 'semi', pins: P3, props: [p('b', '', 100, 10, 500)] },
  nmos: { g: 'semi', pins: P3, props: [p('Vt', 'V', 2, 0.5, 5)] },
  opa: { g: 'semi', pins: PG, props: [p('hi', 'V', 12, 1, 30), p('lo', 'V', -12, -30, 0)] },
  t555: { g: 'semi', pins: [[0,0],[0,2],[0,4],[2,-2],[2,6],[5,2]], props: [] },
  lin: { g: 'logic', pins: [[0,0]], props: [], on: 0 },
  lout: { g: 'logic', pins: [[0,0]], props: [] },
  not: { g: 'logic', pins: P2, props: [], gate: a => !a },
  and: { g: 'logic', pins: PG, props: [], gate: (a, b) => a && b },
  or: { g: 'logic', pins: PG, props: [], gate: (a, b) => a || b },
  nand: { g: 'logic', pins: PG, props: [], gate: (a, b) => !(a && b) },
  nor: { g: 'logic', pins: PG, props: [], gate: (a, b) => !(a || b) },
  xor: { g: 'logic', pins: PG, props: [], gate: (a, b) => a !== b },
  vm: { g: 'meter', pins: P2, props: [] },
  am: { g: 'meter', pins: P2, props: [] },
  txt: { g: 'meter', pins: [], props: [{ k: 's', d: '', text: 1 }] }
};
const VT = 0.02585;
const make = (t, x, y, r, v) => {
  if (t === 'w') throw Error('use wire()');
  const c = { t, x, y, r: r || 0, v: {} };
  for (const q of DEF[t].props) c.v[q.k] = v && v[q.k] !== undefined ? v[q.k] : q.d;
  if (DEF[t].on !== undefined) c.on = v && v.on ? 1 : 0;
  return c;
};
const wire = (x, y, x2, y2) => ({ t: 'w', x, y, x2, y2 });
const rot = (q, r) => { let [x, y] = q; for (let i = 0; i < (r || 0); i++) [x, y] = [-y, x]; return [x, y]; };
const pins = c => c.t === 'w' ? [[c.x, c.y], [c.x2, c.y2]] : DEF[c.t].pins.map(q => { const a = rot(q, c.r); return [c.x + a[0], c.y + a[1]]; });
const build = list => list.map(a => a[0] === 'w' ? wire(a[1], a[2], a[3], a[4]) : make(...a));
const clean = cs => cs.map(c => c.t === 'w' ? { t: 'w', x: c.x, y: c.y, x2: c.x2, y2: c.y2 } : { t: c.t, x: c.x, y: c.y, r: c.r, v: { ...c.v }, ...(c.on !== undefined ? { on: c.on } : {}) });

// Dışarıdan gelen (kayıtlı ya da içe aktarılan) devreyi güvenli hale getirir: tanınmayan parça atılır, değerler sınıra çekilir
const MAX_PARTS = 600;
const sanitize = list => {
  const at = n => typeof n === 'number' && isFinite(n) && Math.abs(n) <= 1000 ? Math.round(n) : null, o = [];
  for (const c of Array.isArray(list) ? list.slice(0, MAX_PARTS) : []) {
    if (!c || typeof c !== 'object') continue;
    const x = at(c.x), y = at(c.y); if (x === null || y === null) continue;
    if (c.t === 'w') { const a = at(c.x2), b = at(c.y2); if (a !== null && b !== null && (a !== x || b !== y)) o.push(wire(x, y, a, b)); continue; }
    if (!Object.prototype.hasOwnProperty.call(DEF, c.t)) continue;
    const v = {}, s = c.v && typeof c.v === 'object' ? c.v : {};
    for (const q of DEF[c.t].props) {
      const k = s[q.k];
      if (q.opts) v[q.k] = q.opts.includes(k) ? k : q.d;
      else if (q.text) v[q.k] = String(k === undefined || k === null ? q.d : k).slice(0, 60);
      else v[q.k] = typeof k === 'number' && isFinite(k) ? Math.max(q.min, Math.min(q.max, k)) : q.d;
    }
    v.on = c.on; o.push(make(c.t, x, y, [0, 1, 2, 3].includes(c.r) ? c.r : 0, v));
  }
  return o;
};

function pnj(vn, vo, vt, vc) {
  if (vn > vc && Math.abs(vn - vo) > 2 * vt) {
    if (vo > 0) { const a = 1 + (vn - vo) / vt; return a > 0 ? vo + vt * Math.log(a) : vc; }
    return vt * Math.log(vn / vt);
  }
  return vn;
}
// Birinci derece gecikme: değer, tau saniyelik zaman sabitiyle hedefe yaklaşır (adım boyundan bağımsız)
const ease = (v, to, dt, tau) => (v || 0) + (to - (v || 0)) * (1 - Math.exp(-dt / tau));
// T saniyelik ilerleme için adım: h = istenen adım, max = doğruluk için aşılmaması gereken adım (dalga kaynağı ya da LC salınımı yoksa sınırsız)
const plan = (cs, T) => {
  let max = Infinity, L = Infinity, Cm = Infinity;
  for (const c of cs) {
    if (c.t === 'ac') max = Math.min(max, 1 / (c.v.f * 60));
    if (c.t === 'sq') max = Math.min(max, Math.min(1 / 60, Math.min(c.v.d, 100 - c.v.d) / 300) / c.v.f);
    if (c.t === 'ind') L = Math.min(L, c.v.L); if (c.t === 'cap') Cm = Math.min(Cm, c.v.C);
  }
  const lc = Math.sqrt(L * Cm) / 100; if (lc >= 5e-5) max = Math.min(max, lc); // daha hızlı salınım ekranda zaten görülmez
  return { h: Math.min(1e-3, Math.max(T, 1e-9) / 40, max), max };
};
const onSeg = (a, x1, y1, x2, y2) => {
  const cr = (x2 - x1) * (a[1] - y1) - (y2 - y1) * (a[0] - x1); if (Math.abs(cr) > 1e-9) return false;
  return a[0] >= Math.min(x1, x2) && a[0] <= Math.max(x1, x2) && a[1] >= Math.min(y1, y2) && a[1] <= Math.max(y1, y2);
};

class Sim {
  constructor(cs) { this.cs = cs || []; this.t = 0; this.reset(); }
  reset() {
    this.t = 0; this.short = false; this.events = []; this.flip = new Set();
    for (const c of this.cs) { c.s = {}; c.i = 0; c.pi = []; c.u = 0; c.dead = false; }
    this.rebuild(true);
  }
  rebuild(fresh) {
    const old = this.map, oldV = this.V, map = new Map(), pts = [];
    const id = q => { const k = q[0] + ',' + q[1]; let n = map.get(k); if (n === undefined) { n = pts.length; map.set(k, n); pts.push(q); } return n; };
    for (const c of this.cs) { if (!c.s) { c.s = {}; c.i = 0; c.pi = []; c.u = 0; } c.N = pins(c).map(id); }
    const N = pts.length, uf = Array.from({ length: N + 1 }, (_, i) => i);
    const f = a => { while (uf[a] !== a) a = uf[a] = uf[uf[a]]; return a; }, un = (a, b) => { uf[f(a)] = f(b); };
    this.seg = [];
    for (const c of this.cs) {
      if (c.t === 'w') {
        const on = pts.map((q, i) => [i, q]).filter(e => onSeg(e[1], c.x, c.y, c.x2, c.y2));
        on.sort((a, b) => Math.hypot(a[1][0] - c.x, a[1][1] - c.y) - Math.hypot(b[1][0] - c.x, b[1][1] - c.y));
        const oldSeg = c.seg || []; c.seg = [];
        for (let i = 0; i + 1 < on.length; i++) {
          const s = { a: on[i][0], b: on[i + 1][0], p: on[i][1], q: on[i + 1][1], i: 0, ph: oldSeg[i] ? oldSeg[i].ph : 0 };
          const L = Math.hypot(s.p[0] - s.q[0], s.p[1] - s.q[1]); s.g = 1000 / Math.max(L, .5); c.seg.push(s); this.seg.push(s); un(s.a, s.b);
        }
      } else {
        for (let i = 1; i < c.N.length; i++) un(c.N[0], c.N[i]);
        if (c.t === 'gnd' || c.t === 'lin' || c.t === 'lout' || c.t === 'opa' || DEF[c.t].gate) un(c.N[0], N);
      }
    }
    const net = Array.from({ length: N }, (_, i) => i), top = a => { while (net[a] !== a) a = net[a]; return a; };
    for (const q of this.seg) net[top(q.a)] = top(q.b);
    for (const c of this.cs) if (c.t !== 'w' && DEF[c.t].gate) c.net = c.N.map(top); // kabloyla birleşik uçlar aynı hat
    this.anchor = []; const seen = new Set([f(N)]);
    for (const c of this.cs) if (c.t === 'bat' || c.t === 'sq' || c.t === 'ac') { const n = c.N[1], r = f(n); if (!seen.has(r)) { seen.add(r); this.anchor.push(n); } }
    for (let i = 0; i < N; i++) { const r = f(i); if (!seen.has(r)) { seen.add(r); this.anchor.push(i); } }
    this.N = N; this.pts = pts; this.map = map;
    this.A = new Float64Array(N * N); this.B = new Float64Array(N); this.V = new Float64Array(N);
    if (old && oldV && !fresh) for (const [k, n] of map) if (old.has(k)) this.V[n] = oldV[old.get(k)];
    const NL = { dio: 1, led: 1, zen: 1, npn: 1, pnp: 1, nmos: 1, opa: 1 };
    this.nl = this.cs.some(c => NL[c.t]);
  }
  g(a, b, G) { const A = this.A, N = this.N; A[a * N + a] += G; A[b * N + b] += G; A[a * N + b] -= G; A[b * N + a] -= G; }
  // a'dan b'ye eleman içinden akan sabit akım
  is(a, b, I) { this.B[a] -= I; this.B[b] += I; }
  vs(a, b, E, G) { this.g(a, b, G); this.is(a, b, -E * G); }
  d(n, c0, ...gs) { this.B[n] -= c0; for (const [g, a, b] of gs) { this.A[n * this.N + a] += g; if (b >= 0) this.A[n * this.N + b] -= g; } }
  // baypas: toprağa (referansa) göre kaynak
  vr(a, E, G) { this.A[a * this.N + a] += G; this.B[a] += E * G; }

  static R(c) {
    const v = c.v;
    switch (c.t) {
      case 'res': return Math.max(v.R, 1e-3);
      case 'ldr': return 1e6 * Math.pow(10, -v.x / 100 * 4);         // 1 MΩ karanlık → 100 Ω parlak
      case 'ntc': return 1e4 * Math.exp(3950 * (1 / (v.T + 273.15) - 1 / 298.15));
      case 'lamp': return c.dead ? 1e10 : v.V * v.V / v.W;
      case 'motor': return v.R;
      case 'buz': return v.V / 0.02;
      case 'sw': case 'btn': return c.on ? 1e-3 : 1e10;
      case 'fuse': return c.dead ? 1e10 : 2e-3;
      case 'vm': return 1e8;
      case 'am': return 1e-3;
    }
    return 0;
  }
  src(c, t) {
    if (c.t === 'bat') return c.v.V;
    if (c.t === 'ac') return c.v.V * Math.sin(2 * Math.PI * c.v.f * t);
    return ((t * c.v.f) % 1) < c.v.d / 100 ? c.v.V : 0;
  }
  dv(c) { // diyot değişkenleri
    if (c.t === 'led') { const w = 0.06; return [w, 0.02 / Math.exp(LEDS[c.v.c][0] / w)]; }
    return [VT, 1.8e-14];
  }
  stamp(c, dt, t) {
    const n = c.N, V = this.V, s = c.s;
    switch (c.t) {
      case 'w': for (const q of c.seg) this.g(q.a, q.b, q.g); return;
      case 'gnd': this.vr(n[0], 0, 1000); return;
      case 'bat': case 'ac': case 'sq': this.vs(n[0], n[1], this.src(c, t), 200); return;
      case 'pot': { const k = Math.min(.9999, Math.max(.0001, c.v.k / 100)); this.g(n[0], n[2], 1 / (c.v.R * k)); this.g(n[2], n[1], 1 / (c.v.R * (1 - k))); return; }
      case 'cap': { const G = c.v.C / dt; this.vs(n[0], n[1], s.v || 0, G); return; }
      case 'ind': { const G = dt / c.v.L; this.g(n[0], n[1], G); this.is(n[0], n[1], s.i || 0); return; }
      case 'trafo': {
        const L1 = 10, r = c.v.n, L2 = L1 * r * r, M = .9995 * L1 * r, D = L1 * L2 - M * M, a = L2 / D * dt, b = L1 / D * dt, m = -M / D * dt;
        const [p1, p2, s1, s2] = n; this.g(p1, p2, a); this.g(s1, s2, b);
        this.d(p1, 0, [m, s1, s2]); this.d(p2, 0, [-m, s1, s2]); this.d(s1, 0, [m, p1, p2]); this.d(s2, 0, [-m, p1, p2]);
        this.is(p1, p2, s.i1 || 0); this.is(s1, s2, s.i2 || 0);
        this.g(p1, p2, 1e-7); this.g(s1, s2, 1e-7); return;
      }
      case 'spdt': this.g(n[0], n[1], c.on ? 1e-10 : 1000); this.g(n[0], n[2], c.on ? 1000 : 1e-10); return;
      case 'rly': this.g(n[0], n[1], 1 / this.rc(c)); this.g(n[2], n[3], s.on ? 1e-10 : 1000); this.g(n[2], n[4], s.on ? 1000 : 1e-10); return;
      case 'dio': case 'led': case 'zen': {
        if (c.dead) { this.g(n[0], n[1], 1e-10); return; }
        const [vt, Is] = this.dv(c), vc = vt * Math.log(vt / (1.414 * Is)); let raw = V[n[0]] - V[n[1]], v = raw;
        const old = s.vd || 0;
        if (c.t === 'zen' && v < 0) { v = -(pnj(-v - c.v.Vz + .6, -old - c.v.Vz + .6, VT, .6) + c.v.Vz - .6); }
        else v = pnj(v, old, vt, vc);
        if (Math.abs(v - raw) > 1e-3) this.lim = true;
        s.vd = v;
        const e = Math.exp(Math.min(v / vt, 300)); let I = Is * (e - 1), G = Is / vt * e + 1e-10;
        if (c.t === 'zen') { const z = Math.exp(Math.min((-v - c.v.Vz + .6) / VT, 300)) * 1.8e-14 * 45; I -= z; G += z / VT; }
        this.g(n[0], n[1], G); this.is(n[0], n[1], I - G * v); return;
      }
      case 'npn': case 'pnp': {
        const q = c.t === 'npn' ? 1 : -1, [B, C, E] = n, Is = 1e-14, vc = .6, bf = c.v.b, br = 2;
        const r1 = q * (V[B] - V[E]), r2 = q * (V[B] - V[C]);
        const vbe = pnj(r1, s.vbe || 0, VT, vc), vbc = pnj(r2, s.vbc || 0, VT, vc);
        if (Math.abs(vbe - r1) > 1e-3 || Math.abs(vbc - r2) > 1e-3) this.lim = true;
        s.vbe = vbe; s.vbc = vbc;
        const ef = Math.exp(Math.min(vbe / VT, 300)), er = Math.exp(Math.min(vbc / VT, 300));
        const If = Is * (ef - 1), Ir = Is * (er - 1), gf = Is / VT * ef + 1e-11, gr = Is / VT * er + 1e-11;
        const Ic = If - Ir * (1 + 1 / br), Ib = If / bf + Ir / br;
        const cc = q * (Ic - gf * vbe + gr * (1 + 1 / br) * vbc), cb = q * (Ib - gf / bf * vbe - gr / br * vbc);
        this.d(C, cc, [gf, B, E], [-gr * (1 + 1 / br), B, C]);
        this.d(B, cb, [gf / bf, B, E], [gr / br, B, C]);
        this.d(E, -cc - cb, [-gf - gf / bf, B, E], [gr * (1 + 1 / br) - gr / br, B, C]);
        s.ic = q * Ic; s.ib = q * Ib; return;
      }
      case 'nmos': {
        let [G, D, S] = n, sw = V[D] < V[S]; if (sw) [D, S] = [S, D];
        const ds = Math.max(0, V[D] - V[S]); let gs = V[G] - V[S];
        if (s.gs !== undefined && Math.abs(gs - s.gs) > 1) { gs = s.gs + Math.sign(gs - s.gs); this.lim = true; } s.gs = gs;
        const K = .5, ov = gs - c.v.Vt; let I = 0, gm = 0, gd = 1e-9;
        if (ov > 0) { if (ds < ov) { I = K * (ov * ds - ds * ds / 2); gm = K * ds; gd = K * (ov - ds) + 1e-6; } else { I = K / 2 * ov * ov; gm = K * ov; gd = 1e-6; } }
        const c0 = I - gm * gs - gd * ds;
        this.d(D, c0, [gm, G, S], [gd, D, S]); this.d(S, -c0, [-gm, G, S], [-gd, D, S]);
        this.g(G, S, 1e-10); s.id = sw ? -I : I; return;
      }
      case 'opa': {
        const [m, q, o] = n, a = Math.min(200, dt * 6.28e6), raw = (s.vo || 0) + a * (V[q] - V[m]), Go = .1;
        this.g(m, q, 1e-8); this.A[o * this.N + o] += Go;
        if (this.it === 0) s.m = 0;
        else if (s.m === 0) s.m = raw > c.v.hi ? 1 : raw < c.v.lo ? -1 : 0;
        else if ((s.m > 0 && raw < c.v.hi) || (s.m < 0 && raw > c.v.lo)) s.m = 0;
        if (s.m) { s.nv = s.m > 0 ? c.v.hi : c.v.lo; this.B[o] += s.nv * Go; }
        else { this.d(o, -(s.vo || 0) * Go, [-a * Go, q, m]); s.nv = Math.max(c.v.lo, Math.min(c.v.hi, raw)); if (this.it === 0) this.lim = true; }
        return;
      }
      case 't555': {
        const [D, , , VC, G, O] = n; this.g(VC, G, 1 / 5000);
        this.g(n[1], G, 1e-9); this.g(n[2], G, 1e-9);
        this.g(O, s.q ? VC : G, .05); this.g(D, G, s.q ? 1e-9 : .1); return;
      }
      case 'lin': this.vr(n[0], c.on ? 5 : 0, .1); return;
      case 'lout': this.vr(n[0], 0, 1e-6); return;
    }
    if (DEF[c.t].gate) { const k = n.length - 1; for (let i = 0; i < k; i++) this.vr(n[i], 0, 1e-8); this.vr(n[k], s.q ? 5 : 0, .02); return; }
    if (n.length === 2) this.g(n[0], n[1], 1 / Sim.R(c));
  }
  rc(c) { return c.v.V / 0.05; }
  // Seyrek yapıya duyarlı LU: her satırın son dolu sütunu (re) ve her sütunun son dolu satırı (ce) izlenir.
  // Devreler yerel bağlantılı olduğundan matris bantlıdır; boş bölgelere hiç girilmez.
  lu() {
    const n = this.N, A = this.A, b = this.B;
    if (!this.re || this.re.length !== n) { this.re = new Int32Array(n); this.ce = new Int32Array(n); }
    const re = this.re, ce = this.ce; ce.fill(0);
    for (let i = 0; i < n; i++) { let e = i; const o = i * n; for (let j = n - 1; j > i; j--) if (A[o + j] !== 0) { e = j; break; } re[i] = e; for (let j = 0; j <= e; j++) if (A[o + j] !== 0 && ce[j] < i) ce[j] = i; if (ce[i] < i) ce[i] = i; }
    for (let k = 0; k < n; k++) {
      const rm = ce[k]; let m = k, mx = Math.abs(A[k * n + k]);
      for (let i = k + 1; i <= rm; i++) { const a = Math.abs(A[i * n + k]); if (a > mx) { mx = a; m = i; } }
      if (mx < 1e-18) { A[k * n + k] = 1; continue; }
      if (m !== k) {
        const z = Math.max(re[k], re[m]); for (let j = k; j <= z; j++) { const t = A[k * n + j]; A[k * n + j] = A[m * n + j]; A[m * n + j] = t; }
        const t = b[k]; b[k] = b[m]; b[m] = t; const r0 = re[k]; re[k] = re[m]; re[m] = r0; for (let j = k; j <= re[m]; j++) if (ce[j] < m) ce[j] = m;
      }
      const piv = A[k * n + k], e = re[k], ko = k * n; let last = -1;
      for (let i = k + 1; i <= rm; i++) {
        const io = i * n, q = A[io + k]; if (q === 0) continue; const r = q / piv; A[io + k] = 0;
        for (let j = k + 1; j <= e; j++) A[io + j] -= r * A[ko + j];
        if (re[i] < e) re[i] = e; b[i] -= r * b[k]; last = i;
      }
      if (last > 0) for (let j = k + 1; j <= e; j++) if (ce[j] < last) ce[j] = last;
    }
    for (let i = n - 1; i >= 0; i--) { let s = b[i]; const io = i * n; for (let j = i + 1; j <= re[i]; j++) s -= A[io + j] * b[j]; b[i] = s / A[io + i]; }
  }
  step(dt) {
    const N = this.N; if (!N) { this.t += dt; return; }
    this.t += dt; this.iters = 0;
    // Yakınsamadıysa devre bir kararlı durumdan ötekine atlıyordur (ör. flaşör). Düğümler son gerilimlerine bir iletkenlikle
    // bağlanıp adım adım bırakılır: gerçek devredeki küçük sığalar gibi, yeni duruma kesintisiz geçilir.
    if (!this.solve(dt, 0)) {
      for (let g = .1, k = 0; g > 1e-9 && k < 80; k++) { const V = this.V.slice(); if (this.solve(dt, g)) g /= 2; else { this.V.set(V); g *= 6; } }
      this.solve(dt, 0);
    }
    for (let i = 0; i < N; i++) if (!isFinite(this.V[i])) { this.V.fill(0); for (const c of this.cs) c.s = {}; this.events.push({ code: 'unstable' }); break; }
    this.short = false; this.flip.clear();
    for (const c of this.cs) this.post(c, dt);
  }
  // Newton döngüsü; hold: düğümleri başlangıç değerlerine bağlayan iletkenlik
  solve(dt, hold) {
    const N = this.N, V0 = hold ? this.V.slice() : null;
    for (let it = 0, n = hold ? 15 : 60; it < n; it++) {
      this.it = it; this.iters++; this.A.fill(0); this.B.fill(0); this.lim = false;
      for (let i = 0; i < N; i++) { this.A[i * N + i] = 1e-11 + hold; if (hold) this.B[i] = hold * V0[i]; }
      for (const a of this.anchor) this.A[a * N + a] += 1;
      for (const c of this.cs) this.stamp(c, dt, this.t);
      this.lu();
      let e = 0; for (let i = 0; i < N; i++) { const d = Math.abs(this.B[i] - this.V[i]); if (d > e) e = d; }
      const t = this.V; this.V = this.B; this.B = t;
      if (!this.nl || (e < 1e-4 && !this.lim)) return true;
    }
    return false;
  }
  post(c, dt) {
    const n = c.N, V = this.V, s = c.s, D = (a, b) => V[n[a]] - V[n[b]];
    if (c.t === 'w') { for (const q of c.seg) q.i = (V[q.a] - V[q.b]) * q.g; return; }
    if (n.length === 2) c.u = D(0, 1);
    switch (c.t) {
      case 'gnd': c.i = V[n[0]] * 1000; return;
      case 'bat': case 'ac': case 'sq': c.i = (c.u - this.src(c, this.t)) * 200; if (Math.abs(c.i) > 50) { this.short = true; c.hot = true; } else c.hot = false; return;
      case 'pot': { const k = Math.min(.9999, Math.max(.0001, c.v.k / 100)); const a = D(0, 2) / (c.v.R * k), b = D(2, 1) / (c.v.R * (1 - k)); c.pi = [a, -b, b - a]; c.i = a; c.u = D(0, 1); return; }
      case 'cap': c.i = c.v.C / dt * (c.u - (s.v || 0)); s.v = c.u; return;
      case 'ind': s.i = (s.i || 0) + dt / c.v.L * c.u; c.i = s.i; return;
      case 'trafo': {
        const L1 = 10, r = c.v.n, L2 = L1 * r * r, M = .9995 * L1 * r, Q = L1 * L2 - M * M, u = D(0, 1), w = D(2, 3);
        s.i1 = (s.i1 || 0) + dt * (L2 * u - M * w) / Q; s.i2 = (s.i2 || 0) + dt * (L1 * w - M * u) / Q;
        const k = Math.exp(-dt * .5); s.i1 *= k; s.i2 *= k; c.i = s.i1; c.u = u; return;
      }
      case 'spdt': c.pi = [0, 0, 0]; c.i = c.on ? D(0, 2) * 1000 : D(0, 1) * 1000; c.u = 0; return;
      case 'rly': c.u = D(0, 1); c.i = c.u / this.rc(c); { const a = Math.abs(c.u) / c.v.V; if (a > .7) s.on = 1; else if (a < .3) s.on = 0; } return;
      case 'dio': case 'led': case 'zen': {
        if (c.dead) { c.i = 0; return; }
        const [vt, Is] = this.dv(c); c.i = Is * (Math.exp(Math.min(s.vd / vt, 300)) - 1);
        if (c.t === 'zen') c.i -= Math.exp(Math.min((-s.vd - c.v.Vz + .6) / VT, 300)) * 1.8e-14 * 45;
        if (c.t === 'led') { // av: 50 ms'lik ortalama akım. Isınma: 30 mA üstündeki fazla akım birikir (47 mA'de yaklaşık 1 sn, 100 mA'de 0,3 sn)
          s.av = (s.av || 0) + (Math.max(0, c.i) - (s.av || 0)) * Math.min(1, dt / .05);
          s.o = Math.max(0, (s.o || 0) + dt * (c.i > .03 ? (c.i - .03) / .02 : -.5)); if (s.o > 1) { c.dead = true; this.events.push({ code: 'ledBurned' }); } }
        return;
      }
      case 'npn': case 'pnp': c.i = s.ic || 0; c.pi = [s.ib, s.ic, -(s.ib + s.ic)]; c.u = D(1, 2); return;
      case 'nmos': c.i = s.id || 0; c.u = D(1, 2); return;
      case 'opa': s.vo = s.nv; c.u = V[n[2]]; c.i = (s.vo - V[n[2]]) * .1; return;
      case 't555': { const g = V[n[4]], vc = V[n[3]] - g; if (vc > 1) { if (V[n[2]] - g < vc / 3) s.q = 1; else if (V[n[1]] - g > vc * 2 / 3) s.q = 0; } else s.q = 0; c.u = V[n[5]] - g; c.i = 0; return; }
      case 'lin': case 'lout': c.u = V[n[0]]; c.i = 0; return;
    }
    if (DEF[c.t].gate) {
      s.h = s.h || []; for (let i = 0; i < n.length - 1; i++) { const v = V[n[i]]; s.h[i] = s.h[i] ? v > 1.8 : v > 2.8; }
      c.u = V[n[n.length - 1]]; c.i = 0;
      // Girişi bu adımda değişen kapı bir sonraki adımı bekler. Hepsi aynı anda değişirse mandallar sonsuza kadar titreşir.
      const q = DEF[c.t].gate(...s.h) ? 1 : 0, k = n.length - 1;
      if (q !== (s.q || 0) && !c.net.some((w, i) => i < k && this.flip.has(w))) { s.q = q; this.flip.add(c.net[k]); }
      return;
    }
    c.i = c.u / Sim.R(c);
    if (c.t === 'lamp') {
      s.b = ease(s.b, c.u * c.i / c.v.W, dt, .025);
      if (s.b > 5 && !c.dead) { c.dead = true; this.events.push({ code: 'lampBurned' }); }
    }
    // Tel ısınması: I² ile ısınır, 2 s zaman sabitiyle soğur. Anma akımının 1,14 katına kadar dayanır, 2 katında 0,8 s'de atar
    if (c.t === 'fuse' && !c.dead) { s.o = ease(s.o, (c.i / c.v.A) ** 2, dt, 2); if (s.o > 1.3) { c.dead = true; this.events.push({ code: 'fuseBlown', A: c.v.A }); } }
    if (c.t === 'motor') { s.w = ease(s.w, c.u / c.v.V, dt, .05); }
  }
}
const api = { Sim, DEF, LEDS, make, wire, build, pins, rot, clean, onSeg, sanitize, plan, MAX_PARTS };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SimCore = api;
})(globalThis);
