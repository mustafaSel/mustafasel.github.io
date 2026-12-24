# Motorlar | 6
> Mıknatıs mıknatısı kovalar, mil döner.
t: Motor|Nasıl çalışır?|Nerede?
t: Fırçalı DC|Fırça akımı sırayla çevirir|Oyuncak, silecek
t: Fırçasız (BLDC)|Elektronik sırayla sürer|Drone, elektrikli araç, fan
t: Step|Adım adım döner|3B yazıcı
t: Servo|Söylenen açıya gider|Robot kol
t: Asenkron (AC)|Dönen alan rotoru sürükler|Fabrika, pompa, asansör
@sim hkopru
Uçları ters çevir, motor ters döner. Dört anahtarla yapılan bu devreye **H köprüsü** denir (L298N, TB6612 gibi hazır çipler vardır).
## Asenkron motor
Üç faz, sargılarda dönen bir manyetik alan oluşturur. Rotor peşinden koşar ama hep biraz geride kalır. Bu geride kalmaya **kayma** denir. Yetişseydi alan kesilmez, kuvvet de olmazdı.
f: ns = 60 × f ÷ p | Alanın devri (d/dk). f: frekans, p: çift kutup sayısı
ex: 50 Hz, 2 çift kutup | 60 × 50 ÷ 2 | Cevap: 1500 d/dk. Motor yükte yaklaşık 1450 döner
ex: Bu motorun kayması yüzde kaç? | (1500 − 1450) ÷ 1500 | 0,033 × 100 | Cevap: yaklaşık %3,3
Hızı değiştirmenin modern yolu frekansı değiştirmektir: **frekans sürücüsü (inverter)**. Klimadaki "inverter" yazısı da budur.
Şebekeye doğrudan bağlanan motor kalkarken normalin **5 - 8 katı** akım çeker. Işıkların bir an kısılması bundandır.
!: Şebekeye bağlı motora dokunma, içini açma. Habersiz çalışabilir, kolunu ve saçını kapar. Kapatıldıktan sonra bile kondansatörü çarpabilir.
r: DC motorda uçları çevir, yön değişir.; ns = 60f/p.; Kalkış akımı çok yüksektir.
? 50 Hz, 1 çift kutup: alan devri? | 1500 | *3000 | 1000 | :ns = 60 × f ÷ p = 60 × 50 ÷ 1.
? 3B yazıcıda hangi motor kullanılır? | Asenkron | *Step | Üniversal | :Tam ölçülü adımlarla döner, konumu hep bellidir.
? Asenkron motorda kayma nedir? | *Rotorun dönen alandan geride kalması | Kayışın kasnakta kayması | Milin yük altında eğilmesi | :Geride kalmasa kuvvet oluşmazdı.
