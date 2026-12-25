// curva.mjs — la curva de «Mercado» es la pieza del estándar, la misma del Portal, y lo que la rodea no la tapa ni cambia de signo.
// Sin dependencias: node _panel/pruebas/curva.mjs. Con otra carpeta como argumento prueba esa copia de la página.
import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import{createHash}from'node:crypto';import{abre,lee,llano,IDIOMAS,RAIZ}from'./mundo.mjs';import{estilo}from'./estilo.mjs';
const casos=[],caso=(n,f)=>casos.push([n,f]),de=f=>fs.readFileSync(path.join(RAIZ,f),'utf8');
// sube: gana desde el comienzo del tramo · baja: pierde · mitad: pasa por los dos lados
const FORMAS={sube:e=>70-e,baja:e=>60+e,mitad:e=>68+3*Math.sin(e*7)};
const con=async(forma='sube',{pantalla=390,dias=7,...o}={})=>{const q=await abre({historia:{dias:9,precio:FORMAS[forma]},seg:5,pantalla,...o}),G=q.busca('#graf');Object.assign(G,{clientWidth:pantalla>999?480:pantalla,clientHeight:260});const c=q.p.Curva;c.tejido=1;c.alLlegar=null;c.dias=q.p.E.R=dias;q.p.grafico();return Object.assign(q,{G,c})};
const numeros=h=>[...h.matchAll(/<text x[^>]*>([^<]+)<\/text>/g)].map(m=>m[1]);

