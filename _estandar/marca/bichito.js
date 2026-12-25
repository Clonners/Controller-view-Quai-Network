/* bichito.js: GENERADO por fuente/armar.mjs, no se edita a mano. El bichito A: con piel si el aparato puede y, si no, el mismo dibujo en plano. */
const BichitoA=(()=>{'use strict';
const M={"paso":10,"caja":{"ancho":80,"alto":48,"esquina":{"arriba":5.2,"abajo":7},"lomo":0.9,"lados":0.7,"panza":0.5},"ojos":{"x":10,"y":24,"radio":5},"boca":{"y":33},"antena":{"alto":11.6,"base":2.1,"punta":1.7},"hilos":{"x":[-30,-10,10,30],"nivel":24,"parado":[2,3,1,3]},"nudo":{"radio":5.2},"trazo":{"grande":{"desde":72,"linea":1.3,"pata":1.7,"gota":5.2,"ojo":1},"medio":{"desde":30,"linea":1.9,"pata":2.1,"gota":5.4,"ojo":1.06},"chico":{"desde":18,"linea":3,"pata":2.6,"gota":6,"ojo":1.2}},"colores":{"claro":{"papel":"#ffffff","tinta":"#101614","nudo":"#b9801c","hueco":"#5d5f66","piel":"#efd3c9","borde":"#b97a69","luz":"#ffe9a6","gota":"#efb93c","brillo":"#fbe08c","ojo":"#17100e"},"oscuro":{"papel":"#0d1311","tinta":"#eef3f0","nudo":"#e6b655","hueco":"#a5a39c","piel":"#e0bfb4","borde":"#a56f60","luz":"#ffe59c","gota":"#f0c052","brillo":"#fde79b","ojo":"#17100e"}},"cara":{"luz":{"y":29,"ancho":31,"alto":16,"centro":0.3,"resto":0.72,"borde":9,"adentro":0.55,"plano":{"ancho":44,"alto":30,"fuerza":0.75}},"contento":{"ojos":"arco","x":11.5,"y":22.5,"ancho":4.3,"alto":3.6,"grueso":2,"estira":0.05,"enciende":0.3},"sonrisa":{"boca":"linea","y":29.5,"ancho":5.4,"hondo":3.4,"grueso":1.8,"baja":3.2},"mejillas":{"x":19.5,"y":29,"ancho":4.6,"alto":3,"contento":0.7,"reposo":0,"color":"#e58f7c"},"reposo":{"hay":0,"y":31,"ancho":2.4,"hondo":1,"grueso":1.5}}};
const n = (v) => { const r = Math.round(v * 100) / 100; return Object.is(r, -0) ? '0' : String(r); };
const par = (p) => `${n(p[0])} ${n(p[1])}`;
function tramos(f, ts) {
  const e = 1e-4, a = ts[0], z = ts[ts.length - 1];
  const tan = (t) => { const p = f(Math.max(a, t - e)), q = f(Math.min(z, t + e)); return [q[0] - p[0], q[1] - p[1]]; };
  let s = '';
  for (let i = 1; i < ts.length; i++) {
    const p = f(ts[i - 1]), q = f(ts[i]), u = tan(ts[i - 1] + e), v = tan(ts[i] - e), den = u[0] * v[1] - u[1] * v[0];
    let c = null;
    if (Math.abs(den) > 1e-13 * 1) {
      const k = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / den;
      c = [p[0] + u[0] * k, p[1] + u[1] * k];
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (k <= 0 || Math.hypot(c[0] - p[0], c[1] - p[1]) > 2 * l) c = null;
    }
    s += c ? `Q${par(c)} ${par(q)}` : `L${par(q)}`;
  }
  return s;
}
const rango = (a, b, k) => Array.from({ length: k + 1 }, (_, i) => a + ((b - a) * i) / k);
function circulo(x, y, r, alReves = false) {
  const s = alReves ? -1 : 1, f = (t) => [x + r * Math.cos(t * s), y + r * Math.sin(t * s)];
  return `M${par(f(0))}${tramos(f, rango(0, 2 * Math.PI, 8))}Z`;
}
const anillo = (x, y, r, g) => circulo(x, y, r) + circulo(x, y, r - g, true);
function linea(f, g, k = 4) {
  const e = 1e-4, h = g / 2;
  const nor = (t) => { const p = f(Math.max(0, t - e)), q = f(Math.min(1, t + e)), l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]; };
  const lado = (s) => (t) => { const p = f(t), m = nor(t); return [p[0] + m[0] * h * s, p[1] + m[1] * h * s]; };
  const punta = (t, s) => { const c = f(t), m = nor(t), a = Math.atan2(m[1] * s, m[0] * s); return tramos((u) => [c[0] + h * Math.cos(a - u), c[1] + h * Math.sin(a - u)], rango(0, Math.PI, 4)); };
  const der = lado(-1), izq = lado(1), vuelve = (t) => izq(1 - t);
  const ida = tramos(der, rango(0, 1, k)), reg = tramos(vuelve, rango(0, 1, k));
  const p1 = f(1), m1 = nor(1), a1 = Math.atan2(-m1[1], -m1[0]), p0 = f(0), m0 = nor(0), a0 = Math.atan2(m0[1], m0[0]);
  const giro = (c, a) => tramos((u) => [c[0] + h * Math.cos(a + u), c[1] + h * Math.sin(a + u)], rango(0, Math.PI, 4));
  return `M${par(der(0))}${ida}${giro(p1, a1)}${reg}${giro(p0, a0)}Z`;
}
const recta = (x1, y1, x2, y2, g) => linea((t) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t], g, 1);
const quebrada = (ps, g) => ps.slice(1).map((p, i) => recta(ps[i][0], ps[i][1], p[0], p[1], g)).join('');
const curva = (x, y, medio, flecha, g) => linea((t) => { const u = 2 * t - 1; return [x + medio * u, y + flecha * (1 - u * u)]; }, g, 4);
function caja(c, d = 0, alReves = false) {
  const f = contorno(c, d), g = alReves ? (t) => f(f.total - t) : f, ts = alReves ? f.cortes.map((t) => f.total - t).reverse() : f.cortes;
  return `M${par(g(ts[0]))}${tramos(g, ts)}Z`;
}
function contorno(c, d = 0) {
  const { a, b, ra, rb } = c;
  const L = [];
  const rect = (x1, y1, x2, y2) => L.push([Math.hypot(x2 - x1, y2 - y1), (u) => [x1 + (x2 - x1) * u, y1 + (y2 - y1) * u], 2]);
  const esq = (x, y, r, a0) => L.push([(r * Math.PI) / 2, (u) => [x + r * Math.cos(a0 + (u * Math.PI) / 2), y + r * Math.sin(a0 + (u * Math.PI) / 2)], 2]);
  rect(0, -b, a - ra, -b); esq(a - ra, -b + ra, ra, -Math.PI / 2);
  rect(a, -b + ra, a, b - rb); esq(a - rb, b - rb, rb, 0);
  rect(a - rb, b, -a + rb, b); esq(-a + rb, b - rb, rb, Math.PI / 2);
  rect(-a, b - rb, -a, -b + ra); esq(-a + ra, -b + ra, ra, Math.PI);
  rect(-a + ra, -b, 0, -b);
  const cortes = [0]; let s = 0; const ini = [];
  for (const [l, , k] of L) { ini.push(s); for (let i = 1; i <= k; i++) cortes.push(s + (l * i) / k); s += l; }
  const base = (t) => {
    t = Math.min(s, Math.max(0, t)); let i = L.length - 1; while (i > 0 && t < ini[i]) i--;
    const [x, y] = L[i][1](Math.min(1, (t - ini[i]) / L[i][0])), kx = 1 - (x / a) ** 2, ky = 1 - (y / b) ** 2;
    return [c.x + x + Math.sign(x) * c.lados * ky * Math.min(1, Math.abs(x) / a), c.y + y + (y < 0 ? -c.lomo : c.panza) * kx * Math.min(1, Math.abs(y) / b)];
  };
  const f = (t) => {
    if (!d) return base(t);
    const e = 1e-3, vu = (q) => (q < 0 ? q + s : q > s ? q - s : q), p = base(vu(t - e)), q = base(vu(t + e)), l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, m = base(t);
    return [m[0] - ((q[1] - p[1]) / l) * d, m[1] + ((q[0] - p[0]) / l) * d];
  };
  f.total = s; f.cortes = cortes; return f;
}
const C=M.caja,A=C.ancho/2,B=C.alto/2;
const ESTADOS = {
  tranquilo:  { ojos: 'abiertos' },
  contento:   { ojos: 'contentos', boca: 'sonrie' },
  dormido:    { ojos: 'cerrados', marca: 'z' },
  corto:      { ojos: 'cerrados' },
  atento:     { ojos: 'atentos' },
  preocupado: { ojos: 'grandes', marca: '!' },
  guino:      { ojos: 'abiertos', der: 'cerrados', boca: 'sonrie' },
  mimo:       { ojos: 'mimo', boca: 'sonrie', marca: '~' },
  cosquillas: { ojos: 'risa', boca: 'sonrie', largos: [1, 2, 1, 2] },
  carcajada:  { ojos: 'risa3', boca: 'O', largos: [2, 1, 2, 1] },
  susto:      { ojos: 'grandes', boca: 'o', marca: '!', largos: [1, 1, 1, 1] },
  despierta:  { ojos: 'cerrados', boca: 'O', largos: [3, 3, 3, 3] },
  estira:     { ojos: 'cerrados', boca: 'o', largos: [3, 3, 3, 3] },
  saludo:     { ojos: 'contentos', boca: 'sonrie', largos: [2, 2, 2, 1] },
  tiron:      { ojos: 'grandes', boca: 'o', largos: [1, 2, 1, 1] },
  alegre:     { ojos: 'contentos', boca: 'sonrie', largos: [1, 1, 1, 1] },
  camina:     { ojos: 'abiertos', largos: [2, 1, 2, 1], mira: 1 },
  habla:      { ojos: 'abiertos', boca: 'o' },
};
function ojo(tipo, x, y, g, k, lado) {
  const r = M.ojos.radio * k, t = g * 1.12, p = { tinta: '', papel: '' };
  if (tipo === 'abiertos') p.tinta = circulo(x, y, r);
  else if (tipo === 'grandes') p.tinta = anillo(x, y, r * 1.42, g) + circulo(x, y, r * .62);
  else if (tipo === 'atentos') { p.tinta = circulo(x, y, r * 1.16); p.papel = circulo(x - r * .36, y - r * .42, r * .42); }
  else if (tipo === 'cerrados') p.tinta = curva(x, y + .3, r * 1.05, 1.5, t);
  else if (tipo === 'mimo') p.tinta = curva(x, y - r * .5, r * .98, r * 1.05, t);
  else if (tipo === 'contentos') { const c = M.cara.contento, X = x + lado * (c.x - M.ojos.x), Y = y - M.ojos.y + c.y; if (c.ojos === 'arco') p.tinta = curva(X, Y, c.ancho * (.6 + .4 * k), -c.alto * (.6 + .4 * k), Math.max(c.grueso, g * .9)); else p.tinta = ojoReido(X, Y, c.radio * k, c); }
  else if (tipo === 'risa' || tipo === 'risa3') {
    const s = lado * r * .8, u = tipo === 'risa3' ? -3 : 0;
    p.tinta = quebrada([[x + s, y - r * .8 + u], [x - s, y + u], [x + s, y + r * .8 + u]], t);
    if (tipo === 'risa3') p.tinta += recta(x - r * .75, y + r * .95, x + r * .75, y + r * .95, t);
  }
  return p;
}
function ojoReido(x, y, r, c) {
  const d = c.mejilla + c.corte, u = Math.min(1, (d * d + 1 - c.mejilla ** 2) / (2 * d)), X = Math.sqrt(1 - u * u), a0 = Math.atan2(u, X), P = (a, b) => `${n(x + a * r)} ${n(y + b * r)}`, N = 10; let s = `M${P(X, u)}`; // por arriba, de derecha a izquierda, en rectas cortas
  for (let i = 1; i <= 4 * N; i++) { const t = a0 - (i / (4 * N)) * (Math.PI + 2 * a0); s += `L${P(Math.cos(t), Math.sin(t))}`; }
  const sube = 2 * (d - c.mejilla) - u; return s + `Q${P(0, sube)} ${P(X, u)}Z`;
}
function boca(tipo, y, g) {
  if (tipo === 'sonrie') { const s = M.cara.sonrisa, Y = s.y - M.boca.y + y; if (s.boca === 'linea') return curva(0, Y, s.ancho, s.hondo, Math.max(s.grueso, g * .9)); const a = s.ancho, h = s.hondo, q = (x, v) => `${n(x)} ${n(Y + v)}`; return `M${q(-a, 0)}Q${q(0, h * .42)} ${q(a, 0)}Q${q(a * .92, h * .98)} ${q(0, h)}Q${q(-a * .92, h * .98)} ${q(-a, 0)}Z` + curva(0, Y, a, h * .21, Math.max(s.grueso * .8, g * .6)); }
  if (tipo === 'reposo') { const s = M.cara.reposo; return curva(0, s.y - M.boca.y + y, s.ancho, s.hondo, Math.max(s.grueso, g * .8)); }
  if (tipo === 'o') return anillo(0, y + 1.4, 3.3, g * .9);
  if (tipo === 'O') return anillo(0, y + 2, 4.6, g * .9);
  return '';
}
function marca(tipo, x, y, g) {
  const t = g * 1.15;
  if (tipo === 'z') return quebrada([[x - 4, y - 5], [x + 4, y - 5], [x - 4, y + 5], [x + 4, y + 5]], t);
  if (tipo === '!') return recta(x, y - 7.5, x, y + 1.5, t * 1.1) + circulo(x, y + 7, t * .72);
  if (tipo === '~') return linea((u) => [x - 7 + 14 * u, y - 3 * Math.sin(u * 2 * Math.PI)], t, 8);
  return '';
}
const cuerpo = (cx, cy) => ({ x: cx, y: cy, a: A, b: B, ra: C.esquina.arriba, rb: C.esquina.abajo, lomo: C.lomo, lados: C.lados, panza: C.panza });
function pata(x, suelo, yc, w, r, m, sin, hueco = 0) {
  const W = Math.max(.5, w + m), R = r + m, q = (v) => Math.round(v * 100) / 100, P = (a, b) => q(x + a) + ' ' + q(b), rz = w + 3.8, y0 = suelo(x), y1 = y0 + Math.min(7, Math.max(1.5, (yc - y0) * .3)), S = (u) => { const p = (suelo(x + u + .01) - suelo(x + u - .01)) / .02; return suelo(x + u) + m * Math.hypot(1, p); };
  const cierra = (s) => { const u = s * rz, p = (suelo(x + u + .01) - suelo(x + u - .01)) / .02; return P(s * W, Math.min(y1 - .3, S(u) - p * s * (rz - W))); }; // la tangente del borde, hasta el costado de la pata
  if (sin) return `M${P(-rz, S(-rz) - 3.5)}L${P(rz, S(rz) - 3.5)}L${P(rz, S(rz))}Q${cierra(1)} ${P(W, y1)}L${P(0, y1 + W)}L${P(-W, y1)}Q${cierra(-1)} ${P(-rz, S(-rz))}Z`;
  if (yc - y0 < r * 1.35) { const n = r * .55 + m, fin = hueco ? yc - hueco : yc; return `M${P(-n, S(-n) - 2)}L${P(n, S(n) - 2)}L${P(n, fin)}L${P(-n, fin)}Z` + circulo(x, yc, R); } // sentado: la gota va pegada al cuerpo, con un cuello corto
  const f = .62, ps = [R * Math.cos(f), yc - R * Math.sin(f)], t = Math.max(0, (ps[0] - W) / Math.sin(f)), yk = Math.max(y1, ps[1] - t * Math.cos(f)), ys = Math.max(y1, yk - 5);
  let arco = '', n = 8, de = -f, a = Math.PI + 2 * f, h = a / n;                    // por abajo, de la derecha a la izquierda
  for (let i = 0; i < n; i++) { const u = de + h * (i + .5), v = de + h * (i + 1), k = R / Math.cos(h / 2); arco += `Q${P(k * Math.cos(u), yc + k * Math.sin(u))} ${P(R * Math.cos(v), yc + R * Math.sin(v))}`; }
  return `M${P(-rz, S(-rz) - 3.5)}L${P(rz, S(rz) - 3.5)}L${P(rz, S(rz))}Q${cierra(1)} ${P(W, y1)}L${P(W, ys)}Q${P(W, yk)} ${P(ps[0], ps[1])}${arco}Q${P(-W, yk)} ${P(-W, ys)}L${P(-W, y1)}Q${cierra(-1)} ${P(-rz, S(-rz))}Z`;
}
const gota = (x, y, r, g) => [{ d: circulo(x, y, r - g * 1.15), t: 'gota' }, { d: circulo(x, y, r - g * 1.15), t: 'brillo', luz: { x, y: y - r * .12, rx: r * .72, ry: r * .72, a: 1 } }];
function bichito(estado = 'tranquilo', { nivel = 'grande', nudos = [1, 1, 1, 1], alto = null, margen = null, ancho = null } = {}) {
  const e = typeof estado === 'string' ? ESTADOS[estado] : estado, T = M.trazo[nivel], g = T.linea, r = T.gota, w = T.pata, lado = margen ?? 5, W = ancho ?? C.ancho + 2 * lado + 52, cx = W / 2, arr = M.antena.alto + g / 2 + 2;
  const cy = arr + B, base = cy + B, L = e.largos || [0, 0, 0, 0], Y = L.map((l) => base + Math.max(r * .75, l * M.hilos.nivel)), abajo = alto ?? Math.max(...Y) + r + g + 2, c = cuerpo(cx, cy), an = { ...M.antena, ...T.antena };
  const rb = C.esquina.abajo, piso = (x) => { const u = Math.min(A - .5, Math.abs(x - cx)), q = Math.max(0, u - (A - rb)); return base + C.panza * (1 - (u / A) ** 2) - rb + Math.sqrt(rb * rb - q * q); }; // el borde de abajo del cuerpo
  const todo = (m) => caja(c, -m) + `M${cx - an.base - m - 1.6} ${n(cy - B + .5 - Math.min(0, m))}Q${cx - an.base - m} ${cy - B - C.lomo - 1} ${cx - an.punta - m} ${cy - B - 5}L${cx - an.punta - m} ${cy - B - 6}L${cx + an.punta + m} ${cy - B - 6}L${cx + an.punta + m} ${cy - B - 5}Q${cx + an.base + m} ${cy - B - C.lomo - 1} ${cx + an.base + m + 1.6} ${n(cy - B + .5 - Math.min(0, m))}Z` +
    recta(cx, cy - B - 4, cx, cy - B - an.alto + an.punta, 2 * (an.punta + m)) +
    Y.map((y, i) => { const h = nudos[i] === 0 ? r * .5 - (m < 0 ? m : 0) : 0; return pata(cx + M.hilos.x[i], piso, y, w, r, m, nudos[i] === null, h) + (h ? circulo(cx + M.hilos.x[i], y, h, true) : ''); }).join('');
  const capas = [{ d: todo(g * .35), t: 'borde' }, { d: todo(-g * .65), t: 'piel' }, { d: caja(c, g * .65), t: 'luz', luz: { x: cx, y: arr + M.cara.luz.y, rx: M.cara.luz.plano.ancho, ry: M.cara.luz.plano.alto, a: M.cara.luz.plano.fuerza } }];
  const mj = M.cara.mejillas, fm = e.ojos === 'contentos' ? mj.contento : mj.reposo; // las mejillas
  if (fm > 0 && nivel !== 'chico') for (const s of [-1, 1]) { const X = cx + s * mj.x + (e.mira || 0) * 7, Y = arr + mj.y; capas.push({ d: circulo(X, Y, Math.max(mj.ancho, mj.alto) * 1.5), t: 'mejilla', c: mj.color, luz: { x: X, y: Y, rx: mj.ancho * 1.5, ry: mj.alto * 1.5, a: Math.min(1, fm) } }); }
  Y.forEach((y, i) => { if (nudos[i]) capas.push(...gota(cx + M.hilos.x[i], y, r, g)); });
  const m = (e.mira || 0) * 7, ey = arr + M.ojos.y, tin = [], bri = [], go = Math.max(2, g * 1.15);
  for (const s of [-1, 1]) {
    const x = cx + s * M.ojos.x + m, tipo = s > 0 && e.der ? e.der : e.ojos, R = M.ojos.radio * T.ojo * (tipo === 'grandes' ? 1.24 : tipo === 'atentos' ? 1.13 : 1);
    if (['abiertos', 'grandes', 'atentos'].includes(tipo)) { const u = tipo === 'atentos' ? .5 : .32; tin.push(circulo(x, ey, R)); bri.push(circulo(x - R * .3, ey - R * u, R * (nivel === 'grande' ? .26 : .32))); }
    else { tin.push(ojo(tipo, x, ey, go, T.ojo, s).tinta); const q = M.cara.contento; if (tipo === 'contentos' && q.ojos !== 'arco') { const r = q.radio * T.ojo; bri.push(circulo(cx + s * q.x + m - r * .3, arr + q.y - r * .42, r * .28)); } }
  }
  const baja = e.ojos === 'contentos' ? 0 : M.cara.sonrisa.baja; // con los otros ojos, que están más abajo, la sonrisa baja un poco
  const laBoca = e.boca || (M.cara.reposo.hay && ['abiertos', 'cerrados', 'atentos'].includes(e.ojos) ? 'reposo' : ''); if (laBoca) tin.push(mover(boca(laBoca, arr + M.boca.y, go * .92), cx + m, laBoca === 'sonrie' ? baja : 0));
  capas.push({ d: tin.join(''), t: 'ojo' });
  if (e.boca === 'sonrie' && M.cara.sonrisa.boca !== 'linea' && nivel !== 'chico') { const s = M.cara.sonrisa; capas.push({ d: tin[tin.length - 1], t: 'adentro', c: '#d9732a', luz: { x: cx + m, y: arr + s.y + baja + s.hondo, rx: s.ancho * .8, ry: s.hondo * .75, a: .9 } }); } // adentro de la boca abierta se ve la luz
  if (bri.length) capas.push({ d: bri.join(''), t: 'blanco', c: '#ffffff' });
  if (e.marca) capas.push({ d: marca(e.marca, cx + A + 13, arr + 1, go), t: 'tinta' });
  return { w: W, h: abajo, capas };
}
function mover(d, dx, dy, k = 1) {
  const f = (v, e) => { const r = Math.round((Number(v) * k + e) * 100) / 100; return String(Object.is(r, -0) ? 0 : r); };
  return d.replace(/([MLHVQZ])([^MLHVQZ]*)/g, (_, o, r) => o + (r.match(/-?\d*\.?\d+/g) || []).map((v, i) => f(v, o === 'H' ? dx : o === 'V' ? dy : i % 2 ? dy : dx)).join(' '));
}
let serie = 0;
function svg(dib, colores, { clase = '', id = null } = {}) {
  const f = (v) => Math.round(v * 100) / 100, p = id ?? 'ba' + ++serie; let defs = '', n = 0;
  const cu = dib.capas.map((c) => { const col = c.c || colores[c.t]; if (!c.luz) return `<path fill="${col}" d="${c.d}"/>`; const l = c.luz, k = `${p}-${n++}`;
    defs += `<radialGradient id="${k}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(${f(l.x)} ${f(l.y)}) scale(${f(l.rx)} ${f(l.ry)})">${LUZ.map(([o, a]) => `<stop offset="${o}" stop-color="${col}" stop-opacity="${f(a * l.a)}"/>`).join('')}</radialGradient>`; return `<path fill="url(#${k})" d="${c.d}"/>`; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(dib.w)} ${f(dib.h)}" width="${f(dib.w)}" height="${f(dib.h)}"${clase ? ` class="${clase}"` : ''} aria-hidden="true">${defs ? `<defs>${defs}</defs>` : ''}${cu}</svg>`;
}
const LUZ = [[0, 1], [.35, .8], [.7, .28], [1, 0]];

const U=1.725,NI=M.hilos.nivel*U,XH=M.hilos.x.map(x=>x*U),RN=M.nudo.radio*U,HB=M.caja.alto/2*U;
// la cara, de bichito.json a la piel: medidas del dibujo × U; la altura se cuenta desde el medio del cuerpo, para arriba
const KA=M.cara,g3=v=>(+v).toFixed(3),alt=y=>(M.caja.alto/2-y)*U,CARA=(()=>{const{luz:l,mejillas:m,contento:c,sonrisa:s,reposo:r}=KA,D={LZ_Y:alt(l.y),LZ_X:l.ancho*U,LZ_H:l.alto*U,LZ_F:l.centro,LZ_A:l.resto,LZ_B:l.borde*U,LZ_D:l.adentro,
  MJ_X:m.x*U,MJ_Y:alt(m.y),MJ_A:m.ancho*U,MJ_H:m.alto*U,MJ_F:m.contento,MJ_R:m.reposo,CO_X:c.x*U,CO_Y:alt(c.y),SO_Y:alt(s.y),SO_B:s.baja*U,SO_A:s.ancho*U,SO_H:s.hondo*U,SO_G:s.grueso*U/2,RE_Y:alt(r.y),RE_A:r.ancho*U,RE_H:r.hondo*U,RE_G:r.grueso*U/2,RE_F:r.hay};
 if(c.ojos==='arco')Object.assign(D,{CO_A:c.ancho*U,CO_H:c.alto*U,CO_G:c.grueso*U/2});else Object.assign(D,{CO_A:c.radio*U,CO_H:c.mejilla,CO_G:c.corte});
 return Object.entries(D).map(([k,v])=>'#define '+k+' ('+g3(v)+')\n').join('')+'#define CO_M '+(c.ojos==='arco'?0:1)+'\n#define SO_M '+(s.boca==='linea'?0:1)+'\n'})();
const GESTOS=(()=>{'use strict';
 const sua=(a,b,x)=>{x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x)},loma=(k,a,b,c,d)=>sua(a,b,k)*(1-sua(c,d,k)),S=Math.sin,PI=Math.PI;

 const D={
  parpadea:{nom:'parpadea',cuando:'todo el tiempo, sin ritmo fijo',dura:[.16,.30],f(k,o,z){const c=loma(k,0,.38,.45,1);o.L*=1-c;o.R*=1-loma(k,.10*z.a,.42+.1*z.a,.5,1)}},
  peso:{nom:'cambia el peso',cuando:'lleva un rato en la misma postura',dura:[2.4,3.6],f(k,o,z){const c=loma(k,.08,.34,.66,1),i=z.s>0?3:0;o.le+=z.s*.42*c-z.s*.10*loma(k,0,.07,.08,.2);o.sq+=.035*c-.02*loma(k,.0,.1,.12,.3);o.gi+=z.s*.018*c;o.an-=z.s*.5*c;o.nl[i]-=7*c;o.nl[3-i]+=5*c;o.mx+=z.s*1.4*loma(k,.2,.4,.6,.8)}},
  curiosea:{nom:'curiosea',cuando:'algo se movió cerca',dura:[2.0,3.0],f(k,o,z){const c=loma(k,.10,.26,.72,.95),m=loma(k,.0,.08,.80,.95);o.mx+=z.s*(4.6*m-7*loma(k,.44,.50,.62,.68)*z.a);o.my+=1.6*m*(z.b-.3);o.le+=z.s*.62*c;o.gi-=z.s*.055*c;o.an+=z.s*1.3*loma(k,.18,.34,.7,1);o.sq-=.03*c;o[z.s>0?'R':'L']*=1+.10*c;o.r+=.7*c}},
  espia:{nom:'espía un número que cambió',cuando:'una cifra de la página cambió',dura:[1.5,2.2],f(k,o,z){const m=loma(k,.0,.05,.74,.86),c=loma(k,.10,.28,.66,.95);o.mx+=z.s*5.4*m;o.my+=(z.alto||0)*3.6*m;o.le+=z.s*.30*c;o.r+=1.2*loma(k,.02,.12,.3,.6);o.an+=z.s*.8*c;const p=loma(k,.55,.58,.59,.64);o.L*=1-p;o.R*=1-p}},
  estira:{nom:'se estira',cuando:'volviste después de un rato',dura:[2.6,3.4],f(k,o,z){const a=loma(k,0,.13,.15,.28),c=loma(k,.20,.42,.62,.80),v=loma(k,.80,.86,.88,1);o.sq+=.075*a-.125*c+.05*v;o.an+=1.5*c*z.s;o.le+=z.s*.25*c;const e=loma(k,.22,.36,.66,.80);o.L*=1-e;o.R*=1-loma(k,.25,.38,.70,.86);for(let i=0;i<4;i++){o.nl[i]+=11*c*(i===0||i===3?1:.6);o.te[i]+=.8*c}const t=.012*S(k*92)*c;o.sq+=t;o.gi+=t*.4}},
  bosteza:{nom:'bosteza',cuando:'nadie le habló en un rato, antes de dormirse',dura:[2.9,3.8],f(k,o,z){const b=loma(k,.14,.44,.62,.76),e=loma(k,.18,.40,.74,.90);o.ab=Math.max(o.ab,8.2*b);o.L*=1-.96*e;o.R*=1-.96*loma(k,.21,.42,.70,.86);o.sq-=.07*loma(k,.10,.46,.60,.72);o.sq+=.065*loma(k,.68,.80,.82,1);o.gi+=z.s*.045*b;o.an-=1.1*b;o.my+=1.6*b;for(let i=0;i<4;i++)o.nl[i]+=4*b;const p=loma(k,.92,.95,.955,.995);o.L*=1-p;o.R*=1-p}},
  cabecea:{nom:'cabecea de sueño',cuando:'ya bostezó y sigue solo',dura:[3.6,4.8],f(k,o,z){const c=sua(0,.40,k)*(1-sua(.46,.50,k)),d=sua(.60,1,k);o.L*=1-.86*c-.95*d;o.R*=1-.90*c-.95*d;o.sq+=.05*c+.06*d;o.le+=z.s*.5*c+z.s*.3*d;o.my-=2*c+2*d;o.an+=1.1*z.s*c+.9*d;const u=loma(k,.46,.50,.54,.62);o.sq-=.05*u;o.r+=1.4*u;o.an-=1.4*u}},
  despierta:{nom:'se despierta de a poco',cuando:'lo tocaste dormido, o te acercaste despacio',dura:[3.0,3.9],f(k,o,z){// primero un ojo, se arrepiente, después los dos
   const u=loma(k,.06,.16,.24,.32),v=sua(.38,.52,k),w=sua(.50,.66,k),p=loma(k,.72,.755,.76,.80)+loma(k,.82,.85,.855,.90),A=z.s>0?'L':'R',B=z.s>0?'R':'L';o[A]*=Math.max(.55*u,v)*(1-Math.min(1,p));o[B]*=w*(1-Math.min(1,p));o.sq+=.055*(1-sua(.30,.62,k))-.045*loma(k,.56,.70,.74,.9);o.an+=.9*(1-sua(.2,.55,k));o.mx+=z.s*2.4*loma(k,.54,.60,.66,.72)}},
  susto:{nom:'se sobresalta',cuando:'un ruido o un movimiento brusco',dura:[1.3,1.9],f(k,o,z){const c=loma(k,0,.05,.10,.42),h=loma(k,.0,.05,.44,.80);o.sq-=.135*c;o.sq+=.07*loma(k,.18,.34,.4,.7);o.y+=5*loma(k,0,.07,.08,.22);o.r+=3.1*h;o.an-=1.7*c;o.le-=z.s*.55*h;for(let i=0;i<4;i++){o.nl[i]-=13*h*(.7+.3*S(i*2.1));o.te[i]+=.6*h}o.mx+=z.s*3.2*h;const p=loma(k,.58,.63,.64,.70)+loma(k,.74,.79,.80,.87);o.L*=1-p;o.R*=1-p}},
  rasca:{nom:'se rasca con un hilo',cuando:'le pica: un rato quieto, o le quedó tierra pegada',dura:[2.8,3.8],f(k,o,z){const i=z.s>0?3:0,s=z.s,c=loma(k,.06,.24,.80,1),r=loma(k,.24,.30,.74,.80),v=S(k*z.n*2*PI)*(1+.35*S(k*17+z.a*6)),q=Math.max(0,1-Math.abs(k-z.b2)*16);o.px[i]=s*(24+3.2*v*r);o.py[i]=66+13*v*r*(1-q);o.su[i]=c;o.te[i]+=.35*r;o.le-=s*.34*c+s*.05*v*r;o.gi-=s*.030*c;o[s>0?'R':'L']*=1-.90*loma(k,.22,.32,.76,.86);o[s>0?'L':'R']*=1-.40*r;o.sq+=.02*c+.010*v*r;o.an-=s*.8*c+s*.35*v*r;o.fe=Math.max(o.fe,0)}},
  traga:{nom:'traga',cuando:'le llegó comida',dura:[1.5,2.0],f(k,o,z){o.ab=Math.max(o.ab,7.2*loma(k,.0,.14,.20,.28));const m=loma(k,.26,.32,.50,.56);o.sq+=.026*S(k*68)*m;o.my+=1.5*m;const g=loma(k,.54,.62,.64,.76);o.sq-=.05*loma(k,.46,.56,.57,.64);o.sq+=.075*g;o.an+=1.2*g;o.bu=Math.max(o.bu,loma(k,.50,.58,.70,.95));o.bk=sua(.50,.95,k);const e=loma(k,.52,.60,.66,.76);o.L*=1-e;o.R*=1-e;o.fe=Math.max(o.fe,loma(k,.74,.80,.94,1))}},
  suspira:{nom:'se aburre y suspira',cuando:'no pasa nada hace rato',dura:[2.8,3.7],f(k,o,z){const a=loma(k,.06,.36,.42,.52),c=loma(k,.44,.62,.74,1);o.sq+=-.055*a+.085*c;o.ab=Math.max(o.ab,3.4*loma(k,.46,.52,.58,.70));const d=loma(k,.10,.30,.84,.96);o.L*=1-.42*d;o.R*=1-.46*d;o.my-=2.6*d;o.mx+=z.s*2.8*loma(k,.14,.24,.80,.92);o.an+=z.s*.9*c;for(let i=0;i<4;i++)o.nl[i]+=3*c}},
  alegra:{nom:'se alegra',cuando:'una buena noticia, o le hiciste mimos',dura:[1.5,2.0],f(k,o,z){const s1=loma(k,.12,.24,.26,.40),s2=loma(k,.50,.60,.62,.74);o.sq+=.075*loma(k,0,.09,.10,.17)-.075*s1+.085*loma(k,.36,.43,.44,.53)-.05*s2+.05*loma(k,.70,.77,.79,1);o.y+=9*s1+(4+3*z.a)*s2;o.gi+=z.s*(.04*s1-.05*s2);o.fe=Math.max(o.fe,loma(k,.06,.14,.86,1));o.an+=1.4*S(k*20)*(1-k);for(let i=0;i<4;i++)o.nl[i]-=5*(s1+s2)}},
  cosquillas:{nom:'cosquillas',cuando:'lo tocás en la cabeza',dura:[1.1,1.6],f(k,o,z){const c=loma(k,0,.08,.3,1);o.le+=.42*S(k*z.n*7.4)*c;o.gi+=.030*S(k*z.n*7.4+.8)*c;o.sq+=.03*c+.018*S(k*z.n*13)*c;o.fe=Math.max(o.fe,loma(k,.03,.12,.80,.97));o.an-=1.2*S(k*z.n*7.4-.6)*c}},
  asiente:{nom:'asiente',cuando:'te entendió',dura:[.9,1.3],f(k,o,z){const a=loma(k,0,.18,.24,.44),b=loma(k,.44,.60,.64,.90)*.6;o.my-=3.2*(a+b);o.sq+=.040*(a+b)-.015*loma(k,.36,.44,.46,.56);o.an+=.9*(a-b);const p=loma(k,.12,.20,.22,.34);o.L*=1-p*.8;o.R*=1-p*.8}},
  sacude:{nom:'se sacude',cuando:'le quedó algo encima',dura:[1.1,1.5],f(k,o,z){const c=loma(k,.12,.24,.4,1),w=S(k*z.n*8.5);o.sq+=.06*loma(k,0,.10,.12,.22);o.le+=.75*w*c;o.gi+=.045*S(k*z.n*8.5+.7)*c;const e=loma(k,.10,.20,.62,.84);o.L*=1-e;o.R*=1-e;o.an-=1.8*S(k*z.n*8.5-.7)*c}},
  saluda:{nom:'saluda con un hilo',cuando:'llegaste',dura:[1.9,2.5],f(k,o,z){const i=z.s>0?3:0,c=loma(k,.08,.28,.76,1),v=S(k*z.n*5.2)*loma(k,.26,.34,.66,.76);o.su[i]=c;o.px[i]=z.s*(44+13*v);o.py[i]=58+3*Math.abs(v);o.le-=z.s*.24*c;o.gi-=z.s*.022*c;o.an+=z.s*.8*v;o.fe=Math.max(o.fe,loma(k,.32,.40,.80,.92));o.sq-=.02*c}},
  tironea:{nom:'tira del hilo',cuando:'algo tironea de una punta',dura:[1.4,1.9],f(k,o,z){const i=z.i??(z.s>0?3:0),d=i<1.5?-1:1,a=loma(k,0,.10,.34,.44),b=loma(k,.40,.50,.56,.86);o.te[i]+=a+b;o.sq+=.06*a-.055*b;o.le+=d*(.5*a-.35*b);o.my-=2.6*loma(k,.02,.10,.80,.95);o.mx+=d*3*loma(k,.02,.10,.80,.95);o.nl[i]-=9*b;o.r+=1.2*a}},
 };
 const cero=()=>({sq:0,le:0,gi:0,an:0,L:1,R:1,r:0,fe:0,pre:0,mx:0,my:0,ab:0,y:0,bu:0,bk:0,te:[0,0,0,0],nl:[0,0,0,0],px:[0,0,0,0],py:[0,0,0,0],su:[0,0,0,0]}),SUMA=['sq','le','gi','an','mx','my','y','r'];

 class Gestos{
  constructor(fz=1){this.fz=fz;this.g=null;this.p=null;this.o=cero();this.ult=''}
  tira(n,x){const d=D[n];if(!d)return null;const r=Math.random;return{n,d,t:0,T:(d.dura[0]+(d.dura[1]-d.dura[0])*r())*(x?.lento||1),z:{a:r(),b:r(),b2:.35+.3*r(),n:3+Math.round(r()*2)+.3*r(),s:r()<.5?-1:1,f:.85+.3*r(),...x}}}
  hace(n,x){if(n==='parpadea'){if(!this.p)this.p=this.tira(n,x);return true}if(this.g&&!x?.ya)return false;this.g=this.tira(n,x);this.ult=n;return !!this.g}
  get ocupado(){return !!this.g}
  corta(){this.g=null;this.p=null}
  paso(dt){const o=this.o=cero();for(const q of['g','p']){const g=this[q];if(!g)continue;g.t+=dt;if(g.t>=g.T){this[q]=null;continue}const u=cero();g.d.f(g.t/g.T,u,g.z);const f=q==='p'?1:this.fz*g.z.f;for(const n of SUMA)o[n]+=u[n]*f;o.L*=u.L;o.R*=u.R;o.fe=Math.max(o.fe,u.fe);o.ab=Math.max(o.ab,u.ab);o.pre=Math.max(o.pre,u.pre);o.bu=Math.max(o.bu,u.bu);o.bk=u.bk||o.bk;for(let i=0;i<4;i++){o.te[i]+=u.te[i];o.nl[i]+=u.nl[i]*f;if(u.su[i]){o.su[i]=u.su[i];o.px[i]=u.px[i];o.py[i]=u.py[i]}}}return o}
 }
 return{Gestos,D,cero,sua,loma}})();
