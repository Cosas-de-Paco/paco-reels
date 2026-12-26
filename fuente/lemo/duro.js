// Reel 46 «El turrón duro» (28 dic 2026), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines, flare } from './fx.js';
import { seg, ss, eo, twos, threes, C, salonPlate, paco, pacoHand, granHand, plate, caption, bokeh } from './paco80.js';
import { bubble } from './props34.js';
import { duro, knife, hammer, hammerHead, brokenPlate, dizzy } from './props46.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { bite: 6.0, crac: 7.4, after: 7.7, knife: 12.0, ham: 17.0, gran: 23.0, end: 30.0, more: 32.0 };
const { bgC, bgE } = salonPlate();
const TOP = 1330;
const CAPS = [
  [0, T.bite, 'La abuela trae\nel turrón *duro*'],
  [T.bite, 8.0, 'primer\n*mordisco*'],
  [8.0, T.knife, 'el turrón:\n*intacto*'],
  [T.knife, T.ham, 'plan B:\nel *cuchillo*'],
  [T.ham, T.gran, 'plan C:\nel *martillo*'],
  [T.gran, 27.5, 'la abuela\nlo *parte*'],
  [27.5, T.end, 'y tiene\n*87* años'],
  [T.end, DUR, 'y ha traído\n*más*'],
];
const SAY = [
  [1.1, 3.7, 'abu', '¡Del duro, como\na ti te gusta!'],
  [20.9, 22.9, 'abu', '¿No te gusta,\nhijo?'],
  [25.9, 28.2, 'abu', 'Se parte así,\nsin apretar'],
  [34.6, 37.6, 'abu', '¡Para que\npractiques!'],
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
function says(t, pos) {
  for (const [a, b, who, txt] of SAY) {
    if (t < a || t >= b) continue;
    const p = pos[who]; if (!p) continue;
    e.fillStyle = '#000'; e.fillRect(p[0] - 380, p[1] - 130, 760, 260);
    bubble(g, p[0], p[1], txt, p[2], p[3], { who: 'mama', label: 'LA ABUELA', pop: eo(seg(t - a, 0, .15)), fs: 56 });
  }
}
function table() { g.drawImage(bgC, 0, TOP, W, H - TOP, 0, TOP, W, H - TOP); e.fillStyle = '#000'; e.fillRect(0, TOP, W, H - TOP); }
function scene(z, cx, cy, px, py, s, o, extra) {
  zoomed(z, cx, cy, () => {
    g.drawImage(bgC, 0, 0); e.drawImage(bgE, 0, 0);
    paco(g, e, px, py, s, o);
    table();
    if (extra) extra();
  });
}
const shake = (t, t0, amp = 16, d = .35) => { const k = seg(t, t0, t0 + d); return k > 0 && k < 1 ? Math.sin(t * 90) * amp * (1 - k) : 0; };
// mano de la abuela agarrando la tableta por su extremo izquierdo
function granGrip(x, y, s, closed = .6, rot = .12) { granHand(g, x - 150 * s - 70 * s, y - 10 * s, s * .75, closed, rot); }

function shot1(t) {   // 0 – 6: la abuela planta la tableta en el plato
  const ct = twos(t), u = threes(t);
  const land = .55, fall = ss(seg(t, 0, land));
  const by = 1330 + (1545 - 1330) * fall * fall, bx = 540;
  const o = t < land ? { expr: 'smile', brow: .2, browUp: 6, px: -.3, py: .4, glint: .6 } :
    t < 1.1 ? { expr: 'shock', brow: -.3, browUp: 18, px: 0, py: .9 } :
    t < 3.8 ? { expr: 'smile', brow: -.1, browUp: 8, px: -.5, py: .2, blink: t > 2.9 && t < 3.0 } :
    { expr: 'smile', brow: .3, lid: .15, px: .1, py: .9, glint: seg(t, 3.8, 4.2) };
  const sx = shake(t, land, 18);
  scene(1 + .04 * seg(t, 0, T.bite), 540 + sx, 1150, 540, 1010, .98, { t: ct, ...o }, () => {
    plate(g, 540, 1590 + (t > land && t < land + .2 ? 8 : 0), .95);
    duro(g, e, bx, by, .95, -.02);
    const out = ss(seg(u, 1.0, 1.75));
    if (u < 1.75) granGrip(bx - 420 * out, by - 160 * out, .95, t < land + .2 ? .6 : .2 + .4 * (1 - out), .12 - .3 * out);
    if (t > 3.9) { const r = eo(seg(u, 3.9, 4.6)); pacoHand(g, 1100 - 300 * r, 1530 - 20 * r, .75, .9 - .5 * seg(u, 4.6, 5.0), -.08); }
  });
  if (t > land && t < land + .55) bang('¡CLONC!', 760, 1260, 110, -.1, '#ffd23f');
  says(t, { abu: [380, 690, 140, 1000] });
}
// primer plano de Paco con la tableta en la boca. bx: x de la tableta (mundo)
const BY = 1165;
function closeUp(t, o, bx, extra) {
  scene(1.75, 540 + (o.sx || 0), 980, 540, 1010, .98, o, () => {
    if (bx !== null) { duro(g, e, bx, BY, .95, -.03, { marks: 0 }); pacoHand(g, bx + 175, BY + 20, .7, .2, -.05); }
    if (extra) extra();
  });
}
function shot2(t) {   // 6 – 7.4: se acerca la tableta a la boca abierta
  const lt = t - T.bite, ct = twos(lt);
  const bx = 980 - (980 - 700) * ss(seg(threes(lt), 0, 1.3));
  closeUp(t, { t: ct, expr: 'shock', brow: -.2, browUp: 10, px: .6, py: .7, glint: .5 }, bx);
}
function shotCrac(t) {   // 7.4 – 7.7: impacto
  g.fillStyle = '#fff6ec'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 540, cy: 1250, col: '#2a0e1a', n: 130, a: 1, r0: 300 });
  const [tc, tg] = canvas(W, H);
  tg.save(); tg.translate(540, 980); tg.scale(1.75, 1.75); tg.translate(-540, -980);
  paco(tg, null, 540, 1010, .98, { expr: 'tense', brow: -.6, browUp: 20 }); duro(tg, null, 700, BY, .95, -.03);
  tg.restore();
  tg.globalCompositeOperation = 'source-in'; tg.fillStyle = '#12081e'; tg.fillRect(0, 0, W, H);
  g.drawImage(tc, 0, 0);
  bang('¡CRAC!', 540, 1640, 210, -.08, '#ff6a6a');
  return { expo: 1.1 };
}
function shot3(t) {   // 7.7 – 12: dientes vibrando, mareo; el turrón, intacto
  const lt = t - T.after, ct = twos(lt);
  const vib = Math.sin(t * 70) * 22 * Math.max(0, 1 - lt / 1.6);
  const away = ss(seg(threes(t), 9.6, 10.2));
  const o = { t: ct, expr: 'tense', brow: -.6, browUp: 20 - 8 * seg(t, 9, 10), px: Math.sin(t * 9) * .7 * seg(t, 8.2, 8.6), py: -.2, sweat: seg(t, 8.4, 10), colour: t > 9 ? DRAINED : undefined, sx: vib };
  closeUp(t, o, 700 + 260 * away, () => {
    if (t > 8.3) dizzy(g, e, 540, 760, 230, t);
  });
  if (t > 10.3 && t < 11.6) { const k = Math.sin(Math.PI * seg(t, 10.3, 11.6)); flare(e, 860, 1180, .45 * k, '#ffffff', { ghosts: false, streak: 500 }); }
  if (t > 10.4 && t < 11.4) bang('¡TING!', 860, 1080, 90, .1, '#ffffff');
}
function tableTop(lt, opt = {}) {
  bokeh(g, e, 46, -lt * 25);
  cel(g, [[-10, 1260, 1], [W + 10, 1260, 1], [W + 10, H + 10, 1], [-10, H + 10, 1]], { ...C.cloth, lw: 4 });
  if (opt.broken) brokenPlate(g, 540, 1360, 1.9, 1); else plate(g, 540, 1360, 1.9);
}
function shot4(t) {   // 12 – 17: el cuchillo se dobla
  const lt = t - T.knife, u = threes(t);
  tableTop(lt);
  duro(g, e, 540, 1280, 1.9, 0);
  const sawing = t > 12.4 && t < 14.5;
  const saw = sawing ? Math.sin((u - 12.4) * 14) * 70 : 0;
  const bend = eo(seg(t, 14.5, 14.75));
  const trem = t > 14.8 ? Math.sin(t * 50) * 6 : 0;
  const kx = 780 + saw + 400 * (1 - eo(seg(t, 12, 12.4))), ky = 1112 + trem;
  knife(g, kx, ky, 1.6, 0, bend);
  pacoHand(g, kx + 190, ky + 24, .9, .15, 0);
  if (sawing && Math.floor(t * 12) % 2) {   // chispas de acero contra piedra
    g.save(); g.strokeStyle = '#ffe36a'; g.lineWidth = 6; const R = rng(Math.floor(t * 12));
    for (let k = 0; k < 6; k++) { const x0 = kx - 200 + R() * 120, y0 = 1160; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + (R() - .5) * 120, y0 - 40 - R() * 90); g.stroke(); }
    g.restore(); e.fillStyle = rgba('#ffd23f', .5); e.beginPath(); e.arc(kx - 140, 1160, 70, 0, TAU); e.fill();
  }
  if (t > 14.5 && t < 15.3) bang('¡BOING!', 540, 900, 130, -.08, '#7dff8a');
  if (t > 12.5 && t < 14.4 && Math.floor(t * 4) % 2) bang('ÑIC ÑIC', 300, 1000, 70, .08, '#ffffff');
}
// martillo: pose 0 = arriba, 1 = golpe sobre la tableta
function hammerAt(p, head = true) {
  const hx = 640 - 90 * p, hy = 780 + 690 * p, rot = -.25 - (Math.PI / 2 - .25) * p;
  hammer(g, hx, hy, .85, rot, { head });
  const ex = hx - Math.sin(rot) * 330 * .85, ey = hy + Math.cos(rot) * 330 * .85;
  pacoHand(g, ex, ey, .7, .15, rot + Math.PI / 2);
}
function shot5(t) {   // 17 – 23: martillazos: rebota, se rompe el plato, sale volando la cabeza del martillo
  const lt = t - T.ham, ct = twos(lt), u = threes(t);
  const H1 = 18.4, H2 = 20.0;
  let p = 0;
  if (u < H1) p = ss(seg(u, 18.0, H1)) * (u > 17.5 ? 1 : 0);
  else if (u < H2) p = 1 - ss(seg(u, H1 + .2, 19.4)) + ss(seg(u, 19.6, H2));
  else p = 1;
  const headOn = t < H2;
  const bounce = (t0) => { const k = seg(t, t0, t0 + .6); return k > 0 && k < 1 ? 4 * k * (1 - k) * 160 : 0; };
  const by = 1545 - bounce(H1) - bounce(H2) * 1.4;
  const o = t < H2 ? { expr: 'tense', brow: .7, browUp: -4, lid: .25, px: -.2, py: .9 } :
    { expr: 'shock', brow: -.3, browUp: 20, px: -.8, py: -.6, sweat: seg(t, 20.4, 21.5), colour: t > 21 ? DRAINED : undefined };
  const sx = shake(t, H1, 18) + shake(t, H2, 26);
  scene(1, 540 + sx, 1150, 540, 1010, .98, { t: ct, ...o }, () => {
    if (t < H2) plate(g, 540, 1590, .95); else brokenPlate(g, 540, 1590, .95, eo(seg(t, H2, H2 + .2)));
    duro(g, e, 540, by, .95, -.02 + (bounce(H2) ? .2 * Math.sin(t * 20) : 0));
    hammerAt(p, headOn);
    if (!headOn) { const k = t - H2; hammerHead(g, 450 - 500 * k, 1450 - 1400 * k + 900 * k * k, .85, -k * 9); }
  });
  if (t > H1 && t < H1 + .5) bang('¡CLONC!', 780, 1250, 110, .1, '#ffd23f');
  if (t > H2 && t < H2 + .6) bang('¡CRASH!', 770, 1260, 120, -.1, '#ff6a6a');
  says(t, { abu: [380, 690, 140, 1000] });
}
function shot6(t) {   // 23 – 30: la abuela lo parte con una mano
  const lt = t - T.gran, u = threes(t);
  tableTop(lt, { broken: true });
  const SNAP = 25.5;
  const inn = eo(seg(u, 23.2, 24.2)), lift = ss(seg(u, 24.4, 25.2));
  const bx = 540, by0 = 1280, by = by0 - 220 * lift;
  if (t < SNAP) {
    duro(g, e, bx, by, 1.9, 0);
    const gx = bx - 300 - 600 * (1 - inn);
    granHand(g, gx - 110, by - 10, 1.4, inn > .95 ? .6 : 0, .12);
  } else {
    const fallK = seg(t, SNAP, SNAP + .45), rx = bx + 30 * fallK, ry = by + (by0 - by) * fallK * fallK;
    duro(g, e, rx + 20, ry, 1.9, .08 * fallK, { part: 'R' });
    const up = ss(seg(u, 28.0, 28.6));
    const lx = bx - 900 * up, ly = by - 700 * up;
    duro(g, e, lx, ly, 1.9, -.05 - .4 * up, { part: 'L' });
    granHand(g, lx - 300 - 110, ly - 10, 1.4, .6, .12 - .4 * up);
    if (t < SNAP + .5) { g.save(); g.strokeStyle = '#fff3b0'; g.lineWidth = 8; for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; g.beginPath(); g.moveTo(bx + Math.cos(a) * 60, by + Math.sin(a) * 60); g.lineTo(bx + Math.cos(a) * 150, by + Math.sin(a) * 150); g.stroke(); } g.restore(); }
  }
  if (t > SNAP && t < SNAP + .6) bang('¡CRIC!', 760, 900, 130, -.1, '#ffffff');
  for (const a of [28.7, 29.15, 29.6]) if (t > a && t < a + .35) bang('CRUNCH', 250 + (a - 28.7) * 300, 700 + (a - 28.7) * 80, 80, -.15, '#ffd23f');
  says(t, { abu: [540, 1650, 300, 1400] });
}
function shot7(t) {   // 30 – 38: primer plano de Paco hundido; la abuela trae más tabletas
  const lt = t - T.end, ct = twos(lt), u = threes(t);
  if (t < T.more) {
    closeUp(t, { t: ct, expr: 'tense', brow: -.5, browUp: 14, lid: .1, px: -.7, py: -.3, sweat: 1, colour: DRAINED, sx: Math.sin(t * 40) * 4 }, null);
    return;
  }
  const SL = [[32.6, 540, 1545, -.02], [33.4, 520, 1430, .04], [34.2, 555, 1315, -.05]];
  const last = SL.filter(s => t >= s[0]).pop();
  const o = { t: ct, expr: t > 36.6 ? 'smile' : 'flat', brow: .5, browUp: 2, lid: .3, px: -.5, py: .5, colour: DRAINED, sweat: 1, glint: t > 36.6 ? .3 : 0 };
  const sx = SL.reduce((a, s) => a + shake(t, s[0], 14), 0);
  scene(1, 540 + sx, 1150, 540, 1010, .98, o, () => {
    brokenPlate(g, 540, 1590, .95, 1);
    for (const [a, x, y, r] of SL) {
      const dropK = seg(t, a - .35, a), yy = 1100 + (y - 1100) * dropK * dropK;
      if (t < a - .35) continue;
      duro(g, e, x, yy, .95, r);
      if (t < a + .5) { const out = ss(seg(u, a + .1, a + .5)); granGrip(x - 400 * out, yy - 160 * out, .95, .6 - .4 * out, .12 - .3 * out); }
    }
  });
  for (const [a] of SL) if (t > a && t < a + .4) bang('¡CLONC!', 790, 1180 - (a - 32.6) * 120, 100, -.1, '#ffd23f');
  says(t, { abu: [380, 690, 140, 1000] });
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.bite) shot1(t);
  else if (t < T.crac) shot2(t);
  else if (t < T.after) over = shotCrac(t) || {};
  else if (t < T.knife) shot3(t);
  else if (t < T.ham) shot4(t);
  else if (t < T.gran) shot5(t);
  else if (t < T.end) shot6(t);
  else shot7(t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
