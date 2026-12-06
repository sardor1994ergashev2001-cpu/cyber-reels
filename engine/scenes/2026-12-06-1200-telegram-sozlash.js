// Ijtimoiy tarmoqlar, 2-dars: Telegramni to'g'ri sozlash (maxfiylik)
function gear(g, cx, cy, r, color = '#9aa6b4') {
  const p = el('g', {}, g); const teeth = 8; let d = '';
  for (let i = 0; i < teeth * 2; i++) { const a = i * Math.PI / teeth; const rr = i % 2 ? r * 0.78 : r; const a2 = a + Math.PI / teeth; d += `${i ? 'L' : 'M'}${(rr * Math.cos(a)).toFixed(1)} ${(rr * Math.sin(a)).toFixed(1)} L${(rr * Math.cos(a2 - 0.12)).toFixed(1)} ${(rr * Math.sin(a2 - 0.12)).toFixed(1)} `; }
  el('path', { d: d + 'Z', fill: color, filter: 'url(#sh)' }, p); el('circle', { cx: 0, cy: 0, r: r * 0.35, fill: '#1b2a4a' }, p);
  return { g: p, set(a) { p.setAttribute('transform', `translate(${cx} ${cy}) rotate(${a})`) } };
}
// settings radio list on a phone screen; returns dot to move
function radioList(scr, x, y, w, title, opts) {
  txt(scr, x + w / 2, y, title, 'head', 28, '#1b1b1b');
  txt(scr, x + 14, y + 40, 'Kim ko\'ra oladi?', 'body', 15, '#2AABEE', 'start');
  const ys = opts.map((o, i) => { const yy = y + 80 + i * 62; el('rect', { x: x + 8, y: yy - 30, width: w - 16, height: 54, rx: 10, fill: '#f4f6fa' }, scr); el('circle', { cx: x + 34, cy: yy - 3, r: 13, fill: 'none', stroke: '#9aa3b5', 'stroke-width': 3 }, scr); txt(scr, x + 60, yy + 4, o, 'body', 20, '#1b1b1b', 'start'); return yy - 3; });
  const dot = el('circle', { cx: x + 34, cy: ys[0], r: 8, fill: '#2AABEE' }, scr);
  const ring = el('circle', { cx: x + 34, cy: ys[0], r: 13, fill: 'none', stroke: '#2AABEE', 'stroke-width': 3 }, scr);
  return { ys, move(k, a, b) { const yy = ys[a] + (ys[b] - ys[a]) * easeIO(k); dot.setAttribute('cy', yy); ring.setAttribute('cy', yy) } };
}

// ===== Scene 1 (cam -140) =====
let g = group(0.2, 'pop', 540, 300); tag(g, 540, 300, 'ijtimoiy tarmoqlar · 2-dars', 'TELEGRAM', -2, 720, 100);
g = group(0.7, 'pop', 540, 500); tag(g, 540, 500, '', 'TO\'G\'RI SOZLASH', 2, 580, 66, '#2a6df4');
g = group(1.1, 'drop', 540, 1000);
shelf(g, 160, 1420, 760);
const p1 = phone(g, 250, 800, 300, 600);
el('rect', { x: p1.x, y: p1.y, width: p1.w, height: p1.h, fill: '#ffffff' }, p1.screen);
txt(p1.screen, 400, 880, 'Sozlamalar', 'head', 32, '#1b1b1b');
const rows = ['Profil', 'Maxfiylik', 'Qurilmalar', 'Bildirishnomalar', 'Xotira'];
const rowCols = ['#ff9f1c', '#3a86ff', '#2ec4b6', '#e63946', '#8ac926'];
const hl = el('rect', { x: p1.x, y: 0, width: p1.w, height: 70, fill: '#e3f2fd' }, p1.screen);
rows.forEach((r, i) => { const y = 940 + i * 78; el('rect', { x: 286, y: y, width: 44, height: 44, rx: 10, fill: rowCols[i] }, p1.screen); txt(p1.screen, 346, y + 30, r, 'body', 21, '#1b1b1b', 'start'); el('rect', { x: 346, y: y + 62, width: 180, height: 2, fill: '#e6eaf1' }, p1.screen); });
const gr1 = gear(g, 760, 980, 110); const gr2 = gear(g, 840, 1180, 70, '#c9a35a');
g = group(2.4, 'pop', 780, 1560); hangTag(g, 780, 1560, '5 daqiqa', 8);
HOOKS.push(t => {
  gr1.set(t * 40); gr2.set(-t * 63 + 10);
  const i = Math.floor(clamp((t - 1.8) / 2.5) * 5) % 5; hl.setAttribute('y', 930 + i * 78); hl.setAttribute('opacity', t > 1.8 ? 1 : 0);
});

