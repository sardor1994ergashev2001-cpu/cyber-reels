// Ijtimoiy tarmoqlar, 4-dars: Instagramni to'g'ri sozlash (maxfiylik va himoya)
const IG = '#e1306c';
function grad(id, c1, c2, c3) { const lg = el('linearGradient', { id, x1: 0, y1: 1, x2: 1, y2: 0 }, DEFS); el('stop', { offset: 0, 'stop-color': c1 }, lg); el('stop', { offset: .5, 'stop-color': c2 }, lg); el('stop', { offset: 1, 'stop-color': c3 }, lg); }
grad('igg', '#f9a03f', '#e1306c', '#7b3fe4');
function gear(g, cx, cy, r, color = '#9aa6b4') {
  const p = el('g', {}, g); const n = 8; let d = '';
  for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n; const rr = i % 2 ? r * 0.78 : r; d += `${i ? 'L' : 'M'}${(rr * Math.cos(a)).toFixed(1)} ${(rr * Math.sin(a)).toFixed(1)} `; }
  el('path', { d: d + 'Z', fill: color, filter: 'url(#sh)', 'stroke-linejoin': 'round' }, p); el('circle', { cx: 0, cy: 0, r: r * 0.35, fill: '#1b2a4a' }, p);
  return { set(a) { p.setAttribute('transform', `translate(${cx} ${cy}) rotate(${a})`) } };
}
function toggle(scr, x, y) { // returns set(k)
  const bg = el('rect', { x, y, width: 64, height: 36, rx: 18, fill: '#c9d2e0' }, scr);
  const k = el('circle', { cx: x + 18, cy: y + 18, r: 14, fill: '#fff' }, scr);
  return v => { bg.setAttribute('fill', v > .5 ? '#3d7bfd' : '#c9d2e0'); k.setAttribute('cx', x + 18 + 28 * easeIO(v)); };
}

// ===== Scene 1 (cam -140): title + profile phone + gears =====
let g = group(0.2, 'pop', 540, 300); tag(g, 540, 300, 'ijtimoiy tarmoqlar · 4-dars', 'INSTAGRAM', -2, 720, 100);
g = group(0.7, 'pop', 540, 500); tag(g, 540, 500, '', 'TO\'G\'RI SOZLASH', 2, 580, 66, IG);
g = group(1.1, 'drop', 540, 1000);
shelf(g, 160, 1420, 760);
const p1 = phone(g, 250, 800, 300, 600);
el('rect', { x: p1.x, y: p1.y, width: p1.w, height: p1.h, fill: '#ffffff' }, p1.screen);
txt(p1.screen, 400, 878, 'Sozlamalar', 'head', 30, '#1b1b1b');
const rows = ['Akkaunt maxfiyligi', 'Hisob markazi', 'Xabarlar', 'Izohlar', 'Bloklanganlar'];
const rowCols = ['#3a86ff', IG, '#2ec4b6', '#ff9f1c', '#e63946'];
const hl = el('rect', { x: p1.x, y: 0, width: p1.w, height: 70, fill: '#fde7ef' }, p1.screen);
rows.forEach((r, i) => { const y = 935 + i * 78; el('rect', { x: 284, y, width: 40, height: 40, rx: 10, fill: rowCols[i] }, p1.screen); txt(p1.screen, 336, y + 28, r, 'body', 17, '#1b1b1b', 'start'); });
const gr1 = gear(g, 760, 980, 110); const gr2 = gear(g, 840, 1180, 70, '#c9a35a');
g = group(2.4, 'pop', 780, 1560); hangTag(g, 780, 1560, '5 daqiqa', 8);
HOOKS.push(t => {
  gr1.set(t * 40); gr2.set(-t * 63 + 10);
  const i = Math.floor(clamp((t - 1.8) / 2.5) * 5) % 5; hl.setAttribute('y', 925 + i * 78); hl.setAttribute('opacity', t > 1.8 ? 1 : 0);
});

