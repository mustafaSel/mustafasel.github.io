'use strict';
/* Çekirdek: durum, kayıt, puan, aralıklı tekrar, ses, yönlendirme. Ekran çizmez. */
const D = window.DATA, LV = D.levels, LES = D.lessons, L = Object.fromEntries(LES.map(l => [l.id, l]));
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;
// **kalın** ve `yabancı dil` işaretleri; ` ` içindekiler tıklanınca seslendirilir
const fmt = s => esc(s).replace(/`([^`]+)`/g, (m, t) => `<button class="en" lang="${DIL.bcp}" data-say="${t}" title="Dinle">${t}</button>`).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuf(a).slice(0, n);
const fold = s => s.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, c => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' }[c])).replace(/i̇/g, 'i');
const plain = s => s.replace(/\*\*|`/g, '');

/* ---- durum ---- */
const ARALIK = [10 / 1440, 1, 3, 7, 16, 35, 90]; // aralıklı tekrar kutularının gün cinsinden aralığı
const BOS = { v: 1, dil: DIL.kod, ad: '', basladi: false, hedef: 30, tema: 'auto', yazi: 1, hiz: 1, oto: true, konusma: true, sesTuru: 'dahili', basSeviye: LV[0].id, ders: {}, sinav: {}, srs: {}, gun: {}, fav: {}, not: [], oku: {}, konus: {}, yaz: {}, tema_k: {}, rozet: {} };
const nesne = x => x && typeof x === 'object' && !Array.isArray(x);
const sayi = x => (typeof x === 'number' || typeof x === 'string') && x !== '' && isFinite(x) ? Math.max(0, +x) : 0;
const metin = (x, n = 2000) => typeof x === 'string' ? x.slice(0, n) : '';
function onar(j) { // bozuk ya da eski kayıt uygulamayı çökertmesin: her iç alanın türü de denetlenir
  const s = structuredClone(BOS); if (!nesne(j) || (j.dil && j.dil !== DIL.kod)) return s;
  for (const k in BOS) if (typeof j[k] === typeof BOS[k] && Array.isArray(j[k]) === Array.isArray(BOS[k]) && j[k] !== null) s[k] = j[k];
  s.dil = DIL.kod; s.v = BOS.v;
  if (!LV.some(l => l.id === s.basSeviye)) s.basSeviye = LV[0].id;
  if (![15, 30, 60].includes(s.hedef)) s.hedef = 30; if (![0, 1, 2, 3].includes(s.yazi)) s.yazi = 1; if (!(s.hiz >= .5 && s.hiz <= 1.3)) s.hiz = 1;
  if (!['auto', 'light', 'dark'].includes(s.tema)) s.tema = 'auto'; if (!['dahili', 'sistem'].includes(s.sesTuru)) s.sesTuru = 'dahili';
  s.ad = s.ad.slice(0, 40);
  s.not = s.not.filter(n => nesne(n) && typeof n.t === 'string' && n.t.trim()).map(n => ({ i: metin(n.i, 40) || Math.random().toString(36).slice(2), l: L[n.l] ? n.l : '', t: metin(n.t), g: metin(n.g, 10) }));
  const her = (k, f) => { for (const id in s[k]) { const v = f(s[k][id], id); if (v === undefined) delete s[k][id]; else s[k][id] = v; } };
  her('ders', d => nesne(d) ? { p: Math.min(100, sayi(d.p)), t: metin(d.t, 10), n: sayi(d.n) || 1 } : undefined);
  her('sinav', d => nesne(d) ? { p: Math.min(100, sayi(d.p)), g: d.g === true, t: metin(d.t, 10) } : undefined);
  her('srs', x => nesne(x) && isFinite(x.d) && x.d !== null && x.d !== '' ? { k: Math.min(ARALIK.length - 1, Math.floor(sayi(x.k))), d: +x.d, y: sayi(x.y) } : undefined);
  her('gun', (g, id) => nesne(g) && /^\d{4}-\d\d-\d\d$/.test(id) ? { p: sayi(g.p), d: sayi(g.d), y: sayi(g.y), l: sayi(g.l) } : undefined);
  her('fav', v => v ? 1 : undefined); her('konus', v => v ? 1 : undefined); her('oku', v => Math.min(100, sayi(v)));
  her('yaz', y => nesne(y) ? { m: metin(y.m, 20000), b: y.b === true } : undefined); her('tema_k', x => nesne(x) ? x : undefined); her('rozet', x => typeof x === 'string' ? x : undefined);
  return s;
}
/* Açılış: PLAT.load eski sürümde düz kayıt, yenisinde {veri, kaynak, bozuk} döndürür.
   İki dosya da bozuksa kullanıcı onaylayana ya da yedekten geri yükleyene dek diske yazılmaz. */
