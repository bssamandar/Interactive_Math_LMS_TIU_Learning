<!-- Generated from 9-mavzu_Funksiyalar_ketma-ketliklar_yigindilar_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. -->

# 9-BOB. Funksiyalar, ketma-ketliklar va yig’indilar <a id="M09-L-CH9"></a>

**9.1 Funksiyalar  
9.2 Ketma-ketliklar va yig’indilar**

**F**unksiya — matematika va informatikaning markaziy tushunchalaridan biri. Ketma-ketliklar, satrlar, algoritmlarning ishlash vaqti va dasturdagi har bir qism-dastur funksiya tilida ifodalanadi. Ushbu mavzuda funksiya, inyeksiya, syuryeksiya, biyeksiya, teskari funksiya va kompozitsiya tushunchalarini, quyi va yuqori butun qism funksiyalarini, so’ngra ketma-ketliklar, rekurrent munosabatlar va yig’indilarni o’rganamiz.

## 9.1-§. Funksiyalar <a id="M09-L-9.1"></a>

### 9.1.1 Kirish <a id="M09-L-9.1.1"></a>

Ko’p hollarda biz bir to’plamning har bir elementiga ikkinchi to’plamning (u birinchisi bilan bir xil bo’lishi ham mumkin) ma’lum bir elementini mos qo’yamiz. Masalan, diskret matematika darsidagi har bir talabaga $\{a, b, c, d, f\}$ to’plamdan biror harfiy baho qo’yilgan deb faraz qilaylik. Va baholar Adams uchun $a$, Chou uchun $c$, Goodfriend uchun $b$, Rodriguez uchun $a$ va Stevens uchun $f$ bo’lsin. Ushbu baholarni mos qo’yish 9.1.1-rasmda tasvirlangan.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M09-L-FIG-9.1.1"></a>
*Rasm 9.1.1: Diskret matematika darsida baholarni taqsimlash.*
</p>
</figure>

Ushbu mos qo’yish funksiyaga misol bo’ladi. Funksiya tushunchasi matematika va kompyuter fanlarida juda muhimdir. Masalan, diskret matematikada funksiyalar ketma-ketliklar va satrlar kabi diskret tuzilmalarni aniqlashda ishlatiladi. Funksiyalar, shuningdek, kompyuter berilgan o’lchamdagi masalalarni qancha vaqtda yechishini ifodalash uchun ham ishlatiladi. Ko’pgina kompyuter dasturlari va qism-dasturlari (subroutines) funksiyalarning qiymatlarini hisoblash uchun mo’ljallangan. O’zi orqali aniqlanadigan rekursiv funksiyalar kompyuter fanlarida keng qo’llaniladi; ular keyingi mavzularda o’rganiladi. Ushbu bo’limda diskret matematikada zarur bo’lgan funksiyalarga oid asosiy tushunchalar ko’rib chiqiladi.

<a id="M09-L-DEF-9.1-01"></a>
> **Ta'rif 1.**
>
> $A$ va $B$ bo’sh bo’lmagan to’plamlar bo’lsin. $A$ to’plamdan $B$ to’plamga $f$ *funksiya* bu $A$ ning har bir elementiga $B$ ning aynan bitta elementini mos qo’yishdir. Biz agar $b$, $f$ funksiya tomonidan $A$ ning $a$ elementiga mos qo’yilgan yagona element bo’lsa, $f(a) = b$ deb yozamiz. Agar $f$ funksiya $A$ dan $B$ ga bo’lsa, biz $f : A \rightarrow B$ deb yozamiz.
>


***Eslatma:*** Funksiyalar ba’zan **akslantirishlar** (mappings) yoki **almashtirishlar** (transformations) deb ham ataladi.

Funksiyalar ko’plab turli usullarda berilishi mumkin. Ba’zida biz, 9.1.1-rasmdagi kabi, mosliklarni aniq qilib ko’rsatamiz. Ko’pincha funksiyani aniqlash uchun $f(x) = x + 1$ kabi formula beramiz. Boshqa paytlarda funksiyani ko’rsatish uchun kompyuter dasturidan foydalanamiz.

$f : A \rightarrow B$ funksiya $A$ dan $B$ ga munosabat orqali ham aniqlanishi mumkin. 8-mavzudan eslang, $A$ dan $B$ ga munosabat shunchaki $A \times B$ ning qism to’plamidir. Har bir $a \in A$ element uchun bitta va faqat bitta $(a, b)$ tartiblangan juftlikni o’z ichiga olgan $A$ dan $B$ ga munosabat $A$ dan $B$ ga $f$ funksiyani aniqlaydi. Bu funksiya $f(a) = b$ moslik yordamida aniqlanadi, bu yerda $(a, b)$ munosabatdagi birinchi elementi $a$ bo’lgan yagona tartiblangan juftlikdir.

<a id="M09-L-DEF-9.1-02"></a>
> **Ta'rif 2.**
>
> Agar $f$ funksiya $A$ dan $B$ ga bo’lsa, biz $A$ ni $f$ ning *aniqlanish sohasi* (domain) va $B$ ni $f$ ning *qiymatlar sohasi* (codomain) deb ataymiz. Agar $f(a) = b$ bo’lsa, biz $b$ ni $a$ ning *tasviri* (image) va $a$ ni $b$ ning *asli* (preimage) deb ataymiz. $f$ ning *o’zgarish sohasi* (range) yoki *tasviri*, $A$ ning elementlari barcha tasvirlarining to’plamidir. Shuningdek, agar $f$ funksiya $A$ dan $B$ ga bo’lsa, $f$ funksiya $A$ ni $B$ ga *akslantiradi* (maps) deymiz.
>


<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M09-L-FIG-9.1.2"></a>
*Rasm 9.1.2: <span class="math inline"><em>f</em></span> funksiya <span class="math inline"><em>A</em></span> ni <span class="math inline"><em>B</em></span> ga akslantiradi.*
</p>
</figure>

9.1.2-rasm $A$ dan $B$ ga $f$ funksiyani ifodalaydi.

***Eslatma:*** Shuni ta’kidlash kerakki, $A$ dan $B$ ga funksiyaning qiymatlar sohasi (codomain) bunday funksiyaning barcha mumkin bo’lgan qiymatlari to’plamidir (ya’ni, $B$ ning barcha elementlari), o’zgarish sohasi (range) esa barcha $a \in A$ lar uchun $f(a)$ ning qiymatlari to’plamidir va u har doim qiymatlar sohasining qism to’plami hisoblanadi. Ya’ni, qiymatlar sohasi funksiyaning mumkin bo’lgan qiymatlari to’plamidir va o’zgarish sohasi aniqlanish sohasining kamida bitta elementi uchun $f$ ning qiymati sifatida erishiladigan qiymatlar sohasining barcha elementlari to’plamidir.

Funksiyani aniqlaganimizda, biz uning aniqlanish sohasini, qiymatlar sohasini va aniqlanish sohasi elementlarini qiymatlar sohasi elementlariga akslantirishni ko’rsatamiz. Ikki funksiya bir xil aniqlanish sohasiga, bir xil qiymatlar sohasiga ega bo’lsa va ularning umumiy aniqlanish sohasidagi har bir elementni umumiy qiymatlar sohasidagi bir xil elementga akslantirsa, ular **teng** bo’ladi. E’tibor bering, agar biz funksiyaning aniqlanish sohasini yoki qiymatlar sohasini o’zgartirsak, u holda biz boshqa funksiya hosil qilamiz. Agar biz elementlarning akslantirilishini o’zgartirsak, unda ham boshqa funksiya hosil qilamiz.

1–5 misollar funksiyalarga misollar keltiradi. Har bir holatda biz aniqlanish sohasini, qiymatlar sohasini, o’zgarish sohasini va aniqlanish sohasi elementlariga qiymatlarni mos qo’yishni tasvirlaymiz.

<a id="M09-L-EX-9.1-01"></a>
**MISOL 1**

Ushbu bo’limning kirish qismining birinchi xatboshisida tasvirlangan talabalarga baholarni mos qo’yuvchi funksiyaning aniqlanish sohasi, qiymatlar sohasi va o’zgarish sohasi qanday?

*****Yechim:***** $G$ diskret matematika darsimizda talabaga baho qo’yuvchi funksiya bo’lsin. Masalan, $G(\text{Adams}) = a$ ekanligiga e’tibor bering. $G$ ning aniqlanish sohasi bu $\{\text{Adams}, \text{Chou}, \text{Goodfriend}, \text{Rodriguez}, \text{Stevens}\}$ to’plam, va qiymatlar sohasi esa $\{a, b, c, d, f\}$ to’plam. $G$ ning o’zgarish sohasi $\{a, b, c, f\}$ to’plamdir, chunki $d$ dan tashqari har bir baho qaysidir talabaga qo’yilgan.

---

<a id="M09-L-EX-9.1-02"></a>
**MISOL 2**

$R$ tartiblangan juftliklardan iborat munosabat bo’lsin: $(\text{Abdul}, 22), (\text{Brenda}, 24), (\text{Carla}, 21), (\text{Desire}, 22), (\text{Eddie}, 24)$ va $(\text{Felicia}, 22)$. Bu yerda har bir juftlik magistrant va bu talabaning yoshidan iborat. Ushbu munosabat orqali aniqlangan funksiyani ko’rsating.

---

***Yechim:*** Agar $f$, $R$ tomonidan belgilangan funksiya bo’lsa, unda $f(\text{Abdul}) = 22$, $f(\text{Brenda}) = 24$, $f(\text{Carla}) = 21$, $f(\text{Desire}) = 22$, $f(\text{Eddie}) = 24$ va $f(\text{Felicia}) = 22$. [Bu yerda $f(x)$ – bu $x$ ning yoshi, bu yerda $x$ – talaba.] Aniqlanish sohasi uchun biz $\{\text{Abdul}, \text{Brenda}, \text{Carla}, \text{Desire}, \text{Eddie}, \text{Felicia}\}$ to’plamini olamiz. Shuningdek, biz talabalarning barcha mumkin bo’lgan yoshlarini o’z ichiga olishi kerak bo’lgan qiymatlar sohasini ham ko’rsatishimiz kerak. Barcha talabalar 100 yoshdan kichik bo’lishi ehtimoli yuqori bo’lganligi sababli, biz 100 dan kichik musbat butun sonlar to’plamini qiymatlar sohasi sifatida olishimiz mumkin. (E’tibor bering, biz boshqa qiymatlar sohasini tanlashimiz mumkin edi, masalan, barcha musbat butun sonlar to’plami yoki 10 dan 90 gacha bo’lgan musbat butun sonlar to’plami, ammo bu funksiyani o’zgartirgan bo’lar edi. Ushbu qiymatlar sohasidan foydalanish, keyinchalik ko’proq talabalarning ismlari va yoshlarini qo’shish orqali funksiyani kengaytirishga imkon beradi.) Biz aniqlagan funksiyaning o’zgarish sohasi ushbu talabalarning turli yoshlari to’plamidir, ya’ni u $\{21, 22, 24\}$ to’plamdir.

<a id="M09-L-EX-9.1-03"></a>
**MISOL 3**

$f$ uzunligi 2 yoki undan katta bo’lgan bitli satrning so’nggi ikki bitini ushbu satrga mos qo’yuvchi funksiya bo’lsin. Masalan, $f(11010) = 10$. U holda $f$ ning aniqlanish sohasi uzunligi 2 yoki undan katta bo’lgan barcha bitli satrlar to’plamidir va qiymatlar sohasi ham, o’zgarish sohasi ham $\{00, 01, 10, 11\}$ to’plamdir.

---

<a id="M09-L-EX-9.1-04"></a>
**MISOL 4**

$f: \mathbf{Z} \rightarrow \mathbf{Z}$ funksiya butun sonni o’zining kvadratiga akslantirsin. U holda, $f(x) = x^2$ bo’ladi, bu yerda $f$ ning aniqlanish sohasi barcha butun sonlar to’plami, $f$ ning qiymatlar sohasi barcha butun sonlar to’plami va $f$ ning o’zgarish sohasi to’la kvadrat bo’lgan barcha butun sonlar to’plami, ya’ni $\{0, 1, 4, 9, \dots \}$.

---

<a id="M09-L-EX-9.1-05"></a>
**MISOL 5**

Funksiyalarning aniqlanish va qiymatlar sohalari ko’pincha dasturlash tillarida ko’rsatiladi. Masalan, Java tilidagi ifoda

        int floor(float real){...}

va C++ dagi funksiya ifodasi

        int function (float x){...}

har ikkisi ham bizga floor funksiyasining aniqlanish sohasi haqiqiy sonlar to’plami (suzuvchi nuqtali sonlar bilan ifodalanadi) va uning qiymatlar sohasi butun sonlar to’plami ekanligini bildiradi.

---

Agar funksiyaning qiymatlar sohasi haqiqiy sonlar to’plami bo’lsa, u **haqiqiy qiymatli** (real-valued) deb ataladi, agar qiymatlar sohasi butun sonlar to’plami bo’lsa, u **butun qiymatli** (integer-valued) deb ataladi. Bir xil aniqlanish sohasiga ega bo’lgan ikkita haqiqiy qiymatli funksiya yoki ikkita butun qiymatli funksiyani qo’shish, shuningdek, ko’paytirish mumkin.

<a id="M09-L-DEF-9.1-03"></a>
> **Ta'rif 3.**
>
> $f_1$ va $f_2$ lar $A$ dan $\mathbb{R}$ ga funksiyalar bo’lsin. U holda $f_1 + f_2$ va $f_1 f_2$ lar ham barcha $x \in A$ uchun quyidagicha aniqlangan $A$ dan $\mathbb{R}$ ga funksiyalardir: $$\begin{aligned}
>     (f_1 + f_2)(x) &= f_1(x) + f_2(x), \\
>     (f_1 f_2)(x) &= f_1(x)f_2(x).
> \end{aligned}$$
>


E’tibor bering, $f_1 + f_2$ va $f_1 f_2$ funksiyalar ularning $x$ nuqtadagi qiymatlarini $f_1$ va $f_2$ ning $x$ nuqtadagi qiymatlari orqali ko’rsatish yordamida aniqlandi.

<a id="M09-L-EX-9.1-06"></a>
**MISOL 6**

$f_1$ va $f_2$ lar $\mathbb{R}$ dan $\mathbb{R}$ ga shunday funksiyalar bo’lsinki, $f_1(x) = x^2$ va $f_2(x) = x - x^2$. $f_1 + f_2$ va $f_1 f_2$ funksiyalari nimalarga teng?

*****Yechim:***** Funksiyalarning yig’indisi va ko’paytmasi ta’rifidan kelib chiqadiki, $$(f_1 + f_2)(x) = f_1(x) + f_2(x) = x^2 + (x - x^2) = x$$ va $$(f_1 f_2)(x) = x^2(x - x^2) = x^3 - x^4.$$

---

$f$ funksiya $A$ dan $B$ ga bo’lganda, $A$ qism to’plamining tasvirini ham aniqlash mumkin.

<a id="M09-L-DEF-9.1-04"></a>
> **Ta'rif 4.**
>
> $f$ funksiya $A$ dan $B$ ga bo’lsin va $S$, $A$ ning qism to’plami bo’lsin. $S$ ning $f$ funksiya ostidagi *tasviri* (image) $B$ ning $S$ dagi elementlarning tasvirlaridan iborat bo’lgan qism to’plamidir. Biz $S$ ning tasvirini $f(S)$ orqali belgilaymiz, shunday qilib $$f(S) = \{t \mid \exists s \in S (t = f(s))\}.$$ Shuningdek, biz ushbu to’plamni belgilash uchun $\{f(s) \mid s \in S\}$ qisqartmasidan foydalanamiz.
>


***Eslatma:*** $f$ funksiya ostida $S$ to’plamning tasvirini belgilovchi $f(S)$ yozuvi biroz noaniqlikka olib kelishi mumkin. Bu yerda $f(S)$ to’plamni bildiradi va u $S$ to’plami uchun $f$ funksiyaning qiymati emas.

<a id="M09-L-EX-9.1-07"></a>
**MISOL 7**

$A = \{a, b, c, d, e\}$ va $B = \{1, 2, 3, 4\}$ bo’lsin, hamda $f(a) = 2, f(b) = 1, f(c) = 4, f(d) = 1$ va $f(e) = 1$ bo’lsin. $S = \{b, c, d\}$ qism to’plamining tasviri $f(S) = \{1, 4\}$ to’plamdir.

---

### 9.1.2 Birga-bir va ustiga funksiyalar <a id="M09-L-9.1.2"></a>

Ba’zi funksiyalar aniqlanish sohasidagi ikkita turli elementga hech qachon bir xil qiymatni mos qo’ymaydi. Bunday funksiyalar **birga-bir** (one-to-one) deb ataladi.

<a id="M09-L-DEF-9.1-05"></a>
> **Ta'rif 5.**
>
> $f$ funksiya *birga-bir* yoki *inyeksiya* (injection) deb ataladi, faqat va faqat $f$ ning aniqlanish sohasidagi barcha $a$ va $b$ lar uchun $f(a) = f(b)$ bo’lishidan $a = b$ kelib chiqsa. Agar funksiya birga-bir bo’lsa, u *inyektiv* (injective) deb ham ataladi.
>


E’tibor bering, agar $a \neq b$ bo’lganda doim $f(a) \neq f(b)$ bo’lsa, va faqat shu holdagina $f$ funksiya birga-bir bo’ladi. $f$ ning birga-bir ekanligini ifodalashning bu usuli ta’rifdagi implikatsiyaga qarama-qarshi (contrapositive) mulohaza olish orqali hosil qilinadi.