// ===== Scene 2 (cam 1720): 1-qadam private account =====
g = group(5.0, 'pop', 540, 1960); tag(g, 540, 1960, '1-qadam', 'YOPIQ AKKAUNT', -2, 560, 62);
g = group(5.4, 'drop', 540, 2550);
shelf(g, 160, 2870, 760);
const p2 = phone(g, 250, 2250, 300, 600);
el('rect', { x: p2.x, y: p2.y, width: p2.w, height: p2.h, fill: '#ffffff' }, p2.screen);
txt(p2.screen, 400, 2335, 'Akkaunt maxfiyligi', 'head', 25, '#1b1b1b');
el('rect', { x: 274, y: 2370, width: 252, height: 70, rx: 12, fill: '#f4f6fa' }, p2.screen);
txt(p2.screen, 290, 2413, 'Yopiq akkaunt', 'body', 19, '#1b1b1b', 'start');
const tg2 = toggle(p2.screen, 450, 2387);
txt(p2.screen, 290, 2480, 'Postlaringizni faqat', 'body', 15, '#8a94a6', 'start');
txt(p2.screen, 290, 2502, 'obunachilar ko\'radi', 'body', 15, '#8a94a6', 'start');
// grid of posts: become locked
const cells = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = 274 + c * 86, y = 2540 + r * 86; cells.push(el('rect', { x, y, width: 80, height: 80, rx: 6, fill: ['#ffd6a5', '#caffbf', '#9bf6ff', '#bdb2ff', '#ffc6ff', '#fdffb6'][(r * 3 + c) % 6] }, p2.screen)); }
const veil = el('rect', { x: 268, y: 2534, width: 264, height: 264, fill: '#1b2a4a', opacity: 0 }, p2.screen);
g = group(5.9, 'pop', 790, 2560); const lk2 = padlock(g, 790, 2580, 1.1); const lkG = glowBlob(g, 790, 2560, 150, 150, '#e9c46a');
g = group(7.6, 'pop', 540, 3110); tag(g, 540, 3110, 'begonalar', 'RASMLARINGIZNI KO\'RMAYDI', 2, 720, 54);
g = group(6.2, 'pop', 790, 2380); hangTag(g, 800, 2340, 'yopiq', 6);
HOOKS.push(t => {
  const k = clamp((t - 6.6) / 0.4); tg2(k);
  veil.setAttribute('opacity', 0.75 * clamp((t - 6.9) / 0.5));
  lk2.shackle.setAttribute('transform', `translate(0 ${-18 + clamp((t - 6.7) / 0.4) * 18})`);
  lkG.setAttribute('opacity', t > 7.0 ? 0.3 + 0.1 * Math.sin(t * 4) : 0);
});

// ===== Scene 3 (cam 3500): 2-qadam two-factor =====
g = group(10.2, 'pop', 540, 3740); tag(g, 540, 3740, '2-qadam', '2 BOSQICHLI HIMOYA', 2, 640, 60);
g = group(10.6, 'drop', 540, 4300);
shelf(g, 160, 4620, 760);
const p3 = phone(g, 250, 4000, 300, 600);
el('rect', { x: p3.x, y: p3.y, width: p3.w, height: p3.h, fill: '#ffffff' }, p3.screen);
txt(p3.screen, 400, 4080, 'Hisob markazi', 'head', 26, '#1b1b1b');
txt(p3.screen, 400, 4110, 'Parol va xavfsizlik', 'body', 16, '#8a94a6');
el('rect', { x: 274, y: 4135, width: 252, height: 64, rx: 12, fill: '#f4f6fa' }, p3.screen);
txt(p3.screen, 290, 4174, '2 bosqichli tasdiq', 'body', 17, '#1b1b1b', 'start');
const tg3 = toggle(p3.screen, 452, 4149);
txt(p3.screen, 400, 4250, 'Har kirishda kod:', 'body', 17, '#5b6475');
const CODE = '615273'; const bx = [], dg = [];
for (let i = 0; i < 6; i++) { const x = 276 + i * 42; bx.push(el('rect', { x, y: 4275, width: 36, height: 54, rx: 7, fill: '#f4f6fa', stroke: '#c9d2e0', 'stroke-width': 3 }, p3.screen)); dg.push(txt(p3.screen, x + 18, 4313, '', 'head', 28, '#1b1b1b')); }
const okB = el('g', {}, p3.screen); el('rect', { x: 274, y: 4360, width: 252, height: 54, rx: 12, fill: '#2ecc71' }, okB); txt(okB, 400, 4395, 'Himoya yoqildi ✓', 'body', 19, '#fff');
g = group(11.4, 'pop', 790, 4280); const sh3 = glowBlob(g, 790, 4280, 160, 160, '#3ddc84'); shieldIcon(g, 790, 4280, 1.1);
// thief bouncing off
g = group(12.6, 'slideR', 860, 4000); const thief = el('g', {}, g);
el('circle', { cx: 0, cy: 0, r: 46, fill: '#2b2f3a', filter: 'url(#sh)' }, thief); el('rect', { x: -40, y: -14, width: 80, height: 24, rx: 12, fill: '#14171f' }, thief);
el('circle', { cx: -16, cy: -2, r: 6, fill: '#fff' }, thief); el('circle', { cx: 16, cy: -2, r: 6, fill: '#fff' }, thief);
g = group(13.6, 'pop', 540, 4800); tag(g, 540, 4800, 'parol o\'g\'irlansa ham', 'KODSIZ KIRA OLMAYDI', -2, 640, 56);
HOOKS.push(t => {
  tg3(clamp((t - 11.6) / 0.4));
  for (let i = 0; i < 6; i++) { const on = t > 12.0 + i * 0.15; dg[i].textContent = on ? CODE[i] : ''; bx[i].setAttribute('stroke', on ? IG : '#c9d2e0'); }
  okB.setAttribute('opacity', t > 13.0 ? 1 : 0);
  sh3.setAttribute('opacity', t > 11.6 ? 0.3 + 0.1 * Math.sin(t * 5) : 0);
  const b = t - 12.6; const hit = Math.abs(Math.sin(b * 3.2));
  thief.setAttribute('transform', `translate(${930 - hit * 40} ${4060 - hit * 30}) rotate(${Math.sin(b * 6) * 10})`);
});

