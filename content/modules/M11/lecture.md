<!-- Generated from 11-mavzu_Bolinish_va_modulli_arifmetika_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. Owner-approved corrections applied (authoring/M11/errata.yaml): M11-CONS-01. -->

# 11-BOB. Bo’linish va modulli arifmetika <a id="M11-L-CH11"></a>

**11.1 Bo’linish va bo’linish algoritmi  
11.2 Modulli arifmetika**

**M**atematikaning butun sonlar va ularning xossalarini o’rganadigan qismi **sonlar nazariyasi** deb ataladi. Ushbu mavzudan boshlab biz sonlar nazariyasining informatikada keng qo’llaniladigan asosiy tushunchalarini o’rganamiz: bo’linuvchanlik, bo’linish algoritmi, $\textbf{div}$ va $\textbf{mod}$ amallari, taqqoslamalar va $m$ modul bo’yicha arifmetika.

Modulli (,,soat”) arifmetika butun sonlarni musbat butun songa — modulga bo’lgandagi qoldiqlar bilan ishlaydi. U psevdotasodifiy sonlar generatorlari, xesh-funksiyalar, nazorat raqamlari va kriptografiyaning asosini tashkil etadi. Keyingi mavzularda butun sonlarning turli asoslardagi tasvirlanishi, tub sonlar, eng katta umumiy bo’luvchi va Yevklid algoritmi, taqqoslamalarni yechish hamda ularning tatbiqlari o’rganiladi.

## 11.1-§. Bo’linish va bo’linish algoritmi <a id="M11-L-11.1"></a>

### 11.1.1 Kirish <a id="M11-L-11.1.1"></a>

Biz ushbu bo’limda ishlab chiqadigan g’oyalar bo’linuvchanlik tushunchasiga asoslanadi. Butun sonni musbat butun songa bo’lish bo’linma va qoldiqni hosil qiladi. Ushbu qoldiqlar bilan ishlash matematikada muhim rol o’ynaydigan va butun kompyuter fanlarida ishlatiladigan modulyar arifmetikaga olib keladi. Keyingi mavzularda modulyar arifmetikaning ba’zi muhim tatbiqlarini, jumladan psevdotasodifiy sonlarni generatsiya qilish, fayllarga kompyuter xotirasidan joy ajratish, nazorat raqamlarini tuzish va xabarlarni shifrlashni muhokama qilamiz.

### 11.1.2 Bo’linish <a id="M11-L-11.1.2"></a>

Bir butun son noldan farqli ikkinchi butun songa bo’linganida, bo’linma butun son bo’lishi ham, bo’lmasligi ham mumkin. Masalan, $12/3 = 4$ butun son, holbuki $11/4 = 2.75$ butun son emas. Bu holat 1-ta’rifga olib keladi.

<a id="M11-L-DEF-01"></a>
> **Ta'rif 1.**
>
> Agar $a$ va $b$ butun sonlar bo’lib, $a \neq 0$ bo’lsa, u holda shunday $c$ butun son topilib, $b = ac$ (yoki teng kuchli ravishda $\frac{b}{a}$ butun son) bo’lsa, $a$ soni $b$ ni **bo’ladi** deymiz. Agar $a$ soni $b$ ni bo’lsa, $a$ soni $b$ ning **faktori** yoki **bo’luvchisi**, $b$ esa $a$ ning **karralisi** deyiladi. $a \mid b$ belgilash $a$ soni $b$ ni bo’lishini bildiradi. Agar $a$ soni $b$ ni bo’lmasa, $a \nmid b$ deb yozamiz.
>


***Eslatma:*** Asosiy mulohazalar to’plami butun sonlar to’plamidan iborat bo’lganda, biz $a \mid b$ ifodani kvantorlar yordamida $\exists c(ac = b)$ shaklida ifodalashimiz mumkin.

11.1.1-rasmda sonlar o’qida musbat butun $d$ soniga bo’linadigan butun sonlar ko’rsatilgan.

<a id="M11-L-EX-11.1-01"></a>
**MISOL 1**

$3 \mid 7$ va $3 \mid 12$ o’rinli ekanligini aniqlang.

***Yechim:*** Biz $3 \nmid 7$ ekanligini ko’ramiz, chunki $7/3$ butun son emas. Boshqa tomondan, $3 \mid 12$, chunki $12/3 = 4$.

---

<a id="M11-L-EX-11.1-02"></a>
**MISOL 2**

$n$ va $d$ musbat butun sonlar bo’lsin. $n$ dan oshmaydigan qancha musbat butun son $d$ ga bo’linadi?

***Yechim:*** $d$ ga bo’linadigan musbat butun sonlarning barchasi $dk$ ko’rinishida bo’ladi, bu yerda $k$ musbat butun son. Shuning uchun, $n$ dan oshmaydigan va $d$ ga bo’linadigan musbat butun sonlar soni $0 < dk \le n$, ya’ni $0 < k \le n/d$ shartni qanoatlantiruvchi $k$ butun sonlar soniga teng. Demak, $n$ dan oshmaydigan va $d$ ga bo’linadigan $\lfloor n/d\rfloor$ ta musbat butun son mavjud. Masalan, 100 dan oshmaydigan 7 ga karrali sonlar $\lfloor 100/7\rfloor=14$ ta.

---

Butun sonlar bo’linuvchanligining ba’zi asosiy xossalari 1-teoremada keltirilgan.

**1-TEOREMA**

$a, b$ va $c$ butun sonlar bo’lsin, bu yerda $a \neq 0$. U holda

1.  agar $a \mid b$ va $a \mid c$ bo’lsa, u holda $a \mid (b + c)$;

2.  agar $a \mid b$ bo’lsa, u holda barcha $c$ butun sonlar uchun $a \mid bc$;

3.  agar $a \mid b$ va $b \mid c$ bo’lsa, u holda $a \mid c$.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M11-L-FIG-11.1.1"></a>
*Rasm 11.1.1: Musbat <span class="math inline"><em>d</em></span> butun soniga bo’linadigan butun sonlar.*
</p>
</figure>

