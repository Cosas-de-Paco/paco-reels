// Reel 42 «El Gordo» (Adviento día 22), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, mix, rgba, rng, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines } from './fx.js';
import { seg, ss, eo, twos, threes, salonPlate, paco, pacoHand, advBadge, caption, bokeh } from './paco80.js';
import { bubble, phoneEar } from './props34.js';
import { decimo } from './props41.js';
import { tele, decimoXL, confetti } from './props42.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38, NUM = '72418';
const DATEX = (() => { g.font = '700 44px Fredoka'; const d = 'Sorteo del 22 de diciembre de 2025'; return 90 + g.measureText(d).width / 2 - g.measureText('2025').width / 2; })();
const T = { check: 5, falta: 10.4, imp: 13.3, imp2: 13.3 + 2 / 24, party: 15, call: 18.2, fecha: 24, imp3: 27, imp4: 27 + 2 / 24, jefe: 30.4, loop: 36.7 };
const CALLS = [[5.9, '¡El siete!'], [7.3, '¡El dos!'], [8.7, '¡El cuatro!'], [10.1, '¡El uno!'], [11.6, 'Y el último…'], [T.imp2, '¡El ocho!']];
const HITS = [6.3, 7.7, 9.1, 10.5, T.imp2];
const { bgC, bgE } = salonPlate();
const CAPS = [
  [0, T.check, '22 de diciembre:\nsale el *Gordo*'],
  [T.check, T.falta, 'número a\n*número*'],
  [T.falta, T.imp, 'falta el\n*último*'],
  [T.imp2, T.call, '¡le ha tocado\nel *Gordo*!'],
  [T.call, T.fecha, 'llama al\n*jefe*'],
  [T.fecha, T.imp3, 'pero mira\nla *fecha*'],
  [T.imp4, T.jefe, 'el décimo es\ndel año *pasado*'],
  [T.jefe, DUR, 'y ahora llama\nel *jefe*'],
];
const SAY = [
  [.5, 2.6, 'tele', '¡Ha salido\nel Gordo!'],
  [2.8, 4.9, 'paco', 'A ver,\na ver…'],
  [18.5, 20.9, 'paco', '¿Jefe? ¡Que\nme jubilo!'],
  [21.1, 23.9, 'paco', '¡Y su corbata\nes horrible!'],
  [30.8, 33.6, 'jefe', 'Paco… mañana\na mi despacho.'],
  [34.0, 36.6, 'paco', '…era broma,\njefe.'],
];
const DRAINED = { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' };

function bang(txt, x, y, size, rot = 0, col = '#ffd23f') {
  g.save(); g.font = `700 ${size}px Fredoka`; g.fillStyle = col; g.strokeStyle = '#2a0a2a'; g.lineWidth = size / 14; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.translate(x, y); g.rotate(rot); g.strokeText(txt, 0, 0); g.fillText(txt, 0, 0); g.restore();
}
function zoomed(z, cx, cy, fn) {
  const k = LWK.k; LWK.k = 1 / Math.sqrt(z);
  for (const x of [g, e]) { x.save(); x.translate(cx, cy); x.scale(z, z); x.translate(-cx, -cy); }
  fn(); g.restore(); e.restore(); LWK.k = k;
}
function zoomTo(z, px, py, sy, fn) {   // lleva el punto (px, py) a (540, sy) con zoom z
  const k = LWK.k; LWK.k = 1 / Math.sqrt(z);
  for (const x of [g, e]) { x.save(); x.translate(540, sy); x.scale(z, z); x.translate(-px, -py); }
  fn(); g.restore(); e.restore(); LWK.k = k;
}
function says(t, pos) {
  for (const [a, b, who, txt] of SAY) {
    if (t < a || t >= b || !pos[who]) continue;
    const p = pos[who];
    g.save(); g.font = '700 56px Fredoka'; const ls = txt.split('\n'), bw = Math.max(...ls.map(l => g.measureText(l).width)) + 90, bh = ls.length * 68 + 70; g.restore();
    e.save(); e.setTransform(1, 0, 0, 1, 0, 0); e.fillStyle = '#000'; e.fillRect(p[0] - bw / 2, p[1] - bh / 2, bw, bh); e.restore();   // sin brillo detrás del bocadillo
    bubble(g, p[0], p[1], txt, p[2], p[3], { who: 'paco', label: undefined, pop: eo(seg(t - a, 0, .15)), fs: 56 });
  }
}
function shotImpact(txt, size = 220, col = '#12081e') {
  g.fillStyle = '#f8f4ff'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 540, cy: 1150, col: '#1a0e2a', n: 120, a: 1, r0: 160 });
  g.save(); g.font = `700 ${size}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.translate(540, 1150); g.rotate(-.08); g.fillText(txt, 0, 0); g.restore();
  return { expo: 1.1 };
}
// salón: Paco detrás de la mesa, la tele a la izquierda sobre la mesa; front() dibuja lo que va delante
function salon(z, o, teleO, front) {
  zoomed(z, 560, 1150, () => {
    g.drawImage(bgC, 0, 0); e.drawImage(bgE, 0, 0);
    paco(g, e, 640, 1020, .95, o);
    if (front) front();
    tele(g, e, 230, 1560, .72, teleO);
  });
}
function heldDecimo(t, rot = -.08) {
  decimo(g, e, 620, 1450 + Math.sin(t * 9) * 3, .95, rot, { num: NUM, glow: .4 });
  pacoHand(g, 900, 1470, .8, .3, 0);
}

function shotTele(t) {   // 0 – 5: «¡Ha salido el Gordo!»
  const ct = twos(t);
  const o = t < 2.8 ? { expr: 'tense', brow: -.2, browUp: 8, px: -.9, py: .5, blink: t > 1.9 && t < 2 } : { expr: 'flat', brow: .2, browUp: 6, px: .3, py: .9, lid: .2 };
  salon(1 + .03 * seg(t, 0, 5), { t: ct, ...o }, { t, flash: .5 + .5 * Math.sin(t * 8) }, () => heldDecimo(t));
  says(t, { tele: [330, 820, 230, 1340], paco: [640, 660, 640, 800] });
}
function hitsAt(t) { return HITS.filter(h => t >= h).length; }
function shotCheck(t) {   // 5 – 15: cifra a cifra
  if (t >= T.imp && t < T.imp2) return shotImpact('¡OCHO!', 220);
  const lt = t - T.check, ct = twos(lt), u = threes(t), hit = hitsAt(t);
  const drum = seg(t, T.falta, T.imp);
  let o;
  if (t < 6.3) o = { expr: 'flat', brow: .1, browUp: 4, px: 0, py: .9, lid: .2 };
  else if (t < T.falta) o = { expr: 'smile', brow: .3, browUp: 6 + hit * 3, px: 0, py: .9, glint: seg(u, HITS[hit - 1], HITS[hit - 1] + .3) };
  else if (t < T.imp) o = { expr: 'tense', brow: -.3, browUp: 12, px: .4 * Math.sin(u * 20), py: .9, sweat: seg(ct, 5.4, 8.2) };
  else if (t < 14.1) o = { expr: 'shock', brow: -.4, browUp: 20, px: 0, py: .2 };
  else o = { expr: 'smile', brow: .5, browUp: 14, px: 0, py: 0, glint: 1 };
  const shake = t > T.falta && t < T.imp ? Math.sin(t * 70) * 5 * drum : 0;
  zoomed(1 + .18 * ss(drum) - (t > T.imp ? .1 : 0), 700, 1460, () => {
    bokeh(g, e, 22, lt * 25);
    g.fillStyle = `rgba(20,10,40,${.25 + .3 * drum})`; g.fillRect(0, 0, W, H);
    paco(g, e, 540 + shake, 1010, .82, { t: ct, ...o });
    const call = CALLS.filter(c => t >= c[0]).length;
    decimoXL(g, e, 540 + shake * .6, 1520, 1, -.03, { num: NUM, hit, last: hit < 5 && call > hit ? .5 + .5 * Math.sin(t * 16) : 0 });
  });
  // la tele canta (bocadillo desde fuera de plano, izquierda)
  const c = [...CALLS].reverse().find(k => t >= k[0]);
  if (c && t < 14.6) bubble(g, 270, 690, c[1], -40, 760, { who: 'paco', pop: eo(seg(t - c[0], 0, .15)), fs: 52 });
  HITS.forEach((h, i) => { if (t > h && t < h + .6 && i < 4) bang('¡SÍ!', 880, 1150 - i * 20, 80, .12, '#bfffc8'); });
  if (t > T.imp2) { speedLines(g, Math.floor(t * 12), { type: 'radial', cx: 540, cy: 1100, col: '#fff3b0', n: 70, a: .5, r0: 480 }); bang('¡LOS CINCO!', 540, 1868, 88, -.05, '#ffe36a'); }
}
function shotParty(t) {   // 15 – 18.2: celebración
  const lt = t - T.party, ct = twos(lt), u = threes(lt);
  const jump = Math.abs(Math.sin(u * 5.5)) * 130;
  bokeh(g, e, 5, lt * 60);
  g.fillStyle = 'rgba(255,200,80,.12)'; g.fillRect(0, 0, W, H);
  speedLines(g, Math.floor(lt * 12), { type: 'radial', cx: 540, cy: 1050, col: '#fff3b0', n: 80, a: .45, r0: 420 });
  confetti(g, e, lt, 70);
  paco(g, e, 540, 1080 - jump, 1.0, { t: ct, expr: 'smile', brow: .6, browUp: 18, px: 0, py: -.2, glint: 1, lid: 0 });
  const R = rng(3);
  for (let i = 0; i < 5; i++) decimo(g, e, 120 + R() * 840, 1900 - ((lt * (500 + R() * 300) + R() * 600) % 1500), .55, Math.sin(lt * 3 + i) * .6, { num: NUM, glow: .8 });
  bang('400.000 €', 540, 1760, 130 + 10 * Math.sin(lt * 10), -.05, '#ffe36a');
  return { expo: 1.08 };
}
function shotCall(t) {   // 18.2 – 24: llama al jefe
  const lt = t - T.call, ct = twos(lt);
  const o = { expr: 'smile', brow: .6, browUp: 10, lid: .35, px: .5, py: -.2, glint: t > 21.1 && t < 21.6 ? 1 : 0 };
  salon(1.08, { t: ct, ...o }, { t, flash: .3 }, () => phoneEar(g, 640, 1020, .95));
  says(t, { paco: [500, 680, 600, 820] });
  if (t > 21.1 && t < 22) bang('¡ZAS!', 880, 1500, 90, .12, '#ffb0c8');
}
function shotDate(t) {   // 24 – 30.4: la fecha
  if (t >= T.imp3 && t < T.imp4) return shotImpact('¡2025!', 260, '#c8102a');
  if (t >= T.imp4) {
    const k = t - T.imp4;
    zoomed(1.1 + .04 * seg(k, 0, 3), 540, 1100, () => {
      bokeh(g, e, 9, k * 20); g.fillStyle = 'rgba(30,10,50,.5)'; g.fillRect(0, 0, W, H);
      speedLines(g, Math.floor(k * 12), { type: 'radial', cx: 540, cy: 1050, col: '#f6efff', n: 60, a: .35, r0: 520 });
      paco(g, e, 540, 1080, .95, { t: twos(k), expr: 'shock', brow: -.4, browUp: 20, py: .2, colour: DRAINED });
      decimo(g, e, 540, 1720 + Math.sin(k * 2) * 6, .9, .06, { num: NUM, glow: 0 });
    });
    if (k > .3 && k < 1.6) bang('AÑO PASADO', 540, 1540, 96, -.04, '#ff8a8a');
    return;
  }
  const lt = t - T.fecha, ct = twos(lt), zp = ss(seg(t, 24.6, 26.4));
  const dh = seg(t, 26.3, 26.7);
  // la fecha queda en (540 + DATEX, 1520 + 150) dentro del décimo
  const fx = 540 + DATEX, fy = 1520 + 150;
  bokeh(g, e, 22, lt * 25);
  g.fillStyle = 'rgba(20,10,40,.25)'; g.fillRect(0, 0, W, H);
  zoomTo(1 + 1.6 * zp, 540 + (fx - 540) * zp, 1460 + (fy - 1460) * zp, 1460 - 160 * zp, () => {
    paco(g, e, 540, 1010, .82, { t: ct, expr: 'smile', brow: .5, browUp: 10, px: 0, py: .9, lid: .2 });
    decimoXL(g, e, 540, 1520, 1, -.03, { num: NUM, hit: 5, dateHot: dh * (.7 + .3 * Math.sin(t * 20)) });
  });
}
function shotBoss(t) {   // 30.4 – 38: «mañana a mi despacho»
  const lt = t - T.jefe, ct = twos(lt);
  if (t >= T.loop) {   // el final repite el plano del principio
    const k = t - T.loop;
    salon(1.03, { t: twos(k), expr: 'flat', brow: -.3, browUp: 4, px: .3, py: .9, lid: .45, colour: DRAINED, sweat: seg(k, 0, 1.3) }, { t, flash: .5 + .5 * Math.sin(t * 8) }, () => heldDecimo(t));
    return;
  }
  const o = t < 34 ? { expr: 'shock', brow: -.4, browUp: 18, px: .6, py: 0, colour: DRAINED, sweat: seg(ct, .8, 3) } :
    { expr: 'tense', brow: .4, browUp: 6, px: .6, py: .1, lid: .3, colour: DRAINED, sweat: seg(ct, 3.6, 6) };
  salon(1.08, { t: ct, ...o }, { t, flash: .2 }, () => phoneEar(g, 640, 1020, .95));
  says(t, { jefe: [420, 690, 760, 900], paco: [500, 680, 600, 820] });
  if (t > 33.6 && t < 34.0) bang('glups', 860, 1480, 80, .1, '#bfe6ff');
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.check) shotTele(t);
  else if (t < T.party) over = shotCheck(t) || {};
  else if (t < T.call) over = shotParty(t) || {};
  else if (t < T.fecha) shotCall(t);
  else if (t < T.jefe) over = shotDate(t) || {};
  else shotBoss(t);
  advBadge(g, e, 22, t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
