// Reel 37 «La báscula de diciembre» (Adviento día 17), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, vgrad } from './cel.js';
import { makePost } from './post.js';
import { speedLines, flare } from './fx.js';
import { cl, seg, ss, eo, twos, threes, C, paco, pacoHand, advBadge, caption, turron } from './paco80.js';
import { bubble } from './props34.js';
import { bathPlate, floorPlate, lcd, scaleTop, hoodieBall, sock, watch, battery } from './props37.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { hit: 5, kilos: 5 + 2 / 24, pacoShock: 6.6, planA: 9, planB: 15, planC: 21, turron: 28, hit2: 31, peor: 31 + 2 / 24, shock2: 32.2, pilas: 33.5 };
const BATH = bathPlate(), FLOOR = floorPlate();
const CAPS = [
  [0, T.hit, '17 de diciembre:\ntoca *báscula*'],
  [T.kilos, T.planA, '*+4* kilos\nen diciembre'],
  [T.planA, T.planB, 'plan A:\nmete *barriga*'],
  [T.planB, T.planC, 'plan B:\nfuera *todo*'],
  [T.planC, T.turron, 'plan C:\n*negociar*'],
  [T.turron, T.hit2, 'para el disgusto:\n*turrón*'],
  [T.peor, T.pilas, '*85,2*'],
  [T.pilas, DUR, 'problema\n*resuelto*'],
];
const SAY = [
  [21.2, 23.6, 'Venga, bonita.\n¿Lo dejamos en 80?'],
  [24.6, 26.6, '¿Y si te cambio\nlas pilas?'],
];
const DRAINED = { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' };
const PANEL = 1240, GUT = 22, SX = 540, SY = 1650, SS = .8;

function bang(txt, x, y, size, rot = 0, col = '#ffd23f') {
  g.save(); g.font = `700 ${size}px Fredoka`; g.fillStyle = col; g.strokeStyle = '#2a0a2a'; g.lineWidth = size / 14; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.translate(x, y); g.rotate(rot); g.strokeText(txt, 0, 0); g.fillText(txt, 0, 0); g.restore();
}
function clip(y0, y1, fn) {
  for (const x of [g, e]) { x.save(); x.beginPath(); x.rect(0, y0, W, y1 - y0); x.clip(); }
  fn(); g.restore(); e.restore();
}
function zoomed(z, cx, cy, fn) {
  for (const x of [g, e]) { x.save(); x.translate(cx, cy); x.scale(z, z); x.translate(-cx, -cy); }
  fn(); g.restore(); e.restore();
}
// viñeta de arriba: Paco en el baño mirando a la báscula
function top(z, o, py = 880, s = .9, extra) {
  clip(0, PANEL, () => zoomed(z, 540, 900, () => {
    g.drawImage(BATH.bgC, 0, 0); e.drawImage(BATH.bgE, 0, 0);
    paco(g, e, 540, py, s, o);
    if (extra) extra();
  }));
}
// viñeta de abajo: la báscula desde arriba
function bottom(o, extra) {
  clip(PANEL + GUT, H, () => {
    g.drawImage(FLOOR, 0, 0);
    scaleTop(g, e, SX, SY, SS, o);
    if (extra) extra();
  });
  g.fillStyle = '#14081e'; g.fillRect(0, PANEL, W, GUT); e.fillStyle = '#000'; e.fillRect(0, PANEL, W, GUT);
}
const spin = t => { const R = rng(Math.floor(t * 8) + 7); return (50 + R() * 49).toFixed(1).replace('.', ','); };
const blinkOn = (t, f = 3) => (t * f) % 1 < .62 ? 1 : .15;

function shotStep(t) {   // 0 – 5: se sube a la báscula, los números bailan
  const ct = twos(t), u = threes(t);
  const feet = ss(seg(u, .25, 1.1));
  const tense = ct > 1.2;
  top(1 + .05 * ss(seg(t, 0, T.hit)), { t: ct, px: .05, py: .95, expr: tense ? 'tense' : 'flat', brow: tense ? -.3 : .1, browUp: tense ? 10 : 0, lid: tense ? 0 : .3, sweat: seg(ct, 1.8, 4.6) });
  const text = t < 1.2 ? '' : t < 4.2 ? spin(t) : '84,7';
  bottom({ text, on: t < 1.2 ? 0 : t < 4.2 ? 1 : blinkOn(t), feet, toes: t > 1.3 && t < 4.2 ? (Math.sin(t * 18) > 0 ? 1 : 0) : 0 });
  if (t > 1.3 && t < 4.2) bang('bip', 820, 1420, 80, .12, '#fff3b0');
}
function shotImpact(txt) {
  g.fillStyle = '#f8f4ff'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 540, cy: 1100, col: '#1a0e2a', n: 120, a: 1, r0: 160 });
  g.save(); g.font = '700 340px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#12081e'; g.fillText(txt, 540, 1120); g.restore();
  return { expo: 1.1 };
}
function bigLcd(lt, text, seed) {   // la pantalla a pantalla completa
  const sh = Math.max(0, 1 - lt * 2.5) * 22;
  g.save(); g.translate(Math.sin(lt * 70) * sh, Math.cos(lt * 55) * sh);
  vgrad(g, 0, 0, W, H, [[0, '#c8d0e4'], [1, '#8a96b8']]);
  speedLines(g, Math.floor(lt * 12) + seed, { type: 'radial', cx: 540, cy: 1120, col: '#ff6a5a', n: 100, a: .45, r0: 520 });
  const pop = 1 + .2 * (1 - eo(seg(lt, 0, .3)));
  g.save(); g.translate(540, 1120); g.scale(pop, pop); g.translate(-540, -1120);
  lcd(g, e, 540, 1120, 960, 400, text, 1);
  g.restore();
  flare(e, 760, 1000, .5 * (1 - seg(lt, 0, 1.2)), '#ff8a7a', { ghosts: false, streak: 600 });
  g.restore();
}
function shotKilos(t) {   // 5.1 – 9: 84,7 y Paco sin color
  if (t < T.pacoShock) return bigLcd(t - T.kilos, '84,7', 0);
  const lt = t - T.pacoShock, ct = twos(lt);
  const z = 1 + .1 * eo(seg(lt, 0, .25)) + .03 * seg(lt, .25, 2.4);
  vgrad(g, 0, 0, W, H, [[0, '#3a2a6a'], [1, '#1a1030']]);
  speedLines(g, Math.floor(lt * 12), { type: 'radial', cx: 540, cy: 1100, col: '#c8b8ff', n: 110, a: .55, r0: 260 });
  zoomed(z, 540, 1150, () => paco(g, e, 540, 1200, 1.3, { t: 0, expr: 'shock', brow: -.4, browUp: 18, colour: DRAINED }));
  const d = seg(ct, .3, 2.2); cel(g, [[290, 940 + 500 * d, 1], [314, 992 + 500 * d], [302, 1020 + 500 * d], [278, 1020 + 500 * d], [268, 992 + 500 * d]], { f: '#bfe8ff', s: '#6aaee0', h: '#ffffff', l: '#2a4a7a', so: [-6, -6], ho: [3, 3], lw: 3.5 });
}
function shotPlanA(t) {   // 9 – 15: aguanta la respiración
  const lt = t - T.planA, ct = twos(lt);
  const hold = lt > .5 && lt < 4.6, purple = ss(seg(lt, .5, 4.2));
  const col = { f: mix(C.skin.f, '#c890d8', purple), s: mix(C.skin.s, '#8a5aa8', purple), h: C.skin.h, l: C.skin.l };
  const o = lt < .5 ? { expr: 'tense', brow: -.2 } : hold ? { expr: 'puff', colour: col, brow: -.5, browUp: 6 + 10 * purple, lid: .2 * purple, sweat: seg(ct, 2.5, 4.5) }
    : { expr: 'shock', brow: .2, browUp: 4, lid: .45, sweat: 1 };
  const shake = hold ? Math.sin(t * 60) * 4 * purple : 0;
  top(1.06 + .08 * ss(seg(lt, 0, 4.6)), { t: ct, px: 0, py: .9, ...o }, 880 + shake);
  const text = lt < 3.2 ? '84,7' : '84,6';
  bottom({ text, on: lt > 3.2 && lt < 3.8 ? blinkOn(lt, 6) : 1, feet: 1 });
  if (lt > 3.3 && lt < 4.8) bang('-100 g', 790, 1440, 96, .1, '#7dff8a');
  if (lt > 4.6 && lt < 5.8) bang('¡fuuu!', 830, 760, 110, -.12, '#fff3b0');
}
// ropa que vuela: [t0, t1, dibujo, destino x, y, escala, rot final]
const THROW = [
  [15.3, 16.1, 'hoodie', 190, 1430, .55, .4],
  [17.1, 17.8, 'sock', 910, 1420, .7, 1.2],
  [18.6, 19.2, 'watch', 930, 1800, .8, -.7],
];
function thrown(t) {
  for (const [a, b, kind, x1, y1, s1, r1] of THROW) {
    if (t < a) continue;
    const u = seg(t, a, b), x0 = 540, y0 = 1000;
    const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - 520 * Math.sin(u * Math.PI), s = .9 + (s1 - .9) * u, r = r1 * u + (u < 1 ? u * 6 : 0);
    if (kind === 'hoodie') hoodieBall(g, x, y, s, r); else if (kind === 'sock') sock(g, x, y, s, r); else watch(g, e, x, y, s, r);
  }
}
function shotPlanB(t) {   // 15 – 21: fuera ropa, reloj, calcetines
  const lt = t - T.planB, ct = twos(lt);
  const vest = t > 15.5;
  const o = t < 16.6 ? { expr: 'tense', brow: -.3, browUp: 8 } : t < 18.2 ? { expr: 'flat', brow: .3, lid: .2, py: .9 } : t < 19.5 ? { expr: 'tense', brow: -.5, browUp: 4 } : { expr: 'flat', brow: .4, glint: seg(t, 19.5, 19.9), px: .2 };
  top(1.02, { t: ct, py: .9, vest, ...o, blink: Math.abs(t - 17.0) < .06 });
  const text = t < 16.6 ? '84,6' : t < 19.5 ? '84,5' : '84,4';
  const fresh = [16.6, 19.5].some(k => t > k && t < k + .5);
  bottom({ text, on: fresh ? blinkOn(t, 6) : 1, feet: 1 });
  thrown(t);
  if (t > 16.7 && t < 17.6) bang('-100 g', 790, 1440, 96, .1, '#7dff8a');
  if (t > 18.3 && t < 19.0) bang('¿¡0 g!?', 760, 1440, 96, .1, '#ff6a6a');
  if (t > 19.6 && t < 20.6) bang('-100 g', 790, 1440, 96, .1, '#7dff8a');
}
function shotPlanC(t) {   // 21 – 28: negocia con la báscula
  const lt = t - T.planC, ct = twos(lt);
  const no = t > 23.7 && t < 24.6, ja = t > 26.7;
  const o = t < 23.7 ? { expr: 'smile', brow: .5, browUp: 10, lid: .25, px: .1, py: .9 } : no ? { expr: 'shock', brow: -.3, browUp: 16, py: .9 } :
    t < 26.7 ? { expr: 'smile', brow: .3, browUp: 6, py: .9, sweat: seg(t, 25, 26.6) } : { expr: 'shock', colour: DRAINED, brow: -.4, browUp: 18, py: .9 };
  top(1 + .04 * seg(lt, 0, 7), { t: ct, vest: true, ...o }, 980, .82, () => {
    for (const [a, b, txt] of SAY) if (t >= a && t < b) bubble(g, 470, 660, txt, 520, 960, { who: 'paco', pop: eo(seg(t - a, 0, .15)), fs: 54 });
  });
  const text = no ? 'NO' : ja ? 'JAJA' : '84,4';
  bottom({ text, on: no || ja ? blinkOn(t, 4) : 1, feet: 1, col: no || ja ? '#ff3a3a' : undefined });
  if (no) bang('¡!', 860, 1000, 150, .15);
  if (ja && t < 27.6) bang('¿¡!?', 860, 1000, 150, .15);
}
function shotTurron(t) {   // 28 – 31: turrón para el disgusto, y se vuelve a subir
  const lt = t - T.turron, ct = twos(lt), u = threes(lt);
  const bite = Math.floor(u * 2.5) % 2;
  const up = seg(u, 2.2, 2.8);
  top(1.06, { t: ct, vest: true, expr: up > 0 ? 'tense' : (bite ? 'puff' : 'smile'), lid: up > 0 ? 0 : .6, brow: .4, py: up > 0 ? .9 : -.1 }, 880, .9, () => {
    if (up < 1) turron(g, 640, 880 + 150 * .9 + (bite ? 10 : 30), .55, -.3);
    const R = rng(Math.floor(u * 8)); g.fillStyle = '#efd6a2';
    for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(560 + R() * 160, 1040 + R() * 160 + ((u * 300) % 60), 7 + R() * 6, 0, TAU); g.fill(); }
  });
  const feet = ss(seg(u, 2.2, 2.8));
  bottom({ text: feet > .9 ? spin(t) : '', on: feet > .9 ? 1 : 0, feet });
  if (lt < 1.6) bang('ñam', 850, 820, 100, .12, '#fff3b0');
}
function shotPeor(t) {   // 31.1 – 33.5: 85,2
  if (t < T.shock2) return bigLcd(t - T.peor, '85,2', 5);
  const lt = t - T.shock2;
  vgrad(g, 0, 0, W, H, [[0, '#6a1a3a'], [1, '#1a0820']]);
  speedLines(g, Math.floor(lt * 12) + 3, { type: 'radial', cx: 540, cy: 1100, col: '#ffb0c8', n: 110, a: .55, r0: 260 });
  zoomed(1.12 + .04 * seg(lt, 0, 1.3), 540, 1150, () => paco(g, e, 540, 1200, 1.3, { t: 0, vest: true, expr: 'shock', brow: -.4, browUp: 20, colour: DRAINED }));
  g.fillStyle = '#efd6a2'; for (const [x, y] of [[470, 1420], [600, 1440], [540, 1470]]) { g.beginPath(); g.arc(x, y, 12, 0, TAU); g.fill(); }
}
function shotPilas(t) {   // 33.5 – 38: le quita las pilas
  const lt = t - T.pilas, ct = twos(lt), u = threes(lt);
  const pull = ss(seg(u, .6, 1.6)), off = seg(t, 35.0, 35.5), feet = ss(seg(u, 2.6, 3.2));
  const happy = t > 35.6;
  top(1.02 + .04 * seg(lt, 0, 4.5), { t: ct, vest: true, expr: happy ? 'smile' : 'tense', brow: happy ? .5 : -.3, browUp: happy ? 8 : 4, py: .9, lid: happy ? .2 : 0, glint: happy ? seg(t, 36.8, 37.2) : 0 });
  bottom({ text: '84,4', on: 1 - off, feet }, () => {
    const bx = SX + 380 * SS + 260 * pull, by = SY - 40;
    if (pull < 1 || lt < 2.2) { battery(g, bx - 40, by, .9, pull * .4); pacoHand(g, bx + 70, by + 10, .6, .3, -.05); }
    if (lt > 2.2) battery(g, 900, 1870, .8, 2.6);
  });
  if (t > 35.0 && t < 35.9) bang('clic', 820, 1440, 90, .1, '#fff3b0');
  if (t > 36.9) bang('0,0', 820, 1460, 90, -.08, '#7dff8a');
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.hit) shotStep(t);
  else if (t < T.kilos) over = shotImpact('84,7') || {};
  else if (t < T.planA) shotKilos(t);
  else if (t < T.planB) shotPlanA(t);
  else if (t < T.planC) shotPlanB(t);
  else if (t < T.turron) shotPlanC(t);
  else if (t < T.hit2) shotTurron(t);
  else if (t < T.peor) over = shotImpact('85,2') || {};
  else if (t < T.pilas) shotPeor(t);
  else shotPilas(t);
  advBadge(g, e, 17, t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
