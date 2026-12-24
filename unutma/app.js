'use strict';
/* Unutma — arayüz */
const U = window.UCore;
const K = U.KATEGORILER;
window.__u = { hatalar: [] };
window.addEventListener('error', (e) => window.__u.hatalar.push(String(e.message)));
window.addEventListener('unhandledrejection', (e) => window.__u.hatalar.push(String(e.reason)));

const S = { data: null, view: 'panel', q: '', filtre: {}, fotoKlasoru: '', veriYolu: '', klasor: '', surum: '', ay: null, charts: [] };

/* ---------- yardımcılar ---------- */
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const para = (n) => (n == null || n === '' || isNaN(n) ? '' : `${Number(n).toLocaleString('tr-TR', { maximumFractionDigits: 2 })} ${S.data.ayarlar.paraBirimi || 'TL'}`);
const low = (s) => String(s || '').toLocaleLowerCase('tr-TR');
const kayitlar = () => S.data.kayitlar;
const bul = (id) => kayitlar().find((k) => k.id === id);
const fotoUrl = (ad) => window.api.fotoUrl(ad);

let saveT = null;
function kaydet(yavas = false) {
  clearTimeout(saveT);
  const go = () => window.api.kaydet(S.data).catch((e) => toast('Kaydedilemedi: ' + e.message));
  if (!yavas) return go();
  saveT = setTimeout(go, 400);
  return Promise.resolve();
}

function toast(msg, geriAl) {
  const t = $('#toast');
  t.innerHTML = `<span>${esc(msg)}</span>${geriAl ? '<button>Geri al</button>' : ''}`;
  t.classList.add('on');
  if (geriAl) $('button', t).onclick = () => { geriAl(); t.classList.remove('on'); };
  clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), geriAl ? 6000 : 2600);
}
function anlik() { const snap = JSON.stringify(S.data.kayitlar); return () => { S.data.kayitlar = JSON.parse(snap); kaydet(); render(); }; }

/* ---------- alan tanımları ---------- */
const BELGE_ON = [['Ehliyet', 'yok'], ['Kimlik kartı', 'yok'], ['Pasaport', 'yok'], ['Araç muayenesi', 'yil2'], ['Trafik sigortası', 'yil'], ['Kasko', 'yil'], ['DASK', 'yil'], ['Konut sigortası', 'yil'], ['Sağlık sigortası', 'yil'], ['MTV (Ocak taksidi)', 'yil'], ['Kira sözleşmesi', 'yil']];
const ABONE_ON = [['Netflix', 'abonelik'], ['Spotify', 'abonelik'], ['YouTube Premium', 'abonelik'], ['Disney+', 'abonelik'], ['Amazon Prime', 'abonelik'], ['iCloud / Google One', 'abonelik'], ['Spor salonu', 'abonelik'], ['Elektrik', 'fatura'], ['Su', 'fatura'], ['Doğalgaz', 'fatura'], ['İnternet', 'fatura'], ['Cep telefonu', 'fatura'], ['Aidat', 'fatura'], ['Kira', 'fatura']];
const BAKIM_ON = [['Kombi bakımı', 'yil', 1], ['Su arıtma filtresi', 'ay', 6], ['Klima temizliği', 'yil', 1], ['Petek temizliği', 'yil', 2], ['Araç periyodik bakım / yağ', 'yil', 1], ['Lastik değişimi (yazlık/kışlık)', 'ay', 6], ['Duman dedektörü pili', 'yil', 1], ['Buzdolabı arkası temizliği', 'ay', 6], ['Çamaşır makinesi temizliği', 'ay', 1], ['Bitki gübresi', 'ay', 1]];
const YERLER = ['Buzdolabı', 'Dondurucu', 'Kiler / dolap'];
const TEKRAR_TUR = [['yok', 'Tekrarlamaz'], ['gun', 'günde bir'], ['hafta', 'haftada bir'], ['ay', 'ayda bir'], ['yil', 'yılda bir']];

const ALANLAR = {
  garanti: [
    { k: 'baslik', l: 'Ürün adı', t: 'text', req: true, ph: 'Ör. Çamaşır makinesi' },
    { row: [{ k: 'marka', l: 'Marka / model', t: 'text', ph: 'Ör. Arçelik 9 kg' }, { k: 'magaza', l: 'Nereden alındı', t: 'text', ph: 'Mağaza veya site' }] },
    { row: [{ k: 'alis', l: 'Alış tarihi', t: 'date', req: true }, { k: 'garantiAy', l: 'Garanti süresi (ay)', t: 'number', min: 1, def: 24 }] },
    { calc: 'garanti' },
    { row: [{ k: 'tutar', l: 'Fiyatı', t: 'number', min: 0, step: '0.01' }, { k: 'seriNo', l: 'Seri numarası', t: 'text' }] },
    { k: 'fotograflar', l: 'Fiş ve garanti belgesi fotoğrafları', t: 'photos' },
    { k: 'notlar', l: 'Notlar', t: 'textarea', ph: 'Servis telefonu, uzatılmış garanti vb.' }
  ],
  belge: [
    { presets: 'belge' },
    { k: 'baslik', l: 'Belge', t: 'text', req: true, ph: 'Ör. Trafik sigortası' },
    { row: [{ k: 'tarih', l: 'Bitiş / son tarih', t: 'date', req: true }, { k: 'kurum', l: 'Kurum / şirket', t: 'text', ph: 'Ör. sigorta şirketi' }] },
    { row: [{ k: 'tekrar', l: 'Yenilenme sıklığı', t: 'tekrar', def: { tur: 'yok', aralik: 1 } }, { k: 'tutar', l: 'Son ödenen tutar', t: 'number', min: 0, step: '0.01' }] },
    { k: 'fotograflar', l: 'Belge fotoğrafları', t: 'photos' },
    { k: 'notlar', l: 'Notlar', t: 'textarea', ph: 'Poliçe no, acente telefonu vb.' }
  ],
  abonelik: [
    { presets: 'abonelik' },
    { row: [{ k: 'baslik', l: 'Ad', t: 'text', req: true, ph: 'Ör. Netflix' }, { k: 'tur', l: 'Tür', t: 'select', opts: [['abonelik', 'Abonelik'], ['fatura', 'Fatura']], def: 'abonelik' }] },
    { row: [{ k: 'tutar', l: 'Tutar', t: 'number', min: 0, step: '0.01', req: true }, { k: 'tekrar', l: 'Ödeme sıklığı', t: 'tekrar', def: { tur: 'ay', aralik: 1 }, noYok: true }] },
    { row: [{ k: 'tarih', l: 'Sonraki ödeme günü', t: 'date', req: true }, { k: 'odeme', l: 'Ödeme yöntemi', t: 'text', ph: 'Ör. Kredi kartı' }] },
    { k: 'otomatik', l: 'Otomatik ödeniyor (tarih geçince kendiliğinden bir sonraki döneme geçsin)', t: 'check' },
    { k: 'notlar', l: 'Notlar', t: 'textarea', ph: 'Abone no, iptal yöntemi vb.' }
  ],
  bakim: [
    { presets: 'bakim' },
    { k: 'baslik', l: 'Bakım', t: 'text', req: true, ph: 'Ör. Kombi bakımı' },
    { row: [{ k: 'son', l: 'Son yapıldığı tarih', t: 'date' }, { k: 'tekrar', l: 'Ne sıklıkla', t: 'tekrar', def: { tur: 'yil', aralik: 1 }, noYok: true }] },
    { row: [{ k: 'tarih', l: 'Sonraki tarih', t: 'date', req: true, hint: 'Son yapılma tarihini girersen kendiliğinden hesaplanır' }, { k: 'tutar', l: 'Yaklaşık maliyet', t: 'number', min: 0, step: '0.01' }] },
    { k: 'usta', l: 'Kim yapıyor', t: 'text', ph: 'Ör. Servis / usta adı ve telefonu' },
    { k: 'notlar', l: 'Notlar', t: 'textarea' }
  ],
  mutfak: [
    { k: 'baslik', l: 'Ürün', t: 'text', req: true, ph: 'Ör. Süt' },
    { row: [{ k: 'tarih', l: 'Son kullanma tarihi', t: 'date', req: true, quick: true }, { k: 'yer', l: 'Nerede', t: 'select', opts: YERLER.map((y) => [y, y]), def: 'Buzdolabı' }] },
    { k: 'adet', l: 'Adet / miktar', t: 'text', ph: 'Ör. 2 kutu' },
    { k: 'notlar', l: 'Notlar', t: 'textarea' }
  ]
};

