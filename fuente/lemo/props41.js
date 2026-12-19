// Atrezo del reel 41 «El décimo de la oficina»: oficina pintada al atardecer (fluorescentes, espumillón, mesas del fondo),
// mesa de Paco en primer plano con monitor, décimo de lotería, papeleta de participación, compañeros a contraluz, jefe sin micro, silla vacía
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, airbrush, vgrad } from './cel.js';
import { lamp } from './fx.js';
import { C, BULBS } from './paco80.js';

export const O = {
  desk: { f: '#c8b49a', s: '#8a7464', h: '#f0e0c8', l: '#3a2a22' },
  deskB: { f: '#7a6a86', s: '#4a3e5a', h: '#a898b4', l: '#1e1428' },
  crt: { f: '#e4dccc', s: '#a89c8e', h: '#fffaf0', l: '#3a3028' },
  sil: { f: '#1c1230', s: '#0e0820', l: '#05030a' },
  paper: { f: '#fbf2dc', s: '#d8c8a4', h: '#ffffff', l: '#4a3420' },
  chair: { f: '#3a3050', s: '#221a34', h: '#5a4a74', l: '#0a0614' },
};
export const SLEEVE = { f: '#4a7ad8', s: '#2a4a9a', h: '#8ab0f0', l: '#10204a' };   // la compañera (jersey azul)
const R4 = (x0, y0, x1, y1) => [[x0, y0, 1], [x1, y0, 1], [x1, y1, 1], [x0, y1, 1]];
const rr = (x0, y0, x1, y1, r) => { const p = new Path2D(); p.roundRect(x0, y0, x1 - x0, y1 - y0, r); return p; };

export const BACKDESK = 1130;   // borde de las mesas del fondo
export function officePlate() {
  const [bgC, bg] = canvas(W, H), [bgE, be] = canvas(W, H);
  const R = rng(41);
  vgrad(bg, 0, 0, W, H, [[0, '#2e2a52'], [.4, '#5a4a76'], [.75, '#8a5a6e'], [1, '#4a2a40']]);
  // ventanal corrido: ciudad al atardecer
  const wy0 = 330, wy1 = 900;
  const sky = bg.createLinearGradient(0, wy0, 0, wy1);
  sky.addColorStop(0, '#1a1640'); sky.addColorStop(.5, '#5a3a8a'); sky.addColorStop(.85, '#e07a7a'); sky.addColorStop(1, '#ffb27a');
  bg.fillStyle = sky; bg.fillRect(0, wy0, W, wy1 - wy0);
  bg.save(); bg.beginPath(); bg.rect(0, wy0, W, wy1 - wy0); bg.clip(); be.save(); be.beginPath(); be.rect(0, wy0, W, wy1 - wy0); be.clip();
  let x = -20;
  while (x < W) {
    const bw = 60 + R() * 110, bh = 180 + R() * 330, by = wy1 - bh;
    bg.fillStyle = mix('#201a3c', '#3a2c5a', R()); bg.fillRect(x, by, bw, bh + 10);
    for (let yy = by + 18; yy < wy1 - 10; yy += 24) for (let xx = x + 8; xx < x + bw - 10; xx += 18) if (R() < .33) {
      const c = R() < .7 ? '#ffd27a' : '#9ad8ff'; bg.fillStyle = mix(c, '#ffffff', .3); bg.fillRect(xx, yy, 8, 11); be.fillStyle = rgba(c, .7); be.fillRect(xx - 2, yy - 2, 12, 15);
    }
    x += bw + 4;
  }
  bg.restore(); be.restore();
  // marcos del ventanal
  const fr = { f: '#b8b0c8', s: '#7a7090', h: '#e8e4f4', l: '#2a2440' };
  cel(bg, R4(-10, wy0 - 20, W + 10, wy0), { ...fr, so: [0, -6], lw: 3 });
  cel(bg, R4(-10, wy1, W + 10, wy1 + 26), { ...fr, so: [0, -8], ho: [0, 4], lw: 3 });
  for (const fx of [250, 540, 830]) cel(bg, R4(fx - 9, wy0, fx + 9, wy1), { ...fr, so: [-5, 0], lw: 3 });
  // techo y fluorescentes (emisivos)
  vgrad(bg, 0, 0, W, wy0 - 20, [[0, '#3a3456'], [1, '#4a4266']]);
  for (const [fx, fy, fw] of [[90, 90, 300], [690, 90, 300], [230, 220, 240], [620, 220, 240]]) {
    cel(bg, rr(fx, fy, fx + fw, fy + 34, 6), { f: '#f4fbff', l: '#2a3048', lw: 3 });
    be.fillStyle = rgba('#cfeaff', .9); be.beginPath(); be.roundRect(fx - 14, fy - 10, fw + 28, 54, 16); be.fill();
    airbrush(bg, fx + fw / 2, fy + 120, fw * .8, 140, '#cfeaff', .12, .9);
  }
  // espumillón bajo el techo, con bombillas
  const gy = x0 => wy0 - 50 + Math.sin(x0 / W * Math.PI * 3) * 22;
  for (const [col, off, w] of [['#ffd23f', 0, 14], ['#e8404a', 6, 8]]) {
    bg.strokeStyle = col; bg.lineWidth = w; bg.beginPath(); for (let x0 = -20; x0 <= W + 20; x0 += 16) bg.lineTo(x0, gy(x0) + off + Math.sin(x0 * .9) * 4); bg.stroke();
  }
  for (let x0 = 40; x0 < W; x0 += 90) lamp(bg, be, x0, gy(x0) + 20, 10, BULBS[(x0 / 90 | 0) % 6], .85);
  // pared baja, archivadores y planta
  vgrad(bg, 0, wy1 + 26, W, BACKDESK - wy1, [[0, '#6a5a80'], [1, '#5a4a6e']]);
  for (const cx of [60, 940]) { cel(bg, R4(cx - 70, 960, cx + 70, BACKDESK + 40), { ...O.deskB, so: [-10, -8], ho: [5, 4], lw: 4 }); for (const dy of [1000, 1060]) cel(bg, R4(cx - 54, dy, cx + 54, dy + 44), { ...O.deskB, f: mix(O.deskB.f, '#ffffff', .1), lw: 3 }); }
  for (let i = 0; i < 9; i++) { const a = -2.6 + i * .27; cel(bg, [[940, 940], [940 + Math.cos(a) * 130, 940 + Math.sin(a) * 130 - 20], [940 + Math.cos(a + .15) * 120, 940 + Math.sin(a + .15) * 120 - 10]], { f: '#3a9a6a', s: '#1e5a44', l: '#0a2a1a', so: [-4, -4], lw: 3 }); }
  // mesas del fondo (los compañeros se sientan detrás)
  cel(bg, R4(-10, BACKDESK, W + 10, BACKDESK + 40), { ...O.deskB, so: [0, -10], ho: [0, 4], lw: 4 });
  cel(bg, R4(-10, BACKDESK + 40, W + 10, 1330), { ...O.deskB, f: mix(O.deskB.f, '#1a1028', .4), so: [0, -30], lw: 4 });
  for (const px of [120, 400, 680, 960]) cel(bg, R4(px - 6, BACKDESK + 40, px + 6, 1330), { f: '#2a2038', l: '#0a0614', lw: 2 });
  // suelo de moqueta
  vgrad(bg, 0, 1330, W, H - 1330, [[0, '#5a4a6a'], [1, '#3a2a48']]);
  for (let i = 0; i < 600; i++) { bg.fillStyle = rgba(R() < .5 ? '#ffffff' : '#000000', .05); bg.fillRect(R() * W, 1330 + R() * 590, 3, 3); }
  return { bgC, bgE };
}

