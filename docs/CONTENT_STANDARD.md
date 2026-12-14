# Kontent standarti (v1.0)

1-modul (Mulohazalar mantig'i) shu standartning namunasi. Keyingi modullar aynan shu formatda quriladi.

## 1. Manbalar ustuvorligi

1. Ma'ruza `.tex` (tahrirlangan) — nazariya, ta'riflar, misollar, mashqlar uchun yagona haqiqat manbai.
2. Taqdimot `.tex` (video build, `\videotrue`) — segmentatsiya va slayd raqamlash uchun. Render qilingan PDF sahifa soni parser natijasi bilan solishtiriladi.
3. Video — faqat egasi yuklagan fayl. Taymkod, davomiylik, transkript faqat shu fayldan.
4. PDF — `.tex` bo'lmaganda yoki tekshiruv uchun.

Ma'ruza matni qayta tarjima qilinmaydi va tahrirlanmaydi. Xatolar alohida hisobotga (`math_errors_report.json`, `MATH_ERRORS_REPORT.md`) yoziladi, manbada tuzatilmaydi.

## 2. Identifikatorlar

| Obyekt | Format | Misol |
|---|---|---|
| Modul | `MNN` | `M01` |
| Ma'ruza bo'limi / ta'rif / misol / jadval / rasm / mashq | `M01-L-1.1.2`, `M01-L-DEF-01`, `M01-L-EX-1.1-14`, `M01-L-TAB-1.1.7`, `M01-L-FIG-1.2.2`, `M02-L-MSQ-1.1-05` | |
| Slayd (video build kadri) | `M01-S07` | |
| Segment / video | `M01-SEG-03` / `M01-VID-03`, to'liq video `M01-VID-FULL` | |
| Mikrodars / mashq | `M01-ML-03` / `M01-ML-03-E2` | |
| Komponent / glossariy / nazorat | `M01-IC-04` / `M01-G12` / `M01-AS-Q05` | |
| O'quv natijasi / matematik topilma | `M01-LO3` / `M01-MATH-01`, `M01-NOT-02`, `M01-GAP-01` | |

Ma'ruza ID lari `lecture.md` da `<a id="…">` langari sifatida mavjud; build har bir havola mavjudligini tekshiradi.

## 3. Mikrodars (12 qism)

sarlavha → maqsad → qisqa nazariya (ma'ruzadan **so'zma-so'z**, `origin: lecture_verbatim`) → slaydlar → video → formulalar → ishlangan misol (ma'ruzadan) → interaktiv vizualizatsiya → 2–4 mashq → feedback → xulosa → keyingi qadam.

* Nazariya `paragraphs: "BO'LIM::boshlang'ich so'zlar"` yoki `blocks: [ID]` bilan ko'rsatiladi; build matnni ma'ruzadan kesib oladi va moslik yagona ekanini tekshiradi.
* Muallif matni (`origin: authored`) faqat maqsad, xulosa, feedback va mashq shartlarida.
* `video_only` segmentlar (V-slaydlar) uchun yozma nazariya va mashq berilmaydi; talabaga faqat ko'rsatma va video.

## 4. Mashqlar

Darajalar: `identify`, `apply`, `solve`, `error_analysis`, `transfer`. Turlar: `mcq, multi, true_false, numeric, bitwise, formula_input, parenthesize, truth_table, assignment, assignment_value, classify, order_steps, equivalence_chain, project`.

* `requires` — mashq talab qiladigan tushunchalar. Ular shu paytgacha o'tilgan tushunchalar ichida bo'lishi shart (videoda o'tilmagan tushuncha talab qilinmaydi).
* Kalitlar dvigatel bilan hisoblanadi (`engine_validated: true`). Muallif kalit bilan dvigatel kelishmasa — build xatosi.
* `formula_input` ekvivalentlik bo'yicha tekshiriladi: talabaning boshqacha yozilgan, lekin ekvivalent javobi qabul qilinadi.

## 5. Yakuniy nazorat va V-slaydlar

V-slaydlar (`\ifvideo`) faqat videoda ko'rsatiladi va yakuniy test ularga asoslanadi. Ularning mazmuni, nazorat kodlari va test kalitlari ochiq paketga tushmaydi: ochiq `assessment.json` faqat tuzilma (ID, tur, ball, manba slayd). To'liq test `restricted/build/<MOD>/assessment.json` da. Build "fingerprint" va formulalar qayta ishlatilishini tekshiradi.

Egasining qarori (2026-12-14): har bir test savoli V-slayddagi masala bandiga va darajasiga tayanadi, lekin masalaning aynan o'zi ochiq materialda (ma'ruza, mashqlar, ochiq slaydlar) yechimi yoki javobi bilan uchrasa, savol shu darajadagi yangi son/misol bilan beriladi. Videodagi nazorat kodini so'raydigan 0 balli savollar testlarda yo'q; kodlar faqat sizib chiqishni tekshirish uchun `restricted` faylda saqlanadi.

## 6. Video

`video_cut_manifest.json` va `video_segments.json` da `start/end/duration` — `null`, toki haqiqiy fayl ro'yxatga olinmaguncha (`tools/register_videos.py`). Egasining taymkodlari `source: owner` bilan saqlanadi.

## 7. Notatsiya

Mantiq: `¬ ∧ ∨ ⊕ → ↔`, ustuvorlik ¬ > ∧ > ∨,⊕ > → > ↔; → va ↔ o'ngga assotsiativ; chinlik jadvali T dan boshlanadi (darslik tartibi). Bul algebrasi (`dialect: boolean`, 3-moduldan): `x'` komplement, ko'paytma yonma-yon yozish yoki `·`, `+`, `⊕`, `|` (NAND), `↓` (NOR), 0/1; jadval satrlari ma'ruzadagi kabi 1 dan boshlanadi (111 … 000).

Bul mashqlari uchun qo'shimcha tekshiruvlar: `formula_input` da `form: minterm | maxterm | minterm_sum | maxterm_product` (DNSh/KNSh ko'rinishi), `max_literals` (eng sodda ko'rinish), `dual_of` (dual); `numeric` da `check.kind: value | bool_function_count | minterm_count | symmetric_count`; `mcq/multi` da `dual_options`, `true_rows_options`, `translation_options`, `value_options`; `classify` da `form_items`.
