// Texnika qanday ishlaydi: Wi-Fi router
const BLUE = '#2a6df4';
function router(g, cx, by, s = 1) { // bottom-center at cx,by ; returns {leds, g}
  const p = el('g', { transform: `translate(${cx} ${by}) scale(${s})` }, g);
  [-120, 0, 120].forEach((x, i) => { el('rect', { x: x - 11, y: -330, width: 22, height: 230, rx: 11, fill: '#2b2f3a', filter: 'url(#sh)', transform: `rotate(${(i - 1) * 12} ${x} -110)` }, p); });
  el('rect', { x: -190, y: -130, width: 380, height: 110, rx: 26, fill: '#f2f4f8', filter: 'url(#sh)' }, p);
  el('rect', { x: -190, y: -60, width: 380, height: 40, rx: 20, fill: '#d7dce6' }, p);
  el('rect', { x: -170, y: -20, width: 40, height: 20, rx: 6, fill: '#9aa3b5' }, p); el('rect', { x: 130, y: -20, width: 40, height: 20, rx: 6, fill: '#9aa3b5' }, p);
  const leds = []; for (let i = 0; i < 5; i++) leds.push(el('circle', { cx: -100 + i * 50, cy: -92, r: 9, fill: '#3ddc84' }, p));
  txt(p, 0, -70, 'Wi-Fi', 'body', 18, '#7b8496');
  return { g: p, leds };
}
function waveArcs(g, cx, cy, n, color = '#7fe3ff') { const a = []; for (let i = 0; i < n; i++) a.push(el('path', { d: '', stroke: color, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round', opacity: 0 }, g)); return a; }
function setArc(p, cx, cy, r, op) { const a = 0.75; p.setAttribute('d', `M${cx - r * Math.sin(a)} ${cy - r * Math.cos(a)} A${r} ${r} 0 0 1 ${cx + r * Math.sin(a)} ${cy - r * Math.cos(a)}`); p.setAttribute('opacity', op); }
function laptop(g, cx, by, w = 260) { const p = el('g', {}, g); const h = w * 0.62;
  el('rect', { x: cx - w / 2, y: by - h - 14, width: w, height: h, rx: 14, fill: '#2b2f3a', filter: 'url(#sh)' }, p);
  el('rect', { x: cx - w / 2 + 12, y: by - h - 2, width: w - 24, height: h - 24, rx: 6, fill: '#bfe3ff' }, p);
  el('path', { d: `M${cx - w / 2 - 30} ${by - 14} L${cx + w / 2 + 30} ${by - 14} L${cx + w / 2 + 10} ${by} L${cx - w / 2 - 10} ${by} Z`, fill: '#c9ced8', filter: 'url(#sh)' }, p); return p; }
function tvSet(g, cx, by, w = 280) { const p = el('g', {}, g); const h = w * 0.58;
  el('rect', { x: cx - 8, y: by - 40, width: 16, height: 40, fill: '#2b2f3a' }, p); el('rect', { x: cx - 60, y: by - 8, width: 120, height: 10, rx: 4, fill: '#2b2f3a' }, p);
  el('rect', { x: cx - w / 2, y: by - 40 - h, width: w, height: h, rx: 10, fill: '#14171f', filter: 'url(#sh)' }, p);
  el('rect', { x: cx - w / 2 + 10, y: by - 30 - h, width: w - 20, height: h - 20, rx: 4, fill: '#ffd8a8' }, p);
  el('path', { d: `M${cx - 22} ${by - 40 - h / 2 - 26} L${cx + 26} ${by - 40 - h / 2} L${cx - 22} ${by - 40 - h / 2 + 26} Z`, fill: '#fff', opacity: .9 }, p); return p; }

// ===== Scene 1 (cam -140): title + router with waves =====
let g = group(0.2, 'pop', 540, 300); tag(g, 540, 300, 'texnika qanday ishlaydi', 'WI-FI ROUTER', -2, 720, 96);
g = group(0.7, 'pop', 540, 500); tag(g, 540, 500, '', 'INTERNET HAVODA QANDAY?', 2, 760, 60, BLUE);
g = group(1.1, 'drop', 540, 1100);
shelf(g, 220, 1420, 640);
const r1 = router(g, 540, 1420, 1.15);
const glow1 = glowBlob(g, 540, 1180, 330, 260, '#7fe3ff');
const arcs1 = waveArcs(g, 540, 1080, 4);
g = group(2.4, 'pop', 250, 1560); hangTag(g, 260, 1560, 'uyda', -10);
HOOKS.push(t => {
  r1.leds.forEach((l, i) => l.setAttribute('opacity', (Math.sin(t * 9 + i * 1.7) > -0.2) ? 1 : 0.25));
  glow1.setAttribute('opacity', t > 1.5 ? 0.2 + 0.08 * Math.sin(t * 4) : 0);
  arcs1.forEach((a, i) => { const k = ((t * 0.8 + i / 4) % 1); setArc(a, 540, 1060, 80 + k * 360, t > 1.6 ? (1 - k) * 0.9 : 0); });
});

// ===== Scene 2 (cam 1720): 1-qadam internet comes by cable =====
g = group(5.0, 'pop', 540, 1960); tag(g, 540, 1960, '1-qadam', 'INTERNET KABELDA KELADI', -2, 760, 58);
g = group(5.4, 'drop', 540, 2600);
shelf(g, 60, 2870, 400); shelf(g, 560, 2870, 460);
// provider box / wall socket
el('rect', { x: 130, y: 2560, width: 260, height: 310, rx: 18, fill: '#d8d4c8', filter: 'url(#sh)' }, g);
el('rect', { x: 160, y: 2600, width: 200, height: 80, rx: 8, fill: '#2b2f3a' }, g);
const pLed = el('circle', { cx: 190, cy: 2640, r: 10, fill: '#3ddc84' }, g);
txt(g, 280, 2650, 'OPTIKA', 'body', 24, '#bfe3ff');
el('rect', { x: 210, y: 2730, width: 100, height: 70, rx: 10, fill: '#9aa3b5' }, g);
txt(g, 260, 2535, 'provayder', 'hand', 46, '#f4efe3');
const r2 = router(g, 790, 2870, 0.8);
cable('M260 2800 C260 2960 520 2960 600 2870 S 660 2830 700 2860', 6.2, '#ffd166');
g = group(7.6, 'pop', 540, 3110); tag(g, 540, 3110, 'ma\'lumot —', '0 VA 1 LAR OQIMI', 2, 560, 58);
const bits = []; for (let i = 0; i < 8; i++) bits.push(txt(cam, 0, 0, i % 3 ? '1' : '0', 'head', 46, '#ffd166', 'middle', { opacity: 0 }));
HOOKS.push(t => {
  pLed.setAttribute('opacity', Math.floor(t * 4) % 2 ? 1 : .3);
  r2.leds.forEach((l, i) => l.setAttribute('opacity', t > 6.6 && Math.sin(t * 10 + i * 2) > -0.2 ? 1 : 0.25));
  bits.forEach((b, i) => { const k = ((t * 0.5 + i / 8) % 1); b.setAttribute('x', 300 + k * 420); b.setAttribute('y', 2540 - Math.sin(k * Math.PI) * 120); b.setAttribute('opacity', t > 6.6 && t < 10 ? Math.sin(k * Math.PI) : 0); });
});

// ===== Scene 3 (cam 3500): 2-qadam converts to radio waves =====
g = group(10.2, 'pop', 540, 3740); tag(g, 540, 3740, '2-qadam', 'RADIO TO\'LQINGA AYLANADI', 2, 760, 58);
g = group(10.6, 'drop', 540, 4300);
shelf(g, 220, 4620, 640);
const r3 = router(g, 540, 4620, 1.0);
const arcs3 = waveArcs(g, 540, 4300, 6, '#7fe3ff');
const glow3 = glowBlob(g, 540, 4300, 380, 300, '#7fe3ff');
g = group(11.6, 'slideL', 220, 4120); tag(g, 210, 4130, 'uzoqroq', '2.4 GHz', -6, 280, 54);
g = group(12.2, 'slideR', 860, 4120); tag(g, 870, 4130, 'tezroq', '5 GHz', 6, 260, 54, BLUE);
g = group(13.4, 'pop', 540, 4800); tag(g, 540, 4800, 'ko\'rinmaydi, lekin', 'HAMMA YOQQA TARQALADI', -2, 680, 54);
HOOKS.push(t => {
  r3.leds.forEach((l, i) => l.setAttribute('opacity', Math.sin(t * 12 + i * 1.3) > 0 ? 1 : 0.25));
  glow3.setAttribute('opacity', t > 11 ? 0.18 + 0.08 * Math.sin(t * 5) : 0);
  arcs3.forEach((a, i) => { const k = ((t * 0.7 + i / 6) % 1); setArc(a, 540, 4300, 90 + k * 480, t > 11 ? (1 - k) : 0); a.setAttribute('stroke', i % 2 ? '#7fe3ff' : '#9db8ff'); });
});

// ===== Scene 4 (cam 5280): 3-qadam devices receive =====
g = group(15.2, 'pop', 540, 5520); tag(g, 540, 5520, '3-qadam', 'QURILMALAR QABUL QILADI', -2, 760, 58);
g = group(15.6, 'drop', 540, 6100);
shelf(g, 60, 6400, 960);
const r4 = router(g, 540, 6400, 0.7);
const pd = phone(g, 130, 6060, 170, 340);
el('rect', { x: pd.x, y: pd.y, width: pd.w, height: pd.h, fill: '#e6f0ff' }, pd.screen);
const lp = laptop(g, 880, 6400, 230);
g = group(16.2, 'drop', 540, 5850); shelf(g, 360, 5900, 360); tvSet(g, 540, 5900, 260);
const pk = []; for (let i = 0; i < 9; i++) pk.push(el('circle', { r: 11, fill: '#7fe3ff', filter: 'url(#glow)', opacity: 0 }, g));
const sig = []; [[215, 6130], [880, 6180], [540, 5700]].forEach(([x, y]) => { const s = el('g', {}, g); for (let j = 0; j < 3; j++) el('path', { d: `M${x - 14 - j * 14} ${y - j * 12} Q${x} ${y - 20 - j * 22} ${x + 14 + j * 14} ${y - j * 12}`, stroke: '#3ddc84', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, s); sig.push(s); });
g = group(18.4, 'pop', 540, 6600); tag(g, 540, 6600, 'to\'lqin yana', 'RASM VA VIDEOGA AYLANADI', 2, 760, 52);
const TGT = [[215, 6230], [880, 6260], [540, 5780]];
HOOKS.push(t => {
  r4.leds.forEach((l, i) => l.setAttribute('opacity', Math.sin(t * 12 + i * 1.3) > 0 ? 1 : 0.25));
  pk.forEach((p, i) => { const tg = TGT[i % 3]; const k = ((t * 0.9 + Math.floor(i / 3) / 3) % 1); p.setAttribute('cx', 540 + (tg[0] - 540) * k); p.setAttribute('cy', 6280 + (tg[1] - 6280) * k - Math.sin(k * Math.PI) * 80); p.setAttribute('opacity', t > 16.6 ? Math.sin(k * Math.PI) : 0); });
  sig.forEach((s, i) => s.setAttribute('opacity', t > 17.0 + i * 0.3 ? 0.6 + 0.4 * Math.sin(t * 6 + i) : 0));
});

// ===== Scene 5 (cam 7060): tips + CTA =====
g = group(20.4, 'pop', 540, 7290); tag(g, 540, 7290, 'foydali maslahat', 'SIGNAL KUCHLI BO\'LSIN', -2, 720, 66);
g = group(20.9, 'pop', 540, 7620); const r5 = router(g, 540, 7700, 0.6); const g5 = glowBlob(g, 540, 7560, 200, 150, '#7fe3ff'); const arcs5 = waveArcs(g, 540, 7520, 3);
g = group(21.8, 'slideL', 420, 7880); tag(g, 470, 7880, '1', 'UYNING O\'RTASIGA, BALANDGA', -2, 780, 50);
g = group(23.0, 'slideR', 620, 8100); tag(g, 600, 8100, 'devor, oyna, temirdan', 'UZOQROQ QO\'YING', 2, 620, 56);
g = group(24.2, 'slideL', 420, 8330); tag(g, 480, 8330, '3', 'ZAVOD PAROLINI ALMASHTIRING', -1, 800, 48);
g = group(25.6, 'pop', 540, 8560); tag(g, 540, 8560, 'saqlab qo\'ying', '@press.sardor.uz', 0, 600, 52, BLUE);
HOOKS.push(t => { g5.setAttribute('opacity', t > 21.1 ? 0.25 + 0.1 * Math.sin(t * 4) : 0); r5.leds.forEach((l, i) => l.setAttribute('opacity', Math.sin(t * 9 + i) > -0.2 ? 1 : .25));
  arcs5.forEach((a, i) => { const k = ((t * 0.8 + i / 3) % 1); setArc(a, 540, 7520, 60 + k * 220, t > 21.1 ? (1 - k) : 0); }); });
CAM = [[0, -140], [4.4, -140], [5.2, 1720], [9.6, 1720], [10.4, 3500], [14.6, 3500], [15.4, 5280], [19.8, 5280], [20.6, 7060], [30, 7060]];
start(29.5);
