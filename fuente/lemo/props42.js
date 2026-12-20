// Atrezo del reel 42 «El Gordo»: tele de tubo con mueble de madera (pantalla emisiva con «EL GORDO», bola o número),
// décimo en grande para comprobar cifra a cifra (cifras que se encienden en verde, fecha del sorteo legible)
import { W, H, TAU, cel, line, mix, rgba, rng, vgrad } from './cel.js';
import { lamp } from './fx.js';

export const T42 = {
  wood: { f: '#9a5a34', s: '#5e321e', h: '#d08a5a', l: '#2a120a' },
  bezel: { f: '#3a3448', s: '#1e1a2a', h: '#6a6280', l: '#0a0812' },
  paper: { f: '#fbf2dc', s: '#d8c8a4', h: '#ffffff', l: '#4a3420' },
};
const R4 = (x0, y0, x1, y1) => [[x0, y0, 1], [x1, y0, 1], [x1, y1, 1], [x0, y1, 1]];
const rr = (x0, y0, x1, y1, r) => { const p = new Path2D(); p.roundRect(x0, y0, x1 - x0, y1 - y0, r); return p; };

// tele de tubo: o.show = 'gordo' | 'num'; o.num = texto grande; o.flash 0..1; o.t para la bola que gira
export function tele(g, e, x, y, s, o = {}) {
  const t = o.t || 0, fl = o.flash || 0;
  g.save(); g.translate(x, y); g.scale(s, s);
  line(g, [[-20, -250], [-150, -420]], '#2a2438', 6); line(g, [[20, -250], [140, -440]], '#2a2438', 6);   // antena
  for (const [ax, ay] of [[-150, -420], [140, -440]]) { g.fillStyle = '#c8c0d8'; g.beginPath(); g.arc(ax, ay, 9, 0, TAU); g.fill(); }
  cel(g, [[-60, -250, 1], [60, -250, 1], [40, -226, 1], [-40, -226, 1]], { ...T42.bezel, lw: 4 });
  cel(g, rr(-300, -230, 300, 230, 30), { ...T42.wood, so: [-26, -18], ho: [10, 8], lw: 5 });
  cel(g, rr(-270, -200, 140, 200, 40), { ...T42.bezel, so: [-12, -10], lw: 5 });
  // pantalla
  const sc = g.createRadialGradient(-65, 0, 20, -65, 0, 240);
  sc.addColorStop(0, mix('#3a5ad8', '#ffffff', .1 + .15 * fl)); sc.addColorStop(1, '#141a48');
  g.fillStyle = sc; g.fill(rr(-246, -176, 116, 176, 34));
  g.save(); g.clip(rr(-246, -176, 116, 176, 34));
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (o.show === 'num') {
    g.font = '700 220px Fredoka'; g.fillStyle = '#ffe36a'; g.strokeStyle = '#6a3a0a'; g.lineWidth = 10; g.strokeText(o.num, -65, 12); g.fillText(o.num, -65, 12);
  } else {
    const bx = -65, by = 40, br = 96;   // bombo con bolas
    g.strokeStyle = '#ffd890'; g.lineWidth = 7; g.beginPath(); g.arc(bx, by, br, 0, TAU); g.stroke();
    for (let k = 0; k < 6; k++) { const a = t * 3 + k / 6 * TAU; g.fillStyle = k % 2 ? '#ffe36a' : '#ffffff'; g.beginPath(); g.arc(bx + Math.cos(a) * br * .6, by + Math.sin(a) * br * .5, 18, 0, TAU); g.fill(); }
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + t; line(g, [[bx, by], [bx + Math.cos(a) * br, by + Math.sin(a) * br]], 'rgba(255,216,144,.45)', 3); }
    g.font = '700 64px Fredoka'; g.fillStyle = '#ffe36a'; g.strokeStyle = '#6a3a0a'; g.lineWidth = 7; g.strokeText('EL GORDO', -65, -116); g.fillText('EL GORDO', -65, -116);
  }
  g.fillStyle = 'rgba(255,255,255,.08)'; for (let yy = -176; yy < 176; yy += 8) g.fillRect(-246, yy, 362, 3);   // líneas de barrido
  g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.ellipse(-170, -110, 60, 26, -.5, 0, TAU); g.fill();
  g.restore();
  // panel de mandos
  for (const ky of [-120, -20]) { cel(g, [[190, ky - 34, 1], [254, ky - 34, 1], [254, ky + 30, 1], [190, ky + 30, 1]].map(p => p), { ...T42.bezel, lw: 3 }); g.fillStyle = '#c8c0d8'; g.beginPath(); g.arc(222, ky, 22, 0, TAU); g.fill(); line(g, [[222, ky], [222 + 16 * Math.cos(ky), ky + 16 * Math.sin(ky)]], '#2a2438', 4); }
  for (let k = 0; k < 6; k++) line(g, [[186, 70 + k * 20], [258, 70 + k * 20]], T42.wood.l, 4);
  for (const lx of [-220, 220]) cel(g, R4(lx - 18, 230, lx + 18, 300), { ...T42.wood, f: T42.wood.s, lw: 4 });
  g.restore();
  if (e) { e.save(); e.translate(x, y); e.scale(s, s); e.fillStyle = rgba('#7a9aff', .12 + .1 * fl); e.fill(rr(-246, -176, 116, 176, 34)); e.restore(); lamp(null, e, x - 65 * s, y, 60 * s, '#8ab0ff', .15 + .15 * fl); }
}

