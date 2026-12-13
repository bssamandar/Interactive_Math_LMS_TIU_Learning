<!-- Generated from 12-mavzu_Butun_sonlar_tub_sonlar_EKUB_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. Owner-approved corrections applied (authoring/M12/errata.yaml): M12-CONS-03, M12-ERR-01. -->

# 12-BOB. Butun sonlarni tasvirlash, tub sonlar va EKUB <a id="M12-L-CH12"></a>

**12.1 Butun sonlarni tasvirlash va algoritmlar  
12.2 Tub sonlar va eng katta umumiy bo’luvchilar**

**K**ompyuter sonlarni ikkilik, sakkizlik va o’n oltilik asoslarda saqlaydi va ular ustida amallarni bit darajasida bajaradi. Ushbu mavzuda butun sonlarning $b$ asosdagi yoyilmasi, qo’shish, ko’paytirish, $\mathbf{div}$ va $\mathbf{mod}$ algoritmlari hamda kriptografiyaning asosiy vositasi — **modulli darajaga ko’tarish** o’rganiladi.

Mavzuning ikkinchi qismi sonlar nazariyasining markaziy tushunchalariga bag’ishlangan: tub sonlar, arifmetikaning asosiy teoremasi, Eratosfen g’alviri, tub sonlar haqidagi mashhur farazlar, eng katta umumiy bo’luvchi (EKUB, $\gcd$) va eng kichik umumiy karrali (EKUK, $\operatorname{lcm}$), Yevklid algoritmi va Bezu ayniyati. Bu natijalar keyingi mavzuda taqqoslamalarni yechish va RSA kriptotizimini qurish uchun asos bo’ladi.

## 12.1-§. Butun sonlarni tasvirlash va algoritmlar <a id="M12-L-12.1"></a>

### 12.1.1 Kirish <a id="M12-L-12.1.1"></a>

Butun sonlar birdan katta har qanday butun sonni asos qilib tasvirlanishi mumkin, buni biz ushbu bo’limda ko’rsatamiz. Garchi biz odatda o’nlik (10 asosli) tasvirlashdan foydalansak ham, ikkilik (2 asosli), sakkizlik (8 asosli) va o’n oltilik (16 asosli) tasvirlashlar ko’pincha, ayniqsa kompyuter fanlarida qo’llaniladi. $b$ asos va $n$ butun son berilganda, biz ushbu butun sonning $b$ asosdagi tasvirini qanday qurishni ko’rsatamiz. Shuningdek, ikkilik va sakkizlik hamda ikkilik va o’n oltilik yozuvlar o’rtasida qanday qilib tezda aylantirishni tushuntiramiz.

10-mavzuda aytib o’tilganidek, *algoritm* atamasi dastlab butun sonlarning o’nlik tasvirlaridan foydalangan holda arifmetik amallarni bajarish jarayonlarini anglatgan. Ikkilik tasvirlar bilan ishlashga moslashtirilgan ushbu algoritmlar kompyuter arifmetikasining asosi hisoblanadi. Ular algoritm tushunchasi va algoritmlar murakkabligining yaxshi misollarini taqdim etadi. Shu sabablarga ko’ra, ular ushbu bo’limda muhokama qilinadi.

Biz, shuningdek, $d > 1$ bo’lgan $a$ va $d$ butun sonlar uchun $a \textbf{ div } d$ va $a \textbf{ mod } d$ ni topish algoritmini kiritamiz. Va nihoyat, kriptografiya uchun alohida muhim bo’lgan modulli darajaga ko’tarishning samarali algoritmini tavsiflaymiz.

### 12.1.2 Butun sonlarni tasvirlash <a id="M12-L-12.1.2"></a>

Kundalik hayotda biz butun sonlarni ifodalash uchun o’nlik yozuvdan foydalanamiz. O’nlik yozuvda $n$ butun son $a_k 10^k + a_{k-1} 10^{k-1} + \dots + a_1 10 + a_0$ ko’rinishidagi yig’indi sifatida yoziladi, bu yerda $a_j$ butun son bo’lib, $j = 0, 1, \dots, k$ uchun $0 \le a_j \le 9$ bo’ladi. Masalan, 965 soni $9 \cdot 10^2 + 6 \cdot 10 + 5$ ni belgilash uchun ishlatiladi. Biroq, ko’pincha 10 dan boshqa asoslardan foydalanish qulaydir. Xususan, kompyuterlar arifmetik amallarni bajarishda odatda ikkilik yozuvdan (asos sifatida 2), harflar yoki raqamlar kabi belgilarni ifodalashda esa sakkizlik (8 asos) yoki o’n oltilik (16 asos) yozuvdan foydalanadi. Aslida, biz butun sonlarni ifodalashda birdan katta bo’lgan har qanday butun sonni asos sifatida ishlatishimiz mumkin. Bu 1-teoremada bayon qilingan.

**1-TEOREMA** $b$ birdan katta butun son bo’lsin. U holda, agar $n$ musbat butun son bo’lsa, uni quyidagi ko’rinishda yagona tarzda ifodalash mumkin: $$n = a_k b^k + a_{k-1} b^{k-1} + \dots + a_1 b + a_0,$$ bu yerda $k$ manfiy bo’lmagan butun son, $a_0, a_1, \dots, a_k$ lar $b$ dan kichik manfiy bo’lmagan butun sonlar va $a_k \neq 0$.

Bu teoremani matematik induksiya (7-mavzu) yordamida isbotlash mumkin. 1-teoremada keltirilgan $n$ ning tasviri **$n$ ning $b$ asosdagi yoyilmasi** deyiladi. $n$ ning $b$ asosdagi yoyilmasi $(a_k a_{k-1} \dots a_1 a_0)_b$ orqali belgilanadi. Masalan, $(245)_8$ yozuvi $2 \cdot 8^2 + 4 \cdot 8 + 5 = 165$ ni ifodalaydi. Odatda, butun sonlarning 10 asosli yoyilmalari uchun 10 quyi indeksi tushirib qoldiriladi, chunki butun sonlarni tasvirlash uchun ko’pincha 10 asos, ya’ni **o’nlik yoyilmalar** ishlatiladi.

**IKKILIK YOYILMALAR** Asos sifatida 2 ni tanlash butun sonlarning **ikkilik yoyilmalari**ni beradi. Ikkilik yozuvda har bir raqam yo 0, yoki 1 bo’ladi. Boshqacha qilib aytganda, butun sonning ikkilik yoyilmasi shunchaki bitlar satridir. Ikkilik yoyilmalar (va ikkilik yoyilmalarning variantlari bo’lgan tegishli yoyilmalar) kompyuterlar tomonidan butun sonlarni tasvirlash va ular bilan arifmetik amallarni bajarish uchun ishlatiladi.

<a id="M12-L-EX-12.1-01"></a>
**MISOL 1**

Ikkilik yoyilmasi $(1\ 0101\ 1111)_2$ bo’lgan butun sonning o’nlik yoyilmasi nima?

***Yechim:*** Bizda quyidagi mavjud $$\begin{aligned}
(1\ 0101\ 1111)_2 &= 1 \cdot 2^8 + 0 \cdot 2^7 + 1 \cdot 2^6 + 0 \cdot 2^5 + 1 \cdot 2^4 \\
&\quad + 1 \cdot 2^3 + 1 \cdot 2^2 + 1 \cdot 2^1 + 1 \cdot 2^0 = 351. \tag*{$\blacktriangleleft$}
\end{aligned}$$

---

**SAKKIZLIK VA O’N OLTILIK YOYILMALAR** Kompyuter fanlaridagi eng muhim asoslar orasida 2, 8 va 16 asoslari bor. 8 asosli yoyilmalar **sakkizlik** yoyilmalar deb ataladi va 16 asosli yoyilmalar **o’n oltilik** yoyilmalar deb ataladi.

<a id="M12-L-EX-12.1-02"></a>
**MISOL 2**

Sakkizlik yoyilmasi $(7016)_8$ bo’lgan sonning o’nlik yoyilmasi nima?

***Yechim:*** $b=8$ bo’lgan $b$ asosdagi yoyilma ta’rifidan foydalansak, quyidagini olamiz: $$(7016)_8 = 7 \cdot 8^3 + 0 \cdot 8^2 + 1 \cdot 8 + 6 = 3598. \eqno{\blacktriangleleft}$$

---

O’n oltilik yoyilmalar uchun o’n oltita turli raqam talab qilinadi. Odatda, foydalaniladigan o’n oltilik raqamlar 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E va F bo’lib, bu yerda A dan F gacha bo’lgan harflar 10 dan 15 gacha bo’lgan sonlarga (o’nlik yozuvda) mos keluvchi raqamlarni ifodalaydi.

<a id="M12-L-EX-12.1-03"></a>
**MISOL 3**

O’n oltilik yoyilmasi $(2\text{AE}0\text{B})_{16}$ bo’lgan sonning o’nlik yoyilmasi nima?

***Yechim:*** $b=16$ bo’lgan $b$ asosdagi yoyilma ta’rifidan foydalansak, quyidagini olamiz: $$(2\text{AE}0\text{B})_{16} = 2 \cdot 16^4 + 10 \cdot 16^3 + 14 \cdot 16^2 + 0 \cdot 16 + 11 = 175627. \eqno{\blacktriangleleft}$$

---

Har bir o’n oltilik raqam to’rt bit yordamida ifodalanishi mumkin. Masalan, biz ko’ramizki, $(1110\ 0101)_2 = (\text{E}5)_{16}$, chunki $(1110)_2 = (\text{E})_{16}$ va $(0101)_2 = (5)_{16}$. Uzunligi sakkizga teng bitlar satri bo’lgan **baytlar** ikkita o’n oltilik raqam bilan ifodalanishi mumkin.

**ASOSLARNI AYLANTIRISH** Endi biz $n$ butun sonning $b$ asosdagi yoyilmasini qurish algoritmini tavsiflaymiz. Birinchidan, bo’linma va qoldiqni olish uchun $n$ ni $b$ ga bo’lamiz, ya’ni $$n = bq_0 + a_0, \quad 0 \le a_0 < b.$$

$a_0$ qoldiq, $n$ ning $b$ asosdagi yoyilmasidagi eng o’ngdagi raqam hisoblanadi. Keyin, quyidagini olish uchun $q_0$ ni $b$ ga bo’lamiz: $$q_0 = bq_1 + a_1, \quad 0 \le a_1 < b.$$

Ko’rib turibmizki, $a_1$ - $n$ ning $b$ asosdagi yoyilmasida o’ngdan ikkinchi raqamdir. Ushbu jarayonni davom ettirib, qoldiqlarni asos $b$ ning qo’shimcha raqamlari sifatida olib, bo’linmalarni ketma-ket $b$ ga bo’lamiz. Ushbu jarayon nolga teng bo’linma olganimizda tugaydi. U $n$ ning $b$ asosdagi raqamlarini o’ngdan chapga qarab hosil qiladi.

<a id="M12-L-EX-12.1-04"></a>
**MISOL 4**

$(12345)_{10}$ ning sakkizlik yoyilmasini toping.

***Yechim:*** Birinchidan, quyidagini olish uchun $12345$ ni $8$ ga bo’lamiz: $$12345 = 8 \cdot 1543 + 1.$$

Bo’linmalarni ketma-ket 8 ga bo’lish quyidagini beradi: $$\begin{aligned}
1543 &= 8 \cdot 192 + 7, \\
192 &= 8 \cdot 24 + 0, \\
24 &= 8 \cdot 3 + 0, \\
3 &= 8 \cdot 0 + 3.
\end{aligned}$$

Biz topgan ketma-ket qoldiqlar, 1, 7, 0, 0 va 3, 12345 ning 8 asosdagi yoyilmasida o’ngdan chapga qarab yoziladigan raqamlardir. Shunday qilib, $$(12345)_{10} = (30071)_8. \eqno{\blacktriangleleft}$$

---

<a id="M12-L-EX-12.1-05"></a>
**MISOL 5**

$(177130)_{10}$ ning o’n oltilik yoyilmasini toping.

***Yechim:*** Birinchidan, quyidagini olish uchun 177130 ni 16 ga bo’lamiz: $$177130 = 16 \cdot 11070 + 10.$$

Bo’linmalarni ketma-ket 16 ga bo’lish quyidagini beradi: $$\begin{aligned}
11070 &= 16 \cdot 691 + 14, \\
691 &= 16 \cdot 43 + 3, \\
43 &= 16 \cdot 2 + 11, \\
2 &= 16 \cdot 0 + 2.
\end{aligned}$$

Biz topgan ketma-ket qoldiqlar, 10, 14, 3, 11, 2, $(177130)_{10}$ ning o’n oltilik (16 asos) yoyilmasida o’ngdan chapga qarab yoziladigan raqamlarni beradi. Bundan kelib chiqadiki, $$(177130)_{10} = (2\text{B}3\text{EA})_{16}.$$ (Eslatib o’tamiz, 10, 11 va 14 butun sonlari o’n oltilik raqamlarda mos ravishda A, B va E ga mos keladi.) $\blacktriangleleft$

---

<a id="M12-L-EX-12.1-06"></a>
**MISOL 6**

$(241)_{10}$ ning ikkilik yoyilmasini toping.

***Yechim:*** Birinchidan, quyidagini olish uchun 241 ni 2 ga bo’lamiz: $$241 = 2 \cdot 120 + 1.$$

Bo’linmalarni ketma-ket 2 ga bo’lish quyidagini beradi: $$\begin{aligned}
120 &= 2 \cdot 60 + 0, \\
60 &= 2 \cdot 30 + 0, \\
30 &= 2 \cdot 15 + 0, \\
15 &= 2 \cdot 7 + 1, \\
7 &= 2 \cdot 3 + 1, \\
3 &= 2 \cdot 1 + 1, \\
1 &= 2 \cdot 0 + 1.
\end{aligned}$$

Biz topgan ketma-ket qoldiqlar, 1, 0, 0, 0, 1, 1, 1, 1, $(241)_{10}$ ning ikkilik (2 asos) yoyilmasida o’ngdan chapga qarab yoziladigan raqamlardir. Shunday qilib, $$(241)_{10} = (1111\ 0001)_2. \eqno{\blacktriangleleft}$$

---

1-Algoritmda keltirilgan psevdokod $n$ butun sonning $b$ asosdagi yoyilmasi $(a_{k-1} \dots a_1 a_0)_b$ ni topadi.

<a id="M12-L-TAB-12.1.1"></a>
*Jadval 12.1.1: 0 dan 15 gacha bo’lgan butun sonlarning o’n oltilik, sakkizlik va ikkilik tasvirlari.*

| **O’nlik**      |  0  |  1  |  2  |  3  |  4  |  5  |  6  |  7  |  8   |  9   |  10  |  11  |  12  |  13  |  14  |  15  |
|:----------------|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:----:|:----:|:----:|:----:|:----:|:----:|:----:|:----:|
| **O’n oltilik** |  0  |  1  |  2  |  3  |  4  |  5  |  6  |  7  |  8   |  9   |  A   |  B   |  C   |  D   |  E   |  F   |
| **Sakkizlik**   |  0  |  1  |  2  |  3  |  4  |  5  |  6  |  7  |  10  |  11  |  12  |  13  |  14  |  15  |  16  |  17  |
| **Ikkilik**     |  0  |  1  | 10  | 11  | 100 | 101 | 110 | 111 | 1000 | 1001 | 1010 | 1011 | 1100 | 1101 | 1110 | 1111 |

**1-ALGORITM** **$b$ asosdagi yoyilmalarni qurish.**  

------------------------------------------------------------------------

**procedure** *$b$ asosli yoyilma*($n, b$: $b > 1$ bo’lgan musbat butun sonlar)  
$q := n$  
$k := 0$  
**while** $q \neq 0$  
$a_k := q \textbf{ mod } b$  
$q := q \textbf{ div } b$  
$k := k + 1$  
**return** $(a_{k-1}, \dots, a_1, a_0)$ {$(a_{k-1} \dots a_1 a_0)_b$ – bu $n$ ning $b$ asosli yoyilmasi}

1-Algoritmda $q$, $q = n$ dan boshlab, $b$ ga ketma-ket bo’lish orqali olingan bo’linmani ifodalaydi. $b$ asosli yoyilmadagi raqamlar ushbu bo’lishlarning qoldiqlari bo’lib, $q \textbf{ mod } b$ orqali beriladi. Algoritm $q = 0$ bo’linmaga erishilganda tugaydi.

***Eslatma**:* E’tibor bering, 1-Algoritmni ochko’z (greedy) algoritm deb hisoblash mumkin, chunki $b$ asosidagi raqamlar har bir qadamda iloji boricha katta qilib olinadi.

**IKKILIK, SAKKIZLIK VA O’N OLTILIK YOYILMALAR O’RTASIDAGI AYLANTIRISH** Ikkilik va sakkizlik, shuningdek ikkilik va o’n oltilik yoyilmalar o’rtasidagi aylantirish juda oson, chunki har bir sakkizlik raqam uchta ikkilik raqam blokiga mos keladi va har bir o’n oltilik raqam to’rtta ikkilik raqam blokiga mos keladi, ushbu mosliklar boshlang’ich 0 larsiz 1-Jadvalda ko’rsatilgan. (Biz buni shunday ekanligini ko’rsatishni 13–16-mashqlar sifatida qoldiramiz.) Ushbu aylantirish 7-misolda tasvirlangan.

<a id="M12-L-EX-12.1-07"></a>
**MISOL 7**

$(11\ 1110\ 1011\ 1100)_2$ ning sakkizlik va o’n oltilik yoyilmalarini hamda $(765)_8$ va $(\text{A}8\text{D})_{16}$ ning ikkilik yoyilmalarini toping.

***Yechim:*** $(11\ 1110\ 1011\ 1100)_2$ ni sakkizlik yozuvga o’tkazish uchun biz ikkilik raqamlarni uchtalik bloklarga ajratamiz, zarur bo’lsa eng chapki blokning boshiga boshlang’ich nollarni qo’shamiz. Ushbu bloklar chapdan o’ngga qarab 011, 111, 010, 111 va 100 bo’lib, ular mos ravishda 3, 7, 2, 7 va 4 ga mos keladi. Natijada, $(11\ 1110\ 1011\ 1100)_2 = (37274)_8$. $(11\ 1110\ 1011\ 1100)_2$ ni o’n oltilik yozuvga o’tkazish uchun biz ikkilik raqamlarni to’rttalik bloklarga ajratamiz, zarur bo’lsa eng chapki blokning boshiga boshlang’ich nollarni qo’shamiz. Ushbu bloklar chapdan o’ngga qarab 0011, 1110, 1011, va 1100 bo’lib, ular mos ravishda o’n oltilik 3, E, B va C raqamlariga mos keladi. Natijada, $(11\ 1110\ 1011\ 1100)_2 = (3\text{EBC})_{16}$.

$(765)_8$ ni ikkilik yozuvga o’tkazish uchun har bir sakkizlik raqamni uchta ikkilik raqamdan iborat blok bilan almashtiramiz. Bu bloklar 111, 110 va 101. Demak, $(765)_8 = (1\ 1111\ 0101)_2$. $(\text{A}8\text{D})_{16}$ ni ikkilik yozuvga o’tkazish uchun har bir o’n oltilik raqamni to’rtta ikkilik raqamdan iborat blok bilan almashtiramiz. Bu bloklar 1010, 1000 va 1101. Demak, $(\text{A}8\text{D})_{16} = (1010\ 1000\ 1101)_2$. $\blacktriangleleft$

---

### 12.1.3 Butun sonlar ustida amallar uchun algoritmlar <a id="M12-L-12.1.3"></a>

Butun sonlarning ikkilik yoyilmalaridan foydalangan holda ular ustida amallarni bajarish algoritmlari kompyuter arifmetikasida o’ta muhim ahamiyatga ega. Biz ikkilik yozuvda ifodalangan ikkita butun sonni qo’shish va ko’paytirish algoritmlarini tavsiflaymiz. Shuningdek, biz ushbu algoritmlarning hisoblash murakkabligini foydalanilgan bit operatsiyalarining haqiqiy soni nuqtai nazaridan tahlil qilamiz. Ushbu muhokama davomida $a$ va $b$ ning ikkilik yoyilmalari quyidagicha deb faraz qilaylik: $$a = (a_{n-1}a_{n-2} \dots a_1a_0)_2, \quad b = (b_{n-1}b_{n-2} \dots b_1b_0)_2,$$ shunda $a$ va $b$ larning har biri $n$ ta bitga ega bo’ladi (zarur bo’lsa, ushbu yoyilmalarning birining boshiga 0 ga teng bitlarni qo’yish orqali).