***Eslatma:*** Biz $f$ ning birga-bir ekanligini kvantorlar yordamida $\forall a \forall b (f(a) = f(b) \rightarrow a = b)$ ko’rinishida yoki unga teng kuchli bo’lgan $\forall a \forall b (a \neq b \rightarrow f(a) \neq f(b))$ ko’rinishida ifodalashimiz mumkin, bu yerda mulohazalar sohasi funksiyaning aniqlanish sohasidir.

Biz birga-bir bo’lgan funksiyalar va birga-bir bo’lmagan boshqa funksiyalarga misollar keltirish orqali ushbu tushunchani tasvirlaymiz.

<a id="M09-L-EX-9.1-08"></a>
**MISOL 8**

$\{a, b, c, d\}$ to’plamdan $\{1, 2, 3, 4, 5\}$ to’plamga $f(a) = 4, f(b) = 5, f(c) = 1$ va $f(d) = 3$ orqali aniqlangan $f$ funksiya birga-bir ekanligini aniqlang.

*****Yechim:***** $f$ funksiya birga-bir, chunki $f$ o’zining aniqlanish sohasidagi to’rtta elementda turli xil qiymatlarni qabul qiladi. Bu 9.1.3-rasmda tasvirlangan.

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M09-L-FIG-9.1.3"></a>
*Rasm 9.1.3: Birga-bir funksiya.*
</p>
</figure>

<a id="M09-L-EX-9.1-09"></a>
**MISOL 9**

Butun sonlar to’plamidan butun sonlar to’plamiga aniqlangan $f(x) = x^2$ funksiya birga-bir ekanligini aniqlang.

*****Yechim:***** $f(x) = x^2$ funksiya birga-bir emas, chunki, masalan, $f(1) = f(-1) = 1$, lekin $1 \neq -1$.

---

***Eslatma:*** $\mathbb{Z}^+$ aniqlanish sohasiga ega $f(x) = x^2$ funksiya birga-birdir. (Buning sababini bilish uchun 12-misoldagi tushuntirishga qarang.) Bu, aniqlanish sohasidagi farq tufayli 9-misoldagi funksiyadan boshqa funksiyadir.

<a id="M09-L-EX-9.1-10"></a>
**MISOL 10**

Haqiqiy sonlar to’plamidan o’ziga aniqlangan $f(x) = x + 1$ funksiya birga-bir ekanligini aniqlang.

*****Yechim:***** $x$ va $y$ haqiqiy sonlar uchun $f(x) = f(y)$ deb faraz qilaylik, u holda $x + 1 = y + 1$ bo’ladi. Bu $x = y$ ekanligini anglatadi. Shunday qilib, $f(x) = x + 1$ funksiya $\mathbb{R}$ dan $\mathbb{R}$ ga birga-bir funksiyadir.

---

<a id="M09-L-EX-9.1-11"></a>
**MISOL 11**

Faraz qilaylik, xodimlar guruhidagi har bir ishchiga mumkin bo’lgan ishlar to’plamidan bitta ish biriktiriladi, va har bir ish bitta ishchi tomonidan bajarilishi kerak. Ushbu vaziyatda har bir ishchiga ishni mos qo’yuvchi $f$ funksiya birga-birdir. Buni ko’rish uchun, agar $x$ va $y$ ikkita turli ishchilar bo’lsa, u holda $f(x) \neq f(y)$ ekanligiga e’tibor bering, chunki $x$ va $y$ ikkita ishchiga turli xil ishlar biriktirilishi kerak.

---

Endi biz funksiyaning birga-bir ekanligini kafolatlaydigan ba’zi shartlarni keltiramiz.

<a id="M09-L-DEF-9.1-06"></a>
> **Ta'rif 6.**
>
> Aniqlanish sohasi va qiymatlar sohasi haqiqiy sonlar to’plamining qism to’plamlari bo’lgan $f$ funksiya, agar uning aniqlanish sohasidagi barcha $x < y$ shartni qanoatlantiruvchi $x$ va $y$ lar uchun $f(x) \leq f(y)$ bo’lsa, *o’suvchi* (increasing) deb ataladi, va agar $f(x) < f(y)$ bo’lsa, *qat’iy o’suvchi* (strictly increasing) deb ataladi. Shunga o’xshab, $f$ funksiya, agar $f$ ning aniqlanish sohasidagi barcha $x < y$ lar uchun $f(x) \geq f(y)$ bo’lsa, *kamayuvchi* (decreasing) deb ataladi, va agar $f(x) > f(y)$ bo’lsa, *qat’iy kamayuvchi* (strictly decreasing) deb ataladi. (Ushbu ta’rifdagi *qat’iy* so’zi qat’iy tengsizlikni bildiradi.)
>


***Eslatma:*** $f$ funksiya o’suvchi bo’ladi, agar $\forall x \forall y (x < y \rightarrow f(x) \leq f(y))$ bo’lsa, qat’iy o’suvchi bo’ladi, agar $\forall x \forall y (x < y \rightarrow f(x) < f(y))$ bo’lsa, kamayuvchi bo’ladi, agar $\forall x \forall y (x < y \rightarrow f(x) \geq f(y))$ bo’lsa, va qat’iy kamayuvchi bo’ladi, agar $\forall x \forall y (x < y \rightarrow f(x) > f(y))$ bo’lsa, bu yerda mulohazalar sohasi $f$ ning aniqlanish sohasidir.

<a id="M09-L-EX-9.1-12"></a>
**MISOL 12**

$\mathbb{R}^+$ dan $\mathbb{R}^+$ ga aniqlangan $f(x) = x^2$ funksiya qat’iy o’suvchidir. Buni ko’rish uchun, $x$ va $y$ lar $x < y$ bo’lgan musbat haqiqiy sonlar deb faraz qilaylik. Ushbu tengsizlikning ikkala tomonini $x$ ga ko’paytirish $x^2 < xy$ ni beradi. Xuddi shunday, ikkala tomonni $y$ ga ko’paytirish $xy < y^2$ ni beradi. Shunday qilib, $f(x) = x^2 < xy < y^2 = f(y)$. Biroq, $\mathbb{R}$ dan manfiy bo’lmagan haqiqiy sonlar to’plamiga aniqlangan $f(x) = x^2$ funksiya qat’iy o’suvchi emas, chunki $-1 < 0$, lekin $f(-1) = (-1)^2 = 1$ va u $f(0) = 0^2 = 0$ dan kichik emas.

---

Ushbu ta’riflardan kelib chiqib, shuni ko’rsatish mumkinki (26 va 27-mashqlarga qarang), yo qat’iy o’suvchi, yoki qat’iy kamayuvchi bo’lgan funksiya birga-bir bo’lishi kerak. Biroq, o’suvchi, lekin qat’iy o’suvchi bo’lmagan yoki kamayuvchi, lekin qat’iy kamayuvchi bo’lmagan funksiya birga-bir bo’lmaydi.

Ba’zi funksiyalar uchun o’zgarish sohasi va qiymatlar sohasi teng bo’ladi. Ya’ni, qiymatlar sohasining har bir elementi aniqlanish sohasining qandaydir elementining tasviri bo’ladi. Bunday xususiyatga ega funksiyalar **ustiga** (onto) funksiyalar deb ataladi.

<a id="M09-L-DEF-9.1-07"></a>
> **Ta'rif 7.**
>
> $A$ dan $B$ ga aniqlangan $f$ funksiya *ustiga*, yoki *syuryeksiya* (surjection) deb ataladi, faqat va faqat har bir $b \in B$ element uchun $f(a) = b$ bo’ladigan $a \in A$ element mavjud bo’lsa. Agar $f$ funksiya ustiga bo’lsa, u *syuryektiv* (surjective) deb ataladi.
>


***Eslatma:*** $f$ funksiya ustiga bo’ladi, agar $\forall y \exists x (f(x) = y)$ bo’lsa, bu yerda $x$ ning sohasi funksiyaning aniqlanish sohasi va $y$ ning sohasi funksiyaning qiymatlar sohasidir.

Endi biz ustiga bo’lgan va ustiga bo’lmagan funksiyalarga misollar keltiramiz.

<a id="M09-L-EX-9.1-13"></a>
**MISOL 13**

$f(a) = 3, f(b) = 2, f(c) = 1$ va $f(d) = 3$ orqali aniqlangan $\{a, b, c, d\}$ dan $\{1, 2, 3\}$ ga $f$ funksiya bo’lsin. $f$ funksiya ustigami?

*****Yechim:***** Qiymatlar sohasining uchala elementi ham aniqlanish sohasi elementlarining tasvirlari bo’lganligi sababli, biz $f$ ning ustiga ekanligini ko’ramiz. Bu 9.1.4-rasmda tasvirlangan. E’tibor bering, agar qiymatlar sohasi $\{1, 2, 3, 4\}$ bo’lganda edi, unda $f$ ustiga bo’lmas edi.

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M09-L-FIG-9.1.4"></a>
*Rasm 9.1.4: Ustiga (onto) funksiya.*
</p>
</figure>

<a id="M09-L-EX-9.1-14"></a>
**MISOL 14**

Butun sonlar to’plamidan butun sonlar to’plamiga aniqlangan $f(x) = x^2$ funksiya ustigami?

*****Yechim:***** $f$ funksiya ustiga emas, chunki, masalan, $x^2 = -1$ bo’ladigan $x$ butun soni mavjud emas.

---

<a id="M09-L-EX-9.1-15"></a>
**MISOL 15**

Butun sonlar to’plamidan butun sonlar to’plamiga aniqlangan $f(x) = x + 1$ funksiya ustigami?

*****Yechim:***** Bu funksiya ustiga, chunki har bir $y$ butun soni uchun $f(x) = y$ bo’ladigan $x$ butun soni mavjud. Buni ko’rish uchun, $f(x) = y$ bo’lishi faqat va faqat $x + 1 = y$ bo’lganda, bu esa o’z navbatida faqat va faqat $x = y - 1$ bo’lganda o’rinli ekanligiga e’tibor bering. (E’tibor bering, $y - 1$ ham butun sondir, va shuning uchun u $f$ ning aniqlanish sohasida yotadi.)

---

<a id="M09-L-EX-9.1-16"></a>
**MISOL 16**

Ishchilarga ishlarni taqsimlaydigan 11-misoldagi $f$ funksiyani ko’rib chiqing. Agar har bir ish uchun ushbu ish biriktirilgan ishchi mavjud bo’lsa, $f$ funksiya ustiga bo’ladi. Agar hech qanday ishchi biriktirilmagan kamida bitta ish bo’lsa, u holda $f$ funksiya ustiga bo’lmaydi.

---

<a id="M09-L-DEF-9.1-08"></a>
> **Ta'rif 8.**
>
> Agar $f$ funksiya ham birga-bir, ham ustiga bo’lsa, u *o’zaro bir qiymatli moslik* (one-to-one correspondence) yoki *biyeksiya* (bijection) deb ataladi. Biz bunday funksiyani *biyektiv* (bijective) deb ham ataymiz.
>


17 va 18-misollar biyeksiya tushunchasini tasvirlaydi.

<a id="M09-L-EX-9.1-17"></a>
**MISOL 17**

$f(a) = 4, f(b) = 2, f(c) = 1$ va $f(d) = 3$ orqali aniqlangan $\{a, b, c, d\}$ dan $\{1, 2, 3, 4\}$ ga $f$ funksiya bo’lsin. $f$ funksiya biyeksiya bo’ladimi?

*****Yechim:***** $f$ funksiya birga-bir va ustiga. U birga-bir, chunki aniqlanish sohasidagi hech qaysi ikkita qiymatga bir xil funksiya qiymati mos qo’yilmagan. U ustiga, chunki qiymatlar sohasining to’rtala elementi ham aniqlanish sohasi elementlarining tasvirlaridir. Shuning uchun, $f$ funksiya biyeksiyadir.

---

9.1.5-rasmda to’rtta funksiya ko’rsatilgan bo’lib, ulardan birinchisi birga-bir, lekin ustiga emas, ikkinchisi ustiga, lekin birga-bir emas, uchinchisi ham birga-bir, ham ustiga, to’rtinchisi esa birga-bir ham emas, ustiga ham emas. 9.1.5-rasmdagi beshinchi moslik funksiya emas, chunki u bitta elementni ikkita turli elementga akslantiradi.

<figure>
<p>
<a id="M09-L-FIG-9.1.5"></a>
*Rasm 9.1.5: Turli xil mosliklarga misollar.*
</p>
</figure>

Faraz qilaylik, $f$ funksiya $A$ to’plamdan o’ziga aniqlangan bo’lsin. Agar $A$ chekli bo’lsa, u holda $f$ birga-bir bo’ladi faqat va faqat u ustiga bo’lsa. (28-mashqqa qarang.) Agar $A$ cheksiz bo’lsa, bu har doim ham o’rinli emas: masalan, $\mathbf{N}$ dan $\mathbf{N}$ ga $f(n)=n+1$ funksiya birga-bir, lekin ustiga emas ($0$ hech bir sonning tasviri emas).

<a id="M09-L-EX-9.1-18"></a>
**MISOL 18**

$A$ to’plam berilgan bo’lsin. $A$ dagi *ayniyat funksiyasi* (identity function) bu $\iota_A : A \rightarrow A$ funksiya bo’lib, bu yerda $$\iota_A(x) = x$$ barcha $x \in A$ uchun. Boshqacha qilib aytganda, $\iota_A$ ayniyat funksiyasi har bir elementni o’ziga mos qo’yuvchi funksiyadir. $\iota_A$ funksiya birga-bir va ustiga, shuning uchun u biyeksiyadir. (E’tibor bering, $\iota$ yunoncha iota harfidir.)

---

Kelgusida foydalanish uchun, funksiyaning birga-bir yoki ustiga ekanligini isbotlash nimalarni talab qilishini qisqacha xulosa qilamiz. Ushbu xulosa nuqtai nazaridan 8–17 misollarni qayta ko’rib chiqish foydali bo’ladi.

Faraz qilaylik, $f : A \rightarrow B$.

*$f$ ning inyektiv ekanligini ko’rsatish uchun:* Ixtiyoriy $x, y \in A$ uchun agar $f(x) = f(y)$ bo’lsa, u holda $x = y$ ekanligini ko’rsating.

*$f$ ning inyektiv emasligini ko’rsatish uchun:* $x \neq y$ va $f(x) = f(y)$ bo’ladigan xususiy $x, y \in A$ elementlarni toping.

*$f$ ning syuryektiv ekanligini ko’rsatish uchun:* Ixtiyoriy $y \in B$ elementni oling va $f(x) = y$ bo’ladigan $x \in A$ elementni toping.

*$f$ ning syuryektiv emasligini ko’rsatish uchun:* Barcha $x \in A$ lar uchun $f(x) \neq y$ bo’ladigan xususiy $y \in B$ elementni toping.

### 9.1.3 Teskari funksiyalar va funksiyalar kompozitsiyasi <a id="M09-L-9.1.3"></a>

Endi $A$ to’plamdan $B$ to’plamga $f$ o’zaro bir qiymatli moslikni ko’rib chiqaylik. $f$ ustiga funksiya bo’lganligi sababli, $B$ ning har bir elementi $A$ dagi qandaydir elementning tasviri bo’ladi. Bundan tashqari, chunki $f$ shuningdek birga-bir funksiya ham bo’lganligi sababli, $B$ ning har bir elementi $A$ ning *yagona* (unique) elementining tasviri bo’ladi. Natijada, biz $B$ dan $A$ ga $f$ tomonidan berilgan moslikni teskarisiga aylantiruvchi yangi funksiyani aniqlashimiz mumkin. Bu bizni 9-ta’rifga olib keladi.

<a id="M09-L-DEF-9.1-09"></a>
> **Ta'rif 9.**
>
> $f$, $A$ to’plamdan $B$ to’plamga o’zaro bir qiymatli moslik bo’lsin. $f$ ning *teskari funksiyasi* (inverse function) bu $B$ ga tegishli bo’lgan $b$ elementiga $f(a) = b$ bo’ladigan yagona $a \in A$ elementni mos qo’yuvchi funksiyadir. $f$ ning teskari funksiyasi $f^{-1}$ orqali belgilanadi. Shunday qilib, $f(a) = b$ bo’lganda $f^{-1}(b) = a$ bo’ladi.
>


<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M09-L-FIG-9.1.6"></a>
*Rasm 9.1.6: <span class="math inline"><em>f</em><sup>−1</sup></span> funksiya <span class="math inline"><em>f</em></span> funksiyaning teskarisidir.*
</p>
</figure>

***Eslatma:*** $f^{-1}$ funksiyani aniqlanish sohasidagi har bir $x$ ga $1/f(x)$ qiymatni mos qo’yuvchi $1/f$ funksiya bilan adashtirib yubormang. E’tibor bering, bu ikkinchisi faqat $f(x)$ noldan farqli haqiqiy son bo’lgandagina ma’noga ega.

9.1.6-rasm teskari funksiya tushunchasini tasvirlaydi.

Agar $f$ funksiya o’zaro bir qiymatli moslik bo’lmasa, biz $f$ ning teskari funksiyasini aniqlay olmaymiz. Agar $f$ o’zaro bir qiymatli moslik bo’lmasa, u yo birga-bir emas, yoki ustiga emas. Agar $f$ birga-bir bo’lmasa, qiymatlar sohasidagi qandaydir $b$ elementning tasviri aniqlanish sohasidagi bittadan ko’p element bo’ladi. Agar $f$ ustiga bo’lmasa, qiymatlar sohasidagi qandaydir $b$ element uchun $f(a) = b$ bo’ladigan aniqlanish sohasidagi hech qanday $a$ element mavjud bo’lmaydi. Natijada, agar $f$ o’zaro bir qiymatli moslik bo’lmasa, biz qiymatlar sohasidagi har bir $b$ elementga aniqlanish sohasidagi yagona $a$ elementni $f(a) = b$ bo’ladigan qilib mos qo’ya olmaymiz (chunki qandaydir $b$ uchun bunday $a$ lardan bir nechtasi mavjud bo’ladi yoki umuman mavjud bo’lmaydi).