// décimo en grande (900 × 520 a s = 1) centrado en (x, y)
// o.num cifras; o.hit = cuántas cifras ya coinciden (se encienden en verde); o.last = 0..1 pulso de la cifra que se está cantando;
// o.date = texto de la fecha; o.dateHot = 0..1 la fecha se pone en rojo y brilla
export let DATEX = 330;   // x local del año en la fecha (para encuadrar el zoom)
export function decimoXL(g, e, x, y, s, rot = 0, o = {}) {
  const num = o.num || '72418', hit = o.hit || 0;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, R4(-450, -260, 450, 260), { ...T42.paper, so: [-16, -14], ho: [8, 8], lw: 6, clipFn: (g) => {
    vgrad(g, -450, -260, 900, 520, [[0, '#ffe6c8'], [1, '#f6d2e0']]);
    g.strokeStyle = rgba('#c8323c', .18); g.lineWidth = 3; for (let k = -12; k < 30; k++) { g.beginPath(); g.moveTo(-450 + k * 46, -260); g.lineTo(-450 + k * 46 - 160, 260); g.stroke(); }
    g.fillStyle = '#c8323c'; g.fillRect(-450, -260, 900, 90);
  } });
  line(g, [[-250, -170], [-250, 260]], rgba('#4a3420', .45), 3);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 52px Fredoka'; g.fillStyle = '#fff3e0'; g.fillText('LOTERÍA NACIONAL', 0, -215);
  // escudo/sello
  g.fillStyle = '#e8b83a'; g.beginPath(); g.arc(-350, 60, 62, 0, TAU); g.fill(); g.strokeStyle = '#4a3420'; g.lineWidth = 5; g.stroke();
  g.font = '700 30px Fredoka'; g.fillStyle = '#4a3420'; g.fillText('20 €', -350, 62);
  // cifras
  const x0 = -150, dx = 120, cy = -40;
  for (let i = 0; i < num.length; i++) {
    const cx = x0 + i * dx + 40;
    if (i < hit) { g.fillStyle = '#7dff8a'; g.beginPath(); g.roundRect(cx - 54, cy - 80, 108, 160, 22); g.fill(); g.strokeStyle = '#1e6a2a'; g.lineWidth = 6; g.stroke(); }
    else if (i === hit && o.last) { const p = o.last; g.fillStyle = rgba('#ffe36a', .4 + .5 * p); g.beginPath(); g.roundRect(cx - 54, cy - 80, 108, 160, 22); g.fill(); }
    g.font = '700 150px Fredoka'; g.fillStyle = '#2a1424'; g.fillText(num[i], cx, cy + 6);
  }
  // fecha del sorteo
  const dh = o.dateHot || 0;
  const dt = o.date || 'Sorteo del 22 de diciembre de 2025', yr = dt.slice(-4);
  g.font = '700 44px Fredoka'; const dw = g.measureText(dt).width, yw = g.measureText(yr).width;
  const yx = 90 + dw / 2 - yw / 2; DATEX = yx;
  g.fillStyle = '#2a1424'; g.fillText(dt, 90, 150);
  if (dh > 0) { g.fillStyle = rgba('#e8202a', dh); g.fillText(yr, yx, 150); g.strokeStyle = rgba('#e8202a', dh); g.lineWidth = 8; g.beginPath(); g.ellipse(yx, 150, yw / 2 + 30, 50, -.05, 0, TAU); g.stroke(); }
  g.font = '600 30px Fredoka'; g.fillStyle = rgba('#4a3420', .7); g.fillText('FRACCIÓN 1ª · SERIE 3ª', 90, 216);
  g.restore();
  if (e) {
    e.save(); e.translate(x, y); e.rotate(rot); e.scale(s, s); e.fillStyle = '#000'; e.fillRect(-450, -260, 900, 520);
    for (let i = 0; i < hit; i++) { const cx = x0 + i * dx + 40; e.fillStyle = rgba('#5aff7a', .55); e.beginPath(); e.roundRect(cx - 60, cy - 86, 120, 172, 24); e.fill(); }
    if (dh > 0) { e.fillStyle = rgba('#ff3030', .6 * dh); e.beginPath(); e.ellipse(DATEX, 150, 110, 60, 0, 0, TAU); e.fill(); }
    e.restore();
  }
}
// confeti dorado / décimos volando (celebración)
export function confetti(g, e, t, n = 60, seed = 42) {
  const R = rng(seed), cols = ['#ffd23f', '#ff4f7a', '#4fd4ff', '#7dff8a', '#ffffff', '#ff9a3c'];
  for (let i = 0; i < n; i++) {
    const x = R() * W, sp = 300 + R() * 500, y = ((R() * H + t * sp) % (H + 100)) - 50, a = t * (3 + R() * 6) + R() * 6;
    g.save(); g.translate(x + Math.sin(t * 2 + i) * 30, y); g.rotate(a); g.fillStyle = cols[i % 6]; g.fillRect(-14, -6, 28, 12 * Math.abs(Math.cos(a))); g.restore();
  }
}