Biz butun sonli arifmetika uchun algoritmlarning murakkabligini ushbu sonlardagi bitlar soni bilan o’lchaymiz.

**QO’SHISH ALGORITMI** Ikkilik yozuvdagi ikkita butun sonni qo’shish masalasini ko’rib chiqamiz. Qo’shishni bajarish jarayoni qalam va qog’oz yordamida sonlarni qo’shishning odatiy usuliga asoslanishi mumkin. Ushbu usul ikkita butun sonning yig’indisini hisoblash uchun ikkilik raqamlar juftliklarini yuzaga keladigan dildagi (carry) raqamlar bilan birga qo’shish orqali amalga oshiriladi. Ushbu jarayon endi batafsil bayon qilinadi.

$a$ va $b$ ni qo’shish uchun avvalo ularning eng o’ngdagi bitlarini qo’shing. Bu quyidagini beradi: $$a_0 + b_0 = c_0 \cdot 2 + s_0,$$ bu yerda $s_0$ – $a + b$ ning ikkilik yoyilmasidagi eng o’ngdagi bit va $c_0$ – yo $0$, yoki $1$ bo’lgan **dildagi raqam**dir (carry). Keyin keyingi juftlik bitlarni va dildagi raqamni qo’shing: $$a_1 + b_1 + c_0 = c_1 \cdot 2 + s_1,$$ bu yerda $s_1$ – $a + b$ ning ikkilik yoyilmasidagi (o’ngdan) keyingi bit va $c_1$ dildagi raqamdir. $a + b$ ning ikkilik yoyilmasida o’ngdan keyingi bitni aniqlash uchun ikkita ikkilik yoyilmadagi mos bitlarni va dildagi raqamni qo’shib, bu jarayonni davom ettiring. So’nggi bosqichda $c_{n-1} \cdot 2 + s_{n-1}$ ni olish uchun $a_{n-1}, b_{n-1}$ va $c_{n-2}$ larni qo’shing. Yig’indining bosh biti $s_n = c_{n-1}$ ga teng. Ushbu jarayon yig’indining ikkilik yoyilmasini, ya’ni $a + b = (s_n s_{n-1} s_{n-2} \dots s_1 s_0)_2$ ni hosil qiladi.

<a id="M12-L-EX-12.1-08"></a>
**MISOL 8**

$a = (1110)_2$ va $b = (1011)_2$ larni qo’shing.

***Yechim:*** Algoritmda belgilangan jarayonga rioya qilib, birinchi navbatda quyidagini e’tiborga oling: $$a_0 + b_0 = 0 + 1 = 0 \cdot 2 + 1,$$ bu yerdan $c_0 = 0$ va $s_0 = 1$ ekanligi kelib chiqadi. So’ngra, quyidagi bo’lganligi sababli, $$a_1 + b_1 + c_0 = 1 + 1 + 0 = 1 \cdot 2 + 0,$$ bundan $c_1 = 1$ va $s_1 = 0$ kelib chiqadi. Davom ettirsak, $$a_2 + b_2 + c_1 = 1 + 0 + 1 = 1 \cdot 2 + 0,$$

*  1  1  1*  
$1 \ 1 \ 1 \ 0$  
$+ \ 1 \ 0 \ 1 \ 1$  

------------------------------------------------------------------------

  
$1 \ 1 \ 0 \ 0 \ 1$  
  
**1-CHIZMA**  
**$(1110)_2$ va**  
**$(1011)_2$ ni**  
**qo’shish.**

shunday qilib $c_2 = 1$ va $s_2 = 0$. Va nihoyat, chunki $$a_3 + b_3 + c_2 = 1 + 1 + 1 = 1 \cdot 2 + 1,$$ bundan $c_3 = 1$ va $s_3 = 1$ ekanligi kelib chiqadi. Bu shuni anglatadiki, $s_4 = c_3 = 1$. Shunday qilib, $s = a + b = (1\ 1001)_2$. Ushbu qo’shish 1-chizmada ko’rsatilgan, bu yerda dildagi raqamlar (carries) rangda berilgan. $\blacktriangleleft$

---

Qo’shish algoritmini psevdokod yordamida quyidagicha tavsiflash mumkin.

**2-ALGORITM** **Butun sonlarni qo’shish.**  

------------------------------------------------------------------------

**procedure** *add*($a, b$: musbat butun sonlar)  
{mos ravishda $a$ va $b$ ning ikkilik yoyilmalari $(a_{n-1}a_{n-2} \dots a_1a_0)_2$  
va $(b_{n-1}b_{n-2} \dots b_1b_0)_2$ bo’lsin}  
$c := 0$  
**for** $j := 0$ **to** $n - 1$  
$d := \lfloor (a_j + b_j + c)/2 \rfloor$  
$s_j := a_j + b_j + c - 2d$  
$c := d$  
$s_n := c$  
**return** $(s_0, s_1, \dots, s_n)$ {yig’indining ikkilik yoyilmasi $(s_n s_{n-1} \dots s_0)_2$}

Keyin, 2-algoritmda foydalanilgan bitlar qo’shilishlari soni tahlil qilinadi.

<a id="M12-L-EX-12.1-09"></a>
**MISOL 9**

Ikkilik tasvirlarida $n$ bitga (yoki undan kam) ega bo’lgan ikkita butun sonni qo’shish uchun 2-algoritmdan foydalanishda nechta bitlar qo’shilishi talab qilinadi?

***Yechim:*** Ikkita butun son bitlar juftliklarini va, yuzaga kelganda, dildagi raqamni ketma-ket qo’shish orqali qo’shiladi. Har bir juftlik bitlarni va dildagi raqamni qo’shish ikkita bitlar qo’shilishini talab qiladi. Shunday qilib, foydalanilgan bitlar qo’shilishlarining umumiy soni yoyilmadagi bitlar sonidan ko’pi bilan ikki baravar ko’p bo’ladi. Demak, ikkita $n$-bitli butun sonni qo’shish uchun 2-algoritmda foydalanilgan bitlar qo’shilishlari soni $O(n)$ ga teng. $\blacktriangleleft$

---

**KO’PAYTIRISH ALGORITMI** Endi, ikkita $n$-bitli $a$ va $b$ butun sonlarni ko’paytirishni ko’rib chiqamiz. An’anaviy algoritm (qalam va qog’oz bilan ko’paytirishda qo’llaniladigan) quyidagicha ishlaydi. Taqsimot qonunidan foydalanib, biz quyidagini ko’ramiz: $$\begin{aligned}
ab &= a(b_0 2^0 + b_1 2^1 + \dots + b_{n-1} 2^{n-1}) \\
&= a(b_0 2^0) + a(b_1 2^1) + \dots + a(b_{n-1} 2^{n-1}).
\end{aligned}$$

Biz ushbu tenglama yordamida $ab$ ni hisoblashimiz mumkin. Avvalo ta’kidlaymizki, agar $b_j = 1$ bo’lsa $a b_j = a$, agar $b_j = 0$ bo’lsa $a b_j = 0$. Har safar biror hadni 2 ga ko’paytirganimizda, uning ikkilik yoyilmasini chapga bir o’ringa suramiz va yoyilmaning oxiriga nol qo’shamiz. Natijada, biz $(a b_j) 2^j$ ni $a b_j$ ning ikkilik yoyilmasini $j$ o’ringa chapga **surish (shifting)** va bu ikkilik yoyilmaning oxiriga $j$ ta nol bitlarini qo’shish orqali olishimiz mumkin. Va nihoyat, biz $n$ ta $a b_j 2^j, j = 0, 1, 2, \dots, n-1$ butun sonlarni qo’shish orqali $ab$ ni olamiz.

3-Algoritm ko’paytirish uchun ushbu jarayonni ko’rsatadi.

**3-ALGORITM** **Butun sonlarni ko’paytirish.**  

------------------------------------------------------------------------

**procedure** *multiply*($a, b$: musbat butun sonlar)  
{mos ravishda $a$ va $b$ ning ikkilik yoyilmalari $(a_{n-1}a_{n-2} \dots a_1a_0)_2$  
va $(b_{n-1}b_{n-2} \dots b_1b_0)_2$ bo’lsin}  
**for** $j := 0$ **to** $n - 1$  
**if** $b_j = 1$ **then** $c_j := a$ ni $j$ o’ringa surish  
**else** $c_j := 0$  
{$c_0, c_1, \dots, c_{n-1}$ – qismiy ko’paytmalar}  
$p := 0$  
**for** $j := 0$ **to** $n - 1$  
$p := add(p, c_j)$  
**return** $p$ {$p$ bu $ab$ ning qiymati}

10-misol ushbu algoritmdan foydalanishni tasvirlaydi.

$\begin{array}{r}
110\\
\times\,101\\ \hline
110\\
000\phantom{0}\\
110\phantom{00}\\ \hline
11110
\end{array}$

**2-CHIZMA**  
$(110)_2$ va $(101)_2$ ni ko’paytirish.

<a id="M12-L-EX-12.1-10"></a>
**MISOL 10**

$a = (110)_2$ va $b = (101)_2$ ning ko’paytmasini toping.

***Yechim:*** Avvalo shuni e’tiborga olingki $$\begin{aligned}
ab_0 \cdot 2^0 &= (110)_2 \cdot 1 \cdot 2^0 = (110)_2, \\
ab_1 \cdot 2^1 &= (110)_2 \cdot 0 \cdot 2^1 = (0000)_2,
\end{aligned}$$ va $$ab_2 \cdot 2^2 = (110)_2 \cdot 1 \cdot 2^2 = (11000)_2.$$ Ko’paytmani topish uchun $(110)_2, (0000)_2$ va $(11000)_2$ larni qo’shing. Ushbu qo’shishlarni bajarish (2-algoritmdan foydalanib, zarur bo’lganda boshlang’ich nol bitlarini ham qo’shib) $ab = (1\ 1110)_2$ ekanligini ko’rsatadi. Ushbu ko’paytirish 2-chizmada ko’rsatilgan. $\blacktriangleleft$

---

Keyin, biz ikkita butun sonni ko’paytirish uchun 3-algoritmda foydalanilgan bitlar qo’shilishlari va bitlar surilishlari sonini aniqlaymiz.

<a id="M12-L-EX-12.1-11"></a>
**MISOL 11**

3-algoritmdan foydalanib $a$ va $b$ ni ko’paytirish uchun nechta bitlar qo’shilishi va bitlar surilishi ishlatiladi?

***Yechim:*** 3-algoritm $c_0, c_1, c_2, \dots$ va $c_{n-1}$ qismiy ko’paytmalarini qo’shish orqali $a$ va $b$ ning ko’paytmalarini hisoblaydi. $b_j = 1$ bo’lganda, biz $a$ ning ikkilik yoyilmasini $j$ bitga surish orqali $c_j$ qismiy ko’paytmani hisoblaymiz. $b_j = 0$ bo’lganda, hech qanday surish talab qilinmaydi, chunki $c_j = 0$. Demak, barcha $n$ ta $ab_j2^j, j = 0, 1, \dots, n-1$ butun sonlarni topish ko’pi bilan $$0 + 1 + 2 + \dots + n - 1$$ ta surishni talab qiladi. Demak, $0+1+\dots+(n-1)=n(n-1)/2$ bo’lgani uchun talab qilinadigan surishlar soni $O(n^2)$ ga teng.

$ab_j$ butun sonlarni $j = 0$ dan $j = n - 1$ gacha qo’shish $n$-bitli butun sonni, $(n + 1)$-bitli butun sonni, $\dots$ va $(2n)$-bitli butun sonni qo’shishni talab qiladi. Biz 9-misoldan bilamizki, ushbu qo’shishlarning har biri $O(n)$ ta bitlar qo’shilishini talab qiladi. Natijada, barcha $n$ ta qo’shish uchun jami $O(n^2)$ ta bitlar qo’shilishi talab qilinadi. $\blacktriangleleft$

---

Ajablanarlisi shundaki, butun sonlarni ko’paytirish uchun an’anaviy algoritmga qaraganda samaraliroq algoritmlar mavjud. $n$-bitli sonlarni ko’paytirish uchun $O(n^{1.585})$ bit operatsiyalaridan foydalanadigan shunday algoritmlardan biri — Karatsuba algoritmi.

**div VA mod UCHUN ALGORITM** $a$ va $d$, $d > 0$ butun sonlar berilganda, biz 4-algoritm yordamida $q = a \textbf{ div } d$ va $r = a \textbf{ mod } d$ ni topishimiz mumkin. Ushbu to’g’ridan-to’g’ri (brute-force) algoritmda, $a$ musbat bo’lganda, qoldiq $d$ dan kichik bo’lguniga qadar $a$ dan $d$ ni kerak bo’lgancha ayirib boramiz. Ushbu ayirishni necha marta bajarishimiz bo’linmani anglatadi va barcha ayirishlardan keyin qolgan qism qoldiq bo’ladi. 4-algoritm $a$ manfiy bo’lgan holatni ham qamrab oladi. Ushbu algoritm $|a|$ ni $d$ ga bo’lganda $q$ bo’linma va $r$ qoldiqni topadi. Keyin, $a < 0$ va $r > 0$ bo’lganda, u bular yordamida $a$ ni $d$ ga bo’lgandagi $-(q + 1)$ bo’linmani va $d - r$ qoldiqni topadi. $a > d$ deb faraz qilgan holda, ushbu algoritm $O(q \log a)$ bit operatsiyalaridan foydalanishini ko’rsatishni kitobxonga qoldiramiz.

**4-ALGORITM** **div va mod ni hisoblash.**  

------------------------------------------------------------------------

**procedure** *bo’lish algoritmi*($a$: butun son, $d$: musbat butun son)  
$q := 0$  
$r := |a|$  
**while** $r \ge d$  
$r := r - d$  
$q := q + 1$  
**if** $a < 0$ va $r > 0$ **then**  
$r := d - r$  
$q := -(q + 1)$  
**return** $(q, r)$ {$q = a \textbf{ div } d$ – bo’linma, $r = a \textbf{ mod } d$ – qoldiq}

Musbat butun $a$ sonini musbat butun $d$ soniga bo’lganda $q = a \textbf{ div } d$ bo’linmani va $r = a \textbf{ mod } d$ qoldiqni aniqlash uchun 4-algoritmga qaraganda samaraliroq algoritmlar mavjud (batafsil ma’lumot uchun D. Knutning ,,Dasturlash san’ati” kitobining 2-jildiga qarang). Ushbu algoritmlar $O(\log a \cdot \log d)$ bit operatsiyalarini talab qiladi. Agar $a$ va $d$ ning ikkilik yoyilmalari $n$ yoki undan kam bitdan iborat bo’lsa, unda biz $\log a \cdot \log d$ ni $n^2$ ga almashtirishimiz mumkin. Bu shuni anglatadiki, $a$ ni $d$ ga bo’lganda bo’linma va qoldiqni topish uchun bizga $O(n^2)$ bit operatsiyalari kerak bo’ladi.

### 12.1.4 Modulli darajaga ko’tarish <a id="M12-L-12.1.4"></a>

Kriptografiyada $b$, $n$ va $m$ katta butun sonlar bo’lganda, haddan tashqari ko’p xotira sarflamasdan $b^n \textbf{ mod } m$ ni samarali topish muhimdir. Dastlab $b^n$ ni hisoblash va so’ngra uning $m$ ga bo’lgandagi qoldig’ini topish amaliy emas, chunki $b^n$ juda katta son bo’lishi mumkin va bunday sonlarni saqlash uchun bizga katta miqdordagi kompyuter xotirasi kerak bo’ladi. Buning o’rniga, daraja ko’rsatkichi $n$ ning ikkilik yoyilmasini qo’llaydigan algoritmdan foydalanib, vaqt va xotira muammolaridan qochishimiz mumkin.

Daraja ko’rsatkichining ikkilik yoyilmasiga asoslangan tezkor modulli darajaga ko’tarish algoritmini taqdim etishdan oldin, avvalo shuni ta’kidlash joizki, $b^{k+1} \textbf{ mod } m = b(b^k \textbf{ mod } m) \textbf{ mod } m$ haqiqatidan foydalanib (11-mavzudagi 2-xulosaga ko’ra), $k = 1, 2, \dots, n$ uchun ketma-ket $b^k \textbf{ mod } m$ ni hisoblash orqali biz $b^n \textbf{ mod } m$ ni katta hajmdagi xotiradan foydalanmasdan hisoblashimiz mumkin. (Eslatib o’tamiz, $1 \le b < m$.) Biroq, bu yondashuv amaliy emas, chunki u $n - 1$ ta butun sonlarni ko’paytirishni talab qiladi va $n$ juda katta bo’lishi mumkin.

Tezkor modulli darajaga ko’tarish algoritmini asoslash uchun biz uning asosiy g’oyasini tushuntiramiz. Biz $n$ ning ikkilik yoyilmasi, masalan, $n = (a_{k-1} \dots a_1a_0)_2$ dan $b^n$ ni hisoblash uchun qanday foydalanishni tushuntiramiz. Avvalo shuni e’tiborga olingki, $$b^n = b^{a_{k-1}2^{k-1} + \dots + a_12 + a_0} = b^{a_{k-1}2^{k-1}} \dots b^{a_12} \cdot b^{a_0}.$$

Bu shuni ko’rsatadiki, $b^n$ ni hisoblash uchun biz faqat $b, b^2, (b^2)^2 = b^4, (b^4)^2 = b^8, \dots, b^{2^k}$ qiymatlarini hisoblashimiz kerak. Ushbu qiymatlarga ega bo’lgach, ro’yxatdagi $a_j = 1$ bo’lgan $b^{2^j}$ hadlarini ko’paytiramiz. (Samaradorlik uchun va bo’sh joy talablarini kamaytirish uchun, har bir hadga ko’paytirgandan so’ng, biz natijani $m$ moduli bo’yicha qisqartiramiz.)

Bu bizga $b^n$ ni beradi. Masalan, $3^{11}$ ni hisoblash uchun dastlab $11 = (1011)_2$ ekanligini qayd etamiz, shuning uchun $3^{11} = 3^8 3^2 3^1$ bo’ladi. Ketma-ket kvadratga ko’tarish orqali biz $3^2 = 9$, $3^4 = 9^2 = 81$ va $3^8 = (81)^2 = 6561$ ekanligini topamiz. Natijada, $3^{11} = 3^8 3^2 3^1 = 6561 \cdot 9 \cdot 3 = 177\,147$.

Algoritm ketma-ket $b \textbf{ mod } m$, $b^2 \textbf{ mod } m$, $b^4 \textbf{ mod } m$, …, $b^{2^{k-1}} \textbf{ mod } m$ larni topadi va $a_j = 1$ bo’lgan $b^{2^j} \textbf{ mod } m$ hadlarni o’zaro ko’paytirib, har bir ko’paytirishdan so’ng ko’paytmani $m$ ga bo’lgandagi qoldiqni topadi. E’tibor bering, biz faqat $O(\log_2(n))$ ta ko’paytirishni bajarishimiz kerak. Ushbu algoritm uchun psevdokod 5-algoritmda ko’rsatilgan. E’tibor bering, 5-algoritmda biz **mod** funksiyasi qiymatlarini hisoblash uchun albatta 4-algoritmdan emas, balki mavjud bo’lgan eng samarali algoritmdan foydalanishimiz mumkin.

Eslatma Daraja xossalari: $b^{x+y}=b^xb^y$ va $(b^{2^n})^2=b^{2^{n+1}}$ ($n\ge0$). Har bir ko’paytirishdan keyin $m$ moduli bo’yicha qisqartirishni unutmang — shunda oraliq sonlar hech qachon $m^2$ dan oshmaydi.

**5-ALGORITM** **Tezkor modulli darajaga ko’tarish.**  

------------------------------------------------------------------------

**procedure** *modulli darajaga ko’tarish*($b$: butun son, $n = (a_{k-1}a_{k-2} \dots a_1a_0)_2$,  
$m$: musbat butun sonlar)  
$x := 1$  
$power := b \textbf{ mod } m$  
**for** $i := 0$ **to** $k - 1$  
**if** $a_i = 1$ **then** $x := (x \cdot power) \textbf{ mod } m$  
$power := (power \cdot power) \textbf{ mod } m$  
**return** $x$ {$x$ bu $b^n \textbf{ mod } m$ ga teng}

Biz 5-algoritm qanday ishlashini 12-misolda tasvirlaymiz.