O’zaro bir qiymatli moslik **teskarilanuvchi** (invertible) deb ataladi, chunki biz ushbu funksiyaning teskarisini aniqlay olamiz. Agar funksiya o’zaro bir qiymatli moslik bo’lmasa, u **teskarilanuvchi emas** (not invertible), chunki bunday funksiyaning teskarisi mavjud emas.

<a id="M09-L-EX-9.1-19"></a>
**MISOL 19**

$\{a, b, c\}$ dan $\{1, 2, 3\}$ ga $f$ funksiya $f(a) = 2, f(b) = 3$ va $f(c) = 1$ kabi aniqlangan bo’lsin. $f$ teskarilanuvchimi, va agar shunday bo’lsa, uning teskarisi nimaga teng?

*****Yechim:***** $f$ funksiya teskarilanuvchi, chunki u o’zaro bir qiymatli moslikdir. $f^{-1}$ teskari funksiyasi $f$ orqali berilgan moslikni teskarisiga aylantiradi, shunday qilib $f^{-1}(1) = c, f^{-1}(2) = a$ va $f^{-1}(3) = b$.

---

<a id="M09-L-EX-9.1-20"></a>
**MISOL 20**

$f : \mathbb{Z} \rightarrow \mathbb{Z}$ funksiya $f(x) = x + 1$ kabi aniqlangan bo’lsin. $f$ teskarilanuvchimi, va agar shunday bo’lsa, uning teskarisi nimaga teng?

*****Yechim:***** $f$ funksiya teskariga ega, chunki 10 va 15-misollardan ko’rinib turibdiki, u o’zaro bir qiymatli moslikdir. Moslikni teskarisiga aylantirish uchun $y$ ni $x$ ning tasviri deb faraz qilaylik, shunda $y = x + 1$ bo’ladi. U holda $x = y - 1$ bo’ladi. Bu $\mathbb{Z}$ ning $f$ orqali $y$ ga yuboriladigan yagona elementi $y - 1$ ekanligini anglatadi. Natijada, $f^{-1}(y) = y - 1$ bo’ladi.

---

<a id="M09-L-EX-9.1-21"></a>
**MISOL 21**

$f$ $\mathbb{R}$ dan $\mathbb{R}$ ga $f(x) = x^2$ funksiya bo’lsin. $f$ teskarilanuvchimi?

***Yechim:*** $f(-2) = f(2) = 4$ bo’lganligi sababli, $f$ birga-bir emas. Agar teskari funksiya aniqlanganda edi, u 4 ga ikkita elementni mos qo’yishi kerak bo’lar edi. Shuning uchun, $f$ teskarilanuvchi emas. (Shuningdek, $f$ ustiga bo’lmagani uchun ham teskarilanuvchi emasligini ko’rsatishimiz mumkin.)

---

Ba’zida teskarilanuvchi funksiyani hosil qilish uchun funksiyaning aniqlanish sohasini yoki qiymatlar sohasini, yoki ikkalasini ham cheklashimiz mumkin, buni 22-misol ko’rsatadi.

<a id="M09-L-EX-9.1-22"></a>
**MISOL 22**

Agar 21-misoldagi $f(x) = x^2$ funksiyaning aniqlanish sohasini barcha manfiy bo’lmagan haqiqiy sonlar to’plamiga qisqartirsak va qiymatlar sohasi ham barcha manfiy bo’lmagan haqiqiy sonlar to’plami bo’lsa, u holda $f$ teskarilanuvchi bo’lishini ko’rsating.

*****Yechim:***** Manfiy bo’lmagan haqiqiy sonlar to’plamidan manfiy bo’lmagan haqiqiy sonlar to’plamiga aniqlangan $f(x) = x^2$ funksiya birga-birdir. Buni ko’rish uchun, $f(x) = f(y)$ bo’lsin, u holda $x^2 = y^2$, ya’ni $x^2 - y^2 = (x+y)(x-y) = 0$ bo’ladi. Bu $x+y=0$ yoki $x-y=0$, ya’ni $x=-y$ yoki $x=y$ ekanligini anglatadi. $x$ va $y$ manfiy bo’lmaganligi sababli, biz $x=y$ bo’lishi kerakligini topamiz. Demak, bu funksiya birga-birdir. Bundan tashqari, qiymatlar sohasi barcha manfiy bo’lmagan haqiqiy sonlar to’plami bo’lganda $f(x) = x^2$ ustigadir, chunki har bir manfiy bo’lmagan haqiqiy son kvadrat ildizga ega. Ya’ni, agar $y$ manfiy bo’lmagan haqiqiy son bo’lsa, shunday manfiy bo’lmagan haqiqiy son $x$ mavjudki, $x = \sqrt{y}$ bo’ladi, bu esa $x^2 = y$ ekanligini anglatadi. Manfiy bo’lmagan haqiqiy sonlar to’plamidan manfiy bo’lmagan haqiqiy sonlar to’plamiga aniqlangan $f(x) = x^2$ funksiya birga-bir va ustiga bo’lgani uchun, u teskarilanuvchidir. Uning teskarisi $f^{-1}(y) = \sqrt{y}$ qoidasi bilan beriladi.

---

<a id="M09-L-DEF-9.1-10"></a>
> **Ta'rif 10.**
>
> $g$ funksiya $A$ to’plamdan $B$ to’plamga va $f$ funksiya $B$ to’plamdan $C$ to’plamga aniqlangan bo’lsin. $f$ va $g$ funksiyalarning *kompozitsiyasi* (composition), $f \circ g$ kabi belgilanadi, barcha $a \in A$ uchun quyidagicha aniqlangan $A$ dan $C$ ga funksiyadir: $$(f \circ g)(a) = f(g(a)).$$
>


Boshqacha qilib aytganda, $f \circ g$ funksiya $A$ ning $a$ elementiga $f$ ning $g(a)$ ga mos qo’yadigan elementini mos qo’yadi. $f \circ g$ ning aniqlanish sohasi $g$ ning aniqlanish sohasidir. $f \circ g$ ning o’zgarish sohasi $f$ funksiyaga nisbatan $g$ funksiya o’zgarish sohasining tasviridir. Ya’ni, $(f \circ g)(a)$ ni topish uchun avval $a$ ga $g$ funksiyani qo’llab $g(a)$ ni topamiz, so’ngra $(f \circ g)(a) = f(g(a))$ ni hosil qilish uchun $g(a)$ natijaga $f$ funksiyani qo’llaymiz. Shuni ta’kidlash kerakki, agar $g$ ning o’zgarish sohasi $f$ ning aniqlanish sohasining qism to’plami bo’lmasa, $f \circ g$ kompozitsiyani aniqlab bo’lmaydi. 9.1.7-rasmda funksiyalar kompozitsiyasi ko’rsatilgan.

<a id="M09-L-EX-9.1-23"></a>
**MISOL 23**

$g$ funksiya $\{a, b, c\}$ to’plamdan o’ziga $g(a) = b, g(b) = c$ va $g(c) = a$ kabi aniqlangan bo’lsin. $f$ funksiya $\{a, b, c\}$ to’plamdan $\{1, 2, 3\}$ to’plamga $f(a) = 3, f(b) = 2$ va $f(c) = 1$ kabi aniqlangan bo’lsin. $f$ va $g$ larning kompozitsiyasi nimaga teng, va $g$ va $f$ larning kompozitsiyasi nimaga teng?

***Yechim:*** $f \circ g$ kompozitsiyasi $(f \circ g)(a) = f(g(a)) = f(b) = 2$, $(f \circ g)(b) = f(g(b)) = f(c) = 1$ va $(f \circ g)(c) = f(g(c)) = f(a) = 3$ kabi aniqlanadi.

E’tibor bering, $g \circ f$ aniqlanmagan, chunki $f$ ning o’zgarish sohasi $g$ ning aniqlanish sohasining qism to’plami emas.

---

<figure>
<p>
<a id="M09-L-FIG-9.1.7"></a>
*Rasm 9.1.7: <span class="math inline"><em>f</em></span> va <span class="math inline"><em>g</em></span> funksiyalar kompozitsiyasi.*
</p>
</figure>

<a id="M09-L-EX-9.1-24"></a>
**MISOL 24**

$f$ va $g$ butun sonlar to’plamidan butun sonlar to’plamiga aniqlangan $f(x) = 2x + 3$ va $g(x) = 3x + 2$ funksiyalar bo’lsin. $f$ va $g$ ning kompozitsiyasi nimaga teng? $g$ va $f$ ning kompozitsiyasi nimaga teng?

*****Yechim:***** $f \circ g$ va $g \circ f$ kompozitsiyalarning ikkalasi ham aniqlangan. Bundan tashqari, $$(f \circ g)(x) = f(g(x)) = f(3x + 2) = 2(3x + 2) + 3 = 6x + 7$$ va $$(g \circ f)(x) = g(f(x)) = g(2x + 3) = 3(2x + 3) + 2 = 6x + 11.$$

---

***Eslatma:*** E’tibor bering, garchi 24-misoldagi $f$ va $g$ funksiyalar uchun $f \circ g$ va $g \circ f$ aniqlangan bo’lsa-da, $f \circ g$ va $g \circ f$ o’zaro teng emas. Boshqacha qilib aytganda, funksiyalar kompozitsiyasi uchun o’rin almashtirish (kommutativlik) qonuni o’rinli emas.

<a id="M09-L-EX-9.1-25"></a>
**MISOL 25**

$f$ va $g$ funksiyalar $f : \mathbf{R} \rightarrow \mathbf{R}^+ \cup \{0\}$ uchun $f(x) = x^2$ va $g : \mathbf{R}^+ \cup \{0\} \rightarrow \mathbf{R}$ uchun $g(x) = \sqrt{x}$ kabi aniqlangan bo’lsin (bu yerda $\sqrt{x}$ bu $x$ ning manfiy bo’lmagan kvadrat ildizi). $(f \circ g)(x)$ funksiya nimaga teng?

***Yechim:*** $(f \circ g)(x) = f(g(x))$ ning aniqlanish sohasi $g$ ning aniqlanish sohasi bo’lib, u manfiy bo’lmagan haqiqiy sonlar to’plami bo’lgan $\mathbf{R}^+ \cup \{0\}$ dir. Agar $x$ manfiy bo’lmagan haqiqiy son bo’lsa, u holda biz quyidagiga ega bo’lamiz: $(f \circ g)(x) = f(g(x)) = f(\sqrt{x}) = \left(\sqrt{x}\right)^2 = x$. $f \circ g$ ning o’zgarish sohasi $g$ ning o’zgarish sohasini $f$ funksiyaga nisbatan tasviridir. Bu manfiy bo’lmagan haqiqiy sonlar to’plami bo’lgan $\mathbf{R}^+ \cup \{0\}$ to’plamdir. Xulosa qilib aytganda, $f \circ g : \mathbf{R}^+ \cup \{0\} \rightarrow \mathbf{R}^+ \cup \{0\}$ va barcha $x$ lar uchun $f(g(x)) = x$.

---

Funksiya va uning teskari funksiyasi kompozitsiyasi (qaysi tartibda bo’lishidan qat’i nazar) tuzilganda, ayniyat funksiyasi hosil bo’ladi. Buni ko’rish uchun, $f$ funksiya $A$ to’plamdan $B$ to’plamga o’zaro bir qiymatli moslik bo’lsin deb faraz qilaylik. U holda $f^{-1}$ teskari funksiya mavjud va u $B$ to’plamdan $A$ to’plamga o’zaro bir qiymatli moslik bo’ladi. Teskari funksiya asl funksiyaning mosligini teskarisiga o’zgartiradi, shuning uchun $f(a) = b$ bo’lganda $f^{-1}(b) = a$, va $f^{-1}(b) = a$ bo’lganda $f(a) = b$ bo’ladi. Demak, $$(f^{-1} \circ f)(a) = f^{-1}(f(a)) = f^{-1}(b) = a,$$ va $$(f \circ f^{-1})(b) = f(f^{-1}(b)) = f(a) = b.$$

Natijada $f^{-1} \circ f = \iota_A$ va $f \circ f^{-1} = \iota_B$ bo’ladi, bu yerda $\iota_A$ va $\iota_B$ mos ravishda $A$ va $B$ to’plamlardagi ayniyat funksiyalaridir. Shuningdek, $f^{-1}$ ham biyeksiya va $(f^{-1})^{-1} = f$.

### 9.1.4 Funksiyalar grafiklari <a id="M09-L-9.1.4"></a>

Biz $A$ dan $B$ ga aniqlangan har bir funksiyaga $A \times B$ dagi juftliklar to’plamini mos qo’yishimiz mumkin. Ushbu juftliklar to’plami funksiyaning **grafigi** deb ataladi va ko’pincha funksiyaning xulq-atvorini tushunishga yordam berish uchun rasm shaklida tasvirlanadi.

<a id="M09-L-DEF-9.1-11"></a>
> **Ta'rif 11.**
>
> $f$ funksiya $A$ to’plamdan $B$ to’plamga aniqlangan bo’lsin. $f$ funksiyaning *grafigi* bu $\{(a, b) \mid a \in A \text{ va } f(a) = b\}$ tartiblangan juftliklar to’plamidir.
>


Ta’rifdan kelib chiqib, $A$ dan $B$ ga aniqlangan $f$ funksiyaning grafigi $A \times B$ ning shunday qism to’plamidiki, undagi tartiblangan juftliklarning ikkinchi elementi $f$ orqali birinchi elementga mos qo’yilgan $B$ ning elementiga teng bo’ladi. Shuningdek, e’tibor bering, $A$ dan $B$ ga aniqlangan $f$ funksiyaning grafigi 9.1.1-bandda tasvirlanganidek, $f$ funksiya orqali aniqlangan $A$ dan $B$ ga munosabat bilan bir xildir.

<a id="M09-L-EX-9.1-26"></a>
**MISOL 26**

Butun sonlar to’plamidan butun sonlar to’plamiga aniqlangan $f(n) = 2n + 1$ funksiya grafigini tasvirlang.

*****Yechim:***** $f$ ning grafigi $(n, 2n + 1)$ ko’rinishidagi tartiblangan juftliklar to’plamidir, bu yerda $n$ butun sondir. Ushbu grafik 9.1.8-rasmda tasvirlangan.

---

<a id="M09-L-EX-9.1-27"></a>
**MISOL 27**

Butun sonlar to’plamidan butun sonlar to’plamiga aniqlangan $f(x) = x^2$ funksiya grafigini tasvirlang.

*****Yechim:***** $f$ ning grafigi $(x, f(x)) = (x, x^2)$ ko’rinishidagi tartiblangan juftliklar to’plamidir, bu yerda $x$ butun sondir. Ushbu grafik 9.1.9-rasmda tasvirlangan.

---

### 9.1.5 Ba’zi muhim funksiyalar <a id="M09-L-9.1.5"></a>

Keyin biz diskret matematikada ikkita muhim funksiyani, ya’ni quyi butun qism (floor) va yuqori butun qism (ceiling) funksiyalarini kiritamiz. $x$ haqiqiy son bo’lsin. Quyi butun qism funksiyasi $x$ ni $x$ dan kichik yoki unga teng bo’lgan eng yaqin butun songacha yaxlitlaydi, yuqori butun qism funksiyasi esa $x$ ni $x$ dan katta yoki unga teng bo’lgan eng yaqin butun songacha yaxlitlaydi. Ushbu funksiyalar ko’pincha obyektlar sanalayotganda ishlatiladi. Ular ma’lum bir o’lchamdagi masalalarni yechish uchun protseduralar tomonidan ishlatiladigan qadamlar sonini tahlil qilishda muhim rol o’ynaydi.

<a id="M09-L-DEF-9.1-12"></a>
> **Ta'rif 12.**
>
> *Quyi butun qism funksiyasi* (floor function) haqiqiy $x$ soniga $x$ dan kichik yoki unga teng bo’lgan eng katta butun sonni mos qo’yadi. $x$ da quyi butun qism funksiyasining qiymati $\lfloor x \rfloor$ bilan belgilanadi. *Yuqori butun qism funksiyasi* (ceiling function) haqiqiy $x$ soniga $x$ dan katta yoki unga teng bo’lgan eng kichik butun sonni mos qo’yadi. $x$ da yuqori butun qism funksiyasining qiymati $\lceil x \rceil$ bilan belgilanadi.
>


***Eslatma:*** Quyi butun qism funksiyasi ko’pincha *eng katta butun son funksiyasi* deb ham ataladi. U ko’pincha $[x]$ bilan belgilanadi.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M09-L-FIG-9.1.8"></a>
*Rasm 9.1.8: <span class="math inline"><strong>Z</strong></span> dan <span class="math inline"><strong>Z</strong></span> ga <span class="math inline"><em>f</em>(<em>n</em>) = 2<em>n</em> + 1</span> ning grafigi.*
</p>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M09-L-FIG-9.1.9"></a>
*Rasm 9.1.9: <span class="math inline"><strong>Z</strong></span> dan <span class="math inline"><strong>Z</strong></span> ga <span class="math inline"><em>f</em>(<em>x</em>) = <em>x</em><sup>2</sup></span> ning grafigi.*
</p>
</figure>

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p><br />
(a) <span class="math inline"><em>y</em> = ⌊<em>x</em>⌋</span></p>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p><br />
(b) <span class="math inline"><em>y</em> = ⌈<em>x</em>⌉</span></p>
<p>
<a id="M09-L-FIG-9.1.10"></a>
*Rasm 9.1.10: (a) Quyi butun qism (floor) va (b) yuqori butun qism (ceiling) funksiyalarining grafiklari.*
</p>
</figure>

