/* Ortak yardımcılar: DOM, metin biçimleme, çizim yüzeyi, görsel iskeleti */
const $ = (s, k = document) => k.querySelector(s);
function el(tag, attr, ...kids) {
  const e = document.createElement(tag);
  for (const k in attr || {}) {
    const v = attr[k]; if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'html') e.innerHTML = v; else if (k === 'cls') e.className = v; else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(3)) if (c !== null && c !== undefined && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
  return e;
}
// boş (null) çocuklar ekrana "null" yazmasın
for (const m of ['append', 'replaceChildren']) { const asil = Element.prototype[m]; Element.prototype[m] = function (...k) { return asil.apply(this, k.filter(x => x !== null && x !== undefined && x !== false)); }; }
const NS = 'http://www.w3.org/2000/svg';
function sv(tag, attr, ...kids) { const e = document.createElementNS(NS, tag); for (const k in attr || {}) { if (k.startsWith('on')) e.addEventListener(k.slice(2), attr[k]); else if (attr[k] !== undefined) e.setAttribute(k, attr[k]); } for (const c of kids.flat(3)) if (c !== null && c !== undefined) e.append(c.nodeType ? c : document.createTextNode(c)); return e; }
const kacis = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const katla = s => String(s).toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, c => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' })[c]);
const KTX = {};
function tex(t, blok) {
  const a = (blok ? 'B' : 'S') + t; if (KTX[a]) return KTX[a];
  const src = t.replace(/(\d),(\d)/g, '$1{,}$2').replace(/−/g, '-');
  let h; try { h = katex.renderToString(blok ? src : '\\displaystyle ' + src, { displayMode: !!blok, strict: 'ignore', throwOnError: true }); } catch (e) { console.error('TeX hatası: ' + t + ' :: ' + e.message); h = '<code>' + kacis(t) + '</code>'; }
  return KTX[a] = h;
}
function MD(s) { // satır içi metin -> HTML
  return String(s).split(/(\$\$[^$]+\$\$|\$[^$]+\$)/).map(p => {
    if (p.startsWith('$$')) return '<span class="blok-m">' + tex(p.slice(2, -2), true) + '</span>';
    if (p.startsWith('$') && p.length > 2) return tex(p.slice(1, -1));
    return kacis(p).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
  }).join('');
}
const md = (tag, cls, s) => el(tag, { cls, html: MD(s) });
const karistir = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
const cv = n => getComputedStyle(document.documentElement).getPropertyValue('--' + n).trim() || '#888';
const RENK = ['ana', 'kir', 'yes', 'sari', 'mor'];
const yazi = () => parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;

