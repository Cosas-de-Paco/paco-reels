// Reel 44 «Nochebuena con el cuñado» (Adviento día 24), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines, trail } from './fx.js';
import { cl, seg, ss, eo, twos, threes, C, salonPlate, paco, pacoHand, plate, advBadge, caption } from './paco80.js';
import { bubble } from './props34.js';
import { mamaHand } from './props38.js';
import { gamba, gambaTray, cunHand } from './props44.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { s2: 5.5, s3: 11.5, s4: 17.5, plof: 23.0, s5: 23.5, s6: 28.0, s7: 31.6 };
const { bgC, bgE } = salonPlate();
const TOP = 1330;
const CAPS = [
  [0, T.s2, '24 de diciembre:\nqueda *una* gamba'],
  [T.s2, T.s3, 'llega el\n*cuñado*'],
  [T.s3, T.s4, 'y lo sabe\n*todo*'],
  [T.s4, T.plof, 'su técnica\n*infalible*'],
  [T.s5, T.s6, 'aterriza\nen *Paco*'],
  [T.s6, T.s7, 'mamá trae\n*más*'],
  [T.s7, DUR, 'y vuelta a\n*empezar*'],
];
const SAY = [
  [2.3, 5.3, 'cun', '¡Quieto! Así\nno se pela'],
  [6.0, 8.5, 'cun', 'Yo, en Huelva,\nlas pelo así'],
  [8.8, 11.3, 'cun', 'Primero,\nla cabeza…'],
  [11.7, 13.1, 'cun', '¡El vino,\na 14 grados!'],
  [13.2, 14.6, 'cun', '¡Ese GPS\nte lleva mal!'],
  [14.7, 16.1, 'cun', '¡El turrón, el\nde mi pueblo!'],
  [16.2, 17.4, 'cun', '¡Eso lo\narreglo yo!'],
  [17.8, 20.3, 'cun', 'Se aprieta\naquí y…'],
  [25.8, 27.9, 'cun', '¿Ves?\nTécnica.'],
  [28.9, 31.4, 'mama', '¡Que hay más,\nhijo!'],
  [32.6, 35.6, 'cun', 'Pues os enseño\ncómo se pelan…'],
  [36.4, 38.0, 'cun', '…y la cabeza\nse chupa'],
];
const DRAINED = { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' };
const PX = 540, PY = 1010, PS = .98;
const MOUTH = [PX, PY + 175 * PS];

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
    bubble(g, p[0], p[1], txt, p[2], p[3], { who, label: who === 'cun' ? 'EL CUÑADO' : undefined, pop: eo(seg(t - a, 0, .15)), fs: 56 });
  }
}
function shotImpact(txt, size = 230, col = '#12081e') {
  g.fillStyle = '#fff6ec'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 540, cy: 1100, col: '#2a0e1a', n: 120, a: 1, r0: 160 });
  g.save(); g.font = `700 ${size}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.translate(540, 1100); g.rotate(-.08); g.fillText(txt, 0, 0); g.restore();
  return { expo: 1.1 };
}
function table() {   // la mesa tapa el cuerpo de Paco
  g.drawImage(bgC, 0, TOP, W, H - TOP, 0, TOP, W, H - TOP); e.fillStyle = '#000'; e.fillRect(0, TOP, W, H - TOP);
}
// mesa con Paco detrás; extra() pinta lo de encima de la mesa
function scene(z, cx, cy, o, extra, dy = 0) {
  zoomed(z, cx, cy, () => {
    g.drawImage(bgC, 0, 0); e.drawImage(bgE, 0, 0);
    paco(g, e, PX, PY + dy, PS, o);
    table();
    plate(g, 540, 1570, .95);
    if (extra) extra();
  });
}
const POS = { cun: [380, 700, -40, 900], mama: [380, 700, -40, 900], paco: [740, 1640, 620, 1250] };

function shot1(t) {   // 0 – 5.5: queda una gamba, Paco va a por ella y el cuñado le para
  const ct = twos(t), u = threes(t);
  const reach = eo(seg(u, .1, 1.9)) * (1 - ss(seg(u, 2.9, 3.6)));
  const o = t < 2.2 ? { expr: 'smile', brow: .4, lid: .2, px: .2, py: .9, glint: seg(t, .4, .8) } :
    t < 3.4 ? { expr: 'shock', brow: -.3, browUp: 18, px: -.6, py: .6 } : { expr: 'flat', brow: .6, browUp: 6, px: -.7, py: .5 };
  scene(1 + .03 * seg(t, 0, T.s2), 540, 1100, { t: ct, ...o }, () => {
    const held = u >= 2.2;
    if (!held) gamba(g, 560, 1540, 1.35, -.05);
    if (reach > .01) pacoHand(g, 1250 - 520 * reach, 1540, .75, 1 - .5 * seg(u, 1.6, 1.9), -.08);
    // el cuñado entra desde la izquierda y se la lleva
    const inn = eo(seg(u, 2.0, 2.25)), lift = ss(seg(u, 2.4, 3.4));
    if (u > 1.9) cunHand(g, -500 + 900 * inn - 40 * lift, 1520 - 380 * lift, .8, held ? .7 : .1, -.15 * lift, held ? { gamba: true, t, grot: .1, gs: 1.3 } : {});
  });
  if (t > 2.2 && t < 2.8) bang('¡QUIETO!', 760, 1260, 120, -.1, '#ff6a6a');
  says(t, POS);
}
function shot2(t) {   // 5.5 – 11.5: el cuñado explica, la gamba se pasea delante de Paco
  const lt = t - T.s2, ct = twos(lt), u = threes(t);
  const wx = Math.sin(u * 2.6) * 90;
  const o = { expr: 'flat', brow: .4, browUp: 4, lid: .15 + .2 * seg(lt, 2, 6), px: Math.sin(u * 2.6 - .4) * .8, py: .5, blink: lt > 4.2 && lt < 4.32 };
  scene(1.18 + .05 * seg(lt, 0, 6), 540, 1150, { t: ct, ...o }, () => {
    cunHand(g, 250 + wx, 1330 + Math.cos(u * 5.2) * 20, .8, .7, -.3 + Math.sin(u * 2.6) * .12, { gamba: true, t, grot: .2, gs: 1.5 });
  });
  says(t, { cun: [360, 640, -40, 860] });
}
function shot3(t) {   // 11.5 – 17.5: sabe de todo
  const lt = t - T.s3, ct = twos(lt), u = threes(t);
  const k = Math.floor((u - 11.7) / 1.45);
  const o = { expr: lt < 3 ? 'flat' : 'tense', brow: .7, browUp: -2, lid: .35 + .2 * seg(lt, 0, 5), px: -.5, py: .3, colour: lt > 3.5 ? DRAINED : undefined, sweat: seg(lt, 4, 6) };
  scene(1.04 + .03 * seg(lt, 0, 6), 540, 1100, { t: ct, ...o }, () => {
    cunHand(g, 230 + Math.sin(u * 8) * 40, 1450 + Math.cos(u * 8) * 30, .8, .7, -.35 + Math.sin(u * 8) * .15, { gamba: true, t, grot: .2, gs: 1.4 });
  });
  const BL = [[820, 1220, .12], [260, 1220, -.1], [840, 1080, -.08], [250, 1100, .1]];
  if (k >= 0 && k < 4) bang('BLA BLA', BL[k][0], BL[k][1], 84, BL[k][2], '#7adfff');
  says(t, { cun: [k % 2 ? 640 : 400, 700, k % 2 ? 1120 : -40, 900] });
}
function shot4(t) {   // 17.5 – 23: aprieta la gamba (primer plano)
  const lt = t - T.s4, ct = twos(lt), u = threes(t);
  const sq = ss(seg(u, 20.4, 22.8));
  const o = lt < 2.9 ? { expr: 'flat', brow: .6, lid: .45, px: -.6, py: .6, colour: DRAINED } : { expr: 'shock', brow: -.3, browUp: 16 + 6 * sq, px: -.6, py: .6, colour: DRAINED, sweat: sq };
  scene(1.55 + .25 * ss(seg(lt, 0, 5.5)), 420, 1300, { t: ct, ...o }, () => {
    cunHand(g, 260, 1360, .85, .7 + .3 * sq, -.25, { gamba: true, t, sq, grot: .15, gs: 1.5 });
  });
  if (sq > .5 && Math.floor(t * 8) % 2) bang('ÑIC', 560, 1190, 70, .15, '#ffffff');
  says(t, { cun: [460, 700, -40, 900] });
}
// trayectoria de la gamba: de la mano del cuñado a la boca de Paco
const FLY = [23.5, 24.3];
function flyPos(t) {
  const v = seg(t, FLY[0], FLY[1]);
  return [300 + (MOUTH[0] - 300) * v, 1300 + (MOUTH[1] - 1300) * v - Math.sin(v * Math.PI) * 420, v * 9];
}
function shot5(t) {   // 23.5 – 28: la gamba sale disparada y cae en la boca de Paco
  const lt = t - T.s5, ct = twos(lt), u = t;
  const chew = t > FLY[1] && t < 26.0;
  const o = t < FLY[1] ? { expr: 'shock', brow: -.3, browUp: 20, px: -.4 + .4 * seg(t, FLY[0], FLY[1]), py: -.5 + .9 * seg(t, FLY[0], FLY[1]), colour: DRAINED } :
    chew ? { expr: 'puff', brow: -.2, browUp: 10, lid: .1, colour: DRAINED } :
    { expr: 'smile', brow: .5, lid: .45, py: .4, glint: seg(t, 26.2, 26.6), blink: t > 27.2 && t < 27.32 };
  const bob = chew ? Math.sin(t * 30) * 6 : 0;
  scene(1.04, 540, 1100, { t: ct, ...o }, () => {
    cunHand(g, 100, 1450, .8, .2, -.2);
    if (t < FLY[1]) {
      const pts = []; for (let k = 0; k < 8; k++) { const p = flyPos(t - k * .035); pts.push([p[0], p[1]]); }
      trail(g, e, pts, '#ffb07a', 10);
      const [x, y, r] = flyPos(t); gamba(g, x, y, 1.0, r);
    }
  }, bob);
  if (t > FLY[1] && t < FLY[1] + .5) bang('¡GLUP!', 800, 1150, 110, .1, '#7dff8a');
  says(t, POS);
}
function shot6(t) {   // 28 – 31.6: mamá trae una bandeja entera
  const lt = t - T.s6, ct = twos(lt), u = threes(t);
  const o = { expr: 'smile', brow: .4, lid: .2, px: -.5, py: .7, glint: seg(lt, .9, 1.3) };
  scene(1.04, 540, 1100, { t: ct, ...o }, () => {
    const a = 28.8, go = eo(seg(u, a - .7, a - .1)), back = ss(seg(u, a + .1, a + .7));
    if (u >= a) gambaTray(g, 540, 1540, 1.05, 12);
    if (u < a + .7) { const hx = -300 + (540 - 150 * .62 + 300) * go - 800 * back; if (u < a) gambaTray(g, hx + 150 * .62, 1530, 1.05, 12); mamaHand(g, hx, 1540, .62, u < a ? .35 : 0, .04); }
  });
  says(t, POS);
}
function shot7(t) {   // 31.6 – 38: el cuñado coge otra y vuelve a empezar; Paco se derrumba
  const lt = t - T.s7, ct = twos(lt), u = threes(t);
  const fall = eo(seg(u, 35.8, 36.1));
  const o = t < 33.0 ? { expr: 'smile', brow: .3, lid: .2, px: -.6, py: .7 } :
    t < 35.8 ? { expr: 'tense', brow: -.5, browUp: 12, px: -.6, py: .5, colour: DRAINED, sweat: seg(t, 33.5, 35.5) } :
    { expr: 'flat', brow: .8, lid: .7, colour: DRAINED };
  scene(1.04, 540, 1100, { t: ct, ...o }, () => {
    gambaTray(g, 540, 1560, 1.05, 11);
    const grab = eo(seg(u, 32.0, 32.4)), lift = ss(seg(u, 32.5, 33.2));
    cunHand(g, -500 + 900 * grab - 300 * lift, 1520 - 300 * lift, .8, u > 32.4 ? .7 : .1, -.3 * lift, u > 32.4 ? { gamba: true, t, grot: .1, gs: 1.3 } : {});
  }, 330 * fall);
  if (t > 35.8 && t < 36.4) bang('¡PLONK!', 540, 1250, 130, -.05, '#ffd23f');
  says(t, POS);
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.s2) shot1(t);
  else if (t < T.s3) shot2(t);
  else if (t < T.s4) shot3(t);
  else if (t < T.plof) shot4(t);
  else if (t < T.s5) over = shotImpact('¡PLOF!') || {};
  else if (t < T.s6) shot5(t);
  else if (t < T.s7) shot6(t);
  else shot7(t);
  advBadge(g, e, 24, t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
