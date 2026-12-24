(() => {
  const K = 'matematik-ilerleme', nesne = m => { try { const o = JSON.parse(m); return o && typeof o === 'object' ? o : null; } catch { return null; } };
  const yaz = m => { try { localStorage.setItem(K, m); return true; } catch { return 'tarayıcı depolaması dolu ya da kapalı'; } };
  window.depo = {
    yukle: async () => nesne(localStorage.getItem(K)), kaydet: async m => yaz(m), kaydetHemen: yaz,
    disa: async m => WEB.indir('matematik-yedek.json', m), ice: async () => { const m = await WEB.sec(); return m === null ? null : nesne(m) || 'bozuk'; }, surum: async () => '1.0.3'
  };
})();
