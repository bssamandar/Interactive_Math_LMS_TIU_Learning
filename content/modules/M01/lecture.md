<!-- Generated from 1-mavzu_Mulohazalar_mantiqi_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. -->

# 1-BOB. Asoslar: Mantiq va isbotlar <a id="M01-L-CH1"></a>

**1.1 Mulohazalar mantiqi**  
**1.2 Mulohazalar mantiqining tatbiqlari**  
Mantiq qoidalari matematik tasdiqlarning ma’nosini belgilaydi. Masalan, bu qoidalar bizga “Ikki son kvadratining yig’indisi ko’rinishida yozib bo’lmaydigan butun son mavjud” va “Har qanday musbat $n$ butun son uchun dastlabki $n$ ta musbat butun sonlar yig’indisi $n(n + 1)/2$ ga teng” kabi mulohazalarni tushunishga va ular ustida mulohaza yuritishga yordam beradi. Mantiq barcha matematik fikrlashning, shuningdek, barcha avtomatlashtirilgan xulosalarning asosidir. U hisoblash mashinalarini loyihalashda, tizimlar spetsifikatsiyasida, sun’iy intellektda, kompyuter dasturlashda, dasturlash tillarida va kompyuter fanining boshqa ko’plab sohalarida, shuningdek, ko’plab boshqa tadqiqot yo’nalishlarida amaliy tatbiqqa ega.

Matematikani tushunish uchun biz to’g’ri matematik dalil nima ekanligini, ya’ni isbotni tushunishimiz kerak. Matematik tasdiq isbotlangandan so’ng, biz uni teorema deb ataymiz. Muayyan mavzudagi teoremalar to’plami bizning shu mavzu bo’yicha bilimlarimizni tartibga soladi. Matematik mavzuni o’rganish uchun inson nafaqat bayon etilgan matnlarni o’qishi, balki ushbu mavzu bo’yicha matematik dalillarni faol ravishda tuza olishi kerak. Bundan tashqari, teoremaning isbotini bilish ko’pincha natijani yangi vaziyatlarga moslashtirish imkonini beradi.

Isbotlar butun matematika bo’ylab muhimligini hamma bilsa-da, ko’pchilik isbotlarning kompyuter fanlarida qanchalik muhimligidan hayratda qolishi mumkin. Aslida isbotlar kompyuter dasturlari barcha mumkin bo’lgan kirish qiymatlari uchun to’g’ri natija berishini tekshirish, algoritmlar har doim to’g’ri natija berishini ko’rsatish, tizim xavfsizligini ta’minlash va sun’iy intellekt yaratish uchun qo’llaniladi. Bundan tashqari, hatto kompyuterlarning o’z isbotlarini mustaqil yaratishiga imkon beruvchi avtomatlashtirilgan xulosa chiqarish tizimlari ham ishlab chiqilgan.

Ushbu bobda biz to’g’ri matematik dalil nimalardan iborat ekanligini tushuntiramiz va ushbu dalillarni tuzish vositalari bilan tanishamiz. Biz ko’plab turli xil natijalarni isbotlash imkonini beruvchi turli xil isbot usullari arsenalini ishlab chiqamiz. Ko’pgina turli xil isbot usullari bilan tanishganimizdan so’ng, isbotlarni tuzish uchun bir nechta strategiyalarni o’rganamiz. Shuningdek, biz faraz (gipoteza) tushunchasini kiritamiz va farazlarni o’rganish orqali matematikaning rivojlanish jarayonini tushuntiramiz.

## 1.1-§. Mulohazalar mantiqi <a id="M01-L-1.1"></a>

### 1.1.1 Kirish <a id="M01-L-1.1.1"></a>

Mantiq qoidalari matematik tasdiqlarga aniq ma’no beradi. Bu qoidalar to’g’ri va noto’g’ri matematik dalillarni ajratish uchun ishlatiladi. Ushbu kitobning asosiy maqsadi o’quvchini matematik dalillarni tushunishga va to’g’ri tuzishga o’rgatish bo’lganligi sababli, biz diskret matematikani o’rganishni mantiqqa kirishdan boshlaymiz.

Matematik mulohazalarni tushunishdagi ahamiyatidan tashqari, mantiq kompyuter fanlarida ko’plab tatbiqlarga ega. Bu qoidalar kompyuter sxemalarini loyihalashda, kompyuter dasturlarini tuzishda, dasturlarning to’g’riligini tekshirishda va boshqa ko’plab sohalarda qo’llaniladi. Bundan tashqari, isbotlarning barchasini bo’lmasa-da, ba’zi turlarini avtomatik ravishda yaratish uchun dasturiy ta’minot tizimlari ishlab chiqilgan. Biz mantiqning ushbu tatbiqlarini hozirgi va keyingi boblarda ko’rib chiqamiz.

### 1.1.2 Mulohazalar <a id="M01-L-1.1.2"></a>

Biz mantiqning asosiy qurilish bloklari — mulohazalar bilan tanishishdan boshlaymiz. **Mulohaza** — bu rost yoki yolg’on bo’lishi mumkin bo’lgan, lekin bir vaqtning o’zida ham rost, ham yolg’on bo’la olmaydigan darak gapdir (ya’ni haqiqatni e’lon qiluvchi gap).

<a id="M01-L-EX-1.1-01"></a>
**MISOL 1**

Quyidagi barcha darak gaplar mulohazalarga misol bo’ladi:

1.  Vashington — Amerika Qo’shma Shtatlarining poytaxti.

2.  Toronto — Kanadaning poytaxti.

3.  $1 + 1 = 2$.

4.  $2 + 2 = 3$.

1 va 3-mulohazalar rost, 2 va 4-mulohazalar esa yolg’ondir. ∎

---

Mulohaza bo’lmagan ba’zi gaplar 2-misolda keltirilgan.

<a id="M01-L-EX-1.1-02"></a>
**MISOL 2**

Quyidagi gaplarni ko’rib chiqing:

1.  Soat necha bo’ldi?

2.  Buni diqqat bilan o’qing.

3.  $x + 1 = 2$.

4.  $x + y = z$.

1 va 2-gaplar mulohaza emas, chunki ular darak gaplar emas. 3 va 4-gaplar ham mulohaza hisoblanmaydi, chunki ular na rost va na yolg’ondir. E’tibor bering, 3 va 4-gaplar o’zgaruvchilarga aniq qiymatlar berilganda mulohazaga aylanishi mumkin. Biz bunday gaplarni mulohazalarga aylantirishning boshqa usullarini 1.4-bo’limda ko’rib chiqamiz. ∎

---

Biz mulohazalarni belgilash uchun **mulohazaviy o’zgaruvchilardan** (yoki **sentensial o’zgaruvchilardan**) foydalanamiz. Xuddi harflar sonli o’zgaruvchilarni belgilashda qo’llanilgani kabi, $p, q, r, s, \dots$ harflari odatda mulohazaviy o’zgaruvchilar sifatida ishlatiladi. Mulohazaning **mantiqiy qiymati** (truth value) agar u rost bo’lsa T bilan, yolg’on bo’lsa F bilan belgilanadi. Sodda mulohazalar yordamida ifodalab bo’lmaydigan mulohazalar **atomar mulohazalar** deb ataladi.

Mulohazalar bilan shug’ullanuvchi mantiq sohasi **mulohazalar hisobi** yoki **mulohazalar mantiqi** deb ataladi. U birinchi marta bundan 2300 yil muqaddam yunon faylasufi Aristotel tomonidan tizimli ravishda ishlab chiqilgan [^1].

Endi e’tiborimizni mavjud mulohazalardan yangi mulohazalar hosil qilish usullariga qaratamiz. Bu usullar 1854-yilda ingliz matematigi Jorj Bul tomonidan o’zining “Tafakkur qonunlari” (The Laws of Thought) kitobida yoritilgan. Ko’pgina matematik tasdiqlar bir yoki bir nechta mulohazalarni birlashtirish orqali hosil qilinadi. Mavjud mulohazalardan **mantiqiy operatorlar** yordamida hosil qilingan yangi mulohazalar **murakkab mulohazalar** deb ataladi.

<a id="M01-L-DEF-01"></a>
> **Ta'rif 1.**
>
> Faraz qilaylik, $p$ mulohaza bo’lsin. $p$ ning **inkori**, $\neg p$ (shuningdek, $\bar{p}$ kabi ham belgilanadi) bilan belgilanadi va quyidagi tasdiqdir:
>
> “$p$ bo’lishi noto’g’ri.”
>
> $\neg p$ mulohazasi “$p$ emas” deb o’qiladi. $p$ ning inkorining mantiqiy qiymati, $\neg p$, $p$ ning mantiqiy qiymatiga qarama-qarshidir.
>


***Eslatma:*** Inkor operatorining belgilanishi standartlashtirilmagan. Matematikada $p$ ning inkorini ifodalash uchun $\neg p$ va $\bar{p}$ eng ko’p qo’llaniladigan belgilar bo’lsada, siz $\sim p, -p, p', Np$ va $!p$ kabi boshqa belgilarni ham uchratishingiz mumkin.

<a id="M01-L-EX-1.1-03"></a>
**MISOL 3**

Quyidagi mulohazaning inkorini toping:

“Sardorning shaxsiy kompyuteri Linux operatsion tizimida ishlaydi”

va buni oddiy tilda ifodalang.

*Yechilishi:* Inkor mulohaza quyidagicha bo’ladi:

“Sardorning shaxsiy kompyuteri Linux operatsion tizimida ishlashi noto’g’ri.”

Ushbu inkorni soddaroq qilib quyidagicha ifodalash mumkin:

“Sardorning shaxsiy kompyuteri Linux operatsion tizimida ishlamaydi.”

∎

---

<a id="M01-L-EX-1.1-04"></a>
**MISOL 4**

Quyidagi mulohazaning inkorini toping:

“Sarvarning smartfoni kamida 32 GB xotiraga ega”

va buni oddiy tilda ifodalang.

*Yechilishi:* Inkor mulohaza quyidagicha bo’ladi:

“Sarvarning smartfoni kamida 32 GB xotiraga ega ekanligi noto’g’ri.”

Ushbu inkor quyidagicha ham ifodalanishi mumkin:

“Sarvarning smartfoni kamida 32 GB xotiraga ega emas”

yoki yanada soddaroq qilib:

“Sarvarning smartfoni 32 GB dan kam xotiraga ega.”

∎

---

| $p$ | $\neg p$ |
|:---:|:--------:|
|  T  |    F     |
|  F  |    T     |

<a id="M01-L-TAB-1.1.1"></a>
*Jadval 1.1.1: $p$ mulohaza inkorining mantiqiy jadvali.*

1.1.1-jadvalda $p$ mulohaza inkorining **mantiqiy jadvali** (truth table) keltirilgan. Bu jadvalda $p$ ning ikkita mumkin bo’lgan mantiqiy qiymatining har biri uchun alohida satr mavjud. Har bir satr $p$ ning mantiqiy qiymatiga mos keladigan $\neg p$ ning qiymatini ko’rsatadi.

<a id="M01-L-DEF-02"></a>
> **Ta'rif 2.**
>
> Faraz qilaylik, $p$ va $q$ mulohazalar bo’lsin. $p$ va $q$ ning **konyunksiyasi** (conjunction), $p \wedge q$ kabi belgilanadi va bu “$p$ va $q$” mulohazasidir. $p \wedge q$ konyunksiyasi faqat $p$ va $q$ ning ikkalasi ham rost bo‘lgandagina rost, qolgan barcha hollarda yolg‘ondir.
>


