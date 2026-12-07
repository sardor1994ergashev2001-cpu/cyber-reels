// Kiberxavfsizlik: messenjerda kelgan .APK fayl — virus
const RED = '#c62a35';
function apkFile(g, x, y, w, name, size) { // chat file bubble
  const b = el('g', {}, g);
  el('rect', { x, y, width: w, height: 96, rx: 20, fill: '#ffffff', filter: 'url(#sh)' }, b);
  el('rect', { x: x + 14, y: y + 16, width: 52, height: 64, rx: 8, fill: '#3ddc84' }, b);
  el('path', { d: `M${x + 50} ${y + 16} L${x + 66} ${y + 32} L${x + 50} ${y + 32} Z`, fill: '#1f8f52' }, b);
  txt(b, x + 40, y + 62, 'APK', 'head', 18, '#fff');
  txt(b, x + 78, y + 44, name, 'body', 20, '#1b1b1b', 'start');
  txt(b, x + 78, y + 72, size, 'body', 16, '#8a94a6', 'start');
  return b;
}
function bug(g, s = 1) { // cartoon virus bug, drawn around 0,0
  const p = el('g', {}, g);
  for (let i = -1; i <= 1; i++) { el('path', { d: `M-30 ${i * 22} L-62 ${i * 30 - 8}`, stroke: '#2a1f05', 'stroke-width': 8, 'stroke-linecap': 'round' }, p); el('path', { d: `M30 ${i * 22} L62 ${i * 30 - 8}`, stroke: '#2a1f05', 'stroke-width': 8, 'stroke-linecap': 'round' }, p); }
  el('ellipse', { cx: 0, cy: 6, rx: 38, ry: 50, fill: '#ff3b4e', filter: 'url(#sh)' }, p);
  el('line', { x1: 0, y1: -30, x2: 0, y2: 54, stroke: '#9c1a26', 'stroke-width': 5 }, p);
  el('circle', { cx: 0, cy: -48, r: 24, fill: '#2a1f05' }, p);
  el('circle', { cx: -9, cy: -52, r: 7, fill: '#fff' }, p); el('circle', { cx: 9, cy: -52, r: 7, fill: '#fff' }, p);
  el('path', { d: 'M-10 -70 L-22 -94 M10 -70 L22 -94', stroke: '#2a1f05', 'stroke-width': 6, 'stroke-linecap': 'round' }, p);
  p.setAttribute('data-s', s); return p;
}

// ===== Scene 1 (cam -140): title + phone with apk message =====
let g = group(0.2, 'pop', 540, 300); tag(g, 540, 300, 'kiberxavfsizlik', '.APK FAYLNI', -2, 640, 100);
g = group(0.7, 'pop', 540, 500); tag(g, 540, 500, '', 'OCHMANG!', 2, 420, 72, RED);
g = group(1.1, 'drop', 540, 1000);
shelf(g, 220, 1420, 640);
const p1 = phone(g, 390, 800, 300, 600);
el('rect', { x: p1.x, y: p1.y, width: p1.w, height: p1.h, fill: '#dfe7ef' }, p1.screen);
el('rect', { x: p1.x, y: p1.y, width: p1.w, height: 86, fill: '#3b78b5' }, p1.screen);
el('circle', { cx: 450, cy: 874, r: 22, fill: '#cfe0f2' }, p1.screen);
txt(p1.screen, 482, 872, 'Noma\'lum', 'body', 20, '#fff', 'start'); txt(p1.screen, 482, 894, 'onlayn', 'body', 15, '#cfe0f2', 'start');
chatBubble(p1.screen, 418, 930, 230, 'Salom! Bu\nsizmisiz? 😮', false, 24);
const f1 = apkFile(p1.screen, 418, 1050, 244, 'Foto_2026', '2.1 MB · apk');
const ring1 = glowBlob(g, 540, 1100, 330, 380, '#ff5a6a');
g = group(2.0, 'pop', 830, 1010); const w1 = el('g', {}, g); warnSign(w1, 830, 1010, 0.6);
g = group(2.4, 'pop', 250, 1560); hangTag(g, 260, 1560, 'tanish?', -10);
HOOKS.push(t => {
  const buzz = t > 1.6 && t < 3.6; const sh = buzz ? Math.sin(t * 60) * 5 : 0;
  p1.g.setAttribute('transform', `rotate(${sh * 0.4} 540 1100) translate(${sh} 0)`);
  ring1.setAttribute('opacity', t > 1.6 ? 0.22 + 0.1 * Math.sin(t * 7) : 0);
  w1.setAttribute('transform', `translate(0 ${Math.sin(t * 4) * 10})`);
  f1.setAttribute('opacity', 0.75 + 0.25 * Math.sin(t * 6));
});

