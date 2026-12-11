<!-- Generated from 6-mavzu_Predikatlar_va_kvantorlar_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. -->

## 1.4-§. Predikatlar va Kvantorlar <a id="M06-L-1.4"></a>

### 1.4.1 Kirish <a id="M06-L-1.4.1"></a>

1-mavzuda o‘rganilgan mulohazalar mantig‘i matematika va tabiiy tildagi barcha mulohazalarning ma’nosini yetarli darajada ifodalay olmaydi. Masalan, faraz qilaylik, biz bilamizki

> “Universitet tarmog‘iga ulangan har bir kompyuter to‘g‘ri ishlamoqda.”

Mulohazalar mantiqining hech qanday qoidasi tasdiqning to‘g‘riligi haqida xulosa chiqarishga imkon bermaydi

> “MATH3 to‘g‘ri ishlamoqda.”

bu yerda MATH3 — universitet tarmog‘iga ulangan kompyuterlardan biri. Xuddi shuningdek, mulohazalar mantig‘i qoidalaridan foydalanib quyidagi mulohazadan

> “CS2 kompyuteriga tajovuzkor tomonidan hujum qilinmoqda,”

bu yerda CS2 universitet tarmog‘idagi kompyuter bo‘lsa, quyidagi mulohazaning rostligini ham xulosa qilib chiqara olmaymiz:

> “Universitet tarmog‘ida tajovuzkor tomonidan hujum qilinayotgan biror kompyuter mavjud.”

Ushbu bo‘limda biz mantiqning yanada kuchliroq turi bo‘lgan **predikat mantiqi**ni kiritamiz. Predikat mantiqi yordamida matematika va kompyuter fanida uchraydigan turli xil mulohazalarning ma’nosini ifodalash mumkin bo‘ladi va u obyektlar orasidagi munosabatlarni tahlil qilish imkonini beradi.

Predikat mantiqini tushunish uchun avvalo **predikat** tushunchasini kiritamiz. Shundan so‘ng **kvantorlar** tushunchasini o‘rganamiz. Kvantorlar bizga ma’lum bir turdagi barcha obyektlar uchun ma’lum bir xossa bajarilishini bildiruvchi mulohazalar bilan hamda ma’lum bir xossaga ega obyektning mavjudligini ifodalovchi mulohazalar bilan ishlash imkonini beradi.

### 1.4.2 Predikatlar <a id="M06-L-1.4.2"></a>

O’zgaruvchilarni o’z ichiga olgan quyidagi tasdiqlar:

"$x > 3$", "$x = y + 3$", "$x + y = z$"

va

"$x$ kompyuteri buzg’unchi (intruder) hujumi ostida,"

hamda

"$x$ kompyuteri to’g’ri ishlamoqda,"

ko’pincha matematik tasdiqlarda, kompyuter dasturlarida va tizim spetsifikatsiyalarida uchraydi. O’zgaruvchilarning qiymatlari ko’rsatilmagan holatda, bu tasdiqlar rost ham, yolg’on ham emas. Ushbu bo’limda biz bunday tasdiqlardan qanday qilib mulohazalar hosil qilish mumkinligini muhokama qilamiz.

"$x$ soni 3 dan katta" tasdig’i ikki qismdan iborat. Birinchi qism, $x$ o’zgaruvchisi, tasdiqning **egasi** (subject) hisoblanadi. Ikkinchi qism — **predikat**, "3 dan katta" — tasdiq egasi ega bo’lishi mumkin bo’lgan xususiyatni anglatadi. Biz "$x$ soni 3 dan katta" tasdig’ini $P(x)$ ko’rinishida belgilashimiz mumkin, bu yerda $P$ predikatni ("3 dan katta"), $x$ esa o’zgaruvchini bildiradi. $P(x)$ tasdig’i, shuningdek, $P$ **mulohazaviy funksiyasining** $x$ nuqtadagi qiymati deb ham ataladi. O’zgaruvchi $x$ ga aniq bir qiymat berilgandan so’ng, $P(x)$ tasdig’i mulohazaga aylanadi va mantiqiy qiymatga (rost yoki yolg’on) ega bo’ladi. 1 va 2-misollarni ko’rib chiqing.

<a id="M06-L-EX-1.4-01"></a>
**MISOL 1**

Faraz qilaylik, $P(x)$ tasdig’i "$x > 3$" bo’lsin. $P(4)$ va $P(2)$ ning mantiqiy qiymatlari qanday?

*Yechilishi:* Biz $P(4)$ tasdig’ini "$x > 3$" tasdig’idagi $x$ ning o’rniga 4 qo’yish orqali olamiz. Demak, $P(4)$ — bu "$4 > 3$" tasdig’i bo’lib, u **rost** (true). Biroq, $P(2)$ — bu "$2 > 3$" tasdig’i bo’lib, u **yolg’on** (false). ∎

---

<a id="M06-L-EX-1.4-02"></a>
**MISOL 2**

$A(x)$ orqali "$x$ kompyuteri buzg’unchi hujumi ostida" degan tasdiqni belgilaylik. Faraz qilaylik, universitet shaharchasidagi (campus) kompyuterlardan faqat CS2 va MATH1 hozirda buzg’unchilar hujumi ostida. $A(\text{CS1})$, $A(\text{CS2})$ va $A(\text{MATH1})$ ning mantiqiy qiymatlari qanday?

*Yechilishi:* Biz $A(\text{CS1})$ tasdiqini "$x$ kompyuteri buzg’unchi hujumi ostida" tasdig’idagi $x$ ning o’rniga CS1 ni qo’yish orqali olamiz. CS1 hozirda hujum ostidagi kompyuterlar ro’yxatida bo’lmagani uchun, $A(\text{CS1})$ **yolg’on** (false) degan xulosaga kelamiz. Shunga o’xshash, CS2 va MATH1 hujum ostidagi kompyuterlar ro’yxatida bo’lgani sababli, $A(\text{CS2})$ va $A(\text{MATH1})$ **rost** (true) ekanligini bilamiz. ∎

---

Bizda birdan ortiq o’zgaruvchini o’z ichiga olgan tasdiqlar ham bo’lishi mumkin. Masalan, "$x = y + 3$" tasdig’ini ko’rib chiqaylik. Biz bu tasdiqni $Q(x, y)$ orqali belgilashimiz mumkin, bu yerda $x$ va $y$ o’zgaruvchilar, $Q$ esa predikatdir. $x$ va $y$ o’zgaruvchilarga qiymatlar berilganda, $Q(x, y)$ tasdig’i mantiqiy qiymatga ega bo’ladi.

<a id="M06-L-EX-1.4-03"></a>
**MISOL 3**

$Q(x, y)$ orqali "$x = y + 3$" tasdig’ini belgilaylik. $Q(1, 2)$ va $Q(3, 0)$ mulohazalarining mantiqiy qiymatlari qanday?

*Yechilishi:* $Q(1, 2)$ ni olish uchun $Q(x, y)$ tasdig’ida $x = 1$ va $y = 2$ deb belgilaymiz. Shunday qilib, $Q(1, 2)$ — bu "$1 = 2 + 3$" tasdig’i bo’lib, u **yolg’on**. $Q(3, 0)$ tasdig’i esa "$3 = 0 + 3$" mulohazasi bo’lib, u **rost**. ∎

---

<a id="M06-L-EX-1.4-04"></a>
**MISOL 4**

$A(c, n)$ orqali "$c$ kompyuteri $n$ tarmog’iga ulangan" tasdig’ini belgilaylik, bu yerda $c$ kompyuterni ifodalovchi o’zgaruvchi, $n$ esa tarmoqni ifodalovchi o’zgaruvchidir. Faraz qilaylik, MATH1 kompyuteri CAMPUS2 tarmog’iga ulangan, lekin CAMPUS1 tarmog’iga ulanmagan. $A(\text{MATH1, CAMPUS1})$ va $A(\text{MATH1, CAMPUS2})$ ning mantiqiy qiymatlari qanday?

*Yechilishi:* MATH1 kompyuteri CAMPUS1 tarmog’iga ulanmaganligi sababli, $A(\text{MATH1, CAMPUS1})$ yolg’on (false). Biroq, MATH1 CAMPUS2 tarmog’iga ulanganligi sababli, $A(\text{MATH1, CAMPUS2})$ rost (true). ∎

---

Shunga o’xshash tarzda, biz "$x + y = z$" tasdig’ini $R(x, y, z)$ orqali belgilashimiz mumkin. $x, y$ va $z$ o’zgaruvchilariga qiymatlar berilganda, ushbu tasdiq mantiqiy qiymatga ega bo’ladi.

<a id="M06-L-EX-1.4-05"></a>
**MISOL 5**

$R(1, 2, 3)$ va $R(0, 0, 1)$ mulohazalarining mantiqiy qiymatlari qanday?

*Yechilishi:* $R(1, 2, 3)$ mulohazasi $R(x, y, z)$ tasdig’ida $x = 1, y = 2$ va $z = 3$ deb belgilash orqali olinadi. Ko’rib turibmizki, $R(1, 2, 3)$ — bu "$1 + 2 = 3$" tasdig’i bo’lib, u **rost**. Shuningdek, $R(0, 0, 1)$ — bu "$0 + 0 = 1$" tasdig’i bo’lib, u **yolg’on**. ∎

---

Umumiy holda, $x_1, x_2, \dots, x_n$ kabi $n$ ta o’zgaruvchini o’z ichiga olgan tasdiqni quyidagicha belgilash mumkin: $$P(x_1, x_2, \dots, x_n)$$

$P(x_1, x_2, \dots, x_n)$ ko’rinishidagi tasdiq $P$ **mulohazaviy funksiyasining** $(x_1, x_2, \dots, x_n)$ $n$-talikdagi (n-tuple) qiymatidir va $P$ shuningdek, **$n$-o’rinli predikat** yoki **$n$-ar predikat** deb ham ataladi. 6-misolda ko’rsatilganidek, mulohazaviy funksiyalar kompyuter dasturlarida ham uchraydi.

<a id="M06-L-EX-1.4-06"></a>
**MISOL 6**

Quyidagi tasdiqni ko’rib chiqing:

**if** $x > 0$ **then** $x := x + 1$

Dasturda ushbu tasdiqqa duch kelinganda, dastur ijrosining o’sha nuqtasidagi $x$ o’zgaruvchisining qiymati $P(x)$ ga, ya’ni "$x > 0$" tasdig’iga kiritiladi. Agar $x$ ning ushbu qiymati uchun $P(x)$ **rost** (true) bo’lsa, $x := x + 1$ o’zlashtirish operatori bajariladi va natijada $x$ ning qiymati 1 ga oshadi. Agar $x$ ning ushbu qiymati uchun $P(x)$ **yolg’on** (false) bo’lsa, o’zlashtirish operatori bajarilmaydi va $x$ ning qiymati o’zgarmasdan qoladi. ∎

---

#### Predshartlar va postshartlar (preconditions, postconditions)

Predikatlar, shuningdek, kompyuter dasturlarining to’g’riligini aniqlashda, ya’ni dastur yaroqli (valid) kiruvchi ma’lumotlar berilganda har doim kutilgan natijani berishini ko’rsatish uchun ham qo’llaniladi. (Shuni ta’kidlash joizki, agar kompyuter dasturining to’g’riligi isbotlanmagan bo’lsa, har qancha ko’p test o’tkazish ham, barcha kiruvchi qiymatlar tekshirib chiqilmaguncha, dastur barcha holatlar uchun to’g’ri natija berishini kafolatlay olmaydi.) Yaroqli kiruvchi ma’lumotlarni tavsiflovchi tasdiqlar **preconditions** (predshartlar) deb ataladi, dastur bajarilgandan keyin natija qoniqtirishi kerak bo’lgan shartlar esa **postconditions** (shartdan keyingi holatlar) deb ataladi. 7-misolda ko’rsatilganidek, biz predikatlardan ham predshartlarni, ham shartdan keyingi holatlarni tavsiflashda foydalanamiz.

**CHARLES SANDERS PEIRCE (1839–1914)**

Ko‘pchilik Charles Peirce ni (Massachusets shtatining Cambridge shahrida tug‘ilgan) eng original va ko‘p qirrali amerikalik olimlardan biri deb hisoblaydi. U matematika, astronomiya, kimyo, geodeziya, metrologiya, muhandislik, psixologiya, falsafa, fan tarixi va iqtisodiyotga hissa qo‘shgan; mantiqshunos va metafizik, tizim yaratishga qodir yirik faylasuf sifatida tanilgan. Peirce Harvard universitetida (1855–1859) o‘qigan, 1862-yilda bakalavr darajasini, 1863-yilda Lawrence Scientific School da kimyo bo‘yicha daraja olgan. 1861-yildan AQSh Coast Survey (sohil tadqiqot xizmati) da ishlab, astronomiya va geodeziya bo‘yicha tadqiqotlar olib borgan, mayatniklar konstruksiyasi va xarita proyeksiyalariga hissa qo‘shgan; yorug‘lik to‘lqin uzunligini o‘lchov birligi sifatida ishlatgan birinchi olimlardan biri bo‘lgan. U fanlar ierarxiyasi g‘oyasini ishlab chiqqan (unda matematika eng yuqori o‘rinda turadi) va **pragmatizm** falsafasini shakllantirgan. Johns Hopkins universitetida mantiq bo‘yicha lektor bo‘lgan (1879–1884) va mantiq, to‘plamlar nazariyasi, abstrakt algebra va matematika falsafasiga katta hissa qo‘shgan. Uning ishlari bugun ham, ayniqsa sun’iy intellekt sohasida, dolzarb. Peirce 100 000 sahifadan ortiq nashr qilinmagan qo‘lyozma qoldirgan.

<a id="M06-L-EX-1.4-07"></a>
**MISOL 7**

Ikki o’zgaruvchi $x$ va $y$ ning qiymatlarini o’zaro almashtirish uchun mo’ljallangan quyidagi dasturni ko’rib chiqing:

`temp := x`  
`x := y`  
`y := temp`

