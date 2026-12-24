/* Devre düzenleyici, laboratuvar ve görevler */
(function () {
'use strict';
const UI = window.UI, { h, t } = UI, { DEF, pins, sanitize } = SimCore, { C, tasks } = Circuits;
const SPEEDS = [1, .5, .15, .05, .03, .02, .01, .003, .001];
const GROUPS = ['source', 'basic', 'output', 'sensor', 'semi', 'logic', 'meter'];

/* Tam düzenleyici. o: {onChange, side (üstte ek içerik), tools (araç çubuğuna ek düğmeler)} */
UI.editor = function (o = {}) {
  const cv = h('canvas', { class: 'lab-cv', role: 'application', 'aria-label': t('ui.lab.canvas') }), banner = h('div', { class: 'banner', role: 'alert', hidden: true });
  const side = h('div', { class: 'lab-side' }), hint = h('div', { class: 'lab-hint' }), scopeCv = h('canvas', { class: 'scope-cv', role: 'img', 'aria-label': t('ui.sim.scope') }), scopeT = h('strong');
  const scope = h('div', { class: 'lab-scope', hidden: true }, h('div', { class: 'scope-h' }, scopeT, UI.icb(t('ui.lab.scopeClose'), 'close', () => { setScope(null); cv.focus({ preventScroll: true }); })), scopeCv);
  let meter = null, timer = 0, isShort = false; const E = {};
  const show = (s, keep) => { clearTimeout(timer); banner.hidden = !s; banner.replaceChildren(); if (!s) return; banner.append(UI.icon('warn'), h('span', {}, s)); if (!keep) timer = setTimeout(() => show(isShort ? t('ui.sim.short') : '', isShort), 9000); };
  const tick = UI.every(200, () => { if (meter) meter.upd(); chips.upd(); });
  const view = E.view = new UI.SimView(cv, {
    edit: true, onEvent: e => show(UI.eventText(e)), onShort: s => { isShort = s; if (s || !banner.hidden) show(s ? t('ui.sim.short') : '', s); },
    onSelect: panel, onTool: mark, onChange: () => { hints(); if (!view.cs.includes(view.scope)) setScope(null); btns(); if (o.onChange) o.onChange(); }, onFrame: d => { tick(d); if (view.scope) view.drawScope(scopeCv); if (o.onFrame) o.onFrame(d); }
  });
  const chips = UI.partChips(view);
  function hints() { hint.hidden = view.cs.length > 0; }
  function setScope(c) { view.setScope(c); scope.hidden = !c; if (c) scopeT.textContent = UI.partLabel(c, view.cs); if (view.sel) panel(view.sel); }
  E.setScope = setScope;

  /* Palet */
  const pal = h('div', { class: 'lab-pal', role: 'group', 'aria-label': t('ui.lab.palette') }), pick = {};
  const choose = (k, e) => {
    if (k !== 'w' && e && e.detail === 0) { // klavye: ekranın ortasına koy
      const g = [Math.round((cv.clientWidth / 2 - view.ox) / view.z), Math.round((cv.clientHeight / 2 - view.oy) / view.z)]; view.tool = k; view.tr = 0; const c = view.place(view.spot(k, g)); view.setTool(null);
      if (c) { if (!view.shows(c)) view.fit(); view.pick(c); cv.focus(); } return;
    }
    view.tr = 0; view.setTool(view.tool === k ? null : k); root.classList.remove('show-pal'); if (view.tool) bar.scrollLeft = 0; if (e && !e.currentTarget.offsetParent) cv.focus({ preventScroll: true });
  };
  const item = k => {
    let drag = false; const b = pick[k] = h('button', { type: 'button', class: 'pal-i', 'aria-pressed': 'false', title: t('parts.' + (k === 'w' ? 'wire' : k) + '.help'), onclick: e => { if (drag) { drag = false; return; } choose(k, e); } }, k === 'w' ? UI.icon('wire', 'thumb-i') : UI.partThumb(k), h('span', {}, t('parts.' + (k === 'w' ? 'wire' : k) + '.name')));
    if (k !== 'w') b.addEventListener('pointerdown', e => { // fareyle sürükleyip bırakma
      if (e.pointerType !== 'mouse' || e.button) return; const x = e.clientX, y = e.clientY; drag = false;
      const over = q => { const r = cv.getBoundingClientRect(); return q.clientX > r.left && q.clientX < r.right && q.clientY > r.top && q.clientY < r.bottom; };
      const mv = q => { if (!drag && Math.hypot(q.clientX - x, q.clientY - y) > 8) { drag = down = true; view.tr = 0; view.setTool(k); } if (drag) view.mp = view.w2(q); };
      const up = q => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); if (!drag) return; settle(); if (over(q)) { const p = view.w2(q), c = view.place([Math.round(p[0]), Math.round(p[1])]); if (c) view.pick(c); } view.setTool(null); setTimeout(() => { drag = false; }, 0); };
      addEventListener('pointermove', mv); addEventListener('pointerup', up);
    });
    return b;
  };
  const only = o.only; pal.append(item('w'));
  for (const g of GROUPS) {
    const ks = Object.keys(DEF).filter(k => DEF[k].g === g && (!only || only.includes(k))); if (!ks.length) continue;
    pal.append(h('details', { open: true }, h('summary', {}, t('parts.group.' + g)), h('div', { class: 'pal-g' }, ks.map(item))));
  }
  // Paletin parçaları tek Tab durağıdır, aralarında ok tuşlarıyla gezilir
  const stop = b => { for (const k in pick) pick[k].tabIndex = pick[k] === b ? 0 : -1; }; stop(pick.w);
  pal.addEventListener('focusin', e => { if (e.target.classList.contains('pal-i')) stop(e.target); });
  pal.addEventListener('keydown', e => {
    const L = Object.values(pick).filter(b => b.offsetParent), i = L.indexOf(e.target), j = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: L.length - 1 }[e.key]; if (i < 0 || j === undefined) return;
    e.preventDefault(); if (L[j]) L[j].focus();
  });
  function mark(k) {
    for (const q in pick) pick[q].setAttribute('aria-pressed', String(q === k)); tip.hidden = !k; root.classList.toggle('placing', !!k); add.replaceChildren(UI.icon(k ? 'close' : 'plus'), h('span', {}, t(k ? 'ui.act.cancel' : 'ui.lab.addPart')));
    if (k) tipT.textContent = k === 'w' ? t('ui.lab.tipWire') : t('ui.lab.tipPlace', { part: t('parts.' + k + '.name') });
    if (k && !down && tip.offsetParent) tip.parentNode.scrollIntoView({ block: 'nearest' }); // alçak pencerede yönerge ekranın altında kalmasın
  }
  const tipT = h('span'), tip = h('div', { class: 'lab-tip', role: 'status', hidden: true }, tipT);
  const add = h('button', { type: 'button', class: 'btn small only-n', onclick: () => {
    const k = view.tool; if (!k) { root.classList.toggle('show-pal'); return; }
    view.setTool(null); if (!add.offsetParent) (pick[k] && pick[k].offsetParent ? pick[k] : cv).focus({ preventScroll: true }); // geniş düzende Vazgeç kaybolur
  } });

  /* Sağ panelde a ile b arasını görünür yap; sayfa da kayıyorsa paneli ekrana getir. Tuval ya da kaydırıcı tutulurken bekler (E.hold), çünkü kayan sayfa sürüklemeyi bozar. */
  let down = false, wait = [];
  const hold = E.hold = f => { wait.push(f); if (!down) settle(); };
  const reveal = E.reveal = (a, b) => hold(() => requestAnimationFrame(() => {
    if (!a.isConnected || !b.isConnected) return; const top = () => a.getBoundingClientRect().top - side.getBoundingClientRect().top - 8, end = () => b.getBoundingClientRect().bottom - side.getBoundingClientRect().bottom + 8;
    if (top() < 0 || end() > 0) { side.scrollTop += top(); if (end() > 0) side.scrollTop += Math.min(end(), b.getBoundingClientRect().top - side.getBoundingClientRect().top - 4); } side.scrollIntoView({ block: 'nearest' });
  }));
  const settle = () => { down = false; const L = wait; wait = []; for (const f of L) f(); };
  cv.addEventListener('pointerdown', () => { down = true; }, true); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(k, settle);
  const slide = e => { if (e.target.type === 'range' && (e.type !== 'keydown' || /^(Arrow|Page|Home|End)/.test(e.key))) down = true; };
  for (const k of ['pointerdown', 'keydown']) side.addEventListener(k, slide); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture', 'keyup', 'focusout']) side.addEventListener(k, e => { if (down && e.target.type === 'range') settle(); });

  /* Sağ panel */
  let shown = null;
  function panel(c) {
    const was = side.contains(document.activeElement) ? document.activeElement : null, y = side.scrollTop, old = shown === c; shown = c; fill(c);
    // Panel yeniden çizildi: odak aynı düğmeye, düğme artık yoksa tuvale döner
    const same = was && was.dataset.a && side.querySelector('[data-a=' + was.dataset.a + ']'); if (same && old) { side.scrollTop = y; same.focus(); return; }
    if (was) (was.isConnected ? was : same || cv).focus({ preventScroll: true }); if (c) reveal(side.querySelector('.sel-h'), side.querySelector('.props .prop') || meter || side.querySelector('.sel-h'));
  }
  function fill(c) {
    side.replaceChildren(); meter = null; btns();
    if (o.side) side.append(o.side);
    if (!c) { side.append(h('p', { class: 'sub' }, t(view.cs.some(q => q.t !== 'w' && q.t !== 'txt') ? 'ui.lab.none' : 'ui.lab.noneEmpty')), chips); chips.build(); return; }
    meter = UI.meter(c, view); const name = UI.partLabel(c, view.cs);
    UI.put(side, [h('div', { class: 'sel-h' }, h('h2', {}, name), h('span', {}, t('parts.' + (c.t === 'w' ? 'wire' : c.t) + '.help'))), meter]);
    if (c.t !== 'w') side.append(h('div', { class: 'props' }, UI.propRows(c, view, () => { if (o.onChange) o.onChange(); })));
    const act = h('div', { class: 'acts' });
    if (c.dead) act.append(UI.btn(t('ui.lab.fix'), 'projects', () => { view.toggle(c); show(''); panel(c); }, 'primary', { 'data-a': 'fix' }));
    else if (DEF[c.t] && DEF[c.t].on !== undefined) act.append(UI.btn(t(c.t === 'sw' ? 'ui.lab.toggle' : 'ui.lab.flip'), null, () => { view.toggle(c); }, '', { 'data-a': 'flip' }));
    if (c.t !== 'w') UI.put(act, [UI.btn(t('ui.lab.rotate'), 'rotate', () => view.rotate(), '', { 'data-a': 'rotate' }), c.t !== 'txt' && UI.btn(t('ui.lab.connect'), 'wire', () => connect(c), '', { 'data-a': 'connect' })]);
    if (!/^(txt|gnd|w)$/.test(c.t)) act.append(UI.btn(t(view.scope === c ? 'ui.lab.scopeClose' : 'ui.lab.scopeOpen'), 'scope', () => setScope(view.scope === c ? null : c), '', { 'data-a': 'scope' }));
    act.append(UI.btn(t('ui.lab.del'), 'trash', () => { view.del(); cv.focus(); }, 'danger')); side.append(act);
  }
  // Sürüklemeden kablo çekme: uçları listeden seç
  function connect(c) {
    const sel = list => h('select', { class: 'in' }, list.map(([l], i) => h('option', { value: i }, l)));
    const mine = pins(c).map((q, i) => [UI.pinName(c, i), q]), other = []; for (const k of view.cs) if (k !== c && k.t !== 'w' && k.t !== 'txt') pins(k).forEach((q, i) => other.push([UI.partLabel(k, view.cs) + ': ' + UI.pinName(k, i), q]));
    if (!other.length) { UI.toast(t('ui.lab.noOther')); return; }
    const a = sel(mine), b = sel(other);
    UI.dialog({ title: t('ui.lab.connect'), body: h('div', { class: 'form' }, h('label', {}, t('ui.lab.pinOf', { part: UI.partLabel(c, view.cs) }), a), h('label', {}, t('ui.lab.pinTo'), b)), actions: [{ label: t('ui.act.cancel'), value: null }, { label: t('ui.lab.connect'), kind: 'primary', value: () => [mine[a.value][1], other[b.value][1]] }] }).then(r => { if (r) view.connect(r[0], r[1]); });
  }

  /* Araç çubuğu */
  const B = {}, tb = (k, icon, fn, more) => B[k] = UI.icb(t('ui.lab.' + k), icon, fn, more);
  const speed = h('select', { class: 'in small', 'aria-label': t('ui.lab.speed'), title: t('ui.lab.speed'), onchange: () => { view.speed = +speed.value; view.sc = []; if (o.onChange) o.onChange(); } });
  const setSpeed = s => { const L = SPEEDS.includes(s) ? SPEEDS : [...SPEEDS, s].sort((a, b) => b - a); speed.replaceChildren(...L.map(x => h('option', { value: x }, x === 1 ? t('ui.lab.normal') : t('ui.lab.slow', { x: UI.q(Math.round(1 / x)) })))); speed.value = s; view.speed = s; };
  const run = tb('pause', 'pause', () => { view.run = !view.run; const s = t(view.run ? 'ui.lab.pause' : 'ui.lab.run'); run.replaceChildren(UI.icon(view.run ? 'pause' : 'play')); run.title = s; run.setAttribute('aria-label', s); run.classList.toggle('on', !view.run); });
  const bar = h('div', { class: 'lab-bar', role: 'toolbar', 'aria-label': t('ui.lab.toolbar') },
    add,
    h('div', { class: 'tg' }, tb('undo', 'undo', () => view.undo()), tb('redo', 'redo', () => view.redo())),
    h('div', { class: 'tg' }, tb('rotate', 'rotate', () => view.rotate()), tb('dup', 'copy', () => view.dup()), tb('del', 'trash', () => view.del())),
    h('div', { class: 'tg' }, tb('zoomOut', 'minus', () => view.zoom(1 / 1.25)), tb('zoomIn', 'plus', () => view.zoom(1.25)), tb('fit', 'fit', () => view.fit())),
    h('div', { class: 'tg' }, run, speed), h('div', { class: 'tg' }, tb('clear', 'clear', () => { if (!view.cs.length) return; view.snap(); view.sim.cs = []; view.pick(null); setScope(null); view.changed(); show(''); UI.toast(t('ui.lab.cleared')); }), tb('help', 'help', () => help())), o.tools);
  function btns() { if (!B.help) return; const s = view.sel; B.undo.disabled = !view.undoS.length; B.redo.disabled = !view.redoS.length; B.rotate.disabled = !s || s.t === 'w'; B.dup.disabled = !s || s.t === 'w'; B.del.disabled = !s; const a = document.activeElement; if (a && a.disabled && bar.contains(a)) cv.focus({ preventScroll: true }); }
  function help() { UI.dialog({ title: t('ui.lab.help'), cls: 'wide', body: h('div', {}, h('ol', { class: 'steps' }, ['h1', 'h2', 'h3', 'h4', 'h5'].map(k => h('li', {}, UI.rich(t('ui.lab.' + k))))), h('h3', {}, t('ui.lab.keys')), h('dl', { class: 'keys' }, ['R', 'Del', 'W', 'Ctrl+Z', 'Ctrl+Y', 'Ctrl+D', '+ −', '← ↑ ↓ →', 'Esc'].map((k, i) => h('div', {}, h('dt', {}, h('kbd', {}, k)), h('dd', {}, t('ui.lab.k' + i)))))) }); }

  hint.append(h('p', {}, h('strong', {}, t('ui.lab.empty'))), h('p', {}, t('ui.lab.emptyText')), h('ol', {}, ['e1', 'e2', 'e3'].map(k => h('li', {}, UI.rich(t('ui.lab.' + k))))), h('div', { class: 'acts' }, o.emptyAct, UI.btn(t('ui.lab.help'), 'help', help)));
  const root = h('div', { class: 'lab' }, bar, h('div', { class: 'lab-main' }, pal, h('div', { class: 'lab-mid' }, h('div', { class: 'lab-stage' }, cv, hint, banner, tip), scope), side));
  E.el = root; E.setSpeed = setSpeed; E.show = show; cv.addEventListener('pointerdown', () => root.classList.remove('show-pal')); root.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('show-pal')) { root.classList.remove('show-pal'); root.querySelector('.only-n').focus(); } });
  E.load = (list, s, raw) => { show(''); view.load(list, s, raw); setScope(null); setSpeed(s || 1); hints(); btns(); };
  // Yeni devreyi geri alınabilir biçimde aç
  E.open = (list, s, raw) => { const had = view.cs.length ? JSON.stringify(view.data()) : null; E.load(list, s, raw); if (had) { view.undoS.push(had); btns(); } };
  mark(null); E.load([], 1); return E;
};

