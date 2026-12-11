<!-- Generated from 4-mavzu_Mantiqiy_elementlar_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. -->

## 3.3-§. Mantiqiy elementlar (Logic Gates) <a id="M04-L-3.3"></a>

### 3.3.1 Kirish <a id="M04-L-3.3.1"></a>

Bul algebrasi elektron qurilmalar sxemalarini modellashtirish uchun qo‘llaniladi. Bunday qurilmaning har bir kirishi va har bir chiqishi $\{0,1\}$ to‘plamining elementi sifatida qaralishi mumkin. Kompyuter yoki boshqa elektron qurilma bir nechta sxemalardan tashkil topadi. Har bir sxema 3.1 va 3.2-bo‘limlarda o‘rganilgan Bul algebrasi qoidalari asosida loyihalanishi mumkin.

Sxemalarning asosiy qurilish elementlari **mantiqiy elementlar** (gates) deb ataladi va ular 1.2-bo‘limda kiritilgan. Har bir mantiqiy element ma’lum bir Bul amalini bajaradi. Ushbu bo‘limda biz mantiqiy elementlarning bir nechta turlarini aniqlaymiz. Bu elementlardan foydalanib, turli xil vazifalarni bajaradigan sxemalarni loyihalashda Bul algebrasi qoidalarini qo‘llaymiz.

<figure>
<p>
<a id="M04-L-FIG-3.3.1"></a>
*Rasm 3.3.1: Mantiqiy elementlarning asosiy turlari: (a) inkorlovchi (NOT), (b) YOKI (OR), (c) VA (AND).*
</p>
</figure>

Bul algebrasi qoidalariga asoslanib loyihalangan ushbu sxemalar turli xil vazifalarni bajaradi. Bu bobda o‘rganiladigan sxemalar shunday chiqish hosil qiladiki, u faqat kirish qiymatlariga bog‘liq bo‘ladi va sxemaning joriy holatiga bog‘liq bo‘lmaydi. Boshqacha aytganda, bunday sxemalar xotira imkoniyatiga ega emas.

Shunday sxemalar **kombinatsion sxemalar** (*combinational circuits*) yoki **mantiqiy tarmoqlar** (*gating networks*) deb ataladi.

#### 

Biz kombinatsion sxemalarni uch turdagi mantiqiy elementlar yordamida quramiz. Birinchi tur — bu **inkorlovchi element (inverter)**. U bitta Bul o‘zgaruvchisining qiymatini kirish sifatida qabul qiladi va uning inkorini chiqish sifatida hosil qiladi. Inkorlovchi element uchun ishlatiladigan belgi 3.3.1-rasmda ko‘rsatilgan. Inkorlovchi elementning kirishi chap tomondan elementga kirib keladi, chiqishi esa o‘ng tomondan elementdan chiqib ketadi.

#### 

Keyingi foydalaniladigan element turi — bu **YOKI elementi (OR gate)**. Ushbu elementning kirishlari ikki yoki undan ortiq Bul o‘zgaruvchilarining qiymatlaridan iborat bo‘ladi. Chiqish qiymati esa ushbu qiymatlarning Bul yig‘indisi bo‘ladi. OR elementi uchun belgi 3.3.1-rasmda keltirilgan. OR elementining kirishlari chap tomondan elementga kiradi, chiqishi esa o‘ng tomondan chiqadi.

#### 

Uchinchi turdagi element — bu **VA elementi (AND gate)**. Ushbu elementning kirishlari ham ikki yoki undan ortiq Bul o‘zgaruvchilarining qiymatlaridan iborat. Chiqish qiymati esa ushbu qiymatlarning Bul ko‘paytmasiga teng bo‘ladi. AND elementi uchun belgi 3.3.1-rasmda ko‘rsatilgan. AND elementining kirishlari chap tomondan kiradi, chiqishi esa o‘ng tomondan chiqadi.

#### 