1.1.2-jadvalda $p \wedge q$ ning mantiqiy jadvali keltirilgan. Bu jadvalda $p$ va $q$ mantiqiy qiymatlarining to’rtta mumkin bo’lgan kombinatsiyasi uchun satrlar mavjud: TT, TF, FT, va FF.

Mantiqda ba’zan konyunksiyada “va” so‘zi o‘rniga “lekin” so’zi ham ishlatiladi. Masalan, “Quyosh charaqlamoqda, lekin yomg’ir yog’yapti” gapi “Quyosh charaqlamoqda va yomg’ir yog’yapti” deyishning yana bir usulidir.

<a id="M01-L-EX-1.1-05"></a>
**MISOL 5**

$p$ va $q$ mulohazalarining konyunksiyasini toping, bu yerda $p$ — “Jaloliddinning shaxsiy kompyuteri 16 GB dan ortiq bo’sh disk maydoniga ega” va $q$ — “Jaloliddinning kompyuter protsessori 1 GHz dan tezroq ishlaydi”.

*Yechilishi:* Ushbu mulohazalarning konyunksiyasi, $p \wedge q$, quyidagicha bo’ladi: “Jaloliddinning shaxsiy kompyuteri 16 GB dan ortiq bo’sh disk maydoniga ega va uning protsessori 1 GHz dan tezroq ishlaydi”. Bu konyunksiya rost bo’lishi uchun ikkala shart ham bajarilishi kerak. ∎

---

<a id="M01-L-DEF-03"></a>
> **Ta'rif 3.**
>
> Faraz qilaylik, $p$ va $q$ mulohazalar bo’lsin. $p$ va $q$ ning **dizyunksiyasi** (disjunction), $p \vee q$ kabi belgilanadi va bu “$p$ yoki $q$” mulohazasidir. $p \vee q$ dizyunksiyasi faqat $p$ va $q$ ning ikkalasi ham yolg’on bo’lgandagina yolg’on, qolgan hollarda rostdir.
>


| $p$ | $q$ | $p \wedge q$ |
|:---:|:---:|:------------:|
|  T  |  T  |      T       |
|  T  |  F  |      F       |
|  F  |  T  |      F       |
|  F  |  F  |      F       |

<a id="M01-L-TAB-1.1.2"></a>
*Jadval 1.1.2: Ikki mulohaza konyunksiyasining mantiqiy jadvali.*

| $p$ | $q$ | $p \vee q$ |
|:---:|:---:|:----------:|
|  T  |  T  |     T      |
|  T  |  F  |     T      |
|  F  |  T  |     T      |
|  F  |  F  |     F      |

<a id="M01-L-TAB-1.1.3"></a>
*Jadval 1.1.3: Ikki mulohaza dizyunksiyasining mantiqiy jadvali.*

Dizyunksiyada “yoki” bog’lovchisining qo’llanilishi ingliz tilidagi (va o’zbek tilidagi) “yoki” so’zining ikki xil ishlatilishidan biri — **inklyuziv yoki** (inclusive or) ma’nosiga mos keladi. Dizyunksiya kamida bitta mulohaza rost bo’lganda rost bo’ladi. Ya’ni, $p \vee q$ mulohazasi $p$ va $q$ ning ikkalasi ham rost bo’lganda yoki ulardan aynan bittasi rost bo’lganda rostdir.

<a id="M01-L-EX-1.1-06"></a>
**MISOL 6**

Mulohazalar mantiqidan foydalanib, quyidagi gapni ifodalang: “Hisob yoki informatika kursini o’qigan talabalar ushbu guruhga kirishlari mumkin”. Bu yerda $p$: “Talaba Hisob kursini o’qigan” va $q$: “Talaba informatika kursini o’qigan”.

*Yechilishi:* Biz ushbu gapni shunday tushunamizki, guruhga ham hisobni, ham informatika kursini o’qigan talabalar, yoki faqat bitta fanni o’qiganlar kira oladi. Shunday qilib, ushbu gapni $p \vee q$ ko’rinishidagi inklyuziv yoki (dizyunksiya) sifatida ifodalash mumkin. ∎

---

<a id="M01-L-EX-1.1-07"></a>
**MISOL 7**

5-misoldagi $p$ va $q$ mulohazalari uchun ularning dizyunksiyasi nima bo’ladi?

*Yechilishi:* $p$ va $q$ mulohazalarining dizyunksiyasi, $p \vee q$, quyidagicha bo’ladi:

“Jaloliddinning shaxsiy kompyuteri 16 GB dan ortiq bo’sh disk maydoniga ega yoki uning protsessori 1 GHz dan tezroq ishlaydi.”

Ushbu mulohaza Jaloliddinning kompyuteri 16 GB dan ortiq bo’sh joyga ega bo’lganda yoki uning protsessori 1 GHz dan tezroq ishlaganda rost bo’ladi (ikkala shart ham bajarilishi rostlikni ta’minlaydi). Bu mulohaza faqat ikkala shart ham bajarilmaganda, ya’ni kompyuterda bo’sh joy 16 GB yoki undan kam bo’lganda va protsessor 1 GHz yoki undan sekin ishlaganda yolg’on bo’ladi. ∎

---

Dizyunksiyadan tashqari, “yoki” bog’lovchisi **eksklyuziv yoki** (exclusive or) ma’nosini ifodalash uchun ham qo’llaniladi. Ikki mulohazaning dizyunksiyasidan farqli o’laroq, $p$ va $q$ ning eksklyuziv yoki amali $p$ va $q$ mulohazalarining *aynan bittasi* rost bo’lganda rost bo’ladi; ikkalasi ham rost bo’lganda esa yolg’on bo’ladi (ikkalasi yolg’on bo’lganda ham yolg’on).

<a id="M01-L-DEF-04"></a>
> **Ta'rif 4.**
>
> Faraz qilaylik, $p$ va $q$ mulohazalar bo’lsin. $p$ va $q$ ning **eksklyuziv yoki** amali, $p \oplus q$ (yoki $p \text{ XOR } q$) kabi belgilanadi va u $p$ va $q$ dan aynan bittasi rost bo’lganda rost, qolgan hollarda yolg’on bo’ladigan mulohazadir.
>


1.1.4-jadvalda ikki mulohazaning eksklyuziv yoki amali uchun mantiqiy jadval keltirilgan.

<a id="M01-L-EX-1.1-08"></a>
**MISOL 8**

Faraz qilaylik, $p$ va $q$ quyidagi mulohazalar bo’lsin: $p$ — “Talaba kechki ovqatga salat yeyishi mumkin” va $q$ — “Talaba kechki ovqatga sho’rva ichishi mumkin”. $p \oplus q$, ya’ni $p$ va $q$ ning eksklyuziv yoki amali nima bo’ladi?

*Yechilishi:* $p$ va $q$ ning eksklyuziv yoki amali shunday tasdiqki, u faqat $p$ va $q$ dan aynan bittasi rost bo’lganda rost bo’ladi. Ya’ni, $p \oplus q$: “Talaba kechki ovqatga sho’rva yoki salat yeyishi mumkin, lekin ikkalasini birga emas”. E’tibor bering, bu ko’pincha kundalik tilda “Talaba kechki ovqatga sho’rva yoki salat yeyishi mumkin” deb aytiladi va ikkalasini birga tanlash mumkin emasligi ochiq ta’kidlanmaydi. ∎

---

<a id="M01-L-EX-1.1-09"></a>
**MISOL 9**

Quyidagi gapni mulohazalar mantiqi yordamida ifodalang: “Men barcha jamg’armamni Yevropaga sayohat qilishga yoki elektr avtomobil sotib olishga sarflayman”. Bunda $p$: “Men barcha jamg’armamni Yevropaga sayohat qilishga sarflayman” va $q$: “Men barcha jamg’armamni elektr avtomobil sotib olishga sarflayman”.

*Yechilishi:* Ushbu gapni tarjima qilish uchun, birinchi navbatda, undagi “yoki” bog’lovchisi eksklyuziv yoki ekanligiga e’tibor qaratamiz. Chunki so’zlovchi o’zining barcha jamg’armasini yo sayohatga, yo mashinaga sarflashi mumkin, lekin ikkalasiga bir vaqtda sarflay olmaydi (har bir variant barcha jamg’armani talab qiladi). Shunday qilib, bu tasdiq $p \oplus q$ ko’rinishida ifodalanadi. ∎

---

[^2]

### 1.1.3 Shartli mulohazalar <a id="M01-L-1.1.3"></a>

Biz mulohazalarni birlashtirishning yana bir necha muhim usullarini muhokama qilamiz.

<a id="M01-L-DEF-05"></a>
> **Ta'rif 5.**
>
> Faraz qilaylik, $p$ va $q$ mulohazalar bo’lsin. **Shartli mulohaza** $p \rightarrow q$, bu “agar $p$, u holda $q$” tasdig’idir. $p \rightarrow q$ shartli mulohazasi faqat $p$ rost va $q$ yolg’on bo’lganda yolg’on, qolgan barcha hollarda rostdir. $p \rightarrow q$ shartli mulohazasida $p$ **gipoteza** (yoki **antetsedent**, **shart**), $q$ esa **xulosa** (yoki **konsekvent**, **natija**) deb ataladi.
>


$p \rightarrow q$ tasdig’i shartli mulohaza deb ataladi, chunki $p \rightarrow q$ tasdig’i $q$ mulohazasi $p$ sharti bajarilgandagina rost bo’lishini bildiradi. Shartli mulohaza, shuningdek, **implikatsiya** deb ham ataladi.

$p \rightarrow q$ shartli mulohazasi uchun 1.1.5-jadvalda keltirilgan. E’tibor bering, $p \rightarrow q$ tasdig’i ham $p$, ham $q$ rost bo’lganda va $p$ yolg’on bo’lganda ($q$ ning mantiqiy qiymatidan qat’i nazar) rost bo’ladi.

| $p$ | $q$ | $p \oplus q$ |
|:---:|:---:|:------------:|
|  T  |  T  |      F       |
|  T  |  F  |      T       |
|  F  |  T  |      T       |
|  F  |  F  |      F       |

<a id="M01-L-TAB-1.1.4"></a>
*Jadval 1.1.4: Ikki mulohaza eksklyuziv yoki amali uchun mantiqiy jadval.*

| $p$ | $q$ | $p \rightarrow q$ |
|:---:|:---:|:-----------------:|
|  T  |  T  |         T         |
|  T  |  F  |         F         |
|  F  |  T  |         T         |
|  F  |  F  |         T         |

<a id="M01-L-TAB-1.1.5"></a>
*Jadval 1.1.5: Shartli mulohaza $p \rightarrow q$ uchun mantiqiy jadval.*

Shartli mulohazalar matematik mulohazalarda juda muhim rol o’ynaganligi sababli, $p \rightarrow q$ ni ifodalash uchun turli xil terminologiyalardan foydalaniladi. Siz quyidagilarning deyarli barchasini uchratishingiz mumkin:

- “agar $p$, u holda $q$” “$p$ implikatsiyalaydi $q$ ni”

