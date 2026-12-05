# @press.sardor.uz — kunlik reels yo'riqnomasi

Maqsad: xalqqa foydali, aniq va tushunarli qisqa videolar. Til: o'zbek (lotin), o' va g' uchun oddiy apostrof ('). Auditoriya: oddiy O'zbekiston fuqarolari. Egasi (Sardor) ko'rsatmasi: undan hech narsa so'ralmaydi, hammasi mustaqil bajariladi. Unga yoqmagan videoni o'zi Instagramdan o'chiradi.

## Kunlik jadval (Asia/Samarkand)
| Vaqt | Rukn | label | accent | icon | Holat fayli |
|---|---|---|---|---|---|
| 09:00 | Ijtimoiy tarmoqlar | IJTIMOIY TARMOQLAR | violet | phone | series/social.md |
| 10:00 | Kiberxavfsizlik | KIBERXAVFSIZLIK | cyan | shield | series/cyber.md |
| 11:00 | Texnika qanday ishlaydi | TEXNIKA SIRLARI | orange | chip | series/tech.md |
| 12:00 | Ijtimoiy tarmoqlar | IJTIMOIY TARMOQLAR | violet | phone | series/social.md |
| 14:00 | Texnika qanday ishlaydi | TEXNIKA SIRLARI | orange | chip | series/tech.md |
| 15:00 | Konstitutsiya (Lex.uz) | KONSTITUTSIYA • N-MODDA | gold | law | series/law.md |
| 18:00 | Kiberxavfsizlik | KIBERXAVFSIZLIK | cyan | shield | series/cyber.md |

## Rukn qoidalari
**Ijtimoiy tarmoqlar** — ketma-ket o'quv kursi. Avval ro'yxatdan o'tish (har biriga alohida video): Telegram, Instagram, WhatsApp, Facebook, TikTok, YouTube (Google akkaunt), Gmail, Threads, X, LinkedIn, Imo, OneID/my.gov.uz. Keyin to'g'ri foydalanish: profilni sozlash, maxfiylik, 2 bosqichli tasdiqlash, kanal/guruh yaratish, story/reels joylash, xabarni o'chirish, akkauntni tiklash, bildirishnomalar, xotira tozalash, odob-axloq va h.k. series/social.md dagi oxirgi mavzudan davom et. Qadamlar umumiy va to'g'ri bo'lsin (tugma nomlari o'zgarishi mumkin — "Sozlamalar → Maxfiylik" kabi yo'nalish ber).

**Kiberxavfsizlik** — firibgarlik va himoya: fishing, Telegram/WhatsApp o'g'irlash, karta (Click/Payme/Uzum) firibgarligi, OLX, soxta yutuq, parol va 2FA, ochiq Wi-Fi, deepfake qo'ng'iroq, soxta ish, APK, bolalar xavfsizligi, telefon yo'qolsa, SIM-swap, QR-kod va h.k. series/cyber.md dagilarni takrorlama.

**Texnika qanday ishlaydi** — oddiy tilda: televizor, kompyuter, smartfon, muzlatgich, konditsioner, mikroto'lqinli pech, kir yuvish mashinasi, Wi-Fi router, printer, quvvat banki, sensorli ekran, GPS, Bluetooth, SSD, kamera, changyutgich, elektr hisoblagich, quyosh paneli va h.k. 3 kartada: qanday ishlaydi + foydali maslahat (uzoq xizmat qilishi / tejash / xavfsizlik). series/tech.md dagilarni takrorlama.

**Konstitutsiya** — O'zbekiston Respublikasi Konstitutsiyasi (2023-yil yangi tahriri), https://lex.uz/docs/6445145. series/law.md dagi "Keyingi modda" raqamini ol. Matnni WebFetch bilan lex.uz dan ol (kirill → lotinga to'g'ri o'gir). 1-karta: modda mazmuni (qisqa bo'lsa aynan, uzun bo'lsa aniq qisqartma, "Moddada:" bilan boshla). 2-3-karta: oddiy tilda tushuntirish va hayotiy misol — o'zingdan huquqiy xulosa yoki maslahat qo'shma. Caption'da modda matnini to'liq ber va manba: lex.uz. Joylagach, raqamni 1 ga oshir.

## Video
JSON: {"label","accent","icon","hook" (≤45 belgi),"title" (≤55),"tips":[3 ta, har biri ≤110 belgi],"cta","handle":"@press.sardor.uz"}
Render: `python3 tools/reel.py in.json videos/YYYY-MM-DD-HHMM-qisqa-nom.mp4`. Har videodan 2-3 kadr (ffmpeg -ss 4.5, 8, 12, 20 — sahna chegaralari 3,6,10,14,18 da kadr bo'sh chiqadi) chiqarib Read bilan tekshir: matn sig'ganmi, imlo to'g'rimi. Kerak bo'lsa qisqartirib qayta render.

## Faktlar
Faqat aniq ma'lumot. Telefon raqami, narx, statistika, qonun moddasi — faqat rasmiy manbadan tekshirilgan bo'lsa. Siyosat, aniq shaxs/kompaniyani ayblash yo'q. Shubha bo'lsa — yozma.

## Joylash (Metricool)
1. Avval getScheduledPosts (blogId 7648337, bugun) bilan tekshir: o'sha soatda post allaqachon bo'lsa, o'sha slotni o'tkazib yubor.
2. Videolarni commit qil (oxiriga "Co-Authored-By: Claude <noreply@anthropic.com>"), holat fayllarini yangila, `git -c push.negotiate=true push origin HEAD`.
3. createScheduledPost: blogId "7648337", publicationDate {dateTime, timezone:"Asia/Samarkand"}, media ["https://raw.githubusercontent.com/sardor1994ergashev2001-cpu/cyber-reels/main/videos/FAYL.mp4"], providers [{"network":"instagram"}], instagramData {"type":"REEL","showReelOnFeed":true,"isAiGenerated":false}, autoPublish true, draft false. Slot vaqti o'tib ketgan bo'lsa — eng yaqin keyingi bo'sh soat.
4. Caption: kuchli birinchi qator + emoji, 2-3 jumla, ✅ bilan 3 punkt, obunaga chaqiruv, 8-10 hashtag (#ogohbol #uzbekistan + rukn hashtaglari).
5. Oxirida getScheduledPosts bilan tasdiqla.
