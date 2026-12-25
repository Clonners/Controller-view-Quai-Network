// curva-neutra.mjs — donde no se ganó ni se perdió, la curva va en tinta neutra; cada número sale una vez, la pastilla lleva su signo y nadie ve una página a medio cambiar.
// Sin dependencias: node _panel/pruebas/curva-neutra.mjs. Con otra carpeta como argumento prueba esa copia de la página.
import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import{abre,llano,RAIZ}from'./mundo.mjs';import{estilo}from'./estilo.mjs';
const casos=[],caso=(n,f)=>casos.push([n,f]),de=f=>fs.readFileSync(path.join(RAIZ,f),'utf8');
// El precio según qué parte del período falta (1 es el comienzo, 0 es ahora). SALE tiene seis decimales, como el archivo de la semana: el fondo da el mismo precio con más cifras
const SALE=68.123457,FORMAS={comienzo:u=>u>.6?0:u>.3?3:-2,medio:u=>u>.85?0:u>.6?3:u>.35?0:-2,final:u=>u>.85?0:u>.6?3:u>.35?-2:0,plana:()=>0,arriba:u=>u>.7?0:u>.3?3:1,abajo:u=>u>.7?0:u>.3?-3:-1};
const NEUTROS={comienzo:1,medio:2,final:2,plana:1,arriba:1,abajo:1},FIN={comienzo:-1,medio:-1,final:0,plana:0,arriba:1,abajo:-1};
const con=async(forma,{pantalla=390,dias=7,precio,...o}={})=>{const f=precio||(u=>SALE+FORMAS[forma](u)),q=await abre({historia:{dias:9,precio:e=>f(e/dias),...(dias===1?{cambios:23}:{})},seg:5,pantalla,...o}),G=q.busca('#graf');
 Object.assign(G,{clientWidth:pantalla>999?480:pantalla,clientHeight:260});const c=q.p.Curva;c.tejido=1;c.alLlegar=null;c.dias=q.p.E.R=dias;q.p.pinta();q.p.grafico();return Object.assign(q,{G,c,h:q.html('#graf')})};
const cada=async f=>{for(const dias of[1,7])for(const pantalla of[320,390,1280])for(const forma in FORMAS)await f(await con(forma,{dias,pantalla}),`${dias} d, ${pantalla}, ${forma}`,forma)};
const numeros=h=>[...h.matchAll(/<text x[^>]*>([^<]+)<\/text>/g)].map(m=>m[1]),trazo=(h,k)=>new RegExp(`<path class="l ${k}"[^>]* d="([^"]*)"`).exec(h)?.[1]??'';
// los pedazos que de verdad se pintan: [x0,y0,x1,y1]. Los de largo cero no pintan nada porque la punta de esos trazos es recta (se mira abajo)
const pedazos=d=>{let x=0,y=0;const r=[];for(const[,k,a,b]of d.matchAll(/([MHV])([\d.-]+)(?: ([\d.-]+))?/g)){const p=[x,y];if(k==='M'){x=+a;y=+b;continue}if(k==='H')x=+a;else y=+a;if(p[0]!==x||p[1]!==y)r.push([...p,x,y])}return r};
// el color, como se pinta: arriba (a) y abajo (b) son trazos distintos, y cada uno puede venir en más de un pedazo o no venir
const color=(h,k)=>[...h.matchAll(new RegExp(`<path class="l ${k}"[^>]* d="([^"]*)"`,'g'))].flatMap(m=>pedazos(m[1]));
const unidos=l=>l.sort((a,b)=>a[0]-b[0]).reduce((r,[a,b])=>(r.length&&a<=r.at(-1)[1]+.05?r.at(-1)[1]=Math.max(b,r.at(-1)[1]):r.push([a,b]),r),[]);

caso('el tramo justo en el precio de salida va neutro, al comienzo, en el medio y al final, y ningún color le pasa por encima',()=>cada((q,k,forma)=>{const g=q.c._g,yi=+g.alt(g.ml).toFixed(1),n=pedazos(trazo(q.h,'n')),a=color(q.h,'a'),b=color(q.h,'b'),co=[...a,...b],plano=l=>l.filter(p=>p[1]===p[3]);
 assert.ok(n.length,k+': no hay tramo neutro');assert.ok(n.every(p=>p[1]===yi&&p[3]===yi),k+': neutro fuera del precio de salida');assert.equal(unidos(n.map(p=>[p[0],p[2]])).length,NEUTROS[forma],k+': tramos neutros');
 assert.deepEqual(plano(co).filter(p=>p[1]===yi),[],k+': color sobre el tramo neutro');assert.ok(a.every(p=>p[1]<=yi&&p[3]<=yi),k+': verde por debajo de la salida');assert.ok(b.every(p=>p[1]>=yi&&p[3]>=yi),k+': rojo por encima de la salida');
 // entre neutro y color la línea sigue entera, de una punta a la otra
 const todo=unidos([...n,...plano(co)].map(p=>[p[0],p[2]]));assert.equal(todo.length,1,k+': la línea se corta');assert.ok(Math.abs(todo[0][0]-g.ml)<.1&&Math.abs(todo[0][1]-g.fin.x)<.1,k+': no llega a las puntas');
 // y entre un escalón y el siguiente la subida o bajada está pintada de punta a punta
 const pl=plano([...n,...co]).sort((p,q)=>p[0]-q[0]);pl.slice(1).forEach((p,i)=>{const[y0,y1]=[pl[i][1],p[1]].sort((a,b)=>a-b);if(y1-y0<.1)return;const s=unidos(co.filter(v=>v[0]===v[2]&&Math.abs(v[0]-p[0])<.1).map(v=>[Math.min(v[1],v[3]),Math.max(v[1],v[3])]));assert.ok(s.some(([a,b])=>a<=y0+.1&&b>=y1-.1),k+': escalón cortado en '+p[0])});
 assert.equal(Math.abs(Math.max(...n.map(p=>p[2]))-g.fin.x)<.1,!FIN[forma],k+': la punta')}));

