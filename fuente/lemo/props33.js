// Atrezo del reel 33 «Envolver un regalo»: caja de cartón (envuelta, con hueco, celo, lazo, abierta), rollo de papel, rollo de celo, gato naranja (cabeza y pata)
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng } from './cel.js';
import { C } from './paco80.js';

export const K = {
  card: { f: '#cf9f62', s: '#93683a', h: '#efc88e', l: '#4a2e14' },
  cardIn: { f: '#6a4426', s: '#3e2614', l: '#2a180a' },
  paper: { f: '#2f9a6a', s: '#1c5e4a', h: '#7ad8a0', l: '#0e2e24' },
  ribbon: { f: '#d8323e', s: '#8a1a2e', h: '#ff8a7a', l: '#3a0a12' },
  cat: { f: '#f2a24a', s: '#c0682e', h: '#ffd08a', l: '#4a2410' },
  catW: { f: '#fff4e6', s: '#e0c8b4', l: '#4a2410' },
  tape: 'rgba(255,246,214,.5)',
};

const R4 = (x0, y0, x1, y1) => [[x0, y0, 1], [x1, y0, 1], [x1, y1, 1], [x0, y1, 1]];
function stars(g, seed, x0, y0, x1, y1, step = 70) {
  const R = rng(seed);
  for (let y = y0; y < y1; y += step) for (let x = x0 + ((y / step) % 2) * step / 2; x < x1; x += step) {
    const r = 11 + R() * 4, a = R() * TAU, P = [];
    for (let i = 0; i < 10; i++) { const aa = a + i / 10 * TAU, rr = i % 2 ? r * .45 : r; P.push([x + Math.cos(aa) * rr, y + Math.sin(aa) * rr, 1]); }
    g.fillStyle = '#ffd95a'; g.fill(path(P));
  }
}
const paperFill = seed => (g) => stars(g, seed, -400, -400, 400, 400, 64);

// —— caja: o = { wrap, gap, tapes, crinkle, bow (0..1), open, cat: fn(g) dibujada dentro de la caja abierta, torn } ——
const FRONT = R4(-180, -120, 180, 120), TOP = [[-180, -120, 1], [-120, -180, 1], [240, -180, 1], [180, -120, 1]], SIDE = [[180, -120, 1], [240, -180, 1], [240, 60, 1], [180, 120, 1]];
export function box(g, e, x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const skin = o.wrap ? K.paper : K.card;
  if (o.open) {
    cel(g, [[-120, -180, 1], [240, -180, 1], [230, -300, 1], [-130, -300, 1]], { ...K.card, so: [0, 10], lw: 4 });         // back flap
    cel(g, TOP, { ...K.cardIn, so: [0, 24], lw: 4 });
    if (o.cat) o.cat(g);
  } else cel(g, TOP, { ...skin, ho: [0, 8], lw: 4, clipFn: o.wrap ? paperFill(3) : null });
  cel(g, FRONT, { ...skin, so: [-20, -14], ho: [8, 6], lw: 4.5, clipFn: o.wrap ? paperFill(1) : null });
  cel(g, SIDE, { ...skin, f: skin.s, s: mix(skin.s, '#000000', .3), so: [-10, 0], lw: 4, clipFn: o.wrap ? (g) => { g.globalAlpha = .55; stars(g, 2, 150, -220, 260, 140, 64); g.globalAlpha = 1; } : null });
  if (o.open) {
    cel(g, [[-180, -120, 1], [-120, -180, 1], [-230, -230, 1], [-280, -160, 1]], { ...K.card, so: [8, 0], lw: 4 });           // left flap
    cel(g, [[180, -120, 1], [240, -180, 1], [330, -150, 1], [270, -90, 1]], { ...K.card, f: K.card.s, lw: 4 });                // right flap
    cel(g, [[-180, -120, 1], [180, -120, 1], [170, -40, 1], [-170, -40, 1]], { ...K.card, f: mix(K.card.f, '#ffffff', .1), so: [0, -10], lw: 4 }); // front flap folded down
  }
  if (o.gap) {   // cardboard strip the paper doesn't cover
    const gp = o.gap / 2;
    cel(g, [[-gp + 10, -120, 1], [gp + 10, -120, 1], [gp, 120, 1], [-gp, 120, 1]], { ...K.card, so: [-6, 0], lw: 3 });
    cel(g, [[-gp + 10, -120, 1], [-gp + 70, -180, 1], [gp + 70, -180, 1], [gp + 10, -120, 1]], { ...K.card, lw: 3 });
  }
  if (o.crinkle) {   // crumpled folds
    const R = rng(17);
    g.strokeStyle = rgba(K.paper.l, .7); g.lineWidth = 3;
    for (let i = 0; i < o.crinkle; i++) { const x0 = -170 + R() * 400, y0 = -170 + R() * 280; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + 20 + R() * 30, y0 + (R() - .5) * 40); g.lineTo(x0 + 40 + R() * 40, y0 + (R() - .5) * 30); g.stroke(); }
  }
  if (o.tapes) {
    const R = rng(29);
    for (let i = 0; i < o.tapes; i++) {
      const cx = -150 + R() * 360, cy = -160 + R() * 270, a = (R() - .5) * 2.4, L = 90 + R() * 120;
      g.save(); g.translate(cx, cy); g.rotate(a);
      g.fillStyle = K.tape; g.fillRect(-L / 2, -16, L, 32);
      g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2.5; g.strokeRect(-L / 2, -16, L, 32);
      g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(-L / 2 + 6, -11, L - 12, 4);
      g.restore();
    }
  }
  if (o.bow) {
    const b = o.bow;
    cel(g, R4(-24, -120, 24, 120), { ...K.ribbon, so: [-6, 0], lw: 3.5 });
    cel(g, [[6, -120, 1], [54, -120, 1], [114, -180, 1], [66, -180, 1]], { ...K.ribbon, lw: 3.5 });
    g.save(); g.translate(60, -168); g.scale(b, b);
    for (const sd of [-1, 1]) cel(g, [[0, 0], [sd * 70, -70], [sd * 110, -40], [sd * 100, 20], [sd * 50, 20]], { ...K.ribbon, so: [-8, -8], ho: [5, 5], lw: 4 });
    for (const sd of [-1, 1]) cel(g, [[0, 6, 1], [sd * 30, 80, 1], [sd * 60, 70, 1], [sd * 14, 4, 1]], { ...K.ribbon, f: K.ribbon.s, lw: 3.5 });
    cel(g, [[-22, -16], [22, -16], [26, 18], [-26, 18]], { ...K.ribbon, ho: [4, 4], lw: 4 });
    g.restore();
  }
  g.restore();
  if (e) { e.save(); e.translate(x, y); e.scale(s, s); e.fillStyle = '#000'; for (const P of [FRONT, TOP, SIDE]) e.fill(path(P)); e.restore(); }
}

