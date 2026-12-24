'use strict';
// Ortak parçalar: kayıt, DOM yardımcıları, piyano, klavye/MIDI girişi, metronom, gezinme
const $ = s => document.querySelector(s);
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const k in props || {}) {
    const v = props[k];
    if (v === undefined || v === null) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style') Object.assign(el.style, v);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'checked' || k === 'disabled' || k === 'hidden') el[k] = v;
    else if (k !== 'value') el.setAttribute(k, v);
  }
  el.append(...kids.flat(9).filter(x => x !== null && x !== undefined && x !== false));
  if (props && props.value !== undefined) el.value = props.value; // min/max ve seçeneklerden sonra
  return el;
}

const KEY = 'tuse.v1';
const DEFAULTS = {
  set: { theme: 'sistem', volume: .8, reverb: .35, instrument: 'piyano', layout: 'kolay', view: 'piyano', names: 'solfej', labels: 'ikisi', goal: 10, accomp: true, bpm: 80 },
  best: {}, lessons: {}, days: {}, games: {}, custom: [], recs: []
};
function mergeStore(o) {
  const obj = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
  o = obj(o); const r = { set: { ...DEFAULTS.set } };
  for (const k in DEFAULTS.set) if (typeof obj(o.set)[k] === typeof DEFAULTS.set[k]) r.set[k] = o.set[k];
  if (!LAYOUTS[r.set.layout]) r.set.layout = 'kolay';
  for (const k of ['best', 'lessons', 'days', 'games']) r[k] = { ...obj(o[k]) };
  r.custom = (Array.isArray(o.custom) ? o.custom : []).filter(s => { try { return s && typeof s.id === 'string' && typeof s.title === 'string' && s.bpm > 0 && s.beats > 0 && parseNotes(s.notes).notes.length; } catch { return false; } });
  r.recs = (Array.isArray(o.recs) ? o.recs : []).filter(x => x && typeof x.name === 'string' && Array.isArray(x.ev));
  return r;
}
let db;
try { db = mergeStore(JSON.parse(localStorage.getItem(KEY))); } catch { db = mergeStore(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { toast('Kayıt yapılamadı: depolama dolu'); } };
const S = () => db.set;
const nm = m => noteName(m, S().names);

let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200); }
let modalBack;
function modal(...kids) {
  releaseAll(); modalBack = document.activeElement;
  $('#modal').replaceChildren(h('div', { class: 'panel', role: 'dialog', 'aria-modal': 'true' }, kids));
  $('#modal').querySelector('input,textarea,button')?.focus();
}
function closeModal() { $('#modal').replaceChildren(); modalBack?.focus?.(); }
function ask(title, text, yes, fn) {
  modal(h('h2', {}, title), h('p', {}, text), h('div', { class: 'row' },
    h('button', { class: 'btn', onclick: closeModal }, 'Vazgeç'), h('button', { class: 'btn pri', onclick: () => { closeModal(); fn(); } }, yes)));
}
function seg(opts, cur, fn, label) {
  const el = h('div', { class: 'seg', role: 'group', 'aria-label': label });
  const paint = v => [...el.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
  for (const [v, t] of opts) el.append(h('button', { 'data-v': v, onclick: () => { paint(v); fn(v); } }, t));
  paint(cur); el.paint = paint; return el;
}
const stars = n => h('span', { class: 'stars', role: 'img', 'aria-label': `${n} yıldız` }, '★'.repeat(n), h('span', {}, '★'.repeat(3 - n)));

/* ---- Tema ---- */
const mq = matchMedia('(prefers-color-scheme: dark)');
const palette = {};
function applyTheme() {
  const dark = S().theme === 'koyu' || (S().theme === 'sistem' && mq.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  window.desktop?.setTheme(dark);
  const cs = getComputedStyle(document.documentElement);
  for (const k of ['line', 'ink', 'mute', 'acc', 'acc-ink', 'left', 'bad', 'bg', 'panel']) palette[k] = cs.getPropertyValue('--' + k).trim();
}
mq.addEventListener('change', applyTheme);

/* ---- Piyano ---- */
const Piano = {
  force: null, lock: false, shift: 0, hints: [], els: new Map(), marks: new Map(),
  get layout() { return this.force || S().layout; },
  code(m) { return codeFor(m - 12 * this.shift, this.layout); },
  key(m) { const c = this.code(m); return c ? KEY_LABEL[c] : ''; },
  render() {
    const L = LAYOUTS[this.layout], off = 12 * this.shift, lab = S().labels, box = $('#keys');
    this.els.clear();
    if (S().view === 'qklavye' && !this.lock) {
      box.className = 'qk';
      box.replaceChildren(...Q_ROWS.map(r => h('div', { class: 'qr', style: { paddingLeft: r.off * 6.25 + '%' } }, r.keys.map(([code, t]) => {
        const b = L.map[code];
        if (b === undefined) return h('div', { class: 'q' }, h('b', {}, t));
        const m = b + off, el = h('button', { class: `q ${isBlack(m) ? 'b2' : 'w2'}`, tabindex: -1, 'data-m': m }, h('b', {}, t), h('small', {}, nm(m)));
        if (!this.els.has(m)) this.els.set(m, []);
        this.els.get(m).push(el); return el;
      }))));
    } else {
      box.className = 'piano'; box.replaceChildren();
      const whites = []; for (let m = L.lo; m <= L.hi; m++) if (!isBlack(m)) whites.push(m);
      const w = 100 / whites.length;
      for (let m = L.lo; m <= L.hi; m++) {
        const M = m + off, bl = isBlack(m), k = KEY_LABEL[codeFor(m, this.layout)];
        const el = h('button', { class: 'k ' + (bl ? 'b' : 'w'), tabindex: -1, 'data-m': M, 'aria-label': `${nm(M)}, ${k} tuşu` }, lab !== 'nota' && h('b', {}, k), lab !== 'harf' && h('small', {}, nm(M)));
        if (bl) { const i = whites.indexOf(m - 1) + 1; el.style.width = w * .62 + '%'; el.style.left = w * (i - .31) + '%'; }
        box.append(el); this.els.set(M, [el]);
      }
    }
    this.paintHints();
    $('#layoutSeg')?.paint(this.layout);
    for (const b of document.querySelectorAll('#layoutSeg button')) b.disabled = !!this.force;
    for (const id of ['#viewSeg', '#octBox']) if ($(id)) $(id).hidden = this.lock;
    if ($('#oct')) $('#oct').textContent = (this.shift > 0 ? '+' : '') + this.shift;
  },
  config(force, lock) {
    if (force === this.force && !!lock === this.lock) return;
    releaseAll(); this.force = force; this.lock = !!lock; if (lock) this.shift = 0; this.render();
  },
  setShift(n) { if (this.lock) return; n = Math.max(-2, Math.min(2, n)); if (n !== this.shift) { releaseAll(); this.shift = n; this.render(); } },
  cls(m, c, on) { for (const e of this.els.get(m) || []) e.classList.toggle(c, on); },
  hint(list) { for (const x of this.hints) this.cls(x.m, x.left ? 'hintl' : 'hint', false); this.hints = list; this.paintHints(); },
  paintHints() { for (const x of this.hints) this.cls(x.m, x.left ? 'hintl' : 'hint', true); },
  flash(m, c, ms) { this.cls(m, c, true); const k = m + c; clearTimeout(this.marks.get(k)); this.marks.set(k, setTimeout(() => this.cls(m, c, false), ms)); },
  clear() { for (const t of this.marks.values()) clearTimeout(t); this.marks.clear(); for (const m of this.els.keys()) for (const c of ['on', 'onl', 'bad']) this.cls(m, c, false); this.hint([]); }
};

/* ---- Giriş: klavye, fare, MIDI ---- */
let view = {}, lastPlay = 0;
const held = new Map(), counts = new Map();
function press(src, m, vel = .8) {
  if (held.has(src)) return;
  held.set(src, m); counts.set(m, (counts.get(m) || 0) + 1);
  lastPlay = Date.now(); Sound.on(m, vel); Piano.cls(m, 'on', true); view.noteOn?.(m);
}
function release(src) {
  const m = held.get(src); if (m === undefined) return;
  held.delete(src); const n = counts.get(m) - 1; if (n > 0) { counts.set(m, n); return; }
  counts.delete(m); Sound.off(m); Piano.cls(m, 'on', false); view.noteOff?.(m);
}
function pedal(on) { Sound.pedal(on); $('#pedal')?.setAttribute('aria-pressed', on); }
function releaseAll() { for (const s of [...held.keys()]) release(s); pedal(false); }
const typing = t => t.closest?.('textarea,select,input:not([type=range]):not([type=checkbox])');

addEventListener('keydown', e => {
  if (e.key === 'Escape') { if ($('#modal').firstChild) closeModal(); else view.esc?.(); return; }
  if ($('#modal').firstChild || typing(e.target) || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) { if (view.tap) view.tap(); else pedal(true); } return; }
  if (e.key === 'Enter' && !e.repeat && !e.target.closest('button,input')) { view.enter?.(); return; }
  if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && e.target.type !== 'range') { Piano.setShift(Piano.shift + (e.key === 'ArrowRight' ? 1 : -1)); return; }
  const b = LAYOUTS[Piano.layout].map[e.code]; if (b === undefined) return;
  e.preventDefault(); if (!e.repeat) press(e.code, b + 12 * Piano.shift);
});
addEventListener('keyup', e => {
  if (e.code === 'Space') { if (!typing(e.target) && !$('#modal').firstChild) e.preventDefault(); pedal(false); return; }
  release(e.code);
});
addEventListener('blur', () => { releaseAll(); view.blur?.(); });
// Fareyle tıklanan düğme odağı tutmasın; Enter ve Boşluk çalmaya ayrılı.
addEventListener('click', e => { if (e.detail > 0) e.target.closest('button,input[type=range],input[type=checkbox]')?.blur(); });
addEventListener('change', e => { if (e.target.tagName === 'SELECT') e.target.blur(); });
addEventListener('pointerup', () => release('mouse'));
addEventListener('pointercancel', () => release('mouse'));

