# Güç, uyku ve internet | 5
> Pille aylarca çalışan cihazın sırrı: çoğu zaman uyumak.
~ Ayı kış boyu uyur, az yer. ESP32 WiFi ile konuşurken 100 - 250 mA, derin uykuda yaklaşık 0,01 mA çeker.
ex: 2000 mAh pil. Cihaz 10 dakikada bir 3 saniye uyanıp 100 mA çeksin, kalanında 0,01 mA | Uyanık oran: 3 ÷ 600 = 0,005 | Ortalama: 100 × 0,005 + 0,01 ≈ 0,51 mA | 2000 ÷ 0,51 ≈ 3900 saat | Cevap: yaklaşık 5 ay. Hiç uyumasa 20 saat!
Hazır kartlarda regülatör, USB çipi ve güç LED'i uykuda da akım çeker. Kendi kartını ölç.
@tool pil
## İnternete bağlı cihaz (IoT)
Algılayıcı → mikrodenetleyici → WiFi → sunucu → telefon. En yaygın dil **MQTT**'dir: cihaz "salon/sıcaklık" başlığına yazar, telefon o başlığa abone olur.
## Güvenlik
- Varsayılan şifreyi mutlaka değiştir.
- WiFi şifreni içeren kodu internette paylaşma.
- Uzaktan ısıtıcı açan bir devre yapacaksan ikinci, bağımsız bir sıcaklık koruması koy. Yazılım takılabilir.
r: Uyku pil ömrünü uzatır.; Ortalama akımı hesapla, kapasiteyi böl.; İnternete açılan cihazda güvenlik şart.
? Pil ömrünü en çok ne uzatır? | *Uyku modu | Pile giden kısa kablo | Daha yavaş WiFi bağlantısı | :Uykuda binlerce kat az akım çeker.
? MQTT nedir? | Bir tür WiFi anteni | Şarj edilebilen bir pil türü | *Hafif bir mesajlaşma dili | :Cihaz bir başlığa yazar, öbürleri o başlığa abone olur.
? Uzaktan açılan ısıtıcıda ek koruma neden gerekir? | *Yazılım takılırsa yangın çıkmasın diye | Isıtıcı daha hızlı ısınsın diye | Isı WiFi sinyalini zayıflattığı için | :Ayrı bir termostat veya ısıl sigorta, program dursa da çalışır.
