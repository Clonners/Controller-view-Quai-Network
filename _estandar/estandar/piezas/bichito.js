/* bichito.js — el bichito entero: dónde vive, cómo llega, qué gesto hace y por qué, y lo que dice al lado de lo que explica.
   Último de la fila: textos, ser, voz-local, ayudas, curva, bichito. Lo dibuja ser.js, que no se toca.
   const b=Marca.bichito({
     explica:k=>({t:'frase con el dato, hasta 170 letras',q:'qué es esto, en palabras simples',det:Marca.det('fuente',leidoMs)}),
     hilos:['clave1','clave2','clave3','clave4'],  los temas que cuenta: cada clave es un data-x que está en la página
     primero:()=>null|'clave'|'frase',             lo que va antes que todo: sin conexión, dato viejo, algo mal
     curva:c,                                      lo que devolvió Marca.curva, si hay
     franja:0,                                     alto de algo fijo arriba, en px
     cuida:()=>null|['clave','frase'],             lo que está mal ahora. Lo dice solo, una vez por clave y dos por visita, y lo calla cuando se arregla
     saluda:'frase'                                sólo la primera vez que alguien entra, y si no hay nada mal
   });
   Vive en el primer .casa que se vea; si no hay, en la punta de la curva; si tampoco, asomado al borde derecho.
   Cada gesto tiene una causa: b.hace('susto') si algo cambió mucho, b.hace('asiente') si la persona completó algo, b.ponNudos([1,1,0,1]) si un dato de ese hilo no está comprobado.
   b.avisa(true) hace latir el punto cuando está achicado y pasó algo. b.cuenta('clave') y b.di('frase') lo hacen hablar cuando la persona tocó algo; si habla sin que lo toquen, b.di('frase',{solo:1}), que no corre la página. */