// LOS SEIS, para leerse en un celular. Todos con la misma física: junta (se aplasta), suelta (se estira) y le queda un temblor. sq>0 aplasta, sq<0 estira; el ancho lo compensa la piel
Object.assign(GESTOS.D,(()=>{const loma=GESTOS.loma,sua=GESTOS.sua,S=Math.sin;return{
 mira:{nom:'mira',cuando:'tocás la pantalla',dura:[1.1,1.1],f(k,o,z){const a=loma(k,0,.10,.12,.26),b=loma(k,.14,.36,.55,1);o.sq+=.10*a-.12*b;o.le+=z.s*.55*b;o.an+=z.s*(1.3*b-.7*a);o.r+=1.2*b}},
 senala:{nom:'señala',cuando:'preguntás por una cifra',dura:[1.7,1.7],f(k,o,z){const a=loma(k,0,.14,.17,.30),b=loma(k,.18,.36,.60,1);o.sq+=.15*a-.14*b;o.le+=z.s*(.80*b-.40*a);o.gi+=z.s*.035*b;o.an+=z.s*1.2*b;o.r+=1*b}},
 festeja:{nom:'se pone contento',cuando:'entra un dato que faltaba',dura:[2.3,2.3],f(k,o,z){const a=loma(k,0,.10,.12,.19),s1=loma(k,.14,.25,.28,.41),b=loma(k,.37,.43,.45,.54),s2=loma(k,.49,.59,.62,.73),d=loma(k,.69,.75,.77,.92);
  o.sq+=.25*a-.20*s1+.23*b-.13*s2+.15*d;o.y+=22*s1+12*s2;o.gi+=z.s*(.10*s1-.11*s2);o.fe=Math.max(o.fe,loma(k,.08,.16,.90,1));o.an+=2.2*S(k*22)*(1-k);for(let i=0;i<4;i++)o.nl[i]-=7*(s1+s2)}},
 apena:{nom:'se preocupa',cuando:'falta un dato',dura:[3.4,3.4],f(k,o,z){const c=loma(k,.03,.18,.82,1),j=loma(k,.20,.26,.60,.72);o.pre=Math.max(o.pre,c);o.sq+=.19*c+.016*S(k*95+1)*j;o.le+=z.s*.32*c;o.gi+=z.s*.03*c+.014*S(k*95)*j;o.mx+=z.s*5*c;o.my-=6*c;o.an+=z.s*1.9*c;o.r+=1.4*c;for(let i=0;i<4;i++)o.nl[i]-=4*c}},
 despierta:{nom:'se despierta',cuando:'lo tocás',dura:[2.9,2.9],f(k,o,z){const u=sua(.05,.16,k),w=sua(.30,.42,k),e=loma(k,.32,.50,.62,.72),p=loma(k,.80,.835,.84,.885),A=z.s>0?'L':'R',B=z.s>0?'R':'L';
  o[A]*=(.5*u+.5*w)*(1-p);o[B]*=w*(1-p);o.sq+=.20*(1-sua(.10,.32,k))-.23*e+.14*loma(k,.68,.75,.77,.92);o.y+=6*e;o.an+=1.1*(1-sua(.2,.4,k))-.9*e;for(let i=0;i<4;i++)o.nl[i]+=11*e}},
}})());

