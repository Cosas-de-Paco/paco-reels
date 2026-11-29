// Reel 25: atrezo del calendario de Adviento (cargar después de p20.js)
// orden de las puertas en la rejilla 4x6 (número que lleva cada hueco)
const ADV_ORDER = [7, 1, 18, 12, 22, 14, 3, 9, 5, 20, 24, 16, 11, 2, 15, 8, 19, 6, 23, 13, 4, 17, 10, 21];
const ADV_W = 300, ADV_H = 420, ADV_HEAD = 74;
function advDoor(num) { const i = ADV_ORDER.indexOf(num), c = i % 4, r = Math.floor(i / 4);
  const dw = 58, dh = 50, gx = (ADV_W - 4 * dw) / 5, gy = (ADV_H - ADV_HEAD - 14 - 6 * dh) / 7;
  return [-ADV_W / 2 + gx + c * (dw + gx), -ADV_H + ADV_HEAD + gy + r * (dh + gy), dw, dh]; }
// posición absoluta del centro de una puerta
function advDoorPos(x, y, s, num) { const [dx, dy, dw, dh] = advDoor(num); return [x + (dx + dw / 2) * s, y + (dy + dh / 2) * s]; }
function treatBall(x, y, r, fish) { ell(x, y, r, r * 0.92); fillLine(rgrad(x, y, r, fish ? '#8A5A34' : '#6B3A1E'), Math.max(3, r * 0.22));
  ctx.fillStyle = 'rgba(255,240,220,0.55)'; ell(x - r * 0.35, y - r * 0.35, r * 0.28, r * 0.2); ctx.fill(); }
function snowflake(x, y, r, col = 'rgba(255,255,255,0.75)') { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, r * 0.18); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.stroke(); } ctx.restore(); }
function pawPrint(x, y, r, col) { ctx.save(); ctx.fillStyle = col; ell(x, y + r * 0.25, r * 0.55, r * 0.45); ctx.fill();
  for (const [a, d] of [[-2.3, 0.75], [-1.85, 0.85], [-1.3, 0.85], [-0.85, 0.75]]) { ell(x + Math.cos(a) * r * d, y + r * 0.1 + Math.sin(a) * r * d, r * 0.2, r * 0.24); ctx.fill(); } ctx.restore(); }
function fishIcon(x, y, s, col = '#5BA8E0') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 60, 32, 0, 0, Math.PI * 2); ctx.moveTo(50, 0); ctx.lineTo(95, -30); ctx.lineTo(95, 30); ctx.closePath(); fillLine(col, 6);
  ell(-30, -6, 7, 7); ctx.fillStyle = LINE; ctx.fill(); ctx.restore(); }
// calendario de pie; x,y = centro de la base. o: {open:[números abiertos], eaten:[números vacíos], pop:{n,p}, kind:'gato'|'choco', t}
function adventCal(x, y, s, o = {}) {
  const kind = o.kind || 'gato', open = o.open || [], eaten = o.eaten || [];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  const base = kind === 'gato' ? '#2E8B57' : '#C8323C';
  // lateral (grosor)
  ctx.beginPath(); ctx.moveTo(ADV_W / 2, -ADV_H); ctx.lineTo(ADV_W / 2 + 34, -ADV_H + 22); ctx.lineTo(ADV_W / 2 + 34, 14); ctx.lineTo(ADV_W / 2, 0); ctx.closePath(); fillLine(shade(base, -0.35), 6);
  roundRect(-ADV_W / 2, -ADV_H, ADV_W, ADV_H, 12); fillLine(lgrad(-ADV_W / 2, ADV_W / 2, base), 8);
  ctx.save(); roundRect(-ADV_W / 2, -ADV_H, ADV_W, ADV_H, 12); ctx.clip();
  for (let i = 0; i < 14; i++) snowflake(-ADV_W / 2 + hash(i) * ADV_W, -ADV_H + hash(i + 40) * ADV_H, 8 + hash(i + 9) * 8, 'rgba(255,255,255,0.35)');
  ctx.restore();
  lab(kind === 'gato' ? 'ADVIENTO' : 'CHOCO', 0, -ADV_H + 40, 40, '#FFF3B0');
  for (let num = 1; num <= 24; num++) {
    const [dx, dy, dw, dh] = advDoor(num);
    const popP = o.pop && o.pop.n === num ? o.pop.p : 0;
    const isOpen = open.includes(num) || popP > 0;
    if (isOpen) {
      roundRect(dx, dy, dw, dh, 6); ctx.fillStyle = '#2A1410'; ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 4; ctx.stroke();
      if (!eaten.includes(num)) treatBall(dx + dw / 2, dy + dh / 2 + 4, 15, kind === 'gato');
      // tapa abierta hacia la izquierda
      const a = popP > 0 ? Math.min(1, popP) : 1, fw = dw * Math.cos(a * 1.3);
      ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx - (dw - fw) * 0.3 + (fw - dw) * 0, dy - 6 * a); ctx.lineTo(dx - (dw - fw) * 0.3, dy + dh + 6 * a); ctx.lineTo(dx, dy + dh); ctx.closePath();
      ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx - dw * 0.42 * a + fw * (1 - a), dy - 7 * a); ctx.lineTo(dx - dw * 0.42 * a + fw * (1 - a), dy + dh + 7 * a); ctx.lineTo(dx, dy + dh); ctx.closePath();
      fillLine(shade(base, 0.25), 4);
    } else {
      roundRect(dx, dy, dw, dh, 6); fillLine(shade(base, 0.18), 4);
      lab(String(num), dx + dw / 2, dy + dh / 2 + 2, 30, '#FFFFFF');
    }
  }
  if (kind === 'gato') pawPrint(ADV_W / 2 - 34, -22, 16, 'rgba(255,243,176,0.85)');
  else { ctx.save(); ctx.translate(ADV_W / 2 - 34, -16); ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(18, 6); ctx.lineTo(-18, 6); ctx.closePath(); fillLine('#3CA45A', 3); ctx.restore(); }
  ctx.restore();
}
// trasera de la caja de gato (primer plano)
function catBoxBack(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  roundRect(-ADV_W / 2, -ADV_H, ADV_W, ADV_H, 12); fillLine(lgrad(-ADV_W / 2, ADV_W / 2, '#2E8B57'), 8);
  ctx.save(); roundRect(-ADV_W / 2, -ADV_H, ADV_W, ADV_H, 12); ctx.clip(); for (let i = 0; i < 14; i++) snowflake(-ADV_W / 2 + hash(i) * ADV_W, -ADV_H + hash(i + 40) * ADV_H, 8 + hash(i + 9) * 8, 'rgba(255,255,255,0.3)'); ctx.restore();
  roundRect(-ADV_W / 2 + 22, -ADV_H + 26, ADV_W - 44, 150, 18); fillLine('#FFF3B0', 5);
  lab('SNACKS', 0, -ADV_H + 74, 46, '#C8323C'); lab('PARA GATOS', 0, -ADV_H + 128, 40, '#16100F');
  pawPrint(-62, -150, 52, '#FFF3B0'); fishIcon(70, -170, 0.75, '#7FC8F0');
  lab('sabor pescado', 0, -52, 30, '#FFF3B0');
  ctx.restore(); }
