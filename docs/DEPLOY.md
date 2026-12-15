# Ishlab chiqarishga joylash: Neon (baza) + Vercel (sayt)

Bu qo'llanma platformani real foydalanishga chiqarish uchun. Hisob ochish va parollarni kiritishni siz o'zingiz qilasiz; qolgan hammasi kodda tayyor.

## Qanday ishlaydi

| Qism | Qayerda | Nima saqlanadi |
|---|---|---|
| Kurs sahifalari (`lms/`, `content/`) | Vercel, statik | Mikrodarslar, mashqlar, ma'ruza matni (ochiq) |
| API (`api/*.js`) | Vercel Functions | Test boshlash, javobni saqlash, **serverda baholash**, admin panel |
| Baza | Neon Postgres | Test savollari va **kalitlari**, videolar havolalari, urinishlar, ball, nazorat hisobotlari |
| Video fayllar | Vercel Blob yoki YouTube | Admin panel orqali yuklangan videolar |

Muhim: yakuniy test kalitlari hech qachon talaba brauzeriga yuborilmaydi. Talaba savolni kalitsiz oladi, javobini serverga yuboradi, server baholaydi. Vaqt, urinishlar soni, test ochiq/yopiqligi ham serverda tekshiriladi.

## 1. Neon hisobi va baza

1. <https://neon.com> → **Sign up** (GitHub yoki Google bilan kirish eng oson).
2. **Create project**: nomi `tiu-lms`, Postgres versiyasi — taklif qilingani, **Region: AWS Europe Central 1 (Frankfurt)** (O'zbekistonga eng yaqini; Vercel funksiyalari ham Frankfurtda ishlaydi).
3. Loyiha ochilgach **Connect** tugmasi → **Pooled connection** yoqilgan holda ulanish satrini nusxalang. U shunday ko'rinadi:
   `postgresql://neondb_owner:...@ep-...-pooler.eu-central-1.aws.neon.tech/neondb?sslmode=require`
   Bu satr — parol. Hech kimga yubormang, repoga qo'ymang.

Jadval yaratish shart emas: sayt birinchi marta ishga tushganda jadvallarni o'zi yaratadi (`api/_lib/migrations.js`).

## 2. Vercel hisobi va loyiha

1. <https://vercel.com/signup> → **Continue with GitHub** (`bssamandar` hisobi bilan).
2. **Add New… → Project** → `Interactive_Math_LMS_TIU_Learning` reposini tanlang → **Import**. Agar repo ko'rinmasa, “Adjust GitHub App Permissions” orqali shu repoga ruxsat bering.
3. Sozlamalar: **Framework Preset: Other**, Build Command bo'sh, Output Directory bo'sh (`vercel.json` hammasini belgilaydi). Hozircha **Deploy** bosmang, avval 3-qadam.

Tarif haqida: Vercel'ning bepul **Hobby** tarifi shaxsiy, notijorat loyihalar uchun. Universitet kursi uchun **Pro** tarifi to'g'ri keladi — Vercel shartlarini o'zingiz tekshirib qaror qiling. Neon'ning bepul tarifi bu loyiha hajmiga (bir necha MB ma'lumot) bemalol yetadi.

## 3. Muhit o'zgaruvchilari (Environment Variables)

Vercel → loyiha → **Settings → Environment Variables**. Har birini **Production** (va xohlasangiz Preview) uchun qo'shing:

| Nomi | Qiymati |
|---|---|
| `DATABASE_URL` | 1-qadamdagi Neon ulanish satri |
| `ADMIN_PASSWORD` | O'qituvchi paneli paroli, kamida 10 belgi. Uni o'zingiz o'ylab toping |
| `SESSION_SECRET` | Kamida 32 belgili tasodifiy satr. Masalan <https://www.random.org/strings/> dan yoki terminalda `openssl rand -hex 32` |
| `LMS_ENV` | `production` (yuqoridagi “staging” belgisi yo'qoladi) |
| `EMAIL_FROM`, `SMTP_*` yoki `RESEND_API_KEY`, `APP_URL` | Talaba hisoblari uchun email yuborish (ixtiyoriy). Batafsil: [STUDENT_ACCOUNTS.md](STUDENT_ACCOUNTS.md) |

Shundan keyin **Deployments → Redeploy** (yoki import oynasida **Deploy**).

Neon'ni Vercel ichidan ham ulash mumkin (Vercel → **Storage → Neon**): u holda `DATABASE_URL` avtomatik qo'shiladi.

## 4. Video saqlash (ixtiyoriy, fayl yuklash uchun)

Admin panelda har bir mikrodarsga video ikki xil biriktiriladi:

- **Havola**: YouTube (“Ro'yxatga kiritilmagan / Unlisted” qilib yuklang) yoki istalgan `https://…mp4`. Bepul va trafik cheklovi yo'q — 15 haftalik kurs uchun tavsiya etiladi.
- **Fayl yuklash** (Vercel Blob): Vercel → loyiha → **Storage → Create → Blob** → loyihaga ulang, keyin **Redeploy**. Yangi ulanishda Vercel `BLOB_STORE_ID` va `BLOB_WEBHOOK_PUBLIC_KEY` qo'shadi — token kerak emas, sayt Vercel'ning OIDC kaliti bilan ishlaydi. Eski usuldagi `BLOB_READ_WRITE_TOKEN` ham qo'llab-quvvatlanadi. Store „Private” bo'lsa ham ishlaydi: talabalarga video 6 soatlik imzolangan havola orqali beriladi. Bepul tarifda Blob hajmi va oylik trafigi cheklangan; ko'p talaba ko'radigan videolar uchun narxini Vercel → Usage sahifasida kuzating.

## 5. Testlarni bazaga yuklash

1. Saytingizga kiring: `https://<loyiha>.vercel.app/admin` → parol (`ADMIN_PASSWORD`).
2. **Testlar** bo'limi → **Test fayllarini yuklash** → yopiq papkadagi `M01 … M15` `assessment.json` fayllarini birdaniga tanlang (`tests_import.zip` ichida, avval zipdan chiqaring).
3. Har fayl yuklanganda server har bir savol kaliti to'g'ri baholanishini o'zi tekshiradi. 15 qator paydo bo'ladi.

(Buyruq satridan ham mumkin: `npm install` → `DATABASE_URL=… npm run db:import -- restricted/build`.)

## 6. Videolarni biriktirish

**Videolar** bo'limi → modulni tanlang → har mikrodars qatorida havola qo'yib **Havolani saqlash** yoki **Fayl yuklash**. Saqlangan zahoti talaba sahifasida “video yuklanmagan” o'rniga video chiqadi. “To'liq asl video” qatori modul yakunidagi to'liq video uchun.

## 7. Testni o'tkazish

1. **Testlar** → kerakli modulda **ochiq** belgisini qo'ying, xohlasangiz **kirish kodi** yozing (darsda aytasiz) → **Saqlash**.
2. Talabalar `#/m/M01/test` sahifasida kamerani yoqib boshlaydi. Talaba hisoblari yoqilgan bo'lsa ism, guruh, ID hisobdan olinadi (faqat kirish kodi so'raladi); yoqilmagan bo'lsa ism, guruh, talaba ID va kodni kiritadi. Bir talaba ID bilan urinishlar soni chegaralangan; sahifani yangilash yoki boshqa qurilmadan kirish o'sha urinishni davom ettiradi.
3. Test tugagach, **ochiq** belgisini olib tashlang.
4. **Natijalar**: ball, foiz, nazorat xavfi, yakun sababi; **CSV yuklab olish**; **Hisobot** — proktoring hisobotining .json fayli (uni `#/proctor` sahifasida butunligini tekshirish mumkin). **O'chirish** urinishni butunlay o'chiradi (talabaga qayta topshirish imkonini beradi). **Yakunlash** — ketib qolgan talabaning saqlangan javoblarini baholab yopadi.

## 8. O'z domeningiz (ixtiyoriy)

Vercel → **Settings → Domains** → masalan `lms.tiu.uz`. Vercel ko'rsatgan DNS yozuvini domen boshqaruvchisiga qo'shasiz. Kamera faqat `https` da ishlaydi — Vercel buni avtomatik ta'minlaydi.

## Xavfsizlik eslatmalari

- `ADMIN_PASSWORD`, `SESSION_SECRET`, `DATABASE_URL` faqat Vercel sozlamalarida turadi; repoga, chatga, hujjatga yozmang.
- Repo ochiq: asl manbalar, V-slaydlar va test kalitlari repoga qo'yilmaydi (`.gitignore` va build tekshiruvi). Kalitlar faqat Neon bazasida.
- Parolni almashtirsangiz: Vercel'da `ADMIN_PASSWORD` ni o'zgartirib **Redeploy**. Barcha o'qituvchi sessiyalarini bekor qilish uchun `SESSION_SECRET` ni ham almashtiring.
- Neon → **Backup & Restore**: bepul tarifda ham qisqa muddatli tiklash bor; semestr oxirida natijalarni CSV qilib saqlab qo'ying.

## Mahalliy ishga tushirish (dasturchi uchun)

```bash
npm install
cp .env.example .env.local   # qiymatlarni to'ldiring
set -a; . ./.env.local; set +a
node tools/dev_server.js 3000          # http://localhost:3000/lms/ , /admin
LMS_TEST_URL=http://localhost:3000 LMS_TEST_KEYS=restricted/build node tests/api_smoke.js M01
```

Oddiy Postgres bilan sinash uchun `DB_DRIVER=pg` qo'shing.

Imtihon saqlanishi bo'yicha regressiya sinovlari (faqat **bir martalik mahalliy** baza bilan: undagi barcha jadvallar o'chiriladi; sintetik savollar ishlatiladi, haqiqiy kalitlar kerak emas):

```bash
LMS_TEST_DB_URL=postgres://postgres:parol@localhost/lms_test ADMIN_PASSWORD=... SESSION_SECRET=... npm run test:db
```

`tests/exam_regression.js` — parallel migratsiya, saqlash va yakunlash poygasi, faol urinish paytida qayta import, o'chirishdan keyingi urinish raqami, muddati o'tgan urinishlar. `tests/browser_exam.js` (Chromium, soxta kamera) — proktoring hisobotining jsonb orqali tekshiruvi, javobni tiklash, "saqlanmagan" belgisi, taymer, kamera rad etilganda davom ettirish, 413 va uzilishdan keyin hisobotni yuborish.

Test versiyalari: har bir import `assessment_versions` jadvalida o'zgarmas nusxa sifatida saqlanadi va har bir urinish o'zi boshlangan versiyaga bog'lanadi. Shuning uchun test davom etayotganda qayta import qilish xavfsiz: yangi versiya faqat yangi urinishlarga beriladi.
