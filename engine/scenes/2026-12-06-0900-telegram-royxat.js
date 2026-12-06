// Ijtimoiy tarmoqlar, 1-dars: Telegramda ro'yxatdan o'tish
function tgLogo(g, cx, cy, r) {
  const p = el('g', { transform: `translate(${cx} ${cy})` }, g);
  el('circle', { cx: 0, cy: 0, r, fill: '#2AABEE', filter: 'url(#sh)' }, p);
  el('path', { d: 'M-55 -2 L52 -45 Q60 -48 58 -38 L40 48 Q37 58 28 52 L2 32 L-12 46 Q-18 50 -18 42 L-16 18 L36 -28 L-24 12 L-52 4 Q-62 0 -55 -2 Z', fill: '#fff', transform: `scale(${r / 100})` }, p);
  return p;
}
function plane(g, s, color = '#ffffff') {
  const p = el('g', {}, g);
  el('path', { d: 'M-55 -2 L52 -45 Q60 -48 58 -38 L40 48 Q37 58 28 52 L2 32 L-12 46 Q-18 50 -18 42 L-16 18 L36 -28 L-24 12 L-52 4 Q-62 0 -55 -2 Z', fill: color, transform: `scale(${s})`, filter: 'url(#sh)' }, p);
  return p;
}

// ===== Scene 1 (cam -140): title + phone with Telegram =====
let g = group(0.2, 'pop', 540, 300); tag(g, 540, 300, 'ijtimoiy tarmoqlar · 1-dars', 'TELEGRAM', -2, 720, 100);
g = group(0.7, 'pop', 540, 500); tag(g, 540, 500, '', 'RO\'YXATDAN O\'TISH', 2, 640, 66, '#2a6df4');
g = group(1.1, 'drop', 540, 1000);
shelf(g, 220, 1420, 640);
const p1 = phone(g, 390, 800, 300, 600);
el('rect', { x: p1.x, y: p1.y, width: p1.w, height: p1.h, fill: '#ffffff' }, p1.screen);
const logo1 = tgLogo(p1.screen, 540, 1010, 85);
txt(p1.screen, 540, 1160, 'Telegram', 'head', 46, '#1b1b1b');
txt(p1.screen, 540, 1200, 'tez va bepul messenjer', 'body', 18, '#8a94a6');
el('rect', { x: 430, y: 1270, width: 220, height: 62, rx: 14, fill: '#2AABEE' }, p1.screen);
txt(p1.screen, 540, 1310, 'Start Messaging', 'body', 22, '#fff');
const glow1 = glowBlob(g, 540, 1100, 320, 360, '#2AABEE');
g = group(1.6, 'fade', 540, 700);
const fly = plane(g, 0.55);
const trail = el('path', { d: '', stroke: '#bcd3ff', 'stroke-width': 5, fill: 'none', 'stroke-dasharray': '10 14', opacity: .7, 'stroke-linecap': 'round' }, g);
g = group(2.4, 'pop', 250, 1560); hangTag(g, 260, 1560, 'bepul', -10);
HOOKS.push(t => {
  const k = 1 + 0.06 * Math.sin(t * 5);
  logo1.setAttribute('transform', `translate(540 1010) scale(${k})`);
  glow1.setAttribute('opacity', t > 1.4 ? 0.25 + 0.1 * Math.sin(t * 4) : 0);
  const pts = []; for (let i = 0; i < 14; i++) { const tt = t - i * 0.05; const x = 80 + ((tt - 1.6) * 330) % 1000; const y = 690 + Math.sin(tt * 3) * 40; pts.push([x, y]); }
  const [x0, y0] = pts[0]; const ang = Math.atan2(Math.cos(t * 3) * 120, 330) * 57.3;
  fly.setAttribute('transform', `translate(${x0} ${y0}) rotate(${ang + 20})`);
  trail.setAttribute('d', 'M' + pts.slice(2).filter(p => p[0] < x0).map(p => p.join(' ')).join(' L'));
});

