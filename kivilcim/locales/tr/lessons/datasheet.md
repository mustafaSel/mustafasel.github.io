# Teknik belge (datasheet) okumak | 6
> Her parçanın bir kimlik kartı vardır. İçindeki dört kutuyu okumayı öğren, çok daha az parça bozarsın.
Datasheet, üreticinin yazdığı belgedir. 40 sayfa olabilir ama kimse onu roman gibi okumaz. Lazım olan sayfayı açarsın.
~ İlaç kutusundaki kağıt gibi. Doza, en yüksek miktara ve uyarılara bakarsın. Kimyasını atlarsın.
## Önce nereye bakılır?
1. **İlk sayfa:** Parça ne işe yarar, öne çıkan özellikleri ne.
2. **Bacak düzeni (pin configuration):** Hangi bacak ne. Çizimin üstten mi alttan mı göründüğüne dikkat et.
3. **Mutlak sınırlar (absolute maximum ratings):** Bir an bile aşmaman gereken değerler.
4. **Önerilen çalışma değerleri (recommended operating conditions):** Gerçekte kullanman gereken değerler.
5. **Örnek devre (typical application):** Hazır devre. Başlamak için çoğu zaman en iyi yer.
## Min, typ, max
t: Sütun|Anlamı
t: Min|Kutudaki en zayıf parça bile en az bunu verir
t: Typ|Alışılmış değer, söz değildir
t: Max|Hiçbir parça bunun üstüne çıkmaz
Hesabı alışılmış değerle değil, **en kötü** durumla yap.
ex: LED belgesinde yazan: ileri gerilim 1,8 V (min), 2,0 V (typ), en yüksek akım 30 mA. 5 V ve 15 mA için direnç? | En çok akım, LED en az gerilim aldığında geçer: 1,8 V | (5 − 1,8) ÷ 0,015 | Cevap: 213 Ω. 220 Ω tak.
ex: Regülatör belgesinde yazan: havaya ısıl direnç 65 °C/W. 25 °C odada 1 W ısı üretiyor. Çip kaç derece olur? | Artış: 1 × 65 = 65 °C | 25 + 65 | Cevap: 90 °C. Alışılmış 125 °C sınırının altında ama parmağını yakar.
x: Parçayı mutlak sınırında çalıştırmak. O satır "bu değer uygundur" değil, "bunun üstünde ölebilir" demektir. %20 - %50 pay bırak.
r: Bacak düzeni, mutlak sınır, önerilen değer, örnek devre.; Typ garanti değildir, min ve max kullan.; Parça numarasının yanına "datasheet" yazıp ara.
? Asla aşılmaması gereken sınırlar belgenin hangi bölümündedir? | Örnek devre | *Mutlak sınırlar | Sipariş bilgisi | :Kısa bir an aşmak bile parçayı öldürebilir.
? Tablodaki "typ" ne demektir? | *Alışılmış değer, garanti değil | Alabileceğin en düşük değer | Her parçada ölçülüp onaylanan değer | :Yalnız min ve max sözdür.
? Bir MOSFET'in mutlak sınırı 30 V. Hangi besleme akıllıcadır? | 30 V | 29 V | *12 V | :Gerçek devrede ani gerilim sıçramaları olur. Bol pay bırak.