function kayitAc(h) {
  const sar = nesne(h) && 'kaynak' in h && !('v' in h), veri = sar ? h.veri : h;
  return { veri, kaynak: sar ? h.kaynak : veri ? 'ana' : 'yok', kilit: !!(sar && h.bozuk && !nesne(veri)) };
}
const ACILIS = kayitAc((() => { try { return PLAT.load(DIL.kod); } catch { return null; } })());
let S = onar(ACILIS.veri), kt, kilitS = ACILIS.kilit ? S : null;
const yazilir = () => { if (kilitS && S !== kilitS) kilitS = null; return !kilitS; }; // S yerine yeni kayıt konduysa (geri yükleme) kilit kalkar
function kilitAc() { kilitS = null; $('#kilit')?.remove(); document.body.classList.remove('kilitli'); save(); }
/* Kayıt kilitliyken her ekranda görünen şerit: ilerleme sessizce kaybolmasın */
function kilitSeridi() {
  if (!kilitS || $('#kilit')) return;
  if (!$('#kilit-stil')) { const st = document.createElement('style'); st.id = 'kilit-stil'; st.textContent = 'body.kilitli{display:flex;flex-direction:column}body.kilitli #app{flex:1;min-height:0;height:auto}body.kilitli #app>.full{height:auto}#kilit{display:flex;gap:.6rem 1rem;align-items:center;flex-wrap:wrap;padding:.55rem 1.2rem;background:var(--nos);color:var(--ink);border-bottom:2px solid var(--no);font-weight:650}#kilit p{margin:0;flex:1;min-width:14rem}#kilit .btn{min-height:2.5rem}'; document.head.append(st); }
  const d = document.createElement('div'); d.id = 'kilit'; d.setAttribute('role', 'alert');
  d.innerHTML = `<p>${ic('triangle-alert')} İlerlemen şu an kaydedilmiyor. Kayıt dosyan okunamadı.</p><button class="btn o sl" data-y>${ic('upload')}Yedek yükle</button><button class="btn sl" data-s>Sıfırdan başla</button>`;
  $('[data-s]', d).onclick = () => sor('Sıfırdan başlansın mı?', 'Bu bilgisayarda yeni bir kayıt açılır ve bundan sonraki çalışman kaydedilir. Okunamayan dosya silinmez, ayrıca saklanır.', 'Sıfırdan başla', 'Vazgeç').then(e => e && kilitAc());
  $('[data-y]', d).onclick = async () => { const j = await PLAT.import?.(); if (!j) return; if (j.hata || !nesne(j)) return toast(j.neden === 'buyuk' ? 'Bu dosya çok büyük, yedek dosyası olamaz.' : 'Bu dosya okunamadı. Uygulamanın yedek dosyasını seç.'); S = onar(j); kilitAc(); gorunum(); toast('Yedeğin yüklendi, kaldığın yerden devam edebilirsin.'); git('ana'); };
  document.body.prepend(d); document.body.classList.add('kilitli');
}
let kilitSoruldu = false; // ilk ilerleme anında (puan) bir kez daha sorulur
function kilitSor() { if (!kilitS || kilitSoruldu || $('dialog[open]')) return; kilitSoruldu = true; sor('İlerlemen kaydedilmiyor', 'Kayıt dosyan okunamadığı için şu an yaptığın çalışma kaydedilmiyor. Sıfırdan başlarsan bundan sonrası kaydedilir; yedeğin varsa üstteki şeritten yükleyebilirsin.', 'Sıfırdan başla, kaydet', 'Şimdilik böyle kalsın').then(e => e && kilitAc()); }
function save() { clearTimeout(kt); if (!yazilir()) return; kt = setTimeout(() => PLAT.save(JSON.stringify(S), DIL.kod).then(ok => { if (!ok) toast('İlerleme kaydedilemedi. Diskte yer olduğundan emin ol.'); }), 250); }
addEventListener('beforeunload', () => { clearTimeout(kt); if (yazilir()) PLAT.saveSync(JSON.stringify(S), DIL.kod); });
setTimeout(() => {
  if (ACILIS.kaynak === 'yedek') toast('Son kaydın açılamadı, bir önceki yedekten devam ediyorsun.');
  if (kilitS) sor('Kaydın okunamadı', 'İlerleme dosyan bozulmuş; bozuk dosya ayrıca saklandı. Yedek dosyan varsa Ayarlar bölümündeki "Geri yükle" ile yükleyebilirsin. Sıfırdan başlarsan bu bilgisayarda yeni bir kayıt açılır.', 'Sıfırdan başla', 'Ayarlara git').then(e => { if (!kilitS) return; if (e) kilitAc(); else git('ayarlar'); });
  kilitSeridi();
}, 900);
const gunAd = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const gunOnce = n => { const d = new Date(); d.setDate(d.getDate() - n); return gunAd(d); };
const bugun = () => S.gun[gunAd()] || (S.gun[gunAd()] = { p: 0, d: 0, y: 0, l: 0 }); // puan, doğru, yanlış, ders
const topla = k => Object.values(S.gun).reduce((a, g) => a + (g[k] || 0), 0);
const ESIK = 10; // bir günün seriye sayılması için gereken puan
function seri() { let n = 0, i = (S.gun[gunAd()]?.p || 0) >= ESIK ? 0 : 1; while ((S.gun[gunOnce(i)]?.p || 0) >= ESIK) { n++; i++; } return n; }
function puan(n) { if (kilitS) { kilitSeridi(); setTimeout(kilitSor, 400); } const g = bugun(), once = g.p; g.p += n; if (once < S.hedef && g.p >= S.hedef) setTimeout(() => toast('🎯 Bugünkü hedefine ulaştın!'), 600); rozetBak(); save(); }

