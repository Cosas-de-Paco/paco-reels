// Reel 40 «El tupper de la abuela» (Adviento día 20), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, vgrad, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines } from './fx.js';
import { cl, seg, ss, eo, twos, threes, C, paco, granHand, advBadge, caption } from './paco80.js';
import { bubble, kitchenPlate } from './props34.js';
import { hallPlate, tupA, tower, holdHands, cupboard, heap, STEP } from './props40.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { s2: 5.5, s3: 12, door: 18, espera: 21.6, frase: 22.0, cocina: 24.8, clonc: 29.6, buried: 29.6 + 2 / 24 };
const HALL = hallPlate(), KIT = kitchenPlate(1450);
const CAPS = [
  [0, T.s2, '20 de diciembre:\nme despido de la *abuela*'],
  [T.s2, T.s3, 'la abuela\n*no para*'],
  [T.s3, T.door, 'esto ya es\nuna *torre*'],
  [T.door, T.espera, 'por fin,\nla *puerta*'],
  [T.espera, T.cocina, 'la frase\n*temida*'],
  [T.cocina, T.clonc, 'en casa,\nel *armario*'],
  [T.clonc, DUR, '*43* tuppers\nsin devolver'],
];
const SAY = [
  [1.9, 3.6, 'abuela', '¡Llévate\nlas lentejas!'],
  [3.7, 5.4, 'paco', 'Abuela, que\nya como bien'],
  [8.9, 11.6, 'abuela', '¡Que estás\nen los huesos!'],
  [12.6, 14.3, 'abuela', '¡Y el cocido\npara el martes!'],
  [16.9, 17.9, 'paco', 'No veo\nnada…'],
  [22.1, 24.7, 'abuela', '¡Y me devuelves\nlos tuppers!'],
  [34.6, 37.6, 'abuela', '¡Que te dejabas\nlas croquetas!'],
];
const DRAINED = { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' };
const PX = 540, PY = 900, PS = .85, BASE = 1300;
const ADD = [1.3, 6.0, 7.1, 8.2, 12.4, 14.4, 16.4];   // la abuela suelta un tupper en cada instante
const count = t => 1 + ADD.filter(a => t >= a).length;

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
    const p = pos[who];
    e.fillStyle = '#000'; e.fillRect(p[0] - 360, p[1] - 130, 720, 260);
    bubble(g, p[0], p[1], txt, p[2], p[3], { who: who === 'abuela' ? 'mama' : 'paco', label: who === 'abuela' ? 'ABUELA' : undefined, pop: eo(seg(t - a, 0, .15)), fs: 56 });
  }
}
function shotImpact(txt, size = 230, col = '#12081e') {
  g.fillStyle = '#f8f4ff'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 540, cy: 1100, col: '#1a0e2a', n: 120, a: 1, r0: 160 });
  g.save(); g.font = `700 ${size}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.translate(540, 1100); g.rotate(-.08); g.fillText(txt, 0, 0); g.restore();
  return { expo: 1.1 };
}
// mano de la abuela que trae un tupper a (x, y) y se va: a = instante en que lo suelta
function granDelivery(t, a, x, y, k) {
  const u = threes(t);
  if (u < a - .7 || u > a + .6) return;
  const go = eo(seg(u, a - .7, a - .1)), back = ss(seg(u, a + .05, a + .6));
  const hx = -300 + (x - 140 + 300) * go - 700 * back, hy = y - 30;
  if (u < a) tupA(g, hx + 150 * .62, hy + 10 * .62 + 30, 1, -.05, k);
  granHand(g, hx, hy, .62, u < a ? .35 : 0, .05);
}
// recibidor: Paco con la torre. ox = la torre se aparta a un lado; lean = se inclina
function hallScene(t, z, cz, po, ox = 0, lean = 0, extra) {
  const n = count(threes(t));
  zoomed(z, 540, cz, () => {
    g.drawImage(HALL.bgC, 0, 0); e.drawImage(HALL.bgE, 0, 0);
    paco(g, e, PX, PY, PS, po);
    const top = tower(g, PX + ox, BASE, n, 1, lean);
    holdHands(g, PX + ox, BASE + 40, 1);
    // la siguiente entrega
    const nx = ADD.find(a => threes(t) < a + .6 && threes(t) > a - .7);
    if (nx !== undefined) { const k = ADD.indexOf(nx) + 1; granDelivery(t, nx, PX + ox + lean, BASE - k * STEP, k); }
    if (extra) extra(n, top);
  });
}
function counter(t, n) {
  const last = [0, ...ADD].filter(a => threes(t) >= a).pop();
  if (n > 1 && threes(t) - last < 1) bang('x' + n, 860, 1150, 90 + n * 5, .1, '#7dff8a');
}

function shot1(t) {   // 0 – 5.5: la abuela le da el primer tupper extra
  const ct = twos(t);
  const o = t < 1.4 ? { expr: 'smile', brow: .4, lid: .2, px: -.4 } : t < 3.7 ? { expr: 'flat', brow: .5, browUp: 8, px: -.6, py: .3 } : { expr: 'smile', brow: .2, lid: .3, px: -.5, sweat: seg(ct, 4.2, 5.4) };
  hallScene(t, 1 + .03 * seg(t, 0, T.s2), 1100, { t: ct, ...o }, 0, Math.sin(t * 3) * 6, (n) => counter(t, n));
  says(t, { abuela: [330, 1590, -60, 1250], paco: [740, 1590, 620, 1240] });
}
function shot2(t) {   // 5.5 – 12: tuppers 3, 4, 5
  const lt = t - T.s2, ct = twos(lt), n = count(threes(t));
  const o = n <= 3 ? { expr: 'flat', brow: .3, browUp: 6, px: -.6, py: -.2 } : n <= 4 ? { expr: 'tense', brow: -.3, browUp: 10, px: -.7, py: -.4, sweat: seg(ct, 2, 4) } :
    { expr: 'tense', brow: -.5, browUp: 16, py: -.8, sweat: seg(ct, 3, 5) };
  hallScene(t, 1.03 + .03 * ss(seg(lt, 0, 6.5)), 1100, { t: ct, ...o }, 0, Math.sin(t * 3.4) * (6 + n * 4), (n) => counter(t, n));
  says(t, { abuela: [330, 1590, -60, 1250] });
}
function shot3(t) {   // 12 – 18: la torre le tapa la cara y se tambalea
  const lt = t - T.s3, ct = twos(lt), n = count(threes(t));
  const sway = Math.sin(t * 2.6) * (20 + 6 * n) + (t > 16.6 ? Math.sin(t * 7) * 30 : 0);
  hallScene(t, 1.0 + .02 * seg(lt, 0, 6), 1000, { t: ct, expr: 'shock', brow: -.3, browUp: 18, py: -.9, sweat: 1 }, 0, sway, (n) => counter(t, n));
  if (t > 16.4) for (let k = 0; k < 2; k++) line(g, [[PX - 230 - k * 30 + sway * .4, 640 + k * 40], [PX - 260 - k * 30 + sway * .4, 700 + k * 40]], '#fff3b0', 6);
  says(t, { abuela: [330, 1590, -60, 1250], paco: [760, 1590, 640, 1250] });
}
function shot4(t) {   // 18 – 21.6: aparta la torre y ve la puerta
  const lt = t - T.door, ct = twos(lt), ox = 300 * eo(seg(threes(lt), .2, 1));
  const o = lt < 1.2 ? { expr: 'flat', brow: .2, px: .6 } : { expr: 'smile', brow: .5, browUp: 8, lid: .2, px: .7, glint: seg(lt, 1.3, 1.8) };
  hallScene(t, 1.04, 1100, { t: ct, ...o }, ox, Math.sin(t * 3) * 25);
}
function shot5(t) {   // 22 – 24.8: «¡Y me devuelves los tuppers!»
  const lt = t - T.frase, ct = twos(lt);
  hallScene(t, 1.04 + .08 * eo(seg(lt, 0, .3)), 1000, { t: ct, expr: 'shock', brow: -.3, browUp: 20, px: -.8, colour: lt > .4 ? DRAINED : undefined }, 300, Math.sin(t * 9) * 40);
  says(t, { abuela: [330, 1590, -60, 1250] });
}
// cocina de Paco
const CB = [560, 640, 1010, 1200];
const FALL = (() => { const R = rng(5), a = []; for (let i = 0; i < 18; i++) a.push([CB[0] + 40 + R() * 380, CB[1] + 60 + R() * 480, R() * 700 - 100, 1300 + R() * 500, (R() - .5) * 10, 29.0 + R() * .55, i]); return a; })();
function shot6(t) {   // 24.8 – 29.6: abre el armario: todos los tuppers de la abuela
  const lt = t - T.cocina, ct = twos(lt), u = threes(lt);
  const open = eo(seg(u, .7, 1.2)), bulge = t > 27.6 ? Math.abs(Math.sin(t * 14)) * seg(t, 27.6, 28.8) : 0;
  const o = lt < .8 ? { expr: 'flat', brow: .2, px: .8, py: -.5 } : lt < 2.6 ? { expr: 'shock', brow: -.2, browUp: 18, px: .8, py: -.6 } : { expr: 'tense', brow: -.5, browUp: 10, px: .9, py: -.7, sweat: seg(ct, 2.6, 4.4) };
  zoomed(1 + .04 * seg(lt, 0, 4.8), 540, 1000, () => {
    g.drawImage(KIT.bgC, 0, 0); e.drawImage(KIT.bgE, 0, 0);
    paco(g, e, 300, 1080, .8, { t: ct, ...o });
    cupboard(g, e, CB[0], CB[1], CB[2], CB[3], open, t < 29 ? 24 : 12, bulge);
    // la encimera tapa el cuerpo
    g.drawImage(KIT.bgC, 0, 1450, W, H - 1450, 0, 1450, W, H - 1450);
    for (const [x0, y0, x1, y1, r, a, i] of FALL) if (t >= a) { const v = seg(t, a, a + .5); tupA(g, x0 + (x1 - x0) * v, y0 + (y1 - y0) * v * v - 120 * Math.sin(v * Math.PI), 1, r * v, i, i % 2 === 0); }
    if (lt > .8 && lt < 2) bang('¡ÑIIIC!', 790, 560, 80, .1, '#fff3b0');
    if (t > 29) bang('¡AY!', 260, 760, 100, -.12);
  });
}
function shot7(t) {   // 29.7 – 38: enterrado en tuppers; la abuela trae uno más
  const lt = t - T.buried, ct = twos(lt);
  const head = t > 35.3;
  const o = lt < 1.2 ? { expr: 'shock', brow: -.3, browUp: 16 } : lt < 4.6 ? { expr: 'flat', brow: .5, lid: .45, blink: lt > 3 && lt < 3.12 } :
    !head ? { expr: 'flat', brow: .3, browUp: 6, px: -.8, py: -.6 } : { expr: 'flat', brow: .6, browUp: 2, lid: .5, px: 0, blink: t > 36.9 && t < 37.02 };
  zoomed(1.02 + .03 * seg(lt, 0, 8), 540, 1100, () => {
    g.drawImage(KIT.bgC, 0, 0); e.drawImage(KIT.bgE, 0, 0);
    cupboard(g, e, CB[0], CB[1], CB[2], CB[3], 1, 0, 0);
    paco(g, e, 540, 1060, 1, { t: ct, ...o });
    heap(g, 1250, 0, 7, eo(seg(lt, 0, .5)));
    e.fillStyle = '#000'; e.fillRect(0, 1300, W, H);
    // la abuela le pone el último tupper en la cabeza
    if (head) tupA(g, 545, 780, 1, -.06, 9);
    granDelivery(t, 35.3, 540, 780, 9);
  });
  says(t, { abuela: [400, 1580, -60, 1300] });
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.s2) shot1(t);
  else if (t < T.s3) shot2(t);
  else if (t < T.door) shot3(t);
  else if (t < T.espera) shot4(t);
  else if (t < T.frase) over = shotImpact('¡ESPERA!', 190) || {};
  else if (t < T.cocina) shot5(t);
  else if (t < T.clonc) shot6(t);
  else if (t < T.buried) over = shotImpact('¡CLONC!') || {};
  else shot7(t);
  advBadge(g, e, 20, t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
