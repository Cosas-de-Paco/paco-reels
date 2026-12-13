// Atrezo del reel 34 «Mamá organiza Nochebuena»: móvil (pantalla de llamada, por detrás), bocadillos de diálogo, croqueta, encimera de cocina
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, vgrad, airbrush } from './cel.js';
import { C, pacoHand } from './paco80.js';

export const M = {
  phone: { f: '#2a2a3e', s: '#14141e', h: '#5a5a7a', l: '#0a0a12' },
  croq: { f: '#d8913e', s: '#9a5a22', h: '#ffc272', l: '#4a2410' },
  wood: { f: '#b8774a', s: '#7a4a2e', h: '#e0a676', l: '#3a1e10' },
  tile: '#e6e0d0',
};
const R4 = (x0, y0, x1, y1) => [[x0, y0, 1], [x1, y0, 1], [x1, y1, 1], [x0, y1, 1]];
const rr = (x0, y0, x1, y1, r) => { const p = new Path2D(); p.roundRect(x0, y0, x1 - x0, y1 - y0, r); return p; };

// móvil de cara: pantalla de llamada entrante «Mamá». ring = 0..1 pulso de los botones
export function phoneFront(g, e, x, y, s, rot = 0, o = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, rr(-120, -240, 120, 240, 34), { ...M.phone, so: [-10, -8], ho: [5, 5], lw: 5 });
  const sc = g.createLinearGradient(0, -220, 0, 220); sc.addColorStop(0, '#3a2a7a'); sc.addColorStop(1, '#ff6a8a');
  g.fillStyle = sc; g.fill(rr(-104, -222, 104, 222, 24));
  // foto de mamá (círculo con pelo y gafas)
  g.fillStyle = '#fff0e0'; g.beginPath(); g.arc(0, -90, 58, 0, TAU); g.fill();
  g.fillStyle = '#6a3a2a'; g.beginPath(); g.arc(0, -110, 50, Math.PI, TAU); g.fill();
  g.fillStyle = C.skin.f; g.beginPath(); g.arc(0, -84, 36, 0, TAU); g.fill();
  g.strokeStyle = '#3a1c18'; g.lineWidth = 4; for (const sx of [-15, 15]) { g.beginPath(); g.arc(sx, -88, 11, 0, TAU); g.stroke(); }
  g.beginPath(); g.arc(0, -72, 10, .2, Math.PI - .2); g.stroke();
  g.font = '700 46px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.fillText('MAMÁ', 0, 10);
  g.font = '600 24px Fredoka'; g.fillStyle = 'rgba(255,255,255,.8)'; g.fillText(o.sub || 'llamada entrante', 0, 52);
  const p = 1 + .15 * (o.ring || 0);
  for (const [bx, c] of [[-52, '#ff4a5a'], [52, '#3ad06a']]) { g.fillStyle = c; g.beginPath(); g.arc(bx, 160, 30 * (bx > 0 ? p : 1), 0, TAU); g.fill(); }
  g.restore();
  if (e) { e.save(); e.translate(x, y); e.rotate(rot); e.scale(s, s); e.fillStyle = rgba('#ff7aa0', .35); e.fill(rr(-104, -222, 104, 222, 24)); e.fillStyle = rgba('#3ad06a', .7 * (o.ring || 0)); e.beginPath(); e.arc(52, 160, 40, 0, TAU); e.fill(); e.restore(); }
}
// Paco con el móvil en la oreja derecha (pantalla hacia fuera = vemos la parte de atrás). Llamar después de paco() con el mismo x, y, s.
export function phoneEar(g, x, y, s) {
  const ex = x + 250 * s, ey = y + 10 * s;
  pacoHand(g, ex + 40 * s, ey + 90 * s, .8 * s, .6, 1.45);
  g.save(); g.translate(ex, ey); g.rotate(.18); g.scale(s, s);
  cel(g, rr(-40, -170, 60, 150, 26), { ...M.phone, so: [-8, -6], ho: [4, 4], lw: 5 });
  g.fillStyle = '#10101a'; g.beginPath(); g.arc(30, -130, 12, 0, TAU); g.fill();
  g.restore();
  // dedos por delante del móvil
  g.save(); g.translate(ex + 10 * s, ey + 40 * s); g.rotate(.18); g.scale(s, s);
  for (let k = 0; k < 3; k++) cel(g, [[-58, -20 + k * 34], [10, -26 + k * 34], [24, -10 + k * 34], [10, 6 + k * 34], [-58, 6 + k * 34]], { ...C.skin, so: [0, -6], lw: 4 });
  g.restore();
}
// bocadillo: tail hacia (tx, ty); o.who = 'mama' | 'paco'
export function bubble(g, x, y, text, tx, ty, o = {}) {
  const pop = o.pop ?? 1; if (pop <= 0) return;
  const lines = text.split('\n'), fs = o.fs || 58, lh = fs * 1.22;
  g.save(); g.font = `700 ${fs}px Fredoka`;
  const w = Math.max(...lines.map(l => g.measureText(l).width)) + 70, h = lines.length * lh + 50;
  const mama = o.who === 'mama';
  const fill = mama ? '#ffe0ec' : '#f4fbff', edge = mama ? '#7a1e4a' : '#1e3a5a';
  g.translate(x, y); g.scale(pop, pop);
  g.fillStyle = 'rgba(20,8,30,.3)'; g.beginPath(); g.roundRect(-w / 2 + 6, -h / 2 + 10, w, h, 40); g.fill();
  g.fillStyle = fill; g.strokeStyle = edge; g.lineWidth = 6;
  const ax = (tx - x) / pop, ay = (ty - y) / pop, bx = Math.max(-w / 2 + 50, Math.min(w / 2 - 50, ax * .3));
  g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 40); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(bx - 34, ay > 0 ? h / 2 - 4 : -h / 2 + 4); g.lineTo(ax, ay); g.lineTo(bx + 34, ay > 0 ? h / 2 - 4 : -h / 2 + 4); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(bx - 34, ay > 0 ? h / 2 : -h / 2); g.lineTo(ax, ay); g.lineTo(bx + 34, ay > 0 ? h / 2 : -h / 2); g.stroke();
  if (mama || o.label) { g.font = '700 30px Fredoka'; g.fillStyle = edge; g.textAlign = 'left'; g.fillText(o.label || 'MAMÁ', -w / 2 + 26, -h / 2 + 6); g.font = `700 ${fs}px Fredoka`; }
  g.fillStyle = mama ? '#4a0e2a' : '#10263e'; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => g.fillText(l, 0, -h / 2 + 25 + lh / 2 + i * lh + 2));
  g.restore();
}
export function croqueta(g, x, y, s, rot = 0, seed = 1) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[-70, -34], [-20, -42], [40, -40], [72, -20], [76, 18], [44, 40], [-20, 42], [-68, 30], [-80, 0]], { ...M.croq, so: [-8, -10], ho: [5, 5], lw: 4,
    clipFn: (g) => { const R = rng(seed); for (let i = 0; i < 26; i++) { g.fillStyle = R() < .5 ? M.croq.s : M.croq.h; g.fillRect(-70 + R() * 140, -36 + R() * 72, 5, 5); } } });
  g.restore();
}
// cocina: azulejos, ventana de noche, encimera de madera (top = y de la encimera). Devuelve { bgC, bgE }
export function kitchenPlate(top = 1330) {
  const [bgC, bg] = canvas(W, H), [bgE, be] = canvas(W, H);
  vgrad(bg, 0, 0, W, H, [[0, '#3a3058'], [.5, '#6a4a6a'], [1, '#4a2a3a']]);
  bg.save(); bg.globalAlpha = .55;
  for (let y = 200; y < top; y += 90) for (let x = (y / 90 % 2) * 45 - 45; x < W; x += 90) { bg.fillStyle = mix(M.tile, '#8a7aa8', .55 + ((x + y) % 7) * .02); bg.fillRect(x + 3, y + 3, 84, 84); }
  bg.restore();
  airbrush(bg, 540, 380, 560, 420, '#ffc27a', .35, .9);
  // lámpara colgante
  bg.fillStyle = '#20182a'; bg.fillRect(536, 0, 8, 170);
  cel(bg, [[440, 250, 1], [640, 250, 1], [590, 170, 1], [490, 170, 1]], { f: '#c8333e', s: '#861d3a', h: '#f2716a', l: '#3a0a12', so: [-10, 0], ho: [4, 0], lw: 4 });
  const lg = be.createRadialGradient(540, 270, 0, 540, 270, 520); lg.addColorStop(0, rgba('#ffd08a', .9)); lg.addColorStop(1, rgba('#ffd08a', 0)); be.fillStyle = lg; be.fillRect(0, 0, W, 900);
  bg.fillStyle = '#fff4d0'; bg.beginPath(); bg.ellipse(540, 256, 60, 14, 0, 0, TAU); bg.fill();
  // encimera
  cel(bg, R4(-10, top, W + 10, top + 60), { ...M.wood, so: [0, -12], ho: [0, 6], lw: 4 });
  cel(bg, R4(-10, top + 60, W + 10, H + 10), { ...M.wood, f: mix(M.wood.f, '#000000', .2), lw: 4 });
  for (let x = 120; x < W; x += 280) line(bg, [[x, top + 90], [x, H]], M.wood.l, 3);
  return { bgC, bgE };
}