/* ---- rozetler: [kimlik, simge, ad, açıklama, koşul] ---- */
const bitti = lv => LES.filter(l => l.lv === lv).every(l => S.ders[l.id]);
const ROZET = [
  ['ilk', '🌱', 'İlk adım', 'İlk dersini bitir', () => Object.keys(S.ders).length >= 1], ['on', '🚶', 'Yola çıktın', '10 ders bitir', () => Object.keys(S.ders).length >= 10],
  ['elli', '🏃', 'Tempolu', '50 ders bitir', () => Object.keys(S.ders).length >= 50], ['yuz', '🚀', 'Yüz ders', '100 ders bitir', () => Object.keys(S.ders).length >= 100],
  ['seri3', '🔥', '3 gün üst üste', '3 günlük seri yap', () => seri() >= 3], ['seri7', '⚡', 'Bir hafta', '7 günlük seri yap', () => seri() >= 7], ['seri30', '🏔️', 'Bir ay', '30 günlük seri yap', () => seri() >= 30],
  ['tam', '💯', 'Hatasız', 'Bir ders testini yanlışsız bitir', () => Object.values(S.ders).some(d => d.p === 100)], ['dogru500', '🎯', 'Keskin göz', '500 doğru cevap ver', () => topla('d') >= 500],
  ['tekrar', '🧠', 'Hafıza ustası', '25 konuyu tekrar ederek öğren', () => Object.values(S.srs).filter(x => x.k >= 3).length >= 25],
  ['konus', '💬', 'Sohbet açıldı', '5 günlük konuşma tamamla', () => Object.keys(S.konus).length >= 5], ['oku', '📖', 'Kitap kurdu', '5 okuma veya dinleme bitir', () => Object.keys(S.oku).length >= 5], ['yaz', '✍️', 'Yazar', '3 yazma görevi tamamla', () => Object.values(S.yaz).filter(x => x.b).length >= 3],
  ...LV.map((l, i) => ['sv-' + l.id, ['🥉', '🥈', '🥇', '🏆', '👑'][i], l.ad + ' bitti', l.ad + ' seviye sınavını geç', () => !!S.sinav[l.id]?.g])
];
function rozetBak() { for (const r of ROZET) if (!S.rozet[r[0]] && r[4]()) { S.rozet[r[0]] = gunAd(); setTimeout(() => toast(`${r[1]} Yeni rozet: ${r[2]}`), 1600); } }

