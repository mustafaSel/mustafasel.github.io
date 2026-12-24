# Hafıza: mandal ve flip-flop | 6
> İki kapıyı birbirine dolarsan devre hatırlamaya başlar.
@sim sr
Üst girişi 0 yap, sonra tekrar 1 yap. Çıkış 1'de kaldı. Alt girişle aynısını yap, 0'a döndü. Devre **son emri** unutmaz.
~ Işık düğmesi: basarsın, elini çekersin, konumunda kalır.
## D flip-flop
En çok kullanılan hafıza hücresi. "Saat sinyali yükseldiği an girişteki değeri kopyala, bir dahaki saate kadar tut."
~ Fotoğraf makinesi. Deklanşöre bastığın an ne varsa onu çeker, sonra insanlar hareket etse de fotoğraf değişmez.
Yan yana 8 tanesi 1 bayt saklar (**yazmaç**). Kaydırarak bağlarsan **shift register** olur: 74HC595 ile 3 bacaktan 8 LED sürersin.
ex: 4 bayt saklamak için kaç flip-flop gerekir? | 1 bayt = 8 bit | 4 × 8 | Cevap: 32 flip-flop
## Hafıza türleri
t: Tür|Nasıl saklar?|Elektrik gidince
t: SRAM|Mandal (6 transistör)|Silinir, çok hızlı
t: DRAM|Minik kondansatör|Silinir, sürekli tazelenir
t: Flash (USB, SSD)|Hapsedilmiş elektron|Kalır
r: Geri besleme hafıza yaratır.; D flip-flop saatin kenarında fotoğraf çeker.; Flash elektriksiz de hatırlar.
? D flip-flop girişini ne zaman kopyalar? | *Saat sinyalinin kenarında | Enerji varken her an | Yalnız ilk açılışta | :İki kenar arasında giriş istediği kadar değişebilir.
? Elektrik kesilince hangisi unutmaz? | SRAM | DRAM | *Flash | :Elektronları yalıtılmış bir yerde hapistir.
? 1 bayt saklamak için kaç flip-flop gerekir? | 1 | *8 | 256 | :Bir flip-flop bir bit tutar.