<a id="M12-L-EX-12.1-12"></a>
**MISOL 12**

$3^{644} \textbf{ mod } 645$ ni topish uchun 5-algoritmdan foydalaning.

***Yechim:*** 5-algoritm dastlab $x = 1$ va $power = 3 \textbf{ mod } 645 = 3$ deb o’rnatadi. $3^{644} \textbf{ mod } 645$ ni hisoblashda, ushbu algoritm ketma-ket kvadratga ko’tarish va 645 moduli bo’yicha qisqartirish orqali $j = 1, 2, \dots, 9$ uchun $3^{2^j} \textbf{ mod } 645$ ni aniqlaydi. Agar $a_j = 1$ bo’lsa ($a_j$ bu 644 ning ikkilik yoyilmasidagi $j$-o’rindagi bit, ya’ni $(1010000100)_2$), u $x$ ning joriy qiymatini $3^{2^j} \textbf{ mod } 645$ ga ko’paytiradi va natijani 645 moduli bo’yicha qisqartiradi. Quyida foydalanilgan qadamlar keltirilgan:

---

$i = 0$: $a_0 = 0$ bo’lganligi sababli, bizda $x = 1$ va $power = 3^2 \textbf{ mod } 645 = 9 \textbf{ mod } 645 = 9$;  
$i = 1$: $a_1 = 0$ bo’lganligi sababli, bizda $x = 1$ va $power = 9^2 \textbf{ mod } 645 = 81 \textbf{ mod } 645 = 81$;  
$i = 2$: $a_2 = 1$ bo’lganligi sababli, bizda $x = 1 \cdot 81 \textbf{ mod } 645 = 81$ va $power = 81^2 \textbf{ mod } 645 = 6561 \textbf{ mod } 645 = 111$;  
$i = 3$: $a_3 = 0$ bo’lganligi sababli, bizda $x = 81$ va $power = 111^2 \textbf{ mod } 645 = 12\,321 \textbf{ mod } 645 = 66$;  
$i = 4$: $a_4 = 0$ bo’lganligi sababli, bizda $x = 81$ va $power = 66^2 \textbf{ mod } 645 = 4356 \textbf{ mod } 645 = 486$;  
$i = 5$: $a_5 = 0$ bo’lganligi sababli, bizda $x = 81$ va $power = 486^2 \textbf{ mod } 645 = 236\,196 \textbf{ mod } 645 = 126$;  
$i = 6$: $a_6 = 0$ bo’lganligi sababli, bizda $x = 81$ va $power = 126^2 \textbf{ mod } 645 = 15\,876 \textbf{ mod } 645 = 396$;  
$i = 7$: $a_7 = 1$ bo’lganligi sababli, biz shuni topamizki $x = (81 \cdot 396) \textbf{ mod } 645 = 471$ va $power = 396^2 \textbf{ mod } 645 = 156\,816 \textbf{ mod } 645 = 81$;  
$i = 8$: $a_8 = 0$ bo’lganligi sababli, bizda $x = 471$ va $power = 81^2 \textbf{ mod } 645 = 6561 \textbf{ mod } 645 = 111$;  
$i = 9$: $a_9 = 1$ bo’lganligi sababli, biz shuni topamizki $x = (471 \cdot 111) \textbf{ mod } 645 = 36$.

Bu shuni ko’rsatadiki, 5-algoritm qadamlarini bajarish $3^{644} \textbf{ mod } 645 = 36$ natijasini beradi. $\blacktriangleleft$

5-algoritm ancha samarali; u $b^n \textbf{ mod } m$ ni topish uchun $O((\log m)^2 \log n)$ bit operatsiyalaridan foydalanadi (64-mashqqa qarang).

### 12.1.5 Mashqlar <a id="M12-L-12.1.5"></a>

------------------------------------------------------------------------

1.  Quyidagi butun sonlarning har birining o’nlik yoyilmasini ikkilik yoyilmaga aylantiring.  
    **a)** 231 **b)** 4532 **c)** 97644

2.  Quyidagi butun sonlarning har birining o’nlik yoyilmasini ikkilik yoyilmaga aylantiring.  
    **a)** 321 **b)** 1023 **c)** 100632

3.  Quyidagi butun sonlarning har birining ikkilik yoyilmasini o’nlik yoyilmaga aylantiring.  
    **a)** $(1\ 1111)_2$ **b)** $(10\ 0000\ 0001)_2$  
    **c)** $(1\ 0101\ 0101)_2$ **d)** $(110\ 1001\ 0001\ 0000)_2$

4.  Quyidagi butun sonlarning har birining ikkilik yoyilmasini o’nlik yoyilmaga aylantiring.  
    **a)** $(1\ 1011)_2$ **b)** $(10\ 1011\ 0101)_2$  
    **c)** $(11\ 1011\ 1110)_2$ **d)** $(111\ 1100\ 0001\ 1111)_2$

5.  Quyidagi butun sonlarning har birining sakkizlik yoyilmasini ikkilik yoyilmaga aylantiring.  
    **a)** $(572)_8$ **b)** $(1604)_8$ **c)** $(423)_8$ **d)** $(2417)_8$

6.  Quyidagi butun sonlarning har birining ikkilik yoyilmasini sakkizlik yoyilmaga aylantiring.  
    **a)** $(1111\ 0111)_2$ **b)** $(1010\ 1010\ 1010)_2$  
    **c)** $(111\ 0111\ 0111\ 0111)_2$ **d)** $(101\ 0101\ 0101\ 0101)_2$

7.  Quyidagi butun sonlarning har birining o’n oltilik yoyilmasini ikkilik yoyilmaga aylantiring.  
    **a)** $(80\text{E})_{16}$ **b)** $(135\text{AB})_{16}$  
    **c)** $(\text{ABBA})_{16}$ **d)** $(\text{DEFACED})_{16}$

8.  $(\text{BADFACED})_{16}$ ni uning o’n oltilik yoyilmasidan ikkilik yoyilmasiga aylantiring.

9.  $(\text{ABCDEF})_{16}$ ni uning o’n oltilik yoyilmasidan ikkilik yoyilmasiga aylantiring.

10. 6-mashqdagi har bir butun sonni ikkilik yoyilmadan o’n oltilik yoyilmaga aylantiring.

11. $(1011\ 0111\ 1011)_2$ ni uning ikkilik yoyilmasidan o’n oltilik yoyilmasiga aylantiring.

12. $(1\ 1000\ 0110\ 0011)_2$ ni uning ikkilik yoyilmasidan o’n oltilik yoyilmasiga aylantiring.

13. Musbat butun sonning o’n oltilik yoyilmasini uning ikkilik yoyilmasidan to’rtta ikkilik raqamdan iborat bloklarni birlashtirish, zarur bo’lsa boshlang’ich nollarni qo’shish va har bir to’rtta ikkilik raqam blokini bitta o’n oltilik raqamga aylantirish orqali olish mumkinligini ko’rsating.

14. Musbat butun sonning ikkilik yoyilmasini uning o’n oltilik yoyilmasidan har bir o’n oltilik raqamni to’rtta ikkilik raqamdan iborat blokka aylantirish orqali olish mumkinligini ko’rsating.

15. Musbat butun sonning sakkizlik yoyilmasini uning ikkilik yoyilmasidan uchta ikkilik raqamdan iborat bloklarni birlashtirish, zarur bo’lsa boshlang’ich nollarni qo’shish va har bir uchta ikkilik raqam blokini bitta sakkizlik raqamga aylantirish orqali olish mumkinligini ko’rsating.

16. Musbat butun sonning ikkilik yoyilmasini uning sakkizlik yoyilmasidan har bir sakkizlik raqamni uchta ikkilik raqamdan iborat blokka aylantirish orqali olish mumkinligini ko’rsating.

17. $(7345321)_8$ ni ikkilik yoyilmasiga va $(10\ 1011\ 1011)_2$ ni sakkizlik yoyilmasiga aylantiring.

18. Butun sonning o’n oltilik yoyilmasidan uning sakkizlik yoyilmasiga oraliq qadam sifatida ikkilik yozuvdan foydalanib aylantirish jarayonini keltiring.

19. Butun sonning sakkizlik yoyilmasidan uning o’n oltilik yoyilmasiga oraliq qadam sifatida ikkilik yozuvdan foydalanib aylantirish jarayonini keltiring.

20. Ikkilikdan 64 asosli yoyilmalarga va 64 asosli yoyilmalardan ikkilik yoyilmalarga, shuningdek, sakkizlikdan 64 asosli yoyilmalarga va 64 asosli yoyilmalardan sakkizlik yoyilmalarga qanday aylantirish kerakligini tushuntiring.

21. Quyidagi sonlar juftliklarining har birining yig’indisi va ko’paytmasini toping. Javoblaringizni ikkilik yoyilma sifatida ifodalang.  
    **a)** $(100\ 0111)_2, (111\ 0111)_2$  
    **b)** $(1110\ 1111)_2, (1011\ 1101)_2$  
    **c)** $(10\ 1010\ 1010)_2, (1\ 1111\ 0000)_2$  
    **d)** $(10\ 0000\ 0001)_2, (11\ 1111\ 1111)_2$

22. Quyidagi sonlar juftliklarining har birining yig’indisi va ko’paytmasini toping. Javoblaringizni 3 asosli yoyilma sifatida ifodalang.  
    **a)** $(112)_3, (210)_3$  
    **b)** $(2112)_3, (12021)_3$  
    **c)** $(20001)_3, (1111)_3$  
    **d)** $(120021)_3, (2002)_3$

23. Quyidagi sonlar juftliklarining har birining yig’indisi va ko’paytmasini toping. Javoblaringizni sakkizlik yoyilma sifatida ifodalang.  
    **a)** $(763)_8, (147)_8$  
    **b)** $(6001)_8, (272)_8$  
    **c)** $(1111)_8, (777)_8$  
    **d)** $(54321)_8, (3456)_8$

24. Quyidagi sonlar juftliklarining har birining yig’indisi va ko’paytmasini toping. Javoblaringizni o’n oltilik yoyilma sifatida ifodalang.  
    **a)** $(1\text{AE})_{16}, (\text{BBC})_{16}$  
    **b)** $(20\text{CBA})_{16}, (\text{A}01)_{16}$  
    **c)** $(\text{ABCDE})_{16}, (1111)_{16}$  
    **d)** $(\text{E}0000\text{E})_{16}, (\text{BAAA})_{16}$

25. $7^{644} \textbf{ mod } 645$ ni topish uchun 5-algoritmdan foydalaning.

26. $11^{644} \textbf{ mod } 645$ ni topish uchun 5-algoritmdan foydalaning.

27. $3^{2003} \textbf{ mod } 99$ ni topish uchun 5-algoritmdan foydalaning.

28. $123^{1001} \textbf{ mod } 101$ ni topish uchun 5-algoritmdan foydalaning.

29. Har bir musbat butun son turli 2 ning darajalarining yig’indisi sifatida yagona tarzda ifodalanishi mumkinligini ko’rsating. [*Ko’rsatma:* Butun sonlarning ikkilik yoyilmalarini ko’rib chiqing.]

30. Har qanday butun sonni $e_k 3^k + e_{k-1} 3^{k-1} + \dots + e_1 3 + e_0$ ko’rinishida yagona tarzda ifodalash mumkinligini ko’rsatish mumkin, bu yerda $j = 0, 1, 2, \dots, k$ uchun $e_j = -1, 0,$ yoki $1$. Ushbu turdagi yoyilmalar **muvozanatlashgan uchlik yoyilmalar** deb ataladi. Quyidagilarning muvozanatlashgan uchlik yoyilmalarini toping:  
    **a)** 5. **b)** 13. **c)** 37. **d)** 79.

## 12.2-§. Tub sonlar va eng katta umumiy bo’luvchilar <a id="M12-L-12.2"></a>

### 12.2.1 Kirish <a id="M12-L-12.2.1"></a>

11-mavzuda biz butun sonlarning bo’linuvchanligi tushunchasini o’rgandik. Bo’linuvchanlikka asoslangan muhim tushunchalardan biri bu tub son tushunchasidir. Tub son – bu 1 dan katta, 1 va o’zidan boshqa hech qanday musbat butun songa bo’linmaydigan butun sondir. Tub sonlarni o’rganish qadimgi zamonlarga borib taqaladi. Ming yillar oldin cheksiz ko’p tub sonlar mavjudligi ma’lum bo’lgan; Yevklid asarlarida topilgan bu faktning isboti o’zining nafisligi va go’zalligi bilan mashhur.

Biz tub sonlarning butun sonlar orasida taqsimlanishini muhokama qilamiz. Biz oxirgi 400 yil ichida matematiklar tomonidan tub sonlar haqida topilgan ba’zi natijalarni tavsiflaymiz. Xususan, biz muhim teorema – arifmetikaning asosiy teoremasini kiritamiz. Har bir musbat butun son kamaymaydigan tartibda tub sonlarning ko’paytmasi sifatida yagona tarzda yozilishi mumkinligini ta’kidlaydigan ushbu teorema ko’plab qiziqarli xulosalarga ega. Biz, shuningdek, tub sonlar haqidagi bugungi kunda ham hal etilmagan ko’plab eski farazlarning ba’zilarini muhokama qilamiz.

Tub sonlar zamonaviy kriptografik tizimlarda muhim ahamiyat kasb etdi va biz ularning kriptografiyada muhim bo’lgan ba’zi xossalarini o’rganamiz. Masalan, katta tub sonlarni topish zamonaviy kriptografiyada muhimdir. Katta butun sonlarni o’zlarining tub ko’paytuvchilariga ajratish uchun talab qilinadigan vaqt ba’zi muhim zamonaviy kriptografik tizimlarning mustahkamligi uchun asosdir.

Ushbu bo’limda biz ikkita butun sonning eng katta umumiy bo’luvchisini, shuningdek, ikkita butun sonning eng kichik umumiy karralisini ham o’rganamiz. Biz eng katta umumiy bo’luvchilarni hisoblash uchun Yevklid algoritmi deb ataladigan muhim algoritmni ko’rib chiqamiz.

### 12.2.2 Tub sonlar <a id="M12-L-12.2.2"></a>

1 dan katta har bir butun son kamida ikkita butun songa bo’linadi, chunki musbat butun son 1 ga va o’ziga bo’linadi. Aynan ikkita turli musbat butun bo’luvchiga ega bo’lgan musbat butun sonlar **tub sonlar** deyiladi.

<a id="M12-L-DEF-01"></a>
> **Ta'rif 1.**
>
> 1 dan katta bo’lgan $p$ butun son, agar $p$ ning faqat musbat bo’luvchilari 1 va $p$ bo’lsa, *tub son* deyiladi. 1 dan katta va tub bo’lmagan musbat butun son *murakkab son* deyiladi.
>


***Eslatma**:* 1 butun soni tub emas, chunki u faqat bitta musbat bo’luvchiga ega. Shuningdek e’tibor beringki, $n$ butun son murakkab bo’ladi faqat va faqat shu holdaki, agar $a \mid n$ va $1 < a < n$ bo’ladigan $a$ butun son mavjud bo’lsa.

<a id="M12-L-EX-12.2-01"></a>
**MISOL 1**

7 butun soni tub son, chunki uning faqat musbat bo’luvchilari 1 va 7, 9 butun soni esa murakkab son, chunki u 3 ga bo’linadi. $\blacktriangleleft$

---

Arifmetikaning asosiy teoremasi ko’rsatganidek, tub sonlar musbat butun sonlarning qurilish bloklari hisoblanadi. Yoyilmaning yagonaligi ushbu mavzuning oxirida isbotlanadi.

**1-TEOREMA** **ARIFMETIKANING ASOSIY TEOREMASI** 1 dan katta har bir butun son yagona tarzda tub son yoki ikkita va undan ortiq tub sonlarning ko’paytmasi sifatida yozilishi mumkin, bu yerda tub ko’paytuvchilar o’lchami kamaymaydigan tartibda yoziladi.

2-misol butun sonlarning tub ko’paytuvchilarga ajralishlaridan ba’zilarini keltiradi.

<a id="M12-L-EX-12.2-02"></a>
**MISOL 2**

100, 641, 999 va 1024 sonlarining tub ko’paytuvchilarga ajralishi quyidagicha beriladi: $$\begin{aligned}
100 &= 2 \cdot 2 \cdot 5 \cdot 5 = 2^2 5^2, \\
641 &= 641, \\
999 &= 3 \cdot 3 \cdot 3 \cdot 37 = 3^3 \cdot 37, \\
1024 &= 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 2^{10}. \tag*{$\blacktriangleleft$}
\end{aligned}$$

---

### 12.2.3 Sinov bo’lishi <a id="M12-L-12.2.3"></a>

Berilgan butun sonning tub ekanligini ko’rsatish ko’pincha muhimdir. Masalan, kriptologiyada xabarlarni maxfiy saqlashning ba’zi usullarida katta tub sonlar qo’llaniladi. Butun sonning tub ekanligini ko’rsatish tartiblaridan biri quyidagi kuzatishga asoslangan.

**2-TEOREMA** Agar $n$ murakkab butun son bo’lsa, u holda $n$ soni $\sqrt{n}$ dan kichik yoki unga teng bo’lgan tub bo’luvchiga ega.

*Isbot:* Agar $n$ murakkab bo’lsa, murakkab butun son ta’rifiga ko’ra, uning $1 < a < n$ bo’ladigan $a$ ko’paytuvchisi borligini bilamiz. Demak, musbat butun sonning ko’paytuvchisi ta’rifiga ko’ra, bizda $n = ab$ mavjud, bu yerda $b$ 1 dan katta musbat butun sondir. Biz $a \le \sqrt{n}$ yoki $b \le \sqrt{n}$ ekanligini ko’rsatamiz. Agar $a > \sqrt{n}$ va $b > \sqrt{n}$ bo’lsa, u holda $ab > \sqrt{n} \cdot \sqrt{n} = n$ bo’ladi, bu esa ziddiyatdir. Natijada, $a \le \sqrt{n}$ yoki $b \le \sqrt{n}$. $a$ va $b$ larning ikkalasi ham $n$ ning bo’luvchilari bo’lganligi sababli, biz ko’ramizki, $n$ ning $\sqrt{n}$ dan oshmaydigan musbat bo’luvchisi bor. Bu bo’luvchi yo tub son, yoki arifmetikaning asosiy teoremasiga ko’ra, o’zidan kichikroq tub bo’luvchiga ega. Ikkala holatda ham $n$ soni $\sqrt{n}$ dan kichik yoki unga teng bo’lgan tub bo’luvchiga ega. $\blacktriangleleft$

2-teoremadan kelib chiqadiki, agar butun son uning kvadrat ildizidan kichik yoki unga teng bo’lgan hech qanday tub songa bo’linmasa, u tub son bo’ladi. Bu **sinov bo’lishi** (trial division) deb nomlanuvchi to’g’ridan-to’g’ri (brute-force) algoritmga olib keladi. Sinov bo’lishidan foydalanish uchun biz $n$ ni $\sqrt{n}$ dan oshmaydigan barcha tub sonlarga bo’lamiz va agar $n$ bu tub sonlarning hech biriga bo’linmasa, u tub son degan xulosaga kelamiz. 3-misolda 101 tub son ekanligini ko’rsatish uchun sinov bo’lishidan foydalanamiz.

<a id="M12-L-EX-12.2-03"></a>
**MISOL 3**

101 tub son ekanligini ko’rsating.

***Yechim:*** $\sqrt{101}$ dan oshmaydigan yagona tub sonlar bu 2, 3, 5 va 7. 101 soni 2, 3, 5 yoki 7 ga bo’linmaganligi sababli (101 va ushbu butun sonlarning har birining bo’linmasi butun son emas), bundan 101 tub son ekanligi kelib chiqadi. $\blacktriangleleft$

---

