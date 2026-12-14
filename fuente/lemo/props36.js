// Atrezo del reel 36 «Las luces del vecino»: fachada de noche con dos balcones, barandilla, tiras de luces, neón (reno, estrella, letrero),
// Papá Noel (escalador e hinchable), el vecino a contraluz con gorro de Papá Noel, cajas, regleta con ladrones, contador de la luz, ventanas del barrio
import { canvas, W, H, TAU, cel, line, path, mix, rgba, rng, vgrad, airbrush } from './cel.js';
import { lamp } from './fx.js';
import { C, BULBS } from './paco80.js';

export const V = {
  wall: { f: '#6a4c70', s: '#45304e', h: '#8e6a8a', l: '#22142a' },
  slab: { f: '#8a7a96', s: '#5a4a68', h: '#b8a8c4', l: '#22142a' },
  rail: { f: '#2a2238', s: '#140e1e', h: '#5a4a72', l: '#0a0610' },
  frame: { f: '#4a3448', s: '#2a1a2e', h: '#7a5a72', l: '#120a16' },
  red: { f: '#d8323c', s: '#8a1e34', h: '#ff7a6a', l: '#3a0a12' },
  white: { f: '#f6f0f4', s: '#c2b2cc', h: '#ffffff', l: '#4a3a58' },
  box: { f: '#c89a5e', s: '#8e6436', h: '#ecc488', l: '#3e2410' },
  sil: { f: '#1c1230', s: '#0c0818', l: '#05030a' },
  plastic: { f: '#eeeaf2', s: '#b0a8c0', h: '#ffffff', l: '#3a3448' },
};
// balcón de Paco (izquierda) y del vecino (derecha); alturas de barandilla, suelo del balcón y puerta
export const PX = 290, VX = 800, RAIL = 1290, SLAB = 1450, DOOR = 960, ROOF = 820;
const R4 = (x0, y0, x1, y1) => [[x0, y0, 1], [x1, y0, 1], [x1, y1, 1], [x0, y1, 1]];
const circ = (x, y, rx, ry = rx, n = 22) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; p.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]); } return p; };

// —— el barrio: edificios del fondo y ventanas (las ventanas se pintan en cada fotograma para poder apagarlas en cadena) ——
export const CITY = (() => {
  const R = rng(361), bld = [], wins = [];
  let x = -30;
  while (x < W + 30) {
    const w = 110 + R() * 140, top = 560 + R() * 200;
    bld.push([x, top, w]);
    for (let yy = top + 24; yy < ROOF - 30; yy += 30) for (let xx = x + 12; xx < x + w - 16; xx += 24) if (R() < .45)
      wins.push({ x: xx, y: yy, w: 10, h: 14, c: R() < .7 ? '#ffd27a' : '#ff9a6a', d: .35 + Math.abs(xx - 540) / 540 * .9 + R() * .1 });
    x += w + 8;
  }
  for (const cx of [PX, VX]) for (const dx of [-170, 40]) wins.push({ x: cx + dx, y: 1610, w: 130, h: 190, c: '#ffc27a', d: .12 + R() * .1, big: 1 });
  return { bld, wins };
})();
// out = segundos desde el apagón (< 0: todo encendido)
export function drawWindows(g, e, out = -1) {
  for (const w of CITY.wins) {
    const on = out < 0 || out < w.d;
    if (w.big) {
      cel(g, R4(w.x - 10, w.y - 10, w.x + w.w + 10, w.y + w.h + 10), { ...V.frame, lw: 3 });
      if (on) { const gr = g.createLinearGradient(0, w.y, 0, w.y + w.h); gr.addColorStop(0, '#ffe2a8'); gr.addColorStop(1, '#d8845a'); g.fillStyle = gr; }
      else g.fillStyle = '#120c22';
      g.fillRect(w.x, w.y, w.w, w.h);
      g.fillStyle = on ? 'rgba(120,60,60,.35)' : 'rgba(0,0,0,.3)'; g.fillRect(w.x + w.w / 2 - 4, w.y, 8, w.h); g.fillRect(w.x, w.y + w.h * .45, w.w, 8);
      if (on && e) { e.fillStyle = rgba(w.c, .35); e.fillRect(w.x, w.y, w.w, w.h); }
    } else {
      g.fillStyle = on ? mix(w.c, '#ffffff', .3) : '#1a1430'; g.fillRect(w.x, w.y, w.w, w.h);
      if (on && e) { e.fillStyle = rgba(w.c, .75); e.fillRect(w.x - 2, w.y - 2, w.w + 4, w.h + 4); }
    }
  }
}

