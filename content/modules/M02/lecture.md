<!-- Generated from 2-mavzu_Mantiqiy_ekvivalentlik_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. -->

## 1.1-§. Mulohazalar teng kuchliligi <a id="M02-L-1.1"></a>

### 1.1.1 Kirish <a id="M02-L-1.1.1"></a>

Matematik isbotda qo‘llaniladigan muhim bosqichlardan biri — biror mulohaza shu bilan bir xil rostlik qiymatiga ega bo‘lgan boshqa mulohaza bilan almashtirishdir. Shu sababli, berilgan murakkab mulohaza bilan bir xil rostlik qiymatiga ega bo‘lgan mulohazalarni hosil qiluvchi usullar matematik argumentlarni qurishda keng qo‘llaniladi. E’tibor bering, biz “murakkab mulohaza” atamasini mantiqiy operatorlar yordamida mulohaza o‘zgaruvchilardan tuzilgan ifodani anglatish uchun ishlatamiz, masalan, $p \land q$.

Biz muhokamani murakkab mulohazalarni ularning mumkin bo‘lgan rostlik qiymatlariga ko‘ra tasniflashdan boshlaymiz.

<a id="M02-L-DEF-01"></a>
> **Ta'rif 1.**
>
> Rostlik qiymati qanday bo‘lishidan qat’i nazar, tarkibidagi mulohaza o‘zgaruvchilarning har qanday qiymatida doimo rost bo‘ladigan murakkab mulohaza *tavtologiya* deb ataladi. Har doim yolg‘on bo‘ladigan murakkab mulohaza *ziddiyat* (contradiction) deb ataladi. Tavtologiya ham, ziddiyat ham bo‘lmagan murakkab mulohaza esa *kontingensiya* deb ataladi.
>


Tavtologiyalar va ziddiyatlar matematik mulohazalarda ko‘pincha muhim ahamiyatga ega. 1-misol ushbu turdagi murakkab mulohazalarni ko‘rsatadi.

<a id="M02-L-EX-1.1-01"></a>
**MISOL 1**

Biz faqat bitta mulohaza o‘zgaruvchi yordamida tavtologiya va ziddiyat misollarini qurishimiz mumkin. 1.1.1-jadvalda ko‘rsatilgan $p \lor \neg p$ va $p \land \neg p$ ning rostlik jadvallarini ko‘rib chiqamiz. $p \lor \neg p$ har doim rost bo‘lgani uchun u tavtologiyadir. $p \land \neg p$ esa har doim yolg‘on bo‘lgani uchun ziddiyatdir. ∎

---

<a id="M02-L-TAB-1.1.1"></a>
*Jadval 1.1.1: Tavtologiya va Ziddiyatga Misollar*

| $p$ | $\neg p$ | $p \lor \neg p$ | $p \land \neg p$ |
|:---:|:--------:|:---------------:|:----------------:|
|  T  |    F     |        T        |        F         |
|  F  |    T     |        T        |        F         |

### 1.1.2 Mantiqiy teng kuchlilik <a id="M02-L-1.1.2"></a>

Barcha mumkin bo‘lgan holatlarda bir xil rostlik qiymatlariga ega bo‘lgan murakkab mulohazalar *mantiqiy ekvivalent* deyiladi. Ushbu tushunchani quyidagicha ham aniqlash mumkin.

<a id="M02-L-DEF-02"></a>
> **Ta'rif 2.**
>
> Murakkab mulohazalar $p$ va $q$ mantiqiy ekvivalent deyiladi, agar $p \leftrightarrow q$ tavtologiya bo‘lsa. $p \equiv q$ yozuvi $p$ va $q$ mantiqiy ekvivalent ekanligini bildiradi.
>


***Eslatma:*** $\equiv$ belgisi mantiqiy bog‘lovchi emas, va $p \equiv q$ murakkab mulohaza emas, balki $p \leftrightarrow q$ tavtologiya ekanligini bildiruvchi ifodadir. Ba’zan $\Leftrightarrow$ belgisi ham $\equiv$ o‘rnida mantiqiy ekvivalentlikni ifodalash uchun ishlatiladi.

Ikki murakkab mulohazaning ekvivalent yoki ekvivalent emasligini aniqlashning bir usuli — rostlik jadvalidan foydalanishdir. Xususan, $p$ va $q$ murakkab mulohazalari ekvivalent bo‘ladi, faqat va faqat ularning rostlik qiymatlarini beruvchi ustunlar bir xil bo‘lsa. 2-misol ushbu usul yordamida juda muhim va foydali mantiqiy ekvivalentlikni ko‘rsatadi, ya’ni $\neg(p \lor q)$ ning $\neg p \land \neg q$ bilan ekvivalentligini. Ushbu mantiqiy ekvivalentlik XIX asr o‘rtalarida yashagan ingliz matematigi Augustus De Morgan nomi bilan atalgan *De Morgan qonunlari* dan biridir (1.1.2-jadvalga qarang).

<a id="M02-L-TAB-1.1.2"></a>
*Jadval 1.1.2: De Morgan qonunlari*

| $\neg(p \land q) \equiv \neg p \lor \neg q$ |
|:-------------------------------------------:|
| $\neg(p \lor q) \equiv \neg p \land \neg q$ |

<a id="M02-L-EX-1.1-02"></a>
**MISOL 2**

$\neg(p \lor q)$ va $\neg p \land \neg q$ mantiqiy ekvivalent ekanligini ko‘rsating.

*Yechim:* Ushbu murakkab mulohazalar uchun rostlik jadvallari 1.1.3-jadvalda keltirilgan. $\neg(p \lor q)$ va $\neg p \land \neg q$ mulohazalarining rostlik qiymatlari $p$ va $q$ ning barcha mumkin bo‘lgan qiymatlar kombinatsiyalarida bir xil bo‘lganligi sababli, $\neg(p \lor q) \leftrightarrow (\neg p \land \neg q)$ tavtologiya bo‘ladi va bu murakkab mulohazalar mantiqiy ekvivalent hisoblanadi. ∎

---

<a id="M02-L-TAB-1.1.3"></a>
*Jadval 1.1.3: $\neg(p \lor q)$ va $\neg p \land \neg q$ uchun rostlik jadvallari*

| $p$ | $q$ | $p \lor q$ | $\neg(p \lor q)$ | $\neg p$ | $\neg q$ | $\neg p \land \neg q$ |
|:---:|:---:|:----------:|:----------------:|:--------:|:--------:|:---------------------:|
|  T  |  T  |     T      |        F         |    F     |    F     |           F           |
|  T  |  F  |     T      |        F         |    F     |    T     |           F           |
|  F  |  T  |     T      |        F         |    T     |    F     |           F           |
|  F  |  F  |     F      |        T         |    T     |    T     |           T           |

Keyingi misol juda muhim ekvivalentlikni ko‘rsatadi. U shartli mulohazalarni inkor va dizyunksiya yordamida almashtirish imkonini beradi.

<a id="M02-L-EX-1.1-03"></a>
**MISOL 3**

$p \to q$ va $\neg p \lor q$ mantiqiy ekvivalent ekanligini ko‘rsating. (Bu *shartli–dizyunksiya ekvivalentligi* deb ataladi.)

*Yechim:* Ushbu murakkab mulohazalar uchun rostlik jadvali 1.1.4-jadvalda tuzilgan. $\neg p \lor q$ va $p \to q$ ning rostlik qiymatlari barcha holatlarda bir xil bo‘lgani sababli, ular mantiqiy ekvivalentdir. ∎

---

<a id="M02-L-TAB-1.1.4"></a>
*Jadval 1.1.4: $\neg p \lor q$ va $p \to q$ uchun rostlik jadvallari*

| $p$ | $q$ | $\neg p$ | $\neg p \lor q$ | $p \to q$ |
|:---:|:---:|:--------:|:---------------:|:---------:|
|  T  |  T  |    F     |        T        |     T     |
|  T  |  F  |    F     |        F        |     F     |
|  F  |  T  |    T     |        T        |     T     |
|  F  |  F  |    T     |        T        |     T     |

