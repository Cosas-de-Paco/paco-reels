// Reel 30: el jersey de renos de la abuela (cargar después de adv.js y p26.js)
OUTFITS.renos = { top: '#C8323C', legs: '#3D5A86', shoe: { top: '#F6F6F2', sole: '#E2473A' }, kind: 'jersey' };
let NOSE = 0, BLINK = 0, BT = 0; // brillo de la nariz, luces encendidas (0..1), tiempo para el parpadeo
// cara de reno de punto: x,y centro, r radio
function deerFace(x, y, r, nose) { ctx.save(); ctx.translate(x, y);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const sx of [-1, 1]) { // cuernos
    ctx.strokeStyle = LINE; ctx.lineWidth = r * 0.22; ctx.beginPath(); ctx.moveTo(sx * r * 0.35, -r * 0.7); ctx.quadraticCurveTo(sx * r * 0.7, -r * 1.3, sx * r * 1.15, -r * 1.55); ctx.moveTo(sx * r * 0.62, -r * 1.1); ctx.lineTo(sx * r * 0.35, -r * 1.55); ctx.moveTo(sx * r * 0.9, -r * 1.38); ctx.lineTo(sx * r * 1.3, -r * 1.2); ctx.stroke();
    ctx.strokeStyle = '#E9CFA0'; ctx.lineWidth = r * 0.12; ctx.stroke();
    ctx.save(); ctx.translate(sx * r * 0.82, -r * 0.55); ctx.rotate(sx * 0.7); ell(0, 0, r * 0.32, r * 0.16); fillLine('#8A5A3A', Math.max(3, r * 0.06)); ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(-r * 0.75, -r * 0.55); ctx.quadraticCurveTo(-r * 0.8, r * 0.5, -r * 0.35, r * 0.85); ctx.quadraticCurveTo(0, r * 1.0, r * 0.35, r * 0.85); ctx.quadraticCurveTo(r * 0.8, r * 0.5, r * 0.75, -r * 0.55); ctx.quadraticCurveTo(0, -r * 0.95, -r * 0.75, -r * 0.55); fillLine('#8A5A3A', Math.max(3, r * 0.07));
  ell(0, r * 0.55, r * 0.45, r * 0.32); ctx.fillStyle = '#C8946A'; ctx.fill();
  // ojos bizcos de punto
  for (const sx of [-1, 1]) { ell(sx * r * 0.3, -r * 0.15, r * 0.2, r * 0.22); fillLine('#FFFFFF', Math.max(2, r * 0.05)); ell(sx * r * 0.3 - sx * r * 0.08, -r * 0.1, r * 0.09, r * 0.1); ctx.fillStyle = LINE; ctx.fill(); }
  // nariz pompón
  const ny = r * 0.5, nr = r * 0.34;
  if (nose > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(0, ny, 0, 0, ny, nr * 5); g.addColorStop(0, `rgba(255,60,60,${0.9 * nose})`); g.addColorStop(0.4, `rgba(255,40,40,${0.35 * nose})`); g.addColorStop(1, 'rgba(255,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-nr * 5, ny - nr * 5, nr * 10, nr * 10); ctx.restore(); }
  ctx.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2, rr = nr * (i % 2 ? 0.86 : 1.06); ctx.lineTo(Math.cos(a) * rr, ny + Math.sin(a) * rr); } ctx.closePath();
  fillLine(nose > 0.3 ? '#FF3B3B' : '#B01E2A', Math.max(3, r * 0.06));
  if (nose > 0.3) { ctx.fillStyle = 'rgba(255,255,255,0.8)'; ell(-nr * 0.3, ny - nr * 0.35, nr * 0.25, nr * 0.18); ctx.fill(); }
  ctx.restore(); }
// franja de punto en zigzag
function knitBand(y, w, h = 34) { ctx.save(); ctx.fillStyle = '#F4F2EA'; ctx.fillRect(-w, y - h / 2, w * 2, h); ctx.strokeStyle = '#2E8B4A'; ctx.lineWidth = 7; ctx.beginPath();
  for (let x = -w, i = 0; x <= w; x += 22, i++) ctx.lineTo(x, y + (i % 2 ? -h * 0.28 : h * 0.28)); ctx.stroke();
  ctx.fillStyle = '#C8323C'; for (let x = -w + 22; x < w; x += 44) { ctx.save(); ctx.translate(x, y - h * 0.62); ctx.rotate(Math.PI / 4); ctx.fillRect(-4, -4, 8, 8); ctx.restore(); } ctx.restore(); }
// bombillas de la guirnalda del jersey
function hemLights(y, w, sc) { if (BLINK <= 0) return; let i = 0; for (let x = -w; x <= w + 1; x += w / 2, i++) { const on = BLINK * (Math.floor(BT * 4 + i) % 2 ? 1 : 0.25); xBulb(x, y, 15 * sc, XCOLS[i % 5], on); } }
// el dibujo completo, centrado en (0,0) a escala sc
function jumperDeco(sc, wBand) { ctx.save(); ctx.scale(sc, sc);
  knitBand(-118, wBand); knitBand(122, wBand);
  ctx.fillStyle = '#F4F2EA'; for (const [a, b] of [[-95, -30], [95, -30], [-100, 60], [100, 60], [-60, 90], [60, 90]]) { ctx.save(); ctx.translate(a, b); ctx.fillRect(-3, -11, 6, 22); ctx.fillRect(-11, -3, 22, 6); ctx.restore(); }
  deerFace(0, 18, 58, NOSE); hemLights(160, wBand * 0.8, 1); ctx.restore(); }
// Paco con el jersey puesto
function pacoR(o) { return paco(Object.assign({ outfit: 'renos', behindArms: () => { ctx.save(); ctx.translate(0, -418); jumperDeco(0.86, 118); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.moveTo(-70, -572); ctx.quadraticCurveTo(0, -536, 70, -572); ctx.strokeStyle = '#2E8B4A'; ctx.lineWidth = 16; ctx.stroke(); ctx.restore(); } }, o)); }
// jersey sujetado en alto (prop plano). Hombros en (±150,-150)*s
function jumperProp(x, y, s, rot = 0, sw = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * 150, -140); ctx.rotate(sx * (-0.5 + Math.sin(sw) * 0.1)); roundRect(-48, -10, 96, 300, 30); fillLine('#C8323C', 7); ctx.fillStyle = '#F4F2EA'; ctx.fillRect(-44, 250, 88, 26); ctx.restore(); }
  roundRect(-175, -175, 350, 400, 40); fillLine(lgrad(-175, 175, '#C8323C'), 8);
  ctx.save(); roundRect(-175, -175, 350, 400, 40); ctx.clip(); ctx.fillStyle = shade('#C8323C', -0.2); ctx.fillRect(-200, 190, 400, 40); ctx.restore();
  ell(0, -172, 70, 22); fillLine('#2E8B4A', 6);
  ctx.save(); ctx.translate(0, 0); jumperDeco(1.1, 150); ctx.restore();
  ctx.restore(); }
