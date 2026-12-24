/* Devre bileşenleri: ayar paneli, parça düğmeleri, ders içi canlı devre, parça küçük resmi */
(function () {
'use strict';
const UI = window.UI, { h, t } = UI, { DEF, make } = SimCore, { C, tasks } = Circuits;
UI.parse = s => Fmt.parse(String(s).trim().replace(/^[%±×]\s*|\s*×$/g, ''));
UI.partName = c => t('parts.' + (c.t === 'w' ? 'wire' : c.t) + '.name');
UI.pinName = (c, i) => { const a = (UI.i18n.ns('parts')[c.t] || {}).pins; return a && a[i] ? a[i] : String(i + 1); };
// Aynı parçadan birden çok varsa numara ekler
UI.partLabel = (c, cs) => { const same = cs.filter(q => q.t === c.t); return UI.partName(c) + (same.length > 1 ? ' ' + (same.indexOf(c) + 1) : ''); };
UI.eventText = e => t('ui.sim.event.' + e.code, e.A !== undefined ? { A: UI.q(e.A, 'A') } : undefined);

// Ekranda gösterilen gerilim ve akım. Yönü olmayan parçalarda eksi işareti yalnızca parçanın hangi ucunun önce çizildiğini
// söyler, acemiyi yanıltır: doğru akımda büyüklük gösterilir. Ölçü aletleri, yönlü parçalar ve AC devreler işaretli kalır.
UI.reading = (c, sim) => {
  if (c.t === 'w') return { u: c.N ? sim.V[c.N[0]] : 0, i: Math.max(0, ...(c.seg || []).map(q => Math.abs(q.i))) };
  const mag = /^(bat|res|pot|lamp|sw|btn|spdt|fuse|ldr|ntc|buz)$/.test(c.t) && !sim.cs.some(q => q.t === 'ac'); return { u: mag ? Math.abs(c.u) : c.u, i: mag ? Math.abs(c.i) : c.i };
};

/* Seçili parçanın değer satırları */
UI.propRows = function (c, view, change) {
  const done = () => { if (change) change(); }, rows = [];
  for (const q of DEF[c.t].props) {
    const label = t('parts.' + c.t + '.prop.' + q.k), id = 'p' + Math.random().toString(36).slice(2);
    if (q.opts) {
      rows.push(h('div', { class: 'prop' }, h('span', { class: 'prop-l', id }, label), h('div', { class: 'swatches', role: 'group', 'aria-labelledby': id }, q.opts.map(k => h('button', {
        type: 'button', class: 'swatch', 'aria-pressed': String(c.v[q.k] === k), title: t('parts.color.' + k), 'aria-label': t('parts.color.' + k), style: { '--c': SimCore.LEDS[k][1] },
        onclick: e => { view.snap(); c.v[q.k] = k; c.s = {}; e.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); done(); }
      }))))); continue;
    }
    if (q.text) { const i = h('input', { type: 'text', id, maxlength: 60, value: UI.noteText(c), onfocus: () => view.snap(), oninput: () => { c.v[q.k] = i.value.replace(/^@/, ''); done(); } }); rows.push(h('div', { class: 'prop' }, h('label', { class: 'prop-l', for: id }, label), i)); continue; }
    const f = x => q.log ? Math.log10(Math.max(x, q.min)) : x, g = x => q.log ? Number(Math.pow(10, x).toPrecision(2)) : Number(Number(x).toFixed(2)), a = f(q.min), b = f(q.max);
    const er = h('p', { class: 'er prop-e', id: id + 'e', role: 'status' }), bad = m => { er.textContent = m; if (m) { n.setAttribute('aria-invalid', 'true'); n.setAttribute('aria-describedby', er.id); } else { n.removeAttribute('aria-invalid'); n.removeAttribute('aria-describedby'); } };
    const n = h('input', { type: 'text', id, class: 'num', inputmode: 'text', autocomplete: 'off', spellcheck: 'false', title: t('ui.sim.typeHint') });
    const r = h('input', { type: 'range', min: a, max: b, step: q.log ? .01 : b - a > 60 ? 1 : .1, 'aria-label': label });
    const show = () => { const s = UI.q(c.v[q.k], q.u); n.value = s; r.value = f(c.v[q.k]); r.setAttribute('aria-valuetext', s); r.style.setProperty('--p', (r.value - a) / (b - a) * 100 + '%'); };
    let fresh = true; const snap = () => { if (fresh) { view.snap(); fresh = false; } };
    r.addEventListener('input', () => { bad(''); snap(); c.v[q.k] = Math.max(q.min, Math.min(q.max, g(+r.value))); show(); done(); }); r.addEventListener('change', () => { fresh = true; });
    n.addEventListener('focus', () => n.select());
    const take = () => { const raw = n.value.trim(), y = UI.parse(raw); if (isNaN(y) || !isFinite(y)) { show(); bad(raw ? t('tools.error.number') : ''); return; } const z = Math.max(q.min, Math.min(q.max, y)); bad(z !== y ? t(y < q.min ? 'tools.error.min' : 'tools.error.max', { limit: UI.q(z, q.u) }) + ' ' + t('ui.sim.clamped', { x: UI.q(z, q.u) }) : ''); if (UI.q(z, q.u) === UI.q(c.v[q.k], q.u)) { show(); return; } view.snap(); c.v[q.k] = z; show(); done(); };
    n.addEventListener('change', take); n.addEventListener('keydown', e => { if (e.key === 'Enter') { take(); n.select(); } });
    show(); rows.push(h('div', { class: 'prop' }, h('label', { class: 'prop-l', for: id }, label), n, r, er));
  }
  return rows;
};
// Anlık ölçüler: gerilim, akım, güç
UI.meter = function (c, view) {
  const el = h('dl', { class: 'meter' }), gate = DEF[c.t] && DEF[c.t].gate; if (/^(txt|gnd)$/.test(c.t)) { el.upd = () => {}; return el; }
  const noI = gate || /^(lin|lout|t555)$/.test(c.t), row = k => { const d = h('dd', {}, '–'); el.append(h('div', {}, h('dt', {}, t('ui.sim.' + k)), d)); return d; };
  const V = row('voltage'), I = noI ? null : row('current'), P = noI || c.t === 'w' || DEF[c.t].pins.length !== 2 ? null : row('power');
  el.upd = () => {
    const z = (v, e) => Math.abs(v || 0) < e ? 0 : v || 0; const { u, i } = UI.reading(c, view.sim);
    V.textContent = UI.simFmt(z(u, 5e-5), 'V'); if (I) I.textContent = UI.simFmt(z(i, 2e-7), 'A'); if (P) P.textContent = UI.simFmt(z(Math.abs(u * i), 1e-9), 'W');
  };
  el.upd(); return el;
};
const every = (ms, fn) => { let s = 0; return d => { s += d * 1000; if (s >= ms) { s = 0; fn(); } }; };
UI.every = every;

/* Devredeki kullanılabilir parçalar için düğmeler: tuvali kullanamayanlar da her şeyi klavyeyle yapabilir */
UI.partChips = function (view, onPick) {
  const box = h('div', { class: 'chips', role: 'group', 'aria-label': t('ui.sim.parts') }), items = [];
  const build = () => {
    box.replaceChildren(); items.length = 0;
    for (const c of view.cs) {
      if (c.t === 'w' || c.t === 'txt') continue; const D = DEF[c.t], tog = D.on !== undefined, push = c.t === 'btn'; if (!tog && !push && !D.props.length) continue;
      const v = h('span', { class: 'chip-v', dir: 'auto' }), b = h('button', { type: 'button', class: 'chip' }, h('span', {}, UI.partLabel(c, view.cs)), v);
      if (push) {
        const set = k => () => { c.on = k; }; b.addEventListener('pointerdown', set(1)); for (const e of ['pointerup', 'pointerleave', 'pointercancel', 'blur']) b.addEventListener(e, set(0));
        b.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); c.on = 1; } }); b.addEventListener('keyup', set(0));
      } else b.addEventListener('click', () => { if (tog || c.dead) view.toggle(c); view.pick(c); if (onPick) onPick(c); });
      items.push({ c, b, v, s: null }); box.append(b);
    }
    upd();
  };
  const upd = () => {
    for (const q of items) {
      const { c } = q, D = DEF[c.t], p = D.props[0]; let s;
      if (c.dead) s = t('ui.sim.dead'); else if (c.t === 'lin') s = c.on ? '1' : '0'; else if (c.t === 'spdt') s = c.on ? '2' : '1';
      else if (D.on !== undefined || c.t === 'btn') s = t(c.on ? 'ui.sim.closed' : 'ui.sim.open'); else s = p.opts ? t('parts.color.' + c.v[p.k]) : UI.q(c.v[p.k], p.u);
      if (s !== q.s) { q.s = s; q.v.textContent = s; } q.b.setAttribute('aria-pressed', String(view.sel === c)); q.b.classList.toggle('bad', !!c.dead);
    }
  };
  box.build = build; box.upd = upd; return box;
};

