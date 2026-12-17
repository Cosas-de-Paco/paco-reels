// Atrezo del reel 39 «Compras de última hora»: aparcamiento visto desde arriba, coches, Paco al volante, tienda de juguetes con cola,
// pantalla de turnos, tique, siluetas de gente, caja del robot, móvil de tienda online, llave del coche
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, airbrush, vgrad } from './cel.js';
import { lamp } from './fx.js';
import { C, BULBS } from './paco80.js';
import { neonText } from './props36.js';

export const K = {
  asphalt: '#34385a',
  paint: '#e8e4f0',
  sil: { f: '#1c1230', s: '#0e0820', l: '#05030a' },
  shelf: { f: '#8a5a8a', s: '#5a3460', h: '#c08ac0', l: '#2a1030' },
  counter: { f: '#e8e0f0', s: '#a898c0', h: '#ffffff', l: '#2a2040' },
  box: { f: '#f0c040', s: '#b07a20', h: '#fff0a0', l: '#3a2208' },
  phone: { f: '#2a2a3e', s: '#14141e', h: '#5a5a7a', l: '#0a0a12' },
};
export const PAC = '#3aa86a';   // color del coche de Paco
export const CARS = ['#4a7ad8', '#e8e4f0', '#d8913e', '#8a6ad0', '#5a5a70', '#e86aa0', '#40b0c0', '#c8c070'];
const R4 = (x0, y0, x1, y1) => [[x0, y0, 1], [x1, y0, 1], [x1, y1, 1], [x0, y1, 1]];
const rr = (x0, y0, x1, y1, r) => { const p = new Path2D(); p.roundRect(x0, y0, x1 - x0, y1 - y0, r); return p; };
const pal = c => ({ f: c, s: mix(c, '#14102a', .45), h: mix(c, '#ffffff', .45), l: mix(c, '#0a0410', .8) });

