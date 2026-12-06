// Reel 32 «El último trozo de turrón» (Adviento día 8), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, ribbon, mix, rgba, rng, airbrush, vgrad, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines, flare, lamp } from './fx.js';
import { cl, seg, ss, eo, twos, threes, C, BULBS, salonPlate, paco, pacoHand, granHand, turron, plate, advBadge, caption, bokeh } from './paco80.js';
import { hand, bitten, crumbs, snow } from './props32.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { hands: 4.5, polite: 10, plan: 15.5, shout: 18.5, win: 20.5, dash: 23.2, impact: 23.8, empty: 23.9, gran: 27.5, shock: 31, more: 34, loop: 36.2 };
const { bgC, bgE } = salonPlate();
const MOM = { f: '#d43a3a', s: '#8e2030', h: '#ff7a6a', l: '#3a0a12' };
const CAPS = [
  [0, T.hands, '8 de diciembre:\nqueda un *turrón*'],
  [T.hands, T.polite, 'nadie lo coge\npor *educación*'],
  [T.polite, T.plan, '«Cógelo tú»\n«No, no, *tú*»'],
  [T.plan, T.shout, 'Paco tiene\nun *plan*'],
  [T.shout, T.empty + .3, '«¡Mirad!\n¡Está *nevando*!»'],
  [T.empty + .3, T.gran, 'el plato\nestá *vacío*'],
  [T.gran, T.more, 'la abuela\nnunca se *gira*'],
  [T.more, T.loop, 'mamá trae\n*más*'],
  [T.loop, DUR, 'y vuelve a quedar\n*uno*'],
];

