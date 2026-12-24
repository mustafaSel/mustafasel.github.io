// Dil sistemi. Metinler app/locales/<dil>/<ad alanı>.json dosyalarından gelir; DOM kullanmaz.
// load(path) uygulama köküne göre yol alır: 'locales/index.json', 'locales/tr/ui.json'. Dosya yoksa null döner.
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.I18n = make();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const NAMESPACES = ['ui', 'parts', 'circuits', 'tools', 'widgets', 'curriculum', 'glossary', 'projects'];
  const PLURAL = new Set(['zero', 'one', 'two', 'few', 'many', 'other']);
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const isPlural = x => isObj(x) && typeof x.other === 'string' && Object.keys(x).every(k => PLURAL.has(k));
  const isBad = k => k === '__proto__' || k === 'constructor' || k === 'prototype';

  // a öncelikli; eksikler b'den tamamlanır. Kimlikli listeler ({id}) öge öge birleşir, çoğul nesneleri bölünmez.
  function merge(a, b) {
    if (a === undefined || a === null || a === '') return b;
    if (b === undefined || b === null) return a;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (!b.every(x => isObj(x) && x.id) || !a.every(x => isObj(x) && x.id)) return a;
      const mine = new Set(a.map(x => x.id)), other = new Map(b.map(x => [x.id, x]));
      return a.map(x => merge(x, other.get(x.id))).concat(b.filter(x => !mine.has(x.id)));
    }
    if (!isObj(a) || !isObj(b) || isPlural(a) || isPlural(b)) return a;
    const out = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) if (!isBad(k)) out[k] = merge(has(a, k) ? a[k] : undefined, has(b, k) ? b[k] : undefined);
    return out;
  }

  function create({ load, fallbacks = ['en', 'tr'], namespaces = NAMESPACES }) {
    const files = new Map();
    let languages = [], lang = '', dir = 'ltr', chain = [], data = {}, turn = 0, plural = null, number = null;

    const get = async path => {
      if (!files.has(path)) {
        const p = Promise.resolve().then(() => load(path)).then(x => (isObj(x) ? x : null), () => null);
        files.set(path, p);
        if (!(await p)) files.delete(path); // geçici hata olduysa sonra yeniden denensin
        return p;
      }
      return files.get(path);
    };

    // 'en-US' -> 'en'; bilinmeyen dil -> ilk yedek
    function match(code) {
      const c = String(code || '').toLowerCase(), codes = languages.map(l => l.code);
      return codes.find(x => x.toLowerCase() === c) || codes.find(x => x.toLowerCase() === c.split(/[-_]/)[0]) ||
        fallbacks.find(f => codes.includes(f)) || codes[0] || fallbacks[0];
    }

    async function setLang(code) {
      const my = ++turn;
      const index = await get('locales/index.json');
      if (index && Array.isArray(index.languages)) languages = index.languages.filter(l => isObj(l) && typeof l.code === 'string');
      const next = match(code), list = [...new Set([next, ...fallbacks])];
      const loaded = await Promise.all(namespaces.map(n => Promise.all(list.map(l => get(`locales/${l}/${n}.json`)))));
      if (my !== turn) return lang; // bu sırada başka dil seçildi
      data = {};
      namespaces.forEach((n, i) => { data[n] = loaded[i].reduce((a, b) => merge(a, b), undefined) || {}; });
      lang = next; chain = list;
      dir = (languages.find(l => l.code === next) || {}).dir === 'rtl' ? 'rtl' : 'ltr';
      try { plural = new Intl.PluralRules(lang); number = new Intl.NumberFormat(lang, { numberingSystem: 'latn', useGrouping: 'min2' }); } catch { plural = number = null; }
      return lang;
    }

    function raw(key) {
      let v = data;
      for (const k of String(key).split('.')) { if (v === null || typeof v !== 'object' || !has(v, k)) return undefined; v = v[k]; }
      return v;
    }

    function t(key, params) {
      let v = raw(key);
      if (isPlural(v)) {
        const c = params && typeof params.n === 'number' && plural ? plural.select(params.n) : 'other';
        v = has(v, c) ? v[c] : v.other;
      }
      if (typeof v !== 'string') return String(key);
      return params ? v.replace(/\{(\w+)\}/g, (m, k) => (!has(params, k) ? m : typeof params[k] === 'number' && number ? number.format(params[k]) : String(params[k]))) : v;
    }

    return {
      setLang, t, match, has: key => raw(key) !== undefined, ns: name => (has(data, name) ? data[name] : {}),
      get lang() { return lang; }, get dir() { return dir; }, get languages() { return languages; },
      get chain() { return chain; } // ders dosyası ararken denenecek diller, sırayla
    };
  }
  return { create, NAMESPACES, merge, isPlural };
});
