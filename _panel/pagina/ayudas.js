// ayudas.js — lo que usan todas las piezas: buscar en la página, textos en seis idiomas, números, tiempos y cambiar sólo lo que cambió.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const QUIETO=matchMedia('(prefers-reduced-motion: reduce)').matches||SOLO.has('quieto'),ESC=()=>innerWidth>=1000,D=X.mundo;
const LOCS={es:'es-AR',en:'en-US',pt:'pt-BR',ru:'ru-RU',ja:'ja-JP',zh:'zh-CN'},LOC=()=>LOCS[X.l],AHORA=()=>Date.now();
const T=(k,v)=>{const s=NUEVOS[X.l][k]??TEXTOS[X.l][k]??NUEVOS.es[k]??TEXTOS.es[k]??k;return v?s.replace(/\{([\w.]+)\}/g,(m,c)=>v[c]??'—'):s};
const M=s=>s?s[0].toLocaleUpperCase(LOC())+s.slice(1):s,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),N='\u00a0';
// Números: siempre con la escritura del idioma elegido
const _nf={},nf=(o)=>{const k=X.l+JSON.stringify(o);return _nf[k]??=new Intl.NumberFormat(LOC(),o)};
// Un número que no llegó se escribe «—»: nunca un cero inventado
const n=(v,d=0,min=d)=>v==null||!isFinite(v)?'—':nf({maximumFractionDigits:d,minimumFractionDigits:min}).format(v),pct=(v,d=1)=>v==null||!isFinite(v)?'—':n(Math.abs(v)*100,d)+N+'%',quai=(v,d=2)=>n(v,d)+N+'Quai',qi=(v,d=2)=>n(v,d,0)+N+'Qi';
const usd=v=>n(v,Math.abs(v)<1?3:2)+N+'USD',auto=v=>n(v,v>=100?0:v>=10?1:2,0);
// Tiempos: cortos en los renglones («3 h»), con todas las letras en las frases («3 horas»)
const UN={es:['s','min','h','d'],en:['s','min','h','d'],pt:['s','min','h','d'],ru:['с','мин','ч','д'],ja:['秒','分','時間','日'],zh:['秒','分钟','小时','天']};
const _corte=ms=>{const s=Math.max(0,ms/1000);return s<90?[s,0]:s<5400?[s/60,1]:s<172800?[s/3600,2]:[s/86400,3]};
const dur=(ms,dec=0)=>{if(ms==null||!isFinite(ms))return'—';const[v,i]=_corte(ms),q=n(v,i?0:dec);return q+(/ja|zh/.test(X.l)?'':N)+UN[X.l][i]};
const durL=(ms,dec=0)=>{if(ms==null||!isFinite(ms))return'—';const[v,i]=_corte(ms),s=nf({style:'unit',unit:['second','minute','hour','day'][i],unitDisplay:'long',maximumFractionDigits:i?0:dec}).format(v);return X.l==='ru'?s.replace(/(секунд|минут)а$/,'$1у'):X.l==='zh'?s.replace('秒钟','秒'):s};
const _df={},fecha=(t,o={day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})=>(_df[X.l+JSON.stringify(o)]??=new Intl.DateTimeFormat(LOC(),{...o,...(o.hour&&X.l!=='en'?{hourCycle:'h23'}:{})})).format(t);
// El plural lo decide el idioma: 0 y 1 tienen frase propia; en ruso, además, 2-4 y 5 o más
const pl=(k,v)=>{const hay=q=>NUEVOS[X.l][q]??TEXTOS[X.l][q];if(v===0&&hay(k+'0'))return k+'0';if(X.l==='ru'){const c=new Intl.PluralRules('ru').select(v);if(c==='one'&&hay(k+'1'))return k+'1';if(hay(k+'.'+c))return k+'.'+c}else if(v===1&&hay(k+'1'))return k+'1';return k};
// Escribe sólo la diferencia: lo que está abierto, elegido o enfocado sigue igual cuando llega un dato nuevo
const _propio=e=>e.classList&&e.classList.contains('habla');
function sinc(v,nu){const a=[...v.childNodes].filter(e=>!_propio(e)),b=[...nu.childNodes];
 if(a.length!==b.length||a.some((e,i)=>e.nodeName!==b[i].nodeName||e.dataset&&e.dataset.x!==b[i].dataset.x)){const h=B.hueco();if(h&&v.contains(h.e))B.tira();v.replaceChildren(...b);return}
 a.forEach((e,i)=>{const q=b[i];if(e.nodeType===3){if(e.data!==q.data)e.data=q.data;return}if(e.nodeType!==1)return;
  for(const t of[...q.attributes]){let w=t.value;if(t.name==='class')for(const c of['en','apunta'])if(e.classList.contains(c))w+=' '+c;if(e.getAttribute(t.name)!==w)e.setAttribute(t.name,w)}
  for(const t of[...e.attributes])if(!q.hasAttribute(t.name)&&!/^(open|aria-expanded)$/.test(t.name)&&!(t.name==='class'&&/\ben\b|apunta/.test(t.value)))e.removeAttribute(t.name);
  sinc(e,q)})}
const pon=(s,h)=>{const e=typeof s==='string'?$(s):s;if(e._h===h)return;e._h=h;const t=document.createElement('template');t.innerHTML=h;sinc(e,t.content)};
const tocable=x=>x?` data-x="${x}" tabindex="0" role="button"`:'',fila=(l,v,x)=>`<div class="fila"${tocable(x)}><span>${l}</span><b${x?' class="x"':''}>${v}</b></div>`,hueso=(n,c='')=>`<span class="hueso ${c}" style="--n:${n}" aria-hidden="true"></span>`;