// ===== Scene 2 (cam 1720): 1-qadam file arrives, "open it" =====
g = group(5.0, 'pop', 540, 1960); tag(g, 540, 1960, '1-qadam', 'FAYL VA "OCHING" XABARI', -2, 760, 56);
g = group(5.4, 'drop', 540, 2550);
shelf(g, 220, 2870, 640);
const p2 = phone(g, 390, 2250, 300, 600);
el('rect', { x: p2.x, y: p2.y, width: p2.w, height: p2.h, fill: '#dfe7ef' }, p2.screen);
el('rect', { x: p2.x, y: p2.y, width: p2.w, height: 86, fill: '#3b78b5' }, p2.screen);
txt(p2.screen, 540, 2322, 'Noma\'lum', 'body', 22, '#fff');
const m1 = chatBubble(p2.screen, 418, 2370, 236, 'To\'yda olingan\nrasmlar 📷', false, 23); anim(m1, 5.9, 'slideL');
const m2 = apkFile(p2.screen, 418, 2480, 244, 'Rasmlar', '3.4 MB · apk'); anim(m2, 6.5, 'slideL');
const m3 = chatBubble(p2.screen, 418, 2600, 236, 'Tezroq oching,\nzo\'r chiqqan!', false, 23); anim(m3, 7.1, 'slideL');
const tap = el('circle', { cx: 540, cy: 2528, r: 30, fill: 'none', stroke: '#ff3b4e', 'stroke-width': 6, opacity: 0 }, p2.screen);
g = group(7.8, 'pop', 865, 2420); hangTag(g, 865, 2420, 'misol', 8);
g = group(8.2, 'pop', 540, 3110); tag(g, 540, 3110, 'rasm emas —', 'BU DASTUR!', 2, 480, 62, RED);
HOOKS.push(t => { const r = ((t - 7.5) % 0.9) / 0.9; tap.setAttribute('r', 30 + r * 50); tap.setAttribute('opacity', t > 7.5 && t < 9.6 ? 1 - r : 0); });

// ===== Scene 3 (cam 3500): 2-qadam installs, reads SMS =====
g = group(10.2, 'pop', 540, 3740); tag(g, 540, 3740, '2-qadam', 'O\'RNATSANGIZ — VIRUS', 2, 680, 60, RED);
g = group(10.6, 'drop', 540, 4300);
shelf(g, 220, 4620, 640);
const p3 = phone(g, 390, 4000, 300, 600);
el('rect', { x: p3.x, y: p3.y, width: p3.w, height: p3.h, fill: '#ffffff' }, p3.screen);
txt(p3.screen, 540, 4110, 'Ruxsat berilsinmi?', 'head', 28, '#1b1b1b');
const perms = ['SMS xabarlar', 'Kontaktlar', 'Bildirishnomalar'];
const pchk = perms.map((s, i) => { const y = 4150 + i * 62; el('rect', { x: 422, y, width: 236, height: 50, rx: 10, fill: '#f4f6fa' }, p3.screen); txt(p3.screen, 436, y + 32, s, 'body', 18, '#1b1b1b', 'start'); return el('circle', { cx: 634, cy: y + 25, r: 12, fill: '#c9d2e0' }, p3.screen); });
el('rect', { x: 425, y: 4350, width: 230, height: 50, rx: 12, fill: '#2ecc71' }, p3.screen); txt(p3.screen, 540, 4383, 'Ruxsat berish', 'body', 20, '#fff');
const smsL = []; for (let i = 0; i < 3; i++) { smsL.push(chatBubble(p3.screen, 418, 4430 + i * 52, 236, 'SMS kod: ' + ['4827', '9031', '5562'][i], false, 18)); }
const bugG = el('g', {}, g); bug(bugG); anim(bugG, 12.6, 'fade');
const env = []; for (let i = 0; i < 4; i++) { const e = el('g', {}, g); el('rect', { x: -34, y: -22, width: 68, height: 44, rx: 6, fill: '#f4efe3', filter: 'url(#sh)' }, e); el('path', { d: 'M-34 -22 L0 6 L34 -22', stroke: '#b9ad94', 'stroke-width': 4, fill: 'none' }, e); env.push(e); }
g = group(13.4, 'pop', 540, 4800); tag(g, 540, 4800, 'firibgarga ketadi', 'SMS KODLARINGIZ', -2, 620, 56);
HOOKS.push(t => {
  pchk.forEach((c, i) => c.setAttribute('fill', t > 11.3 + i * 0.3 ? '#2ecc71' : '#c9d2e0'));
  smsL.forEach((b, i) => b.setAttribute('opacity', t > 12.4 + i * 0.25 ? 1 : 0));
  const bt = t - 12.6; bugG.setAttribute('transform', `translate(${255 + Math.sin(bt * 3) * 35} ${4380 - Math.max(0, bt) * 40}) rotate(${Math.cos(bt * 3) * 25}) scale(0.8)`);
  env.forEach((e, i) => { const k = ((t - 13.0 - i * 0.35) % 1.4) / 1.4; const on = t > 13.0 + i * 0.35; e.setAttribute('transform', `translate(${600 + k * 340} ${4450 - k * 420}) rotate(${k * 30})`); e.setAttribute('opacity', on ? (k < .8 ? 1 : (1 - k) * 5) : 0); });
});