// lo que ocupa el lienzo alrededor del centro del cuerpo, en medidas del cuerpo con piel. Para abajo llega hasta donde llegue el hilo más largo
const LX=130,ARR=104,PISO=HB+34;
const UMBRAL=30;

/* ojo: radio · am: cuánto cuerpo le pone a cada gesto · re: respiración · lr: cuánto late la luz al respirar · ks,cs: resorte (menos cs = más rebote)
   AT/CE: la luz de atrás y la de adelante, en papel claro y de noche: tibias las dos · pa: la luz de adentro */
const VAR={
 A:{n:1,ojo:9,am:1,re:.042,lr:.16,ks:185,cs:8.5,pa:[.74,.80],AT:[[1.9,1.50,1.25],[1.1,.80,.62]],CE:[[.84,.77,.76],[.64,.575,.575]]}};
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform sampler2D N;uniform vec4 caja,ojo,cara;uniform vec2 mira,org;uniform float E,t,panza,claro,ris3;uniform vec3 FO,AT,CE;
const float U1=.003913;
float bx(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
vec3 pin(vec3 c){return -log(1.-min(pow(c,vec3(2.2)),vec3(.985)))/1.2;}
vec3 sale(vec3 c){return pow(1.-exp(-max(c,0.)*1.2),vec3(.4545));}
float arco(vec2 p,float h,float f){p=vec2(abs(p.x),f<0.?-p.y:p.y);f=max(abs(f),.05);float r=(h*h+f*f)/(2.*f);p.y+=r-f;vec2 s=vec2(h,r-f);return s.y*p.x>s.x*p.y?length(p-s):abs(length(p)-r);}

uniform vec4 pose,luz;uniform float moja,pre,chi;
const float RA=8.5,RB=12.;
vec2 aq(vec2 p){vec2 q=p-caja.xy;float c=cos(caja.z),s=sin(caja.z);q=mat2(c,-s,s,c)*q/(caja.w*U1);q.y=(q.y+42.)/(1.-pose.x)-42.;float k=(q.y+42.)/84.;
 q.x-=pose.y*k*k*18.;q.x/=(1.+pose.x*.9*(.5-k)+.022*(.5-k))/(1.-pose.x);return q;}
float baj(vec2 q){return q.x*1.011;}
float rx(vec2 q){return abs(abs(baj(q))-34.5)-17.25;}
float raiz(vec2 q){float x=rx(q);return q.y<0.?exp(-x*x/30.)*smoothstep(-27.,-42.,q.y):exp(-q.x*q.x/20.)*smoothstep(32.,42.,q.y);}
float caja0(vec2 q){float k=q.x/68.6,b=1.-k*k;return bx(q+vec2(0.,q.y>0.?.9*b:-.5*b),vec2(68.6,41.6),q.y>0.?RA:RB);}
float piel(vec2 q){float w=(texture2D(N,q*.0031+.17).r-.5)*3.0+(texture2D(N,q*.011+.4).g-.5)*.4;return caja0(q)-w*.55*(1.-chi)-raiz(q)*3.0;}
float bulto(vec2 q){vec2 a=abs(q)/vec2(71.,44.);a*=a*sqrt(a);float x=1.-clamp(-caja0(q)/8.,0.,1.);return 33.*sqrt(max(0.,1.-a.x)*max(0.,1.-a.y))*sqrt(max(0.,1.-x*x));}
float ante(vec2 q,out float x,out float r){float k=clamp((q.y-35.)/20.5,0.,1.);x=q.x-pose.z*k*k*9.;r=mix(3.3,2.7,k)+chi*1.3+3.2*exp(-max(0.,q.y-39.)*.42);return length(vec2(x,q.y-35.-20.*k))-r;}
const vec3 TI=vec3(1.10,.80,.755),KT=vec3(.80,1.42,1.62),BO=vec3(.60,.31,.27);const float PER=1.30,YE=1.60;
vec3 fauces(vec3 c,vec2 m,float ab,float a){m/=vec2(ab*.92,ab);float l=length(m);c*=1.-.35*smoothstep(1.6,1.,l);
 return mix(c,vec3(.050,.012,.010)+vec3(.60,.15,.05)*(.25+.75*panza)*smoothstep(.5,-1.1,m.y)*smoothstep(1.,.3,l),smoothstep(a/ab,-a/ab,l-1.));}
float dobla(float w){return smoothstep(.5,1.,w);}
vec4 bicho(vec2 q,vec3 atras,vec3 cenit){
 float a=.75/(E*caja.w*U1),d=piel(q),ax,ar,da=ante(q,ax,ar),fu=min(d,da);if(fu>a)return vec4(0.);
 float gr=max(1.7,a*2.6);
 vec3 n1=mix(texture2D(N,q*.0062+.31).rgb,vec3(.5),chi*.9),n2=mix(texture2D(N,q*.021+.7).rgb,vec3(.5),chi),c,cA=vec3(0.);
 if(da<a){float s=clamp(ax/ar,-1.,1.),nz=sqrt(1.-s*s);cA=cenit*TI*PER*(.42+.60*nz+.12*max(0.,-s))+atras*vec3(.22,.12,.09)*(.4+nz);cA*=mix(vec3(1.),BO,smoothstep(gr,0.,-da)*mix(.42,.86,claro));}
 if(d>a)return vec4(cA,smoothstep(a,-a,da));
 float e=1.2,h=bulto(q);vec2 g=vec2(bulto(q+vec2(e,0.))-bulto(q-vec2(e,0.)),bulto(q+vec2(0.,e))-bulto(q-vec2(0.,e)))/(2.*e);
 vec2 o=q-mira*.9,k1=vec2(abs(o.x)-17.,o.y);float re=length(k1),R=ojo.x,ap=o.x<0.?ojo.y:ojo.z;vec2 nq=vec2(sign(o.x)*k1.x,k1.y)/max(re,.01);
 g-=nq*smoothstep(R*2.1,R*.7,re)*smoothstep(0.,R*.8,re)*.34;
 float bor=max(0.,-d),lis=smoothstep(1.,17.,bor)*(1.-chi),esp=h/33.,ra=raiz(q);
 vec3 n=normalize(vec3(-g,1.)),nn=normalize(vec3(-g*.8+((n1.rg-.5)*.42+(n2.rg-.5)*.22)*lis,1.));
 float yi=pose.y/(1.+2.2*abs(pose.y));
 vec2 y0=(q-vec2(1.+yi*40.,-31.+abs(yi)*6.))/vec2(1.95,1.05);
 y0.y+=(n1.r-.5)*7.-y0.x*yi*.9;float dy=length(y0);
 vec2 yl=(q-vec2(yi*40.,LZ_Y+abs(yi)*6.-(n1.r-.5)*7.+q.x*yi*.5))/vec2(LZ_X,LZ_H);float l2=dot(yl,yl),adn=mix(1.,smoothstep(-1.,LZ_B,bor),LZ_D);
 vec3 yem=panza*(vec3(2.1,.80,.14)*exp(-l2)*LZ_F*(.80+.40*n1.g)+vec3(1.15,.36,.085)*exp(-l2*.32)*LZ_A)*adn;
 float ang=atan(y0.x,y0.y),sb=dy-14.5-9.*(n1.r-.5)-4.*(n2.g-.5),ven=0.;
 if(chi<.95){vec2 uv=vec2(ang*.31831+n1.g*.10+dy*.0012,dy*.0021+.3);float tv=texture2D(N,uv).r;
 float v1=abs(tv-.5)/max(length(vec2(texture2D(N,uv+vec2(.006,0.)).r-tv,texture2D(N,uv+vec2(0.,.006)).r-tv)),.012),lej=smoothstep(86.,24.,dy)*smoothstep(-5.,4.,sb);
 ven=smoothstep(1.25*lej+.30,.0,v1)*lej*smoothstep(2.,12.,bor)*(.15+.85*smoothstep(10.,22.,re))*(1.-chi)*(1.-chi);}
 float lu=dot(atras,vec3(.35,.50,.15)),cie=max(0.,.34+.66*nn.y)*.70+.30*nn.z,ro=mix(texture2D(N,q*.0085+.55,4.).b,.5,chi),haz=smoothstep(-.35,.75,n.y);
 vec3 al=mix(atras,lu*vec3(1.06,.96,.92),.40);
 c=al*exp(-KT*(esp*(.90+.50*(n1.g-.35)+.24*n2.g)+.10))*.62;
 c+=atras*vec3(1.10,.62,.45)*exp(-pow(max(0.,bor-1.2)/(2.2+3.4*ro),2.))*(.10+.90*haz)*(.35+1.1*ro)*.34;
 c+=cenit*TI*(cie*.80+.14)*PER*(.92+.16*n2.r)*mix(vec3(1.),vec3(1.16,1.06,1.05),chi);
 c+=yem*YE*exp(-vec3(.02,.12,.26)*(1.+esp))*(.78+.34*n1.r);
 {vec2 mj=(vec2(abs(o.x),o.y)-vec2(MJ_X,MJ_Y))/vec2(MJ_A,MJ_H);c*=mix(vec3(1.),vec3(1.,.56,.50),exp(-dot(mj,mj)*1.4)*mix(MJ_R,MJ_F,ojo.w));}
 c*=exp(-vec3(.20,.85,.62)*ven*.36);
 {float po=mix(texture2D(N,q*.040+n1.rg*.1,.5).g*.6+texture2D(N,q*.11,.5).g*.4,.5,chi);c*=.95+.10*po;}
 c*=mix(vec3(1.),vec3(.80,.60,.56),smoothstep(7.,0.,bor)*(1.-ra)*.45*claro);
 c*=mix(vec3(1.),BO,smoothstep(gr,0.,bor)*(1.-min(1.,ra*1.25))*mix(.42,.86,claro));
 c+=cenit*moja*.22*pow(max(0.,dot(nn,normalize(vec3(-.30,.80,.52)))),9.);
 if(da<a)c=mix(c,cA,smoothstep(-5.5,0.,d)*smoothstep(a,-a-1.5,da));
 {float otra=max(max(ojo.w,cara.w),cara.z+ris3);ap=min(ap,dobla(1.-min(1.,ojo.w+cara.z+cara.w+ris3)));
  float cr=smoothstep(.36,.06,ap),s=re/R,abre=max(ap,.02),lid=length(vec2(k1.x/R,(k1.y-cr*(1.-3.4*max(0.,1.-k1.x*k1.x/88.36)))/(R*abre)))-1.;float av=a/(R*mix(abre,1.,.35));vec2 u=k1/R;
  float pl=u.y-mix(1.35,.50-.62*u.x,pre);lid=max(lid,pl*.8);
  c*=mix(vec3(1.),vec3(.78,.57,.55),smoothstep(1.5,.85,s)*smoothstep(0.,.5,ap)*(1.-.6*chi));
  c=mix(c,c*vec3(.50,.30,.28),smoothstep(.10,.0,abs(pl-.05))*smoothstep(1.25,1.05,s)*pre*smoothstep(.2,.6,ap));
  if(ojo.w>.5){float e=dobla(ojo.w);vec2 kf=vec2(abs(o.x)-CO_X,o.y-CO_Y);
#if CO_M==0
   float co=arco(vec2(abs(o.x),o.y)-mix(vec2(17.,1.),vec2(CO_X,CO_Y),e),mix(9.4,CO_A,e),mix(-3.4,CO_H,e))-mix(1.8+chi*.9,CO_G+chi*.7,e);c=mix(c,vec3(.010,.006,.004),smoothstep(a,-a,co));
#else
   vec2 uf=kf/(CO_A+chi*.8);float ef=length(uf),lf=max(ef-1.,(CO_H-length(uf-vec2(0.,-CO_H-CO_G)))),aw=a/CO_A;vec3 of=vec3(.0055,.0035,.0030)+vec3(1.1)*smoothstep(.30+.10*chi,.20+.08*chi,length(vec2(uf.x*sign(o.x),uf.y)-vec2(-.30,.40)));
   c=mix(c,of,smoothstep(aw,-aw,lf));
#endif
  }
  if(cr>0.&&otra<=.5){float ce=arco(k1-vec2(0.,cr),mix(5.,9.4,cr),-3.4*cr)-(1.8+chi*.9)*cr;c=mix(c,vec3(.014,.008,.005),smoothstep(a,-a,ce));}
  if(ap>.05){u.x*=sign(o.x);float z=sqrt(max(0.,1.-dot(u,u)));vec3 of=vec3(.0055,.0035,.0030)+(yem*.35+vec3(.5,.2,.05)*panza*.25)*pow(1.-z,2.)*smoothstep(.2,-.9,u.y)*(1.-chi);
   of+=vec3(1.1)*smoothstep(.27+.10*chi,.17+.08*chi,length(u-vec2(-.30,.36)))+vec3(.28,.22,.2)*smoothstep(.14,.06,length(u-vec2(.30,-.34)))*(1.-chi);
   c=mix(c,of,smoothstep(av,-av,lid));}}
 return vec4(c,max(smoothstep(a,-a,d),smoothstep(a,-a,da)));}

void main(){
 vec2 w=(gl_FragCoord.xy-org)/E,u=w/U1;float a=.75/(E*U1),A=0.;vec3 C=vec3(0.),fo=pin(FO),at=AT*(1.+.16*clamp(u.y/60.,-1.,1.));
 vec2 q=aq(w);
 // ---- lo que le hace a la página: en papel claro una sombra tibia (la luz lo cruza y llega teñida); en oscuro, su yema alumbra
 {float d=caja0(q+vec2(0.,8.)),s=smoothstep(20.,-14.,d);s*=s;float k=claro*.24*s;C=vec3(.45,.27,.13)*k;A=k;
  float g=max(0.,1.-length((u-vec2(0.,LZ_Y-12.))/vec2(104.,50.)));g*=g*(1.-claro)*panza*1.5;C+=vec3(.30,.125,.03)*g*.55;}
 // ---- el cuerpo
 vec4 B=bicho(q,at,CE);
 if(B.a>0.){vec3 c=B.rgb;vec2 o=q-mira*.9,k=vec2(abs(o.x)-17.25,o.y);const vec3 T=vec3(.012,.007,.005);float R=8.6,d;
  // la risa y el mimo salen de la raya del ojo cerrado (e: 0 raya, 1 forma); la tercera raya de la carcajada se despega del brazo de abajo
  float ri=cara.z+ris3;if(ri>.5){float e=dobla(ri),tr=ris3/ri,s=5.*tr*e,x=mix(9.4,.8*R,e),y=.8*R*e;vec2 g=vec2(abs(o.x)-mix(17.,17.25,e),o.y);g.y-=(1.-e)*(1.-3.4*max(0.,1.-g.x*g.x/88.36));
   d=min(seg(g,vec2(x,y+s),vec2(-x,s)),seg(g,vec2(-x,s),vec2(x,s-y)));d=min(d,seg(g,mix(vec2(-x,s),vec2(-mix(9.4,.75*R,e),-.95*R*e),tr),mix(vec2(x,s-y),vec2(mix(9.4,.75*R,e),-.95*R*e),tr)));c=mix(c,T,smoothstep(a,-a,d-mix(1.8+.9*chi,1.95,e)));}
  if(cara.w>.5){float e=dobla(cara.w);d=arco(vec2(abs(o.x)-mix(17.,17.25,e),o.y-mix(1.,.45*R,e)),mix(9.4,R*.95,e),mix(-3.4,-R,e))-mix(1.8+.9*chi,1.95,e);c=mix(c,T,smoothstep(a,-a,d));}
  // la boca: cerrada es un pliegue; abierta deja ver la yema de adentro
  // una sola raya: crece desde un punto, se dobla de preocupada a sonrisa, y se junta cuando la boca se abre. Nunca se destiñe
  float by=-16.2-cara.y*.35,bs=min(1.,cara.x),bp=pre*(1.-bs),bg=min(1.,bs+bp)*(1.-smoothstep(.3,3.4,cara.y));
  if(bg>.01){float ys=SO_Y-SO_B*(1.-min(1.,ojo.w)),q1=bs/(bs+bp);vec2 m=o-vec2(0.,ys);
#if SO_M==0
   float f=mix(3.,-SO_H,q1),y=mix(-17.5,ys,q1);y=mix(mix(y+f*.6,-16.5,smoothstep(0.,2.,cara.y)),y,bg);by=mix(by,y+f*bg,min(1.,bs+bp)*smoothstep(3.4,1.,cara.y));
   d=arco(o-vec2(0.,y),mix(5.4,SO_A,q1)*bg,f*bg);c*=1.-.30*bs*bg*smoothstep(4.5,1.,d);c=mix(c,T,smoothstep(a,-a,d-mix(-a,mix(1.5,SO_G+.5*chi,q1),smoothstep(0.,.35,bg))));
#else
   {float x2=m.x*m.x/(SO_A*SO_A),el=(length(m/vec2(SO_A,SO_H))-1.)*SO_H*.8,te=m.y+SO_H*.20*(1.-x2),h=max(SO_G*1.6-abs(el-te),0.)/(SO_G*1.6);d=max(el,te)+h*h*SO_G*.4;c*=1.-.30*bs*bg*smoothstep(4.5,1.,d);
    vec3 de=vec3(.045,.012,.010)+vec3(.95,.27,.07)*(.25+.75*panza)*smoothstep(-SO_H*.25,-SO_H*1.05,m.y);c=mix(c,de,smoothstep(a,-a,d)*bs*bg);c=mix(c,T,smoothstep(a,-a,abs(d)-SO_G*.5-.3*chi)*bs*bg);}
#endif
  }
  // la boquita de cuando no pasa nada: se corre en cuanto hay otra boca
  {float re=RE_F*(1.-min(1.,cara.x*1.6+cara.y+pre*2.+ojo.w));if(re>.02){d=arco(o-vec2(0.,RE_Y),RE_A,-RE_H);c*=1.-.22*re*smoothstep(4.,1.,d);c=mix(c,T,smoothstep(a,-a,d-RE_G-.5*chi)*re);}}
  if(cara.y>.4)c=fauces(c,o-vec2(0.,by),cara.y,a);
  C=C*(1.-B.a)+sale(c)*B.a;A=A*(1.-B.a)+B.a;}
 gl_FragColor=vec4(C,A);}`;
// ---- los hilos y los nudos: cintas dobladas por el movimiento, pintadas con la misma piel. Van encima del cuerpo y se funden donde nacen
const VH='attribute vec4 a;uniform vec2 F;uniform vec2 O;varying vec2 P;void main(){P=a.zw;vec2 v=(a.xy+O)*F;gl_Position=vec4(v.x-1.,1.-v.y,0.,1.);}';
const FH=`precision highp float;
uniform sampler2D N;uniform float t,moja,panza,claro,L,FI,RK,LL,SE,CH,AP,PX,HA,TI;uniform vec2 BU;uniform vec3 CB,AT,CE;varying vec2 P;
vec3 sale(vec3 c){return pow(1.-exp(-max(c,0.)*1.2),vec3(.4545));}

uniform float chi;
const vec3 TH=vec3(1.10,.79,.745),BO=vec3(.60,.31,.27);
float grue(float b,float l,float fi,float rn,vec2 bu){float v=max(b,0.),c=clamp(l/46.,.35,1.),r=2.3+chi*.9+smoothstep(-7.,.5,b)*(3.0*exp(-v/(12.*c))+2.6*exp(-(v+1.)/(4.*c)));
 float t=smoothstep(l-rn*2.7,l-rn*.1,b);r+=rn*.50*t*t;float k=(b-bu.x)/(5.+bu.y*.6);r*=1.-.45*smoothstep(0.,-7.,b);return max(r,fi)+bu.y*exp(-k*k);}
float hebra(vec2 p,float l,float fi,float rn,vec2 bu,out float no){float r=grue(min(p.y,l),l,fi,rn,bu),dt=p.y<l?abs(p.x)-r:length(vec2(p.x,p.y-l))-r,dn=length(vec2(p.x,(p.y-l)*.95))-rn,k=rn*.62,h=clamp(.5+.5*(dt-dn)/k,0.,1.);no=smoothstep(rn*.30,-rn*.40,dn);return mix(dt,dn,h)-k*h*(1.-h)*.55;}
vec4 pata(vec2 p,float l,float fi,float rn,float ll,float se,float yl,float os,float ch,vec2 bu,vec3 cb,vec3 atras,vec3 cenit,float a){
 vec2 tp=p+vec2(se*37.3,se*91.7);vec3 n2=mix(texture2D(N,tp*.031+.3).rgb,vec3(.5),chi);float no,d=hebra(p,l,fi,rn,bu,no);if(d>a)return vec4(0.);
 float cu=smoothstep(a,-a,d),r=max(grue(min(p.y,l),l,fi,rn,bu),.1),b=max(p.y,0.),x=clamp(p.x/r,-1.,1.),z=sqrt(max(0.,1.-x*x)),gr=max(1.5,a*2.3);
 z=mix(z,1.,no*.6);
 vec3 piel=cenit*TH*(.62+.52*z+.12*max(0.,-x))*(.95+.10*n2.r)*1.10+atras*vec3(.22,.12,.09)*(.4+z);
 vec3 c=piel*mix(vec3(1.),vec3(1.,.87,.74),exp(-b/15.))+vec3(1.35,.56,.12)*yl*exp(-b/9.)*.42;
 {float k=(b-bu.x)/(4.+bu.y*.7),g=min(1.,bu.y*.5)*exp(-k*k)*(.35+.65*z);c=mix(c,cb*(.35+.9*z),g*.85);}
 float A=1.;
 vec2 q=vec2(p.x,l-p.y)/rn;float s=length(q);
 c+=vec3(1.05,.42,.06)*ll*exp(-max(0.,l-p.y-rn*.6)/(rn*.75))*(.30+.35*z)*(.8+ch);
 {float nu=smoothstep(1.10,.05,length(q-vec2(.02,-.12))+(n2.g-.5)*.18);vec3 fl=mix(mix(vec3(.98,.36,.045),vec3(.74,.27,.035),os),mix(vec3(2.1,1.0,.19),vec3(1.95,.86,.11),os),nu)*(1.+ch*.5);
  fl+=vec3(.30,.20,.11)*smoothstep(.62,.05,length(q-vec2(-.28,.32)));c=mix(c,fl,no*ll);}
 c*=mix(vec3(1.),BO,smoothstep(gr,0.,-d)*mix(.40,.86,os)*smoothstep(1.,9.,p.y));
 {float w=a/rn,rh=.60-chi*.04,hu=smoothstep(rh+w,rh-w,s)*(1.-ll),an=smoothstep(rh+.20,rh,s)*(1.-ll);c*=mix(vec3(1.),mix(vec3(.80,.62,.58),vec3(.42,.21,.19),os),an);A=mix(1.,.10,hu);}
 return vec4(c,cu*A);}

void main(){
 // el resplandor va en su propio cuadro, no en la cinta: doblada, la cinta lo rompía en chispas
 if(HA>.5){float g=length(P)-RK;gl_FragColor=vec4(vec3(.55,.24,.05)*(1.-claro)*LL*exp(-max(0.,g)/6.)*smoothstep(15.,4.,g)*(.30+CH*.5),0.);return;}
 vec2 p=P;p.y+=TI*p.x*exp(-max(p.y,0.)/9.);float a=.75/PX,w=smoothstep(L-RK*2.6,L-RK*.6,p.y);p.x*=1.-AP*.55*w;p.y=mix(p.y,L+(p.y-L)*(1.+AP),w);
 float no,n2=hebra(p-vec2(1.6,3.4),L,FI,RK,BU,no),s=smoothstep(6.5,-4.,n2);s*=s*claro*.17*smoothstep(4.,22.,p.y)*mix(1.,.35+.65*LL,no);
 vec3 C=vec3(.45,.27,.13)*s;float A=s;
 vec4 c=pata(p,L,FI,RK,LL,SE,panza,claro,CH,BU,CB,AT,CE,a);float k=c.a*smoothstep(-4.5,3.,p.y);
 gl_FragColor=vec4(C*(1.-k)+sale(c.rgb)*k,A*(1.-k)+k);}`;

// ---- el ruido propio de la piel, hecho una vez y compartido
const tope=(v,a,b)=>v<a?a:v>b?b:v;let ND=null;
function ruido(){if(ND)return ND;const Z=256;let s0=9;const rn=()=>{s0=s0+0x6D2B79F5|0;let r=Math.imul(s0^s0>>>15,1|s0);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296};
 const nube=(b,o)=>{const s=new Float32Array(Z*Z);let am=.5;for(let k=0;k<o;k++,b*=2,am*=.5){const c=Float32Array.from({length:b*b},rn);for(let y=0;y<Z;y++){const v=y/Z*b,j=v|0,h=v-j,H=h*h*(3-2*h),r0=j%b*b,r1=(j+1)%b*b;for(let x=0;x<Z;x++){const u=x/Z*b,i=u|0,f=u-i,F=f*f*(3-2*f),i1=(i+1)%b,p=c[r0+i]+(c[r0+i1]-c[r0+i])*F,q=c[r1+i]+(c[r1+i1]-c[r1+i])*F;s[y*Z+x]+=am*(p+(q-p)*H)}}}let m=1,X=0;for(const v of s){if(v<m)m=v;if(v>X)X=v}return s.map(v=>(v-m)/(X-m)*255)};
 const a=nube(5,6),b=nube(17,4);ND=new Uint8Array(Z*Z*4);for(let i=0;i<Z*Z;i++){ND[i*4]=a[i];ND[i*4+1]=b[i];ND[i*4+2]=rn()*255;ND[i*4+3]=255}return ND}

// ---- la piel sobre un lienzo. Compila sin trabar: mientras tanto se ve el plano
function Piel(cv,forzar,va){
 const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power',failIfMajorPerformanceCaveat:!forzar});if(!gl)return null;
 // hay navegadores que dibujan sin placa y no lo avisan: ahí no se prende la piel, comería batería por nada
 if(!forzar){const d=gl.getExtension('WEBGL_debug_renderer_info');if(/swiftshader|llvmpipe|softpipe|software|basic render/i.test(d?gl.getParameter(d.UNMASKED_RENDERER_WEBGL):'')){gl.getExtension('WEBGL_lose_context')?.loseContext();return null}}
 const pon=f=>'#define VA '+va+'\n'+CARA+f,px=gl.getExtension('KHR_parallel_shader_compile'),sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);return o},arma=(v,f)=>{const p=gl.createProgram(),o=sh(gl.FRAGMENT_SHADER,f);gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,o);gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);return{p,o,u:null}},cu=arma(VS,pon(FS)),hi=arma(VH,pon(FH));
 let ya=false,mal=false,b0,b1;const pone=(q,S)=>{for(const n in S){const l=q.u[n],v=S[n];if(!l)continue;if(typeof v==='number')gl.uniform1f(l,v);else gl['uniform'+v.length+'fv'](l,v)}};
 const P={gl,get mal(){return mal||gl.isContextLost()},
  lista(){if(ya)return true;if(mal||gl.isContextLost())return false;if(px&&![cu,hi].every(q=>gl.getProgramParameter(q.p,px.COMPLETION_STATUS_KHR)))return false;
   for(const q of[cu,hi]){if(!gl.getProgramParameter(q.p,gl.LINK_STATUS)){mal=true;console.warn('bichito: '+(gl.getShaderInfoLog(q.o)||gl.getProgramInfoLog(q.p)));return false}q.u={};for(let i=gl.getProgramParameter(q.p,gl.ACTIVE_UNIFORMS)-1;i>=0;i--){const n=gl.getActiveUniform(q.p,i).name;q.u[n]=gl.getUniformLocation(q.p,n)}}
   b0=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b0);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);b1=gl.createBuffer();gl.enableVertexAttribArray(0);
   gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,ruido());gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);return ya=true},
  // S: el cuerpo · T: las cintas · abajo: hasta dónde llega el cuerpo, en puntos del lienzo
  dibuja(S,T,H,abajo){const w=cv.width,h=cv.height;gl.viewport(0,0,w,h);gl.disable(gl.BLEND);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,Math.max(0,h-abajo),w,Math.min(h,abajo));
   gl.useProgram(cu.p);gl.bindBuffer(gl.ARRAY_BUFFER,b0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);pone(cu,S);gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.SCISSOR_TEST);
   gl.enable(gl.BLEND);gl.useProgram(hi.p);gl.bindBuffer(gl.ARRAY_BUFFER,b1);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);pone(hi,S);pone(hi,H);for(const c of T){pone(hi,c.u);gl.bufferData(gl.ARRAY_BUFFER,c.v,gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLE_STRIP,0,c.v.length/4)}}};return P}

// ---- una cinta: la línea del hilo (puntos en px) con ancho de sobra para el nudo y su sombra. cur(s) da la línea, s de 0 (raíz) a 1 (punta)
// la gota no se dobla: es un cuerpo. Todo lo que gira la pata lo gira antes de entrar en ella (d: el tramo de la gota, en px) y la punta queda donde estaba.
// Sin esto, con la pata corta (sentado) la curva caía adentro de la gota y la cinta, angosta de ese lado, le sacaba un mordisco
function derecha(X,Y,d){const n=X.length-1,S=[0],A=[];let a=0;for(let i=1;i<=n;i++){const x=X[i]-X[i-1],y=Y[i]-Y[i-1],l=Math.hypot(x,y),b=l>1e-6?Math.atan2(y,x):a;A.push(i>1?a+Math.atan2(Math.sin(b-a),Math.cos(b-a)):b);a=A[i-1];S.push(S[i-1]+l)}
 const L=S[n];d=Math.min(d,L*.6);const s0=Math.max(0,L-3.2*d),s1=L-d;if(d<=0||s1<=s0)return;const medio=i=>(S[i]+S[i+1])/2,en=s=>{let i=0;while(i<n-1&&medio(i+1)<s)i++;if(i>=n-1)return A[n-1];const k=tope((s-medio(i))/Math.max(1e-6,medio(i+1)-medio(i)),0,1);return A[i]+(A[i+1]-A[i])*k};
 const x=[X[0]],y=[Y[0]];for(let i=0;i<n;i++){const m=medio(i),t=en(m<=s0?m:m>=s1?L:s0+(m-s0)*(L-s0)/(s1-s0)),l=S[i+1]-S[i];x.push(x[i]+Math.cos(t)*l);y.push(y[i]+Math.sin(t)*l)}
 const ex=X[n]-x[n],ey=Y[n]-y[n];for(let i=1;i<=n;i++){X[i]=x[i]+ex*S[i]/L;Y[i]=y[i]+ey*S[i]/L}}
const TR=44;
function cinta(cur,q,an,sobra,R){const X=[],Y=[],B=[];for(let i=0;i<=TR;i++){const c=cur(i/TR);X.push(c[0]);Y.push(c[1])}derecha(X,Y,R*1.35*q);for(let i=0;i<=TR;i++)B.push(i?B[i-1]+Math.hypot(X[i]-X[i-1],Y[i]-Y[i-1]):0);
 const v=new Float32Array((TR+3)*8);let j=0;const pon=(x,y,tx,ty,b,c=0)=>{const l=Math.hypot(tx,ty)||1,nx=-ty/l*q,ny=tx/l*q,m=Math.min(an,.96/Math.max(1e-6,Math.abs(c)*q)),A=c>0?m:an,Z=c<0?m:an;v.set([x+nx*A,y+ny*A,-A,b/q,x-nx*Z,y-ny*Z,Z,b/q],j);j+=8};
 // cuánto dobla en cada punto (1/radio, con signo), lo peor entre él y sus vecinos
 const K=X.map((_,i)=>{if(!i||i===TR)return 0;const a=X[i]-X[i-1],b=Y[i]-Y[i-1],c=X[i+1]-X[i],d=Y[i+1]-Y[i];return Math.atan2(a*d-b*c,a*c+b*d)/Math.max(1e-6,Math.min(Math.hypot(a,b),Math.hypot(c,d)))}),cu=i=>{let m=0;for(let j=Math.max(0,i-1);j<=Math.min(TR,i+1);j++)if(Math.abs(K[j])>Math.abs(m))m=K[j];return m};
 let l=Math.hypot(X[1]-X[0],Y[1]-Y[0])||1,ux=(X[1]-X[0])/l,uy=(Y[1]-Y[0])/l;pon(X[0]-ux*9*q,Y[0]-uy*9*q,ux,uy,-9*q);
 for(let i=0;i<=TR;i++){const a=Math.max(0,i-1),b=Math.min(TR,i+1);pon(X[i],Y[i],X[b]-X[a],Y[b]-Y[a],B[i],cu(i))}
 l=Math.hypot(X[TR]-X[TR-1],Y[TR]-Y[TR-1])||1;ux=(X[TR]-X[TR-1])/l;uy=(Y[TR]-Y[TR-1])/l;pon(X[TR]+ux*sobra*q,Y[TR]+uy*sobra*q,ux,uy,B[TR]+sobra*q);return{v,l:B[TR]/q}}

// ---- un bichito. en: dónde va; k: px por medida del estándar (el cuerpo mide 80·k); modo: 'auto' | 'plano' | 'piel'
const vivos=new Set();let rafa=0;const quietud=matchMedia('(prefers-reduced-motion: reduce)');
// un solo reloj para todos, y sólo mientras alguno lo necesita: escondido, fuera de pantalla, con la pestaña oculta o en plano no pide cuadros
function late(ms){rafa=0;if(document.hidden)return;let n=0;for(const v of vivos){if(!v.ver||v.lejos)continue;v._late(ms);if(v.pide)n++}if(n&&!rafa)rafa=requestAnimationFrame(late)}
const anda=()=>{if(!rafa&&!document.hidden&&vivos.size)rafa=requestAnimationFrame(late)};document.addEventListener('visibilitychange',anda);quietud.addEventListener('change',()=>{for(const v of vivos)v.sucio=true});
const cerca=new IntersectionObserver(L=>{for(const e of L){const v=e.target._v;if(!v)continue;v.lejos=!e.isIntersecting;if(!v.lejos)v.sucio=true}},{rootMargin:'160px'});
const rgb=s=>{const m=(s||'').match(/[\d.]+/g);return m&&m.length>2?m.slice(0,3).map(v=>v/255):[1,1,1]},hex=s=>s[0]==='#'?[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255):rgb(s);
class Vivo{
 /* puntas: función que dice dónde está hoy la punta de cada hilo que la página lleva hasta un dato: [{x,y,r,ll}|null ×4], en el mismo plano que lugar(); oculta(sí): la página esconde o muestra sus líneas
    vida: 'sobria' (páginas con plata) · 'plena' (landing, muestrario) · 'no' */
 constructor(en,{modo='auto',forzar=false,siguen=false,umbral=UMBRAL,finPx=1.2,puntas=null,oculta=null,vida='sobria',parpadeo=true,piel='A'}={}){this.V=VAR[piel];
  this.o={modo,forzar,siguen,umbral,finPx,puntas,oculta,vida,parpadeo};this.caja=document.createElement('div');this.caja.setAttribute('aria-hidden','true');this.caja.style.cssText='position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;transform-origin:0 0';this.caja.className='bichito-vivo';
  this.pl=document.createElement('div');this.pl.style.cssText='position:absolute';this.ma=document.createElement('div');this.ma.style.cssText='position:absolute';this.caja.append(this.pl,this.ma);en.append(this.caja);
  this.p={ojos:'abiertos',largos:[1,1,1,1],nudos:[1,1,1,1]};this.x=this.y=0;this.k=1;this.cal=1;this.col={papel:'#ffffff',tinta:'#101614',nudo:'#b9801c',hueco:'#5d5f66'};this.ver=true;this.sucio=true;this.T=0;this.lento=0;
  this.s={L:1,R:1,r:this.V.ojo,fe:0,ri:0,r3:0,mi:0,so:0,ab:0,mx:0,my:0,pre:0,le:0,vl:0,sq:0,vs:0,an:0,va:0,sy:0,vy:0,y:0};this.nuevo=true;this.G=new GESTOS.Gestos(this.V.am);this.vz=0;this.vv=0;this.pro={p:2+3*Math.random(),g:vida==='plena'?5:14};
  // cada hilo: largo, punta, y cómo se dobla (tres ondas, cada vez más chicas y más rápidas)
  this.H=[0,1,2,3].map(i=>({i,n:NI,v:0,tx:0,tv:0,m:[0,0,0],w:[0,0,0],te:.15,ll:1,ap:0,av:0,ch:0,r:RN,px:0,py:0,sig:false,ly:0,lv:0,su:0,sx:0,sy:0,re:[[-1.5,.8,.3],[1.1,-1.0,-.25],[-1.0,-.7,.35],[1.6,.7,-.3]][i],f:[1.13,.91,1.04,.87][i]}));
  vivos.add(this);this.caja._v=this;cerca.observe(this.caja);anda()}
 // cambió algo que se ve: despierta al reloj
 get sucio(){return this._s}
 set sucio(v){this._s=v;if(v&&this.ver&&!this.lejos)anda()}
 // ¿puede y conviene la piel? Con movimiento reducido o muy chico, plano
 get _quiere(){const m=this.o.modo;return m==='piel'||(m!=='plano'&&!quietud.matches&&M.caja.ancho*this.k>=this.o.umbral)}
 get pide(){return this._s||(!quietud.matches&&(this.con||(!!this.piel&&!this.sinPiel&&this._quiere)))}
 // la página dice cómo está; el cuerpo llega con su peso
 pose(p){const q=this.p={ojos:'abiertos',largos:[1,1,1,1],nudos:[1,1,1,1],...p},t=JSON.stringify(q);if(t===this.firma)return;const s=this.s;if(this.antes&&q.ojos!=='cerrados'&&this.antes.ojos!=='cerrados'&&(q.ojos!==this.antes.ojos||q.boca!==this.antes.boca))s.vs-=.5;
  if(this.antes){const d=q.largos.reduce((a,v,i)=>a+v-this.antes.largos[i],0);s.vs-=tope(d,-4,4)*.16;s.va+=d*3;
   // cambió el dato: el nudo lo siente antes de cambiar de cara
   q.nudos.forEach((n,i)=>{if(n!==null&&this.antes.nudos[i]!==null&&n!==this.antes.nudos[i]){this.toca(i,1);this.gesto(n?'festeja':'apena',{s:i<2?-1:1,ya:1,f:1})}});
   // de dormido a despierto no hay salto: primero un ojo, después el otro. Sólo si dormía (la z): las páginas también cierran los ojos para parpadear, cada 3,7 s
   if(this.antes.marca==='z'&&this.antes.ojos==='cerrados'&&q.ojos==='abiertos'&&!q.der)this.gesto('despierta',{ya:1,f:1})}if(q.ojos==='cerrados'&&this.antes?.ojos!=='cerrados')this.ci=this.antes?0:9;this.firma=t;this.antes=q;this.sucio=true}
 lugar(x,y,k){if(k!==this.k)this.sucio=true;if(x!==this.x||y!==this.y)this.sucio=true;this.x=x;this.y=y;this.k=k;this.caja.style.transform=`translate(${x}px,${y}px)`}
 baja(px){this.dy=px;this.sucio=true}
 // le tocaron un nudo (o cambió su dato): se aplasta, vuelve, y el hilo tiembla
 toca(i,f=1){const h=this.H[i];h.av+=9*f;h.ch=Math.min(1,h.ch+.8*f);h.w[1]+=(i%2?1:-1)*70*f;h.w[2]-=50*f;this.sucio=true}
 // mira un punto de la página (mismo plano que lugar()): lo que estás tocando. null: deja de mirar
 mirar(x,y,seg=1.8){if(x!==null&&!this.ve&&!this.G.g&&this.p.ojos!=='cerrados')this.gesto('mira',{s:x<this.x?-1:1,f:1});this.ve=x===null?null:{x,y,t:seg};this.sucio=true}
 // un bulto que sube por adentro del hilo i (la comida): d de 0 a 1 desde la punta hasta el cuerpo; null lo saca
 bulto(i,d,color){this.bu=d===null?null:{i,d,c:color};this.sucio=true}
 // LA VOZ SE ENCHUFA ACÁ. v: volumen de 0 a 1, tantas veces por segundo como se quiera. Si nadie llama por un cuarto de segundo, cierra la boca sola
 habla(v){this.vz=tope(+v||0,0,1);this.vu=performance.now();if(!quietud.matches)this.sucio=true}
 // un gesto por su nombre (están en GESTOS.D). En quieto o en plano no hace nada
 gesto(n,x){if(quietud.matches||!this.con)return false;return this.G.hace(n,x)}
 colores(c){Object.assign(this.col,c);const f=hex(this.col.papel);this.fo=f;this.ti=hex(this.col.tinta);this.claro=f[0]*.3+f[1]*.6+f[2]*.1>.5?1:0;this.sucio=true}
 muestra(v){if(v!==this.ver){this.ver=v;this.caja.style.display=v?'':'none';this.sucio=true;if(!v){this.o.oculta?.(false);this.nuevo=true}else if(this.con)this.o.oculta?.(true)}}
 quita(){vivos.delete(this);cerca.unobserve(this.caja);this.o.oculta?.(false);this.caja.remove();this.piel&&this.piel.gl.getExtension('WEBGL_lose_context')?.loseContext()}
 get conPiel(){return this._quiere&&!!this.piel&&!this.piel.mal&&this.piel.lista()}
 _late(ms){
  if(!this.ver||document.hidden)return;const Q=quietud.matches;if(!this.fo)this.colores({});
  // prende la piel sólo cuando hace falta y sin apurar a la página
  if(!this.piel&&!this.sinPiel&&this._quiere){this.cv=document.createElement('canvas');this.cv.style.cssText='position:absolute;opacity:0;transition:opacity .25s';this.piel=Piel(this.cv,this.o.forzar,this.V.n);if(this.piel)this.caja.prepend(this.cv);else this.sinPiel=true}
  if(this.piel&&this.piel.mal&&!this.sinPiel){this.sinPiel=true;this.cv.style.opacity=0}
  const con=this.conPiel;if(con!==this.con){this.con=con;this.sucio=true;this.nuevo=true;if(this.cv)this.cv.style.opacity=con?1:0;this.pl.style.transition='opacity .25s';this.pl.style.opacity=con?0:1;this.o.oculta?.(con)}
  if(!con){if(this.sucio){this.sucio=false;this._plano()}return}
  this.pun=this.o.puntas?.()||null;const fp=JSON.stringify(this.pun);if(fp!==this.fp){this.fp=fp;this.sucio=true}
  const dt=Math.min(.05,(ms-(this.u||ms-16))/1000),mueve=this.vivez>.02||this.sucio;
  if(Q&&!this.sucio)return;if(!Q&&!mueve&&ms-(this.u||0)<30)return; // quieto, respira a 30 cuadros; cuando hace algo, a todos los que dé el teléfono
  this._cansa(ms);this.u=ms;this.sucio=false;if(!Q)this._vida(dt||.016);this._piel(Q?0:dt||.016,Q)}
 // lo que hace solo: parpadea y, de tanto en tanto, cambia el peso. Mientras un hilo señala una cifra no hace nada que la mueva
 _vida(dt){const v=this.o.vida,r=this.pro,o=this.p.ojos;if(v==='no'||o==='cerrados')return;if(this.o.parpadeo&&(r.p-=dt)<0){r.p=Math.random()<.18?.22:1.6+5.2*Math.random();if(o!=='contentos'&&o!=='mimo')this.G.hace('parpadea')}
  if((r.g-=dt)<0){const ocupa=this.pun?.some(Boolean)||this.vv>.02;r.g=v==='plena'?6+9*Math.random():22+30*Math.random();if(ocupa||o!=='abiertos')return;const L=v==='plena'?['peso','peso','curiosea','suspira','rasca']:['peso','peso','curiosea'];let n;do n=L[Math.random()*L.length|0];while(n===this.G.ult&&n!=='peso');this.G.hace(n)}}
 // si el aparato no llega, primero menos puntos y después el plano
 _cansa(ms){const d=ms-(this.uc||ms);this.uc=ms;if(this.o.forzar||d<=0||d>400)return;this.lento+=((d>45?1:0)-this.lento)*.03;if(this.lento>.6){this.lento=0;if(this.cal>.6)this.cal*=.7;else{this.sinPiel=true;this.o.modo='plano'}this.tam=''}}
 _plano(){const k=this.k,W=M.caja.ancho*k,T=W>=M.trazo.grande.desde?'grande':W>=M.trazo.medio.desde?'medio':'chico',B=bichito(this._e(),{nivel:T,nudos:this.o.siguen?[null,null,null,null]:this.p.nudos}),y0=M.antena.alto+M.trazo[T].linea/2+2+M.caja.alto/2;
  this.pl.innerHTML=svg(B,{...M.colores[this.claro?'claro':'oscuro'],tinta:this.col.tinta});this.pl.firstChild.style.cssText=`display:block;width:${B.w*k}px;height:${B.h*k}px`;this.pl.style.left=-B.w/2*k+'px';this.pl.style.top=-y0*k+(this.dy||0)+'px';if(this.o.siguen)for(const x of M.hilos.x){const h=document.createElement('i');h.style.cssText=`position:absolute;left:${(B.w/2+x)*k-this.o.finPx/2}px;top:${(y0+M.caja.alto/2+4)*k}px;width:${this.o.finPx}px;height:${64/U*k}px;background:${M.colores[this.claro?'claro':'oscuro'].borde}`;this.pl.append(h)}
  this.ma.innerHTML='';this.mk=''}
 _e(){const p=this.p,b={'‿':'sonrie'}[p.boca]||p.boca;return{...p,boca:b}}
 _marca(){const m=this.p.marca||'',k=this.k,f=m+k+this.col.tinta;if(f===this.mk)return;this.mk=f;if(!m){this.ma.innerHTML='';return}const g=M.trazo[M.caja.ancho*k>=M.trazo.grande.desde?'grande':'medio'].linea;
  this.ma.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="${28*k}" height="${28*k}"><path fill="${this.col.tinta}" d="${marca(m,14,14,g)}"/></svg>`;this.ma.firstChild.style.display='block';this.ma.style.left=(M.caja.ancho/2+13-14)*k+'px';this.ma.style.top=(-M.caja.alto/2+1-14)*k+'px'}
 _piel(dt,Q){
  const s=this.s,p=this.p,f=c=>Q||this.nuevo?1:1-Math.pow(1-c,dt*60),va=(n,a,c)=>{s[n]+=(a-s[n])*f(c)};this.T+=dt;const t=Q?1.2:this.T,o=p.ojos,ab=o==='abiertos'||o==='grandes'||o==='atentos',der=p.der||o,g=Q?GESTOS.cero():this.G.paso(dt),dor=o==='cerrados'&&(Q||(this.ci=(this.ci??9)+dt)>.3)/* cerrados de verdad: un parpadeo no mueve el cuerpo */,pun=this.pun||[null,null,null,null];
  // la voz: la boca abre rápido y cierra más despacio, como una boca; el cuerpo acompaña apenas
  const vo=Q||!this.vu||performance.now()-this.vu>250?0:this.vz;this.vv+=(vo-this.vv)*f(vo>this.vv?.55:.22);if(this.vv<.004)this.vv=0;const vv=this.vv;
  const abi=e=>e==='abiertos'||e==='grandes'||e==='atentos'?1:0;va('L',abi(o),.42);va('R',abi(der),.42);const oj=this.V.ojo;if(this.ve&&(this.ve.t-=dt)<0)this.ve=null;const ve=ab&&this.ve?this.ve:null;va('r',o==='grandes'?oj+2.2:o==='atentos'?oj+1.2:oj+(ve?.8:0),.28);va('pre',p.animo==='preocupado'||(o==='grandes'&&p.marca==='!')?1:0,.2);
  va('fe',o==='contentos'?1:0,.24);va('ri',o==='risa'?1:0,.24);va('r3',o==='risa3'?1:0,.24);va('mi',o==='mimo'?1:0,.24);va('so',p.boca==='‿'||p.boca==='sonrie'?1:0,.24);va('ab',p.boca==='O'?8:p.boca==='o'?5.4:0,.28);
  // solo, mira un poco para los costados: nunca queda clavado
  if(!Q&&ab&&!p.mira&&(this.go=(this.go||1)-dt)<0){this.go=1.4+2.8*Math.random();const r=Math.random();this.ox=r<.45?0:(Math.random()*2-1)*3.6;this.oy=r<.45?0:(Math.random()*2-1)*2.4}
  const vx=ve?(ve.x-this.x)/this.k*U:0,vy=ve?-(ve.y-this.y)/this.k*U:0,vd=Math.hypot(vx,vy)+34,mira=ve?17*vx/vd:(p.mira||0)*10.5+(ab&&!p.mira&&!Q?this.ox||0:0),sent=p.largos.every((l,i)=>!l&&p.nudos[i]!==null)&&!this.o.siguen,alto=p.largos.reduce((a,b)=>a+b)/4;va('mx',mira,.24);va('my',ve?13*vy/vd:o==='atentos'?2.4:ab&&!Q?this.oy||0:0,.24);
  // pasos de 1/60 como mucho: con cuadros lentos los resortes no se desbocan
  const N=Math.ceil(dt*60-.01)||1,h=dt/N,res=Q||this.nuevo?(n,v,a)=>{s[n]=a;s[v]=0}:(n,v,a,k,c)=>{for(let j=0;j<N;j++){s[v]+=((a-s[n])*k-s[v]*c)*h;s[n]+=s[v]*h}};
  res('sq','vs',(sent?.06:this.o.siguen?0:tope((1.2-alto)*.030,-.06,.03))+(dor?.20:0)+(ve?-.05:0)-(o==='contentos'?KA.contento.estira:0)+g.sq,this.V.ks,this.V.cs);res('le','vl',tope((ve?vx/vd*1.0:p.mira||0)*.55+(this.ox||0)*.03*(ab?1:0)+g.le,-1.2,1.2),90,12);res('an','va',(dor?1.1:-s.le*.6)+g.an-vv*.5,140,7);res('sy','vy',this.dy||0,520,30);s.y=g.y;
  let mov=Math.abs(s.vs)*2+Math.abs(s.vl)+Math.abs(s.vy)*.05+(dor?0:Math.abs(s.L-abi(o))+Math.abs(s.R-abi(der)))+Math.abs(s.fe-(o==='contentos'?1:0))+Math.abs(s.ri-(o==='risa'?1:0))+Math.abs(s.r3-(o==='risa3'?1:0))+Math.abs(s.mi-(o==='mimo'?1:0))+vv+(this.G.g||this.G.p||(o==='cerrados'&&!dor)?1:0);
  const des=!dor||s.L>.2,re=Q?0:Math.sin(t*(des?1.9:1.05)),k=this.k,q=k/U,ap=tope(s.sq-this.V.re*re*(des?1:1.25)-vv*.030,-.26,.27),chi=1-sua(.38,.72,q); // q: px por medida con piel
  const gi=-s.le*.022+.006*Math.sin(t*.8)*(Q?0:1)+g.gi,cy=(sent?-1.5:0)+s.y,cg=Math.cos(gi),sg=Math.sin(gi),cl=this.claro,cintas=[];let fondo=0,lado=0;
  // ---- los hilos. Cada uno sale de su lugar en la panza y va hasta su punta; el medio llega tarde
  const quieto=Q||this.nuevo,fi=.85/q;for(const H of this.H){const i=H.i,P=pun[i],sig=!!P,xh=XH[i]*(1+.45*ap)/(1-ap),rx=(cg*xh+sg*HB)*q,ry=(-(sg*xh-cg*HB)-cy)*q+s.sy,X=(this.x+rx)/q,ax=quieto||H.X===undefined||Math.abs(X-H.X)>70||!dt?0:tope(((X-H.X)/dt-(H.V||0))/dt,-5000,5000);if(dt)H.V=H.X===undefined||Math.abs(X-H.X)>70?0:tope((X-H.X)/dt,-900,900);H.X=X;
   if(sig!==H.sig){if(sig){H.px=this.x+rx+H.tx*q;H.py=this.y+ry+H.n*q;H.t0=0;if(!quieto)H.w[1]+=(i%2?1:-1)*45;if(!this.G.g||this.G.g.n==='mira')this.gesto('senala',{s:i<2?-1:1,f:1,ya:1})}else{H.n=tope((H.py-this.y-ry)/q,4,220);H.v=0;H.tx=tope((H.px-this.x-rx)/q,-9,9)}H.sig=sig}
   let len,R=RN;const lf=p.nudos[i]===null&&!sig;
   if(sig){H.t0+=dt;R=P.r/q;const D=Math.hypot(P.x-H.px,P.y-H.py);if(quieto||D>160){H.px=P.x;H.py=P.y}else{const c=f(H.t0<.4?.22:.42);H.px+=(P.x-H.px)*c;H.py+=(P.y-H.py)*c;if(D<.08){H.px=P.x;H.py=P.y}else mov+=.05}len=Math.max(4,(H.py-this.y-ry)/q)}
   else{const a=Math.max(M.nudo.radio*1.3,p.largos[i]*NI+g.nl[i])/* recogido, el nudo asoma entero: el hueco tiene que leerse */;if(quieto)H.n=a,H.v=0;else for(let j=0;j<N;j++){H.v+=((a-H.n)*(420-240*sua(40,140,H.n))-H.v*(30-8*sua(40,140,H.n)))*h;H.n=Math.max(3,H.n+H.v*h)}mov+=Math.abs(H.v)*.02;len=H.n;
    // los nudos pesan: cuelgan y se hamacan con lo que hace el cuerpo, y vuelven a su columna
    if(quieto)H.tx=0;else for(let j=0;j<N;j++){H.tv+=(-H.tx*(46+1500/Math.max(14,len))*H.f-H.tv*4.6-ax*.30-s.vl*7-H.v*(i%2?.4:-.4)+Math.sin(t*(.7+i*.13)+i*2)*9+Math.sin(t*(1.31+i*.17)+i)*5)*h;H.tx=tope(H.tx+H.tv*h,-9,9)*Math.min(1,len/14)}}
   H.R=(H.R??R)+(R-(H.R??R))*f(.3);const te=tope((sig?.85:.12)+g.te[i],0,1);H.te+=(te-H.te)*f(.2);
   // las tres ondas: con el hilo flojo son lentas y anchas; tirante, cortas, rápidas, y se apagan solas
   const w1=(6.2+13/Math.sqrt(Math.max(1,len/16)))*(1+1.9*H.te)*H.f;for(let m=0;m<3;m++){const am=Math.min(1,len/50)*(1-.62*H.te)*H.re[m]*(cl?1:1);if(quieto){H.m[m]=am;H.w[m]=0;continue}const K=w1*(m+1),lim=(sig?2.6:7)/(m*1.6+1);for(let j=0;j<N;j++){H.w[m]+=((am-H.m[m])*K*K-H.w[m]*(3.2+4.4*H.te+m*1.5)-ax*(.5/(m+1))*(m%2?-1:1)-s.vs*(i%2?46:-46)*(m===1?1:.2)+Math.sin(t*(.53+.21*m+i*.09)+i*1.7+m)*(m?6:16)*(1-.7*H.te))*h;H.m[m]=tope(H.m[m]+H.w[m]*h,-lim,lim)}mov+=Math.abs(H.w[m])*.004}
   // el nudo: se aplasta y vuelve
   if(quieto)H.ap=H.av=0;else for(let j=0;j<N;j++){H.av+=(-H.ap*380-H.av*13)*h;H.ap=tope(H.ap+H.av*h,-.34,.34)}H.ch*=1-f(.045);const ll=sig?P.ll:lf?H.ll:p.nudos[i];if(sig&&H.lp!==undefined&&H.lp!==ll){this.toca(i,1);this.gesto(ll?'festeja':'apena',{s:i<2?-1:1,ya:1,f:1})}H.lp=ll;H.ll+=(ll-H.ll)*f(.16);mov+=Math.abs(H.av)*.05+Math.abs(ll-H.ll);
   // lo que hace con la punta en un gesto (rascarse, saludar): la lleva al lado del cuerpo
   H.su=sig?0:g.su[i];const su=H.su,dir=i<1.5?-1:1,ex=sig?H.px-this.x:rx+(H.tx+H.n*-gi*.2)*q,ey=sig?H.py-this.y:ry+len*q-(s.sy-H.ly)*.5,gx=rx+g.px[i]*q,gy=ry-g.py[i]*q;H.ly=quieto?s.sy:H.ly+(s.sy-H.ly)*f(.14);
   // levantar la pata es girarla por afuera, con su largo: antes la punta iba en línea recta de abajo a arriba, pasaba pegada a la raíz, el hilo se cerraba en una horquilla más angosta que la gota y la cinta se daba vuelta
   let lx1=0,ly1=0,lx2=0,ly2=0;if(su){const dx=ex-rx,dy=ey-ry,Dx=gx-rx,Dy=gy-ry,a0=Math.atan2(dir*dx,dy),a1=Math.atan2(dir*Dx,Dy),an=a0+(a1-a0)*su,l=Math.hypot(dx,dy)*(1-su)+Math.hypot(Dx,Dy)*su;lx2=dir*l*Math.sin(an);ly2=l*Math.cos(an);lx1=dx/2*(1-su)+dir*(26+g.px[i]*dir*.5)*q*su;ly1=dy/2*(1-su)+30*q*su}
   const mm=H.m,cur=z=>{const e=sig?z*z*(3-2*z)*.6+z*.4:z*z*(1.6-.6*z),b1=mm[0]*Math.sin(PI*z)+mm[1]*Math.sin(2*PI*z)+mm[2]*Math.sin(3*PI*z);let x=rx+(ex-rx)*e+b1*q,y=ry+(ey-ry)*z;if(sig){const u=1-z,dx=ex-rx,ba=Math.min(24*q,.45*Math.hypot(dx,ey-ry)),a1=3*u*u*z,a2=3*u*z*z,a3=z*z*z;x=rx+a2*dx*.5+a3*dx+b1*q;y=ry*(u*u*u)+a1*(ry+ba)+(a2+a3)*ey}if(su){const u=1-z;x=rx+2*u*z*lx1+z*z*lx2+(x-rx-(ex-rx)*z)*(1-su);y=ry+2*u*z*ly1+z*z*ly2+(y-ry-(ey-ry)*z)*(1-su)}{if(!sig){const u=(1-su)*(1-sua(26,64,len));x+=(rx+(ex-rx)*z-x)*u}const b=z*len;x+=sg*b*1.6*Math.exp(-b/9)*q}return[x,y]};
   const an=Math.max(15,H.R+9),C=cinta(cur,q,an,H.R+10,H.R),bu=this.bu&&this.bu.i===i?this.bu:null,bo=bu?[C.l*(1-bu.d),2.6+.8/q]:i===2||i===1?[C.l*(1-0),0]:[0,0];fondo=Math.max(fondo,cur(1)[1]+(H.R+12)*q);for(const z of[.55,.8,1])lado=Math.max(lado,Math.abs(cur(z)[0])+(H.R+9)*q);
   const[r0,r1]=[cur(0),cur(1/TR)],hx=r1[0]-r0[0],hy=r1[1]-r0[1],ti=tope((hy*sg-hx*cg)/Math.max(1e-4,hy*cg+hx*sg),-.7,.7)/* la base del cuerpo, vista desde la pata */;
   if(!cl&&H.ll>.02){const m=H.R+15,[X,Y]=cur(1);cintas.unshift({v:new Float32Array([-m,-m,m,-m,-m,m,m,m].reduce((o,_,j,w)=>(j%2||o.push(X+w[j]*q,Y+w[j+1]*q,w[j],w[j+1]),o),[])),u:{HA:1,RK:H.R,LL:H.ll,CH:H.ch}})}
   cintas.push({v:C.v,u:{HA:0,TI:ti,L:C.l,FI:fi,RK:H.R,LL:H.ll,SE:i+1.37,CH:H.ch,AP:H.ap,BU:bo,CB:bu?hex(bu.c||'#2e8b57').map(v=>v*v*1.6):[0,0,0]}})}
  this.vivez=mov;
  // el lienzo: del ancho del cuerpo y tan alto como haga falta. Crece enseguida y se achica sin apuro
  let dpr=Math.min(3,devicePixelRatio||1)*this.cal;const nec=Math.ceil(Math.max(PISO*q+(this.dy>0?this.dy:0),fondo)/64+.05)*64;if(!this.ab||nec>this.ab){this.ab=nec;this.ba=0}else if(nec<this.ab){this.ba=(this.ba||0)+(dt||.1);if(this.ba>1.5){this.ab=nec;this.ba=0}}else this.ba=0;
  // y se ensancha sólo si levanta un hilo hacia el costado, para que el nudo no quede cortado
  if(lado>(this.lx||LX)*q){this.lx=LX+48;this.la=0}else if(this.lx>LX&&lado<LX*q&&(this.la+=(dt||.1))>1.5)this.lx=LX;const lx=this.lx||LX;
  const cw=Math.ceil(2*lx*q),arr=Math.ceil((ARR+12)*q),ch=arr+Math.min(this.ab,1800);dpr=Math.min(dpr,4000/ch);const tam=[cw,ch,dpr].join();
  if(tam!==this.tam){this.tam=tam;this.cv.width=Math.round(cw*dpr);this.cv.height=Math.round(ch*dpr);this.cv.style.width=cw+'px';this.cv.style.height=ch+'px';this.cv.style.left=-lx*q+'px';this.cv.style.top=-arr+'px'}
  const E=q*dpr/.003913,W=this.cv.width,A=this.cv.height,fe=Math.max(s.fe,g.fe),abr=Math.max(s.ab,g.ab,vv*7.6);
  this.piel.dibuja({org:[lx*q*dpr,A-(arr+s.sy)*dpr],E,t,caja:[0,cy*.003913,gi,1],luz:this.H.map(h=>h.ll),pre:Math.max(s.pre,g.pre),pose:[ap,s.le,s.an+.35*Math.sin(t*1.3)*(Q?0:1),0],chi,ojo:[Math.min(12.5,s.r+g.r+1.3*chi),s.L*g.L*(1-g.fe),s.R*g.R*(1-g.fe),fe],mira:[s.mx+g.mx*(1-Math.min(1,Math.abs(p.mira||0))),s.my+g.my],cara:[Math.max(s.so,g.fe),abr,s.ri,s.mi],ris3:s.r3,moja:.26,panza:(cl?this.V.pa[0]:this.V.pa[1])*(this.pd=(this.pd??1)+((des?1:.40)*(1-.42*Math.max(s.pre,g.pre))*(1+KA.contento.enciende*fe)-(this.pd??1))*f(.08))*(1+this.V.lr*re+.25*g.bu),claro:cl,FO:this.fo,AT:this.V.AT[cl?0:1],CE:this.V.CE[cl?0:1]},
   cintas,{F:[2*dpr/W,2*dpr/A],O:[lx*q,arr],PX:q*dpr},Math.ceil((arr+PISO*q+Math.max(0,s.sy))*dpr));
  this._marca();if(this.p.marca)this.ma.style.transform=`translateY(${(Q?0:Math.sin(t*1.7)*1.6*k+s.sy).toFixed(2)}px)`;this.nuevo=false}
}
const PI=Math.PI,sua=GESTOS.sua;

