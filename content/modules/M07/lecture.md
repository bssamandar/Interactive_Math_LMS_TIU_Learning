<!-- Generated from 7-mavzu_Isbotlash_usullari_va_induksiya_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. -->

## 7.1-§. Isbotlarga kirish <a id="M07-L-7.1"></a>

### 7.1.1 Kirish <a id="M07-L-7.1.1"></a>

Ushbu bo’limda biz isbot tushunchasini kiritamiz va isbotlarni qurish usullarini tasvirlaymiz. Isbot – bu matematik tasdiqning haqiqiyligini asoslovchi qat’iy (mantiqan to’g’ri) argument. Isbot teoremada berilgan shartlardan (gipotezalardan), agar mavjud bo’lsa, to’g’ri deb qabul qilingan aksiomalardan va avval isbotlangan teoremalardan foydalanishi mumkin. Ushbu tarkibiy qismlar va xulosa chiqarish qoidalari (rules of inference)dan foydalangan holda, isbotning oxirgi qadami isbotlanayotgan tasdiqning haqiqiyligini o’rnatadi.

O’z muhokamamizda biz teoremalarning rasmiy isbotlaridan norasmiyroq isbotlarga o’tamiz. Xulosa chiqarish qoidalari yordamida qurilgan argumentlar **rasmiy isbotlar** hisoblanadi: ularda barcha qadamlar keltiriladi va argumentdagi har bir qadam uchun qo’llanilgan qoida ko’rsatiladi. Biroq, foydali teoremalarning rasmiy isbotlari juda uzun va kuzatish qiyin bo’lishi mumkin. Amalda, insonlar o’qib tushunishi uchun mo’ljallangan teoremalarning isbotlari deyarli har doim **norasmiy isbotlar** hisoblanadi, bunda har bir qadamda birdan ortiq xulosa chiqarish qoidasi qo’llanilishi mumkin, qadamlar tashlab ketilishi mumkin, shuningdek qabul qilinayotgan aksiomalar va foydalanilgan xulosa chiqarish qoidalari ochiq-oydin ko’rsatilmaydi. Norasmiy isbotlar ko’pincha insonlarga teoremalar nima uchun to’g’ri ekanligini tushuntirib bera oladi, kompyuterlar esa avtomatlashtirilgan mulohaza yuritish tizimlari yordamida rasmiy isbotlarni ishlab chiqarishdan to’la qoniqadi.

Ushbu bobda muhokama qilingan isbotlash usullari nafaqat matematik teoremalarni isbotlashda qo’llanilishi, balki kompyuter fanlarida ham ko’plab tatbiqlarga ega bo’lganligi sababli muhimdir. Bu tatbiqlar kompyuter dasturlarining to’g’riligini tekshirish, operatsion tizimlarning xavfsizligini asoslash, sun’iy intellektda xulosalar chiqarish, tizim spetsifikatsiyalarining ziddiyatsizligini ko’rsatish va hokazolarni o’z ichiga oladi. Natijada, isbotlarda qo’llaniladigan usullarni tushunish ham matematika, ham kompyuter fanlarida o’ta muhim ahamiyatga ega.

### 7.1.2 Ba’zi atamalar <a id="M07-L-7.1.2"></a>

Rasmiy ravishda, **teorema** — bu to’g’riligini ko’rsatish mumkin bo’lgan tasdiqdir. Matematik yozishmalarda teorema atamasi odatda hech bo’lmaganda ma’lum darajada muhim deb hisoblangan tasdiqlar uchun saqlanadi. Kamroq ahamiyatga ega bo’lgan teoremalar ba’zan **tasdiqlar** deb ataladi. (Teoremalar, shuningdek, **faktlar** yoki **natijalar** deb ham atalishi mumkin.) Teorema bir yoki bir nechta shartlar (premises) va xulosadan iborat shartli tasdiqning umumiy kvantifikatsiyasi bo’lishi mumkin. Biroq, ushbu bobdagi keyingi misollar ko’rsatganidek, u boshqa turdagi mantiqiy tasdiq ham bo’lishi mumkin. Biz teoremaning to’g’riligini **isbot** yordamida namoyish qilamiz. Isbot — bu teoremaning haqiqiyligini o’rnatuvchi asosli (mantiqan to’g’ri) argumentdir. Isbotda foydalaniladigan tasdiqlar o’z ichiga biz to’g’ri deb qabul qiladigan tasdiqlar bo’lgan **aksiomalar**ni (yoki **postulatlar**ni) (masalan, haqiqiy sonlar arifmetikasi aksiomalari va tekislik geometriyasi aksiomalari), teoremaning shartlarini (agar mavjud bo’lsa) va avval isbotlangan teoremalarni olishi mumkin. Aksiomalar ta’rif talab qilmaydigan boshlang’ich atamalar yordamida ifodalanishi mumkin, ammo teoremalar va ularning isbotlarida ishlatiladigan barcha boshqa atamalar ta’riflanishi kerak. Xulosa chiqarish qoidalari, atamalarning ta’riflari bilan birgalikda, isbot qadamlarini o’zaro bog’lab, boshqa tasdiqlardan xulosalar chiqarish uchun ishlatiladi. Amaliyotda, isbotning oxirgi qadami odatda teoremaning xulosasidan iborat bo’ladi. Biroq, tushunarli bo’lishi uchun, isbotning oxirgi qadami sifatida biz ko’pincha teorema tasdiqini qayta keltiramiz.

Boshqa natijalarni isbotlashda yordam beradigan, unchalik muhim bo’lmagan teorema **lemma** (ko’plikda *lemmalar*) deb ataladi. Murakkab isbotlarni, har bir lemma alohida isbotlanadigan lemmalar ketma-ketligi yordamida isbotlash odatda tushunishni osonlashtiradi. **Natija** (xulosa) — bu isbotlangan teoremadan bevosita kelib chiqadigan teoremadir. **Gipoteza** — bu odatda qisman dalillar, evristik argumentlar yoki mutaxassisning intuitsiyasi asosida to’g’ri deb taklif qilinayotgan tasdiqdir. Gipotezaning isboti topilganda, u teoremaga aylanadi. Ko’p hollarda gipotezalar noto’g’ri ekanligi ko’rsatiladi, shuning uchun ular teorema hisoblanmaydi.

**ARISTOTEL (mil. av. 384–322)**

Aristotel Shimoliy Yunonistondagi Stagira shahrida tug’ilgan. 17 yoshida Afinaga kelib, Platon Akademiyasida taxminan 20 yil tahsil olgan va dars bergan. Keyinchalik yosh Iskandar Zulqarnaynning (Makedoniyalik Aleksandr) ustozi bo’lgan, so’ng Afinada o’z maktabi — Litseyni asos solgan. Aristotelning mantiqqa oid asarlari keyinchalik *,,Organon”* (,,qurol”) nomi bilan to’plangan. Unda u **sillogizmlar** nazariyasini yaratgan: ma’lum shakldagi ikki asosdan xulosa *albatta* kelib chiqadigan mulohaza yuritish qoidalari. Bu — deduktiv isbot g’oyasining birinchi tizimli bayoni bo’lib, ikki ming yildan ortiq vaqt davomida mantiqning asosi bo’lib qolgan.

### 7.1.3 Teoremalarning qanday ifodalanishini tushunish <a id="M07-L-7.1.3"></a>

Teoremalarni isbotlash usullarini kiritishdan oldin, biz ko’plab matematik teoremalar qanday ifodalanishini tushunishimiz kerak. Ko’pgina teoremalar biror xossa butun sonlar yoki haqiqiy sonlar kabi aniqlanish sohasidagi (domain) barcha elementlar uchun o’rinli ekanligini ta’kidlaydi. Garchi bunday teoremalarning qat’iy ifodasi umumiylik kvantorini o’z ichiga olishi kerak bo’lsa-da, matematikadagi standart kelishuvga ko’ra u tushirib qoldiriladi. Masalan,

> “Agar $x > y$ bo’lsa, bu yerda $x$ va $y$ musbat haqiqiy sonlar, u holda $x^2 > y^2$”

tasdig’i aslida quyidagini anglatadi:

> “Barcha musbat $x$ va $y$ haqiqiy sonlari uchun, agar $x > y$ bo’lsa, u holda $x^2 > y^2$.”

Bundan tashqari, ushbu turdagi teoremalar isbotlanganda, isbotning birinchi qadami odatda aniqlanish sohasidan ixtiyoriy umumiy elementni tanlashni o’z ichiga oladi. Keyingi qadamlar ushbu element qaralayotgan xossaga ega ekanligini ko’rsatadi. Va nihoyat, umumiy umumlashtirish (universal generalization) teorema aniqlanish sohasining barcha a’zolari uchun o’rinli ekanligini bildiradi.

### 7.1.4 Teoremalarni isbotlash usullari <a id="M07-L-7.1.4"></a>

Matematik teoremalarni isbotlash qiyin bo’lishi mumkin. Isbotlarni qurish uchun bizga barcha mavjud vositalar, shu jumladan turli isbotlash usullarining kuchli to’plami kerak bo’ladi. Ushbu usullar isbotlarning umumiy yondashuvi va strategiyasini belgilaydi. Ushbu usullarni tushunish matematik isbotlarni o’qish va tuzishni o’rganishning asosiy tarkibiy qismidir. Isbotlash usulini tanlaganimizdan so’ng, isbotni yakunlash uchun aksiomalar, atamalarning ta’riflari, avval isbotlangan natijalar va xulosa chiqarish qoidalaridan foydalanamiz. E’tibor bering, biz doimo haqiqiy sonlar arifmetikasining odatiy aksiomalarini qabul qilamiz. Shuningdek, geometriyaga oid natijani isbotlaganimizda har doim odatiy aksiomalarni ham qabul qilamiz. O’z isbotlaringizni qurayotganda, ushbu aksiomalar, ta’riflar va avval isbotlangan natijalardan boshqa narsalarni fakt sifatida ishlatmaslikka ehtiyot bo’ling!

$\forall x(P(x) \rightarrow Q(x))$ ko’rinishidagi teoremani isbotlash uchun bizning maqsadimiz $P(c) \rightarrow Q(c)$ to’g’ri ekanligini ko’rsatishdir, bu yerda $c$ aniqlanish sohasining ixtiyoriy elementi hisoblanadi, va keyin umumiy umumlashtirishni (universal generalization) qo’llashdir. Ushbu isbotda biz shartli tasdiq to’g’ri ekanligini ko’rsatishimiz kerak. Shu sababli, biz endi shartli tasdiqlar to’g’ri ekanligini ko’rsatuvchi usullarga e’tibor qaratamiz. Eslatib o’tamiz, $p \rightarrow q$ to’g’ri bo’ladi, faqat $p$ to’g’ri va $q$ noto’g’ri bo’lgan holatdan tashqari. E’tibor bering, $p \rightarrow q$ tasdig’ini isbotlash uchun biz faqat $p$ to’g’ri bo’lganda $q$ ham to’g’ri ekanligini ko’rsatishimiz kifoya. Quyidagi muhokamada shartli tasdiqlarni isbotlash uchun eng ko’p tarqalgan usullar keltiriladi. Keyinroq boshqa turdagi tasdiqlarni isbotlash usullarini muhokama qilamiz. Ushbu bo’limda biz juda ko’p turli xil teoremalarni isbotlash uchun ishlatilishi mumkin bo’lgan isbotlash usullarining katta arsenalini ishlab chiqamiz.

Isbotlarni o’qiyotganingizda, ko’pincha “aniqki” (obviously) yoki “ravshanki” (clearly) so’zlarini uchratasiz. Bu so’zlar muallif o’quvchi o’zi to’ldira oladi deb kutgan qadamlar tushirib qoldirilganligini bildiradi. Afsuski, bu faraz ko’pincha o’zini oqlamaydi va o’quvchilar bo’shluqlarni qanday to’ldirishni umuman bilishmaydi. Biz ushbu so’zlarni ishlatishdan qat’iy ravishda qochishga va juda ko’p qadamlarni tushirib qoldirmaslikka harakat qilamiz. Biroq, agar biz isbotlarga barcha qadamlarni kiritganimizda, bizning isbotlarimiz ko’pincha haddan tashqari uzun bo’lib ketar edi.

### 7.1.5 To’g’ridan-to’g’ri isbotlar <a id="M07-L-7.1.5"></a>

$p \rightarrow q$ shartli tasdiqning **to’g’ridan-to’g’ri isboti** birinchi qadamda $p$ to’g’ri deb faraz qilish bilan quriladi; keyingi qadamlar xulosa chiqarish qoidalaridan foydalangan holda quriladi va oxirgi qadam $q$ ning ham to’g’ri bo’lishi kerakligini ko’rsatadi. To’g’ridan-to’g’ri isbot $p \rightarrow q$ shartli tasdiqning to’g’riligini, agar $p$ to’g’ri bo’lsa, $q$ ham to’g’ri bo’lishi kerakligini ko’rsatish orqali isbotlaydi, shuning uchun $p$ to’g’ri va $q$ noto’g’ri bo’lgan holat hech qachon yuz bermaydi. To’g’ridan-to’g’ri isbotda biz $p$ to’g’ri deb faraz qilamiz va aksiomalar, ta’riflar va avval isbotlangan teoremalardan xulosa chiqarish qoidalari bilan birgalikda foydalanib, $q$ ning ham to’g’ri bo’lishi kerakligini ko’rsatamiz. Ko’pgina natijalarning to’g’ridan-to’g’ri isbotlari ancha sodda ekanligini ko’rasiz. Gipotezadan boshlab, xulosaga olib borishda, keyingi qadam asosan o’sha qadamdagi mavjud shartlar orqali belgilanadi. Biroq, to’g’ridan-to’g’ri isbotlar ba’zan o’ziga xos ziyraklikni talab qiladi va ancha murakkab bo’lishi mumkin. Biz bu yerda keltiradigan birinchi to’g’ridan-to’g’ri isbotlar ancha sodda; keyinroq matnda bir oz ziyraklik talab qiladiganlarini ko’rasiz.

Biz bir nechta turli xil to’g’ridan-to’g’ri isbotlarga misollar keltiramiz. Birinchi misolni berishdan oldin, biz ba’zi atamalarni ta’riflashimiz kerak.

<a id="M07-L-DEF-01"></a>
> **Ta'rif 1.**
>
> Agar $n = 2k$ bo’ladigan $k$ butun son mavjud bo’lsa, $n$ butun son *juft* bo’ladi va agar $n = 2k + 1$ bo’ladigan $k$ butun son mavjud bo’lsa, $n$ *toq* bo’ladi. (E’tibor bering, har bir butun son yo juft, yo toq bo’ladi va hech bir butun son ham juft, ham toq bo’lmaydi.) Ikkita butun son ikkalasi ham juft yoki ikkalasi ham toq bo’lsa, *bir xil juftlikka* (parity) ega bo’ladi; biri juft va ikkinchisi toq bo’lsa, ular *qarama-qarshi juftlikka* ega bo’ladi.
>


<a id="M07-L-EX-7.1-01"></a>
**MISOL 1**

“Agar $n$ toq butun son bo’lsa, u holda $n^2$ toqdir” teoremasining to’g’ridan-to’g’ri isbotini keltiring.

*Yechilishi:* E’tibor bering, bu teorema $\forall n(P(n) \rightarrow Q(n))$ ekanligini ta’kidlaydi, bu yerda $P(n)$ – “$n$ toq butun son” va $Q(n)$ – “$n^2$ toq”. Aytganimizdek, biz matematik isbotlardagi odatiy kelishuvga amal qilib, umumiylik kvantorini ochiq-oydin ishlatmasdan $P(n)$ dan $Q(n)$ kelib chiqishini ko’rsatamiz. Ushbu teoremaning to’g’ridan-to’g’ri isbotini boshlash uchun biz ushbu shartli tasdiqning gipotezasi to’g’ri deb faraz qilamiz, ya’ni $n$ toq deb faraz qilamiz. Toq butun sonning ta’rifiga ko’ra, $n = 2k + 1$ kelib chiqadi, bu yerda $k$ qandaydir butun son. Biz $n^2$ ham toq ekanligini ko’rsatmoqchimiz. Biz $n^2$ ni ifodalovchi yangi ifodani hosil qilish uchun $n = 2k + 1$ tenglikning ikkala tomonini kvadratga ko’tarishimiz mumkin. Buni bajarganimizda, biz $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$ ekanligini topamiz. Toq butun sonning ta’rifiga ko’ra, biz $n^2$ toq butun son degan xulosaga kelishimiz mumkin (u butun sonning ikkilanganidan birga ortiq). Natijada, biz agar $n$ toq butun son bo’lsa, u holda $n^2$ toq butun son ekanligini isbotladik.

---

<a id="M07-L-EX-7.1-02"></a>
**MISOL 2**