/* ---- 2B çizim yüzeyi ---- */
class Plot {
  constructor(host, o) {
    this.o = Object.assign({ x: [-6, 6], y: [-4, 4], oran: .6, eksen: true, enfazla: 390 }, o);
    this.cv = el('canvas', { cls: 'tuval', role: 'img', 'aria-label': o.ad || 'Etkileşimli grafik' }); host.append(this.cv); this.c = this.cv.getContext('2d'); this.tut = []; this.ciz = o.ciz || (() => { });
    this.xr = this.o.x.slice(); this.yr = this.o.y.slice();
    new ResizeObserver(() => requestAnimationFrame(() => { if (this.cv.isConnected && Math.abs(this.cv.clientWidth - this.w) > 1) this.yenile(); })).observe(this.cv);
    this._fare(); queueMicrotask(() => this.yenile());
  }
  olcu() {
    const w = this.cv.clientWidth || 560, h = Math.min(this.o.enfazla, Math.round(w * this.o.oran)), d = devicePixelRatio || 1; this.w = w; this.h = h;
    this.cv.style.height = h + 'px'; if (this.cv.width !== Math.round(w * d) || this.cv.height !== Math.round(h * d)) { this.cv.width = Math.round(w * d); this.cv.height = Math.round(h * d); }
    this.c.setTransform(d, 0, 0, d, 0, 0);
    if (this.o.esit) { // iki eksende aynı ölçek
      const ox = this.xr0 || (this.xr0 = this.xr.slice()), oy = this.yr0 || (this.yr0 = this.yr.slice()); const s = Math.max((ox[1] - ox[0]) / w, (oy[1] - oy[0]) / h), mx = (ox[0] + ox[1]) / 2, my = (oy[0] + oy[1]) / 2;
      this.xr = [mx - s * w / 2, mx + s * w / 2]; this.yr = [my - s * h / 2, my + s * h / 2];
    }
  }
  X(x) { return (x - this.xr[0]) / (this.xr[1] - this.xr[0]) * this.w; }
  Y(y) { return this.h - (y - this.yr[0]) / (this.yr[1] - this.yr[0]) * this.h; }
  ix(p) { return this.xr[0] + p / this.w * (this.xr[1] - this.xr[0]); }
  iy(p) { return this.yr[0] + (this.h - p) / this.h * (this.yr[1] - this.yr[0]); }
  yenile() { this.olcu(); const c = this.c; c.clearRect(0, 0, this.w, this.h); const ar = () => [...this.xr, ...this.yr].join(), a0 = ar(); if (this.o.eksen) this.izgara(); this.ciz(this); if (ar() !== a0) { c.clearRect(0, 0, this.w, this.h); if (this.o.eksen) this.izgara(); this.ciz(this); } for (const t of this.tut) if (!t.gizli) { c.beginPath(); c.arc(this.X(t.x()), this.Y(t.y()), 9, 0, 7); c.fillStyle = cv(t.renk || 'ana') + '33'; c.fill(); this.nokta(t.x(), t.y(), t.renk || 'ana', t.ad, 5); } }
  adim(r, px) { const ham = r / px * 62 * yazi(), k = 10 ** Math.floor(Math.log10(ham)), m = ham / k; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * k; }
  izgara() {
    const c = this.c, sx = this.o.adimx || this.adim(this.xr[1] - this.xr[0], this.w), sy = this.o.adimy || (this.o.esit ? sx : this.adim(this.yr[1] - this.yr[0], this.h)); c.lineWidth = 1; c.font = `${11 * yazi()}px Lexend, sans-serif`;
    const x0 = Math.min(Math.max(this.X(0), 0), this.w), y0 = Math.min(Math.max(this.Y(0), 0), this.h);
    for (let i = Math.ceil(this.xr[0] / sx); i * sx <= this.xr[1]; i++) { const X = this.X(i * sx); c.strokeStyle = cv('izgara'); c.beginPath(); c.moveTo(X, 0); c.lineTo(X, this.h); c.stroke(); if (i && !this.o.etiketsiz && X > 12 && X < this.w - 12) { c.fillStyle = cv('soluk'); c.textAlign = 'center'; c.textBaseline = 'top'; c.fillText(M.fmt(i * sx), X, Math.min(y0 + 4, this.h - 15 * yazi())); } }
    for (let i = Math.ceil(this.yr[0] / sy); i * sy <= this.yr[1]; i++) { const Y = this.Y(i * sy); c.strokeStyle = cv('izgara'); c.beginPath(); c.moveTo(0, Y); c.lineTo(this.w, Y); c.stroke(); if (i && !this.o.etiketsiz && Y > 9 && Y < this.h - 9) { c.fillStyle = cv('soluk'); const sol = x0 < 34; c.textAlign = sol ? 'left' : 'right'; c.textBaseline = 'middle'; c.fillText(M.fmt(i * sy), sol ? x0 + 5 : x0 - 5, Y); } }
    c.strokeStyle = cv('soluk'); c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, y0); c.lineTo(this.w, y0); c.moveTo(x0, 0); c.lineTo(x0, this.h); c.stroke();
  }
  fn(f, renk = 'ana', kal = 2.6, a, b, kesik) {
    const c = this.c; c.save(); c.strokeStyle = renk[0] === '#' ? renk : cv(renk); c.lineWidth = kal; c.lineJoin = 'round'; if (kesik) c.setLineDash([6, 5]); c.beginPath(); let ac = false, py = 0;
    const p0 = a === undefined ? 0 : this.X(a), p1 = b === undefined ? this.w : this.X(b);
    for (let p = p0; p <= p1 + .01; p += 1) { let y; try { y = f(this.ix(p)); } catch (e) { y = NaN; } if (!isFinite(y)) { ac = false; continue; } const Y = Math.max(-3 * this.h, Math.min(4 * this.h, this.Y(y))); if (ac && Math.abs(Y - py) > this.h * 1.5) ac = false; ac ? c.lineTo(p, Y) : c.moveTo(p, Y); ac = true; py = Y; }
    c.stroke(); c.restore();
  }
  yol(pts, renk = 'ana', kal = 2.4, dolgu, kapa, kesik) { const c = this.c; if (!pts.length) return; c.save(); c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(this.X(p[0]), this.Y(p[1])) : c.moveTo(this.X(p[0]), this.Y(p[1]))); if (kapa || dolgu) c.closePath(); if (dolgu) { c.fillStyle = cv(dolgu) + (this.saydam || '33'); c.fill(); } if (kesik) c.setLineDash([6, 5]); c.lineJoin = 'round'; if (kal) { c.strokeStyle = renk[0] === '#' ? renk : cv(renk); c.lineWidth = kal; c.stroke(); } c.restore(); }
  cizgi(x1, y1, x2, y2, renk = 'soluk', kal = 2, kesik) { this.yol([[x1, y1], [x2, y2]], renk, kal, null, false, kesik); }
  golge(f, a, b, renk = 'ana', g = () => 0) { const n = 160, P = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; P.push([x, f(x)]); } for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; P.push([x, g(x)]); } this.yol(P.filter(p => isFinite(p[1])), renk, 0, renk); }
  ok(x1, y1, x2, y2, renk = 'ana', ad, kal = 3) { const X1 = this.X(x1), Y1 = this.Y(y1), X2 = this.X(x2), Y2 = this.Y(y2), L = Math.hypot(X2 - X1, Y2 - Y1); if (L < 1) return; const u = (X2 - X1) / L, v = (Y2 - Y1) / L, s = Math.min(kal * 4, L * .5), c = this.c; c.strokeStyle = c.fillStyle = cv(renk); c.lineWidth = kal; c.beginPath(); c.moveTo(X1, Y1); c.lineTo(X2 - u * s * .8, Y2 - v * s * .8); c.stroke(); c.beginPath(); c.moveTo(X2, Y2); c.lineTo(X2 - u * s - v * s * .5, Y2 - v * s + u * s * .5); c.lineTo(X2 - u * s + v * s * .5, Y2 - v * s - u * s * .5); c.fill(); if (ad) this.metin((x1 + x2) / 2, (y1 + y2) / 2, ad, renk, -v * 14, u * 14 * (u < 0 ? -1 : 1) - 10); }
  nokta(x, y, renk = 'ana', ad, r = 5) { const c = this.c; c.beginPath(); c.arc(this.X(x), this.Y(y), r, 0, 7); c.fillStyle = cv(renk); c.fill(); if (ad) this.metin(x, y, ad, renk, 9, -11, 'left'); }
  bosnokta(x, y, renk = 'ana') { const c = this.c; c.beginPath(); c.arc(this.X(x), this.Y(y), 5, 0, 7); c.fillStyle = cv('yuzey'); c.fill(); c.strokeStyle = cv(renk); c.lineWidth = 2; c.stroke(); }
  daire(x, y, r, renk = 'ana', dolgu, kal = 2.4) { const c = this.c; c.beginPath(); c.ellipse(this.X(x), this.Y(y), Math.abs(this.X(r) - this.X(0)), Math.abs(this.Y(r) - this.Y(0)), 0, 0, 7); if (dolgu) { c.fillStyle = cv(dolgu) + '33'; c.fill(); } if (kal) { c.strokeStyle = cv(renk); c.lineWidth = kal; c.stroke(); } }
  kutu(x1, y1, x2, y2, renk = 'ana', kal = 1.5) { this.yol([[x1, y1], [x2, y1], [x2, y2], [x1, y2]], renk, kal, renk, true); }
  metin(x, y, t, renk = 'yazi', dx = 0, dy = 0, hiza = 'center', b = 13) { const c = this.c; c.font = `600 ${b * yazi()}px Lexend, sans-serif`; c.textAlign = hiza; c.textBaseline = 'middle'; const X = this.X(x) + dx, Y = this.Y(y) + dy; c.lineWidth = 4; c.strokeStyle = cv('yuzey'); c.lineJoin = 'round'; c.strokeText(t, X, Y); c.fillStyle = cv(renk); c.fillText(t, X, Y); }
  tutamac(x, y, set, renk, ad) { this.tut.push({ x, y, set, renk, ad }); }
  _fare() {
    const cv = this.cv; let ak = null, kay = null; const k = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener('pointerdown', e => { const [px, py] = k(e); let en = 28; for (const t of this.tut) { const d = Math.hypot(this.X(t.x()) - px, this.Y(t.y()) - py); if (d < en) { en = d; ak = t; } } if (ak) { cv.setPointerCapture(e.pointerId); e.preventDefault(); } else if (this.o.tikla) this.o.tikla(this.ix(px), this.iy(py)); else if (this.o.gez) { kay = [px, py, this.xr.slice(), this.yr.slice()]; cv.setPointerCapture(e.pointerId); } });
    cv.addEventListener('pointermove', e => { const [px, py] = k(e); if (ak) { ak.set(this.ix(Math.max(0, Math.min(this.w, px))), this.iy(Math.max(0, Math.min(this.h, py)))); this.o.degis && this.o.degis(); this.yenile(); } else if (kay) { const dx = (px - kay[0]) / this.w * (kay[2][1] - kay[2][0]), dy = (py - kay[1]) / this.h * (kay[3][1] - kay[3][0]); this.xr = kay[2].map(v => v - dx); this.yr = kay[3].map(v => v + dy); this.xr0 = this.yr0 = null; this.yenile(); } else { cv.style.cursor = this.tut.some(t => Math.hypot(this.X(t.x()) - px, this.Y(t.y()) - py) < 22) ? 'grab' : this.o.gez ? 'move' : this.o.tikla ? 'crosshair' : 'default'; this.o.uzerinde && this.o.uzerinde(this.ix(px), this.iy(py), px, py); } });
    const b = () => { ak = kay = null; }; cv.addEventListener('pointerup', b); cv.addEventListener('pointercancel', b); cv.style.touchAction = this.o.gez ? 'none' : 'pan-y';
    if (this.o.gez) cv.addEventListener('wheel', e => { e.preventDefault(); const [px, py] = k(e); this.yakinlas(e.deltaY > 0 ? 1.15 : 1 / 1.15, this.ix(px), this.iy(py)); }, { passive: false });
  }
  yakinlas(s, x = (this.xr[0] + this.xr[1]) / 2, y = (this.yr[0] + this.yr[1]) / 2) { if ((this.xr[1] - this.xr[0]) * s > 1e6 || (this.xr[1] - this.xr[0]) * s < 1e-4) return; this.xr = this.xr.map(v => x + (v - x) * s); this.yr = this.yr.map(v => y + (v - y) * s); this.xr0 = this.yr0 = null; this.yenile(); }
}

