<!-- Generated from 13-mavzu_Rekursiv_tariflar_va_algoritmlar_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. Owner-approved corrections applied (authoring/M13/errata.yaml): M13-CONS-01, M13-CONS-02. -->

# 13-BOB. Rekursiv ta’riflar va rekursiv algoritmlar <a id="M13-L-CH13"></a>

**13.1 Rekursiv ta’riflar va strukturaviy induksiya  
13.2 Rekursiv algoritmlar**

**B**a’zan obyektni oshkora ta’riflash qiyin, lekin uni **o’zi orqali** ta’riflash oson bo’ladi. Bu g’oya — **rekursiya** — ketma-ketliklar, funksiyalar, to’plamlar, satrlar, formulalar va daraxtlarni ta’riflashda, shuningdek, masalani o’zining kichikroq nusxasiga keltirib yechadigan **rekursiv algoritmlarda** qo’llaniladi.

Rekursiv ta’riflangan obyektlar haqidagi tasdiqlarni isbotlash uchun matematik induksiyaning maxsus shakli — **strukturaviy induksiya** ishlatiladi. Mavzuning ikkinchi qismida faktorial, daraja, EKUB, modulli daraja, chiziqli va binar qidiruvning rekursiv algoritmlari, ularning to’g’riligini induksiya bilan isbotlash, rekursiya va iteratsiyaning taqqoslanishi hamda **qo’shib saralash** (merge sort) algoritmi o’rganiladi.

## 13.1-§. Rekursiv ta’riflar va strukturaviy induksiya <a id="M13-L-13.1"></a>

### 13.1.1 Kirish <a id="M13-L-13.1.1"></a>

Ba’zan obyektni to’g’ridan-to’g’ri (oshkora) ta’riflash qiyin bo’ladi, ammo uni o’zi orqali ta’riflash oson bo’lishi mumkin. Bu jarayon **rekursiya** deb ataladi. Masalan, 13.1.1-rasmdagi tasvir rekursiv tarzda yaratilgan: dastlab asl rasm beriladi, so’ngra oldingi rasmlarning ustiga markazlashtirilgan kichikroq nusxalar ketma-ket joylashtiriladi.

<figure>
<p>
<a id="M13-L-FIG-13.1.1"></a>
*Rasm 13.1.1: Rekursiv ta’riflangan rasm.*
</p>
</figure>

Rekursiyadan ketma-ketliklar, funksiyalar va to’plamlarni ta’riflash uchun foydalanish mumkin. Odatda ketma-ketlik hadlari oshkora formula bilan beriladi: masalan, 2 ning darajalari ketma-ketligi $n = 0, 1, 2, \dots$ uchun $a_n = 2^n$. Biroq uni rekursiv tarzda ham berish mumkin: birinchi had $a_0 = 1$ va keyingi hadni oldingisidan topish qoidasi $a_{n+1} = 2a_n$ ($n = 0, 1, 2, \dots$) ko’rsatiladi (9-mavzudagi rekurrent munosabatlarni eslang). Ketma-ketlik rekursiv ta’riflanganda, u haqidagi natijalarni isbotlash uchun induksiyadan foydalanish mumkin.

To’plamni rekursiv ta’riflaganda **bazis qadamida** ba’zi boshlang’ich elementlar ko’rsatiladi, **rekursiv qadamda** esa mavjud elementlardan yangilarini qurish qoidasi beriladi. Bunday to’plamlar haqidagi natijalarni isbotlash uchun *strukturaviy induksiya* usulidan foydalaniladi.

### 13.1.2 Rekursiv ta’riflangan funksiyalar <a id="M13-L-13.1.2"></a>

Aniqlanish sohasi manfiymas butun sonlar to’plami bo’lgan funksiyani ta’riflash uchun ikki qadamdan foydalanamiz:

*BAZIS QADAMI:* Funksiyaning noldagi qiymatini ko’rsating.

*REKURSIV QADAM:* Funksiyaning butun sondagi qiymatini uning kichikroq butun sonlardagi qiymatlaridan topish qoidasini bering.

Bunday ta’rif **rekursiv** yoki **induktiv ta’rif** deb ataladi. Manfiymas butun sonlar to’plamidan haqiqiy sonlarga o’tkazuvchi $f(n)$ funksiya $a_0, a_1, \dots$ ketma-ketlik bilan bir xil narsa ($a_i=f(i)$). Shuning uchun haqiqiy qiymatli ketma-ketlikni rekurrent munosabat bilan berish — shunday funksiyani rekursiv ta’riflash demakdir.

<a id="M13-L-EX-13.1-01"></a>
**MISOL 1**

$f$ funksiya quyidagicha rekursiv ta’riflangan bo’lsin: $$f(0) = 3, \qquad f(n + 1) = 2f(n) + 3.$$ $f(1), f(2), f(3)$ va $f(4)$ ni toping.

***Yechim:*** Rekursiv ta’rifdan: $$\begin{aligned}
f(1) &= 2f(0) + 3 = 2 \cdot 3 + 3 = 9, \\ f(2) &= 2f(1) + 3 = 2 \cdot 9 + 3 = 21, \\
f(3) &= 2f(2) + 3 = 2 \cdot 21 + 3 = 45, \\ f(4) &= 2f(3) + 3 = 2 \cdot 45 + 3 = 93.
\end{aligned}$$

---

Rekursiv ta’riflangan funksiyalar **yaxshi aniqlangan**: har bir manfiymas butun son uchun funksiyaning qiymati bir qiymatli aniqlanadi — ta’rifning ikki qismini qanday tartibda qo’llamaylik, bir xil qiymat chiqadi. Bu matematik induksiya prinsipining natijasidir.

<a id="M13-L-EX-13.1-02"></a>
**MISOL 2**

$a$ noldan farqli haqiqiy son, $n$ manfiymas butun son bo’lsa, $a^n$ ning rekursiv ta’rifini bering.

***Yechim:*** Ta’rif ikki qismdan iborat: $a^0 = 1$ va $n = 0, 1, 2, \dots$ uchun $a^{n+1} = a \cdot a^n$. Bu ikki tenglik barcha manfiymas $n$ uchun $a^n$ ni yagona aniqlaydi.

---

<a id="M13-L-EX-13.1-03"></a>
**MISOL 3**

$\displaystyle\sum_{k=0}^{n} a_k$ yig’indining rekursiv ta’rifini bering.

***Yechim:*** Birinchi qism: $\displaystyle\sum_{k=0}^{0} a_k = a_0$.  Ikkinchi qism: $\displaystyle\sum_{k=0}^{n+1} a_k = \Big( \sum_{k=0}^{n} a_k \Big) + a_{n+1}$.

---

Ba’zi rekursiv ta’riflarda funksiyaning dastlabki $k$ ta butun sondagi qiymatlari beriladi va keyingi qiymat oldingi $k$ ta qiymatning ba’zilari yoki barchasi orqali topiladi. Bunday ta’riflar ham yaxshi aniqlangan funksiyani berishi kuchli induksiyadan kelib chiqadi.

**Fibonachchi sonlari** $f_0, f_1, f_2, \dots$ shunday ta’riflanadi: $f_0 = 0$, $f_1 = 1$ va $$f_n = f_{n-1} + f_{n-2}, \qquad n = 2, 3, 4, \dots$$ ($f_n$ ni ketma-ketlikning $n$-hadi yoki $f(n)$ funksiyaning qiymati deb tushunish mumkin.) Rekursiv ta’rifdan foydalanib Fibonachchi sonlarining ko’p xossalarini isbotlash mumkin.

<a id="M13-L-EX-13.1-04"></a>
**MISOL 4**

$n \ge 3$ bo’lganda $f_n > \alpha^{n-2}$ ekanligini ko’rsating, bu yerda $\alpha = (1 + \sqrt{5})/2$.

***Yechim:*** Kuchli induksiyadan foydalanamiz. $P(n)$ — ,,$f_n > \alpha^{n-2}$” mulohazasi.

*BAZIS QADAMI:* $\alpha < 2 = f_3$ va $\alpha^2 = (3 + \sqrt{5})/2 < 3 = f_4$, shuning uchun $P(3)$ va $P(4)$ o’rinli.

