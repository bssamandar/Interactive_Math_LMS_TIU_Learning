<!-- Generated from 3-mavzu_Bul_algebrasi_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. Owner-approved corrections applied (authoring/M03/errata.yaml): M03-MATH-01, M03-MATH-02, M03-MATH-03, M03-MATH-04, M03-NOT-02, M03-NOT-02b, M03-NOT-02c. -->

# 3-BOB. Bul algebrasi <a id="M03-L-CH3"></a>

**3.1 Bul funksiyalar**  
**3.2 Bul funksiyalarini ifodalash**  
**3.3 Mantiqiy elementlar**  
**3.4 Sxemalarni minimallashtirish**

Kompyuterlar va boshqa elektron qurilmalardagi sxemalarda kirishlar mavjud bo‘lib, ularning har biri 0 yoki 1 qiymatni qabul qiladi, va chiqishlar ham 0 va 1 qiymatlardan iborat bo‘ladi. Sxemalarni ikki xil holatga ega bo‘lgan istalgan asosiy elementlar yordamida qurish mumkin. Bunday elementlarga yoqilgan yoki o‘chirilgan bo‘lishi mumkin bo‘lgan kalitlar, shuningdek yoqilgan yoki o‘chirilgan bo‘lishi mumkin bo‘lgan optik qurilmalar kiradi. 1938-yilda Klod Shennon [^1] 1854-yilda Jorj Bul o‘zining *The Laws of Thought* kitobida bayon qilgan mantiqning asosiy qoidalari yordamida sxemalarni loyihalash mumkinligini ko‘rsatdi. Bu qoidalar Bul algebrasining asosini tashkil qiladi. Ushbu bobda Bul algebrasining asosiy xossalarini ishlab chiqamiz. Sxemaning ishlashi Bul funksiyasi yordamida aniqlanadi: u kirishlar qiymatlarining har bir to‘plami uchun chiqish qiymatini belgilaydi. Sxemani qurishdagi birinchi qadam — uning Bul funksiyasini Bul algebrasining asosiy amallari yordamida tuzilgan ifoda ko‘rinishida ifodalashdir. Bunday ifodalarni hosil qilish uchun algoritm keltiramiz. Olingan ifoda odatda funksiyani ifodalash uchun zarur bo‘lganidan ko‘ra ko‘proq amallarni o‘z ichiga oladi. Bobning keyingi qismida Bul funksiyasini ifodalovchi yig‘indilar va ko‘paytmalar soni minimal bo‘lgan ifodani topish usullarini tasvirlaymiz. Biz ishlab chiqadigan protseduralar — Karnaugh xaritalari va Quine–McCluskey usuli — samarali sxemalarni loyihalashda muhimdir.

## 3.1-§. Bul funksiyalar <a id="M03-L-3.1"></a>

### 3.1.1 Kirish <a id="M03-L-3.1.1"></a>

Bul algebrasi $\{0,1\}$ to‘plami bilan ishlash uchun amallar va qoidalarni beradi. Elektron va optik kalitlarni shu to‘plam hamda Bul algebrasi qoidalari yordamida o‘rganish mumkin. Bul algebrasida eng ko‘p ishlatiladigan uchta amal: to‘ldirish (komplementlash), Bul yig‘indisi va Bul ko‘paytmasidir. Elementning **komplementi** (ustiga chiziq qo‘yish bilan belgilanadi) quyidagicha aniqlanadi: $$\overline{0}=1 \quad \text{va} \quad \overline{1}=0.$$ Bul yig‘indisi “$+$” belgisi bilan (yoki *OR* bilan) belgilanadi va quyidagi qiymatlarga ega: $$1+1=1,\qquad 1+0=1,\qquad 0+1=1,\qquad 0+0=0.$$ Bul ko‘paytmasi “$\cdot$” belgisi bilan (yoki *AND* bilan) belgilanadi va quyidagi qiymatlarga ega: $$1\cdot 1=1,\qquad 1\cdot 0=0,\qquad 0\cdot 1=0,\qquad 0\cdot 0=0.$$

Agar chalkashlik bo‘lmasa, “$\cdot$” belgisi algebraik ko‘paytmalarda bo‘lgani kabi tushirib qoldirilishi mumkin. Agar qavslar ishlatilmasa, Bul operatorlari uchun ustuvorlik qoidalari quyidagicha: avval barcha komplementlar hisoblanadi, so‘ngra barcha Bul ko‘paytmalar, undan keyin esa barcha Bul yig‘indilar hisoblanadi. Bu 1-misolda ko‘rsatilgan.

<a id="M03-L-EX-3.1-01"></a>
**MISOL 1**

Quyidagi ifodaning qiymatini toping: $$1\cdot 0+\overline{(0+1)}.$$

*Yechilishi:* Komplementlash, Bul yig‘indisi va Bul ko‘paytmasi ta’riflaridan foydalanib, quyidagiga ega bo‘lamiz: $$1\cdot 0+\overline{(0+1)}=0+\overline{1}=0+0=0.$$ ∎

---

Elementning komplementi, Bul yig‘indisi va Bul ko‘paytmasi mos ravishda $\neg$, $\vee$ va $\wedge$ mantiqiy operatorlariga mos keladi; bunda 0 $F$ (yolg‘on) ga, 1 esa $T$ (rost) ga mos keladi. Bul algebrasidagi tengliklar murakkab mulohazalarning ekvivalentliklariga bevosita tarjima qilinishi mumkin. Aksincha, murakkab mulohazalarning ekvivalentliklari Bul algebrasidagi tengliklarga tarjima qilinishi mumkin. Keyinroq ushbu bo‘limda bu tarjimalar nega mantiqiy ekvivalentliklar va Bul algebrasidagi ayniyatlarni hosil qilishini ko‘ramiz. 2-misol Bul algebrasidan mulohazalar mantiqiga tarjimani ko‘rsatadi.

<a id="M03-L-EX-3.1-02"></a>
**MISOL 2**

1-misolda olingan tenglikni, ya’ni $$1\cdot 0+\overline{(0+1)}=0,$$ mantiqiy ekvivalentlikka tarjima qiling.

*Yechilishi:* Har bir 1 ni $T$ ga, har bir 0 ni $F$ ga, har bir Bul yig‘indisini dizyunksiyaga, har bir Bul ko‘paytmasini konyunksiyaga va har bir komplementni inkorga tarjima qilganimizda mantiqiy ekvivalentlik hosil bo‘ladi. Natijada: $$(T \wedge F)\vee \neg(T \vee F)\equiv F.$$ ∎

---

3-misol mulohazalar mantiqidan Bul algebrasiga tarjimani ko‘rsatadi.

<a id="M03-L-EX-3.1-03"></a>
**MISOL 3**

Quyidagi mantiqiy ekvivalentlikni Bul algebrasidagi ayniyatga tarjima qiling: $$(T \wedge T)\vee \neg F \equiv T.$$

*Yechilishi:* Har bir $T$ ni 1 ga, har bir $F$ ni 0 ga, har bir dizyunksiyani Bul yig‘indisiga, har bir konyunksiyani Bul ko‘paytmasiga va har bir inkorni komplementga tarjima qilamiz. Natijada: $$(1\cdot 1)+\overline{0}=1.$$ ∎

---

### 3.1.2 Bul ifodalari va Bul funksiyalari <a id="M03-L-3.1.2"></a>

$B=\{0,1\}$ bo‘lsin. Unda $$B^n=\{(x_1,x_2,\dots,x_n)\mid x_i\in B,\; 1\le i\le n\}$$ $n$-liklarning barcha mumkin bo‘lgan to‘plamidir. $x$ o‘zgaruvchi **Bul o‘zgaruvchisi** deb ataladi, agar uning qiymatlari faqat $B$ dan olinadigan bo‘lsa, ya’ni u faqat 0 va 1 qiymatlarni qabul qilsa. $B^n$ dan $B$ ga akslantirish **$n$-darajali Bul funksiyasi** deb ataladi.