/* ---------- yükleme ---------- */
async function basla() {
  const r = await window.api.yukle();
  S.data = r.data; S.fotoKlasoru = r.fotoKlasoru; S.veriYolu = r.veriYolu; S.klasor = r.klasor; S.surum = r.surum;
  otomatikIlerle();
  const d = new Date(); S.ay = { y: d.getFullYear(), m: d.getMonth() };
  render();
  window.api.gitDinle((id) => git(id));
  $('#q').addEventListener('input', (e) => { S.q = e.target.value.trim(); renderView(); });
  $('#addBtn').onclick = () => yeniEkle();
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#q').focus(); $('#q').select(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'n') { e.preventDefault(); yeniEkle(); }
    else if (e.key === 'Escape') { if (!$('#lightbox').hidden) kapatLb(); else if (!$('#modal').hidden) kapatModal(); else if (S.q) { $('#q').value = ''; S.q = ''; renderView(); } }
  });
  setInterval(() => { if ($('#modal').hidden) { otomatikIlerle(); render(); } }, 30 * 60 * 1000);
}

function otomatikIlerle() {
  const t = U.today(); let degisti = false;
  for (const k of kayitlar()) {
    if (k.kategori !== 'abonelik' || !k.otomatik || k.arsiv || !U.isDate(k.tarih)) continue;
    let g = 0;
    while (k.tarih < t && g++ < 200) {
      (k.gecmis = k.gecmis || []).push({ tarih: k.tarih, tutar: Number(k.tutar) || 0, not: 'otomatik' });
      const n = U.step(k.tarih, k.tekrar); if (!n) break; k.tarih = n; degisti = true;
    }
    if (k.gecmis && k.gecmis.length > 120) k.gecmis = k.gecmis.slice(-120);
  }
  if (degisti) kaydet();
}

/* ---------- çizim ---------- */
const NAV = [['panel', '🏠', 'Genel bakış'], ['sep'], ['garanti'], ['belge'], ['abonelik'], ['bakim'], ['mutfak'], ['sep'], ['takvim', '📅', 'Takvim'], ['ayarlar', '⚙️', 'Ayarlar']];

function render() { renderNav(); renderView(); }

function sayac(kat) {
  return kayitlar().filter((k) => k.kategori === kat && U.aktif(k) && ['gecti', 'acil'].includes(U.durum(k).seviye)).length;
}
function renderNav() {
  $('#nav').innerHTML = NAV.map(([id, ic, lb]) => {
    if (id === 'sep') return '<div class="nav-sep"></div>';
    let badge = '';
    if (K[id]) {
      ic = K[id].ikon; lb = K[id].ad;
      const hot = sayac(id); const n = kayitlar().filter((k) => k.kategori === id && !k.arsiv).length;
      badge = hot ? `<span class="badge hot">${hot}</span>` : n ? `<span class="badge">${n}</span>` : '';
    }
    return `<button class="nav-item ${S.view === id && !S.q ? 'on' : ''}" data-v="${id}"><span class="ic">${ic}</span><span class="lb">${esc(lb)}</span>${badge}</button>`;
  }).join('');
  $$('#nav [data-v]').forEach((b) => { b.onclick = () => { S.q = ''; $('#q').value = ''; S.view = b.dataset.v; render(); $('#view').scrollTop = 0; }; });
  const aylik = kayitlar().reduce((a, k) => a + U.aylikTutar(k), 0);
  $('#sideFoot').innerHTML = `<div>Aylık sabit gider</div><b style="font-size:17px">${para(Math.round(aylik)) || '0 TL'}</b><div style="margin-top:8px">${U.fmtLong(U.today())}</div>`;
}

function baslik(h, p) { $('#topTitle').innerHTML = `<h1>${esc(h)}</h1>${p ? `<p>${esc(p)}</p>` : ''}`; }

function renderView() {
  S.charts.forEach((c) => c.destroy()); S.charts = [];
  renderNav();
  const v = $('#view');
  if (S.q) { baslik('Arama', `"${S.q}" için sonuçlar`); v.innerHTML = gorunumArama(); baglaSatirlar(v); return; }
  const f = { panel: gorunumPanel, garanti: gorunumGaranti, belge: gorunumBelge, abonelik: gorunumAbonelik, bakim: gorunumBakim, mutfak: gorunumMutfak, takvim: gorunumTakvim, ayarlar: gorunumAyarlar }[S.view] || gorunumPanel;
  v.innerHTML = f();
  baglaSatirlar(v);
  const after = { panel: sonraPanel, abonelik: sonraAbonelik, ayarlar: sonraAyarlar, takvim: sonraTakvim, mutfak: sonraMutfak }[S.view];
  if (after) after();
  $$('[data-filtre]', v).forEach((b) => { b.onclick = () => { S.filtre[S.view] = b.dataset.filtre; renderView(); }; });
  $$('[data-git]', v).forEach((b) => { b.onclick = () => { S.view = b.dataset.git; render(); }; });
  $$('[data-yeni]', v).forEach((b) => { b.onclick = () => formAc(b.dataset.yeni); });
}

/* satır ve aksiyonlar */
function altBilgi(k) {
  const p = [];
  if (k.kategori === 'garanti') { if (k.marka) p.push(k.marka); if (k.magaza) p.push(k.magaza); p.push(`Alış ${U.fmt(k.alis)}`); }
  if (k.kategori === 'belge') { if (k.kurum) p.push(k.kurum); p.push(U.tekrarMetni(k.tekrar)); }
  if (k.kategori === 'abonelik') { p.push(k.tur === 'fatura' ? 'Fatura' : 'Abonelik'); p.push(U.tekrarMetni(k.tekrar)); if (k.otomatik) p.push('Otomatik'); if (k.odeme) p.push(k.odeme); }
  if (k.kategori === 'bakim') { p.push(U.tekrarMetni(k.tekrar)); if (k.son) p.push(`Son: ${U.fmt(k.son)}`); if (k.usta) p.push(k.usta); }
  if (k.kategori === 'mutfak') { if (k.yer) p.push(k.yer); if (k.adet) p.push(k.adet); }
  return p.join(' · ');
}
function pillMetin(k, d) {
  if (k.kategori === 'garanti' && d.seviye === 'bitti') return 'Garanti bitti';
  if (k.kategori === 'mutfak' && d.gun < 0) return 'Tarihi geçti';
  return U.gunMetni(d.gun);
}
function aksiyonBtn(k) {
  const m = { abonelik: ['odendi', '✓ Ödendi'], bakim: ['yapildi', '✓ Yapıldı'], belge: ['yenilendi', '↻ Yeniledim'], mutfak: ['bitti', '✓ Bitti'] }[k.kategori];
  return m ? `<button class="btn sm ok" data-act="${m[0]}" data-id="${k.id}">${m[1]}</button>` : '';
}
function satir(k, opt = {}) {
  const c = K[k.kategori]; const d = U.durum(k);
  return `<div class="row clk" data-row="${k.id}" style="--cc:${c.renk}">
    <div class="cat-ic">${c.ikon}</div>
    <div class="tx"><b>${esc(k.baslik)}</b><small>${esc(opt.kat && k.kategori !== 'abonelik' ? c.tekil + ' · ' + altBilgi(k) : altBilgi(k))}</small></div>
    ${k.tutar && k.kategori !== 'mutfak' ? `<div class="amt">${para(k.tutar)}</div>` : ''}
    <div class="datecol"><span class="pill ${d.seviye}">${pillMetin(k, d)}</span><small>${U.fmt(k.tarih)}</small></div>
    <div class="acts">${opt.aksiyon === false ? '' : aksiyonBtn(k)}</div>
  </div>`;
}
function baglaSatirlar(root) {
  $$('[data-row]', root).forEach((r) => { r.onclick = (e) => { if (e.target.closest('button')) return; formAc(null, r.dataset.row); }; });
  $$('[data-act]', root).forEach((b) => { b.onclick = (e) => { e.stopPropagation(); aksiyon(b.dataset.act, b.dataset.id); }; });
  $$('[data-foto]', root).forEach((b) => { b.onclick = (e) => { e.stopPropagation(); const k = bul(b.dataset.foto); if (k && k.fotograflar && k.fotograflar.length) acLb(k.fotograflar, 0); else formAc(null, b.dataset.foto); }; });
}

function aksiyon(tur, id) {
  const k = bul(id); if (!k) return;
  const geri = anlik();
  if (tur === 'odendi') {
    (k.gecmis = k.gecmis || []).push({ tarih: k.tarih, tutar: Number(k.tutar) || 0, odeme: U.today() });
    k.tarih = U.step(k.tarih, k.tekrar) || k.tarih;
    toast(`${k.baslik} ödendi. Sonraki: ${U.fmt(k.tarih)}`, geri);
  } else if (tur === 'yapildi') {
    (k.gecmis = k.gecmis || []).push({ tarih: U.today(), tutar: Number(k.tutar) || 0 });
    k.son = U.today(); k.tarih = U.step(k.son, k.tekrar) || k.tarih;
    toast(`${k.baslik} yapıldı. Sonraki: ${U.fmt(k.tarih)}`, geri);
  } else if (tur === 'yenilendi') {
    const n = U.step(k.tarih, k.tekrar);
    if (!n) { formAc(null, id, 'tarih'); return; }
    (k.gecmis = k.gecmis || []).push({ tarih: k.tarih, tutar: Number(k.tutar) || 0 });
    k.tarih = n; toast(`${k.baslik} yenilendi. Yeni bitiş: ${U.fmt(k.tarih)}`, geri);
  } else if (tur === 'bitti') {
    S.data.kayitlar = kayitlar().filter((x) => x.id !== id);
    toast(`${k.baslik} listeden çıkarıldı`, geri);
  }
  kaydet(); render();
}

