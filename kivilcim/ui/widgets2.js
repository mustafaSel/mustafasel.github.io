/* Etkileşimli çizimler 2: üç faz, filtre, yarı iletken, dijital, sinyal, denetim */
(function () {
'use strict';
const UI = window.UI, { h, t, wdef: D, wcv: cv, plot, legend, wouts: outs, wctl: ctl, wsay: say } = UI, TAU = Math.PI * 2;

/* Üç faz: dönen oklar ve üç sinüs */
D('ucfaz', (el, k) => {
  let a = .6; const c = cv(260, k('alt'), (x, W, H, C, T, dt) => {
    a = (a + dt * 1.1) % TAU; const cols = [C.hot, C.spark, C.cold], R = Math.min(H / 2 - 34, W * .2), cx = R + 16, cy = H / 2 + 8; x.strokeStyle = C.dot; x.lineWidth = 1.5; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke(); const X0 = cx + R + 26, X1 = W - 12;
    x.strokeStyle = C.mut; x.lineWidth = 1; x.beginPath(); x.moveTo(X0, cy); x.lineTo(X1, cy); x.stroke();
    cols.forEach((col, i) => { const q = a - i * TAU / 3, ex = cx + R * Math.cos(q), ey = cy - R * Math.sin(q); x.strokeStyle = col; x.lineWidth = 3.5; x.beginPath(); x.moveTo(cx, cy); x.lineTo(ex, ey); x.stroke(); x.fillStyle = col; x.beginPath(); x.arc(ex, ey, 6, 0, 7); x.fill(); x.lineWidth = 2.6; x.beginPath(); for (let p = 0; p <= X1 - X0; p += 2) { const y = cy - R * Math.sin(q - p / (X1 - X0) * TAU * 1.5); if (p) x.lineTo(X0 + p, y); else x.moveTo(X0, y); } x.stroke(); x.setLineDash([3, 4]); x.lineWidth = 1.2; x.beginPath(); x.moveTo(ex, ey); x.lineTo(X0, ey); x.stroke(); x.setLineDash([]); });
    legend(x, W, C, [['L1', cols[0]], ['L2', cols[1]], ['L3', cols[2]]]); o.upd();
  }, { anim: 1 }), v = i => 325 * Math.sin(a - i * TAU / 3), o = outs([['L1', () => UI.q(Math.round(v(0)), 'V')], ['L2', () => UI.q(Math.round(v(1)), 'V')], ['L3', () => UI.q(Math.round(v(2)), 'V')], [k('sum'), () => UI.q(0, 'V')]]);
  el.append(c, o, h('p', { class: 'w-s' }, k('note')));
});

/* Filtre: frekans cevabı */
D('filtre', (el, k) => {
  let R = 1600, Cf = 1e-7, f = 3000, low = true; const fc = () => 1 / (TAU * R * Cf), g = q => { const r = q / fc(); return (low ? 1 : r) / Math.hypot(1, r); }, dB = q => 20 * Math.log10(g(q));
  const c = cv(260, k('alt'), (x, W, H, C) => {
    const p = plot(x, W, H, C, { x0: 1, x1: 5, y0: -42, y1: 4, left: 56, xt: [1, 2, 3, 4, 5].map(v => [v, UI.q(Math.pow(10, v), 'Hz')]), yt: [0, -10, -20, -30, -40].map(v => [v, UI.q(v, 'dB')]) }), lf = Math.log10(fc()); x.strokeStyle = C.mut; x.setLineDash([4, 5]); x.beginPath(); x.moveTo(p.X(lf), p.t); x.lineTo(p.X(lf), p.b); x.stroke(); x.setLineDash([]); p.line(v => dB(Math.pow(10, v)), C.acc, 3); p.dot(lf, -3.01, C.spark); p.dot(Math.log10(f), Math.max(-42, dB(f)), C.hot); legend(x, W, C, [[k('fc'), C.spark], [k('f'), C.hot]]);
  }), o = outs([[k('fc'), () => UI.q(fc(), 'Hz')], [k('pass'), () => UI.pct(g(f) * 100, 1)], ['dB', () => Fmt.num(dB(f), 1)]]), s = say(), u = () => { o.upd(); s.textContent = k(g(f) > .9 ? 'yes' : g(f) > .5 ? 'half' : 'no'); c.redraw(); };
  el.append(UI.seg(k('title'), [['low', k('low')], ['high', k('high')]], 'low', v => { low = v === 'low'; u(); }), c, ctl(UI.slider(k('f'), { min: 10, max: 1e5, log: 1, value: f, unit: 'Hz' }, v => { f = v; u(); }), UI.slider(k('r'), { min: 100, max: 1e5, log: 1, value: R, unit: 'Ω' }, v => { R = v; u(); }), UI.slider(k('c'), { min: 1e-9, max: 1e-5, log: 1, value: Cf, unit: 'F' }, v => { Cf = v; u(); })), o, s); u();
});

/* Diyot eğrisi */
D('diyot', (el, k) => {
  const T = { si: [.0259, 1.8e-14], red: [.06, .02 / Math.exp(1.9 / .06)], blue: [.06, .02 / Math.exp(3 / .06)], zen: [.0259, 1.8e-14] }; let kind = 'si', v = .65;
  const I = q => { const [n, s] = T[kind]; let i = s * (Math.exp(Math.min(q / n, 60)) - 1); if (kind === 'zen') i -= .001 * (Math.exp(Math.min((-q - 5.1) / .06, 40))); return i; };
  const c = cv(270, k('alt'), (x, W, H, C) => { const p = plot(x, W, H, C, { x0: -7, x1: 4, y0: -.032, y1: .032, left: 60, xt: [-6, -4, -2, 0, 2, 4].map(q => [q, UI.q(q, 'V')]), yt: [-.03, -.02, -.01, 0, .01, .02, .03].map(q => [q, UI.q(q, 'A')]), zero: 0 }); x.strokeStyle = C.mut; x.lineWidth = 1; x.beginPath(); x.moveTo(p.X(0), p.t); x.lineTo(p.X(0), p.b); x.stroke(); p.line(I, C.acc, 3); p.dot(v, Math.max(-.032, Math.min(.032, I(v))), C.hot, 7); });
  const o = outs([[k('v'), () => UI.q(v, 'V')], [k('i'), () => { const i = I(v); return Math.abs(i) > .1 ? k('over') : UI.q(Math.abs(i) < 1e-9 ? 0 : i, 'A'); }]]), s = say(), sl = UI.slider(k('v'), { min: -7, max: 4, step: .05, value: v, unit: 'V' }, q => { v = q; u(); });
  const u = () => { const i = I(v); s.textContent = k((kind === 'red' || kind === 'blue') && i > .03 ? 'burn' : i > .0005 ? 'on' : i < -.0005 ? 'zener' : v < 0 ? 'rev' : 'off'); o.upd(); c.redraw(); };
  el.append(UI.seg(k('title'), ['si', 'red', 'blue', 'zen'].map(q => [q, k(q)]), 'si', q => { kind = q; u(); }), c, ctl(sl), o, s); u();
});

/* PWM */
D('pwm', (el, k) => {
  let d = 30, slow = false, ph = 0; const c = cv(240, k('alt'), (x, W, H, C, T, dt) => {
    ph += dt * (slow ? 1 : 0); const L = 96, n = slow ? 3 : 8, p = plot(x, W - L, H, C, { x0: 0, x1: n, y0: -.6, y1: 5.8, xt: [], yt: [[0, UI.q(0, 'V')], [5, UI.q(5, 'V')]] }), q = v => ((v + ph) % 1) < d / 100 ? 5 : 0; x.fillStyle = C.acc; x.globalAlpha = .16; for (let i = -1; i < n + 1; i++) { const a = Math.max(0, i - ph % 1), b = Math.min(n, i - ph % 1 + d / 100); if (b > a) x.fillRect(p.X(a), p.Y(5), p.X(b) - p.X(a), p.Y(0) - p.Y(5)); } x.globalAlpha = 1;
    p.line(q, C.acc, 2.5); p.line(() => 5 * d / 100, C.hot, 2, [6, 5]); legend(x, W - L, C, [[k('sig'), C.acc], [k('avg'), C.hot]]); const b = slow ? (q(0) ? 1 : 0) : d / 100, cx = W - L / 2, cy = H / 2, g = x.createRadialGradient(cx, cy, 8, cx, cy, 46); g.addColorStop(0, '#ffc400' + Math.round(b * 230).toString(16).padStart(2, '0')); g.addColorStop(1, '#ffc40000'); x.fillStyle = g; x.fillRect(cx - 48, cy - 48, 96, 96);
    x.fillStyle = b > .01 ? UI.SimView.mix(C.sur, '#ffd34d', Math.sqrt(b)) : C.sur; x.strokeStyle = C.ink; x.lineWidth = 2.4; x.beginPath(); x.arc(cx, cy, 20, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.moveTo(cx - 14, cy - 14); x.lineTo(cx + 14, cy + 14); x.moveTo(cx + 14, cy - 14); x.lineTo(cx - 14, cy + 14); x.stroke();
  }, { anim: 1 }), o = outs([[k('duty'), () => UI.pct(d)], [k('avg'), () => UI.q(5 * d / 100, 'V')]]);
  el.append(UI.seg(k('speed'), [['fast', k('fast')], ['slow', k('slow')]], 'fast', v => { slow = v === 'slow'; s.textContent = k(slow ? 'slowT' : 'fastT'); c.redraw(); }), c, ctl(UI.slider(k('duty'), { min: 0, max: 100, step: 1, value: d, unit: '%' }, v => { d = v; o.upd(); c.redraw(); })), o); const s = say(); s.textContent = k('fastT'); el.append(s);
});

/* İkilik sayı */
D('ikilik', (el, k) => {
  let n = 42; const B = [], o = outs([[k('dec'), () => Fmt.num(n)], [k('bin'), () => n.toString(2).padStart(8, '0').replace(/(.{4})/, '$1 ')], [k('hex'), () => n.toString(16).toUpperCase().padStart(2, '0')]]), s = say();
  const row = h('div', { class: 'bits', role: 'group', 'aria-label': k('title'), dir: 'ltr' }, [7, 6, 5, 4, 3, 2, 1, 0].map(i => B[i] = h('button', { type: 'button', onclick: () => { n ^= 1 << i; u(); } }, h('small', {}, String(1 << i)), h('b')))), u = () => { B.forEach((b, i) => { const on = n >> i & 1; b.lastChild.textContent = on; b.setAttribute('aria-pressed', String(!!on)); }); const p = [7, 6, 5, 4, 3, 2, 1, 0].filter(i => n >> i & 1).map(i => 1 << i); s.textContent = p.length ? p.join(' + ') + ' = ' + n : k('zero'); o.upd(); };
  el.append(row, s, o, h('div', { class: 'acts' }, UI.btn('+ 1', null, () => { n = (n + 1) & 255; u(); }), UI.btn('− 1', null, () => { n = (n + 255) & 255; u(); }), UI.btn(k('clear'), null, () => { n = 0; u(); }, 'quiet'))); u();
});

/* Kapı doğruluk tablosu */
D('kapi', (el, k) => {
  let g = 'and', a = 1, b = 0; const box = h('div', { class: 'gate' }), F = q => SimCore.DEF[q].gate, one = () => g === 'not';
  const u = foc => {
    const r = one() ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]], y = +!!F(g)(!!a, !!b), sw = (n, v, fn) => h('button', { type: 'button', class: 'bitb', 'data-n': n, 'aria-pressed': String(!!v), 'aria-label': n + ' = ' + v, onclick: () => { fn(); u(n); } }, h('small', {}, n), h('b', {}, v));
    box.replaceChildren(h('div', { class: 'gate-l', dir: 'ltr' }, h('div', { class: 'gate-i' }, sw('A', a, () => { a ^= 1; }), one() ? null : sw('B', b, () => { b ^= 1; })), UI.partThumb(g, 130, 86), h('div', { class: 'gate-q' + (y ? ' on' : ''), role: 'status', 'aria-label': 'Q = ' + y }, h('small', {}, 'Q'), h('b', {}, y))),
      h('table', { dir: 'ltr' }, h('thead', {}, h('tr', {}, h('th', {}, 'A'), one() ? null : h('th', {}, 'B'), h('th', {}, 'Q'))), h('tbody', {}, r.map(q => h('tr', { class: q[0] === a && (one() || q[1] === b) ? 'now' : '' }, q.map(z => h('td', {}, z)), h('td', {}, h('b', {}, +!!F(g)(!!q[0], !!q[1])))))))); s.textContent = t('parts.' + g + '.help'); if (foc) { const e = box.querySelector(`[data-n=${foc}]`); if (e) e.focus(); }
  }, s = say(); el.append(UI.seg(k('title'), ['and', 'or', 'not', 'nand', 'nor', 'xor'].map(q => [q, q.toUpperCase()]), g, v => { g = v; u(); }), box, s); u();
});

/* ADC: örnekleme ve çözünürlük */
D('adc', (el, k) => {
  let n = 3, fs = 20, f = 2; const sig = v => 2.5 + 2.3 * Math.sin(TAU * f * v), Q = v => { const m = Math.pow(2, n); return Math.min(m - 1, Math.floor(v / 5 * m)); }, st = () => 5 / Math.pow(2, n);
  const c = cv(260, k('alt'), (x, W, H, C) => { const p = plot(x, W, H, C, { x0: 0, x1: 1, y0: 0, y1: 5, xt: [0, .25, .5, .75, 1].map(v => [v, UI.q(v, 's')]), yt: [0, 1, 2, 3, 4, 5].map(v => [v, UI.q(v, 'V')]) }); p.line(sig, C.cold, 2); x.strokeStyle = C.hot; x.lineWidth = 2.4; x.beginPath(); for (let i = 0; i / fs < 1; i++) { const y = p.Y((Q(sig(i / fs)) + .5) * st()); if (i) x.lineTo(p.X(i / fs), y); else x.moveTo(p.X(0), y); x.lineTo(p.X(Math.min(1, (i + 1) / fs)), y); } x.stroke(); if (fs <= 40) for (let i = 0; i / fs < 1; i++) p.dot(i / fs, sig(i / fs), C.spark, 4); legend(x, W, C, [[k('sig'), C.cold], [k('out'), C.hot]]); });
  const o = outs([[k('levels'), () => Fmt.num(Math.pow(2, n))], [k('step'), () => UI.q(st(), 'V')], [k('need'), () => UI.q(2 * f, 'Hz')]]), s = say(), u = () => { o.upd(); const bad = fs <= 2 * f; s.textContent = k(bad ? 'alias' : fs < 8 * f ? 'okay' : 'good'); s.classList.toggle('bad', bad); c.redraw(); };
  el.append(c, ctl(UI.slider(k('bits'), { min: 1, max: 10, step: 1, value: n, fmt: v => k('bit', { n: v }) }, v => { n = v; u(); }), UI.slider(k('rate'), { min: 3, max: 100, step: 1, value: fs, unit: 'Hz' }, v => { fs = v; u(); }), UI.slider(k('freq'), { min: 1, max: 10, step: 1, value: f, unit: 'Hz' }, v => { f = v; u(); })), o, s); u();
});

/* Fourier: harmoniklerin toplamı */
D('fourier', (el, k) => {
  let sh = 'sq', n = 3; const A = i => sh === 'sq' ? (i % 2 ? 4 / Math.PI / i : 0) : sh === 'tri' ? (i % 2 ? 8 / Math.PI ** 2 / (i * i) * ((i - 1) / 2 % 2 ? -1 : 1) : 0) : 2 / Math.PI / i * (i % 2 ? 1 : -1), hs = () => { const o = []; for (let i = 1; o.length < n; i++) if (A(i)) o.push(i); return o; }, id = v => { const q = ((v % 1) + 1) % 1; return sh === 'sq' ? (q < .5 ? 1 : -1) : sh === 'tri' ? (q < .25 ? 4 * q : q < .75 ? 2 - 4 * q : 4 * q - 4) : (q < .5 ? 2 * q : 2 * q - 2); };
  const c = cv(210, k('alt'), (x, W, H, C) => { const p = plot(x, W, H, C, { x0: 0, x1: 2, y0: -1.4, y1: 1.4, left: 12, xt: [0, .5, 1, 1.5, 2].map(v => [v, '']), zero: 0 }), L = hs(); p.line(id, C.mut, 1.5, [5, 5]); x.globalAlpha = .45; L.slice(0, 4).forEach(i => p.line(v => A(i) * Math.sin(TAU * i * v), C.cold, 1.3)); x.globalAlpha = 1; p.line(v => L.reduce((s, i) => s + A(i) * Math.sin(TAU * i * v), 0), C.acc, 3); legend(x, W, C, [[k('sum'), C.acc], [k('target'), C.mut], [k('each'), C.cold]]); });
  const b = cv(150, k('altS'), (x, W, H, C) => { const L = hs(), m = Math.max(12, L[L.length - 1] + 1), p = plot(x, W, H, C, { x0: 0, x1: m, y0: 0, y1: 1.35, left: 12, xt: L.map(i => [i, i + '']), yt: [] }); x.strokeStyle = C.acc; x.lineWidth = Math.max(3, Math.min(14, (W / m) * .5)); x.lineCap = 'butt'; for (const i of L) { x.beginPath(); x.moveTo(p.X(i), p.Y(0)); x.lineTo(p.X(i), p.Y(Math.abs(A(i)))); x.stroke(); } x.fillStyle = C.ink; x.fillText(k('spec'), 12, 17); });
  const u = () => { c.redraw(); b.redraw(); }; el.append(UI.seg(k('title'), [['sq', k('sq')], ['tri', k('tri')], ['saw', k('saw')]], sh, v => { sh = v; u(); }), c, b, ctl(UI.slider(k('n'), { min: 1, max: 20, step: 1, value: n, fmt: v => String(v) }, v => { n = v; u(); })));
});

/* AM ve FM */
D('modul', (el, k) => {
  let fm = false, fc = 20, m = 60; const msg = v => Math.sin(TAU * v), y = v => fm ? Math.sin(TAU * fc * v - m / 100 * 7 * Math.cos(TAU * v)) : (1 + m / 100 * msg(v)) * Math.sin(TAU * fc * v) / 2;
  const c = cv(300, k('alt'), (x, W, H, C) => { const R = [[msg, C.hot, k('msg')], [v => Math.sin(TAU * fc * v), C.mut, k('car')], [y, C.acc, k(fm ? 'fm' : 'am')]], hh = (H - 10) / 3; R.forEach(([fn, col, s], i) => { const cy = i * hh + hh / 2 + 14, a = hh / 2 - 17; x.strokeStyle = C.dot; x.lineWidth = 1; x.beginPath(); x.moveTo(10, cy); x.lineTo(W - 10, cy); x.stroke(); x.strokeStyle = col; x.lineWidth = 1.9; x.beginPath(); for (let p = 0; p <= W - 20; p += .7) { const Y = cy - a * fn(p / (W - 20) * 2); if (p) x.lineTo(10 + p, Y); else x.moveTo(10, Y); } x.stroke(); if (i === 2 && !fm) { x.strokeStyle = C.hot; x.lineWidth = 1.3; x.setLineDash([4, 4]); for (const q of [1, -1]) { x.beginPath(); for (let p = 0; p <= W - 20; p += 3) x.lineTo(10 + p, cy - q * a * (1 + m / 100 * msg(p / (W - 20) * 2)) / 2); x.stroke(); } x.setLineDash([]); } x.fillStyle = C.ink; x.fillText(s, 10, i * hh + 14); }); });
  const s = say(), u = () => { s.textContent = k(fm ? 'fmT' : 'amT'); c.redraw(); }; el.append(UI.seg(k('title'), [['am', 'AM'], ['fm', 'FM']], 'am', v => { fm = v === 'fm'; u(); }), c, ctl(UI.slider(k('depth'), { min: 0, max: 100, step: 5, value: m, unit: '%' }, v => { m = v; u(); }), UI.slider(k('fc'), { min: 10, max: 40, step: 1, value: fc, fmt: v => v + '×' }, v => { fc = v; u(); })), s); u();
});

/* PID: basamak cevabı (hesap Calc.pid içinde) */
D('pid', (el, k) => {
  const G = { ...Calc.PID.p }, S = {}; let R = Calc.pid(G);
  const c = cv(260, k('alt'), (x, W, H, C) => { const p = plot(x, W, H, C, { x0: 0, x1: 20, y0: 0, y1: 2, left: 40, xt: [0, 5, 10, 15, 20].map(v => [v, UI.q(v, 's')]), yt: [0, .5, 1, 1.5, 2].map(v => [v, UI.pct(v * 100)]) }); p.line(() => 1, C.spark, 2, [6, 5]); p.line(v => R.y[Math.round(v / Calc.PID.dt)], C.acc, 3); legend(x, W, C, [[k('target'), C.spark], [k('out'), C.acc]]); });
  const o = outs([[k('over'), () => UI.pct(R.over)], [k('err'), () => R.wild ? '–' : UI.pct(Math.abs(R.err) < .5 ? 0 : R.err)], [k('ts'), () => R.wild ? k('never') : UI.q(R.ts, 's')]]), s = say();
  const u = () => { R = Calc.pid(G); o.upd(); const a = Calc.pidAdvice(G, R); s.textContent = k(a === 'overI' && !G.d ? 'overID' : a); c.redraw(); }; // Kd sıfırken ikinci çıkış yolu da söylenir
  for (const q in Calc.PID.max) S[q] = UI.slider(k('k' + q), { min: 0, max: Calc.PID.max[q], step: .1, value: G[q], fmt: v => Fmt.num(v, 1) }, v => { G[q] = v; u(); });
  const pre = g => () => { Object.assign(G, g); for (const q in S) S[q].set(G[q]); u(); };
  el.append(c, ctl(S.p, S.i, S.d), h('div', { class: 'acts' }, UI.btn(k('onlyP'), null, pre(Calc.PID.p), 'small'), UI.btn(k('PI'), null, pre(Calc.PID.pi), 'small'), UI.btn(k('PID'), null, pre(Calc.PID.pid), 'small')), o, s); u();
});
})();