Biz AND va OR elementlariga bir nechta kirishlar berilishiga ruxsat beramiz. Bu elementlarning barcha kirishlari chap tomondan elementga ulanadi, chiqish esa o‘ng tomondan olinadi. $n$ ta kirishga ega bo‘lgan AND va OR elementlariga misollar 3.3.2-rasmda ko‘rsatilgan.

<figure>
<p>
<a id="M04-L-FIG-3.3.2"></a>
*Rasm 3.3.2: <span class="math inline"><em>n</em></span> ta kirishga ega bo‘lgan VA va YOKI elementlari.*
</p>
</figure>

### 3.3.2 Mantiqiy elementlar kombinatsiyalari <a id="M04-L-3.3.2"></a>

Kombinatsion sxemalar inkorlovchi elementlar (inverter), YOKI (OR) va VA (AND) mantiqiy elementlarining kombinatsiyasi yordamida qurilishi mumkin. Kombinatsion sxemalar tuzilganda, ayrim mantiqiy elementlar bir xil kirishlardan foydalanishi mumkin. Bu holat sxemalarni tasvirlashda ikki xil usulda ko‘rsatiladi. Birinchi usulda, ma’lum bir kirishdan foydalanadigan barcha mantiqiy elementlarni ko‘rsatish uchun tarmoqlanish (branching) ishlatiladi. Ikkinchi usulda esa, ushbu kirish har bir mantiqiy element uchun alohida-alohida ko‘rsatiladi.

3.3.3-rasmda bir xil kirish qiymatlariga ega bo‘lgan mantiqiy elementlarni tasvirlashning ushbu ikki usuli ko‘rsatilgan. Shuningdek, 3.3.3-rasmdan ko‘rinib turibdiki, bir mantiqiy elementdan olingan chiqish boshqa bir yoki bir nechta mantiqiy elementlar uchun kirish sifatida ishlatilishi mumkin. 3.3.3-rasmdagi ikkala chizma ham $$xy+\overline{x}y$$ ifodani hosil qiladigan sxemani tasvirlaydi.

<figure>
<p>
<a id="M04-L-FIG-3.3.3"></a>
*Rasm 3.3.3: Bir xil sxemani chizishning ikki xil usuli: yuqorida — har bir kirish alohida, pastda — tarmoqlanish bilan.*
</p>
</figure>

<a id="M04-L-EX-3.3-01"></a>
**MISOL 1**

Quyidagi chiqishlarni hosil qiluvchi sxemalarni tuzing:

1.  $(x+y)\overline{x}$,

2.  $\overline{x}(y+\overline{z})$,

3.  $(x+y+z)(\overline{x}\,\overline{y}\,\overline{z})$.

*Yechilishi:* Ushbu chiqishlarni hosil qiluvchi sxemalar 3.3.4-rasmda ko‘rsatilgan. ∎

---

<figure>
<p>(a) </p>
<p>(b) </p>
<p>(c) </p>
<p>
<a id="M04-L-FIG-3.3.4"></a>
*Rasm 3.3.4: 1-misoldagi chiqishlarni hosil qiluvchi sxemalar.*
</p>
</figure>

### 3.3.3 Sxemalarga misollar <a id="M04-L-3.3.3"></a>

Biz ba’zi foydali funksiyalarni bajaradigan zanjirlarga doir bir nechta misollar keltiramiz.

<a id="M04-L-EX-3.3-02"></a>
**MISOL 2**

Uch kishidan iborat qo‘mita tashkilot uchun masalalar bo‘yicha qaror qabul qiladi. Har bir shaxs yuzaga kelgan har bir taklif bo‘yicha *ha* yoki *yo‘q* deb ovoz beradi. Agar taklif kamida ikki kishining *ha* ovozini olsa, u qabul qilingan hisoblanadi. Taklif qabul qilingan-qilinmaganini aniqlovchi sxemani loyihalang.

