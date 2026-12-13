<!-- Generated from 15-mavzu_Graflar_va_daraxtlarga_kirish_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. Owner-approved corrections applied (authoring/M15/errata.yaml): M15-CONS-01, M15-CONS-01b, M15-CONS-02. -->

# 15-BOB. Graflar va daraxtlarga kirish <a id="M15-L-CH15"></a>

**15.1 Graflar va graf modellari  
15.2 Daraxtlarga kirish**

**G**raflar — uchlar (vertices) va ularni bog’lovchi qirralardan (edges) iborat diskret tuzilmalar. Qirralarning yo’nalishi bor-yo’qligi, bir juft uchni bir nechta qirra bog’lashi va sirtmoqlarga ruxsat berilishiga qarab graflarning turli xillari mavjud.

Deyarli har qanday sohadagi masalani graf modeli yordamida ifodalash mumkin: odamlar o’rtasidagi tanishlik, tadqiqotchilar hamkorligi, telefon qo’ng’iroqlari, veb-sahifalar havolalari, dastur modullari orasidagi bog’liqlik, yo’l xaritalari, ekologik raqobat va turnir natijalari. Mavzuning ikkinchi qismida graflarning eng muhim turi — **daraxtlar** o’rganiladi: ildizli daraxtlar, $m$-ar daraxtlar, ularning qo’llanilishi (molekulalar, tashkilotlar, fayl tizimlari) va asosiy xossalari.

## 15.1-§. Graflar va graf modellari <a id="M15-L-15.1"></a>

### 15.1.1 Graf tushunchasi <a id="M15-L-15.1.1"></a>

<a id="M15-L-DEF-15.1-01"></a>
> **Ta'rif 1.**
>
> $G=(V,E)$ *graf* bo’sh bo’lmagan $V$ *uchlar* (tugunlar) to’plami va $E$ *qirralar* to’plamidan iborat. Har bir qirra bir yoki ikkita uchga biriktiriladi; ular qirraning **oxirlari** deyiladi. Qirra o’z oxirlarini **bog’laydi**.
>


$V$ cheksiz bo’lishi ham mumkin; cheksiz uchlar yoki qirralar to’plamiga ega graf **cheksiz graf**, aks holda **chekli graf** deyiladi. Biz asosan chekli graflarni o’rganamiz.

Faraz qilaylik, tarmoq ma’lumot markazlari va ular orasidagi aloqa liniyalaridan iborat. Har bir markazni nuqta, har bir liniyani kesma bilan tasvirlasak, 15.1.1-rasmdagi graf hosil bo’ladi. Grafni qanday chizish muhim emas — muhimi, qaysi uchlar qirralar bilan bog’langanligi to’g’ri ko’rsatilgan bo’lsin.

<figure>
<p>
<a id="M15-L-FIG-15.1.1"></a>
*Rasm 15.1.1: Kompyuter tarmog’i — oddiy graf.*
</p>
</figure>

Bu grafda har bir qirra ikkita **turli** uchni bog’laydi va hech qanday ikki qirra bir xil juftlikni bog’lamaydi. Bunday graf **oddiy graf** deyiladi. Oddiy grafda $\{u,v\}$ juftlikka biriktirilgan qirrani shunchaki $\{u,v\}$ deb yozamiz.

Agar ikki markaz orasida bir nechta liniya bo’lsa (15.1.2-rasm), bir juft uchni bir nechta qirra bog’laydi. Bunday **karrali qirralarga** ruxsat beruvchi graflar **multigraflar** deyiladi. $\{u,v\}$ juftlikka $m$ ta turli qirra biriktirilgan bo’lsa, $\{u,v\}$ — **karraligi** $m$ bo’lgan qirra deyiladi.

<figure>
<p>
<a id="M15-L-FIG-15.1.2"></a>
*Rasm 15.1.2: Markazlar orasida bir nechta liniyaga ega tarmoq — multigraf.*
</p>
</figure>

Ba’zan liniya markazni o’zi bilan bog’laydi (masalan, diagnostika uchun qayta aloqa liniyasi). Uchni o’zi bilan bog’lovchi qirra **sirtmoq** (loop) deyiladi. Sirtmoqlar va karrali qirralarga ruxsat beruvchi graflar **psevdograflar** deyiladi (15.1.3-rasm).

<figure>
<p>
<a id="M15-L-FIG-15.1.3"></a>
*Rasm 15.1.3: Diagnostika liniyalariga (sirtmoqlarga) ega tarmoq — psevdograf.*
</p>
</figure>

Shu paytgacha ko’rilgan graflar **yo’naltirilmagan** edi. Biroq ba’zi liniyalar faqat bir yo’nalishda ishlashi mumkin (15.1.4-rasm). Bunday tarmoqni modellashtirish uchun yo’naltirilgan graflardan foydalanamiz.

<a id="M15-L-DEF-15.1-02"></a>
> **Ta'rif 2.**
>
> *Yo’naltirilgan graf* (digraf) $(V,E)$ bo’sh bo’lmagan $V$ uchlar to’plami va $E$ *yo’naltirilgan qirralar* (yoylar) to’plamidan iborat. Har bir yoy tartiblangan juftlikka biriktiriladi: $(u,v)$ juftlikka biriktirilgan yoy $u$ da **boshlanib**, $v$ da **tugaydi**.
>


