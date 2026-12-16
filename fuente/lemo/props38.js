// Atrezo del reel 38 «Volver a casa por Navidad»: dormitorio de noche con cama, maleta que se abre hacia delante, ropa, regalos, tuppers, andén de estación
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, airbrush, vgrad } from './cel.js';
import { lamp } from './fx.js';
import { C, BULBS, pacoHand } from './paco80.js';

export const S = {
  shell: { f: '#e8a83a', s: '#a8682a', h: '#ffd27a', l: '#4a2a10' },
  lining: { f: '#7a4a9a', s: '#4e2a6a', h: '#a878c8', l: '#2a1240' },
  quilt: { f: '#4a62b0', s: '#2a3a7a', h: '#7a94e0', l: '#141e44' },
  jeans: { f: '#3a5aa0', s: '#22366a', h: '#6a8ad0', l: '#0e1a3a' },
  jersey: { f: '#d8404a', s: '#8a1e34', h: '#ff7a7a', l: '#4a0e1e' },
  shirt: { f: '#f4f1ea', s: '#b8b0c8', h: '#ffffff', l: '#3a3448' },
  mama: { f: '#d8404a', s: '#8a1e34', h: '#ff7a7a', l: '#4a0e1e' },   // manga de mamá (polo rojo)
  tup: { f: '#dfeef6', s: '#9ab8cc', h: '#ffffff', l: '#2a4a5e' },
  floor: { f: '#8a8aa0', s: '#5a5a74', h: '#b8b8cc', l: '#23233a' },
};
const R4 = (x0, y0, x1, y1) => [[x0, y0, 1], [x1, y0, 1], [x1, y1, 1], [x0, y1, 1]];
const rr = (x0, y0, x1, y1, r) => { const p = new Path2D(); p.roundRect(x0, y0, x1 - x0, y1 - y0, r); return p; };

// dormitorio de noche (se dibuja una vez). bgC/bgE = pared y ventana; fgC = la cama (va delante de Paco). BED = y del borde de la cama
export const BED = 1180;
export function bedroomPlate() {
  const [bgC, bg] = canvas(W, H), [bgE, be] = canvas(W, H), [fgC, fg] = canvas(W, H);
  const R = rng(38);
  vgrad(bg, 0, 0, W, H, [[0, '#262050'], [.45, '#4a3466'], [1, '#6a3a5a']]);
  // papel pintado de rayas suaves
  bg.save(); bg.globalAlpha = .12; for (let x = 0; x < W; x += 60) { bg.fillStyle = '#ffffff'; bg.fillRect(x, 0, 22, BED); } bg.restore();
  airbrush(bg, 820, 760, 520, 520, '#ffb070', .3, .9);   // lamparita
  // ventana a la izquierda con nieve
  const wx = 70, wy = 620, ww = 330, wh = 420;
  const sky = bg.createLinearGradient(0, wy, 0, wy + wh); sky.addColorStop(0, '#10103a'); sky.addColorStop(.7, '#3a3a8a'); sky.addColorStop(1, '#8a6aa8');
  bg.fillStyle = sky; bg.fillRect(wx, wy, ww, wh);
  for (let i = 0; i < 60; i++) { bg.fillStyle = rgba('#ffffff', .5 + R() * .5); bg.beginPath(); bg.arc(wx + R() * ww, wy + R() * wh, 2 + R() * 3, 0, TAU); bg.fill(); }
  bg.fillStyle = '#20183a'; for (let i = 0; i < 5; i++) { const bx = wx + i * 70, bh = 80 + R() * 120; bg.fillRect(bx, wy + wh - bh, 64, bh); }
  for (let i = 0; i < 9; i++) { const xx = wx + 10 + R() * (ww - 20), yy = wy + wh - 30 - R() * 80; bg.fillStyle = '#ffd27a'; bg.fillRect(xx, yy, 8, 10); be.fillStyle = rgba('#ffd27a', .7); be.fillRect(xx - 2, yy - 2, 12, 14); }
  const fr = { f: '#8a5a44', s: '#5a3434', h: '#c08a6a', l: '#2a1414' };
  for (const r of [[wx - 20, wy - 20, ww + 40, 20], [wx - 20, wy + wh, ww + 40, 26], [wx - 20, wy, 20, wh], [wx + ww, wy, 20, wh], [wx + ww / 2 - 8, wy, 16, wh], [wx, wy + wh * .5, ww, 14]])
    cel(bg, R4(r[0], r[1], r[0] + r[2], r[1] + r[3]), { ...fr, so: [-4, -5], ho: [3, 3], lw: 3 });
  // guirnalda de luces por arriba
  const gy = x0 => 110 + Math.sin(x0 / W * Math.PI) * 70;
  bg.strokeStyle = '#1a1430'; bg.lineWidth = 5; bg.beginPath(); for (let x0 = -20; x0 <= W + 20; x0 += 20) bg.lineTo(x0, gy(x0)); bg.stroke();
  for (let x0 = 30; x0 < W; x0 += 70) lamp(bg, be, x0, gy(x0) + 16, 12, BULBS[(x0 / 70 | 0) % 6], .9);
  // póster a la derecha (estrella y montaña)
  cel(bg, R4(720, 680, 990, 1000), { f: '#2a6a8a', s: '#1a4a6a', l: '#0e1e2e', so: [-8, -8], lw: 4 });
  cel(bg, [[730, 990, 1], [830, 820, 1], [890, 900, 1], [930, 850, 1], [980, 990, 1]], { f: '#f4f1ea', s: '#b8b0c8', l: '#3a3448', so: [-6, -4], lw: 3 });
  // cama (delante): edredón con cuadros, borde redondeado
  cel(fg, [[-20, BED + 20], [200, BED - 6], [880, BED - 6], [1100, BED + 20], [1100, H + 20, 1], [-20, H + 20, 1]], { ...S.quilt, so: [0, -26], ho: [0, 10], lw: 5,
    clipFn: (g) => { g.globalAlpha = .35; for (let y = BED + 60; y < H; y += 140) { g.fillStyle = S.quilt.h; g.fillRect(0, y, W, 16); } for (let x = 60; x < W; x += 180) { g.fillStyle = S.quilt.s; g.fillRect(x, BED, 16, H); } g.globalAlpha = 1; } });
  return { bgC, bgE, fgC };
}