- “agar $p, q$” “faqat agar $q$ bo’lsa, $p$”

- “$p$ bo’lishi $q$ uchun yetarli” “$q$ uchun yetarli shart $p$”

- “agar $p$ bo’lsa, $q$” “$p$ har safar bajarilganda $q$”

- “$p$ bo’lganda $q$” “$p$ bo’lishi uchun $q$ zarur”

- “$p$ dan $q$ kelib chiqadi” “$p$ bo’lishi uchun zaruriy shart $q$”

- “agar $\neg p$ bo’lmasa, $q$” “agar $p$ bo’lsa, $q$ ta’minlanadi”

Shartli mulohazaning mantiqiy qiymatini tushunishning foydali usuli — uni majburiyat yoki shartnoma deb tasavvur qilishdir. Masalan, ko’plab siyosatchilar saylovoldi kampaniyasida beradigan va’dasi:

“Agar men saylansam, soliqlarni kamaytiraman.”

Agar siyosatchi saylansa, saylovchilar undan soliqlarni kamaytirishini kutishadi. Bundan tashqari, agar siyosatchi saylanmasa, saylovchilar soliqlarning kamayishini kutishmaydi, garchi saylanmagan shaxs soliqlarni kamaytirishga yetarli ta’sirga ega bo’lishi mumkin bo’lsa-da. Siyosatchi faqat saylanganda soliqlarni kamaytirmasagina o’z va’dasini (shartnomasini) buzgan hisoblanadi. Bu oxirgi holat $p$ rost, lekin $q$ yolg’on bo’lgan $p \rightarrow q$ holatiga mos keladi.

Xuddi shunday, professor tomonidan aytilishi mumkin bo’lgan ushbu tasdiqni ko’rib chiqing:

“Agar siz yakuniy imtihondan 100% natija olsangiz, sizga A baho qo’yaman.”

Agar siz 100% natija olsangiz, professor sizga A baho berishini kutasiz. Agar siz 100% olmasangiz va baribir A baho olsangiz yoki olmasangiz (boshqa omillarga ko’ra), professor va’dasini buzmagan bo’ladi. Biroq, agar siz 100% olsangiz-u, professor sizga A baho bermasa, siz o’zingizni aldangan his qilasiz.

***Eslatma:*** $p \rightarrow q$ implikatsiyasini ifodalashning ba’zi usullari biroz chalkash bo’lishi mumkinligi sababli, qo’shimcha ko’rsatmalar beramiz. Yodda tutingki, “faqat agar $q$ bo’lsa, $p$” iborasi $q$ bo’lmaganda $p$ rost bo’la olmasligini bildiradi. Ya’ni, agar $p$ rost bo’lsa, $q$ albatta rost bo’lishi shart.

Masalan, professor sizga shunday deydi:

“Siz ushbu kursdan faqat agar yakuniy ballingiz kamida 90% bo’lsa, A baho olishingiz mumkin.”

Agar siz A baho olsangiz, bilingki, sizning yakuniy ballingiz kamida 90% bo’lgan. Agar ballingiz 90% dan kam bo’lsa, siz A baho ola olmaysiz. Ballingiz kamida 90% bo’lsa esa, boshqa omillarga qarab A baho olishingiz ham, olmasligingiz ham mumkin. E’tiborli bo’ling, $p \rightarrow q$ ni ifodalash uchun hech qachon “agar $p$ bo’lsa, faqat $q$” shaklidan foydalanmang, chunki bu noto’g’ri. “Faqat” so’zi bu yerda hal qiluvchi rol o’ynaydi.

To’liqroq tushunish uchun, “$p$ bo’lishi uchun $q$ zarur” iborasi $q$ bo’lmasa $p$ ning rost bo’lishi imkonsizligini bildiradi. Bu esa $p$ rost bo’lsa, $q$ ham albatta rost bo’lishi kerak degan gap bilan bir xildir. Xuddi shunday, “$q$ bo’lishi uchun $p$ yetarli” iborasi $p$ rost bo’lsa, $q$ ham albatta rost bo’lishi kerakligini anglatadi.

> *Hoshiya:* Agar ushbu xatboshini diqqat bilan o’qimasangiz, shartli mulohazalarda “agar... bo’lmasa” (*unless*) so’zining ishlatilishini tushunishda qiynalishingiz mumkin.

“Agar $\neg p$ bo’lmasa, $q$” iborasi “agar $p$ bo’lsa, $q$” bilan bir xil shartli mulohazani ifodalashini yodda tuting. E’tibor bering, “agar $\neg p$ bo’lmasa, $q$” deganda, agar $\neg p$ yolg’on bo’lsa, u holda $q$ rost bo’lishi kerakligi tushuniladi. Ya’ni, $p$ rost bo’lsa-yu, lekin $q$ yolg’on bo’lgan holatda bu tasdiq yolg’on bo’ladi, qolgan barcha hollarda u rostdir. Shunday qilib, “agar $\neg p$ bo’lmasa, $q$” va $p \rightarrow q$ har doim bir xil mantiqiy qiymatga ega bo’ladi.

Shartli mulohazalar va kundalik tildagi gaplar o’rtasidagi tarjimani 10-misolda ko’rib chiqamiz.

<a id="M01-L-EX-1.1-10"></a>
**MISOL 10**

Faraz qilaylik, $p$: “Sardor diskret matematikani o’rganadi” va $q$: “Sardor yaxshi ish topadi”. $p \rightarrow q$ shartli mulohazasini oddiy tildagi gap sifatida ifodalang.

*Yechilishi:* Shartli mulohazalarning ta’rifidan kelib chiqib, $p$ gipoteza va $q$ xulosa bo’lganda, $p \rightarrow q$ quyidagicha ifodalanadi:

“Agar Sardor diskret matematikani o’rgansa, u yaxshi ish topadi.”

Ushbu shartli mulohazani ifodalashning ko’plab boshqa usullari ham mavjud. Ulardan eng tabiiylari quyidagilardir:

- “Sardor yaxshi ish topadi, qachonki u diskret matematikani o’rgansa.”

- “Sardor yaxshi ish topishi uchun uning diskret matematikani o’rganishi yetarlidir.”

- “Sardor yaxshi ish topadi, agar u diskret matematikani o’rganishni to’xtatmasa.”

∎

---

E’tibor bering, biz ta’riflagan shartli mulohazalar tushunchasi kundalik tildagi ma’nodan ko’ra umumiyroqdir. Masalan, kundalik tilda:

“Agar kun quyoshli bo’lsa, biz plyajga boramiz”

kabi gaplar gipoteza va xulosa o’rtasida bog’liqlik mavjud bo’lganda ishlatiladi. Biroq, mantiqiy nuqtai nazardan quyidagi tasdiq:

“Agar Sarvar smartfonga ega bo’lsa, u holda $2 + 3 = 5$”

shartli mulohaza ta’rifiga ko’ra rost hisoblanadi, chunki uning xulosasi rostdir (bunda gipotezaning mantiqiy qiymati ahamiyatga ega emas). Xuddi shuningdek:

“Agar Sarvar smartfonga ega bo’lsa, u holda $2 + 3 = 6$”

tasdig’i ham, agar Sarvarning smartfoni bo’lmasa, rost hisoblanadi (garchi $2 + 3 = 6$ yolg’on bo’lsada). Biz bunday gaplarni kundalik tilda ishlatmaymiz (faqat sarkazm holatlaridan tashqari), chunki gipoteza va xulosa o’rtasida bog’liqlik yo’q.

Matematik mulohazalarda biz shartli mulohazalarni umumiyroq deb hisoblaymiz. Shartli mulohazaning mantiqiy tushunchasi sabab-oqibat munosabatlaridan mustaqildir. Bizning ta’rifimiz faqat mantiqiy qiymatlarga asoslangan.

Dasturlash tillarida qo’llaniladigan `if-then` konstruksiyasi mantiqdagi shartli mulohazadan farq qiladi. Aksariyat dasturlash tillarida `if `$p$` then `$S$ ko’rinishidagi buyruqlar mavjud bo’lib, bunda $p$ mulohaza va $S$ dasturiy segment (bajarilishi kerak bo’lgan bir yoki bir nechta buyruqlar) hisoblanadi. Garchi bu shartli mulohazaga o’xshasada, $S$ mulohaza emas, balki buyruqlar to’plamidir. Dastur bajarilayotganda, agar $p$ rost bo’lsa, $S$ segmenti ijro etiladi, agar $p$ yolg’on bo’lsa, $S$ segmenti bajarilmasdan o’tkazib yuboriladi.

<a id="M01-L-EX-1.1-11"></a>
**MISOL 11**

Quyidagi buyruq bajarilgandan so’ng $x$ o’zgaruvchisining qiymati qanday bo’ladi?

`if `$2 + 2 = 4$` then `$x := x + 1$

Agar ushbu buyruqqa qadar $x = 0$ bo’lgan bo’lsa? (Bu yerda $:=$ belgisi o’zlashtirish operatorini bildiradi. $x := x + 1$ ifodasi $x + 1$ qiymatini $x$ o’zgaruvchisiga o’zlashtirishni anglatadi).

*Yechilishi:* $2 + 2 = 4$ mulohazasi rost bo’lganligi sababli, $x := x + 1$ o’zlashtirish buyrug’i bajariladi. Shunday qilib, ushbu buyruqdan so’ng $x$ ning qiymati $0 + 1 = 1$ ga teng bo’ladi. ∎

---

**Teskari, kontrapozitiv va inversiya**

Biz $p \rightarrow q$ shartli mulohazasi asosida bir nechta yangi shartli mulohazalarni hosil qilishimiz mumkin. Xususan, tez-tez uchrab turadigan uchta bog’liq mulohaza mavjud:

- $q \rightarrow p$ mulohazasi $p \rightarrow q$ ning **teskarisi** (converse) deb ataladi.

- $\neg q \rightarrow \neg p$ mulohazasi $p \rightarrow q$ ning **kontrapozitivi** (contrapositive) deb ataladi.

- $\neg p \rightarrow \neg q$ mulohazasi $p \rightarrow q$ ning **inversiyasi** (inverse) deb ataladi.

Biz shuni ko’ramizki, ushbu uchta kombinatsiyadan faqat kontrapozitiv ($\neg q \rightarrow \neg p$) har doim asl $p \rightarrow q$ mulohazasi bilan bir xil mantiqiy qiymatga ega bo’ladi.

Dastlab, shartli mulohaza $p \rightarrow q$ va uning kontrapozitivi $\neg q \rightarrow \neg p$ har doim bir xil mantiqiy qiymatga ega ekanligini ko’rsatamiz. Buni tushunish uchun shuni yodda tutingki, kontrapozitiv faqat $\neg q$ rost (ya’ni $q$ yolg’on) va $\neg p$ yolg’on (ya’ni $p$ rost) bo’lgandagina yolg’on bo’ladi. Endi shuni ko’rsatamizki, na teskari ($q \rightarrow p$), na inversiya ($\neg p \rightarrow \neg q$) barcha holatlar uchun $p \rightarrow q$ bilan bir xil mantiqiy qiymatga ega emas. E’tibor bering, $p$ rost va $q$ yolg’on bo’lganda, asl shartli mulohaza yolg’on bo’ladi, lekin uning teskarisi ham, inversiyasi ham rost bo’ladi.