<a id="M03-L-EX-3.1-04"></a>
**MISOL 4**

$F(x,y)=xy$ funksiya tartiblangan juftliklar to‘plamidan $\{0,1\}$ ga akslantirish bo‘lib, 2-darajali Bul funksiyasi hisoblanadi. Uning qiymatlari: $$F(1,1)=1,\qquad F(1,0)=0,\qquad F(0,1)=0,\qquad F(0,0)=0.$$ Bu qiymatlar 3.1.1-jadvalda keltiriladi. ∎

---

<a id="M03-L-TAB-3.1.1"></a>
*Jadval 3.1.1: $F(x,y)=xy$ funksiyaning qiymatlari*

| $x$ | $y$ | $F(x,y)$ |
|:---:|:---:|:--------:|
|  1  |  1  |    1     |
|  1  |  0  |    0     |
|  0  |  1  |    0     |
|  0  |  0  |    0     |

Bul funksiyalar o‘zgaruvchilar va Bul amallaridan tuzilgan ifodalar yordamida tasvirlanishi mumkin. $x_1, x_2, \dots, x_n$ o‘zgaruvchilardagi **Bul ifodalari** rekursiv ravishda quyidagicha aniqlanadi:

- $0, 1, x_1, x_2, \dots, x_n$ — Bul ifodalardir;

- agar $E_1$ va $E_2$ Bul ifodalar bo‘lsa, u holda $\overline{E_1}$, $(E_1E_2)$ va $(E_1 + E_2)$ ham Bul ifodalardir.

Har bir Bul ifoda Bul funksiyani ifodalaydi. Ushbu funksiyaning qiymatlari ifodadagi o‘zgaruvchilarga 0 va 1 qiymatlarini qo‘yish orqali aniqlanadi. 3.2-bo‘limda har bir Bul funksiya Bul ifoda yordamida ifodalanishi mumkinligi ko‘rsatiladi.

<a id="M03-L-EX-3.1-05"></a>
**MISOL 5**

$F(x,y,z) = xy + \overline{z}$ orqali berilgan Bul funksiyaning qiymatlarini toping.

*Yechilishi:* Ushbu funksiyaning qiymatlari 3.1.2-jadvalda keltirilgan. ∎

---

<a id="M03-L-TAB-3.1.2"></a>
*Jadval 3.1.2: $F(x,y,z)=xy+\overline{z}$ funksiyaning qiymatlari*

| $x$ | $y$ | $z$ | $xy$ | $\overline{z}$ | $F(x,y,z)=xy+\overline{z}$ |
|:---:|:---:|:---:|:----:|:--------------:|:--------------------------:|
|  1  |  1  |  1  |  1   |       0        |             1              |
|  1  |  1  |  0  |  1   |       1        |             1              |
|  1  |  0  |  1  |  0   |       0        |             0              |
|  1  |  0  |  0  |  0   |       1        |             1              |
|  0  |  1  |  1  |  0   |       0        |             0              |
|  0  |  1  |  0  |  0   |       1        |             1              |
|  0  |  0  |  1  |  0   |       0        |             0              |
|  0  |  0  |  0  |  0   |       1        |             1              |

E’tibor bering, Bul funksiyani grafik ko‘rinishda ham tasvirlash mumkin: buning uchun funksiya qiymati 1 ga teng bo‘lgan bitlar $n$-liklariga mos keluvchi $n$-kub uchlari ajratib ko‘rsatiladi.

<a id="M03-L-EX-3.1-06"></a>
**MISOL 6**

5-misoldagi $B^3$ dan $B$ ga aniqlangan $F(x, y, z) = xy + \overline{z}$ funksiyasini $F(x, y, z) = 1$ shartini qanoatlantiruvchi beshta uchlik: $(1, 1, 1)$, $(1, 1, 0)$, $(1, 0, 0)$, $(0, 1, 0)$ va $(0, 0, 0)$ ni ajratib ko’rsatish orqali tasvirlash mumkin (3.1.1-rasm). Ushbu uchlar qalin qora doiralar bilan, $F=0$ bo’lgan uchlar esa oq doiralar bilan tasvirlangan. ∎

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M03-L-FIG-3.1.1"></a>
*Rasm 3.1.1: <span class="math inline">$F(x,y,z)=xy+\overline{z}$</span> funksiyaning 3-kubdagi tasviri (uch yonidagi yozuv — <span class="math inline"><em>x</em><em>y</em><em>z</em></span>).*
</p>
</figure>

$n$ ta o‘zgaruvchili $F$ va $G$ Bul funksiyalar $F(b_1,b_2,\dots,b_n)=G(b_1,b_2,\dots,b_n)$ barcha $b_1,b_2,\dots,b_n \in B$ uchun bajarilganda va faqat shundagina teng deyiladi. Bir xil funksiyani ifodalovchi ikki xil Bul ifodalar **ekvivalent** deyiladi. Masalan, $xy$, $xy+0$ va $xy\cdot 1$ Bul ifodalari ekvivalentdir.

$F$ Bul funksiyaning **komplementi** $\overline{F}$ orqali belgilanadi va $$\overline{F}(x_1,\dots,x_n)=\overline{F(x_1,\dots,x_n)}.$$

Darajasi $n$ bo‘lgan $F$ va $G$ Bul funksiyalar bo‘lsin. $F+G$ Bul yig‘indisi va $FG$ Bul ko‘paytmasi quyidagicha aniqlanadi: $$\begin{aligned}
(F+G)(x_1,\dots,x_n) &= F(x_1,\dots,x_n)+G(x_1,\dots,x_n), \\
(FG)(x_1,\dots,x_n) &= F(x_1,\dots,x_n)G(x_1,\dots,x_n).
\end{aligned}$$

Darajasi ikki bo‘lgan Bul funksiya to‘rtta elementdan iborat to‘plamdan, ya’ni $B=\{0,1\}$ juftliklaridan, yana $B$ to‘plamiga akslantirishdir. Demak, darajasi ikki bo‘lgan jami 16 ta turli Bul funksiyalar mavjud. 3.1.3-jadvalda darajasi ikki bo‘lgan $F_1,F_2,\dots,F_{16}$ deb belgilangan 16 ta Bul funksiyaning qiymatlari keltirilgan.

<a id="M03-L-TAB-3.1.3"></a>
*Jadval 3.1.3: Darajasi ikki bo‘lgan 16 ta Bul funksiyalar*

| $x$ | $y$ | $F_1$ | $F_2$ | $F_3$ | $F_4$ | $F_5$ | $F_6$ | $F_7$ | $F_8$ | $F_9$ | $F_{10}$ | $F_{11}$ | $F_{12}$ | $F_{13}$ | $F_{14}$ | $F_{15}$ | $F_{16}$ |
|:---:|:---:|:-----:|:-----:|:-----:|:-----:|:-----:|:-----:|:-----:|:-----:|:-----:|:--------:|:--------:|:--------:|:--------:|:--------:|:--------:|:--------:|
|  1  |  1  |   1   |   1   |   1   |   1   |   1   |   1   |   1   |   1   |   0   |    0     |    0     |    0     |    0     |    0     |    0     |    0     |
|  1  |  0  |   1   |   1   |   1   |   1   |   0   |   0   |   0   |   0   |   1   |    1     |    1     |    1     |    0     |    0     |    0     |    0     |
|  0  |  1  |   1   |   1   |   0   |   0   |   1   |   1   |   0   |   0   |   1   |    1     |    0     |    0     |    1     |    1     |    0     |    0     |
|  0  |  0  |   1   |   0   |   1   |   0   |   1   |   0   |   1   |   0   |   1   |    0     |    1     |    0     |    1     |    0     |    1     |    0     |

<a id="M03-L-EX-3.1-07"></a>
**MISOL 7**

Darajasi $n$ bo‘lgan nechta turli Bul funksiyalar mavjud?

