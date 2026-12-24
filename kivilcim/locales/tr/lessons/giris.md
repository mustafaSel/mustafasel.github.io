# Buton okumak ve karar vermek | 6
> Programın gözü ve aklı: oku, eğer şöyleyse böyle yap.
c: const int BUTON = 2;
c: const int LED = 13;
c:
c: void setup() {
c:   pinMode(BUTON, INPUT_PULLUP);  // içeriden artıya çekili
c:   pinMode(LED, OUTPUT);
c: }
c:
c: void loop() {
c:   if (digitalRead(BUTON) == LOW) {   // basılı mı?
c:     digitalWrite(LED, HIGH);
c:   } else {
c:     digitalWrite(LED, LOW);
c:   }
c: }
Butonun bir ucu 2. bacağa, öbürü GND'ye.
## Pull-up neden gerekli?
Boştaki bacak havada sallanan anten gibidir, rastgele 0 ve 1 okur. **INPUT_PULLUP** onu içeriden bir dirençle 5 V'a bağlar. Basmazsan 1, basınca GND'ye değer ve **0** okur. Mantık ters: basılı = LOW.
~ Kapıyı hafifçe kapalı tutan yay gibi. İtmezsen kapalı durur, itince açılır. Yay olmasa rüzgarda çarpar durur.
## delay tuzağı
delay sırasında çip uyur, butonu görmez. İki işi birden yapacaksan **millis()** kullan: "Son değişimden beri 1000 ms geçti mi?" diye saate bak.
c: unsigned long son = 0;
c: void loop() {
c:   if (millis() - son >= 1000) {
c:     son = millis();
c:     digitalWrite(13, !digitalRead(13));  // tersine çevir
c:   }
c:   // burada başka işler de yapılır
c: }
x: **=** ile **==** karıştırmak. Tek eşittir "ata", çift eşittir "eşit mi?" demektir.
r: if ile karar ver.; INPUT_PULLUP'ta basılı = LOW.; Bekletmeden saymak için millis.
? INPUT_PULLUP kullanan butona basılınca okunan? | Rastgele bir değer | HIGH | *LOW | :Basınca bacak GND'ye bağlanır.
? == ne demektir? | *Eşit mi? | Değeri ata | İkisini topla | :Tek = değer atar.
? delay sırasında buton basışı ne olur? | İki kere sayılır | Sıraya girer | *Kaçırılabilir | :Program o anda butona bakmıyordur.
