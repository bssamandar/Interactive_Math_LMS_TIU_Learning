# Test nazorati (proktoring)

Mavzuviy nazorat paytida talaba testni **o'zi, hech qanday tashqi yordamsiz** bajarishini nazorat qiluvchi bepul tizim. Hammasi talabaning brauzerida ishlaydi: pullik xizmat, server yoki video yuborish yo'q.

## Nima nazorat qilinadi

| Signal | Qanday | Og'irlik |
|---|---|---|
| To'liq ekran | Savollar faqat to'liq ekranda ko'rinadi; chiqish qayd etiladi | 3 |
| Boshqa tab / ilova | `visibilitychange`, qaytguncha qancha soniya o'tgani | 3 |
| Boshqa oyna (fokus) | `blur` / `focus` | 2 |
| Nusxa olish / qo'yish / kesish | bloklanadi va qayd etiladi | 2–3 |
| O'ng tugma, Ctrl+F, Ctrl+P, PrintScreen, F12, Ctrl+Shift+I | bloklanadi va qayd etiladi | 1–3 |
| Ekranni bo'lish (oyna kichraytirilgan) | oyna o'lchami ekranning 80% dan kichik | 2 |
| Dasturchi vositalari | ichki/tashqi oyna farqi | 3 |
| Ikkinchi monitor | `screen.isExtended` (Chrome) | 3 |
| Test ikkinchi tabda ochilgan | `BroadcastChannel` | 4 |
| Sahifani yangilash | vaqt to'xtamaydi, qayd etiladi | 3 |
| Kadrda yuz yo'q (5 s dan ko'p) | veb-kamera + face-api.js (TinyFaceDetector), brauzer ichida | 3 |
| Kadrda bir nechta yuz | shu | 4 |
| Kamera yopilgan / o'chirilgan | tasvir yorqinligi, trek holati | 3–4 |
| Kadrda telefon | MediaPipe EfficientDet-Lite0, brauzer ichida; 3 tekshiruvdan 2 tasida (yoki bir marta juda aniq) ko'rinsa, ramkali surat bilan | 6 |
| Uzoq pastga qarash (12 s dan ko'p) | MediaPipe Face Landmarker: bosh va ko'z yo'nalishi; faqat qayd, jiddiy emas (qog'ozda hisoblash mumkin) | 0 |
| Uzoq chetga qarash (8 s dan ko'p) | shu; jami xavf balliga ko'pi bilan 3 qo'shadi, jiddiy emas | 1 |
| Gapirish (ixtiyoriy) | mikrofon darajasi (Web Audio), ovoz yozilmaydi | 2 |

Og'irligi 2 va undan yuqori bo'lganlar **jiddiy qoidabuzarlik** hisoblanadi: talabaga darhol ogohlantirish chiqadi, `max_violations` ga yetganda test avtomatik topshiriladi. Oynadan `away_autosubmit_s` soniyadan ko'p chiqib ketish ham avtomatik topshiradi.

**Suv belgisi:** savollar ustida talabaning ismi va ID raqami xira yozuvda takrorlanadi. Savollar surati tarqalsa, u kimniki ekani bilinadi. Hisoblar yoqilgan bo'lsa ism va ID hisobdan olinadi.

**Telefon va nigoh qanday ishlaydi:** ikkala model `lms/js/proctor-worker.js` da (Web Worker) har 2 soniyada ishlaydi, sekin qurilmada kamroq. Nigoh talabaning odatdagi o'tirishiga nisbatan o'lchanadi (dastlabki ~16 soniya). Bosh juda pastga egilib yuz yo'qolsa, bu 20 soniyagacha "pastga qarash" hisoblanadi, "yuz yo'q" emas. Telefon bir ko'rinishda bir marta, daqiqada ko'pi bilan bir marta qayd etiladi. Modellar yuklanmasa test davom etadi va hisobotga "Telefon va nigoh nazorati ishlamadi" yoziladi.

**Aniqlik** (COCO val2017 dagi 362 surat, bitta kadr, 0.35 chegara): kadrning 1% idan katta telefonlarning 39/55 tasi, undan kichiklarining 10/57 tasi topildi; telefonsiz odam suratlarida 2/250 yolg'on signal. Kalkulyator, pult kabi narsalar telefonga o'xshatilishi mumkin, shuning uchun suratni ko'rib qaror qiling.

Qo'shimcha: savollar tartibi va variantlar har urinishda aralashtiriladi; test paytida to'g'ri/noto'g'ri ko'rsatilmaydi (faqat “Javob saqlandi”); urinishlar soni va vaqt chegarasi qo'llanadi.

## Telefon va planshetda

- **iPhone** brauzerlari sahifani to'liq ekranga chiqara olmaydi. Bunday qurilmada savollar oddiy oynada ko'rinadi, hisobotga `fullscreen_unsupported` (og'irligi 0) yoziladi; qolgan nazorat ishlaydi. iPhone'da talabani to'liq ekranda ushlab turib bo'lmaydi, shuning uchun u yerda ilova almashtirish qaydi asosiy signal. To'liq ekranni taklif qilib, ikki marta rad etgan ilova ichidagi brauzerlarda ham shunday.
- **Android** (Chrome): to'liq ekran kompyuterdagi kabi majburiy.
- Ilova almashtirilganda telefon kamerani o'zi to'xtatadi: bu bitta voqea (`tab_hidden`) sifatida yoziladi, qaytganda kamera qayta yoqiladi. Fonda taymerlar to'xtagani uchun `away_autosubmit_s` qaytgan paytda ham tekshiriladi, qolgan vaqt esa serverdan qayta olinadi.
- Test davomida ekran o'chib qolmasligi so'raladi (Screen Wake Lock). Telefonni burish, ekran klaviaturasi va uzoq bosish qoidabuzarlik emas; ekranni ikkiga bo'lish esa qoidabuzarlik.
- Havola Telegram kabi ilova ichida ochilib, kamera ishlamasa, talabaga Chrome yoki Safari'da ochish aytiladi.

## Maxfiylik

- Video hech qayerga yuborilmaydi va yozilmaydi. Faqat boshida bitta boshlang'ich surat va qoidabuzarlik paytida 160 px kichik surat (ko'pi bilan 25 ta) hisobotga qo'shiladi; telefon (10 tagacha) va uzoq qarash (6 tagacha) suratlari 320 px.
- Mikrofon yoqilgan bo'lsa ham faqat ovoz darajasi o'lchanadi.
- Talaba boshlashdan oldin qoidalarni o'qiydi va rozilik belgisini qo'yadi.

## Sozlash

Sukut bo'yicha qiymatlar `lms/js/proctor.js` dagi `defaults` da (kamera **majburiy**, egasining 2026-12-12 dagi qarori). Modul bo'yicha o'zgartirish: `restricted/authoring/<MOD>/assessment.yaml` dagi `settings` ga `proctoring` qo'shing:

```yaml
settings:
  time_limit_min: 25
  attempts: 2
  pass_percent: 60
  proctoring: {webcam: required, microphone: optional, max_violations: 8, away_autosubmit_s: 60}
```

Kalitlar: `fullscreen`, `webcam` (required/optional/off), `microphone` (required/optional/off), `block_copy_paste`, `block_context_menu`, `shuffle_questions`, `no_face_grace_s`, `max_violations` (0 = hech qachon), `away_autosubmit_s` (0 = hech qachon), `max_snapshots`, `min_window_ratio`, `voice_threshold`, `detect_phone`, `detect_gaze` (true/false), `look_down_s`, `look_aside_s`, `phone_snapshots`, `look_snapshots`.

## Hisobot va o'qituvchi

Test tugagach talaba `.json` hisobotni yuklab oladi va o'qituvchiga topshiradi. O'qituvchi `#/proctor` sahifasida (“Nazorat hisobotlari”) bir nechta faylni ochadi: ball, xavf darajasi (past / o'rta / yuqori), qoidabuzarliklar soni, vaqt chizig'i, suratlar, talaba kiritgan javoblar va CSV eksport.

Har voqea oldingi voqea xeshi bilan SHA-256 zanjiriga bog'langan, yakuniy natija ham zanjirga kiradi. Fayl qo'lda tahrirlansa (masalan, ball o'zgartirilsa) sahifa uni **“o'zgartirilgan”** deb ko'rsatadi.

Ishlab chiqarish uchun: `window.LMS_PROCTOR_ENDPOINT` o'rnatilsa, har voqea real vaqtda serverga yuboriladi (`navigator.sendBeacon`), shunda hisobotni talaba o'zgartira olmaydi.

## Cheklovlar (halol)

- Kamera faqat kadrdagini ko'radi: stol ostidagi, noutbuk orqasidagi yoki ekranni kadrdan tashqarida suratga olayotgan telefonni, ikkinchi kompyuterni yoki kameradan tashqaridagi odamni ko'ra olmaydi. Tizim **oldini oladi va belgilaydi**, kafolat bermaydi; yakuniy qarorni o'qituvchi suratlar va vaqt chizig'iga qarab qabul qiladi.
- Statik staging versiyada test kalitlari va hisobot brauzerda; texnik bilimli talaba zanjirni qayta hisoblashi mumkin. To'liq himoya uchun baholash va voqealar serverda bo'lishi kerak (`LMS_PROCTOR_ENDPOINT`).
- Yuz aniqlash shaxsni tasdiqlamaydi (kim o'tirganini emas, yuz bor-yo'qligini tekshiradi); shaxsni o'qituvchi boshlang'ich suratdan tekshiradi.
- Ikkinchi monitorni aniqlash faqat Chrome/Edge da ishlaydi.

## Uchinchi tomon kodi

`lms/vendor/face-api/` — [@vladmandic/face-api](https://github.com/vladmandic/face-api) 1.7.15 (MIT), faqat `tiny_face_detector` modeli (~190 KB). Kutubxona faqat test sahifasida yuklanadi.

`lms/vendor/mediapipe/` — [@mediapipe/tasks-vision](https://www.npmjs.com/package/@mediapipe/tasks-vision) **0.10.35** (Apache-2.0), EfficientDet-Lite0 int8 va Face Landmarker modellari. Birinchi marta taxminan 12 MB yuklanadi (siqilgan holda), keyin brauzer keshidan olinadi. **Versiyani yangilamang**: yangi versiyalar (masalan 1.5.0) Google'ga foydalanish statistikasini yuboradi (`odml.pa.googleapis.com`), 0.10.35 da bu yo'q.