caso('lo de arriba queda verde y lo de abajo rojo; lo neutro, en tinta; sin conexión, todo gris',async()=>{for(const tema of['claro','oscuro'])for(const ancho of[320,390,1280]){const s=(k,ap)=>estilo({de:'path',clases:['l',k],padre:{de:'svg',padre:{de:'div',id:'graf',clases:['graf'],padre:{de:'div',clases:ap?['apagado']:[]}}}},{ancho,tema}),v=k=>estilo({de:'i',attrs:{style:''},clases:[k,'lat']},{ancho,tema}).background,cuerpo=estilo({de:'body'},{ancho,tema}).color;
  assert.equal(s('n').stroke,cuerpo,'no es la tinta del texto');assert.equal(s('a').stroke,v('bien'));assert.equal(s('b').stroke,v('frenada'));assert.ok(![v('bien'),v('frenada')].includes(s('n').stroke));
  for(const k of['a','b'])assert.ok([undefined,'butt'].includes(s(k)['stroke-linecap']),'un pedazo de largo cero dejaría un punto de color');assert.equal(s('n',1).stroke,s('a',1).stroke);assert.equal(s('n',1).stroke,s('b',1).stroke)}
 for(const forma of['arriba','abajo']){const q=await con(forma),g=q.c._g,yi=g.alt(g.ml),[va,no]=forma==='arriba'?'ab':'ba',y=color(q.h,va).flatMap(p=>[p[1],p[3]]);assert.ok(y.length,forma+': sin color');assert.deepEqual(color(q.h,no),[],forma+': lleva el otro color');assert.ok(y.every(b=>forma==='arriba'?b<=yi+.1:b>=yi-.1),forma+': pasa al otro lado')}});