/* Ders içine gömülen canlı devre */
UI.simEmbed = function (id, o = {}) {
  const src = C[id]; if (!src) return h('p', { class: 'note' }, t('ui.sim.missing'));
  const cv = h('canvas', { class: 'sim-cv', role: 'img', 'aria-label': t('circuits.list.' + id + '.name') + '. ' + t('circuits.list.' + id + '.desc') }), panel = h('div', { class: 'sim-panel' }), alert = h('div', { class: 'alert', role: 'alert' });
  const sc = src.sc ? h('canvas', { class: 'scope-cv', role: 'img', 'aria-label': t('ui.sim.scope') }) : null; let view, meter = null, chips;
  const warn = s => { alert.replaceChildren(); if (s) alert.append(UI.icon('warn'), h('span', {}, s)); };
  const tick = every(200, () => { if (meter) meter.upd(); chips.upd(); });
  view = new UI.SimView(cv, {
    simple: o.simple, onEvent: e => warn(UI.eventText(e)), onShort: s => warn(s ? t('ui.sim.short') : ''),
    onSelect: c => { panel.replaceChildren(); meter = null; if (!c) return; meter = o.simple ? null : UI.meter(c, view); UI.put(panel, [h('div', { class: 'sel-h' }, h('strong', {}, UI.partLabel(c, view.cs)), h('span', {}, t('parts.' + (c.t === 'w' ? 'wire' : c.t) + '.help'))), meter, h('div', { class: 'props' }, c.t === 'w' ? null : UI.propRows(c, view, () => chips.upd()))]); },
    onFrame: d => { tick(d); if (sc) view.drawScope(sc); }
  });
  chips = UI.partChips(view);
  const load = () => { warn(''); view.load(src.c, src.s); chips.build(); if (src.sc) view.setScope(view.cs.find(c => c.t === src.sc)); };
  const play = UI.icb(t('ui.sim.pause'), 'pause', () => { view.run = !view.run; const s = t(view.run ? 'ui.sim.pause' : 'ui.sim.run'); play.replaceChildren(UI.icon(view.run ? 'pause' : 'play')); play.title = s; play.setAttribute('aria-label', s); });
  load();
  return h('figure', { class: 'embed' }, h('figcaption', {}, h('strong', {}, t('circuits.list.' + id + '.name')), h('span', {}, t('circuits.list.' + id + '.desc'))),
    h('div', { class: 'sim-box' }, cv, h('div', { class: 'sim-tl' }, play, UI.icb(t('ui.sim.reset'), 'review', load), h('a', { class: 'icb', href: '#/lab/c/' + id, title: t('ui.sim.openLab'), 'aria-label': t('ui.sim.openLab') }, UI.icon('lab')))), sc, alert, chips, panel);
};