Yoyning yo’nalishi strelka bilan ko’rsatiladi. Yo’naltirilgan grafda sirtmoqlar, bir xil yo’nalishdagi karrali yoylar va qarama-qarshi yo’nalishdagi yoylar bo’lishi mumkin. Sirtmoq va karrali yoylarsiz digraf **oddiy yo’naltirilgan graf** deyiladi; unda $(u,v)$ juftlikka biriktirilgan yoyni $(u,v)$ deb yozamiz. Karrali yoylarga ruxsat beruvchi digraflar **yo’naltirilgan multigraflar** deyiladi. Ham yo’naltirilgan, ham yo’naltirilmagan qirralarga ega graf **aralash graf** deyiladi.

<figure>
<p>
<a id="M15-L-FIG-15.1.4"></a>
*Rasm 15.1.4: Bir tomonlama liniyalarga ega tarmoq — yo’naltirilgan graf.*
</p>
</figure>

15.1.1-jadvalda graflar turlari umumlashtirilgan.

| **Turi**                  |   **Qirralar**   | **Karrali?** | **Sirtmoq?** |
|:--------------------------|:----------------:|:------------:|:------------:|
| Oddiy graf                | yo’naltirilmagan |     yo’q     |     yo’q     |
| Multigraf                 | yo’naltirilmagan |      ha      |     yo’q     |
| Psevdograf                | yo’naltirilmagan |      ha      |      ha      |
| Oddiy yo’naltirilgan graf |  yo’naltirilgan  |     yo’q     |     yo’q     |
| Yo’naltirilgan graf       |  yo’naltirilgan  |     yo’q     |      ha      |
| Yo’naltirilgan multigraf  |  yo’naltirilgan  |      ha      |      ha      |
| Aralash graf              |   ikkalasi ham   |      ha      |      ha      |

<a id="M15-L-TAB-15.1.1"></a>
*Jadval 15.1.1: Graflar terminologiyasi.*

Eslatma Terminologiya darsliklarda bir xil emas: ba’zi mualliflar ,,graf” deganda faqat oddiy grafni, boshqalari esa psevdografni tushunadi. Shuning uchun har doim qaysi tur nazarda tutilganini aniqlashtirish kerak.

### 15.1.2 Graf modelini qurish <a id="M15-L-15.1.2"></a>

Graf modelini qurishda grafning tuzilishi haqidagi uchta savolga javob berish kerak:

1.  Qirralar **yo’naltirilganmi** yoki yo’naltirilmaganmi?

2.  Bir juft uchni bog’lovchi **karrali qirralar** bo’lishi mumkinmi?

3.  **Sirtmoqlar** bo’lishi mumkinmi?

Bu savollarga javob modellashtirilayotgan jarayonni tushunishni talab qiladi. Keyingi misollar graf modellarining turli sohalarda qo’llanilishini ko’rsatadi.

### 15.1.3 Ijtimoiy tarmoqlar <a id="M15-L-15.1.3"></a>

<a id="M15-L-EX-15.1-01"></a>
**MISOL 1**

**Tanishlik va do’stlik graflari.** Odamlar uchlar bilan ifodalanadi; ikki kishi bir-birini tanisa (yoki ijtimoiy tarmoqda do’st bo’lsa), ular yo’naltirilmagan qirra bilan bog’lanadi. Karrali qirralar va sirtmoqlar ishlatilmaydi — bu **oddiy graf** (15.1.5-rasm, chapda). Dunyodagi barcha odamlarning tanishlik grafi milliardlab uch va ehtimol trillionlab qirraga ega.

---

<a id="M15-L-EX-15.1-02"></a>
**MISOL 2**

**Ta’sir graflari.** Guruhdagi ba’zi odamlar boshqalarning fikriga ta’sir qiladi. Har bir kishi uch bilan, $a$ kishi $b$ ga ta’sir qilsa — $a$ dan $b$ ga yoy bilan ifodalanadi. Sirtmoq va karrali yoylar yo’q — bu **oddiy yo’naltirilgan graf** (15.1.5-rasm, o’ngda). Unda Debora Brayan, Fred va Lindaga ta’sir qiladi, lekin unga hech kim ta’sir qilmaydi; Yvonne va Brayan bir-biriga ta’sir qiladi.

---

<figure>
<p>
<a id="M15-L-FIG-15.1.5"></a>
*Rasm 15.1.5: Tanishlik grafi (chapda) va ta’sir grafi (o’ngda).*
</p>
</figure>

<a id="M15-L-EX-15.1-03"></a>
**MISOL 3**

**Hamkorlik graflari.** Ikki kishi birga ishlagan bo’lsa (masalan, birgalikda maqola yozgan yoki bitta filmda o’ynagan), ular yo’naltirilmagan qirra bilan bog’lanadi. Bu ham oddiy graf. **Gollivud grafida** aktyorlar uchlar, birga suratga tushganlar qirra bilan bog’langan; unda 2,9 milliondan ortiq uch bor. Matematiklar hamkorlik grafida 2004-yilda 400 000 dan ortiq uch va 675 000 qirra bo’lgan.

