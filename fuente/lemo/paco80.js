// Paco en estilo 80s Cel Anime: personajes, atrezo, rótulos y fondo de salón. Base para todos los reels (desde el 8 dic 2026).
import { canvas, W, H, TAU, cel, line, path, ribbon, mix, rgba, rng, airbrush, vgrad, LWK } from './cel.js';
import { lamp } from './fx.js';

export const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const seg = (t, a, b) => cl((t - a) / (b - a));
export const ss = x => x * x * (3 - 2 * x);
export const eo = x => 1 - Math.pow(1 - x, 3);
export const twos = t => Math.floor(t * 12) / 12;   // personajes a 12 fps
export const threes = t => Math.floor(t * 8) / 8;   // gestos a 8 fps

// —— colour model: salón al anochecer, luz cálida de lámpara por la izquierda-arriba, luces del árbol ——
export const C = {
  skin: { f: '#f7caa6', s: '#c88a8c', h: '#ffe9d4', l: '#6a3226' },
  skinB: { f: '#efc0a2', s: '#b98290', h: '#ffe0cc', l: '#5e2c26' },
  hair: { f: '#7c4a2a', s: '#4a281c', h: '#c48656', l: '#2c140e' },
  hood: { f: '#2ea58c', s: '#1b6a6c', h: '#82e2c2', l: '#0e3a3c' },
  string: { f: '#f3ede2', s: '#b9a8b8', l: '#4a3a48' },
  iris: { f: '#55a35c', s: '#2a663a', h: '#b4ee9c', l: '#123418' },
  nose: { f: '#f2a084', s: '#c76a72', h: '#ffd6c0', l: '#6a3226' },
  eyeW: '#fcf7f0', eyeS: '#ebe0e6', eyeL: '#3a1c18', mouth: '#8e2f40', tongue: '#e86a7a',
  cloth: { f: '#c8333e', s: '#861d3a', h: '#f2716a', l: '#4a0e1e' },
  plate: { f: '#eef0f8', s: '#a9a6c8', h: '#ffffff', l: '#3c3a62' },
  turron: { f: '#efd6a2', s: '#c59a6a', h: '#fff1cc', l: '#5c3a1a' },
  almond: { f: '#c98a4e', s: '#8e5a2e', h: '#f0c08a', l: '#4a2a12' },
  oblea: { f: '#fbf6ea', s: '#d8ccb8', l: '#6a5a44' },
  gran: { f: '#9b6bd2', s: '#6640a0', h: '#cdb0f4', l: '#2c1650' },
  lace: { f: '#f6f0ff', s: '#c2b2dc', l: '#4a3a6a' },
  gold: { f: '#ecbe55', s: '#a0702a', h: '#fff2b0', l: '#4d3210' },
};
export const BULBS = ['#ff4f7a', '#ffd23f', '#4fd4ff', '#7dff8a', '#ff9a3c', '#c88aff'];

