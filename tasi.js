'use strict';
// Eski adresteki ilerlemeyi tek dosyaya indirir; yeni adresteki "Geri yükle" bu dosyayı açar.
(() => {
  const IZINLI = /^(kd-data|unutma-veri|unutma-bildirim|matematik-ilerleme|kivilcim|ingilizce-yolu-[a-z]{2,3}|iy-dil|tuse\.v1|morsUstasi\.v1|yarim|giris-tema|kedi-sevgi)$/;
  const anahtar = Object.keys(localStorage).filter(k => IZINLI.test(k)), mesaj = document.getElementById('mesaj');
  if (!anahtar.some(k => !/^(giris-tema|kedi-sevgi|iy-dil)$/.test(k))) return;
  document.getElementById('ilerleme').hidden = false;
  const fotolar = () => new Promise((r, x) => {
    const q = indexedDB.open('unutma', 1); q.onupgradeneeded = () => q.result.createObjectStore('foto'); q.onerror = () => x(q.error);
    q.onsuccess = () => { const db = q.result, t = db.transaction('foto', 'readonly'), s = t.objectStore('foto'), a = s.getAllKeys(), b = s.getAll(); t.oncomplete = () => { db.close(); r(Object.fromEntries(a.result.map((k, i) => [k, b.result[i]]))); }; t.onerror = () => { db.close(); x(t.error); }; };
  });
  document.getElementById('indir').onclick = async () => {
    let foto; try { foto = await fotolar(); } catch { mesaj.textContent = 'Unutma fotoğrafları okunamadı, dosya indirilmedi. Yeniden dene.'; return; }
    WEB.indir('ilerleme-yedegi.json', JSON.stringify({ egitimSitesi: 1, tarih: new Date().toISOString(), veri: Object.fromEntries(anahtar.map(k => [k, localStorage.getItem(k)])), foto }));
    mesaj.textContent = 'İndirildi. Şimdi Patiders’i aç, sayfanın altındaki “Geri yükle” düğmesiyle bu dosyayı seç.';
  };
})();
