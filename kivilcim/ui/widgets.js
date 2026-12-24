/* Etkileşimli çizimler 1: altyapı ve temel konular. Her biri tek bir fikri gösterir. */
(function () {
'use strict';
const UI = window.UI, { h, t } = UI, TAU = Math.PI * 2, FONT = '"Segoe UI", system-ui, sans-serif';
const D = UI.wdef = (id, fn) => { UI.widgets[id] = fn; };
UI.widget = function (id) {
  const fn = UI.widgets[id]; if (!fn) return h('p', { class: 'note' }, t('ui.sim.missing')); const K = 'widgets.' + id + '.', body = h('div', { class: 'w-b' });
  const el = h('figure', { class: 'embed widget w-' + id }, h('figcaption', {}, h('strong', {}, t(K + 'title')), h('span', {}, t(K + 'text'))), body); fn(body, (k, p) => t(K + k, p), K); return el;
};
// Tuval: boyuta, temaya ve görünürlüğe uyar. o.anim verilirse draw her karede çağrılır (dt saniye).
const cv = UI.wcv = function (height, label, draw, o = {}) {
  const c = h('canvas', { class: 'w-cv', role: 'img', 'aria-label': label, style: { height: height / 16 + 'rem' } }), x = c.getContext('2d'); let C = UI.colors(), vis = true, last = 0, on = !!o.anim && !UI.reduced(), T = 0, going = false;
  const paint = dt => { const r = window.devicePixelRatio || 1, W = c.clientWidth, H = c.clientHeight; if (!W) return; if (c.width !== Math.round(W * r) || c.height !== Math.round(H * r)) { c.width = Math.round(W * r); c.height = Math.round(H * r); } x.setTransform(r, 0, 0, r, 0, 0); x.direction = 'ltr'; x.fillStyle = C.bg; x.fillRect(0, 0, W, H); x.lineCap = x.lineJoin = 'round'; x.textAlign = 'start'; x.textBaseline = 'alphabetic'; x.setLineDash([]); x.globalAlpha = 1; const fs = Math.max(11, Math.min(18, 12.5 * parseFloat(getComputedStyle(document.documentElement).fontSize) / 16)); x.fs = fs; x.font = `600 ${fs}px ${FONT}`; T += dt; draw(x, W, H, C, T, dt); };
  const loop = n => { if (!c.isConnected) { going = false; UI.loops--; return; } if (on && vis) paint(Math.min(.05, (n - last) / 1000)); last = n; requestAnimationFrame(loop); };
  c.retheme = () => { C = UI.colors(); paint(0); };
  // Tuval sayfaya eklenince boyut gözlemcisi çalışır: döngü o an başlar, sayfadan çıkınca durur
  new ResizeObserver(() => { if (!c.isConnected) return; c.retheme(); if (o.anim && !going) { going = true; UI.loops++; requestAnimationFrame(loop); } }).observe(c); new IntersectionObserver(e => { vis = e[e.length - 1].isIntersecting; }).observe(c);
  const box = h('div', { class: 'w-cb' }, c);
  if (o.anim) { const b = UI.icb('', 'pause', () => { on = !on; lab(); }), lab = () => { const s = t(on ? 'ui.sim.pause' : 'ui.sim.run'); b.replaceChildren(UI.icon(on ? 'pause' : 'play')); b.title = s; b.setAttribute('aria-label', s); }; lab(); b.classList.add('w-p'); box.append(b); }
  box.redraw = () => paint(0); box.canvas = c; return box;
};
// Eksenli çizim alanı
const plot = UI.plot = function (x, W, H, C, o) {
  const l = o.left === undefined ? 46 : o.left, r = 12, tp = o.top || 26, b = 26, X = v => l + (v - o.x0) / (o.x1 - o.x0) * (W - l - r), Y = v => tp + (o.y1 - v) / (o.y1 - o.y0) * (H - tp - b);
  x.lineWidth = 1; x.strokeStyle = C.dot; x.fillStyle = C.mut; const f = x.font; x.font = `500 ${x.fs - 1}px ${FONT}`; x.textBaseline = 'middle'; let lastR = -1e9;
  for (const [v, s] of o.xt || []) { x.beginPath(); x.moveTo(X(v), tp); x.lineTo(X(v), H - b); x.stroke(); if (s) { const w = x.measureText(s).width, px = Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, X(v))); if (px - w / 2 < lastR + 6) continue; lastR = px + w / 2; x.textAlign = 'center'; x.fillText(s, px, H - b + 14); } }
  for (const [v, s] of o.yt || []) { x.beginPath(); x.moveTo(l, Y(v)); x.lineTo(W - r, Y(v)); x.stroke(); if (s) { x.textAlign = 'right'; x.fillText(s, l - 6, Y(v)); } }
  if (o.zero !== undefined) { x.strokeStyle = C.mut; x.beginPath(); x.moveTo(l, Y(o.zero)); x.lineTo(W - r, Y(o.zero)); x.stroke(); } x.font = f; x.textAlign = 'start'; x.textBaseline = 'alphabetic';
  return { X, Y, l, r: W - r, t: tp, b: H - b, line(fn, col, w = 2.4, dash, a = o.x0, z = o.x1) { x.strokeStyle = col; x.lineWidth = w; x.setLineDash(dash || []); x.beginPath(); const n = Math.max(2, Math.round((X(z) - X(a)) / 1.5)); let out = true; for (let i = 0; i <= n; i++) { const v = a + (z - a) * i / n, r = Y(fn(v)), y = Math.max(tp - 4, Math.min(H - b + 4, r)), o = r !== y || isNaN(r); if (out && o) x.moveTo(X(v), y); else if (out) { x.moveTo(X(v), y); out = false; } else { x.lineTo(X(v), y); out = o; } } x.stroke(); x.setLineDash([]); }, dot(vx, vy, col, R = 6) { x.fillStyle = col; x.strokeStyle = C.bg; x.lineWidth = 2; x.beginPath(); x.arc(X(vx), Y(vy), R, 0, 7); x.fill(); x.stroke(); } };
};
UI.legend = function (x, W, C, list) { // üstte renkli açıklama
  let px = 10; for (const [s, col] of list) { const w = x.measureText(s).width; if (px + w + 24 > W) break; x.strokeStyle = col; x.lineWidth = 3; x.beginPath(); x.moveTo(px, 13); x.lineTo(px + 14, 13); x.stroke(); x.fillStyle = C.ink; x.fillText(s, px + 19, 17); px += w + 36; }
};
const outs = UI.wouts = function (list) { // büyük sonuç satırı: [[etiket, fn]]
  const el = h('dl', { class: 'w-o' }), D = list.map(([l, f]) => { const d = h('dd'); el.append(h('div', {}, h('dt', {}, l), d)); return [d, f]; }); el.upd = () => { for (const [d, f] of D) { const s = f(); if (d.textContent !== s) d.textContent = s; } }; el.upd(); return el;
};
const ctl = UI.wctl = (...k) => h('div', { class: 'w-c' }, k);
const say = UI.wsay = () => h('p', { class: 'w-s', role: 'status' });
const disc = (x, a, b, r, f, s) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = f; x.fill(); if (s) { x.strokeStyle = s; x.stroke(); } };

