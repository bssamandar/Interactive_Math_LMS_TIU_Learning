<!-- Generated from 10-mavzu_Algoritmlar_va_funksiyalar_osishi_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. -->

# 10-BOB. Algoritmlar va funksiyalarning o’sishi <a id="M10-L-CH10"></a>

**10.1 Algoritmlar  
10.2 Funksiyalarning o’sishi**

**A**lgoritm — muammoni hal qiluvchi aniq ko’rsatmalarning chekli ketma-ketligi. Ushbu mavzuda qidiruv, saralash, satrlarni moslashtirish va ochko’z algoritmlarni, to’xtash muammosini, so’ngra algoritmlar samaradorligini baholash tili — katta-$O$, katta-$\Omega$ va katta-$\Theta$ belgilarini o’rganamiz.

Ko’plab muammolarni umumiy muammolarning maxsus holatlari sifatida qarash orqali hal qilish mumkin. Masalan, 101, 12, 144, 212, 98 ketma-ketligidagi eng katta butun sonni topish muammosini ko’rib chiqaylik. Bu butun sonlar ketma-ketligidan eng katta butun sonni topish muammosining o’ziga xos holatidir. Ushbu umumiy muammoni hal qilish uchun biz algoritmni keltirishimiz kerak, u ushbu umumiy muammoni hal qilishda foydalaniladigan qadamlar ketma-ketligini belgilab beradi. Ushbu fanda biz ko’plab turli xil muammolarni hal qilish uchun algoritmlarni o’rganamiz. Masalan, ushbu mavzuda biz kompyuter fanidagi eng muhim ikkita muammo uchun algoritmlarni kiritamiz: ro’yxatdan elementni qidirish va ro’yxatni uning elementlari o’sib boruvchi, kamayuvchi yoki alifbo tartibida kabi belgilangan tartibda joylashishi uchun saralash. Fanning keyingi mavzularida biz ikkita butun sonning eng katta umumiy bo’luvchisini topadigan, chekli to’plamning barcha tartiblarini yaratadigan, tarmoqdagi tugunlar o’rtasidagi eng qisqa yo’lni topadigan va boshqa ko’plab muammolarni hal qiladigan algoritmlarni ishlab chiqamiz.

Shuningdek, biz algoritmlarni loyihalash uchun umumiy usulni taqdim etadigan algoritmik paradigma tushunchasini kiritamiz. Xususan, biz hech qanday murakkablikni kiritmasdan, to’g’ridan-to’g’ri yondashuv yordamida yechim topadigan to’la tanlash (brute-force) algoritmlarini muhokama qilamiz. Shuningdek, biz optimallashtirish muammolarini hal qilish uchun ishlatiladigan algoritmlar sinfi bo’lgan ochko’z (greedy) algoritmlarni ham muhokama qilamiz. Algoritmlarni o’rganishda isbotlar muhim ahamiyatga ega. Ushbu mavzuda biz ma’lum bir ochko’z algoritm har doim optimal yechim topishini isbotlash orqali buni ko’rsatamiz.

Algoritmga tegishli bo’lgan muhim jihatlardan biri bu uning hisoblash murakkabligi bo’lib, u algoritmning ma’lum bir o’lchamdagi muammolarni hal qilish uchun talab qiladigan qayta ishlash vaqti va kompyuter xotirasini o’lchaydi. Algoritmlarning murakkabligini o’lchash uchun biz ushbu mavzuda ishlab chiqiladigan katta-$O$ va katta-$\Theta$ belgilaridan foydalanamiz. Biz ushbu mavzuda algoritmning muammoni hal qilish uchun sarflaydigan vaqtiga e’tibor qaratib, algoritmlarning murakkabligini tahlil qilishni ko’rsatamiz. Bundan tashqari, biz algoritmning vaqt murakkabligi amaliy va nazariy jihatdan nimani anglatishini muhokama qilamiz.

## 10.1-§. Algoritmlar <a id="M10-L-10.1"></a>

### 10.1.1 Kirish <a id="M10-L-10.1.1"></a>

Diskret matematikada yuzaga keladigan ko’plab umumiy muammolar sinflari mavjud. Masalan: berilgan butun sonlar ketma-ketligidan eng kattasini topish; berilgan to’plamning barcha to’plamosti qismlarini ro’yxatlash; berilgan butun sonlar to’plamini o’sib borish tartibida joylashtirish; berilgan tarmoqda ikkita tugun orasidagi eng qisqa yo’lni topish. Bunday muammoga duch kelganda, birinchi navbatda muammoni matematik kontekstga o’zgartiradigan modelni qurish kerak. Bunday modellarda foydalaniladigan diskret tuzilmalarga to’plamlar, ketma-ketliklar va funksiyalar — 8- va 9-mavzularda muhokama qilingan tuzilmalar — shuningdek, o’rinlashtirishlar, munosabatlar, graflar, daraxtlar, tarmoqlar va chekli avtomatlar kabi boshqa tuzilmalar — keyingi mavzularda muhokama qilinadigan tushunchalar kiradi.

Tegishli matematik modelni o’rnatish yechimning faqat bir qismidir. Yechimni yakunlash uchun model yordamida umumiy muammoni hal qiladigan usul kerak. Ideal holda, kerakli javobga olib keladigan qadamlar ketma-ketligiga rioya qiluvchi jarayon talab qilinadi. Bunday qadamlar ketma-ketligi **algoritm** deb ataladi.

<a id="M10-L-DEF-10.1-01"></a>
> **Ta'rif 1.**
>
> *Algoritm* – bu hisoblashni amalga oshirish yoki muammoni hal qilish uchun aniq ko’rsatmalarning chekli ketma-ketligidir.
>


*Algoritm* atamasi to’qqizinchi asr matematigi *al-Xorazmiy* ismining buzib talaffuz qilinishidan kelib chiqqan bo’lib, uning hind raqamlari haqidagi kitobi zamonaviy o’nlik sanoq sistemasining asosi hisoblanadi. Dastlab, *algorizm* so’zi o’nlik sanoq sistemasi yordamida arifmetik amallarni bajarish qoidalari uchun ishlatilgan. *Algorizm* o’n sakkizinchi asrga kelib *algoritm* so’ziga aylandi. Hisoblash mashinalariga bo’lgan qiziqishning ortishi bilan algoritm tushunchasiga nafaqat arifmetik amallarni bajarish jarayonlarini, balki muammolarni hal qilish uchun barcha aniq jarayonlarni o’z ichiga oluvchi umumiyroq ma’no berildi. (Butun sonlar ustida arifmetik amallarni bajarish algoritmlarini sonlar nazariyasi mavzularida muhokama qilamiz.)

Ushbu fanda biz turli xil muammolarni hal qiladigan algoritmlarni muhokama qilamiz. Ushbu bo’limda biz algoritm tushunchasini va algoritmlarning xususiyatlarini ko’rsatish uchun butun sonlarning chekli ketma-ketligidagi eng katta butun sonni topish muammosidan foydalanamiz. Shuningdek, chekli to’plamda ma’lum bir elementning joylashishini topish algoritmlarini tasvirlaymiz. Keyingi bo’limlarda ikkita butun sonning eng katta umumiy bo’luvchisini topish, tarmoqdagi ikkita nuqta orasidagi eng qisqa yo’lni topish, matritsalarni ko’paytirish va hokazo jarayonlar muhokama qilinadi.

<a id="M10-L-EX-10.1-01"></a>
**MISOL 1**

Butun sonlarning chekli ketma-ketligidagi maksimal (eng katta) qiymatni topish algoritmini tasvirlang.

Yechim quyida, matn davomida keltiriladi.

---

Ketma-ketlikdagi eng katta elementni topish muammosi nisbatan oddiy bo’lsa-da, u algoritm tushunchasini yaxshi yoritib beradi. Shuningdek, butun sonlarning chekli ketma-ketligida eng katta butun son talab qilinadigan ko’plab holatlar mavjud. Masalan, universitet minglab talabalar topshirgan raqobatbardosh imtihondagi eng yuqori ballni topishi kerak bo’lishi mumkin. Yoki sport tashkiloti har oyda eng yuqori reytingga ega a’zoni aniqlashni xohlashi mumkin. Biz chekli butun sonlar ketma-ketligidagi eng katta elementni topish muammosi yuzaga kelganda foydalanish mumkin bo’lgan algoritmni ishlab chiqmoqchimiz.

Ushbu muammoni hal qilish jarayonini bir necha usul bilan belgilashimiz mumkin. Bir usul — bu ishlatilgan qadamlar ketma-ketligini tasvirlash uchun oddiygina so’zlashuv tilidan foydalanish. Biz hozir shunday yechimni taqdim etamiz.

*1-misolning yechimi:* Biz quyidagi qadamlarni bajaramiz.

1.  Vaqtinchalik maksimumni ketma-ketlikdagi birinchi butun songa tenglashtiring. (Vaqtinchalik maksimum jarayonning har qanday bosqichida tekshirilgan eng katta butun son bo’ladi.)

2.  Ketma-ketlikdagi keyingi butun sonni vaqtinchalik maksimum bilan taqqoslang va agar u vaqtinchalik maksimumdan katta bo’lsa, vaqtinchalik maksimumni ushbu butun songa tenglashtiring.

3.  Agar ketma-ketlikda yana butun sonlar bo’lsa, oldingi qadamni takrorlang.

4.  Ketma-ketlikda hech qanday butun son qolmaganda to’xtang. Ushbu nuqtadagi vaqtinchalik maksimum ketma-ketlikdagi eng katta butun sondir.

Algoritmni kompyuter tili yordamida ham tasvirlash mumkin. Biroq, bunday qilinganda faqat o’sha tilda ruxsat etilgan ko’rsatmalardan foydalanish mumkin bo’ladi. Bu ko’pincha algoritmning murakkab va tushunish qiyin bo’lgan tavsifiga olib keladi. Bundan tashqari, ko’plab dasturlash tillari keng qo’llanilganligi sababli, bitta aniq tilni tanlash istalmagan holat bo’lar edi. Shunday qilib, algoritmlarni belgilash uchun ma’lum bir kompyuter tilidan foydalanish o’rniga, ushbu fanda **psevdokod** shaklidan foydalaniladi. (Shuningdek, biz algoritmlarni oddiy til yordamida ham tasvirlaymiz.) Psevdokod algoritmning oddiy tildagi tavsifi va ushbu algoritmning dasturlash tilidagi realizatsiyasi (amalga oshirilishi) o’rtasida oraliq qadam bo’lib xizmat qiladi. Algoritmning qadamlari dasturlash tillarida ishlatiladigan ko’rsatmalarga o’xshash ko’rsatmalar yordamida belgilanadi. Biroq, psevdokodda ishlatiladigan ko’rsatmalar har qanday aniq belgilangan operatsiyalar yoki bayonotlarni o’z ichiga olishi mumkin. Kompyuter dasturi boshlang’ich nuqta sifatida psevdokod tavsifidan foydalangan holda har qanday kompyuter tilida yaratilishi mumkin.

**ABU JA’FAR MUHAMMAD IBN MUSO AL-XORAZMIY (taxm. 780 – taxm. 850)**

Al-Xorazmiy, astronom va matematik, Bag’doddagi olimlar akademiyasi — ,,Bayt ul-Hikma” (Donishmandlar uyi) a’zosi bo’lgan. Al-Xorazmiy nomi ,,Xorazmdan” degan ma’noni anglatadi, Xorazm — bugungi O’zbekiston hududidagi tarixiy viloyat, Xiva shahri uning markazlaridan biri. Al-Xorazmiy matematika, astronomiya va geografiyaga oid kitoblar yozgan. G’arbiy yevropaliklar birinchi marta uning asarlaridan algebra haqida bilib olishgan. *Algebra* so’zi uning *Kitob al-jabr val-muqobala* kitobi nomining bir qismi bo’lgan *al-jabr* so’zidan kelib chiqqan. Bu kitob lotin tiliga tarjima qilingan va keng qo’llanilgan darslik bo’lgan. Uning hind raqamlaridan foydalanish haqidagi kitobida ushbu raqamlar yordamida arifmetik amallarni bajarish tartiblari tasvirlangan. Yevropalik mualliflar uning ismining lotincha buzilgan talaffuzidan (keyinchalik *algoritm* so’ziga aylangan) hind raqamlari bilan arifmetika fanini tasvirlash uchun foydalanishgan.

Ushbu fanda ishlatiladigan psevdokod oson tushunilishi uchun ishlab chiqilgan. Bu turli xil dasturlash tillaridan birida algoritmlarni amalga oshiradigan dasturlarni tuzishda oraliq qadam bo’lib xizmat qilishi mumkin. Garchi bu psevdokod Java, C, C++ yoki boshqa biror dasturlash tilining sintaksisiga rioya qilmasa ham, zamonaviy dasturlash tili bilan tanish bo’lgan talabalar uni kuzatishni oson deb bilishadi. Ushbu psevdokod va dasturlash tilidagi kod o’rtasidagi asosiy farq shundaki, biz ushbu ko’rsatmani amalga oshirish uchun ko’p qatorli kod talab qilinsa ham, har qanday yaxshi belgilangan ko’rsatmadan foydalanishimiz mumkin.

Chekli ketma-ketlikda eng katta elementni topish algoritmining psevdokod tavsifi quyida keltirilgan.

**1-ALGORITM Chekli ketma-ketlikda maksimal elementni topish.**

**procedure** $max(a_1, a_2, \dots, a_n$: butun sonlar)  
$max := a_1$  
**for** $i := 2$ **to** $n$  
**if** $max < a_i$ **then** $max := a_i$  
**return** $max$ {$max$ – bu eng katta element}

Ushbu algoritm birinchi bo’lib ketma-ketlikning boshlang’ich hadi $a_1$ ni $max$ o’zgaruvchisiga o’zlashtiradi. "for" tsikli ketma-ketlik hadlarini ketma-ket tekshirish uchun ishlatiladi. Agar biror had $max$ ning joriy qiymatidan katta bo’lsa, u $max$ ning yangi qiymati sifatida o’zlashtiriladi. Barcha hadlar tekshirilgandan so’ng algoritm tugaydi. Tugatilganda $max$ ning qiymati ketma-ketlikdagi eng katta element hisoblanadi.