*Yechilishi:* Sanashning ko‘paytirish qoidasiga ko‘ra, $0$ va $1$ lardan tuzilgan $2^n$ ta turli $n$-lik mavjud. Bul funksiya ushbu $2^n$ ta $n$-likning har biriga $0$ yoki $1$ qiymatini mos qo‘yishdan iborat bo‘lganligi sababli, ko‘paytirish qoidasidan darajasi $n$ bo‘lgan $2^{2^n}$ ta turli Bul funksiyalar mavjudligi kelib chiqadi. ∎

---

3.1.4-jadvalda darajasi 1 dan 6 gacha bo‘lgan turli Bul funksiyalar soni ko‘rsatilgan. Bunday funksiyalar soni juda tez o‘sadi.

<a id="M03-L-TAB-3.1.4"></a>
*Jadval 3.1.4: Darajasi $n$ bo‘lgan Bul funksiyalar soni*

| **Daraja** |          **Soni**          |
|:----------:|:--------------------------:|
|     1      |             4              |
|     2      |             16             |
|     3      |            256             |
|     4      |           65 536           |
|     5      |       4 294 967 296        |
|     6      | 18 446 744 073 709 551 616 |

### 3.1.3 Bul algebrasining ayniyatlari <a id="M03-L-3.1.3"></a>

Bul algebrasida ko‘plab ayniyatlar mavjud. Ularning eng muhimlari 3.1.5-jadvalda keltirilgan. Bu ayniyatlar sxemalar tuzilishini soddalashtirishda ayniqsa foydalidir. 3.1.5-jadvaldagi har bir ayniyatni qiymatlar jadvali yordamida isbotlash mumkin. Biz ushbu usulda taqsimot qonunlaridan birini 8-misolda isbotlaymiz. Qolgan xossalarning isbotlari o‘quvchi uchun mashq sifatida qoldiriladi.

<a id="M03-L-EX-3.1-08"></a>
**MISOL 8**

Taqsimot qonuni $x(y + z) = xy + xz$ to‘g‘ri ekanligini ko‘rsating.

*Yechilishi:* Tekshiruv 3.1.6-jadvalda ko‘rsatilgan. Jadvalning oxirgi ikki ustuni bir xil qiymatlarga ega, demak, ayniyat to‘g‘ri. ∎

---

O‘quvchi 3.1.5-jadvaldagi Bul ayniyatlarini 1.3.6-jadvalda keltirilgan mantiqiy ekvivalentliklar va 2.2-bo‘limdagi to‘plam ayniyatlari bilan solishtirishi lozim. Ularning barchasi yanada mavhumroq tuzilmadagi ayni ayniyatlar to‘plamining maxsus hollari hisoblanadi. Har bir ayniyatlar to‘plamini mos tarjimalarni amalga oshirish orqali hosil qilish mumkin. Masalan, biz ayniyatlarning har birini quyidagicha o‘zgartirishimiz mumkin.

<a id="M03-L-TAB-3.1.5"></a>
*Jadval 3.1.5: Bul ayniyatlari*

|                   **ayniyat**                   | **Nomi**                   |
|:-----------------------------------------------:|:---------------------------|
|          $\overline{\overline{x}} = x$          | Ikki martalik inkor qonuni |
|                   $x + x = x$                   | Idempotent qonunlar        |
|                 $x \cdot x = x$                 |                            |
|                   $x + 0 = x$                   | Ayniyat qonunlari          |
|                 $x \cdot 1 = x$                 |                            |
|                   $x + 1 = 1$                   | Dominatsiya qonunlari      |
|                 $x \cdot 0 = 0$                 |                            |
|                 $x + y = y + x$                 | Kommutativ qonunlar        |
|                    $xy = yx$                    |                            |
|           $x + (y + z) = (x + y) + z$           | Assotsiativ qonunlar       |
|                 $x(yz) = (xy)z$                 |                            |
|            $x + yz = (x + y)(x + z)$            | Taqsimot qonunlari         |
|              $x(y + z) = xy + xz$               |                            |
|  $\overline{xy} = \overline{x} + \overline{y}$  | De Morgan qonunlari        |
| $\overline{x + y} = \overline{x}\,\overline{y}$ |                            |
|                  $x + xy = x$                   | Absorbsiya qonunlari       |
|                 $x(x + y) = x$                  |                            |
|             $x + \overline{x} = 1$              | Birlik xossasi             |
|               $x\overline{x} = 0$               | Nol xossasi                |

<a id="M03-L-EX-3.1-09"></a>
**MISOL 9**

3.1.5-jadvaldagi taqsimot qonuni $x + yz = (x + y)(x + z)$ ni mantiqiy ekvivalentlikka tarjima qiling.

*Yechilishi:* Bul ayniyatini mantiqiy ekvivalentlikka tarjima qilish uchun har bir Bul o‘zgaruvchini mulohazaviy o‘zgaruvchiga almashtiramiz. Bu yerda Bul o‘zgaruvchilari $x$, $y$, va $z$ o‘rniga mos ravishda $p$, $q$, va $r$ mulohazaviy o‘zgaruvchilarini qo‘llaymiz. So‘ng, har bir Bul yig‘indini diz’yunksiyaga, har bir Bul ko‘paytmani esa kon’yunksiyaga almashtiramiz. (E’tibor bering, bu ayniyatda 0 va 1 qatnashmaydi hamda komplementlash ham mavjud emas.) Natijada Bul ayniyati quyidagi mantiqiy ekvivalentlikka aylanadi: $$p \lor (q \land r) \equiv (p \lor q) \land (p \lor r).$$

Bu mantiqiy ekvivalentlik 1.3.6-jadvalda keltirilgan mulohazalar mantiqining taqsimot qonunlaridan biridir. ∎

---

<a id="M03-L-TAB-3.1.6"></a>
*Jadval 3.1.6: Taqsimot qonunlaridan birini tekshirish*

| $x$ | $y$ | $z$ | $y+z$ | $xy$ | $xz$ | $x(y+z)$ | $xy + xz$ |
|:---:|:---:|:---:|:-----:|:----:|:----:|:--------:|:---------:|
|  1  |  1  |  1  |   1   |  1   |  1   |    1     |     1     |
|  1  |  1  |  0  |   1   |  1   |  0   |    1     |     1     |
|  1  |  0  |  1  |   1   |  0   |  1   |    1     |     1     |
|  1  |  0  |  0  |   0   |  0   |  0   |    0     |     0     |
|  0  |  1  |  1  |   1   |  0   |  0   |    0     |     0     |
|  0  |  1  |  0  |   1   |  0   |  0   |    0     |     0     |
|  0  |  0  |  1  |   1   |  0   |  0   |    0     |     0     |
|  0  |  0  |  0  |   0   |  0   |  0   |    0     |     0     |

<a id="M03-L-EX-3.1-10"></a>
**MISOL 10**

3.1.5-jadvalda keltirilgan Bul algebrasi ayniyatlaridan foydalanib, yutilish qonuni $$x(x + y) = x$$ ni isbotlang. (Bu yutilish qonuni deb ataladi, chunki $x + y$ ni $x$ ga yutish $x$ ni o‘zgartirmaydi.)

*Yechilishi:* Quyida bu ayniyatni hosil qilish bosqichlari va har bir bosqichda qo‘llanilgan qonun ko‘rsatilgan: $$\begin{aligned}
x(x + y) 
&= (x + 0)(x + y) && \text{(ayniyat qonuni)} \\
&= x + 0 \cdot y && \text{(taqsimot qonuni)} \\
&= x + y \cdot 0 && \text{(kommutativlik)} \\
&= x + 0 && \text{(dominatsiya qonuni)} \\
&= x && \text{(ayniyat qonuni).}
\end{aligned}$$ ∎

---

### 3.1.4 Duallik <a id="M03-L-3.1.4"></a>