---

### 15.1.4 Aloqa va axborot tarmoqlari <a id="M15-L-15.1.4"></a>

<a id="M15-L-EX-15.1-04"></a>
**MISOL 4**

**Qo’ng’iroqlar graflari.** Telefon raqamlari uchlar, $a$ raqamdan $b$ raqamga qilingan har bir qo’ng’iroq — $a$ dan $b$ ga yoy. Bir raqamdan ikkinchisiga bir necha marta qo’ng’iroq qilinishi mumkin, shuning uchun bu **yo’naltirilgan multigraf** (15.1.6-rasm). Unda 1234 dan 9876 ga uch marta, teskari yo’nalishda ikki marta qo’ng’iroq qilingan. Agar faqat qo’ng’iroq bo’lgan-bo’lmaganligi muhim bo’lsa, oddiy yo’naltirilmagan graf yetarli. AT&T da 20 kunlik qo’ng’iroqlar grafi taxminan 290 million uch va 4 milliard qirraga ega bo’lgan.

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M15-L-FIG-15.1.6"></a>
*Rasm 15.1.6: Qo’ng’iroqlar grafi — yo’naltirilgan multigraf.*
</p>
</figure>

<a id="M15-L-EX-15.1-05"></a>
**MISOL 5**

**Veb grafi.** Har bir veb-sahifa uch; $a$ sahifada $b$ ga havola bo’lsa, $a$ dan $b$ ga yoy. Veb grafi deyarli uzluksiz o’zgaradi; qidiruv tizimlarining kroulerlari aynan shu graf bo’ylab harakatlanib sahifalarni indekslaydi.

---

<a id="M15-L-EX-15.1-06"></a>
**MISOL 6**

**Iqtiboslar graflari.** Har bir maqola uch; $a$ maqola $b$ maqolaga iqtibos keltirsa, $a$ dan $b$ ga yoy. Maqola o’ziga iqtibos keltirmaydi va bir maqolaga bir marta havola qilinadi, shuning uchun bu oddiy yo’naltirilgan graf.

---

### 15.1.5 Dasturiy ta’minotni loyihalash <a id="M15-L-15.1.5"></a>

<a id="M15-L-EX-15.1-07"></a>
**MISOL 7**

**Modul bog’liqlik graflari.** Dastur modullari uchlar; $b$ modul $a$ modulga bog’liq bo’lsa, $a$ dan $b$ ga yoy. 15.1.7-rasmda veb-brauzer modullarining bog’liqlik grafi ko’rsatilgan.

---

<a id="M15-L-EX-15.1-08"></a>
**MISOL 8**

**Ustuvorlik graflari va parallel hisoblash.** Kompyuter dasturidagi ba’zi operatorlarni faqat boshqalari bajarilgandan keyin bajarish mumkin. Har bir operator uch; $S_j$ operator $S_i$ dan oldin bajarilishi shart bo’lsa, $S_j$ dan $S_i$ ga yoy. Bunday graf **ustuvorlik grafi** deyiladi. Masalan, $$\begin{gathered}S_1: a:=0;\quad S_2: b:=1;\quad S_3: c:=a+1;\\ S_4: d:=b+a;\quad S_5: e:=d+1;\quad S_6: e:=c+d\end{gathered}$$ dasturda $S_5$ ni $S_1$, $S_2$ va $S_4$ dan keyin bajarish kerak (15.1.7-rasm, o’ngda). $S_5$ va $S_6$ ikkalasi ham $e$ ga qiymat yozadi: $e$ ning yakuniy qiymati $S_6$ niki bo’lishi uchun $S_5$ ni $S_6$ dan oldin bajarish shart, shuning uchun grafda $S_5$ dan $S_6$ ga ham yoy bor. Bog’liq bo’lmagan operatorlarni parallel bajarish mumkin.

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M15-L-FIG-15.1.7"></a>
*Rasm 15.1.7: Modul bog’liqlik grafi (chapda) va ustuvorlik grafi (o’ngda).*
</p>
</figure>

### 15.1.6 Transport tarmoqlari <a id="M15-L-15.1.6"></a>

<a id="M15-L-EX-15.1-09"></a>
**MISOL 9**

**Aviakompaniya yo’nalishlari.** Aeroportlar uchlar; har bir reys — jo’nash aeroportidan qo’nish aeroportiga yoy. Bir kunda bir yo’nalishda bir nechta reys bo’lishi mumkin, shuning uchun bu yo’naltirilgan multigraf.

---

<a id="M15-L-EX-15.1-10"></a>
**MISOL 10**

**Yo’l tarmoqlari.** Chorrahalar uchlar, yo’llar qirralar. Ikki tomonlama yo’llar yo’naltirilmagan, bir tomonlama yo’llar yo’naltirilgan qirralar bilan ifodalanadi — natijada **aralash graf** hosil bo’ladi. Chorrahalar orasida bir nechta yo’l va aylanma yo’llar (sirtmoqlar) bo’lishi mumkin.

---

### 15.1.7 Biologik tarmoqlar <a id="M15-L-15.1.7"></a>

<a id="M15-L-EX-15.1-11"></a>
**MISOL 11**

