/* ayudas.js — textos, números, tiempos y «escribir sólo lo que cambió». Después de textos.js.
   Todo queda en Marca: const {T,n,pct,usd,durL,pon,fila,hueso,esc}=Marca */
(()=>{const S=window.Marca,L=()=>S.l;
S.$=(s,r=document)=>r.querySelector(s);S.$$=(s,r=document)=>[...r.querySelectorAll(s)];
S.QUIETO=matchMedia('(prefers-reduced-motion: reduce)').matches;S.ESC=()=>innerWidth>=1000;S.alIdioma=[];
// Idioma: el que ya puso la página (<html lang>). En una página sin servidor: Marca.idioma(Marca.eligeIdioma())
const LOCS={es:'es-AR',en:'en-US',pt:'pt-BR',ru:'ru-RU',ja:'ja-JP',zh:'zh-CN'};
S.l=(document.documentElement.lang||'es').slice(0,2);if(!S.textos[S.l])S.l='en';S.LOC=()=>LOCS[S.l];
S.guarda=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}return null};
S.eligeIdioma=()=>[new URLSearchParams(location.search).get('lang'),S.guarda('kataribe-lang'),...(navigator.languages||[])].map(x=>x&&x.slice(0,2).toLowerCase()).find(x=>S.textos[x])||'en';
S.idioma=l=>{S.l=l;document.documentElement.lang=l;S.alIdioma.forEach(f=>f(l))};
S.sumar=o=>{for(const l in o)Object.assign(S.textos[l]??={},o[l])};
const T=S.T=(k,v)=>{const s=S.textos[S.l][k]??S.textos.en[k]??S.textos.es[k]??k;return v?s.replace(/\{([\w.]+)\}/g,(m,c)=>v[c]??m):s};
// Luz: 'light', 'dark' o null (la del equipo). La barra del teléfono toma el mismo color que el papel.
S.luz=t=>{const r=document.documentElement;t?r.dataset.theme=t:delete r.dataset.theme;const c=getComputedStyle(r).getPropertyValue('--fondo').trim();S.$$('meta[name=theme-color]').forEach(m=>m.content=c)};
const N=S.N='\u00a0',esc=S.esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
S.M=s=>s?s[0].toLocaleUpperCase(S.LOC())+s.slice(1):s;
// Números, con la escritura del idioma elegido
const _n={},nf=o=>_n[L()+JSON.stringify(o)]??=new Intl.NumberFormat(S.LOC(),o);
const n=S.n=(v,d=0,min=d)=>nf({maximumFractionDigits:d,minimumFractionDigits:min}).format(v);
S.pct=(v,d=1)=>n(Math.abs(v)*100,d)+N+'%';S.usd=v=>'US$'+N+n(v,Math.abs(v)<1&&v?3:2);
// Número grande: los decimales y la unidad van chicos. Sirve en los seis idiomas (coma o punto)
S.num=(v,d,u)=>{const p=nf({maximumFractionDigits:d,minimumFractionDigits:d}).formatToParts(v),i=p.findIndex(x=>x.type==='decimal'),t=a=>a.map(x=>x.value).join('');return(i<0?t(p):t(p.slice(0,i))+'<small>'+t(p.slice(i))+'</small>')+(u?`<i>${u}</i>`:'')};
// Lo que escribe la persona: coma o punto, los dos valen. Devuelve NaN si no es un número
S.lee=s=>{s=String(s).replace(/[\s\u00a0']/g,'');const c=s.lastIndexOf(','),p=s.lastIndexOf('.');if(c>=0&&p>=0)s=c>p?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');else if((s.match(/[.,]/g)||[]).length>1)s=s.replace(/[.,]/g,'');else s=s.replace(',','.');return /^\d*\.?\d*$/.test(s)&&/\d/.test(s)?+s:NaN};
// Tiempos: dur «3 h» para renglones, durL «3 horas» para frases
const UN={es:['s','min','h','d'],en:['s','min','h','d'],pt:['s','min','h','d'],ru:['с','мин','ч','д'],ja:['秒','分','時間','日'],zh:['秒','分钟','小时','天']};
const corte=ms=>{const s=Math.max(0,ms/1000);return s<90?[s,0]:s<5400?[s/60,1]:s<172800?[s/3600,2]:[s/86400,3]};
S.dur=(ms,d=0)=>{const[v,i]=corte(ms);return n(v,i?0:d)+(/ja|zh/.test(L())?'':N)+(UN[L()]||UN.en)[i]};
S.durL=(ms,d=0)=>{const[v,i]=corte(ms),s=nf({style:'unit',unit:['second','minute','hour','day'][i],unitDisplay:'long',maximumFractionDigits:i?0:d}).format(v);return L()==='ru'?s.replace(/(секунд|минут)а$/,'$1у'):s};
// La hora va de 0 a 23 («14:05»), salvo en inglés
const _d={};S.fecha=(t,o={day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})=>(_d[L()+JSON.stringify(o)]??=new Intl.DateTimeFormat(S.LOC(),L()==='en'?o:{...o,hourCycle:'h23'})).format(t);
// Cuándo pasó: «hace 3 min» si fue en las últimas 24 horas; si no, la fecha
S.cuando=t=>Date.now()-t<864e5?T('n.hace',{x:S.dur(Date.now()-t)}):S.fecha(t);
// Plural: clave0, clave1, clave (y en ruso clave.few, clave.many)
S.pl=(k,v)=>{const hay=q=>S.textos[L()][q];if(v===0&&hay(k+'0'))return k+'0';const c=new Intl.PluralRules(L()).select(v);if(c==='one'&&hay(k+'1'))return k+'1';return hay(k+'.'+c)?k+'.'+c:k};
// Escribe sólo la diferencia: lo abierto, elegido o enfocado sigue igual cuando llega un dato
const propio=e=>e.classList&&e.classList.contains('habla');
function sinc(v,nu){const a=[...v.childNodes].filter(e=>!propio(e)),b=[...nu.childNodes];
 if(a.length!==b.length||a.some((e,i)=>e.nodeName!==b[i].nodeName||e.dataset&&e.dataset.x!==b[i].dataset.x)){const h=S.B&&S.B.hueco();if(h&&v.contains(h.e))S.B.tira();v.replaceChildren(...b);return}
 a.forEach((e,i)=>{const q=b[i];if(e.nodeType===3){if(e.data!==q.data)e.data=q.data;return}if(e.nodeType!==1)return;
  for(const t of[...q.attributes]){let w=t.value;if(t.name==='class')for(const c of['en','apunta'])if(e.classList.contains(c))w+=' '+c;if(e.getAttribute(t.name)!==w)e.setAttribute(t.name,w)}
  for(const t of[...e.attributes])if(!q.hasAttribute(t.name)&&!/^(open|aria-expanded)$/.test(t.name)&&!(t.name==='class'&&/\ben\b|apunta/.test(t.value)))e.removeAttribute(t.name);
  sinc(e,q)})}
S.pon=(s,h)=>{const e=typeof s==='string'?S.$(s):s;if(!e||e._h===h)return;e._h=h;const t=document.createElement('template');t.innerHTML=h;sinc(e,t.content)};
// Trozos de HTML que se repiten. x = clave del número: se toca la fila entera y el bichito lo explica
S.tocable=x=>x?` data-x="${x}" tabindex="0" role="button"`:'';
// título de bloque en dos tonos, adentro de un h2.dice; cargando, los dos en barras grises
S.dice=(noticia,resto,lee)=>lee?S.hueso(noticia+' '+resto):`${noticia} <span>${resto}</span>`;
S.fila=(l,v,x)=>`<div class="fila"${S.tocable(x)}><span>${l}</span><b>${v}</b></div>`;
// Renglón que lleva a otra pantalla (a, href) o que abre una hoja (dialogo=1: suma aria-haspopup). v puede ser un .chap
S.abre=(l,v,href,dialogo)=>`<a class="fila" href="${esc(href)}"${dialogo?' aria-haspopup="dialog"':''}><span>${l}</span>${v?`<b>${v}</b>`:''}</a>`;
// Renglón de una fuente que no contestó: lo dice en su lugar
S.falto=l=>S.fila(`${l}<small>${esc(T('x.no'))}</small>`,esc(T('x.sin'))).replace('>',' data-falto>');
S.hueso=t=>`<span class="hueso" aria-hidden="true">${t}</span>`;
S.sello=leido=>`<span class="sello">${esc(T('n.leido',{x:S.dur(Date.now()-leido)}))}</span>`;
S.det=(fuente,leido)=>`<i class="k${leido==null?' hueco':''}"></i>${esc(fuente)}${leido==null?'':' · '+esc(T('n.leido',{x:S.dur(Date.now()-leido)}))}`;
// Cambio: menos de 0,1 % es «casi igual» y no lleva triángulo
S.cambio=(d,tras='',x)=>{const q=Math.abs(d)<.001;return `<span class="hoy${q?' quieta':d<0?' baja':''}"${S.tocable(x)}>${q?`<span>${esc(T('x.igual'))}</span>`:`<span class="tri" aria-hidden="true">${d<0?'▼':'▲'}</span><span class="sr">${esc(T(d<0?'x.bajo':'x.subio'))} </span><span>${S.pct(d)}</span>`}${tras?`<span>${esc(tras)}</span>`:''}</span>`};
// Ventana: <dialog class="hoja">. Se cierra con su cruz (data-cierra), con Escape o tocando afuera
S.hoja=d=>{if(!d._l){d._l=1;d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-cierra]'))d.close()})}d.showModal()};
// Una elección entre pocas (.seg)
S.elige=(g,f)=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.$$('button',g).forEach(q=>q.setAttribute('aria-pressed',q===b));f(b)});
// La luz elegida se recuerda en 'mm-theme', la misma clave del Portal instalado. Sin elegir, la del aparato. Marca.luces($('#luz')) es el botón de arriba: apretado es noche. Elegir la misma que tiene el aparato es volver a seguirlo
const de=matchMedia('(prefers-color-scheme: dark)'),g=S.guarda('mm-theme'),sabe=/^(light|dark)$/.test(g);const pinta=()=>S.luz(document.documentElement.dataset.theme||(sabe?g:null));pinta();
de.addEventListener('change',()=>document.documentElement.dataset.theme||S.luz(null));
S.luces=e=>{const noche=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':de.matches},di=()=>{e.setAttribute('aria-pressed',noche());e.setAttribute('aria-label',e.title=T('a.noche'))};
 di();S.alIdioma.push(di);de.addEventListener('change',di);e.onclick=()=>{const n=!noche(),l=n===de.matches?null:n?'dark':'light';S.luz(l);S.guarda('mm-theme',l);di()}};
