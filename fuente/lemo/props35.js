// Atrezo del reel 35 «La cena de empresa»: restaurante con escenario, micro, el jefe a contraluz, carta, foco, sillas sobre las mesas
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, vgrad, airbrush } from './cel.js';
import { lamp } from './fx.js';
import { C, BULBS, pacoHand, plate } from './paco80.js';

export const Q = {
  curtain: { f: '#a8243a', s: '#661430', h: '#e2566a', l: '#2a0812' },
  cloth: { f: '#f2ece2', s: '#bdb2c8', h: '#ffffff', l: '#4a3a58' },
  mic: { f: '#3a3a4a', s: '#1a1a24', h: '#8a8aa8', l: '#0a0a12' },
  grill: { f: '#c8c8d8', s: '#7a7a92', h: '#ffffff', l: '#2a2a3a' },
  boss: { f: '#1c1230', s: '#0c0818', l: '#05030a' },
  menu: { f: '#7a1e2e', s: '#4a0e1e', h: '#b8404e', l: '#22060e' },
  wood: { f: '#6a3a26', s: '#3e2016', h: '#9a5a3a', l: '#1e0e08' },
};
const R4 = (x0, y0, x1, y1) => [[x0, y0, 1], [x1, y0, 1], [x1, y1, 1], [x0, y1, 1]];

