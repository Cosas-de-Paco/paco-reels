// Reel 48 «Propósitos de Año Nuevo» (1 ene 2027), 80s Cel Anime + materiales (mat.js, particles.js). ?fx=0 = sin materiales
import { canvas, W, H, TAU, cel, line, mix, rgba, LWK, airbrush } from './cel.js';
import { makePost } from './post.js';
import { speedLines } from './fx.js';
import { seg, ss, eo, twos, threes, C, salonPlate, paco, pacoHand, granHand, turron, caption } from './paco80.js';
import { bubble } from './props34.js';
import { cheeks } from './props47.js';
import { libreta, pen, dumbbell, phoneUp, phoneBack, turronPlate } from './props48.js';
import { makeMat } from './mat.js';
import { dust, steam } from './particles.js';

const qs = new URLSearchParams(location.search);
const FX = qs.get('fx') !== '0';
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H), [lc, l] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
const mat = FX ? makeMat() : null;
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { ins: 6.0, gym: 8.2, drop: 11.4, dulce: 15.0, eat: 19.6, movil: 22.0, later: 25.4, plan: 29.0, end: 33.6 };
const { bgC, bgE } = salonPlate();
const TOP = 1330;
const CAPS = [
  [0, T.ins, '1 de enero:\naño nuevo, vida *nueva*'],
  [T.ins, T.gym, 'el plan:\n*perfecto*'],
  [T.gym, T.drop, 'propósito 1:\n*gimnasio*'],
  [T.drop, T.dulce, 'duró\n*3 segundos*'],
  [T.dulce, T.eat, 'propósito 2:\ncero *dulces*'],
  [T.eat, T.movil, 'duró\n*2 minutos*'],
  [T.movil, T.later, 'propósito 3:\nmenos *móvil*'],
  [T.later, T.plan, '*16 horas*\ndespués'],
  [T.plan, T.end, 'nuevo plan:\nempezar en *2028*'],
  [T.end, DUR, 'vida nueva…\nel año que *viene*'],
];
const SAY = [
  [15.5, 18.4, 'Solo un trocito,\nhijo'],
  [34.4, 37.9, 'Toma, que hoy\nno cuenta'],
];
const RED = { f: '#f4a0a0', s: '#c06a80', h: '#ffd4d4', l: '#5a2030' };
const DRAINED = { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' };

// luz de la mañana por la ventana (arriba a la izquierda)
const SUN = { x: 100, y: 360, z: 700, col: '#ffe6c4', k: 1.0 };
const PACO_MAT = { amb: [.46, .4, .56], relief: 10, strength: .9, spec: .5, sss: 1, back: '#ffb070', backK: .45, backDir: [.8, -.3] };
const OBJ_MAT = { amb: [.5, .45, .6], relief: 9, strength: .8, spec: .9, shine: 40, sss: .5, micro: .3 };

function bang(txt, x, y, size, rot = 0, col = '#ffd23f') {
  g.save(); g.font = `700 ${size}px Fredoka`; g.fillStyle = col; g.strokeStyle = '#2a0a2a'; g.lineWidth = size / 14; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.translate(x, y); g.rotate(rot); g.strokeText(txt, 0, 0); g.fillText(txt, 0, 0); g.restore();
}
const shake = (t, t0, amp = 16, d = .35) => { const k = seg(t, t0, t0 + d); return k > 0 && k < 1 ? Math.sin(t * 90) * amp * (1 - k) : 0; };
const ident = x => x.setTransform(1, 0, 0, 1, 0, 0);
const zset = (x, z, cx, cy) => x.setTransform(z, 0, 0, z, cx - cx * z, cy - cy * z);

// pinta una capa (personaje u objeto) con materiales
function lit(L, opts, ox, oy, s) {
  ident(g); ident(e); ident(l);
  if (FX) mat.layer(g, e, lc, { light: L, origin: [ox, oy], scale: s, ...opts });
  else g.drawImage(lc, 0, 0);
}
// haz de luz de la ventana + polvo
const beamF = (x, y) => { const d = (x - 100) * .55 + (y - 360) * .83, q = Math.abs((x - 100) * .83 - (y - 360) * .55); return d < 0 ? 0 : Math.max(0, 1 - q / 330) * Math.max(0, 1 - d / 1700); };
function sunbeam(t, a = 1) {
  if (!FX) return;
  ident(g); g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = a;
  g.translate(100, 360); g.rotate(-.58);
  const gr = g.createLinearGradient(0, 0, 1700, 0); gr.addColorStop(0, 'rgba(255,226,170,.24)'); gr.addColorStop(1, 'rgba(255,226,170,0)');
  g.fillStyle = gr; g.beginPath(); g.moveTo(0, -120); g.lineTo(1700, -380); g.lineTo(1700, 380); g.lineTo(0, 120); g.closePath(); g.fill(); g.restore();
  dust(g, e, t, { x0: 0, y0: 300, x1: W, y1: 1700, n: 380, seed: 48, beam: beamF, col: '#fff4d8' });
}

// plano general: Paco detrás de la mesa. o = opciones de paco(); front(l, e) dibuja lo que va sobre la mesa (en coordenadas de escena)
function scene(t, z, cx, cy, o, front, L = SUN, opt = {}) {
  const k = LWK.k; LWK.k = 1 / Math.sqrt(z);
  const sx = p => cx + z * (p - cx), sy = p => cy + z * (p - cy);
  ident(g); ident(e);
  zset(g, z, cx, cy); zset(e, z, cx, cy);
  g.drawImage(FX ? mat.plate(bgC, { light: L, relief: 4, strength: .7, grain: .1, amb: opt.plateAmb || [.58, .52, .68] }) : bgC, 0, 0);
  e.drawImage(bgE, 0, 0);
  if (opt.dark) { g.fillStyle = rgba('#0a0a2a', opt.dark); g.fillRect(-200, -200, W + 400, H + 400); e.fillStyle = rgba('#000', opt.dark); e.fillRect(-200, -200, W + 400, H + 400); }
  // Paco
  l.clearRect(0, 0, W, H); zset(l, z, cx, cy); zset(e, z, cx, cy);
  const PX = 540, PY = 1010, S = .98;
  paco(l, e, PX, PY, S, o);
  if (o.ck) cheeks(l, PX, PY, S, o.ck, o.colour || C.skin, e);
  lit(L, { ...PACO_MAT, ...(opt.paco || {}) }, sx(PX), sy(PY), S * z);
  // mesa
  zset(g, z, cx, cy); zset(e, z, cx, cy);
  g.drawImage(bgC, 0, TOP, W, H - TOP, 0, TOP, W, H - TOP); e.fillStyle = '#000'; e.fillRect(0, TOP, W, H - TOP);
  if (opt.dark) { g.fillStyle = rgba('#0a0a2a', opt.dark); g.fillRect(-200, TOP, W + 400, H); }
  // objetos y manos sobre la mesa
  if (front) {
    l.clearRect(0, 0, W, H); zset(l, z, cx, cy); zset(e, z, cx, cy);
    front(l, e);
    lit(L, { ...OBJ_MAT, ...(opt.obj || {}) }, sx(540), sy(1600), z);
  }
  if (opt.beam !== false) sunbeam(t, opt.beam ?? 1);
  ident(g); ident(e); LWK.k = k;
}
function says(t, pos) {
  for (const [a, b, txt] of SAY) {
    if (t < a || t >= b) continue;
    e.fillStyle = '#000'; e.fillRect(pos[0] - 400, pos[1] - 140, 800, 280);
    bubble(g, pos[0], pos[1], txt, pos[2], pos[3], { who: 'mama', label: 'ABUELA', pop: eo(seg(t - a, 0, .15)), fs: 56 });
  }
}

// libreta sobre la mesa y la mano que escribe
const LB = { x: 400, y: 1610, s: .62, rot: -.04 };
function writingHand(x, t, wt, row, frac, s = LB.s, L = LB) {
  // punta del boli sobre la línea row (−1 = título), en la fracción frac de su ancho
  const lx = -180 + 360 * frac + 8 * Math.sin(wt * 40), ly = (row < 0 ? -240 : -120 + row * 128) + 6 * Math.sin(wt * 27);
  const c = Math.cos(L.rot), sn = Math.sin(L.rot);
  const tx = L.x + (lx * c - ly * sn) * s, ty = L.y + (lx * sn + ly * c) * s;
  const ps = s * 1.45;
  pen(x, tx, ty, ps, .62);
  const gx = tx + Math.sin(.62) * 90 * ps, gy = ty - Math.cos(.62) * 90 * ps;
  pacoHand(x, gx + 104 * ps * .9, gy + 10 * ps, ps * .9, .15, -.35);
}

function shot1(t) {   // 0 – 6: Paco escribe la lista
  const ct = twos(t), wt = threes(t);
  const w = 4 * seg(t, .1, 5.2);
  const up = t > 5.2;
  const o = !up ? { t: ct, expr: 'smile', brow: .1, browUp: 6, px: -.35, py: .95, glint: .4, blink: Math.abs(t - 2.4) < .06 } :
    { t: ct, expr: 'smile', brow: -.3, browUp: 16, px: 0, py: .1, glint: 1 };
  scene(t, 1 + .03 * seg(t, 0, T.ins), 540, 1150, o, (x, ee) => {
    libreta(x, LB.x, LB.y, LB.s, LB.rot, { w });
    if (!up) { const row = Math.floor(w) - 1, frac = w - Math.floor(w); writingHand(x, t, wt, Math.min(row, 2), frac); }
    else pacoHand(x, 900, 1520, .7, .4, -.15);
  });
}
function shotInsert(t, cross = [0, 0, 0], yx = 0, ny = 0, hand = null) {   // la libreta en grande
  const lt = t, wt = threes(t);
  ident(g); ident(e);
  g.drawImage(bgC, 0, TOP - 150, W, 700, 0, 0, W, H);
  g.fillStyle = 'rgba(40,20,30,.35)'; g.fillRect(0, 0, W, H);
  const L = { x: 120, y: 260, z: 800, col: '#ffe6c4', k: 1.0 };
  const B = { x: 540, y: 1180, s: 1.5, rot: -.03 + .01 * Math.sin(t * .7) };
  l.clearRect(0, 0, W, H); ident(l);
  libreta(l, B.x, B.y, B.s, B.rot, { w: 4, cross, yx, ny });
  if (hand) writingHand(l, t, wt, hand[0], hand[1], B.s, B);
  lit(L, { ...OBJ_MAT, relief: 7, spec: .6 }, 540, 1180, 1.5);
  sunbeam(t, .8);
}
function shotGym(t) {   // 8.2 – 15: levanta la mancuerna 3 segundos
  const ct = twos(t), u = threes(t);
  const lift = ss(seg(u, 8.5, 11.2)), drop = t > T.drop;
  const strain = seg(t, 8.6, 11.2);
  const o = !drop ? { t: ct, expr: 'tense', brow: -.5 - .2 * strain, browUp: 10 + 10 * strain, px: .5, py: .3, sweat: seg(t, 9.6, 11), colour: strain > .5 ? RED : undefined, lid: .1 } :
    t < 12.2 ? { t: ct, expr: 'shock', brow: -.3, browUp: 24, px: .4, py: .9, colour: RED, sweat: 1 } :
    { t: ct, expr: 'flat', brow: .5, browUp: 0, lid: .55, px: -.2, py: .4, colour: DRAINED, sweat: 1 };
  const shk = Math.sin(t * 70) * 12 * strain * (drop ? 0 : 1);
  scene(t, 1.08, 540 + shake(t, T.drop, 22), 1150, o, (x) => {
    libreta(x, LB.x, LB.y, LB.s, LB.rot, { w: 4 });
    const fall = ss(seg(t, T.drop, T.drop + .25));
    const dy = drop ? 1200 + (1640 - 1240) * fall * fall : 1520 - 360 * lift;
    const dx = 640 + (drop ? 30 : shk), rot = drop ? .2 * fall : .05 * Math.sin(t * 50) * strain;
    if (!drop) pacoHand(x, dx + 90, dy + 4, .72, .05, rot - .05);
    else pacoHand(x, 980, 1450, .7, .9, -.1);
    dumbbell(x, dx, dy, 1.0, rot);
  });
  if (t > T.drop + .2 && t < T.drop + .8) bang('¡CLONC!', 760, 1380, 130, -.1);
  if (t > 9.4 && t < T.drop) bang('ñññ', 860, 820, 80 + 20 * strain, .15, '#ffffff');
}
function shotDulce(t) {   // 15 – 22: la abuela trae turrón; aguanta… y se lo come
  const ct = twos(t), u = threes(t);
  const land = 15.6, grab = 19.2, eat = T.eat;
  const flick = t > 17.2 && t < grab ? (Math.floor((t - 17.2) * 2.4) % 2 ? -.9 : .8) : .9;
  const o = t < 16.1 ? { t: ct, expr: 'smile', brow: .1, browUp: 8, px: -.5, py: .6, glint: .5 } :
    t < grab ? { t: ct, expr: 'flat', brow: -.5, browUp: 10, px: flick, py: flick < 0 ? .7 : -.3, sweat: seg(t, 17, 19), lid: .1 } :
    t < eat ? { t: ct, expr: 'shock', brow: -.2, browUp: 20, px: -.2, py: .8, glint: 1 } :
    { t: ct, expr: 'puff', brow: .4, browUp: 4, lid: .35, px: 0, py: .2, ck: .7 + .1 * Math.abs(Math.sin(u * 8)), glint: .6 };
  const TX = 700, TY = 1580;
  scene(t, 1.04, 540, 1150, o, (x) => {
    libreta(x, LB.x, LB.y, LB.s, LB.rot, { w: 4, cross: [1, 0, 0] });
    // plato con turrón que planta la abuela
    const fall = ss(seg(t, 15.0, land)), py = 1250 + (TY - 1250) * fall;
    const taken = t > grab;
    turronPlate(x, TX, py, .62, taken ? 0 : 1);
    const out = ss(seg(u, land + .5, land + 1.2));
    if (t < land + 1.2) granHand(x, TX - 250 - 400 * out, py - 60 - 200 * out, .75, .4, .25 - .3 * out);
    if (t > grab - .4 && t < eat + .1) {
      const r = eo(seg(u, grab - .4, grab)), m = ss(seg(u, grab, eat));
      const hx = 1120 - 300 * r - 120 * m, hy = TY - 20 - 380 * m;
      if (taken) turron(x, hx - 130 * .7, hy, .55, -.2);
      pacoHand(x, hx, hy, .7, taken ? .3 : .9, -.1 - .3 * m);
    }
  });
  if (t > eat && t < eat + .5) bang('¡ÑAM!', 820, 900, 130, .1);
  says(t, [380, 650, 60, 900]);
}
function shotMovil(t) {   // 22 – 25.4: el móvil vibra en la mesa
  const ct = twos(t), u = threes(t);
  const buzz = [22.2, 23.0, 23.8, 24.4].some(b => t > b && t < b + .4);
  const grab = 24.7;
  const o = t < 22.8 ? { t: ct, expr: 'flat', brow: .2, browUp: 8, px: .8, py: .9 } :
    t < grab ? { t: ct, expr: 'tense', brow: -.5, browUp: 14, px: .9, py: .9, sweat: seg(t, 23, 24.5) } :
    { t: ct, expr: 'smile', brow: .3, browUp: 10, px: .7, py: .9, glint: 1 };
  const PH = { x: 760, y: 1600 };
  scene(t, 1.04, 540, 1150, o, (x, ee) => {
    libreta(x, LB.x, LB.y, LB.s, LB.rot, { w: 4, cross: [1, 1, 0] });
    const k = ss(seg(u, grab, grab + .5));
    const jit = buzz ? Math.sin(t * 120) * 10 : 0;
    phoneUp(x, ee, PH.x + jit, PH.y - 300 * k, .55, .15 + (buzz ? Math.sin(t * 90) * .04 : 0) - .15 * k, { n: 12 + Math.floor(seg(t, 22, 25) * 60), glow: buzz || t > grab ? 1 : .55 });
    if (t > grab - .3) { const r = eo(seg(u, grab - .3, grab)); pacoHand(x, PH.x + 130 + 400 * (1 - r), PH.y - 300 * k, .7, .3, -.1); }
  }, { ...SUN }, {});
  if (buzz) bang('BZZ', 900, 1330, 100, Math.sin(t * 40) * .1, '#bfe8ff');
}
function shotZombie(t) {   // 25.4 – 29: cuatro horas después: de noche, la cara azul del móvil
  const lt = t - T.later, ct = twos(lt);
  const flick = .9 + .1 * Math.sin(t * 13) + .06 * Math.sin(t * 31);
  const L = { x: 540, y: 1560, z: 240, col: '#9ad0ff', k: .62 * flick };
  const o = { t: ct, expr: lt > 2.4 ? 'smile' : 'flat', brow: .3, browUp: 4, lid: .3, px: 0, py: .85, glint: 1, blink: Math.abs(lt - 1.6) < .06 };
  scene(t, 1.75, 540, 980, o, (x, ee) => {
    phoneBack(x, 540, 1390, .8, 0);
    for (const sd of [-1, 1]) cel(x, [[540 + sd * 100, 1330], [540 + sd * 136, 1316], [540 + sd * 146, 1400], [540 + sd * 104, 1420]], { ...C.skin, so: [sd * 6, -6], lw: 4 });
    ee.save(); ee.globalCompositeOperation = 'lighter'; airbrush(ee, 540, 1200, 300, 240, '#5a9aff', .35, 1); ee.restore();
  }, L, { dark: .62, beam: false, plateAmb: [.2, .22, .4], paco: { amb: [.18, .2, .36], back: '#3a4aa0', backK: .3, sssCol: '#ff6a5a' }, obj: { amb: [.2, .2, .35] } });
  // reloj de pared encendido
  if (lt > .2) bang('02:12', 200, 760, 70, -.05, '#9ad0ff');
}
function shotPlan(t) {   // 29 – 33.6: tacha todo y cambia el año
  const c1 = ss(seg(t, 29.3, 29.7)), c2 = ss(seg(t, 29.8, 30.2)), c3 = ss(seg(t, 30.3, 30.7));
  const yx = ss(seg(t, 30.9, 31.3)), ny = seg(t, 31.4, 32.4);
  let hand;
  if (t < 29.7) hand = [0, .2 + .8 * c1]; else if (t < 30.2) hand = [1, .2 + .8 * c2]; else if (t < 30.8) hand = [2, .2 + .8 * c3];
  else if (t < 31.35) hand = [-1, .85 + .25 * yx]; else if (t < 32.5) hand = [-1, .8 + .25 * ny]; else hand = null;
  shotInsert(t, [c1, c2, c3], yx, ny, hand);
  if (t > 32.5) bang('¡LISTO!', 760, 1820, 110, -.08, '#7dff8a');
}
function shotEnd(t) {   // 33.6 – 38: vuelta a escribir, feliz; la abuela trae más turrón
  const lt = t - T.end, ct = twos(lt), wt = threes(t), u = threes(t);
  const land = 34.2;
  const o = { t: ct, expr: 'smile', brow: .1, browUp: 6, px: t < 35 ? -.35 : -.7, py: t < 35 ? .95 : .6, glint: .5, blink: Math.abs(t - 36.6) < .06 };
  scene(t, 1 + .03 * seg(t, T.end, DUR), 540, 1150, o, (x) => {
    libreta(x, LB.x, LB.y, LB.s, LB.rot, { w: 4, cross: [1, 1, 1], yx: 1, ny: 1 });
    const fall = ss(seg(t, T.end, land)), py = 1250 + (1580 - 1250) * fall;
    turronPlate(x, 700, py, .62, 3);
    const out = ss(seg(u, land + .5, land + 1.2));
    if (t < land + 1.2) granHand(x, 450 - 400 * out, py - 60 - 200 * out, .75, .4, .25 - .3 * out);
    writingHand(x, t, wt, Math.floor(seg(t, 35, 38) * 3) % 3, (seg(t, 35, 38) * 3) % 1);
  });
  says(t, [380, 650, 60, 900]);
}

function render(t) {
  for (const x of [g, e, l]) { ident(x); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.ins) shot1(t);
  else if (t < T.gym) shotInsert(t);
  else if (t < T.dulce) shotGym(t);
  else if (t < T.movil) shotDulce(t);
  else if (t < T.later) shotMovil(t);
  else if (t < T.plan) shotZombie(t);
  else if (t < T.end) shotPlan(t);
  else shotEnd(t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
