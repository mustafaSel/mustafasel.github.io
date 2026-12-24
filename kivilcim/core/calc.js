/* Hesap araçları: saf fonksiyonlar. Metin yok; hata ve uyarılar kod olarak döner (locales/<dil>/tools.json) */
(function (root) {
'use strict';
const TAU = 2 * Math.PI, S3 = Math.sqrt(3), LN2 = Math.log(2);
const E24 = [10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91];
const WATTS = [0.125, 0.25, 0.5, 1, 2, 3, 5, 10, 25, 50, 100];
const PREFIX = { p: -12, n: -9, u: -6, m: -3, 1: 0, k: 3, M: 6, G: 9 };
const AREAS = [0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120];
// PVC yalıtımlı bakır, boru içinde, iki yüklü damar için kaba akım sınırı (yalnızca uyarı amaçlı)
const AMPS = { 0.75: 10, 1: 13.5, 1.5: 17.5, 2.5: 24, 4: 32, 6: 41, 10: 57, 16: 76, 25: 101, 35: 125, 50: 151, 70: 192, 95: 232, 120: 269 };
const COLORS = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white'];
const TOL = { brown: 1, red: 2, green: 0.5, blue: 0.25, violet: 0.1, grey: 0.05, gold: 5, silver: 10 };
const TCR = { black: 250, brown: 100, red: 50, orange: 15, yellow: 25, green: 20, blue: 10, violet: 5, grey: 1 };
const MULT = [...COLORS, 'gold', 'silver'];

class Bad extends Error { constructor(code, field) { super(code); this.code = code; this.field = field; } }
const num = v => typeof v === 'number' ? v : v === null || v === undefined || v === '' ? NaN : Number(v);
const blank = v => v === null || v === undefined || v === '' || (typeof v === 'number' && isNaN(v));

// Girişleri tanıma göre denetler. gt0: sıfırdan büyük, ge0: eksi olamaz, any: her sayı
function check(tool, raw) {
  const v = {};
  for (const q of tool.inputs) {
    if (q.show && !q.show(v)) continue;
    let x = raw ? raw[q.k] : undefined;
    if (q.opts) { x = blank(x) ? q.def : q.opts.find(o => String(o) === String(x)); if (x === undefined) throw new Bad('option', q.k); v[q.k] = x; continue; }
    if (q.text) { x = String(blank(x) ? '' : x).trim(); if (!x) throw new Bad('required', q.k); v[q.k] = x; continue; }
    if (q.list) {
      const a = (Array.isArray(x) ? x : [x]).filter(e => !blank(e) || (typeof e === 'number')).map(num);
      if (!a.length) throw new Bad('required', q.k);
      for (const e of a) { if (isNaN(e)) throw new Bad('number', q.k); one(e, q); }
      v[q.k] = a; continue;
    }
    if (blank(x)) { if (typeof x === 'number') throw new Bad('number', q.k); if (q.optional) { v[q.k] = null; continue; } throw new Bad('required', q.k); }
    x = num(x); if (isNaN(x)) throw new Bad('number', q.k);
    one(x, q); v[q.k] = x;
  }
  return v;
}
function one(x, q) {
  if (!isFinite(x) || Math.abs(x) > 1e15) throw new Bad('range', q.k);
  if (q.sign !== 'any') {
    if (q.sign === 'ge0') { if (x < 0) throw new Bad('negative', q.k); }
    else if (x <= 0) throw new Bad('positive', q.k);
  }
  if (x !== 0 && Math.abs(x) < 1e-18) throw new Bad('range', q.k);
  if (q.int && Math.round(x) !== x) throw new Bad('integer', q.k);
  if (q.min !== undefined && x < q.min) { const e = new Bad('min', q.k); e.limit = q.min; throw e; }
  if (q.max !== undefined && x > q.max) { const e = new Bad('max', q.k); e.limit = q.max; throw e; }
}

// E24 serisinde en yakın değer; yon: 1 yukarı, -1 aşağı, 0 en yakın
function e24(x, dir = 0) {
  if (!(x > 0) || !isFinite(x)) return NaN;
  const d = Math.floor(Math.log10(x)) - 1, c = [];
  for (let k = d - 1; k <= d + 1; k++) for (const e of E24) c.push(Number((e * Math.pow(10, k)).toPrecision(3)));
  const eps = x * 1e-9;
  if (dir > 0) return c.find(q => q >= x - eps);
  if (dir < 0) return c.filter(q => q <= x + eps).pop();
  return c.reduce((a, b) => Math.abs(Math.log(b / x)) < Math.abs(Math.log(a / x)) ? b : a);
}
const out = (k, value, unit = '', more) => ({ k, value, unit, ...more });

const T = [];
const tool = (id, group, inputs, fn, more) => {
  const t = { id, group, inputs, ...more };
  t.run = raw => {
    try { const v = check(t, raw), r = fn(v); for (const o of r.out) if (typeof o.value === 'number' && !isFinite(o.value)) return { error: 'range', field: inputs[0].k }; return r; }
    catch (e) { if (!(e instanceof Bad)) throw e; return { error: e.code, field: e.field, ...(e.limit !== undefined ? { limit: e.limit } : {}) }; }
  };
  T.push(t);
};
const I = (k, unit, def, more) => ({ k, unit, def, ...more });

tool('ohm', 'basic', [I('V', 'V', 9, { optional: true }), I('I', 'A', null, { optional: true }), I('R', 'Ω', 470, { optional: true }), I('P', 'W', null, { optional: true })], v => {
  const g = ['V', 'I', 'R', 'P'].filter(k => v[k] !== null);
  if (g.length < 2) throw new Bad('two', ['V', 'I', 'R', 'P'].find(k => v[k] === null));
  if (g.length > 2) throw new Bad('onlyTwo', g[2]);
  let { V, I: A, R, P } = v; const k = g.join('');
  if (k === 'VI') { R = V / A; P = V * A; } else if (k === 'VR') { A = V / R; P = V * V / R; } else if (k === 'VP') { A = P / V; R = V * V / P; }
  else if (k === 'IR') { V = A * R; P = A * A * R; } else if (k === 'IP') { V = P / A; R = P / (A * A); } else { V = Math.sqrt(P * R); A = Math.sqrt(P / R); }
  const warn = []; if (V > 50) warn.push('dangerVoltage'); if (P > 5) warn.push('bigPower'); else if (P > 0.25 && R >= 1) warn.push('quarterWatt'); if (A > 50) warn.push('hugeCurrent');
  return { out: [out('V', V, 'V'), out('I', A, 'A'), out('R', R, 'Ω'), out('P', P, 'W')], warn };
}, { pick: 2 });

tool('birim', 'basic', [I('x', '', 4.7, { sign: 'any' }), I('from', '', 'k', { opts: Object.keys(PREFIX).sort((a, b) => PREFIX[a] - PREFIX[b]) }), I('to', '', '1', { opts: Object.keys(PREFIX).sort((a, b) => PREFIX[a] - PREFIX[b]) }), I('unit', '', 'Ω', { opts: ['V', 'A', 'Ω', 'W', 'F', 'H', 'Hz'] })], v => {
  const d = PREFIX[v.from] - PREFIX[v.to], sym = p => p === '1' ? '' : p === 'u' ? 'µ' : p, y = Number((v.x * Math.pow(10, d)).toPrecision(12));
  return { out: [out('y', y, sym(v.to) + v.unit, { raw: true }), out('factor', d, '', { raw: true, exp: true })], warn: [] };
});

tool('sp', 'basic', [I('kind', '', 'R', { opts: ['R', 'C', 'L'] }), I('list', '', [1000, 2200], { list: true, unitOf: { R: 'Ω', C: 'F', L: 'H' } })], v => {
  if (v.list.length > 50) throw new Bad('tooMany', 'list');
  const a = v.list.reduce((s, x) => s + x, 0), b = 1 / v.list.reduce((s, x) => s + 1 / x, 0), u = { R: 'Ω', C: 'F', L: 'H' }[v.kind];
  return { out: [out('series', v.kind === 'C' ? b : a, u), out('parallel', v.kind === 'C' ? a : b, u)], warn: v.list.length < 2 ? ['oneValue'] : [] };
});

tool('bolucu', 'basic', [I('Vin', 'V', 9, { sign: 'any' }), I('R1', 'Ω', 1000), I('R2', 'Ω', 2000), I('RL', 'Ω', null, { optional: true })], v => {
  const { Vin, R1, R2, RL } = v, r = RL === null ? R2 : R2 * RL / (R2 + RL), Vout = Vin * r / (R1 + r), A = Vin / (R1 + r), P1 = (Vin - Vout) ** 2 / R1, P2 = Vout ** 2 / R2;
  const warn = []; if (RL !== null && RL < 10 * R2) warn.push('loadLow'); if (Math.max(P1, P2) > 0.25) warn.push('quarterWatt'); if (Math.abs(Vin) > 50) warn.push('dangerVoltage');
  return { out: [out('Vout', Vout, 'V'), ...(RL === null ? [] : [out('Vopen', Vin * R2 / (R1 + R2), 'V')]), out('I', A, 'A'), out('P1', P1, 'W'), out('P2', P2, 'W')], warn };
});

const digit = c => COLORS.indexOf(c);
tool('renkkod', 'basic', [
  I('mode', '', 'read', { opts: ['read', 'find'] }), I('n', '', '4', { opts: ['4', '5', '6'] }),
  I('b1', '', 'yellow', { opts: COLORS, show: v => v.mode === 'read' }), I('b2', '', 'violet', { opts: COLORS, show: v => v.mode === 'read' }),
  I('b3', '', 'black', { opts: COLORS, show: v => v.mode === 'read' && v.n !== '4' }), I('mult', '', 'red', { opts: MULT, show: v => v.mode === 'read' }),
  I('R', 'Ω', 4700, { show: v => v.mode === 'find', min: 0.01, max: 999e9 }),
  I('tol', '', 'gold', { opts: Object.keys(TOL) }), I('tcr', '', 'brown', { opts: Object.keys(TCR), show: v => v.n === '6' })
], v => {
  const nd = v.n === '4' ? 2 : 3, warn = []; let bands, R;
  if (v.mode === 'read') {
    const d = nd === 2 ? [v.b1, v.b2] : [v.b1, v.b2, v.b3], e = v.mult === 'gold' ? -1 : v.mult === 'silver' ? -2 : digit(v.mult);
    R = Number((d.reduce((s, c) => s * 10 + digit(c), 0) * Math.pow(10, e)).toPrecision(6)); bands = [...d, v.mult];
    if (v.b1 === 'black') warn.push('firstBlack');
  } else {
    let e = Math.floor(Math.log10(v.R) + 1e-12) - (nd - 1), m = Math.round(v.R / Math.pow(10, e)); if (m >= Math.pow(10, nd)) { m = Math.round(m / 10); e++; }
    if (e < -2) { e = -2; m = Math.round(v.R * 100); } if (e > 9 || m < 1) throw new Bad('range', 'R');
    R = Number((m * Math.pow(10, e)).toPrecision(6)); if (Math.abs(R / v.R - 1) > 1e-9) warn.push('rounded');
    if (m < Math.pow(10, nd - 1)) warn.push('firstBlack');
    bands = [...String(m).padStart(nd, '0')].map(q => COLORS[+q]); bands.push(e === -1 ? 'gold' : e === -2 ? 'silver' : COLORS[e]);
  }
  bands.push(v.tol); if (v.n === '6') bands.push(v.tcr);
  const t = TOL[v.tol];
  return { bands, out: [out('R', R, 'Ω'), out('tol', t, '%', { pm: true }), out('min', R * (1 - t / 100), 'Ω', { digits: 4 }), out('max', R * (1 + t / 100), 'Ω', { digits: 4 }), ...(v.n === '6' ? [out('tcr', TCR[v.tcr], 'ppm/K', { raw: true })] : [])], warn };
});

tool('fatura', 'energy', [I('W', 'W', 1000, { sign: 'ge0' }), I('n', '', 1, { int: true, max: 100000 }), I('h', 'hour', 3, { sign: 'ge0', max: 24 }), I('d', 'day', 30, { sign: 'ge0', max: 366 }), I('price', 'money/kWh', 3, { sign: 'ge0', localDef: true })], v => {
  const k = v.W * v.n * v.h * v.d / 1000;
  return { out: [out('kwh', k, 'kWh', { raw: true }), out('cost', k * v.price, 'money', { raw: true }), out('year', v.d ? k / v.d * 365 * v.price : 0, 'money', { raw: true })], warn: v.W * v.n > 3680 ? ['socketLimit'] : [] };
});

tool('pil', 'energy', [I('C', 'Ah', 2), I('I', 'A', 0.05), I('eff', '%', 80, { max: 100 })], v => {
  const h = v.C / v.I * v.eff / 100, c = v.I / v.C, warn = [];
  if (c > 1) warn.push('highDrain'); if (h > 24 * 365) warn.push('selfDischarge');
  return { out: [out('h', h, 'hour', { raw: true }), out('d', h / 24, 'day', { raw: true }), out('c', c, 'C', { raw: true })], warn };
});

tool('trafo', 'energy', [I('V1', 'V', 230), I('N1', '', 1000), I('N2', '', 52), I('I2', 'A', 1, { optional: true })], v => {
  const n = v.N2 / v.N1, V2 = v.V1 * n, o = [out('V2', V2, 'V'), out('n', v.N1 / v.N2, '', { raw: true })], warn = [];
  if (v.I2 !== null) o.push(out('I1', v.I2 * n, 'A'), out('S', V2 * v.I2, 'VA'));
  if (V2 > 50 || v.V1 > 50) warn.push('dangerVoltage');
  return { out: o, warn };
});

tool('ucfaz', 'energy', [I('ph', '', '3', { opts: ['3', '1'] }), I('V', 'V', 400), I('I', 'A', 10), I('pf', '', 0.85, { max: 1 })], v => {
  const S = (v.ph === '3' ? S3 : 1) * v.V * v.I, P = S * v.pf, Q = S * Math.sqrt(1 - v.pf * v.pf), warn = [];
  if (v.pf < 0.9) warn.push('lowPf'); if (v.V > 50) warn.push('dangerVoltage');
  return { out: [out('P', P, 'W'), out('Q', Q, 'var'), out('S', S, 'VA'), out('phi', Math.acos(v.pf) * 180 / Math.PI, '°', { raw: true }), ...(v.ph === '3' ? [out('Vf', v.V / S3, 'V')] : [])], warn };
});

// Özdirenç Ω·mm²/m. 20 °C (ders örnekleri) ve tam yükte ısınmış kablo (IEC 60364-5-52 Ek G). Uyarılar sıcak değere bakar.
const RHO = { cu: [0.0175, 0.0225], al: [0.028, 0.036] };
tool('kablo', 'energy', [I('mat', '', 'cu', { opts: ['cu', 'al'] }), I('ph', '', '1', { opts: ['1', '3', 'dc'] }), I('V', 'V', 230), I('I', 'A', 10), I('L', 'm', 20), I('A', 'mm²', 2.5, { opts: AREAS }), I('pf', '', 1, { max: 1, show: v => v.ph !== 'dc' })], v => {
  const pf = v.ph === 'dc' ? 1 : v.pf, k = (v.ph === '3' ? S3 : 2) * v.L * v.I * pf, [cold, hot] = RHO[v.mat], dv = k * cold / v.A, dh = k * hot / v.A, pc = dh / v.V * 100;
  if (pc >= 100) throw new Bad('dropAll', 'L');
  const loss = (v.ph === '3' ? 3 : 2) * hot * v.L / v.A * v.I * v.I, need = k * hot / (0.03 * v.V), std = AREAS.find(a => a >= need - 1e-9);
  const lim = AMPS[v.A] * (v.mat === 'al' ? 0.78 : 1) * (v.ph === '3' ? 0.88 : 1), warn = [];
  if (pc > 5) warn.push('drop5'); else if (pc > 3) warn.push('drop3');
  if (v.I > lim) warn.push('overheat');
  return { out: [out('dv', dv, 'V'), out('pc', dv / v.V * 100, '%'), out('dvHot', dh, 'V'), out('pcHot', pc, '%'), out('Vend', v.V - dh, 'V'), out('loss', loss, 'W'), out('need', std || AREAS[AREAS.length - 1], 'mm²', { raw: true, ...(std ? {} : { more: true }) })], warn, note: 'notDesign' };
});

tool('ledr', 'electronics', [I('Vs', 'V', 9), I('Vf', 'V', 1.9), I('I', 'A', 0.015), I('n', '', 1, { int: true, max: 100 })], v => {
  const d = v.Vs - v.n * v.Vf; if (d <= 1e-9) throw new Bad('ledVoltage', 'Vs');
  const R = d / v.I, E = e24(R, 1), A = d / E, P = d * A, warn = [];
  if (v.I > 0.02) warn.push('ledHigh'); if (d < 1) warn.push('ledMargin'); if (v.Vs > 50) warn.push('dangerVoltage');
  const w = WATTS.find(q => q >= 2 * P - 1e-12);
  return { out: [out('R', R, 'Ω'), out('E', E, 'Ω'), out('Ireal', A, 'A'), out('P', P, 'W'), w ? out('rate', w, 'W', { raw: true }) : out('rate', 2 * P, 'W')], warn };
});

tool('rc', 'electronics', [I('R', 'Ω', 10000), I('C', 'F', 1e-4), I('V', 'V', 9), I('t', 's', 1, { optional: true, sign: 'ge0' })], v => {
  const tau = v.R * v.C, o = [out('tau', tau, 's'), out('full', 5 * tau, 's')];
  if (v.t !== null) { const e = Math.exp(-v.t / tau); o.push(out('up', v.V * (1 - e), 'V'), out('down', v.V * e, 'V')); }
  o.push(out('E', 0.5 * v.C * v.V * v.V, 'J'));
  return { out: o, warn: 0.5 * v.C * v.V * v.V > 1 || v.V > 50 ? ['capEnergy'] : [] };
});

tool('filtre', 'electronics', [I('type', '', 'rc', { opts: ['rc', 'rl'] }), I('pass', '', 'low', { opts: ['low', 'high'] }), I('R', 'Ω', 1000), I('C', 'F', 1e-7, { show: v => v.type === 'rc' }), I('L', 'H', 0.01, { show: v => v.type === 'rl' }), I('f', 'Hz', 1000, { optional: true })], v => {
  const fc = v.type === 'rc' ? 1 / (TAU * v.R * v.C) : v.R / (TAU * v.L), o = [out('fc', fc, 'Hz')];
  if (v.f !== null) { const r = v.f / fc, g = (v.pass === 'low' ? 1 : r) / Math.hypot(1, r); o.push(out('g', g * 100, '%'), out('db', 20 * Math.log10(g), 'dB', { raw: true }), out('ph', (v.pass === 'low' ? 0 : 90) - Math.atan(r) * 180 / Math.PI, '°', { raw: true })); }
  return { out: o, warn: [] };
});

tool('lc', 'electronics', [I('L', 'H', 1e-3), I('C', 'F', 1e-7), I('R', 'Ω', null, { optional: true })], v => {
  const f = 1 / (TAU * Math.sqrt(v.L * v.C)), Z = Math.sqrt(v.L / v.C), o = [out('f', f, 'Hz'), out('X', Z, 'Ω')], warn = [];
  if (v.R !== null) { const Q = Z / v.R; o.push(out('Q', Q, '', { raw: true }), out('bw', f / Q, 'Hz')); if (Q < 0.5) warn.push('overdamped'); }
  return { out: o, warn };
});

tool('bjt', 'electronics', [I('Vin', 'V', 5), I('Vbe', 'V', 0.7), I('Ic', 'A', 0.1), I('b', '', 100), I('k', '×', 3, { min: 1, max: 20 })], v => {
  const d = v.Vin - v.Vbe; if (d <= 1e-9) throw new Bad('baseVoltage', 'Vin');
  const Ib = v.Ic * v.k / v.b, R = d / Ib, E = e24(R, -1), warn = [];
  if (Ib > 0.02) warn.push('pinLimit'); if (v.k < 2) warn.push('lowDrive');
  return { out: [out('Ibmin', v.Ic / v.b, 'A'), out('Ib', Ib, 'A'), out('R', R, 'Ω'), out('E', E, 'Ω'), out('P', 0.2 * v.Ic, 'W')], warn };
});

tool('opamp', 'electronics', [I('type', '', 'non', { opts: ['non', 'inv', 'buf'] }), I('Rf', 'Ω', 4000, { show: v => v.type !== 'buf' }), I('Rg', 'Ω', 1000, { show: v => v.type !== 'buf' }), I('Vin', 'V', 1, { sign: 'any' }), I('Vs', 'V', 12)], v => {
  const A = v.type === 'non' ? 1 + v.Rf / v.Rg : v.type === 'inv' ? -v.Rf / v.Rg : 1, y = A * v.Vin, r = Math.max(-v.Vs, Math.min(v.Vs, y));
  return { out: [out('A', A, '×', { raw: true }), out('db', 20 * Math.log10(Math.abs(A)), 'dB', { raw: true }), out('ideal', y, 'V'), out('Vout', r, 'V')], warn: Math.abs(y) > v.Vs ? ['clip'] : [] };
});

tool('ne555', 'electronics', [I('mode', '', 'astable', { opts: ['astable', 'mono'] }), I('Ra', 'Ω', 10000), I('Rb', 'Ω', 47000, { show: v => v.mode === 'astable' }), I('C', 'F', 1e-5)], v => {
  const warn = v.Ra < 1000 ? ['raLow'] : [];
  if (v.mode === 'mono') return { out: [out('t', Math.log(3) * v.Ra * v.C, 's')], warn };
  const h = LN2 * (v.Ra + v.Rb) * v.C, l = LN2 * v.Rb * v.C;
  return { out: [out('f', 1 / (h + l), 'Hz'), out('T', h + l, 's'), out('hi', h, 's'), out('lo', l, 's'), out('duty', h / (h + l) * 100, '%')], warn };
});

tool('db', 'electronics', [I('dir', '', 'toDb', { opts: ['toDb', 'toRatio'] }), I('kind', '', 'volt', { opts: ['volt', 'power'] }), I('a', '', 1, { show: v => v.dir === 'toDb' }), I('b', '', 10, { show: v => v.dir === 'toDb' }), I('x', 'dB', 20, { sign: 'any', min: -300, max: 300, show: v => v.dir === 'toRatio' })], v => {
  const k = v.kind === 'volt' ? 20 : 10;
  const r = v.dir === 'toDb' ? v.b / v.a : Math.pow(10, v.x / k), d = v.dir === 'toDb' ? k * Math.log10(r) : v.x;
  return { out: v.dir === 'toDb' ? [out('db', d, 'dB', { raw: true }), out('ratio', r, '×', { raw: true })] : [out('ratio', r, '×', { raw: true }), out('pct', (r - 1) * 100, '%')], warn: [] };
});

tool('taban', 'digital', [I('from', '', '10', { opts: ['2', '8', '10', '16'] }), I('x', '', '42', { text: true })], v => {
  const b = +v.from; let s = v.x.replace(/[\s_]/g, '').toLowerCase(), neg = false;
  if (s[0] === '-' || s[0] === '−') { neg = true; s = s.slice(1); }
  s = s.replace(b === 2 ? /^0b/ : b === 16 ? /^(0x|#)/ : b === 8 ? /^0o/ : /^$/, '');
  if (!s || ![...s].every(c => { const d = '0123456789abcdef'.indexOf(c); return d >= 0 && d < b; })) throw new Bad('digits', 'x');
  if (s.length > 64) throw new Bad('range', 'x');
  let n = 0n; for (const c of s) n = n * BigInt(b) + BigInt('0123456789abcdef'.indexOf(c));
  const sg = neg && n ? '−' : '', grp = (t, k) => t.padStart(Math.ceil(t.length / k) * k, '0').replace(new RegExp(`(.{${k}})(?=.)`, 'g'), '$1 ');
  return { out: [out('dec', sg + n.toString(10), '', { text: true }), out('bin', sg + grp(n.toString(2), 4), '', { text: true }), out('oct', sg + n.toString(8), '', { text: true }), out('hex', sg + n.toString(16).toUpperCase(), '', { text: true }), out('bits', n ? n.toString(2).length : 1, '', { raw: true })], warn: [] };
});

const order = ['ohm', 'birim', 'renkkod', 'ledr', 'sp', 'bolucu', 'fatura', 'pil', 'kablo', 'ucfaz', 'trafo', 'rc', 'filtre', 'lc', 'bjt', 'opamp', 'ne555', 'db', 'taban'];
T.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
// PID ile sürülen sistemin basamak cevabı: y'' + 1,2 y' + y = u, 20 saniye. over: hedefi aşma (%), err: kalan hata (%), ts: hedefin ±%5 içinde kalmaya başladığı an, wild: salınım sönmüyor
const PID = { dt: .01, max: { p: 10, i: 5, d: 5 }, p: { p: 2, i: 0, d: 0 }, pi: { p: 2, i: 1, d: 0 }, pid: { p: 7, i: 1.5, d: 3.5 } };
const pid = ({ p, i, d }) => {
  const N = 2000, dt = PID.dt, y = [0]; let x = 0, v = 0, sum = 0, last = 0;
  for (let j = 1; j <= N; j++) {
    const e = 1 - x; sum += e * dt; const u = Math.max(-20, Math.min(20, p * e + i * sum + d * (last - x) / dt));
    last = x; v += (u - 1.2 * v - x) * dt; x += v * dt; y.push(Math.max(-9, Math.min(9, x)));
  }
  const tail = y.slice(-400), end = y.slice(-200).reduce((a, b) => a + b, 0) / 200; let k = N; while (k > 0 && Math.abs(y[k] - end) < .05) k--;
  return { y, over: Math.max(0, (Math.max(...y) - 1) * 100), err: (1 - end) * 100, ts: k * dt, wild: Math.max(...tail) - Math.min(...tail) > .1 };
};

// PID sonucuna göre öğüt kodu. Taşmada Ki ile Kp'den hangisini azaltmak daha çok işe yarıyorsa o söylenir.
// Ki'yi bir adım artırmak taşırıyorsa "Ki'yi artır" denmez (sonraki öğüt "azalt" olurdu): önce Kd ya da Kp artırılır, hangisi daha çok yer açıyorsa.
const more = (g, code) => {
  const up = { ...g, i: Math.round(g.i * 10 + 1) / 10 }, q = pid(up); if (up.i <= PID.max.i && !q.wild && q.over <= 5) return code;
  const D = { ...up, d: g.d + .5 }, K = { ...up, p: g.p + .5 }; return g.p >= PID.max.p || (g.d < PID.max.d && pid(D).over <= pid(K).over) ? 'roomD' : 'roomP';
};
const pidAdvice = (g, r = pid(g)) => {
  if (r.wild) return 'wild'; if (Math.abs(r.err) > 3) return more(g, 'gap');
  if (r.over > 5) return g.i && pid({ ...g, i: g.i * .8 }).over <= pid({ ...g, p: g.p * .8 }).over ? 'overI' : 'over2';
  return r.ts > 8 ? more(g, 'slow') : 'good';
};

const get = id => T.find(t => t.id === id);
const api = { tools: T, get, run: (id, v) => get(id).run(v), defaults: id => Object.fromEntries(get(id).inputs.map(q => [q.k, q.def])), e24, pid, pidAdvice, PID, COLORS, TOL, TCR, PREFIX };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Calc = api;
})(globalThis);
