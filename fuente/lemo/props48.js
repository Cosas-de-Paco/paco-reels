// Atrezo del reel 48 «Propósitos de Año Nuevo»: libreta con la lista (líneas que se escriben y se tachan, año que cambia),
// boli, mancuerna, móvil con notificaciones (pantalla que brilla), bandeja de turrones
import { W, H, TAU, cel, line, mix, rgba } from './cel.js';
import { C, turron, plate } from './paco80.js';

export const N = {
  paper: { f: '#fbf4e2', s: '#d8c8a8', h: '#ffffff', l: '#4a3a2a' },
  cover: { f: '#e8545a', s: '#a02a40', h: '#ff9a8a', l: '#3a0a18' },
  ring: { f: '#c8c8d8', s: '#7a7a92', h: '#ffffff', l: '#2a2a3a' },
  pen: { f: '#3a6ae0', s: '#1e3a90', h: '#9ac0ff', l: '#0a1640' },
  iron: { f: '#5a5a6e', s: '#2e2e3e', h: '#9a9ab4', l: '#12121c' },
  phone: { f: '#2a2a3e', s: '#14141e', h: '#5a5a7a', l: '#0a0a12' },
  ink: '#2a3a8a',
};
export const ITEMS = ['1. Gimnasio', '2. Cero dulces', '3. Menos móvil'];

