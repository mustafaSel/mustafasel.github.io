/* Arayüz temeli: DOM kurucu, metin, biçim, simge, pencere, bildirim. Görünen metin yok, hepsi locales/ altından gelir. */
(function () {
'use strict';
const UI = window.UI = { pages: {}, widgets: {}, loops: 0 };

/* ---- DOM ---- */
const SVG = 'http://www.w3.org/2000/svg';
UI.h = function (tag, at, ...kids) {
  const svg = tag === 'svg' || tag === 'path', e = svg ? document.createElementNS(SVG, tag) : document.createElement(tag);
  for (const k in at || {}) {
    const v = at[k]; if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'class') e.setAttribute('class', v);
    else if (k === 'style' && typeof v === 'object') for (const s in v) e.style.setProperty(s, v[s]);
    else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'indeterminate') e[k] = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  UI.put(e, kids); return e;
};
UI.put = (e, kids) => { for (const c of [kids].flat(9)) if (c !== null && c !== undefined && c !== false) e.append(c); return e; };
const h = UI.h;

const ICONS = {
  home: 'M4 11 12 4l8 7M6 9.5V20h12V9.5M10 20v-6h4v6',
  lessons: 'M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500V20',
  lab: 'M3 12h4l1.500-4 3 8 3-8 1.500 4h5',
  tasks: 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM12 16.500a4.500 4.500 0 1 1 0-9 4.500 4.500 0 0 1 0 9zM12 12h.01',
  tools: 'M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01',
  projects: 'M14.500 6.500a4 4 0 0 0-5 5L3.500 17.500l3 3 6-6a4 4 0 0 0 5-5l-2.500 2.500-3-3z',
  glossary: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6',
  exams: 'M7 4h10v17H7zM10 3h4v3h-4zM9.500 13l2 2 3.500-4',
  review: 'M20 12a8 8 0 1 1-2.500-5.800M20 4v4.500h-4.500M12 8v4.500l3 1.500',
  settings: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5',
  search: 'M10.500 17a6.500 6.500 0 1 1 0-13 6.500 6.500 0 0 1 0 13zM15.500 15.500 20 20',
  play: 'M8 5v14l11-7z', pause: 'M8 5v14M16 5v14', undo: 'M8 5 4 9l4 4M4 9h10a5 5 0 0 1 0 10h-3', redo: 'M16 5l4 4-4 4M20 9H10a5 5 0 0 0 0 10h3',
  rotate: 'M19 12a7 7 0 1 1-2.200-5M19.500 3.500V8H15', trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5',
  plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', fit: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', clear: 'M4 20h16M6.500 15.500 14 8l4 4-6.500 6.500H9z',
  menu: 'M4 7h16M4 12h16M4 17h16', close: 'M6 6l12 12M18 6 6 18', check: 'M5 12.500l4.500 4.500L19 7', warn: 'M12 4 2.500 20h19zM12 10v4.500M12 17.500h.01',
  speaker: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11', stop: 'M7 7h10v10H7z',
  next: 'M5 12h14M13 6l6 6-6 6', back: 'M19 12H5M11 6l-6 6 6 6', chevron: 'M9 6l6 6-6 6', drop: 'M12 3.500c4 5 6 7.700 6 10.500a6 6 0 0 1-12 0c0-2.800 2-5.500 6-10.500z',
  save: 'M5 5h11l3 3v11H5zM8 5v5h7V5M8 19v-5h8v5', folder: 'M3.500 6h6l2 2.500h9V19h-17z', help: 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 .900-1 1.700M12 17h.01',
  wire: 'M4 18a2 2 0 1 0 0-.01M20 6a2 2 0 1 0 0-.01M6 18h6V6h6', bolt: 'M13 3 5 14h6l-1 7 9-12h-6z', scope: 'M3.500 5h17v14h-17zM6 12c1.500-5 3-5 4.500 0s3 5 4.500 0l1.500-3',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1', download: 'M12 4v11M7.500 11 12 15.500 16.500 11M5 20h14', upload: 'M12 16V5M7.500 9 12 4.500 16.500 9M5 20h14', edit: 'M4 20l1-4L16 5l3 3L8 19zM13.500 7.500l3 3',
  clock: 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM12 7v5.500l3.500 2', flame: 'M12 3c1 4 5 5.500 5 10.500A5 5 0 0 1 7 14c0-2 1-3 2-4 .500 1.500 1.500 2 2 2 0-3-.500-5.500 1-9z', bulb: 'M9 17h6M10 20h4M9 17c0-3-3-4-3-8a6 6 0 0 1 12 0c0 4-3 5-3 8z', list: 'M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01', info: 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM12 11v6M12 7.500h.01'
};
UI.icon = (n, cls = '') => h('svg', { viewBox: '0 0 24 24', class: 'ic ' + cls, 'aria-hidden': 'true', focusable: 'false' }, h('path', { d: ICONS[n] || ICONS.info }));

/* ---- Metin ve sayı ---- */
const t = UI.t = (k, p) => UI.i18n.t(k, p);
UI.pct = (x, d = 0) => new Intl.NumberFormat(UI.i18n.lang, { style: 'percent', maximumFractionDigits: d }).format(x / 100);
UI.q = function (x, u = '', d = 3) {
  if (typeof x !== 'number' || isNaN(x)) return '–';
  if (u === '%') return UI.pct(x, Math.abs(x) < 10 && x % 1 ? 1 : 0);
  if (u === '') return Fmt.num(x, Math.abs(x) >= 100 ? 0 : 2);
  if (u === '×') return Fmt.num(x, 2) + '×';
  if (u === '°') return Fmt.num(x, Math.abs(x) < 100 ? 1 : 0) + '°';
  return Fmt.si(x, u, d);
};
// Anlamlı basamakla düz sayı (SI eki eklemeden)
UI.plain = (x, sig = 4) => { const a = Math.abs(x), n = a > 0 ? Math.max(0, sig - 1 - Math.floor(Math.log10(a))) : 0; return Fmt.num(x, Math.min(12, n)); };
UI.today = () => Progress.day();
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
UI.reduced = () => reduced.matches;
UI.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
UI.levels = ['zero', 'beginner', 'intermediate', 'advanced', 'expert'];

/* ---- Sözlük bağlantılı satır içi metin ---- */
let terms = null;
const termList = () => terms || (terms = Terms.build(UI.i18n.ns('glossary').terms || [], { lang: UI.i18n.lang, fold: Fmt.fold, suffix: t('ui.term.suffix'), soft: t('ui.term.soft') === '1', skip: t('ui.term.skip').split(',').map(x => x.trim()), avoid: t('ui.term.avoid') }));
UI.resetTerms = () => { terms = null; };
// used: sayfada zaten bağlanan terimler (her terim bir kez bağlanır). undefined ise bağlama yapılmaz.
UI.rich = function (text, used) {
  const out = document.createDocumentFragment();
  String(text).split('**').forEach((s, i) => {
    if (!s) return; const box = i % 2 ? h('strong') : out; linkTerms(s, box, used); if (i % 2) out.append(box);
  });
  return out;
};
function linkTerms(s, box, used) {
  let at = 0;
  for (const m of used ? Terms.find(termList(), s, used) : []) {
    box.append(s.slice(at, m.i), h('button', { type: 'button', class: 'term', 'aria-haspopup': 'dialog', onclick: e => UI.termPop(m.g, e.currentTarget) }, s.slice(m.i, m.i + m.n))); at = m.i + m.n;
  }
  box.append(s.slice(at));
}
UI.termPop = function (g, at) {
  UI.pop(at, h('div', {}, h('p', { class: 'pop-t' }, g.term), h('p', {}, UI.rich(g.def)), h('a', { href: '#/glossary/' + g.id }, t('ui.term.open'))), g.term);
};
UI.pop = function (at, body, label) {
  const old = document.querySelector('.pop'); if (old) old.remove();
  const p = h('div', { class: 'pop', popover: 'auto', role: 'dialog', 'aria-label': label, tabindex: '-1' }, body); document.body.append(p);
  p.addEventListener('toggle', e => { if (e.newState === 'closed') { p.remove(); if (at.isConnected && (document.activeElement === document.body || p.contains(document.activeElement))) at.focus({ preventScroll: true }); } });
  p.addEventListener('click', e => { if (e.target.closest('a')) p.hidePopover(); });
  p.showPopover(); const r = at.getBoundingClientRect(), w = p.offsetWidth, H = p.offsetHeight;
  p.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px'; p.style.top = (r.bottom + H + 12 < innerHeight ? r.bottom + 6 : Math.max(8, r.top - H - 6)) + 'px';
  p.focus({ preventScroll: true }); return p;
};

/* ---- Bildirim, onay, pencere ---- */
UI.say = s => { const l = document.getElementById('live'); l.textContent = ''; setTimeout(() => { l.textContent = s; }, 30); };
UI.toast = function (msg, kind = '') {
  const box = document.getElementById('toasts'), e = h('div', { class: 'toast ' + kind }, UI.icon(kind === 'bad' ? 'warn' : 'check'), h('span', {}, msg));
  box.append(e); UI.say(msg); while (box.children.length > 3) box.firstChild.remove(); setTimeout(() => e.remove(), Math.max(4000, msg.length * 70));
};
// actions: [{label, kind, value}] → seçilen value ile çözülür; kapatılırsa null
UI.dialog = function (o) {
  return new Promise(res => {
    const back = document.activeElement, id = 'dlg' + Date.now(); let val = null;
    const d = h('dialog', { class: 'dlg ' + (o.cls || ''), 'aria-labelledby': id },
      h('div', { class: 'dlg-h' }, h('h2', { id }, o.title), h('button', { class: 'icb', type: 'button', 'aria-label': t('ui.act.close'), onclick: () => d.close() }, UI.icon('close'))),
      h('div', { class: 'dlg-b' }, typeof o.body === 'function' ? o.body(v => { val = v; d.close(); }) : o.body),
      o.actions && h('div', { class: 'dlg-f' }, o.actions.map(a => h('button', { type: 'button', class: 'btn ' + (a.kind || ''), onclick: () => { const v = typeof a.value === 'function' ? a.value() : a.value; if (v === false) return; val = v; d.close(); } }, a.label))));
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => { d.remove(); if (back && back.isConnected) back.focus({ preventScroll: true }); res(val); });
    document.body.append(d); d.showModal(); if (o.ready) o.ready(d);
  });
};
UI.confirm = (title, text, yes, danger) => UI.dialog({ title, body: h('p', {}, text), actions: [{ label: t('ui.act.cancel'), value: null }, { label: yes, kind: danger ? 'danger' : 'primary', value: true }] });

