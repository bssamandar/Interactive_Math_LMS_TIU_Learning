<!-- Generated from 5-mavzu_Sxemalarni_minimallashtirish_tahrirlangan.tex by tools/build_module.py. Wording is the source's; do not edit here. -->

## 3.4-§. Sxemalarni minimallashtirish <a id="M05-L-3.4"></a>

### 3.4.1 Kirish <a id="M05-L-3.4.1"></a>

Kombinatsion sxemaning samaradorligi undagi mantiqiy elementlar (gates) soni va ularning joylashishiga bog‘liq. Kombinatsion sxemani loyihalash jarayoni kirish qiymatlarining har bir kombinatsiyasi uchun chiqish qiymatini ko‘rsatadigan jadvalni tuzishdan boshlanadi.

Har doim sxemani amalga oshirish uchun kerakli mantiqiy elementlar to‘plamini topish maqsadida ko‘paytmalar yig‘indisi (*sum-of-products*, DNSh) ko‘rinishidan foydalanish mumkin. Biroq ko‘paytmalar yig‘indisi ko‘rinishi zarur bo‘lganidan ko‘proq hadlarni o‘z ichiga olishi mumkin.

Agar ikki had faqat bitta o‘zgaruvchi bilan farq qilsa, ya’ni bir hadda o‘sha o‘zgaruvchining o‘zi, ikkinchisida esa uning komplementi qatnashsa, ularni birlashtirish mumkin. Masalan, 3.4.1-rasmdagi sxemani ko‘rib chiqamiz.

<figure>
<p>(a) <br />
(b) </p>
<p>
<a id="M05-L-FIG-3.4.1"></a>
*Rasm 3.4.1: Bir xil chiqishga ega ikki sxema: (a) DNSh bo‘yicha qurilgan, (b) minimallashtirilgan.*
</p>
</figure>

Chiqish faqat quyidagi hollarda $1$ ga teng: $x=y=z=1$ yoki $x=z=1$ va $y=0$. Ushbu sxemaning ko‘paytmalar yig‘indisi ko‘rinishi $$xyz + x\overline{y}z$$ bo‘ladi. Bu kengaytmadagi ikkita ko‘paytma faqat bitta o‘zgaruvchi — $y$ bilan farq qiladi. Shuning uchun ularni quyidagicha birlashtirish mumkin: $$\begin{aligned}
xyz + x\overline{y}z
&= (y + \overline{y})(xz) \\
&= 1 \cdot (xz) \\
&= xz.
\end{aligned}$$

Demak, $xz$ — sxemani ifodalovchi, lekin kamroq amallardan iborat Bul ifodasi. 3.4.1-rasmda ushbu sxemaning ikki xil realizatsiyasi ko‘rsatilgan. Ikkinchi sxema faqat bitta mantiqiy elementdan foydalanadi, birinchisi esa uchta element va bitta inverterdan foydalanadi.

Bu misol ko‘rsatadiki, ko‘paytmalar yig‘indisidagi hadlarni birlashtirish orqali sxema uchun soddaroq ifodani olish mumkin. Endi ko‘paytmalar yig‘indisini soddalashtiruvchi ikki usulni ko‘rib chiqamiz.

Har ikkala usulning maqsadi — berilgan Bul funksiyasini ifodalovchi ko‘paytmalar yig‘indilari orasida literallar soni eng kam bo‘lganini topishdir. Bunday ko‘paytmalar yig‘indisini topish jarayoni **Bul funksiyasini minimallashtirish** deb ataladi.

Bul funksiyasini minimallashtirish shu funksiyani amalga oshiruvchi sxemani qurishda eng kam sonli mantiqiy elementlardan foydalanish imkonini beradi. Natijada AND va OR elementlariga kiruvchi signallar soni ham minimal bo‘ladi.

1960-yillarning boshlariga qadar mantiqiy elementlar alohida komponentlar sifatida ishlab chiqarilar edi. Xarajatlarni kamaytirish uchun kerakli chiqish signalini hosil qilishda imkon qadar kamroq elementlardan foydalanish muhim edi. 1960-yillarning o‘rtalarida integral sxemalar texnologiyasi paydo bo‘ldi va bu bir chip ichida ko‘plab elementlarni birlashtirish imkonini berdi. Hozirgi kunda chiplar ustida nisbatan arzon narxda juda murakkab integral sxemalarni qurish mumkin bo‘lsa ham, Bul funksiyalarini minimallashtirish hanuz muhim hisoblanadi.

Chipdagi mantiqiy elementlar sonini kamaytirish sxemaning ishonchliligini oshirishi va chipni ishlab chiqarish xarajatlarini kamaytirishi mumkin. Bundan tashqari, minimallashtirish bir chipga ko‘proq sxemalarni joylashtirish imkonini beradi. Shuningdek, minimallashtirish sxemadagi elementlar kirishlari sonini kamaytiradi, bu esa chiqish signalini hisoblash uchun ketadigan vaqtni qisqartiradi. Mantiqiy elementlarga kirishlar soni ishlab chiqarish texnologiyasiga qarab cheklangan bo‘lishi ham mumkin.

Biz ko‘rib chiqadigan birinchi usul **Karnaugh xaritalari** (*K-maps*) deb ataladi. U 1950-yillarda sxemalarni qo‘lda minimallashtirishga yordam berish uchun ishlab chiqilgan. Karnaugh xaritalari odatda oltitagacha o‘zgaruvchiga ega sxemalarni minimallashtirishda qo‘llaniladi, ammo besh yoki olti o‘zgaruvchidan keyin ular ancha murakkablashadi.

Ikkinchi usul — **Quine–McCluskey usuli**. U 1950-yillarda ishlab chiqilgan bo‘lib, kombinatsion sxemalarni minimallashtirish jarayonini avtomatlashtiradi va uni kompyuter dasturi sifatida amalga oshirish mumkin.

#### Bul funksiyalarini minimallashtirish murakkabligi

Afsuski, ko‘p o‘zgaruvchili Bul funksiyalarini minimallashtirish hisoblash nuqtai nazaridan juda murakkab masaladir. Bu masala **NP-to‘liq** (NP-complete) ekanligi ko‘rsatilgan. Shu sababli Bul sxemalarini minimallashtirish uchun **polinomial vaqtli** algoritm mavjud bo‘lishi ehtimoli juda kichik. Masalan, Quine–McCluskey usuli **eksponensial murakkablikka** ega.

Amaliyotda bu usul faqat literallar soni $10$ dan oshmagan hollarda qo‘llanilishi mumkin. 1970-yillardan boshlab kombinatsion sxemalarni minimallashtirish uchun ko‘plab yangi algoritmlar ishlab chiqilgan ([2], [3]). Biroq hozirgacha yaratilgan eng yaxshi algoritmlar yordamida ham faqat $25$ tadan oshmagan o‘zgaruvchili sxemalarni to‘liq minimallashtirish mumkin.