/* ---- 3B izdüşüm ---- */
class Uc extends Plot {
  constructor(host, o) {
    super(host, Object.assign({ x: [-3, 3], y: [-2, 2], esit: true, eksen: false, oran: .62 }, o)); this.a = o.a ?? .7; this.b = o.b ?? .45; let k = null; this.cv.style.cursor = 'grab';
    this.cv.addEventListener('pointerdown', e => { k = [e.clientX, e.clientY, this.a, this.b]; this.cv.setPointerCapture(e.pointerId); });
    this.cv.addEventListener('pointermove', e => { this.cv.style.cursor = 'grab'; if (!k) return; this.a = k[2] + (e.clientX - k[0]) * .01; this.b = Math.max(-1.5, Math.min(1.5, k[3] + (e.clientY - k[1]) * .01)); this.yenile(); });
    const b = () => k = null; this.cv.addEventListener('pointerup', b); this.cv.addEventListener('pointercancel', b);
  }
  P([x, y, z]) { const ca = Math.cos(this.a), sa = Math.sin(this.a), cb = Math.cos(this.b), sb = Math.sin(this.b), u = x * ca - y * sa, v = x * sa + y * ca; return [u, z * cb + v * sb, v * cb - z * sb]; }
  yuzler(F) { // F: [{n:[[x,y,z]...], r:renk, s:0..1 parlaklık}]
    const c = this.c, L = F.map(f => { const q = f.n.map(p => this.P(p)); return { q, f, d: q.reduce((s, p) => s + p[2], 0) / q.length }; }).sort((a, b) => b.d - a.d);
    for (const { q, f } of L) { c.beginPath(); q.forEach((p, i) => i ? c.lineTo(this.X(p[0]), this.Y(p[1])) : c.moveTo(this.X(p[0]), this.Y(p[1]))); c.closePath(); c.globalAlpha = f.o ?? .8; c.fillStyle = f.hsl || cv(f.r || 'ana'); c.fill(); if (!f.hsl) { c.fillStyle = `rgba(255,255,255,${.45 * (f.s ?? .3)})`; c.fill(); } c.globalAlpha = 1; if (f.k !== 0) { c.strokeStyle = cv('yuzey'); c.lineWidth = f.k || .8; c.stroke(); } }
  }
  cz(p, q, renk = 'soluk', kal = 1.5, kesik) { const a = this.P(p), b = this.P(q); this.cizgi(a[0], a[1], b[0], b[1], renk, kal, kesik); }
  nk(p, renk, ad, r = 5) { const a = this.P(p); this.nokta(a[0], a[1], renk, ad, r); }
  oq(p, q, renk, ad) { const a = this.P(p), b = this.P(q); this.ok(a[0], a[1], b[0], b[1], renk, null, 3); if (ad) this.metin(b[0], b[1], ad, renk, 8, -8); }
  eksenler(L = 2) { this.cz([0, 0, 0], [L, 0, 0], 'kir'); this.cz([0, 0, 0], [0, L, 0], 'yes'); this.cz([0, 0, 0], [0, 0, L], 'ana'); const e = [[L, 0, 0, 'x', 'kir'], [0, L, 0, 'y', 'yes'], [0, 0, L, 'z', 'ana']]; for (const [x, y, z, t, r] of e) { const a = this.P([x, y, z]); this.metin(a[0], a[1], t, r, 6, -6); } }
}