<a id="M09-L-EX-9.1-28"></a>
**MISOL 28**

Quyi va yuqori butun qism funksiyalarining ba’zi qiymatlari quyidagilar: $$\begin{gathered}
 \left\lfloor \tfrac{1}{2} \right\rfloor = 0, \quad \left\lceil \tfrac{1}{2} \right\rceil = 1, \quad \left\lfloor -\tfrac{1}{2} \right\rfloor = -1, \quad \left\lceil -\tfrac{1}{2} \right\rceil = 0, \\ \lfloor 3.1 \rfloor = 3, \quad \lceil 3.1 \rceil = 4, \quad \lfloor 7 \rfloor = 7, \quad \lceil 7 \rceil = 7. 
\end{gathered}$$

---

Biz quyi va yuqori butun qism funksiyalarining grafiklarini 9.1.10-rasmda keltiramiz. 9.1.10(a)-rasmda $\lfloor x \rfloor$ quyi butun qism funksiyasining grafigi ko’rsatilgan. E’tibor bering, ushbu funksiya $[n, n+1)$ interval davomida bir xil $n$ qiymatiga ega, so’ngra u $x = n+1$ bo’lganda $n+1$ ga sakraydi. 9.1.10(b)-rasmda $\lceil x \rceil$ yuqori butun qism funksiyasining grafigi ko’rsatilgan. E’tibor bering, ushbu funksiya $(n, n+1]$ interval davomida bir xil qiymatga, ya’ni $n+1$ ga ega, va u $x$ $n+1$ dan biroz kattalashganda $n+2$ ga sakraydi.

Quyi va yuqori butun qism funksiyalari turli xil dasturlarda, shu jumladan ma’lumotlarni saqlash va uzatish bilan bog’liq bo’lgan dasturlarda ham foydalidir. Ma’lumotlar bazasi va ma’lumotlarni uzatish muammolari o’rganilganda bajariladigan odatiy asosiy hisoblashlarga misol sifatida 29 va 30-misollarni ko’rib chiqing.

<a id="M09-L-EX-9.1-29"></a>
**MISOL 29**

Kompyuter diskida saqlanadigan yoki ma’lumotlar tarmog’i orqali uzatiladigan ma’lumotlar odatda baytlar satri sifatida ifodalanadi. Har bir bayt 8 bitdan iborat. 100 bit ma’lumotni kodlash uchun qancha bayt kerak bo’ladi?

***Yechim:*** Kerakli baytlar sonini aniqlash uchun biz 100 ni 8 ga, ya’ni bir baytdagi bitlar soniga bo’lgandagi bo’linmadan kam bo’lmagan eng kichik butun sonni topamiz. Natijada, $\lceil 100/8 \rceil = \lceil 12.5 \rceil = 13$ ta bayt talab qilinadi.

---

<a id="M09-L-EX-9.1-30"></a>
**MISOL 30**

Asinxron uzatish rejimida (ATM) (magistral tarmoqlar tomonidan qo’llaniladigan aloqa protokoli) ma’lumotlar 53 baytli yacheykalarga (hujayralarga) tashkil qilinadi. Ma’lumotlarni soniyasiga 500 kilobit tezlikda uzatadigan ulanish orqali 1 daqiqada nechta ATM yacheykasini uzatish mumkin?

***Yechim:*** 1 daqiqa ichida ushbu ulanish $500\,000 \cdot 60 = 30\,000\,000$ bitni uzata oladi. Har bir ATM yacheykasi 53 bayt uzunlikka ega, bu $53 \cdot 8 = 424$ bit degani. 1 daqiqada uzatilishi mumkin bo’lgan yacheykalar sonini aniqlash uchun biz $30\,000\,000$ ni $424$ ga bo’lgandagi bo’linmadan oshmaydigan eng katta butun sonni aniqlaymiz. Natijada, soniyasiga 500 kilobitli ulanish orqali 1 daqiqada $\lfloor 30\,000\,000 / 424 \rfloor = 70\,754$ ta ATM yacheykasini uzatish mumkin.

---

9.1-jadvalda, $x$ haqiqiy sonni ifodalagan holda, quyi va yuqori butun qism funksiyalarining ba’zi sodda, ammo muhim xossalari ko’rsatilgan. Ushbu funksiyalar diskret matematikada juda tez-tez uchragani uchun, bu ayniyatlarni ko’rib chiqish foydalidir.

<figure>

<p><strong><span>9.1-JADVAL</span> Quyi va yuqori butun qism funksiyalarining foydali xossalari.</strong><br />
(<span class="math inline"><em>n</em></span> butun son, <span class="math inline"><em>x</em></span> haqiqiy son)<br />
</p>
<hr />
<table>
<tbody>
<tr class="odd">
<td style="text-align: left;">(1a)</td>
<td style="text-align: left;"><span class="math inline">⌊<em>x</em>⌋ = <em>n</em></span> faqat va faqat agar <span class="math inline"><em>n</em> ≤ <em>x</em> &lt; <em>n</em> + 1</span> bo’lsa</td>
</tr>
<tr class="even">
<td style="text-align: left;">(1b)</td>
<td style="text-align: left;"><span class="math inline">⌈<em>x</em>⌉ = <em>n</em></span> faqat va faqat agar <span class="math inline"><em>n</em> − 1 &lt; <em>x</em> ≤ <em>n</em></span> bo’lsa</td>
</tr>
<tr class="odd">
<td style="text-align: left;">(1c)</td>
<td style="text-align: left;"><span class="math inline">⌊<em>x</em>⌋ = <em>n</em></span> faqat va faqat agar <span class="math inline"><em>x</em> − 1 &lt; <em>n</em> ≤ <em>x</em></span> bo’lsa</td>
</tr>
<tr class="even">
<td style="text-align: left;">(1d)</td>
<td style="text-align: left;"><span class="math inline">⌈<em>x</em>⌉ = <em>n</em></span> faqat va faqat agar <span class="math inline"><em>x</em> ≤ <em>n</em> &lt; <em>x</em> + 1</span> bo’lsa</td>
</tr>
<tr class="odd">
<td style="text-align: left;">(2)</td>
<td style="text-align: left;"><span class="math inline"><em>x</em> − 1 &lt; ⌊<em>x</em>⌋ ≤ <em>x</em> ≤ ⌈<em>x</em>⌉ &lt; <em>x</em> + 1</span></td>
</tr>
<tr class="even">
<td style="text-align: left;">(3a)</td>
<td style="text-align: left;"><span class="math inline">⌊ − <em>x</em>⌋ =  − ⌈<em>x</em>⌉</span></td>
</tr>
<tr class="odd">
<td style="text-align: left;">(3b)</td>
<td style="text-align: left;"><span class="math inline">⌈ − <em>x</em>⌉ =  − ⌊<em>x</em>⌋</span></td>
</tr>
<tr class="even">
<td style="text-align: left;">(4a)</td>
<td style="text-align: left;"><span class="math inline">⌊<em>x</em> + <em>n</em>⌋ = ⌊<em>x</em>⌋ + <em>n</em></span></td>
</tr>
<tr class="odd">
<td style="text-align: left;">(4b)</td>
<td style="text-align: left;"><span class="math inline">⌈<em>x</em> + <em>n</em>⌉ = ⌈<em>x</em>⌉ + <em>n</em></span></td>
</tr>
</tbody>
</table>

</figure>

Ushbu jadvaldagi har bir xossani quyi va yuqori butun qism funksiyalarining ta’riflari yordamida isbotlash mumkin. (1a), (1b), (1c) va (1d) xossalar bevosita ushbu ta’riflardan kelib chiqadi. Masalan, (1a) xossa shuni ta’kidlaydiki, faqat va faqat agar $n$ butun soni $x$ dan kichik yoki unga teng bo’lsa va $n + 1$ esa $x$ dan katta bo’lsagina $\lfloor x \rfloor = n$ bo’ladi. Bu $n$ ning $x$ dan oshmaydigan eng katta butun son bo’lishini anglatadi va u $\lfloor x \rfloor = n$ ning ta’rifidir. (1b), (1c) va (1d) xossalarni ham xuddi shunday isbotlash mumkin. Biz (4a) xossani to’g’ridan-to’g’ri isbotlash orqali isbotlaymiz.

*Isbot.* $\lfloor x \rfloor = m$ deb faraz qilaylik, bu yerda $m$ butun son. (1a) xossaga ko’ra, $m \le x < m + 1$ ekanligi kelib chiqadi. Ushbu ikkita tengsizlik zanjiridagi uchala miqdorga $n$ ni qo’shish $m + n \le x + n < m + n + 1$ ekanligini ko’rsatadi. Yana (1a) xossadan foydalanib, biz $\lfloor x + n \rfloor = m + n = \lfloor x \rfloor + n$ ekanligini ko’ramiz. Bu isbotni yakunlaydi. Boshqa xossalarning isbotlari mashq sifatida qoldirildi.

Quyi va yuqori butun qism funksiyalari 9.1-jadvalda ko’rsatilganlaridan tashqari yana ko’plab foydali xossalarga ega. Shuningdek, ushbu funksiyalar haqida to’g’riga o’xshab ko’rinadigan, lekin aslida noto’g’ri bo’lgan ko’plab tasdiqlar ham mavjud. Biz quyi va yuqori butun qism funksiyalari haqidagi tasdiqlarni 31 va 32-misollarda ko’rib chiqamiz.

Quyi butun qism funksiyasi haqidagi tasdiqlarni ko’rib chiqishda foydali yondashuv bu $x = n + \epsilon$ deb olishdir, bu yerda $n = \lfloor x \rfloor$ butun son, va $\epsilon$, $x$ ning kasr qismi, $0 \le \epsilon < 1$ tengsizlikni qanoatlantiradi. Shunga o’xshab, yuqori butun qism funksiyasi haqidagi tasdiqlarni ko’rib chiqishda $x = n - \epsilon$ deb yozish foydalidir, bu yerda $n = \lceil x \rceil$ butun son va $0 \le \epsilon < 1$.

<a id="M09-L-EX-9.1-31"></a>
**MISOL 31**

Agar $x$ haqiqiy son bo’lsa, $\lfloor 2x \rfloor = \lfloor x \rfloor + \lfloor x + \frac{1}{2} \rfloor$ ekanligini isbotlang.

*****Yechim:***** Ushbu tasdiqni isbotlash uchun biz $x = n + \epsilon$ deb olamiz, bu yerda $n$ butun son va $0 \le \epsilon < 1$. $\epsilon$ ning $\frac{1}{2}$ dan kichikligi yoki unga teng va kattaligiga qarab ikkita holatni ko’rib chiqishimiz kerak. (Nima uchun aynan shu ikkita holatni tanlaganimiz isbot davomida aniq bo’ladi.)

Dastlab, $0 \le \epsilon < \frac{1}{2}$ bo’lgan holatni ko’rib chiqamiz. Bu holatda, $2x = 2n + 2\epsilon$ va $\lfloor 2x \rfloor = 2n$ bo’ladi, chunki $0 \le 2\epsilon < 1$. Shunga o’xshab, $x + \frac{1}{2} = n + (\frac{1}{2} + \epsilon)$, demak, $\lfloor x + \frac{1}{2} \rfloor = n$, chunki $0 < \frac{1}{2} + \epsilon < 1$. Natijada, $\lfloor 2x \rfloor = 2n$ va $\lfloor x \rfloor + \lfloor x + \frac{1}{2} \rfloor = n + n = 2n$ bo’ladi.

Endi, $\frac{1}{2} \le \epsilon < 1$ bo’lgan holatni ko’rib chiqamiz. Bu holatda, $2x = 2n + 2\epsilon = (2n + 1) + (2\epsilon - 1)$ bo’ladi. $0 \le 2\epsilon - 1 < 1$ bo’lganligi sababli, bundan $\lfloor 2x \rfloor = 2n + 1$ kelib chiqadi. $\lfloor x + \frac{1}{2} \rfloor = \lfloor n + (\frac{1}{2} + \epsilon) \rfloor = \lfloor n + 1 + (\epsilon - \frac{1}{2}) \rfloor$ va $0 \le \epsilon - \frac{1}{2} < 1$ bo’lgani uchun, $\lfloor x + \frac{1}{2} \rfloor = n + 1$ kelib chiqadi. Natijada, $\lfloor 2x \rfloor = 2n + 1$ va $\lfloor x \rfloor + \lfloor x + \frac{1}{2} \rfloor = n + (n + 1) = 2n + 1$ bo’ladi. Bu isbotni yakunlaydi.

---

<a id="M09-L-EX-9.1-32"></a>
**MISOL 32**

Barcha haqiqiy $x$ va $y$ sonlar uchun $\lceil x + y \rceil = \lceil x \rceil + \lceil y \rceil$ ekanligini isbotlang yoki inkor eting.

*****Yechim:***** Garchi bu tasdiq mantiqiy tuyulsa-da, u noto’g’ri. Bunga $x = \frac{1}{2}$ va $y = \frac{1}{2}$ qiymatlar qarshi misol bo’la oladi. Bu qiymatlar bilan biz $\lceil x + y \rceil = \lceil \frac{1}{2} + \frac{1}{2} \rceil = \lceil 1 \rceil = 1$ ni topamiz, lekin $\lceil x \rceil + \lceil y \rceil = \lceil \frac{1}{2} \rceil + \lceil \frac{1}{2} \rceil = 1 + 1 = 2$.

---

Matn davomida ishlatiladigan ba’zi turdagi funksiyalar mavjud. Bularga ko’phadli, logarifmik va ko’rsatkichli funksiyalar kiradi. Bu funksiyalarning xossalari matematik analiz kursidan ma’lum. Ushbu kursda $\log x$ belgisi $x$ ning 2 asosli logarifmini ifodalash uchun ishlatiladi, chunki biz odatda logarifmlar uchun 2 asosidan foydalanamiz. Biz 1 dan katta har qanday haqiqiy son bo’lgan $b$ asosli logarifmlarni $\log_b x$ orqali, natural logarifmni esa $\ln x$ orqali belgilaymiz.

Matn davomida biz ishlatadigan yana bir funksiya bu $f(n) = n!$ kabi belgilanuvchi **faktorial funksiya** $f: \mathbb{N} \to \mathbb{Z}^+$ hisoblanadi. $f(n) = n!$ ning qiymati dastlabki $n$ ta musbat butun sonlarning ko’paytmasiga teng, ya’ni $f(n) = 1 \cdot 2 \cdots (n - 1) \cdot n$ [va $f(0) = 0! = 1$].

<a id="M09-L-EX-9.1-33"></a>
**MISOL 33**

Bizda $f(1) = 1! = 1$, $f(2) = 2! = 1 \cdot 2 = 2$, $f(6) = 6! = 1 \cdot 2 \cdot 3 \cdot 4 \cdot 5 \cdot 6 = 720$ va $f(20) = 1 \cdot 2 \cdot 3 \cdot 4 \cdot 5 \cdot 6 \cdot 7 \cdot 8 \cdot 9 \cdot 10 \cdot 11 \cdot 12 \cdot 13 \cdot 14 \cdot 15 \cdot 16 \cdot 17 \cdot 18 \cdot 19 \cdot 20 = 2\,432\,902\,008\,176\,640\,000$.

---

33-misol shuni ko’rsatadiki, faktorial funksiya $n$ o’sishi bilan juda tez o’sadi. Faktorial funksiyaning tez o’sishi oliy matematikadagi Stirling formulasi orqali yanada oydinlashadi, u bizga $n! \sim \sqrt{2\pi n}(n/e)^n$ ekanligini aytadi. Bu yerda biz $f(n) \sim g(n)$ belgisidan foydalandik, bu $n$ cheksiz o’sganda $f(n)/g(n)$ nisbat 1 ga yaqinlashishini anglatadi (ya’ni, $\lim_{n \to \infty} f(n)/g(n) = 1$). $\sim$ belgisi "asimptotik" deb o’qiladi. Stirling formulasi XVIII asr shotland matematigi Jeyms Stirling sharafiga nomlangan.

**JEYMS STIRLING (1692–1770)**

Jeyms Stirling Shotlandiyaning Stirling shahri yaqinida tug’ilgan. Uning oilasi Britaniya tojiga muqobil sifatida Styuartlarning Yakobitlar harakatini kuchli qo’llab-quvvatlagan. Jeyms haqida ma’lum bo’lgan birinchi ma’lumot shuki, u 1711-yilda stipendiya asosida Oksforddagi Balliol kollejiga o’qishga kirdi. Biroq, keyinchalik u Britaniya tojiga qasamyod qilishdan bosh tortgani uchun stipendiyadan mahrum bo’ldi. Birinchi Yakobitlar isyoni 1715-yilda bo’lib o’tdi va Stirling isyonchilar bilan aloqa qilganlikda ayblandi. Unga Qirol Georgni haqorat qilganlik aybi qo’yildi, biroq u bu ayblovlardan oqlandi. Siyosiy qarashlari tufayli Oksfordni bitira olmagan bo’lsa-da, u u yerda bir necha yil qoldi. Stirling 1717-yilda Nyutonning tekis egri chiziqlar ustidagi ishlarini kengaytiruvchi o’zining birinchi asarini nashr etdi. U Venetsiyaga sayohat qildi, u yerda unga matematika kafedrasi va’da qilingan edi, ammo bu tayinlanish afsuski amalga oshmadi. Shunga qaramay, Stirling o’zining matematik ishlarini davom ettirib, Venetsiyada qoldi. U 1721-yilda Paduya universitetida tahsil oldi va 1722-yilda Glazgoga qaytib keldi. Ko’rinishidan, Stirling Italiya shisha sanoati sirlarini o’rgangach, Italiya shishasozlarining o’z sirlarini himoya qilish maqsadida uni o’ldirishga qaratilgan harakatlaridan qochib, Italiyani tark etgan.

