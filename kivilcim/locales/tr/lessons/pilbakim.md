# Pil bakımı ve şarj | 6
> Pil, içinde kimya olan küçük bir kutudur. İyi davranırsan yıllarca çalışır, kötü davranırsan yanar.
## Hangi pil hangisi?
t: Tür|Hücre gerilimi|Şarj edilir mi?|Nasıl şarj edilir?
t: Alkalin (AA, AAA)|1,5 V|Hayır|Asla şarj etme
t: NiMH (AA, AAA)|1,2 V|Evet|NiMH şarj aletiyle
t: Li-ion, LiPo|3,7 V, dolunca 4,2 V|Evet|Önce sabit akım, sonra sabit gerilim
t: LiFePO4|3,2 V, dolunca 3,65 V|Evet|Aynı yöntem, farklı gerilim
t: Kurşun asit (12 V)|Doluyken 12,7 V|Evet|Kurşun asit şarj aletiyle, yaklaşık 14,4 V
## Lityum nasıl şarj olur? CC/CV
Önce hücre 4,2 V'a gelene kadar sabit akım girer. Sonra gerilim 4,2 V'ta tutulur, akım yavaş yavaş azalır. Yaklaşık onda bire inince şarj biter.
~ Bardak doldurmak gibi: başta hızlı dökersin. Ağzına yaklaşınca taşmasın diye yavaşlarsın.
ex: 2000 mAh hücre 0,5C ile şarj ediliyor. Akım ve yaklaşık süre? | 0,5 × 2000 = 1000 mA | 2000 ÷ 1000 = 2 saat, yavaş bölüm için biraz ekle | Cevap: 1 A, yaklaşık 2,5 - 3 saat
ex: TP4056 modülün 1 A'e ayarlı, hücren yalnız 300 mAh. Uygun mu? | 1000 ÷ 300 = 3,3C | Küçük hücrelerin çoğu 0,5 - 1C'ye izin verir | Cevap: Hayır. Modülün akımını 150 - 300 mA'e düşür.
@tool pil
## Uzun ömrün kuralları
- Lityum en çok %20 ile %80 arasını sever. Hep dolu durmak onu yaşlandırır.
- Boş saklama. Uzun süre duracaksa yarı dolu, serin ve kuru yerde beklet.
- En büyük düşmanı sıcaktır. Güneşteki arabada bırakma.
- Aynı cihazda eskiyle yeniyi veya farklı türleri karıştırma.
- Aylarca kullanmayacağın cihazın pilini çıkar, akabilir.
!: Şişmiş, ezilmiş, ısınan veya garip kokan lityum pili hemen bırak. Delme, bastırıp düzleştirme. Dışarıda, yanmayan bir şeyin üstüne koy ve toplama noktasına götür. Yanarsa uzaklaş, çevreni uyar, 112'yi ara. Dumanı zehirlidir.
!: Kurşun asit akü şarj olurken hidrojen gazı çıkarır. Havalanan yerde şarj et, kıvılcımdan uzak tut. Kutuplarını asla birleştirme.
Pil evdeki çöpe atılmaz. Türkiye'de marketlerde, okullarda ve belediyelerde atık pil kutuları vardır, çoğu ülkede de benzer toplama noktaları bulunur.
r: Her türü yalnız kendi şarj aletiyle doldur.; Lityum: 4,2 V, BMS, 0 °C altında şarj yok.; Şişmiş pil: bırak, ayır, teslim et.
? Sıradan bir Li-ion hücre kaç voltta dolu sayılır? | 3,7 V | *4,2 V | 5 V | :3,7 V kullanım sırasındaki ortalamadır. 4,2 V'un üstü tehlikelidir.
? Telefonunun pili şişmiş. Ne yaparsın? | *Kullanmayı bırakıp toplama noktasına götürürüm | Gazı çıksın diye dikkatlice delerim | Düzelsin diye bir kez daha şarj ederim | :İçindeki gaz ve lityum alev alabilir.
? Alkalin kalem pil şarj aletine konur mu? | Evet, yeniyse | Evet, ama yavaş şarjla | *Hayır, akabilir veya patlayabilir | :Yalnız üstünde "şarj edilebilir" (rechargeable) yazan pil şarj edilir.