Algoritm qanday ishlashini tushunish uchun ma’lum bir kiritish berilganda uning qadamlarini ko’rsatadigan **iz (trace)** ni qurish foydalidir. Masalan, 8, 4, 11, 3, 10 kiritishlari bilan 1-Algoritmning izi $max$ ni boshlang’ich hadning qiymati 8 ga tenglashtirish bilan boshlanadi. Keyin u ikkinchi had 4 ni $max$ ning joriy qiymati 8 bilan taqqoslaydi. $4 \le 8$ bo’lganligi sababli, $max$ o’zgarishsiz qoladi. Keyin algoritm uchinchi had 11 ni $max$ ning joriy qiymati 8 bilan taqqoslaydi. $8 < 11$ bo’lganligi sababli, $max$ 11 ga tenglashtiriladi. So’ngra algoritm to’rtinchi had 3 ni va $max$ ning joriy qiymati 11 ni taqqoslaydi. $3 \le 11$ bo’lgani uchun $max$ o’zgarishsiz qoladi. Nihoyat, algoritm oxirgi had 10 ni va $max$ ning joriy qiymati 11 ni taqqoslaydi. $10 \le 11$ bo’lgani uchun $max$ o’zgarishsiz qoladi. Beshta had bo’lganligi sababli, bizda $n = 5$ mavjud. Shunday qilib, oxirgi had 10 ni tekshirgandan so’ng, algoritm $max = 11$ bilan tugaydi. Tugatilganda algoritm 11 ketma-ketlikdagi eng katta had ekanligini xabar qiladi.

**ALGORITMLARNING XUSUSIYATLARI** Umumiy algoritmlarda mavjud bo’lgan bir nechta xususiyatlar mavjud. Algoritmlar tasvirlanganda ularni yodda tutish foydalidir. Bu xususiyatlar quyidagilar:

- *Kiritish (Input).* Algoritm belgilangan to’plamdan kiritish qiymatlariga ega.

- *Chiqarish (Output).* Algoritm har bir kiritish qiymatlari to’plamidan belgilangan to’plamdagi chiqarish qiymatlarini hosil qiladi. Chiqarish qiymatlari muammoning yechimidir.

- *Aniqlik (Definiteness).* Algoritmning qadamlari aniq belgilangan bo’lishi kerak.

- *To’g’rilik (Correctness).* Algoritm har bir kiritish qiymatlari to’plami uchun to’g’ri chiqarish qiymatlarini hosil qilishi kerak.

- *Cheklilik (Finiteness).* Algoritm to’plamdagi har qanday kiritish uchun chekli (lekin ehtimol katta) miqdordagi qadamlardan so’ng istalgan natijani berishi kerak.

- *Samaradorlik (Effectiveness).* Algoritmning har bir qadamini aniq va chekli vaqt ichida bajarish imkoni bo’lishi kerak.

- *Umumiylik (Generality).* Jarayon faqat ma’lum bir kiritish qiymatlari to’plami uchun emas, balki kerakli shakldagi barcha muammolar uchun qo’llanilishi kerak.

<a id="M10-L-EX-10.1-02"></a>
**MISOL 2**

Butun sonlarning chekli ketma-ketligida maksimal elementni topish uchun 1-Algoritm ro’yxatga olingan barcha xususiyatlarga ega ekanligini ko’rsating.

***Yechim:*** 1-Algoritmga kiritish butun sonlar ketma-ketligidir. Chiqarish esa ketma-ketlikdagi eng katta butun sondir. Algoritmning har bir qadami aniq belgilangan, chunki faqat o’zlashtirishlar, chekli tsikl va shartli operatorlar mavjud. Algoritmning to’g’riligini ko’rsatish uchun biz algoritm tugallanganda $max$ o’zgaruvchisining qiymati ketma-ketlik hadlarining maksimumiga teng ekanligini ko’rsatishimiz kerak. Buni ko’rish uchun $max$ ning boshlang’ich qiymati ketma-ketlikning birinchi hadi ekanligini unutmang; ketma-ketlikning keyingi hadlari tekshirilganda, agar had ilgari tekshirilgan hadlarning maksimumidan oshsa, $max$ shu hadning qiymatiga yangilanadi. Ushbu (norasmiy) dalil shuni ko’rsatadiki, barcha hadlar tekshirilganda $max$ eng katta hadning qiymatiga teng bo’ladi. (Buning qat’iy isboti 7-mavzuda o’rganilgan matematik induksiyadan foydalanishni talab qiladi.) Algoritm chekli miqdordagi qadamlardan foydalanadi, chunki u ketma-ketlikdagi barcha butun sonlar tekshirilgandan so’ng tugaydi. Algoritm chekli vaqt ichida bajarilishi mumkin, chunki har bir qadam yo taqqoslash, yo o’zlashtirishdir, bunday qadamlarning soni chekli va bu ikkala operatsiyaning har biri chekli vaqt talab qiladi. Va nihoyat, 1-Algoritm umumiydir, chunki undan har qanday chekli butun sonlar ketma-ketligining maksimumini topish uchun foydalanish mumkin.

---

### 10.1.2 Qidiruv algoritmlari <a id="M10-L-10.1.2"></a>

Tartiblangan ro’yxatda elementni izlash muammosi ko’plab kontekstlarda yuzaga keladi. Masalan, so’zlarning imlosini tekshiradigan dastur ularni lug’atdan qidiradi, bu shunchaki so’zlarning tartiblangan ro’yxatidir. Bunday turdagi muammolar **qidiruv muammolari (searching problems)** deb ataladi. Ushbu bo’limda qidirish uchun bir nechta algoritmlarni muhokama qilamiz. Keyingi mavzuda (algoritmlar murakkabligi) ushbu algoritmlarning har biri tomonidan ishlatiladigan qadamlar sonini o’rganamiz.

Umumiy qidiruv muammosini quyidagicha ta’riflash mumkin: Har xil $a_1, a_2, \dots, a_n$ elementlar ro’yxatida $x$ elementni topish yoki uning ro’yxatda yo’qligini aniqlash. Ushbu qidiruv muammosining yechimi ro’yxatdagi $x$ ga teng bo’lgan hadning o’rni (ya’ni, agar $x = a_i$ bo’lsa, $i$ yechim hisoblanadi) va agar $x$ ro’yxatda bo’lmasa, 0 hisoblanadi.

**CHIZIQLI QIDIRUV** Biz taqdim etadigan birinchi algoritm **chiziqli qidiruv (linear search)** yoki **ketma-ket qidiruv (sequential search)** algoritmi deb ataladi. Chiziqli qidiruv algoritmi $x$ va $a_1$ ni taqqoslash bilan boshlanadi. Agar $x = a_1$ bo’lsa, yechim $a_1$ ning o’rni, ya’ni 1 bo’ladi. Agar $x \neq a_1$ bo’lsa, $x$ ni $a_2$ bilan taqqoslang. Agar $x = a_2$ bo’lsa, yechim $a_2$ ning o’rni, ya’ni 2 bo’ladi. Agar $x \neq a_2$ bo’lsa, $x$ ni $a_3$ bilan taqqoslang. Agar moslik topilmasa, to moslik topilgunga qadar $x$ ni ketma-ketlikdagi har bir had bilan taqqoslab, ushbu jarayonni davom ettiring, topilganda yechim o’sha hadning o’rni bo’ladi. Agar butun ro’yxat qidirilgan bo’lsa-yu $x$ topilmasa, yechim 0 ga teng bo’ladi. Chiziqli qidiruv algoritmi uchun psevdokod 2-Algoritm sifatida ko’rsatilgan.

**2-ALGORITM Chiziqli qidiruv algoritmi.**

**procedure** *linear search*($x$: butun son, $a_1, a_2, \dots, a_n$: har xil butun sonlar)  
$i := 1$  
**while** ($i \le n$ **and** $x \neq a_i$)  
$i := i + 1$  
**if** $i \le n$ **then** $location := i$  
**else** $location := 0$  
**return** $location$ {$location$ – bu $x$ ga teng bo’lgan hadning indeksi, yoki agar $x$ topilmasa 0 ga teng}

**BINAR QIDIRUV** Endi biz boshqa qidiruv algoritmini ko’rib chiqamiz. Ushbu algoritm ro’yxatda hadlar o’sib borish tartibida joylashgan bo’lsa ishlatilishi mumkin (masalan: agar hadlar sonlar bo’lsa, ular eng kichigidan eng kattasiga qarab sanab o’tiladi; agar ular so’zlar bo’lsa, leksikografik yoki alifbo tartibida sanab o’tiladi). Bu ikkinchi qidiruv algoritmi **binar qidiruv algoritmi (binary search algorithm)** deb ataladi. U qidirilayotgan elementni ro’yxatning o’rta hadi bilan taqqoslash orqali davom etadi. So’ngra ro’yxat bir xil o’lchamdagi yoki bu kichikroq ro’yxatlarning birida ikkinchisidan bitta kam had bo’lgan ikkita kichikroq qism-ro’yxatga bo’linadi. Qidiruv qidirilayotgan element va o’rta hadni taqqoslash asosida tegishli qism-ro’yxatga cheklash orqali davom etadi. Binar qidiruv chiziqli qidiruvga qaraganda ancha samarali: $n$ ta elementda chiziqli qidiruv $n$ tagacha, binar qidiruv esa taxminan $\log_2 n$ ta taqqoslash bajaradi. 3-misol binar qidiruv qanday ishlashini namoyish etadi.

<a id="M10-L-EX-10.1-03"></a>
**MISOL 3**

Quyidagi ro’yxatdan 19 ni qidirish:

1  2  3  5  6  7  8  10  12  13  15  16  18  19  20  22

***Yechim:*** Dastlab 16 ta haddan iborat bo’lgan ushbu ro’yxatni har birida sakkizta had bo’lgan ikkita kichikroq ro’yxatga bo’ling, ya’ni,

1  2  3  5  6  7  8  10 12  13  15  16  18  19  20  22.

So’ngra, 19 ni birinchi ro’yxatdagi eng katta had bilan taqqoslang. $10 < 19$ bo’lganligi sababli, 19 ni qidirish asl ro’yxatning 9-hadidan 16-hadigacha bo’lgan ro’yxat bilan cheklanishi mumkin. Keyin, sakkizta hadga ega bo’lgan ushbu ro’yxatni har birida to’rttadan had bo’lgan ikkita kichikroq ro’yxatga bo’ling, ya’ni,

12  13  15  16 18  19  20  22.

$16 < 19$ bo’lganligi sababli (19 ni birinchi ro’yxatning eng katta hadi bilan taqqoslaganda), qidiruv asl ro’yxatning 13-hadidan 16-hadigacha bo’lgan qismini o’z ichiga olgan ushbu ro’yxatlarning ikkinchisiga cheklanadi. 18 19 20 22 ro’yxati ikkita ro’yxatga bo’linadi, ya’ni,

18  19 20  22.

19 ushbu ikkita ro’yxatning birinchisidagi eng katta haddan katta bo’lmagani uchun (u ham 19 ga teng), qidiruv birinchi ro’yxatga cheklanadi: 18 19, u asl ro’yxatning 13 va 14-hadlarini o’z ichiga oladi. Keyin ikkita haddan iborat ushbu ro’yxat har birida bittadan had bo’lgan ikkita ro’yxatga bo’linadi: 18 va 19. $18 < 19$ bo’lgani uchun qidiruv ikkinchi ro’yxatga cheklanadi: ro’yxatning 14-hadini o’z ichiga olgan ro’yxatga, ya’ni 19. Qidiruv bitta hadgacha qisqargach, taqqoslash amalga oshiriladi va 19 asl ro’yxatdagi 14-had ekanligi aniqlanadi.

---

Endi binar qidiruv algoritmining qadamlarini belgilaymiz. $a_1 < a_2 < \dots < a_n$ bo’lgan $a_1, a_2, \dots, a_n$ ro’yxatidan $x$ butun sonini qidirish uchun, dastlab $x$ ni ro’yxatning o’rta hadi $a_m$ bilan taqqoslang, bu yerda $m = \lfloor(n + 1)/2\rfloor$. ($\lfloor x \rfloor$ – bu $x$ dan oshmaydigan eng katta butun son ekanligini yodda tuting.) Agar $x > a_m$ bo’lsa, $x$ ni qidirish ro’yxatning ikkinchi yarmiga, ya’ni $a_{m+1}, a_{m+2}, \dots, a_n$ ga cheklanadi. Agar $x$ $a_m$ dan katta bo’lmasa, $x$ ni qidirish ro’yxatning birinchi yarmiga, ya’ni $a_1, a_2, \dots, a_m$ ga cheklanadi.

Endilikda qidiruv ko’pi bilan $\lceil n/2 \rceil$ ta elementga ega bo’lgan ro’yxat bilan cheklandi. ($\lceil x \rceil$ – bu $x$ dan katta yoki unga teng bo’lgan eng kichik butun son ekanligini eslang.) Xuddi shu jarayondan foydalanib, $x$ ni cheklangan ro’yxatning o’rta hadi bilan taqqoslang. So’ngra qidiruvni ro’yxatning birinchi yoki ikkinchi yarmiga cheklang. Ushbu jarayonni bitta hadli ro’yxat olinmaguncha takrorlang. Shundan so’ng ushbu had $x$ ga teng yoki teng emasligini aniqlang. Binar qidiruv algoritmi uchun psevdokod 3-Algoritm sifatida keltirilgan.

**3-ALGORITM Binar qidiruv algoritmi.**

**procedure** *binary search* ($x$: butun son, $a_1, a_2, \dots, a_n$: o’sib boruvchi butun sonlar)  
$i := 1$ {$i$ – qidiruv oralig’ining chap oxiri}  
$j := n$ {$j$ – qidiruv oralig’ining o’ng oxiri}  
**while** $i < j$  
$m := \lfloor(i + j)/2\rfloor$  
**if** $x > a_m$ **then** $i := m + 1$  
**else** $j := m$  
**if** $x = a_i$ **then** $location := i$  
**else** $location := 0$  
**return** $location$ {$location$ – $x$ ga teng bo’lgan $a_i$ hadining $i$ indeksi, yoki $x$ topilmasa 0 ga teng}

3-Algoritm qidirilayotgan ketma-ketlik qismini ketma-ket toraytirish orqali davom etadi. Har qanday bosqichda faqat $a_i$ dan $a_j$ gacha bo’lgan hadlar ko’rib chiqiladi. Boshqacha aytganda, $i$ va $j$ mos ravishda qolgan hadlarning eng kichik va eng katta indekslaridir. 3-Algoritm ketma-ketlikning qidirilayotgan qismini to ketma-ketlikning faqat bitta hadi qolguniga qadar toraytirishda davom etadi. Bu amalga oshirilgandan so’ng, ushbu had $x$ ga teng yoki teng emasligini ko’rish uchun taqqoslash amalga oshiriladi.

### 10.1.3 Saralash <a id="M10-L-10.1.3"></a>

Ro’yxat elementlarini tartiblash yoki saralash ko’p uchraydigan muammo. Masalan, telefon ma’lumotnomasini tuzish uchun abonentlar ismlarini alifbo tartibida joylashtirish kerak bo’ladi. Xuddi shunday, qo’shiqlarni yuklab olish tartibida joylashtirish elektron musiqa do’koniga eng mashhur qo’shiqlarni aniqlash imkonini beradi. Kompyuterlarda ishlov beriladigan ma’lumotlarning sezilarli qismi saralashga sarflanadi, shuning uchun samarali saralash algoritmlari amaliyotda katta ahamiyatga ega.

