# @press.sardor.uz — kunlik reels yo'riqnomasi (2-versiya, yangi uslub)

Maqsad: xalqqa foydali, aniq, PROFESSIONAL ko'rinishdagi qisqa videolar. Til: o'zbek (lotin), o' va g' uchun oddiy apostrof ('). Auditoriya: oddiy O'zbekiston fuqarolari. Egasi (Sardor) ko'rsatmasi: undan hech narsa so'ralmaydi, hammasi mustaqil bajariladi. Yoqmagan videoni o'zi Instagramdan o'chiradi.

Sardor ma'qullagan uslub namunalari (shu darajadan past sifat joylanmaydi):
- `videos/2026-12-05-1400-televizor.mp4` (manba: `engine/example-televizor.html`) — javonli uslub
- `videos/2026-12-05-1800-sms-kod-v2.mp4` (manba: `engine/scenes/2026-12-05-1800-sms-kod.js`) — javonli uslub, lib.js bilan
- `videos/2026-12-05-1500-mjtk-1-modda.mp4` — modda (kinematik) uslubi
ESKI `tools/reel.py` (matnli kartochkalar) ISHLATILMAYDI — Sardorga yoqmagan.

## Kunlik jadval (Asia/Samarkand)
| Vaqt | Rukn | Uslub | Holat fayli |
|---|---|---|---|
| 09:00 | Ijtimoiy tarmoqlar | javon | series/social.md |
| 10:00 | Kiberxavfsizlik | javon | series/cyber.md |
| 11:00 | Texnika qanday ishlaydi | javon | series/tech.md |
| 12:00 | Ijtimoiy tarmoqlar | javon | series/social.md |
| 14:00 | Texnika qanday ishlaydi | javon | series/tech.md |
| 15:00 | MJtK moddasi | modda | series/law.md |
| 18:00 | Kiberxavfsizlik | javon | series/cyber.md |

## Rukn mazmuni
**Ijtimoiy tarmoqlar** — ketma-ket kurs. Avval ro'yxatdan o'tish (har biriga alohida video): Telegram, Instagram, WhatsApp, Facebook, TikTok, YouTube (Google akkaunt), Gmail, Threads, X, LinkedIn, Imo, OneID/my.gov.uz. Keyin to'g'ri foydalanish: profil, maxfiylik, 2 bosqichli tasdiqlash, kanal/guruh, story/reels, akkauntni tiklash, xotira tozalash, odob va h.k. series/social.md dagi "Keyingi" dan davom et. Tugma nomlarini umumiy ber ("Sozlamalar → Maxfiylik").
**Kiberxavfsizlik** — fishing havola, Telegram/WhatsApp o'g'irlash, karta firibgarligi, OLX, soxta yutuq, parol/2FA, ochiq Wi-Fi, deepfake qo'ng'iroq, soxta ish, APK, bolalar xavfsizligi, telefon yo'qolsa, SIM-swap, QR-kod va h.k. series/cyber.md dagilarni takrorlama.
**Texnika qanday ishlaydi** — muzlatgich, konditsioner, mikroto'lqinli pech, kir yuvish mashinasi, smartfon, kompyuter, Wi-Fi router, printer, powerbank, sensorli ekran, GPS, Bluetooth, SSD, kamera, changyutgich, elektr hisoblagich, quyosh paneli va h.k. 3 qadamda ishlash prinsipi + 1 foydali maslahat. series/tech.md dagilarni takrorlama.
**MJtK moddasi** — O'zbekiston Respublikasining Ma'muriy javobgarlik to'g'risidagi kodeksi, lotincha: https://lex.uz/acts/-97664 . series/law.md dagi "Keyingi modda" raqami. Matnni WebFetch bilan ol (sahifa katta — kerak bo'lsa offset bilan o'qi; kirillcha bo'lsa lotinga to'g'ri o'gir). Aynan matn olinsa "MODDA MATNI" sifatida ber; olinmagan qismni "QISQACHA MAZMUNI" deb ANIQ qisqartma qil. Hech qachon jarima miqdori, BHM soni yoki band raqamini o'ylab topma. Modda o'z kuchini yo'qotgan bo'lsa — keyingisiga o't. Joylagach raqamni oshir.

## Javonli uslub — qanday yasaladi
Kutubxona: `engine/lib.js`. Sahna fayli: `engine/scenes/YYYY-MM-DD-HHMM-nom.js`. Avval `engine/scenes/2026-12-05-1800-sms-kod.js` ni to'liq o'qib, tuzilishini namuna qil.
- API: `group(t0,'pop'|'drop'|'slideL'|'slideR'|'fade',cx,cy)` → animatsiyali guruh (ovoz effekti o'zi qo'shiladi); `shelf(g,x,y,w)`; `tag(g,x,y,kichik,KATTA,rot,w,size,rang)`; `hangTag`; `phone(g,x,y)` → {g,screen,x,y,w,h}; `chatBubble`; `padlock`; `shieldIcon`; `warnSign`; `cashStack`; `bankCard`; `digitalMeter` → {g,value}; `cable(d,t0)`; `bigX`; `glowBlob`; `el/txt` (istalgan SVG). `HOOKS.push(t=>{...})` — har kadrda harakat (miltillash, sanash, tebranish). `CAM=[[t,y],...]` — kamera; oxirida `start(davomiylik)`.
- MUHIM: o'z `transform`iga ega element (padlock, shieldIcon, warnSign) ni to'g'ridan-to'g'ri `anim()` qilma — avval `g=group(...)` yarat, keyin ichiga chiz.
- Tuzilish: 4–5 sahna, 24–30 soniya. Har sahna dunyoda ~1700px pastda; kamera har sahnaga 0.8–0.9 s da siljiydi, kontent ekran markazida (ekran 1080×1920). 1-sahna: sarlavha yorliqlari (kichik: rukn nomi, katta: mavzu) + asosiy buyum javonda. Keyin "1-qadam/2-qadam/3-qadam" yorliqlari + har qadamga mos CHIZILGAN buyum va harakat. Oxirida maslahat/qoida yorliqlari va `@press.sardor.uz`.
- Har sahnada kamida bitta jonli harakat (HOOKS) bo'lsin — faqat yorliq chiqishi yetarli emas. Kerakli buyumni (muzlatgich, router, kompressor…) `el()` bilan SVG da o'zing chiz: tekis, chiroyli, soyali (filter url(#sh)).
- Yorliq matni qisqa: katta qator ≤ 24 belgi, kichik ≤ 30.

## Render va tekshiruv (bir buyruq)
- Oldindan ko'rish: `python3 engine/make.py shelf engine/scenes/NOM.js videos/NOM.mp4 --frames 3,8,13,19,24` → `videos/NOM.mp4_<t>.jpg`. Har kadrni Read bilan ko'r: hamma narsa ko'rinadimi, kesilmaganmi, ustma-ust tushmaganmi, bo'sh joy ko'p emasmi, imlo to'g'rimi. Muammo bo'lsa tuzat va qayta tekshir. Keyin jpg larni o'chir.
- To'liq: `python3 engine/make.py shelf engine/scenes/NOM.js videos/NOM.mp4` (~1 daqiqa).
- Modda: JSON yoz (maydonlar: code_title, cover, num, name, lines[{label,text}], cta_a, cta_b — namuna: engine/law-example-1-modda.json) va `python3 engine/make.py law law.json videos/YYYY-MM-DD-1500-mjtk-N-modda.mp4`. Avval `--frames 3,8,14,20` bilan tekshir. lines matni jami ~700 belgidan oshmasin (uzun moddada asosiy qismlar, to'liq matn caption'da).
- Muhit: Playwright + /usr/bin/google-chrome kerak. `python3 -c "import playwright"` xato bersa: `pip install --break-system-packages playwright`.

## Faktlar
Faqat aniq ma'lumot. Telefon raqami, narx, statistika, qonun moddasi — faqat rasmiy manbadan tekshirilgan bo'lsa. Misol raqamlar "misol" deb belgilansin. Siyosat, aniq shaxs/kompaniyani ayblash yo'q.

## Joylash (Metricool)
1. getScheduledPosts (blogId 7648337, bugun): o'sha soatda draft=false post bo'lsa — slotni o'tkazib yubor (draft=true postlar hisobga olinmaydi).
2. Videolar, sahna fayllari va series/ yangilanishini commit qil (oxiriga "Co-Authored-By: Claude <noreply@anthropic.com>"), `git pull --rebase`, `git -c push.negotiate=true push origin HEAD`.
3. createScheduledPost: blogId "7648337", publicationDate {dateTime, timezone:"Asia/Samarkand"}, media ["https://raw.githubusercontent.com/sardor1994ergashev2001-cpu/cyber-reels/main/videos/FAYL.mp4"], providers [{"network":"instagram"}], instagramData {"type":"REEL","showReelOnFeed":true,"isAiGenerated":false}, autoPublish true, draft false. Slot vaqti o'tgan bo'lsa — eng yaqin keyingi bo'sh vaqt.
4. Caption: kuchli birinchi qator + emoji, 2-3 jumla, ✅ bilan 3 punkt, obunaga chaqiruv, 8-10 hashtag (#ogohbol #uzbekistan + rukn hashtaglari). Modda caption'ida: modda nomi, matn/qisqacha mazmun, "Manba: lex.uz", "Har kuni 15:00 da navbatdagi modda".
5. Oxirida getScheduledPosts bilan tasdiqla.