*INDUKTIV QADAM:* Barcha $3 \le j \le k$ ($k \ge 4$) uchun $P(j)$ o’rinli bo’lsin. $P(k+1)$, ya’ni $f_{k+1} > \alpha^{k-1}$ ni ko’rsatamiz. $\alpha$ soni $x^2 - x - 1 = 0$ tenglamaning ildizi, shuning uchun $\alpha^2 = \alpha + 1$ va $$\alpha^{k-1} = \alpha^2 \cdot \alpha^{k-3} = (\alpha + 1)\alpha^{k-3} = \alpha^{k-2} + \alpha^{k-3}.$$ Induktiv farazga ko’ra $f_{k-1} > \alpha^{k-3}$ va $f_k > \alpha^{k-2}$, demak $$f_{k+1} = f_k + f_{k-1} > \alpha^{k-2} + \alpha^{k-3} = \alpha^{k-1}.$$ Demak, $P(k+1)$ o’rinli.

---

Eslatma 4-misoldagi induktiv qadamda $P(k+1)$ faqat $k \ge 4$ uchun barcha $P(j)$, $3 \le j \le k$, farazidan keltirib chiqarilgan. Demak, induktiv qadam $P(3) \to P(4)$ ni ko’rsat*maydi* — shuning uchun bazis qadamda $P(4)$ ni ham alohida tekshirish shart edi.

Endi 12-mavzuda o’rganilgan Yevklid algoritmi $a \ge b$ bo’lganda $O(\log b)$ ta bo’lish bajarishini isbotlay olamiz.

**1-TEOREMA (LAME TEOREMASI)** $a$ va $b$ musbat butun sonlar, $a \ge b$ bo’lsin. U holda Yevklid algoritmi $\gcd(a,b)$ ni topishda bajaradigan bo’lishlar soni $b$ ning o’nlik raqamlari sonining besh baravaridan oshmaydi.

*Isbot:* Yevklid algoritmi $a = r_0$, $b = r_1$ uchun quyidagi tengliklarni hosil qiladi: $$\begin{aligned}
r_0 &= r_1q_1 + r_2, & 0 &\le r_2 < r_1, \\
r_1 &= r_2q_2 + r_3, & 0 &\le r_3 < r_2, \\
&\;\,\vdots \\
r_{n-2} &= r_{n-1}q_{n-1} + r_n, & 0 &\le r_n < r_{n-1}, \\
r_{n-1} &= r_nq_n.
\end{aligned}$$ Bu yerda $r_n = \gcd(a,b)$ ni topish uchun $n$ ta bo’lish bajarilgan. $q_1, \dots, q_{n-1}$ bo’linmalarning har biri kamida 1 ga teng, $q_n \ge 2$ esa $r_n < r_{n-1}$ bo’lgani uchun o’rinli. Bundan $$\begin{aligned}
r_n &\ge 1 = f_2, \\
r_{n-1} &\ge 2r_n \ge 2f_2 = f_3, \\
r_{n-2} &\ge r_{n-1} + r_n \ge f_3 + f_2 = f_4, \\
&\;\,\vdots \\
r_2 &\ge r_3 + r_4 \ge f_{n-1} + f_{n-2} = f_n, \\
b &= r_1 \ge r_2 + r_3 \ge f_n + f_{n-1} = f_{n+1}.
\end{aligned}$$ Demak, algoritm $n$ ta bo’lish bajarsa, $b \ge f_{n+1}$. 4-misolga ko’ra $n \ge 2$ uchun $f_{n+1} > \alpha^{n-1}$, shuning uchun $b > \alpha^{n-1}$. $\log_{10} \alpha \approx 0{,}209 > 1/5$ bo’lgani uchun $$\log_{10} b > (n-1)\log_{10} \alpha > (n-1)/5.$$ Demak, $n-1 < 5 \log_{10} b$. Agar $b$ ning o’nlik yozuvida $k$ ta raqam bo’lsa, $b < 10^k$, $\log_{10} b < k$, ya’ni $n-1 < 5k$, butun sonlar uchun esa $n \le 5k$.

$b$ ning raqamlari soni $\lfloor \log_{10} b \rfloor + 1 \le \log_{10} b + 1$ bo’lgani uchun Lame teoremasidan bo’lishlar soni $5(\log_{10} b + 1)$ dan oshmasligi kelib chiqadi. Bu ifoda $O(\log b)$, ya’ni Yevklid algoritmi $O(\log b)$ ta bo’lish bajaradi.

**FIBONACHCHI (1170 – 1250)**

Fibonachchi (*filius Bonacci* — ,,Bonachchining o’g’li” iborasining qisqartmasi) Pizalik Leonardo nomi bilan ham tanilgan. U Italiyaning savdo markazi bo’lgan Pizada tug’ilgan. Fibonachchi Yaqin Sharq bo’ylab keng sayohat qilgan savdogar bo’lib, u yerda arab matematikasi bilan tanishgan. *Liber Abaci* kitobida u Yevropani arab raqamlari va arifmetik algoritmlar bilan tanishtirdi; mashhur quyonlar masalasi ham aynan shu kitobda paydo bo’lgan. Fibonachchi geometriya, trigonometriya va Diofant tenglamalari haqida ham kitoblar yozgan.

**GABRIEL LAME (1795 – 1870)**

Lame 1813–1817-yillarda Politexnika maktabida (École Polytechnique), so’ng Kon maktabida o’qigan. 1820-yilda Rossiyaga ketib, Sankt-Peterburgdagi Yo’llar va transport maktabining direktori bo’lgan; u yerda dars berish bilan birga yo’llar va ko’priklarni loyihalagan. 1832-yilda Parijga qaytib, Politexnika maktabida fizika kafedrasini boshqargan, konlarda bosh muhandis bo’lgan va temir yo’llar qurilishida qatnashgan. Lame sonlar nazariyasi, amaliy matematika va termodinamikaga hissa qo’shgan; uning eng mashhur ishi egri chiziqli koordinatalarni kiritishdir. Sonlar nazariyasida u Fermaning buyuk teoremasini $n=7$ uchun isbotlagan va Yevklid algoritmidagi bo’lishlar soni uchun yuqori chegarani bergan. Gauss uni o’z davrining eng yetuk fransuz matematigi deb hisoblagan.

### 13.1.3 Rekursiv ta’riflangan to’plamlar va strukturalar <a id="M13-L-13.1.3"></a>

To’plamlarning rekursiv ta’riflari ham ikki qismdan — **bazis qadami** va **rekursiv qadamdan** iborat. Bazis qadamida boshlang’ich elementlar majmuasi ko’rsatiladi, rekursiv qadamda esa to’plamga tegishli ekani ma’lum elementlardan yangilarini hosil qilish qoidalari beriladi. Rekursiv ta’rif **istisno qoidasini** ham o’z ichiga oladi: to’plamda bazis qadamida ko’rsatilgan yoki rekursiv qadamni bir yoki bir necha marta qo’llab hosil qilingan elementlardan boshqa hech narsa yo’q. Biz bu qoidani doim o’rinli deb hisoblaymiz.

<a id="M13-L-EX-13.1-05"></a>
**MISOL 5**

Butun sonlar to’plamining quyidagicha ta’riflangan $S$ qism-to’plamini qaraylik:

*BAZIS QADAMI:* $3 \in S$.

*REKURSIV QADAM:* Agar $x \in S$ va $y \in S$ bo’lsa, $x + y \in S$.

$S$ ga tegishli elementlar: bazis qadamidan $3$; rekursiv qadamning birinchi qo’llanilishidan $3 + 3 = 6$; ikkinchisidan $3 + 6 = 6 + 3 = 9$ va $6 + 6 = 12$; va hokazo. 10-misolda $S$ aynan 3 ga karrali barcha musbat sonlar to’plami ekanini ko’rsatamiz.

---

Rekursiv ta’riflar satrlarni (stringlarni) o’rganishda muhim rol o’ynaydi. $\Sigma$ alifbo ustidagi satr — $\Sigma$ belgilaridan iborat chekli ketma-ketlik.