> *Hoshiya:* Yodda tuting: faqat kontrapozitiv asl shartli mulohazaga ekvivalentdir; teskari yoki inversiya emas.

Ikki murakkab mulohaza har qanday holatda ham (o’zgaruvchilarning har qanday mantiqiy qiymatlarida) bir xil natija bersa, ular **ekvivalent** (equivalent) deb ataladi. Shunday qilib, shartli mulohaza va uning kontrapozitivi ekvivalentdir. Teskari va inversiya ham o’zaro ekvivalentdir, buni o’quvchi tekshirib ko’rishi mumkin, lekin ularning hech biri asl shartli mulohazaga ekvivalent emas. (Biz ekvivalent mulohazalarni 1.3-bo’limda batafsil o’rganamiz). Eng ko’p tarqalgan mantiqiy xatolardan biri — teskari yoki inversiyani asl shartli mulohazaga ekvivalent deb hisoblashdir.

<a id="M01-L-EX-1.1-12"></a>
**MISOL 12**

Quyidagi shartli mulohazaning kontrapozitivi, teskarisi va inversiyasini toping:

“Yomg’ir yog’ayotgan har safar uy jamoasi g’alaba qozonadi.”

*Yechilishi:* “$q$ qachonki $p$” shakli $p \rightarrow q$ ni ifodalash usullaridan biri bo’lgani uchun, asl tasdiqni quyidagicha qayta yozish mumkin:

“Agar yomg’ir yog’ayotgan bo’lsa, u holda uy jamoasi g’alaba qozonadi.”

**Kontrapozitiv ($\neg q \rightarrow \neg p$):** “Agar uy jamoasi g’alaba qozonmagan bo’lsa, u holda yomg’ir yog’mayotgan bo’ladi.”  
**Teskari ($q \rightarrow p$):** “Agar uy jamoasi g’alaba qozongan bo’lsa, u holda yomg’ir yog’ayotgan bo’ladi.”  
**Inversiya ($\neg p \rightarrow \neg q$):** “Agar yomg’ir yog’mayotgan bo’lsa, u holda uy jamoasi g’alaba qozonmaydi.” ∎

---

**Bishartli mulohazalar** Biz endi ikki mulohaza bir xil mantiqiy qiymatga ega ekanligini ifodalovchi birlashtirish usulini ko’rib chiqamiz.

<a id="M01-L-DEF-06"></a>
> **Ta'rif 6.**
>
> Faraz qilaylik, $p$ va $q$ mulohazalar bo’lsin. **Bishartli mulohaza** $p \leftrightarrow q$, bu “$p$ faqat va faqat o’shanda $q$” tasdig’idir. $p \leftrightarrow q$ bishartli mulohazasi $p$ va $q$ bir xil mantiqiy qiymatga ega bo’lganda rost, qolgan hollarda esa yolg’ondir. Bishartli mulohazalar, shuningdek, **bi-implikatsiyalar** deb ham ataladi.
>


$p \leftrightarrow q$ uchun 1.1.6-jadvalda ko’rsatilgan. E’tibor bering, $p \leftrightarrow q$ tasdig’i ikkala shartli mulohaza $p \rightarrow q$ va $q \rightarrow p$ bir vaqtda rost bo’lgandagina rost bo’ladi. Shuning uchun ham ushbu mantiqiy bog’lovchi ramziy ravishda $\rightarrow$ va $\leftarrow$ belgilarini birlashtirish orqali hosil qilingan. $p \leftrightarrow q$ ni ifodalashning boshqa keng tarqalgan usullari quyidagilardir:

- “$p$ bo’lishi $q$ uchun zarur va yetarli shart”

- “agar $p$ bo’lsa $q$, va aksincha”

- “$p$ iff $q$” (ingliz tilidagi “if and only if” iborasining qisqartmasi)

| $p$ | $q$ | $p \leftrightarrow q$ |
|:---:|:---:|:---------------------:|
|  T  |  T  |           T           |
|  T  |  F  |           F           |
|  F  |  T  |           F           |
|  F  |  F  |           T           |

<a id="M01-L-TAB-1.1.6"></a>
*Jadval 1.1.6: Bishartli mulohaza $p \leftrightarrow q$ uchun mantiqiy jadval.*

E’tibor bering, $p \leftrightarrow q$ mulohazasi $(p \rightarrow q) \wedge (q \rightarrow p)$ bilan aynan bir xil mantiqiy qiymatga ega.

<a id="M01-L-EX-1.1-13"></a>
**MISOL 13**

Faraz qilaylik, $p$: “Siz samolyotga chiqa olasiz” va $q$: “Siz chipta sotib olasiz”. $p \leftrightarrow q$ bishartli mulohazasini ifodalang.

*Yechilishi:* $p \leftrightarrow q$ quyidagi tasdiqdir:

“Siz samolyotga faqat va faqat chipta sotib olsangizgina chiqa olasiz.”

Ushbu tasdiq $p$ va $q$ ikkalasi ham rost (chipta sotib oldingiz va samolyotga chiqdingiz) yoki ikkalasi ham yolg’on (chipta olmadingiz va chiqa olmadingiz) bo’lganda rost bo’ladi. Agar sizda chipta bo’la turib chiqa olmasangiz (masalan, kech qolsangiz) yoki chiptasiz chiqib ketsangiz (masalan, bepul reys bo’lsa), bu tasdiq yolg’on hisoblanadi. ∎

---

**Bishartli mulohazalarning yashirin qo’llanilishi** Shuni bilishingiz kerakki, bishartli mulohazalar kundalik tilda har doim ham ochiq-oydin ishlatilmaydi. Xususan, “faqat va faqat o’shanda” konstruksiyasi oddiy so’zlashuvda kamdan-kam qo’llaniladi. Buning o’rniga, bishartli munosabatlar ko’pincha “agar, u holda” yoki “faqat agar” ko’rinishida ifodalanadi. Ya’ni, teskari munosabat aytilmasa ham, u nazarda tutilgan bo’ladi.

Masalan, ingliz (yoki o’zbek) tilidagi ushbu gapni ko’rib chiqing:

“Agar ovqatingizni oxirigacha yesangiz, desert (shirinlik) olasiz.”

Bu yerda aslida nazarda tutilgan narsa: “Siz faqat va faqat o’shanda ovqatingizni oxirigacha yesangizgina desert olasiz”. Bu tasdiq mantiqan ikkita gapga ekvivalentdir: “Agar ovqatni yesangiz, desert olasiz” va “Agar desert olsangiz, demak ovqatni yegansiz”. Kundalik tildagi bunday noaniqliklar sababli, biz mantiqiy mulohaza yuritishda har doim shartli mulohaza ($p \rightarrow q$) va bishartli mulohaza ($p \leftrightarrow q$) o’rtasidagi farqni aniq belgilab olishimiz kerak.

### 1.1.4 Murakkab mulohazalarning chinlik jadvallari <a id="M01-L-1.1.4"></a>

Biz hozirgacha beshta muhim mantiqiy bog’lovchini o’rgandik: konyunksiya, dizyunksiya, eksklyuziv yoki, implikatsiya va bishartli operator, shuningdek, inkor amali. Ushbu bog’lovchilar yordamida ixtiyoriy sondagi mulohazaviy o’zgaruvchilarni o’z ichiga olgan murakkab mulohazalarni qurishimiz mumkin. Murakkab mulohazalarning mantiqiy qiymatlarini aniqlash uchun mantiqiy jadvallardan foydalanamiz, buni 14-misolda ko’rib chiqamiz. Biz har bir kichik ifoda uchun alohida ustun yaratib, murakkab ifodaning yakuniy qiymatiga bosqichma-bosqich erishamiz.

<a id="M01-L-EX-1.1-14"></a>
**MISOL 14**

Quyidagi murakkab mulohaza uchun mantiqiy jadvalni quring:

$(p \vee \neg q) \rightarrow (p \wedge q)$.

*Yechilishi:* Ushbu mantiqiy jadvalda $p$ va $q$ kabi ikkita mulohazaviy o’zgaruvchi qatnashganligi sababli, jami to’rtta satr mavjud (TT, TF, FT va FF qiymatlar kombinatsiyasi uchun). Dastlabki ikkita ustun mos ravishda $p$ va $q$ ning qiymatlarini ifodalaydi. Uchinchi ustunda ifodada qatnashgan $\neg q$ ning qiymatlarini topamiz. To’rtinchi ustunda $p \vee \neg q$ ifodasining qiymatlarini aniqlaymiz. Beshinchi ustun $p \wedge q$ ning qiymatlari uchun xizmat qiladi. Yakuniy ustunda esa butun boshli $(p \vee \neg q) \rightarrow (p \wedge q)$ ifodasining mantiqiy qiymatlari keltirilgan. Natijaviy jadval quyida keltirilgan (1.1.7-jadval).

| $p$ | $q$ | $\neg q$ | $p \vee \neg q$ | $p \wedge q$ | $(p \vee \neg q) \rightarrow (p \wedge q)$ |
|:---:|:---:|:--------:|:---------------:|:------------:|:------------------------------------------:|
|  T  |  T  |    F     |        T        |      T       |                     T                      |
|  T  |  F  |    T     |        T        |      F       |                     F                      |
|  F  |  T  |    F     |        F        |      F       |                     T                      |
|  F  |  F  |    T     |        T        |      F       |                     F                      |

<a id="M01-L-TAB-1.1.7"></a>
*Jadval 1.1.7: $(p \vee \neg q) \rightarrow (p \wedge q)$ ifodasi uchun mantiqiy jadval.*

∎

---

### 1.1.5 Mantiqiy operatorlarning ustuvorlik tartibi <a id="M01-L-1.1.5"></a>

Biz murakkab mulohazalarni inkor operatori va shu paytgacha aniqlangan mantiqiy operatorlar yordamida hosil qilishimiz mumkin. Odatda, murakkab mulohazadagi mantiqiy operatorlarning qo’llanilish tartibini belgilash uchun qavslardan foydalanamiz. Masalan, $(p \vee q) \wedge (\neg r)$ ifodasi $p \vee q$ va $\neg r$ larning konyunksiyasini bildiradi. Biroq, qavslar sonini kamaytirish maqsadida, inkor operatori boshqa barcha mantiqiy operatorlardan oldin qo’llaniladi degan kelishuv mavjud. Bu shuni anglatadiki, $\neg p \wedge q$ ifodasi $\neg(p \wedge q)$ ni emas, balki $(\neg p) \wedge q$ ni bildiradi; xuddi shunday $\neg p \vee q$ ifodasi $\neg(p \vee q)$ ni emas, balki $(\neg p) \vee q$ ni anglatadi. (Umuman olganda, faqat bitta ob’ektga tegishli bo’lgan unar operatorlar binar operatorlardan oldin bajariladi.)

Yana bir umumiy ustuvorlik qoidasi shundaki, konyunksiya operatori dizyunksiya operatoriga nisbatan ustunlikka ega, shuning uchun $p \vee q \wedge r$ ifodasi $(p \vee q) \wedge r$ ni emas, balki $p \vee (q \wedge r)$ ni anglatadi. Ushbu qoidani eslab qolish qiyin bo’lishi mumkinligi sababli, dizyunksiya va konyunksiya operatorlari ketma-ketligini aniq ko’rsatish uchun qavslardan foydalanishni davom ettiramiz.

