// Prueba 28 dic 2026: Paco con relieve (normal maps), ruido procedural, translucidez de piel (SSS) y partículas. ?fx=0 = sin las técnicas (antes)
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, airbrush, vgrad, LWK } from './cel.js';
import { makePost } from './post.js';
import { lamp } from './fx.js';
import { seg, ss, eo, twos, C, BULBS, salonPlate, paco, bokeh } from './paco80.js';
import { makeMat } from './mat.js';
import { dust, steam, sparks, embers } from './particles.js';

const qs = new URLSearchParams(location.search);
const FX = qs.get('fx') !== '0';
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H), [lc, l] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
const mat = FX ? makeMat() : null;
await document.fonts.load('700 64px Fredoka');

const DUR = 10, CUT = 5.2;
const { bgC, bgE } = salonPlate();

const MUG = { f: '#e9e4f4', s: '#9c94c0', h: '#ffffff', l: '#2e2a52' };
function mug(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  cel(g, [[70, -70], [128, -66], [140, -10], [110, 40], [70, 40], [70, 14], [100, 10], [108, -30], [92, -44], [70, -44]], { ...MUG, so: [-8, -6], lw: 4 });   // asa
  cel(g, [[-90, -110, 1], [90, -110, 1], [80, 90], [60, 110], [-60, 110], [-80, 90]], { ...MUG, so: [-26, -10], ho: [10, 6], lw: 4.5,
    sh: [[[-90, -70], [90, -70], [90, -52], [-90, -52]]] });
  cel(g, [[-90, -110], [-60, -126], [0, -132], [60, -126], [90, -110], [60, -96], [0, -92], [-60, -96]], { f: '#6a3424', s: '#3e1a14', h: '#a8664a', l: '#2a1010', so: [-10, -4], ho: [8, 4], lw: 4 });   // chocolate
  for (const [x0, c] of [[-50, '#c8333e'], [10, '#2ea58c']]) cel(g, [[x0, -20], [x0 + 26, -40], [x0 + 52, -20], [x0 + 26, 0]], { f: c, s: mix(c, '#000', .35), l: '#2a1020', so: [-4, -4], lw: 3 });   // rombos
  g.restore();
}
function hangLamp(g, e, x, y, ang) {
  g.save(); g.translate(x, y); g.rotate(ang);
  line(g, [[0, -500], [0, -40]], '#1a1020', 5);
  cel(g, [[-26, -44, 1], [26, -44, 1], [96, 40, 1], [-96, 40, 1]], { f: '#e8a83a', s: '#9a5a22', h: '#ffe08a', l: '#3a1a08', so: [-14, 0], ho: [6, 0], lw: 4 });
  g.restore();
  if (e) { e.save(); e.translate(x, y); e.rotate(ang); lamp(g, e, 0, 44, 30, '#fff0c0', 1); e.restore(); }
}
function fist(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  cel(g, [[-80, 60], [80, 40], [130, 600, 1], [-60, 600, 1]], { ...C.hood, so: [-20, -10], ho: [10, 4], lw: 5 });
  cel(g, [[-86, 40], [84, 20], [90, 70], [-80, 90]], { ...C.hood, f: mix(C.hood.f, '#000000', .12), lw: 5 });
  cel(g, [[-70, -40], [-20, -70], [50, -66], [80, -20], [70, 40], [-70, 50]], { ...C.skin, so: [-12, -10], ho: [6, 4], lw: 4.5 });
  for (const yy of [-36, -6, 20]) line(g, [[-40, yy], [-60, yy + 6]], C.skin.l, 3);
  cel(g, [[40, -60], [80, -96], [100, -80], [80, -30]], { ...C.skin, so: [-6, -6], lw: 4 });
  g.restore();
}

