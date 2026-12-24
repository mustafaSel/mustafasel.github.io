'use strict';
// Ekranlar
const btn = (t, fn, c = '') => h('button', { class: 'btn ' + c, onclick: fn }, t);
const allLessons = LESSONS.filter(l => l.id);
const allSongs = () => [...SONGS, ...db.custom];
const groupsOf = text => { const m = new Map(); for (const n of parseNotes(text).notes) { if (!m.has(n.t)) m.set(n.t, []); m.get(n.t).push(n.m); } return [...m.values()]; };

/* Porte çizimi (sol anahtarı) */
function staff(ms) {
  const NS = 'http://www.w3.org/2000/svg', W = 110 + ms.length * 58, svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} 150`); svg.setAttribute('width', W); svg.setAttribute('height', 150); svg.setAttribute('class', 'staff'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Porte üzerinde nota');
  const add = (n, a, txt) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (txt) e.textContent = txt; svg.append(e); };
  const base = 108, gap = 14, line = (x1, x2, y) => add('line', { x1, x2, y1: y, y2: y, stroke: 'currentColor', 'stroke-width': 1.3 });
  for (let i = 0; i < 5; i++) line(4, W - 4, base - i * gap);
  add('text', { x: 10, y: base + 1, 'font-size': 74, 'font-family': '"Segoe UI Symbol","Noto Music",serif', fill: 'currentColor' }, '\u{1D11E}');
  ms.forEach((m, i) => {
    const deg = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6][pc(m)] + 7 * (Math.floor(m / 12) - 5) - 2; // alt çizgi Mi = 0
    const x = 100 + i * 58, y = base - deg * gap / 2, up = deg < 4;
    for (let d = -2; d >= deg; d -= 2) line(x - 15, x + 15, base - d * gap / 2);
    for (let d = 10; d <= deg; d += 2) line(x - 15, x + 15, base - d * gap / 2);
    if (isBlack(m)) add('text', { x: x - 27, y: y + 7, 'font-size': 23, 'font-family': '"Segoe UI Symbol"', fill: 'currentColor' }, '♯');
    add('ellipse', { cx: x, cy: y, rx: 8.6, ry: 6.3, transform: `rotate(-18 ${x} ${y})`, fill: 'currentColor' });
    const sx = up ? x + 7.7 : x - 7.7; add('line', { x1: sx, x2: sx, y1: y, y2: up ? y - 44 : y + 44, stroke: 'currentColor', 'stroke-width': 1.6 });
  });
  return svg;
}

/* Sırayla çalma alıştırması: dersler ve gamlar kullanır */
function sequence(groups, done) {
  let i = 0, got = new Set(), times = new Map();
  const tip = h('p', { class: 'mute', style: { fontSize: '15px', minHeight: '24px' } });
  const chips = groups.map(g => h('div', { class: 'chip' }));
  const label = () => groups.forEach((g, k) => chips[k].replaceChildren(h('b', {}, g.map(m => Piano.key(m) || nm(m)).join(' ')), h('small', {}, g.map(nm).join(' '))));
  function paint() {
    chips.forEach((c, k) => { c.classList.toggle('ok', k < i); c.classList.toggle('cur', k === i); });
    const g = groups[i];
    Piano.hint(g ? g.filter(m => !got.has(m)).map(m => ({ m })) : []);
    tip.textContent = !g ? 'Tamamladın.' : g.length === 1 ? `${Piano.key(g[0])} tuşu, ${fingerOf(Piano.code(g[0]))} parmağı` : 'Hepsine birlikte bas.';
  }
  return {
    el: h('div', { style: { display: 'grid', gap: '12px' } }, h('div', { class: 'chips' }, chips), tip),
    start() { i = 0; got.clear(); label(); paint(); },
    relabel() { label(); paint(); },
    get done() { return i >= groups.length; },
    noteOn(m) {
      const g = groups[i]; if (!g) return;
      if (!g.includes(m)) { Piano.flash(m, 'bad', 220); tip.textContent = `${nm(m)} çaldın. Sıradaki: ${g.map(x => `${Piano.key(x)} (${nm(x)})`).join(' + ')}`; return; }
      // Akorda notalar 1,2 sn içinde basılmalı; bazı klavyeler üç tuşu aynı anda iletemez.
      const now = Date.now(); times.set(m, now); got = new Set(g.filter(x => now - (times.get(x) || 0) < 1200));
      if (got.size === g.length) { i++; got = new Set(); times.clear(); paint(); if (i === groups.length) done?.(); } else paint();
    }
  };
}

/* ---- Ana sayfa ---- */
VIEWS.ana = () => {
  const next = allLessons.find(l => !db.lessons[l.id]), doneN = allLessons.filter(l => db.lessons[l.id]).length, st = streak(), goal = S().goal * 60;
  const card = next
    ? h('div', { class: 'panel next' }, h('div', {}, h('div', { class: 'small mute' }, doneN ? 'Kaldığın yerden devam et' : 'Buradan başla'), h('h2', {}, next.title), h('div', { class: 'mute' }, `${allLessons.length} dersten ${doneN} tanesi tamamlandı`)), btn(doneN ? 'Derse devam et' : 'İlk derse başla', () => go('ders', { id: next.id }), 'pri'))
    : h('div', { class: 'panel next' }, h('div', {}, h('h2', {}, 'Bütün dersleri bitirdin'), h('div', { class: 'mute' }, 'Şarkılarda üçüncü yıldızları topla.')), btn('Şarkılara git', () => go('sarkilar'), 'pri'));
  const week = [6, 5, 4, 3, 2, 1, 0].map(n => { const d = dayAgo(n), s = db.days[dayKey(d)] || 0; return h('div', { title: `${Math.floor(s / 60)} dakika` }, h('i', { class: s >= goal ? 'met' : '', style: { height: Math.min(100, s / goal * 100) * .76 + '%' } }), d.toLocaleDateString('tr-TR', { weekday: 'short' })); });
  const suggest = allSongs().filter(s => !(db.best[s.id]?.st >= 3)).slice(0, 3);
  return {
    el: page('Bugün ne çalıyoruz?', null, card, h('div', { class: 'home' },
      h('div', {}, h('h2', { style: { marginBottom: '8px' } }, 'Sıradaki şarkılar'), h('div', { class: 'list' }, suggest.map(songRow))),
      h('div', { class: 'panel' }, h('h2', {}, 'Çalışma süren'), h('p', { class: 'mute' }, st > 1 ? `${st} gündür aralıksız çalışıyorsun.` : `Günlük hedefin ${S().goal} dakika.`), h('div', { class: 'week' }, week))))
  };
};

/* ---- Dersler ---- */
VIEWS.dersler = () => {
  const units = [];
  for (const l of LESSONS) l.unit ? units.push({ t: l.unit, ls: [] }) : units.at(-1).ls.push(l);
  return {
    el: page('Dersler', null, h('div', { class: 'lessons' }, units.map(u => h('section', {}, h('h2', {}, u.t), h('div', { class: 'list' }, u.ls.map(l =>
      h('button', { class: 'item', onclick: () => go('ders', { id: l.id }) }, h('b', {}, l.title), h('span', { class: 'small mute' }, `${l.steps.length} adım`), h('span', { class: 'done', style: { minWidth: '88px', textAlign: 'right' } }, db.lessons[l.id] ? 'Tamamlandı' : ''))))))))
  };
};
VIEWS.ders = ({ id, step, played }) => {
  const L = allLessons.find(l => l.id === id), dots = h('div', { class: 'dots' }, L.steps.map(() => h('i'))), stage = h('div', { class: 'stage' }), foot = h('div', { class: 'row' });
  const yer = step === undefined ? YARIM.al('tuse', id)?.i : 0, kaldi = Number.isInteger(yer) && yer > 0 && yer < L.steps.length ? yer : 0;
  let sq = null, i = step || 0;
  const isLast = () => i === L.steps.length - 1;
  function next() {
    if (!isLast()) { i++; played = false; show(); return; }
    db.lessons[L.id] = true; save(); YARIM.sil('tuse', id);
    const n = allLessons[allLessons.indexOf(L) + 1];
    sq = null; Piano.hint([]); [...dots.children].forEach(d => d.classList.add('on'));
    stage.replaceChildren(h('h1', {}, 'Ders tamamlandı'), h('p', { class: 'mute' }, n ? `Sıradaki ders: ${n.title}` : 'Son dersi de bitirdin. Artık istediğin şarkıya geçebilirsin.'));
    const f = n ? () => go('ders', { id: n.id }) : () => go('sarkilar');
    v.enter = f; foot.replaceChildren(btn('Ders listesi', () => go('dersler')), btn(n ? 'Sıradaki ders' : 'Şarkılara git', f, 'pri'));
  }
  function show() {
    const s = L.steps[i]; sq = null; Piano.hint([]);
    if (i) YARIM.koy('tuse', id, { i }); else YARIM.sil('tuse', id);
    [...dots.children].forEach((d, k) => d.classList.toggle('on', k <= i));
    const goOn = btn(isLast() ? 'Dersi bitir' : 'Devam', next, 'pri');
    const back = i > 0 && btn('Önceki', () => { i--; played = false; show(); });
    const body = [h('h1', {}, s.h), h('p', {}, s.p)];
    if (s.staff) body.push(staff(groupsOf(s.staff).flat()));
    v.enter = next;
    let main = goOn;
    if (s.song && !played) {
      const open = () => go('cal', { song: SONGS.find(x => x.id === s.song), mode: s.mode, hand: s.hand, ret: { id, step: i } });
      v.enter = open; main = [btn('Şarkıyı aç', open, 'pri'), h('button', { class: 'link', onclick: next }, 'Atla')];
    } else if (s.play) {
      v.enter = null;
      const skip = h('button', { class: 'link', onclick: next }, 'Atla');
      sq = sequence(groupsOf(s.play), () => { v.enter = next; skip.replaceWith(goOn, h('span', { class: 'small mute' }, 'Enter ile geç')); });
      body.push(sq.el); main = [btn('Dinle', () => demo(groupsOf(s.play))), skip];
    }
    stage.replaceChildren(...body); foot.replaceChildren(...[back, main].flat().filter(Boolean));
    if (sq) sq.start(); else if (s.show) Piano.hint(groupsOf(s.show).flat().map(m => ({ m, left: m < 60 })));
  }
  function sorDevam() { // ders yarıda kalmışsa nereden başlayacağını seçtir
    [...dots.children].forEach((d, k) => d.classList.toggle('on', k <= kaldi));
    const devam = () => { i = kaldi; show(); };
    stage.replaceChildren(h('h1', {}, 'Kaldığın yerden devam et'), h('p', {}, `Bu dersi ${L.steps.length} adımın ${kaldi + 1}. adımında bırakmıştın: ${L.steps[kaldi].h}`));
    v.enter = devam; foot.replaceChildren(btn('Devam et', devam, 'pri'), btn('Baştan başla', () => { i = 0; show(); }));
  }
  const v = {
    el: h('div', { class: 'lesson' }, h('div', { class: 'row', style: { justifyContent: 'space-between' } }, h('div', { class: 'row' }, btn('Dersler', () => go('dersler')), h('b', {}, L.title)), dots), stage, foot),
    force: L.wide ? 'genis' : 'kolay', lock: true, ready: () => kaldi ? sorDevam() : show(), noteOn: m => sq?.noteOn(m), destroy: stopDemo
  };
  return v;
};
let demoT = [], demoV = [];
function stopDemo() { demoT.forEach(clearTimeout); demoV.forEach(Sound.kill); demoT = []; demoV = []; }
function demo(groups, ms = 480) {
  stopDemo(); Sound.now();
  groups.forEach((g, i) => demoT.push(setTimeout(() => g.forEach(m => { demoV.push(Sound.play(m, .75, g.length > 1 ? .9 : .5)); Piano.flash(m, 'on', ms * .85); }), i * (g.length > 1 ? ms * 1.9 : ms))));
}

/* ---- Şarkılar ---- */
function songRow(s) {
  const b = db.best[s.id];
  return h('button', { class: 'item', onclick: () => go('cal', { song: s }) }, h('span', {}, h('b', {}, s.title), h('span', { class: 'small mute' }, s.by || 'Kendi şarkın')), h('span', { class: 'small mute' }, s.level ? LEVELS[s.level] : ''), stars(b?.st || 0));
}
VIEWS.sarkilar = () => {
  let lv = '0', q = '';
  const list = h('div', { class: 'list' }), own = h('div');
  const norm = s => s.toLocaleLowerCase('tr');
  function paint() {
    const r = SONGS.filter(s => (lv === '0' || s.level === +lv) && norm(s.title + ' ' + s.by).includes(norm(q)));
    list.replaceChildren(...(r.length ? r.map(songRow) : [h('p', { class: 'mute', style: { padding: '14px 10px' } }, 'Bu aramaya uyan şarkı yok.')]));
    own.replaceChildren(...(db.custom.length ? [h('h2', { style: { marginBottom: '8px' } }, 'Senin şarkıların'), h('div', { class: 'list' }, db.custom.map(s =>
      h('div', { class: 'item hov' }, h('b', {}, s.title), h('span', { class: 'row' }, h('button', { class: 'link', onclick: () => editSong(s, paint) }, 'Düzenle'), h('button', { class: 'link', onclick: () => ask('Şarkı silinsin mi?', `“${s.title}” kalıcı olarak silinecek.`, 'Sil', () => { db.custom = db.custom.filter(x => x !== s); delete db.best[s.id]; save(); paint(); }) }, 'Sil')), h('span', { class: 'row' }, stars(db.best[s.id]?.st || 0), btn('Çal', () => go('cal', { song: s }), 'sm')))))] : []));
  }
  paint();
  return {
    el: page('Şarkılar', btn('Şarkı ekle', () => editSong(null, paint)),
      h('div', { class: 'row' }, seg([['0', 'Tümü'], ...LEVELS.slice(1).map((t, i) => [String(i + 1), t])], lv, v => { lv = v; paint(); }, 'Zorluk'), h('input', { type: 'text', placeholder: 'Şarkı ya da besteci ara', 'aria-label': 'Şarkı ara', oninput: e => { q = e.target.value; paint(); } })), own, list)
  };
};
function editSong(s, after) {
  const title = h('input', { type: 'text', value: s?.title || '', maxlength: 60 }), notes = h('textarea', { value: s?.notes || '', placeholder: 'do re mi:2 fa sol la:0.5 si:0.5 do5:2', spellcheck: 'false' });
  const bpm = h('input', { type: 'number', min: 40, max: 220, value: s?.bpm || 100 }), beats = h('select', { value: String(s?.beats || 4) }, ['2', '3', '4'].map(x => h('option', { value: x }, x + ' vuruş'))), err = h('div', { class: 'err', role: 'alert' });
  beats.value = String(s?.beats || 4);
  function read() {
    if (!title.value.trim()) throw new Error('Şarkıya bir ad ver.');
    const r = parseNotes(notes.value); if (!r.notes.length) throw new Error('En az bir nota yaz.');
    const o = r.notes.find(n => n.m < 48 || n.m > 79); if (o) throw new Error('Notalar kalın Do (do3) ile ince Sol (sol5) arasında olmalı.');
    return { id: s?.id || 'k' + Date.now(), title: title.value.trim(), notes: notes.value.trim(), bpm: clampNum(bpm.value, 40, 220, 100), beats: +beats.value };
  }
  const tryDo = fn => { try { err.textContent = ''; fn(read()); } catch (e) { err.textContent = e.message; } };
  modal(h('h2', {}, s ? 'Şarkıyı düzenle' : 'Şarkı ekle'), h('label', {}, 'Ad', title), h('label', {}, 'Notalar', notes),
    h('p', { class: 'small mute' }, 'Aralarına boşluk koy. Süre için “:2” (iki vuruş) ya da “:0.5” (yarım), siyah tuş için “fa#” ya da “sib”, ince oktav için “do5”, kalın için “sol3”, es için “-”, aynı anda için “do+mi+sol”.'),
    h('div', { class: 'row' }, 'Hız', bpm, 'Ölçü', beats), err,
    h('div', { class: 'row' }, btn('Vazgeç', closeModal), btn('Kaydet', () => tryDo(o => { s ? db.custom.splice(db.custom.indexOf(s), 1, o) : db.custom.push(o); if (s && s.notes !== o.notes) delete db.best[o.id]; save(); closeModal(); after(); toast('Şarkı kaydedildi'); }), 'pri')));
}

/* ---- Serbest çalma ---- */
const INSTR = [['piyano', 'Piyano'], ['elektro', 'Elektrikli piyano'], ['org', 'Org'], ['kutu', 'Müzik kutusu']];
VIEWS.serbest = () => {
  const big = h('div', { class: 'big' }), sub = h('div', { class: 'mute' }, 'Çalmaya başla. Notaları ve akorları burada göreceksin.'), list = h('div');
  let rec = null, t0 = 0, playT = [], playV = new Map(), playing = null;
  const recB = btn('Kaydet', () => (rec ? stopRec() : startRec()), 'pri');
  function shown() {
    const ms = [...counts.keys()].sort((a, b) => a - b); if (!ms.length) return;
    const c = detectChord(ms, S().names); big.textContent = c || ms.map(nm).join(' '); sub.textContent = c ? ms.map(nm).join(' ') : ms.length === 1 ? `Tuş: ${Piano.key(ms[0]) || 'MIDI'}` : '';
  }
  function startRec() { stopPlay(); rec = []; t0 = performance.now(); recB.textContent = 'Kaydı bitir'; toast('Kayıt başladı'); }
  function stopRec() {
    releaseAll(); const ev = rec; rec = null; recB.textContent = 'Kaydet'; if (!ev.length) { toast('Kayıtta nota yoktu'); return; }
    const o = ev[0][0]; for (const e of ev) e[0] -= o;
    db.recs.unshift({ name: new Date().toLocaleString('tr-TR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }), ev }); save(); paint(); toast('Kayıt eklendi');
  }
  function stopPlay() { playT.forEach(clearTimeout); playT = []; for (const v of playV.values()) Sound.kill(v); playV.clear(); Piano.clear(); if (playing) { playing = null; paint(); } }
  function play(r) {
    stopPlay(); playing = r; paint(); Sound.now();
    for (const [t, m, on] of r.ev) playT.push(setTimeout(() => { Piano.cls(m, 'on', !!on); if (on) playV.set(m, Sound.play(m, .8, 8)); else { Sound.kill(playV.get(m)); playV.delete(m); } }, t));
    playT.push(setTimeout(stopPlay, r.ev.at(-1)[0] + 300));
  }
  function paint() {
    list.replaceChildren(h('h2', { style: { marginBottom: '8px' } }, 'Kayıtların'), db.recs.length ? h('div', { class: 'list' }, db.recs.map(r => { const sn = Math.round(r.ev.at(-1)[0] / 1000); return h('div', { class: 'item hov' }, h('b', {}, r.name), h('span', { class: 'small mute' }, `${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, '0')}`), h('span', { class: 'row' }, btn(playing === r ? 'Durdur' : 'Çal', () => (playing === r ? stopPlay() : play(r)), 'sm'), h('button', { class: 'link', onclick: () => ask('Kayıt silinsin mi?', `${r.name} tarihli kayıt kalıcı olarak silinecek.`, 'Sil', () => { stopPlay(); db.recs = db.recs.filter(x => x !== r); save(); paint(); }) }, 'Sil'))); }))
      : h('p', { class: 'mute' }, 'Henüz kayıt yok. Kaydet’e bas, çal, sonra kaydı bitir.'));
  }
  paint();
  return {
    el: page('Serbest çalma', h('div', { class: 'row' }, seg(INSTR, S().instrument, v => { S().instrument = v; Sound.setInstrument(v); save(); }, 'Çalgı'), recB), h('div', {}, big, sub), list),
    noteOn(m) { if (rec) rec.push([Math.round(performance.now() - t0), m, 1]); shown(); },
    noteOff(m) { if (rec) rec.push([Math.round(performance.now() - t0), m, 0]); },
    destroy() { if (rec) stopRec(); stopPlay(); }
  };
};

/* ---- Alıştırmalar ---- */
const GAMES = {
  tus: ['Tuşu bul', 'Notanın adını görürsün, klavyede yerini bulursun.'],
  oku: ['Nota okuma', 'Portedeki notayı tanı ve çal.'],
  kulak: ['Kulak eğitimi', 'Önce Do, sonra bir ses duyarsın. İkinci sesi bul.']
};
VIEWS.alistirma = () => ({
  el: page('Alıştırmalar', null, h('div', { class: 'games' }, [...Object.entries(GAMES).map(([k, [t, p]]) => [k, t, p, db.games[k] !== undefined ? `En iyi: ${db.games[k]} / 10` : '', () => go('oyun', k)]),
    ['ritim', 'Ritim', 'Metronomla aynı anda tuşa bas, ne kadar şaştığını gör.', db.games.ritim !== undefined ? `En iyi: ortalama ${db.games.ritim} ms` : '', () => go('ritim')]]
    .map(([, t, p, b, f]) => h('div', { class: 'panel' }, h('h2', {}, t), h('p', { class: 'mute' }, p), h('p', { class: 'small' }, b), btn('Başla', f)))))
});
VIEWS.oyun = kind => {
  const LV = { bes: [60, 62, 64, 65, 67], beyaz: [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79], hepsi: Array.from({ length: 20 }, (_, i) => 60 + i) };
  let lv = 'bes', n = 0, first = 0, miss = 0, target = null, lock = false, t0 = 0, sum = 0, tm = [];
  const box = h('div', { class: 'game' }), info = h('div', { class: 'mute' }), ask1 = h('div', { style: { minHeight: '156px', display: 'grid', placeItems: 'center' } }), msg = h('div', { style: { minHeight: '24px' } });
  const later = (f, ms) => tm.push(setTimeout(f, ms));
  const hear = () => { stopDemo(); demoV.push(Sound.play(60, .7, .6)); demoT.push(setTimeout(() => demoV.push(Sound.play(target, .8, 1)), 850)); };
  function reset() { tm.forEach(clearTimeout); tm = []; stopDemo(); n = first = sum = 0; target = null; box.replaceChildren(info, ask1, msg); next(); }
  function next() {
    Piano.hint([]); msg.textContent = ''; if (n === 10) { finish(); return; }
    n++; miss = 0; lock = false; let x; do x = LV[lv][Math.floor(Math.random() * LV[lv].length)]; while (x === target); target = x;
    info.textContent = `Soru ${n} / 10, ilk denemede doğru: ${first}`;
    ask1.replaceChildren(kind === 'oku' ? staff([x]) : kind === 'kulak' ? btn('Tekrar dinle', hear) : h('div', { class: 'big' }, nm(x)));
    if (kind === 'kulak') hear(); t0 = performance.now();
  }
  function finish() {
    target = null; const better = db.games[kind] === undefined || first > db.games[kind]; if (better) { db.games[kind] = first; save(); }
    box.replaceChildren(h('div', { class: 'big' }, `${first} / 10`), h('p', { class: 'mute' }, `Soru başına ortalama ${(sum / 10000).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} saniye.`), btn('Tekrar oyna', reset, 'pri'));
  }
  return {
    el: page(GAMES[kind][0], h('div', { class: 'row' }, seg([['bes', 'Do-Sol'], ['beyaz', 'Beyaz tuşlar'], ['hepsi', 'Bütün tuşlar']], lv, v => { lv = v; reset(); }, 'Zorluk'), btn('Alıştırmalar', () => go('alistirma'))), box),
    lock: true, ready: reset, enter: () => { if (target === null) reset(); },
    noteOn(m) {
      if (target === null || lock) return;
      if (kind === 'tus' ? pc(m) === pc(target) : m === target) { lock = true; if (!miss) first++; sum += performance.now() - t0; msg.textContent = `Doğru, ${nm(target)}`; msg.style.color = palette.acc; later(next, 750); }
      else { miss++; Piano.flash(m, 'bad', 250); msg.style.color = palette.bad; msg.textContent = miss > 1 ? `Doğrusu ${Piano.key(target)} tuşu` : `Bu ${nm(m)}. Bir daha dene.`; if (miss > 1) Piano.hint([{ m: target }]); }
    },
    destroy() { tm.forEach(clearTimeout); stopDemo(); }
  };
};
VIEWS.ritim = () => {
  let on = false, start = 0, taps = [], timer = 0, bpm = 80;
  const N = 16, box = h('div', { class: 'offs' }), info = h('p', {}, 'Dört vuruş bekle, sonra on altı vuruş boyunca Boşluk’a ya da herhangi bir piyano tuşuna bas.'), res = h('div', { class: 'big' });
  const go1 = btn('Başlat', () => (on ? stop() : run()), 'pri');
  function run() {
    on = true; taps = []; box.replaceChildren(); res.textContent = ''; go1.textContent = 'Durdur'; const b = 60 / bpm; start = Sound.now() + .15; let k = 0;
    timer = setInterval(() => {
      const now = Sound.now();
      while (k < N + 4 && start + k * b < now + .12) { Sound.click(k % 4 === 0, start + k * b); k++; }
      const c = Math.floor((now - start) / b); info.textContent = c < 4 ? `Hazır ol: ${4 - Math.max(0, c)}` : `Vuruş ${Math.min(N, c - 3)} / ${N}`;
      if (now > start + (N + 3.6) * b) finish();
    }, 25);
  }
  function stop() { on = false; clearInterval(timer); go1.textContent = 'Başlat'; info.textContent = 'Durduruldu.'; }
  function finish() {
    stop(); const hit = taps.filter(Boolean); if (hit.length < N / 2) { info.textContent = `${N} vuruştan yalnızca ${hit.length} tanesinde bastın. Bir daha dene.`; return; }
    const off = hit.map(x => x.o), avg = Math.round(off.reduce((a, x) => a + Math.abs(x), 0) / off.length), bias = off.reduce((a, x) => a + x, 0) / off.length;
    res.textContent = `${avg} ms`; info.textContent = `Ortalama sapman. ${Math.abs(bias) < 12 ? 'Erken ya da geç kalma eğilimin yok.' : bias < 0 ? 'Genelde biraz erken basıyorsun.' : 'Genelde biraz geç basıyorsun.'}${hit.length < N ? ` ${N - hit.length} vuruşu kaçırdın.` : ''}`;
    if (hit.length === N && (db.games.ritim === undefined || avg < db.games.ritim)) { db.games.ritim = avg; save(); }
  }
  function tap() {
    if (!on) return; const b = 60 / bpm, x = (Sound.now() - Sound.latency() - start) / b - 4, i = Math.round(x); if (i < 0 || i >= N || taps[i]) return;
    const o = (x - i) * b * 1000; taps[i] = { o }; box.append(h('i', { style: { left: Math.max(1, Math.min(99, 50 + o / 4)) + '%' } })); lastPlay = Date.now();
  }
  return {
    el: page('Ritim', h('div', { class: 'row' }, seg([['60', '60'], ['80', '80'], ['100', '100'], ['120', '120']], '80', v => { if (on) stop(); bpm = +v; }, 'Hız'), btn('Alıştırmalar', () => go('alistirma'))),
      h('div', { class: 'game' }, info, h('div', { style: { width: 'min(520px,100%)' } }, box, h('div', { class: 'row small mute', style: { justifyContent: 'space-between' } }, h('span', {}, 'erken'), h('span', {}, 'tam'), h('span', {}, 'geç'))), res, go1)),
    tap, noteOn: tap, enter: () => (on ? stop() : run()), destroy: () => clearInterval(timer)
  };
};

/* ---- Akorlar ve gamlar ---- */
VIEWS.akorlar = () => {
  let root = 0, kind = 'akor', type = 'Majör', sq = null;
  const out = h('div', { style: { display: 'grid', gap: '16px' } }), typeSel = h('select', { 'aria-label': 'Tür', onchange: e => { type = e.target.value; paint(); } });
  const fill = () => { const o = Object.keys(kind === 'akor' ? CHORDS : SCALES); type = o[0]; typeSel.replaceChildren(...o.map(x => h('option', { value: x }, x))); };
  function paint() {
    stopDemo(); const ms = (kind === 'akor' ? CHORDS : SCALES)[type].map(i => 60 + root + i);
    // Kolay düzene sığmayan gamlar geniş düzende bir oktav aşağıdan başlar.
    const wide = ms.at(-1) > 79; const M = wide ? ms.map(m => m - 12) : ms;
    Piano.config(wide ? 'genis' : null, true);
    sq = sequence(kind === 'akor' ? [M] : M.map(m => [m]), () => toast('Doğru çaldın'));
    out.replaceChildren(h('div', { class: 'big' }, `${noteName(root, S().names)} ${type}${kind === 'gam' ? ' gamı' : ''}`), sq.el, h('div', { class: 'row' }, btn('Dinle', () => demo(kind === 'akor' ? [...M.map(m => [m]), M] : M.map(m => [m]), 380)), btn('Yeniden çal', () => sq.start())));
    sq.start();
  }
  fill();
  return {
    el: page('Akorlar ve gamlar', seg([['akor', 'Akorlar'], ['gam', 'Gamlar']], kind, v => { kind = v; fill(); paint(); }, 'Bölüm'),
      h('div', { class: 'row' }, seg(TR.map((_, i) => [String(i), noteName(i, S().names)]), '0', v => { root = +v; paint(); }, 'Kök nota'), typeSel), out),
    lock: true, ready: paint, noteOn: m => sq?.noteOn(m), layout: () => paint(), destroy: stopDemo
  };
};

/* ---- Ayarlar ---- */
VIEWS.ayarlar = () => {
  const set = (k, v, f) => { S()[k] = v; save(); f?.(); };
  const row = (t, d, c) => [h('div', {}, h('h3', {}, t), d && h('div', { class: 'small mute' }, d)), h('div', {}, c)];
  const file = h('input', { type: 'file', accept: '.json', hidden: true, onchange: async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    try { const o = JSON.parse(await f.text()); if (o?.app !== 'tuse') throw 0; ask('Yedek geri yüklensin mi?', 'Şu anki ilerlemenin yerine yedekteki bilgiler gelecek.', 'Geri yükle', () => { db = mergeStore(o.data); save(); applyAll(); go('ayarlar'); toast('Yedek yüklendi'); }); } catch { toast('Bu dosya bir Tuşe yedeği değil'); }
  } });
  const backup = () => { const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify({ app: 'tuse', data: db })], { type: 'application/json' })), download: `tuse-yedek-${dayKey()}.json` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  return {
    el: page('Ayarlar', null, h('div', { class: 'setg' },
      row('Görünüm', null, seg([['sistem', 'Sistem'], ['acik', 'Açık'], ['koyu', 'Koyu']], S().theme, v => set('theme', v, applyTheme), 'Görünüm')),
      row('Nota adları', null, seg([['solfej', 'Do Re Mi'], ['harf', 'C D E']], S().names, v => set('names', v, () => Piano.render()), 'Nota adları')),
      row('Tuşların üzerindeki yazı', 'Notaları ezberledikçe harfleri kapat.', seg([['ikisi', 'Harf ve nota'], ['harf', 'Harf'], ['nota', 'Nota']], S().labels, v => set('labels', v, () => Piano.render()), 'Tuş yazısı')),
      row('Günlük hedef', null, seg([['5', '5 dk'], ['10', '10 dk'], ['20', '20 dk'], ['30', '30 dk']], String(S().goal), v => set('goal', +v, footer), 'Günlük hedef')),
      h('hr'),
      row('Çalgı', null, seg(INSTR, S().instrument, v => set('instrument', v, () => { Sound.setInstrument(v); demo([[60], [64], [67]], 260); }), 'Çalgı')),
      row('Salon yankısı', null, h('input', { type: 'range', min: 0, max: 1, step: .05, value: S().reverb, 'aria-label': 'Salon yankısı', oninput: e => set('reverb', +e.target.value, () => Sound.reverb(S().reverb)) })),
      row('MIDI klavye', 'USB ile bağlanan piyanolar kendiliğinden tanınır.', h('span', { class: 'mute' }, midiCount ? `${midiCount} aygıt bağlı` : 'Bağlı aygıt yok')),
      h('hr'),
      row('Yedek', 'İlerlemen, şarkıların ve kayıtların yalnızca bu tarayıcıda durur.', h('div', { class: 'row' }, btn('Dosyaya kaydet', backup), btn('Geri yükle', () => file.click()), file)),
      row('Her şeyi sıfırla', 'İlerleme, kendi şarkıların, kayıtların ve ayarlar silinir.', btn('Sıfırla', () => ask('Her şey silinsin mi?', 'Bu işlem geri alınamaz.', 'Hepsini sil', () => { db = mergeStore(); YARIM.sil('tuse'); save(); applyAll(); go('ana'); }))))),
    destroy: stopDemo
  };
};

/* ---- Başlangıç ---- */
function applyAll() { applyTheme(); Sound.setInstrument(S().instrument); Sound.volume(S().volume); Sound.reverb(S().reverb); buildDock(); }
$('#nav').append(h('div', { class: 'brand' }, h('i'), 'Tuşe'), ...NAV.map(([k, t]) => h('button', { 'data-v': k, onclick: () => go(k) }, t)), h('div', { class: 'foot', id: 'foot' }));
applyAll(); connectMidi(); go('ana');