1724-yil oxirida Stirling Londonga ko’chib o’tdi va u yerda 10 yil matematika o’qituvchisi bo’lib ishladi hamda ilmiy izlanishlar bilan faol shug’ullandi. 1730-yilda u o’zining eng muhim asari – *Methodus Differentialis* ni nashr etdi, unda cheksiz qatorlar, yig’indilar, interpolyatsiya va kvadraturaga oid natijalar keltirilgan. Aynan shu kitobda uning $n!$ uchun asimptotik formulasi keltirilgan. Stirling, shuningdek, tortishish kuchi va Yerning shakli ustida ham ishladi; u Yerning yassilangan sferoid ekanligini ta’kidladi, ammo buni isbotlamadi. Stirling 1735-yilda Shotlandiya kon kompaniyasi menejeri etib tayinlangach, Shotlandiyaga qaytib keldi. U bu vazifada juda muvaffaqiyatli ishladi va hatto kon shaxtalarini shamollatish bo’yicha maqola ham chop etdi. U matematika sohasidagi tadqiqotlarini davom ettirdi, ammo konchilik sohasida ishlagan yillarida uning sur’ati pasaydi. Stirling, shuningdek, Klayd daryosini kema qatnoviga moslashtirish uchun bir qator shlyuzlar yaratish maqsadida daryoni o’rganganligi bilan ham tanilgan. 1752-yilda Glazgo fuqarolari bu mehnati uchun unga kumush choydish sovg’a qilishdi.

### 9.1.6 Qisman funksiyalar <a id="M09-L-9.1.6"></a>

Funksiyani hisoblash uchun mo’ljallangan dastur ushbu funksiyaning sohasidagi barcha elementlar uchun funksiyaning to’g’ri qiymatini chiqarmasligi mumkin. Masalan, dastur to’g’ri qiymat chiqarmasligining sababi funksiyani hisoblash cheksiz siklga yoki to’lib ketishga olib kelishi mumkin. Xuddi shunday, mavhum matematikada biz ko’pincha haqiqiy sonlarning faqat bir qism to’plami uchun aniqlangan funksiyalarni, masalan, $1/x$, $\sqrt{x}$ va $\arcsin(x)$ kabi funksiyalarni muhokama qilishni xohlaymiz. Shuningdek, farzandi yo’q er-xotinlar uchun aniqlanmagan “eng kichik farzand” funksiyasi yoki Shimoliy qutb doirasidan yuqorida joylashgan ba’zi kunlar uchun aniqlanmagan “quyosh chiqish vaqti” kabi tushunchalardan foydalanishni xohlashimiz mumkin. Bunday vaziyatlarni o’rganish uchun biz qisman funksiya tushunchasidan foydalanamiz.

<a id="M09-L-DEF-9.1-13"></a>
> **Ta'rif 13.**
>
> $A$ to’plamdan $B$ to’plamga *qisman funksiya* $f$ — bu $A$ ning qism to’plamidagi (u $f$ ning *aniqlanish sohasi* deb ataladi) har bir $a$ elementga $B$ dagi yagona $b$ elementni mos qo’yishdir. $A$ va $B$ to’plamlar mos ravishda $f$ ning *sohasi* va *mos qiymatlar sohasi* deb ataladi. $f$ ning aniqlanish sohasiga kirmaydigan $A$ dagi elementlar uchun $f$ *aniqlanmagan* deymiz. Qachonki $f$ ning aniqlanish sohasi $A$ ga teng bo’lsa, $f$ ni *to’liq funksiya* deb ataymiz.
>


***Izoh:*** $f$ ning $A$ dan $B$ ga qisman funksiya ekanligini bildirish uchun biz $f : A \rightarrow B$ deb yozamiz. E’tibor bering, bu funksiyalar uchun ishlatiladigan belgilash bilan bir xil. Belgilash qo’llanilayotgan kontekst $f$ ning qisman funksiya yoki to’liq funksiya ekanligini aniqlaydi.

<a id="M09-L-EX-9.1-34"></a>
**MISOL 34**

$f(n) = \sqrt{n}$ bo’lgan $f : \mathbf{Z} \rightarrow \mathbf{R}$ funksiya $\mathbf{Z}$ dan $\mathbf{R}$ ga qisman funksiya bo’lib, uning aniqlanish sohasi manfiy bo’lmagan butun sonlar to’plamidir. E’tibor bering, manfiy butun sonlar uchun $f$ aniqlanmagan.

---

### 9.1.7 Mashqlar <a id="M09-L-9.1.7"></a>

1.  Agar quyidagilar o’rinli bo’lsa, nima uchun $f$ funksiya $\mathbf{R}$ dan $\mathbf{R}$ ga funksiya bo’lmaydi:

    1.  $f(x) = 1/x$?

    2.  $f(x) = \sqrt{x}$?

    3.  $f(x) = \pm\sqrt{(x^2 + 1)}$?

2.  Agar quyidagilar o’rinli bo’lsa, $f$ $\mathbf{Z}$ dan $\mathbf{R}$ ga funksiya ekanligini aniqlang:

    1.  $f(n) = \pm n$.

    2.  $f(n) = \sqrt{n^2 + 1}$.

    3.  $f(n) = 1/(n^2 - 4)$.

3.  Agar quyidagilar o’rinli bo’lsa, $f$ barcha bit satrlari to’plamidan butun sonlar to’plamiga funksiya ekanligini aniqlang:

    1.  $f(S)$ bu $S$ dagi 0 bitining o’rni bo’lsa.

    2.  $f(S)$ bu $S$ dagi 1 bitlarining soni bo’lsa.

    3.  $f(S)$ shunday eng kichik $i$ butun sonki, $S$ ning $i$-biti 1 ga teng va $S$ bo’sh satr (hech qanday bitga ega bo’lmagan satr) bo’lganida $f(S) = 0$ bo’lsa.

4.  Ushbu funksiyalarning aniqlanish va qiymatlar sohasini toping. E’tibor bering, har bir holatda aniqlanish sohasini topish uchun funksiya tomonidan qiymatlar biriktirilgan elementlar to’plamini aniqlang.

    1.  har bir manfiy bo’lmagan butun songa uning oxirgi raqamini mos qo’yuvchi funksiya

    2.  musbat butun songa undan keyingi eng katta butun sonni mos qo’yuvchi funksiya

    3.  bit satriga undagi birlar (1) sonini mos qo’yuvchi funksiya

    4.  bit satriga undagi bitlar sonini mos qo’yuvchi funksiya

5.  Ushbu funksiyalarning aniqlanish va qiymatlar sohasini toping. E’tibor bering, har bir holatda aniqlanish sohasini topish uchun funksiya tomonidan qiymatlar biriktirilgan elementlar to’plamini aniqlang.

    1.  har bir bit satriga satrdagi birlar sonidan nollar soni ayirmasini mos qo’yuvchi funksiya

    2.  har bir bit satriga ushbu satrdagi nollar sonining ikkilanganini mos qo’yuvchi funksiya

    3.  bit satri baytlarga (8 bitli bloklarga) bo’linganida ortib qolgan bitlar sonini mos qo’yuvchi funksiya

    4.  har bir musbat butun songa ushbu butun sondan oshmaydigan eng katta to’la kvadratni mos qo’yuvchi funksiya

6.  Ushbu funksiyalarning aniqlanish va qiymatlar sohasini toping.

    1.  musbat butun sonlarning har bir juftligiga juftlikning birinchi butun sonini mos qo’yuvchi funksiya

    2.  har bir musbat butun songa uning eng katta o’nlik raqamini mos qo’yuvchi funksiya

    3.  bit satriga satrdagi birlar sonidan nollar soni ayirmasini mos qo’yuvchi funksiya

    4.  har bir musbat butun songa ushbu butun sonning kvadrat ildizidan oshmaydigan eng katta butun sonni mos qo’yuvchi funksiya

    5.  bit satriga undagi eng uzun uzluksiz birlar ketma-ketligini mos qo’yuvchi funksiya

<!-- -->

7.  Ushbu funksiyalarning aniqlanish va qiymatlar sohasini toping.

    1.  musbat butun sonlarning har bir juftligiga ushbu ikki butun sonning kattasini (maksimumini) mos qo’yuvchi funksiya

    2.  har bir musbat butun songa ushbu butun sonning o’nlik raqamlari sifatida qatnashmaydigan 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 raqamlari sonini mos qo’yuvchi funksiya

    3.  bit satriga 11 bloki necha marta uchrashini mos qo’yuvchi funksiya

    4.  bit satriga satrdagi birinchi 1 ning tartib raqamini (pozitsiyasini) mos qo’yuvchi va faqat 0 lardan iborat bit satriga 0 qiymatini mos qo’yuvchi funksiya

8.  Quyidagi qiymatlarni toping.  

    |                                                                  |                                                                                              |
    |:-----------------------------------------------------------------|:---------------------------------------------------------------------------------------------|
    | **a)** $\lfloor 1.1 \rfloor$                                     | **b)** $\lceil 1.1 \rceil$                                                                   |
    | **c)** $\lfloor -0.1 \rfloor$                                    | **d)** $\lceil -0.1 \rceil$                                                                  |
    | **e)** $\lceil 2.99 \rceil$                                      | **f)** $\lceil -2.99 \rceil$                                                                 |
    | **g)** $\lfloor \frac{1}{2} + \lceil \frac{1}{2} \rceil \rfloor$ | **h)** $\lceil \lfloor \frac{1}{2} \rfloor + \lceil \frac{1}{2} \rceil + \frac{1}{2} \rceil$ |

9.  Quyidagi qiymatlarni toping.  

    |                                                                  |                                                                        |
    |:-----------------------------------------------------------------|:-----------------------------------------------------------------------|
    | **a)** $\lceil \frac{3}{4} \rceil$                               | **b)** $\lfloor \frac{7}{8} \rfloor$                                   |
    | **c)** $\lceil -\frac{3}{4} \rceil$                              | **d)** $\lfloor -\frac{7}{8} \rfloor$                                  |
    | **e)** $\lceil 3 \rceil$                                         | **f)** $\lfloor -1 \rfloor$                                            |
    | **g)** $\lfloor \frac{1}{2} + \lceil \frac{3}{2} \rceil \rfloor$ | **h)** $\lfloor \frac{1}{2} \cdot \lfloor \frac{5}{2} \rfloor \rfloor$ |

10. $\{a, b, c, d\}$ to’plamdan o’ziga o’tkazuvchi quyidagi funksiyalarning har biri birga-bir (inyektiv) ekanligini aniqlang.

    1.  $f(a) = b, f(b) = a, f(c) = c, f(d) = d$

    2.  $f(a) = b, f(b) = b, f(c) = d, f(d) = c$

    3.  $f(a) = d, f(b) = b, f(c) = c, f(d) = d$

11. 10-mashqdagi qaysi funksiyalar ustiga (suryektiv) o’tkazadi?

12. $\mathbf{Z}$ dan $\mathbf{Z}$ ga o’tkazuvchi quyidagi funksiyalarning har biri birga-bir (inyektiv) ekanligini aniqlang.  

    |                       |                                   |
    |:----------------------|:----------------------------------|
    | **a)** $f(n) = n - 1$ | **b)** $f(n) = n^2 + 1$           |
    | **c)** $f(n) = n^3$   | **d)** $f(n) = \lceil n/2 \rceil$ |

13. 12-mashqdagi qaysi funksiyalar ustiga (suryektiv) o’tkazadi?

14. Agar quyidagilar o’rinli bo’lsa, $f : \mathbf{Z} \times \mathbf{Z} \rightarrow \mathbf{Z}$ funksiya ustiga (suryektiv) ekanligini aniqlang:

    1.  $f(m, n) = 2m - n$.

    2.  $f(m, n) = m^2 - n^2$.

    3.  $f(m, n) = m + n + 1$.

    4.  $f(m, n) = |m| - |n|$.

    5.  $f(m, n) = m^2 - 4$.

<!-- -->

15. Agar quyidagilar o’rinli bo’lsa, $f : \mathbf{Z} \times \mathbf{Z} \rightarrow \mathbf{Z}$ funksiya ustiga (suryektiv) ekanligini aniqlang:

    1.  $f(m, n) = m + n$.

    2.  $f(m, n) = m^2 + n^2$.

    3.  $f(m, n) = m$.

    4.  $f(m, n) = |n|$.

    5.  $f(m, n) = m - n$.

16. Diskret matematika sinfidagi talabalar to’plamidan olingan ushbu funksiyalarni ko’rib chiqing. Qanday shartlarda funksiya birga-bir (inyektiv) bo’ladi, agar u talabaga quyidagilarni mos qo’ysa:

    1.  mobil telefon raqamini.

    2.  talaba guvohnomasi raqamini (ID).

    3.  sinfdagi yakuniy bahosini.

    4.  tug’ilib o’sgan shahrini.

<!-- -->

17. Maktabdagi o’qituvchilar to’plamidan olingan ushbu funksiyalarni ko’rib chiqing. Qanday shartlarda funksiya birga-bir (inyektiv) bo’ladi, agar u o’qituvchiga quyidagilarni mos qo’ysa:

    1.  ofisini (ish xonasini).

    2.  talabalarni ekskursiyaga olib boruvchi avtobuslar guruhidagi nazorat qilish uchun biriktirilgan avtobusni.

    3.  oylik maoshini.

    4.  ijtimoiy sug’urta raqamini.

18. 16-mashqdagi har bir funksiya uchun mos qiymatlar sohasini (kodomenini) ko’rsating. Siz ko’rsatgan mos qiymatlar sohasiga ega bo’lgan ushbu funksiyalarning har biri qanday shartlarda ustiga (suryektiv) o’tkazadi?

19. 17-mashqdagi har bir funksiya uchun mos qiymatlar sohasini ko’rsating. Siz ko’rsatgan mos qiymatlar sohasiga ega bo’lgan ushbu funksiyalarning har biri qanday shartlarda ustiga (suryektiv) o’tkazadi?

20. $\mathbf{N}$ dan $\mathbf{N}$ ga o’tkazuvchi quyidagi funksiyalarga misol keltiring:

    1.  birga-bir (inyektiv), lekin ustiga (suryektiv) emas.

    2.  ustiga (suryektiv), lekin birga-bir (inyektiv) emas.

    3.  ham ustiga (suryektiv), ham birga-bir (inyektiv) (lekin ayniyat funksiyasidan farqli).

    4.  na birga-bir (inyektiv), na ustiga (suryektiv).

21. Butun sonlar to’plamidan musbat butun sonlar to’plamiga o’tkazuvchi quyidagi xossalarga ega funksiya uchun aniq formulani keltiring:

    1.  birga-bir (inyektiv), lekin ustiga (suryektiv) emas.

    2.  ustiga (suryektiv), lekin birga-bir (inyektiv) emas.

    3.  birga-bir (inyektiv) va ustiga (suryektiv).

    4.  na birga-bir (inyektiv), na ustiga (suryektiv).

22. Quyidagi funksiyalarning har biri $\mathbf{R}$ dan $\mathbf{R}$ ga biyeksiyami yoki yo’qligini aniqlang.

    1.  $f(x) = -3x + 4$

    2.  $f(x) = -3x^2 + 7$

    3.  $f(x) = (x + 1)/(x + 2)$

    4.  $f(x) = x^5 + 1$

23. Quyidagi funksiyalarning har biri $\mathbf{R}$ dan $\mathbf{R}$ ga biyeksiyami yoki yo’qligini aniqlang.

    1.  $f(x) = 2x + 1$

    2.  $f(x) = x^2 + 1$

    3.  $f(x) = x^3$

    4.  $f(x) = (x^2 + 1)/(x^2 + 2)$

24. $f: \mathbf{R} \rightarrow \mathbf{R}$ va barcha $x \in \mathbf{R}$ uchun $f(x) > 0$ bo’lsin. $f(x)$ qat’iy o’suvchi bo’lishi faqat va faqat $g(x) = 1/f(x)$ funksiya qat’iy kamayuvchi bo’lganda o’rinli ekanligini ko’rsating.

25. $f: \mathbf{R} \rightarrow \mathbf{R}$ va barcha $x \in \mathbf{R}$ uchun $f(x) > 0$ bo’lsin. $f(x)$ qat’iy kamayuvchi bo’lishi faqat va faqat $g(x) = 1/f(x)$ funksiya qat’iy o’suvchi bo’lganda o’rinli ekanligini ko’rsating.

26. Haqiqiy sonlar to’plamidan o’ziga aniqlangan qat’iy o’suvchi funksiya birga-bir ekanligini isbotlang.

27. Haqiqiy sonlar to’plamidan o’ziga aniqlangan qat’iy kamayuvchi funksiya birga-bir ekanligini isbotlang.

28. $A$ chekli to’plam va $f : A \rightarrow A$ bo’lsin. $f$ birga-bir bo’lishi uchun uning ustiga bo’lishi zarur va yetarli ekanligini isbotlang.

29. $f(x)=2x+3$ va $g(x)=3x+2$ ($\mathbf{Z}\to\mathbf{Z}$) uchun $f\circ g$ va $g\circ f$ ni toping.

30. $f:\mathbf{R}\to\mathbf{R}$, $f(x)=-3x+4$ funksiyaning teskarisini toping va $f\circ f^{-1}=\iota_{\mathbf{R}}$ ekanligini tekshiring.

31. $f$ va $g$ biyeksiyalar bo’lsa, $f\circ g$ ham biyeksiya va $(f\circ g)^{-1}=g^{-1}\circ f^{-1}$ ekanligini isbotlang.

