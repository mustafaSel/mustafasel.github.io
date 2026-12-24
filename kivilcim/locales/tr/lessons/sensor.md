# Algılayıcılar (sensörler) | 5
> Dünyayı elektriğe çeviren parçalar.
t: Algılayıcı|Neyi ölçer?|Ne verir?
t: LDR|Işık|Direnç
t: NTC|Sıcaklık|Direnç
t: LM35|Sıcaklık|Derece başına 10 mV
t: Mikrofon|Ses|Küçük AC
t: Ultrasonik (HC-SR04)|Mesafe|Yankı süresi
t: PIR|Hareket eden sıcak cisim|Var / yok
t: Hall|Mıknatıs|Gerilim veya var / yok
t: MPU6050|Hareket, eğim|Sayısal veri (I²C)
## Dirençli algılayıcı nasıl okunur?
Gerilim bölücüye koy. Işık değişir, direnç değişir, orta nokta gerilimi değişir.
ex: 5 V, üstte 10 kΩ direnç, altta karanlıkta 40 kΩ olan LDR. Orta nokta kaç volt? | 40 ÷ (10 + 40) = 0,8 | 5 × 0,8 | Cevap: 4 V. Parlak ışıkta LDR 1 kΩ'a iner, yaklaşık 0,45 V okursun.
@sim gece
LDR'yi seç, ışığı azalt. Otomatik gece lamban hazır. Hiç yazılım yok!
## Ultrasonik mesafe
Yarasa gibi: ses gönderir, yankıyı bekler. Ses saniyede yaklaşık 343 m gider, gidip geldiği için ikiye bölünür.
ex: Yankı 2 ms sonra geldi | 343 × 0,002 = 0,686 m | ÷ 2 | Cevap: yaklaşık 34 cm
r: Algılayıcı fiziksel şeyi elektriğe çevirir.; Dirençliler bölücüyle okunur.; Teknik belgeye (datasheet) bakmadan bağlama.
? LDR'de ışık artınca direnç? | Sabit kalır | Artar | *Azalır | :Işık elektronları serbest bırakır, LDR daha iyi iletir.
? LM35, 0,25 V veriyorsa sıcaklık? | 2,5 °C | *25 °C | 250 °C | :Derece başına 10 mV: 0,25 ÷ 0,010.
? PIR neyi algılar? | *Hareket eden sıcak cismi | Cismin rengini | Duvara olan mesafeyi | :Kızılötesi ısının değişimini görür, hiç kıpırdamayanı fark etmez.
