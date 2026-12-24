# Karşılaştırıcı ve Schmitt | 5
> "Hangisi büyük?" sorusuna evet veya hayır diyen devre.
Op-amp'ı geri beslemesiz bırakırsan bir hakem olur: + girişi büyükse çıkış tavana, − girişi büyükse tabana gider.
@sim termostat
Sol taraf sıcaklığa göre gerilim verir, potansiyometre sınırı belirler. Termostat, pil bitti uyarısı, otomatik sulama hep böyle çalışır.
## Kararsızlık sorunu
Sıcaklık tam sınırdayken minik gürültüler yüzünden çıkış çılgın gibi açılıp kapanır.
~ Klima 24 derecede açılıp 24 derecede kapansaydı saniyede on kere tık tık ederdi. 25'te açılıp 23'te kapanırsa sorun kalmaz.
Bu iki ayrı sınıra **histerezis**, devresine **Schmitt tetikleyici** denir. Çıkıştan + girişe bir dirençle azıcık geri verilerek yapılır (pozitif geri besleme).
ex: Karşılaştırıcı 5 V ile çalışıyor. − girişine bölücüden 2,5 V, + girişine algılayıcıdan 2,7 V geliyor. Çıkış? | Karşılaştır: 2,7 büyüktür 2,5 | + taraf kazanır | Cevap: Yüksek
Hazır karşılaştırıcı çipi **LM393**, op-amp'a göre daha hızlıdır. Çıkışı açık kolektördür, yani artıya bir direnç (pull-up) ister.
r: Karşılaştırıcı iki gerilimi yarıştırır.; Histerezis titremeyi önler.; LM393 çıkışına pull-up direnci gerekir.
? + girişi 3 V, − girişi 2 V. Çıkış? | 1 V | Düşük | *Yüksek | :+ girişi büyük. Karşılaştırıcı çıkarma yapmaz, karar verir.
? Histerezis ne işe yarar? | *Sınırda titremeyi önler | Kazancı artırır | Enerji depolar | :Açma ve kapama ayrı seviyelerde olunca gürültü etkisiz kalır.
? Buzdolabı motorunun sürekli tık tık etmemesi neyle sağlanır? | Daha büyük sigortayla | Daha kalın kabloyla | *Farklı açma ve kapama sıcaklıklarıyla | :Bu, histerezisin ta kendisidir.