// Decide el precio y no los píxeles: a menos de un píxel de la salida, el tramo va entero en el color de su signo
caso('un tramo apenas arriba o apenas abajo de la salida va entero de un solo color, el de su signo',async()=>{const BANDAS=[.9,.7,.5,.3,.1];
 for(const dias of[1,7])for(const pantalla of[320,390,1280])for(const e of[.001,.01])for(const[n,v]of Object.entries({'entre suba y baja':[0,e,3,-e,-3],'cruza apenas':[0,e,-e,3,-3],'termina apenas arriba':[0,3,-e,-3,e],'termina apenas abajo':[0,-3,e,3,-e]})){
  const q=await con('',{dias,pantalla,precio:u=>SALE+v[BANDAS.findIndex(b=>u>b-.1)]||SALE+v.at(-1)}),g=q.c._g,k=`${dias} d, ${pantalla}, ${n}, ${e}`,cubre=(l,x)=>l.some(p=>p[1]===p[3]&&p[0]<=x&&p[2]>=x);
  v.forEach((d,i)=>{const x=g.ml+(1-BANDAS[i])*(g.fin.x-g.ml),en=['a','b','n'].filter(c=>cubre(c==='n'?pedazos(trazo(q.h,'n')):color(q.h,c),x));if(d&&Math.abs(d)<1)assert.ok(Math.abs(g.alt(x)-g.alt(g.ml))<1,k+': el caso no está a menos de un píxel');assert.deepEqual(en,[d>0?'a':d<0?'b':'n'],`${k}: tramo ${i} (${d})`)});
  assert.ok(!/<path class="l [^>]*clip-path/.test(q.h),k+': la línea se recorta por píxeles')}});

caso('cada número de la curva sale una sola vez aunque coincidan al redondear, también cuando se redibuja sola',async()=>{
 // distintos por centésimas de centavo: se escriben igual
 for(const[a,b]of[[.001,-3],[3,-.001],[.001,-.001]]){const q=await con('',{precio:u=>SALE+(u>.7?0:u>.4?a:u>.2?b:0)});q.c.dias=8;q.c.dibuja();q.c.dias=7;q.c.dibuja();const t=numeros(q.html('#graf'));assert.ok(t.length);assert.equal(new Set(t).size,t.length,String(t))}
 await cada((q,k,forma)=>{for(const vez of['al llegar','al cambiar de tamaño']){const t=numeros(q.html('#graf'));assert.equal(new Set(t).size,t.length,`${k}, ${vez}: ${t}`);assert.equal(t.length>0,forma!=='plana',k+': '+t);q.G.innerHTML='';q.c.dias=8;q.c.dibuja();q.c.dias=q.p.E.R;q.c.dibuja()}});});

caso('la pastilla lleva su signo y su color; sin cambio, va neutra y sin signo',async()=>{await cada((q,k,forma)=>{const s=FIN[forma],c=q.busca('#dia').className.split(' '),t=q.html('#dia');assert.equal(c.includes('baja'),s<0,k);assert.equal(c.includes('quieta'),!s,k);assert.equal(t.includes('▲'),s>0,k+': '+llano(t));assert.equal(t.includes('▼'),s<0,k+': '+llano(t));if(!s)assert.ok(llano(t).startsWith(llano(q.p.T('x.igual'))),t)});
 for(const tema of['claro','oscuro']){const f=(...c)=>estilo({de:'button',clases:['hoy',...c],attrs:{'data-x':'dia'}},{ancho:390,tema}).background;assert.equal(new Set([f(),f('baja'),f('quieta')]).size,3);for(const c of[[],['baja'],['quieta']])assert.equal(f(...c,'en'),f(...c),'marcada cambia de signo')}});

caso('mientras se teje y al recorrerla, el tramo neutro sigue neutro; el toque, el arrastre y el teclado andan igual',async()=>{for(const pantalla of[390,1280]){const q=await con('medio',{pantalla}),c=q.c,e=x=>({clientX:x,clientY:100,pointerId:1,pointerType:'mouse'}),n=trazo(q.h,'n');assert.ok(n,'no hay tramo neutro');
 c.tejido=.5;c.dibuja();const t=q.html('#graf');assert.equal(trazo(t,'n fina'),n);assert.equal(trazo(t,'n'),n);assert.match(t,/<g class="teje"/);c.tejido=1;c.dibuja();
 for(const x of[.2,.5,.8]){q.toca('#graf','pointerdown',e(c._g.W*x));q.toca('#graf','pointermove',e(c._g.W*x+9));assert.notEqual(c.sel,null);assert.equal(trazo(q.html('#graf'),'n'),n);const p=/<circle class="pt" cx="([\d.]+)" cy="([\d.]+)"/.exec(q.html('#graf'));assert.ok(Math.abs(+p[2]-c._g.alt(+p[1]))<.1,'el punto no está sobre la línea');q.toca('#graf','pointerup',e(c._g.W*x+9));assert.equal(c.sel,null)}
 q.toca('#graf','keydown',{key:'Home'});assert.notEqual(c.sel,null);assert.equal(trazo(q.html('#graf'),'n'),n);q.toca('#graf','keydown',{key:'End'});assert.equal(c.sel,null);assert.equal(q.html('#graf'),q.h,'al volver queda como estaba')}});

caso('nadie ve la curva nueva con el estilo viejo: van juntos en la misma página y nada queda guardado aparte',async()=>{const h=de('index.html'),P='_estandar/estandar/piezas/',cuantas=x=>h.split(de(P+x).trim()).length-1;
 for(const f of['curva.js','piezas.css','bichito.css'])assert.equal(cuantas(f),1,f+' no está entera en la página');
 assert.ok(!/(?:src|href)\s*=\s*["']?[^"'>]*(?:_estandar|curva\.js|piezas\.css|bichito\.css)|@import|importScripts/.test(h),'la página pide una pieza aparte');
 // sw.js de verdad, con las copias de una página vieja: las borra, pide de nuevo la página una vez y no atiende ni guarda nada
 for(const viejas of[['panel-v1','panel-v2'],[]]){const oye={},copias=new Set(viejas),pedidas=[],no=()=>{throw Error('guarda una copia')};let espera;vm.runInNewContext(de('sw.js'),{self:{addEventListener:(t,f)=>oye[t]=f,skipWaiting(){},clients:{claim:async()=>{},matchAll:async()=>[{url:'/',navigate:u=>{assert.equal(copias.size,0,'vuelve antes de borrar');pedidas.push(u)}}]}},caches:{keys:async()=>[...copias],delete:async k=>copias.delete(k),open:no,match:no}});
  assert.ok(!oye.fetch,'sw.js contesta pedidos');oye.install({waitUntil(){}});oye.activate({waitUntil:p=>espera=p});await espera;assert.equal(copias.size,0);assert.equal(pedidas.length,viejas.length?1:0)}});

let mal=0;for(const[n,f]of casos)try{await f();console.log('bien  '+n)}catch(e){mal++;console.log('MAL   '+n+'\n      '+String(e.message).split('\n').slice(0,8).join(' ').slice(0,300))}
console.log(`${casos.length-mal} de ${casos.length} casos bien`);process.exitCode=mal?1:0;