Bundan tashqari, **evristik** (taxminiy yoki qoidaga asoslangan) usullar ham mavjud bo‘lib, ular ko‘p literalli Bul ifodalarni sezilarli darajada soddalashtirishi mumkin, ammo har doim ham mutlaq minimal ifodani bermaydi.

### 3.4.2 Karnaugh xaritalari <a id="M05-L-3.4.2"></a>

Sxemani ifodalovchi Bul ifodasidagi hadlar sonini kamaytirish uchun birlashtirilishi mumkin bo‘lgan hadlarni topish kerak. Buning uchun grafik usul mavjud bo‘lib, u **Karnaugh xaritasi** yoki **K-xarita** deb ataladi. Bu usul o‘zgaruvchilar soni nisbatan kam bo‘lgan Bul funksiyalarida birlashtirilishi mumkin bo‘lgan hadlarni topishga yordam beradi.

Biz bayon qiladigan usul 1953-yilda Maurice Karnaugh tomonidan taklif qilingan [1]. Uning usuli E. W. Veitch tomonidan ilgari bajarilgan ishlarga asoslanadi. (Bu usul odatda funksiya olti yoki undan kam o‘zgaruvchiga ega bo‘lganda qo‘llaniladi.) K-xaritalar ko‘paytmalar yig‘indisi ko‘rinishidagi ifodalarni soddalashtirish uchun vizual usul beradi, ammo bu jarayonni mexanizatsiyalash uchun qulay emas.

**MAURICE KARNAUGH (1924–2022)**

Maurice Karnaugh Nyu-York shahrida tug‘ilgan. U *City College of New York* da bakalavr darajasini, so‘ngra *Yale University* da magistr va PhD darajalarini olgan. 1952–1966-yillarda *Bell Laboratories* da texnik xodim, 1966–1970-yillarda *AT&T Federal Systems Division* da tadqiqot va ishlanmalar bo‘yicha menejer bo‘lib ishlagan. 1970-yilda *IBM* kompaniyasiga tadqiqotchi sifatida qo‘shilgan. Karnaugh kompyuter va telekommunikatsiya sohalarida raqamli texnologiyalarni qo‘llashga muhim hissa qo‘shgan. Uning eng mashhur ishlanmasi — **Karnaugh xaritalari** bo‘lib, ular Bul funksiyalarini soddalashtirish va mantiqiy sxemalarni minimallashtirishda keng qo‘llaniladi. Keyingi ilmiy qiziqishlari bilimga asoslangan tizimlar (*knowledge-based systems*) va evristik qidiruv usullari bilan bog‘liq bo‘lgan.

Avval ikki o‘zgaruvchili Bul funksiyalarini soddalashtirish uchun K-xaritalardan qanday foydalanishni ko‘rsatamiz. Keyin uch va to‘rt o‘zgaruvchili funksiyalarni ko‘rib chiqamiz. Shundan so‘ng K-xaritalarni to‘rt o‘zgaruvchidan ortiq funksiyalar uchun kengaytirish g‘oyalarini bayon qilamiz.

#### Ikki o‘zgaruvchili K-xaritalar

$x$ va $y$ o‘zgaruvchilariga bog‘liq Bul funksiyaning ko‘paytmalar yig‘indisi ko‘rinishida to‘rtta mumkin bo‘lgan minterm mavjud. Shu sababli ikki o‘zgaruvchili Bul funksiya uchun K-xarita to‘rtta katakdan iborat bo‘ladi. Agar minterm ifodada mavjud bo‘lsa, unga mos katakka $1$ yoziladi.

Agar ikkita minterm faqat bitta literal bilan farq qilsa, ularning kataklari **qo‘shni** (adjacent) deyiladi. Masalan, $\overline{x}y$ mintermiga mos katak $xy$ va $\overline{x}\,\overline{y}$ mintermlariga mos kataklar bilan qo‘shni. To‘rtta katak va ularga mos hadlar 3.4.2-rasmda ko‘rsatilgan.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M05-L-FIG-3.4.2"></a>
*Rasm 3.4.2: Ikki o‘zgaruvchili K-xarita.*
</p>
</figure>

<a id="M05-L-EX-3.4-01"></a>
**MISOL 1**

Quyidagi Bul ifodalari uchun K-xaritalarni tuzing: (a) $xy + \overline{x}y$; (b) $x\overline{y} + \overline{x}y$; (c) $\overline{x}y + \overline{x}\,\overline{y} + x\overline{y}$.

*Yechilishi:* Agar katak ifodalagan minterm kengaytmada mavjud bo‘lsa, shu katakka $1$ yoziladi. Uchta K-xarita 3.4.3-rasmda ko‘rsatilgan. ∎

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M05-L-FIG-3.4.3"></a>
*Rasm 3.4.3: 1-misoldagi ko‘paytmalar yig‘indilari uchun K-xaritalar.*
</p>
</figure>

K-xaritadan birlashtirilishi mumkin bo‘lgan mintermlarni aniqlash mumkin. Agar K-xaritada qo‘shni ikki katakda $1$ bo‘lsa, ularga mos mintermlarni faqat bitta literaldan iborat ko‘paytmaga birlashtirish mumkin. Masalan, $x\overline{y}$ va $\overline{x}\,\overline{y}$ ga mos kataklar qo‘shni bo‘lib, ularni $\overline{y}$ ga birlashtirish mumkin, chunki $$x\overline{y}+\overline{x}\,\overline{y}=(x+\overline{x})\overline{y}=\overline{y}.$$ Bundan tashqari, agar barcha kataklarda $1$ bo‘lsa, to‘rtta mintermni bitta hadga — hech qanday o‘zgaruvchi qatnashmaydigan $1$ Bul ifodasiga birlashtirish mumkin.

K-xaritada birlashtirilishi mumkin bo‘lgan mintermlarga mos kataklar bloklarga ajratilib aylana bilan belgilanadi, so‘ngra ularga mos ko‘paytmalar yig‘indisi aniqlanadi. Maqsad — imkon qadar eng katta bloklarni aniqlash va barcha $1$ larni eng kam sonli bloklar yordamida qamrab olishdir.

<a id="M05-L-EX-3.4-02"></a>
**MISOL 2**

1-misoldagi ko‘paytmalar yig‘indilarini soddalashtiring.

*Yechilishi:* Mintermlarni K-xarita yordamida guruhlash 3.4.4-rasmda ko‘rsatilgan. Minimal kengaytmalar: (a) $y$;  (b) $x\overline{y}+\overline{x}y$;  (c) $\overline{x}+\overline{y}$. ∎

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M05-L-FIG-3.4.4"></a>
*Rasm 3.4.4: 1-misoldagi kengaytmalarni K-xarita yordamida guruhlash.*
</p>
</figure>

#### Uch o‘zgaruvchili K-xaritalar

Uch o‘zgaruvchili K-xarita sakkizta katakka bo‘lingan to‘rtburchakdan iborat. Bu kataklar uch o‘zgaruvchining barcha mumkin bo‘lgan sakkizta mintermini ifodalaydi. Ikki katak ifodalayotgan mintermlar faqat bitta literal bilan farq qilsa, bu kataklar **qo‘shni** deyiladi.