Ushbu dasturning to’g’riligini tekshirish uchun biz predshart (precondition) va shartdan keyingi holat (postcondition) sifatida foydalanishimiz mumkin bo’lgan predikatlarni toping. So’ngra, barcha yaroqli kiruvchi ma’lumotlar uchun dastur kutilgan ishni bajarishini tekshirishda ulardan qanday foydalanishni tushuntiring.

*Yechilishi:* Predshart uchun biz dastur ishga tushishidan oldin $x$ va $y$ ma’lum bir qiymatlarga ega ekanligini ifodalashimiz kerak. Shunday qilib, predshart sifatida biz $P(x, y)$ predikatidan foydalanishimiz mumkin, bu yerda $P(x, y)$ — "$x = a$ va $y = b$" tasdig’idir ($a$ va $b$ — dastur boshlanishidan oldingi $x$ va $y$ ning qiymatlari). Dastur barcha kiruvchi qiymatlar uchun $x$ va $y$ ning qiymatlarini o’zaro almashtirishini tekshirmoqchi bo’lganimiz sababli, shartdan keyingi holat (postcondition) uchun $Q(x, y)$ dan foydalanamiz, bu yerda $Q(x, y)$ — "$x = b$ va $y = a$" tasdig’idir.

Dastur har doim kutilgan ishni bajarishini tekshirish uchun $P(x, y)$ predsharti bajariladi deb faraz qilamiz. Ya’ni, "$x = a$ va $y = b$" tasdig’i rost. Dasturning birinchi qadami, `temp := x`, $x$ ning qiymatini `temp` o’zgaruvchisiga o’zlashtiradi, shuning uchun ushbu qadamdan keyin $x = a, \text{temp} = a$ va $y = b$ ekanligini bilamiz. Ikkinchi qadamdan keyin, `x := y`, bizda $x = b, \text{temp} = a$ va $y = b$. Nihoyat, uchinchi qadamdan keyin $x = b, \text{temp} = a$ va $y = a$ bo’lishini bilamiz. Natijada, dastur bajarilgandan so’ng, $Q(x, y)$ shartdan keyingi holati bajariladi, ya’ni "$x = b$ va $y = a$" tasdig’i **rost**. ∎

---

### 1.4.3 Kvantorlar (Quantifiers) <a id="M06-L-1.4.3"></a>

Mulohazaviy funksiyadagi o’zgaruvchilarga qiymatlar berilganda, hosil bo’lgan tasdiq ma’lum bir mantiqiy qiymatga ega mulohazaga aylanadi. Biroq, mulohazaviy funksiyadan mulohaza hosil qilishning yana bir muhim usuli mavjud bo’lib, u **kvantor** (quantification) deb ataladi. Kvantor predikatning ma’lum bir elementlar to’plami (diapazoni) ustida qanchalik darajada rost ekanligini ifodalaydi. Inson tillarida (masalan, ingliz tilida "all, some, many, none, few") kvantor uchun *barcha*, *ba’zi*, *ko’p*, *hech biri* va *bir necha* kabi so’zlar ishlatiladi. Biz bu yerda kvantorning ikki turiga e’tibor qaratamiz:

**umumiylik kvantori** (universal quantification) — predikat ko’rilayotgan har bir element uchun rostligini bildiradi va

**mavjudlik kvantori** (existential quantification) — ko’rilayotgan elementlar orasida predikat rost bo’ladigan kamida bitta yoki undan ko’p element mavjudligini bildiradi. Predikatlar va kvantorlar bilan shug’ullanadigan mantiq sohasi **predikatlar hisobi** (predicate calculus) deb ataladi.

#### Umumiylik kvantori (universal quantifier)

Ko’pgina matematik tasdiqlar ma’lum bir sohadagi o’zgaruvchining barcha qiymatlari uchun biror xususiyat rostligini ta’kidlaydi. Bu soha **mulohaza sohasi** (domain of discourse) yoki shunchaki **soha** (domain) deb ataladi. Bunday tasdiq umumiylik kvantori yordamida ifodalanadi. Muayyan soha uchun $P(x)$ ning umumiylik kvantori — bu "ushbu sohadagi $x$ ning barcha qiymatlari uchun $P(x)$ rost" deb ta’kidlaydigan mulohazadir. Shuni yodda tutingki, soha $x$ o’zgaruvchisi qabul qilishi mumkin bo’lgan qiymatlarni belgilaydi. Umumiylik kvantori ishlatilganda soha har doim ko’rsatilishi kerak; usiz tasdiqning umumiylik kvantori aniqlanmagan hisoblanadi.

<a id="M06-L-DEF-1.4.1"></a>
> **Ta'rif 1.4.1.**
>
> $P(x)$ ning *umumiylik kvantori* quyidagi tasdiqdir:
>
> "Sohadagi $x$ ning barcha qiymatlari uchun $P(x)$."
>
> $\forall x P(x)$ belgilanishi $P(x)$ ning umumiylik kvantorini bildiradi. Bu yerda $\forall$ belgisi **umumiylik kvantori** deb ataladi. Biz $\forall x P(x)$ ni "$x$ ning barcha qiymatlari uchun $P(x)$" yoki "har bir $x$ uchun $P(x)$" deb o’qiymiz. $P(x)$ yolg’on bo’ladigan element $\forall x P(x)$ tasdig’iga **kontrmisol** (counterexample) deb ataladi.
>


Umumiylik kvantorining ma’nosi 1.4.1-jadvalning birinchi qatorida umumlashtirilgan.

|  **Mulohaza**   | **Qachon rost?**                  | **Qachon yolg‘on?**                  |
|:---------------:|:----------------------------------|:-------------------------------------|
| $\forall xP(x)$ | $P(x)$ har bir $x$ uchun rost     | Shunday $x$ mavjudki, $P(x)$ yolg‘on |
| $\exists xP(x)$ | Shunday $x$ mavjudki, $P(x)$ rost | $P(x)$ barcha $x$ uchun yolg‘on      |

<a id="M06-L-TAB-1.4.1"></a>
*Jadval 1.4.1: Kvantorlar*

Biz 8–15-misollarda umumiy kvantorning qo‘llanilishini ko‘ramiz.

<a id="M06-L-EX-1.4-08"></a>
**MISOL 8**

$P(x)$ mulohazasi

$$x+1>x$$ berilgan bo‘lsin.

Agar soha barcha haqiqiy sonlardan iborat bo‘lsa, $\forall x P(x)$ mulohazasining rostlik qiymati qanday?

*Yechilishi:*

$P(x)$ barcha haqiqiy sonlar uchun rost, chunki har qanday $x$ uchun $$x+1>x$$ bo‘ladi. Shuning uchun $$\forall x P(x)$$ mulohazasi rost. ∎

---

**Izoh:**

Odatda kvantorlar ishlatilganda soha bo‘sh emas deb qabul qilinadi. Agar soha bo‘sh bo‘lsa, $\forall x P(x)$ mulohazasi har qanday $P(x)$ uchun rost hisoblanadi, chunki soha ichida $P(x)$ yolg‘on bo‘ladigan element mavjud emas.

“Barcha” yoki “har bir” degan ma’nodan tashqari, umumiylik kvantori boshqa shakllarda ham ifodalanishi mumkin:

- all of

- for each

- given any

- for arbitrary

- for any

**Izoh:**

“for any $x$” iborasini ishlatishda ehtiyot bo‘lish kerak, chunki ba’zan u “har bir” ma’nosini, ba’zan esa “ba’zi” ma’nosini anglatishi mumkin.

Masalan, quyidagi gapda u aniq ma’noda ishlatilgan:

$$\text{“There is not any reason to avoid studying.”}$$ ya’ni

$$\text{“O‘qishdan qochish uchun hech qanday sabab yo‘q.”}$$ $\forall x P(x)$ mulohazasi yolg‘on bo‘ladi, faqat va faqat $x$ soha ichida bo‘lgan barcha qiymatlar uchun $P(x)$ har doim ham rost bo‘lmasa.

$P(x)$ har doim rost emasligini ko‘rsatishning bir usuli — $\forall xP(x)$ mulohazasiga qarshi misol (counterexample) topishdir.

E’tibor bering, $\forall xP(x)$ yolg‘on ekanligini ko‘rsatish uchun atigi bitta qarshi misol yetarli. 9-misolda qarshi misollar qanday ishlatilishi ko‘rsatiladi.

<a id="M06-L-EX-1.4-09"></a>
**MISOL 9**

$Q(x)$ mulohazasi “$x < 2$” bo‘lsin. Agar soha barcha haqiqiy sonlardan iborat bo‘lsa, $\forall xQ(x)$ kvantorining rostlik qiymati qanday?

*Yechilishi:*

$Q(x)$ barcha haqiqiy sonlar uchun rost emas, chunki masalan $Q(3)$ yolg‘on. Ya’ni $x = 3$ qiymati $\forall xQ(x)$ mulohazasiga qarshi misol (counterexample) hisoblanadi. Shuning uchun $$\forall x Q(x)$$ yolg‘on. ∎

---

<a id="M06-L-EX-1.4-10"></a>
**MISOL 10**

Faraz qilaylik, $P(x)$ tasdig’i "$x^2 > 0$" bo’lsin. Mulohaza sohasi barcha butun sonlardan iborat bo’lgan holda $\forall x P(x)$ tasdig’i yolg’on ekanligini ko’rsatish uchun biz kontrmisol keltiramiz. Ko’rib turibmizki, $x = 0$ kontrmisol bo’ladi, chunki $x = 0$ bo’lganda $x^2 = 0$, ya’ni $x = 0$ bo’lganda $x^2$ noldan katta emas. ∎

---

Umumiylik kvantori bilan berilgan tasdiqlarga kontrmisol qidirish matematikani o’rganishda muhim faoliyatdir, buni kitobning keyingi bo’limlarida ham ko’rib chiqamiz.

<a id="M06-L-EX-1.4-11"></a>
**MISOL 11**

Agar $N(x)$ tasdig’i "$x$ kompyuteri tarmoqqa ulangan" bo’lsa va mulohaza sohasi universitet shaharchasidagi barcha kompyuterlardan iborat bo’lsa, $\forall x N(x)$ tasdig’i nimani anglatadi?

*Yechilishi:* $\forall x N(x)$ tasdig’i shaharchadagi har bir $x$ kompyuteri uchun ushbu kompyuter tarmoqqa ulanganligini anglatadi. Bu tasdiqni o’zbek tilida "Shaharchadagi barcha kompyuterlar tarmoqqa ulangan" deb ifodalash mumkin. ∎

---

Avval ta’kidlaganimizdek, kvantorlar ishlatilganda sohani ko’rsatish majburiydir. Kvantlangan tasdiqning mantiqiy qiymati ko’pincha ushbu sohada qanday elementlar borligiga bog’liq bo’ladi, buni 12-misol ko’rsatadi.

<a id="M06-L-EX-1.4-12"></a>
**MISOL 12**

Agar mulohaza sohasi barcha haqiqiy sonlardan iborat bo’lsa, $\forall x(x^2 \geq x)$ ning mantiqiy qiymati qanday? Agar soha barcha butun sonlardan iborat bo’lsa-chi?

*Yechilishi:* Soha barcha haqiqiy sonlardan iborat bo’lganda, $\forall x(x^2 \geq x)$ umumiylik kvantori **yolg’on**. Masalan, $(\frac{1}{2})^2 \not\geq \frac{1}{2}$. E’tibor bering, $x^2 \geq x$ bo’lishi uchun $x^2 - x = x(x - 1) \geq 0$ bo’lishi kerak. Shunga ko’ra, $x^2 \geq x$ faqatgina $x \leq 0$ yoki $x \geq 1$ bo’lgandagina o’rinli. Bundan kelib chiqadiki, haqiqiy sonlar sohasida $\forall x(x^2 \geq x)$ yolg’on (chunki $0 < x < 1$ oraliqdagi barcha haqiqiy sonlar uchun tengsizlik bajarilmaydi). Biroq, agar soha butun sonlardan iborat bo’lsa, $\forall x(x^2 \geq x)$ **rost**, chunki $0 < x < 1$ oraliqda birorta ham butun son mavjud emas. ∎

---

#### Mavjudlik kvantori (existential quantifier)

Ko’pgina matematik tasdiqlar ma’lum bir xususiyatga ega bo’lgan element mavjudligini ta’kidlaydi. Bunday tasdiqlar mavjudlik kvantori yordamida ifodalanadi. Mavjudlik kvantori orqali biz shunday mulohaza hosil qilamizki, u sohadagi kamida bitta $x$ qiymati uchun $P(x)$ rost bo’lgandagina rost bo’ladi.

<a id="M06-L-DEF-1.4.2"></a>
> **Ta'rif 1.4.2.**
>
> $P(x)$ ning *mavjudlik kvantori* quyidagi mulohazadir:
>
> "Sohada shunday $x$ elementi mavjudki, $P(x)$ rost."
>
> Biz mavjudlik kvantorini belgilashda $\exists x P(x)$ belgisidan foydalanamiz. Bu yerda $\exists$ belgisi **mavjudlik kvantori** deb ataladi.
>


$\exists x P(x)$ tasdig’i ishlatilganda ham soha har doim ko’rsatilgan bo’lishi kerak. Soha o’zgarganda $\exists x P(x)$ ning ma’nosi ham o’zgaradi. "Mavjud" iborasidan tashqari, mavjudlik kvantorlik "ba’zi", "kamida bitta", "topiladi" kabi so’zlar orqali ham ifodalanishi mumkin. $\exists x P(x)$ quyidagicha o’qiladi:

- "Shunday $x$ mavjudki, $P(x)$,"

- "$P(x)$ rost bo’ladigan kamida bitta $x$ bor,"

- "Ba’zi $x$ lar uchun $P(x)$."

<a id="M06-L-EX-1.4-13"></a>
**MISOL 13**

$P(x)$ tasdig’i "$x > 3$" bo’lsin. Haqiqiy sonlar sohasida $\exists x P(x)$ ning mantiqiy qiymati qanday?

*Yechilishi:* "$x > 3$" tasdig’i ba’zan rost bo’lganligi sababli (masalan, $x = 4$ bo’lganda), $\exists x P(x)$ kvantorlik **rost** (true). ∎