Endi biz uchta turli mulohaza o‘zgaruvchi $p$, $q$ va $r$ ni o‘z ichiga olgan ikkita murakkab mulohazaning mantiqiy ekvivalentligini ko‘rsatamiz. Bunday mantiqiy ekvivalentlikni rostlik jadvali yordamida aniqlash uchun sakkizta satr kerak bo‘ladi, chunki bu uch o‘zgaruvchining barcha mumkin bo‘lgan rostlik qiymatlari kombinatsiyalariga mos keladi. Ushbu kombinatsiyalarni biz $p$, $q$ va $r$ ning rostlik qiymatlarini ketma-ket yozish orqali ifodalaymiz. Bu sakkiz kombinatsiya: TTT, TTF, TFT, TFF, FTT, FTF, FFT va FFF. Rostlik jadvalida satrlarni ko‘rsatishda biz shu tartibdan foydalanamiz. E’tibor bering, har bir qo‘shimcha mulohaza o‘zgaruvchi uchun murakkab mulohazalar ekvivalentligini ko‘rsatishda jadval satrlari soni ikki baravar oshadi. Masalan, to‘rtta o‘zgaruvchi ishtirok etsa, 16 ta satr kerak bo‘ladi. Umuman olganda, agar murakkab mulohaza $n$ ta mulohaza o‘zgaruvchini o‘z ichiga olsa, $2^n$ ta satr talab qilinadi. $2^n$ ning tez o‘sishi sababli, mantiqiy ekvivalentliklarni aniqlash uchun yanada samaraliroq usullar zarur bo‘ladi, masalan, oldindan ma’lum bo‘lgan ekvivalentliklardan foydalanish. Bu usul keyinroq muhokama qilinadi.

<a id="M02-L-EX-1.1-04"></a>
**MISOL 4**

$p \lor (q \land r)$ va $(p \lor q) \land (p \lor r)$ mantiqiy ekvivalent ekanligini ko‘rsating. Bu dizyunksiyaning kon’yunksiyaga nisbatan distributiv qonunidir.

***Yechim:*** Ushbu murakkab mulohazalar uchun rostlik jadvali 1.1.5-jadvalda tuzilgan. $p \lor (q \land r)$ va $(p \lor q) \land (p \lor r)$ ning rostlik qiymatlari barcha holatlarda bir xil bo‘lganligi sababli, ular mantiqiy ekvivalentdir. ∎

---

<a id="M02-L-TAB-1.1.5"></a>
*Jadval 1.1.5: $p \lor (q \land r)$ va $(p \lor q) \land (p \lor r)$ ning mantiqiy ekvivalentligini ko‘rsatish*

| $p$ | $q$ | $r$ | $q \land r$ | $p \lor (q \land r)$ | $p \lor q$ | $p \lor r$ | $(p \lor q) \land (p \lor r)$ |
|:---:|:---:|:---:|:-----------:|:--------------------:|:----------:|:----------:|:-----------------------------:|
|  T  |  T  |  T  |      T      |          T           |     T      |     T      |               T               |
|  T  |  T  |  F  |      F      |          T           |     T      |     T      |               T               |
|  T  |  F  |  T  |      F      |          T           |     T      |     T      |               T               |
|  T  |  F  |  F  |      F      |          T           |     T      |     T      |               T               |
|  F  |  T  |  T  |      T      |          T           |     T      |     T      |               T               |
|  F  |  T  |  F  |      F      |          F           |     T      |     F      |               F               |
|  F  |  F  |  T  |      F      |          F           |     F      |     T      |               F               |
|  F  |  F  |  F  |      F      |          F           |     F      |     F      |               F               |

<a id="M02-L-TAB-1.1.6"></a>
*Jadval 1.1.6: Mantiqiy ekvivalentliklar*

| **Ekvivalentlik**                                                                                                | **Nomi**                        |
|:-----------------------------------------------------------------------------------------------------------------|:--------------------------------|
| $p \land \mathrm{T} \equiv p$ $p \lor \mathrm{F} \equiv p$                                                       | Ayniyat (Identity) qonunlari    |
| $p \lor \mathrm{T} \equiv \mathrm{T}$ $p \land \mathrm{F} \equiv \mathrm{F}$                                     | Ustunlik (domination) qonunlari |
| $p \lor p \equiv p$ $p \land p \equiv p$                                                                         | Idempotentlik qonunlari         |
| $\neg(\neg p) \equiv p$                                                                                          | Ikki martalik inkor qonuni      |
| $p \lor q \equiv q \lor p$ $p \land q \equiv q \land p$                                                          | Kommutativlik qonunlari         |
| $(p \lor q) \lor r \equiv p \lor (q \lor r)$ $(p \land q) \land r \equiv p \land (q \land r)$                    | Assotsiativlik qonunlari        |
| $p \lor (q \land r) \equiv (p \lor q) \land (p \lor r)$ $p \land (q \lor r) \equiv (p \land q) \lor (p \land r)$ | Distributivlik qonunlari        |
| $\neg(p \land q) \equiv \neg p \lor \neg q$ $\neg(p \lor q) \equiv \neg p \land \neg q$                          | De Morgan qonunlari             |
| $p \lor (p \land q) \equiv p$ $p \land (p \lor q) \equiv p$                                                      | Absorbsiya qonunlari            |
| $p \lor \neg p \equiv \mathrm{T}$ $p \land \neg p \equiv \mathrm{F}$                                             | Inkor qonunlari                 |

1.1.6-jadvalda ba’zi muhim ekvivalentliklar keltirilgan. Bu ekvivalentliklarda $\mathrm{T}$ har doim rost bo‘lgan murakkab mulohaza, $\mathrm{F}$ esa har doim yolg‘on bo‘lgan murakkab mulohaza bildiradi. Shuningdek, shartli va ikki tomonlama shartli mulohazalarga oid foydali ekvivalentliklar mos ravishda 1.1.7 va 1.1.8-jadvallarda keltirilgan. O‘quvchidan 1.1.6–1.1.8-jadvallardagi ekvivalentliklarni mashqlarda tekshirish so‘raladi.

<a id="M02-L-TAB-1.1.7"></a>
*Jadval 1.1.7: Shartli mulohazalarga oid mantiqiy ekvivalentliklar*

|                                                      |
|:-----------------------------------------------------|
| $p \to q \equiv \neg p \lor q$                       |
| $p \to q \equiv \neg q \to \neg p$                   |
| $p \lor q \equiv \neg p \to q$                       |
| $p \land q \equiv \neg(p \to \neg q)$                |
| $\neg(p \to q) \equiv p \land \neg q$                |
| $(p \to q) \land (p \to r) \equiv p \to (q \land r)$ |
| $(p \to r) \land (q \to r) \equiv (p \lor q) \to r$  |
| $(p \to q) \lor (p \to r) \equiv p \to (q \lor r)$   |
| $(p \to r) \lor (q \to r) \equiv (p \land q) \to r$  |

<a id="M02-L-TAB-1.1.8"></a>
*Jadval 1.1.8: Ikki tomonlama shartli mulohazalarga oid mantiqiy ekvivalentliklar*

|                                                                     |
|:--------------------------------------------------------------------|
| $p \leftrightarrow q \equiv (p \to q) \land (q \to p)$              |
| $p \leftrightarrow q \equiv \neg p \leftrightarrow \neg q$          |
| $p \leftrightarrow q \equiv (p \land q) \lor (\neg p \land \neg q)$ |
| $\neg(p \leftrightarrow q) \equiv p \leftrightarrow \neg q$         |

Dizyunksiya uchun assotsiativ qonun shuni ko‘rsatadiki, $p \lor q \lor r$ ifodasi aniq belgilangan, ya’ni avval $p$ va $q$ ning dizyunksiyasini olib, so‘ng natijani $r$ bilan dizyunksiya qilish yoki avval $q$ va $r$ ni dizyunksiya qilib, so‘ng natijani $p$ bilan dizyunksiya qilish farq qilmaydi. Xuddi shuningdek, $p \land q \land r$ ifodasi ham aniq belgilangan. Ushbu mulohazani kengaytirib, agar $p_1, p_2, \dots, p_n$ mulohazalar bo‘lsa, $p_1 \lor p_2 \lor \dots \lor p_n$ va $p_1 \land p_2 \land \dots \land p_n$ ifodalari ham aniq belgilangan bo‘ladi.

Bundan tashqari, De Morgan qonunlari quyidagicha umumlashtiriladi: $$\neg(p_1 \lor p_2 \lor \dots \lor p_n) \equiv (\neg p_1 \land \neg p_2 \land \dots \land \neg p_n)$$ va $$\neg(p_1 \land p_2 \land \dots \land p_n) \equiv (\neg p_1 \lor \neg p_2 \lor \dots \lor \neg p_n).$$

