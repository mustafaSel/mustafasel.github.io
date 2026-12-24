'use strict';
// Nota adları, Türkçe Q klavye düzenleri, akorlar ve gamlar
const TR = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
const EN = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const pc = m => ((m % 12) + 12) % 12;
const isBlack = m => [1, 3, 6, 8, 10].includes(pc(m));
const noteName = (m, style) => (style === 'harf' ? EN : TR)[pc(m)];

// Eşleme tuşun fiziksel konumuna (event.code) göredir; Windows dil ayarı değişse de bozulmaz.
const LAYOUTS = {
  kolay: {
    lo: 60, hi: 79,
    map: { KeyA: 60, KeyW: 61, KeyS: 62, KeyE: 63, KeyD: 64, KeyF: 65, KeyT: 66, KeyG: 67, KeyY: 68, KeyH: 69, KeyU: 70, KeyJ: 71, KeyK: 72, KeyO: 73, KeyL: 74, KeyP: 75, Semicolon: 76, Quote: 77, BracketRight: 78, Backslash: 79 }
  },
  genis: {
    lo: 48, hi: 79,
    map: {
      KeyZ: 48, KeyS: 49, KeyX: 50, KeyD: 51, KeyC: 52, KeyV: 53, KeyG: 54, KeyB: 55, KeyH: 56, KeyN: 57, KeyJ: 58, KeyM: 59, Comma: 60, KeyL: 61, Period: 62, Semicolon: 63, Slash: 64,
      KeyQ: 60, Digit2: 61, KeyW: 62, Digit3: 63, KeyE: 64, KeyR: 65, Digit5: 66, KeyT: 67, Digit6: 68, KeyY: 69, Digit7: 70, KeyU: 71, KeyI: 72, Digit9: 73, KeyO: 74, Digit0: 75, KeyP: 76, BracketLeft: 77, Equal: 78, BracketRight: 79
    }
  }
};
const Q_ROWS = [
  { off: 0, keys: [['Backquote', '"'], ['Digit1', '1'], ['Digit2', '2'], ['Digit3', '3'], ['Digit4', '4'], ['Digit5', '5'], ['Digit6', '6'], ['Digit7', '7'], ['Digit8', '8'], ['Digit9', '9'], ['Digit0', '0'], ['Minus', '*'], ['Equal', '-']] },
  { off: 1.5, keys: [['KeyQ', 'Q'], ['KeyW', 'W'], ['KeyE', 'E'], ['KeyR', 'R'], ['KeyT', 'T'], ['KeyY', 'Y'], ['KeyU', 'U'], ['KeyI', 'I'], ['KeyO', 'O'], ['KeyP', 'P'], ['BracketLeft', 'Ğ'], ['BracketRight', 'Ü']] },
  { off: 1.75, keys: [['KeyA', 'A'], ['KeyS', 'S'], ['KeyD', 'D'], ['KeyF', 'F'], ['KeyG', 'G'], ['KeyH', 'H'], ['KeyJ', 'J'], ['KeyK', 'K'], ['KeyL', 'L'], ['Semicolon', 'Ş'], ['Quote', 'İ'], ['Backslash', ',']] },
  { off: 1.25, keys: [['IntlBackslash', '<'], ['KeyZ', 'Z'], ['KeyX', 'X'], ['KeyC', 'C'], ['KeyV', 'V'], ['KeyB', 'B'], ['KeyN', 'N'], ['KeyM', 'M'], ['Comma', 'Ö'], ['Period', 'Ç'], ['Slash', '.']] }
];
const KEY_LABEL = Object.fromEntries(Q_ROWS.flatMap(r => r.keys));
const FINGERS = {
  'sol el serçe': 'KeyA KeyQ KeyZ Digit1', 'sol el yüzük': 'KeyS KeyW KeyX Digit2', 'sol el orta': 'KeyD KeyE KeyC Digit3',
  'sol el işaret': 'KeyF KeyG KeyR KeyT KeyV KeyB Digit4 Digit5', 'sağ el işaret': 'KeyH KeyJ KeyY KeyU KeyN KeyM Digit6 Digit7',
  'sağ el orta': 'KeyK KeyI Comma Digit8', 'sağ el yüzük': 'KeyL KeyO Period Digit9',
  'sağ el serçe': 'Semicolon Quote Backslash KeyP BracketLeft BracketRight Slash Digit0 Minus Equal'
};
const fingerOf = code => Object.keys(FINGERS).find(f => FINGERS[f].split(' ').includes(code)) || '';
// Aynı ses iki tuşta varsa üst sıradaki (sonra gelen) kazanır.
const codeFor = (m, layout) => { let c = null; for (const k in LAYOUTS[layout].map) if (LAYOUTS[layout].map[k] === m) c = k; return c; };

