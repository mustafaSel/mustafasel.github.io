'use strict';
const $ = s => document.querySelector(s);
const depo = { al: k => { try { return localStorage.getItem(k); } catch { return null; } }, koy: (k, v) => { try { localStorage.setItem(k, v); } catch { } } };

/* ---- Tema ---- */
const kok = document.documentElement, temaDugme = document.querySelectorAll('[data-tema-sec]');
const temaCiz = () => temaDugme.forEach(b => b.setAttribute('aria-pressed', b.dataset.temaSec === kok.dataset.tema));
temaDugme.forEach(b => { b.onclick = () => { kok.dataset.tema = b.dataset.temaSec; depo.koy('giris-tema', b.dataset.temaSec); temaCiz(); }; });
temaCiz();

/* ---- Kedi ---- */
const kedi = $('#kedi'), bebek = $('#bebek'), balon = $('#balon'), yumak = $('#yumak');
const rastgele = d => d[Math.floor(Math.random() * d.length)];
const azHareket = matchMedia('(prefers-reduced-motion: reduce)');
let sevgi = Math.max(0, parseInt(depo.al('kedi-sevgi'), 10) || 0), oyun = false, uykuZ, soylemeZ, sonSoz = 0;
const zaman = {};
const hal = (ad, ms) => { kedi.classList.add(ad); clearTimeout(zaman[ad]); zaman[ad] = setTimeout(() => kedi.classList.remove(ad), ms); };
const soyle = (m, ms = 3500) => { balon.textContent = m; sonSoz = performance.now(); clearTimeout(soylemeZ); if (ms) soylemeZ = setTimeout(() => { balon.textContent = kedi.classList.contains('uyku') ? 'Zzz…' : 'Bugün ne öğreniyoruz?'; }, ms); };
const sayacCiz = () => { $('#sayac').textContent = sevgi ? `${sevgi} kalp` : ''; };
sayacCiz();

function nokta(e) { const m = kedi.getScreenCTM(); return m ? new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()) : { x: 230, y: 168 }; }
function bak(x, y) { const dx = x - 230, dy = y - 168, u = Math.hypot(dx, dy) || 1, k = Math.min(1, u / 130); bebek.setAttribute('transform', `translate(${(dx / u * 6 * k).toFixed(1)} ${(dy / u * 4 * k).toFixed(1)})`); }

function uyan() {
  const uyuyordu = kedi.classList.contains('uyku'); kedi.classList.remove('uyku'); clearTimeout(uykuZ);
  uykuZ = setTimeout(() => { if (!oyun) { kedi.classList.add('uyku'); soyle('Zzz…', 0); } }, 30000); return uyuyordu;
}
addEventListener('pointermove', e => { if (uyan()) soyle('Hmm? Uyumuyordum.'); if (!oyun && e.pointerType === 'mouse') { const p = nokta(e); bak(p.x, p.y); } }, { passive: true });
addEventListener('keydown', () => { if (uyan()) soyle('Hmm? Uyumuyordum.'); });
uyan();

function kalp(x, y) {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'), b = .8 + Math.random() * .7;
  p.setAttribute('d', 'M0 8 C-16 -4 -9 -15 0 -7 C9 -15 16 -4 0 8Z'); p.setAttribute('class', 'kalp'); p.setAttribute('transform', `translate(${x + (Math.random() - .5) * 40} ${y - 12}) scale(${b})`);
  $('#kalpler').append(p); setTimeout(() => p.remove(), 1300);
}

function sev(x, y) { sevgi++; depo.koy('kedi-sevgi', sevgi); sayacCiz(); hal('mutlu', 1400); kalp(x, y); }
const SOZ = {
  bas: ['Miyav!', 'Bugün ne öğreniyoruz?', 'Hadi bir ders seçelim.', 'Mola bitti, derse dönelim mi?', 'Sen çalış, ben buradayım.', 'Her gün biraz, yeter.'],
  burun: ['Hapşu!', 'Çok yaşa de bana.'], pati: ['Çak bir beşlik!', 'Takım olduk!'],
  gobek: ['Mama saati geldi mi?', 'Koltuğum çok rahat.', 'Miyav miyav!'], kuyruk: ['Hey, kuyruğuma basma!', 'O kuyruk bana lazım.']
};
const SOZ_ARASI = 2500; // art arda basınca söz en az bu kadar (ms) ekranda kalır
let sonDokunus = '';
function dokun(yer, x, y) {
  if (yer === 'kuyruk') { hal('kizgin', 1300); }
  else if (yer === 'pati') { hal('pati-kalk', 1000); sev(x, y); }
  else if (yer === 'burun') { sev(x, y); }
  else sev(x, y);
  if (performance.now() - sonSoz < SOZ_ARASI) return;
  let m; do m = rastgele(SOZ[yer]); while (m === sonDokunus); sonDokunus = m; soyle(m);
}
// Basılı tutup sürükleme kalp çıkarır; yalnızca üstünden geçmek bir şey yapmaz. Kısa basış: dokunulan yere göre tepki.
let yol = 0, son = null, surukleme = 0;
kedi.addEventListener('pointerdown', () => { surukleme = 0; });
kedi.addEventListener('mousedown', e => { e.preventDefault(); kedi.blur(); }); // basınca seçim çerçevesi çıkmasın; Tab ile gelene görünür
kedi.addEventListener('pointermove', e => {
  if (!e.buttons) { son = null; yol = 0; return; }
  const yer = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-yer]')?.dataset.yer;
  if (!yer || yer === 'kuyruk') { son = null; return; }
  if (son) { const d = Math.hypot(e.clientX - son.x, e.clientY - son.y); yol += d; surukleme += d; }
  son = { x: e.clientX, y: e.clientY };
  if (yol > 150) { yol = 0; const p = nokta(e); sev(p.x, p.y); }
}, { passive: true });
kedi.addEventListener('pointerleave', () => { son = null; yol = 0; });
kedi.addEventListener('click', e => { if (surukleme > 150) return; const yer = e.target.closest('[data-yer]')?.dataset.yer; const p = nokta(e); if (yer) dokun(yer, p.x, p.y); else if (performance.now() - sonSoz >= SOZ_ARASI) soyle('Bu koltuk benim!'); });
kedi.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) dokun('bas', 230, 100); } });

