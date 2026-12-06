// Texnika qanday ishlaydi: muzlatgich
function snowflake(g, cx, cy, r, color = '#dff3ff') {
  const p = el('g', { transform: `translate(${cx} ${cy})` }, g);
  for (let i = 0; i < 3; i++) el('path', { d: `M0 ${-r} L0 ${r} M${-r * .3} ${-r * .75} L0 ${-r * .5} L${r * .3} ${-r * .75} M${-r * .3} ${r * .75} L0 ${r * .5} L${r * .3} ${r * .75}`, stroke: color, 'stroke-width': Math.max(3, r / 6), 'stroke-linecap': 'round', fill: 'none', transform: `rotate(${i * 60})` }, p);
  return p;
}
function thermo(g, x, y, h) { // bulb at bottom (x,y)
  const p = el('g', {}, g);
  el('rect', { x: x - 22, y: y - h, width: 44, height: h, rx: 22, fill: '#f4efe3', filter: 'url(#sh)' }, p);
  el('circle', { cx: x, cy: y, r: 38, fill: '#f4efe3', filter: 'url(#sh)' }, p);
  const bulb = el('circle', { cx: x, cy: y, r: 27, fill: '#e63946' }, p);
  const col = el('rect', { x: x - 10, y: y - 40, width: 20, height: 40, rx: 10, fill: '#e63946' }, p);
  for (let i = 1; i < 6; i++) el('rect', { x: x + 12, y: y - 40 - i * (h - 60) / 6, width: 14, height: 4, fill: '#9a917f' }, p);
  return { g: p, bulb, col, set(k, c) { const hh = 40 + k * (h - 70); col.setAttribute('y', y - hh); col.setAttribute('height', hh); col.setAttribute('fill', c); bulb.setAttribute('fill', c) } };
}
function fridgeBody(g, x, y, w, h) {
  el('rect', { x, y, width: w, height: h, rx: 28, fill: '#e9eef3', filter: 'url(#sh)' }, g);
  el('rect', { x: x + 6, y: y + 6, width: 18, height: h - 12, rx: 9, fill: '#ffffff', opacity: .7 }, g);
}

// ===== Scene 1 (cam -140): title + fridge =====
let g = group(0.2, 'pop', 540, 290); tag(g, 540, 290, 'texnika qanday ishlaydi', 'MUZLATGICH', -2, 640, 100);
g = group(0.7, 'pop', 540, 490); tag(g, 540, 490, '', 'SOVUQNI QAYERDAN OLADI?', 2, 720, 58, '#2a6df4');
g = group(1.1, 'drop', 540, 1050); const g1 = g;
shelf(g, 190, 1460, 700);
const fx = 370, fy = 700, fw = 340, fh = 760;
const glow1 = glowBlob(g, 540, 1080, 300, 380, '#7fd3ff');
el('rect', { x: fx, y: fy, width: fw, height: fh, rx: 28, fill: '#cfd8e2', filter: 'url(#sh)' }, g);
el('rect', { x: fx + 18, y: fy + 18, width: fw - 36, height: fh - 36, rx: 18, fill: '#eaf7ff' }, g);
const inner = el('g', {}, g);
for (let i = 1; i < 4; i++) el('rect', { x: fx + 18, y: fy + i * 175, width: fw - 36, height: 8, fill: '#bfe3f7' }, inner);
el('rect', { x: 410, y: 820, width: 70, height: 50, rx: 8, fill: '#ffb703' }, inner); el('circle', { cx: 560, cy: 840, r: 30, fill: '#e63946' }, inner); el('circle', { cx: 620, cy: 850, r: 22, fill: '#8ac926' }, inner);
el('rect', { x: 420, y: 960, width: 46, height: 100, rx: 10, fill: '#ffffff', stroke: '#9bc8e6', 'stroke-width': 4 }, inner); el('rect', { x: 500, y: 990, width: 120, height: 70, rx: 10, fill: '#f4a261' }, inner);
const flakes1 = []; for (let i = 0; i < 6; i++) flakes1.push(snowflake(g, 0, 0, 18 + (i % 3) * 6));
const door = el('g', {}, g);
fridgeBody(door, fx, fy, fw, 260); fridgeBody(door, fx, fy + 272, fw, fh - 272);
el('rect', { x: fx + fw - 50, y: fy + 150, width: 16, height: 90, rx: 8, fill: '#9aa6b4' }, door); el('rect', { x: fx + fw - 50, y: fy + 300, width: 16, height: 130, rx: 8, fill: '#9aa6b4' }, door);
g = group(2.4, 'pop', 250, 1600); hangTag(g, 250, 1600, '+4 °C', -8);
HOOKS.push(t => {
  const o = easeIO(clamp((t - 1.8) / 0.7)) * (1 - easeIO(clamp((t - 4.0) / 0.4)));
  door.setAttribute('transform', `translate(${fx} 0) scale(${1 - 0.86 * o} 1) translate(${-fx} 0)`);
  glow1.setAttribute('opacity', 0.35 * o);
  flakes1.forEach((f, i) => { const u = ((t * 0.5 + i / 6) % 1); f.setAttribute('transform', `translate(${430 + (i * 47) % 200 + Math.sin(t * 2 + i) * 15} ${720 + u * 640}) rotate(${t * 60 + i * 30})`); f.setAttribute('opacity', o * Math.sin(u * Math.PI)); });
});