<a id="M13-L-DEF-01"></a>
> **Ta'rif 1.**
>
> $\Sigma$ alifbo ustidagi *satrlar* to’plami $\Sigma^*$ quyidagicha rekursiv ta’riflanadi:
>
> *BAZIS QADAMI:* $\lambda \in \Sigma^*$ ($\lambda$ — hech qanday belgisiz *bo’sh satr*).
>
> *REKURSIV QADAM:* Agar $w \in \Sigma^*$ va $x \in \Sigma$ bo’lsa, $wx \in \Sigma^*$.
>


Bazis qadami bo’sh satr $\Sigma^*$ ga tegishli ekanini aytadi; rekursiv qadam esa satr oxiriga $\Sigma$ dan bitta belgi qo’shib yangi satr hosil qilishga imkon beradi. Har bir qo’llanilishda bitta belgi ko’p bo’lgan satrlar paydo bo’ladi.

<a id="M13-L-EX-13.1-06"></a>
**MISOL 6**

$\Sigma = \{0, 1\}$ bo’lsa, $\Sigma^*$ — barcha bit satrlar to’plami: bazis qadamidan $\lambda$; birinchi qo’llanilishdan $0$ va $1$; ikkinchisidan $00, 01, 10, 11$; va hokazo.

---

Rekursiv ta’riflar yordamida rekursiv ta’riflangan to’plam elementlari ustidagi amallar va funksiyalarni ham aniqlash mumkin.

<a id="M13-L-DEF-02"></a>
> **Ta'rif 2.**
>
> Ikki satrning *konkatenatsiyasi* ($\cdot$) quyidagicha rekursiv ta’riflanadi:
>
> *BAZIS QADAMI:* Agar $w \in \Sigma^*$ bo’lsa, $w \cdot \lambda = w$.
>
> *REKURSIV QADAM:* Agar $w_1, w_2 \in \Sigma^*$ va $x \in \Sigma$ bo’lsa, $w_1 \cdot (w_2x) = (w_1 \cdot w_2)x$.
>


Konkatenatsiya ko’pincha $w_1 \cdot w_2$ o’rniga $w_1w_2$ deb yoziladi: u $w_1$ ning belgilaridan va ulardan keyin keluvchi $w_2$ ning belgilaridan iborat. Masalan, $w_1 = abra$, $w_2 = cadabra$ bo’lsa, $w_1w_2 = abracadabra$.

<a id="M13-L-EX-13.1-07"></a>
**MISOL 7**

**Satr uzunligi.**  $w$ satrning uzunligi $l(w)$ ning rekursiv ta’rifini bering.

***Yechim:*** $l(\lambda) = 0$; $l(wx) = l(w) + 1$, agar $w \in \Sigma^*$ va $x \in \Sigma$ bo’lsa.

---

Rekursiv ta’riflarning yana bir muhim qo’llanilishi — turli **to’g’ri tuzilgan formulalarni** (well-formed formulae) ta’riflash.

<a id="M13-L-EX-13.1-08"></a>
**MISOL 8**

**Mulohazalar mantiqidagi to’g’ri tuzilgan formulalar.**  $\mathbf{T}$, $\mathbf{F}$, mulohaza o’zgaruvchilari va $\{\neg, \land, \lor, \rightarrow, \leftrightarrow\}$ amallaridan tuzilgan formulalar:

*BAZIS QADAMI:* $\mathbf{T}$, $\mathbf{F}$ va har bir mulohaza o’zgaruvchisi $s$ — to’g’ri tuzilgan formula.

*REKURSIV QADAM:* Agar $E$ va $F$ to’g’ri tuzilgan formulalar bo’lsa, $(\neg E)$, $(E \land F)$, $(E \lor F)$, $(E \rightarrow F)$ va $(E \leftrightarrow F)$ ham to’g’ri tuzilgan formulalar.

Masalan, $\mathbf{T}, \mathbf{F}, p, q$ — formulalar; birinchi qo’llanilishdan $(p \lor q)$, $(p \rightarrow \mathbf{F})$, $(\mathbf{F} \rightarrow q)$, $(q \land \mathbf{F})$; ikkinchisidan $((p \lor q) \rightarrow (q \land \mathbf{F}))$, $(q \lor (p \lor q))$, $((p \rightarrow \mathbf{F}) \rightarrow \mathbf{T})$. Ammo $p \neg \land q$, $pq \land$ va $\neg \land pq$ to’g’ri tuzilgan formula *emas* — ularni ta’rif qoidalari bilan hosil qilib bo’lmaydi.

---

<a id="M13-L-EX-13.1-09"></a>
**MISOL 9**

**Operatorlar va operandlarning to’g’ri tuzilgan formulalari.**  O’zgaruvchilar, raqamlar va $\{+, -, *, /, \uparrow\}$ amallaridan ($*$ — ko’paytirish, $\uparrow$ — darajaga ko’tarish) iborat formulalar:

*BAZIS QADAMI:* Agar $x$ raqam yoki o’zgaruvchi bo’lsa, $x$ — to’g’ri tuzilgan formula.

*REKURSIV QADAM:* Agar $F$ va $G$ to’g’ri tuzilgan formulalar bo’lsa, $(F + G)$, $(F - G)$, $(F * G)$, $(F / G)$ va $(F \uparrow G)$ ham to’g’ri tuzilgan formulalar.

Masalan, $x, y, 0, 3$ — formulalar; bir marta qo’llab $(x + 3)$, $(3 + y)$, $(x - y)$, $(3 - 0)$, $(x * 3)$, $(3 / 0)$, $(3 \uparrow x)$ kabilar, ikki marta qo’llab $((x + 3) + 3)$ va $(x - (3 * y))$ hosil bo’ladi. ($(3/0)$ ham formula hisoblanadi, chunki bu yerda faqat sintaksis muhim.) $x\,3\,+$,  $y * + x$ va $*x/y$ esa to’g’ri tuzilgan formula emas.

---

Daraxtlar graflarning maxsus turi bo’lib, graf uchlar va ularning ba’zi juftlarini bog’lovchi qirralardan tashkil topadi. Graflar va daraxtlar keyingi mavzularda batafsil o’rganiladi; bu yerda ularning rekursiv ta’riflari bilan tanishamiz.

<a id="M13-L-DEF-03"></a>
> **Ta'rif 3.**
>
> *Ildizli daraxtlar* to’plami (ildizli daraxt — *ildiz* deb ataluvchi ajratilgan uchli uchlar va ularni bog’lovchi qirralar to’plami):
>
> *BAZIS QADAMI:* Yagona $r$ uch — ildizli daraxt.
>
> *REKURSIV QADAM:* $T_1, T_2, \dots, T_n$ — mos ravishda $r_1, \dots, r_n$ ildizli, o’zaro kesishmaydigan ildizli daraxtlar bo’lsin. Ularning hech biriga tegishli bo’lmagan $r$ ildizni olib, $r$ dan har bir $r_1, \dots, r_n$ ga qirra o’tkazsak, hosil bo’lgan graf ham ildizli daraxt.
>


<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M13-L-FIG-13.1.2"></a>
*Rasm 13.1.2: Ildizli daraxtlarni qurish.*
</p>
</figure>

13.1.2-rasmda bazis qadamidan va rekursiv qadamni bir va ikki marta qo’llashdan hosil bo’lgan ba’zi ildizli daraxtlar ko’rsatilgan. Har bir qo’llanilishda cheksiz ko’p ildizli daraxt hosil bo’ladi.

**Binar daraxtlar** — ildizli daraxtlarning maxsus turi. Ularning ikki turini ko’ramiz: *kengaytirilgan* va *to’la* binar daraxtlar. Ikkala ta’rifning rekursiv qadamida ikkita binar daraxt birlashtirilib, biri chap, ikkinchisi o’ng qism-daraxt bo’lgan yangi daraxt hosil qilinadi. Kengaytirilgan binar daraxtlarda chap yoki o’ng qism-daraxt bo’sh bo’lishi mumkin, to’la binar daraxtlarda esa yo’q. Binar daraxtlar qidirish va saralash algoritmlarida, ma’lumotlarni siqishda va boshqa ko’plab sohalarda qo’llaniladi.