// —— aparcamiento desde arriba (panel de abajo, y0..H). Plazas: fila de arriba ROW1, de abajo ROW2; centro de plaza k: SPOT(k) ——
export const LOT = { y0: 1120, ROW1: 1262, ROW2: 1790, LANE: 1526 };
export const SPOT = k => 67 + k * 135;
export function lotPlate() {
  const [bgC, bg] = canvas(W, H), [bgE, be] = canvas(W, H);
  const y0 = LOT.y0, R = rng(39);
  vgrad(bg, 0, y0, W, H - y0, [[0, '#3a3e60'], [.5, K.asphalt], [1, '#2a2c48']]);
  for (let i = 0; i < 900; i++) { bg.fillStyle = rgba(R() < .5 ? '#ffffff' : '#000000', .05); bg.fillRect(R() * W, y0 + R() * (H - y0), 3, 3); }
  airbrush(bg, 270, 1500, 380, 260, '#bfe6ff', .16, .9); airbrush(bg, 810, 1560, 380, 260, '#bfe6ff', .14, .9);
  bg.fillStyle = K.paint;
  for (let k = 0; k <= 8; k++) { bg.fillRect(k * 135 - 3, 1135, 6, 250); bg.fillRect(k * 135 - 3, 1665, 6, 250); }
  bg.fillRect(0, 1382, W, 6); bg.fillRect(0, 1662, W, 6);
  for (let x = 20; x < W; x += 120) bg.fillRect(x, LOT.LANE - 3, 60, 6);   // línea discontinua del carril
  // flechas
  for (const ax of [200, 880]) { bg.beginPath(); bg.moveTo(ax + 60, LOT.LANE + 60); bg.lineTo(ax + 110, LOT.LANE + 85); bg.lineTo(ax + 60, LOT.LANE + 110); bg.lineTo(ax + 60, LOT.LANE + 95); bg.lineTo(ax - 20, LOT.LANE + 95); bg.lineTo(ax - 20, LOT.LANE + 75); bg.lineTo(ax + 60, LOT.LANE + 75); bg.fill(); }
  // tubos fluorescentes (emisivos) en el techo, se ven como franjas de luz
  for (const [x, y] of [[270, 1440], [810, 1440], [270, 1610], [810, 1610]]) { be.fillStyle = rgba('#bfe6ff', .18); be.fillRect(x - 160, y - 8, 320, 16); }
  return { bgC, bgE };
}
// coche visto desde arriba, morro hacia arriba con rot = 0. o.ind = intermitentes (0/1), o.lights, o.brake, o.s escala
export function carTop(g, e, x, y, rot, col, o = {}) {
  const s = o.s || 1, P = pal(col);
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.fillStyle = 'rgba(10,6,24,.4)'; g.fill(rr(-52, -104, 64, 122, 30));
  cel(g, rr(-56, -112, 56, 112, 30), { ...P, so: [-10, -8], ho: [5, 5], lw: 4 });
  cel(g, [[-46, -58], [46, -58], [38, -22], [-38, -22]], { f: '#1e2a4a', h: '#7a9ad8', l: P.l, ho: [4, 6], lw: 3 });   // parabrisas
  cel(g, rr(-40, -22, 40, 52, 12), { ...P, f: mix(col, '#000000', .12), so: [-6, -6], ho: [3, 3], lw: 3 });             // techo
  cel(g, [[-38, 52], [38, 52], [44, 80], [-44, 80]], { f: '#1e2a4a', h: '#7a9ad8', l: P.l, ho: [3, 4], lw: 3 });       // luna trasera
  for (const sx of [-1, 1]) { g.fillStyle = '#fff6d0'; g.fillRect(sx * 40 - 9, -110, 18, 8); g.fillStyle = '#d83040'; g.fillRect(sx * 40 - 9, 102, 18, 8); }
  g.restore();
  if (!e) return;
  const at = (lx, ly) => [x + (lx * Math.cos(rot) - ly * Math.sin(rot)) * s, y + (lx * Math.sin(rot) + ly * Math.cos(rot)) * s];
  if (o.ind) for (const [lx, ly] of [[-46, -108], [46, -108], [-46, 108], [46, 108]]) { const [px, py] = at(lx, ly); lamp(g, e, px, py, 16 * s, '#ffa020', 1); }
  if (o.lights) for (const lx of [-40, 40]) { const [px, py] = at(lx, -112); lamp(null, e, px, py, 18 * s, '#fff2c0', .8); }
  if (o.brake) for (const lx of [-40, 40]) { const [px, py] = at(lx, 108); lamp(g, e, px, py, 14 * s, '#ff2a3a', .9); }
}

