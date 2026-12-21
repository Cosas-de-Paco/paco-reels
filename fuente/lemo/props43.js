// Atrezo del reel 43 «Mamá cocina para cuarenta»: fuente de croquetas, olla con vapor, pollo asado (y sus huesos), plato montaña de croquetas, pavo gigante
import { W, H, TAU, cel, line, path, mix, rgba, rng } from './cel.js';
import { C } from './paco80.js';
import { croqueta } from './props34.js';

export const F = {
  tray: { f: '#e8e4f0', s: '#a8a2c0', h: '#ffffff', l: '#3a3658' },
  pot: { f: '#c8333e', s: '#7a1a2e', h: '#ff7a7a', l: '#3a0a12' },
  stew: { f: '#c87a3a', s: '#8a4a1e', h: '#f0b06a', l: '#4a2410' },
  roast: { f: '#c8782e', s: '#84461a', h: '#f6b25a', l: '#4a240a' },
  bone: { f: '#f4ecd8', s: '#c8b89a', h: '#ffffff', l: '#5a4a30' },
  green: { f: '#5aa04a', s: '#2a6a2e', h: '#9ad87a', l: '#143414' },
};
const oval = (rx, ry, n = 28) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; p.push([Math.cos(a) * rx, Math.sin(a) * ry]); } return p; };

// fuente ovalada con n croquetas (n = 0 → vacía con migas)
export function fuente(g, x, y, s, n = 9, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, oval(230, 96), { ...F.tray, so: [-12, -10], ho: [6, 6], lw: 4 });
  cel(g, oval(180, 66), { f: F.tray.f, s: F.tray.s, so: [10, 8], l: mix(F.tray.l, F.tray.f, .5), lw: 2.5 });
  const P = [[-110, 10], [0, 14], [110, 10], [-55, -10], [55, -10], [-120, -26], [120, -26], [0, -30], [-60, -46], [60, -46], [0, -62], [-30, -80], [30, -80]];
  if (n === 0) { const R = rng(9); g.fillStyle = mix(F.stew.s, F.tray.s, .4); for (let i = 0; i < 16; i++) { g.beginPath(); g.arc(-120 + R() * 240, -30 + R() * 60, 4 + R() * 4, 0, TAU); g.fill(); } }
  else for (let i = Math.min(n, P.length) - 1; i >= 0; i--) croqueta(g, P[i][0], P[i][1], .62, (i % 3 - 1) * .2, i + 1);
  g.restore();
}
// olla con guiso y vapor. o.empty = rebañada
export function olla(g, e, x, y, s, t = 0, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  for (const sd of [-1, 1]) cel(g, [[sd * 150, -70], [sd * 205, -80], [sd * 210, -40], [sd * 150, -36]], { ...F.pot, f: F.pot.s, lw: 4 });   // asas
  cel(g, [[-160, -70, 1], [160, -70, 1], [150, 90], [0, 110], [-150, 90]], { ...F.pot, so: [-18, -10], ho: [8, 6], lw: 5 });
  cel(g, oval(160, 40).map(p => [p[0], p[1] - 70]), { f: F.pot.s, l: F.pot.l, lw: 4 });
  g.save(); g.translate(0, -66);
  cel(g, oval(140, 32), o.empty ? { f: '#3a1e1a', s: '#2a1410', so: [0, 8], l: F.pot.l, lw: 3 } : { ...F.stew, so: [0, -8], lw: 3, clipFn: (g) => { const R = rng(4); for (let i = 0; i < 12; i++) { g.fillStyle = i % 3 ? F.stew.h : '#e8d070'; g.beginPath(); g.arc(-110 + R() * 220, -18 + R() * 36, 8 + R() * 8, 0, TAU); g.fill(); } } });
  g.restore();
  if (!o.empty) for (let k = 0; k < 3; k++) {   // vapor
    const ph = (t * .7 + k / 3) % 1, sx = -60 + k * 60;
    g.save(); g.globalAlpha = .5 * Math.sin(ph * Math.PI);
    line(g, [[sx, -90 - ph * 40], [sx + 20, -140 - ph * 80], [sx - 10, -190 - ph * 110], [sx + 14, -240 - ph * 130]], '#fff4ec', 10);
    g.restore();
  }
  g.restore();
}
// pollo (o pavo) asado en bandeja. o.bones = solo los huesos
export function pollo(g, x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  cel(g, oval(250, 90), { ...F.tray, so: [-12, -10], ho: [6, 6], lw: 4 });
  if (o.bones) {
    for (const [bx, by, r] of [[-60, -10, .3], [40, 0, -.4], [0, -30, .1], [90, -20, .8]]) {
      g.save(); g.translate(bx, by); g.rotate(r);
      cel(g, [[-60, -8, 1], [60, -8, 1], [60, 8, 1], [-60, 8, 1]], { ...F.bone, lw: 3 });
      for (const ex of [-62, 62]) for (const ey of [-10, 10]) cel(g, oval(12, 12, 10).map(p => [p[0] + ex, p[1] + ey]), { ...F.bone, lw: 3 });
      g.restore();
    }
  } else {
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; cel(g, oval(26, 16, 10).map(p => [p[0] + Math.cos(a) * 190, p[1] + Math.sin(a) * 62]), { ...F.green, so: [-4, -4], lw: 3 }); }   // lechuga
    cel(g, [[-150, -10], [-120, -90], [-20, -130], [100, -110], [160, -40], [140, 40], [40, 70], [-90, 60]], { ...F.roast, so: [-20, -18], ho: [10, 10], lw: 5 });
    for (const sd of [-1, 1]) {   // muslos con hueso
      cel(g, [[sd * 120, -40], [sd * 200, -80], [sd * 230, -40], [sd * 190, 20], [sd * 130, 20]], { ...F.roast, so: [sd * -8, -10], ho: [5, 5], lw: 4 });
      cel(g, [[sd * 216, -66, 1], [sd * 256, -96, 1], [sd * 266, -82, 1], [sd * 226, -52, 1]], { ...F.bone, lw: 3 });
    }
    g.fillStyle = rgba('#ffffff', .6); g.beginPath(); g.ellipse(-40, -96, 40, 10, -.3, 0, TAU); g.fill();
  }
  g.restore();
}
// plato con montaña de n croquetas (pirámide); devuelve la y de la cima
export function plateMountain(g, x, y, s, n) {
  g.save(); g.translate(x, y); g.scale(s, s);
  cel(g, oval(260, 92), { ...F.tray, so: [-14, -10], ho: [8, 6], lw: 4 });
  cel(g, oval(180, 60), { f: F.tray.f, s: F.tray.s, so: [10, 8], l: mix(F.tray.l, F.tray.f, .5), lw: 2.5 });
  let k = 0, top = 0;
  for (let row = 0; k < n; row++) {
    const per = Math.max(1, 4 - row), yy = -10 - row * 50;
    for (let j = 0; j < per && k < n; j++, k++) { const xx = (j - (per - 1) / 2) * 92; croqueta(g, xx, yy, .7, ((k * 5) % 3 - 1) * .15, k + 2); top = yy - 30; }
  }
  g.restore();
  return y + top * s;
}