<a id="M13-L-DEF-04"></a>
> **Ta'rif 4.**
>
> *Kengaytirilgan binar daraxtlar* to’plami:
>
> *BAZIS QADAMI:* Bo’sh to’plam — kengaytirilgan binar daraxt.
>
> *REKURSIV QADAM:* Agar $T_1$ va $T_2$ o’zaro kesishmaydigan kengaytirilgan binar daraxtlar bo’lsa, $r$ ildizdan hamda (bo’sh bo’lmaganda) $r$ ni chap qism-daraxt $T_1$ va o’ng qism-daraxt $T_2$ ildizlariga bog’lovchi qirralardan iborat $T_1 \cdot T_2$ daraxt ham kengaytirilgan binar daraxt.
>


<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M13-L-FIG-13.1.3"></a>
*Rasm 13.1.3: Kengaytirilgan binar daraxtlarni qurish.*
</p>
</figure>

13.1.3-rasmda rekursiv qadamni bir martadan uch martagacha qo’llab kengaytirilgan binar daraxtlar qanday qurilishi ko’rsatilgan. To’la binar daraxtlar ta’rifi bulardan faqat bazis qadami bilan farq qiladi.

<a id="M13-L-DEF-05"></a>
> **Ta'rif 5.**
>
> *To’la binar daraxtlar* to’plami:
>
> *BAZIS QADAMI:* Bitta $r$ uchdan iborat daraxt — to’la binar daraxt.
>
> *REKURSIV QADAM:* Agar $T_1$ va $T_2$ o’zaro kesishmaydigan to’la binar daraxtlar bo’lsa, $r$ ildizdan va $r$ ni chap qism-daraxt $T_1$ hamda o’ng qism-daraxt $T_2$ ildizlariga bog’lovchi qirralardan iborat $T_1 \cdot T_2$ daraxt ham to’la binar daraxt.
>


<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M13-L-FIG-13.1.4"></a>
*Rasm 13.1.4: To’la binar daraxtlarni qurish.*
</p>
</figure>

### 13.1.4 Strukturaviy induksiya <a id="M13-L-13.1.4"></a>

Rekursiv ta’riflangan to’plamlar haqidagi natijalarni isbotlash uchun odatda matematik induksiyaning biror shaklidan foydalaniladi. 10-misol bu bog’lanishni ko’rsatadi.

<a id="M13-L-EX-13.1-10"></a>
**MISOL 10**

5-misoldagi $S$ to’plam ($3 \in S$; $x, y \in S \Rightarrow x + y \in S$) 3 ga karrali barcha musbat butun sonlar to’plami ekanini ko’rsating.

***Yechim:*** $A$ — 3 ga bo’linadigan barcha musbat butun sonlar to’plami bo’lsin. $A = S$ uchun $A \subseteq S$ va $S \subseteq A$ ni ko’rsatamiz.

$A \subseteq S$: matematik induksiya bilan. $P(n)$ — ,,$3n \in S$”. Bazis: $3 \cdot 1 = 3 \in S$ (ta’rifning birinchi qismi). Induktiv qadam: $3k \in S$ bo’lsin; $3 \in S$ bo’lgani uchun ta’rifning ikkinchi qismiga ko’ra $3k + 3 = 3(k + 1) \in S$.

$S \subseteq A$: bazis qadamidagi element $3 = 3 \cdot 1$ — 3 ga bo’linadi, ya’ni $A$ da. Rekursiv qadamda $x, y \in S$ va $x, y \in A$ deb faraz qilsak, $3 \mid x$ va $3 \mid y$, demak (11-mavzudagi 1-teoremaga ko’ra) $3 \mid (x + y)$, ya’ni $x+y\in A$.

---

Rekursiv ta’riflangan to’plamlar haqidagi natijalarni isbotlashda bevosita matematik induksiya o’rniga uning qulayroq shakli — **strukturaviy induksiyadan** foydalanish mumkin. U ikki qismdan iborat:

*BAZIS QADAMI:* Natija ta’rifning bazis qadamida ko’rsatilgan barcha elementlar uchun o’rinli ekanini ko’rsating.

*REKURSIV QADAM:* Agar natija rekursiv qadamda yangi elementlarni qurish uchun ishlatiladigan har bir element uchun o’rinli bo’lsa, u yangi elementlar uchun ham o’rinli ekanini ko’rsating.

Strukturaviy induksiyaning to’g’riligi manfiymas butun sonlar uchun matematik induksiyadan kelib chiqadi. $P(n)$ — ,,natija rekursiv qadamni $n$ yoki undan kam marta qo’llab hosil qilingan barcha elementlar uchun o’rinli” mulohazasi bo’lsin. Strukturaviy induksiyaning bazis qadami $P(0)$ ni, rekursiv qadami esa $P(k) \to P(k+1)$ ni beradi. Matematik induksiyaga ko’ra $P(n)$ barcha $n \ge 0$ uchun o’rinli, ya’ni natija ta’rif bilan hosil qilinadigan barcha elementlar uchun to’g’ri.

**STRUKTURAVIY INDUKSIYA MISOLLARI.** 8-misoldagi formulalar haqidagi natijani isbotlash uchun quyidagilarni bajarish kerak:

*BAZIS QADAMI:* Natija $\mathbf{T}$, $\mathbf{F}$ va har bir mulohaza o’zgaruvchisi $s$ uchun o’rinli.

*REKURSIV QADAM:* Agar natija $p$ va $q$ formulalar uchun o’rinli bo’lsa, u $(\neg p)$, $(p \lor q)$, $(p \land q)$, $(p \rightarrow q)$ va $(p \leftrightarrow q)$ uchun ham o’rinli.

<a id="M13-L-EX-13.1-11"></a>
**MISOL 11**

8-misoldagi har bir to’g’ri tuzilgan formulada chap va o’ng qavslar soni teng ekanini ko’rsating.

*BAZIS QADAMI:* $\mathbf{T}$, $\mathbf{F}$ va $s$ da qavs yo’q — chap va o’ng qavslar soni teng (nol).

*REKURSIV QADAM:* $p$ va $q$ formulalarda $l_p = r_p$ va $l_q = r_q$ bo’lsin ($l$ — chap, $r$ — o’ng qavslar soni). $(\neg p)$ da chap qavslar $l_p + 1$, o’ng qavslar $r_p + 1$ ta; qolgan to’rt formulaning har birida chap qavslar $l_p + l_q + 1$, o’ng qavslar $r_p + r_q + 1$ ta. Demak, har birida chap va o’ng qavslar soni teng.

---

$P(w)$ — $\Sigma^*$ satrlar to’plamidagi mulohazaviy funksiya bo’lsa, barcha satrlar uchun $P(w)$ ni strukturaviy induksiya bilan isbotlashda: *bazis* — $P(\lambda)$ ni ko’rsatish; *rekursiv qadam* — $P(w)$ dan har bir $x \in \Sigma$ uchun $P(wx)$ ni keltirib chiqarish.

<a id="M13-L-EX-13.1-12"></a>
**MISOL 12**

$x, y \in \Sigma^*$ bo’lganda $l(xy) = l(x) + l(y)$ ekanini strukturaviy induksiya bilan isbotlang.

***Yechim:*** 1-ta’rif va 7-misoldagi $l(\lambda) = 0$, $l(wx) = l(w) + 1$ ga tayanamiz. $P(y)$ — ,,har qanday $x \in \Sigma^*$ uchun $l(xy) = l(x) + l(y)$”.

*BAZIS QADAMI:* $l(x\lambda) = l(x) = l(x) + 0 = l(x) + l(\lambda)$ — $P(\lambda)$ o’rinli.

*REKURSIV QADAM:* $P(y)$ o’rinli bo’lsin; $a \in \Sigma$ uchun $P(ya)$ ni ko’rsatamiz. Ta’rifga ko’ra $l(xya) = l(xy) + 1$ va $l(ya) = l(y) + 1$, induktiv farazga ko’ra $l(xy) = l(x) + l(y)$. Demak, $$l(xya) = l(x) + l(y) + 1 = l(x) + l(ya). \eqno{{\blacktriangleleft}}$$

---

