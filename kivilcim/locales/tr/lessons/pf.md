# Güç faktörü | 5
> Şebekeden çektiğin gücün ne kadarının işe yaradığını söyler.
~ Köpüklü bir bardak ayran düşün: asıl istediğin ayrandır, köpüğü yalnız yer kaplar. Ama bardağın ikisini de alacak büyüklükte olması gerekir. Köpük, **reaktif güçtür**.
t: Güç|Sembol|Birim|Anlamı
t: Aktif|P|W|İş yapan kısım
t: Reaktif|Q|VAr|Gidip gelen, iş yapmayan kısım
t: Görünür|S|VA|Kablodan geçen toplam
f: P = V × I × cos φ | cos φ = güç faktörü, 0 ile 1 arası
@w faz
Kaydırıcıyla fazı aç: güç eğrisinin bir kısmı eksiye iner. O kısım şebekeye geri dönen enerjidir.
Motor ve trafolar bobinlidir, akımı geciktirir, cos φ düşer. Aynı iş için kablodan daha çok akım geçer, kablolar boşuna ısınır. Bu yüzden belirli bir gücün üstündeki işletmeler fazla reaktif enerji çekerse **ceza** öder.
## Kompanzasyon
Bobin geciktirir, kondansatör öne alır. Tesise doğru boyda kondansatör eklenince birbirlerini götürürler. Fabrikalardaki kompanzasyon panosu budur.
ex: 230 V, 10 A, cos φ = 0,8 | 230 × 10 × 0,8 | Cevap: 1840 W iş, ama kablo 2300 VA taşıyor
ex: Aynı örnekte reaktif güç ne kadar? | Q = √(S² − P²) | √(2300² − 1840²) | Cevap: 1380 VAr
!: Kompanzasyon panosunda 400 V vardır ve kondansatörleri kapatıldıktan sonra da dolu kalır. Yalnız yetkili kişi açar.
r: P = V × I × cos φ.; Düşük cos φ, boşa ısınan kablo demektir.; Kondansatörle düzeltilir.
? cos φ = 1 ne demektir? | *Çekilen gücün tamamı işe yarıyor | Hiç güç çekilmiyor | Devrede kısa devre var | :Gerilim ile akım birlikte inip çıkar, geri dönen enerji olmaz.
? Kompanzasyonda en çok ne kullanılır? | Akü | Diyot | *Kondansatör | :Bobin akımı geciktirir, kondansatör öne alır.
? Görünür güç hangi birimle yazılır? | W | *VA | VAr | :W aktif, VAr reaktif güç içindir.
