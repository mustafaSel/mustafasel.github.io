# Gürültü ve temiz sinyal | 5
> Gürültü, istemediğin elektriktir. Tamamen bitmez, ama susturulur.
~ Kalabalık lokantada fısıldayanı duymaya çalışmak. Ya arkadaşın bağıracak, ya lokanta susacak, ya da yanına oturacaksın. Elektronikte de aynı üç çare vardır.
## Nereden gelir?
- Şebekeden 50 Hz uğultu
- Motor, röle ve anahtarlamalı kaynakların kıvılcımları
- Yakındaki telefon ve radyo
- Isı yüzünden parçaların kendi hışırtısı
## Çareler
1. Her çipin beslemesine en yakın yere **100 nF** kondansatör.
2. Kısa ve kalın toprak yolu. Motor akımı ile algılayıcı aynı toprak telini paylaşmasın.
3. Sinyal kablosunu **bükümlü** veya **ekranlı** yap.
4. Sinyali kaynağın dibinde yükselt, sonra taşı.
5. Alçak geçiren filtre koy.
6. **Fark sinyali** kullan: iki telden birbirinin tersini yolla. Gürültü ikisine aynı biner, çıkarınca kaybolur. USB, Ethernet ve CAN böyle çalışır.
ex: Gürültü iki tele de 0,3 V ekliyor. Teller +1 V ve −1 V taşıyor. Alıcı ne görür? | A teli: 1 + 0,3 = 1,3 V | B teli: −1 + 0,3 = −0,7 V | 1,3 − (−0,7) | Cevap: 2 V. Gürültü kayboldu.
r: Her çipin dibine 100 nF.; Güç toprağı ile sinyal toprağını ayır, tek noktada birleştir.; Fark sinyali gürültüyü siler.
? Çipin yanına konan standart kondansatör? | 1 pF | 1 F | *100 nF | :Hızlı olacak kadar küçük, işe yarayacak kadar büyük.
? Ethernet kablosu neden bükümlü çiftlerden oluşur? | *Gürültü iki tele eşit binsin, silinsin diye | Kablo daha kısa olsun diye | Daha çok akım geçsin diye | :Alıcı yalnız iki telin farkına bakar.
? Türkiye'de şebekeden gelen uğultu kaç Hz'dir? | 5 Hz | *50 Hz | 5000 Hz | :Ve katları: 100, 150 Hz gibi.
