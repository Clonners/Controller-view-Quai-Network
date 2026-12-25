// voz-grabada.js — pieza del paquete del ser: la voz grabada del bichito. Baja el banco, dice si puede con una frase y la hace sonar.
// Se carga antes de la página que la usa; con la voz apagada no pide nada: ni el motor (hilo, pixel), ni el índice, ni una toma.
// LO QUE SE LE PIDE AL SERVIDOR NO DEPENDE DEL DATO. Al prenderla se baja el banco ENTERO, un solo archivo con todas las tomas (voz/es.bin):
// la dirección es la misma para cualquier saldo, signo o estado de la cuenta, y ninguna frase pide nada. La frase se arma acá, en el aparato.
// Mientras el banco no esté entero, o si algo falla, la página sigue con la voz del aparato (voz-local.js).
// Si la bajada se corta la retoma un cambio de estado (volvió internet, otra página, prenderla de nuevo): no hay reloj ni reintentos.
const VozGrabada = (() => {
  'use strict';
  const HZ = 24000;
  // el archivo: 4 bytes con el largo del índice, el índice (JSON), y las tomas pegadas en el orden del índice. Lo arma medidores/empacar-voz.mjs
  const abrir = (buf) => {
    const n = new DataView(buf).getUint32(0, true), b = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), de = new Map(); let p = 4 + n;
    for (const T of b.tomas) { de.set(T[0], [p, T[4], T[2]]); p += T[4]; }
    if (p !== buf.byteLength) throw new Error('banco incompleto');
    return { b, de, buf };
  };
  // motor: direcciones de hilo.js y pixel.js, en ese orden (y habla.js, si la página toma de ahí qué es privado); banco: la de voz/<idioma>.bin; fichas: texto → palabras (Decir6.fichas)
  // prendida: () => ¿la persona tiene la voz prendida ahora? Se pregunta cada vez: pudo apagarla en otra página
  // privado: qué texto no se dice nunca (dirección, correo, clave larga). Lo define la página, una sola vez, para las dos voces
  const crear = ({ motor, banco, fichas, prendida, privado }) => {
    let corte = null, listo = null, ctx = null;
    const hay = new Map(), Contexto = window.AudioContext || window.webkitAudioContext, Aparte = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const guion = (u) => {                                                               // cada uno entra una sola vez, también si se apaga y se prende mientras llega
      if (!hay.has(u)) hay.set(u, new Promise((si, no) => {
        const s = document.createElement('script'); s.src = u; s.referrerPolicy = 'no-referrer'; s.onload = si; s.onerror = () => { s.remove(); hay.delete(u); no(new Error('motor')); }; document.head.append(s);
      }));
      return hay.get(u);
    };
    async function baja() {
      if (!prendida() || listo || corte || !Contexto || !Aparte || navigator.onLine === false) return;
      const c = corte = new AbortController();
      try {
        for (const u of motor) { await guion(u); if (c.signal.aborted) return; }
        const r = await fetch(banco, { signal: c.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
        if (!r.ok) return;
        const x = abrir(await r.arrayBuffer()); if (!c.signal.aborted) listo = x;
      } catch (_) { /* cortada: sigue la voz del aparato */ } finally { if (corte === c) corte = null; }
    }
    addEventListener('online', baja);
    addEventListener('pageshow', (e) => { if (e.persisted) baja(); });
    const toma = async (id) => {
      const [a, n, bordes] = listo.de.get(id), x = await new Aparte(1, 1, HZ).decodeAudioData(listo.buf.slice(a, a + n)), c = x.getChannelData(0), t0 = Hilo.clic(c);
      if (!c[t0] || c.length < t0 + (Math.max(...bordes) - 1) * HZ / 1000) throw new Error('toma rota');   // muda o cortada. Los bordes vienen redondeados al milisegundo: hasta uno de más no es una toma rota
      return c;
    };
    return {
      prende: baja,                                                                     // al prenderla, y al abrir cada página con la voz prendida
      apaga: () => { if (corte) { corte.abort(); corte = null; } },      // lo que ya bajó entero queda; lo que estaba a medias se corta
      // cómo se arma esta frase con el banco, o null: falta el banco, falta una palabra, o trae algo que no se dice (dirección, correo, clave)
      puede: (texto) => {
        try { if (!listo || privado.test(texto)) return null; const p = Hilo.plan(fichas(texto.replace(/\u00a0/g, ' ')), listo.b); return p.ok ? p : null; } catch (_) { return null; }
      },
      // la dice. Se llama desde el toque de la persona (los teléfonos no dejan sonar de otro modo). empieza(segundos), termina() o falla(): uno de los dos últimos, una vez
      di: (plan, { empieza, termina, falla }) => {
        let viva = true, nodo = null; const quieta = () => { if (ctx) ctx.suspend().catch(() => {}); };
        const suena = async () => {
          ctx = ctx || new Contexto(); const anda = ctx.resume(), id = plan.tomas, son = await Promise.all([anda, ...id.map(toma)]); if (!viva) return;
          const de = new Map(id.map((k, i) => [k, son[i + 1]])), { pcm } = Hilo.unir(plan, listo.b, (k) => de.get(k)), a = ctx.createBuffer(1, pcm.length, HZ);
          a.getChannelData(0).set(pcm); nodo = ctx.createBufferSource(); nodo.buffer = a; nodo.connect(ctx.destination);
          nodo.onended = () => { if (viva) { viva = false; quieta(); termina(); } }; nodo.start(); empieza(a.duration);
        };
        suena().catch(() => { if (viva) { viva = false; quieta(); falla(); } });
        return { calla: () => { if (!viva) return; viva = false; if (nodo) nodo.stop(); quieta(); } };
      },
    };
  };
  return { abrir, crear };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = VozGrabada;