/* Paletteki sembol */
UI.partThumb = function (type, w = 56, H = 34) {
  const cv = h('canvas', { class: 'thumb', 'aria-hidden': 'true', style: { width: w + 'px', height: H + 'px' } });
  const draw = () => {
    const r = Math.max(1.5, window.devicePixelRatio || 1); cv.width = w * r; cv.height = H * r; const x = cv.getContext('2d'), c = make(type, 0, 0, 0, {}); c.s = { av: type === 'led' ? .02 : 0 }; c.N = []; c.u = 0; c.i = 0;
    const P = DEF[type].pins.length > 1 ? DEF[type].pins : type === 'lin' ? [[-2.2, -.9], [.2, .9]] : type === 'lout' ? [[-.2, -.9], [2.2, .9]] : type === 'gnd' ? [[-.8, -.2], [.8, 1.3]] : [[-.1, -.7], [2.6, .7]];
    const xs = P.map(q => q[0]), ys = P.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), two = P.length === 2 && DEF[type].pins.length === 2, y0 = two ? -1.1 : Math.min(...ys) - .3, y1 = two ? 1.1 : Math.max(...ys) + .3;
    x.direction = 'ltr'; const z = Math.min((w - 4) / (x1 - x0), (H - 2) / (y1 - y0), Math.max(13, w / 6)); x.setTransform(r * z, 0, 0, r * z, r * (w / 2 - (x0 + x1) / 2 * z), r * (H / 2 - (y0 + y1) / 2 * z)); x.lineCap = 'round'; x.lineJoin = 'round';
    UI.drawPart({ cx: x, C: UI.colors(), sim: { V: [] }, vcol: () => UI.colors().ink, vm: 5, bare: true }, c);
  };
  draw(); cv.retheme = draw; return cv;
};
UI.taskById = id => tasks.find(g => g.id === id);
})();