Marca.bichito=(O={})=>{const S=Marca,{$,$$,T,LOC,QUIETO,ESC,N,esc}=S,LIENZO=document.body,FRANJA=O.franja||0,C=O.curva||null,G=C&&C.el,HILOS=O.hilos||[];
 const casa=()=>$$('.casa').find(e=>e.offsetParent&&e.offsetWidth),RANGO=()=>{const r=G.nextElementSibling;return r&&r.classList.contains('rango')?r:G};
 // ——— El cuerpo
 const B=(()=>{ const H0=LIENZO;
   const V=window.Ser5, PASO=1/3, forma=V.forma({hilos:[0,1,2,3].map(i=>({tema:'hilo '+i,pie:'lleno'}))});
   const ahora=()=>performance.now()/1000, lim=(v,a,b)=>Math.max(a,Math.min(b,v)), suave=k=>1-(1-k)**3;
   // Un cuadro por vez; todo lo que se mueve pasa por acá, así una grabación cuadro a cuadro ve lo mismo que una persona.
   const tareas=new Set(); function anima(dur,f,fin){ if(QUIETO||dur<=0){ f(1); fin&&fin(); return ()=>{}; } const t0=ahora(); const o=()=>{ const k=lim((ahora()-t0)/dur,0,1); f(k); if(k>=1){ tareas.delete(o); fin&&fin(); } }; tareas.add(o); return ()=>tareas.delete(o); }
   const b={W:9,H:4,px:12,mira:0,animo:'tranquilo',nudos:[1,1,1,1],chico:false,largos:null,hilo:null,sent:false,pos:null,meta:null,fijo:false,ult:ahora(),V,anima,ahora,suave,lim};
   const capa=document.createElement('div'); capa.className='capa-b'; capa.innerHTML='<pre class="bicho" aria-hidden="true"></pre><i class="punto-b" hidden></i>';
   const pre=capa.firstChild, punto=capa.lastChild, boton=document.createElement('button'); boton.id='ser'; boton.type='button';
   b.capa=capa; b.boton=boton;
   // Gestos: k es el tercio de segundo. Cada uno lo pide una causa; ninguno se dispara solo.
   const G={
     cosquillas:{n:4,f:(k,o)=>({ojos:o.mucha?'risa3':'risa',boca:'‿',largos:[0,1,2,3].map(i=>(k+i)%2?1:0)})},
     guino:{n:2,f:(k,o)=>({[o.lado?'ojoD':'ojoI']:'─',boca:'‿'})},
     tiron:{n:4,f:(k,o)=>({ojos:k?'abiertos':'grandes',boca:k?'‿':'o',mira:o.i<2?-1:1,largos:[0,1,2,3].map(i=>i===o.i?[2,0,2,1][k]??1:1)})},
     saludo:{n:4,f:k=>({ojos:'contentos',boca:'‿',largos:[1,1,1,k%2?1:0]})},
     alegre:{n:5,f:k=>({ojos:'contentos',boca:'‿',largos:k%2?[1,1,1,1]:[0,0,0,0],salto:k%2?0:1})},
     despierta:{n:4,f:k=>k===0?{ojos:'grandes',boca:'o',largos:[0,0,0,0]}:k===1?{ojos:'cerrados',boca:'O',largos:[3,3,3,3]}:{ojos:'contentos',boca:'‿'}},
     estira:{n:2,f:()=>({ojos:'cerrados',boca:'o',largos:[3,3,3,3]})},
     mimo:{n:4,f:k=>({ojos:'mimo',boca:'‿',marca:'~',mira:[-1,0,1,0][k%4],largos:[k%2?2:1,1,1,k%2?1:2]})},
     susto:{n:4,f:k=>({ojos:'grandes',boca:k<2?'o':undefined,marca:'!',largos:k?[1,1,1,1]:[0,0,0,0]})},
     asiente:{n:3,f:k=>({ojos:'contentos',boca:'‿',largos:k===1?[0,0,0,0]:[1,1,1,1]})},
     cae:{n:1,f:()=>({largos:[0,0,0,0]})}, luz:{n:3,f:()=>({ojos:'risa'})},
   };
   b.hace=(n,o={})=>{ const t=ahora(),g=b.g; b.ult=t; if(b.sent&&n!=='despierta'){ b.sent=false; } if(g&&g.n===n&&t<g.fin){ g.fin=t+G[n].n*PASO; Object.assign(g.o,o); return; } b.g={n,o,t0:t,fin:t+G[n].n*PASO}; };
   // Un nudo cambia sólo cuando cambió lo que cuenta: titila dos veces y queda.
   let titila=null; b.ponNudos=l=>{ const cambia=l.map((v,i)=>v!==b.nudos[i]); if(cambia.some(Boolean)){ titila={de:b.nudos,t0:ahora()}; b.nudos=l; } };
   const ANIMO={tranquilo:{ojos:'abiertos'},contento:{ojos:'contentos',boca:'‿'},preocupado:{ojos:'grandes',marca:'!'},atento:{ojos:'atentos'},dormido:{ojos:'cerrados',marca:'z',sentado:true},corto:{ojos:'cerrados',sentado:true}};
   b.ANIMO=ANIMO; b.G=G; let boca=null; // {ev,t0,fin}
   b.mueveBoca=(t,vel)=>{ boca=t?{...pista(t,vel),t0:ahora()}:null; };
   function pose(t){
     const p={ojos:'abiertos',mira:b.mira,largos:[1,1,1,1],...ANIMO[b.animo]}; let salto=0;
     if(b.largos) p.largos=b.largos.slice();
     if(b.sent&&!b.g&&!b.anda){ p.sentado=true; p.largos=undefined; if(t-b.ult>75){ p.ojos='cerrados'; p.boca=undefined; p.marca='z'; } }
     if(b.anda&&!QUIETO){ const k=Math.floor(b.anda.paso); p.largos=[0,1,2,3].map(i=>(k+i)%2?1:0); }
     const g=b.g; if(g){ if(t>=g.fin) b.g=null; else { const k=QUIETO?0:Math.floor((t-g.t0)/PASO), q=G[g.n].f(k,g.o); if(QUIETO) delete q.largos; if(b.largos&&q.largos) q.largos=q.largos.map((v,i)=>Math.max(0,b.largos[i]+v-1)); salto=QUIETO?0:q.salto||0; for(const c in q) if(q[c]!==undefined) p[c]=q[c]; p.sentado=false; } }
     if(boca){ if(t>boca.t0+boca.fin) boca=null; else { let v=null; for(const e of boca.ev){ if(e[0]>t-boca.t0) break; v=e; } if(v) p.boca=v[1]; } }
     if(!QUIETO&&/abiertos|atentos|grandes/.test(p.ojos)&&!b.g&&(t%3.7)<.14) p.ojos='cerrados';
     let nu=b.nudos; if(titila){ const k=Math.floor((t-titila.t0)/PASO); if(k>=4||QUIETO) titila=null; else if(k%2) nu=titila.de; }
     b.largosYa=p.largos||[1,1,1,1]; if(b.hilo!=null&&p.largos){ p.largos=p.largos.slice(); for(const i of [].concat(b.hilo)) p.largos[i]=1; } p.nudos={}; nu.forEach((v,i)=>p.nudos[i]=v?'lleno':'hueco'); if(!p.sentado) delete p.sentado; if(p.marca==='!'&&(H||b.sinMarca)) delete p.marca;
     return [p,salto,nu];
   }
   const esc=c=>c==='<'?'&lt;':c==='>'?'&gt;':c==='&'?'&amp;':c; let html='',hp='';
   function pinta(t){
     const [p,salto,nu]=pose(t), d=V.dibujar(forma,p);
     if(b.hilo!=null) for(const i of [].concat(b.hilo)) for(let r=3;r<6;r++) if(d[r]) d[r][1+2*i]=[' ','']; // ese hilo bajó hasta lo que explica: lo dibuja la variante
     b.saltoYa=salto; const h=d.map(f=>{ let s='',c=null,x=''; const c1=()=>{ if(x) s+=c?`<span class="${c}">${x}</span>`:x; x=''; }; for(const [ch,cl] of f){ if(cl!==c){ c1(); c=cl; } x+=esc(ch); } c1(); return s; }).join('\n');
     if(h!==html) pre.innerHTML=html=h;
     const hu=nu.every(Boolean)?'':'hueco'; if(hu!==hp) punto.className='punto-b '+(hp=hu);
     return salto;
   }
   // La meta es una función: se vuelve a leer en cada cuadro. Devuelve {x,y,px,fijo}: esquina de la caja en la página, o en la ventana si es fijo.
   // Nunca salta: si la meta cambió, camina hasta ella. Y siempre por el mismo camino: sale por su renglón al margen derecho, sigue por el margen y entra por el renglón nuevo.
   b.a=(meta,{dur,luego}={})=>{ b.meta=meta; b.luego=luego||null; b.rec=0; if(!b.pos||QUIETO||dur===0){ if(dur===0) b.pos=null; b.viaje=null; b.sigue=false; const l=b.luego; b.luego=null; l&&l(); return; } b.sigue=true; b.viaje={}; b.sent=false; };
   // Antes de cambiar la página: su lugar pasa a ser el de la ventana, así no se mueve mientras cambia lo de abajo.
   b.suelta=()=>{ if(b.pos&&!b.fijo){ b.pos={...b.pos,x:b.pos.x-scrollX,y:b.pos.y-scrollY}; b.fijo=true; } b.sigue=true; };
   b.borde=24; const VEL_MAX=1150; let puntoT=0;
   function cuadro(){
     const t=ahora(), dt=lim(t-(b.tc??t-.016),.001,.05); b.tc=t; for(const f of [...tareas]) f();
     if(b.meta){ let m=b.meta(); if(m){ let p=m, fijo=!!m.fijo; b.anda=null;
       if(b.pos&&b.fijo!==fijo){ const s=fijo?-1:1, r=m.rango?m.rango(b.pos.px):[-70,innerHeight+10], y=lim(b.pos.y-(b.fijo?0:scrollY),r[0],r[1]); b.pos={px:b.pos.px,x:b.pos.x+s*scrollX,y:fijo?y:y+scrollY}; }
       if(b.pos&&!QUIETO){ const dx=m.x-b.pos.x, dy=m.y-b.pos.y, lejos=Math.hypot(dx,dy);
         if(b.sigue||m.paso==null&&lejos>(m.lento?.6:16)){ b.sigue=true; const xm=innerWidth-b.borde+(fijo?0:scrollX); let gx=dx, gy=dy, medio=false;
           if(!m.directo&&Math.abs(dy)>54){ medio=true; gx=xm-b.pos.x; const c=Math.abs(gx); gy=c<44?dy*(1-c/44):0; }
           const l=Math.hypot(gx,gy), s=Math.min(l,medio?VEL_MAX*dt:Math.min(l*(1-Math.exp(-(m.lento||13)*dt)),VEL_MAX*dt)), dpx=m.px-b.pos.px;
           if(!medio&&l<1.2&&Math.abs(dpx)<.3){ b.sigue=false; b.viaje=null; if((b.rec||0)>46&&!b.chico&&!b.g) b.hace('cae'); b.rec=0; const f=b.luego; b.luego=null; f&&f(); }
           else { p={x:b.pos.x+(l?gx*s/l:0),y:b.pos.y+(l?gy*s/l:0),px:b.pos.px+dpx*(1-Math.exp(-10*dt))}; if(medio&&m.rango) p.y=lim(p.y,...m.rango(p.px)); b.rec=(b.rec||0)+s; b.viaje=l>5||medio?(b.viaje||{}):null; if(l>5) b.anda={paso:b.rec/13}; } } }
       b.pos={x:p.x,y:p.y,px:p.px}; b.fijo=fijo;
       if(m.paso!=null&&!b.anda) b.anda={paso:m.paso};
       if(m.sienta&&!b.sigue&&!b.g&&!H&&!b.sent) b.sent=true;
       if(b.duerme!==false&&!b.sent&&!H&&t-b.ult>30&&!b.g&&!b.largos) b.sent=true;
       const salto=pinta(t), e=p.px/20; capa.classList.toggle('fija',fijo); capa.classList.toggle('viaja',!!b.viaje); capa.classList.toggle('delante',!!m.delante);
       const cw=p.px/2,ch=p.px*1.2,an=b.W*cw,al=b.H*ch; pre.hidden=b.chico; punto.hidden=!b.chico;
       if(!b.chico) b.of=null; if(b.chico){ const u=m.punto||{x:m.x+an/2,y:m.y+al/2}, ox=u.x-m.x, oy=u.y-m.y, pk=u.k||1, k=b.of&&!QUIETO?1-Math.exp(-11*dt):1; b.of={x:(b.of?b.of.x:0)*(1-k)+ox*k,y:(b.of?b.of.y:0)*(1-k)+oy*k,k:(b.of?b.of.k:1)*(1-k)+pk*k}; const c={x:Math.min(p.x+b.of.x,innerWidth-(b.of.k<1?2+7*b.of.k:12)+(fijo?0:scrollX)),y:p.y+b.of.y}; b.pc=c; const tk=b.aviso&&!QUIETO?1+.28*Math.max(0,Math.sin((t-puntoT)*4.2))*(t-puntoT<3):1; punto.style.transform=`translate(${c.x}px,${c.y}px) scale(${b.pk=tk*(b.crece??1)*b.of.k})`; }
       else pre.style.transform=`translate(${p.x}px,${p.y-salto*ch*.32}px) scale(${e})`;
       const z=b.chico?{x:b.pc.x-22,y:b.pc.y-22,w:44,h:44}:fijo&&p.x>innerWidth-40?{x:innerWidth-30,y:p.y-4,w:30,h:al+8}:{x:p.x,y:p.y,w:Math.max(44,an),h:Math.max(44,al)}; b.caja=z;
       boton.classList.toggle('fija',fijo); boton.style.transform=`translate(${z.x}px,${z.y}px)`; boton.style.width=z.w+'px'; boton.style.height=z.h+'px';
       b.cada&&b.cada(t);
     } }
     requestAnimationFrame(cuadro);
   }
   b.avisa=v=>{ if(v&&!b.aviso) puntoT=ahora(); b.aviso=v; };
   // ——— Lo que dice: siempre texto, en un hueco que se abre justo abajo de lo que explica. La página se corre; nada queda tapado.
   let H=null; b.hueco=()=>H; b.ofrece=()=>!!(H&&H.acc&&H.acc.length); /* ya está ofreciendo algo para hacer */ const vivo=document.createElement('div'); vivo.className='sr'; vivo.setAttribute('aria-live','polite');
   const ICO={voz:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>',x:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>'};
   // o: {t, tras (se abre después de este elemento), de (lo que se tocó), acc:[[rótulo,fn]], ojos, gesto, k}
   b.dice=o=>{ b.antes&&b.antes(o);
     const de=o.de||o.tras, y0=de.getBoundingClientRect().top, mismo=H&&H.tras===o.tras, vieja=H; callar();
     if(vieja){ vieja.de&&vieja.de.classList.remove('en'); vieja.de&&vieja.de.removeAttribute('aria-expanded'); }
     let e; if(mismo) e=vieja.e; else { e=document.createElement('div'); e.className='habla'; e.innerHTML='<div class="in"><p class="tx"></p><div class="sitio"></div><div class="acc"></div><div class="der"><button type="button" class="voz" aria-label="'+T('b.oir')+'" aria-pressed="false">'+ICO.voz+'</button><button type="button" class="cer" aria-label="'+T('b.cerrar')+'">'+ICO.x+'</button></div></div>'; o.tras.after(e); }
     e.classList.toggle('sin',!!(b.chico||o.sin)); e.classList.toggle('con',!!(o.acc&&o.acc.length)); const t=o.t, tx=$('.tx',e), ac=$('.acc',e);
     H={...o,e,t,mas:o.t}; if(o.de){ o.de.classList.add('en'); o.de.setAttribute('aria-expanded','true'); }
     ac.innerHTML=''; ac.hidden=!(o.acc&&o.acc.length); (o.acc||[]).forEach(([r,f])=>{ const c=document.createElement('button'); c.type='button'; c.textContent=r; c.onclick=f; ac.append(c); });
     $('.cer',e).onclick=()=>b.cierra(true); $('.voz',e).onclick=()=>enVoz();
     tx.innerHTML='<span aria-hidden="true"></span><span class="resto" aria-hidden="true"></span>'; const [s1,s2]=tx.children; vivo.textContent=t;
     const VEL=58, letra=k=>{ s1.textContent=t.slice(0,k); s2.textContent=t.slice(k); }; letra(QUIETO?t.length:0);
     // abre el hueco sin que se mueva lo que tocaste
     { const v=$('.det',e); if(v) v.remove(); if(o.det){ const n=document.createElement('div'); n.className='det'; n.innerHTML=o.det; tx.after(n); } }
     const alto=e.firstChild.offsetHeight, a0=mismo?e.offsetHeight:0, v0=vieja&&!mismo?vieja.e.offsetHeight:0;
     anima(.2,k=>{ const q=suave(k); e.style.height=a0+(alto-a0)*q+'px'; if(v0) vieja.e.style.height=v0*(1-q)+'px'; const d=de.getBoundingClientRect().top-y0; if(v0&&Math.abs(d)>.5&&!o.libre) scrollBy(0,d); },()=>{ if(v0) vieja.e.remove(); e.style.height=''; o.solo||aVista(e,o.ver,o.tope); });
     const yo=H; let espera=.12; H.escribe=()=>{ if(H!==yo||yo.va) return; yo.va=1; if(QUIETO) return; const pi=pista(t,VEL); boca={...pi,t0:ahora()}; if(o.gesto) b.hace(o.gesto,o.g||{}); anima(t.length/VEL,k=>H===yo?letra(Math.round(t.length*k)):letra(t.length)); };
     b.animo=o.ojos||b.base||'tranquilo'; b.ult=ahora(); b.sent=false;
     b.alHablar&&b.alHablar(H); if(!b.viaje) setTimeout(()=>H===yo&&H.escribe(),espera*1000); setTimeout(()=>H===yo&&H.escribe(),1000); return H; };
   function pista(t,vel){ try{ const p=V.pistaDe(t,S.l,vel); return {ev:p.ev,fin:p.fin}; }catch(e){ return {ev:[[0,'_']],fin:0}; } }
   function aVista(e,v,tope){ const r=e.getBoundingClientRect(), pie=innerWidth<1000?92:24, d=(v==='tx'?$('.tx',e):v||e).getBoundingClientRect().bottom-(innerHeight-pie); const q=tope&&$(tope), m=Math.min(d,r.top-110,q&&q.offsetParent?q.getBoundingClientRect().top-44:1e9); if(m>0&&!b.sinMirar) baja(m); } // tope: lo que no puede irse de la vista cuando habla por su cuenta (el saldo)
   function baja(d){ if(QUIETO){ scrollBy(0,d); return; } let y=0; anima(.3,k=>{ const n=d*suave(k); scrollBy(0,n-y); y=n; }); } b.baja=baja;
   b.cierra=(aCasa)=>{ callar(); if(!H) return; const h=H; H=null; h.de&&h.de.classList.remove('en'); h.de&&h.de.removeAttribute('aria-expanded'); b.animo=b.base||'tranquilo'; boca=null; const v=h.e.offsetHeight; h.e.style.height=v+'px'; if(h.e.contains(document.activeElement)&&h.de) h.de.focus({preventScroll:true}); anima(.16,k=>h.e.style.height=v*(1-suave(k))+'px',()=>h.e.remove()); if(aCasa&&b.alCallar) b.alCallar(h); };
   b.tira=()=>{ callar(); if(H){ H.de&&H.de.classList.remove('en'); H.e.remove(); H=null; } boca=null; b.animo=b.base||'tranquilo'; };
   // Voz: sólo si la pedís, y sólo con una voz de este equipo (voz-local.js): una frase con tu saldo no sale del aparato.
   let hablando=null; function callar(){ if(hablando){ const v=hablando.de; hablando=null; try{ speechSynthesis.cancel(); }catch(e){} v&&v.setAttribute('aria-pressed','false'); } }
   function enVoz(h=H){ if(!h) return; const bt=$('.voz',h.e); if(hablando){ callar(); boca=null; return; } const no=()=>{ hablando=null; bt.setAttribute('aria-pressed','false'); if(h.e.isConnected&&!h.sinvoz){ h.sinvoz=1; const n=document.createElement('p'); n.className='nota'; n.textContent=T('a.voz.no'); $('.tx',h.e).after(n); h.e.style.height=''; boca=null; } };
     try{ const u=new SpeechSynthesisUtterance(V.decir?V.decir(h.t,S.l):h.t); u.lang=LOC(); u.onstart=()=>{ const p=pista(h.t); boca={...p,t0:ahora()}; }; u.onend=()=>{ if(hablando===u){ hablando=null; boca=null; bt.setAttribute('aria-pressed','false'); } }; u.onerror=no; u.de=bt; hablando=u; bt.setAttribute('aria-pressed','true'); speechSynthesis.speak(u); }catch(e){ no(); } }
   b.enVoz=enVoz; b.vivo=vivo; b.ICO=ICO;
   // ——— Tocarlo
   let toques=[]; b.toque=(x,y)=>{ const t=ahora(); b.ult=t; if(b.chico) return 'chico'; if(b.sent){ b.sent=false; b.hace('despierta'); return 'despierta'; }
     toques=toques.filter(v=>t-v<1.2); toques.push(t); const c=b.caja, fx=(x-c.x)/c.w, fy=(y-c.y)/c.h; if(x==null||fy<.6) b.hace('cosquillas',{mucha:toques.length>=3}); else b.hace('tiron',{i:lim(Math.floor(fx*4),0,3)}); return toques.length; };
   b.encoge=v=>{ b.chico=v; b.ult=ahora(); S.guarda('kataribe-bichito',v?'chico':null); b.crece=1; rotulo(); };
   b.chico=S.guarda('kataribe-bichito')==='chico';
   const rotulo=b.rotulo=()=>boton.setAttribute('aria-label',T(b.chico?'b.serchico':'b.ser'));
   b.nace=()=>{ H0.prepend(vivo); H0.append(capa,boton); rotulo(); requestAnimationFrame(cuadro); };
   // Te mira el dedo (o el mouse) mientras hay uno, y nada más
   let vuelve=0; b.miraA=x=>{ if(!b.pos||b.miraFija!=null) return; const c=b.caja.x+b.caja.w/2+(b.fijo?0:-scrollX), d=x-c; b.mira=Math.abs(d)<34?0:d>0?1:-1; clearTimeout(vuelve); vuelve=setTimeout(()=>b.mira=b.miraCasa||0,1600); };
   addEventListener('pointerdown',e=>{ b.ult=ahora(); b.miraA(e.clientX); },true); addEventListener('pointermove',e=>b.miraA(e.clientX),{passive:true});
   addEventListener('keydown',e=>{ b.ult=ahora(); if(e.key==='Escape'&&H) b.cierra(true); });
   let fuera=0; document.addEventListener('visibilitychange',()=>{ if(document.hidden) fuera=ahora(); else if(fuera&&ahora()-fuera>5&&!b.chico) b.hace('estira'); });
   b.lugarEn=e=>()=>{ const s=$('.sitio',e); if(!s) return null; const r=s.getBoundingClientRect(); return {x:r.left+scrollX,y:r.top+scrollY+4,px:12}; };
   return b;
 })();
 S.B=B;
 // ——— El borde
 // borde.js — una sola cuenta decide dónde se lo ve: en su dato, si está a la vista; si no, agarrado del borde derecho.
 // Depende sólo de cuánto bajó la página: mover el dedo despacio, tirar rápido o volver arriba recorren el mismo camino, y en cada altura hay un solo lugar posible.
 // Aire: entre él y la última letra de la columna quedan siempre 8 px o más. Si el margen es angosto (celular) se asoma más chico y más afuera; con margen de sobra, del tamaño de siempre.
 const ASOMA=()=>{const B_=BORDE(), w=innerWidth; return w>=620?{px:12,x:w-B_,pk:1,cx:w-12}:{px:8.8,x:w-B_+6.1,pk:B_>20?.86:.58,cx:w-(B_>20?9:6)};}; // x: su costado izquierdo · pk y cx: tamaño y centro del punto, cuando está achicado
 const PY=.46, BORDE=()=>innerWidth<=350?18:24, TECHO=()=>FRANJA+8+(ESC()?66:0), PIE=()=>ESC()?24:84;
 const alBorde=m=>{ if(!m||m.fijo) return m; const al=(m.px||12)*4.85, vy=m.y-scrollY, a=TECHO(), b=innerHeight-PIE()-al, sale=Math.max(a-vy,vy-b,0), cruza=innerWidth-BORDE()-m.x+scrollX>90; m.lento=m.lento||12; if(!sale||cruza&&sale<=al*.45) return m; // cruza: su lugar está lejos del borde (app, pasos de un depósito); espera a estar casi tapado y camina, no se queda a mitad de camino encima de un texto
   const b2=innerHeight-PIE()-58, des=a+(b2-a)*PY, pasa=sale>al*.45?1:0, kx=cruza?pasa:B.suave(B.lim(sale/(B.raudo||70),0,1)), ky=cruza?pasa:B.suave(B.lim((sale-30)/150,0,1)), x0=m.x-scrollX, A=ASOMA(), y0=B.lim(vy,a,b), x=x0+(A.x-x0)*kx, px=m.px+(A.px-m.px)*kx, y=y0+(des-y0)*ky; B.largos=null;
   return {x,y,px,fijo:true,lento:12,rango:cruza&&(px=>[a-px*2.23,b+al-px*2.62]),punto:{x:A.cx,y:y+px*2.42,k:A.pk}}; };
 // ——— El lugar
 let vuelve,alCurva,alSoltar,alLado,recorre;
 {B.sinMarca=true;const NUDO=50.4,ALTO=14.4;let u=null,ir_=null,lanza=null,hueco=null,suelto=null,yv=null; // u: en qué punto de la curva está (0 a 1); null = ahora
  const doc=(e,x,y)=>{const r=e.getBoundingClientRect();return{x:r.left+scrollX+x,y:r.top+scrollY+y}};
  // Los hilos llegan hasta la curva: el que pisa el dato es el de la derecha, los otros se estiran o se encogen hasta su escalón
  const parado=(p,alt,bi)=>{const an=document.documentElement.clientWidth,L=lanza?2:B.lim(Math.round((p.x-bi)/12-.2),0,3),XX=B.lim(p.x-(9+12*L),1,an-55),Y=p.y-NUDO;B.largos=[0,1,2,3].map(i=>i===L?1:B.lim(1+Math.round((alt(XX+9+12*i)-p.y)/ALTO),0,3));return{x:XX,y:Y,px:12,punto:{x:p.x,y:p.y}}};
  const enCurva=()=>{if(!G||!C._g||!G.offsetParent)return null;const q=C._g;const k=u??1,o=doc(G,0,0),x=q.X(k),y=q.alt(x);yv=yv==null||QUIETO||Math.abs(y-yv)<.6?y:yv+(y-yv)*.35;return{...parado({x:o.x+x,y:o.y+yv},a=>o.y+q.alt(a-o.x),ESC()?o.x+4:9),delante:1}};
  const enCasa=()=>{const e=casa();if(!e)return null;const r=e.getBoundingClientRect();return r.width?{x:r.left+scrollX,y:r.top+scrollY+2,px:12,sienta:1,punto:{x:r.left+scrollX+27,y:r.top+scrollY+30}}:null};
  const enNodo=()=>!!casa()||!G||!G.offsetParent,enBorde=()=>({x:scrollX+innerWidth-BORDE()-54,y:scrollY-999,px:12}),base=()=>enCasa()||enCurva()||enBorde();
  const lugar=()=>{if(suelto)return{x:suelto.x,y:suelto.y,px:12,fijo:true,lento:26,directo:1};B.largos=null;const en=hueco&&B.hueco()===hueco&&!B.chico,m=en?B.lugarEn(hueco.e)():base();if(!m)return null;if(ir_&&!en&&u!=null&&C&&C._g){m.paso=u*22;B.largos=null}const q=alBorde(m);if(q.fijo&&lanza)suelta();return q};
  const camina=(a,b,dur,fin)=>{ir_&&ir_();if(QUIETO){u=b;ir_=null;fin&&fin();return}u=a;ir_=B.anima(dur,k=>{u=a+(b-a)*(k<.5?2*k*k:1-(-2*k+2)**2/2)},()=>{u=b;ir_=null;fin&&fin()})};
  // El hilo largo: baja hasta el número que está explicando, sin que él se vaya de su lugar
  const hl=document.createElement('i'),nd=document.createElement('i');hl.className='hilo-b';nd.className='nudo-b';hl.hidden=nd.hidden=true;B.capa.append(hl,nd);
  const suelta=()=>{lanza=null;B.hilo=null;hl.hidden=nd.hidden=true};
  const recoge=()=>{if(!lanza)return;const l=lanza;if(l.para)l.para();l.para=B.anima(.18,k=>l.k=1-k,()=>{if(lanza===l)suelta()})};
  const alcanza=de=>{if(!de||enNodo()||B.chico||B.fijo||ESC()||!B.pos||!G.offsetParent)return false;const g=G.getBoundingClientRect(),r=de.getBoundingClientRect(),H=B.hueco(),f=H&&H.e&&H.e.compareDocumentPosition(de)&4?H.e.getBoundingClientRect().height:0;return r.top-f>g.bottom-10&&g.top+22>FRANJA+36&&r.bottom-f<innerHeight-80};
  const aqui=o=>{o.sin=1;o.queda=1};
  B.antes=o=>{if(B.chico||B.fijo||enNodo())return;if(o.tras===RANGO()){aqui(o);o.une=!ESC()}else if(o.de&&o.de!==G&&G.parentNode.contains(o.de)&&G.compareDocumentPosition(o.de)&2){aqui(o);o.une=!ESC();o.tras=RANGO()}else if(alcanza(o.de||o.tras)){aqui(o);o.hilo=o.de||o.tras}};
  const tiraHilo=(H,de=H.hilo)=>{if(B.hueco()!==H||B.fijo||B.chico)return;suelta();const l=lanza={de,k:0};B.hace('tiron',{i:3});B.hilo=3;l.para=B.anima(.3,k=>l.k=B.suave(k))};
  B.alHablar=H=>{if(B.chico)return;recoge();B.miraCasa=B.mira=-1;if(!H.queda){lanza&&suelta();hueco=H;B.a(lugar,{luego:H.escribe});return}
   const venia=hueco||B.sigue;hueco=null;if(H.hilo){if(venia)B.a(lugar,{luego:()=>{tiraHilo(H);H.escribe()}});else{tiraHilo(H);B.a(lugar,{luego:H.escribe})}return}B.a(lugar,{luego:()=>{H.une&&B.hueco()===H&&tiraHilo(H,H.e);H.escribe()}})};
  const bt=B.boton;B.cada=()=>{bt.style.touchAction=B.fijo?'none':'pan-y';if(!lanza)B.hilo=null;if(!lanza||B.chico){if(!hl.hidden)hl.hidden=nd.hidden=true;return}const t=$('.x',lanza.de)||lanza.de,r=t.getBoundingClientRect(),x=B.pos.x+45,y0=B.pos.y+ALTO*3-3,y1=r.top+scrollY+(t===(B.hueco()||{}).e?21:r.height/2),y=y0+ALTO+(y1-y0-ALTO)*lanza.k;hl.hidden=nd.hidden=false;hl.style.transform=`translate(${x}px,${y0}px)`;hl.style.height=Math.max(0,y-y0-4)+'px';nd.style.transform=`translate(${x}px,${y}px)`;nd.className='nudo-b'+(B.nudos[3]?'':' hueco')};
  vuelve=()=>{recoge();hueco=suelto=null;B.miraCasa=B.mira=enNodo()?0:-1;if(u!=null&&!(C&&C.en))camina(u,1,.5,()=>u=null);B.a(lugar)};B.alCallar=vuelve;
  alCurva=k=>{if(enNodo())return;if(B.chico||B.fijo){u=k;return}camina(u??1,k,Math.min(.22,.06+Math.abs((u??1)-k)*.6))};
  alSoltar=()=>{if(u==null)return;if(B.chico||B.fijo||enNodo()){u=null;return}camina(u,1,.45,()=>u=null)};
  recorre=(de,dur,fin)=>{u=de;camina(de,1,dur,()=>{u=null;fin&&fin()})};
  // Desde el borde se lo puede arrastrar hasta un número; sobre la curva, arrastrarlo es mirar otro día
  const barra=document.createElement('div');barra.className='suelta';barra.hidden=true;barra.setAttribute('aria-hidden','true');LIENZO.append(barra);let p0=null,mov=0,ap=null;
  const apunta=el=>{if(el===ap)return;ap&&ap.classList.remove('apunta');ap=el;ap&&ap.classList.add('apunta');barra.textContent=T(el?'b.suelta':'b.lleva')};
  const cerca=(x,y)=>{let el=null,d=34;for(const e of $$('[data-x]')){if(!e.offsetParent)continue;const r=e.getBoundingClientRect();if(!r.width)continue;const q=Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));if(q<d){d=q;el=e}}return el};
  bt.addEventListener('pointerdown',e=>{p0={x:e.clientX,y:e.clientY,f:B.fijo};mov=0;try{bt.setPointerCapture(e.pointerId)}catch(_){}});
  bt.addEventListener('pointermove',e=>{if(!p0||B.chico)return;const dx=e.clientX-p0.x,dy=e.clientY-p0.y;if(p0.f){if(!mov&&Math.hypot(dx,dy)>7){mov=1;if(B.hueco())B.cierra(true);barra.hidden=false;ap=undefined;apunta(null)}if(mov){suelto={x:e.clientX-27,y:Math.max(FRANJA,e.clientY-74)};apunta(cerca(e.clientX,e.clientY-3))}return}
   if(!mov&&Math.abs(dx)>7&&!hueco&&!enNodo()&&C&&C.lista()){mov=1;if(B.hueco())B.cierra(true)}if(mov)C.pon(e.clientX,1)});
  const fin=e=>{const el=ap,f=p0&&p0.f&&mov;if(mov&&!f)C.pon();p0=null;setTimeout(()=>mov=0,30);if(f){suelto=null;barra.hidden=true;apunta(null);e.type==='pointerup'&&el?explicaEl(el,[achica()]):B.a(lugar)}};bt.addEventListener('pointerup',fin);bt.addEventListener('pointercancel',fin);
  alLado=()=>{const cy=B.pos.y-(B.fijo?0:scrollY)+29;let el=null,d=1e9;for(const e of $$('[data-x]')){if(!e.offsetParent)continue;const r=e.getBoundingClientRect();if(r.bottom<TECHO()||r.top>innerHeight-90)continue;const q=Math.abs((r.top+r.bottom)/2-cy);if(q<d){d=q;el=e}}if(!el)return B.baja(-scrollY);if(!(B.hueco()&&B.hueco().de===el))explicaEl(el,[achica()])};
  // Cada hilo es un tema: tirás de uno y cuenta ése
  const hilo=i=>{B.hace('tiron',{i});setTimeout(()=>B.chico||HILOS[i]&&cuentaTema(HILOS[i]),QUIETO?0:300)};let hi=-1;
  bt.onclick=e=>{if(mov)return;if(B.chico)return agrandar();if(B.fijo)return alLado();const c=B.caja,x=e.pageX,y=e.pageY;if(e.detail&&!B.sent&&(y-c.y)/c.h>=.6)return hilo(B.lim(Math.floor((x-c.x)/c.w*4),0,3));const v=B.toque(e.detail?x:null,y);if(B.ofrece())return;if(v===1||v==='despierta')setTimeout(()=>B.ofrece()||B.chico||llama(),QUIETO?0:300)};
  bt.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(!d||B.chico||B.fijo)return;e.preventDefault();hi=hi<0?(d>0?0:3):(hi+d+4)%4;hilo(hi)});
  B.miraCasa=B.mira=enNodo()?0:-1;B.a(lugar,{dur:0})}
 // ——— Lo que cuenta
 const di=o=>{o.t=o.t.replace(/ (\S{1,4})$/,N+'$1');return B.dice(o)},ancla=el=>el===G?RANGO():el.closest('.fila,.dicho,.g,.renglon,.ante')||el;
 const ayuda=(r,o)=>r.q?[[T('b.que'),()=>di({...o,t:r.q,det:r.det,acc:o.mas||[]})]]:[];
 function explicaEl(el,acc=[]){const h=B.hueco(),k=el.dataset.x;if(h&&h.k===k&&h.de===el)return B.cierra(true);const r=O.explica&&O.explica(k);if(!r)return;const o={k,tras:ancla(el),de:el,mas:acc};di({...o,t:r.t,det:r.det,acc:[...ayuda(r,o),...acc]})}
 document.addEventListener('click',e=>{const x=e.target.closest('[data-x]');if(!x||x===G||e.target.closest('a,input,label,summary,.habla')||e.target.closest('button')&&e.target.closest('button')!==x)return;explicaEl(x)});
 document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('[data-x]:not(button)')&&e.target!==G){e.preventDefault();explicaEl(e.target)}});
 const sitio=()=>{const c=casa();return c?c.closest('.renglon,.titulo,.ante,.banda')||c:G&&G.offsetParent?RANGO():$('main h1,main h2')||$('main').firstElementChild};
 const achica=()=>[T('b.achica'),achicar],seVe=e=>{const r=e.getBoundingClientRect();return e.offsetParent&&r.top>TECHO()&&r.bottom<innerHeight-PIE()};
 const lleva=e=>{B.cierra(true);B.baja(e.getBoundingClientRect().top-(ESC()?124:FRANJA+72));e.focus({preventScroll:true})};
 // Cuenta un tema desde donde está. Si el dato está lejos, un botón lleva hasta ahí
 const cuentaTema=(k,o={})=>{const r=O.explica&&O.explica(k);if(!r)return;const e=$$('[data-x="'+k+'"]').find(q=>q.offsetParent),R=[...new Set(HILOS)],sig=R[(R.indexOf(k)+1)%R.length];di({k:'tema:'+k,t:r.t,det:r.det,tras:sitio(),acc:[...(sig&&sig!==k?[[T('b.mas'),()=>cuentaTema(sig)]]:[]),...(e&&!seVe(e)?[[T('b.ver'),()=>lleva(e)]]:[]),achica()],...o})};
 const avisa=(t,o={})=>di({k:'aviso',t,tras:sitio(),acc:[achica()],...o});
 function llama(){const p=(O.cuida&&O.cuida()||[])[1]||(O.primero&&O.primero());if(p)return O.explica&&$('[data-x="'+p+'"]')?cuentaTema(p):avisa(p);HILOS[0]?cuentaTema(HILOS[0]):O.saluda&&avisa(O.saluda)}
 const achicar=()=>{B.cierra();B.encoge(true);vuelve()},agrandar=()=>{B.encoge(false);B.hace('despierta');setTimeout(()=>B.fijo?alLado():llama(),QUIETO?0:420)};
 if(C){C.alMover=alCurva;C.alSoltar=alSoltar;C.alEmpezar=()=>{if(B.hueco())B.cierra(true)};C.alTocar=e=>{const c=B.boton,q=B.chico?null:c.getBoundingClientRect();q&&e.pointerType==='mouse'&&e.clientX>q.left&&e.clientX<q.right&&e.clientY>q.top&&e.clientY<q.bottom?c.onclick({detail:1,pageX:e.pageX,pageY:e.pageY}):explicaEl(G)}}
 S.alIdioma.push(()=>{B.tira();vuelve();B.rotulo()});
 B.explica=explicaEl;B.cuenta=cuentaTema;B.di=avisa;B.recorre=recorre;
 // ——— «tocame»: una palabra chica al lado, hasta la primera vez que lo tocan
 if(!S.guarda('kataribe-tocado')){let tocado=0;const p=document.createElement('span');p.id='tocame';p.textContent=T('b.toca');p.setAttribute('aria-hidden','true');p.hidden=true;B.capa.append(p);let q=0,n=0,ult='',lug=null;
  // sólo se escribe en un hueco: si pisaría un texto o un botón, no se muestra
  const libre=(x,y,w,h)=>{
   if(x<4+(parseFloat(getComputedStyle(document.body).paddingLeft)||0)||x+w>document.documentElement.clientWidth-10)return false; // con-costado: el menú tapa la izquierda
   const toca=r=>r.width&&r.left<x+w+2&&r.right>x-2&&r.top<y+h&&r.bottom>y+1;
   if($$('main button,main input,main a').some(e=>!B.capa.contains(e)&&toca(e.getBoundingClientRect())))return false;
   if($$('main .recibo,main .vac,main .tarea,main .aviso,main .banda').some(e=>{const r=e.getBoundingClientRect();return toca(r)&&!(r.left<=x&&r.right>=x+w&&r.top<=y&&r.bottom>=y+h)}))return false;
   const t=document.createTreeWalker($('main')||document.body,4);
   for(let o=t.nextNode();o;o=t.nextNode()){if(!o.data.trim()||B.capa.contains(o))continue;const g=document.createRange();g.selectNodeContents(o);if([...g.getClientRects()].some(toca))return false}
   return true};
  const listo=()=>{tocado=1;S.guarda('kataribe-tocado','si');p.remove()};B.boton.addEventListener('click',listo);
  S.alIdioma.push(()=>{p.textContent=T('b.toca');ult=''});
  const mira=()=>{if(tocado)return p.remove();const b=B.pos,ok=b&&!B.fijo&&!B.chico&&!B.hueco()&&!B.viaje&&!B.anda&&true;q=ok?q+1:0;p.hidden=q<30;
   if(ok&&!p.hidden){const w=p.offsetWidth||44,h=p.offsetHeight||18,r=B.boton.getBoundingClientRect(),cw=document.documentElement.clientWidth;n++;const k=[r.left,r.top,cw].map(Math.round).join();
    if(k!==ult||n%30===0){ult=k;const m=r.top+r.height/2-8,abajo=[Math.min(r.left+(r.width-w)/2,cw-w-6),r.bottom+2],der=[r.right+8,m],izq=[r.left-w-8,m];
     lug=[der,izq,abajo].find(([x,y])=>libre(x,y,w,h))||null}
    p.style.visibility=lug?'':'hidden';if(lug)p.style.transform=`translate(${lug[0]+scrollX}px,${lug[1]+scrollY}px)`}
   requestAnimationFrame(mira)};
  requestAnimationFrame(mira)}
 B.nace();
 // ——— Habla solo cuando algo está mal. El saludo cuenta como una de las dos veces
 if(O.cuida){let veces=O.saluda&&!B.chico&&!S.guarda('kataribe-vino')?1:0,peor=null;
  setInterval(()=>{if(document.hidden)return;const m=O.cuida(),k=m?m[0]:null,h=B.hueco();if(k===peor)return;
   if(!k){peor=null;B.avisa(false);if(h&&h.cuida)B.cierra(true);return}
   if(h&&!h.cuida||B.viaje||$('dialog[open]'))return;
   peor=k;if(veces>1)return;veces++;B.chico?B.avisa(true):avisa(m[1],{solo:1,cuida:1})},1000)}
 if(O.saluda&&!B.chico&&!S.guarda('kataribe-vino'))setTimeout(()=>{if(B.hueco()||O.cuida&&O.cuida())return;B.hace('saludo');avisa(O.saluda,{solo:1})},QUIETO?0:900);if(O.saluda)S.guarda('kataribe-vino','si');
 return B};