function curtains(bg, y0, y1, seed = 2) {
  const R = rng(seed);
  for (let x = -40; x < W + 40; x += 90) {
    const w = 90 + R() * 20;
    cel(bg, [[x, y0, 1], [x + w, y0, 1], [x + w + 10, y1, 1], [x - 10, y1, 1]], { ...Q.curtain, so: [-30, 0], ho: [14, 0], lw: 3 });
  }
  cel(bg, R4(-10, y0 - 10, W + 10, y0 + 70), { ...Q.curtain, f: '#c8323c', so: [0, -14], ho: [0, 6], lw: 4 });
}
// salón del restaurante: escenario al fondo, guirnalda, mesa con mantel blanco delante (top). Devuelve { bgC, bgE }
export function restPlate(top = 1330) {
  const [bgC, bg] = canvas(W, H), [bgE, be] = canvas(W, H);
  vgrad(bg, 0, 0, W, H, [[0, '#1e1236'], [.5, '#3a1e44'], [1, '#2a1028']]);
  curtains(bg, 160, 1000);
  cel(bg, R4(-10, 1000, W + 10, 1080), { ...Q.wood, so: [0, -10], ho: [0, 5], lw: 4 });   // borde del escenario
  airbrush(bg, 540, 700, 420, 520, '#ffb070', .25, .9);
  const gy = x0 => 120 + Math.sin(x0 / W * Math.PI) * 60;
  bg.strokeStyle = '#1a0e14'; bg.lineWidth = 5; bg.beginPath(); for (let x0 = -20; x0 <= W + 20; x0 += 20) bg.lineTo(x0, gy(x0)); bg.stroke();
  for (let x0 = 30; x0 < W; x0 += 64) lamp(bg, be, x0, gy(x0) + 14, 12, '#ffd27a', .9);
  // mesas del fondo con velas
  const R = rng(4);
  for (let i = 0; i < 4; i++) { const tx = 60 + i * 320 + R() * 40, ty = 1160 + (i % 2) * 40;
    cel(bg, [[tx - 140, ty, 1], [tx + 140, ty, 1], [tx + 160, ty + 140, 1], [tx - 160, ty + 140, 1]], { ...Q.cloth, f: mix(Q.cloth.f, '#6a4a7a', .45), s: mix(Q.cloth.s, '#3a2a4a', .5), so: [0, -20], lw: 3 });
    lamp(bg, be, tx, ty - 26, 14, '#ffb050', 1); bg.fillStyle = '#fff0d0'; bg.fillRect(tx - 5, ty - 22, 10, 22); }
  // mesa de delante
  cel(bg, R4(-10, top, W + 10, H + 10), { ...Q.cloth, lw: 4 });
  bg.save(); bg.beginPath(); bg.rect(0, top, W, H - top); bg.clip();
  for (let i = 0; i < 6; i++) { const fx = 60 + i * 190 + R() * 40; bg.fillStyle = Q.cloth.s; bg.beginPath(); bg.moveTo(fx, top + 280); bg.quadraticCurveTo(fx + 30, top + 480, fx + 10, H); bg.lineTo(fx + 50, H); bg.quadraticCurveTo(fx + 60, top + 460, fx, top + 280); bg.fill(); }
  bg.restore();
  return { bgC, bgE };
}
// escenario en grande: telón, suelo de madera
export function stagePlate() {
  const [bgC, bg] = canvas(W, H), [bgE, be] = canvas(W, H);
  vgrad(bg, 0, 0, W, H, [[0, '#1a0e2a'], [1, '#2a1424']]);
  curtains(bg, 0, 1450, 7);
  cel(bg, R4(-10, 1450, W + 10, H + 10), { ...Q.wood, so: [0, -20], ho: [0, 8], lw: 4 });
  for (let x = -200; x < W + 200; x += 140) line(bg, [[540 + (x - 540) * .4, 1450], [x, H]], Q.wood.l, 3);
  return { bgC, bgE };
}
// foco: cono de luz desde arriba hasta (x, y) en el suelo
export function spotlight(g, e, x, y, r = 260, a = 1) {
  for (const [ctx, k] of [[g, .22], [e, .5]]) {
    if (!ctx) continue;
    ctx.save(); const gr = ctx.createLinearGradient(0, 0, 0, y + 60);
    gr.addColorStop(0, rgba('#fff4c8', 0)); gr.addColorStop(1, rgba('#fff4c8', k * a));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(x - 60, -10); ctx.lineTo(x + 60, -10); ctx.lineTo(x + r, y); ctx.lineTo(x - r, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba('#fff4c8', k * a * 1.2); ctx.beginPath(); ctx.ellipse(x, y, r, r * .22, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
}
export function mic(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[-14, 20, 1], [14, 20, 1], [10, 200, 1], [-10, 200, 1]], { ...Q.mic, so: [-5, 0], ho: [3, 0], lw: 4 });
  cel(g, [[-22, 0, 1], [22, 0, 1], [16, 30, 1], [-16, 30, 1]], { ...Q.mic, f: '#5a5a70', lw: 4 });
  const P = []; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; P.push([Math.cos(a) * 40, -30 + Math.sin(a) * 42]); }
  cel(g, P, { ...Q.grill, so: [-8, -8], ho: [5, 5], lw: 4, clipFn: (g) => { g.strokeStyle = Q.grill.s; g.lineWidth = 2; for (let k = -40; k < 40; k += 10) { g.beginPath(); g.moveTo(k, -80); g.lineTo(k, 20); g.stroke(); g.beginPath(); g.moveTo(-50, k - 30); g.lineTo(50, k - 30); g.stroke(); } } });
  g.restore();
}
// Paco sujetando el micro delante de la boca (después de paco() con los mismos x, y, s)
export function pacoMic(g, x, y, s, wob = 0) {
  const mx = x + 30 * s, my = y + 230 * s;
  pacoHand(g, mx + 70 * s, my + 170 * s, .7 * s, .7, 1.2 + wob * .05);
  mic(g, mx, my + wob * 6 * s, 1.05 * s, -.35);
  g.save(); g.translate(mx + 30 * s, my + 120 * s + wob * 6 * s); g.rotate(-.35); g.scale(s, s);
  for (let k = 0; k < 3; k++) cel(g, [[-48, -18 + k * 30], [10, -22 + k * 30], [22, -8 + k * 30], [10, 6 + k * 30], [-48, 6 + k * 30]], { ...C.skin, so: [0, -6], lw: 4 });
  g.restore();
}
// el jefe a contraluz con micro; arm = 0..1 levanta el brazo
export function boss(g, e, x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const rim = { c: '#ffd890', d: [-10, 4] };
  cel(g, [[-260, 260], [-150, 150], [150, 150], [260, 260], [300, 900, 1], [-300, 900, 1]], { ...Q.boss, so: [0, 0], rim, lw: 5 });
  cel(g, [[-70, 110], [70, 110], [60, 170], [-60, 170]], { ...Q.boss, rim, lw: 4 });
  const hp = []; for (let i = 0; i < 22; i++) { const a = i / 22 * TAU; hp.push([Math.cos(a) * 140, -20 + Math.sin(a) * 160]); }
  cel(g, hp, { ...Q.boss, rim: { c: '#ffe8b0', d: [-12, 6] }, lw: 5 });
  // gafas que brillan
  g.strokeStyle = '#6a5a8a'; g.lineWidth = 6; for (const sx of [-55, 55]) { g.beginPath(); g.roundRect(sx - 42, -40, 84, 56, 14); g.stroke(); }
  g.beginPath(); g.moveTo(-13, -14); g.lineTo(13, -14); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.85)'; for (const sx of [-55, 55]) { g.beginPath(); g.moveTo(sx - 30, 8); g.lineTo(sx - 10, -32); g.lineTo(sx + 4, -32); g.lineTo(sx - 16, 8); g.fill(); }
  // corbata
  cel(g, [[-20, 160, 1], [20, 160, 1], [34, 420, 1], [0, 470, 1], [-34, 420, 1]], { f: '#c8323c', s: '#861d3a', l: '#2a0a12', so: [-6, 0], lw: 4 });
  // brazo con micro
  const arm = o.arm ?? 1, ax = 230, ay = 300 - 220 * arm;
  cel(g, [[200, 220], [270, 250], [ax + 40, ay + 40], [ax - 30, ay + 30]], { ...Q.boss, rim, lw: 5 });
  g.restore();
  mic(g, x + (ax + 10) * s, y + (ay - 30) * s, 1.3 * s, .25);
  g.save(); g.translate(x + (ax + 10) * s, y + (ay + 30) * s); g.scale(s, s); cel(g, [[-40, -30], [40, -30], [44, 30], [-40, 30]], { f: '#2a1c3e', l: '#05030a', rim, lw: 4 }); g.restore();
  if (e) { e.save(); e.translate(x, y); e.scale(s, s); e.fillStyle = '#000'; e.fill(path([[-260, 260], [-150, 150], [150, 150], [260, 260], [300, 900, 1], [-300, 900, 1]])); e.fill(path(hp)); e.restore(); }
  for (const sx of [-55, 55]) lamp(null, e, x + sx * s, y - 12 * s, 14 * s, '#ffffff', .7);
}
export function menuCard(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, R4(-260, -330, 260, 330), { ...Q.menu, so: [-14, -10], ho: [6, 6], lw: 5 });
  g.strokeStyle = C.gold.f; g.lineWidth = 5; g.strokeRect(-220, -290, 440, 580);
  g.font = '700 70px Fredoka'; g.textAlign = 'center'; g.fillStyle = C.gold.f; g.fillText('MENÚ', 0, -170);
  g.font = '600 34px Fredoka'; g.fillText('CENA DE EMPRESA', 0, -110);
  g.strokeStyle = rgba(C.gold.f, .6); g.lineWidth = 4; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(-150, -30 + k * 60); g.lineTo(150 - (k % 2) * 60, -30 + k * 60); g.stroke(); }
  g.restore();
}
export function prawn(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const P = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * .1 + i / 10 * Math.PI * 1.3; P.push([Math.cos(a) * (70 - i * 2), Math.sin(a) * (60 - i * 2)]); }
  const Q2 = []; for (let i = 10; i >= 0; i--) { const a = Math.PI * .1 + i / 10 * Math.PI * 1.3; Q2.push([Math.cos(a) * (30 - i), Math.sin(a) * (26 - i)]); }
  cel(g, [...P, ...Q2], { f: '#ff8a5a', s: '#c8503a', h: '#ffc0a0', l: '#5a1a10', so: [-6, -6], ho: [3, 3], lw: 3.5 });
  g.restore();
}
export function chairUp(g, x, y, s) {   // silla patas arriba sobre una mesa (silueta)
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#120a1c';
  g.fillRect(-90, -20, 180, 24); for (const sx of [-80, 70]) g.fillRect(sx, -200, 12, 180); g.fillRect(-90, 4, 14, 140); g.fillRect(-90, 130, 180, 14);
  g.restore();
}