// ---- las páginas que hoy lo escriben con letras (Portal y Panel): se lee lo mismo que ya escriben y se dibuja en el mismo lugar
const OJO={abiertos:'●●',cerrados:'──',grandes:'◉◉',contentos:'^^',risa:'><',risa3:'≥≤',mimo:'∪∪',atentos:'◕◕'};
function leer(txt){const F=txt.split('\n').map(l=>[...l.padEnd(12)]),cual=(i,c)=>Object.keys(OJO).find(k=>OJO[k][i]===c),r={largos:[],nudos:[]},f0=F.findIndex(l=>l[0]==='╭');if(f0<0||!F[f0+1])return null;
 const en=F[f0+1],d=[0,2,-2,1,-1].find(x=>cual(0,en[3+x])&&cual(1,en[5+x]))??0;r.ojos=cual(0,en[3+d])||'abiertos';const der=cual(1,en[5+d]);if(der&&der!==r.ojos)r.der=der;if('‿oO'.includes(en[4+d]))r.boca=en[4+d];if(d)r.mira=d/2;if('!z~'.includes(F[f0][10]))r.marca=F[f0][10];
 for(const c of[1,3,5,7]){let n=0,l=null;F.forEach((x,i)=>{if(i>f0+1&&'●○'.includes(x[c])){n=i-f0-2;l=x[c]==='●'?1:0}});r.largos.push(n);r.nudos.push(l)}r.f0=f0;return r}
