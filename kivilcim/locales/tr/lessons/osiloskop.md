# Osiloskop: elektriği görmek | 6
> Multimetre sana bir sayı söyler. Osiloskop ise film gösterir.
Ekran, gerilimi zamana göre çizer. Soldan sağa zaman, aşağıdan yukarıya gerilimdir.
~ Multimetre, "günün nasıldı?" diye sorup tek kelime almaktır. Osiloskop ise her dakikanın yazıldığı günlüktür.
@w dalga
## İşin çoğunu üç düğme yapar
1. **Volt/div:** Aşağıdan yukarıya bir karenin kaç volt olduğu. Dalga uzar veya kısalır.
2. **Time/div:** Soldan sağa bir karenin ne kadar süre olduğu. Daha çok veya daha az dalga görürsün.
3. **Tetikleme (trigger):** Çizimin hangi gerilimde başlayacağı. Görüntü yana kaçıyorsa bu ayar yanlıştır.
ex: Dalga aşağıdan yukarıya 6 kare. Ayar 2 V/div. | Tepeden tepeye: 6 × 2 = 12 V | Tepe: 12 ÷ 2 = 6 V | Sinüs için RMS: 6 × 0,707 | Cevap: tepeden tepeye 12 V, yaklaşık 4,2 V RMS
ex: Bir tam dalga 4 kare genişliğinde. Ayar 5 ms/div. | T = 4 × 5 = 20 ms | f = 1 ÷ 0,020 | Cevap: 50 Hz
## İlk ölçüm
1. Probun siyah krokodilini devrenin GND'sine tak.
2. Ucu, görmek istediğin noktaya değdir.
3. **Auto** tuşuna bas. Alet kabaca ayarları bulur.
4. 2 - 3 dalga görene kadar iki div düğmesini ayarla.
## 1x ve 10x anahtarı
Probun üstünde küçük bir anahtar vardır. **10x** konumunda sinyal on kat küçülür ama prob devreyi daha az bozar. Çoğunlukla 10x seç ve ekranda da 10x yap, yoksa on kat yanlış okursun.
## Bant genişliği
50 MHz'lik osiloskop, 50 MHz'lik sinüsü yaklaşık %30 küçük gösterir. Kare dalga için sinyalinden en az 5 kat hızlı alet hedefle.
!: Çoğu osiloskopta siyah krokodil doğrudan prizin koruma toprağına bağlıdır. Onu asla gerilimli bir noktaya takma, sıradan probla şebeke ölçme. Probun üstünden kısa devre olur, kıvılcım çıkar, can tehlikesi vardır. Osiloskobun toprağını sökmek çözüm değildir, kasasını gerilimli yapar. Şebekeyi eğitimli kişiler diferansiyel probla ölçer.
r: Yatay zaman, dikey gerilimdir.; Görüntü kayıyorsa tetiklemeyi ayarla.; Siyah krokodil topraktır, yalnız GND'ye tak.
? Ayar 1 V/div, dalga aşağıdan yukarıya 4 kare. Tepeden tepeye? | 1 V | *4 V | 2,8 V | :4 kare × 1 V.
? 1 ms/div'de bir dalga 2 kare genişliğinde. Frekans? | 2 Hz | 1000 Hz | *500 Hz | :T = 2 ms, f = 1 ÷ 0,002.
? Görüntü sürekli yana kayıyor. Neyi ayarlarsın? | *Tetiklemeyi | Ekran parlaklığını | Probun renk halkasını | :Tetikleme, her çizimi dalganın aynı noktasından başlatır.
