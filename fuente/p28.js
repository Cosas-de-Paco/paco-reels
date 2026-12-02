// Reel 28: el amigo invisible de la oficina (cargar después de adv.js)
const COMP = { who: 'cajera', outfit: 'amiga' };
// caja del sorteo con papelitos
function raffleBox(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(-80 + i * 40, -95); ctx.rotate((hash(i) - 0.5) * 0.8); roundRect(-18, -40, 36, 60, 4); fillLine('#FFFDF4', 4); ctx.restore(); }
  roundRect(-150, -100, 300, 200, 14); fillLine(lgrad(-150, 150, '#D8323A'), 8);
  ctx.fillStyle = '#FFE9A8'; ctx.fillRect(-18, -100, 36, 200); ctx.strokeStyle = LINE; ctx.lineWidth = 5; ctx.strokeRect(-18, -100, 36, 200);
  roundRect(-120, 10, 240, 56, 10); fillLine('#FFFDF4', 5); lab('SORTEO', 0, 40, 40, '#C8323C');
  ctx.restore(); }
// papelito doblado; open 0..1; txt: líneas
function slip(x, y, s, rot, open, lines = []) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const w = lerp(70, 300, open), h = lerp(90, 190, open);
  roundRect(-w / 2, -h / 2, w, h, 6); fillLine('#FFFDF4', 5);
  ctx.strokeStyle = 'rgba(90,60,30,0.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(w / 2, 0); ctx.stroke();
  if (open > 0.7) { ctx.globalAlpha = prog(open, 0.7, 1); lines.forEach(([txt, size, col], i) => lab(txt, 0, (i - (lines.length - 1) / 2) * size * 1.15, size, col)); }
  ctx.restore(); }
// regalo envuelto; lid: 0 cerrado .. 1 tapa fuera
function giftBox(x, y, s, col = '#3F6FB5', rib = '#FFD23F', lid = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  roundRect(-130, -110, 260, 200, 10); fillLine(lgrad(-130, 130, col), 7);
  ctx.fillStyle = rib; ctx.fillRect(-16, -110, 32, 200); ctx.strokeStyle = LINE; ctx.lineWidth = 4; ctx.strokeRect(-16, -110, 32, 200);
  if (lid < 1) { ctx.save(); ctx.translate(lid * 160, -lid * 420); ctx.rotate(lid * 0.9); ctx.globalAlpha = 1 - prog(lid, 0.7, 1);
    roundRect(-145, -150, 290, 50, 10); fillLine(lgrad(-145, 145, shade(col, 0.1)), 7); ctx.fillStyle = rib; ctx.fillRect(-16, -150, 32, 50);
    for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -150); ctx.quadraticCurveTo(sx * 90, -230, sx * 60, -150); ctx.closePath(); fillLine(rib, 5); }
    ctx.restore(); }
  else { ctx.fillStyle = 'rgba(20,10,30,0.5)'; roundRect(-120, -110, 240, 30, 6); ctx.fill(); }
  ctx.restore(); }
// corbata de seda dorada
function silkTie(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.lineTo(15, 38); ctx.lineTo(-15, 38); ctx.closePath(); fillLine('#E8B23A', 5);
  ctx.beginPath(); ctx.moveTo(-14, 36); ctx.lineTo(14, 36); ctx.lineTo(36, 230); ctx.lineTo(0, 268); ctx.lineTo(-36, 230); ctx.closePath(); fillLine(lgrad(-36, 36, '#F2C24A'), 5);
  ctx.strokeStyle = 'rgba(160,90,20,0.55)'; ctx.lineWidth = 5; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-18, 80 + i * 40); ctx.lineTo(20, 100 + i * 40); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.moveTo(-6, 50); ctx.lineTo(4, 50); ctx.lineTo(-8, 220); ctx.lineTo(-18, 210); ctx.closePath(); ctx.fill();
  ctx.restore(); }
