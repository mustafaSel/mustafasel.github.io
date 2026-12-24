# PWM: hızlı açıp kapamak | 5
> Lambayı kısmak için gerilimi değil, açık kalma süresini ayarla.
@w pwm
~ Vantilatörü bir saniye aç, bir saniye kapat. Yarım hızda döner gibi olur. Bunu saniyede bin kez yaparsan hiç fark edilmez.
f: Ortalama = Vtepe × görev oranı | Görev oranı (duty): açık kalma yüzdesi
ex: 12 V, %25 görev oranı | 12 × 0,25 | Cevap: ortalama 3 V
ex: 1000 Hz PWM, %25 görev oranı. Her turda ne kadar açık kalır? | T = 1 ÷ 1000 = 1 ms | 1 × 0,25 | Cevap: 0,25 ms açık, 0,75 ms kapalı
@sim pwm
## Neden dirençle kısmıyoruz?
Direnç fazlasını ısıya çevirir. PWM'de anahtar ya tam açıktır (gerilimi yok gibi) ya tam kapalıdır (akımı yok). İkisinde de ısı çok azdır. Telefon ekranı, LED lamba, motor sürücü, elektrikli araba hep PWM ile çalışır.
## Hangi frekans?
- LED: 200 Hz üstü, göz kırpışmayı görmesin. Kamera için birkaç kHz.
- Motor: 20 kHz üstü, kulak vızıltıyı duymasın.
- Servo motor: 50 Hz. 1 - 2 ms darbe genişliği açıyı belirler.
r: Açık kalma yüzdesi gücü belirler.; Çok az ısı, yüksek verim.; Frekans göze ve kulağa göre seçilir.
? 5 V, %60 görev oranı: ortalama? | 2 V | 5 V | *3 V | :Ortalama = tepe × görev oranı = 5 × 0,6.
? PWM'in dirençle kısmaya üstünlüğü? | *Isıya çok az güç gider | Gerilim dümdüz kalır | Hiç anahtar gerekmez | :Anahtar ya tam açık ya tam kapalıdır.
? Motor PWM'i neden 20 kHz üstüdür? | Motor saniyede 20.000 tur atsın diye | Motor bozulmasın diye | *İnsan kulağı duymasın diye | :Kulağımız yaklaşık 20 kHz'e kadar duyar.