const CHORDS = {
  'Majör': [0, 4, 7], 'Minör': [0, 3, 7], 'Dominant 7': [0, 4, 7, 10], 'Majör 7': [0, 4, 7, 11], 'Minör 7': [0, 3, 7, 10],
  'Sus2': [0, 2, 7], 'Sus4': [0, 5, 7], 'Eksik (dim)': [0, 3, 6], 'Artık (aug)': [0, 4, 8]
};
const SCALES = {
  'Majör': [0, 2, 4, 5, 7, 9, 11, 12], 'Doğal minör': [0, 2, 3, 5, 7, 8, 10, 12], 'Armonik minör': [0, 2, 3, 5, 7, 8, 11, 12],
  'Majör pentatonik': [0, 2, 4, 7, 9, 12], 'Minör pentatonik': [0, 3, 5, 7, 10, 12], 'Blues': [0, 3, 5, 6, 7, 10, 12],
  'Hicaz (tampere)': [0, 1, 4, 5, 7, 8, 10, 12], 'Kromatik': [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
};
function detectChord(midis, style) {
  const set = [...new Set(midis.map(pc))];
  if (set.length < 3) return '';
  const bass = pc(Math.min(...midis));
  for (const root of [bass, ...set.filter(x => x !== bass)])
    for (const name in CHORDS) {
      const c = CHORDS[name];
      if (c.length === set.length && c.every(i => set.includes((root + i) % 12)))
        return `${noteName(root, style)} ${name}${root !== bass ? ` (bas: ${noteName(bass, style)})` : ''}`;
    }
  return '';
}

/* Nota yazımı: "do re mi:2 sol5:0.5 do+mi+sol -:1"
   ad + (#/b) + oktav (varsayılan 4) + :süre (vuruş, varsayılan 1); '-' es; '+' aynı anda. */
const PCS = { do: 0, re: 2, mi: 4, fa: 5, sol: 7, la: 9, si: 11, c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
function parseNotes(text) {
  let t = 0; const notes = [];
  for (const tok of text.trim().replace(/[İIı]/g, 'i').toLowerCase().replace(/♯/g, '#').replace(/♭/g, 'b').split(/[\s|]+/).filter(Boolean)) {
    const [head, durS] = tok.split(':');
    const d = durS === undefined ? 1 : Number(durS.replace(',', '.'));
    if (!(d > 0 && d <= 64)) throw new Error(`“${tok}” içindeki süre anlaşılamadı`);
    if (head !== '-') for (const p of head.split('+')) {
      const x = /^(do|re|mi|fa|sol|la|si|[a-g])(#|b)?(\d)?$/.exec(p);
      if (!x) throw new Error(`“${tok}” bir nota olarak anlaşılamadı`);
      notes.push({ t, d, m: 12 * ((x[3] === undefined ? 4 : +x[3]) + 1) + PCS[x[1]] + (x[2] === '#' ? 1 : x[2] === 'b' ? -1 : 0) });
    }
    t += d;
  }
  return { notes, total: t };
}
function parseChords(text, beats) {
  let t = 0; const out = [];
  for (const tok of text.trim().split(/\s+/).filter(Boolean)) {
    const [name, durS] = tok.split(':'); let d = Number(durS || beats);
    if (name === '-') { t += d; continue; }
    const x = /^([A-G])(#|b)?(m)?$/.exec(name);
    if (!x) throw new Error('Akor: ' + tok);
    const root = 48 + pc(PCS[x[1].toLowerCase()] + (x[2] === '#' ? 1 : x[2] === 'b' ? -1 : 0));
    while (d > 0) { const k = Math.min(d, beats); out.push({ t, d: k, root, ms: [root, root + (x[3] ? 3 : 4), root + 7] }); t += k; d -= k; }
  }
  return { chords: out, total: t };
}
function buildSong(s) {
  const r = parseNotes(s.notes), l = s.chords ? parseChords(s.chords, s.beats) : { chords: [], total: 0 };
  return { ...s, right: r.notes, chordList: l.chords, left: l.chords.map(c => ({ t: c.t, d: c.d, m: c.root })), total: Math.max(r.total, l.total), rTotal: r.total, cTotal: l.total };
}
if (typeof module !== 'undefined') module.exports = { LAYOUTS, KEY_LABEL, codeFor, detectChord, parseNotes, buildSong, CHORDS, SCALES, fingerOf };