// orejas de gato que salen en la cabeza de alguien (o = personaje)
function catEars(o, p) { if (p <= 0) return; const [x, y, R] = headPos(o); const s = easeOutBack(Math.min(1, p), 2.4);
  for (const sx of [-1, 1]) { ctx.save(); ctx.translate(x + sx * R * 0.55, y - R * 0.78); ctx.rotate(sx * 0.35); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-R * 0.3, R * 0.1); ctx.lineTo(0, -R * 0.55); ctx.lineTo(R * 0.3, R * 0.1); ctx.closePath(); fillLine('#5A3A2A', 7);
    ctx.beginPath(); ctx.moveTo(-R * 0.15, R * 0.04); ctx.lineTo(0, -R * 0.32); ctx.lineTo(R * 0.15, R * 0.04); ctx.closePath(); ctx.fillStyle = '#F7B6B9'; ctx.fill(); ctx.restore(); }
}
function kitchenTable(y = 1470) { roundRect(-120, y, W + 240, 50, 10); fillLine(lgrad(-120, W + 120, '#B5835A'), 8);
  ctx.fillStyle = shade('#B5835A', -0.3); ctx.fillRect(-120, y + 50, W + 240, 700); ctx.strokeStyle = LINE; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-120, y + 50); ctx.lineTo(W + 120, y + 50); ctx.stroke();
  // mantel de cuadros
  ctx.save(); ctx.beginPath(); ctx.rect(-120, y + 50, W + 240, 260); ctx.clip(); ctx.fillStyle = '#E8F0F0'; ctx.fillRect(-120, y + 50, W + 240, 260);
  ctx.fillStyle = 'rgba(200,50,60,0.55)'; for (let xx = -120; xx < W + 120; xx += 80) ctx.fillRect(xx, y + 50, 40, 260); for (let yy = y + 50; yy < y + 310; yy += 80) ctx.fillRect(-120, yy, W + 240, 40);
  ctx.restore(); ctx.beginPath(); ctx.moveTo(-120, y + 310); for (let xx = -120; xx <= W + 120; xx += 40) ctx.lineTo(xx, y + 310 + (xx / 40 % 2 ? 14 : 0)); ctx.strokeStyle = LINE; ctx.lineWidth = 6; ctx.stroke(); }
function xmasKitchenBG() { wall('#F7E3B0', 1500);
  ctx.save(); ctx.strokeStyle = 'rgba(160,110,60,0.18)'; ctx.lineWidth = 4; for (let y = 1000; y < 1500; y += 80) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); } ctx.restore();
  roundRect(110, 380, 380, 440, 10); fillLine('#3A4E8C', 10);
  ctx.save(); roundRect(110, 380, 380, 440, 10); ctx.clip(); for (let i = 0; i < 22; i++) { ctx.fillStyle = 'rgba(255,255,255,0.85)'; ell(130 + hash(i) * 340, 400 + hash(i + 7) * 400, 6, 6); ctx.fill(); } ctx.restore();
  ctx.strokeStyle = LINE; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(300, 380); ctx.lineTo(300, 820); ctx.stroke();
  // guirnalda de luces
  ctx.strokeStyle = '#2E6B3A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-40, 300); ctx.quadraticCurveTo(270, 420, 540, 310); ctx.quadraticCurveTo(810, 420, 1120, 300); ctx.stroke();
  const cols = ['#FF4D6D', '#FFD23F', '#5BC0EB', '#7BD389'];
  for (let i = 0; i < 12; i++) { const u = i / 11, xx = -40 + u * 1160, k = (u < 0.5 ? u * 2 : (u - 0.5) * 2), yy = 300 + Math.sin(k * Math.PI) * 85; ell(xx, yy + 18, 13, 18); fillLine(cols[i % 4], 4); }
  fridge(900, 1500, 1.0); }