To’la binar daraxtlar haqidagi natijani strukturaviy induksiya bilan isbotlash uchun: *bazis* — natija bitta uchli daraxt uchun o’rinli; *rekursiv qadam* — natija $T_1$ va $T_2$ uchun o’rinli bo’lsa, $T_1 \cdot T_2$ uchun ham o’rinli. Avval ikkita rekursiv ta’rif kiritamiz.

<a id="M13-L-DEF-06"></a>
> **Ta'rif 6.**
>
> To’la binar daraxt $T$ ning *balandligi* $h(T)$:
>
> *BAZIS QADAMI:* Faqat $r$ ildizdan iborat $T$ uchun $h(T) = 0$.
>
> *REKURSIV QADAM:* $T = T_1 \cdot T_2$ uchun $h(T) = 1 + \max(h(T_1), h(T_2))$.
>


To’la binar daraxtdagi uchlar soni $n(T)$ ham rekursiv formulani qanoatlantiradi: bitta uchli daraxt uchun $n(T) = 1$;  $T = T_1 \cdot T_2$ uchun $n(T) = 1 + n(T_1) + n(T_2)$.

**2-TEOREMA** Agar $T$ to’la binar daraxt bo’lsa, $n(T) \le 2^{h(T)+1} - 1$.

*Isbot:* Strukturaviy induksiya bilan.

*BAZIS QADAMI:* Bitta uchli daraxt uchun $n(T) = 1$, $h(T) = 0$ va $1 \le 2^{0+1} - 1 = 1$.

*REKURSIV QADAM:* $n(T_1) \le 2^{h(T_1)+1} - 1$ va $n(T_2) \le 2^{h(T_2)+1} - 1$ bo’lsin. U holda $$\begin{aligned}
n(T) &= 1 + n(T_1) + n(T_2) && \text{($n(T)$ formulasi)} \\
&\le 1 + (2^{h(T_1)+1} - 1) + (2^{h(T_2)+1} - 1) && \text{(induktiv faraz)} \\
&\le 2 \cdot \max(2^{h(T_1)+1}, 2^{h(T_2)+1}) - 1 && \text{(yig'indi $\le$ 2$\cdot$max)} \\
&= 2 \cdot 2^{\max(h(T_1), h(T_2))+1} - 1 && \\
&= 2 \cdot 2^{h(T)} - 1 = 2^{h(T)+1} - 1. && \text{($h(T)$ ta'rifi)}
\end{aligned}$$

### 13.1.5 Umumlashgan induksiya <a id="M13-L-13.1.5"></a>

Matematik induksiyani butun sonlardan tashqari *to’la tartiblangan* boshqa to’plamlarga ham kengaytirish mumkin. Masalan, manfiymas butun sonlar juftliklari to’plami $\mathbf{N} \times \mathbf{N}$ da **leksikografik tartib** kiritamiz: agar $x_1 < x_2$ yoki $x_1 = x_2$ va $y_1 < y_2$ bo’lsa, $(x_1, y_1)$ juftlik $(x_2, y_2)$ dan kichik. Bu tartibda $\mathbf{N} \times \mathbf{N}$ ning har bir bo’sh bo’lmagan qism-to’plami eng kichik elementga ega. Shuning uchun $a_{m,n}$ hadlarni rekursiv ta’riflab, ular haqidagi natijalarni induksiyaning shu varianti bilan isbotlash mumkin.

<a id="M13-L-EX-13.1-13"></a>
**MISOL 13**

$a_{0,0} = 0$ va $$a_{m,n} = \begin{cases} a_{m-1,n} + 1, & \text{agar } n = 0 \text{ va } m > 0, \\ a_{m,n-1} + n, & \text{agar } n > 0 \end{cases}$$ bo’lsin. Barcha $(m, n) \in \mathbf{N} \times \mathbf{N}$ uchun $a_{m,n} = m + n(n + 1)/2$ ekanini ko’rsating.

***Yechim:*** Umumlashgan induksiyadan foydalanamiz.

*BAZIS QADAMI:* $(m,n) = (0,0)$: $a_{0,0} = 0 = 0 + 0 \cdot 1/2$.

*INDUKTIV QADAM:* Leksikografik tartibda $(m,n)$ dan kichik barcha $(m',n')$ uchun formula o’rinli bo’lsin. Agar $n = 0$ bo’lsa, $a_{m,0} = a_{m-1,0} + 1 = (m - 1) + 1 = m$. Agar $n > 0$ bo’lsa, $(m, n-1)$ kichikroq juftlik, shuning uchun $$a_{m,n} = a_{m,n-1} + n = m + \frac{(n-1)n}{2} + n = m + \frac{n(n+1)}{2}. \eqno{{\blacktriangleleft}}$$

---

### 13.1.6 Mashqlar <a id="M13-L-13.1.6"></a>

1.  $f(0) = 1$ va $n = 0, 1, 2, \dots$ uchun quyidagicha ta’riflangan $f$ uchun $f(1), f(2), f(3), f(4)$ ni toping: a) $f(n+1) = f(n) + 2$; b) $f(n+1) = 3f(n)$; c) $f(n+1) = 2^{f(n)}$; d) $f(n+1) = f(n)^2 + f(n) + 1$.

2.  $f(0) = 3$ bo’lsin. $f(1), \dots, f(5)$ ni toping: a) $f(n+1) = -2f(n)$; b) $f(n+1) = 3f(n) + 7$; c) $f(n+1) = f(n)^2 - 2f(n) - 2$; d) $f(n+1) = 3^{f(n)/3}$.

3.  $f(0) = -1$, $f(1) = 2$ bo’lsin. $f(2), \dots, f(5)$ ni toping: a) $f(n+1) = f(n) + 3f(n-1)$; b) $f(n+1) = f(n)^2 f(n-1)$; c) $f(n+1) = 3f(n)^2 - 4f(n-1)^2$; d) $f(n+1) = f(n-1)/f(n)$.

4.  $f(0) = f(1) = 1$ bo’lsin. $f(2), \dots, f(5)$ ni toping: a) $f(n+1) = f(n) - f(n-1)$; b) $f(n+1) = f(n)f(n-1)$; c) $f(n+1) = f(n)^2 + f(n-1)^3$; d) $f(n+1) = f(n)/f(n-1)$.

5.  Quyidagilar manfiymas butun sonlardan butun sonlarga $f$ funksiyaning to’g’ri rekursiv ta’rifi bo’ladimi? Agar shunday bo’lsa, $f(n)$ formulasini toping va isbotlang. a) $f(0) = 0$, $f(n) = 2f(n-2)$ ($n \ge 1$); b) $f(0) = 1$, $f(n) = f(n-1) - 1$ ($n \ge 1$); c) $f(0) = 2$, $f(1) = 3$, $f(n) = f(n-1) - 1$ ($n \ge 2$); d) $f(0) = 1$, $f(1) = 2$, $f(n) = 2f(n-2)$ ($n \ge 2$); e) $f(0) = 1$, $n$ toq bo’lsa $f(n) = 3f(n-1)$, $n \ge 2$ juft bo’lsa $f(n) = 9f(n-2)$.

6.  Xuddi shu savol: a) $f(0) = 1$, $f(n) = -f(n-1)$ ($n \ge 1$); b) $f(0) = 1$, $f(1) = 0$, $f(2) = 2$, $f(n) = 2f(n-3)$ ($n \ge 3$); c) $f(0) = 0$, $f(1) = 1$, $f(n) = 2f(n+1)$ ($n \ge 2$); d) $f(0) = 0$, $f(1) = 1$, $f(n) = 2f(n-1)$ ($n \ge 1$); e) $f(0) = 2$, $n$ toq bo’lsa $f(n) = f(n-1)$, $n \ge 2$ bo’lsa $f(n) = 2f(n-2)$.

7.  $a_n = 6n$ ketma-ketlikni rekursiv ta’riflang.

8.  Fibonachchi sonlari uchun $f_1^2 + f_2^2 + \dots + f_n^2 = f_nf_{n+1}$ ekanini isbotlang.

9.  $\Sigma^*$ dagi satrlarning teskarisi $w^R$ ni rekursiv ta’riflang va $(w_1w_2)^R = w_2^Rw_1^R$ ni isbotlang.

