// dibujo.mjs — que la página publicada traiga la pieza que dibuja al bichito, la prenda, y no dependa de ella. Sin dependencias: node _panel/pruebas/dibujo.mjs
// Corre los guiones que están adentro de index.html, no las fuentes: si la pieza no viaja en la página, se pone roja.
import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import{RAIZ}from'./mundo.mjs';
const html=fs.readFileSync(RAIZ+'/index.html','utf8'),guiones=[...html.matchAll(/<script>\n([\s\S]*?)\n<\/script>/g)].map(m=>m[1]),casos=[],caso=(n,f)=>casos.push([n,f]);
const iP=guiones.findIndex(s=>s.includes('const BichitoA=')),iU=guiones.findIndex(s=>s.includes('BichitoA.arranca()')),prende=/^\{const falla=[\s\S]*?catch\(e\)\{falla\(e\)\}\}$/m.exec(guiones[iU]||'')?.[0];
const CARA=(ojos,nudos='●●●●')=>`╭───────╮   \n│  ${ojos[0]} ${ojos[1]}  │   \n╰┬─┬─┬─┬╯   \n ${[...nudos].join(' ')}    `;
// Un documento con el bichito de letras y lo que la pieza usa del navegador: vigilantes, avisos, esperas y cuadros. Acá los dispara la prueba.
// Lo que se escapa de uno de ésos es un error sin atrapar, igual que en el navegador.
const mundo=()=>{const dichos=[],sueltos=[],cuadros=[],esperas=[],ojos=new Set,llama=(f,...a)=>{try{f(...a)}catch(e){sueltos.push(String(e.message||e))}};
 class Blanco{addEventListener(t,f,o){(this.oye??=[]).push({t,f});o?.signal?.addEventListener('abort',()=>this.removeEventListener(t,f))}removeEventListener(t,f){this.oye=(this.oye||[]).filter(x=>x.t!==t||x.f!==f)}avisa(t,e={}){for(const x of[...this.oye||[]])if(x.t===t)llama(x.f,e)}}
 class Nodo extends Blanco{constructor(){super();this.hijos=[];this.style={};this.className=''}append(...h){for(const x of h){x.remove?.();x.parentNode=this;this.hijos.push(x)}}prepend(h){this.append(h)}remove(){const p=this.parentNode;if(p)p.hijos=p.hijos.filter(x=>x!==this);this.parentNode=null}
  setAttribute(){}getElementsByClassName(){return[]}getBoundingClientRect(){return{left:0,top:0,width:80,height:80}}getContext(){return null}set innerHTML(h){this.html=h;this.hijos=h?[new Nodo]:[]}get innerHTML(){return this.html}get firstChild(){return this.hijos[0]}get firstElementChild(){return this.hijos[0]||null}get isConnected(){return this===raiz||!!this.parentNode?.isConnected}}
 class Ojo{constructor(f){this.f=f;this.ve=[]}observe(n,o={}){this.ve.push({n,o});ojos.add(this)}unobserve(n){this.ve=this.ve.filter(x=>x.n!==n)}disconnect(){this.ve=[];ojos.delete(this)}}
 class Cambios extends Ojo{}class Tamano extends Ojo{}class Vista extends Ojo{}
 const raiz=new Nodo,capa=new Nodo,letras=new Nodo,tema=new Blanco,quieto=new Blanco;raiz.append(capa);capa.append(letras);letras.textContent=CARA('●●');letras.hidden=false;letras.style.transform='translate(100px, 50px) scale(0.6)';letras.style.opacity='';
 const doc=Object.assign(new Blanco,{hidden:false,documentElement:raiz,body:new Nodo,createElement:()=>new Nodo,querySelectorAll:()=>[letras]});
 const dibujos=()=>capa.hijos.filter(x=>x.className==='bichito-vivo'),S={$$:s=>s.endsWith('>.bicho')?[letras]:s.endsWith('>.bichito-vivo')?dibujos():[],console:{error:e=>dichos.push(String(e.message||e)),warn(){}},document:doc,EventTarget:Blanco,AbortController,performance,MutationObserver:Cambios,ResizeObserver:Tamano,IntersectionObserver:Vista,
  matchMedia:q=>Object.assign(/reduced/.test(q)?quieto:tema,{matches:false}),getComputedStyle:()=>({position:'absolute',backgroundColor:'rgb(255, 255, 255)',color:'rgb(16, 22, 20)',getPropertyValue:()=>''}),setTimeout:f=>esperas.push(f),requestAnimationFrame:f=>cuadros.push(f)};
 S.window=S;vm.createContext(S);
 const ve=(C,n,q)=>{for(const o of[...ojos])if(o instanceof C&&o.ve.some(x=>x.n===n&&(!q||x.o[q])))llama(o.f,[{target:n,isIntersecting:true}])},m={S,letras,dichos,sueltos,cuadros,ojos,dibujos,corre:s=>vm.runInContext(s,S),
  pasa(){let n=0;while(cuadros.length&&n<5){n++;for(const f of cuadros.splice(0))llama(f,n*16)}return n},
  // lo que pasa con la página abierta
  hace:{monto(){letras.style.transform='translate(160px, 90px) scale(0.6)';ve(Cambios,letras,'attributes')},letras(){letras.textContent=CARA('^^','○●●●');ve(Cambios,letras,'childList')},tamaño(){letras.style.transform='translate(400px, 20px) scale(1.2)';ve(Tamano,letras);ve(Tamano,capa)},tema(){ve(Cambios,raiz,'attributes')},
   'tema del aparato'(){tema.avisa('change');for(const f of esperas.splice(0))llama(f)},toque(){doc.avisa('pointerdown',{clientX:10,clientY:10})},vista(){for(const d of dibujos())ve(Vista,d)},pestaña(){doc.avisa('visibilitychange')},quietud(){quieto.avisa('change')},'esconder y volver'(){for(const h of[true,false]){letras.hidden=h;ve(Cambios,letras,'attributes')}}}};
 return m};
