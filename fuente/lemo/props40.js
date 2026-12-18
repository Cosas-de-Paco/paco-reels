// Atrezo del reel 40 «El tupper de la abuela»: recibidor de la abuela (papel pintado, puerta con corona, fotos), torre de tuppers en brazos de Paco,
// tupper con cinta «ABUELA», armario de cocina lleno de tuppers, montón de tuppers en el suelo
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, airbrush, vgrad } from './cel.js';
import { lamp } from './fx.js';
import { C, BULBS, pacoHand } from './paco80.js';
import { tupper } from './props38.js';

export const A = {
  wood: { f: '#9a5a3a', s: '#62341f', h: '#c8845a', l: '#2a120a' },
  green: { f: '#2f7a4a', s: '#1a4a32', h: '#5ab070', l: '#0c2416' },
  bow: { f: '#d8323c', s: '#8a1626', h: '#ff7a7a', l: '#3a0610' },
  frame: { f: '#d8a84a', s: '#8a6024', h: '#ffe08a', l: '#3a2408' },
  cup: { f: '#e8dcc4', s: '#a89a86', h: '#fffaf0', l: '#3a3024' },
  tape: '#f2e2a8',
};
const R4 = (x0, y0, x1, y1) => [[x0, y0, 1], [x1, y0, 1], [x1, y1, 1], [x0, y1, 1]];

