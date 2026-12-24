/* Ana sayfa, ders yolu, ders ekranı, sınavlar, yanlışlarım */
(function () {
'use strict';
const UI = window.UI, { h, t } = UI, st = () => UI.store.get();
const mins = n => t('ui.lessons.min', { n });

/* ---- Karşılama ---- */
UI.pages.welcome = async function (root) {
  root.classList.add('welcome');
  const draw = () => {
    root.replaceChildren(h('div', { class: 'wel' }, UI.logo('big'), h('h1', { tabindex: '-1' }, t('ui.welcome.title')), h('p', { class: 'lead' }, t('ui.welcome.text')),
      h('fieldset', { class: 'langs' }, h('legend', {}, t('ui.welcome.lang')), UI.i18n.languages.map(l => h('button', { type: 'button', lang: l.code, 'aria-pressed': String(l.code === UI.i18n.lang), onclick: async () => { await UI.i18n.setLang(l.code); UI.langChanged(); draw(); root.querySelector('[aria-pressed=true]').focus(); } }, l.name))),
      h('ul', { class: 'wel-l' }, ['w1', 'w2', 'w3'].map(k => h('li', {}, UI.icon({ w1: 'lessons', w2: 'lab', w3: 'check' }[k]), h('span', {}, UI.rich(t('ui.welcome.' + k)))))),
      h('div', { class: 'acts' }, UI.btn(t('ui.welcome.start'), 'play', () => begin(true), 'primary big'), UI.btn(t('ui.welcome.look'), null, () => begin(false), 'big')), h('p', { class: 'note' }, t('ui.about.safety'))));
  };
  const begin = go => { UI.store.update(s => { s.lang = UI.i18n.lang; }); UI.shell(); const f = UI.lessonIds()[0]; UI.go(go && f ? '#/lesson/' + f : '#/home'); UI.route(); };
  draw();
};

/* ---- Ana sayfa ---- */
let daily = null;
const hash = s => { let x = 2166136261; for (const c of s) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return x >>> 0; };
async function dailyBox() {
  const day = UI.today(), ids = UI.lessonIds(), done = ids.filter(i => st().done[i]), pool = done.length ? done : ids.slice(0, 1); if (!pool.length) return null;
  if (daily && (!pool.includes(daily.qid.split('#')[0]) || (daily.chosen !== null && !st().quiz[daily.qid]))) daily = null; // ilerleme sıfırlanmış ya da yedekten yüklenmiş
  if (!daily || daily.day !== day) {
    const qs = await UI.questions(pool), fresh = qs.filter(q => { const l = (st().quiz[q.qid] || {}).last; return !l || Progress.day(l) !== day; }), list = fresh.length ? fresh : qs;
    if (!list.length) return null; daily = { day, qid: list[hash(day) % list.length].qid, chosen: null, order: null };
  }
  const q = await UI.question(daily.qid); if (!q) { daily = null; return null; } if (!daily.order) daily.order = UI.shuffle(q.options.map((_, i) => i));
  const after = h('p', { class: 'sub' }, daily.chosen === null ? '' : t('ui.home.dailyDone'));
  return h('section', { class: 'daily' }, h('h2', {}, t('ui.home.daily')), UI.quizItem({ q, order: daily.order, chosen: daily.chosen, onAnswer: (ok, i) => { daily.chosen = i; UI.answer(daily.qid, ok); UI.refreshNav(); after.textContent = t('ui.home.dailyDone'); } }), after);
}
UI.pages.home = async function (root) {
  const s = st(), all = Progress.overall(s, UI.cur), next = Progress.nextLesson(s, UI.cur), n = Progress.streak(s), fresh = !all.done;
  const d = next && await UI.lesson(next), u = next && UI.unitOf(next), up = u && Progress.unitProgress(s, u), tn = Circuits.tasks.filter(g => s.tasks[g.id]).length;
  root.append(h('header', { class: 'ph' }, h('h1', { tabindex: '-1' }, t(fresh ? 'ui.home.hello' : 'ui.home.back'))));
  root.append(h('section', { class: 'cont' }, next && d ? [
    h('div', { class: 'cont-t' }, h('p', { class: 'sub' }, UI.unitText(u.id).title), h('h2', {}, d.title), h('p', {}, mins(d.minutes) + ' · ' + t('ui.lessons.ofUnit', { n: u.lessons.indexOf(next) + 1, total: u.lessons.length }))),
    h('a', { class: 'btn primary big', href: '#/lesson/' + next }, UI.icon('play'), h('span', {}, t(fresh ? 'ui.home.start' : 'ui.home.continue'))), strip(u, s, next)
  ] : h('div', { class: 'cont-t' }, h('h2', {}, t(all.total ? 'ui.home.allDone' : 'ui.home.noLessons')), h('p', {}, t('ui.home.allDoneText')))));
  const stat = (v, l, href, icon) => h('a', { class: 'stat', href }, UI.icon(icon), h('b', {}, v), h('span', {}, l));
  root.append(h('section', { class: 'stats', 'aria-label': t('ui.home.stats') },
    stat(t('ui.home.of', { n: all.done, total: all.total }), t('ui.home.sLessons'), '#/lessons', 'lessons'), stat(n ? t('ui.home.days', { n }) : t('ui.home.s0'), t(n ? 'ui.home.sStreak' : 'ui.home.sStreak0'), '#/lessons', 'flame'),
    stat(t('ui.home.of', { n: tn, total: Circuits.tasks.length }), t('ui.home.sTasks'), '#/tasks', 'tasks'), stat(Fmt.num(s.review.length), t('ui.home.sReview'), '#/review', 'review')));
  const box = await dailyBox();
  root.append(h('div', { class: 'two' }, box, h('section', {}, h('h2', {}, t('ui.home.explore')), h('ul', { class: 'links' }, [['lab', 'exLab'], ['tasks', 'exTasks'], ['tools', 'exTools'], ['projects', 'exProjects'], ['glossary', 'exGlossary']].map(([k, x]) => h('li', {}, h('a', { href: '#/' + k }, UI.icon(k), h('span', {}, h('strong', {}, t('ui.nav.' + k)), h('span', {}, t('ui.home.' + x, { n: k === 'tasks' ? Circuits.tasks.length : k === 'tools' ? Calc.tools.length : 0 }))), UI.icon('chevron', 'flip'))))))));
};
// Bir ünitenin LED şeridi
function strip(u, s, cur) { return h('div', { class: 'strip', 'aria-hidden': 'true' }, u.lessons.map(id => h('i', { class: s.done[id] ? 'on' : id === cur ? 'cur' : '' }))); }

/* ---- Ders yolu: baştan sona tek kablo, biten ders LED'ini yakar ---- */
const openUnits = new Set(); let first = true;
UI.pages.lessons = async function (root) {
  const s = st(), all = Progress.overall(s, UI.cur), next = Progress.nextLesson(s, UI.cur), cu = next && UI.unitOf(next); await Promise.all(UI.lessonIds().map(UI.lesson));
  if (first && cu) { openUnits.add(cu.id); first = false; }
  const titles = {}; for (const id of UI.lessonIds()) titles[id] = await UI.lesson(id);
  root.append(UI.head(t('ui.nav.lessons'), t('ui.lessons.sub', { n: all.total }), next && h('a', { class: 'btn primary', href: '#/lesson/' + next }, UI.icon('play'), h('span', {}, t(all.done ? 'ui.home.continue' : 'ui.home.start')))));
  const ids = UI.lessonIds(), firstOpen = ids.findIndex(i => !s.done[i]), lit = i => firstOpen < 0 || i < firstOpen;
  const wire = h('div', { class: 'road' }, h('div', { class: 'road-src' + (all.done ? ' lit' : '') }, h('span', { class: 'rd-src', 'aria-hidden': 'true' }), h('p', {}, h('strong', {}, t('ui.home.of', { n: all.done, total: all.total })), ' ', t('ui.lessons.lit')))); let level = null;
  for (const u of UI.cur.units) {
    const p = Progress.unitProgress(s, u), x = UI.unitText(u.id), k0 = ids.indexOf(u.lessons[0]), full = p.done === p.total;
    if (u.level !== level) { level = u.level; wire.append(h('h2', { class: 'road-lv' + (lit(k0) ? ' lit' : '') }, h('span', {}, t('ui.level.' + level)))); }
    const list = h('ol', { class: 'road-l' }, u.lessons.map((id, i) => {
      const d = titles[id], on = !!s.done[id], here = id === next;
      return h('li', { class: (on ? 'on ' : '') + (here ? 'cur ' : '') + (lit(k0 + i) ? 'lit' : '') }, h('a', { href: '#/lesson/' + id, 'aria-current': here ? 'step' : null }, h('span', { class: 'led' + (on ? ' on' : here ? ' cur' : ''), 'aria-hidden': 'true' }), h('span', { class: 'rt' }, d ? d.title : id), h('span', { class: 'rm' }, on ? h('span', { class: 'vh' }, t('ui.lessons.done')) : null, here ? h('b', {}, t('ui.lessons.here')) : null, d ? mins(d.minutes) : '')));
    }));
    const det = h('details', { class: 'unit' + (lit(k0) ? ' lit' : '') + (full ? ' full' : ''), id: 'unit-' + u.id, open: openUnits.has(u.id), ontoggle: e => { if (e.target.open) openUnits.add(u.id); else openUnits.delete(u.id); } },
      h('summary', {}, h('span', { class: 'node', 'aria-hidden': 'true' }), h('span', { class: 'ut' }, h('span', { class: 'un' }, x.title), h('span', { class: 'ud' }, x.desc)), h('span', { class: 'up' }, strip(u, s, next), h('span', {}, t('ui.home.of', { n: p.done, total: p.total }))), UI.icon('chevron', 'tw flip')), list);
    wire.append(det);
  }
  wire.append(h('div', { class: 'road-end' + (firstOpen < 0 ? ' on' : '') }, h('span', { class: 'lampi', 'aria-hidden': 'true' }), h('p', {}, t(firstOpen < 0 ? 'ui.lessons.endOn' : 'ui.lessons.end')))); root.append(wire);
};

/* ---- Ders ---- */
const run = (k, text, cls, icon, used) => h('div', { class: 'bl ' + cls }, UI.icon(icon), h('p', {}, h('strong', { class: 'run' }, t(k)), ' ', UI.rich(text, used)));
UI.block = function (b, used) {
  switch (b.type) {
    case 'lead': return h('p', { class: 'lead' }, UI.rich(b.text, used));
    case 'h': return h('h2', {}, UI.rich(b.text));
    case 'p': return h('p', {}, UI.rich(b.text, used));
    case 'ul': case 'ol': return h(b.type, {}, b.items.map(x => h('li', {}, UI.rich(x, used))));
    case 'analogy': return run('ui.lesson.analogy', b.text, 'analogy', 'drop', used);
    case 'mistake': return run('ui.lesson.mistake', b.text, 'mistake', 'close', used);
    case 'danger': return run('ui.lesson.danger', b.text, 'danger', 'warn');
    case 'remember': return h('div', { class: 'bl remember' }, UI.icon('bulb'), h('div', {}, h('p', {}, h('strong', { class: 'run' }, t('ui.lesson.remember'))), h('ul', {}, b.items.map(x => h('li', {}, UI.rich(x, used))))));
    case 'formula': return h('div', { class: 'formula' }, h('p', { class: 'fx' }, UI.rich(b.formula)), b.note && h('p', { class: 'fn' }, UI.rich(b.note, used)));
    case 'table': return h('div', { class: 'tw-box', tabindex: '0', role: 'region', 'aria-label': t('ui.lesson.table') }, h('table', {}, h('thead', {}, h('tr', {}, b.rows[0].map(c => h('th', { scope: 'col' }, UI.rich(c))))), h('tbody', {}, b.rows.slice(1).map(r => h('tr', {}, r.map(c => h('td', {}, UI.rich(c, used))))))));
    case 'code': return h('div', { class: 'code' }, h('pre', { tabindex: '0' }, h('code', { dir: 'ltr' }, b.text)), UI.icb(t('ui.lesson.copy'), 'copy', () => navigator.clipboard.writeText(b.text).then(() => UI.toast(t('ui.lesson.copied')), () => UI.toast(t('ui.lesson.copyBad'), 'bad'))));
    case 'example': return example(b, used);
    case 'sim': return UI.simEmbed(b.id, { simple: UI.simpleSims });
    case 'widget': return UI.widget(b.id);
    case 'tool': return Calc.get(b.id) ? goto('#/tool/' + b.id, 'tools', t('tools.' + b.id + '.name'), t('tools.' + b.id + '.desc')) : null;
    case 'task': return UI.taskById(b.id) ? goto('#/task/' + b.id, 'tasks', t('ui.lesson.tryTask', { name: t('circuits.task.' + b.id + '.title') }), t('circuits.task.' + b.id + '.desc')) : null;
  }
  return null;
};
const goto = (href, icon, a, b) => h('a', { class: 'goto', href }, UI.icon(icon), h('span', {}, h('strong', {}, a), h('span', {}, b)), UI.icon('chevron', 'flip'));
function example(b, used) {
  const all = [...b.steps.map((s, i) => h('li', {}, UI.rich(s, used))), ...(b.answer ? [h('li', { class: 'ans' }, h('strong', {}, t('ui.lesson.answer')), ' ', UI.rich(b.answer))] : [])], list = h('ol', { class: 'ex-s' }); let i = 0;
  const step = () => { if (i < all.length) list.append(all[i++]); if (i >= all.length) acts.remove(); else nx.lastChild.textContent = t(i < all.length - 1 || !b.answer ? 'ui.lesson.step' : 'ui.lesson.showAns'); };
  const nx = UI.btn(t(all.length > 1 ? 'ui.lesson.firstStep' : 'ui.lesson.showAns'), 'chevron', () => { step(); UI.say(all[i - 1].textContent); if (i >= all.length) { list.tabIndex = -1; list.focus({ preventScroll: true }); } }), acts = h('div', { class: 'acts' }, nx, UI.btn(t('ui.lesson.allSteps'), null, () => { while (i < all.length) step(); list.tabIndex = -1; list.focus({ preventScroll: true }); }, 'quiet'));
  return h('section', { class: 'ex' }, h('p', { class: 'ex-q' }, h('strong', { class: 'run' }, t('ui.lesson.example')), ' ', UI.rich(b.question, used)), list, acts);
}

/* Sesli okuma: yalnızca bu dilde bir ses varsa */
function reader(d) {
  const syn = window.speechSynthesis; if (!syn) return null; const box = h('span', { class: 'reader' }); let on = false, btn;
  const voice = () => syn.getVoices().find(v => v.localService && v.lang.toLowerCase().replace('_', '-').split('-')[0] === UI.i18n.lang.split('-')[0]);
  const stop = () => { on = false; syn.cancel(); if (btn) set(); }, set = () => { btn.replaceChildren(UI.icon(on ? 'stop' : 'speaker'), h('span', {}, t(on ? 'ui.lesson.stopRead' : 'ui.lesson.read'))); btn.setAttribute('aria-pressed', String(on)); };
  const start = () => {
    const v = voice(); if (!v) return; const L = [d.title]; for (const b of d.blocks) { if (b.text && b.type !== 'code') L.push(b.text); if (b.items) L.push(...b.items); if (b.type === 'example') L.push(b.question, ...b.steps, b.answer); if (b.type === 'formula') L.push(b.note); }
    on = true; set(); const parts = L.filter(Boolean).map(s => s.replace(/\*\*/g, '')); parts.forEach((s, i) => { const u = new SpeechSynthesisUtterance(s); u.voice = v; u.lang = v.lang; u.rate = .95; if (i === parts.length - 1) u.onend = () => { if (on) stop(); }; syn.speak(u); });
  };
  const draw = () => { if (btn || !voice()) return; btn = h('button', { type: 'button', class: 'btn small', onclick: () => on ? stop() : start() }); set(); box.append(btn); };
  draw(); syn.addEventListener('voiceschanged', draw); return { el: box, end: () => { syn.removeEventListener('voiceschanged', draw); if (on) stop(); } };
}

UI.pages.lesson = async function (root, id) {
  const u = UI.unitOf(id), d = u && await UI.lesson(id); if (!d) return UI.missing(root);
  UI.store.update(s => { s.lastLesson = id; });
  UI.simpleSims = u.level === 'zero';
  const ids = UI.lessonIds(), i = ids.indexOf(id), nid = ids[i + 1], pid = ids[i - 1], used = new Set(), rd = reader(d), art = h('article', { class: 'read', lang: d.lang });
  art.append(h('nav', { class: 'crumb', 'aria-label': t('ui.lesson.where') }, h('a', { href: '#/lessons' }, t('ui.nav.lessons')), UI.icon('chevron', 'flip'), h('span', {}, UI.unitText(u.id).title)),
    h('h1', { tabindex: '-1' }, d.title), h('div', { class: 'meta' }, h('span', {}, UI.icon('clock'), mins(d.minutes)), st().done[id] && h('span', { class: 'good' }, UI.icon('check'), t('ui.lessons.done')), rd && rd.el));
  for (const b of d.blocks) { const e = UI.block(b, used); if (e) art.append(e); }
  const right = [], end = h('div', { class: 'fin' }), nx = nid && await UI.lesson(nid); let got = 0;
  // Kaldığı yer: cevaplanan sorular (c) ve ekrandaki bölüm (b)
  const yer = YARIM.al('kivilcim', id), sec = d.questions.map((q, k) => { const c = yer && Array.isArray(yer.c) ? yer.c[k] : null; return Number.isInteger(c) && c >= 0 && c < q.options.length ? c : null; });
  let bolum = yer && Number.isInteger(yer.b) ? yer.b : 0, bitti = false;
  const yerYaz = () => { if (bitti) return; if (bolum > 2 || sec.some(c => c !== null)) YARIM.koy('kivilcim', id, { b: bolum, c: sec }); else YARIM.sil('kivilcim', id); };
  sec.forEach((c, k) => { if (c !== null) { right[k] = c === d.questions[k].correct; got++; } });
  const finish = () => {
    bitti = true; YARIM.sil('kivilcim', id); const had = !!st().done[id]; UI.store.update(s => Progress.completeLesson(s, id)); UI.refreshNav(); const all = Progress.overall(st(), UI.cur), up = Progress.unitProgress(st(), u);
    end.replaceChildren(h('div', { class: 'fin-b', role: 'status', tabindex: '-1' }, h('span', { class: 'led on big', 'aria-hidden': 'true' }), h('div', {}, h('h2', {}, t(up.done === up.total ? 'ui.lesson.unitDone' : had ? 'ui.lesson.again' : 'ui.lesson.finished')), d.questions.length ? h('p', {}, t('ui.lesson.score', { n: right.filter(Boolean).length, total: d.questions.length })) : null, h('p', { class: 'sub' }, t('ui.home.of', { n: all.done, total: all.total }) + ' ' + t('ui.lessons.lit')),
      h('div', { class: 'acts' }, nx ? h('a', { class: 'btn primary', href: '#/lesson/' + nid }, h('span', {}, t('ui.lesson.nextIs', { title: nx.title })), UI.icon('next', 'flip')) : null, h('a', { class: 'btn', href: '#/lessons' }, t('ui.nav.lessons')))))); end.firstChild.focus({ preventScroll: true }); end.scrollIntoView({ block: 'nearest', behavior: UI.reduced() ? 'auto' : 'smooth' });
  };
  const fb = UI.btn(t('ui.lesson.finish'), 'check', finish, 'primary big'), left = h('p', { class: 'sub' });
  const upd = () => { const n = d.questions.length - got; fb.disabled = n > 0; left.textContent = n > 0 ? t('ui.lesson.left', { n }) : ''; };
  if (d.questions.length) {
    art.append(h('section', { class: 'quizs', 'aria-label': t('ui.lesson.quiz') }, h('h2', {}, t('ui.lesson.quiz')), h('p', { class: 'sub' }, t('ui.lesson.quizText')), d.questions.map((q, k) => UI.quizItem({ q, no: (k + 1) + '.', chosen: sec[k], onAnswer: (ok, i) => { right[k] = ok; got++; sec[k] = i; yerYaz(); UI.answer(id + '#' + k, ok); UI.refreshNav(); upd(); } }))));
  }
  upd(); end.append(left, fb); const pv = pid && await UI.lesson(pid);
  art.append(end, h('nav', { class: 'pn', 'aria-label': t('ui.lesson.around') }, pv ? h('a', { href: '#/lesson/' + pid }, UI.icon('back', 'flip'), h('span', {}, h('small', {}, t('ui.lesson.prev')), pv.title)) : h('span'), nx ? h('a', { class: 'r', href: '#/lesson/' + nid }, h('span', {}, h('small', {}, t('ui.lesson.next')), nx.title), UI.icon('next', 'flip')) : h('span')));
  root.append(art);
  const main = document.getElementById('main'), parca = [...art.children]; let z = 0;
  const kaydir = () => { if (!z) z = setTimeout(() => { z = 0; if (!art.isConnected) return; const ust = main.getBoundingClientRect().top + 60; bolum = Math.max(0, parca.findIndex(e => e.getBoundingClientRect().bottom > ust)); yerYaz(); }, 300); };
  const bas = setTimeout(() => { // sayfa yerleştikten sonra
    if (!art.isConnected) return; const hedef = parca[Math.min(bolum, parca.length - 1)];
    if (yer && hedef && (bolum > 2 || got)) {
      const tr = UI.i18n.lang === 'tr', soru = art.querySelectorAll('.quizs .quiz')[sec.indexOf(null)], once = hedef.classList.contains('quizs') && got && soru ? soru : hedef;
      const im = h('div', { class: 'bl', role: 'status', style: 'display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-block:12px' }, h('strong', {}, tr ? 'Burada kalmıştın.' : 'You left off here.'), UI.btn(tr ? 'Baştan başla' : 'Start over', 'review', () => { bitti = true; YARIM.sil('kivilcim', id); UI.route().then(() => { main.scrollTop = 0; }); }));
      once.before(im); im.scrollIntoView({ block: 'start' });
    }
    main.addEventListener('scroll', kaydir, { passive: true });
  }, 80);
  return () => { clearTimeout(bas); clearTimeout(z); main.removeEventListener('scroll', kaydir); if (rd) rd.end(); };
};

/* ---- Sınavlar ---- */
let exam = null;
UI.dropExam = () => { exam = null; }; // kayıt silinince ya da yedekle değişince yarım sınav da biter
const scopeName = s => s === 'all' ? t('ui.exams.all') : s === 'done' ? t('ui.exams.doneShort') : UI.unitText(s).title;
// Sınavın hazır gelen konusu: en son bitirilen dersin, o yoksa en son soru cevaplanan dersin ünitesi. Derse yalnızca bakmak değiştirmez.
UI.examUnit = s => {
  const last = L => L.filter(([id]) => UI.unitOf(id)).sort((a, b) => (a[1] < b[1] ? 1 : -1)).map(([id]) => id)[0], id = last(Object.entries(s.done)) || last(Object.entries(s.quiz).map(([k, q]) => [k.split('#')[0], q.last || '']));
  return id ? UI.unitOf(id) : UI.cur.units[0];
};
UI.pages.exams = async function (root) {
  if (exam) return examRun(root);
  const s = st(), cu = UI.examUnit(s), doneIds = UI.lessonIds().filter(i => s.done[i]); let scope = cu ? cu.id : 'all', n = 10;
  const sel = h('select', { class: 'in', id: 'exs', onchange: () => { scope = sel.value; } }, doneIds.length ? h('option', { value: 'done' }, t('ui.exams.done', { n: doneIds.length })) : null, UI.cur.units.map(u => h('option', { value: u.id, selected: u.id === scope }, UI.unitText(u.id).title)), h('option', { value: 'all' }, t('ui.exams.all'))); sel.value = scope;
  const start = async () => {
    const ids = scope === 'all' ? UI.lessonIds() : scope === 'done' ? doneIds : UI.cur.units.find(u => u.id === scope).lessons, qs = await UI.questions(ids); if (!qs.length) { UI.toast(t('ui.exams.none'), 'bad'); return; }
    const pick = Progress.buildExam(qs.map(q => q.qid), n), by = new Map(qs.map(q => [q.qid, q])); exam = { scope, lang: UI.i18n.lang, i: 0, items: pick.map(k => ({ qid: k, order: UI.shuffle(by.get(k).options.map((_, i) => i)), a: null })) }; UI.route();
  };
  root.append(UI.head(t('ui.nav.exams'), t('ui.exams.sub')), h('section', { class: 'exam-new' }, h('div', { class: 'form' }, h('label', { for: 'exs' }, t('ui.exams.scope')), sel), h('span', { class: 'lab', 'aria-hidden': 'true' }, t('ui.exams.count')), UI.seg(t('ui.exams.count'), [[10, t('ui.exams.q', { n: 10 })], [25, t('ui.exams.q', { n: 25 })]], 10, v => { n = +v; }), UI.btn(t('ui.exams.start'), 'play', start, 'primary big')),
    h('section', {}, h('h2', {}, t('ui.exams.past')), s.exams.length ? h('ul', { class: 'past' }, s.exams.slice().reverse().slice(0, 30).map(e => h('li', {}, h('span', {}, h('strong', {}, scopeName(e.scope)), h('small', {}, Fmt.date(e.at, { dateStyle: 'medium', timeStyle: 'short' }))), UI.bar(e.score, e.total, t('ui.exams.result')), h('b', {}, e.score + ' / ' + e.total)))) : h('p', { class: 'sub' }, t('ui.exams.noPast'))));
};
async function examRun(root) {
  const qs = await Promise.all(exam.items.map(k => UI.question(k.qid))); if (qs.some(q => !q)) { exam = null; return UI.pages.exams(root); }
  const box = h('div', { class: 'read' }), total = exam.items.length; root.append(box);
  const ask = async () => { if (await UI.confirm(t('ui.exams.quit'), t('ui.exams.quitText'), t('ui.exams.quit'), true)) { exam = null; UI.route(); } };
  const draw = focus => {
    const it = exam.items[exam.i], q = qs[exam.i], left = exam.items.filter(k => k.a === null).length;
    box.replaceChildren(h('div', { class: 'ex-h' }, h('h1', { tabindex: '-1' }, scopeName(exam.scope)), UI.btn(t('ui.exams.quit'), 'close', ask, 'small')), h('div', { class: 'prog' }, UI.bar(total - left, total, t('ui.exams.answered')), h('span', {}, t('ui.exams.no', { n: exam.i + 1, total }))),
      UI.quizItem({ q, order: it.order, chosen: it.a, instant: false, onAnswer: (_, i) => { it.a = i; const l = exam.items.filter(k => k.a === null).length; nx.disabled = false; if (last) nx.lastChild.textContent = t(l ? 'ui.exams.next' : 'ui.exams.finish'); } }));
    const last = exam.i === total - 1, ready = !left, nx = UI.btn(t(last && ready ? 'ui.exams.finish' : 'ui.exams.next'), last && ready ? 'check' : null, async () => {
      const l = exam.items.filter(k => k.a === null).length;
      if (last) { if (l) { exam.i = exam.items.findIndex(k => k.a === null); draw(true); return; } result(); } else { exam.i++; draw(true); }
    }, 'primary'); nx.disabled = it.a === null && !(last && left > 1);
    box.append(h('div', { class: 'acts between' }, UI.btn(t('ui.exams.prev'), null, () => { exam.i--; draw(true); }, '', { disabled: exam.i === 0 }), h('span', { class: 'acts' }, it.a === null && !last ? UI.btn(t('ui.exams.skip'), null, () => { exam.i++; draw(true); }, 'quiet') : null, nx)));
    if (focus) { const l = box.querySelector('.opt'); if (l) l.focus({ preventScroll: true }); document.querySelector('main').scrollTop = 0; UI.say(t('ui.exams.no', { n: exam.i + 1, total })); }
  };
  const result = () => {
    const E = exam, score = E.items.filter((k, i) => k.a === qs[i].correct).length; exam = null;
    UI.store.update(s => { E.items.forEach((k, i) => { s = Progress.answer(s, k.qid, k.a === qs[i].correct); }); return Progress.addExam(s, { scope: E.scope, score, total }); }); UI.refreshNav();
    const p = score / total; box.replaceChildren(h('h1', { tabindex: '-1' }, t('ui.exams.result')), h('p', { class: 'score' }, h('b', {}, score + ' / ' + total), ' ', UI.pct(p * 100)), h('p', { class: 'lead' }, t(p >= .85 ? 'ui.exams.great' : p >= .6 ? 'ui.exams.good' : 'ui.exams.more')),
      h('div', { class: 'acts' }, UI.btn(t('ui.exams.again'), 'review', () => UI.route(), 'primary'), score < total ? h('a', { class: 'btn', href: '#/review' }, t('ui.nav.review')) : null), h('h2', {}, t('ui.exams.review')), ...E.items.map((k, i) => h('div', { class: 'rev' }, UI.quizItem({ q: qs[i], no: (i + 1) + '.', order: k.order, chosen: k.a, onAnswer() {} }), h('p', { class: 'src' }, h('a', { href: '#/lesson/' + qs[i].lesson }, t('ui.exams.fromLesson', { title: qs[i].title }))))));
    document.querySelector('main').scrollTop = 0; box.firstChild.focus({ preventScroll: true });
  };
  draw();
}

/* ---- Yanlışlarım ---- */
UI.pages.review = async function (root) {
  const list = st().review.slice(), head = UI.head(t('ui.nav.review'), t('ui.review.sub')); root.append(head); const box = h('div', { class: 'read' }); root.append(box);
  const none = () => box.replaceChildren(UI.empty('check', t('ui.review.none'), t('ui.review.noneText'), h('a', { class: 'btn primary', href: '#/exams' }, t('ui.nav.exams'))));
  const step = async focus => {
    let q = null; while (list.length && !(q = await UI.question(list[0]))) { const bad = list.shift(); UI.store.update(s => { s.review = s.review.filter(x => x !== bad); }); }
    if (!q) { none(); UI.refreshNav(); if (focus) root.querySelector('h1').focus(); return; }
    const nx = h('div', { class: 'acts' }); const left = h('p', { class: 'sub', role: 'status' }, t('ui.review.left', { n: list.length })); box.replaceChildren(left, UI.quizItem({ q, onAnswer: ok => { UI.answer(q.qid, ok); UI.refreshNav(); list.shift(); if (!ok) list.push(q.qid); left.textContent = t('ui.review.left', { n: list.length }); const b = UI.btn(t(list.length ? 'ui.review.next' : 'ui.review.end'), 'next', () => step(true), 'primary'); nx.append(b); b.focus({ preventScroll: true }); } }), nx, h('p', { class: 'src' }, h('a', { href: '#/lesson/' + q.lesson }, t('ui.exams.fromLesson', { title: q.title }))));
    if (focus) { const o = box.querySelector('.opt'); if (o) o.focus({ preventScroll: true }); }
  };
  await step(false);
};
})();
