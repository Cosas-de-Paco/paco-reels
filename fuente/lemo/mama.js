// Reel 34 «Mamá organiza Nochebuena» (Adviento día 14), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, ribbon, mix, rgba, rng, airbrush, vgrad, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines, flare, lamp } from './fx.js';
import { cl, seg, ss, eo, twos, threes, C, BULBS, salonPlate, paco, pacoHand, advBadge, caption, bokeh, plate } from './paco80.js';
import { M, phoneFront, phoneEar, bubble, croqueta, kitchenPlate } from './props34.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { call: 4.5, traes: 11, poq: 17, impact: 20, forty: 20 + 2 / 24, cas: 24, horas: 27.5, ring: 34 };
const { bgC, bgE } = salonPlate();
const K2 = kitchenPlate(1330);
const CAPS = [
  [0, T.call, '14 de diciembre:\nllama *mamá*'],
  [T.call, T.traes, '«¿cuántos\n*sois*?»'],
  [T.traes, T.poq, '«¿y tú qué\n*traes*?»'],
  [T.poq, T.impact, '«unas\n*poquitas*»'],
  [T.impact, T.cas, '*40*\ncroquetas'],
  [T.cas, T.horas, 'y *caseras*'],
  [T.horas, T.ring, '*3* horas\ndespués…'],
  [T.ring, DUR, 'vuelve a\nllamar *mamá*'],
];
// diálogo: [t0, t1, quién, texto]
const SAY = [
  [4.7, 6.6, 'mama', 'Hijo, ¿cuántos sois\nen Nochebuena?'],
  [6.6, 7.8, 'paco', 'Dos, mamá.'],
  [7.8, 11, 'mama', '¿Y los suegros?\n¿Y tu prima? ¿Y el vecino?'],
  [11.2, 12.8, 'mama', '¿Y tú qué traes?'],
  [12.8, 14.3, 'paco', '¿Pan?'],
  [14.3, 17, 'mama', '¿Pan? Tú traes\ncroquetas.'],
  [17.2, 18.4, 'paco', '¿Cuántas?'],
  [18.4, 20, 'mama', 'Poquitas'],
  [24.4, 27.5, 'mama', 'Que las de bolsa\nse notan.'],
  [35.2, 38, 'mama', 'Hijo, que al final\nsomos treinta.'],
];
const GUESTS = [[7.8, 2], [8.4, 4], [8.9, 7], [9.4, 11], [9.9, 15], [10.4, 19]];

function bang(txt, x, y, size, rot = 0, col = '#ffd23f') {
  g.save(); g.font = `700 ${size}px Fredoka`; g.fillStyle = col; g.strokeStyle = '#2a0a2a'; g.lineWidth = size / 14; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.translate(x, y); g.rotate(rot); g.strokeText(txt, 0, 0); g.fillText(txt, 0, 0); g.restore();
}
function zoomed(z, cx, cy, fn) {
  for (const x of [g, e]) { x.save(); x.translate(cx, cy); x.scale(z, z); x.translate(-cx, -cy); }
  fn(); g.restore(); e.restore();
}
function says(t, filter, pos) {
  for (const [a, b, who, txt] of SAY) {
    if (t < a || t >= b || (filter && !filter.includes(who))) continue;
    const pop = eo(seg(t - a, 0, .15));
    let text = txt;
    if (txt === 'Poquitas') text = 'Poquitas' + '.'.repeat(Math.min(3, Math.floor((t - a) / .4)));
    const p = pos[who]; bubble(g, p[0], p[1], text, p[2], p[3], { who, pop });
  }
}
const buzz = t => (t % 1.2) < .8;