Uch o‘zgaruvchili K-xaritani tuzish usullaridan biri 3.4.5(a)-rasmda ko‘rsatilgan. Ustunlar $yz,\ y\overline z,\ \overline y\,\overline z,\ \overline yz$ tartibida joylashtirilgan: qo‘shni ustunlar faqat bitta literal bilan farq qiladi, eng chap va eng o‘ng ustunlar ham ($yz$ va $\overline yz$). Shuning uchun bu K-xaritani 3.4.5(b)-rasmdagidek silindr sirtiga o‘ralgan deb tasavvur qilish mumkin: silindrda ikki katak umumiy chegaraga ega bo‘ladi faqat va faqat ular qo‘shni bo‘lsa.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M05-L-FIG-3.4.5"></a>
*Rasm 3.4.5: Uch o‘zgaruvchili K-xarita: (a) tekis ko‘rinish, (b) silindr modeli.*
</p>
</figure>

Uch o‘zgaruvchili kengaytmani soddalashtirish uchun K-xaritada birlashtirilishi mumkin bo‘lgan minterm bloklarini aniqlaymiz. Qo‘shni ikki katakdan iborat bloklar ikki literalli ko‘paytmaga birlashtiriladi. $2\times2$ va $1\times4$ bloklar bitta literalli ko‘paytmaga mos keladi. Barcha sakkiz katakdan iborat blok hech qanday o‘zgaruvchi qatnashmaydigan ifodani, ya’ni $1$ funksiyasini ifodalaydi. 3.4.6-rasmda $1\times2$, $2\times1$, $2\times2$, $1\times4$ va $2\times4$ bloklar hamda ular ifodalaydigan ko‘paytmalar ko‘rsatilgan.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M05-L-FIG-3.4.6"></a>
*Rasm 3.4.6: Uch o‘zgaruvchili K-xaritadagi bloklar.*
</p>
</figure>

Faqat $1$ lardan iborat blokka mos literallar ko‘paytmasi minimallashtirilayotgan funksiyaning **implikanti** deb ataladi. Agar bu blok $1$ lardan iborat kattaroq blokning ichiga kirmasa, implikant **asosiy implikant** (*prime implicant*) deyiladi.

Maqsad — xaritada imkon qadar eng katta bloklarni aniqlash va barcha $1$ larni eng kam sonli bloklar bilan qamrab olishdir. Avvalo eng katta bloklar tanlanadi. Agar xaritadagi biror $1$ faqat bitta asosiy implikant bloki bilan qamrab olinsa, bu blok albatta tanlanishi kerak. Bunday asosiy implikant **zaruriy asosiy implikant** (*essential prime implicant*) deyiladi.

Xaritadagi barcha $1$ larni asosiy implikantlarga mos bloklar bilan qamrab olib, ko‘paytmalar yig‘indisini asosiy implikantlar yig‘indisi sifatida ifodalash mumkin. Barcha $1$ larni eng kam sonli bloklar bilan qamrab olishning bir nechta usuli bo‘lishi mumkinligini ham ta’kidlaymiz.

<a id="M05-L-EX-3.4-03"></a>
**MISOL 3**

Quyidagi ko‘paytmalar yig‘indilarini K-xaritalar yordamida minimallashtiring:

1.  $xy\overline z + x\overline y\,\overline z + \overline x yz + \overline x\, \overline y\,\overline z$;

2.  $x \overline y z + x\overline y\, \overline z +\overline x  yz +  \overline x\, \overline yz + \overline x\,\overline y\, \overline z$;

3.  $xyz + x y \overline z+x\overline y z + x\overline y\,\overline z + \overline x yz + \overline x\, \overline y z + \overline x\,\overline y\, \overline z$;

4.  $xy\overline z + x\overline y\,\overline z + \overline x\,\overline y z +\overline x\,\overline y\,\overline z$.

*Yechilishi:* K-xaritalar 3.4.7-rasmda ko‘rsatilgan. Kataklarni guruhlash natijasida quyidagi minimal ifodalar hosil bo‘ladi: $$\text{(a) } x\overline z + \overline y\, \overline z + \overline x y z; \quad
\text{(b) } \overline y + \overline x z; \quad
\text{(c) } x + \overline y + z; \quad
\text{(d) } x\overline z + \overline x\, \overline y .$$ (d) bandda $x\overline z$ va $\overline x\, \overline y$ zaruriy asosiy implikantlardir. $\overline y\, \overline z$ ham asosiy implikant, lekin zaruriy emas: u qamrab olgan kataklar qolgan ikki asosiy implikant tomonidan ham qamrab olingan (rasmda punktir bilan ko‘rsatilgan). ∎

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M05-L-FIG-3.4.7"></a>
*Rasm 3.4.7: 3-misoldagi uch o‘zgaruvchili K-xaritalar.*
</p>
</figure>

#### To‘rt o‘zgaruvchili K-xaritalar

To‘rt o‘zgaruvchili K-xarita 16 ta katakka bo‘lingan kvadratdan iborat. Bu kataklar to‘rt o‘zgaruvchining 16 ta mumkin bo‘lgan mintermini ifodalaydi. To‘rt o‘zgaruvchili K-xaritani tuzish usullaridan biri 3.4.8-rasmda ko‘rsatilgan.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M05-L-FIG-3.4.8"></a>
*Rasm 3.4.8: To‘rt o‘zgaruvchili K-xarita.*
</p>
</figure>

Ikki katak qo‘shni deyiladi faqat va faqat ular ifodalaydigan mintermlar aynan bitta literal bilan farq qilsa. Demak, har bir katak boshqa to‘rtta katak bilan qo‘shni. To‘rt o‘zgaruvchili K-xaritani tor (bublik) sirtiga o‘ralgan deb tasavvur qilish mumkin: bunda qo‘shni kataklar umumiy chegaraga ega bo‘ladi (yuqori va pastki qatorlar, chap va o‘ng ustunlar ham qo‘shni). To‘rt o‘zgaruvchili kengaytmani soddalashtirish $1$ lardan iborat 2, 4, 8 yoki 16 ta katakli bloklarni topish orqali amalga oshiriladi. Har bir minterm katagi yo kamroq literalli ko‘paytma hosil qilishda ishlatilishi, yo kengaytmaga o‘zicha kiritilishi kerak. 3.4.9-rasmda uch, ikki va bitta literalli ko‘paytmalarni ifodalovchi bloklarga misollar keltirilgan.

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M05-L-FIG-3.4.9"></a>
*Rasm 3.4.9: To‘rt o‘zgaruvchili K-xaritadagi bloklar: (a) uch literalli, (b) ikki literalli, (c) bitta literalli ko‘paytmalar.*
</p>
</figure>