// ===== Scene 2 (cam 1720): 1-qadam download =====
g = group(5.0, 'pop', 540, 1960); tag(g, 540, 1960, '1-qadam', 'ILOVANI YUKLANG', -2, 600, 62);
g = group(5.4, 'drop', 540, 2550);
shelf(g, 220, 2870, 640);
const p2 = phone(g, 390, 2250, 300, 600);
el('rect', { x: p2.x, y: p2.y, width: p2.w, height: p2.h, fill: '#f4f6fa' }, p2.screen);
el('rect', { x: p2.x, y: p2.y, width: p2.w, height: 90, fill: '#ffffff' }, p2.screen);
txt(p2.screen, 540, 2340, 'Play Market / App Store', 'body', 17, '#5b6475');
tgLogo(p2.screen, 470, 2430, 46);
txt(p2.screen, 530, 2420, 'Telegram', 'head', 34, '#1b1b1b', 'start');
txt(p2.screen, 530, 2452, 'Telegram FZ-LLC', 'body', 15, '#2a8a4a', 'start');
const btnBg = el('rect', { x: 425, y: 2500, width: 230, height: 60, rx: 14, fill: '#1a8f4c' }, p2.screen);
const btnTxt = txt(p2.screen, 540, 2540, 'O\'rnatish', 'body', 24, '#fff');
el('rect', { x: 425, y: 2590, width: 230, height: 14, rx: 7, fill: '#dde3ec' }, p2.screen);
const bar = el('rect', { x: 425, y: 2590, width: 0, height: 14, rx: 7, fill: '#2AABEE' }, p2.screen);
const pct = txt(p2.screen, 540, 2640, '', 'body', 20, '#5b6475');
for (let i = 0; i < 3; i++) { el('rect', { x: 430, y: 2680 + i * 50, width: 220, height: 32, rx: 8, fill: '#e6eaf1' }, p2.screen); }
g = group(5.9, 'pop', 870, 2450);
const arr = el('g', {}, g);
el('circle', { cx: 870, cy: 2450, r: 95, fill: '#2a6df4', filter: 'url(#sh)' }, arr);
el('path', { d: 'M870 2390 L870 2480 M832 2445 L870 2485 L908 2445 M825 2510 L915 2510', stroke: '#fff', 'stroke-width': 18, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, arr);
g = group(7.4, 'pop', 540, 3110); tag(g, 540, 3110, 'faqat', 'RASMIY DO\'KONDAN', -2, 560, 56);
HOOKS.push(t => {
  arr.setAttribute('transform', `translate(0 ${t > 6 && t < 7.6 ? -Math.abs(Math.sin(t * 7)) * 30 : 0})`);
  const k = ease((t - 6.3) / 1.6);
  bar.setAttribute('width', 230 * k);
  pct.textContent = t > 6.3 ? Math.round(k * 100) + '%' : '';
  const done = t > 8.0;
  btnTxt.textContent = t < 6.3 ? 'O\'rnatish' : done ? 'Ochish' : 'Yuklanmoqda...';
  btnBg.setAttribute('fill', done ? '#2AABEE' : '#1a8f4c');
});

// ===== Scene 3 (cam 3500): 2-qadam phone number =====
g = group(10.2, 'pop', 540, 3740); tag(g, 540, 3740, '2-qadam', 'RAQAMNI KIRITING', 2, 620, 62);
g = group(10.6, 'drop', 540, 4300);
shelf(g, 220, 4620, 640);
const p3 = phone(g, 390, 4000, 300, 600);
el('rect', { x: p3.x, y: p3.y, width: p3.w, height: p3.h, fill: '#ffffff' }, p3.screen);
txt(p3.screen, 540, 4120, 'Telefon raqamingiz', 'head', 30, '#1b1b1b');
txt(p3.screen, 540, 4155, 'mamlakat va raqamni kiriting', 'body', 15, '#8a94a6');
el('rect', { x: 425, y: 4190, width: 230, height: 54, rx: 10, fill: 'none', stroke: '#c9d2e0', 'stroke-width': 3 }, p3.screen);
txt(p3.screen, 445, 4226, 'O\'zbekiston', 'body', 21, '#1b1b1b', 'start');
el('rect', { x: 425, y: 4262, width: 230, height: 54, rx: 10, fill: 'none', stroke: '#2AABEE', 'stroke-width': 3 }, p3.screen);
const num = txt(p3.screen, 440, 4298, '+998', 'body', 21, '#1b1b1b', 'start');
const cursor = el('rect', { x: 0, y: 4276, width: 3, height: 28, fill: '#2AABEE' }, p3.screen);
for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { el('rect', { x: 432 + c * 74, y: 4350 + r * 52, width: 66, height: 42, rx: 8, fill: '#eef1f6' }, p3.screen); txt(p3.screen, 465 + c * 74, 4380 + r * 52, String(r * 3 + c + 1), 'body', 20, '#1b1b1b'); }
const go = el('circle', { cx: 620, cy: 4530, r: 30, fill: '#2AABEE' }, p3.screen);
el('path', { d: 'M606 4530 L634 4530 M622 4517 L635 4530 L622 4543', stroke: '#fff', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, p3.screen);
const ripple = el('circle', { cx: 620, cy: 4530, r: 30, fill: 'none', stroke: '#2AABEE', 'stroke-width': 6, opacity: 0 }, g);
g = group(11.2, 'pop', 865, 4150); hangTag(g, 865, 4150, 'misol', 8);
g = group(12.8, 'pop', 540, 4800); tag(g, 540, 4800, 'o\'zingizning', 'SIM-KARTA RAQAMINGIZ', -2, 640, 54);
const NUM = ' 90 123 45 67';
HOOKS.push(t => {
  const n = Math.round(clamp((t - 11.4) / 1.4) * NUM.length);
  num.textContent = '+998' + NUM.slice(0, n);
  let w = 0; try { w = num.getComputedTextLength() } catch (e) { }
  cursor.setAttribute('x', 442 + w); cursor.setAttribute('opacity', Math.floor(t * 3) % 2 ? 1 : 0.1);
  const r = clamp((t - 13.3) / 0.6);
  ripple.setAttribute('r', 30 + r * 60); ripple.setAttribute('opacity', t > 13.3 ? (1 - r) : 0);
  go.setAttribute('fill', t > 13.3 && t < 13.6 ? '#1b7fb5' : '#2AABEE');
});

// ===== Scene 4 (cam 5280): 3-qadam code =====
g = group(15.2, 'pop', 540, 5520); tag(g, 540, 5520, '3-qadam', 'SMS KODNI KIRITING', -2, 640, 62);
g = group(15.6, 'drop', 540, 6080);
shelf(g, 220, 6400, 640);
const p4 = phone(g, 390, 5780, 300, 600);
el('rect', { x: p4.x, y: p4.y, width: p4.w, height: p4.h, fill: '#ffffff' }, p4.screen);
txt(p4.screen, 540, 5900, 'Kodni kiriting', 'head', 32, '#1b1b1b');
txt(p4.screen, 540, 5935, 'kod SMS orqali keladi', 'body', 16, '#8a94a6');
const CODE = '27419'; const boxes = [], digits = [];
for (let i = 0; i < 5; i++) { const x = 418 + i * 50; boxes.push(el('rect', { x, y: 5970, width: 44, height: 62, rx: 8, fill: '#f4f6fa', stroke: '#c9d2e0', 'stroke-width': 3 }, p4.screen)); digits.push(txt(p4.screen, x + 22, 6014, '', 'head', 34, '#1b1b1b')); }
const prof = el('g', {}, p4.screen);
el('rect', { x: p4.x, y: 6060, width: p4.w, height: 310, fill: '#ffffff' }, prof);
el('circle', { cx: 540, cy: 6140, r: 52, fill: '#dbe9f7' }, prof);
el('circle', { cx: 540, cy: 6125, r: 20, fill: '#7aa7d6' }, prof); el('path', { d: 'M505 6178 Q540 6140 575 6178', fill: '#7aa7d6' }, prof);
el('rect', { x: 425, y: 6215, width: 230, height: 50, rx: 10, fill: 'none', stroke: '#c9d2e0', 'stroke-width': 3 }, prof);
const nameT = txt(prof, 440, 6248, '', 'body', 20, '#1b1b1b', 'start');
el('rect', { x: 425, y: 6285, width: 230, height: 50, rx: 12, fill: '#2AABEE' }, prof); txt(prof, 540, 6318, 'Tayyor', 'body', 22, '#fff');
anim(prof, 17.6, 'fade');
g = group(17.0, 'pop', 860, 5980); const okG = glowBlob(g, 860, 5980, 120, 120, '#3ddc84'); shieldIcon(g, 860, 5980, 0.7);
g = group(18.2, 'pop', 540, 6580); tag(g, 540, 6580, 'oxirida', 'ISM VA RASM QO\'YING', 2, 620, 54);
HOOKS.push(t => {
  for (let i = 0; i < 5; i++) { const on = t > 16.0 + i * 0.2; digits[i].textContent = on ? CODE[i] : ''; boxes[i].setAttribute('stroke', on ? '#2AABEE' : '#c9d2e0'); }
  const nm = 'Aziz'; nameT.textContent = t > 18.0 ? nm.slice(0, Math.round(clamp((t - 18.0) / 0.8) * nm.length)) : 'Ism';
  nameT.setAttribute('fill', t > 18.0 ? '#1b1b1b' : '#9aa3b5');
  okG.setAttribute('opacity', t > 17.1 ? 0.3 + 0.12 * Math.sin(t * 5) : 0);
});

// ===== Scene 5 (cam 7060): safety + CTA =====
g = group(20.4, 'pop', 540, 7290); tag(g, 540, 7290, 'eslab qoling', 'XAVFSIZLIK', -2, 440, 80);
g = group(20.9, 'pop', 540, 7590); const pl = padlock(g, 540, 7620, 1.0); const plGlow = glowBlob(g, 540, 7610, 170, 170, '#e9c46a');
g = group(21.8, 'slideL', 420, 7880); tag(g, 470, 7880, '1', 'KODNI HECH KIMGA BERMANG', -2, 780, 50);
g = group(23.0, 'slideR', 620, 8100); tag(g, 600, 8100, 'Sozlamalar > Maxfiylik', '2 BOSQICHLI PAROL', 2, 640, 56);
g = group(24.2, 'slideL', 420, 8330); tag(g, 480, 8330, '3', 'FAQAT RASMIY ILOVA', -1, 640, 50);
g = group(25.6, 'pop', 540, 8560); tag(g, 540, 8560, 'keyingi dars: sozlash', '@press.sardor.uz', 0, 600, 52, '#2a6df4');
HOOKS.push(t => {
  const lockT = clamp((t - 22.2) / 0.5);
  pl.shackle.setAttribute('transform', `translate(0 ${-18 + lockT * 18})`);
  plGlow.setAttribute('opacity', t > 22.6 ? 0.3 + 0.1 * Math.sin(t * 4) : 0);
});
CAM = [[0, -140], [4.4, -140], [5.2, 1720], [9.6, 1720], [10.4, 3500], [14.6, 3500], [15.4, 5280], [19.8, 5280], [20.6, 7060], [30, 7060]];
start(29.5);