// —— dentro del coche (panel de arriba, 0..y1): luna trasera con luces del aparcamiento, pilares; fgC = volante y capó (delante de Paco) ——
export function carPlate(y1 = 1100) {
  const [bgC, bg] = canvas(W, H), [bgE, be] = canvas(W, H), [fgC, fg] = canvas(W, H);
  vgrad(bg, 0, 0, W, y1, [[0, '#1a1430'], [.6, '#2e2246'], [1, '#3a2a50']]);
  // luna trasera: el aparcamiento al fondo
  const wx = 200, wy = 520, ww = 680, wh = 300;
  cel(bg, rr(wx, wy, wx + ww, wy + wh, 60), { f: '#2a3058', l: '#0a0614', lw: 6 });
  bg.save(); bg.clip(rr(wx, wy, wx + ww, wy + wh, 60));
  vgrad(bg, wx, wy, ww, wh, [[0, '#3a4270'], [1, '#22264a']]);
  for (let i = 0; i < 6; i++) { const cx = wx + 60 + i * 115; cel(bg, rr(cx - 40, wy + 190, cx + 40, wy + 250, 14), { ...pal(CARS[i]), lw: 3 }); }
  for (const tx of [wx + 120, wx + 400]) { bg.fillStyle = '#e8f6ff'; bg.fillRect(tx, wy + 60, 180, 12); be.fillStyle = rgba('#bfe6ff', .8); be.fillRect(tx - 10, wy + 52, 200, 28); }
  bg.restore();
  // reposacabezas de los asientos de atrás
  for (const hx of [330, 750]) cel(bg, rr(hx - 70, wy + 210, hx + 70, wy + 330, 30), { f: '#3a2a4a', s: '#22182e', h: '#5a4470', l: '#0a0614', so: [-8, -8], ho: [4, 4], lw: 4 });
  // marco del parabrisas (pilares) y techo
  cel(fg, [[-10, -10, 1], [W + 10, -10, 1], [W + 10, 130, 1], [-10, 130, 1]], { f: '#120c1e', l: '#05030a', lw: 4 });
  cel(fg, [[-10, 120, 1], [90, 120, 1], [40, y1 - 160, 1], [-10, y1 - 160, 1]], { f: '#120c1e', l: '#05030a', lw: 4 });
  cel(fg, [[W + 10, 120, 1], [W - 90, 120, 1], [W - 40, y1 - 160, 1], [W + 10, y1 - 160, 1]], { f: '#120c1e', l: '#05030a', lw: 4 });
  // reflejos del cristal
  fg.fillStyle = rgba('#ffffff', .07); fg.beginPath(); fg.moveTo(120, 130); fg.lineTo(330, 130); fg.lineTo(150, 760); fg.lineTo(60, 760); fg.fill();
  fg.beginPath(); fg.moveTo(820, 130); fg.lineTo(880, 130); fg.lineTo(720, 600); fg.lineTo(680, 600); fg.fill();
  // salpicadero, volante y capó
  cel(fg, [[-10, y1 - 170], [W + 10, y1 - 170], [W + 10, y1 + 10, 1], [-10, y1 + 10, 1]], { ...pal(PAC), so: [0, -20], ho: [0, 8], lw: 5 });
  fg.fillStyle = rgba('#ffffff', .35); fg.fillRect(0, y1 - 150, W, 8);
  const wheel = new Path2D(); wheel.ellipse(540, y1 - 170, 250, 86, 0, 0, TAU); wheel.ellipse(540, y1 - 170, 214, 62, 0, 0, TAU);
  fg.fillStyle = '#1a1424'; fg.fill(wheel, 'evenodd'); fg.strokeStyle = '#05030a'; fg.lineWidth = 4; fg.stroke(wheel);
  fg.fillStyle = rgba('#8a7aa8', .6); fg.beginPath(); fg.ellipse(400, y1 - 230, 70, 10, -.25, 0, TAU); fg.fill();
  return { bgC, bgE, fgC };
}
// puños de Paco sobre el volante (dibujar después de fgC)
export function fists(g, x, y, s, shake = 0) {
  for (const sd of [-1, 1]) {
    g.save(); g.translate(x + sd * 210 * s + shake, y); g.scale(s, s);
    cel(g, [[-60, -40], [60, -46], [70, 20], [40, 50], [-50, 50], [-70, 10]], { ...C.skin, so: [-8, -10], ho: [4, 4], lw: 4.5 });
    for (const fx of [-32, -6, 20]) line(g, [[fx, -38], [fx + 4, -10]], C.skin.l, 2.5);
    g.restore();
  }
}