/* ---- Laboratuvar ---- */
const DRAFT = 'draft';
const saved = () => UI.store.get().circuits.filter(c => c.id !== DRAFT), get = id => UI.store.get().circuits.find(c => c.id === id);
const parts = d => sanitize(d && Array.isArray(d.parts) ? d.parts : Array.isArray(d) ? d : []), rate = d => { const s = d && +d.speed; return s > 0 && s <= 1 ? s : 1; };
function put(id, name, view, extra) {
  const at = new Date().toISOString(), data = { parts: view.data(), speed: view.speed, ...extra };
  UI.store.update(s => { const i = s.circuits.findIndex(c => c.id === id), q = { id, name, data, at }; if (i < 0) s.circuits.push(q); else s.circuits[i] = q; });
  const g = get(id); return !!g && g.at === at;
}
UI.pages.lab = async function (root, a, b) {
  const cur = { id: null, name: '' }, title = h('h1', { tabindex: '-1', class: 'lab-t' }, t('ui.nav.lab')); let timer = 0;
  const draft = () => { clearTimeout(timer); timer = 0; if (E.view.cs.length || get(DRAFT)) put(DRAFT, cur.name, E.view, { from: cur.id }); };
  const later = () => { if (!timer) timer = setTimeout(draft, 1200); };
  const name = () => { title.replaceChildren(t('ui.nav.lab'), cur.name ? h('span', {}, h('span', { class: 'vh' }, ': '), cur.name) : ''); };
  const askName = v => UI.dialog({ title: t('ui.lab.saveAs'), body: done => { const i = h('input', { class: 'in', maxlength: 60, value: v, id: 'svn', onkeydown: e => { if (e.key === 'Enter' && i.value.trim()) done(i.value.trim()); } }); return h('div', { class: 'form' }, h('label', { for: 'svn' }, t('ui.lab.name')), i); }, ready: d => { const i = d.querySelector('input'); i.focus(); i.select(); }, actions: [{ label: t('ui.act.cancel'), value: null }, { label: t('ui.act.save'), kind: 'primary', value: () => document.getElementById('svn').value.trim() || false }] });
  const save = async asNew => {
    if (!E.view.cs.length) { UI.toast(t('ui.lab.nothing'), 'bad'); return; }
    let id = cur.id, n = cur.name; if (asNew || !id || !get(id)) { n = await askName(cur.name || t('ui.lab.defName', { n: saved().length + 1 })); if (!n) return; id = 'c' + Date.now().toString(36); }
    if (put(id, n, E.view)) { cur.id = id; cur.name = n; name(); draft(); UI.toast(t('ui.lab.saved', { name: n })); } else UI.toast(t('ui.lab.full'), 'bad');
  };
  const openReady = id => { E.open(C[id].c, C[id].s); cur.id = null; cur.name = t('circuits.list.' + id + '.name'); name(); if (C[id].sc) E.setScope(E.view.cs.find(c => c.t === C[id].sc)); later(); };
  const library = () => UI.dialog({ title: t('ui.lab.ready'), cls: 'wide', body: done => h('div', {}, ['start', 'reactive', 'semi', 'chips'].map(g => h('section', {}, h('h3', {}, t('circuits.group.' + g)), h('ul', { class: 'pick' }, Object.values(C).filter(c => c.g === g).map(c => h('li', {}, h('button', { type: 'button', onclick: () => done(c.id) }, h('strong', {}, t('circuits.list.' + c.id + '.name')), h('span', {}, t('circuits.list.' + c.id + '.desc'))))))))) }).then(id => { if (id) openReady(id); });
  const mine = () => UI.dialog({ title: t('ui.lab.mine'), cls: 'wide', body: done => {
    const box = h('div'), draw = () => { const L = saved().sort((x, y) => x.at < y.at ? 1 : -1); box.replaceChildren(L.length ? h('ul', { class: 'mine' }, L.map(c => h('li', {}, h('button', { type: 'button', class: 'mine-o', onclick: () => done(c.id) }, h('strong', {}, c.name), new Date(c.at).getTime() > 0 ? h('span', {}, Fmt.date(c.at, { dateStyle: 'medium', timeStyle: 'short' })) : null),
      UI.icb(t('ui.lab.rename', { name: c.name }), 'edit', async () => { const n = await askName(c.name); if (!n) return; UI.store.update(s => { const q = s.circuits.find(k => k.id === c.id); if (q) q.name = n; }); if (cur.id === c.id) { cur.name = n; name(); draft(); } draw(); }),
      UI.icb(t('ui.lab.delSaved', { name: c.name }), 'trash', async () => { if (!await UI.confirm(t('ui.lab.delTitle'), t('ui.lab.delText', { name: c.name }), t('ui.lab.del'), true)) return; UI.store.update(s => { s.circuits = s.circuits.filter(k => k.id !== c.id); }); if (cur.id === c.id) cur.id = null; draw(); })))) : h('p', { class: 'sub' }, t('ui.lab.noSaved'))); };
    draw(); return h('div', {}, box, h('p', {}, UI.btn(t('ui.lab.saveAs'), 'save', () => { done(null); setTimeout(() => save(true), 50); })));
  } }).then(id => { const c = id && get(id); if (!c) return; E.open(parts(c.data), rate(c.data), true); cur.id = c.id; cur.name = c.name; name(); later(); });
  const act = (k, icon, fn, cls) => { const s = t(k); return UI.btn(s, icon, fn, 'small ' + cls, { title: s, 'aria-label': s }); }; // dar düzende yazısı gizlenir, adı kalır
  const E = UI.editor({ onChange: later, emptyAct: UI.btn(t('ui.lab.ready'), 'folder', () => library(), 'primary'), tools: h('div', { class: 'tg end' }, act('ui.lab.ready', 'folder', library, ''), act('ui.lab.mine', 'list', mine, ''), act('ui.act.save', 'save', () => save(false), 'primary')) });
  root.classList.add('full'); root.append(title, E.el);
  const d = get(DRAFT);
  if (d) { E.load(parts(d.data), rate(d.data), true); Object.assign(cur, Progress.draftSource(UI.store.get(), d)); }
  if (a === 'c' && C[b]) { openReady(b); history.replaceState(null, '', '#/lab'); }
  name(); UI.lastLab = E;
  E.el.addEventListener('keydown', e => { if (e.ctrlKey && e.key.toLowerCase() === 's') { e.preventDefault(); save(false); } });
  const hide = () => { if (document.visibilityState === 'hidden') draft(); }; document.addEventListener('visibilitychange', hide); window.addEventListener('pagehide', draft);
  return () => { if (timer) draft(); document.removeEventListener('visibilitychange', hide); window.removeEventListener('pagehide', draft); };
};

