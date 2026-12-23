// lugar.js — dónde vive en el Panel. Está parado en el precio de ahora: la punta de la curva. Con tu nodo guardado, vive al lado de tus mineros.
// Quieto no tapa nada. Se mueve sólo si algo lo llama: tu dedo en la curva, un número que tocaste, un dato que cambió o la página que se corre.
let vuelve,alCurva,alSoltar,alLado,recorre;
{B.sinMarca=true;const NUDO=50.4,ALTO=14.4;let u=null,ir_=null,lanza=null,hueco=null,suelto=null,yv=null; // u: en qué punto de la curva está (0 a 1); null = ahora
 const doc=(e,x,y)=>{const r=e.getBoundingClientRect();return{x:r.left+scrollX+x,y:r.top+scrollY+y}};
 // Los hilos llegan hasta la curva: el que pisa el dato es el de la derecha, los otros se estiran o se encogen hasta su escalón
 const parado=(p,alt,bi)=>{const an=document.documentElement.clientWidth,L=lanza?2:B.lim(Math.round((p.x-bi)/12-.2),0,3),XX=B.lim(p.x-(9+12*L),1,an-55),Y=p.y-NUDO;B.largos=[0,1,2,3].map(i=>i===L?1:B.lim(1+Math.round((alt(XX+9+12*i)-p.y)/ALTO),0,3));return{x:XX,y:Y,px:12,punto:{x:p.x,y:p.y}}};
 const enCurva=()=>{const q=G._g;if(!q||!G.offsetParent)return null;const k=u??1,o=doc(G,0,0),x=q.X(k),y=q.alt(x);yv=yv==null||QUIETO||Math.abs(y-yv)<.6?y:yv+(y-yv)*.35;return{...parado({x:o.x+x,y:o.y+yv},a=>o.y+q.alt(a-o.x),ESC()?o.x+4:9),delante:1}};
 const enCasa=k=>{const e=$(`.casa[data-casa=${k}]`);if(!e)return null;const r=e.getBoundingClientRect();return r.width?{x:r.left+scrollX,y:r.top+scrollY+2,px:12,sienta:1,punto:{x:r.left+scrollX+27,y:r.top+scrollY+30}}:null};
 const enNodo=()=>!!E.mia,base=()=>enNodo()?enCasa('mineria'):D.dex.est==='no'?enCasa('sinmercado'):enCurva();
 const lugar=()=>{if(suelto)return{x:suelto.x,y:suelto.y,px:12,fijo:true,lento:26,directo:1};B.largos=null;const en=hueco&&B.hueco()===hueco&&!B.chico,m=en?B.lugarEn(hueco.e)():base();if(!m)return null;if(ir_&&!en&&u!=null&&G._g){m.paso=u*22;B.largos=null}const q=alBorde(m);if(q.fijo&&lanza)suelta();return q};
 const camina=(a,b,dur,fin)=>{ir_&&ir_();if(QUIETO){u=b;ir_=null;fin&&fin();return}u=a;ir_=B.anima(dur,k=>{u=a+(b-a)*(k<.5?2*k*k:1-(-2*k+2)**2/2)},()=>{u=b;ir_=null;fin&&fin()})};
 // El hilo largo: baja hasta el número que está explicando, sin que él se vaya de su lugar
 const hl=document.createElement('i'),nd=document.createElement('i');hl.className='hilo-b';nd.className='nudo-b';hl.hidden=nd.hidden=true;B.capa.append(hl,nd);
 const suelta=()=>{lanza=null;B.hilo=null;hl.hidden=nd.hidden=true};
 const recoge=()=>{if(!lanza)return;const l=lanza;if(l.para)l.para();l.para=B.anima(.18,k=>l.k=1-k,()=>{if(lanza===l)suelta()})};
 const alcanza=de=>{if(!de||enNodo()||B.chico||B.fijo||ESC()||!B.pos||!G.offsetParent)return false;const g=G.getBoundingClientRect(),r=de.getBoundingClientRect(),H=B.hueco(),f=H&&H.e&&H.e.compareDocumentPosition(de)&4?H.e.getBoundingClientRect().height:0;return r.top-f>g.bottom-10&&g.top+22>FRANJA+36&&r.bottom-f<innerHeight-80};
 const aqui=o=>{o.sin=1;o.queda=1};
 B.antes=o=>{if(B.chico||B.fijo||enNodo())return;if(o.tras.id==='rango'){aqui(o);o.une=!ESC()}else if(o.de&&/^(precio|usd|dia)$/.test(o.de.id)){aqui(o);o.une=!ESC();o.tras=$('#rango')}else if(alcanza(o.de||o.tras)){aqui(o);o.hilo=o.de||o.tras}};
 const tiraHilo=(H,de=H.hilo)=>{if(B.hueco()!==H||B.fijo||B.chico)return;suelta();const l=lanza={de,k:0};B.hace('tiron',{i:3});B.hilo=3;l.para=B.anima(.3,k=>l.k=B.suave(k))};
 B.alHablar=H=>{if(B.chico)return;recoge();B.miraCasa=B.mira=-1;if(!H.queda){lanza&&suelta();hueco=H;B.a(lugar,{luego:H.escribe});return}
  const venia=hueco||B.sigue;hueco=null;if(H.hilo){if(venia)B.a(lugar,{luego:()=>{tiraHilo(H);H.escribe()}});else{tiraHilo(H);B.a(lugar,{luego:H.escribe})}return}B.a(lugar,{luego:()=>{H.une&&B.hueco()===H&&tiraHilo(H,H.e);H.escribe()}})};
 // Si para llegar tiene que cruzar un número, mientras lo cruza no se lo ve: primero el dato
 const cruza=()=>{if(!B.sigue||!B.pos||B.chico)return false;const f=B.fijo,x=B.pos.x-(f?0:scrollX),y=B.pos.y-(f?0:scrollY),k=B.pos.px/12;for(const e of $$('main .x')){if(!e.offsetParent)continue;const r=e.getBoundingClientRect();if(r.width&&r.right>x-12&&r.left<x+55*k+12&&r.bottom>y-6&&r.top<y+58*k+6)return true}return false};
 const bt=B.boton;B.cada=()=>{B.capa.classList.toggle('cruza',cruza());bt.style.touchAction=B.fijo?'none':'pan-y';if(!lanza)B.hilo=null;if(!lanza||B.chico){if(!hl.hidden)hl.hidden=nd.hidden=true;return}const t=$('.x',lanza.de)||lanza.de,r=t.getBoundingClientRect(),x=B.pos.x+45,y0=B.pos.y+ALTO*3-3,y1=r.top+scrollY+(t===(B.hueco()||{}).e?21:r.height/2),y=y0+ALTO+(y1-y0-ALTO)*lanza.k;hl.hidden=nd.hidden=false;hl.style.transform=`translate(${x}px,${y0}px)`;hl.style.height=Math.max(0,y-y0-4)+'px';nd.style.transform=`translate(${x}px,${y}px)`;nd.className='nudo-b'+(B.nudos[3]?'':' hueco')};
 vuelve=()=>{recoge();hueco=suelto=null;B.miraCasa=B.mira=enNodo()?0:-1;if(u!=null&&!Curva.en)camina(u,1,.5,()=>u=null);B.a(lugar)};B.alCallar=vuelve;
 alCurva=k=>{if(enNodo())return;if(B.chico||B.fijo){u=k;return}camina(u??1,k,Math.min(.22,.06+Math.abs((u??1)-k)*.6))};
 alSoltar=()=>{if(u==null)return;if(B.chico||B.fijo||enNodo()){u=null;return}camina(u,1,.45,()=>u=null)};
 recorre=(de,dur,fin)=>{u=de;camina(de,1,dur,()=>{u=null;fin&&fin()})};
 // Desde el borde se lo puede arrastrar hasta un número; sobre la curva, arrastrarlo es mirar otro día
 const barra=document.createElement('div');barra.className='suelta';barra.hidden=true;barra.setAttribute('aria-hidden','true');LIENZO.append(barra);let p0=null,mov=0,ap=null;
 const apunta=el=>{if(el===ap)return;ap&&ap.classList.remove('apunta');ap=el;ap&&ap.classList.add('apunta');barra.textContent=T(el?'b.suelta':'b.lleva')};
 const cerca=(x,y)=>{let el=null,d=34;for(const e of $$('[data-x]')){if(!e.offsetParent)continue;const r=e.getBoundingClientRect();if(!r.width)continue;const q=Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));if(q<d){d=q;el=e}}return el};
 bt.addEventListener('pointerdown',e=>{p0={x:e.clientX,y:e.clientY,f:B.fijo};mov=0;try{bt.setPointerCapture(e.pointerId)}catch(_){}});
 bt.addEventListener('pointermove',e=>{if(!p0||B.chico)return;const dx=e.clientX-p0.x,dy=e.clientY-p0.y;if(p0.f){if(!mov&&Math.hypot(dx,dy)>7){mov=1;if(B.hueco())B.cierra(true);barra.hidden=false;ap=undefined;apunta(null)}if(mov){suelto={x:e.clientX-27,y:Math.max(FRANJA,e.clientY-74)};apunta(cerca(e.clientX,e.clientY-3))}return}
  if(!mov&&Math.abs(dx)>7&&!hueco&&!enNodo()&&/ok|viejo/.test(D.dex.est)){mov=1;if(B.hueco())B.cierra(true)}if(mov)Curva.pon(e.clientX,1)});
 const fin=e=>{const el=ap,f=p0&&p0.f&&mov;if(mov&&!f)Curva.pon();p0=null;setTimeout(()=>mov=0,30);if(f){suelto=null;barra.hidden=true;apunta(null);e.type==='pointerup'&&el?explicaEl(el,[achica()]):B.a(lugar)}};bt.addEventListener('pointerup',fin);bt.addEventListener('pointercancel',fin);
 alLado=()=>{const cy=B.pos.y-(B.fijo?0:scrollY)+29;let el=null,d=1e9;for(const e of $$('[data-x]')){if(!e.offsetParent)continue;const r=e.getBoundingClientRect();if(r.bottom<TECHO()||r.top>innerHeight-90)continue;const q=Math.abs((r.top+r.bottom)/2-cy);if(q<d){d=q;el=e}}if(!el)return B.baja(-scrollY);if(!(B.hueco()&&B.hueco().de===el))explicaEl(el,[achica()])};
 // Cada hilo es un tema: tirás de uno y cuenta ése
 const hilo=i=>{B.hace('tiron',{i});setTimeout(()=>B.chico||cuentaTema(HILOS[i]),QUIETO?0:300)};let hi=-1;
 bt.onclick=e=>{if(mov)return;if(B.chico)return agrandar();if(B.fijo)return alLado();const c=B.caja,x=e.pageX,y=e.pageY;if(e.detail&&!B.sent&&(y-c.y)/c.h>=.6)return hilo(B.lim(Math.floor((x-c.x)/c.w*4),0,3));const v=B.toque(e.detail?x:null,y);if(B.ofrece())return;if(v===1||v==='despierta')setTimeout(()=>B.ofrece()||B.chico||llama(),QUIETO?0:300)};
 bt.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(!d||B.chico||B.fijo)return;e.preventDefault();hi=hi<0?(d>0?0:3):(hi+d+4)%4;hilo(hi)});
 B.miraCasa=B.mira=enNodo()?0:-1;B.a(lugar,{dur:0})}
