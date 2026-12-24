# Sinyaller ve Fourier | 6
> Tekrar eden her dalga, farklı hızda sinüslerin toplamıdır.
~ Bir makine meyve suyunu tadıp "yarısı elma, biraz havuç, azıcık zencefil" diyebiliyor. Fourier dönüşümü sesin tarifini böyle çıkarır.
@w fourier
Harmonik sayısını artır: birkaç sinüs toplanınca nasıl kare dalgaya benziyor, gör.
Kare dalga = temel frekans + üçte bir büyüklükte 3. harmonik + beşte bir büyüklükte 5. harmonik + ...
ex: 50 Hz kare dalganın temel sinüsü 12 V tepe. 3. ve 5. harmoniğin büyüklüğü ve frekansı? | 3.: 12 ÷ 3 = 4 V, 150 Hz | 5.: 12 ÷ 5 = 2,4 V, 250 Hz | Cevap: 150 Hz'de 4 V, 250 Hz'de 2,4 V
## Zaman ve frekans
Aynı sinyalin iki fotoğrafı vardır. **Osiloskop** zamanı, **spektrum analizörü** frekansı gösterir. Bozuk bir rulman zamanda karmaşık görünür, frekansta tek bir çubuk olarak öne çıkar.
## Neler yapar?
- MP3 ve JPEG: duyulmayan ve görülmeyen frekansları atar.
- Ses tanıma, gürültü önleyen kulaklık
- 4G, 5G, WiFi: veriyi yüzlerce frekansa böler
- MR cihazı: görüntüyü frekanslardan kurar
**FFT**, bu hesabı bilgisayarda çok hızlı yapan yöntemdir.
## Harmonik sorunu
Adaptör ve sürücüler şebekeden düzgün sinüs değil, sivri akım çeker. İçindeki 150 Hz, 250 Hz parçalar nötr kabloyu ve trafoyu ısıtır.
r: Tekrar eden her sinyal sinüslerin toplamıdır.; Sivri köşe, yüksek frekans demektir.; FFT frekans fotoğrafını çeker.
? 1 kHz kare dalgada hangisi bulunur? | 2 kHz | *3 kHz | 4 kHz | :Simetrik kare dalgada yalnız tek katlar vardır.
? Frekans çubuklarını hangi alet gösterir? | Multimetre | *Spektrum analizörü | Ampermetre | :Osiloskop ise aynı sinyali zaman içinde gösterir.
? JPEG resmi nasıl küçültür? | *Gözün az fark ettiği frekansları atarak | Resmin kenarlarını keserek | Resmi siyah beyaz yaparak | :Kimsenin fark etmediği ince ayrıntılar çok yer kaplar.