Faraz qilaylik, bizda to’plamning elementlari ro’yxati berilgan va elementlar orasida tartib aniqlangan. **Saralash** — bu elementlarni o’sish tartibida joylashtirish. Masalan, $7, 2, 1, 4, 5, 9$ ro’yxatini saralash $1, 2, 4, 5, 7, 9$ ro’yxatini beradi; $d, h, c, a, f$ ro’yxatini (alifbo tartibida) saralash $a, c, d, f, h$ ni beradi. Saralashning ko’plab algoritmlari ishlab chiqilgan. Ulardan ba’zilari — **pufakchali saralash** (bubble sort), **kiritish saralashi** (insertion sort), tanlash saralashi, birlashtirish saralashi (merge sort), tez saralash (quicksort) va boshqalar. Ushbu bo’limda ikkita oddiy algoritmni ko’rib chiqamiz.

**PUFAKCHALI SARALASH** **Pufakchali saralash (bubble sort)** eng oddiy, lekin eng samarali bo’lmagan saralash algoritmlaridan biridir. U qo’shni elementlarni ketma-ket taqqoslab, agar ular noto’g’ri tartibda bo’lsa, o’rnini almashtirish orqali ro’yxatni o’sish tartibida joylashtiradi. Har bir o’tishda eng katta element ,,pufakcha” kabi ro’yxat oxiriga suzib chiqadi, shundan algoritm nomi kelib chiqqan.

<a id="M10-L-EX-10.1-04"></a>
**MISOL 4**

$3, 2, 4, 1, 5$ ro’yxatini o’sish tartibida joylashtirish uchun pufakchali saralashdan foydalaning.

***Yechim:*** Algoritm qadamlari 10.1.1-rasmda ko’rsatilgan. Birinchi o’tishda $3$ va $2$ o’rin almashadi ($2,3,4,1,5$), $3$ va $4$ joyida qoladi, $4$ va $1$ o’rin almashadi ($2,3,1,4,5$), $4$ va $5$ joyida qoladi: eng katta element $5$ o’z joyida. Ikkinchi o’tishda $2,3$ joyida, $3$ va $1$ o’rin almashadi ($2,1,3,4,5$), $3,4$ joyida. Uchinchi o’tishda $2$ va $1$ o’rin almashadi ($1,2,3,4,5$), $2,3$ joyida. To’rtinchi o’tishda $1,2$ joyida qoladi. Natija: $1, 2, 3, 4, 5$.

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M10-L-FIG-10.1.1"></a>
*Rasm 10.1.1: Pufakchali saralash qadamlari: ramkadagi juftlik taqqoslanadi va kerak bo’lsa, o’rin almashtiriladi.*
</p>
</figure>

Pufakchali saralash 4-Algoritmda psevdokod ko’rinishida keltirilgan.

**4-ALGORITM Pufakchali saralash algoritmi.**

**procedure** *bubblesort*($a_1, \dots, a_n$: $n \ge 2$ bo’lgan haqiqiy sonlar)  
**for** $i := 1$ **to** $n - 1$  
**for** $j := 1$ **to** $n - i$  
**if** $a_j > a_{j+1}$ **then** $a_j$ va $a_{j+1}$ o’rnini almashtirish  
{$a_1, \dots, a_n$ o’sib borish tartibida joylashgan}

**KIRITISH SARALASHI** **Kiritish saralashi (insertion sort)** oddiy saralash algoritmidir, biroq u odatda eng samaralilaridan emas. $n$ ta elementdan iborat ro’yxatni saralash uchun kiritish saralashi ikkinchi elementdan boshlanadi. Kiritish saralashi ushbu ikkinchi elementni birinchi element bilan taqqoslaydi va agar u birinchi elementdan oshmasa, uni birinchi elementdan oldin, agar u birinchi elementdan oshsa, birinchi elementdan keyin kiritadi. Bu vaqtda dastlabki ikkita element to’g’ri tartibda bo’ladi. Uchinchi element avval birinchi element bilan taqqoslanadi; agar u birinchi elementdan katta bo’lsa, u ikkinchi element bilan taqqoslanadi; u dastlabki uchta element orasida to’g’ri pozitsiyaga kiritiladi.

Umuman olganda, kiritish saralashining $j$-qadamida ro’yxatning $j$-elementi avvaldan saralangan $j - 1$ ta elementdan iborat ro’yxatdagi to’g’ri o’rniga kiritiladi. Ro’yxatga $j$-elementni kiritish uchun chiziqli qidiruv usulidan foydalaniladi; $j$-element ro’yxatning boshidagi avvaldan saralangan $j - 1$ ta element bilan to ushbu elementdan kam bo’lmagan birinchi element topilguncha yoki barcha $j - 1$ ta element bilan taqqoslanguncha ketma-ket taqqoslanadi; $j$-element birinchi $j$ ta element saralanadigan qilib to’g’ri pozitsiyaga kiritiladi. Algoritm oxirgi element $n - 1$ ta elementdan iborat avvaldan saralangan ro’yxatga nisbatan to’g’ri joylashtirilguncha davom etadi. Kiritish saralashi 5-Algoritmda psevdokodda tasvirlangan.

<a id="M10-L-EX-10.1-05"></a>
**MISOL 5**

3, 2, 4, 1, 5 ro’yxati elementlarini o’sib borish tartibida joylashtirish uchun kiritish saralashidan foydalaning.

***Yechim:*** Kiritish saralashi dastlab 2 va 3 ni taqqoslaydi. $3 > 2$ bo’lganligi sababli, u 2 ni birinchi o’ringa qo’yadi va ${2, 3}, 4, 1, 5$ ro’yxatini hosil qiladi (ro’yxatning saralangan qismi rangli ko’rsatilgan). Keyin u uchinchi element, 4 ni ro’yxatning saralangan qismiga $4 > 2$ va $4 > 3$ taqqoslashlarini amalga oshirish orqali kiritadi. $4 > 3$ bo’lganligi sababli, 4 uchinchi o’rinda qoladi. Bu vaqtda ro’yxat ${2, 3, 4}, 1, 5$ bo’ladi va biz dastlabki uchta elementning tartibi to’g’ri ekanligini bilamiz. Keyin, biz avvaldan saralangan $2, 3, 4$ elementlar orasidan to’rtinchi element, 1 uchun to’g’ri joyni topamiz. $1 < 2$ bo’lganligi sababli, biz ${1, 2, 3, 4}, 5$ ro’yxatini olamiz. Va nihoyat, biz $5 > 1, 5 > 2, 5 > 3$ va $5 > 4$ ni ketma-ket taqqoslash orqali 5 ni to’g’ri pozitsiyaga kiritamiz. $5 > 4$ bo’lganligi sababli, u ro’yxatning oxirida qolib, butun ro’yxat uchun to’g’ri tartibni hosil qiladi.

---

**5-ALGORITM Kiritish saralashi algoritmi.**

**procedure** *insertion sort*($a_1, a_2, \dots, a_n$: $n \ge 2$ bo’lgan haqiqiy sonlar)  
**for** $j := 2$ **to** $n$  
$i := 1$  
**while** $a_j > a_i$  
$i := i + 1$  
$m := a_j$  
**for** $k := 0$ **to** $j - i - 1$  
$a_{j-k} := a_{j-k-1}$  
$a_i := m$  
{$a_1, \dots, a_n$ o’sib borish tartibida joylashgan}

### 10.1.4 Satrlarni moslashtirish <a id="M10-L-10.1.4"></a>

Qidirish va saralash kompyuter fanida eng ko’p uchraydigan muammolar bo’lsa-da, boshqa ko’plab muammolar ham tez-tez yuzaga keladi. Ushbu muammolardan biri **andoza (pattern)** deb ataladigan ma’lum bir $P$ belgilari satri **matn (text)** deb ataladigan boshqa bir $T$ satri ichida uchrashi yoki uchramasligini va agar uchrasa, uning qayerda joylashganligini so’raydi. Masalan, 101 andozasi 11001011 satri ichida topilishi mumkinligini so’rashimiz mumkin. Tekshiruv orqali 101 andozasi 11001011 matnida to’rtta belgi siljishi bilan uchrashini ko’rishimiz mumkin, chunki 101 matnning beshinchi, oltinchi va yettinchi belgilari orqali hosil bo’lgan satrdir. Boshqa tomondan, 111 andozasi 110110001101 matni ichida uchramaydi.

Matn satrida andozaning qayerda uchrashini topish **satrlarni moslashtirish (string matching)** deb ataladi. Satrlarni moslashtirish keng ko’lamli ilovalarda, jumladan matn tahrirlash, spam-filtrlar, kompyuter tarmog’idagi hujumlarni qidiruvchi tizimlar, qidiruv tizimlari, plagiatni aniqlash, bioinformatika va boshqa ko’plab muhim ilovalarda muhim rol o’ynaydi. Masalan, matn tahrirlashda, biz satrni boshqa satr bilan almashtirishimiz uchun uning barcha uchrashish joylarini topishimiz kerak bo’lganda satrlarni moslashtirish muammosi yuzaga keladi. Qidiruv tizimlari qidiruv kalit so’zlarining veb-sahifalardagi so’zlar bilan mosligini izlaydi. Bioinformatikadagi ko’plab muammolar to’rtta asosdan iborat bo’lgan DNK molekulalarini o’rganishda yuzaga keladi: timin (T), adenin (A), sitozin (C) va guanin (G). DNK ketma-ketligini aniqlash jarayoni DNKdagi to’rtta asosning tartibini aniqlashdir. Bu T, A, C va G to’rtta harfidan tuzilgan satrlarni o’z ichiga olgan satrlarni moslashtirish muammolariga olib keladi. Masalan, CAG andozasi CATCACAGAGA matnida uchrashini so’rashimiz mumkin. Javob ha, chunki u beshta belgiga siljish orqali uchraydi. Genom haqidagi savollarni hal qilish satrlarni moslashtirish uchun samarali algoritmlardan foydalanishni talab qiladi, ayniqsa inson genomini ifodalovchi satr taxminan $3 \times 10^9$ ta belgidan iborat bo’lganligi sababli.

Endi biz satrlarni moslashtirish uchun to’la tanlash (brute force) algoritmini, **sodda satr moslashtiruvchi (naive string matcher)** deb ataladigan 6-Algoritmni tasvirlaymiz. Ushbu algoritmga kiritish biz moslashtirmoqchi bo’lgan $P = p_1p_2\dots p_m$ andoza va $T = t_1t_2\dots t_n$ matndir. Agar ushbu andoza $T$ matnda $s + 1$ pozitsiyadan boshlansa, biz $P$ andoza $T$ da $s$ **siljish (shift)** bilan uchraydi deymiz, ya’ni $t_{s+1} = p_1, t_{s+2} = p_2, \dots, t_{s+m} = p_m$ bo’lganda. Barcha to’g’ri siljishlarni topish uchun, sodda satr moslashtiruvchi barcha mumkin bo’lgan $s$ siljishlar orqali $s=0$ dan $s=n-m$ gacha yugurib chiqib, $s$ ning to’g’ri siljish ekanligini tekshiradi. 10.1.2-rasmda biz 6-Algoritmning $T = eceyeye$ matnida $P = eye$ andozasini qidirish uchun foydalanilgandagi jarayonini namoyish etamiz.

**6-ALGORITM Sodda satr moslashtiruvchi.**

**procedure** *string match* ($n, m$: musbat butun sonlar, $m \le n, t_1, t_2, \dots, t_n, p_1, p_2, \dots, p_m$: belgilar)  
**for** $s := 0$ **to** $n - m$  
$j := 1$  
**while** ($j \le m$ **and** $t_{s+j} = p_j$)  
$j := j + 1$  
**if** $j > m$ **then print** "$s$ – to’g’ri siljish (valid shift)"

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M10-L-FIG-10.1.2"></a>
*Rasm 10.1.2: <span class="math inline"><em>P</em> = <em>e</em><em>y</em><em>e</em></span> va <span class="math inline"><em>T</em> = <em>e</em><em>c</em><em>e</em><em>y</em><em>e</em><em>y</em><em>e</em></span> bo’lganda sodda satr moslashtiruvchining qadamlari. Mos tushishlar uzluksiz chiziq bilan, mos tushmasliklar esa egri-bugri chiziq bilan belgilangan. Algoritm ikkita to’g’ri siljishni topadi: <span class="math inline"><em>s</em> = 2</span> va <span class="math inline"><em>s</em> = 4</span>.*
</p>
</figure>

Sodda satr moslashtiruvchidan tashqari boshqa ko’plab satrlarni moslashtirish algoritmlari ham ishlab chiqilgan. Ushbu algoritmlar ularni sodda satr moslashtiruvchiga qaraganda samaraliroq qilish uchun hayratlanarli darajada xilma-xil yondashuvlardan foydalanadi. Ular haqida ko’proq ma’lumotni algoritmlar va bioinformatikaga oid adabiyotlarda (masalan, Kormen va boshqalarning ,,Algoritmlar: tuzilishi va tahlili” kitobida) topish mumkin.

### 10.1.5 Ochko’z algoritmlar (greedy algorithms) <a id="M10-L-10.1.5"></a>

Ushbu fanda biz o’rganadigan ko’plab algoritmlar **optimallashtirish muammolari (optimization problems)** ni hal qilish uchun mo’ljallangan. Bunday muammolarning maqsadi berilgan muammo uchun ba’zi bir parametr qiymatini minimallashtiradigan yoki maksimallashtiradigan yechimni topishdir. Ushbu matnda keyinroq o’rganiladigan optimallashtirish muammolariga eng kam umumiy masofaga ega bo’lgan ikkita shahar o’rtasidagi yo’nalishni topish, eng kam bitlardan foydalangan holda xabarlarni kodlash usulini aniqlash va eng kam optik tolali ulanishlardan foydalangan holda tarmoq tugunlari o’rtasidagi optik tolali aloqalar to’plamini topish kiradi.

Ajablanarlisi shundaki, ko’pincha eng oddiy yondashuvlardan biri optimallashtirish muammosining yechimiga olib keladi. Ushbu yondashuv optimal yechimga olib kelishi mumkin bo’lgan barcha qadamlar ketma-ketligini ko’rib chiqish o’rniga, har bir qadamda eng yaxshi tanlovni tanlaydi. Har bir qadamda "eng yaxshi" ko’rinadigan narsani tanlaydigan algoritmlar **ochko’z algoritmlar (greedy algorithms)** deb ataladi. Ochko’z algoritm ruxsat etilgan yechimni topishini bilganimizdan so’ng, uning optimal yechim topgan yoki yo’qligini aniqlashimiz kerak. (E’tibor bering, algoritm optimal yechim topadimi yoki yo’qmi, biz uni "ochko’z" deb ataymiz.) Buni amalga oshirish uchun biz yechimning optimal ekanligini isbotlaymiz yoki algoritmning optimal bo’lmagan yechim beradigan qarshi misolini (counterexample) ko’rsatamiz. Ushbu tushunchalarni yanada aniqroq qilish uchun biz tangalar yordamida qaytim beruvchi **kassir algoritmini (cashier’s algorithm)** ko’rib chiqamiz. (Ushbu algoritm kassir algoritmi deb ataladi, chunki kassalar elektron ko’rinishga kelishidan oldingi davrlarda kassirlar qaytim berish uchun ushbu algoritmdan tez-tez foydalanishgan.)

