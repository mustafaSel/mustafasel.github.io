# Kart (PCB) tasarımı | 6
> Breadboard'daki devreyi gerçek ürüne çevirmek.
## Adımlar
1. Şemayı çiz. Ücretsiz **KiCad** bunun için mükemmeldir.
2. Her parçaya gerçek kılıfını (footprint) ata.
3. Parçaları yerleştir. İşin %80'i budur.
4. Yolları çiz.
5. Kural denetimi (DRC) yap.
6. Gerber dosyalarını üreticiye gönder.
## Altın kurallar
- Konektörler kenara, birlikte çalışanlar yan yana.
- 100 nF kondansatör çipin besleme bacağına **en yakın** yere.
- Bir katmanı komple **toprak** yap. Akım, gidiş yolunun hemen altından dönmek ister, yolunu kesme.
- Güç yolu kalın, sinyal yolu ince. 1 A için dış katmanda yaklaşık 0,5 mm, bol tutmak iyidir.
- Yüksek akımlı döngüyü (buck devresi) küçücük tut, yoksa anten olur.
- Şebeke gerilimi ile düşük gerilim arasında geniş boşluk bırak (standartlar mm cinsinden söyler). Şebekeli kart tasarımını deneyimli kişilere bırak.
~ Şehir planı gibi. Önce binaları (parçaları) doğru yere koy. Yollar sonra kendiliğinden kolaylaşır.
ex: Bir yolun direnci 0,05 Ω, üstünden 2 A geçiyor. Kaç volt kaybolur, ne kadar ısı çıkar? | V = 2 × 0,05 = 0,1 V | P = 4 × 0,05 | Cevap: 0,1 V ve 0,2 W. Yolu kalınlaştır.
## Göndermeden önce
Kağıda 1:1 bas, parçaları üstüne koy. Yanlış kılıf en sık yapılan hatadır. Test noktaları bırak, ilk kartta mutlaka bir şey ölçeceksin.
r: Yerleşim her şeydir.; Kesintisiz toprak katmanı.; 1:1 çıktıyla kontrol et.
? 100 nF nereye konur? | Kartın köşesine | *Çipin besleme bacağının dibine | Konektörün yanına | :Aradaki her fazla milimetre onu yavaşlatır.
? PCB'de en önemli adım? | *Parçaların yerleşimi | Kart renginin seçimi | Bütün yolların eşit kalınlıkta olması | :Yerleşim iyiyse yollar neredeyse kendiliğinden çizilir.
? DRC ne yapar? | Devre fikrinin çalıştığını sınar | Kartı lehimler | *Tasarım kurallarını denetler | :Fazla yakın, fazla ince veya bağlanmamış yolları bulur.