/* ---- Görsel iskeleti ---- */
const W = {};
function gorsel(ad, p = {}, aciklama) {
  const sahne = el('div', { cls: 'w-sahne' }), kontrol = el('div', { cls: 'w-kontrol' }), cikti = el('div', { cls: 'w-cikti', 'aria-live': 'polite' }), kok = el('div', { cls: 'w', 'data-w': ad }, aciklama ? el('p', { cls: 'w-yonerge', html: MD(aciklama) }) : null, sahne, kontrol, cikti);
  const c = {
    kok, sahne, kontrol, p,
    cikti(t) { cikti.innerHTML = MD(t); },
    slider(ad, min, max, st, val, cb, f = v => M.fmt(v)) {
      const o = el('output', {}, f(val)), i = el('input', { type: 'range', min, max, step: st, value: val, 'aria-label': ad.replace(/\$/g, '') }), r = { v: val, set(v, sus) { v = Math.max(+i.min, Math.min(+i.max, v)); r.v = v; i.value = v; o.textContent = f(v); if (!sus) cb(v); }, i, max(m) { i.max = m; if (r.v > m) r.set(m, true); } };
      i.addEventListener('input', () => { r.v = +i.value; o.textContent = f(r.v); cb(r.v); });
      kontrol.append(el('label', { cls: 'w-kaydir' }, el('span', { html: MD(ad) }), i, o)); return r;
    },
    btn(t, cb, cls = '') { const b = el('button', { cls: 'dg kucuk ' + cls, type: 'button', onclick: cb }, t); kontrol.append(b); return b; },
    seg(L, val, cb) { const g = el('div', { cls: 'seg', role: 'group' }); const B = L.map(([v, t]) => { const b = el('button', { type: 'button', 'aria-pressed': v === val ? 'true' : 'false', onclick: () => { B.forEach(q => q.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); cb(v); } }, el('span', { html: MD(t) })); return b; }); g.append(...B); kontrol.append(g); return g; },
    plot(o) { return new Plot(sahne, o); }, uc(o) { return new Uc(sahne, o); },
    svg(w, h) { const s = sv('svg', { viewBox: `0 0 ${w} ${h}`, cls: 'w-svg', role: 'img' }); s.setAttribute('class', 'w-svg'); s.style.maxWidth = w * 1.25 + 'px'; sahne.append(s); return s; },
    anim(f) { let d = false, t0 = null, son = null; const k = t => { if (d || !kok.isConnected) return; if (t0 === null) t0 = son = t; const r = f((t - t0) / 1000, Math.min(.05, (t - son) / 1000)); son = t; if (r !== false) requestAnimationFrame(k); }; requestAnimationFrame(k); return () => { d = true; }; }
  };
  if (!W[ad]) { console.error('Görsel yok: ' + ad); return kok; }
  try { W[ad](c, p); } catch (e) { console.error('Görsel hatası ' + ad + ': ' + e.stack); }
  if (!kontrol.children.length) kontrol.remove();
  return kok;
}