Har bir butun son tub ko’paytuvchilarga ajralganligi sababli, ushbu tub ko’paytuvchilarga ajratishni topish tartibiga ega bo’lish foydali bo’lar edi. $n$ ning tub ko’paytuvchilarga ajralishini topish masalasini ko’rib chiqing. $n$ ni eng kichik tub son – 2 dan boshlab, ketma-ket tub sonlarga bo’lishdan boshlang. Agar $n$ tub ko’paytuvchiga ega bo’lsa, u holda 2-teoremaga ko’ra $\sqrt{n}$ dan oshmaydigan $p$ tub ko’paytuvchi topiladi. Shunday qilib, agar $\sqrt{n}$ dan oshmaydigan hech qanday tub ko’paytuvchi topilmasa, u holda $n$ tub sondir. Aks holda, agar $p$ tub ko’paytuvchi topilsa, $n/p$ ni ko’paytuvchilarga ajratish orqali davom ettiring. E’tibor bering, $n/p$ da $p$ dan kichik tub ko’paytuvchilar yo’q. Yana, agar $n/p$ da $p$ dan katta yoki unga teng bo’lgan va uning kvadrat ildizidan oshmaydigan tub ko’paytuvchi bo’lmasa, u tub sondir. Aks holda, agar uning $q$ tub ko’paytuvchisi bo’lsa, $n/(pq)$ ni ko’paytuvchilarga ajratish orqali davom ettiring. Ushbu jarayon ko’paytuvchilarga ajratish tub songacha qisqarguncha davom ettiriladi. Ushbu jarayon 4-misolda tasvirlangan.

<a id="M12-L-EX-12.2-04"></a>
**MISOL 4**

7007 ning tub ko’paytuvchilarga ajralishini toping.

***Yechim:*** 7007 ning tub ko’paytuvchilarga ajralishini topish uchun avval 7007 ni 2 dan boshlab ketma-ket tub sonlarga bo’lishni bajaring. 2, 3 va 5 tub sonlarining hech biri 7007 ni bo’lmaydi. Biroq, 7 soni 7007 ni bo’ladi, bunda $7007/7 = 1001$. Keyin, 1001 ni 7 dan boshlab ketma-ket tub sonlarga bo’ling. 7 soni ham 1001 ni bo’lishini darhol ko’rish mumkin, chunki $1001/7 = 143$. 143 ni 7 dan boshlab ketma-ket tub sonlarga bo’lish orqali davom ettiring. 7 soni 143 ni bo’lmasada, 11 soni 143 ni bo’ladi va $143/11 = 13$. 13 tub son bo’lganligi sababli, jarayon yakunlanadi. Bundan kelib chiqadiki, $7007 = 7 \cdot 1001 = 7 \cdot 7 \cdot 143 = 7 \cdot 7 \cdot 11 \cdot 13$. Natijada, 7007 ning tub ko’paytuvchilarga ajralishi $7 \cdot 7 \cdot 11 \cdot 13 = 7^2 \cdot 11 \cdot 13$ dir. $\blacktriangleleft$

---

Qadim zamonlarda tub sonlar falsafiy sabablarga ko’ra o’rganilgan. Bugungi kunda ularni o’rganish uchun o’ta amaliy sabablar mavjud. Xususan, katta tub sonlar kriptografiyada hal qiluvchi rol o’ynaydi, buni biz keyingi mavzularda ko’rib chiqamiz.

### 12.2.4 Eratosfen g’alviri <a id="M12-L-12.2.4"></a>

E’tibor bering, 100 dan oshmaydigan murakkab butun sonlar 10 dan oshmaydigan tub ko’paytuvchiga ega bo’lishi kerak. 10 dan kichik yagona tub sonlar 2, 3, 5 va 7 bo’lganligi sababli, 100 dan oshmaydigan tub sonlar bu ushbu to’rtta tub son hamda 1 dan katta va 100 dan oshmaydigan, 2, 3, 5 yoki 7 ning hech biriga bo’linmaydigan musbat butun sonlardir.

**Eratosfen g’alviri** belgilangan musbat butun sondan oshmaydigan barcha tub sonlarni topish uchun ishlatiladi. Masalan, 100 dan oshmaydigan tub sonlarni topish uchun quyidagi jarayondan foydalaniladi. Biz 1 dan 100 gacha bo’lgan barcha butun sonlar ro’yxatidan boshlaymiz. Elash (g’alvirdan o’tkazish) jarayonini boshlash uchun 2 ga bo’linadigan, 2 ning o’zidan boshqa butun sonlar o’chiriladi. 3 soni 2 dan keyin qolgan birinchi butun son bo’lganligi sababli, 3 ga bo’linadigan, 3 ning o’zidan boshqa barcha butun sonlar o’chiriladi. 5 soni 3 dan keyin qolgan keyingi butun son bo’lganligi sababli, 5 ga bo’linadigan, 5 ning o’zidan boshqa butun sonlar o’chiriladi. Qolgan keyingi butun son 7 dir, shuning uchun 7 dan tashqari 7 ga bo’linadigan butun sonlar o’chiriladi. 100 dan oshmaydigan barcha murakkab butun sonlar 2, 3, 5 yoki 7 ga bo’linganligi sababli, 1 dan tashqari barcha qolgan butun sonlar tubdir. 1-jadvalda, panellar har bir bosqichda o’chirilgan butun sonlarni ko’rsatadi, bu yerda 2 dan tashqari 2 ga bo’linadigan har bir butun son birinchi panelda tagiga chizilgan, 3 dan tashqari 3 ga bo’linadigan har bir butun son ikkinchi panelda tagiga chizilgan, 5 dan tashqari 5 ga bo’linadigan har bir butun son uchinchi panelda tagiga chizilgan va 7 dan tashqari 7 ga bo’linadigan har bir butun son to’rtinchi panelda tagiga chizilgan. Tagiga chizilmagan butun sonlar 100 dan oshmaydigan tub sonlardir. Biz 100 dan kichik tub sonlar 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89 va 97 ekanligi haqida xulosaga kelamiz.

**ERATOSFEN (mil. avv. 276 – mil. avv. 194)**

Ma’lumki, Eratosfen Misrdan g’arbdagi Yunoniston mustamlakasi Kirenada tug’ilgan va Afinadagi Platon akademiyasida ta’lim olgan. Shuningdek, bizga ma’lumki, shoh Ptolemey II Eratosfenni o’g’liga ustozlik qilish uchun Iskandariyaga taklif qilgan va keyinchalik Eratosfen qadimgi donolikning markaziy ombori bo’lgan mashhur Iskandariya kutubxonasida bosh kutubxonachi bo’lgan. Eratosfen juda ko’p qirrali olim bo’lib, matematika, geografiya, astronomiya, tarix, falsafa va adabiy tanqidga oid asarlar yozgan. Matematikadagi ishlaridan tashqari, u eng ko’p qadimgi tarix xronologiyasi va yer o’lchamini mashhur o’lchashi bilan tanilgan.

<a id="M12-L-TAB-12.2.1"></a>
*Jadval 12.2.1: Eratosfen g’alviri.*

| ***2 dan tashqari 2 ga bo’linadigan butun sonlar tagiga chiziladi.*** |                  |           |                  |                  |                  |           |                  |           |                         |               ***3 dan tashqari 3 ga bo’linadigan butun sonlar tagiga chiziladi.***               |                         |                  |                         |                  |                  |           |                  |           |                         |
|:---------------------------------------------------------------------:|:----------------:|:---------:|:----------------:|:----------------:|:----------------:|:---------:|:----------------:|:---------:|:-----------------------:|:-------------------------------------------------------------------------------------------------:|:-----------------------:|:----------------:|:-----------------------:|:----------------:|:----------------:|:---------:|:----------------:|:---------:|:-----------------------:|
|                                   1                                   |        2         |     3     |     <u>4</u>     |        5         |     <u>6</u>     |     7     |     <u>8</u>     |     9     |        <u>10</u>        |                                                 1                                                 |            2            |        3         |        <u>4</u>         |        5         | <u><u>6</u></u>  |     7     |     <u>8</u>     | <u>9</u>  |        <u>10</u>        |
|                                  11                                   |    <u>12</u>     |    13     |    <u>14</u>     |        15        |    <u>16</u>     |    17     |    <u>18</u>     |    19     |        <u>20</u>        |                                                11                                                 |    <u><u>12</u></u>     |        13        |        <u>14</u>        |    <u>15</u>     |    <u>16</u>     |    17     | <u><u>18</u></u> |    19     |        <u>20</u>        |
|                                  21                                   |    <u>22</u>     |    23     |    <u>24</u>     |        25        |    <u>26</u>     |    27     |    <u>28</u>     |    29     |        <u>30</u>        |                                             <u>21</u>                                             |        <u>22</u>        |        23        |    <u><u>24</u></u>     |        25        |    <u>26</u>     | <u>27</u> |    <u>28</u>     |    29     |    <u><u>30</u></u>     |
|                                  31                                   |    <u>32</u>     |    33     |    <u>34</u>     |        35        |    <u>36</u>     |    37     |    <u>38</u>     |    39     |        <u>40</u>        |                                                31                                                 |        <u>32</u>        |    <u>33</u>     |        <u>34</u>        |        35        | <u><u>36</u></u> |    37     |    <u>38</u>     | <u>39</u> |        <u>40</u>        |
|                                  41                                   |    <u>42</u>     |    43     |    <u>44</u>     |        45        |    <u>46</u>     |    47     |    <u>48</u>     |    49     |        <u>50</u>        |                                                41                                                 |    <u><u>42</u></u>     |        43        |        <u>44</u>        |    <u>45</u>     |    <u>46</u>     |    47     | <u><u>48</u></u> |    49     |        <u>50</u>        |
|                                  51                                   |    <u>52</u>     |    53     |    <u>54</u>     |        55        |    <u>56</u>     |    57     |    <u>58</u>     |    59     |        <u>60</u>        |                                             <u>51</u>                                             |        <u>52</u>        |        53        |    <u><u>54</u></u>     |        55        |    <u>56</u>     | <u>57</u> |    <u>58</u>     |    59     |    <u><u>60</u></u>     |
|                                  61                                   |    <u>62</u>     |    63     |    <u>64</u>     |        65        |    <u>66</u>     |    67     |    <u>68</u>     |    69     |        <u>70</u>        |                                                61                                                 |        <u>62</u>        |    <u>63</u>     |        <u>64</u>        |        65        | <u><u>66</u></u> |    67     |    <u>68</u>     | <u>69</u> |        <u>70</u>        |
|                                  71                                   |    <u>72</u>     |    73     |    <u>74</u>     |        75        |    <u>76</u>     |    77     |    <u>78</u>     |    79     |        <u>80</u>        |                                                71                                                 |    <u><u>72</u></u>     |        73        |        <u>74</u>        |    <u>75</u>     |    <u>76</u>     |    77     | <u><u>78</u></u> |    79     |        <u>80</u>        |
|                                  81                                   |    <u>82</u>     |    83     |    <u>84</u>     |        85        |    <u>86</u>     |    87     |    <u>88</u>     |    89     |        <u>90</u>        |                                             <u>81</u>                                             |        <u>82</u>        |        83        |    <u><u>84</u></u>     |        85        |    <u>86</u>     | <u>87</u> |    <u>88</u>     |    89     |    <u><u>90</u></u>     |
|                                  91                                   |    <u>92</u>     |    93     |    <u>94</u>     |        95        |    <u>96</u>     |    97     |    <u>98</u>     |    99     |       <u>100</u>        |                                                91                                                 |        <u>92</u>        |    <u>93</u>     |        <u>94</u>        |        95        | <u><u>96</u></u> |    97     |    <u>98</u>     | <u>99</u> |       <u>100</u>        |
| ***5 dan tashqari 5 ga bo’linadigan butun sonlar tagiga chiziladi.*** |                  |           |                  |                  |                  |           |                  |           |                         | ***7 dan tashqari 7 ga bo’linadigan butun sonlar tagiga chiziladi; rangli butun sonlar tubdir.*** |                         |                  |                         |                  |                  |           |                  |           |                         |
|                                   1                                   |        2         |     3     |     <u>4</u>     |        5         | <u><u>6</u></u>  |     7     |     <u>8</u>     | <u>9</u>  |    <u><u>10</u></u>     |                                                 1                                                 |            2            |        3         |        <u>4</u>         |        5         | <u><u>6</u></u>  |     7     |     <u>8</u>     | <u>9</u>  |    <u><u>10</u></u>     |
|                                  11                                   | <u><u>12</u></u> |    13     |    <u>14</u>     | <u><u>15</u></u> |    <u>16</u>     |    17     | <u><u>18</u></u> |    19     |    <u><u>20</u></u>     |                                                11                                                 |    <u><u>12</u></u>     |        13        |    <u><u>14</u></u>     | <u><u>15</u></u> |    <u>16</u>     |    17     | <u><u>18</u></u> |    19     |    <u><u>20</u></u>     |
|                               <u>21</u>                               |    <u>22</u>     |    23     | <u><u>24</u></u> |    <u>25</u>     |    <u>26</u>     | <u>27</u> |    <u>28</u>     |    29     | <u><u><u>30</u></u></u> |                                         <u><u>21</u></u>                                          |        <u>22</u>        |        23        |    <u><u>24</u></u>     |    <u>25</u>     |    <u>26</u>     | <u>27</u> | <u><u>28</u></u> |    29     | <u><u><u>30</u></u></u> |
|                                  31                                   |    <u>32</u>     | <u>33</u> |    <u>34</u>     |    <u>35</u>     | <u><u>36</u></u> |    37     |    <u>38</u>     | <u>39</u> |    <u><u>40</u></u>     |                                                31                                                 |        <u>32</u>        |    <u>33</u>     |        <u>34</u>        | <u><u>35</u></u> | <u><u>36</u></u> |    37     |    <u>38</u>     | <u>39</u> |    <u><u>40</u></u>     |
|                                  41                                   | <u><u>42</u></u> |    43     |    <u>44</u>     | <u><u>45</u></u> |    <u>46</u>     |    47     | <u><u>48</u></u> |    49     |    <u><u>50</u></u>     |                                                41                                                 | <u><u><u>42</u></u></u> |        43        |        <u>44</u>        | <u><u>45</u></u> |    <u>46</u>     |    47     | <u><u>48</u></u> | <u>49</u> |    <u><u>50</u></u>     |
|                               <u>51</u>                               |    <u>52</u>     |    53     | <u><u>54</u></u> |    <u>55</u>     |    <u>56</u>     | <u>57</u> |    <u>58</u>     |    59     | <u><u><u>60</u></u></u> |                                             <u>51</u>                                             |        <u>52</u>        |        53        |    <u><u>54</u></u>     |    <u>55</u>     |    <u>56</u>     | <u>57</u> |    <u>58</u>     |    59     | <u><u><u>60</u></u></u> |
|                                  61                                   |    <u>62</u>     | <u>63</u> |    <u>64</u>     |    <u>65</u>     | <u><u>66</u></u> |    67     |    <u>68</u>     | <u>69</u> |    <u><u>70</u></u>     |                                                61                                                 |        <u>62</u>        | <u><u>63</u></u> |        <u>64</u>        |    <u>65</u>     | <u><u>66</u></u> |    67     |    <u>68</u>     | <u>69</u> | <u><u><u>70</u></u></u> |
|                                  71                                   | <u><u>72</u></u> |    73     |    <u>74</u>     | <u><u>75</u></u> |    <u>76</u>     |    77     | <u><u>78</u></u> |    79     |    <u><u>80</u></u>     |                                                71                                                 |    <u><u>72</u></u>     |        73        |        <u>74</u>        | <u><u>75</u></u> |    <u>76</u>     | <u>77</u> | <u><u>78</u></u> |    79     |    <u><u>80</u></u>     |
|                               <u>81</u>                               |    <u>82</u>     |    83     | <u><u>84</u></u> |    <u>85</u>     |    <u>86</u>     | <u>87</u> |    <u>88</u>     |    89     | <u><u><u>90</u></u></u> |                                             <u>81</u>                                             |        <u>82</u>        |        83        | <u><u><u>84</u></u></u> |    <u>85</u>     |    <u>86</u>     | <u>87</u> |    <u>88</u>     |    89     | <u><u><u>90</u></u></u> |
|                                  91                                   |    <u>92</u>     | <u>93</u> |    <u>94</u>     |    <u>95</u>     | <u><u>96</u></u> |    97     |    <u>98</u>     | <u>99</u> |    <u><u>100</u></u>    |                                             <u>91</u>                                             |        <u>92</u>        |    <u>93</u>     |        <u>94</u>        |    <u>95</u>     | <u><u>96</u></u> |    97     | <u><u>98</u></u> | <u>99</u> |    <u><u>100</u></u>    |

**TUB SONLARNING CHEKSIZLIGI** Cheksiz ko’p tub sonlar mavjudligi uzoq vaqtdan beri ma’lum. Bu shuni anglatadiki, qachonki $p_1, p_2, \dots, p_n$ eng kichik $n$ ta tub son bo’lsa ham, ro’yxatda bo’lmagan kattaroq tub son doimo mavjud bo’ladi. Biz bu faktni Yevklid o’zining mashhur *Negizlar* matematik asarida keltirgan isbotdan foydalanib isbotlaymiz. Ushbu oddiy, ammo nafis isbot ko’plab matematiklar tomonidan matematikadagi eng go’zal isbotlardan biri deb hisoblanadi. Bu *KITOBLARDAN isbotlar* (M. Aigner, G. Ziegler) kitobida keltirilgan birinchi isbot bo’lib, u yerda KITOB afsonaviy matematik Pol Erdyosh (Paul Erdős) Xudo tomonidan saqlanadi deb da’vo qilgan mukammal isbotlarning xayoliy to’plamini anglatadi. Aytgancha, tub sonlarning cheksiz ekanligi haqida juda ko’p turli xil isbotlar mavjud va ajablanarlisi shundaki, tez-tez yangilari nashr etilib turadi.

**3-TEOREMA** Cheksiz ko’p tub sonlar mavjud.

*Isbot:* Biz bu teoremani teskarisidan faraz qilib isbotlaymiz. Faraz qilaylik, faqatgina chekli sondagi $p_1, p_2, \dots, p_n$ tub sonlar mavjud bo’lsin. Faraz qilaylik, $$Q = p_1 p_2 \dots p_n + 1.$$ Arifmetikaning asosiy teoremasiga ko’ra, $Q$ tub son bo’ladi yoki u ikkita va undan ortiq tub sonlarning ko’paytmasi sifatida yozilishi mumkin. Biroq, $p_j$ tub sonlarning hech biri $Q$ ni bo’lmaydi, chunki agar $p_j \mid Q$ bo’lsa, u holda $p_j$ soni $Q - p_1 p_2 \dots p_n = 1$ ni bo’ladi. Demak, $p_1, p_2, \dots, p_n$ ro’yxatida bo’lmagan tub son mavjud. Bu tub son yo $Q$ ning o’zi (agar u tub bo’lsa), yoki $Q$ ning tub ko’paytuvchisidir. Bu ziddiyatdir, chunki biz barcha tub sonlarni ro’yxatga kiritdik deb faraz qilgan edik. Natijada, cheksiz ko’p tub sonlar mavjud ekanligi kelib chiqadi. $\blacktriangleleft$

***Eslatma**:* E’tibor bering, ushbu isbotda biz $Q$ ni tub son deb ta’kidla*maymiz*! Bundan tashqari, ushbu isbotda biz har qanday $n$ ta tub son berilganda, ushbu ro’yxatda bo’lmagan tub son mavjudligining nokonstruktiv isbotini (nonconstructive existence proof) berdik. Bu isbot konstruktiv bo’lishi uchun biz $n$ ta tub sondan iborat asl ro’yxatimizda bo’lmagan tub sonni aniq ko’rsatishimiz kerak edi.

Cheksiz ko’p tub sonlar mavjud bo’lganligi sababli, har qanday musbat butun son berilganda, bu butun sondan kattaroq tub sonlar mavjud bo’ladi. Kattaroq va kattaroq tub sonlarni kashf etish izlanishlari davom etmoqda; deyarli so’nggi 300 yil davomida ma’lum bo’lgan eng katta tub son $2^p - 1$ maxsus ko’rinishdagi butun son bo’lib kelgan, bu yerda $p$ ham tub son. (E’tibor bering, agar $n$ tub son bo’lmasa, $2^n - 1$ tub son bo’la olmaydi; 19-mashqqa qarang.) Bunday tub sonlar o’n yettinchi asrda ularni o’rgangan fransuz rohibi Marin Mersenn nomiga **Mersenn tub sonlari** deb ataladi. Ma’lum bo’lgan eng katta tub son odatda Mersenn tub soni bo’lishining sababi shundaki, $2^p - 1$ ning tub ekanligini aniqlash uchun Lukas–Lemer testi (Lucas–Lehmer test) deb nomlanuvchi o’ta samarali test mavjud. Bundan tashqari, hozirgi vaqtda ushbu yoki boshqa ma’lum maxsus shakllarga ega bo’lmagan sonlarning tub ekanligini aniqlash uchun ularni tezkorlik bilan tekshirishning iloji yo’q.

<a id="M12-L-EX-12.2-05"></a>
**MISOL 5**