**Ekologik uya ustma-ust tushish grafi.** Turlar uchlar; ikki tur bir xil oziq manbalari uchun raqobatlashsa, ular yo’naltirilmagan qirra bilan bog’lanadi (15.1.8-rasm, chapda). Masalan, sichqon va yer qazuvchi (shrew) raqobatlashadi, qarg’a va yer qazuvchi esa yo’q.

---

<a id="M15-L-EX-15.1-12"></a>
**MISOL 12**

**Oqsillarning o’zaro ta’sir graflari.** Hujayradagi oqsillar uchlar; ikki oqsil o’zaro ta’sirlashsa, qirra bilan bog’lanadi (15.1.8-rasm, o’ngda). Inson hujayrasidagi barcha oqsillar grafi juda katta bo’lib, ma’lum funksiyalar uchun javobgar oqsillar guruhlarini aniqlashda graf algoritmlari qo’llaniladi.

---

<figure>
<p>
<a id="M15-L-FIG-15.1.8"></a>
*Rasm 15.1.8: Uya ustma-ust tushish grafi (chapda) va oqsillar o’zaro ta’sir grafi (o’ngda).*
</p>
</figure>

### 15.1.8 Turnirlar <a id="M15-L-15.1.8"></a>

<a id="M15-L-EX-15.1-13"></a>
**MISOL 13**

**Aylanma turnirlar.** Har bir jamoa boshqa har bir jamoa bilan aynan bir marta o’ynaydigan turnir **aylanma** (round-robin) turnir deyiladi. Jamoalar uchlar; $a$ jamoa $b$ ni yutsa, $a$ dan $b$ ga yoy. Bu oddiy yo’naltirilgan graf bo’lib, har bir juft turli uch orasida aynan bitta yoy bor. Masalan, 6 jamoali turnirda $\binom62=15$ ta yoy bo’ladi.

---

<a id="M15-L-EX-15.1-14"></a>
**MISOL 14**

**Yakkalikdan chiqarish turnirlari.** Har bir o’yindan keyin yutqazgan jamoa chiqib ketadi. Bunday turnir ildizi g’olib bo’lgan daraxt ko’rinishida tasvirlanadi (daraxtlar 15.2-bo’limda o’rganiladi).

---

### 15.1.9 Mashqlar <a id="M15-L-15.1.9"></a>

1.  Kompyuter tarmog’ini ifodalovchi graf modelini quring: a) ma’lumot markazlari orasida liniyalar bor-yo’qligi; b) har bir juft markaz orasidagi liniyalar soni; c) ikki tomonlama liniyalar va diagnostika liniyalari; d) bir tomonlama liniyalar ko’rsatilishi kerak.

2.  Qaysi turdagi graf ishlatilishi kerak: a) shaharlar orasidagi to’g’ridan-to’g’ri aviareyslar; b) aviakompaniyaning har bir reysi; c) har bir reys va aylanma ekskursiya reyslari (jo’nash va qo’nish aeroporti bir xil)?

3.  Grafning turi (oddiy graf, multigraf, psevdograf, digraf, yo’naltirilgan multigraf) qanday: a) $V=\{a,b,c,d\}$, qirralar $\{a,b\},\{a,b\},\{a,d\},\{b,c\},\{c,c\}$; b) $V=\{1,2,3\}$, yoylar $(1,2),(2,1),(2,3)$?

4.  Oddiy grafda $n$ ta uch bo’lsa, qirralar soni ko’pi bilan nechta? $n=6$ uchun hisoblang.

5.  $n$ jamoali aylanma turnirda nechta o’yin bo’ladi? $n=10$ uchun hisoblang.

6.  8-misoldagi dasturda qaysi operatorlarni $S_4$ dan oldin bajarish kerak? Qaysilari parallel bajarilishi mumkin?

7.  Quyidagi dastur uchun ustuvorlik grafini quring: $S_1: x:=0$; $S_2: x:=x+1$; $S_3: y:=2$; $S_4: z:=y$; $S_5: x:=x+2$; $S_6: y:=x+z$; $S_7: z:=4$.

8.  O’zingiz tanigan 8 kishining tanishlik grafini chizing. U qanday turdagi graf?

9.  Ta’sir grafida (15.1.5-rasm) kimga hech kim ta’sir qilmaydi? Kim hech kimga ta’sir qilmaydi?

10. 15.1.8-rasmdagi uya grafida olmaxon qaysi turlar bilan raqobatlashadi?

11. Graf qanday ishlatilishi mumkinligini tushuntiring: a) dastur modullari; b) talabalar va kurslar (talaba kursga yozilgan); c) maqolalar va mualliflar.

12. Yo’l tarmog’ini ifodalovchi aralash grafga misol keltiring: kamida bitta bir tomonlama va bitta ikki tomonlama yo’l bo’lsin.

## 15.2-§. Daraxtlarga kirish <a id="M15-L-15.2"></a>

### 15.2.1 Daraxtlar <a id="M15-L-15.2.1"></a>

