// red-y-mineria.mjs — qué muestran «La red» y «Minería» en cada caso. Sin dependencias: node _panel/pruebas/red-y-mineria.mjs
// Corre las piezas de verdad (lecturas, textos, ayudas y panel) con un documento mínimo, un reloj propio y una red inventada:
// ni pide nada afuera ni espera. Con otra carpeta como argumento prueba esa copia de la página.
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';import assert from 'node:assert/strict';import{fileURLToPath}from'node:url';
const RAIZ=path.resolve(process.argv[2]||fileURLToPath(new URL('../../',import.meta.url))),lee=f=>fs.readFileSync(path.join(RAIZ,'_panel',f),'utf8');
const TEXTOS=lee('pagina/textos.json'),FUENTE=lee('lecturas.js')+'\nconst TEXTOS='+TEXTOS+';\n'+['textos','memoria','ayudas','panel'].map(p=>lee(`pagina/${p}.js`)).join('\n');
const IDIOMAS=['es','en','pt','ru','ja','zh'],INICIO=Date.UTC(2026,11,23,12),ALTURA=9e6,suelta=async()=>{for(let i=0;i<6;i++)await new Promise(r=>setImmediate(r))};

// edades: hace cuántos segundos salió cada bloque al abrir, del más nuevo al más viejo · red: ok, cae, carga · min: con, sin, no, mudo, cayo
async function abre({edades=[3,14,20,31,40,46,58,66,75,82],red='ok',min='con',ancho=342,pantalla=390,idioma='es',seg=3}={}){
 let ya=INICIO,cola=[],id=0;const s0=INICIO/1e3,ed=[...edades];while(ed.length<40)ed.push(ed.at(-1)+7);
 const tras=(f,ms=0)=>{cola.push({id:++id,t:ya+ms,f});return id},corta=i=>{cola=cola.filter(q=>q.id!==i)};
 const el=()=>{const c=new Set,o={dataset:{},childNodes:[],style:{},value:'',textContent:'',hidden:false,attrs:{},addEventListener(){},setAttribute(k,v){o.attrs[k]=String(v)},getAttribute:k=>o.attrs[k]??null,removeAttribute(k){delete o.attrs[k]},hasAttribute:k=>k in o.attrs,
  replaceChildren(...h){o.childNodes=h},contains:()=>false,closest:()=>null,getBoundingClientRect:()=>({top:0,bottom:0,left:0,right:0}),querySelector:()=>null,querySelectorAll:()=>[],classList:{add:x=>c.add(x),remove:x=>c.delete(x),contains:x=>c.has(x),toggle:(x,v=!c.has(x))=>{v?c.add(x):c.delete(x);return v}}};return o};
 const hechos={},busca=s=>hechos[s]??=el(),svg=el(),rot=[el(),el()],tira=busca('#tira');Object.assign(tira,{clientWidth:ancho,querySelector:s=>s==='svg'&&tira.innerHTML?svg:null,querySelectorAll:()=>rot});
 const doc={hidden:false,documentElement:el(),activeElement:null,addEventListener(){},getElementById:i=>busca('#'+i),querySelector:busca,querySelectorAll:()=>[],createElement:()=>({set innerHTML(h){this.content={childNodes:[{nodeType:1,nodeName:'P'+ ++id,dataset:{},html:h}]}}})};
 const J=o=>({ok:true,status:200,json:async()=>o,text:async()=>JSON.stringify(o)}),hex=n=>'0x'+n.toString(16),caido=()=>{throw new TypeError('sin respuesta')};
 const rpc=({id,method:m,params:p})=>({jsonrpc:'2.0',id,result:m==='quai_blockNumber'?hex(ALTURA):m==='quai_getBlockByNumber'?{woHeader:{number:p[0],timestamp:hex(s0-(ed[ALTURA-Number(p[0])]??ed.at(-1)+7*(ALTURA-Number(p[0]))))}}:m==='quai_getLogs'?[]:null});
 const pide=async(u,o)=>{u=decodeURIComponent(String(u));
  if(/rpc\.quai/.test(u)){if(red==='carga')return new Promise(()=>{});if(red==='cae')caido();const b=JSON.parse(o.body);return J(Array.isArray(b)?b.map(rpc):rpc(b))}
  if(min==='no'||min==='cayo'&&ya-INICIO>5e3)caido();const con=min==='con';
  if(/stats/.test(u))return J({...(min==='mudo'?{}:{workersConnected:con?7:0,workersTotal:con?9:0}),hashrate:con?4.21e9:0,sharesValid:con?9120:0,sharesStale:con?80:0,sharesInvalid:con?4:0,blocksFound:con?23:0,blockHeight:ALTURA,uptime:3*86400});
  if(/workers/.test(u))return J({workers:[]});if(/blocks/.test(u))return J({blocks:[]});caido()};
 const B=new Proxy({},{get:(o,k)=>o[k]??(k==='hueco'?()=>null:k==='G'?o.G={}:()=>{}),set:(o,k,v)=>(o[k]=v,true)});
 const S={document:doc,location:{search:'?quieto&idioma='+idioma},localStorage:{getItem:()=>null,setItem(){},removeItem(){}},navigator:{onLine:true,languages:[]},matchMedia:()=>({matches:false}),innerWidth:pantalla,innerHeight:844,scrollY:0,addEventListener(){},removeEventListener(){},performance:{now:()=>ya-INICIO},fetch:pide,setTimeout:tras,clearTimeout:corta,setInterval(){},AbortController,URLSearchParams,URL,B,Voz:{},console};
 vm.createContext(S);S.RELOJ=()=>ya;vm.runInContext('Date.now=RELOJ',S);
 const p=vm.runInContext(`(()=>{${FUENTE}\n;return{D,L,X,E,pinta,laRed,dibujaTira,fresca,T,n,bloque,crece(a,k){corre={antes:a,k}}}})()`,S);
 const hasta=async t=>{for(;;){await suelta();cola.sort((a,b)=>a.t-b.t||a.id-b.id);if(!cola.length||cola[0].t>t)break;const q=cola.shift();ya=Math.max(ya,q.t);q.f()}ya=t;p.L.alDia();p.fresca();p.pinta()};
 p.L.arranca();await hasta(INICIO+seg*1e3);
 const num=(s,k)=>+(new RegExp(`\\b${k}="([^"]+)"`).exec(s)||[])[1];
 return{p,hasta,get ya(){return ya},ancho,
  // cada nudo del dibujo: de dónde a dónde llega y cuántos bloques dice que son
  nudos(){const h=svg.innerHTML||'';return[...h.matchAll(/<(circle|rect)([^>]*)\/>(?:<text[^>]*>×(\d+)<\/text>)?/g)].map(([,q,a,c])=>{const r=q==='circle'?num(a,'r'):num(a,'rx');return{r,x0:q==='circle'?num(a,'cx'):num(a,'x')+r,x1:q==='circle'?num(a,'cx'):num(a,'x')+num(a,'width')-r,n:+(c||1)}}).sort((a,b)=>a.x0-b.x0)},
  hilos(){return[...(svg.innerHTML||'').matchAll(/<path class="([^"]+)" d="M([\d.-]+) [\d.]+H([\d.-]+)"/g)].map(([,c,a,b])=>({puntos:/\be\b/.test(c),a:+a,b:+b}))},
  rotulos:()=>rot.map(e=>e.textContent),clase:c=>tira.classList.contains(c),voz:()=>tira.attrs['aria-label'],red:()=>busca('#redd')._h||'',min:()=>(busca('#nodod')._h||'')+(busca('#nodoc')._h||''),arriba:()=>busca('#nodoc')._h||''}}

const casos=[],caso=(n,f)=>casos.push([n,f]),SEP=14; // un nudo y su borde ocupan 7 a cada lado
const enBorde=q=>{const u=q.hilos().at(-1);assert.ok(u,'no hay hilo');assert.ok(u.b>=q.ancho-2,`el hilo termina en ${u.b} de ${q.ancho}`)};
const separados=q=>q.nudos().reduce((a,b)=>{assert.ok(b.x0-a.x1>=SEP-.11,`dos nudos a ${(b.x0-a.x1).toFixed(1)} px`);return b});
// El lugar de cada nudo es la hora de sus bloques: se vuelve de píxeles a segundos con el paso que dice el rótulo de la izquierda
const horas=q=>{const bl=q.p.D.red.bl,des=q.p.D.red.desvio||0,xr=q.ancho-7,pxs=q.ancho>400?5.5:Math.max(3.6,q.ancho/70),x=t=>xr-(q.ya-des-t)/1e3*pxs,vis=bl.filter(t=>x(t)>8);
 const ns=q.nudos(),dibujados=ns.reduce((a,g)=>a+g.n,0);let k=bl.length;for(const g of[...ns].reverse()){const u=bl[k-1],p=bl[k-g.n];assert.ok(Math.abs(g.x1-x(u))<.2&&Math.abs(g.x0-x(p))<.2,`nudo en ${g.x0}–${g.x1}; sus bloques, en ${x(p).toFixed(1)}–${x(u).toFixed(1)}`);k-=g.n}
 assert.ok(dibujados>=vis.length&&dibujados<=bl.length,`${dibujados} bloques dibujados de ${vis.length} a la vista`)};

for(const[pantalla,ancho]of[[320,284],[390,342],[1280,612]])caso(`con datos, a ${pantalla}: el hilo llega a «ahora» y cada nudo está en su hora`,async()=>{const q=await abre({pantalla,ancho});
 assert.equal(q.p.D.red.est,'ok');enBorde(q);separados(q);horas(q);assert.ok(!q.clase('vacia')&&!q.clase('frenada'));assert.equal(q.rotulos()[1],q.p.T('x.ahora'));assert.ok(q.hilos().at(-1).puntos)});
for(const[pantalla,ancho]of[[320,284],[390,342],[1280,612]])caso(`bloques muy juntos, a ${pantalla}: no se pisan, no se corren y se cuentan todos`,async()=>{const q=await abre({pantalla,ancho,edades:[4,5,16,22,24,25,38,50,51,63,64,66]});
 enBorde(q);separados(q);horas(q);const g=q.nudos().filter(x=>x.n>1).map(x=>x.n);assert.deepEqual(g.slice(-3),[2,3,2])});
caso('dos bloques en el mismo segundo siguen siendo dos',async()=>{const q=await abre({edades:[10,10,30]});separados(q);assert.equal(q.nudos().at(-1).n,2)});
caso('un bloque recién salido crece sin cambiar de hora',async()=>{const q=await abre({edades:[1,14,20]});const bl=q.p.D.red.bl,fin=q.nudos().at(-1);q.p.crece(bl.at(-2),0);q.p.dibujaTira();const u=q.nudos().at(-1);assert.ok(Math.abs(u.x1-fin.x1)<.2&&u.r<fin.r)});
caso('red frenada: hasta «ahora» no hay ningún nudo y el dibujo lo dice',async()=>{const q=await abre({edades:[150,158,166]});
 assert.match(q.red(),new RegExp(q.p.T('x.salud.frenada'),'i'));enBorde(q);assert.equal(q.nudos().length,0);assert.ok(q.clase('frenada'));const h=q.hilos().filter(h=>h.b-h.a>0);assert.ok(h.every(x=>x.puntos),'queda hilo lleno sin bloques')});
caso('red frenada en pantalla ancha: el hueco se ve y los viejos no parecen de ahora',async()=>{const q=await abre({edades:[114,120,127],ancho:760,pantalla:1280});
 assert.ok(q.clase('frenada'));assert.ok(q.nudos().length>0);horas(q);assert.ok(q.nudos().at(-1).x1<q.ancho-600);enBorde(q)});
caso('sin datos: sin nudos, sin hora y con su frase',async()=>{const q=await abre({red:'cae',seg:60});
 assert.equal(q.p.D.red.est,'no');assert.equal(q.nudos().length,0);assert.ok(q.clase('vacia'));assert.deepEqual(q.rotulos(),['Sin datos','']);assert.equal(q.voz(),q.p.T('x.sinred'));assert.ok(q.hilos().every(h=>h.puntos))});
caso('cargando: sin nudos y sin decir que anda',async()=>{const q=await abre({red:'carga',seg:2});
 assert.equal(q.p.D.red.est,'lee');assert.equal(q.nudos().length,0);assert.ok(q.clase('vacia'));assert.deepEqual(q.rotulos(),['','']);assert.equal(q.voz(),q.p.T('x.red.busca'))});
for(const idioma of IDIOMAS)caso(`sin mineros (${idioma}): la frase en lugar de los ceros`,async()=>{const q=await abre({min:'sin',idioma}),{T,n}=q.p,h=q.arriba();
 assert.ok(h.includes(T('n.sinmin'))&&h.includes(T('x.min.espera')),h);assert.ok(!h.includes(T('x.min.noleo')));for(const k of['e.pool.hash','e.pool.blocks','e.pool.val'])assert.ok(!h.toLowerCase().includes(`<span>${T(k)}</span>`.toLowerCase()),k);assert.ok(!/<b[^>]*>0/.test(h))});
caso('con mineros: los números de siempre',async()=>{const q=await abre(),h=q.arriba();
 assert.ok(h.includes(q.p.T('n.demin',{a:'7',b:'9'})));assert.match(h,/4,21/);assert.match(h,/>23</);assert.ok(!h.includes(q.p.T('x.min.espera')));assert.equal(h.match(/<i><\/i>/g).length,7)});
const noVacio=q=>{const h=q.min();for(const k of['n.sinmin','x.min.espera'])assert.ok(!h.includes(q.p.T(k)),k);assert.ok(!/<b[^>]*>0/.test(h),'muestra un cero');return h};
caso('minería que no se pudo leer nunca: lo dice, no dice «nadie»',async()=>{const q=await abre({min:'no',seg:60});assert.ok(noVacio(q).includes(q.p.T('x.nodo.no')))});
caso('el nodo contesta pero no dice cuántos mineros hay: no es «nadie»',async()=>{const q=await abre({min:'mudo'});assert.ok(noVacio(q).includes(q.p.T('x.min.noleo')))});
caso('leyó cero y después dejó de contestar: ya no dice «nadie»',async()=>{const q=await abre({min:'cayo'});assert.ok(q.arriba().includes(q.p.T('n.sinmin')));await q.hasta(INICIO+40e3);assert.equal(q.p.D.nodo.kata.est,'viejo');assert.ok(noVacio(q).includes(q.p.T('x.min.noleo')))});
caso('las frases nuevas están en los seis idiomas, y ninguna repetida',async()=>{const v={};for(const l of IDIOMAS){const q=await abre({idioma:l,red:'carga',seg:0});for(const k of['n.sinmin','x.min.espera','x.min.noleo'])(v[k]??=new Set).add(q.p.T(k))}for(const[k,s]of Object.entries(v))assert.equal(s.size,6,k)});

let mal=0;for(const[n,f]of casos)try{await f();console.log('bien  '+n)}catch(e){mal++;console.log('MAL   '+n+'\n      '+String(e.message).split('\n')[0].slice(0,300))}
console.log(`${casos.length-mal} de ${casos.length} casos bien`);process.exitCode=mal?1:0;