---

$\exists x P(x)$ tasdig’i yolg’on bo’ladi, agarda sohada $P(x)$ rost bo’ladigan birorta ham $x$ elementi mavjud bo’lmasa. Ya’ni, $\exists x P(x)$ yolg’on bo’lishi uchun sohadagi har bir element uchun $P(x)$ yolg’on bo’lishi kerak.

<a id="M06-L-EX-1.4-14"></a>
**MISOL 14**

$Q(x)$ tasdig’i "$x = x + 1$" bo’lsin. Haqiqiy sonlar sohasida $\exists x Q(x)$ ning mantiqiy qiymati qanday?

*Yechilishi:* $Q(x)$ barcha haqiqiy sonlar uchun yolg’on bo’lganligi sababli, $\exists x Q(x)$ kvantorlik **yolg’on** (false). ∎

---

**Izoh:** Odatda, kvantorlar uchun barcha mulohaza sohalari bo’sh emas deb faraz qilinadi. Agar soha bo’sh bo’lsa, u holda har qanday $Q(x)$ mulohazaviy funksiyasi uchun $\exists x Q(x)$ yolg’on bo’ladi, chunki soha bo’sh bo’lganda, sohada $Q(x)$ rost bo’ladigan birorta ham $x$ elementi mavjud bo’la olmaydi.

#### Yagonalik kvantori (uniqueness quantifier)

Biz hozircha umumiylik va mavjudlik kvantorlarini ko’rib chiqdik. Bular matematika va kompyuter fanlaridagi eng muhim kvantorlardir. Biroq, biz belgilashimiz mumkin bo’lgan turli xil kvantorlar soni cheklanmagan, masalan: "aynan ikkita mavjud", "uch tadan ko’p emas", "kamida 100 ta mavjud" va hokazo. Ushbu boshqa kvantorlar orasida eng ko’p uchraydigani **yagonalik kvantori** bo’lib, u $\exists!$ yoki $\exists_1$ belgilari bilan ifodalanadi.

$\exists! x P(x)$ [yoki $\exists_1 x P(x)$] belgilanishi "$P(x)$ rost bo’ladigan **yagona** $x$ mavjud" degan ma’noni anglatadi. (Yagonalik kvantor uchun boshqa iboralar sifatida "aynan bitta mavjud" va "faqatgina bitta mavjud" kabilarni ishlatish mumkin). Masalan, haqiqiy sonlar sohasida $\exists! x(x - 1 = 0)$ tasdig’i "$x - 1 = 0$ bo’ladigan yagona haqiqiy $x$ soni mavjud" deganini bildiradi. Bu rost tasdiqdir, chunki $x = 1$ ushbu tenglamaning yagona yechimidir.

E’tibor bering, biz yagonalikni ifodalash uchun kvantorlar va mulohazaviy mantiqdan foydalanishimiz mumkin, shuning uchun yagonalik kvantoridan qochish ham mumkin. Odatda, xulosa chiqarish qoidalaridan foydalanish osonroq bo’lishi uchun mavjudlik va umumiylik kvantorlariga sodiq qolgan ma’qul.

### 1.4.4 Chekli sohalar ustida kvantorlar <a id="M06-L-1.4.4"></a>

Kvantorning sohasi chekli bo’lganda, ya’ni uning barcha elementlarini sanab o’tish mumkin bo’lganda, kvantlangan tasdiqlarni mulohazaviy mantiq yordamida ifodalash mumkin. Xususan, soha elementlari $x_1, x_2, \dots, x_n$ bo’lganda (bu yerda $n$ — musbat butun son), $\forall x P(x)$ umumiylik kvantor quyidagi kon’yunksiya bilan bir xildir: $$P(x_1) \land P(x_2) \land \dots \land P(x_n)$$ chunki ushbu kon’yunksiya faqat va faqat $P(x_1), P(x_2), \dots, P(x_n)$ ning barchasi rost bo’lgandagina rost bo’ladi.

<a id="M06-L-EX-1.4-15"></a>
**MISOL 15**

$P(x)$ tasdig’i "$x^2 < 10$" bo’lsin. Agar mulohaza sohasi 4 dan oshmaydigan musbat butun sonlardan iborat bo’lsa, $\forall x P(x)$ ning mantiqiy qiymati qanday?

*Yechilishi:* $\forall x P(x)$ tasdig’i quyidagi kon’yunksiya bilan bir xil: $$P(1) \land P(2) \land P(3) \land P(4)$$ chunki soha $\{1, 2, 3, 4\}$ sonlaridan iborat. $P(4)$ tasdig’i "$4^2 < 10$" (ya’ni $16 < 10$) yolg’on bo’lganligi sababli, $\forall x P(x)$ **yolg’on** (false) ekanligi kelib chiqadi. ∎

---

Shunga o’xshash tarzda, soha elementlari $x_1, x_2, \dots, x_n$ bo’lganda, $\exists x P(x)$ mavjudlik kvantor quyidagi diz’yunksiya bilan bir xildir: $$P(x_1) \lor P(x_2) \lor \dots \lor P(x_n)$$ chunki ushbu diz’yunksiya $P(x_1), P(x_2), \dots, P(x_n)$ lardan kamida bittasi rost bo’lgandagina rost bo’ladi.

<a id="M06-L-EX-1.4-16"></a>
**MISOL 16**

$P(x)$ tasdig’i "$x^2 > 10$" bo’lsin. Agar mulohaza sohasi 4 dan oshmaydigan musbat butun sonlardan iborat bo’lsa, $\exists x P(x)$ ning mantiqiy qiymati qanday?

*Yechilishi:* Soha $\{1, 2, 3, 4\}$ bo’lgani uchun, $\exists x P(x)$ mulohazasi quyidagi diz’yunksiya bilan bir xil: $$P(1) \lor P(2) \lor P(3) \lor P(4)$$ $P(4)$ tasdig’i "$4^2 > 10$" (ya’ni $16 > 10$) rost bo’lganligi sababli, $\exists x P(x)$ **rost** (true) ekanligi kelib chiqadi. ∎

---

#### Kvantorlar va sikllar o‘rtasidagi bog‘liqlik

Kvantorning mantiqiy qiymatini aniqlashda uni sikl (takrorlanish) va qidiruv nuqtai nazaridan tasavvur qilish foydalidir. Faraz qilaylik, $x$ o’zgaruvchisi uchun sohada $n$ ta ob’ekt mavjud. $\forall x P(x)$ rostligini aniqlash uchun biz $x$ ning barcha $n$ ta qiymati bo’ylab sikl aylantiramiz va $P(x)$ har doim rostligini tekshiramiz. Agar $P(x)$ yolg’on bo’ladigan bitta $x$ qiymatiga duch kelsak, u holda $\forall x P(x)$ yolg’on ekanligi isbotlanadi. Aks holda, u rost. $\exists x P(x)$ rostligini tekshirish uchun esa, $P(x)$ rost bo’ladigan qiymatni qidirib, $n$ ta qiymat bo’ylab sikl aylantiramiz. Agar bitta bo’lsa ham topsak, $\exists x P(x)$ rost. Agar birorta ham bunday $x$ topilmasa, $\exists x P(x)$ yolg’ondir.

### 1.4.5 Cheklangan sohalar bilan ishlovchi kvantorlar <a id="M06-L-1.4.5"></a>

Kvantorning sohasini cheklash uchun ko’pincha qisqartirilgan belgidan foydalaniladi. Bunda o’zgaruvchi qanoatlantirishi kerak bo’lgan shart to’g’ridan-to’g’ri kvantordan keyin yoziladi.

<a id="M06-L-EX-1.4-17"></a>
**MISOL 17**

Haqiqiy sonlar sohasida quyidagi tasdiqlar nimani anglatadi? (1) $\forall x < 0\, (x^2 > 0)$; (2) $\forall y \neq 0\, (y^3 \neq 0)$; (3) $\exists z > 0\, (z^2 = 2)$.

*Yechilishi:*

1\. $\forall x < 0 (x^2 > 0)$ tasdig’i har bir manfiy haqiqiy $x$ soni uchun $x^2 > 0$ ekanligini bildiradi. Bu $\forall x(x < 0 \rightarrow x^2 > 0)$ bilan bir xil.

2\. $\forall y \neq 0 (y^3 \neq 0)$ tasdig’i har bir noldan farqli $y$ sonining kubi noldan farqli ekanligini bildiradi. Bu $\forall y(y \neq 0 \rightarrow y^3 \neq 0)$ ga ekvivalent.

3\. $\exists z > 0 (z^2 = 2)$ tasdig’i kvadratining qiymati 2 ga teng bo’lgan kamida bitta musbat haqiqiy $z$ soni mavjudligini bildiradi. Bu $\exists z(z > 0 \land z^2 = 2)$ ga ekvivalent. ∎

---

Shuni ta’kidlash joizki, umumiylik kvantorning cheklanishi shartli mulohazaning (conditional statement) umumiylik kvantor bilan bir xildir. Masalan, $\forall x < 0 (x^2 > 0)$ tasdig’i $\forall x(x < 0 \rightarrow x^2 > 0)$ ni ifodalashning boshqa usulidir. Boshqa tomondan, mavjudlik kvantorning cheklanishi kon’yunksiyaning mavjudlik kvantor bilan bir xildir. Masalan, $\exists z > 0 (z^2 = 2)$ tasdig’i $\exists z(z > 0 \land z^2 = 2)$ ni ifodalashning boshqa usulidir.

### 1.4.6 Kvantorlarning ustunlik tartibi (Precedence) <a id="M06-L-1.4.6"></a>

$\forall$ va $\exists$ kvantorlari mulohazalar hisobidagi barcha mantiqiy operatorlarga nisbatan yuqori ustunlikka (prioritetga) ega. Masalan, $\forall x P(x) \lor Q(x)$ bu $\forall x P(x)$ va $Q(x)$ ning diz’yunksiyasidir. Boshqacha aytganda, u $\forall x (P(x) \lor Q(x))$ ni emas, balki $(\forall x P(x)) \lor Q(x)$ ni anglatadi.

### 1.4.7 O’zgaruvchilarni bog’lash (Binding Variables) <a id="M06-L-1.4.7"></a>

$x$ o’zgaruvchisiga nisbatan kvantor ishlatilganda, ushbu o’zgaruvchining bu holati **bog’langan** (bound) deb aytiladi. Kvantor tomonidan bog’lanmagan yoki aniq bir qiymatga tenglanmagan o’zgaruvchining holati **erkin** (free) deb ataladi. Mulohazaviy funksiyada ishtirok etadigan barcha o’zgaruvchilar uni mulohazaga aylantirish uchun yo bog’langan, yo aniq bir qiymatga tenglangan bo’lishi kerak. Buni umumiylik kvantorlari, mavjudlik kvantorlari va qiymat o’zlashtirishlarning kombinatsiyasi yordamida amalga oshirish mumkin.

Mantiqiy ifodaning kvantor tatbiq etiladigan qismi ushbu kvantorning **ta’sir sohasi** (scope) deb ataladi. Binobarin, agar o’zgaruvchi formuladagi ushbu o’zgaruvchini belgilaydigan barcha kvantorlarning ta’sir sohasidan tashqarida bo’lsa, u erkin hisoblanadi.

<a id="M06-L-EX-1.4-18"></a>
**MISOL 18**

$\exists x(x + y = 1)$ tasdig’ida $x$ o’zgaruvchisi $\exists x$ mavjudlik kvantori tomonidan bog’langan, ammo $y$ o’zgaruvchisi erkin, chunki u kvantor bilan bog’lanmagan va bu o’zgaruvchiga hech qanday qiymat o’zlashtirilmagan.

$\exists x(P(x) \land Q(x)) \lor \forall x R(x)$ tasdig’ida barcha o’zgaruvchilar bog’langan. Birinchi kvantor $\exists x$ ning ta’sir sohasi $P(x) \land Q(x)$ ifodasidir, chunki $\exists x$ tasdiqning qolgan qismiga emas, faqat $P(x) \land Q(x)$ ga nisbatan qo’llanilgan. Shunga o’xshash tarzda, ikkinchi kvantor $\forall x$ ning ta’sir sohasi $R(x)$ ifodasidir. Ya’ni, mavjudlik kvantori $P(x) \land Q(x)$ dagi $x$ ni, umumiylik kvantori esa $R(x)$ dagi $x$ ni bog’laydi. E’tibor bering, biz bu tasdiqni ikki xil $x$ va $y$ o’zgaruvchilari yordamida $\exists x(P(x) \land Q(x)) \lor \forall y R(y)$ ko’rinishida ham yozishimiz mumkin edi, chunki ikki kvantorning ta’sir sohalari ustma-ust tushmaydi. O’quvchi shuni bilishi kerakki, odatda ta’sir sohalari ustma-ust tushmaydigan turli kvantorlar tomonidan bog’langan o’zgaruvchilarni ifodalash uchun ko’pincha bir xil harf ishlatiladi. ∎

---

### 1.4.8 Kvantorlar ishtirokidagi mantiqiy ekvivalentlik <a id="M06-L-1.4.8"></a>

1.3-bo’limda biz murakkab mulohazalarning mantiqiy ekvivalentligi tushunchasini kiritgan edik. Biz ushbu tushunchani predikatlar va kvantorlarni o’z ichiga olgan ifodalarga ham tatbiq etishimiz mumkin.

<a id="M06-L-DEF-1.4.3"></a>
> **Ta'rif 1.4.3.**
>
> Predikatlar va kvantorlarni o’z ichiga olgan tasdiqlar, agar ularga qanday predikatlar qo’yilishidan va o’zgaruvchilar uchun qaysi mulohaza sohasi ishlatilishidan qat’i nazar, bir xil mantiqiy qiymatga ega bo’lsa, **mantiqiy ekvivalent** deb ataladi. Biz predikatlar va kvantorlarni o’z ichiga olgan ikki $S$ va $T$ tasdiqlarining mantiqiy ekvivalentligini ko’rsatish uchun $S \equiv T$ belgisidan foydalanamiz.
>


<a id="M06-L-EX-1.4-19"></a>
**MISOL 19**