// los hilos largos los sigue llevando la página (.h-l/.h-n al hablarle, .hilo-b/.nudo-b en el inicio): acá sólo se lee hasta dónde llegan, y se esconden mientras los dibuja la piel
function sigue(pre,o={}){const capa=pre.parentNode,cl=n=>capa.getElementsByClassName(n),HL=cl('h-l'),HN=cl('h-n'),HB1=cl('hilo-b'),NB=cl('nudo-b'),HQ=cl('h-q');let sec=false;
 const tr3=e=>{const m=(e.style.transform||'').match(/translate\(([-\d.e]+)px,\s*([-\d.e]+)px\)(?:\s*scale\(([\d.e-]+)\))?/);return m?[+m[1],+m[2],m[3]===undefined?1:+m[3]]:null},ve=(e,v)=>{const x=v?'':'hidden';if(e&&e.style.visibility!==x)e.style.visibility=x};
 const puntas=()=>{const r=[null,null,null,null];for(let i=0;i<4&&i<HL.length;i++){const a=HL[i],b=HN[i];if(sec){ve(a,0);ve(b,0)}if(!b||b.hidden)continue;const m=tr3(b),d=parseFloat(b.style.width)||9;if(m)r[i]={x:m[0]+d/2,y:m[1]+d/2,r:d/2*Math.max(.3,m[2]),ll:b.classList.contains('hueco')?0:1}}
  for(let j=0;j<HB1.length;j++){const a=HB1[j],b=NB[j];if(sec){ve(a,0);ve(b,0)}if(!b||b.hidden)continue;const m=tr3(b);if(!m)continue;const i=tope(Math.round(((m[0]-v.x)/v.k+30)/20),0,3);r[i]={x:m[0],y:m[1],r:b.classList.contains('sin')?.5:(parseFloat(b.style.width)||9)/2,ll:b.classList.contains('hueco')?0:1}}
  // la comida que sube por el hilo: va por adentro
  const c=HQ[0];if(c&&sec){ve(c,0);const m=tr3(c),d=parseFloat(c.style.width)||9,p=r[3];if(m){const y0=v.y+HB*v.k/U,y1=p?p.y:y0+60;v.bulto(3,tope(1-(m[1]+d/2-y0)/Math.max(20,y1-y0),0,1),getComputedStyle(c).backgroundColor);v._q=1}}else if(v._q){v._q=0;v.bulto(3,null)}return r};
 const v=new Vivo(capa,{puntas,oculta:s=>{sec=s;if(!s)for(const L of[HL,HN,HB1,NB,HQ])for(const e of L)ve(e,1)},parpadeo:false,...o}),raiz=document.documentElement;let f0=0;
 // la página dice qué punto suyo se está mirando (el día elegido en la curva, también con el teclado); sin punto, deja de mirarlo
 pre.addEventListener('mira',e=>{const p=e.detail;p?v.mirar(p.x,p.y,1e9):v.mirar(null)});
 // las letras quedan (las miden la apertura de la app y la página, y son la red si esto falla), pero no se ven. Dónde va: lo dice su transform (Panel) o su lugar en el renglón (Portal)
 if(getComputedStyle(capa).position==='static')capa.style.position='relative';
 const ubica=()=>{const t=pre.style.transform,m=t&&t.match(/translate\(([-\d.e]+)px,\s*([-\d.e]+)px\)\s*scale\(([\d.e-]+)\)/);let x,y,k;if(m){x=+m[1];y=+m[2];k=+m[3]}
   else{const e=pre.firstElementChild&&pre.firstElementChild.tagName==='SPAN'?pre.firstElementChild:pre,r=e.getBoundingClientRect(),c=capa.getBoundingClientRect(),p=pre.getBoundingClientRect(),z=getComputedStyle(pre),fs=parseFloat(z.fontSize);if(pre.hidden||!p.width||!fs)return v.muestra(false);k=fs/20;x=r.left-c.left-capa.clientLeft;y=p.top+parseFloat(z.paddingTop)-c.top-capa.clientTop}
   v.muestra(!pre.hidden);v.lugar(x+45*k,y+(24*f0+36)*k,k)},
  lee=()=>{const e=leer(pre.textContent);if(e){f0=e.f0;v.pose(e);ubica();if(pre.style.opacity!=='0')pre.style.opacity='0'}else{v.muestra(false);pre.style.opacity=''}},
  ojea=[new MutationObserver(lee),new MutationObserver(ubica),new ResizeObserver(ubica)];ojea[0].observe(pre,{childList:true,characterData:true,subtree:true});ojea[1].observe(pre,{attributes:true,attributeFilter:['style','hidden','class']});ojea[2].observe(pre);ojea[2].observe(capa);
 const tono=()=>{const c=getComputedStyle(raiz),b=getComputedStyle(document.body),g=n=>c.getPropertyValue(n).trim();const o=/^(transparent|rgba\(.*, ?0\))$/;v.colores({papel:o.test(b.backgroundColor)?(o.test(c.backgroundColor)?'#ffffff':c.backgroundColor):b.backgroundColor,tinta:b.color,nudo:g('--b-ambar')||v.col.nudo,hueco:g('--b-gris')||v.col.hueco})};
 new MutationObserver(tono).observe(raiz,{attributes:true});matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>setTimeout(tono,50));tono();
 toques(v);lee();const q=v.quita.bind(v);v.quita=()=>{for(const o of ojea)o.disconnect();pre.style.opacity='';q()};return v}