/* ---- öğrenme yolu ---- */
function siradaki() { const b = LES.findIndex(l => l.lv === S.basSeviye); return LES.slice(b).find(l => !S.ders[l.id]) || LES.find(l => !S.ders[l.id]) || null; }

/* ---- aralıklı tekrar: k = kutu, d = zamanı (ms) ---- */
const SRS = {
  yanlis(id) { if (id) S.srs[id] = { k: 0, d: Date.now() + ARALIK[0] * 864e5, y: (S.srs[id]?.y || 0) + 1 }; },
  dogru(id, ekle) { const x = S.srs[id]; if (!x) { if (ekle) S.srs[id] = { k: 1, d: Date.now() + 864e5, y: 0 }; return; } if (x.d > Date.now() && x.k > 0) return; x.k = Math.min(x.k + 1, ARALIK.length - 1); x.d = Date.now() + ARALIK[x.k] * 864e5; },
  zamani: () => Object.keys(S.srs).filter(id => S.srs[id].d <= Date.now() && soruVar(id)).sort((a, b) => S.srs[a].d - S.srs[b].d),
  hepsi: () => Object.keys(S.srs).filter(soruVar)
};
/* ---- soru nesneleri. tur: sec | dizim | dikte | dinlesec | konus | yazili ----
   sec      {q, o:[şık], a:doğru sıra, y:neden, ses?}
   dizim    {tr, en, ek:[fazla kelime], y?, yanlisCumle?}
   dikte    {en, tr}      dinlesec {en, o:[türkçe], a, y}      konus {en, tr}
   yazili   {q, cevap:[kabul edilenler], y}                                       */
