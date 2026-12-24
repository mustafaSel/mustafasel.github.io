# Çıkış çoğaltma: 74HC595 ve sürücüler | 6
> Bacakların mı bitti? Tek çip, 3 bacağa karşılık 8 yeni çıkış verir. Ağır yük için yanına sürücü koyarsın.
## Kaydırmalı yazmaç nasıl çalışır?
~ İnsanlar sıraya dizilmiş kutu taşıyor. Her alkışta herkes kutusunu yanındakine verir. 8 alkış sonra 8 kutu yerindedir. Sonra biri "göster!" der, herkes kutusunu aynı anda kaldırır.
74HC595 senden üç tel ister:
- **DATA (SER):** Sıradaki bit, 0 veya 1.
- **CLOCK (SRCLK):** Alkış. Her darbe her şeyi bir adım kaydırır.
- **LATCH (RCLK):** "Göster!" 8 çıkış birlikte değişir.
c: byte desen = B10101010;
c: digitalWrite(LATCH, LOW);
c: shiftOut(DATA, CLOCK, MSBFIRST, desen);
c: digitalWrite(LATCH, HIGH);   // 8'ini birden göster
Taşan ucu (QH′) ikinci çipin DATA'sına bağlarsan 16 çıkışın olur, yine 3 bacakla.
ex: 40 LED için kaç 74HC595 ve kaç Arduino bacağı gerekir? | 40 ÷ 8 = 5 çip | Üç tel ortaktır | Cevap: 5 çip ve 3 bacak
## Akıma dikkat
Çipin tamamı yaklaşık 70 mA taşıyabilir. Bu, 8 LED'in ne kadar parlak olabileceğini sınırlar.
ex: 5 V'ta 8 kırmızı LED (2 V), hepsi aynı anda ışık veriyor. Çipin toplamı 64 mA civarında kalsın. Direnç? | 64 ÷ 8 = LED başına 8 mA | (5 − 2) ÷ 0,008 = 375 Ω | Cevap: Her LED'e 390 Ω
## Büyük yükler için sürücüler
t: Parça|Ne yapar?
t: ULN2003|Tek çipte 7 transistör, çıkış başına en çok yaklaşık 500 mA, koruma diyotları içinde
t: TPIC6B595|Çıkışları güçlü kaydırmalı yazmaç, her biri yaklaşık 150 mA
t: TB6612, L298N|Motor için H köprüsü, yönü ve hızı ayarlar
t: MAX7219|64 LED veya 8 rakam sürer, akımı kendi sınırlar
Bu çıkışların çoğu **aşağı**, toprağa çeker. Yani yük, artı ile çıkış arasına konur.
x: 8 LED'in hepsine tek direnç koymak. Işık veren LED sayısı arttıkça hepsi kısılır. Her LED'in kendi direnci olmalı.
r: DATA, CLOCK, LATCH: 3 bacak, 8 çıkış.; Çipler zincirlenebilir.; Mantık çipi sinyal verir, sürücü güç verir.
? 74HC595'in LATCH teli ne yapar? | Bütün çıkışları siler | *8 biti çıkışlarda aynı anda gösterir | Sıradaki biti yollar | :Bitler içeride kayarken çıkışlar durur. LATCH hepsini birlikte yeniler.
? Zincirlenmiş 2 adet 74HC595 kaç çıkış verir? | 8 | *16 | 256 | :Çip başına 8, yine 3 bacakla.
? Mikrodenetleyiciyle 12 V'luk küçük röleler süreceksin. Hangi parça uygun? | Tek başına 74HC595 | *ULN2003 | 100 nF kondansatör | :Yüzlerce miliamper taşır, koruma diyotları da içindedir.