// —— rollo de papel visto de canto (rueda hacia la izquierda dejando la tira) ——
export function paperRoll(g, x, y, r, ang, sheetTo) {
  if (sheetTo > x) cel(g, [[x, y - r * .3, 1], [sheetTo, y - r * .5, 1], [sheetTo + 20, y + r * 1.0, 1], [x, y + r, 1]], { ...K.paper, so: [0, -10], lw: 4,
    clipFn: (g) => stars(g, 7, x - 40, y - r, sheetTo + 60, y + r * 1.2, 56) });
  const P = []; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; P.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
  cel(g, P, { ...K.paper, so: [-10, -10], ho: [5, 5], lw: 4.5 });
  g.save(); g.translate(x, y); g.rotate(ang);
  g.strokeStyle = K.paper.l; g.lineWidth = 3; g.beginPath();
  for (let i = 0; i < 60; i++) { const a = i / 60 * TAU * 2.2, rr = r * .4 + (r * .52) * i / 60; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.stroke();
  const Q = []; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; Q.push([Math.cos(a) * r * .34, Math.sin(a) * r * .34]); }
  cel(g, Q, { ...K.card, so: [6, 6], lw: 3 });
  g.fillStyle = '#2a180a'; g.beginPath(); g.arc(0, 0, r * .2, 0, TAU); g.fill();
  g.restore();
}

// —— rollo de celo (de frente): el principio es una raya que casi no se ve ——
export function tapeRoll(g, e, x, y, s, ang) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const ring = (r) => { const P = []; for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; P.push([Math.cos(a) * r, Math.sin(a) * r]); } return P; };
  const outer = path(ring(300)), inner = path(ring(170));
  const body = new Path2D(); body.addPath(outer); body.addPath(inner);
  g.fillStyle = 'rgba(250,214,140,.82)'; g.fill(body, 'evenodd');
  g.save(); g.clip(body, 'evenodd');
  for (let r = 180; r < 300; r += 9) { g.strokeStyle = rgba('#a87a3a', .25); g.lineWidth = 2; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(-120, -150, 60, 22, -.7, 0, TAU); g.fill();
  g.restore();
  // cardboard core
  const core = new Path2D(); core.addPath(path(ring(170))); core.addPath(path(ring(140)));
  g.fillStyle = K.card.f; g.fill(core, 'evenodd'); g.strokeStyle = K.card.l; g.lineWidth = 4; g.stroke(path(ring(140)));
  g.strokeStyle = '#6a4a20'; g.lineWidth = 5; g.stroke(outer); g.stroke(path(ring(170)));
  // the hidden start
  g.rotate(ang); g.strokeStyle = 'rgba(140,100,50,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(286, -6); g.lineTo(302, 4); g.stroke();
  g.restore();
}