function dersSorulari(l) {
  const r = l.q.map((q, i) => ({ tur: 'sec', id: `q:${l.id}:${i}`, ders: l.id, ...q }));
  if (l.x) r.push(duzelt(l));
  return r;
}
const temiz = s => s.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
const kelimeler = s => s.replace(/[“”"]/g, '').split(/\s+/).filter(Boolean);
function duzelt(l) { const r = kelimeler(l.x.r), w = kelimeler(temiz(l.x.w)); return { tur: 'dizim', id: 'x:' + l.id, ders: l.id, en: l.x.r, yanlisCumle: l.x.w, ek: [...new Set(w.filter(a => !r.some(b => b.toLowerCase() === a.toLowerCase())))].slice(0, 3), y: l.x.y }; }
const dizim = (l, i) => ({ tur: 'dizim', id: `d:${l.id}:${i}`, ders: l.id, en: l.o[i][0], tr: l.o[i][1], ek: [], y: plain(l.s[0]) });
const dikte = (l, i) => ({ tur: 'dikte', id: `k:${l.id}:${i}`, ders: l.id, en: l.o[i][0], tr: l.o[i][1] });
const konusS = (l, i) => ({ tur: 'konus', ders: l.id, en: l.o[i][0], tr: l.o[i][1] });
function dinlesec(l, i) { const [en, tr] = l.o[i], hav = [...new Set(LES.filter(x => x.lv === l.lv).flatMap(x => x.o.map(y => y[1])))].filter(x => x !== tr); const o = shuf([tr, ...pick(hav, 2)]); return { tur: 'dinlesec', id: `n:${l.id}:${i}`, ders: l.id, en, o, a: o.indexOf(tr), y: `Duyduğun cümle: ${en}` }; }
// "bagaj, bavul" ile "bavul" gibi: anlamlardan biri ortaksa iki şık da doğru olurdu
const anlamlar = s => fold(s).replace(/\([^)]*\)/g, '').split(/[,;/]/).map(x => x.trim()).filter(Boolean);
const anlamOrtak = (x, y) => { const a = anlamlar(x); return anlamlar(y).some(k => a.includes(k)); };
function kelimeSor(t, i, yon = Math.random() < .5) {
  const v = D.vocab[t], w = v?.w[i]; if (!w) return null; const [a, b] = yon ? [0, 1] : [1, 0];
  const ad = v.w.filter(z => z[b] !== w[b] && fold(z[0]) !== fold(w[0]) && !anlamOrtak(z[1], w[1]) && !v.w.some(y => y[a] === w[a] && y[b] === z[b]));
  const o = shuf([w[b], ...pick([...new Set(ad.map(z => z[b]))], 3)]);
  return { tur: 'sec', oDil: yon ? 'tr' : DIL.bcp, id: `v:${t}:${i}`, q: yon ? `"${w[0]}" ne demektir?` : `"${w[1]}" ${DIL.ek.de} nasıl söylenir?`, ses: yon ? w[0] : '', cevapSes: w[0], o, a: o.indexOf(w[b]), y: `${w[0]} = ${w[1]}${w[2] ? '. Örnek: ' + w[2] : ''}` };
}
// Fiil sorusunun etiketleri dilden gelir (DIL.fiilBicim.sutun[1], DIL.veya); yoksa nötr metin
const fiilSor = i => { const v = D.verbs[i], fb = DIL.fiilBicim || {}, ve = DIL.veya ? ` ${DIL.veya} ` : ' / ', q = typeof fb.soru === 'function' ? fb.soru(v) : fb.soru ? `${v[0]} (${v[3]}) fiilinin ${fb.soru} nedir?` : `${v[0]} (${v[3]}): ${fb.sutun?.[1] || '2. biçim'}?`; return v && { tur: 'yazili', id: 'f:' + i, q, cevap: v[1].split('/'), ses: v[0], oDil: DIL.bcp, cevapSes: `${v[0]}, ${v[1].replaceAll('/', ve)}, ${v[2].replaceAll('/', ve)}`, y: `${v[0]} – ${v[1]} – ${v[2]}` }; };
function soruBul(id) {
  const [t, a, b] = id.split(':'), l = L[a];
  if (t === 'v') return kelimeSor(+a, +b); if (t === 'f') return fiilSor(+a); if (!l) return null;
  if (t === 'q') return dersSorulari(l).find(x => x.id === id) || null; if (t === 'x') return l.x ? duzelt(l) : null;
  if (!l.o[+b]) return null; return { d: dizim, k: dikte, n: dinlesec }[t]?.(l, +b) || null;
}

// soruBul'un ucuz ön denetimi: menü her açılışta yüzlerce soru üretmesin
function soruVar(id) { const [t, a, b] = id.split(':'), l = L[a]; return !!(t === 'v' ? D.vocab[a]?.w[b] : t === 'f' ? D.verbs[a] : !l ? 0 : t === 'x' ? l.x : t === 'q' ? l.q[b] : 'dkn'.includes(t) && l.o[b]); }

/* ---- cevap karşılaştırma ---- */
const norm = s => s.toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^\p{L}\p{N}'\s]/gu, ' ').replace(/\s+/g, ' ').trim();
let esH; const esHarita = () => esH || (esH = new Map((DIL.esYazim || []).flatMap(c => c.map(w => [norm(w), norm(c[0])]))));
// Eşdeğer yazımları (colour/color) tek biçime, rakamları yazıya çevirir; birden çok okunuş olabilir
function esle(s) {
  let v = [s.split(' ').map(w => esHarita().get(w) || w).join(' ')];
  for (const [ana, ...diger] of DIL.esSira || []) { const a = norm(ana); for (const d of diger.map(norm)) v = v.map(x => (' ' + x + ' ').split(' ' + d + ' ').join(' ' + a + ' ').trim()); } // aynı anlamdaki öbür sıra
  if (typeof DIL.sayiOku === 'function' && /\d/.test(s)) v = v.flatMap(x => {
    let r = [''];
    for (const w of x.split(' ')) { let o = [w]; if (/^\d{1,9}$/.test(w)) try { o = [].concat(DIL.sayiOku(+w)).map(norm).filter(Boolean); if (!o.length) o = [w]; } catch { } r = r.flatMap(p => o.map(q => p ? p + ' ' + q : q)).slice(0, 8); }
    return r;
  });
  return v;
}
const acil = s => [...new Set(esle(norm(s)).flatMap(x => DIL.acilim(x)).map(x => x.replace(/\s+/g, ' ').trim()))];
const ayni = (a, b) => { const y = acil(b); return acil(a).some(x => y.includes(x)); };
// hedef kelimelerin hangileri söylendi/yazıldı: en uzun ortak alt dizi
function eslesme(hedef, soz) {
  const h = norm(hedef).split(' '), s = norm(soz).split(' '), n = h.length, m = s.length, T = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1));
  for (let i = n - 1; i >= 0; i--)for (let j = m - 1; j >= 0; j--)T[i][j] = h[i] === s[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  const r = h.map(w => ({ w, ok: false })); let i = 0, j = 0; while (i < n && j < m) if (h[i] === s[j]) { r[i].ok = true; i++; j++; } else if (T[i + 1][j] >= T[i][j + 1]) i++; else j++;
  return r;
}

