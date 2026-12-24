// lugar.js — dónde vive en el Panel: al lado de la punta de la curva, que termina antes para dejarle el lugar. Con tu nodo guardado, al lado de tus mineros.
// Quieto no tapa nada. Se mueve sólo si algo lo llama: un número que tocaste, un dato que cambió o la página que se corre.
let vuelve,alLado,recorre;
{B.sinMarca=true;const NUDO=50.4,ALTO=14.4;let hueco=null,suelto=null,yv=null; // NUDO: de su borde de arriba al centro de los nudos
 const doc=(e,x,y)=>{const r=e.getBoundingClientRect();return{x:r.left+scrollX+x,y:r.top+scrollY+y}};
 // Con los nudos a la altura de la punta. El hilo más largo que teje mide seis renglones: abajo de todo sube lo justo para no salirse del dibujo
 const enCurva=()=>{const q=G._g;if(!q||!G.offsetParent)return null;const f=q.fin,o=doc(G,0,0),y=B.lim(f.y-NUDO,0,G.offsetHeight-6*ALTO);yv=yv==null||QUIETO||Math.abs(y-yv)<.6?y:yv+(y-yv)*.35;const x=o.x+f.x+PUNTA.radio+PUNTA.aire;B.largos=[1,1,1,1];return{x,y:o.y+yv,px:12,punto:{x:x+PUNTA.cuerpo/2,y:o.y+yv+NUDO}}};
 const enCasa=k=>{const e=$(`.casa[data-casa=${k}]`);if(!e)return null;const r=e.getBoundingClientRect();return r.width?{x:r.left+scrollX,y:r.top+scrollY+2,px:12,sienta:1,punto:{x:r.left+scrollX+27,y:r.top+scrollY+30}}:null};
 const enNodo=()=>!!E.mia,base=()=>enNodo()?enCasa('mineria'):D.dex.est==='no'?enCasa('sinmercado'):enCurva();
 const lugar=()=>{if(suelto)return{x:suelto.x,y:suelto.y,px:12,fijo:true,lento:26,directo:1};B.largos=null;const en=hueco&&B.hueco()===hueco&&!B.chico,m=en?B.lugarEn(hueco.e)():base();if(!m)return null;return alBorde(m)};
 const aqui=o=>{o.sin=1;o.queda=1};
 // Lo de la curva y lo que está arriba de ella se abre abajo del dibujo, y él se queda al lado. Lo demás lo cuenta desde el mensaje
 B.antes=o=>{if(B.chico||B.fijo||enNodo())return;if(o.tras.id==='rango')aqui(o);else if(o.de&&/^(precio|usd|dia)$/.test(o.de.id)){aqui(o);o.tras=$('#rango')}};
 B.alHablar=H=>{if(B.chico)return;B.miraCasa=B.mira=-1;hueco=H.queda?null:H;B.a(lugar,{luego:H.escribe})};
 // Si para llegar tiene que cruzar un número, mientras lo cruza no se lo ve: primero el dato
 const cruza=()=>{if(!B.sigue||!B.pos||B.chico)return false;const f=B.fijo,x=B.pos.x-(f?0:scrollX),y=B.pos.y-(f?0:scrollY),k=B.pos.px/12;for(const e of $$('main .num[data-x],main .fila[data-x] b')){if(!e.offsetParent)continue;const r=e.getBoundingClientRect();if(r.width&&r.right>x-12&&r.left<x+55*k+12&&r.bottom>y-6&&r.top<y+58*k+6)return true}return false};
 const bt=B.boton;B.cada=()=>{B.capa.classList.toggle('cruza',cruza());bt.style.touchAction=B.fijo?'none':'pan-y';};
 vuelve=()=>{hueco=suelto=null;B.miraCasa=B.mira=enNodo()?0:-1;B.a(lugar)};B.alCallar=vuelve;
 // Recorre la curva: se mueve el punto, él se queda al lado. Si la persona la toca, manda la persona
 recorre=(de,dur,fin)=>{if(QUIETO||!G._g)return fin&&fin();const va=x=>{if(Curva.en)return;E.sel=x<1?G._g.t(x):null;grafico()};B.anima(dur,k=>va(de+(1-de)*k),()=>{va(1);fin&&fin()})};
 // Desde el borde se lo puede arrastrar hasta un número; sobre la curva, arrastrarlo es mirar otro día
 const barra=document.createElement('div');barra.className='suelta';barra.hidden=true;barra.setAttribute('aria-hidden','true');LIENZO.append(barra);let p0=null,mov=0,ap=null;
 const apunta=el=>{if(el===ap)return;ap&&ap.classList.remove('apunta');ap=el;ap&&ap.classList.add('apunta');barra.textContent=T(el?'b.suelta':'b.lleva')};
 const cerca=(x,y)=>{let el=null,d=34;for(const e of $$('[data-x]')){if(!e.offsetParent)continue;const r=zona(e).getBoundingClientRect();if(!r.width)continue;const q=Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));if(q<d){d=q;el=e}}return el};
 bt.addEventListener('pointerdown',e=>{p0={x:e.clientX,y:e.clientY,f:B.fijo};mov=0;try{bt.setPointerCapture(e.pointerId)}catch(_){}});
 bt.addEventListener('pointermove',e=>{if(!p0||B.chico)return;const dx=e.clientX-p0.x,dy=e.clientY-p0.y;if(p0.f){if(!mov&&Math.hypot(dx,dy)>7){mov=1;if(B.hueco())B.cierra(true);barra.hidden=false;ap=undefined;apunta(null)}if(mov){suelto={x:e.clientX-27,y:Math.max(FRANJA,e.clientY-74)};apunta(cerca(e.clientX,e.clientY-3))}return}
  if(!mov&&Math.abs(dx)>7&&!hueco&&!enNodo()&&/ok|viejo/.test(D.dex.est)){mov=1;if(B.hueco())B.cierra(true)}if(mov)Curva.pon(e.clientX,1)});
 const fin=e=>{const el=ap,f=p0&&p0.f&&mov;if(mov&&!f)Curva.pon();p0=null;setTimeout(()=>mov=0,30);if(f){suelto=null;barra.hidden=true;apunta(null);e.type==='pointerup'&&el?explicaEl(el):B.a(lugar)}};bt.addEventListener('pointerup',fin);bt.addEventListener('pointercancel',fin);
 alLado=()=>{const cy=B.pos.y-(B.fijo?0:scrollY)+29;let el=null,d=1e9;for(const e of $$('[data-x]')){if(!e.offsetParent)continue;const r=e.getBoundingClientRect();if(r.bottom<TECHO()||r.top>innerHeight-90)continue;const q=Math.abs((r.top+r.bottom)/2-cy);if(q<d){d=q;el=e}}if(!el)return B.baja(-scrollY);if(!(B.hueco()&&B.hueco().de===el))explicaEl(el)};
 // Cada hilo es un tema: tirás de uno y cuenta ése
 const hilo=i=>{B.hace('tiron',{i});setTimeout(()=>B.chico||cuentaTema(HILOS[i]),QUIETO?0:300)};let hi=-1;
 bt.onclick=e=>{if(mov)return;if(B.hueco())return B.cierra(true);if(B.chico)return agrandar();if(B.fijo)return alLado();const c=B.caja,x=e.pageX,y=e.pageY;if(e.detail&&!B.sent&&(y-c.y)/c.h>=.6)return hilo(B.lim(Math.floor((x-c.x)/c.w*4),0,3));const v=B.toque(e.detail?x:null,y);if(v===1||v==='despierta')setTimeout(()=>B.hueco()||B.chico||llama(),QUIETO?0:300)};
 bt.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(!d||B.chico||B.fijo)return;e.preventDefault();hi=hi<0?(d>0?0:3):(hi+d+4)%4;hilo(hi)});
 B.miraCasa=B.mira=enNodo()?0:-1;B.a(lugar,{dur:0})}