// —— fachada de noche (se pinta una vez); lit = false: puertas apagadas ——
export function facade(lit = true) {
  const [bgC, bg] = canvas(W, H), [bgE, be] = canvas(W, H);
  const R = rng(36);
  vgrad(bg, 0, 0, W, H, [[0, '#0c0a2a'], [.28, '#24185a'], [.42, '#4a2a6a'], [1, '#1a1030']]);
  for (let i = 0; i < 80; i++) { bg.fillStyle = rgba('#ffffff', .25 + R() * .6); const s = R() < .1 ? 3 : 2; bg.fillRect(R() * W, R() * 700, s, s); }
  cel(bg, circ(120, 600, 44), { f: '#fff4d8', s: '#d8c8a8', so: [12, 6], l: '#8a7a60', lw: 3 }); lamp(null, be, 120, 600, 46, '#fff0c0', .45);
  for (const [x, top, w] of CITY.bld) cel(bg, R4(x, top, x + w, ROOF + 20), { f: mix('#1e1638', '#2e2250', R()), s: '#140e28', so: [-10, 0], l: '#0a0618', lw: 3 });
  // nuestro edificio
  cel(bg, R4(-10, ROOF - 20, W + 10, ROOF + 22), { ...V.slab, so: [0, -10], ho: [0, 5], lw: 4 });   // cornisa
  cel(bg, R4(-10, ROOF + 22, W + 10, H + 10), { ...V.wall, lw: 4 });
  airbrush(bg, 540, 1700, 700, 300, '#1a1030', .5, .9);
  cel(bg, R4(520, ROOF + 22, 566, H + 10), { ...V.wall, f: V.wall.h, s: V.wall.f, so: [-12, 0], lw: 3 });   // pilastra entre balcones
  for (const cx of [PX, VX]) {
    cel(bg, R4(cx - 150, DOOR - 22, cx + 150, SLAB), { ...V.frame, so: [-10, -10], lw: 4 });
    const x0 = cx - 128, x1 = cx + 128, y0 = DOOR;
    if (lit) { const gr = bg.createLinearGradient(0, y0, 0, SLAB); gr.addColorStop(0, '#ffdca0'); gr.addColorStop(1, '#d88a5e'); bg.fillStyle = gr; }
    else bg.fillStyle = '#100a1e';
    bg.fillRect(x0, y0, x1 - x0, SLAB - y0);
    if (lit) { airbrush(bg, cx, 1100, 120, 160, '#fff4d0', .5, .9); be.fillStyle = rgba('#ffb070', .28); be.fillRect(x0, y0, x1 - x0, SLAB - y0); }
    // cortinas
    for (const s of [-1, 1]) cel(bg, [[cx + s * 128, y0, 1], [cx + s * 70, y0, 1], [cx + s * 96, y0 + 200], [cx + s * 112, SLAB, 1], [cx + s * 128, SLAB, 1]],
      { f: lit ? '#c86a7a' : '#2a1a30', s: lit ? '#8a3a5a' : '#180e20', so: [s * 14, 0], l: '#2a0e1e', lw: 3 });
    // suelo del balcón (losa)
    cel(bg, R4(cx - 240, SLAB, cx + 240, SLAB + 46), { ...V.slab, so: [0, -12], ho: [0, 5], lw: 4 });
    bg.fillStyle = 'rgba(10,4,20,.45)'; bg.fillRect(cx - 230, SLAB + 46, 460, 26);
  }
  return { bgC, bgE };
}
// barandilla delante del balcón
export function railing(g, cx) {
  for (let x = cx - 226; x <= cx + 226; x += 32) cel(g, R4(x - 4, RAIL, x + 4, SLAB), { ...V.rail, lw: 2.5 });
  cel(g, R4(cx - 236, SLAB - 18, cx + 236, SLAB - 6), { ...V.rail, lw: 3 });
  cel(g, R4(cx - 240, RAIL - 14, cx + 240, RAIL + 6), { ...V.rail, ho: [0, 4], lw: 3.5 });
}