/* ---- seslendirme ---- */
let ac, kaynak, sesNo = 0; const onbellek = new Map();
const ctx = () => { if (!ac) ac = new AudioContext(); if (ac.state === 'suspended') ac.resume(); return ac; };
function sus() { sesNo++; try { PLAT.ttsIptal?.(); } catch { } if (kaynak) { try { kaynak.stop(); } catch { } kaynak = null; } window.speechSynthesis?.cancel(); $$('.pl').forEach(e => e.classList.remove('pl')); }
async function sesUret(t, hiz) {
  const k = hiz.toFixed(2) + t; if (onbellek.has(k)) return onbellek.get(k);
  const r = await Promise.resolve().then(() => PLAT.tts(t, hiz, DIL.kod)).catch(() => null); if (!r?.samples?.length) return null;
  const b = ctx().createBuffer(1, r.samples.length, r.rate); b.copyToChannel(new Float32Array(r.samples), 0);
  onbellek.set(k, b); if (onbellek.size > 120) onbellek.delete(onbellek.keys().next().value); return b;
}
/* soyle(metin, {hiz, kisi:1 ince ses, el: vurgulanacak öğe}) -> bitince true; kesilirse false */
const sistemSesi = () => (window.speechSynthesis?.getVoices() || []).find(x => x.lang.toLowerCase().replace('_', '-').startsWith(DIL.bcp.toLowerCase()));
async function soyle(metin, { hiz = S.hiz, kisi = 0, el } = {}) {
  sus(); const no = sesNo, t = DIL.soyle(metin); if (!t) return true; el?.classList.add('pl');
  const bekle = setTimeout(() => el?.setAttribute('aria-busy', 'true'), 600), bit = () => { clearTimeout(bekle); el?.removeAttribute('aria-busy'); el?.classList.remove('pl'); };
  const perde = kisi ? 1.17 : 1, sis = S.sesTuru === 'sistem' ? sistemSesi() : null, b = sis ? null : await sesUret(t, hiz / perde);
  clearTimeout(bekle); el?.removeAttribute('aria-busy'); if (no !== sesNo) { bit(); return false; }
  if (b) return new Promise(r => { kaynak = ctx().createBufferSource(); const k = kaynak; k.buffer = b; k.playbackRate.value = perde; k.connect(ac.destination); k.onended = () => { bit(); r(no === sesNo); }; k.start(); });
  const v = sis || sistemSesi(); // dahili ses çalışmazsa sistem sesi denenir
  if (!v) { bit(); toast('Tarayıcında İngilizce ses bulunamadı. Chrome ya da Edge ile dene.'); return false; }
  return new Promise(r => { const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = hiz; u.onend = u.onerror = () => { bit(); r(no === sesNo); }; speechSynthesis.speak(u); });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) { e.preventDefault(); e.stopPropagation(); soyle(b.dataset.say, { el: b, hiz: +b.dataset.hiz || S.hiz, kisi: +b.dataset.kisi || 0 }); } });

