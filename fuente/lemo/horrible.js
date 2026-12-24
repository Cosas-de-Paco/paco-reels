// Reel 45 «El regalo horrible» (26 dic 2026), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines } from './fx.js';
import { seg, ss, eo, twos, threes, C, salonPlate, paco, pacoHand, plate, caption } from './paco80.js';
import { bubble } from './props34.js';
import { box } from './props33.js';
import { mamaHand } from './props38.js';
import { cunHand } from './props44.js';
import { portrait, lookAt, scraps } from './props45.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { imp: 5.0, s2: 5.5, s3: 11.0, s4: 17.0, s5: 23.0, s6: 29.0 };
const { bgC, bgE } = salonPlate();
const TOP = 1330;
const CAPS = [
  [0, T.imp, 'Abres el regalo\ndel *cuñado*'],
  [T.imp, 8.0, 'es un *cuadro*…'],
  [8.0, T.s3, '…de *él*'],
  [T.s3, T.s4, 'toca poner cara\nde *ilusión*'],
  [T.s4, T.s5, 'demasiado\n*convincente*'],
  [T.s5, T.s6, 'mamá los\n*cuelga*'],
  [T.s6, 33.5, 'y ahora te\n*vigilan*'],
  [33.5, DUR, 'para\n*siempre*'],
];
const SAY = [
  [0.15, 2.6, 'cun', '¡Ábrelo,\nábrelo!'],
  [8.6, 10.9, 'cun', '¡Al óleo!\nLo he pintado yo'],
  [13.7, 16.8, 'paco', '¡Me… ENCANTA!'],
  [17.3, 19.9, 'cun', '¡Lo sabía!'],
  [20.0, 22.9, 'cun', '¡Por eso te\nhice cuatro!'],
  [23.4, 26.0, 'mama', '¡Qué bonitos!\nAl salón'],
  [26.2, 28.9, 'mama', 'Uno en cada\npared, hijo'],
];
const DRAINED = { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' };
const PS = .98;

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
    e.fillStyle = '#000'; e.fillRect(p[0] - 380, p[1] - 130, 760, 260);
    bubble(g, p[0], p[1], txt, p[2], p[3], { who, label: who === 'cun' ? 'EL CUÑADO' : undefined, pop: eo(seg(t - a, 0, .15)), fs: 56 });
  }
}
function table() {
  g.drawImage(bgC, 0, TOP, W, H - TOP, 0, TOP, W, H - TOP); e.fillStyle = '#000'; e.fillRect(0, TOP, W, H - TOP);
}
// Paco detrás de la mesa; under() pinta antes que la mesa (pared), extra() encima de la mesa
function scene(z, cx, cy, px, py, s, o, extra, under) {
  zoomed(z, cx, cy, () => {
    g.drawImage(bgC, 0, 0); e.drawImage(bgE, 0, 0);
    if (under) under();
    paco(g, e, px, py, s, o);
    table();
    if (extra) extra();
  });
}
// mano de Paco (desde su cuerpo, a la izquierda) agarrando el borde izquierdo del cuadro
function gripHand(x, y, s, rot = .35) {
  g.save(); g.translate(x, y); g.scale(-1, 1); pacoHand(g, 0, 0, s, .1, rot); g.restore();
}

