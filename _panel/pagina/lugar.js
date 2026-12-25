// lugar.js — dónde vive en el Panel: arriba de la punta de la curva, atado a ella por su última pata, como en el Portal. Con tu nodo guardado, al lado de tus mineros.
// La línea llega hasta el borde y el dibujo le deja arriba el aire justo: quieto no tapa nada. Se mueve sólo si algo lo llama: un número que tocaste, un dato que cambió o la página que se corre.
let vuelve,alLado,recorre;
{B.sinMarca=true;const C=Curva;let hueco=null,suelto=null,yv=null,punta=null;
 const doc=(e,x,y)=>{const r=e.getBoundingClientRect();return{x:r.left+scrollX+x,y:r.top+scrollY+y}};
 // 12 en el teléfono (48 px de cuerpo) y 20 en la computadora (80 px). raiz: de su borde de arriba al de abajo, de donde salen los hilos · nudo: hasta el centro de los nudos · paso: hasta donde no pisa la línea cuando camina · pata: de su costado izquierdo al centro del último
 const MED=()=>{const px=ESC()?20:12;return{px,raiz:px*3,nudo:px*4.2,paso:px*4.8+C.radio,pata:px*3.75}};
 const enCurva=()=>{if(!C._g||!G.offsetParent)return null;const p=C._g.fin,o=doc(G,0,0),M=MED(),y=p.pie-(B.camina?M.paso:M.nudo);yv=yv==null||QUIETO||Math.abs(y-yv)<.6?y:yv+(y-yv)*.35;const x=o.x+p.x-M.pata;punta={x:o.x+p.x,y:o.y+p.y,m:M};B.largos=[0,0,0,1];return{x,y:o.y+yv,px:M.px}};
 const enCasa=k=>{const e=$(`.casa[data-casa=${k}]`);if(!e)return null;const r=e.getBoundingClientRect();return r.width?{x:r.left+scrollX,y:r.top+scrollY+2,px:12,sienta:1}:null};
 const enNodo=()=>!!E.mia,base=()=>enNodo()?enCasa('mineria'):D.dex.est==='no'?enCasa('sinmercado'):enCurva();
 // Lo que la pieza le pregunta: cuánto aire dejarle y si la punta es un dato comprobado (si no, el nudo va hueco)
 C.sitio=()=>{const M=MED();return enNodo()?null:{izq:M.pata,alto:M.paso}};C.lleno=()=>!!(C.lista()&&B.nudos[0]);
 const lugar=()=>{if(suelto)return{x:suelto.x,y:suelto.y,px:12,fijo:true,lento:26,directo:1};B.largos=null;punta=null;const en=hueco&&B.hueco()===hueco,m=en?B.lugarEn(hueco.e)():base();if(!m)return null;return alBorde(m)};
 const aqui=o=>{o.sin=1;o.queda=1};
 // Lo de la curva y lo que está arriba de ella se abre abajo del dibujo, y él se queda en la punta. Lo demás lo cuenta desde el mensaje
 B.antes=o=>{if(B.fijo||enNodo())return;if(o.tras.id==='rango')aqui(o);else if(o.de&&/^(precio|usd|dia)$/.test(o.de.id)){aqui(o);o.tras=$('#rango')}};
 B.alHablar=H=>{B.miraCasa=B.mira=-1;hueco=H.queda?null:H;B.a(lugar,{luego:H.escribe})};
 // Si para llegar tiene que cruzar un número, mientras lo cruza no se lo ve: primero el dato
 const cruza=()=>{if(!B.sigue||!B.pos)return false;const f=B.fijo,x=B.pos.x-(f?0:scrollX),y=B.pos.y-(f?0:scrollY),k=B.pos.px/12;for(const e of $$('main .num[data-x],main .fila[data-x] b')){if(!e.offsetParent)continue;const r=e.getBoundingClientRect();if(r.width&&r.right>x-12&&r.left<x+55*k+12&&r.bottom>y-6&&r.top<y+58*k+6)return true}return false};
 // Un solo trazo: el hilo de la última pata baja hasta la punta, tan largo como haga falta, y de ahí sale la línea. Al recorrerla el nudo se va al día elegido y el hilo se queda
 const HI=document.createElement('i'),NU=document.createElement('i');HI.className='hilo-b';NU.className='nudo-b';HI.hidden=NU.hidden=true;B.capa.append(HI,NU);let mir='';
 const ata=()=>{const p=punta,l=p&&B.pos?p.y-(B.pos.y+p.m.raiz):0,si=!!(p&&B.pos&&!B.fijo&&!B.viaje&&Math.abs(B.pos.x+p.m.pata-p.x)<1&&l>2&&Math.abs(B.pos.px-p.m.px)<.4);
  B.atado=si;HI.hidden=NU.hidden=!si;G.classList.toggle('atada',si);const s=C.sel;
  if(si){const r=C.radio-1;NU.style.width=NU.style.height=2*r+'px';NU.style.margin=-r+'px';NU.style.transform=`translate(${p.x}px,${p.y}px)`;HI.style.height=l+'px';HI.style.transform=`translate(${p.x}px,${p.y-l}px)`;NU.className='nudo-b'+(C.lleno()?'':' hueco')+(s!=null?' sin':'')}
  // los ojos van con el punto elegido, también con el teclado
  let q='';if(s!=null&&C._g&&!B.fijo){const o=doc(G,0,0),x=C._g.ml+(C._g.fin.x-C._g.ml)*C._g.kt(s),y=C._g.alt(x);q=[o.x+x,o.y+y].map(Math.round).join();if(q!==mir){B.miraFija=1;B.mira=C._g.fin.x-x>B.caja.w?-1:-.5}}
  if(q!==mir){const v=q&&q.split(',');if(!q){B.miraFija=null;B.mira=B.miraCasa||0}mir=q;B.capa.firstChild.dispatchEvent(new CustomEvent('mira',{detail:v?{x:+v[0],y:+v[1]}:null}))}};
 const bt=B.boton;B.cada=()=>{B.capa.classList.toggle('cruza',cruza());bt.style.touchAction=B.fijo?'none':'pan-y';ata()};
 vuelve=()=>{hueco=suelto=null;B.miraCasa=B.mira=enNodo()?0:-1;B.a(lugar)};B.alCallar=vuelve;
 // Recorre la curva: se mueve el punto, él se queda en la punta. Si la persona la toca, manda la persona
 recorre=(de,dur,fin)=>{if(QUIETO||!C._g||!C.lista())return fin&&fin();const va=x=>{if(C.en)return;C.sel=x<1?C._g.t(x):null;grafico()};B.anima(dur,k=>va(de+(1-de)*k),()=>{va(1);fin&&fin()})};
 // Desde el borde se lo puede arrastrar hasta un número; sobre la curva, arrastrarlo es mirar otro día
 const barra=document.createElement('div');barra.className='suelta';barra.hidden=true;barra.setAttribute('aria-hidden','true');LIENZO.append(barra);let p0=null,mov=0,ap=null;
 const apunta=el=>{if(el===ap)return;ap&&ap.classList.remove('apunta');ap=el;ap&&ap.classList.add('apunta');barra.textContent=T(el?'b.suelta':'b.lleva')};
 const cerca=(x,y)=>{let el=null,d=34;for(const e of $$('[data-x]')){if(!e.offsetParent)continue;const r=zona(e).getBoundingClientRect();if(!r.width)continue;const q=Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));if(q<d){d=q;el=e}}return el};
 bt.addEventListener('pointerdown',e=>{p0={x:e.clientX,y:e.clientY,f:B.fijo};mov=0;try{bt.setPointerCapture(e.pointerId)}catch(_){}});
 bt.addEventListener('pointermove',e=>{if(!p0)return;const dx=e.clientX-p0.x,dy=e.clientY-p0.y;if(p0.f){if(!mov&&Math.hypot(dx,dy)>7){mov=1;if(B.hueco())B.cierra(true);barra.hidden=false;ap=undefined;apunta(null)}if(mov){suelto={x:e.clientX-27,y:Math.max(FRANJA,e.clientY-74)};apunta(cerca(e.clientX,e.clientY-3))}return}
  if(!mov&&Math.abs(dx)>7&&!hueco&&!enNodo()&&C.lista()){mov=1;if(B.hueco())B.cierra(true)}if(mov)C.pon(e.clientX,1)});
 const fin=e=>{const el=ap,f=p0&&p0.f&&mov;if(mov&&!f)C.pon();p0=null;setTimeout(()=>mov=0,30);if(f){suelto=null;barra.hidden=true;apunta(null);e.type==='pointerup'&&el?explicaEl(el):B.a(lugar)}};bt.addEventListener('pointerup',fin);bt.addEventListener('pointercancel',fin);
 alLado=()=>{const cy=B.pos.y-(B.fijo?0:scrollY)+29;let el=null,d=1e9;for(const e of $$('[data-x]')){if(!e.offsetParent)continue;const r=e.getBoundingClientRect();if(r.bottom<TECHO()||r.top>innerHeight-90)continue;const q=Math.abs((r.top+r.bottom)/2-cy);if(q<d){d=q;el=e}}if(!el)return B.baja(-scrollY);if(!(B.hueco()&&B.hueco().de===el))explicaEl(el)};
 // Cada hilo es un tema: tirás de uno y cuenta ése
 const hilo=i=>{B.hace('tiron',{i});setTimeout(()=>cuentaTema(HILOS[i]),QUIETO?0:300)};let hi=-1;
 bt.onclick=e=>{if(mov)return;if(B.hueco())return B.cierra(true);if(B.fijo)return alLado();const c=B.caja,x=e.pageX,y=e.pageY;if(e.detail&&!B.sent&&(y-c.y)/c.h>=.6)return hilo(B.lim(Math.floor((x-c.x)/c.w*4),0,3));const v=B.toque(e.detail?x:null,y);if(v===1||v==='despierta')setTimeout(()=>B.hueco()||llama(),QUIETO?0:300)};
 bt.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(!d||B.fijo)return;e.preventDefault();hi=hi<0?(d>0?0:3):(hi+d+4)%4;hilo(hi)});
 // Al llegar la historia la teje: 1,3 s, una vez por visita. Sale de su nudo hacia atrás y él camina en el lugar. La curva fina, el relleno, los números y el dedo andan desde el primer cuadro; si la tocan, queda tejida
 C.alLlegar=()=>{const m=enNodo()||QUIETO?null:alBorde(enCurva());B.largos=null;if(!m||m.fijo)return;C.tejido=0;B.camina=1;yv=null;
  const para=B.anima(1.3,k=>{if(k<1&&(C.en||C.sel!=null||B.pos&&B.fijo)){para();k=1}C.tejido=k;if(k===1)B.camina=0;grafico();if(k===1)entrada()})};
 // Tocar la curva la explica; si lo que hay abajo del mouse es él, lo tocaste a él
 let era=null;C.alEmpezar=()=>{era=B.hueco();if(era)B.cierra(true)};
 C.alTocar=e=>{const h=era,q=bt.getBoundingClientRect();era=null;if(e.pointerType==='mouse'&&e.clientX>q.left&&e.clientX<q.right&&e.clientY>q.top&&e.clientY<q.bottom)h||bt.onclick({detail:1,pageX:e.pageX,pageY:e.pageY});else if(!h||h.de!==G)explicaEl(G)};
 grafico();B.miraCasa=B.mira=enNodo()?0:-1;B.a(lugar,{dur:0})}