/* Su benzetmesi */
D('su', (el, k) => {
  let V = 6, R = 3; const I = () => V / R, P = Array.from({ length: 70 }, (_, i) => ({ s: i / 70, y: Math.random() * 1.6 - .8 }));
  const c = cv(250, k('alt'), (x, W, H, C, T, dt) => {
    const u = Math.min(1, W / 520), tw = 110 * u + 20, th = H - 90, x0 = 16, y0 = 24, lv = V / 12, wy = y0 + th * (1 - lv), py = y0 + th - 22, x1 = x0 + tw, x2 = W - 16, mid = x1 + (x2 - x1) * .48, w0 = 19, gap = 17 - R * 1.45;
    x.fillStyle = UI.SimView.mix(C.bg, C.cold, .45); x.fillRect(x0, wy, tw, y0 + th - wy);
    const half = v => { const d = Math.abs(v - mid), a = 34, z = 62; return d < a ? gap : d < z ? gap + (w0 - gap) * (d - a) / (z - a) : w0; };
    const shape = () => { x.beginPath(); for (let v = x1; v <= x2; v += 4) x.lineTo(v, py - half(v)); for (let v = x2; v >= x1; v -= 4) x.lineTo(v, py + half(v)); x.closePath(); }; if (V > 0) { shape(); x.fill(); }
    x.strokeStyle = C.ink; x.lineWidth = 3; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x0, y0 + th); x.lineTo(x1, y0 + th); x.moveTo(x1, y0); x.lineTo(x1, py - w0); for (let v = x1; v <= x2; v += 4) x.lineTo(v, py - half(v)); x.moveTo(x1, y0 + th); for (let v = x1; v <= x2; v += 4) x.lineTo(v, py + half(v)); x.stroke();
    if (I() > 0) for (const p of P) { const px = x1 + p.s * (x2 - x1), hf = half(px); p.s = (p.s + dt * I() * .11 * w0 / Math.max(hf, 5) * .5) % 1; disc(x, px, py + p.y * hf * .8, 3.4, C.cold); }
    x.fillStyle = C.ink; x.textAlign = 'center'; x.fillText(k('press'), x0 + tw / 2, H - 22, tw + 20); x.fillText(k('narrow'), mid, H - 22, 150); x.fillStyle = C.mut; x.fillText('V', x0 + tw / 2, H - 5); x.fillText('R', mid, H - 5); x.fillText('I', x2 - 34, H - 5); x.fillStyle = C.ink; x.fillText(k('flow'), x2 - 34, H - 22, 70);
  }, { anim: 1 });
  const o = outs([[k('v'), () => UI.q(V, 'V')], [k('r'), () => UI.q(R, 'Ω')], [k('i'), () => UI.q(I(), 'A')]]);
  el.append(c, ctl(UI.slider(k('v'), { min: 0, max: 12, step: .5, value: V, unit: 'V' }, v => { V = v; o.upd(); c.redraw(); }), UI.slider(k('r'), { min: 1, max: 10, step: .5, value: R, unit: 'Ω' }, v => { R = v; o.upd(); c.redraw(); })), o);
});

