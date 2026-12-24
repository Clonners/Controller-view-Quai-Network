/* curva.js — la curva que se toca. Después de ayudas.js.
   <div class="graf" id="g" role="slider" tabindex="0" data-x="semana"></div>
   const c=Marca.curva(Marca.$('#g'),{
     datos:dias=>null | {ini, pasos:[[ms,valor],…], ahora}   null = todavía leyendo (línea punteada). ini: valor al empezar el tramo
     dias:7, texto:v=>'186,03 Quai', corto:v=>'186,03', titulo:dias=>'Precio de los últimos '+dias+' días', abajo:dias=>'en '+dias+' días',
     tabla:Marca.$('#tabla')                               un .sr: la misma curva en palabras, para quien no la ve
   });  c.dibuja() cuando llega un dato · c.dias=1;c.dibuja() para otro tramo
   Son escalones: el valor sólo cambia cuando cambió de verdad; no se inventan puntos en el medio. */
Marca.curva=(G,o)=>{const S=Marca,{esc,n,pct,T,fecha,LOC}=S,DIA=864e5,HORA=36e5;
 const c={el:G,dias:o.dias||7,en:0,sel:null,_g:null,lista:()=>!!o.datos(c.dias),dibuja,pon:null,alMover:null,alSoltar:null,alTocar:null,alEmpezar:null,ocupado:null,o,radio:5.8,lugar:()=>0}; // radio: del punto, con la mitad de su borde · lugar(): lo que se guarda a la derecha de la punta para el bichito
 const corto=o.corto||(v=>n(v,2)),texto=o.texto||corto,id='c'+Math.random().toString(36).slice(2,7);let _s='';
 function dibuja(){const W=G.clientWidth;if(!W)return;const D=o.datos(c.dias),compu=S.ESC(),R=c.dias,ml=compu?2:innerWidth<=350?18:24,mr=(compu?14:ml)+c.lugar(),H=o.alto?o.alto():compu?Math.max(210,Math.min(380,innerHeight-505)):Math.max(172,Math.min(222,innerHeight-496)),my=compu?78:74,mb=26,cola=14,A=W-ml-mr-cola,t1=o.hasta?o.hasta():Date.now(),t0=t1-R*DIA;
  const pu=D?[[t0,D.ini],...D.pasos.filter(h=>h[0]>t0&&h[0]<=t1),[t1,D.ahora]]:[[t0,1],[t1,1]],ys=pu.map(p=>p[1]);let lo=Math.min(...ys),hi=Math.max(...ys);const max=hi,min=lo;if(hi-lo<Math.abs(hi)*.004||hi===lo){const m=(hi+lo)/2,e=Math.abs(m)*.002||1;lo=m-e;hi=m+e}
  const X=t=>ml+(t-t0)/(t1-t0)*A,Y=v=>D?my+(hi-v)/(hi-lo)*(H-my-mb):my+(H-my-mb)*.5,val=t=>{let v=pu[0][1];for(const[a,p]of pu){if(a>t)break;v=p}return v};
  // la cola: «ahora» es un tramito y no un filo, con el punto parado en su final
  let d=`M${X(pu[0][0]).toFixed(1)} ${Y(pu[0][1]).toFixed(1)}`;for(const[t,v]of pu.slice(1))d+=`H${X(t).toFixed(1)}V${Y(v).toFixed(1)}`;const x1=W-mr;d+=`H${x1.toFixed(1)}`;
  const yi=Y(pu[0][1]),xs=c.sel==null?x1:X(c.sel),vs=c.sel==null?ys.at(-1):val(c.sel);
  let s=`<svg width="${W}" height="${H}" aria-hidden="true"><defs><clipPath id="${id}a"><rect x="0" y="-9" width="${W}" height="${(yi+9).toFixed(1)}"/></clipPath><clipPath id="${id}b"><rect x="0" y="${yi.toFixed(1)}" width="${W}" height="${H}"/></clipPath></defs>`;
  if(!D)s+=`<path class="ref" d="${d}"/>`;else{const a=d+`V${yi.toFixed(1)}H${ml}Z`;
   s+=`<path class="r a" clip-path="url(#${id}a)" d="${a}"/><path class="r b" clip-path="url(#${id}b)" d="${a}"/><path class="ref" d="M${ml} ${yi.toFixed(1)}H${x1.toFixed(1)}"/><path class="l a" clip-path="url(#${id}a)" d="${d}"/><path class="l b" clip-path="url(#${id}b)" d="${d}"/>`;
   // máximo, mínimo y comienzo: se escriben sólo donde no pisan la línea ni otra etiqueta
   const caja=(x,y,w)=>[x,y-12,x+w,y+3],pisa=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1],puestas=[],an=q=>corto(q).length*7.4,raya=k=>{for(let x=k[0]-2;x<=k[2]+2;x+=3){const t=t0+(x-ml)/A*(t1-t0),a=Y(val(t)),b=Y(val(t-3/A*(t1-t0)));if(Math.max(a,b)>k[1]-1&&Math.min(a,b)<k[3]+1)return true}return false};
   if(c.sel==null&&max!==min){const ext=(q,arr)=>{const i=pu.findIndex(p=>p[1]===q);if(i<0||i===pu.length-1)return;const w=an(q),x=Math.max(ml,Math.min(x1-c.radio-w,(X(pu[i][0])+X(pu[i+1][0]))/2-w/2));if(x+w>x1-c.radio)return;const y=arr?Y(q)-8:Y(q)+17;puestas.push(caja(x,y,w));s+=`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}">${esc(corto(q))}</text>`};ext(max,1);ext(min,0);
    fuera:for(let x=ml;x<x1-c.radio-an(D.ini);x+=14)for(const y of[yi-6,yi+16]){const k=caja(x,y,an(D.ini));if(y>H-2||raya(k)||puestas.some(p=>pisa(k,p)))continue;s+=`<text x="${x}" y="${y.toFixed(1)}">${esc(corto(D.ini))}</text>`;break fuera}}
   if(c.sel!=null)s+=`<path class="mira" d="M${xs.toFixed(1)} 46V${H-6}"/>`;
   const dif=D.ini?D.ahora/D.ini-1:0,f1=c.sel!=null?texto(vs):Math.abs(dif)<.001?T('x.igual'):(dif>0?'▲ ':'▼ ')+pct(dif),f2=c.sel!=null?fecha(c.sel):o.abajo?o.abajo(c.dias):'';
   s+=`<text class="f" x="${ml}" y="20">${esc(f1)}</text><text class="f2" x="${ml}" y="38">${esc(f2)}</text>`}
  s+=`<circle class="pt" cx="${xs.toFixed(1)}" cy="${Y(vs).toFixed(1)}" r="${c.radio-1}"/></svg>`;if(_s!==s){_s=s;G.innerHTML=s}
  const u=W-ml-mr;c._g={W,ml,mr,fin:{x:x1,y:Y(ys.at(-1))},t0,t1,pu,X:k=>ml+k*u,alt:x=>Y(val(t0+(Math.max(ml,Math.min(W-mr,x))-ml)/A*(t1-t0)+1)),k:x=>Math.max(0,Math.min(1,(x-ml)/u)),t:k=>Math.min(t1,t0+k*u/A*(t1-t0)),kt:t=>t>=t1?1:Math.max(0,(t-t0)/(t1-t0)*A/u)};
  const i=c.sel==null?pu.length-1:Math.max(0,pu.findLastIndex(p=>p[0]<=c.sel)),at={role:'slider','aria-label':o.titulo(c.dias),'aria-valuemin':0,'aria-valuemax':pu.length-1,'aria-valuenow':i,'aria-valuetext':D?texto(vs)+', '+(c.sel==null?T('x.ahora'):fecha(c.sel)):T('h.lee')};for(const k in at)if(G.getAttribute(k)!==String(at[k]))G.setAttribute(k,at[k]);
  if(o.tabla){const l=[],p=R===1?4*HORA:DIA;if(D){for(let t=t0;t<t1-1;t+=p)l.push([t,val(t)]);l.push([t1,D.ahora])}S.pon(o.tabla,D?`<table><caption>${esc(o.titulo(c.dias))}</caption><tbody>${l.map(([t,v])=>`<tr><th scope="row">${esc(fecha(t))}</th><td>${esc(texto(v))}</td></tr>`).join('')}</tbody></table>`:'')}}
 // El dedo, el mouse y el teclado
 let on=false,x0=0,tt=0,mov=0;const L=document.body,r=()=>c._g&&c.lista(),pone=k=>{const t=c._g.t(k),ya=t>=c._g.t1;c.sel=ya?null:t;dibuja();c.alMover&&c.alMover(ya?1:k)},m=e=>{e.pointerType==='mouse'&&L.classList.add('explora');pone(c._g.k(e.clientX-G.getBoundingClientRect().left))};
 const suelta=()=>{c.en=0;c.sel=null;L.classList.remove('explora');dibuja();c.alSoltar&&c.alSoltar()};
 const fin=e=>{if(!c.en)return;const toque=e.type==='pointerup'&&on&&!mov&&performance.now()-tt<350;on=false;suelta();if(toque&&c.alTocar)c.alTocar(e)};
 G.addEventListener('pointerdown',e=>{if(!r())return;c.alEmpezar&&c.alEmpezar();on=true;mov=0;x0=e.clientX;tt=performance.now();c.en=1;if(e.pointerType==='mouse')m(e);else try{G.setPointerCapture(e.pointerId)}catch(_){}}); // el dedo queda tomado por el gráfico entero: si no, al redibujar la línea se pierde
 G.addEventListener('pointermove',e=>{if(!r())return;if(on&&Math.abs(e.clientX-x0)>6)mov=1;if(on&&mov||e.pointerType==='mouse'){c.en=1;m(e)}});for(const t of['pointerup','pointerleave','pointercancel'])G.addEventListener(t,fin);
 c.pon=(x,tipo)=>{if(!r())return;if(tipo){c.en=1;m({clientX:x})}else suelta()};
 G.addEventListener('keydown',e=>{const p={ArrowLeft:-1,ArrowRight:1,PageUp:-7,PageDown:7,Home:-1e4,End:1e4}[e.key];if(p&&r()){e.preventDefault();const u=c._g.pu,i=c.sel==null?u.length-1:Math.max(0,u.findLastIndex(q=>q[0]<=c.sel)),j=Math.max(0,Math.min(u.length-1,i+p));c.en=1;pone(j===u.length-1?1:c._g.kt(u[j][0]+1))}else if(e.key==='Enter'&&r()){suelta();c.alTocar&&c.alTocar(e)}else if(e.key==='Escape'&&c.sel!=null)suelta()});
 G.addEventListener('blur',()=>{if(c.sel!=null)suelta()});
 new ResizeObserver(()=>dibuja()).observe(G);addEventListener('resize',dibuja);S.alIdioma.push(dibuja);return c};
