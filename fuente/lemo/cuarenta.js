// Reel 43 «Mamá cocina para cuarenta» (Adviento día 23), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines } from './fx.js';
import { cl, seg, ss, eo, twos, threes, C, salonPlate, paco, advBadge, caption } from './paco80.js';
import { bubble, croqueta } from './props34.js';
import { mamaHand, tupper } from './props38.js';
import { fuente, olla, pollo, plateMountain } from './props43.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { s2: 5.5, s3: 11.5, s4: 17.5, nam: 23.0, s5: 23.5, ding: 27.5, s6: 28.0, s7: 31.6 };
const { bgC, bgE } = salonPlate();
const TOP = 1330;
const CAPS = [
  [0, T.s2, '23 de diciembre:\nsomos *seis* a cenar'],
  [T.s2, T.s3, 'mamá\n*no para*'],
  [T.s3, T.s4, 'y ahora,\na *comer*'],
  [T.s4, T.nam, 'plato\nnúmero *siete*'],
  [T.s5, T.ding, 'por fin,\nla mesa *vacía*'],
  [T.s6, T.s7, 'eso era\nel *primero*'],
  [T.s7, DUR, 'y para mañana,\nlas *sobras*'],
];
const SAY = [
  [1.9, 4.4, 'mama', '¡Algo ligerito\npara picar!'],
  [6.9, 8.9, 'paco', 'Mamá, que\nsomos seis'],
  [9.1, 11.3, 'mama', '¡Por si viene\nalguien!'],
  [12.0, 14.4, 'mama', '¡Come, que no\nse tire nada!'],
  [19.2, 20.9, 'paco', 'No puedo\nmás…'],
  [21.0, 22.6, 'mama', '¿No te\ngusta?'],
  [24.5, 26.6, 'paco', 'Ya está…'],
  [28.3, 31.4, 'mama', '¡Voy sacando\nel segundo!'],
  [32.3, 34.9, 'mama', '¡Y te llevas\nlas sobras!'],
  [36.0, 37.9, 'mama', '¡Uy, y las\ncroquetas!'],
];
const DRAINED = { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' };
const FULL = { f: '#e8d0a0', s: '#b8907a', h: '#fff0d0', l: '#5a3a26' };   // Paco empachado
const PX = 540, PY = 1010, PS = .98;

// platos que mamá va dejando en la mesa: [x, y, tipo, instante, escala]
const DISH = [
  [300, 1500, 'fuente', 0, .95], [800, 1480, 'olla', 1.4, .9], [540, 1730, 'pollo', 6.0, .9],
  [170, 1770, 'olla', 7.1, .75], [910, 1770, 'fuente', 8.2, .8], [560, 1450, 'fuente', 9.6, .7], [800, 1380, 'pollo', 10.6, .62],
];
function dish(kind, x, y, s, t, empty = false) {
  if (kind === 'fuente') fuente(g, x, y, s, empty ? 0 : 12);
  else if (kind === 'olla') olla(g, e, x, y, s, t, { empty });
  else pollo(g, x, y, s, { bones: empty });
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
function says(t, pos) {
  for (const [a, b, who, txt] of SAY) {
    if (t < a || t >= b) continue;
    const p = pos[who]; if (!p) continue;
    e.fillStyle = '#000'; e.fillRect(p[0] - 360, p[1] - 130, 720, 260);
    bubble(g, p[0], p[1], txt, p[2], p[3], { who, pop: eo(seg(t - a, 0, .15)), fs: 56 });
  }
}
function shotImpact(txt, size = 230, col = '#12081e') {
  g.fillStyle = '#fff6ec'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 540, cy: 1100, col: '#2a0e1a', n: 120, a: 1, r0: 160 });
  g.save(); g.font = `700 ${size}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.translate(540, 1100); g.rotate(-.08); g.fillText(txt, 0, 0); g.restore();
  return { expo: 1.1 };
}
// mano de mamá desde la izquierda que deja algo en (x, y) en el instante a; draw(x, y) pinta lo que lleva
function delivery(t, a, x, y, draw, s = .62) {
  const u = threes(t);
  if (u < a - .7 || u > a + .6) return false;
  const go = eo(seg(u, a - .7, a - .1)), back = ss(seg(u, a + .05, a + .6));
  const hx = -300 + (x - 150 * s + 300) * go - 800 * back, hy = y + 10;
  if (u < a) draw(hx + 150 * s, hy - 10);
  mamaHand(g, hx, hy, s, u < a ? .35 : 0, .04);
  return u < a;
}
function table() {   // la mesa tapa el cuerpo de Paco
  g.drawImage(bgC, 0, TOP, W, H - TOP, 0, TOP, W, H - TOP); e.fillStyle = '#000'; e.fillRect(0, TOP, W, H - TOP);
}
// mesa ancha: Paco detrás, platos según el tiempo
function wide(t, z, o, opt = {}) {
  zoomed(z, 540, 1100, () => {
    g.drawImage(bgC, 0, 0); e.drawImage(bgE, 0, 0);
    paco(g, e, PX + (opt.dx || 0), PY + (opt.dy || 0), PS, o);
    table();
    const list = DISH.map((d, i) => [...d, i]).sort((a, b) => a[1] - b[1]);
    for (const [x, y, kind, a, s, i] of list) {
      if (opt.skip && opt.skip.includes(i)) continue;
      if (opt.all || threes(t) >= a) dish(kind, x, y, s, t, !!opt.empty);
      else if (!opt.all) delivery(t, a, x, y, (hx, hy) => dish(kind, hx, hy, s, t));
    }
    if (opt.extra) opt.extra();
  });
}
const landed = t => DISH.filter(d => threes(t) >= d[3]);
function counter(t) {
  const L = landed(t); if (L.length < 2) return;
  const last = L[L.length - 1][3];
  if (threes(t) - last < .9) bang('x' + L.length, 880, 1150, 100 + L.length * 8, .1, '#7dff8a');
}
const POS = { mama: [360, 650, -40, 860], paco: [740, 1620, 620, 1240] };

function shot1(t) {   // 0 – 5.5: la primera fuente de croquetas
  const ct = twos(t);
  const o = t < 1.5 ? { expr: 'smile', brow: .4, lid: .2, px: -.3, py: .8 } : t < 4.4 ? { expr: 'smile', brow: .4, lid: .2, px: -.3, py: .8, glint: seg(t, 1.3, 1.7) } : { expr: 'flat', brow: .5, browUp: 10, px: .5, py: .6 };
  wide(t, 1 + .03 * seg(t, 0, T.s2), { t: ct, ...o });
  counter(t);
  says(t, POS);
}
function shot2(t) {   // 5.5 – 11.5: no para de sacar platos
  const lt = t - T.s2, ct = twos(lt), n = landed(t).length;
  const o = n <= 3 ? { expr: 'flat', brow: .3, browUp: 8, px: -.6, py: .5 } : n <= 5 ? { expr: 'tense', brow: -.3, browUp: 12, px: -.7, py: .2, sweat: seg(ct, 2, 4) } :
    { expr: 'shock', brow: -.4, browUp: 18, px: -.5, py: .4, sweat: 1 };
  wide(t, 1.03 + .04 * ss(seg(lt, 0, 6)), { t: ct, ...o });
  counter(t);
  says(t, POS);
}
// —— plato de Paco: mamá rellena, Paco come ——
const EV = (() => {
  const ev = [], ref = (a, k) => ev.push([a, k]), eat = (a, b, st) => { for (let x = a; x < b; x += st) ev.push([x, -1]); };
  ref(11.9, 10); eat(12.9, 15.0, .24);
  ref(15.3, 10); eat(15.7, 16.95, .13);
  ref(17.1, 10); eat(17.35, 17.95, .065);
  ref(18.1, 10); eat(18.25, 18.7, .05);
  ref(18.9, 12);
  eat(22.65, 23.0, .03);
  return ev.sort((a, b) => a[0] - b[0]);
})();
const REFILLS = EV.filter(x => x[1] > 0).map(x => x[0]);
const EATS = EV.filter(x => x[1] < 0).map(x => x[0]);
function plateN(t) { let n = 0; for (const [a, k] of EV) { if (a > t) break; n = Math.max(0, n + k); } return n; }
const plato = t => REFILLS.filter(a => t >= a).length + 2;   // empieza en el plato 3 (ya iban dos)
function close(t, o, z) {
  const n = plateN(t), lastEat = EATS.filter(a => a <= t).pop() ?? -9, nextEat = EATS.find(a => a > t);
  const chew = t - lastEat < .2;
  zoomed(z, 540, 1250, () => {
    g.drawImage(bgC, 0, 0); e.drawImage(bgE, 0, 0);
    paco(g, e, PX, PY, PS, { ...o, expr: chew ? 'puff' : o.expr });
    table();
    const top = plateMountain(g, 540, 1500, .8, n);
    if (nextEat !== undefined && nextEat - t < .18) { const v = 1 - (nextEat - t) / .18; croqueta(g, 540 + Math.sin(v * 3) * 60, top + (PY + 150 - top) * v, .5, v * 4, 7); }
    const r = REFILLS.find(a => threes(t) > a - .7 && threes(t) < a + .6);
    if (r !== undefined) delivery(t, r, 520, 1440, (hx, hy) => fuente(g, hx, hy, .6, 12), .5);
  });
  const r2 = REFILLS.filter(a => t >= a).pop();
  if (r2 !== undefined && t - r2 < .8) bang('PLATO ' + plato(t), 800, 1180, 96, .1, '#7dff8a');
}
function shot3(t) {   // 11.5 – 17.5
  const lt = t - T.s3, ct = twos(lt);
  const o = lt < .4 ? { expr: 'shock', brow: -.3, browUp: 16, py: .8 } : t < 14.4 ? { expr: 'smile', brow: .3, lid: .2, py: .8 } : { expr: 'tense', brow: -.2, browUp: 8, py: .7, sweat: seg(ct, 3, 5) };
  close(t, { t: ct, ...o }, 1.5 + .05 * seg(lt, 0, 6));
  says(t, { mama: [330, 1820, -40, 1500] });
}
function shot4(t) {   // 17.5 – 23
  const lt = t - T.s4, ct = twos(lt);
  const o = t < 19.0 ? { expr: 'tense', brow: -.4, browUp: 12, py: .8, sweat: 1, colour: FULL } :
    t < 21.0 ? { expr: 'puff', brow: .6, lid: .45, py: .6, sweat: seg(ct, 1.5, 3), colour: FULL } :
    t < 22.6 ? { expr: 'flat', brow: .9, browUp: -4, lid: .25, px: -.8, py: .3, colour: FULL } : { expr: 'tense', brow: -.6, browUp: 14, py: .8, sweat: 1, colour: FULL };
  close(t, { t: ct, ...o }, 1.55 + .1 * ss(seg(lt, 0, 5.5)));
  says(t, { mama: [330, 1820, -40, 1500], paco: [760, 1840, 640, 1450] });
}
function shot5(t) {   // 23.5 – 27.5: mesa vacía, Paco reventado
  const lt = t - T.s5, ct = twos(lt);
  const o = lt < 1 ? { expr: 'puff', brow: .3, lid: .5, colour: FULL } : { expr: 'smile', brow: .6, lid: .5, py: .3, colour: FULL, glint: seg(lt, 1.2, 1.6), blink: lt > 3.2 && lt < 3.32 };
  wide(t, 1.04, { t: ct, ...o }, { all: true, empty: true, dy: 40 });
  says(t, POS);
}
function shot6(t) {   // 28 – 31.6: el segundo plato (un pavo enorme)
  const lt = t - T.s6, ct = twos(lt);
  const o = lt < .5 ? { expr: 'smile', brow: .4, lid: .4, px: -.6, colour: FULL } : { expr: 'shock', brow: -.3, browUp: 20, px: -.7, py: .5, colour: DRAINED, sweat: seg(ct, .6, 2) };
  const sh = lt > .5 && lt < 1.4 ? Math.sin(t * 70) * 10 : 0;
  wide(t, 1.04 + .08 * eo(seg(lt, .5, .8)), { t: ct, ...o }, { all: true, empty: true, dx: sh, dy: 40, extra: () => {
    const a = 28.7;
    if (threes(t) >= a) pollo(g, 540, 1560, 1.55); else delivery(t, a, 540, 1560, (hx, hy) => pollo(g, hx, hy, 1.55), .8);
  } });
  says(t, POS);
}
// —— tuppers de sobras, apilados delante de Paco ——
const TUPS = [32.0, 32.7, 33.4, 34.1, 34.8, 35.4];
function shot7(t) {   // 31.6 – 38
  const lt = t - T.s7, ct = twos(lt);
  const o = t < 36.0 ? { expr: 'flat', brow: .5, browUp: 4, lid: .5, px: .6, py: .4, colour: DRAINED, blink: t > 33.9 && t < 34.02 } :
    { expr: 'tense', brow: -.4, browUp: 14, px: -.6, py: .6, colour: DRAINED, sweat: seg(t, 36.2, 37.5) };
  wide(t, 1.02 + .02 * seg(lt, 0, 6.4), { t: ct, ...o }, { all: true, empty: true, skip: [0], dy: 40, extra: () => {
    const n = TUPS.filter(a => threes(t) >= a).length;
    pollo(g, 540, 1620, 1.3, { bones: true });
    for (let i = 0; i < n; i++) tupper(g, 900 + ((i * 7) % 3 - 1) * 8, 1460 - i * 86, .85, ((i * 5) % 3 - 1) * .04, i);
    const nx = TUPS.find(a => threes(t) < a + .6 && threes(t) > a - .7);
    if (nx !== undefined) { const k = TUPS.indexOf(nx); delivery(t, nx, 900, 1460 - k * 86, (hx, hy) => tupper(g, hx, hy, .85, 0, k)); }
    if (threes(t) >= 36.4) fuente(g, 300, 1500, .95, 12); else delivery(t, 36.4, 300, 1500, (hx, hy) => fuente(g, hx, hy, .95, 12));
  } });
  says(t, POS);
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.s2) shot1(t);
  else if (t < T.s3) shot2(t);
  else if (t < T.s4) shot3(t);
  else if (t < T.nam) shot4(t);
  else if (t < T.s5) over = shotImpact('¡ÑAM!') || {};
  else if (t < T.ding) shot5(t);
  else if (t < T.s6) over = shotImpact('¡DING!') || {};
  else if (t < T.s7) shot6(t);
  else shot7(t);
  advBadge(g, e, 23, t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
