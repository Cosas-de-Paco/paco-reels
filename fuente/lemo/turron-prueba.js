// Reel de prueba (turrón, 8 dic): ejemplo de escena con paco80.js
import { canvas, W, H, TAU, cel, line, path, ribbon, mix, rgba, rng, airbrush, vgrad, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines, flare, lamp } from './fx.js';
import { cl, seg, ss, eo, twos, threes, C, BULBS, salonPlate, paco, pacoHand, granHand, turron, plate, advBadge, caption, bokeh } from './paco80.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 12.5;
const T = { insert: 3.8, eyes: 6.0, impact: 8.0, grab: 8.0 + 2 / 24, shock: 9.6 };
const { bgC, bgE } = salonPlate();
const CAPS = [[0, T.insert, '8 de diciembre:\nqueda el último *turrón*'], [T.insert, T.impact, 'nadie lo coge\npor *educación*'], [T.shock, DUR, 'la abuela\nno tiene *ese* problema']];

function shotRoom(t) {   // 0 – 3.8: Paco staring at the last piece
  const lt = t, z = 1 + .05 * ss(seg(lt, 0, T.insert)), cx = 560, cy = 1200;
  for (const [x, c] of [[g, bgC], [e, bgE]]) { x.save(); x.translate(cx, cy); x.scale(z, z); x.translate(-cx, -cy); x.drawImage(c, 0, 0); x.restore(); }
  g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy);
  e.save(); e.translate(cx, cy); e.scale(z, z); e.translate(-cx, -cy);
  const ct = twos(lt);
  // eyes dart: plate → camera → plate
  const look = ct < 1.2 ? [-.5, .7] : ct < 1.9 ? [0, 0] : [-.55, .75];
  const blink = Math.abs(ct - 1.5) < .06;
  paco(g, e, 620, 1010, .98, { t: ct, px: look[0], py: look[1], blink, expr: 'flat', brow: .2, sweat: ct > 2.4 ? seg(ct, 2.4, 3.8) : 0 });
  // front table edge + plate + turrón
  g.drawImage(bgC, 0, 1330, W, H - 1330, 0, 1330, W, H - 1330); e.fillStyle = '#000'; e.fillRect(0, 1330, W, H - 1330);
  plate(g, 330, 1560, .82);
  turron(g, 330, 1520, .78, -.04);
  // a light sweeping over the turrón (move light, not drawings)
  const sx = -200 + 900 * seg(lt, .6, 2.2);
  g.save(); g.globalCompositeOperation = 'source-atop'; g.restore();
  lamp(null, e, 330 + (sx - 300) * .2, 1500, 20, '#fff2c0', .5 * Math.sin(Math.PI * seg(lt, .6, 2.2)));
  g.restore(); e.restore();
}
function shotInsert(t) {   // 3.8 – 6.0: the piece, Paco's hand creeping in
  const lt = t - T.insert, ct = twos(lt);
  bokeh(g, e, 21, -lt * 30);
  // table surface
  cel(g, [[-10, 1260, 1], [W + 10, 1260, 1], [W + 10, H + 10, 1], [-10, H + 10, 1]], { ...C.cloth, lw: 4 });
  plate(g, 540, 1360, 1.9);
  turron(g, 520, 1270, 1.9, -.05);
  // highlight band sliding over the turrón (light sweep on a held cel)
  const bx = -300 + 1500 * seg(lt, .2, 1.6);
  g.save(); g.beginPath(); g.rect(270, 1130, 540, 250); g.clip(); g.globalCompositeOperation = 'screen';
  const gr = g.createLinearGradient(bx - 90, 0, bx + 90, 0); gr.addColorStop(0, 'rgba(255,240,200,0)'); gr.addColorStop(.5, 'rgba(255,244,214,.55)'); gr.addColorStop(1, 'rgba(255,240,200,0)');
  g.fillStyle = gr; g.fillRect(0, 1100, W, 320); g.restore();
  if (lt > .2 && lt < 1.8) flare(e, 700, 1220, .35 * Math.sin(Math.PI * seg(lt, .2, 1.8)), '#ffe6a0', { ghosts: false, streak: 500 });
  // hand creeps in, trembling on threes
  const ht = threes(lt), reach = ss(seg(ht, .5, 2.2)), trem = Math.sin(ht * 40) * 6;
  pacoHand(g, 1180 - 380 * reach, 1170 + trem, 1.25, .6, -.05);
}
function shotEyes(t) {   // 6.0 – 8.0: extreme close-up on the eyes, light bands, sweat
  const lt = t - T.eyes, ct = twos(lt);
  LWK.k = .6;
  bokeh(g, e, 33, 0);
  const shake = lt > 1.4 ? Math.sin(lt * 90) * 3 : 0;
  paco(g, e, 540 + shake, 1240, 3.4, { t: ct, px: -.15 + (ct > 1.0 ? .25 : 0), py: .4, lid: ct > .9 ? .32 : .12, brow: .9, browUp: -10, expr: 'tense', sweat: seg(ct, 0, 1.6), glint: ct > 1.5 ? seg(ct, 1.5, 1.8) : 0 });
  LWK.k = 1;
  // coloured light band sweeping across the held cel
  const by = -400 + 2600 * seg(lt, .1, 1.4);
  g.save(); g.globalCompositeOperation = 'screen';
  const gr = g.createLinearGradient(0, by - 160, 0, by + 160); gr.addColorStop(0, 'rgba(255,80,150,0)'); gr.addColorStop(.5, 'rgba(255,90,160,.28)'); gr.addColorStop(1, 'rgba(255,80,150,0)');
  g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
}
function shotImpact(t) {   // 2 frames: inverted silhouette over radial lines
  g.fillStyle = '#f8f4ff'; g.fillRect(0, 0, W, H);
  speedLines(g, 7, { type: 'radial', cx: 560, cy: 1250, col: '#1a0e2a', n: 120, a: 1, r0: 120 });
  const [tc, tg] = canvas(W, H); granHand(tg, 520, 1180, 1.5, .2, .5); turron(tg, 560, 1270, 1.9, -.05);
  tg.globalCompositeOperation = 'source-in'; tg.fillStyle = '#12081e'; tg.fillRect(0, 0, W, H);
  g.drawImage(tc, 0, 0);
  return { expo: 1.1 };
}
function shotGrab(t) {   // grandma's hand takes it; Paco's hand frozen
  const lt = t - T.grab, ct = twos(lt);
  const sh = Math.max(0, 1 - lt * 3) * 18, sx = Math.sin(lt * 70) * sh, sy = Math.cos(lt * 55) * sh;
  g.save(); g.translate(sx, sy); e.save(); e.translate(sx, sy);
  bokeh(g, e, 21, -(T.grab - T.insert) * 30);
  cel(g, [[-10, 1260, 1], [W + 10, 1260, 1], [W + 10, H + 10, 1], [-10, H + 10, 1]], { ...C.cloth, lw: 4 });
  plate(g, 540, 1360, 1.9);
  const up = ss(seg(ct, .35, 1.3));
  turron(g, 560 - 560 * up, 1270 - 700 * up, 1.9, -.05 - .5 * up);
  granHand(g, 520 - 560 * up, 1180 - 700 * up, 1.5, .85, .5);
  pacoHand(g, 800, 1170, 1.25, .6, -.05);
  g.restore(); e.restore();
}
function shotShock(t) {   // Paco frozen, colour drained, speed lines
  const lt = t - T.shock, ct = twos(lt);
  const z = 1 + .12 * eo(seg(lt, 0, .25));
  vgrad(g, 0, 0, W, H, [[0, '#3a2a6a'], [1, '#1a1030']]);
  speedLines(g, Math.floor(lt * 12), { type: 'radial', cx: 540, cy: 1000, col: '#c8b8ff', n: 110, a: .55, r0: 260 });
  g.save(); g.translate(540, 1100); g.scale(z, z); g.translate(-540, -1100);
  paco(g, e, 540, 1000, 1.25, { t: 0, expr: 'shock', brow: -.4, browUp: 18, px: 0, py: 0, colour: { f: '#e6d2e4', s: '#a490c0', h: '#fff4fa', l: '#4a2a4a' } });
  g.restore();
  if (ct > 1.2) { g.save(); g.globalAlpha = seg(ct, 1.2, 1.6); g.font = '700 120px Fredoka'; g.fillStyle = '#ffd23f'; g.strokeStyle = '#2a0a2a'; g.lineWidth = 10; g.textAlign = 'center';
    g.rotate(-.12); g.strokeText('ñam', 170, 760); g.fillText('ñam', 170, 760); g.restore(); }
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.insert) shotRoom(t);
  else if (t < T.eyes) shotInsert(t);
  else if (t < T.impact) shotEyes(t);
  else if (t < T.grab) over = shotImpact(t) || {};
  else if (t < T.shock) shotGrab(t);
  else shotShock(t);
  advBadge(g, e, 8, t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
