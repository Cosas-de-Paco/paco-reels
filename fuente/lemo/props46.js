// Atrezo del reel 46 «El turrón duro»: tableta de turrón de Alicante (entera o partida), cuchillo (que se dobla), martillo, plato roto, estrellitas de mareo
import { W, H, TAU, cel, line, path, mix, rgba, rng } from './cel.js';
import { C } from './paco80.js';

export const D = {
  nougat: { f: '#f1d9a4', s: '#c79e62', h: '#fff3cf', l: '#5c3a1a' },
  almond: { f: '#c0814a', s: '#82502a', h: '#eab57e', l: '#3e220c' },
  wafer: { f: '#fbf7ec', s: '#d6cbb4', l: '#6a5a44' },
  steel: { f: '#d8dee8', s: '#8a94aa', h: '#ffffff', l: '#2a3044' },
  wood: { f: '#9a5a32', s: '#5e3218', h: '#d08a56', l: '#2a1408' },
  iron: { f: '#6a7084', s: '#3a3e52', h: '#b4bccc', l: '#14161e' },
};
// tableta de turrón duro, 300x130 local. o.part: 'L' mitad izquierda, 'R' mitad derecha (borde roto en x=0); o.marks: marcas de dientes (0..1)
export function duro(g, e, x, y, s, rot = 0, o = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const jag = [[0, -62], [-12, -38], [8, -14], [-10, 10], [10, 34], [-6, 62]];
  let P;
  if (o.part === 'L') P = [[-150, -62, 1], [0, -62, 1], ...jag.slice(1, -1), [-6, 62, 1], [-150, 62, 1]];
  else if (o.part === 'R') P = [[0, -62, 1], [150, -62, 1], [150, 62, 1], [-6, 62, 1], ...jag.slice(1, -1).reverse()];
  else P = [[-150, -62, 1], [150, -62, 1], [150, 62, 1], [-150, 62, 1]];
  cel(g, P, { ...D.nougat, so: [-12, -12], ho: [6, 6], lw: 5,
    clipFn: (g) => {
      const R = rng(46);
      for (let i = 0; i < 16; i++) { const ax = -135 + (i % 8) * 38 + R() * 14, ay = i < 8 ? -24 + R() * 10 : 22 + R() * 10, rr = R() * 1.4 - .7;
        g.save(); g.translate(ax, ay); g.rotate(rr);
        cel(g, [[-22, 0], [-8, -13], [14, -12], [24, 0], [12, 12], [-10, 12]], { ...D.almond, so: [-5, -4], ho: [3, 2], lw: 3 }); g.restore(); }
    } });
  // obleas arriba y abajo
  const top = o.part === 'L' ? [[-150, -62, 1], [0, -62, 1], [-2, -52, 1], [-150, -52, 1]] : o.part === 'R' ? [[0, -62, 1], [150, -62, 1], [150, -52, 1], [-2, -52, 1]] : [[-150, -62, 1], [150, -62, 1], [150, -52, 1], [-150, -52, 1]];
  cel(g, top, { ...D.wafer, lw: 3.5 });
  cel(g, top.map(p => [p[0], -p[1], 1]), { ...D.wafer, lw: 3.5 });
  if (o.marks) { g.strokeStyle = rgba(D.nougat.l, .7 * o.marks); g.lineWidth = 3; for (const yy of [-20, 0, 20]) { g.beginPath(); g.moveTo(146, yy - 6); g.lineTo(138, yy); g.lineTo(146, yy + 6); g.stroke(); } }
  g.restore();
}
// cuchillo: mango a la derecha, hoja hacia la izquierda. bend 0..1 (la hoja se dobla hacia arriba en U)
export function knife(g, x, y, s, rot = 0, bend = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const N = 12, top = [], bot = []; let cx = 0, cy = 0;
  for (let i = 0; i <= N; i++) { const u = i / N, a = bend * Math.PI * .95 * u;   // dirección: hacia -x, girando hacia arriba
    if (i) { cx -= Math.cos(a) * 300 / N; cy -= Math.sin(a) * 300 / N; }
    const w = 30 * (1 - .6 * u * u), nx = -Math.sin(a), ny = Math.cos(a);
    top.push([cx - nx * w * .15, cy - ny * w * .15]); bot.push([cx + nx * w, cy + ny * w]); }
  cel(g, [...top, ...bot.reverse()], { ...D.steel, so: [-6, -6], ho: [4, -6], lw: 4 });
  cel(g, [[0, -20, 1], [16, -24, 1], [16, 34, 1], [0, 30, 1]], { ...D.steel, f: '#b8bcc8', lw: 4 });
  cel(g, [[16, -16], [180, -18], [196, 4], [180, 26], [16, 24]], { ...D.wood, so: [-6, -8], ho: [4, 4], lw: 4.5 });
  for (const rx of [60, 130]) { g.fillStyle = '#e8e0d0'; g.beginPath(); g.arc(rx, 4, 6, 0, TAU); g.fill(); }
  g.restore();
}
// martillo: mango hacia abajo-derecha desde la cabeza en (x,y). o.head=false: sin cabeza (salió volando)
export function hammer(g, x, y, s, rot = 0, o = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[-14, 0], [14, 0], [18, 380, 1], [-18, 380, 1]], { ...D.wood, so: [-6, -6], ho: [4, 4], lw: 4.5 });
  cel(g, [[-20, 300, 1], [20, 300, 1], [22, 390, 1], [-22, 390, 1]], { f: '#c8333e', s: '#861d3a', h: '#f2716a', l: '#4a0e1e', so: [-5, -5], lw: 4 });
  if (o.head !== false) cel(g, [[-110, -40, 1], [80, -40, 1], [110, -26], [110, 26], [80, 40, 1], [-110, 40, 1]], { ...D.iron, so: [-10, -10], ho: [6, 6], lw: 5 });
  g.restore();
}
export function hammerHead(g, x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); cel(g, [[-110, -40, 1], [80, -40, 1], [110, -26], [110, 26], [80, 40, 1], [-110, 40, 1]], { ...D.iron, so: [-10, -10], ho: [6, 6], lw: 5 }); g.restore(); }
// plato partido en trozos que se separan (k 0..1)
export function brokenPlate(g, x, y, s, k = 1) {
  const pieces = [[-1, -.2], [-.3, .8], [.6, .5], [.9, -.4], [.1, -.9]];
  g.save(); g.translate(x, y); g.scale(s, s);
  for (let i = 0; i < 5; i++) {
    const a0 = i / 5 * TAU + .3, a1 = (i + 1) / 5 * TAU + .3, [dx, dy] = pieces[i];
    const P = [[0, 0, 1]]; for (let j = 0; j <= 6; j++) { const a = a0 + (a1 - a0) * j / 6; P.push([Math.cos(a) * 260, Math.sin(a) * 92, j === 0 || j === 6 ? 1 : 0]); }
    g.save(); g.translate(dx * 60 * k, dy * 24 * k); g.rotate((i - 2) * .05 * k);
    cel(g, P, { ...C.plate, so: [-12, -8], ho: [6, 4], lw: 4 });
    g.restore();
  }
  g.restore();
}
// estrellitas de mareo girando alrededor de (x, y)
export function dizzy(g, e, x, y, rx, t, n = 5) {
  for (let i = 0; i < n; i++) {
    const a = t * 5 + i / n * TAU, sx = x + Math.cos(a) * rx, sy = y + Math.sin(a) * rx * .3, r = 30;
    const st = []; for (let k = 0; k < 10; k++) { const b = k / 10 * TAU - Math.PI / 2, rr = k % 2 ? r * .42 : r; st.push([sx + Math.cos(b) * rr, sy + Math.sin(b) * rr, 1]); }
    cel(g, st, { ...C.gold, ho: [3, 3], lw: 3 });
    if (e) { e.fillStyle = rgba('#ffd23f', .6); e.beginPath(); e.arc(sx, sy, r * .7, 0, TAU); e.fill(); }
  }
}