$\forall x(P(x) \land Q(x))$ va $\forall x P(x) \land \forall x Q(x)$ ifodalarining mantiqiy ekvivalent ekanligini ko’rsating. Ushbu ekvivalentlik umumiylik kvantorini kon’yunksiya ustida taqsimlash mumkinligini ko’rsatadi. Shuningdek, mavjudlik kvantorini diz’yunksiya ($\lor$) ustida ham taqsimlash mumkin. Biroq, umumiylik kvantorini diz’yunksiya ustida, yoki mavjudlik kvantorini kon’yunksiya ustida taqsimlab bo’lmaydi.

*Yechilishi:* Ushbu tasdiqlar mantiqiy ekvivalent ekanligini ko’rsatish uchun, $P$ va $Q$ predikatlari hamda soha qanday bo’lishidan qat’i nazar, ular har doim bir xil mantiqiy qiymat olishini isbotlashimiz kerak. 1. Agar $\forall x(P(x) \land Q(x))$ rost bo’lsa, u holda ixtiyoriy $a$ element uchun $P(a) \land Q(a)$ rost. Demak, $P(a)$ ham, $Q(a)$ ham rost. Bu sohadagi barcha elementlar uchun o’rinli bo’lgani sababli, $\forall x P(x)$ va $\forall x Q(x)$ ham rostdir. Natijada ularning kon’yunksiyasi ham rost bo’ladi. 2. Aksincha, agar $\forall x P(x) \land \forall x Q(x)$ rost bo’lsa, u holda har bir $a$ uchun $P(a)$ va $Q(a)$ rost bo’ladi. Demak, $P(a) \land Q(a)$ ham har doim rost. Bundan $\forall x(P(x) \land Q(x))$ rostligi kelib chiqadi.

Xulosa: $$\forall x(P(x) \land Q(x)) \equiv \forall x P(x) \land \forall x Q(x)$$ ∎

---

### 1.4.9 Kvantorli ifodalarning inkori <a id="M06-L-1.4.9"></a>

Biz ko’pincha kvantorli ifodalarning inkorini ko’rib chiqishimizga to’g’ri keladi. Masalan, quyidagi tasdiqning inkorini olaylik:

"Sinfingizdagi har bir talaba hisob kursini o’qigan."

Ushbu tasdiq umumiylik kvantoridir, ya’ni $\forall x P(x)$. Bu yerda $P(x)$ — "$x$ hisob kursini o’qigan" tasdig’i. Ushbu tasdiqning inkori: "Sinfingizdagi har bir talaba hisob kursini o’qiganligi **noto’g’ri**". Bu esa o’z navbatida: "Sinfingizda hisob kursini o’qimagan **kamida bitta** talaba bor" deganiga ekvivalentdir. Bu esa o’z navbatida, dastlabki predikat funksiyasi inkorining mavjudlik kvantori orqali ifodalanishidir:$$\exists x \neg P(x).$$

Ushbu misol quyidagi mantiqiy ekvivalentlikni ifodalaydi: $$\neg \forall x P(x) \equiv \exists x \neg P(x).$$

Xuddi shuningdek, mavjudlik kvantorning inkori ham mavjud. Masalan: "Sinfingizda hisob kursini o’qigan talaba bor" ($\exists x Q(x)$) tasdig’ining inkori: "Sinfingizdagi **hech bir** talaba hisob kursini o’qimagan", ya’ni "Sinfingizdagi barcha talabalar hisob kursini o’qimagan" deganidir: $$\neg \exists x Q(x) \equiv \forall x \neg Q(x).$$

Kvantorlar uchun inkor qoidalari **kvantorlar uchun De Morgan qonunlari** deb ataladi (1.4.2-jadval).

**Eslatma: chekli sohalar uchun De Morgan qonunlari.**

Agar $P(x)$ predikatining predmet sohasi chekli $n$ ta elementdan iborat bo’lsa (bunda $n > 1$ butun musbat son), u holda kvantorli mulohazalarni inkor qilish qoidalari 1.3-bo’limda ko’rib chiqilgan De Morgan qonunlari bilan aynan bir xil bo’ladi. Shuning uchun ham ushbu qoidalar kvantorlar uchun De Morgan qonunlari deb ataladi.Predmet sohasi $n$ ta elementdan ($x_1, x_2, \dots, x_n$) iborat bo’lgan holatni ko’raylik:

1\. Universal kvantorning inkori $\neg \forall x P(x)$ ifodasi quyidagi konyunksiyaning inkoriga tengdir:$$\neg (P(x_1) \land P(x_2) \land \dots \land P(x_n))$$ De Morgan qonuniga ko’ra, bu quyidagiga ekvivalent: $$\neg P(x_1) \lor \neg P(x_2) \lor \dots \lor \neg P(x_n)$$Bu esa o’z navbatida mavjudlik kvantorining inkoriga mos keladi:$$\exists x \neg P(x)$$

2\. Mavjudlik kvantorining inkoriXuddi shunday, $\neg \exists x P(x)$ ifodasi quyidagi dizyunksiyaning inkoriga teng:$$\neg (P(x_1) \lor P(x_2) \lor \dots \lor P(x_n))$$De Morgan qonuniga ko’ra, bu quyidagiga ekvivalentdir:$$\neg P(x_1) \land \neg P(x_2) \land \dots \land \neg P(x_n).$$ Bu esa universal kvantorning inkor qilingan shaklidir: $$\forall x \neg P(x).$$

|       **Inkor**       | **Ekvivalent ifoda**  | **Qachon rost?**                                | **Qachon yolg’on?**                          |
|:---------------------:|:---------------------:|:------------------------------------------------|:---------------------------------------------|
| $\neg \exists x P(x)$ | $\forall x \neg P(x)$ | Har bir $x$ uchun $P(x)$ yolg’on bo’lganda.     | $P(x)$ rost bo’ladigan $x$ mavjud bo’lganda. |
| $\neg \forall x P(x)$ | $\exists x \neg P(x)$ | $P(x)$ yolg’on bo’ladigan $x$ mavjud bo’lganda. | Har bir $x$ uchun $P(x)$ rost bo’lganda.     |

<a id="M06-L-TAB-1.4.2"></a>
*Jadval 1.4.2: Kvantorlar uchun De Morgan qonunlari*

<a id="M06-L-EX-1.4-20"></a>
**MISOL 20**

“Rostgo’y siyosatchi bor” va “Barcha amerikaliklar chizburger iste’mol qiladi” mulohazalarining inkori nima?

*Yechilishi:* $H(x)$ orqali “$x$ rostgo’y” mulohazasini belgilaymiz. Predmet sohasi barcha siyosatchilardan iborat bo’lsin.

- Dastlabki ifoda: $\exists x H(x)$

- Inkor: $\neg \exists x H(x) \equiv \forall x \neg H(x)$

- So’z bilan ifodalanishi: “Har bir siyosatchi vijdonsiz (rostgo’y emas).”

$C(x)$ orqali “$x$ chizburger yeydi” mulohazasini belgilaymiz. Predmet sohasi barcha amerikaliklar bo’lsin.

- Dastlabki ifoda: $\forall x C(x)$

- Inkor: $\neg \forall x C(x) \equiv \exists x \neg C(x)$

- So’z bilan ifodalanishi: “Ba’zi amerikaliklar chizburger yeyishmaydi” yoki “Chizburger yemaydigan amerikalik mavjud.”

∎

---

<a id="M06-L-EX-1.4-21"></a>
**MISOL 21**

$\forall x(x^2 > x)$ va $\exists x(x^2 = 2)$ mulohazalarining inkori nima?

*Yechilishi:*

1.  $\forall x(x^2 > x)$ ning inkori $\neg \forall x(x^2 > x)$ bo’lib, u $\exists x \neg(x^2 > x)$ ga ekvivalentdir. Buni $\exists x(x^2 \le x)$ ko’rinishida qayta yozish mumkin.

2.  $\exists x(x^2 = 2)$ ning inkori $\neg \exists x(x^2 = 2)$ bo’lib, u $\forall x \neg(x^2 = 2)$ ga ekvivalentdir. Buni $\forall x(x^2 \ne 2)$ ko’rinishida yozish mumkin.

∎

---

<a id="M06-L-EX-1.4-22"></a>
**MISOL 22**

$\neg \forall x(P(x) \to Q(x))$ va $\exists x(P(x) \land \neg Q(x))$ mulohazalari mantiqiy ekvivalent ekanligini ko’rsating.

*Yechilishi:* Universal kvantorlar uchun De Morgan qonuniga ko’ra: $$\neg \forall x(P(x) \to Q(x)) \equiv \exists x \neg(P(x) \to Q(x))$$ Mantiqiy ekvivalentlik qoidalaridan bilamizki, implikatsiyaning inkori: $$\neg(P(x) \to Q(x)) \equiv P(x) \land \neg Q(x)$$ Shunday qilib, bir ifodani ikkinchisi bilan almashtirish natijasida quyidagiga ega bo’lamiz: $$\neg \forall x(P(x) \to Q(x)) \equiv \exists x(P(x) \land \neg Q(x))$$ ∎

---

### 1.4.10 Tabiiy tildan mantiqiy ifodalarga tarjima qilish <a id="M06-L-1.4.10"></a>

Ingliz tilidagi (yoki boshqa tabiiy tillardagi) gaplarni mantiqiy ifodalarga tarjima qilish matematika, mantiqiy dasturlash, sun’iy intellekt, dasturiy ta’minot muhandisligi va boshqa ko’plab fanlarda muhim vazifa hisoblanadi. Biz bu mavzuni 1.1-bo’limda o’rganishni boshlagan edik, u yerda gaplarni mantiqiy ifodalarda ko’rsatish uchun mulohazalardan foydalanganmiz. O’sha muhokamada biz tarjimasi predikatlar va kvantorlarni talab qiladigan gaplardan ataylab qochgan edik. Tabiiy tildan mantiqiy ifodalarga tarjima qilish kvantorlar kerak bo’lganda yanada murakkablashadi. Bundan tashqari, ma’lum bir gapni tarjima qilishning ko’plab usullari bo’lishi mumkin. (Natijada, bosqichma-bosqich amal qilish mumkin bo’lgan tayyor “retsept” yo’q.) Gaplarni tabiiy tildan mantiqiy ifodalarga qanday tarjima qilishni ko’rsatish uchun ba’zi misollardan foydalanamiz. Ushbu tarjimadan maqsad sodda va foydali mantiqiy ifodalarni hosil qilishdir. Ushbu bo’limda biz o’zimizni bitta kvantor yordamida mantiqiy ifodalarga tarjima qilinishi mumkin bo’lgan gaplar bilan cheklaymiz; keyingi bo’limda bir nechta kvantorlarni talab qiladigan murakkabroq gaplarni ko’rib chiqamiz.

<a id="M06-L-EX-1.4-23"></a>
**MISOL 23**

“Ushbu sinfdagi har bir talaba hisobni o’rgangan” mulohazasini predikatlar va kvantorlar yordamida ifodalang.

*Yechilishi:* Birinchidan, foydalanish uchun mos kvantorlarni aniq belgilash maqsadida gapni qayta yozamiz. Shunday qilib, quyidagiga ega bo’lamiz:

> “Ushbu sinfdagi har bir talaba uchun, u talaba hisobni o’rgangan.”

Keyin, mulohazamiz quyidagi ko’rinishni olishi uchun $x$ o’zgaruvchisini kiritamiz:

> “Ushbu sinfdagi har bir $x$ talaba uchun, $x$ hisobni o’rgangan.”

Davom etib, biz “$x$ hisobni o’rgangan” degan mulohaza bo’lgan $C(x)$ ni kiritamiz. Natijada, agar $x$ ning predmet sohasi ushbu sinfdagi talabalardan iborat bo’lsa, mulohazamizni quyidagicha tarjima qilishimiz mumkin: $$\forall x C(x)$$

Biroq, boshqa to’g’ri yondashuvlar ham mavjud; turli xil predmet sohalari va boshqa predikatlardan foydalanish mumkin. Biz tanlagan yondashuv keyinchalik olib bormoqchi bo’lgan mantiqiy xulosalarimizga bog’liq. Masalan, bizni faqat ushbu sinfdagilar emas, balki odamlarning kengroq guruhi qiziqtirishi mumkin. Agar biz predmet sohasini barcha insonlardan iborat qilib o’zgartirsak, mulohazamizni quyidagicha ifodalashimiz kerak bo’ladi:

> “Har bir inson $x$ uchun, agar $x$ ushbu sinf talabasi bo’lsa, u holda $x$ hisobni o’rgangan.”

Agar $S(x)$ predikati $x$ shaxsning ushbu sinfda ekanligini bildiruvchi mulohaza bo’lsa, mulohazamizni $\forall x (S(x) \to C(x))$ shaklida ifodalash mumkinligini ko’ramiz. [*Ehtiyot bo’ling!* Mulohazamizni $\forall x (S(x) \land C(x))$ ko’rinishida ifodalab bo’lmaydi, chunki bu ifoda barcha insonlar ushbu sinf talabalari ekanligini va hisobni o’rganganligini anglatadi!]

Nihoyat, qachonki biz insonlarning hisobdan tashqari boshqa fanlardagi bilimlari bilan ham qiziqsak, “$x$ talaba $y$ fanni o’rgangan” mulohazasi uchun ikki o’zgaruvchili $Q(x, y)$ kvantoridan foydalanishni ma’qul ko’rishimiz mumkin. U holda har ikki yondashuvda ham $C(x)$ ni $Q(x, \text{hisob})$ ga almashtirib, quyidagilarni hosil qilamiz: $$\forall x Q(x, \text{hisob}) \quad \text{yoki} \quad \forall x (S(x) \to Q(x, \text{hisob})).$$ ∎

---

23-misolda biz bir xil mulohazani predikatlar va kvantorlar yordamida ifodalashning turli xil yondashuvlarini ko’rsatdik. Biroq, biz har doim keyingi mantiqiy xulosalar uchun yetarli bo’lgan eng oddiy yondashuvni tanlashimiz kerak.

<a id="M06-L-EX-1.4-24"></a>
**MISOL 24**