// andén de estación de noche: bóveda con vigas, reloj, tren con ventanillas encendidas, suelo con línea amarilla. fgC = borde del andén delante
export function stationPlate() {
  const [bgC, bg] = canvas(W, H), [bgE, be] = canvas(W, H), [fgC, fg] = canvas(W, H);
  const R = rng(83);
  vgrad(bg, 0, 0, W, H, [[0, '#0e1430'], [.45, '#24406a'], [.62, '#3a5a7a'], [1, '#2a3048']]);
  // bóveda de cristal: arcos y vigas
  bg.strokeStyle = '#0a0e20'; bg.lineWidth = 14;
  for (const r of [700, 900, 1100]) { bg.beginPath(); bg.ellipse(540, 820, r, r * .6, 0, Math.PI, TAU); bg.stroke(); }
  bg.lineWidth = 8; for (let k = -4; k <= 4; k++) { bg.beginPath(); bg.moveTo(540, 820); bg.lineTo(540 + k * 300, 0); bg.stroke(); }
  airbrush(bg, 540, 300, 600, 300, '#6a8ac8', .25, .9);
  // farolas colgantes
  for (const x of [120, 540, 960]) { bg.fillStyle = '#0a0e20'; bg.fillRect(x - 3, 0, 6, 560); cel(bg, [[x - 50, 600, 1], [x + 50, 600, 1], [x + 30, 560, 1], [x - 30, 560, 1]], { f: '#2a2a3a', l: '#0a0a14', lw: 3 }); lamp(bg, be, x, 610, 22, '#ffe2a0', 1); }
  // tren a la derecha
  cel(bg, [[640, 760], [1100, 740, 1], [1100, 1180, 1], [620, 1180, 1], [620, 820]], { f: '#c8d0dc', s: '#7a86a0', h: '#ffffff', l: '#1e2838', so: [-10, -10], ho: [6, 6], lw: 5 });
  cel(bg, R4(620, 1040, 1100, 1080), { f: '#c8333e', s: '#861d3a', l: '#3a0a12', lw: 4 });
  for (let i = 0; i < 3; i++) { const x = 680 + i * 150; cel(bg, rr(x, 850, x + 110, 980, 14), { f: '#ffe6a8', l: '#1e2838', lw: 4 }); be.fillStyle = rgba('#ffd27a', .7); be.fillRect(x, 850, 110, 130);
    bg.fillStyle = rgba('#6a4a3a', .6); bg.beginPath(); bg.arc(x + 55, 940, 26, Math.PI, TAU); bg.fill(); }
  // reloj de la estación a la izquierda
  cel(bg, R4(166, 640, 174, 720), { f: '#0a0e20', l: '#0a0e20', lw: 2 });
  const F = []; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; F.push([170 + Math.cos(a) * 90, 800 + Math.sin(a) * 90]); }
  cel(bg, F, { f: '#1a1e2e', l: '#0a0a14', lw: 5 });
  bg.fillStyle = '#fbf6ee'; bg.beginPath(); bg.arc(170, 800, 74, 0, TAU); bg.fill(); be.fillStyle = rgba('#ffffff', .45); be.beginPath(); be.arc(170, 800, 74, 0, TAU); be.fill();
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; line(bg, [[170 + Math.cos(a) * 60, 800 + Math.sin(a) * 60], [170 + Math.cos(a) * 70, 800 + Math.sin(a) * 70]], '#1a1424', 4); }
  line(bg, [[170, 800], [170, 744]], '#1a1424', 6); line(bg, [[170, 800], [206, 812]], '#1a1424', 6);
  // suelo del andén
  cel(bg, R4(-10, 1160, W + 10, H + 10), { ...S.floor, so: [0, -20], lw: 4 });
  bg.save(); bg.beginPath(); bg.rect(0, 1160, W, H - 1160); bg.clip();
  for (let y = 1220; y < H; y += 110) { bg.fillStyle = rgba('#23233a', .35); bg.fillRect(0, y, W, 5); }
  for (let x = -200; x < W + 200; x += 160) { bg.strokeStyle = rgba('#23233a', .3); bg.lineWidth = 4; bg.beginPath(); bg.moveTo(540 + (x - 540) * .4, 1160); bg.lineTo(x, H); bg.stroke(); }
  bg.restore();
  cel(bg, R4(-10, 1176, W + 10, 1204), { f: '#ffd23f', s: '#b8901a', l: '#4a3a0a', lw: 3 });
  airbrush(bg, 540, 1400, 600, 260, '#ffe2a0', .18, .9);
  return { bgC, bgE, fgC };
}

