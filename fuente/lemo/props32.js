// Atrezo del reel 32: mano genérica con manga (mamá), turrón mordido, migas, nieve en la ventana
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng } from './cel.js';
import { C, turron } from './paco80.js';

// hand reaching right from the left (like granHand) with any sleeve colour; o.flip mirrors it
export function hand(g, x, y, s, closed = 0, rot = 0, sleeve = C.gran, o = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(o.flip ? -s : s, s);
  cel(g, [[-700, -110], [-40, -88], [-40, 88], [-700, 110]], { ...sleeve, so: [0, -30], ho: [0, 10], lw: 5 });
  cel(g, [[-80, -96], [-30, -94], [-30, 94], [-80, 96]], { ...sleeve, f: mix(sleeve.f, '#000000', .15), lw: 5 });
  const fl = 1 - closed;
  for (let k = 0; k < 4; k++) { const fy = -48 + k * 32, L = 70 + 40 * fl + (k === 1 || k === 2 ? 14 : 0);
    cel(g, [[0, fy - 13], [L, fy - 10 + 14 * closed], [L + 14, fy + 3 + 18 * closed], [L, fy + 14 + 18 * closed], [0, fy + 14]], { ...C.skin, so: [0, -6], lw: 4 }); }
  cel(g, [[-20, -64], [40, -66], [60, -10], [50, 60], [-20, 66]], { ...C.skin, so: [0, -16], ho: [0, 6], lw: 4.5 });
  cel(g, [[40, -40 + 18 * closed], [80, -60], [100, -40], [70, -10 + 20 * closed]], { ...C.skin, so: [0, -6], lw: 4 });
  if (o.ring) cel(g, [[34, 6], [50, 6], [50, 26], [34, 26]], { ...C.gold, ho: [2, 2], lw: 3 });
  g.restore();
}
// turrón with 0, 1 or 2 bites taken from its right end
export function bitten(g, x, y, s, rot, bites) {
  const [tc, tg] = canvas(W, H);
  turron(tg, x, y, s, rot);
  tg.globalCompositeOperation = 'destination-out';
  const ex = x + Math.cos(rot) * 125 * s, ey = y + Math.sin(rot) * 125 * s;
  const B = bites >= 2 ? [[0, -40], [10, 10], [0, 60], [-90, -20], [-80, 40]] : bites ? [[0, -40], [10, 10], [0, 60]] : [];
  for (const [dx, dy] of B) { tg.beginPath(); tg.arc(ex + dx * s * Math.cos(rot) - dy * s * Math.sin(rot), ey + dx * s * Math.sin(rot) + dy * s * Math.cos(rot), 46 * s, 0, TAU); tg.fill(); }
  g.drawImage(tc, 0, 0);
}
export function crumbs(g, x, y, n, t = 0) {
  const R = rng(91);
  for (let i = 0; i < n; i++) {
    const cx = x + (R() - .5) * 260, cy = y + (R() - .5) * 60 + (t ? (t * 300 * R()) % 300 : 0), r = 6 + R() * 9;
    cel(g, [[cx - r, cy], [cx, cy - r * .7], [cx + r, cy + 1], [cx + 2, cy + r * .7]], { ...C.turron, so: [-2, -2], lw: 2 });
  }
}
export function snow(g, e, wx, wy, ww, wh, t) {
  const R = rng(5);
  g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip();
  for (let i = 0; i < 110; i++) {
    const sp = 50 + R() * 60, x0 = wx + R() * ww, y = wy + ((R() * wh + t * sp) % wh), x = x0 + Math.sin(t * 1.5 + i) * 8, r = 2 + R() * 3.5;
    g.fillStyle = rgba('#ffffff', .7 + R() * .3); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  }
  g.restore();
  // window panes drawn over? frame stays visible (drawn in plate); paint the frame bars again on top
  const fr = { f: '#8a5a44', s: '#5a3434', h: '#c08a6a', l: '#2a1414' };
  for (const r of [[wx + ww / 2 - 9, wy, 18, wh], [wx, wy + wh * .45, ww, 16]]) cel(g, [[r[0], r[1], 1], [r[0] + r[2], r[1], 1], [r[0] + r[2], r[1] + r[3], 1], [r[0], r[1] + r[3], 1]], { ...fr, so: [-4, -5], ho: [3, 3], lw: 3 });
}
