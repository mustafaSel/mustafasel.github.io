# Op-amp nedir? | 6
> Op-amp, iki girişi arasındaki minicik farkı yüz binlerce kat büyüten çiptir.
İki girişi (+ ve −), bir çıkışı vardır. Tek başına kullanınca fark azıcık bile olsa çıkış hemen tavana veya tabana yapışır. İşe yarar hale gelmesi için çıkışın bir kısmı eksi girişe geri verilir: **negatif geri besleme**.
~ Araba sürerken direksiyonu sürekli düzeltirsin. Yoldan biraz kayınca ters yöne çevirirsin. Op-amp da çıkışını sürekli düzeltip iki girişini eşit tutmaya çalışır.
## İki altın kural
1. Girişlere **akım girmez**.
2. Negatif geri besleme varsa iki giriş **aynı gerilimdedir**.
Bu iki cümleyle op-amp devrelerinin çoğunu çözersin.
@sim opamp
## İki temel devre
f: Evirmeyen: kazanç = 1 + Rf ÷ Rg | Sinyal + girişine gelir
f: Eviren: kazanç = − Rf ÷ Rg | Sinyal direnç üzerinden − girişine gelir
ex: Rf = 9 kΩ, Rg = 1 kΩ, evirmeyen, giriş 0,2 V | 1 + 9 = 10 | 0,2 × 10 | Cevap: 2 V
ex: Kazanç 3 olsun, elinde Rg için 10 kΩ var. Rf? | 3 = 1 + Rf ÷ 10k | Rf ÷ 10k = 2 | Cevap: 20 kΩ
**Gerilim izleyici:** Çıkışı doğrudan − girişine bağla. Kazanç 1'dir. "Boşa mı?" deme: girişten akım çekmez ama çıkışa akım verir. Zayıf sinyalin korumasıdır.
x: Çıkışın beslemeyi aşacağını sanmak. 5 V ile beslenen op-amp 7 V veremez, tavana yapışır.
@tool opamp
@task gainThree
r: Girişe akım girmez, geri beslemede girişler eşittir.; Kazancı iki direnç belirler.; Çıkış beslemeyi aşamaz.
? Evirmeyen, Rf = 4k, Rg = 1k: kazanç? | 4 | *5 | −4 | :Kazanç = 1 + Rf ÷ Rg = 1 + 4.
? Eviren, Rf = 10k, Rg = 2k: kazanç? | *−5 | 6 | 5 | :−10 ÷ 2. Eksi, çıkışın ters döndüğünü söyler.
? Gerilim izleyicinin kazancı? | 0 | *1 | Sonsuz | :Çıkış girişle aynıdır ama çok daha fazla akım verebilir.
