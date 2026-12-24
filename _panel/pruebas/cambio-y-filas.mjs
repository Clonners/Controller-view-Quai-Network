// cambio-y-filas.mjs — la línea de cambio bajo el precio, las filas que se tocan enteras, los controles de Ajustes y lo que se dice sin lectura.
// Sin dependencias: node _panel/pruebas/cambio-y-filas.mjs. Con otra carpeta como argumento prueba esa copia de la página.
import assert from 'node:assert/strict';import vm from 'node:vm';import fs from 'node:fs';import path from 'node:path';import{abre,llano,IDIOMAS,INICIO,RAIZ}from'./mundo.mjs';
const casos=[],caso=(n,f)=>casos.push([n,f]),limpio=h=>h.replace(/<[^>]+>/g,' ').replace(/[\s\u00a0]+/g,' ').trim(),pag=f=>fs.readFileSync(path.join(RAIZ,'_panel/pagina',f),'utf8');
// Un precio que en un día baja y en siete sube: si una línea usara el período equivocado, el signo la delata
const precio=e=>e<=0?66:e<=1?70:e<=6.9?64:60,con=(dias,R,idioma='es')=>abre({historia:dias==='no'?'no':{dias,precio},idioma,seg:5}).then(q=>{q.p.E.R=R;q.p.fresca();q.p.pinta();return q}),CAMBIO={1:66/70-1,7:66/60-1};

