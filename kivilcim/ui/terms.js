/* Sözlük terimlerini metinde bulma. Saf işlevler: DOM yok, dile özgü her şey dil dosyasından gelir (ui.term). */
(function (root) {
'use strict';
const esc = s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'), HARD = { '\u00e7': '[\u00e7c]', k: '[k\u011fg]', t: '[td]', p: '[pb]' };
const word = src => '(?<![\\p{L}\\p{N}])(?:' + src + ')(?![\\p{L}\\p{N}])';
/* o: { lang, fold, suffix: izin verilen çekim ekleri, soft: ek alınca son ünsüz yumuşar, skip: hiç bağlanmayacak adlar, avoid: terimin başka anlamda geçtiği kalıplar }
   Terim adı: parantez dışı ve içi ayrı adlardır, virgül eş anlamlıları, " / " tek maddede anlatılan ayrı kavramları ayırır. Büyük harfli kısaltmalar ek almaz, harfi harfine aranır. */
const build = (terms, o) => {
  const skip = new Set(o.skip.map(o.fold)), list = [];
  for (const g of terms) {
    const m = /\(([^)]{2,20})\)/.exec(g.term), names = [...g.term.replace(/\s*\(.*?\)\s*/g, ' ').split(/,| \/ /), m ? m[1] : ''].map(s => s.trim());
    for (const n of names) {
      if (n.length < 2 || skip.has(o.fold(n))) continue;
      const exact = n.length < 3 || n === n.toUpperCase(); let src = esc(exact ? n : n.toLocaleLowerCase(o.lang)); const last = src[src.length - 1];
      if (!exact && o.soft && HARD[last]) src = src.slice(0, -1) + HARD[last];
      list.push({ g, exact, re: new RegExp(word(src + (exact ? '' : o.suffix)), 'gu') });
    }
  }
  return { list, lang: o.lang, avoid: o.avoid ? new RegExp(word(o.avoid), 'gu') : null };
};
// Metindeki bağlantılar: [{ i, n, g }]. used: daha önce bağlanan terimlerin kimlikleri (her terim bir kez bağlanır, bulunanlar eklenir)
const find = (T, text, used) => {
  const low = text.toLocaleLowerCase(T.lang); if (low.length !== text.length) return [];
  const ban = T.avoid ? [...low.matchAll(T.avoid)].map(m => [m.index, m.index + m[0].length]) : [], all = [], out = [];
  for (const q of T.list) for (const m of (q.exact ? text : low).matchAll(q.re)) if (!ban.some(([a, b]) => m.index < b && m.index + m[0].length > a)) all.push({ i: m.index, n: m[0].length, g: q.g });
  all.sort((a, b) => a.i - b.i || b.n - a.n); let end = 0; // önce gelen, aynı yerde uzun olan
  for (const x of all) { // zaten bağlanmış terim de yerini tutar: "circuit breaker" içindeki "circuit" ayrıca bağlanmaz
    if (x.i < end) continue; end = x.i + x.n; if (!used.has(x.g.id)) { used.add(x.g.id); out.push(x); }
  }
  return out;
};
const api = { build, find };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Terms = api;
})(globalThis);
