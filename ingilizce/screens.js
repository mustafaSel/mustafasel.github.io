'use strict';
/* Ekranlar ve menü. Soru akışı session.js'te, görseller visual.js'tedir. */
var menu; // core.js'teki git() kullanır
(() => {
/* ---- arayüz metinleri: ileride başka arayüz dilleri METIN.<kod> olarak eklenir; tx('anahtar') ile okunur ---- */
const METIN = window.METIN = { tr: {
  uygulama: DIL.ad + ' Yolu', dinle: 'Dinle', tamam: 'Tamam', kapat: 'Kapat', devam: 'Devam et', acik: 'Açık', kapali: 'Kapalı', sistem: 'Sistem', koyu: 'Koyu', dahili: 'Dahili', icerigeGec: 'İçeriğe geç', geri: 'Geri',
  'menu.ana': 'Ana Sayfa', 'menu.dersler': 'Dersler', 'menu.calis': 'Çalış', 'menu.tekrar': 'Tekrar', 'menu.kitaplik': 'Kitaplığım', 'menu.ilerleme': 'İlerlemem', 'menu.ara': 'Ara', 'menu.ayarlar': 'Ayarlar', 'menu.etiket': 'Ana menü', 'menu.bekliyor': '{n} konu bekliyor',
  'fav.ekle': 'Favorilere ekle', 'fav.cikar': 'Favorilerden çıkar', 'fav.eklendi': 'Favorilere eklendi. Kitaplığım bölümünde bulabilirsin.', 'fav.cikti': 'Favorilerden çıkarıldı.', 'fav.etiket': 'Favori: {x}',
  'bos.tekrarYok': 'Henüz tekrar edilecek bir şey yok. Yanlış yaptığın sorular ve çalıştığın kelimeler burada toplanır.', 'bos.tekrarYolunda': 'Şimdilik tekrar yok, hepsi yolunda. Sıradaki tekrar: {z}.', 'bos.fav': 'Henüz favorin yok. Derslerde, kelimelerde ve konuşmalarda yıldıza basınca burada görünür.', 'bos.not': 'Henüz notun yok. Yukarıya yazabilir ya da ders sırasında not alabilirsin.', 'bos.terim': 'Bu terim bulunamadı. Daha kısa yazmayı dene.', 'bos.ara': '"{q}" için sonuç yok. Daha kısa bir kelime dene ya da yazımı kontrol et.',
  'ayar.alt': 'Değişiklikler hemen uygulanır.', 'ayar.sen': 'Sen', 'ayar.ad': 'Adın', 'ayar.ad.y': 'Ana sayfada sana böyle sesleniriz.', 'ayar.ad.yer': 'Adını yaz', 'ayar.hedef': 'Günlük hedef', 'ayar.hedef.y': 'Doğru cevap 1, biten ders 10 puan.', 'hedef.15': '15 rahat', 'hedef.30': '30 düzenli', 'hedef.60': '60 yoğun',
  'ayar.gorunum': 'Görünüm', 'ayar.tema': 'Tema', 'ayar.tema.y': 'Koyu tema akşamları gözü daha az yorar.', 'ayar.yazi': 'Yazı boyutu', 'ayar.yazi.y': 'Rahat okuduğun boyutu seç.', 'yazi.0': 'Küçük', 'yazi.1': 'Normal', 'yazi.2': 'Büyük', 'yazi.3': 'Çok büyük',
  'ayar.ses': 'Ses', 'ayar.hiz': 'Konuşma hızı', 'ayar.hiz.y': 'Yeni başlayanlara yavaş iyi gelir.', 'hiz.0': 'Çok yavaş', 'hiz.1': 'Yavaş', 'hiz.2': 'Normal', 'hiz.3': 'Hızlı', 'ayar.oto': 'Otomatik seslendirme', 'ayar.oto.y': 'Yeni kelime ve cümleler kendiliğinden okunur.',
  'ayar.sesTuru': 'Ses türü', 'ayar.sesTuru.y': 'Dahili ses internetsiz çalışır. Bilgisayarının kendi sesini denemek istersen Sistem\'i seç.', 'ayar.sesTuru.yok': 'Dahili ses kullanılıyor. Bu bilgisayarda ' + DIL.ad + ' bir sistem sesi olmadığı için Sistem seçeneği kapalı.', 'ayar.sesDene': 'Sesi dene',
  'ayar.konusma': 'Konuşma', 'ayar.konusmaAl': 'Konuşma alıştırmaları', 'ayar.konusmaAl.y': 'Mikrofonun yoksa ya da sessiz bir yerdeysen kapat.', 'ayar.mik': 'Mikrofonu dene', 'ayar.mik.y': 'Şunu söyleyeceksin:', 'ayar.mik.ac': 'Denemeyi aç',
  'ayar.veri': 'Verilerin', 'ayar.yedek': 'Yedekle', 'ayar.yedek.y': 'İlerlemeni bir dosyaya kaydeder. Başka bilgisayara taşıyabilirsin.', 'ayar.yedek.b': 'Yedek al', 'ayar.yukle': 'Geri yükle', 'ayar.yukle.y': 'Daha önce aldığın yedeği açar.', 'ayar.yukle.b': 'Yedek seç', 'ayar.sifirla': 'İlerlemeyi sıfırla', 'ayar.sifirla.y': 'Her şeye en baştan başlarsın.', 'ayar.sifirla.b': 'Sıfırla',
  'ayar.hakkinda': 'Hakkında', 'ayar.hakkinda.1': 'sıfırdan, Türkçe anlatımla öğretir.', 'ayar.hakkinda.2': 'Verilerin yalnızca bu tarayıcıda kalır. Tarayıcı verilerini silersen kaybolur; ara sıra yedek al.', 'ayar.hakkinda.3': 'Sesin yalnız bu bilgisayarda değerlendirilir ve kaydedilmez.', 'ayar.lisans': 'Kullanılan açık kaynak parçalar', 'ayar.lisans.y': 'Electron (MIT), sherpa-onnx (Apache 2.0), Piper ses modeli ve eSpeak NG (GPL 3.0), Vosk (Apache 2.0), Plus Jakarta Sans yazı tipi (SIL OFL 1.1), Lucide simgeleri (ISC).',
  'yedek.tamam': 'Yedek kaydedildi: ', 'yedek.hata': 'Yedek kaydedilemedi. Başka bir klasör seçmeyi dene.', 'yukle.bozuk': 'Bu dosya açılamadı', 'yukle.bozuk.y': 'Seçtiğin dosya bir ' + DIL.ad + ' Yolu yedeği değil ya da bozulmuş. İlerlemen değişmedi. "Yedek al" ile kaydettiğin .json dosyasını seç.', 'yukle.dil': 'Bu yedek başka bir dile ait', 'yukle.dil.y': 'İlerlemen değişmedi. Bu dilin yedeğini seç.', 'yukle.sor': 'Yedek yüklensin mi?', 'yukle.sor.y': 'Yedekte {a} biten ders var. Şu anki ilerlemenin ({b} biten ders) yerine geçecek.', 'yukle.b': 'Yükle', 'yukle.tamam': 'Yedeğin yüklendi.',
  'sifirla.1': 'İlerlemen silinsin mi?', 'sifirla.1.y': 'Biten derslerin, puanların, rozetlerin, favorilerin, notların ve yazıların silinecek. Önce yedek alman iyi olur.', 'sifirla.2': 'Son kez soruyoruz', 'sifirla.2.y': 'Bu işlem geri alınamaz. Her şey silinsin mi?', 'sifirla.2.b': 'Evet, hepsini sil'
} };
const tx = (k, d) => { let x = (METIN[S.arayuz] || METIN.tr)[k] ?? METIN.tr[k] ?? k; if (d) for (const a in d) x = x.split('{' + a + '}').join(d[a]); return x; };
const LG = ` lang="${DIL.bcp}"`; // yabancı dildeki metinler ekran okuyucuda doğru okunsun

/* ---- yardımcılar ---- */
document.head.insertAdjacentHTML('beforeend', `<style>
[hidden]{display:none!important}
.tile .ok{color:var(--ok);font-weight:700;margin-top:auto;padding-top:.3rem}
.g3-geri{display:inline-flex;align-items:center;gap:.4rem;color:var(--mut);font-weight:650;min-height:2.5rem;margin-bottom:.3rem}.g3-geri:hover{color:var(--en)}
.g3-un{padding:0;margin-bottom:1rem}.g3-un summary{padding:1.05rem 1.3rem;cursor:pointer;display:flex;align-items:center;gap:.8rem;list-style:none;border-radius:1.1rem}.g3-un summary::-webkit-details-marker{display:none}.g3-un summary h2{flex:1;font-size:1.1rem}.g3-un summary>svg{transition:transform .2s;color:var(--mut)}.g3-un[open] summary>svg{transform:rotate(180deg)}.g3-un .ic{padding:0 .5rem .6rem}
.g3-c{border-radius:.3rem}.g3-c.pl{background:var(--soft);box-shadow:0 0 0 .15em var(--soft)}.g3-an{color:var(--amb);font-weight:650;font-size:.92em}
.gw{padding:0 .05em;cursor:pointer}.gw:hover{background:var(--ambs)}
.g3-p{display:flex;gap:.6rem;align-items:flex-start}.g3-p p{flex:1;min-width:0}
.g3-iki{display:grid;grid-template-columns:1fr 1fr;gap:.8rem}.g3-iki .opt{margin:0;height:100%;min-height:3.6rem;justify-content:center;text-align:center;overflow-wrap:anywhere}
.g3-say{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}.g3-say .card{padding:1.1rem;text-align:center}.g3-say b{display:block;font-size:1.7rem;font-weight:800;letter-spacing:-.02em}.g3-say span{color:var(--mut);font-size:.9rem}
.g3-sat{display:flex;gap:.4rem;align-items:center;margin-bottom:.7rem}.g3-sat .bub{margin-bottom:0}.g3-sat.me{flex-direction:row-reverse}.g3-sat.me .bub{margin-left:0}
.g3-tut{font-style:normal;background:var(--nos);color:var(--no);border-radius:.3rem;padding:0 .2em;font-weight:700}
.g3-tara{overflow-x:auto;padding:.4rem .6rem}.g3-tek{text-decoration:none;font-weight:500;display:inline;color:inherit}
.g3-sec{display:flex;align-items:center;gap:1rem;width:100%;text-align:left;padding:1.05rem 1.2rem;border:2px solid var(--line);border-radius:1.1rem;background:var(--sf);margin-bottom:.8rem}.g3-sec:hover,.g3-sec.on{border-color:var(--pri)}.g3-sec.on{background:var(--soft)}.g3-sec>svg{font-size:1.6rem;color:var(--en)}.g3-sec b{display:block;font-size:1.1rem}.g3-sec span span{color:var(--mut);display:block;font-size:.95rem}
nav .brand img{border-radius:.5rem}nav button{flex:none;min-height:2.6rem}.seg{flex-wrap:wrap}.seg button,.tabs button{min-height:2.5rem}.btn{white-space:normal;min-height:2.5rem}
@media(max-width:900px){.g3-say{grid-template-columns:1fr 1fr}}
@media(max-height:620px) and (max-width:900px){nav .brand{display:none}}
@media(max-height:680px){nav{padding-top:.5rem;padding-bottom:.5rem;gap:.1rem}nav button{min-height:40px;padding-top:.2rem;padding-bottom:.2rem}.brand{padding-bottom:.4rem}}
</style>`);
document.addEventListener('click', e => { const a = e.target.closest?.('[data-atla]'); if (!a) return; e.preventDefault(); const m = $('main'); if (m) { m.focus(); m.scrollTop = 0; } });
document.addEventListener('error', e => { if (e.target.dataset?.logo !== undefined) e.target.hidden = true; }, true);

const kac = o => Object.keys(o).length;
const gitN = (ekran, arg) => `data-go="${ekran}"${arg === undefined ? '' : ` data-a="${esc(JSON.stringify(arg))}"`}`;
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-go]'); if (!b) return;
  const menuden = !e.detail && b.closest('nav'); // klavyeyle gelindiyse odak menüde kalsın
  git(b.dataset.go, b.dataset.a === undefined ? undefined : JSON.parse(b.dataset.a));
  if (menuden) $(`nav [data-go="${b.dataset.go}"]`)?.focus();
});
// kok içindeki data-is="ad" düğmelerini isler[ad]'a bağlar
const bagla = (kok, isler) => { kok.onclick = e => { const b = e.target.closest('[data-is]'); if (b && kok.contains(b) && !b.disabled) isler[b.dataset.is]?.(b, e); }; };
const w = (h, dar) => `<div class="w${dar ? ' n' : ''} in">${h}</div>`;
const geri = (ad, ekran, arg) => `<button class="g3-geri" ${gitN(ekran, arg)}>${ic('arrow-left')}${esc(ad)}</button>`;
const ust = (b, alt = '', yan = '') => `<div class="top"><div class="g"><h1>${esc(b)}</h1>${alt ? `<p>${alt}</p>` : ''}</div>${yan}</div>`;
const kutu = ({ s, em, b, y, ok, go, a }) => `<button class="tile" ${gitN(go, a)}>${em ? `<span class="em" aria-hidden="true">${esc(em)}</span>` : ic(s)}<b>${esc(b)}</b><span>${esc(y)}</span>${ok ? `<span class="ok">${ic('check')} ${esc(ok)}</span>` : ''}</button>`;
const bos = (s, m, d = '') => `<div class="emp">${ic(s)}<p>${esc(m)}</p>${d}</div>`;
const cubuk = (p, ad = 'İlerleme') => `<div class="bar" role="progressbar" aria-label="${esc(ad)}" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
const yzd = (a, b) => b ? Math.round(a / b * 100) : 0;
const dinle = (t, ek = '') => `<button class="ib" data-say="${esc(t)}" ${ek} aria-label="${tx('dinle')}: ${esc(t)}" title="${tx('dinle')}">${ic('volume-2')}</button>`;
const favB = (k, ne) => `<button class="ib${S.fav[k] ? ' on' : ''}" data-yildiz="${esc(k)}" aria-pressed="${!!S.fav[k]}" aria-label="${esc(tx('fav.etiket', { x: ne }))}" title="${tx(S.fav[k] ? 'fav.cikar' : 'fav.ekle')}">${ic('star')}</button>`;
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-yildiz]'); if (!b) return; const k = b.dataset.yildiz;
  if (S.fav[k]) delete S.fav[k]; else S.fav[k] = 1; save();
  b.classList.toggle('on', !!S.fav[k]); b.setAttribute('aria-pressed', !!S.fav[k]); b.title = tx(S.fav[k] ? 'fav.cikar' : 'fav.ekle');
  toast(tx(S.fav[k] ? 'fav.eklendi' : 'fav.cikti'));
});
const seg = (is, secenek, deger) => `<div class="seg" role="group">${secenek.map(([v, ad]) => `<button data-is="${is}" data-v="${esc(v)}" class="${v === deger ? 'on' : ''}" aria-pressed="${v === deger}">${ad}</button>`).join('')}</div>`;
const suSeviye = () => (siradaki() || LES.at(-1)).lv;
const svAd = lv => { const l = LV.find(x => x.id === lv); return `${l.cefr} · ${l.ad}`; };
const seviyeSekme = (ekran, sec) => `<div class="tabs">${LV.map(l => `<button class="${l.id === sec ? 'on' : ''}" aria-pressed="${l.id === sec}" ${gitN(ekran, l.id)}>${esc(l.cefr)} ${esc(l.ad)}</button>`).join('')}</div>`;
const seviyeyeGore = (liste, ciz) => LV.map(l => { const x = liste.filter(y => y.lv === l.id); return x.length ? `<div class="sec"><h2>${esc(svAd(l.id))}</h2></div><div class="grid">${x.map(ciz).join('')}</div>` : ''; }).join('');
const bilinen = t => D.vocab[t].w.filter((x, i) => S.srs[`v:${t}:${i}`]?.k > 0).length;
const rx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let tumCumle; const cumleler = () => tumCumle ||= [...LES.flatMap(l => l.o), ...D.talks.flatMap(t => t.l.map(x => [x[1], x[2]]))];
// Kelimenin kendi örneği yoksa ders ve konuşma cümlelerinden bulunur
function ornekBul(x) { if (x[2]) return [x[2], '']; const r = new RegExp(`(?<!\\p{L})${rx(x[0])}(?!\\p{L})`, 'iu'); return cumleler().find(c => c[0].split(' ').length > 2 && r.test(c[0])) || null; }
function sayac(ok, id) { const g = bugun(); if (ok) { g.d++; SRS.dogru(id); puan(1); } else { g.y++; SRS.yanlis(id); save(); } }
const cumleBol = p => [...new Intl.Segmenter(DIL.bcp, { granularity: 'sentence' }).segment(p)].map(x => x.segment);

/* Bir dizi cümleyi sırayla okur; aynı düğme durdurur. liste: [{t, kisi, el}] */
function oynatici(kok) {
  let no = 0, acik = null;
  const birak = () => { no++; if (acik) { acik.innerHTML = acik.eski; acik = null; } }, dur = () => { birak(); sus(); };
  return {
    dur,
    async cal(d, liste, hiz = S.hiz) {
      const buydu = d === acik; dur(); if (buydu) return;
      const ben = no; acik = d; d.eski = d.innerHTML; d.innerHTML = ic('square') + (d.classList.contains('ib') ? '' : 'Durdur');
      for (let i = 0; i < liste.length; i++) {
        const { t, kisi, el } = liste[i], s = liste[i + 1]; el?.scrollIntoView({ block: 'nearest' });
        const p = soyle(t, { hiz, kisi, el }); if (s && S.sesTuru !== 'sistem') sesUret(DIL.soyle(s.t), hiz / (s.kisi ? 1.17 : 1)); // sıradaki cümle şimdiden hazırlansın
        const ok = await p; if (ben !== no || !kok.isConnected) return; if (!ok) break;
      }
      birak();
    }
  };
}

/* ---- mikrofon parçası: kaydeder, tanır, kelime kelime boyar ---- */
let kayit = null; const mikKapat = () => { kayit?.iptal(); kayit = null; };
const zamanAsimi = (p, ms) => Promise.race([p, new Promise((r, x) => setTimeout(() => x(new Error('süre')), ms))]);
// dar: tek kelimelik telaffuz çifti. Tanıyıcı yalnız hedef ve rakip kelimeyi bekler; "yanlış" denmez, rakip duyulduysa ipucu verilir.
function mikrofon(yer, hedef, { rakip, bitti, dar, ipucu } = {}) {
  yer.innerHTML = `<div class="ctr"><button class="big" aria-label="Konuşmaya başla">${ic('mic')}</button><div class="bar" style="width:9rem"><i style="width:0;transition:none"></i></div><p class="mut" role="status" style="margin:0">Düğmeye bas ve söyle.</p><div data-sonuc></div></div>`;
  const d = $('.big', yer), yazi = $('[role=status]', yer), sev = $('.bar i', yer), son = $('[data-sonuc]', yer); let mesgul = false;
  const kapandi = m => { mesgul = false; d.disabled = false; d.classList.remove('rec'); d.innerHTML = ic('mic'); d.setAttribute('aria-label', 'Konuşmaya başla'); sev.style.width = 0; yazi.textContent = m; };
  d.onclick = async () => {
    if (kayit && mesgul) return kayit.dur(); if (mesgul) return;
    mesgul = true; d.disabled = true; son.innerHTML = ''; yazi.textContent = 'Mikrofon açılıyor...';
    let k; try { k = await kaydet({ seviye: x => sev.style.width = x * 100 + '%' }); } catch (e) {
      return kapandi(e?.name === 'NotFoundError' ? 'Mikrofon bulunamadı. Takılı olduğundan emin ol. Şimdilik yüksek sesle söyleyip devam edebilirsin.' : e?.name === 'NotAllowedError' ? 'Mikrofon izni yok. Bilgisayarının gizlilik ayarlarından mikrofona izin ver.' : 'Mikrofon açılamadı. Başka bir uygulama kullanıyor olabilir.');
    }
    if (!d.isConnected) return k.iptal();
    kayit = k; d.disabled = false; d.classList.add('rec'); d.innerHTML = ic('square'); d.setAttribute('aria-label', 'Kaydı bitir'); yazi.textContent = 'Seni dinliyorum. Bitince kendiliğinden durur.';
    const v = await k.bitti; if (kayit === k) kayit = null; if (!v || !d.isConnected) return;
    d.disabled = true; d.classList.remove('rec'); d.innerHTML = ic('mic'); yazi.textContent = window.Vosk ? 'Değerlendiriliyor...' : 'Değerlendiriliyor... İlk seferde biraz sürebilir.';
    let r; try { r = await zamanAsimi(degerlendir(hedef, v.parcalar, v.rate, rakip, dar ? { dar: true } : undefined), 60000); } catch { if (d.isConnected) kapandi('Ses tanıma şu anda çalışmadı. Dinleyip yüksek sesle tekrar edebilirsin.'); return; }
    if (!d.isConnected) return; const duydu = r.soz.replace(/\[unk\]/g, ' ').trim(); let iyi = r.puan >= yeterli && !!duydu;
    if (dar) {
      const k = norm(duydu).split(' '), hd = r.puan === undefined ? k.includes(norm(hedef)) : r.puan >= 1, rk = hd ? null : rakip?.find(x => r.rakipDuyuldu === x || k.includes(norm(x)));
      iyi = hd; kapandi(hd ? 'Çok iyi, anlaşılıyor!' : rk ? `Sanki "${rk}" dedin. "${hedef}" için farkı bir daha dinle${ipucu ? ': ' + ipucu : ''}.` : 'Anlaşılmadı, bir daha dene.');
      son.innerHTML = `<button class="btn o sl" data-kendi style="margin-top:.6rem">${ic('play')}Kendi sesini dinle</button>`; $('[data-kendi]', son).onclick = () => v.cal(); return bitti?.({ ...r, duydu, iyi, rakipDuyuldu: rk });
    }
    kapandi(!duydu ? 'Seni duyamadım. Mikrofona biraz yaklaşıp yeniden dene.' : iyi ? 'Çok iyi, anlaşılıyor!' : 'Kırmızı kelimeleri dinleyip bir kez daha dene.');
    son.innerHTML = `${duydu ? `<div>${r.kelime.map(x => `<span class="wd ${x.ok ? 'r' : 'n'}">${esc(x.w)}</span>`).join('')}</div>` : ''}<button class="btn o sl" data-kendi style="margin-top:.6rem">${ic('play')}Kendi sesini dinle</button>`;
    $('[data-kendi]', son).onclick = () => v.cal(); bitti?.({ ...r, duydu, iyi });
  };
}

/* ---- menü ---- */
const MENU = [['ana', 'house'], ['dersler', 'book-open'], ['calis', 'dumbbell'], ['tekrar', 'rotate-ccw'], ['kitaplik', 'library'], ['ilerleme', 'chart-column'], 0, ['ara', 'search'], ['ayarlar', 'settings']];
const UST = { kelime: 'calis', konusma: 'calis', okuma: 'calis', yazma: 'calis', telaffuz: 'calis', fiiller: 'calis' };
menu = () => {
  const su = UST[simdi[0]] || simdi[0], n = SRS.zamani().length;
  return `<a class="atla" href="#" data-atla>${tx('icerigeGec')}</a><nav aria-label="${tx('menu.etiket')}"><div class="brand"><img src="simge.png" alt="" data-logo><span>${esc(tx('uygulama'))}</span></div>${MENU.map(m => { if (!m) return '<i class="sp"></i>'; const [k, s] = m, ad = tx('menu.' + k), r = k === 'tekrar' && n, on = su === k; return `<button ${gitN(k)} class="${on ? 'on' : ''}"${on ? ' aria-current="page"' : ''} title="${ad}" aria-label="${ad}${r ? ', ' + tx('menu.bekliyor', { n }) : ''}">${ic(s)}<span>${ad}</span>${r ? `<b class="pill" aria-hidden="true">${n > 99 ? '99+' : n}</b>` : ''}</button>`; }).join('')}</nav>`;
};

/* ---- ilk açılış ---- */
EKRAN.karsilama = kok => {
  let adim = 0;
  const HEDEF = [[15, 'Rahat', 'günde yaklaşık 5 dakika', 'snail'], [30, 'Düzenli', 'günde yaklaşık 10 dakika', 'target'], [60, 'Yoğun', 'günde yaklaşık 20 dakika', 'flame']];
  const ADIM = [
    () => `<h1>${esc(DIL.ad)} öğrenmeye hoş geldin!</h1><p class="lead" style="margin-top:.8rem">Hiç bilmiyor olsan da sorun değil. Her şey Türkçe, kısa ve adım adım anlatılıyor. Acele yok, istediğin kadar tekrar edebilirsin.</p><label for="ad" style="font-weight:700">Sana nasıl seslenelim? <span class="mut" style="font-weight:400">(istersen boş bırak)</span></label><input class="inp" id="ad" maxlength="40" autocomplete="off" placeholder="Adın" value="${esc(S.ad)}" style="margin:.5rem 0 1.4rem"><button class="btn" data-is="ileri">Devam et ${ic('arrow-right')}</button>`,
    () => `<h1>Günde ne kadar çalışmak istersin?</h1><p class="mut" style="margin:.6rem 0 1.2rem">Her doğru cevap 1 puan, biten her ders 10 puan. Hedefini sonra Ayarlar'dan değiştirebilirsin.</p>${HEDEF.map(([n, a, y, s]) => `<button class="g3-sec${S.hedef === n ? ' on' : ''}" aria-pressed="${S.hedef === n}" data-is="hedef" data-v="${n}">${ic(s)}<span><b>${a}: ${n} puan</b><span>${y}</span></span></button>`).join('')}<div class="row" style="margin-top:1.2rem"><button class="btn o" data-is="don">Geri</button><button class="btn" data-is="ileri">Devam et ${ic('arrow-right')}</button></div>`,
    () => `<h1>${S.ad ? esc(S.ad) + ', nereden' : 'Nereden'} başlayalım?</h1><p class="mut" style="margin:.6rem 0 1.2rem">Yanlış seçmekten korkma. Bütün dersler her zaman açık.</p><button class="g3-sec" data-is="bastan">${ic('sparkles')}<span><b>Hiç bilmiyorum, en baştan</b><span>İlk dersten başlarız.</span></span></button><button class="g3-sec" data-is="olc">${ic('chart-column')}<span><b>Seviyemi ölç</b><span>Kısa bir testle sana uygun yeri buluruz.</span></span></button><button class="btn o" data-is="don" style="margin-top:.6rem">Geri</button>`
  ];
  const ciz = () => { kok.innerHTML = `<div class="fb" style="display:grid"><div class="in" style="margin:auto;width:100%;max-width:34rem"><p class="step">Adım ${adim + 1} / 3</p>${ADIM[adim]()}</div></div>`; $('#ad', kok)?.focus(); };
  const ileri = () => { const i = $('#ad', kok); if (i) S.ad = i.value.trim().slice(0, 40); adim++; save(); ciz(); };
  bagla(kok, {
    ileri, don() { adim--; ciz(); }, hedef(b) { S.hedef = +b.dataset.v; save(); ciz(); $('.g3-sec.on', kok)?.focus(); },
    bastan() { S.basladi = true; S.basSeviye = LV[0].id; save(); git('ana'); }, olc() { save(); git('seviyeTesti', { ilk: true }); }
  });
  kok.onkeydown = e => { if (e.key === 'Enter' && e.target.id === 'ad') { e.preventDefault(); ileri(); } };
  ciz();
};
EKRAN.karsilama.tam = true;

