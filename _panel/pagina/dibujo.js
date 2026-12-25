// dibujo.js — prende el dibujo del bichito (_estandar/marca/bichito.js), que va encima de las letras que escribe bichito.js.
// Es un adorno: si falta, no arranca o se rompe después, por donde sea, se lo saca entero, quedan las letras y la página sigue igual.
// A la pieza se entra por dos lados, y los dos van cuidados sin nombrar cada entrada: los métodos de su clase, y lo que ella le deja al navegador para que la llame.
{const falla=e=>{if(!caido){caido=true;console.error(e)}limpia()},cajas=new Set,mira=new Set,corta=new AbortController;let caido=false;
 // la caja queda anotada hasta que quita salga bien: si se rompió mientras se creaba, recién se puede al terminar
 const limpia=()=>{for(const c of $$('.capa-b>.bichito-vivo'))cajas.add(c);for(const c of cajas){try{c._v.quita();cajas.delete(c)}catch(_){}c.remove()}for(const o of mira)o.disconnect();corta.abort();for(const p of $$('.capa-b>.bicho'))p.style.opacity=''},
  // ya caída no hace nada; y lo que estaba a medias cuando cayó, que podía volver a esconder las letras, se limpia al terminar
  cuida=f=>function(...a){if(caido)return;try{return f.apply(this,a)}catch(e){falla(e)}finally{if(caido)limpia()}},
  // mientras corre f, los vigilantes, los avisos y las esperas que deje puestos quedan cuidados, y los que se pueden sacar, anotados
  entra=f=>cuida(function(...a){const W=window,E=EventTarget.prototype,oye=E.addEventListener,espera=W.setTimeout,antes={setTimeout:espera};
   for(const n of['MutationObserver','ResizeObserver','IntersectionObserver']){const O=antes[n]=W[n];W[n]=function(g,o){const v=new O(entra(g),o);mira.add(v);return v}}
   W.setTimeout=(g,...r)=>espera.call(W,entra(g),...r);E.addEventListener=function(t,g,o){return oye.call(this,t,entra(g),{...(typeof o==='object'?o:{capture:!!o}),signal:corta.signal})};
   try{return f.apply(this,a)}finally{Object.assign(W,antes);E.addEventListener=oye}});
 try{const P=BichitoA.Vivo.prototype,D=Object.getOwnPropertyDescriptors(P);
  // todos menos quita, que es con lo que se la saca
  for(const n in D)if(n!=='constructor'&&n!=='quita'){for(const c of['value','get','set'])if(typeof D[n][c]==='function')D[n][c]=cuida(D[n][c]);Object.defineProperty(P,n,D[n])}
  entra(()=>BichitoA.arranca())()}catch(e){falla(e)}}
