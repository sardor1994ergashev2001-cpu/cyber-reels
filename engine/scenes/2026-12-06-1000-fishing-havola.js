// Kiberxavfsizlik: fishing (soxta) havola
function fishHook(g, x, y, s = 1) {
  const p = el('g', {}, g);
  el('path', { d: `M0 0 L0 ${60 * s} Q0 ${110 * s} ${-40 * s} ${110 * s} Q${-75 * s} ${110 * s} ${-75 * s} ${70 * s} L${-60 * s} ${80 * s}`, stroke: '#c9d2e0', 'stroke-width': 12 * s, fill: 'none', 'stroke-linecap': 'round', filter: 'url(#sh)', transform: `translate(${x} ${y})` }, p);
  return p;
}
function hacker(g, cx, cy) {
  const p = el('g', {}, g);
  el('path', { d: `M${cx - 120} ${cy + 150} Q${cx - 120} ${cy - 10} ${cx} ${cy - 10} Q${cx + 120} ${cy - 10} ${cx + 120} ${cy + 150} Z`, fill: '#1a1f2b', filter: 'url(#sh)' }, p);
  el('path', { d: `M${cx - 80} ${cy - 20} Q${cx - 85} ${cy - 150} ${cx} ${cy - 150} Q${cx + 85} ${cy - 150} ${cx + 80} ${cy - 20} Q${cx} ${cy + 20} ${cx - 80} ${cy - 20} Z`, fill: '#262c3b' }, p);
  el('ellipse', { cx, cy: cy - 65, rx: 50, ry: 58, fill: '#0b0e14' }, p);
  const eyes = [el('circle', { cx: cx - 20, cy: cy - 70, r: 8, fill: '#ff3b4e' }, p), el('circle', { cx: cx + 20, cy: cy - 70, r: 8, fill: '#ff3b4e' }, p)];
  return { g: p, eyes };
}

// ===== Scene 1 (cam -140) =====
let g = group(0.2, 'pop', 540, 300); tag(g, 540, 300, 'kiberxavfsizlik', 'SOXTA HAVOLA', -2, 640, 96);
g = group(0.7, 'pop', 540, 500); tag(g, 540, 500, '', 'BIR BOSISH — PUL KETADI', 2, 720, 58, '#c62a35');
g = group(1.1, 'drop', 540, 1000); const g1 = g;
shelf(g, 220, 1420, 640);
const p1 = phone(g, 390, 800, 300, 600);
el('rect', { x: p1.x, y: p1.y, width: p1.w, height: p1.h, fill: '#dfe7ef' }, p1.screen);
el('rect', { x: p1.x, y: p1.y, width: p1.w, height: 80, fill: '#ffffff' }, p1.screen);
txt(p1.screen, 540, 885, 'Noma\'lum raqam', 'body', 20, '#1b1b1b');
const b1 = chatBubble(p1.screen, p1.x + 12, 940, p1.w - 24, 'Tabriklaymiz!\nSiz 5 000 000\nso\'m yutdingiz!', false, 24);
const linkBox = el('g', {}, p1.screen);
el('rect', { x: p1.x + 12, y: 1080, width: p1.w - 24, height: 70, rx: 18, fill: '#ffffff', filter: 'url(#sh)' }, linkBox);
const linkT = txt(linkBox, 540, 1124, 'sovga-olish.top', 'body', 22, '#2a6df4');
const linkU = el('rect', { x: 455, y: 1132, width: 170, height: 3, fill: '#2a6df4' }, linkBox);
txt(p1.screen, 540, 1200, '(misol)', 'hand', 30, '#6b7385');
g = group(1.8, 'fade', 540, 600);
const line = el('path', { d: '', stroke: '#c9d2e0', 'stroke-width': 4, fill: 'none' }, g);
const hookG = el('g', {}, g); fishHook(hookG, 0, 0, 1);
const glow1 = glowBlob(g1, 540, 1100, 320, 360, '#ff5a6a');
g = group(2.6, 'pop', 840, 1560); hangTag(g, 830, 1560, 'qarmoq!', 8);
HOOKS.push(t => {
  const sw = Math.sin(t * 2.4) * 10; const hx = 830 + sw, hy = 760 + Math.cos(t * 2.4) * 6;
  line.setAttribute('d', `M830 560 L${hx} ${hy}`);
  hookG.setAttribute('transform', `translate(${hx} ${hy}) rotate(${-sw * 0.6})`);
  const bl = Math.floor(t * 2.5) % 2; linkU.setAttribute('opacity', bl ? 1 : 0.2);
  glow1.setAttribute('opacity', t > 1.5 ? 0.18 + 0.1 * Math.sin(t * 5) : 0);
  const v = t > 1.6 && t < 3.0 ? Math.sin(t * 60) * 5 : 0; p1.g.setAttribute('transform', `translate(${v} 0)`);
});