32. Har qanday $x$ haqiqiy son uchun $\lceil x\rceil - \lfloor x\rfloor$ ning qiymati $0$ yoki $1$ ekanligini isbotlang. Qachon $0$ ga teng?

33. $1$ gigabayt ($2^{30}$ bayt) ma’lumotni $1500$ baytli paketlarga bo’lib uzatish uchun nechta paket kerak?

## 9.2-§. Ketma-ketliklar va yig’indilar <a id="M09-L-9.2"></a>

### 9.2.1 Kirish <a id="M09-L-9.2.1"></a>

Ketma-ketliklar elementlarning tartiblangan ro’yxati bo’lib, diskret matematikada ko’p jihatdan qo’llaniladi. Masalan, keyingi mavzularda ko’rib chiqamizki, ular ayrim sanash muammolari yechimlarini ifodalash uchun ishlatilishi mumkin. Ular shuningdek kompyuter fanida ham muhim ma’lumotlar tuzilmasi hisoblanadi. Bizga diskret matematika o’rganishda ko’pincha ketma-ketlik hadlari yig’indisi bilan ishlash kerak bo’ladi. Ushbu bo’limda yig’indilarning belgisi, yig’indilarning asosiy xossalari va ba’zi maxsus turdagi ketma-ketliklarning hadlari yig’indisini hisoblash formulalari takrorlanadi.

Ketma-ketlikning hadlari uning har bir hadi uchun formula berish orqali aniqlanishi mumkin. Ushbu bo’limda ketma-ketlikning hadlarini ko’rsatishning yana bir usuli — rekurrent munosabatni tasvirlaymiz, u har bir hadni o’zidan oldingi hadlarning kombinatsiyasi sifatida ifodalaydi. Biz rekurrent munosabat orqali berilgan ketma-ketlik hadlari uchun yopiq formulani topishning iteratsiya deb ataluvchi bir usulini kiritamiz. Dastlabki bir nechta hadi berilganda ketma-ketlikni aniqlash diskret matematikadagi masalalarni yechishda foydali ko’nikma hisoblanadi. Buning uchun ba’zi maslahatlar, jumladan, Internetdagi foydali vosita — OEIS haqida ma’lumot beramiz.

### 9.2.2 Ketma-ketliklar <a id="M09-L-9.2.2"></a>

Ketma-ketlik — bu tartiblangan ro’yxatni ifodalash uchun ishlatiladigan diskret tuzilma. Masalan, $1, 2, 3, 5, 8$ — bu beshta haddan iborat ketma-ketlik bo’lib, $1, 3, 9, 27, 81, \dots , 3^n, \dots$ cheksiz ketma-ketlikdir.

<a id="M09-L-DEF-9.2-01"></a>
> **Ta'rif 1.**
>
> *Ketma-ketlik* — bu butun sonlar to’plamining qism to’plamidan (odatda $\{0, 1, 2, \dots\}$ to’plam yoki $\{1, 2, 3, \dots\}$ to’plam) $S$ to’plamga bo’lgan funksiyadir. Biz $n$ butun sonning aksini belgilash uchun $a_n$ belgisidan foydalanamiz. Biz $a_n$ ni ketma-ketlikning *hadi* deb ataymiz.
>


Biz ketma-ketlikni tasvirlash uchun $\{a_n\}$ belgisidan foydalanamiz. (E’tibor bering, $a_n$ $\{a_n\}$ ketma-ketlikning alohida hadini bildiradi). Shuni yodda tutingki, ketma-ketlik uchun $\{a_n\}$ belgisi to’plam belgisi bilan ziddiyatga keladi. Biroq, bu belgini qanday matnda ishlatishimiz qachon to’plamlar bilan va qachon ketma-ketliklar bilan ishlayotganimizni doimo aniq qilib beradi. Bundan tashqari, garchi biz ketma-ketlik belgisida $a$ harfini ishlatgan bo’lsak-da, ko’rib chiqilayotgan ketma-ketlikka qarab boshqa harflar yoki ifodalar ham ishlatilishi mumkin. Ya’ni, $a$ harfini tanlash ixtiyoriydir.

Biz ketma-ketliklarni ularning hadlarini indekslari o’sish tartibida sanab o’tish orqali tasvirlaymiz.

<a id="M09-L-EX-9.2-01"></a>
**MISOL 1**

$\{a_n\}$ ketma-ketlikni qaraymiz, bu yerda $$a_n = \frac{1}{n}.$$

Ushbu ketma-ketlikning $a_1$ dan boshlanadigan hadlari ro’yxati, ya’ni, $$a_1, a_2, a_3, a_4, \dots,$$ quyidagicha boshlanadi $$1, \frac{1}{2}, \frac{1}{3}, \frac{1}{4}, \dots \qquad {\blacktriangleleft}$$

---

<a id="M09-L-DEF-9.2-02"></a>
> **Ta'rif 2.**
>
> *Geometrik progressiya* — bu quyidagi ko’rinishdagi ketma-ketlikdir $$a, ar, ar^2, \dots, ar^n, \dots$$ bu yerda *boshlang’ich had* $a$ va *umumiy maxraj* $r$ haqiqiy sonlardir.
>


***Eslatma:*** Geometrik progressiya $f(x) = ar^x$ ko’rsatkichli funksiyaning diskret analogidir.

<a id="M09-L-EX-9.2-02"></a>
**MISOL 2**

$b_n = (-1)^n$ ga ega $\{b_n\}$, $c_n = 2 \cdot 5^n$ ga ega $\{c_n\}$, hamda $d_n = 6 \cdot (1/3)^n$ ga ega $\{d_n\}$ ketma-ketliklar geometrik progressiyalardir, ularning boshlang’ich hadlari va umumiy maxrajlari mos ravishda $1$ va $-1$, $2$ va $5$, hamda $6$ va $1/3$ ga teng, agar biz $n = 0$ dan boshlasak. $b_0, b_1, b_2, b_3, b_4, \dots$ hadlar ro’yxati quyidagicha boshlanadi $$1, -1, 1, -1, 1, \dots ;$$ $c_0, c_1, c_2, c_3, c_4, \dots$ hadlar ro’yxati quyidagicha boshlanadi $$2, 10, 50, 250, 1250, \dots ;$$ va $d_0, d_1, d_2, d_3, d_4, \dots$ hadlar ro’yxati quyidagicha boshlanadi $$6, 2, \frac{2}{3}, \frac{2}{9}, \frac{2}{27}, \dots \qquad {\blacktriangleleft}$$

---

<a id="M09-L-DEF-9.2-03"></a>
> **Ta'rif 3.**
>
> *Arifmetik progressiya* — bu quyidagi ko’rinishdagi ketma-ketlikdir $$a, a + d, a + 2d, \dots, a + nd, \dots$$ bu yerda *boshlang’ich had* $a$ va *umumiy ayirma* $d$ haqiqiy sonlardir.
>


***Eslatma:*** Arifmetik progressiya $f(x) = dx + a$ chiziqli funksiyaning diskret analogidir.

<a id="M09-L-EX-9.2-03"></a>
**MISOL 3**

$s_n = -1 + 4n$ ga ega $\{s_n\}$ va $t_n = 7 - 3n$ ga ega $\{t_n\}$ ketma-ketliklar arifmetik progressiyalardir, ularning boshlang’ich hadlari va umumiy ayirmalari mos ravishda $-1$ va $4$, hamda $7$ va $-3$ ga teng, agar biz $n = 0$ dan boshlasak. $s_0, s_1, s_2, s_3, \dots$ hadlar ro’yxati quyidagicha boshlanadi $$-1, 3, 7, 11, \dots,$$ va $t_0, t_1, t_2, t_3, \dots$ hadlar ro’yxati quyidagicha boshlanadi $$7, 4, 1, -2, \dots \qquad {\blacktriangleleft}$$

---

$a_1, a_2, \dots, a_n$ ko’rinishidagi ketma-ketliklar kompyuter fanida tez-tez ishlatiladi. Ushbu chekli ketma-ketliklar shuningdek **satrlar** (strings) deb ataladi. Bu satr $a_1 a_2 \dots a_n$ ko’rinishida ham belgilanadi. (Eslatib o’tamiz, bitlarning chekli ketma-ketliklari bo’lgan bit satrlari 1-mavzuda kiritilgan edi.) Satrning **uzunligi** bu satrdagi hadlar sonidir. Hech qanday hadga ega bo’lmagan satr $\lambda$ bilan belgilanadi va u **bo’sh satr** (empty string) deb ataladi. Bo’sh satrning uzunligi nolga teng.

<a id="M09-L-EX-9.2-04"></a>
**MISOL 4**

$abcd$ satri uzunligi to’rtga teng bo’lgan satrdir.

---

### 9.2.3 Rekurrent munosabatlar <a id="M09-L-9.2.3"></a>

1–3-misollarda biz ketma-ketliklarni ularning hadlari uchun ochiq formulalarni taqdim etish orqali aniqladik. Ketma-ketlikni berishning boshqa ko’plab usullari mavjud. Masalan, ketma-ketlikni aniqlashning yana bir usuli bitta yoki bir nechta boshlang’ich hadlarni hamda keyingi hadlarni ulardan oldingilari yordamida aniqlash qoidasini birgalikda taqdim etishdir.

<a id="M09-L-DEF-9.2-04"></a>
> **Ta'rif 4.**
>
> $\{a_n\}$ ketma-ketlik uchun *rekurrent munosabat* — bu barcha $n \ge n_0$ butun sonlar uchun $a_n$ ni ketma-ketlikning avvalgi bir yoki bir nechta hadlari, ya’ni $a_0, a_1, \dots, a_{n-1}$ orqali ifodalovchi tenglamadir, bu yerda $n_0$ manfiy bo’lmagan butun son. Agar ketma-ketlikning hadlari rekurrent munosabatni qanoatlantirsa, bu ketma-ketlik rekurrent munosabatning *yechimi* deb ataladi. (Rekurrent munosabat ketma-ketlikni *rekursiv aniqlaydi* deb ham yuritiladi. Biz bu muqobil terminologiyani keyingi mavzularda tushuntiramiz.)
>


<a id="M09-L-EX-9.2-05"></a>
**MISOL 5**

$\{a_n\}$ ketma-ketlik $n = 1, 2, 3, \dots$ uchun $a_n = a_{n-1} + 3$ rekurrent munosabatni qanoatlantirsin va $a_0 = 2$ deb faraz qilaylik. $a_1$, $a_2$ va $a_3$ nimaga teng?

***Yechim:*** Rekurrent munosabatdan ko’rinib turibdiki, $a_1 = a_0 + 3 = 2 + 3 = 5$. Bundan kelib chiqadiki, $a_2 = 5 + 3 = 8$ va $a_3 = 8 + 3 = 11$.

---

<a id="M09-L-EX-9.2-06"></a>
**MISOL 6**

$\{a_n\}$ ketma-ketlik $n = 2, 3, 4, \dots$ uchun $a_n = a_{n-1} - a_{n-2}$ rekurrent munosabatni qanoatlantirsin va $a_0 = 3$ hamda $a_1 = 5$ deb faraz qilaylik. $a_2$ va $a_3$ nimaga teng?

***Yechim:*** Rekurrent munosabatdan ko’ramizki, $a_2 = a_1 - a_0 = 5 - 3 = 2$ va $a_3 = a_2 - a_1 = 2 - 5 = -3$. Xuddi shunday usulda $a_4, a_5,$ va har bir keyingi hadni topishimiz mumkin.

---

Rekursiv aniqlangan ketma-ketlik uchun **boshlang’ich shartlar** rekurrent munosabat o’rinli bo’lishni boshlaydigan birinchi haddan oldingi hadlarni aniqlab beradi. Masalan, 5-misoldagi boshlang’ich shart $a_0 = 2$, 6-misoldagi boshlang’ich shartlar esa $a_0 = 3$ va $a_1 = 5$ dir. 7-mavzuda o’rganilgan matematik induksiyadan foydalanib shuni ko’rsatish mumkinki, rekurrent munosabat o’zining boshlang’ich shartlari bilan birgalikda yagona yechimni aniqlaydi.

Keyin, 12-asrda tug’ilgan italyan matematigi Fibonachchi sharafiga **Fibonachchi ketma-ketligi** deb ataluvchi, rekurrent munosabat orqali aniqlanadigan va juda foydali bo’lgan ketma-ketlikni kiritamiz. Biz bu ketma-ketlikni keyingi mavzularda chuqur o’rganamiz, u yerda uning ko’plab amaliyotlar uchun, jumladan, quyonlar populyatsiyasi o’sishini modellashtirish uchun nima sababdan muhim ekanligini ko’rib chiqamiz. Fibonachchi sonlari o’simlik va hayvonlar tuzilishida, masalan, kungaboqar urug’larining urug’donida joylashishida va kamerali nautilus chig’anog’ida tabiiy ravishda uchraydi.

<a id="M09-L-DEF-9.2-05"></a>
> **Ta'rif 5.**
>
> *Fibonachchi ketma-ketligi*, $f_0, f_1, f_2, \dots$, quyidagi boshlang’ich shartlar $f_0 = 0, f_1 = 1$ va $$f_n = f_{n-1} + f_{n-2}$$ rekurrent munosabat bilan $n = 2, 3, 4, \dots$ uchun aniqlanadi.
>


<a id="M09-L-EX-9.2-07"></a>
**MISOL 7**

$f_2, f_3, f_4, f_5$ va $f_6$ Fibonachchi sonlarini toping.

***Yechim:*** Fibonachchi ketma-ketligi uchun rekurrent munosabat shuni ko’rsatadiki, biz ketma-ket keluvchi hadlarni o’zidan oldingi ikkita hadni qo’shish orqali topamiz. Boshlang’ich shartlar $f_0 = 0$ va $f_1 = 1$ ekanligini ko’rsatganligi sababli, ta’rifdagi rekurrent munosabatdan foydalanib quyidagilarni topamiz: $$\begin{aligned}
f_2 &= f_1 + f_0 = 1 + 0 = 1, \\
f_3 &= f_2 + f_1 = 1 + 1 = 2, \\
f_4 &= f_3 + f_2 = 2 + 1 = 3, \\
f_5 &= f_4 + f_3 = 3 + 2 = 5, \\
f_6 &= f_5 + f_4 = 5 + 3 = 8.
\end{aligned}$$

---

<a id="M09-L-EX-9.2-08"></a>
**MISOL 8**

Faraz qilaylik, $\{a_n\}$ butun sonlar ketma-ketligi $a_n = n!$ sifatida aniqlangan bo’lsin, bu faktorial funksiyaning $n$ butun sondagi qiymati bo’lib, $n = 1, 2, 3, \dots$ ga teng. $n! = n((n - 1)(n - 2) \dots 2 \cdot 1) = n(n - 1)! = na_{n-1}$ bo’lganligi sababli, faktoriallar ketma-ketligi $a_1 = 1$ boshlang’ich shart bilan birgalikda $a_n = na_{n-1}$ rekurrent munosabatni qanoatlantirishini ko’ramiz.

---

Ketma-ketlikning hadlari uchun **yopiq formula** (closed formula) deb ataladigan aniq formulani topganimizda, biz rekurrent munosabatni boshlang’ich shartlar bilan birgalikda yechdik deb aytamiz.

<a id="M09-L-EX-9.2-09"></a>
**MISOL 9**

Har qanday manfiy bo’lmagan $n$ butun son uchun $a_n = 3n$ ga teng bo’lgan $\{a_n\}$ ketma-ketlik $n = 2, 3, 4, \dots$ uchun $a_n = 2a_{n-1} - a_{n-2}$ rekurrent munosabatning yechimi ekanligini aniqlang. Xuddi shu savolga $a_n = 2^n$ va $a_n = 5$ bo’lgan holatlar uchun ham javob bering.

***Yechim:*** Faraz qilaylik, har qanday manfiy bo’lmagan $n$ butun son uchun $a_n = 3n$ bo’lsin. Unda, $n \ge 2$ uchun quyidagini ko’ramiz: $2a_{n-1} - a_{n-2} = 2(3(n - 1)) - 3(n - 2) = 3n = a_n$. Shuning uchun, $a_n = 3n$ bo’lgan $\{a_n\}$ ketma-ketlik rekurrent munosabatning yechimidir.

Faraz qilaylik, har qanday manfiy bo’lmagan $n$ butun son uchun $a_n = 2^n$ bo’lsin. E’tibor bering, $a_0 = 1, a_1 = 2$ va $a_2 = 4$. $2a_1 - a_0 = 2 \cdot 2 - 1 = 3 \ne a_2$ bo’lganligi sababli, biz ko’ramizki, $a_n = 2^n$ bo’lgan $\{a_n\}$ ketma-ketlik rekurrent munosabatning yechimi emas.

Faraz qilaylik, har qanday manfiy bo’lmagan $n$ butun son uchun $a_n = 5$ bo’lsin. Unda $n \ge 2$ uchun ko’ramizki, $a_n = 2a_{n-1} - a_{n-2} = 2 \cdot 5 - 5 = 5 = a_n$. Shuning uchun, $a_n = 5$ bo’lgan $\{a_n\}$ ketma-ketlik rekurrent munosabatning yechimi hisoblanadi.

---

Rekurrent munosabatlarni yechish uchun ko’plab usullar ishlab chiqilgan. Bu yerda biz bir nechta misollar orqali iteratsiya deb nomlanuvchi to’g’ridan-to’g’ri usulni kiritamiz. Keyingi mavzularda biz rekurrent munosabatlarni chuqur o’rganamiz. O’sha mavzularda biz rekurrent munosabatlardan sanashga oid masalalarni yechishda qanday foydalanish mumkinligini ko’rsatamiz va ko’plab turli rekurrent munosabatlarni yechishda qo’llanilishi mumkin bo’lgan bir qancha kuchli usullarni taqdim etamiz.

