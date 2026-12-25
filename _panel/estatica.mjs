// estatica.mjs — lo que ve quien no tiene el programa: la página sin programa, en español.
// Todo sale de muestra.json y de los mismos textos de la página. Los números se escriben acá, sin Intl: así el resultado
// es idéntico en cualquier computadora y «armar.mjs --comprobar» puede compararlo letra por letra.
import fs from 'node:fs';import{createRequire}from'node:module';
const{pulso}=createRequire(import.meta.url)('./lecturas.js');
const aca=new URL('pagina/',import.meta.url),TEXTOS=JSON.parse(fs.readFileSync(new URL('textos.json',aca),'utf8')),NUEVOS=new Function(fs.readFileSync(new URL('textos.js',aca),'utf8')+'\nreturn NUEVOS')();
const UN=['s','min','h','d'],N='\u00a0',MES='ene feb mar abr may jun jul ago sep oct nov dic'.split(' ');
const PROG='Versión sin programa: datos reales grabados el {x}. Con el programa activo se leen en vivo.';
export function decir(m){
 const T=(k,v)=>{const s=NUEVOS.es[k]??TEXTOS.es[k];if(s==null)throw new Error(`falta el texto ${k}`);return v?s.replace(/\{([\w.]+)\}/g,(_,c)=>{if(!(c in v))throw new Error(`falta el dato ${c} de ${k}`);return v[c]}):s};
 const n=(v,d=0,min=d)=>{let[a,b='']=Math.abs(v).toFixed(d).split('.');while(b.length>min&&b.endsWith('0'))b=b.slice(0,-1);return(v<0?'-':'')+a.replace(/\B(?=(\d{3})+$)/g,'.')+(b?','+b:'')};
 const M=s=>s[0].toUpperCase()+s.slice(1),pct=(v,d=1)=>n(Math.abs(v),d)+N+'%',quai=(v,d=2)=>n(v,d)+N+'Quai',qi=(v,d=2)=>n(v,d,0)+N+'Qi';
 const dur=(ms,dec=0)=>{const s=Math.max(0,ms/1000),[v,i]=s<90?[s,0]:s<5400?[s/60,1]:s<172800?[s/3600,2]:[s/86400,3];return n(v,i?0:dec)+N+UN[i]};
 const f=new Date(m.t),dos=x=>String(x).padStart(2,'0'),hora=`${dos(f.getUTCHours())}:${dos(f.getUTCMinutes())} UTC`,[a,me,di]=[f.getUTCFullYear(),f.getUTCMonth(),f.getUTCDate()],cuando=`${di} ${MES[me]} ${a}, ${hora}`;
 const s=d=>Math.abs(d)<.1?T('x.igual'):T(d>0?'x.subio':'x.bajo')+' '+pct(d),dif=(m.precio/m.red.precio-1)*100;
 const igual=Math.abs(dif)<.5,hubo=m.n24<2&&('t.hubo'+m.n24 in NUEVOS.es)?'t.hubo'+m.n24:'t.hubo';
 // el mismo título en dos tonos de la página
 const tit=(k,b,v)=>({dos:[T(k,v),b]});
 return{T,cuando,aviso:PROG.replace('{x}',cuando),quai:n(m.precio,2),usd:m.usd==null?null:n(m.usd,m.usd<1?3:2)+N+'USD',dia:{d:m.d1,t:pct(m.d1),x:T(m.d1>0?'x.subio':'x.bajo'),igual:Math.abs(m.d1)<.1},
  bloques:[
   {id:'mercado',f:[m.usd!=null&&[M(T('e.dex.usd')),'≈ '+n(m.usd,m.usd<1?3:2)+N+'USD'],[M(T('x.undia')),s(m.d1)],[M(T('x.en',{x:T('n.semana')})),s(m.d7)],[M(T('e.dex.max')),quai(m.max)],[M(T('e.dex.min')),quai(m.min)],[M(T('e.dex.edad')),dur(m.t-m.ult)]].filter(Boolean)},
   {id:'montos',t:T('_caja.montos'),f:m.montos.map(([x,r,c])=>[qi(x),quai(r),T('e.v.costo')+' '+pct(c,2)])},
   {id:'hoy',...(m.n24!=null?tit('t.mer.'+pulso(m.n24),T(hubo,{n:n(m.n24)})):{t:T('_caja.mercado')}),f:[[M(T('e.dex.n24')),n(m.n24)],[M(T('e.dex.vol24')),qi(m.vol24,0)],[M(T('x.hondo')),qi(Math.floor(m.hondo),0)],[M(T('e.dex.fondo.qi')),n(m.wqi)+N+'WQI'],[M(T('e.dex.fondo.quai')),quai(m.quai,0)]]},
   {id:'directo',...tit(igual?'x.conred.igual':dif>0?'t.man.mas':'t.man.menos',T(!igual&&dif<0?'t.man.pero':'t.man.y'),{x:pct(dif)}),f:[[T('_caja.red'),quai(m.red.precio)],[T('_caja.mercado'),quai(m.precio)]],p:[T('t.man.nota')]},
   {id:'red',...tit('t.red.'+m.red.salud,m.red.salud==='bien'?T('t.red.cada',{'zona.media':dur(m.red.media*1e3,1)}):''),f:[[M(T('x.red.edad')),dur(m.red.es)],[M(T('x.red.media')),dur(m.red.media*1e3,1)]]},
   {id:'mineria',t:T('_caja.pool'),f:[],p:[T('x.nodo.grab')]}]}}
