'use strict';
/* Yarıda bırakılan dersin yeri. Her uygulama kendi adıyla yazar: { uygulama: { dersId: { ...yer, z: zaman } } }. Ders bitince silinir. */
window.YARIM = (() => {
  const K = 'yarim', EN_COK = 40, nesne = o => o && typeof o === 'object' && !Array.isArray(o) ? o : null, var_ = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const oku = () => { try { return nesne(JSON.parse(localStorage.getItem(K))) || {}; } catch { return {}; } };
  const yaz = o => { try { localStorage.setItem(K, JSON.stringify(o)); } catch { /* yer yoksa ders yine çalışır */ } };
  return {
    al(uyg, id) { const o = oku(), u = var_(o, uyg) && nesne(o[uyg]); return u && var_(u, id) ? nesne(u[id]) : null; },
    koy(uyg, id, veri) {
      const o = oku(), u = o[uyg] = (var_(o, uyg) && nesne(o[uyg])) || {}; u[id] = { ...veri, z: Date.now() };
      const l = Object.keys(u); if (l.length > EN_COK) l.sort((a, b) => (u[a]?.z || 0) - (u[b]?.z || 0)).slice(0, l.length - EN_COK).forEach(k => delete u[k]);
      yaz(o);
    },
    sil(uyg, id) { const o = oku(); if (!var_(o, uyg)) return; if (id === undefined) delete o[uyg]; else if (nesne(o[uyg])) delete o[uyg][id]; yaz(o); }
  };
})();
