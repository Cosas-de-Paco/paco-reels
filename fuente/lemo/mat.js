// Materiales para el 80s Cel de Paco (prueba 28 dic 2026): relieve con normal maps, ruido procedural, translucidez de piel (SSS).
// Uso: dibuja un personaje o un objeto en una capa transparente (canvas W×H) y pásala por mat.layer(capa, opciones);
// devuelve un canvas que se pinta encima de la escena con g.drawImage(). El fondo pintado pasa por mat.plate().
// Todo es función del fotograma (sin estado), así que los workers pueden renderizar fotogramas sueltos.
import { W, H } from './cel.js';

const VS = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv = p*.5+.5; gl_Position = vec4(p,0,1); }`;

// ruido de valor + fbm (procedural noise)
const NOISE = `
float hh(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
  return mix(mix(hh(i), hh(i+vec2(1,0)), u.x), mix(hh(i+vec2(0,1)), hh(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++){ s += a*vn(p); p = p*2.03 + vec2(17.1, 9.7); a *= .5; } return s; }
`;

// 1) capa → (alfa, tinta) a media resolución
const AL = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D col; uniform vec2 px;
vec2 tap(vec2 q){ vec4 c = texture(col, q); float a = c.a; vec3 rgb = a > .001 ? c.rgb/a : vec3(0); float l = dot(rgb, vec3(.3,.55,.15));
  return vec2(a, a*(1.-smoothstep(.10,.30,l))); }
void main(){ vec2 s = tap(uv)*.4 + (tap(uv+px*vec2(1,1))+tap(uv+px*vec2(-1,1))+tap(uv+px*vec2(1,-1))+tap(uv+px*vec2(-1,-1)))*.15; o = vec4(s,0,1); }`;
const DOWN = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D src; uniform vec2 px;
void main(){ o = texture(src,uv)*.25 + (texture(src,uv+px*vec2(1,1)) + texture(src,uv+px*vec2(-1,1)) + texture(src,uv+px*vec2(1,-1)) + texture(src,uv+px*vec2(-1,-1)))*.1875; }`;
const BLUR = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D src; uniform vec2 dir;
void main(){ float w[5] = float[](.2270270270, .1945945946, .1216216216, .0540540541, .0162162162);
  vec4 c = texture(src,uv)*w[0]; for(int i=1;i<5;i++){ c += (texture(src,uv+dir*float(i)*1.5) + texture(src,uv-dir*float(i)*1.5))*w[i]; } o = c; }`;

// 2) altura (almohada a partir del alfa desenfocado a varias escalas, surcos en las líneas de tinta, microrrelieve de ruido) + grosor
const HEIGHT = NOISE + `
uniform sampler2D col, b1, b2, b3, b4, b5; uniform vec2 res, origin; uniform float scale, micro, pillow, groove;
uniform vec3 skin0, skin1, skin2, hair0, hair1;
in vec2 uv; out vec4 o;
float near(vec3 c, vec3 k, float r){ return 1. - smoothstep(r*.5, r, distance(c, k)); }
void main(){
  vec4 c = texture(col, uv); float a = c.a; vec3 rgb = a > .001 ? c.rgb/a : vec3(0);
  vec4 B1 = texture(b1,uv), B2 = texture(b2,uv), B3 = texture(b3,uv), B4 = texture(b4,uv), B5 = texture(b5,uv);
  float h = 0.;
  h -= groove*(.30*B1.g + .18*B2.g);                     // surcos en la tinta: separan nariz, orejas, pliegues
  vec2 P = vec2(uv.x*res.x, (1.-uv.y)*res.y);   // píxel de lienzo
  vec2 q = (P - origin) / scale;                // coordenadas del objeto: el ruido va pegado al personaje
  float sk = max(max(near(rgb, skin0, .16), near(rgb, skin1, .16)), near(rgb, skin2, .16));
  float hr = max(near(rgb, hair0, .2), near(rgb, hair1, .2));
  float lm = dot(rgb, vec3(.3,.55,.15));
  float fab = (1.-sk)*(1.-hr)*(1.-smoothstep(.72,.9,lm));   // blancos (ojos, dientes, cordones) sin textura
  float poro = fbm(q*.045) - .5;                              // piel: abultamientos suaves (mofletes, frente)
  float weave = (fbm(q*vec2(.012,.03))-.5)*1.2 + (fbm(q*.09)-.5)*.15;   // arrugas grandes de la tela + felpa
  float strand = fbm(q*vec2(.05,.02)) - .5;                   // mechones
  h += micro * a * (sk*poro*.18 + fab*weave*.35 + hr*strand*.12);
  float thick = B3.r*.35 + B4.r*.4 + B5.r*.25;
  o = vec4(h, thick, sk, hr);
}`;

// 3) luz: normal desde la altura, rampa cel suave, brillo especular, translucidez de piel (wrap + transmisión a contraluz), ruido de color
const SHADE = NOISE + `
uniform sampler2D col, hgt, b2, b3, b4, b5; uniform vec2 res, origin; uniform float scale, relief, macro, mstep, strength, spec, shine, sss, tint, glowOnly;
uniform vec3 lpos, lcol, amb, back, sssCol; uniform vec2 backDir;
in vec2 uv; out vec4 o;
void main(){
  vec4 c = texture(col, uv); float a = c.a;
  if (a < .003) { o = vec4(0); return; }
  vec3 rgb = c.rgb / a;
  vec2 e = 1./res;
  vec4 M = texture(hgt, uv);
  float hl = texture(hgt, uv-vec2(e.x,0)).r, hr = texture(hgt, uv+vec2(e.x,0)).r;
  float hd = texture(hgt, uv-vec2(0,e.y)).r, hu = texture(hgt, uv+vec2(0,e.y)).r;
  float hl2 = texture(hgt, uv-vec2(e.x*4.,0)).r, hr2 = texture(hgt, uv+vec2(e.x*4.,0)).r;
  float hd2 = texture(hgt, uv-vec2(0,e.y*4.)).r, hu2 = texture(hgt, uv+vec2(0,e.y*4.)).r;
  vec2 gr = vec2(hr-hl, hu-hd)*.5 + vec2(hr2-hl2, hu2-hd2)*.125;
  // volumen grande: almohada desde el alfa desenfocado a varias escalas (normal de baja frecuencia)
  vec2 ms = e*mstep;
  #define HM(q) (texture(b2,q).r*.12 + texture(b3,q).r*.22 + texture(b4,q).r*.32 + texture(b5,q).r*.34)
  vec2 gm = vec2(HM(uv+vec2(ms.x,0)) - HM(uv-vec2(ms.x,0)), HM(uv+vec2(0,ms.y)) - HM(uv-vec2(0,ms.y))) / (2.*mstep);
  gr = gr*relief + gm*macro;
  vec3 N = normalize(vec3(-gr.x, gr.y, 1.));   // y de la textura va hacia arriba; en lienzo hacia abajo (de ahí el signo)
  vec2 P = vec2(uv.x*res.x, (1.-uv.y)*res.y);
  vec3 Lv = vec3(lpos.xy - P, lpos.z); float dist = length(Lv); vec3 L = Lv/dist;
  float att = 1. / (1. + pow(dist/ (lpos.z*2.5 + 500.), 2.));
  float ndl = dot(N, L);
  float sk = M.b, thick = M.g;
  // rampa cel: un corte suave (no gradiente de 3D), y la piel envuelve la luz (wrap) con el terminador rojizo
  float wrap = sk * sss * .45;
  float d = (ndl + wrap) / (1. + wrap);
  float ramp = smoothstep(.02, .22, d)*.75 + clamp(d, 0., 1.)*.25;
  vec3 term = sk * sss * sssCol * exp(-pow((ndl - .05)/.16, 2.)) * .45;
  vec3 light = amb + lcol * att * ramp * (1.15 - amb) + lcol * att * term;
  // especular (Blinn): seco en ropa, más en pelo y nariz
  vec3 Hv = normalize(L + vec3(0,0,1));
  float sp = pow(max(dot(N, Hv), 0.), shine) * att * spec * (.35 - .2*M.a - .2*sk);
  // contraluz: transmisión por las partes finas (orejas, dedos, borde de la cara) + borde iluminado
  float thin = 1. - smoothstep(.25, .85, thick);
  float facing = clamp(dot(N.xy, normalize(backDir))*2.2, 0., 1.);
  vec3 trans = back * sk * sss * (thin*(.4 + .9*facing) + facing*.25) * sssCol;
  vec3 rim = back * (1.-sk*.4) * facing * .35;
  // ruido procedural de color: manchas suaves en la piel, fibras en la ropa
  vec2 q = (P - origin) / scale;
  float n = fbm(q*.03) - .5, nf = fbm(q*vec2(.12,.02)) - .5;
  float wh = 1.-smoothstep(.72,.9,dot(rgb, vec3(.3,.55,.15)));
  vec3 alb = rgb * (1. + tint*(sk*n*.16 + (1.-sk)*wh*(n*.08 + nf*.05)));
  alb = mix(alb, alb*vec3(1.04,.97,.97), sk*tint*max(n,0.)*.6);
  light = light / (1. + max(light - 1., 0.)*.8);
  light = mix(light, vec3(dot(light, vec3(.333))), sk*.55 + M.a*.3);   // la piel y el pelo conservan su color (la luz cálida no los vuelve amarillos)
  vec3 lit = alb * mix(vec3(1), light, strength) + sp*lcol + (trans + rim)*mix(vec3(1), rgb, .35);
  if (glowOnly > .5) { o = vec4((trans*.8 + sp*lcol*.6) * a, a); return; }
  o = vec4(clamp(lit, 0., 1.) * a, a);
}`;

// 4) fondo pintado: relieve suave de yeso/tela desde la luminancia + grano + luz móvil
const PLATE = NOISE + `
uniform sampler2D col; uniform vec2 res; uniform float relief, strength, grain, seed; uniform vec3 lpos, lcol, amb;
in vec2 uv; out vec4 o;
float lum(vec2 q){ vec3 c = texture(col,q).rgb; return dot(c, vec3(.3,.55,.15)); }
float hgt(vec2 P){ return lum(P/res*vec2(1,-1)+vec2(0,1))*.6 + (fbm(P*.035 + seed)-.5)*.5 + (fbm(P*.18 + seed)-.5)*.18; }
void main(){
  vec2 P = vec2(uv.x*res.x, (1.-uv.y)*res.y);
  vec3 c = texture(col, uv).rgb;
  float k = 2.;
  float gx = hgt(P+vec2(k,0)) - hgt(P-vec2(k,0)), gy = hgt(P+vec2(0,k)) - hgt(P-vec2(0,k));
  vec3 N = normalize(vec3(-gx*relief, -gy*relief, 1.));
  vec3 L = normalize(vec3(lpos.xy - P, lpos.z));
  float att = 1. / (1. + pow(length(lpos.xy-P)/1400., 2.));
  float ndl = dot(N, L);
  float pool = att;
  vec3 light = amb + lcol * (pool*.8 + (ndl - L.z)*.9*pool);
  float gr = (fbm(P*.5+seed)-.5) * grain + (fbm(P*.012+seed*3.)-.5)*grain*1.6;   // grano de papel + manchas de aerógrafo
  c = c * mix(vec3(1), light, strength) * (1. + gr);
  o = vec4(clamp(c,0.,1.), 1);
}`;

export function makeMat() {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const gl = cv.getContext('webgl2', { preserveDrawingBuffer: true, premultipliedAlpha: true, alpha: true, antialias: false });
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  const prog = fs => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs.startsWith('#version') ? fs : '#version 300 es\nprecision highp float;\n' + fs)); gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p; };
  const P = { al: prog(AL), down: prog(DOWN), blur: prog(BLUR), hgt: prog(HEIGHT), shade: prog(SHADE), plate: prog(PLATE) };
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const ext = gl.getExtension('EXT_color_buffer_float');
  const tex = (w, h, f) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    if (f && ext) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  const fbo = (w, h, f) => { const t = tex(w, h, f), fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f: fb, w, h }; };
  const tCol = tex(W, H);
  const L = [2, 4, 8, 16, 32].map(d => ({ a: fbo(Math.ceil(W / d), Math.ceil(H / d)), b: fbo(Math.ceil(W / d), Math.ceil(H / d)) }));
  const HG = fbo(W, H, true);
  const U = (p, n) => gl.getUniformLocation(p, n);
  const draw = (target) => { if (target) { gl.bindFramebuffer(gl.FRAMEBUFFER, target.f); gl.viewport(0, 0, target.w, target.h); } else { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); } gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  const bindT = (unit, t) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); };
  const upload = (t, c) => { gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, c); };
  const hex3 = c => { const n = parseInt(c.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  const v3 = x => typeof x === 'string' ? hex3(x) : x;
  const out = document.createElement('canvas'); out.width = W; out.height = H; const og = out.getContext('2d');
  const pout = document.createElement('canvas'); pout.width = W; pout.height = H; const pg = pout.getContext('2d');

  // o: light {x,y,z,col}, amb, back (colour of the light behind), backDir [dx,dy] (where the back light comes from, screen),
  //    origin [x,y], scale, relief, strength, spec, shine, sss, tint, micro, pillow, skin [hex×3], hair [hex×2]
  function prep(layer, o) {
    upload(tCol, layer);
    gl.useProgram(P.al); bindT(0, tCol); gl.uniform1i(U(P.al, 'col'), 0); gl.uniform2f(U(P.al, 'px'), 1 / W, 1 / H); draw(L[0].a);
    for (let i = 0; i < L.length; i++) {
      const lv = L[i];
      if (i > 0) { gl.useProgram(P.down); bindT(0, L[i - 1].a.t); gl.uniform1i(U(P.down, 'src'), 0); gl.uniform2f(U(P.down, 'px'), 1 / L[i - 1].a.w, 1 / L[i - 1].a.h); draw(lv.a); }
      gl.useProgram(P.blur); gl.uniform1i(U(P.blur, 'src'), 0);
      bindT(0, lv.a.t); gl.uniform2f(U(P.blur, 'dir'), 1 / lv.a.w, 0); draw(lv.b);
      bindT(0, lv.b.t); gl.uniform2f(U(P.blur, 'dir'), 0, 1 / lv.a.h); draw(lv.a);
    }
    const p = P.hgt; gl.useProgram(p);
    bindT(0, tCol); L.forEach((lv, i) => bindT(i + 1, lv.a.t));
    ['col', 'b1', 'b2', 'b3', 'b4', 'b5'].forEach((n, i) => gl.uniform1i(U(p, n), i));
    gl.uniform2f(U(p, 'res'), W, H); gl.uniform2fv(U(p, 'origin'), o.origin || [W / 2, H / 2]); gl.uniform1f(U(p, 'scale'), o.scale || 1);
    gl.uniform1f(U(p, 'micro'), o.micro ?? 1); gl.uniform1f(U(p, 'groove'), o.groove ?? 1); gl.uniform1f(U(p, 'pillow'), o.pillow ?? 1);
    const sk = o.skin || ['#f7caa6', '#c88a8c', '#f2a084'], hr = o.hair || ['#7c4a2a', '#4a281c'];
    gl.uniform3fv(U(p, 'skin0'), v3(sk[0])); gl.uniform3fv(U(p, 'skin1'), v3(sk[1])); gl.uniform3fv(U(p, 'skin2'), v3(sk[2]));
    gl.uniform3fv(U(p, 'hair0'), v3(hr[0])); gl.uniform3fv(U(p, 'hair1'), v3(hr[1]));
    draw(HG);
  }
  function shade(o, glowOnly) {
    const p = P.shade; gl.useProgram(p);
    bindT(0, tCol); bindT(1, HG.t); gl.uniform1i(U(p, 'col'), 0); gl.uniform1i(U(p, 'hgt'), 1);
    [1, 2, 3, 4].forEach(i => { bindT(i + 1, L[i].a.t); gl.uniform1i(U(p, 'b' + (i + 1)), i + 1); });
    gl.uniform2f(U(p, 'res'), W, H); gl.uniform2fv(U(p, 'origin'), o.origin || [W / 2, H / 2]); gl.uniform1f(U(p, 'scale'), o.scale || 1);
    const lt = o.light || { x: 200, y: 300, z: 500, col: '#fff0d8' };
    gl.uniform3f(U(p, 'lpos'), lt.x, lt.y, lt.z); gl.uniform3fv(U(p, 'lcol'), v3(lt.col).map(v => v * (lt.k ?? 1)));
    gl.uniform3fv(U(p, 'amb'), v3(o.amb || [.42, .38, .52])); gl.uniform3fv(U(p, 'back'), v3(o.back || [0, 0, 0]).map(v => v * (o.backK ?? 1)));
    gl.uniform2fv(U(p, 'backDir'), o.backDir || [0, -1]); gl.uniform3fv(U(p, 'sssCol'), v3(o.sssCol || '#ff5a3a'));
    for (const [k, d] of [['macro', 140], ['mstep', 10], ['relief', 9], ['strength', .85], ['spec', .5], ['shine', 28], ['sss', 1], ['tint', 1]]) gl.uniform1f(U(p, k), o[k] ?? d);
    gl.uniform1f(U(p, 'glowOnly'), glowOnly ? 1 : 0);
    gl.clearColor(0, 0, 0, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.clear(gl.COLOR_BUFFER_BIT);
    draw(null);
    og.clearRect(0, 0, W, H); og.drawImage(cv, 0, 0); return out;
  }
  // capa iluminada → la pinta en g; si se da e, añade al canvas emisivo la luz que atraviesa la piel
  function layer(g, e, lc, o = {}) {
    prep(lc, o);
    if (e && (o.back || o.spec)) { e.save(); e.globalCompositeOperation = 'lighter'; e.drawImage(shade(o, true), 0, 0); e.restore(); }
    g.drawImage(shade(o, false), 0, 0);
  }
  // fondo pintado: devuelve un canvas nuevo con el relieve y el grano (llamar por fotograma si la luz se mueve)
  function plate(src, o = {}) {
    upload(tCol, src);
    const p = P.plate; gl.useProgram(p); bindT(0, tCol); gl.uniform1i(U(p, 'col'), 0);
    gl.uniform2f(U(p, 'res'), W, H);
    const lt = o.light || { x: 200, y: 300, z: 500, col: '#fff0d8' };
    gl.uniform3f(U(p, 'lpos'), lt.x, lt.y, lt.z); gl.uniform3fv(U(p, 'lcol'), v3(lt.col).map(v => v * (lt.k ?? 1)));
    gl.uniform3fv(U(p, 'amb'), v3(o.amb || [.6, .56, .7]));
    for (const [k, d] of [['relief', 6], ['strength', .7], ['grain', .12], ['seed', 3]]) gl.uniform1f(U(p, k), o[k] ?? d);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); draw(null);
    pg.clearRect(0, 0, W, H); pg.drawImage(cv, 0, 0); return pout;
  }
  return { layer, plate, gl };
}
