// Shelf-style explainer library. Include in a page that has <svg id="s"> with <g id="cam">.
// Scene file defines items with helpers, sets CAM keys [[t,y],...], optional HOOKS.push(t=>{...}), then calls start(duration).
const NS = "http://www.w3.org/2000/svg";
const cam = document.getElementById('cam');
const DEFS = document.querySelector('#s defs');
function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); (parent || cam).appendChild(e); return e }
function txt(parent, x, y, s, cls, size, fill, anchor = "middle", extra = {}) { const t = el('text', Object.assign({ x, y, 'class': cls, 'font-size': size, fill, 'text-anchor': anchor }, extra), parent); t.textContent = s; return t }
const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3);
const easeIO = x => x <= 0 ? 0 : x >= 1 ? 1 : (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const back = x => { if (x <= 0) return 0; if (x >= 1) return 1; const c = 1.70158, c3 = c + 1; return 1 + c3 * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2) };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const WORLD_H = 9000;
const HOOKS = []; let CAM = [[0, 0]]; const SFX = []; // SFX: [kind, t] for audio.py

// ---------- wall ----------
el('rect', { x: 0, y: -2000, width: 1080, height: WORLD_H + 2000, fill: 'url(#wall)' });
for (let x = 0; x <= 1080; x += 270) { el('rect', { x: x - 3, y: -2000, width: 6, height: WORLD_H + 2000, fill: '#16305f', opacity: .7 }); el('rect', { x: x + 3, y: -2000, width: 2, height: WORLD_H + 2000, fill: '#2a4f90', opacity: .5 }) }
for (let y = 1500; y < WORLD_H; y += 1500) { el('rect', { x: 0, y, width: 1080, height: 10, fill: '#16305f', opacity: .8 }); el('rect', { x: 0, y: y + 10, width: 1080, height: 3, fill: '#2b5194', opacity: .5 }) }
const _dust = el('g', {}); const _motes = []; for (let i = 0; i < 90; i++) { _motes.push({ x: Math.random() * 1080, y: Math.random() * WORLD_H, r: 1 + Math.random() * 2.2, s: .2 + Math.random() * .6, c: el('circle', { r: 1, fill: '#bcd3ff', opacity: .25 }, _dust) }) }

// ---------- animated items ----------
const ITEMS = [];
// kind: 'pop' (scale-in with overshoot, needs cx,cy), 'drop' (falls from above), 'fade', 'slideL', 'slideR'
function group(t0, kind = 'pop', cx = 540, cy = 0) { const g = el('g', {}); ITEMS.push({ g, t0, kind, cx, cy }); SFX.push([kind === 'drop' ? 'thud' : 'pop', t0 + (kind === 'drop' ? 0.3 : 0)]); return g }
function anim(g, t0, kind = 'pop', cx = 540, cy = 0) { ITEMS.push({ g, t0, kind, cx, cy }); return g }

