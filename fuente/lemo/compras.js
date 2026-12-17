// Reel 39 «Compras de última hora» (Adviento día 19), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, vgrad, airbrush, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines, lamp } from './fx.js';
import { cl, seg, ss, eo, twos, threes, C, paco, pacoHand, granHand, advBadge, caption, bokeh } from './paco80.js';
import { bubble } from './props34.js';
import { neonText } from './props36.js';
import { LOT, SPOT, PAC, CARS, lotPlate, carTop, carPlate, fists, shopPlate, turnDisplay, ticket, fist, stubble, shopper, counter, robotBox, keyFob, phoneShop } from './props39.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { zas: 3.45, laps: 6.5, cola: 12.5, despues: 15.6, ding: 18.2, turno: 19, senora: 23.9, plan: 26, buy: 28.3, imp: 29.55, imp2: 29.55 + 2 / 24, keys: 32, bip1: 33.6, bip2: 35.5 };
const PANEL = 1100, GUT = 20;
const LOTP = lotPlate(), CAR = carPlate(PANEL), SHOP = shopPlate(), WALL = wallPlate();
const CAPS = [
  [0, T.laps, '19 de diciembre:\ncompras de *última* hora'],
  [T.laps, T.cola, 'buscando\n*aparcamiento*'],
  [T.cola, T.despues, 'tu número:\nel *87*'],
  [T.despues, T.turno, '2 horas\n*después*'],
  [T.turno, T.senora, 'por fin:\ntu *turno*'],
  [T.senora, T.plan, 'la señora del\n*aparcamiento*'],
  [T.plan, T.imp, 'plan B:\n*internet*'],
  [T.imp2, T.keys, 'llega el\n*7* de enero'],
  [T.keys, DUR, 'vuelta al coche:\n¿dónde *aparqué*?'],
];
const SAY = [
  [4.3, 6.3, 'señora', '¡Gracias,\nmajo!'],
  [19.2, 21.3, 'paco', '¡El robot\nTurbo-Max!'],
  [21.4, 23.9, 'dep', 'Uy, el último\nse lo ha llevado…'],
  [30.0, 31.95, 'paco', '¡Pero si Reyes\nes el 6!'],
];
const DRAINED = { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' };
const MINI = '#e8404a';   // el coche (y la llave) de la señora

function wallPlate() {   // pared de hormigón del aparcamiento (panel de arriba del final)
  const [bgC, bg] = canvas(W, H), [bgE, be] = canvas(W, H);
  vgrad(bg, 0, 0, W, PANEL, [[0, '#2a2a44'], [.6, '#4a4664'], [1, '#5a5470']]);
  const R = rng(5); for (let i = 0; i < 700; i++) { bg.fillStyle = rgba(R() < .5 ? '#ffffff' : '#000000', .05); bg.fillRect(R() * W, R() * PANEL, 3, 3); }
  bg.fillStyle = '#e8b83a'; bg.fillRect(0, 880, W, 46); bg.fillStyle = '#2a2a44'; for (let x = -40; x < W; x += 120) { bg.beginPath(); bg.moveTo(x, 926); bg.lineTo(x + 46, 880); bg.lineTo(x + 92, 880); bg.lineTo(x + 46, 926); bg.fill(); }
  bg.font = '700 260px Fredoka'; bg.textAlign = 'center'; bg.textBaseline = 'middle'; bg.fillStyle = rgba('#e8b83a', .85); bg.fillText('P-3', 220, 640);
  for (const tx of [160, 640]) { bg.fillStyle = '#e8f6ff'; bg.fillRect(tx, 70, 300, 14); be.fillStyle = rgba('#bfe6ff', .85); be.fillRect(tx - 10, 62, 320, 30); }
  airbrush(bg, 540, 200, 600, 260, '#bfe6ff', .15, .9);
  return { bgC, bgE };
}
function bang(txt, x, y, size, rot = 0, col = '#ffd23f') {
  g.save(); g.font = `700 ${size}px Fredoka`; g.fillStyle = col; g.strokeStyle = '#2a0a2a'; g.lineWidth = size / 14; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.translate(x, y); g.rotate(rot); g.strokeText(txt, 0, 0); g.fillText(txt, 0, 0); g.restore();
}
function zoomed(z, cx, cy, fn) {
  const k = LWK.k; LWK.k = 1 / Math.sqrt(z);
  for (const x of [g, e]) { x.save(); x.translate(cx, cy); x.scale(z, z); x.translate(-cx, -cy); }
  fn(); g.restore(); e.restore(); LWK.k = k;
}
function clip(y0, y1, fn) {
  for (const x of [g, e]) { x.save(); x.beginPath(); x.rect(0, y0, W, y1 - y0); x.clip(); }
  fn(); g.restore(); e.restore();
}
function says(t, pos) {
  for (const [a, b, who, txt] of SAY) {
    if (t < a || t >= b || !pos[who]) continue;
    const p = pos[who];
    bubble(g, p[0], p[1], txt, p[2], p[3], { who: 'paco', label: who === 'dep' ? 'DEPENDIENTA' : who === 'señora' ? 'SEÑORA' : undefined, pop: eo(seg(t - a, 0, .15)), fs: 56 });
  }
}
function shotImpact(txt, size = 230, col = '#12081e') {
  g.fillStyle = '#f8f4ff'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 540, cy: 1150, col: '#1a0e2a', n: 120, a: 1, r0: 160 });
  g.save(); g.font = `700 ${size}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.translate(540, 1150); g.rotate(-.08); g.fillText(txt, 0, 0); g.restore();
  return { expo: 1.1 };
}
// panel de arriba: Paco al volante
function inCar(t, z, o, shake = 0) {
  clip(0, PANEL, () => zoomed(z, 540, 760, () => {
    g.drawImage(CAR.bgC, 0, 0); e.drawImage(CAR.bgE, 0, 0);
    paco(g, e, 540 + shake, 640, .78, o);
    g.drawImage(CAR.fgC, 0, 0); e.fillStyle = '#000'; e.fillRect(0, PANEL - 170, W, 170);
    fists(g, 540, 935, .8, shake);
  }));
  g.fillStyle = '#000'; g.fillRect(0, PANEL, W, GUT); e.fillStyle = '#000'; e.fillRect(0, PANEL, W, GUT);
}
// panel de abajo: aparcamiento. parked(row, k) → color o null; extra() dibuja coches que se mueven
function lot(parked, extra, ind = 0) {
  clip(PANEL + GUT, H, () => {
    g.drawImage(LOTP.bgC, 0, 0); e.drawImage(LOTP.bgE, 0, 0);
    for (const [row, y] of [[0, LOT.ROW1], [1, LOT.ROW2]]) for (let k = 0; k < 8; k++) { const c = parked(row, k); if (c) carTop(g, e, SPOT(k), y, 0, c, { ind }); }
    if (extra) extra();
  });
}
const defaultCol = (row, k) => CARS[(k * 3 + row * 5) % 8];

function shotPark(t) {   // 0 – 6.5: se libera una plaza y se la quita la señora
  const ct = twos(t), u = threes(t);
  const o = t < 1.2 ? { expr: 'flat', py: .6, px: .4 } : t < 3.3 ? { expr: 'smile', brow: .4, browUp: 8, py: .6, px: .3, glint: seg(t, 1.3, 1.7) } :
    t < 3.6 ? { expr: 'tense', browUp: 10, px: .8, py: .6 } : { expr: 'shock', brow: -.3, browUp: 18, px: .6, py: .7, colour: t > 4.6 ? DRAINED : undefined };
  inCar(t, 1 + .03 * seg(t, 0, 6.5) + .07 * eo(seg(t, T.zas, T.zas + .15)), { t: ct, ...o }, t > T.zas && t < 3.9 ? Math.sin(t * 70) * 8 : 0);
  if (t < 3.3 && Math.floor(t * 3) % 2 && t > 1) bang('tic tac', 860, 960, 56, .1, '#ffb040');
  lot((row, k) => row === 0 && k === 4 ? null : defaultCol(row, k), () => {
    // el coche que se va (marcha atrás y fuera por la derecha)
    if (u < 2.3) {
      const b = eo(seg(u, .2, 1.1)), f = ss(seg(u, 1.1, 2.2));
      carTop(g, e, SPOT(4) + 700 * f, LOT.ROW1 + (LOT.LANE - 60 - LOT.ROW1) * b, Math.PI / 2 * b, defaultCol(0, 4), { brake: u < 1.1, lights: true });
    }
    // «¡LIBRE!» sobre la plaza
    if (t > 1.25 && t < 3.3) neonText(g, e, '¡LIBRE!', SPOT(4), LOT.ROW1, 58, '#7dff8a', Math.floor(t * 4) % 2 ? 1 : .55, -.05);
    // Paco espera con el intermitente
    const px = -150 + 530 * eo(seg(u, 0, 1)) + 50 * ss(seg(u, 2.9, 3.4));
    carTop(g, e, px, LOT.LANE + 40, Math.PI / 2, PAC, { ind: u > 1 && Math.floor(t * 3) % 2, lights: true, brake: u > 3.4 });
    // la señora: llega volando y se mete
    if (u >= 2.9) {
      const a = seg(u, 2.9, 3.3), b = ss(seg(u, 3.3, 3.6));
      const x = 1300 + (SPOT(4) - 1300) * a, y = (LOT.LANE - 60) + (LOT.ROW1 - LOT.LANE + 60) * b;
      if (a < 1) speedLines(g, Math.floor(t * 12), { col: '#ffffff', n: 16, a: .5, hmax: 5 });
      carTop(g, e, x, y, -Math.PI / 2 * (1 - b), MINI, { s: .85, lights: true, brake: u > 3.6 });
    }
    if (t > T.zas && t < 4.3) bang('¡ZAS!', 820, 1330, 120, .12);
  });
  says(t, { 'señora': [330, 1345, SPOT(4) - 40, LOT.ROW1] });
}
function shotLaps(t) {   // 6.5 – 12.5: catorce vueltas y por fin una plaza
  const lt = t - T.laps, ct = twos(lt), u = threes(lt);
  const L = 13.999 * Math.pow(seg(u, 0, 3.7), 1.1), lap = Math.min(14, Math.floor(L) + 1);
  const parkedNow = t > 11.5;
  const o = u < 3.7 ? { expr: 'flat', lid: .3, px: Math.sin(lt * 14) * .9, py: .6, sweat: seg(ct, 1, 3.7) } : !parkedNow ? { expr: 'tense', brow: -.3, browUp: 8, px: .6, py: .6 } :
    { expr: 'smile', brow: .5, browUp: 10, lid: .15, glint: seg(t, 11.6, 12) };
  inCar(t, 1.02, { t: ct, ...o }, u < 3.7 ? Math.sin(t * 40) * 4 : 0);
  if (u < 3.9) bang('vuelta ' + lap, 830, 960, 64 + lap * 2, .08, lap > 10 ? '#ff6a5a' : '#fff3b0');
  if (parkedNow && t < 12.4) bang('¡por fin!', 830, 960, 80, .08, '#7dff8a');
  lot((row, k) => row === 0 && k === 4 ? MINI : row === 1 && k === 6 ? null : defaultCol(row, k), () => {
    // el que deja la plaza 6 de abajo
    if (u < 4.5) {
      const b = ss(seg(u, 3.5, 4.0)), f = ss(seg(u, 4.0, 4.4));
      carTop(g, e, SPOT(6) + 600 * f, LOT.ROW2 + (LOT.LANE + 40 - LOT.ROW2) * b, Math.PI / 2 * b, defaultCol(1, 6), { lights: true });
    }
    let x, y = LOT.LANE - 40, r = Math.PI / 2;
    if (u < 3.7) { x = -150 + (L % 1) * 1380; speedLines(g, Math.floor(t * 12), { col: '#ffffff', n: 14, a: .35, hmax: 4 }); }
    else if (u < 4.4) { x = -150 + 850 * eo(seg(u, 3.7, 4.4)); }
    else { const p = ss(seg(u, 4.4, 5.0)); x = 700 + (SPOT(6) - 700) * p; y = (LOT.LANE - 40) + (LOT.ROW2 - LOT.LANE + 40) * p; r = Math.PI / 2 * (1 - p); }
    carTop(g, e, x, y, r, PAC, { lights: true, ind: u > 3.7 && u < 5 && Math.floor(t * 3) % 2 });
  });
}
const QUEUE = [[660, 1080, .6, 0], [800, 1020, .5, 1], [910, 980, .42, 2], [1010, 950, .36, 0]];
function shotQueue(t) {   // 12.5 – 19: la cola, número 87
  const lt = t - T.cola, ct = twos(lt);
  const later = t >= T.despues;
  const num = !later ? 12 + Math.floor(seg(t, 12.5, 15.4) * 2) : t < T.ding ? 86 : 87;
  const o = !later ? { expr: 'flat', px: .7, py: -.4, blink: t > 14 && t < 14.1 } : t < T.ding ? { expr: 'flat', lid: .5, brow: .3, px: .7, py: -.4 } :
    { expr: 'smile', brow: .5, browUp: 12, px: .7, py: -.4, glint: seg(t, T.ding, T.ding + .4) };
  zoomed(1 + .03 * seg(lt, 0, 6.5), 540, 1000, () => {
    g.drawImage(SHOP.bgC, 0, 0); e.drawImage(SHOP.bgE, 0, 0);
    turnDisplay(g, e, 760, 790, .9, num, 1 - seg(t, T.ding, T.ding + .5));
    const q = later ? [[660 + 640 * ss(seg(threes(t), T.ding + .1, T.ding + .7)), 1080, .6, 1]] : QUEUE;
    for (const [x, y, s, k] of [...q].reverse()) shopper(g, e, x, y, s, k);
    if (later) shopper(g, e, 40, 1150, .78, 2, '#ffb0d0');   // la cola de detrás también ha crecido
    paco(g, e, 330, 1060, .8, { t: ct, ...o });
    if (later) stubble(g, 330, 1060, .8, 1);
    ticket(g, 470, 1500, .9, -.12, 87); fist(g, 470, 1590, .9, -.12);
  });
  if (t > T.ding && t < T.ding + .7) bang('¡DING!', 900, 640, 90, .12, '#fff3b0');
}
function shotCounter(t) {   // 19 – 23.9: por fin el mostrador
  const lt = t - T.turno, ct = twos(lt);
  const o = t < 21.3 ? { expr: 'smile', brow: .4, browUp: 8, px: .8, glint: seg(t, 19.1, 19.4) } : t < 23 ? { expr: 'flat', brow: .4, browUp: 10, px: .8 } :
    { expr: 'tense', brow: -.3, browUp: 10, px: .8, sweat: seg(ct, 4, 4.9) };
  zoomed(1.08 + .03 * seg(lt, 0, 4.9), 540, 1100, () => {
    g.drawImage(SHOP.bgC, 0, 0); e.drawImage(SHOP.bgE, 0, 0);
    paco(g, e, 500, 1180, 1, { t: ct, ...o }); stubble(g, 500, 1180, 1, 1);
    counter(g, 1580); e.fillStyle = '#000'; e.fillRect(0, 1580, W, H - 1580);
  });
  says(t, { paco: [400, 720, 500, 1300], dep: [560, 740, 1090, 1050] });
}
function shotSenora(t) {   // 23.9 – 26: la señora se lleva el último robot (y es la del coche rojo)
  const lt = t - T.senora, ct = twos(lt), u = threes(t);
  const bx = 820 - 620 * ss(seg(u, T.senora, 26.1)), by = 1430 + Math.sin(lt * 9) * 10;
  zoomed(1.04, 540, 1100, () => {
    g.drawImage(SHOP.bgC, 0, 0); e.drawImage(SHOP.bgE, 0, 0);
    paco(g, e, 820, 1050, .62, { t: ct, expr: 'shock', brow: -.3, browUp: 18, px: -.9, colour: DRAINED });
    stubble(g, 820, 1050, .62, 1);
    robotBox(g, e, bx, by, .95, -.05);
    granHand(g, bx - 110, by - 300, .8, 1, .9);
    const led = (t > 24.7 && t < 24.9) || (t > 25.0 && t < 25.2) ? 1 : 0;
    keyFob(g, e, bx - 210, by - 190, .9, Math.sin(lt * 5) * .25, MINI, led);
  });
  if (t > 24.7 && t < 25.5) bang('bip bip', 260, 1050, 70, -.08, '#ff9a9a');
}
function shotPhone(t) {   // 26 – 32: plan B, internet… llega el 7 de enero
  const lt = t - T.plan, ct = twos(lt);
  if (t >= T.imp && t < T.imp2) return shotImpact('¡7 ENERO!', 190);
  const after = t >= T.imp2, st = t >= T.buy + .2 ? 1 : 0, tap = t > T.buy && t < T.buy + .2 ? 1 : 0;
  const o = t < T.buy ? { expr: 'smile', brow: .4, browUp: 8, py: .9, glint: seg(t, 26.2, 26.6) } : !after ? { expr: 'flat', brow: .3, browUp: 8, py: .9 } :
    { expr: 'shock', brow: -.4, browUp: 20, py: .2, colour: DRAINED };
  zoomed(after ? 1.08 : 1 + .04 * seg(lt, 0, 3.5), 540, 1100, () => {
    bokeh(g, e, 39, lt * 25);
    g.fillStyle = 'rgba(20,10,40,.25)'; g.fillRect(0, 0, W, H);
    paco(g, e, 540, 1000, 1, { t: ct, ...o }); stubble(g, 540, 1000, 1, 1);
    phoneShop(g, e, 560, 1540, 1.15, -.06, st, tap);
    pacoHand(g, 770, 1650, .85, tap ? .1 : .3, .3);
  });
  if (tap) bang('tap', 720, 1700, 60, .1, '#fff3b0');
  says(t, { paco: [540, 640, 540, 1200] });
}
function shotKeys(t) {   // 32 – 38: ¿dónde aparqué? todos los coches son iguales
  const lt = t - T.keys, ct = twos(lt);
  const bip = (t > T.bip1 && t < T.bip1 + 1) || (t > T.bip2 && t < T.bip2 + 1);
  const ind = bip && Math.floor(t * 6) % 2 ? 1 : 0;
  const o = t < T.bip1 ? { expr: 'smile', brow: .5, browUp: 8, lid: .15 } : t < T.bip2 ? { expr: 'shock', brow: -.3, browUp: 16, px: Math.sin(lt * 4) * .9, py: .7 } :
    t < 36.6 ? { expr: 'tense', brow: -.4, browUp: 8, py: .7, sweat: seg(ct, 3.5, 4.6) } : { expr: 'shock', brow: -.4, browUp: 20, py: .5, colour: DRAINED };
  clip(0, PANEL, () => zoomed(1 + .03 * seg(lt, 0, 6), 540, 700, () => {
    g.drawImage(WALL.bgC, 0, 0); e.drawImage(WALL.bgE, 0, 0);
    paco(g, e, 500, 700, .78, { t: ct, ...o }); stubble(g, 500, 700, .78, 1);
    keyFob(g, e, 790, 930, 1.1, .1, PAC, ind);
    pacoHand(g, 860, 920, .8, .2, -.25);
  }));
  g.fillStyle = '#000'; g.fillRect(0, PANEL, W, GUT); e.fillStyle = '#000'; e.fillRect(0, PANEL, W, GUT);
  if (bip && (t - T.bip1 < .6 || (t > T.bip2 && t - T.bip2 < .6))) bang('bip bip', 860, 760, 76, .1, '#7dff8a');
  lot(() => PAC, null, ind);
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.laps) shotPark(t);
  else if (t < T.cola) shotLaps(t);
  else if (t < T.turno) shotQueue(t);
  else if (t < T.senora) shotCounter(t);
  else if (t < T.plan) shotSenora(t);
  else if (t < T.keys) over = shotPhone(t) || {};
  else shotKeys(t);
  advBadge(g, e, 19, t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