Bog’langan, oddiy sikllarga ega bo’lmagan graf **daraxt** deyiladi. Daraxtlar 1857-yilda ingliz matematigi Artur Keli tomonidan ma’lum kimyoviy birikmalarni sanashda qo’llanilgan. Shundan beri ular ko’plab sohalarda ishlatiladi: shajaralar (15.2.1-rasm), qidirish va saralash algoritmlari, ma’lumotlarni siqish, fayl tizimlari va boshqalar.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M15-L-FIG-15.2.1"></a>
*Rasm 15.2.1: Matematiklar Bernulli oilasining shajarasi.*
</p>
</figure>

<a id="M15-L-DEF-15.2-01"></a>
> **Ta'rif 1.**
>
> *Daraxt* — oddiy sikllarga ega bo’lmagan bog’langan yo’naltirilmagan graf.
>


Daraxtda oddiy sikl bo’lmagani uchun unda karrali qirralar va sirtmoqlar ham yo’q (ular sikl hosil qilar edi). Demak, har qanday daraxt — **oddiy graf**.

<a id="M15-L-EX-15.2-01"></a>
**MISOL 1**

15.2.2-rasmdagi graflarning qaysilari daraxt?

***Yechim:*** $G_1$ va $G_2$ — daraxt: ular bog’langan va oddiy siklga ega emas. $G_3$ daraxt emas, chunki unda $e,b,a,d,e$ oddiy sikl bor. $G_4$ daraxt emas, chunki u bog’lanmagan.

---

<figure>
<p>
<a id="M15-L-FIG-15.2.2"></a>
*Rasm 15.2.2: Daraxtlar (<span class="math inline"><em>G</em><sub>1</sub></span>, <span class="math inline"><em>G</em><sub>2</sub></span>) va daraxt bo’lmagan graflar (<span class="math inline"><em>G</em><sub>3</sub></span>, <span class="math inline"><em>G</em><sub>4</sub></span>).*
</p>
</figure>

Bog’lanmagan, lekin oddiy sikllarga ega bo’lmagan graf **o’rmon** deyiladi; uning har bir bog’langan komponenti daraxt. Masalan, 15.2.2-rasmdagi $G_4$ — ikki daraxtdan iborat o’rmon.

Daraxtlar ko’pincha ,,istalgan ikki uchi orasida yagona oddiy yo’l bo’lgan graf” sifatida ham ta’riflanadi. 1-teorema bu ta’riflarning teng kuchliligini ko’rsatadi.

**1-TEOREMA** Yo’naltirilmagan graf daraxt bo’lishi uchun uning istalgan ikki uchi orasida yagona oddiy yo’l mavjud bo’lishi zarur va yetarli.

*Isbot:* Avval $T$ daraxt bo’lsin. $T$ bog’langan, shuning uchun istalgan $x$ va $y$ uchlar orasida oddiy yo’l bor. Agar ikkita turli oddiy yo’l bo’lsa, birinchi yo’l bo’ylab $x$ dan $y$ ga, so’ng ikkinchi yo’lning teskarisi bo’ylab $y$ dan $x$ ga borib sikl hosil qilamiz; undan oddiy sikl ajratish mumkin — bu ziddiyat. Demak, yo’l yagona.

Endi $T$ ning istalgan ikki uchi orasida yagona oddiy yo’l bo’lsin. U holda $T$ bog’langan. Agar $T$ da $x_0,x_1,\dots,x_{n-1},x_0$ oddiy sikl bo’lsa, $x_0$ dan $x_1$ ga ikkita oddiy yo’l bo’lar edi: $x_0,x_1$ va $x_0,x_{n-1},\dots,x_1$. Bu yagonalikka zid. Demak, $T$ daraxt.

### 15.2.2 Ildizli daraxtlar <a id="M15-L-15.2.2"></a>

Ko’p qo’llanilishlarda daraxtning bir uchi **ildiz** sifatida ajratiladi. Daraxtda istalgan ikki uch orasida yagona yo’l bo’lgani uchun, ildiz tanlangach, har bir qirrani ildizdan uzoqlashuvchi yo’nalishda yo’naltirish mumkin.

<a id="M15-L-DEF-15.2-02"></a>
> **Ta'rif 2.**
>
> *Ildizli daraxt* — bir uchi ildiz sifatida ajratilgan va har bir qirrasi ildizdan uzoqlashuvchi yo’nalishda yo’naltirilgan daraxt.
>


Bir daraxtda ildizni turlicha tanlab turli ildizli daraxtlar hosil qilish mumkin (15.2.3-rasm). Ildizli daraxtni chizishda ildiz eng yuqoriga qo’yiladi va strelkalar odatda tushirib qoldiriladi. Ildizli daraxtlarni rekursiv ta’riflash ham mumkin (13-mavzudagi 3-ta’rifga qarang).

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M15-L-FIG-15.2.3"></a>
*Rasm 15.2.3: <span class="math inline"><em>T</em></span> daraxt va undan ildizni turlicha tanlab hosil qilingan ildizli daraxtlar.*
</p>
</figure>

**TERMINOLOGIYA.** $T$ ildizli daraxt, $v$ — ildizdan farqli uch bo’lsin.

- $v$ ning **ota-onasi** — $u$ dan $v$ ga qirra bo’lgan yagona $u$ uch; bunda $v$ — $u$ ning **farzandi**.