/* ---- ana sayfa ---- */
EKRAN.ana = kok => {
  const d = siradaki(), g = bugun(), n = seri(), sa = new Date().getHours(), yeni = !kac(S.ders), lv = suSeviye(), bek = SRS.zamani().length;
  const selam = sa < 5 ? 'İyi geceler' : sa < 12 ? 'Günaydın' : sa < 18 ? 'İyi günler' : 'İyi akşamlar', hp = Math.min(100, yzd(g.p, S.hedef));
  let kart;
  if (d) { const x = LES.filter(l => l.lv === d.lv), b = x.filter(l => S.ders[l.id]).length; kart = `<button class="cont" ${gitN('ders', d.id)}><span class="g"><small>${esc(svAd(d.lv))} · ${esc(d.unit)}</small><b>${esc(d.ad)}</b><small>${esc(d.hedef)}</small><small style="display:block;margin-top:.5rem">Bu seviyede ${b} / ${x.length} ders bitti</small></span><span class="go">${yeni ? 'Derse başla' : 'Devam et'} ${ic('arrow-right')}</span></button>`; }
  else kart = `<button class="cont" ${gitN(bek ? 'tekrar' : 'dersler')}><span class="g"><small>Tebrikler!</small><b>Bütün dersleri bitirdin 🎉</b><small>${bek ? 'Şimdi zamanı gelen konuları tekrar edip bilgini taze tut.' : 'İstediğin derse geri dönebilir, okuma ve konuşma çalışabilirsin.'}</small></span><span class="go">${bek ? 'Tekrar et' : 'Derslere bak'} ${ic('arrow-right')}</span></button>`;
  // Seviyeye en yakın, bitmemiş ilk içerik; önce kendi seviyesi, sonra üstü, sonra altı
  const uy = (liste, f) => { const i = LV.findIndex(l => l.id === lv), s = x => { const k = LV.findIndex(l => l.id === x.lv) - i; return k < 0 ? 10 - k : k; }; return liste.map((x, no) => ({ x, no })).filter(z => f(z.x, z.no)).sort((a, b) => s(a.x) - s(b.x) || a.no - b.no)[0]; };
  const t = uy(D.vocab, (v, i) => bilinen(i) < v.w.length), k = uy(D.talks, (v, i) => !S.konus[i]), r = uy(D.reads, (v, i) => S.oku[i] === undefined), o = [];
  if (bek) o.push({ s: 'rotate-ccw', b: 'Tekrar', y: `${bek} konu seni bekliyor. Unutmadan bir bak.`, go: 'tekrar' });
  if (t) o.push({ em: t.x.e, b: 'Kelime: ' + t.x.ad, y: `${bilinen(t.no)} / ${t.x.w.length} kelime öğrendin.`, go: 'kelime', a: t.no });
  if (k) o.push({ em: k.x.e, b: 'Konuşma: ' + k.x.ad, y: k.x.y, go: 'konusma', a: k.no });
  if (r) o.push({ s: r.x.k === 'dinleme' ? 'headphones' : 'file-text', b: (r.x.k === 'dinleme' ? 'Dinleme: ' : 'Okuma: ') + r.x.ad, y: 'Kısa bir metin ve birkaç soru.', go: 'okuma', a: r.no });
  kok.innerHTML = w(`${ust(selam + (S.ad ? ', ' + S.ad : '') + '!', yeni ? 'İlk dersin hazır. Yaklaşık 5 dakika sürer.' : hp >= 100 ? 'Bugünkü hedefine ulaştın. Harika!' : 'Kaldığın yerden devam edelim.')}${kart}
  <div class="card row" style="margin-top:1rem;gap:1.3rem"><div class="ring" style="--p:${hp}" role="img" aria-label="Günlük hedef: yüzde ${hp}"><span>%${hp}</span></div><div style="flex:1;min-width:min(11rem,100%)"><b>Bugünkü hedef</b><br><span class="mut">${g.p} / ${S.hedef} puan${hp < 100 ? `, ${S.hedef - g.p} puan kaldı` : ''}</span></div><div class="row" style="flex:1;min-width:min(13rem,100%);flex-wrap:nowrap"><span style="font-size:1.6rem;color:var(--amb)">${ic('flame')}</span><span>${n ? `<b>${n} gün üst üste</b><br><span class="mut">${g.p >= ESIK ? 'Bugün de çalıştın.' : `Seriyi korumak için bugün ${ESIK} puan topla.`}</span>` : `<b>Serini başlat</b><br><span class="mut">Bugün ${ESIK} puan topla, yarın devam et.</span>`}</span></div></div>
  ${o.length ? `<div class="sec"><h2>Başka ne yapabilirsin?</h2></div><div class="grid g3">${o.slice(0, 3).map(kutu).join('')}</div>` : ''}`);
};