// ===== Scene 2 (cam 1720): hide phone number =====
g = group(5.0, 'pop', 540, 1960); tag(g, 540, 1960, '1-qadam', 'RAQAMINGIZNI YASHIRING', -2, 720, 58);
g = group(5.4, 'drop', 540, 2550);
shelf(g, 160, 2870, 760);
const p2 = phone(g, 250, 2250, 300, 600);
el('rect', { x: p2.x, y: p2.y, width: p2.w, height: p2.h, fill: '#ffffff' }, p2.screen);
const r2 = radioList(p2.screen, p2.x, 2340, p2.w, 'Telefon raqami', ['Hamma', 'Kontaktlarim', 'Hech kim']);
txt(p2.screen, 400, 2640, '+998 ** *** ** **', 'body', 22, '#8a94a6');
// eye
g = group(6.0, 'pop', 790, 2480);
el('path', { d: 'M650 2480 Q790 2360 930 2480 Q790 2600 650 2480 Z', fill: '#ffffff', stroke: '#1b2a4a', 'stroke-width': 10, filter: 'url(#sh)' }, g);
el('circle', { cx: 790, cy: 2480, r: 48, fill: '#3a86ff' }, g); el('circle', { cx: 790, cy: 2480, r: 22, fill: '#0b1428' }, g);
const lid = el('path', { d: '', fill: '#2a4f90', stroke: '#1b2a4a', 'stroke-width': 10 }, g);
const lash = el('path', { d: 'M700 2530 L680 2565 M745 2548 L738 2588 M790 2552 L790 2594 M835 2548 L842 2588 M880 2530 L900 2565', stroke: '#1b2a4a', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0 }, g);
g = group(7.6, 'pop', 790, 2700); tag(g, 790, 2700, 'yo\'l', 'MAXFIYLIK >', 3, 320, 44);
g = group(8.2, 'pop', 540, 3110); tag(g, 540, 3110, 'tanlang:', '"KONTAKTLARIM"', -2, 520, 60, '#2a6df4');
HOOKS.push(t => {
  r2.move(clamp((t - 6.6) / 0.6), 0, 1);
  const c = easeIO(clamp((t - 6.8) / 0.5)); const yy = 2480 - 120 + 240 * c * 0.5 + 0;
  lid.setAttribute('d', `M650 2480 Q790 2360 930 2480 Q790 ${2360 + 240 * c} 650 2480 Z`); lash.setAttribute('opacity', c > 0.9 ? 1 : 0);
});

// ===== Scene 3 (cam 3500): groups =====
g = group(10.2, 'pop', 540, 3740); tag(g, 540, 3740, '2-qadam', 'GURUHLARNI CHEKLANG', 2, 660, 60);
g = group(10.6, 'drop', 540, 4300);
shelf(g, 160, 4620, 760);
const p3 = phone(g, 250, 4000, 300, 600);
el('rect', { x: p3.x, y: p3.y, width: p3.w, height: p3.h, fill: '#ffffff' }, p3.screen);
const r3 = radioList(p3.screen, p3.x, 4090, p3.w, 'Guruhlar', ['Hamma', 'Kontaktlarim']);
txt(p3.screen, 400, 4300, 'Sizni guruhga kim', 'body', 17, '#8a94a6'); txt(p3.screen, 400, 4325, 'qo\'sha oladi', 'body', 17, '#8a94a6');
const spam = [];
for (let i = 0; i < 4; i++) { const sg = el('g', {}, g); const y = 4080 + i * 120; el('rect', { x: 620, y, width: 300, height: 86, rx: 22, fill: '#ffffff', filter: 'url(#sh)' }, sg); el('circle', { cx: 660, cy: y + 43, r: 24, fill: ['#e63946', '#ff9f1c', '#8338ec', '#e63946'][i] }, sg); txt(sg, 700, y + 38, ['Pul ishlash 100%', 'Bepul aksiya!!!', 'Kripto signal', 'Yutuqli o\'yin'][i], 'body', 20, '#1b1b1b', 'start'); txt(sg, 700, y + 66, 'sizni qo\'shdi', 'body', 15, '#8a94a6', 'start'); spam.push(sg); }
g = group(12.6, 'pop', 770, 4280); const bx = bigX(g, 770, 4280, 1.6);
g = group(13.2, 'pop', 540, 4800); tag(g, 540, 4800, 'spam guruhlardan', 'HIMOYA', -2, 440, 64);
HOOKS.push(t => {
  r3.move(clamp((t - 11.6) / 0.6), 0, 1);
  spam.forEach((s, i) => { const a = clamp((t - 10.8 - i * 0.25) / 0.3); const out = clamp((t - 12.4) / 0.6); s.setAttribute('opacity', a * (1 - 0.65 * out)); s.setAttribute('transform', `translate(${(1 - a) * 300} 0)`); });
  bx.setAttribute('transform', `translate(770 4280) scale(${1.6 * (1 + 0.06 * Math.sin(t * 6))})`);
});