- Ota-onasi bir xil uchlar **aka-uka** (siblings) deyiladi.

- $v$ ning **ajdodlari** — ildizdan $v$ gacha yo’ldagi ($v$ dan tashqari) uchlar; $v$ ning **avlodlari** — $v$ ajdod bo’lgan uchlar.

- Farzandi yo’q uch **barg** deyiladi; farzandi bor uch — **ichki uch**. Ildiz, agar farzandi bo’lsa, ichki uch hisoblanadi.

- $a$ uchli **qism-daraxt** — $a$, uning barcha avlodlari va ularga tushuvchi qirralardan iborat daraxt.

<a id="M15-L-EX-15.2-02"></a>
**MISOL 2**

15.2.4-rasmdagi ildizi $a$ bo’lgan $T$ daraxtda: $c$ ning ota-onasi; $g$ ning farzandlari; $h$ ning aka-ukalari; $e$ ning ajdodlari; $b$ ning avlodlari; barglar va ichki uchlarni toping.

***Yechim:*** $c$ ning ota-onasi — $b$. $g$ ning farzandlari — $h$, $i$, $j$. $h$ ning aka-ukalari — $i$ va $j$. $e$ ning ajdodlari — $c$, $b$, $a$. $b$ ning avlodlari — $c$, $d$, $e$. Ichki uchlar: $a,b,c,g,h,j$. Barglar: $d,e,f,i,k,l,m$.

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M15-L-FIG-15.2.4"></a>
*Rasm 15.2.4: Ildizli daraxt <span class="math inline"><em>T</em></span>.*
</p>
</figure>

<a id="M15-L-DEF-15.2-03"></a>
> **Ta'rif 3.**
>
> Ildizli daraxtning har bir ichki uchi ko’pi bilan $m$ ta farzandga ega bo’lsa, u *$m$-ar daraxt* deyiladi. Har bir ichki uch aynan $m$ ta farzandga ega bo’lsa, daraxt *to’la $m$-ar daraxt* deyiladi. $m=2$ bo’lgan $m$-ar daraxt *binar daraxt* deyiladi.
>


<a id="M15-L-EX-15.2-03"></a>
**MISOL 3**

15.2.5-rasmdagi ildizli daraxtlar to’la $m$-ar daraxtmi?

***Yechim:*** $T_1$ — to’la binar daraxt (har bir ichki uchning 2 farzandi bor). $T_2$ — to’la 3-ar daraxt. $T_3$ — to’la 5-ar daraxt. $T_4$ to’la $m$-ar emas: ichki uchlarning ba’zilarida 2, ba’zilarida 3 farzand bor.

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M15-L-FIG-15.2.5"></a>
*Rasm 15.2.5: To’la <span class="math inline"><em>m</em></span>-ar daraxtlar (<span class="math inline"><em>T</em><sub>1</sub></span>, <span class="math inline"><em>T</em><sub>2</sub></span>, <span class="math inline"><em>T</em><sub>3</sub></span>) va to’la bo’lmagan daraxt (<span class="math inline"><em>T</em><sub>4</sub></span>).*
</p>
</figure>

**Tartiblangan ildizli daraxtda** har bir ichki uchning farzandlari tartiblangan (chizmada chapdan o’ngga). Tartiblangan binar daraxtda ichki uchning birinchi farzandi **chap farzand**, ikkinchisi **o’ng farzand** deyiladi; ular ildiz bo’lgan qism-daraxtlar — **chap** va **o’ng qism-daraxtlar**. Binar daraxtlarni rekursiv ta’riflash 13-mavzuda ko’rilgan.

### 15.2.3 Daraxtlar — model sifatida <a id="M15-L-15.2.3"></a>

<a id="M15-L-EX-15.2-04"></a>
**MISOL 4**

**To’yingan uglevodorodlar.** Molekulada atomlar uchlar, kimyoviy bog’lar qirralar. Keli daraxtlarni $C_nH_{2n+2}$ ko’rinishidagi *to’yingan uglevodorodlarning* izomerlarini sanashda kashf etgan. Har bir uglerod atomi 4 ta, har bir vodorod atomi 1 ta qo’shni bilan bog’langan. Grafda $3n+2$ ta uch va $(4n+2n+2)/2=3n+1$ ta qirra bor. Graf bog’langan va qirralar soni uchlar sonidan bittaga kam — demak, u daraxt (2-teoremaning teskarisi). $n=4$ da bunday daraxtlar ikkita: butan va izobutan — $C_4H_{10}$ ning ikki izomeri.

---

**ARTUR KELI (1821 – 1895)**

Artur Keli savdogar oilasida tug’ilgan va yoshligidanoq hisoblashda hayratlanarli qobiliyat ko’rsatgan. 17 yoshida Kembrijdagi Triniti kollejiga o’qishga kirgan, uni a’lo baholar bilan tugatib, kollej a’zosi va o’qituvchisi etib saylangan. Shu davrda $n$-o’lchovli geometriyani o’rganishni boshlagan; Shveytsariyada alpinizm bilan shug’ullangan. Matematik sifatida munosib lavozim topilmagani uchun huquqshunoslikka o’tgan va 1849-yilda advokat bo’lgan. Yuridik faoliyati davomida ham 300 dan ortiq matematik maqola yozgan. 1863-yilda Kembrij universiteti unga matematika professori lavozimini taklif qilgan va u maoshi kamroq bo’lishiga qaramay bu taklifni qabul qilgan. Keli matritsalar nazariyasi, invariantlar va graflar nazariyasining asoschilaridan biri hisoblanadi.

