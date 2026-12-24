# Kontrol ve PID | 6
> Hedefe bak, farkı ölç, düzelt. Bunu sürekli yap.
~ Duş suyunu ayarlamak. Soğuksa sıcağı açarsın (fark kadar). Hâlâ biraz soğuksa azıcık daha açarsın (biriken fark). Hızla ısınmaya başladıysa elini geri çekersin (gidişat).
- **P (oransal):** Fark ne kadar büyükse o kadar bas. Tek başına hedefe tam varamayabilir.
- **I (integral):** Küçük fark uzun sürüyorsa biriktir ve üstüne git. Kalan hatayı siler.
- **D (türev):** Hedefe çok hızlı yaklaşıyorsan frene bas. Taşmayı azaltır.
f: Çıkış = Kp × e + Ki × ∫e dt + Kd × de/dt | e: hedef ile ölçülen arasındaki fark
ex: Hedef 60 °C, ölçülen 50 °C, Kp = 4. Çıkışın P bölümü? | e = 60 − 50 = 10 | 4 × 10 | Cevap: 40 (örneğin ısıtıcı gücünün %40'ı)
@w pid
## Elle ayarlama
1. Ki ve Kd sıfır. Kp'yi artır, hafif salınım başlayınca biraz geri al.
2. Ki'yi azar azar aç, kalıcı fark kapansın.
3. Taşma varsa Kd ekle. Gürültülü ölçümde D'yi az tut.
c: float e = hedef - olculen;
c: toplam += e * dt;
c: float turev = (e - onceki) / dt;
c: cikis = Kp*e + Ki*toplam + Kd*turev;
c: onceki = e;
Çıkış sınırına dayanınca toplamı biriktirmeyi durdur (**anti-windup**). Yoksa sistem hedefi aşar ve uzun süre dönemez.
Nerede var? Drone dengesi, fırın, 3B yazıcı, arabanın hız sabitleyicisi.
r: P şimdiye, I geçmişe, D geleceğe bakar.; Önce P, sonra I, en son D.; Integrali sınırla.
? Kalıcı küçük hatayı hangi terim siler? | P | *I | D | :Hatayı zamanla biriktirir, bitene kadar üstüne gider.
? Taşmayı azaltan terim? | P | I | *D | :Ne kadar hızlı yaklaştığına bakar ve fren yapar.
? Kp çok büyürse? | *Sistem gidip gelir, salınır | Sistem tepki vermez | Hata anında yok olur | :Her seferinde fazla düzeltir, bir o yana bir bu yana.