<a id="M10-L-EX-10.1-06"></a>
**MISOL 6**

$n$ sentlik qaytimni chorakliklar (25 sent), o’nliklar (10 sent), beshliklar (5 sent) va bir sentliklar yordamida eng kam umumiy miqdordagi tangalardan foydalanib berish muammosini ko’rib chiqing. Biz har bir qadamda lokal optimal tanlovni amalga oshirish orqali $n$ sent uchun qaytim beradigan ochko’z algoritmni o’ylab topishimiz mumkin; ya’ni har bir qadamda umumiy summani $n$ sentdan oshirib yubormasdan qaytimlar to’plamiga qo’shish mumkin bo’lgan eng katta nominaldagi tangani tanlaymiz. Masalan, 67 sent uchun qaytim berishda avval choraklik tangani tanlaymiz (42 sent qoladi). Keyin ikkinchi choraklik tangani tanlaymiz (17 sent qoladi), so’ngra o’nlik tangani (7 sent qoladi), keyin beshlik tangani (2 sent qoladi), undan keyin bir sentlik (1 sent qoladi), va nihoyat, yana bir sentlik tangani tanlaymiz. Jami: $25+25+10+5+1+1=67$ sent, 6 ta tanga.

---

Biz $n$ sent uchun istalgan tanga nominallari to’plamidan foydalanuvchi kassir algoritmini 7-Algoritm sifatida keltiramiz.

**7-ALGORITM Kassir algoritmi.**

**procedure** *change*($c_1, c_2, \dots, c_r$: tanga nominallarining qiymatlari, bu yerda $c_1 > c_2 > \dots > c_r$; $n$: musbat butun son)  
**for** $i := 1$ **to** $r$  
$d_i := 0$ {$d_i$ ishlatilgan $c_i$ nominaldagi tangalar sonini sanaydi}  
**while** $n \ge c_i$  
$d_i := d_i + 1$ {$c_i$ nominaldagi tangani qo’shish}  
$n := n - c_i$  
{$d_i$ bu $i = 1, 2, \dots, r$ uchun qaytimdagi $c_i$ nominaldagi tangalar sonidir}

Biz $c_1, c_2, \dots, c_r$ nominaldagi har qanday chekli tangalar to’plamidan foydalanib qaytim beradigan ochko’z algoritm hisoblangan kassir algoritmini tasvirlab berdik. Xususan, to’rtta nominal — choraklik, o’nlik, beshlik va bir sentliklar bo’lgan holatda bizda $c_1 = 25, c_2 = 10, c_3 = 5$ va $c_4 = 1$ bo’ladi. Ushbu holat uchun biz ushbu algoritm eng kam tangalardan foydalanish ma’nosida optimal yechimga olib kelishini ko’rsatamiz. Isbotni boshlashdan oldin, kassir algoritmi (7-Algoritm) har doim ham eng kam miqdordagi tangalardan foydalanib qaytim bermaydigan tangalar to’plamlari mavjudligini ko’rsatamiz. Masalan, agar biz faqat chorakliklar, o’nliklar va bir sentliklardan (beshlik tangalarsiz) foydalansak, kassir algoritmi 30 sent uchun oltita tangadan — bitta choraklik va beshta bir sentlikdan foydalanib qaytim qaytaradi, holbuki biz uchta tangadan, xususan uchta o’nlikdan foydalanishimiz mumkin edi.

**LEMMA 1** Agar $n$ musbat butun son bo’lsa, u holda chorakliklar, o’nliklar, beshliklar va bir sentliklar yordamida iloji boricha eng kam tanga ishlatib $n$ sent qaytim berilganda ko’pi bilan ikkita o’nlik, ko’pi bilan bitta beshlik, ko’pi bilan to’rtta bir sentlik bo’ladi hamda bir vaqtning o’zida ikkita o’nlik va bitta beshlik bo’lishi mumkin emas. O’nlik, beshlik va bir sentliklardagi qaytim miqdori 24 sentdan oshishi mumkin emas.

*Isbot.* Biz ziddiyat (qarama-qarshilik) orqali isbotlashdan foydalanamiz. Biz agar ma’lum turdagi tangalar soni belgilanganidan ko’p bo’lsa, ularni bir xil qiymatga ega bo’lgan kamroq tangalar bilan almashtirishimiz mumkinligini ko’rsatamiz. E’tibor bering, agar bizda uchta o’nlik bo’lsa, ularni bitta choraklik va bitta beshlik bilan almashtirishimiz mumkin; agar bizda ikkita beshlik bo’lsa, ularni bitta o’nlik bilan almashtirishimiz mumkin; agar bizda beshta bir sentlik bo’lsa, ularni bitta beshlik bilan almashtirishimiz mumkin; agar bizda ikkita o’nlik va bitta beshlik bo’lsa, ularni bitta choraklik bilan almashtirishimiz mumkin. Bizda ko’pi bilan ikkita o’nlik, bitta beshlik va to’rtta bir sentlik bo’lishi mumkin bo’lganligi sababli va bizda bir vaqtning o’zida ikkita o’nlik va bitta beshlik bo’lishi mumkin emasligi sababli, o’nlik, beshlik va bir sentliklar orqali qaytariladigan maksimal qiymat $10+10+4=24$ sentga teng degan xulosa kelib chiqadi.

**TEOREMA 1** Kassir algoritmi (7-Algoritm) chorakliklar, o’nliklar, beshliklar va bir sentliklardan foydalanib qaytim berishda doimo eng kam tangalardan foydalangan holda qaytim beradi.

*Isbot.* Ziddiyat orqali isbotlashdan foydalanamiz. Faraz qilaylik shunday $n$ musbat butun son mavjudki, $n$ sent uchun choraklik, o’nlik, beshlik va bir sentliklardan foydalanib ochko’z algoritm topganidan ko’ra kamroq tanga ishlatadigan qaytim berish usuli bor. Avval shuni ta’kidlaymizki, ushbu optimal usulda ishlatilgan chorakliklar soni $q'$ ochko’z algoritm orqali ishlatilgan chorakliklar soni $q$ bilan bir xil bo’lishi kerak. Buni ko’rsatish uchun avvalo shuni ta’kidlaymizki, ochko’z algoritm imkon qadar ko’proq chorakliklardan foydalanadi, shuning uchun $q' \le q$. Biroq, shuningdek, $q'$ $q$ dan kichik bo’lishi ham mumkin emas. Agar shunday bo’lsa, biz qaytimni qaytarishning ushbu optimal usulida kamida 25 sentni o’nlik, beshlik va bir sentliklar yordamida to’ldirishimiz kerak bo’lar edi. Lekin Lemma 1 ga ko’ra bu imkonsiz.

Ikki xil qaytim berish usulida bir xil miqdordagi chorakliklar bo’lishi kerakligi sababli, ushbu ikki usuldagi o’nlik, beshlik va bir sentliklarning qiymati bir xil bo’lishi va bu tangalarning qiymati 24 sentdan oshmasligi kerak. O’nlik tangalar soni bir xil bo’lishi kerak, chunki ochko’z algoritm imkon qadar ko’p o’nliklardan foydalangan va Lemma 1 ga ko’ra, eng kam tangalardan foydalanib qaytim qilinganda ko’pi bilan bitta beshlik va to’rtta bir sentlik olinadi, shu sababli qaytim berishning optimal usulida ham iloji boricha ko’proq o’nliklar olinadi. Xuddi shunday holatda, biz bir xil miqdordagi beshlik va oxir-oqibat, bir xil miqdordagi bir sentliklarga ega bo’lamiz. Bu farazimizga zid.

Ochko’z algoritm belgilangan mezon bo’yicha har bir qadamda eng yaxshi tanlovni amalga oshiradi. Keyingi misol tanlash uchun mavjud bo’lgan ko’plab mumkin bo’lgan mezonlardan qaysi birini tanlashni hal qilish qiyin bo’lishi mumkinligini ko’rsatadi.

<a id="M10-L-EX-10.1-07"></a>
**MISOL 7**

Faraz qilaylik, bizda boshlanish va tugash vaqtlari oldindan belgilangan taklif qilingan ma’ruzalar to’plami mavjud. Ma’ruza boshlangandan so’ng u tugaguniga qadar davom etishi, ikkita ma’ruza bir vaqtning o’zida davom etishi mumkin emasligi hamda bir ma’ruza boshqasi tugagan vaqtda boshlanishi mumkinligi shartlaridan kelib chiqib, ma’ruzalar zalida iloji boricha ko’proq ma’ruzalarni rejalashtirish uchun ochko’z algoritmni ishlab chiqing. Faraz qilamizki, $j$-ma’ruza $s_j$ vaqtida (bu yerda $s$ *start* so’zidan) boshlanadi va $e_j$ vaqtida (bu yerda $e$ *end* so’zidan) tugaydi.

***Yechim:*** Eng ko’p ma’ruzalarni rejalashtirish uchun, ya’ni optimal jadval tuzish uchun ochko’z algoritmdan foydalanishda, har bir qadamda qaysi ma’ruzani qo’shishni qanday tanlashni hal qilishimiz kerak. Har bir qadamda ma’ruzani tanlash uchun turli mezonlardan foydalanishimiz mumkin, bu yerda biz avval tanlangan ma’ruzalarga to’g’ri kelmaydigan ma’ruzalar ichidan tanlaymiz. Masalan, biz ma’ruzalarni eng erta boshlanish vaqti bo’yicha qo’shishimiz, eng qisqa vaqt bo’yicha qo’shishimiz, eng erta tugash vaqti bo’yicha qo’shishimiz yoki boshqa qandaydir mezonlardan foydalanishimiz mumkin.

Keling, endi ushbu ehtimoliy mezonlarni ko’rib chiqaylik. Faraz qilaylik, biz allaqachon tanlangan ma’ruzalarga mos keladigan ma’ruzalar ichidan eng erta boshlanadiganini qo’shamiz. Biz bunday algoritm har doim ham optimal jadvalni bermasligini ko’rish uchun qarshi misol keltirishimiz mumkin. Masalan, faraz qilaylik bizda uchta ma’ruza bor: 1-ma’ruza ertalab soat 8:00 da boshlanib peshin 12:00 da tugaydi, 2-ma’ruza soat 9:00 da boshlanib 10:00 da tugaydi, 3-ma’ruza soat 11:00 da boshlanib 12:00 da tugaydi. Biz avval 1-ma’ruzani tanlaymiz, chunki u eng erta boshlanadi. Ammo 1-ma’ruzani tanlaganimizdan so’ng, biz 2-ma’ruzani yoki 3-ma’ruzani tanlay olmaymiz, chunki ularning ikkalasi ham 1-ma’ruza bilan ustma-ust tushadi. Shuning uchun, ushbu ochko’z algoritm faqat bitta ma’ruzani tanlaydi. Bu optimal emas, chunki biz vaqtlari ustma-ust tushmaydigan 2-ma’ruza va 3-ma’ruzani rejalashtirishimiz mumkin edi.

Endi faraz qilaylik, biz avval tanlangan ma’ruzalar bilan ustma-ust tushmaydigan ma’ruzalar orasidan eng qisqa vaqt davom etadiganini qo’shamiz. Yana biz ushbu ochko’z algoritm doimo optimal jadval hosil qilmasligini ko’rsatish uchun qarshi misol keltirishimiz mumkin. Shunday qilib, faraz qilaylik bizda uchta ma’ruza bor: 1-ma’ruza soat 8:00 da boshlanib 9:15 da tugaydi, 2-ma’ruza 9:00 da boshlanib 10:00 da tugaydi va 3-ma’ruza 9:45 da boshlanib 11:00 da tugaydi. Biz eng qisqa bo’lgani, ya’ni bir soat talab qilgani uchun 2-ma’ruzani tanlaymiz. Biz 2-ma’ruzani tanlaganimizdan so’ng, 1-ma’ruza yoki 3-ma’ruzani tanlay olmaymiz, chunki ularning hech biri 2-ma’ruza bilan mos kelmaydi. Shu sababli, bu ochko’z algoritm faqat bitta ma’ruzani tanlaydi. Biroq, vaqtlari o’zaro mos keladigan ikkita ma’ruzani — 1-ma’ruza va 3-ma’ruzani tanlash mumkin.

Biroq shuni ko’rsatish mumkinki, agar har bir qadamda biz allaqachon tanlangan ma’ruzalar bilan mos keladigan ma’ruzalar orasidan eng erta tugash vaqtiga ega bo’lgan ma’ruzani tanlasak, iloji boricha ko’p ma’ruzalarni rejalashtirgan bo’lamiz. Buni matematik induksiya usuli (7-mavzu) yordamida isbotlash mumkin. Qilinadigan birinchi qadam — bu ma’ruzalarni ularning tugash vaqti o’sib borishiga qarab tartiblash. Ushbu saralashdan so’ng, ma’ruzalarni $e_1 \le e_2 \le \dots \le e_n$ qilib qayta raqamlaymiz. Natijadagi ochko’z algoritm 8-Algoritm sifatida keltirilgan.

---

**8-ALGORITM Ma’ruzalarni rejalashtirish uchun ochko’z algoritm.**

