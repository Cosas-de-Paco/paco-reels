// Reel 31: Lunes de diciembre, 4 grados. Props: cold bedroom, bed, ice, breath, snow, front door.
function coldBedBG() { wall('#B8CCEB', 1450);
  roundRect(110, 360, 400, 480, 10); fillLine('#DDEBFA', 10);
  ctx.save(); roundRect(110, 360, 400, 480, 10); ctx.clip();
  const g = ctx.createLinearGradient(0, 360, 0, 840); g.addColorStop(0, '#9FB8DA'); g.addColorStop(1, '#E6F0FA'); ctx.fillStyle = g; ctx.fillRect(110, 360, 400, 480);
  ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 4; i++) { ell(150 + i * 110, 840, 90, 60); ctx.fill(); }
  for (let i = 0; i < 16; i++) snowflake(130 + hash(i) * 360, 380 + hash(i + 9) * 420, 7 + hash(i + 3) * 8, 'rgba(255,255,255,0.9)');
  // frost in the corners
  ctx.fillStyle = 'rgba(255,255,255,0.75)'; for (const [cx, cy] of [[110, 360], [510, 360], [110, 840], [510, 840]]) { ell(cx, cy, 120, 90); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = LINE; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(310, 360); ctx.lineTo(310, 840); ctx.stroke();
  // wall thermometer: 4 degrees
  ctx.save(); ctx.translate(800, 600); roundRect(-110, -170, 220, 340, 30); fillLine('#F4F4F0', 8);
  roundRect(-22, -130, 44, 220, 22); fillLine('#FFFFFF', 5); ell(0, 110, 40, 40); fillLine('#3F8FE8', 6); ctx.fillStyle = '#3F8FE8'; ctx.fillRect(-12, 40, 24, 70);
  ctx.font = fontPx(70, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#2F6FD0'; ctx.fillText('4°', 64, -80); ctx.restore();
  ctx.fillStyle = '#B98A62'; ctx.fillRect(-300, 1450, W + 600, 800); ctx.strokeStyle = LINE; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-300, 1450); ctx.lineTo(W + 300, 1450); ctx.stroke(); }
function bed31() { roundRect(80, 1100, 920, 360, 40); fillLine(lgrad(80, 1000, '#8A5A3A'), 9); ell(540, 1330, 300, 90); fillLine('#F4F4F0', 7); }
function duvet31(t, top = 1430) { const col = '#F2B33A'; ctx.beginPath(); ctx.moveTo(40, 2100); ctx.lineTo(40, top + 20); ctx.quadraticCurveTo(300, top - 50, 540, top); ctx.quadraticCurveTo(800, top - 50, 1040, top + 20); ctx.lineTo(1040, 2100); ctx.closePath(); fillLine(lgrad(40, 1040, col), 9);
  ctx.strokeStyle = shade(col, -0.3); ctx.lineWidth = 6; for (const x of [260, 540, 820]) { ctx.beginPath(); ctx.moveTo(x, top + 30); ctx.quadraticCurveTo(x + 30, top + 220, x, top + 470); ctx.stroke(); } }