*Yechilishi:* Agar birinchi shaxs *ha* deb ovoz bersa, $x=1$, aks holda $x=0$ bo‘lsin; ikkinchi shaxs *ha* deb ovoz bersa, $y=1$, aks holda $y=0$ bo‘lsin; uchinchi shaxs *ha* deb ovoz bersa, $z=1$, aks holda $z=0$ bo‘lsin. Demak, $x$, $y$ va $z$ kirishlardan kamida ikkitasi $1$ ga teng bo‘lganda chiqishda $1$ hosil qiladigan sxema loyihalanishi kerak.

Ushbu chiqish qiymatlariga ega bo‘lgan Bul funksiyasining bitta ifodasi $xy + xz + yz$ ko‘rinishida beriladi (3.1-bo‘limdagi 12-mashqqa qarang). Ushbu funksiyani amalga oshiruvchi sxema 3.3.5-rasmda ko‘rsatilgan. ∎

---

<figure>
<p>
<a id="M04-L-FIG-3.3.5"></a>
*Rasm 3.3.5: Ko‘pchilik ovoz berish (majoritar) sxemasi.*
</p>
</figure>

<a id="M04-L-EX-3.3-03"></a>
**MISOL 3**

Ba’zan yoritish moslamalari bir nechta kalit yordamida boshqariladi. Shunday sxemalar loyihalash kerakki, kalitlardan istalgan bittasini o‘zgartirish (yoqish yoki o‘chirish) chiroq o‘chiq bo‘lsa uni yoqsin, yoqilgan bo‘lsa esa uni o‘chirsin. Ikkita kalit bo‘lganda va uchta kalit bo‘lganda bu vazifani bajaradigan sxemalarni loyihalang.

---

*Yechilishi:* Avval ikki xil kalit ishlatilganda yoritish moslamasini boshqaradigan sxemani loyihalashdan boshlaymiz. Birinchi kalit yopiq (yoqilgan) bo‘lsa $x=1$, ochiq (o‘chirilgan) bo‘lsa $x=0$ bo‘lsin; ikkinchi kalit yopiq bo‘lsa $y=1$, ochiq bo‘lsa $y=0$ bo‘lsin. Chiroq yoqilgan bo‘lsa $F(x,y)=1$, o‘chiq bo‘lsa $F(x,y)=0$ bo‘lsin.

Ixtiyoriy ravishda shunday kelishib olamizki, ikkala kalit ham yopiq bo‘lganda chiroq yoqilgan bo‘lsin, ya’ni $F(1,1)=1$. Bu tanlov $F$ funksiyaning boshqa qiymatlarini aniqlab beradi. Ikki kalitdan bittasi ochiq bo‘lganda chiroq o‘chadi, ya’ni $F(1,0)=0$ va $F(0,1)=0$. Agar ikkala kalit ham ochiq bo‘lsa, chiroq yana yoqiladi, ya’ni $F(0,0)=1$. Bu qiymatlar 3.3.1-jadvalda keltirilgan.

<a id="M04-L-TAB-3.3.1"></a>
*Jadval 3.3.1: Ikki kalit uchun $F(x,y)$*

| $x$ | $y$ | $F(x,y)$ |
|:---:|:---:|:--------:|
|  1  |  1  |    1     |
|  1  |  0  |    0     |
|  0  |  1  |    0     |
|  0  |  0  |    1     |

E’tibor bering, bu holda $$F(x,y)=xy+\overline{x}\,\overline{y}.$$ Ushbu funksiya 3.3.6-rasmda ko‘rsatilgan sxema yordamida amalga oshiriladi.

<figure>
<p>
<a id="M04-L-FIG-3.3.6"></a>
*Rasm 3.3.6: Ikki kalit yordamida boshqariladigan chiroq uchun sxema.*
</p>
</figure>

#### 