// ===== Scene 4 (cam 5280): 3-qadam money disappears =====
g = group(15.2, 'pop', 540, 5520); tag(g, 540, 5520, '3-qadam', 'KARTADAN PUL KETADI', -2, 660, 60, RED);
g = group(15.6, 'drop', 540, 6080);
shelf(g, 150, 6400, 780);
const card = bankCard(g, 200, 6140, 340);
const bills = cashStack(g, 640, 6400, 24, 230);
g = group(16.0, 'pop', 755, 5880); const bal = digitalMeter(g, 605, 5660, 'balans (misol)'); bal.value.setAttribute('font-size', 54);
g = group(16.2, 'pop', 370, 5960); const bug2 = el('g', {}, g); bug(bug2);
g = group(18.4, 'pop', 540, 6600); tag(g, 540, 6600, 'siz bilmagan holda', 'KOD BILAN O\'TKAZMA', 2, 640, 54);
HOOKS.push(t => {
  const k = ease((t - 16.6) / 1.8); const left = Math.round(24 * (1 - k));
  bills.forEach((b, i) => { const gone = i >= left; const fly = clamp((t - 16.6 - (23 - i) * 0.07) / 0.4); b.setAttribute('opacity', gone ? 1 - fly : 1); b.setAttribute('transform', gone ? `translate(${fly * 260} ${-fly * 200}) rotate(${fly * 25} 755 ${6400 - i * 16})` : '') });
  bal.value.textContent = (Math.round(3000000 * (1 - k) / 1000) * 1000).toLocaleString('ru-RU');
  bug2.setAttribute('transform', `translate(${370 + Math.sin(t * 5) * 8} ${5960 - Math.abs(Math.sin(t * 6)) * 12}) rotate(${Math.sin(t * 5) * 8}) scale(0.7)`);
  card.setAttribute('transform', t > 16.6 && t < 18.4 ? `translate(${Math.sin(t * 50) * 3} 0)` : '');
});

// ===== Scene 5 (cam 7060): rules + CTA =====
g = group(20.4, 'pop', 540, 7290); tag(g, 540, 7290, 'eslab qoling', '3 QOIDA', -2, 380, 80);
g = group(20.9, 'pop', 540, 7600); const shG = glowBlob(g, 540, 7600, 170, 170, '#3ddc84'); shieldIcon(g, 540, 7600, 1.0);
g = group(21.8, 'slideL', 420, 7880); tag(g, 470, 7880, '1', '.APK FAYLNI OCHMANG', -2, 680, 52);
g = group(23.0, 'slideR', 620, 8100); tag(g, 600, 8100, 'ilovalar faqat', 'PLAY MARKETDAN', 2, 560, 56);
g = group(24.2, 'slideL', 420, 8330); tag(g, 470, 8330, '3', 'OCHGAN BO\'LSANGIZ — BANKKA QO\'NG\'IROQ', -1, 860, 42);
g = group(25.6, 'pop', 540, 8560); tag(g, 540, 8560, 'yaqinlaringizga yuboring', '@press.sardor.uz', 0, 620, 52, RED);
HOOKS.push(t => shG.setAttribute('opacity', t > 21.1 ? 0.3 + 0.1 * Math.sin(t * 4) : 0));
CAM = [[0, -140], [4.4, -140], [5.2, 1720], [9.6, 1720], [10.4, 3500], [14.6, 3500], [15.4, 5280], [19.8, 5280], [20.6, 7060], [30, 7060]];
start(29.5);
