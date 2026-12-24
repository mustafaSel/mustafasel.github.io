# Güneş paneli ve batarya | 6
> Güneş paneli, tersine çalışan LED'dir: ışık alır, akım verir.
Her hücre yaklaşık 0,5 - 0,6 V üretir. Seri dizilerek 60 - 72 hücreli panel yapılır.
ex: Panelde 60 hücre seri, çalışma noktasında her biri 0,55 V | 60 × 0,55 | Cevap: yaklaşık 33 V
## Sistemin parçaları
Panel → **şarj kontrol (MPPT)** → batarya → **inverter** (DC'yi şebeke gibi AC'ye çevirir) → ev.
**MPPT:** Panelin en çok güç verdiği gerilimi sürekli arar.
~ Bisiklette vites seçmek. Çok ağır viteste dönemezsin, çok hafifte boşa dönersin. Arada en verimli nokta vardır.
ex: 400 W panel, günde 5 saat tam güneş eşdeğeri, %80 verim | 0,4 × 5 × 0,8 | Cevap: günde 1,6 kWh
## Batarya türleri
t: Tür|Hücre gerilimi|Özellik
t: Kurşun asit|2 V|Ucuz, ağır
t: Li-ion|3,6 - 3,7 V|Hafif, güçlü
t: LiFePO4|3,2 V|Uzun ömürlü, daha güvenli
**C oranı:** 100 Ah pil 0,5C ile 50 A verir. Kapasiteyi sonuna kadar boşaltmamak ömrü uzatır. Lityum pilin mutlaka **BMS** (koruma devresi) olmalıdır: aşırı şarj, derin deşarj ve kısa devreden korur.
!: Lityum pili ezme, delme, 0 °C altında şarj etme. Panel dizileri yüzlerce volt DC üretir ve güneş varken **kapatılamaz**. Kurulum uzman işidir.
r: Hücre başına yaklaşık 0,5 V.; MPPT en verimli noktayı bulur, inverter AC yapar.; Lityumda BMS şart.
? İnverter ne yapar? | *DC'yi AC'ye çevirir | AC'yi DC'ye çevirir | Paneli güneşe doğru döndürür | :Panel ve akü DC verir, evdeki aletler AC ister.
? 300 W panel, 5 saat, %80 verim: günlük enerji? | 1,5 kWh | *1,2 kWh | 0,3 kWh | :0,3 kW × 5 saat × 0,8 verim.
? BMS'in görevi? | Pilin DC'sini AC'ye çevirmek | Panelin daha çok üretmesini sağlamak | *Pili aşırı şarjdan ve derin deşarjdan korumak | :Her lityum pilde olmalıdır.
