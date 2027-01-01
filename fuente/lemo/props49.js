// Atrezo del reel 49 «¿Qué vemos?»: mando de la tele, bol de palomitas, manga de la pareja,
// carátulas de películas con icono grande (sin texto) y el menú de la plataforma en la tele
import { W, H, TAU, cel, line, mix, rgba, rng, vgrad } from './cel.js';
import { C } from './paco80.js';
import { hand } from './props32.js';

export const P49 = {
  remote: { f: '#3a3a4e', s: '#1e1e2a', h: '#6a6a88', l: '#0a0a12' },
  bowl: { f: '#e84a4a', s: '#a02434', h: '#ff8a7a', l: '#3a0a12' },
  corn: { f: '#fff4d6', s: '#e0c080', h: '#ffffff', l: '#7a5a2a' },
  bezel: { f: '#22202e', s: '#121018', h: '#4a4660', l: '#050408' },
};
export const PAREJA = { f: '#b83a6a', s: '#7a1e48', h: '#f07aa0', l: '#2a0818' };

// carátulas: fondo e icono. La 0 (corazón) es la primera que sale a las 21:30
export const POSTERS = [
  { bg: '#e8466a', bg2: '#8a1a4a', icon: 'heart', light: '#ff8aa8' },
  { bg: '#3a5ae0', bg2: '#141a5a', icon: 'rocket', light: '#8ab0ff' },
  { bg: '#3a3a4a', bg2: '#0a0a14', icon: 'skull', light: '#c8c8e8' },
  { bg: '#f0a43a', bg2: '#a0401e', icon: 'sun', light: '#ffd08a' },
  { bg: '#3aa86a', bg2: '#0e4a3a', icon: 'dino', light: '#9affb0' },
  { bg: '#8a4ad8', bg2: '#2a1060', icon: 'sword', light: '#d0a8ff' },
  { bg: '#40b8c8', bg2: '#0e3a5a', icon: 'ghost', light: '#a8f0ff' },
  { bg: '#d8503a', bg2: '#5a1410', icon: 'car', light: '#ffa080' },
];
export const posterAt = i => POSTERS[((i % POSTERS.length) + POSTERS.length) % POSTERS.length];

// mando visto de frente (apuntando a la cámara), centro (x, y); press 0..1 = botón rojo encendido
export function mando(g, e, x, y, s, rot = 0, press = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const p = new Path2D(); p.roundRect(-62, -200, 124, 400, 46);
  cel(g, p, { ...P49.remote, so: [-10, -8], ho: [5, 5], lw: 5 });
  g.fillStyle = press > .3 ? '#ff6a6a' : '#c8323c'; g.beginPath(); g.arc(0, -150, 20, 0, TAU); g.fill();
  g.fillStyle = '#5a5a74'; g.beginPath(); g.arc(0, -70, 40, 0, TAU); g.fill();
  g.fillStyle = '#8a8aa8'; g.beginPath(); g.arc(0, -70, 16, 0, TAU); g.fill();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { g.fillStyle = '#6a6a88'; g.beginPath(); g.roundRect(-40 + c * 30, 0 + r * 34, 22, 20, 6); g.fill(); }
  g.restore();
  if (e && press > .3) { e.save(); e.translate(x, y); e.rotate(rot); e.scale(s, s); e.fillStyle = rgba('#ff3a3a', .9); e.beginPath(); e.arc(0, -150, 30, 0, TAU); e.fill(); e.restore(); }
}

// bol de palomitas, n = 0..1 lo lleno que está
export function palomitas(g, x, y, s, n = 1, seed = 4) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const R = rng(seed), k = Math.max(0, n);
  // palomitas (por detrás del borde delantero)
  const cnt = Math.round(46 * k);
  for (let i = 0; i < cnt; i++) {
    const a = R() * 2 - 1, px = a * 190 * (1 - .3 * (i / 46)), py = -20 - 150 * k * (1 - Math.abs(a) * .6) * R() - 10, r = 22 + R() * 12;
    const pts = []; for (let j = 0; j < 7; j++) { const aa = j / 7 * TAU, rr = r * (.8 + .35 * R()); pts.push([px + Math.cos(aa) * rr, py + Math.sin(aa) * rr]); }
    cel(g, pts, { ...P49.corn, so: [-4, -5], ho: [2, 2], lw: 2.5 });
  }
  if (k < .05) for (let i = 0; i < 3; i++) { const px = -60 + i * 50, py = -12; cel(g, [[px - 10, py], [px, py - 9], [px + 10, py], [px, py + 8]], { ...P49.corn, lw: 2 }); }
  // bol
  cel(g, [[-230, -20, 1], [230, -20, 1], [190, 130], [0, 170], [-190, 130]], { ...P49.bowl, so: [-16, -10], ho: [8, 6], lw: 5,
    sh: [[[-120, -20], [-100, 160], [-80, 160], [-96, -20]], [[40, -20], [40, 170], [70, 165], [76, -20]]] });
  const rim = []; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; rim.push([Math.cos(a) * 230, -20 + Math.sin(a) * 30]); }
  g.strokeStyle = P49.bowl.l; g.lineWidth = 5; g.beginPath(); rim.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); g.stroke();
  g.restore();
}