let midiCount = 0;
function connectMidi() {
  navigator.requestMIDIAccess?.().then(a => {
    const bind = () => {
      midiCount = 0;
      for (const i of a.inputs.values()) {
        if (i.state === 'connected') midiCount++;
        i.onmidimessage = ({ data: [s, n, v] }) => {
          const c = s & 0xf0;
          if (c === 0x90 && v) press('midi' + n, n, .25 + v / 127 * .75);
          else if (c === 0x80 || c === 0x90) release('midi' + n);
          else if (c === 0xb0 && n === 64) pedal(v >= 64);
        };
      }
    };
    bind(); a.onstatechange = bind;
  }).catch(() => {});
}

/* ---- Metronom ---- */
const Metro = {
  on: false, id: 0,
  toggle(x = !this.on) {
    this.on = x; clearInterval(this.id); $('#metro')?.setAttribute('aria-pressed', x);
    if (!x) return;
    let next = Sound.now() + .08, n = 0;
    this.id = setInterval(() => { while (next < Sound.now() + .12) { Sound.click(n % 4 === 0, next); next += 60 / S().bpm; n++; } }, 25);
  }
};
const clampNum = (v, a, b, d) => { v = parseFloat(v); return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d; };

function buildDock() {
  const set = (k, v) => { S()[k] = v; save(); };
  const keys = h('div', { id: 'keys' });
  keys.addEventListener('pointerdown', e => { const k = e.target.closest('[data-m]'); if (k) { e.preventDefault(); press('mouse', +k.dataset.m); } });
  keys.addEventListener('pointerover', e => { const k = e.target.closest('[data-m]'); if (k && e.buttons === 1 && held.has('mouse')) { release('mouse'); press('mouse', +k.dataset.m); } });
  const lay = seg([['kolay', 'Kolay'], ['genis', 'Geniş']], S().layout, v => { releaseAll(); set('layout', v); Piano.render(); view.layout?.(); }, 'Tuş düzeni'); lay.id = 'layoutSeg';
  const vw = seg([['piyano', 'Piyano'], ['qklavye', 'Q klavye']], S().view, v => { set('view', v); Piano.render(); }, 'Görünüm'); vw.id = 'viewSeg';
  $('#dock').replaceChildren(h('div', { class: 'felt' }), keys, h('div', { class: 'dockbar' },
    vw, lay,
    h('span', { id: 'octBox', class: 'row' }, h('button', { class: 'btn sm', 'aria-label': 'Bir oktav kalın', onclick: () => Piano.setShift(Piano.shift - 1) }, '−'), h('span', { class: 'small mute' }, 'Oktav ', h('span', { id: 'oct' }, '0')), h('button', { class: 'btn sm', 'aria-label': 'Bir oktav ince', onclick: () => Piano.setShift(Piano.shift + 1) }, '+')),
    h('button', { id: 'pedal', class: 'btn sm', 'aria-pressed': false, title: 'Boşluk tuşuna basılı tut', onpointerdown: () => pedal(true), onpointerup: () => pedal(false), onpointerleave: () => pedal(false) }, 'Pedal: Boşluk'),
    h('span', { class: 'row sp' },
      h('span', { class: 'row', id: 'metroBox' }, h('button', { id: 'metro', class: 'btn sm', 'aria-pressed': false, onclick: () => Metro.toggle() }, 'Metronom'),
        h('label', {}, h('input', { type: 'number', min: 40, max: 220, value: S().bpm, 'aria-label': 'Metronom hızı', onchange: e => { e.target.value = clampNum(e.target.value, 40, 220, 80); set('bpm', +e.target.value); e.target.blur(); } }), 'vuruş/dk')),
      h('label', {}, 'Ses', h('input', { type: 'range', min: 0, max: 1, step: .05, value: S().volume, oninput: e => { Sound.volume(+e.target.value); set('volume', +e.target.value); } })))));
  Piano.render();
}