*Isbot:* Biz (*i*) ning to’g’ridan-to’g’ri isbotini keltiramiz. Faraz qilaylik, $a \mid b$ va $a \mid c$. U holda bo’linuvchanlik ta’rifidan kelib chiqadiki, $b = as$ va $c = at$ bo’ladigan $s$ va $t$ butun sonlar mavjud. Shunday qilib, $$b + c = as + at = a(s + t).$$ Shuning uchun, $a$ soni $b + c$ ni bo’ladi. Bu teoremaning (*i*) qismini isbotlaydi. (*ii*) va (*iii*) qismlarining isbotlari 3 va 4-mashqlar sifatida qoldirilgan.

1-teorema quyidagi foydali natijaga ega.

**1-XULOSA**

Agar $a, b$ va $c$ butun sonlar bo’lib, $a \neq 0$ hamda $a \mid b$ va $a \mid c$ bo’lsa, u holda barcha $m$ va $n$ butun sonlar uchun $a \mid mb + nc$ o’rinli bo’ladi.

*Isbot:* Biz to’g’ridan-to’g’ri isbot keltiramiz. 1-teoremaning (*ii*) qismiga ko’ra barcha $m$ va $n$ butun sonlar uchun $a \mid mb$ va $a \mid nc$ bo’lishini ko’ramiz. 1-teoremaning (*i*) qismiga asosan, $a \mid mb + nc$ ekanligi kelib chiqadi.

### 11.1.3 Bo’linish algoritmi <a id="M11-L-11.1.3"></a>

Butun son musbat butun songa bo’linganda, bo’linish algoritmida ko’rsatilganidek, bo’linma va qoldiq hosil bo’ladi.

**2-TEOREMA**

**BO’LINISH ALGORITMI** $a$ butun son va $d$ musbat butun son bo’lsin. U holda shunday yagona $q$ va $r$ butun sonlar mavjudki, bu yerda $0 \le r < d$ bo’lib, $a = dq + r$ o’rinli bo’ladi.

Bo’linish algoritmining isboti to’la tartiblanganlik prinsipi (yoki matematik induksiya, 7-mavzu) yordamida keltiriladi: $q=\lfloor a/d\rfloor$ va $r=a-dq$ deb olinsa, $0\le r<d$ bo’ladi; yagonaligi esa ikki ifodani ayirish orqali ko’rsatiladi.

***Eslatma:*** 2-teorema aslida algoritm emas: u $q$ va $r$ ning *mavjudligini* tasdiqlaydi, ularni topish qadamlarini bermaydi. Shunga qaramay, biz uning an’anaviy nomidan foydalanamiz.

<a id="M11-L-DEF-02"></a>
> **Ta'rif 2.**
>
> Bo’linish algoritmida keltirilgan tenglikda, $d$ *bo’luvchi*, $a$ *bo’linuvchi*, $q$ *bo’linma* va $r$ *qoldiq* deb ataladi. Quyidagi belgilash bo’linma va qoldiqni ifodalash uchun ishlatiladi: $$q = a \textbf{ div } d, \quad r = a \textbf{ mod } d$$
>


***Eslatma:*** E’tibor bering, qat’iy belgilangan $d$ uchun $a \textbf{ div } d$ va $a \textbf{ mod } d$ ifodalar butun sonlar to’plamida aniqlangan funksiyalardir. Bundan tashqari, $a$ butun son va $d$ musbat butun son bo’lganda, $a \textbf{ div } d = \lfloor a/d \rfloor$ va $a \textbf{ mod } d = a - d \lfloor a/d \rfloor$ bo’ladi. (24-mashqqa qarang.)

3 va 4-misollar bo’linish algoritmini namoyish etadi.

<a id="M11-L-EX-11.1-03"></a>
**MISOL 3**

101 soni 11 ga bo’linganda bo’linma va qoldiq nimaga teng?

***Yechim:*** Bizda quyidagicha tenglik mavjud: $$101 = 11 \cdot 9 + 2.$$

Shuning uchun, 101 sonini 11 ga bo’lgandagi bo’linma $9 = 101 \textbf{ div } 11$ ga, qoldiq esa $2 = 101 \textbf{ mod } 11$ ga teng.

---

<a id="M11-L-EX-11.1-04"></a>
**MISOL 4**

$-11$ soni 3 ga bo’linganda bo’linma va qoldiq nimaga teng?

***Yechim:*** Bizda quyidagicha tenglik mavjud: $$-11 = 3(-4) + 1.$$

Shuning uchun, $-11$ sonini 3 ga bo’lgandagi bo’linma $-4 = -11 \textbf{ div } 3$ ga, qoldiq esa $1 = -11 \textbf{ mod } 3$ ga teng.

E’tibor bering, qoldiq manfiy bo’lishi mumkin emas. Natijada, $$-11 = 3(-3) - 2,$$ bo’lishiga qaramay, qoldiq $-2$ *emas*, chunki $r = -2$ qiymat $0 \le r < 3$ shartni qanoatlantirmaydi.

---

E’tibor bering, butun $a$ soni butun $d$ soniga bo’linadi faqat va faqat shu holdaki, qachonki $a$ ni $d$ ga bo’lgandagi qoldiq nolga teng bo’lsa.

***Eslatma:*** Dasturlash tilida modulyar arifmetika uchun bitta yoki ehtimol ikkita operator bo’lishi mumkin, ular **mod** (BASIC, Maple, Mathematica, EXCEL va SQL tillarida), % (C, C++, Java va Python tillarida), **rem** (Ada va Lisp tillarida) yoki boshqa nom bilan belgilanadi. Ulardan foydalanishda ehtiyot bo’ling, chunki $a < 0$ uchun ushbu operatorlarning ayrimlari $a \textbf{ mod } m = a - m\lfloor a/m \rfloor$ (24-mashqda ko’rsatilganidek) hisoblash o’rniga $a - m\lceil a/m \rceil$ natijani qaytaradi. Shuningdek, $a \textbf{ mod } m$ dan farqli o’laroq, bu operatorlarning ba’zilari $m < 0$ va hatto $m = 0$ bo’lganda ham aniqlangan.