// ===== Scene 4 (cam 5280): devices =====
g = group(15.2, 'pop', 540, 5520); tag(g, 540, 5520, '3-qadam · Qurilmalar', 'BEGONA SEANSNI O\'CHIRING', -2, 780, 56);
g = group(15.6, 'drop', 540, 6080);
shelf(g, 120, 6400, 840);
const p4 = phone(g, 160, 5780, 300, 600);
el('rect', { x: p4.x, y: p4.y, width: p4.w, height: p4.h, fill: '#ffffff' }, p4.screen);
txt(p4.screen, 310, 5870, 'Qurilmalar', 'head', 30, '#1b1b1b');
const dev = (y, name, sub, col) => { const d = el('g', {}, p4.screen); el('rect', { x: p4.x + 8, y, width: p4.w - 16, height: 80, rx: 12, fill: '#f4f6fa' }, d); el('rect', { x: p4.x + 22, y: y + 18, width: 44, height: 44, rx: 10, fill: col }, d); txt(d, p4.x + 80, y + 36, name, 'body', 19, '#1b1b1b', 'start'); txt(d, p4.x + 80, y + 62, sub, 'body', 15, '#8a94a6', 'start'); return d; };
dev(5910, 'Bu telefon', 'hozir faol', '#2ecc71');
dev(6005, 'Noutbukim', 'Telegram Desktop', '#3a86ff');
const bad = dev(6100, 'Noma\'lum', 'boshqa shahar', '#e63946');
const endBtn = el('g', {}, p4.screen); el('rect', { x: p4.x + 8, y: 6220, width: p4.w - 16, height: 56, rx: 12, fill: '#ffe3e6' }, endBtn); txt(endBtn, 310, 6256, 'Seansni tugatish', 'body', 19, '#c62a35');
const tap = el('circle', { cx: 310, cy: 6248, r: 20, fill: 'none', stroke: '#e63946', 'stroke-width': 6, opacity: 0 }, g);
// laptop with stranger
g = group(16.4, 'pop', 750, 6150);
const lap = el('g', {}, g);
el('rect', { x: 560, y: 5980, width: 380, height: 250, rx: 16, fill: '#2b2f38', filter: 'url(#sh)' }, lap);
el('rect', { x: 578, y: 5998, width: 344, height: 214, rx: 8, fill: '#3a1d27' }, lap);
el('path', { d: 'M520 6240 L980 6240 L950 6290 L550 6290 Z', fill: '#4b5260', filter: 'url(#sh)' }, lap);
el('circle', { cx: 750, cy: 6080, r: 38, fill: '#0b0e14' }, lap); el('path', { d: 'M690 6190 Q750 6120 810 6190 Z', fill: '#0b0e14' }, lap);
const qm = txt(lap, 750, 6095, '?', 'head', 50, '#ff5a6a');
g = group(18.4, 'pop', 540, 6590); tag(g, 540, 6590, 'tanimagan qurilma bo\'lsa', 'DARHOL TUGATING', 2, 620, 60, '#c62a35');
HOOKS.push(t => {
  const r = clamp((t - 17.4) / 0.5); tap.setAttribute('r', 20 + r * 50); tap.setAttribute('opacity', t > 17.4 ? 1 - r : 0);
  const out = easeIO(clamp((t - 17.7) / 0.6));
  bad.setAttribute('transform', `translate(${-out * 320} 0)`); bad.setAttribute('opacity', 1 - out);
  endBtn.setAttribute('opacity', 1 - out);
  lap.setAttribute('opacity', 1 - 0.5 * out);
  qm.setAttribute('opacity', 0.5 + 0.5 * Math.abs(Math.sin(t * 4)));
});

// ===== Scene 5 (cam 7060): extra rules + CTA =====
g = group(20.4, 'pop', 540, 7290); tag(g, 540, 7290, 'yana', 'XAVFSIZLIK', -2, 440, 80);
g = group(20.9, 'pop', 540, 7600); const shG = glowBlob(g, 540, 7600, 230, 230, '#3ddc84'); shieldIcon(g, 540, 7600, 1.2);
g = group(21.8, 'slideL', 420, 7910); tag(g, 470, 7910, 'Maxfiylik > Ikki bosqichli', '2 BOSQICHLI PAROL', -2, 640, 54);
g = group(23.0, 'slideR', 640, 8130); tag(g, 610, 8130, '2', 'KODNI HECH KIMGA BERMANG', 2, 760, 50);
g = group(24.2, 'slideL', 420, 8330); tag(g, 480, 8330, '3', 'NOTANISH FAYLNI OCHMANG', -1, 740, 50);
g = group(25.6, 'pop', 540, 8560); tag(g, 540, 8560, 'keyingi dars: Instagram', '@press.sardor.uz', 0, 600, 52, '#2a6df4');
HOOKS.push(t => shG.setAttribute('opacity', t > 21.0 ? 0.3 + 0.1 * Math.sin(t * 4) : 0));
CAM = [[0, -140], [4.4, -140], [5.2, 1720], [9.6, 1720], [10.4, 3500], [14.6, 3500], [15.4, 5280], [19.8, 5280], [20.6, 7060], [30, 7060]];
start(29.5);
