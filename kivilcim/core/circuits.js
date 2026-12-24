/* Hazır devreler ve laboratuvar görevleri */
(function (root) {
'use strict';
const Core = typeof module !== 'undefined' && module.exports ? require('./sim.js') : root.SimCore;
const w = (...p) => { const o = []; for (let i = 0; i + 3 < p.length; i += 2) o.push(['w', p[i], p[i + 1], p[i + 2], p[i + 3]]); return o; };
// Seri halka: solda kaynak, üstte parçalar, sağda son parça
const ser = (src, top, last) => {
  const o = [[src[0], 0, 0, 1, src[1]]]; let x = 0;
  for (const q of top) { o.push(...w(x, 0, x + 1, 0), [q[0], x + 1, 0, 0, q[1]]); x += 5; }
  o.push(...w(x, 0, x + 2, 0), [last[0], x + 2, 0, 1, last[1]], ...w(x + 2, 4, 0, 4)); return o;
};
// 8 birimlik iki ray arasında sütunlar
const rail = (src, X) => [[src[0], 0, 2, 1, src[1]], ...w(0, 2, 0, 0, X, 0), ...w(0, 6, 0, 8, X, 8)];
// Transistör düzeni: üst ray y=-6, alt ray y=8, transistör (7,4)
const tr = (V, X = 9) => [['bat', 0, -1, 1, { V }], ...w(0, -1, 0, -6, X, -6), ...w(0, 3, 0, 8, X, 8), ['gnd', 0, 8]];

const C = {};
const add = (id, g, s, c, o) => { C[id] = { id, g, s, c, ...o }; };

add('ilk', 'start', 1, ser(['bat', { V: 9 }], [['sw']], ['lamp', { V: 9, W: 1 }]));
add('led', 'start', 1, ser(['bat', { V: 9 }], [['sw', { on: 1 }], ['res', { R: 390 }]], ['led']));
add('ohm', 'start', 1, [...ser(['bat', { V: 10 }], [['am']], ['res', { R: 1000 }]), ...w(7, 0, 12, 0), ['vm', 12, 0, 1], ...w(12, 4, 7, 4)]);
add('seri', 'start', 1, ser(['bat', { V: 9 }], [['sw', { on: 1 }], ['lamp', { V: 9, W: 1 }]], ['lamp', { V: 9, W: 1 }]));
add('paralel', 'start', 1, [...rail(['bat', { V: 9 }], 10), ['sw', 5, 0, 1, { on: 1 }], ['lamp', 5, 4, 1, { V: 9, W: 1 }], ['sw', 10, 0, 1, { on: 1 }], ['lamp', 10, 4, 1, { V: 9, W: 1 }]]);
add('bolucu', 'start', 1, [...rail(['bat', { V: 9 }], 6), ['res', 6, 0, 1, { R: 1000 }], ['res', 6, 4, 1, { R: 2000 }], ...w(6, 4, 11, 4), ['vm', 11, 4, 1], ...w(11, 8, 6, 8)]);
add('pot', 'start', 1, [...rail(['bat', { V: 9 }], 4), ...w(4, 0, 4, 2), ['pot', 4, 6, 3, { R: 1000, k: 60 }], ...w(4, 6, 4, 8), ['res', 6, 4, 0, { R: 220 }], ...w(10, 4, 11, 4), ['led', 11, 4, 1, { c: 'green' }], ...w(11, 8, 4, 8)]);
add('sigorta', 'start', 1, [...ser(['bat', { V: 9 }], [['fuse', { A: 1 }]], ['lamp', { V: 9, W: 3 }]), ...w(7, 0, 12, 0), ['sw', 12, 0, 1], ...w(12, 4, 7, 4)]);
add('merdiven', 'start', 1, [['bat', 0, 0, 1, { V: 9 }], ...w(0, 0, 2, 0), ['spdt', 2, 0], ...w(6, -1, 10, -1), ...w(6, 1, 10, 1), ['spdt', 14, 0, 2], ...w(14, 0, 16, 0), ['lamp', 16, 0, 1, { V: 9, W: 1 }], ...w(16, 4, 0, 4)]);
add('hkopru', 'start', 1, [['bat', -1, 2, 1, { V: 6 }], ...w(-1, 2, -1, 0, 14, 0, 14, 3), ...w(2, 0, 2, 3), ...w(-1, 6, -1, 8, 14, 8, 14, 5), ...w(2, 8, 2, 5), ['spdt', 6, 4, 2], ['spdt', 10, 4, 0], ['motor', 6, 4, 0, { V: 6 }]]);

add('rc', 'reactive', 1, [['bat', 0, 2, 1, { V: 9 }], ...w(0, 2, 0, -1, 3, -1), ...w(3, 1, 3, 8), ...w(0, 6, 0, 8, 12, 8, 12, 6), ['spdt', 7, 0, 2], ['res', 7, 0, 0, { R: 10000 }], ...w(11, 0, 12, 0, 12, 2), ['cap', 12, 2, 1, { C: 1e-4 }], ...w(12, 2, 16, 2), ['vm', 16, 2, 1], ...w(16, 6, 12, 6)], { sc: 'cap' });
add('rl', 'reactive', 1, ser(['bat', { V: 9 }], [['sw'], ['ind', { L: 20 }]], ['res', { R: 20 }]), { sc: 'ind' });
add('ac', 'reactive', .02, ser(['ac', { V: 10, f: 50 }], [], ['res', { R: 100 }]), { sc: 'res' });
add('trafo', 'reactive', .02, [['ac', 0, 0, 1, { V: 10, f: 50 }], ...w(0, 0, 3, 0), ...w(0, 4, 3, 4), ['trafo', 3, 0, 0, { n: .5 }], ...w(7, 0, 10, 0), ...w(7, 4, 10, 4), ['res', 10, 0, 1, { R: 100 }]], { sc: 'res' });
add('filtre', 'reactive', .02, ser(['ac', { V: 5, f: 50 }], [['res', { R: 1000 }]], ['cap', { C: 1e-6 }]), { sc: 'cap' });
add('lc', 'reactive', .15, [['bat', 0, 0, 1, { V: 9 }], ...w(0, 0, 0, -4, 1, -4), ['res', 1, -4, 0, { R: 10 }], ...w(5, -4, 6, -4), ['spdt', 7, 0, 3], ['cap', 7, 0, 1, { C: 1e-4 }], ...w(8, -4, 12, -4), ['ind', 12, -4, 1, { L: 1 }], ['res', 12, 0, 1, { R: 5 }], ...w(12, 4, 0, 4)], { sc: 'cap' });

add('diyot', 'semi', 1, [...rail(['bat', { V: 9 }], 11), ['dio', 5, 0, 1], ['lamp', 5, 4, 1, { V: 9, W: 1 }], ['dio', 11, 4, 3], ['lamp', 11, 4, 1, { V: 9, W: 1 }]]);
add('yarim', 'semi', .03, [...rail(['ac', { V: 10, f: 50 }], 1), ['dio', 1, 0], ...w(5, 0, 13, 0, 13, 2), ['sw', 8, 0, 1], ['cap', 8, 4, 1, { C: 1e-4 }], ['res', 13, 2, 1, { R: 1000 }], ...w(13, 6, 13, 8, 1, 8)], { sc: 'res' });
add('kopru', 'semi', .03, [['ac', 0, 2, 1, { V: 12, f: 50 }], ...w(0, 2, 2, 2, 2, 4, 5, 4), ...w(0, 6, 0, 10, 11, 10, 11, 4, 9, 4), ['dio', 5, 8, 3], ['dio', 5, 4, 3], ['dio', 9, 8, 3], ['dio', 9, 4, 3], ...w(5, 0, 19, 0, 19, 2), ...w(5, 8, 19, 8, 19, 6), ['sw', 14, 0, 1], ['cap', 14, 4, 1, { C: 2e-4 }], ['res', 19, 2, 1, { R: 500 }]], { sc: 'res' });
add('zener', 'semi', 1, [...rail(['bat', { V: 12 }], 1), ['res', 1, 0, 0, { R: 470 }], ...w(5, 0, 13, 0, 13, 2), ...w(8, 0, 8, 2), ['zen', 8, 6, 3, { Vz: 5.1 }], ...w(8, 6, 8, 8), ['vm', 13, 2, 1], ...w(13, 6, 13, 8, 1, 8)]);
add('npn', 'semi', 1, [...tr(9), ...w(3, -6, 3, 0), ['btn', 3, 0, 1], ['res', 3, 4, 0, { R: 10000 }], ['npn', 7, 4], ['res', 9, -6, 1, { R: 470 }], ['led', 9, -2, 1], ...w(9, 6, 9, 8)]);
add('gece', 'semi', 1, [...tr(9), ...w(3, -6, 3, 0), ['res', 3, 0, 1, { R: 47000 }], ['ldr', 3, 4, 1, { x: 85 }], ['res', 3, 4, 0, { R: 1000 }], ['npn', 7, 4], ['res', 9, -6, 1, { R: 390 }], ['led', 9, -2, 1, { c: 'white' }], ...w(9, 6, 9, 8)]);
add('mosfet', 'semi', 1, [...tr(9, 9), ['lin', 7, 4], ['nmos', 7, 4], ...w(9, -6, 9, -4), ['motor', 9, -4, 1, { V: 9, R: 40 }], ...w(9, 0, 9, 2), ...w(9, 0, 13, 0), ['dio', 13, 0, 3], ...w(13, -4, 9, -4), ...w(9, 6, 9, 8)]);
add('pwm', 'semi', .05, [...tr(9, 9), ['sq', 4, 4, 1, { V: 5, f: 1000, d: 30 }], ...w(4, 4, 7, 4), ['nmos', 7, 4], ['res', 9, -6, 1, { R: 390 }], ['led', 9, -2, 1, { c: 'blue' }], ...w(9, 6, 9, 8)], { sc: 'led' });
add('role', 'semi', 1, [['bat', 0, 0, 1, { V: 5 }], ...w(0, 0, 1, 0), ['sw', 1, 0], ...w(5, 0, 6, 0), ...w(0, 4, 6, 4), ['rly', 6, 0, 0, { V: 5 }], ...w(10, 0, 10, -2, 12, -2), ['lamp', 12, -2, 0, { V: 12, W: 3 }], ...w(16, -2, 18, -2, 18, 0), ['bat', 18, 0, 1, { V: 12 }], ...w(18, 4, 18, 6, 9, 6, 9, 4)]);
add('yukselt', 'semi', .02, [['bat', -3, 0, 1, { V: 9 }], ...w(-3, 0, -3, -6, 9, -6, 9, -4), ...w(-3, 4, -3, 10, 13, 10, 13, 6), ['gnd', -3, 10], ...w(5, -6, 5, -2), ['res', 5, -2, 1, { R: 47000 }], ...w(5, 2, 5, 4), ['res', 5, 4, 1, { R: 10000 }], ...w(5, 8, 5, 10), ...w(5, 4, 7, 4), ['npn', 7, 4], ['res', 9, -4, 1, { R: 2200 }], ...w(9, 0, 9, 2), ['res', 9, 6, 1, { R: 470 }], ['cap', 1, 4, 0, { C: 1e-5 }], ...w(1, 4, 1, 6), ['ac', 1, 6, 1, { V: .2, f: 100 }], ...w(9, 1, 13, 1, 13, 2), ['vm', 13, 2, 1]], { sc: 'vm' });
add('flip', 'semi', 1, [['bat', -3, 0, 1, { V: 5 }], ...w(-3, 0, -3, -4, 15, -4), ...w(-3, 4, -3, 9, 15, 9, 15, 8), ...w(5, 8, 5, 9), ['npn', 3, 6], ['npn', 13, 6], ['res', 5, -4, 1, { R: 330 }], ['led', 5, 0, 1], ['res', 15, -4, 1, { R: 330 }], ['led', 15, 0, 1, { c: 'green' }], ...w(1, -4, 1, -2), ['res', 1, -2, 1, { R: 47000 }], ...w(1, 2, 1, 6, 3, 6), ...w(11, -4, 11, -2), ['res', 11, -2, 1, { R: 43000 }], ...w(11, 2, 11, 6, 13, 6), ...w(5, 4, 6, 4), ['cap', 6, 4, 0, { C: 2.2e-5 }], ...w(10, 4, 11, 4), ...w(15, 4, 17, 4, 17, 11, 10, 11), ['cap', 10, 11, 2, { C: 2.2e-5 }], ...w(6, 11, 1, 11, 1, 6)]);

add('opamp', 'chips', 1, [['bat', 1, 5, 1, { V: 1 }], ['gnd', 1, 9], ...w(1, 5, 8, 5), ['opa', 8, 4], ...w(8, 3, 8, 0), ['res', 8, 0, 0, { R: 4000 }], ...w(12, 0, 12, 4, 15, 4), ['res', 8, 0, 2, { R: 1000 }], ['gnd', 4, 0], ['vm', 15, 4, 1], ['gnd', 15, 8]]);
add('termostat', 'chips', 1, [['bat', 0, 0, 1, { V: 5 }], ...w(0, 0, 0, -6, 8, -6, 8, -3), ...w(0, 4, 0, 10, 16, 10), ['gnd', 0, 10], ...w(4, -6, 4, -3), ['ntc', 4, -3, 1, { T: 25 }], ['res', 4, 1, 1, { R: 10000 }], ...w(4, 5, 4, 10), ['pot', 8, 1, 3, { R: 10000, k: 70 }], ...w(8, 1, 8, 10), ...w(10, -1, 10, 1, 12, 1), ...w(4, 1, 6, 1, 6, 3, 12, 3), ['opa', 12, 2, 0, { hi: 5, lo: 0 }], ['res', 16, 2, 1, { R: 220 }], ['led', 16, 6, 1]]);
add('z555', 'chips', 1, [['bat', -6, 0, 1, { V: 9 }], ['gnd', -6, 4], ...w(-6, 0, -6, -4, 6, -4, 6, -2), ['t555', 4, 0], ['res', 0, -4, 1, { R: 10000 }], ...w(0, 0, 4, 0), ['res', 0, 0, 1, { R: 47000 }], ...w(0, 4, 4, 4), ...w(4, 2, 4, 4), ['cap', 0, 4, 1, { C: 1e-5 }], ['gnd', 0, 8], ['gnd', 6, 6], ['res', 9, 2, 0, { R: 390 }], ['led', 13, 2, 1], ['gnd', 13, 6]], { sc: 'cap' });
add('kapilar', 'chips', 1, [['lin', 0, 0], ['lin', 0, 3], ...w(0, 0, 5, 0), ...w(0, 3, 3, 3, 3, 2, 5, 2), ['and', 5, 1], ['lout', 9, 1], ['txt', 12, 1, 0, { s: '@and' }], ...w(4, 0, 4, 5, 5, 5), ...w(3, 3, 3, 7, 5, 7), ['or', 5, 6], ['lout', 9, 6], ['txt', 12, 6, 0, { s: '@or' }], ...w(4, 5, 4, 10, 5, 10), ...w(3, 7, 3, 12, 5, 12), ['xor', 5, 11], ['lout', 9, 11], ['txt', 12, 11, 0, { s: '@xor' }]]);
add('toplayici', 'chips', 1, [['lin', 0, 0], ['lin', 0, 7], ...w(0, 0, 4, 0), ...w(2, 0, 2, 5, 4, 5), ...w(0, 7, 4, 7), ...w(3, 7, 3, 2, 4, 2), ['xor', 4, 1], ['and', 4, 6], ['lout', 8, 1], ['lout', 8, 6], ['txt', 11, 1, 0, { s: '@sum' }], ['txt', 11, 6, 0, { s: '@carry' }]]);
add('sr', 'chips', 1, [['lin', 0, 0, 0, { on: 1 }], ['lin', 0, 8, 0, { on: 1 }], ['nand', 0, 1], ['nand', 0, 7], ...w(4, 1, 6, 1), ...w(5, 1, 5, 3, 0, 5, 0, 6), ...w(4, 7, 6, 7), ...w(5, 7, 5, 5, 0, 3, 0, 2), ['lout', 6, 1], ['lout', 6, 7]]);

/* Görevler: ok(sim), durulmuş devre üzerinde doğru çözüm mü diye bakar */
const f = (s, t, i = 0) => s.cs.filter(c => c.t === t)[i];
const lit = c => c && !c.dead && (c.s.b || 0) > .6;
const glows = l => l && !l.dead && l.i > .005 && l.i <= .03; // 30 mA üstünde LED ısınıp bozulur
const only = (s, V) => { const B = s.cs.filter(c => /^(bat|ac|sq)$/.test(c.t)); return B.length === 1 && B[0].t === 'bat' && Math.abs(B[0].v.V - V) < .01; }; // tek kaynak, verilen pil
const near = (a, b, e) => Math.abs(Math.abs(a) - b) < e;
// Devrenin sıfırdan başlayan kopyası. Bozuk parça kopyada da bozuktur.
const copy = s => { const q = new Core.Sim(Core.clean(s.cs)); q.cs.forEach((c, i) => { c.dead = !!s.cs[i].dead; }); return q; };
// Doğru akım devresini son durumuna getirir: önce olağan adımlar, sonra kondansatörlerin dolup bobinlerin doyduğu çok uzun adımlar
const settle = q => { for (let i = 0; i < 300; i++) q.step(1e-3); for (let i = 0; i < 12; i++) q.step(100); return q; };
const truth = (s, n, fn) => { // devreyi kopyalayıp bütün giriş durumlarını dener
  if (s.cs.filter(c => c.t === 'lin').length !== n || !f(s, 'lout')) return false;
  for (let k = 0; k < 1 << n; k++) {
    const q = copy(s), I = q.cs.filter(c => c.t === 'lin'); for (let i = 0; i < n; i++) I[i].on = k >> i & 1;
    for (let i = 0; i < 30; i++) q.step(1e-4);
    if ((f(q, 'lout').u > 2.5) !== !!fn(...I.map(c => c.on))) return false;
  }
  return true;
};
// Boş kondansatörlerden biri, anahtarların herhangi bir konumunda son geriliminin %63,2'sine T saniyede mi ulaşıyor?
const charges = (s, T, tol) => {
  const S = s.cs.filter(c => /^(sw|spdt|btn)$/.test(c.t)).length, h = .005; if (S > 4) return false;
  for (let k = 0; k < 1 << S; k++) {
    const mk = () => { const q = copy(s); q.cs.filter(c => /^(sw|spdt|btn)$/.test(c.t)).forEach((c, i) => { c.on = k >> i & 1; }); return q; }, caps = q => q.cs.filter(c => c.t === 'cap');
    const end = caps(settle(mk())).map(c => Math.abs(c.u)); if (!end.some(u => u >= 1)) continue;
    const q = mk(), C = caps(q), t = C.map(() => 0);
    while (q.t < T + tol) { q.step(h); C.forEach((c, i) => { if (!t[i] && Math.abs(c.u) >= end[i] * (1 - Math.exp(-1))) t[i] = q.t; }); }
    if (t.some((x, i) => end[i] >= 1 && x > T - tol && x < T + tol)) return true;
  }
  return false;
};
const G = [
  { id: 'lamp', c: [['bat', 0, 0, 1, { V: 9 }], ['lamp', 8, 0, 1, { V: 9, W: 1 }]], ok: s => lit(f(s, 'lamp')) },
  { id: 'safeLed', c: [['bat', 0, 0, 1, { V: 9 }], ['led', 10, 0, 1], ...w(10, 4, 0, 4)], ok: s => { const l = f(s, 'led'); return glows(l) && l.i > .008 && l.i < .0205 && Math.abs((l.s.av || 0) - l.i) < .02 * l.i; } },
  { id: 'reversed', c: ser(['bat', { V: 9 }], [['res', { R: 470 }]], ['res', { R: 1 }]).slice(0, -2).concat([['led', 7, 4, 3], ...w(7, 4, 0, 4)]), ok: s => glows(f(s, 'led')) },
  { id: 'bothBright', c: ser(['bat', { V: 9 }], [['lamp', { V: 9, W: 1 }]], ['lamp', { V: 9, W: 1 }]), ok: s => only(s, 9) && [0, 1].every(i => lit(f(s, 'lamp', i)) && f(s, 'lamp', i).v.V > 8.99) },
  { id: 'tenMilliamp', c: ser(['bat', { V: 5 }], [['am']], ['res', { R: 2200 }]), ok: s => { const a = f(s, 'am'); return a && only(s, 5) && near(a.i, .01, 2e-4); } },
  { id: 'threeVolts', c: C.bolucu.c, ok: s => { const a = f(s, 'vm'); return a && only(s, 9) && near(a.u, 3, .06); } },
  { id: 'findShort', c: [...ser(['bat', { V: 9 }], [['res', { R: 10 }]], ['lamp', { V: 9, W: 1 }]), ...w(7, 0, 10, 0, 10, 4, 7, 4)], ok: s => lit(f(s, 'lamp')) },
  { id: 'twoSeconds', c: C.rc.c, ok: s => charges(s, 2, .06) },
  { id: 'transistor', c: [...tr(9), ['npn', 7, 4], ['res', 9, -6, 1, { R: 470 }], ['led', 9, -2, 1], ...w(9, 6, 9, 8)], ok: s => { // LED'in akımını transistörün kolektörü taşımalı ve bunu beyz akımı açmalı
    const l = f(s, 'led'), q = f(s, 'npn'); return !!(glows(l) && q && q.s.ib > 2e-5 && q.s.ib < .02 && near(q.s.ic, l.i, .05 * l.i)); } },
  { id: 'gainThree', c: C.opamp.c.map(q => q[0] === 'bat' ? ['bat', 1, 5, 1, { V: 2 }] : q), ok: s => { // op-amp doymadan, geri beslemeyle +6 V vermeli. Ters bağlı voltmetre sorun değil, çıkışın kendisi artı olmalı
    const v = f(s, 'vm'), o = f(s, 'opa'); return v && o && only(s, 2) && near(v.u, 6, .06) && s.V[o.N[2]] > 0 && Math.abs(s.V[o.N[0]] - s.V[o.N[1]]) < .02; } },
  { id: 'nandOr', c: [['lin', 0, 0], ['lin', 0, 6], ['nand', 4, 0], ['nand', 4, 6], ['nand', 11, 3], ['lout', 16, 3]], ok: s => s.cs.every(c => /^(w|txt|gnd|vm|lin|lout|nand)$/.test(c.t)) && truth(s, 2, (a, b) => a || b) },
  { id: 'smooth', c: C.kopru.c.map(q => q[0] === 'cap' ? ['cap', 14, 4, 1, { C: 2e-5 }] : q), s: .03, ac: 1, ok: s => {
    const q = copy(s), r = f(q, 'res'); if (!r || !f(q, 'ac') || r.v.R > 510) return false;
    let lo = 1e9, hi = -1e9; for (let i = 0; i < 1000; i++) { q.step(2e-4); if (i > 700) { const u = Math.abs(r.u); lo = Math.min(lo, u); hi = Math.max(hi, u); } } return lo > 8 && hi - lo < 1 && !q.short; } }
];
// Devrenin sonucu belirleyen hali: parçalar, değerler, anahtar konumları, bozuk parçalar
const key = s => JSON.stringify([Core.clean(s.cs), s.cs.map(c => c.dead ? 1 : 0)]);
// Karar, ekrandaki devrenin değil, ileri sarılmış kopyasının son durumuna göre verilir. Böylece geçiş anındaki değerler
// sayılmaz ve yavaş gösterilen devrede de sonuç hemen bellidir. Devre değişmedikçe son karar kullanılır.
const memo = new WeakMap();
const judge = (g, sim) => {
  const k = key(sim), m = memo.get(sim); if (m && m.g === g && m.k === k) return m.ok;
  let ok; if (g.ac) ok = g.ok(sim); else { const q = settle(copy(sim)); ok = !sim.cs.some(c => c.t === 'ac' || c.t === 'sq') && !q.short && g.ok(q); }
  memo.set(sim, { g, k, ok: !!ok }); return !!ok;
};
const api = { C, tasks: G, judge, key };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Circuits = api;
})(globalThis);
