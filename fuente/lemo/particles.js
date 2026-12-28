// Partículas para el 80s Cel de Paco. Todas son función pura de t (cada fotograma se calcula sin estado previo).
import { TAU, rgba, hash } from './cel.js';

const fl = Math.floor;
const H1 = (i, k) => hash(i * 13.37 + k * 101.9);

// Polvo en suspensión: motas que flotan; brillan solo dentro del haz de luz (beam(x,y) → 0..1)
export function dust(g, e, t, o) {
  const { x0, y0, x1, y1, n = 120, seed = 1, beam = () => 1, col = '#fff2d0' } = o;
  const w = x1 - x0, h = y1 - y0;
  for (let i = 0; i < n; i++) {
    const s = seed * 1000 + i;
    const vx = (H1(s, 1) - .5) * 14, vy = -4 - H1(s, 2) * 10;
    let x = x0 + ((H1(s, 3) * w + vx * t + Math.sin(t * (.4 + H1(s, 4) * .6) + H1(s, 5) * TAU) * 22) % w + w) % w;
    let y = y0 + ((H1(s, 6) * h + vy * t + Math.cos(t * (.3 + H1(s, 7) * .5) + H1(s, 8) * TAU) * 16) % h + h) % h;
    const b = beam(x, y); if (b < .02) continue;
    const r = .9 + H1(s, 9) * 2.4, tw = .55 + .45 * Math.sin(t * (2 + H1(s, 10) * 3) + s);
    const a = b * tw * (.35 + H1(s, 11) * .5);
    g.fillStyle = rgba(col, a); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    if (e && r > 2) { e.fillStyle = rgba(col, a * .6); e.beginPath(); e.arc(x, y, r * 2.4, 0, TAU); e.fill(); }
  }
}

// Vapor: bocanadas que suben, se ensanchan, se retuercen y se apagan
export function steam(g, t, o) {
  const { x, y, rate = 7, life = 2.6, rise = 170, spread = 26, col = '#ffffff', a = .22, seed = 3 } = o;
  const i0 = fl((t - life) * rate), i1 = fl(t * rate);
  g.save(); g.globalCompositeOperation = 'screen';
  for (let i = i0; i <= i1; i++) {
    const s = seed * 977 + i, age = t - i / rate; if (age < 0 || age > life) continue;
    const u = age / life;
    const px = x + (H1(s, 1) - .5) * spread + Math.sin(age * 2.1 + H1(s, 2) * TAU) * 30 * u + Math.sin(age * 5.3 + s) * 8 * u;
    const py = y - rise * age * (1 - u * .35);
    const r = 14 + 60 * u + H1(s, 3) * 10;
    const al = a * Math.sin(Math.PI * Math.min(1, u * 1.15)) * (.6 + H1(s, 4) * .4);
    const gr = g.createRadialGradient(px, py, 0, px, py, r);
    gr.addColorStop(0, rgba(col, al)); gr.addColorStop(.6, rgba(col, al * .4)); gr.addColorStop(1, rgba(col, 0));
    g.fillStyle = gr; g.beginPath(); g.ellipse(px, py, r * (1 + u * .4), r, Math.sin(s) * .5, 0, TAU); g.fill();
  }
  g.restore();
}

// Chispas de bengala: emisor que puede moverse (pos(t) → [x,y]); cada chispa sale con velocidad, cae con gravedad,
// deja una estela corta y algunas se parten en dos. Color: blanco → amarillo → naranja. Pinta en g y en el emisivo e.
export function sparks(g, e, t, o) {
  const { pos, rate = 260, life = .5, speed = [260, 820], grav = 900, t0 = -1e9, seed = 7 } = o;
  const i0 = Math.max(fl((t - life) * rate), fl(t0 * rate)), i1 = fl(t * rate);
  const at = (s, birth, age) => {
    const [bx, by] = pos(birth);
    const ang = H1(s, 1) * TAU, sp = speed[0] + (speed[1] - speed[0]) * Math.pow(H1(s, 2), 1.6);
    const drag = Math.exp(-age * 2.2);
    const d = (1 - drag) / 2.2;
    return [bx + Math.cos(ang) * sp * d, by + Math.sin(ang) * sp * d + .5 * grav * age * age];
  };
  for (const x of [g, e]) { if (!x) continue; x.save(); x.globalCompositeOperation = 'lighter'; x.lineCap = 'round'; }
  for (let i = i0; i <= i1; i++) {
    const s = seed * 7919 + i, birth = i / rate, age = t - birth;
    const L = life * (.45 + H1(s, 3) * .55); if (age < 0 || age > L) continue;
    const u = age / L;
    const [x, y] = at(s, birth, age), [px, py] = at(s, birth, Math.max(0, age - .035));
    const col = u < .25 ? '#fffbe8' : u < .6 ? '#ffd860' : '#ff8a2a';
    const a = 1 - u * u, w = 2.6 * (1 - u) + .8;
    g.strokeStyle = rgba(col, a); g.lineWidth = w; g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke();
    if (e) { e.strokeStyle = rgba(col, a * .8); e.lineWidth = w * 3; e.beginPath(); e.moveTo(px, py); e.lineTo(x, y); e.stroke(); }
    if (H1(s, 5) < .3 && u > .45) {   // se parte: dos ramitas cortas
      for (const k of [-1, 1]) { const ang = H1(s, 6) * TAU + k * .9, r = 10 + 16 * (u - .45);
        g.strokeStyle = rgba('#ffe07a', a * .8); g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(ang) * r, y + Math.sin(ang) * r); g.stroke(); }
    }
  }
  // núcleo de la bengala
  const [cx, cy] = pos(t);
  for (const x of [g, e]) { if (!x) continue; const r = x === g ? 22 : 70; const gr = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    gr.addColorStop(0, 'rgba(255,255,245,1)'); gr.addColorStop(.3, 'rgba(255,230,150,.8)'); gr.addColorStop(1, 'rgba(255,160,60,0)');
    x.fillStyle = gr; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.fill(); }
  for (const x of [g, e]) if (x) x.restore();
}

// Ascuas/brasas que suben y parpadean (humo de la bengala, chimenea, velas)
export function embers(g, e, t, o) {
  const { x, y, rate = 14, life = 2.2, rise = 120, spread = 60, seed = 11 } = o;
  const i0 = fl((t - life) * rate), i1 = fl(t * rate);
  for (let i = i0; i <= i1; i++) {
    const s = seed * 331 + i, age = t - i / rate; if (age < 0 || age > life) continue;
    const u = age / life;
    const px = x + (H1(s, 1) - .5) * spread + Math.sin(age * 3 + s) * 20 * u, py = y - rise * age;
    const a = (1 - u) * (.5 + .5 * Math.sin(age * 23 + s));
    g.fillStyle = rgba('#ffb050', a); g.beginPath(); g.arc(px, py, 2.2, 0, TAU); g.fill();
    if (e) { e.fillStyle = rgba('#ff8a30', a * .7); e.beginPath(); e.arc(px, py, 7, 0, TAU); e.fill(); }
  }
}
