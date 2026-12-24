# Haberleşme: UART, I²C, SPI | 6
> Çipler de konuşur. Üç yaygın dil vardır.
t: |UART|I²C|SPI
t: Tel sayısı|2 (TX, RX)|2 (SDA, SCL)|4 (MOSI, MISO, SCK, CS)
t: Kaç cihaz?|2|100'den fazla|Her cihaz için bir CS
t: Hız|Yavaş|Orta|Çok hızlı
t: Örnek|GPS, Bluetooth|Ekran, algılayıcı|SD kart, renkli ekran
~ **UART** iki kişinin telefonla konuşması. **I²C** sınıf: öğretmen isimle seslenir, yalnız o öğrenci cevap verir. **SPI** ise öğretmenin yanına gidip omzuna dokunduğu öğrenciyle hızlıca konuşması.
## Bağlarken
- UART çaprazdır: birinin TX'i öbürünün RX'ine.
- UART'ta iki taraf da aynı hızda (baud) olmalı: 9600, 115200...
- I²C hatlarına artıya doğru 4,7 kΩ pull-up gerekir (çoğu modülde hazır).
- **Toprakları (GND) mutlaka birleştir.** En çok unutulan şey budur.
ex: 9600 baud UART her karakter için 10 bit yollar. Saniyede kaç karakter? | 9600 ÷ 10 | Cevap: Saniyede 960 karakter
## Uzaklar için
RS-485 (fabrika, 1 km), CAN (araba), Ethernet, WiFi, Bluetooth, LoRa (kilometrelerce, az veri).
r: UART iki kişilik, I²C adresli, SPI hızlı.; TX, RX'e gider.; Ortak GND olmadan konuşma olmaz.
? I²C cihazları nasıl ayırt edilir? | *Adresleriyle | Kablodaki sıralarıyla | Besleme gerilimleriyle | :Yönetici bir adres söyler, yalnız o cihaz cevap verir.
? UART'ta TX nereye bağlanır? | TX | *RX | GND | :Biri konuşur, öbürü dinler.
? İki kart konuşamıyor. İlk neye bakarsın? | Kartlar aynı marka mı? | Kablolar aynı renkte mi? | *GND ortak mı, hızlar aynı mı? | :Sorunların çoğu bu ikisinden çıkar.
