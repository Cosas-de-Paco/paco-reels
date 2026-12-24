// Atrezo del reel 45 «El regalo horrible»: autorretrato al óleo del cuñado (marco dorado, ojos que siguen) y trozos de papel de regalo
import { W, H, TAU, cel, line, path, mix, rgba, rng, airbrush, vgrad } from './cel.js';
import { C } from './paco80.js';
import { K } from './props33.js';
import { CUN } from './props44.js';

const R4 = (x0, y0, x1, y1) => [[x0, y0, 1], [x1, y0, 1], [x1, y1, 1], [x0, y1, 1]];
const OIL = { bg0: '#1e3a3a', bg1: '#4a2a4a', halo: '#e8a85a' };
const CHAIR = { f: '#8a2a3a', s: '#5a1428', h: '#c85a5a', l: '#2a0a12' };
const MOUS = { f: '#3a2214', s: '#1e100a', h: '#6a4228', l: '#120804' };

// cuadro: marco dorado 400x500 (local), el cuñado pintado al óleo. o = { px, py (mirada -1..1), blink, wink, rot, plaque }
export function portrait(g, e, x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  g.fillStyle = 'rgba(20,8,24,.45)'; g.fillRect(-196, -238, 412, 512);   // sombra en la pared/mesa
  cel(g, R4(-200, -250, 200, 250), { ...C.gold, so: [-14, -14], ho: [8, 8], lw: 5 });
  cel(g, R4(-176, -226, 176, 226), { ...C.gold, f: C.gold.s, s: mix(C.gold.s, '#000000', .35), so: [10, 10], lw: 3.5 });
  for (const [cx, cy] of [[-188, -238], [188, -238], [-188, 238], [188, 238], [0, -242], [0, 242]]) cel(g, [[cx - 22, cy], [cx, cy - 22], [cx + 22, cy], [cx, cy + 22]], { ...C.gold, ho: [4, 4], lw: 3.5 });
  // lienzo
  g.save(); g.beginPath(); g.rect(-160, -210, 320, 420); g.clip();
  vgrad(g, -160, -210, 320, 420, [[0, OIL.bg0], [1, OIL.bg1]]);
  airbrush(g, 0, -40, 190, 210, OIL.halo, .55, .9);
  const R = rng(45);   // pinceladas
  for (let i = 0; i < 70; i++) { const px = -160 + R() * 320, py = -210 + R() * 420, a = R() * TAU, L = 14 + R() * 26;
    g.strokeStyle = rgba(R() < .5 ? '#ffd8a0' : '#2a1a3a', .18); g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L); g.stroke(); }
  // sillón detrás
  cel(g, [[-150, 40], [-140, -120], [-90, -170], [90, -170], [140, -120], [150, 40], [150, 220, 1], [-150, 220, 1]], { ...CHAIR, so: [-12, -12], ho: [6, 6], lw: 4 });
  // jersey mostaza (busto, posa de tres cuartos)
  cel(g, [[-170, 230, 1], [-150, 130], [-96, 92], [96, 92], [150, 130], [170, 230, 1]], { ...CUN, so: [-22, -16], ho: [10, 8], lw: 4.5 });
  cel(g, [[-40, 94], [0, 140], [40, 94]], { ...CUN, f: CUN.s, lw: 3.5 });   // cuello de pico
  line(g, [[-30, 120], [0, 150], [30, 120]], C.gold.f, 4);   // cadena de oro
  cel(g, [[-36, 52], [36, 52], [32, 100], [-32, 100]], { ...C.skin, so: [-8, -12], lw: 4 });   // cuello
  // cabeza
  const head = [[-96, -40], [-90, -110], [-50, -146], [0, -152], [50, -146], [90, -110], [96, -40], [84, 20], [50, 62], [0, 76], [-50, 62], [-84, 20]];
  cel(g, head, { ...C.skin, so: [-16, -14], ho: [8, 8], rim: { c: '#ffc08a', d: [5, 0] }, lw: 4.5 });
  // pelo engominado hacia atrás con brillo
  cel(g, [[-98, -62], [-96, -120], [-56, -162], [0, -172], [60, -164], [98, -122], [98, -64], [80, -100], [40, -124], [-10, -128], [-60, -112], [-86, -86]], { ...C.hair, f: '#3a2418', s: '#1e100a', h: '#a07050', l: '#120804', so: [-10, -8], lw: 4,
    hi: [[[-40, -150], [20, -158], [60, -146], [20, -142]]] });
  // cejas (una levantada, chulería)
  line(g, [[-70, -66], [-46, -74], [-20, -70]], MOUS.l, 9);
  line(g, [[20, -78], [46, -92], [72, -86]], MOUS.l, 9);
  // ojos entornados
  const px = Math.max(-1, Math.min(1, o.px || 0)), py = Math.max(-1, Math.min(1, o.py || 0));
  for (const [ex, wk] of [[-44, 0], [46, 1]]) {
    const shut = o.blink || (o.wink && wk);
    if (shut) { line(g, [[ex - 22, -40], [ex, -34], [ex + 22, -40]], C.eyeL, 5); continue; }
    const P = path([[ex - 24, -40], [ex, -54], [ex + 24, -40], [ex, -28]]);
    g.fillStyle = C.eyeW; g.fill(P);
    g.save(); g.clip(P);
    g.fillStyle = '#3a2a1a'; g.beginPath(); g.arc(ex + px * 12, -40 + py * 6, 10, 0, TAU); g.fill();
    g.fillStyle = '#0a0606'; g.beginPath(); g.arc(ex + px * 12, -40 + py * 6, 5, 0, TAU); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(ex + px * 12 - 3, -44 + py * 6, 2.6, 0, TAU); g.fill();
    g.fillStyle = C.skin.s; g.fillRect(ex - 26, -58, 52, 12);   // párpado caído
    g.restore();
    line(g, [[ex - 26, -46], [ex, -50], [ex + 26, -44]], C.eyeL, 5);
  }
  // nariz
  cel(g, [[0, -30], [16, 4], [8, 18], [-12, 16], [-18, 4]], { ...C.nose, so: [-6, -6], lw: 3.5 });
  // bigote
  cel(g, [[-6, 22], [-40, 22], [-70, 38], [-58, 48], [-24, 40], [0, 36], [24, 40], [58, 48], [70, 38], [40, 22], [6, 22]], { ...MOUS, so: [-6, -6], ho: [3, 3], lw: 4 });
  // sonrisa de suficiencia
  line(g, [[-26, 52], [0, 58], [30, 48], [40, 40]], C.eyeL, 4.5);
  line(g, [[-4, 66], [4, 66]], C.skin.s, 3);   // hoyuelo
  g.restore();
  // placa
  if (o.plaque !== false) {
    cel(g, R4(-90, 214, 90, 246), { ...C.gold, f: '#f2d27a', so: [-4, -4], lw: 3 });
    g.font = '700 22px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#4d3210'; g.fillText('AUTORRETRATO', 0, 231);
  }
  g.restore();
  if (e) { e.save(); e.translate(x, y); e.rotate(o.rot || 0); e.scale(s, s); e.fillStyle = '#000'; e.fillRect(-205, -255, 410, 510); e.restore(); }
}
// mirada del cuadro hacia un punto (tx, ty)
export function lookAt(x, y, tx, ty) { return { px: Math.max(-1, Math.min(1, (tx - x) / 380)), py: Math.max(-1, Math.min(1, (ty - y) / 380)) }; }

// trozos de papel de regalo que salen volando desde (x, y) en el instante t0
export function scraps(g, t, t0, x, y, n = 10, seed = 1) {
  const dt = t - t0; if (dt < 0 || dt > 1.6) return;
  const R = rng(seed);
  for (let i = 0; i < n; i++) {
    const vx = (R() - .3) * 900, vy = -500 - R() * 700, w = 40 + R() * 70, h = 30 + R() * 50, sp = (R() - .5) * 14;
    const px = x + vx * dt, py = y + vy * dt + 1100 * dt * dt;
    g.save(); g.translate(px, py); g.rotate(sp * dt + R() * 3);
    cel(g, [[-w / 2, -h / 2, 1], [w / 2, -h / 2 + 6], [w / 2 - 6, h / 2, 1], [-w / 2 + 4, h / 2 - 6]], { ...K.paper, so: [-5, -5], lw: 3 });
    g.fillStyle = '#ffd95a'; g.beginPath(); g.arc(0, 0, 6, 0, TAU); g.fill();
    g.restore();
  }
}