/* ---- ses tanıma (Vosk, çevrimdışı) ---- */
let tanimaP; const yeterli = .6;
// Model yolu platformdan gelir: PLAT.asrModel(dil) -> {betik, model}
function tanimaHazirla() {
  return tanimaP || (tanimaP = (async () => {
    const y = await PLAT.asrModel?.(DIL.kod); if (!y?.model) throw new Error('Bu dil için konuşma modeli yok');
    if (!window.Vosk) await new Promise((r, x) => { const s = document.createElement('script'); s.src = y.betik; s.onload = r; s.onerror = x; document.head.append(s); });
    return Vosk.createModel(new URL(y.model, location.href).href, -1);
  })().catch(e => { tanimaP = null; throw e; }));
}
// dar: yalnız hedef ve rakipler (telaffuz çifti); yoksa hedefin kelimeleri ve sık kelimeler de eklenir
const dilbilgisi = (hedef, rakip = [], dar = false) => JSON.stringify(dar ? [...new Set([norm(hedef), ...rakip.map(norm)])].concat('[unk]') : [norm(hedef), ...rakip.map(norm), ...new Set([...norm(hedef).split(' '), ...DIL.dolgu.map(x => x.toLowerCase())]), '[unk]']);
/* Float32 parçalarını hedef cümleye göre puanlar -> {soz, kelime:[{w,ok}], puan 0-1, rakipDuyuldu, anlasilmadi}
   rakip: karışabilecek kelimeler (ship / sheep). {dar:true}: telaffuz çifti; yalnız hedef ve rakipler arasında seçilir */
async function degerlendir(hedef, parcalar, rate, rakip = [], { dar = false } = {}) {
  const m = await tanimaHazirla(), r = new m.KaldiRecognizer(rate, dilbilgisi(hedef, rakip, dar));
  const soz = await new Promise(res => { let t = '', son; const bit = () => res(t.trim()); r.on('result', x => { t += ' ' + (x.result.text || ''); clearTimeout(son); son = setTimeout(bit, 500); }); setTimeout(bit, 15000); parcalar.forEach(p => r.acceptWaveformFloat(p.slice(), rate)); r.acceptWaveformFloat(new Float32Array(rate / 2), rate); r.retrieveFinalResult(); });
  r.remove(); const k = eslesme(hedef, soz.replace(/\[unk\]/g, ' ')).map(x => D.oov.includes(x.w) ? { ...x, ok: true, atla: true } : x), say = k.filter(x => !x.atla);
  const duy = norm(soz.replace(/\[unk\]/g, ' ')), rakipDuyuldu = (rakip || []).find(x => norm(x) && (' ' + duy + ' ').includes(' ' + norm(x) + ' ') && !(' ' + duy + ' ').includes(' ' + norm(hedef) + ' ')) || null;
  let puan = say.length ? say.filter(x => x.ok).length / say.length : 1; if (dar) puan = rakipDuyuldu || !(' ' + duy + ' ').includes(' ' + norm(hedef) + ' ') ? 0 : 1;
  return { soz, kelime: k, puan, rakipDuyuldu, anlasilmadi: !duy };
}
/* kaydet({seviye}) -> {dur(), iptal(), bitti: Promise<{parcalar, rate, cal()}|null>} ; sessizlikte kendiliğinden biter.
   Mikrofon parçalarını PLAT.dinleyici verir (AudioWorklet; yoksa ScriptProcessor). */
