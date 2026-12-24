# Devreyi küçültmek: Thevenin | 6
> Ne kadar karışık olursa olsun, iki uçtan bakınca her doğrusal devre bir pil ve bir dirençtir.
~ Kapalı bir kutudan iki kablo çıkıyor. İçinde yüz direnç de olsa dışarıdan bakınca yalnız iki şey görürsün: "boşta kaç volt" ve "yüklenince ne kadar çöküyor".
## Nasıl bulunur?
1. Yükü sök.
2. Boş uçlardaki gerilimi bul: **Vth**.
3. Kaynakları sustur (gerilim kaynağı → tel, akım kaynağı → kopuk).
4. Uçlardan görünen direnci bul: **Rth**.
ex: 9 V, R1 = 1k, R2 = 2k bölücünün çıkışı | Vth = 9 × 2 ÷ 3 = 6 V | Rth = 1k paralel 2k = 667 Ω | 667 Ω yük bağlarsan çıkış yarıya iner | Cevap: 6 V'luk pil + 667 Ω
İşte bölücünün neden yük altında çöktüğü! Rth, yüke göre çok küçük değilse gerilim düşer.
**Norton** aynı şeyin akım kaynaklı halidir: IN = Vth ÷ Rth, Rth'ye paralel.
ex: Yukarıdaki örneğin Norton hali? | 6 ÷ 667 | Cevap: 667 Ω'a paralel 9 mA
## En çok güç ne zaman aktarılır?
f: Ryük = Rth | Maksimum güç aktarımı. Verim yalnız %50'dir
Anten ve radyo işlerinde istenir. Şebekede istenmez, çünkü yarısını ısıya veremeyiz.
## Süperpozisyon
Birden çok kaynak varsa her birini tek tek çalıştır, sonuçları topla. Yalnız doğrusal devrelerde geçerlidir.
r: Vth boştaki gerilim, Rth görünen direnç.; Rth küçükse kaynak güçlüdür.; Süperpozisyonla kaynakları tek tek çöz.
? Rth bulurken gerilim kaynağı neyle değiştirilir? | 1 Ω direnç | Kopuk uç | *Tel (kısa devre) | :Susturulmuş gerilim kaynağı 0 V verir, bu da düz teldir.
? 10 V, iki adet 2 kΩ'luk bölücünün Rth'si? | 4 kΩ | 2 kΩ | *1 kΩ | :Paralel: yarısı.
? Maksimum güç hangi yükte aktarılır? | *Ryük = Rth | Ryük = 0 | Ryük sonsuz | :0 iken yükte gerilim, sonsuzken akım yoktur.