/* ---- Küçük bileşenler ---- */
UI.btn = (label, icon, fn, cls = '', more) => h('button', { type: 'button', class: 'btn ' + cls, onclick: fn, ...more }, icon && UI.icon(icon), h('span', {}, label));
UI.icb = (label, icon, fn, more) => h('button', { type: 'button', class: 'icb', title: label, 'aria-label': label, onclick: fn, ...more }, UI.icon(icon));
UI.link = (label, href, cls = '', icon) => h('a', { class: cls, href }, icon && UI.icon(icon), h('span', {}, label));
UI.bar = (done, total, label) => h('div', { class: 'bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': total, 'aria-valuenow': done, 'aria-label': label }, h('i', { style: { width: (total ? done / total * 100 : 0) + '%' } }));
UI.empty = (icon, title, text, act) => h('div', { class: 'empty' }, UI.icon(icon), h('h2', {}, title), h('p', {}, text), act);
UI.head = (title, sub, ...right) => h('header', { class: 'ph' }, h('div', {}, h('h1', { tabindex: '-1' }, title), sub && h('p', { class: 'sub' }, sub)), right.length ? h('div', { class: 'ph-r' }, right) : null);
UI.seg = function (label, list, val, fn) { // seçenek düğmeleri (radyo grubu)
  const name = 'g' + Math.random().toString(36).slice(2);
  return h('fieldset', { class: 'seg' }, h('legend', { class: 'vh' }, label), list.map(([v, l, lang]) => h('label', {}, h('input', { type: 'radio', name, value: v, checked: String(v) === String(val), onchange: () => fn(v) }), h('span', { lang }, l))));
};
// Kaydırıcı satırı: etiket, değer, aralık. scale:'log' onluk ölçek
UI.slider = function (label, o, fn) {
  const L = o.log, f = x => L ? Math.log10(x) : x, id = 's' + Math.random().toString(36).slice(2), out = h('output', { for: id });
  const r = h('input', { type: 'range', id, min: f(o.min), max: f(o.max), step: L ? .01 : o.step || (o.max - o.min) / 100, value: f(o.value) });
  const get = () => L ? Number(Math.pow(10, +r.value).toPrecision(2)) : +r.value;
  const show = () => { const s = o.fmt ? o.fmt(get()) : UI.q(get(), o.unit || ''); out.textContent = s; r.setAttribute('aria-valuetext', s); r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min) * 100 + '%'); };
  r.addEventListener('input', () => { show(); fn(get()); }); show();
  const el = h('div', { class: 'sl' }, h('label', { for: id }, label), out, r); el.set = v => { r.value = f(v); show(); }; el.get = get; return el;
};