async function eskiDinleyici(c, src, f, boy) { const n = c.createScriptProcessor(boy, 1, 1); n.onaudioprocess = e => f(e.inputBuffer.getChannelData(0).slice()); src.connect(n); n.connect(c.destination); return { tur: 'eski', kapat: () => { n.onaudioprocess = null; try { src.disconnect(n); } catch { } n.disconnect(); } }; }
async function kaydet({ seviye, enFazla = 12 } = {}) {
  sus(); const st = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } });
  const c = ctx(), src = c.createMediaStreamSource(st), P = []; let konustu = false, sessiz = 0, sure = 0, bitir, son = false, d = null;
  const cal = () => { sus(); const b = c.createBuffer(1, Math.max(1, P.reduce((a, p) => a + p.length, 0)), c.sampleRate); let o = 0; for (const p of P) { b.copyToChannel(p, 0, o); o += p.length; } kaynak = c.createBufferSource(); kaynak.buffer = b; kaynak.connect(c.destination); kaynak.start(); };
  const bitti = new Promise(r => bitir = r), kapat = v => { if (son) return; son = true; d?.kapat(); try { src.disconnect(); } catch { } st.getTracks().forEach(t => t.stop()); bitir(v ? { parcalar: P, rate: c.sampleRate, cal } : null); };
  const isle = p => { if (son) return; const g = Math.sqrt(p.reduce((a, x) => a + x * x, 0) / p.length), dt = p.length / c.sampleRate; P.push(p); sure += dt; seviye?.(Math.min(1, g * 8)); if (g > .015) { konustu = true; sessiz = 0; } else if (konustu) sessiz += dt; if (sessiz > 1.4 || sure > enFazla) kapat(true); };
  try { d = await (PLAT.dinleyici || eskiDinleyici)(c, src, isle, 4096); } catch (e) { kapat(false); throw e; }
  if (son) d.kapat(); return { dur: () => kapat(true), iptal: () => kapat(false), bitti, tur: d.tur };
}

/* ---- arayüz yardımcıları ve yönlendirme ---- */
let tt; function toast(m) { const t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200); }
function sor(baslik, metin, evet = 'Evet', hayir = 'Vazgeç') { return new Promise(r => { const d = document.createElement('dialog'); d.innerHTML = `<h2>${esc(baslik)}</h2><p style="margin-top:.6rem">${esc(metin)}</p><div class="row end"><button class="btn o" value="0">${esc(hayir)}</button><button class="btn" value="1">${esc(evet)}</button></div>`; document.body.append(d); d.addEventListener('click', e => { if (e.target.value !== undefined && e.target.tagName === 'BUTTON') d.close(e.target.value); }); d.addEventListener('close', () => { r(d.returnValue === '1'); d.remove(); }); d.showModal(); }); }
function gorunum() { const koyu = S.tema === 'dark' || (S.tema === 'auto' && matchMedia('(prefers-color-scheme:dark)').matches); document.documentElement.dataset.t = koyu ? 'dark' : 'light'; document.documentElement.dataset.f = S.yazi; PLAT.theme(S.tema); }
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', gorunum); gorunum();
/* EKRAN[ad] = (kok, arg) => çiz. tam: true ise menüsüz tam ekran. Ekrandan çıkarken temizle() çağrılır. */
const EKRAN = {}; let simdi = ['ana', undefined], temizle = null;
function duyur(m) { let d = $('#duyuru'); if (!d) { d = document.createElement('div'); d.id = 'duyuru'; d.setAttribute('aria-live', 'polite'); d.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap'; document.body.append(d); } d.textContent = ''; setTimeout(() => d.textContent = m, 60); }
function git(ad, arg) {
  const menuden = !!document.activeElement?.closest?.('nav'); sus(); if (temizle) { const t = temizle; temizle = null; t(); } simdi = [ad, arg];
  const e = EKRAN[ad] || EKRAN.ana, app = $('#app'); app.innerHTML = e.tam ? '<div class="full" tabindex="-1"></div>' : `${menu()}<main tabindex="-1"></main>`; const k = app.lastElementChild; k.scrollTop = 0; e(k, arg);
  // Yeni ekran duyurulur; odak içeriğe alınır (menüden gelindiyse menüde kalır)
  if (k.isConnected) { const h = k.querySelector('h1'); duyur(h?.textContent.trim() || document.title); if (!menuden && !k.contains(document.activeElement)) { k.style.outline = 'none'; k.focus({ preventScroll: true }); } }
}