Endi uchta kalit uchun sxema loyihalaymiz. $x$, $y$ va $z$ — uchta kalitning har biri yopiq yoki ochiq ekanligini ko‘rsatuvchi Bul o‘zgaruvchilar bo‘lsin. Birinchi kalit yopiq bo‘lsa $x=1$, ochiq bo‘lsa $x=0$; ikkinchi kalit yopiq bo‘lsa $y=1$, ochiq bo‘lsa $y=0$; uchinchi kalit yopiq bo‘lsa $z=1$, ochiq bo‘lsa $z=0$ bo‘lsin. Chiroq yoqilgan bo‘lsa $F(x,y,z)=1$, o‘chirilgan bo‘lsa $F(x,y,z)=0$ bo‘lsin.

Ixtiyoriy ravishda shunday belgilaymizki, uchala kalit ham yopiq bo‘lganda chiroq yoqilgan bo‘lsin, ya’ni $F(1,1,1)=1$. Bu tanlov $F$ funksiyaning boshqa barcha qiymatlarini aniqlab beradi. Agar biror bitta kalit ochilsa, chiroq o‘chadi, ya’ni $$F(1,1,0)=F(1,0,1)=F(0,1,1)=0.$$ Agar yana bir (ikkinchi) kalit ochilsa, chiroq yonadi, shuning uchun $$F(1,0,0)=F(0,1,0)=F(0,0,1)=1.$$ Nihoyat, uchala kalit ham ochiq bo‘lganda chiroq yana o‘chadi, ya’ni $F(0,0,0)=0$. Bu qiymatlar 3.3.2-jadvalda keltirilgan.

<a id="M04-L-TAB-3.3.2"></a>
*Jadval 3.3.2: Uch kalit uchun $F(x,y,z)$*

| $x$ | $y$ | $z$ | $F(x,y,z)$ |
|:---:|:---:|:---:|:----------:|
|  1  |  1  |  1  |     1      |
|  1  |  1  |  0  |     0      |
|  1  |  0  |  1  |     0      |
|  1  |  0  |  0  |     1      |
|  0  |  1  |  1  |     0      |
|  0  |  1  |  0  |     1      |
|  0  |  0  |  1  |     1      |
|  0  |  0  |  0  |     0      |

$F$ funksiyani ko‘paytmalar yig‘indisi (sum-of-products) yoyilmasi orqali quyidagicha ifodalash mumkin: $$F(x,y,z)=xyz+x\overline{y}\,\overline{z}+\overline{x}y\overline{z}+\overline{x}\,\overline{y}z.$$ (Bu — $x\oplus y\oplus z$: yopiq kalitlar soni toq bo‘lganda chiroq yonadi.) Ushbu funksiyani amalga oshiruvchi sxema 3.3.7-rasmda ko‘rsatilgan. ∎

<figure>
<p>
<a id="M04-L-FIG-3.3.7"></a>
*Rasm 3.3.7: Uchta kalit yordamida boshqariladigan yoritish moslamasi uchun sxema.*
</p>
</figure>

### 3.3.4 Jamlovchilar (Adders) <a id="M04-L-3.3.4"></a>

Biz mantiqiy sxemalar yordamida ikkita musbat butun sonni ularning ikkilik (binary) yozuvi orqali qanday qo‘shish mumkinligini ko‘rsatamiz. Bu qo‘shishni bajaruvchi sxemani bir nechta tarkibiy sxemalardan bosqichma-bosqich quramiz.

Avvalo, $x+y$ ni hisoblay oladigan sxemani quramiz, bu yerda $x$ va $y$ ikki bitdan iborat bo‘ladi. Sxemaga kirishlar $x$ va $y$ bo‘ladi, chunki ularning har biri $0$ yoki $1$ qiymatni qabul qiladi. Chiqish esa ikkita bitdan iborat bo‘ladi, ya’ni $s$ va $c$, bu yerda $s$ — yig‘indi biti (sum bit), $c$ esa — ko‘chirish biti (carry bit).

