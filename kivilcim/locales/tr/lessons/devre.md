# Devre: yol tamam olmalı | 4
> Elektriğin akması için çıktığı yere geri dönebileceği kapalı bir yol gerekir.
~ Bir yarış pistinde araçlar tur atıyor. Pistin bir yerinde köprü yıkıksa hiçbir araba dönemez, hepsi durur. Anahtar o köprüdür.
Her devrede üç şey bulunur:
- **Kaynak:** Pil, adaptör, priz. İten taraf.
- **Yol:** Teller.
- **Yük:** İşi yapan. Ampul, motor, hoparlör.
@sim ilk
## Üç hal
t: Hal|Ne olur?
t: Kapalı devre|Yol tamam, akım akar, ampul yanar.
t: Açık devre|Yol kopuk, akım yok.
t: Kısa devre|Akım yükten geçmeden kestirmeden döner. Çok büyük akım, ısı ve yangın tehlikesi!
Kelimelere dikkat: elektrikte anahtarı **kapatmak** devreyi tamamlamak, yani lambayı **yakmak** demektir. Günlük dildekinin tersidir. Yol kapanır, halka tamam olur.
@task lamp
!: Pilin iki ucunu telle doğrudan birleştirme. Tel kızar, pil patlayabilir. Araba aküsünde bu çok daha tehlikelidir.
r: Akım için kapalı bir halka gerekir.; Kaynak, yol, yük.; Kısa devre, yüksüz kestirme yoldur ve tehlikelidir.
? Ampul ne zaman yanar? | *Devre kapalıyken | Devre açıkken | Yalnız artı uç bağlıyken | :Halka tamam olmalı.
? Kısa devrede akım nasıldır? | Sıfır | *Çok büyük | Normal | :Direnç neredeyse yok, akımı durduran da yok.
? Pilin yalnız artı ucuna bağlı ampul yanar mı? | Evet, ama yarı parlak | Evet, artı uç yeter | *Hayır, dönüş yolu yok | :Akım pile dönemezse hiç akmaz.