## 11.2-§. Modulli arifmetika <a id="M11-L-11.2"></a>

### 11.2.1 Taqqoslamalar <a id="M11-L-11.2.1"></a>

Ba’zi vaziyatlarda biz butun sonni ma’lum bir musbat butun songa bo’lgandagi qoldiqnigina e’tiborga olamiz. Masalan, hozirdan 50 soat o’tgach qanday vaqt bo’lishini (24 soatlik soatda) so’raganimizda, biz faqatgina 50 ga joriy soat qo’shilgan yig’indini 24 ga bo’lgandagi qoldiq bilan qiziqamiz. Ko’pincha faqat qoldiqlar bilan qiziqqanimiz sababli, biz ular uchun maxsus belgilashlarga egamiz. Biz butun $a$ sonini musbat butun $m$ soniga bo’lgandagi qoldiqni ifodalash uchun $a \textbf{ mod } m$ belgilashini allaqachon kiritganmiz. Endi biz ikki butun sonni musbat butun $m$ songa bo’lganda bir xil qoldiqqa ega ekanligini ko’rsatadigan boshqa, ammo o’zaro bog’liq belgilashni kiritamiz.

<a id="M11-L-DEF-03"></a>
> **Ta'rif 3.**
>
> Agar $a$ va $b$ butun sonlar va $m$ musbat butun son bo’lsa, u holda agar $m$ soni $a - b$ ni bo’lsa, $a$ soni $b$ ga $m$ *modul bo’yicha taqqoslanadi* (yoki kongruent) deymiz. $a$ sonining $b$ ga $m$ modul bo’yicha taqqoslanishini ko’rsatish uchun $a \equiv b \pmod m$ belgilashidan foydalanamiz. Biz $a \equiv b \pmod m$ ni **taqqoslama** va $m$ ni uning **moduli** (ko’plikda **modullar**) deb ataymiz. Agar $a$ va $b$ lar $m$ modul bo’yicha taqqoslanmasa, $a \not\equiv b \pmod m$ deb yozamiz.
>


Garchi $a \equiv b \pmod m$ va $a \textbf{ mod } m = b$ belgilashlarining ikkalasi ham "mod" qismini o’z ichiga olsa-da, ular tubdan farq qiluvchi tushunchalarni ifodalaydi. Birinchisi butun sonlar to’plamidagi munosabatni ifodalasa, ikkinchisi funksiyani bildiradi. Shunga qaramay, 3-teoremada tasvirlanganidek, $a \equiv b \pmod m$ munosabati va $\textbf{mod } m$ funksiyasi bir-biri bilan chambarchas bog’liq.

**3-TEOREMA**

$a$ va $b$ butun sonlar, $m$ esa musbat butun son bo’lsin. U holda $a \equiv b \pmod m$ o’rinli bo’ladi faqat va faqat shu holdaki, qachonki $a \textbf{ mod } m = b \textbf{ mod } m$ bo’lsa.

3-teoremaning isboti 21 va 22-mashqlar sifatida qoldirilgan. Eslatib o’tamiz, $a \textbf{ mod } m$ va $b \textbf{ mod } m$ mos ravishda $a$ va $b$ ni $m$ ga bo’lgandagi qoldiqlardir. Natijada, 3-teorema shuni ham aytadiki, $a \equiv b \pmod m$ o’rinli bo’ladi faqat va faqat shu holdaki, qachonki $a$ va $b$ sonlari $m$ ga bo’linganida bir xil qoldiqqa ega bo’lsa.

<a id="M11-L-EX-11.2-05"></a>
**MISOL 5**

17 soni 5 ga 6 modul bo’yicha taqqoslanishi yoki taqqoslanmasligini va 24 hamda 14 sonlari 6 modul bo’yicha taqqoslanishi yoki taqqoslanmasligini aniqlang.

***Yechim:*** 6 soni $17 - 5 = 12$ ni bo’lganligi sababli, biz $17 \equiv 5 \pmod 6$ ekanligini ko’ramiz. Biroq, $24 - 14 = 10$ soni 6 ga bo’linmagani uchun, $24 \not\equiv 14 \pmod 6$ ekanligini ko’ramiz.

---

Buyuk nemis matematigi Karl Fridrix Gauss o’n sakkizinchi asrning oxirida taqqoslamalar tushunchasini ishlab chiqqan. Taqqoslamalar tushunchasi sonlar nazariyasining rivojlanishida muhim rol o’ynagan.

4-teorema taqqoslamalar bilan ishlashning foydali usulini taqdim etadi.

**4-TEOREMA**

$m$ musbat butun son bo’lsin. $a$ va $b$ butun sonlar $m$ modul bo’yicha taqqoslanadi faqat va faqat shu holdaki, qachonki $a = b + km$ bo’ladigan $k$ butun son mavjud bo’lsa.

*Isbot:* Agar $a \equiv b \pmod m$ bo’lsa, taqqoslama ta’rifiga ko’ra (3-ta’rif), biz bilamizki $m \mid (a - b)$. Bu shuni anglatadiki, shunday $k$ butun son mavjudki, $a - b = km$, ya’ni $a = b + km$. Aksincha, agar shunday $k$ butun son mavjud bo’lib, $a = b + km$ bo’lsa, u holda $km = a - b$. Demak, $m$ soni $a - b$ ni bo’ladi, ya’ni $a \equiv b \pmod m$.

$m$ moduli bo’yicha $a$ ga taqqoslanadigan barcha butun sonlar to’plami $a$ ning $m$ modul bo’yicha **taqqoslama sinfi** deb ataladi. Munosabatlar mavzusida biz $m$ ta o’zaro kesishmaydigan taqqoslama sinflari mavjudligini va bu ekvivalentlik sinflarining birlashmasi butun sonlar to’plamini tashkil etishini ko’rsatamiz.