for(const R of[1,7])for(const idioma of IDIOMAS)caso(`cambio de ${R} (${idioma}): el del período elegido, y uno solo`,async()=>{const q=await con(9,R,idioma),h=limpio(q.html('#dia')),{T,E}=q.p;
 const pct=new Intl.NumberFormat(idioma==='pt'?'pt-BR':idioma,{maximumFractionDigits:1,minimumFractionDigits:1}).format(Math.abs(CAMBIO[R]*100)).replace(/\D/g,'');assert.equal(h.replace(/7 ?(?:días|days|dias|дней|日間?|天)|1日/g,'').replace(/\D/g,''),pct,h);
 assert.ok(h.includes(CAMBIO[R]>0?'▲':'▼'),h);assert.ok(h.includes(limpio(R===1?T('x.undia'):T('x.en',{x:T('n.semana')}))),h);
 const g=q.html('#graf');assert.ok(!/<text class="f/.test(g),'la curva repite el cambio');for(const k of['precio','dia']){const t=q.p.explica(k).t.replace(/\D/g,'');assert.ok(t.includes(pct),q.p.explica(k).t)}});
for(const[dias,R,falta]of[[3,1,0],[3,7,1],['no',1,1],['no',7,1]])caso(`historia de ${dias} días, período de ${R}: ${falta?'dice que falta':'lo muestra'}`,async()=>{for(const l of IDIOMAS){const q=await con(dias,R,l),h=limpio(q.html('#dia'));
 if(falta){assert.equal(h,limpio(q.p.T('x.falta.'+R)));assert.ok(!h.includes('%'));const e=q.p.explica('dia').t;assert.ok(!e.includes('%')&&!/x\.|f\./.test(e),e)}else assert.ok(/%/.test(h),h)}});

for(const[n,min,seg]of[['con lectura vieja y último dato 0','cayo',40],['si el nodo no dice cuántos hay','mudo',5]])caso(`${n}, el bichito dice lo mismo que la página`,async()=>{for(const l of IDIOMAS){const q=await abre({min,idioma:l});await q.hasta(INICIO+seg*1e3);const t=q.p.explica('pool').t,s=x=>x.replace(/[\s\u00a0]+/g,' ');
 assert.equal(s(t),s(q.p.T('x.min.noleo')));assert.ok(llano(q.min()).includes(llano(q.p.T('x.min.noleo'))));assert.ok(!/0\s?H\/s/.test(t))}});

// Lo tocado, con un documento de mentira: cada nodo sabe quiénes son sus padres
const nodo=(sel,padre,ds={})=>{const o={dataset:ds,padre,hijos:[],es:s=>s.split(',').some(x=>x===sel||x==='[data-x]'&&ds.x),closest(s){let e=o;while(e&&!e.es(s))e=e.padre;return e||null},querySelectorAll:s=>{const r=[];const v=e=>e.hijos.forEach(h=>{h.es(s)&&r.push(h);v(h)});v(o);return r},classList:{add(){},remove(){}}};padre&&padre.hijos.push(o);return o};
caso('se toca la fila entera; un botón o un enlace de adentro hace lo suyo',async()=>{const q=await con(9,1),toca=e=>{q.dichos.length=0;q.oye.click.forEach(f=>f({target:e}));return q.dichos.map(d=>d.k).join()};
 const f=nodo('.fila'),rotulo=nodo('span',f),b=nodo('b',f,{x:'red'}),boton=nodo('button',f),enlace=nodo('a',f);assert.equal(toca(rotulo),'red');assert.equal(toca(b),'red');assert.equal(toca(f),'red');assert.equal(toca(boton),'');assert.equal(toca(enlace),'');
 const g=nodo('.fila',null,{x:'pool'});assert.equal(toca(nodo('span',g)),'pool');assert.equal(toca(nodo('button',g)),'');const dos=nodo('.fila');nodo('b',dos,{x:'red'});nodo('b',dos,{x:'pool'});assert.equal(toca(dos),'','con dos datos la fila no elige por vos')});
caso('ninguna explicación se perdió: las 17 abren y tienen texto',async()=>{const q=await abre({historia:{dias:9,precio},min:'con'});q.p.E.min={q:q.p.D.nodo.kata.gente[0]?.d};for(const k of'precio dia usd semana movida costo calc fondo directo red pool hash blocks shares min minok gan'.split(' ')){const r=q.p.explica(k);assert.ok(r.t&&!/^[a-z]+\.[a-z.]+$/.test(r.t),k)}});
caso('no quedan puntitos ni restos de las clases viejas',async()=>{for(const f of['panel.js','ayudas.js','arranque.js','panel.html'])assert.ok(!/class="x"|class="rango"/.test(pag(f)),f);assert.ok(!/\.rango\b|\.x\b/.test(pag('panel.css')));assert.match(pag('panel.html'),/class="seg" id="rango"/)});

caso('achicarlo y la voz están en Ajustes, y el mensaje no los lleva',async()=>{for(const l of IDIOMAS){const q=await con(9,1,l);q.p.ajustes();const h=q.html('#ajustes'),g=i=>new RegExp(`id="${i}"[^>]*>(.*?)</div>`).exec(h)?.[1]||'';
 for(const[i,v]of[['tamano','chico'],['voz','si']])assert.deepEqual([...g(i).matchAll(/data-v="(\w*)"/g)].map(x=>x[1]),['',v],i);for(const k of['a.entero','a.chico','a.callado','a.alta'])assert.ok(!h.includes(k)&&h.includes(q.p.T(k)),k)}
 for(const f of['panel.js','arranque.js'])assert.ok(!/b\.achica|b\.oir|\bacc:/.test(pag(f)),f)});
caso('las frases nuevas están en los seis idiomas, y ninguna repetida',async()=>{const v={};for(const l of IDIOMAS){const q=await abre({idioma:l,red:'carga',seg:0});for(const k of['x.falta.1','x.falta.7','a.entero','a.chico','a.callado','a.alta','a.voz.t','h.hola','f.precio.dmas.7','f.precio.dmenos.7','f.precio.digual.7'])(v[k]??=new Set).add(q.p.T(k))}for(const[k,s]of Object.entries(v)){assert.equal(s.size,6,k);assert.ok(![...s].some(t=>t===k),k)}});
caso('la página armada se puede leer entera: ningún nombre choca entre piezas',async()=>{const h=fs.readFileSync(path.join(RAIZ,'index.html'),'utf8'),js=[...h.matchAll(/<script>([^]*?)<\/script>/g)];assert.ok(js.length>=4);for(const[,s]of js)new vm.Script(s)});

// La voz: apagada hasta que se elige, y aun prendida calla lo que nadie pidió. Se prueba con el bichito de verdad y una voz que sólo anota
const ser=voz=>{const el=()=>new Proxy(function(){},{get:(o,k)=>k in o?o[k]:k===Symbol.toPrimitive?()=>0:k==='getBoundingClientRect'?()=>({top:0,bottom:0,left:0,right:0,width:0,height:0}):k==='children'?[el(),el()]:k==='offsetHeight'?0:k==='firstChild'||k==='lastChild'||k==='classList'||k==='style'||k==='dataset'?o[k]=el():()=>el(),set:(o,k,v)=>(o[k]=v,true),apply:()=>el()}),leido=[];
 const S={LIENZO:el(),RAIZ:{hasAttribute:()=>false},X:{voz,l:'es'},QUIETO:true,T:k=>k,$:()=>el(),$$:()=>[],Voz:{calla(){},dice:t=>leido.push(t)},document:{createElement:el,addEventListener(){},activeElement:null},performance:{now:()=>0},innerWidth:390,innerHeight:844,scrollX:0,scrollY:0,scrollBy(){},setTimeout(){},clearTimeout(){},requestAnimationFrame(){},addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}}),console};
 S.window={Ser5:{forma:()=>({}),pistaDe:()=>({ev:[],fin:0})}};vm.createContext(S);S.B=vm.runInContext(pag('bichito.js')+'\n;B',S);return{B:S.B,leido,dice:(o={})=>S.B.dice({k:'x',t:'hola',tras:el(),...o})}};
