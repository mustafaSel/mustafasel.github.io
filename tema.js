// Sayfa çizilmeden önce seçili temayı uygular (siyah ya da beyaz).
(() => {
  let t = null; try { t = localStorage.getItem('giris-tema'); } catch { }
  document.documentElement.dataset.tema = t === 'siyah' || t === 'beyaz' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'siyah' : 'beyaz';
})();