// En la pieza de verdad, un interruptor en cada entrada: las que la clase tenga hoy o sume mañana, y las cuatro sueltas de «sigue» y «toques»
const SUELTAS={'los colores (tono)':'const tono=()=>{','dónde va (ubica)':'const ubica=()=>{','leer las letras (lee)':'lee=()=>{','el dedo (toques)':'function toques(v){const f=e=>{'};
const conPieza=()=>{const m=mundo();let s=guiones[iP];m.S.pasoPor=n=>{if(m.rompe===n){m.toco=true;throw Error('defecto')}};
 for(const[n,t]of Object.entries(SUELTAS)){assert.equal(s.split(t).length,2,'la pieza cambió: no encuentro '+t);s=s.replace(t,()=>t+`pasoPor(${JSON.stringify(n)});`)}m.corre(s);
 m.metodos=m.corre(`(()=>{const P=BichitoA.Vivo.prototype,D=Object.getOwnPropertyDescriptors(P),r=[];for(const n in D)if(n!=='constructor'&&n!=='quita'){for(const c of['value','get','set'])if(D[n][c]){const f=D[n][c];D[n][c]=function(...a){pasoPor(n);return f.apply(this,a)}}Object.defineProperty(P,n,D[n]);r.push(n)}return r.join()})()`).split(',');return m};
const sano=(m,d)=>{assert.equal(m.dibujos().length,1,d+': no está el dibujo');assert.equal(m.letras.style.opacity,'0',d+': se ven las letras además del dibujo');assert.deepEqual([...m.dichos,...m.sueltos],[],d+': errores')};
// Cayó entera: letras a la vista, ningún dibujo, un solo error dicho, y nada andando por más que la página siga
const caida=(m,d)=>{const mira=q=>{assert.equal(m.dibujos().length,0,q+': quedó el dibujo');assert.equal(m.letras.style.opacity,'',q+': las letras quedaron escondidas');assert.equal(m.dichos.length+m.sueltos.length,1,q+': errores '+JSON.stringify([m.dichos,m.sueltos]));assert.equal(m.sueltos.length,0,q+': un error sin atrapar')};
 mira(d);m.pasa();for(const v of[1,2])for(const n in m.hace){m.hace[n]();mira(d+', y después '+n)}assert.equal(m.pasa(),0,d+': sigue pidiendo cuadros');mira(d+', al final');assert.equal([...m.ojos].filter(o=>o.ve.length).length,0,d+': quedaron vigilantes')};
