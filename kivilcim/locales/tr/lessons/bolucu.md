# Gerilim bölücü | 5
> Seri iki dirençle büyük gerilimden küçük gerilim elde edilir.
~ 9 basamaklı bir merdivendesin. Üçüncü basamakta durursan yerden 3 basamak yüksektesin. İki direncin ortası, merdivenin ara basamağıdır.
f: Vçıkış = Vgiriş × R2 ÷ (R1 + R2) | R2 alttaki (toprağa bağlı) direnç
@sim bolucu
ex: Giriş 9 V, R1 = 1 kΩ, R2 = 2 kΩ | 2 ÷ (1 + 2) = 0,667 | 9 × 0,667 | Cevap: 6 V
## Nerede işe yarar?
Işık ve sıcaklık algılayıcılarının direnci değişir, ama mikrodenetleyici direnç değil gerilim okur. Algılayıcıyı bölücünün bir direnci yaparsan, ışık değiştikçe gerilim değişir. Ses düğmesi de (potansiyometre) ayarlanabilir bir bölücüdür.
x: Bölücüyle motor veya ampul beslemek. Yükü bağladığın an R2'ye paralel girer ve gerilim çöker. Bölücü **sinyal** içindir, **güç** için değil. Güç için regülatör kullanılır.
@tool bolucu
@task threeVolts
r: Çıkış = giriş × alt ÷ toplam.; Algılayıcı okumak için birebirdir.; Güç beslemek için kullanılmaz.
? 10 V giriş, R1 = R2. Çıkış? | *5 V | 10 V | 2,5 V | :Eşitse tam yarısı.
? R2 büyürse çıkış? | *Artar | Azalır | Sıfır olur | :Alttaki pay büyür.
? Bölücüyle motor beslemek neden kötüdür? | Motora fazla gerilim gider | Motor ters döner | *Motor gerilimi çökertir | :Yük R2'ye paralel girer, gerilim düşer.