function shotRoom(t) {   // 0 – 5.2: lámpara que se balancea, vapor del chocolate, polvo en el haz
  const ct = twos(t);
  const sw = .5 * Math.sin(t * 1.9 + .4) * (1 - .25 * seg(t, 0, 5)), px0 = 540, py0 = -180, Lc = 520;
  const lx = px0 + Math.sin(sw) * Lc, ly = py0 + Math.cos(sw) * Lc;
  const lightPos = { x: lx - Math.sin(sw) * 60, y: ly + Math.cos(sw) * 60, z: 380, col: '#ffe8c0', k: 1.25 };
  g.drawImage(FX ? mat.plate(bgC, { light: lightPos, relief: 4, strength: .75, grain: .1, amb: [.55, .5, .68] }) : bgC, 0, 0);
  e.drawImage(bgE, 0, 0);
  // Paco en su capa
  l.clearRect(0, 0, W, H);
  const look = [(lx - 620) / 520, -.9];
  paco(l, e, 620, 1010, .98, { t: ct, px: Math.max(-1, Math.min(1, look[0])), py: look[1], blink: Math.abs(ct - 2.6) < .06, expr: ct > 3.4 ? 'smile' : 'flat', brow: ct > 3.4 ? -.3 : .2 });
  if (FX) mat.layer(g, e, lc, { light: lightPos, origin: [620, 1010], scale: .98, amb: [.46, .4, .58], relief: 10, strength: .9, spec: .55, sss: 1, back: '#ff9a6a', backK: .35, backDir: [.8, -.2] });
  else g.drawImage(lc, 0, 0);
  // mesa delante + taza
  g.drawImage(bgC, 0, 1330, W, H - 1330, 0, 1330, W, H - 1330); e.fillStyle = '#000'; e.fillRect(0, 1330, W, H - 1330);
  l.clearRect(0, 0, W, H); mug(l, 360, 1560, 1.15);
  if (FX) mat.layer(g, null, lc, { light: lightPos, origin: [360, 1560], scale: 1.15, amb: [.5, .45, .6], relief: 12, strength: .85, spec: 1.3, shine: 60, sss: 0, tint: .3, micro: .2, skin: ['#000001', '#000001', '#000001'] });
  else g.drawImage(lc, 0, 0);
  // cono de luz de la lámpara (volumen) y polvo dentro
  const dir = [Math.sin(sw) * -1 * 0 + Math.sin(sw), Math.cos(sw)];
  const beam = (x, y) => { const dx = x - lightPos.x, dy = y - lightPos.y, d = Math.hypot(dx, dy); if (d < 20) return 0;
    const c = (dx * dir[0] + dy * dir[1]) / d; return Math.max(0, (c - .82) / .18) * Math.max(0, 1 - d / 1500); };
  if (FX) {
    g.save(); g.globalCompositeOperation = 'screen';
    g.translate(lightPos.x, lightPos.y); g.rotate(-sw);
    const gr = g.createLinearGradient(0, 0, 0, 1300); gr.addColorStop(0, 'rgba(255,230,170,.22)'); gr.addColorStop(1, 'rgba(255,230,170,0)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(-60, 0); g.lineTo(60, 0); g.lineTo(560, 1300); g.lineTo(-560, 1300); g.closePath(); g.fill(); g.restore();
    dust(g, e, t, { x0: 0, y0: 200, x1: W, y1: 1500, n: 420, seed: 4, beam, col: '#fff4d8' });
    steam(g, t, { x: 360, y: 1405, rate: 6, life: 2.8, rise: 150, spread: 40, a: .26 });
  }
  hangLamp(g, e, lx, ly, -sw);
}

function shotSparkler(t) {   // 5.2 – 10: primer plano, contraluz del árbol, bengala que ilumina la cara
  const lt = t - CUT, ct = twos(lt);
  bokeh(g, e, 21, -lt * 24);
  g.fillStyle = 'rgba(10,6,24,.35)'; g.fillRect(0, 0, W, H);
  // ventana/árbol detrás: luz cálida a contraluz arriba a la derecha
  airbrush(g, 980, 520, 600, 600, '#ffb070', .35, 1); airbrush(e, 980, 520, 460, 460, '#ff9a50', .35, 1);
  const lit = lt > .45;
  const pos = tt => { const u = tt - CUT; return [230 + 90 * Math.sin(u * 1.3), 1440 + 60 * Math.sin(u * 2.6) - 40 * seg(u, 0, 1)]; };
  const [sx, sy] = pos(t);
  const flick = 1 + .18 * Math.sin(t * 37) + .1 * Math.sin(t * 91);
  const lightPos = lit ? { x: sx, y: sy, z: 170, col: '#ffe2a0', k: 1.05 * flick } : { x: 300, y: 1500, z: 200, col: '#ffe2a0', k: .25 };
  l.clearRect(0, 0, W, H);
  const zx = 560, zy = 1080, s = 2.0 + .06 * ss(seg(lt, 0, 4.8));
  paco(l, e, zx, zy, s, { t: ct, px: lit ? -.55 : -.2, py: lit ? .55 : .3, blink: Math.abs(ct - 3.2) < .06, expr: lit ? 'smile' : 'flat', brow: lit ? -.4 : .1, glint: lit ? .8 : 0 });
  // mano con la bengala
  line(l, [[sx, sy], [sx - 40, sy + 300]], '#5a5a66', 6);
  fist(l, sx - 40, sy + 350, .9);
  if (FX) mat.layer(g, e, lc, { light: lightPos, origin: [zx, zy], scale: s, amb: [.24, .2, .38], relief: 9, strength: 1, spec: .45, sss: 1.2, groove: .8,
    back: '#ffa060', backK: 1.6, backDir: [.75, -.65], sssCol: '#ff4a2a' });
  else g.drawImage(lc, 0, 0);
  if (lit) {
    if (FX) { sparks(g, e, t, { pos, t0: CUT + .45, rate: 280, life: .55 }); steam(g, t, { x: sx, y: sy - 20, rate: 5, life: 2.4, rise: 110, spread: 30, a: .12, col: '#d8d0e8', seed: 9 }); embers(g, e, t, { x: sx, y: sy, rate: 10 }); }
    else lamp(g, e, sx, sy, 26, '#ffe2a0', 1);
  }
}

function render(t) {
  for (const x of [g, e, l]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  if (t < CUT) shotRoom(t); else shotSparkler(t);
  ov.clearRect(0, 0, W, H);
  post.render(sc, gc, Math.round(t * 24), ovc, {});
}
window.TEXTS = () => [];
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