Ba’zan biz $p_1 \lor p_2 \lor \dots \lor p_n$ uchun $\bigvee_{j=1}^{n} p_j$ va $p_1 \land p_2 \land \dots \land p_n$ uchun $\bigwedge_{j=1}^{n} p_j$ belgilashidan foydalanamiz. Ushbu belgilash yordamida De Morgan qonunlarining umumlashtirilgan shakli quyidagicha yoziladi: $$\neg\!\left(\bigvee_{j=1}^{n} p_j\right) \equiv \bigwedge_{j=1}^{n} \neg p_j
\quad \text{va} \quad
\neg\!\left(\bigwedge_{j=1}^{n} p_j\right) \equiv \bigvee_{j=1}^{n} \neg p_j.$$ $n$ ta o‘zgaruvchini o‘z ichiga olgan ikkita murakkab mulohazaning ekvivalentligini isbotlash uchun $2^n$ ta satrdan iborat rostlik jadvali talab qilinadi. (Har bir qo‘shimcha mulohaza o‘zgaruvchi qo‘shilganda satrlar soni ikki barobar ortadi. Bunday hisoblash masalalari haqida batafsil ma’lumot 6-bobda berilgan.) $n$ ortgani sari $2^n$ juda tez o‘sadi (qarang 3.2-bo‘lim), shu sababli o‘zgaruvchilar soni ko‘payganda rostlik jadvalidan foydalanish amaliy jihatdan noqulay bo‘lib qoladi. Bunday hollarda, oldindan ma’lum bo‘lgan mantiqiy ekvivalentliklardan foydalanish kabi boshqa usullar tezroq va qulayroq hisoblanadi. Bu qanday amalga oshirilishi ushbu bo‘limning keyingi qismida muhokama qilinadi.

### 1.1.3 De Morgan qonunlaridan foydalanish <a id="M02-L-1.1.3"></a>

De Morgan [^1] qonunlari deb ataluvchi ikki mantiqiy ekvivalentlik ayniqsa muhimdir. Ular bizga kon’yunksiyani qanday inkor qilish va dizyunksiyani qanday inkor qilish kerakligini ko‘rsatadi. Xususan, $$\neg(p \lor q) \equiv \neg p \land \neg q$$ ekvivalentlik shuni bildiradiki, dizyunksiyaning inkori uning tarkibiy mulohazalari inkorlarining kon’yunksiyasidan hosil qilinadi. Xuddi shuningdek, $$\neg(p \land q) \equiv \neg p \lor \neg q$$ ekvivalentlik shuni bildiradiki, kon’yunksiyaning inkori uning tarkibiy mulohazalari inkorlarining dizyunksiyasidan hosil qilinadi. 5-misol De Morgan qonunlaridan foydalanishni ko‘rsatadi.

<a id="M02-L-EX-1.1-05"></a>
**MISOL 5**

De Morgan qonunlaridan foydalanib, quyidagi mulohazalarning inkorini ifodalang: “Sardorning uyali telefoni bor va uning noutbuk kompyuteri bor” hamda “Sarvar konsertga boradi yoki Jaloliddin konsertga boradi.”

*Yechim:* $p$ ni “Sardorning uyali telefoni bor” va $q$ ni “Sardorning noutbuk kompyuteri bor” deb olaylik. U holda “Sardorning uyali telefoni bor va uning noutbuk kompyuteri bor” mulohazasi $p \land q$ ko‘rinishida ifodalanadi. De Morgan qonunlarining birinchisiga ko‘ra, $$\neg(p \land q) \equiv \neg p \lor \neg q.$$ Shunday qilib, dastlabki mulohazaning inkori quyidagicha ifodalanadi: “Sardorning uyali telefoni yo‘q yoki uning noutbuk kompyuteri yo‘q.”

Endi $r$ ni “Sarvar konsertga boradi” va $s$ ni “Jaloliddin konsertga boradi” deb olaylik. “Sarvar konsertga boradi yoki Jaloliddin konsertga boradi” mulohazasi $r \lor s$ ko‘rinishida ifodalanadi. De Morgan qonunlarining ikkinchisiga ko‘ra, $$\neg(r \lor s) \equiv \neg r \land \neg s.$$ Demak, dastlabki mulohazaning inkori quyidagicha ifodalanadi: “Sarvar konsertga bormaydi va Jaloliddin konsertga bormaydi.” ∎

---

### 1.1.4 Yangi mantiqiy tengkuchliliklar tuzish <a id="M02-L-1.1.4"></a>

1.1.6-jadvalda keltirilgan mantiqiy ekvivalentliklar, shuningdek ilgari o‘rnatilgan boshqa ekvivalentliklar (masalan, 1.1.7 va 1.1.8-jadvallarda keltirilganlar) yangi mantiqiy ekvivalentliklarni qurishda qo‘llanilishi mumkin. Buning sababi shundaki, murakkab mulohaza ichidagi biror mulohaza unga mantiqan ekvivalent bo‘lgan boshqa murakkab mulohaza bilan almashtirish orqali asl murakkab mulohazaning rostlik qiymatini o‘zgartirmasdan saqlab qolish mumkin. Bu usul 6–8-misollarda ko‘rsatiladi, bu yerda agar $p$ va $q$ mantiqan ekvivalent, hamda $q$ va $r$ mantiqan ekvivalent bo‘lsa, u holda $p$ va $r$ ham mantiqan ekvivalent bo‘lishidan foydalaniladi.

<a id="M02-L-EX-1.1-06"></a>
**MISOL 6**

$\neg(p \to q)$ va $p \land \neg q$ mantiqan ekvivalent ekanligini ko‘rsating.

*Yechim:* Bu murakkab mulohazalarning ekvivalentligini rostlik jadvali yordamida ko‘rsatish mumkin (4-misoldagi kabi). Darhaqiqat, buni qilish qiyin emas. Biroq, biz allaqachon ma’lum bo‘lgan mantiqiy ayniyatlardan foydalanib yangi mantiqiy ayniyatlarni qanday hosil qilish mumkinligini ko‘rsatmoqchimiz. Bu, ayniqsa, ko‘p o‘zgaruvchili murakkab mulohazalarning ekvivalentligini aniqlashda amaliy ahamiyatga ega. Shuning uchun, biz ushbu ekvivalentlikni 1.1.6-jadvaldagi ekvivalentliklardan birma-bir foydalanib, $\neg(p \to q)$ dan boshlab $p \land \neg q$ ga kelguncha isbotlaymiz. Quyidagi ekvivalentliklar mavjud: $$\begin{aligned}
\neg(p \to q) 
&\equiv \neg(\neg p \lor q) 
&& \text{(3-misol)} \\
&\equiv \neg(\neg p) \land \neg q 
&& \text{(De Morgan qonuni)} \\
&\equiv p \land \neg q 
&& \text{(ikki martalik inkor qonuni)}.
\end{aligned}$$ ∎

---

<a id="M02-L-EX-1.1-07"></a>
**MISOL 7**

$\neg\bigl(p \lor (\neg p \land q)\bigr)$ va $\neg p \land \neg q$ mantiqan ekvivalent ekanligini bir qator mantiqiy ekvivalentliklar yordamida ko‘rsating.

*Yechim:* Biz 1.1.6-jadvaldagi ekvivalentliklardan birma-bir foydalanamiz, $\neg\bigl(p \lor (\neg p \land q)\bigr)$ dan boshlab va $\neg p \land \neg q$ ga kelguncha. (Eslatma: bu ekvivalentlikni rostlik jadvali yordamida ham osonlik bilan ko‘rsatish mumkin.) Quyidagi ekvivalentliklar mavjud: $$\begin{aligned}
&\neg\bigl(p \lor (\neg p \land q)\bigr)\\
&\equiv \neg p \land \neg(\neg p \land q)
&& \text{(De Morgan qonuni)} \\
&\equiv \neg p \land \bigl(\neg(\neg p) \lor \neg q\bigr)
&& \text{(De Morgan qonuni)} \\
&\equiv \neg p \land (p \lor \neg q)
&& \text{(ikki martalik inkor qonuni)} \\
&\equiv (\neg p \land p) \lor (\neg p \land \neg q)
&& \text{(distributiv qonun)} \\
&\equiv \mathrm{F} \lor (\neg p \land \neg q)
&& \text{(inkor qonuni, chunki } \neg p \land p \equiv \mathrm{F}) \\
&\equiv (\neg p \land \neg q) \lor \mathrm{F}
&& \text{(kommutativlik)} \\
&\equiv \neg p \land \neg q
&& \text{(ayniyat qonuni, } p \lor \mathrm{F} \equiv p).
\end{aligned}$$ ∎

---

Shunday qilib, $\neg\bigl(p \lor (\neg p \land q)\bigr)$ va $\neg p \land \neg q$ mantiqan ekvivalentdir.

<a id="M02-L-EX-1.1-08"></a>
**MISOL 8**

$(p \land q) \to (p \lor q)$ tavtologiya ekanligini ko‘rsating.

*Yechim:* Ushbu mulohaza tavtologiya ekanligini ko‘rsatish uchun, biz mantiqiy ekvivalentliklardan foydalanib, uning $\mathrm{T}$ ga mantiqan ekvivalent ekanligini isbotlaymiz. (Eslatma: buni rostlik jadvali yordamida ham ko‘rsatish mumkin.) $$\begin{aligned}
&(p \land q) \to (p \lor q)\\
&\equiv \neg(p \land q) \lor (p \lor q)
&& \text{(shartli–dizyunksiya ekvivalentligi)} \\
&\equiv (\neg p \lor \neg q) \lor (p \lor q)
&& \text{(De Morgan qonuni)} \\
&\equiv (\neg p \lor p) \lor (\neg q \lor q)
&& \text{(assots. va kommut.)} \\
&\equiv \mathrm{T} \lor \mathrm{T}
&& \text{(inkor qonuni, } p \lor \neg p \equiv \mathrm{T}) \\
&\equiv \mathrm{T}
&& \text{(ustunlik qonuni)}.
\end{aligned}$$ ∎