Ushbu sxema bir nechta chiqishga ega bo‘lgani sababli **ko‘p chiqishli sxema** (multiple output circuit) deb ataladi. Biz hozir loyihalayotgan sxema **yarim jamlovchi** (*half adder*) deb ataladi, chunki u oldingi qo‘shishdan keladigan ko‘chirishni hisobga olmasdan ikki bitni qo‘shadi.

Yarim jamlovchi uchun kirish va chiqishlar 3.3.3-jadvalda keltirilgan. 3.3.3-jadvaldan ko‘rinib turibdiki, $$c = xy$$ va $$s = x\overline{y} + \overline{x}y = (x+y)(\overline{xy}).$$ Demak, 3.3.8-rasmda ko‘rsatilgan sxema $x$ va $y$ bitlaridan yig‘indi biti $s$ hamda ko‘chirish biti $c$ ni hisoblab beradi.

Ikki bit va ko‘chirish biti birgalikda qo‘shilganda, yig‘indi va ko‘chirishni hisoblash uchun **to‘liq jamlovchi** (*full adder*) ishlatiladi. To‘liq jamlovchining kirishlari $x$, $y$ bitlari va ko‘chirish biti $c_i$ dan iborat bo‘ladi. Chiqishlar esa yig‘indi biti $s$ va yangi ko‘chirish biti $c_{i+1}$ dan iborat. To‘liq jamlovchi uchun kirish va chiqishlar 3.3.4-jadvalda ko‘rsatilgan.

<a id="M04-L-TAB-3.3.3"></a>
*Jadval 3.3.3: Yarim jamlovchi uchun kirish va chiqishlar*

| Kirish |     | Chiqish |     |
|:------:|:---:|:-------:|:---:|
|  $x$   | $y$ |   $s$   | $c$ |
|   1    |  1  |    0    |  1  |
|   1    |  0  |    1    |  0  |
|   0    |  1  |    1    |  0  |
|   0    |  0  |    0    |  0  |

<figure>
<p>
<a id="M04-L-FIG-3.3.8"></a>
*Rasm 3.3.8: Yarim jamlovchi.*
</p>
</figure>

<figure>
<p>
<a id="M04-L-FIG-3.3.9"></a>
*Rasm 3.3.9: Ikkita yarim jamlovchi va YOKI elementidan tuzilgan to‘liq jamlovchi.*
</p>
</figure>

To‘liq jamlovchining ikkita chiqishi — yig‘indi biti $s$ va ko‘chirish biti $c_{i+1}$ — mos ravishda quyidagi yig‘indi–ko‘paytma (sum-of-products) yoyilmalari bilan beriladi: $$s = xyc_i + x\overline{y}\,\overline{c_i} + \overline{x}y\,\overline{c_i}
    + \overline{x}\,\overline{y}\,c_i$$ va $$c_{i+1} = xyc_i + xy\,\overline{c_i} + x\overline{y}\,c_i + \overline{x}y\,c_i.$$

Biroq, to‘liq jamlovchini boshidan (noldan) loyihalash o‘rniga, kerakli chiqishni hosil qilish uchun yarim jamlovchilardan foydalanamiz. Yarim jamlovchilar yordamida qurilgan to‘liq jamlovchi sxemasi 3.3.9-rasmda ko‘rsatilgan.

Nihoyat, 3.3.10-rasmda to‘liq va yarim jamlovchilardan foydalanib, ikkita uch bitli butun son $(x_2x_1x_0)_2$ va $(y_2y_1y_0)_2$ ni qo‘shish orqali $(s_3s_2s_1s_0)_2$ yig‘indini hosil qilish jarayoni ko‘rsatilgan. E’tibor bering, eng katta razryadli bit $s_3$ ko‘chirish biti $c_2$ orqali aniqlanadi.

<a id="M04-L-TAB-3.3.4"></a>
*Jadval 3.3.4: To‘liq jamlovchi uchun kirish va chiqishlar*