/* ---- Tema ---- */
const hexOf = (n, cs) => cs.getPropertyValue(n).trim();
UI.colors = function () {
  const c = getComputedStyle(document.documentElement);
  return { bg: hexOf('--sim-bg', c), dot: hexOf('--sim-dot', c), base: hexOf('--sim-wire', c), ink: hexOf('--ink', c), mut: hexOf('--mut', c), acc: hexOf('--acc', c), hot: hexOf('--hot', c), cold: hexOf('--cold', c), spark: hexOf('--spark', c), sur: hexOf('--sur', c), line: hexOf('--line', c) };
};
const dark = matchMedia('(prefers-color-scheme: dark)');
UI.applyTheme = function () {
  const s = UI.store ? UI.store.get() : {}, m = s.theme === 'light' || s.theme === 'dark' ? s.theme : dark.matches ? 'dark' : 'light', r = document.documentElement;
  r.dataset.theme = m; r.style.fontSize = 16 * (s.textSize || 1) + 'px'; const meta = document.querySelector('meta[name=theme-color]'); if (meta) meta.content = m === 'dark' ? '#0f1614' : '#f1f4f2';
  window.dispatchEvent(new Event('kv-theme'));
};
// Tema değişince ekrandaki tuvaller yeniden boyanır. Tek dinleyici: tuvaller kendilerini kaydetmez, sayfadan çıkınca bellekten atılır.
window.addEventListener('kv-theme', () => document.querySelectorAll('canvas').forEach(c => { if (c.retheme) c.retheme(); }));
dark.addEventListener('change', () => UI.applyTheme());

