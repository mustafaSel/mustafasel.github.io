'use strict';
/* Oturumlar: soru akışı, ders oynatıcı, sınav, seviye testi, tekrar. Dışarıya yalnız `oturum` ve EKRAN.* açılır. */
const oturum = (() => {
  const stil = document.createElement('style');
  stil.textContent = `
.fh .btn.sl{min-height:2.5rem;padding:.4rem .7rem}@media(max-width:700px){.fh .btn.sl span{display:none}.fh .btn.sl{width:2.5rem}}
.o-ad{display:flex;gap:.35rem;flex:1;min-width:0}.o-ad button{flex:1;height:2.5rem;display:grid;align-items:center;border-radius:.5rem}.o-ad i{display:block;height:.45rem;border-radius:1rem;background:var(--line);transition:background .2s}.o-ad .g i{background:var(--pri);opacity:.5}.o-ad .s i{background:var(--pri)}.o-ad button:hover:not(:disabled) i{opacity:.8}.o-ad button:disabled{opacity:1}
.o-tr{font-size:1.3rem;font-weight:700;line-height:1.45;margin-bottom:1.1rem}
.o-hata{border-left:4px solid var(--no);background:var(--nos);border-radius:.3rem .8rem .8rem .3rem;padding:.7rem 1rem;font-size:1.2rem;font-weight:700;margin-bottom:1.2rem;line-height:1.45}
.o-sat{display:grid;grid-template-columns:max-content 1fr;gap:.25rem .9rem;margin:.3rem 0}.o-sat dt{color:var(--mut);font-weight:600}.o-sat dd{margin:0;font-weight:650;overflow-wrap:anywhere}.o-sat dd.y{font-weight:450}
.o-k{color:var(--ok)}.o-n{color:var(--no);text-decoration:underline wavy;text-decoration-thickness:1.5px;text-underline-offset:.22em}
.o-ses.pl{box-shadow:0 0 0 .2rem var(--pri)}.o-say{min-width:3.6rem;text-align:right;color:var(--mut);font-weight:700;font-size:.92rem;white-space:nowrap}
.o-sev{width:12rem;max-width:80%;height:.6rem}.o-sev i{transition:width .1s}
.o-lis{display:flex;flex-direction:column;gap:.7rem;margin-top:.8rem}.o-lis .card{padding:1rem 1.15rem}.o-lis b.q1{display:block;margin-bottom:.4rem}
.fb .tw{min-height:2.7rem}.ff .btn{min-height:2.9rem;min-width:9rem}.fb .btn.sl{min-height:2.6rem}
body:has(.full>.ff) #toast{bottom:6.2rem}.full>.fb{scrollbar-gutter:stable both-edges}
.o-son .ring{width:8rem;height:8rem}.o-son .ring span{width:6.5rem;height:6.5rem;font-size:1.7rem}
@media(max-width:620px){.o-sat{grid-template-columns:1fr;gap:0}.o-sat dd{margin-bottom:.4rem}.ff .btn{min-width:0}.fh{padding:.6rem .8rem;gap:.6rem}.fb{padding:1.2rem 1rem}}`;
  document.head.append(stil);

  const EN = `lang="${DIL.kod}"`, yavas = () => Math.max(.5, S.hiz * .65).toFixed(2);
  const dugSes = (t, ad = 'Dinle', sinif = 's', hiz = '') => `<button class="btn ${sinif} o-ses" data-say="${esc(t)}"${hiz ? ` data-hiz="${hiz}"` : ''}>${ic(hiz ? 'snail' : 'volume-2')}${ad}</button>`;
  const dinleme = t => `<div class="row" style="margin-bottom:1.3rem">${dugSes(t)}${dugSes(t, 'Yavaş dinle', 'o', yavas())}</div>`;

  /* Fare/dokunma ile mi klavyeyle mi geziniliyor: Enter, fareyle tıklanmış düğmeyi yeniden çalıştırmasın */
  let fare = true;
  document.addEventListener('pointerdown', () => fare = true, true);
  document.addEventListener('keydown', e => { if (e.key === 'Tab') fare = false; }, true);
  const enterAna = (e, ana) => { // Enter bu olayda ana düğmeye mi gitsin?
    if (e.key !== 'Enter' || e.repeat || e.isComposing || !ana || ana.disabled) return false;
    const b = e.target.closest?.('button,a'); if (b && b !== ana && !fare) return false;
    e.preventDefault(); ana.click(); return true;
  };
  const pencere = () => !!$('dialog[open]');
  // Ekran yeni çizildiyse kısa süre tıklama alınmaz: önceki ekrandaki çift tık bu ekranı atlatmasın
  const korumali = (b, fn, ms = 400) => { const t = performance.now(); b.onclick = e => { if (performance.now() - t >= ms * oturum.ic.koruma) fn(e); }; };
  const SR = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap';
  // Şık İngilizce mi: soru bunu söylüyorsa onu, yoksa Türkçe harf geçip geçmediğini kullan
  // Şık dili: önce veriden (oDil); yoksa şıklarda öğrenilen dilin harfleri (DIL.harfler) dışında harf geçiyorsa arayüz dili sayılır
  const yabanciHarf = () => new RegExp(`[^${DIL.harfler || 'a-z'}\\s\\d\\p{P}\\p{S}]`, 'iu'), secDil = s => s.oDil || (s.tur === 'dinlesec' || s.o.some(o => yabanciHarf().test(o)) || s.o.every(o => !/\p{L}/u.test(o)) ? 'tr' : DIL.bcp);
  let ipucuGosterildi = false;
  // Odağı görünmez halkayla bir başlığa ya da öğeye taşır: ekran okuyucu yeni içeriği okusun, odak BODY'ye düşmesin
  const odakla = el => { if (!el?.isConnected) return; if (!el.matches('button,input,textarea,a')) { el.tabIndex = -1; el.style.outline = 'none'; } el.focus({ preventScroll: true }); };
  /* Klavye dinleyicisi; kaldıran işlevi döndürür */
  function tuslar(fn) { const h = e => { if (!pencere()) fn(e); }; document.addEventListener('keydown', h); return () => document.removeEventListener('keydown', h); }
  function ekranTus(ana, ek) { const kapat = tuslar(e => { if (!enterAna(e, ana())) ek?.(e); }), onceki = temizle; temizle = () => { kapat(); onceki?.(); }; }

  /* ---- yazı karşılaştırma ---- */
  const denk = (a, b) => ayni(fold(a), fold(b)); // Türkçe klavye farkı (ı/i, ş/s) da hata sayılmaz
  const parca = w => acil(fold(w))[0].split(' ').filter(Boolean);
  // metin'in her kelimesini, diğer metinde karşılığı varsa yeşil yoksa kırmızı yazar
  function renkli(metin, diger) {
    const w = metin.trim().split(/\s+/).filter(x => norm(x)); if (!w.length) return '<i>(boş)</i>';
    let iyi = null, en = -1;
    for (const a of acil(fold(metin))) for (const b of acil(fold(diger))) { const e = eslesme(a, b), n = e.filter(x => x.ok).length; if (n > en) { en = n; iyi = e; } }
    let i = 0; return w.map(x => { const n = parca(x).length, ok = iyi.slice(i, i + n).every(y => y.ok); i += n; return `<span class="${ok ? 'o-k' : 'o-n'}">${esc(x)}</span>`; }).join(' ');
  }

  const dogrusu = s => s.tur === 'sec' || s.tur === 'dinlesec' ? s.o[s.a] : s.tur === 'yazili' ? s.cevap.join(' / ') : s.en;
  const soruMetni = s => s.tur === 'sec' || s.tur === 'yazili' ? s.q : s.yanlisCumle ? 'Hatalı cümle: ' + s.yanlisCumle : s.tur === 'dinlesec' ? 'Dinlediğin cümle: ' + s.en : s.tr || s.en;
  const neden = s => s.y || (s.tr ? 'Anlamı: ' + s.tr : '');
  // Yalnız noktalaması yanlış olan cümlelerde noktalama da denetlenir
  const siki = s => !!s.yanlisCumle && ayni(s.yanlisCumle, s.en); // hata yalnız noktalama ya da yazım biçimindeyse
  const duz = s => kelimeler(s).join(' ').toLowerCase();
  const dizimDogru = (s, c) => siki(s) ? duz(c) === duz(s.en) : ayni(c, s.en);
  const dizimTas = s => { const r = kelimeler(s.en), f = (s.ek || []).filter(e => siki(s) || !r.some(x => norm(x) === norm(e))); return [...r, ...f]; };

  /* ---- soru türleri ----
     Her biri (soru, c) alır, c.el içine çizer ve {denetle, tus?, kilit?, temizle?, etiket?} döndürür.
     denetle() -> {ok, verilen, html?, dogru?, notr?: sayılmaz, gec?: geri bildirimsiz ilerle, yardim?} */
  const TUR = {
    sec(s, c) {
      const sira = shuf(s.o.map((_, i) => i)), dl = secDil(s); let sec = -1;
      c.el.insertAdjacentHTML('beforeend', `<div role="group" aria-label="Şıklar">${sira.map((i, n) => `<button class="opt" data-i="${i}" aria-pressed="false"><kbd aria-hidden="true">${n + 1}</kbd><span lang="${dl}">${esc(plain(s.o[i]))}</span></button>`).join('')}</div>${ipucuGosterildi ? '' : '<p class="mut sm" style="margin:.4rem 0 0">İpucu: Şıkları 1, 2, 3 tuşlarıyla da seçebilir, Enter ile onaylayabilirsin.</p>'}`); ipucuGosterildi = true;
      const o = $$('.opt', c.el), al = b => { if (!b || b.disabled) return; sec = +b.dataset.i; o.forEach(x => { const v = x === b; x.style.borderColor = v ? 'var(--pri)' : ''; x.style.background = v ? 'var(--soft)' : ''; x.setAttribute('aria-pressed', v); }); c.hazir(true); };
      o.forEach(b => b.onclick = () => al(b));
      return {
        denetle: () => ({ ok: sec === s.a, verilen: plain(s.o[sec] ?? '') }), tus: e => { if (/^[1-9]$/.test(e.key) && !e.ctrlKey && !e.altKey) al(o[e.key - 1]); },
        kilit: () => o.forEach(b => { b.disabled = true; b.style.cssText = ''; if (+b.dataset.i === s.a) b.classList.add('r'); else if (+b.dataset.i === sec) b.classList.add('wr'); })
      };
    },
    dinlesec(s, c) {
      c.el.innerHTML += `<p class="ask">Dinle ve anlamını seç</p>${dinleme(s.en)}`; c.oku(s.en);
      const r = TUR.sec(s, c), b = document.createElement('button'); b.className = 'btn o sl'; b.textContent = 'Dinleyemiyorum, yazısını göster';
      b.onclick = () => { const p = document.createElement('p'); p.className = 'o-tr'; p.lang = DIL.kod; p.textContent = s.en; b.replaceWith(p); };
      c.el.append(b); return { ...r, kilit: () => { r.kilit(); b.remove(); } };
    },
    dizim(s, c) {
      const hedef = kelimeler(s.en), hepsi = dizimTas(s); let tas = shuf(hepsi), cevap = [], ipucu = 0, kilitli = false;
      for (let i = 0; i < 9 && hedef.length > 1 && dizimDogru(s, tas.join(' ')); i++) tas = shuf(hepsi);
      c.el.innerHTML += s.yanlisCumle ? `<p class="ask">Bu cümlede hata var, doğrusunu kur</p><p class="o-hata" ${EN}>${esc(s.yanlisCumle)}</p>` : `<p class="ask">Bu cümleyi ${esc(DIL.ad)} kur</p><p class="o-tr">${esc(s.tr)}</p>`;
      c.el.insertAdjacentHTML('beforeend', `<div class="tiles line" ${EN} aria-label="Cevabın"></div><div class="tiles" ${EN} aria-label="Kelimeler"></div>${hepsi.length > hedef.length ? '<p class="mut sm" style="margin:1rem 0 0">Fazladan kelimeler var, hepsini kullanman gerekmez.</p>' : ''}${c.sinav ? '' : `<button class="btn o sl" style="margin-top:1.2rem" data-ip>${ic('lightbulb')}İpucu: sıradaki kelime</button>`}`);
      const [ust, alt] = $$('.tiles', c.el), ip = $('[data-ip]', c.el);
      alt.innerHTML = tas.map((w, i) => `<button class="tw" data-i="${i}">${esc(w)}</button>`).join('');
      const ciz = () => {
        ust.innerHTML = cevap.length ? cevap.map(i => `<button class="tw" data-i="${i}" title="Çıkar">${esc(tas[i])}</button>`).join('') : '<span class="mut sm" lang="tr" style="align-self:center">Kelimelere sırayla dokun, buraya dizilsin.</span>';
        $$('.tw', alt).forEach((b, i) => b.classList.toggle('u', cevap.includes(i))); c.hazir(cevap.length > 0);
      };
      const cikar = n => { if (kilitli || n < 0) return; cevap.splice(n, 1); ciz(); };
      alt.onclick = e => { const b = e.target.closest('.tw'); if (!b || kilitli || cevap.includes(+b.dataset.i)) return; cevap.push(+b.dataset.i); ciz(); };
      ust.onclick = e => { const b = e.target.closest('.tw'); if (b) cikar(cevap.indexOf(+b.dataset.i)); };
      if (ip) ip.onclick = () => { // yanlış yerden sonrasını kaldırır, sıradaki doğru kelimeyi koyar
        let n = 0; while (n < cevap.length && n < hedef.length && tas[cevap[n]] === hedef[n]) n++;
        cevap.length = n; if (n < hedef.length) { cevap.push(tas.findIndex((w, i) => w === hedef[n] && !cevap.includes(i))); ipucu++; } ciz();
      };
      ciz();
      return {
        denetle: () => { const v = cevap.map(i => tas[i]).join(' '), ok = dizimDogru(s, v); return { ok, verilen: v, html: ok || siki(s) ? '' : renkli(v, s.en), yardim: ok && ipucu >= Math.max(2, hedef.length / 2) }; },
        tus: e => { if (e.key === 'Backspace') { e.preventDefault(); cikar(cevap.length - 1); } },
        kilit: () => { kilitli = true; ip?.remove(); alt.remove(); $$('.tw', ust).forEach(b => { b.disabled = true; b.style.opacity = 1; }); }
      };
    },
    dikte(s, c) {
      c.el.innerHTML += `<p class="ask">Dinle ve duyduğunu yaz</p>${dinleme(s.en)}`; c.oku(s.en); return yazma(s, c, [s.en], 'Duyduğun cümleyi yaz (sayıları da yazıyla)', true);
    },
    yazili(s, c) {
      c.el.innerHTML += `<div class="q">${fmt(s.q)}</div>${s.ses ? `<div class="row" style="margin-bottom:1rem">${dugSes(s.ses)}</div>` : ''}`; if (s.ses) c.oku(s.ses);
      return yazma(s, c, [...s.cevap, s.cevap.join(' ')], 'Cevabını yaz');
    },
    konus(s, c) {
      c.el.innerHTML += `<p class="ask">Dinle, sonra yüksek sesle söyle</p><p class="o-tr" ${EN} style="font-size:1.6rem;margin-bottom:.2rem" data-cum>${esc(s.en)}</p><p class="mut">${esc(s.tr || '')}</p>${dinleme(s.en)}
<div class="ctr"><button class="big" data-mik>${ic('mic')}</button><div class="bar o-sev" style="visibility:hidden"><i style="width:0"></i></div><p data-dur style="margin:0;font-weight:650;max-width:32rem"></p><div class="row" data-ek style="justify-content:center"></div><button class="btn o sl" data-gec>Şimdi konuşamam, geç</button></div>`;
      const mik = $('[data-mik]', c.el), sev = $('.o-sev', c.el), dur = $('[data-dur]', c.el), ek = $('[data-ek]', c.el), cum = $('[data-cum]', c.el); let hal = 'bos', kayit = null, gecti = false, yasiyor = true;
      const yaz = (h, m) => { hal = h; dur.textContent = m; c.duyur(m); mik.classList.toggle('rec', h === 'kayit'); mik.innerHTML = ic(h === 'kayit' ? 'square' : 'mic'); mik.disabled = h === 'bekle'; mik.setAttribute('aria-label', h === 'kayit' ? 'Kaydı bitir' : 'Mikrofonu aç ve söyle'); sev.style.visibility = h === 'kayit' ? '' : 'hidden'; };
      const sureli = (p, ms) => Promise.race([p, new Promise((r, x) => setTimeout(() => x(new Error('sure')), ms))]);
      const aciklama = e => ({ NotAllowedError: `Mikrofona izin verilmemiş. ${PLAT.masaustu ? 'Windows Ayarlar → Gizlilik → Mikrofon bölümünden masaüstü uygulamalarına izin ver' : 'Cihazının ayarlarından mikrofon iznini aç'}, sonra yeniden dene.`, NotFoundError: 'Mikrofon bulunamadı. Bir mikrofon ya da mikrofonlu kulaklık takıp yeniden dene.', NotReadableError: 'Mikrofon şu an kullanılamıyor. Onu kullanan başka bir program varsa kapatıp yeniden dene.' }[e?.name] || 'Konuşma denetimi şu an çalışmadı. Yeniden deneyebilir ya da bu soruyu geçebilirsin.');
      yaz('bos', 'Mikrofona dokun ve cümleyi söyle.'); c.oku(s.en); tanimaHazirla().catch(() => { });
      mik.onclick = async () => {
        if (hal === 'kayit') { kayit?.dur(); return; } if (hal === 'bekle') return;
        c.sustur(); ek.innerHTML = ''; let k = null;
        try {
          yaz('bekle', 'Konuşma denetimi hazırlanıyor… İlk seferde biraz sürebilir.'); await sureli(tanimaHazirla(), 90000); if (!yasiyor) return;
          yaz('bekle', 'Mikrofon açılıyor…'); k = await kaydet({ seviye: x => { sev.firstElementChild.style.width = Math.round(x * 100) + '%'; } }); if (!yasiyor) { k.iptal(); return; }
          kayit = k; yaz('kayit', 'Dinliyorum, şimdi söyle. Bitince kendiliğinden durur.'); const p = await k.bitti; kayit = null; if (!yasiyor) return;
          if (!p) return yaz('bos', 'Kayıt durdu. Hazır olunca mikrofona yeniden dokun.');
          yaz('bekle', 'Sesini inceliyorum…'); const d = await sureli(degerlendir(s.en, p.parcalar, p.rate), 30000); if (!yasiyor) return;
          let i = 0; cum.innerHTML = s.en.split(/\s+/).map(w => { const n = norm(w) ? norm(w).split(' ').length : 0, ok = d.kelime.slice(i, i + n).every(x => x.ok); i += n; return `<span class="wd ${ok ? 'r' : 'n'}" style="font-size:1.6rem">${esc(w)}</span>`; }).join('');
          const ok = d.puan >= yeterli; gecti ||= ok;
          yaz('bos', ok ? (d.puan > .95 ? 'Harika, çok net söyledin!' : 'Güzel, anlaşılıyor! Kırmızı kelimeleri bir kez daha dinleyebilirsin.') : !d.soz ? 'Sesini duyamadım. Mikrofona biraz yaklaşıp yeniden dene.' : 'Kırmızı kelimeleri dinle ve yeniden dene. İstersen böyle de devam edebilirsin.');
          ek.innerHTML = `<button class="btn o sl" data-ken>${ic('play')}Kendini dinle</button><button class="btn s sl" data-tek>${ic('rotate-ccw')}Tekrar dene</button>`; $('[data-ken]', ek).onclick = () => p.cal(); $('[data-tek]', ek).onclick = () => mik.click();
          $('[data-gec]', c.el)?.remove(); c.hazir(true);
        } catch (e) { k?.iptal(); kayit = null; if (yasiyor) yaz('bos', aciklama(e)); }
      };
      $('[data-gec]', c.el).onclick = () => c.konusmaKapat();
      return { etiket: 'Devam', denetle: () => ({ ok: gecti, notr: !gecti, gec: true }), kayitKes: () => kayit?.iptal(), temizle: () => { yasiyor = false; kayit?.iptal(); } };
    }
  };
  function yazma(s, c, kabul, yer, dikte) {
    c.el.insertAdjacentHTML('beforeend', `<input class="inp" ${EN} placeholder="${yer}" aria-label="${yer}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="300">${dikte ? '<p class="mut sm" style="margin:.6rem 0 0">Büyük harf ve noktalama önemli değil.</p>' : ''}${dikte && !c.sinav ? '<button class="btn o sl" style="margin-top:.8rem" data-gec>Şimdi dinleyemiyorum, geç</button>' : ''}`);
    const i = $('.inp', c.el), g = $('[data-gec]', c.el); i.oninput = () => c.hazir(!!norm(i.value)); setTimeout(() => i.isConnected && !pencere() && i.focus(), 50); if (g) g.onclick = () => c.gec();
    return { denetle: () => { const v = i.value.trim(), ok = kabul.some(k => denk(v, k)); return { ok, verilen: v, html: ok || !dikte ? '' : renkli(v, s.en), dogru: ok || !dikte ? '' : renkli(s.en, v) }; }, kilit: () => { i.disabled = true; g?.remove(); } };
  }

  /* ---- soru akışı. Sözleşmeye ek seçenekler:
     olcum: seviye testi (puan/sayaç yok, "Bilmiyorum" var); rahat: rehberli deneme (yanlış sayılmaz);
     geri:{ad,fn}: üstte geri oku; bas/top: ilerlemeyi daha büyük bir bütünün parçası göster; cikisMetni ---- */
  function oturum(kok, { baslik = '', sorular = [], sinav = false, cikis, bitti, olcum = false, rahat = false, geri, bas = 0, top, cikisMetni = 'Bu alıştırma yarıda kalır. Verdiğin cevaplar kaydedildi.', kayit, devam }) {
    const sira = sorular.filter(s => s && TUR[s.tur] && (S.konusma || s.tur !== 'konus')).map(s => ({ s })), sonda = sinav || olcum;
    let adet = sira.length, n = 0, dogru = 0, toplam = 0, cevaplanan = 0, enBar = 0, durum = 'cevap', soru = null, son = false, an = 0, zaman; const yanlislar = [], onceki = temizle;
    // kayit(yer): her soruda çağrılır; devam: o yerden sürdür
    const yerYaz = k => kayit?.({ sira, adet, n: k, dogru, toplam, cevaplanan, yanlislar });
    if (devam) {
      sira.splice(0, sira.length, ...devam.sira); yanlislar.push(...devam.yanlislar); ({ adet, n, dogru, toplam, cevaplanan } = devam);
      if (!S.konusma) for (let i = sira.length - 1; i >= n; i--) if (sira[i].s.tur === 'konus') { if (!sira[i].yine) adet--; sira.splice(i, 1); }
    }
    const sustur = () => { clearTimeout(zaman); sus(); }, birak = () => { sustur(); soru?.temizle?.(); soru = null; }, kapat = () => { if (son) return; son = true; birak(); tusKapat(); };
    const tusKapat = tuslar(e => { if (e.key === 'Escape') { e.preventDefault(); ayril(cikis); } else if (!enterAna(e, ana) && durum === 'cevap') soru?.tus?.(e); });
    temizle = () => { kapat(); onceki?.(); };
    kok.innerHTML = `<header class="fh"><button class="ib" data-kapat title="Kapat" aria-label="Kapat">${ic('x')}</button>${geri ? `<button class="ib" data-geri title="${esc(geri.ad)}" aria-label="${esc(geri.ad)}">${ic('arrow-left')}</button>` : ''}<b style="max-width:40%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(baslik)}</b><div class="bar" role="progressbar" aria-label="İlerleme" aria-valuemin="0" aria-valuemax="100"><i style="width:0"></i></div><span class="o-say"></span></header><div class="fb"><div class="w n"></div></div><footer class="ff"><div class="w n"><div data-sol></div><button class="btn" data-ana></button></div></footer><div role="status" data-durum style="${SR}"></div>`;
    const govde = $('.fb', kok), alan = $('.fb .w', kok), ana = $('[data-ana]', kok), sol = $('[data-sol]', kok), bar = $('.fh .bar', kok), say = $('.o-say', kok);
    async function ayril(fn) { if (son || pencere()) return; soru?.kayitKes?.(); sustur(); if (cevaplanan && !await sor('Çıkmak istiyor musun?', cikisMetni, 'Çık', 'Devam et')) return; if (son) return; kapat(); temizle = onceki; (fn || (() => git('ana')))(); }
    $('[data-kapat]', kok).onclick = () => ayril(cikis); if (geri) $('[data-geri]', kok).onclick = () => ayril(geri.fn);
    const c = {
      sinav: sonda, el: alan, sustur, duyur: m => { const d = $('[data-durum]', kok); d.textContent = ''; setTimeout(() => d.textContent = m, 50); }, hazir: v => { if (durum === 'cevap') ana.disabled = !v; }, oku: t => { if (S.oto) zaman = setTimeout(() => soyle(t, { el: $('.o-ses', alan) }), 300); },
      gec: () => { cevaplanan++; ileri(); }, konusmaKapat: () => { cevaplanan++; for (let i = sira.length - 1; i > n; i--) if (sira[i].s.tur === 'konus') { sira.splice(i, 1); adet--; } ileri(); }
    };
    function goster() {
      const { s, yine } = sira[n]; durum = 'cevap'; oturum.ic.soru = s; yerYaz(n);
      const p = Math.round((bas + n) / Math.max(top || 0, bas + sira.length) * 100); enBar = Math.max(enBar, p); bar.firstElementChild.style.width = enBar + '%'; bar.setAttribute('aria-valuenow', enBar);
      say.textContent = yine ? 'Tekrar' : `${bas + n + 1} / ${top || adet}`;
      $('[data-durum]', kok).textContent = ''; alan.className = 'w n'; void alan.offsetWidth; alan.classList.add('in'); govde.scrollTop = 0; ana.disabled = true; sol.innerHTML = '';
      alan.innerHTML = yine ? '<p class="step">Bunu bir kez daha deneyelim</p>' : '';
      if (s.tur === 'sec') { alan.innerHTML += `<div class="q">${fmt(s.q)}</div>${s.ses ? `<div class="row" style="margin-bottom:1.2rem">${dugSes(s.ses)}</div>` : ''}`; if (s.ses) c.oku(s.ses); }
      soru = TUR[s.tur](s, c); ana.textContent = soru.etiket || (sonda ? 'Cevapla' : 'Kontrol et');
      if (!$('.inp', alan)) odakla($('.q, .ask, .o-tr', alan)); // yazılı soruda odak girdiye gider
      if (olcum) { sol.innerHTML = '<button class="btn o">Bilmiyorum</button>'; sol.firstChild.onclick = () => { if (durum === 'cevap') isle({ ok: false, verilen: 'Bilmiyorum' }); }; }
    }
    function isle(r) {
      const { s, yine } = sira[n], ok = r.ok && !r.yardim; cevaplanan++;
      if (!yine && !r.notr) { // ilk cevap puanlanır
        toplam++; if (ok) dogru++; else yanlislar.push({ ...s, verilen: r.verilen });
        if (!olcum) { if (ok) { bugun().d++; if (!rahat) SRS.dogru(s.id, s.ekle); puan(1); } else if (!rahat) { bugun().y++; SRS.yanlis(s.id); } save(); }
        if (!ok && !sonda) sira.push({ s, yine: true });
      }
      if (sonda || r.gec) return ileri();
      yerYaz(n + 1); durum = 'sonuc'; an = performance.now(); sustur(); soru.kilit?.(); sol.innerHTML = '';
      const secmeli = s.tur === 'sec' || s.tur === 'dinlesec', sesli = s.cevapSes || (s.tur === 'sec' || s.tur === 'yazili' ? '' : s.en), nd = neden(s), dil = secmeli ? `lang="${secDil(s)}"` : EN, anlam = /^Anlamı: /.test(nd);
      const satir = [!r.ok && ['Senin cevabın', r.html || esc(r.verilen || '(boş)'), dil], (!r.ok || s.tur === 'yazili' || s.tur === 'dikte') && [r.ok ? 'Yazılışı' : 'Doğrusu', r.dogru || esc(plain(dogrusu(s))), dil], s.tur === 'dikte' && !r.ok && ['Neden', 'Kırmızı kelimeler eksik, fazla ya da farklı yazılmış.', 'class="y"'], nd && [anlam ? 'Anlamı' : 'Neden', fmt(anlam ? nd.slice(8) : nd), 'class="y"']].filter(Boolean);
      alan.insertAdjacentHTML('beforeend', `<div class="fbk ${r.ok ? 'ok' : 'no'}"><h3>${ic(r.ok ? 'circle-check' : 'x')}${r.yardim ? 'İpucuyla tamamladın' : r.ok ? 'Doğru!' : 'Bu sefer olmadı'}</h3>${r.yardim && !yine ? '<p>Sonda bir kez de ipucusuz deneyeceksin.</p>' : ''}<dl class="o-sat">${satir.map(([a, b, k]) => `<dt>${a}</dt><dd ${k}>${b}</dd>`).join('')}</dl>${sesli ? `<div class="row" style="margin-top:.7rem">${dugSes(sesli, 'Doğrusunu dinle', 's sl')}</div>` : ''}</div>`);
      c.duyur(`${r.yardim ? 'İpucuyla tamamladın.' : r.ok ? 'Doğru!' : 'Bu sefer olmadı.'} ${r.ok && s.tur !== 'yazili' && s.tur !== 'dikte' ? '' : 'Doğrusu: ' + plain(dogrusu(s)).replace(/[.!?]$/, '') + '.'} ${nd ? plain(nd) : ''}`);
      ana.textContent = n + 1 < sira.length ? 'Devam' : 'Bitir'; ana.disabled = false; ana.focus({ preventScroll: true }); $('.fbk', alan).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      if (sesli && S.oto) zaman = setTimeout(() => soyle(sesli, { el: $('.fbk .o-ses', alan) }), 250);
    }
    function ileri() {
      birak(); n++; if (n < sira.length) return goster();
      kapat(); temizle = onceki; bitti?.({ dogru, toplam, yanlislar, yuzde: toplam ? Math.round(dogru / toplam * 100) : 0 });
    }
    // Çift tıklama geri bildirimi atlamasın diye kısa bir bekleme var
    ana.onclick = () => { if (son || ana.disabled) return; if (durum === 'sonuc') { if (performance.now() - an > 300) ileri(); } else isle(soru.denetle()); };
    if (n < sira.length) goster(); else if (devam) setTimeout(() => { if (!son) { n--; ileri(); } }, 0); else setTimeout(() => { if (!son) ileri(); }, 0);
  }

  /* ---- ortak sonuç ekranı ---- dugme: [ad, simge, fn] ; ilki ana düğme */
  function sonuc(k, { r, baslik, metin = '', ek = '', dugme, dersBag = false }) {
    k.innerHTML = `<div class="fb"><div class="w n in"><div class="ctr o-son" style="padding:1rem 0 1.4rem">${r?.toplam ? `<div class="ring" style="--p:${r.yuzde}" role="img" aria-label="Yüzde ${r.yuzde}"><span>%${r.yuzde}</span></div>` : ''}<h1>${esc(baslik)}</h1>${r?.toplam ? `<p class="mut" style="margin:0">${r.toplam} soruda ${r.dogru} doğru</p>` : ''}${metin ? `<p style="margin:0;max-width:34rem">${metin}</p>` : ''}${ek}</div>
${r?.yanlislar.length ? `<h2>Şunlara bir daha bak</h2><div class="o-lis">${r.yanlislar.map(s => `<div class="card"><b class="q1">${esc(plain(soruMetni(s)))}</b><dl class="o-sat">${s.verilen ? `<dt>Senin cevabın</dt><dd>${esc(s.verilen)}</dd>` : ''}<dt>Doğrusu</dt><dd class="o-k" lang="${s.tur === 'sec' || s.tur === 'dinlesec' ? secDil(s) : DIL.bcp}">${esc(plain(dogrusu(s)))}</dd>${neden(s) ? `<dt>Neden</dt><dd class="y">${fmt(neden(s))}</dd>` : ''}</dl>${dersBag && L[s.ders] ? `<button class="btn s sl" style="margin-top:.5rem;white-space:normal" data-ders="${s.ders}">${ic('book-open')}Derse git: ${esc(L[s.ders].ad)}</button>` : ''}</div>`).join('')}</div>` : ''}</div></div>
<footer class="ff"><div class="w n" style="flex-wrap:wrap-reverse"><div class="row">${dugme.slice(1).map((d, i) => `<button class="btn o" data-b="${i + 1}">${ic(d[1])}${esc(d[0])}</button>`).join('')}</div><button class="btn" data-b="0" style="white-space:normal;max-width:100%">${esc(dugme[0][0])}${ic(dugme[0][1])}</button></div></footer>`;
    $$('[data-b]', k).forEach(b => korumali(b, () => dugme[b.dataset.b][2](), 500)); $$('[data-ders]', k).forEach(b => korumali(b, () => git('ders', b.dataset.ders), 500));
    // Son sorudaki çift Enter bu ekranı da geçmesin
    const t = performance.now(); ekranTus(() => performance.now() - t > 500 ? $('[data-b="0"]', k) : null);
    odakla($('h1', k));
  }
  /* Tanıtım/boş durum ekranı */
  function tanit(k, { simge, baslik, govde, dugme, kapat }) {
    k.innerHTML = `<header class="fh" style="border:0;background:none"><button class="ib" data-kapat title="Kapat" aria-label="Kapat">${ic('x')}</button></header><div class="fb"><div class="w n in ctr" style="max-width:36rem"><div style="font-size:2.6rem;color:var(--en)">${ic(simge)}</div><h1>${esc(baslik)}</h1>${govde}<div class="row" style="justify-content:center;margin-top:.8rem">${dugme.map((d, i) => `<button class="btn ${i ? 'o' : ''}" data-b="${i}">${d[1] ? ic(d[1]) : ''}${esc(d[0])}</button>`).join('')}</div></div></div>`;
    $$('[data-b]', k).forEach(b => korumali(b, () => dugme[b.dataset.b][2]())); $('[data-kapat]', k).onclick = kapat; ekranTus(() => $('[data-b="0"]', k), e => { if (e.key === 'Escape') kapat(); }); odakla($('h1', k));
  }
  const liste = a => `<ul style="text-align:left;margin:0;padding-left:1.2rem;display:grid;gap:.45rem">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const basla = () => { temizle?.(); temizle = null; }; // tanıtım ekranından oturuma geçiş

  /* ---- favori ve not ---- */
  function favDugme(b, anahtar) { const ciz = () => { const v = !!S.fav[anahtar], y = $('span', b); b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); b.title = v ? 'Favorilerden çıkar' : 'Favorilere ekle'; if (y) { y.textContent = v ? 'Favoride' : 'Favori'; $('svg', b).style.fill = v ? 'var(--amb)' : ''; $('svg', b).style.color = v ? 'var(--amb)' : ''; } else b.setAttribute('aria-label', b.title); }; b.onclick = () => { if (S.fav[anahtar]) delete S.fav[anahtar]; else S.fav[anahtar] = 1; save(); ciz(); toast(S.fav[anahtar] ? 'Favorilere eklendi.' : 'Favorilerden çıkarıldı.'); }; ciz(); }
  function notEkle(l) {
    const d = document.createElement('dialog'), eski = S.not.filter(n => n.l === l.id); d.style.width = '30rem';
    d.innerHTML = `<h2>Bu derse not ekle</h2>${eski.length ? `<div class="sm mut" style="margin-top:.6rem;max-height:8rem;overflow:auto">${eski.map(n => `<p style="margin:.2rem 0;white-space:pre-wrap">• ${esc(n.t)}</p>`).join('')}</div>` : ''}<textarea class="inp" style="margin-top:.8rem;min-height:8rem" maxlength="2000" placeholder="Unutmak istemediğin şeyi kendi sözlerinle yaz." aria-label="Not"></textarea><div class="row end" style="margin-top:1rem"><button class="btn o" data-v>Vazgeç</button><button class="btn" data-k>Notu kaydet</button></div>`;
    document.body.append(d); const t = $('textarea', d); d.addEventListener('close', () => d.remove()); $('[data-v]', d).onclick = () => d.close();
    $('[data-k]', d).onclick = () => { const m = t.value.trim(); if (!m) { t.focus(); return; } S.not.push({ i: Date.now().toString(36), l: l.id, t: m, g: gunAd() }); save(); d.close(); toast('Notun kaydedildi. Kitaplık bölümünde bulabilirsin.'); };
    d.showModal(); t.focus();
  }

  /* ---- ders ---- */
  const ADIM = ['Anlatım', 'Benzetme ve dikkat', 'Görsel', 'Örnekler', 'Sen dene', 'Özet', 'Ders sonu testi'];
  const uzunlar = l => { const h = l.o.map((_, i) => i), u = h.filter(i => l.o[i][0].split(/\s+/).length > 2); return u.length ? u : h; };
  // Kayıtlı yer bozuksa ders baştan açılır
  function yerOku(y) {
    const tam = (v, ust) => Number.isInteger(v) && v >= 0 && v <= ust; if (!y || !tam(y.a, 6) || !y.a) return null;
    const o = y.o, soru = s => nesne(s) && typeof s.tur === 'string' && Object.hasOwn(TUR, s.tur);
    const iyi = (y.a === 4 || y.a === 6) && nesne(o) && Array.isArray(o.sira) && o.sira.length && o.sira.length < 100 && o.sira.every(x => nesne(x) && soru(x.s)) && Array.isArray(o.yanlislar) && o.yanlislar.every(soru) && tam(o.n, o.sira.length) && ['adet', 'dogru', 'toplam', 'cevaplanan'].every(a => tam(o[a], 200));
    return { a: y.a, e: tam(y.e, 6) ? Math.max(y.e, y.a) : y.a, o: iyi ? o : undefined };
  }
  EKRAN.ders = (k, id) => {
    const l = L[id]; if (!l) return git('ana'); let adim = 0, enIleri = 0, birak = null;
    const YU = 'ingilizce-' + DIL.kod, yer = yerOku(YARIM.al(YU, id)), yerKoy = o => YARIM.koy(YU, id, { a: adim, e: enIleri, ...(o && { o }) });
    const kendi = temizle = () => { birak?.(); birak = null; }, cik = () => git('dersler', l.lv);
    const kolay = l.lv === LV[0].id && LES.filter(x => x.lv === l.lv).indexOf(l) < 8;
    // Rehberli deneme ile test olabildiğince ayrı cümleler kullansın
    const u = shuf(uzunlar(l)), h = [...u, ...shuf(l.o.map((_, i) => i).filter(i => !u.includes(i)))], uc = h[2] ?? h[0];
    function adimaGit(n, devam) {
      temizle?.(); temizle = kendi; sus(); adim = n; enIleri = Math.max(enIleri, n); if (enIleri) yerKoy(devam); if (n === 4) return dene(devam); if (n === 6) return test(devam);
      const ust = `<p class="step">Adım ${n + 1} / 7 · ${ADIM[n]}</p>`, govde = [
        () => `${ust}<h1>${esc(l.ad)}</h1><div class="box t" style="margin:1rem 0 1.4rem">${ic('target')}<div><b class="t">Bu dersin hedefi</b><p>${fmt(l.hedef)}</p></div></div><div class="lead">${l.p.map(p => `<p>${fmt(p)}</p>`).join('')}</div>${l.p.some(p => p.includes('`')) ? `<p class="mut sm row" style="gap:.4rem">${ic('volume-2')}Altı noktalı ${esc(DIL.ad)} sözcüklere bas, sesini duy.</p>` : ''}`,
        () => `${ust}<h1>Aklında kalsın</h1><div class="box t lead">${ic('lightbulb')}<div><b class="t">Şöyle düşün</b><p>${fmt(l.b)}</p></div></div><div class="box a lead">${ic('triangle-alert')}<div><b class="t">Dikkat</b><p>${fmt(l.d)}</p></div></div>`,
        () => { let g = ''; try { g = gorsel(l.v); } catch (e) { console.error(e); } return `${ust}<h1 style="margin-bottom:1.2rem">Gözünle gör</h1><div data-gor>${g || `<div class="box t">${ic('info')}<p>Bu görsel açılamadı. İleri düğmesiyle derse devam edebilirsin.</p></div>`}</div>`; },
        () => `${ust}<div class="top" style="margin-bottom:1rem"><div class="g"><h1>Örnekler</h1><p>Dinlemek için cümleye bas. Sonra sen de yüksek sesle tekrarla.</p></div><button class="btn s" data-hep></button></div>${l.o.map(([en, tr]) => `<div class="ex"><button class="g" data-say="${esc(en)}"><span class="e" ${EN}>${esc(en)}</span><span class="t">${esc(tr)}</span></button><button class="ib" data-say="${esc(en)}" data-hiz="${yavas()}" title="Yavaş dinle" aria-label="Yavaş dinle">${ic('snail')}</button><button class="ib" data-yil>${ic('star')}</button></div>`).join('')}`,
        null,
        () => `${ust}<h1>Özet</h1><div class="card lead" style="margin-top:1.1rem">${l.s.map(s => `<p class="row" style="align-items:flex-start;flex-wrap:nowrap;margin-bottom:.8rem"><span style="color:var(--ok)">${ic('circle-check')}</span><span>${fmt(s)}</span></p>`).join('')}</div><p class="mut" style="margin-top:1.2rem">Şimdi kısa bir test var. Yanlış yapmaktan çekinme, her cevabın nedenini göreceksin.</p>`
      ][n]();
      k.innerHTML = `<header class="fh"><button class="ib" data-kapat title="Dersten çık" aria-label="Dersten çık">${ic('x')}</button><div class="o-ad">${ADIM.map((a, i) => `<button class="${i < n ? 'g' : i === n ? 's' : ''}" data-a="${i}" title="${a}" aria-label="${a}"${i === n ? ' aria-current="step"' : ''}${i > enIleri ? ' disabled' : ''}><i></i></button>`).join('')}</div><button class="btn o sl" data-not title="Bu derse not ekle">${ic('notebook-pen')}<span>Not</span></button><button class="btn o sl o-fav" data-fav>${ic('star')}<span>Favori</span></button></header><div class="fb"><div class="w n in">${govde}</div></div><footer class="ff"><div class="w n">${n ? `<button class="btn o" data-geri>${ic('arrow-left')}Geri</button>` : '<span></span>'}<button class="btn" data-ana>${n === 3 ? 'Şimdi sen dene' : n === 5 ? 'Teste başla' : 'İleri'}${ic('arrow-right')}</button></div></footer>`;
      const ana = $('[data-ana]', k), geri = $('[data-geri]', k); korumali(ana, () => adimaGit(n + 1), 300); if (geri) korumali(geri, () => adimaGit(n - 1), 300);
      $('[data-kapat]', k).onclick = cik; $('[data-not]', k).onclick = () => notEkle(l); favDugme($('[data-fav]', k), 'd:' + l.id); $$('[data-a]', k).forEach(b => b.onclick = () => { if (+b.dataset.a !== n) adimaGit(+b.dataset.a); });
      birak = tuslar(e => { if (enterAna(e, ana) || e.repeat) return; if (e.key === 'ArrowRight') ana.click(); else if (e.key === 'ArrowLeft') geri?.click(); else if (e.key === 'Escape') cik(); });
      if (n === 2) try { gorselBasla($('[data-gor]', k)); } catch (e) { console.error(e); }
      if (n === 3) ornekler();
      odakla($('h1', k));
    }
    function ornekler() {
      const satir = $$('.ex', k), b = $('[data-hep]', k); let caliyor = 0; satir.forEach((r, i) => favDugme($('[data-yil]', r), 'c:' + l.o[i][0]));
      const ciz = () => b.innerHTML = caliyor ? `${ic('square')}Durdur` : `${ic('play')}Hepsini dinle`; ciz();
      b.onclick = async () => {
        if (caliyor) { caliyor = 0; sus(); ciz(); return; } const no = caliyor = Math.random(); ciz();
        for (const [i, r] of satir.entries()) { r.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); if (!await soyle(l.o[i][0], { el: r })) break; const s = sesNo; await new Promise(x => setTimeout(x, 500)); if (caliyor !== no || !b.isConnected || s !== sesNo) break; }
        if (caliyor === no) { caliyor = 0; ciz(); }
      };
    }
    const dene = devam => oturum(k, { kayit: yerKoy, devam, baslik: 'Sen dene', rahat: true, sorular: [dizim(l, h[0]), (kolay ? dinlesec : dikte)(l, uc), dizim(l, h[1] ?? h[0]), konusS(l, h[3] ?? uc)], geri: { ad: 'Örneklere dön', fn: () => adimaGit(3) }, cikis: cik, cikisMetni: 'Yerin kaydedildi. Bu derse döndüğünde kaldığın sorudan devam edebilirsin.', bitti: () => adimaGit(5) });
    const test = devam => oturum(k, { kayit: yerKoy, devam, baslik: 'Ders sonu testi', sorular: [...dersSorulari(l), dinlesec(l, h[1] ?? h[0]), { ...dizim(l, u[2] ?? u[0]), ekle: true }], geri: { ad: 'Özete dön', fn: () => adimaGit(5) }, cikis: cik, cikisMetni: 'Test bitmeden ders bitmiş sayılmaz. Yerin kaydedildi, döndüğünde kaldığın sorudan devam edebilirsin.', bitti: dersBitti });
    function dersBitti(r) { YARIM.sil(YU, id); // ilk başarılı (%50+) bitiriş 10 puan; tamamı yanlış bir ders seriyi tek başına doldurmasın
      const eski = S.ders[l.id], kaz = r.yuzde >= 50 && !(eski?.p >= 50) ? 10 : 3; S.ders[l.id] = { p: Math.max(eski?.p || 0, r.yuzde), t: gunAd(), n: (eski?.n || 0) + 1 }; bugun().l++; puan(kaz);
      const s = LES[LES.indexOf(l) + 1], sv = LV.find(x => x.id === l.lv), sinavVar = bitti(l.lv) && !S.sinav[l.lv]?.g, sira = s && !S.ders[s.id] ? s : siradaki(), dusuk = r.yuzde < 60;
      const tekrar = ['Dersi tekrar et', 'rotate-ccw', () => git('ders', l.id)], ana = ['Ana sayfa', 'house', () => git('ana')], ilerle = sinavVar ? [`${sv.ad} sınavına gir`, 'trophy', () => git('sinav', l.lv)] : sira ? ['Sıradaki ders: ' + sira.ad, 'arrow-right', () => git('ders', sira.id)] : null;
      sonuc(k, { r, baslik: dusuk ? 'Dersi bitirdin' : r.yuzde === 100 ? 'Kusursuz!' : 'Aferin, ders bitti!', metin: dusuk ? 'Bu konu biraz daha zaman istiyor, bu çok normal. Dersi bir kez daha okursan yerine oturur. İstersen sonraki derse de geçebilirsin.' : sinavVar ? `${esc(sv.ad)} seviyesindeki bütün dersleri bitirdin!` : '', ek: `<p style="margin:0;font-weight:700;color:var(--en)">+${kaz + r.dogru} puan</p>`, dugme: (dusuk ? [tekrar, ilerle, ana] : [ilerle, ana]).filter(Boolean) });
    }
    if (!yer) return adimaGit(0);
    const soruNo = yer.o ? Math.min(yer.o.n + 1, yer.o.sira.length) : 0;
    tanit(k, { simge: 'book-open', baslik: l.ad, govde: `<p class="lead">Bu dersi yarıda bırakmıştın. Yerin: <b>${ADIM[yer.a]}</b>${soruNo ? `, ${soruNo}. soru` : ''}.</p>`, kapat: cik,
      dugme: [['Kaldığın yerden devam et', 'arrow-right', () => { enIleri = yer.e; adimaGit(yer.a, yer.o); }], ['Baştan başla', 'rotate-ccw', () => { YARIM.sil(YU, id); adimaGit(0); }]] });
  };
  EKRAN.ders.tam = true;

  /* ---- seviye sınavı ---- */
  function sinavSorulari(lv) {
    const d = LES.filter(l => l.lv === lv), n = d.length, N = Math.min(25, n), rast = a => a[Math.random() * a.length | 0];
    const sec = Array.from({ length: N }, (_, i) => rast(d.slice(Math.floor(i * n / N), Math.floor((i + 1) * n / N)))); // seviyenin her bölümünden, hepsi ayrı ders
    const x = pick(sec.filter(l => l.x), 3), kalan = shuf(sec.filter(l => !x.includes(l))), dz = kalan.filter(l => l.o.some(o => o[0].split(/\s+/).length > 2)).slice(0, 4), k2 = kalan.filter(l => !dz.includes(l));
    return shuf([...x.map(duzelt), ...dz.map(l => dizim(l, rast(uzunlar(l)))), ...k2.slice(0, 4).map(l => dinlesec(l, Math.random() * l.o.length | 0)), ...k2.slice(4).map(l => rast(dersSorulari(l).filter(q => q.tur === 'sec')))]);
  }
  EKRAN.sinav = (k, lv) => {
    const i = LV.findIndex(x => x.id === lv), v = LV[i]; if (!v) return git('ana'); const e = S.sinav[lv], cik = () => git('dersler', lv), sonra = LV[i + 1];
    const sinavBitti = r => {
      const o = S.sinav[lv], g = r.yuzde >= 70; S.sinav[lv] = { p: Math.max(o?.p || 0, r.yuzde), g: !!o?.g || g, t: gunAd() }; puan(g && !o?.g ? 10 : 0);
      const yeni = ['Yeniden dene', 'rotate-ccw', () => git('sinav', lv)], ana = ['Ana sayfa', 'house', () => git('ana')];
      const ileri = sonra && [`${sonra.ad} seviyesine geç`, 'arrow-right', () => { if (LV.findIndex(x => x.id === S.basSeviye) <= i) S.basSeviye = sonra.id; save(); const d = LES.filter(l => l.lv === sonra.id); git('ders', (d.find(l => !S.ders[l.id]) || d[0]).id); }];
      sonuc(k, { r, dersBag: true, baslik: g ? 'Tebrikler, sınavı geçtin!' : 'Bu sefer geçemedin', metin: g ? (sonra ? `Artık ${esc(sonra.ad)} seviyesine hazırsın.` : `${esc(DIL.ad)} yolunun son sınavını da geçtin. Tekrarlarla bilgini taze tut.`) : 'Geçmek için %70 gerekiyor. Aşağıdaki konulara göz at, sonra yeniden dene.', dugme: g ? [ileri, ana].filter(Boolean) : [['Derslere dön', 'book-open', cik], yeni, ana] });
    };
    tanit(k, {
      simge: 'trophy', baslik: `${v.ad} (${v.cefr}) sınavı`, kapat: cik, govde: liste(['25 soru: seçme, cümle kurma, hata düzeltme ve dinleme.', 'Geçmek için <b>%70</b> doğru yeterli.', 'Süre yok. Dersleri bitirmeden de girebilir, istediğin kadar tekrarlayabilirsin.', 'Doğrular ve nedenleri sınavın sonunda gösterilir.']) + (e ? `<p class="mut" style="margin:.4rem 0 0">En iyi sonucun: <b>%${e.p}</b>${e.g ? ' (geçtin)' : ''}</p>` : ''),
      dugme: [['Sınava başla', '', () => { basla(); oturum(k, { baslik: v.ad + ' sınavı', sorular: sinavSorulari(lv), sinav: true, cikis: cik, cikisMetni: 'Sınav yarıda kalır ve sonucun kaydedilmez.', bitti: sinavBitti }); }], ['Vazgeç', '', cik]]
    });
  };
  EKRAN.sinav.tam = true;

  /* ---- seviye testi ---- */
  EKRAN.seviyeTesti = (k, arg) => {
    const ilk = !!arg?.ilk, bitir = lv => { S.basSeviye = lv; if (ilk) S.basladi = true; save(); git('ana'); }, sv = LV.map(v => [v, D.place.filter(p => p.lv === v.id)]).filter(x => x[1].length), top = sv.reduce((a, x) => a + x[1].length, 0), atla = () => ilk ? bitir(LV[0].id) : git('ana');
    tanit(k, {
      simge: 'target', baslik: 'Seviyeni bulalım', kapat: atla, govde: liste([`En fazla ${top} kısa soru. Kolaydan zora gider, zorlandığın yerde durur.`, 'Bilmediğinde tahmin etme, <b>Bilmiyorum</b> de. Böylece sana en uygun yerden başlarsın.', `${esc(DIL.ek.i)} hiç bilmiyorsan testi atla, en baştan başla.`]),
      dugme: [['Teste başla', '', () => { basla(); tur(0, 0, []); }], [ilk ? 'Atla, en baştan başla' : 'Vazgeç', '', atla]]
    });
    function tur(i, bas, sonuclar) { // bir seviyede yaklaşık %60 doğru (8 soruda 5) olunca sonrakine geçilir
      const [v, q] = sv[i];
      oturum(k, {
        baslik: 'Seviye testi', olcum: true, bas, top, sorular: q.map(x => ({ tur: 'sec', ...x })), cikis: () => ilk ? git('seviyeTesti', arg) : git('ana'), cikisMetni: 'Test yarıda kalır ve sonucun hesaplanmaz.', bitti: r => {
          const s = [...sonuclar, [v, r]], iyi = r.dogru >= Math.ceil(q.length * .6); if (iyi && sv[i + 1]) return tur(i + 1, bas + q.length, s);
          const enAlt = v.id === LV[0].id;
          sonuc(k, {
            baslik: `Sana uygun başlangıç: ${v.ad} (${v.cefr})`, metin: `${esc(v.y)}.<br>${iyi ? 'Bütün seviyelerde iyi iş çıkardın. En üst seviyeden başlayabilirsin.' : enAlt ? 'Temelden, adım adım başlayacağız. Hiç acelen yok.' : `${esc(sv[i - 1][0].ad)} seviyesindeki soruları iyi çözdün, burada ise öğrenecek yeni şeyler var.`}`,
            ek: `<div class="card" style="width:100%;max-width:26rem;text-align:left;padding:.5rem 1.2rem">${s.map(([a, b]) => `<div class="li"><span class="g">${esc(a.ad)}</span><b>${b.dogru} / ${b.toplam} doğru</b></div>`).join('')}</div><p class="mut sm" style="margin:0">Bütün seviyelerin dersleri sana hep açık kalır.</p>`,
            dugme: [[enAlt ? 'Başla' : 'Buradan başla', 'arrow-right', () => bitir(v.id)], ...(enAlt ? [] : [['En baştan başla', 'house', () => bitir(LV[0].id)]])]
          });
        }
      });
    }
  };
  EKRAN.seviyeTesti.tam = true;

  /* ---- tekrar ve serbest alıştırma ---- */
  EKRAN.tekrarOturum = k => {
    const q = SRS.zamani().slice(0, 15).map(soruBul).filter(Boolean), cik = () => git('tekrar');
    if (!q.length) {
      const z = SRS.hepsi().map(i => S.srs[i].d), f = z.length ? Math.max(1, Math.round((Math.min(...z) - Date.now()) / 6e4)) : 0;
      return tanit(k, { simge: 'circle-check', baslik: 'Şu an tekrar edecek bir şey yok', kapat: cik, govde: `<p>${z.length ? `Sıradaki tekrarın yaklaşık ${f < 60 ? f + ' dakika' : f < 1440 ? Math.round(f / 60) + ' saat' : Math.round(f / 1440) + ' gün'} sonra. Unutmaya başladığın anda karşına çıkacak.` : 'Derslerde ve alıştırmalarda yanlış yaptığın sorular burada birikir, unutmadan önce sana yeniden sorulur.'}</p>`, dugme: [['Ana sayfa', 'house', () => git('ana')]] });
    }
    oturum(k, {
      baslik: 'Tekrar', sorular: q, tekrar: true, cikis: cik, bitti: r => {
        const n = SRS.zamani().length, ana = ['Ana sayfa', 'house', () => git('ana')];
        sonuc(k, { r, baslik: 'Tekrar bitti', metin: r.yanlislar.length ? 'Yanlış yaptıkların kısa süre sonra yeniden sorulacak. Doğrular daha seyrek gelecek.' : r.toplam ? 'Hepsi aklında kalmış! Bunlar artık daha seyrek sorulacak.' : '', dugme: n ? [[`Devam et (${n} soru daha)`, 'arrow-right', () => git('tekrarOturum')], ana] : [ana] });
      }
    });
  };
  EKRAN.tekrarOturum.tam = true;

  EKRAN.alistirma = (k, arg) => {
    const cik = () => git(...(arg?.geri || ['calis'])); if (!arg?.sorular?.length) return cik();
    oturum(k, {
      baslik: arg.baslik || 'Alıştırma', sorular: arg.sorular, cikis: cik, bitti: r => {
        arg.bitti?.(r); if (!k.isConnected) return; // çağıran başka ekrana geçtiyse karışma
        sonuc(k, { r, baslik: !r.toplam ? 'Alıştırma bitti' : r.yuzde === 100 ? 'Hepsi doğru!' : r.yuzde >= 60 ? 'Güzel iş!' : 'İyi bir başlangıç', metin: r.yanlislar.some(s => s.id) ? 'Yanlışların tekrar listene eklendi.' : '', dugme: [['Bitir ve dön', 'check', cik], ['Tekrar yap', 'rotate-ccw', () => git('alistirma', arg)]] });
      }
    });
  };
  EKRAN.alistirma.tam = true;

  oturum.ic = { koruma: 1, sinavSorulari, dizimDogru, dizimTas, denk, siki, dogrusu, renkli }; // denetim için
  return oturum;
})();