// —— tienda de juguetes: pared, estanterías con cajas, letrero de neón; suelo desde FLOOR ——
export const FLOOR = 1480;
export function shopPlate() {
  const [bgC, bg] = canvas(W, H), [bgE, be] = canvas(W, H);
  const R = rng(91);
  vgrad(bg, 0, 0, W, H, [[0, '#2a1a4a'], [.45, '#5a2e66'], [.75, '#8a4a6a'], [1, '#4a2238']]);
  airbrush(bg, 540, 700, 600, 420, '#ff9ac0', .22, .9);
  for (const sx of [0, 860]) {   // estanterías a los lados
    for (let r = 0; r < 5; r++) {
      const y = 560 + r * 190;
      cel(bg, R4(sx - 10, y + 150, sx + 230, y + 172), { ...K.shelf, so: [0, -6], ho: [0, 3], lw: 3.5 });
      let x = sx + 4;
      while (x < sx + 210) { const w = 40 + R() * 50, h = 70 + R() * 70, c = BULBS[(R() * 6) | 0];
        cel(bg, R4(x, y + 150 - h, x + w, y + 150), { ...pal(mix(c, '#3a2a5a', .3)), so: [-6, -4], ho: [3, 3], lw: 3 }); x += w + 6; }
    }
  }
  // guirnalda de bombillas
  const gy = x0 => 140 + Math.sin(x0 / W * Math.PI) * 70;
  bg.strokeStyle = '#1a0e14'; bg.lineWidth = 5; bg.beginPath(); for (let x0 = -20; x0 <= W + 20; x0 += 20) bg.lineTo(x0, gy(x0)); bg.stroke();
  for (let x0 = 30; x0 < W; x0 += 64) lamp(bg, be, x0, gy(x0) + 14, 12, BULBS[(x0 / 64 | 0) % 6], .9);
  neonText(bg, be, 'JUGUETES', 440, 640, 104, '#ff5ab0', 1, -.03);
  // suelo
  vgrad(bg, 0, FLOOR, W, H - FLOOR, [[0, '#6a5a7a'], [1, '#3a2a48']]);
  bg.strokeStyle = rgba('#ffffff', .12); bg.lineWidth = 3;
  for (let k = -6; k <= 14; k++) { bg.beginPath(); bg.moveTo(540 + (k - 4) * 40, FLOOR); bg.lineTo(540 + (k - 4) * 260, H); bg.stroke(); }
  for (const yy of [1540, 1640, 1780]) { bg.beginPath(); bg.moveTo(0, yy); bg.lineTo(W, yy); bg.stroke(); }
  bg.fillStyle = rgba('#ffffff', .1); bg.fillRect(0, FLOOR, W, 6);
  return { bgC, bgE };
}
// pantalla de turnos «TURNO nn»; flash 0..1 al cambiar
export function turnDisplay(g, e, x, y, s, num, flash = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  line(g, [[-80, -150], [-80, -80]], '#1a1424', 6); line(g, [[80, -150], [80, -80]], '#1a1424', 6);
  cel(g, rr(-170, -90, 170, 90, 18), { f: '#1a0e18', s: '#0a0408', h: '#4a3a4a', l: '#05030a', ho: [4, 4], lw: 5 });
  g.font = '700 34px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffb0a0'; g.fillText('TURNO', 0, -52);
  g.font = '700 110px Fredoka'; g.fillStyle = mix('#ff5a4a', '#ffffff', .4 * flash); g.fillText(String(num), 0, 22);
  g.restore();
  if (e) { e.save(); e.translate(x, y); e.scale(s, s); e.font = '700 110px Fredoka'; e.textAlign = 'center'; e.textBaseline = 'middle'; e.fillStyle = rgba('#ff4a3a', .8 + .2 * flash); e.fillText(String(num), 0, 22); e.restore(); }
}
// tique de turno con número
export function ticket(g, x, y, s, rot, num) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const P = []; for (let i = 0; i <= 8; i++) P.push([-80 + i * 20, i % 2 ? -112 : -120, 1]);
  P.push([80, 120, 1]); for (let i = 8; i >= 0; i--) P.push([-80 + i * 20, i % 2 ? 112 : 120, 1]);
  cel(g, P, { f: '#fffbe8', s: '#d8cca8', l: '#3a2a18', so: [-6, -6], lw: 4 });
  g.font = '700 30px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#8a6a4a'; g.fillText('SU TURNO', 0, -62);
  g.font = '700 104px Fredoka'; g.fillStyle = '#c8323c'; g.fillText(String(num), 0, 22);
  g.restore();
}
// puño (de frente) sujetando algo por abajo
export function fist(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[-40, 330], [40, 330], [52, 60], [-52, 60]], { ...C.hood, so: [-10, 0], lw: 4.5 });
  cel(g, [[-70, -20], [64, -26], [76, 40], [50, 80], [-56, 80], [-78, 30]], { ...C.skin, so: [-8, -10], ho: [4, 4], lw: 4.5 });
  for (const fx of [-40, -10, 22]) line(g, [[fx, -20], [fx + 4, 14]], C.skin.l, 2.5);
  g.restore();
}
// barba de dos horas sobre la cara de Paco (mismos x, y, s que paco())
export function stubble(g, x, y, s, a = 1) {
  if (a <= 0) return;
  g.save(); g.translate(x, y); g.scale(s, s);
  const P = new Path2D(); P.ellipse(0, 130, 190, 100, 0, 0, Math.PI); P.ellipse(0, 112, 190, 30, 0, 0, TAU);
  g.clip(P); const R = rng(7);
  g.fillStyle = rgba(C.hair.s, .55 * a);
  for (let i = 0; i < 420; i++) { const px = (R() - .5) * 380, py = 100 + R() * 130; if (Math.abs(px) < 70 && py < 205) continue; g.fillRect(px, py, 4, 6); }
  g.restore();
}
// silueta de cliente a contraluz (de espaldas o de frente sin cara). kind 0 moño, 1 gorra, 2 pelo corto
export function shopper(g, e, x, y, s, kind = 0, rimC = '#ff9ac0') {
  g.save(); g.translate(x, y); g.scale(s, s);
  const rim = { c: rimC, d: [-8, 3] };
  const body = [[-220, 250], [-130, 150], [130, 150], [220, 250], [260, 900, 1], [-260, 900, 1]];
  cel(g, body, { ...K.sil, rim, lw: 5 });
  const hp = []; for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; hp.push([Math.cos(a) * 120, -10 + Math.sin(a) * 140]); }
  cel(g, hp, { ...K.sil, rim, lw: 5 });
  if (kind === 0) { const b = []; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; b.push([Math.cos(a) * 60, -170 + Math.sin(a) * 50]); } cel(g, b, { ...K.sil, rim, lw: 4 }); }
  if (kind === 1) cel(g, [[-126, -60], [-110, -140], [0, -168], [110, -140], [126, -60], [210, -50], [210, -30], [-126, -36]], { ...K.sil, rim, lw: 4 });
  // bolsas de la compra
  cel(g, rr(180, 460, 320, 640, 10), { f: '#3a1e4a', rim, l: K.sil.l, lw: 4 });
  g.restore();
  if (e) { e.save(); e.translate(x, y); e.scale(s, s); e.fillStyle = '#000'; e.fill(path(body)); e.fill(path(hp)); e.restore(); }
}
// mostrador (primer término) con caja registradora
export function counter(g, top) {
  cel(g, R4(-10, top, W + 10, H + 10), { ...K.counter, so: [0, -30], ho: [0, 10], lw: 5 });
  g.fillStyle = '#ff5ab0'; g.fillRect(0, top + 60, W, 18);
  cel(g, rr(760, top - 160, 1000, top + 10, 16), { f: '#3a3448', s: '#1e1a2a', h: '#6a6480', l: '#0a0814', so: [-8, -8], ho: [4, 4], lw: 4 });
  cel(g, rr(790, top - 140, 970, top - 80, 8), { f: '#2a5a3a', l: '#0a0814', lw: 3 });
}
// caja del robot «TURBO-MAX» (la última)
export function robotBox(g, e, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, R4(-170, -230, 170, 230), { ...K.box, so: [-16, -12], ho: [8, 8], lw: 5 });
  cel(g, rr(-120, -150, 120, 130, 20), { f: '#2a3a6a', h: '#7a9ad8', l: K.box.l, ho: [6, 8], lw: 4 });
  // el robot en la ventana
  cel(g, rr(-50, -120, 50, -40, 12), { f: '#c8d0e0', s: '#8a90a8', l: '#1a1a2a', so: [-6, -6], lw: 3.5 });
  g.fillStyle = '#4fd4ff'; for (const sx of [-20, 20]) { g.beginPath(); g.arc(sx, -82, 9, 0, TAU); g.fill(); }
  cel(g, rr(-60, -36, 60, 80, 14), { f: '#e8404a', s: '#8a1e34', l: '#1a1a2a', so: [-6, -6], lw: 3.5 });
  for (const sx of [-1, 1]) cel(g, rr(sx * 62 - 14, -30, sx * 62 + 14, 50, 8), { f: '#c8d0e0', l: '#1a1a2a', lw: 3 });
  line(g, [[0, -120], [0, -146]], '#1a1a2a', 4); g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(0, -150, 9, 0, TAU); g.fill();
  g.font = '700 54px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#c8323c'; g.strokeStyle = '#3a2208'; g.lineWidth = 5;
  g.strokeText('TURBO-MAX', 0, 184); g.fillText('TURBO-MAX', 0, 184);
  g.restore();
  if (e) { e.save(); e.translate(x, y); e.rotate(rot); e.scale(s, s); for (const sx of [-20, 20]) { e.fillStyle = rgba('#4fd4ff', .8); e.beginPath(); e.arc(sx, -82, 16, 0, TAU); e.fill(); } e.restore(); }
}
// llave del coche con mando (cuelga de un anillo); led 0..1
export function keyFob(g, e, x, y, s, rot = 0, col = '#e8404a', led = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.strokeStyle = '#c8c8d8'; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 22, 0, TAU); g.stroke();
  cel(g, rr(-36, 20, 36, 130, 22), { ...pal(col), so: [-6, -6], ho: [3, 3], lw: 4 });
  for (const by of [52, 92]) { g.fillStyle = '#1a1424'; g.beginPath(); g.arc(0, by, 12, 0, TAU); g.fill(); }
  cel(g, R4(-10, 130, 10, 200), { f: '#c8c8d8', s: '#8a8aa0', l: '#2a2a3a', so: [-3, 0], lw: 3 });
  g.restore();
  if (led > 0) { const px = x - Math.sin(rot) * 30 * s, py = y + Math.cos(rot) * 30 * s; lamp(g, e, px, py, 10 * s, '#ff3a3a', led); }
}
// móvil de tienda online. st 0 = producto + COMPRAR; 1 = «LLEGA EL 7 ENERO». tap 0..1 pulsación
export function phoneShop(g, e, x, y, s, rot = 0, st = 0, tap = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, rr(-150, -290, 150, 290, 40), { ...K.phone, so: [-10, -8], ho: [5, 5], lw: 5 });
  g.fillStyle = st ? '#fff4f0' : '#f4f6ff'; g.fill(rr(-132, -268, 132, 268, 28));
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (!st) {
    robotBox(g, null, 0, -110, .42);
    g.font = '700 40px Fredoka'; g.fillStyle = '#1a1a2a'; g.fillText('TURBO-MAX', 0, 30);
    g.font = '700 50px Fredoka'; g.fillStyle = '#c8323c'; g.fillText('59,99 €', 0, 90);
    const p = 1 - .08 * tap; g.save(); g.translate(0, 190); g.scale(p, p);
    g.fillStyle = mix('#3ad06a', '#1a8a3a', tap); g.beginPath(); g.roundRect(-110, -40, 220, 80, 40); g.fill();
    g.font = '700 42px Fredoka'; g.fillStyle = '#ffffff'; g.fillText('COMPRAR', 0, 3); g.restore();
  } else {
    g.fillStyle = '#3ad06a'; g.beginPath(); g.arc(0, -170, 48, 0, TAU); g.fill();
    g.strokeStyle = '#ffffff'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(-22, -170); g.lineTo(-4, -150); g.lineTo(26, -192); g.stroke();
    g.font = '700 46px Fredoka'; g.fillStyle = '#1a1a2a'; g.fillText('LLEGA EL', 0, -60);
    g.font = '700 150px Fredoka'; g.fillStyle = '#e8303a'; g.fillText('7', 0, 60);
    g.font = '700 70px Fredoka'; g.fillText('ENERO', 0, 170);
  }
  g.restore();
  if (e) { e.save(); e.translate(x, y); e.rotate(rot); e.scale(s, s); e.fillStyle = rgba('#dfe8ff', .25); e.fill(rr(-132, -268, 132, 268, 28)); e.restore(); }
}