function shotRing(t) {   // 0 – 4.5: el móvil vibra en la mesa; «MAMÁ»
  const ct = twos(t), u = threes(t);
  const sees = ct > 1.0, grab = ss(seg(u, 3.1, 3.9)), lift = ss(seg(u, 3.9, 4.5));
  zoomed(1 + .06 * ss(seg(t, 0, T.call)), 540, 1300, () => {
    g.drawImage(bgC, 0, 0); e.drawImage(bgE, 0, 0);
    paco(g, e, 560, 1010, .98, { t: ct, px: -.1, py: .85, expr: sees ? 'tense' : 'flat', brow: sees ? -.3 : .1, browUp: sees ? 14 : 0, sweat: seg(ct, 1.4, 3.5), lid: sees ? 0 : .2 });
    g.drawImage(bgC, 0, 1330, W, H - 1330, 0, 1330, W, H - 1330); e.fillStyle = '#000'; e.fillRect(0, 1330, W, H - 1330);
    const bz = buzz(t) && lift === 0, jx = bz ? Math.sin(t * 90) * 7 : 0, jr = bz ? Math.sin(t * 70) * .03 : 0;
    const px = 540 + jx + 40 * lift, py = 1580 - 260 * lift;
    phoneFront(g, e, px, py, .95, -.08 + jr, { ring: bz ? (Math.sin(t * 12) * .5 + .5) : 0 });
    if (grab > 0) pacoHand(g, px + 150 + 400 * (1 - grab), py + 40, .6, .3, -.05);
    if (bz) { g.save(); g.strokeStyle = '#fff3b0'; g.lineWidth = 7; g.lineCap = 'round';
      for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(px, py, 270 + k * 34, (sd > 0 ? 0 : Math.PI) - .3 + k * .02, (sd > 0 ? 0 : Math.PI) + .3); g.stroke(); }
      g.restore(); }
  });
  if (buzz(t) && t < 3.9) bang('bzzz', t % 2.4 < 1.2 ? 230 : 850, 1330, 110, -.12);
  if (t > 1.6 && t < 3.1) bang('¡glups!', 830, 760, 100, .12, '#fff3b0');
}
const POS = { mama: [560, 690, 930, 1000], paco: [330, 1720, 470, 1500] };
function shotCall(t) {   // 4.5 – 20: al teléfono
  const lt = t - T.call, ct = twos(t);
  const part = t < T.traes ? 0 : t < T.poq ? 1 : 2;
  const z = [1, 1.12, 1.24][part] + .03 * seg(t, [T.call, T.traes, T.poq][part], [T.traes, T.poq, T.impact][part]);
  bokeh(g, e, [21, 34, 55][part], -lt * 18);
  let o;
  if (part === 0) {
    const n = GUESTS.filter(k => t >= k[0]).length;
    o = t < 6.6 ? { px: .3, py: -.1, expr: 'flat', brow: .1 } : t < 7.8 ? { px: 0, py: .2, expr: 'flat', brow: .2, lid: .25 } :
      { px: .5, py: -.3, expr: n > 4 ? 'shock' : 'tense', brow: -.3, browUp: 6 + n * 3, sweat: seg(t, 8.4, 11) };
  } else if (part === 1) {
    o = t < 12.8 ? { px: -.4, py: -.5, expr: 'flat', brow: .2, lid: .1 } : t < 14.3 ? { px: .5, py: -.2, expr: 'flat', brow: .5, browUp: 4, glint: seg(t, 12.9, 13.3) } :
      { px: .2, py: .3, expr: 'tense', brow: -.3, browUp: 12, sweat: seg(t, 14.5, 17) };
  } else {
    o = t < 18.4 ? { px: .4, py: .1, expr: 'flat', brow: .1, browUp: 4 } : { px: .2, py: -.1, expr: 'flat', brow: .3, lid: .35, blink: Math.abs(t - 19.2) < .08 };
  }
  o.blink = o.blink || Math.abs(ct - 6.0) < .06 || Math.abs(ct - 11.8) < .06;
  zoomed(z, 540, 1150, () => { paco(g, e, 540, 1250, 1.45, { t: ct, ...o }); phoneEar(g, 540, 1250, 1.45); });
  says(t, null, POS);
  if (part === 0 && t >= 7.8) {   // marcador de invitados
    const n = GUESTS.filter(k => t >= k[0]).pop()[1], k0 = GUESTS.filter(k => t >= k[0]).pop()[0], pop = 1 + .25 * (1 - eo(seg(t - k0, 0, .2)));
    g.save(); g.translate(250, 1620); g.rotate(-.06); g.scale(pop, pop);
    cel(g, [[-170, -110, 1], [170, -110, 1], [170, 110, 1], [-170, 110, 1]], { f: '#fff3b0', s: '#d8c070', l: '#4a3a10', so: [-8, -8], lw: 5 });
    g.font = '700 34px Fredoka'; g.textAlign = 'center'; g.fillStyle = '#6a4a10'; g.fillText('COMENSALES', 0, -54);
    g.font = '700 120px Fredoka'; g.fillStyle = n > 10 ? '#c8333e' : '#2a1424'; g.fillText(String(n), 0, 64); g.restore();
  }
  if (part === 1 && t > 14.3 && t < 15.2) bang('¡!', 880, 1000, 150, .15);
}
function shotImpact() {
  g.fillStyle = '#f8f4ff'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 540, cy: 1150, col: '#1a0e2a', n: 120, a: 1, r0: 160 });
  g.save(); g.font = '700 620px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#12081e'; g.fillText('40', 540, 1180); g.restore();
  return { expo: 1.1 };
}
function shotForty(t) {   // 20.1 – 24: «40» gigante y lluvia de croquetas
  const lt = t - T.forty, ht = threes(lt);
  const sh = Math.max(0, 1 - lt * 2.5) * 22;
  g.save(); g.translate(Math.sin(lt * 70) * sh, Math.cos(lt * 55) * sh);
  vgrad(g, 0, 0, W, H, [[0, '#ff9a3c'], [1, '#c8333e']]);
  speedLines(g, Math.floor(lt * 12), { type: 'radial', cx: 540, cy: 1150, col: '#fff3b0', n: 110, a: .6, r0: 380 });
  const R = rng(12);
  for (let i = 0; i < 18; i++) { const x = 80 + R() * 920, v = 500 + R() * 500, y0 = -200 - R() * 1400, y = y0 + v * ht * 1.6 + 300 * ht * ht;
    if (y > -120 && y < H + 120) croqueta(g, x, y, .9 + R() * .4, R() * 3 + ht * (R() - .5) * 4, i + 1); }
  const pop = 1 + .3 * (1 - eo(seg(lt, 0, .3)));
  g.save(); g.translate(540, 1180); g.scale(pop, pop); g.rotate(-.05);
  g.font = '700 560px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 34; g.strokeStyle = '#2a0a2a'; g.strokeText('40', 0, 0); g.fillStyle = '#ffd23f'; g.fillText('40', 0, 0);
  g.restore();
  flare(e, 760, 960, .6 * (1 - seg(lt, 0, 1.5)), '#ffe6a0', { ghosts: false, streak: 700 });
  g.restore();
}
function shotShock(t) {   // 24 – 27.5: Paco sin color
  const lt = t - T.cas, ct = twos(lt);
  const z = 1 + .12 * eo(seg(lt, 0, .25));
  vgrad(g, 0, 0, W, H, [[0, '#3a2a6a'], [1, '#1a1030']]);
  speedLines(g, Math.floor(lt * 12), { type: 'radial', cx: 540, cy: 1100, col: '#c8b8ff', n: 110, a: .55, r0: 260 });
  g.save(); g.translate(540, 1150); g.scale(z, z); g.translate(-540, -1150);
  paco(g, e, 540, 1150, 1.25, { t: 0, expr: 'shock', brow: -.4, browUp: 18, colour: { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' } });
  phoneEar(g, 540, 1150, 1.25);
  g.restore();
  says(t, ['mama'], { mama: [520, 720, 930, 960] });
  const d = seg(ct, .6, 2.6); cel(g, [[290, 900 + 500 * d, 1], [314, 952 + 500 * d], [302, 980 + 500 * d], [278, 980 + 500 * d], [268, 952 + 500 * d]], { f: '#bfe8ff', s: '#6aaee0', h: '#ffffff', l: '#2a4a7a', so: [-6, -6], ho: [3, 3], lw: 3.5 });
}
function bechamel(x, y, s) {   // manchas de bechamel en la cara y el pelo de Paco
  g.save(); g.translate(x, y); g.scale(s, s);
  for (const [bx, by, r] of [[-150, 60, 34], [120, -200, 40], [60, 120, 22], [-60, -230, 26]]) cel(g, [[bx - r, by], [bx - r * .3, by - r * .8], [bx + r * .7, by - r * .5], [bx + r, by + r * .3], [bx, by + r * .9], [bx - r * .8, by + r * .6]], { f: '#fff6e4', s: '#e4d2b0', h: '#ffffff', l: '#8a7a5a', so: [-4, -4], ho: [3, 3], lw: 3 });
  g.restore();
}
function kitchen(t, z, o, drawFront) {
  zoomed(z, 540, 1300, () => {
    g.drawImage(K2.bgC, 0, 0); e.drawImage(K2.bgE, 0, 0);
    paco(g, e, 540, 1010, .98, { t: twos(t), ...o });
    bechamel(540, 1010, .98);
    g.drawImage(K2.bgC, 0, 1330, W, H - 1330, 0, 1330, W, H - 1330); e.fillStyle = '#000'; e.fillRect(0, 1330, W, H - 1330);
    drawFront();
  });
}
function croqPlate(n, x = 470, y = 1560) {
  plate(g, x, y, 1.05);
  const R = rng(3); for (let i = 0; i < n; i++) { const r = i < 7 ? 0 : 1, a = i < 7 ? i / 7 * TAU : (i - 7) / 6 * TAU + .3;
    croqueta(g, x + Math.cos(a) * (r ? 70 : 170) + (R() - .5) * 10, y + Math.sin(a) * (r ? 24 : 58) - r * 26, .75, (R() - .5) * .5, i + 3); }
}
function shotHoras(t) {   // 27.5 – 34: 3 horas después, 12 de 40
  const lt = t - T.horas, ct = twos(lt), ht = threes(lt);
  const n = Math.min(12, 8 + Math.floor(lt / 1.4));
  kitchen(lt, 1.04, { px: .3, py: .7, expr: 'flat', lid: .5, brow: -.2, sweat: seg(ct, .4, 4), blink: Math.abs(ct - 3.1) < .08 }, () => {
    croqPlate(n);
    // rodando una croqueta entre las manos
    const roll = Math.sin(ht * 9) * 30;
    croqueta(g, 800, 1480, .8, roll / 60, 99);
    pacoHand(g, 860 + roll, 1440, .55, .6, .25);
  });
  g.save(); g.translate(185, 720); g.rotate(-.08);
  cel(g, [[-140, -90, 1], [140, -90, 1], [140, 90, 1], [-140, 90, 1]], { f: '#fff3b0', s: '#d8c070', l: '#4a3a10', so: [-8, -8], lw: 5 });
  g.font = '700 104px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#c8333e'; g.fillText(`${n}/40`, 0, 6); g.restore();
  if (ct > 3.5) bang('…', 860, 900, 140, 0, '#fff3b0');
}
function shotOtra(t) {   // 34 – 38: vuelve a sonar
  const lt = t - T.ring, ct = twos(lt), bz = buzz(lt) && lt < 1.2;
  const sees = ct > .6;
  kitchen(lt, 1.04 + .05 * ss(seg(lt, 0, 4)), { px: .5, py: .8, expr: sees ? (t > 35.4 ? 'shock' : 'tense') : 'flat', lid: sees ? 0 : .5, brow: -.3, browUp: sees ? 16 : 0, sweat: seg(ct, .6, 3) }, () => {
    croqPlate(12, 360);
    const jx = bz ? Math.sin(lt * 90) * 7 : 0;
    phoneFront(g, e, 820 + jx, 1590, .7, .1, { ring: bz ? (Math.sin(lt * 12) * .5 + .5) : 0, sub: lt > 1.2 ? 'en llamada' : 'llamada entrante' });
  });
  if (bz) bang('bzzz', 870, 1240, 110, .12);
  says(t, ['mama'], { mama: [540, 690, 820, 1420] });
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.call) shotRing(t);
  else if (t < T.impact) shotCall(t);
  else if (t < T.forty) over = shotImpact(t) || {};
  else if (t < T.cas) shotForty(t);
  else if (t < T.horas) shotShock(t);
  else if (t < T.ring) shotHoras(t);
  else shotOtra(t);
  advBadge(g, e, 14, t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