// —— fondo pintado (se dibuja una vez): pared, ventana al anochecer, árbol, guirnalda, mesa con mantel. Devuelve { bgC, bgE } (color y emisivo) ——
export function salonPlate() {
  const [bgC, bg] = canvas(W, H), [bgE, be] = canvas(W, H);
  {
    const R = rng(8);
    vgrad(bg, 0, 0, W, H, [[0, '#2e2450'], [.35, '#5a3a66'], [.7, '#9a5a5e'], [1, '#6a2e3e']]);
    airbrush(bg, 180, 700, 620, 700, '#ffb070', .38, .9);           // lamp glow on the wall
    airbrush(bg, 900, 1100, 500, 600, '#3a2a6a', .4, .9);
    // window (right, upper)
    const wx = 600, wy = 230, ww = 420, wh = 640;
    const sky = bg.createLinearGradient(0, wy, 0, wy + wh);
    sky.addColorStop(0, '#141238'); sky.addColorStop(.55, '#4a3a8a'); sky.addColorStop(.85, '#d8788a'); sky.addColorStop(1, '#ffb08a');
    bg.fillStyle = sky; bg.fillRect(wx, wy, ww, wh);
    for (let i = 0; i < 40; i++) { bg.fillStyle = rgba('#ffffff', .3 + R() * .5); bg.fillRect(wx + R() * ww, wy + R() * wh * .5, 2, 2); }
    // rooftops with lit windows (emissive pair)
    bg.save(); bg.beginPath(); bg.rect(wx, wy, ww, wh); bg.clip(); be.save(); be.beginPath(); be.rect(wx, wy, ww, wh); be.clip();
    let x = wx - 20;
    while (x < wx + ww) {
      const bw = 70 + R() * 90, bh = 160 + R() * 260, by = wy + wh - bh;
      bg.fillStyle = mix('#22183e', '#3a2a5a', R()); bg.fillRect(x, by, bw, bh + 10);
      for (let yy = by + 20; yy < wy + wh - 10; yy += 26) for (let xx = x + 10; xx < x + bw - 12; xx += 20) if (R() < .35) {
        const c = R() < .7 ? '#ffd27a' : '#ff9a6a'; bg.fillStyle = mix(c, '#ffffff', .3); bg.fillRect(xx, yy, 9, 12); be.fillStyle = rgba(c, .8); be.fillRect(xx - 2, yy - 2, 13, 16);
      }
      x += bw + 6;
    }
    bg.restore(); be.restore();
    // window frame (cel)
    const fr = { f: '#8a5a44', s: '#5a3434', h: '#c08a6a', l: '#2a1414' };
    const rectP = (x, y, w, h) => [[x, y, 1], [x + w, y, 1], [x + w, y + h, 1], [x, y + h, 1]];
    for (const r of [[wx - 22, wy - 22, ww + 44, 22], [wx - 22, wy + wh, ww + 44, 30], [wx - 22, wy, 22, wh], [wx + ww, wy, 22, wh], [wx + ww / 2 - 9, wy, 18, wh], [wx, wy + wh * .45, ww, 16]])
      cel(bg, rectP(...r), { ...fr, so: [-4, -5], ho: [3, 3], lw: 3 });
    // garland across the top
    const gy = x0 => 120 + Math.sin(x0 / W * Math.PI) * 90;
    bg.strokeStyle = '#1e3a22'; bg.lineWidth = 16; bg.beginPath(); for (let x0 = -20; x0 <= W + 20; x0 += 20) bg.lineTo(x0, gy(x0)); bg.stroke();
    for (let x0 = 30; x0 < W; x0 += 72) lamp(bg, be, x0, gy(x0) + 22, 13, BULBS[(x0 / 72 | 0) % 6], .9);
    // tree (left)
    const tx = 230, ty = 520;
    for (let k = 0; k < 5; k++) {
      const y0 = ty + k * 150, half = 90 + k * 55;
      cel(bg, [[tx, y0 - 40, 1], [tx + half, y0 + 210, 1], [tx + half * .55, y0 + 190], [tx, y0 + 225], [tx - half * .55, y0 + 190], [tx - half, y0 + 210, 1]],
        { f: '#2a6a4a', s: '#163a36', h: '#5aa06a', l: '#0c241e', so: [-24, -10], ho: [10, 6], rim: { c: '#ff9a6a', d: [6, 0] }, lw: 3 });
    }
    for (let i = 0; i < 46; i++) { const k = R() * 4.6, y0 = ty + k * 150 + 40 + R() * 150, half = (90 + k * 55) * (.2 + R() * .7);
      lamp(bg, be, tx + (R() - .5) * 2 * half, y0, 10 + R() * 5, BULBS[i % 6], .95); }
    // star
    const st = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - Math.PI / 2, r = i % 2 ? 22 : 54; st.push([tx + Math.cos(a) * r, ty - 60 + Math.sin(a) * r, 1]); }
    cel(bg, st, { ...C.gold, ho: [4, 4], lw: 3 }); lamp(null, be, tx, ty - 60, 40, '#ffd76a', 1);
    // table + tablecloth
    const top = 1330;
    cel(bg, [[-10, top, 1], [W + 10, top, 1], [W + 10, H + 10, 1], [-10, H + 10, 1]], { ...C.cloth, lw: 4 });
    bg.save(); bg.beginPath(); bg.rect(0, top, W, H - top); bg.clip();
    for (let i = 0; i < 6; i++) { const fx = 80 + i * 190 + R() * 40; bg.fillStyle = C.cloth.s; bg.beginPath(); bg.moveTo(fx, top + 300); bg.quadraticCurveTo(fx + 30, top + 500, fx + 10, H); bg.lineTo(fx + 60, H); bg.quadraticCurveTo(fx + 70, top + 480, fx, top + 300); bg.fill(); }
    bg.fillStyle = C.cloth.h; bg.fillRect(0, top + 4, W, 10);
    bg.restore();
    // warm lamp emissive spill (only light emitters go to the glow canvas; the window glow too)
    be.fillStyle = rgba('#ff8a5a', .18); be.fillRect(wx, wy + wh * .75, ww, wh * .25);
  }
  return { bgC, bgE };
}

