// Atrezo del reel 47 «Ensayo de las uvas»: uva, plato con las 12 uvas, mofletes hinchados que crecen,
// pantalla de la tele con el reloj de las campanadas (sobre tele() de props42) y contador de campanadas
import { W, H, TAU, cel, line, mix, rgba, rng } from './cel.js';
import { lamp } from './fx.js';
import { C, plate } from './paco80.js';

export const U = {
  grape: { f: '#a9d85c', s: '#5f9a34', h: '#eaffb4', l: '#22400e' },
  stone: { f: '#c9a27a', s: '#8a6440', h: '#ecd2b0', l: '#3a2410' },
  face: { f: '#fbf6e6', s: '#d8ceb4', h: '#ffffff', l: '#2a1e10' },
};
const circ = (r, n = 14) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; p.push([Math.cos(a) * r, Math.sin(a) * r * 1.06]); } return p; };

// una uva (radio 30 a s = 1)
export function uva(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, circ(30), { ...U.grape, so: [-9, -9], ho: [6, 6], lw: 3.5 });
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-10, -12, 7, 5, -.6, 0, TAU); g.fill();
  line(g, [[0, -31], [3, -40]], U.grape.l, 3);
  g.restore();
}
// plato con n uvas (de 12). Se comen primero las de delante a la derecha.
const SLOTS = (() => {
  const p = [];
  for (let i = 0; i < 5; i++) p.push([150 - i * 75, 26]);   // fila de delante (se comen primero)
  for (let i = 0; i < 7; i++) p.push([180 - i * 60, -24]);   // fila de atrás
  return p;
})();
export function grapePlate(g, x, y, s, n = 12) {
  plate(g, x, y, s);
  const vis = SLOTS.map((p, i) => [p, i]).filter(([, i]) => i >= 12 - n).sort((a, b) => a[0][1] - b[0][1]);
  for (const [[dx, dy], i] of vis) uva(g, x + dx * s, y + dy * s - 18 * s, s * 1.05, (i % 3 - 1) * .3);
}
// mofletes hinchados por encima del 'puff' de paco(): k 0..1.6. Mismos x, y, s que paco()
export function cheeks(g, x, y, s, k, colour = C.skin, e = null) {
  if (k <= 0) return;
  const shapes = [];
  for (const sd of [-1, 1]) {
    const o = 14 + 52 * k, d = 12 * k;
    shapes.push([sd, [[sd * 160, 60], [sd * (214 + o * .5), 52 - d], [sd * (244 + o), 120], [sd * (222 + o * .6), 196 + d], [sd * 150, 196]]]);
  }
  g.save(); g.translate(x, y); g.scale(s, s);
  for (const [sd, P] of shapes) {
    cel(g, P, { ...colour, so: [sd * -12, -12], ho: [sd * 6, 6], lw: 5 });
    g.fillStyle = rgba('#ff7a7a', .35 + .15 * Math.min(1, k)); g.beginPath(); g.ellipse(sd * (196 + o2(k)), 132, 34 + 8 * k, 18, 0, 0, TAU); g.fill();
  }
  g.restore();
  if (e) { e.save(); e.translate(x, y); e.scale(s, s); e.fillStyle = '#000'; for (const [, P] of shapes) { e.beginPath(); P.forEach((q, i) => i ? e.lineTo(q[0] * 1.08, q[1]) : e.moveTo(q[0] * 1.08, q[1])); e.closePath(); e.fill(); } e.restore(); }
}
const o2 = k => (14 + 52 * k) * .45;
// contenido de la pantalla de la tele: torre con reloj. Llamar justo después de tele(g, e, x, y, s, { show: 'num', num: '' }) con los mismos x, y, s.
// o.min: minutero en minutos (60 = las 12 en punto); o.flash 0..1 en cada campanada; o.num: número de campanada debajo (opcional)
export function clockScreen(g, e, x, y, s, o = {}) {
  const fl = o.flash || 0;
  g.save(); g.translate(x, y); g.scale(s, s);
  const scr = new Path2D(); scr.roundRect(-246, -176, 362, 352, 34);
  g.save(); g.clip(scr);
  const sky = g.createLinearGradient(0, -176, 0, 176); sky.addColorStop(0, '#0c0a2a'); sky.addColorStop(1, '#2a2a6a');
  g.fillStyle = sky; g.fillRect(-246, -176, 362, 352);
  const R = rng(47); for (let i = 0; i < 18; i++) { g.fillStyle = rgba('#ffffff', .4 + R() * .5); g.fillRect(-246 + R() * 362, -176 + R() * 120, 3, 3); }
  // torre del reloj
  cel(g, [[-170, -60, 1], [40, -60, 1], [40, 190, 1], [-170, 190, 1]], { f: '#c88a5a', s: '#8a5434', h: '#f0b884', l: '#2a140a', so: [-12, -8], lw: 4 });
  cel(g, [[-190, -80, 1], [60, -80, 1], [40, -60, 1], [-170, -60, 1]], { f: '#e8d8c0', s: '#a89878', l: '#2a140a', lw: 3.5 });
  cel(g, [[-80, -150, 1], [-50, -150, 1], [-50, -80, 1], [-80, -80, 1]], { f: '#6a5a78', l: '#1a1428', lw: 3 });   // mástil de la bola
  g.save(); g.translate(-65, -158); cel(g, circ(22), { f: '#ffd23f', s: '#b08a1a', h: '#fff3b0', l: '#4a3008', lw: 3, so: [-5, -5], ho: [3, 3] }); g.restore();
  // esfera
  g.save(); g.translate(-65, 40);
  cel(g, circ(92, 24), { ...U.face, f: mix(U.face.f, '#fff3b0', fl * .6), so: [-6, -6], lw: 5 });
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; line(g, [[Math.sin(a) * 72, -Math.cos(a) * 72], [Math.sin(a) * 84, -Math.cos(a) * 84]], U.face.l, k % 3 ? 3 : 6); }
  const mn = o.min ?? 59.5, am = mn / 60 * TAU, ah = (11 + mn / 60) / 12 * TAU;
  line(g, [[0, 0], [Math.sin(ah) * 46, -Math.cos(ah) * 46]], U.face.l, 9);
  line(g, [[0, 0], [Math.sin(am) * 74, -Math.cos(am) * 74]], U.face.l, 6);
  g.fillStyle = U.face.l; g.beginPath(); g.arc(0, 0, 9, 0, TAU); g.fill();
  g.restore();
  if (o.num) { g.font = '700 70px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffe36a'; g.strokeStyle = '#3a1a0a'; g.lineWidth = 8; g.strokeText(o.num, 60, -120); g.fillText(o.num, 60, -120); }
  g.fillStyle = 'rgba(255,255,255,.08)'; for (let yy = -176; yy < 176; yy += 8) g.fillRect(-246, yy, 362, 3);
  g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.ellipse(-170, -110, 60, 26, -.5, 0, TAU); g.fill();
  g.restore();
  g.restore();
  if (e) { lamp(null, e, x - 65 * s, y + 40 * s, 90 * s, '#fff0a0', .12 + .5 * fl); }
}
// contador de campanadas (arriba a la derecha, en coordenadas de pantalla). n = campanada; flash 0..1
export function bellBadge(g, e, n, flash = 0, x = 900, y = 560) {
  const sc = 1 + .18 * flash;
  g.save(); g.translate(x, y); g.rotate(-.06); g.scale(sc, sc);
  cel(g, circ(104, 24), { f: '#2a2448', s: '#16122a', h: '#5a5288', l: '#0a0816', so: [-8, -8], lw: 5 });
  cel(g, circ(84, 24), { ...U.face, f: mix(U.face.f, '#ffe36a', flash * .7), so: [-6, -6], lw: 4 });
  g.font = '700 30px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#2a2448'; g.beginPath(); g.roundRect(-118, -152, 236, 44, 18); g.fill(); g.fillStyle = '#ffe36a'; g.fillText('CAMPANADA', 0, -129);
  g.font = '700 100px Fredoka'; g.fillStyle = '#2a1424'; g.fillText(String(n), 0, 8);
  g.restore();
  if (e) { e.save(); e.translate(x, y); e.fillStyle = rgba('#ffd23f', .1 + .25 * flash); e.beginPath(); e.arc(0, 0, 110 * sc, 0, TAU); e.fill(); e.restore(); }
}
// pepita escupida / migas de uva
export function pip(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[-14, 0], [0, -9], [16, -2], [12, 8], [-6, 9]], { ...U.stone, so: [-3, -3], lw: 2.5 });
  g.restore();
}
