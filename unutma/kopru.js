(() => {
  const K = 'unutma-veri', G = 'unutma-bildirim', url = new Map(); let git = () => {};
  const temiz = ad => String(ad).replace(/[^a-zA-Z0-9._-]/g, '_');
  // Fotoğraflar IndexedDB'de durur
  let dbP; const db = () => dbP || (dbP = new Promise((r, x) => { const q = indexedDB.open('unutma', 1); q.onupgradeneeded = () => q.result.createObjectStore('foto'); q.onsuccess = () => r(q.result); q.onerror = () => x(q.error); }));
  const islem = async (tur, f) => { const d = await db(); return new Promise((r, x) => { const t = d.transaction('foto', tur), q = f(t.objectStore('foto')); t.oncomplete = () => r(q.result); t.onerror = t.onabort = () => x(t.error); }); };
  const TUR = { png: 'image/png', webp: 'image/webp', gif: 'image/gif' };
  const goster = (ad, b64) => { if (url.has(ad)) URL.revokeObjectURL(url.get(ad)); url.set(ad, URL.createObjectURL(new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], { type: TUR[ad.split('.').pop().toLowerCase()] || 'image/jpeg' }))); };
  const fotolar = async () => { const o = {}; const [k, v] = [await islem('readonly', s => s.getAllKeys()), await islem('readonly', s => s.getAll())]; k.forEach((a, i) => { o[a] = v[i]; }); return o; };
  const fotoYaz = async (ad, b64) => { ad = temiz(ad); await islem('readwrite', s => s.put(b64, ad)); goster(ad, b64); return ad; };
  const oku = () => { let d = null; try { d = JSON.parse(localStorage.getItem(K)); } catch { } const bos = Core().bosVeri(); if (!d || !Array.isArray(d.kayitlar)) d = bos; d.ayarlar = Object.assign(bos.ayarlar, d.ayarlar || {}); return d; };
  // Açık/koyu seçimi: stil dosyasındaki prefers-color-scheme kurallarını açar ya da kapatır
  const kurallar = [];
  const tema = t => {
    if (!kurallar.length) for (const s of document.styleSheets) for (const r of s.cssRules) if (r.media && /prefers-color-scheme/.test(r.media.mediaText)) kurallar.push([r, r.media.mediaText]);
    for (const [r, m] of kurallar) r.media.mediaText = t === 'koyu' ? 'all' : t === 'acik' ? 'not all' : m;
  };
  const yaz = d => { d.guncelleme = new Date().toISOString(); localStorage.setItem(K, JSON.stringify(d)); tema(d.ayarlar.tema); return true; };
  const bildir = (baslik, govde, id) => { const n = new Notification(baslik, { body: govde, icon: 'img/icon.png' }); n.onclick = () => { window.focus(); if (id) git(id); }; };
  const izin = async () => 'Notification' in window && (Notification.permission === 'granted' || (Notification.permission === 'default' && await Notification.requestPermission() === 'granted'));
  const kontrol = elle => {
    let g = {}; try { g = JSON.parse(localStorage.getItem(G)) || {}; } catch { }
    const l = Core().bildirimler(oku(), g), s = Date.now();
    try { l.slice(0, 8).forEach(b => { bildir(b.baslik, b.govde, b.id); g[b.anahtar] = s; }); if (l.length > 8) { bildir('Unutma', (l.length - 8) + ' hatırlatma daha var.'); l.slice(8).forEach(b => { g[b.anahtar] = s; }); } } catch { return 0; }
    for (const k of Object.keys(g)) if (s - g[k] > 400 * 864e5) delete g[k];
    localStorage.setItem(G, JSON.stringify(g)); return l.length;
  };
  window.api = {
    yukle: async () => { try { for (const [a, b] of Object.entries(await fotolar())) goster(a, b); } catch { } const d = oku(); tema(d.ayarlar.tema); return { data: d, fotoKlasoru: '', veriYolu: 'bu tarayıcı', klasor: '', surum: '1.0.0' }; },
    kaydet: async d => yaz(d), fotoUrl: ad => url.get(ad) || '', fotoKaydet: fotoYaz,
    fotoSil: async ad => { ad = temiz(ad); await islem('readwrite', s => s.delete(ad)); if (url.has(ad)) { URL.revokeObjectURL(url.get(ad)); url.delete(ad); } return true; },
    fotoGoster: async () => true, klasorAc: async () => true, acilis: async () => true,
    yedekAl: async () => WEB.indir('Unutma-Yedek-' + Core().today() + '.json', JSON.stringify({ unutmaYedek: 1, tarih: new Date().toISOString(), data: oku(), fotolar: await fotolar() })),
    yedekYukle: async () => {
      const m = await WEB.sec(); if (!m) return null; let y; try { y = JSON.parse(m); } catch { throw new Error('Bu dosya okunamadı.'); }
      const d = WEB.temizle(y.unutmaYedek ? y.data : y); if (!d || !Array.isArray(d.kayitlar)) throw new Error('Bu dosya bir Unutma yedeği değil.');
      for (const [a, b] of Object.entries(y.fotolar || {})) await fotoYaz(a, b);
      d.ayarlar = Object.assign(Core().bosVeri().ayarlar, d.ayarlar || {}); yaz(d); return oku();
    },
    csvDisa: async c => WEB.indir('Unutma-Kayitlar-' + Core().today() + '.csv', '\ufeff' + c, 'text/csv'),
    bildirimTest: async () => { try { if (!await izin()) return false; bildir('🔔 Unutma', 'Bildirimler çalışıyor. Sayfa açıkken yaklaşan bir şey olunca haber vereceğim.'); return true; } catch { return false; } },
    bildirimKontrol: async () => await izin() ? kontrol() : 0,
    gitDinle: f => { git = f; }
  };
  const oto = () => { if ('Notification' in window && Notification.permission === 'granted') kontrol(); };
  setTimeout(oto, 6000); setInterval(oto, 3600000);
  function Core() { return window.UCore; }
})();
