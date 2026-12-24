# Filtreler | 5
> Filtre, bazı frekansları geçirir, bazılarını tutar. Sinyalin eleği.
~ Elek küçük taşı geçirir, büyüğü tutar. Elektronik filtre de titreşimin hızına bakar.
- **Alçak geçiren:** Yavaşları geçirir. Bas hoparlör, gürültü temizleme.
- **Yüksek geçiren:** Hızlıları geçirir. Tiz hoparlör.
- **Bant geçiren:** Belli bir aralığı geçirir. Radyo istasyonu seçmek.
En basiti bir direnç ve bir kondansatördür. Çıkışı kondansatörden alırsan alçak, dirençten alırsan yüksek geçiren olur.
f: fc = 1 ÷ (2π × R × C) | Kesim frekansı. Burada çıkış %70,7'ye düşer
@w filtre
@sim filtre
ex: 1 kΩ ve 1 µF | 1 ÷ (6,28 × 1000 × 0,000001) | Cevap: yaklaşık 159 Hz
## Desibel (dB)
Büyük oranları küçük sayılarla yazmanın yolu. Gerilimde: dB = 20 × log(çıkış ÷ giriş). Yarıya düşmek −6 dB, onda bire düşmek −20 dB, kesim noktası −3 dB.
ex: 2 V giriyor, 0,02 V çıkıyor. Kaç dB? | 0,02 ÷ 2 = 0,01 | 20 × log(0,01) = 20 × (−2) | Cevap: −40 dB
@tool filtre
@tool db
r: fc = 1 ÷ (2πRC).; Kesimde çıkış −3 dB, yani %71.; Çıkışı nereden aldığın filtrenin türünü belirler.
? Alçak geçiren filtre neyi tutar? | *Yüksek frekansları | Alçak frekansları | DC'yi | :Adı, tuttuğunu değil geçirdiğini söyler.
? Gerilim onda bire düşerse kaç dB? | −10 | *−20 | −3 | :20 × log(0,1) = −20.
? R veya C büyürse kesim frekansı? | Değişmez | Yükselir | *Düşer | :İkisi de formülde paydadadır.