$2^2 - 1 = 3, 2^3 - 1 = 7, 2^5 - 1 = 31$ va $2^7 - 1 = 127$ sonlari Mersenn tub sonlaridir, $2^{11} - 1 = 2047$ esa Mersenn tub soni emas, chunki $2047 = 23 \cdot 89$. $\blacktriangleleft$

---

Kompyuterlar ixtiro qilingandan beri Mersenn tub sonlarini topishdagi muvaffaqiyatlar barqaror ravishda davom etmoqda. 2018-yil boshiga kelib, 50 ta Mersenn tub soni ma’lum bo’lib, ulardan 19 tasi 1990-yildan beri topilgan. Ma’lum bo’lgan eng katta Mersenn tub soni (yana 2018-yil boshidagi holatga ko’ra) $2^{77\,232\,917} - 1$ bo’lib, o’nlik yozuvda 23 249 425 ta raqamdan iborat sondir.

**MARIN MERSENN (1588 – 1648)**

Mersenn Fransiyaning Men (Maine) provinsiyasida ishchilar oilasida tug’ilgan va Man (Mans) kolleji hamda La-Flesh (La Flèche) dagi iyezuitlar kollejida tahsil olgan. U o’z ta’limini Sorbonnada davom ettirib, 1609-yildan 1611-yilgacha teologiyani o’rgandi. U 1611-yilda Minimlar diniy ordeniga qo’shildi, bu guruhning nomi *minimi* (bu guruh a’zolari o’ta kamsuqum bo’lishgan; ular o’zlarini barcha diniy ordenlarning eng kichigi deb hisoblashgan) so’zidan kelib chiqqan. Ibodatdan tashqari, bu guruh a’zolari o’z kuchlarini ilm-fan va o’qishga bag’ishlaganlar. 1612-yilda u Parijdagi Plas-Royal (Place Royale) da ruhoniy bo’ldi; 1614 va 1618-yillar oralig’ida u Neverdagi Minim monastirida falsafadan dars berdi. U 1619-yilda Parijga qaytib keldi va uning Minims de l’Annociade’dagi hujrasi fransuz olimlari, faylasuflari va matematiklari, jumladan Ferma va Paskal uchrashadigan joyga aylandi. Mersenn butun Yevropadagi olimlar bilan keng yozishmalar olib bordi, matematika va ilmiy bilimlar uchun markaz vazifasini bajardi, bu vazifani keyinchalik matematika jurnallari (bugungi kunda esa Internet ham) bajargan. Mersenn mexanika, matematik fizika, matematika, musiqa va akustikani qamrab oluvchi kitoblar yozgan. U tub sonlarni o’rgangan va barcha tub sonlarni ifodalovchi formulani tuzishga muvaffaqiyatsiz urinib ko’rgan. 1644-yilda Mersenn $p = 2, 3, 5, 7, 13, 17, 19, 31, 67, 127, 257$ bo’lganda $2^p - 1$ soni tub, 257 dan kichik boshqa barcha tub sonlar uchun esa u murakkab bo’ladi deb ta’kidlagan. Mersennning da’vosi besh marta noto’g’ri bo’lganligini aniqlash uchun 300 yildan ko’proq vaqt kerak bo’ldi. Xususan, $p = 67$ va $p = 257$ bo’lganda $2^p - 1$ tub emas, biroq $p = 61, p = 89$ va $p = 107$ bo’lganda u tub son hisoblanadi. Shuningdek, shuni ta’kidlash joizki, Mersenn o’z davrining eng mashhur kishilaridan ikkitasi – Dekart va Galileyni diniy tanqidchilardan himoya qilgan. U, shuningdek, alkimyogarlar va munajjimlarning firibgar ekanligini fosh etishga yordam bergan.

Uning tub ekanligi 2017-yil dekabr oyida ko’rsatilgan. Umumiy sa’y-harakat bo’lgan Buyuk Internet Mersenn Tub Sonlari Qidiruvi (GIMPS - Great Internet Mersenne Prime Search) yangi Mersenn tub sonlarini qidirishga bag’ishlangan. Siz ham ushbu qidiruvga qo’shilishingiz mumkin va agar omadingiz chopsa, yangi Mersenn tub sonini topib, hatto pul mukofotini ham yutib olishingiz mumkin. Aytgancha, hatto Mersenn tub sonlarini qidirish ham amaliy ahamiyatga ega. Superkompyuterlar uchun tez-tez ishlatiladigan sifat nazorati testlaridan biri bu katta Mersenn tub sonining tub ekanligini isbotlovchi Lukas-Lemer testini takrorlashdir. Shuningdek, 2016-yil yanvar oyida GIMPS dasturi ishga tushirilganda Intel Skylake protsessorida xatolik topilgani haqida xabar berilgan edi. (Mersenn tub sonlarini topish izlanishlari haqida ko’proq ma’lumot olish uchun GIMPS loyihasi saytiga qarang.)

**TUB SONLARNING TAQSIMLANISHI** 3-teorema bizga cheksiz ko’p tub sonlar mavjudligini aytadi. Biroq, musbat $x$ sonidan kichik bo’lgan nechta tub son mavjud? Bu savol ko’p yillar davomida matematiklarni qiziqtirib kelgan; o’n sakkizinchi asrning oxirida matematiklar tub sonlarning taqsimlanishi bo’yicha dalillar to’plash uchun tub sonlarning katta jadvallarini tuzdilar. Ushbu dalillardan foydalanib, o’sha davrning buyuk matematiklari, shu jumladan Gauss va Lejandr, 4-teoremani faraz qildilar, ammo isbotlamadilar.

**4-TEOREMA** **TUB SON HAQIDAGI TEOREMA** $x$ dan oshmaydigan tub sonlar soni bo’lgan $\pi(x)$ ning $x/\ln x$ ga nisbati $x$ cheksiz o’sganda 1 ga yaqinlashadi. (Bu yerda $\ln x$ $x$ ning natural logarifmidir.)

Tub son haqidagi teorema birinchi marta 1896-yilda fransuz matematigi Jak Adamar (Jacques Hadamard) va belgiyalik matematik Sharl-Jan-Gyustav-Nikolya de la Valle-Pussen (Charles-Jean-Gustave-Nicholas de la Vallée-Poussin) tomonidan kompleks o’zgaruvchilar nazariyasidan foydalangan holda isbotlangan. Kompleks o’zgaruvchilardan foydalanmaydigan isbotlar topilgan bo’lsa-da, tub son haqidagi teoremaning barcha ma’lum isbotlari ancha murakkab. Tub son haqidagi teoremaning ko’plab takomillashtirilgan variantlari isbotlangan, ularning ko’pchiligi $\pi(x)$ ni $x/\ln x$ bilan baholashda yo’l qo’yilgan xatolikni tuzatishga va $\pi(x)$ ni boshqa funksiyalar bilan baholashga qaratilgan. Ushbu o’rganish sohasida ko’plab hal qilinmagan savollar saqlanib qolmoqda.

2-jadvalda $x = 10^n$ ($3 \le n \le 10$) bo’lganda $\pi(x)$, $x/\ln x$ va ularning nisbati ko’rsatilgan. $x$ ning borib-bora kattalashib boruvchi qiymatlari uchun $\pi(x)$ ni hisoblashga juda katta kuch sarflangan. 2017-yil oxiriga kelib, $n \le 26$ bo’lgan barcha musbat butun $n$ sonlari uchun $10^n$ dan kichik yoki unga teng bo’lgan tub sonlar soni aniqlangan. Xususan, ma’lumki, $$\pi(10^{26}) = 1\,699\,246\,750\,872\,437\,141\,327\,603,$$ eng yaqin butun songacha $$\pi(10^{26}) - (10^{26} / \ln 10^{26}) = 28\,883\,358\,936\,853\,188\,823\,261,$$

<a id="M12-L-TAB-12.2.2"></a>
*Jadval 12.2.2: $\pi(x)$ ni $x/\ln x$ orqali baholash.*

|    $x$    |    $\pi(x)$ |     $x/\ln x$ | $\pi(x)/(x/\ln x)$ |
|:---------:|------------:|--------------:|:------------------:|
|  $10^3$   |         168 |         144,8 |       1,161        |
|  $10^4$   |        1229 |        1085,7 |       1,132        |
|  $10^5$   |        9592 |        8685,9 |       1,104        |
|  $10^6$   |      78 498 |      72 382,4 |       1,084        |
|  $10^7$   |     664 579 |     620 420,7 |       1,071        |
|  $10^8$   |   5 761 455 |   5 428 681,0 |       1,061        |
|  $10^9$   |  50 847 534 |  48 254 942,4 |       1,054        |
| $10^{10}$ | 455 052 512 | 434 294 481,9 |       1,048        |

va olti o’nlik xonagacha $$\pi(10^{26})/(10^{26}/\ln(10^{26})) = 1{,}01729.$$

Siz Internetdan $\pi(x)$ ga va $\pi(x)$ ni baholovchi funksiyalarga oid juda ko’p hisoblash ma’lumotlarini topishingiz mumkin.

Biz tasodifiy tanlangan sonning tub bo’lish ehtimolini baholash uchun tub son haqidagi teoremadan foydalanishimiz mumkin. Tub son haqidagi teorema bizga $x$ dan oshmaydigan tub sonlar sonini $x/\ln x$ orqali taqriban hisoblash mumkinligini aytadi. Natijada, $n$ dan kichik tasodifiy tanlangan musbat butun sonning tub bo’lish ehtimoli taxminan $(n/\ln n)/n = 1/\ln n$ ga teng. Ba’zida bizga ma’lum bir raqamlar soniga ega bo’lgan tub sonni topish kerak bo’ladi. Biz tub songa duch kelgunimizcha ma’lum bir raqamlar soniga ega bo’lgan nechta butun sonni tanlashimiz kerakligi haqida taxminiy bahoga ega bo’lishni xohlaymiz. Tub son haqidagi teorema va matematik analizdan foydalanib, $n$ butun sonining tub bo’lish ehtimoli ham taxminan $1/\ln n$ ga teng ekanligini ko’rsatish mumkin. Masalan, $10^{1000}$ atrofidagi butun sonning tub bo’lish ehtimoli taxminan $1/\ln 10^{1000}$ ga teng, bu esa taxminan $1/2300$ ni tashkil qiladi. (E’tibor bering, agar biz faqat toq sonlarni tanlasak, tub son topish imkoniyatimizni ikki baravar oshiramiz.)

2-teorema bilan sinov bo’lishidan foydalanish ko’paytuvchilarga ajratish va tublikka tekshirish tartiblarini beradi. Biroq, bu tartiblar samarali algoritmlar emas; bu vazifalar uchun ko’plab amaliyroq va samaraliroq algoritmlar ishlab chiqilgan. Ko’paytuvchilarga ajratish va tublikka tekshirish sonlar nazariyasini kriptografiyaga tatbiq etishda muhim ahamiyat kasb etdi. Bu ikkala vazifa uchun ham samarali algoritmlarni ishlab chiqishga katta qiziqish uyg’otdi. So’nggi 30 yil ichida katta tub sonlarni samarali hosil qilish uchun aqlli usullar o’ylab topildi. Bundan tashqari, 2002-yilda Manindra Agraval (Manindra Agrawal), Niraj Kayal (Neeraj Kayal) va Nitin Saksena (Nitin Saxena) tomonidan muhim nazariy kashfiyot qilindi. Ular musbat butun sonning tub ekanligini aniqlash uchun butun sonning ikkilik yoyilmasidagi bitlar soniga nisbatan polinomial vaqt algoritmi mavjudligini ko’rsatdilar. Ularning ishiga asoslangan algoritmlar musbat $n$ butun sonning tub ekanligini aniqlash uchun $O((\log n)^6)$ bit operatsiyalaridan foydalanadi.

Biroq, garchi ayni shu vaqt oralig’ida kuchli yangi ko’paytuvchilarga ajratish usullari ishlab chiqilgan bo’lsa-da, katta sonlarni ko’paytuvchilarga ajratish tublikka tekshirishga qaraganda favqulodda ko’proq vaqt talab qilishda davom etmoqda. Butun sonlarni ko’paytuvchilarga ajratish uchun hech qanday polinomial vaqt algoritmi ma’lum emas. Shunga qaramay, katta sonlarni ko’paytuvchilarga ajratish muammosi ko’pchilikni qiziqtiradi. Internetda katta sonlarni, ayniqsa $k^n \pm 1$ maxsus ko’rinishdagi sonlarni ko’paytuvchilarga ajratish bo’yicha umumiy sa’y-harakatlar mavjud, bu yerda $k$ kichik musbat butun son va $n$ katta musbat butun son (bunday sonlar *Kanningem sonlari* deb ataladi). Istalgan vaqtda, ko’paytuvchilarga ajratilishini kutayotgan bu turdagi “Eng ko’p qidirilayotgan o’nta” katta sonlar ro’yxati mavjud bo’ladi.

**SHARL-JAN DE LA VALLE-PUSSEN (1866 – 1962)**

Geologiya professori o’g’li bo’lgan De la Valle-Pussen Belgiyaning Luven (Louvain) shahrida tug’ilgan. U Monsdagi Iyezuitlar kollejiga o’qishga kirdi va dastlab falsafani o’rgandi, so’ngra muhandislikka o’tdi. O’qishni tugatgach, u muhandislik o’rniga o’zini matematikaga bag’ishladi. Uning matematikaga qo’shgan eng muhim hissasi tub sonlar haqidagi teoremani isbotlashi bo’ldi. U, shuningdek, arifmetik progressiyalarda tub sonlarning taqsimlanishi bo’yicha natijalarni o’rnatdi va xatolik baholarini kiritish uchun tub sonlar haqidagi teoremani takomillashtirdi. De la Valle-Pussen differensial tenglamalar, matematik analiz va yaqinlashish nazariyasiga muhim hissa qo’shdi. U, shuningdek, yigirmanchi asrning birinchi yarmida matematik tafakkurga katta ta’sir ko’rsatgan *Cours d’analyse* (Matematik analiz kursi) darsligini yozgan.

**JAK ADAMAR (1865 – 1963)**

Otasi lotin tili o’qituvchisi va onasi taniqli pianino o’qituvchisi bo’lgan Adamar Fransiyaning Versal (Versailles) shahrida tug’ilgan. Kollejni tugatgach, u Parijdagi o’rta maktabda dars berdi. 1892-yilda Ph.D. ilmiy darajasini olgandan so’ng, Bordo fanlar fakultetida (Faculté des Sciences of Bordeaux) ma’ruzachi bo’ldi. Keyinchalik u Sorbonna, Kollej de Frans (Collège de France), Ekole Politexnika (École Polytechnique) va Ekole Sentral des Arts et Manufactures (École Centrale des Arts et Manufactures) fakultetlarida ishladi. Adamar kompleks analiz, funksional analiz va matematik fizikaga katta hissa qo’shdi. U fransuz maktablarida qo’llanilgan elementar matematika haqida ko’plab maqolalar va keng qo’llaniladigan elementar geometriya kitobini yozgan innovatsion o’qituvchi sifatida tan olingan.

**TUB SONLAR VA ARIFMETIK PROGRESSIYALAR** Har bir toq butun son $4k + 1$ yoki $4k + 3$ ($k = 1, 2, \dots$) arifmetik progressiyalardan birida yotadi. Cheksiz ko’p tub sonlar mavjudligini bilganimiz uchun, biz ushbu ikkala arifmetik progressiyada ham cheksiz ko’p tub sonlar bormi deb so’rashimiz mumkin. 5, 13, 17, 29, 37, 41, $\dots$ tub sonlar $4k + 1$ arifmetik progressiyada yotadi; 3, 7, 11, 19, 23, 31, 43, $\dots$ tub sonlar esa $4k + 3$ arifmetik progressiyada yotadi. Dalillarga qarash shuni ko’rsatadiki, ikkala progressiyada ham cheksiz ko’p tub sonlar bo’lishi mumkin. Xo’sh, hech bir 1 dan katta butun son $a$ va $b$ larning ikkalasini ham bo’lmaydigan, $ak + b$ ($k = 1, 2, \dots$) ko’rinishidagi boshqa arifmetik progressiyalar haqida nima deyish mumkin? Ularda cheksiz ko’p tub sonlar mavjudmi? Bu savolga nemis matematigi G. Lejeune Dirichlet (G. Lejeune Dirixle) javob berdi, u bunday arifmetik progressiyalarning har birida cheksiz ko’p tub sonlar mavjudligini isbotladi. Uning isboti va keyinchalik topilgan barcha isbotlar ushbu kurs doirasidan tashqaridadir. Biroq, ushbu kursda o’rganilgan g’oyalardan foydalanib Dirixle teoremasining maxsus holatlarini isbotlash mumkin. Masalan, 54 va 55-mashqlarda $k$ musbat butun son bo’lganda $3k + 2$ va $4k + 3$ arifmetik progressiyalarida cheksiz ko’p tub sonlar mavjudligini isbotlash so’raladi. (Ushbu mashqlarning har biri uchun ko’rsatma isbot uchun kerak bo’ladigan asosiy g’oyani taqdim etadi.)

Biz $a$ va $b$ lar 1 dan katta umumiy bo’luvchiga ega bo’lmagan har bir $ak + b$ ($k = 1, 2, \dots$) arifmetik progressiyada cheksiz ko’p tub sonlar mavjudligini tushuntirdik. Ammo faqat tub sonlardan iborat bo’lgan uzun arifmetik progressiyalar mavjudmi? Masalan, ba’zi izlanishlar shuni ko’rsatadiki, 5, 11, 17, 23, 29 beshta tub sondan iborat arifmetik progressiyadir va 199, 409, 619, 829, 1039, 1249, 1459, 1669, 1879, 2089 esa o’nta tub sondan iborat arifmetik progressiyadir. 1930-yillarda afsonaviy va sermahsul matematik Paul Erdős (Pol Erdyosh) ikkidan katta bo’lgan har bir musbat butun $n$ soni uchun butunlay tub sonlardan iborat $n$ uzunlikdagi arifmetik progressiya mavjud deb faraz qildi. 2006-yilda Ben Green (Ben Grin) va Terence Tao (Terens Tao) ushbu farazni isbotlashga muvaffaq bo’lishdi. Matematik mo’jiza deb hisoblanadigan ularning isboti matematikaning bir nechta ilg’or sohalaridagi kuchli g’oyalarni o’zida mujassam etgan nokonstruktiv isbotdir.

### 12.2.5 Tub sonlar haqidagi farazlar va ochiq muammolar <a id="M12-L-12.2.5"></a>

Sonlar nazariyasi farazlarni shakllantirish oson bo’lgan, ammo ularning ba’zilarini isbotlash qiyin bo’lgan va boshqalari ko’p yillar davomida ochiq muammo bo’lib qolgan fan sifatida tanilgan. Biz sonlar nazariyasidagi ba’zi farazlarni tavsiflaymiz va ularning holatini 6–9 misollarda muhokama qilamiz.

<a id="M12-L-EX-12.2-06"></a>
**MISOL 6**

Barcha musbat butun $n$ sonlari uchun $f(n)$ tub son bo’ladigan $f(n)$ funksiyaga ega bo’lish foydali bo’lar edi. Agar bizda bunday funksiya bo’lganida edi, biz kriptografiya va boshqa ilovalarda foydalanish uchun katta tub sonlarni topishimiz mumkin edi. Bunday funksiyani izlashda biz ba’zi matematiklar bir necha yuz yillar oldin qilganidek, turli xil ko’phadli funksiyalarni tekshirib ko’rishimiz mumkin. Ko’p hisob-kitoblardan so’ng biz duch kelishimiz mumkin $f(n) = n^2 - n + 41$ ko’phad. Ushbu ko’phad shunday qiziqarli xossaga egaki, 40 dan oshmaydigan barcha musbat butun $n$ sonlari uchun $f(n)$ tub son bo’ladi. [Bizda $f(1) = 41, f(2) = 43, f(3) = 47, f(4) = 53$ va hokazo.] Bu bizni barcha musbat butun $n$ sonlari uchun $f(n)$ tub son degan farazga olib kelishi mumkin. Biz bu farazni hal qila olamizmi?

**TERENS TAO (1975-yilda tug’ilgan)**

