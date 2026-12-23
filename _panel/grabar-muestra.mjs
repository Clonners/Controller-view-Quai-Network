// grabar-muestra.mjs — lee los datos en vivo una vez y los guarda en muestra.json: node _panel/grabar-muestra.mjs [respuestas.json]
// El puente de Kataribe sólo le contesta al Panel publicado. Para tener también el dólar se le pasa un archivo con lo que
// recibió el Panel publicado abierto en un navegador: { "dirección pedida": respuesta }. Sin ese archivo, la muestra sale sin dólares.
// De ahí salen la página sin programa y los seis textos planos. No guarda nada de ningún nodo ni de ningún minero.
import fs from 'node:fs';import {createRequire} from 'node:module';
const aca=new URL('.',import.meta.url),Lecturas=createRequire(import.meta.url)('./lecturas.js');
const de=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2],'utf8')):{};
const pide=async(u,o)=>de[u]?new Response(JSON.stringify(de[u])):fetch(u,o);
const L=Lecturas.crear({fetch:pide}),D=L.D,tope=Date.now()+90e3;L.arranca();
const listo=()=>D.red.est==='ok'&&D.dex.est==='ok'&&D.usd.est!=='lee'&&Array.isArray(D.dex.hist)&&D.red.qiQuai>0;
while(!listo()&&Date.now()<tope)await new Promise(si=>setTimeout(si,500));
if(!listo()){L.para();console.error('Faltó una fuente: la muestra queda como estaba.');process.exit(1)}
const c=L.cuentas(7),t=Date.now(),v=k=>c[k]??null,m=x=>{const r=L.cambiar('qi',x);return[x,r.con,r.costo]};
const dia=864e5,h=D.dex.hist,val=q=>{let y=v('dex.ini');for(const[a,p]of h){if(a>q)break;y=p}return y};
const muestra={t,precio:D.dex.r1/D.dex.r0,usd:v('dex.usd'),d1:v('dex.d24'),d7:v('dex.d7'),max:v('dex.max'),min:v('dex.min'),ult:D.dex.ult,n24:v('dex.n24'),vol24:v('dex.vol24'),pulso:v('dex.pulso'),hondo:v('v.hondo'),wqi:D.dex.r0,quai:D.dex.r1,
 montos:[1,10,100,1000,10000].map(m),red:{precio:D.red.qiQuai,es:t-(D.red.desvio||0)-D.red.bl.at(-1),media:v('zona.media'),salud:v('red.salud')},curva:Array.from({length:57},(_,i)=>+val(t-7*dia+i*dia/8).toFixed(4))};
L.para();const malos=[];(function mira(o,k){if(o===null&&k!=='muestra.usd'||typeof o==='number'&&!isFinite(o))malos.push(k);else if(o&&typeof o==='object')for(const q in o)mira(o[q],k+'.'+q)})(muestra,'muestra');
if(malos.length){console.error('Datos incompletos, no se guarda: '+malos.join(' '));process.exit(1)}
fs.writeFileSync(new URL('muestra.json',aca),JSON.stringify(muestra,null,1)+'\n');console.log('muestra.json',new Date(t).toISOString(),'1 Qi =',muestra.precio.toFixed(2),'Quai',muestra.usd==null?'· sin dólares':'');process.exit(0);
