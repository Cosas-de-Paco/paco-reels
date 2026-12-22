// Atrezo del reel 44 «Nochebuena con el cuñado»: gamba cocida, bandeja de gambas, mano del cuñado (jersey mostaza y reloj dorado)
import { W, H, TAU, cel, line, path, mix, rgba, rng } from './cel.js';
import { C } from './paco80.js';
import { hand } from './props32.js';

export const G = {
  shell: { f: '#ff7a4a', s: '#c8442e', h: '#ffc09a', l: '#5a160c' },
  meat: { f: '#fff0e4', s: '#f2b8a0', h: '#ffffff', l: '#8a3a2a' },
  tray: { f: '#e8e4f0', s: '#a8a2c0', h: '#ffffff', l: '#3a3658' },
  lemon: { f: '#ffe14a', s: '#d8a82a', h: '#fff6b0', l: '#5a4a0a' },
};
export const CUN = { f: '#d8a03a', s: '#9a6a1e', h: '#f6cc6a', l: '#3a2408' };   // jersey del cuñado

// gamba cocida de perfil: cabeza a la izquierda, cola a la derecha. o.sq = apretón 0..1 (se arruga y tiembla)
export function gamba(g, x, y, s, rot = 0, o = {}) {
  const sq = o.sq || 0;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s * (1 - .12 * sq), s * (1 + .1 * sq));
  // antenas y patas
  line(g, [[-118, -20], [-170, -80], [-230, -110], [-300, -100]], G.shell.l, 3);
  line(g, [[-112, -12], [-180, -50], [-250, -40]], G.shell.l, 3);
  for (let k = 0; k < 5; k++) line(g, [[-70 + k * 24, 34], [-80 + k * 24, 62 + (k % 2) * 6]], G.shell.s, 4);
  // cuerpo: segmentos en arco
  const N = 6;
  for (let i = N - 1; i >= 0; i--) {
    const a0 = Math.PI * (1.05 - i * .13), a1 = a0 - Math.PI * .15, R0 = 96 - i * 6, R1 = 40 - i * 3;
    const P = [[Math.cos(a0) * R0, -Math.sin(a0) * R0 + 30], [Math.cos(a1) * (R0 - 4), -Math.sin(a1) * (R0 - 4) + 30], [Math.cos(a1) * R1, -Math.sin(a1) * R1 + 30], [Math.cos(a0) * R1, -Math.sin(a0) * R1 + 30]];
    cel(g, P, { ...G.shell, so: [-6, -8], ho: [3, 4], lw: 3.5 });
  }
  // cola en abanico
  const ta = Math.PI * .22, tx = Math.cos(ta) * 70 + 10, ty = -Math.sin(ta) * 70 + 40;
  cel(g, [[tx - 14, ty - 10], [tx + 40, ty + 16], [tx + 30, ty + 40], [tx + 6, ty + 30], [tx - 18, ty + 44], [tx - 16, ty + 6]], { ...G.shell, f: mix(G.shell.f, '#ff3a2a', .25), so: [-4, -4], lw: 3 });
  // cabeza
  cel(g, [[-140, -6], [-96, -40], [-50, -46], [-40, 10], [-60, 40], [-110, 30]], { ...G.shell, so: [-10, -10], ho: [5, 5], lw: 4 });
  line(g, [[-140, -6], [-176, -16]], G.shell.l, 4);   // pico
  g.fillStyle = '#1a0a0a'; g.beginPath(); g.arc(-112, -14, 7, 0, TAU); g.fill();
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(-114, -17, 2.5, 0, TAU); g.fill();
  if (sq > .3) for (let k = 0; k < 3; k++) line(g, [[-30 + k * 20, -70], [-36 + k * 20, -96]], '#ffffff', 4);   // crujidos
  g.restore();
}
// bandeja ovalada con n gambas y medio limón
export function gambaTray(g, x, y, s, n = 12) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const ov = (rx, ry) => { const p = []; for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; p.push([Math.cos(a) * rx, Math.sin(a) * ry]); } return p; };
  cel(g, ov(260, 100), { ...G.tray, so: [-14, -10], ho: [8, 6], lw: 4 });
  cel(g, ov(200, 70), { f: G.tray.f, s: G.tray.s, so: [10, 8], l: mix(G.tray.l, G.tray.f, .5), lw: 2.5 });
  const R = rng(44);
  const P = []; for (let row = 0; row < 3; row++) for (let j = 0; j < 5 - row; j++) P.push([(j - (4 - row) / 2) * 78, 20 - row * 34]);
  for (let i = Math.min(n, P.length) - 1; i >= 0; i--) gamba(g, P[i][0] + (R() - .5) * 10, P[i][1], .42, (R() - .5) * .5);
  cel(g, [[150, -10], [200, -40], [220, 0], [200, 30]], { ...G.lemon, so: [-4, -4], lw: 3 });
  g.restore();
}
// mano del cuñado desde la izquierda (jersey mostaza, reloj dorado); si o.gamba, la sujeta entre los dedos
export function cunHand(g, x, y, s, closed = .5, rot = 0, o = {}) {
  hand(g, x, y, s, closed, rot, CUN);
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[-120, -94, 1], [-74, -92, 1], [-74, 92, 1], [-120, 94, 1]], { ...C.gold, so: [-6, -10], ho: [3, 4], lw: 4 });   // reloj
  g.restore();
  if (o.gamba) {
    const gs = o.gs || 1, ox = 60 + 110 * gs, c = Math.cos(rot), sn = Math.sin(rot), gx = x + (ox * c - 10 * sn) * s, gy = y + (ox * sn + 10 * c) * s;
    const sh = o.sq ? Math.sin(o.t * 90) * 6 * o.sq : 0;
    gamba(g, gx + sh, gy - 30 * s * gs, s * gs, rot + (o.grot || 0), { sq: o.sq });
    // dedo pulgar por delante
    g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
    cel(g, [[40, -40 + 18 * closed], [80, -60], [110, -46], [80, -10 + 20 * closed]], { ...C.skin, so: [0, -6], lw: 4 });
    g.restore();
  }
}
