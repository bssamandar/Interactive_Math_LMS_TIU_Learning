<!-- Generated from 14-mavzu_Munosabatlar_va_ekvivalentlik_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. Owner-approved corrections applied (authoring/M14/errata.yaml): M14-CONS-01. -->

# 14-BOB. Munosabatlar va ekvivalentlik munosabatlari <a id="M14-L-CH14"></a>

**14.1 Munosabatlar va ularning xossalari  
14.2 Ekvivalentlik munosabatlari**

**T**o’plamlar elementlari o’rtasidagi munosabatlar ko’plab vaziyatlarda uchraydi: biznes va uning telefon raqami, xodim va uning maoshi, butun son va uning bo’luvchisi, dastur va u foydalanadigan o’zgaruvchi. Ikki to’plam elementlari orasidagi bunday aloqalar **binar munosabat** — Dekart ko’paytmaning qism-to’plami yordamida ifodalanadi.

Mavzuning birinchi qismida binar munosabatlar, ularning grafik va jadval ko’rinishidagi tasviri, munosabatlarning asosiy xossalari — **refleksivlik, simmetriklik, antisimmetriklik va tranzitivlik**, munosabatlar ustidagi amallar, **kompozitsiya** va munosabat darajalari o’rganiladi. Ikkinchi qismda refleksiv, simmetrik va tranzitiv munosabatlar — **ekvivalentlik munosabatlari**, ekvivalentlik sinflari va ularning to’plamni **bo’linishlarga** ajratishi bilan tanishamiz. Masalan, $m$ modul bo’yicha taqqoslanish butun sonlarni $m$ ta sinfga ajratadi, C kompilyatori esa dastlabki 31 ta belgisi bir xil identifikatorlarni bitta obyekt deb hisoblaydi.

## 14.1-§. Munosabatlar va ularning xossalari <a id="M14-L-14.1"></a>

### 14.1.1 Kirish <a id="M14-L-14.1.1"></a>

Ikki to’plam elementlari o’rtasidagi munosabatni ifodalashning eng to’g’ridan-to’g’ri yo’li bu ikkita bog’langan elementlardan tashkil topgan tartiblangan juftliklardan foydalanishdir. Shu sababli, tartiblangan juftliklar to’plamlari binar munosabatlar deb ataladi. Ushbu bo’limda biz binar munosabatlarni tasvirlash uchun ishlatiladigan asosiy terminologiyani kiritamiz. Keyingi mavzularda biz munosabatlardan aloqa tarmoqlari, loyihalarni rejalashtirish va umumiy xususiyatlarga ega to’plamlardagi elementlarni aniqlash kabi muammolarni hal qilishda foydalanamiz.

<a id="M14-L-DEF-14.1-01"></a>
> **Ta'rif 1.**
>
> $A$ va $B$ to’plamlar bo’lsin. $A$ dan $B$ ga bo’lgan **binar munosabat** $A \times B$ ning qism to’plamidir.
>


Boshqacha qilib aytganda, $A$ dan $B$ ga bo’lgan binar munosabat tartiblangan juftliklarning $R$ to’plami bo’lib, bu yerda har bir tartiblangan juftlikning birinchi elementi $A$ dan, ikkinchi elementi esa $B$ dan olinadi. Biz $(a,b) \in R$ ekanligini ifodalash uchun $aRb$ belgilashidan va $(a,b) \notin R$ ekanligini ifodalash uchun $a \not{R} b$ belgilashidan foydalanamiz. Bundan tashqari, qachonki $(a,b)$ juftlik $R$ ga tegishli bo’lsa, $a$ element $R$ orqali $b$ ga bog’langan deyiladi.

Binar munosabatlar ikkita to’plam elementlari o’rtasidagi aloqalarni ifodalaydi. Biz ushbu bobning keyingi qismlarida ikkitadan ortiq to’plam elementlari o’rtasidagi munosabatlarni ifodalovchi $n$-ar (n-ary) munosabatlarni kiritamiz. Chalkashlik xavfi bo’lmaganda biz ,,binar” so’zini tushirib qoldiramiz.

1–3 misollar munosabat tushunchasini yoritib beradi.

<a id="M14-L-EX-14.1-01"></a>
**MISOL 1**

$A$ sizning maktabingizdagi talabalar to’plami, $B$ esa kurslar to’plami bo’lsin. $R$ munosabati $a$ talaba $b$ kursga yozilgan $(a,b)$ juftliklardan iborat bo’lsin. Masalan, agar Jeyson Gudfrend (Jason Goodfriend) va Debora Sherman (Deborah Sherman) CS518 kursiga yozilgan bo’lsa, u holda (Jeyson Gudfrend, CS518) va (Debora Sherman, CS518) juftliklari $R$ ga tegishli bo’ladi. Agar Jeyson Gudfrend CS510 kursiga ham yozilgan bo’lsa, unda (Jeyson Gudfrend, CS510) juftligi ham $R$ da bo’ladi. Biroq, agar Debora Sherman CS510 kursiga yozilmagan bo’lsa, (Debora Sherman, CS510) juftligi $R$ ga tegishli bo’lmaydi.

E’tibor bering, agar talaba hozirda hech qanday kursga yozilmagan bo’lsa, $R$ munosabatida bu talaba birinchi element sifatida ishtirok etadigan hech qanday juftlik bo’lmaydi. Xuddi shunday, agar biror kurs hozirda taklif etilmayotgan bo’lsa, $R$ munosabatida ushbu kurs ikkinchi element bo’lgan hech qanday juftlik bo’lmaydi.

---

<a id="M14-L-EX-14.1-02"></a>
**MISOL 2**

$A$ to’plam AQSHdagi shaharlar to’plami va $B$ to’plam AQSHdagi 50 ta shtat to’plami bo’lsin. Agar $a$ nomli shahar $b$ shtatda joylashgan bo’lsa, $(a,b)$ juftligi $R$ ga tegishli bo’lishini ko’rsatib, $R$ munosabatini aniqlang. Masalan, (Bolder, Kolorado), (Bangor, Men), (Enn Arbor, Michigan), (Middltaun, Nyu-Jersi), (Middltaun, Nyu-York), (Kupertino, Kaliforniya) va (Red Bank, Nyu-Jersi) juftliklari $R$ munosabatiga tegishlidir.

---

<a id="M14-L-EX-14.1-03"></a>
**MISOL 3**

$A = \{0, 1, 2\}$ va $B = \{a, b\}$ bo’lsin. U holda $\{(0, a), (0, b), (1, a), (2, b)\}$ to’plami $A$ dan $B$ ga bo’lgan munosabatdir. Bu shuni anglatadiki, masalan, $0Ra$, ammo $1 \not{R} b$.

Munosabatlarni 14.1.1-rasmda ko’rsatilganidek, tartiblangan juftliklarni ifodalash uchun o’qlardan foydalanib grafik ko’rinishda tasvirlash mumkin. Ushbu munosabatni ifodalashning yana bir usuli jadvaldan foydalanishdir, bu ham 14.1.1-rasmda bajarilgan. Munosabatlarni matritsa va yo’naltirilgan graf yordamida tasvirlash usullari keyingi mavzularda batafsil o’rganiladi.

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<table>
<thead>
<tr class="header">
<th style="text-align: center;"><span class="math inline"><em>R</em></span></th>
<th style="text-align: center;"><span class="math inline"><em>a</em></span></th>
<th style="text-align: center;"><span class="math inline"><em>b</em></span></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: center;"><span class="math inline">0</span></td>
<td style="text-align: center;"><span class="math inline">×</span></td>
<td style="text-align: center;"><span class="math inline">×</span></td>
</tr>
<tr class="even">
<td style="text-align: center;"><span class="math inline">1</span></td>
<td style="text-align: center;"><span class="math inline">×</span></td>
<td style="text-align: center;"></td>
</tr>
<tr class="odd">
<td style="text-align: center;"><span class="math inline">2</span></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"><span class="math inline">×</span></td>
</tr>
</tbody>
</table>
<p>
<a id="M14-L-FIG-14.1.1"></a>
*Rasm 14.1.1: 3-misoldagi <span class="math inline"><em>R</em></span> munosabati tartiblangan juftliklarining tasviri.*
</p>
</figure>

### 14.1.2 Funksiyalar munosabat sifatida <a id="M14-L-14.1.2"></a>

Eslatib o’tamiz, $A$ to’plamdan $B$ to’plamga bo’lgan $f$ funksiya $A$ ning har bir elementiga $B$ ning aynan bitta elementini mos qo’yadi. $f$ ning grafigi $b = f(a)$ shartni qanoatlantiruvchi $(a, b)$ tartiblangan juftliklar to’plamidir. $f$ ning grafigi $A \times B$ ning qism to’plami bo’lganligi sababli, u $A$ dan $B$ ga bo’lgan munosabatdir. Bundan tashqari, funksiya grafigi shunday xususiyatga egaki, $A$ ning har bir elementi grafikning faqatgina bitta tartiblangan juftligida birinchi element bo’lib keladi.

Aksincha, agar $R$ munosabat $A$ dan $B$ ga bo’lgan shunday munosabat bo’lsaki, $A$ dagi har bir element $R$ dagi faqat bitta tartiblangan juftlikning birinchi elementi bo’lsa, u holda grafi $R$ bo’lgan funksiyani aniqlash mumkin. Buni $A$ ning $a$ elementiga $(a, b) \in R$ shartni qanoatlantiruvchi yagona $b \in B$ elementni mos qo’yish orqali amalga oshirish mumkin. (E’tibor bering, 2-misoldagi $R$ munosabati funksiyaning grafigi emas, chunki Middltaun (Middletown) $R$ dagi tartiblangan juftlikning birinchi elementi sifatida bir necha marta uchraydi.)

Munosabatdan $A$ va $B$ to’plamlar elementlari o’rtasidagi ,,birdan-ko’pga” (one-to-many) aloqani ifodalash uchun foydalanish mumkin (2-misoldagi kabi), bu yerda $A$ ning bitta elementi $B$ ning bir nechta elementiga bog’langan bo’lishi mumkin. Funksiya esa shunday munosabatni ifodalaydiki, bunda $B$ ning aynan bitta elementi $A$ ning har bir elementiga bog’langan bo’ladi.

Munosabatlar funksiya grafiklarining umumlashtirilishi bo’lib; ulardan to’plamlar o’rtasidagi munosabatlarning ancha kengroq sinfini ifodalash uchun foydalanish mumkin. (Eslatib o’tamiz, $A$ dan $B$ ga bo’lgan $f$ funksiya grafigi barcha $a \in A$ uchun $(a, f(a))$ tartiblangan juftliklar to’plamidir.)

### 14.1.3 To’plamdagi munosabatlar <a id="M14-L-14.1.3"></a>

$A$ to’plamdan o’ziga bo’lgan munosabatlar alohida qiziqish uyg’otadi.

<a id="M14-L-DEF-14.1-02"></a>
> **Ta'rif 2.**
>
> $A$ to’plamdagi munosabat bu $A$ dan $A$ ga bo’lgan munosabatdir. Boshqacha aytganda, $A$ to’plamdagi munosabat $A \times A$ ning qism to’plamidir.
>


<a id="M14-L-EX-14.1-04"></a>
**MISOL 4**