<a id="M15-L-EX-15.2-05"></a>
**MISOL 5**

**Tashkilot tuzilmasi.** Yirik tashkilotni ildizli daraxt bilan ifodalash mumkin: har bir uch — lavozim, $u$ dan $v$ ga qirra — $u$ lavozimdagi shaxs $v$ ning bevosita rahbari. Ildiz — tashkilot rahbari.

---

<a id="M15-L-EX-15.2-06"></a>
**MISOL 6**

**Kompyuter fayl tizimlari.** Fayllar kataloglarga, kataloglar esa ichki kataloglarga joylashtiriladi. Fayl tizimi ildizli daraxt: ildiz — `/` (ildiz katalog), ichki uchlar — kataloglar, barglar — fayllar yoki bo’sh kataloglar.

---

<a id="M15-L-EX-15.2-07"></a>
**MISOL 7**

**Daraxt orqali bog’langan parallel protsessorlar.** $n=2^k-1$ ta protsessor barcha barglari bir xil darajada bo’lgan to’la binar daraxt ko’rinishida ulanadi. Ichki protsessor ota-onasi va ikki farzandi bilan, ildiz — ikki farzandi bilan, barg — faqat ota-onasi bilan bog’langan. Masalan, 8 ta sonni qo’shish uchun barglardagi 4 protsessor juft-juft qo’shadi, keyingi bosqichda 2 protsessor, oxirida ildiz — jami 3 qadamda.

---

### 15.2.4 Daraxtlarning xossalari <a id="M15-L-15.2.4"></a>

**2-TEOREMA** $n$ ta uchli daraxt aynan $n-1$ ta qirraga ega.

*Isbot:* $n$ bo’yicha matematik induksiya. *Bazis:* $n=1$ da daraxtda qirra yo’q. *Induktiv qadam:* $k$ uchli har bir daraxtda $k-1$ qirra bo’lsin; $T$ — $k+1$ uchli daraxt, $v$ — uning bargi (ildiz tanlab, eng uzun yo’lning oxirini olish mumkin), $w$ — $v$ ning ota-onasi. $T$ dan $v$ va $\{w,v\}$ qirrani olib tashlasak, $k$ uchli daraxt $T'$ hosil bo’ladi (u bog’langan va sikllarsiz). Induktiv farazga ko’ra $T'$ da $k-1$ qirra, demak $T$ da $k$ qirra bor.

Eslatma Teskari tasdiq ham o’rinli: $n$ uchli bog’langan grafda $n-1$ qirra bo’lsa, u daraxt. Shuningdek, $n$ uchli sikllarsiz grafda $n-1$ qirra bo’lsa, u ham daraxt.

**3-TEOREMA** $i$ ta ichki uchli to’la $m$-ar daraxt $n=mi+1$ ta uchga ega.

*Isbot:* Ildizdan tashqari har bir uch — biror ichki uchning farzandi. Har bir ichki uchning $m$ ta farzandi bor, shuning uchun ildizdan tashqari $mi$ ta uch bor; ildiz bilan $n=mi+1$.

$n$ ta uchli to’la $m$-ar daraxtda barglar soni $l$ va ichki uchlar soni $i$ uchun $n=i+l$. Bu va 3-teoremadan quyidagi kelib chiqadi.

**4-TEOREMA** To’la $m$-ar daraxtda:  
(i) $n$ ta uch bo’lsa:  $i=(n-1)/m$ ta ichki uch va $l=[(m-1)n+1]/m$ ta barg;  
(ii) $i$ ta ichki uch bo’lsa:  $n=mi+1$ ta uch va $l=(m-1)i+1$ ta barg;  
(iii) $l$ ta barg bo’lsa:  $n=(ml-1)/(m-1)$ ta uch va $i=(l-1)/(m-1)$ ta ichki uch.

*Isbot ((i) uchun):* $n=mi+1$ dan $i=(n-1)/m$; uni $n=l+i$ ga qo’yib, $l=n-(n-1)/m=[(m-1)n+1]/m$. (ii) va (iii) xuddi shunday isbotlanadi.

<a id="M15-L-EX-15.2-08"></a>
**MISOL 8**

Kimdir zanjirli xat boshladi. Xatni olgan har bir kishi uni yana 4 kishiga yuboradi yoki umuman yubormaydi. Hech kim xatni ikki marta olmaydi. Xatni olib, uni yubormaganlar 100 kishi bo’lsa, xatni necha kishi ko’rgan (boshlagan kishi bilan)? Necha kishi xatni yuborgan?

***Yechim:*** Zanjir — to’la 4-ar daraxt: ichki uchlar — xat yuborganlar, barglar — yubormaganlar. $l=100$, $m=4$ bo’lgani uchun 4-teoremaning (iii) qismiga ko’ra $n=(4\cdot100-1)/3=133$ kishi xatni ko’rgan, $i=(100-1)/3=33$ kishi xatni yuborgan.

