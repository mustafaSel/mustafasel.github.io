# MOSFET | 5
> Akımla değil gerilimle açılan musluk. Bugünkü bütün çiplerin yapı taşı.
Bacakları: **kapı (gate)**, **savak (drain)**, **kaynak (source)**. Kapı yalıtılmıştır, sürekli akım çekmez. Sadece üstündeki gerilime bakar.
@sim mosfet
~ BJT, kolunu sürekli bastırman gereken musluktur. MOSFET ise ışık düğmesi gibidir: bir kere çevirdin mi öyle kalması için güç harcamaz.
## Neden motor ve LED şeritte hep MOSFET?
Açıkken direnci çok düşüktür, örneğin 0,02 Ω. 5 A akarken ısı = 25 × 0,02 = 0,5 W. Aynı işi yapan BJT'de birkaç watt kaybolur.
ex: 0,05 Ω'luk MOSFET'ten 4 A geçiyor. Isı? | P = I² × R | 16 × 0,05 | Cevap: 0,8 W. Soğutucusuz TO-220 kılıf yaklaşık 75 °C'ye ısınır, eli yakar. Küçük bir soğutucu tak.
## Dikkat edilecekler
- Kapı eşiği: 5 V veya 3,3 V ile sürüyorsan **logic level** tip seç (5 V için örnek: IRLZ44N). IRF540 gibi modeller tam açılmak için 10 V ister.
- Kapı ile toprak arasına 10 kΩ koy. Yoksa boşta kalan kapı kendi kendine açılır.
- Bobinli yükte koruma diyodu şart.
- Kapı, statik elektrikle delinir. Bacaklarına dokunmadan önce topraklanmış metale dokun.
r: Gerilimle çalışır, kapısı sürekli akım çekmez.; Düşük RDS(on), az ısı demektir.; Kapıyı boşta bırakma.
? MOSFET'i ne açar? | Savak akımı | Beyz akımı | *Kapı-kaynak gerilimi | :Kapı yalıtılmıştır, yalnız gerilime bakar.
? 10 A akım, 0,01 Ω açık direnç. Isı? | 0,1 W | *1 W | 10 W | :P = I² × R = 100 × 0,01.
? Kapıya neden 10 kΩ ile toprak bağlanır? | *Sinyal yokken kapalı kalsın diye | Motorun akımını sınırlasın diye | Daha hızlı açılsın diye | :Boşta kalan kapı gürültü toplar, kendi kendine açılabilir.