// ——— La página sin programa: la misma cara, sin nada que tocar salvo los enlaces
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const curva=c=>{const W=600,H=120,lo=Math.min(...c),hi=Math.max(...c),y=v=>(6+(hi-v)/((hi-lo)||1)*(H-12)).toFixed(1),x=i=>(i/(c.length-1)*W).toFixed(1);let d=`M0 ${y(c[0])}`;for(let i=1;i<c.length;i++)d+=`H${x(i)}`+(c[i]!==c[i-1]?`V${y(c[i])}`:'');return`<svg class="sincurva" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>`};
export function sinPrograma(m,logo){const d=decir(m),T=d.T,B=Object.fromEntries(d.bloques.map(b=>[b.id,b])),fila=x=>`<div class="fila"><span>${esc(x[0])}</span><b>${esc(x[1])}</b></div>`,caja=b=>`<section class="bl">${b.dos?`<h2 class="dice">${esc(b.dos[0])}${b.dos[1]?` <span>${esc(b.dos[1])}</span>`:''}</h2>`:`<h2>${esc(b.t)}</h2>`}${b.f.map(fila).join('')}${(b.p||[]).map(p=>`<p class="nota">${esc(p)}</p>`).join('')}</section>`;
 const mo=B.montos,h=B.mercado;return`<header class="cab"><a class="logo" href="./" aria-label="Kataribe">${logo}<b lang="ja" translate="no">語り部</b></a></header>
<div class="sinp"><h1 class="sr">Kataribe Dashboard</h1><p class="nota" role="note">${esc(d.aviso)}</p>
<div class="dos"><section class="bl"><h2>${esc(T('_caja.precio'))}</h2><div class="num valor">${d.quai.slice(0,-3)}<small>${d.quai.slice(-3)}</small><i>Quai</i></div>${d.usd?`<div class="usd">≈ ${d.usd}</div>`:''}<div class="hoy${d.dia.igual?' quieta':d.dia.d<0?' baja':''}">${d.dia.igual?esc(T('x.igual')):`${esc(d.dia.x)} ${d.dia.t}`} <span>${esc(T('x.undia'))}</span></div>${curva(m.curva)}${h.f.slice(d.usd?2:1).map(fila).join('')}</section>
<section class="bl"><h2>${esc(mo.t)}</h2><table class="sint"><thead><tr><th>${esc(T('e.v.qi'))}</th><th>${esc(T('e.v.con'))}</th><th>${esc(T('e.v.costo'))}</th></tr></thead><tbody>${mo.f.map((x,i)=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[2].slice(T('e.v.costo').length+1)}</td></tr>`).join('')}</tbody></table></section>
${caja(B.hoy)}${caja(B.directo)}${caja(B.red)}${caja(B.mineria)}</div></div>`}