/* ---- Çalışma süresi ---- */
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
setInterval(() => { if (Date.now() - lastPlay < 8000) { const k = dayKey(); db.days[k] = (db.days[k] || 0) + 1; if (db.days[k] % 10 === 0) save(); footer(); } }, 1000);
addEventListener('pagehide', save);
function streak() { let n = 0, i = (db.days[dayKey()] || 0) >= 60 ? 0 : 1; while ((db.days[dayKey(dayAgo(i))] || 0) >= 60) { n++; i++; } return n; }
function footer() { const f = $('#foot'); if (f) f.textContent = `Bugün ${Math.floor((db.days[dayKey()] || 0) / 60)} / ${S().goal} dk`; }

/* ---- Gezinme ---- */
const VIEWS = {};
const NAV = [['ana', 'Ana sayfa'], ['dersler', 'Dersler'], ['sarkilar', 'Şarkılar'], ['serbest', 'Serbest çalma'], ['alistirma', 'Alıştırmalar'], ['akorlar', 'Akorlar ve gamlar'], ['ayarlar', 'Ayarlar']];
const PARENT = { ders: 'dersler', cal: 'sarkilar', oyun: 'alistirma', ritim: 'alistirma' };
function go(name, arg) {
  releaseAll(); view.destroy?.(); view = {}; Piano.clear(); Metro.toggle(false); Sound.allOff();
  $('#metroBox').hidden = name === 'cal' || name === 'ritim';
  const v = VIEWS[name](arg); view = v;
  Piano.config(v.force || null, v.lock);
  $('#main').replaceChildren(v.el); $('#main').scrollTop = 0;
  const cur = PARENT[name] || name;
  for (const b of $('#nav').querySelectorAll('button')) b.dataset.v === cur ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
  v.ready?.(); footer();
}
const page = (title, right, ...kids) => h('div', { class: 'page' }, h('div', { class: 'head' }, h('h1', {}, title), right || null), kids);
