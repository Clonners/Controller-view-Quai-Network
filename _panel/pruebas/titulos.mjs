// titulos.mjs — cada bloque abre con su noticia, en dos tonos: que diga lo mismo que las filas y que el bichito, y que no afirme nada sin lectura.
// Sin dependencias: node _panel/pruebas/titulos.mjs. Con otra carpeta como argumento prueba esa copia de la página.
import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import{abre,llano,IDIOMAS,INICIO,RAIZ}from'./mundo.mjs';
const casos=[],caso=(n,f)=>casos.push([n,f]),lee=f=>fs.readFileSync(path.join(RAIZ,f),'utf8');
const TIT={'#tmer':['mercado','_caja.mercado','movida'],'#tman':['maneras','n.maneras','directo'],'#redd':['red','_caja.red','red'],'#tmin':['mineria','n.min','pool']},SIETE=()=>68;
// red.precio inventado: el mundo no contesta el precio de la red, se pone a mano para comparar las dos maneras
const con=async(o={},qiQuai=60)=>{const q=await abre({historia:{dias:9,precio:SIETE,cambios:9},...o});if(qiQuai&&q.p.D.red.est!=='lee'&&q.p.D.red.est!=='no')q.p.D.red.qiQuai=qiQuai;q.p.fresca();q.p.pinta();return q};
const partes=h=>{const m=/^<span class="sr">(.*?)<\/span><b data-x="(\w+)"[^>]*>(.*?)(?:<span>(.*?)<\/span>)?<\/b>$/.exec(h);return m&&{nombre:m[1],x:m[2],a:m[3],b:m[4]||''}};
const cuerpo=h=>llano(h.replace(/^<span class="sr">.*?<\/span>/,'')),frase=(q,k)=>new RegExp(llano(q.p.T(k)).replace(/[.*+?()|[\]\\]/g,'\\$&').replace('{x}','.+'));
const BIEN=['t.mer.quieto','t.mer.tranquilo','t.mer.movido','t.red.bien','t.red.lenta','t.red.frenada','t.hubo0'],TITULOS=Object.keys(TIT);
const nadaBueno=(q,h,cual='')=>{for(const k of BIEN)assert.ok(!llano(h).includes(llano(q.p.T(k))),`${cual} dice «${q.p.T(k)}»`)};

for(const l of IDIOMAS)caso(`dos tonos en los cuatro títulos (${l}), con el nombre del bloque para quien usa lector de pantalla`,async()=>{const q=await con({idioma:l});
 for(const s of TITULOS){const[k,nombre,x]=TIT[s],p=partes(q.titulo(s));assert.ok(p,s+' '+q.titulo(s));assert.ok(llano(p.nombre).startsWith(llano(q.p.T(nombre))),s);assert.equal(p.x,x);assert.ok(p.a&&p.b,s);assert.ok(/[.。]$/.test(p.a.trim()),p.a);
  assert.ok(!/\{|\}|\bt\.\w|undefined|null|NaN/.test(p.a+p.b),p.a+p.b);const[a,b]=q.p.NOTICIA[k]();assert.equal(llano(p.a+p.b),llano(a+b))}});
caso('el nombre sigue en la barra de temas y cada título está en un h2',async()=>{const h=lee('_panel/pagina/panel.html');for(const s of TITULOS)assert.ok(new RegExp(`<h2[^>]*id="${s.slice(1)}"`).test(h),s);for(const k of['n.mercado','n.red','n.min'])assert.ok(h.includes(`data-t="${k}"`),k)});

for(const[c,k]of[[0,'quieto'],[1,'quieto'],[7,'quieto'],[8,'tranquilo'],[63,'tranquilo'],[64,'movido']])caso(`mercado con ${c} cambios: «${k}», el mismo número que la fila y que el bichito`,async()=>{for(const l of IDIOMAS){const q=await con({idioma:l,historia:{dias:9,precio:SIETE,cambios:c}}),m=q.p.mercado(),t=llano(q.titulo('#tmer'));
 assert.equal(m.n24,c);assert.ok(t.includes(llano(q.p.T('t.mer.'+k))),t);const num=x=>(x.replace(/7天|1日/g,'').match(/\d+/)||[])[0];
 if(c>1){assert.equal(+num(t),c);assert.equal(+num(q.p.explica('movida').t),c);assert.ok(new RegExp(`<b[^>]*>${c}</b>`).test(q.html('#mhoyc')))}
 if(!c)assert.ok(t.includes(llano(q.p.T('t.hubo0'))),t);if(c===1&&l==='es')assert.match(q.titulo('#tmer'),/Hubo 1 cambio en/)}});