Tao Avstraliyada tug’ilgan. Uning otasi pediatr, onasi esa Gonkongdagi o’rta maktabda matematika o’qituvchisi bo’lgan. Tao vunderkind (yosh daho) edi, ikki yoshida o’z-o’ziga arifmetikani o’rgatgan. 10 yoshida u Xalqaro Matematika Olimpiadasida (XMO) eng yosh ishtirokchiga aylandi; 13 yoshida u XMO oltin medalini qo’lga kiritdi. Tao 17 yoshida bakalavr va magistr darajalarini oldi hamda Prinstonda aspiranturada o’qishni boshlab, uch yil ichida Ph.D. darajasini oldi. 1996-yilda u UCLA fakultet a’zosi bo’ldi va u yerda hanuzgacha ishlashda davom etmoqda.

Tao o’ta ko’p qirrali; u turli sohalardagi, jumladan garmonik analiz, xususiy hosilali differensial tenglamalar, sonlar nazariyasi va kombinatorika sohasidagi masalalar ustida ishlashdan zavqlanadi. Uning turli masalalar bo’yicha siljishlarni muhokama qiladigan blogini o’qib, uning ishini kuzatib borishingiz mumkin. Uning eng mashhur natijasi bu tub sonlarning ixtiyoriy uzunlikdagi arifmetik progressiyalari mavjudligini aytuvchi Grin-Tao teoremasidir. Tao matematikaning tatbiqiy sohalariga ham muhim hissa qo’shdi, masalan, eng kam axborot yordamida raqamli tasvirlarni qayta tiklash usulini ishlab chiqdi.

Tao matematiklar orasida ajoyib obro’ga ega; u matematikadagi tadqiqotchilar uchun o’ziga xos Mr. Fix-It (hamma narsani tuzatuvchi usta) ga aylangan. O’zi ham yosh daho bo’lgan mashhur matematik Charlz Fefferman shunday degan: “agar siz biror masalada to’xtab qolsangiz, bitta chiqish yo’li bu Terens Taoni qiziqtirishdir.” Tao o’zining tadqiqot ishlari va ko’plab matematik masalalarni juda batafsil tasvirlaydigan mashhur blogni yuritadi. 2006-yilda Tao 40 yoshgacha bo’lgan matematiklar uchun eng nufuzli mukofot bo’lgan Filds medali (Fields Medal) bilan taqdirlandi. U, shuningdek, 2006-yilda MakArtur stipendiyasi (MacArthur Fellowship) bilan taqdirlangan va 2008-yilda u erta karerasidagi olimlarning tadqiqot ishlarini qo’llab-quvvatlash uchun 500,000 dollar pul mukofoti bilan birga keladigan Allan T. Voterman (Allan T. Waterman) mukofotiga sazovor bo’lgan. Taoning rafiqasi Laura Jet Propulsion laboratoriyasida (Jet Propulsion Laboratory) muhandis.

***Yechim:*** Ehtimol, ajablanarli emasdir, bu faraz noto’g’ri bo’lib chiqadi; $f(n)$ murakkab bo’ladigan musbat butun $n$ sonini topish uchun uzoqqa qarashimiz shart emas, chunki $f(41) = 41^2 - 41 + 41 = 41^2$. Barcha $1 \le n \le 40$ bo’lgan musbat butun $n$ sonlari uchun $f(n) = n^2 - n + 41$ tub bo’lganligi sababli, biz *barcha* musbat butun $n$ sonlari uchun $f(n)$ tub bo’ladigan xossaga ega boshqa ko’phad topishga urinib ko’rishimiz mumkin. Biroq, bunday ko’phad yo’q. Shuni ko’rsatish mumkinki, butun koeffitsiyentli har bir $f(n)$ ko’phad uchun, $f(y)$ murakkab bo’ladigan musbat butun $y$ soni mavjud. $\blacktriangleleft$

---

Tub sonlar haqidagi ko’plab mashhur muammolar hali ham aqlli insonlar tomonidan yakuniy yechimini kutmoqda. Biz 7–9 misollarda ushbu ochiq muammolarning eng tushunarli va ma’lum bo’lgan ba’zilarini tasvirlaymiz. Sonlar nazariyasi eng murakkab usullardan tashqari barcha hujumlarga dosh beradigan yoki oddiygina hech qanday hujumga berilmaydigan, tushunishga oson farazlarning boyligi bilan mashhur. Biz bu farazlarni shuni ko’rsatish uchun keltiramizki, nisbatan sodda bo’lib tuyulgan ko’plab savollar hatto yigirma birinchi asrda ham hal qilinmaganicha qolmoqda.

<a id="M12-L-EX-12.2-07"></a>
**MISOL 7**

**Goldbax farazi** 1742-yilda Kristian Goldbax Leonard Eylerga yozgan maktubida har bir toq butun son $n, n > 5$, uchta tub sonning yig’indisi degan farazni ilgari surdi. Eyler bu faraz har bir juft butun son $n, n > 2$, ikkita tub sonning yig’indisidir, degan farazga ekvivalent ekanligini javob qildi. Har bir juft butun son $n, n > 2$, ikkita tub sonning yig’indisidir, degan faraz endi **Goldbax farazi** deb ataladi. Biz bu farazni kichik juft sonlar uchun tekshirishimiz mumkin. Masalan, $4 = 2 + 2, 6 = 3 + 3, 8 = 5 + 3, 10 = 7 + 3, 12 = 7 + 5$ va hokazo.

Goldbax farazi kompyuterlar paydo bo’lishidan oldin milliongacha bo’lgan sonlar uchun qo’lda hisoblashlar orqali tasdiqlangan. Kompyuterlar yordamida uni o’ta katta sonlar uchun tekshirish mumkin. 2018-yil boshidagi holatga ko’ra, faraz $4 \cdot 10^{18}$ gacha bo’lgan barcha musbat juft butun sonlar uchun tekshirilgan.

Goldbax farazining hech qanday isboti topilmagan bo’lsa-da, ko’pchilik matematiklar uning to’g’ri ekanligiga ishonishadi. Analitik sonlar nazariyasining ushbu kurs doirasidan ancha chetga chiqadigan murakkab usullaridan foydalangan holda, Goldbax farazidan kuchsizroq bo’lgan natijalarni o’rnatuvchi bir nechta teoremalar isbotlangan. Bular orasida 2 dan katta bo’lgan har qanday juft butun son ko’pi bilan oltita tub sonning yig’indisiga tengligi (1995-yilda O. Ramare tomonidan isbotlangan) va har bir yetarlicha katta musbat butun son bitta tub son hamda yo tub, yoki ikkita tub sonning ko’paytmasiga teng bo’lgan sonning yig’indisi ekanligi (1966-yilda J. R. Chen tomonidan isbotlangan) haqidagi natijalar bor. Ehtimol, Goldbax farazi unchalik uzoq bo’lmagan kelajakda hal qilinar. $\blacktriangleleft$

---

<a id="M12-L-EX-12.2-08"></a>
**MISOL 8**

Ma’lum bir maxsus shakldagi cheksiz ko’p tub sonlar mavjudligini ta’kidlaydigan ko’plab farazlar mavjud. Bunday farazlardan biri shuki, $n$ musbat butun son bo’lganda, $n^2 + 1$ ko’rinishidagi cheksiz ko’p tub sonlar mavjud. Masalan, $5 = 2^2 + 1, 17 = 4^2 + 1, 37 = 6^2 + 1$ va hokazo. Hozirda ma’lum bo’lgan eng yaxshi natija shuki, shunday cheksiz ko’p musbat butun $n$ sonlari mavjudki, $n^2 + 1$ yo tub son, yoki ko’pi bilan ikkita tub sonning ko’paytmasiga teng bo’ladi (1973-yilda Xenrik Ivanes (Henryk Iwaniec) tomonidan ushbu kurs doirasidan tashqarida bo’lgan analitik sonlar nazariyasining ilg’or usullaridan foydalanib isbotlangan). $\blacktriangleleft$

---

<a id="M12-L-EX-12.2-09"></a>
**MISOL 9**

**Egizak tub sonlar farazi** **Egizak tub sonlar** — bu bir-biridan 2 ga farq qiladigan tub sonlar juftliklari, masalan, 3 va 5, 5 va 7, 11 va 13, 17 va 19 hamda 4967 va 4969. Egizak tub sonlar farazi ta’kidlaydiki, cheksiz ko’p egizak tub sonlar mavjud. Egizak tub sonlarga oid isbotlangan eng kuchli natija shuki, $p$ va $p + 2$ ko’rinishidagi cheksiz ko’p juftliklar mavjud, bu yerda $p$ tub son va $p + 2$ tub son yoki ikkita tub sonning ko’paytmasidir (1966-yilda J. R. Chen tomonidan isbotlangan).

Egizak tub sonlar bo’yicha jahon rekordi 2018-yil boshidagi holatga ko’ra, $388\,342$ ta o’nlik raqamdan iborat bo’lgan $2\,996\,863\,034\,895 \cdot 2^{1\,290\,000} \pm 1$ sonlaridan iborat.

$P(n)$ orasi aynan $n$ ga farq qiluvchi cheksiz ko’p tub sonlar juftliklari mavjudligi haqidagi tasdiq bo’lsin. Egizak tub sonlar farazi $P(2)$ ning to’g’riligi haqidagi tasdiqdir. Egizak tub sonlar farazi ustida ishlayotgan matematiklar *chegaralangan oraliq farazi* deb nomlanuvchi kuchsizroq farazni ishlab chiqdilar, unga ko’ra $P(N)$ to’g’ri bo’ladigan $N$ butun soni mavjud. 2013-yilda Nyu-Xempshir universitetining (University of New Hampshire) 50 yoshli professori, 2001-yildan beri birorta ham maqola nashr etmagan Yitang Chjan (Yitang Zhang) chegaralangan oraliq farazini isbotlaganida matematiklar jamoasi hayratda qoldi. Xususan, u $P(N)$ to’g’ri bo’ladigan $N < 70\,000\,000$ butun son mavjudligini ko’rsatdi. Terens Tao (Terrance Tao) kabi matematiklardan iborat jamoa $P(N)$ to’g’ri bo’ladigan $N \le 246$ butun son mavjudligini ko’rsatish orqali Chjan chegarasini pasaytirdi. Bundan tashqari, ular agar ma’lum bir faraz to’g’ri bo’lsa, $N \le 6$ ekanligini ko’rsatish mumkinligini va bu Chjan tomonidan kiritilgan usullar yordamida isbotlanishi mumkin bo’lgan eng yaxshi taqribiy baho ekanligini ko’rsatdilar. $\blacktriangleleft$

---

**KRISTIAN GOLDBAX (1690 – 1764)**

Kristian Goldbax Prussiyaning o’zining mashhur ko’prik muammosi bilan tanilgan (u graflar nazariyasida o’rganiladi) Kyonigsberg shahrida tug’ilgan. U 1725-yilda Sankt-Peterburgdagi Akademiyada matematika professori bo’ldi. 1728-yilda Goldbax podshohning o’g’liga ustozlik qilish uchun Moskvaga bordi. U siyosat olamiga 1742-yilda Rossiya Tashqi ishlar vazirligi xodimi bo’lganida kirib keldi. Goldbax asosan Eyler va Bernulli kabi taniqli matematiklar bilan yozishmalari, sonlar nazariyasidagi qiziqarli farazlari hamda matematik analizga qo’shgan bir nechta hissalari bilan mashhur.

### 12.2.6 Eng katta umumiy bo’luvchilar va eng kichik umumiy karralilar <a id="M12-L-12.2.6"></a>

Ikkita butun sonning ikkalasini ham bo’ladigan eng katta butun son ushbu butun sonlarning **eng katta umumiy bo’luvchisi** deyiladi.

<a id="M12-L-DEF-02"></a>
> **Ta'rif 2.**
>
> $a$ va $b$ butun sonlar bo’lsin, va ularning ikkalasi bir vaqtda nol bo’lmasin. $d \mid a$ va $d \mid b$ bo’ladigan eng katta butun $d$ soni $a$ va $b$ ning *eng katta umumiy bo’luvchisi* deyiladi. $a$ va $b$ ning eng katta umumiy bo’luvchisi $\gcd(a, b)$ orqali belgilanadi.
>


Ikkalasi ham nol bo’lmagan ikkita butun sonning eng katta umumiy bo’luvchisi mavjud, chunki bu butun sonlarning umumiy bo’luvchilari to’plami bo’sh emas va cheklidir. Ikkita butun sonning eng katta umumiy bo’luvchisini topish usullaridan biri har ikkala butun sonning barcha musbat umumiy bo’luvchilarini topish va so’ngra eng katta bo’luvchini olishdir. Bu 10 va 11-misollarda bajarilgan. Keyinroq eng katta umumiy bo’luvchilarni topishning samaraliroq usuli beriladi.

<a id="M12-L-EX-12.2-10"></a>
**MISOL 10**

24 va 36 ning eng katta umumiy bo’luvchisi nimaga teng?

***Yechim:*** 24 va 36 ning musbat umumiy bo’luvchilari 1, 2, 3, 4, 6 va 12 dir. Demak, $\gcd(24, 36) = 12$. $\blacktriangleleft$

---

**YITANG CHJAN (1955-yilda tug’ilgan)**

Yitang Chjan 1955-yilda Xitoyning Shanxay shahrida tug’ilgan. O’n yoshida u mashhur farazlar, jumladan Fermaning buyuk teoremasi va Goldbax farazi haqida bilib oldi. Madaniy inqilob davrida u maktabga borish o’rniga o’n yil dalalarda ishladi. Biroq, bu davr tugagach, u Pekin universitetiga (Peking University) o’qishga kirdi va mos ravishda 1982 va 1984-yillarda bakalavr hamda magistr darajalarini oldi. U Amerika Qo’shma Shtatlariga ko’chib o’tib, Purdyu universitetiga (Purdue University) o’qishga kirdi va 1991-yilda o’zining Ph.D. dissertatsiyasi ustidagi ishini yakunladi.

Ph.D. darajasini olgandan so’ng, Chjan yomon mehnat bozori va ilmiy rahbari bilan kelishmovchiliklar sababli akademik lavozim topa olmadi. Buning o’rniga u buxgalteriya ishlari bilan shug’ullandi va Nyu-Yorkning Kuins shahridagi restoranga ovqat yetkazib berdi; keyinchalik u Kentukkida do’stiga tegishli Subway restoranlarida ishladi. U hatto ish qidirayotgan paytida o’z mashinasida yashagan, ammo oxir-oqibat Nyu-Xempshir universitetida o’qituvchi sifatida akademik ishga joylashishga muvaffaq bo’lgan. U bu lavozimda 1999-yildan 2014-yil boshigacha ishladi. 2009-yildan 2013-yilgacha u chegaralangan oraliq farazi ustida haftasiga yetti kun, kuniga o’n soat atrofida shug’ullandi va nihoyat o’zining muhim kashfiyotini amalga oshirdi. Uning muvaffaqiyati Nyu-Xempshir universitetini uni to’liq professorlikka ko’tarishiga olib keldi. Biroq, 2015-yilda u Santa-Barbaradagi Kaliforniya universitetida (University of California, Santa Barbara) to’liq professorlik taklifini qabul qildi. Chjan 2014-yilda Daho mukofoti (Genius Award) sifatida ham tanilgan MakArtur stipendiyasi (MacArthur Fellowship) bilan taqdirlangan.

<a id="M12-L-EX-12.2-11"></a>
**MISOL 11**

17 va 22 ning eng katta umumiy bo’luvchisi nimaga teng?

***Yechim:*** 17 va 22 butun sonlari 1 dan boshqa musbat umumiy bo’luvchiga ega emas, shuning uchun $\gcd(17, 22) = 1$. $\blacktriangleleft$

---

Ikkita butun son 1 dan boshqa umumiy musbat bo’luvchiga ega emasligini aniqlashtirish ko’pincha muhim bo’lganligi sababli, bizda 3-ta’rif mavjud.

<a id="M12-L-DEF-03"></a>
> **Ta'rif 3.**
>
> Agar $a$ va $b$ butun sonlarining eng katta umumiy bo’luvchisi 1 ga teng bo’lsa, ular *o’zaro tub* deyiladi.
>


<a id="M12-L-EX-12.2-12"></a>
**MISOL 12**

11-misoldan kelib chiqadiki, 17 va 22 butun sonlari o’zaro tub, chunki $\gcd(17, 22) = 1$. $\blacktriangleleft$

---

Biz ko’pincha butun sonlar to’plamidagi hech qanday ikkita butun son 1 dan katta umumiy musbat bo’luvchiga ega emasligini ta’kidlashimiz kerak bo’lgani uchun, 4-ta’rifni kiritamiz.

<a id="M12-L-DEF-04"></a>
> **Ta'rif 4.**
>
> Agar qachonki $1 \le i < j \le n$ bo’lganda $\gcd(a_i, a_j) = 1$ bo’lsa, $a_1, a_2, \dots, a_n$ butun sonlar *juft-jufti bilan o’zaro tub* deyiladi.
>


<a id="M12-L-EX-12.2-13"></a>
**MISOL 13**

10, 17 va 21 butun sonlari juft-jufti bilan o’zaro tub ekanligini, hamda 10, 19 va 24 butun sonlari juft-jufti bilan o’zaro tub ekanligini aniqlang.

***Yechim:*** $\gcd(10, 17) = 1$, $\gcd(10, 21) = 1$ va $\gcd(17, 21) = 1$ bo’lganligi sababli, biz 10, 17 va 21 juft-jufti bilan o’zaro tub degan xulosaga kelamiz.

$\gcd(10, 24) = 2 > 1$ bo’lganligi sababli, 10, 19 va 24 juft-jufti bilan o’zaro tub emasligini ko’ramiz. $\blacktriangleleft$

---

Ikkita musbat butun sonning eng katta umumiy bo’luvchisini topishning yana bir usuli ushbu butun sonlarning tub ko’paytuvchilarga ajralishlaridan foydalanishdir. Faraz qilaylik, musbat butun $a$ va $b$ sonlarining tub ko’paytuvchilarga ajralishlari quyidagicha: $$a = p_1^{a_1} p_2^{a_2} \dots p_n^{a_n}, \quad b = p_1^{b_1} p_2^{b_2} \dots p_n^{b_n},$$ bu yerda har bir daraja ko’rsatkichi manfiy bo’lmagan butun son bo’lib, $a$ yoki $b$ ning tub ko’paytuvchilarga ajralishida uchraydigan barcha tub sonlar, zarur bo’lsa nol daraja ko’rsatkichlari bilan, ikkala ajralishga ham kiritilgan. U holda $\gcd(a, b)$ quyidagicha beriladi: $$\gcd(a, b) = p_1^{\min(a_1, b_1)} p_2^{\min(a_2, b_2)} \dots p_n^{\min(a_n, b_n)},$$ bu yerda $\min(x, y)$ ikkita $x$ va $y$ sonlarining eng kichigini ifodalaydi. $\gcd(a, b)$ uchun ushbu formula to’g’ri ekanligini ko’rsatish uchun, o’ng tomondagi butun son $a$ ni ham, $b$ ni ham bo’lishini va undan kattaroq hech qanday butun son bunday qila olmasligini ko’rsatishimiz kerak. Bu butun son haqiqatan ham $a$ va $b$ larning ikkalasini bo’ladi, chunki ajralishdagi har bir tub sonning darajasi ushbu tub sonning $a$ yoki $b$ ning ajralishidagi darajasidan oshmaydi. Bundan tashqari, bundan kattaroq hech qanday butun son $a$ va $b$ ni bo’lolmaydi, chunki ushbu ajralishdagi tub sonlarning daraja ko’rsatkichlarini oshirib bo’lmaydi va boshqa hech qanday tub sonlarni kiritib bo’lmaydi.

<a id="M12-L-EX-12.2-14"></a>
**MISOL 14**

120 va 500 ning tub ko’paytuvchilarga ajralishlari $120 = 2^3 \cdot 3 \cdot 5$ va $500 = 2^2 \cdot 5^3$ bo’lganligi sababli, eng katta umumiy bo’luvchi $$\gcd(120, 500) = 2^{\min(3, 2)} 3^{\min(1, 0)} 5^{\min(1, 3)} = 2^2 3^0 5^1 = 20. \eqno{\blacktriangleleft}$$

---

Tub ko’paytuvchilarga ajratishdan ikkita butun sonning **eng kichik umumiy karralisi**ni topish uchun ham foydalanish mumkin.

<a id="M12-L-DEF-05"></a>
> **Ta'rif 5.**
>
> Musbat butun $a$ va $b$ sonlarining *eng kichik umumiy karralisi* deb $a$ va $b$ larning ikkalasiga ham bo’linadigan eng kichik musbat butun songa aytiladi. $a$ va $b$ ning eng kichik umumiy karralisi $\text{lcm}(a, b)$ orqali belgilanadi.
>


