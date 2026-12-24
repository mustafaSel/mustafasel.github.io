# Röle | 4
> Röle, küçük elektriğin bastığı büyük anahtardır.
İçinde bir elektromıknatıs ve bir metal dil vardır. Bobine 5 V verirsin, mıknatıs dili çeker, dil de ayrı bir devredeki kontağı kapatır.
@sim role
~ Fili sen yürütemezsin ama bakıcısına seslenebilirsin. Küçük sinyal, büyük iş.
## Bacakları
- **Bobin (2 uç):** Küçük kontrol akımı.
- **COM:** Ortak uç.
- **NO:** Normalde açık. Bobin çalışınca bağlanır.
- **NC:** Normalde kapalı. Bobin çalışınca ayrılır.
En güzel yanı: iki devre birbirine **hiç değmez**. 230 V tarafı, 5 V tarafına karışmaz.
ex: 5 V'luk rölenin bobin direnci 70 Ω. Arduino bacağı (20 mA) bunu sürebilir mi? | I = 5 ÷ 70 = 0,071 A | 71 mA, 20 mA'den çok fazla | Cevap: Hayır. Transistör ve koruma diyodu kullan.
## Eksileri
Yavaştır (yaklaşık 10 ms), tık diye ses çıkarır, kontağı zamanla aşınır. Hızlı açıp kapamak için transistör, MOSFET veya katı hal rölesi (SSR) kullanılır.
!: Rölenin kontak tarafına şebeke bağlamak yetki ve bilgi ister. Öğrenirken 12 V lamba ile dene.
r: Bobin çeker, kontak kapanır.; NO çalışınca kapanan, NC çalışınca açılan uçtur.; İki devre elektriksel olarak ayrıdır.
? Rölenin en büyük faydası nedir? | *Küçük sinyalle ayrı ve büyük bir devreyi açması | Yükün gerilimini yükseltmesi | Kesintiye karşı enerji depolaması | :Kontrol tarafı ile yük tarafı birbirine değmez.
? NO ne demektir? | Hiç çalışmaz | *Normalde açık | Nötr çıkışı | :Röle dururken kontak açıktır, bobin çalışınca kapanır.
? Saniyede 1000 kez açıp kapamak için röle uygun mudur? | Evet, bobin gerilimi yüksekse | Evet, tam bunun içindir | *Hayır, çok yavaştır | :Her hareketi yaklaşık 10 ms sürer. Saniyede 1000 kez için yalnız 1 ms vardır.