// Las fuentes de la página y cuándo un dato es viejo. No hay un plazo elegido: es viejo por un hecho de su fuente (ESTANDAR.md, 8)
//   lee: por cada fuente, async({signal})=>({d,v,cabeza,vence}). d, el dato; si no se pudo leer, que tire un error.
//        signal corta el pedido cuando la fuente se da por callada: pasásela a cada fetch
//        Si la fuente los dice: v, su bloque o versión; cabeza, el último que ella conoce; vence, hasta cuándo vale (ms)
//   cada: cada cuánto se pide. Es cadencia: nunca se compara con la edad de un dato · cambio(): algo cambió, pintá
// La página llama a toca() una vez por segundo, si se la está mirando
S.fuentes=({lee,cada,cambio})=>{const F=Object.fromEntries(Object.keys(lee).map(k=>[k,{e:'lee',ms:null,d:null}]));
 const yo={lee,cada,F,
  // lee | ok | viejo | no
  est:k=>{const f=F[k];return f.e==='ok'&&(f.mal||f.vence!=null&&Date.now()>=f.vence)?'viejo':f.e},
  // Contestó. Es viejo igual si sigue en la misma versión de antes y ella misma dice que hay otra; su edad es la de cuando avanzó
  llega(k,r){const f=F[k],quieta=r.v!=null&&r.v<r.cabeza&&r.v<=f.v;Object.assign(f,{e:'ok',ms:quieta?f.ms:Date.now(),d:r.d,v:r.v,vence:r.vence,mal:quieta});cambio()},
  // No contestó o contestó mal. Lo último leído se queda, viejo; si nunca hubo nada, falta
  falla(k){const f=F[k];if(f.d==null)f.e='no';else f.mal=true;cambio()},
  // Vale toda respuesta más nueva que la última oída; una falla, sólo si es del último pedido. Cortado no llega más: ni tarde, ni como falla
  // del que lo reemplazó. La fuente que no mira signal sigue abierta, y su respuesta tardía vale por la misma cuenta
  pide(k){const f=F[k],n=f.pide=f.n=(f.n||0)+1,mia=()=>F[k]===f,c=f.corta=new AbortController;
   (async()=>{const r=await lee[k]({signal:c.signal});if(r?.d==null)throw Error('sin dato');return r})().then(r=>{if(!mia()||n<=(f.oida||0))return;f.oida=n;if(f.pide===n)f.pide=0;yo.llega(k,r)},()=>{if(mia()&&f.pide===n){f.pide=0;yo.falla(k)}})},
  // Tocaba leer de nuevo y el pedido anterior sigue sin respuesta, o se salteó un turno entero (equipo dormido, página escondida): lo que hay es viejo.
  // Por ese mismo hecho se corta el que no contestó: si no, se junta uno colgado por turno y traban a las otras fuentes del mismo host.
  // Una fuente que siempre tarda más que un turno no llega a contestar, y se ve: su dato sigue viejo, o falta
  toca(){const ya=Date.now();for(const k in F){const f=F[k];if(ya<f.toca)continue;if(f.pide||ya>=f.toca+cada)yo.falla(k);if(f.pide)f.corta?.abort();f.toca=ya+cada;yo.pide(k)}}};
 return yo};
})();
