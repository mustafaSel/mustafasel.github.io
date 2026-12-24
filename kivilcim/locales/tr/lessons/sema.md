# Şema okumak | 5
> Devre şeması, elektroniğin haritasıdır. Parçaların resmi değil, sembolü çizilir.
~ Metro haritası gibi. Gerçek mesafeyi göstermez, neyin neye bağlı olduğunu gösterir.
@w sembol
## Okuma kuralları
- Düz çizgi teldir. Telin uzunluğu ve kıvrımı önemsizdir.
- İki çizgi kesişiyor ve **nokta varsa** bağlıdır. Nokta yoksa üst üste geçiyordur.
- Artı besleme genelde üstte, toprak (GND) alttadır.
- Sinyal soldan girer, sağdan çıkar.
- Aynı isimli iki nokta (örneğin iki GND) aralarında çizgi olmasa da birbirine bağlıdır.
## Harfler
t: Harf|Parça
t: R|Direnç
t: C|Kondansatör
t: L|Bobin
t: D|Diyot, LED
t: Q|Transistör
t: U veya IC|Çip (entegre)
t: S veya SW|Anahtar
R1, R2, R3 diye giden sayılar sadece sıra numarasıdır.
r: Şemada önemli olan bağlantıdır, uzaklık değil.; Kesişmede nokta varsa bağlı, yoksa değil.; Bütün GND'ler aynı noktadır.
? Şemada iki tel kesişiyor, nokta yok. Bağlılar mı? | *Hayır | Evet | Yalnız aynı renkteyse | :Nokta bağlantı demektir.
? Q harfi hangi parçayı gösterir? | Direnç | *Transistör | Kondansatör | :R direnç, C kondansatör, Q transistördür.
? Şemadaki tel uzunluğu neyi anlatır? | *Hiçbir şeyi | Gerçek kablo boyunu | Telin direncini | :Çizgiler yalnız şema düzgün dursun diye uzun veya kısa çizilir.