/* Ohm kanunu */
D('ohm', (el, k) => {
  let V = 9, R = 300, ph = 0; const I = () => V / R;
  const c = cv(230, k('alt'), (x, W, H, C, T, dt) => {
    const a = 54, b = W - 74, y0 = 34, y1 = H - 30, per = 2 * (b - a + y1 - y0), my = (y0 + y1) / 2; ph = (ph + dt * Math.min(260, 900 * Math.pow(I(), .75))) % 26; const g = Math.min(1, V * I() / 1.5);
    x.strokeStyle = UI.SimView.mix(C.base, C.hot, Math.min(1, V / 24)); x.lineWidth = 4; x.beginPath(); x.moveTo(a, my - 8); x.lineTo(a, y0); x.lineTo(b, y0); x.lineTo(b, y1); x.stroke(); x.strokeStyle = C.base; x.beginPath(); x.moveTo(a, my + 8); x.lineTo(a, y1); x.lineTo(b, y1); x.stroke();
    x.strokeStyle = C.ink; x.lineWidth = 3; x.beginPath(); x.moveTo(a - 22, my - 8); x.lineTo(a + 22, my - 8); x.stroke(); x.lineWidth = 7; x.beginPath(); x.moveTo(a - 11, my + 8); x.lineTo(a + 11, my + 8); x.stroke(); x.fillStyle = C.hot; x.textAlign = 'center'; x.fillText('+', a - 30, my - 12); x.fillStyle = C.cold; x.fillText('−', a - 30, my + 24);
    if (g > .03) { const q = x.createRadialGradient(b, my, 6, b, my, 58); q.addColorStop(0, C.hot + Math.round(g * 150).toString(16).padStart(2, '0')); q.addColorStop(1, C.hot + '00'); x.fillStyle = q; x.fillRect(b - 60, my - 60, 120, 120); }
    x.fillStyle = C.sur; x.strokeStyle = C.ink; x.lineWidth = 2.5; const rh = 74, rw = 26; x.beginPath(); x.rect(b - rw / 2, my - rh / 2, rw, rh); x.fill(); x.stroke();
    for (let d = ph; d < per; d += 26) { let X, Y, q = d; const s1 = my - y0, w = b - a, hh = y1 - y0; if (q < s1) { X = a; Y = my - q; } else if ((q -= s1) < w) { X = a + q; Y = y0; } else if ((q -= w) < hh) { X = b; Y = y0 + q; } else if ((q -= hh) < w) { X = b - q; Y = y1; } else { X = a; Y = y1 - (q - w); } if (Math.abs(Y - my) < 10 && X === a) continue; x.lineWidth = 1; disc(x, X, Y, 4.6, C.spark, C.ink); }
    x.fillStyle = C.ink; x.font = `700 ${x.fs * 1.7}px Bahnschrift, ${FONT}`; x.fillText(UI.q(I(), 'A'), (a + b) / 2, my + 2); x.font = `600 ${x.fs}px ${FONT}`; x.fillStyle = C.mut; x.fillText(UI.q(V, 'V') + ' ÷ ' + UI.q(R, 'Ω'), (a + b) / 2, my + 24, b - a - 40);
  }, { anim: 1 });
  const s = say(), u = () => { s.textContent = k(I() > .1 ? 'much' : I() < .005 ? 'little' : 'mid', { p: UI.q(V * I(), 'W') }); c.redraw(); };
  el.append(c, ctl(UI.slider(k('v'), { min: 1, max: 24, step: .5, value: V, unit: 'V' }, v => { V = v; u(); }), UI.slider(k('r'), { min: 10, max: 10000, log: 1, value: R, unit: 'Ω' }, v => { R = v; u(); })), s); u();
});