3.1.5-jadvaldagi ayniyatlar juftliklarda keladi (ikkilamchi inkor qonunidan tashqari; birlik xossasi $x+\overline{x}=1$ va nol xossasi $x\cdot\overline{x}=0$ ham o‘zaro dual juftlik hosil qiladi). Har bir juftlikdagi ikki ayniyatlik orasidagi bog‘lanishni tushuntirish uchun biz *dual* tushunchasidan foydalanamiz. Bul ifodasining duali Bul yig‘indilarini Bul ko‘paytmalari bilan va 0 hamda 1 ni o‘zaro almashtirish orqali hosil qilinadi.

<a id="M03-L-EX-3.1-11"></a>
**MISOL 11**

$x(y + 0)$ va $\bar{x} \cdot 1 + (\bar{y} + z)$ ifodalarining dualini toping.

*Yechilishi:* Ushbu ifodalarda $\cdot$ va $+$ belgilarini hamda 0 va 1 ni o‘zaro almashtirish ularning dualini beradi. Mos ravishda dual ifodalar $$x + (y \cdot 1)
\quad \text{va} \quad
(\bar{x} + 0)(\bar{y}z).$$ ∎

---

Bul funksiyasi $F$ ning Bul ifodasi orqali berilgan duali — bu shu ifodaning duali orqali berilgan funksiya hisoblanadi. Bu dual funksiya $F^d$ bilan belgilanadi va $F$ ni ifodalash uchun ishlatilgan aniq Bul ifodasiga bog‘liq emas. Bul ifodalar orqali berilgan funksiyalar orasidagi ayniyatlik, agar ayniyatlikning ikkala tomonining ham duali olinsa, saqlanib qoladi. (Buning sababi uchun 33-mashqqa qarang.) Ushbu natija *duallik prinsipi* deb ataladi va yangi ayniyatlarni hosil qilishda foydalidir.

<a id="M03-L-EX-3.1-12"></a>
**MISOL 12**

$x(x + y) = x$ yutilish qonunidan foydalanib, dual olish orqali yangi ayniyatlik tuzing.

*Yechilishi:* Ushbu ayniyatlikning ikkala tomonining dualini olish orqali $$x + xy = x$$ ayniyatligini hosil qilamiz. Bu ham yutilish qonuni deb ataladi va 3.1.5-jadvalda keltirilgan. ∎

---

### 3.1.5 Bul algebrasining abstrakt ta’rifi <a id="M03-L-3.1.5"></a>

Ushbu bo‘limda biz Bul funksiyalari va ifodalariga e’tibor qaratdik. Biroq, olingan natijalar mulohazalar haqidagi yoki to‘plamlar haqidagi natijalarga ham o‘tkazilishi mumkin. Shu sababli Bul algebrasini abstrakt tarzda ta’riflash foydalidir. Agar ma’lum bir tuzilma Bul algebrasi ekanligi ko‘rsatilsa, u holda Bul algebralari haqidagi barcha umumiy natijalar ushbu tuzilmaga ham tatbiq etiladi.

Bul algebralari turli usullarda ta’riflanishi mumkin. Eng keng tarqalgan usul — amallar qanoatlantirishi kerak bo‘lgan xossalarni ko‘rsatishdir; bu 3.1-ta’rifda bajariladi.

<a id="M03-L-DEF-01"></a>
> **Ta'rif 3.1.**
>
> Bul algebrasi bu — $\vee$ (dizyunksiya) va $\wedge$ (konyunksiya) binar amallari, $0$ va $1$ elementlari hamda $\overline{\phantom{x}}$ (komplement) unar amali aniqlangan $B$ to‘plamidir. Bul algebrasida har qanday $x, y, z \in B$ elementlar uchun quyidagi xossalar o‘rinli:
>
> **Birlik qonunlari:** $$\begin{aligned}
> x \lor 0 &= x, \\
> x \land 1 &= x.
> \end{aligned}$$
>
> **Komplement qonunlari:** $$\begin{aligned}
> x \lor \overline{x} &= 1, \\
> x \land \overline{x} &= 0.
> \end{aligned}$$
>
> **Assotsiativ qonunlar:** $$\begin{aligned}
> (x \lor y) \lor z &= x \lor (y \lor z), \\
> (x \land y) \land z &= x \land (y \land z).
> \end{aligned}$$
>
> **Kommutativ qonunlar:** $$\begin{aligned}
> x \lor y &= y \lor x, \\
> x \land y &= y \land x.
> \end{aligned}$$
>
> **Distributiv qonunlar:** $$\begin{aligned}
> x \lor (y \land z) &= (x \lor y) \land (x \lor z), \\
> x \land (y \lor z) &= (x \land y) \lor (x \land z).
> \end{aligned}$$
>


3.1-ta’rifda berilgan qonunlardan foydalanib, har bir Bul algebrasi uchun to‘g‘ri bo‘lgan ko‘plab boshqa qonunlarni, masalan, idempotent va dominantlik qonunlarini isbotlash mumkin. (26–32-mashqlarga qarang.)

Oldingi muhokamadan ko‘rinadiki, $B=\{0,1\}$ to‘plami $\lor$ va $\land$ amallari hamda komplement amali bilan birgalikda Bul algebrasining barcha xossalarini qanoatlantiradi. $n$ ta o‘zgaruvchili mulohazalar to‘plami $\lor$ va $\land$ amallari hamda $\neg$, $F$, va $T$ bilan Bul algebrasi hosil qiladi (1.3.6-jadvalga qarang). Xuddi shuningdek, universal $U$ to‘plamining barcha qism to‘plamlari to‘plami birlashma va kesishma amallari, bo‘sh to‘plam va $U$ ning o‘zi hamda to‘ldiruvchi amali bilan Bul algebrasini hosil qiladi (2.2-bo‘limga qarang). Demak, Bul ifodalari, mulohazalar va to‘plamlar haqidagi natijalarni isbotlash uchun abstrakt Bul algebralari haqidagi natijalarni isbotlash kifoya.

Bul algebralari panjara (lattice) tushunchasi orqali ham ta’riflanishi mumkin (9-bobga qarang). Eslatib o‘tamiz, panjara $L$ — bu qisman tartiblangan to‘plam bo‘lib, unda har bir juft element $x,y$ uchun eng kichik yuqori chegara $\operatorname{lub}(x,y)$ va eng katta pastki chegara $\operatorname{glb}(x,y)$ mavjud bo‘ladi. $L$ dagi $x$ va $y$ elementlari uchun ikkita amal aniqlash mumkin: $$x \lor y = \operatorname{lub}(x,y), \qquad
x \land y = \operatorname{glb}(x,y).$$

Panjara $L$ 3.1-ta’rifdagi kabi Bul algebrasi bo‘lishi uchun ikkita qo‘shimcha xossaga ega bo‘lishi kerak. Birinchidan, u komplementlangan bo‘lishi kerak. Buning uchun $L$ da eng kichik element $0$ va eng katta element $1$ mavjud bo‘lishi hamda har bir $x$ uchun shunday $\bar{x}$ mavjud bo‘lishi kerakki, $$x \lor \bar{x} = 1, \qquad
x \land \bar{x} = 0.$$ Ikkinchidan, u distributiv bo‘lishi kerak, ya’ni barcha $x,y,z \in L$ uchun $$x \lor (y \land z) = (x \lor y) \land (x \lor z)$$ va $$x \land (y \lor z) = (x \land y) \lor (x \land z)$$ tengliklari bajarilishi lozim. Komplementlangan distributiv panjara Bul algebrasi bo‘ladi (9-bobdagi 39-qo‘shimcha mashqqa qarang).

## Mashqlar (3.1-§) <a id="M03-L-MSQ-3.1"></a>

1.  Quyidagi ifodalarning qiymatlarini toping.

    1.  $1 \cdot \overline{0}$

    2.  $1 + \overline{1}$

    3.  $\overline{0} \cdot 0$

    4.  $\overline{(1 + 0)}$

2.  Agar mavjud bo‘lsa, quyidagi tenglamalarni qanoatlantiruvchi $x$ Bul o‘zgaruvchisining qiymatlarini toping.

    1.  $x \cdot 1 = 0$

    2.  $x + x = 0$

    3.  $x \cdot 1 = x$

    4.  $x \cdot x = 1$