<a id="M09-L-EX-9.2-10"></a>
**MISOL 10**

5-misoldagi rekurrent munosabat va boshlang’ich shartni yeching.

*****Yechim:***** Biz ketma-ketlik uchun yopiq formulani keltirib chiqarish maqsadida 5-misoldagi rekurrent munosabatni $a_0 = 2$ boshlang’ich shartdan boshlab, to $a_n$ ga yetguncha yuqoriga qarab ketma-ket qo’llashimiz mumkin. Ko’ramizki, $$\begin{aligned}
a_1 &= 2 + 3 \\
a_2 &= (2 + 3) + 3 = 2 + 3 \cdot 2 \\
a_3 &= (2 + 3 \cdot 2) + 3 = 2 + 3 \cdot 3 \\
&\;\;\vdots \\
a_n &= a_{n-1} + 3 = (2 + 3 \cdot (n - 1)) + 3 = 2 + 3n.
\end{aligned}$$

---

Shuningdek, xuddi shu formulani keltirib chiqarish uchun 5-misoldagi rekurrent munosabatni $a_n$ haddan boshlab, $a_0 = 2$ boshlang’ich shartga yetgunimizcha pastga qarab ketma-ket qo’llashimiz mumkin. Qadamlar quyidagicha: $$\begin{aligned}
a_n &= a_{n-1} + 3 \\
&= (a_{n-2} + 3) + 3 = a_{n-2} + 3 \cdot 2 \\
&= (a_{n-3} + 3) + 3 \cdot 2 = a_{n-3} + 3 \cdot 3 \\
&\;\;\vdots \\
&= a_1 + 3(n - 1) = (a_0 + 3) + 3(n - 1) = 2 + 3n.
\end{aligned}$$

Rekurrent munosabatning har bir iteratsiyasida, oldingi hadga 3 ni qo’shish orqali ketma-ketlikning keyingi hadini hosil qilamiz. Rekurrent munosabatning $n$ ta iteratsiyasidan so’ng $n$-hadni hosil qilamiz. Demak, $a_n$ ni hosil qilish uchun $a_0 = 2$ boshlang’ich hadga $3n$ ni qo’shdik. Bu bizga $a_n = 2 + 3n$ yopiq formulani beradi. Shuni ta’kidlash kerakki, bu ketma-ketlik arifmetik progressiyadir (5-misoldagi $a_1=5$, $a_2=8$, $a_3=11$ qiymatlar bilan mos).

10-misolda foydalanilgan usul **iteratsiya** deb ataladi. Biz rekurrent munosabatni iteratsiya qildik yoki takroran ishlatdik. Birinchi yondashuv **to’g’ri o’rniga qo’yish** (forward substitution) deb ataladi — biz boshlang’ich shartdan boshlab $a_n$ bilan tugovchi ketma-ket hadlarni topdik. Ikkinchi yondashuv **teskari o’rniga qo’yish** (backward substitution) deb ataladi, chunki biz $a_n$ dan boshladik va uni $a_0$ orqali ifodalagunga qadar ketma-ketlikning pasayib boruvchi hadlari orqali ifodalash uchun iteratsiya qildik. Shuni ta’kidlash kerakki, biz iteratsiyadan foydalanganda, asosan ketma-ketlikning hadlari uchun formulani taxmin qilamiz. Taxminimiz to’g’ri ekanligini isbotlash uchun biz matematik induksiyadan foydalanishimiz kerak, bu isbotlash usuli 7-mavzuda o’rganilgan.

Keyingi mavzularda biz rekurrent munosabatlar turli xil muammolarni modellashtirish uchun ishlatilishi mumkinligini ko’rsatamiz. Biz bu yerda murakkab foizni topish uchun rekurrent munosabatdan qanday foydalanishni ko’rsatadigan shunday misollardan birini keltiramiz.

<a id="M09-L-EX-9.2-11"></a>
**MISOL 11**

**Murakkab foiz** Faraz qilaylik, bir kishi bankdagi jamg’arma hisob raqamiga yillik 11% daromad keltiruvchi va foizlar har yili hisoblanadigan shartda \$10,000 qo’ydi. 30 yildan so’ng hisob raqamida qancha mablag’ bo’ladi?

***Yechim:*** Bu masalani yechish uchun $P_n$ bilan $n$ yildan so’ng hisob raqamidagi mablag’ miqdorini belgilaylik. $n$ yildan keyingi hisob raqamidagi mablag’ $n - 1$ yildagi mablag’ hamda $n$-yildagi foizning yig’indisiga teng bo’lganligi sababli, $\{P_n\}$ ketma-ketlik quyidagi rekurrent munosabatni qanoatlantirishini ko’ramiz $$P_n = P_{n-1} + 0.11P_{n-1} = (1.11)P_{n-1}.$$

Boshlang’ich shart $P_0 = 10\,000$.

$P_n$ uchun formulani topish maqsadida iterativ yondashuvdan foydalanishimiz mumkin. E’tibor bering, $$\begin{aligned}
P_1 &= (1.11)P_0 \\
P_2 &= (1.11)P_1 = (1.11)^2P_0 \\
P_3 &= (1.11)P_2 = (1.11)^3P_0 \\
&\;\;\vdots \\
P_n &= (1.11)P_{n-1} = (1.11)^nP_0.
\end{aligned}$$

$P_0 = 10\,000$ boshlang’ich shartni o’rniga qo’yganimizda, $P_n = 10\,000\cdot(1.11)^n$ formulasi hosil bo’ladi.

$P_n = 10\,000\cdot(1.11)^n$ formulaga $n = 30$ ni qo’yish shuni ko’rsatadiki, 30 yildan so’ng hisob raqamida quyidagi miqdorda mablag’ mavjud bo’ladi: $$P_{30} = 10\,000\cdot(1.11)^{30} \approx \$228\,922.97$$

---

### 9.2.4 Maxsus butun sonlar ketma-ketliklari <a id="M09-L-9.2.4"></a>

Diskret matematikadagi keng tarqalgan muammolardan biri ketma-ketlikni hosil qilish uchun yopiq formula, rekurrent munosabat yoki boshqa turdagi umumiy qoidani topishdir. Ba’zan muammoni hal qiluvchi ketma-ketlikning faqat bir nechta hadlari ma’lum bo’ladi; maqsad esa ketma-ketlikni aniqlashdir. Garchi ketma-ketlikning dastlabki bir nechta hadlari butun ketma-ketlikni to’liq aniqlamasa-da (chunki, dastlabki har qanday chekli to’plam bilan boshlanadigan cheksiz ko’p turli ketma-ketliklar mavjud), birinchi bir nechta hadlar sizga ketma-ketlikning mohiyati haqida asosli taxmin (faraz) qilishga yordam berishi mumkin. Ushbu farazni shakllantirganingizdan so’ng, sizda to’g’ri ketma-ketlik borligini tekshirishga harakat qilishingiz mumkin.

Ketma-ketlikning dastlabki hadlari berilganda mumkin bo’lgan formula, rekurrent munosabat yoki boshqa turdagi qoidani keltirib chiqarishga harakat qilayotganda, ushbu hadlardagi qonuniyatni topishga harakat qiling. Shuningdek, had qanday qilib o’zidan oldingilari orqali hosil qilingan bo’lishi mumkinligini aniqlashga harakat qiling. Siz o’zingizga ko’plab savollar berishingiz mumkin, lekin quyidagilar eng foydali savollardandir:

- Bir xil qiymatli takrorlanishlar bormi? Ya’ni, bir xil qiymat ketma-ket bir necha marta uchraydimi?

- Hadlar o’zidan oldingi hadlarga bir xil miqdorni yoki ketma-ketlikdagi o’rniga bog’liq bo’lgan miqdorni qo’shish orqali olinganmi?

- Hadlar o’zidan oldingi hadlarni ma’lum bir miqdorga ko’paytirish orqali olinganmi?

- Hadlar oldingi hadlarni ma’lum bir usulda birlashtirish orqali olinganmi?

- Hadlar orasida sikllar (takrorlanishlar) bormi?

<a id="M09-L-EX-9.2-12"></a>
**MISOL 12**

Quyidagi birinchi beshta hadi berilgan ketma-ketliklar uchun formulalar toping: (a) $1, 1/2, 1/4, 1/8, 1/16$ (b) $1, 3, 5, 7, 9$ (c) $1, -1, 1, -1, 1$.

***Yechim:*** (a) Biz maxrajlar 2 ning darajalari ekanligini payqaymiz. $n = 0, 1, 2, \dots$ uchun $a_n = 1/2^n$ bo’lgan ketma-ketlik mos keladi. Bu taklif qilinayotgan ketma-ketlik $a = 1$ va $r = 1/2$ bo’lgan geometrik progressiyadir.

\(b\) Biz har bir had o’zidan oldingisiga 2 ni qo’shish orqali olinganini ko’ramiz. $n = 0, 1, 2, \dots$ uchun $a_n = 2n + 1$ bo’lgan ketma-ketlik mos keladi. Bu taklif qilinayotgan ketma-ketlik $a = 1$ va $d = 2$ bo’lgan arifmetik progressiyadir.

\(c\) Hadlar 1 va $-1$ orasida almashinib turibdi. $n = 0, 1, 2, \dots$ uchun $a_n = (-1)^n$ bo’lgan ketma-ketlik mos keladi. Bu taklif qilinayotgan ketma-ketlik $a = 1$ va $r = -1$ bo’lgan geometrik progressiyadir.

---

13–15-misollar hadlar qanday tuzilganligini aniqlash uchun ketma-ketliklarni qanday tahlil qilish mumkinligini ko’rsatadi.

<a id="M09-L-EX-9.2-13"></a>
**MISOL 13**

Agar birinchi 10 ta had $1, 2, 2, 3, 3, 3, 4, 4, 4, 4$ bo’lsa, ketma-ketlik hadlarini qanday hosil qilishimiz mumkin?

***Yechim:*** Ushbu ketma-ketlikda 1 butun soni bir marta, 2 butun soni ikki marta, 3 butun soni uch marta va 4 butun soni to’rt marta uchraydi. Ushbu ketma-ketlikni hosil qilish uchun oqilona qoida shuki, $n$ butun soni aynan $n$ marta takrorlanadi, shuning uchun ketma-ketlikning keyingi beshta hadi hammasi 5, keyingi oltita hadi esa hammasi 6 bo’ladi va hokazo. Shu tarzda hosil qilingan ketma-ketlik mos keladigan taxmindir.

---

<a id="M09-L-EX-9.2-14"></a>
**MISOL 14**

Agar birinchi 10 ta had $5, 11, 17, 23, 29, 35, 41, 47, 53, 59$ bo’lsa, ketma-ketlik hadlarini qanday hosil qilishimiz mumkin?

***Yechim:*** E’tibor bering, ushbu ketma-ketlikning birinchi 10 ta hadining har biri birinchisidan keyin o’zidan oldingisiga 6 ni qo’shish orqali olingan. (Buni ketma-ket hadlar orasidagi ayirma 6 ekanligini payqash orqali ko’rishimiz mumkin.) Binobarin, $n$-hadni 5 dan boshlab, unga 6 ni jami $n - 1$ marta qo’shish orqali hosil qilish mumkin; ya’ni, $n$-had uchun oqilona taxmin $5 + 6(n - 1) = 6n - 1$ dir. (Bu $a = 5$ va $d = 6$ bo’lgan arifmetik progressiyadir.)

---

| **$n$-had** | **Dastlabki 10 ta had**                                      |
|:-----------:|:-------------------------------------------------------------|
|    $n^2$    | $1, 4, 9, 16, 25, 36, 49, 64, 81, 100, \dots$                |
|    $n^3$    | $1, 8, 27, 64, 125, 216, 343, 512, 729, 1000, \dots$         |
|    $n^4$    | $1, 16, 81, 256, 625, 1296, 2401, 4096, 6561, 10000, \dots$  |
|    $f_n$    | $1, 1, 2, 3, 5, 8, 13, 21, 34, 55, \dots$                    |
|    $2^n$    | $2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, \dots$            |
|    $3^n$    | $3, 9, 27, 81, 243, 729, 2187, 6561, 19683, 59049, \dots$    |
|    $n!$     | $1, 2, 6, 24, 120, 720, 5040, 40320, 362880, 3628800, \dots$ |

<a id="M09-L-EX-9.2-15"></a>
**MISOL 15**

Agar birinchi 10 ta had $1, 3, 4, 7, 11, 18, 29, 47, 76, 123$ bo’lsa, ketma-ketlik hadlarini qanday hosil qilishimiz mumkin?

***Yechim:*** E’tibor bering, ushbu ketma-ketlikning uchinchi hadidan boshlab har bir hadi o’zidan oldingi ikkita hadning yig’indisiga teng. Ya’ni, $4 = 3 + 1$, $7 = 4 + 3$, $11 = 7 + 4$ va hokazo. Binobarin, agar $L_n$ ushbu ketma-ketlikning $n$-hadi bo’lsa, biz ketma-ketlik $L_n = L_{n-1} + L_{n-2}$ rekurrent munosabati hamda $L_1 = 1$ va $L_2 = 3$ boshlang’ich shartlari (Fibonachchi ketma-ketligi bilan bir xil rekurrent munosabat, ammo boshqa boshlang’ich shartlar) bilan aniqlanadi deb taxmin qilamiz. Bu ketma-ketlik 19-asrda ushbu ketma-ketlikni va Fibonachchi ketma-ketligini o’rgangan fransuz matematigi Fransua Eduar Lyuka (François Édouard Lucas) sharafiga **Lyuka ketma-ketligi** (Lucas sequence) deb ataladi.

---

Ketma-ketlikni hosil qilish qoidasini topishning yana bir foydali usuli — qiziqish uyg’otayotgan ketma-ketlik hadlarini arifmetik progressiya, geometrik progressiya, mukammal kvadratlar, mukammal kublar va hokazo kabi ma’lum bo’lgan butun sonli ketma-ketliklar hadlari bilan solishtirishdir. Siz yodda tutishingiz kerak bo’lgan ba’zi ketma-ketliklarning dastlabki 10 ta hadi 9.2-jadvalda ko’rsatilgan. E’tibor bering, biz ushbu ketma-ketliklarni jadvalda shunday joylashtirdik-ki, har bir ketma-ketlikning hadlari ro’yxatdagi o’zidan oldingisiga qaraganda tezroq o’sib boradi. Ushbu hadlarning o’sish sur’atlari 10-mavzuda (funksiyalarning o’sishi) o’rganiladi.

**NIL SLOUN (1939-yilda tug’ilgan)**

Neil Sloane Melburn universitetida matematika va elektrotexnika fanlarini o’rgangan, so’ngra Avstraliya davlat telefon kompaniyasidan stipendiya olgan. U ko’plab telefon bilan bog’liq ishlarda, jumladan, yozgi ta’tilda telefon ustunlarini o’rnatishda ishlagan. O’qishni tamomlagandan so’ng, u 1969-yilda AQSHning Bell laboratoriyasida ishlay boshlaguncha turli sohalarda, jumladan, tarmoq dizayni, kodlash nazariyasi va sferalarni zich joylashtirish bo’yicha ishladi. 1962-yilda u AQSHga kelib, Kornell universitetida tahsil oldi. Uning fan nomzodlik (Ph.D.) dissertatsiyasi hozirda neyron tarmoqlari deb ataladigan soha bo’yicha edi. 2012-yilda nafaqaga chiqqunga qadar AT&T Labs laboratoriyasida ishlagan. Uning eng sevimli masalalaridan biri "o’pishish muammosi" (kissing problem) bo’lib, u $n$ o’lchamli fazoda markaziy sferaga bir vaqtning o’zida nechta bir xil o’lchamdagi sferalar tegishi mumkinligini o’rganadi.

Sloane Endryu Odlyzko bilan birgalikda 8 va 24 o’lchamli fazolarda "o’pishish sonlari" mos ravishda 240 va 196,560 ekanligini ko’rsatib berdi. Sloane’ning kitoblari orasida "Sferalarni joylashtirish, panjaralar va guruhlar" (Sphere Packings, Lattices and Groups) va "Butun sonli ketma-ketliklar ensiklopediyasi" (The Encyclopedia of Integer Sequences) mavjud bo’lib, oxirgisi mashhur OEIS veb-saytiga aylangan.

<a id="M09-L-EX-9.2-16"></a>
**MISOL 16**

Agar $\{a_n\}$ ketma-ketlikning dastlabki 10 ta hadi $1, 7, 25, 79, 241, 727, 2185, 6559, 19681, 59047$ bo’lsa, $a_n$ uchun oddiy formula faraz qiling.

***Yechim:*** Ushbu muammoga yondashish uchun biz dastlab ketma-ket keluvchi hadlar ayirmasini ko’rib chiqamiz, biroq unda qonuniyat ko’rinmaydi. Har bir had o’zidan oldingisining karralisimi yoki yo’qligini ko’rish uchun hadlar nisbatini hisoblaganimizda, bu nisbat o’zgarmas bo’lmasa-da, 3 ga juda yaqin ekanligini ko’ramiz. Shuning uchun, ushbu ketma-ketlik hadlari $3^n$ qatnashgan formula orqali hosil qilingan deb taxmin qilish o’rinli. Ushbu hadlarni $\{3^n\}$ ketma-ketlikning mos hadlari bilan solishtirganda, $n$-had tegishli 3 ning darajasidan 2 ga kam ekanligini payqaymiz. Biz $1 \le n \le 10$ uchun $a_n = 3^n - 2$ ekanligini ko’ramiz va ushbu formula barcha $n$ lar uchun o’rinli deb faraz qilamiz.