**procedure** *schedule*($s_1 \le s_2 \le \dots \le s_n$: ma’ruzalarning boshlanish vaqtlari,  
$e_1 \le e_2 \le \dots \le e_n$: ma’ruzalarning tugash vaqtlari)  
ma’ruzalarni tugash vaqti bo’yicha saralash va $e_1 \le e_2 \le \dots \le e_n$ qilib qayta raqamlash  
$S := \emptyset$  
**for** $j := 1$ **to** $n$  
**if** $j$-ma’ruza $S$ bilan mos kelsa (compatible) **then**  
$S := S \cup \{j\text{-ma'ruza}\}$  
**return** $S$ {$S$ rejalashtirilgan ma’ruzalar to’plami}

**TO’XTASH MUAMMOSI (THE HALTING PROBLEM)** Kompyuter fanidagi eng mashhur teoremalardan biri shuni ko’rsatadiki, kompyuter yordamida hal qilib bo’lmaydigan muammolar mavjud. Xususan, **to’xtash muammosi** shunday bir algoritm yoki protsedura bor yoki yo’qligini so’raydiki, u kompyuter dasturini va o’sha dastur uchun kiritish (input) ma’lumotlarini qabul qilib, o’sha kiritish bilan ishga tushirilganda dasturning qachondir to’xtashini (halt) yoki yo’qligini aniqlab bera oladi. Keling, buni aniqroq qilib tushuntiramiz.

Birinchidan, kompyuter dasturini ma’lumotlar bilan bir xil tarzda satr sifatida ifodalash mumkinligiga e’tibor bering. (Shuning uchun dastur va ma’lumotlarni kompyuter xotirasida saqlash mumkin.) Natijada, kompyuter dasturining o’zi boshqa bir dastur uchun kiritish sifatida berilishi mumkin. Bunday qilinganida dastur o’qilishi kutilgan kompyuter dasturidagi kabi oddiy belgilardan iborat satr sifatida qayta ishlanadi.

Endi biz har qanday kompyuter dasturi ko’rsatilgan kiritish bilan ta’minlanganda qachondir to’xtashini har doim ham aniqlab bera olmaydi degan qarama-qarshilik orqali (ziddiyat orqali isbotlash usuli yordamida) isbotni keltirishga tayyormiz (10.1.3-rasm).

<figure>
<p>
<a id="M10-L-FIG-10.1.3"></a>
*Rasm 10.1.3: To’xtash muammosining yechimsiz ekanligini ko’rsatish.*
</p>
</figure>

Birinchidan, to’xtash muammosining yechimi, ya’ni $H(P, I)$ protsedurasi (algoritmi) mavjud deb faraz qilaylik. $H(P, I)$ protsedurasi $P$ dasturni va $P$ dastur uchun $I$ kiritish ma’lumotlarini o’ziga kiritish sifatida qabul qiladi. Agar $P$ dasturi $I$ kiritish bilan ishga tushirilganda qachondir to’xtasa, $H(P, I)$ ,,to’xtaydi” (halts) degan satrni chop etadi va to’xtaydi. Agar $P$ dasturi $I$ kiritish bilan ishga tushirilganda to’xtamasa, $H(P, I)$ ,,cheksiz aylanadi” (loops forever) degan satrni chop etadi va to’xtaydi.

Endi, xuddi shu $H(P, I)$ protsedurasidan o’zining ichki dasturi (qism dastur) sifatida foydalanuvchi va kiritish sifatida $P$ dasturini qabul qiluvchi $K(P)$ protsedurasini ko’rib chiqaylik. (Eslang, kiritish shunchaki satr hisoblanadi, shuning uchun dastur o’zining kiritishi bo’lishi mumkin.) $K(P)$ ga $P$ dasturi kiritish sifatida berilganda, u avvalo $H(P, P)$ ni chaqiradi. Agar $H(P, P)$ ning natijasi ,,cheksiz aylanadi” bo’lsa, ya’ni $P$ dasturiga $P$ kiritish sifatida berilganda u cheksiz aylansa, u holda $K(P)$ to’xtaydi. Agar $H(P, P)$ ning natijasi ,,to’xtaydi” bo’lsa, ya’ni $P$ dasturiga $P$ kiritish sifatida berilganda to’xtasa, u holda $K(P)$ cheksiz aylanadi. Bunga agar $H(P, P)$ to’xtasa, $K(P)$ ni cheksiz tsiklni bajarishga o’tkazish orqali erishiladi.

Endi biz $K$ dasturini ayni shu $K$ dasturining o’ziga kiritish sifatida beramiz. $K$ ga kiritish sifatida $K$ berilsa, nima bo’ladi? Agar $H(K, K)$ ning natijasi ,,cheksiz aylanadi” bo’lsa, bu $K$ ga kiritish sifatida $K$ berilganda u cheksiz aylanishini anglatadi. Biroq, $K$ ning ta’rifiga ko’ra, agar $H(K, K)$ ning natijasi ,,cheksiz aylanadi” bo’lsa, u holda $K(K)$ to’xtashi kerak. Qarama-qarshilik (ziddiyat).

Endi $H(K, K)$ ning natijasi ,,to’xtaydi” deb faraz qilaylik. Bu $K$ ga kiritish sifatida $K$ berilganda u to’xtashini anglatadi. Biroq, $K$ ning ta’rifiga ko’ra, agar $H(K, K)$ ,,to’xtaydi” degan natija bersa, $K(K)$ cheksiz aylanishi kerak. Yana bir qarama-qarshilik.

Natijada, bunday $H(P, I)$ protsedurasi mavjud bo’lishi mumkin emas. Biz to’xtash muammosini hal qilib bo’lmasligini isbotladik. Bu natijani 1936-yilda ingliz matematigi Alan Tyuring isbotlagan.

**ALAN MATHISON TYURING (1912 – 1954)**

Ingliz matematigi va mantiqchisi Alan Tyuring Kembrij universitetining King’s kollejida tahsil olgan. 1936-yilda e’lon qilingan ,,Hisoblanuvchi sonlar haqida” maqolasida u hisoblashning abstrakt modeli — bugun *Tyuring mashinasi* deb ataladigan qurilmani taklif qildi va to’xtash muammosini hech bir algoritm hal qila olmasligini isbotladi. Bu natija algoritm tushunchasining chegaralarini ko’rsatgan birinchi chuqur teoremalardan biridir. Ikkinchi jahon urushi yillarida Tyuring Bletchli-Parkda ,,Enigma” shifrini ochish ishlariga rahbarlik qilgan. Urushdan keyin u dastlabki elektron kompyuterlarni loyihalashda qatnashgan va sun’iy intellekt sohasiga asos solgan ,,Tyuring testi”ni taklif qilgan. Kompyuter fanlari bo’yicha eng nufuzli mukofot — Tyuring mukofoti uning nomi bilan ataladi.

### 10.1.6 Mashqlar <a id="M10-L-10.1.6"></a>

1.  1, 8, 12, 9, 11, 2, 14, 5, 10, 4 ro’yxatidan maksimal qiymatni topish uchun 1-Algoritm tomonidan bajarilgan barcha qadamlarni sanab o’ting.

2.  Quyidagi protseduralar matnda (1-Algoritmdan keyin) tavsiflangan algoritmning qaysi xususiyatlariga ega ekanligini va qaysilari yetishmasligini aniqlang.

    1.  **procedure** *double*($n$: musbat butun son)  
        **while** $n > 0$  
        $n := 2n$

    2.  **procedure** *divide*($n$: musbat butun son)  
        **while** $n \geq 0$  
        $m := 1/n$  
        $n := n - 1$

    3.  **procedure** *sum*($n$: musbat butun son)  
        $sum := 0$  
        **while** $i < 10$  
        $sum := sum + i$

    4.  **procedure** *choose*($a, b$: butun sonlar)  
        $x := a \text{ yoki } b$

<!-- -->

3.  Ro’yxatdagi barcha butun sonlarning yig’indisini topadigan algoritm o’ylab toping.

4.  Kiritish sifatida $n$ ta butun sonlar ro’yxatini qabul qiladigan va ro’yxatdagi butun sonni undan keyingisidan ayirish orqali olingan eng katta farqni chiqaradigan algoritmni tavsiflang.

5.  Kamaymaydigan tartibda $n$ ta butun sonlar ro’yxatini kiritish sifatida qabul qiladigan va bir martadan ko’proq uchraydigan barcha qiymatlar ro’yxatini chiqaradigan algoritmni tavsiflang. (Yodda tutingki, agar ro’yxatdagi har bir butun son o’zidan oldingi butun sondan kichik bo’lmasa, butun sonlar ro’yxati kamaymaydigan hisoblanadi.)

6.  $n$ ta butun sonlar ro’yxatini kiritish sifatida qabul qiladigan va ro’yxatdagi manfiy butun sonlar miqdorini topadigan algoritmni tavsiflang.

7.  $n$ ta butun sonlar ro’yxatini kiritish sifatida qabul qiladigan va ro’yxatdagi oxirgi juft butun sonning joylashuvini topadigan, agar ro’yxatda juft sonlar bo’lmasa, 0 ni qaytaradigan algoritmni tavsiflang.

8.  $n$ ta turli butun sonlar ro’yxatini kiritish sifatida qabul qiladigan va ro’yxatdagi eng katta juft butun sonning joylashuvini topadigan, agar ro’yxatda juft sonlar bo’lmasa, 0 ni qaytaradigan algoritmni tavsiflang.

9.  **Palindrom** shunday satrki, u oldinga va orqaga bir xil o’qiladi. $n$ ta belgidan iborat satr palindrom ekanligini aniqlash uchun algoritm tavsiflang.

10. $x^n$ ni hisoblash uchun algoritm o’ylab toping, bu yerda $x$ haqiqiy son va $n$ butun son. [Ko’rsatma: Dastlab $n$ manfiy bo’lmagan holat uchun 1 dan boshlab ketma-ket $x$ ga ko’paytirish orqali $x^n$ ni hisoblash protsedurasini keltiring. So’ngra bu protsedurani kengaytiring va $n$ manfiy bo’lganda $x^n$ ni hisoblash uchun $x^{-n} = 1/x^n$ ekanligidan foydalaning.]

11. Faqat o’zlashtirish operatorlaridan foydalanib, $x$ va $y$ o’zgaruvchilarining qiymatlarini almashtiradigan algoritmni tavsiflang. Buni bajarish uchun eng kamida nechta o’zlashtirish operatori kerak bo’ladi?

12. Faqat o’zlashtirish operatorlaridan foydalanib $(x, y, z)$ uchlikni $(y, z, x)$ ga almashtiradigan algoritmni tavsiflang. Eng kamida nechta o’zlashtirish operatori kerak bo’ladi?

13. 1, 3, 4, 5, 6, 8, 9, 11 ketma-ketligida 9 ni qidirish uchun foydalaniladigan barcha qadamlarni sanab o’ting, agar foydalanilsa:

    1.  chiziqli qidiruv.

    2.  binar qidiruv.

14. 13-mashqda berilgan ketma-ketlikda 7 ni chiziqli qidiruv va binar qidiruv yordamida qidirish uchun foydalaniladigan barcha qadamlarni sanab o’ting.

15. O’sish tartibida bo’lgan $a_1, a_2, \dots, a_n$ butun sonlar ro’yxatida $x$ butun sonini mos joyga kiritadigan algoritmni tavsiflang.

16. Natural sonlarning chekli ketma-ketligidagi eng kichik butun sonni topish uchun algoritmni tavsiflang.

17. Butun sonlarning chekli ro’yxatida eng katta elementning birinchi uchrashish joyini topadigan algoritmni tavsiflang, bunda ro’yxatdagi butun sonlar o’zaro farq qilishi shart emas.

18. Butun sonlarning chekli ro’yxatida eng kichik elementning oxirgi uchrashish joyini topadigan algoritmni tavsiflang, bunda ro’yxatdagi butun sonlar o’zaro farq qilishi shart emas.

19. Uchta butun sondan iborat to’plamning maksimum, mediana, o’rtacha qiymati (mean) va minimumini chiqaradigan algoritmni tavsiflang. (Butun sonlar to’plamining **medianasi** - bu sonlar o’sish tartibida ro’yxatga olinganda ro’yxatdagi o’rta elementdir. Butun sonlar to’plamining **o’rtacha qiymati** - butun sonlar yig’indisining to’plamdagi sonlar miqdoriga nisbatidir.)

20. Butun sonlarning chekli ketma-ketligida eng katta va eng kichik butun sonlarni topish uchun algoritmni tavsiflang.

21. Ixtiyoriy uzunlikdagi butun sonlar ketma-ketligining dastlabki uchta hadini o’sish tartibida joylashtiradigan algoritmni tavsiflang.

22. Inglizcha gapdagi eng uzun so’zni topish uchun algoritmni tavsiflang (bu yerda gap - bu belgilar, ya’ni harf yoki bo’sh joylar ketma-ketligi bo’lib, ular almashinib keladigan so’zlar va bo’sh joylarga bo’linishi mumkin).

23. Butun sonlarning chekli to’plamidan boshqa bir chekli butun sonlar to’plamiga o’tkazuvchi funksiyaning ustiga (onto) ekanligini aniqlaydigan algoritmni tavsiflang.

24. Chekli to’plamdan boshqa bir chekli to’plamga o’tkazuvchi funksiyaning birga-bir (one-to-one) ekanligini aniqlaydigan algoritmni tavsiflang.

25. Bitli satrdagi har bir bitning 1 ekanligini tekshirish orqali satrdagi 1 lar sonini hisoblaydigan algoritmni tavsiflang.

26. 3-Algoritmni shunday o’zgartiringki, binar qidiruv protsedurasi algoritmning har bir bosqichida $x$ ni $a_m$ bilan solishtirsin va agar $x = a_m$ bo’lsa, algoritm to’xtasin. Algoritmning ushbu versiyasi qanday afzallikka ega?

27. **Uchlik qidiruv algoritmi** (ternary search algorithm) o’sib boruvchi butun sonlar ro’yxatida ro’yxatni ketma-ket uchta teng (yoki imkon qadar teng) o’lchamdagi qism-ro’yxatlarga bo’lish va qidiruvni mos qism bilan cheklash orqali elementni topadi. Ushbu algoritmning qadamlarini aniqlang.

28. O’sib boruvchi butun sonlar ro’yxatida ro’yxatni ketma-ket to’rtta teng (yoki imkon qadar teng) o’lchamdagi qism-ro’yxatlarga bo’lish va qidiruvni mos qism bilan cheklash orqali elementni topadigan algoritmning qadamlarini aniqlang.

Elementlar ro’yxatida bir xil element bir necha marta uchrashi mumkin. Bunday ro’yxatning **modasi** shunday elementki, u boshqa har qanday elementga nisbatan kam bo’lmagan miqdorda uchraydi; agar bir nechta element maksimal marta paydo bo’lsa, ro’yxat bittadan ortiq modaga ega bo’ladi.

29. Kamaymaydigan butun sonlar ro’yxatidan modani topadigan algoritm o’ylab toping. (Yodda tutingki, agar har bir had undan oldingi haddan kichik bo’lmasa, butun sonlar ro’yxati kamaymaydigan hisoblanadi.)

30. Barcha modalarni topadigan algoritm o’ylab toping. (Yodda tutingki, agar har bir had undan oldingi haddan kichik bo’lmasa, butun sonlar ro’yxati kamaymaydigan hisoblanadi.)

31. Agar ikkita satrning har biri o’z belgilarining o’rnini almashtirish orqali boshqasidan hosil qilinishi mumkin bo’lsa, ular **anagrammalar** deyiladi. Ikkita satr anagramma ekanligini aniqlash uchun algoritm o’ylab toping.

    1.  avval satrlarda qatnashgan har bir belgining chastotasini topish orqali.

    2.  avval ikkala satrdagi belgilarni saralash orqali.

## 10.2-§. Funksiyalarning o’sishi <a id="M10-L-10.2"></a>

### 10.2.1 Kirish <a id="M10-L-10.2.1"></a>

Oldingi bo’limda biz algoritm tushunchasini muhokama qildik va turli muammolarni hal qiladigan, jumladan, ro’yxatdan elementni qidirish va ro’yxatni saralash algoritmlarini kiritdik. Endi bu algoritmlar qanchalik *samarali* ekanini taqqoslash uchun til kerak. Muammoni hal qilish uchun ketadigan vaqt faqat bajariladigan amallar soniga emas, balki dasturni ishga tushiradigan apparat (hardware) va dasturiy ta’minotga (software) ham bog’liq. Biroq apparat va dasturiy ta’minotni almashtirganimizda $n$ o’lchamdagi muammoni hal qilish vaqti taqriban biror o’zgarmas songa ko’payadi xolos. Masalan, superkompyuter $n$ o’lchamdagi muammoni shaxsiy kompyuterga qaraganda million marta tezroq hal qilishi mumkin, lekin bu ko’paytuvchi $n$ ga bog’liq emas.

Ushbu bo’limda kiritiladigan **katta-$O$ belgisi**ning (big-$O$ notation) afzalligi shundaki, u o’zgarmas ko’paytuvchilar va kichikroq tartibli hadlar haqida qayg’urmasdan funksiyaning o’sishini baholash imkonini beradi. Katta-$O$ belgisidan foydalanib, algoritmda ishlatiladigan turli amallar bir xil vaqt talab qiladi deb faraz qilishimiz mumkin, bu esa tahlilni ancha soddalashtiradi.

Katta-$O$ belgisi yordamida kiritish hajmi oshgani sayin algoritmdan foydalanish amaliymi yoki yo’qligini aniqlash va ikkita algoritmni taqqoslash mumkin. Masalan, bitta muammo uchun ikkita algoritmdan biri $100n^2 + 17n + 4$ ta, ikkinchisi $n^3$ ta amal bajarsa, $n$ katta bo’lganda birinchi algoritm ancha kam amal bajaradi, garchi $n$ kichik bo’lganda (masalan, $n = 10$ da: $10\,174$ ga qarshi $1000$) ko’proq amal ishlatsa ham.

Bu bo’lim katta-$O$ belgisi hamda unga aloqador katta-Omega ($\Omega$) va katta-Teta ($\Theta$) belgilarini tanishtiradi va algoritmlarni tahlil qilishda ishlatiladigan muhim funksiyalar uchun baholarni o’rnatadi.

### 10.2.2 Katta-$O$ belgisi <a id="M10-L-10.2.2"></a>

Funksiyalarning o’sishi ko’pincha maxsus belgi yordamida tasvirlanadi. Quyidagi ta’rif ushbu belgini tavsiflaydi.

<a id="M10-L-DEF-10.2-01"></a>
> **Ta'rif 1.**
>
> $f$ va $g$ butun sonlar to’plamidan yoki haqiqiy sonlar to’plamidan haqiqiy sonlar to’plamiga akslantiruvchi funksiyalar bo’lsin. Agar shunday $C$ va $k$ o’zgarmaslar mavjud bo’lsaki, $x > k$ bo’lganda $$|f(x)| \leq C|g(x)|$$ bajarilsa, $f(x)$ funksiya $O(g(x))$ deyiladi. [Bu ,,$f(x)$ funksiya $g(x)$ ning katta-O si” deb o’qiladi.]
>


***Eslatma.*** Intuitiv ravishda, $f(x)$ ning $O(g(x))$ ekanligi shuni anglatadiki, $x$ cheksiz o’sganda $f(x)$ funksiya $g(x)$ ning qandaydir o’zgarmas karralisidan tezroq o’smaydi.

Ta’rifdagi $C$ va $k$ o’zgarmaslar $f(x)$ ning $O(g(x))$ ekanligi munosabatining **guvohlari** (witnesses) deb ataladi. $f(x)$ ning $O(g(x))$ ekanligini ko’rsatish uchun $x > k$ bo’lganda $|f(x)| \leq C|g(x)|$ bajariladigan faqat *bitta* juft guvohni topish kifoya.

Agar bir juft guvoh mavjud bo’lsa, guvohlarning *cheksiz ko’p* juftligi mavjud bo’ladi. Haqiqatan, $C$ va $k$ guvohlar bo’lsa, $C < C'$ va $k < k'$ bo’lgan ixtiyoriy $C'$ va $k'$ ham guvohlar juftligi bo’ladi, chunki $x > k' > k$ bo’lganda $|f(x)| \leq C|g(x)| \leq C'|g(x)|$.

Katta-$O$ belgisining tarixi Katta-$O$ belgisi matematikada bir asrdan ko’proq vaqtdan beri ishlatiladi. Nemis matematigi Paul Bachmann 1892-yilda sonlar nazariyasiga oid kitobida katta-$O$ belgisini birinchi bo’lib kiritgan. U ba’zan butun faoliyati davomida ushbu belgidan foydalangan nemis matematigi Edmund Landau sharafiga **Landau belgisi** deb ataladi. Belgining kompyuter fanlarida qo’llanilishini katta-$\Omega$ va katta-$\Theta$ belgilarini ham kiritgan Donald Knuth ommalashtirgan.

**TA’RIF BILAN ISHLASH** Guvohlarni topishning foydali yondashuvi: avval $x > k$ bo’lganda $|f(x)|$ ni oson baholash imkonini beruvchi $k$ ni tanlaymiz, so’ngra bu bahodan $x > k$ uchun $|f(x)| \leq C|g(x)|$ bajariladigan $C$ ni topamiz. Bu yondashuv 1-misolda ko’rsatilgan.

<a id="M10-L-EX-10.2-01"></a>
**MISOL 1**

$f(x) = x^2 + 2x + 1$ funksiya $O(x^2)$ ekanligini ko’rsating.

***Yechim:*** $x > 1$ bo’lganda $x < x^2$ va $1 < x^2$. Shuning uchun $$0 \leq x^2 + 2x + 1 \leq x^2 + 2x^2 + x^2 = 4x^2 \qquad (x > 1),$$ (10.2.1-rasm). Demak, $C = 4$ va $k = 1$ guvohlar $f(x)$ ning $O(x^2)$ ekanligini ko’rsatadi. (Bu yerda modul belgisi shart emas: $x$ musbat bo’lganda barcha funksiyalar musbat.)

Muqobil ravishda, $x > 2$ bo’lganda $2x \leq x^2$ va $1 \leq x^2$, shuning uchun $$0 \leq x^2 + 2x + 1 \leq x^2 + x^2 + x^2 = 3x^2,$$ ya’ni $C = 3$ va $k = 2$ ham guvoh bo’la oladi.

,,$f(x)$ funksiya $O(x^2)$” munosabatida $x^2$ ni yetarlicha katta $x$ larda undan kattaroq qiymat qabul qiluvchi ixtiyoriy funksiya bilan almashtirish mumkin: $f(x)$ funksiya $O(x^3)$, $O(x^2 + x + 7)$ va hokazo.

Shuningdek, $x > 1$ da $x^2 < x^2 + 2x + 1$ bo’lgani uchun $x^2$ funksiya $O(x^2 + 2x + 1)$ dir ($C = 1$, $k = 1$).

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M10-L-FIG-10.2.1"></a>
*Rasm 10.2.1: <span class="math inline"><em>x</em><sup>2</sup> + 2<em>x</em> + 1</span> funksiya <span class="math inline"><em>O</em>(<em>x</em><sup>2</sup>)</span> dir. <span class="math inline"><em>f</em>(<em>x</em>) &lt; 4<em>x</em><sup>2</sup></span> shartni qanoatlantiruvchi qism rangli ko’rsatilgan.*
</p>
</figure>

1-misoldagi $f(x) = x^2 + 2x + 1$ va $g(x) = x^2$ funksiyalar uchun ham $f(x)$ funksiya $O(g(x))$, ham $g(x)$ funksiya $O(f(x))$. Ushbu ikkala munosabatni qanoatlantiruvchi funksiyalar **bir xil tartibli** (same order) deyiladi. Bu tushunchaga bo’lim oxirida qaytamiz.

***Eslatma.*** $f(x)$ ning $O(g(x))$ ekanligi ko’pincha $f(x) = O(g(x))$ deb yoziladi. Biroq bu yerdagi tenglik belgisi *haqiqiy* tenglikni bildirmaydi: u faqat yetarlicha katta argumentlar uchun $f$ va $g$ qiymatlarini bog’lovchi tengsizlik o’rinli ekanini aytadi. Shuning uchun $f(x) \in O(g(x))$ deb yozish ham qabul qilingan: $O(g(x))$ — $O(g(x))$ bo’lgan funksiyalar to’plami.

Agar $f(x)$ funksiya $O(g(x))$ bo’lsa va yetarlicha katta $x$ lar uchun $|h(x)| > |g(x)|$ bo’lsa, $f(x)$ funksiya $O(h(x))$ bo’ladi. Haqiqatan, $x > k$ da $|f(x)| \leq C|g(x)|$ va $|h(x)| > |g(x)|$ bo’lsa, $x > k$ da $|f(x)| \leq C|h(x)|$.

Katta-$O$ belgisi ishlatilganda $g$ funksiya odatda tayanch funksiyalar orasidan imkon qadar sekin o’suvchisi qilib tanlanadi (masalan, $x^n$ ko’rinishidagi funksiyalar). Bundan keyin deyarli doim faqat musbat qiymatli funksiyalar bilan ishlaymiz, shuning uchun modul belgilarini tashlab yuborish mumkin. 10.2.2-rasm $f(x)$ funksiya $O(g(x))$ munosabatini tasvirlaydi.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M10-L-FIG-10.2.2"></a>
*Rasm 10.2.2: <span class="math inline"><em>f</em>(<em>x</em>)</span> funksiya <span class="math inline"><em>O</em>(<em>g</em>(<em>x</em>))</span> dir: <span class="math inline"><em>x</em> &gt; <em>k</em></span> dan boshlab <span class="math inline"><em>f</em></span> grafigi <span class="math inline"><em>C</em><em>g</em></span> grafigidan pastda (rangli qism).*
</p>
</figure>

<a id="M10-L-EX-10.2-02"></a>
**MISOL 2**

$7x^2$ funksiya $O(x^3)$ ekanligini ko’rsating.

***Yechim:*** $x > 7$ bo’lganda $7x^2 < x^3$ ($x > 7$ tengsizlikning ikkala tomonini $x^2$ ga ko’paytiramiz). Demak, $C = 1$ va $k = 7$ guvohlar bo’ladi. Muqobil ravishda, $x > 1$ da $7x^2 < 7x^3$, shuning uchun $C = 7$ va $k = 1$ ham guvohlar.

---

<a id="M10-L-EX-10.2-03"></a>
**MISOL 3**

$n^2$ funksiya $O(n)$ emasligini ko’rsating.

***Yechim:*** Teskarisini faraz qilaylik: $n > k$ da $n^2 \leq Cn$ bajariladigan $C$ va $k$ mavjud. U holda $n > k$ da $n \leq C$, ya’ni yetarlicha katta barcha $n$ lar $C$ dan oshmaydi. Lekin $n = \max(k, C) + 1$ uchun bu noto’g’ri. Ziddiyat. Demak, $n^2$ funksiya $O(n)$ emas.

---

<a id="M10-L-EX-10.2-04"></a>
**MISOL 4**

Oldingi misolda $7x^2$ funksiya $O(x^3)$ ekanligini ko’rdik. $x^3$ funksiya $O(7x^2)$ bo’ladimi?

***Yechim:*** Faraz qilaylik, $x > k$ da $x^3 \leq C\cdot 7x^2$. U holda $x > k$ da $x \leq 7C$. Bu $x = \max(k, 7C)+1$ uchun noto’g’ri. Demak, $x^3$ funksiya $O(7x^2)$ emas.

---

**PAUL GUSTAV HEINRICH BACHMANN (1837 – 1920)**

Lyuteran ruhoniysining o’g’li bo’lgan Paul Bachmann otasining taqvodor turmush tarzi va musiqaga muhabbatini baham ko’rgan. Uning matematik iste’dodini o’qituvchilaridan biri kashf etgan. Shveysariyada sil kasalligidan tuzalgach, Bachmann Berlin va Gettingen universitetlarida tahsil oldi, Gettingenda mashhur sonlar nazariyotchisi Dirixlening ma’ruzalarida qatnashdi. 1862-yilda Kummer rahbarligida guruhlar nazariyasiga bag’ishlangan dissertatsiyani himoya qildi. Breslau, keyinroq Myunster universitetlarida professor bo’lgan. Nafaqaga chiqqach, matematik asarlar yozishni davom ettirdi, pianino chaldi va gazetalarda musiqa tanqidchisi bo’lib ishladi. Uning asarlari orasida sonlar nazariyasining besh jildlik tahlili, elementar sonlar nazariyasi bo’yicha ikki jildlik asar, irratsional sonlar va Fermaning so’nggi teoremasi haqidagi kitoblar bor. U katta-$O$ belgisini 1892-yilda nashr etilgan *Analytische Zahlentheorie* kitobida kiritgan.

**EDMUND LANDAU (1877 – 1938)**

Berlinlik ginekologning o’g’li bo’lgan Edmund Landau Berlindagi o’rta maktab va universitetda o’qigan va 1899-yilda Frobenius rahbarligida doktorlik darajasini olgan. Avval Berlin universitetida dars bergan, so’ngra Gettingenga ko’chib o’tib, natsistlar uni dars berishdan chetlatguncha u yerda professor bo’lgan. Uning asosiy hissasi analitik sonlar nazariyasida, xususan, tub sonlarning taqsimlanishiga oid muhim natijalardir. U sonlar nazariyasi bo’yicha uch jildlik asar hamda sonlar nazariyasi va matematik analiz bo’yicha boshqa kitoblar muallifi.

### 10.2.3 Ba’zi muhim funksiyalar uchun katta-$O$ baholari <a id="M10-L-10.2.3"></a>

Ko’phadlar funksiyalarning o’sishini baholashda tez-tez uchraydi. Har safar alohida tahlil qilish o’rniga, ko’phadning o’sishini baholaydigan umumiy natijadan foydalanamiz. 1-teorema ko’phadning bosh hadi uning o’sishida ustunlik qilishini ko’rsatadi: $n$ yoki undan kichik darajali ko’phad $O(x^n)$ dir.

**TEOREMA 1** $f(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0$ bo’lsin, bu yerda $a_0, a_1, \dots, a_n$ — haqiqiy sonlar. U holda $f(x)$ funksiya $O(x^n)$ bo’ladi.

*Isbot.* Uchburchak tengsizligi $|a+b| \leq |a| + |b|$ dan foydalanib, $x > 1$ bo’lganda quyidagiga ega bo’lamiz: $$\begin{aligned}
|f(x)| &= |a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0| \\
&\leq |a_n|x^n + |a_{n-1}|x^{n-1} + \dots + |a_1|x + |a_0| \\
&= x^n \Big(|a_n| + \frac{|a_{n-1}|}{x} + \dots + \frac{|a_1|}{x^{n-1}} + \frac{|a_0|}{x^n}\Big) \\
&\leq x^n (|a_n| + |a_{n-1}| + \dots + |a_1| + |a_0|).
\end{aligned}$$ Demak, $x > 1$ da $|f(x)| \leq Cx^n$, bu yerda $C = |a_n| + |a_{n-1}| + \dots + |a_0|$. Shunday qilib, bu $C$ va $k = 1$ guvohlar $f(x)$ ning $O(x^n)$ ekanligini ko’rsatadi.

Endi aniqlanish sohasi musbat butun sonlar to’plami bo’lgan funksiyalarga oid misollarni keltiramiz.

<a id="M10-L-EX-10.2-05"></a>
**MISOL 5**

Dastlabki $n$ ta musbat butun sonlar yig’indisini katta-$O$ belgisi yordamida baholang.

***Yechim:*** Yig’indidagi har bir qo’shiluvchi $n$ dan oshmaydi, shuning uchun $$1 + 2 + \dots + n \leq n + n + \dots + n = n^2.$$ Demak, $C = 1$ va $k = 1$ guvohlar bilan $1 + 2 + \dots + n$ ifoda $O(n^2)$ dir.

---

Keyingi misolda faktorial va uning logarifmi uchun baholar olinadi; ular saralash algoritmlarining qadamlar sonini tahlil qilishda muhim.

<a id="M10-L-EX-10.2-06"></a>
**MISOL 6**

Faktorial funksiya $f(n) = n! = 1 \cdot 2 \cdot 3 \cdots n$ (va $0! = 1$) hamda uning logarifmi uchun katta-$O$ baholarini keltiring. Masalan, $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$; $n!$ juda tez o’sadi: $20! = 2\,432\,902\,008\,176\,640\,000$.

***Yechim:*** Ko’paytmadagi har bir ko’paytuvchi $n$ dan oshmaydi: $$n! = 1 \cdot 2 \cdot 3 \cdots n \leq n \cdot n \cdots n = n^n.$$ Demak, $C = 1$, $k = 1$ guvohlar bilan $n!$ funksiya $O(n^n)$. Ikkala tomonni logarifmlab, $$\log n! \leq \log n^n = n \log n,$$ ya’ni yana $C = 1$, $k = 1$ bilan $\log n!$ funksiya $O(n \log n)$.

---

<a id="M10-L-EX-10.2-07"></a>
**MISOL 7**

7-mavzuda matematik induksiya yordamida barcha musbat butun $n$ lar uchun $n < 2^n$ ekanligi isbotlangan. Bundan $n$ funksiya $O(2^n)$ ekanligini va $\log n$ funksiya $O(n)$ ekanligini keltirib chiqaring.

***Yechim:*** $n < 2^n$ dan $C = k = 1$ guvohlar bilan $n$ funksiya $O(2^n)$. Logarifm o’suvchi funksiya bo’lgani uchun tengsizlikning ikkala tomonini 2 asosda logarifmlab, $\log n < n$ ni olamiz. Demak, $\log n$ funksiya $O(n)$ ($C = k = 1$).

Agar logarifm asosi $b > 1$, $b \neq 2$ bo’lsa ham, $\log_b n$ funksiya $O(n)$, chunki logarifm asosini almashtirish formulasiga ko’ra $$\log_b n = \frac{\log n}{\log b} < \frac{n}{\log b}.$$ Bu yerda $C = 1/\log b$ va $k = 1$ guvohlar.

---

Katta-$O$ belgisi algoritmning bajaradigan amallari sonini baholash uchun ishlatiladi. Bunday baholarda ko’pincha quyidagi funksiyalar qatnashadi: $$1,\quad \log n,\quad n,\quad n \log n,\quad n^2,\quad 2^n,\quad n!$$ Matematik analiz yordamida ro’yxatdagi har bir funksiya keyingisidan sekinroq o’sishini ko’rsatish mumkin: ularning nisbati $n \to \infty$ da nolga intiladi. 10.2.3-rasmda bu funksiyalarning grafiklari vertikal o’qi logarifmik masshtabda (har bir belgida qiymat ikki baravar ortadi) ko’rsatilgan.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M10-L-FIG-10.2.3"></a>
*Rasm 10.2.3: Katta-<span class="math inline"><em>O</em></span> baholarida ko’p ishlatiladigan funksiyalarning o’sishi (vertikal o’q logarifmik masshtabda).*
</p>
</figure>

**LOGARIFMLAR, DARAJALAR VA KO’RSATKICHLI FUNKSIYALAR** Funksiyalar logarifmning darajasi, $n$ ning darajasi yoki $b > 1$ uchun $b^n$ ko’rinishida bo’lganda ular orasidagi katta-$O$ munosabatlarini aniqlashga yordam beradigan foydali faktlarni keltiramiz (isbotlari matematik analiz vositalari bilan bajariladi).

1-teoremadan $d > c > 1$ bo’lsa, $n^c$ funksiya $O(n^d)$ ekani kelib chiqadi; teskarisi o’rinli emas: $$n^c \text{ funksiya } O(n^d), \text{ ammo } n^d \text{ funksiya } O(n^c) \text{ emas} \qquad (d > c > 1).$$ 7-misolda $b > 1$ da $\log_b n$ funksiya $O(n)$ ekanini ko’rdik. Umumiyroq, $b > 1$, $c, d > 0$ bo’lsa: $$(\log_b n)^c \text{ funksiya } O(n^d), \text{ ammo } n^d \text{ funksiya } O((\log_b n)^c) \text{ emas.}$$ Ya’ni logarifmning har qanday musbat darajasi $n$ ning har qanday musbat darajasidan sekin o’sadi. Shuningdek, $d > 0$, $b > 1$ bo’lsa: $$n^d \text{ funksiya } O(b^n), \text{ ammo } b^n \text{ funksiya } O(n^d) \text{ emas,}$$ $c > b > 1$ bo’lsa: $$b^n \text{ funksiya } O(c^n), \text{ ammo } c^n \text{ funksiya } O(b^n) \text{ emas,}$$ ya’ni asosi birdan katta ikki ko’rsatkichli funksiyadan biri ikkinchisi uchun katta-$O$ bo’ladi faqat va faqat shu holdaki, uning asosi kichik yoki teng bo’lsa. Nihoyat, $c > 1$ bo’lsa: $$c^n \text{ funksiya } O(n!), \text{ ammo } n! \text{ funksiya } O(c^n) \text{ emas.}$$

<a id="M10-L-EX-10.2-08"></a>
**MISOL 8**

$f_1(n) = 8\sqrt{n}$, $f_2(n) = (\log n)^2$, $f_3(n) = 2n \log n$, $f_4(n) = n!$, $f_5(n) = (1{,}1)^n$ va $f_6(n) = n^2$ funksiyalarni shunday tartiblangki, har bir funksiya o’zidan keyingisining katta-$O$ si bo’lsin.

***Yechim:*** Yuqoridagi faktlarga ko’ra eng sekin o’suvchi $f_2(n) = (\log n)^2$ (logarifmning darajasi $n$ ning har qanday musbat darajasidan sekin o’sadi). Keyin tartib bilan $f_1(n) = 8n^{1/2}$, $f_3(n) = 2n \log n$ ($n$ dan tez, lekin har qanday $c > 1$ uchun $n^c$ dan sekin) va $f_6(n) = n^2$. So’ng ko’rsatkichli $f_5(n) = (1{,}1)^n$ va nihoyat eng tez o’suvchi $f_4(n) = n!$: $$(\log n)^2,\quad 8\sqrt{n},\quad 2n\log n,\quad n^2,\quad (1{,}1)^n,\quad n!. \qquad {\blacktriangleleft}$$

---

### 10.2.4 Funksiyalar kombinatsiyalarining o’sishi <a id="M10-L-10.2.4"></a>

Ko’p algoritmlar ikki yoki undan ortiq alohida qism-protseduralardan iborat. Bunday algoritmning qadamlar soni qism-protseduralar qadamlari sonining yig’indisiga teng. Umumiy baho uchun har bir qism-protsedura bahosini topib, so’ng ularni birlashtirish kerak.

Faraz qilaylik, $f_1(x)$ funksiya $O(g_1(x))$, $f_2(x)$ funksiya $O(g_2(x))$. Ta’rifga ko’ra shunday $C_1, C_2, k_1, k_2$ mavjudki, $x > k_1$ da $|f_1(x)| \leq C_1|g_1(x)|$ va $x > k_2$ da $|f_2(x)| \leq C_2|g_2(x)|$. Uchburchak tengsizligidan $$|(f_1 + f_2)(x)| = |f_1(x) + f_2(x)| \leq |f_1(x)| + |f_2(x)|.$$ $x > k = \max(k_1, k_2)$ bo’lganda, $g(x) = \max(|g_1(x)|, |g_2(x)|)$ deb olsak, $$\begin{aligned}
|f_1(x)| + |f_2(x)| &\leq C_1|g_1(x)| + C_2|g_2(x)| \\
&\leq C_1|g(x)| + C_2|g(x)| = (C_1 + C_2)|g(x)| = C|g(x)|,
\end{aligned}$$ bu yerda $C = C_1 + C_2$. [$\max(a, b)$ — $a$ va $b$ ning kattasi.]

**TEOREMA 2** $f_1(x)$ funksiya $O(g_1(x))$ va $f_2(x)$ funksiya $O(g_2(x))$ bo’lsin. U holda $(f_1 + f_2)(x)$ funksiya $O(g(x))$ bo’ladi, bu yerda barcha $x$ lar uchun $g(x) = \max(|g_1(x)|, |g_2(x)|)$.

Ko’pincha $f_1$ va $f_2$ uchun bahoda bir xil $g$ qatnashadi. U holda $\max(g(x), g(x)) = g(x)$ bo’lgani uchun quyidagi natija kelib chiqadi.

**NATIJA 1** $f_1(x)$ va $f_2(x)$ funksiyalarning ikkalasi ham $O(g(x))$ bo’lsin. U holda $(f_1 + f_2)(x)$ funksiya $O(g(x))$ bo’ladi.

Ko’paytma uchun ham shunga o’xshash baho olinadi. $x > \max(k_1, k_2)$ bo’lganda $$\begin{aligned}|(f_1f_2)(x)| &= |f_1(x)|\,|f_2(x)| \leq C_1|g_1(x)|\,C_2|g_2(x)| \\ &= C\,|(g_1g_2)(x)|, \qquad C = C_1C_2.\end{aligned}$$

**TEOREMA 3** $f_1(x)$ funksiya $O(g_1(x))$ va $f_2(x)$ funksiya $O(g_2(x))$ bo’lsin. U holda $(f_1f_2)(x)$ funksiya $O(g_1(x)g_2(x))$ bo’ladi.

Katta-$O$ bahosida maqsad — $f(x)$ funksiya $O(g(x))$ bo’ladigan imkon qadar sodda va sekin o’suvchi $g(x)$ ni tanlash. 9- va 10-misollar buni 2- va 3-teoremalar yordamida qanday bajarishni ko’rsatadi. Bunday tahlil dasturlarning ishlash vaqtini baholashda keng qo’llaniladi.

<a id="M10-L-EX-10.2-09"></a>
**MISOL 9**

$n$ musbat butun son bo’lganda $f(n) = 3n \log(n!) + (n^2 + 3)\log n$ funksiya uchun katta-$O$ bahosini toping.

***Yechim:*** Avval $3n \log(n!)$ ni baholaymiz. 6-misolga ko’ra $\log(n!)$ funksiya $O(n \log n)$; $3n$ funksiya $O(n)$. 3-teoremaga ko’ra $3n \log(n!)$ funksiya $O(n^2 \log n)$.

Keyin $(n^2 + 3) \log n$ ni baholaymiz. $n > 2$ da $n^2 + 3 < 2n^2$, ya’ni $n^2 + 3$ funksiya $O(n^2)$; 3-teoremaga ko’ra $(n^2 + 3) \log n$ funksiya $O(n^2 \log n)$.

2-teorema (aniqrog’i 1-natija) bo’yicha ikkala bahoni birlashtirib, $f(n)$ funksiya $O(n^2 \log n)$ ekanini olamiz.

---

<a id="M10-L-EX-10.2-10"></a>
**MISOL 10**

$f(x) = (x + 1) \log(x^2 + 1) + 3x^2$ funksiya uchun katta-$O$ bahosini toping.

***Yechim:*** $(x + 1)$ funksiya $O(x)$. $x > 1$ da $x^2 + 1 \leq 2x^2$, shuning uchun $x > 2$ da $$\log(x^2 + 1) \leq \log(2x^2) = \log 2 + 2 \log x \leq 3 \log x,$$ ya’ni $\log(x^2 + 1)$ funksiya $O(\log x)$. 3-teoremadan $(x + 1) \log(x^2 + 1)$ funksiya $O(x \log x)$. $3x^2$ funksiya $O(x^2)$ bo’lgani uchun 2-teoremaga ko’ra $f(x)$ funksiya $O(\max(x \log x, x^2))$. $x > 1$ da $x \log x \leq x^2$, demak, $f(x)$ funksiya $O(x^2)$.

---

### 10.2.5 Katta-Omega va katta-Teta belgilari <a id="M10-L-10.2.5"></a>

Katta-$O$ belgisi funksiya o’sishi uchun faqat *yuqori chegara* beradi, *quyi chegara* haqida hech narsa demaydi. Masalan, $f(x) = 3x^2 + 8x \log x$ funksiya $O(x^3)$, lekin u $x^3$ kabi tez o’smaydi. Shuning uchun quyi chegara beruvchi **katta-Omega** va ham yuqori, ham quyi chegara beruvchi **katta-Teta** belgilarini kiritamiz.

<a id="M10-L-DEF-10.2-02"></a>
> **Ta'rif 2.**
>
> $f$ va $g$ butun yoki haqiqiy sonlar to’plamidan haqiqiy sonlar to’plamiga akslantiruvchi funksiyalar bo’lsin. Agar shunday musbat $C$ va $k$ o’zgarmaslar mavjud bo’lsaki, $x > k$ da $$|f(x)| \geq C|g(x)|$$ bajarilsa, $f(x)$ funksiya $\Omega(g(x))$ deyiladi. [,,$f(x)$ funksiya $g(x)$ ning katta-Omegasi” deb o’qiladi.]
>


$f(x)$ funksiya $\Omega(g(x))$ bo’ladi faqat va faqat shu holdaki, $g(x)$ funksiya $O(f(x))$ bo’lsa: $x > k$ da $|f(x)| \geq C|g(x)|$ tengsizlik $|g(x)| \leq (1/C)|f(x)|$ ga teng kuchli.

<a id="M10-L-EX-10.2-11"></a>
**MISOL 11**

$f(x) = 8x^3 + 5x^2 + 7$ funksiya $\Omega(x^3)$ ekanligini ko’rsating.

***Yechim:*** Barcha musbat $x$ lar uchun $f(x) = 8x^3 + 5x^2 + 7 \geq 8x^3$. Demak, $C = 8$ va $k = 1$ guvohlar bilan $x > 1$ da $|f(x)| \geq 8|x^3|$, ya’ni $f(x)$ funksiya $\Omega(x^3)$.

---

<a id="M10-L-DEF-10.2-03"></a>
> **Ta'rif 3.**
>
> $f$ va $g$ butun yoki haqiqiy sonlar to’plamidan haqiqiy sonlar to’plamiga akslantiruvchi funksiyalar bo’lsin. Agar $f(x)$ funksiya ham $O(g(x))$, ham $\Omega(g(x))$ bo’lsa, $f(x)$ funksiya $\Theta(g(x))$ deyiladi. Bu holda $f(x)$ ning **tartibi** $g(x)$ deyiladi, $f(x)$ va $g(x)$ esa **bir xil tartibli** deyiladi.
>


***Eslatma.*** $f(x)$ funksiya $\Theta(g(x))$ bo’ladi faqat va faqat shu holdaki, shunday musbat $C_1$, $C_2$ va $k$ mavjud bo’lsaki, $x > k$ da $$C_1|g(x)| \leq |f(x)| \leq C_2|g(x)|.$$ Shuningdek, $f(x)$ funksiya $\Theta(g(x))$ $\iff$ $f(x)$ funksiya $O(g(x))$ va $g(x)$ funksiya $O(f(x))$.

<a id="M10-L-EX-10.2-12"></a>
**MISOL 12**

$1 + 2 + \dots + n$ yig’indi $\Theta(n^2)$ ekanligini ko’rsating.

***Yechim:*** 5-misolda bu yig’indi $O(n^2)$ ekanini ko’rsatdik. $\Omega(n^2)$ ekanini ko’rsatish uchun yig’indining yarmidan ko’pini tashlab yuboramiz: $$\begin{aligned}
1 + 2 + \dots + n &\geq \lceil n/2 \rceil + (\lceil n/2 \rceil + 1) + \dots + n \\
&\geq \lceil n/2 \rceil + \lceil n/2 \rceil + \dots + \lceil n/2 \rceil \\
&= (n - \lceil n/2 \rceil + 1) \lceil n/2 \rceil \\
&\geq (n/2)(n/2) = n^2/4.
\end{aligned}$$ Demak, $C = 1/4$, $k = 1$ guvohlar bilan yig’indi $\Omega(n^2)$; u ham $O(n^2)$, ham $\Omega(n^2)$ bo’lgani uchun $\Theta(n^2)$. (Buni 9-mavzudagi $\sum_{i=1}^{n} i = n(n+1)/2$ formuladan ham bevosita ko’rish mumkin.)

---

<a id="M10-L-EX-10.2-13"></a>
**MISOL 13**

$3x^2 + 8x \log x$ funksiya $\Theta(x^2)$ ekanligini ko’rsating.

***Yechim:*** $x > 1$ da $0 \leq 8x \log x \leq 8x^2$, shuning uchun $3x^2 + 8x \log x \leq 11x^2$, ya’ni funksiya $O(x^2)$. Shuningdek, $x > 1$ da $3x^2 + 8x \log x \geq 3x^2$, ya’ni funksiya $\Omega(x^2)$. Demak, $3x^2 + 8x \log x$ funksiya $\Theta(x^2)$.

---

Odatda funksiyaning o’sish tartibini baholash uchun $1, \log n, n, n \log n, n^2, n^3, \dots, 2^n, 3^n, \dots, n!$ kabi sodda funksiyalardan biri tanlanadi. Foydali fakt shundaki, ko’phadning bosh hadi uning tartibini belgilaydi.

**TEOREMA 4** $f(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0$ bo’lsin, bu yerda $a_0, a_1, \dots, a_n$ — haqiqiy sonlar va $a_n \neq 0$. U holda $f(x)$ ning tartibi $x^n$, ya’ni $f(x)$ funksiya $\Theta(x^n)$.

*Isbot.* 1-teoremaga ko’ra $f(x)$ funksiya $O(x^n)$. $\Omega(x^n)$ ekanini ko’rsatish uchun $|a+b| \geq |a| - |b|$ tengsizligidan foydalanamiz: $x > 0$ da $$\begin{aligned}
|f(x)| &\geq |a_n| x^n - (|a_{n-1}| x^{n-1} + \dots + |a_1| x + |a_0|) \\
&= x^n \Big(|a_n| - \frac{|a_{n-1}|}{x} - \dots - \frac{|a_1|}{x^{n-1}} - \frac{|a_0|}{x^n}\Big).
\end{aligned}$$ Har bir $i = 0, 1, \dots, n-1$ uchun $x > \max\big(1, \frac{2n|a_i|}{|a_n|}\big)$ bo’lsa, $\frac{|a_i|}{x^{n-i}} \leq \frac{|a_i|}{x} < \frac{|a_n|}{2n}$. Shuning uchun $k = \max\big(1, \max\limits_{0 \leq i \leq n-1} \frac{2n|a_i|}{|a_n|}\big)$ deb olsak, $x > k$ da $$|f(x)| \geq x^n \Big(|a_n| - n \cdot \frac{|a_n|}{2n}\Big) = \frac{|a_n|}{2} x^n.$$ Demak, $C = |a_n|/2$ va shu $k$ bilan $f(x)$ funksiya $\Omega(x^n)$. U ham $O(x^n)$ bo’lgani uchun $\Theta(x^n)$.

<a id="M10-L-EX-10.2-14"></a>
**MISOL 14**

$3x^8 + 10x^7 + 221x^2 + 1444$,  $x^{19} - 18x^4 - 10\,112$ va $-x^{99} + 40\,001x^{98} + 100\,003x$ ko’phadlarning tartiblarini aniqlang.

***Yechim:*** 4-teoremaga ko’ra tartiblar mos ravishda $x^8$, $x^{19}$ va $x^{99}$.

---

Bu bo’limning katta qismi katta-$O$ ga bag’ishlangan bo’lsa-da, katta-$\Omega$ va katta-$\Theta$ ham shunchalik muhim. Algoritmlar murakkabligini tahlil qilishda (keyingi mavzu) algoritm bajaradigan amallar sonini to’liq tavsiflash uchun ko’pincha katta-$\Theta$ ishlatiladi.

***Eslatma.*** Knuth ta’kidlaganidek, katta-$O$ belgisi ko’pincha e’tiborsiz mualliflar va ma’ruzachilar tomonidan katta-$\Theta$ ma’nosida ishlatiladi. Katta-$O$ ni ko’rganda buni yodda tuting. Hozirgi tendensiya — ham yuqori, ham quyi chegara kerak bo’lganda katta-$\Theta$ dan foydalanish.

**DONALD E. KNUTH (1938-yilda tug’ilgan)**

Knuth Miluokida o’sgan; otasi lyuteran o’rta maktabida buxgalteriyadan dars bergan va kichik bosmaxonaga ega bo’lgan. Sakkizinchi sinfda ,,Ziegler’s Giant Bar” harflaridan 4500 dan ortiq so’z tuzib, tanlovda g’olib chiqqan. Case texnologiya institutida fizikadan matematikaga o’tib, 1960-yilda bir vaqtda bakalavr va magistr darajalarini olgan; u yerda basketbol jamoasi o’yinchilarini baholash formulasini tuzgani matbuotda yoritilgan. 1963-yilda Kaliforniya texnologiya institutida Ph.D. darajasini olgan, 1968-yildan Stenford universiteti professori, 1992-yilda yozuvchilikka e’tibor qaratish uchun nafaqaga chiqqan. U 1962-yilda boshlagan *The Art of Computer Programming* (,,Kompyuterda dasturlash san’ati”) seriyasi algoritmlar va ma’lumotlar tuzilmalari bo’yicha klassik asarga aylangan. Knuth hisoblash murakkabligini zamonaviy o’rganishning asoschilaridan biri; matematik tipografiyadan qoniqmagani uchun TeX va Metafont tizimlarini yaratgan — ushbu ma’ruza matni ham LaTeX (TeX asosida) yozilgan. U 1974-yilgi Tyuring mukofoti va 1979-yilgi AQSh Milliy fan medali sohibi. Knuth kitoblaridagi har bir xatoni birinchi bo’lib topgan kishiga \$2,56 to’laydi.

### 10.2.6 Mashqlar <a id="M10-L-10.2.6"></a>

1–14-mashqlarda katta-$O$ munosabatini o’rnatish uchun $x > k$ da $|f(x)| \le C|g(x)|$ bajariladigan $C$ va $k$ guvohlarni toping.

1.  Quyidagi funksiyalarning har biri $O(x)$ bo’ladimi?  
    a) $f(x) = 10$;  b) $f(x) = 3x + 7$;  c) $f(x) = x^2 + x + 1$;  d) $f(x) = 5 \log x$;  e) $f(x) = \lfloor x \rfloor$;  f) $f(x) = \lceil x/2 \rceil$.