5-teorema qo’shish va ko’paytirish amallari taqqoslamalarni saqlab qolishini ko’rsatadi.

**5-TEOREMA**

$m$ musbat butun son bo’lsin. Agar $a \equiv b \pmod m$ va $c \equiv d \pmod m$ bo’lsa, u holda $$a + c \equiv b + d \pmod m \quad \text{va} \quad ac \equiv bd \pmod m.$$

*Isbot:* Biz to’g’ridan-to’g’ri isbotdan foydalanamiz. $a \equiv b \pmod m$ va $c \equiv d \pmod m$ bo’lganligi sababli, 4-teoremaga ko’ra shunday $s$ va $t$ butun sonlar mavjudki, $b = a + sm$ va $d = c + tm$. Shunday qilib, $$b + d = (a + sm) + (c + tm) = (a + c) + m(s + t)$$ va $$bd = (a + sm)(c + tm) = ac + m(at + cs + stm).$$ Demak, $$a + c \equiv b + d \pmod m \quad \text{va} \quad ac \equiv bd \pmod m.$$

**KARL FRIDRIX GAUSS (1777 – 1855)**

G’isht teruvchining o’g’li bo’lgan Karl Fridrix Gauss vunderkind bo’lgan. U o’zining salohiyatini 10 yoshida namoyish etgan, o’shanda o’qituvchi sinfni band qilib turish uchun bergan masalani tezda hal qilgan. O’qituvchi o’quvchilardan dastlabki 100 ta musbat butun sonning yig’indisini topishni so’ragan edi. Gauss bu yig’indini har birining yig’indisi 101 bo’lgan 50 ta juftlik hosil qilish orqali topish mumkinligini anglab yetdi: $1 + 100, 2 + 99, \dots, 50 + 51$. Bu daholik homiylarning, jumladan, Braunshveyg gertsogi Ferdinandning e’tiborini tortdi, u Gaussning Karolin kolleji va Gyottingen universitetida o’qishiga imkon yaratdi. Talabalik davrida u tajriba natijalaridan o’zgaruvchining eng ehtimoliy qiymatini baholash uchun ishlatiladigan eng kichik kvadratlar usulini kashf qildi. 1796-yilda Gauss geometriyada fundamental kashfiyot qilib, bu fanni qadimgi zamonlardan beri kuzatilmagan darajada oldinga surdi. U faqat sirkul va chizg’ich yordamida 17 burchakli muntazam ko’pburchak chizish mumkinligini ko’rsatdi.

1799-yilda Gauss algebraning asosiy teoremasining birinchi qat’iy isbotini taqdim etdi, unda $n$-darajali ko’phad kompleks sonlar to’plamida aynan $n$ ta ildizga ega ekanligi (karralilikni hisobga olgan holda) ta’kidlanadi. Gauss kashf etilgan birinchi asteroid - Serera orbitasini juda oz ma’lumotlar yordamida muvaffaqiyatli hisoblab chiqqanida butun dunyoga mashhur bo’ldi.

Gaussni zamondosh matematiklari Matematika Qiroli deb atashgan. Gauss o’zining geometriya, algebra, analiz, astronomiya va fizikadagi ko’plab kashfiyotlari bilan tanilgan bo’lsa-da, u sonlar nazariyasiga alohida qiziqish bildirgan, buni uning ,,Matematika — fanlar qirolichasi, sonlar nazariyasi esa matematikaning qirolichasidir” degan so’zlaridan ko’rish mumkin. Gauss 1801-yilda chop etilgan *Disquisitiones Arithmeticae* nomli kitobi bilan zamonaviy sonlar nazariyasining asoslarini yaratdi.

<a id="M11-L-EX-11.2-06"></a>
**MISOL 6**

$7 \equiv 2 \pmod 5$ va $11 \equiv 1 \pmod 5$ bo’lganligi sababli, 5-teoremadan kelib chiqadiki, $$18 = 7 + 11 \equiv 2 + 1 = 3 \pmod 5$$ va $$77 = 7 \cdot 11 \equiv 2 \cdot 1 = 2 \pmod 5.$$

---

Diqqat Taqqoslamaning ikkala tomonini har doim ham bir xil songa **bo’lish** mumkin emas!

Taqqoslamalar bilan ishlashda ehtiyot bo’lishimiz kerak. Biz o’rinli deb kutgan ba’zi xossalar noto’g’ri bo’lishi mumkin. Masalan, agar $ac \equiv bc \pmod m$ bo’lsa, $a \equiv b \pmod m$ taqqoslama noto’g’ri bo’lishi mumkin. Shunga o’xshab, agar $a \equiv b \pmod m$ va $c \equiv d \pmod m$ bo’lsa, $a^c \equiv b^d \pmod m$ taqqoslama noto’g’ri bo’lishi mumkin. (43-mashqqa qarang.)

2-xulosa ikkita butun sonning yig’indisi va ko’paytmasi uchun $\textbf{mod } m$ funksiyasi qiymatlarini ushbu funksiyaning har bir butun sondagi qiymatlaridan foydalanib qanday topishni ko’rsatadi. Bu natija katta sonlar bilan hisoblashda (masalan, modulli darajaga ko’tarishda, 12-mavzu) asosiy vosita hisoblanadi.

**2-XULOSA**

$m$ musbat butun son hamda $a$ va $b$ butun sonlar bo’lsin. U holda $$(a + b) \textbf{ mod } m = ((a \textbf{ mod } m) + (b \textbf{ mod } m)) \textbf{ mod } m$$ va $$ab \textbf{ mod } m = ((a \textbf{ mod } m)(b \textbf{ mod } m)) \textbf{ mod } m.$$

*Isbot:* $\textbf{mod } m$ va $m$ modul bo’yicha taqqoslama ta’riflariga ko’ra, biz bilamizki $a \equiv (a \textbf{ mod } m) \pmod m$ va $b \equiv (b \textbf{ mod } m) \pmod m$. Shuning uchun, 5-teorema bizga shuni ko’rsatadiki, $$a + b \equiv (a \textbf{ mod } m) + (b \textbf{ mod } m) \pmod m$$ va $$ab \equiv (a \textbf{ mod } m)(b \textbf{ mod } m) \pmod m.$$