caso('el bichito llega callado: sin haberlo elegido, no lee nada en voz alta',async()=>{const q=await abre({historia:{dias:9,precio},entrada:true});assert.equal(q.p.X.voz,false);const s=ser(q.p.X.voz);s.dice();s.dice({solo:1});assert.deepEqual(s.leido,[]);
 const r=await abre({historia:{dias:9,precio},recuerdo:{pagina:{voz:1}}});assert.equal(r.p.X.voz,true,'lo elegido se recuerda')});
caso('con la voz puesta lee lo que le preguntaste, no lo que dice solo',async()=>{const s=ser(true);s.dice({solo:1});assert.deepEqual(s.leido,[]);s.dice();assert.deepEqual(s.leido,['hola'])});
caso('todo lo que dice sin que lo toquen va marcado como «solo»',async()=>{const h={dias:9,precio},solos=(q,n)=>{assert.equal(q.dichos.length,n,'esperaba que hablara');for(const d of q.dichos.splice(0))assert.equal(d.solo,1,d.t)};
 solos(await abre({historia:h,entrada:true,seg:15}),1);solos(await abre({historia:h,entrada:true,seg:15,edades:[80,87,94],recuerdo:{visitas:2,ultima:INICIO/1e3-600}}),1);
 const q=await abre({historia:h});q.p.pasa.precio(60,68);await q.hasta(q.ya+2e3);solos(q,1);q.p.D.conex=false;q.p.pasa.llegoConexion();q.p.D.conex=true;q.p.pasa.volvio();await q.hasta(q.ya+2e3);solos(q,1);
 // las dos que piden una curva dibujada o una red que se frena y vuelve se miran escritas
 assert.match(pag('arranque.js'),/k:'volviste'[^\n]*?solo:1\}/);assert.match(pag('panel.js'),/_sal==='frenada'&&s==='bien'[^\n]*?cuentaTema\('red',\{solo:1\}\)/)});
caso('la página en texto dice que falta el cambio, y no un número',async()=>{for(const l of IDIOMAS)for(const[dias,R,falta]of[[3,7,1],[9,7,0]]){const q=await con(dias,R,l);q.p.texto();const x=llano(q.html('#texto')),f=llano(q.p.T('x.falta.'+R));assert.equal(x.includes(f),!!falta,l)}});

let mal=0;for(const[n,f]of casos)try{await f();console.log('bien  '+n)}catch(e){mal++;console.log('MAL   '+n+'\n      '+String(e.message).split('\n')[0].slice(0,300))}
console.log(`${casos.length-mal} de ${casos.length} casos bien`);process.exitCode=mal?1:0;