// mano de la pareja (entra por la izquierda), manga granate con anillo
export const parejaHand = (g, x, y, s, closed = 0, rot = 0) => hand(g, x, y, s, closed, rot, PAREJA, { ring: true });

// icono grande centrado en (0, 0), tamaño ~±120
function icon(g, kind, t = 0) {
  const W1 = { f: '#fff6ea', s: '#d8c8c8', h: '#ffffff', l: '#2a1424' };
  if (kind === 'heart') cel(g, [[0, 110], [-120, -10, 0], [-110, -90], [-50, -110], [0, -60], [50, -110], [110, -90], [120, -10]], { f: '#fff0f4', s: '#ffb0c4', h: '#ffffff', l: '#5a0a2a', so: [-10, -10], lw: 6 });
  else if (kind === 'rocket') { cel(g, [[0, -130], [50, -40], [50, 70], [-50, 70], [-50, -40]], { ...W1, so: [-10, -8], lw: 6 }); cel(g, [[-50, 20], [-90, 90], [-50, 70]], { f: '#ff5a5a', l: '#2a0a12', lw: 5 }); cel(g, [[50, 20], [90, 90], [50, 70]], { f: '#ff5a5a', l: '#2a0a12', lw: 5 }); cel(g, [[-30, 70], [0, 130 + 10 * Math.sin(t * 30)], [30, 70]], { f: '#ffd23f', l: '#6a3a0a', lw: 4 }); g.fillStyle = '#5ab0ff'; g.beginPath(); g.arc(0, -30, 22, 0, TAU); g.fill(); }
  else if (kind === 'skull') { cel(g, [[-100, -30], [-80, -100], [0, -125], [80, -100], [100, -30], [70, 40], [50, 100], [-50, 100], [-70, 40]], { ...W1, so: [-10, -8], lw: 6 }); g.fillStyle = '#1a1020'; for (const sx of [-42, 42]) { g.beginPath(); g.ellipse(sx, -20, 28, 32, 0, 0, TAU); g.fill(); } g.beginPath(); g.moveTo(0, 20); g.lineTo(-14, 50); g.lineTo(14, 50); g.fill(); for (let k = -2; k <= 2; k++) g.fillRect(k * 18 - 6, 74, 12, 24); }
  else if (kind === 'sun') { for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; cel(g, [[Math.cos(a - .12) * 80, Math.sin(a - .12) * 80], [Math.cos(a) * 130, Math.sin(a) * 130], [Math.cos(a + .12) * 80, Math.sin(a + .12) * 80]], { f: '#fff2b0', l: '#6a3a0a', lw: 4 }); } const P = []; for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; P.push([Math.cos(a) * 78, Math.sin(a) * 78]); } cel(g, P, { f: '#fff2b0', s: '#ffd060', l: '#6a3a0a', so: [-8, -8], lw: 6 }); }
  else if (kind === 'dino') cel(g, [[-120, 60], [-60, 20], [-40, -50], [20, -90], [80, -110], [120, -80], [100, -50], [50, -50], [40, 20], [60, 100], [30, 100], [10, 50], [-30, 60], [-40, 100], [-70, 100], [-70, 60]], { ...W1, so: [-10, -8], lw: 6 });
  else if (kind === 'sword') { cel(g, [[-14, -130], [14, -130], [14, 40], [-14, 40]], { f: '#eef0ff', s: '#a8a8d8', h: '#ffffff', l: '#1a1a3a', so: [-5, 0], lw: 5 }); cel(g, [[-70, 40], [70, 40], [70, 62], [-70, 62]], { f: '#ffd23f', l: '#5a3a0a', lw: 5 }); cel(g, [[-14, 62], [14, 62], [14, 120], [-14, 120]], { f: '#8a4a2a', l: '#2a1008', lw: 5 }); }
  else if (kind === 'ghost') { cel(g, [[-90, 110], [-90, -30], [-60, -110], [0, -130], [60, -110], [90, -30], [90, 110], [60, 80], [30, 110], [0, 80], [-30, 110], [-60, 80]], { ...W1, so: [-10, -8], lw: 6 }); g.fillStyle = '#1a1020'; for (const sx of [-34, 34]) { g.beginPath(); g.ellipse(sx, -30, 14, 22, 0, 0, TAU); g.fill(); } }
  else if (kind === 'car') { cel(g, [[-130, 30], [-110, -20], [-60, -30], [-30, -80], [50, -80], [80, -30], [130, -10], [130, 40], [-130, 40]], { f: '#fff6ea', s: '#d8c8c8', l: '#2a1424', so: [-8, -8], lw: 6 }); for (const wx of [-70, 80]) { g.fillStyle = '#1a1020'; g.beginPath(); g.arc(wx, 44, 30, 0, TAU); g.fill(); g.fillStyle = '#c8c8d8'; g.beginPath(); g.arc(wx, 44, 12, 0, TAU); g.fill(); } }
}

