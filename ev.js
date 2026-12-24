// Uygulamaların menüsüne ana sayfaya dönüş bağlantısı ekler. Menü yeniden çizilirse geri koyar.
(() => {
  const yerler = document.currentScript.dataset.yer;
  const koy = () => document.querySelectorAll(yerler).forEach(k => {
    let a = k.querySelector(':scope > .eve-don');
    if (!a) {
      a = document.createElement('a'); a.className = 'eve-don'; a.href = '../index.html'; a.setAttribute('aria-label', 'Tüm uygulamalar');
      a.style.cssText = 'display:flex;align-items:center;flex:none;min-height:32px;padding:4px 10px;font-size:13px;line-height:1.2;color:inherit;opacity:.85;text-decoration:none;white-space:nowrap;-webkit-app-region:no-drag'; k.prepend(a);
    }
    const dar = k.clientWidth < 140 || k.id === 'top', m = dar ? '←' : '← Tüm uygulamalar';
    if (a.textContent !== m) { a.textContent = m; a.style.fontSize = dar ? '20px' : '13px'; a.style.justifyContent = dar ? 'center' : ''; }
  });
  new MutationObserver(koy).observe(document.body, { childList: true, subtree: true }); addEventListener('resize', koy); koy();
})();