“Ushbu sinfdagi qaysidir talaba Meksikaga borgan” va “Ushbu sinfdagi har bir talaba Kanada yoki Meksikaga borgan” mulohazalarini predikatlar va kvantorlar yordamida ifodalang.

*Yechilishi:* “Ushbu sinfdagi qaysidir talaba Meksikaga borgan” mulohazasi quyidagicha ma’noni anglatadi:

> “Ushbu sinfda shunday xususiyatga ega talaba borki, u talaba Meksikaga borgan.”

Mulohazamiz quyidagi ko’rinishni olishi uchun biz $x$ o’zgaruvchisini kiritishimiz mumkin:

> “Ushbu sinfda shunday $x$ talaba borki, u $x$ Meksikaga borgan xususiyatiga ega.”

Biz $M(x)$ ni kiritamiz, bu “$x$ Meksikaga borgan” degan mulohazadir. Agar $x$ ning predmet sohasi ushbu sinfdagi talabalardan iborat bo’lsa, bu birinchi mulohazani $\exists x M(x)$ deb tarjima qilishimiz mumkin. Biroq, agar bizni ushbu sinfdagi talabalardan tashqari boshqa odamlar ham qiziqtirsa, biz mulohazaga biroz boshqacha qaraymiz. Mulohazamizni quyidagicha ifodalash mumkin:

> “Shunday bir $x$ inson borki, u $x$ ushbu sinf talabasi va $x$ Meksikaga borgan xususiyatlariga ega.”

Bu holda, $x$ o’zgaruvchisi uchun predmet sohasi barcha odamlardan iborat bo’ladi. Biz “$x$ ushbu sinf talabasi” ekanligini ifodalash uchun $S(x)$ ni kiritamiz. Yechimimiz $\exists x(S(x) \land M(x))$ ga aylanadi, chunki mulohaza shunday bir $x$ inson borki, u ham ushbu sinf talabasi hamda Meksikaga borganligini ta’kidlamoqda. [*Ehtiyot bo’ling!* Mulohazamizni $\exists x(S(x) \to M(x))$ shaklida ifodalab bo’lmaydi, chunki bu ifoda sinfda bo’lmagan biror kishi mavjud bo’lganda rost bo’lib qoladi, sababi bunday $x$ shaxs uchun $S(x) \to M(x)$ qiymati **Yol** $\to$ **Rost** yoki **Yol** $\to$ **Yol** ga aylanadi va har ikki holatda ham implikatsiya rost bo’ladi.]

Xuddi shunday, ikkinchi mulohazani quyidagicha ifodalash mumkin:

> “Ushbu sinfdagi har bir $x$ uchun shunday xususiyat borki, $x$ Meksikaga borgan yoki $x$ Kanadaga borgan.”

(E’tibor bering, biz bu yerda qat’iy emas, balki istisnosiz "yoki" ni ko’zda tutyapmiz.) Biz $C(x)$ ni “$x$ Kanadaga borgan” mulohazasi deylik. Oldingi mulohazalarimizga tayanib, ko’ramizki, agar $x$ uchun predmet sohasi ushbu sinfdagi talabalardan iborat bo’lsa, bu ikkinchi mulohaza $\forall x(C(x) \lor M(x))$ shaklida ifodalanishi mumkin. Biroq, agar $x$ uchun predmet sohasi barcha odamlardan iborat bo’lsa, mulohazamizni quyidagicha ifodalash mumkin:

> “Har bir $x$ inson uchun, agar $x$ ushbu sinf talabasi bo’lsa, u holda $x$ Meksikaga borgan yoki $x$ Kanadaga borgan.”

Bu holda, mulohazani $\forall x(S(x) \to (C(x) \lor M(x)))$ ko’rinishida ifodalash mumkin. $M(x)$ va $C(x)$ ni navbati bilan $x$ Meksikaga borganini va $x$ Kanadaga borganini ifodalash uchun ishlatish o’rniga, biz “$x$ shaxs $y$ mamlakatga borgan” ni ifodalash uchun ikki o’rinli $V(x, y)$ predikatidan foydalanishimiz mumkin edi. Bu holda $V(x, \text{Meksika})$ va $V(x, \text{Kanada})$ mos ravishda $M(x)$ va $C(x)$ bilan bir xil ma’noga ega bo’lar edi va javoblarimizda ularni almashtirishimiz mumkin edi. Agar biz turli mamlakatlarga tashrif buyurgan odamlarni o’z ichiga olgan ko’plab mulohazalar bilan ishlayotgan bo’lsak, ushbu ikki o’zgaruvchili yondashuvdan foydalanishni afzal ko’rishimiz mumkin. Aks holda, soddalik uchun biz bir o’zgaruvchili $M(x)$ va $C(x)$ predikatlarida to’xtalamiz. ∎

---

### 1.4.11 Tizim spetsifikatsiyalarida kvantorlardan foydalanish <a id="M06-L-1.4.11"></a>

1.2-bo’limda biz tizim spetsifikatsiyalarini ifodalash uchun mulohazalardan foydalangan edik. Biroq, ko’plab tizim spetsifikatsiyalari predikatlar va kvantorlarni o’z ichiga oladi. Bu holat 25-misolda tasvirlangan.

*Eslatma: Kvantorlar va mantiqiy bog’lovchilar uchun amallarni bajarish ustuvorlik qoidalarini yodda tuting!*

<a id="M06-L-EX-1.4-25"></a>
**MISOL 25**

“Bir megabaytdan katta bo’lgan har bir elektron pochta xabari siqiladi” va “Agar foydalanuvchi faol bo’lsa, kamida bitta tarmoq ulanishi mavjud bo’ladi” tizim spetsifikatsiyalarini ifodalash uchun predikatlar va kvantorlardan foydalaning.

*Yechilishi:* $S(m, y)$ orqali “$m$ elektron pochta xabari $y$ megabaytdan katta” mulohazasini belgilaymiz, bu yerda $m$ o’zgaruvchisining predmet sohasi barcha pochta xabarlaridan iborat, $y$ o’zgaruvchisi esa musbat haqiqiy sondir. Shuningdek, $C(m)$ orqali “$m$ elektron pochta xabari siqiladi” mulohazasini belgilaylik. U holda “Bir megabaytdan katta bo’lgan har bir elektron pochta xabari siqiladi” spetsifikatsiyasini quyidagicha ifodalash mumkin: $$\forall m(S(m, 1) \to C(m))$$

$A(u)$ orqali “$u$ foydalanuvchi faol” mulohazasini belgilaymiz, bu yerda $u$ o’zgaruvchisining predmet sohasi barcha foydalanuvchilardan iborat. $S(n, x)$ orqali “$n$ tarmoq ulanishi $x$ holatda” mulohazasini belgilaylik, bu yerda $n$ ning predmet sohasi barcha tarmoq ulanishlaridan va $x$ ning predmet sohasi tarmoq ulanishining barcha mumkin bo’lgan holatlaridan iborat. U holda “Agar foydalanuvchi faol bo’lsa, kamida bitta tarmoq ulanishi mavjud bo’ladi” spetsifikatsiyasini quyidagicha ifodalash mumkin: $$\exists u A(u) \to \exists n S(n, \text{mavjud})$$ ∎

---

### 1.4.12 Lewis Carroll misollari <a id="M06-L-1.4.12"></a>

Lewis Carroll (asl ismi C. L. Dodgson bo‘lib, u taxallus bilan yozgan) “Alice in Wonderland” asarining muallifi bo‘lish bilan birga simvolik mantiq bo‘yicha bir nechta kitoblar ham yozgan.

Uning kitoblarida kvantorlar yordamida mantiqiy fikrlashga oid ko‘plab misollar keltirilgan. 26- va 27-misollar uning *Symbolic Logic* kitobidan olingan.

Bu misollar kvantorlar yordamida turli turdagi mulohazalarni qanday ifodalash mumkinligini

**CHARLES LUTWIDGE DODGSON — LEWIS CARROLL (1832–1898)**

Charles Lutwidge Dodgson adabiy asarlarida **Lewis Carroll** taxallusidan foydalangan. U ruhoniy oilasida 11 farzandning uchinchisi bo‘lib tug‘ilgan. 1854-yilda Oksford universitetini tamomlagan, 1857-yilda magistr darajasini olgan; 1855-yildan Oksforddagi Christ Church College da matematika o‘qituvchisi bo‘lib ishlagan. 1861-yilda ruhoniy etib tayinlangan, ammo bu sohada xizmat qilmagan. Dean Liddellning qizlari bilan do‘stligi unga mashhur *Alice in Wonderland* asarini yozishga ilhom bergan. O‘z ismi bilan geometriya, determinantlar hamda turnirlar va saylovlar matematikasi haqida asarlar yozgan; mantiqiy masalalar kitoblarini esa Lewis Carroll nomi bilan nashr qilgan.

ko‘rsatadi.

<a id="M06-L-EX-1.4-26"></a>
**MISOL 26**

Quyidagi mulohazalarni ko‘rib chiqamiz. Birinchi ikkitasi **asoslar**, uchinchisi esa **xulosa** deb ataladi. Bularning barchasi birgalikda **argument** deb ataladi.

> “Barcha sherlar vahshiy.” (*All lions are fierce.*)
>
> “Ba’zi sherlar qahva ichmaydi.” (*Some lions do not drink coffee.*)
>
> “Ba’zi vahshiy mavjudotlar qahva ichmaydi.” (*Some fierce creatures do not drink coffee.*)

keyingi mavzuda (xulosa chiqarish qoidalari) xulosa asoslardan mantiqan kelib chiqadimi yoki yo‘qmi shuni tekshirishni o‘rganamiz.

Bu misolda u kelib chiqadi.

Quyidagi predikatlarni kiritamiz:

$$P(x): \text{``x sher''}$$

$$Q(x): \text{``x vahshiy (fierce)''}$$

$$R(x): \text{``x qahva ichadi''}$$

Agar soha barcha mavjudotlardan iborat bo‘lsa, mulohazalarni quyidagicha yozish mumkin:

$$\forall x (P(x) \rightarrow Q(x))$$

$$\exists x (P(x) \land \neg R(x))$$

$$\exists x (Q(x) \land \neg R(x))$$

**Eslatma**

Ikkinchi mulohazani

$$\exists x (P(x) \rightarrow \neg R(x))$$ ko‘rinishda yozish mumkin emas.

Sababi agar $x$ sher bo‘lmasa, $P(x) \rightarrow \neg R(x)$ har doim rost bo‘ladi.

Shu sababli hatto barcha sherlar qahva ichsa ham, agar sher bo‘lmagan kamida bitta mavjudot bo‘lsa, bu mulohaza rost bo‘lib qoladi.

Xuddi shunday, uchinchi mulohazani ham

$$\exists x (Q(x) \rightarrow \neg R(x))$$

ko‘rinishda yozish mumkin emas. ∎

---

<a id="M06-L-EX-1.4-27"></a>
**MISOL 27**

Quyidagi mulohazalarni ko‘rib chiqamiz. Birinchi uchtasi asos, to‘rtinchisi esa to‘g‘ri xulosa hisoblanadi.

> “Barcha kolibrilar rang-barang.” (*All hummingbirds are richly colored.*)
>
> “Hech bir katta qush asal bilan oziqlanmaydi.” (*No large birds live on honey.*)
>
> “Asal bilan oziqlanmaydigan qushlar xira rangli.” (*Birds that do not live on honey are dull in color.*)
>
> “Kolibrilar kichik.” (*Hummingbirds are small.*)

Quyidagi predikatlarni kiritamiz:

$$P(x): \text{``x kolibri qushi''}$$

$$Q(x): \text{``x katta qush''}$$

$$R(x): \text{``x asal bilan oziqlanadi''}$$

$$S(x): \text{``x rang-barang (yorqin rangli)''}$$

soha barcha qushlardan iborat deb olamiz.

Argumentdagi mulohazalarni quyidagicha yozish mumkin:

$$\forall x (P(x) \rightarrow S(x))$$

$$\neg \exists x (Q(x) \land R(x))$$

$$\forall x (\neg R(x) \rightarrow \neg S(x))$$

$$\forall x (P(x) \rightarrow \neg Q(x))$$

**Eslatma**

Bu yerda

- “kichik” = “katta emas”

- “xira rangli” = “yorqin rangli emas”

deb qabul qilingan.

To‘rtinchi mulohaza birinchi uchta mulohazadan mantiqan kelib chiqishini ko‘rsatish uchun keyingi mavzuda (xulosa chiqarish qoidalari) o‘rganiladigan mantiqiy xulosa chiqarish qoidalaridan foydalaniladi. ∎

---

### 1.4.13 Mantiqiy dasturlash (Logic Programming) <a id="M06-L-1.4.13"></a>

Dasturlash tillarining muhim turlaridan biri predikatlar mantiqi qoidalariga asoslanib fikr yuritishga mo‘ljallangan. *Prolog* (Programming in Logic) tili 1970-yillarda sun’iy intellekt sohasida ishlayotgan kompyuter olimlari tomonidan yaratilgan bo‘lib, shunday tillarga misol bo‘la oladi.

Prolog dasturlari mulohazalardan tashkil topgan deklaratsiyalar to‘plamidan iborat bo‘lib, ular **faktlar** va **qoidalar** deb ataladi. Prolog faktlari predikatlarni qanoatlantiruvchi elementlarni ko‘rsatish orqali predikatlarni aniqlaydi. Prolog qoidalari esa yangi predikatlarni, allaqachon aniqlangan predikatlardan foydalanib, belgilash uchun ishlatiladi. Quyidagi 28-misol bu tushunchalarni ko‘rsatadi.

<a id="M06-L-EX-1.4-28"></a>
**MISOL 28**

Quyidagi Prolog dasturini ko‘rib chiqamiz. Bu dastur har bir kursning o‘qituvchisi va qaysi talabalar qaysi kursga yozilganligi haqidagi faktlarni beradi. Shunday dastur yordamida qaysi professor qaysi talabalarga dars berishi haqida so‘rovlar berish mumkin.

Bu dasturda quyidagi predikatlar ishlatiladi:

