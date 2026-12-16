// Reel 38 «Volver a casa por Navidad» (Adviento día 18), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, vgrad, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines, flare } from './fx.js';
import { cl, seg, ss, eo, twos, threes, C, paco, advBadge, caption } from './paco80.js';
import { phoneFront, phoneEar, bubble } from './props34.js';
import { sock } from './props37.js';
import { BED, bedroomPlate, stationPlate, suitcase, pileItem, tupper, mamaHand, pressHands, gift } from './props38.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { planA: 5.5, pof: 9.6, burst: 9.6 + 2 / 24, planB: 11.5, ring: 17.5, ear: 18.7, station: 24, llena: 27.5, plan2: 31.5, boing: 36.2, burst2: 36.2 + 2 / 24 };
const ROOM = bedroomPlate(), STA = stationPlate();
const CAPS = [
  [0, T.planA, '18 de diciembre:\nmaleta para *casa*'],
  [T.planA, T.planB, 'plan A:\n*aplastar*'],
  [T.planB, T.ring, 'plan B:\nfuera *ropa*'],
  [T.ring, T.station, 'llama *mamá*'],
  [T.station, T.llena, '4 días después:\nla *estación*'],
  [T.llena, T.plan2, 'mamá *llena*\nla maleta'],
  [T.plan2, DUR, 'plan A:\n*otra* vez'],
];
const SAY = [
  [18.9, 21.0, 'mama', '¡Hijo, tráete\nla maleta vacía!'],
  [21.1, 22.4, 'paco', '¿Vacía?\n¿Por qué?'],
  [22.5, 24.0, 'mama', '¡Para los\ntuppers!'],
  [25.0, 27.2, 'mama', '¡Que allí\nno comes bien!'],
  [34.5, 36.1, 'mama', '¡Y las\ncroquetas!'],
];
const DRAINED = { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' };
const PX = 540, PY = 760, PS = .85, SX = 540, SY = 1330;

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
    const p = pos[who] || pos.mama;
    e.fillStyle = '#000'; e.fillRect(p[0] - 360, p[1] - 130, 720, 260);
    bubble(g, p[0], p[1], txt, p[2], p[3], { who, pop: eo(seg(t - a, 0, .15)), fs: 56 });
  }
}
// escena general: fondo, Paco detrás, primer término (cama / andén), maleta, y lo que vaya encima
function scene(plate, z, po, so, extra, under) {
  zoomed(z, 540, 1150, () => {
    g.drawImage(plate.bgC, 0, 0); e.drawImage(plate.bgE, 0, 0);
    paco(g, e, PX, PY, PS, po);
    if (under) under();
    g.drawImage(plate.fgC, 0, 0);
    e.fillStyle = '#000'; e.fillRect(0, BED, W, H - BED);
    suitcase(g, e, SX, SY, 1, so);
    if (extra) extra();
  });
}
function shotImpact(txt, col = '#12081e') {
  g.fillStyle = '#f8f4ff'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 540, cy: 1150, col: '#1a0e2a', n: 120, a: 1, r0: 160 });
  g.save(); g.font = '700 230px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.translate(540, 1150); g.rotate(-.08); g.fillText(txt, 0, 0); g.restore();
  return { expo: 1.1 };
}
// cierre de la tapa: valor de «open» para una lista de tramos [t0, t1, de, a]
function lidAt(t, keys) {
  let v = keys[0][2];
  for (const [a, b, from, to] of keys) { if (t >= a) v = from + (to - from) * eo(seg(t, a, b)); }
  return v;
}
// rebote al abrirse de golpe (pasa de 1 y vuelve)
const boing = (t, a) => t < a ? 0 : 1 + .12 * Math.sin((t - a) * 18) * Math.exp(-(t - a) * 5);