3.  1.  $(1 \cdot 1) + \overline{(0 \cdot 1 + 0)} = 1$ ekanini ko‘rsating.

    2.  \(a\) banddagi tenglamani mantiqiy ekvivalentlikka o‘giring: har bir $0$ ni $F$ ga, har bir $1$ ni $T$ ga, har bir Bul yig‘indisini dizyunksiyaga, har bir Bul ko‘paytmasini kon’yunksiyaga, har bir komplementni inkorga va tenglik belgisini mantiqiy ekvivalentlik belgisiga almashtiring.

4.  1.  $\overline{(1 \cdot 0)} + (1 \cdot \overline{0}) = 1$ ekanini ko‘rsating.

    2.  \(a\) banddagi tenglamani mantiqiy ekvivalentlikka o‘giring: har bir $0$ ni $F$ ga, har bir $1$ ni $T$ ga, har bir Bul yig‘indisini dizyunksiyaga, har bir Bul ko‘paytmasini kon’yunksiyaga, har bir komplementni inkorga va tenglik belgisini mantiqiy ekvivalentlik belgisiga almashtiring.

5.  Jadvaldan foydalanib, quyidagi Bul funksiyalarining qiymatlarini ifodalang.

    1.  $F(x,y,z)=\overline{x}y$

    2.  $F(x,y,z)=x+y z$

    3.  $F(x,y,z)=x\overline{y}+(y\overline{z})$

    4.  $F(x,y,z)=x(yz+\overline{y}\,\overline{z})$

6.  Jadvaldan foydalanib, quyidagi Bul funksiyalarining qiymatlarini ifodalang.

    1.  $F(x,y,z)=\overline{z}$

    2.  $F(x,y,z)=\overline{x}y+\overline{y}z$

    3.  $F(x,y,z)=x\overline{y}z+\overline{(yz)}$

    4.  $F(x,y,z)=y(xz+\overline{z})$

7.  3-kub $Q_3$ dan foydalanib, 5-mashqdagi Bul funksiyalarining har birini tasvirlang; bunda funksiyaning qiymati $1$ bo‘lgan har bir 3-talikka mos keluvchi uchda qora doira qo‘ying.

8.  3-kub $Q_3$ dan foydalanib, 6-mashqdagi Bul funksiyalarining har birini tasvirlang; bunda funksiyaning qiymati $1$ bo‘lgan har bir 3-talikka mos keluvchi uchda qora doira qo‘ying.

9.  Qaysi $x$ va $y$ Bul o‘zgaruvchilari $xy=x+y$ tenglikni qanoatlantiradi?

10. 7-darajali nechta turli Bul funksiyalar mavjud?

11. 3.1.5-jadvaldagi boshqa qonunlardan foydalanib, yutilish qonuni $x+xy=x$ ni isbotlang.

12. $F(x,y,z)=xy+xz+yz$ funksiyasi faqat $x,y,z$ o‘zgaruvchilardan kamida ikkitasi $1$ qiymatga ega bo‘lgandagina $1$ qiymat olishini ko‘rsating.

13. $x\overline{y}+y\overline{z}+z\overline{x}=\overline{x}y+\overline{y}z+\overline{z}x$ ekanini ko‘rsating.

14. $\{0,1\}$ to‘plamidagi qo‘shish, ko‘paytirish va komplement amallari uchun quyidagi qonunlarni qiymatlar jadvali yordamida (8-misol kabi) tekshiring.

    1.  Ikki martalik komplement qonuni.

    2.  Idempotent qonunlarni tekshiring.

    3.  Birlik qonunlarini tekshiring.

    4.  Dominatsiya qonunlarini tekshiring.

    5.  Kommutativ qonunlarni tekshiring.

    6.  Assotsiativ qonunlarni tekshiring.

    7.  3.1.5-jadvaldagi birinchi distributiv qonun.

    8.  De Morgan qonunlarini tekshiring.

    9.  Birlik (unit) xossasini tekshiring.

    10. Nol xossasini tekshiring.

15. $XOR$ amali $x \oplus y$ quyidagicha aniqlangan: $$1\oplus 1=0,\quad 1\oplus 0=1,\quad 0\oplus 1=1,\quad 0\oplus 0=0.$$ Quyidagi ifodalarni soddalashtiring:

    1.  $x\oplus 0$

    2.  $x\oplus 1$

    3.  $x\oplus x$

    4.  $x\oplus \overline{x}$

16. Quyidagi ayniyatlar bajarilishini ko‘rsating.

    1.  $x\oplus y=(x+y)(\overline{x}+\overline{y})$

    2.  $x\oplus y=\overline{x}y+x\overline{y}$

17. $x\oplus y=y\oplus x$ ekanini ko‘rsating.

18. Quyidagi tenglikni isbotlang yoki inkor qiling.

    1.  $x\oplus(y\oplus z)=(x\oplus y)\oplus z$

    2.  $x+(y\oplus z)=(x+y)\oplus(x+z)$

    3.  $x\oplus(y+z)=(x\oplus y)+(x\oplus z)$

19. Quyidagi Bul ifodalarining dualini toping.

    1.  $x+y$

    2.  $\overline{x}y$

    3.  $xyz+x\overline{y}\overline{z}$

    4.  $xz+x\cdot 0+\overline{x}\cdot 1$

20. $F$ Bul funksiyasi $x_1,\dots,x_n$ o‘zgaruvchilarda Bul ifoda bilan berilgan bo‘lsin. $$F^d(x_1,\dots,x_n)=\overline{F(\overline{x_1},\dots,\overline{x_n})}$$ ekanini ko‘rsating.

21. Agar $F$ va $G$ $n$ o‘zgaruvchili Bul funksiyalar bo‘lib, $F=G$ bo‘lsa, u holda $F^d=G^d$ ekanini ko‘rsating.

22. Shunday nechta $F(x,y,z)$ Bul funksiyalar mavjudki, barcha $x,y,z$ qiymatlar uchun $$F(\overline{x},\overline{y},\overline{z})=F(x,y,z)$$ bo‘lsin?

23. Shunday nechta $F(x,y,z)$ Bul funksiyalar mavjudki, $$F(\overline{x},y,z)=F(x,\overline{y},z)=F(x,y,\overline{z})$$ barcha $x,y,z$ qiymatlar uchun bajarilsin?

24. 3.1.5-jadvaldagi De Morgan qonunlarini mantiqiy ekvivalentliklarga o‘giring va ular 1.3.6-jadvaldagi qonunlarga mos kelishini ko‘rsating.

25. 3.1.5-jadvaldagi yutilish qonunlarini mantiqiy ekvivalentliklarga o‘giring va ular 1.3.6-jadvaldagi qonunlarga mos kelishini ko‘rsating.

<!-- -->

26. 3.1-ta’rifdagi qonunlardan foydalanib, har qanday Bul algebrasida idempotent qonunlar bajarilishini ko‘rsating: $$x \vee x = x \quad \text{va} \quad x \wedge x = x$$ har bir $x$ elementi uchun.

27. Har qanday Bul algebrasida har bir $x$ elementi uchun komplementning yagona ekanligini ko‘rsating: agar biror $y$ element uchun $$x \vee y=1 \quad \text{va} \quad x \wedge y=0$$ bo‘lsa, u holda $y=\overline{x}$.

28. Bul algebrasida $0$ ning komplementi $1$ ekanini va aksincha, $1$ ning komplementi $0$ ekanini ko‘rsating.

29. Har qanday Bul algebrasida ikki martalik komplement qonuni bajarilishini isbotlang, ya’ni har bir $x$ elementi uchun $$\overline{\overline{x}}=x.$$

30. Har qanday Bul algebrasida De Morgan qonunlari bajarilishini ko‘rsating.