$('#yumakAt').onclick = () => {
  if (oyun) return; oyun = true; uyan(); soyle('Yumak! Yakalayacağım!'); const b = $('#yumakAt'); b.disabled = true; yumak.classList.remove('gizli');
  const bas = performance.now(), SURE = azHareket.matches ? 1200 : 4200; let vurdu = 0;
  requestAnimationFrame(function kare(t) {
    const s = Math.min(1, Math.max(0, (t - bas) / SURE)), f = s * 2 % 2, x = azHareket.matches ? 300 : 30 + 400 * (f < 1 ? f : 2 - f), y = 362 - (azHareket.matches ? 0 : Math.abs(Math.sin(s * Math.PI * 6)) * 80 * (1 - s * .5));
    yumak.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${Math.round(x * 3)})`); bak(x, y);
    if (x > 235 && x < 330 && t - vurdu > 1100) { vurdu = t; hal('pati-kalk', 380); }
    if (s < 1) return requestAnimationFrame(kare);
    oyun = false; b.disabled = false; yumak.classList.add('gizli'); bak(230, 168); hal('mutlu', 1500); soyle('Bu turu ben kazandım.');
  });
};
document.querySelectorAll('[data-soz]').forEach(a => { a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') soyle(a.dataset.soz, 6000); }); a.addEventListener('focus', () => { if (a.matches(':focus-visible')) soyle(a.dataset.soz, 6000); }); });

/* ---- Yardım ve puan ---- */
const kutu = $('#destek'), form = $('#destekForm'), durum = $('#destekDurum'), yildizlar = [...document.querySelectorAll('.yildiz label')];
const boya = n => yildizlar.forEach((l, i) => l.classList.toggle('dolu', i < n)), puan = () => +(new FormData(form).get('puan') || 0);
$('#destekAc').onclick = () => { durum.textContent = ''; kutu.showModal(); };
$('#destekKapat').onclick = () => kutu.close();
kutu.addEventListener('click', e => { if (e.target !== kutu) return; const r = kutu.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) kutu.close(); });
yildizlar.forEach((l, i) => { l.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') boya(i + 1); }); });
$('.yildiz').addEventListener('pointerleave', () => boya(puan()));
form.addEventListener('change', () => boya(puan()));
form.addEventListener('submit', async e => {
  e.preventDefault(); const v = new FormData(form), mesaj = v.get('mesaj').trim(), eposta = v.get('eposta').trim(), p = puan();
  if (!p && !mesaj) { durum.textContent = 'Yıldız ver ya da bir mesaj yaz.'; return; }
  if (!form.elements.eposta.checkValidity()) { durum.textContent = 'E-posta adresi eksik görünüyor.'; form.elements.eposta.focus(); return; }
  if (Date.now() - (+depo.al('destek-son') || 0) < 60000) { durum.textContent = 'Az önce gönderdin. Bir dakika sonra yeniden yazabilirsin.'; return; }
  const anahtar = window.AYAR?.mesajAnahtari;
  if (!anahtar) { durum.textContent = 'Mesaj kutusu henüz açılmadı, bu yüzden gönderilemedi.'; return; }
  const b = form.querySelector('.gonder'); b.disabled = true; b.textContent = 'Gönderiliyor…'; durum.textContent = '';
  try {
    const y = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, signal: AbortSignal.timeout(15000),
      body: JSON.stringify({ access_key: anahtar, subject: `Site mesajı: ${v.get('konu')}${p ? ` (${p}/5)` : ''}`, puan: p ? `${p}/5` : 'verilmedi', konu: v.get('konu'), mesaj: mesaj || '(mesaj yok)', ...(eposta && { email: eposta }), botcheck: v.has('botcheck') }) });
    const j = await y.json().catch(() => ({})); if (!y.ok || !j.success) throw Error();
    depo.koy('destek-son', Date.now()); form.reset(); boya(0); durum.textContent = 'Gönderildi, teşekkürler!'; hal('mutlu', 2500); soyle('Teşekkür ederim!');
  } catch { durum.textContent = 'Gönderilemedi. İnternetini kontrol edip yeniden dene; yazdıkların duruyor.'; }
  b.disabled = false; b.textContent = 'Gönder';
});
