// Kullanıcı durumu: şema, doğrulama, sürüm geçişi, kayıt. DOM kullanmaz; saklama yeri adapter ile verilir.
// adapter: { read(): Promise<string|null>, write(text): Promise<void> }. write çağrıları beklenmeden art arda yapılabilir;
// adapter çağrı sırasını korumalıdır (son çağrı kazanır). Böylece pencere hemen kapansa da son değişiklik yola çıkmış olur.
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.Store = make();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const VERSION = 2;
  const LIMITS = { text: 8e6, ids: 5000, exams: 200, days: 3660, circuits: 60, circuitChars: 60000, circuitTotal: 3e6, name: 80, projects: 200, steps: 100 };
  // Eski sürüm -> bir sonraki sürüm. Şema değişince VERSION artar ve buraya bir adım eklenir.
  // v2: proje adımları tasks['project.<id>.<adım>'] yerine projects[id] = [adım, ...] (taşıma sanitize içinde yapılır)
  const MIGRATIONS = { 0: s => ({ ...s, v: 1 }), 1: s => ({ ...s, v: 2 }) };
  const STEP_KEY = /^project\.([A-Za-z0-9_-]{1,48})\.(\d{1,2})$/;

  const BAD = new Set(['__proto__', 'constructor', 'prototype']);
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const isId = x => typeof x === 'string' && /^[A-Za-z0-9_.-]{1,64}$/.test(x) && !BAD.has(x);
  const isQid = x => typeof x === 'string' && /^[A-Za-z0-9_.-]{1,64}#\d{1,3}$/.test(x);
  const arr = x => (Array.isArray(x) ? x : []);
  const int = (x, max) => (Number.isFinite(x) ? Math.min(max, Math.max(0, Math.round(x))) : 0);

  function iso(x) {
    if (typeof x !== 'string' || x.length > 40 || !/^\d{4}-\d\d-\d\d/.test(x)) return null;
    const d = new Date(x);
    return isNaN(d) ? null : d.toISOString();
  }
  function isDay(x) {
    if (typeof x !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(x)) return false;
    const d = new Date(x + 'T00:00:00Z');
    return !isNaN(d) && d.toISOString().slice(0, 10) === x;
  }
  function map(src, okKey, value) {
    const out = {};
    let n = 0;
    if (isObj(src)) for (const k of Object.keys(src)) {
      if (n >= LIMITS.ids) break;
      const v = okKey(k) ? value(src[k]) : null;
      if (v !== null) { out[k] = v; n++; }
    }
    return out;
  }
  // Devre verisi: yalnızca düz JSON, sınırlı derinlik
  function plain(x, depth = 0) {
    if (x === null || typeof x === 'boolean' || typeof x === 'string') return x;
    if (typeof x === 'number') return Number.isFinite(x) ? x : 0;
    if (typeof x !== 'object' || depth > 8) return null;
    if (Array.isArray(x)) return x.map(v => plain(v, depth + 1));
    const out = {};
    for (const k of Object.keys(x)) if (!BAD.has(k)) out[k] = plain(x[k], depth + 1);
    return out;
  }
  function circuits(list) {
    const out = [], seen = new Set();
    let total = 0;
    for (const c of arr(list)) {
      if (out.length >= LIMITS.circuits) break;
      if (!isObj(c) || !isId(c.id) || seen.has(c.id) || c.data === undefined || c.data === null) continue;
      const data = plain(c.data), size = JSON.stringify(data).length;
      if (size > LIMITS.circuitChars || total + size > LIMITS.circuitTotal) continue;
      total += size; seen.add(c.id);
      out.push({ id: c.id, name: String(typeof c.name === 'string' ? c.name : '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, LIMITS.name), data, at: iso(c.at) || new Date().toISOString() }); // tarihsiz gelen devre: alındığı an
    }
    return out;
  }

  // { id: [adım sırası, ...] } sıralı, tekrarsız; eski tasks['project.<id>.<adım>'] anahtarları da buraya taşınır
  function projects(src, tasks) {
    const sets = new Map();
    const add = (id, i) => {
      if (!isId(id) || !Number.isInteger(i) || i < 0 || i >= LIMITS.steps) return;
      if (!sets.has(id)) { if (sets.size >= LIMITS.projects) return; sets.set(id, new Set()); }
      sets.get(id).add(i);
    };
    if (isObj(src)) for (const id of Object.keys(src)) arr(src[id]).forEach(i => add(id, i));
    if (isObj(tasks)) for (const k of Object.keys(tasks)) { const m = STEP_KEY.exec(k); if (m) add(m[1], Number(m[2])); }
    const out = {};
    for (const [id, set] of sets) if (set.size) out[id] = [...set].sort((a, b) => a - b);
    return out;
  }

  const empty = () => ({ v: VERSION, lang: null, theme: 'system', textSize: 1, done: {}, quiz: {}, review: [], tasks: {}, projects: {}, exams: [], days: [], lastLesson: null, circuits: [] });

  // Her türlü girdiden geçerli bir durum üretir; tanımadığı alanları atar.
  function sanitize(s) {
    if (!isObj(s)) return empty();
    return {
      v: VERSION,
      lang: typeof s.lang === 'string' && /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8}){0,2}$/.test(s.lang) ? s.lang : null,
      theme: ['system', 'light', 'dark'].includes(s.theme) ? s.theme : 'system',
      textSize: Number.isFinite(s.textSize) ? Math.min(2, Math.max(0.75, s.textSize)) : 1,
      done: map(s.done, isId, iso),
      quiz: map(s.quiz, isQid, q => (isObj(q) ? { right: int(q.right, 1e6), wrong: int(q.wrong, 1e6), last: iso(q.last) } : null)),
      review: [...new Set(arr(s.review).filter(isQid))].slice(-LIMITS.ids),
      tasks: map(s.tasks, k => isId(k) && !STEP_KEY.test(k), iso),
      projects: projects(s.projects, s.tasks),
      exams: arr(s.exams).filter(e => isObj(e) && isId(e.scope) && Number.isFinite(e.score) && e.total >= 1 && iso(e.at)).slice(-LIMITS.exams)
        .map(e => { const total = int(e.total, 1000); return { scope: e.scope, score: int(e.score, total), total, at: iso(e.at) }; }),
      days: [...new Set(arr(s.days).filter(isDay))].sort().slice(-LIMITS.days),
      lastLesson: isId(s.lastLesson) ? s.lastLesson : null,
      circuits: circuits(s.circuits)
    };
  }

  function migrate(s, steps = MIGRATIONS, target = VERSION) {
    let v = Number.isInteger(s.v) && s.v >= 0 ? s.v : 0;
    for (; v < target; v++) { if (!steps[v]) throw new Error('migration'); s = steps[v](s); }
    return s;
  }

  // Metin -> { state } | { error: 'tooBig' | 'parse' | 'format' | 'newer' }
  function decode(text) {
    if (typeof text !== 'string') return { error: 'parse' };
    if (text.length > LIMITS.text) return { error: 'tooBig' };
    let raw;
    try { raw = JSON.parse(text.replace(/^\ufeff/, '')); } catch { return { error: 'parse' }; }
    if (!isObj(raw) || !['done', 'quiz', 'tasks', 'circuits', 'exams', 'days'].some(k => Object.prototype.hasOwnProperty.call(raw, k))) return { error: 'format' };
    if (raw.v > VERSION) return { error: 'newer', state: sanitize(raw) };
    try { return { state: sanitize(migrate(raw)), raw }; } catch { return { error: 'format' }; }
  }

  function create(adapter, { onError } = {}) {
    let state = empty(), dirty = false, scheduled = false, last = Promise.resolve(true), error = null;

    function send() {
      scheduled = false;
      if (!dirty) return last;
      dirty = false;
      let p;
      try { p = Promise.resolve(adapter.write(JSON.stringify(state))); } catch (e) { p = Promise.reject(e); }
      last = p.then(() => { error = null; return true; }, e => { dirty = true; error = e; if (onError) onError(e); return false; });
      return last;
    }
    function touch() { // aynı andaki değişiklikler tek yazmada birleşir, ama yazma aynı olay içinde yola çıkar
      dirty = true;
      if (!scheduled) { scheduled = true; queueMicrotask(send); }
    }
    return {
      async load() {
        let text = null;
        try { text = await adapter.read(); } catch (e) { error = e; if (onError) onError(e); }
        // Daha yeni sürümün dosyası da okunabildiği kadar okunur
        state = (typeof text === 'string' && decode(text).state) || empty();
        return state;
      },
      get: () => state,
      // fn taslağı değiştirebilir ya da yeni durum döndürebilir; hata atarsa durum değişmez
      update(fn) {
        const draft = JSON.parse(JSON.stringify(state)), r = fn(draft);
        state = sanitize(isObj(r) ? r : draft);
        touch();
        return state;
      },
      flush: () => send(), // true: diske ulaştı, false: yazılamadı (sonraki flush/update yeniden dener)
      export: () => JSON.stringify({ app: 'kivilcim', exportedAt: new Date().toISOString(), ...state }, null, 1),
      import(text) {
        const r = decode(text);
        if (r.error) return { error: r.error };
        // Yedekte olmayan tercihler (dil, tema, yazı boyu) şimdiki değerinde kalır
        const next = r.state;
        for (const k of ['lang', 'theme', 'textSize']) if (!Object.prototype.hasOwnProperty.call(r.raw, k) || (k === 'lang' && !next.lang)) next[k] = state[k];
        state = next; touch();
        return { ok: true };
      },
      // İlerlemeyi siler; dil ve görünüm tercihleri kalır
      async reset() {
        const { lang, theme, textSize } = state;
        state = { ...empty(), lang, theme, textSize };
        dirty = true;
        await send();
        return state;
      },
      get error() { return error; }
    };
  }
  return { create, empty, sanitize, migrate, decode, VERSION, LIMITS };
});