| Kirish |     |       | Chiqish |           |
|:------:|:---:|:-----:|:-------:|:---------:|
|  $x$   | $y$ | $c_i$ |   $s$   | $c_{i+1}$ |
|   1    |  1  |   1   |    1    |     1     |
|   1    |  1  |   0   |    0    |     1     |
|   1    |  0  |   1   |    0    |     1     |
|   1    |  0  |   0   |    1    |     0     |
|   0    |  1  |   1   |    0    |     1     |
|   0    |  1  |   0   |    1    |     0     |
|   0    |  0  |   1   |    1    |     0     |
|   0    |  0  |   0   |    0    |     0     |

<figure>
<p>
<a id="M04-L-FIG-3.3.10"></a>
*Rasm 3.3.10: To‘liq va yarim jamlovchilar yordamida ikkita uch bitli butun sonni qo‘shish.*
</p>
</figure>

### 3.3.5 Jamlovchilarning ishlash prinsipi (Tushuntirish) <a id="M04-L-3.3.5"></a>

Yuqoridagi sxemalarni yaxshiroq tushunish uchun ularni bosqichma-bosqich tahlil qilamiz. Raqamli elektronikada qo’shish amali ikkilik ($binary$) tizimda bajariladi.

<a id="M04-L-DEF-3.3.1"></a>
> **Ta'rif 3.3.1.**
>
> **Yarim jamlovchi (Half Adder)** — faqat ikkita $x$ va $y$ bitlarini qo’shuvchi qurilma. U oldingi xonadan o’tgan ko’chirish bitini hisobga olmaydi.
>


Yarim jamlovchining chiqishlari quyidagi mantiqiy funksiyalar bilan aniqlanadi:

- **Yig’indi ($s$):** $s = x\overline{y} + \overline{x}y$ (bu mantiqiy XOR amali).

- **Ko’chirish ($c$):** $c = xy$ (bu mantiqiy AND amali).

<a id="M04-L-EX-3.3-04"></a>
**MISOL 4**

Agar $x=1$ va $y=1$ bo’lsa: $$s = 1 \cdot \overline{1} + \overline{1} \cdot 1 = 1 \cdot 0 + 0 \cdot 1 = 0$$ $$c = 1 \cdot 1 = 1$$ Natija: $10_2$ (ikkilikda 2 soni). Bu yerda $0$ yig’indi, $1$ esa keyingi xonaga ko’chishdir. ∎

---

<a id="M04-L-DEF-3.3.2"></a>
> **Ta'rif 3.3.2.**
>
> **To’liq jamlovchi (Full Adder)** — uchta bitni qo’shish imkoniyatiga ega qurilma: ikkita joriy bit ($x, y$) va oldingi pastki razryaddan kelgan ko’chirish biti ($c_i$).
>


To’liq jamlovchi amalda ikkita yarim jamlovchi va bitta YOKI (OR) elementi yordamida yig’iladi (3.3.9-rasm). Uning ishlash mantiqi quyidagicha:

1.  Birinchi yarim jamlovchi $x$ va $y$ ni qo’shadi.

2.  Ikkinchi yarim jamlovchi hosil bo’lgan yig’indiga $c_i$ (oldingi ko’chirishni) qo’shadi.

3.  Agar ushbu ikki jarayonning istalgan birida ko’chirish biti ($1$) hosil bo’lsa, u umumiy ko’chirish chiqishiga ($c_{i+1}$) uzatiladi.

<a id="M04-L-EX-3.3-05"></a>
**MISOL 5**

Uch bitli sonlarni qo’shish zanjiri (3.3.10-rasm):

1.  $x_0 + y_0 \rightarrow$ Yarim jamlovchi orqali qo’shiladi, $s_0$ chiqadi va $c_0$ keyingi bosqichga o’tadi.

2.  $x_1 + y_1 + c_0 \rightarrow$ To’liq jamlovchi orqali qo’shiladi, $s_1$ chiqadi va $c_1$ keyingisiga o’tadi.

