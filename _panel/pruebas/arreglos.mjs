// arreglos.mjs — defectos que se vieron en la página puesta: cada caso falla con la página de antes.
// Sin dependencias: node _panel/pruebas/arreglos.mjs. Con otra carpeta como argumento prueba esa copia de la página.
import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import{abre,llano,IDIOMAS,INICIO,RAIZ}from'./mundo.mjs';import{estilo}from'./estilo.mjs';
const casos=[],caso=(n,f)=>casos.push([n,f]),con=(o={})=>abre({historia:{dias:9,precio:()=>68},seg:5,...o}),escribe=(q,v)=>{q.busca('#cant').value=v;q.toca('#cant','input')};

caso('tocar un tema con el saludo abierto: el saludo se va de golpe y recién ahí se mide',async()=>{const q=await con(),pasos=[];let hueco=1;
 Object.assign(q.B,{hueco:()=>hueco,tira(){hueco=0},cierra(){/* se va de a poco: al medir, todavía ocupa */},baja(y){pasos.push(y)}});Object.assign(q.busca('#red'),{focus(){},getBoundingClientRect:()=>({top:hueco?600:480,bottom:900})});
 q.toca('#temas','click',{target:{closest:()=>({hash:'#red'})}});assert.deepEqual(pasos,[480-16])});

caso('el monto vacío no es un error; uno que no se entiende, sí',async()=>{const q=await con(),i=q.busca('#cant').attrs;for(const v of['','  ']){escribe(q,'abc');assert.match(q.html('#cante'),/class="err"/);assert.equal(i['aria-invalid'],'true');
 escribe(q,v);assert.equal(q.html('#cante'),'',`«${v}» da aviso`);assert.ok(!('aria-invalid'in i)&&!('aria-describedby'in i));assert.ok(!/\d/.test(llano(q.html('#sale'))),'una cuenta sin monto')}
 escribe(q,'0');assert.match(q.html('#cante'),/class="err"/)});

// la curva: [horas atrás (de a seis, como el archivo inventado), precio], del más viejo al más nuevo; el último sigue hasta ahora
const curva=async(pantalla,pu)=>{const q=await con({pantalla,historia:{dias:9,precio:e=>{let v=pu[0][1];for(const[h,p]of pu)if(e*24<=h)v=p;return v}}});Object.assign(q.p.E,{R:1,trazo:1});const G=q.busca('#graf');Object.assign(G,{clientWidth:pantalla-(pantalla>999?600:0),clientHeight:260});q.p.grafico();
 return[...q.html('#graf').matchAll(/<text x[^>]*>([^<]+)<\/text>/g)].map(m=>m[1])};
for(const pantalla of[390,1280])caso(`«Un día» a ${pantalla}: ningún número escrito dos veces, y ninguno perdido`,async()=>{
 assert.deepEqual(await curva(pantalla,[[60,66],[12,71],[6,68]]),['71,00','66,00'],'sale del mínimo');
 assert.deepEqual(await curva(pantalla,[[60,71],[12,66],[6,68]]),['71,00','66,00'],'sale del máximo');
 assert.deepEqual(await curva(pantalla,[[60,66.001],[18,71],[12,65.999],[6,68]]),['71,00','66,00'],'se leen igual aunque no lo sean');
 assert.deepEqual(await curva(pantalla,[[60,68.5],[18,71],[12,66],[6,69]]),['71,00','66,00','68,50'],'si es otro, va')});

