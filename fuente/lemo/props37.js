// Atrezo del reel 37 «La báscula de diciembre»: baño pintado, suelo visto desde arriba, báscula digital con pantalla LCD, pies descalzos,
// ropa que vuela (sudadera, calcetín, reloj), pila AA
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, airbrush, vgrad } from './cel.js';
import { C } from './paco80.js';
import { lamp } from './fx.js';

const R4 = (x0, y0, x1, y1) => [[x0, y0, 1], [x1, y0, 1], [x1, y1, 1], [x0, y1, 1]];
const rr = (x0, y0, x1, y1, r) => { const p = new Path2D(); p.roundRect(x0, y0, x1 - x0, y1 - y0, r); return p; };
export const B = {
  scale: { f: '#e8eef6', s: '#9aa6c4', h: '#ffffff', l: '#2a3050' },
  sock: { f: '#f4f1ea', s: '#b8b0c8', h: '#ffffff', l: '#3a3448' },
  strap: { f: '#3a2a3a', s: '#1e141e', h: '#6a5a6a', l: '#0e080e' },
  towel: { f: '#d8404a', s: '#8a1e34', h: '#ff7a7a', l: '#4a0e1e' },
};

// baño de noche (se dibuja una vez): azulejos de la pared, espejo con barra de luz, toalla, lavabo a la izquierda, suelo
export function bathPlate() {
  const [bgC, bg] = canvas(W, H), [bgE, be] = canvas(W, H);
  const R = rng(37);
  vgrad(bg, 0, 0, W, H, [[0, '#2a4a5e'], [.5, '#3e6a72'], [1, '#24404e']]);
  // azulejos
  const ts = 120;
  for (let y = 0; y < 1320; y += ts) for (let x = 0; x < W; x += ts) {
    const c = mix('#4e8a8a', '#5e9c98', R()); bg.fillStyle = c; bg.fillRect(x + 3, y + 3, ts - 6, ts - 6);
    bg.fillStyle = rgba('#ffffff', .08); bg.fillRect(x + 8, y + 8, ts - 40, 10);
  }
  airbrush(bg, 760, 380, 520, 520, '#ffe0a0', .32, .9);   // luz del espejo
  airbrush(bg, 200, 1100, 500, 400, '#10202e', .45, .9);
  // espejo (derecha arriba) con barra de luz
  const mx = 610, my = 240, mw = 380, mh = 440;
  cel(bg, rr(mx - 18, my - 18, mx + mw + 18, my + mh + 18, 30), { f: '#c8d0dc', s: '#7a86a0', h: '#ffffff', l: '#1e2838', so: [-6, -6], ho: [4, 4], lw: 4 });
  const mg = bg.createLinearGradient(mx, my, mx + mw, my + mh); mg.addColorStop(0, '#9ac8d8'); mg.addColorStop(.5, '#5a8aa8'); mg.addColorStop(1, '#3a5a7a');
  bg.fillStyle = mg; bg.fill(rr(mx, my, mx + mw, my + mh, 18));
  bg.fillStyle = rgba('#ffffff', .35); bg.beginPath(); bg.moveTo(mx + 60, my); bg.lineTo(mx + 140, my); bg.lineTo(mx + 40, my + mh); bg.lineTo(mx - 40 + 40, my + mh); bg.fill();
  cel(bg, rr(mx + 20, my - 70, mx + mw - 20, my - 34, 16), { f: '#fff6d8', l: '#5a4a2a', lw: 3 });
  lamp(null, be, mx + mw / 2, my - 52, 60, '#ffe6a0', .8);
  be.fillStyle = rgba('#ffe6a0', .35); be.fillRect(mx + 20, my - 70, mw - 40, 36);
  // toalla colgada (izquierda)
  cel(bg, R4(60, 300, 320, 318), { f: '#c8c0b0', s: '#8a8070', l: '#3a3020', lw: 3 });
  cel(bg, [[80, 310, 1], [300, 310, 1], [310, 720], [70, 720]], { ...B.towel, so: [-12, -10], ho: [6, 4], lw: 4,
    sh: [[[150, 310], [170, 720], [190, 720], [170, 310]]], hi: [[[70, 620], [310, 620], [310, 650], [70, 650]]] });
  // lavabo (izquierda abajo)
  cel(bg, [[-20, 1010, 1], [380, 1010, 1], [360, 1090], [200, 1130], [-20, 1110, 1]], { ...B.scale, so: [-12, -10], ho: [6, 6], lw: 4 });
  cel(bg, [[250, 930], [276, 930], [280, 1010, 1], [246, 1010, 1]], { f: '#c8d0dc', s: '#7a86a0', l: '#1e2838', lw: 3 });
  cel(bg, [[200, 930, 1], [300, 930, 1], [300, 950, 1], [200, 950, 1]], { f: '#c8d0dc', l: '#1e2838', lw: 3 });
  // suelo
  for (let y = 1320; y < H; y += 90) for (let x = 0; x < W; x += 90) { bg.fillStyle = ((x + y) / 90) % 2 ? '#c8c4d8' : '#e8e4ee'; bg.fillRect(x, y, 90, 90); }
  bg.fillStyle = rgba('#1a1030', .3); bg.fillRect(0, 1320, W, 18);
  return { bgC, bgE };
}

