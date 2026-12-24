# Mantık kapıları | 6
> Kapı, girişlerine bakıp 0 veya 1 diyen minik hakemdir.
@w kapi
- **AND (ve):** İkisi de 1 ise 1. "Ehliyetin **ve** anahtarın varsa araba sürersin."
- **OR (veya):** Biri yeter. "Nakit **veya** kartla öde."
- **NOT (değil):** Tersini söyler.
- **XOR:** Farklıysa 1. Merdiven lambası gibi.
- **NAND, NOR:** AND ve OR'un tersi.
@sim kapilar
## NAND ustadır
Yalnız NAND kullanarak bütün kapıları, dolayısıyla bütün bir bilgisayarı yapabilirsin. Buna **evrensel kapı** denir. Görevlerde OR yapmayı dene.
@task nandOr
ex: A = 1, B = 0. NOT (A AND B) kaçtır? | A AND B = 0 | 0'ın tersi | Cevap: 1. NAND kapısı tam bunu verir.
## Kapının içinde ne var?
Transistörler. İki transistörü seri bağlarsan AND davranışı (ikisi de açılmalı), paralel bağlarsan OR davranışı çıkar. Modern çiplerde (CMOS) her kapı, birbirinin tersi çalışan MOSFET çiftleridir. Beklerken neredeyse hiç akım çekmez.
x: Boştaki girişi bağlamadan bırakmak. Havada kalan giriş rastgele 0 ve 1 olur. Artıya veya toprağa 10 kΩ ile bağla.
r: AND hepsi, OR biri, XOR farklı.; NAND ile her şey yapılır.; Girişi boşta bırakma.
? AND kapısında 1 ve 0: çıkış? | *0 | 1 | Belirsiz | :AND, bütün girişlerin 1 olmasını ister.
? XOR kapısında 1 ve 1: çıkış? | 2 | 1 | *0 | :Aynılar, fark yok.
? Hangi kapı tek başına hepsini yapmaya yeter? | AND | OR | *NAND | :NAND ile NOT, AND ve OR kurulur. NOR da tek başına yeter.