function stand31() { roundRect(20, 1380, 240, 420, 14); fillLine(lgrad(20, 260, '#6A4A3A'), 8); }
// phone ringing on the nightstand
function alarmPhone(x, y, t, ring, txt) { const sh = ring ? Math.sin(t * 60) * 0.12 : 0; nightPhone(x + (ring ? Math.sin(t * 50) * 6 : 0), y, sh, txt, 1); if (ring) { ctx.save(); ctx.globalAlpha = 0.8; motionArcs(x, y, 90, -2.6, -0.5, 0.9); ctx.restore(); } }
// translucent ice block around a point
function iceCube(x, y, r, rot = 0, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); roundRect(-r, -r, r * 2, r * 2, r * 0.25); ctx.fillStyle = 'rgba(170,220,255,0.55)'; ctx.fill(); ctx.strokeStyle = '#2F6FD0'; ctx.lineWidth = 6; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.4); ctx.lineTo(-r * 0.4, -r * 0.7); ctx.moveTo(-r * 0.7, 0); ctx.lineTo(0, -r * 0.7); ctx.stroke(); ctx.restore(); }
// blue cold tint over the head (call inside the character layer, after the character)
function coldFace(o, a = 1) { if (a <= 0) return; const [x, y, R] = headPos(o); ctx.save(); ctx.globalCompositeOperation = 'source-atop'; ctx.globalAlpha = a;
  const g = ctx.createRadialGradient(x, y, 0, x, y, R * 1.25); g.addColorStop(0, 'rgba(110,180,255,0.55)'); g.addColorStop(0.8, 'rgba(110,180,255,0.4)'); g.addColorStop(1, 'rgba(110,180,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - R * 1.4, y - R * 1.4, R * 2.8, R * 2.8); ctx.restore(); }
// snow cap on the hair and icicles hanging from the nose
function frostHead(o, a = 1) { if (a <= 0) return; const [x, y, R] = headPos(o); ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.translate(x, y); ctx.rotate(o.lean || 0);
  ctx.beginPath(); ctx.moveTo(-R * 0.95, -R * 0.55); for (let i = 0; i <= 8; i++) { const xx = -R * 0.95 + i * R * 0.2375; ctx.quadraticCurveTo(xx - R * 0.12, -R * (1.25 + (i % 2) * 0.12), xx, -R * 0.62 + (i % 2) * R * 0.08); }
  ctx.quadraticCurveTo(0, -R * 1.35, -R * 0.95, -R * 0.55); ctx.closePath(); fillLine('#FFFFFF', 6);
  for (const [ix, l] of [[-R * 0.12, 0.35], [R * 0.05, 0.5], [R * 0.2, 0.3]]) { ctx.beginPath(); ctx.moveTo(ix - R * 0.06, R * 0.18); ctx.lineTo(ix + R * 0.06, R * 0.18); ctx.lineTo(ix, R * (0.18 + l * a)); ctx.closePath(); fillLine('rgba(190,230,255,0.95)', 4); }
  ctx.restore(); }
// breath cloud from the mouth, every per seconds
function breath(o, t, per = 1.6, sc = 1) { const [x, y, R] = headPos(o); const p = (t / per) % 1; if (p > 0.7) return; const q = p / 0.7; puff(x + R * (0.35 + q * 0.6) * (sc < 0 ? -1 : 1), y + R * 0.5 - q * R * 0.3, R * (0.15 + q * 0.45) * Math.abs(sc), 0.75 * (1 - q), '240,248,255'); }
// shivering lines around a head
function shiver(o, t, a = 1) { const [x, y, R] = headPos(o); ctx.save(); ctx.globalAlpha = a; motionArcs(x - R * 1.25, y, R * 0.5, 2.4, 3.9, 0.8); motionArcs(x + R * 1.25, y, R * 0.5, -0.75, 0.75, 0.8); ctx.restore(); }
// blizzard streaks in an area (world coords)
function blizzard(t, x0, y0, w, h, n = 40, dir = -1, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const p = (t * (1.2 + hash(i) * 0.8) + hash(i + 50)) % 1, yy = y0 + hash(i + 7) * h + p * 120, xx = x0 + (dir < 0 ? (1 - p) : p) * w; ctx.lineWidth = 4 + hash(i + 3) * 8; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx - dir * 70, yy - 18); ctx.stroke(); }
  ctx.restore(); }
// hallway with the front door on the right, hinged on its right edge. open 0..1
function hallBG(open, t) { wall('#E9D8BF', 1560);
  frame(120, 520, 260, 320, () => { ctx.fillStyle = '#7FC8A9'; ctx.fillRect(120, 520, 260, 320); lab('HOGAR', 250, 680, 56, '#16100F'); });
  // coat hooks
  ctx.fillStyle = LINE; ctx.fillRect(120, 960, 300, 18); for (const hx of [170, 270, 370]) { ell(hx, 990, 12, 12); ctx.fill(); }
  // outside through the door
  ctx.save(); ctx.beginPath(); ctx.rect(580, 560, 450, 1000); ctx.clip();
  const g = ctx.createLinearGradient(0, 560, 0, 1560); g.addColorStop(0, '#C9D6E6'); g.addColorStop(1, '#FFFFFF'); ctx.fillStyle = g; ctx.fillRect(580, 560, 450, 1000);
  ctx.fillStyle = '#FFFFFF'; ell(800, 1560, 400, 160); ctx.fill(); blizzard(t, 580, 560, 450, 900, 30, -1, 0.9); ctx.restore();
  ctx.strokeStyle = LINE; ctx.lineWidth = 26; ctx.strokeRect(580, 560, 450, 1000); ctx.strokeStyle = '#B07A4A'; ctx.lineWidth = 14; ctx.strokeRect(580, 560, 450, 1000);
  floorWood(1560);
  const w = 450 * (1 - open * 0.88); ctx.save(); ctx.translate(1030, 560);
  if (w > 30) { roundRect(-w, 0, w, 1000, 4); fillLine(lgrad(-w, 0, '#B5534A'), 8);
    for (const [y, h] of [[50, 400], [520, 420]]) { roundRect(-w + w * 0.12, y, w * 0.76, h, 8); ctx.strokeStyle = shade('#B5534A', -0.35); ctx.lineWidth = 6; ctx.stroke(); }
    ell(-w + w * 0.1, 520, 18, 18); fillLine('#F2D58A', 5); }
  ctx.restore(); }