Ikki va uch o‘zgaruvchili K-xaritalardagi kabi, maqsad — asosiy implikantlarga mos keluvchi eng katta $1$ lar bloklarini topish va barcha $1$ larni imkon qadar kam sonli bloklar bilan, eng kattalaridan boshlab, qamrab olishdir. 4-misol to‘rt o‘zgaruvchili K-xaritalardan foydalanishni ko‘rsatadi.

<a id="M05-L-EX-3.4-04"></a>
**MISOL 4**

Quyidagi ko‘paytmalar yig‘indilarini K-xaritalar yordamida soddalashtiring:

1.  $wxyz + wxy\overline z + wx\overline y\,\overline z + w\overline x yz + w\overline x\,\overline y z + w\overline x\,\overline y\,\overline z + \overline w x \overline yz + \overline w\, \overline xy z + \overline w\, \overline x y\overline z$;

2.  $wx\overline y\,\overline z + w\overline x yz + w\overline x y\overline z +  w \overline x\, \overline y\,\overline z + \overline w x\overline y\, \overline z +\overline w\, \overline xy\overline z+ \overline w\, \overline x\,\overline y\,\overline z$;

3.  $wx y\overline z + wx\overline y\,\overline z + w\overline x  y  z + w\overline x y\overline z + w\overline x\,\overline y\, \overline z + \overline w xyz + \overline w x y \overline z + \overline w x\overline y\,\overline z +\overline w x\overline yz+\overline w\, \overline x y\overline z+\overline w\, \overline x\, \overline y\,\overline z$.

*Yechilishi:* K-xaritalar 3.4.10-rasmda ko‘rsatilgan. Rasmdagi bloklardan foydalanib quyidagilarni olamiz: $$\begin{gathered}
\text{(a) } wyz + wx\overline z + w\overline x\,\overline y + \overline w\,\overline xy + \overline w x\overline y z;\\
\text{(b) } \overline y\, \overline z + w\overline x y + \overline x\, \overline z; \qquad
\text{(c) } \overline z + \overline wx + w\overline x y.
\end{gathered}$$ O‘quvchi har bir bandda boshqa blok tanlovlari ham mavjud yoki yo‘qligini mustaqil tekshirishi mumkin; bunday tanlovlar shu funksiyalarni ifodalovchi boshqa ko‘paytmalar yig‘indilariga olib kelishi mumkin. ∎

---

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M05-L-FIG-3.4.10"></a>
*Rasm 3.4.10: 4-misoldagi to‘rt o‘zgaruvchili K-xaritalar.*
</p>
</figure>

#### To‘rtdan ortiq o‘zgaruvchili K-xaritalar

K-xaritalardan amalda besh yoki olti o‘zgaruvchili Bul funksiyalarini minimallashtirish uchun foydalanish mumkin. O‘zgaruvchilar bundan ko‘p bo‘lsa, ular juda murakkablashib ketgani sababli kamdan-kam qo‘llaniladi. Shunga qaramay, K-xaritalarda ishlatiladigan tushunchalar yangi algoritmlarda muhim rol o‘ynaydi; ularni yaxshi o‘zlashtirish yangi algoritmlarni va ularni amalga oshiruvchi kompyuter yordamida loyihalash (CAD) dasturlarini tushunishga yordam beradi.

Ikki, uch va to‘rt o‘zgaruvchili Bul funksiyalarini minimallashtirishda foydalanilgan K-xaritalar mos ravishda $2\times2$, $2\times4$ va $4\times4$ o‘lchamli to‘rtburchaklardan tuzilgan. Bundan tashqari, har bir holatda yuqori va pastki qatorlardagi kataklar hamda eng chap va eng o‘ng ustunlardagi kataklar qo‘shni deb hisoblanadi, chunki ular faqat bitta literal bilan farq qiladigan mintermlarni ifodalaydi.

Shu kabi usulda to‘rtdan ortiq o‘zgaruvchili Bul funksiyalari uchun ham K-xaritalar tuzish mumkin. Bunda $2^{\lfloor n/2 \rfloor}$ ta qator va $2^{\lceil n/2 \rceil}$ ta ustundan iborat to‘rtburchak ishlatiladi. (Bunday K-xaritalar $2^n$ ta katakdan iborat, chunki $\lfloor n/2 \rfloor + \lceil n/2 \rceil = n$.)

Qatorlar va ustunlar shunday joylashtirilishi kerakki, faqat bitta literal bilan farq qiladigan mintermlarni ifodalovchi kataklar qo‘shni bo‘lsin. Bunga erishishga yordam berish uchun (lekin to‘liq emas) K-xaritadagi qatorlar va ustunlar **Gray kodlari** yordamida tartiblanadi: qo‘shni kodlar faqat bitta bitda farq qiladi. Bunda bitlar satri va ko‘paytma orasida moslik o‘rnatiladi: $1$ o‘zgaruvchining o‘ziga, $0$ esa uning inkoriga mos keladi. Masalan, 10 o‘zgaruvchili K-xaritada qatorni belgilash uchun ishlatilgan Gray kodi $01110$ bo‘lsa, u $\overline{x}_1 x_2 x_3 x_4 \overline{x}_5$ ko‘paytmaga mos keladi.

<a id="M05-L-EX-3.4-05"></a>
**MISOL 5**

To‘rt o‘zgaruvchili Bul funksiyalarini minimallashtirish uchun ishlatiladigan K-xaritalar to‘rtta qator va to‘rtta ustundan iborat. Qatorlar ham, ustunlar ham Gray kodi $11,10,00,01$ tartibida joylashtiriladi. Qatorlar mos ravishda $wx,\ w\overline{x},\ \overline{w}\,\overline{x},\ \overline{w}x$ ko‘paytmalarni, ustunlar esa $yz,\ y\overline{z},\ \overline{y}\,\overline{z},\ \overline{y}z$ ko‘paytmalarni ifodalaydi. Gray kodlaridan foydalanib hamda birinchi va oxirgi qatorlar, birinchi va oxirgi ustunlardagi kataklarni qo‘shni deb hisoblab, faqat bitta o‘zgaruvchi bilan farq qiladigan mintermlar har doim qo‘shni bo‘lishini ta’minlaymiz. ∎

---

<a id="M05-L-EX-3.4-06"></a>
**MISOL 6**

