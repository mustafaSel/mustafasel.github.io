# Zener ve regülatör | 5
> Giriş değişse de çıkışı sabit tutan bekçiler.
**Zener diyot** ters yönde belli bir gerilime ulaşınca iletir ve o gerilimi sabitler.
~ Barajın taşma kapağı. Su belli seviyeyi geçince fazlası dışarı akar, seviye hep aynı kalır.
@sim zener
Pili seç, gerilimini 7 ile 20 V arasında gezdir. Çıkış hep 5 V civarında.
## Doğrusal regülatör: 7805
Üç bacak: giriş, toprak, çıkış. 7 V ve üstünü verirsin, 5 V alırsın. Fazla gerilimi **ısıya çevirir**.
f: Isı = (Vgiriş − Vçıkış) × I | Regülatörde ısıya dönen güç
ex: 12 V giriş, 5 V çıkış, 0,5 A | (12 − 5) × 0,5 | Cevap: 3,5 W. Soğutucu ister!
Adındaki son iki rakam gerilimdir: 7805 → 5 V, 7812 → 12 V. AMS1117-3.3 ise 3,3 V verir ve girişte daha az fazlalıkla yetinir (düşük düşümlü, **LDO**; yaklaşık 1,1 V fazlalık yeter).
Isı çoksa **buck** (anahtarlamalı) dönüştürücü kullanılır, verimi %90 civarındadır.
ex: Yukarıdaki 7805'in verimi kaç? | İşe yarayan: 5 × 0,5 = 2,5 W | Çekilen: 12 × 0,5 = 6 W | 2,5 ÷ 6 | Cevap: yaklaşık %42
r: Zener gerilimi, taşırarak sabitler.; 7805 = 5 V, fazlası ısı olur.; Büyük farkta buck dönüştürücü seç.
? 7812 kaç volt verir? | 78 V | 5 V | *12 V | :Son iki rakam gerilimi söyler.
? 9 V giriş, 5 V çıkış, 1 A: ısı? | *4 W | 9 W | 5 W | :Isı = (9 − 5) × 1. Fazla gerilim ısıya döner.
? Zener nasıl bağlanır? | Yüke seri, yönü fark etmez | Doğru yönde, dirençsiz | *Ters yönde, seri dirençle | :Ters yönde gerilimini tutar. Direnç akımı sınırlar.