10. To’la binar daraxtning barglari soni $l(T)$ ni rekursiv ta’riflang va $l(T) = i(T) + 1$ ni isbotlang ($i(T)$ — ichki uchlar soni).

## 13.2-§. Rekursiv algoritmlar <a id="M13-L-13.2"></a>

### 13.2.1 Kirish <a id="M13-L-13.2.1"></a>

Ba’zan masalaning yechimini xuddi shu masalaning kichikroq kiritish qiymatli yechimiga keltirish mumkin. Masalan, $b > a$ bo’lganda $\gcd(a, b)$ ni topish masalasi kichikroq juftlik $\gcd(b \textbf{ mod } a, a)$ ga keltiriladi, chunki $\gcd(b \textbf{ mod } a, a) = \gcd(a, b)$. Bunday keltirish yechimi ma’lum bo’lgan boshlang’ich holatga ($\gcd(0, a) = a$) yetguncha davom etadi.

Hazil ,,Rekursiyani tushunish uchun avvalo rekursiyani tushunish kerak.”

<a id="M13-L-DEF-07"></a>
> **Ta'rif 7.**
>
> Agar algoritm masalani xuddi shu masalaning kichikroq kiritish qiymatli holatiga keltirish orqali yechsa, u *rekursiv algoritm* deb ataladi.
>


<a id="M13-L-EX-13.2-01"></a>
**MISOL 1**

Manfiymas butun $n$ uchun $n!$ ni hisoblovchi rekursiv algoritm tuzing.

***Yechim:*** $n!$ ning rekursiv ta’rifiga tayanamiz: $0! = 1$ va $n \ge 1$ uchun $n! = n \cdot (n-1)!$. Masalan, $4! = 4 \cdot 3!$, $3! = 3 \cdot 2!$, $2! = 2 \cdot 1!$, $1! = 1 \cdot 0!$; $0! = 1$ ni qo’yib orqaga qaytsak, $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$.

---

**1-ALGORITM. $n!$ ni hisoblovchi rekursiv algoritm**

**procedure** *factorial*($n$: manfiymas butun son)  
**if** $n = 0$ **then return** $1$  
**else return** $n \cdot \textit{factorial}(n - 1)$  {natija $n!$}

<a id="M13-L-EX-13.2-02"></a>
**MISOL 2**

$a \ne 0$ haqiqiy son, $n$ manfiymas butun son bo’lsa, $a^n$ ni hisoblovchi rekursiv algoritm tuzing.

***Yechim:*** Ta’rif: $a^0 = 1$, $a^{n+1} = a \cdot a^n$. Daraja ko’rsatkichi nolga tushguncha rekursiv qadamni qo’llaymiz (2-algoritm).

---

**2-ALGORITM. $a^n$ ni hisoblovchi rekursiv algoritm**

**procedure** *power*($a$: noldan farqli haqiqiy son, $n$: manfiymas butun son)  
**if** $n = 0$ **then return** $1$  
**else return** $a \cdot \textit{power}(a, n - 1)$  {natija $a^n$}

<a id="M13-L-EX-13.2-03"></a>
**MISOL 3**

$a < b$ bo’lgan manfiymas butun sonlar uchun $\gcd(a, b)$ ni hisoblovchi rekursiv algoritm tuzing.

***Yechim:*** $\gcd(a, b) = \gcd(b \textbf{ mod } a, a)$ va $b > 0$ da $\gcd(0, b) = b$ ga tayanamiz (3-algoritm — Yevklid algoritmining rekursiv shakli). $a = 5$, $b = 8$ uchun: $$\gcd(5, 8) = \gcd(3, 5) = \gcd(2, 3) = \gcd(1, 2) = \gcd(0, 1) = 1. \eqno{{\blacktriangleleft}}$$

---

**3-ALGORITM. $\gcd(a,b)$ ni hisoblovchi rekursiv algoritm**

**procedure** *gcd*($a, b$: $a < b$ bo’lgan manfiymas butun sonlar)  
**if** $a = 0$ **then return** $b$  
**else return** *gcd*($b \textbf{ mod } a, a$)  {natija $\gcd(a, b)$}

<a id="M13-L-EX-13.2-04"></a>
**MISOL 4**

$m \ge 2$, $n \ge 0$, $1 \le b < m$ bo’lganda $b^n \textbf{ mod } m$ ni hisoblovchi rekursiv algoritm tuzing.

***Yechim:*** Oddiy yondashuv: $b^n \textbf{ mod } m = (b \cdot (b^{n-1} \textbf{ mod } m)) \textbf{ mod } m$ (11-mavzudagi 2-xulosa), $b^0 \textbf{ mod } m = 1$. Ancha samaraliroq algoritm quyidagi kuzatishga asoslanadi: $n$ juft bo’lsa:  $b^n \textbf{ mod } m = (b^{n/2} \textbf{ mod } m)^2 \textbf{ mod } m$;  
$n$ toq bo’lsa: $$b^n \textbf{ mod } m = \big((b^{\lfloor n/2 \rfloor} \textbf{ mod } m)^2 \textbf{ mod } m \cdot b \textbf{ mod } m\big) \textbf{ mod } m.$$ $b = 2$, $n = 5$, $m = 3$ uchun: $n = 5$ toq, $mpower(2,5,3)$ $mpower(2,2,3)$ ga, u $mpower(2,1,3)$ ga, u esa $mpower(2,0,3) = 1$ ga keltiriladi. Orqaga: $mpower(2,1,3) = (1 \cdot 2) \textbf{ mod } 3 = 2$; $mpower(2,2,3) = 2^2 \textbf{ mod } 3 = 1$; $mpower(2,5,3) = (1 \cdot 2) \textbf{ mod } 3 = 2$. Haqiqatan, $2^5 = 32 \equiv 2 \pmod 3$.

---

**4-ALGORITM. Rekursiv modulli darajaga ko’tarish**

**procedure** *mpower*($b, n, m$: $b > 0$, $m \ge 2$, $n \ge 0$ butun sonlar)  
**if** $n = 0$ **then return** $1$  
**else if** $n$ juft **then return** $mpower(b, n/2, m)^2 \textbf{ mod } m$  
**else return** $(mpower(b, \lfloor n/2 \rfloor, m)^2 \textbf{ mod } m \cdot b \textbf{ mod } m) \textbf{ mod } m$  {natija $b^n \textbf{ mod } m$}

Endi 10-mavzuda o’rganilgan qidirish algoritmlarining rekursiv shakllarini keltiramiz.

<a id="M13-L-EX-13.2-05"></a>
**MISOL 5**

Chiziqli qidirishni rekursiv protsedura sifatida ifodalang.

***Yechim:*** $a_1, \dots, a_n$ da $x$ ning birinchi uchrashini qidirishda $i$-qadamda $x$ va $a_i$ taqqoslanadi. Teng bo’lsa, $i$ qaytariladi; aks holda qidirish bitta hadga qisqa ketma-ketlik $a_{i+1}, \dots, a_n$ ga keltiriladi. $x$ topilmasa, 0 qaytariladi. $search(i, j, x)$ — $a_i, \dots, a_j$ da qidiruvchi protsedura; boshlang’ich kiritish $(1, n, x)$.

---

**5-ALGORITM. Rekursiv chiziqli qidirish**

**procedure** *search*($i, j, x$: butun sonlar, $1 \le i \le j \le n$)  
**if** $a_i = x$ **then return** $i$  
**else if** $i = j$ **then return** $0$  
**else return** *search*($i + 1, j, x$)  {natija $x$ ning o’rni yoki 0}

<a id="M13-L-EX-13.2-06"></a>
**MISOL 6**

Binar qidirishning rekursiv shaklini tuzing.

***Yechim:*** O’sish tartibidagi $a_1, \dots, a_n$ da $x$ ni qidiramiz. $x$ ni o’rta had $a_m$, $m = \lfloor (i+j)/2 \rfloor$, bilan taqqoslaymiz. Teng bo’lsa, $m$ qaytariladi; aks holda qidirish $x < a_m$ bo’lsa birinchi yarimga, aks holda ikkinchi yarimga keltiriladi. Masala ko’pi bilan yarim uzunlikdagi xuddi shu masalaga keltirildi. $x$ topilmasa, 0 qaytariladi.