Besh o‘zgaruvchili Bul funksiyalari uchun $2^2 = 4$ ta qator va $2^3 = 8$ ta ustunli K-xaritalardan foydalanamiz. To‘rtta qator Gray kodi $11,10,00,01$ yordamida belgilanadi va ular $x_1x_2,\ x_1\overline{x}_2,\ \overline{x}_1\overline{x}_2,\ \overline{x}_1x_2$ ko‘paytmalarga mos keladi. Sakkizta ustun Gray kodi $111,110,100,101,001,000,010,011$ yordamida belgilanadi va ular $$\begin{gathered}
x_3x_4x_5,\ x_3x_4\overline{x}_5,\ x_3\overline{x}_4\overline{x}_5,\ x_3\overline{x}_4x_5,\\ \overline{x}_3\overline{x}_4x_5,\ \overline{x}_3\overline{x}_4\overline{x}_5,\ \overline{x}_3x_4\overline{x}_5,\ \overline{x}_3x_4x_5
\end{gathered}$$ ko‘paytmalarga mos keladi. Gray kodlari qo‘shni kataklar ifodalaydigan mintermlar faqat bitta o‘zgaruvchi bilan farq qilishini ta’minlaydi. Biroq bitta literal bilan farq qiladigan barcha kataklar qo‘shni bo‘lishi uchun qo‘shimcha qo‘shnichilik qoidalari kiritiladi: yuqori va pastki qatorlar qo‘shni, shuningdek birinchi va sakkizinchi, birinchi va to‘rtinchi, ikkinchi va yettinchi, uchinchi va oltinchi hamda beshinchi va sakkizinchi ustunlar ham qo‘shni (buni o‘quvchi mustaqil tekshirishi mumkin). ∎

---

$n$ o‘zgaruvchili Bul funksiyasini K-xarita yordamida minimallashtirish uchun avvalo mos o‘lchamdagi K-xarita chiziladi. So‘ngra funksiya kengaytmasidagi mintermlarga mos barcha kataklarga $1$ qo‘yiladi. Shundan keyin funksiyaning barcha asosiy implikantlari aniqlanadi. Buning uchun ichida faqat $1$ lar joylashgan $2^k$ ta katakli bloklar qidiriladi ($1 \leq k \leq n$). Bunday bloklar $n-k$ ta literalning ko‘paytmasiga mos keladi.

Har bir katagida $1$ bo‘lgan $2^k$ ta katakli blok $1$ lardan iborat $2^{k+1}$ ta katakli kattaroq blok ichiga kirmasa, u asosiy implikantni ifodalaydi. Bu implikant asosiy deyilishining sababi shundaki, undan bitta literalni olib tashlash orqali hosil bo‘ladigan hech qanday ko‘paytma faqat $1$ lardan iborat blokka mos kelmaydi.

<a id="M05-L-EX-3.4-07"></a>
**MISOL 7**

Besh o‘zgaruvchili Bul funksiyasi uchun K-xaritadagi sakkiz katakli blok (ikki literalli ko‘paytmani ifodalaydi) faqat $1$ lardan iborat 16 katakli kattaroq blok (u bitta literalni ifodalaydi) ichiga kirmasa, asosiy implikant hisoblanadi. ∎

---

Barcha asosiy implikantlar aniqlangandan so‘ng, maqsad — ular orasidan kataklari xaritadagi barcha $1$ larni qamrab oladigan eng kichik to‘plamni tanlashdir. Avvalo zaruriy asosiy implikantlar tanlanadi, chunki ularning har biri boshqa hech bir asosiy implikant qamrab olmaydigan $1$ ni o‘z ichiga oladi. Keyin xaritadagi barcha $1$ lar qamrab olinishi uchun qo‘shimcha asosiy implikantlar qo‘shiladi. O‘zgaruvchilar soni katta bo‘lganda bu oxirgi bosqich ancha murakkablashib ketishi mumkin.

### 3.4.3 Ahamiyatsiz shartlar (don’t care) <a id="M05-L-3.4.3"></a>

Ba’zi mantiqiy sxemalarda biz faqat kirish qiymatlarining ayrim kombinatsiyalari uchun chiqish qiymati bilan qiziqamiz, chunki boshqa kombinatsiyalar mumkin emas yoki hech qachon yuz bermaydi. Bu esa kerakli chiqishga ega sodda sxemani qurishda erkinlik beradi, chunki hech qachon yuz bermaydigan kombinatsiyalar uchun chiqish qiymatlarini ixtiyoriy tanlash mumkin. Funksiyaning bunday kombinatsiyalardagi qiymatlari **ahamiyatsiz shartlar** (*don’t care conditions*) deb ataladi. K-xaritada ular odatda $d$ belgisi bilan belgilanadi. Minimallashtirish jarayonida biz bu kombinatsiyalar uchun qiymatni $1$ deb tanlashimiz mumkin, agar bu eng katta bloklarni hosil qilishga yordam bersa. Bu holat 8-misolda ko‘rsatilgan.

<a id="M05-L-EX-3.4-08"></a>
**MISOL 8**

O‘nlik sonlarni bitlar yordamida kodlashning bir usuli — o‘nlik yozuvdagi har bir raqam uchun uning ikkilik ko‘rinishidagi to‘rtta bitdan foydalanish. Masalan, $$873 = 1000\;0111\;0011 .$$ Bunday kodlash **ikkilik-kodlangan o‘nlik yozuv** (*binary coded decimal*, BCD) deb ataladi. To‘rt bitning 16 ta kombinatsiyasi bor, o‘nlik raqamlar esa faqat 10 ta, shuning uchun 6 ta kombinatsiya raqamlarni kodlash uchun ishlatilmaydi. Shunday sxema quringki, o‘nlik raqam $5$ yoki undan katta bo‘lsa chiqishda $1$, $5$ dan kichik bo‘lsa $0$ hosil qilsin. Bu sxemani faqat OR, AND va NOT elementlari yordamida qanday qurish mumkin?

*Yechilishi:* $F(w,x,y,z)$ sxemaning chiqishi bo‘lsin, bu yerda $wxyz$ — o‘nlik raqamning ikkilik yozuvi. $F$ ning qiymatlari 3.4.1-jadvalda keltirilgan. $F$ ning K-xaritasi va undagi ahamiyatsiz kataklar 3.4.11(a)-rasmda ko‘rsatilgan ($1010$–$1111$ kodlari ishlatilmaydi).

Bloklarni hosil qilishda $d$ bilan belgilangan kataklarni blokka qo‘shishimiz ham, qo‘shmasligimiz ham mumkin. Bu bloklarni tanlash uchun ko‘plab imkoniyatlar beradi. Masalan, $d$ kataklarning birortasini ham ishlatmasdan (3.4.11(b)-rasm) $$w\overline{x}\,\overline{y} + \overline{w}xy + \overline{w}xz$$ ifodasi hosil bo‘ladi. $d$ kataklarning ayrimlarini qo‘shsak (3.4.11(c)-rasm), $$w\overline{x} + \overline{w}xy + x\overline{y}z$$ hosil bo‘ladi. Nihoyat, barcha $d$ kataklarni ishlatib, 3.4.11(d)-rasmdagi bloklardan foydalansak, eng sodda ko‘paytmalar yig‘indisi hosil bo‘ladi: $$F(w,x,y,z) = w + xy + xz.$$ Bu ifodani bitta uch kirishli OR va ikkita AND elementi bilan amalga oshirish mumkin. ∎

---

<a id="M05-L-TAB-3.4.1"></a>
*Jadval 3.4.1: O‘nlik raqam uchun $F(w,x,y,z)$ qiymatlari*

