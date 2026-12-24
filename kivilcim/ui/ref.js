/* Hesap araçları, projeler, sözlük, ayarlar, genel arama */
(function () {
'use strict';
const UI = window.UI, { h, t } = UI, st = () => UI.store.get();

/* ---- Hesap araçları ---- */
const MULTI = { V: ['m', '1', 'k'], A: ['u', 'm', '1'], 'Ω': ['1', 'k', 'M'], W: ['m', '1', 'k'], F: ['p', 'n', 'u', 'm'], H: ['u', 'm', '1'], Hz: ['1', 'k', 'M'], s: ['u', 'm', '1'], Ah: ['m', '1'] };
const DEFP = { A: 'm', W: '1', V: '1', 'Ω': '1', F: 'u', H: 'm', Hz: '1', s: '1', Ah: '1' }, pow = p => Math.pow(10, Calc.PREFIX[p]), pre = p => p === '1' ? '' : p === 'u' ? 'µ' : p;
UI.outText = function (o, tool) {
  if (o.text) return o.value; let s;
  if (o.unit === 'hour' || o.unit === 'day') s = t('tools.unit.' + o.unit, { x: UI.plain(o.value, 3), n: +o.value.toPrecision(3) });
  else if (o.unit === 'money') s = t('tools.unit.money', { x: Fmt.num(o.value, 2) });
  else if (o.exp) s = '× 10' + String(o.value).replace(/-/g, '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  else if (o.unit === '%') s = (o.pm ? '± ' : '') + UI.pct(o.value, 2);
  else if (o.unit === '°' || o.unit === '×') s = UI.plain(o.value, 4) + o.unit;
  else if (o.raw) s = UI.plain(o.value, 6 > String(Math.trunc(Math.abs(o.value))).length ? 5 : 12) + (o.unit ? ' ' + o.unit : '');
  else s = Fmt.si(o.value, o.unit, o.digits || 4);
  return o.more ? t('tools.' + tool + '.more', { x: s }) : s;
};
// Sayı kutusu + birim öneki seçimi. get() → sayı | null (boş) | NaN (okunamadı)
function numIn(q, val, on, unit) {
  const u = unit || q.unit, L = MULTI[u], id = 'n' + Math.random().toString(36).slice(2);
  const i = h('input', { type: 'text', id, class: 'num', inputmode: 'decimal', autocomplete: 'off', spellcheck: 'false' });
  const s = L ? h('select', { 'aria-label': t('ui.tools.unit') }, L.map(p => h('option', { value: p }, pre(p) + u))) : null, plain = u.includes('kWh') ? t('tools.unit.moneyPerKwh') : u === 'hour' ? t('tools.unit.hourShort') : u === 'day' ? t('tools.unit.dayShort') : u;
  const el = h('div', { class: 'ni' }, i, s || (plain ? h('span', { class: 'un' }, plain) : null)); el.id_ = id; el.input = i;
  el.set = x => { if (x === null || x === undefined) { i.value = ''; if (L && DEFP[u] && L.includes(DEFP[u]) && !i.dataset.keep) s.value = DEFP[u]; return; } let p = '1'; if (L) { p = L[0]; for (const k of L) if (Math.abs(x) >= pow(k) * .9999) p = k; if (x === 0) p = L.includes('1') ? '1' : L[0]; s.value = p; } i.value = UI.plain(x / pow(p), 6).replace(/[\s\u00a0\u202f]/g, ''); };
  el.get = () => { if (!i.value.trim()) return null; const y = UI.parse(i.value); if (isNaN(y)) return NaN; const own = /\d\s*[pnuµmkKMG](?![a-z²])|[pnuµmkMG](?:Ω|V|A|F|H|W|Hz|s|Ah)$/.test(i.value.trim()); return own || !L ? y : Number((y * pow(s.value)).toPrecision(12)); };
  el.set(val); i.addEventListener('input', () => on(q.k)); if (s) s.addEventListener('change', () => on(q.k)); return el;
}
const mem = {};
UI.pages.tools = async function (root) {
  root.append(UI.head(t('ui.nav.tools'), t('ui.tools.sub'))); for (const g of ['basic', 'energy', 'electronics', 'digital']) root.append(h('section', {}, h('h2', {}, t('tools.group.' + g)), h('ul', { class: 'tools' }, Calc.tools.filter(q => q.group === g).map(q => h('li', {}, h('a', { href: '#/tool/' + q.id }, h('strong', {}, t('tools.' + q.id + '.name')), h('span', {}, t('tools.' + q.id + '.desc'))))))));
};
UI.pages.tool = async function (root, id) {
  const T = Calc.get(id); if (!T) return UI.missing(root); const K = 'tools.' + id + '.';
  const v = mem[id] || (mem[id] = Object.fromEntries(T.inputs.map(q => [q.k, q.localDef ? Number(t('tools.price')) : q.def]))), F = {}; let order = T.pick ? T.inputs.map(q => q.k).filter(k => v[k] !== null) : null;
  const cleared = h('p', { class: 'note wide', role: 'status' }), form = h('div', { class: 'calc-in' }), res = h('div', { class: 'calc-out', role: 'region', 'aria-label': t('ui.tools.result') }), fx = h('p', { class: 'fx' });
  const label = (q, inp, id_) => { const e = h('p', { class: 'er', id: id_ + 'e' }), hint = UI.i18n.has(K + 'hint.' + q.k) ? h('small', { id: id_ + 'h' }, t(K + 'hint.' + q.k)) : null; return F[q.k] = { q, e, inp, el: h('div', { class: 'fi' }, h('label', { for: id_ }, t(K + 'in.' + q.k), q.optional && !T.pick ? h('small', {}, ' ' + t('ui.tools.optional')) : null), inp, hint, e), aria: (inp.input || inp) }; };
  const optName = (q, o) => id === 'birim' ? (q.k === 'unit' ? o : t('tools.prefix.' + o)) : id === 'renkkod' && !/^(mode|n)$/.test(q.k) ? colorName(q, o) : typeof o === 'number' ? Fmt.num(o) + ' ' + q.unit : t(K + 'opt.' + q.k + '.' + o);
  const colorName = (q, o) => { const c = Fmt.upper(t('tools.color.' + o).slice(0, 1)) + t('tools.color.' + o).slice(1), i = Calc.COLORS.indexOf(o); return c + (q.k === 'tol' ? ' (±' + UI.pct(Calc.TOL[o], 2) + ')' : q.k === 'tcr' ? ' (' + Calc.TCR[o] + ' ppm/K)' : q.k === 'mult' ? ' (×' + UI.simFmt(o === 'gold' ? .1 : o === 'silver' ? .01 : Math.pow(10, i), ' ').trim() + ')' : ' (' + i + ')'); };
  const changed = k => {
    if (order) { const x = F[k].inp.get(); order = order.filter(q => q !== k); if (x !== null) { order.push(k); if (order.length > T.pick) { const old = order.shift(); F[old].inp.input.dataset.keep = '1'; F[old].inp.set(null); delete F[old].inp.input.dataset.keep; cleared.textContent = t('ui.tools.cleared', { name: t(K + 'in.' + old) }); } } for (const q of T.inputs) v[q.k] = F[q.k].inp.get(); } else v[k] = F[k].inp.get();
    calc();
  };
  function build() {
    form.replaceChildren(); if (T.pick) form.append(cleared);
    for (const q of T.inputs) {
      const fid = 'f_' + q.k;
      if (q.opts && q.opts.length <= 3 && !/^b\d$/.test(q.k)) { form.append(F[q.k] = null || h('div', { class: 'fi wide' }, h('span', { class: 'lab' }, t(K + 'in.' + q.k)), UI.seg(t(K + 'in.' + q.k), q.opts.map(o => [o, optName(q, o)]), v[q.k], o => { v[q.k] = o; if (id === 'sp' && q.k === 'kind') { v.list = { R: [1000, 2200], C: [1e-6, 2.2e-6], L: [.01, .022] }[o]; build(); } if (id === 'ucfaz') { v.V = o === '3' ? 400 : 230; F.V.inp.set(v.V); } calc(); }))); F[q.k] = { q, el: form.lastChild }; continue; }
      if (q.opts) { const s = h('select', { class: 'in', id: fid, onchange: () => { v[q.k] = typeof q.def === 'number' ? +s.value : s.value; calc(); } }, q.opts.map(o => h('option', { value: o, class: 'c-' + o }, optName(q, o)))); s.value = v[q.k]; form.append(label(q, s, fid).el); continue; }
      if (q.text) { const s = h('input', { class: 'in num', id: fid, value: v[q.k], autocomplete: 'off', spellcheck: 'false', oninput: () => { v[q.k] = s.value; calc(); } }); form.append(label(q, s, fid).el); continue; }
      if (q.list) { form.append(listIn(q)); continue; }
      const n = numIn(q, v[q.k], changed); n.input.id = fid; form.append(label(q, n, fid).el);
    }
  }
  function listIn(q) {
    const box = h('div', { class: 'vals' }), un = { R: 'Ω', C: 'F', L: 'H' }[v.kind], rows = []; v.list = v.list.slice();
    const e = h('p', { class: 'er', id: 'f_liste' }); F.list = { q, e, el: null, aria: box };
    const read = () => { v.list = rows.map(r => r.get()).filter(x => x !== null); calc(); };
    const add = (x, foc) => {
      const r = numIn(q, x, read, un); r.input.setAttribute('aria-label', t(K + 'nth', { n: rows.length + 1 })); const row = h('div', { class: 'vr' }, r, UI.icb(t(K + 'remove', { n: rows.length + 1 }), 'close', () => { if (rows.length < 2) { r.set(null); read(); return; } rows.splice(rows.indexOf(r), 1); row.remove(); read(); }));
      rows.push(r); box.append(row); if (foc) r.input.focus();
    };
    v.list.forEach(x => add(isNaN(x) ? null : x)); return F.list.el = h('div', { class: 'fi wide' }, h('span', { class: 'lab' }, t(K + 'in.list')), box, UI.btn(t(K + 'add'), 'plus', () => { if (rows.length < 50) add(null, true); }, 'small'), e);
  }
  function calc() {
    for (const q of T.inputs) if (F[q.k]) F[q.k].el.hidden = !!q.show && !q.show(v);
    const r = T.run(v); for (const k in F) if (F[k].e) { F[k].e.textContent = ''; F[k].aria.removeAttribute('aria-invalid'); F[k].aria.removeAttribute('aria-describedby'); }
    fx.textContent = t(K + (id === 'sp' && v.kind === 'C' ? 'formulaC' : 'formula')); res.replaceChildren();
    if (r.error) {
      const f = F[r.field], m = t('tools.error.' + r.error, { limit: r.limit === undefined ? '' : UI.plain(r.limit) });
      if (T.pick && r.error === 'two') { res.append(h('p', { class: 'sub' }, m)); return; }
      if (f && f.e) { f.e.textContent = m; f.aria.setAttribute('aria-invalid', 'true'); f.aria.setAttribute('aria-describedby', f.e.id); } res.append(h('p', { class: 'sub' }, t('ui.tools.fix'))); return;
    }
    if (r.bands) res.append(UI.resistorSvg(r.bands), h('p', { class: 'sub ctr' }, t('tools.renkkod.bands', { list: r.bands.map(c => t('tools.color.' + c)).join(', ') })));
    res.append(h('dl', { class: 'outs' }, r.out.map(o => h('div', { class: order && order.includes(o.k) ? 'given' : '' }, h('dt', {}, t(K + 'out.' + o.k)), h('dd', {}, UI.outText(o, id))))));
    for (const w of r.warn || []) res.append(h('p', { class: 'warnl' }, UI.icon('warn'), h('span', {}, t('tools.warn.' + w)))); if (r.note) res.append(h('p', { class: 'note' }, t('tools.note.' + r.note)));
  }
  const reset = () => { delete mem[id]; UI.route(); };
  root.append(h('nav', { class: 'crumb' }, h('a', { href: '#/tools' }, t('ui.nav.tools'))), UI.head(t(K + 'name'), t(K + 'desc'), UI.btn(t('ui.tools.reset'), 'review', reset, 'small')), h('div', { class: 'calc' }, form, h('div', {}, res, h('div', { class: 'formula' }, fx))));
  build(); calc();
};
const HEX = UI.bandHex = { black: '#1c1c1c', brown: '#7a4526', red: '#d02b20', orange: '#ee7d11', yellow: '#f2ca17', green: '#2e8b45', blue: '#2461c4', violet: '#7d45ad', grey: '#8b8f92', white: '#fafafa', gold: '#b9922e', silver: '#b9bec2' };
UI.resistorSvg = function (bands) {
  const NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'), e = (n, a) => { const q = document.createElementNS(NS, n); for (const k in a) q.setAttribute(k, a[k]); s.append(q); };
  s.setAttribute('viewBox', '0 0 320 90'); s.setAttribute('class', 'rsvg'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', bands.map(c => t('tools.color.' + c)).join(', '));
  e('path', { d: 'M4 45H316', stroke: '#8d979c', 'stroke-width': 6, 'stroke-linecap': 'round' }); e('path', { d: 'M60 45c0-22 8-28 26-28 14 0 18 7 32 7h84c14 0 18-7 32-7 18 0 26 6 26 28s-8 28-26 28c-14 0-18-7-32-7h-84c-14 0-18 7-32 7-18 0-26-6-26-28z', fill: '#e3cfa5', stroke: '#9c8253', 'stroke-width': 1.5 });
  const n = bands.length, main = n === 4 ? 3 : 4, X = n === 4 ? [82, 122, 150, 228] : n === 5 ? [82, 118, 142, 166, 228] : [80, 116, 138, 160, 196, 230];
  bands.forEach((c, i) => { const big = X[i] < 100 || X[i] > 215; e('rect', { x: X[i], y: big ? 18 : 24.5, width: 13, height: big ? 54 : 41, fill: HEX[c], stroke: '#0004', 'stroke-width': .8 }); }); return s;
};

/* ---- Projeler ---- */
const ps = id => Progress.projectSteps(st(), id) || [];
UI.pages.projects = async function (root) {
  const L = UI.i18n.ns('projects').projects || []; root.append(UI.head(t('ui.nav.projects'), t('ui.projects.sub'))); if (!L.length) { root.append(h('p', { class: 'sub' }, t('ui.projects.none'))); return; }
  root.append(h('ul', { class: 'projs' }, L.map(p => { const n = p.steps.filter((_, i) => ps(p.id).includes(i)).length; return h('li', {}, h('a', { href: '#/project/' + p.id }, h('strong', {}, p.title), h('span', {}, p.summary), h('span', { class: 'meta' }, h('span', {}, t('ui.level.' + p.level)), h('span', {}, UI.icon('clock'), t('ui.lessons.min', { n: p.minutes })), n ? h('span', { class: n === p.steps.length ? 'good' : '' }, UI.icon('check'), t('ui.projects.steps', { n, total: p.steps.length })) : null))); })));
};
UI.pages.project = async function (root, id) {
  const p = (UI.i18n.ns('projects').projects || []).find(q => q.id === id); if (!p) return UI.missing(root); const used = new Set(), prog = h('span'), bar = h('div');
  const upd = () => { const n = p.steps.filter((_, i) => ps(id).includes(i)).length, s = t('ui.projects.steps', { n, total: p.steps.length }); prog.textContent = s; bar.replaceChildren(UI.bar(n, p.steps.length, s)); };
  const art = h('article', { class: 'read' }, h('nav', { class: 'crumb' }, h('a', { href: '#/projects' }, t('ui.nav.projects'))), h('h1', { tabindex: '-1' }, p.title), h('div', { class: 'meta' }, h('span', {}, t('ui.level.' + p.level)), h('span', {}, UI.icon('clock'), t('ui.lessons.min', { n: p.minutes }))), h('p', { class: 'lead' }, UI.rich(p.summary, used)),
    p.safety && h('div', { class: 'bl danger' }, UI.icon('warn'), h('p', {}, h('strong', { class: 'run' }, t('ui.lesson.danger')), ' ', UI.rich(p.safety))), h('h2', {}, t('ui.projects.parts')), h('ul', { class: 'parts' }, p.parts.map(x => h('li', {}, UI.rich(x, used)))), p.sim && UI.simEmbed(p.sim), h('h2', {}, t('ui.projects.how')), h('div', { class: 'prog' }, bar, prog),
    h('ol', { class: 'checks' }, p.steps.map((x, i) => h('li', {}, h('label', {}, h('input', { type: 'checkbox', checked: ps(id).includes(i), onchange: e => { const on = e.target.checked; UI.store.update(s => Progress.setStep(s, id, i, on)); upd(); } }), h('span', {}, UI.rich(x)))))));
  if (p.tips && p.tips.length) art.append(h('h2', {}, t('ui.projects.tips')), h('ul', {}, p.tips.map(x => h('li', {}, UI.rich(x))))); if (p.lesson && UI.unitOf(p.lesson)) art.append(h('p', {}, h('a', { href: '#/lesson/' + p.lesson }, t('ui.exams.fromLesson', { title: await UI.lessonTitle(p.lesson) })))); upd(); root.append(art);
};

/* ---- Sözlük ---- */
UI.pages.glossary = async function (root, id) {
  const all = (UI.i18n.ns('glossary').terms || []).slice().sort((a, b) => a.term.localeCompare(b.term, UI.i18n.lang)), dl = h('dl', { class: 'gl' }), cnt = h('p', { class: 'sub', role: 'status' });
  const inp = h('input', { type: 'search', class: 'in', id: 'gs', placeholder: t('ui.glossary.ph'), autocomplete: 'off', oninput: () => draw() });
  const see = await Promise.all(all.map(g => Promise.all((g.see || []).filter(UI.unitOf).slice(0, 3).map(async l => [l, await UI.lessonTitle(l)]))));
  const draw = () => {
    const q = Fmt.fold(inp.value.trim()), L = all.map((g, i) => [g, i]).filter(([g]) => !q || Fmt.fold(g.term + ' ' + g.def).includes(q)); if (q) L.sort((a, b) => Fmt.fold(b[0].term).includes(q) - Fmt.fold(a[0].term).includes(q));
    cnt.textContent = L.length ? t('ui.glossary.count', { n: L.length }) : t('ui.glossary.none'); dl.replaceChildren(...L.map(([g, i]) => h('div', { id: 'g-' + g.id, tabindex: '-1' }, h('dt', {}, g.term), h('dd', {}, UI.rich(g.def), see[i].length ? h('span', { class: 'see' }, see[i].map(([l, n]) => h('a', { href: '#/lesson/' + l }, n))) : null))));
  };
  root.append(UI.head(t('ui.nav.glossary'), t('ui.glossary.sub')), h('div', { class: 'srch' }, h('label', { class: 'vh', for: 'gs' }, t('ui.glossary.ph')), UI.icon('search'), inp), cnt, dl); draw();
  if (id) requestAnimationFrame(() => { const e = document.getElementById('g-' + id); if (e) { e.classList.add('hit'); e.scrollIntoView({ block: 'center' }); e.focus({ preventScroll: true }); } });
};

/* ---- Ayarlar ---- */
UI.pages.settings = async function (root) {
  const s = st(), set = (k, v) => UI.store.update(q => { q[k] = v; }), row = (l, c, d) => h('div', { class: 'set' }, h('div', {}, h('h2', {}, l), d && h('p', { class: 'sub' }, d)), c);
  const file = h('input', { type: 'file', accept: '.json,application/json', class: 'vh', tabindex: '-1', 'aria-hidden': 'true', onchange: async () => {
    const f = file.files[0]; file.value = ''; if (!f) return; if (!await UI.confirm(t('ui.set.importT'), t('ui.set.importC'), t('ui.set.import'), true)) return;
    if (f.size > 9e6) { UI.toast(t('ui.set.err.tooBig'), 'bad'); return; } let text; try { text = await f.text(); } catch { text = ''; } const r = UI.store.import(text); if (r.error) { UI.toast(t('ui.set.err.' + r.error), 'bad'); return; } UI.dropExam(); if (!st().lang) UI.store.update(q => { q.lang = UI.i18n.lang; }); await UI.store.flush();
    await UI.i18n.setLang(st().lang || UI.i18n.lang); UI.langChanged(); UI.applyTheme(); UI.shell(); await UI.route(); UI.toast(t('ui.set.imported'));
  } });
  const exp = () => { const a = h('a', { href: URL.createObjectURL(new Blob([UI.store.export()], { type: 'application/json' })), download: 'kivilcim-' + UI.today() + '.json' }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); };
  const reset = async () => { if (!await UI.confirm(t('ui.set.resetT'), t('ui.set.resetC'), t('ui.set.reset'), true)) return; await UI.store.reset(); YARIM.sil('kivilcim'); UI.dropExam(); UI.refreshNav(); UI.toast(t('ui.set.resetOk')); UI.go('#/home'); };
  root.append(UI.head(t('ui.nav.settings')), h('div', { class: 'sets' },
    row(t('ui.set.lang'), UI.seg(t('ui.set.lang'), UI.i18n.languages.map(l => [l.code, l.name, l.code]), UI.i18n.lang, async v => { await UI.i18n.setLang(v); set('lang', UI.i18n.lang); UI.langChanged(); UI.shell(); await UI.route(); const i = document.querySelector('.seg input:checked'); if (i) i.focus(); })),
    row(t('ui.set.theme'), UI.seg(t('ui.set.theme'), ['system', 'light', 'dark'].map(k => [k, t('ui.set.' + k)]), s.theme, v => { set('theme', v); UI.applyTheme(); })),
    row(t('ui.set.size'), UI.seg(t('ui.set.size'), [[.9, 's1'], [1, 's2'], [1.15, 's3'], [1.3, 's4'], [1.5, 's5']].map(([v, k]) => [v, t('ui.set.' + k)]), s.textSize, v => { set('textSize', +v); UI.applyTheme(); }), t('ui.set.sizeText')),
    row(t('ui.set.backup'), h('div', { class: 'acts' }, UI.btn(t('ui.set.export'), 'download', exp), UI.btn(t('ui.set.import'), 'upload', () => file.click()), file), t('ui.set.backupText')),
    row(t('ui.set.resetH'), UI.btn(t('ui.set.reset'), 'trash', reset, 'danger'), t('ui.set.resetText'))),
    h('section', { class: 'about' }, h('h2', {}, t('ui.about.title')), h('p', {}, t('ui.about.text')), h('p', {}, t('ui.about.version', { v: window.kivilcim && window.kivilcim.version || '1.0' })), h('div', { class: 'bl danger' }, UI.icon('warn'), h('p', {}, h('strong', { class: 'run' }, t('ui.about.safetyT')), ' ', t('ui.about.safety')))));
};

/* ---- Genel arama (Ctrl+K) ---- */
let index = null, indexLang = '';
async function buildIndex() {
  if (index && indexLang === UI.i18n.lang) return index; const L = [], add = (kind, title, text, href) => L.push({ kind, title, text, href, a: Fmt.fold(title), b: Fmt.fold(text) });
  for (const k of UI.nav) add('page', t('ui.nav.' + k), '', '#/' + k);
  for (const d of await Promise.all(UI.lessonIds().map(UI.lesson))) if (d) add('lesson', d.title, d.blocks.map(b => b.text || (b.items || []).join(' ') || b.formula || b.question || '').join(' ').replace(/\*\*/g, ''), '#/lesson/' + d.id);
  for (const g of UI.i18n.ns('glossary').terms || []) add('term', g.term, g.def.replace(/\*\*/g, ''), '#/glossary/' + g.id);
  for (const q of Calc.tools) add('tool', t('tools.' + q.id + '.name'), t('tools.' + q.id + '.desc'), '#/tool/' + q.id); for (const k in Circuits.C) add('circuit', t('circuits.list.' + k + '.name'), t('circuits.list.' + k + '.desc'), '#/lab/c/' + k);
  for (const g of Circuits.tasks) add('task', t('circuits.task.' + g.id + '.title'), t('circuits.task.' + g.id + '.desc'), '#/task/' + g.id); for (const p of UI.i18n.ns('projects').projects || []) add('project', p.title, p.summary, '#/project/' + p.id);
  index = L; indexLang = UI.i18n.lang; return L;
}
const KI = { page: 'menu', lesson: 'lessons', term: 'glossary', tool: 'tools', circuit: 'lab', task: 'tasks', project: 'projects' };
UI.find = (L, text) => {
  const w = Fmt.fold(text).split(/\s+/).filter(Boolean); if (!w.length) return []; const o = [];
  for (const e of L) { let s = 0; for (const q of w) { const i = e.a.indexOf(q); if (i === 0) s += 30; else if (i > 0) s += e.a[i - 1] === ' ' ? 20 : 8; else if (e.b.includes(q)) s += e.b.includes(' ' + q) || e.b.startsWith(q) ? 3 : 1; else { s = -1; break; } } if (s > 0) { if (e.a === Fmt.fold(text).trim()) s += 40; o.push([s, e]); } }
  return o.sort((a, b) => b[0] - a[0] || a[1].a.length - b[1].a.length).slice(0, 30).map(x => x[1]);
};
UI.search = async function () {
  if (document.querySelector('dialog[open]')) return; const list = h('ul', { class: 'sr', role: 'listbox', id: 'srl', 'aria-label': t('ui.search.results') }), note = h('p', { class: 'sub', role: 'status' }, t('ui.search.tip')); let res = [], at = -1, L = [];
  const mark = i => { at = i; list.querySelectorAll('[role=option]').forEach((e, k) => { e.setAttribute('aria-selected', String(k === i)); if (k === i) { e.scrollIntoView({ block: 'nearest' }); inp.setAttribute('aria-activedescendant', e.id); } }); if (i < 0) inp.removeAttribute('aria-activedescendant'); };
  let close; const go = e => { close(null); if (location.hash === e.href) UI.route(); else UI.go(e.href); };
  const inp = h('input', { type: 'text', class: 'in', role: 'combobox', 'aria-expanded': 'true', 'aria-controls': 'srl', 'aria-label': t('ui.search.ph'), placeholder: t('ui.search.ph'), autocomplete: 'off', spellcheck: 'false', oninput: () => draw(), onkeydown: e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (res.length) mark((at + (e.key === 'ArrowDown' ? 1 : -1) + res.length) % res.length); } else if (e.key === 'Enter' && res.length) { e.preventDefault(); go(res[Math.max(0, at)]); } } });
  const draw = () => { res = UI.find(L, inp.value); list.replaceChildren(...res.map((e, i) => h('li', { role: 'option', id: 'sr' + i, 'aria-selected': 'false', onclick: () => go(e), onpointermove: () => { if (at !== i) { at = i; list.querySelectorAll('[role=option]').forEach((q, k) => q.setAttribute('aria-selected', String(k === i))); } } }, UI.icon(KI[e.kind]), h('span', {}, h('strong', {}, e.title), e.text && h('span', {}, cut(e, inp.value))), h('small', {}, t('ui.search.is_' + e.kind))))); note.textContent = inp.value.trim() ? (res.length ? '' : t('ui.search.none')) : t('ui.search.tip'); mark(res.length ? 0 : -1); };
  const cut = (e, q) => { const w = Fmt.fold(q).split(/\s+/)[0], i = w ? e.b.indexOf(w) : -1; let s = Math.max(0, i - 40); if (s > 0) { const sp = e.text.indexOf(' ', s); s = sp >= 0 && sp < Math.max(i, s + 1) ? sp + 1 : e.text.lastIndexOf(' ', s) + 1; } return (s > 0 ? '… ' : '') + e.text.slice(s, s + 130); };
  UI.dialog({ title: t('ui.search.title'), cls: 'wide search', body: done => { close = done; return h('div', {}, inp, note, list); }, ready: () => inp.focus() }); L = await buildIndex(); if (inp.value) draw();
};
UI.clearIndex = () => { index = null; };
})();