---

### 15.2.5 Balandlik va muvozanatlashgan daraxtlar <a id="M15-L-15.2.5"></a>

Ildizli daraxtda $v$ uchning **darajasi** (level) — ildizdan $v$ gacha yagona yo’lning uzunligi; ildizning darajasi 0. Daraxtning **balandligi** — uchlar darajalarining eng kattasi, ya’ni ildizdan biror uchgacha eng uzun yo’lning uzunligi.

<a id="M15-L-EX-15.2-09"></a>
**MISOL 9**

15.2.4-rasmdagi daraxtda: $a$ ning darajasi 0; $b,f,g$ ning darajasi 1; $c,h,i,j$ ning darajasi 2; $d,e,k,l,m$ ning darajasi 3. Daraxtning balandligi 3.

---

Balandligi $h$ bo’lgan $m$-ar daraxtning barcha barglari $h$ yoki $h-1$ darajada bo’lsa, daraxt **muvozanatlashgan** deyiladi.

**5-TEOREMA** Balandligi $h$ bo’lgan $m$-ar daraxtda ko’pi bilan $m^h$ ta barg bor.

*Isbot:* $h$ bo’yicha induksiya. $h=1$: daraxt ildiz va ko’pi bilan $m$ ta farzanddan iborat, barglar $\le m=m^1$. Balandligi $k$ dan oshmaydigan barcha $m$-ar daraxtlar uchun tasdiq to’g’ri bo’lsin; $T$ — balandligi $k+1$. Ildizni olib tashlasak, ko’pi bilan $m$ ta, balandligi $\le k$ bo’lgan qism-daraxt qoladi; ularning har birida ko’pi bilan $m^k$ barg. Demak, $T$ da ko’pi bilan $m\cdot m^k=m^{k+1}$ barg.

**1-NATIJA** Balandligi $h$ bo’lgan $m$-ar daraxtda $l$ ta barg bo’lsa, $h\ge\lceil\log_m l\rceil$. Agar daraxt to’la va muvozanatlashgan bo’lsa, $h=\lceil\log_m l\rceil$.

*Isbot:* 5-teoremadan $l\le m^h$, ya’ni $\log_m l\le h$; $h$ butun bo’lgani uchun $h\ge\lceil\log_m l\rceil$. Muvozanatlashgan to’la daraxtda barglar $h$ va $h-1$ darajalarda, $h>0$, shuning uchun $m^{h-1}<l\le m^h$, ya’ni $h=\lceil\log_m l\rceil$.

Qo’llanilishi Bu natija qidiruv va saralash algoritmlarining murakkabligini baholashda ishlatiladi: masalan, $n$ elementni taqqoslashlar orqali saralovchi algoritmning qarorlar daraxtida kamida $n!$ barg bo’lgani uchun uning balandligi (eng yomon holatdagi taqqoslashlar soni) kamida $\lceil\log_2 n!\rceil$.

### 15.2.6 Mashqlar <a id="M15-L-15.2.6"></a>

1.  Daraxt bo’ladimi: a) 4 uchli, 3 qirrali, bog’langan graf; b) 5 uchli, 5 qirrali graf; c) 6 uchli, 4 qirrali, sikllarsiz graf?

2.  15.2.4-rasmdagi daraxtda: a) ildiz; b) ichki uchlar; c) barglar; d) $j$ ning farzandlari; e) $h$ ning ota-onasi; f) $k$ ning aka-ukalari; g) $m$ ning ajdodlari; h) $b$ ning avlodlarini toping.

3.  15.2.4-rasmdagi daraxt to’la $m$-ar daraxtmi? U $m$-ar daraxt bo’ladigan eng kichik $m$ qaysi?

4.  15.2.4-rasmdagi daraxtda $c$, $g$ va $h$ ildizli qism-daraxtlarni chizing.

5.  Nechta uchli, ildizli bo’lmagan turli (izomorf bo’lmagan) daraxtlar bor: a) 3 uch; b) 4 uch; c) 5 uch?

6.  a\) 10 000 ta uchli daraxtda nechta qirra bor? b) 1001 ta uchli to’la binar daraxtda nechta ichki uch va nechta barg bor?

7.  100 ta ichki uchli to’la 5-ar daraxtda nechta uch va nechta barg bor?

8.  1000 ta ichki uchli to’la binar daraxtda nechta qirra bor?

9.  76 ta bargli to’la 3-ar daraxt mavjudmi? 85 ta barg bo’lsa-chi?

10. Shaxmat turnirida 1000 kishi qatnashadi; har bir o’yinda yutqazgan chiqib ketadi (durang yo’q). G’olibni aniqlash uchun nechta o’yin o’ynaladi?

11. Zanjirli xat: har bir kishi xatni 10 kishiga yuboradi yoki yubormaydi. 10 000 kishi xatni yuborgan bo’lsa, necha kishi xatni ko’rgan va necha kishi uni yubormagan?

12. Balandligi 4 bo’lgan binar daraxtda ko’pi bilan nechta barg bor? 3-ar daraxtda-chi? 100 bargli binar daraxtning balandligi kamida qancha?
