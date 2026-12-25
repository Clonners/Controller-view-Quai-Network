// mundo.mjs — el documento mínimo, el reloj propio y la red inventada con que corren las pruebas de esta carpeta
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';import{fileURLToPath}from'node:url';
export const RAIZ=path.resolve(process.argv[2]||fileURLToPath(new URL('../../',import.meta.url))),lee=f=>fs.readFileSync(path.join(RAIZ,'_panel',f),'utf8');
// la curva es la pieza del estándar, con su puente; una página de antes de eso no la tiene
const PIEZA=fs.existsSync(path.join(RAIZ,'_panel/pagina/marca.js'))?['marca','../_estandar/estandar/piezas/curva.js']:[];
const TEXTOS=lee('pagina/textos.json'),FUENTE=lee('lecturas.js')+'\nconst TEXTOS='+TEXTOS+';\n'+['textos','memoria','ayudas',...PIEZA,'panel'].map(p=>lee(p.includes('/')?p:`pagina/${p}.js`)).join('\n');
export const IDIOMAS=['es','en','pt','ru','ja','zh'],INICIO=Date.UTC(2026,11,23,12),ALTURA=9e6,suelta=async()=>{for(let i=0;i<6;i++)await new Promise(r=>setImmediate(r))};

// el texto sin etiquetas ni espacios: una frase partida en dos tonos sigue siendo la misma frase
export const llano=h=>h.replace(/<[^>]+>/g,'').replace(/[\s\u00a0]+/g,'');
// edades: hace cuántos segundos salió cada bloque al abrir, del más nuevo al más viejo · red: ok, cae, carga · min: con, sin, no, mudo, cayo, carga
// usd: cuánto vale 1 Quai en dólares; sin poner, no se puede leer · frases: textos puestos por la prueba en lugar de los de la página · voces: los idiomas con voz aprobada, en lugar de la lista de la página
// falla(ms, métodos): si devuelve verdadero, ese pedido a la red se corta; sirve para tropiezos sueltos
// historia: sin poner no hay mercado; {dias, precio(edad en días), cambios (cuántos en el último día)} es el archivo de la semana y el precio de ahora; 'no' es que no se puede leer
export async function abre({edades=[3,14,20,31,40,46,58,66,75,82],red='ok',min='con',historia=null,ancho=342,pantalla=390,idioma='es',seg=3,entrada=false,recuerdo=null,usd=null,frases=null,voces=null,noche=false,falla=()=>false}={}){let guardado=null;
 let ya=INICIO,cola=[],id=0;const s0=INICIO/1e3,ed=[...edades];while(ed.length<40)ed.push(ed.at(-1)+7);
 const tras=(f,ms=0)=>{cola.push({id:++id,t:ya+ms,f});return id},corta=i=>{cola=cola.filter(q=>q.id!==i)};
 const el=()=>{const c=new Set,o={dataset:{},childNodes:[],style:{},value:'',textContent:'',hidden:false,attrs:{},oye:{},addEventListener(t,f){(o.oye[t]??=[]).push(f)},after(x){o.sigue=x},setAttribute(k,v){o.attrs[k]=String(v)},getAttribute:k=>o.attrs[k]??null,removeAttribute(k){delete o.attrs[k]},hasAttribute:k=>k in o.attrs,
  replaceChildren(...h){o.childNodes=h},showModal(){},close(){},contains:()=>false,closest:()=>null,getBoundingClientRect:()=>({top:0,bottom:0,left:0,right:0}),querySelector:()=>null,querySelectorAll:()=>[],classList:{add:x=>c.add(x),remove:x=>c.delete(x),contains:x=>c.has(x),toggle:(x,v=!c.has(x))=>{v?c.add(x):c.delete(x);return v}}};return o};
 const hechos={},busca=s=>s==='dialog[open]'?null:hechos[s]??=el(),svg=el(),rot=[el(),el()],tira=busca('#tira');Object.assign(tira,{clientWidth:ancho,querySelector:s=>s==='svg'&&tira.innerHTML?svg:null,querySelectorAll:()=>rot});
 const oye={},dichos=[],doc={hidden:false,documentElement:el(),body:el(),activeElement:null,addEventListener(t,f){(oye[t]??=[]).push(f)},getElementById:i=>busca('#'+i),querySelector:busca,querySelectorAll:()=>[],createElement:()=>({set innerHTML(h){this.content={childNodes:[{nodeType:1,nodeName:'P'+ ++id,dataset:{},html:h}]}}})};
 const vale=historia?.precio||(()=>68),pal=x=>BigInt(Math.round(x*1e3)*1e15).toString(16).padStart(64,'0'),fondo='0x'+pal(2600)+pal(2600*vale(0))+BigInt(s0-900).toString(16).padStart(64,'0');
 const semana=()=>{const d=historia.dias,de=x=>ALTURA-Math.round(x*86400/8),ev=[];const c=historia.cambios;for(let k=0;k<=d*4;k++)if(c==null||d-k/4>1.01)ev.push([de(d-k/4),vale(d-k/4),1,10]);for(let k=c;k>0;k--){const x=k/(c+1);ev.push([de(x),vale(x),1,10])}return{v:1,par:/PAR='([^']+)'/.exec(FUENTE)[1],n:ALTURA,t:s0,anclas:[[de(d),s0-d*86400],[ALTURA,s0]],ev}};
 const J=o=>({ok:true,status:200,json:async()=>o,text:async()=>JSON.stringify(o)}),hex=n=>'0x'+n.toString(16),caido=()=>{throw new TypeError('sin respuesta')};
 const rpc=({id,method:m,params:p})=>({jsonrpc:'2.0',id,result:m==='quai_blockNumber'?hex(ALTURA):m==='quai_getBlockByNumber'?{woHeader:{number:p[0],timestamp:hex(s0-(ed[ALTURA-Number(p[0])]??ed.at(-1)+7*(ALTURA-Number(p[0]))))}}:m==='quai_getLogs'?historia==='no'?null:[]:m==='quai_call'&&historia?fondo:null});
 const pide=async(u,o)=>{u=decodeURIComponent(String(u));
  if(/rpc\.quai/.test(u)){if(red==='carga')return new Promise(()=>{});if(red==='cae')caido();const b=JSON.parse(o.body);if(falla(ya-INICIO,[b].flat().map(x=>x.method)))caido();return J(Array.isArray(b)?b.map(rpc):rpc(b))}
  if(/semana/.test(u)&&historia?.dias)return J(semana());if(/usd/.test(u)&&usd)return J({v:1,usd,t:s0-60,de:['a','b','c']});if(/semana|usd/.test(u))caido();
  if(min==='carga')return new Promise(()=>{});if(min==='no'||min==='cayo'&&ya-INICIO>5e3)caido();const con=min==='con';
  if(/stats/.test(u))return J({...(min==='mudo'?{}:{workersConnected:con?7:0,workersTotal:con?9:0}),hashrate:con?4.21e9:0,sharesValid:con?9120:0,sharesStale:con?80:0,sharesInvalid:con?4:0,blocksFound:con?23:0,blockHeight:ALTURA,uptime:3*86400});
  if(/workers/.test(u))return J({workers:con?[{address:'0x00'+'1'.repeat(38),name:'r1',isConnected:true,hashrate:6e8,sharesValid:1000,sharesStale:9,sharesInvalid:0}]:[]});if(/blocks/.test(u))return J({blocks:[]});caido()};
 const B=new Proxy({voz:!!recuerdo?.pagina?.voz,habla(v){this.voz=v},fijo:false,sigue:null,sent:false,g:null,anda:false},{get:(o,k)=>k in o?o[k]:(k==='hueco'?()=>null:k==='dice'?o=>void dichos.push(o):k==='G'?o.G={}:()=>{}),set:(o,k,v)=>(o[k]=v,true)});
 const S={document:doc,location:{search:'?quieto&idioma='+idioma},localStorage:{getItem:()=>recuerdo&&JSON.stringify(recuerdo),setItem(k,v){guardado=[k,JSON.parse(v)]},removeItem(){}},navigator:{onLine:true,languages:[]},matchMedia:q=>({matches:/dark/.test(q)&&noche}),innerWidth:pantalla,innerHeight:844,scrollY:0,addEventListener(){},removeEventListener(){},performance:{now:()=>ya-INICIO},fetch:pide,setTimeout:tras,clearTimeout:corta,setInterval(){},ResizeObserver:class{observe(){}},AbortController,URLSearchParams,URL,B,Voz:{calla(){},prende(){},apaga(){}},vuelve(){},console};
 vm.createContext(S);S.RELOJ=()=>ya;vm.runInContext('Date.now=RELOJ',S);
 const LISTA="const CON_VOZ=['es'];",fuente=voces?FUENTE.replace(LISTA,`const CON_VOZ=${JSON.stringify(voces)};`):FUENTE;if(voces&&!FUENTE.includes(LISTA))throw new Error('no encontré la lista de voces aprobadas');
 const p=vm.runInContext(`(()=>{${fuente}\n${entrada?lee('pagina/arranque.js'):''}\n;${frases?`Object.assign(NUEVOS['${idioma}'],${JSON.stringify(frases)});`:''}return{NOTICIA,X,CON_VOZ,V,EXP,NUEVOS,TEXTOS,grafico,idioma,rotulos,pasa:{precio,llegoConexion,llegoRed,volvio},explica,mercado,Curva,D,L,E,pinta,laRed,dibujaTira,fresca,T,n,quai,qi,pct,durL,usdN,pot,bloque,crece(a,k){corre={antes:a,k}}}})()`,S);
 const hasta=async t=>{for(;;){await suelta();cola.sort((a,b)=>a.t-b.t||a.id-b.id);if(!cola.length||cola[0].t>t)break;const q=cola.shift();ya=Math.max(ya,q.t);q.f()}ya=t;p.L.alDia();p.fresca();p.pinta()};
 if(!entrada)p.L.arranca();await hasta(INICIO+seg*1e3);
 const num=(s,k)=>+(new RegExp(`\\b${k}="([^"]+)"`).exec(s)||[])[1];
 return{p,hasta,oye,dichos,busca,B,doc,toca(s,t='click',e={}){for(const f of busca(s).oye[t]||[])f({target:busca(s),preventDefault(){},...e})},html:s=>busca(s)._h??busca(s).innerHTML??'',get ya(){return ya},raiz:doc.documentElement,get guardado(){return guardado},ancho,
  // cada nudo del dibujo: de dónde a dónde llega y cuántos bloques dice que son
  nudos(){const h=svg.innerHTML||'';return[...h.matchAll(/<(circle|rect)([^>]*)\/>(?:<text[^>]*>×(\d+)<\/text>)?/g)].map(([,q,a,c])=>{const r=q==='circle'?num(a,'r'):num(a,'rx');return{r,x0:q==='circle'?num(a,'cx'):num(a,'x')+r,x1:q==='circle'?num(a,'cx'):num(a,'x')+num(a,'width')-r,n:+(c||1)}}).sort((a,b)=>a.x0-b.x0)},
  hilos(){return[...(svg.innerHTML||'').matchAll(/<path class="([^"]+)" d="M([\d.-]+) [\d.]+H([\d.-]+)"/g)].map(([,c,a,b])=>({puntos:/\be\b/.test(c),a:+a,b:+b}))},
  rotulos:()=>rot.map(e=>e.textContent),clase:c=>tira.classList.contains(c),voz:()=>tira.attrs['aria-label'],red:()=>busca('#redd')._h||'',titulo:s=>busca(s)._h||'',min:()=>(busca('#tmin')._h||'')+(busca('#nodoc')._h||''),arriba:()=>(busca('#tmin')._h||'')+(busca('#nodoc')._h||'')}}