/* ---- dersler ---- */
EKRAN.dersler = (kok, arg) => {
  const lv = LV.some(l => l.id === arg) ? arg : suSeviye(), s = LV.find(l => l.id === lv), hep = LES.filter(l => l.lv === lv), b = hep.filter(l => S.ders[l.id]).length, nx = siradaki(), buNx = nx?.lv === lv ? nx : hep.find(l => !S.ders[l.id]), sn = S.sinav[lv];
  const satir = i => { const l = L[i], x = S.ders[i], sr = buNx?.id === i; return `<button class="les${x ? ' dn' : sr ? ' nx' : ''}" ${gitN('ders', i)}><span class="no">${x ? ic('check') : hep.indexOf(l) + 1}</span><span class="g"><b>${esc(l.ad)}</b><small>${esc(l.hedef)}</small></span>${x ? `<span class="mut sm" title="En iyi sonucun">%${x.p}</span>` : sr ? '<b class="sm" style="color:var(--en)">Sıradaki</b>' : ''}</button>`; };
  kok.innerHTML = w(`${ust('Dersler', 'Sırayla gitmek en kolayı. Ama istediğin dersi açabilirsin.')}${seviyeSekme('dersler', lv)}
  <div class="card" style="margin-bottom:1rem"><h2>${esc(svAd(lv))}</h2><p class="mut" style="margin:.3rem 0 .8rem">${esc(s.y)}</p>${cubuk(yzd(b, hep.length), s.ad + ' ilerlemesi')}<div class="row" style="margin-top:.9rem;justify-content:space-between"><span class="mut sm">${b} / ${hep.length} ders bitti</span>${buNx ? `<button class="btn" ${gitN('ders', buNx.id)}>Sıradaki: ${esc(buNx.ad)} ${ic('arrow-right')}</button>` : ''}</div></div>
  ${s.units.map(u => { const bt = u.ders.filter(i => S.ders[i]).length, tamam = bt === u.ders.length; return `<details class="card g3-un"${tamam ? '' : ' open'}><summary><h2>${esc(u.ad)}</h2><span class="mut sm">${tamam ? 'Bitti' : `${bt} / ${u.ders.length}`}</span>${ic('chevron-down')}</summary><div class="ic">${u.ders.map(satir).join('')}</div></details>`; }).join('')}
  <div class="card row" style="margin-top:1.4rem"><span style="font-size:1.9rem;color:var(--amb)">${ic('trophy')}</span><div style="flex:1;min-width:min(13rem,100%)"><h2>${esc(s.ad)} seviye sınavı</h2><p class="mut" style="margin:.2rem 0 0">${sn?.g ? `Geçtin! En iyi sonucun %${+sn.p || 0}.` : sn ? `Son sonucun %${+sn.p || 0}. Hazır olunca yeniden dene.` : b < hep.length ? 'Dersleri bitirince girmen önerilir, ama şimdi de deneyebilirsin.' : 'Bütün dersler bitti. Hazırsın!'}</p></div><button class="btn${b < hep.length || sn?.g ? ' s' : ''}" ${gitN('sinav', lv)}>${sn ? 'Yeniden gir' : 'Sınava gir'}</button></div>
  <p style="margin-top:1.4rem"><button class="g3-geri" ${gitN('seviyeTesti')}>${ic('rotate-ccw')}Seviye testini yeniden yap</button></p>`);
};

/* ---- çalış ---- */
EKRAN.calis = kok => {
  const r = k => { const x = D.reads.map((y, i) => [y, i]).filter(([y]) => y.k === k); return `${x.filter(([, i]) => S.oku[i] !== undefined).length} / ${x.length}`; };
  kok.innerHTML = w(`${ust('Çalış', 'Bugün neyi geliştirmek istersin?')}<div class="grid">${[
    { s: 'graduation-cap', b: 'Kelimeler', y: 'Konulara göre kelimeler, kartlar ve eşleştirme oyunu.', go: 'kelime' },
    { s: 'messages-square', b: 'Günlük konuşmalar', y: `Kafede, doktorda, yolda: dinle ve rol yap. Biten: ${D.talks.filter((x, i) => S.konus[i]).length} / ${D.talks.length}`, go: 'konusma' },
    { s: 'file-text', b: 'Okuma', y: `Kısa metinler ve sorular. Biten: ${r('okuma')}`, go: 'okuma', a: 'okuma' },
    { s: 'headphones', b: 'Dinleme', y: `Metni görmeden dinle, soruları yanıtla. Biten: ${r('dinleme')}`, go: 'okuma', a: 'dinleme' },
    { s: 'pen-line', b: 'Yazma', y: `Örnekli küçük yazı görevleri. Biten: ${D.writes.filter((x, i) => S.yaz[i]?.b).length} / ${D.writes.length}`, go: 'yazma' },
    { s: 'audio-lines', b: 'Telaffuz', y: 'Karışan sesleri ayırt et ve kendin söyle.', go: 'telaffuz' },
    ...(D.verbs?.length ? [{ s: 'table-2', b: DIL.fiilBicim?.baslik || 'Fiiller', y: DIL.fiilBicim?.aciklama || '', go: 'fiiller' }] : [])
  ].map(kutu).join('')}</div>`);
};

