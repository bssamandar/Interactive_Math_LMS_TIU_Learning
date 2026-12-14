# Interactive Math LMS — TIU

**Diskret tuzilmalar va sonlar nazariyasi** kursining mavjud materiallaridan (ma'ruza matni, taqdimot, o'qituvchi videolari) interaktiv o'quv tizimini quradigan **source-first** ishlab chiqarish konveyeri va staging LMS.

Asosiy tamoyil: yangi kontent o'ylab topilmaydi. Nazariya ma'ruzadan so'zma-so'z olinadi, videolar qayta yaratilmaydi, taymkodlar faqat haqiqiy fayldan o'lchanadi yoki egasi tomonidan kiritiladi. Har bir mashq kaliti mantiq dvigateli bilan qayta hisoblanadi.

## Tuzilma

| Papka | Vazifasi |
|---|---|
| `authoring/<MOD>/` | Inson tomonidan yoziladigan qatlam: segmentlar, mikrodarslar, mashqlar, komponentlar, glossariy, matematik izohlar (YAML) |
| `tools/` | Build va tekshiruv: `build_module.py`, `build_all.py`, `register_videos.py`, `cut_video.py`, `lmslib/` (mantiq dvigateli, TeX parserlari, mashq kalitlari) |
| `content/modules/<MOD>/` | **Generatsiya qilingan** modul paketi (qo'lda tahrirlanmaydi) |
| `content/modules/index.json` | Kurs reyestri (15 hafta) |
| `lms/` | LMS (HTML/JS), dvigatel `lms/js/logic.js` — Python dvigatelining aynan nusxasi; `lms/admin.html` — o'qituvchi paneli |
| `api/` | Vercel funksiyalari: test (serverda baholash), videolar, admin panel |
| `api/_lib/migrations.js` | Neon Postgres sxemasi (migratsiyalar) |
| `tests/` | Python↔JS dvigatel mosligi, build va maxfiylik testlari |
| `docs/` | Kontent standarti va ekspertiza qo'llanmasi |
| `restricted/` | **Repoga kirmaydi** (`.gitignore`): asl manbalar, V-slaydlar, test kalitlari |

## Modul paketi

`module.json, source_alignment.json, lecture.md, slides_manifest.json, full_transcript.txt, video_cut_manifest.json, video_segments.json, micro_lessons.json, exercises.json, interactive_components.json, assessment.json, glossary.json, qa_report.json` + papkalar `original/ videos/ subtitles/ presentations/ illustrations/ interactive/ assessments/`. Batafsil: [docs/CONTENT_STANDARD.md](docs/CONTENT_STANDARD.md).

## Ishlab chiqarish (Neon + Vercel)

Joylash, muhit o'zgaruvchilari, testlarni bazaga yuklash va videolarni biriktirish: [docs/DEPLOY.md](docs/DEPLOY.md).

## Ishga tushirish (staging, serversiz)

```bash
pip install pyyaml pytest          # pandoc ham kerak (ma'ruza .tex → markdown)
python3 tools/build_all.py         # barcha modullarni quradi (asl manbalar restricted/sources/ da bo'lishi kerak)
python3 -m pytest -q tests         # testlar
python3 -m http.server 8000        # so'ng: http://localhost:8000/lms/
```

Asl manbalarsiz (ochiq repo klonida) build ishlamaydi, lekin `content/` dagi tayyor paketlar va LMS to'liq ishlaydi.

### Front-end (dizayn va tezlik)

`lms/index.html` barcha skriptlarni (`lms/js/*.js`, KaTeX, marked) va `lms/css/style.css` ni bitta minifikatsiyalangan,
kontent-xeshli fayl sifatida `lms/dist/` dan yuklaydi (1 so'rov, CDN va brauzer abadiy keshlaydi). `lms/js` yoki
`lms/css` o'zgarsa:

```bash
npm install && npm run build:web   # lms/dist/ va index.html dagi <!-- build:web --> blokini yangilaydi
```

`npm run test:js` bundle eskirgan bo'lsa xato beradi. Slayd rasmlari: `python3 tools/render_slides.py M02`
(200 dpi WebP, `pdftoppm` + `cwebp` kerak), so'ng `tools/build_all.py`.

## Videolar

Egasi videoni o'zi kesib `content/modules/<MOD>/videos/<MOD>-VID-NN.mp4` sifatida qo'yadi, so'ng:

```bash
python3 tools/register_videos.py M01 --hls      # ffprobe: davomiylik, kodek, SHA-256; HLS
python3 tools/build_all.py --only M01
```

To'liq video va egasi bergan taymkodlar bo'lsa: `register_videos.py M01 --timecodes tc.csv`, keyin `cut_video.py M01`. Taymkodsiz segment kesilmaydi.

## Test nazorati (proktoring)

Mavzuviy nazorat to'liq ekran, tab/oyna almashtirish, nusxa olish, veb-kamera (brauzer ichida yuz aniqlash) va vaqt nazorati bilan o'tadi; o'qituvchi talaba hisobotlarini `#/proctor` sahifasida tekshiradi. Batafsil: [docs/PROCTORING.md](docs/PROCTORING.md).

## Maxfiylik

Repo ochiq. Shuning uchun asl TeX/PDF, faqat videoda ko'rsatiladigan V-slaydlar mazmuni va yakuniy nazorat kalitlari repoga qo'yilmaydi; ular faqat loyiha papkasida va ishlab chiqarishda Neon bazasida saqlanadi. Build har safar ochiq paketda bunday ma'lumot yo'qligini tekshiradi. Serverli rejimda test kalitlari talaba brauzeriga umuman yuborilmaydi.

## Ma'ruzadagi xatolarni tuzatish

Egasi tasdiqlagan tuzatishlar `authoring/<MOD>/errata.yaml` da (V-slaydlar uchun — yopiq papkada). Build ularni asl .tex matniga qo'llaydi (har biri aynan bir marta topilishi shart), tuzatilgan .tex nusxasi `restricted/sources/<MOD>/tuzatilgan/` ga yoziladi, asl fayl o'zgarmaydi.

## Holat

Kurs egasi 2026-12-13 da real foydalanishga o'tishni tasdiqladi. Joriy holat har modulning `module.json → pipeline` va `qa_report.json` faylida.