// ===== Scene 2 (cam 1720): link arrives =====
g = group(5.0, 'pop', 540, 1960); tag(g, 540, 1960, '1-qadam', '"SOVG\'A" XABARI KELADI', -2, 680, 58);
g = group(5.4, 'drop', 540, 2550);
shelf(g, 120, 2870, 840);
const p2 = phone(g, 180, 2250, 300, 600);
el('rect', { x: p2.x, y: p2.y, width: p2.w, height: p2.h, fill: '#dfe7ef' }, p2.screen);
el('rect', { x: p2.x, y: p2.y, width: p2.w, height: 80, fill: '#ffffff' }, p2.screen);
txt(p2.screen, 330, 2335, 'Noma\'lum raqam', 'body', 20, '#1b1b1b');
const dots = el('g', {}, p2.screen);
el('rect', { x: p2.x + 12, y: 2390, width: 110, height: 50, rx: 22, fill: '#fff' }, dots);
const dd = [0, 1, 2].map(i => el('circle', { cx: p2.x + 40 + i * 26, cy: 2415, r: 8, fill: '#9aa3b5' }, dots));
const m1 = chatBubble(p2.screen, p2.x + 12, 2390, p2.w - 24, 'Aksiya! Bugun\noxirgi kun', false, 24);
const m2 = chatBubble(p2.screen, p2.x + 12, 2490, p2.w - 24, 'Sovg\'ani olish\nuchun bosing:', false, 24);
const m3 = chatBubble(p2.screen, p2.x + 12, 2590, p2.w - 24, 'sovga-olish.top', false, 22);
anim(m1, 6.4, 'slideL'); anim(m2, 7.0, 'slideL'); anim(m3, 7.5, 'slideL');
// gift box
g = group(6.0, 'pop', 740, 2700);
const gift = el('g', {}, g);
el('rect', { x: 620, y: 2660, width: 240, height: 210, rx: 10, fill: '#e64b5d', filter: 'url(#sh)' }, gift);
el('rect', { x: 600, y: 2610, width: 280, height: 70, rx: 10, fill: '#ff6676', filter: 'url(#sh)' }, gift);
el('rect', { x: 725, y: 2610, width: 30, height: 260, fill: '#ffd166' }, gift);
el('path', { d: 'M740 2610 q-70 -70 -90 -10 q20 30 90 10 q70 -70 90 -10 q-20 30 -90 10', fill: '#ffd166', stroke: '#e0a92e', 'stroke-width': 4 }, gift);
const q = txt(g, 740, 2560, '?', 'head', 90, '#ffd166');
g = group(8.2, 'pop', 540, 3110); tag(g, 540, 3110, 'shoshiltiradi:', '"BUGUN OXIRGI KUN"', 2, 620, 54, '#c62a35');
HOOKS.push(t => {
  dots.setAttribute('opacity', t > 5.6 && t < 6.4 ? 1 : 0);
  dd.forEach((d, i) => d.setAttribute('cy', 2415 - Math.max(0, Math.sin(t * 10 - i)) * 8));
  const sh = t > 6.4 ? Math.sin(t * 25) * (2 + 2 * Math.sin(t * 3)) : 0;
  gift.setAttribute('transform', `rotate(${sh} 740 2870)`);
  q.setAttribute('transform', `translate(0 ${Math.sin(t * 4) * 10})`);
});

