# Boole cebri ve Karnaugh haritası | 7
> Ne kadar az kapı kullanırsan devren o kadar ucuz, hızlı ve sağlam olur. İşte sadeleştirmenin yolu.
Mantıkta VE (AND) çarpma gibi (A·B), VEYA (OR) toplama gibi (A + B) yazılır. Çizgi veya kesme DEĞİL (NOT) demektir: A′ "A değil" diye okunur.
~ "Yağmur yağıyor ve dışarıdaysam, ya da yağmur yağıyor ve dışarıda değilsem şemsiyemi alırım." Dışarıda olup olmaman bir şey değiştirmiyor. Kısası: "Yağmur yağıyorsa şemsiyemi alırım."
## İşe yarayan kurallar
t: Kural|Sözle
t: A·1 = A, A + 0 = A|Bunlar bir şey değiştirmez
t: A·0 = 0, A + 1 = 1|Bunlar her şeye karar verir
t: A + A′ = 1|İkisinden biri hep doğrudur
t: A·B + A·B′ = A|B düşer, şemsiyedeki gibi
t: (A·B)′ = A′ + B′|De Morgan: çizgi kırılır, VE, VEYA olur
t: (A + B)′ = A′·B′|De Morgan: çizgi kırılır, VEYA, VE olur
ex: A·B + A·B′ + A′·B ifadesini sadeleştir | İlk ikisi: A·(B + B′) = A | A + A′·B = A + B | Cevap: A + B. Tek bir OR kapısı!
## Karnaugh haritası: gözle sadeleştirme
Doğruluk tablosunu bir kareye yaz. Komşu kutular yalnız tek değişkende farklı olmalıdır, bu yüzden sıra 00, 01, 11, 10'dur.
t: AB \ C|0|1
t: 00|0|0
t: 01|0|1
t: 11|1|1
t: 10|0|1
1. Komşu 1'leri 1, 2, 4 veya 8'li gruplar halinde çevrele. Grubu olabildiğince büyük yap.
2. Bir kutu birden çok grupta olabilir. Kenarlar da birbirinin komşusudur.
3. Her grupta değişen değişkeni at, aynı kalanları tut.
4. Grupları VEYA ile birleştir.
ex: Yukarıdaki haritayı oku. | 11 satırı dolu: A = 1, B = 1, C değişiyor: A·B | C = 1, 01 ve 11 satırları: B·C | C = 1, 11 ve 10 satırları: A·C | Cevap: A·B + B·C + A·C. Bu bir çoğunluk oylamasıdır: en az iki giriş 1 ise 1.
@sim kapilar
x: Satırları 00, 01, 10, 11 diye sıralamak. 01 ile 10 arasında iki değişken birden değişir, komşuluk da cevap da yanlış çıkar.
r: A·B + A·B′ varsa geriye yalnız A kalır.; De Morgan, VE'yi VEYA'ya çevirir.; Karnaugh haritasında en büyük grubu ara.
? A + A′ neye eşittir? | 0 | *1 | A | :Bir şey ya doğrudur ya değildir. Biri hep geçerlidir.
? De Morgan'a göre (A·B)′ neye eşittir? | A′·B′ | *A′ + B′ | A + B | :Çizgi kırılır, VE, VEYA'ya döner.
? Karnaugh haritasında satırlar hangi sırayla gider? | 00, 01, 10, 11 | *00, 01, 11, 10 | 11, 10, 01, 00, sıra önemsiz | :Her adımda yalnız bir değişken değişebilir.
