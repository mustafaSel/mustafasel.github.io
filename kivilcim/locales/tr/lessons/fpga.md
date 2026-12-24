# FPGA: kodla bağlanan çip | 7
> Mikrodenetleyici sırayla emir uygular. FPGA'de ise devrenin kendisini kurarsın.
FPGA, "sahada programlanabilen kapı dizisi" demektir. İçinde binlerce küçük mantık bloğu, flip-flop ve bunları bağlayan çok sayıda anahtar vardır. Nasıl birleşeceklerine kodun karar verir.
~ Mikrodenetleyici, her işi sırayla yapan çok hızlı tek bir aşçıdır. FPGA ise boş bir mutfaktır: istediğin kadar aşçı yerleştirirsin, hepsi aynı anda çalışır.
## Yapı taşı: LUT
**LUT** minik bir tablodur. 4 - 6 girişi vardır, cevabı hafızasından verir. İstediğin her kapı olabilir, çünkü yalnız doğruluk tablosuna bakar.
ex: 4 girişli LUT'un tablosu kaç satırdır? | 2⁴ | Cevap: 16 bit. Oraya ne yazarsan o kapıyı elde edersin.
## Verilog'da ilk kod
Bu bir program değil, bir devre tarifidir. LED'i yakıp söndürür:
c: module blink(input clk, output led);
c:   reg [23:0] sayac = 0;
c:   always @(posedge clk)
c:     sayac <= sayac + 1;
c:   assign led = sayac[23];
c: endmodule
Saatin her yükselen kenarında sayaç bir artar. LED, sayacın en üst bitine bağlıdır.
ex: Saat 12 MHz, sayaç 24 bit. LED ne sıklıkla yanıp söner? | Tam sayım: 2²⁴ = 16.777.216 vuruş | 16.777.216 ÷ 12.000.000 = 1,4 s | Cevap: 1,4 saniyede bir
## Mikrodenetleyici mi, FPGA mi?
t: |Mikrodenetleyici|FPGA
t: Nasıl çalışır?|Emirler art arda|Her şey aynı anda
t: Tepki süresi|Mikrosaniye civarı|10 nanosaniye civarı
t: Fiyat ve güç|Düşük|Daha yüksek
t: Öğrenmesi|Kolay|Sabır ister
t: Örnek iş|Termostat, robot|Görüntü işleme, radyo, çip denemesi
## Nasıl başlanır?
1. Önce ücretsiz simülatörde dene (Icarus Verilog, Verilator).
2. Küçük bir kart al: iCE40 veya ECP5 çipli, açık araçlarla çalışan.
3. Proje sırası: LED, sayaç, buton zıplama önleme, UART, VGA ekranda görüntü.
x: Programcı gibi düşünmek: "önce bu satır çalışır, sonra şu". Donanımda bütün bloklar aynı anda çalışır. Önce devreyi kağıda çiz, sonra yaz.
r: FPGA'de kod devreye dönüşür.; LUT küçük bir doğruluk tablosudur.; Her şey aynı saatle, paralel çalışır.
? FPGA kodunla ne yapar? | Satır satır çalıştırır | *Mantık blokları arasında bağlantıya çevirir | Saklar ve bir işlemciye yollar | :Ortaya emir listesi değil, gerçek bir devre çıkar.
? 4 girişli LUT kaç kayıt tutar? | 4 | 8 | *16 | :2⁴, girişlerin her hali için bir tane.
? FPGA hangi iş için daha uygundur? | *Birkaç görüntü akışını aynı anda işlemek | Dakikada bir oda sıcaklığı okumak | Butonla lamba açmak | :Gücü, birçok hızlı işi paralel yapmasıdır. Öbürleri ucuz bir mikrodenetleyici için kolay iştir.