---

Tarixiy ma’lumot: [^2]

### 1.1.5 Bajariluvchanlik <a id="M02-L-1.1.5"></a>

Murakkab mulohaza *bajariluvchan* (satisfiable) deyiladi, agar uning o‘zgaruvchilariga shunday rostlik qiymatlari berish mumkin bo‘lsa-ki, u rost bo‘lsin (ya’ni, u tavtologiya yoki kontingensiya bo‘lsa). Agar bunday qiymatlar mavjud bo‘lmasa, ya’ni murakkab mulohaza barcha mumkin bo‘lgan rostlik qiymatlarida yolg‘on bo‘lsa, u *bajarilmaydigan* (unsatisfiable) deyiladi. E’tibor bering, murakkab mulohaza bajarilmaydigan bo‘lishi uchun uning inkori barcha mumkin bo‘lgan qiymatlarda rost bo‘lishi, ya’ni inkori tavtologiya bo‘lishi zarur va yetarli.

Agar biz murakkab mulohazani rost qiladigan aniq bir rostlik qiymatlari to‘plamini topsak, u holda biz uning bajariluvchanligini ko‘rsatgan bo‘lamiz; bunday qiymatlar to‘plami ushbu bajariluvchanlik masalasining *yechimi* deb ataladi. Biroq, murakkab mulohaza bajarilmaydigan ekanligini ko‘rsatish uchun, uning o‘zgaruvchilariga berilishi mumkin bo‘lgan *har bir* rostlik qiymati uni yolg‘on qilishini ko‘rsatish zarur. Garchi murakkab mulohazaning bajariluvchan yoki yo‘qligini aniqlash uchun har doim rostlik jadvalidan foydalanish mumkin bo‘lsa-da, ko‘pincha bunga ehtiyoj yo‘q; 9-misol buni ko‘rsatadi.

<a id="M02-L-EX-1.1-09"></a>
**MISOL 9**

Quyidagi murakkab mulohazalarning bajariluvchan yoki bajarilmaydigan ekanligini aniqlang: $$(p \lor \neg q) \land (q \lor \neg r) \land (r \lor \neg p),$$ $$(p \lor q \lor r) \land (\neg p \lor \neg q \lor \neg r),$$ va $$(p \lor \neg q) \land (q \lor \neg r) \land (r \lor \neg p)
\land (p \lor q \lor r) \land (\neg p \lor \neg q \lor \neg r).$$

*Yechilishi:* Ushbu masalani yechish uchun rostlik jadvalidan foydalanish o’rniga, biz rostlik qiymatlari ustida mulohaza yuritamiz. E’tibor bering, $(p \vee \neg q) \wedge (q \vee \neg r) \wedge (r \vee \neg p)$ ifodasi uchala $p, q$ va $r$ o’zgaruvchilari bir xil rostlik qiymatiga ega bo’lganda rost bo’ladi (1.1-bo’limning 42-mashqiga qarang). Demak, u bajariluvchan (satisfiable), chunki $p, q$ va $r$ uchun uni rost qiladigan kamida bitta rostlik qiymatlari taqsimoti mavjud. Xuddi shunday, $(p \vee q \vee r) \wedge (\neg p \vee \neg q \vee \neg r)$ ifodasi $p, q$ va $r$ larning kamida bittasi rost va kamida bittasi yolg’on bo’lganda rost bo’lishiga e’tibor bering (1.1-bo’limning 43-mashqiga qarang). Demak, $(p \vee q \vee r) \wedge (\neg p \vee \neg q \vee \neg r)$ bajariluvchan, chunki uni rost qiladigan kamida bitta rostlik qiymatlari taqsimoti mavjud.

Nihoyat, $(p \vee \neg q) \wedge (q \vee \neg r) \wedge (r \vee \neg p) \wedge (p \vee q \vee r) \wedge (\neg p \vee \neg q \vee \neg r)$ ifodasi rost bo’lishi uchun, $(p \vee \neg q) \wedge (q \vee \neg r) \wedge (r \vee \neg p)$ ham, $(p \vee q \vee r) \wedge (\neg p \vee \neg q \vee \neg r)$ ham rost bo’lishi shart. Birinchisi rost bo’lishi uchun, uchala o’zgaruvchi bir xil rostlik qiymatiga ega bo’lishi kerak, ikkinchisi rost bo’lishi uchun esa, uchala o’zgaruvchining kamida bittasi rost va kamida bittasi yolg’on bo’lishi lozim. Biroq, bu shartlar ziddiyatlidir. Ushbu kuzatishlardan xulosa qilishimiz mumkinki, $p, q$ va $r$ ga berilgan hech qanday rostlik qiymatlari taqsimoti $(p \vee \neg q) \wedge (q \vee \neg r) \wedge (r \vee \neg p) \wedge (p \vee q \vee r) \wedge (\neg p \vee \neg q \vee \neg r)$ ifodasini rost qila olmaydi. Demak, u bajarilmaydigan (unsatisfiable) ifodadir. ∎

---

### 1.1.6 Bajariluvchanlikning tatbiqlari <a id="M02-L-1.1.6"></a>

Robototexnika, dasturiy ta’minotni sinash, sun’iy intellektni rejalashtirish, kompyuter yordamida loyihalash (CAD), mashina ko’rish, integral mikrosxemalarni loyihalash, jadvallashtirish, kompyuter tarmoqlari va genetika kabi turli sohalardagi ko’plab muammolar mulohazaviy bajariluvchanlik nuqtai nazaridan modellashtirilishi mumkin. Garchi aksariyat tatbiqlar juda murakkab va ushbu kitob doirasidan tashqarida bo’lsa-da, biz ikkita jumboqni bajariluvchanlik masalalari sifatida qanday modellashtirish mumkinligini ko’rsatib beramiz.

<a id="M02-L-EX-1.1-10"></a>
**MISOL 10**

**$n$-Ferz masalasi.** $n$-ferzlar masalasi $n \times n$ o‘lchamli shaxmat taxtasiga $n$ ta ferzni shunday joylashtirishni talab qiladi-ki, biror ferz boshqasiga hujum qila olmasin. Bu shuni anglatadiki, hech qaysi ikki ferz bir xil qatorda, bir xil ustunda yoki bir xil diagonalda joylashmasligi kerak. Sakkiz ferz masalasining bir yechimi 1.1.1-rasmda ko‘rsatilgan. (Sakkiz ferz masalasi 1848-yilda Max Bezzel tomonidan taklif etilgan va 1850-yilda Franz Nauck tomonidan to‘liq yechilgan. Biz 11.4-bo‘limda yana $n$-ferzlar masalasiga qaytamiz.)

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M02-L-FIG-1.1.1"></a>
*Rasm 1.1.1: Sakkiz ferz masalasining bir yechimi (<span class="math inline"><em>p</em>(<em>i</em>,<em>j</em>)</span>: <span class="math inline"><em>i</em></span>-qator, <span class="math inline"><em>j</em></span>-ustun).*
</p>
</figure>

$n$-ferzlar masalasini bajariluvchanlik masalasi sifatida modellashtirish uchun biz $n^2$ ta o‘zgaruvchi kiritamiz: $p(i,j)$, bu yerda $i = 1,2,\dots,n$ va $j = 1,2,\dots,n$. Shaxmat taxtasidagi ferzlar joylashuvining ma’lum bir holati uchun $p(i,j)$ rost bo‘ladi, agar $i$-qator va $j$-ustundagi katakda ferz joylashgan bo‘lsa; aks holda u yolg‘on bo‘ladi.

E’tibor bering, $(i,j)$ va $(i',j')$ kataklar bir xil diagonalda joylashgan bo‘ladi, agar $i + j = i' + j'$ yoki $i - j = i' - j'$ tengliklardan biri bajarilsa. 1.1.1-rasmda ko‘rsatilgan shaxmat taxtasida $p(6,2)$ va $p(2,1)$ rost, $p(3,4)$ va $p(5,4)$ esa yolg‘ondir.

Hech qaysi ikki ferz bir xil qatorda bo‘lmasligi uchun har bir qatorda aynan bitta ferz bo‘lishi kerak. Har bir qatorda aynan bitta ferz borligini ko‘rsatish uchun, har bir qatorda kamida bitta ferz borligini va har bir qatorda ko‘pi bilan bitta ferz borligini tekshiramiz. Avvalo, $$\bigvee_{j=1}^{n} p(i,j)$$ ifodasi $i$-qatorida kamida bitta ferz borligini bildiradi. Shunda $$Q_1 = \bigwedge_{i=1}^{n} \bigvee_{j=1}^{n} p(i,j)$$ ifodasi har bir qatorda kamida bitta ferz borligini bildiradi.

