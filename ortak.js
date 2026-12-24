// Masaüstü sürümündeki dosya kaydet / dosya aç pencerelerinin tarayıcı karşılığı.
window.WEB = {
  // Dışarıdan gelen yedekteki metinler sayfaya HTML olarak karışamasın
  temizle(o) {
    const metin = (s, ad) => { s = s.replace(/</g, '‹').replace(/>/g, '›'); return ad === 'id' || ad === 'tarih' || ad === 'paraBirimi' ? s.replace(/["'&]/g, '') : s; };
    const gez = (v, ad) => typeof v === 'string' ? metin(v, ad) : Array.isArray(v) ? v.map(x => gez(x, ad)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [metin(k, 'id'), gez(x, k)])) : v;
    return gez(o);
  },
  indir(ad, metin, tur = 'application/json') {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([metin], { type: tur })); a.download = ad;
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 10000); return ad;
  },
  sec: () => new Promise(r => {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
    i.onchange = async () => r(i.files[0] ? await i.files[0].text() : null); i.oncancel = () => r(null); i.click();
  })
};
