# Jeneratör ve DC makineler | 6
> Motoru elinle çevir, jeneratör olur. Makine aynıdır, yalnız enerjinin yönü değişir.
~ Bisiklette pedala basınca yokuşu çıkarsın. Yokuş aşağı inerken tekerlek pedalı çevirebilir. Aynı zincir, ters yön.
Küçük bir oyuncak motor al, uçlarına LED bağla ve mili hızla çevir. LED parlar. Bir santral kurdun bile.
## DC makinenin parçaları
- **Stator:** Duran bölüm. Manyetik alanı mıknatısla veya sargıyla oluşturur.
- **Rotor (endüvi):** Dönen, sargıları taşıyan bölüm.
- **Kolektör ve fırçalar:** Her yarım turda bağlantıyı ters çevirir. Motorda dönmeyi sürdürür, jeneratörde çıkışı tek yönlü yapar.
## Zıt EMK: motorun kendi freni
Dönen motor aynı zamanda jeneratör gibi çalışır ve kaynağa karşı bir gerilim üretir. Buna **zıt EMK** denir. Hız arttıkça büyür.
f: E = k × n | Üretilen gerilim hızla (n) artar. k makineye bağlıdır
f: I = (V − E) ÷ R | DC motorun akımı. R: sargı direnci
ex: Sargı direnci 1 Ω olan 12 V motor, tam hızda 10 V zıt EMK üretiyor. Akım? | (12 − 10) ÷ 1 | Cevap: 2 A
ex: Aynı motor sıkıştı, dönemiyor. | E = 0 | 12 ÷ 1 | Cevap: 12 A! Kısa sürede sargısı bozulur.
Sıkışan motorun ısınması ve kalkış akımının büyük olması bundandır.
## AC jeneratör (alternatör)
Santralde mıknatıs döner, sargılar durur. Böylece büyük akım fırçadan geçmek zorunda kalmaz. Frekansı hız belirler.
f: f = p × n ÷ 60 | p: çift kutup sayısı, n: hız (d/dk)
ex: 1 çift kutuplu jeneratör 50 Hz vermeli. Hızı? | n = 60 × 50 ÷ 1 | Cevap: 3000 d/dk. 30 çift kutuplu yavaş su türbini ise yalnız 100 d/dk döner.
Arabanın alternatörü de üç fazlı AC üretir. İçindeki diyotlar onu akü için DC'ye çevirir.
## Enerji kazandıran fren
Elektrikli araba yavaşlarken motoru jeneratör olur ve bataryayı doldurur. Buna **geri kazanımlı fren** denir.
!: Jeneratörü evde asla prize takma. Elektrik sokağa geri gider, hattı kesik sanan teknisyeni öldürebilir. Yetkili elektrikçinin taktığı transfer şalteri kullanılır. Benzinli jeneratörü yalnız açık havada çalıştır: egzozundaki karbonmonoksit kokusuzdur ve öldürür.
r: Motor ile jeneratör aynı makinedir.; Hız arttıkça zıt EMK akımı sınırlar.; Frekansı hız ve kutup sayısı belirler.
? Sıkışan DC motor neden çok akım çeker? | Kaynak gerilimi yükselir | Sargı direnci sıfıra iner | *Zıt EMK yoktur | :E = 0 olur, akımı yalnız küçük sargı direnci sınırlar.
? Kolektör ne yapar? | *Her yarım turda sargı bağlantısını çevirir | Rotoru soğutur | Trafo gibi gerilimi yükseltir | :Böylece kuvvet hep aynı yönde kalır.
? Jeneratör neden asla prize takılmaz? | Jeneratör fazla hızlı döner | Prizler yalnız DC ile çalışır | *Hatta çalışan insanları öldürebilir | :Gerilim sayacından sokağa çıkar, trafo onu bir de yükseltir.