/* Sembol galerisi */
D('sembol', (el, k) => {
  const s = say(), L = ['bat', 'ac', 'gnd', 'res', 'pot', 'cap', 'ind', 'trafo', 'sw', 'btn', 'fuse', 'rly', 'lamp', 'led', 'motor', 'buz', 'ldr', 'ntc', 'dio', 'zen', 'npn', 'nmos', 'opa', 'and', 'or', 'not', 'vm', 'am'];
  const g = h('div', { class: 'sym', role: 'group', 'aria-label': k('title') }, L.map(p => h('button', { type: 'button', 'aria-pressed': 'false', onclick: e => { g.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); s.replaceChildren(h('strong', {}, t('parts.' + p + '.name') + '. '), t('parts.' + p + '.help')); } }, UI.partThumb(p, 84, 54), h('span', {}, t('parts.' + p + '.name'))))); s.textContent = k('tap'); el.append(g, s);
});

/* Direnç renk kodu */
D('renk', (el, k) => {
  const v = { mode: 'read', n: '4', b1: 'yellow', b2: 'violet', mult: 'red', tol: 'gold', tcr: 'brown', b3: 'black' }, pic = h('div', { class: 'w-pic' }), o = outs([[k('value'), () => { const r = Calc.run('renkkod', v).out; return UI.q(r[0].value, 'Ω', 4) + ' ± ' + UI.pct(r[1].value, 2); }], [k('range'), () => { const r = Calc.run('renkkod', v).out; return UI.q(r[2].value, 'Ω', 4) + ' ... ' + UI.q(r[3].value, 'Ω', 4); }]]), s = say();
  const d = c => Calc.COLORS.indexOf(c), up = () => { pic.replaceChildren(UI.resistorSvg([v.b1, v.b2, v.mult, v.tol])); o.upd(); s.textContent = k('how', { a: d(v.b1), b: d(v.b2), m: v.mult === 'gold' ? UI.q(.1) : v.mult === 'silver' ? UI.q(.01) : Fmt.num(Math.pow(10, d(v.mult))) }) + (v.b1 === 'black' ? ' ' + t('tools.warn.firstBlack') : ''); };
  const row = (key, L) => h('div', { class: 'band' }, h('span', { id: 'bn' + key }, k(key)), h('div', { class: 'swatches', role: 'group', 'aria-labelledby': 'bn' + key }, L.map(c => h('button', { type: 'button', class: 'swatch', title: t('tools.color.' + c), 'aria-label': t('tools.color.' + c), 'aria-pressed': String(v[key] === c), style: { '--c': UI.bandHex[c] }, onclick: e => { v[key] = c; e.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); up(); } }))));
  el.append(pic, o, h('div', { class: 'bands' }, row('b1', Calc.COLORS), row('b2', Calc.COLORS), row('mult', [...Calc.COLORS, 'gold', 'silver']), row('tol', ['brown', 'red', 'green', 'blue', 'gold', 'silver'])), s); up();
});