2.  Quyidagi funksiyalarning har biri $O(x^2)$ bo’ladimi?  
    a) $f(x) = 17x + 11$;  b) $f(x) = x^2 + 1000$;  c) $f(x) = x \log x$;  d) $f(x) = x^4/2$;  e) $f(x) = 2^x$;  f) $f(x) = \lfloor x \rfloor \cdot \lceil x \rceil$.

3.  Ta’rifdan foydalanib, $x^4 + 9x^3 + 4x + 7$ funksiya $O(x^4)$ ekanligini ko’rsating.

4.  Ta’rifdan foydalanib, $2^x + 17$ funksiya $O(3^x)$ ekanligini ko’rsating.

5.  $(x^2 + 1)/(x + 1)$ funksiya $O(x)$ ekanligini ko’rsating.

6.  $(x^3 + 2x)/(2x + 1)$ funksiya $O(x^2)$ ekanligini ko’rsating.

7.  Har bir funksiya uchun $f(x)$ funksiya $O(x^n)$ bo’ladigan eng kichik butun $n$ ni toping.  
    a) $2x^3 + x^2 \log x$;  b) $3x^3 + (\log x)^4$;  c) $(x^4 + x^2 + 1)/(x^3 + 1)$;  d) $(x^4 + 5 \log x)/(x^4 + 1)$.

