# Ekspertiza qo'llanmasi

Ikki mustaqil ekspertiza: **pedagogik** (boshqa AI) va **texnik** (Codex). Topilmalar shu repodagi PR ga izoh yoki issue sifatida yoziladi; Claude ularni tuzatadi.

## Pedagogik ekspertiza

Har modul uchun: `content/modules/<MOD>/micro_lessons.json`, `exercises.json`, `interactive_components.json`, `glossary.json`, `MATH_ERRORS_REPORT.md`, LMS da `#/m/<MOD>`.

Tekshiring:
1. Mikrodars maqsadi segment mazmuniga mosmi; nazariya parchasi yetarlimi.
2. Mashqlar faqat shu paytgacha o'tilgan tushunchalarga tayanadimi (`requires`).
3. Daraja (identify … transfer) to'g'ri belgilanganmi; har darsda 2–4 mashq.
4. Feedback xatoni aniq ko'rsatadimi, javobni shunchaki aytib qo'ymaydimi.
5. Atamalar ma'ruza va slayd bilan bir xilmi (`glossary.json`).
6. Interaktiv komponent haqiqatan tushunishga yordam beradimi.

Topilma formati: `[PED][<ID>] muammo — taklif` (masalan `[PED][M01-ML-07-E2] …`).

## Texnik ekspertiza

1. `python3 -m pytest -q tests` — Python va JS dvigatellari mosligi, maxfiylik.
2. `lms/` — statik server orqali, brauzer konsolida xato yo'qligi; barcha mashq turlari ishlashi.
3. `tools/build_module.py` — tekshiruvlar to'liqligi, `qa_report.json` dagi `checks`.
4. JSON paketlar orasidagi ID havolalari (segment ↔ dars ↔ mashq ↔ video ↔ slayd ↔ ma'ruza).
5. Maxfiylik: ochiq fayllarda V-slayd mazmuni, nazorat kodi yoki test kaliti bo'lmasligi.
6. Taymkodlar: `null` yoki `timecode_source: owner|measured`.

Topilma formati: `[TECH][fayl:qator] muammo — taklif`.

## Cheklangan materiallar

Asl manbalar va yakuniy test repoda yo'q. Ularni ko'rish kerak bo'lsa, kurs egasidan so'raladi.
