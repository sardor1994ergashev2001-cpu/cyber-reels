// Kiberxavfsizlik: e'lon saytlarida soxta xaridor (havola orqali "pul olish")
// ===== Scene 1 (cam -140): title + phone with listing =====
let g = group(0.2, 'pop', 540, 290); tag(g, 540, 290, 'e\'lon saytlarida', 'SOXTA XARIDOR', -2, 660, 100);
g = group(0.7, 'pop', 540, 490); tag(g, 540, 490, '', 'SOTUVCHILAR, EHTIYOT!', 2, 680, 60, '#c62a35');
g = group(1.1, 'drop', 540, 1050);
shelf(g, 220, 1440, 640);
const ph = phone(g, 390, 790, 300, 640);
const S = ph.screen;
el('rect', { x: ph.x, y: ph.y, width: ph.w, height: ph.h, fill: '#f3f5f8' }, S);
el('rect', { x: ph.x, y: ph.y, width: ph.w, height: 80, fill: '#23a26d' }, S); txt(S, 540, ph.y + 54, 'E\'LONLAR', 'head', 32, '#fff');
// bicycle picture
el('rect', { x: ph.x + 14, y: ph.y + 96, width: ph.w - 28, height: 200, rx: 14, fill: '#cfe3f7' }, S);
const bike = el('g', {}, S);
el('circle', { cx: 475, cy: 1010, r: 42, fill: 'none', stroke: '#1f232b', 'stroke-width': 9 }, bike);
el('circle', { cx: 605, cy: 1010, r: 42, fill: 'none', stroke: '#1f232b', 'stroke-width': 9 }, bike);
el('path', { d: 'M475 1010 L520 950 L585 950 L605 1010 M520 950 L545 1010 L585 950 M512 935 L535 935 M585 950 L580 925 L600 920', stroke: '#e63946', 'stroke-width': 9, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, bike);
txt(S, ph.x + 22, ph.y + 340, 'Velosiped', 'head', 34, '#1b1b1b', 'start');
txt(S, ph.x + 22, ph.y + 385, '1 200 000 so\'m', 'body', 26, '#23a26d', 'start');
txt(S, ph.x + 22, ph.y + 420, '(misol)', 'body', 20, '#8a93a0', 'start');
const notif = el('g', {}, S);
el('rect', { x: ph.x + 12, y: ph.y + 450, width: ph.w - 24, height: 110, rx: 18, fill: '#ffffff', filter: 'url(#sh)' }, notif);
el('circle', { cx: ph.x + 52, cy: ph.y + 505, r: 22, fill: '#3d7bfd' }, notif);
txt(notif, ph.x + 86, ph.y + 495, 'Yangi xabar', 'head', 24, '#1b1b1b', 'start');
txt(notif, ph.x + 86, ph.y + 528, '"Olaman!"', 'body', 22, '#555', 'start');
const glow1 = glowBlob(g, 540, 1100, 330, 380, '#3ddc84');
g = group(2.4, 'pop', 830, 900); tag(g, 830, 900, 'siz —', 'SOTUVCHI', 6, 300, 52, '#23a26d');
HOOKS.push(t => {
  const k = back((t - 1.8) / 0.5);
  notif.setAttribute('transform', `translate(0 ${(1 - k) * 160})`); notif.setAttribute('opacity', t > 1.8 ? 1 : 0);
  const b = t > 1.8 && t < 4.4 ? Math.sin(t * 30) * 3 : 0;
  ph.g.setAttribute('transform', `translate(${b} 0)`);
  glow1.setAttribute('opacity', t > 1.8 ? 0.22 + 0.1 * Math.sin(t * 6) : 0);
  bike.setAttribute('transform', `translate(${Math.sin(t * 2) * 6} 0)`);
});

// ===== Scene 2 (cam 1720): chat — "I paid, take the money via link" =====
g = group(5.0, 'pop', 540, 1960); tag(g, 540, 1960, '1-qadam', '"PULNI O\'TKAZDIM"', -2, 640, 60, '#c62a35');
g = group(5.4, 'drop', 420, 2580);
shelf(g, 120, 2960, 600);
const p2 = phone(g, 270, 2300, 300, 640);
el('rect', { x: p2.x, y: p2.y, width: p2.w, height: p2.h, fill: '#dfe9f3' }, p2.screen);
el('rect', { x: p2.x, y: p2.y, width: p2.w, height: 80, fill: '#3d7bfd' }, p2.screen); txt(p2.screen, 420, p2.y + 52, 'Xaridor', 'head', 30, '#fff');
const b1 = chatBubble(p2.screen, p2.x + 12, p2.y + 100, 230, 'Salom! Olaman,\nyetkazib\nberish bilan.', false, 24);
const b2 = chatBubble(p2.screen, p2.x + 12, p2.y + 230, 240, 'Pulni o\'tkazdim.\nHavola orqali\nqabul qiling:', false, 24);
const b3 = el('g', {}, p2.screen);
el('rect', { x: p2.x + 12, y: p2.y + 362, width: 240, height: 64, rx: 18, fill: '#ffffff', filter: 'url(#sh)' }, b3);
txt(b3, p2.x + 30, p2.y + 402, 'pul-olish.site/...', 'body', 22, '#2a6df4', 'start', { 'text-decoration': 'underline' });
const typing = el('g', {}, p2.screen); el('rect', { x: p2.x + 12, y: p2.y + 450, width: 110, height: 52, rx: 18, fill: '#fff' }, typing);
const dots = []; for (let i = 0; i < 3; i++) dots.push(el('circle', { cx: p2.x + 42 + i * 25, cy: p2.y + 476, r: 8, fill: '#8a93a0' }, typing));
anim(b1, 5.9, 'slideL'); anim(b2, 6.8, 'slideL'); anim(b3, 7.6, 'slideL');
g = group(7.0, 'pop', 790, 2470); warnSign(g, 790, 2470, 0.9);
g = group(8.2, 'pop', 790, 2780); tag(g, 790, 2780, 'ko\'pincha', 'SHOSHILTIRADI', 3, 400, 54);
HOOKS.push(t => {
  typing.setAttribute('opacity', t > 7.9 ? 1 : 0);
  dots.forEach((d, i) => d.setAttribute('cy', p2.y + 476 - Math.max(0, Math.sin(t * 8 - i * 0.8)) * 8));
  b3.setAttribute('opacity', t > 7.6 ? 0.75 + 0.25 * Math.sin(t * 8) : 0);
});

// ===== Scene 3 (cam 3500): fake "receive money" page =====
g = group(10.2, 'pop', 540, 3740); tag(g, 540, 3740, '2-qadam', 'SOXTA "PUL OLISH" SAHIFASI', 2, 800, 54);
g = group(10.6, 'drop', 420, 4330);
shelf(g, 120, 4700, 600);
const p3 = phone(g, 270, 4040, 300, 640);
const S3 = p3.screen;
el('rect', { x: p3.x, y: p3.y, width: p3.w, height: p3.h, fill: '#ffffff' }, S3);
el('rect', { x: p3.x, y: p3.y, width: p3.w, height: 80, fill: '#23a26d' }, S3); txt(S3, 420, p3.y + 52, 'PULNI OLISH', 'head', 30, '#fff');
txt(S3, 420, p3.y + 130, '+1 200 000 so\'m', 'head', 32, '#23a26d');
const fields = ['Karta raqami', 'Amal qilish muddati', 'CVV kod', 'SMS kod'];
const fvals = ['8600 **** **** 1234', '12/28', '***', '******'];
const ftexts = [];
fields.forEach((f, i) => {
  const y = p3.y + 165 + i * 92; const bad = i >= 2;
  txt(S3, p3.x + 18, y, f, 'body', 20, bad ? '#c62a35' : '#6b7380', 'start');
  el('rect', { x: p3.x + 14, y: y + 10, width: p3.w - 28, height: 50, rx: 10, fill: '#f3f5f8', stroke: bad ? '#ff3b4e' : '#c9d1db', 'stroke-width': bad ? 4 : 2 }, S3);
  ftexts.push(txt(S3, p3.x + 28, y + 45, '', 'body', 24, '#1b1b1b', 'start'));
});
el('rect', { x: p3.x + 14, y: p3.y + 532, width: p3.w - 28, height: 50, rx: 12, fill: '#23a26d' }, S3); txt(S3, 420, p3.y + 565, 'QABUL QILISH', 'head', 24, '#fff');
const g3 = group(11.4, 'pop', 790, 4180); const fishG = glowBlob(g3, 790, 4180, 150, 150, '#ff5a6a');
const hook = el('g', {}, g3);
el('line', { x1: 790, y1: 4000, x2: 790, y2: 4140, stroke: '#cfd6df', 'stroke-width': 5 }, hook);
el('path', { d: 'M790 4140 L790 4230 Q790 4290 840 4290 Q880 4290 880 4240 L862 4258', stroke: '#b9c2cc', 'stroke-width': 16, fill: 'none', 'stroke-linecap': 'round', filter: 'url(#sh)' }, hook);
g = group(12.6, 'pop', 790, 4470); tag(g, 790, 4470, 'pul olishga', 'CVV KERAK EMAS!', -3, 420, 54, '#c62a35');
HOOKS.push(t => {
  ftexts.forEach((f, i) => { const k = clamp((t - 11.2 - i * 0.7) / 0.6); const s = fvals[i]; f.textContent = s.slice(0, Math.round(s.length * k)); });
  hook.setAttribute('transform', `rotate(${Math.sin(t * 2.5) * 8} 790 4000)`);
  fishG.setAttribute('opacity', t > 11.6 ? 0.25 + 0.12 * Math.sin(t * 6) : 0);
});

// ===== Scene 4 (cam 5280): money leaves the card =====
g = group(15.2, 'pop', 540, 5520); tag(g, 540, 5520, '3-qadam', 'PUL KARTADAN YECHILADI', -2, 720, 58, '#c62a35');
g = group(15.6, 'drop', 540, 6080);
shelf(g, 120, 6420, 840);
bankCard(g, 170, 6150, 360);
const bills = cashStack(g, 640, 6420, 26, 230);
g = group(15.9, 'pop', 755, 5880); const bal = digitalMeter(g, 605, 5660, 'balans (misol)'); bal.value.setAttribute('font-size', 54);
const g4 = group(16.4, 'pop', 350, 5890); const ex = bigX(g4, 350, 5890, 0.9);
g = group(18.0, 'pop', 540, 6620); tag(g, 540, 6620, '"to\'lov" o\'rniga', 'HISOB BO\'SHAYDI', 2, 560, 60);
HOOKS.push(t => {
  const k = ease((t - 16.6) / 1.8); const left = Math.round(26 * (1 - k));
  bills.forEach((b, i) => { const gone = i >= left; const fly = clamp((t - 16.6 - (25 - i) * 0.06) / 0.4); b.setAttribute('opacity', gone ? 1 - fly : 1); b.setAttribute('transform', gone ? `translate(${fly * 260} ${-fly * 220}) rotate(${fly * 25} 755 ${6420 - i * 16})` : ''); });
  bal.value.textContent = (Math.round(3000000 * (1 - k) / 1000) * 1000).toLocaleString('ru-RU');
  ex.setAttribute('transform', `translate(350 5890) scale(${0.9 + 0.08 * Math.sin(t * 8)})`);
});

// ===== Scene 5 (cam 7060): rules + CTA =====
g = group(20.4, 'pop', 540, 7290); tag(g, 540, 7290, 'eslab qoling', '3 QOIDA', -2, 380, 84);
g = group(20.9, 'pop', 540, 7620); const shG = glowBlob(g, 540, 7620, 230, 230, '#3ddc84'); const shWrap = el('g', {}, g); shieldIcon(shWrap, 540, 7620, 1.15);
g = group(21.8, 'slideL', 420, 7900); tag(g, 480, 7900, '1', 'FAQAT SAYT ICHIDA YOZING', -2, 760, 50);
g = group(23.0, 'slideR', 640, 8110); tag(g, 600, 8110, '2', 'HAVOLADAN PUL OLINMAYDI', 2, 760, 50);
g = group(24.2, 'slideL', 420, 8320); tag(g, 470, 8320, '3', 'CVV VA SMS KODNI BERMANG', -1, 780, 50);
g = group(25.6, 'pop', 540, 8560); tag(g, 540, 8560, 'tanishlarga yuboring', '@press.sardor.uz', 0, 620, 52, '#2a6df4');
HOOKS.push(t => { shG.setAttribute('opacity', t > 21.1 ? 0.3 + 0.12 * Math.sin(t * 4) : 0); shWrap.setAttribute('transform', `translate(0 ${Math.sin(t * 2.5) * 10})`); });
CAM = [[0, -140], [4.4, -140], [5.2, 1720], [9.6, 1720], [10.4, 3500], [14.6, 3500], [15.4, 5280], [19.8, 5280], [20.6, 7060], [30, 7060]];
start(29.5);