// —— Paco (head local coords: head centre 0,0 ≈ 225 px radius) ——
export const headPts = (() => { const p = []; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; const k = Math.sin(a) > 0 ? 1.04 : 1; p.push([Math.cos(a) * 226, Math.sin(a) * 214 * k]); } return p; })();
export function eye(g, ex, ey, o) {
  const rx = 80, ry = 94;
  const P = path([[ex - rx, ey], [ex - rx * .7, ey - ry * .72], [ex, ey - ry], [ex + rx * .7, ey - ry * .72], [ex + rx, ey], [ex + rx * .7, ey + ry * .72], [ex, ey + ry], [ex - rx * .7, ey + ry * .72]]);
  if (o.blink) {   // closed drawing
    line(g, [[ex - rx * .9, ey + 6], [ex, ey + 22], [ex + rx * .9, ey + 6]], C.eyeL, 7); return;
  }
  const lid = o.lid || 0;  // 0 open … 1 half-closed (squint)
  g.fillStyle = C.eyeW; g.fill(P);
  g.save(); g.clip(P);
  g.fillStyle = C.eyeS; g.beginPath(); g.ellipse(ex, ey - ry * 1.12 + lid * ry, rx * 1.2, ry * .45, 0, 0, TAU); g.fill();
  const ir = (o.iris || 36), ix = ex + (o.px || 0) * 30, iy = ey + 10 + (o.py || 0) * 30;
  g.fillStyle = C.iris.f; g.beginPath(); g.ellipse(ix, iy, ir, ir * 1.18, 0, 0, TAU); g.fill();
  g.save(); g.beginPath(); g.ellipse(ix, iy, ir, ir * 1.18, 0, 0, TAU); g.clip();
  g.fillStyle = C.iris.s; g.fillRect(ix - ir, iy - ir * 1.3, ir * 2, ir * 1.2);
  g.fillStyle = '#1a3a1e'; g.fillRect(ix - ir, iy - ir * 1.3, ir * 2, ir * .45);
  g.fillStyle = C.iris.h; g.beginPath(); g.ellipse(ix, iy + ir * .85, ir * .8, ir * .45, 0, 0, TAU); g.fill();
  g.restore();
  g.fillStyle = '#0e1a10'; g.beginPath(); g.ellipse(ix, iy, ir * .42 * (o.pupil || 1), ir * .5 * (o.pupil || 1), 0, 0, TAU); g.fill();
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(ix - ir * .35, iy - ir * .38, ir * .26, ir * .3, 0, 0, TAU); g.fill();
  g.beginPath(); g.arc(ix + ir * .3, iy + ir * .35, ir * .11, 0, TAU); g.fill();
  if (o.glint) { g.save(); g.translate(ix - ir * .35, iy - ir * .38); g.fillStyle = '#ffffff'; for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(-3, 0); g.lineTo(0, -ir * .9 * o.glint); g.lineTo(3, 0); g.fill(); } g.restore(); }
  if (lid > 0) { g.fillStyle = C.skin.f; g.fillRect(ex - rx - 4, ey - ry - 4, rx * 2 + 8, ry * lid * 1.1); g.fillStyle = C.skin.s; g.fillRect(ex - rx - 4, ey - ry - 4 + ry * lid * 1.1 - 14, rx * 2 + 8, 14); }
  g.restore();
  g.strokeStyle = C.eyeL; g.lineWidth = 4.5 * LWK.k; g.stroke(P);
  // thick upper lash line flicking outward (80s grammar), placed at the lid
  const side = ex < 0 ? -1 : 1, ly = ey - ry * .72 + lid * ry * 1.05;
  const lash = ribbon([[ex - side * rx * .75, ly + 14], [ex - side * rx * .2, ly - 8], [ex + side * rx * .5, ly - 4], [ex + side * rx * 1.02, ly + 10], [ex + side * rx * 1.22, ly - 6]], u => 4 + 9 * Math.sin(u * Math.PI));
  g.fillStyle = C.eyeL; g.fill(path(lash));
}
export function brow(g, bx, by, ang, side) {
  const p = ribbon([[bx - side * 52, by + 10 * Math.sin(ang) * side], [bx, by - 10], [bx + side * 56, by - 12 * Math.sin(ang) * side]], u => 5 + 7 * Math.sin(u * Math.PI));
  g.fillStyle = C.hair.l; g.fill(path(p));
}
export function hairBack(g) {
  const P = [[-222, -30], [-226, -120], [-170, -205], [-70, -250], [40, -256], [150, -220], [214, -140], [226, -40], [196, -96], [150, -128], [104, -100], [56, -142], [6, -112], [-50, -150], [-104, -108], [-156, -138], [-196, -84]];
  return P;
}
export function paco(g, e, x, y, s, o = {}) {
  const t = o.t || 0;
  g.save(); g.translate(x, y); g.scale(s, s);
  // body: hoodie
  const sh = [[-150, 175], [150, 175], [250, 205], [312, 272], [342, 400], [360, 900, 1], [-360, 900, 1], [-342, 400], [-312, 272], [-250, 205]];
  if (o.vest) {   // camiseta de tirantes: hombros y brazos al aire
    cel(g, sh, { ...C.skin, so: [-46, -30], ho: [18, 14], rim: { c: '#ff8ab0', d: [7, 0] }, lw: 5 });
    for (const sd of [-1, 1]) line(g, [[sd * 250, 420], [sd * 262, 600], [sd * 270, 900]], C.skin.l, 4);   // brazos pegados al cuerpo
    cel(g, [[-160, 175, 1], [-112, 175, 1], [-100, 250], [0, 290], [100, 250], [112, 175, 1], [160, 175, 1], [215, 330], [228, 900, 1], [-228, 900, 1], [-215, 330]],
      { f: '#f4f1ea', s: '#b8b0c8', h: '#ffffff', l: '#3a3448', so: [-30, -24], ho: [10, 8], lw: 5 });
  } else {
  cel(g, sh, { ...C.hood, so: [-46, -30], ho: [18, 14], rim: { c: '#ff7aa8', d: [7, 0] }, lw: 5,
    sh: [[[-40, 360], [-10, 900], [-60, 900]], [[60, 400], [40, 900], [90, 900]]] });
  cel(g, [[-170, 160], [0, 120], [170, 160], [130, 250], [0, 290], [-130, 250]], { ...C.hood, f: mix(C.hood.f, '#000000', .1), so: [-20, -14], lw: 5 });   // hood ring
  for (const sx of [-60, 60]) { cel(g, [[sx - 7, 250], [sx + 7, 250], [sx + 9, 420], [sx - 5, 420]], { ...C.string, lw: 3 }); cel(g, [[sx - 12, 418], [sx + 12, 418], [sx + 10, 450], [sx - 10, 450]], { ...C.string, f: '#c8c0b0', lw: 3 }); }
  }
  cel(g, [[-80, 150], [80, 150], [70, 230], [-70, 230]], { ...C.skin, so: [-10, -26], lw: 4 });   // neck
  // ears
  for (const side of [-1, 1]) cel(g, [[side * 206, -30], [side * 250, -20], [side * 262, 30], [side * 240, 70], [side * 206, 60]], { ...C.skin, so: [side * -8, -8], lw: 4.5 });
  // head
  const shock = o.expr === 'shock';
  cel(g, headPts, { ...(o.colour || C.skin), so: [-34, -30], ho: [16, 14], rim: { c: '#ff8ab0', d: [8, 0] }, lw: 5,
    sh: [[[-150, -110], [150, -110], [200, -60], [-200, -60]]] });   // hair cast shadow on forehead
  // mofletes hinchados (aguantar la respiración)
  if (o.expr === 'puff') for (const sd of [-1, 1]) cel(g, [[sd * 150, 20], [sd * 236, 40], [sd * 262, 100], [sd * 230, 160], [sd * 150, 170]], { ...(o.colour || C.skin), so: [sd * -10, -10], lw: 5 });
  // blush
  if (!shock) { g.fillStyle = rgba('#ff8a8a', .35); for (const sx of [-150, 150]) { g.beginPath(); g.ellipse(sx, 92, 46, 22, 0, 0, TAU); g.fill(); } }
  // hair
  cel(g, hairBack(g), { ...C.hair, so: [-26, -18], lw: 5,
    hi: [[[-150, -186], [-60, -226], [40, -230], [130, -196], [110, -176], [80, -190], [52, -168], [20, -196], [-14, -172], [-48, -200], [-84, -176], [-118, -196]]] });  // angel ring with zigzag lower edge
  // cowlick locks
  const wob = Math.sin(t * 6) * 4;
  for (const [x0, a, L] of [[10, -1.75, 120]]) {
    const sp = []; for (let i = 0; i < 8; i++) { const u = i / 7, aa = a + u * 1.6; sp.push([x0 + Math.cos(a) * L * u * .7 + Math.sin(u * 2.6) * 40 + wob * u, -240 + Math.sin(a) * L * u * .8 + u * u * 30]); }
    cel(g, ribbon(sp, u => 34 * (1 - u) + 2), { ...C.hair, so: [-8, 0], lw: 4 });
  }
  // brows
  const ba = o.brow ?? 0;
  brow(g, -84, -126 - (o.browUp || 0), ba, -1); brow(g, 84, -126 - (o.browUp || 0), ba, 1);
  // eyes
  const eo2 = { px: o.px, py: o.py, blink: o.blink, lid: o.lid, iris: shock ? 18 : 36, pupil: shock ? .6 : 1, glint: o.glint };
  eye(g, -80, -12, eo2); eye(g, 80, -12, eo2);
  // nose
  cel(g, [[0, 14], [40, 30], [48, 66], [24, 96], [-24, 96], [-48, 66], [-40, 30]], { ...C.nose, so: [-12, -12], ho: [6, 6], lw: 4.5 });
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-16, 44, 9, 6, -.5, 0, TAU); g.fill();
  // mouth
  const m = o.expr || 'flat';
  if (m === 'flat') line(g, [[-40, 150], [-14, 142], [12, 150], [40, 142]], C.eyeL, 5);
  else if (m === 'tense') { const P = [[-56, 136, 1], [56, 136, 1], [50, 170, 1], [-50, 170, 1]]; cel(g, P, { f: '#fbf6ee', l: C.eyeL, lw: 5 }); for (const xx of [-28, 0, 28]) line(g, [[xx, 138], [xx, 168]], C.eyeL, 3); line(g, [[-54, 153], [54, 153]], C.eyeL, 3); }
  else if (m === 'shock') {
    const P = [[-46, 120], [0, 110], [46, 120], [56, 190], [0, 236], [-56, 190]];
    cel(g, P, { f: C.mouth, l: C.eyeL, lw: 5, clipFn: (g) => { g.fillStyle = C.tongue; g.beginPath(); g.ellipse(0, 232, 50, 34, 0, 0, TAU); g.fill(); g.fillStyle = '#fbf6ee'; g.fillRect(-46, 108, 92, 18); } });
  }
  else if (m === 'smile') { cel(g, [[-66, 128, 1], [66, 128, 1], [44, 180], [0, 198], [-44, 180]], { f: C.mouth, l: C.eyeL, lw: 5, clipFn: (g) => { g.fillStyle = '#fbf6ee'; g.fillRect(-70, 124, 140, 20); g.fillStyle = C.tongue; g.beginPath(); g.ellipse(0, 200, 40, 22, 0, 0, TAU); g.fill(); } }); }
  else if (m === 'puff') { g.fillStyle = C.eyeL; g.beginPath(); g.ellipse(0, 156, 16, 10, 0, 0, TAU); g.fill(); }
  // sweat drop
  if (o.sweat) { const sy = 40 * o.sweat; cel(g, [[200, -110 + sy, 1], [222, -66 + sy], [214, -40 + sy], [190, -40 + sy], [182, -66 + sy]], { f: '#bfe8ff', s: '#6aaee0', h: '#ffffff', l: '#2a4a7a', so: [-6, -6], ho: [3, 3], lw: 3.5 }); }
  g.restore();
  // stamp the silhouette black on the glow canvas so lights don't bleed through him
  if (e) { e.save(); e.translate(x, y); e.scale(s, s); e.fillStyle = '#000'; e.fill(path(headPts)); e.fill(path(sh.map(p => [p[0], p[1], 1]))); e.fill(path(hairBack())); e.restore(); }
}