// —— gato naranja ——
export function catHead(g, e, x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
  for (const sd of [-1, 1]) {
    cel(g, [[sd * 40, -86, 1], [sd * 112, -190, 1], [sd * 130, -50, 1]], { ...K.cat, so: [sd * -10, -6], lw: 4.5 });
    cel(g, [[sd * 62, -88, 1], [sd * 108, -160, 1], [sd * 114, -74, 1]], { f: '#ffb0a8', l: K.cat.l, lw: 2.5 });
  }
  const P = [[-150, 10], [-136, -60], [-80, -100], [0, -112], [80, -100], [136, -60], [150, 10], [172, 40], [134, 52], [150, 78], [100, 96], [0, 112], [-100, 96], [-150, 78], [-134, 52], [-172, 40]];
  cel(g, P, { ...K.cat, so: [-20, -18], ho: [10, 8], lw: 5,
    sh: [[[-20, -112], [0, -60], [20, -112]], [[-60, -104], [-40, -70], [-26, -108]], [[60, -104], [40, -70], [26, -108]]] });   // forehead stripes
  cel(g, [[-70, 40], [-30, 22], [0, 30], [30, 22], [70, 40], [60, 86], [0, 104], [-60, 86]], { ...K.catW, so: [-6, -8], lw: 3.5 });   // muzzle
  for (const sd of [-1, 1]) {
    const ex = sd * 54, ey = -14, lid = o.lid || 0;
    if (o.blink) { line(g, [[ex - 30, ey + 4], [ex, ey + 14], [ex + 30, ey + 4]], K.cat.l, 6); continue; }
    const E = []; for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; E.push([ex + Math.cos(a) * 34, ey + Math.sin(a) * 36]); }
    cel(g, E, { f: '#d8ec5a', s: '#8aa82a', h: '#f8ffb0', so: [0, 10], lw: 4, l: K.cat.l, clipFn: (g) => {
      g.fillStyle = '#101808'; g.beginPath(); g.ellipse(ex + (o.px || 0) * 10, ey + 2, 7 * (o.pupil || 1), 30, 0, 0, TAU); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(ex - 12, ey - 14, 8, 10, 0, 0, TAU); g.fill();
      if (lid > 0) { g.fillStyle = K.cat.f; g.fillRect(ex - 40, ey - 40, 80, 76 * lid); g.fillStyle = K.cat.s; g.fillRect(ex - 40, ey - 40 + 76 * lid - 8, 80, 8); }
    } });
    if (lid > 0) line(g, [[ex - 34, ey - 36 + 76 * lid], [ex + 34, ey - 36 + 76 * lid]], K.cat.l, 5);
  }
  cel(g, [[-16, 30, 1], [16, 30, 1], [0, 48, 1]], { f: '#f07a8a', l: K.cat.l, lw: 3 });
  if (o.mouth === 'open') cel(g, [[-26, 58], [0, 52], [26, 58], [20, 92], [0, 100], [-20, 92]], { f: '#8e2f40', l: K.cat.l, lw: 4, clipFn: (g) => { g.fillStyle = '#fff'; for (const sx of [-16, 10]) { g.beginPath(); g.moveTo(sx, 54); g.lineTo(sx + 6, 70); g.lineTo(sx + 12, 54); g.fill(); } } });
  else line(g, [[-28, 60], [-14, 68], [0, 56], [14, 68], [28, 60]], K.cat.l, 4);
  for (const sd of [-1, 1]) for (const k of [-1, 0, 1]) line(g, [[sd * 70, 56 + k * 12], [sd * 190, 40 + k * 28]], '#3a2010', 2.5);
  g.restore();
  if (e) { e.save(); e.translate(x, y); e.scale(s, s); e.fillStyle = '#000'; e.fill(path(P)); e.restore(); }
}
export function catPaw(g, x, y, s, rot = 0, claws = 1) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[-46, 260], [-50, 40], [-60, -10], [-30, -50], [30, -50], [60, -10], [50, 40], [46, 260]], { ...K.cat, so: [-12, -10], ho: [6, 6], lw: 4.5,
    sh: [[[-50, 120], [50, 100], [50, 120], [-50, 140]], [[-50, 190], [50, 170], [50, 190], [-50, 210]]] });
  for (const k of [-1, 0, 1]) cel(g, [[k * 30 - 18, -40], [k * 30, -62], [k * 30 + 18, -40], [k * 30, -26]], { ...K.cat, so: [-4, -4], lw: 3.5 });
  if (claws) for (const k of [-1, 0, 1]) cel(g, [[k * 30 - 6, -58, 1], [k * 30, -58 - 30 * claws, 1], [k * 30 + 6, -58, 1]], { f: '#ffffff', l: K.cat.l, lw: 2.5 });
  g.fillStyle = '#ffb0a8'; g.beginPath(); g.ellipse(0, -6, 20, 14, 0, 0, TAU); g.fill();
  g.restore();
}
// trozo de papel roto (polígono dentado)
export function shard(g, x, y, s, rot, seed) {
  const R = rng(seed), P = [];
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, r = (30 + R() * 30) * s; P.push([x + Math.cos(a + rot) * r, y + Math.sin(a + rot) * r * .7, 1]); }
  cel(g, P, { ...K.paper, so: [-4, -4], lw: 3, clipFn: (g) => stars(g, seed, x - 80, y - 80, x + 80, y + 80, 40) });
}