// paquete blandito envuelto
function softParcel(x, y, s, open = 0) { if (open >= 1) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = 1 - open;
  ctx.beginPath(); ctx.moveTo(-170, -90); ctx.quadraticCurveTo(0, -130, 170, -90); ctx.quadraticCurveTo(200, 0, 170, 90); ctx.quadraticCurveTo(0, 125, -170, 90); ctx.quadraticCurveTo(-200, 0, -170, -90); fillLine(lgrad(-170, 170, '#3FA65A'), 7);
  ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 9; i++) { star5(-130 + (i % 3) * 120 + (i > 2 ? 30 : 0), -60 + Math.floor(i / 3) * 60, 12, '#FFFFFF'); }
  ctx.fillStyle = '#E8233A'; ctx.fillRect(-18, -118, 36, 230); ctx.strokeStyle = LINE; ctx.lineWidth = 4; ctx.strokeRect(-18, -118, 36, 230);
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -105); ctx.quadraticCurveTo(sx * 90, -190, sx * 60, -100); ctx.closePath(); fillLine('#E8233A', 5); }
  ctx.restore(); }
// trozos de papel de regalo saliendo
function scraps(x, y, t, t0, n = 14) { const lt = t - t0; if (lt < 0 || lt > 1.6) return;
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (hash(i) - 0.5) * 2.6, v = 600 + hash(i + 9) * 700; const px = x + Math.cos(a) * v * lt, py = y + Math.sin(a) * v * lt + 900 * lt * lt;
    ctx.save(); ctx.globalAlpha = 1 - prog(lt, 1.0, 1.6); ctx.translate(px, py); ctx.rotate(lt * (6 + hash(i + 3) * 8)); ctx.beginPath(); ctx.moveTo(-34, -20); ctx.lineTo(30, -26); ctx.lineTo(22, 18); ctx.lineTo(-26, 26); ctx.closePath(); fillLine(i % 3 ? '#3FA65A' : '#E8233A', 4); ctx.restore(); } }