/* Breadboard: dokunulan deliğe içten bağlı delikler yanar */
D('bread', (el, k) => {
  const N = 20, rows = ['p1', 'm1', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'p2', 'm2'], gapAt = [2, 7, 12]; let cur = [4, 3];
  const grp = (r, c) => rows[r].length > 1 ? rows[r] : (r < 7 ? 'T' : 'B') + c, y = r => r + gapAt.filter(g => r >= g).length * .9, s = say(); let geo = null;
  const c = cv(300, k('alt'), (x, W, H, C) => {
    const z = Math.min((W - 24) / (N + 1.2), (H - 16) / (y(13) + 1.4)), ox = (W - z * (N - 1)) / 2, oy = (H - z * y(13)) / 2; geo = { z, ox, oy }; const G = grp(cur[1], cur[0]);
    x.fillStyle = C.sur; x.strokeStyle = C.line; x.lineWidth = 1.5; x.beginPath(); x.roundRect(ox - z * .9, oy - z * .75, z * (N + .8), z * (y(13) + 1.5), 6); x.fill(); x.stroke();
    for (const [r, col] of [[0, C.hot], [1, C.cold], [12, C.hot], [13, C.cold]]) { x.strokeStyle = col; x.lineWidth = 1.6; const yy = oy + (y(r) + (r % 2 ? .55 : -.55)) * z; x.beginPath(); x.moveTo(ox - z * .4, yy); x.lineTo(ox + z * (N - .6), yy); x.stroke(); }
    x.strokeStyle = C.spark; x.lineWidth = z * .74; x.beginPath(); const hit = []; rows.forEach((_, r) => { for (let i = 0; i < N; i++) if (grp(r, i) === G) hit.push([i, r]); }); x.moveTo(ox + hit[0][0] * z, oy + y(hit[0][1]) * z); const e = hit[hit.length - 1]; x.lineTo(ox + e[0] * z, oy + y(e[1]) * z); x.stroke();
    rows.forEach((_, r) => { for (let i = 0; i < N; i++) { const q = grp(r, i) === G; x.fillStyle = q ? '#1b1b1b' : C.mut; const w = z * .36; x.fillRect(ox + i * z - w / 2, oy + y(r) * z - w / 2, w, w); } }); x.strokeStyle = C.acc; x.lineWidth = 2.5; x.beginPath(); x.arc(ox + cur[0] * z, oy + y(cur[1]) * z, z * .52, 0, 7); x.stroke();
  });
  const up = () => { const r = cur[1]; s.textContent = k(rows[r][0] === 'p' && rows[r].length > 1 ? 'plus' : rows[r].length > 1 ? 'minus' : 'col', { n: cur[0] + 1 }); c.redraw(); }, at = e => { if (!geo) return; const b = c.canvas.getBoundingClientRect(), i = Math.round((e.clientX - b.left - geo.ox) / geo.z), v = (e.clientY - b.top - geo.oy) / geo.z; let r = 0; rows.forEach((_, q) => { if (Math.abs(y(q) - v) < Math.abs(y(r) - v)) r = q; }); if (i < 0 || i >= N || (i === cur[0] && r === cur[1])) return; cur = [i, r]; up(); };
  c.canvas.addEventListener('pointermove', at); c.canvas.addEventListener('pointerdown', at); c.canvas.tabIndex = 0; c.canvas.setAttribute('role', 'application');
  c.canvas.addEventListener('keydown', e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!m) return; e.preventDefault(); cur = [Math.max(0, Math.min(N - 1, cur[0] + m[0])), Math.max(0, Math.min(13, cur[1] + m[1]))]; up(); }); el.append(c, s); up();
});

