// Reel 26: las luces del árbol (cargar después de adv.js)
function xmasLivingBG(night = 1, sepia = 0) {
  wall(sepia ? '#E8D2A8' : '#D9E6DC', 1500);
  // ventana de noche con nieve
  roundRect(600, 360, 380, 470, 10); fillLine(night ? '#24305E' : '#BFE6FF', 10);
  ctx.save(); roundRect(600, 360, 380, 470, 10); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 18; i++) { ell(620 + hash(i) * 340, 380 + hash(i + 5) * 430, 6, 6); ctx.fill(); } ctx.restore();
  ctx.strokeStyle = LINE; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(790, 360); ctx.lineTo(790, 830); ctx.moveTo(600, 595); ctx.lineTo(980, 595); ctx.stroke();
  frame(110, 430, 240, 290, () => { ctx.fillStyle = '#F2D06A'; ctx.fillRect(110, 430, 240, 290); ell(230, 560, 62, 72); fillLine('#F1C4A2', 5); lab('ABU', 230, 680, 36, '#16100F'); });
  // enchufe en la pared
  roundRect(470, 1360, 70, 90, 12); fillLine('#F4F2EA', 5); ell(492, 1405, 7, 9); ctx.fillStyle = LINE; ctx.fill(); ell(518, 1405, 7, 9); ctx.fill();
  floorWood(1500); ctx.fillStyle = '#C8323C'; ell(540, 1700, 520, 90); ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 6; ctx.stroke();
}
// árbol; x,y = base del tiesto. o: {lights:0..1 (cuánta guirnalda puesta), on:0..1, dead: índice fundida, tilt, t, star}
function xmasTree(x, y, s, o = {}) {
  const t = o.t || 0; ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0); ctx.scale(s, s);
  // tiesto
  ctx.beginPath(); ctx.moveTo(-90, -150); ctx.lineTo(90, -150); ctx.lineTo(70, 0); ctx.lineTo(-70, 0); ctx.closePath(); fillLine(lgrad(-90, 90, '#B5452E'), 7);
  ctx.fillStyle = '#6B3A1E'; ctx.fillRect(-22, -230, 44, 84);
  // tres pisos de ramas
  const tiers = [[-200, 300, 330], [-430, 250, 300], [-640, 190, 260]];
  for (const [ty, hw, h] of tiers) { ctx.beginPath(); ctx.moveTo(0, ty - h); ctx.quadraticCurveTo(-hw * 0.4, ty - h * 0.4, -hw, ty);
    for (let i = 0; i <= 6; i++) ctx.quadraticCurveTo(-hw + (i + 0.5) * hw / 3, ty + 26, -hw + (i + 1) * hw / 3, ty); ctx.lineTo(hw, ty); ctx.quadraticCurveTo(hw * 0.4, ty - h * 0.4, 0, ty - h); ctx.closePath(); fillLine(lgrad(-hw, hw, '#2F8A4A'), 8); }
  // guirnalda en zigzag
  const L = o.lights || 0;
  if (L > 0) { const pts = treeLightPts(); const n = Math.floor(pts.length * L);
    ctx.strokeStyle = '#1F4D2A'; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i < n; i++) { const [px, py] = pts[i]; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    for (let i = 0; i < n; i += 2) { const [px, py] = pts[i]; const k = i / 2; const on = (o.on || 0) * (o.dead === k ? 0 : (o.blink ? (Math.sin(t * 6 + k) > -0.3 ? 1 : 0.2) : 1)); xBulb(px, py, 15, XCOLS[k % 5], on, hash(k) - 0.5); } }
  if (o.star) star5(0, -905, 70, (o.on || 0) > 0 ? '#FFD23F' : '#C9A93A', Math.sin(t * 2) * 0.05);
  ctx.restore();
}
function treeLightPts() { const p = []; const rows = [[-820, 60], [-720, 140], [-600, 170], [-500, 210], [-380, 230], [-270, 260]];
  rows.forEach(([yy, hw], r) => { for (let i = 0; i <= 8; i++) { const u = i / 8, xx = (r % 2 ? 1 : -1) * (-hw + u * 2 * hw); p.push([xx, yy + Math.sin(u * Math.PI) * 30]); } }); return p; }
// bola de luces enredadas
function lightBall(x, y, r, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
  ell(0, 0, r, r * 0.9); ctx.fillStyle = 'rgba(24,60,34,0.82)'; ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 6; ctx.stroke();
  ctx.strokeStyle = '#1F4D2A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.strokeStyle = '#3E8A52'; for (let i = 0; i < 22; i++) { const a0 = hash(i) * 6.28, a1 = a0 + 2 + hash(i + 3) * 3, rr = r * (0.35 + hash(i + 7) * 0.65); ctx.beginPath(); ctx.ellipse(0, 0, rr, rr * (0.4 + hash(i + 9) * 0.6), hash(i + 11) * 3, a0, a1); ctx.stroke(); }
  for (let i = 0; i < 26; i++) { const a = hash(i + 20) * 6.28, rr = r * (0.2 + hash(i + 30) * 0.8); xBulb(Math.cos(a) * rr, Math.sin(a) * rr * 0.9, 13, XCOLS[i % 5], o.on || 0, a); }
  // cola del cable con el enchufe
  if (o.tail) { ctx.strokeStyle = '#1F4D2A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(r * 0.7, r * 0.3); ctx.quadraticCurveTo(r * 1.4, r * 0.9, o.tail[0] - x, o.tail[1] - y); ctx.stroke(); plugHead(o.tail[0] - x, o.tail[1] - y, 0.9); }
  ctx.restore(); }
function plugHead(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); roundRect(-22, -30, 44, 60, 10); fillLine('#F4F2EA', 5); ctx.fillStyle = '#B8BCC6'; ctx.fillRect(-14, 28, 8, 22); ctx.fillRect(6, 28, 8, 22); ctx.restore(); }
// cable de luces enrollado sobre un personaje (o), con bombillas; on 0..1
function wrapLights(o, amt, t, on = 0) { if (amt <= 0) return; const [hx, hy, R] = headPos(o); const s = o.s || 1;
  const top = hy + R * 0.9, bot = o.y - 60 * s, n = Math.max(1, Math.floor(7 * amt));
  ctx.save(); ctx.strokeStyle = '#1F4D2A'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const yy = top + (bot - top) * (i + 0.5) / 7, w = 150 * s * (i > 4 ? 0.7 : 1.05); ctx.beginPath(); ctx.moveTo(o.x - w, yy - 18); ctx.quadraticCurveTo(o.x, yy + 40, o.x + w, yy - 10); ctx.stroke();
    for (let k = 0; k < 5; k++) { const u = (k + 0.5) / 5, bx = o.x - w + u * 2 * w, by = (1 - u) * (1 - u) * (yy - 18) + 2 * u * (1 - u) * (yy + 40) + u * u * (yy - 10); xBulb(bx, by, 13 * s, XCOLS[(i * 5 + k) % 5], on * (Math.sin(t * 5 + i + k * 2) > -0.4 ? 1 : 0.25), hash(i * 5 + k) - 0.5); } }
  ctx.restore(); }
