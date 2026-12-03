// Reel 29: la foto de Navidad familiar (cargar después de adv.js y p26.js)
// móvil en trípode con la pantalla hacia nosotros; txt: lo que pone la pantalla
function tripodPhone(x, y, s, txt, t, tap = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = LINE; ctx.lineCap = 'round';
  for (const [dx, dy] of [[-150, 560], [150, 560], [20, 600]]) { ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(0, 150); ctx.lineTo(dx, dy); ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#4A4A58'; ctx.beginPath(); ctx.moveTo(0, 150); ctx.lineTo(dx, dy); ctx.stroke(); ctx.strokeStyle = LINE; }
  roundRect(-24, 110, 48, 70, 10); fillLine('#2A2A36', 6);
  roundRect(-120, -210, 240, 340, 32); fillLine('#1C1C26', 8);
  const g = ctx.createLinearGradient(0, -190, 0, 110); g.addColorStop(0, '#2B3A6E'); g.addColorStop(1, '#1A2240'); roundRect(-102, -192, 204, 304, 22); ctx.fillStyle = g; ctx.fill();
  ell(0, -150, 22, 22); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(0, -164); ctx.moveTo(0, -150); ctx.lineTo(9, -145); ctx.stroke();
  lab(txt, 0, -40, txt.length > 3 ? 70 : 96, '#FFD23F');
  ell(0, 70, 30 * (1 - tap * 0.15), 30 * (1 - tap * 0.15)); fillLine('#E8473A', 5);
  ctx.restore(); }
// botón de camisa volando
function shirtButton(x, y, r, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ell(0, 0, r, r); fillLine('#F4F2EA', Math.max(3, r * 0.18));
  ctx.fillStyle = LINE; for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { ell(a * r * 0.28, b * r * 0.28, r * 0.12, r * 0.12); ctx.fill(); } ctx.restore(); }
// tirita en la frente
function bandaid(o) { const [x, y, R] = headPos(o); ctx.save(); ctx.translate(x + R * 0.15, y - R * 0.62); ctx.rotate(-0.35);
  for (const r of [0, Math.PI / 2]) { ctx.save(); ctx.rotate(r); roundRect(-R * 0.36, -R * 0.1, R * 0.72, R * 0.2, R * 0.1); fillLine('#F2C48E', 5); ctx.restore(); } ctx.restore(); }
// polaroid con la imagen img recortada [sx,sy,sw,sh]; en coordenadas de pantalla
function polaroid(img, crop, cx, cy, w, rot, p, label) { if (p <= 0) return; const [sx, sy, sw, sh] = crop, h = w * sh / sw;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(p, p);
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16;
  roundRect(-w / 2 - 34, -h / 2 - 34, w + 68, h + 170, 8); ctx.fillStyle = '#FBFAF4'; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.strokeStyle = LINE; ctx.lineWidth = 7; ctx.stroke();
  ctx.drawImage(img, sx, sy, sw, sh, -w / 2, -h / 2, w, h); ctx.lineWidth = 5; ctx.strokeRect(-w / 2, -h / 2, w, h);
  if (label) { ctx.font = fontPx(54, 600); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#3A3550'; ctx.fillText(label, 0, h / 2 + 68); }
  ctx.restore(); }
