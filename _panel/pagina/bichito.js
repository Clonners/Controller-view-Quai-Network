// bichito.js — el ser de Kataribe: su cuerpo, sus gestos, cómo camina y cómo habla. Los textos salen de T() en seis idiomas.
// Lo DIBUJA el motor real, sin tocarlo (window.Ser5, en _estandar/ser/ser.js: forma, dibujar y pistaDe).
// Acá va lo que una página ajena necesita: dónde está, cómo llega, qué gesto hace y por qué, y el texto al lado de lo que explica.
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
    const pv=Voz.pista(); if(pv&&pv.ev){ const h=pv.reloj(); let v=null; for(const e of pv.ev){ if(e[0]>h) break; v=e; } if(v) p.boca=v[1]; } else if(boca){ if(t>boca.t0+boca.fin) boca=null; else { let v=null; for(const e of boca.ev){ if(e[0]>t-boca.t0) break; v=e; } if(v) p.boca=v[1]; } }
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
    anima(.2,k=>{ const q=suave(k); e.style.height=a0+(alto-a0)*q+'px'; if(v0) vieja.e.style.height=v0*(1-q)+'px'; const d=de.getBoundingClientRect().top-y0; if(v0&&Math.abs(d)>.5&&!o.libre) scrollBy(0,d); },()=>{ if(v0) vieja.e.remove(); e.style.height=''; aVista(e,o.ver,o.tope); });
    const yo=H; let espera=.12; H.escribe=()=>{ if(H!==yo||yo.va) return; yo.va=1; if(QUIETO) return; const pi=pista(t,VEL); boca={...pi,t0:ahora()}; if(o.gesto) b.hace(o.gesto,o.g||{}); anima(t.length/VEL,k=>H===yo?letra(Math.round(t.length*k)):letra(t.length)); };
    b.animo=o.ojos||b.base||'tranquilo'; b.ult=ahora(); b.sent=false;
    b.alHablar&&b.alHablar(H); if(!b.viaje) setTimeout(()=>H===yo&&H.escribe(),espera*1000); setTimeout(()=>H===yo&&H.escribe(),1000); return H; };
  function pista(t,vel){ try{ const p=V.pistaDe(t,X.l,vel); return {ev:p.ev,fin:p.fin}; }catch(e){ return {ev:[[0,'_']],fin:0}; } }
  function aVista(e,v,tope){ if(RAIZ.hasAttribute('data-ka-entrada')||$('.ka-entrada')){ setTimeout(()=>e.isConnected&&aVista(e,v,tope),200); return; } const r=e.getBoundingClientRect(), pie=innerWidth<1000?92:24, d=(v==='tx'?$('.tx',e):v||e).getBoundingClientRect().bottom-(innerHeight-pie); const q=tope&&$(tope), m=Math.min(d,r.top-110,q&&q.offsetParent?q.getBoundingClientRect().top-44:1e9); if(m>0&&!b.sinMirar) baja(m); } // tope: lo que no puede irse de la vista cuando habla por su cuenta
  function baja(d){ if(QUIETO){ scrollBy(0,d); return; } let y=0; anima(.3,k=>{ const n=d*suave(k); scrollBy(0,n-y); y=n; }); } b.baja=baja;
  b.cierra=(aCasa)=>{ callar(); if(!H) return; const h=H; H=null; h.de&&h.de.classList.remove('en'); h.de&&h.de.removeAttribute('aria-expanded'); b.animo=b.base||'tranquilo'; boca=null; const v=h.e.offsetHeight; h.e.style.height=v+'px'; if(h.e.contains(document.activeElement)&&h.de) h.de.focus({preventScroll:true}); anima(.16,k=>h.e.style.height=v*(1-suave(k))+'px',()=>h.e.remove()); if(aCasa&&b.alCallar) b.alCallar(h); };
  b.tira=()=>{ callar(); if(H){ H.de&&H.de.classList.remove('en'); H.e.remove(); H=null; } boca=null; b.animo=b.base||'tranquilo'; };
  // Voz: sólo si la pedís, frase por frase (voz.js)
  function callar(){ Voz.calla(); }
  function enVoz(h=H){ if(!h) return; const bt=$('.voz',h.e); if(Voz.suena()){ callar(); boca=null; return; } boca=null;
    Voz.dice(h.t,X.l,bt,()=>{ if(h.e.isConnected&&!h.sinvoz){ h.sinvoz=1; const n=document.createElement('p'); n.className='nota'; n.textContent=T('a.voz.no'); $('.tx',h.e).after(n); h.e.style.height=''; } },()=>{}); }
  b.enVoz=enVoz; b.vivo=vivo; b.ICO=ICO;
  // ——— Tocarlo
  let toques=[]; b.toque=(x,y)=>{ const t=ahora(); b.ult=t; if(b.chico) return 'chico'; if(b.sent){ b.sent=false; b.hace('despierta'); return 'despierta'; }
    toques=toques.filter(v=>t-v<1.2); toques.push(t); const c=b.caja, fx=(x-c.x)/c.w, fy=(y-c.y)/c.h; if(x==null||fy<.6) b.hace('cosquillas',{mucha:toques.length>=3}); else b.hace('tiron',{i:lim(Math.floor(fx*4),0,3)}); return toques.length; };
  b.encoge=v=>{ b.chico=v; b.ult=ahora(); X.alEncoger&&X.alEncoger(v); b.crece=1; rotulo(); };
  b.chico=!!X.chico;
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