---

**6-ALGORITM. Rekursiv binar qidirish**

**procedure** *binary search*($i, j, x$: butun sonlar, $1 \le i \le j \le n$)  
$m := \lfloor (i + j)/2 \rfloor$  
**if** $x = a_m$ **then return** $m$  
**else if** ($x < a_m$ va $i < m$) **then return** *binary search*($i, m - 1, x$)  
**else if** ($x > a_m$ va $j > m$) **then return** *binary search*($m + 1, j, x$)  
**else return** $0$  {natija $x$ ning o’rni yoki 0}

### 13.2.2 Rekursiv algoritmlarning to’g’riligini isbotlash <a id="M13-L-13.2.2"></a>

Matematik induksiya va kuchli induksiya yordamida rekursiv algoritm barcha mumkin bo’lgan kiritish qiymatlari uchun to’g’ri natija berishini isbotlash mumkin.

<a id="M13-L-EX-13.2-07"></a>
**MISOL 7**

Darajani hisoblovchi 2-algoritm to’g’ri ekanini isbotlang.

***Yechim:*** $n$ bo’yicha matematik induksiya.

*BAZIS QADAMI:* $n = 0$: algoritm $power(a, 0) = 1$ beradi; bu to’g’ri, chunki $a \ne 0$ uchun $a^0 = 1$.

*INDUKTIV QADAM:* Ixtiyoriy manfiymas $k$ va barcha $a \ne 0$ uchun $power(a, k) = a^k$ bo’lsin. $k + 1 > 0$ bo’lgani uchun algoritm $power(a, k + 1) = a \cdot power(a, k) = a \cdot a^k = a^{k+1}$ ni beradi.

---

Ko’pincha rekursiv algoritmlarning to’g’riligi uchun kuchli induksiya kerak bo’ladi.

<a id="M13-L-EX-13.2-08"></a>
**MISOL 8**

Modulli darajani hisoblovchi 4-algoritm to’g’ri ekanini isbotlang.

***Yechim:*** $n$ bo’yicha kuchli induksiya.

*BAZIS QADAMI:* $n = 0$: algoritm 1 beradi, bu to’g’ri, chunki $b^0 \textbf{ mod } m = 1$.

*INDUKTIV QADAM:* Barcha $0 \le j < k$ uchun $mpower(b, j, m) = b^j \textbf{ mod } m$ bo’lsin. Agar $k$ juft bo’lsa, $$mpower(b, k, m) = (b^{k/2} \textbf{ mod } m)^2 \textbf{ mod } m = b^k \textbf{ mod } m.$$ Agar $k$ toq bo’lsa, $2\lfloor k/2 \rfloor + 1 = k$ va 11-mavzudagi 2-xulosaga ko’ra $$\begin{aligned}
&mpower(b, k, m) \\ &\quad= \big((b^{\lfloor k/2 \rfloor} \textbf{ mod } m)^2 \textbf{ mod } m \cdot b \textbf{ mod } m\big) \textbf{ mod } m\\
&\quad= b^{2\lfloor k/2 \rfloor + 1} \textbf{ mod } m = b^k \textbf{ mod } m.
\end{aligned}$$ Kuchli induksiyaga ko’ra 4-algoritm to’g’ri.

---

### 13.2.3 Rekursiya va iteratsiya <a id="M13-L-13.2.3"></a>

Rekursiv ta’rif funksiyaning qiymatini kichikroq argumentlardagi qiymatlari orqali ifodalaydi, shuning uchun uni hisoblash uchun rekursiv algoritm yozish mumkin. Boshqa yo’l — bazis holatlaridan boshlab rekursiv ta’rifni ketma-ket qo’llab, kattaroq argumentlardagi qiymatlarni topish. Bunday protsedura **iterativ** deb ataladi. Rekursiv ta’riflangan ketma-ketliklarni hisoblashda iterativ yondashuv ko’pincha ancha kam hisoblash talab qiladi. Buni $n$-Fibonachchi sonini topish misolida ko’ramiz.

**7-ALGORITM. Fibonachchi sonlari uchun rekursiv algoritm**

**procedure** *fibonacci*($n$: manfiymas butun son)  
**if** $n = 0$ **then return** $0$  
**else if** $n = 1$ **then return** $1$  
**else return** *fibonacci*($n - 1$) + *fibonacci*($n - 2$)  {natija $f_n$}

Rekursiv protsedurada $f_n$ avval $f_{n-1} + f_{n-2}$ bilan, so’ng ularning har biri yana ikki Fibonachchi sonining yig’indisi bilan almashtiriladi va hokazo, $f_1$ yoki $f_0$ hosil bo’lguncha. Har bir bosqichda hisoblanishi kerak bo’lgan Fibonachchi sonlari soni ikki barobar ortadi. Masalan, $f_4$ ni topishda 13.2.1-rasmdagi daraxtdagi barcha hisoblashlar bajariladi. Bu algoritm $f_n$ ni topish uchun $f_{n+1} - 1$ ta qo’shish bajaradi (tekshirib ko’ring).

<figure>
<p>
<a id="M13-L-FIG-13.2.1"></a>
*Rasm 13.2.1: <span class="math inline"><em>f</em><sub>4</sub></span> ni rekursiv hisoblash.*
</p>
</figure>

**8-ALGORITM. Fibonachchi sonlari uchun iterativ algoritm**

**procedure** *iterative fibonacci*($n$: manfiymas butun son)  
**if** $n = 0$ **then return** $0$  
**else**  
$x := 0$;  $y := 1$  
**for** $i := 1$ **to** $n - 1$  
$z := x + y$;  $x := y$;  $y := z$  
**return** $y$  {natija $f_n$}

Bu protsedura $x = f_0 = 0$, $y = f_1 = 1$ dan boshlaydi. Sikl har bajarilganda $x + y$ yordamchi $z$ ga, $y$ qiymati $x$ ga, $z$ qiymati $y$ ga beriladi. Sikl birinchi marta bajarilgandan keyin $x = f_1$, $y = f_2$; $n - 1$ marta bajarilgandan keyin $x = f_{n-1}$, $y = f_n$. Demak, $n > 1$ uchun iterativ usul atigi $n - 1$ ta qo’shish bajaradi — rekursiv usuldan ancha kam.

Shunga qaramay, ba’zan kamroq samarali bo’lsa ham rekursiv protsedura afzal ko’riladi: rekursiv yondashuvni amalga oshirish oson, iterativ yondashuvni esa qiyin bo’lgan hollarda (masalan, daraxtlarni aylanib chiqishda).

### 13.2.4 Qo’shib saralash (merge sort) <a id="M13-L-13.2.4"></a>

Endi **qo’shib saralash** (merge sort) deb ataladigan rekursiv saralash algoritmini o’rganamiz.

<a id="M13-L-EX-13.2-09"></a>
**MISOL 9**

$8, 2, 4, 6, 9, 7, 10, 1, 5, 3$ ro’yxatini qo’shib saralash bilan o’sish tartibiga keltiring.

***Yechim:*** Qo’shib saralash ro’yxatni ketma-ket ikkiga bo’lib, alohida elementlarga ajratadi; bu bo’linishlar 13.2.2-rasmning yuqori qismida 4 balandlikdagi muvozanatlashgan binar daraxt ko’rinishida ko’rsatilgan. So’ngra ro’yxatlar juft-juft qo’shiladi: avval alohida elementlar 2 uzunlikdagi tartiblangan ro’yxatlarga, so’ng ular kattaroq ro’yxatlarga, butun ro’yxat tartiblanguncha. Bu qo’shishlar rasmning pastki qismida (,,teskari” daraxt ko’rinishida) ko’rsatilgan.

---

<figure>
<p>
<a id="M13-L-FIG-13.2.2"></a>
*Rasm 13.2.2: <span class="math inline">8, 2, 4, 6, 9, 7, 10, 1, 5, 3</span> ni qo’shib saralash.*
</p>
</figure>

