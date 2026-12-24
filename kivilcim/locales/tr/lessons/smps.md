# Anahtarlamalı güç: buck ve boost | 6
> Gerilimi ısıya çevirmeden düşür veya yükselt.
~ Kovayla su taşımak: büyük tanktan küçük küçük kovalarla alıp öbür tanka boşaltırsın. Hiç dökmezsen kayıp olmaz. Kova burada **bobindir**.
## Buck (düşürücü)
Anahtar açılır kapanır, bobin ve kondansatör ortalamayı alır.
f: Vçıkış = D × Vgiriş | D: görev oranı, 0 - 1
ex: 12 V'tan 5 V | D = 5 ÷ 12 | Cevap: %42 açık, %58 kapalı
## Boost (yükseltici)
Önce anahtar iletir ve bobine enerji dolar. Sonra anahtar akımı keser. Bobin tepmesi, gerilimini girişin üstüne ekler. 3,7 V pilden 5 V USB çıkaran powerbank budur.
f: Vçıkış = Vgiriş ÷ (1 − D) | D büyüdükçe gerilim artar
ex: 5 V'tan 20 V | 1 − D = 5 ÷ 20 = 0,25 | Cevap: D = %75
Bu formüller ideal parçalar içindir. Gerçek devrede kayıpları karşılamak için D biraz daha büyüktür.
## Karşılaştırma
t: |Doğrusal (7805)|Anahtarlamalı
t: Verim|%30 - 60|%85 - 95
t: Gürültü|Çok az|Var, filtre ister
t: Yükseltebilir mi?|Hayır|Evet
Telefon adaptöründeki tür **flyback**'tir: bobinin yerinde küçük bir trafo vardır, hem düşürür hem de şebekeden yalıtır. Frekans yüksek olduğu için (65 kHz ve üstü) trafo minicik kalır.
x: Yükseltince güç de artar sanmak. 5 V 2 A'den (10 W) 20 V alırsan en çok 0,5 A, gerçekte biraz daha azını alırsın.
!: Şebekeye bağlı anahtarlamalı kaynağın giriş tarafında, fiş çekildikten sonra bile bir süre yaklaşık 325 V DC kalır. Düşük gerilimli hazır buck ve boost modülleriyle öğren, adaptör açma.
r: Buck: V × D. Boost: V ÷ (1 − D).; Enerjiyi bobin taşır.; Yüksek frekans, küçük parça.
? Buck, 24 V giriş, D = 0,5. Çıkış? | *12 V | 48 V | 24 V | :Vçıkış = D × Vgiriş = 0,5 × 24.
? Boost, 6 V giriş, D = 0,5. Çıkış? | 3 V | *12 V | 6 V | :Vçıkış = Vgiriş ÷ (1 − D) = 6 ÷ 0,5.
? Powerbank'ta 3,7 V nasıl 5 V olur? | Doğrusal regülatörle | Gerilim bölücüyle | *Boost dönüştürücüyle | :Bölücü ve doğrusal regülatör yalnız düşürebilir.