Eng kichik umumiy karrali mavjud, chunki $a$ va $b$ larning ikkalasiga ham bo’linadigan butun sonlar to’plami bo’sh emas (masalan, $ab$ ushbu to’plamga tegishli) va musbat butun sonlarning har bir bo’sh bo’lmagan to’plami eng kichik elementga ega (to’la tartiblanganlik xossasiga ko’ra). Faraz qilaylik, $a$ va $b$ ning tub ko’paytuvchilarga ajralishlari avvalgidek bo’lsin. U holda $a$ va $b$ ning eng kichik umumiy karralisi quyidagicha beriladi: $$\text{lcm}(a, b) = p_1^{\max(a_1, b_1)} p_2^{\max(a_2, b_2)} \dots p_n^{\max(a_n, b_n)},$$ bu yerda $\max(x, y)$ ikkita $x$ va $y$ sonlarining eng kattasini ifodalaydi. Ushbu formula o’rinlidir, chunki $a$ va $b$ ning umumiy karralisi o’zining tub ko’paytuvchilarga ajralishida kamida $\max(a_i, b_i)$ ta $p_i$ ko’paytuvchiga ega bo’ladi va eng kichik umumiy karralida $a$ va $b$ dagidan boshqa hech qanday tub ko’paytuvchilar bo’lmaydi.

<a id="M12-L-EX-12.2-15"></a>
**MISOL 15**

$2^3 3^5 7^2$ va $2^4 3^3$ ning eng kichik umumiy karralisi nimaga teng?

***Yechim:*** Bizda $$\text{lcm}(2^3 3^5 7^2, 2^4 3^3) = 2^{\max(3, 4)} 3^{\max(5, 3)} 7^{\max(2, 0)} = 2^4 3^5 7^2. \eqno{\blacktriangleleft}$$

---

5-teorema ikkita butun sonning eng katta umumiy bo’luvchisi va eng kichik umumiy karralisi o’rtasidagi munosabatni beradi. Uni ushbu miqdorlar uchun keltirib chiqargan formulalarimizdan foydalanib isbotlash mumkin. Ushbu teoremaning isboti 31-mashq sifatida qoldirilgan.

**5-TEOREMA** $a$ va $b$ musbat butun sonlar bo’lsin. U holda $$ab = \gcd(a, b) \cdot \text{lcm}(a, b).$$

### 12.2.7 Yevklid algoritmi <a id="M12-L-12.2.7"></a>

Ushbu butun sonlarning tub ko’paytuvchilarga ajralishlaridan bevosita ikkita butun sonning eng katta umumiy bo’luvchisini hisoblash samarasizdir. Buning sababi, tub ko’paytuvchilarga ajratishni topish ko’p vaqt talab etadi. Biz eng katta umumiy bo’luvchini topishning samaraliroq usulini keltiramiz, u **Yevklid algoritmi** deb ataladi. Bu algoritm qadim zamonlardan beri ma’lum. U o’zining *Negizlar* kitobiga ushbu algoritm tavsifini kiritgan qadimgi yunon matematigi Yevklid sharafiga nomlangan.

Yevklid algoritmini tavsiflashdan oldin, biz undan $\gcd(91, 287)$ ni topishda qanday foydalanishni ko’rsatamiz. Birinchidan, ikkita butun sonning kattasi 287 ni kichigi 91 ga bo’lib quyidagini olamiz $$287 = 91 \cdot 3 + 14.$$

91 va 287 ning har qanday bo’luvchisi $287 - 91 \cdot 3 = 14$ ning ham bo’luvchisi bo’lishi kerak. Shuningdek, 91 va 14 ning har qanday bo’luvchisi $287 = 91 \cdot 3 + 14$ ning ham bo’luvchisi bo’lishi kerak. Demak, 91 va 287 ning eng katta umumiy bo’luvchisi 91 va 14 ning eng katta umumiy bo’luvchisi bilan bir xil. Bu shuni anglatadiki, $\gcd(91, 287)$ ni topish masalasi $\gcd(91, 14)$ ni topish masalasiga keltirildi.

Keyin, 91 ni 14 ga bo’lib quyidagini olamiz $$91 = 14 \cdot 6 + 7.$$

91 va 14 ning har qanday umumiy bo’luvchisi $91 - 14 \cdot 6 = 7$ ni ham bo’lganligi va 14 hamda 7 ning har qanday umumiy bo’luvchisi 91 ni bo’lganligi sababli, bundan $\gcd(91, 14) = \gcd(14, 7)$ ekanligi kelib chiqadi.

14 ni 7 ga bo’lish bilan davom ettirib, quyidagini olamiz $$14 = 7 \cdot 2.$$

7 soni 14 ni bo’lganligi sababli, bundan $\gcd(14, 7) = 7$ kelib chiqadi. Bundan tashqari, $\gcd(287, 91) = \gcd(91, 14) = \gcd(14, 7) = 7$ bo’lganligi sababli, dastlabki masala hal qilindi.

Endi biz Yevklid algoritmi umumiy holatda qanday ishlashini tavsiflaymiz. Biz ikkita musbat butun sonning eng katta umumiy bo’luvchisini topish masalasini butun sonlardan biri nolga teng bo’lgunicha kichikroq butun sonlar ishtirokidagi xuddi shunday masalaga keltirish uchun ketma-ket bo’lishlardan foydalanamiz.

Yevklid algoritmi eng katta umumiy bo’luvchilar va bo’lish algoritmi haqidagi quyidagi natijaga asoslanadi.

**1-LEMMA** $a = bq + r$ bo’lsin, bu yerda $a, b, q$ va $r$ butun sonlar. U holda $\gcd(a, b) = \gcd(b, r)$.

*Isbot:* Agar biz $a$ va $b$ ning umumiy bo’luvchilari $b$ va $r$ ning umumiy bo’luvchilari bilan bir xil ekanligini ko’rsata olsak, u holda biz $\gcd(a, b) = \gcd(b, r)$ ekanligini ko’rsatgan bo’lamiz, chunki ikkala juftlik ham bir xil *eng katta* umumiy bo’luvchiga ega bo’lishi kerak.

Demak, $d$ soni $a$ va $b$ ning ikkalasini ham bo’ladi deb faraz qilaylik. U holda $d$ soni $a - bq = r$ ni ham bo’lishi kelib chiqadi (11-mavzudagi 1-teoremaga ko’ra). Demak, $a$ va $b$ ning har qanday umumiy bo’luvchisi $b$ va $r$ ning ham umumiy bo’luvchisi hisoblanadi.

Xuddi shunday, $d$ soni $b$ va $r$ ning ikkalasini ham bo’ladi deb faraz qilaylik. U holda $d$ soni $bq + r = a$ ni ham bo’ladi. Demak, $b$ va $r$ ning har qanday umumiy bo’luvchisi $a$ va $b$ ning ham umumiy bo’luvchisi hisoblanadi.

Natijada, $\gcd(a, b) = \gcd(b, r)$. $\blacktriangleleft$

**YEVKLID (mil. avv. 325 – mil. avv. 265)**

Yevklid qadim zamonlardan to hozirgi kungacha 1000 dan ortiq turli xil nashrlarda chop etilgan, tarixdagi eng muvaffaqiyatli matematika kitobi bo’lmish *Negizlar* muallifi bo’lgan. Yevklidning hayoti haqida deyarli hech narsa ma’lum emas, faqat u Misrning Iskandariya shahridagi mashhur akademiyada dars bergani ma’lum. Ko’rinishidan, Yevklid matematikaning amaliy ilovalariga urg’u bermagan. Bir talaba geometriyani o’rganish orqali nima foyda topishini so’raganda, Yevklid bilishning o’zi uchun ham bilim izlash kerakligini tushuntirgan va xizmatkoriga talabaga chaqa berishni buyurgan, “chunki u o’rgangan narsasidan foyda ko’rishi kerak.”

Faraz qilaylik, $a$ va $b$ lar $a \ge b$ shartni qanoatlantiruvchi musbat butun sonlar bo’lsin. $r_0 = a$ va $r_1 = b$ deb olaylik. Bo’lish algoritmini ketma-ket qo’llaganimizda, quyidagilarni olamiz: $$\begin{aligned}
r_0 &= r_1 q_1 + r_2 \qquad 0 \le r_2 < r_1, \\
r_1 &= r_2 q_2 + r_3 \qquad 0 \le r_3 < r_2, \\
&\cdot \\
&\cdot \\
&\cdot \\
r_{n-2} &= r_{n-1} q_{n-1} + r_n \qquad 0 \le r_n < r_{n-1}, \\
r_{n-1} &= r_n q_n.
\end{aligned}$$

Oxir-oqibat ushbu ketma-ket bo’lishlar ketma-ketligida nol qoldiq paydo bo’ladi, chunki $a = r_0 > r_1 > r_2 > \dots \ge 0$ qoldiqlar ketma-ketligi $a$ tadan ortiq hadni o’z ichiga ololmaydi. Bundan tashqari, 1-lemmadan quyidagi kelib chiqadi: $$\begin{aligned}
\gcd(a, b) &= \gcd(r_0, r_1) = \gcd(r_1, r_2) = \dots = \gcd(r_{n-2}, r_{n-1}) \\
&= \gcd(r_{n-1}, r_n) = \gcd(r_n, 0) = r_n.
\end{aligned}$$

Demak, eng katta umumiy bo’luvchi bo’lishlar ketma-ketligidagi oxirgi noldan farqli qoldiq hisoblanadi.

<a id="M12-L-EX-12.2-16"></a>
**MISOL 16**

Yevklid algoritmidan foydalanib 414 va 662 ning eng katta umumiy bo’luvchisini toping.

***Yechim:*** Bo’lish algoritmidan ketma-ket foydalanish quyidagini beradi: $$\begin{aligned}
662 &= 414 \cdot 1 + 248 \\
414 &= 248 \cdot 1 + 166 \\
248 &= 166 \cdot 1 + 82 \\
166 &= 82 \cdot 2 + 2 \\
82 &= 2 \cdot 41.
\end{aligned}$$

Demak, $\gcd(414, 662) = 2$, chunki 2 oxirgi noldan farqli qoldiqdir.  
Biz ushbu qadamlarni jadval ko’rinishida umumlashtirishimiz mumkin.

| $j$ | $r_j$ | $r_{j+1}$ | $q_{j+1}$ | $r_{j+2}$ |
|:---:|------:|----------:|----------:|----------:|
|  0  |   662 |       414 |         1 |       248 |
|  1  |   414 |       248 |         1 |       166 |
|  2  |   248 |       166 |         1 |        82 |
|  3  |   166 |        82 |         2 |         2 |
|  4  |    82 |         2 |        41 |         0 |

$\blacktriangleleft$

---

Yevklid algoritmi psevdokodda 1-algoritmda ifodalangan.

**1-ALGORITM** **Yevklid algoritmi.**  

------------------------------------------------------------------------

**procedure** *gcd*($a, b$: musbat butun sonlar)  
$x := a$  
$y := b$  
**while** $y \neq 0$  
$r := x \textbf{ mod } y$  
$x := y$  
$y := r$  
**return** $x$ {$\gcd(a, b)$ bu $x$ ga teng}

1-Algoritmda $x$ va $y$ ning boshlang’ich qiymatlari mos ravishda $a$ va $b$ dir. Jarayonning har bir bosqichida $x$ o’rniga $y$ qo’yiladi va $y$ o’rniga $x \textbf{ mod } y$ qo’yiladi, bu $x$ ni $y$ ga bo’lgandagi qoldiqdir. Ushbu jarayon $y \neq 0$ bo’lgunga qadar takrorlanadi. Algoritm $y = 0$ bo’lganda tugaydi va bu nuqtadagi $x$ ning qiymati, ya’ni jarayondagi oxirgi noldan farqli qoldiq, $a$ va $b$ ning eng katta umumiy bo’luvchisi hisoblanadi.

Yevklid algoritmining vaqt murakkabligi haqida: Lame teoremasiga ko’ra, $a \ge b$ bo’lganda $a$ va $b$ ning eng katta umumiy bo’luvchisini topish uchun talab qilinadigan bo’lishlar soni $O(\log b)$ ga teng.

### 12.2.8 Chiziqli kombinatsiyalar sifatida eng katta umumiy bo’luvchilar <a id="M12-L-12.2.8"></a>

Ushbu bo’limning qolgan qismida biz foydalanadigan muhim natija shuki, $a$ va $b$ ikkita butun sonning eng katta umumiy bo’luvchisi quyidagi ko’rinishda ifodalanishi mumkin $$sa + tb,$$

bu yerda $s$ va $t$ butun sonlar. Boshqacha qilib aytganda, $\gcd(a, b)$ butun koeffitsiyentli $a$ va $b$ ning **chiziqli kombinatsiyasi** sifatida ifodalanishi mumkin. Masalan, $\gcd(6, 14) = 2$ va $2 = (-2) \cdot 6 + 1 \cdot 14$. Biz bu faktni 6-teorema sifatida keltiramiz.

**6-TEOREMA** **BEZU TEOREMASI** Agar $a$ va $b$ musbat butun sonlar bo’lsa, u holda $\gcd(a, b) = sa + tb$ bo’ladigan $s$ va $t$ butun sonlari mavjud.

<a id="M12-L-DEF-06"></a>
> **Ta'rif 6.**
>
> Agar $a$ va $b$ musbat butun sonlar bo’lsa, u holda $\gcd(a, b) = sa + tb$ bo’ladigan $s$ va $t$ butun sonlari $a$ va $b$ ning *Bezu koeffitsiyentlari* deyiladi (o’n sakkizinchi asr fransuz matematigi Etyen Bezu (Étienne Bézout) nomiga). Shuningdek, $\gcd(a, b) = sa + tb$ tenglamasi *Bezu ayniyati* deb ataladi.
>


Biz bu yerda 6-teoremaning rasmiy isbotini keltirmaymiz. Biz ikkita butun sonning eng katta umumiy bo’luvchisiga teng bo’lgan chiziqli kombinatsiyasini topish uchun foydalanish mumkin bo’lgan ikkita turli usulni taqdim etamiz. (Ushbu bo’limda biz chiziqli kombinatsiya butun koeffitsiyentlarga ega deb faraz qilamiz.)

Birinchi usul Yevklid algoritmining bo’lishlari orqali orqaga qarab ishlash bilan davom etadi, shuning uchun bu usul Yevklid algoritmi qadamlari orqali to’g’riga o’tish (forward pass) va orqaga o’tish (backward pass) ni talab qiladi. Biz bu usul qanday ishlashini misol yordamida ko’rsatamiz.

**ETYEN BEZU (1730 – 1783)**

Bezu Fransiyaning Nemur (Nemours) shahrida tug’ilgan, u yerda uning otasi magistrat bo’lgan. Buyuk matematik Leonard Eyler (Leonhard Euler) asarlarini o’qish uni matematik bo’lishga undadi. 1758-yilda u Parijdagi Fanlar akademiyasida (Académie des Sciences) lavozimga tayinlandi; 1763-yilda u dengiz gvardiyasiga (Gardes de la Marine) imtihon oluvchi etib tayinlandi va u yerda unga matematika darsliklarini yozish vazifasi yuklatildi. Bu topshiriq 1767-yilda yakunlangan to’rt jildlik darslik yozilishiga olib keldi. Bezu o’zining matematika bo’yicha olti jildlik qamrovdor darsligi bilan mashhur. Uning darsliklari juda mashhur bo’lgan va nufuzli muhandislik va fan maktabi bo’lmish Ekole Politexnikaga (École Polytechnique) kirishga umid qilgan ko’plab avlod talabalari tomonidan o’rganilgan. Uning kitoblari ingliz tiliga tarjima qilinib, Shimoliy Amerikada, jumladan Garvardda ham foydalanilgan.

Uning eng muhim original ishi 1779-yilda *Théorie générale des équations algébriques* (*Algebralik tenglamalarning umumiy nazariyasi*) kitobida nashr etilgan bo’lib, u yerda u ko’p noma’lumli birgalikdagi ko’phadli tenglamalarni yechishning muhim usullarini kiritgan. Ushbu kitobdagi eng mashhur natija hozirda *Bezu teoremasi* deb ataladi, u o’zining umumiy ko’rinishida ikkita tekislik algebralik egri chiziqlaridagi umumiy nuqtalar soni ushbu egri chiziqlar darajalarining ko’paytmasiga teng ekanligini aytadi. Bezu, shuningdek, determinantni ixtiro qilgan deb ham hisoblanadi (bu taniqli ingliz matematigi Jeyms Jozef Silvestr tomonidan Bezuan deb atalgan). U vazmin va o’ychan xarakterga ega bo’lsa-da, mehribon va ko’ngli ochiq inson hisoblangan. U baxtli oila qurgan va ota bo’lgan.

**Kengaytirilgan Yevklid algoritmi** deb ataluvchi ikkinchi usulning afzalligi shundaki, u ikki marta o’tishni talab qiladigan birinchi usuldan farqli o’laroq, $a$ va $b$ ning Bezu koeffitsiyentlarini topish uchun Yevklid algoritmi qadamlari orqali bir marta o’tishdan foydalanadi. Ushbu kengaytirilgan Yevklid algoritmini bajarish uchun biz $s_0 = 1, s_1 = 0, t_0 = 0$ va $t_1 = 1$ deb olamiz va quyidagini o’rnatamiz $$s_j = s_{j-2} - q_{j-1}s_{j-1} \quad \text{va} \quad t_j = t_{j-2} - q_{j-1}t_{j-1}$$ $j = 2, 3, \dots, n$ uchun, bu yerda $q_j$ lar, matnda ko’rsatilganidek, Yevklid algoritmi $\gcd(a, b)$ ni topganda ishlatiladigan bo’lishlardagi bo’linmalardir. Biz kuchli induksiya yordamida $\gcd(a, b) = s_n a + t_n b$ ekanligini isbotlashimiz mumkin.

<a id="M12-L-EX-12.2-17"></a>
**MISOL 17**

Yevklid algoritmi qadamlari bo’ylab orqaga qarab hisoblash orqali $\gcd(252, 198) = 18$ ni 252 va 198 ning chiziqli kombinatsiyasi sifatida ifodalang.

***Yechim:*** $\gcd(252, 198) = 18$ ekanligini ko’rsatish uchun Yevklid algoritmi quyidagi bo’lishlardan foydalanadi: $$\begin{aligned}
252 &= 198 \cdot 1 + 54 \\
198 &= 54 \cdot 3 + 36 \\
54 &= 36 \cdot 1 + 18 \\
36 &= 18 \cdot 2 + 0.
\end{aligned}$$

Biz ushbu qadamlarni jadval ko’rinishida umumlashtiramiz:

| $j$ | $r_j$ | $r_{j+1}$ | $q_{j+1}$ | $r_{j+2}$ |
|:---:|------:|----------:|----------:|----------:|
|  0  |   252 |       198 |         1 |        54 |
|  1  |   198 |        54 |         3 |        36 |
|  2  |    54 |        36 |         1 |        18 |
|  3  |    36 |        18 |         2 |         0 |

Oxirgisidan oldingi bo’lishdan (uchinchi bo’lish) foydalanib, biz $\gcd(252, 198) = 18$ ni 54 va 36 ning chiziqli kombinatsiyasi sifatida ifodalashimiz mumkin. Biz quyidagini topamiz $$18 = 54 - 1 \cdot 36.$$

Ikkinchi bo’lish bizga quyidagini beradi $$36 = 198 - 3 \cdot 54.$$

36 uchun ushbu ifodani oldingi tenglamaga qo’yib, biz 18 ni 54 va 198 ning chiziqli kombinatsiyasi sifatida ifodalashimiz mumkin. Bizda quyidagi mavjud $$18 = 54 - 1 \cdot 36 = 54 - 1 \cdot (198 - 3 \cdot 54) = 4 \cdot 54 - 1 \cdot 198.$$

Birinchi bo’lish bizga quyidagini beradi $$54 = 252 - 1 \cdot 198.$$

54 uchun ushbu ifodani oldingi tenglamaga qo’yib, biz 18 ni 252 va 198 ning chiziqli kombinatsiyasi sifatida ifodalashimiz mumkin. Biz shunday xulosaga kelamizki $$18 = 4 \cdot (252 - 1 \cdot 198) - 1 \cdot 198 = 4 \cdot 252 - 5 \cdot 198,$$ va shu bilan yechim yakunlanadi. $\blacktriangleleft$