// etiqueta de precio
function priceTag(x, y, s, txt, rot = 0, col = '#FF4D6D') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.strokeStyle = LINE; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-60, -60); ctx.lineTo(0, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, -50); ctx.lineTo(150, -50); ctx.lineTo(150, 50); ctx.lineTo(-20, 50); ctx.lineTo(-50, 0); ctx.closePath(); fillLine(col, 6);
  ell(-22, 0, 8, 8); ctx.fillStyle = LINE; ctx.fill(); lab(txt, 62, 4, 60, '#FFFFFF'); ctx.restore(); }
// llavero barato: anilla, cadenita y estrellita de plástico
function keychain(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.strokeStyle = LINE; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = '#C9CED6'; ctx.lineWidth = 4; ctx.stroke();
  ctx.strokeStyle = '#8A8E9A'; ctx.lineWidth = 5; for (let i = 0; i < 4; i++) { ell(0, 34 + i * 14, 5, 7); ctx.stroke(); }
  star5(0, 120, 48, '#FFD23F'); lab('1€', 0, 124, 28, '#C8323C'); ctx.restore(); }
// bocadillo de pensamiento
function thinkBubble(x, y, txt, t, t0, t1, fx, fy, size = 80) { if (t < t0 || t > t1) return;
  const p = easeOutBack(prog(t, t0, t0 + 0.35), 2), out = 1 - prog(t, t1 - 0.2, t1); ctx.save(); ctx.globalAlpha = out;
  for (let i = 0; i < 3; i++) { const k = (i + 1) / 4; ell(lerp(fx, x, k), lerp(fy, y, k), 14 + i * 8, 14 + i * 8); fillLine('#FFFFFF', 5); }
  ctx.translate(x, y); ctx.scale(p, p); ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; ctx.arc(Math.cos(a) * 150, Math.sin(a) * 95, 62, a - 1.4, a + 1.4); }
  ctx.closePath(); fillLine('#FFFFFF', 6); lab(txt, 0, 4, size, '#16100F'); ctx.restore(); }
// oficina con guirnalda de Navidad
function xmasOfficeBG(t = 0) { officeBG();
  ctx.strokeStyle = '#2E6B3A'; ctx.lineWidth = 7; ctx.beginPath(); for (let x = -200; x <= 1280; x += 20) ctx.lineTo(x, 190 + Math.sin(x / 1480 * Math.PI * 3) * 50); ctx.stroke();
  ctx.strokeStyle = 'rgba(232,50,60,0.9)'; ctx.lineWidth = 14; ctx.setLineDash([18, 10]); ctx.beginPath(); for (let x = -200; x <= 1280; x += 20) ctx.lineTo(x, 210 + Math.sin(x / 1480 * Math.PI * 3 + 0.4) * 46); ctx.stroke(); ctx.setLineDash([]);
  for (let i = 0; i < 14; i++) { const x = -160 + i * 105, y = 196 + Math.sin(x / 1480 * Math.PI * 3) * 50; xBulb(x, y + 8, 16, XCOLS[i % 5], 0.6 + 0.4 * Math.sin(t * 3 + i)); }
  // arbolito en una esquina
  ctx.save(); ctx.translate(90, 1500); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(0, -560 + k * 150); ctx.lineTo(150 - k * 25, -300 + k * 120); ctx.lineTo(-150 + k * 25, -300 + k * 120); ctx.closePath(); fillLine(lgrad(-150, 150, '#3F9A50'), 6); }
  star5(0, -580, 40); ctx.restore(); }
// mesa sin placa
function deskPlain(y = 1400, col = '#9A5E36') { roundRect(-200, y, 1480, 70, 14); fillLine(lgrad(-200, 1280, col), 9); ctx.fillStyle = shade(col, -0.25); ctx.fillRect(-200, y + 70, 1480, 700); ctx.strokeStyle = LINE; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-200, y + 70); ctx.lineTo(1280, y + 70); ctx.stroke(); halftone(-200, y + 80, 1480, 600, 'rgba(0,0,0,0.08)', 22); }