// —— cosas que van en la maleta ——
export function clothBlob(g, x, y, s, rot, col, seed = 1) {
  const R = rng(seed);
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const P = []; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, r = 90 + R() * 40; P.push([Math.cos(a) * r * 1.3, Math.sin(a) * r * .7]); }
  cel(g, P, { ...col, so: [-12, -10], ho: [6, 6], lw: 4, sh: [[[-40, -10], [30, -24], [50, 0], [-20, 14]]] });
  g.restore();
}
export function gift(g, x, y, s, rot = 0, col = '#3aa86a') {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, R4(-70, -60, 70, 60), { f: col, s: mix(col, '#000000', .4), h: mix(col, '#ffffff', .4), l: '#1a0e14', so: [-10, -10], ho: [5, 5], lw: 4 });
  g.fillStyle = '#ffd23f'; g.fillRect(-12, -60, 24, 120); g.fillRect(-70, -12, 140, 24);
  cel(g, [[0, -60], [-40, -96], [-50, -70]], { ...C.gold, lw: 3 }); cel(g, [[0, -60], [40, -96], [50, -70]], { ...C.gold, lw: 3 });
  g.restore();
}
const FOODS = ['#8a5a2a', '#d8913e', '#c8402a', '#6a9a3a', '#e8c86a'];
const LIDS = ['#3a8ad8', '#e8404a', '#3ac06a', '#f0a030', '#a060d0'];
export function tupper(g, x, y, s, rot = 0, k = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const food = FOODS[k % 5], lid = LIDS[(k * 3 + 1) % 5];
  cel(g, rr(-96, -44, 96, 56, 18), { ...S.tup, so: [-8, -8], lw: 4, clipFn: (g) => {
    g.fillStyle = food; g.fillRect(-96, -14, 192, 80);
    const R = rng(k + 3); g.fillStyle = mix(food, '#ffffff', .35); for (let i = 0; i < 10; i++) { g.beginPath(); g.arc(-80 + R() * 160, -4 + R() * 50, 6 + R() * 8, 0, TAU); g.fill(); }
    g.fillStyle = rgba('#ffffff', .45); g.fillRect(-80, -40, 20, 90); } });
  cel(g, rr(-104, -62, 104, -36, 12), { f: lid, s: mix(lid, '#000000', .4), h: mix(lid, '#ffffff', .4), l: '#1a0e14', so: [-4, -4], ho: [3, 3], lw: 4 });
  g.restore();
}
// montón de ropa y regalos dentro de la maleta (coordenadas locales de la maleta). p = 0..1 cuánto sobresale
const PILE = [[-240, -60, 'jersey', 1], [200, -50, 'jeans', 2], [-40, -80, 'shirt', 3], [-170, -150, 'hood', 4], [120, -150, 'gift', '#3aa86a'], [-20, -190, 'jersey', 5], [240, -170, 'shirt', 6], [-260, -190, 'gift', '#4a7ad8'], [40, -260, 'gift', '#e8404a'], [-120, -270, 'jeans', 7]];
const COL = { jersey: S.jersey, jeans: S.jeans, shirt: S.shirt, hood: C.hood };
export function pileItem(g, it, x, y, s, rot) {
  if (it[2] === 'gift') gift(g, x, y, s, rot, it[3]); else clothBlob(g, x, y, s, rot, COL[it[2]], it[3]);
}
// maleta en (x, y) = centro del borde delantero de arriba. o.open 0 cerrada … 1 abierta del todo hacia delante; o.pile 0..1 (+ o.n cuántas piezas quedan); o.tups = tuppers dentro; o.zip 0..1 cremallera
export function suitcase(g, e, x, y, s, o = {}) {
  const open = o.open ?? 0, phi = open * Math.PI;
  g.save(); g.translate(x, y); g.scale(s, s);
  // boca (dentro de la maleta)
  cel(g, [[-380, 0, 1], [380, 0, 1], [340, -150, 1], [-340, -150, 1]], { ...S.lining, f: S.lining.s, lw: 5 });
  // lo que hay dentro, sobresaliendo
  const p = o.pile ?? 1, items = o.items ?? PILE.map((_, i) => i);
  for (const i of items) { const it = PILE[i], yy = -60 + (it[1] + 60) * p; pileItem(g, it, it[0] * .95, yy, .9, (i % 3 - 1) * .2); }
  const tn = open < .3 ? 0 : (o.tups || 0);
  for (let i = 0; i < tn; i++) { const row = Math.floor(i / 3), col = i % 3; tupper(g, -220 + col * 220 + (row % 2) * 40, -70 - row * 88, 1, ((i * 7) % 5 - 2) * .06, i); }
  // frente de la base
  cel(g, rr(-380, 0, 380, 340, 40), { ...S.shell, so: [-20, -16], ho: [10, 8], lw: 5,
    sh: [[[-200, 20], [-170, 20], [-170, 320], [-200, 320]], [[170, 20], [200, 20], [200, 320], [170, 320]]] });
  for (const sx of [-330, 330]) cel(g, rr(sx - 34, 330, sx + 34, 370, 16), { f: '#2a2030', l: '#0e0810', lw: 3 });   // ruedas
  // etiqueta
  cel(g, rr(220, 120, 320, 190, 10), { f: '#fbf6ee', s: '#c8c0b0', l: '#3a3020', so: [-4, -4], lw: 3 });
  g.font = '700 34px Fredoka'; g.fillStyle = '#3a1c18'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PACO', 270, 157);
  // tapa
  const depth = Math.cos(phi), up = Math.sin(phi);
  const dy = (depth > 0 ? -150 : -330) * depth - 460 * up, hw = 380 - 40 * depth;
  const hingeY = -44, farY = hingeY + dy;
  const lid = [[-380, hingeY, 1], [380, hingeY, 1], [hw, farY, 1], [-hw, farY, 1]];
  if (phi < Math.PI / 2) {
    cel(g, lid, { ...S.shell, so: [-10, 14], ho: [6, -6], lw: 5 });
    cel(g, rr(-380, hingeY, 380, 6, 18), { ...S.shell, f: mix(S.shell.f, '#000000', .08), so: [-10, -8], lw: 5 });   // canto de la tapa
    if (open < .08) { const hx = 0, hy = farY + (hingeY - farY) * .45; cel(g, rr(hx - 110, hy - 26, hx + 110, hy + 20, 20), { f: '#2a2030', s: '#14101a', l: '#0e0810', so: [-4, -4], lw: 4 }); }   // asa
  } else {
    cel(g, lid, { ...S.shell, f: mix(S.shell.f, '#000000', .12), lw: 5 });
    const ins = lid.map(([px, py, k]) => [px * .9, hingeY + (py - hingeY) * .9 + 14, k]);
    cel(g, ins, { ...S.lining, so: [0, -16], lw: 4, clipFn: (g) => { g.globalAlpha = .25; for (let k = -6; k < 6; k++) { g.fillStyle = S.lining.h; g.fillRect(k * 80, -800, 22, 1600); } g.globalAlpha = 1; } });
  }
  // cremallera en el canto (si está cerrada)
  if (phi < .5) {
    const z = o.zip ?? 0, zx = -380 + 760 * z;
    line(g, [[-372, -4], [372, -4]], '#2a2030', 5);
    if (z > 0) { g.strokeStyle = '#1a1420'; g.lineWidth = 12; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(-372, -4); g.lineTo(zx, -4); g.stroke(); g.setLineDash([]); }
    cel(g, rr(zx - 18, -10, zx + 18, 46, 8), { ...C.gold, so: [-3, -3], lw: 3 });
  }
  g.restore();
}

