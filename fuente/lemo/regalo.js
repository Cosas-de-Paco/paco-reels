// Reel 33 «Envolver un regalo» (Adviento día 9), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, ribbon, mix, rgba, rng, airbrush, vgrad, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines, flare, lamp } from './fx.js';
import { cl, seg, ss, eo, twos, threes, C, BULBS, salonPlate, paco, pacoHand, advBadge, caption, bokeh } from './paco80.js';
import { hand } from './props32.js';
import { K, box, paperRoll, tapeRoll, catHead, catPaw, shard } from './props33.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { celo: 5, gap: 11, face: 17, tape: 19, proud: 22.5, twitch: 25.5, impact: 28, burst: 28 + 2 / 24, shock: 31.5, loop: 34 };
const { bgC, bgE } = salonPlate();
const CAPS = [
  [0, T.celo, '9 de diciembre:\ntoca *envolver*'],
  [T.celo, T.gap, 'el celo no tiene\n*principio*'],
  [T.gap, T.face, 'el papel\nno *llega*'],
  [T.face, T.proud, 'plan B:\nmás *celo*'],
  [T.proud, T.twitch, 'ha quedado\n*perfecto*'],
  [T.twitch, T.impact, 'un momento…\n¿y el *gato*?'],
  [T.impact, T.loop, '¡estaba\n*dentro*!'],
  [T.loop, DUR, 'otra vez\na *empezar*'],
];