const entradas=()=>[...conPieza().metodos,...Object.keys(SUELTAS)];

caso('la página trae la pieza, y antes del programa que la prende',()=>{assert.ok(iP>=0,'la pieza no está en index.html');assert.ok(iU>=0&&prende,'nadie la prende');assert.ok(iP<iU,'la pieza va después de quien la usa')});
caso('la pieza carga sola y dibuja: cuerpo, ojos y cara',()=>{const m=mundo();m.corre(guiones[iP]);assert.equal(m.corre('typeof BichitoA.arranca'),'function');const d=m.corre("BichitoA.plano({ojos:'abiertos',largos:[1,1,1,1],nudos:[1,1,1,1]})");assert.match(d,/<svg/);assert.ok((d.match(/<path/g)||[]).length>3)});
caso('sin la pieza quedan las letras y el programa sigue',()=>{const m=mundo();m.letras.style.opacity='0';m.corre(prende);assert.equal(m.letras.style.opacity,'');assert.equal(m.dichos.length,1)});
caso('si no puede arrancar quedan las letras y el programa sigue',()=>{const m=conPieza();m.letras.style.opacity='0';m.corre("BichitoA.arranca=()=>{throw Error('x')}");m.corre(prende);assert.equal(m.letras.style.opacity,'');assert.deepEqual(m.dichos,['x'])});
caso('si anda, dibuja, sigue a las letras y no se la saca',()=>{const m=conPieza();m.corre(prende);sano(m,'al abrir');m.pasa();const v=m.dibujos()[0]._v;assert.match(v.pl.innerHTML,/<svg/);for(const n in m.hace){m.hace[n]();m.pasa();sano(m,n)}
 assert.equal(v.x,400+45*1.2);assert.equal(v.k,1.2);assert.equal(v.p.ojos,'contentos');assert.equal(v.p.nudos.join(),'0,1,1,1');assert.equal(m.cuadros.length,0,'quieto pide cuadros')});
caso('al terminar de prenderla, el navegador queda como estaba',()=>{const m=conPieza(),ve=()=>[m.S.MutationObserver,m.S.ResizeObserver,m.S.IntersectionObserver,m.S.setTimeout,m.S.EventTarget.prototype.addEventListener],a=ve();m.corre(prende);m.hace.tema();m.hace['tema del aparato']();ve().forEach((x,i)=>assert.equal(x,a[i]))});
caso('si se rompe al arrancar con el dibujo ya creado, se va entero y vuelven las letras',()=>{const cayo=[];for(const n of entradas()){const m=conPieza();m.rompe=n;m.corre(prende);if(m.toco){cayo.push(n);caida(m,n)}else sano(m,n)}
 for(const n of['colores','pose','lugar','los colores (tono)','leer las letras (lee)','dónde va (ubica)'])assert.ok(cayo.includes(n),'no se probó '+n)});
for(const c of Object.keys(mundo().hace))caso('si se rompe con la página abierta, se va entero y vuelven las letras: '+c,()=>{let cayo=0;for(const n of entradas()){const m=conPieza();m.corre(prende);m.pasa();sano(m,n+' al abrir');m.rompe=n;m.hace[c]();m.pasa();if(m.toco){cayo++;caida(m,n)}else sano(m,n)}assert.ok(cayo,'ninguna entrada pasó por acá')});

let mal=0;for(const[n,f]of casos)try{await f();console.log('bien  '+n)}catch(e){mal++;console.log('MAL   '+n+'\n      '+String(e.message).split('\n')[0].slice(0,300))}
console.log(`${casos.length-mal} de ${casos.length} casos bien`);process.exitCode=mal?1:0;
