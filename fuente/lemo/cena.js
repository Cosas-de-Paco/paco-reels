// Reel 35 «La cena de empresa» (Adviento día 15), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, ribbon, mix, rgba, rng, airbrush, vgrad, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines, flare, lamp } from './fx.js';
import { cl, seg, ss, eo, twos, threes, C, BULBS, paco, pacoHand, advBadge, caption, bokeh, plate } from './paco80.js';
import { bubble } from './props34.js';
import { hand } from './props32.js';
import { Q, restPlate, stagePlate, spotlight, mic, pacoMic, boss, menuCard, prawn, chairUp } from './props35.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { micro: 5, hide: 10, impact: 14, spot: 14 + 2 / 24, canta: 17, gusta: 24, tres: 30, ultima: 35 };
const RP = restPlate(1330), SP = stagePlate();
const CAPS = [
  [0, T.micro, '15 de diciembre:\n*cena* de empresa'],
  [T.micro, T.hide, 'el jefe coge\nel *micro*'],
  [T.hide, T.impact, 'y elige\na *alguien*'],
  [T.impact, T.canta, '*todos*\nle miran'],
  [T.canta, T.gusta, 'solo se sabe\n*una*'],
  [T.gusta, T.tres, 'pero le\n*gusta*'],
  [T.tres, T.ultima, '*3:00*\nde la mañana'],
  [T.ultima, DUR, '«¡la\n*última*!»'],
];
const SAY = [
  [5.6, 7.6, 'boss', '¡Este año…'],
  [7.6, 10, 'boss', '…KARAOKE!'],
  [11.4, 13, 'boss', 'Y va a cantar…'],
  [13, 14, 'boss', '¡PACO!'],
  [18.2, 24, 'paco', '♪ Noche de paaaaz ♪'],
  [26.6, 30, 'paco', '♪ ¡Ahora una lenta! ♪'],
  [31.4, 35, 'boss2', 'Que cerramos…'],
  [35.3, 38, 'paco', '¡La última!'],
];
const LBL = { boss: 'JEFE', boss2: 'CAMARERO', paco: '' };

function bang(txt, x, y, size, rot = 0, col = '#ffd23f') {
  g.save(); g.font = `700 ${size}px Fredoka`; g.fillStyle = col; g.strokeStyle = '#2a0a2a'; g.lineWidth = size / 14; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.translate(x, y); g.rotate(rot); g.strokeText(txt, 0, 0); g.fillText(txt, 0, 0); g.restore();
}
function zoomed(z, cx, cy, fn) {
  for (const x of [g, e]) { x.save(); x.translate(cx, cy); x.scale(z, z); x.translate(-cx, -cy); }
  fn(); g.restore(); e.restore();
}
function says(t, pos) {
  for (const [a, b, who, txt] of SAY) {
    if (t < a || t >= b || !pos[who]) continue;
    const p = pos[who]; bubble(g, p[0], p[1], txt, p[2], p[3], { who: who === 'paco' ? 'paco' : 'mama', label: LBL[who], pop: eo(seg(t - a, 0, .15)), fs: p[4] || 58 });
  }
}
function dark(a) { g.fillStyle = `rgba(8,4,18,${a})`; g.fillRect(0, 0, W, H); }
function notes(t, x, y, n = 4, seed = 1) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) { const ph = (t * .6 + i / n) % 1, nx = x + (R() - .5) * 300 + Math.sin(ph * 8 + i) * 40, ny = y - ph * 500;
    g.save(); g.globalAlpha = Math.sin(ph * Math.PI); bang(i % 2 ? '♫' : '♪', nx, ny, 90 + R() * 40, (R() - .5) * .8, BULBS[i % 6]); g.restore(); }
}