function zoomed(z, cx, cy, fn) {
  for (const x of [g, e]) { x.save(); x.translate(cx, cy); x.scale(z, z); x.translate(-cx, -cy); }
  fn(); g.restore(); e.restore();
}
function bang(txt, x, y, size, rot = 0, col = '#ffd23f') {
  g.save(); g.font = `700 ${size}px Fredoka`; g.fillStyle = col; g.strokeStyle = '#2a0a2a'; g.lineWidth = size / 14; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.translate(x, y); g.rotate(rot); g.strokeText(txt, 0, 0); g.fillText(txt, 0, 0); g.restore();
}
// Paco detrás de la mesa; delante, la caja (drawBox) y el rollo de papel desenrollándose
function room(lt, z, pacoO, drawBox, unroll = true) {
  const cx = 560, cy = 1250;
  zoomed(z, cx, cy, () => {
    g.drawImage(bgC, 0, 0); e.drawImage(bgE, 0, 0);
    paco(g, e, 650, 1010, .98, { t: twos(lt), ...pacoO });
    g.drawImage(bgC, 0, 1330, W, H - 1330, 0, 1330, W, H - 1330); e.fillStyle = '#000'; e.fillRect(0, 1330, W, H - 1330);
    drawBox();
    if (unroll) {
      const u = threes(lt), drop = eo(seg(u, 0, .3)), roll = eo(seg(u, .35, 1.6));
      const rx = 1010 - 560 * roll, ry = 1300 + 420 * drop - (u > .3 && u < .5 ? 30 * Math.sin((u - .3) / .2 * Math.PI) : 0);
      paperRoll(g, rx, ry, 70, -roll * 9, u > .35 ? 1090 : rx);
    }
  });
}
function shotOpen(t) {   // 0 – 5: el rollo cae y se desenrolla; Paco coge el celo
  const ct = twos(t), u = threes(t);
  const look = ct < .35 ? [.6, -.2] : ct < 1.7 ? [.7 - 1.1 * seg(ct, .35, 1.6), .8] : ct < 3 ? [-.7, .6] : [.6, .7];
  room(t, 1 + .05 * ss(seg(t, 0, T.celo)), { px: look[0], py: look[1], expr: 'flat', brow: .1, blink: Math.abs(ct - 2.4) < .06 },
    () => box(g, e, 300, 1490, .85, {}));
  // celo encima de la mesa; la mano de Paco va a por él
  const grab = ss(seg(u, 3.2, 4.1)), lift = ss(seg(u, 4.1, 4.8));
  const tx = 860, ty = 1460 - 120 * lift;
  tapeRoll(g, null, tx, ty, .17, 0);
  if (grab > 0) pacoHand(g, tx + 60 + 340 * (1 - grab), ty + 10, .5, .3, -.1);
}
function shotCelo(t) {   // 5 – 11: la uña da vueltas buscando el principio
  const lt = t - T.celo, ct = twos(lt), ht = threes(lt);
  bokeh(g, e, 61, -lt * 25);
  const cx = 540, cy = 1180;
  hand(g, 150, 1330, 1.25, .55, -.35, C.hood);
  tapeRoll(g, e, cx, cy, 1, ct * .9);
  const found = lt > 4.3, snap = lt > 4.9;
  let tip;
  if (!found) { const th = -Math.PI / 2 + .55 * Math.sin(ht * 7) + .25; tip = [cx + 304 * Math.cos(th), cy + 304 * Math.sin(th)]; }
  else { const pull = ss(seg(lt, 4.3, 4.9)); tip = [cx + 120 + 200 * pull, cy - 330 - 260 * pull]; }
  const rot = -.75, s = .95;
  // tira de celo que sale (y se rompe)
  if (found && !snap) { g.save(); g.fillStyle = K.tape; g.beginPath(); g.moveTo(cx + 60, cy - 296); g.lineTo(cx + 150, cy - 290); g.lineTo(tip[0] + 10, tip[1] + 10); g.lineTo(tip[0] - 30, tip[1]); g.fill(); g.restore(); }
  pacoHand(g, tip[0] + s * 112 * Math.cos(rot), tip[1] + s * 112 * Math.sin(rot), s, .1, rot);
  if (snap) { g.save(); g.translate(tip[0] - 10, tip[1] + 4); g.rotate(.4); g.fillStyle = 'rgba(255,246,214,.8)'; g.strokeStyle = '#fff'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(-14, -8); g.lineTo(16, -4); g.lineTo(0, 16); g.closePath(); g.fill(); g.stroke(); g.restore();
    bang('¡ras!', 300, 820, 150, -.15); }
  if (!found && ct > .6) {   // marcas de rascar
    g.save(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 5; const R = rng(Math.floor(lt * 8));
    for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + (R() - .5) * 1.4; g.beginPath(); g.arc(cx, cy, 330 + k * 16, a - .12, a + .12); g.stroke(); } g.restore();
  }
  if (lt > 2.8 && !found) bang('¿?', 820, 820, 140, .15, '#fff3b0');
  if (found && !snap) bang('¡ahí!', 760, 760, 130, .12);
}
function shotGap(t) {   // 11 – 17: visto desde arriba: los dos lados del papel no se tocan
  const lt = t - T.gap, ht = threes(lt);
  g.fillStyle = C.cloth.f; g.fillRect(0, 0, W, H);
  const bx0 = 290, bx1 = 790, by0 = 880, by1 = 1480;
  const slip = lt > 3.7 && lt < 4.5;
  const fL = ss(seg(ht, .2, 1.2)), fR = slip ? 1 - eo(seg(lt, 3.7, 3.95)) : ss(seg(ht, .5, 1.5)) * (lt < 4.5 ? 1 : 1);
  const trem = lt > 1.6 ? Math.sin(ht * 50) * 6 : 0;
  // hoja por debajo (lo que asoma fuera de la caja)
  const outL = (1 - fL) * 210, outR = (1 - fR) * 210;
  cel(g, [[bx0 - outL, by0 - 40, 1], [bx1 + outR, by0 - 40, 1], [bx1 + outR, by1 + 40, 1], [bx0 - outL, by1 + 40, 1]], { ...K.paper, lw: 4, clipFn: (g) => starsBig(g) });
  cel(g, [[bx0, by0, 1], [bx1, by0, 1], [bx1, by1, 1], [bx0, by1, 1]], { ...K.card, so: [-10, -10], lw: 4.5 });
  line(g, [[bx0 + 40, (by0 + by1) / 2], [bx1 - 40, (by0 + by1) / 2]], K.card.s, 6);
  const wL = 230 * fL + trem, wR = 230 * fR - trem;
  if (wL > 2) cel(g, [[bx0, by0 - 40, 1], [bx0 + wL, by0 - 40, 1], [bx0 + wL, by1 + 40, 1], [bx0, by1 + 40, 1]], { ...K.paper, so: [12, 0], lw: 4.5, clipFn: (g) => starsBig(g) });
  if (wR > 2) cel(g, [[bx1 - wR, by0 - 40, 1], [bx1, by0 - 40, 1], [bx1, by1 + 40, 1], [bx1 - wR, by1 + 40, 1]], { ...K.paper, so: [-12, 0], lw: 4.5, clipFn: (g) => starsBig(g) });
  // manos tirando de los bordes
  const my = 1200;
  hand(g, bx0 + wL - 70, my - 10, 1.0, .8, 0, C.hood);
  if (!slip) pacoHand(g, bx1 - wR + 80, my + 10, 1.0, .2, 0);
  else pacoHand(g, bx1 + 200 + 200 * seg(lt, 3.7, 4.0), my + 10, 1.0, 1, 0);
  // cota
  if (lt > 2.2 && lt < 3.7) {
    const gx0 = bx0 + wL, gx1 = bx1 - wR, yy = 1000;
    g.save(); g.strokeStyle = '#fff3b0'; g.lineWidth = 6; g.beginPath(); g.moveTo(gx0 - 60, yy); g.lineTo(gx1 + 60, yy); g.stroke();
    for (const [x, d] of [[gx0, 1], [gx1, -1]]) { g.beginPath(); g.moveTo(x, yy); g.lineTo(x - d * 22, yy - 14); g.lineTo(x - d * 22, yy + 14); g.closePath(); g.fillStyle = '#fff3b0'; g.fill(); }
    g.restore();
    bang('2 cm', 540, 900, 120, -.05);
  }
  if (slip) bang('¡fsss!', 860, 1650, 120, .1);
  if (lt > 4.6) bang('grrr', 260, 1680, 110, -.12, '#ff8a6a');
}
function starsBig(gg) { const R = rng(5); for (let y = 760; y < 1620; y += 80) for (let x = ((y / 80) % 2) * 40; x < W; x += 80) {
  const r = 14, a = R() * TAU, P = []; for (let i = 0; i < 10; i++) { const aa = a + i / 10 * TAU, rr = i % 2 ? r * .45 : r; P.push([x + Math.cos(aa) * rr, y + Math.sin(aa) * rr, 1]); }
  gg.fillStyle = '#ffd95a'; gg.fill(path(P)); } }