$A = \{1, 2, 3, 4\}$ to’plami bo’lsin. $R = \{(a, b) \mid a \text{ soni } b \text{ sonini bo'ladi}\}$ munosabatida qaysi tartiblangan juftliklar mavjud?

***Yechim:*** $(a, b)$ juftligi $R$ ga tegishli bo’lishi uchun $a$ va $b$ 4 dan oshmaydigan musbat butun sonlar bo’lib, $a$ soni $b$ ni bo’lishi kerak. Demak, biz quyidagilarni ko’ramiz: $$R = \{(1, 1), (1, 2), (1, 3), (1, 4), (2, 2), (2, 4), (3, 3), (4, 4)\}.$$ Ushbu munosabatdagi juftliklar grafik va jadval ko’rinishida 14.1.2-rasmda tasvirlangan.

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<table>
<thead>
<tr class="header">
<th style="text-align: center;"><span class="math inline"><em>R</em></span></th>
<th style="text-align: center;"><span class="math inline">1</span></th>
<th style="text-align: center;"><span class="math inline">2</span></th>
<th style="text-align: center;"><span class="math inline">3</span></th>
<th style="text-align: center;"><span class="math inline">4</span></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: center;"><span class="math inline">1</span></td>
<td style="text-align: center;"><span class="math inline">×</span></td>
<td style="text-align: center;"><span class="math inline">×</span></td>
<td style="text-align: center;"><span class="math inline">×</span></td>
<td style="text-align: center;"><span class="math inline">×</span></td>
</tr>
<tr class="even">
<td style="text-align: center;"><span class="math inline">2</span></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"><span class="math inline">×</span></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"><span class="math inline">×</span></td>
</tr>
<tr class="odd">
<td style="text-align: center;"><span class="math inline">3</span></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"><span class="math inline">×</span></td>
<td style="text-align: center;"></td>
</tr>
<tr class="even">
<td style="text-align: center;"><span class="math inline">4</span></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"><span class="math inline">×</span></td>
</tr>
</tbody>
</table>
<p>
<a id="M14-L-FIG-14.1.2"></a>
*Rasm 14.1.2: 4-misoldagi <span class="math inline"><em>R</em></span> munosabatining tartiblangan juftliklari tasviri.*
</p>
</figure>

Keyingi, 5-misolda butun sonlar to’plamidagi munosabatlarning ba’zi namunalari keltiriladi.

<a id="M14-L-EX-14.1-05"></a>
**MISOL 5**

Butun sonlar to’plamidagi quyidagi munosabatlarni ko’rib chiqing: $$\begin{aligned}
    R_1 &= \{(a, b) \mid a \le b\}, \\
    R_2 &= \{(a, b) \mid a > b\}, \\
    R_3 &= \{(a, b) \mid a = b \text{ yoki } a = -b\}, \\
    R_4 &= \{(a, b) \mid a = b\}, \\
    R_5 &= \{(a, b) \mid a = b + 1\}, \\
    R_6 &= \{(a, b) \mid a + b \le 3\}.
\end{aligned}$$ Ushbu munosabatlarning qaysilari $(1, 1), (1, 2), (2, 1), (1, -1)$ va $(2, 2)$ juftliklarining har birini o’z ichiga oladi?

*Eslatma: 1-4 misollardagi munosabatlardan farqli o’laroq, bular cheksiz to’plamdagi munosabatlardir.*

***Yechim:*** $(1, 1)$ juftligi $R_1, R_3, R_4$ va $R_6$ ga tegishli; $(1, 2)$ juftligi $R_1$ va $R_6$ ga tegishli; $(2, 1)$ juftligi $R_2, R_5$ va $R_6$ ga tegishli; $(1, -1)$ juftligi $R_2, R_3$ va $R_6$ ga tegishli; va nihoyat, $(2, 2)$ juftligi $R_1, R_3$ va $R_4$ ga tegishli.

---

Chekli to’plamdagi munosabatlar sonini aniqlash qiyin emas, chunki $A$ to’plamdagi munosabat shunchaki $A \times A$ ning qism to’plamidir.

<a id="M14-L-EX-14.1-06"></a>
**MISOL 6**

$n$ ta elementdan iborat to’plamda nechta munosabat mavjud?

***Yechim:*** $A$ to’plamdagi munosabat $A \times A$ ning qism to’plamidir. $A$ to’plam $n$ ta elementga ega bo’lganda $A \times A$ to’plami $n^2$ ta elementga ega bo’lganligi hamda $m$ ta elementli to’plamning $2^m$ ta qism to’plami mavjudligi sababli, $A \times A$ ning $2^{n^2}$ ta qism to’plami mavjud. Demak, $n$ ta elementdan iborat to’plamda $2^{n^2}$ ta munosabat mavjud. Masalan, $\{a, b, c\}$ to’plamida $2^{3^2} = 2^9 = 512$ ta munosabat bor.

---

### 14.1.4 Munosabatlarning xossalari <a id="M14-L-14.1.4"></a>

To’plamdagi munosabatlarni tasniflash uchun bir nechta xususiyatlardan foydalaniladi. Biz bu yerda ularning eng muhimlarini kiritamiz.

Ba’zi munosabatlarda element doimo o’zi bilan bog’langan bo’ladi. Masalan, $R$ barcha insonlar to’plamidagi munosabat bo’lib, xuddi bir xil ona va otaga ega bo’lgan $(x, y)$ juftliklaridan iborat bo’lsin. U holda har bir $x$ inson uchun $xRx$ o’rinli bo’ladi.

<a id="M14-L-DEF-14.1-03"></a>
> **Ta'rif 3.**
>
> Agar har bir $a \in A$ elementi uchun $(a, a) \in R$ bo’lsa, $A$ to’plamdagi $R$ munosabati **refleksiv** (qaytuvchi) deb ataladi.
>


*Eslatma:* Kvantorlardan foydalanib ko’rishimiz mumkinki, agar muloqot olami $A$ dagi barcha elementlar to’plami bo’lganda $\forall a ((a, a) \in R)$ bo’lsa, $A$ to’plamdagi $R$ munosabati refleksiv bo’ladi.

Biz ko’ramizki, agar $A$ ning har bir elementi o’ziga bog’langan bo’lsa, u holda $A$ dagi munosabat refleksiv hisoblanadi. 7-9 misollar refleksiv munosabat tushunchasini yoritib beradi.

<a id="M14-L-EX-14.1-07"></a>
**MISOL 7**

$\{1, 2, 3, 4\}$ to’plamidagi quyidagi munosabatlarni ko’rib chiqing: $$\begin{aligned}
    R_1 &= \{(1, 1), (1, 2), (2, 1), (2, 2), (3, 4), (4, 1), (4, 4)\}, \\
    R_2 &= \{(1, 1), (1, 2), (2, 1)\}, \\
    R_3 &= \{(1, 1), (1, 2), (1, 4), (2, 1), (2, 2), (3, 3), (4, 1), (4, 4)\}, \\
    R_4 &= \{(2, 1), (3, 1), (3, 2), (4, 1), (4, 2), (4, 3)\}, \\
    R_5 &= \{(1, 1), (1, 2), (1, 3), (1, 4), (2, 2), (2, 3), (2, 4), \\
        &\qquad (3, 3), (3, 4), (4, 4)\}, \\
    R_6 &= \{(3, 4)\}.
\end{aligned}$$ Ushbu munosabatlarning qaysilari refleksiv?

***Yechim:*** $R_3$ va $R_5$ munosabatlari refleksiv, chunki ularning ikkalasi ham $(a, a)$ shaklidagi barcha juftliklarni, ya’ni $(1, 1), (2, 2), (3, 3)$ va $(4, 4)$ larni o’z ichiga oladi. Boshqa munosabatlar refleksiv emas, chunki ular ushbu barcha tartiblangan juftliklarga ega emas. Xususan, $R_1, R_2, R_4$ va $R_6$ refleksiv emas, chunki $(3, 3)$ bu munosabatlarning birortasiga ham tegishli emas.

---

<a id="M14-L-EX-14.1-08"></a>
**MISOL 8**

5-misoldagi qaysi munosabatlar refleksiv?

***Yechim:*** 5-misoldagi refleksiv munosabatlar $R_1$ (chunki har bir $a$ butun son uchun $a \le a$), $R_3$ va $R_4$ dir. Ushbu misoldagi boshqa har bir munosabat uchun munosabatga tegishli bo’lmagan $(a, a)$ shaklidagi juftlikni topish oson. (Buni tekshirish o’quvchiga mashq sifatida qoldiriladi.)

---

<a id="M14-L-EX-14.1-09"></a>
**MISOL 9**

Musbat butun sonlar to’plamidagi ,,bo’linadi” (divides) munosabati refleksivmi?

***Yechim:*** Har doim $a$ musbat butun son bo’lganda $a \mid a$ bo’lganligi sababli, ,,bo’linadi” munosabati refleksivdir. (E’tibor bering, agar biz musbat butun sonlar to’plamini barcha butun sonlar to’plami bilan almashtirsak, munosabat refleksiv bo’lmay qoladi, chunki ta’rifga ko’ra $0$ soni $0$ ni bo’lmaydi.)

---

Ba’zi munosabatlarda bir element ikkinchisiga shunday bog’lanadiki, faqat va faqat ikkinchi element ham birinchi elementga bog’langan bo’lsagina. Sizning maktabingizda o’qiydigan va kamida bitta umumiy darsga ega bo’lgan talabalar $(x, y)$ juftliklaridan iborat munosabat ushbu xususiyatga ega. Boshqa munosabatlar shunday xususiyatga egaki, agar bir element ikkinchisiga bog’langan bo’lsa, unda ikkinchi element birinchisiga bog’lanmagan bo’ladi. Sizning maktabingizdagi $x$ va $y$ talabalardan iborat bo’lib, $x$ ning o’rtacha bali (GPA) $y$ nikidan yuqori bo’lgan $(x, y)$ juftliklari munosabati shu xususiyatni o’zida aks ettiradi.

<a id="M14-L-DEF-14.1-04"></a>
> **Ta'rif 4.**
>
> Agar barcha $a, b \in A$ uchun qachonki $(a, b) \in R$ bo’lganda doimo $(b, a) \in R$ o’rinli bo’lsa, $A$ to’plamdagi $R$ munosabati **simmetrik** deyiladi. Barcha $a, b \in A$ uchun agar $(a, b) \in R$ va $(b, a) \in R$ ekanligidan doim $a = b$ kelib chiqsa, $A$ to’plamdagi $R$ munosabati **antisimmetrik** deyiladi.
>


*Eslatma:* Kvantorlar orqali ko’rishimiz mumkinki, $A$ to’plamdagi $R$ munosabati simmetrik bo’ladi agar $\forall a \forall b ((a, b) \in R \rightarrow (b, a) \in R)$ o’rinli bo’lsa. Xuddi shunday, $A$ to’plamdagi $R$ munosabati antisimmetrik bo’ladi agar $\forall a \forall b (((a, b) \in R \wedge (b, a) \in R) \rightarrow (a = b))$ o’rinli bo’lsa.

Boshqacha aytganda, munosabat faqat va faqat $a$ ning $b$ ga bog’langanligi doimo $b$ ning $a$ ga bog’langanligini taqozo etsagina simmetrik bo’ladi. Masalan, ,,tenglik” munosabati simmetrikdir, chunki $a = b$ faqat va faqat $b = a$ bo’lganda o’rinli bo’ladi.

Munosabat antisimmetrik bo’ladi faqat va faqat $a \ne b$ bo’lgan har qanday farqli $a$ va $b$ elementlari uchun ikkalasi ham bir-biriga qarama-qarshi tartibda bog’langan holat mavjud bo’lmasagina. Ya’ni, ham $a$ ni $b$ ga, ham $b$ ni $a$ ga bog’lashning yagona yo’li bu $a$ va $b$ larning aynan bitta element bo’lishidir. Masalan, ,,kichik yoki teng” munosabati antisimmetrikdir. Buni ko’rish uchun, $a \le b$ va $b \le a$ shartlardan $a = b$ kelib chiqishiga e’tibor bering. *Simmetrik* va *antisimmetrik* atamalari bir-biriga qarama-qarshi (ziddiyatli) ma’noda ishlatilmaydi, chunki munosabat bu ikkala xususiyatga bir vaqtda ega bo’lishi yoki ikkalasi ham unda bo’lmasligi mumkin (10-mashqqa qarang). Munosabat bir vaqtning o’zida ham simmetrik, ham antisimmetrik bo’lolmaydi agar unda $a \ne b$ bo’lgan ba’zi $(a, b)$ juftliklar mavjud bo’lsa.

*Eslatma:* $n$ ta elementga ega to’plamdagi mavjud $2^{n^2}$ ta munosabatning nisbatan oz qismi simmetrik yoki antisimmetrik bo’lishiga qaramay (buni hisoblash usullari orqali isbotlash mumkin), ko’plab muhim munosabatlar ushbu xususiyatlarning biriga ega bo’ladi. (49-mashqqa qarang.)

<a id="M14-L-EX-14.1-10"></a>
**MISOL 10**

7-misoldagi qaysi munosabatlar simmetrik va qaysilari antisimmetrik?

***Yechim:*** $R_2$ va $R_3$ munosabatlari simmetrikdir, chunki har bir holatda $(a, b)$ qachon munosabatga tegishli bo’lsa, $(b, a)$ ham tegishli bo’ladi. $R_2$ uchun tekshirish kerak bo’lgan yagona narsa bu ikkala $(2, 1)$ va $(1, 2)$ munosabatda ekanligidir. $R_3$ uchun ham $(1, 2)$ va $(2, 1)$ munosabatga tegishli ekanligini, hamda $(1, 4)$ va $(4, 1)$ ham tegishli ekanligini tekshirish kerak. Qolgan munosabatlarning hech biri simmetrik emasligini o’quvchi mustaqil tekshirib ko’rishi lozim. Buning uchun munosabatda mavjud bo’lgan, lekin $(b, a)$ si mavjud bo’lmagan qandaydir $(a, b)$ juftlikni topish kerak.

$R_4, R_5$ va $R_6$ munosabatlarning barchasi antisimmetrikdir. Ushbu munosabatlarning har birida $(a, b)$ va $(b, a)$ larning ikkalasi ham munosabatga tegishli bo’ladigan $a \ne b$ shartni qanoatlantiruvchi hecham a va b elementlari juftligi yo’q. Qolgan munosabatlarning hech biri antisimmetrik emasligini o’quvchi tekshirib ko’rishi kerak. Bunga $a \ne b$ bo’lgan holatda $(a, b)$ va $(b, a)$ ning ikkalasi ham munosabatga tegishli bo’ladigan $(a, b)$ juftlikni topish orqali erishiladi.

---

<a id="M14-L-EX-14.1-11"></a>
**MISOL 11**

5-misoldagi qaysi munosabatlar simmetrik va qaysilari antisimmetrik?

***Yechim:*** $R_3, R_4$ va $R_6$ munosabatlari simmetrik. $R_3$ simmetrik, chunki agar $a = b$ yoki $a = -b$ bo’lsa, u holda $b = a$ yoki $b = -a$ o’rinli bo’ladi. $R_4$ simmetrik, chunki $a = b$ ekanligidan $b = a$ ekanligi kelib chiqadi. $R_6$ simmetrik, chunki $a + b \le 3$ ekanligidan $b + a \le 3$ kelib chiqadi. o’quvchi boshqa munosabatlarning hech biri simmetrik emasligini tekshirib ko’rishi lozim.

$R_1, R_2, R_4$ va $R_5$ munosabatlari antisimmetrik. $R_1$ antisimmetrik, chunki $a \le b$ va $b \le a$ tengsizliklaridan $a = b$ ekanligi kelib chiqadi. $R_2$ antisimmetrik, chunki bir vaqtning o’zida $a > b$ va $b > a$ bo’lishi mumkin emas. $R_4$ antisimmetrik, chunki ikki element faqat va faqat o’zaro teng bo’lsagina $R_4$ orqali bir-biriga bog’lanadi. $R_5$ antisimmetrik, chunki bir vaqtning o’zida $a = b + 1$ va $b = a + 1$ bo’lishi mumkin emas. Qolgan munosabatlarning hech biri antisimmetrik emasligini tekshirib ko’rishingiz mumkin.

---

<a id="M14-L-EX-14.1-12"></a>
**MISOL 12**

Musbat butun sonlar to’plamidagi ,,bo’linadi” munosabati simmetrikmi? U antisimmetrikmi?

***Yechim:*** Bu munosabat simmetrik emas, chunki $1 \mid 2$, lekin $2$ soni $1$ ni bo’lmaydi. Biroq, u antisimmetrikdir. Buni ko’rish uchun, agar $a$ va $b$ musbat butun sonlar bo’lib $a \mid b$ va $b \mid a$ bo’lsa, u holda $a = b$ bo’lishiga e’tibor qarating (buni tekshirish o’quvchiga mashq sifatida qoldiriladi).

---

$R$ munosabat sizning maktabingizdagi talabalarning barcha $(x, y)$ juftliklaridan iborat bo’lsin, qachonki $x$ o’quvchi $y$ dan ko’proq kreditlar to’plagan bo’lsa. Faraz qilaylik, $x$ o’quvchi $y$ ga bog’langan va $y$ o’quvchi $z$ ga bog’langan. Bu shuni anglatadiki, $x$ o’quvchi $y$ dan ko’proq kreditlar olgan va $y$ o’quvchi $z$ dan ko’proq kreditlar olgan. Biz xulosa qilishimiz mumkinki, $x$ o’quvchi $z$ dan ko’proq kredit olgan, demak $x$ o’quvchi $z$ ga bog’liq bo’ladi. Biz ko’rsatgan narsamiz $R$ ning **tranzitivlik** xususiyatiga ega ekanligidir va u quyidagicha ta’riflanadi.

<a id="M14-L-DEF-14.1-05"></a>
> **Ta'rif 5.**
>
> $A$ to’plamdagi $R$ munosabati **tranzitiv** (o’tuvchi) deyiladi, agar barcha $a, b, c \in A$ uchun qachonki $(a, b) \in R$ va $(b, c) \in R$ bo’lganda, doim $(a, c) \in R$ o’rinli bo’lsa.
>


*Eslatma:* Kvantorlardan foydalanib biz ko’rishimiz mumkinki, $A$ to’plamdagi $R$ munosabati tranzitiv bo’lishi uchun $\forall a \forall b \forall c (((a, b) \in R \wedge (b, c) \in R) \rightarrow (a, c) \in R)$ shart bajarilishi kerak.

<a id="M14-L-EX-14.1-13"></a>
**MISOL 13**

7-misoldagi qaysi munosabatlar tranzitiv?

***Yechim:*** $R_4, R_5$ va $R_6$ tranzitivdir. Ushbu munosabatlarning har biri uchun qachonki $(a, b)$ va $(b, c)$ shu munosabatga tegishli bo’lsa, unda $(a, c)$ ham unga tegishli bo’lishini tekshirish orqali uning tranzitiv ekanligini ko’rsatishimiz mumkin. Masalan, $R_4$ tranzitivdir, chunki $(3, 2)$ va $(2, 1)$, $(4, 2)$ va $(2, 1)$, $(4, 3)$ va $(3, 1)$, shuningdek $(4, 3)$ va $(3, 2)$ lar yagona shunday juftliklar to’plamlaridir va bu holda $(3, 1), (4, 1)$ hamda $(4, 2)$ lar $R_4$ ga tegishlidir. o’quvchi $R_5$ va $R_6$ ning ham tranzitiv ekanligini tekshirishi mumkin.

$R_1$ tranzitiv emas, chunki $(3, 4)$ va $(4, 1)$ lar $R_1$ ga tegishli, ammo $(3, 1)$ tegishli emas. $R_2$ tranzitiv emas, chunki $(2, 1)$ va $(1, 2)$ lar $R_2$ ga tegishli, ammo $(2, 2)$ tegishli emas. $R_3$ tranzitiv emas, chunki $(4, 1)$ va $(1, 2)$ lar $R_3$ ga tegishli, ammo $(4, 2)$ tegishli emas.

---

<a id="M14-L-EX-14.1-14"></a>
**MISOL 14**

5-misoldagi qaysi munosabatlar tranzitiv?

***Yechim:*** $R_1, R_2, R_3$ va $R_4$ munosabatlari tranzitiv. $R_1$ tranzitiv, chunki $a \le b$ va $b \le c$ shartlari $a \le c$ ni taqozo qiladi. $R_2$ tranzitiv, chunki $a > b$ va $b > c$ shartlari $a > c$ ni bildiradi. $R_3$ tranzitiv, chunki $a = \pm b$ va $b = \pm c$ dan $a = \pm c$ ekanligi kelib chiqadi. $R_4$ aniq tranzitiv bo’lib, buni o’quvchi mustaqil tekshirishi lozim.

$R_5$ tranzitiv emas, chunki $(2, 1)$ va $(1, 0)$ lar $R_5$ ga tegishli, ammo $(2, 0)$ unga tegishli emas. $R_6$ ham tranzitiv emas, chunki $(2, 1)$ va $(1, 2)$ lar $R_6$ ga tegishli, ammo $(2, 2)$ tegishli emas.

---

<a id="M14-L-EX-14.1-15"></a>
**MISOL 15**

Musbat butun sonlar to’plamidagi ,,bo’linadi” munosabati tranzitivmi?

***Yechim:*** Aytaylik, $a$ soni $b$ ni bo’ladi va $b$ soni $c$ ni bo’ladi. U holda shunday $k$ va $l$ musbat butun sonlar mavjudki, $b = ak$ va $c = bl$ bo’ladi. Demak, $c = a(kl)$, shuning uchun $a$ soni $c$ ni bo’ladi. Bundan kelib chiqadiki, ushbu munosabat tranzitivdir.

---

Aniq belgilangan xususiyatlarga ega bo’lgan munosabatlar sonini aniqlash uchun biz hisoblash (sanoq) usullaridan foydalanishimiz mumkin. Muayyan xususiyatga ega bo’lgan munosabatlar sonini hisoblash ushbu xususiyat $n$ ta elementga ega to’plamdagi barcha munosabatlar to’plamida qanchalik keng tarqalganligi haqida ma’lumot beradi.

<a id="M14-L-EX-14.1-16"></a>
**MISOL 16**

$n$ ta elementdan iborat to’plamda nechta refleksiv munosabat mavjud?

***Yechim:*** $A$ to’plamdagi $R$ munosabat $A \times A$ ning qism to’plamidir. Binobarin, munosabat $A \times A$ dagi barcha $n^2$ ta tartiblangan juftliklardan qaysilari $R$ ga tegishli ekanligini ko’rsatish orqali aniqlanadi. Biroq, agar $R$ refleksiv bo’lsa, $a \in A$ bo’lgandagi har bir $n$ ta $(a, a)$ tartiblangan juftliklar $R$ tarkibida bo’lishi majburiydir. $a \ne b$ bo’lgan holatdagi qolgan $n(n-1)$ ta $(a, b)$ tartiblangan juftliklarning har biri $R$ ga tegishli bo’lishi ham, bo’lmasligi ham mumkin. Demak, ko’paytirish qoidasiga ko’ra (hisoblash qoidasi) aynan $2^{n(n-1)}$ ta refleksiv munosabatlar mavjud [bu $a \ne b$ bo’lganda, har bir $(a, b)$ element $R$ ga tegishli yoki yo’qligini tanlash usullari sonidir].

---

### 14.1.5 Munosabatlarni birlashtirish <a id="M14-L-14.1.5"></a>

$A$ dan $B$ ga bo’lgan munosabatlar $A \times B$ ning qism to’plamlari bo’lganligi sababli, $A$ dan $B$ ga bo’lgan ikkita munosabatni ikkita to’plamni qanday birlashtirish mumkin bo’lsa, shunday usulda birlashtirish mumkin. Buni 17–19-misollarda ko’rib chiqamiz.

<a id="M14-L-EX-14.1-17"></a>
**MISOL 17**

$A = \{1, 2, 3\}$ va $B = \{1, 2, 3, 4\}$ bo’lsin. $R_1 = \{(1, 1), (2, 2), (3, 3)\}$ va $R_2 = \{(1, 1), (1, 2), (1, 3), (1, 4)\}$ munosabatlarini birlashtirib quyidagilarni olishimiz mumkin: $$\begin{aligned}
    R_1 \cup R_2 &= \{(1, 1), (1, 2), (1, 3), (1, 4), (2, 2), (3, 3)\}, \\
    R_1 \cap R_2 &= \{(1, 1)\}, \\
    R_1 - R_2 &= \{(2, 2), (3, 3)\}, \\
    R_2 - R_1 &= \{(1, 2), (1, 3), (1, 4)\}.
\end{aligned}$$

---

<a id="M14-L-EX-14.1-18"></a>
**MISOL 18**

$A$ va $B$ mos ravishda maktabdagi barcha talabalar va barcha kurslar to’plami bo’lsin. Faraz qilaylik, $R_1$ barcha $(a, b)$ tartiblangan juftliklardan iborat bo’lib, bu yerda $a$ talaba $b$ kursni o’qigan, $R_2$ esa barcha $(a, b)$ tartiblangan juftliklardan iborat bo’lib, bu yerda $a$ talaba bitirishi uchun $b$ kursni o’qishi shart. $R_1 \cup R_2$, $R_1 \cap R_2$, $R_1 \oplus R_2$, $R_1 - R_2$ va $R_2 - R_1$ munosabatlari nimani anglatadi?

***Yechim:*** $R_1 \cup R_2$ munosabati $a$ talaba $b$ kursni o’qigan yoki bitirishi uchun $b$ kursni o’qishi kerak bo’lgan holatlarni, $R_1 \cap R_2$ esa $a$ talaba bitirishi uchun zarur bo’lgan $b$ kursni o’qib bo’lgan holatlarni o’z ichiga oladi. Shuningdek, $R_1 \oplus R_2$ munosabati $a$ talaba $b$ kursni o’qigan lekin bitirishi uchun zarur bo’lmagan, yoki bitirishi uchun kerak bo’lgan lekin hali o’qimagan kurslar juftliklaridan iborat. $R_1 - R_2$ to’plami $a$ talaba o’qigan, lekin bitirish uchun majburiy bo’lmagan $b$ kurslarni bildiradi (ya’ni $b$ ixtiyoriy kurs). $R_2 - R_1$ to’plami esa $a$ talaba bitirish uchun o’qishi shart bo’lgan, ammo hali o’qimagan kurslarni ifodalaydi.

---

<a id="M14-L-EX-14.1-19"></a>
**MISOL 19**

$R_1$ haqiqiy sonlar to’plamidagi ,,kichik” munosabati, $R_2$ esa haqiqiy sonlar to’plamidagi ,,katta” munosabati bo’lsin, ya’ni $R_1 = \{(x, y) \mid x < y\}$ va $R_2 = \{(x, y) \mid x > y\}$. U holda $R_1 \cup R_2$, $R_1 \cap R_2$, $R_1 - R_2$, $R_2 - R_1$ va $R_1 \oplus R_2$ nimalarga teng?

***Yechim:*** Ta’kidlash joizki, $(x, y) \in R_1 \cup R_2$ bo’ladi faqat va faqat qachonki $(x, y) \in R_1$ yoki $(x, y) \in R_2$ bo’lsa. Binobarin, $(x, y) \in R_1 \cup R_2$ bo’ladi faqat va faqat qachonki $x < y$ yoki $x > y$ bo’lsa. $x < y$ yoki $x > y$ sharti $x \ne y$ sharti bilan bir xil bo’lganligi sababli, $R_1 \cup R_2 = \{(x, y) \mid x \ne y\}$ kelib chiqadi. Boshqacha qilib aytganda, ,,kichik” va ,,katta” munosabatlarining birlashmasi ,,teng emas” munosabatidir.

Keyingi o’rinda, bir vaqtning o’zida ham $x < y$ ham $x > y$ bo’lishi mumkin bo’lmagani uchun $(x, y)$ juftligi ham $R_1$ ham $R_2$ ga tegishli bo’lishi imkonsiz ekanligini qayd etamiz. Demak, $R_1 \cap R_2 = \emptyset$. Shuningdek, ko’ramizki, $R_1 - R_2 = R_1$, $R_2 - R_1 = R_2$ va $R_1 \oplus R_2 = R_1 \cup R_2 - R_1 \cap R_2 = \{(x, y) \mid x \ne y\}$.

---

Munosabatlarni funksiyalar kompozitsiyasiga o’xshash tarzda ham birlashtirish mumkin.

<a id="M14-L-DEF-14.1-06"></a>
> **Ta'rif 6.**
>
> $R$ $A$ to’plamdan $B$ to’plamga bo’lgan munosabat va $S$ $B$ to’plamdan $C$ to’plamga bo’lgan munosabat bo’lsin. $R$ va $S$ ning **kompozitsiyasi** shunday $(a, c)$ tartiblangan juftliklardan iborat munosabatki, bu yerda $a \in A, c \in C$ va $(a, b) \in R$ hamda $(b, c) \in S$ shartini qanoatlantiruvchi qandaydir $b \in B$ element mavjud. Biz $R$ va $S$ ning kompozitsiyasini $S \circ R$ orqali belgilaymiz.
>


<a id="M14-L-EX-14.1-20"></a>
**MISOL 20**

$R$ munosabat $\{1, 2, 3\}$ to’plamdan $\{1, 2, 3, 4\}$ to’plamga $R = \{(1, 1), (1, 4), (2, 3), (3, 1), (3, 4)\}$ orqali va $S$ munosabat $\{1, 2, 3, 4\}$ to’plamdan $\{0, 1, 2\}$ to’plamga $S = \{(1, 0), (2, 0), (3, 1), (3, 2), (4, 1)\}$ orqali aniqlangan bo’lsa, $R$ va $S$ ning kompozitsiyasi nima bo’ladi?

***Yechim:*** $S \circ R$ munosabati $R$ dagi va $S$ dagi barcha tartiblangan juftliklardan foydalangan holda quriladi, qachonki $R$ dagi juftlikning ikkinchi elementi $S$ dagi juftlikning birinchi elementiga mos kelsa. Masalan, $R$ dagi $(2, 3)$ va $S$ dagi $(3, 1)$ juftliklari $S \circ R$ dagi $(2, 1)$ juftligini hosil qiladi. Barcha qatnashuvchi juftliklarni hisoblab, quyidagini topamiz: $$S \circ R = \{(1, 0), (1, 1), (2, 1), (2, 2), (3, 0), (3, 1)\}.$$ 14.1.3-rasmda ushbu kompozitsiya qanday topilishi tasvirlangan. Tasvirda biz chapdagi elementlardan eng o’ngdagi elementlarga o’rtadagi element orqali ikkita yo’naltirilgan qirra bilan o’tuvchi barcha yo’llarni tekshiramiz.

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p><span class="math display">$$\begin{aligned}
            1 \to 1 \to 0 &amp;\implies (1, 0) \\
            1 \to 4 \to 1 &amp;\implies (1, 1) \\
            2 \to 3 \to 1 &amp;\implies (2, 1) \\
            2 \to 3 \to 2 &amp;\implies (2, 2) \\
            3 \to 1 \to 0 &amp;\implies (3, 0) \\
            3 \to 4 \to 1 &amp;\implies (3, 1)
        
\end{aligned}$$</span></p>
<p>
<a id="M14-L-FIG-14.1.3"></a>
*Rasm 14.1.3: <span class="math inline"><em>S</em> ∘ <em>R</em></span> ni qurish.*
</p>
</figure>

<a id="M14-L-EX-14.1-21"></a>
**MISOL 21**

**Ota-ona munosabatini o’zi bilan kompozitsiya qilish.** Barcha insonlar to’plamida $R$ munosabati berilgan bo’lsin, agar $a$ inson $b$ insonning ota-onasi bo’lsa $(a, b) \in R$ o’rinli bo’ladi. U holda $(a, c) \in R \circ R$ o’rinli bo’ladi faqat va faqat qachonki shunday $b$ inson topilsaki, uning uchun $(a, b) \in R$ va $(b, c) \in R$ bo’lsa; ya’ni, faqat va faqat shunday $b$ shaxs mavjud bo’lsaki, $a$ shaxs $b$ ning ota-onasi va $b$ shaxs $c$ ning ota-onasi bo’lsagina. Boshqacha qilib aytganda, $(a, c) \in R \circ R$ o’rinli bo’ladi faqat va faqat qachonki $a$ inson $c$ insonning bobosi/buvisi bo’lsagina.

---

<a id="M14-L-DEF-14.1-07"></a>
> **Ta'rif 7.**
>
> $R$ munosabatining darajalari ikki munosabat kompozitsiyasi ta’rifidan kelib chiqib rekursiv aniqlanishi mumkin. $A$ to’plamdagi $R$ munosabat berilgan bo’lsin. $R^n$ darajalar, $n=1, 2, 3, \dots$ uchun $R^1 = R$ va $R^{n+1} = R^n \circ R$ tarzida rekursiv ta’riflanadi.
>


Ta’rifdan ko’rinib turibdiki, $R^2 = R \circ R$, $R^3 = R^2 \circ R = (R \circ R) \circ R$, va hokazo.

<a id="M14-L-EX-14.1-22"></a>
**MISOL 22**

$R = \{(1, 1), (2, 1), (3, 2), (4, 3)\}$ bo’lsin. $R^n$, $n=2, 3, 4, \dots$ darajalarini toping.

***Yechim:*** $R^2 = R \circ R$ bo’lganligi sababli, $R^2 = \{(1, 1), (2, 1), (3, 1), (4, 2)\}$ ekanligini topamiz. Bundan tashqari, $R^3 = R^2 \circ R$ bo’lganligi uchun $R^3 = \{(1, 1), (2, 1), (3, 1), (4, 1)\}$ ga ega bo’lamiz. Qo’shimcha hisoblashlar shuni ko’rsatadiki, $R^4$ ham $R^3$ bilan bir xil, ya’ni $R^4 = \{(1, 1), (2, 1), (3, 1), (4, 1)\}$. Bundan shuningdek, $n=5, 6, 7, \dots$ uchun $R^n = R^3$ ekanligi kelib chiqadi.

---

Quyidagi teorema tranzitiv munosabatning darajalari xuddi shu munosabatning qism to’plamlari ekanligini ko’rsatadi.

**1-TEOREMA** $A$ to’plamdagi $R$ munosabati tranzitiv bo’ladi faqat va faqat qachonki $n=1, 2, 3, \dots$ uchun $R^n \subseteq R$ bo’lsa.

*Isbot:* Avval teoremaning ,,agar” (if) qismini isbotlaymiz. Faraz qilaylik, $n=1, 2, 3, \dots$ uchun $R^n \subseteq R$ bo’lsin. Xususan, $R^2 \subseteq R$. Buning $R$ ni tranzitiv qilishini ko’rsatish uchun e’tibor beringki, agar $(a, b) \in R$ va $(b, c) \in R$ bo’lsa, u holda kompozitsiya ta’rifiga ko’ra $(a, c) \in R^2$ bo’ladi. $R^2 \subseteq R$ bo’lganligi sababli, bu $(a, c) \in R$ ekanligini anglatadi. Demak, $R$ tranzitivdir.

Teoremaning ,,faqat qachonki” (only if) qismini isbotlash uchun matematik induksiyadan foydalanamiz. E’tibor qiling, teoremaning bu qismi $n=1$ holatida o’z-o’zidan trivial (ravshan) tarzda o’rinlidir. Musbat butun son $n$ uchun $R^n \subseteq R$ deb faraz qilamiz. Bu bizning induktiv farazimizdir. Induktiv qadamni yakunlash uchun bu shartdan $R^{n+1}$ ning ham $R$ ning qism to’plami ekanligi kelib chiqishini ko’rsatishimiz kerak. Buni ko’rsatish uchun faraz qilamizki, $(a, b) \in R^{n+1}$. Unda, $R^{n+1} = R^n \circ R$ bo’lganligi sababli, $A$ da shunday $x \in A$ element mavjud bo’ladiki, uning uchun $(a, x) \in R$ va $(x, b) \in R^n$ shartlari o’rinli bo’ladi. $R^n \subseteq R$ degan induktiv farazdan kelib chiqadiki, $(x, b) \in R$ ga tegishli. Qolaversa, $R$ tranzitiv bo’lganligi va $(a, x) \in R$ hamda $(x, b) \in R$ ekanligi ma’lum bo’lgani sababli, bundan $(a, b) \in R$ kelib chiqadi. Bu esa $R^{n+1} \subseteq R$ ekanligini isbotlaydi va shu bilan isbot yakunlanadi.

### 14.1.6 Mashqlar <a id="M14-L-14.1.6"></a>

1.  $A=\{0, 1, 2, 3, 4\}$ dan $B=\{0, 1, 2, 3\}$ ga bo’lgan $R$ munosabatidagi tartiblangan juftliklar ro’yxatini yozing, bu yerda $(a, b) \in R$ bo’ladi faqat va faqat qachonki:

    1.  $a = b$.

    2.  $a + b = 4$.

    3.  $a > b$.

    4.  $a \mid b$.

    5.  $\gcd(a, b) = 1$.

    6.  $\operatorname{lcm}(a, b) = 2$.

2.  1.  $\{1, 2, 3, 4, 5, 6\}$ to’plamidagi $R = \{(a, b) \mid a \text{ bo'luvchisi } b\}$ munosabatidagi barcha tartiblangan juftliklarni yozing.

    2.  4-misolda qilingani kabi bu munosabatni grafik ko’rinishida tasvirlang.

    3.  4-misolda qilingani kabi bu munosabatni jadval shaklida tasvirlang.

3.  $\{1, 2, 3, 4\}$ to’plamidagi quyidagi munosabatlarning har biri uchun uning refleksiv, simmetrik, antisimmetrik va tranzitiv ekanligini aniqlang.

    1.  $\{(2, 2), (2, 3), (2, 4), (3, 2), (3, 3), (3, 4)\}$

    2.  $\{(1, 1), (1, 2), (2, 1), (2, 2), (3, 3), (4, 4)\}$

    3.  $\{(2, 4), (4, 2)\}$

    4.  $\{(1, 2), (2, 3), (3, 4)\}$

    5.  $\{(1, 1), (2, 2), (3, 3), (4, 4)\}$

    6.  $\{(1, 3), (1, 4), (2, 3), (2, 4), (3, 1), (3, 4)\}$

4.  Barcha insonlar to’plamidagi $R$ munosabatining refleksiv, simmetrik, antisimmetrik va/yoki tranzitivligini aniqlang, bu yerda $(a, b) \in R$ faqat va faqat qachonki:

    1.  $a$ inson $b$ dan baland bo’lsa.

    2.  $a$ va $b$ insonlar bitta kunda tug’ilgan bo’lsa.

    3.  $a$ insonning ismi $b$ niki bilan bir xil bo’lsa.

    4.  $a$ va $b$ larning umumiy bobosi yoki buvisi bo’lsa.

5.  Barcha Veb-sahifalar to’plamidagi $R$ munosabati refleksiv, simmetrik, antisimmetrik va/yoki tranzitiv ekanligini aniqlang, bu yerda $(a, b) \in R$ faqat va faqat qachonki:

    1.  Veb-sahifa $a$ ga tashrif buyurgan har bir kishi shuningdek Veb-sahifa $b$ ga ham tashrif buyurgan bo’lsa.

    2.  Veb-sahifa $a$ va Veb-sahifa $b$ da umuman umumiy havolalar (links) bo’lmasa.

    3.  Veb-sahifa $a$ va Veb-sahifa $b$ da kamida bitta umumiy havola bo’lsa.

    4.  Veb-sahifa $a$ va Veb-sahifa $b$ ning ikkalasiga ham havolalar mavjud bo’lgan yana biror Veb-sahifa mavjud bo’lsa.

6.  Haqiqiy sonlar to’plamidagi $R$ munosabati refleksiv, simmetrik, antisimmetrik va/yoki tranzitiv ekanligini aniqlang, bu yerda $(x, y) \in R$ faqat va faqat qachonki:

    1.  $x + y = 0$.

    2.  $x = \pm y$.

    3.  $x - y$ ratsional son bo’lsa.

    4.  $x = 2y$.

    5.  $xy \ge 0$.

    6.  $xy = 0$.

    7.  $x = 1$.

    8.  $x = 1$ yoki $y = 1$.

7.  Butun sonlar to’plamidagi $R$ munosabati refleksiv, simmetrik, antisimmetrik va/yoki tranzitiv ekanligini aniqlang, bu yerda $(x, y) \in R$ faqat va faqat qachonki:

    1.  $x \ne y$.

    2.  $xy \ge 1$.

    3.  $x = y + 1$ yoki $x = y - 1$.

    4.  $x \equiv y \pmod 7$.

    5.  $x$ soni $y$ ning karralisi bo’lsa.

    6.  $x$ va $y$ ikkalasi ham manfiy yoki ikkalasi ham manfiy bo’lmagan bo’lsa.

    7.  $x = y^2$.

    8.  $x \ge y^2$.

8.  Bo’sh bo’lmagan $S$ to’plamdagi bo’sh munosabat $R = \emptyset$ simmetrik va tranzitiv ekanligini, ammo refleksiv emasligini isbotlang.

9.  Bo’sh to’plam $S = \emptyset$ dagi bo’sh munosabat $R = \emptyset$ refleksiv, simmetrik va tranzitiv ekanligini ko’rsating.

10. Quyidagi xususiyatlarga ega bo’lgan to’plamdagi munosabatga misol keltiring:

    1.  ham simmetrik, ham antisimmetrik.

    2.  na simmetrik, na antisimmetrik.

    *$A$ to’plamdagi $R$ munosabati **irrefleksiv** deyiladi, agar har bir $a \in A$ uchun $(a, a) \notin R$ bo’lsa. Ya’ni, $A$ dagi hech bir element o’ziga bog’lanmagan bo’lsagina $R$ irrefleksiv hisoblanadi.*

11. 3-mashqdagi qaysi munosabatlar irrefleksiv?

12. 4-mashqdagi qaysi munosabatlar irrefleksiv?

13. 5-mashqdagi qaysi munosabatlar irrefleksiv?

14. 6-mashqdagi qaysi munosabatlar irrefleksiv?

15. To’plamdagi munosabat bir vaqtning o’zida ham refleksiv, ham irrefleksiv bo’lmasligi mumkinmi?

16. Munosabat irrefleksiv bo’lishi nimani anglatishini ifodalash uchun kvantorlardan foydalaning.

17. Barcha insonlar to’plamidagi irrefleksiv munosabatga misol keltiring.

    *$R$ munosabati **asimmetrik** deyiladi, agar $(a, b) \in R$ munosabati $(b, a) \notin R$ ni taqozo etsa. 18-24 mashqlar asimmetrik munosabat tushunchasini o’rganadi. 22-mashq asimmetriya va antisimmetriya orasidagi farqqa qaratilgan.*

18. 3-mashqdagi qaysi munosabatlar asimmetrik?

19. 4-mashqdagi qaysi munosabatlar asimmetrik?

20. 5-mashqdagi qaysi munosabatlar asimmetrik?

21. 6-mashqdagi qaysi munosabatlar asimmetrik?

22. Asimmetrik munosabat albatta antisimmetrik bo’lishi kerakmi? Antisimmetrik munosabat asimmetrik bo’lishi kerakmi? Javoblaringizni asoslang.

23. Munosabat asimmetrik bo’lishi nimani anglatishini ifodalash uchun kvantorlardan foydalaning.

24. Barcha insonlar to’plamidagi asimmetrik munosabatga misol keltiring.

25. $m$ ta elementli to’plamdan $n$ ta elementli to’plamga nechta turli xil munosabatlar mavjud?

    *$R$ munosabat $A$ to’plamdan $B$ to’plamga berilgan munosabat bo’lsin. $B$ dan $A$ ga bo’lgan **teskari munosabat** (inverse relation), $R^{-1}$ deb belgilanadi va u $\{(b, a) \mid (a, b) \in R\}$ tartiblangan juftliklar to’plamidir. **To’ldiruvchi munosabat** (complementary relation) $\overline{R}$ esa $\{(a, b) \mid (a, b) \notin R\}$ tartiblangan juftliklar to’plamidir.*

26. $R$ munosabati butun sonlar to’plamidagi $R = \{(a, b) \mid a < b\}$ munosabati bo’lsin. Quyidagilarni toping:

    1.  $R^{-1}$

    2.  $\overline{R}$

27. $R$ munosabati musbat butun sonlar to’plamidagi $R = \{(a, b) \mid a \text{ bo'luvchisi } b\}$ munosabati bo’lsin. Quyidagilarni toping:

    1.  $R^{-1}$

    2.  $\overline{R}$

28. $R$ AQSHdagi barcha shtatlar to’plamidagi shunday munosabat bo’lsinki, undagi $(a, b)$ juftlikda $a$ shtat $b$ shtat bilan chegaradosh. Quyidagilarni toping:

    1.  $R^{-1}$

    2.  $\overline{R}$

29. Faraz qilaylik, $A$ dan $B$ ga bo’lgan $f$ funksiyasi birga-bir (one-to-one) moslikdir. $R$ munosabati $f$ funksiya grafigiga teng bo’lsin. Ya’ni, $R = \{(a, f(a)) \mid a \in A\}$. $R^{-1}$ teskari munosabat nimaga teng bo’ladi?

30. $R_1 = \{(1, 2), (2, 3), (3, 4)\}$ va $R_2 = \{(1, 1), (1, 2), (2, 1), (2, 2), (2, 3), (3, 1), (3, 2), (3, 3), (3, 4)\}$ munosabatlar $\{1, 2, 3\}$ to’plamdan $\{1, 2, 3, 4\}$ to’plamga berilgan munosabatlar bo’lsin. Quyidagilarni toping:

    1.  $R_1 \cup R_2$

    2.  $R_1 \cap R_2$

    3.  $R_1 - R_2$

    4.  $R_2 - R_1$

31. $A$ maktabingizdagi talabalar to’plami va $B$ kutubxonadagi kitoblar to’plami bo’lsin. $R_1$ va $R_2$ mos ravishda $a$ talaba biror kurs doirasida o’qishi majburiy bo’lgan $b$ kitoblar va $a$ talaba o’qigan $b$ kitoblar bo’lgan $(a, b)$ tartiblangan juftliklardan tashkil topgan munosabatlar bo’lsin. Quyidagi munosabatlarning har biridagi tartiblangan juftliklarni tavsiflang.

    1.  $R_1 \cup R_2$

    2.  $R_1 \cap R_2$

    3.  $R_1 \oplus R_2$

    4.  $R_1 - R_2$

    5.  $R_2 - R_1$

32. $R$ munosabati $\{(1, 2), (1, 3), (2, 3), (2, 4), (3, 1)\}$ bo’lsin, va $S$ munosabati $\{(2, 1), (3, 1), (3, 2), (4, 2)\}$ bo’lsin. $S \circ R$ ni toping.

33. $R$ insonlar to’plamida shunday munosabat bo’lsinki, undagi $(a, b)$ juftlikda $a$ shaxs $b$ ning ota-onasi hisoblanadi. $S$ munosabati ham insonlar to’plamida shunday munosabatki, $(a, b)$ juftligida $a$ va $b$ shaxslar aka-uka yoki opa-singillardir (siblings). $S \circ R$ va $R \circ S$ munosabatlar qanday ma’noni beradi?

    *34-38 mashqlar haqiqiy sonlar to’plamidagi quyidagi munosabatlarga tegishli:  
    $R_1 = \{(a, b) \in \mathbb{R}^2 \mid a > b\}$, ,,katta” munosabati,  
    $R_2 = \{(a, b) \in \mathbb{R}^2 \mid a \ge b\}$, ,,katta yoki teng” munosabati,  
    $R_3 = \{(a, b) \in \mathbb{R}^2 \mid a < b\}$, ,,kichik” munosabati,  
    $R_4 = \{(a, b) \in \mathbb{R}^2 \mid a \le b\}$, ,,kichik yoki teng” munosabati,  
    $R_5 = \{(a, b) \in \mathbb{R}^2 \mid a = b\}$, ,,teng” munosabati,  
    $R_6 = \{(a, b) \in \mathbb{R}^2 \mid a \ne b\}$, ,,teng emas” munosabati.*

34. Quyidagilarni toping:

    1.  $R_1 \cup R_3$

    2.  $R_1 \cup R_5$

    3.  $R_2 \cap R_4$

    4.  $R_3 \cap R_5$

    5.  $R_1 - R_2$

    6.  $R_2 - R_1$

    7.  $R_1 \oplus R_3$

    8.  $R_2 \oplus R_4$

35. Quyidagilarni toping:

    1.  $R_2 \cup R_4$

    2.  $R_3 \cup R_6$

    3.  $R_3 \cap R_6$

    4.  $R_4 \cap R_6$

    5.  $R_3 - R_6$

    6.  $R_6 - R_3$

    7.  $R_2 \oplus R_6$

    8.  $R_3 \oplus R_5$

36. Quyidagilarni toping:

    1.  $R_1 \circ R_1$

    2.  $R_1 \circ R_2$

    3.  $R_1 \circ R_3$

    4.  $R_1 \circ R_4$

    5.  $R_1 \circ R_5$

    6.  $R_1 \circ R_6$

    7.  $R_2 \circ R_3$

    8.  $R_3 \circ R_3$

37. Quyidagilarni toping:

    1.  $R_2 \circ R_1$

    2.  $R_2 \circ R_2$

    3.  $R_3 \circ R_5$

    4.  $R_4 \circ R_1$

    5.  $R_5 \circ R_3$

    6.  $R_3 \circ R_6$

    7.  $R_4 \circ R_6$

    8.  $R_6 \circ R_6$

38. $i = 1, 2, 3, 4, 5, 6$ bo’lganda $R_i^2$ munosabatlarni toping.

39. $i = 1, 2, 3, 4, 5, 6$ bo’lganda $S_i^2$ munosabatlarni toping, bu yerda: $$\begin{aligned}
            S_1 &= \{(a, b) \in \mathbb{Z}^2 \mid a > b\}, \\
            S_2 &= \{(a, b) \in \mathbb{Z}^2 \mid a \ge b\}, \\
            S_3 &= \{(a, b) \in \mathbb{Z}^2 \mid a < b\}, \\
            S_4 &= \{(a, b) \in \mathbb{Z}^2 \mid a \le b\}, \\
            S_5 &= \{(a, b) \in \mathbb{Z}^2 \mid a = b\}, \\
            S_6 &= \{(a, b) \in \mathbb{Z}^2 \mid a \ne b\}.
        
    \end{aligned}$$

40. $R$ barcha insonlar to’plamidagi ota-ona munosabati bo’lsin (21-misolga qarang). Qanday hollarda tartiblangan juftlik $R^3$ munosabatiga tegishli bo’ladi?

41. $R$ doktorantura darajasiga ega shaxslar to’plamida shunday munosabatki, $(a, b) \in R$ faqat va faqat qachonki $a$ shaxs $b$ ning ilmiy rahbari bo’lgan bo’lsa. Qanday holatda $(a, b)$ tartiblangan juftligi $R^2$ ga kiradi? Qachon $(a, b)$ juftlik musbat butun son $n$ bo’lganda $R^n$ ga tegishli bo’ladi? (Doktorantura darajasiga ega bo’lgan har bir shaxs ilmiy rahbarga ega deb faraz qiling.)

42. $R_1$ va $R_2$ mos ravishda barcha musbat butun sonlar to’plamidagi ,,bo’linadi” (divides) va ,,karrali bo’ladi” (is a multiple of) munosabatlari bo’lsin. Ya’ni, $R_1 = \{(a, b) \mid a \text{ soni } b \text{ sonini bo'ladi}\}$ va $R_2 = \{(a, b) \mid a \text{ soni } b \text{ ning karralisi}\}$. Quyidagilarni toping:

    1.  $R_1 \cup R_2$

    2.  $R_1 \cap R_2$

    3.  $R_1 - R_2$

    4.  $R_2 - R_1$

    5.  $R_1 \oplus R_2$

43. $R_1$ va $R_2$ mos ravishda butun sonlar to’plamidagi ,,3 modul bo’yicha taqqoslanadigan” va ,,4 modul bo’yicha taqqoslanadigan” munosabatlar bo’lsin. Ya’ni, $R_1 = \{(a, b) \mid a \equiv b \pmod 3\}$ va $R_2 = \{(a, b) \mid a \equiv b \pmod 4\}$. Quyidagilarni toping:

    1.  $R_1 \cup R_2$

    2.  $R_1 \cap R_2$

    3.  $R_1 - R_2$

    4.  $R_2 - R_1$

    5.  $R_1 \oplus R_2$

44. $\{0, 1\}$ to’plamidagi 16 xil munosabatlarni ro’yxatini yozing.

45. $\{0, 1\}$ to’plamidagi 16 xil munosabatning nechtasi o’z ichiga $(0, 1)$ juftligini oladi?

46. 44-mashqda keltirilgan $\{0, 1\}$ to’plamidagi 16 ta munosabatlarning qaysilari:

    1.  refleksiv?

    2.  irrefleksiv?

    3.  simmetrik?

    4.  antisimmetrik?

    5.  asimmetrik?

    6.  tranzitiv?

47. 1.  $\{a, b, c, d\}$ to’plamida nechta munosabat mavjud?

    2.  $\{a, b, c, d\}$ to’plamida $(a, a)$ juftligini o’z ichiga olgan nechta munosabat mavjud?

48. $S$ $n$ ta elementga ega to’plam va $a, b$ uning turli xil elementlari bo’lsin. $S$ da quyidagi shartlarga javob beradigan qancha $R$ munosabatlari mavjud:

    1.  $(a, b) \in R$?

    2.  $(a, b) \notin R$?

    3.  $R$ dagi hech qanday tartiblangan juftlik $a$ ni o’zining birinchi elementi sifatida qabul qilmaydi?

    4.  $R$ dagi kamida bitta tartiblangan juftlik $a$ ni birinchi elementi sifatida qabul qiladi?

    5.  $R$ dagi hech qanday tartiblangan juftlik $a$ ni birinchi element va $b$ ni ikkinchi element sifatida qabul qilmaydi?

    6.  $R$ dagi kamida bitta tartiblangan juftlik $a$ ni birinchi element yoki $b$ ni ikkinchi element sifatida qabul qiladi?

49. ($\ast$) $n$ ta elementdan iborat to’plamda quyidagi xususiyatlarga ega nechta munosabat bor:

    1.  simmetrik?

    2.  antisimmetrik?

    3.  asimmetrik?

    4.  irrefleksiv?

    5.  refleksiv va simmetrik?

    6.  na refleksiv, na irrefleksiv?

50. ($\ast$) $n$ ta elementdan iborat to’plamda nechta tranzitiv munosabat mavjud, qachonki:

    1.  $n = 1$?

    2.  $n = 2$?

    3.  $n = 3$?

51. Quyidagi ,,teorema”ni isbotlash jarayonidagi xatoni toping.  
    **,,Teorema”:** $R$ $A$ to’plamdagi simmetrik va tranzitiv munosabat bo’lsin. U holda $R$ refleksivdir.  
    **,,Isbot”:** $a \in A$ bo’lsin. $(a, b) \in R$ shartini qanoatlantiruvchi $b \in A$ elementni oling. $R$ simmetrik bo’lgani uchun, shuningdek $(b, a) \in R$ ga egamiz. Endi tranzitivlik xususiyatidan foydalanib, biz xulosa qilishimiz mumkinki, $(a, b) \in R$ va $(b, a) \in R$ bo’lganligi sababli $(a, a) \in R$.

52. Aytaylik, $R$ va $S$ $A$ to’plamdagi refleksiv munosabatlar bo’lsin. Quyidagi tasdiqlarning har birini isbotlang yoki inkor eting.

    1.  $R \cup S$ refleksiv.

    2.  $R \cap S$ refleksiv.

    3.  $R \oplus S$ irrefleksiv.

    4.  $R - S$ irrefleksiv.

    5.  $S \circ R$ refleksiv.

53. $A$ to’plamdagi $R$ munosabati simmetrik bo’lishi faqat va faqat qachonki $R = R^{-1}$ bo’lgandagina (bu yerda $R^{-1}$ teskari munosabat) o’rinli ekanligini ko’rsating.

54. $A$ to’plamdagi $R$ munosabati antisimmetrik bo’lishi faqat va faqat qachonki $R \cap R^{-1}$ to’plami diagonal munosabat $\Delta = \{(a, a) \mid a \in A\}$ ning qism to’plami bo’lgandagina o’rinli ekanligini ko’rsating.

55. $A$ to’plamdagi $R$ munosabati refleksiv bo’lishi faqat va faqat qachonki teskari munosabat $R^{-1}$ ham refleksiv bo’lsa o’rinli ekanligini ko’rsating.

56. $A$ to’plamdagi $R$ munosabati refleksiv bo’lishi faqat va faqat qachonki to’ldiruvchi munosabat $\overline{R}$ irrefleksiv bo’lsa o’rinli ekanligini ko’rsating.

57. $R$ refleksiv va tranzitiv munosabat bo’lsin. Barcha musbat butun son $n$ uchun $R^n = R$ ekanligini isbotlang.

58. $R$ munosabati $\{1, 2, 3, 4, 5\}$ to’plamida bo’lib, o’z ichiga quyidagi tartiblangan juftliklarni olsin: (1, 1), (1, 2), (1, 3), (2, 3), (2, 4), (3, 1), (3, 4), (3, 5), (4, 2), (4, 5), (5, 1), (5, 2) va (5, 4). Quyidagilarni toping:

    1.  $R^2$

    2.  $R^3$

    3.  $R^4$

    4.  $R^5$

59. $R$ $A$ to’plamdagi refleksiv munosabat bo’lsin. Barcha musbat butun son $n$ lar uchun $R^n$ ham refleksiv ekanligini ko’rsating.

60. ($\ast$) $R$ simmetrik munosabat bo’lsin. Barcha musbat butun son $n$ lar uchun $R^n$ ham simmetrik ekanligini ko’rsating.

61. $R$ munosabat irrefleksiv bo’lsin deb faraz qilaylik. $R^2$ albatta irrefleksiv bo’lishi shartmi? Javobingizga sabab keltiring.

62. Barcha tranzitiv munosabatlarni qidirishda ularni ,,brute force” (dag’al kuch, barcha variantlarni birma-bir tekshirib chiqish) usulidan foydalanib tekshirish uchun $n$ ta elementdan iborat to’plamda bajarilishi kerak bo’lgan butun son taqqoslashlar soni uchun Big-O (Katta-O) baholashni (estimate) keltirib chiqaring.

## 14.2-§. Ekvivalentlik munosabatlari <a id="M14-L-14.2"></a>

### 14.2.1 Kirish <a id="M14-L-14.2.1"></a>

Ba’zi dasturlash tillarida o’zgaruvchilar nomlari cheklanmagan sondagi belgilarni o’z ichiga olishi mumkin. Biroq, kompilyator ikkita o’zgaruvchi teng yoki teng emasligini aniqlashda tekshiriladigan belgilar sonida chegara mavjud. Masalan, an’anaviy C tilida kompilyator tomonidan o’zgaruvchi nomining faqat dastlabki sakkizta belgisi tekshiriladi. (Bu belgilar katta yoki kichik harflar, raqamlar yoki pastki chiziqlardan iborat bo’lishi mumkin.) Natijada, kompilyator sakkizta belgidan uzun bo’lgan va dastlabki sakkizta belgisi bir xil bo’lgan satrlarni bir xil deb hisoblaydi. Belgilar satrlari to’plamidagi $R$ munosabati shunday bo’lsinki, ikkita $s$ va $t$ satrlari uchun $sRt$ o’rinli bo’ladi, qachonki $s$ va $t$ kamida sakkizta belgidan iborat bo’lib, ularning dastlabki sakkizta belgisi mos kelsa, yoki $s=t$ bo’lsa. Ushbu $R$ munosabatining refleksiv, simmetrik va tranzitiv ekanligini ko’rish qiyin emas. Qolaversa, $R$ barcha satrlar to’plamini sinflarga ajratadi, bu yerda ma’lum bir sinfdagi barcha satrlar an’anaviy C kompilyatori tomonidan bir xil deb qabul qilinadi.

Qachonki 4 soni $a-b$ ni bo’lsa, $a$ va $b$ butun sonlari ,,4 modul bo’yicha taqqoslanadigan” (congruence modulo 4) munosabati orqali bog’langan hisoblanadi. Biz keyinroq bu munosabatning refleksiv, simmetrik va tranzitiv ekanligini ko’rsatamiz. Faqat va faqat $a$ va $b$ sonlarini 4 ga bo’lganda bir xil qoldiq qolsagina $a$ va $b$ bog’liq bo’lishini tushunish qiyin emas. Bundan kelib chiqadiki, bu munosabat butun sonlar to’plamini to’rtta turli sinfga ajratadi. Qachonki biz butun sonni 4 ga bo’lganda qanday qoldiq qolishi bilangina qiziqsak, u holda uning aniq qiymati emas, balki qaysi sinfga tegishli ekanligini bilishimiz kifoya.

Ushbu ikkita munosabat, $R$ va 4 modul bo’yicha taqqoslanish, ekvivalentlik munosabatlariga misol bo’la oladi, ya’ni ular refleksiv, simmetrik va tranzitiv munosabatlardir. Ushbu bo’limda biz bunday munosabatlar to’plamlarni ekvivalent elementlarning o’zaro kesishmaydigan sinflariga ajratishini ko’rsatamiz. Ekvivalentlik munosabatlari to’plam elementining o’ziga xos identifikatori o’rniga, uning ma’lum bir elementlar sinfiga tegishli yoki tegishli emasligi bilangina qiziqqanimizda yuzaga keladi.

### 14.2.2 Ekvivalentlik munosabatlari <a id="M14-L-14.2.2"></a>

Ushbu bo’limda biz ma’lum xususiyatlar kombinatsiyasiga ega bo’lgan va qaysidir ma’noda o’xshash bo’lgan obyektlarni bog’lash imkonini beruvchi munosabatlarni o’rganamiz.

<a id="M14-L-DEF-14.2-01"></a>
> **Ta'rif 1.**
>
> $A$ to’plamdagi munosabat **ekvivalentlik munosabati** deb ataladi, agar u refleksiv, simmetrik va tranzitiv bo’lsa.
>


Ekvivalentlik munosabatlari butun matematika va kompyuter fanlarida muhim ahamiyatga ega. Buning sabablaridan biri shundaki, ekvivalentlik munosabatida ikkita element bog’langan bo’lsa, ularni ekvivalent deb aytish mantiqan to’g’ri bo’ladi.

<a id="M14-L-DEF-14.2-02"></a>
> **Ta'rif 2.**
>
> Ekvivalentlik munosabati orqali bog’langan ikkita $a$ va $b$ elementlari **ekvivalent** deb ataladi. Ma’lum bir ekvivalentlik munosabatiga ko’ra $a$ va $b$ ekvivalent elementlar ekanligini bildirish uchun ko’pincha $a \sim b$ belgisi ishlatiladi.
>


Ekvivalent elementlar tushunchasi mantiqiy bo’lishi uchun, ekvivalentlik munosabatining refleksivlik xususiyati kafolatlaganidek, har bir element o’z-o’ziga ekvivalent bo’lishi kerak. Ekvivalentlik munosabati orqali $a$ va $b$ bog’langan deb aytish mantiqan to’g’ri (nafaqat $a$ element $b$ ga bog’langan), chunki qachonki $a$ element $b$ ga bog’lansa, simmetriklik xususiyatiga ko’ra, $b$ ham $a$ ga bog’langan bo’ladi. Qolaversa, ekvivalentlik munosabati tranzitiv bo’lganligi sababli, agar $a$ va $b$ ekvivalent bo’lsa, hamda $b$ va $c$ ekvivalent bo’lsa, bundan $a$ va $c$ ning ham ekvivalent ekanligi kelib chiqadi.

1–5 misollar ekvivalentlik munosabati tushunchasini yoritib beradi.

<a id="M14-L-EX-14.2-01"></a>
**MISOL 1**

$R$ butun sonlar to’plamidagi shunday munosabat bo’lsinki, $aRb$ o’rinli bo’ladi faqat va faqat qachonki $a=b$ yoki $a=-b$ bo’lsa. 14.1-bo’limdagi 8-, 11- va 14-misollarda biz $R_3$ deb belgilangan bu munosabat refleksiv, simmetrik va tranzitiv ekanligini ko’rsatgan edik. Bundan $R$ ning ekvivalentlik munosabati ekanligi kelib chiqadi.

---

<a id="M14-L-EX-14.2-02"></a>
**MISOL 2**

$R$ haqiqiy sonlar to’plamidagi shunday munosabat bo’lsinki, $aRb$ o’rinli bo’ladi faqat va faqat qachonki $a-b$ butun son bo’lsa. $R$ ekvivalentlik munosabatimi?

***Yechim:*** Barcha haqiqiy $a$ sonlari uchun $a-a=0$ butun son bo’lganligi sababli, barcha haqiqiy $a$ lar uchun $aRa$ o’rinli. Demak, $R$ refleksiv. Endi $aRb$ deb faraz qilamiz. Unda $a-b$ butun son bo’ladi, shuning uchun $b-a$ ham butun sondir. Demak, $bRa$ o’rinli. Bundan $R$ simmetrik ekanligi kelib chiqadi. Agar $aRb$ va $bRc$ bo’lsa, unda $a-b$ va $b-c$ lar butun sonlardir. Shuning uchun, $a-c = (a-b) + (b-c)$ ham butun son bo’ladi. Demak, $aRc$ o’rinli. Shunday qilib, $R$ tranzitivdir. Natijada, $R$ ekvivalentlik munosabatidir.

---

Eng keng foydalaniladigan ekvivalentlik munosabatlaridan biri bu $m$ modul bo’yicha taqqoslanishdir (congruence modulo $m$), bu yerda $m$ soni 1 dan katta butun sondir.

<a id="M14-L-EX-14.2-03"></a>
**MISOL 3**

**$m$ modul bo’yicha taqqoslanish.** $m$ soni $m>1$ bo’lgan butun son bo’lsin. $$R = \{(a, b) \mid a \equiv b \pmod m\}$$ munosabati butun sonlar to’plamida ekvivalentlik munosabati ekanligini ko’rsating.

***Yechim:*** 11-mavzudan eslatib o’tamizki, $a \equiv b \pmod m$ o’rinli bo’ladi faqat va faqat qachonki $m$ soni $a-b$ ni bo’lsa. E’tibor bering, $a-a=0$ ni $m$ ga bo’lish mumkin, chunki $0 = 0 \cdot m$. Demak, $a \equiv a \pmod m$ o’rinli, shuning uchun $m$ modul bo’yicha taqqoslanish refleksivdir. Endi $a \equiv b \pmod m$ deb faraz qilaylik. U holda $a-b$ soni $m$ ga bo’linadi, demak qandaydir $k$ butun son uchun $a-b = km$ bo’ladi. Bundan $b-a = (-k)m$ kelib chiqadi, ya’ni $b \equiv a \pmod m$. Demak, $m$ modul bo’yicha taqqoslanish simmetrikdir.

Keyingi qadamda, $a \equiv b \pmod m$ va $b \equiv c \pmod m$ deb faraz qilamiz. U holda $m$ soni ham $a-b$ ni, ham $b-c$ ni bo’ladi. Demak, $a-b = km$ va $b-c = lm$ shartlarini qanoatlantiruvchi $k$ va $l$ butun sonlari mavjud. Ushbu ikkita tenglamani qo’shish shuni ko’rsatadiki, $a-c = (a-b) + (b-c) = km + lm = (k+l)m$. Shunday qilib, $a \equiv c \pmod m$. Demak, $m$ modul bo’yicha taqqoslanish tranzitivdir. Bundan $m$ modul bo’yicha taqqoslanish ekvivalentlik munosabati ekanligi kelib chiqadi.

---

<a id="M14-L-EX-14.2-04"></a>
**MISOL 4**

Faraz qilaylik, $R$ ingliz harflaridan tuzilgan satrlar to’plamidagi shunday munosabat bo’lsinki, $aRb$ o’rinli bo’ladi faqat va faqat qachonki $l(a)=l(b)$ bo’lsa, bu yerda $l(x)$ - bu $x$ satrining uzunligi. $R$ ekvivalentlik munosabatimi?

***Yechim:*** Barcha $a$ satrlar uchun $l(a)=l(a)$ bo’lganligi sababli $aRa$ o’rinli bo’ladi, shuning uchun $R$ refleksivdir. Keyingi navbatda, $aRb$ deb faraz qilsak, bundan $l(a)=l(b)$ kelib chiqadi. U holda $bRa$ ham o’rinli, chunki $l(b)=l(a)$. Demak, $R$ simmetrikdir. Nihoyat, $aRb$ va $bRc$ deb faraz qilaylik. U holda $l(a)=l(b)$ va $l(b)=l(c)$ bo’ladi. Demak, $l(a)=l(c)$ hosil bo’ladi, ya’ni $aRc$. Natijada, $R$ tranzitivdir. $R$ refleksiv, simmetrik va tranzitiv bo’lganligi sababli, u ekvivalentlik munosabatidir.

---

<a id="M14-L-EX-14.2-05"></a>
**MISOL 5**

$n$ musbat butun son va $S$ satrlar to’plami bo’lsin. Faraz qilaylik, $R_n$ bu $S$ to’plamdagi shunday munosabatki, $sR_nt$ o’rinli bo’ladi faqat va faqat qachonki $s=t$ bo’lsa, yoki ikkala $s$ va $t$ ham kamida $n$ ta belgiga ega bo’lib, $s$ va $t$ ning dastlabki $n$ ta belgisi bir xil bo’lsa. Ya’ni, $n$ ta belgidan qisqa bo’lgan satr faqat o’ziga bog’langan bo’ladi; kamida $n$ ta belgiga ega $s$ satr esa $t$ satrga faqat va faqat qachonki $t$ ham kamida $n$ ta belgiga ega bo’lsa va $s$ ning boshidagi $n$ ta belgi bilan boshlansa bog’langan bo’ladi. Masalan, $n=3$ va $S$ barcha bitli satrlar to’plami bo’lsin. U holda $sR_3t$ bo’ladi qachonki $s=t$ bo’lsa yoki $s$ va $t$ ning ikkalasi ham uzunligi 3 yoki undan katta bo’lib, bir xil uchta bit bilan boshlansa. Masalan, $01R_301$ va $00111R_300101$ o’rinli, lekin $01R_3010$ va $01011R_301110$ o’rinli emas.

Barcha $S$ satrlar to’plami va har qanday musbat butun $n$ soni uchun $R_n$ ning $S$ dagi ekvivalentlik munosabati ekanligini ko’rsating.

***Yechim:*** $R_n$ munosabati refleksivdir, chunki $s=s$, demak $S$ dagi har qanday $s$ satri uchun $sR_ns$ o’rinli bo’ladi. Agar $sR_nt$ bo’lsa, u holda $s=t$ bo’ladi, yoki $s$ va $t$ larning ikkalasi ham kamida $n$ ta belgi uzunlikda bo’lib, bir xil $n$ ta belgi bilan boshlanadi. Bu $tR_ns$ o’rinli ekanligini anglatadi. Biz $R_n$ simmetrik degan xulosaga kelamiz. Endi $sR_nt$ va $tR_nu$ o’rinli deb faraz qilaylik. U holda yo $s=t$ yoki $s$ va $t$ lar kamida $n$ ta belgi uzunlikda va ular bir xil $n$ ta belgi bilan boshlanadi, hamda yo $t=u$ yoki $t$ va $u$ lar kamida $n$ ta belgi uzunlikda va ular bir xil $n$ ta belgi bilan boshlanadi. Bundan shunday xulosa chiqarishimiz mumkinki, yoki $s=u$ o’rinli bo’ladi, yoki $s$ va $u$ larning ikkalasi ham kamida $n$ ta belgi uzunlikda va ular bir xil $n$ ta belgi bilan boshlanadi (chunki bu holatda $s, t$ va $u$ larning barchasi kamida $n$ ta belgi uzunlikda va $s$ hamda $u$ ning ikkalasi ham $t$ boshlangan bir xil $n$ ta belgi bilan boshlanishini bilamiz). Natijada, $R_n$ tranzitivdir. Bundan $R_n$ ekvivalentlik munosabati ekanligi kelib chiqadi.

---

6 va 7-misollarda biz ekvivalentlik munosabati bo’lmagan ikkita munosabatni ko’rib chiqamiz.

<a id="M14-L-EX-14.2-06"></a>
**MISOL 6**

Musbat butun sonlar to’plamidagi ,,bo’linadi” (divides) munosabati ekvivalentlik munosabati emasligini ko’rsating.

***Yechim:*** 14.1-bo’limdagi 9- va 15-misollardan ma’lumki, ,,bo’linadi” munosabati refleksiv va tranzitivdir. Biroq, 14.1-bo’limdagi 12-misoldan bilamizki, bu munosabat simmetrik emas (masalan, $2 \mid 4$ lekin 4 soni 2 ni bo’lmaydi). Biz musbat butun sonlar to’plamidagi ,,bo’linadi” munosabati ekvivalentlik munosabati emas degan xulosaga kelamiz.

---

<a id="M14-L-EX-14.2-07"></a>
**MISOL 7**

$R$ haqiqiy sonlar to’plamidagi shunday munosabat bo’lsinki, $xRy$ o’rinli bo’ladi faqat va faqat qachonki haqiqiy $x$ va $y$ sonlarining farqi 1 dan kichik bo’lsa, ya’ni $|x-y|<1$ bo’lsa. $R$ ning ekvivalentlik munosabati emasligini ko’rsating.

***Yechim:*** $R$ refleksiv, chunki har qanday $x \in \mathbb{R}$ uchun $|x-x| = 0 < 1$ o’rinli bo’ladi. $R$ simmetrikdir, zero agar haqiqiy $x$ va $y$ sonlari uchun $xRy$ bo’lsa, unda $|x-y| < 1$ o’rinli bo’ladi, bundan $|y-x| = |x-y| < 1$ ekanligini, demak $yRx$ o’rinli bo’lishini bilib olamiz.

Biroq, $R$ ekvivalentlik munosabati emas, chunki u tranzitiv emas. $x=2.8$, $y=1.9$ va $z=1.1$ qiymatlarini olaylik, bu holda $|x-y| = |2.8 - 1.9| = 0.9 < 1$ va $|y-z| = |1.9 - 1.1| = 0.8 < 1$ bo’ladi, ammo $|x-z| = |2.8 - 1.1| = 1.7 > 1$ o’rinlidir. Ya’ni, $2.8 R 1.9$ va $1.9 R 1.1$, lekin $2.8 \not{R} 1.1$ dir.

---

### 14.2.3 Ekvivalentlik sinflari <a id="M14-L-14.2.3"></a>

Maktabingizdagi o’rta maktabni tamomlagan barcha talabalar to’plami $A$ bo’lsin. $A$ to’plamdagi $R$ munosabati bitta o’rta maktabni bitirgan $(x, y)$ talabalar juftliklaridan iborat bo’lsin. Berilgan $x$ talaba uchun $R$ munosabatiga ko’ra $x$ ga ekvivalent bo’lgan barcha talabalar to’plamini tuzishimiz mumkin. Bu to’plam $x$ bilan bitta o’rta maktabni tamomlagan barcha talabalardan iborat bo’ladi. $A$ ning ushbu qism to’plami munosabatning **ekvivalentlik sinfi** deb ataladi.

<a id="M14-L-DEF-14.2-03"></a>
> **Ta'rif 3.**
>
> $R$ munosabati $A$ to’plamdagi ekvivalentlik munosabati bo’lsin. $A$ ning $a$ elementiga bog’langan barcha elementlar to’plami $a$ ning **ekvivalentlik sinfi** deb ataladi. $a$ ning $R$ ga nisbatan ekvivalentlik sinfi $[a]_R$ orqali belgilanadi. Agar faqat bitta munosabat ko’rib chiqilayotgan bo’lsa, biz $R$ indeksini tushirib qoldirishimiz va bu ekvivalentlik sinfini $[a]$ deb yozishimiz mumkin.
>


Boshqacha qilib aytganda, agar $R$ $A$ to’plamdagi ekvivalentlik munosabati bo’lsa, $a$ elementining ekvivalentlik sinfi quyidagicha bo’ladi: $$[a]_R = \{s \mid (a, s) \in R\}.$$

Agar $b \in [a]_R$ bo’lsa, u holda $b$ ushbu ekvivalentlik sinfining **vakili** (representative) deb ataladi. Sinfning istalgan elementidan ushbu sinfning vakili sifatida foydalanish mumkin. Ya’ni, sinf vakili sifatida tanlangan aniq bir elementning hech qanday o’ziga xos yoki alohida ustunligi yo’q.

<a id="M14-L-EX-14.2-08"></a>
**MISOL 8**

1-misoldagi ekvivalentlik munosabati uchun butun sonning ekvivalentlik sinfi nima bo’ladi?

***Yechim:*** Ushbu ekvivalentlik munosabatida har qanday butun son o’ziga va o’zining manfiy qiymatiga ekvivalent bo’lganligi sababli, $[a] = \{-a, a\}$ ekanligi kelib chiqadi. Bu to’plam $a = 0$ bo’lgan holatdan tashqari barcha hollarda ikkita turli butun sonni o’z ichiga oladi. Masalan, $[7] = \{-7, 7\}$, $[-5] = \{-5, 5\}$ va $[0] = \{0\}$.

---

<a id="M14-L-EX-14.2-09"></a>
**MISOL 9**

4 modul bo’yicha taqqoslanish munosabatida 0, 1, 2 va 3 sonlarining ekvivalentlik sinflari qanday?

***Yechim:*** 0 ning ekvivalentlik sinfi $a \equiv 0 \pmod 4$ shartni qanoatlantiruvchi barcha $a$ butun sonlarni o’z ichiga oladi. Ushbu sinfdagi butun sonlar 4 ga bo’linadigan sonlardir. Demak, ushbu munosabat uchun 0 ning ekvivalentlik sinfi quyidagicha: $$[0] = \{\dots, -8, -4, 0, 4, 8, \dots\}.$$ 1 ning ekvivalentlik sinfi $a \equiv 1 \pmod 4$ shartni qanoatlantiruvchi barcha $a$ butun sonlarni o’z ichiga oladi. Bu sinfdagi sonlar 4 ga bo’linganda 1 qoldiq qoladigan sonlardir. Shuning uchun: $$[1] = \{\dots, -7, -3, 1, 5, 9, \dots\}.$$ 2 ning ekvivalentlik sinfi: $$[2] = \{\dots, -6, -2, 2, 6, 10, \dots\}.$$ 3 ning ekvivalentlik sinfi esa: $$[3] = \{\dots, -5, -1, 3, 7, 11, \dots\}.$$ E’tibor bering, har bir butun son ushbu to’rtta ekvivalentlik sinfining faqat va faqat bittasiga tegishli bo’ladi va $n$ butun soni $n \bmod 4$ ni o’z ichiga olgan sinfga tegishlidir.

---

9-misolda 4 modul bo’yicha taqqoslanishga nisbatan 0, 1, 2 va 3 ning ekvivalentlik sinflari topildi. 4 ni istalgan musbat butun $m$ soni bilan almashtirib, 9-misolni osongina umumlashtirish mumkin. $m$ modul bo’yicha taqqoslanish munosabatining ekvivalentlik sinflari $m$ modul bo’yicha **taqqoslash sinflari** (congruence classes) deb ataladi. $a$ butun sonning $m$ modul bo’yicha taqqoslash sinfi $[a]_m$ bilan belgilanadi, shunday qilib: $$[a]_m = \{\dots, a - 2m, a - m, a, a + m, a + 2m, \dots\}.$$

<a id="M14-L-EX-14.2-10"></a>
**MISOL 10**

Barcha bitli satrlar to’plamidagi 5-misoldan olingan $R_3$ ekvivalentlik munosabatiga ko’ra $0111$ satrining ekvivalentlik sinfi nimadan iborat? (Eslatib o’tamiz, $sR_3t$ o’rinli bo’ladi faqat va faqat qachonki $s=t$ bo’lsa yoki $s$ va $t$ kamida uchta bitdan iborat bo’lib, dastlabki uchta biti bir xil bo’lgan bitli satrlar bo’lsa.)

***Yechim:*** $0111$ ga ekvivalent bo’lgan bitli satrlar $011$ bilan boshlanadigan va kamida uchta bitga ega bo’lgan satrlardir. Bular: 011, 0110, 0111, 01100, 01101, 01110, 01111 va hokazo. Natijada, $$[0111]_{R_3} = \{011, 0110, 0111, 01100, 01101, 01110, 01111, \dots\}.$$

---

<a id="M14-L-EX-14.2-11"></a>
**MISOL 11**

**C dasturlash tilidagi identifikatorlar.** C dasturlash tilida identifikator bu o’zgaruvchi, funksiya yoki boshqa turdagi obyektning nomidir. Har bir identifikator bo’sh bo’lmagan belgilar satridan iborat bo’lib, unda har bir belgi kichik yoki katta ingliz harfi, raqam yoki pastki chiziq bo’lishi mumkin, va birinchi belgi har doim harf bo’lishi shart. Identifikatorlar istalgan uzunlikda bo’lishi mumkin. Biroq, C ning ba’zi versiyalari uchun tuzilgan kompilyatorlarda ikkita nomni taqqoslashda (ular bitta obyektni anglatadimi yoki yo’qligini tekshirish uchun) e’tiborga olinadigan belgilar sonida cheklov mavjud. Masalan, Standart C kompilyatorlari ikkita identifikatorni bir xil deb hisoblaydi, agar ularning dastlabki 31 ta belgisi ustma-ust tushsa. Demak, dasturchilar turli obyektlar uchun bir xil dastlabki 31 ta belgiga ega bo’lgan identifikatorlardan foydalanmaslikka ehtiyot bo’lishlari kerak.

Biz ko’ramizki, ikkita identifikator bir xil deb hisoblanadi, qachonki ular 5-misoldagi $R_{31}$ munosabati orqali bog’langan bo’lsa. $R_{31}$ munosabati Standart C dagi barcha identifikatorlar to’plamida ekvivalentlik munosabati hisoblanadi.

`Number_of_tropical_storms`, `Number_of_named_tropical_storms`, va `Number_of_named_tropical_storms_in_the_Atlantic_in_2017` identifikatorlarining har birining ekvivalentlik sinfi qanday?

***Yechim:*** E’tibor bering, qachonki identifikator uzunligi 31 ta belgidan qisqa bo’lsa, $R_{31}$ ta’rifiga ko’ra uning ekvivalentlik sinfi faqat o’zini o’z ichiga oladi. `Number_of_tropical_storms` identifikatori 25 ta belgidan iborat bo’lganligi sababli, uning ekvivalentlik sinfida aynan bitta element bor, ya’ni uning o’zi.

`Number_of_named_tropical_storms` identifikatori aynan 31 ta belgidan iborat. Boshqa bir identifikator faqat va faqat xuddi shu 31 ta belgi bilan boshlansa unga ekvivalent bo’ladi. Demak, ushbu identifikatorning ekvivalentlik sinfi `Number_of_named_tropical_storms` 31 ta belgisi bilan boshlanuvchi barcha identifikatorlar to’plamidan iborat.

Shuningdek, `Number_of_named_tropical_storms_in_the_Atlantic_in_2017` identifikatorining dastlabki 31 ta belgisi ham `Number_of_named_tropical_storms` bilan bir xil bo’lganligi sababli, bu ikkala identifikator bitta ekvivalentlik sinfiga tegishli bo’ladi.

---

### 14.2.4 Ekvivalentlik sinflari va bo’linishlar (Partitions) <a id="M14-L-14.2.4"></a>

$A$ maktabingizdagi aynan bitta yo’nalish (major) bo’yicha tahsil olayotgan talabalar to’plami bo’lsin. $R$ munosabati esa $A$ dagi $(x, y)$ juftliklardan iborat bo’lib, $x$ va $y$ bir xil mutaxassislikka ega bo’lgan talabalardir. U holda $R$ ekvivalentlik munosabatidir.

Biz ko’rishimiz mumkinki, $R$ munosabati $A$ dagi barcha talabalarni o’zaro kesishmaydigan qism to’plamlarga ajratadi, bu yerda har bir qism to’plam ma’lum bir yo’nalishdagi talabalarni o’z ichiga oladi. Masalan, bir qism to’plamda faqat kompyuter fanlari mutaxassisligida o’qiyotganlar, ikkinchisida esa faqat tarix bo’yicha o’qiyotganlar bo’ladi. Bundan tashqari, bu qism to’plamlar $R$ ning ekvivalentlik sinflaridir. Ushbu misol ekvivalentlik munosabatining ekvivalentlik sinflari qanday qilib to’plamni o’zaro kesishmaydigan (disjoint), bo’sh bo’lmagan qism to’plamlarga ajratishini (partition) ko’rsatadi. Biz quyidagi muhokamada bu tushunchalarni aniqroq ko’rib chiqamiz.

$R$ munosabati $A$ to’plamdagi ekvivalentlik munosabati bo’lsin. 2-teorema $A$ ning ikkita elementining ekvivalentlik sinflari yo mutlaqo bir xil, yoki umuman kesishmasligini ko’rsatadi.

**2-TEOREMA** $R$ $A$ to’plamdagi ekvivalentlik munosabati bo’lsin. $A$ ning $a$ va $b$ elementlari uchun quyidagi tasdiqlar teng kuchlidir (ekvivalentdir):

1.  $aRb$

2.  $[a] = [b]$

3.  $[a] \cap [b] \ne \emptyset$

*Isbot:* Biz avval (i) dan (ii) kelib chiqishini ko’rsatamiz. $aRb$ deb faraz qilaylik. Biz $[a] \subseteq [b]$ va $[b] \subseteq [a]$ ekanligini ko’rsatish orqali $[a] = [b]$ ni isbotlaymiz. $c \in [a]$ bo’lsin. U holda $aRc$ o’rinli. $aRb$ bo’lganligi va $R$ simmetrik bo’lganligi uchun $bRa$ ni bilamiz. Qolaversa, $R$ tranzitiv bo’lgani va $bRa$ hamda $aRc$ o’rinli bo’lgani uchun, bundan $bRc$ kelib chiqadi. Demak, $c \in [b]$. Bu $[a] \subseteq [b]$ ekanligini ko’rsatadi. $[b] \subseteq [a]$ ekanligining isboti ham xuddi shunday; u o’quvchiga mashq sifatida qoldiriladi.

Ikkinchidan, (ii) dan (iii) kelib chiqishini ko’rsatamiz. $[a] = [b]$ deb faraz qilamiz. Bundan $[a] \cap [b] \ne \emptyset$ kelib chiqadi, chunki $[a]$ bo’sh emas (chunki $R$ refleksiv bo’lgani uchun $a \in [a]$).

Nihoyat, (iii) dan (i) kelib chiqishini isbotlaymiz. $[a] \cap [b] \ne \emptyset$ deb faraz qilaylik. Unda $c \in [a]$ va $c \in [b]$ shartni qanoatlantiruvchi $c$ element mavjud. Boshqacha aytganda, $aRc$ va $bRc$ o’rinli. Simmetriklik xossasiga ko’ra $cRb$. Keyin tranzitivlikka ko’ra, $aRc$ va $cRb$ bo’lganligi sababli, bizda $aRb$ o’rinli bo’ladi.

\(i\) dan (ii), (ii) dan (iii) va (iii) dan (i) kelib chiqqanligi sababli, uchta (i), (ii) va (iii) tasdiqlar o’zaro ekvivalentdir.

Biz endi ekvivalentlik munosabati to’plamni qanday qilib bo’linishga (partition) olib kelishini ko’rsatadigan holatga keldik. $R$ $A$ to’plamdagi ekvivalentlik munosabati bo’lsin. $R$ ning barcha ekvivalentlik sinflarining birlashmasi butun $A$ ni tashkil qiladi, chunki $A$ ning har bir $a$ elementi o’zining ekvivalentlik sinfida, ya’ni $[a]_R$ da mavjud. Boshqacha qilib aytganda, $$\bigcup_{a \in A} [a]_R = A.$$ Bunga qo’shimcha ravishda, 2-teoremaga ko’ra, bu ekvivalentlik sinflari yoki o’zaro teng, yoki umuman kesishmaydi, ya’ni qachonki $[a]_R \ne [b]_R$ bo’lsa: $$[a]_R \cap [b]_R = \emptyset.$$ Ushbu ikkita kuzatuv shuni ko’rsatadiki, ekvivalentlik sinflari $A$ ning bo’linishini (partition) tashkil qiladi, chunki ular $A$ ni o’zaro kesishmaydigan qism to’plamlarga ajratadi.

Aniqroq qilib aytganda, $S$ to’plamning **bo’linishi** (partition) bu shunday o’zaro kesishmaydigan, bo’sh bo’lmagan $S$ ning qism to’plamlari to’plamiki, ularning birlashmasi $S$ ning o’ziga teng bo’ladi. Ya’ni, $A_i, i \in I$ (bu yerda $I$ indekslar to’plami) qism to’plamlar kolleksiyasi $S$ ning bo’linishini tashkil etadi faqat va faqat qachonki: $$A_i \ne \emptyset \quad \text{barcha } i \in I \text{ uchun},$$ $$A_i \cap A_j = \emptyset \quad \text{qachonki } i \ne j \text{ bo'lsa},$$ va $$\bigcup_{i \in I} A_i = S.$$

14.2.1-rasmda to’plamning bo’linishi tushunchasi tasvirlangan.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M14-L-FIG-14.2.1"></a>
*Rasm 14.2.1: To’plamning bo’linishi (partition).*
</p>
</figure>

<a id="M14-L-EX-14.2-12"></a>
**MISOL 12**

Faraz qilaylik, $S = \{1, 2, 3, 4, 5, 6\}$. $A_1 = \{1, 2, 3\}$, $A_2 = \{4, 5\}$ va $A_3 = \{6\}$ to’plamlar kolleksiyasi $S$ ning bo’linishini tashkil etadi, chunki bu to’plamlar o’zaro kesishmaydi va ularning birlashmasi $S$ ga teng.

---

Biz to’plamdagi ekvivalentlik munosabatining ekvivalentlik sinflari to’plamning bo’linishini hosil qilishini ko’rdik. Bu bo’linishdagi $S$ ning qism to’plamlari aynan ekvivalentlik sinflaridir. Aksincha, to’plamning har qanday bo’linishidan ekvivalentlik munosabatini hosil qilish uchun foydalanish mumkin. Ikkita element faqat va faqat ushbu bo’linishning bitta qism to’plamiga tegishli bo’lsagina, ular bu munosabat bo’yicha ekvivalent hisoblanadi.

Buni ko’rish uchun, faraz qilamizki, $\{A_i \mid i \in I\}$ $S$ dagi bo’linish bo’lsin. $R$ shunday munosabat bo’lsinki, u $S$ dagi barcha $(x, y)$ juftliklardan iborat, bu yerda $x$ va $y$ bo’linishdagi bitta $A_i$ qism to’plamiga tegishli. $R$ ekvivalentlik munosabati ekanligini ko’rsatish uchun uning refleksiv, simmetrik va tranzitiv ekanligini isbotlashimiz kerak. Har bir $a \in S$ uchun $(a, a) \in R$ o’rinli ekanligini ko’ramiz, chunki $a$ o’zi bilan bitta qism to’plamga tegishli. Demak, $R$ refleksiv. Agar $(a, b) \in R$ bo’lsa, $b$ va $a$ bo’linishdagi bitta qism to’plamda bo’ladi, demak $(b, a) \in R$ ham o’rinli. Demak, $R$ simmetrik. Agar $(a, b) \in R$ va $(b, c) \in R$ bo’lsa, unda $a$ va $b$ bo’linishdagi bitta $X$ qism to’plamda, va $b$ hamda $c$ bitta $Y$ qism to’plamda bo’ladi. Bo’linishdagi to’plamlar o’zaro kesishmagani sababli va $b$ ham $X$, ham $Y$ ga tegishli bo’lganligi tufayli, bundan $X = Y$ kelib chiqadi. Binobarin, $a$ va $c$ bo’linishdagi bitta qism to’plamda bo’ladi, ya’ni $(a, c) \in R$. Shunday qilib, $R$ tranzitivdir.

Bundan $R$ ekvivalentlik munosabati ekanligi kelib chiqadi. $R$ ning ekvivalentlik sinflari bog’liq elementlarni o’z ichiga olgan $S$ ning qism to’plamlaridan iborat va $R$ ning ta’rifiga ko’ra bular bo’linishdagi qism to’plamlarning xuddi o’zidir.

3-teorema ekvivalentlik munosabatlari va bo’linishlar o’rtasida o’rnatilgan aloqalarni umumlashtiradi.

**3-TEOREMA** $R$ $S$ to’plamdagi ekvivalentlik munosabati bo’lsin. U holda $R$ ning ekvivalentlik sinflari $S$ ning bo’linishini hosil qiladi. Aksincha, $S$ to’plamning $\{A_i \mid i \in I\}$ bo’linishi berilgan bo’lsa, $A_i$ ($i \in I$) to’plamlari o’zining ekvivalentlik sinflari bo’lgan $R$ ekvivalentlik munosabati mavjud.

13-misol bo’linishdan ekvivalentlik munosabatini qanday qurish mumkinligini ko’rsatadi.

<a id="M14-L-EX-14.2-13"></a>
**MISOL 13**

12-misolda berilgan $S=\{1, 2, 3, 4, 5, 6\}$ to’plamining $A_1 = \{1, 2, 3\}$, $A_2 = \{4, 5\}$ va $A_3 = \{6\}$ bo’linishlaridan hosil bo’lgan $R$ ekvivalentlik munosabatidagi tartiblangan juftliklarni ro’yxatini yozing.

***Yechim:*** Bo’linishdagi $S$ ning qism to’plamlari $R$ ning ekvivalentlik sinflari hisoblanadi. $(a, b) \in R$ faqat va faqat qachonki $a$ va $b$ bo’linishdagi bitta qism to’plamga tegishli bo’lsa. $A_1 = \{1, 2, 3\}$ ekvivalentlik sinfi bo’lgani uchun (1, 1), (1, 2), (1, 3), (2, 1), (2, 2), (2, 3), (3, 1), (3, 2) va (3, 3) juftliklari $R$ ga tegishli; $A_2 = \{4, 5\}$ ekvivalentlik sinfi bo’lgani uchun (4, 4), (4, 5), (5, 4) va (5, 5) juftliklari $R$ ga tegishli; va nihoyat, $A_3 = \{6\}$ bo’lgani uchun (6, 6) juftligi $R$ ga tegishli. Ushbu sanab o’tilganlardan tashqari hech qanday juftlik $R$ ga kirmaydi.

---

$m$ modul bo’yicha taqqoslash sinflari 3-teoremaning foydali illyustratsiyasini taqdim etadi. $m$ ga bo’lganda qolishi mumkin bo’lgan $m$ xil qoldiqqa mos keluvchi $m$ xil taqqoslash sinflari mavjud. Bu $m$ ta taqqoslash sinflari $[0]_m, [1]_m, \dots, [m-1]_m$ orqali belgilanadi. Ular butun sonlar to’plamining bo’linishini hosil qiladi.

<a id="M14-L-EX-14.2-14"></a>
**MISOL 14**

4 modul bo’yicha taqqoslash munosabatidan kelib chiqadigan butun sonlarning bo’linishidagi to’plamlar nimalardan iborat?

***Yechim:*** 9-misolda biz to’rtta taqqoslash sinfini, ya’ni $[0]_4, [1]_4, [2]_4$ va $[3]_4$ larni topgan edik. Bular quyidagi to’plamlardir: $$\begin{aligned}
    {}[0]_4 &= \{\dots, -8, -4, 0, 4, 8, \dots\}, \\
    [1]_4 &= \{\dots, -7, -3, 1, 5, 9, \dots\}, \\
    [2]_4 &= \{\dots, -6, -2, 2, 6, 10, \dots\}, \\
    [3]_4 &= \{\dots, -5, -1, 3, 7, 11, \dots\}.
\end{aligned}$$ Ushbu taqqoslash sinflari o’zaro kesishmaydi va har bir butun son ularning aynan bittasiga tegishli bo’ladi. Boshqacha qilib aytganda, 3-teoremada ta’kidlanganidek, ushbu taqqoslash sinflari butun sonlar to’plamining bo’linishini tashkil qiladi.

---

Endi biz barcha satrlar to’plamidagi ekvivalentlik munosabatidan kelib chiqadigan ushbu to’plamning bo’linishiga misol keltiramiz.

<a id="M14-L-EX-14.2-15"></a>
**MISOL 15**

$R_3$ 5-misoldagi munosabat bo’lsin. Barcha bitli satrlar to’plamidagi $R_3$ munosabatidan kelib chiqadigan barcha bitli satrlar to’plamining bo’linishidagi to’plamlar nimalardan iborat? (Eslatib o’tamiz, $s$ va $t$ bitli satrlar bo’lganda $sR_3t$ o’rinli bo’ladi, agar $s=t$ bo’lsa yoki ikkala $s$ va $t$ kamida uchta bitdan iborat bo’lib, dastlabki uchta biti bir xil bo’lsa.)

***Yechim:*** E’tibor bering, uzunligi uchdan kam bo’lgan har qanday bitli satr faqat o’ziga ekvivalentdir. Demak, $[\lambda]_{R_3} = \{\lambda\}$, $[0]_{R_3} = \{0\}$, $[1]_{R_3} = \{1\}$, $[00]_{R_3} = \{00\}$, $[01]_{R_3} = \{01\}$, $[10]_{R_3} = \{10\}$ va $[11]_{R_3} = \{11\}$. E’tibor bering, uzunligi uch yoki undan ko’p bo’lgan har qanday bitli satr 000, 001, 010, 011, 100, 101, 110 va 111 kabi sakkizta bitli satrning biriga ekvivalent bo’ladi. Biz quyidagilarga ega bo’lamiz: $$\begin{aligned}
    {}[000] &= \{000, 0000, 0001, 00000, 00001, 00010, 00011, \dots\}, \\
    [001] &= \{001, 0010, 0011, 00100, 00101, 00110, 00111, \dots\}, \\
    [010] &= \{010, 0100, 0101, 01000, 01001, 01010, 01011, \dots\}, \\
    [011] &= \{011, 0110, 0111, 01100, 01101, 01110, 01111, \dots\}, \\
    [100] &= \{100, 1000, 1001, 10000, 10001, 10010, 10011, \dots\}, \\
    [101] &= \{101, 1010, 1011, 10100, 10101, 10110, 10111, \dots\}, \\
    [110] &= \{110, 1100, 1101, 11000, 11001, 11010, 11011, \dots\}, \\
    [111] &= \{111, 1110, 1111, 11100, 11101, 11110, 11111, \dots\}.
\end{aligned}$$ Ushbu jami 15 ta ekvivalentlik sinflari o’zaro kesishmaydi va har bir bitli satr ulardan faqat va faqat bittasiga tegishlidir. 3-teorema tasdiqlaganidek, bu ekvivalentlik sinflari barcha bitli satrlar to’plamini bo’linishga (partition) ajratadi.

---

### 14.2.5 Mashqlar <a id="M14-L-14.2.5"></a>

1.  $\{0, 1, 2, 3\}$ to’plamidagi quyidagi munosabatlarning qaysilari ekvivalentlik munosabatlari hisoblanadi? Ekvivalentlik munosabati bo’lmaganlarida qaysi xossalar yetishmasligini aniqlang.

    1.  $\{(0, 0), (1, 1), (2, 2), (3, 3)\}$

    2.  $\{(0, 0), (0, 2), (2, 0), (2, 2), (2, 3), (3, 2), (3, 3)\}$

    3.  $\{(0, 0), (1, 1), (1, 2), (2, 1), (2, 2), (3, 3)\}$

    4.  $\{(0, 0), (1, 1), (1, 3), (2, 2), (2, 3), (3, 1), (3, 2), (3, 3)\}$

    5.  $\{(0, 0), (0, 1), (0, 2), (1, 0), (1, 1), (1, 2), (2, 0), (2, 2), (3, 3)\}$

2.  Barcha insonlar to’plamidagi quyidagi munosabatlarning qaysilari ekvivalentlik munosabatlari hisoblanadi? Ekvivalentlik munosabati bo’lmaganlarida qaysi xossalar yetishmasligini aniqlang.

    1.  $\{(a, b) \mid a \text{ va } b \text{ bir xil yoshda}\}$

    2.  $\{(a, b) \mid a \text{ va } b \text{ bir xil ota-onaga ega}\}$

    3.  $\{(a, b) \mid a \text{ va } b \text{ kamida bitta umumiy ota-onaga ega}\}$

    4.  $\{(a, b) \mid a \text{ va } b \text{ uchrashgan}\}$

    5.  $\{(a, b) \mid a \text{ va } b \text{ umumiy tilda gaplashadi}\}$

3.  $\mathbb{Z}$ dan $\mathbb{Z}$ ga o’tkazuvchi barcha funksiyalar to’plamidagi quyidagi munosabatlarning qaysilari ekvivalentlik munosabatlari hisoblanadi? Ekvivalentlik munosabati bo’lmaganlarida qaysi xossalar yetishmasligini aniqlang.

    1.  $\{(f, g) \mid f(1) = g(1)\}$

    2.  $\{(f, g) \mid f(0) = g(0) \text{ yoki } f(1) = g(1)\}$

    3.  $\{(f, g) \mid \text{barcha } x \in \mathbb{Z} \text{ uchun } f(x) - g(x) = 1\}$

    4.  $\{(f, g) \mid \text{qandaydir } C \in \mathbb{Z} \text{ uchun barcha } x \in \mathbb{Z} \text{ da } f(x) - g(x) = C\}$

    5.  $\{(f, g) \mid f(0) = g(1) \text{ va } f(1) = g(0)\}$

4.  Sizning diskret matematika darsingizdagi talabalar to’plamida darslikda muhokama qilingan munosabatlardan farq qiluvchi uchta ekvivalentlik munosabatini ta’riflang. Ushbu ekvivalentlik munosabatlarining har biri uchun ekvivalentlik sinflarini aniqlang.

5.  Kollej kampusidagi binolar to’plamida uchta ekvivalentlik munosabatini ta’riflang. Ushbu ekvivalentlik munosabatlarining har biri uchun ekvivalentlik sinflarini aniqlang.

6.  Maktabingizda taklif etiladigan darslar (kurslar) to’plamida uchta ekvivalentlik munosabatini ta’riflang. Ushbu ekvivalentlik munosabatlarining har biri uchun ekvivalentlik sinflarini aniqlang.

7.  Barcha murakkab mulohazalar (compound propositions) to’plamidagi mantiqiy ekvivalentlik munosabati ekvivalentlik munosabati ekanligini ko’rsating. $F$ (Yolg’on) va $T$ (Rost) ning ekvivalentlik sinflari nimadan iborat?

8.  $R$ haqiqiy sonlar to’plamining barcha qism to’plamlari to’plamidagi munosabat bo’lib, $S R T$ o’rinli bo’ladi faqat va faqat qachonki $S$ va $T$ to’plamlar bir xil quvvatga (cardinality) ega bo’lsa. $R$ ekvivalentlik munosabati ekanligini ko’rsating. $\{0, 1, 2\}$ va $\mathbb{Z}$ to’plamlarining ekvivalentlik sinflari nimadan iborat?

9.  Faraz qilaylik, $A$ bo’sh bo’lmagan to’plam va $f$ aniqlanish sohasi $A$ bo’lgan funksiyadir. $R$ $A$ dagi shunday munosabat bo’lsinki, u $f(x) = f(y)$ shartni qanoatlantiruvchi barcha $(x, y)$ tartiblangan juftliklardan iborat.

    1.  $R$ $A$ to’plamida ekvivalentlik munosabati ekanligini ko’rsating.

    2.  $R$ ning ekvivalentlik sinflari nimalardan iborat?

10. Faraz qilaylik, $A$ bo’sh bo’lmagan to’plam va $R$ $A$ dagi ekvivalentlik munosabati. Aniqlanish sohasi $A$ bo’lgan shunday $f$ funksiya mavjudligini ko’rsatingki, $(x, y) \in R$ o’rinli bo’ladi faqat va faqat qachonki $f(x) = f(y)$ bo’lsa.

11. $x$ va $y$ uzunligi uch yoki undan katta bo’lgan hamda dastlabki uchta biti bir xil bo’lgan bitli satrlar bo’lgandagi barcha $(x, y)$ juftliklardan iborat $R$ munosabati, uzunligi uch yoki undan katta bo’lgan barcha bitli satrlar to’plamida ekvivalentlik munosabati ekanligini ko’rsating.

12. $x$ va $y$ uzunligi uch yoki undan katta bo’lgan hamda (balki) faqat dastlabki uchta bitidagina farq qilishi mumkin bo’lgan bitli satrlar bo’lgandagi barcha $(x, y)$ juftliklardan iborat $R$ munosabati, uzunligi uch yoki undan katta bo’lgan barcha bitli satrlar to’plamida ekvivalentlik munosabati ekanligini ko’rsating.

13. $x$ va $y$ birinchi va uchinchi bitlari bir xil bo’lgan bitli satrlar bo’lgandagi barcha $(x, y)$ juftliklardan iborat $R$ munosabati, uzunligi uch yoki undan katta bo’lgan barcha bitli satrlar to’plamida ekvivalentlik munosabati ekanligini ko’rsating.

14. $R$ barcha $(x, y)$ juftliklardan iborat munosabat bo’lsin, bu yerda $x$ va $y$ katta va kichik ingliz harflaridan iborat satrlar bo’lib, har bir musbat butun $n$ soni uchun $x$ va $y$ dagi $n$-belgi aynan bir xil harfdir (katta yoki kichikligi farq qilishi mumkin). $R$ ekvivalentlik munosabati ekanligini ko’rsating.

15. $R$ musbat butun sonlarning tartiblangan juftliklari to’plamidagi shunday munosabat bo’lsinki, $((a, b), (c, d)) \in R$ o’rinli bo’ladi faqat va faqat qachonki $a + d = b + c$ bo’lsa. $R$ ekvivalentlik munosabati ekanligini ko’rsating.

16. $R$ musbat butun sonlarning tartiblangan juftliklari to’plamidagi shunday munosabat bo’lsinki, $((a, b), (c, d)) \in R$ o’rinli bo’ladi faqat va faqat qachonki $ad = bc$ bo’lsa. $R$ ekvivalentlik munosabati ekanligini ko’rsating.

17. *(Kalkulyus talab qilinadi)*

    1.  $\mathbb{R}$ dan $\mathbb{R}$ ga o’tkazuvchi barcha differensiallanuvchi funksiyalar to’plamida, barcha haqiqiy $x$ sonlari uchun $f'(x) = g'(x)$ shartini qanoatlantiruvchi $(f, g)$ juftliklaridan iborat $R$ munosabati ekvivalentlik munosabati ekanligini ko’rsating.

    2.  $f(x) = x^2$ funksiyasi bilan bitta ekvivalentlik sinfiga qaysi funksiyalar kiradi?

18. *(Kalkulyus talab qilinadi)*

    1.  $n$ musbat butun son bo’lsin. Haqiqiy koeffitsiyentli barcha ko’phadlar to’plamida, $f^{(n)}(x) = g^{(n)}(x)$ shartini qanoatlantiruvchi barcha $(f, g)$ juftliklaridan iborat $R$ munosabati ekvivalentlik munosabati ekanligini ko’rsating. [Bu yerda $f^{(n)}(x)$ ifodasi $f(x)$ ning $n$-tartibli hosilasi.]

    2.  $n = 3$ bo’lganda, $f(x) = x^4$ funksiyasi bilan bitta ekvivalentlik sinfiga qaysi funksiyalar kiradi?

19. $R$ barcha URL manzillari (Veb manzillar) to’plamidagi shunday munosabat bo’lsinki, $xRy$ o’rinli bo’ladi faqat va faqat qachonki $x$ dagi Veb-sahifa $y$ dagi Veb-sahifa bilan mutlaqo bir xil bo’lsa. $R$ ekvivalentlik munosabati ekanligini ko’rsating.

20. $R$ ma’lum bir Veb-sahifaga tashrif buyurgan barcha odamlar to’plamidagi munosabat bo’lsin, bunda $xRy$ o’rinli bo’ladi faqat va faqat qachonki $x$ shaxs va $y$ shaxs ushbu Veb-sahifadan boshlab aynan bir xil havolalar (links) to’plami bo’ylab harakatlangan bo’lsa (Vebdan foydalanishni to’xtatgunga qadar bitta Veb-sahifadan ikkinchisiga o’tgan bo’lsa). $R$ ekvivalentlik munosabati ekanligini ko’rsating.

    *21-23-mashqlarda ko’rsatilgan yo’naltirilgan graf orqali ifodalangan munosabat ekvivalentlik munosabati ekanligini yoki yo’qligini aniqlang.*

21. 
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*

22. 
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*

23. 
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*

24. Quyidagi nollar va birlardan iborat (zero-one) matritsalar orqali ifodalangan munosabatlar ekvivalentlik munosabatlari ekanligini aniqlang.

    1.  $\begin{bmatrix} 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \end{bmatrix}$

    2.  $\begin{bmatrix} 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$

    3.  $\begin{bmatrix} 1 & 1 & 1 & 0 \\ 1 & 1 & 0 & 1 \\ 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & 1 \end{bmatrix}$

25. Barcha bitli satrlar to’plamidagi $R$ munosabati, ya’ni $sRt$ o’rinli bo’ladi faqat va faqat qachonki $s$ va $t$ larda bir xil sondagi 1 lar qatnashgan bo’lsa, ekvivalentlik munosabati ekanligini ko’rsating.

26. 1-mashqdagi ekvivalentlik munosabatlarining ekvivalentlik sinflari nimalardan iborat?

27. 2-mashqdagi ekvivalentlik munosabatlarining ekvivalentlik sinflari nimalardan iborat?

28. 3-mashqdagi ekvivalentlik munosabatlarining ekvivalentlik sinflari nimalardan iborat?

29. 25-mashqdagi ekvivalentlik munosabati uchun 011 bitli satrining ekvivalentlik sinfi nima?

30. 11-mashqdagi ekvivalentlik munosabati uchun quyidagi bitli satrlarning ekvivalentlik sinflarini toping:

    1.  010

    2.  1011

    3.  11111

    4.  01010101

31. 12-mashqdagi ekvivalentlik munosabati uchun 30-mashqdagi bitli satrlarning ekvivalentlik sinflari nimalardan iborat?

32. 13-mashqdagi ekvivalentlik munosabati uchun 30-mashqdagi bitli satrlarning ekvivalentlik sinflari nimalardan iborat?

33. Barcha bitli satrlar to’plamidagi 5-misoldagi $R_4$ ekvivalentlik munosabati uchun 30-mashqdagi bitli satrlarning ekvivalentlik sinflari nimalardan iborat? (Eslatib o’tamiz, $s$ va $t$ bitli satrlar $R_4$ ga ko’ra ekvivalent deyiladi faqat va faqat qachonki ular teng bo’lsa yoki ikkalasi ham kamida to’rtta bitdan iborat bo’lib, birinchi to’rtta biti bir xil bo’lsa.)

34. Barcha bitli satrlar to’plamidagi 5-misoldagi $R_5$ ekvivalentlik munosabati uchun 30-mashqdagi bitli satrlarning ekvivalentlik sinflari nimalardan iborat?

35. $n$ soni quyidagicha bo’lganda, $[n]_5$ taqqoslash sinfi nima bo’ladi (ya’ni, 5 modul bo’yicha taqqoslashga nisbatan $n$ ning ekvivalentlik sinfi)?

    1.  2

    2.  3

    3.  6

    4.  -3

36. $m$ soni quyidagicha bo’lganda, $[4]_m$ taqqoslash sinfi nima bo’ladi?

    1.  2

    2.  3

    3.  6

    4.  8

37. 6 modul bo’yicha har bir taqqoslash sinfining tavsifini bering.

38. 14-mashqdagi ekvivalentlik munosabatiga ko’ra quyidagi satrlarning har birining ekvivalentlik sinfi nima?

    1.  No

    2.  Yes

    3.  Help

    4.  Help!

39. 1.  15-mashqdagi ekvivalentlik munosabatiga ko’ra $(1, 2)$ ning ekvivalentlik sinfi nima?

    2.  15-mashqdagi $R$ ekvivalentlik munosabati uchun ekvivalentlik sinflarining ma’nosini tushuntiring. [Ko’rsatma: $(a, b)$ ga mos keluvchi $a - b$ farqiga e’tibor qarating.]

40. 1.  16-mashqdagi ekvivalentlik munosabatiga ko’ra $(1, 2)$ ning ekvivalentlik sinfi nima?

    2.  16-mashqdagi $R$ ekvivalentlik munosabati uchun ekvivalentlik sinflarining ma’nosini tushuntiring. [Ko’rsatma: $(a, b)$ ga mos keluvchi $a/b$ nisbatiga e’tibor qarating.]

41. Quyidagi qism to’plamlar kolleksiyalarining qaysilari $\{1, 2, 3, 4, 5, 6\}$ to’plamining bo’linishlari (partitions) hisoblanadi?

    1.  $\{1, 2\}, \{2, 3, 4\}, \{4, 5, 6\}$

    2.  $\{1\}, \{2, 3, 6\}, \{4\}, \{5\}$

    3.  $\{2, 4, 6\}, \{1, 3, 5\}$

    4.  $\{1, 4, 5\}, \{2, 6\}$

42. Quyidagi qism to’plamlar kolleksiyalarining qaysilari $\{-3, -2, -1, 0, 1, 2, 3\}$ to’plamining bo’linishlari hisoblanadi?

    1.  $\{-3, -1, 1, 3\}, \{-2, 0, 2\}$

    2.  $\{-3, -2, -1, 0\}, \{0, 1, 2, 3\}$

    3.  $\{-3, 3\}, \{-2, 2\}, \{-1, 1\}, \{0\}$

    4.  $\{-3, -2, 2, 3\}, \{-1, 1\}$

43. Quyidagi qism to’plamlar kolleksiyalarining qaysilari uzunligi 8 bo’lgan bitli satrlar to’plamining bo’linishlari hisoblanadi?

    1.  1 bilan boshlanadigan bitli satrlar to’plami, 00 bilan boshlanadigan bitli satrlar to’plami va 01 bilan boshlanadigan bitli satrlar to’plami.

    2.  00 satrini o’z ichiga olgan bitli satrlar to’plami, 01 ni o’z ichiga olgan bitli satrlar to’plami, 10 ni o’z ichiga olgan bitli satrlar to’plami va 11 ni o’z ichiga olgan bitli satrlar to’plami.

    3.  00 bilan tugaydigan bitli satrlar to’plami, 01 bilan tugaydigan bitli satrlar to’plami, 10 bilan tugaydigan bitli satrlar to’plami va 11 bilan tugaydigan bitli satrlar to’plami.

    4.  111 bilan tugaydigan bitli satrlar to’plami, 011 bilan tugaydigan bitli satrlar to’plami va 00 bilan tugaydigan bitli satrlar to’plami.

    5.  Qandaydir manfiy bo’lmagan $k$ butun son uchun $3k$ ta birlarni o’z ichiga olgan bitli satrlar to’plami, $3k+1$ ta birlarni o’z ichiga olgan bitli satrlar to’plami va $3k+2$ ta birlarni o’z ichiga olgan bitli satrlar to’plami.

44. Quyidagi qism to’plamlar kolleksiyalarining qaysilari butun sonlar to’plamining bo’linishlari hisoblanadi?

    1.  Juft butun sonlar to’plami va toq butun sonlar to’plami.

    2.  Musbat butun sonlar to’plami va manfiy butun sonlar to’plami.

    3.  3 ga bo’linadigan butun sonlar to’plami, 3 ga bo’lganda 1 qoldiq qoladigan butun sonlar to’plami va 3 ga bo’lganda 2 qoldiq qoladigan butun sonlar to’plami.

    4.  100 dan kichik butun sonlar to’plami, moduli 100 dan oshmaydigan butun sonlar to’plami va 100 dan katta butun sonlar to’plami.

    5.  3 ga bo’linmaydigan butun sonlar to’plami, juft butun sonlar to’plami va 6 ga bo’lganda 3 qoldiq qoladigan butun sonlar to’plami.

45. Quyidagilarning qaysilari butun sonlarning tartiblangan juftliklaridan iborat $\mathbb{Z} \times \mathbb{Z}$ to’plamining bo’linishlari hisoblanadi?

    1.  $x$ yoki $y$ toq bo’lgan $(x, y)$ juftliklar to’plami; $x$ juft bo’lgan $(x, y)$ juftliklar to’plami; va $y$ juft bo’lgan $(x, y)$ juftliklar to’plami.

    2.  $x$ va $y$ larning ikkalasi ham toq bo’lgan $(x, y)$ juftliklar to’plami; $x$ va $y$ dan aynan bittasi toq bo’lgan $(x, y)$ juftliklar to’plami; va $x$ va $y$ larning ikkalasi ham juft bo’lgan $(x, y)$ juftliklar to’plami.

    3.  $x$ musbat bo’lgan $(x, y)$ juftliklar to’plami; $y$ musbat bo’lgan $(x, y)$ juftliklar to’plami; va $x$ va $y$ larning ikkalasi ham manfiy bo’lgan $(x, y)$ juftliklar to’plami.

    4.  $3 \mid x$ va $3 \mid y$ bo’lgan $(x, y)$ juftliklar to’plami; $3 \mid x$ va 3 soni $y$ ni bo’lmaydigan $(x, y)$ juftliklar to’plami; 3 soni $x$ ni bo’lmaydigan va $3 \mid y$ bo’lgan $(x, y)$ juftliklar to’plami; hamda 3 soni $x$ ni va $y$ ni bo’lmaydigan $(x, y)$ juftliklar to’plami.

    5.  $x > 0$ va $y > 0$ bo’lgan $(x, y)$ juftliklar to’plami; $x > 0$ va $y \le 0$ bo’lgan $(x, y)$ juftliklar to’plami; $x \le 0$ va $y > 0$ bo’lgan $(x, y)$ juftliklar to’plami; va $x \le 0$ va $y \le 0$ bo’lgan $(x, y)$ juftliklar to’plami.

    6.  $x \ne 0$ va $y \ne 0$ bo’lgan $(x, y)$ juftliklar to’plami; $x = 0$ va $y \ne 0$ bo’lgan $(x, y)$ juftliklar to’plami; va $x \ne 0$ va $y = 0$ bo’lgan $(x, y)$ juftliklar to’plami.

46. Quyidagilarning qaysilari haqiqiy sonlar to’plamining bo’linishlari hisoblanadi?

    1.  Manfiy haqiqiy sonlar, $\{0\}$, musbat haqiqiy sonlar.

    2.  Irratsional sonlar to’plami, ratsional sonlar to’plami.

    3.  $k = \dots, -2, -1, 0, 1, 2, \dots$ uchun $[k, k+1]$ oraliqlar to’plami.

    4.  $k = \dots, -2, -1, 0, 1, 2, \dots$ uchun $(k, k+1)$ oraliqlar to’plami.

    5.  $k = \dots, -2, -1, 0, 1, 2, \dots$ uchun $(k, k+1]$ oraliqlar to’plami.

    6.  Barcha $x \in [0, 1)$ uchun $\{x + n \mid n \in \mathbb{Z}\}$ to’plamlari.

47. $\{0, 1, 2, 3, 4, 5\}$ to’plamining quyidagi bo’linishlaridan hosil qilingan ekvivalentlik munosabatlaridagi tartiblangan juftliklarni sanab o’ting.

    1.  $\{0\}, \{1, 2\}, \{3, 4, 5\}$

    2.  $\{0, 1\}, \{2, 3\}, \{4, 5\}$

    3.  $\{0, 1, 2\}, \{3, 4, 5\}$

    4.  $\{0\}, \{1\}, \{2\}, \{3\}, \{4\}, \{5\}$

48. $\{a, b, c, d, e, f, g\}$ to’plamining quyidagi bo’linishlaridan hosil qilingan ekvivalentlik munosabatlaridagi tartiblangan juftliklarni sanab o’ting.

    1.  $\{a, b\}, \{c, d\}, \{e, f, g\}$

    2.  $\{a\}, \{b\}, \{c, d\}, \{e, f\}, \{g\}$

    3.  $\{a, b, c, d\}, \{e, f, g\}$

    4.  $\{a, c, e, g\}, \{b, d\}, \{f\}$

    *$P_1$ bo’linish $P_2$ bo’linishning **qismiy bo’linishi** (refinement) deb ataladi, agar $P_1$ dagi har bir to’plam $P_2$ dagi to’plamlardan birining qism to’plami bo’lsa.*

49. 6 modul bo’yicha taqqoslash sinflaridan hosil qilingan bo’linish, 3 modul bo’yicha taqqoslash sinflaridan hosil qilingan bo’linishning qismiy bo’linishi ekanligini ko’rsating.

50. Qo’shma Shtatlarda yashovchi odamlar to’plamini bir xil okrugda (yoki cherkovda) va bir xil shtatda yashovchi odamlarning qism to’plamlariga bo’linishi, xuddi shu to’plamning faqatgina bir xil shtatda yashovchi odamlar qism to’plamlariga ajratilgan bo’linishining qismiy bo’linishi ekanligini ko’rsating.

51. Uzunligi 16 bo’lgan bitli satrlarning oxirgi sakkizta biti bir xil bo’lgan ekvivalentlik sinflaridan hosil qilingan bo’linishi, xuddi shu satrlarning oxirgi to’rtta biti bir xil bo’lgan ekvivalentlik sinflaridan hosil qilingan bo’linishining qismiy bo’linishi ekanligini ko’rsating.

    *52 va 53-mashqlarda $R_n$ orqali 5-misolda ta’riflangan ekvivalentlik munosabatlari oilasi nazarda tutilgan. Eslatib o’tamiz, $sR_nt$ o’rinli bo’ladi, agar $s$ va $t$ ikkita satr bo’lib $s=t$ bo’lsa yoki $s$ va $t$ kamida $n$ ta belgidan iborat bo’lib, dastlabki $n$ ta belgisi ustma-ust tushsa.*

52. Barcha bitli satrlar to’plamining $R_4$ ekvivalentlik munosabatiga nisbatan ekvivalentlik sinflaridan tuzilgan bo’linishi, $R_3$ ekvivalentlik munosabatiga nisbatan olingan bo’linishining qismiy bo’linishi (refinement) ekanligini ko’rsating.

53. C tilidagi barcha identifikatorlar to’plamining $R_{31}$ ekvivalentlik munosabatiga nisbatan tuzilgan bo’linishi, $R_8$ ekvivalentlik munosabatiga nisbatan olingan bo’linishining qismiy bo’linishi ekanligini ko’rsating. (,,Eski” C kompilyatorlari identifikatorlarning birinchi 8 ta belgisi mos kelsa ularni bir xil deb hisoblaydi, standart C da esa bu ko’rsatkich 31 ta belgini tashkil etadi.)

54. Faraz qilaylik, $R_1$ va $R_2$ munosabatlari $A$ to’plamdagi ekvivalentlik munosabatlari. $P_1$ va $P_2$ mos ravishda $R_1$ va $R_2$ ga mos keluvchi bo’linishlar bo’lsin. $R_1 \subseteq R_2$ o’rinli bo’ladi faqat va faqat qachonki $P_1$ bo’linish $P_2$ ning qismiy bo’linishi bo’lsagina o’rinli ekanligini ko’rsating.

55. $\{a, b, c, d, e\}$ to’plamida $\{(a, b), (a, c), (d, e)\}$ munosabatini o’z ichiga oluvchi eng kichik ekvivalentlik munosabatini toping.

56. Faraz qilaylik, $R_1$ va $R_2$ lar $S$ to’plamdagi ekvivalentlik munosabatlari. $R_1$ va $R_2$ ning quyidagi kombinatsiyalari albatta ekvivalentlik munosabati bo’lishi yoki bo’lmasligini aniqlang.

    1.  $R_1 \cup R_2$

    2.  $R_1 \cap R_2$

    3.  $R_1 \oplus R_2$

57. 2-misoldagi $R = \{(x, y) \mid x - y \text{ butun son}\}$ ekvivalentlik munosabatini ko’rib chiqing.

    1.  Ushbu ekvivalentlik munosabati uchun 1 ning ekvivalentlik sinfi qanday?

    2.  Ushbu ekvivalentlik munosabati uchun $1/2$ ning ekvivalentlik sinfi qanday?

58. ($\ast$) Uchta munchoqdan (beads) iborat bilaguzukdagi (bracelet) har bir munchoq rasmda ko’rsatilganidek qizil, oq yoki ko’k rangda bo’lishi mumkin. [1-munchoq: Qizil, 2-munchoq: Oq, 3-munchoq: Ko’k] Bilaguzuklar o’rtasidagi $R$ munosabatini quyidagicha ta’riflang: $(B_1, B_2)$ juftligi ($B_1$ va $B_2$ lar bilaguzuklar) $R$ ga tegishli bo’ladi faqat va faqat qachonki $B_2$ bilaguzukni $B_1$ ni aylantirish yoki aylantirib, so’ngra aks ettirish (reflecting) orqali hosil qilish mumkin bo’lsa.

    1.  $R$ ekvivalentlik munosabati ekanligini ko’rsating.

    2.  $R$ ning ekvivalentlik sinflari nimalardan iborat?

59. ($\ast$) $R$ $2 \times 2$ o’lchamli shaxmat doskasining barcha bo’yash usullari to’plamidagi munosabat bo’lsin, bunda to’rtta katakning har biri qizil yoki ko’k rangga bo’yalgan. $(C_1, C_2)$ juftligi $R$ ga tegishli bo’ladi ($C_1$ va $C_2$ har bir katagi ko’k yoki qizil bo’lgan $2 \times 2$ shaxmat doskalari) faqat va faqat qachonki $C_2$ ni $C_1$ dan shaxmat doskasini burish yoki uni burib, so’ngra aks ettirish orqali hosil qilish mumkin bo’lsa.

    1.  $R$ ekvivalentlik munosabati ekanligini ko’rsating.

    2.  $R$ ning ekvivalentlik sinflari nimalardan iborat?

60. 1.  $R$ $\mathbb{Z}^+$ dan $\mathbb{Z}^+$ ga o’tkazuvchi funksiyalar to’plamidagi shunday munosabat bo’lsinki, $(f, g)$ juftligi $R$ ga tegishli bo’ladi faqat va faqat qachonki $f$ funksiyasi $\Theta(g)$ bo’lsa (10-mavzuga qarang). $R$ ekvivalentlik munosabati ekanligini ko’rsating.

    2.  \(a\) qismdagi ekvivalentlik munosabati uchun $f(n) = n^2$ ni o’z ichiga olgan ekvivalentlik sinfini ta’riflang.

61. Uchta elementli to’plamda nechta turli xil ekvivalentlik munosabatlari mavjudligini ularni ro’yxatga olish orqali aniqlang.

62. To’rtta elementli to’plamda nechta turli xil ekvivalentlik munosabatlari mavjudligini ularni ro’yxatga olish orqali aniqlang.

63. Faraz qilaylik, biz 3-teoremadan foydalanib $R$ ekvivalentlik munosabatidan $P$ bo’linishini hosil qildik. Agar biz 3-teoremadan yana bir bor foydalanib, $P$ bo’linishidan yangi $R'$ ekvivalentlik munosabatini tuzsak, bu qanday ekvivalentlik munosabati bo’ladi?

64. Faraz qilaylik, biz 3-teoremadan foydalanib $P$ bo’linishdan $R$ ekvivalentlik munosabatini hosil qildik. Agar biz 3-teoremadan yana bir bor foydalanib, $R$ dan $P'$ bo’linishini tuzsak, bu qanday bo’linish bo’ladi?

65. Berilgan munosabatni o’z ichiga oluvchi eng kichik ekvivalentlik munosabatini topish algoritmini ishlab chiqing.