function shotDinner(t) {   // 0 – 5: Paco comiendo gambas; acople del micro
  const ct = twos(t), u = threes(t);
  const pii = t > 1.1 && t < 2.6;
  zoomed(1 + .05 * ss(seg(t, 0, T.micro)), 540, 1300, () => {
    g.drawImage(RP.bgC, 0, 0); e.drawImage(RP.bgE, 0, 0);
    if (t > 2.4) { spotlight(g, e, 880, 1000, 120, seg(t, 2.4, 2.8)); boss(g, e, 880, 760, .3, { arm: 1 }); }
    const chew = !pii && t < 2.4 ? Math.floor(u * 4) % 2 : 0;
    paco(g, e, 520, 1010, .98, { t: ct, px: pii ? 0 : t > 2.6 ? .8 : -.1, py: pii ? 0 : t > 2.6 ? -.3 : .7, expr: pii ? 'tense' : t > 2.6 ? 'flat' : (chew ? 'tense' : 'flat'), lid: pii ? .6 : t < 1.1 ? .35 : 0, brow: pii ? -.5 : .1, browUp: pii ? -6 : t > 2.6 ? 12 : 0, blink: pii && t < 1.6 });
    g.drawImage(RP.bgC, 0, 1330, W, H - 1330, 0, 1330, W, H - 1330); e.fillStyle = '#000'; e.fillRect(0, 1330, W, H - 1330);
    plate(g, 520, 1560, 1.1);
    const R = rng(5); for (let i = 0; i < 6; i++) prawn(g, 400 + i * 45 + R() * 20, 1540 + (i % 2) * 30, .8, R() * 2);
    // la mano de Paco con una gamba
    if (t < 1.1) { const up = ss(seg(u, 0, .6)); prawn(g, 700 - 40 * up, 1420 - 180 * up, .9, .4); pacoHand(g, 790 - 40 * up, 1430 - 180 * up, .55, .6, -.3); }
  });
  if (pii) { const sh = Math.sin(t * 90) * 10; bang('¡PIIIII!', 540 + sh, 820, 150, -.06, '#fff3b0');
    g.save(); g.strokeStyle = '#fff3b0'; g.lineWidth = 6; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(880, 760, 80 + k * 50 + (t * 200) % 50, -2.6, -.6); g.stroke(); } g.restore(); }
}
function shotBoss(t) {   // 5 – 10: el jefe en el escenario: ¡karaoke!
  const lt = t - T.micro, ct = twos(lt), ht = threes(lt);
  const kar = t >= 7.6;
  g.drawImage(SP.bgC, 0, 0); e.drawImage(SP.bgE, 0, 0);
  spotlight(g, e, 540, 1600, 380);
  const arm = ss(seg(ht, .1, .5));
  zoomed(1 + .04 * lt + (kar ? .06 * eo(seg(t, 7.6, 7.8)) : 0), 540, 1100, () => boss(g, e, 540, 1180, 1.05, { arm }));
  if (kar) { speedLines(g, Math.floor(lt * 12), { type: 'radial', cx: 540, cy: 1000, col: '#fff3b0', n: 70, a: .35, r0: 520 });
    const R = rng(Math.floor(ht * 8)); for (let i = 0; i < 30; i++) { g.fillStyle = BULBS[i % 6]; g.save(); g.translate(R() * W, (R() * H * .8 + (t - 7.6) * 600 * (.5 + R())) % H); g.rotate(R() * 6); g.fillRect(-10, -5, 20, 10); g.restore(); } }
  says(t, { boss: [540, 700, 760, 900, kar ? 92 : 64] });
}
function shotHide(t) {   // 10 – 14: Paco se esconde tras la carta; el foco le busca
  const lt = t - T.hide, ct = twos(lt), ht = threes(lt);
  const sx = lt < 3.3 ? 540 + 430 * Math.cos(lt * 1.9) : 520 + (1 - eo(seg(lt, 3.3, 3.6))) * 300;
  g.drawImage(RP.bgC, 0, 0); e.drawImage(RP.bgE, 0, 0);
  dark(.5);
  const sink = ss(seg(ht, .2, 1)) * 80;
  const lookX = cl((sx - 520) / 400, -1, 1);
  paco(g, e, 520, 1010 + sink, .98, { t: ct, px: lookX, py: .1, expr: 'tense', brow: -.3, browUp: 14, sweat: seg(lt, .6, 3.5), blink: Math.abs(lt - 1.8) < .06 });
  g.drawImage(RP.bgC, 0, 1330, W, H - 1330, 0, 1330, W, H - 1330); dark(.5); e.fillStyle = '#000'; e.fillRect(0, 1330, W, H - 1330);
  menuCard(g, 520, 1510 + 20 * Math.sin(ht * 30) * (lt > 3 ? 1 : .3), 1.05, .03);
  pacoHand(g, 520 + 300, 1560, .5, .8, 0);
  hand(g, 520 - 300, 1560, .5, .8, 0, C.hood);
  spotlight(g, e, sx, 1450, 230, .6);
  says(t, { boss: [540, 640, 900, 160] });
  if (lt > 3) bang('¡!', 860, 880, 150, .15);
}
function pacoSil() {
  const [tc, tg] = canvas(W, H); paco(tg, null, 520, 1080, 1.2, { expr: 'shock' }); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = '#12081e'; tg.fillRect(0, 0, W, H); return tc;
}
let SIL;
function shotImpact() {
  g.fillStyle = '#f8f4ff'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 540, cy: 1050, col: '#1a0e2a', n: 120, a: 1, r0: 150 });
  SIL = SIL || pacoSil(); g.drawImage(SIL, 0, 0);
  return { expo: 1.1 };
}
function shotSpot(t) {   // 14.1 – 17: en el foco; ojos en la oscuridad
  const lt = t - T.spot, ct = twos(lt);
  g.fillStyle = '#07040e'; g.fillRect(0, 0, W, H);
  spotlight(g, e, 540, 1800, 520, 1.2);
  const z = 1 + .1 * eo(seg(lt, 0, .3));
  zoomed(z, 540, 1100, () => paco(g, e, 540, 1150, 1.25, { t: 0, expr: 'shock', brow: -.4, browUp: 18, colour: { f: '#fff0dc', s: '#d0a090', h: '#ffffff', l: '#5a2a26' }, sweat: seg(ct, .3, 2.5) }));
  const R = rng(9);
  for (let i = 0; i < 12; i++) { const x = (i % 2 ? 60 + R() * 200 : 820 + R() * 200), y = 600 + R() * 1200, on = lt > i * .12, bl = Math.abs(((lt + i * .37) % 2.2) - 1.1) < .05;
    if (!on) continue; g.fillStyle = '#fff8e0';
    for (const dx of [-22, 22]) { g.beginPath(); g.ellipse(x + dx, y, 14, bl ? 2 : 18, 0, 0, TAU); g.fill(); }
    lamp(null, e, x, y, 20, '#fff0c0', .4); }
}
function stageSing(t, z, o, seed, sway = 0) {
  g.drawImage(SP.bgC, 0, 0); e.drawImage(SP.bgE, 0, 0);
  spotlight(g, e, 540, 1700, 460);
  zoomed(z, 540, 1150, () => { g.save(); g.translate(540, 1500); g.rotate(sway); g.translate(-540, -1500);
    paco(g, e, 540, 1150, 1.3, { t: twos(t), ...o }); pacoMic(g, 540, 1150, 1.3, Math.sin(threes(t) * 6)); g.restore(); });
}
function shotSing(t) {   // 17 – 24: canta (mal) «Noche de paz»
  const lt = t - T.canta, ct = twos(lt), ht = threes(lt);
  const crack = t > 21 && t < 22.4;
  stageSing(lt, 1 + .02 * lt, { expr: 'shock', blink: t < 21, lid: t >= 21 ? .3 : 0, brow: .5, browUp: -4, sweat: seg(lt, 0, 3) }, 1, Math.sin(ht * 2.5) * .03);
  notes(lt, 540, 900, 5, 3);
  says(t, { paco: [540, 620, 600, 760, 62] });
  if (t > 18.2) for (let k = 0; k < 3; k++) { g.save(); g.strokeStyle = 'rgba(255,240,200,.7)'; g.lineWidth = 6; g.beginPath(); g.arc(680, 1460, 80 + k * 50 + (lt * 160) % 50, -.9, .5); g.stroke(); g.restore(); }
  if (crack) { // copa que se raja
    g.save(); g.translate(200, 1620);
    cel(g, [[-70, -120], [70, -120], [50, 20], [0, 40], [-50, 20]], { f: 'rgba(220,240,255,.5)', l: '#e8f4ff', lw: 5 });
    g.fillStyle = '#e8f4ff'; g.fillRect(-6, 40, 12, 120); g.fillRect(-60, 156, 120, 12);
    g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.beginPath(); g.moveTo(-30, -120); g.lineTo(-5, -60); g.lineTo(-25, -30); g.lineTo(10, 10); g.stroke(); g.restore();
    bang('¡crac!', 260, 1360, 120, -.12);
  }
}
function shotGusta(t) {   // 24 – 30: se viene arriba
  const lt = t - T.gusta, ct = twos(lt), ht = threes(lt);
  bokeh(g, e, 71, Math.sin(lt) * 120);
  for (let k = 0; k < 3; k++) { const a = -1.2 + k * 1.2 + Math.sin(lt * 1.5 + k) * .4; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = rgba(BULBS[k * 2], .18);
    g.beginPath(); g.moveTo(540, -20); g.lineTo(540 + Math.sin(a) * 2200 - 160, 2200); g.lineTo(540 + Math.sin(a) * 2200 + 160, 2200); g.fill(); g.restore(); }
  const singing = Math.floor(ht * 2) % 2 === 0 || t > 26.6;
  zoomed(1.0, 540, 1200, () => { g.save(); g.translate(540, 1600); g.rotate(Math.sin(ht * 3) * .05); g.translate(-540, -1600);
    paco(g, e, 540, 1200, 1.5, { t: ct, expr: singing ? 'shock' : 'flat', iris: 1, glint: lt < 2.4 ? seg(lt, .2, .8) : 0, brow: .6, browUp: -6, px: .2, py: -.3 });
    pacoMic(g, 540, 1200, 1.5, Math.sin(ht * 6)); g.restore(); });
  notes(lt, 540, 1000, 6, 7);
  says(t, { paco: [540, 640, 600, 780, 60] });
  if (lt < 2.4) flare(e, 540 - 80 * 1.5 - 20, 1200 - 30, .5 * seg(lt, .2, .8), '#ffffff', { ghosts: false, streak: 600 });
}
function shotTres(t) {   // 30 – 38: las 3:00, local vacío, sillas en las mesas
  const lt = t - T.tres, ct = twos(lt), ht = threes(lt);
  const last = t >= T.ultima, off = t > 37.1;
  g.drawImage(RP.bgC, 0, 0); e.drawImage(RP.bgE, 0, 0);
  for (const [x, y] of [[110, 1150], [430, 1190], [750, 1150], [1010, 1190]]) chairUp(g, x, y, .9);
  dark(off ? .92 : .62);
  if (off) { e.fillStyle = '#000'; e.fillRect(0, 0, W, H); }
  spotlight(g, e, 540, 1250, 240);
  const z = last ? 1.6 + .1 * seg(lt, 5, 8) : 1;
  zoomed(z, 540, 950, () => {
    paco(g, e, 540, 850, .62, { t: ct, expr: last ? 'flat' : (Math.floor(ht * 2) % 2 ? 'shock' : 'tense'), lid: last ? .1 : .45, brow: last ? .6 : .2, glint: last ? seg(t, 35.4, 35.8) : 0, sweat: last ? 0 : .6, px: last ? .5 : 0 });
    pacoMic(g, 540, 850, .62, Math.sin(ht * 6));
  });
  if (!last) { // reloj 3:00 y la mano del camarero con las llaves
    g.save(); g.translate(190, 760); g.rotate(-.06);
    cel(g, [[-140, -80, 1], [140, -80, 1], [140, 80, 1], [-140, 80, 1]], { f: '#1a1a24', l: '#000', lw: 5 });
    g.font = '700 110px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff4a5a'; g.fillText(Math.floor(lt * 2) % 2 ? '3:00' : '3 00', 0, 8); g.restore();
    lamp(null, e, 190, 768, 90, '#ff4a5a', .5);
    const sl = eo(seg(lt, .8, 1.4));
    hand(g, -200 + 480 * sl, 1560, .9, .7, 0, { f: '#1a1a24', s: '#0a0a10', h: '#3a3a4a', l: '#000000' }); // mano del camarero (desde la izquierda)
    g.save(); g.translate(-200 + 480 * sl + 150, 1520); g.strokeStyle = C.gold.f; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 34, 0, TAU); g.stroke();
    for (const [dx, a] of [[0, .3], [10, 1.1]]) { g.save(); g.rotate(a); cel(g, [[30, -8, 1], [110, -8, 1], [110, 10, 1], [30, 10, 1]], { ...C.gold, lw: 3 }); g.restore(); } g.restore();
    if (lt > 1.5 && Math.floor(ht * 3) % 2) bang('clinc', 330, 1380, 80, -.1, '#ffd23f');
    notes(lt, 540, 700, 3, 11);
  }
  says(t, { boss2: [420, 1260, 120, 1500, 56], paco: [540, 620, 600, 750, 80] });
  if (off) { g.save(); g.font = '700 60px Fredoka'; g.fillStyle = 'rgba(255,255,255,.75)'; g.textAlign = 'center'; g.fillText('clic', 860, 1500); g.restore(); }
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.micro) shotDinner(t);
  else if (t < T.hide) shotBoss(t);
  else if (t < T.impact) shotHide(t);
  else if (t < T.spot) over = shotImpact(t) || {};
  else if (t < T.canta) shotSpot(t);
  else if (t < T.gusta) shotSing(t);
  else if (t < T.tres) shotGusta(t);
  else shotTres(t);
  advBadge(g, e, 15, t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
