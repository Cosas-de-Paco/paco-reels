// Serie de Adviento (reels 26-48): ventanita del calendario con el día, arriba a la derecha.
// Cargar después de p20.js. Dibujar en coordenadas de pantalla (después de compose).
function advBadge(n, t, x = 952, y = 480) {
  const pop = easeOutBack(prog(t, 0.05, 0.45), 2.2), wob = Math.sin(t * 2.3) * 0.03;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.06 + wob); ctx.scale(pop, pop);
  ctx.shadowColor = 'rgba(10,5,30,0.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
  roundRect(-78, -92, 156, 184, 18); ctx.fillStyle = '#C8323C'; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#16100F'; ctx.lineWidth = 6; ctx.stroke();
  // puerta abierta: hueco oscuro y tapa girada
  roundRect(-56, -48, 112, 112, 12); ctx.fillStyle = '#2A1410'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-56, -48); ctx.lineTo(-92, -58); ctx.lineTo(-92, 74); ctx.lineTo(-56, 64); ctx.closePath(); ctx.fillStyle = '#E8656D'; ctx.fill(); ctx.stroke();
  ctx.font = fontPx(64, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFD23F'; ctx.fillText(String(n), 0, 12);
  ctx.font = fontPx(24, 700); ctx.fillStyle = '#FFF3B0'; ctx.fillText('ADVIENTO', 0, -70);
  ctx.restore();
}
// estrella de cinco puntas
function star5(x, y, r, col = '#FFD23F', rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); fillLine(col, Math.max(3, r * 0.12)); ctx.restore(); }
const XCOLS = ['#FF4D6D', '#FFD23F', '#5BC0EB', '#7BD389', '#FF9A3C'];
// bombilla de guirnalda; on 0..1
function xBulb(x, y, r, col, on = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  if (on > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(0, r * 0.4, 0, 0, r * 0.4, r * 3.2); g.addColorStop(0, col + 'AA'); g.addColorStop(1, col + '00'); ctx.globalAlpha = on; ctx.fillStyle = g; ctx.fillRect(-r * 3.4, -r * 3, r * 6.8, r * 6.8); ctx.restore(); }
  roundRect(-r * 0.45, -r * 0.55, r * 0.9, r * 0.5, 3); ctx.fillStyle = '#2E6B3A'; ctx.fill();
  ell(0, r * 0.45, r * 0.62, r * 0.85); fillLine(on > 0 ? col : shade(col, -0.45), Math.max(2.5, r * 0.18));
  if (on > 0) { ctx.fillStyle = 'rgba(255,255,255,0.7)'; ell(-r * 0.2, r * 0.2, r * 0.15, r * 0.25); ctx.fill(); }
  ctx.restore(); }