Ushbu xulosadagi tengliklar 3-teoremaga ko’ra ana shu oxirgi ikkita taqqoslamadan kelib chiqadi.

Kriptografiyani o’rganishda biz $\textbf{mod}$ funksiyasidan foydalanib turli hisoblashlarni amalga oshiramiz. 7-misol biz kelgusida duch keladigan, $\textbf{mod}$ funksiyasini o’z ichiga olgan hisoblash turini namoyish etadi.

<a id="M11-L-EX-11.2-07"></a>
**MISOL 7**

$(19^3 \textbf{ mod } 31)^4 \textbf{ mod } 23$ ning qiymatini toping.

***Yechim:*** $(19^3 \textbf{ mod } 31)^4 \textbf{ mod } 23$ ni hisoblash uchun dastlab biz $19^3 \textbf{ mod } 31$ ni hisoblaymiz. $19^3 = 6859$ va $6859 = 221 \cdot 31 + 8$ bo’lganligi sababli, bizda $19^3 \textbf{ mod } 31 = 6859 \textbf{ mod } 31 = 8$ hosil bo’ladi. Shunday qilib, $(19^3 \textbf{ mod } 31)^4 \textbf{ mod } 23 = 8^4 \textbf{ mod } 23$.

Keyin, $8^4 = 4096$ ekanligiga e’tibor bering. $4096 = 178 \cdot 23 + 2$ bo’lganligi sababli, bizda $4096 \textbf{ mod } 23 = 2$ hosil bo’ladi. Demak, $(19^3 \textbf{ mod } 31)^4 \textbf{ mod } 23 = 2$.

---

### 11.2.2 $m$ modul bo’yicha arifmetika <a id="M11-L-11.2.2"></a>

Biz $m$ dan kichik bo’lgan manfiy bo’lmagan butun sonlar to’plami, ya’ni $\{0, 1, \dots, m - 1\}$ to’plami bo’lgan $\mathbf{Z}_m$ da arifmetik amallarni aniqlashimiz mumkin. Xususan, biz $+_m$ bilan belgilanadigan ushbu butun sonlarni qo’shishni quyidagicha aniqlaymiz: $$a +_m b = (a + b) \textbf{ mod } m,$$ bu yerda ushbu tenglamaning o’ng tomonidagi qo’shish butun sonlarni odatiy qo’shish hisoblanadi va biz $\cdot_m$ bilan belgilanadigan ushbu butun sonlarni ko’paytirishni quyidagicha aniqlaymiz: $$a \cdot_m b = (a \cdot b) \textbf{ mod } m,$$ bu yerda ushbu tenglamaning o’ng tomonidagi ko’paytirish butun sonlarni odatiy ko’paytirish hisoblanadi. $+_m$ va $\cdot_m$ amallari $m$ modul bo’yicha qo’shish va ko’paytirish deb ataladi va biz ushbu amallardan foydalanganimizda, $m$ **modul bo’yicha arifmetika** bilan shug’ullanyapmiz deyiladi.

<a id="M11-L-EX-11.2-08"></a>
**MISOL 8**

$7 +_{11} 9$ va $7 \cdot_{11} 9$ ni topish uchun $\mathbf{Z}_m$ da qo’shish va ko’paytirish ta’rifidan foydalaning.

***Yechim:*** 11 modul bo’yicha qo’shish ta’rifidan foydalanib, quyidagini topamiz: $$7 +_{11} 9 = (7 + 9) \textbf{ mod } 11 = 16 \textbf{ mod } 11 = 5,$$ va $$7 \cdot_{11} 9 = (7 \cdot 9) \textbf{ mod } 11 = 63 \textbf{ mod } 11 = 8.$$ Demak, $7 +_{11} 9 = 5$ va $7 \cdot_{11} 9 = 8$.

---

$+_m$ va $\cdot_m$ amallari butun sonlarni odatiy qo’shish va ko’paytirishning ko’plab bir xil xossalarini qanoatlantiradi. Xususan, ular quyidagi xossalarni qanoatlantiradi:

**Yopiqlik** Agar $a$ va $b$ lar $\mathbf{Z}_m$ ga tegishli bo’lsa, u holda $a +_m b$ va $a \cdot_m b$ ham $\mathbf{Z}_m$ ga tegishli bo’ladi.

**Assotsiativlik** Agar $a$, $b$ va $c$ lar $\mathbf{Z}_m$ ga tegishli bo’lsa, u holda $(a +_m b) +_m c = a +_m (b +_m c)$ va $(a \cdot_m b) \cdot_m c = a \cdot_m (b \cdot_m c)$.

**Kommutativlik** Agar $a$ va $b$ lar $\mathbf{Z}_m$ ga tegishli bo’lsa, u holda $a +_m b = b +_m a$ va $a \cdot_m b = b \cdot_m a$.

**Neytral elementlar** 0 va 1 elementlari mos ravishda $m$ modul bo’yicha qo’shish va ko’paytirish uchun neytral elementlar hisoblanadi. Ya’ni, agar $a$ soni $\mathbf{Z}_m$ ga tegishli bo’lsa, u holda $a +_m 0 = 0 +_m a = a$ va $a \cdot_m 1 = 1 \cdot_m a = a$.

**Qarama-qarshi elementlar** Agar $a \neq 0$ soni $\mathbf{Z}_m$ ga tegishli bo’lsa, u holda $m - a$ soni $a$ ning $m$ modul bo’yicha qarama-qarshi elementi bo’ladi va 0 o’ziga o’zi qarama-qarshi elementdir. Ya’ni, $a +_m (m - a) = 0$ va $0 +_m 0 = 0$.

**Distributivlik** Agar $a$, $b$ va $c$ lar $\mathbf{Z}_m$ ga tegishli bo’lsa, u holda $a \cdot_m (b +_m c) = (a \cdot_m b) +_m (a \cdot_m c)$ va $(a +_m b) \cdot_m c = (a \cdot_m c) +_m (b \cdot_m c)$.

