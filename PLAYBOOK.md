# @press.sardor.uz — kunlik reels yo'riqnomasi (2-versiya, yangi uslub)

Maqsad: xalqqa foydali, aniq, PROFESSIONAL ko'rinishdagi qisqa videolar. Til: o'zbek (lotin), o' va g' uchun oddiy apostrof ('). Auditoriya: oddiy O'zbekiston fuqarolari. Egasi (Sardor) ko'rsatmasi: undan hech narsa so'ralmaydi, hammasi mustaqil bajariladi. Yoqmagan videoni o'zi Instagramdan o'chiradi.

Sardor ma'qullagan uslub namunalari (shu darajadan past sifat joylanmaydi):
- `videos/2026-12-05-1400-televizor.mp4` (manba: `engine/example-televizor.html`) — javonli uslub
- `videos/2026-12-05-1800-sms-kod-v2.mp4` (manba: `engine/scenes/2026-12-05-1800-sms-kod.js`) — javonli uslub, lib.js bilan
ESKI `tools/reel.py` (matnli kartochkalar) ISHLATILMAYDI — Sardorga yoqmagan.

## !!! ASOSIY QOIDA (Sardor, 2026-12-07): HAMMA VIDEO FAQAT 3D !!!
"2D dan voz kechamiz, 3D ga o'tamiz. Qanaqa video yasasang ham 3D qil." Miya deganda haqiqiy miya, suyak deganda haqiqiy suyak — har sahnada mavzudagi buyumning o'zi 3D bo'lsin. Javonli (shelf) uslub va chizma ikonlar (`icon`) ENDI ISHLATILMAYDI. Pastda bunga zid yozuv bo'lsa, shu bo'lim ustun.

**Namunalar:** `engine/fakt/specs/2026-12-07-2000-parol-3d.json` (hamma rukn uchun), `videos/2026-12-07-1700-inson-tanasi-3d.mp4` (anatomiya, Sardor "Zo'r chiqipti" degan).

**Qanday yasaladi (barcha ruknlar):**
1. Spec: `engine/fakt/specs/YYYY-MM-DD-HHMM-nom-3d.json`: fakt uslubidagi tuzilish, `rubric` = rukn nomi, 3–5 scene (qadamlar), har scene va hook da `"model3d": "MODEL"`, scene da `"dur": 6.5`. `icon` yozilmaydi.
2. Model: `engine/3d/models/MODEL.js` — `export default({T,G,P})=>{ buyumlarni G ga qo'sh; return t=>{ harakat } }`. Tayyor buyumlar `engine/3d/parts.js`: padlock, key, shield, phone(draw), card, laptop(draw), router, safe, label, text, box, cyl, mat, ease. Yo'q buyumni Three.js da batafsil (metall, shisha, yumaloq qirra, jonli harakat) yasab parts.js ga qo'sh. Animatsiya 6 soniyada (t%6). Ko'rinadigan joy: x ±2.0, y -1.2..1.2; matnga tegmasligi uchun asosiy narsa y > -0.9 da.
3. Tekshirish: `python3 engine/3d/render.py MODEL1,MODEL2 6 --test` → `/tmp/fakt3d/MODEL/*.png` ni Read bilan ko'r: taniladimi, kesilmaganmi. Xunuk bo'lsa tuzat.
4. Render: `python3 engine/fakt/fakt.py SPEC videos/NOM.mp4 --cover covers/NOM.jpg` (3D kadrlarni o'zi chiqaradi; model o'zgarsa avval /tmp/fakt3d/MODEL ni o'chir). So'ng ffmpeg bilan 5–6 kadr va muqovani Read bilan tekshir.
5. RANG (Sardor talabi, majburiy): "Bir xillikdan kech, hamma rolik foni har xil rangda bo'ladi". Spec ga `"theme": "NOM"` yoz: kok, yashil, binafsha, toq-sariq, feruza, pushti, qora-oltin, qizil, kulrang, jigarrang, osmon, krem, yalpiz (fakt.py dagi THEMES; yangisini qo'shish mumkin). `series/ranglar.md` dagi oxirgi 7 rolikda ishlatilgan rang takrorlanmaydi; joylagach ro'yxatga qo'sh. Sahnalarga bg/fg/ac yozilmaydi. Model rangi fonga qo'shilib ketmasin.
6. Anatomiya (odam tanasi): `engine/fakt/anatomiya/README.md`, manbasi caption da ko'rsatiladi. Boshqa tayyor modeldan faqat litsenziyasi ruxsat bersa foydalan. Brend logotipi va film/multfilm qahramonlari chizilmaydi.

## !!! OVOZ (Sardor, 2026-12-07): OVOZSIZ ROLIK JOYLANMAYDI !!!
Hamma ruknda diktor ovozi bo'lishi shart. O'zing yasay olsang (ElevenLabs, Farruh) — yasa. Yuklab bo'lmasa yoki kredit yetmasa — joylama: matnni Sardorga oldindan (bir kun avval kechqurun) yubor, u ovozni yasab chatga tashlaydi, shundan keyin render qilib joyla. Matn qisqa: bir rolikka ≤ 350 belgi. Bulutdagi seansdan ElevenLabs/HeyGen fayllarini yuklab bo'lmaydi (tarmoq ruxsati yo'q) — shuning uchun Sardor tayyor mp3 ni repoga `audio/SPECNOMI.mp3` qilib yuklaydi (masalan `audio/2026-12-09-1400-sensorli-ekran-3d.mp3`); har seans boshida `audio/` ni tekshir, fayl bo'lsa `--voice audio/...mp3` bilan render qilib joyla. Boshqa joydagi "ovozsiz davom et" degan ko'rsatmalar BEKOR.

## Kunlik jadval (Asia/Samarkand)
| Vaqt | Rukn | Uslub | Holat fayli |
|---|---|---|---|
| 09:00 | Ijtimoiy tarmoqlar | 3D | series/social.md |
| 10:00 | Kiberxavfsizlik | 3D | series/cyber.md |
| 11:00 | Texnika qanday ishlaydi | 3D | series/tech.md |
| 12:00 | Ijtimoiy tarmoqlar | 3D | series/social.md |
| 14:00 | Texnika qanday ishlaydi | 3D | series/tech.md |
| 17:00 | Qiziqarli ma'lumotlar | 3D | series/fun.md |
| 18:00 | Kiberxavfsizlik | 3D | series/cyber.md |

## Rukn mazmuni
**Ijtimoiy tarmoqlar** — ketma-ket kurs. Avval ro'yxatdan o'tish (har biriga alohida video): Telegram, Instagram, WhatsApp, Facebook, TikTok, YouTube (Google akkaunt), Gmail, Threads, X, LinkedIn, Imo, OneID/my.gov.uz. Keyin to'g'ri foydalanish: profil, maxfiylik, 2 bosqichli tasdiqlash, kanal/guruh, story/reels, akkauntni tiklash, xotira tozalash, odob va h.k. series/social.md dagi "Keyingi" dan davom et. Tugma nomlarini umumiy ber ("Sozlamalar → Maxfiylik").
**Kiberxavfsizlik** — fishing havola, Telegram/WhatsApp o'g'irlash, karta firibgarligi, OLX, soxta yutuq, parol/2FA, ochiq Wi-Fi, deepfake qo'ng'iroq, soxta ish, APK, bolalar xavfsizligi, telefon yo'qolsa, SIM-swap, QR-kod va h.k. series/cyber.md dagilarni takrorlama.
**Texnika qanday ishlaydi** — muzlatgich, konditsioner, mikroto'lqinli pech, kir yuvish mashinasi, smartfon, kompyuter, Wi-Fi router, printer, powerbank, sensorli ekran, GPS, Bluetooth, SSD, kamera, changyutgich, elektr hisoblagich, quyosh paneli va h.k. 3 qadamda ishlash prinsipi + 1 foydali maslahat. series/tech.md dagilarni takrorlama.
**Modda/qonun videolari** — Sardor qarori bilan CHIQARILMAYDI.
**Qiziqarli ma'lumotlar** (2026-12-06 dan, Sardor so'rovi bilan) — "Sen qaysi avlodsan?" roligi kabi: tomoshabinni o'zini topishga yoki hayratlanishga undaydigan, 5 bandli ro'yxat/taqqoslash. Mavzu yo'nalishi har xil bo'lishi mumkin: inson tanasi, psixologiya va odatlar, tarix, kosmos, tabiat va hayvonlar, til va so'zlar, pul va iqtisod tarixi, dunyo rekordlari, ixtirolar, sog'lom turmush. series/fun.md dagilarni takrorlama. Burj/goroskop, folbinlik kabi ilmiy bo'lmagan narsalar yo'q. Har bir fakt WebSearch bilan ishonchli manbadan tekshirilsin; manbalarni series/fun.md ga qisqa yoz.

## Fakt uslubi — qanday yasaladi (faqat "Qiziqarli ma'lumotlar" rukni uchun)
Namuna: `videos/2026-12-06-1900-avlodlar-ovozli.mp4` (Sardor "Zo'r" degan). Dvigatel: `engine/fakt/fakt.py`, spec namunasi: `engine/fakt/namuna-avlodlar.json`.
- Spec: `engine/fakt/specs/YYYY-MM-DD-HHMM-nom.json` — hook (line1/line2 ≤ 12 belgi, pill, ticker), 5 ta scene (big ≤ 12 belgi: raqam/yil/miqdor; name ≤ 14 belgi; desc 2 qator, har biri ≤ 28; 3 ta chip ≤ 16; icon: house, tv, laptop, phone, tablet, heart, brain, globe, clock, bulb, star), outro (question, cta, rows ixtiyoriy), har bo'lakda `say` (diktor matni, 1–2 jumla), `seed` (0–3, musiqa varianti).
- Oldindan ko'rish: `python3 engine/fakt/fakt.py SPEC videos/NOM.mp4 --preview` → `videos/NOM.mp4_0..3.png` ni Read bilan tekshir, keyin o'chir.
- Ovoz (Farruh, ElevenLabs): barcha `say` larni tartib bilan, orasiga "..." qo'yib bitta matn qil → creative_generate_speech(model_id "eleven_v4", voice_id "9TwIsobDB8LwfbmaVTlt", generations_count 1) → creative_get_flow_run_status bilan tugashini kut → `media[0].url` ni `curl -sf -o /tmp/ovoz.mp3` bilan yukla. Yuklab bo'lmasa (elevenlabsusercontent.com ruxsat etilmagan) — JOYLAMA, yuqoridagi OVOZ qoidasiga amal qil.
- Render: `python3 engine/fakt/fakt.py SPEC videos/NOM.mp4 [--voice /tmp/ovoz.mp3] --cover covers/NOM.jpg` (~40 s). Muqovani Read bilan tekshir.
- Joylash qoidalari boshqa ruknlar bilan bir xil (pastdagi "Joylash" bo'limi).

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
- MUQOVA (MAJBURIY — Sardor talabi, ko'k bo'sh muqova taqiqlanadi): `python3 engine/make.py shelf engine/scenes/NOM.js videos/NOM.mp4 --cover` → `covers/NOM.jpg` (3.0-soniyadagi kadr). Read bilan tekshir: sarlavha yorliqlari VA asosiy buyum to'liq ko'rinsin, hammasi ekranning o'rta 1080×1440 qismida (y 240–1680) bo'lsin — profil setkasida faqat shu qism ko'rinadi. 3.0 s da tayyor bo'lmasa, sahna fayliga `window.COVER_T = <soniya>;` qo'sh.
- Muhit: Playwright + /usr/bin/google-chrome kerak. `python3 -c "import playwright"` xato bersa: `pip install --break-system-packages playwright`.

## Faktlar
Faqat aniq ma'lumot. Telefon raqami, narx, statistika, qonun moddasi — faqat rasmiy manbadan tekshirilgan bo'lsa. Misol raqamlar "misol" deb belgilansin. Siyosat, aniq shaxs/kompaniyani ayblash yo'q.

## Joylash (Metricool)
1. getScheduledPosts (blogId 7648337, bugun): o'sha soatda draft=false post bo'lsa — slotni o'tkazib yubor (draft=true postlar hisobga olinmaydi).
2. Videolar, muqovalar (covers/), sahna fayllari va series/ yangilanishini commit qil (oxiriga "Co-Authored-By: Claude <noreply@anthropic.com>"), `git pull --rebase`, `git -c push.negotiate=true push origin HEAD`.
3. createScheduledPost: blogId "7648337", publicationDate {dateTime, timezone:"Asia/Samarkand"}, media ["https://raw.githubusercontent.com/sardor1994ergashev2001-cpu/cyber-reels/main/videos/FAYL.mp4"], providers [{"network":"instagram"}], videoThumbnailUrl "https://raw.githubusercontent.com/sardor1994ergashev2001-cpu/cyber-reels/main/covers/FAYL.jpg" (push qilingandan KEYIN, URL ochilishini tekshir), instagramData {"type":"REEL","showReelOnFeed":true,"isAiGenerated":false}, autoPublish true, draft false. Muqovasiz post joylanmaydi. Slot vaqti o'tgan bo'lsa — eng yaqin keyingi bo'sh vaqt.
4. Caption: kuchli birinchi qator + emoji, 2-3 jumla, ✅ bilan 3 punkt, obunaga chaqiruv, 8-10 hashtag (#ogohbol #uzbekistan + rukn hashtaglari).
5. Oxirida getScheduledPosts bilan tasdiqla.