8.  Har bir funksiya uchun $f(x)$ funksiya $O(x^n)$ bo’ladigan eng kichik butun $n$ ni toping.  
    a) $2x^2 + x^3 \log x$;  b) $3x^5 + (\log x)^4$;  c) $(x^4 + x^2 + 1)/(x^4 + 1)$;  d) $(x^3 + 5 \log x)/(x^4 + 1)$.

9.  $x^2 + 4x + 17$ funksiya $O(x^3)$ ekanligini, lekin $x^3$ funksiya $O(x^2 + 4x + 17)$ emasligini ko’rsating.

10. $x^3$ funksiya $O(x^4)$ ekanligini, lekin $x^4$ funksiya $O(x^3)$ emasligini ko’rsating.

11. $3x^4 + 1$ funksiya $O(x^4/2)$ ekanligini va $x^4/2$ funksiya $O(3x^4 + 1)$ ekanligini ko’rsating.

12. $x \log x$ funksiya $O(x^2)$ ekanligini, lekin $x^2$ funksiya $O(x \log x)$ emasligini ko’rsating.

13. $2^n$ funksiya $O(3^n)$ ekanligini, lekin $3^n$ funksiya $O(2^n)$ emasligini ko’rsating.

14. Quyidagi $g(x)$ funksiyalarning qaysilari uchun $x^3$ funksiya $O(g(x))$ bo’ladi?  
    a) $x^2$;  b) $x^3$;  c) $x^2 + x^3$;  d) $x^2 + x^4$;  e) $3^x$;  f) $x^3/2$.

