# Fazör ve karmaşık sayı, korkmadan | 7
> Fazör, dalganın iki şeyini gösteren bir oktur: ne kadar büyük olduğunu ve ne kadar önde veya geride olduğunu.
İki dalgayı nokta nokta toplamak yorucudur. İki oku toplamak kolaydır. Bütün numara budur.
~ Birine "3 adım doğuya, sonra 4 adım kuzeye yürü" de. Başladığı yerden 7 değil 5 adım uzakta olur. Yön önemlidir. AC değerlerinin de yönü vardır, buna **faz** deriz.
@w faz
## Oku çizmek
- Okun boyu dalganın büyüklüğüdür.
- Okun açısı zamanlamasıdır. Direnç sağa bakar (0°).
- Bobin dümdüz yukarı bakar (+90°).
- Kondansatör dümdüz aşağı bakar (−90°).
## j nereden çıktı?
"Sola çeyrek tur dön" demenin kısa bir yolu lazım. Mühendisler buna **j** yazar. Hepsi bu. İki kere dönersen arkana bakarsın, yani j × j = −1. Matematik kitaplarında aynı şeyin adı i'dir. Elektronikte i zaten akım için kullanılır.
f: Z = R + jX | R sağa, X yukarı (bobin) veya aşağı (kondansatör) bakar
f: \|Z\| = √(R² + X²) ve tan φ = X ÷ R | Okun boyu ve açısı
ex: R = 30 Ω, XL = 40 Ω seri. Z'yi yaz, boyunu ve açısını bul. | Z = 30 + j40 | Boy: √(900 + 1600) = 50 Ω | Açı: tan φ = 40 ÷ 30, yani φ ≈ 53° | Cevap: 50 Ω, 53°. Akım gerilimden 53° geridedir.
ex: Aynı devre 100 V AC'de. Akım ve her parçadaki gerilim? | I = 100 ÷ 50 = 2 A | R üstünde: 2 × 30 = 60 V | L üstünde: 2 × 40 = 80 V | Kontrol: √(60² + 80²) = 100 V | Cevap: 2 A, 60 V ve 80 V
Gördün mü? 60 + 80, 100 etmez ama oklar üçgeni yine kapatır. Kirchhoff kuralı hâlâ doğrudur, yalnız oklarla.
## Toplama ve çarpma
- **Toplarken:** Sağa bakanları kendi arasında, yukarı bakanları kendi arasında topla. (30 + j40) + (10 − j10) = 40 + j30.
- **Çarparken:** Boyları çarp, açıları topla.
- **Bölerken:** Boyları böl, açıları çıkar.
ex: R = 40 Ω, XL = 50 Ω, XC = 20 Ω seri | Z = 40 + j50 − j20 = 40 + j30 | √(1600 + 900) | Cevap: Boy 50 Ω, açı yaklaşık 37°
x: AC'de ölçtüğün gerilimleri düz toplamak. Multimetre okun yalnız boyunu gösterir, yönünü göstermez.
r: Fazör, boy ve açıdır.; j, "çeyrek tur dön" demektir.; Bobin +j, kondansatör −j.
? Bir oku j ile çarpmak ne yapar? | Yok eder | Boyunu iki katına çıkarır | *Çeyrek tur döndürür | :Sola 90 derece döner, boyu değişmez.
? Z = 6 + j8. Z'nin boyu? | 14 Ω | *10 Ω | 2 Ω | :Okun boyu: √(36 + 64) = √100.
? Kondansatörün empedansında reaktans nasıl yazılır? | +jXC | *−jXC | j olmadan XC | :Kondansatörün oku aşağı bakar.
