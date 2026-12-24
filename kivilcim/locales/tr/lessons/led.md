# LED | 5
> LED tek yönlü bir ışıktır ve mutlaka dirençle kullanılır.
LED bir **diyottur**: akımı yalnız artıdan eksiye geçirir. Ters takarsan ışık vermez, düşük gerilimde genelde bozulmaz da. Çevir, olur. Yaklaşık 5 V'un üstündeki ters gerilim ise bozabilir.
t: Renk|Kendine ayırdığı gerilim
t: Kırmızı|1,8 - 2,1 V
t: Sarı, yeşil|2 - 2,4 V
t: Mavi, beyaz|2,9 - 3,3 V
~ LED eşiği olan bir kapıdır. Eşiğe kadar hiç geçirmez, eşiği aşınca kapı ardına kadar açılır. Kapının önüne bir görevli lazım: direnç.
f: R = (Vkaynak − Vled) ÷ I | Akım için 10 - 20 mA iyi bir seçimdir
ex: 5 V USB ile mavi LED, 10 mA | (5 − 3) ÷ 0,010 | Cevap: 200 Ω. Standart 220 Ω tak.
ex: 12 V kaynakla kırmızı LED, 15 mA | (12 − 2) ÷ 0,015 = 667 Ω | Bir üst standart değer: 680 Ω | Güç: 10 × 0,015 = 0,15 W | Cevap: 680 Ω, ½ W. İki kat güç payı kuralıyla 0,3 W gerekir, ¼ W sınırda kalır
@sim led
Direnci seç ve 50 Ω'un altına indir. LED'in bozulduğunu göreceksin. Burada parça bedava, gerçekte değil.
@tool ledr
@task safeLed
r: Uzun bacak artı.; Direnç şart.; Maviler ve beyazlar 3 V, kırmızılar 2 V ister.
? LED ters takılırsa genelde ne olur? | Daha parlak ışık verir | Hemen patlar | *Işık vermez | :Diyot yalnız tek yönde iletir.
? 9 V, kırmızı LED (2 V), 20 mA: direnç? | *350 Ω | 450 Ω | 35 Ω | :7 ÷ 0,02. LED'in 2 V'unu çıkarmayı unutma.
? 3 V pille mavi LED neden sönük kalabilir? | 3 V'luk pil alternatif akım verir | Mavi ışık daha geç oluşur | *Kendi eşiği zaten 3 V civarı | :Akımı itecek fazla gerilim neredeyse kalmaz.
