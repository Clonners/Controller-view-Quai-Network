// cobertura-voz.mjs — qué frases del Panel dice enteras la voz grabada (voz/es.bin) y qué palabras le faltan. Lo que no puede lo dice la voz del aparato.
// node _panel/pruebas/cobertura-voz.mjs [. --frases]. Los datos son inventados. voz.mjs usa `frases()` y `revisa()`: un texto sin tomas y fuera de SIN_GRABAR da rojo.
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';import{fileURLToPath}from'node:url';import{abre,RAIZ}from'./mundo.mjs';
const lee=f=>fs.readFileSync(path.join(RAIZ,f),'utf8');
export const motor=(ventana={})=>{const S={console,TextDecoder,URLSearchParams,URL,location:{search:'',href:'https://example.com/',protocol:'https:'},document:{hidden:false,addEventListener(){},querySelector:()=>null,createElement:()=>({style:{}}),documentElement:{}},AbortController,atob,performance,setTimeout,clearTimeout,navigator:{},addEventListener(){},matchMedia:()=>({matches:false}),__SIN_PANTALLA:true,...ventana};S.window=S;vm.createContext(S);
 return vm.runInContext(['ser','hilo','pixel','habla','voz-grabada'].map(n=>lee(`_estandar/ser/${n}.js`)).join('\n')+'\n;({Decir6,Hilo,Habla,VozGrabada,Ser5})',S)};
export const banco=(M,f='voz/es.bin')=>{const b=fs.readFileSync(path.resolve(RAIZ,f));return M.VozGrabada.abrir(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))};
// Los textos que nadie puede grabar de antemano, con su motivo: {'f.algo':'lleva el nombre que escribió la persona'}. Ahí habla el aparato. Hoy no hay ninguno: ningún texto del Panel repite lo que alguien escribió, salvo un monto, que es un número
export const SIN_GRABAR={};
// Lo que el bichito puede decir en voz alta: al prender el parlante lee lo que esté abierto, también el saludo y los avisos que salen solos. Las claves «x.» salen de la función que explica cada dato
const dichas=()=>{const s=lee('_panel/pagina/panel.js'),a=s.indexOf('const sinPer='),b=s.indexOf('\n',s.indexOf('const explica='));if(a<0||b<a)throw Error('no encuentro dónde se explica cada dato');
 const x=new Set([...s.slice(a,b).matchAll(/'(x\.[\w.]+)'/g)].flatMap(([,k])=>k.endsWith('.')?[k+1,k+7]:[k]));return k=>/^(f|q|h)\./.test(k)||x.has(k)};
// De qué tamaño son los números: el precio, los dólares, el monto de la calculadora, lo que tiene el nodo
const TAMANOS={chicos:{precio:.42,usd:.00031,monto:.05,oro:3},grandes:{precio:12345.67,usd:41.5,monto:1234567,oro:4821},decimales:{precio:68.35,usd:.0142,monto:250.75,oro:41}};
const S=1e3,MIN=60*S,HORA=60*MIN,DIA=24*HORA;
// Un juego de datos inventados al azar (el mismo para la misma semilla), escritos con las cuentas de la página
export const azar=(p,semilla)=>{let s=semilla*7919+13;const u=()=>(s=(s*1103515245+12345)%2147483648)/2147483648,e=(a,b)=>a+Math.floor(u()*(b-a+1)),g=(a,b)=>a*(b/a)**u(),uno=l=>l[e(0,l.length-1)];
 const t=(d=0)=>p.durL(uno([e(0,89)*S+(d?e(0,9)*100:0),e(2,89)*MIN,e(2,47)*HORA,e(2,90)*DIA,uno([1*S,21*S,31*S])]),d),q=()=>p.quai(uno([g(.01,2),g(2,300),g(20,200),g(300,9e4),g(1e5,9e7)])),c=()=>p.qi(uno([1,g(.01,5),g(5,900),e(1,20)*50,g(1e3,9e6)])),pc=(d=1)=>p.pct(uno([g(.0005,.02),g(.01,.2),g(.1,1)]),d),k=()=>p.n(uno([e(2,12),e(2,99),e(100,2500)]));
 return{'qi.uno':'1\u00a0Qi','v1.qi':p.qi(1),'v1000.qi':p.qi(1000),'dex.precio':q(),'dex.usd':p.usdN(uno([g(1e-3,1),g(1,60)])),'dex.delta':pc(),'visita.hace':t(),'dex.antes':q(),'dex.d24':pc(),'dex.dper':pc(),'dex.horas':p.durL(uno([1,7])*DIA),'dex.ini':q(),'dex.min':q(),'dex.max':q(),'dex.n24':k(),'dex.vol24':p.qi(g(5,4e5),0),'v1.costo':pc(2),'v1000.costo':pc(2),'calc.de':c(),'calc.con':q(),'calc.base':q(),'calc.costo':pc(2),'red.qi':q(),'red.dif':pc(),
  'zona.edad':t(),'zona.media':p.durL(e(10,99)*100,1),'red.normal':p.durL(5e3,1),'red.hace':t(),'red.era':p.T('c.'+uno(['bien','lenta','frenada'])),'pool.on':k(),'pool.total':k(),'pool.hash':p.pot(uno([g(1,10),g(10,100),e(100,999)]),uno(['H/s','KH/s','MH/s','GH/s','TH/s','PH/s'])),'pool.blocks':k(),'pool.uptime':t(),'pool.val.p':pc(),'pool.stale.p':pc(),'pool.inv.p':pc(),'min.on':k(),'min.total':k(),'min.ok':pc(),'gan.bloq':uno([q,c])(),x:t(),y:q()}};