Agar $m$ va $n$ ikkalasi ham to’la kvadrat bo’lsa, u holda $mn$ ham to’la kvadrat ekanligining to’g’ridan-to’g’ri isbotini keltiring. (Agar $a = b^2$ bo’ladigan $b$ butun son mavjud bo’lsa, $a$ butun son **to’la kvadrat** bo’ladi.)

*Yechilishi:* Ushbu teoremaning to’g’ridan-to’g’ri isbotini keltirish uchun biz ushbu shartli tasdiqning gipotezasini to’g’ri deb faraz qilamiz, ya’ni $m$ va $n$ ikkalasi ham to’la kvadrat deb faraz qilamiz. To’la kvadratning ta’rifiga ko’ra, $m = s^2$ va $n = t^2$ bo’ladigan $s$ va $t$ butun sonlari mavjud bo’ladi. Isbotning maqsadi $m$ va $n$ to’la kvadrat bo’lganda $mn$ ham to’la kvadrat bo’lishi kerakligini ko’rsatishdir; oldinga qarab, biz $mn$ da $m$ o’rniga $s^2$ va $n$ o’rniga $t^2$ ni qo’yish orqali buni qanday ko’rsatishimiz mumkinligini ko’ramiz. Bu bizga $mn = s^2t^2$ ekanligini bildiradi. Shunday qilib, ko’paytirishning o’rin almashtirish va guruhlash (commutativity and associativity) xossalaridan foydalanib, $mn = s^2t^2 = (ss)(tt) = (st)(st) = (st)^2$ ga ega bo’lamiz. To’la kvadratning ta’rifiga ko’ra, $mn$ ham to’la kvadrat ekanligi kelib chiqadi, chunki u $st$ butun sonning kvadrati hisoblanadi. Biz agar $m$ va $n$ ikkalasi ham to’la kvadrat bo’lsa, u holda $mn$ ham to’la kvadrat ekanligini isbotladik.

---

### 7.1.6 Kontrapozitsiya yordamida isbotlash <a id="M07-L-7.1.6"></a>

To’g’ridan-to’g’ri isbotlar teoremaning shartlaridan boshlanib, deduksiyalar ketma-ketligi bilan davom etadi va xulosa bilan yakunlanadi. Biroq, to’g’ridan-to’g’ri isbotlashga bo’lgan urinishlar ko’pincha boshi berk ko’chaga kirib qolishini ko’ramiz. Bizga $\forall x(P(x) \rightarrow Q(x))$ ko’rinishidagi teoremalarni isbotlash uchun boshqa usullar kerak. Bunday turdagi teoremalarning to’g’ridan-to’g’ri bo’lmagan, ya’ni shartlardan boshlanib xulosa bilan tugamaydigan isbotlari **bilvosita isbotlar** deb ataladi.

Bilvosita isbotlashning juda foydali turlaridan biri bu **kontrapozitsiya yordamida isbotlash** (proof by contraposition) deb ataladi. Kontrapozitsiya yordamida isbotlar $p \rightarrow q$ shartli tasdiqning o’zining kontrapozitividan, ya’ni $\neg q \rightarrow \neg p$ dan ekvivalent ekanligi haqidagi faktdan foydalanadi. Bu shuni anglatadiki, $p \rightarrow q$ shartli tasdiqni uning kontrapozitivi bo’lgan $\neg q \rightarrow \neg p$ ning to’g’riligini ko’rsatish orqali isbotlash mumkin. $p \rightarrow q$ ning kontrapozitsiya yordamidagi isbotida biz $\neg q$ ni shart (premise) sifatida qabul qilamiz va aksiomalar, ta’riflar, avval isbotlangan teoremalar hamda xulosa chiqarish qoidalaridan foydalanib, $\neg p$ kelib chiqishi kerakligini ko’rsatamiz. Biz kontrapozitsiya yordamida isbotlashni ikkita misol yordamida tasvirlaymiz. Ushbu misollar shuni ko’rsatadiki, to’g’ridan-to’g’ri isbotni topish qiyin bo’lganda kontrapozitsiya orqali isbotlash muvaffaqiyatli bo’lishi mumkin.

<a id="M07-L-EX-7.1-03"></a>
**MISOL 3**

Agar $n$ butun son va $3n + 2$ toq bo’lsa, u holda $n$ toq ekanligini isbotlang.

*Yechilishi:* Biz dastlab to’g’ridan-to’g’ri isbotlashga urinib ko’ramiz. To’g’ridan-to’g’ri isbotni qurish uchun avval $3n + 2$ toq butun son deb faraz qilamiz. Toq butun sonning ta’rifidan bilamizki, qandaydir $k$ butun son uchun $3n + 2 = 2k + 1$ bo’ladi. Ushbu faktdan foydalanib $n$ ning toq ekanligini ko’rsata olamizmi? Biz $3n + 1 = 2k$ ekanligini ko’ramiz, lekin bu yerdan $n$ toq ekanligi haqida xulosa chiqarishning to’g’ridan-to’g’ri yo’li yo’qdek ko’rinadi. To’g’ridan-to’g’ri isbotga bo’lgan urinishimiz muvaffaqiyatsizlikka uchragani sababli, keyingi qadamda kontrapozitsiya yordamida isbotlashni sinab ko’ramiz.

Kontrapozitsiya yordamida isbotlashning birinchi qadami "Agar $3n + 2$ toq bo’lsa, u holda $n$ toq" shartli tasdig’ining xulosasini noto’g’ri deb faraz qilishdir; ya’ni $n$ juft deb faraz qilish. U holda, juft butun sonning ta’rifiga ko’ra, qandaydir $k$ butun son uchun $n = 2k$ bo’ladi. $n$ o’rniga $2k$ ni qo’ysak, $3n + 2 = 3(2k) + 2 = 6k + 2 = 2(3k + 1)$ ekanligini topamiz. Bu bizga $3n + 2$ juft ekanligini (chunki u $2$ ga karrali) va shuning uchun toq emasligini bildiradi. Bu teoremaning shartini inkor etishdir. Shartli tasdiq xulosasining inkori gipotezaning inkorini keltirib chiqargani uchun, dastlabki shartli tasdiq to’g’ridir. Kontrapozitsiya orqali isbotimiz muvaffaqiyatli bo’ldi; biz "Agar $3n + 2$ toq bo’lsa, u holda $n$ toq" teoremasini isbotladik.

---

<a id="M07-L-EX-7.1-04"></a>
**MISOL 4**

Agar musbat butun $a$ va $b$ sonlari uchun $n = ab$ bo’lsa, u holda $a \le \sqrt{n}$ yoki $b \le \sqrt{n}$ ekanligini isbotlang.

*Yechilishi:* $n = ab$ (bu yerda $a$ va $b$ musbat butun sonlar) tenglamasidan to’g’ridan-to’g’ri $a \le \sqrt{n}$ yoki $b \le \sqrt{n}$ ekanligini ko’rsatishning aniq yo’li bo’lmagani uchun, biz kontrapozitsiya yordamida isbotlashga urinib ko’ramiz.

Kontrapozitsiya yordamida isbotlashning birinchi qadami "Agar $a$ va $b$ musbat butun sonlar uchun $n = ab$ bo’lsa, u holda $a \le \sqrt{n}$ yoki $b \le \sqrt{n}$" shartli tasdig’ining xulosasini noto’g’ri deb faraz qilishdir. Ya’ni, $(a \le \sqrt{n}) \vee (b \le \sqrt{n})$ tasdig’ini noto’g’ri deb faraz qilamiz. De Morgan qonuni hamda dizyunksiya ma’nosidan foydalanib, bu $a \le \sqrt{n}$ va $b \le \sqrt{n}$ tasdiqlarining ikkalasi ham noto’g’ri ekanligini anglatadi. Bu esa $a > \sqrt{n}$ va $b > \sqrt{n}$ ekanligini keltirib chiqaradi. Biz ushbu tengsizliklarni ko’paytirib (agar $0 < s < t$ va $0 < u < v$ bo’lsa, $su < tv$ ekanligi faktidan foydalanib), $ab > \sqrt{n} \cdot \sqrt{n} = n$ ni hosil qilamiz. Bu $ab \neq n$ ekanligini ko’rsatadi, va bu $n = ab$ tasdig’iga ziddir.

Shartli tasdiq xulosasining inkori gipotezaning inkorini keltirib chiqargani uchun, dastlabki shartli tasdiq to’g’ri bo’ladi. Kontrapozitsiya orqali isbotimiz muvaffaqiyatli bo’ldi; biz isbotladikki, agar $a$ va $b$ musbat butun sonlar uchun $n = ab$ bo’lsa, u holda $a \le \sqrt{n}$ yoki $b \le \sqrt{n}$.

---

**BO’SH VA TRIVIAL ISBOTLAR** Biz $p$ noto’g’ri ekanligini bilgan holda $p \rightarrow q$ shartli tasdiq to’g’ri ekanligini tezda isbotlashimiz mumkin, chunki $p$ noto’g’ri bo’lganda $p \rightarrow q$ to’g’ri bo’lishi kerak. Natijada, agar biz $p$ ning noto’g’ri ekanligini ko’rsata olsak, biz $p \rightarrow q$ shartli tasdiqning **bo’sh isbotiga** (vacuous proof) ega bo’lamiz. Bo’sh isbotlar ko’pincha barcha musbat butun sonlar uchun shartli tasdiq to’g’ri ekanligini ta’kidlaydigan teoremalarning maxsus holatlarini o’rnatish uchun ishlatiladi [ya’ni, $P(n)$ mulohazaviy funksiya (propositional function) bo’lgan $\forall n P(n)$ ko’rinishidagi teorema]. Bunday turdagi teoremalarni isbotlash usuli — matematik induksiya — 7.2-paragrafda ko’riladi.

<a id="M07-L-EX-7.1-05"></a>
**MISOL 5**

Agar aniqlanish sohasi barcha butun sonlardan iborat bo’lsa va $P(n)$ “Agar $n > 1$ bo’lsa, u holda $n^2 > n$” bo’lsa, $P(0)$ mulohazaning to’g’ri ekanligini ko’rsating.

*Yechilishi:* E’tibor bering, $P(0)$ – bu “Agar $0 > 1$ bo’lsa, u holda $0^2 > 0$”. Biz $P(0)$ ni bo’sh isbot yordamida ko’rsatishimiz mumkin. Haqiqatan ham, $0 > 1$ gipotezasi noto’g’ri. Bu bizga $P(0)$ ning avtomatik ravishda to’g’ri ekanligini bildiradi.

***Eslatma:*** Ushbu shartli tasdiq xulosasi bo’lgan $0^2 > 0$ ning noto’g’riligi, shartli tasdiqning rostlik qiymatiga ta’sir qilmaydi, chunki noto’g’ri gipotezaga ega shartli tasdiq har doim to’g’ri bo’lishi kafolatlanadi.

---

<a id="M07-L-EX-7.1-06"></a>
**MISOL 6**

Agar $n$ soni $10 \le n \le 15$ bo’lgan to’la kvadrat butun son bo’lsa, u holda $n$ to’la kub ham ekanligini isbotlang.

*Yechilishi:* E’tibor bering, $10 \le n \le 15$ bo’lgan to’la kvadrat $n$ sonlari yo’q, chunki $3^2 = 9$ va $4^2 = 16$. Shuning uchun, $n$ sonining $10 \le n \le 15$ oraliqdagi to’la kvadrat butun son ekanligi haqidagi tasdiq barcha $n$ butun sonlar uchun noto’g’ridir. Natijada, isbotlanishi kerak bo’lgan tasdiq barcha $n$ butun sonlar uchun to’g’ri bo’ladi.

---

Agar biz $q$ xulosaning to’g’ri ekanligini bilsak, $p \rightarrow q$ shartli tasdiqni ham tezda isbotlashimiz mumkin. $q$ ning to’g’ri ekanligini ko’rsatish orqali, $p \rightarrow q$ ning ham to’g’ri bo’lishi kerakligi kelib chiqadi. $q$ ning to’g’ri ekanligi faktidan foydalanadigan $p \rightarrow q$ ning isboti **trivial isbot** deb ataladi. Trivial isbotlar ko’pincha teoremalarning maxsus holatlari isbotlanganda va 7.2-paragrafda ko’riladigan matematik induksiyada muhim ahamiyatga ega.

<a id="M07-L-EX-7.1-07"></a>
**MISOL 7**

Aniqlanish sohasi barcha manfiy bo’lmagan butun sonlardan iborat bo’lsin va $P(n)$ “Agar $a$ va $b$ musbat butun sonlar va $a \ge b$ bo’lsa, u holda $a^n \ge b^n$” bo’lsin. $P(0)$ to’g’ri ekanligini ko’rsating.

*Yechilishi:* $P(0)$ mulohaza “Agar $a \ge b$ bo’lsa, u holda $a^0 \ge b^0$” dir. $a^0 = b^0 = 1$ bo’lganligi sababli, “Agar $a \ge b$ bo’lsa, u holda $a^0 \ge b^0$” shartli tasdig’ining xulosasi to’g’ridir. Shuning uchun, $P(0)$ bo’lgan ushbu shartli tasdiq to’g’ri. Bu trivial isbotga misoldir. E’tibor bering, “$a \ge b$” tasdig’i bo’lgan gipoteza ushbu isbotda kerak bo’lmadi.

---

**KICHIK ISBOTLASH STRATEGIYASI** Biz $\forall x(P(x) \rightarrow Q(x))$ ko’rinishidagi teoremalarni isbotlashning ikkita muhim yondashuvini tasvirladik: to’g’ridan-to’g’ri isbotlash va kontrapozitsiya yordamida isbotlash. Biz, shuningdek, ularning har biri qanday ishlatilishini ko’rsatuvchi misollar keltirdik. Biroq, sizga $\forall x(P(x) \rightarrow Q(x))$ ko’rinishidagi teorema berilganda, uni isbotlashga urinish uchun qaysi usuldan foydalanishingiz kerak? Biz bu yerda ba’zi amaliy qoidalarni keltiramiz.

Siz $\forall x(P(x) \rightarrow Q(x))$ ko’rinishidagi tasdiqni isbotlamoqchi bo’lganingizda, avvalo to’g’ridan-to’g’ri isbot umidbaxsh ko’rinishini baholang. Gipotezalardagi ta’riflarni yoyib yozishdan boshlang. Ushbu gipotezalar, shuningdek aksiomalar va mavjud teoremalardan foydalanib fikr yuritishni boshlang. Agar to’g’ridan-to’g’ri isbot hech qayerga olib bormayotgandek tuyulsa, masalan, 3 va 4-misollardagi kabi xulosaga kelish uchun gipotezalardan foydalanishning aniq yo’li bo’lmasa, xuddi shu narsani kontrapozitsiya yordamida isbotlash bilan sinab ko’ring.

(Mantiqiy xulosa chiqarish qiyin bo’lgan “$x$ irratsional” yoki “$x \neq 0$” kabi gipotezalar bilvosita isbot eng yaxshi tanlov bo’lishi mumkinligiga ishoradir.)

Eslatib o’tamiz, kontrapozitsiya yordamida isbotlashda siz shartli tasdiqning xulosasini noto’g’ri deb faraz qilasiz va bu gipotezaning ham noto’g’ri bo’lishi kerakligini bildirishini ko’rsatish uchun to’g’ridan-to’g’ri isbotdan foydalanasiz. Ko’pincha, kontrapozitsiya yordamida isbotlash xulosaning inkoridan osongina qurilishini ko’rasiz. Biz ushbu strategiyani 8 va 9-misollarda tasvirlaymiz. Har bir misolda, to’g’ridan-to’g’ri isbotni taqdim etishning aniq yo’li bo’lmagan holda, kontrapozitsiya yordamida isbotlash qanchalik oson ekanligiga e’tibor bering.

Keyingi misolimizni taqdim etishdan oldin, bizga ta’rif kerak.

<a id="M07-L-DEF-02"></a>
> **Ta'rif 2.**
>
> Agar $r = p/q$ bo’ladigan $p$ va $q \neq 0$ butun sonlari mavjud bo’lsa, $r$ haqiqiy son *ratsional* deyiladi. Ratsional bo’lmagan haqiqiy son *irratsional* deyiladi.
>


<a id="M07-L-EX-7.1-08"></a>
**MISOL 8**

Ikkita ratsional sonning yig’indisi ratsional ekanligini isbotlang. (E’tibor bering, agar biz bu yerda yashirin kvantorlarni kiritsak, biz isbotlamoqchi bo’lgan teorema quyidagicha bo’ladi: “Har bir $r$ haqiqiy son va har bir $s$ haqiqiy son uchun, agar $r$ va $s$ ratsional sonlar bo’lsa, u holda $r + s$ ratsionaldir.”)