Ushbu xossalar butun sonlarning xossalari bilan birgalikda $m$ modul bo’yicha taqqoslamalar va qoldiqlar uchun biz ishlab chiqqan xossalardan kelib chiqadi; ularning isbotlarini 48-50-mashqlar sifatida qoldiramiz. E’tibor bering, biz $\mathbf{Z}_m$ ning har bir elementi qarama-qarshi elementga ega degan xossani keltirdik, ammo ko’paytirishga nisbatan teskari elementlar uchun o’xshash xossa kiritilmagan. Buning sababi, $m$ modul bo’yicha teskari elementlar har doim ham mavjud bo’lavermaydi. Masalan, o’quvchi tekshirib ko’rishi mumkinki, 2 ning 6 modul bo’yicha ko’paytirishga nisbatan teskari elementi yo’q. Keyingi mavzularda qachon butun sonning $m$ modul bo’yicha ko’paytirishga nisbatan teskari elementi mavjud bo’lishi haqidagi savolga qaytamiz.

***Eslatma:*** $\mathbf{Z}_m$ to’plami $m$ modul bo’yicha qo’shish va ko’paytirish amallari bilan sanab o’tilgan xossalarni qanoatlantirganligi sababli, $\mathbf{Z}_m$ to’plami modulyar qo’shish amali bilan **kommutativ gruppa** va ushbu ikkala amal bilan birgalikda esa **kommutativ halqa** deb ataladi. E’tibor bering, butun sonlar to’plami odatiy qo’shish va ko’paytirish amallari bilan ham kommutativ halqa tashkil qiladi. Gruppalar va halqalar mavhum algebrani o’z ichiga olgan kurslarda o’rganiladi.

***Eslatma:*** 51–52-mashqlarda va keyingi bo’limlarda, qachonki biz $\mathbf{Z}_m$ bilan ishlaganimizda $+_m$ va $\cdot_m$ amallari uchun operator belgisida $m$ indeksiz $+$ va $\cdot$ belgilashlaridan foydalanamiz.

### 11.2.3 Mashqlar <a id="M11-L-11.2.3"></a>

1.  17 soni quyidagi sonlarning har birini bo’ladimi?

    **a)** 68 **b)** 84 **c)** 357 **d)** 1001

2.  Agar $a$ noldan farqli butun son bo’lsa, u holda quyidagilarni isbotlang:

    **a)** 1 soni $a$ ni bo’ladi. **b)** $a$ soni 0 ni bo’ladi.

3.  1-teoremaning (*ii*) qismi o’rinli ekanligini isbotlang.

4.  1-teoremaning (*iii*) qismi o’rinli ekanligini isbotlang.

5.  Agar $a$ va $b$ butun sonlar bo’lib, $a \mid b$ va $b \mid a$ bo’lsa, u holda $a = b$ yoki $a = -b$ ekanligini ko’rsating.

6.  Agar $a \neq 0$ bo’lgan $a, b, c$ va $d$ butun sonlar uchun $a \mid c$ va $b \mid d$ o’rinli bo’lsa, u holda $ab \mid cd$ ekanligini ko’rsating.

7.  Agar $a \neq 0$ va $c \neq 0$ bo’lgan $a, b$ va $c$ butun sonlar uchun $ac \mid bc$ o’rinli bo’lsa, u holda $a \mid b$ ekanligini ko’rsating.

8.  Agar $a, b$ va $c$ musbat butun sonlar va $a \neq 0$ bo’lib, $a \mid bc$ bo’lsa, u holda $a \mid b$ yoki $a \mid c$ bo’lishini isbotlang yoki inkor eting.

9.  Agar $a$ va $b$ butun sonlar bo’lib, $a$ soni $b$ ni bo’lsa, u holda $a$ toq yoki $b$ juft bo’lishini isbotlang.

10. Agar $a$ va $b$ noldan farqli butun sonlar, $a$ soni $b$ ni bo’lsa va $a + b$ toq bo’lsa, u holda $a$ toq ekanligini isbotlang.

11. Agar $a$ 3 ga bo’linmaydigan butun son bo’lsa, u holda $(a + 1)(a + 2)$ ko’paytma 3 ga bo’linishini isbotlang.

12. Agar $a$ musbat butun son bo’lsa, u holda 4 soni $a^2 + 2$ ni bo’lmasligini isbotlang.

13. Quyidagi hollarda bo’linma va qoldiq nimaga teng?

    1.  19 ni 7 ga bo’lganda?

    2.  $-111$ ni 11 ga bo’lganda?

    3.  789 ni 23 ga bo’lganda?

    4.  1001 ni 13 ga bo’lganda?

    5.  0 ni 19 ga bo’lganda?

    6.  3 ni 5 ga bo’lganda?

    7.  $-1$ ni 3 ga bo’lganda?

    8.  4 ni 1 ga bo’lganda?

14. Quyidagi hollarda bo’linma va qoldiq nimaga teng?

    1.  44 ni 8 ga bo’lganda?

    2.  777 ni 21 ga bo’lganda?

    3.  $-123$ ni 19 ga bo’lganda?

    4.  $-1$ ni 23 ga bo’lganda?

    5.  $-2002$ ni 87 ga bo’lganda?

    6.  0 ni 17 ga bo’lganda?

    7.  1,234,567 ni 1001 ga bo’lganda?

    8.  $-100$ ni 101 ga bo’lganda?

15. 12 soatlik soat quyidagi hollarda qanday vaqtni ko’rsatadi:

    1.  11:00 ni ko’rsatgandan 80 soat o’tgach?

    2.  12:00 ni ko’rsatishidan 40 soat oldin?

    3.  6:00 ni ko’rsatgandan 100 soat o’tgach?

16. 24 soatlik soat quyidagi hollarda qanday vaqtni ko’rsatadi:

    1.  2:00 ni ko’rsatgandan 100 soat o’tgach?

    2.  12:00 ni ko’rsatishidan 45 soat oldin?

    3.  19:00 ni ko’rsatgandan 168 soat o’tgach?