---

Keyingi misol oldingi misolda qo’yilgan xuddi shu masalani kengaytirilgan Yevklid algoritmi yordamida qanday yechishni ko’rsatadi.

<a id="M12-L-EX-12.2-18"></a>
**MISOL 18**

Kengaytirilgan Yevklid algoritmidan foydalanib $\gcd(252, 198) = 18$ ni 252 va 198 ning chiziqli kombinatsiyasi sifatida ifodalang.

***Yechim:*** 17-misol $\gcd(252, 198) = 18$ ni topish uchun Yevklid algoritmi foydalanadigan qadamlarni ko’rsatadi. Bo’linmalar $q_1 = 1, q_2 = 3, q_3 = 1$ va $q_4 = 2$ dir. Kerakli Bezu koeffitsiyentlari kengaytirilgan Yevklid algoritmi tomonidan hosil qilingan $s_4$ va $t_4$ qiymatlaridir, bu yerda $s_0 = 1, s_1 = 0, t_0 = 0$ va $t_1 = 1$, hamda $$s_j = s_{j-2} - q_{j-1}s_{j-1} \quad \text{va} \quad t_j = t_{j-2} - q_{j-1}t_{j-1}$$ $j = 2, 3, 4$ uchun. Biz quyidagini topamiz $$\begin{aligned}
s_2 &= s_0 - s_1q_1 = 1 - 0 \cdot 1 = 1, \quad t_2 = t_0 - t_1q_1 = 0 - 1 \cdot 1 = -1, \\
s_3 &= s_1 - s_2q_2 = 0 - 1 \cdot 3 = -3, \quad t_3 = t_1 - t_2q_2 = 1 - (-1)3 = 4, \\
s_4 &= s_2 - s_3q_3 = 1 - (-3) \cdot 1 = 4, \quad t_4 = t_2 - t_3q_3 = -1 - 4 \cdot 1 = -5.
\end{aligned}$$

$s_4 = 4$ va $t_4 = -5$ bo’lganligi sababli, biz $18 = \gcd(252, 198) = 4 \cdot 252 - 5 \cdot 198$ ekanligini ko’ramiz.  
Biz kengaytirilgan Yevklid algoritmi qadamlarini jadvalda umumlashtiramiz:

| $j$ | $r_j$ | $r_{j+1}$ | $q_{j+1}$ | $r_{j+2}$ | $s_j$ | $t_j$ |
|:---:|------:|----------:|----------:|----------:|------:|------:|
|  0  |   252 |       198 |         1 |        54 |     1 |     0 |
|  1  |   198 |        54 |         3 |        36 |     0 |     1 |
|  2  |    54 |        36 |         1 |        18 |     1 |  $-1$ |
|  3  |    36 |        18 |         2 |         0 |  $-3$ |     4 |
|  4  |       |           |           |           |     4 |  $-5$ |

$\blacktriangleleft$

---

Biz bir nechta foydali natijalarni ishlab chiqish uchun 6-teoremadan foydalanamiz. Bizning maqsadlarimizdan biri arifmetikaning asosiy teoremasining musbat butun son ko’pi bilan bitta tub ko’paytuvchilarga ajralishga ega ekanligini ta’kidlovchi qismini isbotlash bo’ladi. Biz ko’rsatamizki, agar musbat butun son tub ko’paytuvchilarga ajralishga ega bo’lsa va bu yerda tub sonlar kamaymaydigan tartibda yozilgan bo’lsa, u holda bu ajralish yagonadir. Birinchidan, biz bo’linuvchanlik haqida ba’zi natijalarni ishlab chiqishimiz kerak.

**2-LEMMA** Agar $a, b$ va $c$ lar $\gcd(a, b) = 1$ va $a \mid bc$ bo’ladigan musbat butun sonlar bo’lsa, u holda $a \mid c$.

*Isbot:* $\gcd(a, b) = 1$ bo’lganligi sababli, Bezu teoremasiga ko’ra shunday $s$ va $t$ butun sonlari mavjudki $$sa + tb = 1.$$

Ushbu tenglamaning ikkala tomonini $c$ ga ko’paytirib, quyidagini olamiz $$sac + tbc = c.$$

Endi biz $a \mid c$ ekanligini ko’rsatish uchun 11-mavzudagi 1-teoremadan foydalanishimiz mumkin. O’sha teoremaning (ii) qismiga ko’ra, $a \mid tbc$. $a \mid sac$ va $a \mid tbc$ bo’lganligi sababli, o’sha teoremaning (i) qismiga ko’ra, $a$ soni $sac + tbc$ ni bo’ladi degan xulosaga kelamiz. $sac + tbc = c$ bo’lganligi sababli, $a \mid c$ degan xulosaga kelamiz va bu isbotni yakunlaydi. $\blacktriangleleft$

Biz tub ko’paytuvchilarga ajratishning yagonaligini isbotlashda 2-lemmaning quyidagi umumlashtirilganidan foydalanamiz. (3-lemma 2-lemmadan $n$ bo’yicha matematik induksiya yordamida oson isbotlanadi.)

**3-LEMMA** Agar $p$ tub son bo’lsa va $p \mid a_1 a_2 \dots a_n$ bo’lsa, bu yerda har bir $a_i$ butun son, u holda qandaydir $i$ uchun $p \mid a_i$.

Endi biz butun sonning tub ko’paytuvchilarga ajralishi yagona ekanligini ko’rsatishimiz mumkin. Ya’ni, biz har bir butun son kamaymaydigan tartibda tub sonlarning ko’paytmasi sifatida faqat bitta usulda yozilishi mumkinligini ko’rsatamiz. Bu arifmetikaning asosiy teoremasining bir qismidir. Biz har bir butun son tub ko’paytuvchilarga ajralishiga ega ekanligi haqidagi ikkinchi qismi kuchli induksiya yordamida isbotlanadi.

*Isbot (musbat butun sonning tub ko’paytuvchilarga ajralishining yagonaligi haqida):* Biz teskarisidan faraz qilib isbotlash usulidan foydalanamiz. Faraz qilaylik, musbat butun $n$ soni tub sonlarning ko’paytmasi sifatida ikki xil usulda yozilishi mumkin bo’lsin, masalan, $n = p_1 p_2 \dots p_s$ va $n = q_1 q_2 \dots q_t$, bu yerda har bir $p_i$ va $q_j$ tub son bo’lib, $p_1 \le p_2 \le \dots \le p_s$ va $q_1 \le q_2 \le \dots \le q_t$ o’rinli.

Ikkala ajralishdan barcha umumiy tub sonlarni olib tashlaganimizda, bizda quyidagi qoladi: $$p_{i_1} p_{i_2} \dots p_{i_u} = q_{j_1} q_{j_2} \dots q_{j_v},$$

bu yerda ushbu tenglamaning ikkala tomonida bir xil tub son qatnashmaydi hamda $u$ va $v$ musbat butun sonlardir. 3-lemmadan kelib chiqadiki, qandaydir $k$ uchun $p_{i_1}$ soni $q_{j_k}$ ni bo’ladi. Hech bir tub son boshqa tub sonni bo’la olmaganligi sababli, bu mumkin emas. Natijada, $n$ ni kamaymaydigan tartibda tub ko’paytuvchilarga ajratish faqat bitta bo’lishi mumkin. $\triangleleft$

2-lemma, shuningdek, taqqoslamaning ikkala tomonini bir xil butun songa bo’lish haqidagi natijani isbotlash uchun ham ishlatilishi mumkin. Biz taqqoslamaning ikkala tomonini bir xil butun songa ko’paytirishimiz mumkinligini ko’rsatgan edik (11-mavzudagi 5-teorema). Biroq, taqqoslamaning ikkala tomonini butun songa bo’lish har doim ham to’g’ri taqqoslama beravermaydi, buni 19-misol ko’rsatadi.

<a id="M12-L-EX-12.2-19"></a>
**MISOL 19**

$14 \equiv 8 \pmod 6$ taqqoslama o’rinli, biroq to’g’ri taqqoslama hosil qilish uchun bu taqqoslamaning ikkala tomonini 2 ga bo’lish mumkin emas, chunki $14/2 = 7$ va $8/2 = 4$, ammo $7 \not\equiv 4 \pmod 6$. $\blacktriangleleft$

---

Garchi to’g’ri taqqoslama hosil qilish uchun taqqoslamaning ikkala tomonini har qanday butun songa bo’la olmasak-da, agar bu butun son modul bilan o’zaro tub bo’lsa, buni qila olamiz. 7-teorema bu muhim faktni o’rnatadi. Biz isbotda 2-lemmadan foydalanamiz.

**7-TEOREMA** $m$ musbat butun son bo’lsin va $a$, $b$ hamda $c$ butun sonlar bo’lsin. Agar $ac \equiv bc \pmod m$ va $\gcd(c, m) = 1$ bo’lsa, u holda $a \equiv b \pmod m$.

*Isbot:* $ac \equiv bc \pmod m$ bo’lganligi sababli, $m \mid ac - bc = c(a - b)$. $\gcd(c, m) = 1$ bo’lgani uchun, 2-lemmaga ko’ra, bundan $m \mid a - b$ ekanligi kelib chiqadi. Biz $a \equiv b \pmod m$ degan xulosaga kelamiz. $\triangleleft$

### 12.2.9 Mashqlar <a id="M12-L-12.2.9"></a>

------------------------------------------------------------------------

1.  Ushbu butun sonlarning har biri tub yoki yo’qligini aniqlang.  
    **a)** 21 **b)** 29 **c)** 71  
    **d)** 97 **e)** 111 **f)** 143

2.  Ushbu butun sonlarning har biri tub yoki yo’qligini aniqlang.  
    **a)** 19 **b)** 27 **c)** 93  
    **d)** 101 **e)** 107 **f)** 113

3.  Ushbu butun sonlarning har birining tub ko’paytuvchilarga ajralishini toping.  
    **a)** 88 **b)** 126 **c)** 729  
    **d)** 1001 **e)** 1111 **f)** 909 090

4.  Ushbu butun sonlarning har birining tub ko’paytuvchilarga ajralishini toping.  
    **a)** 39 **b)** 81 **c)** 101  
    **d)** 143 **e)** 289 **f)** 899

5.  10! ning tub ko’paytuvchilarga ajralishini toping.

6.  100! ning oxirida nechta nol bor?

7.  Butun sonning tub ekanligini aniqlash uchun sinov bo’lishi algoritmini psevdokodda ifodalang.

8.  Butun sonning tub ko’paytuvchilarga ajralishini topish uchun matnda tavsiflangan algoritmni psevdokodda ifodalang.

9.  Agar $a$ va $m$ 1 dan katta butun sonlar bo’lsa va $m$ toq bo’lsa, $a^m + 1$ murakkab son ekanligini ko’rsating. [*Ko’rsatma:* Agar $m$ toq bo’lsa, $x + 1$ ko’phad $x^m + 1$ ning ko’paytuvchisi ekanligini ko’rsating.]

<!-- -->

10. Agar $2^m + 1$ toq tub son bo‘lsa, u holda qandaydir manfiy bo‘lmagan $n$ butun soni uchun $m = 2^n$ ekanligini ko‘rsating. [*Ko‘rsatma:* Avval $m = kt$ va $t$ toq bo‘lganda $x^m + 1 = (x^k + 1)(x^{k(t-1)} - x^{k(t-2)} + \dots - x^k + 1)$ ko‘phadli ayniyati o‘rinli ekanligini ko‘rsating.]

11. $\log_2 3$ ning irratsional son ekanligini ko‘rsating. Eslatib o‘tamiz, irratsional son — bu ikkita butun sonning nisbati ko‘rinishida yozib bo‘lmaydigan haqiqiy $x$ sonidir.

12. Har qanday musbat butun $n$ soni uchun $n$ ta ketma-ket kelgan murakkab butun sonlar mavjudligini isbotlang. [*Ko‘rsatma:* $(n + 1)! + 2$ dan boshlanuvchi $n$ ta ketma-ket butun sonlarni ko‘rib chiqing.]

13. Tub sonlar uchligi, ya’ni $p, p + 2$ va $p + 4$ ko‘rinishidagi uchta ketma-ket toq musbat tub sonlar mavjudligi haqidagi tasdiqni isbotlang yoki rad eting.

14. 12 dan kichik bo‘lgan qaysi musbat butun sonlar 12 bilan o‘zaro tub?

15. 30 dan kichik bo‘lgan qaysi musbat butun sonlar 30 bilan o‘zaro tub?

16. Ushbu to‘plamlarning har biridagi butun sonlar juft-jufti bilan o‘zaro tub yoki yo‘qligini aniqlang.  
    **a)** 21, 34, 55 **b)** 14, 17, 85  
    **c)** 25, 41, 49, 64 **d)** 17, 18, 19, 23

17. Ushbu to‘plamlarning har biridagi butun sonlar juft-jufti bilan o‘zaro tub yoki yo‘qligini aniqlang.  
    **a)** 11, 15, 19 **b)** 14, 15, 21  
    **c)** 12, 17, 31, 37 **d)** 7, 8, 9, 11

18. Musbat butun sonning o‘zidan boshqa barcha musbat bo‘luvchilari yig‘indisiga teng bo‘lsa, u **mukammal** (perfect) son deyiladi.  
    **a)** 6 va 28 sonlari mukammal ekanligini ko‘rsating.  
    **b)** $2^{p-1}(2^p - 1)$ soni $2^p - 1$ tub bo‘lganda mukammal son bo‘lishini ko‘rsating.

19. Agar $2^n - 1$ tub bo‘lsa, u holda $n$ tub ekanligini ko‘rsating. [*Ko‘rsatma:* $2^{ab} - 1 = (2^a - 1)(2^{a(b-1)} + 2^{a(b-2)} + \dots + 2^a + 1)$ ayniyatidan foydalaning.]

20. Ushbu butun sonlarning har biri tub ekanligini aniqlang va Mersennning ba’zi da’volarini tekshiring.  
    **a)** $2^7 - 1$ **b)** $2^9 - 1$ **c)** $2^{11} - 1$ **d)** $2^{13} - 1$

    Musbat butun $n$ sonida **Eyler $\phi$-funksiyasining** qiymati $n$ dan kichik yoki unga teng bo‘lgan va $n$ bilan o‘zaro tub bo‘lgan musbat butun sonlar soni sifatida ta’riflanadi. Masalan, $\phi(6) = 2$, chunki 6 dan kichik yoki unga teng bo‘lgan musbat butun sonlardan faqat 1 va 5 sonlari 6 bilan o‘zaro tubdir. [*Eslatma: $\phi$ — yunoncha "fi" harfi.*]

21. Eyler $\phi$-funksiyasining ushbu qiymatlarini toping.  
    **a)** $\phi(4)$ **b)** $\phi(10)$ **c)** $\phi(13)$

22. $n$ soni tub bo‘lishi uchun $\phi(n) = n - 1$ bo‘lishi zarur va yetarli ekanligini ko‘rsating.

23. $p$ tub va $k$ musbat butun son bo‘lganda, $\phi(p^k)$ ning qiymati nimaga teng?

24. Ushbu butun sonlar juftliklarining eng katta umumiy bo‘luvchilari nimaga teng?  
    **a)** $2^2 \cdot 3^3 \cdot 5^5, \ 2^5 \cdot 3^3 \cdot 5^2$  
    **b)** $2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13, \ 2^{11} \cdot 3^9 \cdot 11 \cdot 17^{14}$  
    **c)** $17, 17^{17}$ **d)** $2^2 \cdot 7, \ 5^3 \cdot 13$  
    **e)** $0, 5$ **f)** $2 \cdot 3 \cdot 5 \cdot 7, \ 2 \cdot 3 \cdot 5 \cdot 7$

25. Ushbu butun sonlar juftliklarining eng katta umumiy bo‘luvchilari nimaga teng?  
    **a)** $3^7 \cdot 5^3 \cdot 7^3, \ 2^{11} \cdot 3^5 \cdot 5^9$  
    **b)** $11 \cdot 13 \cdot 17, \ 2^9 \cdot 3^7 \cdot 5^5 \cdot 7^3$  
    **c)** $23^{31}, 23^{17}$  
    **d)** $41 \cdot 43 \cdot 53, \ 41 \cdot 43 \cdot 53$  
    **e)** $3^{13} \cdot 5^{17}, \ 2^{12} \cdot 7^{21}$  
    **f)** $1111, 0$

26. 24-mashqdagi har bir juftlikning eng kichik umumiy karralisi nimaga teng?

27. 25-mashqdagi har bir juftlikning eng kichik umumiy karralisi nimaga teng?

28. $\gcd(1000, 625)$ va $\text{lcm}(1000, 625)$ ni toping hamda $\gcd(1000, 625) \cdot \text{lcm}(1000, 625) = 1000 \cdot 625$ ekanligini tekshiring.

29. $\gcd(92928, 123552)$ va $\text{lcm}(92928, 123552)$ ni toping hamda $\gcd(92928, 123552) \cdot \text{lcm}(92928, 123552) = 92928 \cdot 123552$ ekanligini tekshiring. [*Ko‘rsatma: Avval 92928 va 123552 ning tub ko‘paytuvchilarga ajralishini toping.*]

30. Agar ikkita butun sonning ko‘paytmasi $2^7 3^8 5^2 7^{11}$ va ularning eng katta umumiy bo‘luvchisi $2^3 3^4 5$ bo‘lsa, ularning eng kichik umumiy karralisi nimaga teng?

31. Agar $a$ va $b$ musbat butun sonlar bo‘lsa, $ab = \gcd(a, b) \cdot \text{lcm}(a, b)$ ekanligini ko‘rsating. [*Ko‘rsatma: $a$ va $b$ ning tub ko‘paytuvchilarga ajralishidan hamda $\gcd(a, b)$ va $\text{lcm}(a, b)$ uchun ushbu ko‘paytuvchilar orqali ifodalangan formulalardan foydalaning.*]

32. Quyidagilarni topish uchun Yevklid algoritmidan foydalaning:  
    **a)** $\gcd(1, 5)$ **b)** $\gcd(100, 101)$  
    **c)** $\gcd(123, 277)$ **d)** $\gcd(1529, 14039)$  
    **e)** $\gcd(1529, 14038)$ **f)** $\gcd(11111, 111111)$

33. Quyidagilarni topish uchun Yevklid algoritmidan foydalaning:  
    **a)** $\gcd(12, 18)$ **b)** $\gcd(111, 201)$  
    **c)** $\gcd(1001, 1331)$ **d)** $\gcd(12345, 54321)$  
    **e)** $\gcd(1000, 5040)$ **f)** $\gcd(9888, 6060)$

34. Yevklid algoritmi yordamida $\gcd(21, 34)$ ni topish uchun nechta bo‘lish talab qilinadi?

35. Yevklid algoritmi yordamida $\gcd(34, 55)$ ni topish uchun nechta bo‘lish talab qilinadi?

36. Agar $a$ va $b$ ikkalasi ham musbat butun sonlar bo‘lsa, $(2^a - 1) \textbf{ mod } (2^b - 1) = 2^{a \textbf{ mod } b} - 1$ ekanligini ko‘rsating.

37. 36-mashqdan foydalanib, agar $a$ va $b$ musbat butun sonlar bo‘lsa, $\gcd(2^a - 1, 2^b - 1) = 2^{\gcd(a, b)} - 1$ ekanligini ko‘rsating. [*Ko‘rsatma: $\gcd(2^a - 1, 2^b - 1)$ ni hisoblashda Yevklid algoritmi qo‘llanilganda olinadigan qoldiqlar $2^r - 1$ ko‘rinishida ekanligini ko‘rsating, bu yerda $r$ — $\gcd(a, b)$ ni topishda Yevklid algoritmi qo‘llanilganda yuzaga keladigan qoldiqdir.*]

38. 37-mashqdan foydalanib, $2^{35} - 1, 2^{34} - 1, 2^{33} - 1, 2^{31} - 1, 2^{29} - 1$ va $2^{23} - 1$ butun sonlari juft-jufti bilan o‘zaro tub ekanligini ko‘rsating.

39. 17-misoldagi usuldan foydalanib, ushbu juftliklarning har birining eng katta umumiy bo‘luvchisini ushbu butun sonlarning chiziqli kombinatsiyasi sifatida ifodalang.  
    **a)** 10, 11 **b)** 21, 44 **c)** 36, 48  
    **d)** 34, 55 **e)** 117, 213 **f)** 0, 223  
    **g)** 123, 2347 **h)** 3454, 4666 **i)** 9999, 11111