// mano de mamá desde la izquierda (manga roja, anillo); lleva un tupper si o.tup >= 0
export function mamaHand(g, x, y, s, closed = .4, rot = 0, tup = -1) {
  if (tup >= 0) tupper(g, x + 150 * s, y + 10 * s, s * .95, rot, tup);
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[-700, -110], [-40, -88], [-40, 88], [-700, 110]], { ...S.mama, so: [0, -30], ho: [0, 10], lw: 5 });
  cel(g, [[-80, -96], [-30, -94], [-30, 94], [-80, 96]], { ...S.mama, f: mix(S.mama.f, '#000000', .15), lw: 5 });
  const fl = 1 - closed;
  for (let k = 0; k < 4; k++) { const fy = -48 + k * 32, L = 70 + 40 * fl + (k === 1 || k === 2 ? 14 : 0);
    cel(g, [[0, fy - 13], [L, fy - 10 + 14 * closed], [L + 14, fy + 3 + 18 * closed], [L, fy + 14 + 18 * closed], [0, fy + 14]], { ...C.skin, so: [0, -6], lw: 4 }); }
  cel(g, [[-20, -64], [40, -66], [60, -10], [50, 60], [-20, 66]], { ...C.skin, so: [0, -16], ho: [0, 6], lw: 4.5 });
  cel(g, [[40, -40 + 18 * closed], [80, -60], [100, -40], [70, -10 + 20 * closed]], { ...C.skin, so: [0, -6], lw: 4 });
  cel(g, [[34, 6], [50, 6], [50, 26], [34, 26]], { ...C.gold, ho: [2, 2], lw: 3 });
  g.restore();
}
// manos de Paco apretando hacia abajo (desde el cuerpo, que está detrás). clipY = por encima de esta y no se dibuja el brazo
export function pressHands(g, x1, x2, y, s, clipY, shake = 0) {
  g.save(); g.beginPath(); g.rect(0, clipY, W, H); g.clip();
  pacoHand(g, x2 + shake, y, s, .9, -Math.PI / 2 - .25);
  g.save(); g.translate(x1 - shake, y); g.scale(-1, 1); pacoHand(g, 0, 0, s, .9, -Math.PI / 2 - .25); g.restore();
  g.restore();
}