Nihoyat, qabul qilingan qoidaga ko’ra, shartli ($\rightarrow$) va bishartli ($\leftrightarrow$) operatorlar konyunksiya ($\wedge$) va dizyunksiya ($\vee$) operatorlariga qaraganda pastroq ustuvorlikka ega. Natijada, $p \rightarrow q \vee r$ ifodasi $p \rightarrow (q \vee r)$ ni anglatadi, $(p \rightarrow q) \vee r$ ni emas; va $p \vee q \rightarrow r$ ifodasi $(p \vee q) \rightarrow r$ ni anglatadi, $p \vee (q \rightarrow r)$ ni emas. Shartli operator va bishartli operator masalasida, garchi shartli operator bishartli operatorga nisbatan ustunlikka ega bo’lsa-da, tartib aniq bo’lishi uchun qavslardan foydalanamiz. 1.1.8-jadvalda mantiqiy operatorlarning ustuvorlik darajalari $\neg, \wedge, \vee, \rightarrow$ va $\leftrightarrow$ uchun ko’rsatilgan.

<a id="M01-L-TAB-1.1.8"></a>
*Jadval 1.1.8: Mantiqiy operatorlarning ustuvorlik tartibi.*

|   **Operator**    | **Ustuvorlik** |
|:-----------------:|:--------------:|
|      $\neg$       |       1        |
|     $\wedge$      |       2        |
|      $\vee$       |       3        |
|   $\rightarrow$   |       4        |
| $\leftrightarrow$ |       5        |

### 1.1.6 Mantiq va Bit Amallari <a id="M01-L-1.1.6"></a>

Kompyuterlar axborotni bitlar yordamida ifodalaydi. **Bit** — bu ikkita mumkin bo’lgan qiymatga, ya’ni 0 (nol) va 1 (bir) ga ega bo’lgan belgi. Bit so’zining bu ma’nosi *binary digit* (ikkilik raqam) so’zidan kelib chiqqan, chunki nollar va birlar sonlarning ikkilik ko’rinishida ishlatiladigan raqamlardir. Taniqli statistik olim Jon Tyuki ushbu atamani 1946-yilda kiritgan [^3]. Bit mantiqiy qiymatni ifodalash uchun ishlatilishi mumkin, chunki ikkita mantiqiy qiymat mavjud: *rost* va *yolg’on*. Odatdagidek, biz rostni ifodalash uchun 1 bitidan, yolg’onni ifodalash uchun esa 0 bitidan foydalanamiz. Ya’ni, 1 $T$ (rost) ni, 0 esa $F$ (yolg’on) ni bildiradi. Agar o’zgaruvchining qiymati yo rost, yo yolg’on bo’lsa, u **Bul o’zgaruvchisi** (Boolean variable) deb ataladi. Binobarin, Bul o’zgaruvchisi bit yordamida ifodalanishi mumkin.

| **Mantiqiy qiymat** | **Bit** |
|:-------------------:|:-------:|
|          T          |    1    |
|          F          |    0    |

Kompyuter **bit amallari** mantiqiy bog’lovchilarga mos keladi. $\wedge, \vee$ va $\oplus$ operatorlari uchun mantiqiy jadvallardagi rostni birga, yolg’onni nolga almashtirish orqali mos bit amallari uchun 1.1.9-jadval ustunlari hosil qilinadi. Biz turli dasturlash tillarida qabul qilinganidek, $\vee, \wedge$ va $\oplus$ operatorlari uchun mos ravishda *OR*, *AND* va *XOR* belgilaridan foydalanamiz.

<a id="M01-L-TAB-1.1.9"></a>
*Jadval 1.1.9: *OR*, *AND* va *XOR* bit amallari uchun jadval.*

| $x$ | $y$ | $x \vee y$ | $x \wedge y$ | $x \oplus y$ |
|:---:|:---:|:----------:|:------------:|:------------:|
|  0  |  0  |     0      |      0       |      0       |
|  0  |  1  |     1      |      0       |      1       |
|  1  |  0  |     1      |      0       |      1       |
|  1  |  1  |     1      |      1       |      0       |

Axborot ko’pincha nollar va birlar ro’yxatidan iborat bo’lgan bitlar satrlari yordamida ifodalanadi. Shu o’rinda, axborotni qayta ishlash uchun bitlar satrlari ustidagi amallardan foydalanish mumkin.

<a id="M01-L-DEF-07"></a>
> **Ta'rif 7.**
>
> *Bitlar satri* (bit string) — bu nol yoki undan ortiq bitlar ketma-ketligi. Ushbu satrning *uzunligi* undagi bitlar soniga teng.
>


<a id="M01-L-EX-1.1-15"></a>
**MISOL 15**

101010011 — uzunligi to’qqizga teng bo’lgan bitlar satri. ∎

---

## 1.2-§. Mulohazalar mantiqining tatbiqlari <a id="M01-L-1.2"></a>

### 1.2.1 Kirish <a id="M01-L-1.2.1"></a>

Mantiq matematika, kompyuter fanlari va boshqa ko’plab fanlarda muhim tatbiqlarga ega. Matematika va fanlardagi tasdiqlar, shuningdek, tabiiy tildagi gaplar ko’pincha noaniq yoki ko’p ma’noli bo’ladi. Bunday tasdiqlarni aniq qilish uchun ularni mantiq tiliga tarjima qilish mumkin. Masalan, mantiq dasturiy ta’minot va apparat ta’minoti spetsifikatsiyasida ishlatiladi, chunki bu spetsifikatsiyalar ishlab chiqish jarayoni boshlanishidan oldin aniq bo’lishi kerak. Bundan tashqari, mulohazalar mantiqi va uning qoidalari kompyuter sxemalarini loyihalashda, kompyuter dasturlarini tuzishda, dasturlarning to’g’riligini tekshirishda va ekspert tizimlarini qurishda ishlatilishi mumkin. Mantiq ko’plab mashhur jumboqlarni tahlil qilish va yechish uchun ham qo’llaniladi. Mantiq qoidalariga asoslangan dasturiy tizimlar ishlab chiqilgan bo’lib, ular ba’zi (lekin barchasi emas) turdagi isbotlarni avtomatik ravishda yaratadi. Biz mulohazalar mantiqining ushbu tatbiqlarini ushbu bo’limda va keyingi boblarda muhokama qilamiz.

### 1.2.2 O‘zbek tili (Tabiiy til) gaplarini tarjima qilish <a id="M01-L-1.2.2"></a>

O‘zbek tili (yoki boshqa tabiiy til) gaplarini mulohazaviy o’zgaruvchilar va mantiqiy bog’lovchilarni o’z ichiga olgan ifodalarga tarjima qilish uchun ko’plab sabablar mavjud. Xususan, o‘zbek tili (va har qanday boshqa inson tili) ko’pincha noaniqdir. Gaplarni murakkab mulohazalarga (va mantiqiy ifodalarning boshqa turlariga, bularni ushbu bobning keyingi qismlarida kiritamiz) tarjima qilish noaniqlikni yo’qotadi. E’tibor bering, bu jarayon gapning ko’zlangan ma’nosiga asoslangan holda bir qator oqilona taxminlarni qabul qilishni talab qilishi mumkin.

Bundan tashqari, gaplarni mantiqiy ifodalarga tarjima qilganimizdan so’ng, biz ushbu mantiqiy ifodalarni tahlil qilib, ularning mantiqiy qiymatlarini aniqlashimiz, ular ustida amallar bajarishimiz va ular haqida mulohaza yuritish uchun xulosa chiqarish qoidalaridan (1.6-bo’limda muhokama qilinadi) foydalanishimiz mumkin.

O‘zbek tili gapini mantiqiy ifodaga tarjima qilish jarayonini ko’rsatish uchun 1 va 2-misollarni ko’rib chiqamiz.

<a id="M01-L-EX-1.2-01"></a>
**MISOL 1**

Ushbu o‘zbek tili gapi qanday qilib mantiqiy ifodaga tarjima qilinishi mumkin?

“Siz kampusdan Internetga faqat kompyuter ilmlari yo’nalishi talabasi bo’lsangiz yoki birinchi kurs talabasi bo’lmasangizgina kira olasiz.”

*Yechilishi:* Ushbu gapni mantiqiy ifodaga tarjima qilishning ko’plab usullari mavjud. Garchi gapni $p$ kabi yagona mulohazaviy o’zgaruvchi orqali ifodalash mumkin bo’lsa-da, bu uning ma’nosini tahlil qilish yoki u ustida mulohaza yuritishda foydali bo’lmaydi. Buning o’rniga, biz gapning har bir qismini ifodalash uchun mulohazaviy o’zgaruvchilardan foydalanamiz va ular orasidagi mos mantiqiy bog’lovchilarni aniqlaymiz. Xususan, biz $a, c$ va $f$ orqali mos ravishda “Siz kampusdan Internetga kira olasiz”, “Siz kompyuter ilmlari yo’nalishi talabasisiz” va “Siz birinchi kurs talabasisiz” gaplarini belgilaymiz. “Faqat... agar” (only if) iborasi shartli mulohazani ifodalashning bir usuli ekanligini inobatga olib, ushbu gapni quyidagicha ifodalash mumkin: $$a \rightarrow (c \vee \neg f).$$ ∎

---

<a id="M01-L-EX-1.2-02"></a>
**MISOL 2**

Ushbu o‘zbek tili gapi qanday qilib mantiqiy ifodaga tarjima qilinishi mumkin?

“Siz ’Amerika tepaliklari’ (roller coaster) attraksionida ucha olmaysiz, agar bo’yingiz 4 futdan past bo’lsa, 16 yoshdan katta bo’lishingiz bundan mustasno.”

*Yechilishi:* Keling, $q, r$ va $s$ orqali mos ravishda “Siz attraksionda ucha olasiz”, “Sizning bo’yingiz 4 futdan past” va “Siz 16 yoshdan kattasiz” gaplarini belgilaymiz. U holda ushbu gapni quyidagicha tarjima qilish mumkin: $$(r \wedge \neg s) \rightarrow \neg q.$$ Asl gapni mantiqiy ifoda sifatida tasvirlashning boshqa usullari ham bor, lekin biz foydalangan usul bizning talablarimizga to’liq javob beradi. ∎

---

### 1.2.3 Tizim Spetsifikatsiyalari <a id="M01-L-1.2.3"></a>

Tabiiy tildagi (masalan, o‘zbek tilidagi) gaplarni mantiqiy ifodalarga tarjima qilish ham apparat, ham dasturiy ta’minot tizimlarini spetsifikatsiyalashning (aniq tavsiflashning) muhim qismidir. Tizim va dasturiy ta’minot muhandislari talablarni tabiiy tilda qabul qilib, tizimni ishlab chiqish uchun asos bo’lib xizmat qiladigan aniq va bir ma’noli spetsifikatsiyalarni yaratadilar. 3-misol bu jarayonda murakkab mulohazalar qanday ishlatilishini ko’rsatib beradi.

<a id="M01-L-EX-1.2-03"></a>
**MISOL 3**

Ushbu spetsifikatsiyani mantiqiy bog’lovchilar yordamida ifodalang: “Fayl tizimi to’la bo’lganda, avtomatlashtirilgan javob yuborilmaydi”.

