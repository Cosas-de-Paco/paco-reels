// Reel 47 «Ensayo de las uvas» (30 dic 2026), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines } from './fx.js';
import { seg, ss, eo, twos, threes, C, salonPlate, paco, pacoHand, caption } from './paco80.js';
import { bubble } from './props34.js';
import { mamaHand } from './props38.js';
import { tele, confetti } from './props42.js';
import { uva, grapePlate, cheeks, clockScreen, bellBadge, pip } from './props47.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { tv: 5.0, cuar: 6.5, camp: 9.5, crunch: 16.6, stuck: 16.9, feliz: 22.1, relief: 28.0, again: 33.0 };
const BELLS = Array.from({ length: 12 }, (_, k) => 10.0 + 1.1 * k);   // campanadas 1..12 (la 12 en 22.1)
const bellsAt = t => BELLS.filter(b => t >= b).length;
const bellFlash = t => { const b = [...BELLS].reverse().find(x => t >= x); return b === undefined ? 0 : Math.max(0, 1 - (t - b) / .45); };
const { bgC, bgE } = salonPlate();
const TOP = 1330;
const CAPS = [
  [0, T.tv, '30 de diciembre:\nensayo de las *uvas*'],
  [T.tv, T.camp, 'primero,\nlos *cuartos*'],
  [T.camp, T.crunch, 'una uva por\n*campanada*'],
  [T.crunch, T.feliz, 'la uva 7:\ncon *pepitas*'],
  [T.feliz, T.relief, 'campanada 12:\nle quedan *cinco*'],
  [T.relief, T.again, 'y esto era\nel *ensayo*'],
  [T.again, DUR, 'ensayo\nnúmero *dos*'],
];
const SAY = [
  [1.0, 3.7, 'mama', 'Ensayamos con\nlas de la tele'],
  [7.7, 9.4, 'mama', '¡Que son\nlos cuartos!'],
  [22.4, 24.6, 'mama', '¡Feliz año!'],
  [29.3, 32.8, 'mama', 'Muy bien. Mañana,\nlas de verdad'],
  [34.4, 37.8, 'mama', '¡Otra vez, desde\nlos cuartos!'],
];
const DRAINED = { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' };
const RED = { f: '#f4a0a0', s: '#c06a80', h: '#ffd4d4', l: '#5a2030' };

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
    e.fillStyle = '#000'; e.fillRect(p[0] - 400, p[1] - 140, 800, 280);
    bubble(g, p[0], p[1], txt, p[2], p[3], { who: 'mama', pop: eo(seg(t - a, 0, .15)), fs: 56 });
  }
}
function table() { g.drawImage(bgC, 0, TOP, W, H - TOP, 0, TOP, W, H - TOP); e.fillStyle = '#000'; e.fillRect(0, TOP, W, H - TOP); }
// Paco con mofletes: o.ck = hinchazón extra (0..1.6)
function pacoP(px, py, s, o) {
  paco(g, e, px, py, s, o);
  if (o.ck) cheeks(g, px, py, s, o.ck, o.colour || C.skin, e);
}
function scene(z, cx, cy, px, py, s, o, extra) {
  zoomed(z, cx, cy, () => {
    g.drawImage(bgC, 0, 0); e.drawImage(bgE, 0, 0);
    pacoP(px, py, s, o);
    table();
    if (extra) extra();
  });
}
const shake = (t, t0, amp = 16, d = .35) => { const k = seg(t, t0, t0 + d); return k > 0 && k < 1 ? Math.sin(t * 90) * amp * (1 - k) : 0; };
const PLX = 660, PLY = 1600;   // plato de uvas en el plano general
function smallTele(t, o = {}) {
  tele(g, e, 210, 1560, .6, { show: 'num', num: '', flash: o.flash || 0 });
  clockScreen(g, e, 210, 1560, .6, { min: o.min ?? 59.6, flash: o.flash || 0 });
}
// mamá planta el plato: mano desde arriba a la izquierda sujetando el borde izquierdo
function plant(t, t0, n, x = PLX, y = PLY) {
  const land = t0 + .55, fall = ss(seg(t, t0, land));
  const yy = 1240 + (y - 1240) * fall * fall;
  grapePlate(g, x, yy + (t > land && t < land + .2 ? 8 : 0), .85, n);
  const out = ss(seg(threes(t), land + .45, land + 1.2));
  if (t < land + 1.2) mamaHand(g, x - 230 - 70 - 420 * out, yy - 10 - 160 * out, .8, t < land + .3 ? .55 : .2, .1 - .3 * out);
  return land;
}