Har bir qatorda ko‘pi bilan bitta ferz bo‘lishi uchun, $1 \le j < k \le n$ bo‘lgan $j$ va $k$ butun sonlar uchun $p(i,j)$ va $p(i,k)$ ikkalasi bir vaqtda rost bo‘lmasligi kerak. E’tibor bering, $\neg p(i,j) \lor \neg p(i,k)$ ifodasi kamida bittasi yolg‘on ekanligini bildiradi, ya’ni $p(i,j)$ va $p(i,k)$ dan kamida bittasi yolg‘on. Shunday qilib, har bir qatorda ko‘pi bilan bitta ferz borligini ifodalash uchun quyidagini yozamiz: $$Q_2 = 
\bigwedge_{i=1}^{n}
\bigwedge_{j=1}^{n-1}
\bigwedge_{k=j+1}^{n}
\bigl(\neg p(i,j) \lor \neg p(i,k)\bigr).$$

Hech bir ustunda ikkita ferz bo‘lmasligini ifodalash uchun quyidagini yozamiz: $$Q_3 =
\bigwedge_{j=1}^{n}
\bigwedge_{i=1}^{n-1}
\bigwedge_{k=i+1}^{n}
\bigl(\neg p(i,j) \lor \neg p(k,j)\bigr).$$

(Bu shart, har bir qatorda aynan bitta ferz borligi haqidagi oldingi shart bilan birga, har bir ustunda ham aynan bitta ferz borligini anglatadi.)

Hech bir diagonalda ikkita ferz bo‘lmasligini ifodalash uchun quyidagini yozamiz: $$Q_4 =
\bigwedge_{i=2}^{n}
\bigwedge_{j=1}^{n-1}
\bigwedge_{k=1}^{\min(i-1,n-j)}
\bigl(\neg p(i,j) \lor \neg p(i-k,j+k)\bigr)$$ va $$Q_5 =
\bigwedge_{i=1}^{n-1}
\bigwedge_{j=1}^{n-1}
\bigwedge_{k=1}^{\min(n-i,n-j)}
\bigl(\neg p(i,j) \lor \neg p(i+k,j+k)\bigr).$$

$Q_4$ va $Q_5$ dagi eng ichki kon’yunksiya har bir $(i,j)$ juftligi uchun shu katakdan boshlanib, diagonal bo‘ylab o‘ng tomonga davom etadigan kataklarni qamrab oladi. Ushbu eng ichki kon’yunksiyalardagi yuqori chegaralar har bir diagonalning taxtadagi oxirgi katagini aniqlaydi.

Bularning barchasini birlashtirib, $n$-ferzlar masalasining yechimlari $p(i,j)$ o‘zgaruvchilarga berilgan rostlik qiymatlari to‘plami orqali aniqlanishini ko‘ramiz, bu yerda $i = 1,2,\dots,n$ va $j = 1,2,\dots,n$, va ular quyidagi ifodani rost qiladi: $$Q = Q_1 \land Q_2 \land Q_3 \land Q_4 \land Q_5.$$

Ushbu va boshqa yondashuvlar yordamida $n \le 27$ uchun shaxmat taxtasiga $n$ ta ferzni bir-biriga hujum qilmaydigan tarzda joylashtirish usullari soni hisoblab chiqilgan. Masalan, $n=8$ bo‘lganda 92 ta yechim mavjud, $n=16$ bo‘lganda esa bu son 14 772 512 taga yetadi. (Batafsil ma’lumot uchun 2.4-bo‘limda muhokama qilingan OEISga qarang.) ∎

<a id="M02-L-EX-1.1-11"></a>
**MISOL 11**

**Sudoku.** Sudoku boshqotirmalari 9 $\times$ 9 o‘lchamli jadval asosida tuziladi; bu jadval 3 $\times$ 3 o‘lchamli to‘qqizta kichik kvadratga (bloklarga) bo‘lingan (1.1.2-rasmga qarang). Har bir boshqotirmada 81 ta katakning ba’zilariga (ular *berilganlar* deb ataladi) 1, 2, $\dots$, 9 sonlaridan biri yoziladi, qolgan kataklar esa bo‘sh qoladi. Masala shunday yechiladi-ki, har bir bo‘sh katakka son yoziladi va natijada har bir qator, har bir ustun hamda 3 $\times$ 3 o‘lchamli to‘qqizta blokning har birida 1 dan 9 gacha bo‘lgan barcha sonlar aynan bir martadan qatnashadi.

E’tibor bering, faqat 9 $\times$ 9 jadval bilan cheklanib qolmasdan, Sudoku boshqotirmalari istalgan musbat butun $n$ uchun $n^2 \times n^2$ o‘lchamli jadval asosida ham tuzilishi mumkin; bunda jadval $n^2$ ta $n \times n$ o‘lchamli kichik bloklardan iborat bo‘ladi.

Sudoku mashhurligi 1980-yillarga borib taqaladi, u ilk bor Yaponiyada ommalashgan. Sudoku butun dunyoga tarqalishi uchun qariyb 20 yil kerak bo‘ldi, ammo 2005-yilga kelib u global miqyosda ommaviy boshqotirma tusini oldi. “Sudoku” nomi yaponcha *suuji wa dokushin ni kagiru* iborasining qisqartmasi bo‘lib, “raqamlar yakka qolishi kerak” degan ma’noni anglatadi. Zamonaviy Sudoku o‘yini ehtimol 1970-yillarning oxirida amerikalik boshqotirma yaratuvchisi tomonidan ishlab chiqilgan. Biroq Sudoku g‘oyasining ildizlari undan ham oldinroqqa borib taqaladi; 1890-yillarda fransuz gazetalarida chop etilgan boshqotirmalar zamonaviy Sudoku’ga o‘xshash bo‘lgan, ammo aynan bir xil emas edi.

---

Ko‘ngilochar maqsadlarda tuzilgan Sudoku boshqotirmalari yana ikkita muhim xususiyatga ega. Birinchidan, ularning aynan bitta yechimi mavjud bo‘ladi. Ikkinchidan, ularni faqat mantiqiy mulohaza yuritish orqali yechish mumkin, ya’ni kataklarga sonlarning barcha mumkin bo‘lgan joylashuvlarini tekshirib chiqish talab etilmaydi. Sudoku boshqotirmasi yechilayotganida, bo‘sh kataklarga sonlar oldindan ma’lum bo‘lgan qiymatlar asosida bosqichma-bosqich aniqlanadi.

Masalan, 1.1.2-rasmdagi jadvalda 4 soni ikkinchi qatorda aynan bitta katakda joylashishi kerak. U yettita bo‘sh katakning qaysi birida bo‘lishini qanday aniqlaymiz? Avvalo, 4 soni ushbu qatorning birinchi uchta katagida ham, oxirgi uchta katagida ham bo‘la olmaydi, chunki u bu kataklar joylashgan 3 $\times$ 3 bloklarning har birida allaqachon mavjud. Shuningdek, 4 soni ushbu qatorning beshinchi katagida ham bo‘la olmaydi, chunki u to‘rtinchi qatordagi beshinchi ustunda allaqachon bor. Demak, 4 soni ikkinchi qatorning oltinchi katagida joylashishi kerak.

<figure>
<p>
<a id="M02-L-FIG-1.1.2"></a>
*Rasm 1.1.2: 9 <span class="math inline">×</span> 9 o‘lchamli Sudoku boshqotirmasi.*
</p>
</figure>

Mantiq va matematika asosida Sudoku boshqotirmalarini yechish uchun ko‘plab strategiyalar ishlab chiqilgan (masalan, \[Da10\] ga qarang). Bu yerda biz Sudoku boshqotirmalarini kompyuter yordamida yechishning usullaridan birini muhokama qilamiz; bu usul boshqotirmani mulohazaviy bajariluvchanlik masalasi sifatida modellashtirishga asoslanadi. Biz tasvirlaydigan model yordamida aniq Sudoku boshqotirmalarini bajariluvchanlik masalalarini yechish uchun yaratilgan dasturiy ta’minot orqali yechish mumkin. Hozirgi vaqtda Sudoku boshqotirmalarini shu usul bilan 10 millisekunddan kam vaqt ichida yechish mumkin. Shuni ham ta’kidlash kerakki, kompyuter yordamida Sudoku boshqotirmalarini yechishning boshqa ko‘plab usullari ham mavjud.