31. Har qanday Bul algebrasida modul (modular) xossalar bajarilishini ko‘rsating. Ya’ni, barcha $x,y,z$ lar uchun $$x \wedge (y \vee (x \wedge z))=(x \wedge y)\vee (x \wedge z)$$ va $$x \vee (y \wedge (x \vee z))=(x \vee y)\wedge (x \vee z).$$

32. Har qanday Bul algebrasida, agar $x \vee y = 0$ bo‘lsa, u holda $x=0$ va $y=0$ ekanini ko‘rsating; hamda agar $x \wedge y = 1$ bo‘lsa, u holda $x=1$ va $y=1$ ekanini ko‘rsating.

33. Bul algebrasida ayniyatning duali ham ayniyat bo‘lishini ko‘rsating; ya’ni, ayniyatni hosil qilishda $\vee$ va $\wedge$ amallarini o‘zaro almashtirib, hamda $0$ va $1$ elementlarini o‘zaro almashtirish orqali olingan tenglik ham to‘g‘ri bo‘lishini isbotlang.

34. Komplementlangan, distributiv panjara (lattice) Bul algebra ekanini ko‘rsating.

## 3.2-§. Bul funksiyalarini ifodalash <a id="M03-L-3.2"></a>

Ushbu bo‘limda Bul algebrasining ikkita muhim masalasi ko‘rib chiqiladi. Birinchi masala shunday: Bul funksiyasining qiymatlari berilgan bo‘lsa, uni ifodalovchi Bul ifodani qanday topish mumkin? Bu masala har qanday Bul funksiyasi o‘zgaruvchilar va ularning komplementlaridan tuzilgan Bul ko‘paytmalarining yig‘indisi ko‘rinishida ifodalanishini ko‘rsatish orqali hal qilinadi. Bu masalaning yechimi shuni ko‘rsatadiki, har bir Bul funksiyasi uchta Bul operatori — $+$, $\cdot$, va $\overline{\phantom{x}}$ yordamida ifodalanishi mumkin. Ikkinchi masala: barcha Bul funksiyalarini ifodalash uchun undan ham kichikroq operatorlar to‘plami mavjudmi? Bu savolga javoban barcha Bul funksiyalarini faqat bitta operator yordamida ham ifodalash mumkinligi ko‘rsatiladi. Ikkala masala ham sxemalar loyihalashda amaliy ahamiyatga ega.

### 3.2.1 Ko‘paytmalar yig‘indisi (Sum-of-Products) ko‘rinishlari <a id="M03-L-3.2.1"></a>

Bul funksiyasini ifodalovchi Bul ifodani topishning muhim usullaridan birini misollar yordamida ko‘rsatamiz.

<a id="M03-L-EX-3.2-13"></a>
**MISOL 13**

3.2.1-jadvalda berilgan $F(x,y,z)$ va $G(x,y,z)$ funksiyalarini ifodalovchi Bul ifodalarni toping.

*Yechilishi:* $F$ ni ifodalash uchun $x=z=1$ va $y=0$ bo‘lganda qiymati $1$, boshqa hollarda $0$ bo‘ladigan ifoda kerak. Bunday ifoda $x$, $\overline{y}$ va $z$ ning Bul ko‘paytmasini olish orqali tuziladi. Bu ko‘paytma $x\overline{y}z$ bo‘lib, aynan $x=1$, $y=0$, $z=1$ bo‘lgandagina $1$ qiymatga ega bo‘ladi.

$G$ ni ifodalash uchun $x=y=1$ va $z=0$ bo‘lganda yoki $x=z=0$ va $y=1$ bo‘lganda $1$ qiymatga ega bo‘ladigan ifoda kerak. Bunday qiymatlarga ega ifodani ikkita turli Bul ko‘paytmasining yig‘indisi sifatida tuzish mumkin. Birinchi ko‘paytma $xy\overline{z}$ bo‘lib, u $x=y=1$, $z=0$ bo‘lganda $1$ ga teng. Ikkinchi ko‘paytma $\overline{x}y\overline{z}$ bo‘lib, u $x=z=0$, $y=1$ bo‘lganda $1$ ga teng. Ushbu ikki ko‘paytmaning Bul yig‘indisi $$xy\overline{z}+\overline{x}y\overline{z}$$ $G$ funksiyasini ifodalaydi, chunki u aynan $x=y=1$, $z=0$ yoki $x=z=0$, $y=1$ bo‘lganda $1$ qiymatni oladi. ∎

---

13-misol berilgan qiymatlar asosida Bul funksiyasini ifodalovchi Bul ifodani tuzish jarayonini ko‘rsatadi. O‘zgaruvchilarning qiymatlari kombinatsiyasidan qaysi biri uchun funksiya $1$ ga teng bo‘lsa, shu kombinatsiya o‘zgaruvchilar yoki ularning komplementlarining Bul ko‘paytmasiga olib keladi.

<a id="M03-L-TAB-3.2.1"></a>
*Jadval 3.2.1: $F(x,y,z)$ va $G(x,y,z)$ funksiyalarining qiymatlari.*

| $x$ | $y$ | $z$ | $F$ | $G$ |
|:---:|:---:|:---:|:---:|:---:|
|  1  |  1  |  1  |  0  |  0  |
|  1  |  1  |  0  |  0  |  1  |
|  1  |  0  |  1  |  1  |  0  |
|  1  |  0  |  0  |  0  |  0  |
|  0  |  1  |  1  |  0  |  0  |
|  0  |  1  |  0  |  0  |  1  |
|  0  |  0  |  1  |  0  |  0  |
|  0  |  0  |  0  |  0  |  0  |

<a id="M03-L-DEF-02"></a>
> **Ta'rif 3.2.**
>
> **Literal** — bu Bul o‘zgaruvchisi yoki uning komplementidir. $x_1, x_2, \dots, x_n$ Bul o‘zgaruvchilari uchun **minterm** — bu $$y_1 y_2 \cdots y_n$$ ko‘rinishdagi Bul ko‘paytmasi bo‘lib, bunda har bir $y_i = x_i$ yoki $y_i = \overline{x_i}$. Demak, minterm — bu har bir o‘zgaruvchi uchun bittadan literalni o‘z ichiga olgan $n$ ta literalning ko‘paytmasidir.
>


Minterm o‘z o‘zgaruvchilari qiymatlarining aynan bitta kombinatsiyasida $1$ qiymatni oladi. Aniqroq aytganda, $y_1 y_2 \cdots y_n$ minterm $1$ ga teng bo‘ladi, faqat va faqat har bir $y_i = 1$ bo‘lsa; bu esa $x_i = 1$ bo‘lganda $y_i = x_i$, va $x_i = 0$ bo‘lganda $y_i = \overline{x_i}$ tanlanganda yuz beradi.

<a id="M03-L-EX-3.2-14"></a>
**MISOL 14**

$x_1 = x_3 = 0$ va $x_2 = x_4 = x_5 = 1$ bo‘lganda $1$ ga, boshqa hollarda $0$ ga teng bo‘ladigan mintermni toping.

*Yechilishi:* To‘g‘ri qiymatlar to‘plamiga ega minterm $$\overline{x_1} x_2 \overline{x_3} x_4 x_5$$ bo‘ladi. ∎

---

Turli mintermlarning Bul yig‘indisini olish orqali berilgan qiymatlar to‘plamiga ega Bul ifodani qurish mumkin. Xususan, mintermlarning Bul yig‘indisi faqat yig‘indidagi mintermlardan bittasi $1$ bo‘lgandagina $1$ qiymatni oladi. O‘zgaruvchilarning boshqa barcha qiymatlar kombinatsiyalarida u $0$ ga teng bo‘ladi.

Shunday qilib, berilgan Bul funksiyasi uchun, funksiya $1$ qiymatni oladigan barcha kombinatsiyalarga mos mintermlarning Bul yig‘indisini tuzish mumkin. Bu yig‘indi funksiya $1$ bo‘lganda $1$, va $0$ bo‘lganda $0$ qiymatni oladi. Ushbu yig‘indi **ko‘paytmalar yig‘indisi ko‘rinishi** (*sum-of-products expansion*) yoki Bul funksiyasining **dizyunktiv normal shakli** deb ataladi.