// ===== Scene 2 (cam 1720): compressor =====
g = group(5.0, 'pop', 540, 1960); tag(g, 540, 1960, '1-qadam', 'KOMPRESSOR GAZNI SIQADI', -2, 720, 56);
g = group(5.4, 'drop', 480, 2600);
shelf(g, 120, 2900, 720);
// compressor dome
el('rect', { x: 220, y: 2820, width: 420, height: 80, rx: 14, fill: '#2b2f38', filter: 'url(#sh)' }, g);
el('path', { d: 'M240 2830 L240 2420 Q240 2300 430 2300 Q620 2300 620 2420 L620 2830 Z', fill: '#3a404c', filter: 'url(#sh)' }, g);
el('path', { d: 'M270 2440 Q275 2335 400 2325', stroke: '#5a6272', 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round' }, g);
// cutaway cylinder
el('rect', { x: 320, y: 2400, width: 220, height: 380, rx: 12, fill: '#c7ccd5', stroke: '#1f232b', 'stroke-width': 8 }, g);
const gasArea = el('rect', { x: 328, y: 2408, width: 204, height: 200, fill: '#ffd6a5' }, g);
const piston = el('g', {}, g);
el('rect', { x: 328, y: 0, width: 204, height: 60, rx: 6, fill: '#6c7586' }, piston); el('rect', { x: 418, y: 60, width: 24, height: 160, fill: '#4b5260' }, piston);
const mol = []; for (let i = 0; i < 12; i++) mol.push(el('circle', { r: 11, fill: '#ff7b54' }, g));
el('path', { d: 'M430 2400 L430 2300', stroke: '#1f232b', 'stroke-width': 0 }, g);
const th = thermo(g, 790, 2700, 360);
g = group(6.2, 'pop', 790, 2230); tag(g, 790, 2230, 'gaz (freon)', 'QIZIYDI', 3, 340, 58, '#c62a35');
g = group(8.0, 'pop', 540, 3110); tag(g, 540, 3110, 'muzlatgichning', '"YURAGI" — KOMPRESSOR', -2, 660, 54);
HOOKS.push(t => {
  const s = (Math.sin(t * 6) + 1) / 2; const py = 2420 + s * 150; // piston top
  piston.setAttribute('transform', `translate(0 ${py})`);
  gasArea.setAttribute('y', 2408); gasArea.setAttribute('height', py - 2408);
  mol.forEach((m, i) => { const a = i * 2.3 + t * (3 + i % 3); m.setAttribute('cx', 345 + ((i * 37) % 170) + Math.sin(a) * 10); m.setAttribute('cy', 2420 + ((i * 53) % 100) / 100 * Math.max(10, py - 2440) + Math.cos(a) * 6); });
  const k = clamp((t - 5.8) / 2.5); th.set(k * 0.85, k > 0.3 ? '#e63946' : '#f08a5d');
});

// ===== Scene 3 (cam 3500): condenser =====
g = group(10.2, 'pop', 540, 3740); tag(g, 540, 3740, '2-qadam', 'ORQADAN ISSIQLIK CHIQADI', 2, 740, 56);
g = group(10.6, 'drop', 540, 4300);
shelf(g, 190, 4640, 700);
el('rect', { x: 300, y: 3950, width: 480, height: 690, rx: 20, fill: '#2b2f38', opacity: .35 }, g);
let d = 'M340 4000'; for (let i = 0; i < 9; i++) { const y = 4000 + i * 66; d += i % 2 ? ` L340 ${y} L340 ${y + 66}` : ` L740 ${y} L740 ${y + 66}`; }
for (let i = 0; i < 7; i++) el('rect', { x: 360 + i * 58, y: 3980, width: 8, height: 640, fill: '#6c7586' }, g);
const coil = el('path', { d, stroke: '#1d2029', 'stroke-width': 20, fill: 'none', 'stroke-linejoin': 'round' }, g);
const coilFlow = el('path', { d, stroke: '#ff7b54', 'stroke-width': 10, fill: 'none', 'stroke-dasharray': '6 30', 'stroke-linecap': 'round', filter: 'url(#glow)' }, g);
const waves = []; for (let i = 0; i < 5; i++) waves.push(el('path', { d: 'M0 0 q20 -30 0 -60 q-20 -30 0 -60', stroke: '#ff9f6e', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }, g));
g = group(12.4, 'pop', 880, 4300); hangTag(g, 880, 4300, 'iliq', 10);
g = group(13.0, 'pop', 540, 4800); tag(g, 540, 4800, 'gaz soviydi va', 'SUYUQLIKKA AYLANADI', -2, 620, 56);
HOOKS.push(t => {
  coilFlow.setAttribute('stroke-dashoffset', -t * 120);
  const c = clamp((t - 11.0) / 3.0); coilFlow.setAttribute('stroke', c < 0.5 ? '#ff7b54' : '#ffb38a');
  waves.forEach((w, i) => { const u = ((t * 0.7 + i / 5) % 1); w.setAttribute('transform', `translate(${380 + i * 80} ${4000 - u * 60})`); w.setAttribute('opacity', t > 11 ? Math.sin(u * Math.PI) * 0.9 : 0); });
});

// ===== Scene 4 (cam 5280): evaporator inside =====
g = group(15.2, 'pop', 540, 5520); tag(g, 540, 5520, '3-qadam', 'ICHKARIDA SOVUQ BO\'LADI', -2, 700, 58, '#2a6df4');
g = group(15.6, 'drop', 480, 6050);
shelf(g, 100, 6400, 760);
el('rect', { x: 160, y: 5740, width: 520, height: 660, rx: 24, fill: '#cfd8e2', filter: 'url(#sh)' }, g);
el('rect', { x: 182, y: 5762, width: 476, height: 616, rx: 14, fill: '#e3f4ff' }, g);
const glow4 = glowBlob(g, 420, 6060, 260, 300, '#7fd3ff');
let d2 = 'M210 5800'; for (let i = 0; i < 4; i++) { const y = 5800 + i * 40; d2 += i % 2 ? ` L210 ${y} L210 ${y + 40}` : ` L630 ${y} L630 ${y + 40}`; }
el('path', { d: d2, stroke: '#7aa7d6', 'stroke-width': 16, fill: 'none', 'stroke-linejoin': 'round' }, g);
const coldFlow = el('path', { d: d2, stroke: '#dff3ff', 'stroke-width': 8, fill: 'none', 'stroke-dasharray': '6 26', 'stroke-linecap': 'round', filter: 'url(#glow)' }, g);
el('rect', { x: 182, y: 6080, width: 476, height: 10, fill: '#bfe3f7' }, g);
el('rect', { x: 220, y: 5990, width: 90, height: 90, rx: 10, fill: '#ffffff', stroke: '#9bc8e6', 'stroke-width': 5 }, g); el('circle', { cx: 420, cy: 6040, r: 40, fill: '#e63946' }, g); el('circle', { cx: 520, cy: 6050, r: 30, fill: '#8ac926' }, g);
el('rect', { x: 230, y: 6250, width: 160, height: 90, rx: 12, fill: '#f4a261' }, g); el('rect', { x: 430, y: 6200, width: 60, height: 140, rx: 14, fill: '#9bd1ff', opacity: .8 }, g);
const heat = []; for (let i = 0; i < 4; i++) heat.push(el('circle', { r: 12, fill: '#ff9f6e' }, g));
const flakes4 = []; for (let i = 0; i < 5; i++) flakes4.push(snowflake(g, 0, 0, 22));
const th4 = thermo(g, 830, 6250, 380);
const tval = txt(g, 830, 5840, '', 'head', 54, '#ffffff');
g = group(17.6, 'pop', 540, 6590); tag(g, 540, 6590, 'suyuqlik bug\'lanib', 'ISSIQLIKNI YUTADI', 2, 620, 58);
HOOKS.push(t => {
  coldFlow.setAttribute('stroke-dashoffset', -t * 90);
  const k = clamp((t - 16.0) / 3.0);
  th4.set(0.8 - k * 0.65, k > 0.5 ? '#3a86ff' : '#e63946');
  tval.textContent = t > 15.8 ? `+${Math.round(20 - 16 * k)} °C` : '';
  glow4.setAttribute('opacity', 0.35 * k);
  heat.forEach((h, i) => { const u = ((t * 0.8 + i / 4) % 1); h.setAttribute('cx', 260 + i * 110); h.setAttribute('cy', 6200 - u * 330); h.setAttribute('opacity', (1 - k) * Math.sin(u * Math.PI)); });
  flakes4.forEach((f, i) => { const u = ((t * 0.4 + i / 5) % 1); f.setAttribute('transform', `translate(${230 + i * 95 + Math.sin(t + i) * 12} ${5860 + u * 480}) rotate(${t * 50 + i * 20})`); f.setAttribute('opacity', k * Math.sin(u * Math.PI)); });
});

// ===== Scene 5 (cam 7060): tips + CTA =====
g = group(20.4, 'pop', 540, 7290); tag(g, 540, 7290, 'foydali maslahat', 'TOK TEJASH UCHUN', -2, 600, 74);
g = group(20.9, 'pop', 540, 7610); const bolt = el('g', {}, g); const bGlow = glowBlob(g, 540, 7610, 180, 180, '#ffd166');
el('path', { d: 'M570 7470 L470 7640 L535 7640 L505 7760 L615 7580 L548 7580 Z', fill: '#ffd166', stroke: '#c9932a', 'stroke-width': 8, 'stroke-linejoin': 'round', filter: 'url(#sh)' }, bolt);
g = group(21.8, 'slideL', 420, 7900); tag(g, 480, 7900, '1', 'ORQASIDA BO\'SH JOY QOLDIRING', -2, 820, 48);
g = group(23.0, 'slideR', 640, 8110); tag(g, 600, 8110, '2', 'ISSIQ OVQAT QO\'YMANG', 2, 640, 52);
g = group(24.2, 'slideL', 420, 8320); tag(g, 470, 8320, '3', 'ESHIKNI OCHIQ QOLDIRMANG', -1, 740, 50);
g = group(25.6, 'pop', 540, 8560); tag(g, 540, 8560, 'foydali bo\'lsa — ulashing', '@press.sardor.uz', 0, 620, 52, '#2a6df4');
HOOKS.push(t => { bGlow.setAttribute('opacity', t > 21 ? 0.3 + 0.12 * Math.sin(t * 6) : 0); bolt.setAttribute('transform', `rotate(${Math.sin(t * 3) * 4} 540 7610)`); });
CAM = [[0, -140], [4.4, -140], [5.2, 1720], [9.6, 1720], [10.4, 3500], [14.6, 3500], [15.4, 5280], [19.8, 5280], [20.6, 7060], [30, 7060]];
start(29.5);