*Yechilishi:* Biz dastlab to’g’ridan-to’g’ri isbotlashga urinib ko’ramiz. Boshlash uchun, faraz qilaylik, $r$ va $s$ ratsional sonlar bo’lsin. Ratsional sonning ta’rifiga ko’ra, $r = p/q$ bo’ladigan $p$ va $q \neq 0$ butun sonlari hamda $s = t/u$ bo’ladigan $t$ va $u \neq 0$ butun sonlari mavjud. Ushbu ma’lumotdan foydalanib $r + s$ ratsional ekanligini ko’rsata olamizmi? Ya’ni, biz $r + s = v/w$ va $w \neq 0$ bo’ladigan $v$ va $w$ butun sonlarini topa olamizmi?

Ushbu $v$ va $w$ butun sonlarini topish maqsadida biz $r = p/q$ va $s = t/u$ ni $qu$ umumiy maxrajdan foydalanib qo’shamiz. Shunda biz quyidagini topamiz: $$r + s = \frac{p}{q} + \frac{t}{u} = \frac{pu + qt}{qu}.$$

$q \neq 0$ va $u \neq 0$ bo’lganligi sababli, $qu \neq 0$ ekanligi kelib chiqadi. Natijada, biz $r + s$ ni ikkita butun sonning nisbati sifatida ifodaladik, $v = pu + qt$ va $w = qu$, bu yerda $w \neq 0$. Bu $r + s$ ning ratsional ekanligini anglatadi. Biz ikkita ratsional sonning yig’indisi ratsional ekanligini isbotladik; to’g’ridan-to’g’ri isbotni topishga bo’lgan urinishimiz muvaffaqiyatli yakunlandi.

---

<a id="M07-L-EX-7.1-09"></a>
**MISOL 9**

Agar $n$ butun son va $n^2$ toq bo’lsa, u holda $n$ toq ekanligini isbotlang.

*Yechilishi:* Biz avval to’g’ridan-to’g’ri isbotlashga urinib ko’ramiz. Faraz qilaylik, $n$ butun son va $n^2$ toq bo’lsin. Toq butun sonning ta’rifidan kelib chiqadiki, $n^2 = 2k + 1$ bo’ladigan $k$ butun son mavjud. Biz ushbu ma’lumotdan $n$ toq ekanligini ko’rsatish uchun foydalana olamizmi? $n$ toq ekanligini ko’rsatishning aniq yo’li yo’qdek ko’rinadi, chunki $n$ uchun tenglamani yechish $n = \pm \sqrt{2k + 1}$ ni beradi, bu esa unchalik foydali emas.

To’g’ridan-to’g’ri isbotdan foydalanish bo’yicha bu urinish samara bermagani uchun, biz keyingi qadamda kontrapozitsiya orqali isbotlashga urinib ko’ramiz. Biz $n$ toq emas degan tasdiqni gipoteza sifatida qabul qilamiz. Har bir butun son toq yoki juft bo’lganligi sababli, bu $n$ juft ekanligini anglatadi. Bu esa $n = 2k$ bo’ladigan $k$ butun son mavjudligini bildiradi. Teoremani isbotlash uchun ushbu gipoteza $n^2$ toq emas degan xulosani keltirib chiqarishini, ya’ni $n^2$ juft ekanligini ko’rsatishimiz kerak. Bunga erishish uchun biz $n = 2k$ tenglamasidan foydalana olamizmi? Ushbu tenglamaning ikkala tomonini kvadratga ko’tarib, $n^2 = 4k^2 = 2(2k^2)$ ni hosil qilamiz, bu esa $n^2$ ham juft ekanligini anglatadi, chunki $n^2 = 2t$, bu yerda $t = 2k^2$. Biz isbotladikki, agar $n$ butun son bo’lsa va $n^2$ toq bo’lsa, u holda $n$ toq bo’ladi. Kontrapozitsiya yordamida isbotni topishga bo’lgan urinishimiz muvaffaqiyatli yakunlandi.

---

### 7.1.7 Qarama-qarshilik yordamida isbotlash <a id="M07-L-7.1.7"></a>

Faraz qilaylik, biz $p$ tasdiqning to’g’ri ekanligini isbotlamoqchimiz. Bundan tashqari, shunday $q$ qarama-qarshilikni (ziddiyatni) topishimiz mumkinki, natijada $\neg p \rightarrow q$ to’g’ri bo’lsin. $q$ noto’g’ri, lekin $\neg p \rightarrow q$ to’g’ri bo’lganligi sababli, biz $\neg p$ noto’g’ri degan xulosaga kelishimiz mumkin, bu esa $p$ ning to’g’ri ekanligini anglatadi. $p$ to’g’ri ekanligini isbotlashga yordam beradigan $q$ qarama-qarshilikni bu tarzda qanday topishimiz mumkin?

Har qanday $r$ mulohaza uchun $r \wedge \neg r$ tasdiq qarama-qarshilik bo’lganligi sababli, agar qandaydir $r$ mulohaza uchun $\neg p \rightarrow (r \wedge \neg r)$ to’g’ri ekanligini ko’rsata olsak, $p$ ning to’g’ri ekanligini isbotlashimiz mumkin. Bunday turdagi isbotlar **qarama-qarshilik yordamida isbotlash** deb ataladi. Qarama-qarshilik yordamida isbotlash natijani to’g’ridan-to’g’ri isbotlamagani uchun, u bilvosita isbotning yana bir turi hisoblanadi. Biz qarama-qarshilik yordamida isbotlashning uchta misolini keltiramiz. Birinchisi kombinatorikaning muhim usuli — **Dirixle tamoyili**ni qo’llashga misoldir.

<a id="M07-L-EX-7.1-10"></a>
**MISOL 10**

Ixtiyoriy tanlangan 22 kunning kamida to’rttasi haftaning bir xil kuniga to’g’ri kelishini ko’rsating.

*Yechilishi:* $p$ mulohaza “Tanlangan 22 kunning kamida to’rttasi haftaning bir xil kuniga to’g’ri keladi” bo’lsin. Faraz qilaylik, $\neg p$ to’g’ri bo’lsin. Bu shuni anglatadiki, 22 kunning ko’pi bilan uchtasi haftaning bir xil kuniga to’g’ri keladi. Haftada yetti kun bo’lganligi sababli, bu ko’pi bilan 21 kun tanlanishi mumkinligini bildiradi, chunki haftaning har bir kuni uchun tanlangan kunlarning ko’pi bilan uchtasi o’sha kunga to’g’ri kelishi mumkin. Bu bizda 22 kun ko’rib chiqilayotgani haqidagi shartga zid. Ya’ni, agar $r$ tasdiq 22 kun tanlanganligini bildirsa, biz $\neg p \rightarrow (r \wedge \neg r)$ ekanligini ko’rsatdik. Natijada, biz $p$ ning to’g’ri ekanligini bilamiz. Biz ixtiyoriy tanlangan 22 kunning kamida to’rttasi haftaning bir xil kuniga to’g’ri kelishini isbotladik.

---

<a id="M07-L-EX-7.1-11"></a>
**MISOL 11**

$\sqrt{2}$ ning irratsional ekanligini qarama-qarshilik yordamida isbotlang.

*Yechilishi:* $p$ mulohaza “$\sqrt{2}$ irratsional” bo’lsin. Qarama-qarshilik yordamida isbotlashni boshlash uchun biz $\neg p$ ni to’g’ri deb faraz qilamiz. E’tibor bering, $\neg p$ bu “$\sqrt{2}$ ning irratsional ekanligi noto’g’ri” degan tasdiq bo’lib, u $\sqrt{2}$ ning ratsional ekanligini bildiradi. Biz $\neg p$ to’g’ri degan faraz qarama-qarshilikka olib kelishini ko’rsatamiz.

Agar $\sqrt{2}$ ratsional bo’lsa, u holda $\sqrt{2} = a/b$ bo’ladigan $a$ va $b$ butun sonlari mavjud bo’ladi, bu yerda $b \neq 0$ hamda $a$ va $b$ umumiy ko’paytuvchilarga ega emas (ya’ni $a/b$ kasr qisqarmas holatda bo’ladi). (Bu yerda biz har bir ratsional sonni qisqarmas holatda yozish mumkinligi faktidan foydalanyapmiz.) $\sqrt{2} = a/b$ bo’lganligi sababli, ushbu tenglamaning ikkala tomoni kvadratga ko’tarilganda, quyidagi kelib chiqadi: $$2 = \frac{a^2}{b^2}.$$

Demak, $$2b^2 = a^2.$$

Juft butun sonning ta’rifiga ko’ra $a^2$ juft ekanligi kelib chiqadi. Biz keyingi o’rinda agar $a^2$ juft bo’lsa, $a$ ham juft bo’lishi kerakligi faktidan foydalanamiz, bu 9-misoldagi kabi kontrapozitsiya orqali isbotlanadi (12-mashqqa qarang). Bundan tashqari, $a$ juft bo’lganligi sababli, juft butun sonning ta’rifiga ko’ra, qandaydir $c$ butun son uchun $a = 2c$ bo’ladi. Shunday qilib, $$2b^2 = 4c^2.$$

Ushbu tenglamaning ikkala tomonini $2$ ga bo’lish natijasida quyidagi hosil bo’ladi: $$b^2 = 2c^2.$$

Juft sonning ta’rifiga ko’ra, bu $b^2$ ning juft ekanligini anglatadi. Yana butun sonning kvadrati juft bo’lsa, butun sonning o’zi ham juft bo’lishi kerakligi faktidan foydalanib, biz $b$ ham juft bo’lishi kerak degan xulosaga kelamiz.

Biz endi $\neg p$ farazi $a$ va $b$ umumiy ko’paytuvchilarga ega bo’lmagan $\sqrt{2} = a/b$ tenglamasiga olib kelishini ko’rsatdik, biroq bunda $a$ ham, $b$ ham juft ekanligi kelib chiqdi, ya’ni $2$ soni $a$ ni ham, $b$ ni ham bo’ladi. E’tibor bering, $\sqrt{2} = a/b$ va bu yerda $a$ va $b$ umumiy ko’paytuvchilarga ega emas degan tasdiq, xususan, $2$ soni $a$ ni ham, $b$ ni ham bo’lmasligini anglatadi. Bizning $\neg p$ farazimiz $2$ soni $a$ ni ham, $b$ ni ham bo’ladi va $2$ soni $a$ ni ham, $b$ ni ham bo’lmaydi degan qarama-qarshilikka (ziddiyatga) olib kelganligi sababli, $\neg p$ noto’g’ri bo’lishi kerak. Ya’ni, $p$ mulohaza, “$\sqrt{2}$ irratsional”, to’g’ri. Biz $\sqrt{2}$ irratsional ekanligini isbotladik.

---

Qarama-qarshilik yordamida isbotlash usulidan shartli tasdiqlarni isbotlash uchun foydalanish mumkin. Bunday isbotlarda biz avvalo xulosaning inkorini to’g’ri deb faraz qilamiz. So’ngra, qarama-qarshilikka (ziddiyatga) kelish uchun teoremaning shartlari va xulosaning inkoridan foydalanamiz. (Bunday isbotlarning o’rinli bo’lishiga sabab $p \rightarrow q$ va $(p \wedge \neg q) \rightarrow \mathbf{F}$ larning mantiqiy ekvivalentligiga asoslanadi. Ushbu tasdiqlarning ekvivalent ekanligini ko’rish uchun, har ikkalasi ham faqat bitta holatda, ya’ni $p$ to’g’ri va $q$ noto’g’ri bo’lganda yolg’on bo’lishiga e’tibor berish kifoya.)

Shuni ta’kidlash kerakki, shartli tasdiqning kontrapozitsiya yordamidagi isbotini qarama-qarshilik yordamidagi isbot sifatida qayta yozishimiz mumkin. $p \rightarrow q$ ni kontrapozitsiya yordamida isbotlashda biz $\neg q$ ni to’g’ri deb faraz qilamiz. Keyin esa $\neg p$ ham to’g’ri bo’lishi kerakligini ko’rsatamiz. $p \rightarrow q$ ning kontrapozitsiya yordamidagi isbotini qarama-qarshilik yordamidagi isbot sifatida qayta yozish uchun, $p$ va $\neg q$ larning ikkalasi ham to’g’ri deb faraz qilamiz. So’ngra, $\neg q \rightarrow \neg p$ ning isbotidagi qadamlardan foydalanib, $\neg p$ to’g’ri ekanligini ko’rsatamiz. Bu esa $p \wedge \neg p$ qarama-qarshiligiga olib keladi va isbotni yakunlaydi. 12-misol shartli tasdiqning kontrapozitsiya orqali isbotini qanday qilib qarama-qarshilik orqali isbotga aylantirish mumkinligini ko’rsatadi.

<a id="M07-L-EX-7.1-12"></a>
**MISOL 12**

“Agar $3n + 2$ toq bo’lsa, u holda $n$ toq” teoremasining qarama-qarshilik yordamida isbotini keltiring.

*Yechilishi:* $p$ mulohaza “$3n + 2$ toq” va $q$ mulohaza “$n$ toq” bo’lsin. Qarama-qarshilik yordamida isbot qurish uchun $p$ va $\neg q$ larning ikkalasi ham to’g’ri deb faraz qiling. Ya’ni, $3n + 2$ toq va $n$ toq emas deb faraz qiling. $n$ toq bo’lmagani uchun, uning juft ekanligini bilamiz. $n$ juft bo’lganligi sababli, $n = 2k$ bo’ladigan $k$ butun son mavjud. Bundan kelib chiqadiki, $3n + 2 = 3(2k) + 2 = 6k + 2 = 2(3k + 1)$. $3n + 2$ soni $2t$ ga teng bo’lganligi uchun (bu yerda $t = 3k + 1$), $3n + 2$ juftdir. E’tibor bering, “$3n + 2$ juft” tasdig’i $\neg p$ tasdig’iga ekvivalent, chunki butun son faqat va faqat toq bo’lmagandagina juft bo’ladi. $p$ va $\neg p$ ikkalasi ham to’g’ri bo’lib qolgani uchun, biz qarama-qarshilikka keldik. Bu qarama-qarshilik orqali isbotni yakunlaydi va agar $3n + 2$ toq bo’lsa, $n$ toq ekanligini isbotlaydi.

---

**RAYMOND SMULLYAN (1919–2017)**

Raymond Smullyan Nyu-York yaqinidagi Far Rockaway shaharchasida tug’ilgan. Yoshligida maktabni bir necha bor tashlab, matematikani mustaqil o’rgangan; bir vaqtlar pianinochi va professional fokuschi (sehrgar) bo’lib ishlagan. 1959-yilda Prinston universitetida Alonzo Church rahbarligida doktorlik dissertatsiyasini himoya qilgan, keyinchalik Yeshiva, Nyu-York shahar universiteti va Indiana universitetlarida dars bergan. U matematik mantiq, ayniqsa Gyodelning to’liqsizlik teoremalari bo’yicha ilmiy ishlar qilgan. Keng kitobxonlarga esa mantiqiy jumboqlar kitoblari — *What Is the Name of This Book?* (1978), *The Lady or the Tiger?*, *To Mock a Mockingbird* (1985) orqali tanilgan. Uning ,,ritsarlar va yolg’onchilar” jumboqlari qarama-qarshilik yordamida isbotlashni mashq qilish uchun ajoyib vosita.

SMULLYAN JUMBOG’I: RITSARLAR VA YOLG’ONCHILAR Orolda ikki toifa odamlar yashaydi: **ritsarlar** doim rost gapiradi, **yolg’onchilar** doim yolg’on gapiradi. $A$ aytdi: ,,$B$ — ritsar”. $B$ aytdi: ,,Biz ikkimiz har xil toifadamiz”. $A$ va $B$ kimlar?

*Yechish (qarama-qarshilik yordamida).* Faraz qilaylik, $A$ ritsar bo’lsin. U holda uning gapi rost, ya’ni $B$ ham ritsar. Unda $B$ ning gapi ham rost bo’lishi kerak: ,,ikkimiz har xil toifadamiz”. Biroq ikkalasi ham ritsar — qarama-qarshilik. Demak, $A$ yolg’onchi. Shuning uchun uning gapi yolg’on, ya’ni $B$ ritsar emas — $B$ ham yolg’onchi. Tekshiramiz: $B$ ning ,,har xil toifadamiz” degan gapi haqiqatan yolg’on (ikkalasi ham yolg’onchi). **Javob:** $A$ ham, $B$ ham yolg’onchi.

Shuni ham ta’kidlash kerakki, $p \rightarrow q$ ning to’g’ri ekanligini $p$ va $\neg q$ to’g’ri deb faraz qilib, so’ngra $q$ ham to’g’ri bo’lishi kerakligini ko’rsatish orqali qarama-qarshilik yordamida isbotlashimiz mumkin. Bu esa $\neg q$ va $q$ larning ikkalasi ham to’g’ri ekanligini keltirib chiqaradi, bu qarama-qarshilikdir. Ushbu kuzatuv bizga to’g’ridan-to’g’ri isbotni qarama-qarshilik yordamidagi isbotga aylantirish mumkinligini aytadi.

