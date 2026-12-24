/* Devre çizimi ve etkileşimi: fare, dokunma ve klavye */
(function () {
'use strict';
const { Sim, DEF, make, wire, build, pins, rot, clean, sanitize, onSeg, plan, MAX_PARTS } = SimCore, UI = window.UI, t = UI.t;
const fmt = UI.simFmt = (x, u = '', d = 3) => x === null || x === undefined || isNaN(x) ? '\u2013' : UI.q(Math.abs(x) < 1e-13 ? 0 : x, u, d);
// Devre içi not: '@and' dil dosyasındaki anahtar, diğerleri kullanıcının yazısı
UI.noteText = c => { const s = String(c.v.s); return s[0] === '@' && UI.i18n.has('circuits.note.' + s.slice(1)) ? t('circuits.note.' + s.slice(1)) : s || t('parts.txt.name'); };
const FONT = '"Segoe UI", system-ui, sans-serif';
const mix = (a, b, t) => {
  const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), x = h(a), y = h(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
};

class SimView {
  constructor(cv, o = {}) {
    this.cv = cv; this.o = o; this.cx = cv.getContext('2d'); this.sim = new Sim([]);
    this.z = 20; this.ox = 100; this.oy = 100; this.speed = 1; this.run = true;
    this.sel = null; this.tool = null; this.hov = null; this.undoS = []; this.redoS = []; this.scope = null; this.sc = [];
    this.touch = false; this.bind(); this.theme();
    cv.retheme = () => this.theme(); this.vis = true; this.cost = 0; this.going = false;
    // Tuval sayfaya eklenince boyut gözlemcisi çalışır: döngü o an başlar, sayfadan çıkınca durur
    new ResizeObserver(() => { if (!cv.isConnected) return; this.theme(); this.resize(); if (!this.o.edit || !this.touched) this.fit(); this.start(); }).observe(cv);
    new IntersectionObserver(e => { this.vis = e[e.length - 1].isIntersecting; }).observe(cv);
  }
  // Ağır devrede saniyede 30 kareye iner
  start() {
    if (this.going) return; this.going = true; UI.loops++; let last = performance.now(), skip = false;
    const loop = now => {
      if (!this.cv.isConnected) { this.going = false; UI.loops--; return; }
      requestAnimationFrame(loop);
      if (this.cost > 9 && (skip = !skip)) return;
      const d = Math.min(.07, Math.max(0, now - last) / 1000); last = now;
      if (this.vis && this.cv.clientWidth) { const t0 = performance.now(); this.frame(d); this.frames = (this.frames || 0) + 1; this.cost = this.cost * .9 + (performance.now() - t0) * .1; }
    };
    requestAnimationFrame(loop);
  }
  theme() { this.C = UI.colors(); }
  resize() {
    const r = window.devicePixelRatio || 1, c = this.cv; if (!c.clientWidth) return;
    c.width = Math.round(c.clientWidth * r); c.height = Math.round(c.clientHeight * r); this.dpr = r;
  }
  load(list, speed, raw) {
    this.sim = new Sim(raw ? sanitize(list) : build(list)); this.ls = false; this.undoS = []; this.redoS = []; this.tool = null; this.speed = speed || 1; this.sel = null;
    this.scope = null; this.sc = []; this.touched = false; this.fit();
    if (this.o.onSelect) this.o.onSelect(null);
  }
  get cs() { return this.sim.cs; }
  data() { return clean(this.cs); }
  fit() {
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
    for (const q of this.cs) {
      const P = pins(q); if (!P.length) P.push([q.x, q.y], [q.x + UI.noteText(q).length * .4, q.y]);
      for (const [x, y] of P) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }
    }
    if (a > c) { a = 0; b = 0; c = 18; d = 10; }
    const W = this.cv.clientWidth, H = this.cv.clientHeight; if (!W) return;
    this.z = Math.max(8, Math.min(this.o.edit ? 26 : 30, W / (c - a + 6), H / (d - b + 4)));
    this.ox = W / 2 - (a + c) / 2 * this.z; this.oy = H / 2 - (b + d) / 2 * this.z;
  }
  snap() { this.undoS.push(JSON.stringify(this.data())); if (this.undoS.length > 80) this.undoS.shift(); this.redoS = []; }
  swap(from, to) {
    if (!from.length) return false;
    to.push(JSON.stringify(this.data())); this.sim = new Sim(JSON.parse(from.pop())); this.scope = null; this.pick(null); this.changed();
  }
  undo() { this.swap(this.undoS, this.redoS); }
  redo() { this.swap(this.redoS, this.undoS); }
  changed() { this.sim.rebuild(); this.touched = true; if (this.o.onChange) this.o.onChange(); }
  pick(c) { this.sel = c; if (this.o.onSelect) this.o.onSelect(c); }
  setTool(t) { this.tool = t; if (this.o.onTool) this.o.onTool(t); }
  add(t, x, y, r) { if (this.full()) return null; this.snap(); const c = make(t, x, y, r); this.cs.push(c); this.changed(); return c; }
  del(c) {
    c = c || this.sel; if (!c) return; this.snap(); this.sim.cs = this.cs.filter(q => q !== c);
    if (this.scope === c) this.scope = null; this.pick(null); this.changed();
  }
  full() { if (this.cs.length < MAX_PARTS) return false; if (this.o.onEvent) this.o.onEvent({ code: 'tooMany' }); return true; }
  dup() {
    const c = this.sel; if (!c || c.t === 'w' || this.full()) return; this.snap();
    const n = make(c.t, c.x + 2, c.y + 2, c.r, { ...c.v, on: c.on }); this.cs.push(n); this.changed(); this.pick(n);
  }
  nudge(dx, dy) {
    const c = this.sel; if (!c) return; this.snap(); c.x += dx; c.y += dy; if (c.t === 'w') { c.x2 += dx; c.y2 += dy; } this.changed();
  }
  // İki nokta arasında köşeli yol: başka uçlara değmeyen köşeyi seçer, ikisi de değerse düz çapraz çizer
  route(a, b, skip) {
    // Köşeli yol: başka uçlara ve kabloların üstüne değmeyen en kısa yolu seçer (L, sonra Z biçimi); bulamazsa düz çizer
    const all = [], segs = []; for (const c of this.cs) if (!skip || !skip.has(c)) { if (c.t === 'w') segs.push(c); for (const q of pins(c)) if (String(q) !== String(a) && String(q) !== String(b)) all.push(q); }
    const P = (...q) => q.slice(1).map((p, i) => [q[i], p]).filter(([u, v]) => u[0] !== v[0] || u[1] !== v[1]);
    const bad = L => all.some(q => L.some(s => onSeg(q, s[0][0], s[0][1], s[1][0], s[1][1]))) || L.slice(1).some(s => segs.some(w => onSeg(s[0], w.x, w.y, w.x2, w.y2)));
    if (a[0] === b[0] || a[1] === b[1]) { const L = [[a, b]]; if (!bad(L)) return L; }
    const C = [P(a, [b[0], a[1]], b), P(a, [a[0], b[1]], b)], lo = Math.min(a[1], b[1]), hi = Math.max(a[1], b[1]), le = Math.min(a[0], b[0]), ri = Math.max(a[0], b[0]);
    for (let d = 1; d < 7; d++) for (const y of [hi + d, lo - d, lo + d < hi ? lo + d : null]) if (y !== null) C.push(P(a, [a[0], y], [b[0], y], b));
    for (let d = 1; d < 7; d++) for (const x of [ri + d, le - d, le + d < ri ? le + d : null]) if (x !== null) C.push(P(a, [x, a[1]], [x, b[1]], b));
    let best = null, bl = 1e9; for (const L of C) { if (bad(L)) continue; const len = L.reduce((n, s) => n + Math.abs(s[0][0] - s[1][0]) + Math.abs(s[0][1] - s[1][1]), 0) + L.length * .5; if (len < bl) { bl = len; best = L; } }
    return best || [[a, b]];
  }
  connect(a, b) {
    if (String(a) === String(b) || this.full()) return; this.snap();
    for (const [p, q] of this.route(a, b)) this.cs.push(wire(p[0], p[1], q[0], q[1])); this.changed();
  }
  rotate() {
    if (this.tool) { this.tr = ((this.tr || 0) + 1) % 4; return; }
    const c = this.sel; if (!c || c.t === 'w') return; this.snap();
    if (DEF[c.t].pins.length === 2) { // iki uçluları ortasından döndür
      const m = rot([2, 0], c.r), X = c.x + m[0], Y = c.y + m[1]; c.r = (c.r + 1) % 4;
      const k = rot([2, 0], c.r); c.x = X - k[0]; c.y = Y - k[1];
    } else c.r = (c.r + 1) % 4;
    this.changed();
  }
  toggle(c) {
    if (c.dead) { c.dead = false; c.s = {}; if (this.o.onChange) this.o.onChange(); return; }
    c.on = c.on ? 0 : 1; if (this.o.onChange) this.o.onChange();
  }
  w2(e) { const r = this.cv.getBoundingClientRect(); return [(e.clientX - r.left - this.ox) / this.z, (e.clientY - r.top - this.oy) / this.z]; }
  hit(p) {
    for (let i = this.cs.length - 1; i >= 0; i--) {
      const c = this.cs[i]; if (c.t === 'w') continue;
      const l = rot([p[0] - c.x, p[1] - c.y], (4 - c.r) % 4), P = DEF[c.t].pins; let x0, x1, y0, y1;
      if (c.t === 'txt') { x0 = 0; x1 = UI.noteText(c).length * .5 + .5; y0 = -.6; y1 = .6; }
      else if (P.length === 1) {
        x0 = -1; x1 = 1; y0 = -1; y1 = 1;
        if (c.t === 'lin') { x0 = -2.2; x1 = -.4; } if (c.t === 'lout') { x1 = 2.2; x0 = .4; } if (c.t === 'gnd') { y0 = .3; y1 = 1.4; }
      } else {
        x0 = Math.min(...P.map(q => q[0])); x1 = Math.max(...P.map(q => q[0]));
        y0 = Math.min(...P.map(q => q[1])) - .9; y1 = Math.max(...P.map(q => q[1])) + .9;
        if (P.length === 2) { x0 += .5; x1 -= .5; }
      }
      if (l[0] >= x0 && l[0] <= x1 && l[1] >= y0 && l[1] <= y1) return c;
    }
    for (let i = this.cs.length - 1; i >= 0; i--) {
      const c = this.cs[i]; if (c.t !== 'w') continue;
      const dx = c.x2 - c.x, dy = c.y2 - c.y, L = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((p[0] - c.x) * dx + (p[1] - c.y) * dy) / L));
      if (Math.hypot(p[0] - c.x - t * dx, p[1] - c.y - t * dy) < .35) return c;
    }
    return null;
  }
  nearPin(p) { // dokunmada parmak için daha geniş alan
    let best = null, d0 = this.touch ? Math.min(1.1, Math.max(.6, 20 / this.z)) : Math.max(.5, 9 / this.z);
    for (const c of this.cs) for (const q of pins(c)) { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < d0) { d0 = d; best = q; } }
    return best;
  }
  shows(c) { return pins(c).every(([x, y]) => { const X = x * this.z + this.ox, Y = y * this.z + this.oy; return X > 0 && Y > 0 && X < this.cv.clientWidth && Y < this.cv.clientHeight; }); }
  // Klavyeyle eklenen parça için g'ye en yakın boş yer: gövdeler ve kablolar üst üste gelmez
  spot(t, g) {
    const box = c => { const P = pins(c), X = P.map(q => q[0]), Y = P.map(q => q[1]); return [Math.min(...X) - 1, Math.min(...Y) - 1, Math.max(...X) + 1, Math.max(...Y) + 1]; };
    const k = DEF[t].pins.length === 2 ? 2 : 0, B = this.cs.filter(c => c.t !== 'txt').map(box), free = (x, y) => { const b = box(make(t, x - k, y, 0)); return !B.some(q => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]); };
    for (let r = 0; r < 60; r++) for (let i = -r; i <= r; i++) for (const [x, y] of [[r, i], [-r, i], [i, r], [i, -r]]) if (free(g[0] + x, g[1] + y)) return [g[0] + x, g[1] + y];
    return g;
  }
  place(g) {
    const r = this.tr || 0, k = DEF[this.tool].pins.length === 2 ? rot([2, 0], r) : [0, 0];
    return this.add(this.tool, g[0] - k[0], g[1] - k[1], r);
  }
  bind() {
    const cv = this.cv, pts = new Map(); let m = null, pinch = null; cv.style.touchAction = this.o.edit ? 'none' : 'pan-y';
    cv.addEventListener('contextmenu', e => { e.preventDefault(); if (this.tool) this.setTool(null); });
    cv.addEventListener('pointerdown', e => {
      if (e.button) return;
      this.touch = e.pointerType === 'touch'; pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (this.o.edit && pts.size === 2) { // iki parmakla yakınlaştır
        const [a, b] = [...pts.values()]; if (m && m.k === 'btn') m.c.on = 0; m = null; this.dw = null; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; return;
      }
      if (pts.size > 1) return;
      const p = this.w2(e), g = [Math.round(p[0]), Math.round(p[1])]; this.mp = p;
      cv.setPointerCapture(e.pointerId);
      if (this.o.edit) {
        cv.focus();
        if (this.tool && this.tool !== 'w') { const c = this.place(g); if (c) this.pick(c); if (!e.shiftKey) this.setTool(null); return; }
        const q = this.tool === 'w' ? (this.nearPin(p) || g) : this.nearPin(p);
        if (q) { m = { k: 'wire', a: q }; this.dw = { a: q, b: q }; return; }
      }
      const c = this.hit(p);
      if (c && c.t === 'btn') { c.on = 1; m = { k: 'btn', c }; this.pick(c); return; }
      if (c) {
        m = { k: 'c', c, p, cx: e.clientX, cy: e.clientY, sx: c.x, sy: c.y, sx2: c.x2, sy2: c.y2, at: [] };
        if (this.o.edit && c.t !== 'w') {
          const P = pins(c).map(String);
          for (const w of this.cs) if (w.t === 'w') {
            if (P.includes(w.x + ',' + w.y)) m.at.push({ w, a: 'x', b: 'y', X: w.x, Y: w.y });
            if (P.includes(w.x2 + ',' + w.y2)) m.at.push({ w, a: 'x2', b: 'y2', X: w.x2, Y: w.y2 });
          }
        }
        return;
      }
      m = { k: 'pan', x: e.clientX - this.ox, y: e.clientY - this.oy };
    });
    cv.addEventListener('pointermove', e => {
      if (pts.has(e.pointerId)) pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pinch && pts.size === 2) {
        const [a, b] = [...pts.values()], r = cv.getBoundingClientRect(), d = Math.hypot(a[0] - b[0], a[1] - b[1]), x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2;
        this.ox += x - pinch.x; this.oy += y - pinch.y; this.zoom(d / pinch.d, x - r.left, y - r.top); pinch = { d, x, y }; return;
      }
      const p = this.w2(e); this.mp = p;
      if (m && m.k === 'c' && Math.hypot(e.clientX - m.cx, e.clientY - m.cy) > 10) m.far = 1;
      if (!m) {
        if (e.pointerType === 'touch') return;
        this.hov = this.hit(p); this.hp = this.o.edit ? this.nearPin(p) : null;
        const h = this.hov;
        cv.style.cursor = this.tool || this.hp ? 'crosshair' : h ? 'pointer' : this.o.edit ? 'grab' : 'default'; return;
      }
      if (m.k === 'pan') { if (this.o.edit) { this.ox = e.clientX - m.x; this.oy = e.clientY - m.y; this.touched = true; } return; }
      if (m.k === 'wire') { this.dw.b = this.nearPin(p) || [Math.round(p[0]), Math.round(p[1])]; return; }
      if (m.k === 'c' && this.o.edit) {
        const dx = Math.round(p[0] - m.p[0]), dy = Math.round(p[1] - m.p[1]);
        if (!m.mv && (dx || dy)) { this.snap(); m.mv = 1; }
        if (m.mv && (dx !== m.dx || dy !== m.dy)) {
          m.dx = dx; m.dy = dy; const c = m.c; c.x = m.sx + dx; c.y = m.sy + dy;
          if (c.t === 'w') { c.x2 = m.sx2 + dx; c.y2 = m.sy2 + dy; }
          for (const q of m.at) { q.w[q.a] = q.X + dx; q.w[q.b] = q.Y + dy; }
          this.changed();
        }
      }
    });
    const up = (e, cancel) => {
      pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
      if (!m) return; const q = m; m = null;
      if (q.k === 'btn') { q.c.on = 0; return; }
      if (cancel) { this.dw = null; return; }
      if (q.k === 'wire') {
        const { a, b } = this.dw; this.dw = null;
        if (a[0] !== b[0] || a[1] !== b[1]) {
          this.connect(a, b); if (this.tool === 'w' && this.touch) this.setTool(null);
        } else this.pick(this.hit(q.a));
        return;
      }
      if (q.k === 'c' && q.mv && q.at.length) { // sürüklenince eğilen kabloları yeniden köşeli yap
        const mine = new Set(q.at.map(a => a.w));
        for (const w of mine) if (w.x !== w.x2 && w.y !== w.y2) {
          const L = this.route([w.x, w.y], [w.x2, w.y2], new Set([w])); if (L.length < 2) continue;
          this.sim.cs = this.cs.filter(c => c !== w); for (const [a, b] of L) this.cs.push(wire(a[0], a[1], b[0], b[1]));
        }
        this.sim.cs = this.cs.filter(c => c.t !== 'w' || c.x !== c.x2 || c.y !== c.y2); this.changed();
      }
      if (q.k === 'c' && !q.mv && !(q.far && !this.o.edit)) { if (q.c.dead || (DEF[q.c.t] && DEF[q.c.t].on !== undefined)) this.toggle(q.c); this.pick(q.c); }
      if (q.k === 'pan') this.pick(null);
    };
    cv.addEventListener('pointerup', e => up(e)); cv.addEventListener('pointercancel', e => up(e, true));
    cv.addEventListener('pointerleave', () => { this.hov = null; this.hp = null; });
    if (!this.o.edit) return;
    cv.tabIndex = 0;
    cv.addEventListener('wheel', e => {
      e.preventDefault(); const r = cv.getBoundingClientRect(); this.zoom(Math.exp(-e.deltaY * .0012), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    cv.addEventListener('keydown', e => {
      const k = e.key.toLowerCase();
      if (e.ctrlKey && k === 'z') this.undo(); else if (e.ctrlKey && k === 'y') this.redo(); else if (e.ctrlKey && k === 'd') this.dup(); else if (e.ctrlKey || e.altKey) return;
      else if (k === 'delete' || k === 'backspace') this.del(); else if (k === 'r') this.rotate();
      else if (k === 'escape') { this.setTool(null); this.pick(null); } else if (k === 'w') this.setTool('w'); else if (k === '+' || k === '=') this.zoom(1.2); else if (k === '-') this.zoom(1 / 1.2);
      else if (this.sel && /^arrow/.test(k)) this.nudge(k === 'arrowleft' ? -1 : k === 'arrowright' ? 1 : 0, k === 'arrowup' ? -1 : k === 'arrowdown' ? 1 : 0); else return;
      e.preventDefault();
    });
  }
  zoom(k, x, y) {
    if (x === undefined) { x = this.cv.clientWidth / 2; y = this.cv.clientHeight / 2; }
    const z = Math.max(7, Math.min(60, this.z * k)); this.ox = x - (x - this.ox) * z / this.z; this.oy = y - (y - this.oy) * z / this.z; this.z = z; this.touched = true;
  }
  frame(d) {
    const s = this.sim;
    if (this.run && this.cs.length) {
      // Adım bütçesi: bir karede yaklaşık 6 ms hesap. Yetmezse adımlar doğruluk sınırına kadar büyür (geri Euler kararlıdır), o da yetmezse zaman yavaşlar.
      const T = d * this.speed, p = plan(this.cs, T), fit = Math.max(1, Math.floor((this.cost > 9 ? 4 : 6) / (this.stepCost || .05)));
      let h = p.h, n = Math.max(1, Math.round(T / h)); if (n > fit) { h = Math.min(T / fit, p.max); n = Math.max(1, Math.round(T / h)); }
      const t0 = performance.now(); let i = 0;
      for (; i < n; i++) { s.step(h); this.sample(); if ((i & 3) === 3 && performance.now() - t0 > (this.cost > 9 ? 5 : 8)) { i++; break; } }
      this.stepCost = (performance.now() - t0) / i;
      const mv = i => Math.abs(i) < 2e-7 ? 0 : Math.sign(i) * Math.min(6, 8 * Math.pow(Math.abs(i), .4)) * d, w1 = a => ((a % 1) + 1) % 1;
      for (const c of this.cs) {
        if (c.t === 'w') { for (const q of c.seg) q.ph = w1(q.ph + mv(q.i)); continue; }
        c.ph = w1((c.ph || 0) + mv(c.i || 0));
        if (c.pi && c.pi.length) c.pp = c.pi.map((i, k) => w1(((c.pp || [])[k] || 0) + mv(i || 0)));
        if (c.t === 'motor') c.an = (c.an || 0) + (c.s.w || 0) * d * 9;
      }
      while (s.events.length) { const e = s.events.shift(); if (this.o.onEvent) this.o.onEvent(e); }
      if (this.o.onShort && s.short !== this.ls) { this.ls = s.short; this.o.onShort(s.short); }
    }
    this.draw(); if (this.o.onFrame) this.o.onFrame(d);
  }
  setScope(c) { this.scope = c; this.sc = []; }
  sample() {
    const c = this.scope; if (!c) return;
    const w = this.win = Math.max(1e-4, this.speed * 4), a = this.sc, t = this.sim.t;
    if (a.length && t - a[a.length - 1][0] < w / 700) return;
    a.push([t, c.u || 0, c.i || 0]); while (a.length && a[0][0] < t - w) a.shift();
  }
  drawScope(cv) {
    const x = cv.getContext('2d'), r = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight, C = this.C; if (!W) return;
    if (cv.width !== Math.round(W * r) || cv.height !== Math.round(H * r)) { cv.width = Math.round(W * r); cv.height = Math.round(H * r); }
    x.setTransform(r, 0, 0, r, 0, 0); x.direction = 'ltr'; x.fillStyle = C.bg; x.fillRect(0, 0, W, H); x.strokeStyle = C.dot; x.lineWidth = 1;
    for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(W * i / 8, 0); x.lineTo(W * i / 8, H); x.stroke(); }
    for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(0, H * i / 4); x.lineTo(W, H * i / 4); x.stroke(); }
    const a = this.sc; if (a.length < 2) return;
    const t1 = a[a.length - 1][0], w = this.win; let top = 15;
    for (const [k, col, u, n] of [[1, C.acc, 'V', t('ui.sim.voltage')], [2, C.hot, 'A', t('ui.sim.current')]]) {
      let lo = 0, hi = 0; for (const q of a) { lo = Math.min(lo, q[k]); hi = Math.max(hi, q[k]); }
      const span = Math.max(hi - lo, 1e-6), pad = span * .12;
      x.strokeStyle = col; x.lineWidth = 1.8; x.beginPath();
      a.forEach((q, i) => { const X = W - (t1 - q[0]) / w * W, Y = H - (q[k] - lo + pad) / (span + 2 * pad) * H; if (i) x.lineTo(X, Y); else x.moveTo(X, Y); });
      x.stroke(); x.fillStyle = col; x.font = '600 12px ' + FONT; const z = v => Math.abs(v) < 1e-8 ? 0 : v;
      x.fillText(t('ui.sim.scopeLine', { name: n, now: fmt(z(a[a.length - 1][k]), u), max: fmt(z(hi), u), min: fmt(z(lo), u) }), 8, top, W - 16); top += 16;
    }
    x.fillStyle = C.mut; x.textAlign = 'right'; x.fillText(t('ui.sim.span', { x: fmt(w, 's') }), W - 8, H - 7); x.textAlign = 'left';
  }
  vcol(v) {
    const C = this.C; if (!(Math.abs(v) >= .02)) return C.base;
    return mix(C.base, v > 0 ? C.hot : C.cold, .3 + .7 * Math.min(1, Math.abs(v) / this.vm));
  }
  draw() {
    const x = this.cx, z = this.z, C = this.C, W = this.cv.clientWidth, H = this.cv.clientHeight; if (!W) return;
    x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); x.direction = 'ltr'; x.fillStyle = C.bg; x.fillRect(0, 0, W, H);
    if (this.o.edit && z > 11) {
      x.fillStyle = C.dot; const a = Math.floor(-this.ox / z), b = Math.floor(-this.oy / z);
      for (let i = a; i * z + this.ox < W; i++) for (let j = b; j * z + this.oy < H; j++) x.fillRect(i * z + this.ox - .8, j * z + this.oy - .8, 1.6, 1.6);
    }
    x.translate(this.ox, this.oy); x.scale(z, z); x.lineCap = 'round'; x.lineJoin = 'round';
    const V = this.sim.V; this.vm = 5; for (let i = 0; i < this.sim.N; i++) this.vm = Math.max(this.vm, Math.abs(V[i]) || 0);
    const cnt = new Map(), inc = n => cnt.set(n, (cnt.get(n) || 0) + 1);
    for (const c of this.cs) if (c.t === 'w') {
      const P = () => { x.beginPath(); x.moveTo(c.x, c.y); x.lineTo(c.x2, c.y2); x.stroke(); };
      if (c === this.sel || c === this.hov) { x.strokeStyle = C.acc; x.globalAlpha = c === this.sel ? .35 : .18; x.lineWidth = .6; P(); x.globalAlpha = 1; }
      x.strokeStyle = this.vcol(V[c.N[0]]); x.lineWidth = .13; P();
      for (const q of c.seg) { inc(q.a); inc(q.b); }
    }
    for (const c of this.cs) if (c.t !== 'w') { this.comp(c); c.N.forEach(inc); }
    for (const [n, k] of cnt) {
      const q = this.sim.pts[n]; x.beginPath();
      if (k > 2) { x.fillStyle = this.vcol(V[n]); x.arc(q[0], q[1], .17, 0, 7); x.fill(); }
      else if (k === 1 && this.o.edit) { x.fillStyle = C.bg; x.strokeStyle = C.mut; x.lineWidth = .07; x.arc(q[0], q[1], .15, 0, 7); x.fill(); x.stroke(); }
    }
    if (this.run) for (const c of this.cs) this.dots(c);
    if (this.hp) { x.strokeStyle = C.acc; x.lineWidth = .1; x.beginPath(); x.arc(this.hp[0], this.hp[1], .36, 0, 7); x.stroke(); }
    if (this.dw) { const { a, b } = this.dw; x.strokeStyle = C.acc; x.lineWidth = .15; x.beginPath(); for (const [p, q] of this.route(a, b)) { x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); } x.stroke(); }
    if (this.tool && this.tool !== 'w' && this.mp) {
      const r = this.tr || 0, k = DEF[this.tool].pins.length === 2 ? rot([2, 0], r) : [0, 0];
      const g = make(this.tool, Math.round(this.mp[0]) - k[0], Math.round(this.mp[1]) - k[1], r); g.s = {}; g.N = []; g.i = 0; g.u = 0;
      x.globalAlpha = .5; this.comp(g); x.globalAlpha = 1;
    }
    if (this.hov && !this.tool && !this.dw && this.hov.N) this.tip(this.hov);
  }
  dots(c) {
    const x = this.cx; x.fillStyle = this.C.spark; x.strokeStyle = this.C.ink; x.lineWidth = .035;
    const run = (p, q, ph) => {
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
      for (let d = ph; d < L; d += 1) { x.beginPath(); x.arc(p[0] + (q[0] - p[0]) * d / L, p[1] + (q[1] - p[1]) * d / L, .15, 0, 7); x.fill(); x.stroke(); }
    };
    if (c.t === 'w') { for (const q of c.seg) if (Math.abs(q.i) > 2e-7) run(q.p, q.q, q.ph); return; }
    const P = pins(c);
    if (c.t === 'npn' || c.t === 'pnp') { const m = rot([1.4, 0], c.r); (c.pi || []).forEach((i, k) => { if (Math.abs(i) > 2e-7) run(P[k], [c.x + m[0], c.y + m[1]], (c.pp || [])[k] || 0); }); return; }
    if (!(Math.abs(c.i) > 2e-7) || DEF[c.t].gate) return;
    if (c.t === 'spdt') run(P[0], P[c.on ? 2 : 1], c.ph); else if (c.t === 'nmos') run(P[1], P[2], c.ph); else if (P.length === 2 || c.t === 'pot') run(P[0], P[1], c.ph);
  }
  tip(c) {
    const x = this.cx, D = DEF[c.t]; let L; const z = v => Math.abs(v) < 2e-9 ? 0 : v;
    const r = UI.reading(c, this.sim);
    if (c.t === 'w') L = this.o.simple ? [t('parts.wire.name')] : [t('parts.wire.name'), fmt(z(r.u), 'V') + ' · ' + fmt(r.i < 2e-7 ? 0 : r.i, 'A')];
    else {
      L = [t('parts.' + c.t + '.name')]; if (c.dead) L.push(t('ui.sim.broken'));
      else if (this.o.simple) {}
      else if (c.t !== 'txt' && c.t !== 'gnd') L.push(fmt(z(r.u), 'V') + (D.gate || /^(lin|lout|t555)$/.test(c.t) ? '' : ' · ' + fmt(z(r.i), 'A')));
    }
    x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); x.font = '600 12px ' + FONT;
    const w = Math.max(...L.map(l => x.measureText(l).width)) + 18, h = L.length * 16 + 10;
    const X = Math.min(this.mp[0] * this.z + this.ox + 14, this.cv.clientWidth - w - 4), Y = Math.min(this.mp[1] * this.z + this.oy + 14, this.cv.clientHeight - h - 4);
    x.fillStyle = this.C.ink; x.beginPath(); x.roundRect(X, Y, w, h, 5); x.fill(); x.fillStyle = this.C.bg;
    L.forEach((l, i) => { x.font = (i ? '' : '600 ') + '12px ' + FONT; x.fillText(l, X + 9, Y + 17 + i * 16); });
  }
  comp(c) { UI.drawPart(this, c); }
}
SimView.mix = mix;
UI.SimView = SimView;
})();