/* ---- Dersler ve sorular ---- */
const cache = new Map();
UI.fetchText = async path => { try { const r = await fetch(path); return r.ok ? await r.text() : null; } catch { return null; } };
UI.fetchJson = async path => { const s = await UI.fetchText(path); if (s === null) return null; try { return JSON.parse(s); } catch { return null; } };
UI.lesson = async function (id) {
  const L = UI.i18n.lang, k = L + '/' + id; if (cache.has(k)) return cache.get(k);
  for (const l of UI.i18n.chain) {
    const s = await UI.fetchText(`locales/${l}/lessons/${id}.md`);
    if (s && !/^\s*</.test(s)) { const d = Lessons.parse(s); d.id = id; d.lang = l; cache.set(k, d); return d; }
  }
  return null;
};
UI.unitOf = id => UI.cur.units.find(u => u.lessons.includes(id));
UI.lessonIds = () => UI.cur.units.flatMap(u => u.lessons);
UI.unitText = id => (UI.i18n.ns('curriculum').units || {})[id] || { title: id, desc: '' };
// Ders başlıkları: curriculum.json'da varsa oradan, yoksa ders dosyasından
UI.lessonTitle = async id => { const m = (UI.i18n.ns('curriculum').lessons || {})[id]; if (m) return typeof m === 'string' ? m : m.title; const d = await UI.lesson(id); return d ? d.title : id; };
UI.questions = async function (ids) { // [{qid, lesson, q, options, correct, why}]
  const all = await Promise.all(ids.map(UI.lesson)), o = [];
  all.forEach(d => { if (d) d.questions.forEach((q, i) => o.push({ ...q, qid: d.id + '#' + i, lesson: d.id, title: d.title })); });
  return o;
};
UI.question = async qid => { const [id, i] = qid.split('#'), d = await UI.lesson(id), q = d && d.questions[+i]; return q ? { ...q, qid, lesson: id, title: d.title } : null; };

/* Soru kutusu. o: {q, used, instant (hemen geri bildirim), onAnswer(isRight, index), chosen} */
UI.quizItem = function (o) {
  const { q } = o, name = 'q' + Math.random().toString(36).slice(2), order = o.order || UI.shuffle(q.options.map((_, i) => i));
  const why = h('div', { class: 'why', role: 'status' }), list = h('div', { class: 'opts' });
  const box = h('fieldset', { class: 'quiz' }, h('legend', {}, o.no && h('span', { class: 'qn' }, o.no), UI.rich(q.q)), list, why); let done = false;
  const reveal = i => {
    done = true; const right = i === q.correct;
    list.querySelectorAll('button').forEach(b => { const k = +b.dataset.i; b.setAttribute('aria-disabled', 'true'); if (k === q.correct) b.classList.add('ok'); else if (k === i) b.classList.add('no'); if (k === i) b.setAttribute('aria-pressed', 'true'); });
    why.className = 'why ' + (right ? 'ok' : 'no');
    UI.put(why, [UI.icon(right ? 'check' : 'close'), h('p', {}, h('strong', {}, t(right ? 'ui.quiz.right' : 'ui.quiz.wrong')), ' ', UI.rich(q.why))]);
    return right;
  };
  order.forEach((i, k) => list.append(h('button', { type: 'button', class: 'opt', 'data-i': i, 'aria-pressed': 'false', onclick: e => {
    if (done) return;
    if (o.instant === false) { list.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); o.onAnswer(i === q.correct, i); return; }
    o.onAnswer(reveal(i), i);
  } }, h('span', { class: 'key', 'aria-hidden': 'true' }, Fmt.upper(String.fromCharCode(97 + k))), h('span', {}, UI.rich(q.options[i])))));
  if (o.chosen !== undefined && o.chosen !== null) { if (o.instant === false) list.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.i === o.chosen))); else reveal(o.chosen); }
  return box;
};
UI.answer = (qid, right) => UI.store.update(s => Progress.answer(s, qid, right));
})();
