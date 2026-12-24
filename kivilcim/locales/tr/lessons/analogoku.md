# Analog okuma ve PWM | 5
> Dünya sadece var-yok değildir. analogRead ölçer, analogWrite kısar.
c: void setup() {
c:   Serial.begin(9600);            // bilgisayarla konuş
c:   pinMode(9, OUTPUT);
c: }
c: void loop() {
c:   int deger = analogRead(A0);    // 0 - 1023
c:   int parlak = map(deger, 0, 1023, 0, 255);
c:   analogWrite(9, parlak);        // 0 - 255 PWM
c:   Serial.println(deger);
c:   delay(50);
c: }
Potansiyometrenin uçları 5 V ve GND'ye, ortası A0'a. Çevirdikçe LED'in parlaklığı değişir.
- **analogRead:** 0 V → 0, 5 V → 1023 (10 bit).
- **analogWrite:** Aslında PWM. 0 kapalı, 255 tam açık. Uno'da yalnız yanında ~ işareti olan bacaklarda çalışır.
- **map:** Bir aralığı başka aralığa çevirir.
- **Serial.println:** Değeri bilgisayar ekranına yazar. Hata ararken en iyi dostun.
## LM35 ile termometre
c: float volt = analogRead(A0) * 5.0 / 1024.0;
c: float derece = volt * 100.0;     // derece başına 10 mV
ex: analogRead 51 verdi. Sıcaklık? | 51 × 5 ÷ 1024 = 0,249 V | 0,249 × 100 | Cevap: yaklaşık 25 °C
x: 5 yerine 5.0 yazmayı unutmak. Tam sayıyla yapılan bölmede virgülden sonrası atılır.
r: analogRead 0 - 1023, analogWrite 0 - 255.; PWM bacakları ~ işaretlidir.; Serial ile değerleri gör.
? analogRead 512 okudu (5 V). Gerilim yaklaşık? | 5 V | *2,5 V | 0,5 V | :512, 1024'ün yarısıdır.
? analogWrite(9, 127) ile LED nasıl ışık verir? | *Yaklaşık yarı güçte | Tam güçte | Hiç ışık vermez | :127, 255'in yaklaşık yarısıdır.
? Serial.println ne işe yarar? | Değeri başka bir bacağa yollar | Değeri kalıcı hafızaya yazar | *Değeri bilgisayar ekranında gösterir | :Yazıyı USB kablosundan yollar.
