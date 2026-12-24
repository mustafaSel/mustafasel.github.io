# Topraklama sistemleri: TT, TN ve IT | 6
> Her bina topraklanır ama hepsi aynı biçimde değil. Nasıl olduğunu iki üç harf söyler.
~ Yangında binadan çıkmanın üç yolu: kendi merdivenin (TT), ana binayla ortak merdiven (TN) ve ilk kıvılcımın hiç yangın çıkaramadığı bina (IT).
## Harfleri okumak
- **İlk harf, kaynak tarafı:** T, trafonun nötrü toprağa bağlı demektir. I, topraktan yalıtılmış demektir.
- **İkinci harf, kullanıcı tarafı:** T, binanın kendi topraklama elektrodu var demektir. N, metal gövdeler trafonun nötrüne bağlı demektir.
t: Sistem|Nasıl çalışır?|Nerede kullanılır?
t: TT|Binanın kendi topraklama elektrodu vardır|Türkiye, Fransa ve İtalya'da birçok ev
t: TN-S|Toprak ve nötr trafodan ayrı tellerle gelir|Kendi trafosu olan yerler, fabrikalar
t: TN-C-S|Binaya kadar tek ortak tel (PEN), sonra ayrılır|Almanya, İngiltere ve Türkiye'de binalar
t: IT|Toprağa doğrudan bağ yok, arıza izlenir|Ameliyathane, bazı sanayi tesisleri
## TT'de kaçak akım rölesi neden hayati?
TT'de kaçak akım topraktan geçer. Toprağın direnci vardır, akım küçük kalır. Otomatik sigortayı attırmaya yetmez.
ex: TT: toplam topraklama direnci 20 Ω. Faz gövdeye değdi. B16 sigorta hemen atar mı? | I = 230 ÷ 20 = 11,5 A | B16'nın anında atması için 5 × 16 = 80 A'e kadar akım gerekir | Cevap: Hayır, hiç atmaz. 30 mA'lik kaçak akım rölesi ise hemen atar.
ex: TN: çevrimin toplam direnci 0,5 Ω. Aynı arıza. | I = 230 ÷ 0,5 = 460 A | 460, 80 A'den çok fazla | Cevap: Sigorta anında atar.
## Topraklama direnci ne kadar düşük olmalı?
f: RA × IΔn ≤ 50 V | RA: topraklama direnci, IΔn: rölenin değeri. 50 V, dokunma gerilimi sınırıdır
ex: 300 mA'lik röleyle en yüksek topraklama direnci? | 50 ÷ 0,3 | Cevap: yaklaşık 167 Ω. Uygulamada çok daha düşük değer hedeflenir, sınırı yönetmelik veya dağıtım şirketi belirleyebilir.
x: Prizin içinde nötr ile toprağı birleştirip "toprak yapmak". Nötr koparsa bütün cihazların gövdesi 230 V olur. Bu yüzden ölenler oldu.
!: Topraklama sistemini yalnız yetkili elektrikçi seçer, kurar ve değiştirir. Uygun aletle ölçülmesi şarttır. Su veya doğal gaz borusu topraklama elektrodu değildir.
r: TT: kendi elektrodu, kaçak akım rölesi şart.; TN: kaçak akım telden döner, büyüktür.; IT: ilk arızada elektrik kesilmez.
? "TT"deki ikinci T ne söyler? | Nötr teli yoktur | Binanın iki trafosu vardır | *Binanın kendi topraklama elektrodu vardır | :İlk T kaynağı, ikincisi kullanıcıyı anlatır.
? TT sisteminde otomatik sigorta tek başına neden korumaz? | *Toprak, kaçak akımı çok küçük tutar | Sigorta toprağa yakın çalışmaz | TT'de gerilim daha düşüktür | :Sigorta, hiç gelmeyen büyük akımı bekler. Kaçak akım rölesine 30 mA yeter.
? Ameliyathanede neden IT sistemi kullanılır? | En ucuz sistemdir | Hiç kablo gerektirmez | *İlk arızada elektrik kesilmez | :Arıza haber verilir, ameliyat durmadan onarılır.