/* Ölçü aleti: doğru ve yanlış bağlantı */
D('multi', (el, k) => {
  const L = (...a) => a.map(q => ['w', ...q]), res = [['bat', 0, 0, 1, { V: 9 }], ['res', 8, 0, 1, { R: 470 }], ...L([0, 0, 8, 0], [8, 4, 0, 4])];
  const M = { volt: [...res, ['vm', 13, 0, 1], ...L([8, 0, 13, 0], [13, 4, 8, 4])], amp: [['bat', 0, 0, 1, { V: 9 }], ['am', 2, 0], ['res', 8, 0, 1, { R: 470 }], ...L([0, 0, 2, 0], [6, 0, 8, 0], [8, 4, 0, 4])], wrong: [...res, ['am', 13, 0, 1], ...L([8, 0, 13, 0], [13, 4, 8, 4])] };
  const c = h('canvas', { class: 'sim-cv', role: 'img', 'aria-label': k('alt') }), v = new UI.SimView(c), s = h('div', { class: 'bl', role: 'status' }), set = m => { v.load(M[m], 1); s.className = 'bl ' + (m === 'wrong' ? 'danger' : 'good-b'); s.replaceChildren(UI.icon(m === 'wrong' ? 'warn' : 'check'), h('p', {}, UI.rich(k(m + 'T')))); };
  el.append(UI.seg(k('title'), ['volt', 'amp', 'wrong'].map(m => [m, k(m)]), 'volt', set), h('div', { class: 'sim-box' }, c), s); set('volt');
});

/* RC dolma ve boşalma */
D('rc', (el, k) => {
  let R = 20000, Cf = 5e-5, at = 1; const tau = () => R * Cf, up = v => 9 * (1 - Math.exp(-v / tau())), dn = v => 9 * Math.exp(-v / tau());
  const c = cv(250, k('alt'), (x, W, H, C) => {
    const p = plot(x, W, H, C, { x0: 0, x1: 10, y0: 0, y1: 10, xt: [0, 2, 4, 6, 8, 10].map(v => [v, UI.q(v, 's')]), yt: [0, 3, 6, 9].map(v => [v, UI.q(v, 'V')]) }); x.strokeStyle = C.mut; x.setLineDash([4, 5]); x.lineWidth = 1.5; x.beginPath(); x.moveTo(p.X(tau()), p.t); x.lineTo(p.X(tau()), p.b); x.stroke(); x.setLineDash([]); x.fillStyle = C.ink; x.fillText('τ', Math.min(p.X(tau()) + 5, W - 20), p.b - 8);
    p.line(up, C.acc); p.line(dn, C.hot); p.dot(at, up(at), C.acc); p.dot(at, dn(at), C.hot); UI.legend(x, W, C, [[k('up'), C.acc], [k('down'), C.hot]]);
  }); const o = outs([[k('tau'), () => UI.q(tau(), 's')], [k('upAt'), () => UI.q(up(at), 'V')], [k('dnAt'), () => UI.q(dn(at), 'V')], [k('full'), () => UI.q(5 * tau(), 's')]]), u = () => { o.upd(); c.redraw(); };
  el.append(c, ctl(UI.slider(k('r'), { min: 5000, max: 1e5, log: 1, value: R, unit: 'Ω' }, v => { R = v; u(); }), UI.slider(k('c'), { min: 1e-5, max: 1e-4, log: 1, value: Cf, unit: 'F' }, v => { Cf = v; u(); }), UI.slider(k('t'), { min: 0, max: 10, step: .1, value: at, unit: 's' }, v => { at = v; u(); })), o);
});

