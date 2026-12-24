// dibujo.js — prende el dibujo del bichito (_estandar/marca/bichito.js), que va encima de las letras que escribe bichito.js.
// Es un adorno: si falta, no arranca o se rompe después, se lo saca, quedan las letras y la página sigue igual.
{const falla=(e,v)=>{console.error(e);try{v&&v.quita()}catch(_){}for(const p of $$('.capa-b>.bicho'))p.style.opacity=''};
 try{for(const v of BichitoA.arranca()){const cuadro=v._late;if(typeof cuadro!=='function')throw Error('la pieza cambió: no tiene _late');v._late=ms=>{try{cuadro.call(v,ms)}catch(e){falla(e,v)}}}}catch(e){falla(e)}}