caso('el nudo de «estás acá» entra entero en la barra de abajo y no llega al dato',()=>{for(const ancho of[320,390,999])for(const tema of['claro','oscuro']){const nav={de:'nav',id:'temas',clases:['abajo','cuelga'],padre:{de:'body',clases:['con-barra']}},a={de:'a',attrs:{'aria-current':'true'},padre:nav},b=estilo(nav,{ancho,tema}),e=estilo(a,{ancho,tema}),k=estilo(a,{ancho,tema,antes:true}),px=parseFloat;
 const aire=px(b['padding-top']??b.padding),borde=+/0 0 0 ([\d.]+)px/.exec(k['box-shadow'])[1],arriba=aire+px(k.top),abajo=arriba+px(k.height);assert.equal(k.content,'""');assert.ok(px(k.height)>=8,'casi no se ve');
 assert.ok(arriba-borde>=0,`${ancho}: asoma ${borde-arriba}px por encima de la barra`);assert.ok(abajo+borde<=aire+px(e.padding),`${ancho}: pisa el dato`)}
 const a={de:'a',attrs:{'aria-current':'true'},padre:{de:'nav',id:'temas',clases:['abajo','cuelga']}};assert.equal(estilo(a,{ancho:1280,antes:true}).bottom,'-6px','en computadora sigue colgando del menú')});

caso('«Fondo en WQI» tiene su explicación, distinta de la del mercado, en los seis idiomas',async()=>{const vistas=new Set;for(const idioma of IDIOMAS){const q=await con({idioma}),t=q.p.explica('fondo').t;assert.ok(!/^[a-z.]+$/.test(t),t);assert.notEqual(t,q.p.T('q.mercado'));assert.match(t,/WQI/);assert.match(t,/Quai/);vistas.add(t);assert.match(q.html('#mhoyc'),/data-x="fondo"/)}assert.equal(vistas.size,6)});

caso('el menú marca la sección donde se tocó, aunque a la altura de los ojos haya quedado otra',async()=>{for(const evento of['click','focusin']){const q=await con({pantalla:1280}),a=['mercado','red','mineria'].map(k=>{const e={hash:'#'+k,on:false,hasAttribute:()=>e.on,setAttribute(){e.on=true},removeAttribute(){e.on=false}};return e}),t=[['mercado',-1100,140],['red',210,482],['mineria',546,900]].map(([id,top,bottom])=>({id,getBoundingClientRect:()=>({top,bottom})}));
 q.doc.querySelectorAll=s=>s==='.tema'?t:s==='#temas a'?a:[];for(const f of q.oye[evento]||[])f({type:evento,target:{dataset:{},closest:s=>s==='.tema'?t[2]:null}});assert.deepEqual(a.filter(e=>e.on).map(e=>e.hash),['#mineria'],evento)}});

caso('elegir idioma cierra la lista antes de cambiarlo; el botón la abre como diálogo, y el foco vuelve a él',async()=>{const q=await con(),d=q.busca('#idiomas'),pasos=[];Object.assign(d,{showModal(){pasos.push('abre')},close(){pasos.push('cierra '+q.p.X.l)},querySelector:()=>({focus(){}})});q.busca('#bidioma').onclick();
 q.toca('#idiomas','click',{target:{closest:()=>({dataset:{l:'en'}})}});assert.deepEqual(pasos,['abre','cierra es']);assert.equal(q.p.X.l,'en')});

caso('sin conexión, los tres temas dicen «sin datos» a la vez, apenas falla su pedido',async()=>{const q=await con({red:'cae',min:'no',historia:null,seg:1});for(const k of['mercado','red','min'])assert.equal(q.html('#v-'+k).replace(/<[^>]+>/g,''),q.p.T('c.no'),k)});
caso('mientras el pedido no contestó ni falló, se sigue esperando',async()=>{const q=await con({red:'carga',min:'carga',seg:1});assert.equal(q.p.D.dex.est,'lee');assert.equal(q.html('#v-mercado'),'…')});

caso('los dólares van como en el Portal, «US$ 0,966», en los seis idiomas y sin cortarse',async()=>{for(const idioma of IDIOMAS){const q=await con({idioma,usd:.0142}),n=q.p.n,v=68*.0142;assert.ok(q.html('#usd').includes(`US$\u00a0${n(v,3)}`),q.html('#usd'));assert.match(q.html('#recibo'),/≈ US\$\u00a0\d/);for(const s of['#usd','#recibo'])assert.ok(!/USD/.test(q.html(s)));assert.ok(!/USD/.test(q.p.explica('usd').t))}
 const h=fs.readFileSync(path.join(RAIZ,'index.html'),'utf8'),sin=/<div class="sinp">[\s\S]*/.exec(h)[0];assert.match(sin,/US\$\u00a0\d/);assert.ok(!/\d\u00a0USD/.test(h))});