Umuman, qo’shib saralash ro’yxatni har bir qism bitta elementdan iborat bo’lguncha teng (yoki bittaga farq qiluvchi) ikki qismga bo’ladi, so’ngra tartiblangan ro’yxatlar juftlarini ketma-ket qo’shib, oxir-oqibat butun ro’yxatni tartiblaydi. Rekursiv ko’rinishda: ro’yxatni teng yoki taxminan teng ikki qismga bo’lamiz, har birini qo’shib saralash bilan saralaymiz va ikkalasini qo’shamiz (9-algoritm). U 10-algoritmdagi *merge* protsedurasidan foydalanadi.

**9-ALGORITM. Rekursiv qo’shib saralash**

**procedure** *mergesort*($L = a_1, \dots, a_n$)  
**if** $n > 1$ **then**  
$m := \lfloor n/2 \rfloor$  
$L_1 := a_1, a_2, \dots, a_m$;  $L_2 := a_{m+1}, \dots, a_n$  
$L := \textit{merge}(\textit{mergesort}(L_1), \textit{mergesort}(L_2))$  
{$L$ endi kamaymaydigan tartibda saralangan}

<a id="M13-L-EX-13.2-10"></a>
**MISOL 10**

$2, 3, 5, 6$ va $1, 4$ ro’yxatlarini qo’shing.

***Yechim:*** Har qadamda ikki ro’yxatning eng kichik (birinchi) elementlarini taqqoslaymiz, kichigini qo’shilgan ro’yxat oxiriga o’tkazamiz (13.2.1-jadval). Ikkinchi ro’yxat bo’shagach, birinchi ro’yxatning qolgan elementlari o’z tartibida qo’shiladi: $1, 2, 3, 4, 5, 6$.

---

| **1-ro’yxat** | **2-ro’yxat** | **Qo’shilgan ro’yxat** | **Taqqoslash** |
|:-------------:|:-------------:|:----------------------:|:--------------:|
|    2 3 5 6    |      1 4      |                        |    $1 < 2$     |
|    2 3 5 6    |       4       |           1            |    $2 < 4$     |
|     3 5 6     |       4       |          1 2           |    $3 < 4$     |
|      5 6      |       4       |         1 2 3          |    $4 < 5$     |
|      5 6      |               |        1 2 3 4         |                |
|               |               |      1 2 3 4 5 6       |                |

<a id="M13-L-TAB-13.2.1"></a>
*Jadval 13.2.1: $2, 3, 5, 6$ va $1, 4$ ro’yxatlarini qo’shish.*

Umumiy holda: bo’sh $L$ ro’yxatdan boshlaymiz; $L_1$ va $L_2$ ning eng kichik elementlarini taqqoslab, kichigini $L$ ning o’ng chetiga qo’yamiz va o’z ro’yxatidan olib tashlaymiz. Ro’yxatlardan biri bo’shasa, ikkinchisini $L$ ga qo’shamiz va to’xtaymiz; aks holda jarayonni takrorlaymiz.

**10-ALGORITM. Ikki ro’yxatni qo’shish**

**procedure** *merge*($L_1, L_2$: tartiblangan ro’yxatlar)  
$L :=$ bo’sh ro’yxat  
**while** $L_1$ va $L_2$ ikkalasi ham bo’sh emas  
$L_1$ va $L_2$ ning birinchi elementlaridan kichigini o’z ro’yxatidan olib, $L$ ning o’ng chetiga qo’ying  
**if** ro’yxatlardan biri bo’shasa **then** ikkinchisining barcha elementlarini $L$ ga qo’shing  
**return** $L$  {$L$ — o’sish tartibidagi qo’shilgan ro’yxat}

Har bir taqqoslashdan keyin $L$ ga bitta element qo’shiladi; ro’yxatlardan biri bo’shagach, boshqa taqqoslash kerak emas. Shuning uchun $m$ va $n$ elementli ro’yxatlarni qo’shishda eng yomon holat — ikkala ro’yxatda bittadan element qolguncha $m + n - 2$ ta taqqoslash va yana bitta oxirgi taqqoslash.

**1-LEMMA** $m$ va $n$ elementli ikki tartiblangan ro’yxatni ko’pi bilan $m + n - 1$ ta taqqoslash bilan bitta tartiblangan ro’yxatga qo’shish mumkin.

*Isbot:* Har bir taqqoslash qo’shilgan ro’yxatga bitta element qo’shadi. Ro’yxatlardan biri bo’shaganda algoritm to’xtaydi, ya’ni kamida bitta element taqqoslashsiz qo’shiladi. Qo’shilgan ro’yxatda $m + n$ ta element bo’lgani uchun taqqoslashlar ko’pi bilan $m + n - 1$ ta.

**3-TEOREMA** $n$ elementli ro’yxatni qo’shib saralash bilan saralash uchun $O(n \log n)$ ta taqqoslash yetarli.

*Isbot:* Soddalik uchun $n = 2^m$ bo’lsin. Bo’lish jarayoni oxirida $n$ ta bir elementli ro’yxat hosil bo’ladi. Qo’shishning $k$-bosqichida $2^{k-1}$ elementli $n/2^{k-1}$ ta ro’yxat $2^k$ elementli $n/2^k$ ta ro’yxatga qo’shiladi; 1-lemmaga ko’ra har bir qo’shish ko’pi bilan $2^{k-1} + 2^{k-1} - 1 = 2^k - 1$ taqqoslash talab qiladi. Barcha $m$ bosqich bo’yicha jami: $$\begin{aligned}
\sum_{k=1}^m \frac{n}{2^k}(2^k - 1) &= \sum_{k=1}^m \Big(n - \frac{n}{2^k}\Big) = mn - n \sum_{k=1}^m \frac{1}{2^k}\\
&= n \log_2 n - n \Big(1 - \frac{1}{2^m}\Big) \le n \log_2 n.
\end{aligned}$$ Demak, taqqoslashlar soni $O(n \log n)$.

### 13.2.5 Mashqlar <a id="M13-L-13.2.5"></a>

1.  a\) $4!$; b) $5!$ ni hisoblashda 1-algoritmning bajarilishini kuzatib chiqing.

2.  a\) $3^3$; b) $4^4$ ni hisoblashda 2-algoritmning bajarilishini kuzatib chiqing.

3.  $\gcd(12, 17)$ ni hisoblashda 3-algoritmning bajarilishini kuzatib chiqing.

4.  $\gcd(2, 6)$ ni hisoblashda 3-algoritmning bajarilishini kuzatib chiqing.

5.  $2^5 \textbf{ mod } 11$ ni hisoblashda 4-algoritmning bajarilishini kuzatib chiqing.

6.  $3^7 \textbf{ mod } 11$ ni hisoblashda 4-algoritmning bajarilishini kuzatib chiqing.

7.  $1, 2, 3, 4, 5, 6$ da $2$ ning o’rnini topishda 5-algoritmni kuzatib chiqing.

8.  $2, 4, 6, 8, 10, 12, 14$ da $12$ ning o’rnini topishda 5-algoritmni kuzatib chiqing.

9.  $1, 2, \dots, 10$ da $10$ ning o’rnini topishda 6-algoritmni kuzatib chiqing.

10. $1, 3, 5, 7, 9, 11$ da $4$ ning o’rnini topishda 6-algoritmni kuzatib chiqing.

11. Faqat qo’shishdan foydalanib, musbat butun $n$ va butun $x$ uchun $nx$ ni hisoblovchi rekursiv algoritm tuzing.

12. $b^n \textbf{ mod } m$ ni $b^n \textbf{ mod } m = (b \cdot (b^{n-1} \textbf{ mod } m)) \textbf{ mod } m$ ga asoslanib hisoblovchi rekursiv algoritm tuzing.

13. Dastlabki $n$ ta musbat butun sonning yig’indisini topuvchi rekursiv algoritm tuzing.

14. Dastlabki $n$ ta toq musbat sonning yig’indisini topuvchi rekursiv algoritm tuzing.

15. $5, 1, 4, 2, 3$ ro’yxatini qo’shib saralang va bajarilgan taqqoslashlarni sanang.

16. 7-algoritm $f_n$ ni topishda $f_{n+1} - 1$ ta qo’shish bajarishini induksiya bilan isbotlang.
