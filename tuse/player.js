'use strict';
// Şarkı çalma ekranı: Bekle / Akış / Dinle
VIEWS.cal = ({ song, mode = 'bekle', hand = 'sag', ret }) => {
  const S0 = buildSong(song), hasLeft = S0.left.length > 0, pick = S0.pickup || 0, total = S0.total;
  if (!hasLeft) hand = 'sag';
  const bars = Math.max(1, Math.ceil((total - pick) / S0.beats - 1e-6));
  let speed = 1, metro = false, loop = null, playing = false, t = 0, raf = 0, last = 0, clean = true;
  let notes = [], autos = [], voices = [], wrong = 0, points = 0, finished = false, chase = 0;
  const bps = () => song.bpm * speed / 60;
  const canvas = h('canvas'), g = canvas.getContext('2d'), hud = h('div', { class: 'hud' }), judge = h('div', { class: 'judge' }), over = h('div', { class: 'over', hidden: true });
  const seek = h('input', { class: 'seek', type: 'range', min: 0, max: total, step: .01, value: 0, 'aria-label': 'Şarkıdaki konum', oninput: e => { over.hidden = true; clean = false; finished = false; jump(+e.target.value); } });
  const playB = h('button', { class: 'btn pri', style: { minWidth: '104px' }, onclick: () => toggle() }, 'Başlat');
  const speedOut = h('span', { style: { minWidth: '38px' } }, '%100');

  const force = () => (hand !== 'sag' || S0.right.some(n => n.m < 60) ? 'genis' : null);
  function setup() {
    const mine = n => mode !== 'dinle' && (hand === 'iki' || (hand === 'sol') === n.left);
    // Seçili elin notalarını kullanıcı, kalanını uygulama çalar.
    const L = hand === 'sag' ? [] : S0.left;
    notes = [...S0.right.map(n => ({ ...n, left: false })), ...L.map(n => ({ ...n, left: true }))].map(n => ({ ...n, mine: mine(n), st: 0 })).sort((a, b) => a.t - b.t || a.m - b.m);
    autos = notes.filter(n => !n.mine).map(n => ({ t: n.t, d: n.d, ms: [n.m], v: n.left ? .5 : .75, left: n.left, show: true }));
    if (S().accomp) for (const c of S0.chordList) autos.push({ t: c.t, d: c.d, ms: c.ms, v: .3 });
    wrong = 0; points = 0; finished = false;
    jump((loop ? loop[0] : 0) - (mode === 'bekle' ? 1.5 : S0.beats));
  }
  function jump(x) {
    t = x; chase = x; silence(); judge.textContent = '';
    for (const n of notes) n.st = n.t < x - .001 ? 9 : 0; // 9: atlandı
    for (const a of autos) a.done = a.t < x - .001;
    seek.value = Math.max(0, x); hints(); draw();
  }
  function hush() { voices.forEach(Sound.kill); voices = []; }
  function silence() { hush(); Piano.clear(); }
  const inLoop = n => !loop || (n.t >= loop[0] - .001 && n.t < loop[1] - .001);
  function group() {
    const f = notes.find(n => n.mine && n.st === 0 && inLoop(n));
    return f ? notes.filter(n => n.mine && n.st === 0 && Math.abs(n.t - f.t) < .01) : [];
  }
  function hints() { Piano.hint(mode === 'bekle' && !finished ? group().map(n => ({ m: n.m, left: n.left })) : []); }
  function say(s, c) { judge.textContent = s; judge.style.color = palette[c]; }

  function toggle(x = !playing) {
    if (x && finished) { over.hidden = true; clean = !loop; setup(); }
    playing = x; playB.textContent = x ? 'Duraklat' : 'Devam et';
    cancelAnimationFrame(raf);
    if (x) { Sound.now(); last = performance.now(); raf = requestAnimationFrame(frame); } else { hush(); draw(); }
  }
  function restart() { over.hidden = true; clean = !loop; setup(); toggle(true); }
  function frame(now) {
    const dt = Math.max(0, Math.min(.1, (now - last) / 1000)), prev = t, start = loop ? loop[0] : 0; last = now;
    let nt = t + dt * bps();
    if (mode === 'bekle') {
      if (chase > t) nt = Math.min(chase, t + dt * bps() * 7); // erken basılan notaya hızlıca yetiş
      const w = group()[0]; if (w) nt = Math.min(nt, Math.max(t, w.t));
    }
    t = nt;
    const beat = x => Math.floor(x - pick + 1e-6);
    if ((metro || (mode !== 'bekle' && t < start)) && beat(t) !== beat(prev)) Sound.click(((beat(t) % S0.beats) + S0.beats) % S0.beats === 0);
    for (const a of autos) if (!a.done && a.t <= t + 1e-6) {
      a.done = true; if (!inLoop(a)) continue;
      const secs = a.d / bps();
      for (const m of a.ms) { voices.push(Sound.play(m, a.v, secs * .96)); if (a.show) Piano.flash(m, a.left ? 'onl' : 'on', secs * 880); }
    }
    if (voices.length > 60) voices = voices.slice(-40);
    if (mode === 'akis') for (const n of notes) if (n.mine && n.st === 0 && inLoop(n) && (t - n.t) / bps() > .22) { n.st = 3; say('Kaçtı', 'bad'); }
    seek.value = Math.max(0, t);
    if (loop && t >= loop[1]) jump(loop[0] - (mode === 'bekle' ? .5 : 0));
    else if (t >= total + .3) { finish(); return; }
    draw(); if (playing) raf = requestAnimationFrame(frame);
  }
  function noteOn(m) {
    if (!playing || mode === 'dinle' || finished) return;
    if (mode === 'bekle') {
      const gr = group(), n = gr.find(x => x.m === m); if (!gr.length) return;
      if (n) { n.st = 1; points++; if (gr.length === 1) { chase = n.t; say('Doğru', 'acc'); } hints(); return; }
      if (notes.some(x => x.mine && x.st === 1 && x.m === m && Math.abs(x.t - gr[0].t) < .01)) return;
      wrong++; Piano.flash(m, 'bad', 220);
      say(`Sıradaki: ${gr.map(x => `${Piano.key(x.m)} (${nm(x.m)})`).join(' + ')}`, 'bad');
      return;
    }
    if (t < (loop ? loop[0] : 0) - .3) return;
    let bd = .22, n = null;
    for (const x of notes) if (x.mine && x.st === 0 && x.m === m && inLoop(x)) { const d = Math.abs(t - x.t) / bps(); if (d < bd) { bd = d; n = x; } }
    if (!n) { wrong++; Piano.flash(m, 'bad', 220); return; }
    n.st = bd < .09 ? 1 : 2; points += n.st === 1 ? 1 : .75;
    say(n.st === 1 ? 'Tam zamanında' : t < n.t ? 'Biraz erken' : 'Biraz geç', n.st === 1 ? 'acc' : 'left');
  }
  function finish() {
    playing = false; finished = true; playB.textContent = 'Başlat'; judge.textContent = ''; Piano.hint([]); draw();
    const mine = notes.filter(n => n.mine);
    if (mode === 'dinle') {
      over.replaceChildren(h('div', { class: 'panel' }, h('h2', {}, 'Şimdi sıra sende'), h('button', { class: 'btn pri', onclick: () => { setMode('bekle'); restart(); } }, 'Bekle modunda çal')));
      over.hidden = false; return;
    }
    const acc = Math.max(0, Math.min(1, points / (mine.length + wrong * .5)));
    let st = acc >= .95 ? 3 : acc >= .8 ? 2 : acc >= .6 ? 1 : 0; const capped = mode === 'bekle' && st === 3; if (capped) st = 2;
    const old = db.best[song.id];
    if (clean) { db.best[song.id] = { st: Math.max(st, old?.st || 0), acc: Math.max(acc, old?.acc || 0) }; save(); }
    over.replaceChildren(h('div', { class: 'panel' }, stars(st), h('h2', {}, `Doğruluk %${Math.round(acc * 100)}`),
      h('p', { class: 'mute' }, `${mine.filter(n => n.st === 1 || n.st === 2).length} / ${mine.length} nota, ${wrong} yanlış basış`),
      capped && h('p', { class: 'small' }, 'Üçüncü yıldız için Akış modunda çal.'),
      !clean && h('p', { class: 'small mute' }, 'Şarkının bir bölümünü çaldığın için puan kaydedilmedi.'),
      h('div', { class: 'row' }, h('button', { class: ret ? 'btn' : 'btn pri', onclick: restart }, 'Tekrar çal'), h('button', { class: ret ? 'btn pri' : 'btn', onclick: leave }, ret ? 'Derse dön' : 'Şarkı listesi'))));
    over.hidden = false;
  }
  const leave = () => (ret ? go('ders', { ...ret, played: finished }) : go('sarkilar'));

  const modeSeg = seg([['bekle', 'Bekle'], ['akis', 'Akış'], ['dinle', 'Dinle']], mode, v => { setMode(v); reset(); }, 'Çalışma modu');
  function setMode(v) { mode = v; modeSeg.paint(v); }
  function reset() { toggle(false); playB.textContent = 'Başlat'; over.hidden = true; clean = !loop; setup(); }

  const from = h('input', { type: 'number', min: 1, max: bars, value: 1, 'aria-label': 'Döngünün ilk ölçüsü' }), to = h('input', { type: 'number', min: 1, max: bars, value: Math.min(bars, 4), 'aria-label': 'Döngünün son ölçüsü' });
  const loopC = h('input', { type: 'checkbox', onchange: setLoop });
  function setLoop() {
    const a = Math.round(clampNum(from.value, 1, bars, 1)), b = Math.max(a, Math.round(clampNum(to.value, 1, bars, bars))); from.value = a; to.value = b;
    loop = loopC.checked ? [a === 1 ? 0 : pick + (a - 1) * S0.beats, Math.min(total, pick + b * S0.beats)] : null; reset();
  }
  for (const i of [from, to]) i.addEventListener('change', () => { i.blur(); if (loopC.checked) setLoop(); });

  function size() {
    const r = canvas.getBoundingClientRect(), d = devicePixelRatio || 1;
    canvas.width = Math.round(r.width * d); canvas.height = Math.round(r.height * d); draw();
  }
  function draw() {
    const d = devicePixelRatio || 1, W = canvas.width / d, H = canvas.height / d; if (!W || !H) return;
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
    const vis = Math.max(4, Math.min(9, 3.4 * bps())), ppb = H / vis, x0 = canvas.getBoundingClientRect().left, P = palette, lay = LAYOUTS[Piano.layout];
    g.strokeStyle = P.line; g.lineWidth = 1; g.globalAlpha = .55;
    for (let m = lay.lo; m <= lay.hi; m++) if (pc(m) === 0 || pc(m) === 5) { const e = Piano.els.get(m)?.[0]; if (e) { const x = e.getBoundingClientRect().left - x0; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } }
    g.globalAlpha = 1; g.font = '12px "Segoe UI"'; g.textAlign = 'right'; g.fillStyle = P.mute;
    for (let b = Math.max(0, Math.floor((t - pick) / S0.beats)); b < bars && pick + b * S0.beats < t + vis; b++) {
      const y = H - (pick + b * S0.beats - t) * ppb; if (y > H) continue;
      g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); g.fillText(b + 1, W - 8, y - 5);
    }
    if (loop) { g.globalAlpha = .12; g.fillStyle = P.acc; const y1 = H - (loop[1] - t) * ppb; g.fillRect(0, y1, W, H - (loop[0] - t) * ppb - y1); }
    g.textAlign = 'center'; const lab = S().labels;
    for (const n of notes) {
      if (n.t > t + vis || n.t + n.d < t) continue;
      const e = Piano.els.get(n.m)?.[0]; if (!e) continue;
      const r = e.getBoundingClientRect(), w = isBlack(n.m) ? r.width : r.width * .74, x = r.left - x0 + (r.width - w) / 2;
      const y2 = H - (n.t - t) * ppb, hh = Math.max(8, n.d * ppb - 4), y = y2 - hh;
      g.globalAlpha = n.st === 1 || n.st === 2 || n.st === 9 ? .35 : n.mine || mode === 'dinle' ? 1 : .4;
      g.fillStyle = n.st === 3 ? P.bad : n.left ? P.left : P.acc; g.beginPath(); g.roundRect(x, y, w, hh, Math.min(5, hh / 2)); g.fill();
      if (hh > 16) {
        const by = Math.min(y2 - 7, H - 7); g.fillStyle = P['acc-ink'];
        g.font = '600 ' + (lab === 'nota' ? 13 : 16) + 'px "Segoe UI"'; g.fillText(lab === 'nota' ? nm(n.m) : Piano.key(n.m), x + w / 2, by);
        if (lab === 'ikisi' && hh > 38 && by - y > 28) { g.font = '11.5px "Segoe UI"'; g.fillText(nm(n.m), x + w / 2, by - 17); }
      }
    }
    g.globalAlpha = 1;
    const start = loop ? loop[0] : 0, bar = Math.max(1, Math.min(bars, Math.floor((t - pick) / S0.beats + 1e-6) + 1));
    hud.textContent = t < start && playing && mode !== 'bekle' ? `Hazır ol: ${Math.ceil(start - t)}` : `Ölçü ${bar} / ${bars}`;
  }
  const ro = new ResizeObserver(size);

  const el = h('div', { class: 'player' },
    h('div', { class: 'bar' },
      h('button', { class: 'btn', onclick: leave }, ret ? 'Derse dön' : 'Geri'),
      h('div', { class: 't' }, h('h2', {}, song.title), h('div', { class: 'small mute' }, song.by || 'Kendi şarkın')),
      modeSeg, playB, h('button', { class: 'btn', onclick: restart }, 'Baştan')),
    h('div', { class: 'bar' },
      hasLeft && seg([['sag', 'Sağ el'], ['sol', 'Sol el'], ['iki', 'İki el']], hand, v => { hand = v; Piano.config(force(), true); reset(); }, 'El seçimi'),
      h('label', {}, 'Hız', h('input', { type: 'range', min: .3, max: 1.3, step: .05, value: 1, oninput: e => { speed = +e.target.value; speedOut.textContent = '%' + Math.round(speed * 100); draw(); } }), speedOut),
      h('label', {}, h('input', { type: 'checkbox', onchange: e => { metro = e.target.checked; } }), 'Metronom'),
      hasLeft && h('label', {}, h('input', { type: 'checkbox', checked: S().accomp, onchange: e => { S().accomp = e.target.checked; save(); reset(); } }), 'Eşlik'),
      h('label', {}, loopC, 'Döngü, ölçü'), from, h('span', { class: 'mute' }, '–'), to,
      h('span', { class: 'small mute', style: { marginLeft: 'auto' } }, 'Enter: başlat / duraklat')),
    h('div', { class: 'fall' }, canvas, hud, judge, over), seek);
  return {
    el, noteOn, lock: true, force: force(),
    enter: () => (finished ? restart() : toggle()), esc: () => { if (playing) toggle(false); },
    blur: () => { if (playing) toggle(false); }, layout: () => { hints(); draw(); },
    ready() { setup(); ro.observe(canvas); size(); },
    destroy() { playing = false; cancelAnimationFrame(raf); ro.disconnect(); silence(); },
    get state() { return { t, wrong, points, finished, next: group().map(n => n.m), notes }; }
  };
};
