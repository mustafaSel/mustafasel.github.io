'use strict';
/* Ders görselleri. gorsel(v) -> HTML ; gorselBasla(kok) -> olayları ve canlandırmayı bağlar.
   Dile özel örnekler DIL.gorsel içindedir; çizimler her dil için ortaktır. */
const { gorsel, gorselBasla } = (() => {
  const G = DIL.gorsel || {}, az = matchMedia('(prefers-reduced-motion:reduce)');
  const L = `lang="${DIL.bcp}"`; // yabancı dildeki öğeler ekran okuyucuda doğru telaffuz edilsin
  const gec = i => `style="animation-delay:${(i * .07).toFixed(2)}s"`;
  const not = t => `<p class="vh">${t}</p>`;
  const dinle = (t, ad = t) => `<button class="en vs1" ${L} data-say="${esc(t)}" title="Dinle">${esc(ad)}</button>`;

  /* ---- hücre yabancı dilde mi? İçerikteki iki dilin kelimelerinden çıkarılır, böylece tablolar da seslenir ---- */
  let F, T;
  const parca = s => s.toLowerCase().replace(/’/g, "'").match(/\p{L}[\p{L}']*/gu) || [];
  function sozluk() {
    F = new Set(); T = new Set(); const f = s => parca(s).forEach(x => F.add(x)), t = s => parca(s).forEach(x => T.add(x));
    D.lessons.forEach(l => l.o.forEach(x => { f(x[0]); t(x[1]); }));
    D.vocab.forEach(v => v.w.forEach(x => { f(x[0]); t(x[1]); if (x[2]) f(x[2]); }));
    D.verbs.forEach(v => { f(v.slice(0, 3).join(' ')); t(v[3]); });
    D.talks.forEach(k => k.l.forEach(x => { f(x[1]); t(x[2]); }));
    D.reads.forEach(r => r.p.forEach(f));
    t('denir belirgin fiil fiiller genel gerekir'); // içerikte açıklama olarak geçen sözler
  }
  const bayraksiz = s => s.replace(/[\u{1F1E6}-\u{1F1FF}]/gu, '').trim();
  const sade = s => bayraksiz(s.replace(/\([^)]*\)/g, ' '));
  function puanla(s) { // >0 yabancı, <0 Türkçe, 0 belirsiz
    if (!F) sozluk(); s = sade(s);
    if (/^[-+‑−]|\bdenir$/.test(s) || /[çğışöüÇĞİŞÖÜ]/.test(s)) return -9;
    const w = parca(s); let n = 0, t = 0;
    for (const x of w) { const a = F.has(x), b = T.has(x); if (b && !a) t++; else if (a && !b) n++; }
    return t && n <= t ? -9 : n;
  }
  const okunur = s => (G.okunur || (x => x))(sade(s)).replace(/,?\s*\/\s*/g, ', ').replace(/ - /g, ', ').replace(/\s\d+$/, '');

  /* ---- basit türler ---- */
  const kart = v => `<div class="vk">${v.c.map((c, i) => `<button data-say="${esc(c[1])}" ${gec(i)}><span class="em" aria-hidden="true">${c[0]}</span><span class="e" ${L}>${esc(c[1])}</span>${c[2] !== c[3] ? `<span class="tr">${esc(c[2])}</span>` : ''}<small>[${esc(c[3])}]</small></button>`).join('')}</div>${not('Karta dokun, sesini dinle. Köşeli parantez okunuşu yaklaşık gösterir.')}`;

  function dizi(v) {
    if (!F) sozluk();
    const okunus = v.c.every(c => !parca(c[1]).some(x => T.has(x))), hepsi = v.c.map(c => c[0]).join(' ');
    const alt = s => s === '-' ? '<span class="mut">karşılığı yok</span>' : okunus ? `[${esc(s)}]` : esc(s);
    return `<div class="dz">${v.c.map((c, i) => `<div style="animation-delay:${i * .25}s"><button class="e" ${L} data-say="${esc(c[0])}" title="Dinle">${esc(c[0])}</button><i></i><span class="t">${alt(c[1])}</span></div>`).join('')}</div>` +
      (okunus ? not('Üstte yazılışı, altta kelimeler bağlanınca duyulan ses var.')
        : `<div class="va"><button class="btn s sl" data-say="${esc(hepsi)}">${ic('volume-2')} Bütününü dinle</button></div>${not(`Soldan sağa ${DIL.ad} sırası. Altındaki Türkçe parça parça karşılığıdır; Türkçede sıra farklı olabilir.`)}`);
  }

  function tablo(v) {
    const [b, ...r] = v.c, sut = b.map((h, i) => { // sütun hangi dilde? Yanlış örnek sütunu seslendirilmez
      if (/yanlış/i.test(h)) return -1; const p = r.map(x => x[i]).filter(x => parca(x).length).map(puanla), t = p.reduce((a, x) => a + Math.sign(x), 0); return t || (p.some(x => x < 0) ? -1 : 1);
    });
    const hucre = (s, i) => {
      const p = puanla(s), ad = bayraksiz(s), k = ad.split(': '), yanlis = /yanlış/i.test(b[i]);
      if (yanlis || !parca(s).length || s.includes('+')) return esc(ad);
      if (k.length === 2 && k.some(x => puanla(x) < 0)) { const y = k.findIndex(x => puanla(x) > 0); if (y >= 0) return k.map((x, j) => j === y ? dinle(okunur(x), x) : esc(x)).join(': '); }
      if (p > 0 || (p === 0 && sut[i] > 0)) return dinle(okunur(s), ad);
      return esc(ad);
    };
    return `<div class="vtk"><table class="vt"><thead><tr>${b.map(x => `<th scope="col">${esc(bayraksiz(x))}</th>`).join('')}</tr></thead><tbody>${r.map((x, i) => `<tr ${gec(i)}>${x.map((y, j) => `<td>${hucre(y, j)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  const olcek = v => `<div class="ol">${v.c.map((c, i) => `<div>${dinle(okunur(c[0]), c[0])}<small>${esc(c[2])}</small></div><div class="b" aria-hidden="true"><i style="width:${Math.max(1.5, Math.min(100, c[1]))}%;animation-delay:${i * .12}s"></i></div>`).join('')}</div>${not('Çubuk uzadıkça anlam güçlenir. Uzunluklar yaklaşıktır.')}`;

  /* ---- vurgu ---- */
  function vurgu(v) {
    if (!F) sozluk();
    const kelime = s => s.replace(/\./g, '').toLowerCase(), say = {};
    v.c.forEach(c => { const k = kelime(c[0]); say[k] = (say[k] || 0) + 1; });
    let cumleVar = false;
    const h = v.c.map((c, i) => {
      const p = c[0].split('.'), w = kelime(c[0]), cumle = p.length > 2 && !F.has(w) && p.every(x => F.has(x.toLowerCase())); cumleVar ||= cumle;
      const tr = sade(c[1]).split(',')[0], fiil = !cumle && /m[ea]k$/.test(tr), y = x => cumle && G.yaz ? G.yaz(x.toLowerCase()) : x.toLowerCase(); // G.yaz: dilin büyük harf kuralı (İngilizcede I)
      const oku = cumle ? p.map(y).join(' ') + '.' : fiil && G.fiilOku ? G.fiilOku(w) : say[w] > 1 && G.isimOku ? G.isimOku(w) : w;
      const g = p.map(x => /\p{L}/u.test(x) && x === x.toUpperCase());
      return `<button data-say="${esc(oku)}" ${gec(i)}><span class="h" ${L}>${p.map((x, j) => `<span class="${g[j] ? 'k' : ''}"><i></i>${esc(g[j] ? x.toUpperCase() : y(x))}</span>`).join('')}</span><b ${L}>${esc(cumle ? p.map(y).join(' ') : w)}</b><small>${esc(c[1])}</small></button>`;
    }).join('');
    return `<div class="vs">${h}</div>${not(cumleVar ? 'Büyük daire: güçlü söylenen kelime. Uygulamanın sesi cümle vurgusunu tam yansıtmayabilir; büyük daireye gelince sen daha güçlü söyle.' : 'Büyük daire: daha güçlü, daha uzun söylenen hece. Karta dokun ve dinle.')}`;
  }

  /* ---- saat ---- */
  const SA = 'on iki,bir,iki,üç,dört,beş,altı,yedi,sekiz,dokuz,on,on bir'.split(','), SI = 'on ikiyi,biri,ikiyi,üçü,dördü,beşi,altıyı,yediyi,sekizi,dokuzu,onu,on biri'.split(','), SE = 'on ikiye,bire,ikiye,üçe,dörde,beşe,altıya,yediye,sekize,dokuza,ona,on bire'.split(',');
  const ON = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli'], BIR = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
  const dk = n => n === 15 ? 'çeyrek' : `${ON[n / 10 | 0]} ${BIR[n % 10]}`.trim();
  const saatTr = (h, m) => { h %= 12; return !m ? `saat ${SA[h]}` : m === 30 ? (h ? `${SA[h]} buçuk` : 'yarım') : m < 30 ? `${SI[h]} ${dk(m)} geçiyor` : `${SE[(h + 1) % 12]} ${dk(60 - m)} var`; };
  function saat(v) {
    const nk = (a, r) => [60 + r * Math.sin(a * Math.PI / 180), 60 - r * Math.cos(a * Math.PI / 180)], n = (a, r) => nk(a, r).map(x => x.toFixed(1)).join(' ');
    const kadran = Array.from({ length: 12 }, (_, k) => { const [x, y] = nk(k * 30, 43); return `<path class="ct" d="M${n(k * 30, 55)}L${n(k * 30, k % 3 ? 52 : 50)}"/><text x="${x.toFixed(1)}" y="${(y + 3.6).toFixed(1)}">${k || 12}</text>`; }).join('');
    return `<div class="clk">${v.c.map(([s, ad], i) => {
      const [h, m] = s.split(':').map(Number), a = m * 6, b = (h % 12) * 30 + m / 2, gecti = m <= 30;
      const dilim = m ? `<path class="${gecti ? 'gc' : 'vr'}" d="M60 60L${n(gecti ? 0 : a, 35)}A35 35 0 0 1 ${n(gecti ? a : 0, 35)}Z"/>` : '';
      return `<button data-say="${esc(ad)}" ${gec(i)}><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="kd" cx="60" cy="60" r="56"/>${dilim}${kadran}<path class="akr" style="transform:rotate(${b}deg);--d:${b - 90}deg" d="M60 65V37"/><path class="ylk" style="transform:rotate(${a}deg);--d:${a - 180}deg" d="M60 67V26"/><circle class="mr" cx="60" cy="60" r="3.6"/></svg><span class="e" ${L}>${esc(ad)}</span><small>${s} · ${saatTr(h, m)}</small></button>`;
    }).join('')}</div><div class="lej"><span><i class="gc"></i>saati geçen dakikalar</span><span><i class="vr"></i>sonraki saate kalan dakikalar</span></div>${not('Kısa kalın kol saati, uzun ince kol dakikayı gösterir. Saate dokun ve dinle.')}`;
  }

  /* ---- yer: iki katmanlı sahne; kedi kutunun arkasında ya da önünde çizilir. [x, taban y, ölçek, katman] ---- */
  const YER = { ic: [200, 176, 1, 1], ust: [200, 88, 1, 1], alt: [200, 246, .96, 1], yan: [318, 246, 1, 1], arka: [274, 216, 1, 0], on: [184, 290, 1.3, 1], ara: [320, 246, 1, 1] };
  const kedi = '<ellipse class="glg" cx="0" cy="0" rx="26" ry="4"/><path class="kd2" d="M19 -6C34 -6 36 -22 28 -30" fill="none"/><path class="kd1" d="M-19 0C-22 -20 -13 -32 0 -32S22 -20 19 0Z"/><path class="kd1" d="M-19 -58L-15 -40H15L19 -58L7 -51H-7Z"/><ellipse class="kd1" cx="0" cy="-39" rx="19" ry="15"/><path class="kd3" d="M-9 0C-9 -14 9 -14 9 0Z"/><circle class="gz" cx="-7" cy="-41" r="2.4"/><circle class="gz" cx="7" cy="-41" r="2.4"/><path class="by" d="M-2.5 -35H2.5L0 -32.5ZM0 -32.5C-1 -29.5 -5 -29.5 -6 -31.5M0 -32.5C1 -29.5 5 -29.5 6 -31.5M-12 -36L-24 -38M-12 -33L-24 -32M12 -36L24 -38M12 -33L24 -32"/>';
  const kutu = x => `<g transform="translate(${x} 0)"><ellipse class="glg" cx="0" cy="246" rx="78" ry="6"/><path class="ay" d="M-62 180V246M62 180V246"/><rect class="kt" x="-72" y="88" width="144" height="96" rx="6"/><rect class="ktc" x="-62" y="98" width="124" height="78" rx="3"/></g>`;
  function yer(v) {
    const Y = G.yer || {}, c = v.c.filter(x => Y[x]); if (!c.length) return '';
    return `<div class="yer" data-p="${Y[c[0]][0]}"><svg class="d" viewBox="0 18 560 286" role="img" aria-label="Kutu ve kedi sahnesi"><rect class="zm" y="196" width="560" height="108" rx="14"/><g class="kdi">${kedi}</g>${kutu(200)}<g class="kt2">${kutu(440)}</g><g class="kdi">${kedi}</g></svg><p class="yc" aria-live="polite"></p><div class="yd">${c.map(x => `<button data-yer="${esc(x)}" ${L} data-say="${esc(Y[x][1])}" aria-pressed="false">${esc(x)}</button>`).join('')}</div></div>${not('Bir kelimeye dokun; kedi oraya gitsin ve cümleyi dinle.')}`;
  }
  function yerGoster(k, ad) {
    const y = G.yer[ad], [x, t, o, on] = YER[y[0]], e = $('.yer', k); e.dataset.p = y[0];
    $$('.kdi', e).forEach((g, i) => { g.style.transform = `translate(${x}px,${t}px) scale(${o})`; g.style.opacity = i === on ? 1 : 0; });
    $('.yc', e).innerHTML = `<b ${L}>${esc(y[1]).replace(` ${ad} `, ` <mark>${ad}</mark> `)}</b><span>${esc(y[2])}</span>`;
    $$('[data-yer]', e).forEach(b => { const s = b.dataset.yer === ad; b.classList.toggle('on', s); b.setAttribute('aria-pressed', s); });
  }

  /* ---- ağız: yandan kesit (yüz sola bakar) ve önden dudak ---- */
  const AGIZ = { // d: dil gövdesi (altta kök, solda uç), l: üst ve alt dudak elipsleri, h: hava yolu, u: havanın çıktığı nokta
    th: { d: 'M134 220C130 188 98 164 86 142C81 130 72 121 57 119.5C51 119 51 112.5 57 112.5C76 112 92 115 110 112C140 107 170 122 178 160L182 220Z', l: [54, 101, 10, 9, 55, 130, 10, 9], h: 'M160 102C124 98 100 103 80 109L48 110H18', u: [18, 110], y: 102 },
    w: { d: 'M134 220C130 190 100 164 86 146C80 136 84 126 94 126C110 126 122 120 134 107C146 95 164 94 173 104C184 118 183 150 184 220Z', l: [47, 105.5, 17, 9, 48, 126.5, 17, 9], h: 'M150 92C124 90 100 104 74 116H18', u: [18, 116] },
    v: { d: 'M134 220C130 190 100 164 85 146C77 135 79 125 89 124C108 121 124 117 142 117C166 118 178 138 180 162L183 220Z', l: [53, 97, 10, 8, 63, 119, 11, 8], h: 'M160 106C124 98 100 104 80 112L44 109H18', u: [18, 109], y: 108 },
    ii: { d: 'M134 220C130 190 98 164 83 144C75 133 77 124 83 117C90 105 102 93 118 89C140 85 162 104 171 134C176 152 178 180 180 220Z', l: [57, 101, 8, 8, 58, 129, 8, 8], h: 'M178 112C164 88 148 80 122 81C100 86 88 102 74 115H18', u: [18, 115] },
    i: { d: 'M134 220C130 190 98 164 83 146C75 134 77 125 85 120C98 112 114 104 132 102C154 101 170 120 175 144C178 162 180 190 181 220Z', l: [54, 101, 10, 8.5, 55, 128, 10, 8.5], h: 'M180 112C166 94 148 88 124 91C102 96 88 106 74 115H18', u: [18, 115] }
  };
  const elips = l => `<ellipse class="dd" cx="${l[0]}" cy="${l[1]}" rx="${l[2]}" ry="${l[3]}"/>`;
  function kesit(k, ses) {
    const a = AGIZ[k], [ux, uy] = a.u;
    return `<svg class="agz" viewBox="0 0 240 224" role="img" aria-label="Ağzın yandan kesiti"><path class="ten" d="M88 0C82 22 78 34 68 48L43 72C38 80 46 87 58 86L62 98V138C56 146 54 154 58 164C64 178 84 178 100 182C116 188 122 200 122 224H240V0Z"/><path class="brn" d="M66 74C92 54 150 54 196 84L190 87C174 80 160 74 140 72C112 68 92 76 80 82Z"/><path class="bos" d="M58 111H74V104C78 100 84 100 90 94C104 80 140 75 164 83C176 87 186 91 198 88V224H134C130 190 104 164 84 150L72 134V121H58Z"/><path class="dl" d="${a.d}"/><path class="ds" d="M64 94H75V${a.y || 104}q-5.5 7 -11 0Z"/><path class="ds" d="M65 137H76V125C76 119.5 66 119.5 65 125Z"/>${elips(a.l)}${elips(a.l.slice(4))}<path class="hv" d="${a.h}"/><path class="hvu" d="M${ux + 2} ${uy - 6}l-9 6l9 6"/>${ses ? '<path class="tit" d="M202 172q6 -7 12 0t12 0M202 183q6 -7 12 0t12 0M202 194q6 -7 12 0t12 0"/>' : '<path class="tity" d="M202 186H226"/>'}<text class="et" x="142" y="160">dil</text></svg>`;
  }
  const dis = (x, y, n, w, h) => Array.from({ length: n }, (_, i) => `<rect class="ds" x="${(x + i * w).toFixed(1)}" y="${y}" width="${(w - .8).toFixed(1)}" height="${h}" rx="2.5"/>`).join('');
  const ONDEN = {
    th: `<path class="dd" d="M22 50C44 26 66 20 80 28C94 20 116 26 138 50C118 88 42 88 22 50Z"/><path class="bos" d="M34 50C54 34 106 34 126 50C108 72 52 72 34 50Z"/>${dis(53, 38, 5, 11, 12)}${dis(56, 58, 5, 9.7, 7)}<path class="dl" d="M58 53C62 47 98 47 102 53C102 64 58 64 58 53Z"/>`,
    w: '<path class="dd" d="M46 55C46 34 64 24 74 26Q80 28 86 26C96 24 114 34 114 55C114 76 98 86 80 86S46 76 46 55Z"/><ellipse class="bos" cx="80" cy="56" rx="13" ry="11"/><path class="kr" d="M58 42L66 48M102 42L94 48M58 71L66 65M102 71L94 65M80 36V41M80 77V71"/>',
    v: `<path class="dd" d="M24 46C46 24 66 20 80 27C94 20 114 24 136 46C112 38 48 38 24 46Z"/><path class="bos" d="M28 46C52 37 108 37 132 46L122 58H38Z"/>${dis(47, 41, 6, 11, 17)}<path class="dd" d="M26 48C44 60 116 60 134 48C122 82 38 82 26 48Z"/>`,
    ii: `<path class="dd" d="M8 46C40 28 66 28 80 34C94 28 120 28 152 46C124 78 36 78 8 46Z"/><path class="bos" d="M22 47C52 38 108 38 138 47C112 64 48 64 22 47Z"/>${dis(41, 42, 7, 11.2, 8)}${dis(48, 53, 6, 10.8, 5)}`,
    i: `<path class="dd" d="M28 50C46 28 68 24 80 31C92 24 114 28 132 50C114 82 46 82 28 50Z"/><path class="bos" d="M40 51C58 39 102 39 120 51C102 68 58 68 40 51Z"/>${dis(54, 43, 5, 10.5, 7)}`
  };
  function agiz(v) {
    const p = G.agiz?.[v.k]; if (!p) return '';
    return `<div class="ag">${p.map((x, i) => `<section ${gec(i * 3)}><h3>${esc(x[0])}<small class="${x[2] ? 'v' : ''}">${x[2] ? 'boğaz titrer' : 'boğaz titremez'}</small></h3><div class="ags">${kesit(x[1], x[2])}<figure><svg class="agz" viewBox="0 0 160 104" role="img" aria-label="Dudakların önden görünüşü">${ONDEN[x[1]]}</svg><figcaption>önden</figcaption></figure></div><p>${esc(x[3])}</p><div class="agk">${x[4].map(w => `<button class="btn s sl" data-say="${esc(w)}" ${L}>${ic('volume-2')} ${esc(w)}</button>`).join('')}</div></section>`).join('')}</div>${not('Yandan kesitte yüz sola bakar. Kesik çizgi havanın yolunu gösterir. Aynaya bakarak dene.')}`;
  }

  /* ---- dönüşüm ---- */
  const bol = s => s.split(/\s+/), oz = s => s.toLowerCase().replace(/[^\p{L}\p{N}']/gu, '').replace(/^'|'$/g, '');
  function esle(a, b) { // b'nin her kelimesi için {i: a'daki yeri, d: '' | 'yr' yer değiştirdi | 'nw' yeni}
    const h = a.map(oz), s = b.map(oz), n = h.length, m = s.length, K = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) K[i][j] = h[i] === s[j] ? K[i + 1][j + 1] + 1 : Math.max(K[i + 1][j], K[i][j + 1]);
    const r = s.map(() => null), kul = new Set(); let i = 0, j = 0;
    while (i < n && j < m) if (h[i] === s[j]) { r[j] = { i, d: '' }; kul.add(i++); j++; } else if (K[i][j + 1] >= K[i + 1][j]) j++; else i++;
    return r.map((x, q) => { if (x) return x; const k = h.findIndex((w, y) => w === s[q] && !kul.has(y)); if (k < 0) return { i: -1, d: 'nw' }; kul.add(k); return { i: k, d: 'yr' }; });
  }
  const ikinci = (a, b) => { const e = esle(a, b); return b.map((w, j) => `<span class="${e[j].d}" data-i="${e[j].i}">${esc(w)}</span>`).join(''); };
  function donusum(v) {
    const a = bol(v.c[0]), b = bol(v.c[1]), e = esle(a, b), cik = a.filter((w, i) => !e.some(x => x.i === i)), var_ = d => e.some(x => x.d === d);
    return `<div class="dn" data-a="${esc(v.c[0])}" data-b="${esc(v.c[1])}"><p class="dna"><small>Önce</small>${dinle(v.c[0])}</p><div class="mv" ${L}>${ikinci(a, b)}</div><div class="lej">${var_('nw') ? '<span><i class="nw"></i>yeni ya da değişen</span>' : ''}${var_('yr') ? '<span><i class="yr"></i>yer değiştiren</span>' : ''}${cik.length ? `<span>çıkan: <s>${esc(cik.map(x => x.replace(/[.,?!"“”]/g, '')).join(', '))}</s></span>` : ''}</div><div class="va"><button class="btn s sl" data-say="${esc(v.c[1])}">${ic('volume-2')} Yeni cümleyi dinle</button><button class="btn o sl" data-oyna>${ic('rotate-ccw')} Yeniden oynat</button></div></div>`;
  }
  function donusumOyna(e) {
    const mv = $('.mv', e), a = bol(e.dataset.a), b = bol(e.dataset.b), son = ikinci(a, b);
    clearTimeout(e._t); mv.style.minHeight = ''; mv.innerHTML = son; if (az.matches) return;
    const H = mv.offsetHeight; mv.innerHTML = a.map((w, i) => `<span data-i="${i}">${esc(w)}</span>`).join(''); mv.style.minHeight = Math.max(H, mv.offsetHeight) + 'px';
    e._t = setTimeout(() => {
      if (!e.isConnected) return;
      const k = mv.getBoundingClientRect(), eski = $$('span', mv).map(x => { const r = x.getBoundingClientRect(); return { l: r.left - k.left, t: r.top - k.top, x }; });
      mv.innerHTML = son; const yeni = $$('span', mv), kalan = new Set(yeni.map(x => +x.dataset.i));
      eski.forEach((o, i) => { // çıkan kelimeler aşağı düşüp kaybolur
        if (kalan.has(i)) return; const g = o.x; g.style.cssText = `position:absolute;left:${o.l}px;top:${o.t}px`; g.setAttribute('aria-hidden', 'true'); mv.append(g);
        g.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(26px) scale(.8)' }], { duration: 500, fill: 'forwards' }).onfinish = () => g.remove();
      });
      yeni.forEach(x => {
        const i = +x.dataset.i; if (i < 0) { x.animate([{ opacity: 0, transform: 'translateY(-18px) scale(.8)' }, { opacity: 0, transform: 'translateY(-18px) scale(.8)', offset: .5 }, { opacity: 1, transform: 'none' }], { duration: 1100, easing: 'ease-out' }); return; }
        const r = x.getBoundingClientRect(), dx = eski[i].l - (r.left - k.left), dy = eski[i].t - (r.top - k.top);
        x.animate([{ transform: `translate(${dx}px,${dy}px)` }, ...(x.className === 'yr' ? [{ transform: `translate(${dx / 2}px,${dy / 2 - 34}px)` }] : []), { transform: 'none' }], { duration: 850, easing: 'ease-in-out' });
      });
    }, 1300);
  }

  /* ---- zaman çizgisi: "şimdi" x=340, eksen y=118 ---- */
  const N = 340, Y0 = 118, z = s => `style="animation-delay:${s}s"`;
  const nokta = (x, s = 0, c = '') => `<circle class="zn ${c}" cx="${x}" cy="${Y0}" r="10" ${z(s)}/>`;
  const tik = (x, s) => `<path class="zt" d="M${x - 4.5} ${Y0}l3.2 3.6l6 -7" ${z(s)}/>`;
  const yazi = (x, y, t, s = 0, c = '') => `<text class="zy ${c}" x="${x}" y="${y}" ${z(s)}>${t}</text>`;
  const cubuk = (a, b, s = 0) => `<path class="zc" pathLength="1" d="M${a} ${Y0}H${b}" ${z(s)}/>`;
  const dalga = (a, b, s = 0) => { const n = Math.round((b - a) / 10), w = (b - a) / n; let d = `M${a} ${Y0}`; for (let i = 0; i < n; i++) d += `q${(w / 2).toFixed(2)} ${i % 2 ? 13 : -13} ${w.toFixed(2)} 0`; return `<path class="zd" pathLength="1" d="${d}" ${z(s)}/>`; };
  const yay = (a, b, h, s = 0) => { const y = Y0 - 15, m = (a + b) / 2, k = y - h * 2, l = Math.hypot(b - m, y - k), u = (b - m) / l, w = (y - k) / l, f = x => x.toFixed(1); return `<g class="zo" ${z(s)}><path d="M${a} ${y}Q${m} ${k} ${b} ${y}"/><path d="M${f(b - 9 * u + 5 * w)} ${f(y - 9 * w - 5 * u)}L${b} ${y}L${f(b - 9 * u - 5 * w)} ${f(y - 9 * w + 5 * u)}"/></g>`; };
  const bayrak = (x, t, s = 0) => `<path class="zb" d="M${x} ${Y0 + 14}V62" ${z(s)}/>${yazi(x, 52, t, s, 'a')}`;
  const sira = (n, x, s) => `<g class="zp" ${z(s)}><circle cx="${x}" cy="${Y0}" r="13" class="zs${n}"/><text x="${x}" y="${Y0 + 5}">${n}</text></g>`;
  const devam = b => `<path class="zdv" d="M${N + 8} ${Y0}H${b}"/>`;
  const ZAMAN = {
    genis: () => [70, 124, 178, 232, 286, 340, 394, 448, 502, 556].map((x, i) => nokta(x, i * .15)).join('') + yazi(313, 62, 'tekrar tekrar: dün, bugün, yarın', .3),
    simdi: () => dalga(270, 410, .2) + yazi(N, 62, 'tam şu anda sürüyor', .8) + `<circle class="zpu" cx="${N}" cy="${Y0}" r="12"/>`,
    gecmis: () => nokta(180, .3) + tik(180, .7) + yazi(180, 84, 'oldu ve bitti', .7),
    'gecmis-once': () => yay(N, 250, 14, .3) + yay(250, 160, 14, 1) + nokta(250, .8, 'b') + nokta(160, 1.5) + yazi(298, 72, '1 gün geri', .5) + yazi(202, 72, '2 gün geri', 1.2),
    gelecek: () => nokta(N, .2, 's') + yazi(N, 54, 'karar ya da tahmin: şu an', .2, 'a') + yay(N, 500, 16, .6) + nokta(500, 1.2, 'b') + yazi(524, 86, 'iş burada', 1.3),
    'gelecek-plan': () => nokta(210, .2, 's') + yazi(180, 86, 'karar verildi', .2, 'a') + yay(210, 500, 26, .6) + nokta(500, 1.2, 'b') + yazi(530, 86, 'iş burada', 1.3),
    perfect: () => nokta(150, .2, 'b') + `<text class="zy q" x="150" y="${Y0 + 5}">?</text>` + yazi(110, 86, 'bir ara oldu', .4) + yay(150, N, 20, .7) + yazi(262, 54, 'etkisi, deneyimi bugün bende', 1.1, 'a'),
    'perfect-sure': () => cubuk(140, N, .3) + nokta(140, .1) + yazi(140, 86, 'başladı', .1) + yazi(240, 86, 'geçen süre', .8) + yazi(N + 20, 62, 'hâlâ sürüyor', 1.2, 'a') + devam(420),
    'perfect-devam': () => dalga(140, N, .3) + nokta(140, .1) + yazi(140, 86, 'başladı', .1) + yazi(240, 86, 'uğraşma süresi', .8) + yazi(N + 20, 62, 'hâlâ sürüyor ya da yeni bitti', 1.2, 'a') + devam(404),
    'gecmis-devam': () => dalga(80, 280, .2) + yazi(112, 86, 'uzun iş', .5) + `<path class="zi" d="M190 64V100M183 92L190 101L197 92" ${z(1.1)}/>` + nokta(190, 1.3, 's') + yazi(190, 54, 'kısa olay', 1.1, 'a'),
    used: () => [70, 115, 160, 205, 250].map((x, i) => nokta(x, i * .15)).join('') + yazi(160, 86, 'eskiden hep', .5) + `<path class="zx" d="M291 ${Y0 - 9}l18 18M309 ${Y0 - 9}l-18 18" ${z(1)}/>` + [N, 390, 440, 490].map(x => nokta(x, 1.1, 'y')).join('') + yazi(415, 86, 'artık yok', 1.2, 'n'),
    'gecmis-perfect': () => sira(1, 120, .2) + yazi(120, 86, 'önce bu', .2) + sira(2, 250, 1.1) + yazi(250, 86, 'sonra bu', 1.1, 'a'),
    'gecmis-perfect-devam': () => dalga(90, 246, .2) + nokta(90, .1) + yazi(90, 86, 'başladı', .1) + yazi(170, 86, 'süren iş', .7) + bayrak(250, 'geçmişteki an', 1.1),
    'gelecek-perfect': () => devam(436) + nokta(448, .5) + tik(448, .9) + yazi(448, 86, 'bitmiş olacak', .9) + bayrak(545, 'o nokta', .2)
  };
  function zaman(v) {
    const o = G.zaman?.[v.k];
    return `<svg class="d" viewBox="0 32 620 142" role="img" aria-label="Zaman çizgisi: ${esc(v.y)}"><path class="za" d="M24 ${Y0}H594M586 ${Y0 - 7}L596 ${Y0}L586 ${Y0 + 7}"/><path class="zsm" d="M${N} ${Y0 - 24}V${Y0 + 24}"/><text class="zl" x="170" y="164">GEÇMİŞ</text><text class="zl s" x="${N}" y="164">ŞİMDİ</text><text class="zl" x="500" y="164">GELECEK</text>${(ZAMAN[v.k] || (() => ''))()}</svg><p class="zac">${esc(v.y)}</p>${o ? `<div class="zor">${dinle(o[0])}<span>${esc(o[1])}</span></div>` : ''}`;
  }

  const TUR = { kart, dizi, tablo, olcek, yer, saat, agiz, donusum, vurgu, zaman };
  return {
    gorsel: v => v && TUR[v.t] ? `<div class="vis" data-g="${v.t}">${TUR[v.t](v)}</div>` : '',
    gorselBasla(kok) {
      for (const e of [...(kok.matches?.('.vis') ? [kok] : []), ...$$('.vis', kok)]) {
        if (e._bagli) continue; e._bagli = true;
        if (e.dataset.g === 'donusum') { const d = $('.dn', e); $('[data-oyna]', d).onclick = () => donusumOyna(d); donusumOyna(d); }
        if (e.dataset.g === 'yer') { const b = $$('[data-yer]', e); b.forEach(x => x.addEventListener('click', () => yerGoster(e, x.dataset.yer))); if (b[0]) yerGoster(e, b[0].dataset.yer); }
      }
    }
  };
})();