function shot1(t) {   // 0 – 5: mamá planta las 12 uvas delante de Paco; la tele con el reloj
  const ct = twos(t), u = threes(t);
  const o = t < .55 ? { expr: 'smile', brow: .2, browUp: 6, px: .2, py: .8, glint: .6 } :
    t < 1.0 ? { expr: 'shock', brow: -.3, browUp: 18, px: .2, py: .9 } :
    t < 3.8 ? { expr: 'smile', brow: -.1, browUp: 8, px: -.7, py: .5, blink: t > 2.9 && t < 3.0 } :
    { expr: 'smile', brow: .3, lid: .15, px: .3, py: .9, glint: seg(t, 3.8, 4.2) };
  scene(1 + .04 * seg(t, 0, T.tv), 540 + shake(t, .55, 18), 1150, 540, 1010, .98, { t: ct, ...o }, () => {
    smallTele(t, { min: 59.2 + .3 * seg(t, 0, 5) });
    plant(t, 0, 12);
    if (t > 3.9) { const r = eo(seg(u, 3.9, 4.5)), hx = 1120 - 280 * r, hy = 1560 - 20 * r - 120 * ss(seg(u, 4.6, 5));
      if (t > 4.6) uva(g, hx - 100 * .75, hy, .9);
      pacoHand(g, hx, hy, .75, t > 4.5 ? .3 : .9, -.08); }
  });
  if (t > .55 && t < 1.1) bang('¡CLONC!', 820, 1330, 100, -.1);
  says(t, { mama: [400, 680, 120, 1000] });
}
function shotTV(t) {   // 5 – 6.5: la tele: los cuartos
  const lt = t - T.tv, fl = Math.max(0, Math.sin(lt * 7.5)) * .7;
  zoomed(1, 540, 960, () => {
    g.drawImage(bgC, 0, 0); e.drawImage(bgE, 0, 0);
    g.fillStyle = 'rgba(20,10,40,.45)'; g.fillRect(0, 0, W, H);
    tele(g, e, 600, 1120, 1.85, { show: 'num', num: '', flash: fl });
    clockScreen(g, e, 600, 1120, 1.85, { min: 59.8, flash: fl });
  });
  const dd = Math.floor(lt * 2.6) % 2 ? 'DANG' : 'DING';
  bang(dd, 300 + (dd === 'DANG' ? 460 : 0), 1720, 120, dd === 'DANG' ? .1 : -.1, '#fff3b0');
}
// primer plano de Paco (boca en pantalla ≈ 540, 1290)
function closeUp(o, extra) {
  scene(1.75, 540 + (o.sx || 0), 980 + (o.sy || 0), 540, 1010, .98, o, extra);
}
// una uva entrando en la boca a la hora a (llega en a): mano desde la derecha
function feed(t, a, lead = .5) {
  const k = ss(seg(threes(t), a - lead, a)), back = ss(seg(threes(t), a + .1, a + .45));
  if (t < a - lead || back >= 1) return false;
  const mx = 540, my = 1150;
  const hx = mx + 110 + (1 - k) * 460 + back * 460, hy = my + 10 + (1 - k) * 260 + back * 260;
  if (t < a) uva(g, hx - 100 * .7, hy, .9);
  pacoHand(g, hx, hy, .7, t < a ? .3 : .8, -.1);
  return true;
}
function shot2(t) {   // 6.5 – 9.5: se come una en los cuartos; mamá le riñe
  const lt = t - T.cuar, ct = twos(lt);
  const ate = t > 7.2;
  const o = !ate ? { expr: 'smile', brow: .2, browUp: 8, px: .6, py: .6, glint: .5 } :
    t < 7.7 ? { expr: 'puff', brow: .3, browUp: 4, lid: .2, px: 0, py: 0, ck: .2 } :
    { expr: 'puff', brow: -.4, browUp: 22, px: -.8, py: -.7, ck: .2, sweat: seg(t, 7.9, 9) };
  closeUp({ t: ct, ...o, sx: shake(t, 7.7, 12) }, () => feed(t, 7.2, .6));
  if (t > 7.25 && t < 7.7) bang('¡GLUP!', 820, 900, 110, .1, '#7dff8a');
  says(t, { mama: [430, 575, 80, 300] });
}
function shot3(t) {   // 9.5 – 16.6: una uva por campanada; los mofletes crecen
  const lt = t - T.camp, ct = twos(lt), n = bellsAt(t), fl = bellFlash(t);
  const eaten = BELLS.slice(0, 5).filter(b => t >= b).length;   // uvas de las campanadas 1-5
  const o = { expr: n ? 'puff' : 'smile', brow: .2 - .1 * eaten, browUp: 6 + eaten * 3, px: .5 * Math.sin(t * 3), py: .5, ck: .2 + .22 * eaten, lid: .1 * eaten,
    sweat: seg(t, 13, 16), colour: eaten >= 4 ? RED : undefined };
  closeUp({ t: ct, ...o, sx: Math.sin(t * 30) * 6 * fl }, () => { for (const b of BELLS.slice(0, 6)) feed(t, b); });
  bellBadge(g, e, Math.max(n, 1), fl);
  if (n && fl > .2) bang('¡DONG!', 220, 760, 100, -.12, '#fff3b0');
}
function shotCrunch(t) {   // 16.6 – 16.9: la uva 7, con pepitas
  g.fillStyle = '#fff6ec'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 540, cy: 1250, col: '#2a0e1a', n: 130, a: 1, r0: 300 });
  const [tc, tg] = canvas(W, H);
  tg.save(); tg.translate(540, 980); tg.scale(1.75, 1.75); tg.translate(-540, -980);
  paco(tg, null, 540, 1010, .98, { expr: 'tense', brow: -.6, browUp: 20 }); cheeks(tg, 540, 1010, .98, 1.3);
  tg.restore();
  tg.globalCompositeOperation = 'source-in'; tg.fillStyle = '#12081e'; tg.fillRect(0, 0, W, H);
  g.drawImage(tc, 0, 0);
  bang('¡CRUNCH!', 540, 1660, 190, -.08, '#ff6a6a');
  return { expo: 1.1 };
}
function shot4(t) {   // 16.9 – 22.1: atascado masticando pepitas; las campanadas siguen
  const lt = t - T.stuck, ct = twos(lt), n = bellsAt(t), fl = bellFlash(t);
  const chew = Math.abs(Math.sin(threes(t) * 7));
  const o = { t: ct, expr: 'puff', brow: -.6, browUp: 18, px: .7, py: -.5 + .2 * Math.sin(t * 2), ck: 1.25 + .12 * chew, lid: .15, sweat: seg(t, 17, 18.5) * 1,
    colour: t > 19 ? DRAINED : RED, sy: -chew * 10 };
  closeUp(o, () => {
    // pepitas que salen disparadas
    for (const a of [17.4, 18.6, 20.1]) if (t > a && t < a + .5) { const k = seg(t, a, a + .5); pip(g, 640 + 380 * k, 1150 - 200 * k + 300 * k * k, 1.4, k * 8); }
  });
  for (const a of [17.4, 18.6, 20.1]) if (t > a && t < a + .4) bang('¡PTU!', 860, 1100, 90, .12, '#ffffff');
  bellBadge(g, e, n, fl);
  if (fl > .2) bang('¡DONG!', 220, 760, 100, -.12, '#fff3b0');
}
function shot5(t) {   // 22.1 – 28: ¡Feliz año! Quedan cinco: se las mete todas
  const lt = t - T.feliz, ct = twos(lt), u = threes(t);
  const TIP = 25.6, GONE = 26.4;
  const o = t < TIP ? { expr: 'puff', brow: -.5, browUp: 20, px: -.6, py: .9, ck: 1.2, sweat: 1, colour: DRAINED } :
    t < 27.2 ? { expr: 'puff', brow: -.6, browUp: 24, px: 0, py: 0, ck: t < GONE ? 1.2 : 1.6, sweat: 1, colour: RED } :
    { expr: 'tense', brow: .2, browUp: 10, px: 0, py: .3, lid: .25, sweat: 1 };
  const sx = shake(t, T.feliz, 22) + shake(t, 27.2, 18);
  scene(1, 540 + sx, 1150, 540, 1010, .98, { t: ct, ...o }, () => {
    smallTele(t, { min: 60, flash: .5 + .5 * Math.sin(t * 8) });
    const lift = ss(seg(u, 24.8, TIP)), down = ss(seg(u, GONE + .1, GONE + .7));
    const k = lift * (1 - down);
    const x = PLX + (560 - PLX) * k, y = PLY + (1180 - PLY) * k;
    g.save(); g.translate(x, y); g.rotate(-.5 * lift * (1 - down)); g.translate(-x, -y);
    grapePlate(g, x, y, .85, t < GONE ? 5 : 0);
    g.restore();
    if (t > 24.4 && t < GONE + 1) { const r = eo(seg(u, 24.4, 24.8)); pacoHand(g, x + 250 + 500 * (1 - r), y + 20, .75, .4, -.1 - .3 * k); }
    confetti(g, e, lt, 50);
  });
  if (t > GONE - .2 && t < GONE + .3) bang('¡ÑAM!', 820, 900, 120, .1, '#ffd23f');
  if (t > 27.2 && t < 27.8) bang('¡GLUP!', 820, 900, 130, -.1, '#7dff8a');
  says(t, { mama: [400, 680, 120, 1000] });
}
function shot6(t) {   // 28 – 33: alivio… y era el ensayo
  const lt = t - T.relief, ct = twos(lt);
  const o = t < 29.4 ? { t: ct, expr: 'smile', brow: .4, browUp: 6, px: 0, py: .2, glint: seg(t, 28.2, 28.6), sweat: 1 } :
    t < 30.6 ? { t: ct, expr: 'flat', brow: .2, browUp: 6, px: -.8, py: -.6 } :
    { t: ct, expr: 'shock', brow: -.4, browUp: 22, px: -.8, py: -.6, colour: DRAINED, sweat: seg(t, 30.8, 32) };
  closeUp({ ...o, sx: shake(t, 30.6, 14) });
  says(t, { mama: [430, 575, 80, 300] });
}
function shot7(t) {   // 33 – 38: mamá planta otras 12 uvas. Como al principio.
  const lt = t - T.again, ct = twos(lt);
  const land = T.again + .55;
  const o = t < land ? { expr: 'tense', brow: -.2, browUp: 12, px: .2, py: .8, colour: DRAINED } :
    t < 36.4 ? { expr: 'shock', brow: -.4, browUp: 20, px: .2, py: .9, colour: DRAINED, sweat: 1 } :
    { expr: 'smile', brow: .5, browUp: 2, lid: .3, px: -.5, py: .5, colour: DRAINED, sweat: 1, glint: .3 };
  scene(1 + .04 * seg(t, T.again, DUR), 540 + shake(t, land, 18), 1150, 540, 1010, .98, { t: ct, ...o }, () => {
    smallTele(t, { min: 59.2 });
    plant(t, T.again, 12);
  });
  if (t > land && t < land + .55) bang('¡CLONC!', 820, 1330, 100, -.1);
  says(t, { mama: [400, 680, 120, 1000] });
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.tv) shot1(t);
  else if (t < T.cuar) shotTV(t);
  else if (t < T.camp) shot2(t);
  else if (t < T.crunch) shot3(t);
  else if (t < T.stuck) over = shotCrunch(t) || {};
  else if (t < T.feliz) shot4(t);
  else if (t < T.relief) shot5(t);
  else if (t < T.again) shot6(t);
  else shot7(t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