// ===== Scene 4 (cam 5280): 3-qadam who can message/comment =====
g = group(15.2, 'pop', 540, 5520); tag(g, 540, 5520, '3-qadam', 'KIM YOZA OLADI?', -2, 580, 62);
g = group(15.6, 'drop', 540, 6080);
shelf(g, 160, 6400, 760);
const p4 = phone(g, 250, 5780, 300, 600);
el('rect', { x: p4.x, y: p4.y, width: p4.w, height: p4.h, fill: '#ffffff' }, p4.screen);
txt(p4.screen, 400, 5860, 'Xabarlar va izohlar', 'head', 24, '#1b1b1b');
const opts = ['Hamma', 'Obunachilar', 'Hech kim'];
const oy = opts.map((o, i) => { const y = 5910 + i * 62; el('rect', { x: 274, y, width: 252, height: 52, rx: 10, fill: '#f4f6fa' }, p4.screen); el('circle', { cx: 300, cy: y + 26, r: 13, fill: 'none', stroke: '#c9d2e0', 'stroke-width': 3 }, p4.screen); txt(p4.screen, 324, y + 33, o, 'body', 19, '#1b1b1b', 'start'); return y + 26; });
const dot = el('circle', { cx: 300, cy: oy[0], r: 8, fill: IG }, p4.screen);
const spam = []; ['Yutuq! Bosing 🎁', 'Arzon kredit 💰', 'Siz tanlandingiz!'].forEach((s, i) => { const b = chatBubble(p4.screen, 270, 6110 + i * 80, 260, s, false, 17); spam.push(b); });
const xs = []; for (let i = 0; i < 3; i++) { const xg = el('g', {}, g); bigX(xg, 0, 0, 0.35); xs.push(xg); }
g = group(16.4, 'pop', 790, 6050); hangTag(g, 800, 6000, 'spam', 6);
g = group(16.8, 'pop', 790, 6230); const fl = el('g', {}, g);
el('path', { d: 'M700 6150 L880 6150 L815 6240 L815 6320 L765 6300 L765 6240 Z', fill: '#9db8ff', filter: 'url(#sh)', 'stroke-linejoin': 'round' }, fl);
const drops = []; for (let i = 0; i < 4; i++) drops.push(el('circle', { cx: 790, cy: 6330, r: 9, fill: IG, opacity: 0 }, g));
g = group(18.4, 'pop', 540, 6580); tag(g, 540, 6580, 'begona va spamdan', 'ICHKI XABARNI YOPING', 2, 680, 54);
HOOKS.push(t => {
  dot.setAttribute('cy', oy[0] + (oy[1] - oy[0]) * easeIO(clamp((t - 16.4) / 0.5)));
  spam.forEach((b, i) => { const on = t > 17.0 + i * 0.35; b.setAttribute('opacity', on ? 0.45 : 1); xs[i].setAttribute('transform', `translate(500 ${6135 + i * 80}) scale(${on ? 1 : 0})`); });
  drops.forEach((d, i) => { const k = ((t * 1.2 + i / 4) % 1); d.setAttribute('cy', 6330 + k * 50); d.setAttribute('opacity', t > 17 ? (1 - k) : 0); });
  fl.setAttribute('transform', `translate(0 ${Math.sin(t * 3) * 4})`);
});

// ===== Scene 5 (cam 7060): tips + CTA =====
g = group(20.4, 'pop', 540, 7290); tag(g, 540, 7290, 'yana 3 maslahat', 'XAVFSIZ INSTAGRAM', -2, 640, 72);
g = group(20.9, 'pop', 540, 7600); const shG = glowBlob(g, 540, 7600, 170, 170, '#3ddc84'); shieldIcon(g, 540, 7600, 1.0);
g = group(21.8, 'slideL', 420, 7880); tag(g, 470, 7880, '1', 'SHUBHALI HAVOLAGA BOSMANG', -2, 760, 50);
g = group(23.0, 'slideR', 620, 8100); tag(g, 600, 8100, 'Hisob markazi > Qayerda kirgansiz', 'BEGONA QURILMANI CHIQARING', 2, 780, 48);
g = group(24.2, 'slideL', 420, 8330); tag(g, 480, 8330, '3', 'UY MANZILINI BELGILAMANG', -1, 740, 50);
g = group(25.6, 'pop', 540, 8560); tag(g, 540, 8560, 'keyingi dars: WhatsApp', '@press.sardor.uz', 0, 600, 52, IG);
HOOKS.push(t => shG.setAttribute('opacity', t > 21.1 ? 0.3 + 0.1 * Math.sin(t * 4) : 0));
CAM = [[0, -140], [4.4, -140], [5.2, 1720], [9.6, 1720], [10.4, 3500], [14.6, 3500], [15.4, 5280], [19.8, 5280], [20.6, 7060], [30, 7060]];
start(29.5);
