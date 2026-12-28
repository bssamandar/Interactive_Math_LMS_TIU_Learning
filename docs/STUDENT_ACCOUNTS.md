# Talaba hisoblari: ro'yxatdan o'tish, tasdiqlash, kirish

## Qanday ishlaydi

1. Talaba saytga kiradi → **Kirish** oynasi. Hisobi yo'q bo'lsa **Ro'yxatdan o'tish**: universitet pochtasi (`…@tiumail.uz`), familiya-ism, guruh, talaba ID, parol (kamida 8 belgi, harf va raqam).
2. Server pochtaga **tasdiqlash xati** yuboradi. Talaba xatdagi tugmani bosadi → hisob **faol** bo'ladi va talaba avtomatik kiradi. Havola 48 soat amal qiladi; kelmasa “Xatni qayta yuborish”.
3. Shundan keyin talaba email + parol bilan kiradi (sessiya 30 kun). Parol unutilsa — **Parolni unutdingizmi?** → pochtaga 2 soatlik tiklash havolasi.
4. Har bir mashq tekshiruvi, ochilgan dars va mavzuviy nazorat natijasi **serverda, talaba hisobida** saqlanadi. Talaba **Profil** sahifasida (yuqori o'ng burchakdagi ismi) mavzular bo'yicha o'zlashtirish va test natijalarini ko'radi. Boshqa qurilmadan kirsa ham tarix o'sha.
5. Mavzuviy nazorat faqat hisobdan boshlanadi: ism, guruh, ID formadan emas, hisobdan olinadi.

Kirishdan oldin brauzerda yechilgan mashqlar birinchi kirishda hisobga qo'shiladi.

## Eski test urinishlari

Hisoblar paydo bo'lishidan oldin topshirilgan testlar talaba ID bo'yicha saqlangan. Talaba shu ID bilan hisobini tasdiqlaganda o'sha urinishlar avtomatik uning hisobiga bog'lanadi va urinishlar limiti ham ularni hisobga oladi. Bitta talaba ID faqat bitta faol hisobda bo'la oladi; boshqa odam begona ID bilan ro'yxatdan o'tolmaydi (ID allaqachon faol hisobda bo'lsa). ID xato kiritilgan bo'lsa, o'qituvchi panelida tuzatiladi.

## O'qituvchi paneli → Talabalar

Qidirish, CSV, har talaba bo'yicha faollik va test urinishlari (ismni bosing). Amallar: **Tahrirlash** (ism, guruh, ID), **Faollashtirish** (xat kelmagan talabani qo'lda), **Xatni qayta yuborish / Parol tiklash xati**, **Bloklash** (darhol tizimdan chiqariladi), **O'chirish** (hisob va dars tarixi o'chadi, test natijalari qoladi).

**Sifat hisoboti** (QA va matematik topilmalar) ham endi shu panelda; talaba sahifalaridan olib tashlandi.

## Sozlash (bir marta, egasi qiladi)

Hisoblar email yuborish sozlangan zahoti o'zi yoqiladi. Sozlanmaguncha sayt avvalgidek ishlaydi (test ism/guruh/ID formasi bilan).

### A variant (tavsiya, domen kerak emas): Gmail SMTP

1. Kurs uchun alohida Gmail hisobi oching (masalan `tiu.kurs.lms@gmail.com`).
2. <https://myaccount.google.com/security> → **2-Step Verification** ni yoqing.
3. <https://myaccount.google.com/apppasswords> → nom: `TIU LMS` → **Create** → 16 harfli parolni nusxalang (bo'sh joylarsiz).
4. Vercel → loyiha → **Settings → Environment Variables** (Production):