(1.3-qism paragrafdagi 46-mashqqa qarang, u yerda mantiqiy hisobda dizyunktiv normal shakl ko‘rib chiqilgan.)

<a id="M03-L-EX-3.2-15"></a>
**MISOL 15**

$F(x,y,z)=(x+y)\overline{z}$ funksiyasi uchun ko‘paytmalar yig‘indisi (sum-of-products) ko‘rinishini toping.

*Yechilishi:* $F(x,y,z)$ ning ko‘paytmalar yig‘indisi ko‘rinishini ikki xil usul bilan topamiz.

Birinchidan, Bul ayniyatlaridan foydalanib ko‘paytmani yoyamiz va soddalashtiramiz: $$\begin{aligned}
F(x,y,z) &= (x+y)\overline{z} \\
&= x\overline{z}+y\overline{z} \quad && \text{Distributiv qonun} \\
&= x\cdot 1\cdot \overline{z}+y\cdot 1\cdot \overline{z} \quad && \text{ayniyatlik qonuni} \\
&= x(y+\overline{y})\overline{z}+(x+\overline{x})y\overline{z} \quad && \text{Birlik xossasi} \\
&= xy\overline{z}+x\overline{y}\overline{z}+xy\overline{z}+\overline{x}y\overline{z} \quad && \text{Distributiv qonun} \\
&= xy\overline{z}+x\overline{y}\overline{z}+\overline{x}y\overline{z}. \quad && \text{Idempotent qonun}
\end{aligned}$$

Ikkinchidan, barcha mumkin bo‘lgan $x,y,z$ qiymatlarida $F$ ning qiymatini aniqlash orqali ham ko‘paytmalar yig‘indisi ko‘rinishini tuzish mumkin. Bu qiymatlar 3.2.2-jadvalda berilgan. $F$ funksiyasining ko‘paytmalar yig‘indisi — bu funksiya $1$ qiymatni oladigan jadval satrlariga mos keluvchi uchta mintermning Bul yig‘indisidir. Natijada $$F(x,y,z)=xy\overline{z}+x\overline{y}\overline{z}+\overline{x}y\overline{z}.$$ ∎

---

Bul funksiyasini Bul yig‘indilarining ko‘paytmasi sifatida ham ifodalash mumkin. Hosil bo‘lgan kengaytma **kon’yunktiv normal shakl** yoki **yig‘indilar ko‘paytmasi** (product-of-sums expansion) deb ataladi. Bunday kengaytmalarni ko‘paytmalar yig‘indisi ko‘rinishidan dual olish orqali hosil qilish mumkin. Bunday kengaytmalarni to‘g‘ridan-to‘g‘ri topish usuli 10-mashqda ko‘rib chiqiladi.

<a id="M03-L-TAB-3.2.2"></a>
*Jadval 3.2.2: $F(x,y,z)=(x+y)\overline{z}$ funksiyasining qiymatlari.*

| $x$ | $y$ | $z$ | $x+y$ | $\overline{z}$ | $(x+y)\overline{z}$ |
|:---:|:---:|:---:|:-----:|:--------------:|:-------------------:|
|  1  |  1  |  1  |   1   |       0        |          0          |
|  1  |  1  |  0  |   1   |       1        |          1          |
|  1  |  0  |  1  |   1   |       0        |          0          |
|  1  |  0  |  0  |   1   |       1        |          1          |
|  0  |  1  |  1  |   1   |       0        |          0          |
|  0  |  1  |  0  |   1   |       1        |          1          |
|  0  |  0  |  1  |   0   |       0        |          0          |
|  0  |  0  |  0  |   0   |       1        |          0          |

### 3.2.2 Funksional to‘liqlik <a id="M03-L-3.2.2"></a>

Har bir Bul funksiyasi mintermlar Bul yig‘indisi ko‘rinishida ifodalanishi mumkin. Har bir minterm — bu Bul o‘zgaruvchilari yoki ularning komplementlarining Bul ko‘paytmasidir. Bu shuni ko‘rsatadiki, har bir Bul funksiyasi $\cdot$, $+$ va $\overline{\phantom{x}}$ operatorlari yordamida ifodalanishi mumkin. Shuning uchun $\{\cdot, +, \overline{\phantom{x}}\}$ to‘plami **funksional to‘liq** deyiladi.

Funksional to‘liq operatorlar to‘plamining bundan kichikroq variantini topish mumkinmi? Agar ushbu uch operatorning birini qolgan ikkitasi orqali ifodalash mumkin bo‘lsa, buni amalga oshirish mumkin. Bu De Morgan qonunlaridan biri yordamida bajariladi. Barcha Bul yig‘indilarini quyidagi ayniyat yordamida yo‘qotish mumkin: $$x + y = \overline{\overline{x}\,\overline{y}},$$ bu ayniyat 3.1.5-jadvalda keltirilgan ikkinchi De Morgan qonunining ikkala tomonini komplementlash va so‘ng ikki martalik komplement qonunini qo‘llash orqali olinadi. Demak, $\{\cdot, \overline{\phantom{x}}\}$ to‘plami funksional to‘liq.

Shuningdek, barcha Bul ko‘paytmalarini quyidagi ayniyat yordamida yo‘qotish mumkin: $$xy = \overline{\overline{x} + \overline{y}},$$ bu ayniyat 3.1.5-jadvaldagi birinchi De Morgan qonunining ikkala tomonini komplementlash va so‘ng ikki martalik komplement qonunini qo‘llash orqali olinadi. Shuning uchun $\{+, \overline{\phantom{x}}\}$ to‘plami ham funksional to‘liq. Ammo $\{+, \cdot\}$ to‘plami funksional to‘liq emas, chunki $\overline{x}$ funksiyasini bu operatorlar yordamida ifodalab bo‘lmaydi (19-mashqqa qarang).

Ikki operatordan iborat funksional to‘liq to‘plamlar mavjudligini ko‘rdik. Endi faqat bitta operatordan iborat funksional to‘liq to‘plam mavjudmi? Ha, mavjud. Ikki operatorni aniqlaymiz: $|$ (yoki **NAND**) operatori, u quyidagicha aniqlanadi: $$1|1=0,\quad 1|0=1,\quad 0|1=1,\quad 0|0=1,$$ va $\downarrow$ (yoki **NOR**) operatori: $$1\downarrow1=0,\quad 1\downarrow0=0,\quad 0\downarrow1=0,\quad 0\downarrow0=1.$$

$\{| \}$ va $\{\downarrow\}$ to‘plamlarining har ikkalasi ham funksional to‘liq. $\{| \}$ ning funksional to‘liq ekanini ko‘rsatish uchun $\cdot$ va $\overline{\phantom{x}}$ operatorlarini faqat $|$ orqali ifodalash mumkinligini ko‘rsatish kifoya. Bu quyidagicha amalga oshiriladi: $$\overline{x} = x | x,$$ $$xy = (x|y)|(x|y).$$

O‘quvchi ushbu ayniyatlarni tekshirishi kerak (14-mashqqa qarang). $\{\downarrow\}$ to‘plamining funksional to‘liq ekanini isbotlash o‘quvchiga topshiriladi (15 va 16-mashqlarga qarang).

## Mashqlar (3.2-§) <a id="M03-L-MSQ-3.2"></a>

1.  $x$, $y$ va $z$ Bul algebra o‘zgaruvchilari yoki ularning inkorlaridan iborat bo‘lgan shunday Bul ko‘paytmani topingki, u faqat quyidagi hollarda $1$ ga teng bo‘lsin:

    1.  $x=y=0,\ z=1$.

    2.  $x=0,\ y=1,\ z=0$.

    3.  $x=0,\ y=z=1$.

    4.  $x=y=z=0$.

