# Arıza bulma sanatı | 6
> İyi tamirci tahmin etmez, böler ve ölçer.
~ Kayıp anahtarını ararken evi oda oda daraltırsın. Devrede de ortadan ölç: ortası sağlamsa sorun ikinci yarıdadır. Her ölçüm işi yarıya indirir.
## Sıra
1. **Bak ve kokla:** Yanık, şişmiş kondansatör, kopuk lehim, gevşek soket. Birçok arıza burada ortaya çıkar.
2. **Besleme var mı?** Her çipin besleme bacağını ölç. İlk şüpheli hep budur.
3. **Kısa devre var mı?** Enerjisiz, bip moduyla artı ile eksi arasına bak.
4. **Sinyali takip et:** Girişten çıkışa doğru, ortadan bölerek.
5. **Tek şeyi değiştir.** İki şeyi birden değiştirirsen hangisinin düzelttiğini bilemezsin.
6. **Neden bozuldu?** Sebebi bulmadan parçayı değiştirirsen yenisi de bozulur.
ex: Sinyal 16 kattan geçiyor, biri bozuk. Hep ortadan ölçersen en çok kaç ölçüm gerekir? | 16 → 8 → 4 → 2 → 1 | Cevap: 4 ölçüm. Tek tek gitsen 15 bulabilirdi.
## Sık karşılaşılanlar
t: Belirti|İlk şüpheli
t: Hiç çalışmıyor|Sigorta, adaptör, kablo
t: Isınınca bozuluyor|Soğuk lehim, yorgun kondansatör
t: Arada bir çalışıyor|Temassızlık
t: Uğultu|Besleme kondansatörü, toprak
t: Yük binince resetleniyor|Zayıf besleme, gerilim düşümü
@task reversed
@task findShort
!: Akım sınırlı ayarlı güç kaynağı kullan. Şebekeye bağlı kartta çalışmak eğitim ister. Fişi çek, kondansatörün boşaldığını ölçerek gör.
r: Önce göz, sonra besleme.; Ortadan bölerek ara.; Sebebi bulmadan değiştirme.
? Arızada ilk ölçülecek şey? | *Besleme gerilimi | Çıkışın frekansı | Bütün dirençlerin değeri | :Besleme yoksa hiçbir şey çalışmaz.
? Neden ortadan ölçülür? | Uçlar hep 0 V'tadır | Ortaya ulaşmak daha kolaydır | *Her ölçüm şüpheli alanı yarıya indirir | :16 kat için yalnız 4 ölçüm yeter.
? Arada bir çalışan cihazda ilk şüphe? | *Temassızlık veya kötü lehim | Yanlış değerde direnç | Yanlış sigorta değeri | :Yanlış değer her zaman hata verir. Gevşek olan rastgele bozar.