// carátula 300 × 440 a s = 1, centro (x, y). hi 0..1 = marco de selección
export function poster(g, e, x, y, s, i, hi = 0, t = 0) {
  const P = posterAt(i);
  g.save(); g.translate(x, y); g.scale(s, s);
  const r = new Path2D(); r.roundRect(-150, -220, 300, 440, 22);
  const gr = g.createLinearGradient(0, -220, 0, 220); gr.addColorStop(0, P.bg); gr.addColorStop(1, P.bg2);
  g.fillStyle = gr; g.fill(r);
  g.save(); g.clip(r); g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.ellipse(-60, -160, 160, 60, -.4, 0, TAU); g.fill(); g.restore();
  g.save(); g.translate(0, -20); icon(g, P.icon, t); g.restore();
  g.fillStyle = 'rgba(255,255,255,.75)'; for (const [w, yy] of [[180, 150], [120, 180]]) { g.beginPath(); g.roundRect(-w / 2, yy, w, 14, 7); g.fill(); }   // «título» sin letras
  g.strokeStyle = hi > 0 ? mix('#ffffff', '#ffe36a', hi) : 'rgba(0,0,0,.5)'; g.lineWidth = hi > 0 ? 8 + 8 * hi : 4; g.stroke(r);
  g.restore();
  if (e && hi > 0) { e.save(); e.translate(x, y); e.scale(s, s); e.strokeStyle = rgba('#ffe36a', .8 * hi); e.lineWidth = 26; e.beginPath(); e.roundRect(-150, -220, 300, 440, 22); e.stroke(); e.restore(); }
}

// menú de la plataforma en la tele (pantalla a pantalla completa). scroll = posición (en carátulas) de la fila;
// sel = índice seleccionado (el del centro); o.rows = filas de fondo, o.dim = oscurecer
export function tvMenu(g, e, scroll, sel, t = 0, o = {}) {
  vgrad(g, 0, 0, W, H, [[0, '#0a0a1a'], [1, '#141030']]);
  // bisel de la tele
  const sx0 = 30, sy0 = 520, sx1 = W - 30, sy1 = 1560;
  g.save(); g.beginPath(); g.roundRect(sx0, sy0, sx1 - sx0, sy1 - sy0, 30); g.clip();
  vgrad(g, sx0, sy0, sx1 - sx0, sy1 - sy0, [[0, '#1a1430'], [1, '#0c0a1a']]);
  const step = 340, cx = W / 2;
  // fila de fondo (pequeña) y fila principal
  for (let i = Math.floor(scroll * .6) - 3; i < scroll * .6 + 4; i++) poster(g, null, cx + (i - scroll * .6) * 230, sy0 + 190, .5, i + 3, 0, t);
  for (let i = Math.floor(scroll) - 3; i < scroll + 4; i++) poster(g, e, cx + (i - scroll) * step, sy0 + 640, 1, i, i === sel ? 1 : 0, t);
  g.fillStyle = 'rgba(255,255,255,.07)'; for (let yy = sy0; yy < sy1; yy += 8) g.fillRect(sx0, yy, sx1 - sx0, 3);
  g.restore();
  g.strokeStyle = P49.bezel.h; g.lineWidth = 12; g.beginPath(); g.roundRect(sx0, sy0, sx1 - sx0, sy1 - sy0, 30); g.stroke();
  g.strokeStyle = P49.bezel.l; g.lineWidth = 4; g.beginPath(); g.roundRect(sx0 - 8, sy0 - 8, sx1 - sx0 + 16, sy1 - sy0 + 16, 36); g.stroke();
  if (e) { e.fillStyle = rgba('#5a6aff', .08); e.fillRect(sx0, sy0, sx1 - sx0, sy1 - sy0); }
}