caso('la página lleva la pieza del estándar tal cual, y no dibuja otra curva por su cuenta',()=>{const pieza=de('_estandar/estandar/piezas/curva.js').trim();assert.equal(de('index.html').split(pieza).length,2,'la pieza no está entera, una vez');
 for(const f of['panel.js','lugar.js','arranque.js'])assert.ok(!/<path class="[lr] /.test(lee('pagina/'+f)),f+' dibuja su propia línea')});
caso('la voz del Panel es la que tenía',()=>assert.equal(createHash('sha256').update(fs.readFileSync(path.join(RAIZ,'voz/es.bin'))).digest('hex'),'4b2379af26bd4ee0866404cf853c7b29c8bb8361989aa26daa7b05ec3b8df73d'));

for(const dias of[1,7])caso(`«${dias===1?'Un día':'7 días'}»: arriba del comienzo verde y abajo rojo, en línea y en relleno`,async()=>{for(const pantalla of[390,1280])for(const f in FORMAS){const h=(await con(f,{pantalla,dias})).html('#graf');for(const k of['r a','r b'])assert.ok(h.includes(`<path class="${k}"`),f+': falta '+k);
  // la línea lleva sólo los colores que le tocan: la que nunca bajó del comienzo no tiene rojo, y al revés
  for(const[k,va]of[['l a',f!=='baja'],['l b',f!=='sube']])assert.equal(h.includes(`<path class="${k}"`),va,f+(va?': falta ':': sobra ')+k)}
 for(const tema of['claro','oscuro'])for(const ancho of[390,1280]){const g={de:'div',id:'graf',clases:['graf']},s=(...clases)=>estilo({de:'path',clases,padre:{de:'svg',padre:g}},{ancho,tema}),v=k=>estilo({de:'i',attrs:{style:''},clases:[k==='mas'?'bien':'frenada','lat']},{ancho,tema}).background;
  assert.equal(s('l','a').stroke,v('mas'));assert.equal(s('l','b').stroke,v('menos'));assert.notEqual(v('mas'),v('menos'));assert.equal(s('r','a').fill,v('mas'));assert.equal(s('r','b').fill,v('menos'))}});

caso('el precio, los números de la curva, el toque y el arrastre siguen andando',async()=>{for(const pantalla of[390,1280]){const q=await con('mitad',{pantalla}),G=q.G,num=()=>llano(q.html('#precio')),hoy=num();assert.ok(hoy.includes('68,00'),hoy);
 const t=numeros(q.html('#graf'));assert.ok(t.length>=2,'faltan números');assert.equal(new Set(t).size,t.length);
 const e=x=>({clientX:x,clientY:100,pointerId:1,pointerType:'mouse'}),medio=q.c._g.W/2;q.toca('#graf','pointerdown',e(medio));q.toca('#graf','pointermove',e(medio+20));assert.notEqual(q.c.sel,null,'no recorre');assert.match(q.html('#graf'),/class="mira"/);
 const v=q.p.V?.();assert.ok(q.html('#graf').includes('class="f"'));assert.ok(G.attrs['aria-valuetext'].length>5,v);q.toca('#graf','pointerup',e(medio+20));assert.equal(q.c.sel,null,'al soltar vuelve a ahora');assert.equal(num(),hoy);
 let tocada=0;q.c.alTocar=()=>tocada++;q.toca('#graf','pointerdown',e(medio));q.toca('#graf','pointerup',{...e(medio),type:'pointerup'});assert.equal(tocada,1,'un toque corto la explica');
 q.toca('#graf','keydown',{key:'ArrowLeft'});assert.notEqual(q.c.sel,null,'con el teclado');q.toca('#graf','keydown',{key:'Escape'});assert.equal(q.c.sel,null)}});

// «tocame» de verdad (pista.js) sobre una curva de verdad: se mide dónde queda contra la línea, el relleno y los números
const caja=(l,t,w,h)=>({left:l,top:t,right:l+w,bottom:t+h,width:w,height:h}),pisa=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
const pista=async(forma,pantalla,idioma)=>{const q=await con(forma,{pantalla,idioma}),compu=pantalla>999,g=q.c._g||{},gr=caja(compu?128:0,250,q.G.clientWidth,222+(compu?133:0)),pal=q.p.T('b.toca'),w=pal.length*(/^(ja|zh)$/.test(idioma)?13:7.4);
 const textos=[...q.html('#graf').matchAll(/<text x="([\d.]+)" y="([\d.]+)">([^<]+)/g)].map(m=>{const r=caja(gr.left+ +m[1],gr.top+ +m[2]-12,m[3].length*7.4,16);return{data:m[3],r,getBoundingClientRect:()=>r,parentElement:{closest:()=>null}}});
 const px=compu?80:48,cuerpo=caja(gr.left+g.fin.x-px*.94,gr.top+g.fin.pie-px*1.05,px,px),cola=[],p={style:{},setAttribute(){},remove(){},offsetWidth:w,offsetHeight:16,textContent:'',hidden:true};let i=0;
 const S={MEM:{pagina:{}},T:q.p.T,ALID:[],guarda(){},Curva:q.c,G:{getBoundingClientRect:()=>gr},scrollX:0,scrollY:0,requestAnimationFrame:f=>cola.push(f),$:()=>({}),$$:s=>s==='#graf text'?textos:[],
  B:{pos:{x:0,y:0},atado:true,fijo:false,hueco:()=>null,capa:{append(){},contains:()=>false},boton:{addEventListener(){},getBoundingClientRect:()=>cuerpo}},
  document:{documentElement:{clientWidth:pantalla},body:{},createElement:()=>p,createTreeWalker:()=>(i=0,{nextNode:()=>textos[i++]||null}),createRange:()=>{let n;return{selectNodeContents(x){n=x},getClientRects:()=>[n.r]}}}};
 vm.createContext(S);vm.runInContext(lee('pagina/pista.js'),S);for(let k=0;k<40;k++)cola.shift()();
 const m=/translate\(([\d.-]+)px,\s*([\d.-]+)px\)/.exec(p.style.transform||''),r=!p.hidden&&p.style.visibility!=='hidden'&&m?caja(+m[1],+m[2],w,16):null;return{r,gr,g,textos,cuerpo,pantalla}};
caso('«tocame» va debajo del bichito, sin pisar la curva ni sus números, en los seis idiomas',async()=>{for(const idioma of IDIOMAS)for(const pantalla of[320,390,1280])for(const f in FORMAS){const{r,gr,g,textos,cuerpo}=await pista(f,pantalla,idioma),k=`${idioma} ${pantalla} ${f}`;assert.ok(r,k+': no se ve');
 assert.ok(r.top>=cuerpo.bottom&&r.left<cuerpo.right&&r.right>cuerpo.left,k+': no está debajo de él');assert.ok(r.left>=0&&r.right<=pantalla,k+': se sale');
 for(let x=Math.ceil(r.left);x<=r.right;x++)assert.ok(r.top>gr.top+g.alt(x-gr.left)&&r.top>gr.top+g.alt(g.ml),k+': encima de la curva');for(const t of textos)assert.ok(!pisa(r,t.r),k+': tapa '+t.data)}});

caso('un número marcado lleva fondo neutro o el de su propio signo, de día y de noche',()=>{for(const tema of['claro','oscuro'])for(const ancho of[320,390,1280]){const o={ancho,tema},hoy=(...c)=>estilo({de:'button',clases:['hoy',...c],attrs:{'data-x':'dia'}},o),sombra=s=>s['box-shadow'].split(' ').slice(4).join(' ');
 const sube=hoy('en'),baja=hoy('baja','en'),igual=hoy('quieta','en');assert.equal(baja.background,hoy('baja').background,'la que bajó cambia de fondo');assert.equal(sube.background,hoy().background);assert.notEqual(baja.background,sube.background);
 assert.notEqual(igual.background,sube.background,'la que no se movió queda verde');assert.notEqual(igual.background,baja.background);assert.notEqual(sombra(baja),sombra(sube));assert.notEqual(sombra(igual),sombra(sube));
 for(const c of['num','fila','lat']){const m=estilo({de:'button',clases:[c==='lat'?'num':c,'en'],attrs:{'data-x':'usd'}},o).background;assert.ok(![sube.background].includes(m),c+' marcado queda verde')}}});

let mal=0;for(const[n,f]of casos)try{await f();console.log('bien  '+n)}catch(e){mal++;console.log('MAL   '+n+'\n      '+String(e.message).split('\n').slice(0,8).join(' ').slice(0,300))}
console.log(`${casos.length-mal} de ${casos.length} casos bien`);process.exitCode=mal?1:0;