**GEORGE BOOLE (1815–1864)**

George Boole Angliyaning Linkoln shahrida kambag’al poyabzalchi oilasida tug’ilgan. Oilaviy sharoit tufayli rasmiy ta’limi cheklangan bo’lib, lotin, yunon tillarini va matematikani asosan mustaqil o’rgangan; 16 yoshidan o’qituvchilik qilib oilasini boqqan, keyin o’z maktabini ochgan. 1847-yilda *The Mathematical Analysis of Logic* asarini nashr etib, mantiqiy mulohazalarni **algebraik amallar** orqali ifodalash mumkinligini ko’rsatgan. 1849-yilda Irlandiyadagi Kork shahridagi Queen’s College professori bo’lgan va 1854-yilda mashhur *An Investigation of the Laws of Thought* kitobini yozgan. Boole yaratgan ,,mantiq algebrasi” (Bul algebrasi) yordamida tavtologiyalar va ekvivalentliklarni hisoblash yo’li bilan tekshirish mumkin; bugungi raqamli sxemalar va kompyuterlar ham aynan shu algebraga tayanadi.

**EKVIVALENTLIK ISBOTLARI** Ikki tomonlama shartli (biconditional) tasdiq bo’lgan, ya’ni $p \leftrightarrow q$ ko’rinishidagi teoremani isbotlash uchun biz $p \rightarrow q$ va $q \rightarrow p$ larning ikkalasi ham to’g’ri ekanligini ko’rsatamiz. Ushbu yondashuvning to’g’riligi $$(p \leftrightarrow q) \leftrightarrow ((p \rightarrow q) \wedge (q \rightarrow p)).$$ tavtologiyasiga asoslanadi.

<a id="M07-L-EX-7.1-13"></a>
**MISOL 13**

“Agar $n$ butun son bo’lsa, u holda $n$ toq bo’ladi faqat va faqat shu holdaki, agar $n^2$ toq bo’lsa” teoremasini isbotlang.

*Yechilishi:* Ushbu teorema “$p$ faqat va faqat $q$ bo’lganda” ko’rinishiga ega, bu yerda $p$ – “$n$ toq” va $q$ – “$n^2$ toq”. (Odatdagidek, biz umumiylik kvantorini ochiq-oydin yozib o’tirmaymiz.) Ushbu teoremani isbotlash uchun biz $p \rightarrow q$ va $q \rightarrow p$ lar to’g’ri ekanligini ko’rsatishimiz kerak.

Biz $p \rightarrow q$ to’g’ri ekanligini (1-misolda) va $q \rightarrow p$ to’g’ri ekanligini (9-misolda) avvalroq ko’rsatganmiz.

Biz $p \rightarrow q$ va $q \rightarrow p$ larning ikkalasi ham to’g’ri ekanligini ko’rsatganimiz sababli, teoremaning to’g’ri ekanligini isbotladik.

---

Ba’zida teorema bir nechta mulohazalar ekvivalent ekanligini ta’kidlaydi. Bunday teorema $p_1, p_2, p_3, \dots, p_n$ mulohazalar ekvivalent ekanligini bildiradi. Buni quyidagicha yozish mumkin: $$p_1 \leftrightarrow p_2 \leftrightarrow \dots \leftrightarrow p_n,$$ bu esa barcha $n$ ta mulohaza bir xil rostlik qiymatlariga ega ekanligini va natijada $1 \le i \le n$ va $1 \le j \le n$ bo’lgan barcha $i$ va $j$ lar uchun $p_i$ va $p_j$ ekvivalent ekanligini bildiradi. Bularning o’zaro ekvivalent ekanligini isbotlashning bir usuli quyidagi tavtologiyadan foydalanishdir: $$p_1 \leftrightarrow p_2 \leftrightarrow \dots \leftrightarrow p_n \leftrightarrow (p_1 \rightarrow p_2) \wedge (p_2 \rightarrow p_3) \wedge \dots \wedge (p_n \rightarrow p_1).$$

Bu shuni ko’rsatadiki, agar $n$ ta shartli tasdiqlar $p_1 \rightarrow p_2, p_2 \rightarrow p_3, \dots, p_n \rightarrow p_1$ to’g’ri ekanligi ko’rsatilsa, u holda $p_1, p_2, \dots, p_n$ mulohazalarning barchasi ekvivalent bo’ladi. Bu $1 \le i \le n$ va $1 \le j \le n$ bo’lgan barcha $i \neq j$ lar uchun $p_i \rightarrow p_j$ ekanligini isbotlashdan ko’ra ancha samaralidir. (E’tibor bering, bunday shartli tasdiqlarning soni $n^2 - n$ ta.)

Biz bir guruh tasdiqlarning ekvivalent ekanligini isbotlaganimizda, ushbu tasdiqlarning ixtiyoriy biridan boshqasiga zanjir orqali o’tish imkoni bo’lsagina, biz o’zimiz xohlagan har qanday shartli tasdiqlar zanjirini qurishimiz mumkin. Masalan, biz $p_1, p_2,$ va $p_3$ ekvivalent ekanligini $p_1 \rightarrow p_3, p_3 \rightarrow p_2,$ va $p_2 \rightarrow p_1$ ekanligini ko’rsatish orqali isbotlashimiz mumkin.

<a id="M07-L-EX-7.1-14"></a>
**MISOL 14**

$n$ butun soniga oid quyidagi tasdiqlar ekvivalent ekanligini ko’rsating: $$\begin{aligned}
p_1 &: \text{$n$ juft.} \\
p_2 &: \text{$n - 1$ toq.} \\
p_3 &: \text{$n^2$ juft.}
\end{aligned}$$

*Yechilishi:* Biz ushbu uchta tasdiq ekvivalent ekanligini $p_1 \rightarrow p_2$, $p_2 \rightarrow p_3$ va $p_3 \rightarrow p_1$ shartli tasdiqlar to’g’ri ekanligini ko’rsatish orqali isbotlaymiz.

Biz $p_1 \rightarrow p_2$ ekanligini ko’rsatish uchun to’g’ridan-to’g’ri isbotdan foydalanamiz. Faraz qilaylik, $n$ juft bo’lsin. U holda qandaydir $k$ butun son uchun $n = 2k$ bo’ladi. Natijada, $n - 1 = 2k - 1 = 2(k - 1) + 1$. Bu shuni anglatadiki, $n - 1$ toq, chunki u $2m + 1$ ko’rinishida, bu yerda $m = k - 1$ butun son.

Biz, shuningdek, $p_2 \rightarrow p_3$ ekanligini ko’rsatish uchun ham to’g’ridan-to’g’ri isbotdan foydalanamiz. Endi faraz qilaylik, $n - 1$ toq bo’lsin. U holda qandaydir $k$ butun son uchun $n - 1 = 2k + 1$ bo’ladi. Demak, $n = 2k + 2$ bo’lib, bundan $n^2 = (2k + 2)^2 = 4k^2 + 8k + 4 = 2(2k^2 + 4k + 2)$ kelib chiqadi. Bu shuni anglatadiki, $n^2$ soni $2k^2 + 4k + 2$ butun sonining ikkilanganiga teng va shuning uchun u juftdir.

$p_3 \rightarrow p_1$ ni isbotlash uchun biz kontrapozitsiya yordamida isbotlashdan foydalanamiz. Ya’ni, biz agar $n$ juft bo’lmasa, u holda $n^2$ ham juft bo’lmasligini isbotlaymiz. Bu agar $n$ toq bo’lsa, u holda $n^2$ toq bo’lishini isbotlash bilan bir xil, buni esa biz allaqachon 1-misolda bajarganmiz. Bu isbotni yakunlaydi.

---

**KONTR MISOLLAR** 6-mavzuda (predikatlar va kvantorlar) biz $\forall xP(x)$ ko’rinishidagi tasdiqning noto’g’ri ekanligini ko’rsatish uchun faqatgina bitta **qarshi misol** topishimiz kifoya ekanligini ta’kidlagan edik, ya’ni $P(x)$ noto’g’ri bo’ladigan $x$ ga misol topish. Biz noto’g’ri deb hisoblaydigan yoki barcha isbotlash urinishlari muvaffaqiyatsizlikka uchragan $\forall xP(x)$ ko’rinishidagi tasdiqqa duch kelganimizda, biz qarshi misol qidiramiz. Biz 15-misolda qarshi misollardan qanday foydalanishni ko’rsatamiz.

<a id="M07-L-EX-7.1-15"></a>
**MISOL 15**

“Har bir musbat butun son ikkita butun sonning kvadratlari yig’indisidir” degan tasdiq noto’g’ri ekanligini ko’rsating.

*Yechilishi:* Ushbu tasdiq noto’g’ri ekanligini ko’rsatish uchun biz qarshi misol qidiramiz, ya’ni ikkita butun sonning kvadratlari yig’indisi bo’lmagan ma’lum bir butun sonni topishimiz kerak. Qarshi misolni topish ko’p vaqt talab qilmaydi, chunki $3$ sonini ikkita butun sonning kvadratlari yig’indisi sifatida yozib bo’lmaydi. Buni ko’rsatish uchun shunga e’tibor beringki, $3$ dan oshmaydigan yagona to’la kvadratlar bu $0^2 = 0$ va $1^2 = 1$. Bundan tashqari, har biri $0$ yoki $1$ bo’lgan ikkita hadning yig’indisi sifatida $3$ ni hosil qilishning hech qanday iloji yo’q. Natijada, biz “Har bir musbat butun son ikkita butun sonning kvadratlari yig’indisidir” tasdig’i noto’g’ri ekanligini ko’rsatdik.

---

### 7.1.8 Isbotlardagi xatolar <a id="M07-L-7.1.8"></a>

Matematik isbotlarni qurishda yo’l qo’yiladigan ko’plab keng tarqalgan xatolar mavjud. Biz bu yerda ularning ba’zilarini qisqacha ta’riflaymiz. Eng ko’p uchraydigan xatolar qatoriga arifmetika va elementar algebradagi xatolar kiradi. Hatto professional matematiklar ham, ayniqsa murakkab formulalar bilan ishlashda bunday xatolarga yo’l qo’yishadi. Qachonki siz bunday hisob-kitoblardan foydalansangiz, ularni iloji boricha diqqat bilan tekshirishingiz kerak. (Shuningdek, elementar algebraning muammoli jihatlarini, ayniqsa 7.2-paragrafni o’rganishdan oldin, takrorlab olishingiz kerak.)

Matematik isbotning har bir qadami to’g’ri bo’lishi va xulosa undan oldingi qadamlardan mantiqiy ravishda kelib chiqishi kerak. Ko’pgina xatolar oldingi qadamlardan mantiqan kelib chiqmaydigan qadamlarning kiritilishi natijasida yuzaga keladi. Bu 16–18-misollarda ko’rsatilgan.

<a id="M07-L-EX-7.1-16"></a>
**MISOL 16**

$1 = 2$ ekanligini ko’rsatuvchi ushbu mashhur, go’yoki “isbot”dagi xato nima?

*“Isbot”*: Biz quyidagi qadamlardan foydalanamiz, bu yerda $a$ va $b$ ikkita o’zaro teng musbat butun sonlar.

|                                 |                                                                                       |
|:--------------------------------|:--------------------------------------------------------------------------------------|
| **Qadam**                       | **Sabab**                                                                             |
| 1\. $a = b$                     | Berilgan                                                                              |
| 2\. $a^2 = ab$                  | \(1\) ning ikkala tomonini $a$ ga ko’paytirish                                        |
| 3\. $a^2 - b^2 = ab - b^2$      | \(2\) ning ikkala tomonidan $b^2$ ni ayirish                                          |
| 4\. $(a - b)(a + b) = b(a - b)$ | \(3\) ning ikkala tomonini ko’paytuvchilarga ajratish                                 |
| 5\. $a + b = b$                 | \(4\) ning ikkala tomonini $a - b$ ga bo’lish                                         |
| 6\. $2b = b$                    | $a = b$ bo’lganligi sababli (5) da $a$ ning o’rniga $b$ ni qo’yish va soddalashtirish |
| 7\. $2 = 1$                     | \(6\) ning ikkala tomonini $b$ ga bo’lish                                             |

*Yechilishi:* Ikkala tomonni $a - b$ ga bo’lgan 5-qadamdan tashqari barcha qadamlar to’g’ri. Xato shundaki, $a - b$ nolga teng; tenglamaning ikkala tomonini bir xil miqdorga bo’lish, agar ushbu miqdor nolga teng bo’lmasa, o’rinli hisoblanadi.

---

<a id="M07-L-EX-7.1-17"></a>
**MISOL 17**

Ushbu “isbot”dagi xato nima?

“Teorema”: Agar $n^2$ musbat bo’lsa, u holda $n$ musbat.

*“Isbot”*: Faraz qilaylik, $n^2$ musbat bo’lsin. “Agar $n$ musbat bo’lsa, u holda $n^2$ musbat bo’ladi” shartli tasdig’i to’g’ri bo’lganligi sababli, biz $n$ musbat degan xulosaga kelishimiz mumkin.

*Yechilishi:* $P(n)$ – “$n$ musbat” va $Q(n)$ – “$n^2$ musbat” bo’lsin. U holda bizning gipotezamiz $Q(n)$ bo’ladi. “Agar $n$ musbat bo’lsa, u holda $n^2$ musbat” tasdig’i bu $\forall n(P(n) \rightarrow Q(n))$ tasdig’idir. $Q(n)$ gipotezasi va $\forall n(P(n) \rightarrow Q(n))$ tasdig’idan biz $P(n)$ xulosasini chiqara olmaymiz, chunki biz to’g’ri xulosa chiqarish qoidasidan foydalanmayapmiz. Buning o’rniga, bu xulosani tasdiqlash mantiqiy xatosiga (fallacy of affirming the conclusion) misoldir. Qarshi misol sifatida $n = -1$ ni olish mumkin, uning uchun $n^2 = 1$ musbat, ammo $n$ ning o’zi manfiy.

---

<a id="M07-L-EX-7.1-18"></a>
**MISOL 18**

Ushbu “isbot”dagi xato nima?

“Teorema”: Agar $n$ musbat bo’lmasa, u holda $n^2$ musbat emas. (Bu 17-misoldagi “teorema”ning kontrapozitividir.)

*“Isbot”*: Faraz qilaylik, $n$ musbat bo’lmasin. “Agar $n$ musbat bo’lsa, u holda $n^2$ musbat bo’ladi” shartli tasdig’i to’g’ri bo’lganligi sababli, biz $n^2$ musbat emas degan xulosaga kelishimiz mumkin.

*Yechilishi:* $P(n)$ va $Q(n)$ tasdiqlar 17-misol yechimidagi kabi bo’lsin. U holda bizning gipotezamiz $\neg P(n)$ bo’ladi va “Agar $n$ musbat bo’lsa, u holda $n^2$ musbat bo’ladi” tasdig’i $\forall n(P(n) \rightarrow Q(n))$ tasdig’idir. $\neg P(n)$ gipotezasi va $\forall n(P(n) \rightarrow Q(n))$ tasdig’idan biz $\neg Q(n)$ xulosasini chiqara olmaymiz, chunki biz to’g’ri xulosa chiqarish qoidasidan foydalanmayapmiz. Buning o’rniga, bu gipotezani inkor etish mantiqiy xatosiga (fallacy of denying the hypothesis) misoldir. 17-misoldagi kabi $n = -1$ holati qarshi misol bo’ladi.

---

Va nihoyat, biz ayniqsa qo’pol bo’lgan bir xato turini qisqacha muhokama qilamiz. Ko’pgina noto’g’ri argumentlar **masalani chetlab o’tish** (begging the question) deb ataladigan mantiqiy xatoga asoslanadi. Bu xatolik isbotning bir yoki bir nechta qadamlari isbotlanayotgan tasdiqning to’g’riligiga asoslanganda yuzaga keladi. Boshqacha aytganda, ushbu xatolik tasdiqning o’zidan yoki unga ekvivalent bo’lgan tasdiqdan foydalanib isbotlanganda kelib chiqadi. Shuning uchun ham bu mantiqiy xato **aylanma mantiq** (circular reasoning) deb ham ataladi.

<a id="M07-L-EX-7.1-19"></a>
**MISOL 19**

Quyidagi argument to’g’rimi? U qachonki $n^2$ juft butun son bo’lsa, $n$ ham juft butun son bo’lishini ko’rsatishi kutilgan.