/* ---------- panel ---------- */
function yaklasanlar(gunSiniri = 45) {
  return kayitlar().filter((k) => {
    if (!U.aktif(k)) return false;
    const d = U.durum(k);
    if (d.seviye === 'bitti') return false;
    if (d.gun < -60) return false;
    return d.gun <= gunSiniri;
  }).sort((a, b) => (a.tarih < b.tarih ? -1 : a.tarih > b.tarih ? 1 : 0));
}
function gorunumPanel() {
  const ad = S.data.ayarlar.ad;
  const saat = new Date().getHours();
  const selam = saat < 6 ? 'İyi geceler' : saat < 12 ? 'Günaydın' : saat < 18 ? 'İyi günler' : 'İyi akşamlar';
  baslik('Genel bakış', U.fmtLong(U.today()));
  if (!kayitlar().length) return bosPanel(selam, ad);
  const ak = kayitlar().filter(U.aktif).map((k) => [k, U.durum(k)]);
  const gecti = ak.filter(([k, d]) => d.seviye === 'gecti' && d.gun >= -60).length;
  const hafta = ak.filter(([k, d]) => d.gun >= 0 && d.gun <= 7 && d.seviye !== 'bitti').length;
  const ay = ak.filter(([k, d]) => d.gun > 7 && d.gun <= 30).length;
  const aylik = kayitlar().reduce((a, k) => a + U.aylikTutar(k), 0);
  const garantiAktif = kayitlar().filter((k) => k.kategori === 'garanti' && U.aktif(k) && U.durum(k).gun >= 0).length;
  const liste = yaklasanlar(45);
  const ozet = gecti ? `${gecti} işin tarihi geçmiş, önce onlara bak.` : hafta ? `Bu hafta ${hafta} şey var, hepsi aşağıda.` : 'Bu hafta yapılacak acil bir şey yok.';
  return `
  <div class="hello"><div><h2>${selam}${ad ? ', ' + esc(ad) : ''} 👋</h2><p>${ozet}</p></div></div>
  <div class="stats">
    <div class="card stat red"><div class="k">Tarihi geçen</div><div class="v">${gecti}</div><div class="s">hemen ilgilen</div></div>
    <div class="card stat amber"><div class="k">7 gün içinde</div><div class="v">${hafta}</div><div class="s">bu hafta yaklaşanlar</div></div>
    <div class="card stat"><div class="k">30 gün içinde</div><div class="v">${ay}</div><div class="s">bu ay sırada olanlar</div></div>
    <div class="card stat hl-brand"><div class="k">Aylık sabit gider</div><div class="v" style="font-size:26px">${para(Math.round(aylik)) || '0 TL'}</div><div class="s">${garantiAktif} ürünün garantisi devam ediyor</div></div>
  </div>
  <div class="grid2">
    <div class="card"><div class="card-h"><h2>Yaklaşanlar</h2><small>Önümüzdeki 45 gün ve gecikenler</small></div>
      <div class="card-b">${liste.length ? liste.slice(0, 14).map((k) => satir(k, { kat: true })).join('') + (liste.length > 14 ? `<p class="muted" style="margin:10px 6px 0">+${liste.length - 14} kayıt daha. Takvimde hepsini görebilirsin.</p>` : '') : '<div class="empty"><div class="e">🌿</div><h3>Önümüzdeki 45 günde hiçbir şey yok</h3><p>Rahat ol, bir şey yaklaşınca burada ve bildirimde göreceksin.</p></div>'}</div></div>
    <div class="stack">
      <div class="card"><div class="card-h"><h2>Bölümler</h2></div><div class="card-b"><div class="cats">${Object.entries(K).map(([id, c]) => {
        const ks = kayitlar().filter((k) => k.kategori === id && U.aktif(k));
        const sira = ks.filter((k) => U.durum(k).gun >= 0).sort((a, b) => (a.tarih < b.tarih ? -1 : 1))[0];
        return `<button class="cat-tile" data-git="${id}" style="--cc:${c.renk}"><span class="t"><span class="cat-ic" style="width:30px;height:30px;font-size:15px">${c.ikon}</span>${esc(c.ad)}</span><span class="n">${ks.length} kayıt${sira ? ` · sıradaki: ${esc(sira.baslik)}, ${U.gunMetni(U.durum(sira).gun).toLocaleLowerCase('tr-TR')}` : ''}</span></button>`;
      }).join('')}</div></div></div>
      <div class="card"><div class="card-h"><h2>Önümüzdeki 6 ay ödemeler</h2><small>abonelik + fatura</small></div><div class="card-b"><div class="chart-box"><canvas id="c6"></canvas></div></div></div>
    </div>
  </div>`;
}
function bosPanel(selam, ad) {
  return `<div class="hello"><div><h2>${selam}${ad ? ', ' + esc(ad) : ''} 👋</h2><p>Unutma'ya hoş geldin. Hayatındaki bütün son tarihleri buraya ekle, gerisini ben hatırlarım.</p></div></div>
  <div class="card" style="padding:26px">
    <h2 style="font-size:19px;margin-bottom:6px">Nereden başlamak istersin?</h2><p class="muted" style="margin:0 0 16px">İlk kaydını ekle. İstersen önce örnek verilerle uygulamayı gezebilirsin (Ayarlar'dan tek tuşla silinir).</p>
    <div class="kat-pick">${Object.entries(K).map(([id, c]) => `<button data-yeni="${id}" style="--cc:${c.renk}"><span class="cat-ic">${c.ikon}</span>${esc(c.tekil)}</button>`).join('')}</div>
    <button class="btn" id="ornekBtn">Örnek verilerle dene</button>
  </div>`;
}
function sonraPanel() {
  const ob = $('#ornekBtn'); if (ob) ob.onclick = () => { ornekYukle(); toast('Örnek veriler yüklendi'); };
  const cv = $('#c6'); if (!cv) return;
  const t = U.today(); const bas = t.slice(0, 8) + '01';
  const bit = U.addDays(U.addMonths(bas, 6), -1);
  const od = U.gelecekOdemeler(kayitlar(), t, bit);
  const aylar = []; for (let i = 0; i < 6; i++) aylar.push(U.addMonths(bas, i).slice(0, 7));
  const top = aylar.map((a) => od.filter((o) => o.tarih.slice(0, 7) === a).reduce((s, o) => s + o.tutar, 0));
  S.charts.push(new Chart(cv, {
    type: 'bar',
    data: { labels: aylar.map((a) => U.AYLAR[Number(a.slice(5)) - 1].slice(0, 3)), datasets: [{ data: top, backgroundColor: aylar.map((_, i) => (i === 0 ? '#F06A3F' : '#F3A98F')), borderRadius: 7, maxBarThickness: 38 }] },
    options: chartOpts((v) => para(Math.round(v)), true)
  }));
}
function chartOpts(fmt, bar) {
  const ink = getComputedStyle(document.body).getPropertyValue('--mut').trim() || '#666';
  const line = getComputedStyle(document.body).getPropertyValue('--line').trim() || '#ddd';
  return {
    responsive: true, maintainAspectRatio: false, animation: { duration: 300 },
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ' ' + fmt(c.parsed.y != null ? c.parsed.y : c.parsed) } } },
    scales: bar ? { x: { grid: { display: false }, ticks: { color: ink } }, y: { beginAtZero: true, grid: { color: line }, border: { display: false }, ticks: { color: ink, callback: (v) => fmt(v), maxTicksLimit: 5 } } } : undefined
  };
}

/* ---------- kategori sayfaları ---------- */
function filtreBar(secenekler, sagda = '') {
  const cur = S.filtre[S.view] || secenekler[0][0];
  return `<div class="toolbar"><div class="chips">${secenekler.map(([id, lb, n]) => `<button class="chip ${cur === id ? 'on' : ''}" data-filtre="${id}">${esc(lb)}${n != null ? ` · ${n}` : ''}</button>`).join('')}</div><div class="sp"></div>${sagda}</div>`;
}
function bos(kat, metin) {
  const c = K[kat];
  return `<div class="card empty"><div class="e">${c.ikon}</div><h3>${esc(metin[0])}</h3><p>${esc(metin[1])}</p><button class="btn primary" data-yeni="${kat}">＋ ${esc(c.tekil)} ekle</button></div>`;
}
const sirala = (a) => a.sort((x, y) => (x.tarih < y.tarih ? -1 : x.tarih > y.tarih ? 1 : 0));