const FIJOS={'f.pool.cero':{'pool.on':'0'},'f.nodo.cero':{'pool.on':'0'},'f.min.cero':{'min.on':'0'},'f.movida1':{'dex.n24':'1'},'f.pool.blocks1':{'pool.blocks':'1'}};
const golpe=(p,k,v)=>/^h\.(subio|bajo)$/.test(k)?{...v,x:v['dex.d24']??p.pct(.031)}:v;
export async function frases({veces=40,desde=1,extra={}}={}){const sale=new Map,dice=dichas();let p;const suma=(tam,v)=>{for(const k of new Set([...Object.keys(p.NUEVOS.es),...Object.keys(p.TEXTOS.es)]))if(dice(k)){const t=p.T(k,{...golpe(p,k,v),...FIJOS[k]});if(!t.includes('—'))sale.set(k+' '+t,{tam,k,t})}};
 for(const[tam,o]of Object.entries(TAMANOS))for(const R of[1,7])for(const min of['con','sin']){const q=await abre({historia:{dias:9,precio:e=>o.precio*(1+.013*e),cambios:o.oro},usd:o.usd,min,frases:extra});p=q.p;Object.assign(p.E,{R,x:o.monto,dir:'qi',min:min==='con'?{q:p.D.nodo.kata.gente[0]?.d}:null});p.fresca();p.pinta();
  suma(tam,{x:'3 horas',y:p.quai(o.precio),...p.V()})}
 for(let i=desde;i<desde+veces;i++)suma('al azar',azar(p,i));
 return[...sale.values()]}
// `plan` corta en la primera palabra que falta: la lista entera sale de comparar cada palabra con todas las grabadas. Armar el plan tarda: se arma uno por texto, para confirmar que con todas las palabras sale entero
export function revisa(M,b,F){const hay=new Set(b.tomas.flatMap(t=>t[1].split(' '))),falta=new Map,texto=new Map;
 for(const f of F){const w=M.Decir6.fichas(f.t.replace(/\u00a0/g,' '),'es');const no=w.filter(p=>!hay.has(p));f.ok=!no.length&&(texto.has(f.k)||M.Hilo.plan(w,b).ok);texto.set(f.k,(texto.get(f.k)??true)&&f.ok);for(const p of new Set(no))(falta.get(p)||falta.set(p,new Set).get(p)).add(f.k)}
 return{falta,texto,mudos:[...texto].filter(([k,ok])=>!ok&&!Object.hasOwn(SIN_GRABAR,k)).map(x=>x[0])}}
if(process.argv[1]===fileURLToPath(import.meta.url)){const M=motor(),{b}=banco(M),F=await frases(),{falta,texto,mudos}=revisa(M,b,F),cuenta={};for(const f of F){const c=cuenta[f.tam]??=[0,0];c[1]++;if(f.ok)c[0]++}
 for(const[t,[a,n]]of Object.entries(cuenta))console.log(`${t}: ${a} de ${n} frases salen enteras`);
 const si=[...texto].filter(x=>x[1]);console.log(`Textos distintos: ${si.length} de ${texto.size} salen enteros con cualquier número probado`);
 console.log(`No se pueden grabar (habla el aparato): ${Object.entries(SIN_GRABAR).map(x=>x.join(': ')).join('; ')||'ninguno'}`);
 console.log(`Textos que se quedan sin voz grabada: ${mudos.join(', ')||'ninguno'}`);
 console.log(`Faltan ${falta.size} palabras (entre paréntesis, en cuántos textos): `+[...falta].sort((a,b)=>b[1].size-a[1].size||a[0].localeCompare(b[0])).map(([w,k])=>`${w} (${k.size})`).join(', '));
 if(process.argv.includes('--frases'))for(const f of F)console.log(f.ok?'sí':'NO',f.tam,f.k,'·',f.t)}