// recibidor de casa de la abuela (se dibuja una vez). DOOR = borde izquierdo de la puerta, FLOOR = y del suelo
export const DOOR = 790, FLOOR = 1560;
export function hallPlate() {
  const [bgC, bg] = canvas(W, H), [bgE, be] = canvas(W, H);
  const R = rng(40);
  // papel pintado: rayas granates y florecitas
  vgrad(bg, 0, 0, W, H, [[0, '#4a2a44'], [.5, '#7a3e4e'], [1, '#5a2a3a']]);
  bg.save(); bg.globalAlpha = .35;
  for (let x = 0; x < W; x += 90) { bg.fillStyle = '#3a1a30'; bg.fillRect(x, 0, 34, FLOOR); }
  bg.restore();
  for (let y = 60; y < FLOOR - 200; y += 120) for (let x = (y / 120 % 2) * 45 + 62; x < W; x += 90) {
    bg.fillStyle = rgba('#f0b0a0', .35); for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; bg.beginPath(); bg.arc(x + Math.cos(a) * 8, y + Math.sin(a) * 8, 6, 0, TAU); bg.fill(); }
    bg.fillStyle = rgba('#ffe08a', .5); bg.beginPath(); bg.arc(x, y, 4, 0, TAU); bg.fill();
  }
  // zócalo de madera
  cel(bg, R4(-10, 1180, W + 10, 1200), { ...A.wood, so: [0, -6], lw: 3 });
  cel(bg, R4(-10, 1200, W + 10, FLOOR), { ...A.wood, f: mix(A.wood.f, '#2a1020', .35), s: A.wood.s, so: [0, -20], lw: 3 });
  for (let x = 40; x < W; x += 160) cel(bg, R4(x, 1250, x + 120, 1500), { f: mix(A.wood.f, '#2a1020', .25), s: A.wood.s, h: A.wood.h, l: A.wood.l, so: [-6, -6], ho: [4, 4], lw: 3 });
  // luz cálida de la lámpara del techo
  airbrush(bg, 420, 300, 620, 520, '#ffb070', .4, .9);
  const lg = be.createRadialGradient(420, 120, 0, 420, 120, 360); lg.addColorStop(0, rgba('#ffd08a', .85)); lg.addColorStop(1, rgba('#ffd08a', 0)); be.fillStyle = lg; be.fillRect(0, 0, W, 600);
  bg.fillStyle = '#20182a'; bg.fillRect(416, 0, 8, 70);
  cel(bg, [[330, 140, 1], [510, 140, 1], [470, 70, 1], [370, 70, 1]], { f: '#e8c070', s: '#a8803a', h: '#fff0b0', l: '#3a2410', so: [-10, 0], ho: [4, 0], lw: 4 });
  bg.fillStyle = '#fff4d0'; bg.beginPath(); bg.ellipse(420, 144, 70, 12, 0, 0, TAU); bg.fill();
  // fotos enmarcadas (izquierda)
  for (const [fx, fy, fw, fh] of [[40, 560, 150, 190], [70, 800, 120, 150]]) {
    cel(bg, R4(fx, fy, fx + fw, fy + fh), { ...A.frame, so: [-6, -6], ho: [4, 4], lw: 4 });
    vgrad(bg, fx + 16, fy + 16, fw - 32, fh - 32, [[0, '#b8c8e0'], [1, '#e8c8a0']]);
    bg.fillStyle = '#6a4a5a'; bg.beginPath(); bg.arc(fx + fw / 2, fy + fh * .45, fw * .16, 0, TAU); bg.fill();
    bg.beginPath(); bg.ellipse(fx + fw / 2, fy + fh - 16, fw * .3, fh * .2, 0, Math.PI, TAU); bg.fill();
  }
  // perchero con abrigo y bolso
  cel(bg, R4(30, 1000, 230, 1030), { ...A.wood, so: [0, -6], lw: 3 });
  cel(bg, [[60, 1030], [200, 1030], [230, 1300], [30, 1300]], { f: '#6a4a8a', s: '#3e2a5e', h: '#9a7ac0', l: '#1a1030', so: [-14, -10], ho: [6, 4], lw: 4 });
  // suelo hidráulico
  cel(bg, R4(-10, FLOOR, W + 10, H + 10), { f: '#c8b8a0', s: '#8a7a6a', l: '#3a3024', lw: 3 });
  for (let y = FLOOR; y < H; y += 90) for (let x = ((y - FLOOR) / 90 % 2) * 90 - 90; x < W; x += 180) {
    bg.fillStyle = '#7a3a3a'; bg.beginPath(); bg.moveTo(x + 90, y); bg.lineTo(x + 180, y + 45); bg.lineTo(x + 90, y + 90); bg.lineTo(x, y + 45); bg.fill();
  }
  // puerta de la calle (derecha)
  cel(bg, R4(DOOR - 30, 260, W + 20, FLOOR), { ...A.wood, f: mix(A.wood.f, '#000000', .2), lw: 4 });
  cel(bg, R4(DOOR, 290, W + 20, FLOOR), { ...A.wood, so: [-26, -10], ho: [8, 6], lw: 4 });
  for (const [y0, y1] of [[360, 820], [900, 1480]]) cel(bg, R4(DOOR + 50, y0, W - 20, y1), { ...A.wood, f: mix(A.wood.f, '#000000', .1), so: [10, 10], ho: [-6, -6], lw: 3 });
  cel(bg, [[DOOR + 40, 1000], [DOOR + 70, 1000], [DOOR + 70, 1030], [DOOR + 40, 1030]], { ...C.gold, ho: [2, 2], lw: 3 });   // pomo
  // corona de Navidad en la puerta
  const wx = 935, wy = 620;
  for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; cel(bg, [[wx + Math.cos(a) * 70, wy + Math.sin(a) * 70], [wx + Math.cos(a + .2) * 120, wy + Math.sin(a + .2) * 120], [wx + Math.cos(a + .35) * 82, wy + Math.sin(a + .35) * 82]], { ...A.green, so: [-4, -4], lw: 2.5 }); }
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .3; lamp(bg, be, wx + Math.cos(a) * 95, wy + Math.sin(a) * 95, 11, BULBS[i % 6], .9); }
  cel(bg, [[wx - 50, wy + 90], [wx, wy + 110], [wx + 50, wy + 90], [wx + 40, wy + 140], [wx, wy + 120], [wx - 40, wy + 140]], { ...A.bow, so: [-4, -4], lw: 3 });
  return { bgC, bgE };
}