Faraz qilaylik, $n^2$ juft bo’lsin. U holda qandaydir $k$ butun son uchun $n^2 = 2k$ bo’ladi. Qandaydir $l$ butun son uchun $n = 2l$ bo’lsin. Bu $n$ ning juft ekanligini ko’rsatadi.

*Yechilishi:* Ushbu argument noto’g’ri. Isbotda “qandaydir $l$ butun son uchun $n = 2l$ bo’lsin” degan tasdiq uchraydi. Biroq, $n$ ni qandaydir $l$ butun son uchun $2l$ ko’rinishida yozish mumkinligini ko’rsatuvchi hech qanday asos (argument) keltirilmagan. Bu aylanma mantiqdir, chunki ushbu tasdiq isbotlanishi kerak bo’lgan tasdiqqa, ya’ni “$n$ juft” degan tasdiqqa ekvivalentdir. Natijaning o’zi to’g’ri; faqatgina isbotlash usuli noto’g’ri.

---

Isbotlarda xato qilish — bu o’rganish jarayonining bir qismidir. Siz yo’l qo’ygan xatoni boshqa birov topganda, qayerda xato qilganingizni diqqat bilan tahlil qilishingiz va xuddi shu xatoni qayta takrorlamasligingizga ishonch hosil qilishingiz kerak. Hatto professional matematiklar ham isbotlarda xatolarga yo’l qo’yishadi. Muhim natijalarning bir nechta noto’g’ri isbotlari ulardagi nozik xatolar topilguniga qadar ko’p yillar davomida odamlarni adashtirib kelgan.

### 7.1.9 Bu faqat boshlanishi <a id="M07-L-7.1.9"></a>

Biz endi isbotlash usullarining asosiy arsenalini ishlab chiqdik. Keyingi paragrafda barcha musbat butun sonlar uchun o’rinli bo’lgan natijalarni isbotlashning asosiy vositasi — **matematik induksiya**ni kiritamiz.

Ushbu bo’limda biz $\forall x(P(x) \rightarrow Q(x))$ ko’rinishidagi teoremalarni isbotlash uchun bir nechta usullarni, shu jumladan to’g’ridan-to’g’ri isbotlar va kontrapozitsiya yordamida isbotlarni kiritdik. Bu turdagi shunday ko’plab teoremalar mavjudki, ularning isbotlarini teoremaning gipotezalari va atamalarining ta’riflari ustida bevosita ishlash orqali qurish oson. Biroq, ko’pincha kontrapozitsiya yordamida isbotlash yoki qarama-qarshilik yordamida isbotlash, yoxud boshqa biror isbotlash usulidan oqilona foydalanmasdan turib teoremani isbotlash qiyin kechadi. Isbotlarni qurish — bu faqat tajriba orqali, jumladan isbotlar yozish, isbotlaringizni tanqidiy tahlil qildirish, shuningdek boshqalarning isbotlarini o’qish va tahlil qilish orqali o’rganish mumkin bo’lgan san’atdir.

### 7.1.10 Mashqlar <a id="M07-L-7.1.10"></a>

1.  Ikkita toq butun sonning yig’indisi juft ekanligini ko’rsatish uchun to’g’ridan-to’g’ri isbotdan foydalaning.

2.  Ikkita juft butun sonning yig’indisi juft ekanligini ko’rsatish uchun to’g’ridan-to’g’ri isbotdan foydalaning.

3.  To’g’ridan-to’g’ri isbot yordamida juft sonning kvadrati juft son ekanligini ko’rsating.

4.  To’g’ridan-to’g’ri isbot yordamida juft sonning additiv teskarisi yoki manfiysi juft son ekanligini ko’rsating.

5.  Agar $m + n$ va $n + p$ juft butun sonlar bo’lsa (bu yerda $m, n,$ va $p$ butun sonlar), u holda $m + p$ juft ekanligini isbotlang. Qanday isbot turidan foydalandingiz?

6.  Ikkita toq sonning ko’paytmasi toq ekanligini ko’rsatish uchun to’g’ridan-to’g’ri isbotdan foydalaning.

7.  Har bir toq butun son ikkita kvadratning ayirmasi ekanligini ko’rsatish uchun to’g’ridan-to’g’ri isbotdan foydalaning.

8.  Agar $n$ to’la kvadrat bo’lsa, u holda $n + 2$ to’la kvadrat emasligini isbotlang.

9.  Agar $n$ butun son va $3n + 2$ juft bo’lsa, u holda $n$ juft ekanligini quyidagilardan foydalanib isbotlang:

    1.  kontrapozitsiya yordamida isbotlash.

    2.  qarama-qarshilik yordamida isbotlash.

10. Agar $n$ butun son va $n^5 + 5$ toq bo’lsa, u holda $n$ juft ekanligini quyidagilardan foydalanib isbotlang:

    1.  kontrapozitsiya yordamida isbotlash.

    2.  qarama-qarshilik yordamida isbotlash.

<!-- -->

11. Agar $n$ butun son va $n^2$ toq bo’lsa, u holda $n$ toq ekanligini isbotlang.

12. Agar $n$ butun son va $n^2$ juft bo’lsa, u holda $n$ juft ekanligini isbotlang.

13. Agar $x$ ratsional va $x \neq 0$ bo’lsa, u holda $1/x$ ratsional ekanligini isbotlang.

14. Agar $x, y,$ va $z$ butun sonlar hamda $x + y + z$ toq bo’lsa, u holda $x, y,$ va $z$ lardan kamida bittasi toq ekanligini isbotlang.

15. $x$ va $y$ haqiqiy sonlar uchun $x + y \ge 2$ bo’lsa, u holda $x \ge 1$ yoki $y \ge 1$ ekanligini ko’rsatish uchun kontrapozitsiya yordamida isbotlashdan foydalaning.

16. Agar $m$ va $n$ butun sonlar va $mn$ juft bo’lsa, u holda $m$ juft yoki $n$ juft ekanligini isbotlang.

17. Agar $n$ butun son va $n^3 + 5$ toq bo’lsa, u holda $n$ juft ekanligini quyidagilardan foydalanib ko’rsating:

    1.  kontrapozitsiya yordamida isbotlash.

    2.  qarama-qarshilik yordamida isbotlash.

18. Agar $n$ butun son va $3n + 2$ juft bo’lsa, u holda $n$ juft ekanligini qarama-qarshilik yordamida isbotlash orqali ko’rsating.

19. $P(n)$ mulohaza “$n > 1$ bo’lgan musbat butun son bo’lsa, u holda $n^2 > n$” bo’lsin. $P(0)$ mulohazani isbotlang. Qanday isbot turidan foydalandingiz?

20. $P(n)$ mulohaza “$n$ musbat butun son bo’lsa, u holda $n^2 \ge n$” bo’lsin. $P(1)$ mulohazani isbotlang. Qanday isbot turidan foydalandingiz?

21. $P(n)$ mulohaza “$a$ va $b$ musbat haqiqiy sonlar bo’lsa, u holda $(a+b)^n \ge a^n + b^n$” bo’lsin. $P(1)$ to’g’ri ekanligini isbotlang. Qanday isbot turidan foydalandingiz?

22. Agar faqat ko’k va qora paypoqlar solingan tortmadan uchta paypoq olsangiz, siz albatta bir juft ko’k yoki bir juft qora paypoq olishingizni ko’rsating.

23. Ixtiyoriy tanlangan 64 kunning kamida o’ntasi haftaning bir xil kuniga to’g’ri kelishini ko’rsating.

24. Ixtiyoriy tanlangan 25 kunning kamida uchtasi yilning bir xil oyiga to’g’ri kelishini ko’rsating.

25. $r^3 + r + 1 = 0$ bo’ladigan hech qanday ratsional $r$ soni yo’qligini ko’rsatish uchun qarama-qarshilik yordamida isbotlashdan foydalaning.

26. Agar $n$ musbat butun son bo’lsa, $n$ juft bo’lishi uchun faqat va faqat $7n + 4$ juft bo’lishi kerakligini isbotlang.

27. Agar $n$ musbat butun son bo’lsa, $n$ toq bo’lishi uchun faqat va faqat $5n + 6$ toq bo’lishi kerakligini isbotlang.

28. $m^2 = n^2$ bo’lishi uchun faqat va faqat $m = n$ yoki $m = -n$ bo’lishini isbotlang.

29. Agar $m$ va $n$ butun sonlar uchun $mn = 1$ bo’lsa, u holda yoki $m=1$ va $n=1$, yoki $m=-1$ va $n=-1$ ekanligini isbotlang yoki inkor qiling.

30. Haqiqiy $a$ va $b$ sonlari uchun quyidagi uchta tasdiq ekvivalent ekanligini ko’rsating: (i) $a$ soni $b$ dan kichik, (ii) $a$ va $b$ ning o’rta arifmetigi $a$ dan katta, (iii) $a$ va $b$ ning o’rta arifmetigi $b$ dan kichik.

31. $x$ butun soni haqidagi quyidagi tasdiqlar ekvivalent ekanligini ko’rsating: (i) $3x + 2$ juft, (ii) $x + 5$ toq, (iii) $x^2$ juft.

32. Haqiqiy $x$ soni haqidagi quyidagi tasdiqlar ekvivalent ekanligini ko’rsating: (i) $x$ ratsional, (ii) $x/2$ ratsional, (iii) $3x - 1$ ratsional.

33. Haqiqiy $x$ soni haqidagi quyidagi tasdiqlar ekvivalent ekanligini ko’rsating: (i) $x$ irratsional, (ii) $3x + 2$ irratsional, (iii) $x/2$ irratsional.

34. $\sqrt{2x^2 - 1} = x$ tenglamasining yechimlarini topish uchun keltirilgan ushbu muhokama to’g’rimi? (1) $\sqrt{2x^2 - 1} = x$ berilgan; (2) (1) ning ikkala tomonini kvadratga ko’tarib, $2x^2 - 1 = x^2$ hosil qilinadi; (3) (2) ning ikkala tomonidan $x^2$ ayirib, $x^2 - 1 = 0$ hosil qilinadi; (4) (3) ning chap tomonini ko’paytuvchilarga ajratib, $(x - 1)(x + 1) = 0$ hosil qilinadi; (5) $x = 1$ yoki $x = -1$, bu $ab = 0$ dan $a = 0$ yoki $b = 0$ kelib chiqishi asosida xulosa qilinadi.

35. $\sqrt{x+3} = 3 - x$ tenglamasini yechish bo’yicha quyidagi qadamlar to’g’rimi? (1) $\sqrt{x+3} = 3 - x$ berilgan; (2) (1) ning ikkala tomonini kvadratga ko’tarish orqali $x + 3 = x^2 - 6x + 9$ hosil qilinadi; (3) (2) ning ikkala tomonidan $x + 3$ ni ayirib, $x^2 - 7x + 6 = 0$ olinadi; (4) (3) ning chap tomonini ko’paytuvchilarga ajratib, $(x - 1)(x - 6) = 0$ olinadi; (5) $ab = 0$ dan $a = 0$ yoki $b = 0$ kelib chiqishi xossasiga ko’ra $x = 1$ yoki $x = 6$ bo’ladi.

36. $p_1, p_2, p_3,$ va $p_4$ mulohazalarning ekvivalent ekanligini $p_1 \leftrightarrow p_4$, $p_2 \leftrightarrow p_3$, va $p_1 \leftrightarrow p_3$ ekvivalentliklarini ko’rsatish orqali isbotlash mumkinligini ko’rsating.

37. $p_1, p_2, p_3, p_4,$ va $p_5$ mulohazalarning ekvivalent ekanligini $p_1 \rightarrow p_4, p_3 \rightarrow p_1, p_4 \rightarrow p_2, p_2 \rightarrow p_5,$ va $p_5 \rightarrow p_3$ shartli tasdiqlarning to’g’riligini isbotlash orqali ko’rsatish mumkinligini isbotlang.

38. Har bir musbat butun sonni uchta butun sonning kvadratlari yig’indisi sifatida yozish mumkinligi haqidagi tasdiqqa qarshi misol toping.

39. $a_1, a_2, \dots, a_n$ haqiqiy sonlaridan kamida bittasi ushbu sonlarning o’rta arifmetigiga teng yoki undan katta ekanligini isbotlang. Qanday isbot turidan foydalandingiz?

40. Agar dastlabki 10 ta musbat butun son aylanma bo’ylab ixtiyoriy tartibda joylashtirilsa, aylana bo’ylab ketma-ket joylashgan uchta butun sonning yig’indisi 17 ga teng yoki undan katta bo’lishini ko’rsatish uchun 39-mashqdan foydalaning.

41. Agar $n$ butun son bo’lsa, quyidagi to’rtta tasdiq ekvivalent ekanligini isbotlang: (i) $n$ juft, (ii) $n+1$ toq, (iii) $3n+1$ toq, (iv) $3n$ juft.

42. $n$ butun soni haqidagi quyidagi to’rtta tasdiq ekvivalent ekanligini isbotlang: (i) $n^2$ toq, (ii) $1 - n$ juft, (iii) $n^3$ toq, (iv) $n^2 + 1$ juft.

## 7.2-§. Matematik Induksiya <a id="M07-L-7.2"></a>

### 7.2.1 Kirish <a id="M07-L-7.2.1"></a>

Faraz qilaylik, 7.2.1-rasmda ko’rsatilganidek, bizda cheksiz narvon bor va biz ushbu narvonning har bir pog’onasiga chiqa olish-olmasligimizni bilmoqchimiz. Bizga ikkita narsa ma’lum:

1.  Biz narvonning **birinchi pog’onasiga** chiqa olamiz.

2.  Agar biz narvonning **ma’lum bir pog’onasiga** chiqa olsak, u holda biz **keyingi pog’onaga** ham chiqa olamiz.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M07-L-FIG-7.2.1"></a>
*Rasm 7.2.1: Cheksiz narvon: birinchi pog’onaga chiqa olamiz va har bir pog’onadan keyingisiga o’ta olamiz.*
</p>
</figure>

Biz har bir pog’onaga chiqa olamiz deb xulosa qila olamiz-mi? (1) ga ko’ra, biz narvonning birinchi pog’onasiga chiqa olishimizni bilamiz. Bundan tashqari, birinchi pog’onaga chiqa olganimiz sababli, (2) ga ko’ra, biz ikkinchi pog’onaga ham chiqa olamiz; u birinchi pog’onadan keyingi pog’onadir. (2) ni yana bir bor qo’llab, ikkinchi pog’onaga chiqa olganimiz uchun uchinchi pog’onaga ham chiqa olishimizni ko’rsatish mumkin. Shu tarzda davom etib, biz to’rtinchi, beshinchi va hokazo pog’onalarga chiqa olishimizni ko’rsata olamiz.

Masalan, (2)-shartni 100 marta qo’llaganimizdan so’ng, biz 101-pog’onaga chiqa olishimizni bilib olamiz. Ammo biz ushbu cheksiz narvonning **har bir** pog’onasiga chiqa olishimiz haqida xulosa qila olamiz-mi?

Javob — ha. Buni biz **matematik induksiya** deb ataladigan muhim isbotlash usuli yordamida tekshirishimiz mumkin. Ya’ni, biz narvonning $n$-pog’onasiga chiqa olishimiz haqidagi tasdiq barcha musbat butun $n$ sonlari uchun o’rinli ekanligini ko’rsatishimiz mumkin.

Matematik induksiya — bu turdagi tasdiqlarni isbotlashda qo’llaniladigan o’ta muhim isbotlash usulidir. Ushbu bo’limda, bobning keyingi qismlarida va keyingi boblarda ko’rib chiqishimizcha, matematik induksiya turli xil diskret obektlar haqidagi natijalarni isbotlashda keng qo’llaniladi. Masalan, u algoritmlarning murakkabligi, ma’lum turdagi kompyuter dasturlarining to’g’riligi, graflar va daraxtlar haqidagi teoremalar, shuningdek, ko’plab ayniyatlar va tengsizliklarni isbotlash uchun ishlatiladi.

Ushbu bo’limda biz matematik induksiyaning qanday qo’llanilishini va nima uchun u asosli isbotlash usuli ekanligini bayon qilamiz. Shuni ta’kidlash juda muhimki, matematik induksiya faqat boshqa usul bilan olingan natijalarni isbotlash uchungina ishlatilishi mumkin. U formulalar yoki teoremalarni *kashf qilish* vositasi *emas*.

### 7.2.2 Matematik Induksiya <a id="M07-L-7.2.2"></a>

Umuman olganda, matematik induksiya [^1] barcha musbat butun $n$ sonlari uchun $P(n)$ mulohazasi to’g’ri ekanligini isbotlash uchun ishlatilishi mumkin, bu yerda $P(n)$ — mulohazaviy funksiya. Matematik induksiya orqali isbotlash ikki qismdan iborat: **induksiya asosi (bazasi)**, bunda biz $P(1)$ ning to’g’riligini ko’rsatamiz, va **induktiv qadam**, bunda biz barcha musbat butun $k$ sonlari uchun, agar $P(k)$ to’g’ri bo’lsa, u holda $P(k+1)$ ham to’g’ri ekanligini ko’rsatamiz.