| Raqam | $w$ | $x$ | $y$ | $z$ | $F$ |
|:-----:|:---:|:---:|:---:|:---:|:---:|
|   0   |  0  |  0  |  0  |  0  |  0  |
|   1   |  0  |  0  |  0  |  1  |  0  |
|   2   |  0  |  0  |  1  |  0  |  0  |
|   3   |  0  |  0  |  1  |  1  |  0  |
|   4   |  0  |  1  |  0  |  0  |  0  |
|   5   |  0  |  1  |  0  |  1  |  1  |
|   6   |  0  |  1  |  1  |  0  |  1  |
|   7   |  0  |  1  |  1  |  1  |  1  |
|   8   |  1  |  0  |  0  |  0  |  1  |
|   9   |  1  |  0  |  0  |  1  |  1  |

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M05-L-FIG-3.4.11"></a>
*Rasm 3.4.11: <span class="math inline"><em>F</em></span> ning K-xaritasi: (a) ahamiyatsiz kataklar, (b)–(d) bloklarning turli tanlovlari.*
</p>
</figure>

### 3.4.4 Quine–McCluskey usuli <a id="M05-L-3.4.4"></a>

K-xaritalardan ko‘paytmalar yig‘indisi ko‘rinishidagi minimal ifodalarni hosil qilish uchun foydalanish mumkinligini ko‘rdik. Biroq o‘zgaruvchilar soni to‘rttadan ko‘p bo‘lganda K-xaritalardan foydalanish noqulay. Bundan tashqari, K-xaritalar guruhlanadigan hadlarni aniqlash uchun vizual tekshirishga tayanadi. Shu sababli ko‘paytmalar yig‘indisini soddalashtirish uchun mexanik tarzda bajariladigan protsedura zarur. **Quine–McCluskey usuli** ana shunday protseduralardan biri. U har qanday sondagi o‘zgaruvchili Bul funksiyalariga qo‘llanilishi mumkin. Bu usul 1950-yillarda W. V. Quine va E. J. McCluskey tomonidan ishlab chiqilgan.

**EDWARD J. McCLUSKEY (1929–2016)**

Edward McCluskey Bowdoin kollejida va M.I.T. da tahsil olgan, 1956-yilda elektrotexnika bo‘yicha doktorlik darajasini olgan. 1955–1959-yillarda Bell Telephone Laboratories da ishlagan. 1959–1966-yillarda Princeton universitetida elektrotexnika professori, 1961–1966-yillarda shu universitet Computer Center direktori bo‘lgan. 1967-yildan Stanford universitetida kompyuter fanlari va elektrotexnika professori, 1969–1978-yillarda Digital Systems Laboratory direktori bo‘lib ishlagan. McCluskey xatolarga chidamli hisoblash (*fault-tolerant computing*), kompyuter arxitekturasi, testlash va mantiqiy sxemalarni loyihalash bo‘yicha tadqiqotlar olib borgan. U Stanforddagi Center for Reliable Computing direktori va ACM a’zosi bo‘lgan.

Quine–McCluskey usuli ikki qismdan iborat:

- birinchi qism minimal ifodaga kirishi mumkin bo‘lgan nomzod hadlarni (asosiy implikantlarni) aniqlaydi;

- ikkinchi qism ushbu hadlardan qaysilari haqiqatan ham ishlatilishi kerakligini aniqlaydi.

9-misolda implikantlarni ketma-ket birlashtirib, literallar sonini kamaytirish orqali bu protsedura qanday ishlashini ko‘rsatamiz.

<a id="M05-L-EX-3.4-09"></a>
**MISOL 9**

Quine–McCluskey usuli yordamida $$xyz + x\overline{y}z + \overline{x}yz + \overline{x}\,\overline{y}z + \overline{x}\,\overline{y}\,\overline{z}$$ ifodaga ekvivalent minimal kengaytmani toping.

*Yechilishi:* Kengaytmadagi mintermlarni bitlar satrlari bilan tasvirlaymiz: birinchi bit $x$ ga, ikkinchisi $y$ ga, uchinchisi $z$ ga mos keladi; o‘zgaruvchining o‘zi qatnashsa $1$, inkori qatnashsa $0$ yoziladi. So‘ngra hadlarni bitlar satridagi $1$ lar soniga qarab guruhlaymiz (3.4.2-jadval).

Birlashtirilishi mumkin bo‘lgan mintermlar faqat bitta literalda farq qilishi kerak. Shuning uchun ikki hadni birlashtirish uchun ularning bitlar satrlaridagi $1$ lar soni aynan bittaga farq qilishi kerak. Ikki minterm birlashtirilganda hosil bo‘lgan ko‘paytmada ikki literal bo‘ladi; qatnashmaydigan o‘zgaruvchi o‘rniga bitlar satrida tire ($-$) qo‘yiladi. Masalan, $x\overline{y}z$ ($101$) va $\overline{x}\,\overline{y}z$ ($001$) mintermlari birlashtirilganda $-01$ satr hosil bo‘ladi, u $\overline{y}z$ ni bildiradi. Birlashtirilishi mumkin bo‘lgan barcha minterm juftlari va ulardan hosil bo‘lgan hadlar 3.4.3-jadvalning ,,1-qadam” ustunida ko‘rsatilgan.

Keyingi qadamda ikki literalli ko‘paytmalar juftlari tekshiriladi va mumkin bo‘lsa bitta literalga birlashtiriladi. Ikki ko‘paytmani birlashtirish uchun ular bir xil ikki o‘zgaruvchining literallarini o‘z ichiga olishi va faqat bittasida farq qilishi kerak. Bitlar satrlari tilida: tirelar bir xil joyda turishi va qolgan ikki pozitsiyadan faqat bittasida farq bo‘lishi kerak. Masalan, $yz$ ($-11$) va $\overline{y}z$ ($-01$) birlashtirilib $z$ ($--1$) hosil bo‘ladi. Shu tarzda hosil bo‘ladigan barcha kombinatsiyalar 3.4.3-jadvalning ,,2-qadam” ustunida keltirilgan. Jadvalda qaysi hadlar kamroq literalli ko‘paytma hosil qilishda ishlatilgani ham ko‘rsatilgan; bu hadlar minimal kengaytmada kerak bo‘lmaydi.

Kamroq literalli ko‘paytma hosil qilishda ishlatilmagan hadlar — $z$ va $\overline{x}\,\overline{y}$ (asosiy implikantlar). Keyingi qadam — funksiyani ifodalash uchun zarur bo‘lgan minimal ko‘paytmalar to‘plamini aniqlash. Buning uchun 3.4.4-jadval tuziladi: har bir qator nomzod ko‘paytmaga, har bir ustun boshlang‘ich mintermga mos keladi; nomzod ko‘paytma shu mintermni hosil qilishda ishlatilgan bo‘lsa, katakka X qo‘yiladi — bu holda ko‘paytma mintermni **qoplaydi** deyiladi. Har bir boshlang‘ich mintermni qoplaydigan kamida bitta ko‘paytma tanlanishi kerak. Ustunda faqat bitta X bo‘lsa, shu qatorga mos ko‘paytma albatta tanlanadi. 3.4.4-jadvaldan $z$ ham, $\overline{x}\,\overline{y}$ ham zarurligi ko‘rinadi. Shuning uchun yakuniy minimal ifoda $$z + \overline{x}\,\overline{y}. ∎$$

