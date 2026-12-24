'use strict';
/* Düzenli kal: hedefler Kırılmaz Disiplin ile aynı kaydı (kd-data) kullanır. Yedek: tüm uygulamaların ilerlemesi tek dosyada. */
(() => {
  const KD = 'kd-data', EN_COK = 10, ONERI = ['20 sayfa kitap oku', '10 dakika İngilizce', 'Bir matematik dersi', 'Yarım saat yürü', '2 litre su iç', 'Erken uyu'];
  const iki = n => String(n).padStart(2, '0'), gun = (fark = 0) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + fark); return d; };
  const tarih = d => `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`;
  const nesne = o => o && typeof o === 'object' && !Array.isArray(o) ? o : null;
  const el = (ad, oz = {}, ...ic) => { const e = document.createElement(ad); for (const [k, v] of Object.entries(oz)) k in e ? e[k] = v : e.setAttribute(k, v); e.append(...ic); return e; };
  let duzenle = false;

  function oku() {
    let d = null; try { d = nesne(JSON.parse(localStorage.getItem(KD))); } catch { }
    d ??= {}; d.settings = nesne(d.settings) || {}; d.days = nesne(d.days) || {}; d.plans = nesne(d.plans) || {};
    const h = Array.isArray(d.settings.habits) ? d.settings.habits : []; d.settings.habits = Array.from({ length: EN_COK }, (_, i) => typeof h[i] === 'string' ? h[i] : '');
    d.settings.startDate ||= tarih(gun()); return d;
  }
  function yaz(d) {
    try { localStorage.setItem(KD, JSON.stringify(d)); navigator.storage?.persist?.().catch(() => { }); return true; }
    catch { mesaj('Kaydedilemedi. Tarayıcının depolaması dolu ya da kapalı.'); return false; }
  }
  const mesaj = m => { $('#duzenMesaj').textContent = m; };
  const aktif = d => d.settings.habits.map((h, i) => h.trim() ? i : -1).filter(i => i >= 0);
  const oran = (d, t) => { const a = aktif(d), h = d.days[t]?.h; return a.length && Array.isArray(h) ? a.filter(i => h[i] === true).length / a.length : 0; };
  const esik = d => (+d.settings.threshold || 70) / 100 - 1e-9;
  function seri(d) { let n = 0; for (let i = oran(d, tarih(gun())) >= esik(d) ? 0 : -1; i > -1000 && oran(d, tarih(gun(i))) >= esik(d); i--) n++; return n; }

  function isaretle(i, v) {
    const d = oku(), t = tarih(gun()), k = d.days[t] = nesne(d.days[t]) || {}, once = oran(d, t);
    k.h = Array.from({ length: EN_COK }, (_, x) => Array.isArray(k.h) && typeof k.h[x] === 'boolean' ? k.h[x] : null); k.h[i] = v || null; if (!yaz(d)) return ciz();
    const simdi = oran(d, t); ozet(d); mesaj('Kaydedildi.');
    if (v) { hal('mutlu', 1400); if (simdi === 1 && once < 1) { for (let x = 0; x < 5; x++) setTimeout(() => kalp(150 + x * 40, 110), x * 120); soyle('Bugünü tamamladın, helal!', 6000); } }
  }
  function ekle(ad) {
    ad = ad.trim().slice(0, 60); if (!ad) return; const d = oku(), h = d.settings.habits;
    if (h.some(x => x.trim().toLocaleLowerCase('tr') === ad.toLocaleLowerCase('tr'))) return mesaj('Bu hedef zaten var.');
    const bos = h.map((x, i) => x.trim() ? -1 : i).filter(i => i >= 0); if (!bos.length) return mesaj('En çok 10 hedef ekleyebilirsin.');
    const eskisiz = bos.find(i => !Object.values(d.days).some(g => g?.h?.[i] === true)); // silinen hedefin geçmişi yenisine karışmasın
    h[eskisiz ?? bos[0]] = ad; if (yaz(d)) { ciz(); mesaj('Hedef eklendi.'); }
  }

  function ozet(d) {
    const a = aktif(d), t = tarih(gun()), biten = a.filter(i => d.days[t]?.h?.[i] === true).length, s = seri(d);
    $('#duzenOzet').textContent = a.length ? `${biten} / ${a.length} tamam${s ? `, ${s} gün üst üste` : ''}` : '';
    $('#hafta').replaceChildren(...(a.length ? [-6, -5, -4, -3, -2, -1, 0].map(f => {
      const g = gun(f), o = oran(d, tarih(g)), ad = g.toLocaleDateString('tr-TR', { weekday: 'short' }), c = el('i'); c.style.height = Math.round(o * 100) + '%';
      const k = el('span', { className: f ? '' : 'bugun', title: `${g.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}: %${Math.round(o * 100)}` }, el('em', {}, c), ad); return k;
    }) : []));
  }
  function ciz() {
    const d = oku(), a = aktif(d), t = tarih(gun()), liste = $('#hedefler');
    $('#duzenTarih').textContent = gun().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' });
    if (!a.length) duzenle = false;
    liste.replaceChildren(...a.map(i => {
      const ad = d.settings.habits[i];
      if (duzenle) {
        const g = el('input', { type: 'text', value: ad, maxLength: 60, 'aria-label': 'Hedef adı' });
        g.onchange = () => { const y = oku(), v = g.value.trim(); if (!v) { g.value = y.settings.habits[i]; return; } y.settings.habits[i] = v; if (yaz(y)) mesaj('Kaydedildi.'); };
        return el('li', { className: 'duz' }, g, el('button', { type: 'button', className: 'ince', textContent: 'Sil', 'aria-label': `Sil: ${ad}`, onclick: () => { const y = oku(); y.settings.habits[i] = ''; if (yaz(y)) { ciz(); mesaj('Hedef silindi.'); } } }));
      }
      const k = el('input', { type: 'checkbox', checked: d.days[t]?.h?.[i] === true }); k.onchange = () => isaretle(i, k.checked);
      return el('li', {}, el('label', {}, k, el('span', { textContent: ad })));
    }));
    $('#oneriler').replaceChildren(...(a.length ? [] : ONERI.map(o => el('button', { type: 'button', className: 'ince', textContent: '+ ' + o, onclick: () => ekle(o) }))));
    $('#hedefBos').hidden = a.length > 0; $('#duzenleBtn').hidden = !a.length; $('#duzenleBtn').textContent = duzenle ? 'Bitti' : 'Düzenle';
    $('#hedefEkle').hidden = a.length >= EN_COK || (a.length > 0 && !duzenle && a.length >= 5);
    ozet(d); siradaki();
  }
  // Unutma'daki en yakın tarih
  function siradaki() {
    const y = $('#unutmaOzet'); y.dataset.ilk ??= y.textContent; let m = y.dataset.ilk;
    try {
      const b = tarih(gun()), l = JSON.parse(localStorage.getItem('unutma-veri')).kayitlar.filter(k => !k.arsiv && /^\d{4}-\d\d-\d\d$/.test(k.tarih) && k.tarih >= b).sort((x, z) => x.tarih < z.tarih ? -1 : 1);
      if (l.length) { const n = Math.round((new Date(l[0].tarih + 'T12:00') - gun()) / 864e5); m = `Sıradaki: ${String(l[0].baslik).slice(0, 40)}, ${n ? n + ' gün kaldı' : 'bugün'}`; }
    } catch { }
    y.textContent = m;
  }
  $('#hedefEkle').onsubmit = e => { e.preventDefault(); const g = $('#yeniHedef'); ekle(g.value); if (!g.closest('form').hidden) { g.value = ''; g.focus(); } };
  $('#duzenleBtn').onclick = () => { duzenle = !duzenle; ciz(); mesaj(''); };
  addEventListener('storage', e => { if (e.key === KD || e.key === 'unutma-veri' || e.key === null) ciz(); });
  addEventListener('pageshow', e => { if (e.persisted) ciz(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !duzenle) ciz(); });

  /* ---- Tüm ilerlemenin yedeği ---- */
  const IZINLI = /^(kd-data|unutma-veri|unutma-bildirim|matematik-ilerleme|kivilcim|ingilizce-yolu-[a-z]{2,3}|iy-dil|tuse\.v1|morsUstasi\.v1|yarim|giris-tema|kedi-sevgi)$/, METIN = /^(iy-dil|giris-tema|kedi-sevgi)$/;
  const fotoDb = () => new Promise((r, x) => { const q = indexedDB.open('unutma', 1); q.onupgradeneeded = () => q.result.createObjectStore('foto'); q.onsuccess = () => r(q.result); q.onerror = () => x(q.error); });
  const fotoIs = async (tur, f) => { const db = await fotoDb(); try { return await new Promise((r, x) => { const t = db.transaction('foto', tur), c = f(t.objectStore('foto')); t.oncomplete = () => r(c); t.onerror = t.onabort = () => x(t.error); }); } finally { db.close(); } };
  const yMesaj = m => { $('#yedekMesaj').textContent = m; };
  $('#yedekAl').onclick = async () => {
    const veri = {}, foto = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (IZINLI.test(k)) veri[k] = localStorage.getItem(k); }
    try { const c = await fotoIs('readonly', s => [s.getAllKeys(), s.getAll()]); c[0].result.forEach((k, i) => { foto[k] = c[1].result[i]; }); } catch { return yMesaj('Unutma fotoğrafları okunamadı, yedek alınmadı. Yeniden dene.'); }
    WEB.indir(`ilerleme-yedegi-${tarih(gun())}.json`, JSON.stringify({ egitimSitesi: 1, tarih: new Date().toISOString(), veri, foto })); yMesaj('Yedek indirildi. Başka cihazda "Geri yükle" ile açabilirsin.');
  };
  $('#yedekYukle').onclick = async () => {
    const m = await WEB.sec(); if (!m) return; let y; try { y = JSON.parse(m); } catch { }
    if (!y?.egitimSitesi || !nesne(y.veri)) return yMesaj('Bu dosya bu sitenin yedeği değil.');
    const yeni = [];
    for (const [k, v] of Object.entries(y.veri)) {
      if (!IZINLI.test(k) || typeof v !== 'string') continue;
      if (METIN.test(k)) { if (/^[a-z0-9]{1,12}$/.test(v)) yeni.push([k, v]); continue; }
      try { const o = JSON.parse(v); if (o && typeof o === 'object') yeni.push([k, /^(kd-data|unutma-veri|morsUstasi\.v1|yarim)$/.test(k) ? JSON.stringify(WEB.temizle(o)) : v]); } catch { }
    }
    if (!yeni.length) return yMesaj('Yedekte yüklenecek bir şey yok.');
    if (!confirm(`${y.tarih ? new Date(y.tarih).toLocaleDateString('tr-TR') + ' tarihli yedek' : 'Yedek'} yüklensin mi? Bu cihazdaki ilerlemenin yerine geçer.`)) return;
    const eski = yeni.map(([k]) => [k, localStorage.getItem(k)]);
    try {
      for (const [k, v] of yeni) localStorage.setItem(k, v);
      const f = Object.entries(nesne(y.foto) || {}).filter(([a, b]) => /^[\w.-]{1,120}$/.test(a) && typeof b === 'string'); if (f.length) await fotoIs('readwrite', s => { for (const [a, b] of f) s.put(b, a); });
    } catch { for (const [k, v] of eski) try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { } return yMesaj('Yedek yüklenemedi, eski ilerlemen duruyor.'); }
    ciz(); yMesaj('Yedek yüklendi, kaldığın yerden sürdürebilirsin.');
  };
  ciz();
})();