// —— hands ——
export function pacoHand(g, x, y, s, open = 1, tr = 0) {   // reaching left, from the right edge
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(tr);
  cel(g, [[60, -70], [700, -110], [700, 110], [60, 70]], { ...C.hood, so: [0, -30], ho: [0, 10], lw: 5 });
  cel(g, [[40, -78], [90, -80], [92, 80], [40, 78]], { ...C.hood, f: mix(C.hood.f, '#000000', .12), lw: 5 });   // cuff
  const fing = []; for (let k = 0; k < 4; k++) { const fy = -48 + k * 32; fing.push([[-10, fy - 13], [-90 - 20 * open - (k === 1 || k === 2 ? 14 : 0), fy - 10 + k * 2], [-104 - 20 * open - (k === 1 || k === 2 ? 14 : 0), fy + 3], [-90 - 20 * open, fy + 14], [-10, fy + 14]]); }
  for (const f of fing) cel(g, f, { ...C.skin, so: [0, -6], lw: 4 });
  cel(g, [[60, -64], [-10, -66], [-30, -10], [-20, 60], [50, 66]], { ...C.skin, so: [0, -16], ho: [0, 6], lw: 4.5 });
  cel(g, [[0, -60], [-50, -96], [-74, -96], [-64, -70], [-20, -40]], { ...C.skin, so: [6, -6], lw: 4 });   // thumb
  g.restore();
}
export function granHand(g, x, y, s, closed = 0, rot = 0) {   // from the upper left, reaching down-right
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[-700, -120], [-40, -90], [-40, 90], [-700, 120]], { ...C.gran, so: [0, -30], ho: [0, 10], lw: 5,
    sh: [[[-500, -100], [-480, 100], [-470, 100], [-490, -100]], [[-300, -96], [-280, 96], [-272, 96], [-292, -96]]] });
  // lace cuff
  const lace = []; for (let i = 0; i <= 10; i++) { const yy = -100 + i * 20; lace.push([-30 + (i % 2 ? 18 : 0), yy]); }
  cel(g, [[-60, -100], ...lace, [-60, 100]], { ...C.lace, so: [6, 0], lw: 3.5 });
  const fl = 1 - closed;
  for (let k = 0; k < 4; k++) { const fy = -48 + k * 32, L = 70 + 40 * fl + (k === 1 || k === 2 ? 14 : 0);
    cel(g, [[0, fy - 13], [L, fy - 10 + 14 * closed], [L + 14, fy + 3 + 18 * closed], [L, fy + 14 + 18 * closed], [0, fy + 14]], { ...C.skinB, so: [0, -6], lw: 4 });
    line(g, [[L * .55, fy - 8], [L * .55 + 4, fy + 10]], C.skinB.l, 2); }
  cel(g, [[-20, -64], [40, -66], [60, -10], [50, 60], [-20, 66]], { ...C.skinB, so: [0, -16], ho: [0, 6], lw: 4.5 });
  for (const yy of [-30, -8, 14]) line(g, [[-6, yy], [26, yy + 4]], C.skinB.s, 2.5);   // wrinkles
  cel(g, [[40, -40 + 18 * closed], [80, -60], [100, -40], [70, -10 + 20 * closed]], { ...C.skinB, so: [0, -6], lw: 4 });  // thumb
  cel(g, [[34, 6], [50, 6], [50, 26], [34, 26]], { ...C.gold, ho: [2, 2], lw: 3 });   // ring
  g.restore();
}
export function turron(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  cel(g, [[-120, -40, 1], [110, -52, 1], [128, -30, 1], [128, 40, 1], [-104, 52, 1], [-120, 34, 1]], { ...C.turron, so: [-10, -10], ho: [5, 5], lw: 4.5,
    clipFn: (g) => { const R = rng(4); for (let i = 0; i < 14; i++) { const ax = -100 + R() * 210, ay = -36 + R() * 76; cel(g, [[ax - 16, ay], [ax, ay - 9], [ax + 16, ay], [ax, ay + 9]], { ...C.almond, so: [-4, -3], lw: 2.5 }); } } });
  cel(g, [[-120, -40, 1], [110, -52, 1], [128, -30, 1], [-104, -20, 1]], { ...C.oblea, so: [0, -4], lw: 3.5 });   // wafer top
  g.restore();
}
export function plate(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const P = []; for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; P.push([Math.cos(a) * 260, Math.sin(a) * 92]); }
  cel(g, P, { ...C.plate, so: [-14, -10], ho: [8, 6], lw: 4 });
  const Q = []; for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; Q.push([Math.cos(a) * 180, Math.sin(a) * 60]); }
  cel(g, Q, { f: C.plate.f, s: C.plate.s, so: [10, 8], l: mix(C.plate.l, C.plate.f, .5), lw: 2.5 });
  g.restore();
}

