// borde.js — una sola cuenta decide dónde se lo ve: en su dato, si está a la vista; si no, agarrado del borde derecho.
// Depende sólo de cuánto bajó la página: mover el dedo despacio, tirar rápido o volver arriba recorren el mismo camino, y en cada altura hay un solo lugar posible.
// Primero sale de costado y recién en el margen baja o sube: así no pasa por encima de los números de la columna.
// Aire: entre él y la última letra de la columna quedan siempre 8 px o más. Si el margen es angosto (celular) se asoma más chico y más afuera; con margen de sobra, del tamaño de siempre.
const ASOMA=()=>{const B_=BORDE(), w=innerWidth; return w>=620?{px:12,x:w-B_,pk:1,cx:w-12}:{px:8.8,x:w-B_+6.1,pk:B_>20?.86:.58,cx:w-(B_>20?9:6)};}; // x: su costado izquierdo · pk y cx: tamaño y centro del punto, cuando está achicado
const FRANJA=0, PY=.46, BORDE=()=>innerWidth<=350?18:24, TECHO=()=>FRANJA+8+(ESC()?66:0), PIE=()=>ESC()?24:84;
const alBorde=m=>{ if(!m||m.fijo) return m; const al=(m.px||12)*4.85, vy=m.y-scrollY, a=TECHO(), b=innerHeight-PIE()-al, sale=Math.max(a-vy,vy-b,0), cruza=innerWidth-BORDE()-m.x+scrollX>90; m.lento=m.lento||12; if(!sale||cruza&&sale<=al*.45) return m; // cruza: su lugar está lejos del borde (app, pasos de un depósito); espera a estar casi tapado y camina, no se queda a mitad de camino encima de un texto
  const b2=innerHeight-PIE()-58, des=a+(b2-a)*PY, pasa=sale>al*.45?1:0, kx=cruza?pasa:B.suave(B.lim(sale/(B.raudo||50),0,1)), ky=cruza?pasa:B.suave(B.lim((sale-50)/140,0,1)), x0=m.x-scrollX, A=ASOMA(), y0=B.lim(vy,a,b), x=x0+(A.x-x0)*kx, px=m.px+(A.px-m.px)*kx, y=y0+(des-y0)*ky; B.largos=null;
  return {x,y,px,fijo:true,lento:12,rango:cruza&&(px=>[a-px*2.23,b+al-px*2.62]),punto:{x:A.cx,y:y+px*2.42,k:A.pk}}; };
