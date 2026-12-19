// Reel 41 «El décimo de la oficina» (Adviento día 21), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, vgrad, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines } from './fx.js';
import { cl, seg, ss, eo, twos, threes, C, paco, pacoHand, advBadge, caption, bokeh } from './paco80.js';
import { bubble } from './props34.js';
import { hand } from './props32.js';
import { neonText } from './props36.js';
import { officePlate, BACKDESK, desk, monitor, decimo, papeleta, papeletaPile, coworker, jefe, chair, SLEEVE } from './props41.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { todos: 6.2, jefe: 9.6, toca: 12.2, solo: 15, pide: 18.6, imp: 22.2, imp2: 22.2 + 2 / 24, plan: 24.2, caro: 28.4, vuelve: 30.6, total: 34.6 };
const DESK = 1520;
const PL = officePlate();
const CAPS = [
  [0, T.todos, '21 de diciembre:\nel décimo de la *oficina*'],
  [T.todos, T.jefe, 'todos llevan\n*décimo*'],
  [T.jefe, T.toca, 'el *jefe*\ntambién'],
  [T.toca, T.solo, '¿y si\n*toca*?'],
  [T.solo, T.pide, 'el lunes:\ntú *solo*'],
  [T.pide, T.imp, 'a por\nun *décimo*'],
  [T.imp2, T.plan, 'quedan:\n*cero*'],
  [T.plan, T.caro, 'plan B:\n*papeletas*'],
  [T.caro, T.vuelve, '*140*€ en\npapeletas'],
  [T.vuelve, T.total, 'vuelve la\n*compañera*'],
  [T.total, DUR, 'total:\n*160*€'],
];
const SAY = [
  [0.8, 3.3, 'comp', '¿Te pillo uno?\nSon 20 €'],
  [3.4, 6.1, 'paco', 'Yo no juego.\nEs tirar el dinero.'],
  [9.9, 12.1, 'jefe', '¡Si toca, cerramos\nla oficina!'],
  [18.8, 20.4, 'paco', '¿Te queda\nalgún décimo?'],
  [20.5, 22.15, 'comp', 'Se acabaron\nayer.'],
  [31.0, 33.6, 'comp', '¡Me ha sobrado\nun décimo!'],
  [35.2, 37.95, 'paco', '…trae.'],
];
const DRAINED = { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' };
const SLEEVE2 = { f: '#e8913e', s: '#a85a2a', h: '#ffc890', l: '#3a1a08' };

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
    if (t < a || t >= b || !pos[who]) continue;
    const p = pos[who];
    bubble(g, p[0], p[1], txt, p[2], p[3], { who: 'paco', label: who === 'comp' ? 'COMPAÑERA' : who === 'jefe' ? 'JEFE' : undefined, pop: eo(seg(t - a, 0, .15)), fs: 56 });
  }
}
function shotImpact(txt, size = 200, col = '#12081e') {
  g.fillStyle = '#f8f4ff'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 540, cy: 1150, col: '#1a0e2a', n: 120, a: 1, r0: 160 });
  g.save(); g.font = `700 ${size}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.translate(540, 1150); g.rotate(-.08); g.fillText(txt, 0, 0); g.restore();
  return { expo: 1.1 };
}
// encuadre de la mesa de Paco: fondo de oficina, Paco detrás de su mesa, monitor a la izquierda
function atDesk(z, o, extra, front) {
  zoomed(z, 540, 1250, () => {
    g.drawImage(PL.bgC, 0, 0); e.drawImage(PL.bgE, 0, 0);
    if (extra) extra();
    paco(g, e, 600, 1100, .85, o);
    if (o.stub) {}
    desk(g, e, DESK, { mug: 900 });
    monitor(g, e, 170, DESK - 160, .78, 1);
    if (front) front();
  });
}
// la mano de la compañera desde la izquierda; p 0..1 entra; con décimo si dec
function compHand(t, p, dec = true, wave = 0) {
  const x = -260 + 520 * eo(p), y = 1340 + Math.sin(t * 3) * 6, rot = -.12 + wave;
  if (dec) decimo(g, e, x + 170 * Math.cos(rot), y + 170 * Math.sin(rot) - 6, .8, rot, { glow: .7 });
  hand(g, x, y, .95, dec ? .55 : 0, rot, SLEEVE);
}

function shotOffer(t) {   // 0 – 6.2: la compañera ofrece un décimo; «yo no juego»
  const ct = twos(t), u = threes(t);
  const p = seg(u, .2, .8) - ss(seg(u, 5.2, 6.1));
  const o = t < 3.4 ? { expr: 'flat', px: -.8, py: .3, blink: t > 2.2 && t < 2.3 } : { expr: 'smile', brow: .4, browUp: 6, lid: .35, px: -.3, py: .1 };
  atDesk(1 + .03 * seg(t, 0, 6.2), { t: ct, ...o }, null, () => compHand(t, p));
  says(t, { comp: [400, 760, 250, 1250], paco: [600, 690, 600, 870] });
}
const CW = [[150, 880, 0, '#ffb0d0'], [420, 870, 1, '#9ad8ff'], [690, 885, 2, '#ffd890']];
function shotAll(t) {   // 6.2 – 9.6: todos levantan su décimo
  const lt = t - T.todos, ct = twos(lt), u = threes(lt);
  zoomed(1 + .02 * seg(lt, 0, 3.4), 540, 1100, () => {
    g.drawImage(PL.bgC, 0, 0); e.drawImage(PL.bgE, 0, 0);
    CW.forEach(([x, y, k, rc], i) => coworker(g, e, x, y + Math.sin(lt * 4 + i) * 4, .5, k, { up: eo(seg(u, .2 + i * .6, .6 + i * .6)), rimC: rc }));
    g.drawImage(PL.bgC, 0, BACKDESK, W, H - BACKDESK, 0, BACKDESK, W, H - BACKDESK);
    e.fillStyle = '#000'; e.fillRect(0, BACKDESK, W, H - BACKDESK);
    const o = lt < 1.6 ? { expr: 'smile', brow: .4, browUp: 6, lid: .3, px: -.7, py: -.3 } : { expr: 'flat', brow: .2, browUp: 4, px: -.9, py: -.4, sweat: seg(ct, 2.4, 3.3) };
    paco(g, e, 860, 1420, .62, { t: ct, ...o });
    desk(g, e, 1720, { keys: false });
  });
  CW.forEach(([x], i) => { const a = .2 + i * .6; if (lt > a && lt < a + .7) bang('¡yo!', x + 40, 600 + (i % 2) * 30, 80, (i - 1) * .1, '#fff3b0'); });
}
function shotBoss(t) {   // 9.6 – 12.2: el jefe también
  const lt = t - T.jefe, u = threes(lt);
  zoomed(1.25, 540, 900, () => {
    g.drawImage(PL.bgC, 0, 0); e.drawImage(PL.bgE, 0, 0);
    jefe(g, e, 520, 1080 + Math.sin(lt * 3) * 4, .9, eo(seg(u, .1, .5)));
  });
  says(t, { jefe: [440, 700, 520, 880] });
}
function shotThink(t) {   // 12.2 – 15: ¿y si toca?
  const lt = t - T.toca, ct = twos(lt);
  zoomed(1 + .05 * seg(lt, 0, 2.8), 540, 1100, () => {
    bokeh(g, e, 41, lt * 30);
    g.fillStyle = 'rgba(20,10,40,.3)'; g.fillRect(0, 0, W, H);
    const R = rng(7);
    for (let i = 0; i < 6; i++) { const x = 120 + R() * 840, y = 700 + R() * 1100 - lt * 40 * (1 + R()); decimo(g, e, x, y, .45 + R() * .2, (R() - .5) * .8 + Math.sin(lt * 2 + i) * .1, { glow: .8 }); }
    paco(g, e, 540, 1180, 1.05, { t: ct, expr: 'tense', brow: -.2, browUp: 10, px: Math.sin(threes(lt) * 7) * .9, py: -.3, sweat: seg(ct, .4, 2.6) });
  });
}
function shotAlone(t) {   // 15 – 18.6: imaginación: el lunes, la oficina vacía
  const lt = t - T.solo, ct = twos(lt), u = threes(lt);
  zoomed(1.02, 540, 1100, () => {
    g.drawImage(PL.bgC, 0, 0);
    e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
    CW.forEach(([x, y], i) => { chair(g, x, y + 70, .5, i === 1 ? u * .8 : 0); });
    g.drawImage(PL.bgC, 0, BACKDESK, W, H - BACKDESK, 0, BACKDESK, W, H - BACKDESK);
    g.fillStyle = 'rgba(16,8,40,.62)'; g.fillRect(0, 0, W, H);
    CW.forEach(([x], i) => neonText(g, e, '¡ME JUBILO!', x, 1080 - (i % 2) * 20, 40, ['#ff5ab0', '#7dff8a', '#4fd4ff'][i], .5 + .5 * (Math.floor(t * 4 + i) % 2), (i - 1) * .06));
    const o = lt < 1.4 ? { expr: 'flat', px: -.9, py: -.3, colour: undefined } : { expr: 'shock', brow: -.3, browUp: 16, px: 0, py: 0, colour: DRAINED };
    paco(g, e, 860, 1420, .62, { t: ct, ...o });
    desk(g, e, 1720, { keys: false });
    monitor(g, e, 560, 1720 - 140, .6, .5 + .5 * (Math.floor(t * 9) % 3 ? 1 : 0));
  });
  if (lt > 1.4 && lt < 2.2) bang('¡SOLO!', 800, 1000, 96, .1, '#bfe6ff');
}
function shotAsk(t) {   // 18.6 – 24.2: ¿queda alguno? — se acabaron ayer
  if (t >= T.imp && t < T.imp2) return shotImpact('¡AGOTADOS!', 170);
  const lt = t - T.pide, ct = twos(lt), u = threes(lt);
  if (t >= T.imp2) {
    const k = t - T.imp2;
    zoomed(1.12 + .04 * seg(k, 0, 2), 600, 1150, () => {
      bokeh(g, e, 9, k * 20); g.fillStyle = 'rgba(30,10,50,.45)'; g.fillRect(0, 0, W, H);
      speedLines(g, Math.floor(k * 12), { type: 'radial', cx: 600, cy: 1100, col: '#f6efff', n: 60, a: .35, r0: 520 });
      paco(g, e, 600, 1150, .95, { t: twos(k), expr: 'shock', brow: -.4, browUp: 20, py: .2, colour: DRAINED });
    });
    return;
  }
  const o = t < 20.5 ? { expr: 'smile', brow: .5, browUp: 10, px: -.9, py: .2, glint: seg(t, 18.7, 19) } : { expr: 'tense', brow: -.2, browUp: 10, px: -.9, py: .2, sweat: seg(ct, 2.2, 3.5) };
  atDesk(1.05, { t: ct, ...o }, null, () => compHand(t, seg(u, .1, .6), false, t > 20.5 ? Math.sin(t * 14) * .12 : 0));
  says(t, { paco: [620, 690, 600, 870], comp: [360, 760, 250, 1260] });
}
const DROPS = Array.from({ length: 24 }, (_, k) => 24.5 + k * .21);
function shotPlan(t) {   // 24.2 – 30.6: papeletas de todos lados
  const lt = t - T.plan, ct = twos(lt), u = threes(t);
  const n = DROPS.filter(a => u >= a + .25).length;
  const spent = Math.round(140 * n / 24 / 5) * 5;
  const o = n < 10 ? { expr: 'smile', brow: .5, browUp: 8, px: .2, py: .8, glint: seg(t, 24.3, 24.7) } : t < T.caro ? { expr: 'tense', brow: -.2, browUp: 10, px: .2, py: .8, sweat: seg(ct, 2, 4) } :
    { expr: 'shock', brow: -.4, browUp: 18, px: 0, py: .4, colour: DRAINED };
  atDesk(1.04, { t: ct, ...o }, null, () => {
    papeletaPile(g, 560, DESK + 10, n, 3);
    DROPS.forEach((a, k) => {
      const p = (u - a) / .45; if (p < 0 || p > 1) return;
      const side = k % 2, inn = Math.sin(p * Math.PI);
      const x = side ? W + 260 - 520 * inn : -260 + 520 * inn, y = 1300 + (k % 3) * 60;
      if (p < .55) papeleta(g, side ? x - 150 : x + 150, y - 10, .7, side ? .2 : -.2, [2, 5, 10][k % 3], ['#bfe8c8', '#ffe0a0', '#c8d8ff'][k % 3]);
      hand(g, x, y, .9, p < .55 ? .55 : 0, side ? .15 : -.15, side ? SLEEVE2 : SLEEVE, { flip: !!side });
    });
  });
  if (n > 0) bang('-' + spent + ' €', 800, 1760, 70 + n * 2, -.06, n > 16 ? '#ff6a5a' : '#fff3b0');
  if (n > 0 && t < T.caro) bang('x' + n, 250, 1760, 64, .08, '#bfe8c8');
}
function shotBack(t) {   // 30.6 – 38: «¡me ha sobrado uno!» … «…trae»
  const lt = t - T.vuelve, ct = twos(lt), u = threes(t);
  const o = t < 31.6 ? { expr: 'flat', lid: .4, px: -.7, py: .3, sweat: .6 } : t < 34.2 ? { expr: 'shock', brow: -.4, browUp: 18, px: -.8, py: .3, colour: DRAINED } :
    { expr: 'flat', lid: .5 + .1 * Math.sin(t * 30), brow: -.4, browUp: 4, px: -.9, py: .4, sweat: seg(ct, 4, 6) };
  const grab = seg(u, 35.6, 36.4);
  atDesk(1 + .03 * seg(lt, 0, 7.4), { t: ct, ...o }, null, () => {
    papeletaPile(g, 560, DESK + 10, 24, 3);
    compHand(t, seg(u, 30.7, 31.2), true);
    if (t > 35.3) pacoHand(g, 1150 - 420 * eo(grab), 1330, .8, 1 - grab * .6, .05);
  });
  if (t > 31.6 && t < 32.4) bang('¡¿QUÉ?!', 880, 960, 70, .1, '#fff3b0');
  says(t, { comp: [400, 760, 250, 1250], paco: [660, 700, 620, 880] });
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.todos) shotOffer(t);
  else if (t < T.jefe) shotAll(t);
  else if (t < T.toca) shotBoss(t);
  else if (t < T.solo) shotThink(t);
  else if (t < T.pide) shotAlone(t);
  else if (t < T.plan) over = shotAsk(t) || {};
  else if (t < T.vuelve) shotPlan(t);
  else shotBack(t);
  advBadge(g, e, 21, t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