*Yechilishi:* Buni tarjima qilishning bir usuli — $p$ orqali “Avtomatlashtirilgan javob yuborilishi mumkin” va $q$ orqali “Fayl tizimi to’la” mulohazalarini belgilashdir. U holda $\neg p$ “Avtomatlashtirilgan javob yuborilishi mumkin emas” (yoki “Avtomatlashtirilgan javob yuborilmaydi”) degan ma’noni anglatadi. Natijada, bizning spetsifikatsiyamiz $q \rightarrow \neg p$ shartli mulohaza orqali ifodalanadi. ∎

---

Tizim spetsifikatsiyalari **ziddiyatsiz** (consistent) bo’lishi kerak, ya’ni ular qarama-qarshilikni (ziddiyatni) keltirib chiqaradigan bir-biriga zid talablarni o’z ichiga olmasligi lozim. Agar spetsifikatsiyalar ziddiyatli bo’lsa, barcha spetsifikatsiyalarni qanoatlantiradigan tizimni ishlab chiqishning imkoni bo’lmaydi.

<a id="M01-L-EX-1.2-04"></a>
**MISOL 4**

Ushbu tizim spetsifikatsiyalari ziddiyatsiz ekanligini aniqlang:

- “Diagnostik xabar buferda saqlanadi yoki u qayta uzatiladi.”

- “Diagnostik xabar buferda saqlanmaydi.”

- “Agar diagnostik xabar buferda saqlansa, u holda u qayta uzatiladi.”

*Yechilishi:* Ushbu spetsifikatsiyalarning ziddiyatsiz ekanligini aniqlash uchun avval ularni mantiqiy ifodalar yordamida ifodalaymiz. $p$ orqali “Diagnostik xabar buferda saqlanadi” va $q$ orqali “Diagnostik xabar qayta uzatiladi” mulohazalarini belgilaymiz. U holda spetsifikatsiyalarni $p \vee q$, $\neg p$ va $p \rightarrow q$ ko’rinishida yozish mumkin.

Uchala spetsifikatsiyani ham rost qiladigan mantiqiy qiymatlar taqsimotini topish uchun tahlil qilamiz: $\neg p$ rost bo’lishi uchun $p$ yolg’on bo’lishi shart. Biz $p \vee q$ rost bo’lishini xohlaymiz, lekin $p$ yolg’on bo’lishi kerakligi sababli, $q$ rost bo’lishi majburiy. $p$ yolg’on va $q$ rost bo’lganda $p \rightarrow q$ implikatsiyasi ham rost bo’ladi. Demak, $p$ yolg’on va $q$ rost bo’lganda barcha spetsifikatsiyalar rost bo’ladi, shuning uchun biz ushbu spetsifikatsiyalar **ziddiyatsiz** degan xulosaga kelamiz. Biz xuddi shu xulosaga $p$ va $q$ ning to’rtta mumkin bo’lgan qiymatlar taqsimotini tekshirish uchun mantiqiy jadvaldan foydalanish orqali ham kelishimiz mumkin edi. ∎

---

<a id="M01-L-EX-1.2-05"></a>
**MISOL 5**

Agar 4-misoldagi tizim spetsifikatsiyalariga “Diagnostik xabar qayta uzatilmaydi” degan spetsifikatsiya qo’shilsa, ular ziddiyatsiz bo’lib qoladimi?

*Yechilishi:* 4-misoldagi mulohazaga ko’ra, u yerdagi uchta spetsifikatsiya faqat $p$ yolg’on va $q$ rost bo’lgan holdagina rost bo’ladi. Biroq, bu yangi spetsifikatsiya $\neg q$ bo’lib, $q$ rost bo’lganda u yolg’on bo’ladi. Natijada, ushbu to’rtta spetsifikatsiya **ziddiyatlidir** (inconsistent), chunki barcha spetsifikatsiyalarni bir vaqtda qanoatlantiradigan mantiqiy qiymatlar mavjud emas. ∎

---

### 1.2.4 Bul Qidiruvlari <a id="M01-L-1.2.4"></a>

Mantiqiy bog’lovchilar veb-sahifalar indekslari kabi katta hajmdagi axborot to’plamlarini qidirishda keng qo’llaniladi. Ushbu qidiruvlar mulohazalar mantiqi usullaridan foydalanganligi sababli, ular **Bul qidiruvlari** (Boolean searches) deb ataladi.

Bul qidiruvlarida *AND* (VA) bog’lovchisi ikkala qidiruv so’zini ham o’z ichiga olgan yozuvlarni topish uchun, *OR* (YOKI) bog’lovchisi ikki qidiruv so’zidan birini yoki ikkalasini ham o’z ichiga olgan yozuvlarni topish uchun, va *NOT* (EMAS) bog’lovchisi (ba’zan *AND NOT* deb yoziladi) ma’lum bir qidiruv so’zini chiqarib tashlash uchun ishlatiladi. Bul qidiruvlari potentsial qiziqish uyg’otadigan ma’lumotlarni topishda mantiqiy bog’lovchilarning qanday ishlatilishini ehtiyotkorlik bilan rejalashtirishni talab qiladi. 6-misol Bul qidiruvlari qanday amalga oshirilishini ko’rsatib beradi.

<a id="M01-L-EX-1.2-06"></a>
**MISOL 6**

**Veb-sahifalarni qidirish.** Aksariyat veb-qidiruv tizimlari Bul qidiruvi texnikasini qo’llab-quvvatlaydi, bu esa ma’lum mavzular bo’yicha veb-sahifalarni topishda juda foydalidir. Masalan, Nyu-Meksiko shtatidagi universitetlar haqidagi veb-sahifalarni topish uchun biz NEW *AND* MEXICO *AND* UNIVERSITIES (YANGI *VA* MEKSIKA *VA* UNIVERSITETLAR) so’zlariga mos keladigan sahifalarni qidirishimiz mumkin. Ushbu qidiruv natijalari NEW, MEXICO va UNIVERSITIES degan uchta so’zning barchasini o’z ichiga olgan sahifalarni o’z ichiga oladi. Bu qiziqtirgan barcha sahifalarni, shuningdek, Meksikadagi yangi universitetlar haqidagi sahifalar kabi boshqalarni ham qamrab oladi. (Eslatma: Google va boshqa ko’plab qidiruv tizimlari aslida “AND” dan foydalanishni talab qilmaydi, chunki bunday qidiruv tizimlari jimlikda barcha qidiruv so’zlarini ishlatadi). Aksariyat qidiruv tizimlari aniq iboralarni qidirish uchun qo’shtirnoqlardan foydalanishni qo’llab-quvvatlaydi. Shunday qilib, “NEW MEXICO” *AND* UNIVERSITIES (“YANGI MEKSIKA” *VA* UNIVERSITETLAR) ga mos keladigan sahifalarni qidirish samaraliroq bo’lishi mumkin.

Keyinchalik, Nyu-Meksiko yoki Arizona shtatidagi universitetlar bilan bog’liq sahifalarni topish uchun biz (NEW *AND* MEXICO *OR* ARIZONA) *AND* UNIVERSITIES so’zlariga mos sahifalarni qidirishimiz mumkin. (*Izoh:* Bu yerda *AND* operatori *OR* operatoriga nisbatan ustunlikka ega. Shuningdek, Googleda ushbu qidiruv uchun ishlatiladigan so’zlar NEW MEXICO *OR* ARIZONA bo’ladi). Ushbu qidiruv natijalari UNIVERSITIES so’zini va NEW va MEXICO so’zlarini yoki ARIZONA so’zini o’z ichiga olgan barcha sahifalarni o’z ichiga oladi. Yana, qiziqtirgan sahifalardan tashqari boshqa sahifalar ham ro’yxatda paydo bo’lishi mumkin.

Nihoyat, Meksikadagi (Nyu-Meksikadagi emas) universitetlar bilan bog’liq veb-sahifalarni topish uchun biz avval MEXICO *AND* UNIVERSITIES so’zlariga mos sahifalarni qidirishimiz mumkin, ammo bu qidiruv natijalari Nyu-Meksikadagi universitetlar haqidagi sahifalarni ham o’z ichiga olganligi sababli, (MEXICO *AND* UNIVERSITIES) *NOT* NEW so’zlariga mos sahifalarni qidirish yaxshiroq bo’ladi. Ushbu qidiruv natijalari MEXICO va UNIVERSITIES so’zlarini o’z ichiga olgan, lekin NEW so’zini o’z ichiga olmaydigan sahifalarni o’z ichiga oladi. (Google va boshqa ko’plab qidiruv tizimlarida “NOT” so’zi “-” belgisi bilan almashtiriladi. Googleda ushbu oxirgi qidiruv uchun ishlatiladigan so’zlar MEXICO UNIVERSITIES -NEW bo’ladi). ∎

---

### 1.2.5 Mantiqiy Jumboqlar <a id="M01-L-1.2.5"></a>

Mantiqiy fikrlash yordamida yechilishi mumkin bo’lgan jumboqlar **mantiqiy jumboqlar** (logic puzzles) deb ataladi. Mantiqiy jumboqlarni yechish mantiq qoidalari bilan ishlashni mashq qilishning ajoyib usulidir. Shuningdek, mantiqiy fikrlashni amalga oshirish uchun mo’ljallangan kompyuter dasturlari o’z imkoniyatlarini namoyish etish uchun ko’pincha taniqli mantiqiy jumboqlardan foydalanadi. Ko’pchilik vaqtli nashrlarda, kitoblarda va Internetda chop etiladigan mantiqiy jumboqlarni ermak (xobbi) sifatida yechishdan zavqlanadi.

Keyingi uchta misol qiyinchilik darajasi oshib boruvchi mantiqiy jumboqlarni taqdim etadi. Boshqa ko’plab jumboqlarni mashqlar bo’limida topish mumkin. 1.3-bo’limda biz $n$-farzin jumbog’i (n-queens puzzle) va Sudoku o’yinini muhokama qilamiz.

<a id="M01-L-EX-1.2-07"></a>
**MISOL 7**

Qizini qaroqchilardan qutqarib qolgani uchun minnatdorchilik sifatida Qirol sizga uchta sandiqdan biriga yashirilgan xazinani yutib olish imkoniyatini berdi. Xazina yashirilmagan ikkita sandiq bo’sh. G’alaba qozonish uchun siz to’g’ri sandiqni tanlashingiz kerak. 1 va 2-sandiqlarning har biriga “Bu sandiq bo’sh” degan yozuv, 3-sandiqqa esa “Xazina 2-sandiqda” degan yozuv yozilgan. Hech qachon yolg’on gapirmaydigan Qirolicha sizga ushbu yozuvlardan faqat bittasi rost ekanligini, qolgan ikkitasi esa yolg’on ekanligini aytdi. Yutib olish uchun qaysi sandiqni tanlash kerak?