15. Funksiyaning $O(1)$ bo’lishi nimani anglatishini tushuntiring.

16. Agar $f(x)$ funksiya $O(x)$ bo’lsa, u holda $f(x)$ funksiya $O(x^2)$ ekanligini ko’rsating.

17. $f(x)$ funksiya $O(g(x))$ va $g(x)$ funksiya $O(h(x))$ bo’lsin. $f(x)$ funksiya $O(h(x))$ ekanligini ko’rsating (tranzitivlik).

18. $k$ musbat butun son bo’lsin. $1^k + 2^k + \dots + n^k$ funksiya $O(n^{k+1})$ ekanligini ko’rsating.

19. $2^{n+1}$ va $2^{2n}$ funksiyalarning har biri $O(2^n)$ bo’ladimi?

20. $\log(n + 1)$ va $\log(n^2 + 1)$ funksiyalarning har biri $O(\log n)$ bo’ladimi?

21. $\sqrt{n}$, $1000 \log n$, $n \log n$, $2n!$, $2^n$, $3^n$ va $n^2/1\,000\,000$ funksiyalarni har biri keyingisining katta-$O$ si bo’ladigan qilib tartiblang.

22. $(1{,}5)^n$, $n^{100}$, $(\log n)^3$, $\sqrt{n} \log n$, $10^n$, $(n!)^2$ va $n^{99} + n^{98}$ funksiyalarni har biri keyingisining katta-$O$ si bo’ladigan qilib tartiblang.

23. Bir muammo uchun ikki algoritm bor: $n$ o’lchamdagi masalada birinchisi aynan $n \log n$ ta, ikkinchisi aynan $n^{3/2}$ ta amal bajaradi. $n$ o’sganda qaysi biri kamroq amal bajaradi?

24. $f(x) = 3x^2 + 8x\log x$ funksiya $\Omega(x^2)$ va $\Theta(x^2)$ ekanligini guvohlarni ko’rsatib isbotlang.

25. $5n^3 - 2n^2 + 7$ funksiya $\Theta(n^3)$ ekanligini $C_1$, $C_2$, $k$ ni aniq ko’rsatib isbotlang.

26. $\log(n!)$ funksiya $\Theta(n \log n)$ ekanligini ko’rsating. (*Ko’rsatma:* $n! \geq (n/2)^{n/2}$.)

27. Agar $f(x)$ funksiya $\Theta(g(x))$ bo’lsa, $g(x)$ funksiya $\Theta(f(x))$ ekanligini ko’rsating.

28. $f(x)$ funksiya $\Theta(g(x))$ bo’ladi faqat va faqat shu holdaki, $f(x)$ funksiya $O(g(x))$ va $g(x)$ funksiya $O(f(x))$ bo’lsa. Isbotlang.
