'use strict';
/* Adım türleri: metin (show: vurgulanacak notalar, staff: porte), play: sırayla çalınacak notalar,
   song: şarkı ekranında çalınacak parça. wide: geniş düzen gerekir. */
const LESSONS = [
  { unit: 'İlk adımlar' },
  { id: 'l1', title: 'Klavyen artık bir piyano', steps: [
    { h: 'Ellerini yerleştir', p: 'Orta sıradaki harfler piyanonun beyaz tuşlarıdır. Sol elini A S D F, sağ elini J K L Ş üzerine koy. F ve J tuşlarındaki küçük çıkıntılar yerini bakmadan bulmanı sağlar.', show: 'c d e f b c5 d5 e5' },
    { h: 'Birkaç tuşa bas', p: 'Soldan sağa gittikçe sesler incelir. Sırayla dört tuşa bas.', play: 'c d e f' },
    { h: 'Siyah tuşlar', p: 'Üst sıradaki bazı harfler siyah tuşlardır. Piyanoda ikili ve üçlü gruplar hâlinde dizilirler. W ve E ikili grubu, T Y U üçlü grubu oluşturur.', play: 'c# d# f# g# a#' },
    { h: 'Do nerede?', p: 'Do, her zaman ikili siyah grubun hemen solundadır. Bu klavyede iki Do var: A ve K. İkisini de çal.', play: 'c c5 c c5' }] },
  { id: 'l2', title: 'Do, Re, Mi', steps: [
    { h: 'Üç nota', p: 'Do serçe, Re yüzük, Mi orta parmağınla çalınır. Üçü de sol elinde: A, S, D.', play: 'c d e' },
    { h: 'İnip çık', p: 'Önce yukarı, sonra aşağı. Acele etme, her tuşa aynı güçte bas.', play: 'c d e d c d e d c' },
    { h: 'Atlayarak', p: 'Şimdi araya atlamalar giriyor.', play: 'c e d e c d c e c' }] },
  { id: 'l3', title: 'Fa ve Sol', steps: [
    { h: 'İşaret parmağı iki tuş çalar', p: 'Fa için F, Sol için G. İkisini de sol işaret parmağınla çalabilirsin.', play: 'f g f g' },
    { h: 'Beş nota', p: 'Do’dan Sol’e kadar olan beş nota pek çok şarkıya yeter.', play: 'c d e f g f e d c' },
    { h: 'Tanıdık bir ezgi', p: 'Bunu mutlaka duymuşsundur.', play: 'e e f g g f e d c c d e e d d' }] },
  { id: 'l4', title: 'İlk şarkın', steps: [
    { h: 'Şarkı ekranı', p: 'Notalar yukarıdan aşağı iner. Çubuk çizgiye değdiğinde üzerindeki harfe bas. “Bekle” modunda doğru tuşa basana kadar şarkı durur, yani geç kalman mümkün değil.' },
    { h: 'Küçük Kuzu', p: 'Yalnızca dört nota kullanır: Do, Re, Mi, Sol.', song: 'mary', mode: 'bekle' }] },
  { unit: 'Bütün oktav' },
  { id: 'l5', title: 'La, Si ve ince Do', steps: [
    { h: 'Sağ el devreye giriyor', p: 'La için H, Si için J, ince Do için K. H ve J sağ işaret, K sağ orta parmağın.', play: 'a b c5 b a' },
    { h: 'Geçiş', p: 'Sol’den La’ya geçerken melodi sol elden sağ ele devredilir. Sesin kesilmemesine dikkat et.', play: 'f g a b c5 b a g f' }] },
  { id: 'l6', title: 'Do majör gamı', steps: [
    { h: 'Gam nedir?', p: 'Gam, bir notadan başlayıp aynı notanın incesine kadar giden sıralı seslerdir. Do majörde hiç siyah tuş yoktur.', show: 'c d e f g a b c5' },
    { h: 'Yukarı ve aşağı', p: 'Sekiz notayı çık, sonra in.', play: 'c d e f g a b c5 b a g f e d c' },
    { h: 'Üçer üçer', p: 'Parmakları bağımsızlaştıran klasik bir alıştırma.', play: 'c e d f e g f a g b a c5 c5' },
    { h: 'Daha Dün Annemizin', p: 'La notasını da kullanan ilk şarkın.', song: 'daha-dun', mode: 'bekle' }] },
  { id: 'l7', title: 'Diyez ve bemol', steps: [
    { h: 'Yarım ses', p: 'Diyez (♯) bir notayı yarım ses inceltir, bemol (♭) yarım ses kalınlaştırır. Do diyez ile Re bemol aynı siyah tuştur.', play: 'c c# d d# e' },
    { h: 'Sol majör', p: 'Sol majör gamında Fa yerine Fa diyez çalınır. Fa diyez, Ü tuşunda.', play: 'g a b c5 d5 e5 f#5 g5' },
    { h: 'Für Elise’den bir parça', p: 'Mi ve Re diyez arasında gidip gel.', play: 'e5 d#5 e5 d#5 e5 b d5 c5 a' }] },
  { unit: 'Ritim ve nota okuma' },
  { id: 'l8', title: 'Vuruş ve süre', steps: [
    { h: 'Notaların uzunluğu', p: 'Dörtlük nota bir vuruş, ikilik iki vuruş, sekizlik yarım vuruş sürer. Şarkı ekranında çubuğun boyu notanın süresidir; uzun çubukta tuşu basılı tut.' },
    { h: 'Metronomla çal', p: 'Alttaki metronomu aç, 80’e ayarla ve her tıkta bir nota çal.', play: 'c c c c d d d d e e e e c c c c' },
    { h: 'Zamanında çal', p: '“Akış” modunda şarkı seni beklemez. Hızı düşürerek başla.', song: 'nese', mode: 'akis' }] },
  { id: 'l9', title: 'Porteyi okumak', steps: [
    { h: 'Beş çizgi', p: 'Notalar beş çizginin üzerine ve aralarına yazılır. Yukarı çıktıkça ses incelir. Sol anahtarında alttan ikinci çizgi Sol’dür.', staff: 'g', show: 'g' },
    { h: 'Do nereye yazılır?', p: 'Orta Do, portenin altında kendi küçük çizgisiyle durur.', staff: 'c', play: 'c' },
    { h: 'Çizgilerdeki notalar', p: 'Alttan yukarı: Mi, Sol, Si, Re, Fa.', staff: 'e g b d5 f5', play: 'e g b d5 f5' },
    { h: 'Aralardaki notalar', p: 'Alttan yukarı: Fa, La, Do, Mi.', staff: 'f a c5 e5', play: 'f a c5 e5' }] },
  { unit: 'Akorlar ve iki el' },
  { id: 'l10', title: 'İlk akorlar', steps: [
    { h: 'Üç nota birden', p: 'Akor, birlikte çalınan en az üç notadır. Do majör: Do, Mi, Sol. A, D ve G’ye aynı anda bas.', play: 'c+e+g' },
    { h: 'Fa majör', p: 'Fa, La, Do. F, H ve K.', play: 'f+a+c5' },
    { h: 'Sol majör', p: 'Sol, Si, Re. G, J ve L.', play: 'g+b+d5' },
    { h: 'Geçişler', p: 'Bu üç akorla yüzlerce şarkıya eşlik edebilirsin.', play: 'c+e+g f+a+c5 g+b+d5 c+e+g' }] },
  { id: 'l11', title: 'Majör ve minör', steps: [
    { h: 'Ortadaki nota değişir', p: 'Majör akorun ortadaki notasını yarım ses indir, minör olur. Majör aydınlık, minör hüzünlü duyulur.', play: 'c+e+g c+d#+g' },
    { h: 'La minör ve Re minör', p: 'İkisi de yalnızca beyaz tuşlarla çalınır.', play: 'a+c5+e5 d+f+a a+c5+e5' },
    { h: 'Dört akorluk döngü', p: 'Do, Sol, La minör, Fa. Pop müziğin en çok kullanılan dizisi.', play: 'c+e+g g+b+d5 a+c5+e5 f+a+c5' }] },
  { id: 'l12', title: 'İki el birlikte', wide: true, steps: [
    { h: 'Geniş düzen', p: 'Bu derste klavye ikiye ayrılır. Z sırası kalın sesleri, Q sırası ince sesleri çalar. Sol elin Z X C V B, sağ elin Q W E R T üzerinde olsun.', show: 'c3 d3 e3 f3 g3 c d e f g' },
    { h: 'Sol el', p: 'Kalın Do’dan Sol’e.', play: 'c3 d3 e3 f3 g3 f3 e3 d3 c3' },
    { h: 'Aynı anda', p: 'İki elin aynı notayı farklı oktavlarda çalıyor.', play: 'c3+c d3+d e3+e f3+f g3+g' },
    { h: 'Bas ve melodi', p: 'Sol el kökü tutar, sağ el ezgiyi çalar.', play: 'c3+e e f g g3+g f e d c3+c c d e g3+e d d' },
    { h: 'Neşeye Övgü, iki elle', p: 'Zor gelirse önce tek elle çalış, sonra birleştir.', song: 'nese', mode: 'bekle', hand: 'iki' }] },
  { id: 'l13', title: 'Nasıl çalışmalı?', steps: [
    { h: 'Yavaş başla', p: 'Hızı %60’a indir, hatasız çalınca %10 artır. Yavaş ve doğru çalmak, hızlı ve hatalı çalmaktan çabuk öğretir.' },
    { h: 'Zor yeri ayır', p: 'Şarkı ekranındaki döngü ayarıyla yalnızca zorlandığın ölçüleri tekrarla.' },
    { h: 'Kısa ama her gün', p: 'Günde 10-15 dakika, haftada bir uzun çalışmadan daha etkilidir. Sıradaki hedefin:', song: 'elise', mode: 'bekle' }] }
];
if (typeof module !== 'undefined') module.exports = { LESSONS };