function zoomed(z, cx, cy, fn) {
  for (const x of [g, e]) { x.save(); x.translate(cx, cy); x.scale(z, z); x.translate(-cx, -cy); }
  fn(); g.restore(); e.restore();
}
function room(lt, z, opt = {}) {   // Paco behind the table staring at the last piece
  const cx = 560, cy = 1200;
  zoomed(z, cx, cy, () => {
    g.drawImage(bgC, 0, 0); e.drawImage(bgE, 0, 0);
    const ct = twos(lt);
    const look = opt.look || (ct < .5 ? [0, 0] : ct < 1.4 ? [-.5, .7] : ct < 2.0 ? [0, 0] : [-.55, .75]);
    paco(g, e, 620 + (opt.lean ? -30 * ss(seg(lt, .3, 1.2)) : 0), 1010 + (opt.lean ? 25 * ss(seg(lt, .3, 1.2)) : 0), .98,
      { t: ct, px: look[0], py: look[1], blink: Math.abs(ct - 2.1) < .06, expr: opt.expr || 'flat', brow: .2, sweat: ct > 2.4 ? seg(ct, 2.4, 4) : 0 });
    g.drawImage(bgC, 0, 1330, W, H - 1330, 0, 1330, W, H - 1330); e.fillStyle = '#000'; e.fillRect(0, 1330, W, H - 1330);
    plate(g, 330, 1560, .82);
    turron(g, 330, 1520, .78, -.04);
    const sw = Math.sin(Math.PI * seg(lt, .2, 1.6));
    if (sw > 0) flare(e, 420, 1495, .28 * sw, '#ffe6a0', { ghosts: false, streak: 300 });
  });
}
function shotRoom(t) {   // 0 – 4.5
  room(t, 1 + .06 * ss(seg(t, 0, T.hands)), { lean: true });
  // Paco's hand twitches up from the table edge at ~1 s, then retreats
  const ht = threes(t), up = Math.sin(Math.PI * seg(ht, .8, 2.0));
  if (up > 0) pacoHand(g, 760 - 90 * up, 1500 - 40 * up, .6, .4, -.15);
}
function tableTop(nPieces = 1, plateX = 540, pieceOff = [[0, 0]]) {
  cel(g, [[-10, 1260, 1], [W + 10, 1260, 1], [W + 10, H + 10, 1], [-10, H + 10, 1]], { ...C.cloth, lw: 4 });
  plate(g, plateX, 1360, 1.9);
  for (let i = 0; i < nPieces; i++) turron(g, plateX - 20 + pieceOff[i][0], 1270 + pieceOff[i][1], 1.9 * (pieceOff[i][2] || 1), -.05);
}
function shotHands(t) {   // 4.5 – 10: two hands creep in, freeze, retreat
  const lt = t - T.hands, ht = threes(lt);
  bokeh(g, e, 21, -lt * 30);
  tableTop();
  const back = eo(seg(lt, 3.9, 4.4));
  const pr = ss(seg(ht, .3, 2.4)) * (1 - back), mr = ss(seg(ht, 1.4, 3.0)) * (1 - back);
  const trem = lt > 3.0 && lt < 3.9 ? Math.sin(ht * 40) * 7 : 0;
  pacoHand(g, 1200 - 380 * pr, 1150 + trem, 1.25, .6, -.05);
  hand(g, -120 + 330 * mr, 1120 - trem, 1.4, 0, .25, MOM, { ring: true });
  if (lt > 3.0 && lt < 3.9) {   // both freeze: tension sparks between fingers
    g.save(); g.strokeStyle = '#ffe36a'; g.lineWidth = 6; const R = rng(Math.floor(lt * 12));
    for (let k = 0; k < 5; k++) { g.beginPath(); let x = 640, y = 1080 + k * 18; g.moveTo(x, y); for (let j = 0; j < 4; j++) { x -= 30; y += (R() - .5) * 40; g.lineTo(x, y); } g.stroke(); }
    g.restore();
  }
}
function shotPolite(t) {   // 10 – 15.5: the plate is pushed back and forth
  const lt = t - T.polite, ct = twos(lt), ht = threes(lt);
  zoomed(1.12, 540, 1100, () => {
    g.drawImage(bgC, 0, 0); e.drawImage(bgE, 0, 0);
    paco(g, e, 600, 1000, 1.0, { t: ct, px: Math.sin(ht * 3) * .6, py: .5, expr: 'tense', brow: -.3, browUp: 8, sweat: seg(ct, 1, 5) });
    g.drawImage(bgC, 0, 1330, W, H - 1330, 0, 1330, W, H - 1330); e.fillStyle = '#000'; e.fillRect(0, 1330, W, H - 1330);
  });
  // plate slides: towards Paco (right), back to mom (left), faster each time
  const beats = [0, .9, 1.6, 2.2, 2.7, 3.1, 3.45, 3.75, 4.05, 4.3, 4.55, 4.8];
  let k = 0; while (k < beats.length - 1 && ht >= beats[k + 1]) k++;
  const u = ss(seg(ht, beats[k], beats[k] + .2)), from = k % 2 ? 760 : 320, to = k % 2 ? 320 : 760;
  const px = from + (to - from) * u;
  plate(g, px, 1600, .9); turron(g, px - 10, 1560, .86, -.04);
  // the pushing hand follows the plate
  if (k % 2 === 0) hand(g, px - 420, 1560, .8, .2, .05, MOM, { ring: true });
  else pacoHand(g, px + 330, 1560, .75, .5, 0);
  if (lt > 4.9) { g.fillStyle = rgba('#ffffff', .6 * seg(lt, 4.9, 5.5)); }
}
function shotPlan(t) {   // 15.5 – 18.5: eyes close-up, glint
  const lt = t - T.plan, ct = twos(lt);
  LWK.k = .6;
  bokeh(g, e, 33, 0);
  paco(g, e, 540, 1240, 3.4, { t: ct, px: -.4 + (ct > 1.4 ? .6 : 0), py: .2, lid: .34, brow: .9, browUp: -10, expr: 'tense', glint: ct > 1.6 ? seg(ct, 1.6, 2.0) : 0 });
  LWK.k = 1;
  const by = -400 + 2600 * seg(lt, .1, 1.4);
  g.save(); g.globalCompositeOperation = 'screen';
  const gr = g.createLinearGradient(0, by - 160, 0, by + 160); gr.addColorStop(0, 'rgba(255,80,150,0)'); gr.addColorStop(.5, 'rgba(255,90,160,.28)'); gr.addColorStop(1, 'rgba(255,80,150,0)');
  g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  if (ct > 1.6) flare(e, 540 - 80 * 3.4 - 20, 1240 - 60, .5 * seg(ct, 1.6, 2.0), '#ffffff', { ghosts: false, streak: 600 });
}
function shotShout(t) {   // 18.5 – 20.5: Paco points and yells
  const lt = t - T.shout, ct = twos(lt);
  const sh = Math.max(0, 1 - lt * 2) * 14;
  vgrad(g, 0, 0, W, H, [[0, '#ff9a3c'], [1, '#c8333e']]);
  speedLines(g, Math.floor(lt * 12), { type: 'radial', cx: 540, cy: 1000, col: '#fff3b0', n: 120, a: .7, r0: 280 });
  paco(g, e, 520 + Math.sin(lt * 80) * sh, 1080, 1.15, { t: ct, expr: 'shock', brow: -.6, browUp: 20, px: .7, py: -.6 });
  // big exclamation marks popping on twos
  if (ct > .25) { g.save(); g.font = '700 220px Fredoka'; g.fillStyle = '#ffd23f'; g.strokeStyle = '#2a0a2a'; g.lineWidth = 12; g.textAlign = 'center';
    for (const [x, y, r, t0] of [[880, 900, .2, .25], [180, 980, -.25, .6]]) if (ct > t0) { g.save(); g.translate(x, y); g.rotate(r); g.strokeText('!', 0, 0); g.fillText('!', 0, 0); g.restore(); } g.restore(); }
}
function shotWindow(t) {   // 20.5 – 23.2: snow behind the window
  const lt = t - T.win, z = 2.3 + .15 * seg(lt, 0, 2.7), cx = 810, cy = 520;
  zoomed(z, cx, cy, () => {
    g.drawImage(bgC, 0, 0); e.drawImage(bgE, 0, 0);
    snow(g, e, 600, 230, 420, 640, twos(lt));
  });
}
function shotDash(t) {   // 23.2 – 23.8: hand shoots in
  const lt = t - T.dash, u = eo(seg(threes(lt), 0, .5));
  vgrad(g, 0, 0, W, H, [[0, '#3a2a6a'], [1, '#1a1030']]);
  speedLines(g, Math.floor(lt * 24), { col: '#ffe6ff', n: 90, a: .8, hmax: 9 });
  plate(g, 420, 1360, 1.9);
  pacoHand(g, 1400 - 700 * u, 1250, 1.3, 1, 0);
}
function shotImpact() {   // 2 frames
  g.fillStyle = '#f8f4ff'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 480, cy: 1300, col: '#1a0e2a', n: 120, a: 1, r0: 120 });
  const [tc, tg] = canvas(W, H); plate(tg, 420, 1360, 1.9); pacoHand(tg, 700, 1290, 1.3, 1, 0);
  tg.globalCompositeOperation = 'source-in'; tg.fillStyle = '#12081e'; tg.fillRect(0, 0, W, H);
  g.drawImage(tc, 0, 0);
  return { expo: 1.1 };
}
function shotEmpty(t) {   // 23.9 – 27.5: hand slapped on an empty plate
  const lt = t - T.empty, ct = twos(lt);
  const sh = Math.max(0, 1 - lt * 3) * 18;
  g.save(); g.translate(Math.sin(lt * 70) * sh, Math.cos(lt * 55) * sh);
  bokeh(g, e, 21, 0);
  cel(g, [[-10, 1260, 1], [W + 10, 1260, 1], [W + 10, H + 10, 1], [-10, H + 10, 1]], { ...C.cloth, lw: 4 });
  plate(g, 420, 1360, 1.9);
  crumbs(g, 360, 1350, 9);
  const fingers = ct > 1.2 ? Math.min(3, Math.floor((ct - 1.2) * 2.5)) : 0;   // fingers tap the plate, one by one
  pacoHand(g, 700, 1290 - (fingers % 2) * 14, 1.3, .2 + .2 * (fingers % 2), .04);
  g.restore();
  // a single crumb on Paco's fingertip? no: a lonely almond rolls away
  const ax = 380 - 300 * seg(lt, .4, 3.0);
  g.save(); g.translate(ax, 1400); g.rotate(-lt * 6); cel(g, [[-22, 0], [0, -12], [22, 0], [0, 12]], { ...C.almond, so: [-4, -3], lw: 3 }); g.restore();
}
function shotGran(t) {   // 27.5 – 31: grandma's hand with the bitten piece
  const lt = t - T.gran, ct = twos(lt), ht = threes(lt);
  bokeh(g, e, 47, lt * 20);
  const bite = ht > 1.0 ? (ht > 2.0 ? 2 : 1) : 0;
  const bob = bite ? Math.sin(ht * 14) * 6 : 0;
  granHand(g, 560, 1150 + bob, 1.6, .85, -.25);
  bitten(g, 610, 1160 + bob, 1.6, -.3, bite);
  if (bite) crumbs(g, 650, 1450, 7 + bite * 4, ct);
  if (ct > 1.0) { g.save(); g.globalAlpha = seg(ct, 1.0, 1.2); g.font = '700 130px Fredoka'; g.fillStyle = '#ffd23f'; g.strokeStyle = '#2a0a2a'; g.lineWidth = 10; g.textAlign = 'center';
    g.translate(800, 820); g.rotate(.12); g.strokeText('ñam', 0, 0); g.fillText('ñam', 0, 0); if (ct > 2) { g.strokeText('ñam', -380, 240); g.fillText('ñam', -380, 240); } g.restore(); }
}
function shotShock(t) {   // 31 – 34: Paco drained, sad
  const lt = t - T.shock, ct = twos(lt);
  const z = 1 + .12 * eo(seg(lt, 0, .25));
  vgrad(g, 0, 0, W, H, [[0, '#3a2a6a'], [1, '#1a1030']]);
  speedLines(g, Math.floor(lt * 12), { type: 'radial', cx: 540, cy: 1000, col: '#c8b8ff', n: 110, a: .55, r0: 260 });
  g.save(); g.translate(540, 1100); g.scale(z, z); g.translate(-540, -1100);
  paco(g, e, 540, 1000, 1.25, { t: 0, expr: 'shock', brow: -.4, browUp: 18, px: 0, py: 0, colour: { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' } });
  g.restore();
  // a slow tear-drop of sweat falls (move on twos)
  const d = seg(ct, .6, 2.6); cel(g, [[740, 760 + 500 * d, 1], [764, 812 + 500 * d], [752, 840 + 500 * d], [728, 840 + 500 * d], [718, 812 + 500 * d]], { f: '#bfe8ff', s: '#6aaee0', h: '#ffffff', l: '#2a4a7a', so: [-6, -6], ho: [3, 3], lw: 3.5 });
}
function shotMore(t) {   // 34 – 36.2: mom brings three, two vanish instantly
  const lt = t - T.more, ht = threes(lt);
  bokeh(g, e, 21, -lt * 40);
  const inn = eo(seg(ht, 0, .4));
  const offs = [[-130, -20, .8], [130, -20, .8], [0, 70, .8]];
  const took = [ht > 1.1, ht > 1.5];
  cel(g, [[-10, 1260, 1], [W + 10, 1260, 1], [W + 10, H + 10, 1], [-10, H + 10, 1]], { ...C.cloth, lw: 4 });
  const px = 540 - 700 * (1 - inn);
  plate(g, px, 1360, 1.9);
  offs.forEach((o, i) => { if (i < 2 && took[i]) return; turron(g, px - 20 + o[0], 1270 + o[1], 1.9 * o[2], -.05); });
  if (inn < 1) hand(g, px - 560, 1330, 1.3, .3, 0, MOM, { ring: true });
  // whoosh hands
  const g1 = seg(ht, 1.0, 1.3), g2 = seg(ht, 1.4, 1.7);
  if (g1 > 0 && g1 < 1) { granHand(g, 300 - 500 * g1, 1150 - 600 * g1, 1.3, .85, .5); speedLines(g, 3, { type: 'radial', cx: 400, cy: 1250, col: '#ffffff', n: 40, a: .5, r0: 300 }); }
  if (g2 > 0 && g2 < 1) { hand(g, 700 - 200 * g2, 1150 - 700 * g2, 1.3, .85, -.9, MOM, { ring: true, flip: true }); speedLines(g, 5, { type: 'radial', cx: 680, cy: 1250, col: '#ffffff', n: 40, a: .5, r0: 300 }); }
}
function shotLoop(t) {   // 36.2 – 38: same as the opening
  const lt = t - T.loop;
  room(lt + 1.4, 1.06, { look: [-.55, .75] });
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.hands) shotRoom(t);
  else if (t < T.polite) shotHands(t);
  else if (t < T.plan) shotPolite(t);
  else if (t < T.shout) shotPlan(t);
  else if (t < T.win) shotShout(t);
  else if (t < T.dash) shotWindow(t);
  else if (t < T.impact) shotDash(t);
  else if (t < T.empty) over = shotImpact(t) || {};
  else if (t < T.gran) shotEmpty(t);
  else if (t < T.shock) shotGran(t);
  else if (t < T.more) shotShock(t);
  else if (t < T.loop) shotMore(t);
  else shotLoop(t);
  advBadge(g, e, 8, t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
