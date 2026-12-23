// voz-local.js — pieza del paquete del ser (estandar/ser/), para las páginas que dicen datos privados (el Portal: saldos).
// Se carga ANTES de ser.js. Deja que la voz del teléfono hable sólo con voces de este equipo (localService === true):
// una voz de red (en Chrome de escritorio, las «Google …») manda el texto a un servidor de afuera para leerlo, y una frase
// con un saldo no puede salir del equipo. El motor (ser5.js) no cambia: lee window.speechSynthesis en cada frase, y acá
// esa entrada queda envuelta.
//   · getVoices() devuelve sólo las voces locales: el ser elige entre ellas, o dice «sin voz» si el idioma no tiene ninguna.
//   · speak(frase): si la frase no trae voz (el motor habla «sólo con el idioma» mientras la lista no llegó) o trae una de red,
//     se le pone la voz local del idioma; si no hay ninguna, la frase no se dice: la envoltura avisa el error
//     «synthesis-unavailable» y el motor la marca «sin voz» (ser5.js, decirA → otra → sinVoz). El texto sigue en pantalla.
// La voz grabada (banco6: tomas del mismo sitio) y los ruiditos (ruido5) no pasan por acá: no salen del equipo.
// El panel publicado no la carga (no dice datos privados): por eso el panel sale del paquete sin cambiar un byte.
(() => {
  'use strict';
  let sx = null;
  try { sx = window.speechSynthesis || null; } catch (e) { sx = null; }
  if (!sx || sx.__vozLocal) return;
  const lg = (l) => String(l || '').toLowerCase().replace(/_/g, '-');
  const locales = () => { let vs = []; try { vs = Array.from(sx.getVoices() || []); } catch (e) { vs = []; } return vs.filter((v) => v && v.localService === true); };
  const delIdioma = (lang) => {
    const l = lg(lang), base = l.split('-')[0], vs = locales().filter((v) => lg(v.lang).split('-')[0] === base);
    return vs.find((v) => lg(v.lang) === l) || vs.find((v) => v.default) || vs[0] || null;
  };
  const negar = (u) => {
    const ev = { error: 'synthesis-unavailable', utterance: u, type: 'error' };
    Promise.resolve().then(() => { try { if (typeof u.onerror === 'function') u.onerror(ev); } catch (e) { /* nada */ } });
  };
  const envuelta = {
    __vozLocal: true,
    getVoices: () => locales(),
    speak: (u) => {
      if (!u) return;
      const v = u.voice && u.voice.localService === true ? u.voice : delIdioma(u.lang || (u.voice && u.voice.lang));
      if (!v) { negar(u); return; }
      try { u.voice = v; } catch (e) { negar(u); return; }
      if (u.voice !== v) { negar(u); return; }
      sx.speak(u);
    },
    cancel: () => sx.cancel(),
    pause: () => sx.pause(),
    resume: () => sx.resume(),
    get speaking() { return sx.speaking; },
    get pending() { return sx.pending; },
    get paused() { return sx.paused; },
    addEventListener: (...a) => sx.addEventListener(...a),
    removeEventListener: (...a) => sx.removeEventListener(...a),
    get onvoiceschanged() { return sx.onvoiceschanged; },
    set onvoiceschanged(f) { sx.onvoiceschanged = f; },
  };
  try { Object.defineProperty(window, 'speechSynthesis', { configurable: true, enumerable: true, get: () => envuelta }); }
  catch (e) { /* si no se puede envolver, el ser se queda sin voz del teléfono: */ try { Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: null }); } catch (e2) { /* nada */ } }
  // si la envoltura no quedó puesta, el ser no habla con la voz del teléfono (nunca con una de red)
  try { if (window.speechSynthesis !== envuelta && window.speechSynthesis !== null) window.SpeechSynthesisUtterance = undefined; } catch (e) { /* nada */ }
})();
