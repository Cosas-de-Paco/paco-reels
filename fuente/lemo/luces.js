// Reel 36 «Las luces del vecino» (Adviento día 16), 80s Cel Anime sobre paco80.js
import { canvas, W, H, TAU, cel, line, path, ribbon, mix, rgba, rng, airbrush, vgrad, LWK } from './cel.js';
import { makePost } from './post.js';
import { speedLines, flare, lamp } from './fx.js';
import { cl, seg, ss, eo, twos, threes, C, BULBS, paco, pacoHand, advBadge, caption, bokeh } from './paco80.js';
import { bubble } from './props34.js';
import { V, PX, VX, RAIL, SLAB, DOOR, ROOF, drawWindows, facade, railing, lightString, neon, neonText, reindeer, star, santa, neighbor, eyes, cardBox, strip, adapter, plug } from './props36.js';

const qs = new URLSearchParams(location.search);
const [sc, g] = canvas(W, H), [gc, e] = canvas(W, H), [ovc, ov] = canvas(W, H);
const post = makePost(document.getElementById('gl'));
await document.fonts.load('700 64px Fredoka'); await document.fonts.load('600 40px Fredoka');

const DUR = 38;
const T = { mas: 6, apuesta: 11, wide3: 13, contra: 17, boom: 18.8, face: 21, enchufe: 23, hinchable: 25.4, contador: 27, clonc: 28, dark: 28 + 2 / 24, tregua: 33, plin: 35.3 };
const FL = facade(true), FD = facade(false);
const CAPS = [
  [0, T.mas, '16 de diciembre:\nPaco pone *luces*'],
  [T.mas, T.apuesta, 'y el vecino\npone *más*'],
  [T.apuesta, T.contra, 'Paco sube\nla *apuesta*'],
  [T.contra, T.enchufe, 'el vecino\n*contraataca*'],
  [T.enchufe, T.clonc, 'el último\n*enchufe*'],
  [T.clonc, T.tregua, '*apagón*\nen el barrio'],
  [T.tregua, DUR, 'tregua de\n*dos* minutos'],
];
const SAY = [
  [6.8, 9.2, 'vec', '¡Felices fiestas,\nvecino!'],
  [11.3, 12.9, 'paco', '¡Ahora verás!'],
  [17.2, 18.6, 'vec', '¿Ah, sí?'],
  [30.3, 32.6, 'all', '¡¿QUIÉN\nHA SIDO?!'],
];
const LBL = { vec: 'VECINO', all: 'TODO EL BARRIO', paco: '' };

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
    const p = pos[who]; e.fillStyle = '#000'; e.fillRect(p[0] - 330, p[1] - 140, 660, 280);
    bubble(g, p[0], p[1], txt, p[2], p[3], { who: who === 'paco' ? 'paco' : 'mama', label: LBL[who], pop: eo(seg(t - a, 0, .15)), fs: p[4] || 58 });
  }
}
function dark(a, col = '8,4,18') { g.fillStyle = `rgba(${col},${a})`; g.fillRect(0, 0, W, H); }
const blinkOn = (t, i, k = 1) => (Math.floor(threes(t) * 8 * k) + i) % 3 ? 1 : .25;