// —— Advent window (calendar badge) ——
export function advBadge(g, e, n, t) {
  const pop = eo(seg(t, .05, .4)), x = 940, y = 520;
  g.save(); g.translate(x, y); g.rotate(-.06 + Math.sin(t * 2.3) * .03); g.scale(pop, pop);
  cel(g, [[-78, -92, 1], [78, -92, 1], [78, 92, 1], [-78, 92, 1]], { f: '#c8323c', s: '#8a1e34', h: '#f06a6a', l: '#2a0a12', so: [-8, -8], ho: [4, 4], lw: 5 });
  cel(g, [[-56, -48, 1], [56, -48, 1], [56, 64, 1], [-56, 64, 1]], { f: '#2a1410', l: '#2a0a12', lw: 4 });
  cel(g, [[-56, -48, 1], [-92, -58, 1], [-92, 74, 1], [-56, 64, 1]], { f: '#e8656d', s: '#a83a4a', l: '#2a0a12', so: [6, 0], lw: 4 });
  g.font = '700 64px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd23f'; g.fillText(String(n), 0, 10);
  g.font = '700 24px Fredoka'; g.fillStyle = '#fff3b0'; g.fillText('ADVIENTO', 0, -70);
  g.restore();
  e.save(); e.translate(x, y); e.font = '700 64px Fredoka'; e.textAlign = 'center'; e.textBaseline = 'middle'; e.fillStyle = rgba('#ffb020', .9 * pop); e.fillText(String(n), 0, 10); e.restore();
}

