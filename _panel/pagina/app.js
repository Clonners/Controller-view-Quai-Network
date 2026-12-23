// app.js — le presta el bichito a la entrada de la app instalada (app/app.js, la misma de siempre): su dibujo y el lugar donde va a quedar.
// La entrada busca «.k-pj» y mide ahí. En una visita común no se crea nada.
if(RAIZ.hasAttribute('data-ka-entrada')){const V=window.Ser5,f=V.forma({hilos:[0,1,2,3].map(i=>({tema:'hilo '+i,pie:'lleno'}))}),p={ojos:'abiertos',mira:0,largos:[1,1,1,1]},a=document.createElement('div'),d=document.createElement('span');
 a.className='k-pj k-arte';a.setAttribute('aria-hidden','true');a.append(d);const arte=V.B.arte(V.dibujar(f,p));d.innerHTML=arte.h;d.style.display='inline-block';LIENZO.append(a);
 V.pj={...(V.pj||{}),f,p};V.QUIETO=QUIETO;
 const sigue=()=>{const c=B.caja,px=B.px||12;if(c){Object.assign(a.style,{left:c.x+'px',top:c.y+'px',fontSize:px+'px',lineHeight:1.2*px+'px'})}if(RAIZ.hasAttribute('data-ka-entrada'))requestAnimationFrame(sigue);else setTimeout(()=>a.remove(),3e3)};sigue()}