// nota musical
function noteIcon(x, y, s, col = '#FFD23F') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = LINE; ctx.lineWidth = 6;
  ell(-18, 30, 20, 15, -0.4); fillLine(col, 5); ell(30, 20, 20, 15, -0.4); fillLine(col, 5);
  ctx.beginPath(); ctx.moveTo(0, 26); ctx.lineTo(0, -40); ctx.lineTo(48, -50); ctx.lineTo(48, 16); ctx.stroke(); ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, -36); ctx.lineTo(48, -46); ctx.stroke(); ctx.restore(); }
function notes(x, y, t, a = 1) { if (a <= 0) return; for (let i = 0; i < 4; i++) { const p = (t * 0.7 + i / 4) % 1; ctx.save(); ctx.globalAlpha = a * Math.sin(p * Math.PI); noteIcon(x + (i % 2 ? 1 : -1) * (60 + p * 170) + Math.sin(t * 3 + i) * 20, y - p * 330, 0.9 + p * 0.5, XCOLS[i % 5]); ctx.restore(); } }
// risas
function jaja(x, y, t, t0, rot = 0) { if (t < t0) return; const p = (t - t0) % 1.2; boom('JAJA', x, y - p * 40, 54, '#FFFFFF', '#FFD23F', t0 + p, t0, rot, 1.3); }
// diadema de cuernos con luces sobre la cabeza de o
function antlerHat(o, t, on = 1) { const [x, y, R] = headPos(o); ctx.save(); ctx.translate(x, y); ctx.rotate(o.lean || 0); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -R * 0.05, R * 1.0, Math.PI * 1.12, Math.PI * 1.88); ctx.strokeStyle = LINE; ctx.lineWidth = 26; ctx.stroke(); ctx.strokeStyle = '#2E8B4A'; ctx.lineWidth = 15; ctx.stroke();
  for (const sx of [-1, 1]) { const bx = sx * R * 0.55, by = -R * 0.88;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + sx * R * 0.2, by - R * 0.7, bx + sx * R * 0.65, by - R * 1.05); ctx.moveTo(bx + sx * R * 0.12, by - R * 0.42); ctx.lineTo(bx - sx * R * 0.18, by - R * 0.85); ctx.moveTo(bx + sx * R * 0.38, by - R * 0.82); ctx.lineTo(bx + sx * R * 0.78, by - R * 0.62);
    ctx.strokeStyle = LINE; ctx.lineWidth = 34; ctx.stroke(); ctx.strokeStyle = '#B5824E'; ctx.lineWidth = 20; ctx.stroke();
    let i = 0; for (const [px, py] of [[bx + sx * R * 0.65, by - R * 1.05], [bx - sx * R * 0.18, by - R * 0.85], [bx + sx * R * 0.78, by - R * 0.62]]) { xBulb(px, py, 20, XCOLS[(i + (sx > 0 ? 2 : 0)) % 5], on * (Math.floor(t * 4 + i + sx) % 2 ? 1 : 0.2)); i++; }
    ell(sx * R * 0.98, -R * 0.38, R * 0.2, R * 0.11, sx * 0.6); fillLine('#8A5A3A', 5); }
  ctx.restore(); }