Sudoku boshqotirmasini kodlash uchun $p(i,j,n)$ belgilanadi; bu mulohaza $i$-qator va $j$-ustundagi katakka $n$ soni yozilgan bo‘lsa rost bo‘ladi. Bu yerda $i$, $j$ va $n$ 1 dan 9 gacha qiymatlarni qabul qiladi. Shuning uchun jami $9 \times 9 \times 9 = 729$ ta shunday mulohaza mavjud. Masalan, 1.1.2-rasmdagi boshqotirmada 6 soni beshinchi qatorning birinchi ustunida berilgan. Demak, $p(5,1,6)$ rost, ammo $j = 2,3,\dots,9$ uchun $p(5,j,6)$ yolg‘ondir.

Ma’lum bir Sudoku boshqotirmasi berilganda, avvalo barcha berilgan qiymatlar kodlanadi. So‘ngra quyidagi shartlarni ifodalovchi murakkab mulohazalar tuziladi: har bir qator har bir sonni o‘z ichiga oladi; har bir ustun har bir sonni o‘z ichiga oladi; har bir $3 \times 3$ blok har bir sonni o‘z ichiga oladi; va har bir katakda ko‘pi bilan bitta son bo‘ladi. O‘quvchi tekshirishi mumkinki, Sudoku boshqotirmasi $i$, $j$ va $n$ 1 dan 9 gacha bo‘lgan 729 ta $p(i,j,n)$ mulohazalariga shunday rostlik qiymatlari berilganda yechiladi-ki, yuqoridagi barcha murakkab mulohazalarning kon’yunksiyasi rost bo‘ladi. Ushbu shartlarni keltirgandan so‘ng, har bir qator 1 dan 9 gacha bo‘lgan barcha sonlarni o‘z ichiga olishini ifodalovchi mulohaza qanday tuzishni ko‘rsatamiz. Qolgan shartlarni — ya’ni har bir ustun har bir sonni o‘z ichiga olishi va har bir $3 \times 3$ blok har bir sonni o‘z ichiga olishini — o‘quvchiga mashq sifatida qoldiramiz.

- Berilgan qiymatga ega bo‘lgan har bir katak uchun, agar $i$-qator va $j$-ustundagi katakda $n$ soni berilgan bo‘lsa, $p(i,j,n)$ ni rost deb olamiz.

- Har bir qator har bir sonni o‘z ichiga olishini quyidagicha ifodalaymiz: $$\bigwedge_{i=1}^{9}
  \bigwedge_{n=1}^{9}
  \bigvee_{j=1}^{9}
  p(i,j,n).$$

- Har bir ustun har bir sonni o‘z ichiga olishini quyidagicha ifodalaymiz: $$\bigwedge_{j=1}^{9}
  \bigwedge_{n=1}^{9}
  \bigvee_{i=1}^{9}
  p(i,j,n).$$

- To‘qqizta $3 \times 3$ blokning har biri har bir sonni o‘z ichiga olishini quyidagicha ifodalaymiz: $$\bigwedge_{r=0}^{2}
  \bigwedge_{s=0}^{2}
  \bigwedge_{n=1}^{9}
  \bigvee_{i=1}^{3}
  \bigvee_{j=1}^{3}
  p(3r+i,\,3s+j,\,n).$$ (Bu yerda ichki indekslarni shunday tanlash kerakki, har bir $3 \times 3$ blokdagi barcha 9 ta katak tekshirilsin.)

