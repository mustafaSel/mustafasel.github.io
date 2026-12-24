# Saat ve sayaçlar | 5
> Saat sinyali orkestra şefidir, herkes onun vuruşuyla hareket eder.
Saat, düzenli 0-1-0-1 dalgasıdır. 3 GHz işlemcide saniyede 3 milyar vuruş vardır. Kaynağı çoğunlukla **kuvars kristalidir**: elektrik verince çok düzenli titreşir. Kol saatinde 32.768 Hz'dir. Neden bu garip sayı? Çünkü 2'nin 15. kuvvetidir, 15 kere ikiye bölünce tam **1 saniye** çıkar.
## Sayaç
Her vuruşta tersine dönen bir flip-flop, frekansı ikiye böler. Zincir yaparsan ikilik sayar: 000, 001, 010, 011...
~ Arabanın kilometre sayacı: sağdaki teker tam tur atınca soldakini bir ilerletir.
ex: 4 flip-flop kaça kadar sayar? | 2 × 2 × 2 × 2 = 16 durum | Cevap: 0'dan 15'e
ex: 59'a kadar saymak için kaç flip-flop gerekir? | 2⁵ = 32, yetmez | 2⁶ = 64, yeter | Cevap: 6
Sayaçlar nerede? Dijital saat, frekansmetre, asansör, kronometre, PWM üretimi.
## Senkron tasarım
İyi tasarımda bütün flip-floplar **aynı** saate bağlanır. Aradaki kapıların bir sonraki vuruşa kadar işini bitirmesi gerekir. İşlemcinin hız sınırını bu belirler.
r: Saat ritmi belirler.; Her flip-flop frekansı ikiye böler.; n flip-flop, 2ⁿ durum sayar.
? 3 flip-flop kaç durum sayar? | 3 | 6 | *8 | :2³ = 8. Her flip-flop durum sayısını ikiye katlar.
? Kol saatinin kristali kaç Hz'dir? | 50 | *32.768 | 1.000.000 | :2¹⁵ olduğu için 15 kere yarıya bölünce 1 Hz verir.
? Bir flip-flop 1000 Hz'i kaça böler? | *500 Hz | 2000 Hz | 100 Hz | :Her vuruşta tersine döner, tam tur iki vuruş sürer.