---

<a id="M05-L-TAB-3.4.2"></a>
*Jadval 3.4.2: 9-misol: mintermlar va ularning bitlar satrlari*

|     |                **Minterm**                 | **Bitlar satri** | **1 lar soni** |
|:---:|:------------------------------------------:|:----------------:|:--------------:|
|  1  |                   $xyz$                    |       111        |       3        |
|  2  |              $x\overline{y}z$              |       101        |       2        |
|  3  |              $\overline{x}yz$              |       011        |       2        |
|  4  |       $\overline{x}\,\overline{y}z$        |       001        |       1        |
|  5  | $\overline{x}\,\overline{y}\,\overline{z}$ |       000        |       0        |

<a id="M05-L-TAB-3.4.3"></a>
*Jadval 3.4.3: 9-misol: hadlarni birlashtirish*

|     |                                            |          | **1-qadam**                        |          | **2-qadam**   |          |
|:---:|:------------------------------------------:|:--------:|:-----------------------------------|:--------:|:--------------|:--------:|
|     |                  **Had**                   | **Satr** | **Had**                            | **Satr** | **Had**       | **Satr** |
|  1  |                   $xyz$                    |   111    | (1,2) $xz$                         |  $1-1$   | (1,2,3,4) $z$ |  $--1$   |
|  2  |              $x\overline{y}z$              |   101    | (1,3) $yz$                         |  $-11$   |               |          |
|  3  |              $\overline{x}yz$              |   011    | (2,4) $\overline{y}z$              |  $-01$   |               |          |
|  4  |       $\overline{x}\,\overline{y}z$        |   001    | (3,4) $\overline{x}z$              |  $0-1$   |               |          |
|  5  | $\overline{x}\,\overline{y}\,\overline{z}$ |   000    | (4,5) $\overline{x}\,\overline{y}$ |  $00-$   |               |          |

<a id="M05-L-TAB-3.4.4"></a>
*Jadval 3.4.4: 9-misol: qoplash jadvali*

|                              | $xyz$ | $x\overline{y}z$ | $\overline{x}yz$ | $\overline{x}\,\overline{y}z$ | $\overline{x}\,\overline{y}\,\overline{z}$ |
|:----------------------------:|:-----:|:----------------:|:----------------:|:-----------------------------:|:------------------------------------------:|
|             $z$              |   X   |        X         |        X         |               X               |                                            |
| $\overline{x}\,\overline{y}$ |       |                  |                  |               X               |                     X                      |

9-misolda ko‘rsatilganidek, Quine–McCluskey usuli ko‘paytmalar yig‘indisini soddalashtirish uchun quyidagi ketma-ket bosqichlardan foydalanadi.

1.  $n$ o‘zgaruvchili har bir mintermni uzunligi $n$ bo‘lgan bitlar satri bilan ifodalang: $x_i$ qatnashsa $i$-pozitsiyaga $1$, $\overline{x}_i$ qatnashsa $0$ yoziladi.

2.  Bitlar satrlarini ulardagi $1$ lar soniga qarab guruhlang.

3.  Kengaytmadagi mintermlarni birlashtirib, $n-1$ ta o‘zgaruvchili barcha ko‘paytmalarni aniqlang. Birlashtiriladigan mintermlarning bitlar satrlari aynan bitta pozitsiyada farq qiladi. Hosil bo‘lgan ko‘paytmalar satrlarida $x_i$ qatnashsa $1$, $\overline{x}_i$ qatnashsa $0$, $x_i$ ga mos literal bo‘lmasa tire ($-$) yoziladi.

4.  Oldingi bosqichdagi $n-1$ o‘zgaruvchili ko‘paytmalarni birlashtirib, $n-2$ o‘zgaruvchili barcha ko‘paytmalarni aniqlang. Birlashtiriladigan ko‘paytmalar satrlarida tire bir xil pozitsiyada bo‘lib, ular faqat bitta boshqa pozitsiyada farq qiladi.

5.  Mumkin bo‘lgan barcha hollarda Bul ko‘paytmalarini kamroq o‘zgaruvchili ko‘paytmalarga birlashtirishni davom ettiring.

6.  Kamroq literalli ko‘paytma hosil qilishda ishlatilmagan barcha Bul ko‘paytmalarni aniqlang (bular — asosiy implikantlar).

7.  Yig‘indisi Bul funksiyasini ifodalaydigan eng kichik ko‘paytmalar to‘plamini toping. Buning uchun qaysi mintermlar qaysi ko‘paytmalar tomonidan qoplanishini ko‘rsatuvchi jadval tuziladi. Har bir minterm kamida bitta ko‘paytma tomonidan qoplanishi kerak. Avvalo barcha **zaruriy asosiy implikantlar** aniqlanadi — ular kamida bitta mintermni qoplaydigan yagona implikantlar bo‘lgani uchun albatta kiritiladi. So‘ngra jadval soddalashtiriladi: zaruriy implikantlar qoplagan mintermlar ustunlari, shuningdek boshqa implikant qoplaydigan mintermlar to‘plamining qism to‘plamini qoplaydigan implikantlar o‘chiriladi. Agar bir mintermni qoplaydigan implikantlar to‘plami boshqa mintermni qoplaydigan implikantlar to‘plamining qism to‘plami bo‘lsa, ikkinchi mintermning ustuni ham o‘chiriladi. Bu jarayon jadval o‘zgarmay qolguncha takrorlanadi. Shundan so‘ng optimal yechimni topish uchun **orqaga qaytish** (backtracking) protsedurasi qo‘llanadi: qoplamaga turli asosiy implikantlar qo‘shib mumkin bo‘lgan yechimlar hosil qilinadi va ular har bosqichda topilgan eng yaxshi yechim bilan taqqoslanadi.

So‘nggi misol bu protsedura yordamida to‘rt o‘zgaruvchili ko‘paytmalar yig‘indisini qanday soddalashtirish mumkinligini ko‘rsatadi.

<a id="M05-L-EX-3.4-10"></a>
**MISOL 10**

Quine–McCluskey usuli yordamida quyidagi ko‘paytmalar yig‘indisini soddalashtiring: $$\begin{gathered}
wxy\overline{z} + w\overline{x}yz + w\overline{x}y\overline{z} + \overline{w}xyz\\ + \overline{w}x\overline{y}z + \overline{w}\,\overline{x}yz + \overline{w}\,\overline{x}\,\overline{y}z .
\end{gathered}$$