// —— luces ——
// tira con n bombillas de (x0,y0) a (x1,y1); o.on: 0/1 o función (i) → 0..1; o.off: desfase de color; o.r: tamaño; o.sag: caída
export function lightString(g, e, x0, y0, x1, y1, n, o = {}) {
  const sag = o.sag ?? 40, r = o.r || 11, cols = o.cols || BULBS;
  const P = u => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + sag * 4 * u * (1 - u)];
  g.save(); g.strokeStyle = '#14301e'; g.lineWidth = 4; g.beginPath();
  for (let i = 0; i <= 16; i++) { const p = P(i / 16); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke(); g.restore();
  for (let i = 0; i < n; i++) {
    const [x, y] = P((i + .5) / n), c = cols[(i + (o.off || 0)) % cols.length];
    const on = typeof o.on === 'function' ? o.on(i) : (o.on ?? 1);
    g.fillStyle = '#14301e'; g.fillRect(x - 4, y - 2, 8, 8);
    g.fillStyle = on > 0 ? mix(c, '#ffffff', .55) : mix(c, '#000000', .6);
    g.beginPath(); g.ellipse(x, y + r * .9, r * .7, r, 0, 0, TAU); g.fill();
    if (on > 0 && e) lamp(null, e, x, y + r * .9, r * 1.5, c, .9 * on);
  }
}
// tubo de neón: segs = listas de puntos ([x,y,1] = esquina viva)
export function neon(g, e, segs, col, w = 8, a = 1) {
  if (a <= 0) return;
  for (const s of segs) {
    const P = path(s, false);
    if (e) { e.save(); e.lineCap = e.lineJoin = 'round'; e.strokeStyle = rgba(col, .5 * a); e.lineWidth = w * 3.4; e.stroke(P); e.strokeStyle = rgba(col, a); e.lineWidth = w * 1.2; e.stroke(P); e.restore(); }
    g.save(); g.lineCap = g.lineJoin = 'round'; g.globalAlpha = a; g.strokeStyle = mix(col, '#000000', .3); g.lineWidth = w; g.stroke(P);
    g.strokeStyle = mix(col, '#ffffff', .7); g.lineWidth = w * .45; g.stroke(P); g.restore();
  }
}
export function neonText(g, e, txt, x, y, size, col, a = 1, rot = 0) {
  if (a <= 0) return;
  for (const [ctx, isE] of [[e, 1], [g, 0]]) {
    if (!ctx) continue;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `700 ${size}px Fredoka`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    if (isE) { ctx.strokeStyle = rgba(col, .55 * a); ctx.lineWidth = size * .28; ctx.strokeText(txt, 0, 0); ctx.fillStyle = rgba(col, a); ctx.fillText(txt, 0, 0); }
    else { ctx.globalAlpha = a; ctx.strokeStyle = mix(col, '#000000', .35); ctx.lineWidth = size * .12; ctx.strokeText(txt, 0, 0); ctx.fillStyle = mix(col, '#ffffff', .7); ctx.fillText(txt, 0, 0); }
    ctx.restore();
  }
}
const RENO = [
  [[-90, 0], [-60, -30], [40, -34], [80, -10], [70, 30], [-80, 30], [-90, 0]],
  [[60, -25], [95, -85], [130, -96], [142, -80], [106, -62], [80, -20]],
  [[-60, 30, 1], [-72, 112, 1]], [[-30, 30, 1], [-18, 112, 1]], [[40, 30, 1], [28, 112, 1]], [[66, 24, 1], [82, 112, 1]],
  [[110, -94], [100, -142], [78, -164]], [[101, -138], [126, -162]], [[124, -96], [138, -140], [162, -152]],
  [[-90, -4], [-112, -26]],
];
export function reindeer(g, e, x, y, s, col = '#7adfff', a = 1, flip = 1) {
  neon(g, e, RENO.map(sg => sg.map(p => [x + p[0] * s * flip, y + p[1] * s, p[2]])), col, 7 * Math.max(.6, s), a);
  lamp(g, e, x + 142 * s * flip, y - 80 * s, 10 * s, '#ff3a4a', a);   // nariz roja
}
export function star(g, e, x, y, r, rot = 0, a = 1) {
  const p = []; for (let i = 0; i <= 10; i++) { const ang = rot + i / 10 * TAU - Math.PI / 2, rr = i % 2 ? r * .45 : r; p.push([x + Math.cos(ang) * rr, y + Math.sin(ang) * rr, 1]); }
  cel(g, p.slice(0, 10), { ...C.gold, ho: [5, 5], lw: 4 });
  neon(g, e, [p], '#ffd23f', 9, a);
  lamp(null, e, x, y, r * .9, '#ffe27a', .8 * a);
}

