// İngilizceye özel her şey burada. Yeni bir dil eklemek = content/<dil>/, dil/<dil>.js ve bu dosyanın karşılığı.
window.DIL = {
  kod: 'en', ad: 'İngilizce', ek: { i: 'İngilizceyi', de: 'İngilizcede', ye: 'İngilizceye', den: 'İngilizceden', ce: 'İngilizce', si: 'İngilizcesi', nin: 'İngilizcenin' }, bcp: 'en',
  harfler: "a-zé'", // dilin bütün harfleri (şık dilini sezmek için)
  // Seslendirmeden önce metni okunabilir hâle getirir: işaretler, Türkçe notlar, ek gösterimleri (un-, -ness), a/an gibi seçenekler
  // soyleHazirla: gösterim temizliği (Türkçe harf dönüşümünden önce; icerik.js bu aşamada denetler). soyle: motorun okuyacağı son metin
  soyleHazirla: t => {
    const trK = /[çğıöşüâîûÇĞÖŞÜ]|\b(isim|fiil|yalın|hal|özne|nesne|kişi|ya|da|ve|veya|cümle|sayı|yer|zaman|sıfat|zarf|edat|ben|sen|o|biz|siz|onlar|erkek|evet|bir|iki|anne|baba|şey|yani)\b/i;
    t = t.replace(/[“”"]/g, '').replace(/\/[^\/\s]*[ɪʃʊəæɒʌθðŋːˈɜɔ][^\/\s]*\//g, ' ') // IPA gösterimi okunmaz
      .replace(/\(([^)]*)\)/g, (m, x) => trK.test(x) || /^[+−-]$/.test(x.trim()) ? ' ' : m); // (+), (eşya, hayvan) gibi notlar
    if (/\s=\s/.test(t)) t = t.split(/\s=\s/).filter(x => !trK.test(x)).join('. ') || ''; // fabric = kumaş
    if (/\+/.test(t)) t = t.split(/\s*\+\s*/).filter(x => !trK.test(x)).join(', '); // had + üçüncü hâl
    t = t.replace(/[↗↘→]/g, ', ').replace(/\s*(\.\.\.|…|___+)\s*/g, ' ')
      .replace(/(^|[\s(\/,])[-–](?=\p{L})/gu, '$1').replace(/(\p{L})[-–](?=$|[\s),\/])/gu, '$1') // un-, -ness, -spect-
      .replace(/\s+[-–—−]\s+/g, ', ').replace(/^[-–—−\s]+$/, '')
      .replace(/([.!?])\s*\/\s*/g, '$1 ').replace(/\s*\/\s*/g, ', or ') // a/an -> a, or an
      .replace(/\s+([,.])/g, '$1').replace(/\s+/g, ' ').replace(/^[\s,.]+|[\s,]+$/g, '').trim();
    return t;
  },
  // Türkçe harfli özel adlar (okunuşu aşağıda İngilizce sese çevrilir)
  adlar: ['Ayşe', 'Uludağ', 'Yılmaz', 'Türkiye', 'İzmir', 'Muğla', 'Kadıköy', 'Şule', 'Gül', 'Ömer', 'Özlem', 'Çelik', 'Öztürk', 'Ağrı', 'Kaş', 'Göreme', 'Düzce', 'Şahin', 'Işık', 'Büşra', 'Güneş', 'Çınar', 'Doğan', 'Gökhan'],
  soyle: t => {
    t = DIL.soyleHazirla(t);
    const tek = { live: 'liv', a: 'eigh.', read: 'reed', lead: 'leed', wind: 'winned', close: 'cloze' };
    if (/^[A-Za-z]$/.test(t)) return { A: 'eigh.', I: 'eye.' }[t.toUpperCase()] || t.toUpperCase() + '.';
    if (tek[t.toLowerCase()]) return tek[t.toLowerCase()];
    return t.replace(/Ayşe/g, 'Eye-sheh').replace(/Uludağ/g, 'Ooloo-dah').replace(/Yılmaz/g, 'Yill-muz').replace(/\bCan(?='s|\.|,| and| ever| lives| plays| is|$)/g, 'Jahn').replace(/ç/g, 'ch').replace(/ş/g, 'sh').replace(/ğ/g, '').replace(/ı/g, 'i').replace(/İ/g, 'I').replace(/ö/g, 'o').replace(/ü/g, 'u');
  },
  // Aynı sayılan yazılışlar: kısaltmalar açılır
  acilim: s => {
    s = s.replace(/\bcannot\b/g, 'can not').replace(/\bcan't\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/\bshan't\b/g, 'shall not').replace(/n't\b/g, ' not').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have').replace(/\bi'm\b/g, 'i am').replace(/\blet's\b/g, 'let us');
    const v = new Set();
    for (const a of [' is', ' has']) for (const b of [' would', ' had'])
      v.add(s.replace(/\b(he|she|it|that|there|here|what|where|who|how|when|why|everybody|nobody|somebody)'s\b/g, '$1' + a).replace(/'d\b/g, b));
    return [...v];
  },
  // Yazma denetimi: [desen, açıklama]
  hatalar: [
    [/(^|\s)i(?=\s|'|$)/, '"I" (ben) her zaman büyük harfle yazılır.'],
    [/\b(informations|advices|furnitures|homeworks|equipments)\b/i, 'Bu isim sayılamaz, sonuna -s almaz. Örnek: some information.'],
    [/\bI am agree\b|\bI'm agree\b/i, '"agree" bir fiildir: I agree.'],
    [/\bmarried with\b/i, '"married to" denir.'], [/\bdepends? (to|of)\b/i, '"depend on" denir.'],
    [/\b(he|she|it) (have|do|go|like|want|need|live|work)\b(?! not)/i, 'he, she, it ile geniş zamanda fiil -s alır (has, does, goes, likes...). Cümlen soru ya da başka bir yapı ise bunu göz ardı et.'],
    [/\b(didn't|did not) (went|saw|came|had|was|were|bought|ate|took|made|got|said|\w+ed)\b/i, "didn't'tan sonra fiil yalın olur: didn't go."],
    [/\b(doesn't|does not) (has|goes|likes|wants|needs|works|lives|does)\b/i, "doesn't'tan sonra fiil -s almaz."],
    [/\bmore \w{2,8}er\b/i, '-er ve more birlikte kullanılmaz: bigger ya da more expensive.'],
    [/\b(must|can|should|could|will|would|might) to\b/i, 'Kiplik fiillerden (can, must, should...) sonra to gelmez.'],
    [/\b(peoples|childs|mans|womans|foots|tooths)\b/i, 'Kuralsız çoğul: people, children, men, women, feet, teeth.'],
    [/\bdiscuss about\b/i, '"discuss" edat almaz: discuss the problem.'], [/\b(said|say|explain) me\b/i, '"told me" ya da "explained to me" denir.'],
    [/\b(in|at) (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i, 'Günlerle "on" kullanılır: on Monday.'],
    [/\bon (january|february|march|april|june|july|august|september|october|november|december)\b(?! \d)/i, 'Aylarla "in" kullanılır: in July.'],
    [/\b(go|goes|went|going|come|came) to home\b/i, 'home ile "to" kullanılmaz: go home.'],
    [/\baccording to me\b/i, '"In my opinion" denir.'], [/\bd(id|o|oes|oing) (a |many |some )?mistakes?\b/i, '"make a mistake" denir.'],
    [/\ba (apple|egg|hour|orange|umbrella|old|interesting|engineer|important|easy|expensive|island|email|idea|english)\b/i, 'Ünlü sesle başlayan kelimeden önce "an" gelir.'],
    [/\ban (university|european|book|car|big|small|new|teacher|student|good|useful|house)\b/i, 'Ünsüz sesle başlayan kelimeden önce "a" gelir.'],
    [/\bthere is (two|three|four|five|six|many|some \w+s)\b/i, 'Çoğul isimle "there are" kullanılır.'],
    [/\b(english|turkish|german|french|turkey|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|august|september|october|november|december)\b/, 'Ülke, dil, gün ve ay adları büyük harfle başlar.'],
    [/\blook forward to (see|hear|meet|get|go)\b/i, '"look forward to" sonrasında -ing gelir: look forward to seeing.'],
    [/\b(gonna|wanna|gotta)\b/i, 'gonna, wanna, gotta yalnız konuşma dilidir; yazıda going to, want to, have to kullan.']
  ],
  // Telaffuz sayfasında gösterilen ders bağlantıları
  sesDersleri: ['a1-39', 'a1-40', 'a1-41', 'a2-12', 'a2-38', 'a2-39', 'a2-40', 'b1-38', 'b1-39', 'b2-29'],
  // Ses tanımada hedef dışındaki sözleri yakalamak için sık kelimeler
  dolgu: 'the a to of and in is it you that he was for on are with as I his they be at one have this from or had by hot word but what some we can out other were all there when up use your how said an each she which do their time if will way about many then them write would like so these her long make thing see him two has look more day could go come did number sound no most people my over know water than call first who may down side been now find'.split(' ')
};
// Görsellerin dile özel parçaları (visual.js okur)
DIL.gorsel = {
  fiilOku: w => 'to ' + w, isimOku: w => 'a ' + w,
  yaz: w => w === 'i' ? 'I' : w, // cümle içinde büyük yazılan kelime (I)
  okunur: s => s.replace(/ -ing\b/g, ''), // tablo hücresindeki gösterim işaretleri okunmaz // aynı yazılan isim ve fiilde vurguyu doğru okutmak için
  yer: { // [sahnedeki konum, cümle, Türkçesi]
    in: ['ic', 'The cat is in the box.', 'Kedi kutunun içinde.'], on: ['ust', 'The cat is on the box.', 'Kedi kutunun üstünde.'], under: ['alt', 'The cat is under the box.', 'Kedi kutunun altında.'],
    'next to': ['yan', 'The cat is next to the box.', 'Kedi kutunun yanında.'], behind: ['arka', 'The cat is behind the box.', 'Kedi kutunun arkasında.'],
    'in front of': ['on', 'The cat is in front of the box.', 'Kedi kutunun önünde.'], between: ['ara', 'The cat is between the boxes.', 'Kedi kutuların arasında.']
  },
  zaman: { // zaman çizgisinin altındaki örnek
    genis: ['We drink tea every day.', 'Her gün çay içeriz.'], simdi: ['I am reading a book now.', 'Şimdi kitap okuyorum.'], gecmis: ['I worked yesterday.', 'Dün çalıştım.'], 'gecmis-once': ['I met her two days ago.', 'Onunla iki gün önce tanıştım.'],
    gelecek: ['I will call you later.', 'Seni sonra ararım.'], 'gelecek-plan': ['I am going to visit my family.', 'Ailemi ziyaret edeceğim.'], perfect: ['I have visited Italy.', "İtalya'yı ziyaret ettim."],
    'perfect-sure': ['I have known her for ten years.', 'Onu on yıldır tanıyorum.'], 'perfect-devam': ['I have been waiting for two hours.', 'İki saattir bekliyorum.'], 'gecmis-devam': ['I was sleeping when the phone rang.', 'Telefon çaldığında uyuyordum.'],
    used: ['I used to live in a village.', 'Eskiden bir köyde yaşardım.'], 'gecmis-perfect': ['When I arrived, the train had left.', 'Ben vardığımda tren gitmişti.'], 'gecmis-perfect-devam': ['We had been waiting for an hour when the bus came.', 'Otobüs geldiğinde bir saattir bekliyorduk.'],
    'gelecek-perfect': ['She will have left by the time you arrive.', 'Sen varana kadar o çıkmış olacak.']
  },
  agiz: { // her pano: [ses, dil+dudak biçimi, titreşim var mı, tarif, örnek kelimeler]
    th: [['th (think)', 'th', 0, 'Dilinin ucunu üst ve alt dişlerinin arasına hafifçe koy, hava üfle. Boğazın titremez.', ['think', 'three', 'thank']], ['th (this)', 'th', 1, 'Dilin yeri aynı. Bu kez boğazından ses ver; elini koyunca titreşimi hissedersin.', ['this', 'that', 'mother']]],
    w: [['w', 'w', 1, 'Dudaklarını "u" der gibi yuvarla ve öne uzat, sonra aç. Dişler dudağa değmez.', ['west', 'water', 'we']], ['v', 'v', 1, 'Üst dişlerin alt dudağına hafifçe değer, hava aradan titreyerek çıkar.', ['vest', 'very', 'visit']]],
    i: [['uzun ii (sheep)', 'ii', 1, 'Dilin önü damağa iyice yaklaşır, dudaklar gülümser gibi yana gerilir. Ses gergin ve uzundur.', ['sheep', 'seat', 'leave']], ['kısa i (ship)', 'i', 1, 'Dil biraz daha aşağıda ve geride, dudaklar gevşektir. Ses kısadır, "i" ile "e" arasındadır.', ['ship', 'sit', 'live']]]
  }
};

// İngiliz ve Amerikan yazımı: ikisi de doğru sayılır. Çekimli biçimler (realised, colours) aşağıda üretilir.
DIL.esYazim = (() => {
  const kok = [['colour', 'color'], ['favourite', 'favorite'], ['flavour', 'flavor'], ['behaviour', 'behavior'], ['neighbour', 'neighbor'], ['honour', 'honor'], ['labour', 'labor'], ['humour', 'humor'], ['rumour', 'rumor'], ['harbour', 'harbor'],
    ['centre', 'center'], ['theatre', 'theater'], ['metre', 'meter'], ['litre', 'liter'], ['fibre', 'fiber'], ['defence', 'defense'], ['licence', 'license'], ['offence', 'offense'], ['grey', 'gray'], ['maths', 'math'], ['programme', 'program'], ['catalogue', 'catalog'], ['dialogue', 'dialog'], ['jewellery', 'jewelry'], ['tyre', 'tire'], ['aluminium', 'aluminum'], ['pyjamas', 'pajamas'], ['mum', 'mom'], ['cosy', 'cozy'], ['plough', 'plow'], ['enrol', 'enroll'], ['fulfil', 'fulfill'], ['sceptical', 'skeptical'], ['judgement', 'judgment'], ['ageing', 'aging'], ['towards', 'toward'], ['learnt', 'learned'], ['burnt', 'burned'], ['dreamt', 'dreamed'], ['spelt', 'spelled'], ['smelt', 'smelled'], ['spilt', 'spilled'], ['spoilt', 'spoiled'], ['leant', 'leaned'], ['leapt', 'leaped']];
  const ise = 'realis organis recognis apologis criticis emphasis summaris memoris prioritis specialis analys paralys minimis maximis categoris civilis modernis organis utilis visualis symbolis standardis finalis personalis'.split(' ');
  const cift = 'travel cancel level label model signal total fuel channel'.split(' ');
  const r = [];
  for (const [a, b] of kok) { r.push([a, b]); if (/[^e]$/.test(a) && !/(s|t)$/.test(a) && !['towards'].includes(a)) r.push([a + 's', b + 's']); if (['colour', 'honour', 'labour', 'flavour', 'humour', 'harbour', 'centre'].includes(a)) r.push([a.replace(/e$/, '') + 'ed', b.replace(/e$/, '') + 'ed']); }
  r.push(['practised', 'practiced'], ['practising', 'practicing'], ['enrolled', 'enrolled'], ['colourful', 'colorful'], ['favourites', 'favorites'], ['neighbourhood', 'neighborhood']);
  for (const k of ise) { const z = k.replace(/s$/, 'z'); for (const e of ['e', 'ed', 'es', 'ing', 'ation', 'ations']) r.push([k + e, z + e]); }
  for (const k of cift) for (const e of ['led', 'ling', 'ler', 'lers']) r.push([k + e, k + e.slice(1)]);
  return r.filter(([a, b]) => a !== b);
})();
// Rakamla yazılmış tam sayıyı yazıya çevirir; yıl gibi okunabilen sayılar için birden çok okunuş döner.
DIL.sayiOku = n => {
  n = Math.trunc(+n); if (!isFinite(n)) return '';
  const bir = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), on = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const iki = x => x < 20 ? bir[x] : on[x / 10 | 0] + (x % 10 ? '-' + bir[x % 10] : '');
  const uc = (x, and = true) => { const y = x / 100 | 0, k = x % 100; return [y ? bir[y] + ' hundred' : '', k ? (y && and ? 'and ' : '') + iki(k) : ''].filter(Boolean).join(' '); };
  const tam = (x, and = true) => { if (x < 0) return 'minus ' + tam(-x, and); if (x === 0) return 'zero'; const p = []; for (const [b, ad] of [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand']]) if (x >= b) { p.push(uc(x / b | 0, and) + ' ' + ad); x %= b; } if (x) p.push((p.length && x < 100 && and ? 'and ' : '') + uc(x, and)); return p.join(' '); };
  const r = [tam(n), tam(n, false)];
  if (n >= 1100 && n < 10000 && n % 100) r.push(iki(n / 100 | 0) + ' ' + (n % 100 < 10 ? 'oh ' + bir[n % 100] : iki(n % 100))); // 1973 nineteen seventy-three, 2020 twenty twenty
  if (n >= 1100 && n < 10000 && !(n % 100) && n % 1000) r.push(iki(n / 100 | 0) + ' hundred'); // 1900 nineteen hundred
  return [...new Set(r)];
};
// Düzensiz fiil tablosu: sütun adları ve satırın seslendirilişi
DIL.veya = 'or';
DIL.fiilBicim = { baslik: 'Düzensiz fiiller', aciklama: 'Geçmiş hâlleri kurala uymaz, ezberlenir. Günde birkaç tane yeter.', soru: '**geçmiş (2.) hâli**', sutun: ['Yalın hâl', 'Geçmiş (2. hâl)', '3. hâl'], ara: 'Fiil ya da Türkçesini ara', yok: 'Bu fiil listede yok. Düzenli bir fiil olabilir: geçmişi -ed ile yapılır.', oku: v => v.slice(0, 3).map(x => x.replace(/\//g, ' or ')).join(', ') };
// Okuma sözlüğü: sözlükteki kelimenin metindeki çekimli hâllerini yakalayan düzenli ifade parçası (dry up -> dried up, give -> gave)
DIL.cekimDesen = (g, fiiller = []) => {
  const rx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), p = g.replace(/^(be|to) /, '').split(' '), f = p[0], h = fiiller.find(x => x[0] === f), s = f.slice(-1);
  const ek = [rx(f) + '(?:e?s|e?d|ing)', s === 'e' && rx(f.slice(0, -1)) + 'ing', s === 'y' && rx(f.slice(0, -1)) + 'ie[sd]', /[^aeiou][aeiou][^aeiouwxy]$/.test(f) && rx(f) + s + '(?:ing|ed)', ...(h ? [...h[1].split('/'), ...h[2].split('/')].map(rx) : []), rx(f)].filter(Boolean);
  return `(?:${ek.join('|')})` + (p.length > 1 ? '(?:\\s+\\p{L}+){0,2}?\\s+' + p.slice(1).map(rx).join('\\s+') : '');
};
// Yazma denetimi: cümle başında küçük harf sayılmayacak durumlar
DIL.yazim = { kisaltma: /\b(a\.m|p\.m|e\.g|i\.e|mr|mrs|ms|dr|etc)\.\s+\S*$/i, kucukSerbest: ['i'] }; // "i" ayrıca hatalar listesinde uyarılır

// Cümle kurmada geçerli öbür sıra: [esas, eşdeğeri...]
DIL.esSira = [['have either', 'either have']];