- $instructor(p,c)$ — professor $p$ kurs $c$ ning o‘qituvchisi

- $enrolled(s,c)$ — talaba $s$ kurs $c$ ga yozilgan

Masalan, Prolog dasturidagi faktlar quyidagicha bo‘lishi mumkin:

    instructor(chan,math273)
    instructor(patel,ee222)
    instructor(grossman,cs301)
    enrolled(kevin,math273)
    enrolled(juana,ee222)
    enrolled(juana,cs301)
    enrolled(kiko,math273)
    enrolled(kiko,cs301)

(Kichik harflar ishlatilgan, chunki Prologda katta harf bilan boshlangan nomlar o‘zgaruvchi sifatida qaraladi.)

Endi yangi predikat kiritamiz:

$$teaches(p,s)$$ bu “professor $p$ talaba $s$ ga dars beradi” degani.

Bu predikat quyidagi Prolog qoidasi bilan aniqlanishi mumkin:

    teaches(P,S) :- instructor(P,C), enrolled(S,C)

Bu shuni bildiradiki, agar shunday kurs $c$ mavjud bo‘lib, professor $p$ shu kursni o‘qitsa va talaba $s$ shu kursga yozilgan bo‘lsa, unda $p$ talaba $s$ ga dars beradi.

E’tibor bering, Prologda vergul ($,$) predikatlarning **kon’yunksiyasi**ni (AND) bildiradi. Shuningdek, nuqtali vergul ($;$) predikatlarning **diz’yunksiyasi**ni (OR) bildiradi.

Prolog berilgan faktlar va qoidalarga asoslanib so‘rovlarga javob beradi.

Masalan, quyidagi so‘rov:

    ?enrolled(kevin,math273)

quyidagi javobni beradi:

    yes

chunki $enrolled(kevin,math273)$ fakti dasturda mavjud.

Agar quyidagi so‘rov berilsa:

    ?enrolled(X,math273)

unda javob quyidagicha bo‘ladi:

    kevin
    kiko

Chunki Prolog $X$ o‘zgaruvchining barcha mumkin bo‘lgan qiymatlarini topadi va ular uchun $enrolled(X,math273)$ fakti rost bo‘ladi.

Xuddi shunday, Juana ga qaysi professorlar dars berishini topish uchun quyidagi so‘rov beriladi:

    ?teaches(X,juana)

Bu so‘rov quyidagi natijani qaytaradi:

    patel
    grossman

∎

---

## Mashqlar (1.4-§) <a id="M06-L-MSQ-1.4"></a>

1.  $P(x)$ mulohazasi “$x \le 4$” deb berilgan. Quyidagi ifodalarning rostlik qiymatini toping.

    1.  $P(0)$

    2.  $P(4)$

    3.  $P(6)$

2.  $P(x)$ mulohazasi “$x$ so‘zida `a` harfi bor” deb berilgan. Quyidagi ifodalarning rostlik qiymatini toping.

    1.  $P(\text{orange})$

    2.  $P(\text{lemon})$

    3.  $P(\text{true})$

    4.  $P(\text{false})$

3.  $Q(x,y)$ mulohazasi “$x$ — $y$ ning poytaxti” deb berilgan. Quyidagi ifodalarning rostlik qiymatini toping.

    1.  $Q(\text{Denver}, \text{Colorado})$

    2.  $Q(\text{Detroit}, \text{Michigan})$

    3.  $Q(\text{Massachusetts}, \text{Boston})$

    4.  $Q(\text{New York}, \text{New York})$

4.  $P(x)$ mulohazasi “$x > 1$” bo‘lsin. Quyidagi dastur bajarilganda $x$ ning qiymatini aniqlang:

    $$\text{if } P(x) \text{ then } x := 1$$

    Bu mulohaza bajarilganda $x$ ning qiymati:

    1.  $x = 0$

    2.  $x = 1$

    3.  $x = 2$

5.  $P(x)$ mulohazasi “$x$ har hafta kuni darsda besh soatdan ortiq vaqt sarflaydi” deb berilgan, bu yerda $x$ ning sohasi barcha talabalar to‘plamidir. Quyidagi kvantorlarni o‘zbek tilida ifodalang.

    1.  $\exists x P(x)$

    2.  $\forall x P(x)$

    3.  $\exists x \neg P(x)$

    4.  $\forall x \neg P(x)$

6.  $N(x)$ mulohazasi “$x$ Shimoliy Dakotaga borgan” deb berilgan. soha sifatida sizning maktabingizdagi barcha talabalar olinadi. Quyidagi kvantorlarni o‘zbek tilida ifodalang.

    1.  $\exists x N(x)$

    2.  $\forall x N(x)$

    3.  $\exists x \neg N(x)$

    4.  $\forall x \neg N(x)$

7.  Quyidagi mulohazalarni o‘zbek tiliga tarjima qiling. Bu yerda $C(x)$ “$x$ komik” va $F(x)$ “$x$ kulgili” degan ma’noni bildiradi. soha barcha odamlardan iborat.

    1.  $\forall x (C(x) \rightarrow F(x))$

    2.  $\forall x (C(x) \land F(x))$

    3.  $\exists x (C(x) \rightarrow F(x))$

    4.  $\exists x (C(x) \land F(x))$

8.  Quyidagi mulohazalarni o‘zbek tiliga tarjima qiling. Bu yerda $R(x)$ “$x$ quyon” va $H(x)$ “$x$ sakraydi” degan ma’noni bildiradi. soha barcha hayvonlardan iborat.

    1.  $\forall x (R(x) \rightarrow H(x))$

    2.  $\forall x (R(x) \land H(x))$

    3.  $\exists x (R(x) \rightarrow H(x))$

    4.  $\exists x (R(x) \land H(x))$

9.  $P(x)$ mulohazasi “$x$ rus tilida gapira oladi” va $Q(x)$ mulohazasi “$x$ C++ dasturlash tilini biladi” deb berilgan. Har bir mulohazani $P(x)$ va $Q(x)$ yordamida, kvantorlar va mantiqiy bog‘lovchilar orqali yozing. soha sizning maktabingizdagi barcha talabalar to‘plamidir.

    1.  Maktabingizda rus tilida gapira oladigan va C++ ni biladigan talaba mavjud.

    2.  Maktabingizda rus tilida gapira oladigan, lekin C++ ni bilmaydigan talaba mavjud.

    3.  Maktabingizdagi har bir talaba rus tilida gapira oladi yoki C++ ni biladi.

    4.  Maktabingizdagi hech bir talaba rus tilida gapira olmaydi yoki C++ ni bilmaydi.

10. $C(x)$ “$x$ mushukka ega”, $D(x)$ “$x$ itga ega”, va $F(x)$ “$x$ ferretga (sansarga) ega” degan mulohazalar bo‘lsin. Quyidagi mulohazalarni $C(x)$, $D(x)$ va $F(x)$ yordamida yozing. soha — sizning sinfingizdagi barcha talabalar.

    1.  Sinfingizda mushuk, it va ferretga ega talaba mavjud.

    2.  Sinfingizdagi barcha talabalar mushuk, it yoki ferretga ega.

    3.  Sinfingizdagi ba’zi talabalar mushuk va ferretga ega, lekin itga ega emas.

    4.  Sinfingizdagi hech bir talaba mushuk, it yoki ferretga ega emas.

    5.  Mushuk, it va ferret mavjud bo‘lgan uchta hayvon turining har biri uchun, sinfingizda shu hayvonga ega talaba mavjud.

11. $P(x)$ mulohazasi “$x = x^2$” bo‘lsin. Agar soha butun sonlardan iborat bo‘lsa, quyidagilarning rostlik qiymatini toping.

    1.  $P(0)$

    2.  $P(1)$

    3.  $P(2)$

    4.  $P(-1)$

    5.  $\exists x P(x)$

    6.  $\forall x P(x)$

12. $Q(x)$ mulohazasi “$x+1>2x$” bo‘lsin. Agar soha butun sonlardan iborat bo‘lsa, quyidagi mulohazalarning rostlik qiymatini toping.

    1.  $Q(0)$

    2.  $Q(-1)$

    3.  $Q(1)$

    4.  $\exists x Q(x)$

    5.  $\forall x Q(x)$

    6.  $\exists x \neg Q(x)$

    7.  $\forall x \neg Q(x)$

13. Agar soha barcha butun sonlardan iborat bo‘lsa, quyidagi mulohazalarning rostlik qiymatini aniqlang.

    1.  $\forall n(n+1>n)$

    2.  $\exists n(2n=3n)$

    3.  $\exists n(n=-n)$

    4.  $\forall n(3n\le 4n)$

14. Agar soha barcha haqiqiy sonlardan iborat bo‘lsa, quyidagi mulohazalarning rostlik qiymatini aniqlang.

    1.  $\exists x(x^3=-1)$

    2.  $\exists x(x^4<x^2)$

    3.  $\forall x((-x)^2=x^2)$

    4.  $\forall x(2x>x)$

15. Agar soha barcha butun sonlardan iborat bo‘lsa, quyidagi mulohazalarning rostlik qiymatini aniqlang.

    1.  $\forall n(n^2\ge0)$

    2.  $\exists n(n^2=2)$

    3.  $\forall n(n^2\ge n)$

    4.  $\exists n(n^2<0)$

16. Agar soha barcha haqiqiy sonlardan iborat bo‘lsa, quyidagi mulohazalarning rostlik qiymatini aniqlang.

    1.  $\exists x(x^2=2)$

    2.  $\exists x(x^2=-1)$

    3.  $\forall x(x^2+2\ge1)$

    4.  $\forall x(x^2\ne x)$

17. Agar $P(x)$ funksiyasining sohasi $\{0,1,2,3,4\}$ bo‘lsa, quyidagilarni dis’yunksiya, kon’yunksiya va inkor shaklida yozing.

    1.  $\exists xP(x)$

    2.  $\forall xP(x)$

    3.  $\exists x\neg P(x)$

    4.  $\forall x\neg P(x)$

18. Agar $P(x)$ funksiyasining sohasi $\{-2,-1,0,1,2\}$ bo‘lsa, quyidagilarni dis’yunksiya, kon’yunksiya va inkor shaklida yozing.

    1.  $\exists xP(x)$

    2.  $\forall xP(x)$

    3.  $\exists x\neg P(x)$

    4.  $\forall x\neg P(x)$

19. Har bir mulohaza uchun shunday soha keltiringki, u holda mulohaza rost bo‘lsin va boshqa soha keltiringki, u holda mulohaza yolg‘on bo‘lsin.

    1.  Hamma diskret matematika o‘rganmoqda.

    2.  Hamma 21 yoshdan katta.

    3.  Har ikki odamning onasi bir xil.

    4.  Ikki xil odamning buvisi bir xil emas.

20. Quyidagi mulohazalar uchun bir soha keltiring — unda mulohaza rost bo‘lsin, va boshqa soha — unda mulohaza yolg‘on bo‘lsin.

    1.  Hamma hind tilida gapira oladi.

    2.  21 yoshdan katta kimdir mavjud.

    3.  Har ikki odamning bir xil ismi bor.

    4.  Kimdir ikki kishidan ko‘proq odamni biladi.

21. Quyidagi mulohazalarni ikki xil usulda predikatlar, kvantorlar va mantiqiy bog‘lovchilar yordamida yozing.

    1.  Sinfingizdagi kimdir hind tilida gapira oladi.

    2.  Sinfingizdagi hamma odam do‘stona.

    3.  Sinfingizda Kaliforniyada tug‘ilmagan talaba bor.

    4.  Sinfingizdagi talaba kino ko‘rgan.

    5.  Sinfingizdagi hech bir talaba mantiqiy dasturlash kursini olmagan.

22. Quyidagi mulohazalarni predikatlar, kvantorlar va mantiqiy bog‘lovchilar yordamida ikki xil usulda yozing. soha — sinfingizdagi barcha talabalar.

    1.  Sinfingizdagi hamma odam mobil telefon ishlatadi.

    2.  Sinfingizdagi kimdir chet el filmini ko‘rgan.

    3.  Sinfingizda suza olmaydigan talaba bor.

    4.  Sinfingizdagi barcha talabalar kvadrat tenglamani yecha oladi.

    5.  Sinfingizdagi kimdir boy bo‘lishni istamaydi.

## 1.5-§. Ichma-ich kvantorlar <a id="M06-L-1.5"></a>

### 1.5.1 Kirish <a id="M06-L-1.5.1"></a>

1.4-bo‘limda biz mavjudlik kvantori ($\exists$) va umumiylik kvantori ($\forall$) ni aniqladik hamda ularni matematik mulohazalarni ifodalash uchun qanday ishlatishni ko‘rsatdik. Shuningdek, ingliz tilidagi gaplarni mantiqiy ifodalarga tarjima qilishda ham kvantorlardan qanday foydalanishni tushuntirdik. Biroq 1.4-bo‘limda biz **ichma-ich kvantorlar** (nested quantifiers) ni ko‘rib chiqmadik. Bunda bir kvantor boshqa kvantorning ta’sir doirasi ichida joylashgan bo‘ladi. Masalan:

$$\forall x \exists y (x + y = 0).$$

E’tibor bering, kvantorning ta’sir doirasidagi barcha ifodalarni mulohazaviy funksiya sifatida qarash mumkin. Masalan,

$$\forall x \exists y (x + y = 0)$$

ifodasi quyidagiga teng:

$$\forall x Q(x),$$

bu yerda $Q(x) = \exists y P(x,y)$ va

$$P(x,y) : x + y = 0.$$

Ichma-ich kvantorlar matematika va kompyuter fanida juda ko‘p uchraydi. Ba’zida bunday kvantorlarni tushunish qiyin bo‘lishi mumkin, ammo 1.4-bo‘limda o‘rganilgan qoidalar ulardan foydalanishga yordam beradi.

Ushbu bo‘limda biz ichma-ich kvantorlar bilan ishlash bo‘yicha tajriba orttiramiz. Masalan, quyidagi matematik mulohazalarni ifodalash uchun ichma-ich kvantorlar qanday ishlatilishini ko‘ramiz:

> "Ikkita musbat butun sonning yig‘indisi har doim musbat bo‘ladi."