> **MATEMATIK INDUKSIYA PRINSIPI**  
> Barcha musbat butun $n$ sonlari uchun $P(n)$ to’g’ri ekanligini isbotlash uchun (bu yerda $P(n)$ — mulohazaviy funksiya), biz ikki bosqichni bajaramiz:
>
> **INDUKSIYA ASOSI:** Biz $P(1)$ ning to’g’riligini tekshiramiz.
>
> **INDUKTIV QADAM:** Biz barcha musbat butun $k$ sonlari uchun $P(k) \to P(k+1)$ shartli mulohazasi to’g’ri ekanligini ko’rsatamiz.

Matematik induksiya prinsipi yordamida isbotning induktiv qadamini yakunlash uchun biz ixtiyoriy musbat butun $k$ uchun $P(k)$ to’g’ri deb faraz qilamiz va ushbu faraz ostida $P(k+1)$ ham to’g’ri bo’lishi kerakligini ko’rsatamiz. $P(k)$ to’g’ri degan faraz **induktiv faraz** deb ataladi.

Mantiqiy xulosa qoidasi sifatida ifodalanganda, ushbu isbotlash usulini quyidagicha yozish mumkin:

$$(P(1) \wedge \forall k(P(k) \to P(k+1))) \to \forall n P(n)$$

Barcha musbat butun $n$ sonlari uchun $P(n)$ ning to’g’riligini isbotlashda asosiy va induktiv qadamlarni bajarganimizdan so’ng, biz $P(1)$ ning to’g’ri ekanligini bilamiz. Aynan shu narsa induksiya asosida (bazada) ko’rsatiladi. Biz $P(2)$ ning to’g’riligi haqida xulosa qila olamiz, chunki biz $P(1)$ ning to’g’riligini bilamiz va induktiv qadamdan bizga $P(1) \to P(2)$ ekanligi ma’lum. Bundan tashqari, biz $P(3)$ ham to’g’ri ekanligini bilamiz, chunki $P(2)$ to’g’ri va induktiv qadamdan bizga $P(2) \to P(3)$ ekanligi ma’lum. Shu yo’nalishda chekli sondagi implikatsiyalardan foydalanib davom etib, biz har qanday aniq musbat butun $n$ soni uchun $P(n)$ to’g’ri ekanligini ko’rsatishimiz mumkin.

TARIXIY ESLATMA Matematik induksiyaning birinchi ma’lum qo’llanilishi o’n oltinchi asr matematigi Franchesko Mauroliko (1494–1575) ishlarida uchraydi. Mauroliko klassik matematika asarlari haqida ko’p yozgan va geometriya hamda optika sohalariga katta hissa qo’shgan. O’zining *Arithmeticorum Libri Duo* kitobida Mauroliko butun sonlarning turli xil xususiyatlarini ularning isbotlari bilan birga taqdim etgan. Ushbu xususiyatlarning ba’zilarini isbotlash uchun u matematik induksiya usulini ishlab chiqqan. Uning ushbu kitobdagi birinchi qo’llagan isboti — dastlabki $n$ ta toq musbat butun sonlarning yig’indisi $n^2$ ga tengligini isbotlash edi. Avgust de Morgan 1838-yilda matematik induksiya yordamida rasmiy isbotlarning birinchi taqdimotini amalga oshirgan, shuningdek, “matematik induksiya” atamasini fanga kiritgan shaxs sifatida e’tirof etiladi. Maurolikoning isbotlari norasmiy bo’lgan va u hech qachon “induksiya” so’zini ishlatmagan.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M07-L-FIG-7.2.2"></a>
*Rasm 7.2.2: Matematik induksiyaning ishlashini dominolar yordamida tasvirlash.*
</p>
</figure>

**MATEMATIK INDUKSIYA QANDAY ISHLASHINI ESLAB QOLISH YO’LLARI**  
Cheksiz narvon va uning pog’onalariga chiqish qoidalari haqida o’ylash sizga matematik induksiya qanday ishlashini eslab qolishga yordam beradi. E’tibor bering, cheksiz narvon uchun (1) va (2) tasdiqlar, mos ravishda, barcha musbat butun $n$ sonlari uchun $P(n)$ to’g’ri ekanligini isbotlashdagi induksiya asosi va induktiv qadamdir (bu yerda $P(n)$ — biz narvonning $n$-pog’onasiga chiqa olishimiz haqidagi tasdiq). Natijada, biz har bir pog’onaga chiqa olishimiz haqida xulosa qilish uchun matematik induksiyani qo’llashimiz mumkin.

Matematik induksiya prinsipini tasvirlashning yana bir usuli — $1, 2, 3, \dots, n, \dots$ deb belgilangan va har biri tik turgan cheksiz dominolar qatorini tasavvur qilishdir. Aytaylik, $P(n)$ — $n$-chi domino ag’darilganligi haqidagi mulohaza bo’lsin. Agar birinchi domino ag’darilsa — ya’ni, agar $P(1)$ to’g’ri bo’lsa — va agar har gal $k$-chi domino ag’darilganda, u o’zidan keyingi $(k+1)$-chi dominoni ham ag’darib yuborsa — ya’ni, barcha musbat butun $k$ sonlari uchun $P(k) \to P(k+1)$ to’g’ri bo’lsa — u holda barcha dominolar ag’dariladi. Bu 7.2.2-rasmda tasvirlangan.

### 7.2.3 Nima uchun Matematik Induksiya Asosli <a id="M07-L-7.2.3"></a>

Nima uchun matematik induksiya isbotlashning asosli usuli hisoblanadi? Buning sababi musbat butun sonlar to’plami uchun aksioma sifatida qabul qilinadigan **to’la tartiblanganlik xossasi** bilan bog’liq bo’lib, u musbat butun sonlar to’plamining har qanday bo’sh bo’lmagan qism to’plami eng kichik elementga ega ekanligini ta’kidlaydi. Shunday qilib, faraz qilaylik, biz $P(1)$ to’g’ri ekanligini va $P(k) \to P(k + 1)$ mulohazasi barcha musbat butun $k$ sonlari uchun to’g’riligini bilamiz. $P(n)$ barcha musbat butun $n$ sonlari uchun to’g’ri bo’lishi kerakligini ko’rsatish uchun, $P(n)$ yolg’on bo’ladigan kamida bitta musbat butun $n$ soni mavjud deb faraz qilaylik. U holda $P(n)$ yolg’on bo’ladigan musbat butun $n$ sonlarining $S$ to’plami bo’sh emas. Shunday qilib, to’la tartiblanganlik xossasiga ko’ra, $S$ eng kichik elementga ega, uni $m$ deb belgilaymiz. Bizga ma’lumki, $m$ $1$ bo’la olmaydi, chunki $P(1)$ to’g’ri. $m$ musbat va $1$ dan katta bo’lganligi sababli, $m - 1$ musbat butun sondir. Bundan tashqari, $m - 1$ soni $m$ dan kichik bo’lganligi sababli, u $S$ da emas, shuning uchun $P(m - 1)$ to’g’ri bo’lishi kerak. $P(m - 1) \to P(m)$ shartli mulohazasi ham to’g’ri bo’lganligi sababli, $P(m)$ to’g’ri bo’lishi shart. Bu $m$ ning tanlanishiga zid keladi. Demak, $P(n)$ har bir musbat butun $n$ soni uchun to’g’ri bo’lishi kerak.

***Izoh:*** Biz musbat butun sonlar uchun to’la tartiblanganlik xossasini aksioma sifatida qabul qilamiz. Biz matematik induksiya asosli isbotlash usuli ekanligini isbotladik. Buning o’rniga biz matematik induksiya prinsipini aksioma sifatida olib, musbat butun sonlar to’la tartiblangan ekanligini isbotlashimiz mumkin edi. Ya’ni, musbat butun sonlar uchun to’la tartiblanganlik xossasi va matematik induksiya prinsipi ekvivalentdir.

### 7.2.4 To’g’ri Induksiya Asosini Tanlash <a id="M07-L-7.2.4"></a>

Matematik induksiya “$P(n)$ barcha musbat butun $n$ sonlari uchun to’g’ri” ko’rinishidagidan boshqa teoremalarni isbotlash uchun ham ishlatilishi mumkin. Ko’pincha biz $P(n)$ ning $n = b, b+1, b+2, \dots$ uchun to’g’riligini ko’rsatishimiz kerak bo’ladi, bu yerda $b$ soni $1$ dan farqli butun son. Buni amalga oshirish uchun matematik induksiyadan foydalanishimiz mumkin, modomiki induksiya asosida $P(1)$ ni $P(b)$ ga almashtirsak. Boshqacha aytganda, $1$ dan farqli butun $b$ soni uchun $P(n)$ ning $n = b, b+1, b+2, \dots$ larda to’g’riligini ko’rsatishda matematik induksiyadan foydalanish uchun biz induksiya asosi qadamida $P(b)$ to’g’riligini ko’rsatamiz. Induktiv qadamda esa $P(k) \to P(k+1)$ shartli mulohazasi $k = b, b+1, b+2, \dots$ uchun to’g’ri ekanligini ko’rsatamiz. E’tibor bering, $b$ manfiy, nol yoki musbat bo’lishi mumkin. Oldin ishlatganimiz domino o’xshatishiga asoslanib, biz $b$-chi dominoni yiqitishdan (induksiya asosi) boshlaymiz deb tasavvur qiling va har bir domino yiqilganda, u keyingi dominoni yiqitadi (induktiv qadam).

Biz bu tushunchani 3-misolda ko’rsatib o’tamiz, unda yig’indi formulasi barcha nomanfiy butun sonlar uchun o’rinli ekanligi ta’kidlanadi. Ushbu misolda biz $P(n)$ $n = 0, 1, 2, \dots$ uchun to’g’ri ekanligini isbotlashimiz kerak. Shuning uchun, 3-misoldagi induksiya asosi qadami $P(0)$ to’g’ri ekanligini ko’rsatadi.

### 7.2.5 Matematik Induksiya yordamida isbotlash bo’yicha ko’rsatmalar <a id="M07-L-7.2.5"></a>

1–7-misollar turli xil teoremalar to’plamini isbotlash uchun matematik induksiyadan qanday foydalanishni ko’rsatib beradi. Ushbu misollarning har biri matematik induksiya yordamida isbotlash uchun zarur bo’lgan barcha elementlarni o’z ichiga oladi. Shuningdek, biz matematik induksiya yordamida qilingan xato isbot misolini ham keltiramiz. Ushbu isbotlarni berishdan oldin, biz matematik induksiya yordamida to’g’ri isbotlarni tuzish uchun ba’zi foydali ko’rsatmalarni taqdim etamiz.

*Matematik Induksiya yordamida isbotlash uchun shablon*

1.  Isbotlanishi kerak bo’lgan tasdiqni tayinlangan butun $b$ soni uchun “barcha $n \ge b$ lar uchun, $P(n)$” shaklida ifodalang. “Barcha musbat butun $n$ sonlari uchun $P(n)$” shaklidagi tasdiqlar uchun $b = 1$ deb oling, va “barcha nomanfiy butun $n$ sonlari uchun $P(n)$” shaklidagi tasdiqlar uchun $b = 0$ deb oling. Tengsizliklar kabi $P(n)$ shaklidagi ba’zi tasdiqlar uchun, 6-misolda qilinganidek, $n$ ning kichik qiymatlarida $P(n)$ ning rostlik qiymatlarini tekshirish orqali $b$ ning mos qiymatini aniqlashingiz kerak bo’lishi mumkin.

2.  “Induksiya asosi” (Basis Step) so’zlarini yozing. Keyin $b$ ning to’g’ri qiymatidan foydalanilganiga e’tibor qaratgan holda $P(b)$ to’g’ri ekanligini ko’rsating. Bu isbotning birinchi qismini yakunlaydi.

3.  “Induktiv qadam” (Inductive Step) so’zlarini yozing va induktiv farazni “Faraz qilaylik, $P(k)$ ixtiyoriy tayinlangan $k \ge b$ butun soni uchun to’g’ri bo’lsin” shaklida bayon qiling va aniq ko’rsating.

4.  Induktiv faraz to’g’ri degan taxmin ostida nima isbotlanishi kerakligini bayon qiling. Ya’ni, $P(k + 1)$ nima deyishini yozib chiqing.

5.  $P(k)$ farazidan foydalanib, $P(k + 1)$ tasdig’ini isbotlang. (Odatda, bu matematik induksiya isbotining eng qiyin qismidir. Eng istiqbolli isbotlash strategiyasini tanlang va induktiv qadam isbotini qurish uchun induksiya farazidan qanday foydalanishni oldindan ko’ra biling. Shuningdek, isbotingiz $k \ge b$ bo’lgan barcha butun $k$ sonlari uchun o’rinli ekanligiga ishonch hosil qiling, isbot $k$ ning kichik qiymatlari, shu jumladan $k = b$ uchun ham ishlashiga e’tibor bering.)

6.  “Bu induktiv qadamni yakunlaydi” deyish kabi induktiv qadam xulosasini aniq ko’rsating.

7.  Induksiya asosi va induktiv qadamni tugatgandan so’ng, xulosani, ya’ni “Matematik induksiyaga ko’ra, barcha $n \ge b$ butun sonlari uchun $P(n)$ to’g’ri” ekanligini bayon qiling.

O’quvchilar shablonda tasvirlangan qadamlar misollarning har birida qanday bajarilganligini ko’rishni foydali deb topadilar. Shuningdek, matematik induksiya yordamida isbotlashni talab qiladigan mashqlarning yechimlarida ushbu ko’rsatmalarga amal qilish foydali bo’ladi. Biz taqdim etgan ko’rsatmalar mashqlarda va ushbu bobning davomida biz kiritadigan matematik induksiyaning har bir varianti uchun moslashtirilishi mumkin.

### 7.2.6 Matematik induksiyaning yaxshi va yomon tomonlari <a id="M07-L-7.2.6"></a>

DIQQAT Siz teorema *nima uchun* to’g’ri ekanligi haqida zarracha tasavvurga ega bo’lmasangiz ham, uni matematik induksiya yordamida isbotlashingiz mumkin!

Uning qo’llanilishini o’rganishni boshlashdan oldin matematik induksiya haqida muhim bir jihatni ta’kidlash kerak. Matematik induksiyaning yaxshi tomoni shundaki, undan gipoteza ilgari surilgandan so’ng (va u to’g’ri bo’lsa) uni isbotlash uchun foydalanish mumkin. Uning yomon tomoni shundaki, undan yangi teoremalarni topish uchun foydalanib bo’lmaydi. Matematiklar ba’zida matematik induksiya orqali qilingan isbotlarni qoniqarsiz deb hisoblaydilar, chunki ular teoremalar nima uchun to’g’ri ekanligi haqida tushuncha bermaydi. Ko’pgina teoremalarni ko’p usullar bilan isbotlash mumkin, shu jumladan matematik induksiya bilan ham. Ushbu teoremalarning matematik induksiyadan boshqa usullar bilan isbotlari ko’pincha afzal ko’riladi, chunki ular olib keladigan tushunchalar mavjud.

### 7.2.7 Matematik induksiya yordamida isbotlash misollari <a id="M07-L-7.2.7"></a>

Ko’pgina teoremalar $P(n)$ barcha musbat butun $n$ sonlari uchun to’g’ri ekanligini ta’kidlaydi, bu yerda $P(n)$ — mulohazaviy funksiyadir. Matematik induksiya — bu turdagi teoremalarni isbotlash usulidir. Boshqacha qilib aytganda, matematik induksiyadan $\forall n P(n)$ ko’rinishidagi tasdiqlarni isbotlash uchun foydalanish mumkin, bu yerda aniqlanish sohasi musbat butun sonlar to’plamidir. Matematik induksiyadan juda keng turdagi teoremalarni isbotlash uchun foydalanish mumkin, ularning har biri xuddi shu shakldagi tasdiqdir. (Eslab qoling, ko’plab matematik tasdiqlar yashirin umumiylik kvantorini o’z ichiga oladi. “Agar $n$ musbat butun son bo’lsa, u holda $n^3 - n$ soni $3$ ga bo’linadi” tasdig’i bunga misoldir. Yashirin umumiylik kvantorini oshkora qilish “har bir musbat butun $n$ soni uchun $n^3 - n$ soni $3$ ga bo’linadi” degan tasdiqni beradi.)