3.  $x_2 + y_2 + c_1 \rightarrow$ To’liq jamlovchi orqali qo’shiladi, $s_2$ va eng oxirgi ko’chirish biti $c_2$ hosil bo’ladi; u natijaning eng katta razryadi: $s_3=c_2$.

∎

---

#### 

Xulosa qilib aytganda, yarim jamlovchi - bu "poydevor", to’liq jamlovchi esa murakkab ko’p xonali arifmetik amallarni bajarish uchun zarur bo’lgan asosiy "blok" hisoblanadi.

### 3.3.6 Amaliy keys: “Aqlli issiqxona” avtomatlashtirish tizimi <a id="M04-L-3.3.6"></a>

Bul algebrasi va mantiqiy elementlar faqat nazariya emas, balki raqamli texnologiyalarning asosi hisoblanadi. Quyida ushbu mantiqiy darvozalarning zamonaviy **“Aqlli issiqxona”** boshqaruv tizimidagi amaliy tatbiqi keltirilgan.

Tizimning asosiy maqsadlari quyidagilardan iborat:

- **Xavfsizlik:** Favqulodda vaziyatlarning (yong’in, toshqin) oldini olish.

- **Resurslarni tejash:** Suv va elektr energiyasini faqat zaruriy vaqtda sarflash.

- **Avtonomlik:** Inson omili bilan bog’liq xatolarni minimallashtirish.

#### Tizim ishonchliligi: ko’pchilik ovozi (majority voting)

Issiqxonada haroratni nazorat qilish eng muhim vazifa hisoblanadi. Agar bitta harorat datchigi buzilib, noto’g’ri ma’lumot bersa, o’simliklar nobud bo’lishi mumkin.

**Yechim:** Tizimga 3 ta datchik ($x, y, z$) o’rnatiladi. Sovutish tizimi faqat datchiklarning kamida ikkitasi “harorat yuqori” ($1$) degan signalni bergandagina ishga tushadi. Bu mantiq 2-misoldagi majoritar funksiya bilan ifodalanadi (3.3.5-rasm): $$F(x,y,z) = xy + xz + yz$$ Ushbu usul (Triple Modular Redundancy) yordamida hatto bitta datchik noto’g’ri (masalan, $0$) ko’rsatsa ham, qolgan ikkitasi to’g’ri ishlayotgani uchun umumiy tizim xatosiz ishlashda davom etadi.

#### Xavfsizlik va resurslar nazorati

Mantiqiy elementlar yordamida issiqxonaning turli quyi tizimlari boshqariladi:

1.  **YOKI (OR) elementi — Favqulodda ogohlantirish:** Agar issiqxonada tutun ($x$) yoki suv toshqini ($y$) datchigi ishga tushsa, umumiy signalizatsiya chalinishi kerak: $$F = x + y$$

2.  **VA (AND) elementi — Aqlli sug’orish:** Suv isrofini oldini olish uchun nasos faqat tuproq quruq ($x=1$) bo’lganda **va** vaqt kechki payt ($y=1$) bo’lgandagina ishga tushadi: $$F = x \cdot y$$

3.  **INKOR (NOT) elementi — Tungi yoritish:** Yorug’lik datchigi ($x$) kunduzi $1$ signalini beradi. Chiroqlar esa aksincha, yorug’lik yo’q bo’lganda ($0$) yonishi kerak: $$F = \overline{x}$$

#### Xulosa

Mantiqiy elementlar (AND, OR, NOT) raqamli dunyoning asosiy qurilish bloklaridir. Ushbu oddiy elementlar kombinatsiyasi orqali murakkab sanoat kontrollerlari (PLC), kompyuter protsessorlari (ALU) va avtonom boshqaruv tizimlari yaratiladi. **Mantiqiy sxemalar — barcha aqlli texnologiyalarning poydevoridir.**
