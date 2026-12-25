// pixel.js — el timbre de 8 bits, aplicado al final sobre la frase ya unida. Es la misma cuenta que hacía ffmpeg al grabar:
//   acrusher=bits=6:mode=log:aa=1:samples=4:mix=0.65 , lowpass=f=7000   (24 kHz)
const Pixel = (() => {
  'use strict';
  const S = Math.sqrt((2 ** 6 - 1) / 2), S2 = S * S, MIX = 0.65;
  const nivel = (k) => Math.exp(k / S - S);
  const bits = (v) => {
    if (!v) return 0;
    const s = v < 0 ? -1 : 1, a = Math.abs(v), y = S * Math.log(a) + S2, k = Math.round(y), d = Math.abs(y - k), f = 0.5 * (Math.sin(Math.PI * d - Math.PI / 2) + 1), b = nivel(k);
    const q = y > k ? b + (nivel(k + 1) - b) * f : b - (b - nivel(k - 1)) * f;
    return s * (q + (a - q) * MIX);
  };
  // x: muestras a 24 kHz; g: ganancia con que se guardó el banco (se pixela al nivel original, como al grabar)
  const pixelar = (x, g = 1, R = 24000) => {
    const y = new Float32Array(x.length); let h = 0;
    const w = 2 * Math.PI * 7000 / R, c = Math.cos(w), al = Math.sin(w) / (2 * 0.707), a0 = 1 + al, b0 = (1 - c) / 2 / a0, b1 = (1 - c) / a0, a1 = -2 * c / a0, a2 = (1 - al) / a0;
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < x.length; i++) {
      const v = x[i] / g; if (i % 4 === 3) h = v;
      const e = bits(h * MIX + v * (1 - MIX)), o = b0 * e + b1 * x1 + b0 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = e; y2 = y1; y1 = o; y[i] = o * g;
    }
    return y;
  };
  return { pixelar };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = Pixel;