function gorunumGaranti() {
  baslik(K.garanti.ad, 'Fişler, garanti belgeleri ve bitiş tarihleri');
  const all = kayitlar().filter((k) => k.kategori === 'garanti');
  if (!all.length) return bos('garanti', ['Henüz ürün eklemedin', 'Yeni bir şey aldığında fişinin ve garanti belgesinin fotoğrafını ekle. Bozulduğunda aramakla uğraşmazsın, garantisi bitmeden de haber veririm.']);
  const dev = all.filter((k) => U.durum(k).gun >= 0); const yak = dev.filter((k) => U.durum(k).gun <= 90); const bit = all.filter((k) => U.durum(k).gun < 0);
  const f = S.filtre.garanti || 'devam';
  const list = f === 'devam' ? dev : f === 'yakin' ? yak : f === 'bitti' ? bit : all;
  const toplam = dev.reduce((a, k) => a + (Number(k.tutar) || 0), 0);
  return filtreBar([['devam', 'Garantisi devam eden', dev.length], ['yakin', '90 gün içinde bitecek', yak.length], ['bitti', 'Garantisi biten', bit.length], ['hepsi', 'Hepsi', all.length]], toplam ? `<span class="muted">Garantideki ürünlerin değeri: <b style="color:var(--ink)">${para(toplam)}</b></span>` : '') +
    (list.length ? `<div class="gcards">${sirala([...list]).map(gKart).join('')}</div>` : '<div class="card empty"><div class="e">✨</div><h3>Bu filtrede ürün yok</h3></div>');
}
function gKart(k) {
  const d = U.durum(k); const f = k.fotograflar || [];
  const top = Math.max(1, U.diff(k.tarih, k.alis || k.tarih)); const gecen = Math.min(top, Math.max(0, U.diff(U.today(), k.alis || k.tarih)));
  const oran = Math.round((gecen / top) * 100);
  const renk = d.seviye === 'bitti' ? 'var(--gray)' : d.gun <= 7 ? 'var(--red)' : d.gun <= 90 ? 'var(--amber)' : 'var(--green)';
  return `<div class="card gcard" data-id="${k.id}" data-row="${k.id}" style="cursor:pointer">
    <div class="gthumb" data-foto="${k.id}">${f.length ? `<img src="${fotoUrl(f[0])}" alt="">${f.length > 1 ? `<span class="cnt">📷 ${f.length}</span>` : ''}` : '<div class="none"><span>🧾</span>Fiş / belge fotoğrafı ekle</div>'}<span class="pill ${d.seviye}">${pillMetin(k, d)}</span></div>
    <div class="gbody"><b>${esc(k.baslik)}</b><span class="meta">${esc([k.marka, k.magaza].filter(Boolean).join(' · ') || '—')}</span>
      <div class="gbar"><i style="width:${oran}%;background:${renk}"></i></div>
      <span class="meta">${U.fmt(k.alis)} → <b style="color:var(--ink)">${U.fmt(k.tarih)}</b>${k.tutar ? ` · ${para(k.tutar)}` : ''}</span></div>
  </div>`;
}

function gorunumBelge() {
  baslik(K.belge.ad, 'Ehliyet, pasaport, muayene, sigorta ve diğer süreli belgeler');
  const all = kayitlar().filter((k) => k.kategori === 'belge');
  if (!all.length) return bos('belge', ['Henüz belge eklemedin', 'Ehliyetin, pasaportun, araç muayenen ve sigortaların bitiş tarihlerini ekle. 30, 7 ve 1 gün kala hatırlatırım.']);
  const yak = all.filter((k) => U.durum(k).gun >= 0 && U.durum(k).gun <= 30); const gec = all.filter((k) => U.durum(k).gun < 0);
  const f = S.filtre.belge || 'hepsi';
  const list = f === 'yakin' ? yak : f === 'gecti' ? gec : all;
  return filtreBar([['hepsi', 'Hepsi', all.length], ['yakin', '30 gün içinde', yak.length], ['gecti', 'Süresi geçen', gec.length]]) +
    (list.length ? `<div class="card list">${sirala([...list]).map((k) => satir(k)).join('')}</div>` : '<div class="card empty"><div class="e">✅</div><h3>Bu filtrede belge yok</h3></div>');
}

function gorunumAbonelik() {
  baslik(K.abonelik.ad, 'Düzenli ödemeler, yenileme günleri ve aylık toplam');
  const all = kayitlar().filter((k) => k.kategori === 'abonelik' && !k.arsiv);
  if (!all.length) return bos('abonelik', ['Henüz abonelik veya fatura yok', 'Netflix, Spotify, telefon, internet, elektrik… Hepsini ekle. Ayda ne kadar ödediğini görür, yenileme gününden önce haber alırsın.']);
  const aylik = all.reduce((a, k) => a + U.aylikTutar(k), 0);
  const t = U.today(); const ayBit = U.addDays(U.addMonths(t.slice(0, 8) + '01', 1), -1);
  const kalan = U.gelecekOdemeler(all, t, ayBit);
  const f = S.filtre.abonelik || 'hepsi';
  const list = f === 'hepsi' ? all : all.filter((k) => (k.tur || 'abonelik') === f);
  return `<div class="sumbar">
      <div class="card stat hl-brand"><div class="k">Aylık toplam</div><div class="v" style="font-size:28px">${para(Math.round(aylik))}</div><div class="s">${all.length} düzenli ödeme</div></div>
      <div class="card stat"><div class="k">Yıllık toplam</div><div class="v" style="font-size:28px">${para(Math.round(aylik * 12))}</div><div class="s">bu gidişle bir yılda</div></div>
      <div class="card stat amber"><div class="k">Bu ay kalan ödemeler</div><div class="v" style="font-size:28px">${para(Math.round(kalan.reduce((a, o) => a + o.tutar, 0))) || '0 TL'}</div><div class="s">${kalan.length} ödeme, ay sonuna kadar</div></div>
    </div>` + filtreBar([['hepsi', 'Hepsi', all.length], ['abonelik', 'Abonelikler', all.filter((k) => (k.tur || 'abonelik') === 'abonelik').length], ['fatura', 'Faturalar', all.filter((k) => k.tur === 'fatura').length]]) +
    `<div class="grid2"><div class="card list">${list.length ? sirala([...list]).map((k) => satir(k)).join('') : '<div class="empty">Bu filtrede kayıt yok</div>'}</div>
     <div class="card"><div class="card-h"><h2>Para nereye gidiyor?</h2><small>aylık ortalama</small></div><div class="card-b"><div class="chart-box" style="height:260px"><canvas id="cpie"></canvas></div><div id="pieLeg" style="margin-top:12px"></div></div></div></div>`;
}
const PAL = ['#F06A3F', '#7C5CFF', '#2563EB', '#DB2777', '#0D9488', '#D98A00', '#94A3B8'];
function sonraAbonelik() {
  const cv = $('#cpie'); if (!cv) return;
  const all = kayitlar().filter((k) => k.kategori === 'abonelik' && !k.arsiv).map((k) => [k.baslik, U.aylikTutar(k)]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]);
  const top = all.slice(0, 6); const diger = all.slice(6).reduce((a, x) => a + x[1], 0); if (diger) top.push(['Diğer', diger]);
  const tot = top.reduce((a, x) => a + x[1], 0) || 1;
  S.charts.push(new Chart(cv, { type: 'doughnut', data: { labels: top.map((x) => x[0]), datasets: [{ data: top.map((x) => Math.round(x[1])), backgroundColor: PAL, borderWidth: 0 }] }, options: Object.assign(chartOpts((v) => para(v)), { cutout: '62%' }) }));
  $('#pieLeg').innerHTML = top.map((x, i) => `<div class="row" style="padding:6px 2px"><span style="width:11px;height:11px;border-radius:3px;background:${PAL[i]}"></span><div class="tx"><b style="font-weight:500">${esc(x[0])}</b></div><span class="muted">%${Math.round((x[1] / tot) * 100)}</span><span class="amt">${para(Math.round(x[1]))}</span></div>`).join('');
}

function gorunumBakim() {
  baslik(K.bakim.ad, 'Tekrarlayan bakımlar: kombi, filtre, klima, araç…');
  const all = kayitlar().filter((k) => k.kategori === 'bakim' && !k.arsiv);
  if (!all.length) return bos('bakim', ['Henüz bakım eklemedin', 'Kombi bakımı, su arıtma filtresi, klima temizliği, araç bakımı… "Yapıldı" dediğinde bir sonraki tarihi kendim hesaplarım.']);
  return `<div class="card list">${sirala([...all]).map((k) => satir(k)).join('')}</div>`;
}