// libreta vista de frente, centro (x, y), ancho 560*s. o.w = progreso de escritura (0..4: título + 3 líneas),
// o.cross = [k1, k2, k3] tachado de cada línea (0..1), o.yx = tachado del año (0..1), o.ny = escritura del año nuevo (0..1)
export function libreta(g, x, y, s, rot = 0, o = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[-292, -372, 1], [292, -372, 1], [296, 382, 1], [-288, 386, 1]], { ...N.cover, so: [-8, -8], lw: 5 });
  cel(g, [[-280, -360, 1], [280, -360, 1], [280, 368, 1], [-280, 368, 1]], { ...N.paper, so: [-10, -8], ho: [5, 4], lw: 4 });
  for (let k = 0; k < 9; k++) line(g, [[-260, -190 + k * 64], [260, -190 + k * 64]], rgba('#7ab0e0', .55), 2);
  line(g, [[-200, -340], [-200, 350]], rgba('#e86a7a', .6), 2.5);
  for (let i = 0; i < 9; i++) { const rx = -240 + i * 60; cel(g, [[rx - 10, -392], [rx + 10, -392], [rx + 12, -344], [rx - 12, -344]], { ...N.ring, so: [-3, -3], lw: 3 }); }
  const w = o.w ?? 4;
  g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  const write = (txt, tx, ty, fs, k, col = N.ink) => {
    if (k <= 0) return 0;
    g.save(); g.font = `700 ${fs}px Fredoka`; const tw = g.measureText(txt).width;
    g.beginPath(); g.rect(tx - 10, ty - fs * 1.1, (tw + 20) * Math.min(1, k), fs * 1.5); g.clip();
    g.fillStyle = col; g.fillText(txt, tx, ty); g.restore(); return tw;
  };
  write('PROPÓSITOS', -190, -232, 50, Math.min(1, w));
  // año: 2027 (tachable) y 2028 encima
  g.save(); g.font = '700 50px Fredoka'; const yw = g.measureText('2027').width; g.restore();
  write('2027', 140, -232, 50, Math.min(1, w));
  if (o.yx > 0) strike(g, 132, -250, 132 + (yw + 16) * o.yx, -246, 9);
  if (o.ny > 0) write('2028', 130, -296, 56, o.ny, '#c8283a');
  ITEMS.forEach((txt, i) => {
    const ty = -110 + i * 128, k = Math.max(0, Math.min(1, w - 1 - i));
    const tw = write(txt, -180, ty, 64, k);
    if (k > 0) { cel(g, [[-252, ty - 50, 1], [-212, ty - 50, 1], [-212, ty - 10, 1], [-252, ty - 10, 1]], { f: '#ffffff', l: N.ink, lw: 4 }); }
    const c = (o.cross || [])[i] || 0;
    if (c > 0) strike(g, -190, ty - 24, -190 + (tw + 30) * c, ty - 18 + (i % 2 ? 4 : -4), 10);
  });
  g.restore();
}
function strike(g, x0, y0, x1, y1, w) {
  g.save(); g.strokeStyle = '#c8283a'; g.lineWidth = w; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 - 8, x1, y1); g.stroke(); g.restore();
}
// boli: punta en (x, y), apuntando abajo-izquierda
export function pen(g, x, y, s, rot = -.6) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[0, 0, 1], [16, -30, 1], [16, -250, 1], [-16, -250, 1], [-16, -30, 1]], { ...N.pen, so: [-6, 0], ho: [4, 0], lw: 4 });
  cel(g, [[-16, -250, 1], [16, -250, 1], [14, -280, 1], [-14, -280, 1]], { f: '#e8e8f0', s: '#9a9ab0', l: '#2a2a3a', lw: 3.5 });
  cel(g, [[16, -240, 1], [26, -236, 1], [26, -160, 1], [16, -164, 1]], { ...N.ring, lw: 3 });
  g.restore();
}
// mancuerna horizontal centrada en (x, y)
export function dumbbell(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[-230, -14, 1], [230, -14, 1], [230, 14, 1], [-230, 14, 1]], { ...N.ring, so: [0, -5], ho: [0, 3], lw: 4 });
  for (const sd of [-1, 1]) for (const [dx, r] of [[150, 92], [200, 74]]) {
    cel(g, [[sd * dx - 22, -r, 1], [sd * dx + 22, -r, 1], [sd * dx + 22, r, 1], [sd * dx - 22, r, 1]], { ...N.iron, so: [-8, -10], ho: [4, 5], lw: 4.5 });
  }
  g.font = '700 34px Fredoka'; g.fillStyle = '#e8e8f8'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.save(); g.translate(-175, 0); g.rotate(-Math.PI / 2); g.fillText('20', 0, 0); g.restore();
  g.restore();
}
// móvil boca arriba con notificaciones: n = número de la burbuja, glow 0..1
export function phoneUp(g, e, x, y, s, rot = 0, o = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const rr = (x0, y0, x1, y1, r) => { const p = new Path2D(); p.roundRect(x0, y0, x1 - x0, y1 - y0, r); return p; };
  cel(g, rr(-120, -230, 120, 230, 34), { ...N.phone, so: [-10, -8], ho: [5, 5], lw: 5 });
  const gl = o.glow ?? 1;
  const sc = g.createLinearGradient(0, -210, 0, 210); sc.addColorStop(0, mix('#20203a', '#4a8ae8', gl)); sc.addColorStop(1, mix('#181828', '#8a5ae8', gl));
  g.fillStyle = sc; g.fill(rr(-104, -212, 104, 212, 24));
  if (gl > .1) {
    g.fillStyle = rgba('#ffffff', .9 * gl);
    for (let k = 0; k < 3; k++) g.fill(rr(-84, -150 + k * 86, 84, -86 + k * 86, 14));
    g.fillStyle = '#ff3a4a'; g.beginPath(); g.arc(70, -170, 44, 0, TAU); g.fill();
    g.font = '700 42px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.fillText(String(o.n ?? 12), 70, -168);
  }
  g.restore();
  if (e && gl > 0) { e.save(); e.translate(x, y); e.rotate(rot); e.scale(s, s); e.fillStyle = rgba('#7ab0ff', .45 * gl); e.fillRect(-104, -212, 208, 424); e.fillStyle = rgba('#ff3a4a', .8 * gl); e.beginPath(); e.arc(70, -170, 50, 0, TAU); e.fill(); e.restore(); }
}
// móvil visto por detrás (Paco lo sujeta delante de la cara)
export function phoneBack(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const p = new Path2D(); p.roundRect(-120, -230, 240, 460, 34);
  cel(g, p, { ...N.phone, so: [-10, -8], ho: [5, 5], lw: 5 });
  g.fillStyle = '#0c0c14'; g.beginPath(); g.roundRect(-96, -206, 84, 120, 22); g.fill();
  for (const [cx, cy] of [[-70, -176], [-38, -116]]) { g.fillStyle = '#3a3a5a'; g.beginPath(); g.arc(cx, cy, 20, 0, TAU); g.fill(); }
  g.restore();
}
// plato con n turrones
export function turronPlate(g, x, y, s, n = 3) {
  plate(g, x, y, s);
  const P = [[-90, -10, -.15], [70, -20, .12], [-10, -50, .02]];
  for (let i = 0; i < n; i++) turron(g, x + P[i][0] * s, y + P[i][1] * s - 30 * s, s * .75, P[i][2]);
}
