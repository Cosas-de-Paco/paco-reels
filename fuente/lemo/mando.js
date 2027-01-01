// Reel 49 «¿Qué vemos?» (3 ene 2027), 80s Cel Anime + materiales (mat.js, particles.js). ?fx=0 = sin materiales
// La cámara es la tele: Paco en el sofá con el mando, la pareja fuera de plano a la izquierda (solo su mano y su voz).
import { canvas, W, H, TAU, cel, line, mix, rgba, LWK, airbrush } from './cel.js';
import { makePost } from './post.js';
import { seg, ss, eo, twos, threes, C, salonPlate, paco, pacoHand, caption } from './paco80.js';
import { bubble } from './props34.js';
import { mando, palomitas, parejaHand, posterAt, tvMenu } from './props49.js';
import { makeMat } from './mat.js';
import { dust } from './particles.js';

const qs = new URLSearchParams(location.search);
const FX = qs.get('fx') !== '0';
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H), [lc, l] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
const mat = FX ? makeMat() : null;
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { menu: 6.0, hour: 11.0, prop: 17.0, late: 23.0, first: 26.0, sleep: 29.5, loop: 34.0 };
const { bgC, bgE } = salonPlate();
const TOP = 1330;
const CAPS = [
  [0, T.menu, 'Domingo, 21:30:\n¿qué *vemos*?'],
  [T.menu, T.hour, '*3.000*\npelículas'],
  [T.hour, T.prop, '*una hora*\ndespués'],
  [T.prop, T.late, 'propuesta\nnúmero *47*'],
  [T.late, T.first, '00:15:\npor fin se *decide*'],
  [T.first, T.sleep, 'la *primera*\nque salió'],
  [T.sleep, T.loop, 'minuto *2*'],
  [T.loop, DUR, 'Lunes, 21:30:\n¿qué *vemos*?'],
];
// [t0, t1, texto, quién]
const SAY = [
  [1.7, 3.3, 'Esa no', 'p'],
  [3.7, 5.8, 'Esa tampoco', 'p'],
  [6.5, 7.9, 'Muy larga', 'p'],
  [8.1, 9.4, 'Muy triste', 'p'],
  [9.6, 10.9, 'Ya la vi', 'p'],
  [12.6, 16.6, 'Algo ligerito…\npero que enganche', 'p'],
  [17.4, 19.6, '¿¿ESTA??', 'y'],
  [19.9, 22.8, 'Mmm… muy\nde tiros', 'p'],
  [23.7, 25.9, '¡ESTA!', 'p'],
  [31.0, 33.9, 'Zzzz…', 'p'],
  [35.4, 37.9, 'Esa no', 'p'],
];
const DRAINED = { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' };
const RED = { f: '#f4a0a0', s: '#c06a80', h: '#ffd4d4', l: '#5a2030' };

const PACO_MAT = { amb: [.36, .34, .5], relief: 10, strength: .9, spec: .5, sss: 1, back: '#ffb070', backK: .4, backDir: [-.8, -.4] };
const OBJ_MAT = { amb: [.4, .38, .55], relief: 9, strength: .8, spec: .9, shine: 40, sss: .5, micro: .3 };

function bang(txt, x, y, size, rot = 0, col = '#ffd23f') {
  g.save(); g.font = `700 ${size}px Fredoka`; g.fillStyle = col; g.strokeStyle = '#2a0a2a'; g.lineWidth = size / 14; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.translate(x, y); g.rotate(rot); g.strokeText(txt, 0, 0); g.fillText(txt, 0, 0); g.restore();
}
const ident = x => x.setTransform(1, 0, 0, 1, 0, 0);
const zset = (x, z, cx, cy) => x.setTransform(z, 0, 0, z, cx - cx * z, cy - cy * z);

// clics del mando: índice de carátula = clics hechos hasta t
const CLICKS = [];
for (let c = .25; c < 5.9; c += .72) CLICKS.push(c);
for (let c = 11.3; c < 16.9; c += .6) CLICKS.push(c);
for (let c = 20.2; c < 22.9; c += .5) CLICKS.push(c);
for (let c = 34.3; c < 38; c += .72) CLICKS.push(c);
const clicksAt = t => CLICKS.filter(c => c <= t).length;
const pressAt = t => CLICKS.some(c => t >= c && t < c + .12) ? 1 : 0;

// luz de la tele (delante de Paco, es la cámara): color de la carátula que se ve
function tvLight(t, over) {
  const P = over || posterAt(clicksAt(t));
  const flick = .92 + .05 * Math.sin(t * 11) + .03 * Math.sin(t * 29);
  const cut = CLICKS.some(c => t >= c && t < c + .08) ? .7 : 1;
  return { x: 540, y: 1180, z: 760, col: mix(P.light, '#ffffff', .25), k: .95 * flick * cut };
}
function pacoLit(L, opts, ox, oy, s) {
  ident(g); ident(e); ident(l);
  if (FX) mat.layer(g, e, lc, { light: L, origin: [ox, oy], scale: s, ...opts });
  else g.drawImage(lc, 0, 0);
}
// resplandor de la tele sobre toda la escena + polvo en el haz
const beamF = (x, y) => Math.max(0, 1 - Math.hypot(x - 540, (y - 1100) * .8) / 700);
function tvGlow(t, L, a = 1) {
  ident(g); g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = .22 * a * L.k;
  const gr = g.createRadialGradient(540, 1100, 60, 540, 1100, 1100); gr.addColorStop(0, L.col); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  if (FX) dust(g, e, t, { x0: 0, y0: 500, x1: W, y1: 1800, n: 260, seed: 49, beam: beamF, col: mix(L.col, '#ffffff', .5) });
}

// plano general: Paco detrás de la mesita. front(l, e) dibuja lo que va sobre la mesa
function scene(t, z, cx, cy, o, front, L, opt = {}) {
  const k = LWK.k; LWK.k = 1 / Math.sqrt(z);
  const sx = p => cx + z * (p - cx), sy = p => cy + z * (p - cy);
  const dark = opt.dark ?? .42;
  ident(g); ident(e);
  zset(g, z, cx, cy); zset(e, z, cx, cy);
  g.drawImage(FX ? mat.plate(bgC, { light: L, relief: 4, strength: .7, grain: .1, amb: [.4, .38, .55] }) : bgC, 0, 0);
  e.drawImage(bgE, 0, 0);
  g.fillStyle = rgba('#0a0a2a', dark); g.fillRect(-200, -200, W + 400, H + 400); e.fillStyle = rgba('#000', dark * .6); e.fillRect(-200, -200, W + 400, H + 400);
  l.clearRect(0, 0, W, H); zset(l, z, cx, cy); zset(e, z, cx, cy);
  const PX = 540, PY = 1010, S = .98;
  paco(l, e, PX, PY, S, o);
  pacoLit(L, { ...PACO_MAT, ...(opt.paco || {}) }, sx(PX), sy(PY), S * z);
  zset(g, z, cx, cy); zset(e, z, cx, cy);
  g.drawImage(bgC, 0, TOP, W, H - TOP, 0, TOP, W, H - TOP); e.fillStyle = '#000'; e.fillRect(0, TOP, W, H - TOP);
  g.fillStyle = rgba('#0a0a2a', dark * .8); g.fillRect(-200, TOP, W + 400, H);
  if (front) {
    l.clearRect(0, 0, W, H); zset(l, z, cx, cy); zset(e, z, cx, cy);
    front(l, e);
    pacoLit(L, { ...OBJ_MAT, ...(opt.obj || {}) }, sx(540), sy(1600), z);
  }
  tvGlow(t, L);
  ident(g); ident(e); LWK.k = k;
}
function says(t, posP = [380, 720, -40, 980], posY = [640, 700, 560, 860]) {
  for (const [a, b, txt, who] of SAY) {
    if (t < a || t >= b) continue;
    const pos = who === 'p' ? posP : posY;
    e.fillStyle = '#000'; e.fillRect(pos[0] - 400, pos[1] - 140, 800, 280);
    bubble(g, pos[0], pos[1], txt, pos[2], pos[3], who === 'p' ? { who: 'mama', label: 'PAREJA', pop: eo(seg(t - a, 0, .15)), fs: 60 } : { who: 'paco', pop: eo(seg(t - a, 0, .15)), fs: 72 });
  }
}
function clockTag(txt) { bang(txt, 890, 770, 76, -.05, '#9ad0ff'); e.save(); e.font = '700 76px Fredoka'; e.textAlign = 'center'; e.fillStyle = rgba('#4a8aff', .5); e.fillText(txt, 890, 790); e.restore(); }

// Paco con el mando en la mano derecha (a la derecha del cuadro)
const RM = { x: 735, y: 1400 };
function pacoRemote(x, ee, t, dx = 0, dy = 0, rot = -.12) {
  mando(x, ee, RM.x + dx, RM.y + dy, .72, rot, pressAt(t));
  pacoHand(x, RM.x + dx + 70, RM.y + dy + 70, .66, .15, -.2);
}

function shotSofa(t) {   // 0 – 6: hace zapping, la pareja dice que no a todo
  const ct = twos(t);
  const n = clicksAt(t);
  const o = t < 3.4 ? { t: ct, expr: 'smile', brow: .2, browUp: 8, px: n % 2 ? -.2 : .1, py: .1, glint: 1, blink: Math.abs(t - 2.5) < .06 } :
    { t: ct, expr: 'flat', brow: -.2, browUp: 6, px: -.8, py: .2, glint: .6 };
  const L = tvLight(t);
  scene(t, 1 + .04 * seg(t, 0, T.menu), 540, 1150, o, (x, ee) => {
    palomitas(x, 300, 1560, .78, 1);
    if (t > 4.6 && t < 5.8) { const r = eo(seg(t, 4.6, 5)), b = ss(seg(t, 5.2, 5.8)); parejaHand(x, -40 + 300 * r - 260 * b, 1470 - 40 * r, .7, r > .9 ? .6 : 0, .2); }
    pacoRemote(x, ee, t, 0, 0, -.12 + .04 * Math.sin(t * 3));
  }, L);
  if (pressAt(t)) bang('clic', 860, 1240, 56, .15, '#ffffff');
  says(t);
}
function shotMenu(t, a, b, rewind = false) {   // el menú en la tele
  const lt = t - a;
  let scroll;
  if (!rewind) { const stepT = .42; const k = lt / stepT; scroll = Math.floor(k) + ss(Math.min(1, (k % 1) * 3)) + 8; }
  else { const u = seg(t, a, a + 1.3); scroll = 212 * (1 - ss(u)); }
  const sel = Math.round(scroll);
  ident(g); ident(e);
  tvMenu(g, e, scroll, sel, t);
  // mano de Paco con el mando, por encima del hombro (abajo a la derecha)
  l.clearRect(0, 0, W, H); ident(l);
  mando(l, e, 820, 1760, 1.05, -.35, rewind ? (lt < 1.3 ? 1 : 0) : ((lt % .42) < .1 ? 1 : 0));
  pacoHand(l, 900, 1840, 1.0, .15, -.5);
  pacoLit({ x: 540, y: 1100, z: 500, col: mix(posterAt(sel).light, '#ffffff', .3), k: .9 }, { ...OBJ_MAT }, 860, 1800, 1);
  if (rewind && lt > 1.35) {
    const p = eo(seg(t, a + 1.35, a + 1.7));
    g.save(); g.translate(540, 1160); g.scale(1 + .08 * p, 1 + .08 * p); g.translate(-540, -1160);
    g.strokeStyle = '#ffe36a'; g.lineWidth = 14 * p; g.beginPath(); g.roundRect(540 - 170, 1160 - 240, 340, 480, 28); g.stroke(); g.restore();
    bang('21:30', 540, 1470, 70 * p, -.05, '#ffe36a');
  }
  if (rewind && lt < 1.3) bang('◀◀', 540, 1160, 180, 0, '#ffffff');
  says(t, [420, 1700, 0, 1900]);
}
function shotHour(t) {   // 11 – 17: una hora después; sin palomitas; bosteza
  const lt = t - T.hour, ct = twos(lt), n = clicksAt(t);
  const yawn = t > 15.4 && t < 16.4;
  const o = yawn ? { t: ct, expr: 'shock', brow: .5, browUp: 0, lid: .7, px: 0, py: -.3 } :
    { t: ct, expr: 'flat', brow: -.3, browUp: 4, lid: .3, px: n % 2 ? -.3 : .2, py: .2, sweat: seg(t, 13, 15) };
  const L = tvLight(t);
  scene(t, 1.08, 540, 1150, o, (x, ee) => {
    palomitas(x, 300, 1560, .78, 0);
    // la mano de la pareja rebaña las últimas
    if (t > 11.2 && t < 13.2) { const r = eo(seg(t, 11.2, 11.6)), b = ss(seg(t, 12.6, 13.2)), sc = Math.sin(t * 14) * 20 * (1 - b); parejaHand(x, -40 + 300 * r - 260 * b + sc, 1480, .7, .5, .25); }
    pacoRemote(x, ee, t, 0, 0, -.12);
  }, L);
  clockTag('22:40');
  if (pressAt(t)) bang('clic', 860, 1240, 56, .15, '#ffffff');
  if (yawn) bang('aaauh', 800, 820, 70, .1, '#ffffff');
  says(t);
}
function shotProp(t) {   // 17 – 23: Paco propone una con toda la ilusión; tráiler a toda prisa; «muy de tiros»
  const lt = t - T.prop, ct = twos(lt), u = threes(t);
  const up = eo(seg(u, 17.1, 17.5));
  const o = t < 19.8 ? { t: ct, expr: 'smile', brow: .2, browUp: 18, px: 0, py: -.1, glint: 1 } :
    t < 20.5 ? { t: ct, expr: 'flat', brow: 0, browUp: 10, px: -.9, py: .1 } :
    { t: ct, expr: 'tense', brow: -.6, browUp: 12, px: -.9, py: .2, sweat: seg(t, 21, 22.5), colour: t > 21.6 ? RED : undefined };
  const L = t > 20.2 ? tvLight(t) : tvLight(t, posterAt(3));
  const z = t < 19.8 ? 1.08 + .17 * up : 1.12;
  scene(t, z, 540, 1000, o, (x, ee) => {
    palomitas(x, 300, 1560, .78, 0);
    pacoRemote(x, ee, t, -60 * up * (t < 19.8 ? 1 : 0), -160 * up * (t < 19.8 ? 1 : 0), -.12 - .2 * up * (t < 19.8 ? 1 : 0));
  }, L);
  if (t > 20.2 && pressAt(t)) bang('¡PUM!', 840, 1200, 80, .15, '#ff9a6a');
  says(t, [380, 700, -40, 980], [620, 640, 600, 820]);
}
function shotLate(t) {   // 23 – 26: 00:15, la pareja le quita el mando
  const lt = t - T.late, ct = twos(lt), u = threes(t);
  const grab = 23.5;
  const r = eo(seg(u, grab - .3, grab)), take = ss(seg(u, grab + .1, grab + .6));
  const o = t < grab ? { t: ct, expr: 'flat', brow: .5, browUp: 0, lid: .6, px: .1, py: .4, colour: DRAINED } :
    t < 24.3 ? { t: ct, expr: 'shock', brow: -.2, browUp: 20, px: -.9, py: .4, colour: DRAINED } :
    { t: ct, expr: 'smile', brow: .3, browUp: 12, px: -.7, py: .3, glint: 1, colour: DRAINED };
  const L = tvLight(t, posterAt(0));
  scene(t, 1.04, 540, 1150, o, (x, ee) => {
    palomitas(x, 300, 1560, .78, 0);
    const hx = -60 + 700 * r - 560 * take, hy = 1430 + 10 * take;
    if (t < grab + .1) pacoRemote(x, ee, t, 0, 0, -.12);
    else { mando(x, ee, hx + 90, hy - 30, .72, .5 - .4 * take, 0); pacoHand(x, RM.x + 110, RM.y + 90, .66, .8, -.2); }
    if (t > grab - .3) parejaHand(x, hx, hy, .72, take > 0 ? .7 : .1, .1);
  }, L, { dark: .5 });
  clockTag('00:15');
  says(t);
}
function shotSleep(t) {   // 29.5 – 34: empieza la peli; a los 2 minutos la pareja ronca
  const lt = t - T.sleep, ct = twos(lt);
  const drop = ss(seg(t, 30.6, 31.0));
  const o = t < 30.8 ? { t: ct, expr: 'smile', brow: .3, browUp: 8, px: 0, py: 0, glint: 1 } :
    t < 32 ? { t: ct, expr: 'flat', brow: 0, browUp: 10, px: -1, py: .3 } :
    { t: ct, expr: 'flat', brow: -.6, browUp: 2, lid: .35, px: -1, py: .3, colour: DRAINED, sweat: seg(t, 32.5, 33.6) };
  const L = tvLight(t, posterAt(0));
  scene(t, 1.04 + .06 * seg(t, 31.5, 34), 540, 1100, o, (x, ee) => {
    palomitas(x, 300, 1560, .78, 0);
    parejaHand(x, 120 - 30 * drop, 1440 + 60 * drop, .7, .2, .1 + .9 * drop);
    const fy = 1440 + 320 * drop * drop;
    mando(x, ee, 250, fy, .72, .4 + 1.2 * drop, 0);
    pacoHand(x, RM.x + 110, RM.y + 90, .66, .8, -.2);
  }, L, { dark: .5 });
  if (t > 31.0 && t < 31.5) bang('¡TOC!', 280, 1640, 90, -.1);
  clockTag('00:17');
  says(t);
}
function shotLoop(t) {   // 34 – 38: el lunes, otra vez
  const ct = twos(t - T.loop), n = clicksAt(t);
  const o = { t: ct, expr: 'flat', brow: -.2, browUp: 4, lid: .25, px: n % 2 ? -.2 : .1, py: .1, blink: Math.abs(t - 36.9) < .06 };
  const L = tvLight(t);
  scene(t, 1 + .04 * seg(t, T.loop, DUR), 540, 1150, o, (x, ee) => {
    palomitas(x, 300, 1560, .78, 1, 9);
    pacoRemote(x, ee, t, 0, 0, -.12 + .04 * Math.sin(t * 3));
  }, L);
  if (pressAt(t)) bang('clic', 860, 1240, 56, .15, '#ffffff');
  says(t);
}

function render(t) {
  for (const x of [g, e, l]) { ident(x); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  if (t < T.menu) shotSofa(t);
  else if (t < T.hour) shotMenu(t, T.menu, T.hour);
  else if (t < T.prop) shotHour(t);
  else if (t < T.late) shotProp(t);
  else if (t < T.first) shotLate(t);
  else if (t < T.sleep) shotMenu(t, T.first, T.sleep, true);
  else if (t < T.loop) shotSleep(t);
  else shotLoop(t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, {});
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