function gorunumMutfak() {
  baslik(K.mutfak.ad, 'Son kullanma tarihleri — bozulmadan ye, israf etme');
  const all = kayitlar().filter((k) => k.kategori === 'mutfak');
  const hizli = `<div class="card quick"><input type="text" id="mAd" placeholder="Ürün adı (ör. Yoğurt)" class="inp"><select id="mYer" class="inp">${YERLER.map((y) => `<option>${y}</option>`).join('')}</select><input type="date" id="mTar" class="inp" value="${U.addDays(U.today(), 7)}">${[3, 7, 14, 30].map((n) => `<button class="btn sm ghost" data-plus="${n}">+${n} gün</button>`).join('')}<button class="btn primary" id="mEkle">Ekle</button></div>`;
  if (!all.length) return hizli + '<div class="card empty"><div class="e">🥛</div><h3>Mutfak boş görünüyor</h3><p>Yukarıdan hızlıca ürün ve son kullanma tarihi ekle. Bozulmadan 2 gün önce haber veririm.</p></div>';
  const gruplar = YERLER.map((y) => [y, sirala(all.filter((k) => (k.yer || 'Buzdolabı') === y))]).filter((g) => g[1].length);
  return hizli + gruplar.map(([y, ks]) => `<div class="group-h">${esc(y)} · ${ks.length}</div><div class="card list">${ks.map((k) => satir(k)).join('')}</div>`).join('');
}
function sonraMutfak() {
  const ekle = () => {
    const ad = $('#mAd').value.trim(); const tar = $('#mTar').value;
    if (!ad) { $('#mAd').focus(); return; }
    if (!U.isDate(tar)) { toast('Son kullanma tarihini seç'); return; }
    kayitlar().push({ id: uid(), kategori: 'mutfak', baslik: ad, tarih: tar, yer: $('#mYer').value, olusturma: new Date().toISOString() });
    kaydet(); renderView(); toast(`${ad} eklendi`); setTimeout(() => $('#mAd') && $('#mAd').focus(), 30);
  };
  $('#mEkle').onclick = ekle; $('#mAd').onkeydown = (e) => { if (e.key === 'Enter') ekle(); };
  $$('[data-plus]').forEach((b) => { b.onclick = () => { $('#mTar').value = U.addDays(U.today(), Number(b.dataset.plus)); }; });
}

/* ---------- arama ---------- */
function gorunumArama() {
  const q = low(S.q);
  const r = kayitlar().filter((k) => low([k.baslik, k.marka, k.magaza, k.notlar, k.kurum, k.seriNo, k.odeme, k.yer, k.usta, K[k.kategori] && K[k.kategori].tekil].join(' ')).includes(q));
  if (!r.length) return `<div class="card empty"><div class="e">🔍</div><h3>"${esc(S.q)}" için bir şey bulamadım</h3><p>Ürün adı, marka, mağaza, kurum veya notlarda arar.</p></div>`;
  return `<div class="card list">${sirala(r).map((k) => satir(k, { kat: true })).join('')}</div>`;
}

/* ---------- takvim ---------- */
function gorunumTakvim() {
  baslik('Takvim', 'Bütün tarihler ve tekrarlayan ödemeler tek takvimde');
  const { y, m } = S.ay;
  const ilk = new Date(y, m, 1, 12); const off = (ilk.getDay() + 6) % 7;
  const bas = U.addDays(U.ds(ilk), -off);
  const bit = U.addDays(bas, 41);
  const ev = {};
  const ekle = (d, k, tahmin) => { (ev[d] = ev[d] || []).push({ k, tahmin }); };
  for (const k of kayitlar()) {
    if (!U.aktif(k)) continue;
    if (k.tarih >= bas && k.tarih <= bit) ekle(k.tarih, k, false);
    if (k.kategori !== 'garanti' && k.kategori !== 'mutfak' && k.tekrar && k.tekrar.tur !== 'yok') {
      let d = U.step(k.tarih, k.tekrar); let g = 0;
      while (d && d <= bit && g++ < 400) { if (d >= bas) ekle(d, k, true); d = U.step(d, k.tekrar); }
    }
  }
  const t = U.today();
  let cells = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].map((d) => `<div class="dow">${d}</div>`).join('');
  for (let i = 0; i < 42; i++) {
    const d = U.addDays(bas, i); const dd = U.pd(d);
    const es = ev[d] || [];
    cells += `<div class="cell ${dd.getMonth() !== m ? 'out' : ''} ${d === t ? 'today' : ''}"><span class="d">${dd.getDate()}</span>${es.slice(0, 3).map(({ k, tahmin }) => `<div class="ev" data-row="${k.id}" style="--cc:${K[k.kategori].renk};${tahmin ? 'opacity:.6' : ''}" title="${esc(k.baslik)}">${K[k.kategori].ikon} ${esc(k.baslik)}</div>`).join('')}${es.length > 3 ? `<div class="ev more">+${es.length - 3} daha</div>` : ''}</div>`;
  }
  return `<div class="cal-h"><button class="btn sm" id="calPrev">‹</button><h2>${U.AYLAR[m]} ${y}</h2><button class="btn sm" id="calNext">›</button><button class="btn sm ghost" id="calToday">Bugün</button><div style="flex:1"></div><span class="muted" style="font-size:12.5px">Soluk olanlar tekrar eden kayıtların tahmini tarihleri</span></div><div class="cal">${cells}</div>`;
}
function sonraTakvim() {
  const mv = (n) => { let { y, m } = S.ay; m += n; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } S.ay = { y, m }; renderView(); };
  $('#calPrev').onclick = () => mv(-1); $('#calNext').onclick = () => mv(1);
  $('#calToday').onclick = () => { const d = new Date(); S.ay = { y: d.getFullYear(), m: d.getMonth() }; renderView(); };
}