// —— captions (on the tape layer) ——
export function caption(c, t, CAPS) {  // CAPS = [[t0, t1, 'línea 1\nlínea con *palabra*'], ...]
  c.clearRect(0, 0, W, H);
  const cap = CAPS.find(k => t >= k[0] && t < k[1]); if (!cap) return;
  const a = t - cap[0], pop = cap[0] === 0 ? 1 : eo(seg(a, 0, .18));
  const lines = cap[2].split('\n'), fs = 66, lh = 84;
  c.save(); c.font = `700 ${fs}px Fredoka`;
  const widths = lines.map(l => c.measureText(l.replace(/\*/g, '')).width + (l.includes('*') ? 24 : 0));
  const bw = Math.max(...widths) + 90, bh = lines.length * lh + 60, cx = W / 2, cy = 330;
  c.translate(cx, cy); c.scale(pop, pop);
  c.fillStyle = 'rgba(20,8,30,.35)'; c.beginPath(); c.roundRect(-bw / 2 + 6, -bh / 2 + 10, bw, bh, 34); c.fill();
  c.fillStyle = '#fff8ec'; c.beginPath(); c.roundRect(-bw / 2, -bh / 2, bw, bh, 34); c.fill();
  c.strokeStyle = '#3a1c2a'; c.lineWidth = 5; c.stroke();
  c.textBaseline = 'middle';
  lines.forEach((l, i) => {
    const y = -bh / 2 + 30 + lh / 2 + i * lh; let x = -widths[i] / 2;
    for (const [j, part] of l.split('*').entries()) {
      if (!part) continue; const w = c.measureText(part).width;
      if (j % 2) { c.fillStyle = '#ffcf3a'; c.beginPath(); c.roundRect(x, y - lh / 2 + 6, w + 24, lh - 10, 14); c.fill(); x += 12; }
      c.fillStyle = '#2a1424'; c.textAlign = 'left'; c.fillText(part, x, y + 3); x += w + (j % 2 ? 12 : 0);
    }
  });
  c.restore();
}

// —— shots ——
export function bokeh(g, e, seed, drift) {
  const R = rng(seed);
  vgrad(g, 0, 0, W, H, [[0, '#2a1e48'], [.6, '#6a3a5e'], [1, '#3a1830']]);
  g.save(); g.filter = 'blur(10px)';
  for (let i = 0; i < 26; i++) { const c = BULBS[i % 6], x = R() * W + drift * (R() * .6 + .4), y = R() * H * .8, r = 40 + R() * 90;
    g.fillStyle = rgba(c, .22 + R() * .2); g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill();
    if (e) { e.fillStyle = rgba(c, .25); e.beginPath(); e.arc(x, y, r * .8, 0, TAU); e.fill(); } }
  g.restore();
}
