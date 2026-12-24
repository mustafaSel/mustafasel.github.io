# İlk program: LED yak söndür | 6
> Her Arduino programı iki bölümdür: bir kez yapılacaklar ve sonsuza kadar yapılacaklar.
c: void setup() {
c:   pinMode(13, OUTPUT);      // 13. bacak çıkış olsun
c: }
c:
c: void loop() {
c:   digitalWrite(13, HIGH);   // yak
c:   delay(1000);              // 1000 ms = 1 saniye bekle
c:   digitalWrite(13, LOW);    // söndür
c:   delay(1000);
c: }
~ **setup** sabah kalkınca yaptıkların: giyinmek, diş fırçalamak. **loop** gün boyu tekrar ettiğin iş.
## Satır satır
- **pinMode:** Bacağın konuşacak mı (OUTPUT) dinleyecek mi (INPUT)?
- **digitalWrite:** Uno'da HIGH = 5 V, LOW = 0 V.
- **delay:** Bekle. Birimi milisaniye.
- Her komutun sonunda **;** vardır. Unutursan derlenmez.
- // işaretinden sonrası nottur, çip okumaz.
## Yükleme
1. arduino.cc adresinden Arduino IDE'yi kur.
2. Kartı USB ile bağla.
3. Araçlar menüsünden kartını ve portu seç.
4. Kodu yapıştır, ok işaretine (Yükle) bas.
Kendi LED'ini bağlayacaksan: 13. bacak → 220 Ω → LED uzun bacak, kısa bacak → GND.
r: setup bir kez, loop sonsuz.; delay(1000) = 1 saniye.; Uno'da HIGH 5 V, LOW 0 V.
? loop ne kadar çalışır? | Bir kez | *Durmadan tekrar eder | 13 kez | :Enerji kesilene kadar her seferinde başa döner.
? Saniyede iki kez yanıp sönmesi için delay kaç olmalı? | *250 | 1000 | 2 | :Yak 250 + söndür 250 = 500 ms, saniyede 2 tur.
? pinMode(8, INPUT) ne yapar? | *8. bacağı dinleyici yapar | 8. bacağa 5 V verir | 8 ms bekler | :INPUT, bacağın dışarıdan gerilim okuyacağı anlamına gelir.
