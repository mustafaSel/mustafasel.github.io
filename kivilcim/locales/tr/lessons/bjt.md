# Transistör (BJT) | 7
> Küçük akımla büyük akımı yöneten musluk.
Üç bacağı vardır: **beyz (B)**, **kolektör (C)**, **emiter (E)**.
~ Barajın kapağını küçük bir kolla açarsın. Kol beyzdir, dev su kolektörden emitere akar. Suyu sen itmiyorsun, sadece kapıyı açıyorsun.
@sim npn
Butona bas. Beyze bir miliamperden az akım girer, LED'den bunun kat kat fazlası geçer.
f: IC = β × IB | β (kazanç) çoğunlukla 100 - 300
## Üç hali
t: Hal|Beyz|Kolektör-emiter|Yük
t: Kesim|Akım yok|Açık anahtar (iletmez)|Çalışmaz
t: Aktif|Az akım|Akımı ayarlar|Yükselteçte kısmen çalışır
t: Doyum|Bol akım|Kapalı anahtar (iletir, ≈0,2 V)|Tam çalışır
## Anahtar olarak hesap
1. Yük kaç amper çekiyor? 100 mA.
2. Gereken beyz akımı: 100 ÷ 100 = 1 mA.
3. Sağlam doyum için 3 - 10 katını ver: 5 mA.
4. 5 V'luk sinyalden R = (5 − 0,7) ÷ 0,005 ≈ 860 Ω → 820 Ω tak.
ex: Aktif bölgede β = 150, IB = 20 µA. IC? | 150 × 0,00002 | Cevap: 0,003 A = 3 mA
@tool bjt
**PNP** aynadaki halidir: beyz aşağı çekilince iletir, yükün üst tarafına konur.
x: Beyz direncini unutmak. Beyz-emiter bir diyottur, dirençsiz bağlarsan bozulur.
@task transistor
r: Beyz yönetir, kolektörden akar.; IC = β × IB.; Beyze mutlaka direnç koy.
? Anahtar olarak kullanılan transistör nasıl kapatılır? | *Beyz akımı kesilir | Kolektör gerilimi yükseltilir | Emiter teli kısaltılır | :Beyz akımı yoksa kolektör akımı da yoktur.
? β = 200, IB = 0,1 mA. IC? | 2 mA | *20 mA | 200 mA | :IC = β × IB = 200 × 0,1.
? NPN'de beyz-emiter arası iletimde yaklaşık kaç volttur? | 0 V | *0,7 V | 5 V | :Diyot gibi bir silisyum birleşimidir.