// tupper con cinta de carrocero «ABUELA» en la tapa
export function tupA(g, x, y, s, rot = 0, k = 0, label = true) {
  tupper(g, x, y, s, rot, k);
  if (!label) return;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.fillStyle = A.tape; g.fillRect(-52, -60, 104, 22); g.strokeStyle = '#8a7a4a'; g.lineWidth = 1.5; g.strokeRect(-52, -60, 104, 22);
  g.font = '700 18px Fredoka'; g.fillStyle = '#5a2a1a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ABUELA', 0, -48);
  g.restore();
}
// torre de n tuppers sobre (cx, baseY) (centro del de abajo). lean = desplazamiento del de arriba (px). Devuelve la y de arriba
export const STEP = 106;
export function tower(g, cx, baseY, n, s = 1, lean = 0, o = {}) {
  for (let i = 0; i < n; i++) {
    const u = n > 1 ? i / (n - 1) : 0, x = cx + lean * u * u, y = baseY - i * STEP * s;
    tupA(g, x, y, s, lean * .0008 * u + ((i * 5) % 3 - 1) * .03, i + (o.seed || 0));
  }
  return baseY - (n - 1) * STEP * s - 62 * s;
}
// manos de Paco sujetando la torre por abajo (los brazos vienen de los costados)
export function holdHands(g, cx, y, s) {
  pacoHand(g, cx + 130 * s, y + 20 * s, .55 * s, .2, .85);
  g.save(); g.translate(cx - 130 * s, y + 20 * s); g.scale(-1, 1); pacoHand(g, 0, 0, .55 * s, .2, .85); g.restore();
}

// cocina de Paco: armario alto abierto o cerrado (x0..x1, y0..y1); open 0..1; dentro, tuppers apilados a presión
export function cupboard(g, e, x0, y0, x1, y1, open = 0, n = 24, bulge = 0) {
  cel(g, R4(x0 - 16, y0 - 16, x1 + 16, y1 + 16), { ...A.cup, f: mix(A.cup.f, '#000000', .2), lw: 4 });
  cel(g, R4(x0, y0, x1, y1), { f: '#2a1c24', l: '#0e0810', lw: 3 });
  if (open > 0) {
    g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip();
    const cols = 3, rows = Math.ceil(n / cols), cw = (x1 - x0) / cols, rh = (y1 - y0) / rows;
    for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), c = i % cols; tupA(g, x0 + cw * (c + .5) + ((r % 2) - .5) * 18, y1 - rh * (r + .5) + 10, .78 + bulge * .06, ((i * 7) % 5 - 2) * .05, i + 3); }
    g.restore();
    // estante
    for (let r = 1; r < 3; r++) cel(g, R4(x0, y0 + (y1 - y0) * r / 3 - 6, x1, y0 + (y1 - y0) * r / 3 + 6), { ...A.cup, lw: 2 });
  }
  // puertas: se abren hacia fuera (se estrechan y se oscurecen)
  const mid = (x0 + x1) / 2, hw = (mid - x0) * (1 - open * .82);
  for (const sd of [-1, 1]) {
    const hx = sd < 0 ? x0 : x1, ix = hx - sd * hw, ext = open * 40;
    const pts = sd < 0 ? [[hx, y0, 1], [ix - ext, y0 - ext * .6, 1], [ix - ext, y1 + ext * .6, 1], [hx, y1, 1]] : [[ix + ext, y0 - ext * .6, 1], [hx, y0, 1], [hx, y1, 1], [ix + ext, y1 + ext * .6, 1]];
    cel(g, pts, { ...A.cup, f: mix(A.cup.f, '#6a5a70', open * .35), so: [-10, -8], ho: [5, 4], lw: 4 });
    const kx = sd < 0 ? ix - ext - 30 : ix + ext + 30;
    cel(g, R4(kx - 8, (y0 + y1) / 2 - 40, kx + 8, (y0 + y1) / 2 + 40), { ...C.gold, ho: [2, 2], lw: 3 });
  }
}
// montón de tuppers desde top hasta abajo (delante de lo que haya). t para que se asienten
export function heap(g, top, n = 40, seed = 7, settle = 1) {
  const R = rng(seed), items = [];
  for (let y = top + 40, r = 0; y < H + 80; y += 70, r++) for (let x = -60 + (r % 2) * 90; x < W + 100; x += 180) items.push([x + (R() - .5) * 60, y + (R() - .5) * 30, (R() - .5) * 1.4, items.length]);
  items.sort((a, b) => a[1] - b[1]);
  for (const [x, y, rot, i] of items) tupA(g, x, y - (1 - settle) * 300, 1.05, rot, i, i % 3 === 0);
}
