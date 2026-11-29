// Reel 27: el polvorón (cargar después de adv.js; usa p25.js para la cocina)
const MAMA = { who: 'senora', outfit: 'senora' };
function polvoron(x, y, s, rot = 0, wrap = false) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (wrap) { ctx.beginPath(); ctx.moveTo(-70, -10); ctx.lineTo(-95, -30); ctx.lineTo(-92, 20); ctx.closePath(); ctx.moveTo(70, -10); ctx.lineTo(95, -30); ctx.lineTo(92, 20); ctx.closePath(); fillLine('#F4F2EA', 4); }
  ell(0, 0, 70, 46); fillLine(rgrad(-10, -10, 80, '#E8C890'), 6);
  ctx.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 9; i++) { ell(-45 + hash(i) * 90, -25 + hash(i + 4) * 45, 7, 5); ctx.fill(); } ctx.restore(); }
function tray(x, y, s, n = 6) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 0, 200, 46); fillLine(lgrad(-200, 200, '#D8DCE4'), 7);
  for (let i = 0; i < n; i++) polvoron(-120 + (i % 3) * 120, -30 - Math.floor(i / 3) * 34, 0.75, 0, true); ctx.restore(); }
// nube de harina; p = 0..1 (crece y se disipa)
function flourCloud(x, y, r, a, t) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, a);
  for (let i = 0; i < 14; i++) { const ang = hash(i) * 6.28, d = r * 0.55 * hash(i + 5); ell(x + Math.cos(ang) * d + Math.sin(t * 2 + i) * 8, y + Math.sin(ang) * d * 0.8, r * (0.35 + hash(i + 9) * 0.3), r * (0.3 + hash(i + 2) * 0.25)); ctx.fillStyle = '#FBF8F0'; ctx.fill(); }
  ctx.restore(); }
function flourPuffs(x, y, t, t0, n = 5, sc = 1) { const lt = t - t0; if (lt < 0 || lt > 1.2) return; for (let i = 0; i < n; i++) { const a = -0.5 + (hash(i) - 0.5) * 1.6, d = lt * (140 + hash(i + 3) * 120) * sc; puff(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6 - lt * 30, (20 + lt * 40) * sc, (1 - lt / 1.2) * 0.9, '250,246,236'); } }
function callPhone(x, y, s, t, ring = 1, o = {}) { ctx.save(); const sh = ring * Math.sin(t * 70) * 0.07; ctx.translate(x, y); ctx.rotate((o.rot || 0) + sh); ctx.scale(s, s);
  roundRect(-150, -300, 300, 600, 44); fillLine('#1C1C26', 8);
  const g = ctx.createLinearGradient(0, -270, 0, 270); g.addColorStop(0, '#5A3FB8'); g.addColorStop(1, '#E8798F'); roundRect(-130, -278, 260, 556, 30); ctx.fillStyle = g; ctx.fill();
  lab('Videollamada', 0, -200, 30, 'rgba(255,255,255,0.9)');
  ell(0, -90, 66, 66); fillLine('#F1C4A2', 5); ctx.beginPath(); ctx.arc(0, -112, 60, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 26; ctx.strokeStyle = '#B5452F'; ctx.stroke(); lab('♥', 0, -78, 40, '#E8473A');
  lab('MAMÁ', 0, 30, 70, '#FFFFFF');
  for (const [bx, col, sym] of [[-70, '#E8473A', '✕'], [70, '#3CC45A', '✓']]) { const p = 1 + (bx > 0 ? 0.08 * Math.max(0, Math.sin(t * 8)) : 0); ell(bx, 190, 44 * p, 44 * p); fillLine(col, 5); lab(sym, bx, 192, 46, '#FFFFFF'); }
  ctx.restore();
  if (ring > 0.2) { ctx.save(); ctx.globalAlpha = 0.8; motionArcs(x - 190 * s, y - 120 * s, 70 * s, 2.5, 3.8, 0.8); motionArcs(x + 190 * s, y - 120 * s, 70 * s, -0.7, 0.6, 0.8); ctx.restore(); }
}
// videollamada de mamá en un círculo (coordenadas de pantalla). f: cara de mamá; flour: 0..1 pantalla enharinada
function mamaVid(t, t0, f, flour = 0, cx = 800, cy = 720) {
  const p = easeOutBack(prog(t, t0 + 0.1, t0 + 0.45), 2); if (p <= 0) return;
  const r = 220 * p;
  ctx.save(); ell(cx, cy, r + 14, r + 14); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = LINE; ctx.stroke();
  ell(cx, cy, r, r); ctx.clip(); ctx.translate(cx, cy); ctx.scale(p, p); ctx.translate(-cx, -cy);
  ctx.fillStyle = '#F2D9C0'; ctx.fillRect(cx - 240, cy - 240, 480, 480); halftone(cx - 240, cy - 240, 480, 480, 'rgba(160,110,60,0.12)', 22);
  const g = wv(t, 5, 50);
  person(Object.assign({}, MAMA, { x: cx, y: cy + 500, s: 0.62, t, handL: [-150, -540], poseL: 'open', handR: [200 + g, -560 - Math.abs(g)], poseR: 'open', face: f }));
  if (flour > 0) flourCloud(cx, cy, 260, flour, t);
  ctx.restore();
  ctx.save(); roundRect(cx - 90, cy + r - 30, 180, 56, 24); ctx.fillStyle = '#16100F'; ctx.fill(); lab('MAMÁ', cx, cy + r - 1, 36, '#FFE14D'); ctx.restore();
}
// mofletes hinchados con la boca llena + harina alrededor de la boca
function puffCheeks(o, a) { if (a <= 0) return; const [x, y, R] = headPos(o); const sk = STYLES[o.who || 'paco'].skin;
  for (const sx of [-1, 1]) { ell(x + sx * R * 0.6 + R * 0.08, y + R * 0.4, R * 0.3 * a, R * 0.26 * a); fillLine(rgrad(x + sx * R * 0.6, y + R * 0.35, R * 0.35, sk), 5); ctx.fillStyle = 'rgba(255,120,120,0.35)'; ell(x + sx * R * 0.6 + R * 0.08, y + R * 0.4, R * 0.16 * a, R * 0.1 * a); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,253,245,0.9)'; for (let i = 0; i < 12; i++) { const an = hash(i) * 6.28, d = R * (0.18 + hash(i + 4) * 0.12); ell(x + R * 0.1 + Math.cos(an) * d, y + R * 0.5 + Math.sin(an) * d * 0.6, 5, 4); ctx.fill(); } }
