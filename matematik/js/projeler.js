/* Uygulamalı projeler. q: soru (c: cevap, h: [yanlış, neden], e: açıklama) */
const S_ = (s, c, e, ...h) => ({ s, c: [String(c)], e, h });
const PROJELER = [
  { id: 'butce', ad: 'Aylık bütçe', sv: 'Başlangıç', ac: 'Harçlığını planla, ne kadar biriktireceğini bul', son: 'Gelir, gider ve kalanı ayırdın. Aynı tabloyu kendi harçlığınla yapmayı dene.', s: [
    { b: 'Geliri yaz', m: 'Haftada 250 TL harçlık alıyorsun. Bir ayı 4 hafta sayalım.', q: S_('Aylık gelirin kaç TL?', 1000, '4 × 250 = 1000.') },
    { b: 'Giderleri topla', m: 'Yemek 480 TL, ulaşım 160 TL, eğlence 180 TL.', q: S_('Toplam gider kaç TL?', 820, '480 + 160 + 180 = 820.', [720, 'Eldeleri kontrol et.']) },
    { b: 'Kalanı bul', m: 'Gelirden gideri çıkar.', q: S_('Ayda kaç TL biriktirirsin?', 180, '1000 − 820 = 180.') },
    { b: 'Hedefe kaç ay?', m: 'İstediğin kulaklık 900 TL.', q: S_('Kaç ay biriktirmelisin?', 5, '900 ÷ 180 = 5 ay.') },
    { b: 'Grafiğe dök', m: 'Harcamaların payını görmek için sütunları değiştir, daire grafiğine geç.', w: ['cubuk', { l: ['Yemek', 'Ulaşım', 'Eğlence', 'Birikim'], d: [5, 2, 2, 2] }, 'Birikim payını büyütmek için hangi gideri azaltırdın?'] }] },
  { id: 'tarif', ad: 'Tarifi büyüt', sv: 'Temel', ac: '4 kişilik keki 10 kişilik yap', son: 'Tek bir çarpanla bütün tarifi ölçekledin. Bu, orantının özüdür.', s: [
    { b: 'Çarpanı bul', m: 'Tarif 4 kişilik, 10 kişi gelecek.', q: S_('Her malzemeyi kaçla çarpmalısın?', '2,5', '10 ÷ 4 = 2,5.', [6, 'Fark değil kat gerekir.']) },
    { b: 'Un', m: 'Tarifte 300 g un var.', q: S_('Kaç gram un gerekir?', 750, '300 × 2,5 = 750.') },
    { b: 'Süt', m: 'Tarifte $\\frac{3}{4}$ su bardağı süt var.', q: S_('Kaç bardak süt gerekir? (Kesir ya da ondalık yaz.)', '15/8', '3/4 × 5/2 = 15/8 = 1,875 bardak; yani neredeyse 2 bardak.') },
    { b: 'Yumurta', m: 'Tarifte 3 yumurta var. $3 \\times 2,5 = 7,5$ çıkıyor.\nYarım yumurta zor! Gerçek hayatta yuvarlarız: 7 ya da 8 yumurta. Matematik sonucu verir, kararı sen verirsin.' },
    { b: 'Kalıp', m: 'Eski kalıbın kenarı 20 cm (kare). Aynı kalınlık için alanın 2,5 katı gerekir.', q: S_('Yeni alan kaç cm² olmalı?', 1000, '400 × 2,5 = 1000 cm². Kenarı √1000 ≈ 31,6 cm.', [50, 'Kenarı 2,5 ile çarpmışsın. Alan gerekiyor: 20 · 20 · 2,5.']) }] },
  { id: 'boya', ad: 'Oda boyama', sv: 'Temel', ac: 'Kaç kutu boya, kaç lira?', son: 'Alan, kesir ve yuvarlama ile gerçek bir maliyet çıkardın. Güvenlik: boyarken odayı havalandır, merdiveni sağlam zemine kur.', s: [
    { b: 'Duvar alanı', m: 'Oda 4 m × 3 m, yüksekliği 2,5 m. Dört duvarın alanı = taban çevresi × yükseklik.', q: S_('Dört duvarın toplam alanı kaç m²?', 35, 'Çevre 14 m, 14 × 2,5 = 35.', [30, 'Bu odanın hacmi: 4 · 3 · 2,5.'], [12, 'Bu zeminin alanı.']) },
    { b: 'Kapı ve pencere', m: 'Kapı 2 m × 0,9 m, pencere 1,2 m × 1 m boyanmayacak.', q: S_('Boyanacak alan kaç m²?', 32, '1,8 + 1,2 = 3; 35 − 3 = 32.') },
    { b: 'İki kat boya', m: '1 litre boya 10 m² alan kaplıyor. İki kat sürülecek.', q: S_('Kaç litre boya gerekir?', '6,4', '32 × 2 ÷ 10 = 6,4.', [3.2, 'İki kat sürüleceğini unutma.']) },
    { b: 'Kutu sayısı', m: 'Boya 2,5 litrelik kutularda satılıyor.', q: S_('En az kaç kutu almalısın?', 3, '6,4 ÷ 2,5 = 2,56. Yarım kutu alınmaz: yukarı yuvarla, 3.', [2.56, 'Kutu tam sayı olmalı.'], [2, 'Aşağı yuvarlarsan boya yetmez.']) }] },
  { id: 'indirim', ad: 'Akıllı alışveriş', sv: 'Temel', ac: 'İndirimleri karşılaştır, gerçekten ucuz olanı bul', son: 'Artık vitrindeki yüzdelere aldanmazsın.', s: [
    { b: 'Mağaza A', m: '800 TL çanta, "%30 indirim".', q: S_('A mağazasında kaç TL ödersin?', 560, '800 × 0,70 = 560.', [240, 'Bu indirim tutarı.']) },
    { b: 'Mağaza B', m: 'Aynı çanta 800 TL, "%20 + %15 indirim".', q: S_('B mağazasında kaç TL ödersin?', 544, '800 × 0,80 = 640; 640 × 0,85 = 544.', [520, 'Yüzdeleri toplamışsın (%35). İkinci indirim 640 TL üzerinden yapılır.']) },
    { b: 'Mağaza C', m: '"3 al 2 öde". Tek çanta 800 TL.', q: S_('3 çanta alırsan çanta başına yaklaşık kaç TL düşer? (Tam sayıya yuvarla)', 533, '1600 ÷ 3 ≈ 533 TL. En ucuzu, ama yalnızca 3 çantaya ihtiyacın varsa!') },
    { b: 'Birim fiyat', m: '400 g peynir 120 TL, 650 g peynir 182 TL.', q: S_('Büyük paketin kilogramı kaç TL?', 280, '182 ÷ 0,65 = 280. Küçüğü 300 TL/kg, büyük paket daha ucuz.') }] },
  { id: 'harita', ad: 'Haritada yürüyüş', sv: 'Temel', ac: 'Ölçekten gerçek uzaklığa, uzaklıktan süreye', son: 'Ölçek, orantı ve Pisagor ile rota planladın.', s: [
    { b: 'Ölçek', m: 'Harita ölçeği 1 : 25.000. İki köy arası haritada 6 cm.', q: S_('Gerçekte kaç kilometredir?', '1,5', '6 × 25.000 = 150.000 cm = 1500 m = 1,5 km.', [150000, 'Bu santimetre cinsinden.']) },
    { b: 'Kestirme', m: 'Kuzeye 3 km, sonra doğuya 4 km yol var. Ormandan dümdüz bir patika da var.', q: S_('Patika kaç km?', 5, '√(9 + 16) = 5.', [7, 'Bu yoldan gidiş; patika hipotenüstür.']) },
    { b: 'Süre', m: 'Saatte 4 km yürüyorsun.', q: S_('Patikayı kaç dakikada bitirirsin?', 75, '5 ÷ 4 = 1,25 saat = 75 dakika.', [125, '1,25 saat 125 dakika değildir; 60 ile çarp.']) }] },
  { id: 'anket', ad: 'Sınıf anketi', sv: 'Temel', ac: 'Veri topla, özetle, yorumla', son: 'Ortalama ile ortancanın farkını gerçek veride gördün. Çevrenden 10 kişiye sorup kendi anketini yap.', s: [
    { b: 'Veri', m: '7 kişinin günlük ekran süresi (saat): 2, 3, 3, 4, 2, 3, 11.', q: S_('Ortalama kaç saat?', 4, 'Toplam 28, 28 ÷ 7 = 4.') },
    { b: 'Ortanca', m: 'Sırala: 2, 2, 3, 3, 3, 4, 11.', q: S_('Ortanca kaçtır?', 3, 'Ortadaki 4. değer 3.') },
    { b: 'Yorum', m: 'Hangisi "tipik" öğrenciyi daha iyi anlatır?', q: { s: 'Doğru yorum hangisi?', o: [{ t: 'Ortanca: 11 saatlik tek kişi ortalamayı yukarı çekmiş', d: 1 }, { t: 'Ortalama: her zaman daha doğrudur', n: 'Uç değer varsa ortalama yanıltabilir. 7 kişiden 6 tanesi 4 saat ya da daha az kullanıyor.' }], e: '7 kişinin 5 tanesi ortalamanın altında.' } },
    { b: 'Kendin dene', m: 'Noktaları sürükle, uç değeri kaldır ve ekle.', w: ['veri', { d: [2, 3, 3, 4, 2, 3, 11] }, '11 noktasını 4 noktasına çek. Hangisi değişti?'] }] },
  { id: 'taksi', ad: 'Tarifeyi modelle', sv: 'Orta', ac: 'İki telefon tarifesini doğrularla karşılaştır', son: 'Bir gerçek hayat kararını iki doğrunun kesişimine dönüştürdün.', s: [
    { b: 'A tarifesi', m: 'Aylık 100 TL sabit, GB başına 10 TL: $y = 10x + 100$.', q: S_('8 GB kullanan A tarifesinde kaç TL öder?', 180, '80 + 100 = 180.') },
    { b: 'B tarifesi', m: 'Sabit ücret yok, GB başına 30 TL: $y = 30x$.', q: S_('8 GB kullanan B tarifesinde kaç TL öder?', 240, '30 × 8 = 240.') },
    { b: 'Kesişim', m: 'Kaç GB kullanınca iki tarife eşit olur? $10x + 100 = 30x$', q: S_('x kaçtır?', 5, '100 = 20x, x = 5. 5 GB altında B, üstünde A ucuz.') },
    { b: 'Gör', m: 'Dikey eksen 100 TL birimindedir. Sabit ücreti değiştir, kesişimin nasıl kaydığını izle.', w: ['grafik', { f: ['0.1*x+a', '0.3*x'], p: { a: [0, 3, 1, 0.1] }, ad: { a: 'A sabit ücreti (100 TL)' }, x: [-1, 14], y: [-0.5, 4.5] }, 'Hangi doğru altta kalıyorsa o tarife ucuzdur.'] }] },
  { id: 'top', ad: 'Top atışı', sv: 'Orta', ac: 'Parabolle bir atışı hesapla', son: 'Gerçekte hava direnci menzili kısaltır; model bunu yok sayar. Her modelin bir sınırı vardır.', s: [
    { b: 'Model', m: 'Top yerden saniyede 20 m hızla yukarı atılıyor. Yükseklik: $h(t) = 20t - 5t^2$ (yerçekimi yaklaşık 10 m/s²).', w: ['grafik', { f: ['20*x-5*x^2'], x: [-0.5, 5], y: [-4, 24], nokta: 1 }, 'Noktayı en tepeye götür.'] },
    { b: 'Tepe zamanı', m: 'Tepe: $t = -\\frac{b}{2a}$', q: S_('Kaçıncı saniyede en yüksekte?', 2, '−20 / (2 · (−5)) = 2.') },
    { b: 'En yüksek nokta', m: '$h(2)$ değerini hesapla.', q: S_('En fazla kaç metre yükselir?', 20, '40 − 20 = 20.') },
    { b: 'Yere düşüş', m: '$20t - 5t^2 = 0$', q: S_('Kaçıncı saniyede yere döner?', 4, '5t(4 − t) = 0, t = 4.') }] },
  { id: 'sifre', ad: 'Şifreli mesaj', sv: 'Orta', ac: 'Sezar şifresinden RSA yöntemine', son: 'Kalan hesabıyla şifre çözdün. Gerçek RSA yüzlerce basamaklı asallar kullanır.', s: [
    { b: 'Sezar şifresi', m: 'Türk alfabesinde 29 harf var: A = 0, B = 1, C = 2, Ç = 3, D = 4… Her harfi 5 ileri kaydırıyoruz.', q: S_('B harfi (1) kaç numaralı harfe dönüşür?', 6, '1 + 5 = 6, yani F harfi. (A, B, C, Ç, D, E, F)') },
    { b: 'Başa sarma', m: 'Alfabenin sonuna gelince başa döneriz: mod 29.', q: S_('27 numaralı harf (Y) 5 kaydırılınca kaç olur?', 3, '32 mod 29 = 3: Ç.', [32, '29 harf var; 29 çıkar.']) },
    { b: 'Neden güvenli değil?', m: 'Yalnızca 28 farklı kaydırma vardır; hepsi saniyede denenir. RSA ise büyük sayıları çarpanlara ayırmanın zorluğuna dayanır.', w: ['rsa', {}, 'Mesajı değiştir, şifrele ve çöz.'] },
    { b: 'Hesapla', m: '$n = 33$, açık anahtar $e = 3$. Mesaj $m = 4$.', q: S_('$4^3 \\bmod 33$ kaçtır?', 31, '64 − 33 = 31.') }] },
  { id: 'salgin', ad: 'Salgın modeli', sv: 'İleri', ac: 'SIR modeliyle bir hastalığın yayılışı', son: 'Üç satırlık bir model, eğrinin neden yükselip düştüğünü açıkladı. Gerçek salgınlar daha karmaşıktır; bu bir öğretim modelidir.', s: [
    { b: 'Üç grup', m: 'S: hastalanabilir, I: hasta, R: iyileşmiş. Her gün hastaların bir kısmı iyileşir, bir kısmı başkasına bulaştırır.\n$S\' = -\\beta S I$, $I\' = \\beta S I - \\gamma I$, $R\' = \\gamma I$ (S, I, R nüfusun oranı).' },
    { b: 'Temel üreme sayısı', m: '$R_0 = \\beta / \\gamma$. Hasta 10 gün bulaştırıcı ($\\gamma = 0,1$), $\\beta = 0,3$.', q: S_('$R_0$ kaçtır?', 3, '0,3 / 0,1 = 3: bir hasta başlangıçta 3 kişiye bulaştırır.') },
    { b: 'Toplum bağışıklığı', m: 'Salgın, $S < 1/R_0$ olunca sönmeye başlar. Bağışık olması gereken oran $1 - \\frac{1}{R_0}$.', q: S_('$R_0 = 4$ ise nüfusun yüzde kaçı bağışık olmalı?', 75, '1 − 1/4 = 0,75.') },
    { b: 'Eğri', m: 'Başlangıçta hasta sayısı üstel büyür: $I(t) \\approx I_0 e^{(\\beta - \\gamma) t}$.', w: ['grafik', { f: ['e^((b-g)*x)'], p: { b: [0.05, 0.5, 0.3, 0.05], g: [0.05, 0.5, 0.1, 0.05] }, ad: { b: 'Bulaşma β', g: 'İyileşme γ' }, x: [-1, 20], y: [-1, 20] }, 'β, γ değerinin altına inince ne oluyor?'] }] },
  { id: 'pagerank', ad: 'Arama motoru sıralaması', sv: 'İleri', ac: 'Bağlantılardan önem puanı: PageRank', son: 'Dev bir özvektör problemini küçük ölçekte çözdün. Bu fikir ilk büyük arama motorlarından birinin temeliydi.', s: [
    { b: 'Fikir', m: 'Üç sayfa: A, B ve C. A hem B hem C sayfasına, B yalnızca C sayfasına, C yalnızca A sayfasına bağlantı veriyor. Önemli sayfaların verdiği bağlantı değerlidir.\nBir gezgin rastgele tıklasın. Uzun vadede zamanının ne kadarını nerede geçirir?', w: ['diyagram', { n: [[80, 60, 'A'], [340, 60, 'B'], [210, 170, 'C']], e: [[0, 1, '1/2', 0, -10], [0, 2, '1/2', -26, 8], [1, 2, '1', 22, 8], [2, 0, '1', 24, -4]], m: ['Bağlantıları ekle.', 'A, B sayfasına yarım olasılıkla gider.', 'Öbür yarısı C sayfasına.', 'B hep C sayfasına gider.', 'C hep A sayfasına gider. (Bu ok A–C okuyla üst üstedir.)'] }, 'Okların üstündeki sayılar geçiş olasılıklarıdır.'] },
    { b: 'Denklemler', m: 'Denge: $a = c$, $b = \\frac{a}{2}$, $c = \\frac{a}{2} + b$ ve $a + b + c = 1$.', q: S_('$a$ kaçtır? (Kesir yaz)', '2/5', 'c = a, b = a/2: a + a/2 + a = 5a/2 = 1.') },
    { b: 'Sıralama', m: '$a = 0,4$, $c = 0,4$ bulundu.', q: S_('$b$ kaçtır?', '1/5', 'b = a/2 = 0,2. En önemsiz sayfa B.') }] },
  { id: 'ogrenme', ad: 'Doğru uydurma', sv: 'Uzman', ac: 'Makine öğrenmesinin ilk adımı: en küçük kareler', son: 'Hatayı ölçtün, türevle azalttın. Yapay sinir ağları da özünde aynı işi milyonlarca katsayı ile yapar.', s: [
    { b: 'Veri ve model', m: 'Noktalar: $(1, 2)$, $(2, 4)$, $(3, 5)$. Model: $y = wx$. Hata: $E(w) = \\sum (y_i - w x_i)^2$.', q: S_('$w = 2$ için hata kaçtır?', 1, 'Farklar 0, 0 ve 5 − 6 = −1; karesi 1.') },
    { b: 'En iyi w', m: '$E\'(w) = 0$ koşulu $w = \\frac{\\sum x_i y_i}{\\sum x_i^2}$ verir.', q: S_('$\\sum x_i y_i$ kaçtır?', 25, '1·2 + 2·4 + 3·5 = 25.') },
    { b: 'Sonuç', m: '$\\sum x_i^2 = 1 + 4 + 9 = 14$.', q: S_('En iyi $w$ kaçtır? (Kesir yaz)', '25/14', '25/14 ≈ 1,786.') },
    { b: 'Eğimle iniş', m: 'Katsayı çoksa formül yerine küçük adımlarla yokuş aşağı ineriz.', w: ['gradinis', {}, 'Öğrenme hızını büyüt: ne zaman çuvallıyor?'] }] }
];
PROJELER.forEach(p => p.s.forEach(x => { if (x.q && x.q.h) x.q.h = x.q.h.filter(Boolean); }));
