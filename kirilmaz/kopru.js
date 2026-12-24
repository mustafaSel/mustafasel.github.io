(() => {
  const K = 'kd-data', yaz = j => { try { localStorage.setItem(K, j); return true; } catch { alert('Kaydedilemedi: tarayıcı depolaması dolu ya da kapalı.'); return false; } };
  window.api = {
    load: async () => localStorage.getItem(K), save: async j => yaz(j), saveSync: yaz, dataPath: async () => 'bu tarayıcıda',
    exportFile: async (ad, icerik) => WEB.indir(ad, icerik, ad.endsWith('.csv') ? 'text/csv' : 'application/json'),
    importJSON: async () => { const m = await WEB.sec(); if (!m) return null; try { return JSON.stringify(WEB.temizle(JSON.parse(m))); } catch { return m; } }, printPDF: async () => { setTimeout(() => window.print(), 100); return null; }
  };
})();
