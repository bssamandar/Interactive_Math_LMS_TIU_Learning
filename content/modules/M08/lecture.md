<!-- Generated from 8-mavzu_Toplamlar_va_amallar_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. -->

# 8-BOB. Asosiy tuzilmalar: to’plamlar va ular ustida amallar <a id="M08-L-CH8"></a>

**8.1 To’plamlar  
8.2 To’plamlar ustida amallar**

**D**iskret matematikaning katta qismi diskret obyektlarni ifodalash uchun ishlatiladigan diskret tuzilmalarni o’rganishga bag’ishlangan. Ko’plab muhim diskret tuzilmalar obyektlar to’plami bo’lgan to’plamlar yordamida quriladi. To’plamlardan qurilgan diskret tuzilmalar qatoriga sanashda keng qo’llaniladigan tartiblanmagan obyektlar to’plami bo’lmish kombinatsiyalar; obyektlar o’rtasidagi munosabatlarni ifodalovchi tartiblangan juftliklar to’plami bo’lgan munosabatlar; uchlar va ularni bog’lovchi qirralar to’plami bo’lgan graflar; shuningdek, hisoblash mashinalarini modellashtirish uchun ishlatiladigan chekli avtomatlar (finite state machines) kiradi. Bular keyingi boblarda biz o’rganadigan mavzulardan ba’zilaridir.

Ushbu mavzuda biz barcha diskret tuzilmalarning poydevori bo’lgan **to’plam** tushunchasini, to’plamlarni tasvirlash usullarini, qismto’plam, quvvat, daraja to’plami va Dekart ko’paytmasini, so’ngra to’plamlar ustidagi amallar va to’plam ayniyatlarini o’rganamiz. Funksiyalar, ketma-ketliklar, yig’indilar, cheksiz to’plamlar quvvati va matritsalar keyingi mavzularda ko’riladi.

## 8.1-§. To’plamlar <a id="M08-L-8.1"></a>

### 8.1.1 Kirish <a id="M08-L-8.1.1"></a>

Ushbu bo’limda biz boshqa barcha diskret tuzilmalar quriladigan asosiy diskret tuzilma, ya’ni to’plamni o’rganamiz. To’plamlar obyektlarni bir guruhga jamlash uchun ishlatiladi. Ko’pincha (lekin doim emas) to’plamdagi obyektlar o’xshash xususiyatlarga ega bo’ladi. Masalan, hozirda sizning universitetingizda o’qiyotgan barcha o’quvchilar bitta to’plamni tashkil qiladi. Xuddi shunday, hozirda har qanday universitetda diskret matematika kursini o’qiyotgan barcha o’quvchilar ham bitta to’plamni tashkil qiladi. Bundan tashqari, sizning universitetingizda o’qiyotgan va diskret matematika kursini o’zlashtirayotgan o’quvchilar dastlabki ikkita to’plamning umumiy elementlarini olish orqali hosil qilinishi mumkin bo’lgan to’plamni tashkil qiladi. To’plamlar tili bunday obyektlar majmualarini tartibli ravishda o’rganish vositasidir. Endi biz to’plam ta’rifini keltiramiz. Bu ta’rif intuitiv ta’rif bo’lib, rasmiy to’plamlar nazariyasining bir qismi hisoblanmaydi.

<a id="M08-L-DEF-8.1-01"></a>
> **Ta'rif 1.**
>
> *To’plam* – bu to’plamning *elementlari* yoki *a’zolari* deb ataladigan turli obyektlarning tartiblanmagan majmuasidir. To’plam o’z elementlarini *o’z ichiga oladi* deb aytiladi. $a$ elementi $A$ to’plamga tegishli ekanligini bildirish uchun $a \in A$ deb yozamiz. $a \notin A$ belgisi $a$ elementi $A$ to’plamga tegishli emasligini bildiradi.
>


Odatda to’plamlar bosh harflar bilan belgilanadi. To’plam elementlarini belgilash uchun ko’pincha kichik harflardan foydalaniladi.

To’plamni tasvirlashning bir necha usullari mavjud. Usullardan biri, iloji bo’lsa, to’plamning barcha a’zolarini sanab o’tishdir. Biz to’plamning barcha a’zolari figurali qavslar ichida sanab o’tiladigan belgilashdan foydalanamiz. Masalan, $\{a, b, c, d\}$ yozuvi $a, b, c$ va $d$ kabi to’rt elementdan iborat to’plamni ifodalaydi. To’plamni bunday tasvirlash usuli **ro’yxat usuli** deb ataladi.

<a id="M08-L-EX-8.1-01"></a>
**MISOL 1**

Ingliz alifbosidagi barcha unli harflar to’plami $V$ ni quyidagicha yozish mumkin: $V = \{a, e, i, o, u\}$.

---

<a id="M08-L-EX-8.1-02"></a>
**MISOL 2**

$10$ dan kichik toq musbat butun sonlar to’plami $O$ ni quyidagicha ifodalash mumkin: $O = \{1, 3, 5, 7, 9\}$.

---

<a id="M08-L-EX-8.1-03"></a>
**MISOL 3**

Garchi to’plamlar odatda umumiy xususiyatlarga ega bo’lgan elementlarni bir guruhga jamlash uchun ishlatilsa-da, to’plamning bir-biriga bog’liq bo’lmagan elementlarga ega bo’lishiga hech qanday to’siq yo’q. Masalan, $\{a, 2, \text{Fred}, \text{New Jersey}\}$ – bu $a$, $2$, Fred va New Jersey kabi to’rt elementni o’z ichiga olgan to’plamdir.

---

Ba’zida ro’yxat usuli to’plamning barcha elementlarini sanab o’tmasdan tasvirlash uchun ishlatiladi. To’plamning ba’zi a’zolari sanab o’tiladi va elementlarning umumiy qonuniyati aniq bo’lganda ko’p nuqta ($\ldots$) ishlatiladi.

<a id="M08-L-EX-8.1-04"></a>
**MISOL 4**

100 dan kichik musbat butun sonlar to’plamini $\{1, 2, 3, \ldots, 99\}$ ko’rinishida belgilash mumkin.

---

To’plamni tasvirlashning boshqa bir usuli bu **to’plam quruvchi** (set builder) belgilashidan foydalanishdir. Biz to’plamdagi barcha elementlarni ularning a’zo bo’lishi uchun ega bo’lishi kerak bo’lgan xususiyat yoki xususiyatlarni ko’rsatish orqali xarakterlaymiz. Ushbu belgilashning umumiy shakli $\{x \mid x \text{ elementi } P \text{ xususiyatga ega}\}$ bo’lib, "$P$ xususiyatga ega bo’lgan barcha $x$ lar to’plami" deb o’qiladi. Masalan, 10 dan kichik barcha toq musbat butun sonlar to’plami $O$ ni quyidagicha yozish mumkin:

$$O = \{x \mid x \text{ -- bu 10 dan kichik toq musbat butun son}\},$$ yoki universumni musbat butun sonlar to’plami sifatida ko’rsatib,

$$O = \{x \in \mathbf{Z}^+ \mid x \text{ toq va } x < 10\}.$$

To’plamning barcha elementlarini sanab o’tish imkonsiz bo’lganda, biz ko’pincha to’plamlarni tasvirlash uchun ushbu turdagi belgilashdan foydalanamiz. Masalan, barcha musbat ratsional sonlar to’plami $\mathbf{Q}^+$ ni quyidagicha yozish mumkin:

$$\mathbf{Q}^+ = \left\{x \in \mathbf{R} \;\middle|\; x = \frac{p}{q},\ p, q \in \mathbf{Z}^+\right\}.$$

Har biri qalin harf bilan belgilangan ushbu to’plamlar diskret matematikada muhim rol o’ynaydi:

- $\mathbf{N} = \{0, 1, 2, 3, \ldots\}$, barcha **natural sonlar** to’plami

- $\mathbf{Z} = \{\ldots, -2, -1, 0, 1, 2, \ldots\}$, barcha **butun sonlar** to’plami

- $\mathbf{Z}^+ = \{1, 2, 3, \ldots\}$, barcha **musbat butun sonlar** to’plami

- $\mathbf{Q} = \{p/q \mid p \in \mathbf{Z}, q \in \mathbf{Z}, \text{ va } q \neq 0\}$, barcha **ratsional sonlar** to’plami

- $\mathbf{R}$, barcha **haqiqiy sonlar** to’plami

- $\mathbf{R}^+$, barcha **musbat haqiqiy sonlar** to’plami

- $\mathbf{C}$, barcha **kompleks sonlar** to’plami

(E’tibor bering, ba’zi odamlar $0$ ni natural son deb hisoblamaydi, shuning uchun boshqa kitoblarni o’qiganda *natural sonlar* atamasi qanday ishlatilishini tekshirib ko’ring.)

Hisob (matematik analiz) va boshqa fanlarda o’rganiladigan to’plamlar orasida $a$ va $b$ sonlari orasidagi barcha haqiqiy sonlar to’plami bo’lgan, $a$ va $b$ ni o’z ichiga oladigan yoki olmaydigan **oraliqlar** mavjud. Agar $a$ va $b$ haqiqiy sonlar va $a \leq b$ bo’lsa, biz bu oraliqlarni quyidagicha belgilaymiz: $$\begin{aligned}
    {}[a, b] &= \{x \mid a \leq x \leq b\} \\
    [a, b) &= \{x \mid a \leq x < b\} \\
    (a, b] &= \{x \mid a < x \leq b\} \\
    (a, b) &= \{x \mid a < x < b\}
\end{aligned}$$

E’tibor bering, $[a, b]$ bu $a$ dan $b$ gacha bo’lgan **yopiq oraliq** (yoki kesma), $(a, b)$ esa $a$ dan $b$ gacha bo’lgan **ochiq oraliq** (yoki interval) deb ataladi. $[a, b], [a, b), (a, b]$ va $(a, b)$ oraliqlarning har biri qat’iy $a$ va $b$ orasidagi barcha haqiqiy sonlarni o’z ichiga oladi. Ularning dastlabki ikkitasi $a$ ni, birinchi va uchinchisi esa $b$ ni o’z ichiga oladi.