// —— Papá Noel (k = inflado 0..1; hinchable gigante o escalador colgado de la cuerda) ——
export function santa(g, e, x, y, s, o = {}) {
  const k = o.k ?? 1; if (k <= 0) return;
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s * (.3 + .7 * k), s * k);
  cel(g, circ(0, 0, 150, 170), { ...V.red, so: [-22, -16], ho: [10, 8], lw: 5 });                         // barriga
  cel(g, R4(-150, 40, 150, 84), { f: '#2a1a22', l: '#0a0610', lw: 4 }); cel(g, R4(-30, 36, 30, 88), { ...C.gold, lw: 3 });   // cinturón
  for (const sx of [-1, 1]) cel(g, [[sx * 120, -80], [sx * 230, -200 + (o.arms || 0) * 120], [sx * 260, -160 + (o.arms || 0) * 120], [sx * 150, -20]], { ...V.red, so: [sx * -8, -8], lw: 4.5 });
  for (const sx of [-1, 1]) cel(g, circ(sx * 250, -190 + (o.arms || 0) * 120, 34), { ...V.white, lw: 4 });   // guantes
  cel(g, circ(0, -210, 92, 86), { ...C.skin, so: [-12, -10], lw: 4.5 });                                     // cara
  cel(g, [[-100, -220], [-80, -140], [-40, -96], [0, -80], [40, -96], [80, -140], [100, -220], [60, -170], [0, -150], [-60, -170]], { ...V.white, so: [-8, -6], lw: 4 });  // barba
  cel(g, [[-104, -260, 1], [104, -260, 1], [60, -340], [140, -360], [160, -330], [0, -330], [-96, -300]], { ...V.red, so: [-8, -6], lw: 4 });   // gorro
  cel(g, R4(-110, -282, 110, -248), { ...V.white, lw: 4 }); cel(g, circ(158, -340, 22), { ...V.white, lw: 3.5 });
  for (const sx of [-34, 34]) { g.fillStyle = '#2a1424'; g.beginPath(); g.ellipse(sx, -226, 9, 13, 0, 0, TAU); g.fill(); }
  cel(g, circ(0, -200, 16), { ...C.nose, lw: 3 });
  g.restore();
}

// —— el vecino, a contraluz (su puerta está encendida detrás): bigote, gorro de Papá Noel, ojos blancos ——
export function neighbor(g, e, x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const rim = { c: o.rimC || '#ffd890', d: [-10, 4] };
  const body = [[-250, 260], [-150, 150], [150, 150], [250, 260], [290, 900, 1], [-290, 900, 1]];
  cel(g, body, { ...V.sil, rim, lw: 5 });
  const hp = circ(0, -20, 140, 160);
  cel(g, hp, { ...V.sil, rim: { c: '#ffe8b0', d: [-12, 6] }, lw: 5 });
  cel(g, [[-100, 66], [-44, 40], [0, 54], [44, 40], [100, 66], [64, 96], [0, 80], [-64, 96]], { f: '#08040e', rim: { c: '#ffe8b0', d: [0, 4] }, l: '#05030a', lw: 3 });   // bigote
  // gorro
  cel(g, [[-150, -120], [-80, -240], [40, -260], [150, -200], [230, -120], [200, -80], [130, -150], [150, -120]], { ...V.red, so: [10, -6], rim: { c: '#ffb0a0', d: [-6, 4] }, lw: 4.5 });
  cel(g, [[-168, -150, 1], [168, -150, 1], [168, -96, 1], [-168, -96, 1]], { ...V.white, f: '#e8dce8', so: [6, -6], lw: 4 });
  cel(g, circ(218, -82, 32), { ...V.white, f: '#e8dce8', lw: 4 });
  // ojos
  if (!o.noEyes) eyes(g, 0, -34, o.px || 0, o.angry || 0, o.blink);
  // brazo con el mando
  const arm = o.arm ?? 0, ax = 230, ay = 330 - 280 * arm;
  if (arm > 0) {
    cel(g, [[190, 220], [270, 250], [ax + 40, ay + 40], [ax - 30, ay + 30]], { ...V.sil, rim, lw: 5 });
    cel(g, circ(ax + 4, ay + 20, 46, 40), { ...V.sil, rim, lw: 4 });
    cel(g, R4(ax - 16, ay - 90, ax + 26, ay + 10), { f: '#2a2a36', h: '#6a6a80', ho: [4, 4], l: '#05030a', lw: 4 });
  }
  g.restore();
  if (e) { e.save(); e.translate(x, y); e.scale(s, s); e.fillStyle = '#000'; e.fill(path(body)); e.fill(path(hp)); e.restore(); }
  if (arm > 0 && o.led) lamp(g, e, x + (ax + 5) * s, y + (ay - 70) * s, 14 * s, '#ff3a3a', o.led);
}
// ojos blancos de dibujo (para siluetas y para el apagón): (x,y) centro, px mirada -1..1
export function eyes(g, x, y, px = 0, angry = 0, blink = 0, sp = 50, r = 22) {
  for (const sx of [-1, 1]) {
    const ex = x + sx * sp;
    if (blink) { g.strokeStyle = '#fff8e0'; g.lineWidth = 5; g.beginPath(); g.moveTo(ex - r, y); g.lineTo(ex + r, y); g.stroke(); continue; }
    g.fillStyle = '#fff8e0'; g.beginPath(); g.ellipse(ex, y, r * .8, r * (1 - angry * .45), 0, 0, TAU); g.fill();
    if (angry) { g.fillStyle = '#05030a'; g.beginPath(); g.moveTo(ex - r * 1.2, y - r * (1 - angry * .9) - (sx > 0 ? 6 : -6)); g.lineTo(ex + r * 1.2, y - r * (1 - angry * .9) + (sx > 0 ? 6 : -6)); g.lineTo(ex + r * 1.2, y - r * 1.5); g.lineTo(ex - r * 1.2, y - r * 1.5); g.fill(); }
    g.fillStyle = '#05030a'; g.beginPath(); g.arc(ex + px * r * .4, y + 2, r * .32, 0, TAU); g.fill();
  }
}