// Tropiezos sueltos de la red: `que` dice cuáles pedidos se cortan y `cuantos`, cuántas veces seguidas
const tropieza=async(que,cuantos,desde=6e3)=>{const v={n:0,de:0,q:null,visto:[]};v.q=await con({falla:(t,ms)=>{const si=t>=desde&&v.n<cuantos&&(que==='dex'?ms.includes('quai_call'):!ms.includes('quai_call'));if(si)v.n++;return si}});
 for(let s=6;s<100;s+=.5){await v.q.hasta(INICIO+s*1e3);v.visto.push([v.n,v.q.p.D.dex.est,v.q.p.D.red.est,v.q.html('#v-mercado'),v.q.html('#v-red')])}return v};
caso('con datos y 1 o 2 fallas seguidas, el mercado dice «dato viejo» y no «sin datos»; cuando vuelve, se pone al día',async()=>{for(const k of[1,2]){const v=await tropieza('dex',k);assert.equal(v.n,k);const no=v.q.p.T('c.no');for(const[n,d,,m]of v.visto){assert.notEqual(d,'no');assert.ok(!m.includes(no),m)}
  assert.ok(v.visto.some(x=>x[1]==='viejo'&&x[0]===k&&/hueco/.test(x[3])&&/68/.test(x[3])),'el número sigue, con el nudo hueco');assert.equal(v.visto.at(-1)[1],'ok')}});
caso('con datos, la Red nunca dice «sin datos» por fallas seguidas: con 1 o 2 sigue, y a la tercera es «dato viejo»',async()=>{for(const k of[1,2,3]){const v=await tropieza('red',k);assert.equal(v.n,k);for(const x of v.visto){assert.notEqual(x[2],'no');assert.ok(!x[4].includes(v.q.p.T('c.no')),x[4])}
  assert.equal(v.visto.some(x=>x[2]==='viejo'&&/viejo hueco/.test(x[4])),k===3,`${k} fallas`);assert.equal(v.visto.at(-1)[2],'ok')}});
caso('al abrir, un tropiezo del mercado con la red contestando no dice «no puedo leer» para desdecirse enseguida',async()=>{let n=0;const q=await con({seg:0,falla:(t,ms)=>ms.includes('quai_call')&&!n++}),v=[];for(let s=.5;s<12;s+=.5){await q.hasta(INICIO+s*1e3);v.push(q.p.D.dex.est)}assert.ok(n>1);assert.ok(!v.includes('no'),v.join());assert.equal(v[0],'lee');assert.equal(v.at(-1),'ok');
 let m=0;const r=await con({seg:0,falla:(t,ms)=>ms.includes('quai_call')&&!!++m});await r.hasta(INICIO+3e4);assert.ok(m>=3);assert.equal(r.p.D.dex.est,'no','si no vuelve, lo dice')});

caso('en la curva un número se escribe una sola vez, también si el máximo y el mínimo se leen igual',async()=>{for(const pu of[[[24,68],[18,68.004],[12,67.996],[6,68.001],[0,68]],[[24,68],[18,70.004],[12,70],[6,69.996],[0,68]],[[24,60],[18,75],[12,55],[6,70],[0,64]]]){const t=await curva(390,pu);assert.ok(t.length);assert.equal(new Set(t).size,t.length,t.join(' '))}});

let mal=0;for(const[n,f]of casos)try{await f();console.log('bien  '+n)}catch(e){mal++;console.log('MAL   '+n+'\n      '+String(e.message).split('\n').slice(0,14).join(' ').slice(0,300))}
console.log(`${casos.length-mal} de ${casos.length} casos bien`);process.exitCode=mal?1:0;