function shot1(t) {   // 0 – 5: el cuñado le pasa el regalo, Paco lo destroza
  const ct = twos(t), u = threes(t);
  const o = t < 1.4 ? { expr: 'smile', brow: .3, lid: .1, px: -.3, py: .8, glint: seg(t, .2, .6) } :
    t < 3.4 ? { expr: 'smile', brow: -.2, browUp: 8, px: .2, py: .9 } :
    { expr: 'flat', brow: .2, browUp: 4, px: 0, py: 1, blink: t > 4.4 && t < 4.52 };
  scene(1 + .04 * seg(t, 0, T.imp), 540, 1150, 540, 1010, PS, { t: ct, ...o }, () => {
    plate(g, 540, 1590, .95);
    const push = eo(seg(u, 0, .9)), out = ss(seg(u, 1.1, 1.6));
    const bx = 540 - 140 * (1 - push);
    const gap = 360 * ss(seg(u, 1.6, 3.2));
    if (u < 3.3) box(g, e, bx, 1520, 1.0, { wrap: u < 3.3, bow: u < 1.6 ? 1 : 0, gap: gap > 4 ? Math.min(358, gap) : 0, tapes: 3 });
    else box(g, e, 540, 1520, 1.0, { open: 1, cat: (g) => { cel(g, [[-90, -180, 1], [180, -180, 1], [170, -250, 1], [-80, -250, 1]], { ...C.gold, so: [-6, -6], ho: [3, 3], lw: 4 }); } });
    if (u < 1.6) cunHand(g, bx - 330 - 500 * out, 1560, .8, .3, -.05);
    // Paco rompe el papel a tirones
    if (u > 1.3 && u < 3.6) { const k = Math.floor((u - 1.3) / .4) % 2; pacoHand(g, 760 + 120 * k, 1460 - 30 * k, .75, k ? .2 : .9, -.1 + .2 * k); }
    for (const [t0, sd] of [[1.6, 1], [2.1, 2], [2.6, 3], [3.1, 4]]) scraps(g, t, t0, 620, 1440, 9, sd);
  });
  if (t > 1.6 && t < 2.1) bang('¡RAAAS!', 800, 1180, 110, -.12, '#7dff8a');
  if (t > 2.6 && t < 3.1) bang('¡RAAAS!', 300, 1200, 110, .1, '#7dff8a');
  says(t, { cun: [360, 660, -40, 1000] });
}
function shotImpact(t) {   // 5 – 5.5: revelación
  g.fillStyle = '#fff6ec'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 540, cy: 1100, col: '#2a0e1a', n: 120, a: 1, r0: 260 });
  portrait(g, e, 540, 1100, 1.75 + .1 * seg(t, T.imp, T.s2), { rot: -.04, px: 0, py: .2 });
  return { expo: 1.1 };
}
const P2 = [770, 1250, .95];
function shot2(t) {   // 5.5 – 11: Paco sostiene el cuadro; el cuñado lo ha pintado él
  const lt = t - T.s2, ct = twos(lt);
  const o = t < 8.0 ? { expr: 'shock', brow: -.3, browUp: 18, px: .8, py: .4 } :
    { expr: 'flat', brow: .6, browUp: 2, lid: .3 + .15 * (Math.floor(t * 6) % 2) * seg(t, 9.5, 9.6), px: .7, py: .4, colour: DRAINED, sweat: seg(t, 9, 10.5) };
  scene(1.02 + .06 * seg(lt, 0, 5.5), 560, 1150, 330, 1010, PS, { t: ct, ...o }, () => {
    portrait(g, e, P2[0], P2[1], P2[2], lookAt(P2[0], P2[1], 330, 1000));
    gripHand(P2[0] - 175, 1270, .55, .3);
  });
  if (t > 5.6 && t < 6.2) bang('¡!', 520, 760, 140, .1, '#ff6a6a');
  says(t, { cun: [330, 630, -40, 980] });
}
function shot3(t) {   // 11 – 17: forzar la sonrisa (primer plano)
  const lt = t - T.s3, ct = twos(lt);
  const tw = Math.floor(t * 5) % 2;   // tic del ojo
  const o = t < 12.4 ? { expr: 'flat', brow: .6, lid: .3, px: .5, py: .3, colour: DRAINED } :
    t < 13.6 ? { expr: 'tense', brow: -.1, browUp: 6, lid: .1, px: .3, py: .2, sweat: seg(t, 12.4, 13.6) } :
    { expr: 'smile', brow: -.4, browUp: 16, lid: tw ? .35 : 0, px: .1, py: 0, glint: seg(t, 13.6, 14), sweat: 1 };
  scene(1.75 + .1 * ss(seg(lt, 0, 6)), 540, 980, 540, 1010, PS, { t: ct, ...o }, () => {
  });
  if (t > 12.4 && t < 13.6 && Math.floor(t * 8) % 2) bang('ÑIIIC', 250, 1400, 80, -.15, '#ffffff');
  says(t, { paco: [540, 1560, 540, 1380] });
}
const PILE = [[870, 1470, .55, 0], [210, 1470, .55, 20.3], [540, 1700, .5, 20.9], [380, 1590, .42, 21.5]];
function shot4(t) {   // 17 – 23: el cuñado trae más cuadros
  const lt = t - T.s4, ct = twos(lt);
  const o = t < 20.3 ? { expr: 'smile', brow: -.3, browUp: 12, px: -.6, py: .3, sweat: 1, glint: seg(t, 17, 17.4) } :
    { expr: 'tense', brow: -.5, browUp: 18, px: -.3, py: .6, colour: DRAINED, sweat: 1 };
  scene(1.02, 540, 1150, 540, 1010, PS, { t: ct, ...o }, () => {
    for (const [x, y, s, a] of PILE) { if (t < a) continue; const pop = a ? eo(seg(t, a, a + .15)) : 1; portrait(g, e, x, y, s * pop, { ...lookAt(x, y, 540, 1000), rot: (x - 540) / 3000 }); }
    if (t < 17.8) cunHand(g, -260 + 200 * eo(seg(t, 17, 17.4)), 1300, .8, .1, -.4);
  });
  for (const [x, y, , a] of PILE) if (a && t > a && t < a + .35) bang('¡PLOF!', x, y - 180, 70, .1, '#ffd23f');
  says(t, { cun: [360, 640, -40, 980] });
}
// cuadros colgados en el salón: [x, y, s, aparece]
const WALL = [[460, 720, .5, 0], [850, 640, .48, 24.6], [880, 1060, .36, 25.6], [150, 1060, .42, 27.4]];
function hangAll(t, tx, ty, o = {}) {
  for (const [x, y, s, a] of WALL) {
    if (t < a) continue;
    const pop = a ? eo(seg(t, a, a + .15)) : 1;
    const lk = o.look ? lookAt(x, y, tx, ty) : { px: 0, py: .1 };
    portrait(g, e, x, y, s * pop, { ...lk, rot: Math.sin(x) * .04, blink: o.blink, wink: o.wink && x === 460 });
  }
}
function shot5(t) {   // 23 – 29: mamá los cuelga por todo el salón
  const lt = t - T.s5, ct = twos(lt), u = threes(t);
  const o = { expr: 'flat', brow: .7, lid: .4, px: Math.sin(u * 1.3) * .8, py: -.4, colour: DRAINED };
  scene(1, 540, 1100, 540, 1090, .8, { t: ct, ...o }, () => {
    plate(g, 540, 1590, .95);
    const go = eo(seg(u, 26.8, 27.3)), back = ss(seg(u, 27.6, 28.2));
    if (u > 26.8 && u < 28.2) mamaHand(g, -250 + 330 * go - 400 * back, 1150, .6, .5, -.3);
  }, () => hangAll(t, 540, 1090, { look: true }));
  says(t, { mama: [330, 900, -40, 1000] });
}
function shot6(t) {   // 29 – 38: los ojos de los cuadros le siguen; Paco se esconde
  const lt = t - T.s6, ct = twos(lt), u = threes(t);
  const xP = 540 + 220 * ss(seg(u, 31.6, 32.4)) - 440 * ss(seg(u, 33.2, 34.0)) + 220 * ss(seg(u, 34.8, 35.3));
  const fall = eo(seg(u, 35.8, 36.3));
  const looking = t > 30.6;
  const o = t < 30.6 ? { expr: 'flat', brow: .3, lid: .2, px: -.6, py: -.8, colour: DRAINED } :
    t < 35.8 ? { expr: 'shock', brow: -.3, browUp: 18, px: xP > 600 ? -.8 : .8, py: -.6, colour: DRAINED, sweat: seg(t, 31, 33) } :
    { expr: 'tense', brow: -.6, browUp: 10, px: 0, py: -1, colour: DRAINED };
  const ty = 1090 + 330 * fall;
  // insertos: primer plano del cuadro al girar los ojos (30.6) y guiño final (36.8)
  const ins = (t > 30.6 && t < 31.5) ? 2.7 : t > 36.8 ? 2.7 + .15 * seg(t, 36.8, 38) : 1;
  scene(ins, ins > 1 ? 413 : 540, ins > 1 ? 555 : 1100, xP, ty, .8, { t: ct, ...o }, () => { plate(g, 540, 1590, .95); },
    () => hangAll(t, xP, ty, { look: looking, wink: t > 37.2 && t < 37.9 }));
  for (const a of [30.6, 31.6, 33.2, 34.8]) if (t > a && t < a + .3) bang('TIC', ins > 1 ? 800 : 540, ins > 1 ? 1450 : 830, 90, -.08, '#ffffff');
  if (ins > 1) { if (t > 37.2 && t < 37.6) bang('¡CLIN!', 800, 1450, 100, -.1, '#ffd23f'); return; }
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.imp) shot1(t);
  else if (t < T.s2) over = shotImpact(t) || {};
  else if (t < T.s3) shot2(t);
  else if (t < T.s4) shot3(t);
  else if (t < T.s5) shot4(t);
  else if (t < T.s6) shot5(t);
  else shot6(t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
