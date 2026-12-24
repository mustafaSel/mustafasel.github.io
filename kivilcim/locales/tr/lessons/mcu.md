# Mikrodenetleyici nedir? | 5
> Tırnak kadar bir çipin içinde tam bir bilgisayar.
İçinde işlemci, hafıza ve dış dünyaya açılan bacaklar (pin) vardır. Çamaşır makinesi, kumanda, oyuncak, araba... hepsinde bulunur.
~ Dizüstü bilgisayar üniversite profesörüdür, her işi yapar ama pahalıdır. Mikrodenetleyici ise kapıdaki güvenliktir: tek işi bilir, hiç uyumaz, az yer.
t: Kart|Özelliği|Kime uygun?
t: Arduino Uno|5 V, basit, bol örnek|İlk başlayan
t: ESP32|WiFi, Bluetooth, hızlı, 3,3 V|İnternete bağlı işler
t: Raspberry Pi Pico|Hızlı, ucuz, MicroPython, 3,3 V|Python seven
t: STM32|Profesyonel, 3,3 V|Mühendislik işleri
**Raspberry Pi** (Pico olmayan) farklıdır: Linux çalıştıran küçük bir bilgisayardır, mikrodenetleyici değil.
## Bacakların sınırı
Arduino Uno'nun bir bacağı önerilen en çok **20 mA** verir. Bir LED'i sürer, motoru **süremez**. Motor için MOSFET veya sürücü kartı gerekir.
ex: 5 V'luk sinyali bölücüyle 3,3 V'luk ESP32'ye vereceksin. R1 = 1 kΩ, R2 = 2 kΩ. Uygun mu? | 5 × 2 ÷ (1 + 2) | Cevap: 3,3 V. Evet, tam yerinde.
x: 5 V'luk sinyali 3,3 V'luk ESP32'ye doğrudan vermek. Çip bozulabilir. Gerilim bölücü veya seviye çevirici kullan.
r: Mikrodenetleyici = işlemci + hafıza + bacaklar.; Bir bacak ancak LED kadar akım verir.; Gerilim seviyesine dikkat: 5 V mu, 3,3 V mu?
? Arduino bacağına motor doğrudan bağlanır mı? | Evet, kablo kısaysa | Evet, her küçük motor olur | *Hayır, motor bacağın verebileceğinden çok akım ister | :Bacak aşırı yüklenir ve bozulabilir.
? WiFi'li proje için uygun kart? | Klasik Arduino Uno (R3) | *ESP32 | 555 zamanlayıcı | :WiFi ve Bluetooth çipin içindedir.
? ESP32'nin bacakları kaç voltla çalışır? | 12 V | 5 V | *3,3 V | :Kart 5 V ile beslenebilir ama bacakları 3,3 V'tur.