// mesa de Paco en primer plano (top → abajo del todo), con teclado y taza
export function desk(g, e, top, o = {}) {
  cel(g, R4(-10, top, W + 10, top + 46), { ...O.desk, so: [0, -12], ho: [0, 6], lw: 5 });
  cel(g, R4(-10, top + 46, W + 10, H + 10), { ...O.desk, f: mix(O.desk.f, '#4a3040', .35), s: O.desk.s, so: [0, -40], lw: 5 });
  if (e) { e.fillStyle = '#000'; e.fillRect(0, top, W, H - top); }
  if (o.keys !== false) {   // teclado
    cel(g, rr(300, top + 8, 780, top + 40, 8), { ...O.crt, so: [0, -6], lw: 3.5 });
    for (let k = 0; k < 14; k++) { g.fillStyle = '#b8ad9e'; g.fillRect(318 + k * 32, top + 15, 24, 8); g.fillRect(326 + k * 32, top + 27, 24, 8); }
  }
  if (o.mug) {   // taza «Nº1»
    const mx = o.mug;
    cel(g, [[mx - 50, top - 110, 1], [mx + 50, top - 110, 1], [mx + 44, top + 20, 1], [mx - 44, top + 20, 1]], { f: '#e8404a', s: '#a02030', h: '#ff8a8a', l: '#3a0a10', so: [-10, 0], ho: [5, 0], lw: 4 });
    line(g, [[mx + 50, top - 80], [mx + 82, top - 70], [mx + 82, top - 30], [mx + 46, top - 20]], '#3a0a10', 7);
    g.font = '700 40px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff3e0'; g.fillText('Nº1', mx, top - 46);
  }
}
// monitor de tubo con pantalla verde (emisiva)
export function monitor(g, e, x, y, s, glow = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  cel(g, [[-90, 200, 1], [90, 200, 1], [60, 150, 1], [-60, 150, 1]], { ...O.crt, so: [-6, -6], lw: 4 });
  cel(g, rr(-230, -190, 230, 160, 26), { ...O.crt, so: [-20, -14], ho: [8, 6], lw: 5 });
  cel(g, rr(-180, -150, 180, 110, 18), { f: mix('#1a3a2a', '#5aff9a', .15 * glow), l: '#0a1a10', lw: 4 });
  g.fillStyle = rgba('#7dffa8', .7 * glow); for (let k = 0; k < 5; k++) g.fillRect(-150, -120 + k * 38, 120 + ((k * 73) % 160), 12);
  g.restore();
  if (e) { e.save(); e.translate(x, y); e.scale(s, s); e.fillStyle = rgba('#5aff9a', .35 * glow); e.beginPath(); e.roundRect(-180, -150, 360, 260, 18); e.fill(); e.restore(); }
}
// décimo de lotería (papel, número grande, 20 €); o.glow: halo dorado
export function decimo(g, e, x, y, s, rot = 0, o = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const P = R4(-170, -100, 170, 100);
  cel(g, P, { ...O.paper, so: [-8, -8], ho: [4, 4], lw: 4.5, clipFn: (g) => {
    vgrad(g, -170, -100, 340, 200, [[0, '#ffe6c8'], [1, '#f6d2e0']]);
    g.strokeStyle = rgba('#c8323c', .25); g.lineWidth = 2; for (let k = -10; k < 20; k++) { g.beginPath(); g.moveTo(-170 + k * 24, -100); g.lineTo(-170 + k * 24 - 80, 100); g.stroke(); }
    g.fillStyle = '#c8323c'; g.fillRect(-170, -100, 340, 40);
  } });
  line(g, [[-90, -100], [-90, 100]], rgba('#4a3420', .5), 2);   // trepado
  g.font = '700 22px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff3e0'; g.fillText('SORTEO DE NAVIDAD', 0, -80);
  g.font = '700 74px Fredoka'; g.fillStyle = '#2a1424'; g.fillText(o.num || '05217', 30, 4);
  g.font = '700 34px Fredoka'; g.fillStyle = '#c8323c'; g.fillText('20 €', 100, 66);
  g.fillStyle = '#e8b83a'; g.beginPath(); g.arc(-130, 50, 24, 0, TAU); g.fill(); g.strokeStyle = '#4a3420'; g.lineWidth = 3; g.stroke();
  g.restore();
  if (e && o.glow) { e.save(); e.translate(x, y); e.rotate(rot); e.scale(s, s); e.fillStyle = rgba('#ffc84a', .55 * o.glow); e.beginPath(); e.roundRect(-190, -120, 380, 240, 30); e.fill(); e.restore(); }
}
// papeleta de participación (más pequeña, verde, «5 €»)
export function papeleta(g, x, y, s, rot = 0, amt = 5, col = '#bfe8c8') {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, R4(-110, -64, 110, 64), { f: col, s: mix(col, '#2a4a3a', .35), h: '#ffffff', l: '#1e3a2a', so: [-6, -6], ho: [3, 3], lw: 3.5 });
  g.font = '700 18px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1e3a2a'; g.fillText('PARTICIPACIÓN', 0, -38);
  g.font = '700 46px Fredoka'; g.fillStyle = '#c8323c'; g.fillText(amt + ' €', 0, 12);
  line(g, [[-90, 44], [90, 44]], rgba('#1e3a2a', .4), 2);
  g.restore();
}
export function papeletaPile(g, cx, top, n, seed = 3) {   // montón sobre la mesa (n papeletas)
  const R = rng(seed), cols = ['#bfe8c8', '#ffe0a0', '#c8d8ff', '#ffc8d8'];
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / 6), k = i % 6;
    const x = cx + (k - 2.5) * 70 + (R() - .5) * 60, y = top - row * 26 + (R() - .5) * 20;
    papeleta(g, x, y, .62, (R() - .5) * .9, [2, 5, 10][(R() * 3) | 0], cols[(R() * 4) | 0]);
  }
}
// compañero a contraluz detrás de su mesa; o.up (0..1) levanta el brazo con el décimo
export function coworker(g, e, x, y, s, kind = 0, o = {}) {
  const rim = { c: o.rimC || '#ffb0d0', d: [-8, 3] };
  g.save(); g.translate(x, y); g.scale(s, s);
  const body = [[-220, 250], [-130, 150], [130, 150], [220, 250], [260, 900, 1], [-260, 900, 1]];
  cel(g, body, { ...O.sil, rim, lw: 5 });
  const hp = []; for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; hp.push([Math.cos(a) * 120, -10 + Math.sin(a) * 140]); }
  cel(g, hp, { ...O.sil, rim, lw: 5 });
  if (kind === 0) { const b = []; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; b.push([Math.cos(a) * 60, -170 + Math.sin(a) * 50]); } cel(g, b, { ...O.sil, rim, lw: 4 }); }
  if (kind === 1) cel(g, [[-126, -60], [-110, -140], [0, -168], [110, -140], [126, -60], [80, -110], [-80, -110]], { ...O.sil, rim, lw: 4 });
  if (kind === 2) for (const sd of [-1, 1]) { g.strokeStyle = '#6a5a8a'; g.lineWidth = 6; g.beginPath(); g.roundRect(sd * 50 - 34, -30, 68, 44, 10); g.stroke(); }
  const up = o.up || 0, ax = 250, ay = 260 - 420 * up;
  cel(g, [[180, 220], [250, 240], [ax + 40, ay + 20], [ax - 30, ay + 10]], { ...O.sil, rim, lw: 5 });
  g.restore();
  if (up > .05) decimo(g, e, x + ax * s, y + (ay - 60) * s, s * .75, -.15 + .1 * Math.sin(up * 9), { glow: up });
  if (e) { e.save(); e.translate(x, y); e.scale(s, s); e.fillStyle = '#000'; e.fill(path(body)); e.fill(path(hp)); e.restore(); }
  if (kind === 2) for (const sd of [-1, 1]) lamp(null, e, x + sd * 50 * s, y - 8 * s, 10 * s, '#ffffff', .6);
}
// el jefe a contraluz, sin micro: corbata, gafas que brillan, brazo en alto con su décimo
export function jefe(g, e, x, y, s, up = 1) {
  const rim = { c: '#ffd890', d: [-10, 4] };
  g.save(); g.translate(x, y); g.scale(s, s);
  const body = [[-260, 260], [-150, 150], [150, 150], [260, 260], [300, 900, 1], [-300, 900, 1]];
  cel(g, body, { ...O.sil, rim, lw: 5 });
  const hp = []; for (let i = 0; i < 22; i++) { const a = i / 22 * TAU; hp.push([Math.cos(a) * 140, -20 + Math.sin(a) * 160]); }
  cel(g, hp, { ...O.sil, rim: { c: '#ffe8b0', d: [-12, 6] }, lw: 5 });
  g.strokeStyle = '#6a5a8a'; g.lineWidth = 6; for (const sx of [-55, 55]) { g.beginPath(); g.roundRect(sx - 42, -40, 84, 56, 14); g.stroke(); }
  g.beginPath(); g.moveTo(-13, -14); g.lineTo(13, -14); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.85)'; for (const sx of [-55, 55]) { g.beginPath(); g.moveTo(sx - 30, 8); g.lineTo(sx - 10, -32); g.lineTo(sx + 4, -32); g.lineTo(sx - 16, 8); g.fill(); }
  cel(g, [[-20, 160, 1], [20, 160, 1], [34, 420, 1], [0, 470, 1], [-34, 420, 1]], { f: '#c8323c', s: '#861d3a', l: '#2a0a12', so: [-6, 0], lw: 4 });
  const ax = 240, ay = 300 - 300 * up;
  cel(g, [[200, 220], [270, 250], [ax + 40, ay + 40], [ax - 30, ay + 30]], { ...O.sil, rim, lw: 5 });
  g.restore();
  decimo(g, e, x + (ax + 20) * s, y + (ay - 50) * s, s * .8, .12, { glow: up });
  if (e) { e.save(); e.translate(x, y); e.scale(s, s); e.fillStyle = '#000'; e.fill(path(body)); e.fill(path(hp)); e.restore(); }
  for (const sx of [-55, 55]) lamp(null, e, x + sx * s, y - 12 * s, 14 * s, '#ffffff', .7);
}
// silla de oficina vacía (de frente), con giro (spin 0..1 estrecha el respaldo)
export function chair(g, x, y, s, spin = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const k = .35 + .65 * Math.abs(Math.cos(spin * Math.PI));
  line(g, [[0, 120], [0, 260]], '#1a1428', 14);
  for (const a of [-1, -.4, .4, 1]) line(g, [[0, 260], [a * 140, 300]], '#1a1428', 12);
  cel(g, rr(-170, 60, 170, 130, 24), { ...O.chair, so: [0, -12], lw: 4 });
  cel(g, rr(-150 * k, -230, 150 * k, 70, 40), { ...O.chair, so: [-14 * k, -10], ho: [6, 4], lw: 4 });
  g.restore();
}
