# PLC ve otomasyon | 5
> PLC, fabrikanın toza, titreşime ve sıcağa dayanan Arduino'sudur.
Eskiden yüzlerce röle kablolarla bağlanırdı. Bir değişiklik için bütün pano sökülürdü. PLC'de bağlantıyı **programla** değiştirirsin.
## Çalışması
1. Girişleri oku (buton, algılayıcı).
2. Programı baştan sona çalıştır.
3. Çıkışları yaz (kontaktör, valf, lamba).
4. Başa dön. Birkaç milisaniyede bir tur.
## Ladder (merdiven) dili
Elektrikçiler kolay öğrensin diye röle şemasına benzer:
c: |--[ START ]--+--[/ STOP ]--( MOTOR )--|
c: |             |                        |
c: |--[ MOTOR ]--+                        |
[ ] kontak, [/ ] ters kontak, ( ) çıkış. Tanıdın mı? Bu, mühürlemenin ta kendisi.
~ Seri kontaklar AND, paralel kontaklar OR'dur. Mantık kapılarını zaten biliyorsun.
## Otomasyonun katmanları
Algılayıcı ve motor → PLC → operatör ekranı (**HMI**) → tüm fabrikayı izleyen **SCADA**.
Sanayide analog sinyal çoğunlukla **4 - 20 mA** taşınır. Neden 0 değil 4'ten başlar? 0 mA okursan kablonun **koptuğunu** anlarsın.
ex: 4 - 20 mA'lik algılayıcı 0 - 100 °C ölçüyor. 12 mA okudun. Sıcaklık? | (12 − 4) ÷ (20 − 4) = 0,5 | 0,5 × 100 | Cevap: 50 °C
!: Acil stop butonu yalnız programa bırakılmaz. Enerjiyi fiziksel olarak, güvenlik rölesiyle keser.
r: Oku, işle, yaz, tekrarla.; Seri = AND, paralel = OR.; 4 - 20 mA'de 0, kopuk kablo demektir.
? Ladder'da paralel iki kontak hangi mantıktır? | AND | *OR | NOT | :İki yoldan biri yeter.
? 4 - 20 mA'de 0 mA okumak neyi gösterir? | *Kablo kopuk | Sıcaklık sıfır | Algılayıcı orta noktada | :Sağlam algılayıcı en az 4 mA yollar.
? PLC'nin rölelere üstünlüğü? | Büyük akımları kendisi açar | Elektrik istemez | *Kablo sökmeden programla değişir | :Yeni mantık için yalnız program yüklersin.