for(const[r,k]of[[60,'mas'],[80,'menos'],[68.1,'igual']])caso(`las dos maneras, la red a ${r}: «${k}», igual que el bichito y que las barras`,async()=>{for(const l of IDIOMAS){const q=await con({idioma:l},r),t=llano(q.titulo('#tman')),e=q.p.explica('directo').t;
 if(k==='igual'){assert.ok(t.includes(llano(q.p.T('x.conred.igual'))));assert.ok(!/%/.test(t+e))}else{const x=/\d+[.,]\d+/.exec(q.titulo('#tman').replace(/<[^>]+>/g,''))[0];assert.ok(e.includes(x),`${x} / ${e}`);assert.ok(Math.abs(Math.abs(68/r-1)*100-+x.replace(',','.'))<.06)}
 for(const o of['mas','menos'])if(o!==k)assert.ok(!frase(q,'t.man.'+o).test(t),o)}});
const ED={bien:[3,10,17,24],lenta:[80,87,94,101],paso:Array.from({length:40},(_,i)=>5+20*i),frenada:[150,158,166]};
for(const k of Object.keys(ED))caso(`la red ${k}: el título y el bichito dicen lo mismo, y el ritmo es el de la fila`,async()=>{for(const l of IDIOMAS){const q=await con({idioma:l,edades:ED[k]}),s=k==='paso'?'lenta':k,t=llano(q.titulo('#redd'));assert.ok(t.includes(llano(q.p.T('t.red.'+s))),t);
 for(const o of['bien','lenta','frenada'])if(o!==s)assert.ok(!t.includes(llano(q.p.T('t.red.'+o))),o);if(k==='frenada')assert.ok(t.includes(llano(q.p.T('t.red.nada'))));if(k==='lenta')assert.ok(t.includes(llano(q.p.T('t.red.tarda'))));
 if(k==='bien'||k==='paso'){const f=[...q.html('#redf').matchAll(/<b[^>]*>([^<]*)<\/b>/g)].map(x=>llano(x[1]));const nn=x=>x.match(/\d+([.,]\d+)?/g).map(y=>+y.replace(',','.'));for(const i of k==='paso'?[1,2]:[1])assert.ok(nn(t).includes(nn(f[i])[0]),`${t} / ${f}`)}}});
caso('minería: cuántos mineros y qué potencia, los mismos de la fila y del bichito',async()=>{for(const l of IDIOMAS){const q=await con({idioma:l}),t=llano(q.titulo('#tmin')),e=llano(q.p.explica('pool').t);assert.match(t,/7/);assert.match(t,/9/);assert.match(t,/4[.,]21/);assert.match(e,/7/);assert.match(e,/9/);assert.match(q.html('#nodoc'),/4[.,]21/)}});

caso('un título con «<» sale escapado en sus dos tonos',async()=>{const q=await con();q.p.NOTICIA.mercado=()=>['<i>uno.','<i>dos.'];q.p.pinta();const h=q.titulo('#tmer');assert.ok(h.includes('&lt;i>uno.')||h.includes('&lt;i&gt;uno.'),h);assert.ok(h.includes('&lt;i>dos.')||h.includes('&lt;i&gt;dos.'),h);assert.ok(!h.includes('<i>'),h)});
caso('mientras carga, ningún título afirma nada',async()=>{for(const l of IDIOMAS){const q=await abre({idioma:l,red:'carga',min:'carga',seg:2});for(const s of TITULOS){const h=q.titulo(s);assert.ok(h.includes('class="hueso'),s+h);assert.ok(!h.includes('data-x'),s);nadaBueno(q,h,s);assert.ok(!/\d/.test(cuerpo(h)),h);assert.equal(llano(h.replace(/<span class="sr">.*?<\/span>/g,'')),'',s)}}});
caso('la historia del mercado falla: lo dice, y no que esté quieto',async()=>{for(const l of IDIOMAS){const q=await con({idioma:l,historia:'no',seg:60}),t=llano(q.titulo('#tmer'));assert.ok(t.includes(llano(q.p.T('x.semana.falla'))),t);nadaBueno(q,t)}});
caso('nada se pudo leer: cada título lo dice',async()=>{for(const l of IDIOMAS){const q=await abre({idioma:l,red:'cae',min:'no',seg:60});assert.ok(llano(q.titulo('#redd')).includes(llano(q.p.T('x.sinred'))));assert.ok(llano(q.titulo('#tmin')).includes(llano(q.p.T('x.nodo.no'))));for(const s of TITULOS)nadaBueno(q,q.titulo(s),s)}});
const VIEJO={'#tmer':'t.mer.viejo','#tman':'t.man.viejo','#redd':'t.red.viejo'};
for(const[n,f]of[['las lecturas quedaron viejas',D=>{D.dex.est=D.red.est='viejo'}],['el aparato quedó sin conexión',D=>{D.conex=false}]])caso(`${n}: el título dice eso, nunca «bien» ni «tranquilo»`,async()=>{for(const l of IDIOMAS){const q=await con({idioma:l});f(q.p.D);q.p.pinta();
 for(const s of Object.keys(VIEJO)){const t=llano(q.titulo(s));assert.ok(t.includes(llano(q.p.T(VIEJO[s])))&&t.includes(llano(q.p.T('t.abajo'))),s+t);nadaBueno(q,t,s);assert.ok(!/\d/.test(cuerpo(q.titulo(s))),t)}q.p.texto();nadaBueno(q,llano(q.html('#texto')),'el texto')}});