- Hech bir katakda bittadan ortiq son bo‘lmasligini ifodalash uchun, $n \ne n'$ bo‘lgan barcha $n, n', i, j$ qiymatlar uchun quyidagini yozamiz: $$\bigwedge_{i=1}^{9}
  \bigwedge_{j=1}^{9}
  \bigwedge_{n=1}^{9}
  \bigwedge_{\substack{n'=1 \\ n' \ne n}}^{9}
  \bigl(p(i,j,n) \to \neg p(i,j,n')\bigr).$$

Endi har bir qator har bir sonni o‘z ichiga olishini ifodalovchi mulohaza qanday tuzishni tushuntiramiz.

Avvalo, $i$-qator $n$ sonini o‘z ichiga olishini ifodalash uchun $$\bigvee_{j=1}^{9} p(i,j,n)$$ dizyunksiyasini tuzamiz.

$i$-qator barcha 9 ta sonni o‘z ichiga olishini ifodalash uchun, $n$ ning 1 dan 9 gacha bo‘lgan barcha qiymatlari bo‘yicha ushbu dizyunksiyalarning kon’yunksiyasini olamiz: $$\bigwedge_{n=1}^{9} \bigvee_{j=1}^{9} p(i,j,n).$$

Nihoyat, har bir qator barcha sonlarni o‘z ichiga olishini ifodalash uchun, yuqoridagi ifodaning barcha 9 ta qator bo‘yicha kon’yunksiyasini olamiz: $$\bigwedge_{i=1}^{9}
\bigwedge_{n=1}^{9}
\bigvee_{j=1}^{9}
p(i,j,n).$$

(71- va 72-mashqlarda har bir ustun barcha sonlarni o‘z ichiga olishini hamda har bir $3 \times 3$ blok barcha sonlarni o‘z ichiga olishini ifodalovchi mulohazalar tushuntirilishi so‘raladi.)

Ma’lum bir Sudoku boshqotirmasi berilganda, uni yechish uchun biz 729 ta $p(i,j,n)$ o‘zgaruvchiga shunday rostlik qiymatlari to‘plamini topishimiz kerakki, yuqorida keltirilgan barcha mulohazalarning kon’yunksiyasi rost bo‘lsin.

### 1.1.7 Bajariluvchanlik masalalarini yechish <a id="M02-L-1.1.7"></a>

Rostlik jadvali murakkab mulohaza bajariluvchan yoki yo‘qligini aniqlash uchun ishlatilishi mumkin; ya’ni, uning inkori tavtologiya ekanligini tekshirish orqali ham shuni aniqlash mumkin (qarang 64-mashq). O‘zgaruvchilar soni kam bo‘lgan murakkab mulohazalar uchun buni qo‘lda bajarish mumkin, ammo o‘zgaruvchilar soni ortgan sari bu usul amaliy emas bo‘lib qoladi. Masalan, 20 ta o‘zgaruvchili murakkab mulohaza uchun rostlik jadvalida $2^{20} = 1\,048\,576$ ta satr mavjud bo‘ladi. Shunday ekan, 20 ta o‘zgaruvchili murakkab mulohaza bajariluvchan yoki yo‘qligini shu usulda aniqlash uchun kompyuter zarur bo‘ladi.

Ko‘plab amaliy masalalar modellashtirilganda, yuzlab, minglab yoki millionlab o‘zgaruvchilarga ega murakkab mulohazalarning bajariluvchanligiga doir savollar paydo bo‘ladi. Masalan, agar 1000 ta o‘zgaruvchi mavjud bo‘lsa, $2^{1000}$ (300 dan ortiq o‘nlik raqamga ega son) ta mumkin bo‘lgan rostlik qiymatlari kombinatsiyasini tekshirishni hatto trillionlab yillar davomida ham kompyuter bajarolmaydi. Hozircha kompyuter uchun juda ko‘p o‘zgaruvchili ixtiyoriy murakkab mulohazaning bajariluvchan yoki yo‘qligini maqbul vaqt ichida aniqlash imkonini beradigan umumiy algoritm ma’lum emas.

Shunga qaramay, amaliy masalalarda uchraydigan ayrim turdagi murakkab mulohazalar uchun bajariluvchanlik masalasini yechish usullari ishlab chiqilgan. Masalan, Sudoku boshqotirmalarini yechish shular jumlasidandir. Bajariluvchanlik masalalarini amaliy maqsadlarda yechishga mo‘ljallangan ko‘plab kompyuter dasturlari ishlab chiqilgan. 3-bobda algoritmlar mavzusini muhokama qilganimizda bu masalaga yana qaytamiz. Xususan, algoritmlar murakkabligini o‘rganishda mulohazaviy bajariluvchanlik masalasining muhim o‘rni borligini ko‘rsatamiz.

**HENRY MAURICE SHEFFER (1883–1964)** Henry Maurice Sheffer G‘arbiy Ukrainada yahudiy oilasida tug‘ilgan va 1892-yilda ota-onasi hamda olti nafar opa-ukalari bilan Qo‘shma Shtatlarga ko‘chib o‘tgan. U Garvard universitetiga kirishdan oldin Boston Latin School’da tahsil olgan. Garvardda 1905-yilda bakalavr darajasini, 1907-yilda magistr darajasini va 1908-yilda falsafa bo‘yicha Ph.D. darajasini olgan. Garvardda postdoktorant lavozimida ishlagach, u Yevropaga ilmiy safarga jo‘naydi. Qo‘shma Shtatlarga qaytgach, u akademik ko‘chmanchiga aylanadi va Vashington universiteti, Kornell universiteti, Minnesota universiteti, Missuri universiteti hamda Nyu-Yorkdagi City College’da bir yildan ishlaydi. 1916-yilda u Garvardga qaytib, falsafa fakultetida ishlay boshlaydi va 1952-yilda nafaqaga chiqquniga qadar shu yerda qoladi.

Sheffer 1913-yilda hozir “Sheffer chizig‘i” (Sheffer stroke) nomi bilan mashhur bo‘lgan mantiqiy amallarni kiritgan; bu belgi 1925-yilda Whitehead va Russellning *Principia Mathematica* asarining nashrida qo‘llanilgach keng tanilgan. Shu nashrda Russell Sheffer *Principia* ni soddalashtirish uchun kuchli usulni ixtiro qilganini yozadi. Ushbu izoh tufayli Sheffer mantiqchilar uchun biroz sirli shaxs bo‘lib qolgan, chunki u faoliyati davomida kam narsa nashr qilgan va bu usul tafsilotlarini faqat mimeografiya qilingan ma’ruzalar hamda qisqa tezis shaklida bayon etgan.

Sheffer matematik mantiq bo‘yicha fidoyi o‘qituvchi bo‘lgan. U kichik guruhlarda dars berishni yoqtirgan va auditorlarni ma’qul ko‘rmagan. Sinfida notanish odamlar paydo bo‘lsa, u hatto Garvardga tashrif buyurgan hamkasblari yoki nufuzli mehmonlar bo‘lsa ham, ularni chiqarib yuborgan. Sheffer bo‘yi past (taxminan 150 sm atrofida) bo‘lgan, kuchli iroda va serg‘ayratligi bilan ajralib turgan, biroq asabiy va tez jahli chiqadigan inson sifatida ham tanilgan. Keng hurmat qilingan bo‘lsa-da, u ancha yolg‘iz hayot kechirgan. Nafaqaga chiqqanida aytgan hazili bilan mashhur: “Qari professorlar o‘lmaydi, ular shunchaki emeritus bo‘lishadi.” Sheffer, shuningdek, “Bul algebra” (ushbu matnning 12-bobiga qarang) atamasini kiritgan shaxs sifatida ham e’tirof etiladi. U qisqa muddat turmush qurgan va hayotining katta qismini mehmonxonadagi kichik xonalarda, mantiqqa oid kitoblari va g‘oyalari yozilgan ko‘plab qog‘oz parchalari bilan yashagan. Afsuski, hayotining so‘nggi yigirma yilida u og‘ir depressiyadan aziyat chekkan.

## Mashqlar (1.1-§) <a id="M02-L-MSQ-1.1"></a>

1.  Rostlik jadvallari yordamida quyidagi ekvivalentliklarni tekshiring.

    1.  $p \land \mathrm{T} \equiv p$

    2.  $p \lor \mathrm{F} \equiv p$

    3.  $p \land \mathrm{F} \equiv \mathrm{F}$

    4.  $p \lor \mathrm{T} \equiv \mathrm{T}$

    5.  $p \lor p \equiv p$

    6.  $p \land p \equiv p$

2.  $\neg(\neg p)$ va $p$ mantiqan ekvivalent ekanligini ko‘rsating.

3.  Rostlik jadvallari yordamida kommutativ qonunlarni tekshiring:

    1.  $p \lor q \equiv q \lor p$

    2.  $p \land q \equiv q \land p$

4.  Rostlik jadvallari yordamida assotsiativ qonunlarni tekshiring:

    1.  $(p \lor q) \lor r \equiv p \lor (q \lor r)$

    2.  $(p \land q) \land r \equiv p \land (q \land r)$

5.  Rostlik jadvali yordamida distributiv qonunni tekshiring: $$p \land (q \lor r) \equiv (p \land q) \lor (p \land r).$$

6.  Rostlik jadvali yordamida birinchi De Morgan qonunini tekshiring: $$\neg(p \land q) \equiv \neg p \lor \neg q.$$

7.  De Morgan qonunlaridan foydalanib, quyidagi mulohazalarning inkorini toping:

    1.  Jan boy va baxtli.

    2.  Carlos ertaga velosiped minadi yoki yuguradi.

    3.  Mei piyoda yuradi yoki avtobusda darsga boradi.

    4.  Ibrahim aqlli va mehnatkash.

8.  De Morgan qonunlaridan foydalanib, quyidagi mulohazalarning inkorini toping:

    1.  Kwame sanoatda ish topadi yoki magistraturaga kiradi.

    2.  Yoshiko Java va analizni biladi.

    3.  James yosh va kuchli.

    4.  Rita Oregon yoki Washington shtatiga ko‘chadi.

9.  Quyidagi murakkab mulohazalar uchun shartli–dizyunksiya ekvivalentligidan foydalanib (3-misol), implikatsiyasiz ekvivalent mulohaza toping:

    1.  $p \to \neg q$

    2.  $(p \to q) \to r$

    3.  $(\neg q \to p) \to (p \to \neg q)$

10. Quyidagi murakkab mulohazalar uchun shartli–dizyunksiya ekvivalentligidan foydalanib (3-misol), implikatsiyasiz ekvivalent mulohaza toping:

    1.  $\neg p \to \neg q$

    2.  $(p \lor q) \to r$

    3.  $(p \to \neg q) \to (\neg p \to q)$

11. Quyidagi har bir shartli mulohaza tavtologiya ekanligini rostlik jadvali yordamida ko‘rsating:

    1.  $(p \land q) \to p$

    2.  $p \to (p \lor q)$

    3.  $\neg p \to (p \to q)$

    4.  $(p \land q) \to (p \to q)$

    5.  $\neg(p \to q) \to p$

    6.  $\neg(p \to q) \to \neg q$

12. Quyidagi har bir shartli mulohaza tavtologiya ekanligini rostlik jadvali yordamida ko‘rsating:

    1.  $[\neg p \land (p \lor q)] \to q$

    2.  $[(p \to q) \land (q \to r)] \to (p \to r)$

    3.  $[p \land (p \to q)] \to q$

    4.  $[(p \lor q) \land (p \to r) \land (q \to r)] \to r$

13. 11-mashqdagi har bir shartli mulohaza tavtologiya ekanligini shartli mulohaza yolg‘on bo‘lishi uchun uning gipotezasi rost va xulosasi yolg‘on bo‘lishi kerakligi faktidan foydalanib ko‘rsating. (Rostlik jadvalidan foydalanmang.)

14. 12-mashqdagi har bir shartli mulohaza tavtologiya ekanligini yuqoridagi fakt yordamida ko‘rsating. (Rostlik jadvalidan foydalanmang.)

15. 11-mashqdagi har bir shartli mulohaza tavtologiya ekanligini 8-misoldagidek mantiqiy ekvivalentliklar zanjiridan foydalanib ko‘rsating. (Rostlik jadvalidan foydalanmang.)

16. 12-mashqdagi har bir shartli mulohaza tavtologiya ekanligini 8-misoldagidek mantiqiy ekvivalentliklar zanjiridan foydalanib ko‘rsating. (Rostlik jadvalidan foydalanmang.)

17. Rostlik jadvallari yordamida yutilish (absorption) qonunlarini tekshiring:

    1.  $p \lor (p \land q) \equiv p$

    2.  $p \land (p \lor q) \equiv p$

18. $\neg(p \land (p \to q)) \to \neg q$ tavtologiya ekanligini aniqlang.

19. $\neg(p \land (p \to q)) \to p$ tavtologiya ekanligini aniqlang.

20. *20–35-mashqlarda mulohazalarning mantiqan ekvivalent (yoki ekvivalent emas) ekanligini yoki tavtologiya ekanligini ko‘rsating. Buning uchun rostlik jadvallari yoki ekvivalentliklar zanjiridan foydalaning.*

21. $p \leftrightarrow q$ va $(p \land q) \lor (\neg p \land \neg q)$ mantiqan ekvivalent ekanligini ko‘rsating.

22. $\neg(p \leftrightarrow q)$ va $p \leftrightarrow \neg q$ mantiqan ekvivalent ekanligini ko‘rsating.

23. $p \leftrightarrow q$ va $\neg p \leftrightarrow \neg q$ mantiqan ekvivalent ekanligini ko‘rsating.

24. $(p \leftrightarrow q)$ va $p \to q$ mantiqan ekvivalent emasligini ko‘rsating.

25. $(p \to q)$ va $\neg p \lor q$ mantiqan ekvivalent ekanligini ko‘rsating.

26. $(p \to q) \land (q \to r)$ va $p \to r$ mantiqan ekvivalent emasligini ko‘rsating.

27. $(p \to r) \land (q \to r)$ va $(p \lor q) \to r$ mantiqan ekvivalent ekanligini ko‘rsating.

28. $(p \to q) \lor (p \to r)$ va $p \to (q \lor r)$ mantiqan ekvivalent ekanligini ko‘rsating.

29. $(p \to r) \lor (q \to r)$ va $(p \land q) \to r$ mantiqan ekvivalent ekanligini ko‘rsating.

30. $\neg p \to (q \to r)$ va $q \to (p \lor r)$ mantiqan ekvivalent ekanligini ko‘rsating.

31. $p \leftrightarrow q$ va $(p \to q) \land (q \to p)$ mantiqan ekvivalent ekanligini ko‘rsating.

32. $\neg(p \oplus q)$ va $p \leftrightarrow q$ mantiqan ekvivalent ekanligini ko‘rsating.

33. $[(p \to q) \land (q \to r)] \to (p \to r)$ tavtologiya ekanligini ko‘rsating.

34. $(p \lor q) \land (\neg p \lor r) \to (q \lor r)$ tavtologiya ekanligini ko‘rsating.

35. $(p \to q) \to r$ va $p \to (q \to r)$ mantiqan ekvivalent emasligini ko‘rsating.

36. $(p \land q) \to r$ va $(p \to r) \land (q \to r)$ mantiqan ekvivalent emasligini ko‘rsating.

[^1]: **AUGUSTUS DE MORGAN (1806–1871)** Augustus De Morgan Hindistonda tug‘ilgan, uning otasi Hindiston armiyasida polkovnik bo‘lgan. De Morgan 7 oyligida oilasi Angliyaga ko‘chib o‘tgan. U xususiy maktablarda tahsil olgan va o‘smirlik davridayoq matematikaga kuchli qiziqish bildirgan. De Morgan Trinity College, Cambridge’da o‘qigan va 1827-yilda tamomlagan. U avval tibbiyot yoki huquqni tanlashni o‘ylagan bo‘lsa-da, keyinchalik matematika sohasini tanlagan. 1828-yilda London Universitet kollejida lavozim olgan, biroq kollej bir hamkasbini sababsiz ishdan bo‘shatgach, u ham iste’foga chiqqan. Keyinchalik, 1836-yilda o‘z lavozimiga qaytgan va 1866-yilgacha faoliyat yuritgan.

    De Morgan usullar emas, balki tamoyillarga urg‘u beruvchi mashhur ustoz bo‘lgan. Uning talabalari orasida ko‘plab mashhur matematiklar, jumladan, Charlz Babbagening hisoblash mashinalari ustidagi ishlarida hamkorlik qilgan Augusta Ada, Lovelace grafinyasi ham bor edi (Augusta Ada haqida biografik izohlar 32-betda keltirilgan). (De Morgan grafinyani haddan tashqari ko‘p matematika o‘rganishdan ogohlantirgan, chunki bu uning farzand ko‘rish qobiliyatiga salbiy ta’sir qilishi mumkin deb hisoblagan.)

    De Morgan nihoyatda sermahsul muallif bo‘lgan, 15 dan ortiq davriy nashrlarda 1000 dan ziyod maqola chop etgan. Shuningdek, u mantiq, ehtimollar nazariyasi, analiz va algebra bo‘yicha darsliklar yozgan. 1838-yilda u *matematik induksiya* deb ataladigan muhim isbot usulining (ushbu matnning 5.1-bo‘limida muhokama qilinadi) ehtimol birinchi aniq izohini taqdim etgan va bu atamani o‘zi kiritgan. 1840-yillarda De Morgan simvolik mantiqni rivojlantirishga asos solgan. U mulohazaviy ekvivalentliklarni isbotlashda qo‘llaniladigan belgilashlarni joriy etgan, jumladan, uning nomi bilan atalgan qonunlar ham shular jumlasidandir. 1842-yilda u limit tushunchasining birinchi aniq ta’rifini bergan va cheksiz qatorlar yaqinlashuvini tekshirish uchun yangi usullar ishlab chiqqan. Shuningdek, u matematika tarixi bilan qiziqqan va Nyuton hamda Halley haqida biografiyalar yozgan.

    1837-yilda De Morgan Sophia Frendga uylangan; u 1882-yilda De Morgan haqida biografiya yozgan. De Morganning ilmiy izlanishlari, yozuvlari va pedagogik faoliyati uning oilaviy va ijtimoiy hayotiga kam vaqt qoldirgan. Shunga qaramay, u mehribonligi, hazilkashligi va keng qamrovli bilimlari bilan tanilgan.

[^2]: **AUGUSTA ADA, LOVELACE GRAFINYASI (1815–1852)** Augusta Ada mashhur va bahsli shoir Lord Bayron hamda Lady Bayron (Annabella Milbanke) nikohidan tug‘ilgan yagona farzand edi. Ada bir oylik bo‘lganida, Lord Bayronning o‘z o‘gay singlisi bilan bog‘liq mojaroli munosabati sababli ota-onasi ajrashgan. Lord Bayronning obro‘si shubhali bo‘lib, uni sevgan ayollardan biri uni “aqldan ozgan, yomon va tanishishga xavfli” deb ta’riflagan. Lady Bayron o‘zining intellekti va matematikaga bo‘lgan qiziqishi bilan tanilgan; uni hatto Lord Bayron “Parallelogrammalar ferzsi” deb atagan.

    Augusta Ada onasi tomonidan tarbiyalangan bo‘lib, u qizining musiqiy va matematik qobiliyatlarini rivojlantirishga alohida e’tibor qaratgan, chunki Lady Bayron she’riy moyilliklarni xavfli deb hisoblagan. O‘sha davrda ayollarga universitetda o‘qish yoki ilmiy jamiyatlarga a’zo bo‘lish taqiqlangan edi. Shunga qaramay, Augusta mustaqil ravishda matematika bilan shug‘ullangan va matematiklar, jumladan William Frend bilan ishlagan. U yana bir ayol matematik Mary Somerville tomonidan ham qo‘llab-quvvatlangan. 1834-yilda Mary Somerville uyushtirgan kechki ovqatda u Charlz Babbagening hisoblash mashinasi — Analitik Dvigatel haqidagi g‘oyalari bilan tanishgan.

    1838-yilda Augusta Ada Lord Kingga turmushga chiqdi; keyinchalik u Lovelace grafi unvonini oldi. Ularning uch nafar farzandi bo‘lgan. Turmush qurganidan keyin ham Augusta Ada matematika bilan shug‘ullanishni davom ettirdi. Charlz Babbage Analitik Dvigatel ustida ishlashni davom ettirdi va Yevropada bu haqda ma’ruzalar o‘qidi. 1842-yilda Babbage Augusta Adadan uning ixtirosi haqida fransuz tilida yozilgan maqolani tarjima qilishni so‘radi. Babbage tarjimani ko‘rib chiqqach, unga o‘z izohlarini qo‘shishni taklif qildi va natijada hosil bo‘lgan ish asl matndan uch barobar uzun bo‘ldi. Analitik Dvigatel haqidagi eng to‘liq tavsif aynan Augusta Adaning izohlarida berilgan. U o‘z izohlarida Analitik Dvigatelni Jakard to‘quv dastgohi bilan taqqoslagan va Babbagening perfokartalarini naqsh yaratish uchun ishlatiladigan kartalarga o‘xshatgan. Bundan tashqari, u mashinaning umumiy maqsadli kompyuter sifatidagi imkoniyatini Babbagening o‘zidan ham aniqroq ko‘ra bilgan. U “dvigatel istalgan darajadagi umumiylik va murakkablikka ega funksiyaning moddiy ifodasidir” deb yozgan. Uning izohlari Analitik Dvigatel asosida kelajakda yuzaga keladigan ko‘plab ishlanmalarni, jumladan kompyuter tomonidan yaratilgan musiqani ham oldindan ko‘rsatib bergan.

    Augusta Ada o‘z maqolalarini A.A.L. bosh harflari bilan nashr etgan, chunki o‘sha davrda ayollarning ilmiy salohiyati erkaklarnikiga teng deb tan olinmas edi. 1845-yildan keyin u va Babbage ot poygalarini bashorat qilish tizimini yaratish ustida ishlagan, ammo bu loyiha muvaffaqiyatsiz tugagan va u hayotining oxirida katta qarz bilan qolgan. Augusta Ada juda yosh — bachadon saratoni sababli vafot etgan.

    1953-yilda Augusta Adaning Analitik Dvigatel haqidagi izohlari yozilganidan 100 yildan ortiq vaqt o‘tgach qayta nashr etildi. 1950-yillarda kompyuterlarning fikrlash qobiliyati haqidagi ishlari va mashinalarning intellektini aniqlash uchun ishlab chiqilgan mashhur Turing testi doirasida Alan Turing Augusta Adaning “Analitik Dvigatel hech narsani o‘zi mustaqil ravishda yaratmaydi. U biz buyurgan narsani bajaradi” degan fikriga javob qaytargan. Turing va Augusta Ada o‘rtasidagi ushbu “muloqot” hanuz bahsli masala bo‘lib qolmoqda. Hisoblash texnikasiga qo‘shgan fundamental hissalari sharafiga, Ada dasturlash tili Lovelace grafinyasi nomi bilan atalgan.
