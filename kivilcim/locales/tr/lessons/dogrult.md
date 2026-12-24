# Doğrultucu: AC'den DC'ye | 6
> Klasik adaptörün içinde dört adım vardır: küçült, tek yöne çevir, düzleştir, sabitle.
## 1. Yarım dalga
Bir diyot, dalganın eksi yarısını keser. Kolaydır ama dalganın yarısı hiç kullanılmaz.
@sim yarim
## 2. Köprü (tam dalga)
Dört diyot, eksi yarıyı da ters çevirip kullanır. Hangi uç artı olursa olsun akım çıkışa hep aynı yönden gelir.
@sim kopru
Anahtarı kapatıp kondansatörü ekle. Tepeler arasındaki çukurlar dolar.
~ Kondansatör, su kesilince devreye giren depodur. Musluk kesik kesik aksa da sen düzenli su alırsın.
f: Dalgalanma ≈ I ÷ (2 × f × C) | Köprüde. I yük akımı, f = 50 Hz
ex: 100 mA yük, 1000 µF | 0,1 ÷ (2 × 50 × 0,001) | Cevap: 1 V dalgalanma
ex: 9 V RMS trafo bir köprüyü besliyor. Kondansatör kaç volta dolar? | Tepe: 9 × 1,414 = 12,7 V | İki diyot 1,4 V alır | 12,7 − 1,4 | Cevap: yaklaşık 11,3 V
@task smooth
Son adımda **regülatör** kalan dalgayı siler ve tam 5 V verir.
Modern adaptörler hafiftir, çünkü ağır trafo yerine önce doğrultup sonra saniyede on binlerce kez açıp kapayan **anahtarlamalı** devre kullanır. Onu ileri bölümde göreceğiz.
!: Priz gerilimini doğrultma deneyini asla evde yapma. Kondansatörde 325 V kalır, öldürür. Hazır, düşük gerilimli adaptör kullan.
r: Trafo, köprü, kondansatör, regülatör.; Köprü iki yarıyı da kullanır, iki diyot kaybı (yaklaşık 1,4 V) vardır.; Büyük kondansatör, az dalgalanma.
? Köprü doğrultucuda kaç diyot vardır? | 1 | 2 | *4 | :Her an bunların ikisi iletir.
? Kondansatörün görevi? | *Dalgayı düzleştirmek | Gerilimi sınırsız yükseltmek | Akımın yönünü değiştirmek | :Tepelerde dolar, aralarda yükü besler.
? Yük akımı artarsa dalgalanma? | *Artar | Azalır | Değişmez | :Kova daha hızlı boşalır.
