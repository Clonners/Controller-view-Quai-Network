// hilo.js — arma una frase con pedazos grabados, eligiendo por CÓMO SUENA la unión y pegando con fundido. Sin modelo de lenguaje, sin red propia.
// Un banco: { l: idioma, v, g, pixel, tomas: [[id, "fichas separadas por espacio", [ms de cada borde; -1 = no se puede cortar], rasgos en base64]] }
// rasgos: 12 bytes por borde: tono izq, tono der (medio semitono sobre 60 Hz; 0 = sin tono), nivel izq, nivel der, nivel en el corte (dB bajo lo fuerte), 7 bandas.
const Hilo = (() => {
  'use strict';
  const R = 24000, NR = 12, PAU = { ',': 1, ':': 1, '.': 1, '?': 1 }, SIL = { ',': 170, ':': 260, '.': 420, '?': 420 };
  // cómo son los números de cada idioma: «c» palabras que son cifra, «y» la que une dos cifras, «u» las que multiplican a la de antes (no se separan de ella),
  // «coma», «mil» y «mill» lo que puede venir detrás del grupo, «qi» cómo se dicen las monedas (el número y su moneda se buscan juntos en una misma toma)
  const lista = (s) => new Set(s.split(' ')), NUM = {
    es: { c: lista('cero un uno una dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiún veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve treinta cuarenta cincuenta sesenta setenta ochenta noventa cien ciento doscientos trescientos cuatrocientos quinientos seiscientos setecientos ochocientos novecientos'), y: 'y', u: lista(''), coma: 'coma', mil: /^mil$/, mill: /^mill/, qi: lista('chi cuái') },
    en: { c: lista('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred'), y: 'and', u: lista('hundred'), coma: 'point', mil: /^thousand$/, mill: /^(m|b)illion$/, qi: lista('chee kwai') },
    pt: { c: lista('zero um uma dois duas três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezesseis dezessete dezoito dezenove vinte trinta quarenta cinquenta sessenta setenta oitenta noventa cem cento duzentos trezentos quatrocentos quinhentos seiscentos setecentos oitocentos novecentos'), y: 'e', u: lista(''), coma: 'vírgula', mil: /^mil$/, mill: /^(m|b)ilh/, qi: lista('tchi cuái') },
    ja: { c: lista('ゼロ レー イチ イッ ニ サン ヨン ヨ ゴ ロク ロッ ナナ ハチ ハッ キュー ク ジュー ジュッ ヒャク ビャク ピャク ヒャッ セン ゼン'), y: '', u: lista('ジュー ジュッ ヒャク ビャク ピャク ヒャッ セン ゼン'), coma: 'テン', mil: /^マン$/, mill: /^オク$/, qi: lista('チー クワイ') },
    zh: { c: lista('零 一 二 两 三 四 五 六 七 八 九 十 百 千'), y: '', u: lista('十 百 千'), coma: '点', mil: /^万$/, mill: /^亿$/, qi: lista('气 快') },
  };
  // en qué lugar del número está esta palabra: «D» si es decimal, más lo que viene al terminar el grupo (mil, coma, pausa, otra palabra)
  const ranura = (f, i, l) => {
    const N = NUM[l] || NUM.es; if (!N.c.has(f[i])) return '';
    let a = i, b = i; const s = (k) => N.c.has(f[k]) || (N.y && f[k] === N.y && N.c.has(f[k - 1]) && N.c.has(f[k + 1]));
    while (a > 0 && s(a - 1)) a--; while (b + 1 < f.length && s(b + 1)) b++;
    const x = f[b + 1]; return (f[a - 1] === N.coma ? 'D' : '') + (x == null || PAU[x] ? (x || '.') : N.mil.test(x) ? 'M' : N.mill.test(x) ? 'L' : x === N.coma ? 'E' : 'u');
  };
  // cuánto cuesta cortar delante de la ficha i además de lo que suene: dentro de «cincuenta y ocho», de «dos cientos» y entre el número y su moneda
  const pegada = (f, i, l, op) => {
    if (!i) return 0; const N = NUM[l] || NUM.es, w = f[i], v = f[i - 1], c = N.c.has(w);
    if (N.y && c && v === N.y && N.c.has(f[i - 2])) return op.y ?? 3;
    if (N.y && w === N.y && N.c.has(v) && N.c.has(f[i + 1])) return op.y ?? 3;
    if (c && N.u.has(w) && N.c.has(v)) return op.y ?? 3;
    if (l === 'ja' && v[v.length - 1] === 'ッ') return op.y ?? 3;                       // «ジュッ | テン»: la consonante se corta en seco
    if (l === 'en' && c && /ty$/.test(v) && N.c.has(v) && !/ty$/.test(w)) return op.dec ?? 1.5;   // «twenty | one» se dice de un tirón
    if (N.qi.has(w) && (N.c.has(v) || N.mil.test(v))) return op.qi ?? 5;
    return 0;
  };
  const remate = (f, i) => { for (; i < f.length; i++) if (f[i] === '.' || f[i] === '?') return f[i]; return '.'; };
  const preparar = (b) => {
    if (b.inv) return b;
    b.inv = new Map(); b.oc = [];
    b.tomas.forEach((T, n) => {
      const f = T[1].split(' '), raw = typeof atob === 'function' ? atob(T[3]) : Buffer.from(T[3], 'base64').toString('latin1'), r = new Uint8Array(raw.length); for (let i = 0; i < r.length; i++) r[i] = raw.charCodeAt(i);
      T.f = f; T.r = r; T.o = b.oc.length;
      f.forEach((w, p) => { const o = { k: b.oc.length, n, p, w, ran: ranura(f, p, b.l), rem: remate(f, p), a: f[p - 1], d: f[p + 1] }; b.oc.push(o); let l = b.inv.get(w); if (!l) b.inv.set(w, l = []); l.push(o); });
    });
    return b;
  };
  const clasePausa = (a, b) => a === b ? 0 : (a === '?' || b === '?') ? 1.5 : (a === '.' || b === '.') ? 0.8 : 0.2;
  const vecino = (a, b, despues) => {           // lo que había al lado en la grabación contra lo que habrá
    if (a === b) return 0; a = a || '.'; b = b || '.'; if (a === b) return 0;
    const pa = PAU[a], pb = PAU[b]; if (pa && pb) return (despues ? 1 : 0.4) * clasePausa(a, b);
    if (pa || pb) return despues ? 1.3 : 0.7;
    return despues ? (a[0] === b[0] ? 0.08 : 0.35) : (a[a.length - 1] === b[b.length - 1] ? 0.08 : 0.3);
  };
  // costo de cortar la toma A en el borde ia y seguir con la toma B desde el borde ib: se comparan los dos bordes, de los dos lados
  const union = (A, ia, B, ib, pausa) => {
    const x = A.r, y = B.r, i = ia * NR, j = ib * NR; let c = pausa ? 0.35 : 1;
    if (!pausa) {
      let t = 0; for (let k = 0; k < 2; k++) if (x[i + k] && y[j + k]) t += Math.min(12, Math.abs(x[i + k] - y[j + k])) * 0.5; c += t * 0.14;
      c += (Math.min(12, Math.abs(x[i + 2] - y[j + 2])) + Math.min(12, Math.abs(x[i + 3] - y[j + 3]))) * 0.03;
      let m = 0; for (let k = 5; k < 12; k++) m += Math.abs(x[i + k] - y[j + k]); c += Math.min(20, m / 7) * 0.05;
      c += (Math.max(0, 24 - x[i + 4]) + Math.max(0, 24 - y[j + 4])) / 48 * 1.2;
    } else c += (Math.max(0, 20 - x[i + 4]) + Math.max(0, 20 - y[j + 4])) / 40;
    return c;
  };
  const plan = (fichas, b, op = {}) => {
    preparar(b); const n = fichas.length, K = op.haz || 48, faltan = [], cap = []; let ant = [{ c: 0, o: null, v: null }];
    for (let i = 0; i < n; i++) {
      const w = fichas[i], lista = b.inv.get(w) || [], pega = pegada(fichas, i, b.l, op); let ran = ranura(fichas, i, b.l), rem = remate(fichas, i), cerca = 0; for (let k = i; k < n && fichas[k] !== '.' && fichas[k] !== '?'; k++) cerca++;
      const col = []; ant.sort((p, q) => p.c - q.c); const haz = ant.slice(0, K), seg = new Map(); for (const s of ant) if (s.o) seg.set(s.o.k + 1, s);
      for (const o of lista) {
        const T = b.tomas[o.n], corta0 = T[2][o.p] >= 0;
        let t = (ran === o.ran ? 0 : 0.7) + (rem === o.rem ? 0 : cerca < 5 ? 0.7 : 0.15), mc = 1e9, mv = null;
        const s = o.p ? seg.get(o.k) : null; if (s && s.o.n === o.n) { mc = s.c; mv = s; }
        if (corta0) {
          const e = vecino(o.a, fichas[i - 1], false) + pega;
          for (const q of haz) {
            if (!q.o) { const c = q.c + e; if (c < mc) { mc = c; mv = q; } continue; }
            if (q.c + e + 0.35 >= mc) break;
            const A = b.tomas[q.o.n]; if (A[2][q.o.p + 1] < 0) continue;
            const c = q.c + e + vecino(q.o.d, w, true) + (q.o.n === o.n ? 0 : 0.08) + union(A, q.o.p + 1, T, o.p, PAU[w] || PAU[q.o.w]);
            if (c < mc) { mc = c; mv = q; }
          }
        }
        if (mv) { let c = mc + t; if (i === n - 1) { if (T[2][o.p + 1] < 0) continue; c += vecino(o.d, undefined, true); } col.push({ c, o, v: mv }); }
      }
      if (!col.length) { if (PAU[w]) { ant.forEach((s) => col.push({ c: s.c + 1, o: s.o, v: s, sil: w })); } else { faltan.push(w); return { ok: false, faltan, piezas: [] }; } }
      else if (PAU[w]) { const m = ant.filter((s) => s.o && b.tomas[s.o.n][2][s.o.p + 1] >= 0)[0]; if (m && !op.sinSil) col.push({ c: m.c + 1.6 + vecino(m.o.d, w, true), o: m.o, v: m, sil: w }); }
      ant = col;
    }
    ant.sort((p, q) => p.c - q.c); const cam = []; for (let s = ant[0]; s && s.v; s = s.v) cam.unshift(s);
    const piezas = []; cam.forEach((s, i) => {
      if (s.sil) { piezas.push({ sil: SIL[s.sil], i, j: 1 }); return; }
      const u = piezas[piezas.length - 1]; if (u && !u.sil && u.n === s.o.n && u.p + u.j === s.o.p) { u.j++; return; }
      piezas.push({ n: s.o.n, a: b.tomas[s.o.n][0], p: s.o.p, j: 1, i });
    });
    return { ok: true, faltan, piezas, costo: +ant[0].c.toFixed(2), pedazos: piezas.filter((x) => x.a).length, tomas: [...new Set(piezas.filter((x) => x.a).map((x) => x.a))] };
  };
  const clic = (c) => { let m = 0, j = 0; for (let i = 0, f = Math.min(c.length, 0.15 * R); i < f; i++) { const v = Math.abs(c[i]); if (v > m) { m = v; j = i; } } return j; };
  const rms = (x, a, b) => { a = Math.max(0, a | 0); b = Math.min(x.length, b | 0); let s = 0; for (let i = a; i < b; i++) s += x[i] * x[i]; return Math.sqrt(s / Math.max(1, b - a)) + 1e-6; };
  // une: devuelve la frase entera en una sola tira de muestras, y cuándo suena cada ficha. audio(id) = muestras de la toma a 24 kHz
  const unir = (pl, b, audio, op = {}) => {
    preparar(b); const CUR = Math.round(0.14 * R), FUN = Math.round((op.fun || 0.016) * R), LAG = Math.round(0.007 * R), P = pl.piezas, trozos = [];
    const tono = (z, borde, lado) => z.a ? b.tomas[z.n].r[borde * NR + lado] * 0.5 : 0;
    P.forEach((z, k) => {
      if (z.sil) { trozos.push({ z, sil: Math.round(z.sil * R / 1000) }); return; }
      const T = b.tomas[z.n], c = audio(z.a), t0 = clic(c), a = t0 + T[2][z.p] * R / 1000, h = t0 + T[2][z.p + z.j] * R / 1000;
      trozos.push({ z, c, t0, a, h, dA: 0, dH: 0, gA: 1, gH: 1 });
    });
    const uniones = [];
    for (let k = 1; k < trozos.length; k++) {
      const A = trozos[k - 1], B = trozos[k]; if (A.sil || B.sil) continue;
      const wa = b.tomas[A.z.n].f[A.z.p + A.z.j - 1], wb = b.tomas[B.z.n].f[B.z.p], pausa = PAU[wa] || PAU[wb];
      const W = Math.round(0.012 * R); let mj = -2, ml = 0;   // corrimiento que mejor hace coincidir las dos ondas
      for (let l = -LAG; l <= LAG; l += 2) { let xy = 0, xx = 1e-9, yy = 1e-9; for (let i = -W; i < W; i += 2) { const u = A.c[(A.h + i) | 0] || 0, v = B.c[(B.a + l + i) | 0] || 0; xy += u * v; xx += u * u; yy += v * v; } const q = xy / Math.sqrt(xx * yy) - Math.abs(l) / LAG * 0.08; if (q > mj) { mj = q; ml = l; } }
      B.a += ml; B.cor = mj;
      if (!pausa && !op.crudo) {
        const ia = A.z.p + A.z.j, ib = B.z.p; let s = 0, m = 0;
        for (let l = 0; l < 2; l++) { const x = tono(A.z, ia, l), y = tono(B.z, ib, l); if (x && y) { s += y - x; m++; } }
        if (m) { const d = Math.max(-2.4, Math.min(2.4, s / m)); A.dH = d / 2; B.dA = -d / 2; }
      }
    }
    let out = new Float32Array(R * 4), o = 0; const pal = [], pide = (n) => { if (n > out.length) { const v = new Float32Array(n * 2); v.set(out); out = v; } };
    trozos.forEach((q, k) => {
      if (q.sil) { pide(o + q.sil); pal.push({ i: q.z.i, a: o / R, h: (o + q.sil) / R }); o += q.sil; return; }
      const con = k > 0 && !trozos[k - 1].sil, sig = k + 1 < trozos.length && !trozos[k + 1].sil, F = con ? FUN : Math.round(0.006 * R), ini = q.a - F / 2, fin = q.h + (sig ? FUN / 2 : 0), i0 = con ? o - F : o, marcas = [];
      const T = b.tomas[q.z.n]; let pos = ini, w = i0, mk = 0; const bor = []; for (let j = 0; j <= q.z.j; j++) { const v = T[2][q.z.p + j]; bor.push(v < 0 ? null : q.t0 + v * R / 1000); }
      while (pos < fin) {
        if (w + 1 > out.length) pide(w + 1);
        const x = Math.floor(pos), fr = pos - x, e = pos - q.a, r = q.h - pos;
        const p0 = q.c[x - 1] || 0, p1 = q.c[x] || 0, p2 = q.c[x + 1] || 0, p3 = q.c[x + 2] || 0;
        let v = p1 + 0.5 * fr * (p2 - p0 + fr * (2 * p0 - 5 * p1 + 4 * p2 - p3 + fr * (3 * (p1 - p2) + p3 - p0)));
        const ua = e < CUR ? 0.5 + 0.5 * Math.cos(Math.PI * Math.max(0, e) / CUR) : 0, uh = r < CUR ? 0.5 + 0.5 * Math.cos(Math.PI * Math.max(0, r) / CUR) : 0;
        v *= (1 + (q.gA - 1) * ua) * (1 + (q.gH - 1) * uh);
        const d = w - i0; if (d < F) { const s = d / F; v *= s; if (con) v += out[w] * (1 - s); }
        if (!sig && fin - pos < 240) v *= (fin - pos) / 240;
        while (mk < bor.length && (bor[mk] == null || pos >= bor[mk])) { marcas.push(bor[mk] == null ? null : w); mk++; }
        out[w++] = v; pos += 2 ** ((q.dA * ua + q.dH * uh) / 12);
      }
      while (marcas.length <= q.z.j) marcas.push(w); if (con) uniones.push(i0 / R + F / 2 / R);
      for (let j = 0; j < q.z.j; j++) { let y = j + 1; while (marcas[y] == null) y++; const x = marcas[j] == null ? null : marcas[j] / R; pal.push({ i: q.z.i + j, a: x == null ? pal[pal.length - 1].h : x, h: x == null || marcas[j + 1] == null ? ((x == null ? pal[pal.length - 1].h : x) + ((marcas[y] / R) - (x == null ? pal[pal.length - 1].h : x)) / (y - j)) : marcas[y] / R }); }
      o = w;
    });
    let pcm = out.slice(0, o); if (b.pixel) pcm = (op.pixelar || Pixel.pixelar)(pcm, 10 ** ((b.g || 0) / 20));
    let m = 0; for (let i = 0; i < pcm.length; i++) m = Math.max(m, Math.abs(pcm[i])); if (m > 0.97) for (let i = 0; i < pcm.length; i++) pcm[i] *= 0.97 / m;
    return { pcm, R, fichas: pal, uniones };
  };
  // volumen de 0 a 1 cada 20 ms: con esto se mueve la boca
  const sobre = (pcm, hz = R, paso = 0.02) => { const v = Math.round(hz * paso), n = Math.ceil(pcm.length / v), e = new Float32Array(n); let m = 1e-6; for (let k = 0; k < n; k++) { e[k] = rms(pcm, k * v, k * v + v); m = Math.max(m, e[k]); } for (let k = 0; k < n; k++) e[k] = Math.min(1, Math.pow(e[k] / m, 0.7) * 1.1) * (e[k] / m > 0.03 ? 1 : 0); return e; };
  return { R, NR, PAU, NUM, ranura, pegada, preparar, plan, unir, clic, rms, sobre };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = Hilo;