**Eslatma:** Ba’zi kitoblarda $[a, b), (a, b]$ va $(a, b)$ uchun mos ravishda $[a, b[, ]a, b]$ va $]a, b[$ belgilashlari ishlatiladi.

5-misolda ko’rsatilganidek, to’plamlar boshqa to’plamlarni o’z a’zosi sifatida qabul qilishi mumkin.

<a id="M08-L-EX-8.1-05"></a>
**MISOL 5**

$\{\mathbf{N}, \mathbf{Z}, \mathbf{Q}, \mathbf{R}\}$ to’plami to’rtta elementni o’z ichiga olgan to’plam bo’lib, ularning har biri to’plamdir. Bu to’plamning to’rtta elementi: $\mathbf{N}$ – natural sonlar to’plami; $\mathbf{Z}$ – butun sonlar to’plami; $\mathbf{Q}$ – ratsional sonlar to’plami; va $\mathbf{R}$ – haqiqiy sonlar to’plami.

---

**Eslatma:** Kompyuter fanlarida ma’lumotlar turi (datatype) yoki tur (type) tushunchasi to’plam tushunchasiga asoslanganligiga e’tibor bering. Xususan, **ma’lumotlar turi** yoki **tur** – bu to’plamning nomi hamda ushbu to’plam obyektlari ustida bajarilishi mumkin bo’lgan amallar to’plamidir. Masalan, *boolean* – bu $\{0, 1\}$ to’plamining nomi, shu bilan birga AND, OR va NOT kabi ushbu to’plamning bir yoki bir nechta elementlari ustidagi operatorlardir.

Ko’pgina matematik tasdiqlar turlicha belgilangan obyektlar majmualari aslida bitta to’plam ekanligini ta’kidlagani uchun, ikkita to’plamning teng bo’lishi nimani anglatishini tushunishimiz kerak.

<a id="M08-L-DEF-8.1-02"></a>
> **Ta'rif 2.**
>
> Ikkita to’plam aynan bir xil elementlarga ega bo’lsagina *teng* hisoblanadi. Shunday qilib, agar $A$ va $B$ to’plamlar bo’lsa, u holda $A$ va $B$ to’plamlar faqat va faqat $\forall x(x \in A \leftrightarrow x \in B)$ bo’lganda teng bo’ladi. Agar $A$ va $B$ teng to’plamlar bo’lsa, biz $A = B$ deb yozamiz.
>


**GEORG KANTOR (1845–1918)**

Georg Kantor Rossiyaning Sankt-Peterburg shahrida tug’ilgan, uning otasi muvaffaqiyatli savdogar edi. Kantor o’smirlik davridanoq matematikaga qiziqish bildirgan. U 1862 yilda Tsyurix universitetida o’qishni boshladi, ammo otasi vafot etgach Tsyurixni tark etdi. U Berlin universitetida o’qishni davom ettirdi va u yerda taniqli matematiklar Veyershtrass, Kummer va Kronekerlardan ta’lim oldi. 1867 yilda sonlar nazariyasi bo’yicha dissertatsiya yozib, doktorlik darajasini oldi. Kantor 1869 yilda Halle universitetida ish boshladi va u yerda hayotining oxirigacha ishladi.

Kantor to’plamlar nazariyasining asoschisi hisoblanadi. Uning bu sohadagi hissasi haqiqiy sonlar to’plami sanoqsiz ekanligini kashf etishni o’z ichiga oladi. U, shuningdek, analizga qo’shgan ko’plab muhim hissalari bilan ham tanilgan. Kantor falsafaga ham qiziqqan va o’zining to’plamlar nazariyasini metafizika bilan bog’lovchi maqolalar yozgan.

Kantor 1874 yilda uylangan va olti farzand ko’rgan. Uning g’amgin mijozi rafiqasining quvnoq tabiati bilan muvozanatlashgan. Garchi u otasidan katta meros olgan bo’lsa-da, professor sifatida kam maosh olar edi. Buni yumshatish uchun u Berlin universitetidan yaxshiroq maoshli ish olishga harakat qildi. Uning bu tayinlanishiga to’plamlar nazariyasi bo’yicha Kantornikiga qarshi qarashlarga ega bo’lgan Kroneker to’sqinlik qildi. Kantor hayotining so’nggi yillarida ruhiy kasallikdan aziyat chekdi. U 1918 yilda yurak xurujidan vafot etdi.

<a id="M08-L-EX-8.1-06"></a>
**MISOL 6**

$\{1, 3, 5\}$ va $\{3, 5, 1\}$ to’plamlar teng, chunki ular bir xil elementlarga ega. E’tibor bering, to’plam elementlarining yozilish tartibi ahamiyatga ega emas. Shuningdek, to’plam elementi bir necha marta yozilishi ham ahamiyatsiz, shuning uchun $\{1, 3, 3, 3, 5, 5, 5, 5\}$ to’plami $\{1, 3, 5\}$ to’plami bilan bir xil, chunki ular aynan bir xil elementlarga ega.

---

**BO’SH TO’PLAM** Hech qanday elementga ega bo’lmagan maxsus to’plam mavjud. Bu to’plam **bo’sh to’plam** yoki **nol to’plam** deb ataladi va $\emptyset$ bilan belgilanadi. Bo’sh to’plamni $\{\}$ bilan ham belgilash mumkin (ya’ni, biz bo’sh to’plamni uning barcha elementlarini o’rab turadigan bir juft figurali qavs bilan ifodalaymiz). Ko’pincha, ma’lum xususiyatlarga ega bo’lgan elementlar to’plami bo’sh to’plam bo’lib chiqadi. Masalan, o’zining kvadratidan katta bo’lgan barcha musbat butun sonlar to’plami bo’sh to’plamdir.

Bitta elementdan iborat to’plam **singlton to’plam** (yoki yakkalik to’plam) deb ataladi. Eng ko’p uchraydigan xatolardan biri bo’sh to’plam $\emptyset$ ni singlton to’plam bo’lgan $\{\emptyset\}$ to’plami bilan adashtirishdir. $\{\emptyset\}$ to’plamining yagona elementi bu bo’sh to’plamning o’zidir! Bu farqni eslab qolish uchun kompyuter fayl tizimidagi jildlarni (papkalarni) tasavvur qilish foydali analogiya bo’ladi. Bo’sh to’plamni bo’sh jild sifatida, faqat bo’sh to’plamdan iborat to’plamni esa ichida faqat bitta jild (ya’ni, bo’sh jild) bo’lgan jild sifatida tasavvur qilish mumkin.

**NAIV TO’PLAMLAR NAZARIYASI** E’tibor bering, 1-Ta’rifda to’plam ta’rifida obyektning nima ekanligi aniqlanmasdan turib *obyekt* atamasi ishlatilgan. To’plamni obyektlar majmuasi sifatidagi bunday tavsifi obyektning intuitiv tushunchasiga asoslangan bo’lib, birinchi marta 1895 yilda nemis matematigi Georg Kantor tomonidan aytilgan. To’plamning ushbu intuitiv ta’rifidan va har qanday xususiyat uchun aynan shu xususiyatga ega bo’lgan obyektlardan iborat to’plam mavjud degan intuitiv tushunchadan foydalanish mantiqiy nomuvofiqliklarga yoki **paradokslarga** olib keladi. Buni 1902 yilda ingliz faylasufi Bertran Rassel ko’rsatib bergan (ushbu paradokslardan birining tavsifi uchun 45-mashqqa qarang). Bu mantiqiy nomuvofiqliklarni to’plamlar nazariyasini aksiomalardan boshlab qurish orqali chetlab o’tish mumkin. Biroq, biz ushbu kursda Kantorning to’plamlar nazariyasining asl versiyasidan, ya’ni **naiv to’plamlar nazariyasi**dan foydalanamiz, chunki bu kursda ko’rib chiqiladigan barcha to’plamlarni Kantorning asl nazariyasidan foydalanib izchil ravishda tahlil qilish mumkin. Talabalar keyinchalik aksiomatik to’plamlar nazariyasini o’rganishga qaror qilsalar, naiv to’plamlar nazariyasi bilan tanishlik ular uchun foydali bo’ladi. Shuningdek, ular aksiomatik to’plamlar nazariyasining rivojlanishini ushbu matndagi materialdan ko’ra ancha mavhumroq ekanligini ko’radilar.

### 8.1.2 Venn diagrammalari <a id="M08-L-8.1.2"></a>

To’plamlarni 1881 yilda ulardan foydalanishni kiritgan ingliz matematigi Jon Venn nomi bilan ataluvchi Venn diagrammalari yordamida grafik ko’rinishda ifodalash mumkin. Venn diagrammalarida qaralayotgan barcha obyektlarni o’z ichiga oladigan **universal to’plam** $U$ to’g’ri to’rtburchak bilan ifodalanadi. (E’tibor bering, universal to’plam qaysi obyektlar qiziqish uyg’otayotganiga qarab farq qiladi.) Ushbu to’g’ri to’rtburchak ichida to’plamlarni ifodalash uchun aylanalar yoki boshqa geometrik figuralar ishlatiladi. Ba’zida to’plamning alohida elementlarini ifodalash uchun nuqtalardan foydalaniladi. Venn diagrammalari ko’pincha to’plamlar o’rtasidagi munosabatlarni ko’rsatish uchun ishlatiladi. 7-misolda Venn diagrammasidan qanday foydalanish mumkinligini ko’rsatamiz.

<a id="M08-L-EX-8.1-07"></a>
**MISOL 7**

Ingliz alifbosidagi unli harflar to’plami $V$ ni ifodalovchi Venn diagrammasini chizing.

*****Yechim:***** Biz ingliz alifbosining 26 ta harfidan iborat universal to’plam $U$ ni ko’rsatish uchun to’g’ri to’rtburchak chizamiz. Ushbu to’g’ri to’rtburchak ichida $V$ ni ifodalash uchun aylana chizamiz. Ushbu aylana ichida $V$ ning elementlarini nuqtalar bilan ko’rsatamiz (8.1.1-rasm).

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M08-L-FIG-8.1.1"></a>
*Rasm 8.1.1: Unlilar to’plami uchun Venn diagrammasi.*
</p>
</figure>

### 8.1.3 Qismto’plamlar <a id="M08-L-8.1.3"></a>

Bir to’plamning elementlari ikkinchi to’plamning ham elementlari bo’lishi holatlariga tez-tez duch kelamiz. Endi to’plamlar o’rtasidagi bunday munosabatlarni ifodalash uchun ba’zi atamalar va belgilashlarni kiritamiz.

<a id="M08-L-DEF-8.1-03"></a>
> **Ta'rif 3.**
>
> Agar $A$ ning har bir elementi $B$ ning ham elementi bo’lsa, u holda $A$ to’plam $B$ ning *qismto’plami* va $B$ to’plam $A$ ning *katta to’plami* (yoki ustto’plami) deb ataladi. $A$ to’plam $B$ ning qismto’plami ekanligini ko’rsatish uchun $A \subseteq B$ belgilashidan foydalanamiz. Agar buning o’rniga $B$ to’plam $A$ ning ustto’plami ekanligini ta’kidlamoqchi bo’lsak, $B \supseteq A$ ekvivalent belgilashidan foydalanamiz. (Demak, $A \subseteq B$ va $B \supseteq A$ ekvivalent tasdiqlardir.)
>


Biz $A \subseteq B$ faqat va faqat quyidagi kvantorli ifoda rost bo’lgandagina o’rinli bo’lishini ko’ramiz: $$\forall x(x \in A \rightarrow x \in B)$$ E’tibor bering, $A$ to’plam $B$ ning qismto’plami emasligini ko’rsatish uchun biz $x \in A$ va $x \notin B$ bo’lgan bitta $x$ elementni topishimiz kifoya. Bunday $x$ element $x \in A$ bo’lsa $x \in B$ bo’ladi degan tasdiqqa qarshi misol (kontrmisol) bo’ladi.

Bir to’plam boshqa to’plamning qismto’plami ekanligini aniqlash uchun quyidagi foydali qoidalarga egamiz:

*$A$ to’plam $B$ ning qismto’plami ekanligini ko’rsatish.* $A \subseteq B$ ekanligini ko’rsatish uchun, agar $x$ elementi $A$ ga tegishli bo’lsa, u holda $x$ elementi $B$ ga ham tegishli bo’lishini ko’rsating.  
*$A$ to’plam $B$ ning qismto’plami emasligini ko’rsatish.* $A \nsubseteq B$ ekanligini ko’rsatish uchun $x \in A$ va $x \notin B$ bo’ladigan yagona $x$ ni toping.

<a id="M08-L-EX-8.1-08"></a>
**MISOL 8**

$10$ dan kichik barcha toq musbat butun sonlar to’plami $10$ dan kichik barcha musbat butun sonlar to’plamining qismto’plamidir; ratsional sonlar to’plami haqiqiy sonlar to’plamining qismto’plamidir; sizning maktabingizdagi barcha kompyuter fanlari yo’nalishi talabalari to’plami maktabingizdagi barcha talabalar to’plamining qismto’plamidir; Xitoydagi barcha odamlar to’plami Xitoydagi barcha odamlar to’plamining qismto’plamidir (ya’ni, u o’z-o’zining qismto’plamidir). Ushbu faktlarning har biri to’plamlar juftligining birinchi to’plamiga tegishli bo’lgan element ushbu juftlikning ikkinchi to’plamiga ham tegishli bo’lishini ta’kidlash orqali darhol kelib chiqadi.

---

**BERTRAN RASSEL (1872–1970)**

Bertran Rassel Angliyada ilg’or harakatlarda faol ishtirok etgan va erkinlikka qattiq sodiq bo’lgan taniqli oilada tug’ilgan. U yoshligidayoq yetim qolib, otasi tomonidan uyda ta’lim olishi ta’minlangan bobosi va buvisining qaramog’iga olingan. U 1890 yilda Kembrijdagi Triniti kollejiga o’qishga kirdi va u yerda matematika hamda axloqshunoslik fanlarida katta muvaffaqiyatlarga erishdi. U geometriyaning asoslari bo’yicha ishi uchun stipendiya yutib oldi. 1910 yilda Triniti kolleji uni mantiq va matematika falsafasi bo’yicha ma’ruzachi etib tayinladi.

Rassel butun hayoti davomida ilg’or g’oyalar uchun kurashdi. Uning kuchli tinchliksevar (patsifistik) qarashlari va Birinchi jahon urushiga qarshi namoyishlari Triniti kollejidagi lavozimidan chetlatilishiga olib keldi. U Buyuk Britaniyada fitnachi deb e’lon qilingan maqolasi tufayli 1918 yilda 6 oyga qamalgan. 1961 yilda, 89 yoshida, u yadroviy qurolsizlanishni targ’ib qiluvchi namoyishlari uchun ikkinchi marta qamoqqa olingan.

Rasselning eng buyuk ishi matematikaning asosi sifatida ishlatilishi mumkin bo’lgan prinsiplarni ishlab chiqishidadir. Uning eng mashhur asari Alfred Nort Uaytxed bilan hamkorlikda yozilgan *Principia Mathematica* bo’lib, unda u ibtidoiy aksiomalar to’plamidan foydalanib butun matematikani keltirib chiqarishga harakat qilgan. U falsafa, fizika va o’zining siyosiy qarashlari haqida ko’plab kitoblar yozgan. Rassel 1950 yilda adabiyot bo’yicha Nobel mukofotini qo’lga kiritgan.

<a id="M08-L-EX-8.1-09"></a>
**MISOL 9**

Kvadratlari $100$ dan kichik bo’lgan butun sonlar to’plami manfiy bo’lmagan butun sonlar to’plamining qismto’plami emas, chunki $-1$ birinchi to’plamda bor [chunki $(-1)^2 < 100$], lekin ikkinchi to’plamda yo’q. Agar sizning maktabingizda diskret matematikani o’qiyotgan, lekin kompyuter fanlari yo’nalishida o’qimaydigan kamida bitta talaba bo’lsa, maktabingizda diskret matematikani o’qiyotganlar to’plami barcha kompyuter fanlari yo’nalishi talabalari to’plamining qismto’plami bo’lmaydi.

---

1-Teorema har qanday bo’sh bo’lmagan $S$ to’plam kamida ikkita qismto’plamga ega bo’lishi kafolatlanganligini ko’rsatadi: bo’sh to’plam va $S$ to’plamning o’zi, ya’ni $\emptyset \subseteq S$ va $S \subseteq S$.

**1-TEOREMA** Har qanday $S$ to’plam uchun, $(i) \ \emptyset \subseteq S \quad \text{va} \quad (ii) \ S \subseteq S$.

*Isbot.* Biz $(i)$ ni isbotlaymiz va $(ii)$ ning isbotini mashq sifatida qoldiramiz. $S$ biror to’plam bo’lsin. $\emptyset \subseteq S$ ekanligini ko’rsatish uchun biz $\forall x(x \in \emptyset \rightarrow x \in S)$ rost ekanligini ko’rsatishimiz kerak. Bo’sh to’plamda hech qanday element bo’lmaganligi sababli, $x \in \emptyset$ har doim yolg’on bo’ladi. Bundan $x \in \emptyset \rightarrow x \in S$ shartli ifodasi har doim rost ekanligi kelib chiqadi, chunki uning sharti (gipotezasi) har doim yolg’on va yolg’on shartli ifoda doim rost bo’ladi. Shuning uchun, $\forall x(x \in \emptyset \rightarrow x \in S)$ rost. Bu $(i)$ ning isbotini yakunlaydi. E’tibor bering, bu bo’sh isbotga (vacuous proof) misoldir. $\triangleleft$

$A$ to’plam $B$ ning qismto’plami ekanligini, biroq $A \neq B$ ekanligini ta’kidlashni xohlasak, biz $A \subset B$ deb yozamiz va $A$ to’plam $B$ ning **xos qismto’plami** (proper subset) deb aytamiz. $A \subset B$ rost bo’lishi uchun $A \subseteq B$ bo’lishi va $B$ to’plamda $A$ ning elementi bo’lmagan $x$ element mavjud bo’lishi kerak. Ya’ni, $A$ to’plam $B$ ning xos qismto’plami bo’ladi faqat va faqat qachonki $$\forall x(x \in A \rightarrow x \in B) \wedge \exists x(x \in B \wedge x \notin A)$$ ifoda rost bo’lsa.

$A$ to’plam $B$ ning qismto’plami ekanligini tasvirlash uchun Venn diagrammalaridan foydalanish mumkin. Biz $U$ universal to’plamni to’g’ri to’rtburchak ko’rinishida chizamiz. Ushbu to’g’ri to’rtburchak ichida $B$ ni ifodalovchi aylana chizamiz. $A$ to’plam $B$ ning qismto’plami bo’lganligi sababli, biz $A$ uchun aylanani $B$ aylanasi ichida chizamiz. Ushbu munosabat 8.1.2-rasmda ko’rsatilgan.

2-Ta’rifdan eslangki, to’plamlar agar ular bir xil elementlarga ega bo’lsa tengdir. Ikkita to’plam bir xil elementlarga ega ekanligini ko’rsatishning foydali usuli shundaki, har bir to’plam ikkinchisining qismto’plami ekanligini ko’rsatishdir. Boshqacha qilib aytganda, agar $A$ va $B$ to’plamlar bo’lib, $A \subseteq B$ va $B \subseteq A$ bo’lsa, u holda $A = B$ ekanligini ko’rsatishimiz mumkin. Ya’ni, $A = B$ bo’ladi faqat va faqat qachonki $\forall x(x \in A \rightarrow x \in B)$ va $\forall x(x \in B \rightarrow x \in A)$, yoki unga teng kuchli bo’lgan ifoda – faqat va faqat $\forall x(x \in A \leftrightarrow x \in B)$ rost bo’lsa, bu $A$ va $B$ to’plamlarning teng bo’lishi demakdir. Ikkita to’plamning tengligini ko’rsatishning ushbu usuli juda foydali bo’lgani uchun, biz uni bu yerda alohida ta’kidlaymiz.

**JON VENN (1834–1923)**

Jon Venn 1834 yilda Angliyaning Gull (Hull) shahrida xayriya ishlari bilan mashhur bo’lgan oilada tug’ilgan. U Londondagi maktablarda o’qigan va 1857 yilda Kembrijdagi Kayus (Caius) kollejida matematika darajasini olgan. U ushbu kollejning a’zosi etib saylangan va o’limigacha o’z stipendiyasini saqlab qolgan. U 1859 yilda muqaddas ruhoniy bo’ldi va qisqa vaqt diniy ishlar bilan shug’ullangach, Kembrijga qaytib, axloqshunoslik fanlari bo’yicha dasturlarni ishlab chiqdi. Matematik asarlaridan tashqari, Venn tarixga ham qiziqish bildirgan va o’zining kolleji hamda oilasi haqida katta asarlar yozgan.

Vennning *Ramziy mantiq* (Symbolic Logic) kitobi dastlab Bul (Boole) tomonidan taqdim etilgan g’oyalarni oydinlashtiradi. Ushbu kitobda Venn bugungi kunda *Venn diagrammalari* deb ataladigan geometrik figuralar yordamida usulning tizimli rivojlanishini taqdim etadi. Hozirgi kunda ushbu diagrammalar asosan mantiqiy dalillarni tahlil qilish va to’plamlar o’rtasidagi munosabatlarni tasvirlash uchun ishlatiladi. Venn ramziy mantiq sohasidagi ishidan tashqari, o’zining shu mavzudagi keng qo’llaniladigan darsligida tasvirlangan ehtimollik nazariyasiga ham o’z hissasini qo’shgan.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M08-L-FIG-8.1.2"></a>
*Rasm 8.1.2: <span class="math inline"><em>A</em> ⊆ <em>B</em></span> ekanligini ko’rsatuvchi Venn diagrammasi.*
</p>
</figure>

*Ikkita to’plam tengligini ko’rsatish.* Ikkita to’plam $A$ va $B$ teng ekanligini ko’rsatish uchun $A \subseteq B$ va $B \subseteq A$ ekanligini ko’rsating.

To’plamlar o’z elementlari sifatida boshqa to’plamlarga ega bo’lishi mumkin. Masalan, bizda quyidagi to’plamlar mavjud: $$\begin{gathered}
 A = \{\emptyset, \{a\}, \{b\}, \{a, b\}\}, \\ B = \{x \mid x \text{ --- } \{a, b\} \text{ ning qismto'plami}\}. 
\end{gathered}$$ E’tibor bering, ushbu ikkita to’plam teng, ya’ni $A = B$. Shuningdek, $\{a\} \in A$, biroq $a \notin A$ ekanligini unutmang.

### 8.1.4 To’plamning o’lchami <a id="M08-L-8.1.4"></a>

To’plamlar sanash muammolarida keng qo’llaniladi va bunday ilovalar uchun biz to’plamlarning o’lchamlarini muhokama qilishimiz kerak.

<a id="M08-L-DEF-8.1-04"></a>
> **Ta'rif 4.**
>
> $S$ to’plam bo’lsin. Agar $S$ to’plamda aynan $n$ ta turli element bo’lsa, bu yerda $n$ manfiy bo’lmagan butun son, biz $S$ ni *chekli to’plam* va $n$ ni $S$ ning *quvvati* (kardinalligi) deb aytamiz. $S$ ning quvvati $|S|$ bilan belgilanadi.
>


**Eslatma:** *Quvvat* (kardinallik) atamasi chekli to’plamning o’lchami sifatida *kardinal son* atamasining umumiy qo’llanilishidan kelib chiqqan.

<a id="M08-L-EX-8.1-10"></a>
**MISOL 10**

$A$ to’plam $10$ dan kichik toq musbat butun sonlar to’plami bo’lsin. U holda $|A| = 5$.

---

<a id="M08-L-EX-8.1-11"></a>
**MISOL 11**

$S$ ingliz alifbosidagi harflar to’plami bo’lsin. U holda $|S| = 26$.

---

<a id="M08-L-EX-8.1-12"></a>
**MISOL 12**

Bo’sh to’plam elementlarga ega bo’lmaganligi sababli, undan $|\emptyset| = 0$ ekanligi kelib chiqadi.

---

Biz, shuningdek, chekli bo’lmagan to’plamlar bilan ham qiziqamiz.

<a id="M08-L-DEF-8.1-05"></a>
> **Ta'rif 5.**
>
> Agar to’plam chekli bo’lmasa, u *cheksiz* to’plam deb ataladi.
>


<a id="M08-L-EX-8.1-13"></a>
**MISOL 13**

Musbat butun sonlar to’plami cheksizdir.

---

Keyingi mavzularda quvvat tushunchasini cheksiz to’plamlarga ham tatbiq etamiz. Bu hayratlanarli natijalarga to’la murakkab mavzudir.

### 8.1.5 Daraja to’plami <a id="M08-L-8.1.5"></a>

Ko’plab masalalarda to’plamning barcha qismto’plamlarini ko’rib chiqishga to’g’ri keladi. Masalan, $S$ to’plam elementlarining biror xossaga ega bo’lgan barcha kombinatsiyalarini tekshirish uchun $S$ ning barcha qismto’plamlarini qarab chiqamiz. Bu tushunchani ifodalash uchun maxsus belgilash kiritamiz.

<a id="M08-L-DEF-8.1-06"></a>
> **Ta'rif 6.**
>
> $S$ to’plam berilgan bo’lsin. $S$ ning barcha qismto’plamlaridan iborat to’plam $S$ ning *daraja to’plami* (power set) deb ataladi va $\mathcal{P}(S)$ bilan belgilanadi.
>


<a id="M08-L-EX-8.1-14"></a>
**MISOL 14**

$\{0, 1, 2\}$ to’plamning daraja to’plami nimaga teng?

*****Yechim:***** $\mathcal{P}(\{0, 1, 2\})$ — $\{0, 1, 2\}$ ning barcha qismto’plamlari to’plami. Demak, $$\mathcal{P}(\{0, 1, 2\}) = \{\emptyset, \{0\}, \{1\}, \{2\}, \{0, 1\}, \{0, 2\}, \{1, 2\}, \{0, 1, 2\}\}.$$ E’tibor bering, bo’sh to’plam va to’plamning o’zi daraja to’plamining elementlari hisoblanadi.

---

<a id="M08-L-EX-8.1-15"></a>
**MISOL 15**

Bo’sh to’plamning daraja to’plami nimaga teng? $\{\emptyset\}$ to’plamning daraja to’plami-chi?

*****Yechim:***** Bo’sh to’plamning aynan bitta qismto’plami bor — uning o’zi. Shuning uchun $\mathcal{P}(\emptyset) = \{\emptyset\}$. $\{\emptyset\}$ to’plamning esa aynan ikkita qismto’plami bor: $\emptyset$ va $\{\emptyset\}$. Demak, $\mathcal{P}(\{\emptyset\}) = \{\emptyset, \{\emptyset\}\}$.

---

Agar to’plam $n$ ta elementga ega bo’lsa, uning daraja to’plami $2^n$ ta elementga ega bo’ladi: $$|S| = n \ \Longrightarrow\ |\mathcal{P}(S)| = 2^n.$$ Haqiqatan, har bir qismto’plam $S$ ning har bir elementi uchun ,,olinadi” yoki ,,olinmaydi” degan ikki tanlov bilan aniqlanadi, ya’ni jami $2 \cdot 2 \cdots 2 = 2^n$ ta imkoniyat. Bu faktni keyingi mavzularda bir necha usul bilan (jumladan, matematik induksiya yordamida — 7-mavzu) isbotlaymiz.

### 8.1.6 Dekart ko’paytmalari <a id="M08-L-8.1.6"></a>

Ko’pincha majmuadagi elementlarning tartibi muhim ahamiyatga ega. To’plamlar tartiblanmagan bo’lganligi sababli, tartiblangan majmualarni ifodalash uchun boshqa tuzilma kerak bo’ladi. Buni **tartiblangan $n$-liklar** ta’minlaydi.

<a id="M08-L-DEF-8.1-07"></a>
> **Ta'rif 7.**
>
> Tartiblangan $n$-lik $(a_1, a_2, \ldots, a_n)$ shunday tartiblangan majmuaki, uning birinchi elementi $a_1$, ikkinchi elementi $a_2$, $\ldots$ va $n$-elementi $a_n$ dan iborat.
>


Ikkita tartiblangan $n$-lik teng deyiladi, faqat va faqat qachonki ularning har bir mos keluvchi elementlar juftligi teng bo’lsa. Boshqacha qilib aytganda, $(a_1, a_2, \ldots, a_n) = (b_1, b_2, \ldots, b_n)$ bo’ladi faqat va faqat $i = 1, 2, \ldots, n$ uchun $a_i = b_i$ bo’lganda. Xususan, tartiblangan 2-liklar **tartiblangan juftliklar** deb ataladi. $(a, b)$ va $(c, d)$ tartiblangan juftliklar teng bo’ladi faqat va faqat $a = c$ va $b = d$ bo’lganda. E’tibor bering, $(a, b)$ va $(b, a)$ to $a = b$ bo’lmaguncha o’zaro teng emas.

Keyingi boblarda biz o’rganadigan ko’plab diskret tuzilmalar to’plamlarning **Dekart ko’paytmasi** (Rene Dekart sharafiga nomlangan) tushunchasiga asoslanadi. Biz avval ikkita to’plamning Dekart ko’paytmasiga ta’rif beramiz.

<a id="M08-L-DEF-8.1-08"></a>
> **Ta'rif 8.**
>
> $A$ va $B$ to’plamlar bo’lsin. $A$ va $B$ to’plamlarning *Dekart ko’paytmasi*, $A \times B$ kabi belgilanadi va $a \in A$ hamda $b \in B$ bo’lgan barcha $(a, b)$ tartiblangan juftliklar to’plamidir. Demak, $$A \times B = \{(a, b) \mid a \in A \wedge b \in B\}.$$
>


<a id="M08-L-EX-8.1-16"></a>
**MISOL 16**

$A$ universitetdagi barcha talabalar to’plamini, $B$ esa universitetda taklif etiladigan barcha kurslar to’plamini ifodalasin. $A \times B$ Dekart ko’paytmasi nima va undan qanday foydalanish mumkin?

*****Yechim:***** $A \times B$ Dekart ko’paytmasi $(a, b)$ ko’rinishidagi barcha tartiblangan juftliklardan iborat, bu yerda $a$ – universitet talabasi va $b$ – universitetda taklif qilingan kurs. $A \times B$ to’plamidan foydalanish usullaridan biri universitetdagi kurslarga talabalarning barcha mumkin bo’lgan ro’yxatdan o’tishlarini ifodalashdir. Bundan tashqari, shuni ta’kidlash kerakki, $A \times B$ ning har bir qismto’plami talabalarning bitta mumkin bo’lgan umumiy ro’yxatdan o’tish konfiguratsiyasini ifodalaydi va $\mathcal{P}(A \times B)$ barcha mumkin bo’lgan ro’yxatdan o’tish konfiguratsiyalarini ifodalaydi.

---

<a id="M08-L-EX-8.1-17"></a>
**MISOL 17**

$A = \{1, 2\}$ va $B = \{a, b, c\}$ bo’lsa, ularning Dekart ko’paytmasi nimaga teng?

*****Yechim:***** $A \times B$ Dekart ko’paytmasi quyidagicha: $$A \times B = \{(1, a), (1, b), (1, c), (2, a), (2, b), (2, c)\}.$$

---

Shuni ta’kidlash kerakki, $A = \emptyset$ yoki $B = \emptyset$ (bu holda $A \times B = \emptyset$ bo’ladi) yoki $A = B$ bo’lmaguncha, $A \times B$ va $B \times A$ Dekart ko’paytmalari o’zaro teng emas (31 va 38-mashqlarga qarang). Bu holat 18-misolda o’z isbotini topgan.

<a id="M08-L-EX-8.1-18"></a>
**MISOL 18**

$A$ va $B$ to’plamlar 17-misoldagi kabi bo’lganda, $B \times A$ Dekart ko’paytmasi $A \times B$ Dekart ko’paytmasiga teng emasligini ko’rsating.

*****Yechim:***** $B \times A$ Dekart ko’paytmasi quyidagicha: $$B \times A = \{(a, 1), (a, 2), (b, 1), (b, 2), (c, 1), (c, 2)\}.$$

Bu 17-misolda topilgan $A \times B$ natijasiga teng emas.

---

**RENE DEKART (1596–1650)**

Rene Dekart Fransiyaning Tur shahri yaqinidagi dvoryan oilasida tug’ilgan. Uning sog’lig’i yoshligida zaif bo’lganligi sababli, otasi uning rasmiy ta’limini kechiktirgan va u 8 yoshida La Fleshdagi iyezuitlar kollejiga o’qishga kirgan. Maktab rektori uni yoqtirib qolgan va unga zaif sog’lig’i tufayli ertalablari yotoqda qolishiga ruxsat bergan. O’sha paytdan boshlab Dekart ertalablarni o’ylash uchun eng mahsuldor vaqt deb hisoblagan.

Dekart 1612 yilda maktabni tark etib, matematika o’rganish uchun Parijga ko’chib o’tdi. 1616 yilda Puatye universitetida huquqshunoslik darajasini oldi. 18 yoshida o’qishdan zerikib, dunyoni ko’rishga qaror qildi. U Parijga qaytib, muvaffaqiyatli qimorbozga aylandi. Ammo bu hayotdan tezda charchab, o’zini matematikaga bag’ishlash uchun Sen-Jermen chekkasiga ko’chib o’tdi. Qimorboz do’stlari uni topib olgach, u harbiy xizmatga kirish orqali Fransiyani tark etishga qaror qildi. Ammo u hech qachon janglarda qatnashmadi. Harbiy qarorgohning isitiladigan xonasida sovuqdan saqlanayotgan bir kuni u kelajakda matematik va faylasuf bo’lishini ko’rsatuvchi bir nechta isitma aralash tushlar ko’rdi.

Harbiy xizmatni tugatgach, u butun Yevropa bo’ylab sayohat qildi. So’ngra u asosan Gollandiyada yashadi va u yerda o’zining eng muhim ishlarini amalga oshirdi. Bu davrda u ko’plab kitoblarni, jumladan, analitik geometriyaga qo’shgan hissasini o’z ichiga olgan *Discours* asarini yozdi va bu uning mashhurligini ta’minladi. Shuningdek, u falsafaga ham ulkan hissa qo’shgan.

1649 yilda Dekart Shvetsiya qirolichasi Kristina tomonidan falsafadan dars berish uchun Shvetsiyaga taklif qilindi. Garchi u "qoyalar va muzlar orasidagi ayiqlar mamlakati" deb atagan bu joyga borishni istamasa-da, oxir-oqibat taklifni qabul qildi va Shvetsiyaga ko’chib o’tdi. Afsuski, 1649–1650 yillar qishi o’ta qattiq keldi. Dekart pnevmoniyaga chalinib, fevral o’rtalarida vafot etdi.

Ikkita to’plamdan ko’p bo’lgan to’plamlarning Dekart ko’paytmasini ham ta’riflash mumkin.

<a id="M08-L-DEF-8.1-09"></a>
> **Ta'rif 9.**
>
> $A_1, A_2, \ldots, A_n$ to’plamlarning *Dekart ko’paytmasi*, $A_1 \times A_2 \times \cdots \times A_n$ kabi belgilanadi va har bir $i = 1, 2, \ldots, n$ uchun $a_i \in A_i$ bo’lgan barcha $(a_1, a_2, \ldots, a_n)$ tartiblangan $n$-liklar to’plamidir. Boshqacha qilib aytganda, $$A_1 \times \cdots \times A_n = \{(a_1, \ldots, a_n) \mid a_i \in A_i,\ i = 1, \ldots, n\}.$$
>


<a id="M08-L-EX-8.1-19"></a>
**MISOL 19**

$A = \{0, 1\}, B = \{1, 2\}$ va $C = \{0, 1, 2\}$ bo’lsa, $A \times B \times C$ Dekart ko’paytmasi nimaga teng?

*****Yechim:***** $A \times B \times C$ Dekart ko’paytmasi barcha $(a, b, c)$ tartiblangan uchliklardan iborat, bu yerda $a \in A, b \in B$ va $c \in C$. Shuning uchun, $$\begin{aligned}
A \times B \times C = \{&(0, 1, 0), (0, 1, 1), (0, 1, 2), (0, 2, 0), (0, 2, 1), (0, 2, 2), \\
&(1, 1, 0), (1, 1, 1), (1, 1, 2), (1, 2, 0), (1, 2, 1), (1, 2, 2)\}.
\end{aligned}$$

---

**Eslatma:** E’tibor bering, qachonki $A, B$ va $C$ to’plamlar bo’lsa, $(A \times B) \times C$ to’plami $A \times B \times C$ bilan bir xil emas (39-mashqqa qarang).

Biz $A$ to’plamning o’z-o’zi bilan Dekart ko’paytmasi $A \times A$ ni ifodalash uchun $A^2$ belgilashidan foydalanamiz. Xuddi shunday, $A^3 = A \times A \times A$, $A^4 = A \times A \times A \times A$ va hokazo. Umumiy holatda, $$A^n = \{(a_1, a_2, \ldots, a_n) \mid i = 1, 2, \ldots, n \text{ uchun } a_i \in A\}.$$

<a id="M08-L-EX-8.1-20"></a>
**MISOL 20**

Faraz qilaylik, $A = \{1, 2\}$. Bundan kelib chiqadiki, $A^2 = \{(1, 1), (1, 2), (2, 1), (2, 2)\}$ va $$\begin{aligned}
 A^3 = \{&(1, 1, 1), (1, 1, 2), (1, 2, 1), (1, 2, 2),\\ &(2, 1, 1), (2, 1, 2), (2, 2, 1), (2, 2, 2)\}. 
\end{aligned}$$.

---

$A \times B$ Dekart ko’paytmasining $R$ qismto’plami $A$ to’plamdan $B$ to’plamga **munosabat** deb ataladi. $R$ ning elementlari tartiblangan juftliklar bo’lib, ularning birinchi elementi $A$ ga, ikkinchisi esa $B$ ga tegishli bo’ladi. Masalan, $R = \{(a, 0), (a, 1), (a, 3), (b, 1), (b, 2), (c, 0), (c, 3)\}$ to’plami $\{a, b, c\}$ to’plamdan $\{0, 1, 2, 3\}$ to’plamga munosabat bo’ladi va u, shuningdek, $\{a, b, c, d, e\}$ to’plamdan $\{0, 1, 3, 4\}$ to’plamga ham munosabatdir. (Bu shuni ko’rsatadiki, munosabat $A$ ning har bir $x$ elementi uchun $(x, y)$ juftlikni o’z ichiga olishi shart emas). $A$ to’plamdan o’z-o’ziga bo’lgan munosabat $A$ dagi munosabat deb ataladi.

<a id="M08-L-EX-8.1-21"></a>
**MISOL 21**

$\{0, 1, 2, 3\}$ to’plamida, agar $a \leq b$ bo’lganda $(a, b)$ ni o’z ichiga oluvchi "kichik yoki teng" munosabatidagi tartiblangan juftliklar qaysilar?

*****Yechim:***** $(a, b)$ tartiblangan juftlik $R$ ga tegishli bo’ladi, faqat va faqat qachonki $a$ va $b$ lar $\{0, 1, 2, 3\}$ ga tegishli bo’lsa va $a \leq b$ bo’lsa. Natijada, $R = \{(0, 0), (0, 1), (0, 2), (0, 3), (1, 1), (1, 2), (1, 3), (2, 2), (2, 3), (3, 3)\}$.

---

Munosabatlar va ularning xossalarini keyingi mavzularda batafsil o’rganamiz.

### 8.1.7 Kvantorlar bilan to’plam belgilaridan foydalanish <a id="M08-L-8.1.7"></a>

Ba’zida biz ma’lum bir belgilashdan foydalanib, kvantorli ifodaning aniqlanish sohasini ochiqchasiga cheklaymiz. Masalan, $\forall x \in S (P(x))$ belgilash $P(x)$ ning $S$ to’plamdagi barcha elementlar bo’yicha umumiylik kvantorini anglatadi. Boshqacha qilib aytganda, $\forall x \in S (P(x))$ bu $\forall x (x \in S \rightarrow P(x))$ ning qisqartirilgan shaklidir. Xuddi shunday, $\exists x \in S (P(x))$ belgilash $P(x)$ ning $S$ dagi barcha elementlar bo’yicha mavjudlik kvantorini bildiradi. Ya’ni, $\exists x \in S (P(x))$ bu $\exists x (x \in S \wedge P(x))$ ning qisqartmasidir.

<a id="M08-L-EX-8.1-22"></a>
**MISOL 22**

$\forall x \in \mathbf{R} (x^2 \geq 0)$ va $\exists x \in \mathbf{Z} (x^2 = 1)$ ifodalari nimani anglatadi?

*****Yechim:***** $\forall x \in \mathbf{R} (x^2 \geq 0)$ ifodasi har qanday haqiqiy $x$ son uchun $x^2 \geq 0$ ekanligini ta’kidlaydi. Bu ifodani "Har qanday haqiqiy sonning kvadrati manfiy emas" deb ifodalash mumkin. Bu rost mulohazadir.

$\exists x \in \mathbf{Z} (x^2 = 1)$ ifodasi shunday bir butun $x$ son mavjudki, uning uchun $x^2 = 1$ o’rinli bo’lishini bildiradi. Bu ifodani "Kvadrati 1 ga teng bo’lgan butun son mavjud" deb o’qish mumkin. Bu ham rost mulohazadir, chunki $x = 1$ shunday butun sondir (shuningdek, $-1$ ham).

---

### 8.1.8 Rostlik to’plamlari va kvantorlar <a id="M08-L-8.1.8"></a>

Endi biz to’plamlar nazariyasi va predikatlar mantiqiga oid tushunchalarni bir-biriga bog’laymiz. Berilgan $P$ predikat va $D$ aniqlanish sohasi uchun $P$ ning **rostlik to’plami** deb, $D$ dagi $P(x)$ rost bo’ladigan barcha $x$ elementlar to’plamiga aytiladi. $P(x)$ ning rostlik to’plami $\{x \in D \mid P(x)\}$ orqali belgilanadi.

<a id="M08-L-EX-8.1-23"></a>
**MISOL 23**

Aniqlanish sohasi butun sonlar to’plami bo’lgan, $P(x)$ bu "$|x| = 1$", $Q(x)$ bu "$x^2 = 2$" va $R(x)$ bu "$|x| = x$" bo’lganda, $P(x)$, $Q(x)$ va $R(x)$ predikatlarining rostlik to’plamlari nimalardan iborat?

*****Yechim:***** $P$ ning rostlik to’plami bo’lgan $\{x \in \mathbf{Z} \mid |x| = 1\}$ to’plam, moduli 1 ga teng bo’lgan butun sonlar to’plamidir. $|x| = 1$ o’rinli bo’ladi faqat va faqat qachonki $x = 1$ yoki $x = -1$ bo’lsa va boshqa hech qanday butun $x$ sonlar uchun o’rinli emas, bundan ko’rinadiki $P$ ning rostlik to’plami $\{-1, 1\}$ to’plamdir.

$Q$ ning rostlik to’plami bo’lgan $\{x \in \mathbf{Z} \mid x^2 = 2\}$ to’plam, kvadrati 2 ga teng bo’lgan butun sonlar to’plamidir. Bu bo’sh to’plamdir, chunki kvadrati 2 ga teng bo’lgan hech qanday butun $x$ soni mavjud emas.

$R$ ning rostlik to’plami bo’lgan $\{x \in \mathbf{Z} \mid |x| = x\}$ to’plam, moduli o’ziga teng bo’lgan butun sonlar to’plamidir. $|x| = x$ o’rinli bo’ladi faqat va faqat qachonki $x \geq 0$ bo’lsa, bundan kelib chiqadiki, $R$ ning rostlik to’plami bu manfiy bo’lmagan butun sonlar to’plami $\mathbf{N}$ dir.

---

Shunga e’tibor beringki, $\forall x P(x)$ ifoda $U$ aniqlanish sohasida rost bo’ladi faqat va faqat qachonki $P$ ning rostlik to’plami $U$ to’plamning o’zi bo’lsa. Xuddi shunday, $\exists x P(x)$ ifoda $U$ aniqlanish sohasida rost bo’ladi faqat va faqat qachonki $P$ ning rostlik to’plami bo’sh to’plam bo’lmasa.

<a id="M08-L-EX-8.1-24"></a>
**MISOL 24**

$P(x, y)$ predikati "$x^2 = y$" bo’lsin. Agar aniqlanish sohasi barcha butun sonlar to’plami bo’lsa, $P(x, y)$ ning rostlik to’plami nima?

*****Yechim:***** $P(x, y)$ ning rostlik to’plami barcha butun sonlardan iborat bo’lgan shunday $(x, y)$ juftliklar to’plamiki, bunda $x^2 = y$ o’rinli bo’ladi. Ushbu rostlik to’plamini quyidagicha yozishimiz mumkin: $$\{(x, y) \in \mathbf{Z} \times \mathbf{Z} \mid x^2 = y\}.$$ Ushbu to’plam shunday juftliklardan iborat: $(0, 0), (1, 1), (-1, 1), (2, 4), (-2, 4)$ va hokazo.

---

### 8.1.9 Mashqlar <a id="M08-L-8.1.9"></a>

1.  Quyidagi har bir to’plamning elementlarini sanab o’ting.

    1.  $\{x \mid x \text{ haqiqiy son va } x^2 = 1\}$

    2.  $\{x \mid x \text{ } 12 \text{ dan kichik musbat butun son}\}$

    3.  $\{x \mid x \text{ biror butun sonning kvadrati va } x < 100\}$

    4.  $\{x \mid x \text{ butun son va } x^2 = 2\}$

2.  To’plam quruvchi (set builder) usulidan foydalanib quyidagi har bir to’plamni ifodalang.

    1.  $\{0, 3, 6, 9, 12\}$

    2.  $\{-3, -2, -1, 0, 1, 2, 3\}$

    3.  $\{m, n, o, p\}$

3.  Quyidagi to’plamlar juftliklarining har biri uchun birinchi to’plam ikkinchisining qismto’plami ekanligini, ikkinchi to’plam birinchisining qismto’plami ekanligini yoki hech biri boshqasining qismto’plami emasligini aniqlang.

    1.  Nyu-Yorkdan Nyu-Dehliga uchadigan aviareyslar to’plami; Nyu-Yorkdan Nyu-Dehliga to’xtovsiz uchadigan aviareyslar to’plami.

    2.  Ingliz tilida so’zlashadigan odamlar to’plami; xitoy tilida so’zlashadigan odamlar to’plami.

    3.  Uchar olmaxonlar to’plami; ucha oladigan tirik mavjudotlar to’plami.

4.  Quyidagi to’plamlar juftliklarining har biri uchun birinchi to’plam ikkinchisining qismto’plami ekanligini, ikkinchi to’plam birinchisining qismto’plami ekanligini yoki hech biri boshqasining qismto’plami emasligini aniqlang.

    1.  Ingliz tilida so’zlashadigan odamlar to’plami; ingliz tilida avstraliya aksentida so’zlashadigan odamlar to’plami.

    2.  Mevalar to’plami; sitrus mevalar to’plami.

    3.  Diskret matematikani o’rganayotgan talabalar to’plami; ma’lumotlar tuzilmalarini o’rganayotgan talabalar to’plami.

5.  Quyidagi to’plamlar juftliklari o’zaro teng ekanligini aniqlang.

    1.  $\{1, 3, 3, 3, 5, 5, 5, 5, 5\}$ va $\{5, 3, 1\}$

    2.  $\{\{1\}\}$ va $\{1, \{1\}\}$

    3.  $\emptyset$ va $\{\emptyset\}$

6.  Faraz qilaylik, $A = \{2, 4, 6\}$, $B = \{2, 6\}$, $C = \{4, 6\}$ va $D = \{4, 6, 8\}$. Ushbu to’plamlarning qaysilari boshqalarining qismto’plami ekanligini aniqlang.

7.  Quyidagi to’plamlarning har biri uchun $2$ soni ushbu to’plamning elementi ekanligini aniqlang.

    1.  $\{x \in \mathbf{R} \mid x \text{ bu } 1 \text{ dan katta butun son}\}$

    2.  $\{x \in \mathbf{R} \mid x \text{ biror butun sonning kvadrati}\}$

    3.  $\{2, \{2\}\}$

    4.  $\{\{2\}, \{\{2\}\}\}$

    5.  $\{\{2\}, \{2, \{2\}\}\}$

    6.  $\{\{\{2\}\}\}$

8.  7-mashqdagi har bir to’plam uchun $\{2\}$ to’plami uning elementi ekanligini aniqlang.

9.  Quyidagi tasdiqlarning har biri rost yoki yolg’on ekanligini aniqlang.

    1.  $0 \in \emptyset$

    2.  $\emptyset \in \{0\}$

    3.  $\{0\} \subset \emptyset$

    4.  $\emptyset \subset \{0\}$

    5.  $\{0\} \in \{0\}$

    6.  $\{0\} \subset \{0\}$

    7.  $\{\emptyset\} \subseteq \{\emptyset\}$

10. Quyidagi tasdiqlar rost yoki yolg’on ekanligini aniqlang.

    1.  $\emptyset \in \{\emptyset\}$

    2.  $\emptyset \in \{\emptyset, \{\emptyset\}\}$

    3.  $\{\emptyset\} \in \{\emptyset\}$

    4.  $\{\emptyset\} \in \{\{\emptyset\}\}$

    5.  $\{\emptyset\} \subset \{\emptyset, \{\emptyset\}\}$

    6.  $\{\{\emptyset\}\} \subset \{\emptyset, \{\emptyset\}\}$

    7.  $\{\{\emptyset\}\} \subset \{\{\emptyset\}, \{\emptyset\}\}$

11. Quyidagi tasdiqlarning har biri rost yoki yolg’on ekanligini aniqlang.

    1.  $x \in \{x\}$

    2.  $\{x\} \subseteq \{x\}$

    3.  $\{x\} \in \{x\}$

    4.  $\{x\} \in \{\{x\}\}$

    5.  $\emptyset \subseteq \{x\}$

    6.  $\emptyset \in \{x\}$

12. 10 dan oshmaydigan barcha musbat butun sonlar to’plamidagi toq butun sonlar qismto’plamini tasvirlash uchun Venn diagrammasidan foydalaning.

13. Yilning barcha oylari to’plamida nomida "R" harfi qatnashmagan oylar to’plamini tasvirlash uchun Venn diagrammasidan foydalaning.

14. $A \subseteq B$ va $B \subseteq C$ munosabatlarni tasvirlash uchun Venn diagrammasidan foydalaning.

15. $A \subset B$ va $B \subset C$ munosabatlarni tasvirlash uchun Venn diagrammasidan foydalaning.

16. $A \subset B$ va $A \subset C$ munosabatlarni tasvirlash uchun Venn diagrammasidan foydalaning.

17. Faraz qilaylik, $A, B$ va $C$ to’plamlar uchun $A \subseteq B$ va $B \subseteq C$ o’rinli. $A \subseteq C$ ekanligini ko’rsating.

18. shunday ikkita $A$ va $B$ to’plamlarni topingki, ular uchun $A \in B$ va $A \subseteq B$ o’rinli bo’lsin.

19. Quyidagi har bir to’plamning quvvatini toping:

    1.  $\{a\}$

    2.  $\{\{a\}\}$

    3.  $\{a, \{a\}\}$

    4.  $\{a, \{a\}, \{a, \{a\}\}\}$

20. Quyidagi har bir to’plamning quvvatini toping:

    1.  $\emptyset$

    2.  $\{\emptyset\}$

    3.  $\{\emptyset, \{\emptyset\}\}$

    4.  $\{\emptyset, \{\emptyset\}, \{\emptyset, \{\emptyset\}\}\}$

21. Quyidagi har bir to’plamning daraja to’plamini (power set) toping, bunda $a$ va $b$ o’zaro turli elementlardir.

    1.  $\{a\}$

    2.  $\{a, b\}$

    3.  $\{\emptyset, \{\emptyset\}\}$

22. Agar $A$ va $B$ to’plamlar bir xil daraja to’plamiga ega bo’lsa, ularni o’zaro teng, ya’ni $A = B$ deb xulosa qila olasizmi?

23. Quyidagi har bir to’plam nechta elementga ega (bu yerda $a$ va $b$ o’zaro turli elementlardir)?

    1.  $\mathcal{P}(\{a, b, \{a, b\}\})$

    2.  $\mathcal{P}(\{\emptyset, a, \{a\}, \{\{a\}\}\})$

    3.  $\mathcal{P}(\mathcal{P}(\emptyset))$

24. Quyidagi to’plamlarning har biri qandaydir to’plamning daraja to’plami ekanligini aniqlang (bu yerda $a$ va $b$ o’zaro turli elementlar).

    1.  $\emptyset$

    2.  $\{\emptyset, \{a\}\}$

    3.  $\{\emptyset, \{a\}, \{\emptyset, a\}\}$

    4.  $\{\emptyset, \{a\}, \{b\}, \{a, b\}\}$

25. $\mathcal{P}(A) \subseteq \mathcal{P}(B)$ o’rinli bo’lishi faqat va faqat $A \subseteq B$ bo’lganda to’g’ri ekanligini isbotlang.

26. Agar $A \subseteq C$ va $B \subseteq D$ bo’lsa, u holda $A \times B \subseteq C \times D$ bo’lishini ko’rsating.

27. Faraz qilaylik, $A = \{a, b, c, d\}$ va $B = \{y, z\}$. Quyidagilarni toping:

    1.  $A \times B$

    2.  $B \times A$

28. Universitetning matematika bo’limi tomonidan taklif etiladigan kurslar to’plami $A$ va ushbu universitetdagi matematika professorlari to’plami $B$ bo’lsa, $A \times B$ Dekart ko’paytmasi nimani ifodalaydi? Ushbu Dekart ko’paytmasidan qanday foydalanish mumkinligiga misol keltiring.

29. Barcha aviakompaniyalar to’plami $A$ hamda Qo’shma Shtatlardagi barcha shaharlar to’plami $B$ va $C$ bo’lsa, $A \times B \times C$ Dekart ko’paytmasi nima bo’ladi? Ushbu Dekart ko’paytmasidan qanday foydalanish mumkinligiga misol keltiring.

30. Faraz qilaylik, $A$ va $B$ to’plamlar uchun $A \times B = \emptyset$. Bundan qanday xulosa qilish mumkin?

31. $A$ qandaydir to’plam bo’lsin. $\emptyset \times A = A \times \emptyset = \emptyset$ ekanligini ko’rsating.

32. Faraz qilaylik, $A = \{a, b, c\}$, $B = \{x, y\}$ va $C = \{0, 1\}$. Quyidagilarni toping:

    1.  $A \times B \times C$

    2.  $C \times B \times A$

    3.  $C \times A \times B$

    4.  $B \times B \times B$

33. Agar quyidagicha berilgan bo’lsa $A^2$ ni toping:

    1.  $A = \{0, 1, 3\}$

    2.  $A = \{1, 2, a, b\}$

34. Agar quyidagicha berilgan bo’lsa $A^3$ ni toping:

    1.  $A = \{a\}$

    2.  $A = \{0, a\}$

35. Agar $A$ to’plam $m$ ta elementga va $B$ to’plam $n$ ta elementga ega bo’lsa, $A \times B$ nechta turli elementga ega bo’ladi?

36. Agar $A$ to’plam $m$ ta, $B$ to’plam $n$ ta va $C$ to’plam $p$ ta elementga ega bo’lsa, $A \times B \times C$ nechta turli elementga ega bo’ladi?

37. $A$ to’plam $m$ ta elementga ega va $n$ musbat butun son bo’lganda $A^n$ nechta turli elementga ega bo’ladi?

38. $A$ va $B$ bo’sh bo’lmagan to’plamlar bo’lganda, to $A = B$ bo’lmagunicha $A \times B \neq B \times A$ ekanligini ko’rsating.

39. $A \times B \times C$ va $(A \times B) \times C$ nima uchun bir xil emasligini tushuntiring.

40. $(A \times B) \times (C \times D)$ va $A \times (B \times C) \times D$ nima uchun bir xil emasligini tushuntiring.

41. Quyidagi kvantorli ifodalarning har birini o’zbek tiliga tarjima qiling va uning rost yoki yolg’onligini aniqlang.

    1.  $\forall x \in \mathbf{R} (x^2 \neq -1)$

    2.  $\exists x \in \mathbf{Z} (x^2 = 2)$

    3.  $\forall x \in \mathbf{Z} (x > 0 \vee x < 0)$

    4.  $\exists x \in \mathbf{R} (x^2 = x)$

42. Quyidagi kvantorli ifodalarning har birini o’zbek tiliga tarjima qiling va uning rost yoki yolg’onligini aniqlang.

    1.  $\exists x \in \mathbf{R} (x^3 = -1)$

    2.  $\exists x \in \mathbf{Z} (x + 1 > x)$

    3.  $\forall x \in \mathbf{Z} (x - 1 \in \mathbf{Z})$

    4.  $\forall x \in \mathbf{Z} (x^2 \in \mathbf{Z})$

43. Aniqlanish sohasi butun sonlar to’plami bo’lganda quyidagi har bir predikatning rostlik to’plamini toping.

    1.  $P(x): x^3 \ge 1$

    2.  $P(x): x^2 = 2$

    3.  $P(x): x < x^2$

44. Aniqlanish sohasi butun sonlar to’plami bo’lganda quyidagi har bir predikatning rostlik to’plamini toping.

    1.  $P(x): x^2 < 3$

    2.  $P(x): x^2 > x$

    3.  $P(x): 2x + 1 = 0$

45. **(\*) Rassel paradoksi**. $S$ o’zining elementi bo’lmagan barcha to’plamlar to’plami bo’lsin. Ya’ni, $S = \{A \mid A \notin A\}$.

    1.  Agar $S \in S$ bo’lsa, u holda $S \notin S$ ekanligini ko’rsating.

    2.  Agar $S \notin S$ bo’lsa, u holda $S \in S$ ekanligini ko’rsating.

46. (\*) 45-mashqdagi paradoks barcha obyektlar to’plami $U$ ni kiritish va barcha to’plamlarni ushbu universal to’plamning qismto’plamlari sifatida qarash orqali qanday chetlab o’tilishini tushuntiring. Shunda $S = \{A \in U \mid A \notin A\}$.

## 8.2-§. To’plamlar ustida amallar <a id="M08-L-8.2"></a>

### 8.2.1 Kirish <a id="M08-L-8.2.1"></a>

Ikki yoki undan ortiq to’plamlar ko’plab turli yo’llar bilan birlashtirilishi mumkin. Masalan, universitetingizdagi matematika yo’nalishi talabalari to’plami va kompyuter fanlari yo’nalishi talabalari to’plamidan boshlab, matematika yoki kompyuter fanlari (yoki ikkalasi) bo’yicha o’qiydigan talabalar to’plamini, ikkala yo’nalishda ham o’qiydigan talabalar to’plamini, matematika bo’yicha o’qiydigan, lekin kompyuter fanlari bo’yicha o’qimaydigan talabalar to’plamini va hokazo to’plamlarni tuzish mumkin.

<a id="M08-L-DEF-8.2-01"></a>
> **Ta'rif 1.**
>
> $A$ va $B$ to’plamlar bo’lsin. $A$ va $B$ to’plamlarning *birlashmasi*, $A \cup B$ kabi belgilanadi, bu $A$ da yoki $B$ da, yoki har ikkalasida mavjud bo’lgan elementlarni o’z ichiga olgan to’plamdir.
>


$x$ element $A$ va $B$ to’plamlar birlashmasiga tegishli bo’ladi, faqat va faqat agar $x$ element $A$ ga tegishli bo’lsa yoki $x$ element $B$ ga tegishli bo’lsa. Bu bizga quyidagini bildiradi: $$A \cup B = \{x \mid x \in A \lor x \in B\}.$$

8.2.1-rasmdagi Venn diagrammasi $A$ va $B$ to’plamlar birlashmasini ifodalaydi.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M08-L-FIG-8.2.1"></a>
*Rasm 8.2.1: <span class="math inline"><em>A</em> ∪ <em>B</em></span> to’plamlar birlashmasi.*
</p>
</figure>

<a id="M08-L-EX-8.2-01"></a>
**MISOL 1**

$\{1, 3, 5\}$ va $\{1, 2, 3\}$ to’plamlarning birlashmasi $\{1, 2, 3, 5\}$ to’plamdir; ya’ni, $\{1, 3, 5\} \cup \{1, 2, 3\} = \{1, 2, 3, 5\}$.

---

<a id="M08-L-EX-8.2-02"></a>
**MISOL 2**

Maktabingizdagi barcha kompyuter fanlari yo’nalishi talabalari to’plami va barcha matematika yo’nalishi talabalari to’plamining birlashmasi maktabingizdagi matematika yoki kompyuter fanlari (yoki har ikkisi) bo’yicha tahsil olayotgan talabalar to’plamidir.

---

<a id="M08-L-DEF-8.2-02"></a>
> **Ta'rif 2.**
>
> $A$ va $B$ to’plamlar bo’lsin. $A$ va $B$ to’plamlarning *kesishmasi*, $A \cap B$ kabi belgilanadi, bu ham $A$, ham $B$ da mavjud bo’lgan elementlarni o’z ichiga olgan to’plamdir.
>


$x$ element $A$ va $B$ to’plamlar kesishmasiga tegishli bo’ladi, faqat va faqat agar $x$ element $A$ ga va $x$ element $B$ ga tegishli bo’lsa (8.2.2-rasm). $$A \cap B = \{x \mid x \in A \land x \in B\}.$$

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M08-L-FIG-8.2.2"></a>
*Rasm 8.2.2: <span class="math inline"><em>A</em> ∩ <em>B</em></span> to’plamlar kesishmasi.*
</p>
</figure>

<a id="M08-L-EX-8.2-03"></a>
**MISOL 3**

$\{1, 3, 5\}$ va $\{1, 2, 3\}$ to’plamlarning kesishmasi $\{1, 3\}$ to’plamdir; ya’ni, $\{1, 3, 5\} \cap \{1, 2, 3\} = \{1, 3\}$.

---

<a id="M08-L-EX-8.2-04"></a>
**MISOL 4**

Maktabingizdagi barcha kompyuter fanlari yo’nalishi talabalari to’plami va barcha matematika yo’nalishi talabalari to’plamining kesishmasi — ham matematika, ham kompyuter fanlari bo’yicha o’qiydigan talabalar to’plamidir.

---

<a id="M08-L-DEF-8.2-03"></a>
> **Ta'rif 3.**
>
> Agar ikki to’plamning kesishmasi bo’sh to’plam bo’lsa, ular *dizyunkt* (o’zaro kesishmaydigan) to’plamlar deyiladi.
>


<a id="M08-L-EX-8.2-05"></a>
**MISOL 5**

$A = \{1, 3, 5, 7, 9\}$ va $B = \{2, 4, 6, 8, 10\}$ bo’lsin. $A \cap B = \emptyset$ bo’lgani uchun, $A$ va $B$ dizyunkt to’plamlardir.

---

Biz ko’pincha ikkita chekli $A$ va $B$ to’plamlar birlashmasining kardinalini (elementlar sonini) topishga qiziqamiz. Shuni e’tiborga olingki, $|A| + |B|$ yig’indi $A$ da bo’lib, $B$ da bo’lmagan elementlarni va aksincha, aynan bir marta, ham $A$, ham $B$ da mavjud bo’lgan har bir elementni esa aynan ikki marta sanaydi. Shunday qilib: $$|A \cup B| = |A| + |B| - |A \cap B|.$$

Ushbu natijani ixtiyoriy sondagi to’plamlar birlashmasi uchun umumlashtirish **kiritish-chiqarish (inkluziya-ekskluziya) prinsipi** deb ataladi.

<a id="M08-L-DEF-8.2-04"></a>
> **Ta'rif 4.**
>
> $A$ va $B$ to’plamlar bo’lsin. $A$ va $B$ ning *ayirmasi*, $A - B$ kabi belgilanadi, bu $A$ ga tegishli bo’lgan, lekin $B$ ga tegishli bo’lmagan elementlarni o’z ichiga olgan to’plamdir. $A$ va $B$ ning ayirmasi, shuningdek, *$B$ ning $A$ ga nisbatan to’ldiruvchisi* deb ham ataladi.
>


**Eslatma:** $A$ va $B$ to’plamlar ayirmasi ba’zan $A \setminus B$ ko’rinishida ham belgilanadi (8.2.3-rasm). $$A - B = \{x \mid x \in A \land x \notin B\}.$$

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M08-L-FIG-8.2.3"></a>
*Rasm 8.2.3: <span class="math inline"><em>A</em> − <em>B</em></span> to’plamlar ayirmasi.*
</p>
</figure>

<a id="M08-L-EX-8.2-06"></a>
**MISOL 6**

$\{1, 3, 5\}$ va $\{1, 2, 3\}$ to’plamlarning ayirmasi $\{5\}$ to’plamdir; ya’ni, $\{1, 3, 5\} - \{1, 2, 3\} = \{5\}$. Bu $\{1, 2, 3\} - \{1, 3, 5\} = \{2\}$ dan farq qiladi.

---

<a id="M08-L-EX-8.2-07"></a>
**MISOL 7**

Maktabingizdagi kompyuter fanlari yo’nalishi talabalari to’plamidan matematika yo’nalishi talabalari to’plamining ayirmasi — matematika bo’yicha o’qimaydigan barcha kompyuter fanlari talabalari to’plamidir.

---

<a id="M08-L-DEF-8.2-05"></a>
> **Ta'rif 5.**
>
> $U$ universal to’plam bo’lsin. $A$ to’plamning *to’ldiruvchisi*, $\overline{A}$ kabi belgilanadi, bu $A$ ning $U$ ga nisbatan to’ldiruvchisidir. Shuning uchun $A$ to’plamning to’ldiruvchisi $U - A$ dir.
>


$$\overline{A} = \{x \in U \mid x \notin A\}\qquad(\text{8.2.4-rasm}).$$

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M08-L-FIG-8.2.4"></a>
*Rasm 8.2.4: <span class="math inline">$\overline{A}$</span> to’plam to’ldiruvchisi.*
</p>
</figure>

<a id="M08-L-EX-8.2-08"></a>
**MISOL 8**

$A = \{a, e, i, o, u\}$ (bu yerda universal to’plam ingliz alifbosi harflari to’plami). U holda $\overline{A} = \{b, c, d, f, g, h, j, k, l, m, n, p, q, r, s, t, v, w, x, y, z\}$.

---

<a id="M08-L-EX-8.2-09"></a>
**MISOL 9**

$A$ — $10$ dan katta musbat butun sonlar to’plami bo’lsin (universal to’plam — barcha musbat butun sonlar). U holda $\overline{A} = \{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$.

---

Shuni ham ko’rsatish mumkinki: $A - B = A \cap \overline{B}$.

### 8.2.2 To’plam ayniyatlari <a id="M08-L-8.2.2"></a>

8.2.1-jadvalda to’plamlar uchun eng muhim ayniyatlar keltirilgan. Ular mulohazalar mantiqidagi teng kuchliliklarga juda o’xshash: aslida ikkalasi ham Bul algebrasining xususiy hollaridir.

<a id="M08-L-TAB-8.2.1"></a>
*Jadval 8.2.1: To’plam ayniyatlari.*

| **Ayniyat**                                                                                                   | **Nomi**                                   |
|:--------------------------------------------------------------------------------------------------------------|:-------------------------------------------|
| $A \cap U = A$ $A \cup \emptyset = A$                                                                         | Ayniyat (identity) qonunlari               |
| $A \cup U = U$ $A \cap \emptyset = \emptyset$                                                                 | Ustunlik (domination) qonunlari            |
| $A \cup A = A$ $A \cap A = A$                                                                                 | Idempotentlik qonunlari                    |
| $\overline{(\overline{A})} = A$                                                                               | Ikki karra to’ldirish (involutsiya) qonuni |
| $A \cup B = B \cup A$ $A \cap B = B \cap A$                                                                   | Kommutativlik qonunlari                    |
| $A \cup (B \cup C) = (A \cup B) \cup C$ $A \cap (B \cap C) = (A \cap B) \cap C$                               | Assotsiativlik qonunlari                   |
| $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$             | Distributivlik qonunlari                   |
| $\overline{A \cap B} = \overline{A} \cup \overline{B}$ $\overline{A \cup B} = \overline{A} \cap \overline{B}$ | De Morgan qonunlari                        |
| $A \cup (A \cap B) = A$ $A \cap (A \cup B) = A$                                                               | Yutilish qonunlari                         |
| $A \cup \overline{A} = U$ $A \cap \overline{A} = \emptyset$                                                   | To’ldiruvchi qonunlari                     |

<a id="M08-L-EX-8.2-10"></a>
**MISOL 10**

$\overline{A \cap B} = \overline{A} \cup \overline{B}$ ekanligini isbotlang.

***Yechim:*** Biz $\overline{A \cap B}$ va $\overline{A} \cup \overline{B}$ to’plamlarning har biri ikkinchisining qism to’plami ekanligini ko’rsatib, ularning tengligini isbotlaymiz. Faraz qilaylik, $x \in \overline{A \cap B}$. To’ldiruvchi ta’rifiga ko’ra, $x \notin A \cap B$. Bu esa $\neg(x \in A \land x \in B)$ mulohazasi rostligini bildiradi. De Morgan mantiqiy qonunidan foydalanib, $\neg(x \in A) \lor \neg(x \in B)$ ni hosil qilamiz. Bu ta’rifga ko’ra $x \in \overline{A} \lor x \in \overline{B}$ ni beradi, demak $x \in \overline{A} \cup \overline{B}$. Demak $\overline{A \cap B} \subseteq \overline{A} \cup \overline{B}$. Teskari yo’nalishda: $x \in \overline{A} \cup \overline{B}$ bo’lsin. U holda $x \notin A$ yoki $x \notin B$, ya’ni $\neg(x \in A \land x \in B)$, demak $x \notin A \cap B$ va $x \in \overline{A \cap B}$. Shunday qilib, $\overline{A} \cup \overline{B} \subseteq \overline{A \cap B}$ va ikki to’plam teng.

<a id="M08-L-EX-8.2-11"></a>
**MISOL 11**

Birinchi De Morgan qonunini to’plam quruvchi notatsiyasi orqali isbotlang.

***Yechim:*** $$\begin{aligned}
\overline{A \cap B} &= \{x \mid x \notin A \cap B\} \\
&= \{x \mid \neg(x \in (A \cap B))\} \\
&= \{x \mid \neg(x \in A \land x \in B)\} \\
&= \{x \mid \neg(x \in A) \lor \neg(x \in B)\} \quad \text{(De Morgan)} \\
&= \{x \mid x \notin A \lor x \notin B\} \\
&= \{x \mid x \in \overline{A} \lor x \in \overline{B}\} \\
&= \overline{A} \cup \overline{B}
\end{aligned}$$

---

---

<a id="M08-L-EX-8.2-12"></a>
**MISOL 12**

Distributivlik qonuni $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ ekanligini isbotlang. ***Yechim:*** $x \in A \cap (B \cup C)$ bo’lsin. U holda $x \in A$ va $x \in B \cup C$, ya’ni $x \in B$ yoki $x \in C$. Agar $x \in B$ bo’lsa, $x \in A \cap B$; agar $x \in C$ bo’lsa, $x \in A \cap C$. Har ikki holda $x \in (A \cap B) \cup (A \cap C)$. Demak, $A \cap (B \cup C) \subseteq (A \cap B) \cup (A \cap C)$.

Teskarisi: $x \in (A \cap B) \cup (A \cap C)$ bo’lsin. U holda $x \in A \cap B$ yoki $x \in A \cap C$. Har ikki holda $x \in A$, shuningdek $x \in B$ yoki $x \in C$, ya’ni $x \in B \cup C$. Demak, $x \in A \cap (B \cup C)$. Ikki tomonlama qismto’plam munosabati tenglikni isbotlaydi.

---

To’plam ayniyatlarini **mansublik jadvallari** yordamida ham isbotlash mumkin. Elementning to’plamga tegishliligini bildirish uchun 1, tegishli emasligini bildirish uchun 0 ishlatiladi.

<a id="M08-L-EX-8.2-13"></a>
**MISOL 13**

Mansublik jadvalidan foydalanib $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ ni ko’rsating.

*****Yechim:***** Mansublik jadvali 8.2.2-jadvalda keltirilgan. $A \cap (B \cup C)$ va $(A \cap B) \cup (A \cap C)$ ustunlari barcha sakkiz qatorda bir xil, demak ayniyat o’rinli.

---

<a id="M08-L-TAB-8.2.2"></a>
*Jadval 8.2.2: Distributivlik xossasi uchun mansublik jadvali.*

| $A$ | $B$ | $C$ | $B\cup C$ | $A\cap(B\cup C)$ | $A\cap B$ | $A\cap C$ | $(A\cap B)\cup(A\cap C)$ |
|:---:|:---:|:---:|:---------:|:----------------:|:---------:|:---------:|:------------------------:|
|  1  |  1  |  1  |     1     |      **1**       |     1     |     1     |          **1**           |
|  1  |  1  |  0  |     1     |      **1**       |     1     |     0     |          **1**           |
|  1  |  0  |  1  |     1     |      **1**       |     0     |     1     |          **1**           |
|  1  |  0  |  0  |     0     |      **0**       |     0     |     0     |          **0**           |
|  0  |  1  |  1  |     1     |      **0**       |     0     |     0     |          **0**           |
|  0  |  1  |  0  |     1     |      **0**       |     0     |     0     |          **0**           |
|  0  |  0  |  1  |     1     |      **0**       |     0     |     0     |          **0**           |
|  0  |  0  |  0  |     0     |      **0**       |     0     |     0     |          **0**           |

<a id="M08-L-TAB-8.2.3"></a>
*Jadval 8.2.3: To’plam ayniyatlarini isbotlash usullari.*

| **Tavsifi**                  | **Usuli**                                                                                                |
|:-----------------------------|:---------------------------------------------------------------------------------------------------------|
| Qism to’plam usuli           | Ayniyatning har bir tomoni ikkinchi tomonining qism to’plami ekanligini ko’rsating.                      |
| Mansublik jadvali            | Atom to’plamlarning barcha mumkin bo’lgan kombinatsiyalari uchun qiymatlarni tekshirish.                 |
| Mavjud ayniyatlarni qo’llash | Bir tomondan boshlab, ketma-ket qadamlar va o’rnatilgan ayniyatlarni qo’llab boshqa tomonga aylantirish. |

<a id="M08-L-EX-8.2-14"></a>
**MISOL 14**

$A, B$ va $C$ to’plamlar bo’lsin. $\overline{A \cup (B \cap C)} = (\overline{C} \cup \overline{B}) \cap \overline{A}$ ekanligini ko’rsating.

***Yechim:*** Biz quyidagilarga egamiz: $$\begin{aligned}
\overline{A \cup (B \cap C)} &= \overline{A} \cap \overline{(B \cap C)} && \text{(birinchi De Morgan qonuni)} \\
&= \overline{A} \cap (\overline{B} \cup \overline{C}) && \text{(ikkinchi De Morgan qonuni)} \\
&= (\overline{B} \cup \overline{C}) \cap \overline{A} && \text{(kesishma kommutativligi)} \\
&= (\overline{C} \cup \overline{B}) \cap \overline{A} && \text{(birlashma kommutativligi)}
\end{aligned}$$

---

### 8.2.3 Umumlashgan birlashma va kesishmalar <a id="M08-L-8.2.3"></a>

To’plamlarning birlashma va kesishmalari assotsiativ qonunlarni qanoatlantirgani uchun, $A \cup B \cup C$ va $A \cap B \cap C$ kabi yozuvlar ma’noga ega va qavslarni yozish shart emas.

<a id="M08-L-EX-8.2-15"></a>
**MISOL 15**

$A = \{0, 2, 4, 6, 8\}$, $B = \{0, 1, 2, 3, 4\}$, va $C = \{0, 3, 6, 9\}$ bo’lsin. $A \cup B \cup C$ va $A \cap B \cap C$ ni toping. ***Yechim:*** Birlashma $A \cup B \cup C = \{0, 1, 2, 3, 4, 6, 8, 9\}$ to’plamdir. Kesishma $A \cap B \cap C = \{0\}$ dan iborat, chunki uchala to’plamda ham qatnashuvchi yagona element bu $0$ dir.

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M08-L-FIG-8.2.5"></a>
*Rasm 8.2.5: <span class="math inline"><em>A</em>, <em>B</em></span> va <span class="math inline"><em>C</em></span> to’plamlarning birlashmasi va kesishmasi.*
</p>
</figure>

Biz ushbu amallarni ixtiyoriy ko’p sondagi to’plamlar oilasiga ham umumlashtirishimiz mumkin.

<a id="M08-L-DEF-8.2-06"></a>
> **Ta'rif 6.**
>
> To’plamlar kolleksiyasining *birlashmasi* deb, kolleksiyadagi kamida bitta to’plamga tegishli bo’lgan elementlardan tashkil topgan to’plamga aytiladi. Biz buni quyidagicha belgilaymiz: $$A_1 \cup A_2 \cup \dots \cup A_n = \bigcup_{i=1}^{n} A_i$$
>


<a id="M08-L-DEF-8.2-07"></a>
> **Ta'rif 7.**
>
> To’plamlar kolleksiyasining *kesishmasi* deb, kolleksiyadagi barcha to’plamlarga tegishli bo’lgan elementlardan tashkil topgan to’plamga aytiladi. Biz buni quyidagicha belgilaymiz: $$A_1 \cap A_2 \cap \dots \cap A_n = \bigcap_{i=1}^{n} A_i$$
>


<a id="M08-L-EX-8.2-16"></a>
**MISOL 16**

Har bir $i = 1, 2, \dots, n$ uchun $A_i = \{i, i+1, i+2, \dots\}$ bo’lsin. U holda: $$\bigcup_{i=1}^{n} A_i = \{1, 2, 3, \dots\}$$ $$\bigcap_{i=1}^{n} A_i = \{n, n+1, n+2, \dots\} = A_n$$

---

Kolleksiya cheksiz bo’lgan hollarda cheksizlik belgisi ($\infty$) dan foydalanamiz: $$\bigcup_{i=1}^{\infty} A_i = A_1 \cup A_2 \cup \dots \quad \text{va} \quad \bigcap_{i=1}^{\infty} A_i = A_1 \cap A_2 \cap \dots$$

<a id="M08-L-EX-8.2-17"></a>
**MISOL 17**

Faraz qilaylik $A_i = \{1, 2, 3, \dots, i\}$ bo’lsin, bu yerda $i = 1, 2, 3, \dots$. U holda: $$\bigcup_{i=1}^{\infty} A_i = \{1, 2, 3, \dots\} = \mathbf{Z}^+$$ va $$\bigcap_{i=1}^{\infty} A_i = \{1\}.$$ Chunki barcha $A_i$ to’plamlarga umumiy bo’lgan yagona element bu $1$ dir.

---

Ushbu to’plamlarning birlashmasi musbat butun sonlar to’plami ekanligini ko’rish uchun shuni e’tiborga olingki, har bir musbat butun son $n$ kamida bitta to’plamda mavjud, chunki u $A_n = \{1, 2, \dots, n\}$ ga tegishli va birlashmadagi to’plamlarning har bir elementi musbat butun sondir. Ushbu to’plamlarning kesishmasi $\{1\}$ to’plami ekanligini ko’rish uchun $A_1, A_2, \dots$ to’plamlarining barchasiga tegishli yagona element 1 ekanligini e’tiborga oling. Buni ko’rish uchun $A_1 = \{1\}$ va $i = 1, 2, \dots$ uchun $1 \in A_i$ ekanligini eslab o’ting.

### 8.2.4 To’plamlarning kompyuterdagi tasviri <a id="M08-L-8.2.4"></a>

Kompyuter yordamida to’plamlarni ifodalashning turli usullari mavjud. Usullardan biri to’plam elementlarini tartibsiz holda saqlashdir. Biroq, agar shunday qilinsa, ikkita to’plamning birlashmasi, kesishmasi yoki ayirmasini hisoblash amallari ko’p vaqt talab qilgan bo’lar edi, chunki bu amallarning har biri elementlarni qidirish uchun katta hajmdagi ishlarni talab qiladi. Biz universal to’plam elementlarining ixtiyoriy tartiblanishidan foydalangan holda elementlarni saqlash usulini taqdim etamiz. To’plamlarni tasvirlashning bu usuli to’plamlar kombinatsiyasini hisoblashni osonlashtiradi.

Faraz qilaylik, $U$ universal to’plam chekli (va $U$ elementlari soni foydalanilayotgan kompyuter xotirasi hajmidan katta bo’lmaydigan darajada o’rtacha o’lchamga ega). Birinchidan, $U$ elementlarining ixtiyoriy tartibini belgilang, masalan $a_1, a_2, \dots, a_n$. $U$ ning $A$ qism to’plamini $n$ uzunlikdagi bit satri bilan ifodalang, bunda agar $a_i$ element $A$ ga tegishli bo’lsa, bu satrdagi $i$-bit 1 ga teng, agar $a_i$ element $A$ ga tegishli bo’lmasa, 0 ga teng bo’ladi. 18-misol bu usulni tasvirlaydi.

<a id="M08-L-EX-8.2-18"></a>
**MISOL 18**

Faraz qilaylik, $U = \{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$ va $U$ elementlarining tartiblanishi o’sish tartibida bo’lsin; ya’ni $a_i = i$. $U$ dagi barcha toq butun sonlar qism to’plamini, $U$ dagi barcha juft butun sonlar qism to’plamini va $U$ dagi 5 dan oshmaydigan butun sonlar qism to’plamini qanday bit satrlari ifodalaydi?

***Yechim:*** $U$ dagi toq butun sonlar to’plamini, ya’ni $\{1, 3, 5, 7, 9\}$ ni ifodalovchi bit satri birinchi, uchinchi, beshinchi, yettinchi va to’qqizinchi o’rinlarda 1 bitga, boshqa joylarda esa 0 ga ega. U quyidagicha: $$\texttt{10 1010 1010}$$ (O’qish oson bo’lishi uchun biz bu o’n uzunlikdagi bit satrini to’rt uzunlikdagi bloklarga ajratdik.) Xuddi shunday, biz $U$ dagi barcha juft butun sonlar qism to’plamini, ya’ni $\{2, 4, 6, 8, 10\}$ ni quyidagi satr orqali ifodalaymiz: $$\texttt{01 0101 0101}$$ $U$ dagi 5 dan oshmaydigan barcha butun sonlar to’plami, ya’ni $\{1, 2, 3, 4, 5\}$ quyidagi satr bilan ifodalanadi:

11 1110 0000

---

To’plamlarni ifodalash uchun bit satrlaridan foydalanish orqali to’plamlarning to’ldiruvchilarini hamda to’plamlarning birlashmalari, kesishmalari va ayirmalarini topish oson. Biror to’plamning bit satridan uning to’ldiruvchisi uchun bit satrini topish uchun biz shunchaki har bir 1 ni 0 ga va har bir 0 ni 1 ga o’zgartiramiz, chunki faqat va faqat $x \notin A$ bo’lgandagina $x \in \bar{A}$ bo’ladi. E’tibor bering, bu amal, agar biz bitni rostlik qiymati bilan bog’lasak (1 rostni va 0 yolg’onni ifodalasa), har bir bitning inkorini olishga mos keladi.

<a id="M08-L-EX-8.2-19"></a>
**MISOL 19**

Biz $\{1, 3, 5, 7, 9\}$ to’plami (universal to’plam $\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$ bo’lganda) uchun bit satri quyidagicha ekanligini ko’rdik: $$\texttt{10 1010 1010}$$ Ushbu to’plamning to’ldiruvchisi uchun bit satri qanday bo’ladi?

***Yechim:*** Ushbu to’plamning to’ldiruvchisi uchun bit satri 0 larni 1 larga va aksincha almashtirish orqali olinadi. Bu quyidagi satrni beradi: $$\texttt{01 0101 0101}$$ bu $\{2, 4, 6, 8, 10\}$ to’plamiga mos keladi.

---

Ikkita to’plamning birlashmasi va kesishmasi uchun bit satrini olish uchun biz ikkita to’plamni ifodalovchi bit satrlarida bitli mantiqiy (Bul) amallarni bajaramiz. Birlashma bit satrining $i$-o’rnidagi bit 1 ga teng bo’ladi, agar ikkala satrdagi $i$-o’rindagi bitlardan biri 1 bo’lsa (yoki ikkalasi ham 1 bo’lsa) va ikkala bit ham 0 bo’lganda 0 ga teng bo’ladi. Demak, birlashma uchun bit satri bu ikki to’plam uchun bit satrlarining bitli *YOKI (OR)* amali natijasidir. Kesishma bit satrining $i$-o’rnidagi bit ikkala satrdagi mos o’rindagi bitlarning ikkalasi ham 1 bo’lganda 1 ga teng bo’ladi, va ikki bitdan biri 0 bo’lganda (yoki ikkalasi ham 0 bo’lganda) 0 ga teng bo’ladi. Demak, kesishma uchun bit satri bu ikki to’plam uchun bit satrlarining bitli *VA (AND)* amali natijasidir.

<a id="M08-L-EX-8.2-20"></a>
**MISOL 20**

$\{1, 2, 3, 4, 5\}$ va $\{1, 3, 5, 7, 9\}$ to’plamlari uchun bit satrlari mos ravishda 11 1110 0000 va 10 1010 1010. Ushbu to’plamlarning birlashmasi va kesishmasini topish uchun bit satrlaridan foydalaning.

***Yechim:*** Ushbu to’plamlarning birlashmasi uchun bit satri: $$11\;1110\;0000 \vee 10\;1010\;1010 = 11\;1110\;1010$$ bo’lib, u $\{1, 2, 3, 4, 5, 7, 9\}$ to’plamiga mos keladi. Ushbu to’plamlarning kesishmasi uchun bit satri: $$11\;1110\;0000 \wedge 10\;1010\;1010 = 10\;1010\;0000$$ bo’lib, u $\{1, 3, 5\}$ to’plamiga mos keladi.

---

### 8.2.5 Multito’plamlar <a id="M08-L-8.2.5"></a>

Ba’zida tartiblanmagan kolleksiyada elementning necha marta uchrashi muhim bo’ladi. **Multito’plam** (karrali-a’zolik to’plamining qisqartmasi) - bu elementlarning tartiblanmagan kolleksiyasi bo’lib, unda element bir necha marta a’zo sifatida uchrashi mumkin. Biz multito’plam uchun oddiy to’plamdagi kabi bir xil belgilashlardan foydalanishimiz mumkin, lekin har bir element u necha marta uchrasa shuncha marta yoziladi. (Eslatib o’tamiz, to’plamda element unga tegishli bo’ladi yoki yo’q. Uni bir necha marta yozish ushbu elementning to’plamga a’zoligiga ta’sir qilmaydi.) Shunday qilib, $\{a, a, a, b, b\}$ bilan belgilangan multito’plam $a$ elementini uch marta va $b$ elementini ikki marta o’z ichiga olgan multito’plamdir. Biz ushbu belgilashdan foydalanganimizda, oddiy to’plamlar bilan emas, balki multito’plamlar bilan ishlayotganimiz aniq bo’lishi kerak. Biz multito’plamlar uchun muqobil belgilashdan foydalanib, bu noaniqlikni oldini olishimiz mumkin. $\{m_1 \cdot a_1, m_2 \cdot a_2, \dots, m_r \cdot a_r\}$ belgisi $a_1$ elementi $m_1$ marta, $a_2$ elementi $m_2$ marta qatnashgan multito’plamni bildiradi va hokazo. $m_i, i = 1, 2, \dots, r$ sonlari $a_i, i = 1, 2, \dots, r$ elementlarning **karraliligi (multiplicities)** deb ataladi. (Multito’plamda bo’lmagan elementlar uchun ushbu to’plamdagi karraliligi 0 ga teng deb olinadi.) Multito’plamning quvvati uning elementlari karraliliklarining yig’indisi sifatida ta’riflanadi. *Multito’plam* so’zi 1970-yillarda Nicolaas Govert de Bruijn tomonidan kiritilgan, biroq bu tushuncha hind matematigi Bxaskaracharyaning 12-asrdagi ishlariga borib taqaladi.

Faraz qilaylik, $P$ va $Q$ multito’plamlar bo’lsin. $P$ va $Q$ multito’plamlarning **birlashmasi** shunday multito’plamki, unda elementning karraliligi uning $P$ va $Q$ dagi karraliliklarining maksimaliga teng. $P$ va $Q$ ning **kesishmasi** shunday multito’plamki, unda elementning karraliligi uning $P$ va $Q$ dagi karraliliklarining minimaliga teng. $P$ va $Q$ ning **ayirmasi** shunday multito’plamki, unda elementning karraliligi uning $P$ dagi karraliligidan $Q$ dagi karraliligini ayirganiga teng, basharti bu ayirma manfiy bo’lmasa, manfiy bo’lgan holda karralilik 0 ga teng bo’ladi. $P$ va $Q$ ning **yig’indisi** shunday multito’plamki, unda elementning karraliligi uning $P$ va $Q$ dagi karraliliklarining yig’indisiga teng. $P$ va $Q$ ning birlashmasi, kesishmasi va ayirmasi mos ravishda $P \cup Q, P \cap Q$ va $P - Q$ kabi belgilanadi (bu amallarni to’plamlar uchun o’xshash amallar bilan aralashtirib yubormaslik kerak). $P$ va $Q$ ning yig’indisi $P + Q$ bilan belgilanadi.

<a id="M08-L-EX-8.2-21"></a>
**MISOL 21**

Faraz qilaylik, $P$ va $Q$ mos ravishda $\{4 \cdot a, 1 \cdot b, 3 \cdot c\}$ va $\{3 \cdot a, 4 \cdot b, 2 \cdot d\}$ multito’plamlar bo’lsin. $P \cup Q, P \cap Q, P - Q$ va $P + Q$ ni toping.

***Yechim:*** Bizda quyidagilar mavjud: $$\begin{aligned}
P \cup Q &= \{\max(4,3)\cdot a,\ \max(1,4)\cdot b,\\ &\qquad \max(3,0)\cdot c,\ \max(0,2)\cdot d\} = \{4\cdot a, 4\cdot b, 3\cdot c, 2\cdot d\},\\[4pt]
P \cap Q &= \{\min(4,3)\cdot a,\ \min(1,4)\cdot b,\\ &\qquad \min(3,0)\cdot c,\ \min(0,2)\cdot d\} = \{3\cdot a, 1\cdot b\},\\[4pt]
P - Q &= \{\max(4-3,0)\cdot a,\ \max(1-4,0)\cdot b,\\ &\qquad \max(3-0,0)\cdot c,\ \max(0-2,0)\cdot d\} = \{1\cdot a, 3\cdot c\},\\[4pt]
P + Q &= \{(4+3)\cdot a,\ (1+4)\cdot b,\ (3+0)\cdot c,\ (0+2)\cdot d\}\\ &= \{7\cdot a, 5\cdot b, 3\cdot c, 2\cdot d\}.
\end{aligned}$$

---

**BXASKARACHARYA (1114–1185)**

Bxaskaracharya Hindistonning Karnataka shtatidagi Bijapur shahrida tug’ilgan. (Bxaskaracharyaning haqiqiy ismi Bxaskara bo’lgan, ammo o’qituvchi ma’nosini anglatuvchi Acharya unvoni unga hurmat yuzasidan qo’shilgan.) Uning otasi taniqli olim va mashhur munajjim bo’lgan. Bxaskaracharya o’z davrining yetakchi hind matematika markazi bo’lgan Ujjayndagi astronomik observatoriyaning rahbari bo’lgan. U o’rta asrlar Hindistonining eng buyuk matematigi hisoblanadi. Bxaskaracharya matematikaning ko’plab sohalarida, jumladan geometriya, tekislik va sferik trigonometriya, algebra, sonlar nazariyasi va kombinatorikada kashfiyotlar qilgan. Bxaskaracharya differensial hisob tamoyillarini tasvirlab bergan va ularni astronomik muammolarga qo’llagan, bu Nyuton va Leybnits asarlaridan 500 yildan ko’proq vaqt oldin sodir bo’lgan. Sonlar nazariyasida u Diofant tenglamalari, ya’ni tenglamalarning butun sonlardagi yechimlarini o’rganish bo’yicha ko’plab kashfiyotlar qilgan, ular 600 yildan ortiq vaqt o’tgach qayta kashf etilgan. Uning eng buyuk asari *Risolalar toji (Siddhanta Shiromani)* bo’lib, u arifmetika, algebra, sayyoralar matematikasi va sferalarni qamrab oluvchi to’rtta asosiy qismni o’z ichiga oladi.

### 8.2.6 Mashqlar <a id="M08-L-8.2.6"></a>

1.  Faraz qilaylik, $A$ maktabdan bir milgacha masofada yashaydigan talabalar to’plami va $B$ darslarga piyoda keladigan talabalar to’plami bo’lsin. Quyidagi to’plamlarning har biriga tegishli talabalarni ta’riflang.

    1.  $A \cap B$

    2.  $A \cup B$

    3.  $A - B$

    4.  $B - A$

2.  Faraz qilaylik, $A$ maktabingizdagi ikkinchi kurs talabalari (sophomores) to’plami va $B$ maktabingizda diskret matematikani o’qiyotgan talabalar to’plami bo’lsin. Ushbu to’plamlarning har birini $A$ va $B$ orqali ifodalang.

    1.  maktabingizda diskret matematikani o’qiyotgan ikkinchi kurs talabalari to’plami

    2.  maktabingizda diskret matematikani o’qimayotgan ikkinchi kurs talabalari to’plami

    3.  maktabingizda yo ikkinchi kursda o’qiydigan, yoki diskret matematikani o’qiyotgan talabalar to’plami

    4.  maktabingizda yo ikkinchi kursda o’qimaydigan, yoki diskret matematikani o’qimayotgan talabalar to’plami

3.  Faraz qilaylik, $A = \{1, 2, 3, 4, 5\}$ va $B = \{0, 3, 6\}$ bo’lsin. Toping:

    1.  $A \cup B$

    2.  $A \cap B$

    3.  $A - B$

    4.  $B - A$

4.  Faraz qilaylik, $A = \{a, b, c, d, e\}$ va $B = \{a, b, c, d, e, f, g, h\}$ bo’lsin. Toping:

    1.  $A \cup B$

    2.  $A \cap B$

    3.  $A - B$

    4.  $B - A$

5-10 mashqlarda $A$ qandaydir $U$ asosiy universal to’plamning qism to’plami deb faraz qiling.

5.  8.2.1-jadvaldagi to’ldirish (complementation) qonunini $\overline{\overline{A}} = A$ ekanligini ko’rsatish orqali isbotlang.

6.  8.2.1-jadvaldagi ayniyat (identity) qonunlarini quyidagilarni ko’rsatish orqali isbotlang:

    1.  $A \cup \emptyset = A$.

    2.  $A \cap U = A$.

7.  8.2.1-jadvaldagi ustunlik (domination) qonunlarini quyidagilarni ko’rsatish orqali isbotlang:

    1.  $A \cup U = U$.

    2.  $A \cap \emptyset = \emptyset$.

8.  8.2.1-jadvaldagi idempotentlik qonunlarini quyidagilarni ko’rsatish orqali isbotlang:

    1.  $A \cup A = A$.

    2.  $A \cap A = A$.

9.  8.2.1-jadvaldagi to’ldiruvchi (complement) qonunlarini quyidagilarni ko’rsatish orqali isbotlang:

    1.  $A \cup \overline{A} = U$.

    2.  $A \cap \overline{A} = \emptyset$.

10. Quyidagilarni ko’rsating:

    1.  $A - \emptyset = A$.

    2.  $\emptyset - A = \emptyset$.

11. $A$ va $B$ to’plamlar bo’lsin. 8.2.1-jadvaldagi kommutativlik qonunlarini quyidagilarni ko’rsatish orqali isbotlang:

    1.  $A \cup B = B \cup A$.

    2.  $A \cap B = B \cap A$.

12. 8.2.1-jadvaldagi birinchi yutilish (absorption) qonunini, agar $A$ va $B$ to’plamlar bo’lsa, u holda $A \cup (A \cap B) = A$ ekanligini ko’rsatish orqali isbotlang.

13. 8.2.1-jadvaldagi ikkinchi yutilish qonunini, agar $A$ va $B$ to’plamlar bo’lsa, u holda $A \cap (A \cup B) = A$ ekanligini ko’rsatish orqali isbotlang.

14. Agar $A - B = \{1, 5, 7, 8\}$, $B - A = \{2, 10\}$ va $A \cap B = \{3, 6, 9\}$ bo’lsa, $A$ va $B$ to’plamlarni toping.

15. 8.2.1-jadvaldagi ikkinchi de Morgan qonunini, agar $A$ va $B$ to’plamlar bo’lsa, u holda $\overline{A \cup B} = \overline{A} \cap \overline{B}$ ekanligini ko’rsatish orqali isbotlang:

    1.  har ikki tomon bir-birining qism to’plami ekanligini ko’rsatish orqali.

    2.  mansublik jadvalidan (membership table) foydalanib.

16. $A$ va $B$ to’plamlar bo’lsin. Quyidagilarni ko’rsating:

    1.  $(A \cap B) \subseteq A$.

    2.  $A \subseteq (A \cup B)$.

    3.  $A - B \subseteq A$.

    4.  $A \cap (B - A) = \emptyset$.

    5.  $A \cup (B - A) = A \cup B$.

17. Agar $A$ va $B$ lar $U$ universal to’plamdagi to’plamlar bo’lsa, u holda $A \subseteq B$ bo’lishi uchun faqat va faqat $\overline{A} \cup B = U$ bo’lishi zarur va yetarli ekanligini ko’rsating.

18. $U$ universal to’plamda $A$ va $B$ to’plamlar berilgan. Ushbu to’plamlarning har birining Venn diagrammalarini chizing.

    1.  $A \to B = \{x \in U \mid x \in A \to x \in B\}$

    2.  $A \leftrightarrow B = \{x \in U \mid x \in A \leftrightarrow x \in B\}$

19. Agar $A$, $B$ va $C$ to’plamlar bo’lsa, u holda $\overline{A \cap B \cap C} = \overline{A} \cup \overline{B} \cup \overline{C}$ ekanligini ko’rsating:

    1.  har ikki tomon bir-birining qism to’plami ekanligini ko’rsatish orqali.

    2.  mansublik jadvalidan foydalanib.

20. $A$, $B$ va $C$ to’plamlar bo’lsin. Quyidagilarni ko’rsating:

    1.  $(A \cup B) \subseteq (A \cup B \cup C)$.

    2.  $(A \cap B \cap C) \subseteq (A \cap B)$.

    3.  $(A - B) - C \subseteq A - C$.

    4.  $(A - C) \cap (C - B) = \emptyset$.

    5.  $(B - A) \cup (C - A) = (B \cup C) - A$.

21. Agar $A$ va $B$ to’plamlar bo’lsa, u holda quyidagilarni ko’rsating:

    1.  $A - B = A \cap \overline{B}$.

    2.  $(A \cap B) \cup (A \cap \overline{B}) = A$.

22. Agar $A$ va $B$ to’plamlar uchun $A \subseteq B$ o’rinli bo’lsa, u holda quyidagilarni ko’rsating:

    1.  $A \cup B = B$.

    2.  $A \cap B = A$.

23. 8.2.1-jadvaldagi birinchi assotsiativlik qonunini, agar $A$, $B$ va $C$ to’plamlar bo’lsa, u holda $A \cup (B \cup C) = (A \cup B) \cup C$ ekanligini ko’rsatish orqali isbotlang.

24. 8.2.1-jadvaldagi ikkinchi assotsiativlik qonunini, agar $A$, $B$ va $C$ to’plamlar bo’lsa, u holda $A \cap (B \cap C) = (A \cap B) \cap C$ ekanligini ko’rsatish orqali isbotlang.

25. 8.2.1-jadvaldagi birinchi distributivlik qonunini, agar $A$, $B$ va $C$ to’plamlar bo’lsa, u holda $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ ekanligini ko’rsatish orqali isbotlang.
