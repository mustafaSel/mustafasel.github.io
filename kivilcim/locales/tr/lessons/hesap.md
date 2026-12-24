# Toplama yapan devre | 5
> Birkaç kapıyı doğru bağla, devre matematik yapsın.
İkilikte dört toplama vardır: 0+0=0, 0+1=1, 1+0=1, 1+1=**10**. Son satırda toplam 0, elde 1.
Tabloya dikkat et: "toplam" sütunu **XOR**, "elde" sütunu **AND** ile aynıdır!
@sim toplayici
Buna **yarım toplayıcı** denir. Önceki basamaktan gelen eldeyi de ekleyen türü **tam toplayıcıdır**: iki yarım toplayıcı ve bir OR.
~ Lego gibi: Transistörden kapı, kapıdan toplayıcı, 64 toplayıcıdan 64 bitlik işlemci hesabı. Büyük şey, küçük şeylerin üst üste konmasıdır.
ex: 0110 ile 0011'i topla (6 + 3) | En sağ: 0 + 1 = 1 | 1 + 1 = 10, 0 yaz, elde 1 | 1 + 0 + 1 = 10, 0 yaz, elde 1 | 0 + 0 + 1 = 1 | Cevap: 1001 = 9
## Çıkarma nasıl?
Aynı devreyle! Sayının bütün bitlerini ters çevir, 1 ekle, sonra topla. Buna **ikiye tümleyen** denir.
ex: 5 − 3, 4 bit | 3 = 0011 → ters 1100 → +1 = 1101 | 0101 + 1101 = 1 0010 | Baştaki taşan 1'i at | Cevap: 0010 = 2
r: Toplam XOR, elde AND.; Tam toplayıcı eldeyi de alır.; Çıkarma, ters çevirip toplamaktır.
? Yarım toplayıcıda 1 + 1'in "toplam" çıkışı? | *0 | 1 | 2 | :1 + 1 = 10. Toplam 0 olur, elde 1 olur.
? Elde çıkışını hangi kapı üretir? | *AND | OR | XOR | :Elde yalnız ikisi de 1 ise oluşur.
? Tam toplayıcının farkı? | Yalnız eşit sayıları toplar | Onluk sayılarla çalışır | *Önceki basamağın eldesini de alır | :Uzun sayılar için peş peşe bağlanabilmesi bundandır.
