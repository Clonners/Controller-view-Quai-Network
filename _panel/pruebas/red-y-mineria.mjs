// red-y-mineria.mjs — qué muestran «La red» y «Minería» en cada caso. Sin dependencias: node _panel/pruebas/red-y-mineria.mjs
// Corre las piezas de verdad (lecturas, textos, ayudas y panel) con un documento mínimo, un reloj propio y una red inventada:
// ni pide nada afuera ni espera. Con otra carpeta como argumento prueba esa copia de la página.
import assert from 'node:assert/strict';import{abre,llano,IDIOMAS,INICIO}from'./mundo.mjs';import{estilo}from'./estilo.mjs';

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
 assert.match(q.red(),new RegExp(q.p.T('t.red.frenada')));enBorde(q);assert.equal(q.nudos().length,0);assert.ok(q.clase('frenada'));const h=q.hilos().filter(h=>h.b-h.a>0);assert.ok(h.every(x=>x.puntos),'queda hilo lleno sin bloques')});
caso('red frenada en pantalla ancha: el hueco se ve y los viejos no parecen de ahora',async()=>{const q=await abre({edades:[114,120,127],ancho:760,pantalla:1280});
 assert.ok(q.clase('frenada'));assert.ok(q.nudos().length>0);horas(q);assert.ok(q.nudos().at(-1).x1<q.ancho-600);enBorde(q)});
caso('sin datos: sin nudos, sin hora y con su frase',async()=>{const q=await abre({red:'cae',seg:60});
 assert.equal(q.p.D.red.est,'no');assert.equal(q.nudos().length,0);assert.ok(q.clase('vacia'));assert.deepEqual(q.rotulos(),['Sin datos','']);assert.equal(q.voz(),q.p.T('x.sinred'));assert.ok(q.hilos().every(h=>h.puntos))});
caso('cargando: sin nudos y sin decir que anda',async()=>{const q=await abre({red:'carga',seg:2});
 assert.equal(q.p.D.red.est,'lee');assert.equal(q.nudos().length,0);assert.ok(q.clase('vacia'));assert.deepEqual(q.rotulos(),['','']);assert.equal(q.voz(),q.p.T('x.red.busca'))});
for(const idioma of IDIOMAS)caso(`sin mineros (${idioma}): la frase en lugar de los ceros`,async()=>{const q=await abre({min:'sin',idioma}),{T,n}=q.p,h=q.arriba();
 assert.ok(h.includes(T('n.sinmin'))&&h.includes(T('x.min.espera')),h);assert.ok(!h.includes(T('x.min.noleo')));for(const k of['e.pool.hash','e.pool.blocks','e.pool.val'])assert.ok(!h.toLowerCase().includes(`<span>${T(k)}</span>`.toLowerCase()),k);assert.ok(!/<b[^>]*>0/.test(h))});
caso('con mineros: los números de siempre',async()=>{const q=await abre(),h=q.arriba();
 assert.ok(h.includes('Hay 7 de 9 mineros conectados.'));assert.match(h,/4,21/);assert.match(h,/>23</);assert.ok(!h.includes(q.p.T('x.min.espera')));assert.equal(h.match(/<i><\/i>/g).length,7)});
const noVacio=q=>{const h=q.min();for(const k of['n.sinmin','x.min.espera'])assert.ok(!h.includes(q.p.T(k)),k);assert.ok(!/<b[^>]*>0/.test(h),'muestra un cero');return llano(h)};
caso('minería que no se pudo leer nunca: lo dice, no dice «nadie»',async()=>{const q=await abre({min:'no',seg:60});assert.ok(noVacio(q).includes(llano(q.p.T('x.nodo.no'))))});
caso('el nodo contesta pero no dice cuántos mineros hay: no es «nadie»',async()=>{const q=await abre({min:'mudo'});assert.ok(noVacio(q).includes(llano(q.p.T('x.min.noleo'))))});
caso('leyó cero y después dejó de contestar: ya no dice «nadie»',async()=>{const q=await abre({min:'cayo'});assert.ok(q.arriba().includes(q.p.T('n.sinmin')));await q.hasta(INICIO+40e3);assert.equal(q.p.D.nodo.kata.est,'viejo');assert.ok(noVacio(q).includes(llano(q.p.T('x.min.noleo'))))});
caso('las frases nuevas están en los seis idiomas, y ninguna repetida',async()=>{const v={};for(const l of IDIOMAS){const q=await abre({idioma:l,red:'carga',seg:0});for(const k of['n.sinmin','x.min.espera','x.min.noleo'])(v[k]??=new Set).add(q.p.T(k))}for(const[k,s]of Object.entries(v))assert.equal(s.size,6,k)});

