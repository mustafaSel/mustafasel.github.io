/* Unutma — ortak tarih ve hatırlatma mantığı (hem pencere hem arka plan kullanır) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.UCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const pad = (n) => String(n).padStart(2, '0');
  const ds = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const pd = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const today = () => ds(new Date());
  const addDays = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return ds(d); };
  const addMonths = (s, n) => {
    const d = pd(s); const day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n);
    d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return ds(d);
  };
  const diff = (a, b) => Math.round((pd(a) - pd(b)) / 864e5);
  const isDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
  const fmt = (s) => { if (!isDate(s)) return '–'; const d = pd(s); return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`; };
  const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const fmtLong = (s) => { if (!isDate(s)) return '–'; const d = pd(s); return `${d.getDate()} ${AYLAR[d.getMonth()]} ${d.getFullYear()}`; };

  /* tekrar: { tur: 'yok' | 'gun' | 'hafta' | 'ay' | 'yil', aralik: n } */
  const step = (s, t, yon = 1) => {
    if (!t || !t.tur || t.tur === 'yok') return null;
    const n = Math.max(1, Number(t.aralik) || 1) * yon;
    if (t.tur === 'gun') return addDays(s, n);
    if (t.tur === 'hafta') return addDays(s, 7 * n);
    if (t.tur === 'ay') return addMonths(s, n);
    return addMonths(s, 12 * n);
  };
  const tekrarMetni = (t) => {
    if (!t || !t.tur || t.tur === 'yok') return 'Tek sefer';
    const n = Math.max(1, Number(t.aralik) || 1);
    const ad = { gun: 'gün', hafta: 'hafta', ay: 'ay', yil: 'yıl' }[t.tur];
    if (n === 1) return { gun: 'Her gün', hafta: 'Her hafta', ay: 'Her ay', yil: 'Her yıl' }[t.tur];
    return `${n} ${ad}da bir`;
  };

  const KATEGORILER = {
    garanti: { ad: 'Garanti Kasası', tekil: 'Garanti', ikon: '🧾', renk: '#7C5CFF', fiil: 'garantisi bitiyor', gecti: 'garantisi bitti', esik: null },
    belge: { ad: 'Belgeler', tekil: 'Belge', ikon: '🪪', renk: '#2563EB', fiil: 'süresi doluyor', gecti: 'süresi doldu', esik: null },
    abonelik: { ad: 'Abonelik ve Faturalar', tekil: 'Abonelik / Fatura', ikon: '💳', renk: '#DB2777', fiil: 'ödeme günü yaklaşıyor', gecti: 'ödeme günü geçti', esik: [3, 1, 0] },
    bakim: { ad: 'Ev ve Araç Bakımı', tekil: 'Bakım', ikon: '🛠️', renk: '#0D9488', fiil: 'zamanı yaklaşıyor', gecti: 'zamanı geçti', esik: [7, 1, 0] },
    mutfak: { ad: 'Mutfak', tekil: 'Mutfak ürünü', ikon: '🥛', renk: '#65A30D', fiil: 'son kullanma tarihi yaklaşıyor', gecti: 'son kullanma tarihi geçti', esik: [2, 0] }
  };

  const aktif = (k) => !k.arsiv && isDate(k.tarih);

  function durum(k, t = today()) {
    if (!isDate(k.tarih)) return { gun: null, seviye: 'yok' };
    const g = diff(k.tarih, t);
    let s = g < 0 ? 'gecti' : g <= 7 ? 'acil' : g <= 30 ? 'yakin' : 'iyi';
    if (k.kategori === 'garanti' && g < 0) s = 'bitti';
    if (k.kategori === 'mutfak' && g >= 0) s = g <= 2 ? 'acil' : g <= 5 ? 'yakin' : 'iyi';
    return { gun: g, seviye: s };
  }

  function gunMetni(g) {
    if (g == null) return 'Tarih yok';
    if (g === 0) return 'Bugün';
    if (g === 1) return 'Yarın';
    if (g === -1) return 'Dün';
    if (g < 0) return `${-g} gün geçti`;
    if (g < 60) return `${g} gün kaldı`;
    if (g < 730) return `${Math.round(g / 30.44)} ay kaldı`;
    return `${(g / 365.25).toFixed(1).replace('.', ',')} yıl kaldı`;
  }

  /* abonelik/fatura için aylık ortalama maliyet */
  function aylikTutar(k) {
    if (k.kategori !== 'abonelik' || k.arsiv || !(Number(k.tutar) > 0)) return 0;
    const t = k.tekrar || { tur: 'ay', aralik: 1 };
    const n = Math.max(1, Number(t.aralik) || 1);
    const f = { gun: 30.44 / n, hafta: 4.345 / n, ay: 1 / n, yil: 1 / (12 * n) }[t.tur];
    return f ? Number(k.tutar) * f : 0;
  }

  /* ileriye dönük ödemeler: [{tarih, tutar, k}] */
  function gelecekOdemeler(kayitlar, bas, bit) {
    const out = [];
    for (const k of kayitlar) {
      if (k.kategori !== 'abonelik' || k.arsiv || !isDate(k.tarih)) continue;
      let d = k.tarih; let guard = 0;
      while (d && d <= bit && guard++ < 500) {
        if (d >= bas) out.push({ tarih: d, tutar: Number(k.tutar) || 0, k });
        d = step(d, k.tekrar);
      }
    }
    return out.sort((a, b) => (a.tarih < b.tarih ? -1 : 1));
  }

  /* bugün gönderilmesi gereken bildirimler */
  function bildirimler(data, gonderilen = {}, t = today()) {
    const ay = (data && data.ayarlar) || {};
    const genelEsik = (Array.isArray(ay.hatirlat) && ay.hatirlat.length ? ay.hatirlat : [30, 7, 1]).map(Number).sort((a, b) => b - a);
    const out = [];
    for (const k of (data && data.kayitlar) || []) {
      if (!aktif(k) || k.sessiz) continue;
      const kat = KATEGORILER[k.kategori]; if (!kat) continue;
      const esik = kat.esik || [...genelEsik, 0];
      const g = diff(k.tarih, t);
      let anahtar = null; let govde = '';
      if (g < 0) {
        if (k.kategori === 'garanti' || g < -30) continue;
        anahtar = `${k.id}|${k.tarih}|gecti`;
        govde = `${kat.gecti} (${fmt(k.tarih)})`;
      } else {
        const uygun = esik.filter((e) => g <= e);
        if (!uygun.length) continue;
        const e = Math.min(...uygun);
        anahtar = `${k.id}|${k.tarih}|${e}`;
        const kisa = kat.fiil.replace(' yaklaşıyor', '');
        govde = g === 0 ? `Bugün: ${kisa}!` : g === 1 ? `Yarın ${kisa} (${fmt(k.tarih)})` : `${g} gün sonra ${kisa} (${fmt(k.tarih)})`;
      }
      if (gonderilen[anahtar]) continue;
      out.push({ anahtar, id: k.id, baslik: `${kat.ikon} ${k.baslik}`, govde });
    }
    return out;
  }

  function bosVeri() {
    return {
      uygulama: 'Unutma', surum: 1, guncelleme: new Date().toISOString(),
      ayarlar: { ad: '', hatirlat: [30, 7, 1], tema: 'sistem', acilistaBaslat: false, tepsiyeKucult: true, paraBirimi: 'TL' },
      kayitlar: []
    };
  }

  return { pad, ds, pd, today, addDays, addMonths, diff, isDate, fmt, fmtLong, AYLAR, step, tekrarMetni, KATEGORILER, aktif, durum, gunMetni, aylikTutar, gelecekOdemeler, bildirimler, bosVeri };
});
