// Platform katmanı: uygulamanın işletim sistemine dokunduğu tek yer. Sözleşme SOZLESME.md "PLAT" bölümünde.
// Windows'ta preload.js'teki "api" kullanılır; köprü yoksa (tarayıcı, ileride mobil) yerel karşılıklar devreye girer.
// Dil argümanı her yerde en sondadır ve isteğe bağlıdır (yoksa o anki dil): save(json, dil), tts(metin, hız, dil).
(() => {
  const A = window.api, DK = 'iy-dil', dilKod = d => /^[a-z]{2,3}$/.test(d) ? d : 'en';
  const secili = () => { try { return dilKod(localStorage.getItem(DK)); } catch { return 'en'; } };
  const simdi = () => window.DIL?.kod || secili();
  const kod = d => d === undefined || d === null || d === '' ? simdi() : typeof d === 'string' && /^[a-z]{2,3}$/.test(d) ? d : null; // verilmezse o anki dil; geçersizse null (reddedilir)

  // Yerel (köprüsüz) kayıt: localStorage, dil başına anahtar
  const K = d => 'ingilizce-yolu-' + d, durum = {};
  const yerel = {
    load(d) {
      d = dilKod(d || simdi());
      try { if (d === 'en' && localStorage.getItem(K(d)) === null && localStorage.getItem('ingilizce-yolu') !== null) { localStorage.setItem(K(d), localStorage.getItem('ingilizce-yolu')); localStorage.removeItem('ingilizce-yolu'); } } catch { }
      let ham = null; try { ham = localStorage.getItem(K(d)); } catch { }
      if (ham === null) return (durum[d] = { kaynak: 'yok', bozuk: false }), null;
      try { const j = JSON.parse(ham); if (j && typeof j === 'object' && !Array.isArray(j) && 'v' in j) return (durum[d] = { kaynak: 'ana', bozuk: false }), j; } catch { }
      try { localStorage.setItem(K(d) + '-bozuk-' + Date.now(), ham); } catch { }
      durum[d] = { kaynak: 'yok', bozuk: true }; return null;
    },
    kayit: d => durum[dilKod(d || simdi())] || null,
    save: async (d, j) => { try { localStorage.setItem(K(d), j); return true; } catch { return false; } },
    saveSync: (d, j) => { try { localStorage.setItem(K(d), j); return true; } catch { return false; } },
    tts: async () => null, ttsIptal: () => { }, asrModel: d => ({ betik: 'res/asr/vosk.js', model: `res/asr/${dilKod(d)}/model.tar.gz` }),
    theme: () => { }, export: async j => WEB.indir('ingilizce-yolu-yedek.json', j),
    import: async () => { const m = await WEB.sec(); if (m === null) return null; try { return JSON.parse(m); } catch { return { hata: true }; } }
  };
  const B = A || yerel;
  window.speechSynthesis?.getVoices(); // ses listesi ilk istekten sonra dolar

  /* Mikrofon parçaları: AudioWorklet (yoksa ScriptProcessor). parca(Float32Array[4096]) çağrılır. -> Promise<{kapat()}> */
  async function dinleyici(ctx, kaynak, parca, boy = 4096) {
    let tampon = new Float32Array(boy), n = 0;
    const ekle = d => { let i = 0; while (i < d.length) { const k = Math.min(boy - n, d.length - i); tampon.set(d.subarray(i, i + k), n); n += k; i += k; if (n === boy) { parca(tampon); tampon = new Float32Array(boy); n = 0; } } };
    if (ctx.audioWorklet && window.AudioWorkletNode) {
      try {
        if (!ctx._iyKayit) ctx._iyKayit = ctx.audioWorklet.addModule('kayit-islemci.js'); await ctx._iyKayit;
        const d = new AudioWorkletNode(ctx, 'iy-kayit', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 1, channelCountMode: 'explicit' });
        d.port.onmessage = e => ekle(e.data); kaynak.connect(d); d.connect(ctx.destination);
        return { tur: 'worklet', kapat: () => { d.port.onmessage = null; try { kaynak.disconnect(d); } catch { } d.disconnect(); } };
      } catch { ctx._iyKayit = null; }
    }
    const s = ctx.createScriptProcessor(boy, 1, 1); s.onaudioprocess = e => parca(e.inputBuffer.getChannelData(0).slice());
    kaynak.connect(s); s.connect(ctx.destination);
    return { tur: 'eski', kapat: () => { s.onaudioprocess = null; try { kaynak.disconnect(s); } catch { } s.disconnect(); } };
  }

  window.PLAT = {
    masaustu: !!A,
    dil: secili,                                           // kullanıcının seçtiği öğrenme dili (varsayılan en)
    dilSec(d) { try { localStorage.setItem(DK, dilKod(d)); } catch { } location.reload(); },
    load(d) { d = kod(d); if (!d) return { veri: null, kaynak: 'yok', bozuk: false, gecersiz: true }; const veri = B.load(d); return { veri, ...(B.kayit?.(d) || { kaynak: veri ? 'ana' : 'yok', bozuk: false }) }; }, // {veri, kaynak:'ana'|'yedek'|'yok', bozuk, saklanan?}
    kayit: d => (d = kod(d)) ? B.kayit?.(d) || null : null,   // son load'un durumu (veri olmadan)
    save: (j, d) => (d = kod(d)) ? B.save(d, j) : Promise.resolve(false),
    saveSync: (j, d) => (d = kod(d)) ? B.saveSync(d, j) : false,
    tts: (t, h, d) => (d = kod(d)) ? B.tts(d, t, h) : Promise.resolve(null),  // -> {samples:Float32Array, rate} | null
    ttsIptal: () => B.ttsIptal?.(),
    asrModel(d) { d = kod(d); if (!d) return null; const y = B.asrModel?.(d); return !y ? null : typeof y === 'string' ? { betik: 'res/asr/vosk.js', model: y } : y; }, // {betik, model} | null
    dinleyici,
    theme: t => B.theme(t), export: j => B.export(j), import: () => B.import()
  };
})();