// ===== Scene 3 (cam 3500): fake page =====
g = group(10.2, 'pop', 540, 3740); tag(g, 540, 3740, '2-qadam', 'SOXTA SAHIFA OCHILADI', 2, 680, 58);
g = group(10.6, 'drop', 540, 4300);
shelf(g, 220, 4620, 640);
const p3 = phone(g, 390, 4000, 300, 600);
el('rect', { x: p3.x, y: p3.y, width: p3.w, height: p3.h, fill: '#ffffff' }, p3.screen);
el('rect', { x: p3.x, y: p3.y, width: p3.w, height: 100, fill: '#eef1f6' }, p3.screen);
el('rect', { x: 420, y: 4060, width: 240, height: 42, rx: 21, fill: '#ffffff', stroke: '#ff3b4e', 'stroke-width': 3 }, p3.screen);
txt(p3.screen, 540, 4089, 'sovga-olish.top', 'body', 18, '#c62a35');
el('circle', { cx: 540, cy: 4170, r: 36, fill: '#ffd166' }, p3.screen); txt(p3.screen, 540, 4186, '$', 'head', 44, '#7a5a1e');
txt(p3.screen, 540, 4245, 'Sovg\'ani olish', 'head', 30, '#1b1b1b');
txt(p3.screen, 430, 4290, 'Karta raqami', 'body', 15, '#5b6475', 'start');
el('rect', { x: 425, y: 4300, width: 230, height: 46, rx: 8, fill: 'none', stroke: '#c9d2e0', 'stroke-width': 3 }, p3.screen);
const cardT = txt(p3.screen, 438, 4331, '', 'body', 19, '#1b1b1b', 'start');
txt(p3.screen, 430, 4375, 'Amal muddati', 'body', 15, '#5b6475', 'start');
el('rect', { x: 425, y: 4385, width: 230, height: 46, rx: 8, fill: 'none', stroke: '#c9d2e0', 'stroke-width': 3 }, p3.screen);
const expT = txt(p3.screen, 438, 4416, '', 'body', 19, '#1b1b1b', 'start');
txt(p3.screen, 430, 4460, 'SMS kod', 'body', 15, '#5b6475', 'start');
el('rect', { x: 425, y: 4470, width: 230, height: 46, rx: 8, fill: 'none', stroke: '#c9d2e0', 'stroke-width': 3 }, p3.screen);
const smsT = txt(p3.screen, 438, 4501, '', 'body', 19, '#1b1b1b', 'start');
el('rect', { x: 425, y: 4528, width: 230, height: 40, rx: 10, fill: '#1a8f4c' }, p3.screen); txt(p3.screen, 540, 4556, 'OLISH', 'body', 20, '#fff');
// magnifier over address
g = group(12.6, 'pop', 840, 4090);
const mag = el('g', {}, g);
el('circle', { cx: 840, cy: 4090, r: 80, fill: '#ffffff', opacity: .25, stroke: '#e9c46a', 'stroke-width': 16, filter: 'url(#sh)' }, mag);
el('path', { d: 'M895 4148 L960 4215', stroke: '#8a5a2b', 'stroke-width': 26, 'stroke-linecap': 'round' }, mag);
g = group(12.9, 'pop', 865, 4300); tag(g, 865, 4310, 'manzil', 'SOXTA!', 6, 260, 54, '#c62a35');
g = group(13.4, 'pop', 540, 4800); tag(g, 540, 4800, 'bank sahifasiga', 'O\'XSHATILGAN BO\'LADI', -2, 640, 54);
HOOKS.push(t => {
  const C = '8600 1234 5678 9012';
  cardT.textContent = C.slice(0, Math.round(clamp((t - 11.2) / 1.2) * C.length));
  expT.textContent = '12/28'.slice(0, Math.round(clamp((t - 12.5) / 0.5) * 5));
  smsT.textContent = '4827'.slice(0, Math.round(clamp((t - 13.1) / 0.5) * 4));
  mag.setAttribute('transform', `translate(${Math.sin(t * 2) * 14} ${Math.cos(t * 2.6) * 8})`);
});
g = group(11.0, 'fade', 860, 4480); txt(g, 865, 4480, '(raqamlar misol)', 'hand', 34, '#bcd3ff');

