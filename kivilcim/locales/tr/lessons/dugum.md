# Bütün devreyi çözmek: düğüm ve çevre | 8
> Ohm'u ve Kirchhoff'u biliyorsun. Şimdi her direnç devresini adım adım çözen bir tarif.
~ Çok odalı bir binada herkesi tek tek izlemen gerekmez. Her katın yüksekliğini yazarsan neyin nereye yuvarlanacağını bilirsin. Düğüm yöntemi her birleşme noktasının "yüksekliğini", yani gerilimini bulur.
## 1. yöntem: düğüm gerilimleri
1. Bir noktayı toprak (0 V) seç.
2. Bilinmeyen noktalara ad ver: VA, VB...
3. Her biri için yaz: çıkan akımların toplamı sıfırdır.
4. Denklemleri çöz.
ex: 12 V, 2 kΩ üzerinden A noktasını besliyor. 6 V'luk ikinci kaynak 3 kΩ üzerinden A'ya bağlı. A'dan toprağa 6 kΩ iniyor. VA'yı bul. | Yaz: (VA − 12) ÷ 2 + (VA − 6) ÷ 3 + VA ÷ 6 = 0 (mA olarak) | Hepsini 6 ile çarp: 3(VA − 12) + 2(VA − 6) + VA = 0 | 6 × VA = 48 | Cevap: VA = 8 V
Akımlarla kontrol et: 12 V'tan (12 − 8) ÷ 2 = 2 mA gelir. 6 V'luk kaynağa (8 − 6) ÷ 3 = 0,67 mA girer. Toprağa 8 ÷ 6 = 1,33 mA iner. Giren 2, çıkan 0,67 + 1,33 = 2. Tuttu. Dikkat et: 6 V'luk kaynak şarj oluyor.
## 2. yöntem: çevre akımları
1. Devrenin her penceresine dolaşan bir akım çiz, hepsi saat yönünde.
2. Her pencere için yaz: gerilimlerin toplamı sıfırdır.
3. İki pencerenin ortak parçasından iki akımın farkı geçer.
4. Denklemleri çöz.
ex: Aynı devrede iki pencere var. I1: sol, I2: sağ, 6 kΩ ortak. | Sol: 12 = 2 × I1 + 6 × (I1 − I2), yani 8 × I1 − 6 × I2 = 12 | Sağ: 6 × (I2 − I1) + 3 × I2 + 6 = 0, yani −6 × I1 + 9 × I2 = −6 | Çöz: I1 = 2 mA, I2 = 0,67 mA | Cevap: 6 kΩ'dan 2 − 0,67 = 1,33 mA geçer, 6 × 1,33 = 8 V eder. Aynı sonuç.
## Hangisini seçmeli?
t: Durum|Kolay yöntem
t: Az birleşme noktası, çok kol|Düğüm
t: Az pencere, art arda çok parça|Çevre
t: Akım kaynağı varsa|Çoğunlukla düğüm
t: Program yazıyorsan|Düğüm (simülatörler böyle çalışır)
Üç kollu tek düğüm için hazır formül de vardır (Millman):
f: VA = (V1/R1 + V2/R2 + V3/R3) ÷ (1/R1 + 1/R2 + 1/R3) | Toprağa yalnız dirençle inen kolda V = 0
ex: Aynı devreyle dene | Üst: 12 ÷ 2 + 6 ÷ 3 + 0 = 8 | Alt: 1/2 + 1/3 + 1/6 = 1 | Cevap: 8 ÷ 1 = 8 V
x: Artı ile eksiyi karıştırmak. Düğümde bir kere "çıkan artıdır" de ve her yerde buna uy. Akım eksi çıkarsa yalnızca ters yöne akıyordur.
r: Düğüm: bir noktada akımların toplamı sıfır.; Çevre: bir pencerede gerilimlerin toplamı sıfır.; Sonucu hep öbür kuralla kontrol et.
? Düğüm yönteminde bilinmeyenler nelerdir? | *Birleşme noktalarının gerilimleri | Dirençlerin değerleri | Tellerin uzunlukları | :Gerilimleri bilince bütün akımlar Ohm kanunundan çıkar.
? Çevre akımı −3 mA çıktı. Ne demektir? | Hesap kesin yanlıştır | *Çizdiğin yönün tersine akıyordur | Direnç eksidir | :Büyüklük doğrudur, yalnız tahmin ettiğin yön terstir.
? 10 V, 1 kΩ ile A'ya, A'dan 1 kΩ ile toprağa. VA? | 10 V | *5 V | 2,5 V | :(VA − 10) + VA = 0. Bildiğin gerilim bölücüdür.