/* Sinüs dalgası */
D('dalga', (el, k) => {
  let V = 325, f = 50; const c = cv(250, k('alt'), (x, W, H, C) => {
    const p = plot(x, W, H, C, { x0: 0, x1: .05, y0: -420, y1: 420, left: 56, xt: [0, .01, .02, .03, .04, .05].map(v => [v, UI.q(v, 's')]), yt: [-400, -200, 0, 200, 400].map(v => [v, UI.q(v, 'V')]), zero: 0 }), r = V / Math.SQRT2, T = 1 / f; p.line(() => r, C.spark, 2, [6, 5]); p.line(v => V * Math.sin(TAU * f * v), C.acc, 3); p.dot(T / 4, V, C.hot);
    if (T < .05) { const yy = p.Y(0) + 16; x.strokeStyle = C.ink; x.lineWidth = 1.5; x.beginPath(); x.moveTo(p.X(0), yy); x.lineTo(p.X(T), yy); x.moveTo(p.X(0), yy - 5); x.lineTo(p.X(0), yy + 5); x.moveTo(p.X(T), yy - 5); x.lineTo(p.X(T), yy + 5); x.stroke(); x.fillStyle = C.ink; x.fillText('T', p.X(T / 2) - 4, yy + 16); } UI.legend(x, W, C, [[k('peak'), C.hot], [k('rms'), C.spark]]);
  }), o = outs([[k('peak'), () => UI.q(V, 'V')], [k('rms'), () => UI.q(V / Math.SQRT2, 'V')], [k('T'), () => UI.q(1 / f, 's')], [k('f'), () => UI.q(f, 'Hz')]]), u = () => { o.upd(); c.redraw(); };
  const a = UI.slider(k('peak'), { min: 10, max: 400, step: 5, value: V, unit: 'V' }, v => { V = v; u(); }), b = UI.slider(k('f'), { min: 10, max: 200, step: 5, value: f, unit: 'Hz' }, v => { f = v; u(); }); el.append(c, ctl(a, b), o, UI.btn(k('socket'), null, () => { V = 325; f = 50; a.set(V); b.set(f); u(); }, 'small'));
});

/* Faz farkı ve güç */
D('faz', (el, k) => {
  let d = 45; const c = cv(260, k('alt'), (x, W, H, C) => {
    const p = plot(x, W, H, C, { x0: 0, x1: 2, y0: -1.25, y1: 1.25, left: 12, xt: [0, .5, 1, 1.5, 2].map(v => [v, '']), zero: 0 }), r = d * Math.PI / 180, v = q => Math.sin(TAU * q), i = q => .8 * Math.sin(TAU * q - r), w = q => v(q) * i(q); x.globalAlpha = .35;
    for (const s of [1, -1]) { x.fillStyle = s > 0 ? C.acc : C.hot; x.beginPath(); x.moveTo(p.X(0), p.Y(0)); for (let q = 0; q <= 2; q += .005) x.lineTo(p.X(q), p.Y(Math.max(0, w(q) * s) * s)); x.lineTo(p.X(2), p.Y(0)); x.fill(); } x.globalAlpha = 1; p.line(v, C.cold); p.line(i, C.spark); UI.legend(x, W, C, [[k('v'), C.cold], [k('i'), C.spark], [k('p'), C.acc], [k('pn'), C.hot]]);
  }), s = say(), o = outs([['cos φ', () => Fmt.num(Math.cos(d * Math.PI / 180), 2)], [k('work'), () => UI.pct(Math.cos(d * Math.PI / 180) * 100)], [k('back'), () => UI.pct(Math.abs(Math.sin(d * Math.PI / 180)) * 100)]]), u = () => { s.textContent = k(d === 0 ? 'res' : d > 0 ? 'ind' : 'cap'); o.upd(); c.redraw(); };
  el.append(c, ctl(UI.slider(k('phase'), { min: -90, max: 90, step: 5, value: d, unit: '°' }, v => { d = v; u(); })), o, s); u();
});
})();
