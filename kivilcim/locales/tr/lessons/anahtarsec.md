# Röle mi, SSR mi, MOSFET mi? | 6
> Yükü açıp kapatan birkaç parça vardır. Hangisi gerektiğini yük, hız ve yalıtım belirler.
~ Bakkala gitmek, ev taşımak, yarışmak: bisiklet, kamyon, spor araba. Hiçbiri "en iyisi" değildir. Doğrusu işe göre değişir.
t: |BJT / MOSFET|Röle|SSR (triyaklı)
t: Yük|DC|AC ve DC|Genelde yalnız AC
t: Hız|Çok hızlı|Yavaş (10 ms)|Yarım dalga (50 Hz'de en çok 10 ms)
t: Yalıtım|Yok|Var|Var
t: Ses|Sessiz|Tık eder|Sessiz
t: Açıkken kayıp|Az|Yok denecek kadar az|Yaklaşık 1 - 1,5 V, bu yüzden ısınır
t: Ömür|Çok uzun|Kontağı aşınır|Çok uzun
@sim role
## Optokuplör: ışıkla konuşmak
İçinde bir yanda LED, öbür yanda ışığa duyarlı transistör vardır. İki tarafı birleştiren tel yoktur, yalnız ışık vardır. PC817 yaygın bir örnektir.
~ Ayrı odalardaki iki kişi camdan el feneriyle işaretleşir. Birbirini anlarlar ama dokunamazlar.
SSR'nin içinde de aynı numara vardır: senin 5 V'un küçük bir LED'e ışık verdirir, öbür tarafta bir **triyak** AC'yi açar.
ex: SSR'den 10 A geçiyor, üstünde 1,2 V kalıyor. Isı? | P = V × I | 1,2 × 10 | Cevap: 12 W. Büyük soğutucu ister.
ex: 0,05 Ω'luk röle kontağından aynı 10 A geçiyor. | P = I² × R | 100 × 0,05 | Cevap: Bu değerle 5 W. Sağlam kontakta çok daha az, yıpranmış kontakta daha fazladır.
## Hızlı seçim
- LED şerit, küçük DC motor, PWM: **MOSFET**.
- Günde birkaç kez açma, her tür yük, yalıtım: **röle**.
- Dakikada birçok kez ısıtıcı kontrolü, sessiz: **SSR**.
x: Triyaklı SSR'yi DC yükte kullanmak. Triyak ancak akım sıfıra inince kapanır. DC sıfıra inmez, bir kere açılınca açık kalır. DC için DC tipi SSR gerekir.
!: SSR kapalıyken bile az akım kaçırır, yük tarafı hiçbir zaman tam ölü değildir. Bozulan SSR çoğunlukla AÇIK konumda kalır. Güvenliği tek başına ona bırakma, şebeke bağlantısını da yetkili elektrikçiye yaptır.
r: DC ve hız: MOSFET.; Yalıtım ve seyrek açma: röle.; AC, sessiz ve sık açma: soğutuculu SSR.
? LED şerit PWM ile kısılacak. Hangi anahtar? | Röle | *MOSFET | Triyaklı SSR | :Yalnız MOSFET yeterince hızlıdır ve DC'ye uygundur.
? Optokuplörde sinyal karşıya nasıl geçer? | *Işık olarak | Manyetik alan olarak | İnce bir telden | :Bir LED, bir ışık algılayıcı, arada elektriksel hiçbir bağ yok.
? SSR'ye neden güvenlik anahtarı olarak güvenilmez? | Yalnız 1000 V'un üstünde çalışır | Göz için fazla hızlıdır | *Kapalıyken kaçırır, bozulunca açık kalabilir | :Güvenlik için fiziksel bir ayırma gerekir.