*Yechilishi:* Keling, $p_i$ orqali xazina $i$-sandiqda ekanligini belgilaylik ($i = 1, 2, 3$). Qirolichaning yozuvlardan faqat bittasi rost ekanligi haqidagi gapini mulohazalar mantiqiga o’tkazish uchun, avvalo, 1, 2 va 3-sandiqlardagi yozuvlar mos ravishda $\neg p_1$, $\neg p_2$ va $p_2$ ekanligini aniqlab olamiz. Shunday qilib, qirolichaning gapi quyidagicha tarjima qilinadi: $$(\neg p_1 \wedge \neg(\neg p_2) \wedge \neg p_2) \vee (\neg(\neg p_1) \wedge \neg p_2 \wedge \neg p_2) \vee (\neg(\neg p_1) \wedge \neg(\neg p_2) \wedge p_2).$$ Mulohazalar mantiqi qoidalaridan foydalanib, bu ifoda $(p_1 \wedge \neg p_2) \vee (p_1 \wedge p_2)$ ga ekvivalent ekanligini ko’rishimiz mumkin. Distributiv qonunga ko’ra, $(p_1 \wedge \neg p_2) \vee (p_1 \wedge p_2)$ ifodasi $p_1 \wedge (\neg p_2 \vee p_2)$ ga ekvivalent. Ammo $\neg p_2 \vee p_2$ har doim rost bo’lgani uchun, bu ifoda $p_1 \wedge \mathbf{T}$ ga, va o’z navbatida $p_1$ ga ekvivalentdir. Demak, xazina 1-sandiqda ($p_1$ rost), $p_2$ va $p_3$ esa yolg’on; shuningdek, 2-sandiqdagi yozuv yagona rost yozuvdir. (Bu yerda biz 1.3-bo’limda muhokama qilinadigan mulohazaviy ekvivalentlik tushunchasidan foydalandik). ∎

---

Navbatda, biz Raymond Smullyan (mantiqiy jumboqlar ustasi va mantiqiy fikrlashni talab qiluvchi qiyin jumboqlarni o’z ichiga olgan o’nlab kitoblar muallifi) [^4] tomonidan taklif qilingan jumboqni ko’rib chiqamiz.

<a id="M01-L-EX-1.2-08"></a>
**MISOL 8**

Smullyan o’z asarida \[Sm78\] ikki turdagi aholi yashaydigan orol haqida ko’plab jumboqlarni keltirgan: har doim rost gapiradigan **ritsarlar** (knights) va har doim yolg’on gapiradigan ularning aksi — **firibgarlar** (knaves). Siz ikki kishi, $A$ va $B$ ni uchratdingiz. Agar $A$: “$B$ — ritsar” desa va $B$: “Biz ikkalamiz qarama-qarshi turdagi odamlarmiz” desa, $A$ va $B$ kimlar?

*Yechilishi:* Keling, $p$ va $q$ orqali mos ravishda $A$ ritsar va $B$ ritsar ekanligini belgilaylik. U holda $\neg p$ va $\neg q$ mos ravishda $A$ firibgar va $B$ firibgar ekanligini bildiradi. Biz avval $A$ ritsar bo’lishi ehtimolini ko’rib chiqamiz; bu $p$ rost deganidir. Agar $A$ ritsar bo’lsa, u rost gapirayotgan bo’ladi, demak uning “$B$ — ritsar” degan gapi rost, ya’ni $q$ rost. Agar $B$ ritsar bo’lsa, uning ham gapi rost bo’lishi kerak. $B$: “Biz ikkalamiz qarama-qarshi turdagi odamlarmiz” deydi, bu $(p \wedge \neg q) \vee (\neg p \wedge q)$ ifodaga mos keladi. Agar $A$ va $B$ ikkalasi ham ritsar bo’lsa, bu gap yolg’on bo’ladi (chunki ular bir xil turdagi odamlar). Demak, $A$ ritsar emas, ya’ni $p$ yolg’on.

Agar $A$ firibgar bo’lsa, u holda firibgarning har qanday gapi yolg’on bo’lgani uchun, $A$ ning “$B$ — ritsar” degan gapi yolg’on bo’ladi. Bu degani $B$ ritsar emas, ya’ni $q$ yolg’on va $B$ ham firibgar. Bundan tashqari, agar $B$ firibgar bo’lsa, $B$ ning “$A$ va $B$ qarama-qarshi turlar” degan gapi yolg’on bo’lishi kerak. Ikkalasi ham ($A$ va $B$) firibgar bo’lgani uchun, ular aslida bir xil turga mansub, shuning uchun “qarama-qarshi turlar” degan gap haqiqatan ham yolg’on. Bu holat $A$ va $B$ ikkalasi ham firibgar bo’lishi bilan ziddiyatli emas. Xulosa qilib aytganda, $A$ ham, $B$ ham firibgarlardir. ∎

---

Biz mashqlar bo’limida (23–27-mashqlar) Smullyanning ritsarlar va firibgarlar haqidagi ko’proq jumboqlarini taqdim etamiz. 28–35-mashqlarda esa ushbu jumboqqa uchinchi turdagi odamlar — yolg’on gapirishi mumkin bo’lgan *josuslar* (spies) qo’shilgan murakkabroq variantlar kiritiladi. Quyida **loy peshonali bolalar jumbog’i** (muddy children puzzle) deb nomlanuvchi mashhur masala ikki bola misolida keltirilgan.

<a id="M01-L-EX-1.2-09"></a>
**MISOL 9**

Ota o’zining ikki farzandiga (o’g’li va qiziga) orqa hovlida ust-boshini iflos qilmasdan o’ynashni tayinladi. Biroq, o’yin paytida ikkala bolaning ham peshonasiga loy tegdi. O’yin tugagach, ota: “Hech bo’lmaganda biringizning peshonangizda loy bor”, dedi va keyin bolalardan: “Peshonangizda loy bor-yo’qligini bilasizmi?” deb so’radi. Ota bu savolni ikki marta so’radi. Har safar savol berilganda bolalar nima deb javob berishadi? Faraz qilaylik, bolalar bir vaqtda javob berishadi va bola o’zining peshonasini ko’ra olmaydi, lekin ukasi/singlisining peshonasidagi loyni ko’ra oladi va ikkala bola ham rostgo’y hamda bir vaqtning o’zida mantiqiy xulosa chiqara oladi deb hisoblaymiz.

*Yechilishi:* Keling, $s$ orqali o’g’ilning peshonasida loy borligini va $d$ orqali qizning peshonasida loy borligini belgilaylik. Ota hech bo’lmaganda bitta bolaning peshonasi loy ekanligini aytganda, u $s \vee d$ dizyunksiyasi rost ekanligini ta’kidlamoqda. Ota birinchi marta savol berganda ikkala bola ham “Yo’q” deb javob beradi, chunki har biri boshqasining peshonasidagi loyni ko’rib turibdi. Ya’ni, o’g’il $d$ rost ekanligini biladi, lekin o’zida ($s$) loy bor-yo’qligini bilmaydi; xuddi shunday qiz $s$ rost ekanligini biladi, lekin o’zida ($d$) loy bor-yo’qligini bilmaydi.

O’g’il birinchi savolga “Yo’q” deb javob bergandan so’ng, qiz $d$ rost bo’lishi kerakligini tushunib yetadi. Qizning mulohazasi quyidagicha: birinchi savol berilganda o’g’il $s \vee d$ rostligini bilardi (otasi aytgani uchun), lekin u $s$ rostmi yoki yo’qmi, aniq aytolmadi. Agar $d$ yolg’on bo’lganda edi (ya’ni qizning peshonasi toza bo’lganda), o’g’il darhol o’zining peshonasi loy ekanligini ($s$ rostligini) bilgan bo’lar edi (chunki kamida bittasi loy bo’lishi shart). O’g’il birinchi urinishda buni bilolmaganligi shuni anglatadiki, $d$ yolg’on bo’lishi mumkin emas, demak $d$ rost. Xuddi shunday mulohaza bilan o’g’il ham o’zining peshonasi loy ekanligini ($s$ rostligini) aniqlaydi. Shunday qilib, ota ikkinchi marta savol berganda, ikkala bola ham “Ha” deb javob beradi. ∎

---

### 1.2.6 Mantiqiy sxemalar <a id="M01-L-1.2.6"></a>

Mulohazalar mantiqi kompyuter apparat ta’minotini loyihalashda qo’llanilishi mumkin. Bu holat birinchi bo’lib 1938-yilda Klod Shennon tomonidan o’zining MIT magistrlik dissertatsiyasida qayd etilgan. 12-bobda biz ushbu mavzuni chuqur o’rganamiz (Shennonning biografiyasi uchun o’sha bobga qarang). Biz bu yerda ushbu tatbiqqa qisqacha kirish beramiz.

**Mantiqiy sxema** (yoki **raqamli sxema**) kirish signallari $p_1, p_2, \dots, p_n$ ni (har bir bit \[0 (o’chgan) yoki 1 (yongan)\]) qabul qiladi va chiqish signallari $s_1, s_2, \dots, s_n$ ni (har bir bit) hosil qiladi. Ushbu bo’limda biz faqat bitta chiqish signaliga ega bo’lgan mantiqiy sxemalar bilan cheklanamiz; umumiy holda, raqamli sxemalar bir nechta chiqishga ega bo’lishi mumkin.

Murakkab raqamli sxemalar 1.2.1-rasmda ko’rsatilganidek, **mantiqiy elementlar** (gates) deb ataladigan uchta asosiy sxemadan qurilishi mumkin. **Invertor** yoki **EMAS elementi** (NOT gate) kirish biti $p$ ni qabul qiladi va chiqish sifatida $\neg p$ ni hosil qiladi. **YOKI elementi** (OR gate) kirish signallari $p$ va $q$ ni qabul qiladi hamda chiqish sifatida $p \vee q$ signalini beradi. Nihoyat, **VA elementi** (AND gate) ikkita kirish signallari $p$ va $q$ ni qabul qiladi va chiqish sifatida $p \wedge q$ signalini hosil qiladi. Biz 1.2.2-rasmda ko’rsatilganidek, murakkabroq sxemalar qurish uchun ushbu uchta asosiy element kombinatsiyalaridan foydalanamiz.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M01-L-FIG-1.2.1"></a>
*Rasm 1.2.1: Asosiy mantiqiy elementlar (ventillar).*
</p>
</figure>

Asosiy mantiqiy elementlardan qurilgan sxema va kirish signallari berilgan holda, biz 10-misolda ko’rsatilganidek, sxema bo’ylab kuzatish orqali chiqishni aniqlaymiz.

<a id="M01-L-EX-1.2-10"></a>
**MISOL 10**

1.2.2-rasmdagi kombinatorik sxema uchun chiqishni aniqlang.

*Yechilishi:* 1.2.2-rasmda biz sxemadagi har bir mantiqiy elementning chiqishini ko’rsatamiz. Biz ko’rib turibmizki, VA elementi (AND gate) kirish sifatida $p$ va $\neg q$ ni oladi (invertorning chiqishi $\neg q$ ga teng), hamda $p \wedge \neg q$ ni hosil qiladi. Keyinchalik, YOKI elementi (OR gate) kirish sifatida $p \wedge \neg q$ va $\neg r$ ni oladi ($\neg r$ bu yerdagi ikkinchi invertorning chiqishi) va yakuniy chiqish $(p \wedge \neg q) \vee \neg r$ ni hosil qiladi. ∎

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M01-L-FIG-1.2.2"></a>
*Rasm 1.2.2: Kombinatorik sxema.*
</p>
</figure>

