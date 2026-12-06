// Texnika qanday ishlaydi: mikroto'lqinli pech
function waterMol(g, s = 1) { // O red, two H white; returns group positioned via transform
  const p = el('g', {}, g);
  el('line', { x1: 0, y1: 0, x2: -52 * s, y2: 40 * s, stroke: '#dfe6ee', 'stroke-width': 12 * s }, p);
  el('line', { x1: 0, y1: 0, x2: 52 * s, y2: 40 * s, stroke: '#dfe6ee', 'stroke-width': 12 * s }, p);
  el('circle', { cx: 0, cy: 0, r: 44 * s, fill: '#e63946', filter: 'url(#sh)' }, p);
  el('circle', { cx: -12 * s, cy: -14 * s, r: 12 * s, fill: '#ff8a93', opacity: .7 }, p);
  el('circle', { cx: -52 * s, cy: 40 * s, r: 28 * s, fill: '#f4f7fb', filter: 'url(#sh)' }, p);
  el('circle', { cx: 52 * s, cy: 40 * s, r: 28 * s, fill: '#f4f7fb', filter: 'url(#sh)' }, p);
  return p;
}
function thermo(g, x, y, h) {
  const p = el('g', {}, g);
  el('rect', { x: x - 22, y: y - h, width: 44, height: h, rx: 22, fill: '#f4efe3', filter: 'url(#sh)' }, p);
  el('circle', { cx: x, cy: y, r: 38, fill: '#f4efe3', filter: 'url(#sh)' }, p);
  const bulb = el('circle', { cx: x, cy: y, r: 27, fill: '#3a86ff' }, p);
  const col = el('rect', { x: x - 10, y: y - 40, width: 20, height: 40, rx: 10, fill: '#3a86ff' }, p);
  for (let i = 1; i < 6; i++) el('rect', { x: x + 12, y: y - 40 - i * (h - 60) / 6, width: 14, height: 4, fill: '#9a917f' }, p);
  return { set(k, c) { const hh = 40 + k * (h - 70); col.setAttribute('y', y - hh); col.setAttribute('height', hh); col.setAttribute('fill', c); bulb.setAttribute('fill', c) } };
}
function steam(g, n) { const a = []; for (let i = 0; i < n; i++) a.push(el('path', { d: 'M0 0 q22 -30 0 -60 q-22 -30 0 -60', stroke: '#ffffff', 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round', opacity: 0 }, g)); return a }

// ===== Scene 1 (cam -140): title + microwave =====
let g = group(0.2, 'pop', 540, 290); tag(g, 540, 290, 'texnika qanday ishlaydi', 'MIKROTO\'LQINLI PECH', -2, 820, 84);
g = group(0.7, 'pop', 540, 490); tag(g, 540, 490, '', 'OVQATNI QANDAY ISITADI?', 2, 720, 58, '#c62a35');
g = group(1.1, 'drop', 540, 1100);
shelf(g, 120, 1400, 840);
const mx = 170, my = 880, mw = 740, mh = 520;
el('rect', { x: mx, y: my, width: mw, height: mh, rx: 30, fill: '#e3e7ec', filter: 'url(#sh)' }, g);
el('rect', { x: mx + 8, y: my + 8, width: mw - 16, height: 20, rx: 10, fill: '#ffffff', opacity: .7 }, g);
// window
const wx = mx + 40, wy = my + 50, ww = 470, wh = 410;
el('rect', { x: wx, y: wy, width: ww, height: wh, rx: 18, fill: '#1b1f27' }, g);
const ovenLight = el('rect', { x: wx + 10, y: wy + 10, width: ww - 20, height: wh - 20, rx: 12, fill: '#ffb347', opacity: 0 }, g);
el('ellipse', { cx: wx + ww / 2, cy: wy + wh - 70, rx: 180, ry: 34, fill: '#c9d4de', opacity: .9 }, g);
const bowl1 = el('g', {}, g);
el('path', { d: 'M-110 0 L110 0 Q100 95 0 100 Q-100 95 -110 0 Z', fill: '#2a9d8f', filter: 'url(#sh)' }, bowl1);
el('ellipse', { cx: 0, cy: 0, rx: 110, ry: 24, fill: '#f4a261' }, bowl1);
el('ellipse', { cx: -30, cy: -4, rx: 30, ry: 8, fill: '#ffd6a5' }, bowl1);
const steam1 = steam(g, 3);
for (let i = 0; i < 6; i++) el('line', { x1: wx + 30 + i * 80, y1: wy + 14, x2: wx + 30 + i * 80, y2: wy + wh - 14, stroke: '#000', 'stroke-width': 1.5, opacity: .12 }, g);
el('rect', { x: wx, y: wy, width: ww, height: wh, rx: 18, fill: 'none', stroke: '#9aa6b4', 'stroke-width': 10 }, g);
// control panel
const px = mx + 540;
el('rect', { x: px, y: wy, width: 160, height: 120, rx: 12, fill: '#141a12' }, g);
const timer = txt(g, px + 80, wy + 82, '0:30', 'head', 58, '#7CFC7C');
for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) el('rect', { x: px + 12 + c * 50, y: wy + 150 + r * 50, width: 38, height: 38, rx: 8, fill: '#c3cad3' }, g);
el('circle', { cx: px + 80, cy: wy + 345, r: 45, fill: '#9aa6b4', filter: 'url(#sh)' }, g);
el('rect', { x: px + 74, y: wy + 304, width: 12, height: 32, rx: 6, fill: '#4b5260' }, g);
g = group(2.4, 'pop', 820, 740); tag(g, 820, 740, 'taymer', '30 SONIYA', 6, 320, 50, '#2a6df4');
HOOKS.push(t => {
  const on = t > 1.7;
  ovenLight.setAttribute('opacity', on ? 0.55 + 0.08 * Math.sin(t * 7) : 0);
  const a = on ? (t - 1.7) * 1.4 : 0;
  bowl1.setAttribute('transform', `translate(${wx + ww / 2 + Math.sin(a) * 95} ${wy + wh - 120}) scale(${0.9 + 0.1 * Math.cos(a)} 1)`);
  timer.textContent = '0:' + String(Math.max(0, 30 - Math.floor(Math.max(0, t - 1.7) * 7))).padStart(2, '0');
  steam1.forEach((s, i) => { const u = ((t * 0.6 + i / 3) % 1); s.setAttribute('transform', `translate(${wx + ww / 2 - 60 + i * 60 + Math.sin(a) * 95} ${wy + wh - 140 - u * 60}) scale(.8)`); s.setAttribute('opacity', t > 2.5 ? Math.sin(u * Math.PI) * 0.8 : 0); });
});

// ===== Scene 2 (cam 1720): magnetron =====
g = group(5.0, 'pop', 540, 1960); tag(g, 540, 1960, '1-qadam', 'MAGNETRON TO\'LQIN BERADI', -2, 760, 56);
g = group(5.4, 'drop', 540, 2600);
shelf(g, 100, 2900, 880);
// magnetron body with cooling fins
const mgx = 160, mgy = 2440;
el('rect', { x: mgx, y: mgy + 40, width: 280, height: 420, rx: 16, fill: '#3a404c', filter: 'url(#sh)' }, g);
for (let i = 0; i < 9; i++) el('rect', { x: mgx - 20, y: mgy + 70 + i * 42, width: 320, height: 18, rx: 6, fill: '#aeb6c2' }, g);
el('rect', { x: mgx + 90, y: mgy - 40, width: 100, height: 90, rx: 12, fill: '#c9932a', filter: 'url(#sh)' }, g);
const core = el('circle', { cx: mgx + 140, cy: mgy - 50, r: 26, fill: '#ffd166', filter: 'url(#glow)' }, g);
// waveguide
el('rect', { x: mgx + 280, y: mgy + 150, width: 560, height: 190, rx: 14, fill: '#8a94a3', opacity: .35 }, g);
el('rect', { x: mgx + 280, y: mgy + 150, width: 560, height: 190, rx: 14, fill: 'none', stroke: '#c3cad3', 'stroke-width': 8 }, g);
const wavesM = []; for (let i = 0; i < 3; i++) wavesM.push(el('path', { d: '', stroke: ['#ff7b54', '#ffd166', '#7fd3ff'][i], 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round', filter: 'url(#glow)' }, g));
el('rect', { x: mgx + 30, y: mgy + 470, width: 220, height: 0 }, g);
g = group(6.4, 'pop', 780, 2260); tag(g, 780, 2260, 'chastota', '2,45 GGs', -5, 320, 56, '#c62a35');
g = group(7.8, 'pop', 540, 3110); tag(g, 540, 3110, 'ko\'zga ko\'rinmas', 'RADIO TO\'LQINLAR', 2, 600, 60, '#2a6df4');
HOOKS.push(t => {
  core.setAttribute('opacity', t > 5.8 ? 0.6 + 0.4 * Math.sin(t * 20) : 0);
  const k = clamp((t - 6.0) / 1.2);
  wavesM.forEach((w, i) => {
    let d = ''; const x0 = mgx + 300, len = 520 * k, yc = mgy + 245 + (i - 1) * 40;
    for (let x = 0; x <= len; x += 8) d += (x ? ' L' : 'M') + (x0 + x) + ' ' + (yc + Math.sin(x / 28 - t * 9 + i) * 28);
    w.setAttribute('d', d || 'M0 0'); w.setAttribute('opacity', k > 0 ? 0.9 : 0);
  });
});

// ===== Scene 3 (cam 3500): water molecules spin =====
g = group(10.2, 'pop', 540, 3740); tag(g, 540, 3740, '2-qadam', 'SUV MOLEKULASI AYLANADI', 2, 760, 56);
g = group(10.6, 'fade', 540, 4300);
const glow3 = glowBlob(g, 540, 4300, 420, 320, '#4cc9f0');
el('rect', { x: 110, y: 3960, width: 860, height: 640, rx: 40, fill: '#0e2a52', opacity: .55, filter: 'url(#sh)' }, g);
el('circle', { cx: 540, cy: 4280, r: 300, fill: '#2a6df4', opacity: .12 }, g);
const wave3 = el('path', { d: '', stroke: '#ffd166', 'stroke-width': 8, fill: 'none', opacity: .7, filter: 'url(#glow)' }, g);
const mols = []; const mpos = [[300, 4120], [540, 4080], [780, 4140], [380, 4380], [660, 4400], [520, 4250], [250, 4500], [830, 4470]];
mpos.forEach((p, i) => mols.push({ g: waterMol(g, i === 5 ? 1.25 : 0.85), x: p[0], y: p[1] }));
g = group(11.6, 'pop', 860, 3990); hangTag(g, 860, 3990, 'H₂O', 10);
g = group(13.0, 'pop', 540, 4800); tag(g, 540, 4800, 'sekundiga', 'MILLIARDLAB MARTA', -2, 640, 60, '#c62a35');
HOOKS.push(t => {
  glow3.setAttribute('opacity', t > 10.8 ? 0.25 + 0.1 * Math.sin(t * 5) : 0);
  let d = ''; for (let x = 130; x <= 950; x += 10) d += (x > 130 ? ' L' : 'M') + x + ' ' + (4290 + Math.sin(x / 45 - t * 8) * 60);
  wave3.setAttribute('d', d);
  const sp = t > 11.0 ? 1 : 0;
  mols.forEach((m, i) => m.g.setAttribute('transform', `translate(${m.x + Math.sin(t * 3 + i) * 8} ${m.y}) rotate(${sp * Math.sin(t * 14 + i * 1.3) * 70 + i * 40})`));
});

// ===== Scene 4 (cam 5280): friction = heat, rotating plate =====
g = group(15.2, 'pop', 540, 5520); tag(g, 540, 5520, '3-qadam', 'ISHQALANISH — ISSIQLIK', -2, 720, 58, '#c62a35');
g = group(15.6, 'drop', 460, 6050);
shelf(g, 90, 6400, 900);
const glow4 = glowBlob(g, 440, 6200, 280, 220, '#ff9f6e');
el('ellipse', { cx: 440, cy: 6340, rx: 300, ry: 50, fill: '#c9d4de', filter: 'url(#sh)' }, g);
el('ellipse', { cx: 440, cy: 6330, rx: 280, ry: 42, fill: '#e8eef3' }, g);
const plateMarks = []; for (let i = 0; i < 6; i++) plateMarks.push(el('circle', { r: 8, fill: '#9aa6b4' }, g));
const soup = el('g', {}, g);
el('path', { d: 'M260 6160 L620 6160 Q605 6320 440 6325 Q275 6320 260 6160 Z', fill: '#e76f51', filter: 'url(#sh)' }, soup);
el('ellipse', { cx: 440, cy: 6160, rx: 180, ry: 38, fill: '#f4a261' }, soup);
const soupTop = el('ellipse', { cx: 440, cy: 6160, rx: 160, ry: 30, fill: '#ffb36b' }, soup);
const steam4 = steam(g, 4);
const th4 = thermo(g, 860, 6300, 420);
const tval = txt(g, 860, 5830, '', 'head', 54, '#ffffff');
g = group(17.6, 'pop', 540, 6590); tag(g, 540, 6590, 'tarelka aylanadi —', 'BIR TEKIS ISIYDI', 2, 600, 60);
HOOKS.push(t => {
  const k = clamp((t - 16.0) / 3.2);
  th4.set(0.1 + k * 0.75, k > 0.4 ? '#e63946' : '#3a86ff');
  tval.textContent = t > 15.9 ? `+${Math.round(8 + 62 * k)} °C` : '';
  glow4.setAttribute('opacity', 0.35 * k);
  soupTop.setAttribute('fill', k > 0.5 ? '#ff9a4d' : '#ffb36b');
  plateMarks.forEach((m, i) => { const a = t * 1.5 + i * Math.PI / 3; m.setAttribute('cx', 440 + Math.cos(a) * 250); m.setAttribute('cy', 6332 + Math.sin(a) * 36); m.setAttribute('opacity', Math.sin(a) > -0.2 ? 1 : 0); });
  steam4.forEach((s, i) => { const u = ((t * 0.6 + i / 4) % 1); s.setAttribute('transform', `translate(${340 + i * 65} ${6120 - u * 90})`); s.setAttribute('opacity', k * Math.sin(u * Math.PI) * 0.9); });
});

// ===== Scene 5 (cam 7060): safety tips + CTA =====
g = group(20.4, 'pop', 540, 7290); tag(g, 540, 7290, 'xavfsizlik uchun', 'ESLAB QOLING', -2, 560, 78);
g = group(20.9, 'pop', 540, 7620);
const spark = glowBlob(g, 540, 7620, 170, 150, '#ffd166');
const fork = el('g', {}, g);
el('rect', { x: 528, y: 7600, width: 24, height: 170, rx: 12, fill: '#b9c2cc', filter: 'url(#sh)' }, fork);
el('path', { d: 'M490 7470 L490 7580 Q490 7620 540 7620 Q590 7620 590 7580 L590 7470', stroke: '#b9c2cc', 'stroke-width': 18, fill: 'none', 'stroke-linecap': 'round' }, fork);
el('line', { x1: 540, y1: 7470, x2: 540, y2: 7600, stroke: '#b9c2cc', 'stroke-width': 18, 'stroke-linecap': 'round' }, fork);
const zaps = []; for (let i = 0; i < 4; i++) zaps.push(el('path', { d: 'M0 0 L18 -24 L6 -24 L22 -50', stroke: '#ffd166', 'stroke-width': 7, fill: 'none', 'stroke-linejoin': 'round' }, g));
bigX(g, 690, 7520, 0.7);
g = group(21.8, 'slideL', 420, 7900); tag(g, 480, 7900, '1', 'METALL IDISH QO\'YMANG', -2, 720, 52);
g = group(23.0, 'slideR', 640, 8110); tag(g, 600, 8110, '2', 'QOBIQLI TUXUM QO\'YMANG', 2, 740, 52);
g = group(24.2, 'slideL', 420, 8320); tag(g, 470, 8320, '3', 'MAXSUS IDISH ISHLATING', -1, 720, 52);
g = group(25.6, 'pop', 540, 8560); tag(g, 540, 8560, 'foydali bo\'lsa — ulashing', '@press.sardor.uz', 0, 620, 52, '#2a6df4');
HOOKS.push(t => {
  const on = t > 21.2;
  spark.setAttribute('opacity', on ? 0.25 + 0.2 * Math.abs(Math.sin(t * 9)) : 0);
  fork.setAttribute('transform', `rotate(${Math.sin(t * 3) * 5} 540 7680)`);
  zaps.forEach((z, i) => { const a = i * Math.PI / 2 + 0.6; const f = (Math.sin(t * 12 + i * 2) + 1) / 2; z.setAttribute('transform', `translate(${540 + Math.cos(a) * 120} ${7560 + Math.sin(a) * 90}) rotate(${i * 90})`); z.setAttribute('opacity', on ? f : 0); });
});
CAM = [[0, -140], [4.4, -140], [5.2, 1720], [9.6, 1720], [10.4, 3500], [14.6, 3500], [15.4, 5280], [19.8, 5280], [20.6, 7060], [30, 7060]];
start(29.5);