Shuningdek, quyidagi kabi tabiiy tildagi gaplarni mantiqiy ifodalarga tarjima qilishni ham ko‘rib chiqamiz:

> "Har bir odamning aynan bitta eng yaxshi do‘sti bor."

Bundan tashqari, ichma-ich kvantorlar qatnashgan mulohazalarning inkorlarini qanday yozishni ham o‘rganamiz.

### 1.5.2 Ichma-ich kvantorlar qatnashgan mulohazalarni tushunish <a id="M06-L-1.5.2"></a>

Ichma-ich kvantorlar qatnashgan mulohazalarni tushunish uchun kvantorlar va predikatlarning ma’nosini tahlil qilish kerak. Bu 1 va 2-misollarda ko‘rsatiladi.

<a id="M06-L-EX-1.5-01"></a>
**MISOL 1**

Faraz qilaylik $x$ va $y$ o‘zgaruvchilarining sohasi barcha haqiqiy sonlardan iborat. Quyidagi mulohaza

$$\forall x \forall y (x + y = y + x)$$

barcha haqiqiy sonlar $x$ va $y$ uchun $x + y = y + x$ ekanligini bildiradi. Bu haqiqiy sonlar uchun qo‘shishning **kommutativ qonuni** hisoblanadi.

Xuddi shuningdek,

$$\forall x \exists y (x + y = 0)$$

mulohazasi shuni bildiradiki, har bir haqiqiy $x$ soni uchun shunday haqiqiy $y$ soni mavjudki, $x + y = 0$ bo‘ladi. Bu har bir haqiqiy sonning **qo‘shishga nisbatan teskari elementi** mavjudligini bildiradi.

Shunga o‘xshash tarzda,

$$\forall x \forall y \forall z (x + (y + z) = (x + y) + z)$$

mulohazasi haqiqiy sonlar uchun qo‘shishning **assotsiativ qonuni** ekanligini bildiradi. ∎

---

<a id="M06-L-EX-1.5-02"></a>
**MISOL 2**

Quyidagi mulohazani so‘z bilan ifodalang:

$$\forall x \forall y ((x > 0) \land (y < 0) \rightarrow (xy < 0)),$$

bu yerda $x$ va $y$ o‘zgaruvchilarining sohasi barcha haqiqiy sonlardan iborat.

*Yechilishi:*

Bu mulohaza shuni bildiradiki, har bir haqiqiy $x$ va har bir haqiqiy $y$ uchun, agar $x > 0$ va $y < 0$ bo‘lsa, unda $xy < 0$ bo‘ladi.

Boshqacha aytganda, agar $x$ musbat son bo‘lsa va $y$ manfiy son bo‘lsa, ularning ko‘paytmasi manfiy bo‘ladi.

Bu mulohazani qisqaroq qilib quyidagicha aytish mumkin:

> Musbat haqiqiy son va manfiy haqiqiy sonning ko‘paytmasi har doim manfiy bo‘ladi.

∎

---

#### Kvantorlarni sikllar sifatida tasavvur qilish

Bir nechta o‘zgaruvchili kvantorlar bilan ishlaganda, ularni ichma-ich sikllar (nested loops) sifatida tasavvur qilish foydali bo‘lishi mumkin.

Agar biror o‘zgaruvchining sohasi cheksiz bo‘lsa, barcha qiymatlarni to‘liq tekshirib chiqish amalda mumkin emas. Shunga qaramay, bu usul ichma-ich kvantorlarni tushunishda juda foydali.

Masalan, $\forall x \forall y P(x,y)$ mulohazasining rostligini tekshirish uchun quyidagicha fikrlash mumkin:

- barcha $x$ qiymatlari bo‘yicha yuramiz;

- har bir $x$ uchun barcha $y$ qiymatlarini tekshiramiz.

Agar barcha $x$ va $y$ qiymatlari uchun $P(x,y)$ rost bo‘lsa, unda

$$\forall x \forall y P(x,y)$$

rost bo‘ladi.

Agar biror $x$ qiymati uchun shunday $y$ topilsa-ki, $P(x,y)$ yolg‘on bo‘lsa, unda

$$\forall x \forall y P(x,y)$$

mulohazasi yolg‘on bo‘ladi.

Xuddi shunday, $\forall x \exists y P(x,y)$ mulohazasining rostligini tekshirish uchun:

- har bir $x$ uchun $P(x,y)$ rost bo‘ladigan kamida bitta $y$ qiymatini topish kerak.

Agar har bir $x$ uchun shunday $y$ topilsa, unda

$$\forall x \exists y P(x,y)$$

rost bo‘ladi. Agar biror $x$ uchun bunday $y$ topilmasa, mulohaza yolg‘on bo‘ladi.

Shuningdek, $\exists x \forall y P(x,y)$ mulohazasini tekshirish uchun:

- shunday $x$ qiymatini topish kerakki, barcha $y$ qiymatlari uchun $P(x,y)$ rost bo‘lsin.

Agar bunday $x$ topilsa, mulohaza rost; aks holda yolg‘on.

Nihoyat, $\exists x \exists y P(x,y)$ mulohazasini tekshirish uchun:

- shunday $x$ va $y$ qiymatlarini topish kifoya-ki, ular uchun $P(x,y)$ rost bo‘lsin.

Agar bunday juftlik mavjud bo‘lsa, mulohaza rost; aks holda yolg‘on.

### 1.5.3 Kvantorlar tartibi <a id="M06-L-1.5.3"></a>

Ko‘plab matematik mulohazalar bir nechta o‘zgaruvchini o‘z ichiga olgan mulohazaviy funksiyalarning bir nechta kvantorlarini o‘z ichiga oladi. Shuni ta’kidlash muhimki, kvantorlarning tartibi muhim ahamiyatga ega, agar barcha kvantorlar umumiy kvantorlar ($\forall$) bo‘lmasa yoki barchasi mavjudlik kvantorlari ($\exists$) bo‘lmasa.

Bu fikrlar 3–5-misollarda ko‘rsatiladi.

<a id="M06-L-EX-1.5-03"></a>
**MISOL 3**

$P(x,y)$ quyidagi mulohazani bildiradi deb olaylik:

$$x + y = y + x$$

Barcha o‘zgaruvchilar sohasi barcha haqiqiy sonlardan iborat bo‘lsin. Quyidagi kvantorlangan mulohazalarning rostlik qiymatlari qanday?

$$\forall x \forall y P(x,y)
\quad \text{va} \quad
\forall y \forall x P(x,y)$$

*Yechilishi:*

Kvantorlangan mulohaza

$$\forall x \forall y P(x,y)$$

quyidagi mulohazani bildiradi:

> Har bir haqiqiy $x$ va har bir haqiqiy $y$ uchun $x + y = y + x$.

$P(x,y)$ barcha haqiqiy $x$ va $y$ uchun rost bo‘lgani sababli (bu haqiqiy sonlar uchun qo‘shishning **kommutativ qonuni** bo‘lib, u haqiqiy sonlar aksiomalaridan biridir), demak

$$\forall x \forall y P(x,y)$$

rost bo‘ladi.

Endi quyidagi mulohazani ko‘rib chiqamiz:

$$\forall y \forall x P(x,y)$$

Bu mulohaza quyidagicha o‘qiladi:

> Har bir haqiqiy $y$ va har bir haqiqiy $x$ uchun $x + y = y + x$.

Bu mulohaza ham aslida quyidagi mulohaza bilan bir xil ma’noga ega:

> Har bir haqiqiy $x$ va har bir haqiqiy $y$ uchun $x + y = y + x$.

Shuning uchun

$$\forall x \forall y P(x,y)
\quad \text{va} \quad
\forall y \forall x P(x,y)$$

bir xil ma’noga ega va ikkalasi ham rostdir. ∎

---

Bu misol shuni ko‘rsatadiki: agar mulohazada faqat umumiy kvantorlar ($\forall$) ishlatilgan bo‘lsa, ularning tartibini almashtirish mulohaza ma’nosini o‘zgartirmaydi.

<a id="M06-L-EX-1.5-04"></a>
**MISOL 4**

$Q(x,y)$ quyidagi mulohazani bildiradi deb olaylik:

$$x + y = 0$$

Barcha o‘zgaruvchilar sohasi barcha haqiqiy sonlardan iborat bo‘lsin.

Quyidagi kvantorlangan mulohazalarning rostlik qiymatlarini aniqlang:

$$\exists y \forall x Q(x,y)
\quad \text{va} \quad
\forall x \exists y Q(x,y)$$

*Yechilishi:*

Kvantorlangan mulohaza

$$\exists y \forall x Q(x,y)$$

quyidagi mulohazani bildiradi:

> Shunday haqiqiy $y$ soni mavjudki, har bir haqiqiy $x$ uchun $Q(x,y)$ bajariladi.

$y$ ning qaysi qiymati tanlanishidan qat’i nazar, $x+y=0$ tenglama faqat bitta $x$ qiymati uchun bajariladi. Chunki barcha haqiqiy $x$ lar uchun $x+y=0$ ni qanoatlantiradigan bitta ham haqiqiy $y$ mavjud emas. Shuning uchun

$$\exists y \forall x Q(x,y)$$

mulohazasi yolg‘ondir.

Endi quyidagi kvantorlangan mulohazani ko‘rib chiqamiz:

$$\forall x \exists y Q(x,y)$$

Bu mulohaza quyidagini bildiradi:

> Har bir haqiqiy $x$ uchun shunday haqiqiy $y$ mavjudki, $Q(x,y)$ bajariladi.

Har qanday haqiqiy $x$ berilganda, $x+y=0$ ni qanoatlantiradigan haqiqiy $y$ mavjud, ya’ni

$$y = -x$$

Demak,

$$\forall x \exists y Q(x,y)$$

mulohazasi rostdir. ∎

---

**E’tibor bering:** ekzistensial ($\exists$) va universal ($\forall$) kvantorlarning tartibi muhim ahamiyatga ega.

Misol 4 shuni ko‘rsatadiki, kvantorlarning tartibi o‘zgarishi mulohaza ma’nosini ham o‘zgartiradi. Masalan,

$$\exists y \forall x P(x,y)
\quad \text{va} \quad
\forall x \exists y P(x,y)$$

mulohazalari mantiqan teng emas.

$$\exists y \forall x P(x,y)$$

mulohazasi rost bo‘lishi uchun shunday bitta $y$ qiymati mavjud bo‘lishi kerakki, barcha $x$ lar uchun $P(x,y)$ rost bo‘lsin. Demak, $y$ ning qiymati $x$ ga bog‘liq emas, u barcha $x$ lar uchun bir xil bo‘lishi kerak.

Boshqa tomondan,

$$\forall x \exists y P(x,y)$$

mulohazasi rost bo‘lishi uchun har bir $x$ uchun $P(x,y)$ ni rost qiladigan $y$ topilishi kerak. Bu holda $y$ ning qiymati $x$ ga bog‘liq bo‘lishi mumkin.

Boshqacha aytganda, ikkinchi holatda $y$ $x$ ga bog‘liq bo‘lishi mumkin, birinchi holatda esa $y$ $x$ dan mustaqil bo‘lishi kerak.

Bu kuzatuvlardan quyidagicha xulosa kelib chiqadi:

Agar

$$\exists y \forall x P(x,y)$$

rost bo‘lsa, unda

$$\forall x \exists y P(x,y)$$

ham rost bo‘ladi.

Lekin aksincha holat har doim ham to‘g‘ri emas. Ya’ni

$$\forall x \exists y P(x,y)$$

rost bo‘lishi

$$\exists y \forall x P(x,y)$$

rost bo‘lishini kafolatlamaydi.

Ikki o‘zgaruvchili kvantorlarning turli kombinatsiyalarining ma’nolari 1.5.1-jadvalda jamlangan.

<a id="M06-L-TAB-1.5.1"></a>
*Jadval 1.5.1: Ikki o‘zgaruvchili kvantorlar*

|                                     **Mulohaza**                                     | **Qachon rost?**                                          | **Qachon yolg‘on?**                                          |
|:------------------------------------------------------------------------------------:|:----------------------------------------------------------|:-------------------------------------------------------------|
| $\begin{array}{c}\forall x \forall y P(x,y)\\ \forall y \forall x P(x,y)\end{array}$ | $P(x,y)$ barcha $x,y$ juftliklari uchun rost.             | Shunday $x,y$ juftlik mavjudki, $P(x,y)$ yolg‘on.            |
|                             $\forall x \exists y P(x,y)$                             | Har bir $x$ uchun shunday $y$ mavjudki, $P(x,y)$ rost.    | Shunday $x$ mavjudki, barcha $y$ lar uchun $P(x,y)$ yolg‘on. |
|                             $\exists x \forall y P(x,y)$                             | Shunday $x$ mavjudki, barcha $y$ lar uchun $P(x,y)$ rost. | Har bir $x$ uchun shunday $y$ mavjudki, $P(x,y)$ yolg‘on.    |
| $\begin{array}{c}\exists x \exists y P(x,y)\\ \exists y \exists x P(x,y)\end{array}$ | Shunday $x,y$ juftlik mavjudki, $P(x,y)$ rost.            | Barcha $x,y$ juftliklari uchun $P(x,y)$ yolg‘on.             |

Ikki o‘zgaruvchidan ortiq kvantorlar ham keng qo‘llaniladi, buni 5-misolda ko‘ramiz.

<a id="M06-L-EX-1.5-05"></a>
**MISOL 5**

$Q(x,y,z)$ quyidagi mulohazani bildiradi deb olaylik:

$$x + y = z$$

Barcha o‘zgaruvchilar sohasi barcha haqiqiy sonlardan iborat bo‘lsin.

Quyidagi mulohazalarning rostlik qiymatini aniqlang:

$$\forall x \forall y \exists z \; Q(x,y,z)$$

va

$$\exists z \forall x \forall y \; Q(x,y,z)$$

*Yechilishi:*

Faraz qilaylik $x$ va $y$ qiymatlar bilan berilgan bo‘lsin. Unda shunday haqiqiy $z$ soni mavjudki

$$x + y = z.$$

