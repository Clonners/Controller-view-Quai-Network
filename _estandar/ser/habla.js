// habla.js — decide qué decir, cómo y cuándo, sin modelo de lenguaje. No toca el sonido: devuelve qué hacer y avisa a la salida.
// salida: { decir(texto, listo), sonar(tipo), cortar(), escribir(texto) }. ahora() en ms. azar() de 0 a 1.
// Reglas: apagada hasta que la persona la prende · nunca dos cosas a la vez · un toque mientras habla la corta · no repite · si no hay nada útil, calla.
const Habla = (() => {
  'use strict';
  const PRIVADO = /0x[0-9a-f]{6,}|\S+@\S+\.\S+|\b(?=\w*\d)(?=\w*[a-z])\w{16,}\b|contraseña|frase semilla|código de|password|seed phrase|recovery phrase|senha|frase-semente|パスワード|シードフレーズ|密码|助记词/i;
  // moldes: los de UN idioma (Moldes.es, Moldes.ja…); llenar: Moldes.llenar; moneda: cómo se escribe en esta página ({QI:'QI',QUAI:'QUAI'} en el Portal, {QI:'Qi',QUAI:'Quai'} en el Panel)
  const crear = ({ moldes, llenar, moneda = { QI: 'QI', QUAI: 'QUAI' }, salida, ahora = () => Date.now(), azar = Math.random, cfg = {} }) => {
    const C = { solas: 2, quieto: 5000, entre: 20000, ...cfg }, E = { on: false, datos: {}, dicho: {}, usadas: {}, textos: [], hablando: null, toque: -1e9, fin: -1e9, solas: 0, vacio: 0, nuevas: new Set() };
    const firma = (k) => JSON.stringify((moldes[k].usa || []).map((d) => E.datos[k][d]));
    const falta = (k) => (moldes[k].usa || []).some((d) => E.datos[k][d] == null || E.datos[k][d] === '');
    const elegir = (k, lista) => {                                   // la variante que hace más tiempo no se usa
      const u = E.usadas[k] = E.usadas[k] || {}, base = lista === moldes[k].igual ? 100 : 0; let mejor = [], m = 1e9;
      lista.forEach((_, i) => { const q = u[base + i] || 0; if (q < m) { m = q; mejor = [i]; } else if (q === m) mejor.push(i); });
      const i = mejor[Math.floor(azar() * mejor.length)]; u[base + i] = (E.n = (E.n || 0) + 1); return lista[i];
    };
    const componer = (k, igual) => llenar(elegir(k, igual && moldes[k].igual ? moldes[k].igual : moldes[k].v), E.datos[k], moneda);   // el número entra tal cual lo escribe la página
    const soltar = (k, texto, sola) => {
      E.dicho[k] = E.datos[k] ? firma(k) : ''; E.nuevas.delete(k); E.textos.push(texto); if (E.textos.length > 12) E.textos.shift(); salida.escribir(texto);
      if (!E.on || PRIVADO.test(texto)) return { hace: 'escribe', k, texto };
      const yo = E.hablando = { k, texto }; salida.decir(texto, () => { if (E.hablando === yo) { E.hablando = null; E.fin = ahora(); } }); return { hace: 'dice', k, texto, sola: !!sola };
    };
    const suena = (tipo) => { if (!E.on || E.hablando) return { hace: 'calla' }; salida.sonar(tipo); return { hace: 'suena', tipo }; };
    const pendientes = () => Object.keys(E.datos).filter((k) => moldes[k] && E.dicho[k] !== firma(k)).sort((a, b) => moldes[b].peso - moldes[a].peso);
    const cortar = (conRuido) => { if (!E.hablando) return false; E.hablando = null; E.fin = ahora(); salida.cortar(); if (conRuido) suena('corta'); return true; };
    const H = {
      E, pendientes,
      prender: (si) => { if (E.on === !!si) return { hace: 'calla' }; if (!si) { cortar(); E.on = false; return { hace: 'calla' }; } E.on = true; return suena('hola'); },
      // d: { molde: {dato: 'texto ya escrito por la página' | null} }. Un molde ausente = de eso no hay nada que contar
      datos: (d) => { for (const k in d) { if (!moldes[k]) continue; const antes = E.datos[k] ? firma(k) : null; E.datos[k] = d[k] || {}; if (antes !== null && antes !== firma(k)) { E.nuevas.add(k); E.vacio = 0; } } for (const k in E.datos) if (!(k in d)) { delete E.datos[k]; delete E.dicho[k]; E.nuevas.delete(k); } },
      tocar: () => {
        E.toque = ahora(); if (cortar(true)) return { hace: 'corta' };
        const p = pendientes(); if (p.length) { E.vacio = 0; const k = p[0]; if (falta(k)) { const r = soltar('sindato', componer('sindato')); E.dicho[k] = firma(k); return r; } return soltar(k, componer(k)); }
        E.vacio++; if (E.vacio === 1) return soltar('nada', componer('nada')); return suena('nada');      // no repite: una vez lo dice, después sólo un «mm»
      },
      // la persona pide un tema puntual: se contesta siempre; si no cambió desde la última vez, lo dice como algo que sigue igual
      pedir: (k) => { E.toque = ahora(); cortar(); if (!E.datos[k] || falta(k)) return soltar('sindato', componer('sindato')); return soltar(k, componer(k, E.dicho[k] === firma(k))); },
      paso: () => {                                                  // se llama cada tanto: ¿vale la pena hablar por su cuenta?
        const t = ahora(); if (E.hablando || !E.on || !E.nuevas.size || t - E.toque < C.quieto || t - E.fin < C.entre) return { hace: 'calla' };
        const k = [...E.nuevas].sort((a, b) => moldes[b].peso - moldes[a].peso)[0];
        if (moldes[k].peso >= 3 && E.solas < C.solas && !falta(k)) { E.solas++; return soltar(k, componer(k), true); }
        E.nuevas.delete(k); E.fin = t; return suena(moldes[k].sonido || 'aviso');         // cambió algo menor: un sonidito, y queda pendiente para cuando lo toquen
      },
      callar: () => (cortar() ? { hace: 'corta' } : { hace: 'calla' }),
    };
    return H;
  };
  return { crear, PRIVADO };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = Habla;