[^1]: **ARISTOTEL (mil. avv. 384–322)** Aristotel Shimoliy Gretsiyaning Stagira shahrida tug’ilgan. Uning otasi Makedoniya podshosining shaxsiy shifokori bo’lgan. Ota-onasi u yoshligida vafot etgani sababli, Aristotel vasiy qo’lida tarbiyalandi. Vasiysi uni she’riyat, ritorika va yunon tilidan ta’lim olishi uchun Afinaga yubordi. 17 yoshida Aristotel Platon akademiyasiga o’qishga kirdi va u yerda 20 yil davomida Platon ma’ruzalarini tingladi, keyinchalik o’zi ham ritorikadan dars bera boshladi. Platon mil. avv. 347-yilda vafot etgach, Aristotel akademiya rahbari etib tayinlanmadi, chunki uning qarashlari Platonnikidan juda farq qilar edi. Buning o’rniga u shoh Germiy saroyiga yo’l oldi va u yerda uch yil qolib, shohning jiyaniga uylandi.

    Forslar Germiyni mag’lub etgach, Aristotel Mitilenaga ko’chib o’tdi va Makedoniya podshosi Filipning taklifi bilan uning o’g’li — bo’lajak Iskandar Zulqarnayn (Aleksandr Makedonskiy)ga ustozlik qila boshladi. Aristotel Iskandarga besh yil davomida dars berdi. Podshoh Filip vafotidan keyin u Afinaga qaytib, o’zining “Litsey” (Lyceum) deb nomlangan maktabiga asos soldi.

    Aristotelning izdoshlari “peripatetiklar” deb atalgan bo’lib, bu “aylanib yuruvchi” degan ma’noni anglatadi. Chunki Aristotel falsafiy savollarni muhokama qilayotganda ko’pincha Litsey bo’ylab aylanib yurgan. U Litseyda 13 yil davomida dars berdi; u yerda ertalab talabalarga chuqur ilmiy ma’ruzalar, kechqurun esa keng jamoatchilikka ommabop ma’ruzalar o’qidi. Iskandar Zulqarnayn mil. avv. 323-yilda vafot etgach, Iskandarga aloqador bo’lgan har qanday shaxsga nisbatan dushmanlik kayfiyati kuchaydi va Aristotelga ham xudosizlik aybi qo’yildi. Aristotel ta’qibdan qutulish uchun Afinadan qochib ketdi va bir yildan so’ng Xalkidada oshqozon kasalligidan vafot etdi.

    Aristotel uch turdagi asarlar yozgan: keng omma uchun mo’ljallangan asarlar, ilmiy faktlar to’plamlari va tizimli risolalar. Uning tizimli risolalari mantiq, falsafa, psixologiya, fizika va tabiatshunoslikka oid asarlarni o’z ichiga oladi. Aristotelning asarlari uning talabasi tomonidan saqlab qolingan va taxminan 200 yil o’tgach, boy kitob yig’uvchi tomonidan topilmaguncha yer osti omborida yashirib kelingan. Shundan so’ng bu asarlar Rimga olib ketilgan, u yerda olimlar tomonidan o’rganilib, yangi nashrlar shaklida chop etilgan va kelajak avlodlar uchun saqlab qolingan.

[^2]: **JORJ BUL (1815–1864)** Etikdo’zning o’g’li bo’lgan Jorj Bul Angliyaning Linkoln shahrida tug’ilgan. Oilasining og’ir iqtisodiy ahvoli tufayli Bul o’zini o’zi o’qitishga majbur bo’ldi va o’z oilasini qo’llab-quvvatladi. Shunga qaramay, u 1800-yillarning eng muhim matematiklaridan biriga aylandi. Dastlab u ruhoniy bo’lishni o’ylagan bo’lsa-da, keyinchalik o’qituvchilikka qaror qildi va tez orada o’z maktabini ochdi. Matematika fanidan dars berishga tayyorgarlik ko’rish jarayonida Bul o’sha davr darsliklaridan qoniqmadi va buyuk matematiklar asarlarini o’qishga qaror qildi. Buyuk fransuz matematigi Lagranjning asarlarini o’qiyotib, Bul variatsion hisob sohasida kashfiyotlar qildi, bu esa matematik tahlilning sirtlarni va egri chiziqlarni optimallashtirish bilan shug’ullanadigan tarmog’idir.

    1847-yilda Bul o’zining ramziy mantiq sohasidagi birinchi hissasi bo’lgan *“Mantiqning matematik tahlili”* (The Mathematical Analysis of Logic) asarini nashr etdi. 1849-yilda u Irlandiyadagi Queen’s kollejiga matematika professori etib tayinlandi. 1854-yilda u o’zining eng mashhur asari — *“Tafakkur qonunlari”* (The Laws of Thought) kitobini chop etdi. Ushbu kitobda Bul hozirda uning sharafiga **Bul algebrasi** deb ataladigan sohani kiritdi. Bul, shuningdek, differensial tenglamalar va chekli ayirmalar haqida darsliklar yozgan bo’lib, ular Buyuk Britaniyada XIX asr oxirigacha qo’llanildi. 1855-yilda Bul Queen’s kolleji grek tili professorining jiyaniga uylandi. 1864-yilda u kuchli yomg’ir ostida qolib ma’ruza o’qiganidan so’ng pnevmoniya (zotiljam) kasalligidan vafot etdi.

[^3]: **JON UAYLDER TYUKI (1915–2000)** Tyuki Massachusets shtatining Nyu-Bedford shahrida tug’ilgan va yolg’iz farzand bo’lgan. Ota-onasi o’qituvchi bo’lishgan va uning salohiyatini eng yaxshi rivojlantirish yo’li uy ta’limi deb qaror qilishgan. Uning rasmiy ta’limi Braun universitetida boshlanib, u yerda matematika va kimyo o’rgangan. U Braunda kimyo bo’yicha magistrlik darajasini oldi va Prinston universitetida o’qishini davom ettirib, o’z sohasini kimyodan matematikaga o’zgartirdi. U 1939-yilda topologiya bo’yicha doktorlik dissertatsiyasini himoya qildi, o’sha yili Ikkinchi Jahon urushi boshlandi. U Yong’inni Boshqarish Tadqiqot Ofisiga qo’shildi va u yerda statistikaga qiziqib qoldi. Tyuki statistika sohasini yoqtirib qoldi va o’zining ajoyib statistik qobiliyatlari bilan ko’plab yetakchi statistiklarni hayratda qoldirdi. 1945-yilda urush tugagach, Tyuki Prinston matematika bo’limiga statistika professori sifatida qaytdi va shu bilan birga AT&T Bell laboratoriyalarida ham lavozim egalladi. Tyuki Prinstonda 1966-yilda Statistika bo’limiga asos solgan va uning birinchi raisi bo’lgan. Tyuki statistikaning ko’plab sohalariga, jumladan, dispersiyalar tahlili, vaqtli qatorlar spektrlarini baholash va statistikalar falsafasiga oid qimmatli hissa qo’shgan. Biroq, u o’zining ixtirolari bilan mashhur bo’lib, J.V. Kuli bilan birgalikda Tez Furye almashtirishini (FFT) kashf etgan. Statistikaga qo’shgan hissalaridan tashqari, Tyuki mohir so’z ustasi sifatida ham tanilgan; unga *bit* va *software* (dasturiy ta’minot) atamalarini yaratish nisbat beriladi. Tyuki Prezidentning Fan bo’yicha Maslahat Qo’mitasida xizmat qilish orqali o’z bilimi va tajribasini ulashgan. U atrof-muhit, ta’lim va kimyoviy moddalar hamda sog’liqni saqlash masalalari bilan shug’ullanuvchi bir qancha muhim qo’mitalarga raislik qilgan. Shuningdek, u yadroviy qurolsizlanish bo’yicha qo’mitalarda ham ishlagan. Tyuki Milliy Fan medali sohibidir.

    **TARIXIY MA’LUMOT** Ikkilik raqam (binary digit) uchun *binit* va *bigit* kabi boshqa takliflar ham bo’lgan, ammo ular hech qachon keng tarqalmagan. *Bit* so’zining qabul qilinishi uning ma’nosi oddiy ingliz tilidagi (ozgina, bo’lak) so’ziga mos kelishi bilan bog’liq bo’lishi mumkin. Tyuki tomonidan *bit* so’zining kiritilishi haqidagi ma’lumotni “Annals of the History of Computing” jurnalining 1984-yil aprel sonida o’qishingiz mumkin.

[^4]: **RAYMOND SMULLYAN (1919–2017)** Tadbirkor va uy bekasining o’g’li Raymond Smullyan Nyu-Yorkning Far Rockaway (Queens) shahrida tug’ilgan. U o’rta maktabni tashlab ketdi, chunki u standart maktab dasturini emas, balki o’zi qiziqqan narsalarni o’rganishni xohlardi. Oregondagi Pacific kolleji va Reed kollejida o’qigandan so’ng, u 1955-yilda Chikago universitetida matematika bo’yicha bakalavr darajasini oldi. U kollej xarajatlarini qoplash uchun ziyofatlar va klublarda “Five-Ace Merrill” taxallusi ostida fokuslar ko’rsatib pul topardi. U 1959-yilda Prinstonda Alonzo Church rahbarligida mantiq bo’yicha fan doktori (Ph.D.) darajasini oldi. Prinstonni tugatgach, u Dartmut kolleji, Prinston universiteti, Yeshiva universiteti va Nyu-York shahar universitetida matematika va mantiqdan dars berdi. 1981-yilda u Indiana universiteti falsafa bo’limiga ishga kirdi va u yerda faxriy professor bo’ldi.

    Smullyan rekreatsion mantiq va matematika bo’yicha ko’plab kitoblar yozgan, jumladan *Satan, Cantor, and Infinity*; *What Is the Name of This Book?*; *The Lady or the Tiger?*; *Alice in Puzzleland*; *To Mock a Mockingbird*; *Forever Undecided*; va *The Riddle of Scheherazade: Amazing Logic Puzzles, Ancient and Modern*. Uning mantiqiy jumboqlari murakkab, qiziqarli va fikrlashga chorlovchi bo’lgani uchun u zamonaviy Lyuis Kerroll deb hisoblangan. Smullyan shuningdek, deduktiv mantiqni shaxmatga tatbiq etish haqida bir nechta kitoblar, falsafiy insholar va aforizmlarning uchta to’plamini hamda matematik mantiq va to’plamlar nazariyasi bo’yicha bir nechta ilmiy kitoblarni yozgan. U o’z-o’ziga havola qilish (self-reference) masalasiga alohida qiziqqan va Gyodelning barcha matematik muammolarni yechadigan kompyuter dasturini yozish imkonsiz ekanligini ko’rsatuvchi natijalarini kengaytirish ustida ishlagan. U shuningdek, matematik mantiq g’oyalarini keng ommaga tushuntirishga juda qiziqqan.

    Smullyan iste’dodli musiqachi edi va ko’pincha kontsert darajasidagi pianinochi bo’lgan ikkinchi rafiqasi bilan pianino chalardi. Teleskoplar yasash uning sevimli mashg’ulotlaridan biri bo’lib, u optika va stereo fotosuratga qiziqardi. U shunday degan edi: “Menda ba’zi odamlardagi kabi o’qitish va tadqiqot o’rtasida ziddiyat bo’lmagan, chunki men dars berayotganimda tadqiqot qilayotgan bo’laman”. Smullyan haqida *This Film Needs No Title* (Bu filmga nom kerak emas) nomli qisqa metrajli hujjatli film olingan.