17. Faraz qilaylik, $a$ va $b$ butun sonlar, $a \equiv 4 \pmod{13}$ va $b \equiv 9 \pmod{13}$ bo’lsin. Quyidagi shartni qanoatlantiruvchi, $0 \le c \le 12$ bo’lgan $c$ butun sonni toping:

    1.  $c \equiv 9a \pmod{13}$.

    2.  $c \equiv 11b \pmod{13}$.

    3.  $c \equiv a + b \pmod{13}$.

    4.  $c \equiv 2a + 3b \pmod{13}$.

    5.  $c \equiv a^2 + b^2 \pmod{13}$.

    6.  $c \equiv a^3 - b^3 \pmod{13}$.

18. Faraz qilaylik, $a$ va $b$ butun sonlar, $a \equiv 11 \pmod{19}$ va $b \equiv 3 \pmod{19}$ bo’lsin. Quyidagi shartni qanoatlantiruvchi, $0 \le c \le 18$ bo’lgan $c$ butun sonni toping:

    1.  $c \equiv 13a \pmod{19}$.

    2.  $c \equiv 8b \pmod{19}$.

    3.  $c \equiv a - b \pmod{19}$.

    4.  $c \equiv 7a + 3b \pmod{19}$.

    5.  $c \equiv 2a^2 + 3b^2 \pmod{19}$.

    6.  $c \equiv a^3 + 4b^3 \pmod{19}$.

19. Agar $a$ va $d$ musbat butun sonlar bo’lsa, u holda $(-a) \textbf{ div } d = -(a \textbf{ div } d)$ tenglik faqat va faqat $d$ soni $a$ ni bo’lgandagina o’rinli bo’lishini ko’rsating.

20. Agar $d > 0$ bo’lgan $a, b$ va $d$ butun sonlar uchun $(a + b) \textbf{ div } d = a \textbf{ div } d + b \textbf{ div } d$ o’rinli bo’lishini isbotlang yoki inkor eting.

21. $m$ musbat butun son bo’lsin. Agar $a \textbf{ mod } m = b \textbf{ mod } m$ bo’lsa, u holda $a \equiv b \pmod m$ ekanligini ko’rsating.

22. $m$ musbat butun son bo’lsin. Agar $a \equiv b \pmod m$ bo’lsa, u holda $a \textbf{ mod } m = b \textbf{ mod } m$ ekanligini ko’rsating.

23. Agar $n$ va $k$ musbat butun sonlar bo’lsa, u holda $\lceil n/k \rceil = \lfloor (n - 1)/k \rfloor + 1$ ekanligini ko’rsating.

24. Agar $a$ butun son va $d$ 1 dan katta butun son bo’lsa, u holda $a$ ni $d$ ga bo’lganda hosil bo’lgan bo’linma va qoldiq mos ravishda $\lfloor a/d \rfloor$ va $a - d\lfloor a/d \rfloor$ ekanligini ko’rsating.

25. $m$ musbat butun son bo’lganda, $a$ butun songa $m$ modul bo’yicha taqqoslanadigan eng kichik mutlaq qiymatli butun son uchun formula toping.

26. Quyidagi miqdorlarni hisoblang.

    **a)** $-17 \textbf{ mod } 2$ **b)** $144 \textbf{ mod } 7$ **c)** $-101 \textbf{ mod } 13$ **d)** $199 \textbf{ mod } 19$

27. Quyidagi miqdorlarni hisoblang.

    **a)** $13 \textbf{ mod } 3$ **b)** $-97 \textbf{ mod } 11$ **c)** $155 \textbf{ mod } 19$ **d)** $-221 \textbf{ mod } 23$

28. Quyidagi hollarda $a \textbf{ div } m$ va $a \textbf{ mod } m$ ni toping:

    1.  $a = -111, m = 99$.

    2.  $a = -9999, m = 101$.

    3.  $a = 10299, m = 999$.

    4.  $a = 123456, m = 1001$.

29. Quyidagi hollarda $a \textbf{ div } m$ va $a \textbf{ mod } m$ ni toping:

    1.  $a = 228, m = 119$.

    2.  $a = 9009, m = 223$.

    3.  $a = -10101, m = 333$.

    4.  $a = -765432, m = 38271$.

30. Quyidagi shartlarni qanoatlantiruvchi $a$ butun sonni toping:

    1.  $a \equiv 43 \pmod{23}$ va $-22 \le a \le 0$.

    2.  $a \equiv 17 \pmod{29}$ va $-14 \le a \le 14$.

    3.  $a \equiv -11 \pmod{21}$ va $90 \le a \le 110$.

31. Quyidagi shartlarni qanoatlantiruvchi $a$ butun sonni toping:

    1.  $a \equiv -15 \pmod{27}$ va $-26 \le a \le 0$.

    2.  $a \equiv 24 \pmod{31}$ va $-15 \le a \le 15$.

    3.  $a \equiv 99 \pmod{41}$ va $100 \le a \le 140$.

32. 12 modul bo’yicha 4 ga taqqoslanadigan beshta butun sonni sanab o’ting.

33. $-100$ va 100 orasidagi, 25 modul bo’yicha $-1$ ga taqqoslanadigan barcha butun sonlarni sanab o’ting.

34. Quyidagi butun sonlarning har biri 7 modul bo’yicha 3 ga taqqoslanishi yoki taqqoslanmasligini aniqlang.

    **a)** 37 **b)** 66 **c)** $-17$ **d)** $-67$

35. Quyidagi butun sonlarning har biri 17 modul bo’yicha 5 ga taqqoslanishi yoki taqqoslanmasligini aniqlang.

    **a)** 80 **b)** 103 **c)** $-29$ **d)** $-122$

36. Quyidagi qiymatlarning har birini toping.

    1.  $(177 \textbf{ mod } 31 + 270 \textbf{ mod } 31) \textbf{ mod } 31$

    2.  $(177 \textbf{ mod } 31 \cdot 270 \textbf{ mod } 31) \textbf{ mod } 31$