---

Butun sonli ketma-ketliklar diskret matematikaning juda keng sohalarida uchraydi. Biz duch kelgan yoki duch keladigan ketma-ketliklar qatoriga tub sonlar ketma-ketligi, $n$ ta diskret obyektni tartiblash usullari soni, $n$ ta diskli ,,Xanoy minorasi” jumboqini yechish uchun zarur bo’lgan harakatlar soni va $n$ oydan keyin oroldagi quyonlar soni kiradi.

Butun sonli ketma-ketliklar diskret matematikadan tashqari biologiya, muhandislik, kimyo va fizika kabi hayratlanarli darajada keng sohalarda, shuningdek, jumboqlarda uchraydi. 250,000 dan ortiq turli butun sonli ketma-ketliklarning (2017-yil holatiga ko’ra) ajoyib ma’lumotlar bazasini **On-Line Encyclopedia of Integer Sequences (OEIS)** saytidan topish mumkin. Ushbu ma’lumotlar bazasiga 1964-yilda Neil Sloane tomonidan asos solingan va hozirda OEIS jamg’armasi tomonidan yuritiladi. Ushbu ma’lumotlar bazasining so’nggi bosma nashri 1995-yilda chop etilgan bo’lib, hozirgi ensiklopediya o’sha kitobdan 900 baravar katta hajmni egallagan bo’lar edi. Siz OEIS veb-saytidagi dasturdan o’zingiz kiritgan dastlabki hadlarga mos keladigan ketma-ketliklarni topish uchun foydalanishingiz mumkin. Masalan, $1, 1, 2, 3, 5, 8$ ni kiritganingizda, OEIS ushbu sonlarni Fibonachchi ketma-ketligining hadlari sifatida aniqlaydi va ushbu ketma-ketlik qanday hosil bo’lishi haqida batafsil ma’lumot beradi.

### 9.2.5 Yig’indilar <a id="M09-L-9.2.5"></a>

Keyinchalik, biz ketma-ketlik hadlarining qo’shilishini ko’rib chiqamiz. Buning uchun biz **yig’indi belgilashini** (summation notation) kiritamiz. Biz dastlab $\{a_n\}$ ketma-ketlikning quyidagi hadlari yig’indisini ifodalash uchun ishlatiladigan belgilashni tavsiflashdan boshlaymiz: $$a_m, a_{m+1}, \dots, a_n$$

Biz quyidagi belgilashlardan foydalanamiz: $$\sum_{j=m}^{n} a_j, \quad \sum_{j=m}^{n} a_j, \quad \text{yoki} \quad \sum_{m \le j \le n} a_j$$

(bu yerda $j=m$ dan $j=n$ gacha $a_j$ ning yig’indisi deb o’qiladi) quyidagini ifodalash uchun xizmat qiladi: $$a_m + a_{m+1} + \dots + a_n.$$

Bu yerda $j$ o’zgaruvchisi **yig’indi indeksi** deb ataladi va o’zgaruvchi sifatida $j$ harfini tanlash ixtiyoriydir; ya’ni, biz istalgan boshqa harfni, masalan $i$ yoki $k$ ni ishlatishimiz mumkin edi. Ya’ni, belgilashda: $$\sum_{j=m}^{n} a_j = \sum_{i=m}^{n} a_i = \sum_{k=m}^{n} a_k.$$

Bu yerda yig’indi indeksi $m$ **quyi chegara**dan boshlanib, $n$ **yuqori chegara** bilan tugaydigan barcha butun sonlar bo’ylab o’tadi. Yig’indini belgilash uchun katta yunoncha sigma harfi, $\sum$, ishlatiladi.

Arifmetikaning odatiy qonunlari yig’indilar uchun ham amal qiladi. Masalan, agar $a$ va $b$ haqiqiy sonlar bo’lsa, bizda quyidagilar mavjud: $$\sum_{j=1}^{n} (ax_j + by_j) = a \sum_{j=1}^{n} x_j + b \sum_{j=1}^{n} y_j$$ bu yerda $x_1, x_2, \dots, x_n$ va $y_1, y_2, \dots, y_n$ haqiqiy sonlardir. (Biz bu yerda ushbu ayniyatning rasmiy isbotini keltirmaymiz. Bunday isbot 7-mavzuda o’rganilgan matematik induksiya yordamida tuzilishi mumkin. Isbot shuningdek qo’shish uchun kommutativlik va assotsiativlik qonunlaridan hamda qo’shishga nisbatan ko’paytirishning distributivlik qonunidan foydalanadi.)

Biz yig’indi belgilashiga doir ba’zi misollarni keltiramiz.

<a id="M09-L-EX-9.2-17"></a>
**MISOL 17**

$j=1, 2, 3, \dots$ uchun $a_j = 1/j$ bo’lgan $\{a_j\}$ ketma-ketlikning dastlabki 100 ta hadi yig’indisini ifodalash uchun yig’indi belgilashidan foydalaning.

***Yechim:*** Yig’indi indeksi uchun quyi chegara 1, yuqori chegara esa 100 ga teng. Biz bu yig’indini quyidagicha yozamiz: $$\sum_{j=1}^{100} \frac{1}{j}.$$

---

<a id="M09-L-EX-9.2-18"></a>
**MISOL 18**

$\sum_{j=1}^{5} j^2$ yig’indining qiymati nimaga teng?

***Yechim:*** Bizda quyidagilar mavjud: $$\sum_{j=1}^{5} j^2 = 1^2 + 2^2 + 3^2 + 4^2 + 5^2$$ $$= 1 + 4 + 9 + 16 + 25$$ $$= 55.$$

---

<a id="M09-L-EX-9.2-19"></a>
**MISOL 19**

$\sum_{k=4}^{8} (-1)^k$ yig’indining qiymati nimaga teng?

***Yechim:*** Bizda quyidagilar mavjud: $$\sum_{k=4}^{8} (-1)^k = (-1)^4 + (-1)^5 + (-1)^6 + (-1)^7 + (-1)^8$$ $$= 1 + (-1) + 1 + (-1) + 1$$ $$= 1.$$

---

Ba’zan yig’indida yig’indi indeksini surish (o’zgartirish) foydali bo’ladi. Bu ko’pincha ikkita yig’indini qo’shish kerak bo’lganda, lekin ularning yig’indi indekslari mos kelmaganda amalga oshiriladi. Yig’indi indeksini surishda, mos keladigan yig’indida tegishli o’zgarishlarni amalga oshirish muhimdir. Bu 20-misolda tasvirlangan.

<a id="M09-L-EX-9.2-20"></a>
**MISOL 20**

Faraz qilaylik, bizda quyidagi yig’indi bor: $$\sum_{j=1}^{5} j^2$$ lekin biz yig’indi indeksini 1 dan 5 gacha emas, balki 0 dan 4 gacha bo’lishini xohlaymiz. Buni amalga oshirish uchun $k = j - 1$ deb olamiz. U holda yangi yig’indi indeksi 0 dan ($j=1$ bo’lganda $k = 1 - 1 = 0$ bo’lganligi sababli) 4 gacha ($j=5$ bo’lganda $k = 5 - 1 = 4$ bo’lganligi sababli) o’zgaradi va $j^2$ hadi $(k + 1)^2$ ga aylanadi. Shunday qilib, $$\sum_{j=1}^{5} j^2 = \sum_{k=0}^{4} (k + 1)^2.$$

Har ikkala yig’indi ham $1 + 4 + 9 + 16 + 25 = 55$ ga teng ekanligini osongina tekshirish mumkin.

---

**TEOREMA 1** Agar $a$ va $r$ haqiqiy sonlar hamda $r \neq 0$ bo’lsa, u holda $$\sum_{j=0}^{n} ar^j =
\begin{cases}
\dfrac{ar^{n+1} - a}{r - 1} & \text{agar } r \neq 1 \\
(n + 1)a & \text{agar } r = 1.
\end{cases}$$

*Isbot.* Faraz qilaylik, $$S_n = \sum_{j=0}^{n} ar^j.$$ $S_n$ ni hisoblash uchun dastlab tenglikning ikkala tomonini $r$ ga ko’paytiramiz va hosil bo’lgan yig’indini quyidagicha almashtiramiz: $$\begin{aligned}
rS_n &= r \sum_{j=0}^{n} ar^j \\
&= \sum_{j=0}^{n} ar^{j+1} && \text{(distributivlik)} \\
&= \sum_{k=1}^{n+1} ar^k && \text{($k = j + 1$)} \\
&= \Bigl( \sum_{k=0}^{n} ar^k \Bigr) + (ar^{n+1} - a) && \text{($k=n+1$ va $k=0$ hadlar)} \\
&= S_n + (ar^{n+1} - a).
\end{aligned}$$

Ushbu tengliklardan ko’rinib turibdiki, $$rS_n = S_n + (ar^{n+1} - a).$$

$S_n$ ga nisbatan yechish shuni ko’rsatadiki, agar $r \neq 1$ bo’lsa, u holda $$S_n = \frac{ar^{n+1} - a}{r - 1}.$$

Agar $r = 1$ bo’lsa, u holda $S_n = \sum_{j=0}^{n} ar^j = \sum_{j=0}^{n} a = (n + 1)a.$

<a id="M09-L-EX-9.2-21"></a>
**MISOL 21**

Ikki karrali yig’indilar ko’plab sohalarda (masalan, kompyuter dasturlaridagi ichma-ich sikllarni tahlil qilishda) uchraydi. Ikki karrali yig’indiga misol: $$\sum_{i=1}^{4} \sum_{j=1}^{3} ij.$$

Ikki karrali yig’indini hisoblash uchun, avval ichki yig’indini yoyib chiqamiz va keyin tashqi yig’indini hisoblashni davom ettiramiz: $$\begin{aligned}
\sum_{i=1}^{4} \sum_{j=1}^{3} ij &= \sum_{i=1}^{4} (i + 2i + 3i) \\
&= \sum_{i=1}^{4} 6i \\
&= 6 + 12 + 18 + 24 = 60.
\end{aligned}$$

---

Biz shuningdek funksiyaning barcha qiymatlarini yoki indekslangan to’plam hadlarini qo’shish uchun yig’indi belgisidan foydalanishimiz mumkin, bu yerda yig’indi indeksi to’plamdagi barcha qiymatlar bo’ylab o’tadi. Ya’ni, biz quyidagicha yozamiz: $$\sum_{s \in S} f(s)$$ bu $S$ to’plamning barcha $s$ a’zolari uchun $f(s)$ qiymatlarining yig’indisini ifodalaydi.

<a id="M09-L-EX-9.2-22"></a>
**MISOL 22**

$\sum_{s \in \{0,2,4\}} s$ yig’indining qiymati nimaga teng?

***Yechim:*** $\sum_{s \in \{0,2,4\}} s$ yozuvi $\{0, 2, 4\}$ to’plamining barcha a’zolari uchun $s$ qiymatlarining yig’indisini anglatganligi sababli, quyidagiga ega bo’lamiz: $$\sum_{s \in \{0,2,4\}} s = 0 + 2 + 4 = 6.$$

---

Ma’lum yig’indilar diskret matematika davomida takroran uchrab turadi. Bunday yig’indilar uchun formulalar to’plamiga ega bo’lish foydali bo’lishi mumkin; 9.3-jadvalda ko’p uchraydigan yig’indilar uchun kichik formulalar jadvali keltirilgan.

Biz ushbu jadvaldagi birinchi formulani 1-teoremada keltirib chiqardik. Keyingi uchta formula bizga dastlabki $n$ ta musbat butun sonlar yig’indisini, ularning kvadratlari yig’indisini va kublari yig’indisini beradi. Ushbu uchta formula ko’plab turli usullar bilan keltirib chiqarilishi mumkin (mashqlarga qarang). Shuningdek, shuni ta’kidlash kerakki, ushbu formulalarning har biri, bir marta ma’lum bo’lgandan so’ng, 7-mavzuda o’rganilgan matematik induksiya yordamida isbotlanishi mumkin. Jadvaldagi oxirgi ikkita formula cheksiz qatorlarga tegishli bo’lib, ular tez orada muhokama qilinadi.

23-misol 9.3-jadvaldagi formulalar qanchalik foydali bo’lishi mumkinligini tasvirlaydi.

<a id="M09-L-EX-9.2-23"></a>
**MISOL 23**

$\sum_{k=50}^{100} k^2$ yig’indini toping.

***Yechim:*** Dastlab shuni e’tiborga olingki, $\sum_{k=1}^{100} k^2 = \sum_{k=1}^{49} k^2 + \sum_{k=50}^{100} k^2$ bo’lganligi sababli, bizda quyidagilar mavjud: $$\sum_{k=50}^{100} k^2 = \sum_{k=1}^{100} k^2 - \sum_{k=1}^{49} k^2.$$ 9.3-jadvaldagi $\sum_{k=1}^{n} k^2 = n(n+1)(2n+1)/6$ formuladan foydalanib, quyidagini olamiz: $$\begin{aligned}
\sum_{k=50}^{100} k^2 &= \frac{100 \cdot 101 \cdot 201}{6} - \frac{49 \cdot 50 \cdot 99}{6}\\ &= 338\,350 - 40\,425 = 297\,925. \qquad {\blacktriangleleft}
\end{aligned}$$

---

| **Yig’indi**                            | **Yopiq ko’rinishi**                    |
|:----------------------------------------|:----------------------------------------|
| $\sum_{k=0}^{n} ar^k \quad (r \neq 0)$  | $\dfrac{ar^{n+1} - a}{r - 1}, r \neq 1$ |
| $\sum_{k=1}^{n} k$                      | $\dfrac{n(n + 1)}{2}$                   |
| $\sum_{k=1}^{n} k^2$                    | $\dfrac{n(n + 1)(2n + 1)}{6}$           |
| $\sum_{k=1}^{n} k^3$                    | $\dfrac{n^2(n + 1)^2}{4}$               |
| $\sum_{k=0}^{\infty} x^k, |x| < 1$      | $\dfrac{1}{1 - x}$                      |
| $\sum_{k=1}^{\infty} kx^{k-1}, |x| < 1$ | $\dfrac{1}{(1 - x)^2}$                  |

### 9.2.6 Mashqlar <a id="M09-L-9.2.6"></a>

1.  $a_n$ ketma-ketlikning $a_0, a_1, a_2, a_3$ hadlarini toping: a) $a_n = 2^n + 1$;  b) $a_n = (n+1)^{n+1}$;  c) $a_n = \lfloor n/2 \rfloor$;  d) $a_n = \lfloor n/2 \rfloor + \lceil n/2 \rceil$.

2.  Quyidagi ketma-ketliklarning dastlabki to’rtta hadini toping: a) $a_n = 6a_{n-1}$, $a_0 = 2$;  b) $a_n = a_{n-1}^2$, $a_1 = 2$;  c) $a_n = a_{n-1} + 3a_{n-2}$, $a_0 = 1$, $a_1 = 2$;  d) $a_n = na_{n-1} + n^2a_{n-2}$, $a_0 = 1$, $a_1 = 1$.

3.  $a_n = -2a_{n-1}$, $a_0 = -1$ rekurrent munosabatni iteratsiya usulida yeching.

4.  $a_n = a_{n-1} + n$, $a_0 = 0$ rekurrent munosabatni yeching va natijani 7-mavzudagi formula bilan solishtiring.

5.  $a_n = 3a_{n-1} + 2$, $a_0 = 1$ uchun $a_n = 2\cdot 3^n - 1$ yechim ekanligini tekshiring.

6.  Har bir ketma-ketlik uchun oddiy formula yoki qoida taklif qiling: a) $3, 6, 11, 18, 27, 38, 51, 66, 83, 102$;  b) $7, 11, 15, 19, 23, 27, 31, 35, 39, 43$;  c) $1, 10, 11, 100, 101, 110, 111, 1000, 1001, 1010$;  d) $2, 16, 54, 128, 250, 432, 686, 1024, 1458, 2000$.

7.  Fibonachchi sonlari uchun $f_1 + f_3 + \dots + f_{2n-1} = f_{2n}$ ekanligini $n = 1, 2, 3, 4$ uchun tekshiring.

8.  Har yili $5\%$ murakkab foiz bilan $1\,000\,000$ so’m qo’yilgan omonat uchun rekurrent munosabat va yopiq formulani yozing. 10 yildan so’ng hisobda qancha bo’ladi?

9.  Yig’indilarni hisoblang: a) $\sum_{k=1}^{5} (k + 1)$;  b) $\sum_{j=0}^{4} (-2)^j$;  c) $\sum_{i=1}^{10} 3$;  d) $\sum_{j=0}^{8} (2^{j+1} - 2^j)$.

10. $\sum_{j=0}^{8} 3 \cdot 2^j$ va $\sum_{j=0}^{8} 2 \cdot (-3)^j$ yig’indilarni 1-teorema yordamida hisoblang.

11. Ikki karrali yig’indilarni hisoblang: a) $\sum_{i=1}^{2}\sum_{j=1}^{3}(i+j)$;  b) $\sum_{i=0}^{2}\sum_{j=0}^{3}(2i+3j)$;  c) $\sum_{i=1}^{3}\sum_{j=0}^{2} ij$.

12. $\sum_{k=1}^{n} k$ formulasini Gauss usulida (yig’indini teskari tartibda yozib qo’shish orqali) keltirib chiqaring.

13. $\sum_{k=1}^{n} \bigl((k+1)^3 - k^3\bigr)$ ,,teleskopik” yig’indidan foydalanib $\sum_{k=1}^{n} k^2$ formulasini keltirib chiqaring.

14. $\sum_{k=99}^{200} k^3$ yig’indini 9.3-jadval yordamida toping.
