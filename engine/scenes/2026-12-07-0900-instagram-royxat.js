// Ijtimoiy tarmoqlar, 3-dars: Instagramda ro'yxatdan o'tish
function grad(id, c1, c2, c3) {
  const lg = el('linearGradient', { id, x1: 0, y1: 1, x2: 1, y2: 0 }, DEFS);
  el('stop', { offset: 0, 'stop-color': c1 }, lg); el('stop', { offset: .5, 'stop-color': c2 }, lg); el('stop', { offset: 1, 'stop-color': c3 }, lg);
}
grad('igg', '#f9a03f', '#e1306c', '#7b3fe4');
// generic camera badge (not a brand logo): gradient rounded square with a simple camera
function camBadge(g, cx, cy, s) {
  const p = el('g', { transform: `translate(${cx} ${cy}) scale(${s})` }, g);
  el('rect', { x: -100, y: -100, width: 200, height: 200, rx: 48, fill: 'url(#igg)', filter: 'url(#sh)' }, p);
  el('path', { d: 'M-66 -30 Q-66 -44 -52 -44 L-30 -44 L-18 -62 L18 -62 L30 -44 L52 -44 Q66 -44 66 -30 L66 48 Q66 62 52 62 L-52 62 Q-66 62 -66 48 Z', fill: '#fff' }, p);
  el('circle', { cx: 0, cy: 8, r: 34, fill: '#e1306c' }, p); el('circle', { cx: 0, cy: 8, r: 18, fill: '#fff', opacity: .5 }, p);
  return p;
}
const IG = '#e1306c';

// ===== Scene 1 (cam -140): title + phone =====
let g = group(0.2, 'pop', 540, 300); tag(g, 540, 300, 'ijtimoiy tarmoqlar · 3-dars', 'INSTAGRAM', -2, 720, 100);
g = group(0.7, 'pop', 540, 500); tag(g, 540, 500, '', 'RO\'YXATDAN O\'TISH', 2, 640, 66, IG);
g = group(1.1, 'drop', 540, 1000);
shelf(g, 220, 1420, 640);
const p1 = phone(g, 390, 800, 300, 600);
el('rect', { x: p1.x, y: p1.y, width: p1.w, height: p1.h, fill: '#ffffff' }, p1.screen);
const logo1 = camBadge(p1.screen, 540, 1010, 0.8);
txt(p1.screen, 540, 1160, 'Instagram', 'head', 46, '#1b1b1b');
txt(p1.screen, 540, 1200, 'rasm va video tarmog\'i', 'body', 18, '#8a94a6');
el('rect', { x: 425, y: 1260, width: 230, height: 58, rx: 14, fill: '#3d7bfd' }, p1.screen);
txt(p1.screen, 540, 1297, 'Yangi akkaunt', 'body', 22, '#fff');
txt(p1.screen, 540, 1350, 'Kirish', 'body', 20, '#3d7bfd');
const glow1 = glowBlob(g, 540, 1100, 320, 360, IG);
// floating hearts
g = group(1.6, 'fade', 540, 700);
const hearts = []; for (let i = 0; i < 6; i++) hearts.push(el('path', { d: 'M0 10 C-30 -14 -14 -38 0 -22 C14 -38 30 -14 0 10 Z', fill: i % 2 ? '#ff5a8a' : '#ffb3c8', filter: 'url(#sh)' }, g));
g = group(2.4, 'pop', 250, 1560); hangTag(g, 260, 1560, 'bepul', -10);
HOOKS.push(t => {
  logo1.setAttribute('transform', `translate(540 1010) scale(${0.8 * (1 + 0.06 * Math.sin(t * 5))})`);
  glow1.setAttribute('opacity', t > 1.4 ? 0.25 + 0.1 * Math.sin(t * 4) : 0);
  hearts.forEach((h, i) => { const ph = ((t * 0.45 + i / 6) % 1); const x = i % 2 ? 860 + Math.sin(t * 2 + i) * 30 : 220 + Math.sin(t * 2 + i) * 30; const y = 1250 - ph * 620; h.setAttribute('transform', `translate(${x} ${y}) scale(${1.4 - ph * 0.5})`); h.setAttribute('opacity', ph < .15 ? ph / .15 : 1 - ph); });
});