caso('sin conexión, minería tampoco habla de ahora',async()=>{for(const l of IDIOMAS){const q=await con({idioma:l});q.p.D.conex=false;q.p.pinta();const t=llano(q.titulo('#tmin'));assert.ok(t.includes(llano(q.p.T('t.min.viejo'))),t);assert.ok(!/\d/.test(t),t)}});
caso('los dos precios sin el de la red: no compara',async()=>{const q=await con({},0),t=llano(q.titulo('#tman'));assert.ok(t.includes(llano(q.p.T('t.man.no')))&&!/\d/.test(cuerpo(q.titulo('#tman'))),t)});

caso('la página en texto dice las mismas frases',async()=>{for(const l of IDIOMAS){const q=await con({idioma:l});q.p.texto();const x=llano(q.html('#texto'));for(const s of TITULOS){const p=partes(q.titulo(s));assert.ok(x.includes(llano(p.a+p.b)),s+' '+p.a)}assert.ok(!/\bt\.(mer|man|red|min)\b/.test(x))}});
caso('los textos planos y la página sin programa abren cada bloque con su frase, y no se contradicen con el límite',async()=>{const m=JSON.parse(lee('_panel/muestra.json')),k=m.n24<8?'quieto':m.n24>63?'movido':'tranquilo';
 for(const l of IDIOMAS){const q=await abre({idioma:l,red:'carga',seg:0}),x=llano(lee(l==='es'?'pagina.txt':`pagina.${l}.txt`));for(const c of['t.mer.'+k,'t.red.'+m.red.salud,'t.man.nota'])assert.ok(x.includes(llano(q.p.T(c))),l+' '+c);for(const c of['quieto','tranquilo','movido'])if(c!==k)assert.ok(!x.includes(llano(q.p.T('t.mer.'+c))),c)}
 const h=lee('index.html');assert.ok((h.match(/<h2 class="dice">/g)||[]).length>=3)});
caso('las frases de los títulos están en los seis idiomas y ninguna repetida',async()=>{const K=[...new Set([...lee('_panel/pagina/textos.js').matchAll(/'(t\.[\w.]+)':/g)].map(m=>m[1]))].filter(k=>k!=='t.hubo1');assert.ok(K.length>=25);const v={};for(const l of IDIOMAS){const q=await abre({idioma:l,red:'carga',seg:0});for(const k of K)(v[k]??=new Set).add(q.p.T(k))}for(const k of K){assert.equal(v[k].size,6,k);assert.ok(!v[k].has(k),k)}});
caso('en chino, «7天» va sin espacio',async()=>{const q=await con({idioma:'zh'});q.p.E.R=7;q.p.fresca();q.p.pinta();assert.match(q.p.explica('precio').t,/7天前/);assert.ok(!/7[\s\u00a0]天前/.test(lee('_panel/pagina/textos.js')))});
caso('con el precio marcado, su fondo no llega a la pastilla del cambio',async()=>{const css=lee('_panel/pagina/panel.css'),m=/#precio\{margin-bottom:(\d+)px\}/.exec(css);assert.ok(m&&+m[1]>=22,'falta el aire')});
caso('cargando, cada tono va en su renglón y no se sale de la columna',async()=>{assert.match(lee('_panel/pagina/panel.css'),/\.dice \.hueso\{display:block/)});

let mal=0;for(const[n,f]of casos)try{await f();console.log('bien  '+n)}catch(e){mal++;console.log('MAL   '+n+'\n      '+String(e.message).split('\n')[0].slice(0,300))}
console.log(`${casos.length-mal} de ${casos.length} casos bien`);process.exitCode=mal?1:0;