Biz teoremalar matematik induksiya yordamida qanday isbotlanishini ko’rsatish uchun turli xil misollardan foydalanamiz. Biz isbotlaydigan teoremalar yig’indi formulalari, tengsizliklar, to’plamlar kombinatsiyalari uchun ayniyatlar, bo’linuvchanlik natijalari, algoritmlar haqidagi teoremalar va ba’zi boshqa ijodiy natijalarni o’z ichiga oladi. Ushbu bo’limda va keyingi bo’limlarda biz ko’plab boshqa turdagi natijalarni, shu jumladan kompyuter dasturlari va algoritmlarining to’g’riligini isbotlash uchun matematik induksiyani qo’llaymiz. Matematik induksiyadan bu yerdagi misollarga o’xshash, shuningdek, ulardan mutlaqo farq qiladigan juda ko’p turdagi teoremalarni isbotlash uchun foydalanish mumkin. (Ko’plab boshqa qiziqarli natijalarni David Gundersonning *Handbook of Mathematical Induction* kitobida topish mumkin.)

Induksiya orqali isbotlashlarda xatoga yo’l qo’yish uchun ko’plab imkoniyatlar mavjud. Biz ushbu paragraf oxirida va mashqlarda matematik induksiya yordamida qilingan noto’g’ri isbotlarni tasvirlab beramiz. Xatolarga yo’l qo’ymaslik uchun yuqorida keltirilgan shablonga amal qilishga harakat qiling.

**INDUKTIV FARAZ QAYERDA QO’LLANILGANINI KO’RISH** O’quvchiga ushbu bo’limdagi matematik induksiya isbotlarining har birini tushunishga yordam berish uchun, biz induktiv faraz qayerda qo’llanilganini qayd etamiz. Biz ushbu foydalanishni uch xil usulda ko’rsatamiz: matnda aniq eslatib o’tish orqali, tenglik belgisi yoki tengsizlik belgisi ustiga IH (inglizcha inductive hypothesis - induktiv faraz qisqartmasi) qisqartmasini kiritish orqali, yoki ko’p qatorli tasvirlashdagi qadam sababi sifatida induktiv farazni ko’rsatish orqali.

**YIG’INDI FORMULALARINI ISBOTLASH** Biz matematik induksiyadan bir nechta yig’indi formulalarini isbotlash uchun foydalanishdan boshlaymiz. Ko’rib turganimizdek, matematik induksiya bunday formulalarning o’rinli ekanligini isbotlash uchun juda mos keladi. Biroq, yig’indi formulalarini boshqa yo’llar bilan ham isbotlash mumkin. Bu ajablanarli emas, chunki teoremani isbotlashning ko’pincha turli xil usullari mavjud.

Yig’indi formulasini isbotlash uchun matematik induksiyadan foydalanishning asosiy kamchiligi shundaki, siz undan ushbu formulani keltirib chiqarish uchun ishlata olmaysiz. Ya’ni, uni matematik induksiya bilan isbotlashga urinishdan oldin formula sizda allaqachon mavjud bo’lishi kerak.

1–4-misollar yig’indi formulalarini isbotlashda matematik induksiyadan qanday foydalanishni ko’rsatib beradi. Biz 1-misolda matematik induksiya bilan isbotlaydigan birinchi yig’indi formulasi bu dastlabki $n$ ta musbat butun sonlarning yig’indisi uchun yopiq formuladir.

<a id="M07-L-EX-7.2-01"></a>
**MISOL 1**

Agar $n$ musbat butun son bo’lsa, u holda quyidagisini ko’rsating:

$$1 + 2 + \dots + n = \frac{n(n + 1)}{2}.$$

*Yechilishi:* $P(n)$ — dastlabki $n$ ta musbat butun sonlarning yig’indisi, $1 + 2 + \dots + n = \frac{n(n + 1)}{2}$, ya’ni $n(n + 1)/2$ ga teng ekanligi haqidagi mulohaza bo’lsin. $P(n)$ ning $n = 1, 2, 3, \dots$ uchun to’g’ri ekanligini isbotlash uchun biz ikkita narsani qilishimiz kerak. Ya’ni, biz $P(1)$ to’g’ri ekanligini va $P(k)$ bo’lganda $P(k + 1)$ kelib chiqishi shartli mulohazasi $k = 1, 2, 3, \dots$ uchun to’g’ri ekanligini ko’rsatishimiz kerak.

**INDUKSIYA ASOSI:** $P(1)$ to’g’ri, chunki $1 = \frac{1(1 + 1)}{2}$. (Ushbu tenglamaning chap tomoni 1 ga teng, chunki 1 birinchi musbat butun sonning yig’indisidir. O’ng tomoni esa $n(n + 1)/2$ ifodada $n$ ning o’rniga 1 qo’yish orqali topiladi.)

**INDUKTIV QADAM:** Induktiv faraz uchun biz ixtiyoriy musbat butun $k$ soni uchun $P(k)$ o’rinli deb faraz qilamiz. Ya’ni, quyidagicha faraz qilamiz:

$$1 + 2 + \dots + k = \frac{k(k + 1)}{2}.$$

Ushbu faraz ostida, $P(k + 1)$ ham to’g’ri ekanligini, ya’ni

$$1 + 2 + \dots + k + (k + 1) = \frac{(k + 1)[(k + 1) + 1]}{2} = \frac{(k + 1)(k + 2)}{2}$$ ham to’g’ri ekanligini ko’rsatish kerak.

Endi $P(k)$ to’g’ri degan faraz ostida $P(k + 1)$ ning o’rinli ekanligini qanday isbotlashimiz mumkinligini ko’rib chiqamiz. $P(k + 1)$ ning chap tomonidagi yig’indi $P(k)$ ning chap tomonidagi yig’indidan $k + 1$ ga ko’p ekanligini kuzatamiz. Bizning strategiyamiz induktiv qadamni yakunlash uchun $P(k)$ tenglamasining har ikki tomoniga $k + 1$ ni qo’shish va natijani algebraik soddalashtirish bo’ladi.

Endi induktiv qadam isbotiga qaytamiz. $P(k)$ tenglamasining har ikki tomoniga $k + 1$ qo’shsak, quyidagini olamiz:

$$\begin{aligned}
1 + 2 + \dots + k + (k + 1) &\stackrel{\text{IH}}{=} \frac{k(k + 1)}{2} + (k + 1) \\
&= \frac{k(k + 1) + 2(k + 1)}{2} \\
&= \frac{(k + 1)(k + 2)}{2}.
\end{aligned}$$

Bu so’nggi tenglama $P(k)$ to’g’ri degan faraz ostida $P(k + 1)$ ham to’g’ri ekanligini ko’rsatadi. Bu induktiv qadamni yakunlaydi.

Biz induksiya asosi va induktiv qadamni bajardik, shuning uchun matematik induksiyaga ko’ra $P(n)$ barcha musbat butun $n$ sonlari uchun to’g’ri ekanligini bilamiz. Ya’ni, biz barcha musbat butun $n$ sonlari uchun $1 + 2 + \dots + n = n(n + 1)/2$ ekanligini isbotladik.

---

Ta’kidlaganimizdek, matematik induksiya barcha musbat butun sonlar haqida teoremalarni topish uchun vosita emas. Aksincha, u bunday natijalar faraz qilinganidan keyin ularni isbotlash uchun isbotlash usulidir. 2-misolda, yig’indi formulasini isbotlash uchun matematik induksiyadan foydalanib, biz ham farazni shakllantiramiz va keyin uni isbotlaymiz.

<a id="M07-L-EX-7.2-02"></a>
**MISOL 2**

Dastlabki $n$ ta toq musbat butun sonlarning yig’indisi uchun formula faraz qiling. Keyin farazingizni matematik induksiya yordamida isbotlang.

*Yechilishi:* $n = 1, 2, 3, 4, 5$ uchun dastlabki $n$ ta toq musbat butun sonlarning yig’indilari quyidagicha:

$$\begin{aligned}
1 &= 1, & 1 + 3 &= 4, & 1 + 3 + 5 &= 9, \\
1 + 3 + 5 + 7 &= 16, & 1 + 3 + 5 + 7 + 9 &= 25.
\end{aligned}$$

Ushbu qiymatlardan dastlabki $n$ ta toq musbat butun sonlarning yig’indisi $n^2$ ga teng ekanligini, ya’ni $1 + 3 + 5 + \dots + (2n - 1) = n^2$ ekanligini faraz qilish mantiqan to’g’ri. Bizga ushbu farazning to’g’ri ekanligini isbotlash uchun usul kerak, agar u haqiqatan ham to’g’ri bo’lsa.

$P(n)$ bilan dastlabki $n$ ta toq musbat butun sonlarning yig’indisi $n^2$ ekanligi haqidagi mulohazani belgilaylik. Bizning farazimiz $P(n)$ barcha musbat butun $n$ sonlari uchun to’g’ri ekanligidan iborat. Ushbu farazni isbotlashda matematik induksiyadan foydalanish uchun biz avvalo induksiya asosini bajarishimiz kerak; ya’ni $P(1)$ to’g’ri ekanligini ko’rsatishimiz kerak. Keyin induktiv qadamni bajarishimiz kerak; ya’ni $P(k)$ to’g’ri deb faraz qilinganda $P(k + 1)$ ham to’g’ri ekanligini ko’rsatishimiz kerak. Endi biz ushbu ikkita qadamni bajarishga harakat qilamiz.

**INDUKSIYA ASOSI:** $P(1)$ birinchi (bitta) toq musbat butun sonning yig’indisi $1^2$ ekanligini ta’kidlaydi. Bu to’g’ri, chunki birinchi toq musbat butun sonning yig’indisi 1 ga teng. Induksiya asosi tugallandi.

**INDUKTIV QADAM:** Induktiv qadamni yakunlash uchun biz $P(k) \to P(k + 1)$ mulohazasi har bir musbat butun $k$ soni uchun to’g’ri ekanligini ko’rsatishimiz kerak. Buni amalga oshirish uchun avvalo induktiv farazni qabul qilamiz. Induktiv faraz — bu $P(k)$ ixtiyoriy musbat butun $k$ soni uchun to’g’ri ekanligi haqidagi tasdiqdir, ya’ni,

$$1 + 3 + 5 + \dots + (2k - 1) = k^2.$$

(E’tibor bering, $k$-chi toq musbat butun son $(2k - 1)$ ga teng, chunki bu butun son 1 ga 2 ni jami $k - 1$ marta qo’shish orqali hosil qilinadi.)

$\forall k(P(k) \to P(k+1))$ to’g’ri ekanligini ko’rsatish uchun, agar $P(k)$ to’g’ri bo’lsa (induktiv faraz), u holda $P(k+1)$ ham to’g’ri ekanligini ko’rsatishimiz kerak. E’tibor bering, $P(k+1)$ quyidagi mulohazadir:

$$1 + 3 + 5 + \dots + (2k - 1) + (2k + 1) = (k + 1)^2.$$

Induktiv qadamni tugatishdan oldin, biz strategiyani aniqlab olish uchun biroz to’xtalib o’tamiz. Matematik induksiya isbotining ushbu bosqichida $P(k+1)$ to’g’ri ekanligini ko’rsatish uchun induktiv farazdan foydalanish yo’lini izlash vaqti keldi. Bu yerda biz $1 + 3 + 5 + \dots + (2k - 1) + (2k + 1)$ ifoda o’zining dastlabki $k$ ta hadi $1 + 3 + 5 + \dots + (2k - 1)$ va oxirgi $2k + 1$ hadining yig’indisi ekanligini kuzatamiz. Shunday qilib, biz $1 + 3 + 5 + \dots + (2k - 1)$ qismini $k^2$ bilan almashtirish uchun induktiv farazimizdan foydalanishimiz mumkin.

Endi isbotimizga qaytamiz. Biz quyidagini ko’ramiz:

$$\begin{aligned}
&1 + 3 + \dots + (2k - 1) + (2k + 1) \\
&\quad= [1 + 3 + \dots + (2k - 1)] + (2k + 1) \\
&\quad\stackrel{\text{IH}}{=} k^2 + (2k + 1) = k^2 + 2k + 1 = (k + 1)^2.
\end{aligned}$$

Bu $P(k+1)$ tasdig’i $P(k)$ dan kelib chiqishini ko’rsatadi. E’tibor bering, biz dastlabki $k$ ta toq musbat butun sonlarning yig’indisini $k^2$ ga almashtirish uchun ikkinchi tenglikda $P(k)$ induktiv farazdan foydalandik.

Biz endi induksiya asosi va induktiv qadamni ham yakunladik. Ya’ni, biz $P(1)$ to’g’ri ekanligini va $P(k) \to P(k+1)$ shartli mulohazasi barcha musbat butun $k$ sonlari uchun to’g’ri ekanligini ko’rsatdik. Natijada, matematik induksiya prinsipiga ko’ra, barcha musbat butun $n$ sonlari uchun $P(n)$ to’g’ri degan xulosaga kelishimiz mumkin. Ya’ni, barcha musbat butun $n$ sonlari uchun $1 + 3 + 5 + \dots + (2n - 1) = n^2$ ekanligini bilamiz.

---

<a id="M07-L-EX-7.2-03"></a>
**MISOL 3**

Matematik induksiyadan foydalanib quyidagini ko’rsating: $$1 + 2 + 2^2 + \dots + 2^n = 2^{n+1} - 1$$ barcha nomanfiy butun $n$ sonlari uchun.

*Yechilishi:* $P(n)$ butun $n$ soni uchun $1 + 2 + 2^2 + \dots + 2^n = 2^{n+1} - 1$ ekanligi haqidagi mulohaza bo’lsin.

**INDUKSIYA ASOSI:** $P(0)$ to’g’ri, chunki $2^0 = 1 = 2^1 - 1$. Bu induksiya asosini yakunlaydi.

**INDUKTIV QADAM:** Induktiv faraz uchun biz ixtiyoriy nomanfiy butun $k$ soni uchun $P(k)$ to’g’ri deb faraz qilamiz. Ya’ni, biz quyidagicha faraz qilamiz: $$1 + 2 + 2^2 + \dots + 2^k = 2^{k+1} - 1.$$

Ushbu farazdan foydalanib induktiv qadamni bajarish uchun biz $P(k)$ to’g’ri deb faraz qilganimizda $P(k + 1)$ ham to’g’ri bo’lishini ko’rsatishimiz kerak. Ya’ni, biz quyidagini ko’rsatishimiz kerak: $$1 + 2 + 2^2 + \dots + 2^k + 2^{k+1} = 2^{(k+1)+1} - 1 = 2^{k+2} - 1$$ induktiv faraz $P(k)$ ga tayangan holda. $P(k)$ farazi ostida biz quyidagini ko’ramiz: $$\begin{aligned}
1 + 2 + 2^2 + \dots + 2^k + 2^{k+1} &= (1 + 2 + 2^2 + \dots + 2^k) + 2^{k+1} \\
&\stackrel{\text{IH}}{=} (2^{k+1} - 1) + 2^{k+1} \\
&= 2 \cdot 2^{k+1} - 1 \\
&= 2^{k+2} - 1.
\end{aligned}$$

E’tibor bering, biz ushbu tengliklar zanjiridagi ikkinchi tenglamada $1 + 2 + 2^2 + \dots + 2^k$ ni $2^{k+1} - 1$ bilan almashtirish uchun induktiv farazdan foydalandik. Biz induktiv qadamni yakunladik.

Biz induksiya asosi va induktiv qadamni yakunlaganimiz sababli, matematik induksiyaga ko’ra biz $P(n)$ barcha nomanfiy butun $n$ sonlari uchun to’g’ri ekanligini bilamiz. Ya’ni, barcha nomanfiy butun $n$ sonlari uchun $1 + 2 + \dots + 2^n = 2^{n+1} - 1$.

---

3-misolda keltirilgan formula geometrik progressiya hadlari yig’indisi uchun umumiy formulaning xususiy holidir. Biz ushbu formulaning muqobil isbotini keltirish uchun matematik induksiyadan foydalanamiz.

<a id="M07-L-EX-7.2-04"></a>
**MISOL 4**

**Geometrik progressiyalar yig’indisi.** Matematik induksiyadan foydalanib, birinchi hadi $a$ va maxraji $r$ bo’lgan geometrik progressiyaning chekli sondagi hadlari yig’indisi uchun ushbu formulani isbotlang:

$$\sum_{j=0}^{n} ar^j = a + ar + ar^2 + \dots + ar^n = \frac{ar^{n+1} - a}{r - 1}, \quad \text{agar } r \neq 1 \text{ bo'lsa,}$$ bu yerda $n$ — nomanfiy butun son.

*Yechilishi:* Ushbu formulani matematik induksiya yordamida isbotlash uchun, $P(n)$ geometrik progressiyaning birinchi $n + 1$ ta hadi yig’indisi haqidagi ushbu formula to’g’ri ekanligi haqidagi mulohaza bo’lsin.

**INDUKSIYA ASOSI:** $P(0)$ to’g’ri, chunki $$\frac{ar^{0+1} - a}{r - 1} = \frac{ar - a}{r - 1} = \frac{a(r - 1)}{r - 1} = a.$$

**INDUKTIV QADAM:** Induktiv faraz — bu $P(k)$ to’g’ri ekanligi haqidagi tasdiqdir, bu yerda $k$ — ixtiyoriy nomanfiy butun son. Ya’ni, $P(k)$ quyidagi mulohazadir: $$a + ar + ar^2 + \dots + ar^k = \frac{ar^{k+1} - a}{r - 1}.$$

Induktiv qadamni yakunlash uchun biz shuni ko’rsatishimiz kerakki, agar $P(k)$ to’g’ri bo’lsa, u holda $P(k + 1)$ ham to’g’ri bo’ladi. Buning uchun biz avvalo $P(k)$ tomonidan ta’kidlangan tenglikning har ikki tomoniga $ar^{k+1}$ ni qo’shamiz. Shuni topamizki: $$a + ar + ar^2 + \dots + ar^k + ar^{k+1} \stackrel{\text{IH}}{=} \frac{ar^{k+1} - a}{r - 1} + ar^{k+1}.$$

Ushbu tenglamaning o’ng tomonini qayta yozish quyidagini ko’rsatadi: $$\begin{aligned}
\frac{ar^{k+1} - a}{r - 1} + ar^{k+1} &= \frac{ar^{k+1} - a}{r - 1} + \frac{ar^{k+2} - ar^{k+1}}{r - 1} \\
&= \frac{ar^{k+2} - a}{r - 1}.
\end{aligned}$$

Ushbu so’nggi ikki tenglamani birlashtirish quyidagini beradi: $$a + ar + ar^2 + \dots + ar^k + ar^{k+1} = \frac{ar^{k+2} - a}{r - 1}.$$

Bu shuni ko’rsatadiki, agar $P(k)$ induktiv faraz to’g’ri bo’lsa, u holda $P(k + 1)$ ham to’g’ri bo’lishi shart. Bu induktiv isbotni yakunlaydi.

Biz induksiya asosi va induktiv qadamni yakunladik, shuning uchun matematik induksiyaga ko’ra $P(n)$ barcha nomanfiy butun $n$ sonlari uchun to’g’ri. Bu geometrik qator hadlari yig’indisi uchun formula to’g’ri ekanligini ko’rsatadi.

---

**TENGSIZLIKLARNI ISBOTLASH** 5 va 6-misollar tengsizliklarni isbotlashda matematik induksiyadan qanday foydalanishni ko’rsatadi.

<a id="M07-L-EX-7.2-05"></a>
**MISOL 5**

Matematik induksiya yordamida $n < 2^n$ tengsizligi barcha musbat butun $n$ sonlari uchun o’rinli ekanligini isbotlang.

*Yechilishi:* $P(n)$ — $n < 2^n$ tengsizligi haqidagi mulohaza bo’lsin.

**INDUKSIYA ASOSI:** $P(1)$ to’g’ri, chunki $1 < 2^1 = 2$. Bu induksiya asosini yakunlaydi.

**INDUKTIV QADAM:** Induktiv faraz uchun $P(k)$ ixtiyoriy musbat butun $k$ soni uchun to’g’ri deb faraz qilamiz. Ya’ni, induktiv faraz: $$k < 2^k.$$

Ushbu faraz ostida $P(k + 1)$ ham to’g’ri bo’lishini ko’rsatishimiz kerak. Ya’ni, quyidagini ko’rsatishimiz kerak: $$k + 1 < 2^{k+1}.$$

Induktiv farazning har ikki tomoniga 1 qo’shsak va $1 \le 2^k$ ekanligini hisobga olsak (chunki $k \ge 1$), quyidagiga ega bo’lamiz: $$\begin{aligned}
k + 1 &\stackrel{\text{IH}}{<} 2^k + 1 \\
&\le 2^k + 2^k \\
&= 2 \cdot 2^k \\
&= 2^{k+1}.
\end{aligned}$$

Bu shuni ko’rsatadiki, $P(k + 1)$ to’g’ri. Bu induktiv qadamni yakunlaydi.

Biz induksiya asosi va induktiv qadamni yakunlaganimiz sababli, matematik induksiyaga ko’ra $n < 2^n$ tengsizligi barcha musbat butun $n$ sonlari uchun o’rinli ekanligini isbotladik.

---

<a id="M07-L-EX-7.2-06"></a>
**MISOL 6**

Matematik induksiya yordamida $2^n < n!$ tengsizligi barcha $n \ge 4$ bo’lgan butun sonlar uchun o’rinli ekanligini isbotlang.

*Yechilishi:* $P(n)$ — $2^n < n!$ tengsizligi haqidagi mulohaza bo’lsin.

**INDUKSIYA ASOSI:** Biz $n \ge 4$ bo’lgan barcha butun sonlar uchun $P(n)$ ni isbotlamoqchi bo’lganimiz sababli, induksiya asosi $n = 4$ holatidir. $P(4)$ to’g’ri, chunki $2^4 = 16 < 4! = 24$. Bu induksiya asosini yakunlaydi.

**INDUKTIV QADAM:** Induktiv faraz uchun $P(k)$ ixtiyoriy $k \ge 4$ bo’lgan butun son uchun to’g’ri deb faraz qilamiz. Ya’ni, induktiv faraz: $$2^k < k!.$$

Ushbu faraz ostida $P(k + 1)$ ham to’g’ri bo’lishini ko’rsatishimiz kerak. Ya’ni, quyidagini ko’rsatishimiz kerak: $$2^{k+1} < (k + 1)!.$$

Induktiv farazdan foydalanib, quyidagiga ega bo’lamiz: $$\begin{aligned}
2^{k+1} &= 2 \cdot 2^k \\
&\stackrel{\text{IH}}{<} 2 \cdot k! \\
&< (k + 1)k! \quad (\text{chunki } k \ge 4 \text{ bo'lgani uchun } 2 < k + 1) \\
&= (k + 1)!.
\end{aligned}$$

Bu shuni ko’rsatadiki, $P(k + 1)$ to’g’ri. Bu induktiv qadamni yakunlaydi.

Biz induksiya asosi va induktiv qadamni yakunlaganimiz sababli, matematik induksiyaga ko’ra $2^n < n!$ tengsizligi barcha $n \ge 4$ bo’lgan butun sonlar uchun o’rinli ekanligini isbotladik.

---

**BO’LINUVCHANLIK NATIJALARI** Keyingi misolda biz matematik induksiyadan foydalanib, $n$ butun son bo’lganda ma’lum bir ifoda ma’lum bir butun songa bo’linishini isbotlaymiz.

<a id="M07-L-EX-7.2-07"></a>
**MISOL 7**

Matematik induksiyadan foydalanib, $n$ musbat butun son bo’lganda $n^3 - n$ soni $3$ ga bo’linishini isbotlang.

*Yechilishi:* $P(n)$ — ,,$n^3 - n$ soni $3$ ga bo’linadi” degan mulohaza bo’lsin.

**INDUKSIYA ASOSI:** $P(1)$ to’g’ri, chunki $1^3 - 1 = 0$ soni $3$ ga bo’linadi. Bu induksiya asosini yakunlaydi.

**INDUKTIV QADAM:** Induktiv faraz uchun ixtiyoriy musbat butun $k$ soni uchun $P(k)$ to’g’ri, ya’ni $k^3 - k$ soni $3$ ga bo’linadi deb faraz qilamiz. Bu faraz ostida $P(k+1)$ ni, ya’ni $(k+1)^3 - (k+1)$ ning $3$ ga bo’linishini ko’rsatishimiz kerak. Hisoblaymiz: $$\begin{aligned}
(k+1)^3 - (k+1) &= (k^3 + 3k^2 + 3k + 1) - (k + 1)\\
&= (k^3 - k) + 3(k^2 + k).
\end{aligned}$$ Induktiv farazga ko’ra birinchi qo’shiluvchi $k^3 - k$ soni $3$ ga bo’linadi, ikkinchi qo’shiluvchi esa $3$ ga karrali. Demak, ularning yig’indisi ham $3$ ga bo’linadi, ya’ni $P(k+1)$ to’g’ri. Bu induktiv qadamni yakunlaydi.

Matematik induksiyaga ko’ra, barcha musbat butun $n$ sonlari uchun $n^3 - n$ soni $3$ ga bo’linadi.

***Eslatma:*** Bu natijani induksiyasiz ham ko’rsatish mumkin: $n^3 - n = (n-1)n(n+1)$ — ketma-ket uchta butun sonning ko’paytmasi, ularning biri albatta $3$ ga bo’linadi. Bu isbot natija *nima uchun* to’g’ri ekanligini ham tushuntiradi.

---

**NOTO’G’RI INDUKSIYA ISBOTLARI** Induktiv qadamdagi xato ko’pincha $k$ ning kichik qiymatlarida (masalan, $k = b$ da) isbot ishlamasligidan kelib chiqadi. Quyidagi mashhur misol buni ko’rsatadi.

<a id="M07-L-EX-7.2-08"></a>
**MISOL 8**

Ushbu ,,isbot”dagi xato nima?

,,Teorema”: Har qanday $n$ ta otdan iborat to’plamdagi barcha otlar bir xil rangda.

,,Isbot”: $P(n)$ — ,,har qanday $n$ ta otdan iborat to’plamdagi barcha otlar bir xil rangda” degan mulohaza bo’lsin. *Induksiya asosi:* $P(1)$ to’g’ri, chunki bitta otdan iborat to’plamda barcha otlar bir xil rangda. *Induktiv qadam:* $P(k)$ to’g’ri deb faraz qilaylik va $k+1$ ta otni $1, 2, \dots, k+1$ deb raqamlaylik. Induktiv farazga ko’ra $1, \dots, k$ otlar bir xil rangda, shuningdek $2, \dots, k+1$ otlar ham bir xil rangda. Bu ikki to’plam umumiy otlarga ega bo’lgani uchun barcha $k+1$ ta ot bir xil rangda.

*Yechilishi:* Induksiya asosi to’g’ri, ammo induktiv qadam $k = 1$ uchun ishlamaydi. $k = 1$ bo’lganda $\{1\}$ va $\{2\}$ to’plamlar **umumiy elementga ega emas**, shuning uchun ,,ikki to’plam umumiy otlarga ega” degan dalil noto’g’ri. Demak, $P(1) \to P(2)$ isbotlanmagan va butun argument qulaydi. Bu xato isbotni $k$ ning eng kichik qiymatida ham tekshirish naqadar muhimligini ko’rsatadi (shablonning 5-bandiga qarang).

---

### 7.2.8 Amaliy keys: dastur to’g’riligini isbotlash <a id="M07-L-7.2.8"></a>

Matematik induksiya kompyuter fanlarida dasturlarning to’g’riligini isbotlashning asosiy vositasidir. Test qilish faqat tanlangan kirish qiymatlarini tekshiradi, induksiya esa **barcha** $n$ lar uchun kafolat beradi. Quyidagi sikl $1$ dan $n$ gacha bo’lgan sonlar yig’indisini hisoblaydi:

`s = 0;  for (i = 1; i <= n; i++) { s = s + i; }`

**Sikl invarianti.** $P(i)$: ,,$i$-takrorlashdan keyin $s = 1 + 2 + \dots + i = \dfrac{i(i+1)}{2}$”. *Asos:* birinchi takrorlashdan keyin $s = 1 = \dfrac{1\cdot 2}{2}$. *Induktiv qadam:* $k$-takrorlashdan keyin $s = \dfrac{k(k+1)}{2}$ bo’lsa, $(k+1)$-takrorlash $s$ ga $k+1$ ni qo’shadi va $s = \dfrac{k(k+1)}{2} + (k+1) = \dfrac{(k+1)(k+2)}{2}$ hosil bo’ladi (1-misol). Demak, sikl tugaganda ($i = n$) $s = \dfrac{n(n+1)}{2}$ — dastur har qanday $n$ uchun to’g’ri ishlaydi.

**JOHN WILDER TUKEY (1915–2000)**

John Tukey Massachusets shtatining Nyu-Bedford shahrida tug’ilgan va boshlang’ich ta’limni uyda olgan. Braun universitetida kimyo bo’yicha o’qigan, so’ng Prinston universitetida 1939-yilda matematika bo’yicha doktorlik darajasini olgan. Ikkinchi jahon urushi yillarida statistika bilan shug’ullanib, keyinchalik XX asrning eng yirik statistiklaridan biriga aylangan; Prinston universiteti va Bell Labs da ishlagan. Tukey ikkilik raqam uchun **,,bit”** (*binary digit*) atamasini taklif qilgan va **,,software”** (dasturiy ta’minot) so’zini nashrda birinchilardan bo’lib ishlatgan (1958). U J. Cooley bilan birga tez Furye almashtirishi (FFT, 1965) algoritmini ishlab chiqqan va ,,razvedkaviy ma’lumotlar tahlili” (*exploratory data analysis*) yo’nalishiga asos solgan. Dasturiy ta’minot hayotimizning ajralmas qismiga aylangan bugungi kunda dasturlarning to’g’riligini isbotlash — jumladan induksiya yordamida — alohida ahamiyat kasb etadi.

### 7.2.9 Mashqlar <a id="M07-L-7.2.9"></a>

1.  Matematik induksiya yordamida barcha musbat butun $n$ lar uchun $1^2 + 2^2 + \dots + n^2 = \dfrac{n(n+1)(2n+1)}{6}$ ekanligini isbotlang.

2.  Barcha musbat butun $n$ lar uchun $1^3 + 2^3 + \dots + n^3 = \left(\dfrac{n(n+1)}{2}\right)^2$ ekanligini isbotlang.

3.  Barcha nomanfiy butun $n$ lar uchun $1 + 3 + 3^2 + \dots + 3^n = \dfrac{3^{n+1} - 1}{2}$ ekanligini isbotlang.

4.  Barcha musbat butun $n$ lar uchun $1\cdot 2 + 2\cdot 3 + \dots + n(n+1) = \dfrac{n(n+1)(n+2)}{3}$ ekanligini isbotlang.

5.  Barcha musbat butun $n$ lar uchun $\dfrac{1}{1\cdot 2} + \dfrac{1}{2\cdot 3} + \dots + \dfrac{1}{n(n+1)} = \dfrac{n}{n+1}$ ekanligini isbotlang.

6.  Dastlabki $n$ ta juft musbat butun sonlar yig’indisi uchun formula taxmin qiling va uni matematik induksiya yordamida isbotlang.

7.  $2^n > n^2$ tengsizlik qaysi butun $n$ lar uchun o’rinli? To’g’ri induksiya asosini tanlab, javobingizni isbotlang.

8.  Barcha $n \ge 7$ butun sonlar uchun $3^n < n!$ ekanligini isbotlang.

9.  Barcha musbat butun $n$ lar uchun $n^3 + 2n$ soni $3$ ga bo’linishini isbotlang.

10. Barcha nomanfiy butun $n$ lar uchun $5^n - 1$ soni $4$ ga bo’linishini isbotlang.

11. Barcha musbat butun $n$ lar uchun $n^2 + n$ juft ekanligini (a) matematik induksiya yordamida; (b) induksiyasiz isbotlang. Qaysi isbot natijani yaxshiroq tushuntiradi?

12. $n$ elementli to’plamning $2^n$ ta qism to’plami borligini matematik induksiya yordamida isbotlang.

13. Quyidagi ,,isbot”dagi xatoni toping. ,,Teorema”: barcha musbat butun $n$ lar uchun $1 + 2 + \dots + n = \dfrac{n^2 + n + 2}{2}$. ,,Isbot”: formula $n = k$ uchun to’g’ri bo’lsin. U holda $1 + \dots + k + (k+1) = \dfrac{k^2 + k + 2}{2} + (k+1) = \dfrac{(k+1)^2 + (k+1) + 2}{2}$, ya’ni formula $n = k+1$ uchun ham to’g’ri. Demak, u barcha $n$ uchun to’g’ri.

14. Amaliy keysdagi sikl invarianti g’oyasidan foydalanib, `p = 1; for (i = 1; i <= n; i++) { p = 2 * p; }` dasturi tugaganda $p = 2^n$ bo’lishini isbotlang.

[^1]: Afsuski, "matematik induksiya" atamasini qo‘llash turli xil mulohazalarni tavsiflash uchun ishlatiladigan atamalarga zid keladi. Mantiqda deduktiv xulosa chiqarish asoslardan xulosa chiqarish uchun xulosa chiqarish qoidalaridan foydalanadi, induktiv xulosa chiqarish esa faqat dalillar bilan tasdiqlanadigan, lekin ta’minlanmaydigan xulosalar chiqaradi. Matematik isbotlar, jumladan, matematik induksiyadan foydalanadigan argumentlar induktiv emas, balki deduktivdir.