/* ---------- ayarlar ---------- */
function gorunumAyarlar() {
  baslik('Ayarlar', `Unutma ${S.surum}`);
  const a = S.data.ayarlar;
  const esikler = [60, 30, 14, 7, 3, 1];
  return `<div class="set">
  <div class="stack">
    <div class="card"><div class="card-h"><h2>Genel</h2></div><div class="card-b">
      <label class="field"><span>Adın</span><input class="inp" id="sAd" value="${esc(a.ad)}" placeholder="Karşılama ekranında görünür"></label>
      <div class="frow">
        <label class="field"><span>Görünüm</span><select class="inp" id="sTema">${[['sistem', 'Cihazla aynı'], ['acik', 'Açık'], ['koyu', 'Koyu']].map(([v, l]) => `<option value="${v}" ${a.tema === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <label class="field"><span>Para birimi</span><input class="inp" id="sPara" value="${esc(a.paraBirimi || 'TL')}"></label>
      </div>
      <div class="sw"><div><b>Bilgisayar açılınca başlat</b><small>Arka planda çalışır, hatırlatmaları kaçırmazsın</small></div><input type="checkbox" class="tog" id="sAcilis" ${a.acilistaBaslat ? 'checked' : ''}></div>
      <div class="sw"><div><b>Kapatınca saatin yanına küçült</b><small>Pencereyi kapatsan da bildirim gelmeye devam eder</small></div><input type="checkbox" class="tog" id="sTepsi" ${a.tepsiyeKucult ? 'checked' : ''}></div>
    </div></div>
    <div class="card"><div class="card-h"><h2>Hatırlatmalar</h2></div><div class="card-b">
      <div class="field"><span>Garanti ve belgeler için kaç gün kala haber vereyim?</span>
      <div class="chips">${esikler.map((e) => `<button class="chip ${(a.hatirlat || []).includes(e) ? 'on' : ''}" data-esik="${e}">${e} gün</button>`).join('')}</div>
      <small>Abonelik ve faturalarda 3 gün, 1 gün ve ödeme günü; bakımlarda 7 gün ve 1 gün; mutfakta 2 gün kala haber veririm.</small></div>
      <div class="btns"><button class="btn" id="sTest">🔔 Deneme bildirimi gönder</button><button class="btn" id="sKontrol">Şimdi kontrol et</button></div>
    </div></div>
  </div>
  <div class="stack">
    <div class="card"><div class="card-h"><h2>Verilerin</h2></div><div class="card-b">
      <p class="muted" style="margin:0 0 12px">Her şey yalnızca bu tarayıcıda duruyor, internete gönderilmiyor. Tarayıcı verilerini silersen kaybolur; ara sıra yedek al. Hatırlatmalar yalnızca bu sayfa açıkken gelir.</p>
      <div class="btns" style="margin-bottom:12px"><button class="btn" id="sYedek">💾 Yedek al</button><button class="btn" id="sGeri">📂 Yedekten geri yükle</button><button class="btn" id="sCsv">📊 Excel'e aktar (CSV)</button><button class="btn" id="sKlasor">Veri klasörünü aç</button></div>
      <div class="btns"><button class="btn ghost" id="sOrnek">Örnek veri yükle</button><button class="btn danger" id="sSil">Tüm verileri sil</button></div>
    </div></div>
    <div class="card lara"><div class="card-h"><h2>🤖 Lara bağlantısı</h2></div><div class="card-b">
      <p style="margin:0 0 10px">Bütün kayıtlar düzenli bir JSON dosyasında tutuluyor. İleride Lara bu dosyayı okuyup sana Telegram'dan "Kasko 5 gün sonra bitiyor" diye yazabilecek ya da "garanti belgem nerede?" sorusunu cevaplayabilecek.</p>
      <small>Veri dosyası</small><div class="code" style="margin:4px 0 10px">${esc(S.veriYolu)}</div>
      <small>Her kayıtta: id, kategori (garanti · belge · abonelik · bakim · mutfak), baslik, tarih (YYYY-AA-GG), tekrar {tur, aralik}, tutar, notlar ve kategoriye özel alanlar bulunur.</small>
    </div></div>
  </div></div>`;
}
function sonraAyarlar() {
  const a = S.data.ayarlar;
  $('#sAd').oninput = (e) => { a.ad = e.target.value.trim(); kaydet(true); };
  $('#sPara').oninput = (e) => { a.paraBirimi = e.target.value.trim() || 'TL'; kaydet(true); renderNav(); };
  $('#sTema').onchange = (e) => { a.tema = e.target.value; kaydet().then(() => setTimeout(renderView, 120)); };
  $('#sAcilis').onchange = (e) => { a.acilistaBaslat = e.target.checked; window.api.acilis(a.acilistaBaslat); kaydet(); };
  $('#sTepsi').onchange = (e) => { a.tepsiyeKucult = e.target.checked; kaydet(); };
  $$('[data-esik]').forEach((b) => { b.onclick = () => { const e = Number(b.dataset.esik); const s = new Set(a.hatirlat || []); s.has(e) ? s.delete(e) : s.add(e); a.hatirlat = [...s].sort((x, y) => y - x); kaydet(); renderView(); }; });
  $('#sTest').onclick = () => window.api.bildirimTest().then((ok) => toast(ok ? 'Bildirim gönderildi' : 'Bu bilgisayarda bildirimler kapalı görünüyor'));
  $('#sKontrol').onclick = () => kaydet().then(() => window.api.bildirimKontrol()).then((n) => toast(n ? `${n} hatırlatma gönderildi` : 'Yeni hatırlatma yok'));
  $('#sYedek').onclick = () => kaydet().then(() => window.api.yedekAl()).then((p) => p && toast('Yedek kaydedildi'));
  $('#sGeri').onclick = () => onay('Yedekten geri yüklensin mi?', 'Şu anki kayıtların yerine yedekteki kayıtlar gelecek.', 'Geri yükle', async () => {
    try { const d = await window.api.yedekYukle(); if (d) { S.data = d; render(); toast('Yedek geri yüklendi'); } } catch (e) { toast(e.message); }
  });
  $('#sCsv').onclick = () => window.api.csvDisa(csv()).then((p) => p && toast('CSV kaydedildi, Excel ile açabilirsin'));
  $('#sKlasor').onclick = () => window.api.klasorAc();
  $('#sOrnek').onclick = () => onay('Örnek veriler eklensin mi?', 'Uygulamayı gezmen için 20 kadar örnek kayıt eklenir. Kendi kayıtların silinmez.', 'Ekle', () => { ornekYukle(true); toast('Örnek veriler eklendi'); });
  $('#sSil').onclick = () => onay('Tüm veriler silinsin mi?', 'Bütün kayıtlar silinecek. Bu işlem geri alınamaz, istersen önce yedek al.', 'Hepsini sil', () => {
    const fotos = kayitlar().flatMap((k) => k.fotograflar || []); fotos.forEach((f) => window.api.fotoSil(f));
    S.data.kayitlar = []; kaydet(); render(); toast('Tüm veriler silindi');
  }, true);
}
function csv() {
  const cols = [['kategori', 'Kategori'], ['baslik', 'Başlık'], ['tarih', 'Tarih'], ['durum', 'Durum'], ['tutar', 'Tutar'], ['tekrar', 'Tekrar'], ['detay', 'Detay'], ['notlar', 'Notlar']];
  const q = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
  const rows = sirala([...kayitlar()]).map((k) => {
    const d = U.durum(k);
    return [K[k.kategori].tekil, k.baslik, U.fmt(k.tarih), pillMetin(k, d), k.tutar ? String(k.tutar).replace('.', ',') : '', U.tekrarMetni(k.tekrar), altBilgi(k), k.notlar || ''].map(q).join(';');
  });
  return [cols.map((c) => q(c[1])).join(';'), ...rows].join('\r\n');
}

/* ---------- modal & form ---------- */
function acModal(html) { const m = $('#modal'); m.innerHTML = html; m.hidden = false; m.onclick = (e) => { if (e.target === m) kapatModal(); }; }
let modalKapaninca = null;
function kapatModal() { const m = $('#modal'); m.hidden = true; m.innerHTML = ''; if (modalKapaninca) { const f = modalKapaninca; modalKapaninca = null; f(); } }
function onay(bas, metin, btn, fn, tehlike) {
  acModal(`<div class="dlg" style="width:440px"><div class="dlg-h"><h2>${esc(bas)}</h2></div><div class="dlg-b"><p class="muted" style="margin:0 0 6px">${esc(metin)}</p></div><div class="dlg-f"><button class="btn ghost" id="oV">Vazgeç</button><button class="btn ${tehlike ? 'danger fill' : 'primary'}" id="oT">${esc(btn)}</button></div></div>`);
  $('#oV').onclick = kapatModal; $('#oT').onclick = () => { kapatModal(); fn(); };
}

function yeniEkle() {
  if (K[S.view] && !S.q) return formAc(S.view);
  acModal(`<div class="dlg" style="width:640px"><div class="dlg-h"><h2>Ne eklemek istersin?</h2><button class="btn ghost sm" id="mx">✕</button></div><div class="dlg-b"><div class="kat-pick">${Object.entries(K).map(([id, c]) => `<button data-k="${id}" style="--cc:${c.renk}"><span class="cat-ic">${c.ikon}</span>${esc(c.tekil)}</button>`).join('')}</div></div></div>`);
  $('#mx').onclick = kapatModal;
  $$('#modal [data-k]').forEach((b) => { b.onclick = () => { kapatModal(); formAc(b.dataset.k); }; });
}

function alanlarDuz(kat) { return ALANLAR[kat].flatMap((a) => (a.row ? a.row : [a])).filter((a) => a.k); }

function formAc(kat, id, odak) {
  const mevcut = id ? bul(id) : null;
  if (id && !mevcut) return;
  kat = mevcut ? mevcut.kategori : kat;
  const c = K[kat];
  const k = mevcut ? JSON.parse(JSON.stringify(mevcut)) : { id: uid(), kategori: kat };
  if (!mevcut) {
    alanlarDuz(kat).forEach((a) => { if (a.def !== undefined && k[a.k] === undefined) k[a.k] = JSON.parse(JSON.stringify(a.def)); });
    if (kat === 'garanti') k.alis = U.today();
    if (kat === 'mutfak') k.tarih = U.addDays(U.today(), 7);
  }
  if (!k.fotograflar) k.fotograflar = [];
  const yeniFotolar = []; const silinecek = [];

  const alanHtml = (a) => {
    const v = k[a.k];
    const lab = (inner) => `<label class="field"><span>${esc(a.l)}${a.req ? ' *' : ''}</span>${inner}${a.hint ? `<small>${esc(a.hint)}</small>` : ''}</label>`;
    if (a.t === 'text') return lab(`<input class="inp" data-f="${a.k}" value="${esc(v || '')}" placeholder="${esc(a.ph || '')}">`);
    if (a.t === 'number') return lab(`<input class="inp" type="number" data-f="${a.k}" value="${v == null ? '' : esc(v)}" ${a.min != null ? `min="${a.min}"` : ''} step="${a.step || '1'}">`);
    if (a.t === 'date') return lab(`<input class="inp" type="date" data-f="${a.k}" value="${esc(v || '')}">${a.quick ? `<div class="presets" style="margin:4px 0 0">${[2, 5, 7, 14, 30, 90].map((n) => `<button type="button" class="chip" data-gun="${n}">+${n} gün</button>`).join('')}</div>` : ''}`);
    if (a.t === 'select') return lab(`<select class="inp" data-f="${a.k}">${a.opts.map(([o, l]) => `<option value="${esc(o)}" ${v === o ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`);
    if (a.t === 'textarea') return lab(`<textarea class="inp" data-f="${a.k}" placeholder="${esc(a.ph || '')}">${esc(v || '')}</textarea>`);
    if (a.t === 'check') return `<label class="sw" style="margin-bottom:10px"><div><b style="font-weight:500">${esc(a.l)}</b></div><input type="checkbox" class="tog" data-f="${a.k}" ${v ? 'checked' : ''}></label>`;
    if (a.t === 'tekrar') {
      const t = v || { tur: 'yok', aralik: 1 };
      return lab(`<div style="display:flex;gap:8px"><input class="inp" type="number" min="1" data-tk="aralik" value="${esc(t.aralik || 1)}" style="width:80px" ${t.tur === 'yok' ? 'disabled' : ''}><select class="inp" data-tk="tur" style="flex:1">${TEKRAR_TUR.filter(([o]) => !(a.noYok && o === 'yok')).map(([o, l]) => `<option value="${o}" ${t.tur === o ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></div>`);
    }
    if (a.t === 'photos') return `<div class="field"><span>${esc(a.l)}</span><div class="photos" id="fphotos"></div><input type="file" id="ffile" accept="image/*" multiple hidden><small>Fotoğraf seç ya da dosyayı buraya sürükle-bırak</small></div>`;
    return '';
  };
  const presetHtml = (p) => {
    const list = p === 'belge' ? BELGE_ON : p === 'abonelik' ? ABONE_ON : BAKIM_ON;
    return `<div class="presets">${list.map((x, i) => `<button type="button" class="chip" data-preset="${i}">${esc(x[0])}</button>`).join('')}</div>`;
  };
  const body = ALANLAR[kat].map((a) => {
    if (a.presets) return mevcut ? '' : presetHtml(a.presets);
    if (a.calc) return '<div class="calc" id="fcalc"></div>';
    if (a.row) return `<div class="frow">${a.row.map(alanHtml).join('')}</div>`;
    return alanHtml(a);
  }).join('');
  const gecmis = (k.gecmis || []).slice(-6).reverse();
  const gecmisHtml = gecmis.length ? `<div class="field"><span>Geçmiş</span>${gecmis.map((g) => `<div class="muted" style="font-size:13px">${U.fmt(g.tarih)}${g.tutar ? ' · ' + para(g.tutar) : ''}${g.not === 'otomatik' ? ' · otomatik' : ''}</div>`).join('')}</div>` : '';

  acModal(`<div class="dlg"><div class="dlg-h" style="--cc:${c.renk}"><span class="cat-ic">${c.ikon}</span><h2>${mevcut ? esc(k.baslik) : 'Yeni ' + esc(c.tekil.toLocaleLowerCase('tr-TR'))}</h2><button class="btn ghost sm" id="fx">✕</button></div>
    <div class="dlg-b">${body}${gecmisHtml}</div>
    <div class="dlg-f">${mevcut ? '<button class="btn danger" id="fsil">Sil</button>' : ''}<div class="sp"></div><button class="btn ghost" id="fv">Vazgeç</button><button class="btn primary" id="fk">Kaydet</button></div></div>`);

  const m = $('#modal');
  const oku = () => {
    $$('[data-f]', m).forEach((el) => {
      const key = el.dataset.f; const a = alanlarDuz(kat).find((x) => x.k === key);
      if (el.type === 'checkbox') k[key] = el.checked;
      else if (a && a.t === 'number') k[key] = el.value === '' ? null : Number(el.value);
      else k[key] = el.value.trim();
    });
    const tk = $('[data-tk="tur"]', m);
    if (tk) { k.tekrar = { tur: tk.value, aralik: Math.max(1, Number($('[data-tk="aralik"]', m).value) || 1) }; $('[data-tk="aralik"]', m).disabled = tk.value === 'yok'; }
  };
  const hesapla = () => {
    oku();
    if (kat === 'garanti') {
      const el = $('#fcalc');
      if (U.isDate(k.alis) && Number(k.garantiAy) > 0) { k.tarih = U.addMonths(k.alis, Number(k.garantiAy)); el.innerHTML = `Garanti bitişi: <b>${U.fmtLong(k.tarih)}</b> · ${U.gunMetni(U.diff(k.tarih, U.today()))}`; }
      else el.textContent = 'Alış tarihini ve garanti süresini gir, bitiş tarihini ben hesaplayayım.';
    }
  };
  const fotoCiz = () => {
    const box = $('#fphotos'); if (!box) return;
    box.innerHTML = k.fotograflar.map((f, i) => `<div class="ph"><img src="${fotoUrl(f)}" data-i="${i}" alt=""><button type="button" data-del="${i}" title="Kaldır">✕</button></div>`).join('') + '<button type="button" class="ph add" id="fadd"><div><span>＋</span>Fotoğraf</div></button>';
    $('#fadd').onclick = () => $('#ffile').click();
    $$('[data-i]', box).forEach((im) => { im.onclick = () => acLb(k.fotograflar, Number(im.dataset.i)); });
    $$('[data-del]', box).forEach((b) => { b.onclick = () => { const [f] = k.fotograflar.splice(Number(b.dataset.del), 1); if (yeniFotolar.includes(f)) window.api.fotoSil(f); else silinecek.push(f); fotoCiz(); }; });
  };
  const fotoEkle = async (files) => {
    for (const file of files) {
      if (!file.type.startsWith('image/')) { toast('Sadece fotoğraf eklenebilir'); continue; }
      try {
        const b64 = await kucult(file);
        const ad = `${k.id}-${uid()}.jpg`;
        await window.api.fotoKaydet(ad, b64);
        k.fotograflar.push(ad); yeniFotolar.push(ad);
      } catch (e) { toast('Fotoğraf eklenemedi'); }
    }
    fotoCiz();
  };
  if ($('#ffile')) {
    $('#ffile').onchange = (e) => { fotoEkle([...e.target.files]); e.target.value = ''; };
    const dlg = $('.dlg', m);
    dlg.ondragover = (e) => { e.preventDefault(); }; dlg.ondrop = (e) => { e.preventDefault(); fotoEkle([...e.dataTransfer.files]); };
    fotoCiz();
  }
  $$('[data-f], [data-tk]', m).forEach((el) => { el.oninput = hesapla; el.onchange = hesapla; });
  if (kat === 'bakim') {
    const yenidenHesapla = () => { oku(); if (U.isDate(k.son)) { const n = U.step(k.son, k.tekrar); if (n) $('[data-f="tarih"]', m).value = n; } };
    $('[data-f="son"]', m).addEventListener('change', yenidenHesapla); $('[data-tk="tur"]', m).addEventListener('change', yenidenHesapla); $('[data-tk="aralik"]', m).addEventListener('input', yenidenHesapla);
  }
  $$('[data-gun]', m).forEach((b) => { b.onclick = () => { $('[data-f="tarih"]', m).value = U.addDays(U.today(), Number(b.dataset.gun)); }; });
  $$('[data-preset]', m).forEach((b) => {
    b.onclick = () => {
      const i = Number(b.dataset.preset);
      $$('[data-preset]', m).forEach((x) => x.classList.toggle('on', x === b));
      if (kat === 'belge') {
        const [ad, tk] = BELGE_ON[i]; $('[data-f="baslik"]', m).value = ad;
        $('[data-tk="tur"]', m).value = tk === 'yok' ? 'yok' : 'yil'; $('[data-tk="aralik"]', m).value = tk === 'yil2' ? 2 : 1;
      } else if (kat === 'abonelik') {
        const [ad, tur] = ABONE_ON[i]; $('[data-f="baslik"]', m).value = ad; $('[data-f="tur"]', m).value = tur;
      } else {
        const [ad, tur, n] = BAKIM_ON[i]; $('[data-f="baslik"]', m).value = ad; $('[data-tk="tur"]', m).value = tur; $('[data-tk="aralik"]', m).value = n;
        const son = $('[data-f="son"]', m).value; if (U.isDate(son)) $('[data-f="tarih"]', m).value = U.step(son, { tur, aralik: n });
      }
      hesapla();
    };
  });
  hesapla();
  const iptal = () => { yeniFotolar.forEach((f) => window.api.fotoSil(f)); };
  modalKapaninca = iptal;
  $('#fx').onclick = kapatModal; $('#fv').onclick = kapatModal;
  if ($('#fsil')) $('#fsil').onclick = () => {
    modalKapaninca = null; kapatModal();
    const geri = anlik();
    S.data.kayitlar = kayitlar().filter((x) => x.id !== k.id);
    kaydet(); render(); toast(`${k.baslik} silindi`, geri);
  };
  $('#fk').onclick = () => {
    hesapla();
    const eksik = alanlarDuz(kat).find((a) => a.req && (k[a.k] == null || k[a.k] === ''));
    if (eksik) { toast(`"${eksik.l}" boş kalamaz`); const el = $(`[data-f="${eksik.k}"]`, m); if (el) el.focus(); return; }
    if (!U.isDate(k.tarih)) { toast('Tarih eksik'); return; }
    silinecek.forEach((f) => window.api.fotoSil(f));
    if (!k.olusturma) k.olusturma = new Date().toISOString();
    k.duzenleme = new Date().toISOString();
    const i = kayitlar().findIndex((x) => x.id === k.id);
    if (i >= 0) kayitlar()[i] = k; else kayitlar().push(k);
    if (kat === 'abonelik') otomatikIlerle();
    modalKapaninca = null; kapatModal(); kaydet(); render();
    toast(mevcut ? 'Kaydedildi' : `${k.baslik} eklendi · ${U.gunMetni(U.diff(k.tarih, U.today()))}`);
  };
  const ilk = odak ? $(`[data-f="${odak}"]`, m) : $('[data-f="baslik"]', m);
  setTimeout(() => ilk && ilk.focus(), 40);
}

async function kucult(file) {
  const bmp = await createImageBitmap(file);
  const max = 2000; const r = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * r); cv.height = Math.round(bmp.height * r);
  cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
  return cv.toDataURL('image/jpeg', 0.86).split(',')[1];
}

/* ---------- fotoğraf görüntüleyici ---------- */
let LB = { list: [], i: 0 };
function acLb(list, i) { LB = { list, i }; cizLb(); $('#lightbox').hidden = false; }
function kapatLb() { $('#lightbox').hidden = true; $('#lightbox').innerHTML = ''; }
function cizLb() {
  const lb = $('#lightbox'); const f = LB.list[LB.i];
  lb.innerHTML = `<img src="${fotoUrl(f)}" alt=""><div class="lb-bar"><button class="btn sm" id="lbF">Klasörde göster</button><button class="btn sm" id="lbX">✕ Kapat</button></div>${LB.list.length > 1 ? '<button class="lb-nav l" id="lbL">‹</button><button class="lb-nav r" id="lbR">›</button>' : ''}`;
  lb.onclick = (e) => { if (e.target === lb) kapatLb(); };
  $('#lbX').onclick = kapatLb; $('#lbF').onclick = () => window.api.fotoGoster(f);
  if ($('#lbL')) { $('#lbL').onclick = () => { LB.i = (LB.i - 1 + LB.list.length) % LB.list.length; cizLb(); }; $('#lbR').onclick = () => { LB.i = (LB.i + 1) % LB.list.length; cizLb(); }; }
}

/* ---------- bildirimden gelen yönlendirme ---------- */
function git(hedef) {
  if (NAV.some(([v]) => v === hedef)) { S.q = ''; $('#q').value = ''; S.view = hedef; render(); return; }
  const k = bul(hedef); if (!k) return;
  S.q = ''; $('#q').value = ''; S.view = k.kategori; S.filtre[k.kategori] = k.kategori === 'garanti' ? 'hepsi' : (k.kategori === 'abonelik' || k.kategori === 'belge') ? 'hepsi' : undefined;
  render();
  setTimeout(() => { const el = $(`[data-row="${k.id}"]`); if (el) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.classList.add('hl'); } }, 60);
}

/* ---------- örnek veri ---------- */
function ornekYukle(ekle) {
  const t = U.today(); const g = (n) => U.addDays(t, n); const ay = (n) => U.addMonths(t, n);
  const o = (k) => Object.assign({ id: uid(), olusturma: new Date().toISOString(), ornek: true }, k);
  const list = [
    o({ kategori: 'garanti', baslik: 'Çamaşır makinesi', marka: 'Arçelik 9 kg', magaza: 'Teknosa', alis: ay(-22), garantiAy: 24, tutar: 18499, seriNo: 'AR9-2231', notlar: 'Servis: 444 0 888' }),
    o({ kategori: 'garanti', baslik: 'Laptop', marka: 'Lenovo IdeaPad', magaza: 'Hepsiburada', alis: ay(-9), garantiAy: 24, tutar: 27999 }),
    o({ kategori: 'garanti', baslik: 'Telefon', marka: 'Samsung Galaxy A55', magaza: 'Turkcell', alis: g(-700), garantiAy: 24, tutar: 16999 }),
    o({ kategori: 'garanti', baslik: 'Kulaklık', marka: 'JBL Tune', magaza: 'MediaMarkt', alis: ay(-30), garantiAy: 24, tutar: 1899 }),
    o({ kategori: 'garanti', baslik: 'Elektrikli süpürge', marka: 'Dyson V12', magaza: 'Trendyol', alis: ay(-3), garantiAy: 24, tutar: 21999 }),
    o({ kategori: 'belge', baslik: 'Trafik sigortası', kurum: 'Anadolu Sigorta', tarih: g(5), tekrar: { tur: 'yil', aralik: 1 }, tutar: 7450 }),
    o({ kategori: 'belge', baslik: 'Kasko', kurum: 'Allianz', tarih: g(19), tekrar: { tur: 'yil', aralik: 1 }, tutar: 14200 }),
    o({ kategori: 'belge', baslik: 'Araç muayenesi', kurum: 'TÜVTÜRK', tarih: ay(7), tekrar: { tur: 'yil', aralik: 2 } }),
    o({ kategori: 'belge', baslik: 'Pasaport', tarih: ay(14), tekrar: { tur: 'yok', aralik: 1 } }),
    o({ kategori: 'belge', baslik: 'DASK', tarih: g(-3), tekrar: { tur: 'yil', aralik: 1 }, tutar: 1350 }),
    o({ kategori: 'abonelik', baslik: 'Netflix', tur: 'abonelik', tutar: 229.99, tekrar: { tur: 'ay', aralik: 1 }, tarih: g(2), odeme: 'Kredi kartı', otomatik: true }),
    o({ kategori: 'abonelik', baslik: 'Spotify', tur: 'abonelik', tutar: 99, tekrar: { tur: 'ay', aralik: 1 }, tarih: g(11), odeme: 'Kredi kartı', otomatik: true }),
    o({ kategori: 'abonelik', baslik: 'İnternet', tur: 'fatura', tutar: 649, tekrar: { tur: 'ay', aralik: 1 }, tarih: g(8) }),
    o({ kategori: 'abonelik', baslik: 'Cep telefonu', tur: 'fatura', tutar: 450, tekrar: { tur: 'ay', aralik: 1 }, tarih: g(15) }),
    o({ kategori: 'abonelik', baslik: 'Elektrik', tur: 'fatura', tutar: 820, tekrar: { tur: 'ay', aralik: 1 }, tarih: g(21) }),
    o({ kategori: 'abonelik', baslik: 'Spor salonu', tur: 'abonelik', tutar: 1500, tekrar: { tur: 'ay', aralik: 1 }, tarih: g(26) }),
    o({ kategori: 'abonelik', baslik: 'iCloud / Google One', tur: 'abonelik', tutar: 1099, tekrar: { tur: 'yil', aralik: 1 }, tarih: ay(5), otomatik: true }),
    o({ kategori: 'bakim', baslik: 'Kombi bakımı', son: ay(-11), tekrar: { tur: 'yil', aralik: 1 }, tarih: ay(1), tutar: 1500, usta: 'Yetkili servis' }),
    o({ kategori: 'bakim', baslik: 'Su arıtma filtresi', son: g(-176), tekrar: { tur: 'ay', aralik: 6 }, tarih: g(6), tutar: 900 }),
    o({ kategori: 'bakim', baslik: 'Araç periyodik bakım / yağ', son: ay(-8), tekrar: { tur: 'yil', aralik: 1 }, tarih: ay(4), tutar: 6500 }),
    o({ kategori: 'mutfak', baslik: 'Süt', yer: 'Buzdolabı', tarih: g(1), adet: '1 L' }),
    o({ kategori: 'mutfak', baslik: 'Yoğurt', yer: 'Buzdolabı', tarih: g(4), adet: '1 kova' }),
    o({ kategori: 'mutfak', baslik: 'Tavuk göğsü', yer: 'Dondurucu', tarih: ay(3) }),
    o({ kategori: 'mutfak', baslik: 'Makarna', yer: 'Kiler / dolap', tarih: ay(10), adet: '3 paket' })
  ];
  list.forEach((k) => { if (k.kategori === 'garanti') k.tarih = U.addMonths(k.alis, k.garantiAy); k.fotograflar = k.fotograflar || []; });
  S.data.kayitlar = ekle ? kayitlar().concat(list) : list;
  if (!S.data.ayarlar.ad) S.data.ayarlar.ad = '';
  kaydet(); render();
}

window.__u.ornekYukle = () => ornekYukle(false);
window.__u.test = async () => {
  const err = (m) => window.__u.hatalar.push('TEST: ' + m);
  const nf = kayitlar().find((k) => k.baslik === 'Netflix'); const eski = nf.tarih;
  aksiyon('odendi', nf.id); if (bul(nf.id).tarih !== U.step(eski, nf.tekrar)) err('odendi');
  const kb = kayitlar().find((k) => k.baslik === 'Kombi bakımı'); aksiyon('yapildi', kb.id); if (bul(kb.id).son !== U.today()) err('yapildi');
  const st = kayitlar().find((k) => k.baslik === 'Süt'); aksiyon('bitti', st.id); if (bul(st.id)) err('bitti');
  S.q = 'arçelik'; renderView(); if (!document.querySelector('[data-row]')) err('arama'); S.q = '';
  formAc('garanti'); const m = $('#modal');
  $('[data-f="baslik"]', m).value = 'Test TV'; $('[data-f="alis"]', m).value = '2026-01-10'; $('[data-f="garantiAy"]', m).value = '36';
  $('#fk').click(); const tv = kayitlar().find((k) => k.baslik === 'Test TV'); if (!tv || tv.tarih !== '2029-01-10') err('form garanti ' + (tv && tv.tarih));
  formAc('bakim'); const m2 = $('#modal'); $('[data-preset="0"]', m2).click(); $('[data-f="son"]', m2).value = '2026-03-01'; $('[data-f="son"]', m2).dispatchEvent(new Event('change'));
  if ($('[data-f="tarih"]', m2).value !== '2027-03-01') err('bakim hesap ' + $('[data-f="tarih"]', m2).value); kapatModal();
  if (!csv().includes('Test TV')) err('csv');
  return true;
};
window.__u.git = (v) => { S.q = ''; $('#q').value = ''; if (v === 'yeni-garanti') { formAc('garanti'); return; } if (v === 'yeni-abonelik') { formAc('abonelik'); return; } S.view = v; kapatModal(); render(); };
basla().catch((e) => { window.__u.hatalar.push(String(e)); document.body.innerHTML = `<pre style="padding:20px">Unutma açılamadı: ${esc(e.message)}</pre>`; });
