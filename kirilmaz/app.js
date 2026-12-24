'use strict';
/* Kırılmaz Disiplin — masaüstü uygulaması */
window.__kd = { errors: [] };
window.addEventListener('error', (e) => window.__kd.errors.push(String(e.message)));

const C = { navy: '#1E293B', slate: '#475569', amber: '#F59E0B', violet: '#8B5CF6', green: '#10B981', blue: '#0EA5E9', red: '#EF4444', indigo: '#4F46E5' };
const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const MON3 = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const DOW = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
const DOW3 = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
const VIEWS = [['panel', '📊', 'Panel'], ['day', '✏️', 'Günlük Kayıt'], ['log', '🗂️', 'Kayıtlar'], ['analysis', '📈', 'Analiz'],
  ['heat', '🟩', 'Isı Haritası'], ['plans', '🗓️', 'Planlarım'], ['settings', '⚙️', 'Ayarlar']];
const NDAYS = 365;

const state = { data: null, view: 'panel', date: null, planWeek: null };
let charts = [];

/* ---------- yardımcılar ---------- */
const $ = (s, e = document) => e.querySelector(s);
const view = () => $('#view');
const pad = (n) => String(n).padStart(2, '0');
const ds = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const pd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const addD = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return ds(d); };
const diff = (a, b) => Math.round((pd(a) - pd(b)) / 864e5);
const todayS = () => ds(new Date());
const fmtD = (s) => { const d = pd(s); return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`; };
const shortD = (s) => { const d = pd(s); return `${d.getDate()}.${d.getMonth() + 1}`; };
const mondayOf = (s) => addD(s, -((pd(s).getDay() + 6) % 7));
const addMonths = (s, n) => {
  const d = pd(s); const day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n);
  d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return ds(d);
};
const isNum = (v) => typeof v === 'number' && !isNaN(v);
const nf = (v, dig = 1) => (v == null || isNaN(v) ? '–' : Number(v).toLocaleString('tr-TR', { minimumFractionDigits: 0, maximumFractionDigits: dig }));
const pct = (v) => (v == null ? '–' : `%${Math.round(v * 100)}`);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
const settings = () => state.data.settings;

/* ---------- veri ---------- */
function defaults() {
  return {
    settings: {
      title: 'KIRILMAZ DİSİPLİN', name: 'Adın Soyadın', startDate: todayS(), startWeight: null, targetWeight: null, threshold: 70,
      habits: ['Sabah rutini', 'Spor / antrenman', 'Odaklı çalışma (2 saat)', 'Kitap oku (20 sayfa)', '2,5 litre su iç', 'Sosyal medya sınırı', 'Erken uyu', 'Günlük planı yap', 'Meditasyon / nefes', 'Gün sonu değerlendirme'],
      categories: ['Sağlık', 'Kariyer', 'Eğitim', 'Finans', 'Kişisel', 'Sosyal']
    },
    days: {},
    plans: { weeks: {}, goals: Array.from({ length: 10 }, () => ({ title: '', cat: '', end: '', progress: 0 })), notes: '' }
  };
}
function migrate(d) {
  const base = defaults();
  const out = { settings: Object.assign(base.settings, d.settings || {}), days: d.days || {}, plans: Object.assign(base.plans, d.plans || {}) };
  while (out.settings.habits.length < 10) out.settings.habits.push('');
  out.settings.habits = out.settings.habits.slice(0, 10);
  while (out.plans.goals.length < 10) out.plans.goals.push({ title: '', cat: '', end: '', progress: 0 });
  return out;
}
const store = {
  async load() {
    try { return window.api ? await window.api.load() : localStorage.getItem('kd-data'); } catch (e) { return null; }
  },
  save(json) { if (window.api) window.api.save(json); else localStorage.setItem('kd-data', json); },
  saveSync(json) { if (window.api) window.api.saveSync(json); else localStorage.setItem('kd-data', json); }
};
let saveT = null, toastT = null;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 1400);
}
function save(quiet) {
  clearTimeout(saveT);
  saveT = setTimeout(() => { store.save(JSON.stringify(state.data)); if (!quiet) toast('Kaydedildi ✓'); }, 300);
}
let ilkHal = null; // hiçbir şey değişmediyse çıkarken yazma: hazır hedefler ana sayfaya dolmasın
window.addEventListener('beforeunload', () => { if (!state.data) return; const j = JSON.stringify(state.data); if (j !== ilkHal) store.saveSync(j); });

/* ---------- hesaplar ---------- */
const activeIdx = () => settings().habits.map((h, i) => (h && h.trim() ? i : -1)).filter((i) => i >= 0);
function isEntered(e) { return !!e && (isNum(e.mot) || isNum(e.hev) || isNum(e.kilo) || (e.h || []).some((v) => v === true)); }
function calc(e) {
  const act = activeIdx(); const h = e.h || [];
  const done = act.reduce((n, i) => n + (h[i] === true ? 1 : 0), 0);
  const comp = act.length ? done / act.length : 0;
  return { done, total: act.length, comp, score: Math.round(comp * 100) / 10 };
}
function timeline() {
  const S = settings(); const out = []; let streak = 0;
  for (let i = 1; i <= NDAYS; i++) {
    const date = addD(S.startDate, i - 1); const e = state.data.days[date] || null; const en = isEntered(e);
    const st = en ? calc(e) : { done: 0, comp: null, score: null };
    const success = en && st.comp >= S.threshold / 100 - 1e-9;
    streak = success ? streak + 1 : 0;
    out.push({ n: i, date, e, entered: en, comp: en ? st.comp : null, score: en ? st.score : null, done: st.done, success, streak });
  }
  return out;
}
function summary(tl) {
  const S = settings(); const ent = tl.filter((r) => r.entered);
  const last = ent.length ? ent[ent.length - 1] : null;
  const best = ent.reduce((b, r) => (!b || r.score > b.score ? r : b), null);
  const wRows = ent.filter((r) => isNum(r.e.kilo)); const lastW = wRows.length ? wRows[wRows.length - 1].e.kilo : null;
  const sw = isNum(S.startWeight) ? S.startWeight : null, tw = isNum(S.targetWeight) ? S.targetWeight : null;
  let remain = null;
  if (lastW != null && tw != null && sw != null) remain = tw <= sw ? Math.max(0, lastW - tw) : Math.max(0, tw - lastW);
  return {
    journey: Math.max(0, diff(todayS(), S.startDate) + 1), entered: ent.length, last,
    avgMot: avg(ent.map((r) => r.e.mot).filter(isNum)), avgHev: avg(ent.map((r) => r.e.hev).filter(isNum)),
    avgComp: avg(ent.map((r) => r.comp)), success: ent.filter((r) => r.success).length,
    cur: last ? last.streak : 0, longest: Math.max(0, ...tl.map((r) => r.streak)),
    best, lastW, delta: lastW != null && sw != null ? lastW - sw : null, remain
  };
}
function monthStats(tl) {
  const S = settings(); const res = [];
  for (let m = 0; m < 12; m++) {
    const a = addMonths(S.startDate, m), b = addD(addMonths(S.startDate, m + 1), -1);
    const rows = tl.filter((r) => r.date >= a && r.date <= b); const ent = rows.filter((r) => r.entered);
    const ac = avg(ent.map((r) => r.comp));
    res.push({ label: `${MONTHS[pd(a).getMonth()]} ${pd(a).getFullYear()}`, a, b, entered: ent.length,
      mot: avg(ent.map((r) => r.e.mot).filter(isNum)), hev: avg(ent.map((r) => r.e.hev).filter(isNum)),
      comp: ac, success: ent.filter((r) => r.success).length, score: ac == null ? null : Math.round(ac * 100) / 10 });
  }
  return res;
}
function weekStats(tl) {
  const res = [];
  for (let w = 1; w <= 53; w++) {
    const rows = tl.slice((w - 1) * 7, Math.min(w * 7, NDAYS)); const ent = rows.filter((r) => r.entered);
    res.push({ w, a: rows[0].date, b: rows[rows.length - 1].date, entered: ent.length,
      mot: avg(ent.map((r) => r.e.mot).filter(isNum)), hev: avg(ent.map((r) => r.e.hev).filter(isNum)),
      comp: avg(ent.map((r) => r.comp)), success: ent.filter((r) => r.success).length });
  }
  return res;
}
function habitStats(tl) {
  const ent = tl.filter((r) => r.entered); const S = settings();
  return activeIdx().map((i) => {
    const cnt = ent.filter((r) => (r.e.h || [])[i] === true).length;
    return { name: S.habits[i], cnt, p: ent.length ? cnt / ent.length : 0 };
  });
}

/* ---------- gezinme ---------- */
function renderNav() {
  $('#navItems').innerHTML = VIEWS.map(([k, ic, t]) => `<button class="nav-btn ${state.view === k ? 'active' : ''}" data-view="${k}"><span class="ic">${ic}</span>${t}</button>`).join('');
  $('#navFoot').innerHTML = `<b>Veriler bu tarayıcıda saklanır.</b><br>Ayarlar → Yedek al ile kopyasını çıkarabilirsin.`;
}
function setView(v) {
  state.view = v; charts.forEach((c) => c.destroy()); charts = [];
  renderNav();
  ({ panel: renderPanel, day: renderDay, log: renderLog, analysis: renderAnalysis, heat: renderHeat, plans: renderPlans, settings: renderSettings })[v]();
  view().scrollTop = 0;
}
function openDay(date) { state.date = date; setView('day'); }

/* ---------- PANEL ---------- */
function mkChart(id, cfg) {
  Chart.defaults.font.family = '"Segoe UI", Arial, sans-serif'; Chart.defaults.font.size = 12; Chart.defaults.color = '#475569';
  cfg.options = Object.assign({ responsive: true, maintainAspectRatio: false, animation: false }, cfg.options || {});
  charts.push(new Chart(document.getElementById(id), cfg));
}
function renderPanel() {
  const S = settings(), tl = timeline(), sm = summary(tl);
  const cards = [
    ['YOLCULUK GÜNÜ', String(sm.journey), 'başlangıçtan bugüne', C.indigo],
    ['KAYITLI GÜN', String(sm.entered), `%${Math.round((sm.entered / NDAYS) * 100)} / 365 gün`, C.blue],
    ['ORT. HEDEF TAMAMLAMA', pct(sm.avgComp), 'kayıtlı günlerde', C.green],
    ['ORT. MOTİVASYON', sm.avgMot == null ? '–' : `${nf(sm.avgMot)}/10`, 'tüm kayıtlar', C.amber],
    ['ORT. HEVES', sm.avgHev == null ? '–' : `${nf(sm.avgHev)}/10`, 'tüm kayıtlar', C.violet],
    ['BAŞARILI GÜN', String(sm.success), `eşik: %${S.threshold} ve üzeri`, C.green],
    ['MEVCUT SERİ', `${sm.cur} gün`, 'üst üste başarılı gün', C.red],
    ['EN UZUN SERİ', `${sm.longest} gün`, 'rekor', C.amber],
    ['EN İYİ GÜN SKORU', sm.best ? `${nf(sm.best.score)}/10` : '–', sm.best ? fmtD(sm.best.date) : '', C.indigo],
    ['SON KİLO', sm.lastW == null ? '–' : `${nf(sm.lastW)} kg`, 'son girilen değer', C.blue],
    ['KİLO DEĞİŞİMİ', sm.delta == null ? '–' : `${sm.delta > 0 ? '+' : ''}${nf(sm.delta)} kg`, 'başlangıca göre', C.violet],
    ['HEDEFE KALAN', sm.remain == null ? '–' : `${nf(sm.remain)} kg`, 'hedef kiloya', C.green]
  ];
  view().innerHTML = `
    <div class="hero"><div><h1>${esc(S.title)}</h1><div class="sub">Motivasyon &amp; Disiplin Paneli • Başarıya giden yolda ${sm.journey}. günüm • ${esc(S.name)}</div></div>
      <button class="btn" data-act="today">Bugünü doldur →</button></div>
    ${sm.entered === 0 ? `<div class="banner"><b>Hoş geldin!</b> Henüz kayıt yok. Soldan <b>Günlük Kayıt</b>'a girip ilk gününü doldur. Önce <b>Ayarlar</b>'dan başlangıç tarihini ve 10 hedefini yazmayı unutma. Görünümü denemek istersen Ayarlar'dan örnek veri yükleyebilirsin.</div>` : ''}
    <div class="cards">${cards.map(([l, v, s, c]) => `<div class="card" style="--c:${c}"><div class="l">${l}</div><div class="v">${v}</div><div class="s">${s}</div></div>`).join('')}</div>
    <div class="grid2">
      <div class="panel chart"><h2>Son 30 kayıtlı gün: Motivasyon &amp; Heves</h2><div class="chart-wrap"><canvas id="c1"></canvas></div></div>
      <div class="panel chart"><h2>Son 30 kayıtlı gün: Hedef tamamlama %</h2><div class="chart-wrap"><canvas id="c2"></canvas></div></div>
      <div class="panel chart"><h2>Kilo takibi (son 30 gün)</h2><div class="chart-wrap"><canvas id="c3"></canvas></div></div>
      <div class="panel chart"><h2>Hangi hedefi ne kadar yapıyorum? (%)</h2><div class="chart-wrap"><canvas id="c4"></canvas></div></div>
      <div class="panel chart wide"><h2>Aylık ortalamalar: Skor, Motivasyon, Heves (/10)</h2><div class="chart-wrap"><canvas id="c5"></canvas></div></div>
    </div>`;
  const lastN = sm.last ? sm.last.n : 0;
  const win = tl.slice(Math.max(0, lastN - 30), lastN);
  const labels = win.map((r) => shortD(r.date));
  const gridY = { grid: { color: '#EEF2F6' } };
  mkChart('c1', { type: 'line', data: { labels, datasets: [
    { label: 'Motivasyon', data: win.map((r) => (r.entered && isNum(r.e.mot) ? r.e.mot : null)), borderColor: C.amber, backgroundColor: C.amber, tension: .15, spanGaps: true, pointRadius: 3.5 },
    { label: 'Heves', data: win.map((r) => (r.entered && isNum(r.e.hev) ? r.e.hev : null)), borderColor: C.violet, backgroundColor: C.violet, tension: .15, spanGaps: true, pointRadius: 3.5 }] },
    options: { scales: { y: { min: 0, max: 10, ...gridY } }, plugins: { legend: { position: 'bottom' } } } });
  mkChart('c2', { type: 'bar', data: { labels, datasets: [{ label: 'Tamamlama', data: win.map((r) => (r.entered ? Math.round(r.comp * 100) : null)), backgroundColor: C.green, borderRadius: 3 }] },
    options: { scales: { y: { min: 0, max: 100, ticks: { callback: (v) => v + '%' }, ...gridY } }, plugins: { legend: { display: false } } } });
  mkChart('c3', { type: 'line', data: { labels, datasets: [{ label: 'Kilo (kg)', data: win.map((r) => (r.entered && isNum(r.e.kilo) ? r.e.kilo : null)), borderColor: C.blue, backgroundColor: C.blue, tension: .15, spanGaps: true, pointRadius: 3.5 }] },
    options: { scales: { y: { ...gridY } }, plugins: { legend: { display: false } } } });
  const hs = habitStats(tl);
  mkChart('c4', { type: 'bar', data: { labels: hs.map((h) => `${h.name} — %${Math.round(h.p * 100)}`), datasets: [{ data: hs.map((h) => Math.round(h.p * 100)), backgroundColor: C.indigo, borderRadius: 3 }] },
    options: { indexAxis: 'y', scales: { x: { min: 0, max: 100, ticks: { callback: (v) => v + '%' }, ...gridY } }, plugins: { legend: { display: false } } } });
  const ms = monthStats(tl); const lastM = Math.max(2, ms.reduce((m, x, i) => (x.entered ? i + 1 : m), 0));
  const mm = ms.slice(0, lastM);
  mkChart('c5', { data: { labels: mm.map((m) => m.label), datasets: [
    { type: 'bar', label: 'Ort. skor', data: mm.map((m) => m.score), backgroundColor: '#A7F3D0', borderRadius: 4 },
    { type: 'line', label: 'Ort. motivasyon', data: mm.map((m) => m.mot), borderColor: C.amber, backgroundColor: C.amber, spanGaps: true, pointRadius: 4 },
    { type: 'line', label: 'Ort. heves', data: mm.map((m) => m.hev), borderColor: C.violet, backgroundColor: C.violet, spanGaps: true, pointRadius: 4 }] },
    options: { scales: { y: { min: 0, max: 10, ...gridY } }, plugins: { legend: { position: 'bottom' } } } });
}

/* ---------- GÜNLÜK KAYIT ---------- */
function ensureDay(date) {
  const d = state.data.days;
  if (!d[date]) d[date] = { h: Array(10).fill(null) };
  if (!d[date].h) d[date].h = Array(10).fill(null);
  return d[date];
}
function renderDay() {
  const S = settings(), date = state.date || todayS(); state.date = date;
  const e = state.data.days[date] || {}; const h = e.h || [];
  const num = (v) => (isNum(v) ? v : '');
  const goals = S.habits.map((name, i) => {
    const on = name && name.trim();
    const st = h[i];
    return `<div class="goal ${on ? '' : 'dis'}" data-goal="${i}"><div class="tick ${st === true ? 'y' : st === false ? 'n' : ''}">${st === true ? '✓' : st === false ? '✗' : ''}</div><span>${on ? esc(name) : `<i style="color:#94A3B8">Hedef ${i + 1} (Ayarlar'dan yaz)</i>`}</span></div>`;
  }).join('');
  const ta = (f, label, wide) => `<label class="f ${wide ? 'wide' : ''}">${label}<textarea data-f="${f}">${esc(e[f] || '')}</textarea></label>`;
  view().innerHTML = `
    <div class="page-head"><div><h1>Günlük Kayıt</h1><div class="sub" id="dayTitle"></div></div>
      <div class="date-nav"><button class="btn sec sm" data-act="prevDay">◀</button><input type="date" id="dDate" value="${date}"><button class="btn sec sm" data-act="nextDay">▶</button><button class="btn sec sm" data-act="gotoToday">Bugün</button></div></div>
    <div class="day-layout"><div>
      <div class="panel"><h2>Günlük giriş</h2><div class="metrics">
        <label class="f">Motivasyon /10<input type="number" min="0" max="10" step="0.5" data-f="mot" value="${num(e.mot)}"></label>
        <label class="f">Heves /10<input type="number" min="0" max="10" step="0.5" data-f="hev" value="${num(e.hev)}"></label>
        <label class="f">Şu anki kilo (kg)<input type="number" min="20" max="300" step="0.1" data-f="kilo" value="${num(e.kilo)}"></label>
        <label class="f">Hedef skoru /10<input type="number" min="0" max="10" step="0.5" data-f="hs" value="${num(e.hs)}"></label>
        <label class="f">Tahmini skor /10<input type="number" min="0" max="10" step="0.5" data-f="ts" value="${num(e.ts)}"></label></div></div>
      <div class="panel"><h2>Günün hedefleri</h2><div class="goals">${goals}</div><div class="hint">Her hedefe tıkla: boş → ✓ yaptım → ✗ yapmadım → boş</div></div>
      <div class="panel"><h2>Günün yazıları</h2><div class="texts">
        ${ta('soz', 'Günün sözü', true)}${ta('minnet', 'Bugün bunlar için minnettarım')}${ta('yarin', 'Yarın ne yapacağım?')}
        ${ta('daha', 'Yarın daha iyi yapacağım şey')}${ta('hata', 'Bugün yaptığım ve tekrar yapmayacağım hata')}${ta('not', 'Günlük notlar', true)}</div></div>
    </div><div class="sticky"><div class="panel" id="daySum"></div></div></div>`;
  refreshDaySummary();
}
function refreshDaySummary() {
  const S = settings(), date = state.date, e = state.data.days[date] || {};
  const n = diff(date, S.startDate) + 1; const en = isEntered(e);
  const tl = timeline(); const row = n >= 1 && n <= NDAYS ? tl[n - 1] : null;
  const st = en ? calc(e) : null;
  const dn = pd(date).getDay();
  const t = $('#dayTitle'); if (t) t.textContent = `${DOW[(dn + 6) % 7]}, ${fmtD(date)}`;
  const box = $('#daySum'); if (!box) return;
  box.innerHTML = `
    <div style="text-align:center"><span class="badge">${n >= 1 ? `Başarıya giden yolda ${n}. günüm` : 'Başlangıçtan önce'}</span></div>
    <div class="bigscore" style="color:${st ? C.green : '#CBD5E1'}">${st ? nf(st.score) : '–'}<span style="font-size:18px;color:#64748B">/10</span></div>
    <div class="bar" style="margin-bottom:10px"><i style="width:${st ? Math.round(st.comp * 100) : 0}%"></i></div>
    <div class="sum-row"><span>Tamamlanan hedef</span><b>${st ? `${st.done} / ${st.total}` : '–'}</b></div>
    <div class="sum-row"><span>Hedef tamamlama</span><b>${st ? pct(st.comp) : '–'}</b></div>
    <div class="sum-row"><span>Hedef skoruna ulaştı mı</span><b>${st && isNum(e.hs) ? (st.score >= e.hs ? '✓ Evet' : '✗ Hayır') : '–'}</b></div>
    <div class="sum-row"><span>Başarılı gün mü (≥%${S.threshold})</span><b>${row && row.entered ? (row.success ? '✓ Evet' : '✗ Hayır') : '–'}</b></div>
    <div class="sum-row"><span>Seri</span><b>${row && row.entered ? row.streak + ' gün' : '–'}</b></div>
    <div style="display:flex;gap:8px;margin-top:14px"><button class="btn sm" data-act="print" style="flex:1">🖨️ Yazdır</button><button class="btn sec sm" data-act="pdf" style="flex:1">PDF kaydet</button></div>`;
}
function setField(f, el) {
  const date = state.date; const e = ensureDay(date);
  if (['mot', 'hev', 'hs', 'ts', 'kilo'].includes(f)) {
    let v = el.value === '' ? null : parseFloat(String(el.value).replace(',', '.'));
    if (v != null && isNaN(v)) v = null;
    if (v != null) { const [lo, hi] = f === 'kilo' ? [20, 300] : [0, 10]; v = Math.min(hi, Math.max(lo, v)); }
    e[f] = v;
  } else e[f] = el.value;
  save(true); refreshDaySummary();
}
function cycleGoal(i) {
  const S = settings(); if (!(S.habits[i] || '').trim()) return;
  const e = ensureDay(state.date); const cur = e.h[i];
  e.h[i] = cur == null ? true : cur === true ? false : null;
  save(true); renderDay();
}

/* ---------- yazdırma ---------- */
function buildPrint(date) {
  const S = settings(); const e = state.data.days[date] || {}; const h = e.h || [];
  const n = diff(date, S.startDate) + 1; const st = isEntered(e) ? calc(e) : null;
  const v = (x, u = '') => (isNum(x) ? nf(x) + u : '___');
  const goalCell = (i) => {
    const name = (S.habits[i] || '').trim(); if (!name) return '<div class="gi"></div>';
    return `<div class="gi">${h[i] === true ? '☑' : '☐'}&nbsp; ${esc(name)}</div>`;
  };
  const tl = timeline(); const row = n >= 1 && n <= NDAYS ? tl[n - 1] : null;
  $('#printSheet').innerHTML = `<div class="ps">
    <h1>${esc(S.title)}</h1>
    <div class="r"><span><b>Tarih:</b> ${fmtD(date)}</span><span><b>Başarıya giden yolda</b> ${n} günüm</span></div>
    <div class="r"><span><b>Motivasyon:</b> ${v(e.mot)} /10</span><span><b>Heves:</b> ${v(e.hev)} /10</span></div>
    <div class="r"><span><b>Şu anki kilo:</b> ${v(e.kilo, ' kg')}</span><span></span></div>
    <div class="center">GÜNÜN HEDEFLERİ</div>
    <div class="g"><div>${[0, 1, 2, 3, 4].map(goalCell).join('')}</div><div>${[5, 6, 7, 8, 9].map(goalCell).join('')}</div></div>
    <div class="r" style="margin-top:16px"><span><b>Günün sözü:</b> ${esc(e.soz || '')}</span></div>
    <div class="r"><span><b>Hedef skoru:</b> ${v(e.hs)} /10</span><span><b>Tahmini skor:</b> ${v(e.ts)} /10</span><span><b>Gerçekleşen skor:</b> ${st ? nf(st.score) : '___'} /10</span></div>
    ${st ? `<div class="r"><span><b>Tamamlanan:</b> ${st.done}/${st.total} (${pct(st.comp)})</span><span><b>Seri:</b> ${row && row.entered ? row.streak : 0} gün</span></div>` : ''}
    <h3>Bugün bunlar için minnettarım:</h3><div class="t">${esc(e.minnet || '')}</div>
    <h3>Yarın ne yapacağım?</h3><div class="t">${esc(e.yarin || '')}</div>
    <h3>Yarın daha iyi yapacağım şey:</h3><div class="t">${esc(e.daha || '')}</div>
    <h3>Bugün yaptığım ve tekrar yapmayacağım hata:</h3><div class="t">${esc(e.hata || '')}</div>
    <h3>Günlük notlar:</h3><div class="t" style="min-height:110px">${esc(e.not || '')}</div>
    <div class="sig">Her gün bitince atılacak olan imza: ${esc(S.name)}</div></div>`;
}

/* ---------- KAYITLAR ---------- */
function renderLog() {
  const tl = timeline(); const rows = tl.filter((r) => r.entered).reverse();
  view().innerHTML = `
    <div class="page-head"><div><h1>Kayıtlar</h1><div class="sub">Tüm günlerin listesi. Bir satıra tıklayınca o günün kaydı açılır. ${rows.length} kayıtlı gün.</div></div>
      <button class="btn" data-act="csv">Excel için dışa aktar (CSV)</button></div>
    <div class="tbl-wrap"><table><thead><tr><th>Gün</th><th>Tarih</th><th>Motivasyon</th><th>Heves</th><th>Kilo</th><th>Hedef</th><th>Tamamlama</th><th>Skor</th><th>Hedef skoru</th><th>Seri</th><th class="l">Günün sözü / not</th></tr></thead><tbody>
    ${rows.length ? rows.map((r) => `<tr class="click" data-open="${r.date}"><td>${r.n}</td><td>${fmtD(r.date)} <span style="color:#94A3B8">${DOW3[(pd(r.date).getDay() + 6) % 7]}</span></td>
      <td>${isNum(r.e.mot) ? nf(r.e.mot) : '–'}</td><td>${isNum(r.e.hev) ? nf(r.e.hev) : '–'}</td><td>${isNum(r.e.kilo) ? nf(r.e.kilo) : '–'}</td>
      <td>${r.done}/${activeIdx().length}</td><td><div class="bar" style="width:90px;display:inline-block;vertical-align:middle"><i style="width:${Math.round(r.comp * 100)}%"></i></div> ${pct(r.comp)}</td>
      <td><b>${nf(r.score)}</b></td><td>${isNum(r.e.hs) ? (r.score >= r.e.hs ? '✓' : '✗') : '–'}</td><td>${r.streak}</td>
      <td class="l" style="max-width:340px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#64748B">${esc(r.e.soz || r.e.not || '')}</td></tr>`).join('')
      : '<tr><td colspan="11" style="padding:30px;color:#64748B">Henüz kayıt yok.</td></tr>'}
    </tbody></table></div>`;
}

/* ---------- ANALİZ ---------- */
function renderAnalysis() {
  const tl = timeline(); const hs = habitStats(tl), ms = monthStats(tl), ws = weekStats(tl);
  const lastN = tl.reduce((m, r) => (r.entered ? r.n : m), 0); const curW = Math.max(1, Math.ceil(Math.max(lastN, diff(todayS(), settings().startDate) + 1) / 7));
  const cell = (v, f) => (v == null ? '–' : f(v));
  view().innerHTML = `
    <div class="page-head"><div><h1>Analiz</h1><div class="sub">Hedef bazlı başarı, aylık ve haftalık özet.</div></div></div>
    <div class="panel"><h2>Alışkanlık performansı</h2>${hs.length ? hs.map((h) => `<div class="hbar"><span>${esc(h.name)}</span><div class="bar"><i style="width:${Math.round(h.p * 100)}%;--c:${C.green}"></i></div><b>${pct(h.p)}</b></div>`).join('') : '<div class="sub">Ayarlar\'dan hedeflerini yaz.</div>'}</div>
    <div class="panel"><h2>Aylık özet</h2><div class="tbl-wrap" style="max-height:none"><table><thead><tr><th class="l">Ay</th><th>Başlangıç</th><th>Bitiş</th><th>Kayıtlı gün</th><th>Ort. motivasyon</th><th>Ort. heves</th><th>Ort. tamamlama</th><th>Başarılı gün</th><th>Ort. skor /10</th></tr></thead><tbody>
      ${ms.map((m) => `<tr><td class="l"><b>${m.label}</b></td><td>${fmtD(m.a)}</td><td>${fmtD(m.b)}</td><td>${m.entered}</td><td>${cell(m.mot, nf)}</td><td>${cell(m.hev, nf)}</td><td>${cell(m.comp, pct)}</td><td>${m.success}</td><td>${cell(m.score, nf)}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="panel"><h2>Haftalık özet</h2><div class="tbl-wrap"><table><thead><tr><th class="l">Hafta</th><th>Başlangıç</th><th>Bitiş</th><th>Kayıtlı gün</th><th>Ort. motivasyon</th><th>Ort. heves</th><th>Ort. tamamlama</th><th>Başarılı gün</th></tr></thead><tbody>
      ${ws.filter((w) => w.w <= curW).map((w) => `<tr><td class="l"><b>Hafta ${w.w}</b></td><td>${fmtD(w.a)}</td><td>${fmtD(w.b)}</td><td>${w.entered}</td><td>${cell(w.mot, nf)}</td><td>${cell(w.hev, nf)}</td><td>${cell(w.comp, pct)}</td><td>${w.success}</td></tr>`).join('')}</tbody></table></div></div>`;
}

/* ---------- ISI HARİTASI ---------- */
function heatColor(c) {
  if (c == null) return '#EEF2F6';
  const stops = [[0, [248, 180, 180]], [0.5, [253, 230, 138]], [1, [21, 128, 61]]];
  let a = stops[0], b = stops[1]; if (c > 0.5) { a = stops[1]; b = stops[2]; }
  const t = (c - a[0]) / (b[0] - a[0]);
  return `rgb(${a[1].map((x, i) => Math.round(x + (b[1][i] - x) * t)).join(',')})`;
}
function renderHeat() {
  const S = settings(), tl = timeline(); const startMon = mondayOf(S.startDate);
  let html = `<div class="heat" style="grid-template-columns:34px repeat(53,minmax(16px,1fr))"><div></div>`;
  for (let w = 0; w < 53; w++) {
    const ws = addD(startMon, w * 7); const d6 = pd(addD(ws, 6));
    html += `<div class="mo">${d6.getDate() <= 7 ? MON3[d6.getMonth()] : ''}</div>`;
  }
  for (let d = 0; d < 7; d++) {
    html += `<div class="dw">${DOW3[d]}</div>`;
    for (let w = 0; w < 53; w++) {
      const date = addD(startMon, w * 7 + d); const idx = diff(date, S.startDate);
      if (idx < 0 || idx >= NDAYS) { html += '<div></div>'; continue; }
      const r = tl[idx];
      html += `<div class="cell" data-open="${date}" style="background:${heatColor(r.comp)}" title="${fmtD(date)} — ${r.entered ? pct(r.comp) : 'kayıt yok'}"></div>`;
    }
  }
  html += '</div>';
  view().innerHTML = `<div class="page-head"><div><h1>Yıllık Isı Haritası</h1><div class="sub">Her kare bir gün; renk o günün hedef tamamlama oranı. Bir kareye tıklayınca o günün kaydı açılır.</div></div></div>
    <div class="panel">${html}<div class="legend"><span><i style="background:${heatColor(0)}"></i>%0</span><span><i style="background:${heatColor(0.5)}"></i>%50</span><span><i style="background:${heatColor(1)}"></i>%100</span><span><i style="background:#EEF2F6"></i>kayıt yok</span></div></div>`;
}

/* ---------- PLANLARIM ---------- */
function renderPlans() {
  const P = state.data.plans, S = settings(); const mon = state.planWeek || mondayOf(todayS());
  const wk = P.weeks[mon] || {};
  let grid = '<div class="week">' + DOW.map((d, i) => `<div class="dh">${d}<br><small>${shortD(addD(mon, i))}</small></div>`).join('');
  for (let r = 0; r < 8; r++) for (let d = 0; d < 7; d++) grid += `<textarea data-pc="${d}-${r}" placeholder="${r + 1}.">${esc(wk[`${d}-${r}`] || '')}</textarea>`;
  for (let d = 0; d < 7; d++) grid += `<div class="foc"><textarea data-pc="${d}-f" placeholder="★ Günün ana odağı">${esc(wk[`${d}-f`] || '')}</textarea></div>`;
  grid += '</div>';
  const goalRows = P.goals.map((g, i) => `<tr><td>${i + 1}</td><td class="l"><input type="text" data-g="title" data-i="${i}" value="${esc(g.title)}"></td>
    <td><select data-g="cat" data-i="${i}"><option value=""></option>${S.categories.map((c) => `<option ${g.cat === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></td>
    <td><input type="date" data-g="end" data-i="${i}" value="${esc(g.end || '')}"></td>
    <td><input type="number" min="0" max="100" step="5" data-g="progress" data-i="${i}" value="${esc(g.progress || 0)}" style="width:80px"> %</td>
    <td id="gr${i}"></td><td id="gs${i}"></td></tr>`).join('');
  view().innerHTML = `<div class="page-head"><div><h1>Planlarım</h1><div class="sub">Haftalık plan, uzun vadeli hedefler ve notlar.</div></div>
    <div class="date-nav"><button class="btn sec sm" data-act="prevWeek">◀</button><b>${fmtD(mon)} – ${fmtD(addD(mon, 6))}</b><button class="btn sec sm" data-act="nextWeek">▶</button><button class="btn sec sm" data-act="thisWeek">Bu hafta</button></div></div>
    <div class="panel"><h2>Haftalık plan</h2>${grid}</div>
    <div class="panel"><h2>Uzun vadeli hedefler</h2><div class="tbl-wrap" style="max-height:none"><table><thead><tr><th>#</th><th class="l">Hedef</th><th>Kategori</th><th>Bitiş tarihi</th><th>İlerleme</th><th>Kalan gün</th><th>Durum</th></tr></thead><tbody>${goalRows}</tbody></table></div></div>
    <div class="panel"><h2>Notlar / fikirler</h2><textarea data-pn="1" style="min-height:140px">${esc(P.notes || '')}</textarea></div>`;
  P.goals.forEach((_g, i) => refreshGoal(i));
}
function refreshGoal(i) {
  const g = state.data.plans.goals[i]; const rem = $(`#gr${i}`), st = $(`#gs${i}`); if (!rem) return;
  rem.textContent = g.end ? String(Math.max(0, diff(g.end, todayS()))) : '';
  let t = '';
  if (g.title) {
    if ((g.progress || 0) >= 100) t = '<span class="status-ok">Tamamlandı</span>';
    else if (g.end && g.end < todayS()) t = '<span class="status-late">Gecikti</span>';
    else t = '<span class="status-go">Devam ediyor</span>';
  }
  st.innerHTML = t;
}

/* ---------- AYARLAR ---------- */
function renderSettings() {
  const S = settings();
  view().innerHTML = `<div class="page-head"><div><h1>Ayarlar</h1><div class="sub">Başlık, başlangıç tarihi, hedeflerin ve yedekleme.</div></div></div>
    <div class="panel"><h2>Genel</h2><div class="sett-grid">
      <label class="f">Başlık<input type="text" data-s="title" value="${esc(S.title)}"></label>
      <label class="f">İsim / imza<input type="text" data-s="name" value="${esc(S.name)}"></label>
      <label class="f">Başlangıç tarihi (1. gün)<input type="date" data-s="startDate" value="${esc(S.startDate)}"></label>
      <label class="f">Başlangıç kilosu (kg)<input type="number" step="0.1" data-s="startWeight" value="${isNum(S.startWeight) ? S.startWeight : ''}"></label>
      <label class="f">Hedef kilo (kg)<input type="number" step="0.1" data-s="targetWeight" value="${isNum(S.targetWeight) ? S.targetWeight : ''}"></label>
      <label class="f">Başarılı gün eşiği (hedef tamamlama %)<input type="number" min="1" max="100" data-s="threshold" value="${esc(S.threshold)}"></label></div></div>
    <div class="panel"><h2>Günlük hedefler / alışkanlıklar (10 adede kadar, boş bırakırsan sayılmaz)</h2><div class="habit-grid">
      ${S.habits.map((h, i) => `<div class="h"><span>${i + 1}</span><input type="text" data-sh="${i}" value="${esc(h)}" placeholder="Hedef ${i + 1}"></div>`).join('')}</div>
      <div class="hint">Hedef adını değiştirdiğinde geçmiş kayıtlar aynı sıradaki hedefe bağlı kalır.</div></div>
    <div class="panel"><h2>Kategoriler (Planlarım için)</h2><label class="f">Virgülle ayır<input type="text" data-s="categories" value="${esc(S.categories.join(', '))}"></label></div>
    <div class="panel"><h2>Veri ve yedek</h2>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn" data-act="backup">💾 Yedek al (JSON)</button><button class="btn sec" data-act="restore">Yedeği geri yükle</button>
        <button class="btn sec" data-act="csv">Excel için dışa aktar (CSV)</button><button class="btn sec" data-act="demo">Örnek veri yükle</button>
        <button class="btn warn" data-act="wipe">Tüm verileri sil</button></div>
      <div class="hint" id="dataPath"></div></div>`;
  if (window.api) window.api.dataPath().then((p) => { const el = $('#dataPath'); if (el) el.textContent = 'Verilerin yalnızca ' + p + ' saklanır. Tarayıcı verilerini silersen kaybolur; ara sıra yedek al.'; });
}

/* ---------- dışa aktarma ---------- */
function exportCSV() {
  const S = settings(), tl = timeline().filter((r) => r.entered);
  const act = activeIdx();
  const q = (v) => { v = v == null ? '' : String(v).replace(/\./g, ','); return /[;"\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
  const qt = (v) => { v = v == null ? '' : String(v); return /[;"\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
  const head = ['Gün No', 'Tarih', 'Motivasyon', 'Heves', 'Kilo', 'Hedef skoru', 'Tahmini skor', ...act.map((i) => S.habits[i]), 'Tamamlanan', 'Tamamlama %', 'Gerçek skor', 'Hedefe ulaştı mı', 'Seri', 'Günün sözü', 'Minnettarım', 'Yarın ne yapacağım', 'Yarın daha iyi yapacağım şey', 'Hata', 'Notlar'];
  const lines = [head.map(qt).join(';')];
  tl.forEach((r) => {
    const e = r.e;
    lines.push([r.n, fmtD(r.date), q(e.mot), q(e.hev), q(e.kilo), q(e.hs), q(e.ts), ...act.map((i) => ((e.h || [])[i] === true ? '✓' : (e.h || [])[i] === false ? '✗' : '')),
      r.done, Math.round(r.comp * 100) + '%', q(r.score), isNum(e.hs) ? (r.score >= e.hs ? 'Evet' : 'Hayır') : '', r.streak,
      qt(e.soz), qt(e.minnet), qt(e.yarin), qt(e.daha), qt(e.hata), qt(e.not)].join(';'));
  });
  return '﻿' + lines.join('\r\n');
}
function loadDemo(silent) {
  if (!silent && !confirm('Mevcut verilerin örnek verilerle DEĞİŞTİRİLECEK. Devam edilsin mi?')) return;
  let s = 7; const rnd = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() || 1e-9)) * Math.cos(2 * Math.PI * rnd());
  const d = defaults(); const start = addD(todayS(), -45);
  Object.assign(d.settings, { startDate: start, startWeight: 86, targetWeight: 80 });
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const soz = ['Disiplin, motivasyonun bittiği yerde başlar.', 'Küçük adımlar büyük farklar yaratır.', 'Bugün yaptığın, yarının temelidir.', 'Vazgeçmek seçenek değil.', 'Düzen, özgürlüğün anahtarıdır.'];
  const minnet = ['Sağlığım ve ailem için.', 'Yeni bir güne uyanabildiğim için.', 'Beni destekleyen insanlar için.', 'Elimdeki fırsatlar için.'];
  const yarin = ['Sabah rutini + spor, ardından 2 saat odaklı çalışma.', 'Planı akşamdan hazırla, telefonu uzağa koy.', 'Kitap 20 sayfa, erken uyku.'];
  const daha = ['Daha erken uyumak.', 'Telefon süresini azaltmak.', 'Ertelememek.'];
  const hata = ['Akşam sosyal medyada vakit kaybettim.', 'Planı geç yaptım.', 'Su içmeyi unuttum.', ''];
  const not = ['Gün verimli geçti.', 'Biraz yorgundum ama bırakmadım.', '', 'Antrenman çok iyi gitti.'];
  for (let i = 0; i < 45; i++) {
    const p = 0.45 + 0.4 * i / 44; const clamp = (v) => Math.max(2, Math.min(10, Math.round(v)));
    const h = Array.from({ length: 10 }, () => rnd() < p);
    const done = h.filter(Boolean).length;
    d.days[addD(start, i)] = { mot: clamp(5 + i * 0.06 + gauss() * 1.2), hev: clamp(4.5 + i * 0.05 + gauss() * 1.3),
      kilo: i % 3 !== 2 ? Math.round((86 - 0.1 * i + gauss() * 0.25) * 10) / 10 : null, hs: 8,
      ts: Math.max(0, Math.min(10, done + pick([-1, 0, 1]))), h, soz: pick(soz), minnet: pick(minnet), yarin: pick(yarin), daha: pick(daha), hata: pick(hata), not: pick(not) };
  }
  const mon = mondayOf(todayS());
  d.plans.weeks[mon] = { '0-0': 'Proje planı', '0-1': 'Spor', '1-0': 'Kitap', '2-0': 'Odaklı çalışma', '4-0': 'Haftalık değerlendirme', '0-f': 'Planı oturt' };
  d.plans.goals[0] = { title: 'Hedef kiloya ulaş', cat: 'Sağlık', end: addD(todayS(), 75), progress: 30 };
  d.plans.goals[1] = { title: 'Yeni beceri öğren', cat: 'Eğitim', end: addD(todayS(), 170), progress: 15 };
  d.plans.goals[2] = { title: 'Birikim hedefi', cat: 'Finans', end: addD(todayS(), -15), progress: 60 };
  state.data = d; state.date = todayS(); state.planWeek = mon; save(true);
  if (!silent) { toast('Örnek veri yüklendi'); setView(state.view); }
}

/* ---------- olaylar ---------- */
async function onClick(ev) {
  const t = ev.target.closest('[data-act],[data-goal],[data-open],[data-view]'); if (!t) return;
  if (t.dataset.view) return setView(t.dataset.view);
  if (t.dataset.goal != null) return cycleGoal(Number(t.dataset.goal));
  if (t.dataset.open) return openDay(t.dataset.open);
  const a = t.dataset.act;
  if (a === 'today') openDay(todayS());
  else if (a === 'prevDay') { state.date = addD(state.date, -1); renderDay(); }
  else if (a === 'nextDay') { state.date = addD(state.date, 1); renderDay(); }
  else if (a === 'gotoToday') { state.date = todayS(); renderDay(); }
  else if (a === 'print') { buildPrint(state.date); setTimeout(() => window.print(), 100); }
  else if (a === 'pdf') { buildPrint(state.date); if (window.api) { const p = await window.api.printPDF(`Kirilmaz-Disiplin-${state.date}.pdf`); if (p) toast('PDF kaydedildi'); } }
  else if (a === 'prevWeek') { state.planWeek = addD(state.planWeek, -7); renderPlans(); }
  else if (a === 'nextWeek') { state.planWeek = addD(state.planWeek, 7); renderPlans(); }
  else if (a === 'thisWeek') { state.planWeek = mondayOf(todayS()); renderPlans(); }
  else if (a === 'csv') { const p = await window.api.exportFile(`Kirilmaz-Disiplin-Kayitlar-${todayS()}.csv`, exportCSV(), [{ name: 'CSV (Excel)', extensions: ['csv'] }]); if (p) toast('Dışa aktarıldı'); }
  else if (a === 'backup') { const p = await window.api.exportFile(`Kirilmaz-Disiplin-Yedek-${todayS()}.json`, JSON.stringify(state.data, null, 2), [{ name: 'Yedek dosyası', extensions: ['json'] }]); if (p) toast('Yedek alındı'); }
  else if (a === 'restore') {
    const raw = await window.api.importJSON(); if (!raw) return;
    try {
      const d = JSON.parse(raw); if (!d.settings || !d.days) throw new Error('bad');
      if (!confirm('Mevcut verilerin yedekteki verilerle DEĞİŞTİRİLECEK. Devam edilsin mi?')) return;
      state.data = migrate(d); save(true); toast('Yedek geri yüklendi'); setView('settings');
    } catch (e) { alert('Bu dosya geçerli bir yedek değil.'); }
  }
  else if (a === 'demo') loadDemo(false);
  else if (a === 'wipe') {
    if (confirm('TÜM kayıtların ve ayarların silinecek. Bu işlem geri alınamaz. Emin misin?')) { state.data = defaults(); save(true); toast('Veriler silindi'); setView('settings'); }
  }
}
function onInput(ev) {
  const t = ev.target; const d = t.dataset;
  if (d.f) return setField(d.f, t);
  if (d.sh != null) { settings().habits[Number(d.sh)] = t.value; return save(true); }
  if (d.s) {
    const S = settings();
    if (d.s === 'categories') S.categories = t.value.split(',').map((x) => x.trim()).filter(Boolean);
    else if (['startWeight', 'targetWeight'].includes(d.s)) { const v = parseFloat(t.value); S[d.s] = isNaN(v) ? null : v; }
    else if (d.s === 'threshold') { const v = parseInt(t.value, 10); S.threshold = isNaN(v) ? 70 : Math.min(100, Math.max(1, v)); }
    else if (d.s === 'startDate') { if (t.value) S.startDate = t.value; }
    else S[d.s] = t.value;
    return save(true);
  }
  if (d.pc) {
    const mon = state.planWeek; const P = state.data.plans; if (!P.weeks[mon]) P.weeks[mon] = {};
    P.weeks[mon][d.pc] = t.value; return save(true);
  }
  if (d.pn) { state.data.plans.notes = t.value; return save(true); }
  if (d.g) {
    const g = state.data.plans.goals[Number(d.i)];
    if (d.g === 'progress') { let v = parseFloat(t.value); v = isNaN(v) ? 0 : Math.min(100, Math.max(0, v)); g.progress = v; } else g[d.g] = t.value;
    refreshGoal(Number(d.i)); return save(true);
  }
}
function onChange(ev) {
  const t = ev.target;
  if (t.id === 'dDate' && t.value) { state.date = t.value; renderDay(); }
}

/* ---------- başlangıç ---------- */
async function init() {
  let raw = await store.load(); let data = null;
  try { data = raw ? migrate(JSON.parse(raw)) : null; } catch (e) { data = null; }
  state.data = data || defaults(); ilkHal = JSON.stringify(state.data); state.date = todayS(); state.planWeek = mondayOf(todayS());
  document.addEventListener('click', onClick);
  view().addEventListener('input', onInput);
  view().addEventListener('change', (ev) => { onChange(ev); if (ev.target.dataset.g === 'cat' || ev.target.dataset.g === 'end') onInput(ev); });
  window.__kd.setView = setView; window.__kd.loadDemo = loadDemo;
  setView('panel');
  // Ana sayfadaki "Bugünün hedefleri" aynı kaydı değiştirebilir: değişince yeniden oku, eskisini üstüne yazma
  const tazele = async () => { try { const r = await store.load(); state.data = r ? migrate(JSON.parse(r)) : defaults(); ilkHal = JSON.stringify(state.data); clearTimeout(saveT); setView(state.view); } catch (e) { /* eldeki veri kalır */ } };
  window.addEventListener('storage', (e) => { if (e.key === 'kd-data') tazele(); });
  window.addEventListener('pageshow', (e) => { if (e.persisted) tazele(); });
}
init();