// ---------- props ----------
function shelf(g, x, y, w) {
  el('rect', { x: x + 30, y: y + 26, width: 14, height: 70, fill: 'url(#brass)', rx: 3 }, g); el('rect', { x: x + w - 44, y: y + 26, width: 14, height: 70, fill: 'url(#brass)', rx: 3 }, g);
  el('path', { d: `M${x + 44} ${y + 28} q30 0 30 40`, stroke: '#b8923e', 'stroke-width': 8, fill: 'none' }, g); el('path', { d: `M${x + w - 44} ${y + 28} q-30 0 -30 40`, stroke: '#b8923e', 'stroke-width': 8, fill: 'none' }, g);
  el('rect', { x, y, width: w, height: 30, rx: 5, fill: 'url(#wood)', filter: 'url(#sh)' }, g);
  el('rect', { x: x + 4, y: y + 2, width: w - 8, height: 5, rx: 2, fill: '#c98d55', opacity: .8 }, g);
}
// paper label: small handwritten line + big bold caps line
function tag(g, x, y, small, big, rot = 0, w = null, bigSize = 64, color = '#1f1d1a') {
  const tg = el('g', { transform: `translate(${x} ${y}) rotate(${rot})` }, g);
  const tw = w || Math.max(big.length * bigSize * 0.5 + 80, small.length * 24 + 70);
  const h = small ? bigSize + 84 : bigSize + 40;
  el('rect', { x: -tw / 2, y: -h / 2, width: tw, height: h, rx: 6, fill: '#f4efe3', filter: 'url(#sh)' }, tg);
  el('rect', { x: -tw / 2, y: -h / 2, width: tw, height: h, rx: 6, fill: 'none', stroke: '#e2d8c3', 'stroke-width': 2 }, tg);
  el('rect', { x: -38, y: -h / 2 - 14, width: 76, height: 26, rx: 3, fill: '#e8e0cc', opacity: .85, transform: 'rotate(-3)' }, tg);
  if (small) txt(tg, 0, -h / 2 + 46, small, 'hand', 44, '#6b6458');
  txt(tg, 0, small ? h / 2 - 24 : bigSize * 0.36, big, 'head', bigSize, color);
  return tg;
}
// price-tag style hanging label (like "narxi" in reference)
function hangTag(g, x, y, text, rot = -8) {
  const tg = el('g', { transform: `translate(${x} ${y}) rotate(${rot})` }, g);
  el('path', { d: 'M-90 -40 L60 -40 L100 0 L60 40 L-90 40 Z', fill: '#d6a74a', filter: 'url(#sh)' }, tg);
  el('circle', { cx: 62, cy: 0, r: 9, fill: '#7a5a1e' }, tg);
  txt(tg, -15, 14, text, 'hand', 44, '#3b2a0c'); return tg;
}
function glowBlob(g, cx, cy, rx, ry, color) { const e = el('ellipse', { cx, cy, rx, ry, fill: color, opacity: 0, filter: 'url(#soft)' }, g); g.insertBefore(e, g.firstChild); return e }
// smartphone: returns {g, screen} where screen is a <g> clipped to the display (x,y = top-left, w,h)
let _clipN = 0;
function phone(g, x, y, w = 300, h = 600) {
  const p = el('g', {}, g);
  el('rect', { x, y, width: w, height: h, rx: 44, fill: '#14171f', filter: 'url(#sh)' }, p);
  el('rect', { x: x + 4, y: y + 4, width: w - 8, height: h - 8, rx: 40, fill: 'none', stroke: '#3a4152', 'stroke-width': 3 }, p);
  const id = 'pc' + (_clipN++); const cp = el('clipPath', { id }, DEFS); el('rect', { x: x + 16, y: y + 16, width: w - 32, height: h - 32, rx: 30 }, cp);
  const screen = el('g', { 'clip-path': `url(#${id})` }, p);
  el('rect', { x: x + 16, y: y + 16, width: w - 32, height: h - 32, fill: '#0e1726' }, screen);
  el('rect', { x: x + w / 2 - 40, y: y + 26, width: 80, height: 18, rx: 9, fill: '#05070b' }, p);
  return { g: p, screen, x: x + 16, y: y + 16, w: w - 32, h: h - 32 };
}
function chatBubble(g, x, y, w, text, fromMe = false, size = 34) {
  const b = el('g', {}, g); const lines = text.split('\n'); const h = lines.length * size * 1.3 + 30;
  el('rect', { x, y, width: w, height: h, rx: 22, fill: fromMe ? '#3d7bfd' : '#ffffff', filter: 'url(#sh)' }, b);
  lines.forEach((l, i) => txt(b, x + 22, y + 22 + size + i * size * 1.3 - 6, l, 'body', size, fromMe ? '#fff' : '#1b1b1b', 'start'));
  return b;
}
function padlock(g, cx, cy, s = 1, color = '#e9c46a') {
  const p = el('g', { transform: `translate(${cx} ${cy}) scale(${s})` }, g);
  const shackle = el('path', { d: 'M-45 -20 L-45 -70 A45 45 0 0 1 45 -70 L45 -20', stroke: '#9aa3b5', 'stroke-width': 18, fill: 'none' }, p);
  el('rect', { x: -75, y: -25, width: 150, height: 130, rx: 18, fill: color, filter: 'url(#sh)' }, p);
  el('circle', { cx: 0, cy: 30, r: 16, fill: '#3b2a0c' }, p); el('rect', { x: -6, y: 30, width: 12, height: 40, rx: 4, fill: '#3b2a0c' }, p);
  return { g: p, shackle };
}
function shieldIcon(g, cx, cy, s = 1, color = '#3ddc84') {
  const p = el('g', { transform: `translate(${cx} ${cy}) scale(${s})` }, g);
  el('path', { d: 'M0 -110 L95 -70 L85 40 Q60 95 0 120 Q-60 95 -85 40 L-95 -70 Z', fill: color, filter: 'url(#sh)' }, p);
  el('path', { d: 'M0 -90 L75 -58 L67 36 Q47 80 0 100 Z', fill: '#fff', opacity: .18 }, p);
  el('path', { d: 'M-42 5 L-10 38 L48 -30', stroke: '#fff', 'stroke-width': 20, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p);
  return p;
}
function warnSign(g, cx, cy, s = 1) {
  const p = el('g', { transform: `translate(${cx} ${cy}) scale(${s})` }, g);
  el('path', { d: 'M0 -100 L100 75 L-100 75 Z', fill: '#ffcc33', stroke: '#2a1f05', 'stroke-width': 10, 'stroke-linejoin': 'round', filter: 'url(#sh)' }, p);
  el('rect', { x: -9, y: -45, width: 18, height: 70, rx: 8, fill: '#2a1f05' }, p); el('circle', { cx: 0, cy: 48, r: 11, fill: '#2a1f05' }, p);
  return p;
}
function cashStack(g, x, y, count, w = 230) { // bottom-left at x,y ; returns array of bill groups (bottom first)
  const bills = [];
  for (let i = 0; i < count; i++) {
    const b = el('g', {}, g); const yy = y - (i + 1) * 16;
    el('rect', { x, y: yy, width: w, height: 16, rx: 3, fill: i % 2 ? '#e7dbf2' : '#d9c7ea', stroke: '#a68fc0', 'stroke-width': 1.5 }, b);
    if (i % 6 === 3) el('rect', { x: x + w / 2 - 18, y: yy - 2, width: 36, height: 20, fill: '#efe3b8' }, b);
    bills.push(b);
  }
  return bills;
}
function bankCard(g, x, y, w = 340, color1 = '#2a6df4', color2 = '#163a91') {
  const c = el('g', {}, g); const id = 'cg' + (_clipN++);
  const lg = el('linearGradient', { id, x1: 0, y1: 0, x2: 1, y2: 1 }, DEFS); el('stop', { offset: 0, 'stop-color': color1 }, lg); el('stop', { offset: 1, 'stop-color': color2 }, lg);
  el('rect', { x, y, width: w, height: w * 0.63, rx: 22, fill: `url(#${id})`, filter: 'url(#sh)' }, c);
  el('rect', { x: x + 34, y: y + 70, width: 60, height: 46, rx: 8, fill: '#e9c46a' }, c);
  txt(c, x + 34, y + w * 0.63 - 40, '**** **** **** 1234', 'body', 26, '#fff', 'start', { 'letter-spacing': 2 });
  return c;
}
function digitalMeter(g, x, y, label) { const m = el('g', {}, g);
  el('rect', { x, y, width: 300, height: 280, rx: 18, fill: '#d8d4c8', filter: 'url(#sh)' }, m);
  el('rect', { x: x + 30, y: y + 40, width: 240, height: 110, rx: 8, fill: '#a9c6a0', stroke: '#4c5c4a', 'stroke-width': 4 }, m);
  const value = txt(m, x + 150, y + 130, '0', 'head', 86, '#22301f'); txt(m, x + 150, y + 220, label, 'hand', 36, '#4b463d'); return { g: m, value } }
// cable with flowing glowing dots; returns flow path (animated automatically)
const _flows = [];
function cable(d, t0, color = '#7fe3ff') {
  const c = el('path', { d, stroke: '#0e1422', 'stroke-width': 12, fill: 'none' }); const f = el('path', { d, stroke: color, 'stroke-width': 8, fill: 'none', 'stroke-dasharray': '4 34', 'stroke-linecap': 'round', filter: 'url(#glow)' });
  anim(c, t0, 'fade'); anim(f, t0 + 0.2, 'fade'); _flows.push(f); return f;
}
function bigX(g, cx, cy, s = 1) { const p = el('g', { transform: `translate(${cx} ${cy}) scale(${s})` }, g);
  el('path', { d: 'M-60 -60 L60 60 M60 -60 L-60 60', stroke: '#ff3b4e', 'stroke-width': 26, 'stroke-linecap': 'round', filter: 'url(#sh)' }, p); return p }

// ---------- camera & loop ----------
function camY(t) { for (let i = 0; i < CAM.length - 1; i++) { const [a, ya] = CAM[i], [b, yb] = CAM[i + 1]; if (t <= b) return ya + (yb - ya) * easeIO((t - a) / (b - a)) } return CAM[CAM.length - 1][1] }
window.render = function (t) {
  cam.setAttribute('transform', `translate(0 ${-camY(t)})`);
  for (const m of _motes) { m.c.setAttribute('cx', m.x + Math.sin(t * m.s + m.y) * 10); m.c.setAttribute('cy', m.y - t * m.s * 14); m.c.setAttribute('r', m.r) }
  for (const it of ITEMS) {
    const p = t - it.t0; let tr = '', op = 1;
    if (it.kind === 'pop') { const k = back(p / 0.45); op = ease(p / 0.25); const s = 0.55 + 0.45 * k; tr = `translate(${it.cx} ${it.cy}) scale(${s}) translate(${-it.cx} ${-it.cy})` }
    else if (it.kind === 'drop') { const k = back(p / 0.6); op = ease(p / 0.2); tr = `translate(0 ${(1 - k) * -260})` }
    else if (it.kind === 'slideL') { const k = back(p / 0.6); op = ease(p / 0.25); tr = `translate(${(1 - k) * -500} 0)` }
    else if (it.kind === 'slideR') { const k = back(p / 0.6); op = ease(p / 0.25); tr = `translate(${(1 - k) * 500} 0)` }
    else if (it.kind === 'fade') { op = ease(p / 0.5) }
    if (p < 0) op = 0;
    it.g.setAttribute('transform', tr); it.g.setAttribute('opacity', op);
  }
  for (const f of _flows) f.setAttribute('stroke-dashoffset', -t * 160);
  for (const h of HOOKS) h(t);
};
// call at end of scene: computes whoosh SFX from camera moves
function start(duration) {
  window.DURATION = duration;
  for (let i = 0; i < CAM.length - 1; i++) if (CAM[i + 1][1] - CAM[i][1] > 300) SFX.push(['whoosh', CAM[i][0]]);
  window.SFX = SFX; render(0);
}
