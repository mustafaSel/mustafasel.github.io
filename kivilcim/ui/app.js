/* Açılış, kabuk (menü) ve sayfa yönlendirme */
(function () {
'use strict';
const UI = window.UI, { h, t } = UI;
UI.nav = ['home', 'lessons', 'lab', 'tasks', 'tools', 'projects', 'glossary', 'exams', 'review', 'settings'];
const PARENT = { lesson: 'lessons', task: 'tasks', tool: 'tools', project: 'projects' }, BOTTOM = ['home', 'lessons', 'lab', 'tools'];

UI.logo = cls => h('svg', { viewBox: '0 0 32 32', class: 'logo ' + (cls || ''), 'aria-hidden': 'true' }, h('path', { d: 'M2 20h7l3-9 5 16 4-12 2 5h7', class: 'lg-w' }), h('path', { d: 'M21 2l-5 8h4l-2 6 7-9h-4z', class: 'lg-s' }));
UI.go = href => { location.hash = href; };
UI.missing = root => { root.append(UI.empty('help', t('ui.missing.title'), t('ui.missing.text'), h('a', { class: 'btn primary', href: '#/home' }, t('ui.nav.home')))); root.querySelector('h2').tabIndex = -1; };
UI.langChanged = function () { Fmt.setLocale(UI.i18n.lang); const r = document.documentElement; r.lang = UI.i18n.lang; r.dir = UI.i18n.dir; UI.resetTerms(); UI.clearIndex(); const l = document.getElementById('live'); if (l) l.textContent = ''; };

/* Kabuk */
UI.shell = function () {
  const item = k => h('a', { href: '#/' + k, 'data-k': k, title: t('ui.nav.' + k) }, UI.icon(k), h('span', {}, t('ui.nav.' + k)), k === 'review' ? h('b', { class: 'badge', hidden: true }) : null);
  const more = h('button', { type: 'button', class: 'more', 'aria-haspopup': 'dialog', onclick: () => UI.dialog({ title: t('ui.nav.menu'), cls: 'sheet', body: done => { const L = h('nav', { class: 'sheet-n', onclick: e => { if (e.target.closest('a')) done(null); } }, UI.nav.filter(k => !BOTTOM.includes(k)).map(item)); setTimeout(UI.refreshNav); return L; } }) }, UI.icon('menu'), h('span', {}, t('ui.nav.menu')), h('b', { class: 'badge', hidden: true }));
  const find = cls => h('button', { type: 'button', class: cls, onclick: UI.search, 'aria-keyshortcuts': 'Control+K', title: t('ui.search.title') }, UI.icon('search'), h('span', {}, t('ui.search.title')), h('kbd', { 'aria-hidden': 'true' }, 'Ctrl K'));
  document.getElementById('side').replaceChildren(h('a', { class: 'brand', href: '#/home' }, UI.logo(), h('span', {}, t('ui.app'))), find('find'), h('nav', { 'aria-label': t('ui.nav.main') }, UI.nav.map(item)));
  document.getElementById('top').replaceChildren(h('a', { class: 'brand', href: '#/home' }, UI.logo(), h('span', {}, t('ui.app'))), UI.icb(t('ui.search.title'), 'search', UI.search));
  document.getElementById('bottom').replaceChildren(...BOTTOM.map(item), more); document.getElementById('skip').textContent = t('ui.nav.skip'); UI.refreshNav();
};
UI.refreshNav = function () {
  const k = (location.hash.split('/')[1] || 'home'), cur = PARENT[k] || k, n = UI.store.get().review.length;
  document.querySelectorAll('[data-k]').forEach(a => { if (a.dataset.k === cur) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.querySelectorAll('.badge').forEach(b => { b.hidden = !n; b.textContent = n > 99 ? '99+' : n; b.setAttribute('aria-label', t('ui.review.left', { n })); });
  const m = document.querySelector('.more'); if (m) m.classList.toggle('cur', !BOTTOM.includes(cur));
};

/* Yönlendirme: #/sayfa/değer/değer */
let leave = null, turn = 0, shown = ''; const scrolls = new Map();
UI.route = async function () {
  const my = ++turn, main = document.getElementById('main'), hash = location.hash || '#/home', [, p = 'home', a, b] = hash.split('/').map(s => { try { return decodeURIComponent(s); } catch { return s; } });
  if (shown) scrolls.set(shown, main.scrollTop); if (leave) { try { leave(); } catch (e) { console.error(e); } leave = null; }
  const first = !UI.store.get().lang, page = first ? UI.pages.welcome : Object.prototype.hasOwnProperty.call(UI.pages, p) && p !== 'welcome' ? UI.pages[p] : null; document.body.classList.toggle('first', first);
  const root = h('div', { class: 'page p-' + (first ? 'welcome' : p) }); let end = null; document.querySelectorAll('.pop').forEach(e => e.remove());
  try { end = page ? await page(root, a, b) : UI.missing(root); } catch (e) { console.error(e); root.replaceChildren(UI.empty('warn', t('ui.crash.title'), t('ui.crash.text'), UI.btn(t('ui.crash.again'), 'review', () => UI.route(), 'primary'))); }
  if (my !== turn) { if (typeof end === 'function') end(); return; }
  leave = typeof end === 'function' ? end : null; main.replaceChildren(root); main.classList.toggle('full', root.classList.contains('full')); UI.refreshNav();
  const h1 = root.querySelector('h1'); document.title = (h1 ? h1.textContent + ' · ' : '') + t('ui.app');
  const same = shown === hash; shown = hash; main.scrollTop = same || (scrolls.has(hash) && /^#\/(lessons|glossary|tools|projects|tasks|home)$/.test(hash)) ? scrolls.get(hash) || 0 : 0;
  if (UI.booted && h1 && !a) h1.focus({ preventScroll: true }); else if (UI.booted && h1 && p !== 'glossary') h1.focus({ preventScroll: true });
  if (p === 'lessons' && !same && !scrolls.has(hash)) { const c = root.querySelector('.road li.cur'); if (c && c.offsetTop > main.clientHeight) c.scrollIntoView({ block: 'center' }); }
  UI.booted = true;
};

/* Açılış */
async function boot() {
  const nat = window.kivilcim, KEY = 'kivilcim';
  const adapter = nat ? { read: () => nat.read(), write: s => nat.write(s) } : { read: async () => localStorage.getItem(KEY), write: async s => localStorage.setItem(KEY, s) };
  UI.i18n = I18n.create({ load: UI.fetchJson, fallbacks: ['en', 'tr'] });
  let told = false; UI.store = Store.create(adapter, { onError: e => { console.error(e); if (!told && UI.i18n.lang) { told = true; UI.toast(t('ui.crash.save'), 'bad'); } } });
  const s = await UI.store.load(); UI.applyTheme(); await UI.i18n.setLang(s.lang || (nat && nat.systemLang) || navigator.language || 'tr'); UI.langChanged();
  UI.cur = await UI.fetchJson('core/curriculum.json') || { units: [] }; UI.shell();
  window.addEventListener('hashchange', () => UI.route()); window.addEventListener('beforeunload', () => { UI.store.flush(); });
  document.getElementById('skip').addEventListener('click', e => { e.preventDefault(); const q = document.querySelector('main h1'); if (q) q.focus(); });
  addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (UI.store.get().lang) UI.search(); } });
  await UI.route(); document.body.classList.add('ready');
}
boot();
})();