| Nomi | Qiymati |
|---|---|
| `EMAIL_FROM` | `TIU interaktiv kurs <tiu.kurs.lms@gmail.com>` |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | `tiu.kurs.lms@gmail.com` |
| `SMTP_PASS` | 3-qadamdagi ilova paroli |
| `APP_URL` | `https://mathtiulearning.vercel.app` (yoki o'z domeningiz) |

5. **Deployments → Redeploy**.

Bepul Gmail kuniga taxminan 500 ta xatgacha yuboradi — semestr boshidagi ro'yxatdan o'tish uchun yetadi (200 talaba = 200 xat). Boshqa SMTP xizmati (masalan Brevo, kuniga 300 ta bepul) ham shu o'zgaruvchilar bilan ishlaydi.

### B variant: Resend (o'z domeningiz bo'lsa)

Resend bepul tarifi: oyiga 3 000, kuniga 100 xat. Lekin begona manzillarga (talabalarga) yuborish uchun **o'z domeningizni** Resend'da tasdiqlash shart (DNS yozuvlari). `vercel.app` domenini tasdiqlab bo'lmaydi.

1. <https://resend.com> → ro'yxatdan o'ting → **Domains → Add domain** (masalan `lms.tiu.uz`) → ko'rsatilgan DNS yozuvlarini domen boshqaruvchisiga qo'shing (universitet IT bo'limi).
2. **API Keys → Create** (Sending access).
3. Vercel: `RESEND_API_KEY=re_…`, `EMAIL_FROM=TIU interaktiv kurs <noreply@lms.tiu.uz>`, `APP_URL=…` → **Redeploy**.

Ikkalasi ham kiritilsa Resend ishlatiladi (`EMAIL_PROVIDER=smtp` bilan majburlash mumkin).

### Qo'shimcha sozlamalar (ixtiyoriy)

| Nomi | Ma'nosi |
|---|---|
| `STUDENT_EMAIL_DOMAIN` | ruxsat etilgan pochta domeni (standart `tiumail.uz`; vergul bilan bir nechta) |
| `STUDENT_LOGIN_REQUIRED=0` | darslarni kirmasdan ham ko'rish mumkin (test baribir faqat hisobdan) |
| `STUDENT_ACCOUNTS=off` | hisoblarni vaqtincha o'chirish |

Tekshirish: sozlab Redeploy qilgach, o'zingiz `@tiumail.uz` pochta bilan ro'yxatdan o'ting. Xat “Spam”ga tushsa, talabalarga oldindan ayting.

## Kelajakda universitet tizimi (SSO) bilan integratsiya

Kirish usuli alohida qism qilib yozilgan: hisob, sessiya, progress va testlar qaysi usulda kirilganiga bog'liq emas.

- `students` jadvalida `auth_provider` (`local` — email+parol) va `external_id` (tashqi tizimdagi foydalanuvchi ID) ustunlari bor.
- `api/_lib/students.js` → `loginExternal({ provider, externalId, email, name, group, studentId }, res, meta)` tayyor: tashqi tizim talabani tasdiqlagach shu funksiya chaqiriladi — hisobni topadi (yoki email bo'yicha mavjud hisobni bog'laydi, yoki yangisini ochadi) va oddiy sessiya beradi. Eski test urinishlari ham ID bo'yicha bog'lanadi.
- Universitet OIDC (OAuth2/OpenID Connect, masalan Microsoft Entra ID, Google Workspace, Keycloak, HEMIS OAuth) bersa: `api/student.js` ga ikki yo'l qo'shiladi — `sso_start` (provayderga yo'naltirish) va `sso_callback` (kodni tokenga almashtirib, `loginExternal` ni chaqirish). Kerak bo'ladigan ma'lumot: provayder manzili (issuer), `client_id`, `client_secret`, ruxsat etilgan qaytish manzili.
- O'tish davrida ikkala usul birga ishlaydi: bir xil email bilan SSO orqali kirgan talaba mavjud hisobiga tushadi, tarix saqlanadi.

## Xavfsizlik

- Parollar `scrypt` bilan xeshlanadi; bazada ochiq parol yo'q. Sessiya — tasodifiy token, `HttpOnly; Secure; SameSite=Lax` cookie, bazada faqat xeshi.
- 5 marta noto'g'ri paroldan keyin hisob 15 daqiqaga qulflanadi; bir IP dan soatiga 20 tadan ortiq ro'yxatdan o'tish / xat so'rovi qabul qilinmaydi.
- Parol tiklanganda barcha qurilmalardagi sessiyalar yopiladi. Bloklangan hisob darhol chiqariladi.
- Tasdiqlash va tiklash havolalari bir martalik; havola `#/verify/…` ko'rinishida bo'lgani uchun pochta skanerlari uni o'zi “bosib” yubora olmaydi.