// —— decoraciones por nivel ——
// Paco: 1 tira en la barandilla · 2 + cortinas de luces, Papá Noel escalador, «FELIZ NAVIDAD» · 3 + Papá Noel hinchable gigante
// Vecino: 1 tira en la barandilla + reno de neón en la cornisa · 2 + toda su media fachada de bombillas, estrella gigante, focos
function grid(t, on, y0, y1) {   // media fachada del vecino cubierta de bombillas, con persecución de colores
  for (let y = ROOF + 60; y < H; y += 56) for (let x = 590; x < W; x += 56) {
    if (y < y0 || y >= y1) continue;
    if (x > VX - 160 && x < VX + 160 && y > DOOR - 40 && y < SLAB + 60) continue;
    const c = BULBS[(Math.floor(x / 56) + Math.floor(y / 56) + Math.floor(threes(t) * 8)) % 6];
    const lit = on && (seg(t, T.boom, T.boom + .5) * 30 > (y - ROOF) / 56);
    g.fillStyle = lit ? mix(c, '#ffffff', .55) : mix(c, '#000000', .6); g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill();
    if (lit) lamp(null, e, x, y, 14, c, .8);
  }
}
function decoBack(t, st) {
  const pl = st.paco, vl = st.vec, on = st.lit ? 1 : 0;
  if (vl >= 1 && st.reno !== false) reindeer(g, on ? e : null, VX + 10, ROOF - 120, .9, '#7adfff', on ? 1 : .15, -1);
  if (vl >= 2) {
    const ap = on ? eo(seg(t, T.boom, T.boom + .3)) : 0;
    if (on) for (let k = 0; k < 3; k++) {   // focos barriendo el cielo
      const a = -.5 + k * .5 + Math.sin(t * 1.3 + k * 2) * .35;
      for (const [ctx, al] of [[g, .12], [e, .3]]) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(['#fff3b0', '#7adfff', '#ff7aa8'][k], al * ap);
        ctx.beginPath(); ctx.moveTo(VX - 60 + k * 60, ROOF - 20); ctx.lineTo(VX + Math.sin(a) * 1800 - 120, ROOF - 1800); ctx.lineTo(VX + Math.sin(a) * 1800 + 120, ROOF - 1800); ctx.fill(); ctx.restore(); }
    }
    star(g, on ? e : null, VX - 70, ROOF - 210, 110 * (vl >= 2 ? (on ? .3 + .7 * ap : 1) : 1), t * .4, on);
    grid(t, on, 0, SLAB);
  }
  if (pl >= 2) {
    const a = on ? 1 : 0;
    // cortinas de luces en el marco de la puerta
    for (let k = 0; k < 7; k++) { const x = PX - 138 + k * 46, ap = seg(t, T.wide3 + k * .08, T.wide3 + k * .08 + .01);
      if (ap <= 0) continue; for (let j = 0; j < 8; j++) { const y = DOOR - 10 + j * 50, c = BULBS[(k + j) % 6], lt = a * blinkOn(t, k + j);
        g.fillStyle = lt ? mix(c, '#ffffff', .55) : mix(c, '#000', .6); g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill(); if (lt && a) lamp(null, e, x, y, 12, c, .8 * lt); } }
    // letrero «FELIZ NAVIDAD» encima de la puerta (parpadea al encenderse)
    const fl = t < 14.6 ? 0 : t < 15.1 ? (Math.floor(t * 24) % 3 ? 1 : 0) : 1;
    if (fl || !a) neonText(g, a ? e : null, 'FELIZ NAVIDAD', PX, DOOR - 70, 62, '#ff5a8a', a ? fl : .25, -.03);
  }
}
function decoFront(t, st) {
  const pl = st.paco, vl = st.vec, on = st.lit ? 1 : 0;
  if (pl >= 3) santa(g, on ? e : null, PX - 175, SLAB - 200 * st.inflate, .64, { k: st.inflate, arms: .4 + .1 * Math.sin(t * 5), rot: Math.sin(t * 3) * .04 });
  railing(g, PX); railing(g, VX);
  // regleta en la barandilla de Paco
  if (st.regleta !== false) { g.save(); g.translate(PX - 150, RAIL - 30); cel(g, [[-60, -16, 1], [60, -16, 1], [60, 16, 1], [-60, 16, 1]], { ...V.plastic, so: [-4, -4], lw: 3 }); g.restore(); }
  if (pl >= 1) lightString(g, e && on ? e : null, PX - 236, RAIL - 4, PX + 236, RAIL - 4, 10, { sag: 34, on: st.pacoOn ?? on, off: 0, r: 12 });
  if (vl >= 1) lightString(g, e && on ? e : null, VX - 236, RAIL - 4, VX + 236, RAIL - 4, st.vecN || 16, { sag: 34, on: st.vecOn ?? (vl >= 2 ? i => on * blinkOn(t, i) : on), off: 2, r: 11 });
  if (vl >= 1 && st.vecStrings !== false) for (const [dy, n] of [[0, 14], [70, 14]]) lightString(g, on ? e : null, VX - 140, DOOR - 30 + dy, VX + 140, DOOR - 30 + dy, n, { sag: 30, on: st.vecOn ?? on, off: 1 + dy / 70, r: 9 });
  if (pl >= 2) { // Papá Noel escalador colgado de una cuerda desde la barandilla
    const sw = Math.sin(t * 2.2) * .08, ap = eo(seg(t, 14.0, 14.3)); if (ap > 0) {
      line(g, [[PX + 200, RAIL - 6], [PX + 210 + sw * 200, RAIL + 300]], '#d8c8a0', 5);
      santa(g, null, PX + 214 + sw * 200, RAIL + 340, .38 * ap, { arms: 0, rot: sw + .2 });
    }
    for (const [dy, n] of [[60, 12]]) lightString(g, on ? e : null, PX - 236, RAIL + dy, PX + 236, RAIL + dy, n, { sag: 26, on: i => on * blinkOn(t, i, 1.5), off: 3, r: 10 });
  }
}
// plano general de los dos balcones
function wide(t, st) {
  const P = st.lit ? FL : FD;
  g.drawImage(P.bgC, 0, 0); if (st.lit) e.drawImage(P.bgE, 0, 0);
  drawWindows(g, e, st.out ?? -1);
  decoBack(t, st);
  paco(g, e, PX, 1190, .5, { t: twos(t), ...st.po });
  neighbor(g, e, VX, 1200, .5, st.vo || {});
  // tapar los cuerpos por debajo del suelo del balcón
  g.drawImage(P.bgC, 0, SLAB, W, H - SLAB, 0, SLAB, W, H - SLAB); e.fillStyle = '#000'; e.fillRect(0, SLAB, W, H - SLAB);
  drawWindows(g, e, st.out ?? -1);
  if (st.vec >= 2) grid(t, st.lit ? 1 : 0, SLAB, H);
  decoFront(t, st);
}