// ===== Scene 4 (cam 5280): data to scammer =====
g = group(15.2, 'pop', 540, 5520); tag(g, 540, 5520, '3-qadam', 'MA\'LUMOT FIRIBGARGA', -2, 660, 60, '#c62a35');
g = group(15.6, 'drop', 540, 6050);
shelf(g, 60, 6400, 960);
const p4 = phone(g, 100, 5880, 250, 500);
el('rect', { x: p4.x, y: p4.y, width: p4.w, height: p4.h, fill: '#ffffff' }, p4.screen);
txt(p4.screen, 225, 6060, 'Yuborilmoqda...', 'body', 18, '#5b6475');
el('rect', { x: p4.x + 12, y: 6110, width: p4.w - 24, height: 135, rx: 16, fill: '#2a6df4' }, p4.screen); el('rect', { x: p4.x + 30, y: 6140, width: 44, height: 34, rx: 6, fill: '#e9c46a' }, p4.screen); txt(p4.screen, p4.x + 30, 6222, '**** 9012', 'body', 22, '#fff', 'start');
const hk = hacker(g, 820, 6250);
const fl = cable('M350 6130 C 500 6000, 600 6000, 720 6130', 16.0, '#ff5a6a');
const pk = [0, 1, 2].map(i => { const c = el('g', {}, g); el('rect', { x: -26, y: -18, width: 52, height: 36, rx: 6, fill: '#ffd166', filter: 'url(#sh)' }, c); el('rect', { x: -16, y: -6, width: 14, height: 11, rx: 2, fill: '#b8923e' }, c); return c; });
g = group(16.6, 'pop', 545, 5800); const bal = digitalMeter(g, 395, 5660, 'kartada (misol)'); bal.value.setAttribute('font-size', 56);
g = group(18.4, 'pop', 540, 6580); tag(g, 540, 6580, 'bir necha daqiqada', 'KARTA BO\'SHAYDI', 2, 560, 58, '#c62a35');
HOOKS.push(t => {
  pk.forEach((c, i) => { const u = ((t - 16.3 - i * 0.45) % 1.35) / 1.35; const on = t > 16.3 + i * 0.45; const x = 350 + 370 * u, y = 6130 - Math.sin(u * Math.PI) * 120; c.setAttribute('transform', `translate(${x} ${y})`); c.setAttribute('opacity', on ? Math.sin(u * Math.PI) : 0); });
  hk.eyes.forEach(e => e.setAttribute('opacity', 0.5 + 0.5 * Math.abs(Math.sin(t * 3))));
  const k = ease((t - 17.0) / 2.2);
  bal.value.textContent = (Math.round(3000000 * (1 - k) / 1000) * 1000).toLocaleString('ru-RU');
  bal.value.setAttribute('fill', k > 0.95 ? '#a3121f' : '#22301f');
});

// ===== Scene 5 (cam 7060): rules + CTA =====
g = group(20.4, 'pop', 540, 7290); tag(g, 540, 7290, 'eslab qoling', '3 QOIDA', -2, 400, 84);
g = group(20.9, 'pop', 540, 7600); const shG = glowBlob(g, 540, 7600, 230, 230, '#3ddc84'); shieldIcon(g, 540, 7600, 1.2);
g = group(21.8, 'slideL', 420, 7900); tag(g, 470, 7900, '1', 'NOTANISH HAVOLANI BOSMANG', -2, 800, 48);
g = group(23.0, 'slideR', 640, 8110); tag(g, 610, 8110, '2', 'SAYT MANZILINI TEKSHIRING', 2, 780, 48);
g = group(24.2, 'slideL', 420, 8320); tag(g, 480, 8320, '3', 'SMS KODNI HECH QAYERGA YOZMANG', -1, 860, 44);
g = group(25.6, 'pop', 540, 8560); tag(g, 540, 8560, 'yaqinlaringizga yuboring', '@press.sardor.uz', 0, 620, 52, '#2a6df4');
HOOKS.push(t => shG.setAttribute('opacity', t > 21.0 ? 0.3 + 0.1 * Math.sin(t * 4) : 0));
CAM = [[0, -140], [4.4, -140], [5.2, 1720], [9.6, 1720], [10.4, 3500], [14.6, 3500], [15.4, 5280], [19.8, 5280], [20.6, 7060], [30, 7060]];
start(29.5);
