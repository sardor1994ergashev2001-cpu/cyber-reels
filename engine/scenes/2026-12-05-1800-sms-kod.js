// Kiberxavfsizlik: SMS kod so'rashsa — firibgar
// Scene 1 (world 0..1700): title + ringing phone
let g = group(0.2, 'pop', 540, 300); tag(g, 540, 300, 'kiberxavfsizlik', 'SMS KODNI', -2, 600, 100);
g = group(0.7, 'pop', 540, 490); tag(g, 540, 490, '', 'SO\'RASHSA — FIRIBGAR!', 2, 700, 62, '#c62a35');
g = group(1.1, 'drop', 540, 1000);
shelf(g, 220, 1420, 640);
const ph = phone(g, 390, 800, 300, 600);
const call = el('g', {}, ph.screen);
el('rect', { x: ph.x, y: ph.y, width: ph.w, height: ph.h, fill: '#1c2a44' }, call);
el('circle', { cx: 540, cy: 960, r: 62, fill: '#3b5a8c' }, call); txt(call, 540, 985, '?', 'head', 72, '#fff');
txt(call, 540, 1080, '"BANK"', 'head', 44, '#fff'); txt(call, 540, 1120, 'kiruvchi qo\'ng\'iroq', 'body', 22, '#9fb3d1');
el('circle', { cx: 470, cy: 1290, r: 38, fill: '#ff3b4e' }, call); el('circle', { cx: 610, cy: 1290, r: 38, fill: '#2ecc71' }, call);
const ringGlow = glowBlob(g, 540, 1100, 330, 380, '#ff5a6a');
const waves = []; for (let i = 0; i < 3; i++) waves.push(el('path', { d: `M${720 + i * 30} ${980 - i * 20} q${30 + i * 10} 60 0 ${120 + i * 40}`, stroke: '#ffd166', 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round', opacity: 0 }, g));
g = group(2.4, 'pop', 250, 1560); hangTag(g, 260, 1560, 'tanish?', -10);
HOOKS.push(t => {
  const ring = t > 1.6 && t < 4.0; const sh = ring ? Math.sin(t * 60) * 6 : 0;
  ph.g.setAttribute('transform', `rotate(${sh * 0.4} 540 1100) translate(${sh} 0)`);
  ringGlow.setAttribute('opacity', ring ? 0.28 + 0.12 * Math.sin(t * 8) : 0.0);
  waves.forEach((w, i) => { const ph2 = ((t * 2 - i * 0.3) % 1 + 1) % 1; w.setAttribute('opacity', ring ? (1 - ph2) : 0) });
});
// Scene 2 (world 1800..3500): SMS code arrives
g = group(4.6, 'pop', 540, 1950); tag(g, 540, 1950, '1-qadam', 'SIZGA SMS KOD KELADI', -2, null, 58);
g = group(5.0, 'drop', 400, 2550);
shelf(g, 120, 2950, 560);
const ph2 = phone(g, 250, 2330, 300, 600);
el('rect', { x: ph2.x, y: ph2.y, width: ph2.w, height: ph2.h, fill: '#eef2f7' }, ph2.screen);
el('rect', { x: ph2.x, y: ph2.y, width: ph2.w, height: 90, fill: '#2a6df4' }, ph2.screen); txt(ph2.screen, 400, 2420, 'BANK', 'head', 36, '#fff');
const sms = chatBubble(ph2.screen, ph2.x + 14, 2460, ph2.w - 28, 'Tasdiqlash\nkodi: 4827\nHech kimga\naytmang!', false, 27);
anim(sms, 5.7, 'slideL');
g = group(6.4, 'pop', 840, 2620); padlock(g, 840, 2620, 1.1);
g = group(7.0, 'pop', 830, 2880); tag(g, 830, 2890, 'bu kod —', 'HISOB KALITI', 3, 380, 52);
// Scene 3 (world 3600..5200): scammer asks, money leaves
g = group(9.6, 'pop', 540, 3750); tag(g, 540, 3750, '2-qadam', '"KODNI AYTING-CHI?"', 2, null, 58, '#c62a35');
g = group(10.1, 'drop', 540, 4300);
shelf(g, 150, 4640, 780);
const card = bankCard(g, 200, 4380, 340);
const bills = cashStack(g, 640, 4640, 26, 230); card.setAttribute('transform','translate(0 0)');
g = group(10.8, 'pop', 410, 4250); warnSign(g, 410, 4250, 0.75);
const lossTag = group(12.4, 'pop', 540, 4850); tag(lossTag, 540, 4860, 'kodni aytsangiz', 'PUL KETADI', -3, 420, 64, '#c62a35');
g = group(10.6, 'pop', 755, 4120); const bal = digitalMeter(g, 605, 3900, 'balans (misol)'); bal.value.setAttribute('font-size', 54);
HOOKS.push(t => { const k = ease((t - 11.3) / 1.6); const left = Math.round(26 * (1 - k));
  bills.forEach((b, i) => { const gone = i >= left; const fly = clamp((t - 11.3 - (25 - i) * 0.06) / 0.4); b.setAttribute('opacity', gone ? 1 - fly : 1); b.setAttribute('transform', gone ? `translate(${fly * 260} ${-fly * 200}) rotate(${fly * 25} 755 ${4640 - i * 16})` : '') });
  bal.value.textContent = (Math.round(5000000 * (1 - k) / 1000) * 1000).toLocaleString('ru-RU'); });
// Scene 4 (world 5300..7000): rules + shield
g = group(15.0, 'pop', 540, 5420); tag(g, 540, 5420, 'eslab qoling', '3 QOIDA', -2, 380, 80);
g = group(15.6, 'pop', 540, 5800); const shG = glowBlob(g, 540, 5800, 260, 260, '#3ddc84'); shieldIcon(g, 540, 5800, 1.3);
g = group(16.4, 'slideL', 300, 6130); tag(g, 330, 6130, '1', 'BANK KOD SO\'RAMAYDI', -2, 620, 52);
g = group(17.6, 'slideR', 700, 6330); tag(g, 700, 6330, '2', 'QO\'NG\'IROQNI UZING', 2, 600, 52);
g = group(18.8, 'slideL', 420, 6560); tag(g, 470, 6560, '3', 'BANKKA O\'ZINGIZ QO\'NG\'IROQ QILING', -1, 800, 46);
HOOKS.push(t => shG.setAttribute('opacity', t > 15.8 ? 0.3 + 0.1 * Math.sin(t * 4) : 0));
// Scene 5: CTA
g = group(21.8, 'pop', 540, 6820); tag(g, 540, 6830, 'bu videoni', 'OTA-ONANGIZGA YUBORING', 2, 760, 54);
g = group(22.6, 'pop', 540, 7010); tag(g, 540, 7010, '', '@press.sardor.uz', 0, 520, 50);
CAM = [[0, -140], [4.0, -140], [4.9, 1720], [9.2, 1720], [10.0, 3500], [14.4, 3500], [15.2, 5180], [21.2, 5180], [22.0, 5400], [27, 5420]];
start(27);