// El estado de la red es un solo dato: la palabra de la barra, el color de su punto y el de la sección salen de ahí
const COLOR={bien:'--mas',lenta:'--b-ambar',frenada:'--menos',viejo:null,no:null},dice=h=>h.replace(/<span class="sr">[^]*?<\/span>/g,'').replace(/<[^>]+>/g,'').trim(),clases=h=>/<i class="([^"]*)"/.exec(h)?.[1].split(' ')||[];
const ESTADOS={bien:()=>abre(),lenta:()=>abre({edades:[75,82,89]}),frenada:()=>abre({edades:[150,158,166]}),viejo:async()=>{const q=await abre();q.p.D.conex=false;q.p.pinta();q.p.dibujaTira();return q},no:()=>abre({red:'cae',seg:60})};
for(const[e,hace]of Object.entries(ESTADOS))caso(`red ${e}: la palabra y el color del punto dicen lo mismo, en la barra y en la sección`,async()=>{const q=await hace(),h=q.html('#v-red'),t=q.p.T(e==='viejo'?'c.viejo':'c.'+e);assert.equal(dice(h),t);
 const c=clases(h);if(e==='no')assert.ok(!c.length,'sin dato no lleva punto');else assert.ok(c.includes('lat')&&c.includes(e),h);assert.ok(q.clase(e),'la sección no dice '+e);
 for(const o of Object.keys(COLOR))if(o!==e)assert.ok(!c.includes(o)&&!q.clase(o),`también dice ${o}`);
 for(const tema of['claro','oscuro'])for(const ancho of[390,1280]){const o={tema,ancho},v=estilo({de:'html'},o),lat=estilo({de:'i',clases:c,padre:{de:'b',id:'v-red',padre:{de:'a',padre:{de:'nav',id:'temas'}}}},o),nudo=estilo({de:'rect',padre:{de:'svg',padre:{de:'div',id:'tira',clases:['tira',e,...(e==='no'?['vacia']:[])],padre:{de:'section',id:'red',clases:e==='viejo'||e==='no'?['apagado']:[]}}}},o);
  if(COLOR[e]){assert.equal(lat.background,v[COLOR[e]].toLowerCase(),'barra, '+tema);assert.equal(nudo.fill,v[COLOR[e]].toLowerCase(),'sección, '+tema)}else{if(c.length)assert.equal(lat.background,'none');assert.equal(nudo.fill,v['--fondo'].toLowerCase());assert.equal(nudo.stroke,v['--b-gris'].toLowerCase())}}});
// Minería en la barra: un cero sólo es noticia si es el de tu nodo
const barraMin=q=>dice(q.html('#v-min'));
for(const[min,k]of[['sin','c.nadie'],['mudo','c.no'],['no','c.no']])caso(`minería en la barra, sin nodo propio (${min}): no sale «0»`,async()=>{for(const idioma of IDIOMAS){const q=await abre({min,idioma,seg:60});assert.equal(barraMin(q),q.p.T(k),idioma)}});
caso('minería en la barra, sin nodo propio y con mineros: cuántos hay',async()=>{const q=await abre();assert.equal(llano(barraMin(q)),llano(q.p.T('n.de',{a:'7',b:'9'})))});
caso('minería en la barra, con tu nodo: un 0 leído de verdad se muestra',async()=>{const q=await abre({min:'sin',recuerdo:{pagina:{nodo:'https://example.com'}}});q.p.L.verNodo('https://example.com');await q.hasta(q.ya+3e3);assert.equal(q.p.D.nodo.mio.est,'ok');assert.equal(barraMin(q),'0')});

let mal=0;for(const[n,f]of casos)try{await f();console.log('bien  '+n)}catch(e){mal++;console.log('MAL   '+n+'\n      '+String(e.message).split('\n')[0].slice(0,300))}
console.log(`${casos.length-mal} de ${casos.length} casos bien`);process.exitCode=mal?1:0;