// suelo de baldosas visto desde arriba (panel inferior)
export function floorPlate() {
  const [c, g] = canvas(W, H);
  const ts = 180;
  for (let y = 0; y < H; y += ts) for (let x = -60; x < W; x += ts) {
    g.fillStyle = (((x + 60) / ts + y / ts) % 2) ? '#c8c2d6' : '#ebe6f0'; g.fillRect(x, y, ts, ts);
    g.fillStyle = '#8a84a0'; g.fillRect(x, y, ts, 5); g.fillRect(x, y, 5, ts);
  }
  airbrush(g, 540, 1500, 700, 500, '#3a2a5a', .35, .9);
  airbrush(g, 300, 1300, 400, 300, '#fff0c8', .25, .9);
  return c;
}

// pantalla LCD: text, on (0..1 brillo), blink
export function lcd(g, e, x, y, w, h, text, on = 1, o = {}) {
  cel(g, rr(x - w / 2, y - h / 2, x + w / 2, y + h / 2, h * .12), { f: '#1a0e18', l: '#0a0408', lw: 4 });
  g.save(); g.fillStyle = rgba('#3a1a24', .7); g.font = `700 ${h * .72}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('88,8', x, y + h * .04);   // segmentos apagados
  if (on > 0 && text) {
    g.fillStyle = mix('#5a1a24', o.col || '#ff5a4a', on); g.fillText(text, x, y + h * .04);
    if (e) { e.save(); e.font = g.font; e.textAlign = 'center'; e.textBaseline = 'middle'; e.fillStyle = rgba(o.col || '#ff4a3a', .85 * on); e.fillText(text, x, y + h * .04); e.restore(); }
  }
  g.restore();
}

// báscula vista desde arriba. o.text, o.on, o.feet (0..1 pies puestos: izquierdo 0-.5, derecho .5-1), o.tilt
export function scaleTop(g, e, x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  g.fillStyle = 'rgba(30,16,50,.35)'; g.fill(rr(-380, -280, 410, 330, 70));
  cel(g, rr(-400, -300, 400, 300, 70), { ...B.scale, so: [-18, -14], ho: [8, 8], lw: 6 });
  g.fillStyle = rgba('#ffffff', .5); g.beginPath(); g.moveTo(-340, -280); g.lineTo(-200, -280); g.lineTo(-360, -60); g.lineTo(-380, -120); g.fill();
  g.restore();
  lcd(g, e, x, y - 200 * s, 300 * s, 110 * s, o.text, o.on ?? 1, o);
  if (o.feet) {
    const fl = Math.min(1, o.feet * 2), fr = Math.max(0, o.feet * 2 - 1);
    if (fl > 0) foot(g, x - 150 * s, y + 70 * s, s * (1 + .5 * (1 - fl)), -1, 1 - fl, o.toes);
    if (fr > 0) foot(g, x + 150 * s, y + 70 * s, s * (1 + .5 * (1 - fr)), 1, 1 - fr, o.toes);
  }
}
// pie descalzo desde arriba (dedos hacia arriba) con bajo de pijama; up = 0 apoyado … 1 en el aire (sombra separada)
export function foot(g, x, y, s, side, up = 0, toes = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  if (up < 1) { g.fillStyle = rgba('#1a1030', .35 * (1 - up)); g.beginPath(); g.ellipse(14 + up * 40, 20 + up * 50, 100, 190, 0, 0, TAU); g.fill(); }
  // pernera del pijama (cuadros) saliendo por abajo
  cel(g, [[-120, 170, 1], [120, 170, 1], [150, 700, 1], [-150, 700, 1]], { f: '#4a5aa8', s: '#2a3a78', h: '#7a8ad8', l: '#141a3e', so: [side * -16, 0], lw: 5,
    clipFn: (g) => { g.strokeStyle = rgba('#c8d0ff', .45); g.lineWidth = 10; for (let k = -2; k < 3; k++) { g.beginPath(); g.moveTo(k * 70, 160); g.lineTo(k * 70 + 20, 700); g.stroke(); } for (let yy = 220; yy < 700; yy += 90) { g.beginPath(); g.moveTo(-160, yy); g.lineTo(160, yy); g.stroke(); } } });
  cel(g, [[-80, 150], [-96, 20], [-90, -110], [-60, -170], [0, -186], [70, -170], [96, -110], [86, 20], [70, 150], [0, 180]], { ...C.skin, so: [side * -14, -10], ho: [side * 6, 6], lw: 5 });
  // dedos (el gordo hacia dentro)
  const T = side < 0 ? [[56, -196, 34], [10, -214, 24], [-30, -210, 21], [-62, -196, 19], [-88, -170, 16]] : [[-56, -196, 34], [-10, -214, 24], [30, -210, 21], [62, -196, 19], [88, -170, 16]];
  for (const [tx, ty, r] of T) cel(g, [[tx - r, ty + 10], [tx - r * .8, ty - r * .7], [tx, ty - r * 1.05 - toes * 10], [tx + r * .8, ty - r * .7], [tx + r, ty + 10], [tx, ty + r * .6]], { ...C.skin, so: [0, -5], ho: [2, 3], lw: 3.5 });
  g.restore();
}

// sudadera de Paco hecha un rebuño (vuela y cae)
export function hoodieBall(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[-150, -60], [-40, -120], [90, -100], [170, -30], [140, 60], [40, 110], [-100, 90], [-170, 20]], { ...C.hood, so: [-16, -14], ho: [8, 8], lw: 5,
    sh: [[[-60, -20], [40, -40], [60, 0], [-40, 20]]] });
  cel(g, [[150, -20], [270, -60], [300, -20], [180, 30]], { ...C.hood, so: [-6, -6], lw: 4 });   // manga
  cel(g, [[-140, 50], [-250, 110], [-230, 150], [-110, 90]], { ...C.hood, so: [-6, -6], lw: 4 });
  for (const sx of [-20, 20]) line(g, [[sx, 30], [sx + 10, 100], [sx - 6, 150]], C.string.l, 4);
  g.restore();
}
export function sock(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[-40, -140, 1], [40, -140, 1], [44, 40], [120, 70], [130, 120], [60, 140], [-30, 110], [-44, 40]], { ...B.sock, so: [-8, -8], ho: [4, 4], lw: 4,
    hi: [[[-40, -110], [40, -110], [40, -86], [-40, -86]]], sh: [[[-44, -80], [44, -80], [44, -62], [-44, -62]]] });
  g.fillStyle = '#d8404a'; g.fillRect(-40, -110, 80, 22);
  g.restore();
}
export function watch(g, e, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, rr(-26, -110, 26, 110, 14), { ...B.strap, so: [-4, -4], lw: 4 });
  const F = []; for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; F.push([Math.cos(a) * 54, Math.sin(a) * 54]); }
  cel(g, F, { ...C.gold, so: [-6, -6], ho: [3, 3], lw: 4 });
  g.fillStyle = '#fbf6ee'; g.beginPath(); g.arc(0, 0, 40, 0, TAU); g.fill();
  line(g, [[0, 0], [0, -30]], '#2a1424', 4); line(g, [[0, 0], [20, 6]], '#2a1424', 4);
  g.restore();
}
// pila AA
export function battery(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, rr(-90, -28, 90, 28, 10), { f: '#2a2a3e', s: '#14141e', h: '#6a6a8a', l: '#0a0a12', so: [0, -8], ho: [0, 6], lw: 4 });
  g.fillStyle = '#ffb020'; g.fillRect(20, -28, 70, 56);
  cel(g, R4(90, -12, 104, 12), { f: '#c8d0dc', l: '#1e2838', lw: 3 });
  g.font = '700 26px Fredoka'; g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('+', 60, 2);
  g.restore();
}