Shuning uchun quyidagi kvantorlangan mulohaza

$$\forall x \forall y \exists z Q(x,y,z)$$

ya’ni quyidagi mulohaza

> Har bir haqiqiy $x$ va har bir haqiqiy $y$ uchun shunday haqiqiy $z$ mavjudki, $x+y=z$.

rost bo‘ladi.

Bu yerda kvantorlarning tartibi muhim, chunki quyidagi kvantorlangan mulohaza

$$\exists z \forall x \forall y Q(x,y,z)$$

ya’ni quyidagi mulohazani bildiradi:

> Shunday haqiqiy $z$ mavjudki, barcha haqiqiy $x$ va barcha haqiqiy $y$ lar uchun $$x + y = z.$$

Bu mulohaza yolg‘on, chunki barcha $x$ va $y$ qiymatlari uchun $x+y=z$ tenglamani qanoatlantiradigan bitta ham $z$ qiymati mavjud emas. ∎

---

### 1.5.4 Matematik mulohazalarni ichma-ich kvantorlar qatnashgan mulohazalarga tarjima qilish <a id="M06-L-1.5.4"></a>

Tabiiy tilda ifodalangan matematik mulohazalar mantiqiy ifodalarga tarjima qilinishi mumkin. Buni 6–8-misollar ko‘rsatadi.

<a id="M06-L-EX-1.5-06"></a>
**MISOL 6**

Quyidagi mulohazani mantiqiy ifodaga tarjima qiling:

> “Ikkita musbat butun sonning yig‘indisi har doim musbat bo‘ladi.”

*Yechilishi:*

Bu mulohazani mantiqiy ifodaga tarjima qilish uchun avval uni yashirin kvantorlar va soha aniq ko‘rinadigan shaklga keltiramiz:

> “Har qanday ikkita butun son uchun, agar bu sonlar musbat bo‘lsa, ularning yig‘indisi ham musbat bo‘ladi.”

Endi $x$ va $y$ o‘zgaruvchilarini kiritamiz va quyidagi mulohazani hosil qilamiz:

> “Barcha musbat butun sonlar $x$ va $y$ uchun $x+y$ musbat.”

Shunday qilib, bu mulohazani quyidagicha yozish mumkin:

$$\forall x \forall y ((x>0) \land (y>0) \rightarrow (x+y>0)),$$

bu yerda $x$ va $y$ o‘zgaruvchilarining sohasi barcha butun sonlardan iborat.

E’tibor bering, bu mulohazani soha sifatida faqat musbat butun sonlarni olib ham yozish mumkin. Unda mulohaza quyidagicha bo‘ladi:

> “Har qanday ikkita musbat butun son uchun ularning yig‘indisi musbat.”

Bu holda mulohaza quyidagicha yoziladi:

$$\forall x \forall y (x+y>0),$$

bu yerda $x$ va $y$ o‘zgaruvchilarining sohasi barcha musbat butun sonlardan iborat. ∎

---

<a id="M06-L-EX-1.5-07"></a>
**MISOL 7**

Quyidagi mulohazani mantiqiy ifodaga tarjima qiling:

> “Nol sonidan tashqari har bir haqiqiy sonning ko‘paytma bo‘yicha teskarisi mavjud.”

(Bu yerda haqiqiy son $x$ ning **ko‘paytma bo‘yicha teskarisi** deganda shunday haqiqiy $y$ son tushuniladiki, $xy=1$ bo‘ladi.)

*Yechilishi:*

Avval mulohazani quyidagicha qayta yozamiz:

> “Noldan farqli har bir haqiqiy $x$ uchun $x$ ning ko‘paytma bo‘yicha teskarisi mavjud.”

Buni yana quyidagicha yozish mumkin:

> “Har bir haqiqiy $x$ uchun, agar $x \ne 0$ bo‘lsa, unda shunday haqiqiy $y$ mavjudki $xy=1$.”

Shunday qilib, bu mulohaza quyidagicha yoziladi:

$$\forall x ((x \ne 0) \rightarrow \exists y (xy = 1)).$$ ∎

---

Sizga tanish bo‘lishi mumkin bo‘lgan yana bir misol — bu limit tushunchasi bo‘lib, u hisob (calculus) fanida muhim ahamiyatga ega.

<a id="M06-L-EX-1.5-08"></a>
**MISOL 8**

*(Matematik analiz bilimini talab qiladi.)*

Haqiqiy o‘zgaruvchili $f(x)$ funksiyaning $a$ nuqtadagi limit ta’rifini kvantorlar yordamida ifodalang.

*Yechilishi:*

Ma’lumki, quyidagi mulohazaning ta’rifi

$$\lim_{x \to a} f(x) = L$$

quyidagicha ifodalanadi:

Har bir $\varepsilon > 0$ uchun shunday $\delta > 0$ mavjudki, agar

$$0 < |x-a| < \delta$$

bo‘lsa, unda

$$|f(x)-L| < \varepsilon$$

bo‘ladi.

Limit ta’rifi kvantorlar yordamida quyidagicha yoziladi:

$$\forall \varepsilon \; \exists \delta \; \forall x
(0 < |x-a| < \delta \rightarrow |f(x)-L| < \varepsilon).$$

Bu yerda $\varepsilon$ va $\delta$ o‘zgaruvchilarining sohasi barcha musbat haqiqiy sonlardan, $x$ ning sohasi esa barcha haqiqiy sonlardan iborat.

Bu ta’rifni quyidagicha ham yozish mumkin:

$$\forall \varepsilon > 0 \; \exists \delta > 0 \; \forall x
(0 < |x-a| < \delta \rightarrow |f(x)-L| < \varepsilon),$$

bu holda $\varepsilon$ va $\delta$ ning sohasi barcha haqiqiy sonlardan iborat bo‘ladi, musbatlik sharti esa kvantorning o‘ziga yozilgan.

Bu yerda **cheklangan kvantorlar** ishlatilgan. Eslatma: $\forall x > 0 \; P(x)$ degani $x>0$ bo‘lgan barcha $x$ lar uchun $P(x)$ rost degan ma’noni bildiradi. ∎

---

### 1.5.5 Ichma-ich kvantorlarni tabiiy tilga tarjima qilish <a id="M06-L-1.5.5"></a>

Ichma-ich kvantorlar qatnashgan mantiqiy ifodalarni tabiiy tilga tarjima qilish ba’zan murakkab bo‘lishi mumkin. Bunday ifodalarni tarjima qilishning birinchi qadami — kvantorlar va predikatlar nimani anglatishini yozib chiqishdir. Keyin bu ma’noni oddiyroq gap shaklida ifodalash mumkin. Bu jarayon 9 va 10-misollarda ko‘rsatiladi.

<a id="M06-L-EX-1.5-09"></a>
**MISOL 9**

Quyidagi mulohazani o‘zbek tiliga tarjima qiling:

$$\forall x (C(x) \vee \exists y (C(y) \land F(x,y)))$$

Bu yerda

$$C(x) : x \text{ kompyuterga ega}$$

$$F(x,y) : x \text{ va } y \text{ do‘st}$$

va $x$ hamda $y$ ning sohasi maktabingizdagi barcha talabalardan iborat.

*Yechilishi:*

Bu mulohaza shuni bildiradi: maktabingizdagi har bir talaba uchun quyidagilardan biri bajariladi:

- u kompyuterga ega,

- yoki shunday talaba $y$ mavjudki, $y$ kompyuterga ega va $x$ hamda $y$ do‘st.

Boshqacha aytganda, maktabingizdagi har bir talaba kompyuterga ega yoki kompyuterga ega bo‘lgan do‘stga ega. ∎

---

<a id="M06-L-EX-1.5-10"></a>
**MISOL 10**

Quyidagi mulohazani o‘zbek tiliga tarjima qiling:

$$\exists x \forall y \forall z ((F(x,y) \land F(x,z) \land (y \neq z)) \rightarrow \neg F(y,z)).$$

Bu yerda $F(a,b)$ degani $a$ va $b$ do‘st degani, $x$, $y$ va $z$ ning sohasi esa maktabingizdagi barcha talabalar.

*Yechilishi:*

Avval quyidagi ifodani ko‘rib chiqamiz:

$$(F(x,y) \land F(x,z) \land (y \neq z)) \rightarrow \neg F(y,z).$$

Bu shuni bildiradiki: agar $x$ talaba $y$ va $z$ talabalar bilan do‘st bo‘lsa va $y \neq z$ bo‘lsa, unda $y$ va $z$ bir-biri bilan do‘st emas.

Endi butun ifodani ko‘rib chiqamiz. Uch marta kvantor qo‘llanilgan bu mulohaza shuni bildiradiki:

> Shunday bir talaba mavjudki, uning do‘stlari bir-biri bilan do‘st emas.

Boshqacha aytganda, shunday talaba bor-ki, uning ikki xil do‘sti bir-biri bilan do‘st emas. ∎

---

### 1.5.6 Tabiiy tildagi gaplarni mantiqiy ifodalarga tarjima qilish <a id="M06-L-1.5.6"></a>

1.4-bo‘limda biz kvantorlar yordamida gaplarni mantiqiy ifodalarga qanday tarjima qilish mumkinligini ko‘rdik. Biroq, biz ichma-ich kvantorlarni talab qiladigan gaplarni ko‘rib chiqmadik. Endi shunday gaplarni tarjima qilishni ko‘rib chiqamiz.

<a id="M06-L-EX-1.5-11"></a>
**MISOL 11**

Quyidagi mulohazani mantiqiy ifodaga tarjima qiling:

> “Agar biror kishi ayol bo‘lsa va ota-ona bo‘lsa, unda bu kishi kimningdir onasidir.”

Predikatlar, kvantorlar va mantiqiy bog‘lovchilar yordamida yozing. soha — barcha odamlar.

*Yechilishi:*

“Agar biror kishi ayol bo‘lsa va ota-ona bo‘lsa, unda bu kishi kimningdir onasidir” degan mulohazani quyidagicha yozish mumkin:

> “Har bir $x$ uchun, agar $x$ ayol bo‘lsa va ota-ona bo‘lsa, unda shunday $y$ mavjudki, $x$ $y$ ning onasidir.”

Quyidagi predikatlarni kiritamiz:

$$F(x): \; x \text{ ayol}$$

$$P(x): \; x \text{ ota-ona}$$

$$M(x,y): \; x \text{ — } y \text{ ning onasi}$$

Unda asl mulohaza quyidagicha yoziladi:

$$\forall x((F(x)\land P(x))\rightarrow \exists yM(x,y)).$$

Bo‘sh kvantorlash qoidasi (*null quantification*) yordamida $\exists y$ kvantorini $\forall x$ dan keyin yozish mumkin, chunki $y$ o‘zgaruvchisi $F(x)\land P(x)$ da qatnashmaydi. Shunday qilib, mantiqan teng ifoda quyidagicha bo‘ladi:

$$\forall x\exists y((F(x)\land P(x))\rightarrow M(x,y)).$$ ∎

---

<a id="M06-L-EX-1.5-12"></a>
**MISOL 12**

Quyidagi mulohazani mantiqiy ifoda yordamida yozing:

> “Har bir odamning aynan bitta eng yaxshi do‘sti bor.”

Predikatlar, kvantorlar va mantiqiy bog‘lovchilar yordamida yozing. soha — barcha odamlar.

*Yechilishi:*

“Har bir odamning aynan bitta eng yaxshi do‘sti bor” degan mulohazani quyidagicha yozish mumkin:

> “Har bir $x$ odam uchun $x$ ning aynan bitta eng yaxshi do‘sti mavjud.”

Buni universal kvantor yordamida quyidagicha yozish mumkin:

$$\forall x(\text{$x$ ning aynan bitta eng yaxshi do‘sti bor}).$$

Endi $B(x,y)$ predikatini kiritamiz:

$$B(x,y): \; y \text{ — } x \text{ ning eng yaxshi do‘sti}.$$

$x$ ning aynan bitta eng yaxshi do‘sti bor degani:

- shunday $y$ mavjudki $y$ $x$ ning eng yaxshi do‘sti;

- va agar $z$ $y$ dan farqli bo‘lsa, unda $z$ $x$ ning eng yaxshi do‘sti emas.

Bu quyidagicha yoziladi:

$$\exists y(B(x,y)\land \forall z((z\ne y)\rightarrow \neg B(x,z))).$$

Shunday qilib, asl mulohaza quyidagicha yoziladi:

$$\forall x\exists y(B(x,y)\land \forall z((z\ne y)\rightarrow \neg B(x,z))).$$

**Eslatma.**

Bu mulohazani quyidagicha ham yozish mumkin:

$$\forall x\exists !yB(x,y),$$

bu yerda $\exists !y$ **yagona mavjudlik kvantori** (uniqueness quantifier) bo‘lib, u 1.4-bo‘limda ta’riflangan. ∎

---

<a id="M06-L-EX-1.5-13"></a>
**MISOL 13**

Kvantorlar yordamida quyidagi mulohazani ifodalang:

> “Dunyodagi barcha aviakompaniyalarning reyslarida uchgan ayol mavjud.”

*Yechilishi:*

$P(w,f)$ predikatini “$w$ $f$ reysida uchgan” deb, $Q(f,a)$ predikatini esa “$f$ $a$ aviakompaniyasining reysi” deb olaylik.

Unda mulohazani quyidagicha yozish mumkin:

$$\exists w \forall a \exists f (P(w,f) \land Q(f,a)).$$

Bu yerda sohalar quyidagicha:

- $w$ — dunyodagi barcha ayollar,

- $f$ — barcha samolyot reyslari,

- $a$ — barcha aviakompaniyalar.

Bu mulohazani yana quyidagicha ham yozish mumkin:

$$\exists w \forall a \exists f R(w,f,a),$$

bu yerda

$$R(w,f,a)$$

“$w$ $a$ aviakompaniyasining $f$ reysida uchgan” degan ma’noni bildiradi.

Garchi bu yozuv qisqaroq bo‘lsa ham, u o‘zgaruvchilar orasidagi bog‘lanishni biroz yashiradi. Shu sababli birinchi ifoda ko‘pincha afzal ko‘riladi. ∎

---