37. Quyidagi qiymatlarning har birini toping.

    1.  $(-133 \textbf{ mod } 23 + 261 \textbf{ mod } 23) \textbf{ mod } 23$

    2.  $(457 \textbf{ mod } 23 \cdot 182 \textbf{ mod } 23) \textbf{ mod } 23$

38. Quyidagi qiymatlarning har birini toping.

    1.  $(19^2 \textbf{ mod } 41) \textbf{ mod } 9$

    2.  $(32^3 \textbf{ mod } 13)^2 \textbf{ mod } 11$

    3.  $(7^3 \textbf{ mod } 23)^2 \textbf{ mod } 31$

    4.  $(21^2 \textbf{ mod } 15)^3 \textbf{ mod } 22$

39. Quyidagi qiymatlarning har birini toping.

    1.  $(99^2 \textbf{ mod } 32)^3 \textbf{ mod } 15$

    2.  $(3^4 \textbf{ mod } 17)^2 \textbf{ mod } 11$

    3.  $(19^3 \textbf{ mod } 23)^2 \textbf{ mod } 31$

    4.  $(89^3 \textbf{ mod } 79)^4 \textbf{ mod } 26$

40. Agar $m \ge 2$ bo’lgan $a, b, c, d$ va $m$ butun sonlar uchun $a \equiv b \pmod m$ va $c \equiv d \pmod m$ bo’lsa, u holda $a - c \equiv b - d \pmod m$ ekanligini ko’rsating.

41. Agar $n$ va $m$ 1 dan katta butun sonlar bo’lib, $n \mid m$ bo’lsa va $a, b$ butun sonlar uchun $a \equiv b \pmod m$ bo’lsa, u holda $a \equiv b \pmod n$ ekanligini ko’rsating.

42. Agar $m \ge 2$, $c > 0$ bo’lgan $a, b, c$ va $m$ butun sonlar uchun $a \equiv b \pmod m$ bo’lsa, u holda $ac \equiv bc \pmod{mc}$ ekanligini ko’rsating.

43. Taqqoslamalar haqidagi ushbu mulohazalarning har biri uchun qarshi misollar toping.

    1.  Agar $m \ge 2$ bo’lgan $a, b, c$ va $m$ butun sonlar uchun $ac \equiv bc \pmod m$ bo’lsa, u holda $a \equiv b \pmod m$.

    2.  Agar $c$ va $d$ musbat va $m \ge 2$ bo’lgan $a, b, c, d$ va $m$ butun sonlar uchun $a \equiv b \pmod m$ va $c \equiv d \pmod m$ bo’lsa, u holda $a^c \equiv b^d \pmod m$.

44. Agar $n$ butun son bo’lsa, u holda $n^2 \equiv 0$ yoki $1 \pmod 4$ ekanligini ko’rsating.

45. 44-mashqdan foydalanib, agar $m$ qandaydir manfiy bo’lmagan $k$ butun son uchun $4k + 3$ ko’rinishidagi musbat butun son bo’lsa, u holda $m$ ikkita butun sonning kvadratlari yig’indisi bo’la olmasligini ko’rsating.

46. Agar $n$ toq musbat butun son bo’lsa, u holda $n^2 \equiv 1 \pmod 8$ ekanligini isbotlang.

47. Agar $k \ge 1, m \ge 2$ bo’lgan $a, b, k$ va $m$ butun sonlar uchun $a \equiv b \pmod m$ bo’lsa, u holda $a^k \equiv b^k \pmod m$ ekanligini ko’rsating.

48. $m \ge 2$ butun son bo’lganda, $m$ modul bo’yicha qo’shish amali bilan $\mathbf{Z}_m$ yopiqlik, assotsiativlik va kommutativlik xossalarini qanoatlantirishini, 0 qo’shishga nisbatan neytral element ekanligini va har bir noldan farqli $a \in \mathbf{Z}_m$ uchun $m - a$ soni $a$ ning $m$ modul bo’yicha qarama-qarshi elementi ekanligini ko’rsating.

49. $m \ge 2$ butun son bo’lganda, $m$ modul bo’yicha ko’paytirish amali bilan $\mathbf{Z}_m$ yopiqlik, assotsiativlik va kommutativlik xossalarini qanoatlantirishini va 1 ko’paytirishga nisbatan neytral element ekanligini ko’rsating.

50. $m \ge 2$ butun son bo’lganda, $\mathbf{Z}_m$ uchun ko’paytirishning qo’shishga nisbatan distributivlik xossasi o’rinli bo’lishini ko’rsating.

51. $\mathbf{Z}_5$ uchun qo’shish va ko’paytirish jadvallarini yozing (bu yerda qo’shish va ko’paytirish deganda $+_5$ va $\cdot_5$ ni tushunamiz).

52. $\mathbf{Z}_6$ uchun qo’shish va ko’paytirish jadvallarini yozing (bu yerda qo’shish va ko’paytirish deganda $+_6$ va $\cdot_6$ ni tushunamiz).

53. Butun sonlar to’plamidan butun sonlar to’plamiga aniqlangan, $f(a) = a \textbf{ div } d$ va $g(a) = a \textbf{ mod } d$ funksiyalarning (bu yerda $d$ qat’iy musbat butun son) har biri yakkama-yakka (in’yektiv) ekanligini va ushbu funksiyalarning har biri ustiga (suryektiv) ekanligini aniqlang.

54. $n$ butun son bo’lsa, $n^3-n$ ning 6 ga bo’linishini isbotlang.

55. Hozir dushanba. 1000 kundan keyin haftaning qaysi kuni bo’ladi?

56. $7^{100} \textbf{ mod } 5$ ni 2-xulosadan foydalanib (daraja qoldiqlarining davriyligi orqali) toping.

57. Haqiqiy dasturlash tilida (Python yoki C++) $-17 \% 5$ qiymati qanday chiqadi? Uni $-17 \textbf{ mod } 5$ bilan solishtiring.