export function cardBox(g, x, y, s, rot = 0, label = 'LUCES') {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, R4(-160, -100, 160, 100), { ...V.box, so: [-14, -12], ho: [6, 6], lw: 4.5 });
  cel(g, R4(-160, -100, 160, -70), { ...V.box, f: V.box.s, lw: 3 });
  g.fillStyle = 'rgba(200,180,140,.8)'; g.fillRect(-20, -100, 40, 200);
  g.font = '700 54px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#5a2a10'; g.fillText(label, 0, 20);
  for (let i = 0; i < 5; i++) { g.fillStyle = BULBS[i]; g.beginPath(); g.arc(-110 + i * 55, 70, 9, 0, TAU); g.fill(); }
  g.restore();
}
// regleta: base blanca de n enchufes; devuelve las posiciones de los huecos
export function strip(g, x, y, s, n = 4) {
  g.save(); g.translate(x, y); g.scale(s, s);
  cel(g, R4(-n * 60, -50, n * 60, 50), { ...V.plastic, so: [-10, -10], ho: [5, 5], lw: 4.5 });
  for (let i = 0; i < n; i++) { const cx = -n * 60 + 60 + i * 120; cel(g, circ(cx, 0, 38), { f: '#d8d2e0', s: '#9a92aa', so: [6, 6], l: '#3a3448', lw: 3 });
    g.fillStyle = '#2a2436'; for (const d of [-12, 12]) { g.beginPath(); g.arc(cx + d, 0, 6, 0, TAU); g.fill(); } }
  cel(g, R4(n * 60 - 50, -30, n * 60 - 14, 30), { f: '#ff4a4a', s: '#a81e2a', so: [-4, -4], l: '#3a0a12', lw: 3 });   // interruptor
  g.restore();
  const out = []; for (let i = 0; i < n; i++) out.push([x + (-n * 60 + 60 + i * 120) * s, y]); return out;
}
// ladrón (cubo con enchufe macho abajo y tres huecos)
export function adapter(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, R4(-60, -60, 60, 60), { ...V.plastic, so: [-8, -8], ho: [4, 4], lw: 4 });
  for (const [cx, cy] of [[0, -20], [-30, 24], [30, 24]]) { g.fillStyle = '#2a2436'; for (const d of [-8, 8]) { g.beginPath(); g.arc(cx + d, cy, 4.5, 0, TAU); g.fill(); } }
  g.restore();
}
// clavija con cable que sale hacia (cx, cy)
export function plug(g, x, y, s, rot = 0, col = '#eeeaf2') {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.fillStyle = '#b8b0c0'; g.fillRect(-48, -14, 22, 8); g.fillRect(-48, 6, 22, 8);
  cel(g, [[-28, -34, 1], [30, -26], [60, -10], [60, 10], [30, 26], [-28, 34, 1]], { ...V.plastic, f: col, so: [-6, -6], lw: 4 });
  g.restore();
}