// 0 – 6: Paco enchufa su tira de 10 bombillas; a los 3,6 s se enciende lo del vecino
function shot1(t) {
  const u = threes(t), on = t >= .95 ? 1 : 0, vec = t >= 3.6;
  const proud = t >= 1.1 && t < 3.6, look = t >= 3.6;
  zoomed(1.8 + .06 * ss(seg(t, 0, 6)), 310, 1290, () => {
    wide(t, { lit: true, paco: 1, vec: vec ? 1 : 0, pacoOn: on, vecStrings: true,
      po: { px: look ? 1 : t < 1 ? -.7 : 0, py: t < 1 ? .6 : 0, expr: look ? 'tense' : 'flat', lid: proud ? .35 : 0, brow: proud ? .4 : look ? -.2 : 0, browUp: look ? 14 : 0, glint: proud ? seg(t, 1.2, 1.7) * (1 - seg(t, 2.8, 3.4)) : 0, sweat: look ? seg(t, 4.3, 5.8) : 0, blink: Math.abs(t - 2.5) < .06 } });
    // la mano de Paco enchufa la tira en la regleta
    const k = t < .95 ? ss(seg(u, 0, .9)) : 1 - ss(seg(u, 1.1, 1.6));
    if (k > 0) { const hx = 330 - 115 * k, hy = 1262; plug(g, hx - 60, hy, .28); pacoHand(g, hx, hy, .24, .5, 0); }
  });
  if (t >= .95 && t < 1.4) bang('clic', 300, 1500, 90, -.1, '#fff3b0');
  if (vec) { const a = Math.floor(threes(t) * 8) % 2 ? 1 : .7, w = eo(seg(t, 3.6, 3.9));
    for (const [ctx, k] of [[g, .22], [e, .6]]) { const gr = ctx.createLinearGradient(W, 0, W - 520, 0); gr.addColorStop(0, rgba(BULBS[Math.floor(t * 8) % 6], k * a * w)); gr.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gr; ctx.fillRect(W - 520, 0, 520, H); }
    if (t < 4.6) bang('¡TACHÁN!', 840, 1000, 96, .12, '#7adfff'); }
}
// 6 – 11: los dos balcones; el vecino saluda
function shot2(t) {
  const lt = t - T.mas, ht = threes(lt), wave = Math.sin(ht * 9) * .5 + .5;
  const det = t > 9.3;
  zoomed(1.12 + .04 * lt / 5, 540, 1250, () => wide(t, { lit: true, paco: 1, vec: 1,
    po: { px: det ? 0 : .9, expr: 'tense', lid: det ? .5 : 0, brow: det ? -.6 : -.2, browUp: det ? 0 : 10, sweat: det ? 0 : .6, blink: Math.abs(lt - 1.2) < .06 },
    vo: { px: -1, arm: t < 9.3 ? .7 + .3 * wave : 0 } }));
  says(t, { vec: [770, 760, 800, 1020, 58] });
  if (det) { bang('¡GRRR!', 300, 880, 80, -.08, '#ff7a6a'); }
}
// 11 – 13: Paco vuelve cargado de cajas · 13 – 17: su balcón se enciende entero
function shot3(t) {
  const lt = t - T.apuesta, ht = threes(lt);
  if (t < T.wide3) {
    zoomed(1.8, 310, 1290, () => {
      wide(t, { lit: true, paco: 1, vec: 1, po: { px: 0, py: .1, expr: 'tense', lid: .5, brow: -.6, sweat: .5 } });
      const b = Math.abs(Math.sin(ht * 8)) * 12;
      cardBox(g, PX - 20, RAIL - 60 - b, .6, -.05); cardBox(g, PX + 10, RAIL - 160 - b * 1.4, .55, .07, 'MÁS LUCES');
      pacoHand(g, PX + 150, RAIL - 70 - b, .3, .4, 0);
    });
    says(t, { paco: [330, 760, 330, 980, 66] });
    return;
  }
  zoomed(1.12, 540, 1250, () => wide(t, { lit: true, paco: 2, vec: 1,
    po: { px: t < 15.5 ? .2 : .9, expr: 'flat', lid: .35, brow: .5, glint: seg(t, 15.1, 15.6) * (1 - seg(t, 16.3, 16.8)), blink: Math.abs(t - 14.2) < .06 },
    vo: { px: -1, angry: t > 15.6 ? .6 : 0 } }));
  for (const [tt, x, y] of [[13.0, 260, 1000], [13.5, 380, 1160], [14.05, 480, 1580], [14.6, 280, 820]]) if (t >= tt && t < tt + .35) bang('¡plin!', x, y, 70, -.1, '#fff3b0');
}
// 17 – 18,8: el vecino saca el mando · 18,8 – 21: su media fachada estalla · 21 – 23: la cara de Paco bañada en colores
function shot4(t) {
  const lt = t - T.contra, ht = threes(lt);
  if (t < T.boom) {
    zoomed(1.8, 790, 1290, () => wide(t, { lit: true, paco: 2, vec: 1,
      vo: { px: -.6, angry: .7, arm: ss(seg(ht, .1, .6)), led: t > 18.4 ? 1 : 0 } }));
    says(t, { vec: [760, 760, 800, 1000, 70] });
    if (t > 18.4) bang('clic', 940, 900, 80, .1, '#ff7a6a');
    return null;
  }
  if (t < T.face) {
    zoomed(1.0 + .03 * (t - T.boom), 540, 1100, () => wide(t, { lit: true, paco: 2, vec: 2,
      po: { px: .9, py: -.3, expr: 'shock', brow: .4, browUp: 16, sweat: seg(t, 19.2, 21) },
      vo: { px: -1, angry: .5, arm: 1, led: 1 } }));
    if (t < T.boom + .5) speedLines(g, Math.floor(t * 12), { type: 'radial', cx: 800, cy: 1000, col: '#fff3b0', n: 70, a: .5, r0: 420 });
    return { expo: 1.06 + .5 * (1 - seg(t, T.boom, T.boom + .4)) };
  }
  const ft = t - T.face, ct = twos(ft);
  bokeh(g, e, 36, Math.sin(ft) * 80);
  const col = BULBS[Math.floor(threes(ft) * 8) % 6];
  zoomed(1 + .05 * ft, 540, 1200, () => paco(g, e, 540, 1180, 1.4, { t: ct, expr: 'shock', px: .5, py: -.2, brow: .5, browUp: 20, sweat: seg(ft, 0, 1.6) }));
  g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = rgba(col, .2); g.fillRect(0, 0, W, H); g.restore();
  for (const [ctx, k] of [[g, .2], [e, .5]]) { const gr = ctx.createLinearGradient(W, 0, 300, 0); gr.addColorStop(0, rgba(col, k)); gr.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); }
  return null;
}
// 23 – 25,4: la torre de ladrones · 25,4 – 27: el hinchable · 27 – 28: el contador
function shot5(t) {
  if (t < T.hinchable) {
    const lt = t - T.enchufe, ht = threes(lt);
    vgrad(g, 0, 0, W, H, [[0, '#1a1030'], [.5, '#2e1e44'], [1, '#3a2838']]);
    for (let y = 1000; y < H; y += 90) line(g, [[0, y], [W, y + 40]], 'rgba(10,4,20,.5)', 3);
    lightString(g, e, -40, 760, W + 40, 820, 14, { sag: 60, on: i => blinkOn(lt, i), r: 14 });
    // cables saliendo hacia todas partes
    const R = rng(7);
    for (let i = 0; i < 14; i++) { const x0 = 300 + R() * 480, y0 = 1100 + R() * 520; line(g, [[x0, y0], [x0 + (R() - .5) * 600, y0 + 300 * R() - 150], [R() < .5 ? -50 : W + 50, 900 + R() * 1000]], ['#eeeaf2', '#2a2238', '#3a9a5a', '#c8323c'][i % 4], 9); }
    const wob = t > 24.6 ? Math.sin((t - 24.6) * 40) * .03 * (1 - seg(t, 24.6, 25.2)) : 0;
    g.save(); g.translate(540, 1700); g.rotate(wob); g.translate(-540, -1700);
    const holes = strip(g, 540, 1720, 1.1, 4);
    let top = null;
    holes.forEach(([x, y], i) => { let yy = y - 70; const n = [3, 5, 4, 2][i];
      for (let k = 0; k < n; k++) { adapter(g, x + (k % 2 ? 10 : -6), yy, 1, (k % 2 ? .05 : -.04)); if (i === 2 && k === n - 1) top = [x + (k % 2 ? 10 : -6), yy - 20]; yy -= 116; } });
    g.restore();
    // la mano de Paco con la última clavija
    const k = eo(seg(ht, .4, 1.5)), hx = top[0] + 110 + 600 * (1 - k), hy = top[1] - 10;
    plug(g, hx - 70, hy, .9); pacoHand(g, hx + 40, hy, .8, .5, 0);
    if (t > 24.6) { bang('¡CLIC!', 380, 1000, 120, -.12, '#fff3b0');
      const S = rng(Math.floor(t * 12)); g.strokeStyle = '#ffe27a'; g.lineWidth = 5;
      for (let i = 0; i < 9; i++) { const a = S() * TAU, r = 40 + S() * 90; g.beginPath(); g.moveTo(top[0], top[1]); g.lineTo(top[0] + Math.cos(a) * r, top[1] + Math.sin(a) * r); g.stroke(); }
      lamp(null, e, top[0], top[1], 60, '#ffe27a', 1 - seg(t, 24.6, 25.2)); }
    return null;
  }
  if (t < T.contador) {
    const inf = eo(seg(t, T.hinchable + .2, T.hinchable + 1.3));
    zoomed(1.0, 540, 1100, () => wide(t, { lit: true, paco: 3, vec: 2, inflate: inf,
      po: { px: .6, expr: 'flat', lid: .3, brow: .6, glint: seg(t, 26.2, 26.6) },
      vo: { px: -1, angry: 0, arm: 1, led: 1 } }));
    if (inf > .2 && inf < 1) bang('fffffff', 300, 1000, 70, -.2, '#fff3b0');
    return { expo: 1.1 + .15 * Math.sin(t * 20) };
  }
  // contador de la luz a punto de reventar
  const lt = t - T.contador, sh = Math.sin(t * 70) * 8 * lt;
  vgrad(g, 0, 0, W, H, [[0, '#2a2236'], [1, '#14101e']]);
  g.save(); g.translate(540 + sh, 1150);
  cel(g, [[-330, -480, 1], [330, -480, 1], [330, 480, 1], [-330, 480, 1]], { f: '#c8c4d4', s: '#8a86a0', h: '#f0ecf8', so: [-18, -16], ho: [8, 8], l: '#2a2638', lw: 6 });
  cel(g, [[-260, -400, 1], [260, -400, 1], [260, 120, 1], [-260, 120, 1]], { f: '#1a2a2a', l: '#0a1010', lw: 5 });
  // cifras que corren
  g.font = '700 96px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const n = Math.floor(48211 + Math.pow(lt * 30, 2.2)); g.fillStyle = '#7dff8a'; g.fillText(String(n).padStart(6, '0') + ' kWh', 0, -250);
  // disco girando
  g.save(); g.translate(0, -40); g.scale(1, .32);
  g.fillStyle = '#b8b4c4'; g.beginPath(); g.arc(0, 0, 220, 0, TAU); g.fill();
  g.fillStyle = '#c8323c'; const a = (t * 60) % TAU; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 220, a, a + .5); g.fill(); g.restore();
  // aguja en rojo
  g.save(); g.translate(0, 330); cel(g, [[-180, 0, 1], [180, 0, 1], [140, -90, 1], [-140, -90, 1]], { f: '#2a2638', l: '#0a0610', lw: 4 });
  g.fillStyle = '#c8323c'; g.fillRect(90, -86, 50, 86); g.rotate(-1.1 + 1.9 * seg(lt, 0, .7) + Math.sin(t * 50) * .05); line(g, [[0, 0], [0, -110]], '#ffd23f', 8); g.restore();
  g.restore();
  lamp(null, e, 540 + sh, 900, 200, '#7dff8a', .35);
  const R = rng(Math.floor(t * 12)); for (let i = 0; i < 5; i++) { const ph = (lt * 1.5 + i / 5) % 1; g.fillStyle = `rgba(200,190,210,${.4 * (1 - ph)})`; g.beginPath(); g.arc(380 + i * 80 + R() * 20, 680 - ph * 400, 40 + ph * 80, 0, TAU); g.fill(); }
  bang('¡zzzZZZ!', 540, 1760, 110, -.05, '#ff7a6a');
  return { expo: 1.06 + .2 * lt };
}
function shotClonc() {
  g.fillStyle = '#f8f4ff'; g.fillRect(0, 0, W, H);
  speedLines(g, 9, { type: 'radial', cx: 540, cy: 1100, col: '#1a0e2a', n: 120, a: 1, r0: 160 });
  bang('¡CLONC!', 540, 1100, 230, -.08, '#1a0e2a');
  return { expo: 1.1 };
}
// 28 – 33: apagón; el barrio se apaga en cadena; solo se ven los ojos
function shotDark(t) {
  const lt = t - T.clonc, ct = twos(lt);
  zoomed(1.0, 540, 1100, () => {
    wide(t, { lit: false, paco: 2, vec: 2, out: lt, vecStrings: true, po: { expr: 'shock' }, vo: { noEyes: 1 } });
  });
  dark(.8, '6,6,30');
  const S = rng(Math.floor(lt * 8));
  if (lt < 1.4) for (let k = 0; k < 2; k++) bang('clonc', 150 + S() * 780, 500 + S() * 300, 60, (S() - .5) * .4, '#8a7ab0');
  // ojos: Paco y el vecino, luego los vecinos en sus ventanas
  const lookP = lt > 3 ? 1 : 0, lookV = lt > 3.2 ? -1 : 0, bl = Math.abs(lt - 2.2) < .07;
  if (lt > .5) eyes(g, PX, 1184, lookP, lt > 3 ? .5 : 0, bl, 40, 22);
  if (lt > .7) eyes(g, VX, 1183, lookV, lt > 3.2 ? .5 : 0, bl, 26, 14);
  const R = rng(5);
  for (const w of [{ x: 155, y: 1700 }, { x: 395, y: 1700 }, { x: 665, y: 1700 }, { x: 905, y: 1700 }, { x: 160, y: 700 }, { x: 420, y: 740 }, { x: 700, y: 690 }, { x: 930, y: 760 }]) {
    const at = 1.2 + R() * 1.2; if (lt > at) eyes(g, w.x, w.y, Math.sin(lt * 2 + w.x) * .6, .6, Math.abs(((lt + w.x / 300) % 2.4) - 1.2) < .05, 16, 10);
  }
  says(t, { all: [540, 1560, 540, 1920, 64] });
}
// 33 – 38: vuelve la luz; tregua con una tira cada uno… hasta que el vecino añade una bombilla
function shotTregua(t) {
  const lt = t - T.tregua, ct = twos(lt), plin = t >= T.plin;
  const z = 1.12 + .3 * ss(seg(t, 36.2, 38)), cx = 540 - 60 * ss(seg(t, 36.2, 38));
  zoomed(z, cx, 1250, () => {
    wide(t, { lit: true, paco: 1, vec: 1, reno: false, vecStrings: false, vecN: 10,
      po: { px: plin ? 1 : 0, py: 0, expr: plin ? 'tense' : 'flat', lid: plin ? .55 : .3, brow: plin ? -.6 : .3, glint: plin ? seg(t, 36.6, 37.1) : 0, sweat: 0, blink: Math.abs(lt - 1.1) < .06 },
      vo: { px: plin ? -1 : 0, angry: plin ? .3 : 0 } });
    if (plin) { const p = eo(seg(t, T.plin, T.plin + .25)); g.save(); g.translate(VX + 120, RAIL + 30); g.scale(p * 1.4, p * 1.4);
      g.fillStyle = '#14301e'; g.fillRect(-6, -14, 12, 16); g.fillStyle = mix('#ffd23f', '#ffffff', .6); g.beginPath(); g.ellipse(0, 22, 20, 30, 0, 0, TAU); g.fill(); g.restore();
      lamp(null, e, VX + 120, RAIL + 60, 60 * p, '#ffd23f', 1); line(g, [[VX + 120, RAIL + 10], [VX + 120, RAIL + 18]], '#14301e', 4); }
  });
  if (lt < .4) dark(.6 * (1 - lt / .4), '6,6,30');
  if (plin && t < T.plin + .6) bang('¡plin!', 820, 1560, 90, .1, '#fff3b0');
}

function render(t) {
  for (const x of [g, e]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  let over = {};
  if (t < T.mas) shot1(t);
  else if (t < T.apuesta) shot2(t);
  else if (t < T.contra) shot3(t);
  else if (t < T.enchufe) over = shot4(t) || {};
  else if (t < T.clonc) over = shot5(t) || {};
  else if (t < T.dark) over = shotClonc(t) || {};
  else if (t < T.tregua) shotDark(t);
  else shotTregua(t);
  advBadge(g, e, 16, t);
  if (qs.get('nosub')) ov.clearRect(0, 0, W, H); else caption(ov, t, CAPS);
  post.render(sc, gc, Math.round(t * 24), ovc, over);
}
window.TEXTS = t => { const c = CAPS.find(k => t >= k[0] && t < k[1]); return c ? [{ id: 'cap' + c[0], text: c[2].replace(/\*/g, ''), x0: 100, y0: 200, x1: 980, y1: 460 }] : []; };
window.render = render; window.DUR = DUR;
window.EV = [];
render(parseFloat(qs.get('t') ?? '1'));
window.READY = true;