// ===== Scene 2 (cam 1720): 1-qadam download + create =====
g = group(5.0, 'pop', 540, 1960); tag(g, 540, 1960, '1-qadam', 'ILOVANI YUKLANG', -2, 600, 62);
g = group(5.4, 'drop', 540, 2550);
shelf(g, 220, 2870, 640);
const p2 = phone(g, 390, 2250, 300, 600);
el('rect', { x: p2.x, y: p2.y, width: p2.w, height: p2.h, fill: '#f4f6fa' }, p2.screen);
el('rect', { x: p2.x, y: p2.y, width: p2.w, height: 90, fill: '#ffffff' }, p2.screen);
txt(p2.screen, 540, 2340, 'Play Market / App Store', 'body', 17, '#5b6475');
camBadge(p2.screen, 470, 2430, 0.23);
txt(p2.screen, 505, 2422, 'Instagram', 'head', 30, '#1b1b1b', 'start');
txt(p2.screen, 505, 2452, 'Instagram (Meta)', 'body', 15, '#2a8a4a', 'start');
const btnBg = el('rect', { x: 425, y: 2500, width: 230, height: 60, rx: 14, fill: '#1a8f4c' }, p2.screen);
const btnTxt = txt(p2.screen, 540, 2540, 'O\'rnatish', 'body', 24, '#fff');
el('rect', { x: 425, y: 2590, width: 230, height: 14, rx: 7, fill: '#dde3ec' }, p2.screen);
const bar = el('rect', { x: 425, y: 2590, width: 0, height: 14, rx: 7, fill: IG }, p2.screen);
const pct = txt(p2.screen, 540, 2640, '', 'body', 20, '#5b6475');
for (let i = 0; i < 3; i++) el('rect', { x: 430, y: 2680 + i * 50, width: 220, height: 32, rx: 8, fill: '#e6eaf1' }, p2.screen);
g = group(5.9, 'pop', 870, 2450);
const arr = el('g', {}, g);
el('circle', { cx: 870, cy: 2450, r: 95, fill: IG, filter: 'url(#sh)' }, arr);
el('path', { d: 'M870 2390 L870 2480 M832 2445 L870 2485 L908 2445 M825 2510 L915 2510', stroke: '#fff', 'stroke-width': 18, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, arr);
g = group(7.4, 'pop', 540, 3110); tag(g, 540, 3110, 'so\'ng bosing', '"YANGI AKKAUNT"', -2, 560, 56);
HOOKS.push(t => {
  arr.setAttribute('transform', `translate(0 ${t > 6 && t < 7.6 ? -Math.abs(Math.sin(t * 7)) * 30 : 0})`);
  const k = ease((t - 6.3) / 1.6);
  bar.setAttribute('width', 230 * k);
  pct.textContent = t > 6.3 ? Math.round(k * 100) + '%' : '';
  const done = t > 8.0;
  btnTxt.textContent = t < 6.3 ? 'O\'rnatish' : done ? 'Ochish' : 'Yuklanmoqda...';
  btnBg.setAttribute('fill', done ? IG : '#1a8f4c');
});

// ===== Scene 3 (cam 3500): 2-qadam number/email + code =====
g = group(10.2, 'pop', 540, 3740); tag(g, 540, 3740, '2-qadam', 'RAQAM YOKI EMAIL', 2, 620, 62);
g = group(10.6, 'drop', 540, 4300);
shelf(g, 220, 4620, 640);
const p3 = phone(g, 390, 4000, 300, 600);
el('rect', { x: p3.x, y: p3.y, width: p3.w, height: p3.h, fill: '#ffffff' }, p3.screen);
txt(p3.screen, 540, 4110, 'Telefon raqam', 'head', 30, '#1b1b1b');
txt(p3.screen, 540, 4145, 'yoki elektron pochta', 'body', 16, '#8a94a6');
el('rect', { x: 425, y: 4175, width: 230, height: 54, rx: 10, fill: 'none', stroke: IG, 'stroke-width': 3 }, p3.screen);
const num = txt(p3.screen, 440, 4211, '+998', 'body', 21, '#1b1b1b', 'start');
const cursor = el('rect', { x: 0, y: 4189, width: 3, height: 28, fill: IG }, p3.screen);
el('rect', { x: 425, y: 4250, width: 230, height: 50, rx: 12, fill: '#3d7bfd' }, p3.screen); txt(p3.screen, 540, 4283, 'Keyingi', 'body', 22, '#fff');
txt(p3.screen, 540, 4350, 'Tasdiqlash kodi', 'head', 26, '#1b1b1b');
const CODE = '381904'; const boxes = [], digits = [];
for (let i = 0; i < 6; i++) { const x = 420 + i * 40; boxes.push(el('rect', { x, y: 4375, width: 34, height: 52, rx: 7, fill: '#f4f6fa', stroke: '#c9d2e0', 'stroke-width': 3 }, p3.screen)); digits.push(txt(p3.screen, x + 17, 4412, '', 'head', 28, '#1b1b1b')); }
const smsB = chatBubble(p3.screen, 410, 4460, 260, 'Instagram kodi:\n381904', false, 22);
anim(smsB, 12.6, 'slideL');
g = group(11.2, 'pop', 865, 4150); hangTag(g, 865, 4150, 'misol', 8);
g = group(13.6, 'pop', 540, 4800); tag(g, 540, 4800, 'kod faqat sizga', 'HECH KIMGA AYTMANG', -2, 640, 54, '#c62a35');
const NUM = ' 90 123 45 67';
HOOKS.push(t => {
  const n = Math.round(clamp((t - 11.4) / 1.2) * NUM.length);
  num.textContent = '+998' + NUM.slice(0, n);
  let w = 0; try { w = num.getComputedTextLength() } catch (e) { }
  cursor.setAttribute('x', 442 + w); cursor.setAttribute('opacity', t < 12.8 && Math.floor(t * 3) % 2 ? 1 : 0.1);
  for (let i = 0; i < 6; i++) { const on = t > 13.0 + i * 0.15; digits[i].textContent = on ? CODE[i] : ''; boxes[i].setAttribute('stroke', on ? IG : '#c9d2e0'); }
});

// ===== Scene 4 (cam 5280): 3-qadam password, birthday, username =====
g = group(15.2, 'pop', 540, 5520); tag(g, 540, 5520, '3-qadam', 'PAROL VA ISM', -2, 560, 62);
g = group(15.6, 'drop', 540, 6080);
shelf(g, 220, 6400, 640);
const p4 = phone(g, 390, 5780, 300, 600);
el('rect', { x: p4.x, y: p4.y, width: p4.w, height: p4.h, fill: '#ffffff' }, p4.screen);
const rows = [['Parol', 5870], ['Tug\'ilgan sana', 5990], ['Ism', 6110], ['Foydalanuvchi nomi', 6230]];
const vals = [];
rows.forEach(([lab, y]) => { txt(p4.screen, 428, y, lab, 'body', 16, '#8a94a6', 'start'); el('rect', { x: 425, y: y + 10, width: 230, height: 50, rx: 10, fill: '#f7f8fb', stroke: '#c9d2e0', 'stroke-width': 3 }, p4.screen); vals.push(txt(p4.screen, 440, y + 44, '', 'body', 20, '#1b1b1b', 'start')); });
const strBar = el('rect', { x: 425, y: 5934, width: 0, height: 8, rx: 4, fill: '#ff3b4e' }, p4.screen);
el('rect', { x: 425, y: 6310, width: 230, height: 50, rx: 12, fill: '#3d7bfd' }, p4.screen); txt(p4.screen, 540, 6343, 'Ro\'yxatdan o\'tish', 'body', 20, '#fff');
g = group(16.4, 'pop', 860, 5900); const lk = padlock(g, 860, 5930, 0.75);
g = group(18.6, 'pop', 540, 6580); tag(g, 540, 6580, 'parol: 8+ belgi', 'HARF + RAQAM + BELGI', 2, 640, 50);
const VALS = ['••••••••••', '12.05.1998', 'Aziz', 'aziz_98'];
HOOKS.push(t => {
  const st = [16.2, 17.2, 17.8, 18.3];
  VALS.forEach((v, i) => { vals[i].textContent = v.slice(0, Math.round(clamp((t - st[i]) / 0.7) * v.length)); });
  const k = clamp((t - 16.2) / 0.7);
  strBar.setAttribute('width', 230 * k); strBar.setAttribute('fill', k < .4 ? '#ff3b4e' : k < .8 ? '#ffb020' : '#2ecc71');
  lk.shackle.setAttribute('transform', `translate(0 ${-18 + clamp((t - 17.0) / 0.4) * 18})`);
});

// ===== Scene 5 (cam 7060): safety + CTA =====
g = group(20.4, 'pop', 540, 7290); tag(g, 540, 7290, 'eslab qoling', 'XAVFSIZLIK', -2, 440, 80);
g = group(20.9, 'pop', 540, 7600); const shG = glowBlob(g, 540, 7600, 170, 170, '#3ddc84'); shieldIcon(g, 540, 7600, 1.0);
g = group(21.8, 'slideL', 420, 7880); tag(g, 470, 7880, '1', 'TUG\'ILGAN SANA — ROST', -2, 700, 50);
g = group(23.0, 'slideR', 620, 8100); tag(g, 600, 8100, 'Sozlamalar > Hisob markazi', '2 BOSQICHLI HIMOYA', 2, 660, 54);
g = group(24.2, 'slideL', 420, 8330); tag(g, 480, 8330, '3', 'PAROLNI HECH KIMGA BERMANG', -1, 760, 48);
g = group(25.6, 'pop', 540, 8560); tag(g, 540, 8560, 'keyingi dars: sozlash', '@press.sardor.uz', 0, 600, 52, IG);
HOOKS.push(t => shG.setAttribute('opacity', t > 21.1 ? 0.3 + 0.1 * Math.sin(t * 4) : 0));
CAM = [[0, -140], [4.4, -140], [5.2, 1720], [9.6, 1720], [10.4, 3500], [14.6, 3500], [15.4, 5280], [19.8, 5280], [20.6, 7060], [30, 7060]];
start(29.5);