const R4 = (x0, y0, x1, y1) => [[x0, y0, 1], [x1, y0, 1], [x1, y1, 1], [x0, y1, 1]];
function shotFace(t) {   // 17 – 19: ojos, brillo del plan
  const lt = t - T.face, ct = twos(lt);
  LWK.k = .6;
  bokeh(g, e, 33, 0);
  paco(g, e, 540, 1240, 3.4, { t: ct, px: -.3 + (ct > 1.1 ? .5 : 0), py: .2, lid: .34, brow: .9, browUp: -10, expr: 'tense', glint: ct > 1.2 ? seg(ct, 1.2, 1.6) : 0 });
  LWK.k = 1;
  if (ct > 1.2) flare(e, 540 - 80 * 3.4 - 20, 1240 - 60, .5 * seg(ct, 1.2, 1.6), '#ffffff', { ghosts: false, streak: 600 });
}
function shotTape(t) {   // 19 – 22.5: celo, celo y más celo
  const lt = t - T.tape, ht = threes(lt), n = Math.min(22, Math.floor(ht * 7));
  vgrad(g, 0, 0, W, H, [[0, '#ff9a3c'], [1, '#c8333e']]);
  speedLines(g, Math.floor(lt * 12), { type: 'radial', cx: 540, cy: 1300, col: '#fff3b0', n: 110, a: .6, r0: 360 });
  const sh = (ht * 7) % 1 < .3 ? 8 : 0;
  box(g, e, 500 + sh, 1420, 2.0, { wrap: 1, gap: 40, crinkle: 14, tapes: n });
  // la mano estampa cada tira
  const R = rng(29); let px = 0, py = 0; for (let i = 0; i < Math.max(1, n); i++) { px = -150 + R() * 360; py = -160 + R() * 270; R(); R(); }
  pacoHand(g, 500 + px * 2 + 160, 1420 + py * 2 + 20, .9, (ht * 7) % 1 < .4 ? 1 : .2, -.1);
  const words = ['¡ras!', '¡ras!', '¡riiip!', '¡ras!'];
  bang(words[n % 4], n % 2 ? 260 : 820, n % 2 ? 900 : 960, 120, n % 2 ? -.15 : .12);
}
function wrapped(hop = 0, sk = 0) { return () => { g.save(); g.translate(300, 1490 - hop); g.rotate(sk); g.translate(-300, -1490); box(g, e, 300, 1490, .85, { wrap: 1, gap: 40, crinkle: 14, tapes: 22, bow: 1 }); g.restore(); }; }
function shotProud(t) {   // 22.5 – 28: Paco orgulloso… y la caja se mueve
  const lt = t - T.proud, ct = twos(lt), ht = threes(lt);
  const tw = t >= T.twitch, tl = t - T.twitch;
  const hop = tw ? Math.abs(Math.sin(ht * 6)) * (tl > 1.7 ? 40 : 18) * (Math.floor(ht * 2) % 2 ? 1 : 0) : 0;
  const sk = tw ? Math.sin(ht * 20) * (tl > 1.7 ? .08 : .03) : 0;
  room(lt, 1.04, tw ? { px: -.7, py: .8, expr: tl > 1.7 ? 'shock' : 'flat', brow: -.3, browUp: 12, sweat: seg(tl, .3, 2.5) } : { blink: true, expr: 'flat', brow: -.4, browUp: 10 },
    wrapped(hop, sk), false);
  if (!tw) { const sp = Math.sin(Math.PI * seg(lt, .2, 1.4)); if (sp > 0) flare(e, 300 + 60 * .85 * 1.04, 1490 - 175 * .85, .35 * sp, '#ffe6a0', { ghosts: false, streak: 360 });
    if (ct > .3) bang('✓', 860, 1520, 150, .1, '#7dff8a'); }
  if (tw && tl > .6) { g.save(); g.font = '700 70px Fredoka'; g.fillStyle = '#fff8ec'; g.strokeStyle = '#2a1424'; g.lineWidth = 5; g.textAlign = 'center';
    g.beginPath(); g.roundRect(70, 1150, 230, 110, 40); g.fill(); g.stroke(); g.fillStyle = '#2a1424'; g.fillText('miau', 185, 1230); g.restore(); }
  if (tw && tl > 1.2) bang('?', 470, 1290, 130, .2, '#fff3b0');
}
function catBurst(gg, lt) {   // el gato sale por arriba de la caja
  const rise = eo(seg(lt, 0, .35));
  catPaw(gg, 160, -150 - 60 * rise, .9, .35, eo(seg(lt, .1, .4)));
  catHead(gg, null, 40, -150 - 150 * rise, .95, { lid: lt > .9 ? .42 : 0, pupil: lt > .9 ? 1 : .6, blink: Math.abs(lt - 2.3) < .08, mouth: lt < .9 ? 'open' : 'flat', rot: -.08 });
  for (let i = 0; i < 6; i++) shard(gg, -140 + i * 60, -150 + (i % 2) * 14, .9, i, 40 + i);
}
function shotImpact() {
  g.fillStyle = '#f8f4ff'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 540, cy: 1100, col: '#1a0e2a', n: 120, a: 1, r0: 140 });
  const [tc, tg] = canvas(W, H); box(tg, null, 520, 1450, 2.0, { wrap: 1 }); tg.save(); tg.translate(520, 1450); tg.scale(2, 2); catPaw(tg, 160, -210, .9, .35, 1); tg.restore();
  tg.globalCompositeOperation = 'source-in'; tg.fillStyle = '#12081e'; tg.fillRect(0, 0, W, H);
  g.drawImage(tc, 0, 0);
  return { expo: 1.1 };
}
function shotBurst(t) {   // 28.1 – 31.5
  const lt = t - T.burst, ct = twos(lt), ht = threes(lt);
  const sh = Math.max(0, 1 - lt * 2.5) * 20;
  g.save(); g.translate(Math.sin(lt * 70) * sh, Math.cos(lt * 55) * sh);
  bokeh(g, e, 47, lt * 20);
  // primero el gato (por detrás del borde delantero de la caja)
  g.save(); g.translate(520, 1450); g.scale(2, 2); catBurst(g, ct); g.restore();
  box(g, e, 520, 1450, 2.0, { wrap: 1, gap: 40, crinkle: 14, tapes: 22 });
  g.restore();
  // trozos de papel volando
  const R = rng(8);
  if (lt > .12) for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (R() - .5) * 2.4, v = 900 + R() * 600, tt = threes(lt);
    shard(g, 560 + Math.cos(a) * v * tt, 1250 + Math.sin(a) * v * tt + 900 * tt * tt, 1.1, tt * 6 + i, 60 + i); }
  if (ct > .2) bang('¡MIAU!', 400, 640, 150, -.06, '#ffd23f');
}
function shotShock(t) {   // 31.5 – 34
  const lt = t - T.shock, ct = twos(lt);
  const z = 1 + .12 * eo(seg(lt, 0, .25));
  vgrad(g, 0, 0, W, H, [[0, '#3a2a6a'], [1, '#1a1030']]);
  speedLines(g, Math.floor(lt * 12), { type: 'radial', cx: 540, cy: 1000, col: '#c8b8ff', n: 110, a: .55, r0: 260 });
  g.save(); g.translate(540, 1100); g.scale(z, z); g.translate(-540, -1100);
  paco(g, e, 540, 1000, 1.25, { t: 0, expr: 'shock', brow: -.4, browUp: 18, colour: { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' } });
  g.restore();
  // un trozo de celo pegado en la frente
  g.save(); g.translate(430, 820); g.rotate(-.3); g.fillStyle = K.tape; g.fillRect(-70, -20, 140, 40); g.strokeStyle = '#fff'; g.lineWidth = 3; g.strokeRect(-70, -20, 140, 40); g.restore();
  const d = seg(ct, .6, 2.4); cel(g, [[760, 760 + 500 * d, 1], [784, 812 + 500 * d], [772, 840 + 500 * d], [748, 840 + 500 * d], [738, 812 + 500 * d]], { f: '#bfe8ff', s: '#6aaee0', h: '#ffffff', l: '#2a4a7a', so: [-6, -6], ho: [3, 3], lw: 3.5 });
}
function shotLoop(t) {   // 34 – 38: el gato, feliz en la caja vacía; papel nuevo
  const lt = t - T.loop, ct = twos(lt);
  room(lt, 1.05, { px: -.6, py: .7, expr: 'tense', brow: -.3, browUp: 6, sweat: seg(ct, .5, 3) },
    () => {
      for (let i = 0; i < 5; i++) shard(g, 120 + i * 150, 1780 - (i % 2) * 40, .9, i * 1.3, 80 + i);
      box(g, e, 300, 1490, .85, { open: 1, cat: (gg) => catHead(gg, null, 50, -230, .62, { lid: .5, blink: Math.abs(ct - 2.2) < .1, rot: .06 }) });
    });
  if (ct > 2.6) { g.save(); g.font = '700 60px Fredoka'; g.fillStyle = '#ffb0d0'; g.textAlign = 'center'; g.fillText('♥', 420, 1140 - 40 * seg(ct, 2.6, 3.6)); g.restore(); }
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.celo) shotOpen(t);
  else if (t < T.gap) shotCelo(t);
  else if (t < T.face) shotGap(t);
  else if (t < T.tape) shotFace(t);
  else if (t < T.proud) shotTape(t);
  else if (t < T.impact) shotProud(t);
  else if (t < T.burst) over = shotImpact(t) || {};
  else if (t < T.shock) shotBurst(t);
  else if (t < T.loop) shotShock(t);
  else shotLoop(t);
  advBadge(g, e, 9, t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