/* ---- kelimeler ---- */
EKRAN.kelime = (kok, arg) => {
  const v = typeof arg === 'number' && D.vocab[arg];
  if (!v) {
    const lv = LV.some(l => l.id === arg) ? arg : suSeviye();
    kok.innerHTML = w(`${geri('Çalış', 'calis')}${ust('Kelimeler', 'Bir konu seç. Günde bir tur kart bile çok şey katar.')}${seviyeSekme('kelime', lv)}<div class="grid">${D.vocab.map((x, i) => x.lv !== lv ? '' : kutu({ em: x.e, b: x.ad, y: `${x.w.length} kelime, ${bilinen(i)} öğrenildi`, ok: bilinen(i) === x.w.length ? 'Tamamlandı' : '', go: 'kelime', a: i })).join('')}</div>`);
    return;
  }
  const t = arg, id = i => `v:${t}:${i}`, hepsi = v.w.map((x, i) => i); let tus = null, deste = [];
  S.tema_k[t] = { ...S.tema_k[t], son: gunAd() }; save();
  const kd = e => { if (!e.ctrlKey && !e.altKey && !e.repeat) tus?.(e); }; document.addEventListener('keydown', kd); temizle = () => document.removeEventListener('keydown', kd);
  const bas = a => `<button class="g3-geri" data-is="liste">${ic('arrow-left')}${esc(v.ad)}</button><h1 style="margin-bottom:1rem">${esc(a)}</h1>`;
  const yaz = (h, dar) => { sus(); tus = null; kok.innerHTML = w(h, dar); kok.scrollTop = 0; };

  function liste() {
    const b = bilinen(t);
    yaz(`${geri('Kelimeler', 'kelime', v.lv)}${ust(`${v.e} ${v.ad}`, `${esc(svAd(v.lv))} · ${v.w.length} kelime, ${b} öğrenildi`)}${cubuk(yzd(b, v.w.length), 'Öğrenilen kelimeler')}
    <div class="row" style="margin:1.2rem 0"><button class="btn" data-is="kart">${ic('layers')}Kartlarla öğren</button><button class="btn s" data-is="esle">${ic('sparkles')}Eşleştir</button><button class="btn s" data-is="test">${ic('circle-check')}Test et</button></div>
    <div class="card" style="padding:.4rem 1rem">${v.w.map((x, i) => `<div class="li">${dinle(x[0])}<div class="g"><span class="e sel"${LG}>${esc(x[0])}</span><span class="mut" aria-hidden="true"> – </span><span class="sel">${esc(x[1])}</span>${x[2] ? `<div class="mut sm sel"${LG}>${esc(x[2])}</div>` : ''}</div>${S.srs[id(i)]?.k > 0 ? `<span style="color:var(--ok)" title="Öğrenildi">${ic('check')}</span>` : ''}${favB(`k:${t}:${i}`, x[0])}</div>`).join('')}</div>`);
  }

  function kartlar() {
    // Önce zamanı gelen ve zor kelimeler, sonra yeniler, en son iyi bilinenler
    const once = i => { const x = S.srs[id(i)]; return !x ? 1 : x.d <= Date.now() || x.k < 1 ? 0 : 2 + x.k; };
    const sira = shuf(hepsi).sort((a, b) => once(a) - once(b)).slice(0, 10), top = sira.length, zor = new Set(); let bildi = 0;
    const on = () => {
      if (!sira.length) return son(); const x = v.w[sira[0]];
      yaz(`${bas('Kartlarla öğren')}${cubuk(yzd(bildi, top))}<p class="mut sm" style="margin:.5rem 0 .9rem">${bildi} / ${top} kelime tamam</p><button class="card flash" data-is="cevir"><span><span class="e"${LG}>${esc(x[0])}</span><br><span class="mut">Anlamını hatırlıyor musun?</span></span></button><div class="row" style="justify-content:center;margin-top:1rem"><button class="btn o" data-say="${esc(x[0])}">${ic('volume-2')}Dinle</button><button class="btn" data-is="cevir">Kartı çevir</button></div>`, 1);
      $('.flash', kok).focus({ preventScroll: true }); if (S.oto) soyle(x[0]);
    };
    const son = () => yaz(`${bas('Bu tur bitti!')}<div class="card ctr"><div style="font-size:3rem" aria-hidden="true">🎉</div><h2>${top} kelimeyi çalıştın</h2><p class="mut">${zor.size ? `${zor.size} kelimeyi yeniden görmek istedin. Onları Tekrar bölümünde yine soracağız.` : 'Hepsini bildin. Zamanı gelince kısaca hatırlatacağız.'}</p><div class="row" style="justify-content:center"><button class="btn" data-is="kart">Yeni tur</button><button class="btn s" data-is="test">Test et</button><button class="btn o" data-is="liste">Listeye dön</button></div></div>`, 1);
    isler.cevir = () => {
      const x = v.w[sira[0]], o = ornekBul(x);
      $('.flash', kok).outerHTML = `<div class="card flash in"><div><span class="mut" style="font-weight:700"${LG}>${esc(x[0])}</span><div class="e">${esc(x[1])}</div>${o ? `<p style="margin:1rem 0 0"${LG}>${fmt('`' + o[0].replace(/`/g, '') + '`')}${o[1] ? `<br><span class="mut">${esc(o[1])}</span>` : ''}</p>` : ''}</div></div>`;
      const r = $('.row', kok); r.innerHTML = `<button class="btn o" data-is="tekrar">${ic('rotate-ccw')}Tekrar göster</button><button class="btn" data-is="bildim">${ic('check')}Biliyorum</button>`; $('[data-is=bildim]', r).focus({ preventScroll: true });
      tus = e => { if (e.key === '1' || e.key === 'ArrowLeft') isler.tekrar(); else if (e.key === '2' || e.key === 'ArrowRight') isler.bildim(); };
    };
    isler.tekrar = () => { const i = sira.shift(); zor.add(i); SRS.yanlis(id(i)); save(); sira.push(i); on(); };
    isler.bildim = () => { const i = sira.shift(), x = S.srs[id(i)]; if (!zor.has(i)) { if (!x || x.d <= Date.now()) puan(1); SRS.dogru(id(i), true); } bildi++; save(); on(); };
    on();
  }

  function eslestir() {
    if (deste.length < 5) deste = shuf(hepsi); const gr = [];
    for (const i of deste) if (gr.length < 5 && !gr.some(j => v.w[j][1] === v.w[i][1])) gr.push(i);
    deste = deste.filter(i => !gr.includes(i));
    const sag = shuf(gr), hatali = new Set(); let sec = null, kalan = gr.length, kilit = false;
    const dg = (i, y) => `<button class="opt" data-is="sec" data-i="${i}" data-y="${y}" aria-pressed="false">${y ? esc(v.w[i][1]) : `<span style="color:var(--en)"${LG}>${esc(v.w[i][0])}</span>`}</button>`;
    yaz(`${bas('Eşleştir')}<p class="mut">Soldan bir kelimeye, sonra sağdan anlamına bas.</p><div class="g3-iki">${gr.map((i, n) => dg(i, 0) + dg(sag[n], 1)).join('')}</div><div data-son style="margin-top:1.2rem" role="status"></div>`, 1);
    const isaret = (x, a) => { x.style.borderColor = a ? 'var(--pri)' : ''; x.style.background = a ? 'var(--soft)' : ''; x.setAttribute('aria-pressed', a); };
    isler.sec = b => {
      if (kilit) return; const i = +b.dataset.i, y = b.dataset.y; if (y === '0' && S.oto) soyle(v.w[i][0]);
      if (!sec || sec.dataset.y === y) { if (sec) isaret(sec, false); if (sec === b) { sec = null; return; } sec = b; isaret(b, true); return; }
      const a = sec, j = +a.dataset.i; sec = null; isaret(a, false);
      if (i === j) {
        for (const x of [a, b]) { x.classList.add('r'); x.disabled = true; } if (!hatali.has(i)) sayac(true, id(i)); if (--kalan) return;
        $('[data-son]', kok).innerHTML = `<div class="fbk ok" style="margin-top:0"><h3>${ic('circle-check')}Hepsini eşleştirdin!</h3><p>${hatali.size ? 'Karıştırdığın kelimeleri Tekrar bölümünde yeniden soracağız.' : 'Hiç hata yapmadın.'}</p><div class="row" style="margin-top:.8rem"><button class="btn" data-is="esle">Yeni tur</button><button class="btn o" data-is="liste">Listeye dön</button></div></div>`; $('[data-son] .btn', kok).focus();
      } else {
        kilit = true; const k = a.dataset.y === '0' ? j : i; if (!hatali.has(k)) sayac(false, id(k)); hatali.add(k);
        for (const x of [a, b]) x.classList.add('wr'); setTimeout(() => { kilit = false; for (const x of [a, b]) x.classList.remove('wr'); }, 700);
      }
    };
  }
  const isler = { liste, kart: kartlar, esle: eslestir, test: () => git('alistirma', { baslik: v.ad, sorular: pick(hepsi, 10).map(i => kelimeSor(t, i)), geri: ['kelime', t] }) };
  bagla(kok, isler); liste();
};

/* ---- günlük konuşmalar ---- */
EKRAN.konusma = (kok, no) => {
  const k = D.talks[no];
  if (!k) { kok.innerHTML = w(`${geri('Çalış', 'calis')}${ust('Günlük konuşmalar', 'Önce dinle, sonra bir rolü sen üstlen.')}${seviyeyeGore(D.talks.map((x, i) => ({ ...x, i })), x => kutu({ em: x.e, b: x.ad, y: x.y, ok: S.konus[x.i] ? 'Rolünü yaptın' : '', go: 'konusma', a: x.i }))}`); return; }
  temizle = mikKapat; const oy = oynatici(kok), kisi = r => r === 'B' ? 1 : 0, trYazi = () => tr ? 'Türkçeyi gizle' : 'Türkçeyi göster'; let tr = true;
  const satir = ([r, e, t], ben) => `<div class="g3-sat${ben ? ' me' : ''}"><button class="bub${ben ? ' me' : ''}" data-say="${esc(e)}" data-kisi="${kisi(r)}" title="Dinle"><span class="e"${LG}>${esc(e)}</span><span class="t"${tr ? '' : ' hidden'}>${esc(t)}</span></button>${favB('c:' + e, e)}</div>`;
  const sayfa = () => {
    oy.dur(); mikKapat(); const bs = k.l[0][0];
    kok.innerHTML = w(`${geri('Konuşmalar', 'konusma')}${ust(`${k.e} ${k.ad}`, esc(k.y))}<div class="row" style="margin-bottom:1.3rem"><button class="btn" data-is="hepsi">${ic('play')}Baştan dinle</button><button class="btn o" data-is="tr">${ic('eye')}<span>${trYazi()}</span></button></div><div>${k.l.map(x => satir(x, x[0] === 'B')).join('')}</div>
    <div class="card" style="margin-top:1.4rem"><h2>Şimdi sen konuş</h2><p class="mut" style="margin:.3rem 0 .9rem">Bir rol seç. Karşındakini biz seslendiririz, sıra sana gelince sen söylersin.</p><div class="row"><button class="btn s" data-is="rol" data-r="A">Soldaki kişi ol (${bs === 'A' ? 'sen başlarsın' : 'o başlar'})</button><button class="btn s" data-is="rol" data-r="B">Sağdaki kişi ol (${bs === 'B' ? 'sen başlarsın' : 'o başlar'})</button></div></div>`, 1); kok.scrollTop = 0;
  };
  function rol(r) {
    oy.dur(); let i = -1;
    kok.innerHTML = w(`<button class="g3-geri" data-is="sayfa">${ic('arrow-left')}Konuşmaya dön</button><h1 style="margin-bottom:1rem">${esc(k.ad)}: rol yap</h1><div data-l></div><div data-alt></div>`, 1); kok.scrollTop = 0;
    const l = $('[data-l]', kok), alt = $('[data-alt]', kok);
    const ileri = async () => {
      mikKapat(); if (++i >= k.l.length) return son(); const x = k.l[i];
      if (x[0] !== r) { alt.innerHTML = ''; l.insertAdjacentHTML('beforeend', satir(x)); const b = l.lastElementChild; b.classList.add('in'); b.scrollIntoView({ block: 'end' }); await soyle(x[1], { kisi: kisi(x[0]), el: $('.bub', b) }); if (l.isConnected) ileri(); return; }
      alt.innerHTML = `<div class="card in" style="margin-top:1rem"><p class="step">Sıra sende. Bunu söyle:</p><div class="row" style="flex-wrap:nowrap">${dinle(x[1], `data-kisi="${kisi(r)}"`)}<div><div style="font-size:1.35rem;font-weight:750;color:var(--en);line-height:1.35" class="sel"${LG}>${esc(x[1])}</div><div class="mut">${esc(x[2])}</div></div></div><div data-m style="margin-top:1rem"></div><div class="row end" style="margin-top:.8rem"><button class="btn${S.konusma ? ' o' : ''}" data-is="dedim">Söyledim, devam ${ic('arrow-right')}</button></div></div>`;
      if (S.konusma) mikrofon($('[data-m]', alt), x[1], { bitti: z => { const d = $('[data-is=dedim]', alt); if (z.iyi && d) { d.classList.remove('o'); d.innerHTML = 'Devam ' + ic('arrow-right'); d.focus(); } } });
      alt.scrollIntoView({ block: 'end' });
    };
    isler.dedim = () => { alt.innerHTML = ''; l.insertAdjacentHTML('beforeend', satir(k.l[i], true)); ileri(); };
    const son = () => { const ilk = !S.konus[no]; S.konus[no] = 1; if (ilk) puan(5); alt.innerHTML = `<div class="fbk ok in"><h3>${ic('circle-check')}Konuşmayı tamamladın!</h3><p>${ilk ? '5 puan kazandın. ' : ''}İstersen şimdi öbür rolü dene.</p><div class="row" style="margin-top:.8rem"><button class="btn" data-is="rol" data-r="${r === 'A' ? 'B' : 'A'}">Öbür rolü yap</button><button class="btn o" ${gitN('konusma')}>Konuşmalara dön</button></div></div>`; alt.scrollIntoView({ block: 'end' }); };
    ileri();
  }
  const isler = {
    sayfa, rol: b => rol(b.dataset.r), hepsi: b => oy.cal(b, $$('.bub', kok).map((el, i) => ({ t: k.l[i][1], kisi: kisi(k.l[i][0]), el }))),
    tr(b) { tr = !tr; $$('.bub .t', kok).forEach(e => e.hidden = !tr); $('span', b).textContent = trYazi(); }
  };
  bagla(kok, isler); sayfa();
};

/* ---- okuma ve dinleme ---- */
// Sözlükteki kelimenin çekimli hâlleri (dried up gibi) DIL.cekimDesen ile yakalanır
const sozlukDesen = g => DIL.cekimDesen ? DIL.cekimDesen(g, D.verbs) : rx(g);
function sozluklu(c, g) {
  const r = new RegExp('(?<!\\p{L})(?:' + g.map((x, i) => `(?<g${i}>${sozlukDesen(x[0])})`).join('|') + ')(?!\\p{L})', 'giu'); let o = '', s = 0;
  for (const m of c.matchAll(r)) { const i = g.findIndex((x, n) => m.groups['g' + n] !== undefined); o += esc(c.slice(s, m.index)) + `<button class="gw" data-is="gw" data-i="${i}" title="Anlamını gör">${esc(m[0])}</button>`; s = m.index + m[0].length; }
  return o + esc(c.slice(s));
}
EKRAN.okuma = (kok, no) => {
  const o0 = typeof no === 'number' && D.reads[no], o = o0 && { ...o0, p: o0.p || [], g: o0.g || [], q: o0.q || [] }; // eksik alanlı veri ekranı çökertmesin
  if (!o) {
    const dl = no === 'dinleme'; kok.innerHTML = w(`${geri('Çalış', 'calis')}${ust(dl ? 'Dinleme' : 'Okuma', dl ? 'Önce metni görmeden dinle. Soruları yanıtlayınca metin açılır.' : 'Oku, dinle. Altı noktalı kelimelere basınca anlamı çıkar.')}${seviyeyeGore(D.reads.map((x, i) => ({ ...x, i })).filter(x => x.k === (dl ? 'dinleme' : 'okuma')), x => kutu({ s: dl ? 'headphones' : 'file-text', b: x.ad, y: x.en, ok: S.oku[x.i] !== undefined ? `Bitti, %${S.oku[x.i]}` : '', go: 'okuma', a: x.i }))}`); return;
  }
  const dl = o.k === 'dinleme', oy = oynatici(kok), P = o.p.map(cumleBol), Q = o.q.map(q => ({ ...q, s: shuf(q.o.map((x, i) => i)) })); let acik = !dl, verilen = 0, dogru = 0; temizle = oy.dur;
  const metin = () => `<div class="card read"${LG}>${P.map((p, i) => `<div class="g3-p"><button class="ib" data-is="par" data-i="${i}" aria-label="${i + 1}. paragrafı dinle" title="Paragrafı dinle">${ic('volume-2')}</button><p>${p.map((c, j) => `<span class="g3-c" data-c="${i}-${j}">${sozluklu(c, o.g)}</span>`).join('')}</p></div>`).join('')}</div><div class="card" style="margin-top:1rem"><h3>Bu metindeki kelimeler</h3><div class="row" style="margin-top:.6rem;gap:.4rem 1.3rem">${o.g.map(g => `<span>${fmt('`' + g[0] + '`')} ${esc(g[1])}</span>`).join('')}</div></div>`;
  const kapali = `<div class="card ctr"><span style="font-size:2.4rem;color:var(--en)">${ic('headphones')}</span><p style="margin:0">Metin şimdilik gizli. İstediğin kadar dinleyebilirsin.</p><button class="g3-geri" data-is="ac">${ic('eye')}Duyamıyorsan metni göster</button></div>`;
  kok.innerHTML = w(`${geri(dl ? 'Dinleme' : 'Okuma', 'okuma', o.k)}${ust(o.en, `${esc(o.ad)} · ${esc(svAd(o.lv))}`)}<div class="row" style="margin-bottom:1rem"><button class="btn" data-is="hepsi">${ic('play')}${dl ? 'Dinle' : 'Tamamını dinle'}</button><button class="btn s" data-is="yavas">${ic('snail')}Yavaş dinle</button></div><div data-metin>${acik ? metin() : kapali}</div>
  <div class="sec"><h2>Sorular</h2></div>${Q.map((q, n) => `<div class="card" style="margin-bottom:1rem" data-q="${n}"${LG}><div class="row" style="flex-wrap:nowrap;margin-bottom:.8rem"><p style="flex:1;margin:0;font-size:1.12rem;font-weight:700"><span class="mut">${n + 1}.</span> ${esc(q.q)}</p>${dinle(q.q)}</div>${q.s.map(i => `<button class="opt" data-is="sik" data-i="${i}">${esc(q.o[i])}</button>`).join('')}</div>`).join('')}<div data-son role="status"></div>`, 1);
  const cal = (b, hiz, p) => oy.cal(b, P.flatMap((x, i) => p === undefined || p === i ? x.map((t, j) => ({ t, el: $(`[data-c="${i}-${j}"]`, kok) })) : []), hiz);
  const ac = () => { if (acik) return; acik = true; $('[data-metin]', kok).innerHTML = metin(); };
  bagla(kok, {
    hepsi: b => cal(b, S.hiz), yavas: b => cal(b, Math.max(.5, S.hiz * .7)), par: b => cal(b, S.hiz, +b.dataset.i), ac,
    gw(b) { const n = b.nextElementSibling; if (n?.classList.contains('g3-an')) return n.remove(); b.insertAdjacentHTML('afterend', `<span class="g3-an" lang="tr"> (${esc(o.g[+b.dataset.i][1])})</span>`); },
    sik(b) {
      const k = b.closest('[data-q]'), q = Q[+k.dataset.q], i = +b.dataset.i, ok = i === q.a; verilen++; if (ok) dogru++; sayac(ok);
      $$('.opt', k).forEach(x => { x.disabled = true; if (+x.dataset.i === q.a) x.classList.add('r'); }); if (!ok) b.classList.add('wr');
      k.insertAdjacentHTML('beforeend', `<div class="fbk ${ok ? 'ok' : 'no'} in" role="status" lang="tr"><h3>${ic(ok ? 'circle-check' : 'x')}${ok ? 'Doğru!' : 'Bu kez olmadı'}</h3>${ok ? '' : `<p>Senin cevabın: ${esc(q.o[i])}. Doğrusu: <b>${esc(q.o[q.a])}</b></p>`}<p>${esc(q.y)}</p></div>`);
      if (verilen < Q.length) return; const y = yzd(dogru, Q.length), ilk = S.oku[no] === undefined; S.oku[no] = Math.max(y, S.oku[no] || 0); if (ilk) puan(5); else save();
      const gizli = !acik, sn = D.reads.findIndex((x, j) => j > no && x.k === o.k); ac();
      $('[data-son]', kok).innerHTML = `<div class="fbk ok in"><h3>${ic('circle-check')}${dogru} / ${Q.length} doğru</h3><p>${ilk ? '5 puan kazandın. ' : ''}${gizli ? 'Metin yukarıda açıldı. Bir de okuyarak dinle.' : ''}</p><div class="row" style="margin-top:.8rem">${sn >= 0 ? `<button class="btn" ${gitN('okuma', sn)}>Sıradaki: ${esc(D.reads[sn].ad)}</button>` : ''}<button class="btn o" ${gitN('okuma', no)}>Yeniden çöz</button></div></div>`; $('[data-son]', kok).scrollIntoView({ block: 'nearest' });
    }
  });
};

/* ---- yazma ---- */
const kelimeSay = s => (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
// "I am ... years old." -> parçalar yazıda sırayla geçiyor mu? "...ing" gibi parçalar kelime içinden de başlayabilir.
function kalipVar(k, metin) {
  const p = k.split('...').map((x, i) => (i && /^\p{L}/u.test(x) ? '' : ' ') + norm(x)).filter(x => x.trim());
  const ac = DIL.acilim;
  return acil(metin).some(m => { m = ` ${m} `; let y = 0; return p.every(x => ac(x).some(a => { const j = m.indexOf(a, y); if (j < 0) return false; y = j + a.length; return true; })); });
}
function yaziDenetle(m, g) {
  const n = kelimeSay(m), iyi = [], bak = [], al = (i, u) => `${i > 18 ? '...' : ''}${esc(m.slice(Math.max(0, i - 18), i))}<i class="g3-tut">${esc(m.slice(i, i + u))}</i>${esc(m.slice(i + u, i + u + 18))}${i + u + 18 < m.length ? '...' : ''}`;
  if (n >= g.n) iyi.push(`Uzunluk yeterli: ${n} kelime.`); else bak.push([`Hedefe ${g.n - n} kelime kaldı`, 'Bir ayrıntı daha ekle: ne zaman, nerede, neden?']);
  for (const x of [...m.matchAll(/(?:^|[.!?]["”’)]*\s+|\n\s*)["“‘(]*(\p{Ll}[\p{L}']*)/gu)].filter(x => !(DIL.yazim?.kisaltma || /$^/).test(m.slice(0, x.index + x[0].length)) && !(DIL.yazim?.kucukSerbest || []).includes(x[1])).slice(0, 3)) bak.push([al(x.index + x[0].lastIndexOf(x[1]), x[1].length), 'Cümle büyük harfle başlar.']);
  if (!bak.some(x => x[1].startsWith('Cümle büyük'))) iyi.push('Cümleler büyük harfle başlıyor.');
  const satir = m.split('\n').map(x => x.trim()).filter(Boolean), sonsuz = satir.find(x => !/[.!?:;,]["”’)]*$/.test(x) && (kelimeSay(x) > 4 || satir.length === 1) && !/(^|[.!?]\s+)\p{Lu}[^.!?,]*,[^.!?,]*$/u.test(x.slice(-45))); // "Kind regards, Ali" gibi imza noktasız olur
  if (sonsuz) bak.push([`${esc(sonsuz.length > 30 ? '...' + sonsuz.slice(-30) : sonsuz)}<i class="g3-tut">&nbsp;</i>`, 'Cümlenin sonuna nokta, soru işareti ya da ünlem koy.']); else iyi.push('Noktalama işaretleri yerinde.');
  for (const [r, y] of DIL.hatalar) for (const x of [...m.matchAll(new RegExp(r.source, r.flags.replace('g', '') + 'g'))].slice(0, 2)) bak.push([al(x.index + x[0].length - x[0].trimStart().length, x[0].trim().length), esc(y)]);
  const kl = g.k.filter(k => kalipVar(k, m)), yok = g.k.filter(k => !kl.includes(k));
  if (kl.length) iyi.push('Kullandığın kalıplar: ' + kl.map(esc).join(' | ')); if (yok.length) bak.push(['Şu kalıpları da deneyebilirsin', yok.map(esc).join(' | ')]);
  return `<div class="card in"><h2>Yazının denetimi</h2>${bak.length ? `<h3 style="margin-top:1rem">Bir daha bak</h3>${bak.map(([a, b]) => `<div class="box a" style="margin-top:.6rem">${ic('lightbulb')}<p style="min-width:0;overflow-wrap:anywhere"><b class="t">${a}</b>${b}</p></div>`).join('')}` : ''}${iyi.length ? `<h3 style="margin-top:1.2rem">İyi olanlar</h3>${iyi.map(x => `<div class="row" style="flex-wrap:nowrap;align-items:flex-start;margin-top:.5rem"><span style="color:var(--ok)">${ic('check')}</span><span>${x}</span></div>`).join('')}` : ''}<p class="mut sm" style="margin:1.1rem 0 0">Bu denetim her hatayı bulamaz. Yazını örnek metinle de karşılaştır.</p></div>`;
}
EKRAN.yazma = (kok, no) => {
  const g = D.writes[no];
  if (!g) { kok.innerHTML = w(`${geri('Çalış', 'calis')}${ust('Yazma', 'Kısa bir görev seç. Kalıplar ve örnek metin sana yardım eder.')}${seviyeyeGore(D.writes.map((x, i) => ({ ...x, i })), x => kutu({ s: 'pen-line', b: x.ad, y: `En az ${x.n} kelime`, ok: S.yaz[x.i]?.b ? 'Tamamlandı' : S.yaz[x.i]?.m ? 'Taslağın var' : '', go: 'yazma', a: x.i }))}`); return; }
  const eski = S.yaz[no]?.m;
  kok.innerHTML = w(`${geri('Yazma', 'yazma')}${ust(g.ad, esc(svAd(g.lv)))}<div class="card"><h3>Görevin</h3><p class="sel" style="margin:.4rem 0 1rem">${esc(g.y)}</p><h3>İşine yarayacak kalıplar</h3><p class="mut sm" style="margin:.2rem 0 .6rem">Üstüne basınca yazına eklenir.</p><div class="row" style="gap:.5rem">${g.k.map(k => `<button class="tw" style="font-size:1rem"${LG} data-is="kalip" data-k="${esc(k)}">${esc(k)}</button>`).join('')}</div></div>
  <label for="yazi" class="ask" style="display:block;margin:1.3rem 0 .4rem">Yazın (${esc(DIL.ad)})</label><textarea class="inp" id="yazi"${LG} spellcheck="false" maxlength="6000" placeholder="Buraya yaz. Kendiliğinden kaydedilir.">${esc(typeof eski === 'string' ? eski : '')}</textarea><p data-adet class="mut" style="margin:.4rem 0 1rem"></p>
  <div class="row"><button class="btn" data-is="denet">${ic('circle-check')}Yazımı denetle</button><button class="btn s" data-is="tamam">${ic('check')}Tamamladım</button><button class="btn o" data-is="ornek">${ic('eye')}<span>Örnek metni göster</span></button></div><div data-son style="margin-top:1.2rem" role="status"></div><div data-orn style="margin-top:1.2rem"></div>`, 1);
  const a = $('#yazi', kok), sy = $('[data-adet]', kok), son = $('[data-son]', kok), orn = $('[data-orn]', kok);
  const say = () => { const n = kelimeSay(a.value); sy.innerHTML = `<b style="color:var(--${n >= g.n ? 'ok' : 'ink'})">${n}</b> / ${g.n} kelime`; };
  const yaz = () => { S.yaz[no] = { ...S.yaz[no], m: a.value }; save(); say(); };
  a.oninput = yaz; say();
  bagla(kok, {
    kalip(b) { const i = a.selectionStart, on = i && !/\s$/.test(a.value.slice(0, i)) ? ' ' : ''; a.setRangeText(on + b.dataset.k + ' ', i, a.selectionEnd, 'end'); a.focus(); yaz(); },
    denet() { son.innerHTML = a.value.trim() ? yaziDenetle(a.value, g) : `<div class="box a">${ic('lightbulb')}<p>Önce birkaç cümle yaz. İlk cümlen için bir kalıba basabilirsin.</p></div>`; son.scrollIntoView({ block: 'nearest' }); },
    ornek(b) { const ac = !orn.innerHTML; $('span', b).textContent = ac ? 'Örnek metni gizle' : 'Örnek metni göster'; orn.innerHTML = ac ? `<div class="card in"><h2>Örnek metin</h2><p class="mut sm" style="margin:.2rem 0 .8rem">Dinlemek için bir cümleye bas.</p><div class="read"${LG}>${g.m.map(p => `<p>${cumleBol(p).map(c => `<button class="en g3-tek" data-say="${esc(c.trim())}">${esc(c.trim())}</button>`).join(' ')}</p>`).join('')}</div></div>` : ''; if (ac) orn.scrollIntoView({ block: 'nearest' }); },
    tamam() {
      const n = kelimeSay(a.value); if (n < g.n) return toast(`Tamamlamak için ${g.n - n} kelime daha yaz.`);
      const ilk = !S.yaz[no]?.b; S.yaz[no] = { m: a.value, b: true }; if (ilk) puan(10); else save();
      const sn = D.writes.findIndex((x, i) => !S.yaz[i]?.b); son.innerHTML = `<div class="fbk ok in" style="margin-top:0"><h3>${ic('circle-check')}Eline sağlık!</h3><p>${ilk ? '10 puan kazandın. ' : ''}Yazını örnek metinle karşılaştırmayı unutma.</p><div class="row" style="margin-top:.8rem">${sn >= 0 ? `<button class="btn" ${gitN('yazma', sn)}>Sıradaki görev: ${esc(D.writes[sn].ad)}</button>` : ''}<button class="btn o" ${gitN('yazma')}>Görevlere dön</button></div></div>`; son.scrollIntoView({ block: 'nearest' });
    }
  });
};

/* ---- telaffuz ---- */
const duyma = (p, i) => { const x = p[i * 2]; return { tur: 'sec', q: 'Hangisini duydun?', ses: x, cevapSes: x, o: [p[0], p[2]], a: i, y: `Duyduğun kelime: ${x} (${p[i * 2 + 1]}). Fark: ${p[4]}.` }; };
EKRAN.telaffuz = (kok, no) => {
  const p = D.pairs[no];
  if (!p) {
    const dl = (DIL.sesDersleri || []).filter(i => L[i]);
    kok.innerHTML = w(`${geri('Çalış', 'calis')}${ust('Telaffuz', 'Birbirine karışan sesler. Önce kulağını, sonra ağzını alıştır.')}<div class="card row"><span style="font-size:1.8rem;color:var(--en)">${ic('headphones')}</span><div style="flex:1;min-width:min(12rem,100%)"><h2>Hangisini duydun?</h2><p class="mut" style="margin:.2rem 0 0">Benzer iki kelimeden birini söyleriz, sen seçersin. 10 soru.</p></div><button class="btn" data-is="oyun">Oyuna başla</button></div>
    <div class="sec"><h2>Karışan kelimeler</h2></div><p class="mut">Bir çift seç: dinle, sonra kendin söyle.</p><div class="grid">${D.pairs.map((x, i) => kutu({ s: 'audio-lines', b: `${x[0]} / ${x[2]}`, y: x[4], go: 'telaffuz', a: i })).join('')}</div>
    ${dl.length ? `<div class="sec"><h2>Ses dersleri</h2></div><div class="card" style="padding:.5rem">${dl.map(i => `<button class="les${S.ders[i] ? ' dn' : ''}" ${gitN('ders', i)}><span class="no">${ic(S.ders[i] ? 'check' : 'play')}</span><span class="g"><b>${esc(L[i].ad)}</b><small>${esc(svAd(L[i].lv))}</small></span></button>`).join('')}</div>` : ''}`);
    bagla(kok, { oyun: () => git('alistirma', { baslik: 'Hangisini duydun?', sorular: pick(D.pairs, 10).map(x => duyma(x, Math.random() * 2 | 0)), geri: ['telaffuz'] }) }); return;
  }
  const oy = oynatici(kok); let kim = 0; temizle = () => { mikKapat(); oy.dur(); };
  kok.innerHTML = w(`${geri('Telaffuz', 'telaffuz')}${ust(`${p[0]} / ${p[2]}`, `Fark: ${esc(p[4])}`)}<div class="g3-iki">${[0, 2].map(i => `<button class="card" data-say="${esc(p[i])}" style="text-align:center"><span style="font-size:1.7rem;font-weight:800;color:var(--en);display:block"${LG}>${esc(p[i])}</span><span class="mut">${esc(p[i + 1])}</span><br><span class="mut">${ic('volume-2')} Dinle</span></button>`).join('')}</div>
  <div class="row" style="margin:1rem 0"><button class="btn" data-is="iki">${ic('play')}Sırayla dinle</button><button class="btn s" data-is="oyun">${ic('headphones')}Hangisini duydun?</button></div>
  <div class="card"><h2>Sen söyle</h2>${S.konusma ? `<div class="row" style="margin:.8rem 0 1.1rem">${[0, 1].map(i => `<button class="tw" data-is="kim" data-i="${i}"${LG}>${esc(p[i * 2])}</button>`).join('')}</div><div data-m></div><p class="mut sm" style="margin:1rem 0 0">Tek kelimede bilgisayar bazen yanılır. Kendi sesini dinleyip örnekle karşılaştır.</p>` : '<p class="mut" style="margin:.4rem 0 0">Dinleyip yüksek sesle tekrar et. Mikrofonla denemek için Ayarlar\'dan konuşma alıştırmalarını aç.</p>'}</div>
  <div class="row end" style="margin-top:1rem"><button class="btn o" ${gitN('telaffuz', (no + 1) % D.pairs.length)}>Sıradaki çift ${ic('arrow-right')}</button></div>`, 1);
  const sec = () => {
    if (!S.konusma) return; mikKapat(); $$('[data-is=kim]', kok).forEach((b, i) => { b.style.borderColor = i === kim ? 'var(--pri)' : ''; b.style.background = i === kim ? 'var(--soft)' : ''; b.setAttribute('aria-pressed', i === kim); });
    mikrofon($('[data-m]', kok), p[kim * 2], { rakip: [p[2 - kim * 2]], dar: true, ipucu: p[4] });
  };
  bagla(kok, {
    iki: b => oy.cal(b, [0, 1, 0, 1].map(i => ({ t: p[i * 2], el: $$('.g3-iki .card', kok)[i] })), Math.min(S.hiz, .85)), kim(b) { kim = +b.dataset.i; sec(); soyle(p[kim * 2]); },
    oyun: () => git('alistirma', { baslik: `${p[0]} / ${p[2]}`, sorular: shuf([0, 1, 0, 1, Math.random() * 2 | 0, Math.random() * 2 | 0]).map(i => duyma(p, i)), geri: ['telaffuz', no] })
  });
  sec();
};

/* ---- düzensiz fiiller ---- */
const fiilOku = v => DIL.fiilBicim?.oku(v) ?? v.slice(0, 3).join(', ');
EKRAN.fiiller = kok => {
  kok.innerHTML = w(`${geri('Çalış', 'calis')}${ust(DIL.fiilBicim?.baslik || tx('menu.calis'), DIL.fiilBicim?.aciklama || '', `<button class="btn" data-is="al">Alıştırma yap (${Math.min(10, D.verbs.length)} soru)</button>`)}<div class="srch">${ic('search')}<input class="inp" type="search" placeholder="${esc(DIL.fiilBicim?.ara || 'Ara')}" aria-label="Fiil ara"></div><div class="card g3-tara"><table class="vt"><thead><tr><th></th>${(DIL.fiilBicim?.sutun || ['1', '2', '3']).map(x => `<th>${esc(x)}</th>`).join('')}<th>Türkçesi</th></tr></thead><tbody></tbody></table><div data-yok></div></div>`);
  const ciz = q => { const f = fold(q.trim()), x = D.verbs.filter(v => !f || fold(v.join(' ')).includes(f)); $('tbody', kok).innerHTML = x.map(v => `<tr style="animation:none"><td style="padding:.2rem">${dinle(fiilOku(v))}</td><td class="sel" style="color:var(--en);font-weight:700"${LG}>${esc(v[0])}</td><td${LG}>${esc(v[1].replace('/', ' / '))}</td><td${LG}>${esc(v[2].replace('/', ' / '))}</td><td class="mut">${esc(v[3])}</td></tr>`).join(''); $('thead', kok).hidden = !x.length; $('[data-yok]', kok).innerHTML = x.length ? '' : bos('search', DIL.fiilBicim?.yok || tx('bos.terim')); };
  $('input', kok).oninput = e => ciz(e.target.value); ciz('');
  bagla(kok, { al: () => git('alistirma', { baslik: DIL.fiilBicim?.baslik || '', sorular: pick(D.verbs.map((v, i) => i), Math.min(10, D.verbs.length)).map(fiilSor), geri: ['fiiller'] }) });
};

/* ---- tekrar ---- */
const neZaman = ms => { const dk = Math.ceil((ms - Date.now()) / 6e4); if (dk < 60) return dk <= 1 ? 'birazdan' : `${dk} dakika sonra`; const g = Math.round((new Date(ms).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5); return g < 1 ? 'bugün ' + new Date(ms).toLocaleTimeString('tr', { hour: '2-digit', minute: '2-digit' }) : g === 1 ? 'yarın' : `${g} gün sonra`; };
EKRAN.tekrar = kok => {
  const z = SRS.zamani(), h = SRS.hepsi(), ile = h.filter(i => S.srs[i].d > Date.now()).sort((a, b) => S.srs[a].d - S.srs[b].d), gr = {}; ile.forEach(i => { const n = neZaman(S.srs[i].d); gr[n] = (gr[n] || 0) + 1; });
  const derse = `<button class="btn" ${gitN('ana')}>Derslere devam et</button>`;
  kok.innerHTML = w(`${ust('Tekrar', 'Unutmadan hemen önce hatırlatırız. Böylece aklında kalır.')}${z.length ? `<div class="card row" style="padding:1.7rem;gap:1.3rem"><span style="font-size:2rem;color:var(--en)">${ic('rotate-ccw')}</span><div style="flex:1;min-width:min(13rem,100%)"><h2 style="font-size:1.5rem">${z.length} konu seni bekliyor</h2><p class="mut" style="margin:.2rem 0 0">Kısa sorularla hatırlayacağız.</p></div><button class="btn" style="font-size:1.1rem;padding:.9rem 1.5rem" ${gitN('tekrarOturum')}>Tekrara başla ${ic('arrow-right')}</button></div>` : `<div class="card">${h.length ? bos('circle-check', tx('bos.tekrarYolunda', { z: neZaman(S.srs[ile[0]].d) }), derse) : bos('rotate-ccw', tx('bos.tekrarYok'), derse)}</div>`}
  ${ile.length ? `<div class="sec"><h2>Sıradakiler</h2></div><div class="card" style="padding:.4rem 1.2rem">${Object.entries(gr).slice(0, 6).map(([a, n]) => `<div class="li">${ic('clock')}<span class="g">${a[0].toLocaleUpperCase('tr') + a.slice(1)}</span><b>${n} konu</b></div>`).join('')}</div>` : ''}
  <div class="box t" style="margin-top:1.4rem">${ic('lightbulb')}<div><b class="t">Bu nasıl çalışıyor?</b><p>Yanlış yaptığın soruyu kısa süre sonra yeniden sorarız. Doğru bildikçe aralık uzar: 1 gün, 3 gün, 1 hafta, 2 hafta, 1 ay, 3 ay. Yanlış yaparsan baştan başlar. Buna aralıklı tekrar denir.</p></div></div>`, 1);
};

/* ---- kitaplığım ---- */
const terimSatir = t => `<div class="li" style="flex-wrap:wrap"><div class="g" style="min-width:min(14rem,100%)"><b>${esc(t[1])}</b> <span class="mut">(${fmt('`' + t[0] + '`')})</span><div>${esc(t[2])}</div><div class="mut sm sel">Örnek: <span${LG}>${esc(t[3])}</span></div></div><button class="btn s sl" ${gitN('ders', t[4])}>Derse git</button></div>`;
const notGun = g => { const d = new Date(typeof g === 'string' && g.length === 10 ? g + 'T12:00' : g); return g && !isNaN(d) ? d.toLocaleDateString('tr', { day: 'numeric', month: 'long', year: 'numeric' }) : ''; };
EKRAN.kitaplik = (kok, sk) => {
  if (!['fav', 'not', 'terim'].includes(sk)) sk = 'fav'; let duzen = -1;
  kok.innerHTML = w(`${ust('Kitaplığım', 'Sakladıkların, notların ve dil bilgisi terimleri.')}<div class="tabs">${[['fav', 'Favoriler'], ['not', 'Notlar'], ['terim', 'Terimler sözlüğü']].map(([a, b]) => `<button class="${a === sk ? 'on' : ''}" aria-pressed="${a === sk}" ${gitN('kitaplik', a)}>${b}</button>`).join('')}</div><div></div>`);
  const y = kok.firstElementChild.lastElementChild, isler = {}; bagla(kok, isler);
  if (sk === 'fav') {
    const f = Object.keys(S.fav), ders = f.filter(k => k.startsWith('d:') && L[k.slice(2)]), kel = f.filter(k => k.startsWith('k:')).map(k => { const [, t, i] = k.split(':'); return [k, D.vocab[t]?.w[i]]; }).filter(x => x[1]), cum = f.filter(k => k.startsWith('c:')).map(k => [k, k.slice(2), cumleler().find(c => c[0] === k.slice(2))?.[1] || '']);
    const bol = (b, x, ciz) => x.length ? `<div class="sec" style="margin-top:1.2rem"><h2>${b}</h2></div><div class="card" style="padding:.4rem 1rem">${x.map(ciz).join('')}</div>` : '';
    y.innerHTML = bol('Dersler', ders, k => { const l = L[k.slice(2)]; return `<div class="li"><button class="g" style="min-height:2.5rem" ${gitN('ders', l.id)}><b>${esc(l.ad)}</b><br><span class="mut sm">${esc(l.hedef)}</span></button>${favB(k, l.ad)}</div>`; }) + bol('Kelimeler', kel, ([k, x]) => `<div class="li">${dinle(x[0])}<div class="g"><span class="e sel"${LG}>${esc(x[0])}</span><span class="mut" aria-hidden="true"> – </span><span class="sel">${esc(x[1])}</span></div>${favB(k, x[0])}</div>`) + bol('Cümleler', cum, ([k, a, b]) => `<div class="li">${dinle(a)}<div class="g"><span class="e sel"${LG}>${esc(a)}</span><div class="mut sm">${esc(b)}</div></div>${favB(k, a)}</div>`) || bos('star', tx('bos.fav'), `<button class="btn s" ${gitN('kelime')}>Kelimelere göz at</button>`);
  }
  if (sk === 'not') {
    const satir = (n, i) => `<div class="card" style="margin-bottom:.8rem">${duzen === i ? `<textarea class="inp" id="dn" maxlength="2000" aria-label="Notu düzenle" style="min-height:6rem">${esc(n.t)}</textarea><p class="mut sm" data-sayac style="margin:.3rem 0 0">${n.t.length} / 2000</p><div class="row end" style="margin-top:.7rem"><button class="btn o sl" data-is="vaz">Vazgeç</button><button class="btn sl" data-is="kay">Kaydet</button></div>` : `<p class="sel" style="white-space:pre-wrap;overflow-wrap:anywhere;margin-bottom:.5rem">${esc(n.t)}</p><div class="row" style="gap:.3rem"><span class="mut sm" style="flex:1">${esc(notGun(n.g))}${L[n.l] ? ` <button style="text-decoration:underline;min-height:2.5rem" ${gitN('ders', n.l)}>${esc(L[n.l].ad)}</button>` : ''}</span><button class="ib" data-is="duz" data-i="${i}" aria-label="Notu düzenle" title="Düzenle">${ic('pencil')}</button><button class="ib" data-is="sil" data-i="${i}" aria-label="Notu sil" title="Sil">${ic('trash-2')}</button></div>`}</div>`;
    const ciz = () => { const taslak = $('#yn', y)?.value || ''; y.innerHTML = `<div class="card"><label for="yn" style="font-weight:700">Yeni not</label><textarea class="inp" id="yn" maxlength="2000" style="min-height:5.5rem;margin:.5rem 0 .7rem" placeholder="Aklında kalmasını istediğin bir şey yaz.">${esc(taslak)}</textarea><p class="mut sm" data-sayac style="margin:-.4rem 0 .7rem">${taslak.length} / 2000</p><button class="btn" data-is="ekle">${ic('plus')}Notu kaydet</button></div><div style="margin-top:1.2rem">${S.not.map(satir).reverse().join('') || bos('notebook-pen', tx('bos.not'))}</div>`; };
    y.oninput = e => { const a = e.target, c = a.maxLength > 0 && a.parentElement.querySelector('[data-sayac]'); if (c) c.textContent = `${a.value.length} / ${a.maxLength}`; };
    Object.assign(isler, {
      ekle() { const a = $('#yn', y), t = a.value.trim(); if (!t) { toast('Önce notunu yaz.'); return a.focus(); } S.not.push({ i: Date.now(), l: '', t, g: gunAd() }); save(); a.value = ''; duzen = -1; ciz(); toast('Notun kaydedildi.'); },
      duz(b) { duzen = +b.dataset.i; ciz(); const a = $('#dn', y); a.focus(); a.setSelectionRange(a.value.length, a.value.length); }, vaz() { duzen = -1; ciz(); },
      kay() { const t = $('#dn', y).value.trim(); if (!t) return toast('Not boş olamaz. Silmek için çöp kutusuna bas.'); S.not[duzen].t = t; save(); duzen = -1; ciz(); },
      async sil(b) { const n = S.not[+b.dataset.i]; if (!await sor('Not silinsin mi?', 'Bu not kalıcı olarak silinecek.', 'Sil')) return; S.not = S.not.filter(x => x !== n); save(); if (y.isConnected) { duzen = -1; ciz(); } }
    });
    ciz();
  }
  if (sk === 'terim') {
    y.innerHTML = `<p class="mut">Dil bilgisi kitaplarında geçen kelimelerin kolay açıklaması.</p><div class="srch">${ic('search')}<input class="inp" type="search" placeholder="Terim ara (örnek: sıfat)" aria-label="Terim ara"></div><div></div>`;
    const ciz = q => { const f = fold(q.trim()), x = D.terms.filter(t => !f || fold(t.slice(0, 3).join(' ')).includes(f)); y.lastElementChild.innerHTML = x.length ? `<div class="card" style="padding:.4rem 1.2rem">${x.map(terimSatir).join('')}</div>` : bos('search', tx('bos.terim')); };
    $('input', y).oninput = e => ciz(e.target.value); ciz('');
  }
};

/* ---- ara ---- */
let sonArama = '', dizin;
const lesB = (s, b, y, go, a) => `<button class="les" ${gitN(go, a)}><span class="no">${ic(s)}</span><span class="g"><b>${esc(b)}</b><small>${esc(y)}</small></span></button>`;
// [bölüm, [[başlıkta aranan], [içinde aranan], çizici]]
const dizinKur = () => [
  ['Dersler', LES.map(l => [[l.ad, l.hedef], [l.unit, ...l.p, ...l.s, ...l.o.flat()].map(plain), () => lesB('book-open', l.ad, `${svAd(l.lv)} · ${l.hedef}`, 'ders', l.id)])],
  ['Kelimeler', D.vocab.flatMap((v, t) => v.w.map((x, i) => [[x[0], x[1]], [v.ad], () => `<div class="li">${dinle(x[0])}<div class="g"><span class="e sel"${LG}>${esc(x[0])}</span><span class="mut" aria-hidden="true"> – </span><span class="sel">${esc(x[1])}</span></div><button class="btn o sl" ${gitN('kelime', t)}>${esc(v.ad)}</button>${favB(`k:${t}:${i}`, x[0])}</div>`]))],
  [DIL.fiilBicim?.baslik || 'Fiiller', D.verbs.map(v => [v, [], () => `<div class="li">${dinle(fiilOku(v))}<div class="g"><span class="e sel"${LG}>${esc(v.slice(0, 3).join(' – '))}</span> ${esc(v[3])}</div></div>`])],
  ['Terimler', D.terms.map(t => [[t[0], t[1]], [t[2]], () => terimSatir(t)])],
  ['Konuşmalar', D.talks.map((k, i) => [[k.ad, k.y], k.l.flatMap(x => [x[1], x[2]]), () => lesB('messages-square', k.ad, k.y, 'konusma', i)])],
  ['Okuma ve dinleme', D.reads.map((r, i) => [[r.ad, r.en], r.k === 'okuma' ? r.p : [], () => lesB(r.k === 'dinleme' ? 'headphones' : 'file-text', r.ad, `${r.en} · ${svAd(r.lv)}`, 'okuma', i)])]
].map(([ad, x]) => [ad, x.map(([b, i, c]) => ({ b: b.map(fold), i: fold(i.join(' ')), c }))]);
EKRAN.ara = kok => {
  dizin ||= dizinKur();
  kok.innerHTML = w(`${ust('Ara', `Türkçe ya da ${esc(DIL.ad)} yazabilirsin. Türkçe harf kullanmasan da olur.`)}<div class="srch">${ic('search')}<input class="inp" type="search" placeholder="Örnek: geçmiş zaman, doktor" aria-label="Uygulamada ara" value="${esc(sonArama)}" maxlength="60"></div><div aria-live="polite"></div>`, 1);
  const i = $('input', kok), s = kok.firstElementChild.lastElementChild, hep = new Set(); let z;
  const ciz = () => {
    const f = fold(i.value.trim()).replace(/\s+/g, ' '), p = f.split(' '); sonArama = i.value;
    if (f.length < 2) { s.innerHTML = `<p class="mut">Şunları deneyebilirsin:</p><div class="row">${['geçmiş zaman', 'soru', 'yemek', 'havaalanı', 'sıfat'].map(x => `<button class="tw" data-is="on">${x}</button>`).join('')}</div>`; return; }
    // tam eşleşme > başlangıç > kelime başı > içinde > metninde
    const pu = x => Math.max(...x.b.map(b => b === f ? 5 : b.startsWith(f) ? 4 : (' ' + b).includes(' ' + f) ? 3 : b.includes(f) ? 2 : 0)) || +p.every(k => x.b.some(b => b.includes(k)) || (k.length > 2 && x.i.includes(k)));
    const g = dizin.map(([ad, x]) => [ad, x.map(y => [pu(y), y]).filter(y => y[0]).sort((a, b) => b[0] - a[0])]).filter(x => x[1].length).sort((a, b) => Math.min(b[1][0][0], 3) - Math.min(a[1][0][0], 3));
    s.innerHTML = g.map(([ad, x]) => { const n = hep.has(ad) ? 60 : 5; return `<div class="sec" style="margin-top:1.3rem"><h2>${ad}</h2><span class="mut sm">${x.length} sonuç</span></div><div class="card" style="padding:.4rem .8rem">${x.slice(0, n).map(y => y[1].c()).join('')}${x.length > 5 && n === 5 ? `<button class="btn o sl" style="margin:.5rem" data-is="hepsi" data-ad="${ad}">Daha fazla göster</button>` : ''}</div>`; }).join('') || bos('search', tx('bos.ara', { q: i.value.trim() }), `<button class="btn s" ${gitN('dersler')}>Derslere göz at</button>`);
  };
  i.oninput = () => { hep.clear(); clearTimeout(z); z = setTimeout(ciz, 120); }; temizle = () => { clearTimeout(z); sonArama = i.value; };
  bagla(kok, { on(b) { i.value = b.textContent; ciz(); }, hepsi(b) { hep.add(b.dataset.ad); ciz(); } }); ciz(); i.focus(); i.select();
};

/* ---- ilerlemem ---- */
EKRAN.ilerleme = kok => {
  const d = topla('d'), y = topla('y'), G = Array.from({ length: 28 }, (_, i) => { const t = new Date(); t.setDate(t.getDate() - 27 + i); return t; });
  const gun = t => { const p = +S.gun[gunAd(t)]?.p || 0; return `<i class="${p >= S.hedef ? 'f' : p > 0 ? 'h' : ''}${gunAd(t) === gunAd() ? ' td' : ''}" style="font-style:normal" title="${t.toLocaleDateString('tr', { day: 'numeric', month: 'long' })}: ${p} puan">${t.getDate()}</i>`; };
  kok.innerHTML = w(`${ust('İlerlemem', kac(S.ders) ? 'Küçük adımlar birikiyor.' : 'İlk dersini bitirince burası dolmaya başlar.')}<div class="g3-say">${[[kac(S.ders), 'biten ders'], [d + y ? '%' + yzd(d, d + y) : '-', 'doğru oranı'], [seri(), 'gün seri'], [topla('p'), 'toplam puan']].map(([a, b]) => `<div class="card"><b>${esc(a)}</b><span>${b}</span></div>`).join('')}</div>
  <div class="sec"><h2>Seviyeler</h2></div><div class="card col" style="gap:1.1rem">${LV.map(l => { const x = LES.filter(z => z.lv === l.id), b = x.filter(z => S.ders[z.id]).length; return `<button ${gitN('dersler', l.id)}><span class="row" style="justify-content:space-between;margin-bottom:.4rem"><b>${esc(svAd(l.id))}</b><span class="mut sm">${b} / ${x.length} ders${S.sinav[l.id]?.g ? ', sınav geçildi' : ''}</span></span>${cubuk(yzd(b, x.length), l.ad)}</button>`; }).join('')}</div>
  <div class="sec"><h2>Son 28 gün</h2></div><div class="card row" style="gap:2rem;align-items:flex-start"><div style="flex:1;min-width:min(15rem,100%)"><div class="cal" style="margin-bottom:.35rem">${G.slice(0, 7).map(t => `<span class="mut sm" style="text-align:center">${t.toLocaleDateString('tr', { weekday: 'short' })}</span>`).join('')}</div><div class="cal">${G.map(gun).join('')}</div></div><div class="col sm" style="gap:.5rem;min-width:min(11rem,100%)">${[['f', 'Hedefe ulaştın'], ['h', 'Biraz çalıştın'], ['', 'Çalışmadın'], ['td', 'Bugün']].map(([c, a]) => `<span class="row" style="gap:.6rem"><span class="cal" style="width:1.3rem;display:block"><i class="${c}"></i></span>${a}</span>`).join('')}</div></div>
  <div class="sec"><h2>Rozetler</h2><span class="mut sm">${ROZET.filter(r => S.rozet[r[0]]).length} / ${ROZET.length}</span></div><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(10rem,100%),1fr))">${ROZET.map(r => { const k = S.rozet[r[0]]; return `<div class="card bdg${k ? '' : ' of'}"><span class="em" aria-hidden="true">${r[1]}</span><b>${esc(r[2])}</b><div class="mut sm">${esc(r[3])}</div><div class="sm" style="font-weight:700;margin-top:.3rem;color:var(--${k ? 'ok' : 'mut'})">${k ? 'Kazandın' : 'Kilitli'}</div></div>`; }).join('')}</div>`);
};

/* ---- ayarlar ---- */
// Sistemde bu dilin sesi var mı? (Türkçe Windows'ta çoğu zaman yoktur)
const sistemSesi = () => (window.speechSynthesis?.getVoices() || []).some(v => v.lang.toLowerCase().startsWith(DIL.bcp));
EKRAN.ayarlar = kok => {
  temizle = mikKapat; const ac = [[true, tx('acik')], [false, tx('kapali')]], cumle = LES[0].o[0][0], hizlar = [[.6, tx('hiz.0')], [.8, tx('hiz.1')], [1, tx('hiz.2')], [1.2, tx('hiz.3')]], yakin = hizlar.reduce((a, [h]) => Math.abs(h - S.hiz) < Math.abs(a - S.hiz) ? h : a, 1);
  const st = (b, y, k) => `<div class="set"><div class="g"><b>${b}</b><small>${y}</small></div>${k}</div>`, bol = (b, h) => `<div class="card" style="margin-bottom:1rem"><h2>${b}</h2>${h}</div>`;
  const sesSatir = () => { return ''; // web: tek ses kaynağı tarayıcı
    const var_ = sistemSesi(); return st(tx('ayar.sesTuru'), var_ ? tx('ayar.sesTuru.y') : tx('ayar.sesTuru.yok'), seg('sesTuru', [['dahili', tx('dahili')], ['sistem', tx('sistem')]], S.sesTuru).replace('data-v="sistem"', var_ || S.sesTuru === 'sistem' ? 'data-v="sistem"' : `data-v="sistem" disabled title="${esc(tx('ayar.sesTuru.yok'))}"`)); };
  kok.innerHTML = w(`${ust(tx('menu.ayarlar'), tx('ayar.alt'))}
  ${bol(tx('ayar.sen'), st(tx('ayar.ad'), tx('ayar.ad.y'), `<input class="inp" id="ad" maxlength="40" aria-label="${tx('ayar.ad')}" autocomplete="off" value="${esc(S.ad)}" placeholder="${tx('ayar.ad.yer')}" style="width:min(15rem,100%);padding:.55rem .9rem;font-size:1rem">`) + st(tx('ayar.hedef'), tx('ayar.hedef.y'), seg('hedef', [[15, tx('hedef.15')], [30, tx('hedef.30')], [60, tx('hedef.60')]], S.hedef)))}
  ${bol(tx('ayar.gorunum'), st(tx('ayar.tema'), tx('ayar.tema.y'), seg('tema', [['auto', tx('sistem')], ['light', tx('acik')], ['dark', tx('koyu')]], S.tema)) + st(tx('ayar.yazi'), tx('ayar.yazi.y'), seg('yazi', [[0, tx('yazi.0')], [1, tx('yazi.1')], [2, tx('yazi.2')], [3, tx('yazi.3')]], S.yazi)))}
  ${bol(tx('ayar.ses'), st(tx('ayar.hiz'), tx('ayar.hiz.y'), seg('hiz', hizlar, yakin)) + st(tx('ayar.oto'), tx('ayar.oto.y'), seg('oto', ac, S.oto)) + `<div data-sesturu>${sesSatir()}</div>` + st(tx('ayar.sesDene'), `<span${LG}>${esc(cumle)}</span>`, `<button class="btn s" data-say="${esc(cumle)}">${ic('volume-2')}${tx('dinle')}</button>`))}
  ${bol(tx('ayar.konusma'), st(tx('ayar.konusmaAl'), tx('ayar.konusmaAl.y'), seg('konusma', ac, S.konusma)) + st(tx('ayar.mik'), `${tx('ayar.mik.y')} <b class="sel"${LG}>${esc(cumle)}</b>`, `<button class="btn s" data-is="mik">${ic('mic')}${tx('ayar.mik.ac')}</button>`) + '<div data-m></div>')}
  ${bol(tx('ayar.veri'), (true ? st(tx('ayar.yedek'), tx('ayar.yedek.y'), `<button class="btn s" data-is="yedek">${ic('download')}${tx('ayar.yedek.b')}</button>`) + st(tx('ayar.yukle'), tx('ayar.yukle.y'), `<button class="btn s" data-is="yukle">${ic('upload')}${tx('ayar.yukle.b')}</button>`) : '') + st(tx('ayar.sifirla'), tx('ayar.sifirla.y'), `<button class="btn d" data-is="sifirla">${ic('trash-2')}${tx('ayar.sifirla.b')}</button>`))}
  <div class="card sel"><h2>${tx('ayar.hakkinda')}</h2><p style="margin-top:.7rem">${esc(tx('uygulama'))}, ${esc(DIL.ek.i)} ${tx('ayar.hakkinda.1')}</p><p><b>${tx('ayar.hakkinda.2')}</b> ${tx('ayar.hakkinda.3')}</p><details><summary style="cursor:pointer;font-weight:650;line-height:2.5rem">${tx('ayar.lisans')}</summary><p class="mut sm" style="margin:.4rem 0 0">${tx('ayar.lisans.y')}</p></details></div>`, 1);
  $('#ad', kok).oninput = e => { S.ad = e.target.value.trim().slice(0, 40); save(); };
  // sesler geç yüklenebilir: liste gelince satırı yenile
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => { const y = $('[data-sesturu]', kok); if (y) y.innerHTML = sesSatir(); };
  const tur = v => v === 'true' ? true : v === 'false' ? false : isNaN(v) ? v : +v;
  const ayar = b => { const a = b.dataset.is; S[a] = tur(b.dataset.v); save(); $$(`[data-is=${a}]`, kok).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); if (a === 'tema' || a === 'yazi') gorunum(); if (a === 'hiz' || a === 'sesTuru') soyle(cumle); };
  bagla(kok, {
    hedef: ayar, tema: ayar, yazi: ayar, hiz: ayar, oto: ayar, sesTuru: ayar, konusma: ayar,
    mik() { mikKapat(); mikrofon($('[data-m]', kok), cumle); $('[data-m] .big', kok).focus(); },
    async yedek() { try { const y = await PLAT.export(JSON.stringify(S), DIL.kod); if (y) toast(tx('yedek.tamam') + y); } catch { toast(tx('yedek.hata')); } },
    async yukle() {
      let j; try { j = await PLAT.import(DIL.kod); } catch { j = { hata: true }; } if (j === null || j === undefined) return;
      if (!nesne(j) || j.hata || !nesne(j.ders) || !nesne(j.gun)) return sor(tx('yukle.bozuk'), tx('yukle.bozuk.y'), tx('tamam'), tx('kapat'));
      if (j.dil && j.dil !== DIL.kod) return sor(tx('yukle.dil'), tx('yukle.dil.y'), tx('tamam'), tx('kapat'));
      const y = onar(j); if (!await sor(tx('yukle.sor'), tx('yukle.sor.y', { a: kac(y.ders), b: kac(S.ders) }), tx('yukle.b'))) return;
      S = y; S.basladi = true; gorunum(); save(); git('ayarlar'); toast(tx('yukle.tamam'));
    },
    async sifirla() {
      if (!await sor(tx('sifirla.1'), tx('sifirla.1.y'), tx('devam'))) return;
      if (!await sor(tx('sifirla.2'), tx('sifirla.2.y'), tx('sifirla.2.b'))) return;
      const { ad, hedef, tema, yazi, hiz, oto, konusma, sesTuru } = S; S = { ...structuredClone(BOS), ad, hedef, tema, yazi, hiz, oto, konusma, sesTuru }; YARIM.sil('ingilizce-' + DIL.kod); save(); git('karsilama');
    }
  });
};
})();

/* ---- başlat ---- */
document.title = DIL.ad + ' Yolu';
git(S.basladi ? 'ana' : 'karsilama');