// todos los bichitos de letras que haya en la página: los del Portal (.casa) y el del Panel (.capa-b)
function arranca(en=document,o){const r=[];for(const p of en.querySelectorAll('.casa>.bicho,.capa-b>.bicho'))if(!p._bichito)r.push(p._bichito=sigue(p,o));return r}
// el dedo sobre un nudo: lo siente. No cambia lo que hace la página
function toques(v){const f=e=>{if(!v.con||!v.caja.isConnected)return;const b=v.caja.getBoundingClientRect();let mejor=null,d=24;for(const H of v.H){const p=H.sig?[H.px-v.x,H.py-v.y]:[H.X*v.k/U-v.x+H.tx*v.k/U,(HB+H.n)*v.k/U],l=Math.hypot(e.clientX-b.left-p[0],e.clientY-b.top-p[1]);if(l<d){d=l;mejor=H.i}}const cerca=Math.hypot(e.clientX-b.left,e.clientY-b.top);if(cerca<420)v.mirar(v.x+e.clientX-b.left,v.y+e.clientY-b.top);if(mejor!==null)v.toca(mejor,.8)};document.addEventListener('pointerdown',f,{passive:true});const q=v.quita.bind(v);v.quita=()=>{document.removeEventListener('pointerdown',f);q()}}
if(document.currentScript?.hasAttribute('data-sigue')){if(document.readyState==='complete')arranca();else addEventListener('DOMContentLoaded',()=>arranca())}
return{Vivo,sigue,arranca,leer,toques,GESTOS,M,UMBRAL,plano:(e,o,c)=>svg(bichito(e,o),c||M.colores.claro)}})();
