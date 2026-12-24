# ADC ve DAC | 6
> Gerçek dünya yokuştur, dijital dünya merdiven. ADC yokuşu merdivene çevirir.
@w adc
**ADC** gerilimi sayıya, **DAC** sayıyı gerilime çevirir. İki ayarı vardır:
- **Çözünürlük (bit):** Basamak sayısı. 10 bit = 1024 basamak.
- **Örnekleme hızı:** Saniyede kaç ölçüm.
f: Bir basamak = Vref ÷ 2ⁿ | 5 V, 10 bit: 4,9 mV
f: Gerilim = okunan × Vref ÷ 2ⁿ | Sayıdan geri dönüş
ex: 5 V, 10 bit ADC 614 okudu | 614 × 5 ÷ 1024 | Cevap: yaklaşık 3 V
ex: 3,3 V, 12 bit ADC'nin bir basamağı? | 2¹² = 4096 | 3,3 ÷ 4096 | Cevap: yaklaşık 0,8 mV
## Nyquist kuralı
Dalgayı doğru yakalamak için en yüksek frekansının **iki katından hızlı** ölçmelisin. İnsan 20 kHz'e kadar duyar, müzik CD'si bu yüzden 44.100 Hz ile kaydedilir.
~ Filmlerde tekerleğin geri dönüyor gibi görünmesi yavaş örneklemedendir. Buna **örtüşme (aliasing)** denir. Yukarıda örnekleme hızını düşür, sahte dalgayı gör.
Çare: ADC'den önce alçak geçiren filtre koymak.
r: Çok bit, ince basamak.; Örnekleme > 2 × en yüksek frekans.; Yavaş örnekleme sahte dalga üretir.
? 8 bit ADC kaç basamaklıdır? | 8 | *256 | 1024 | :2⁸ = 256. Her bit basamak sayısını ikiye katlar.
? 5 kHz'lik sinyal için en az hız? | 5 kHz | *10 kHz'in üstü | 1 kHz | :Dalga başına ikiden çok ölçüm. Uygulamada 5 - 10 katı alınır.
? Örtüşme nasıl önlenir? | *ADC'den önce alçak geçiren filtreyle | ADC beslemesini yükselterek | Bit sayısını artırarak | :Fazla hızlı frekanslar ölçülmeden önce ayıklanır.