2.  Quyidagi Bul funksiyalarining **yig‘indi-ko‘paytma (sum-of-products)** yoyilmasini toping.

    1.  $F(x,y)=\overline{x}+y$

    2.  $F(x,y)=x\overline{y}$

    3.  $F(x,y)=1$

    4.  $F(x,y)=\overline{y}$

3.  Quyidagi Bul funksiyalarining yig‘indi-ko‘paytma yoyilmasini toping.

    1.  $F(x,y,z)=x+y+z$

    2.  $F(x,y,z)=(x+y)z$

    3.  $F(x,y,z)=x$

    4.  $F(x,y,z)=x\overline{y}$

4.  $F(x,y,z)$ Bul funksiyasi faqat quyidagi hollarda $1$ ga teng bo‘lishi uchun uning yig‘indi-ko‘paytma yoyilmasini toping:

    1.  $x=0$.

    2.  $xy=0$.

    3.  $x+y=0$.

    4.  $xyz=0$.

5.  $F(w,x,y,z)$ Bul funksiyasining yig‘indi-ko‘paytma yoyilmasini toping, agar va faqat agar $w,x,y,z$ o‘zgaruvchilarning toq soni $1$ ga teng bo‘lsa, funksiya qiymati $1$ bo‘lsin.

6.  $F(x_1,x_2,x_3,x_4,x_5)$ Bul funksiyasining yig‘indi-ko‘paytma yoyilmasini toping, agar va faqat agar $x_1,x_2,x_3,x_4,x_5$ o‘zgaruvchilardan kamida uchtasi $1$ ga teng bo‘lsa.

7.  Tarkibida $x$ yoki $\overline{x}$, $y$ yoki $\overline{y}$, hamda $z$ yoki $\overline{z}$ bo‘lgan shunday Bul yig‘indini topingki, u faqat quyidagi hollarda $0$ ga teng bo‘lsin:

    1.  $x=y=1,\ z=0$.

    2.  $x=y=z=0$.

    3.  $x=z=0,\ y=1$.

8.  Literallarning Bul yig‘indilaridan tuzilgan shunday Bul ko‘paytmani topingki, u faqat quyidagi hollarda $0$ ga teng bo‘lsin: $$x=y=1,\ z=0;\quad x=z=0,\ y=1;\quad x=y=z=0.$$ *[Ko‘rsatma: 7-mashqning (a), (b) va (c) bandlarida topilgan Bul yig‘indilarining ko‘paytmasini oling.]*

9.  $y_1+y_2+\cdots+y_n$ Bul yig‘indisi, bu yerda $y_i=x_i$ yoki $y_i=\overline{x_i}$ bo‘lsa, faqat bitta o‘zgaruvchilar kombinatsiyasi uchun $0$ ga teng ekanligini ko‘rsating, ya’ni: $$y_i=x_i \Rightarrow x_i=0,\quad y_i=\overline{x_i} \Rightarrow x_i=1.$$ Bu Bul yig‘indisi **maksterm** deb ataladi.

10. Har qanday Bul funksiyasini makstermlarning Bul ko‘paytmasi ko‘rinishida ifodalash mumkinligini isbotlang. Bu ifoda **yig‘indilar ko‘paytmasi** yoki **kon’yunktiv normal forma** deb ataladi.  
    *[Ko‘rsatma: funksiya qiymati $0$ bo‘lgan har bir o‘zgaruvchilar kombinatsiyasi uchun bitta maksterm oling.]*

11. 3-mashqda berilgan har bir Bul funksiyasi uchun yig‘indilar ko‘paytmasi yoyilmasini toping.

12. Quyidagi Bul funksiyalarini faqat $\cdot$ va $\overline{\phantom{x}}$ operatorlari yordamida ifodalang:

    1.  $x+y+z$

    2.  $x+\overline{y}(\overline{x}+z)$

    3.  $\overline{x+y}$

    4.  $\overline{x}(x+\overline{y}+\overline{z})$

13. 12-mashqdagi Bul funksiyalarini $+$ va $\overline{\phantom{x}}$ operatorlari yordamida ifodalang.

14. Quyidagilarni isbotlang:

    1.  $\overline{x}=x\mid x$

    2.  $xy=(x\mid y)\mid(x\mid y)$

    3.  $x+y=(x\mid x)\mid(y\mid y)$

15. Quyidagilarni isbotlang:

    1.  $\overline{x}=x\downarrow x$

    2.  $xy=(x\downarrow x)\downarrow(y\downarrow y)$

    3.  $x+y=(x\downarrow y)\downarrow(x\downarrow y)$

16. 15-mashqdan foydalanib, $\{\downarrow\}$ operatori funksional to‘liq ekanligini ko‘rsating.

17. 3-mashqdagi Bul funksiyalarini $\mid$ operatori yordamida ifodalang.

18. 3-mashqdagi Bul funksiyalarini $\downarrow$ operatori yordamida ifodalang.

19. $\{+,\cdot\}$ operatorlar to‘plami funksional to‘liq emasligini ko‘rsating.

20. Quyidagi operatorlar to‘plamlari funksional to‘liqmi?

    1.  $\{+,\oplus\}$

    2.  $\{\overline{\phantom{x}},\oplus\}$

    3.  $\{\cdot,\oplus\}$

[^1]: **KLOD ELVUD SHENNON (1916–2001)** Klod Shennon Michigan shtatining Petoskey shahrida tug‘ilgan va Gaylord, Michigan shahrida voyaga yetgan. Uning otasi tadbirkor va probatsiya sudyasi, onasi esa til o‘qituvchisi va o‘rta maktab direktori bo‘lgan. Shennon Michigan universitetida tahsil olib, 1936-yilda uni tamomlagan. U o‘qishni M.I.T.da davom ettirib, o‘z professori Vannevar Bush tomonidan yaratilgan, val va tishli g‘ildiraklardan iborat mexanik hisoblash qurilmasi — differensial analizatorni saqlash va ishlatish vazifasini bajargan.

    Shennonning 1936-yilda yozilgan magistrlik dissertatsiyasi differensial analizatorning mantiqiy jihatlarini o‘rgangan. Ushbu magistrlik ishi Bul algebrasining kommutatsion sxemalarni loyihalashda qo‘llanilishining birinchi namunasi bo‘lib, ehtimol XX asrning eng mashhur magistrlik dissertatsiyasidir. U 1940-yilda M.I.T.dan Ph.D. darajasini olgan. Shennon 1940-yilda Bell laboratoriyalariga ishga kirib, ma’lumotlarni samarali uzatish ustida ishlagan. U axborotni ifodalash uchun bitlardan foydalangan ilk olimlardan biri bo‘lgan. Bell laboratoriyalarida u telefon liniyalari qancha trafikni ko‘tara olishini aniqlash ustida ishlagan. Shennon axborot nazariyasiga ko‘plab fundamental hissa qo‘shgan. 1950-yillarning boshida u sun’iy intellekt sohasining asoschilaridan biri bo‘lgan. 1956-yilda M.I.T. fakultetiga qo‘shilib, axborot nazariyasi bo‘yicha tadqiqotlarini davom ettirgan.

    Shennonning noodatiy tomoni ham bor edi. U reaktiv dvigatelli frizbi ixtirochisi sifatida tanilgan. Shuningdek, u Bell laboratoriyalari yo‘laklarida bir g‘ildirakli velosipedda yurib, to‘rtta to‘p bilan jonglyorlik qilgani bilan ham mashhur bo‘lgan. Shennon 50 yoshida nafaqaga chiqqan va keyingi 10 yil davomida maqolalarni kamdan-kam nashr etgan. Hayotining keyingi yillarida u motorli pogo tayoqchasini yasash kabi ayrim shaxsiy loyihalarga e’tibor qaratgan. Shennonning 1987-yilda *Omni Magazine* jurnalida chop etilgan qiziqarli iqtiboslaridan biri shunday:

    > “Bir kun kelib, itlar insonlar uchun qanday bo‘lsa, biz ham robotlar uchun shunday bo‘lib qoladigan zamonni tasavvur qilyapman. Va men mashinalarga muxlislik qilaman”.
