# RC: dolma süresi | 5
> Bir direnç ve bir kondansatör, elektronik kum saati yapar.
Kovayı ince hortumla doldurursan uzun sürer. Hortumun darlığı R, kovanın büyüklüğü C'dir.
f: τ = R × C | Zaman sabiti (saniye). Bu sürede yaklaşık %63 dolar
@w rc
t: Süre|Doluluk
t: 1τ|%63
t: 2τ|%86
t: 3τ|%95
t: 5τ|%99 (dolu sayılır)
Neden sona doğru yavaşlıyor? Kova doldukça içindeki basınç gelen suya karşı koyar, arada fark azalır, akım küçülür.
@sim rc
ex: R = 10 kΩ, C = 100 µF | 10.000 × 0,0001 | τ = 1 saniye | Cevap: 5 saniyede dolu sayılır
@tool rc
@task twoSeconds
r: τ = R × C.; 5τ sonunda dolu kabul edilir.; Zamanlayıcıların temeli budur.
? 1 MΩ ile 1 µF: τ? | *1 s | 1 ms | 1000 s | :10⁶ × 10⁻⁶.
? 1τ sonunda kondansatör ne kadar dolar? | %50 | *%63 | %100 | :Her τ, kalan boşluğun %63'ünü kapatır. Bu yüzden tam %100'e hiç varmaz.
? Daha uzun gecikme için? | Gerilim artırılır | İkisi de küçültülür | *R veya C büyütülür | :Gerilim süreyi değil, varılacak seviyeyi değiştirir.
