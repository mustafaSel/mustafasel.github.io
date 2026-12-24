// Betik yükleyici: önce seçili dilin dosyaları, onlar yüklenince uygulama betikleri sırayla.
// Dil dosyası yoksa uygulama betikleri hiç çalıştırılmaz (konsol hatası olmaz); seçim silinip İngilizceyle yeniden açılır.
(() => {
  const d = PLAT.dil(), ekle = (s, sonra, hata) => { const e = document.createElement('script'); e.src = s; e.async = false; e.onload = sonra; e.onerror = hata; document.body.append(e); return e; };
  const geri = () => { try { localStorage.removeItem('iy-dil'); } catch { } if (d !== 'en') location.reload(); };
  ekle(`dil/${d}.js`, () => ekle(`dil/${d}-kural.js`, () => { for (const s of ['icons.js', 'core.js', 'visual.js', 'session.js', 'screens.js']) ekle(s); }, geri), geri);
})();