function shot1(t) {   // 0 – 5.5: la tapa no cierra, dos veces
  const ct = twos(t), u = threes(t);
  let open = lidAt(u, [[0, .2, 1, 1], [.25, .85, 1, .05], [2.9, 3.4, .9, .05]]);
  if (u >= 1.25 && u < 2.9) open = Math.min(.9 * boing(t, 1.25), 1.1);
  if (u >= 3.9) open = Math.min(1.05 * boing(t, 3.9), 1.15);
  const press = (u > .75 && u < 1.25) || (u > 3.3 && u < 3.9);
  const o = t < 1.3 ? { expr: 'tense', brow: -.2, py: .9, px: 0 } : t < 2.8 ? { expr: 'shock', brow: -.2, browUp: 14, py: .7 } :
    t < 4 ? { expr: 'tense', brow: -.5, browUp: 4, py: .9 } : { expr: 'flat', brow: .3, lid: .35, py: .9, sweat: seg(ct, 4.2, 5.4) };
  scene(ROOM, 1 + .04 * seg(t, 0, T.planA), { t: ct, ...o }, { open, pile: 1 }, () => {
    if (press) pressHands(g, 380, 700, 1200, .55, 1000, Math.sin(t * 50) * 3);
    if (t > 1.25 && t < 2.2) bang('¡BOING!', 790, 1000, 110, .12);
    if (t > 3.9 && t < 4.8) bang('¡BOING!', 300, 1000, 120, -.12);
  });
}
function shotA(t) {   // 5.5 – 9.6: aplastar con todo el peso, la cremallera avanza
  const lt = t - T.planA, ct = twos(lt), u = threes(lt);
  const purple = ss(seg(lt, .4, 3.6));
  const col = { f: mix(C.skin.f, '#c890d8', purple), s: mix(C.skin.s, '#8a5aa8', purple), h: C.skin.h, l: C.skin.l };
  const zip = ss(seg(u, .6, 3.8)) * .92;
  const shake = Math.sin(t * 55) * 5 * (.3 + purple);
  scene(ROOM, 1.04 + .08 * ss(seg(lt, 0, 4.1)), { t: ct, expr: 'puff', colour: col, brow: -.5, browUp: 6 + 10 * purple, lid: .25 * purple, py: .9, sweat: seg(ct, 2, 4) },
    { open: .03 + .02 * Math.sin(t * 40), pile: 1, zip }, () => {
      pressHands(g, 380 , 700, 1200, .55, 1000, shake);
      if (lt > 1 && lt < 3.8 && Math.floor(u * 4) % 2) bang('rrrrr', 700, 1500, 70, .08, '#fff3b0');
    });
}
// cosas que salen volando: [índice de PILE, t0, destino x, y, giro]
const FLY1 = [[2, 9.65, 600, 720, .3], [5, 9.65, 120, 560, -2], [4, 9.7, 980, 640, 2.5], [8, 9.75, 220, 900, -1.5]];
const FLY2 = [[9, 11.8, -200, 500, -2], [6, 12.2, 1250, 560, 2.4], [5, 12.6, -200, 760, -2.6], [3, 13.0, 1260, 820, 2], [2, 13.4, -220, 620, -2.2], [1, 13.8, 1260, 680, 2.6], [0, 14.2, -220, 880, -2.4]];
const PILE_POS = [[-228, 1270], [190, 1280], [-38, 1260], [-161, 1180], [114, 1180], [-19, 1140], [228, 1160], [-247, 1140], [38, 1070], [-114, 1060]];
const PILE_IT = [[-240, -60, 'jersey', 1], [200, -50, 'jeans', 2], [-40, -80, 'shirt', 3], [-170, -150, 'hood', 4], [120, -150, 'gift', '#3aa86a'], [-20, -190, 'jersey', 5], [240, -170, 'shirt', 6], [-260, -190, 'gift', '#4a7ad8'], [40, -260, 'gift', '#e8404a'], [-120, -270, 'jeans', 7]];
function flying(t, list, dur) {
  for (const [i, a, x1, y1, r1] of list) {
    if (t < a) continue;
    const u = seg(t, a, a + dur), x0 = SX + PILE_POS[i][0], y0 = PILE_POS[i][1];
    const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - 380 * Math.sin(u * Math.PI);
    pileItem(g, PILE_IT[i], x, y, .9, r1 * u);
  }
}
function shotBurst(t) {   // 9.7 – 11.5: la cremallera revienta, un calcetín en la cara
  const lt = t - T.burst, ct = twos(lt);
  const on = lt > .45;
  scene(ROOM, 1.1 - .04 * eo(seg(lt, 0, .4)), { t: ct, expr: 'shock', brow: -.3, browUp: 16, py: .3, blink: on && lt > 1.2 && lt < 1.3 }, { open: Math.min(1.1, boing(t, T.burst)), pile: 1 }, () => {
    flying(t, FLY1.filter(f => f[0] !== 2), .5);
    const su = seg(lt, 0, .45);
    sock(g, 520 + 90 * su, 1150 - 420 * su, .9 + .1 * su, 2.6 - 2.3 * su);
    if (lt < 1.2) bang('¡POF!', 800, 1020, 120, .12);
  }, null);
}
function shotB(t) {   // 11.5 – 17.5: fuera ropa, cierra, clic
  const lt = t - T.planB, ct = twos(lt), u = threes(lt);
  const gone = FLY2.filter(f => t >= f[1]).map(f => f[0]);
  const items = PILE_IT.map((_, i) => i).filter(i => !gone.includes(i));
  const open = lidAt(threes(t), [[0, 0, 1, 1], [14.9, 15.4, 1, 0]]);
  const zip = ss(seg(threes(t), 15.5, 16.2));
  const clic = t > 16.25;
  const o = t < 14.6 ? { expr: Math.floor(u * 2.5) % 2 ? 'tense' : 'flat', brow: -.2, py: .9 } : !clic ? { expr: 'tense', brow: -.4, py: .9 } : { expr: 'smile', brow: .5, browUp: 8, lid: .2, glint: seg(t, 16.3, 16.7) };
  scene(ROOM, 1.02, { t: ct, ...o }, { open, pile: 1 - .3 * seg(t, 11.8, 14.6), items, zip }, () => {
    flying(t, FLY2, .6);
    if (t > 14.9 && t < 15.5) pressHands(g, 380, 700, 1200, .55, 1000, 0);
    if (clic && t < 17.1) bang('¡clic!', 790, 1000, 110, .12, '#7dff8a');
  });
}
function shotRing(t) {   // 17.5 – 18.7: suena el móvil
  const lt = t - T.ring;
  g.drawImage(ROOM.bgC, 0, 0); g.fillStyle = 'rgba(10,6,24,.55)'; g.fillRect(0, 0, W, H);
  speedLines(g, Math.floor(lt * 12), { type: 'radial', cx: 540, cy: 1150, col: '#ff9ac0', n: 90, a: .35, r0: 420 });
  const jr = Math.sin(lt * 60) * .04;
  phoneFront(g, e, 540, 1150, 1.7, jr, { ring: Math.sin(lt * 12) * .5 + .5 });
  bang('riiing', 830, 760, 100, .15, '#fff3b0');
}
function shotEar(t) {   // 18.7 – 24: «tráete la maleta vacía»
  const lt = t - T.ear, ct = twos(lt);
  const o = t < 21.0 ? { expr: 'smile', brow: .4, lid: .2, px: -.3 } : t < 22.5 ? { expr: 'flat', brow: .6, browUp: 10, px: -.3 } :
    { expr: 'shock', brow: -.3, browUp: 18, colour: t > 22.8 ? DRAINED : undefined };
  zoomed(1 + .03 * seg(lt, 0, 5.3) + (t > 22.5 ? .06 * eo(seg(t, 22.5, 22.8)) : 0), 540, 1250, () => {
    g.drawImage(ROOM.bgC, 0, 0); e.drawImage(ROOM.bgE, 0, 0);
    paco(g, e, 540, 1200, 1.25, { t: ct, ...o }); phoneEar(g, 540, 1200, 1.25);
  });
  says(t, { mama: [440, 650, 820, 1200], paco: [440, 650, 520, 1000] });
}
// mamá mete tuppers: un viaje cada STEP s desde t0
const M0 = 24.4, STEP = .45, NT = 14;
function shotStation(t) {   // 24 – 31.5: andén, mamá llena la maleta
  const lt = t - T.station, ct = twos(lt), u = threes(t);
  const k = Math.max(0, Math.floor((u - M0) / STEP)), ph = ((u - M0) / STEP) % 1;
  const tups = Math.min(NT, u < M0 ? 0 : k + (ph > .5 ? 1 : 0));
  const o = t < 26 ? { expr: 'smile', brow: .3, lid: .2, py: .9 } : t < 28 ? { expr: 'flat', brow: .2, browUp: 6, py: .9 } : t < 29.8 ? { expr: 'tense', brow: -.3, browUp: 10, py: .9, sweat: seg(ct, 4, 5.8) } :
    { expr: 'shock', brow: -.4, browUp: 18, py: .6, colour: DRAINED };
  scene(STA, 1 + .05 * seg(lt, 0, 7.5), { t: ct, ...o }, { open: 1, pile: 0, items: [], tups }, () => {
    if (u >= M0 && k < NT) {   // la mano entra con un tupper, lo suelta y sale
      const go = ph < .5 ? eo(ph * 2) : 1 - ss((ph - .5) * 2);
      const row = Math.floor(k / 3), ty = SY - 70 - row * 88 - 40;
      mamaHand(g, -260 + 560 * go, ty - 30, .62, .4, .1, ph < .5 ? k : -1);
    }
    if (tups > 0) bang('x' + tups, 880, 1060, 90 + tups * 4, .1, '#7dff8a');
  });
  says(t, { mama: [440, 1520, 40, 1200] });
}
function shot2(t) {   // 31.5 – 38: aplastar otra vez, «¡y las croquetas!», la tapa revienta
  const lt = t - T.plan2, ct = twos(lt), u = threes(lt);
  if (t >= T.boing && t < T.burst2) return shotImpact('¡BOING!');
  const after = t >= T.burst2;
  const purple = after ? 0 : ss(seg(lt, .3, 2));
  const col = { f: mix(C.skin.f, '#c890d8', purple), s: mix(C.skin.s, '#8a5aa8', purple), h: C.skin.h, l: C.skin.l };
  const zip = ss(seg(u, .3, 1.9));
  const clic = t > 33.5;
  const o = after ? { expr: 'shock', brow: -.4, browUp: 20, colour: DRAINED, py: .2 } : !clic ? { expr: 'puff', colour: col, brow: -.5, browUp: 12, lid: .2, py: .9 } :
    t < 35.2 ? { expr: 'smile', brow: .5, browUp: 8, lid: .2, glint: seg(t, 33.6, 34) } : { expr: 'shock', brow: -.2, browUp: 14, px: -.6, py: .4 };
  const shake = clic ? 0 : Math.sin(t * 55) * 6;
  scene(STA, after ? 1.1 : 1.04, { t: ct, ...o }, { open: after ? Math.min(1.1, boing(t, T.burst2)) : .03 + .02 * Math.sin(t * 40), pile: 0, items: [], tups: NT, zip: after ? 0 : zip }, () => {
    if (!clic) pressHands(g, 380, 700, 1200, .55, 1000, shake);
    if (clic && t < 34.2) bang('¡clic!', 790, 1000, 110, .12, '#7dff8a');
    if (t > 34.3 && !after) {   // mamá pone un tupper más encima
      const go = eo(seg(threes(t), 34.3, 34.9)), back = ss(seg(threes(t), 35.3, 35.9));
      if (t > 34.9) tupper(g, 540, 1105, 1, -.05, 1);
      mamaHand(g, -260 + 640 * go - 700 * back, 1080, .62, .4, .05, t < 34.9 ? 1 : -1);
    }
    if (after) {   // tuppers por los aires
      const R = rng(12), lt2 = t - T.burst2;
      for (let i = 0; i < 9; i++) { const vx = (R() - .5) * 1400, vy = -900 - R() * 700, x = 540 + vx * lt2, y = 1150 + vy * lt2 + 1300 * lt2 * lt2;
        tupper(g, x, y, .9, (R() - .5) * 8 * lt2, i); }
    }
  });
  if (!after) says(t, { mama: [440, 1520, 40, 1150] });
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.planA) shot1(t);
  else if (t < T.pof) shotA(t);
  else if (t < T.burst) over = shotImpact('¡POF!') || {};
  else if (t < T.planB) shotBurst(t);
  else if (t < T.ring) shotB(t);
  else if (t < T.ear) shotRing(t);
  else if (t < T.station) shotEar(t);
  else if (t < T.plan2) shotStation(t);
  else over = shot2(t) || {};
  advBadge(g, e, 18, t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