/* ---- Görevler ---- */
UI.pages.tasks = async function (root) {
  const s = UI.store.get(), n = tasks.filter(g => s.tasks[g.id]).length;
  root.append(UI.head(t('ui.nav.tasks'), t('ui.tasks.sub')), h('div', { class: 'prog' }, UI.bar(n, tasks.length, t('ui.tasks.progress', { n, total: tasks.length })), h('span', {}, t('ui.tasks.progress', { n, total: tasks.length }))),
    h('ol', { class: 'tasks' }, tasks.map((g, i) => h('li', { class: s.tasks[g.id] ? 'done' : '' }, h('a', { href: '#/task/' + g.id }, h('span', { class: 'led' + (s.tasks[g.id] ? ' on' : ''), 'aria-hidden': 'true' }), h('span', { class: 'tk' }, h('strong', {}, (i + 1) + '. ' + t('circuits.task.' + g.id + '.title')), h('span', {}, t('circuits.task.' + g.id + '.desc'))), s.tasks[g.id] ? h('span', { class: 'state' }, UI.icon('check'), t('ui.tasks.done')) : null)))));
};
UI.pages.task = async function (root, id) {
  const g = UI.taskById(id), i = tasks.indexOf(g); if (!g) return UI.missing(root);
  let done = !!UI.store.get().tasks[id], won = false, seen = ''; const K = 'circuits.task.' + id + '.', next = tasks[i + 1];
  const state = h('div', { class: 'task-s', role: 'status' }), hintP = h('p', { class: 'hint', hidden: true }, UI.rich(t(K + 'hint')));
  // Açık ipucu alçak pencerede de panele bütünüyle sığsın: panelin en az yüksekliği (--pan) ipucuna göre büyür
  const room = () => E.el.style.setProperty('--hint', hintP.hidden ? '0px' : hintP.offsetHeight + 16 + 'px'); new ResizeObserver(() => { if (hintP.isConnected) room(); }).observe(hintP);
  const hintB = UI.btn(t('ui.tasks.hint'), 'bulb', () => { hintP.hidden = !hintP.hidden; hintB.setAttribute('aria-expanded', String(!hintP.hidden)); room(); if (!hintP.hidden) E.reveal(hintB, hintP); }, '', { 'aria-expanded': 'false' });
  const info = h('div', { class: 'task-i' }, state, h('div', { class: 'acts' }, hintB, UI.btn(t('ui.tasks.restart'), 'review', () => { won = false; seen = ''; E.open(g.c, g.s); draw(); })), hintP);
  const draw = () => { state.replaceChildren(); state.className = 'task-s' + (won ? ' won' : ''); if (won) UI.put(state, [UI.icon('check'), h('div', {}, h('strong', {}, t('ui.tasks.won')), h('div', { class: 'acts' }, next ? h('a', { class: 'btn primary', href: '#/task/' + next.id }, h('span', {}, t('ui.tasks.next')), UI.icon('next', 'flip')) : h('a', { class: 'btn primary', href: '#/tasks' }, t('ui.tasks.all'))))]); else state.append(h('span', { class: 'sub' }, t(done ? 'ui.tasks.before' : 'ui.tasks.waiting'))); };
  // Devre iki denetim boyunca aynı kaldıysa karar verilir: kaydırıcı doğru değerin üstünden geçerken görev bitmez
  const check = () => {
    const sim = E.view.sim, k = Circuits.key(sim); if (won) return; if (k !== seen) { seen = k; return; }
    let ok = false; try { ok = Circuits.judge(g, sim); } catch (e) { console.error(e); } if (!ok) return;
    won = true; done = true; UI.store.update(s => Progress.completeTask(s, id)); UI.refreshNav(); E.hold(() => { draw(); E.reveal(state, state.querySelector('.btn')); }); // kart, tutulan kaydırıcı bırakılınca çıkar; ayrıca bildirim çıkmaz: kartın düğmesini örterdi
  };
  const tick = UI.every(400, check), E = UI.editor({ side: info, onFrame: d => tick(d) });
  root.classList.add('full'); root.append(h('div', { class: 'task-h' }, h('a', { class: 'icb', href: '#/tasks', title: t('ui.tasks.all'), 'aria-label': t('ui.tasks.all') }, UI.icon('back', 'flip')), h('h1', { tabindex: '-1', class: 'lab-t' }, (i + 1) + '. ' + t(K + 'title'))), h('p', { class: 'task-d' }, UI.rich(t(K + 'desc'))), E.el);
  E.load(g.c, g.s); draw(); E.view.pick(null);
};
})();