*Yechilishi:* Avvalo mintermlarni bitlar satrlari bilan ifodalaymiz va ularni $1$ lar soniga qarab guruhlaymiz (3.4.5-jadval). Mintermlarni birlashtirish orqali hosil qilinishi mumkin bo‘lgan barcha Bul ko‘paytmalar 3.4.6-jadvalda keltirilgan. Kamroq o‘zgaruvchili ko‘paytma hosil qilishda ishlatilmagan ko‘paytmalar $$\overline{w}z,\quad wy\overline{z},\quad w\overline{x}y,\quad \overline{x}yz .$$ 3.4.7-jadvalda ular qaysi mintermlarni qoplashi ko‘rsatilgan. $\overline{w}z$ va $wy\overline{z}$ ni albatta olishimiz kerak, chunki ular mos ravishda $\overline{w}xyz$ va $wxy\overline{z}$ mintermlarini qoplaydigan yagona ko‘paytmalardir. Bu ikki ko‘paytma kiritilgandan so‘ng faqat $w\overline{x}yz$ qoplanmay qoladi; uni qolgan ikki ko‘paytmaning istalgani qoplaydi. Shuning uchun yakuniy javob sifatida quyidagi ifodalarning istalganini olish mumkin: $$\overline{w}z + wy\overline{z} + w\overline{x}y \qquad \text{yoki} \qquad \overline{w}z + wy\overline{z} + \overline{x}yz. ∎$$

---

<a id="M05-L-TAB-3.4.5"></a>
*Jadval 3.4.5: 10-misol: mintermlar va bitlar satrlari*

|     |                 **Minterm**                 | **Bitlar satri** | **1 lar soni** |
|:---:|:-------------------------------------------:|:----------------:|:--------------:|
|  1  |              $wxy\overline{z}$              |       1110       |       3        |
|  2  |              $w\overline{x}yz$              |       1011       |       3        |
|  3  |              $\overline{w}xyz$              |       0111       |       3        |
|  4  |        $w\overline{x}y\overline{z}$         |       1010       |       2        |
|  5  |        $\overline{w}x\overline{y}z$         |       0101       |       2        |
|  6  |       $\overline{w}\,\overline{x}yz$        |       0011       |       2        |
|  7  | $\overline{w}\,\overline{x}\,\overline{y}z$ |       0001       |       1        |

<a id="M05-L-TAB-3.4.6"></a>
*Jadval 3.4.6: 10-misol: hadlarni birlashtirish*

|     |                                          |          | **1-qadam**                       |          | **2-qadam**               |          |
|:---:|:----------------------------------------:|:--------:|:----------------------------------|:--------:|:--------------------------|:--------:|
|     |                 **Had**                  | **Satr** | **Had**                           | **Satr** | **Had**                   | **Satr** |
|  1  |             $wxy\overline z$             |   1110   | (1,4) $wy\overline z$             |  $1-10$  | (3,5,6,7) $\overline w z$ |  $0--1$  |
|  2  |             $w\overline xyz$             |   1011   | (2,4) $w\overline xy$             |  $101-$  |                           |          |
|  3  |             $\overline wxyz$             |   0111   | (2,6) $\overline xyz$             |  $-011$  |                           |          |
|  4  |        $w\overline xy\overline z$        |   1010   | (3,5) $\overline wxz$             |  $01-1$  |                           |          |
|  5  |        $\overline wx\overline yz$        |   0101   | (3,6) $\overline wyz$             |  $0-11$  |                           |          |
|  6  |       $\overline w\,\overline xyz$       |   0011   | (5,7) $\overline w\,\overline yz$ |  $0-01$  |                           |          |
|  7  | $\overline w\,\overline x\,\overline yz$ |   0001   | (6,7) $\overline w\,\overline xz$ |  $00-1$  |                           |          |

<a id="M05-L-TAB-3.4.7"></a>
*Jadval 3.4.7: 10-misol: qoplash jadvali*

|                 | $wxy\overline z$ | $w\overline xyz$ | $\overline wxyz$ | $w\overline xy\overline z$ | $\overline wx\overline yz$ | $\overline w\,\overline xyz$ | $\overline w\,\overline x\,\overline yz$ |
|:---------------:|:----------------:|:----------------:|:----------------:|:--------------------------:|:--------------------------:|:----------------------------:|:----------------------------------------:|
| $\overline wz$  |                  |                  |        X         |                            |             X              |              X               |                    X                     |
| $wy\overline z$ |        X         |                  |                  |             X              |                            |                              |                                          |
| $w\overline xy$ |                  |        X         |                  |             X              |                            |                              |                                          |
| $\overline xyz$ |                  |        X         |                  |                            |                            |              X               |                                          |

### 3.4.5 Amaliy keys: ,,aqlli hovli” yoritish tizimi <a id="M05-L-3.4.5"></a>

Hovli chirog‘i ($F$) uchta datchikka bog‘liq: harakat datchigi ($x$), tun datchigi ($y$) va pult tugmasi ($z$). Chiroq quyidagi uch holatdan birortasida yonadi: harakat bor va tun kirgan ($xy$); tun kirgan va pult bosilgan ($yz$); harakat bor va pult bosilgan ($xz$). Demak, $$F(x,y,z) = xy + yz + xz .$$ DNSh ko‘rinishida $F = xyz + xy\overline z + x\overline yz + \overline xyz$ — to‘rtta minterm. K-xaritada (3.4.12-rasm) $1$ lar uchta ikki katakli blokni hosil qiladi: $xy$, $yz$ va $xz$ ($xz$ bloki yuqori qatorning eng chap va eng o‘ng kataklarini o‘ralish orqali birlashtiradi). Har bir blok zaruriy asosiy implikant, chunki $xy\overline z$, $\overline xyz$ va $x\overline yz$ kataklarining har biri faqat bittadan blok bilan qamrab olinadi. Shuning uchun dastlabki formula allaqachon minimal: uni yanada soddalashtirib bo‘lmaydi. Minimallashtirishning foydasi shundaki, biz DNSh dagi to‘rtta uch kirishli AND o‘rniga uchta ikki kirishli AND va bitta OR bilan ishlaymiz (bu — 4-mavzudagi ko‘pchilik ovozi sxemasi).

<figure>
<p>
*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*
</p>
<p>
<a id="M05-L-FIG-3.4.12"></a>
*Rasm 3.4.12: ,,Aqlli hovli” funksiyasi <span class="math inline"><em>F</em> = <em>x</em><em>y</em> + <em>y</em><em>z</em> + <em>x</em><em>z</em></span> ning K-xaritasi va sxemasi.*
</p>
</figure>

#### Adabiyotlar

1.  M. Karnaugh, “The Map Method for Synthesis of Combinatorial Logic Circuits,” *Transactions of the AIEE*, part I, 72 (1953), 593–599.

2.  J. P. Hayes, *Introduction to Digital Logic Design*, Addison-Wesley, Reading, MA, 1993.

3.  R. H. Katz and G. Borriello, *Contemporary Logic Design*, Prentice-Hall, Englewood Cliffs, NJ, 2004.
