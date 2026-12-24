// Dile göre sayı biçimi ve esnek sayı girişi. DOM kullanmaz.
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.Fmt = make();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const PREFIX = { p: 1e-12, n: 1e-9, u: 1e-6, m: 1e-3, k: 1e3, M: 1e6, G: 1e9, T: 1e12 };
  const STEPS = [[1e12, 'T'], [1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']];
  // Önüne SI eki gelmeyen birimler
  const PLAIN = new Set(['%', '°', '°C', '°F', 'K', 'dB', 'dBm', 'mm', 'mm²', 'cm', 'km', 'kg', 'min', 'h', 'rpm', 'x', '×']);
  const UNIT = /(?:Ω|\u2126|ohm|volt|amper|amp|hz|var|va|wh|ah|°c|v|a|f|h|w|s|%)$/i;
  const cache = new Map();
  let locale = 'tr', group = '.', decimal = ',';

  function nf(opt) {
    const key = locale + JSON.stringify(opt);
    if (!cache.has(key)) cache.set(key, new Intl.NumberFormat(locale, { numberingSystem: 'latn', ...opt }));
    return cache.get(key);
  }

  function setLocale(code) {
    try { new Intl.NumberFormat(code); locale = code; } catch { locale = 'en'; }
    const parts = nf({ useGrouping: true }).formatToParts(1234567.5);
    group = (parts.find(p => p.type === 'group') || { value: '' }).value;
    decimal = (parts.find(p => p.type === 'decimal') || { value: '.' }).value;
    return locale;
  }

  const special = x => (x === Infinity ? '∞' : x === -Infinity ? '-∞' : '–');

  function num(x, maxFrac = 2) {
    if (typeof x !== 'number' || !isFinite(x)) return special(x);
    const f = Math.min(20, Math.max(0, maxFrac | 0));
    if (Math.abs(x) < 0.5 * 10 ** -f) x = 0; // "-0" yazma
    return nf({ maximumFractionDigits: f, useGrouping: 'min2' }).format(x);
  }

  const sig = (x, d) => nf({ maximumSignificantDigits: d, useGrouping: 'min2' }).format(x);

  function si(x, unit = '', digits = 3) {
    if (typeof x !== 'number' || !isFinite(x)) return (special(x) + ' ' + unit).trim();
    const d = Math.min(15, Math.max(1, digits | 0));
    if (Math.abs(x) < 1e-15) return ('0 ' + unit).trim();
    if (PLAIN.has(unit)) return sig(x, d) + ' ' + unit;
    const r = Number(x.toPrecision(d)); // 999,96 -> 1,00 k
    const [m, p] = STEPS.find(s => Math.abs(r) >= s[0] * (1 - 1e-12)) || STEPS[STEPS.length - 1];
    return (sig(r / m, d) + ' ' + p + unit).trim();
  }

  // Rakam ve ayraçlardan oluşan metin -> sayı. plain: SI eki yok, "1.000" gibi yazımlarda binlik ayraç kuralı işler.
  function digits(s, plain) {
    s = s.replace(/(\d)[\s\u00a0\u202f'’](?=\d{3}(?!\d))/g, '$1');
    if (!/^[\d.,]*\d[\d.,]*$/.test(s)) return NaN;
    const grouped = (t, g) => new RegExp('^\\d{1,3}(?:\\' + g + '\\d{3})+$').test(t);
    const dots = s.split('.').length - 1, commas = s.split(',').length - 1;
    let dec = '';
    if (dots && commas) dec = s.lastIndexOf('.') > s.lastIndexOf(',') ? '.' : ',';
    else if (dots + commas === 1) {
      const c = dots ? '.' : ',';
      dec = plain && c === group && grouped(s, c) && s[0] !== '0' ? '' : c;
    }
    const i = dec ? s.lastIndexOf(dec) : -1;
    let int = i < 0 ? s : s.slice(0, i);
    const frac = i < 0 ? '' : s.slice(i + 1);
    const g = int.includes('.') ? '.' : int.includes(',') ? ',' : '';
    if (g) {
      if (g === dec || !grouped(int, g)) return NaN;
      int = int.split(g).join('');
    }
    return Number((int || '0') + '.' + (frac || '0'));
  }

  function parse(text) {
    if (typeof text === 'number') return isFinite(text) ? text : NaN;
    if (typeof text !== 'string' || text.length > 64) return NaN;
    let s = text.trim()
      .replace(/[\u0660-\u0669]/g, c => c.charCodeAt(0) - 0x660).replace(/[\u06f0-\u06f9]/g, c => c.charCodeAt(0) - 0x6f0)
      .replace(/\u066b/g, '.').replace(/\u066c/g, '')
      .replace(/[−–]/g, '-').replace(/[µμ]/g, 'u').replace(/meg/i, 'M').replace(/mhz$/, 'MHz');
    let sign = 1;
    if (/^[+-]/.test(s)) { if (s[0] === '-') sign = -1; s = s.slice(1).trim(); }
    s = s.replace(UNIT, '').trim();
    let m = /^(\d+)\s*([pnumkKMGTR])\s*(\d+)$/.exec(s); // 4k7, 4R7
    if (m) return sign * Number((Number(m[1] + '.' + m[3]) * (m[2] === 'R' ? 1 : PREFIX[m[2]] || 1e3)).toPrecision(15));
    m = /^([\d.,\s\u00a0\u202f'’]+?)(?:e([+-]?\d{1,3}))?\s*([pnumkKMGTR])?$/i.exec(s);
    if (!m) return NaN;
    let p = m[3];
    if (p && !(p in PREFIX)) p = { K: 'k', R: 'R', r: 'R', g: 'G', N: 'n', U: 'u', P: 'p' }[p];
    if (m[3] && !p) return NaN;
    const v = digits(m[1].trim(), !p && !m[2]);
    const r = v * 10 ** Number(m[2] || 0) * (p && p !== 'R' ? PREFIX[p] : 1);
    return isFinite(r) ? sign * Number(r.toPrecision(15)) || 0 : NaN;
  }

  // Arama anahtarı: büyük/küçük harf, İ/I/ı/i ve aksan farkını yok sayar ("ISI", "ısı", "isi" eşleşir).
  const fold = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0131/g, 'i');
  const upper = s => String(s).toLocaleUpperCase(locale);
  function date(iso, opt = { dateStyle: 'medium' }) {
    const d = new Date(iso);
    return isNaN(d) ? '–' : new Intl.DateTimeFormat(locale, opt).format(d);
  }

  setLocale('tr');
  return { setLocale, num, si, parse, fold, upper, date, get locale() { return locale; }, get decimal() { return decimal; } };
});
