// panel.js — el Panel: deriva todo de D (las lecturas) y escribe sólo lo que cambió. Un solo sentido: lectura → cuenta → página → bichito.
const E={R:7,dir:'qi',cant:'100',seg:1,tseg:0,mia:typeof MEM.pagina.nodo==='string'?MEM.pagina.nodo:'',ve:'kata',min:null,aviso:null,dirNodo:'',pide:''},NORMAL=()=>D.red.normal,HORA=36e5,DIA=864e5; // mia: la dirección de tu nodo, tal como la escribiste · pide: la que se está probando
if(E.mia)E.ve='mio';
// ——— Cuentas: las hace lecturas.js, las mismas de siempre. Acá sólo pasan de % a partes de uno y de segundos a milisegundos
let _cu=null,_ct=0,_cr=0;const ctas=()=>{const t=performance.now();if(!_cu||t-_ct>120||_cr!==E.R){_cu=L.cuentas(E.R);_ct=t;_cr=E.R}return _cu},fresca=()=>{_cu=null},parte=v=>v==null?null:v/100,ms=v=>v==null?null:v*1e3;
const vivo=k=>D.conex&&(k==='nodo'?nodoVe():D[k])?.est==='ok',hay=k=>/ok|viejo/.test((k==='nodo'?nodoVe():D[k])?.est||''),nodoVe=()=>D.nodo[E.ve];
const P=()=>D.dex.r1/D.dex.r0;
const valEn=t=>{const h=D.dex.hist;let v=h[0][1];for(const[a,p]of h){if(a>t)break;v=p}return v};
// un número que todavía no llegó se ve como un hueso; al lector de pantalla se le dice qué pasa
const leo=n=>hueso(n)+`<span class="sr">${esc(T('x.leyendo'))}</span>`;
const hastaQi=v=>v==null?v:Math.floor(v); // «hasta 212 Qi»: para abajo, así sigue siendo cierto
const mercado=()=>{const c=ctas(),m={p:P(),hondo:c['v.hondo'],usd:c['dex.usd']};if(!D.dex.hist||c['dex.ini']==null)return{...m,sin:1};return{...m,d1:parte(c['dex.d24']),ini:c['dex.ini'],d:c['dex.horas']*1e3>=E.R*DIA-1e3?parte(c['dex.d7']):null/* la historia no llega a todo el período: su cambio falta */,max:c['dex.max'],min:c['dex.min'],ult:D.dex.ult,n24:c['dex.n24'],vol:c['dex.vol24'],pulso:c['dex.pulso']}};
const cuenta=(x,dir=E.dir)=>{const c=L.cambiar(dir,x);return{x,dir,est:c.est,q:c.con,base:c.base,costo:parte(c.costo),usd:c.usd}};
const ENRED=()=>AHORA()-(D.red.desvio||0),hace=r=>vivo('red')?r.es:Math.max(0,ENRED()-r.ult); // la hora de los bloques es la de la red, no la de este aparato · sin conexión, el último bloque es el último que se leyó: su edad sigue corriendo
const red=()=>{const c=ctas(),t=vivo('red')?ENRED():D.red.leido-(D.red.desvio||0),u=D.red.bl.at(-1),es=Math.max(0,t-u),K=L.NORMAL,media=ms(c['zona.media']),s=c['red.salud'];return{ult:u,es,media,salud:/bien|lenta|frenada/.test(s)?s:es>K.frenada*NORMAL()?'frenada':es>K.lenta*NORMAL()||media!=null&&media>K.lento30*NORMAL()?'lenta':'bien',paso:es<=K.lenta*NORMAL()}};
const conRed=()=>D.red.qiQuai>0?P()/D.red.qiQuai-1:null,partes=q=>q.ok!=null&&q.stale!=null&&q.inv!=null?q.ok+q.stale+q.inv:0,pot=(h,u)=>h==null?null:auto(h)+N+u;
const lee=s=>{ // «1.000», «1,5», «1 000», «1,000.50»: el separador del idioma manda
 s=s.replace(/[\s\u00a0\u202f']/g,'');if(!/^\d*([.,]\d*)*$/.test(s)||!/\d/.test(s))return NaN;const g=nf({}).formatToParts(12345).find(p=>p.type==='group')?.value||',',c=s.lastIndexOf(','),d=s.lastIndexOf('.');
 if(c>=0&&d>=0){const f=c>d?',':'.';s=s.split(f==='.'?',':'.').join('').replace(f,'.')}else{const f=c>=0?',':d>=0?'.':'';if(f){const q=s.split(f);s=q.length>2||f===g&&/^\d{3}$/.test(q[1])&&q[0]!=='0'&&q[0]?q.join(''):q.join('.')}}return parseFloat(s)};
// Un minero es una dirección. Se lo busca entero o por el principio, si hay uno solo que empiece así (igual que hoy)
const corta=a=>a.length>13?a.slice(0,6)+'…'+a.slice(-4):a,cobra=a=>/^0x[0-9a-f]{40}$/i.test(a)?parseInt(a.slice(4,6),16)>127?'Qi':'Quai':'',elMinero=()=>{const q=E.min&&E.min.q,l=q&&hay('nodo')?nodoVe().gente:[],ps=l.filter(g=>g.d.startsWith(q));return l.find(g=>g.d===q)||(ps.length===1?ps[0]:null)},monto=(g,v)=>cobra(g.d)==='Qi'?qi(v):quai(v);
// ——— Lo que dice cada dato cuando se lo toca: la frase, de dónde sale y una ayuda
const V=()=>{const o={'qi.uno':'1'+N+'Qi'},t=AHORA();if(hay('dex')){const m=mercado(),c=cuenta(E.x||100,E.x?E.dir:'qi'),u=c.dir==='qi'?[qi,quai]:[quai,qi];Object.assign(o,{'dex.precio':quai(m.p),'dex.usd':usdN(m.usd)/* la frase ya dice «en dólares» */,'dex.d24':pct(E.R===1?m.d:m.d1),'dex.dper':pct(m.d),'dex.horas':durL(E.R*DIA),'dex.ini':quai(m.ini),'dex.min':quai(m.min),'dex.max':quai(m.max),'dex.n24':n(m.n24),'dex.vol24':qi(m.vol,0),'v1.qi':qi(1),'v1.costo':pct(cuenta(1,'qi').costo,2),'v1000.qi':qi(1000),'v1000.costo':pct(cuenta(1000,'qi').costo,2),'calc.de':u[0](c.x),'calc.con':u[1](c.q),'calc.base':u[1](c.base),'calc.costo':pct(c.costo,2),'red.qi':quai(D.red.qiQuai),'red.dif':pct(conRed())});
  if(D.visita)Object.assign(o,{'dex.delta':pct(m.p/D.visita.p-1),'visita.hace':durL(t-D.visita.t),'dex.antes':quai(D.visita.p)})}
 if(hay('red')){const r=red();Object.assign(o,{'zona.edad':durL(r.es),'zona.media':durL(r.media,1),'red.normal':durL(NORMAL(),1),'red.hace':durL(AHORA()-D.red.leido),'red.era':T('c.'+r.salud)})}
 const q=nodoVe();if(q&&hay('nodo')){const s=partes(q);Object.assign(o,{'pool.on':n(q.on),'pool.total':n(q.total),'pool.hash':pot(...q.hash)??'—','pool.blocks':n(q.bloques),'pool.uptime':q.desde==null?'—':durL(t-q.desde)});if(s)Object.assign(o,{'pool.val.p':pct(q.ok/s),'pool.stale.p':pct(q.stale/s),'pool.inv.p':pct(q.inv/s)});const g=elMinero();if(g)Object.assign(o,{'min.on':n(g.on),'min.total':n(g.total),'min.ok':pct(g.ok/(g.ok+g.stale+g.inv)),'gan.bloq':g.gan?monto(g,g.gan[0]):''})}return o};
const lei=t=>esc(T('n.leido',{x:dur(AHORA()-t)}).replace(/ /g,N)),de=(s,l)=>`<i class="k${D.conex&&(!l||l.est==='ok')?'':' hueco'}"></i>${esc(T('s.'+s))}${l?` · <span data-l="${l.leido}">${lei(l.leido)}</span>`:''}`;
const signo=(v,a,b,c,thr=.001)=>Math.abs(v)<thr?c:v>0?a:b;
const sinPer=()=>D.dex.h==='no'?'x.semana.falla':D.dex.h==='lee'?'x.semana.lee':'x.falta.'+E.R; // por qué falta el cambio del período elegido
const EXP={
 precio:()=>{const d=mercado().d;return{k:'f.precio.'+(d==null?'solo':signo(d,'dmas','dmenos','digual')+(E.R===1?'':'.7')),q:'q.precio',s:de('mercado',D.dex)}},dia:()=>mercado().d==null?{...EXP.precio(),k:sinPer()}:EXP.precio(),usd:()=>({k:'f.usd',q:'q.precio',s:de('usd',D.usd)}),
 semana:()=>{const m=mercado();return{k:m.d==null?sinPer():'f.semana'+(m.p>=m.max?'.alto':m.p<=m.min?'.bajo':''),q:'q.movio',s:de('mercado',D.dex)}},movida:()=>({k:mercado().n24!=null?pl('f.movida',mercado().n24):D.dex.h==='no'?'x.semana.falla':'x.semana.lee',q:'q.mercado',s:de('mercado',D.dex)}),
 costo:()=>({k:'f.costo',q:'q.montos',s:de('cuenta')}),calc:()=>({k:'f.calc',q:'q.calc',s:de('cuenta')}),fondo:()=>({k:'q.fondo',s:de('mercado',D.dex)}),
 directo:()=>({k:'f.directo.'+signo(conRed(),'mas','menos','igual',.005),q:'q.directo',s:de('red',D.red)}),red:()=>{const r=red();return{k:vivo('red')?'f.fresh.'+(r.salud==='lenta'&&r.paso?'paso':r.salud):'f.antes',q:'q.red',s:de('red',D.red)}},
 pool:()=>{const q=nodoVe();return{k:vacia(q)==='nolei'?'x.min.noleo':q.est==='viejo'?'x.nodo.cayo':q.on==null||q.total==null?'f.pool.hash':(E.ve==='mio'?'f.nodo.':'f.pool.')+(!q.on?'cero':q.on===q.total?'todos':'parte'),q:'q.pool',s:de(E.ve==='mio'?'mio':'nodo',q)}},hash:()=>({...EXP.pool(),k:'f.pool.hash'}),blocks:()=>({...EXP.pool(),k:pl('f.pool.blocks',nodoVe().bloques)}),shares:()=>({...EXP.pool(),k:'f.pool.shares'}),
 min:()=>{const g=elMinero();return{...EXP.pool(),k:'f.min.'+(!g.on?'cero':g.on===g.total?'todos':'parte')}},minok:()=>({...EXP.pool(),k:'f.min.shares'}),gan:()=>({...EXP.pool(),k:'f.min.gano',s:de('red',D.red)})};
const FALTA={precio:'dex',dia:'dex',usd:'dex',semana:'dex',movida:'dex',costo:'dex',calc:'dex',fondo:'dex',directo:'dex',red:'red',pool:'nodo',hash:'nodo',blocks:'nodo',shares:'nodo',min:'nodo',minok:'nodo',gan:'nodo'};
const explica=k=>{const f=FALTA[k];if(!hay(f)){const e=(f==='nodo'?nodoVe():D[f])?.est;return{t:e==='no'?T(f==='dex'?'x.sinmercado':f==='red'?'x.sinred':E.ve==='mio'?'x.nodo.red':'x.nodo.no'):T('h.lee')}}if(k==='directo'&&!(hay('red')&&D.red.qiQuai>0))return{t:T(D.red.est==='lee'?'h.lee':'x.sinred')};const x=EXP[k]();return{t:T(x.k,V()),det:x.s,q:x.q&&T(x.q)}};
// ——— La parte de arriba: cuánto vale 1 Qi
const sello=l=>`<span class="sello">${esc(T('n.leido',{x:dur(AHORA()-l.leido)}))}</span>`,muda=(e,l)=>$(e).classList.toggle('apagado',!!l&&(l.est==='viejo'||!D.conex&&l.est==='ok'));
const tri=v=>`<span class="tri" aria-hidden="true">${v>0?'▲':'▼'}</span>`,cambio=d=>Math.abs(d)<.001?T('x.igual'):`${tri(d)}<span class="sr">${T(d>0?'x.subio':'x.bajo')}</span>${pct(d)}`;
function hero(){const e=D.dex.est,no=e==='no';$('#haymercado').hidden=no;$('#sinmercado').hidden=!no;$('#edad').hidden=no;$('#montos').hidden=no;$('.par').hidden=no;muda('#hero',D.dex);muda('#cambiar',D.dex);$('.par').classList.toggle('apagado',$('#hero').classList.contains('apagado'));if(no)return;
 if(e==='lee'){$('#dia').hidden=$('#rango').hidden=$('#usd').hidden=false;pon('#edad',hueso(8));pon('#precio',leo(6));pon('#usd',leo(11));pon('#dia',leo(15));$('#dia').className='hoy quieta';return}
 const m=mercado(),s=n(m.p,2),d=m.d==null||Math.abs(m.d)<.001?0:m.d;$('#rango').hidden=$('#dia').hidden=false;pon('#edad',vivo('dex')&&!m.sin&&m.ult?`<span class="edad">${esc(T('n.edad',{x:dur(AHORA()-m.ult)}))}</span>`:vivo('dex')?`<span class="edad">${esc(T('n.leido',{x:dur(AHORA()-D.dex.leido)}))}</span>`:sello(D.dex));
 $('#precio').classList.toggle('larga',s.length>7);pon('#precio',`${s.slice(0,-3)}<small>${s.slice(-3)}</small><i>Quai</i>`);$('#usd').hidden=D.usd.est==='no';pon('#usd',m.usd!=null?`≈ ${usd(m.usd)}`:D.usd.est==='no'?'':leo(11));
 const c=$('#dia'),en=c.classList.contains('en');c.className='hoy'+(d>0?'':d<0?' baja':' quieta')+(en?' en':'');pon('#dia',m.sin&&D.dex.h==='lee'?leo(15):m.d==null?`<span>${esc(T('x.falta.'+E.R))}</span>`:cambio(m.d)+`<span>${esc(E.R===1?T('x.undia'):T('x.en',{x:T('n.semana')}))}</span>`)}
// ——— La curva. Escalones de verdad: el precio sólo cambia cuando alguien cambia Qi.
// La dibuja la pieza del estándar, la misma del Portal; acá sólo se le dan los datos. Mientras el precio cambia, el último escalón va de a poco del valor viejo al nuevo
const G=$('#graf');G.dataset.x='semana';
const Curva=Marca.curva(G,{dias:E.R,texto:quai,corto:v=>n(v,2),titulo:d=>T('x.dibujo',{x:durL(d*DIA)}),tabla:$('#tabla'),hasta:AHORA,
 alto:()=>ESC()?Math.max(210,G.clientHeight):/* en ancho la hoja de estilo le da el alto: la curva llega hasta donde termina la columna de al lado */Math.max(172,Math.min(222,innerHeight-496)),
 datos:()=>{if(D.dex.est==='lee'||D.dex.est==='no')return null;const m=mercado();if(m.d==null)return null;
  // La historia trae el precio con seis decimales y el fondo lo da entero. Si es el mismo (la medida de lecturas.js, ponerAlDia), «ahora» sigue en el último escalón: con esa diferencia, un tramo sin cambio terminaba con la punta de color
  const u=D.dex.hist.at(-1)[1],p=Math.abs(u/m.p-1)<1e-6?u:m.p;if(E.seg>=1)return{ini:m.ini,pasos:D.dex.hist,ahora:p};const x=E.de+(p-E.de)*E.seg;return{ini:m.ini,pasos:D.dex.hist.map(([t,v])=>[t,t>=E.tseg&&v===p?x:v]),ahora:x}}});
function grafico(){if(D.dex.est==='no')return;Curva.dias=E.R;Curva.dibuja()}
// ——— Cambiar: el resultado aparece mientras se escribe
const MONTOS=[1,10,100,1000,1e4];
// con cuántos decimales se escribe lo que se recibe
const decs=c=>c.dir==='qi'?2:c.q<1?6:c.q<100?4:2;
function calcula(){const e=D.dex.est,i=$('#cant'),de=E.dir==='qi',f=de?quai:qi,x=lee(E.cant),c=e==='lee'||e==='no'?null:cuenta(x),ok=c&&c.est==='ok',mal=c&&!ok&&!!E.cant.trim();/* vacío no es un error: todavía no escribiste */E.x=ok?x:null;
 $('#cantu').textContent=de?'Qi':'Quai';if(document.activeElement!==i&&i.value!==E.cant)i.value=E.cant;$('#dar').setAttribute('aria-label',T('x.vuelta',{x:T(de?'x.dir.quai':'x.dir.qi')}));$('#dar').classList.toggle('vuelta',!de);
 pon('#cante',mal?`<p class="err" id="cant-e">${esc(T(c.est==='mal'?'x.calc.mal':'x.calc.tope'))}</p>`:'');if(mal){i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby','cant-e')}else{i.removeAttribute('aria-invalid');i.removeAttribute('aria-describedby')}
 // los decimales van más chicos, salvo que el número sea todo decimales
 const d=ok?decs(c):0,s=ok?n(c.q,d):'',num=!ok?e==='lee'?hueso(6):'—':c.q<1?s:s.slice(0,-d-1)+`<small>${s.slice(-d-1)}</small>`,filas=['base','costo','usd'].map(k=>[k,!ok?e==='lee'?hueso(7):'—':k==='base'?f(c.base,d):k==='costo'?pct(c.costo,2)+' · '+f(c.base-c.q,d):c.usd!=null&&'≈ '+usd(c.usd)]).filter(q=>q[1]);
 pon('#sale',`<div class="sub">${esc(T('m.recibis'))}</div><div class="g${s.length>9?' larga':''}"${ok?tocable('calc'):''}><span>${num}</span> <b>${de?'Quai':'Qi'}</b></div>`);
 pon('#recibo',e==='no'?`<p>${esc(T('x.calc.red'))}</p>`:filas.map(([k,v])=>fila(esc(M(T('e.calc.'+k))),v)).join(''));
 // Cinco montos, cinco columnas desde cero: el alto es el costo. Tocar una carga ese monto; lo que se recibe lo dice también su nombre
 const tb=e==='ok'||e==='viejo'?MONTOS.map(v=>cuenta(v,'qi')):null,mx=tb&&Math.max(...tb.map(c=>c.costo));
 pon('#montos',`<h3>${esc(T('x.montos'))}</h3><div class="cols" role="group" aria-label="${esc(T('x.montos'))}">${MONTOS.map((v,k)=>{const q=tb&&tb[k],p=q&&pct(q.costo,2);return`<button type="button" data-m="${v}" aria-pressed="${!!tb&&de&&E.x===v}" aria-label="${esc(qi(v)+(q?`: ${T('m.recibis')} ${quai(q.q)}, ${T('e.v.costo')} ${p}`:''))}"><span class="pz"><em>${q?p:hueso(4)}</em><i style="height:${q?(q.costo/mx*100).toFixed(1):0}%"></i></span><b>${k?n(v):qi(v)}</b></button>`}).join('')}</div>`)}
// ——— El mercado hoy y las dos maneras
// ——— Los títulos: cada bloque abre con su noticia, en dos tonos (h2.dice del estándar). Salen de los mismos datos y límites que las filas de abajo y el
// bichito, y los usan la página y la página en texto. [noticia, resto] · 'lee': todavía no hay nada que decir · null: un formulario, va sólo el nombre
const dosFrases=k=>{const[,a,b='']=/^(.+?(?:\.(?=\s)|。|\.$))\s*(.*)$/s.exec(T(k))||[,T(k)];return[a,b]},reposa=l=>!D.conex||l.est==='viejo',abajo=k=>[T(k),T('t.abajo')];
// Cómo está la red, dicho una sola vez: de acá salen el título de la sección, el color de la tira, y la palabra y el color del punto de la barra
const ESTADOS=['bien','lenta','frenada','viejo','no','lee'],estadoRed=()=>{const l=D.red;return/lee|no/.test(l.est)?l.est:reposa(l)?'viejo':red().salud};
const NOTICIA={
 mercado:()=>{if(D.dex.est==='lee')return'lee';if(D.dex.est==='no')return dosFrases('x.sinmercado');if(reposa(D.dex))return abajo('t.mer.viejo');const m=mercado();if(m.sin||m.n24==null)return D.dex.h==='no'?dosFrases('x.semana.falla'):D.dex.h==='lee'?'lee':[T('_caja.mercado'),''];return[T('t.mer.'+m.pulso),T(pl('t.hubo',m.n24),{n:n(m.n24)})]},
 maneras:()=>{if(D.dex.est==='lee'||D.red.est==='lee')return'lee';if(!hay('dex')||!hay('red')||!(D.red.qiQuai>0))return[T('t.man.no'),T('t.man.falta')];if(reposa(D.dex)||reposa(D.red))return abajo('t.man.viejo');const p=conRed(),q=signo(p,'mas','menos','igual',.005);return[q==='igual'?T('x.conred.igual'):T('t.man.'+q,{x:pct(p)}),T(q==='menos'?'t.man.pero':'t.man.y')]},
 red:()=>{const s=estadoRed();if(s==='lee')return s;if(s==='no')return dosFrases('x.sinred');if(s==='viejo')return abajo('t.red.viejo');const l=red(),v=V();return[T('t.red.'+l.salud),l.salud==='frenada'?T('t.red.nada'):l.salud==='lenta'?l.paso?T('t.red.paso',v):T('t.red.tarda'):l.media==null?'':T('t.red.cada',v)]},
 mineria:()=>{const q=nodoVe(),mio=E.ve==='mio';if(mio&&(!q||E.cambia||E.pide))return null;if(q.est==='lee')return'lee';if(q.est==='no')return dosFrases(mio?'x.nodo.red':'x.nodo.no');const c=vacia(q);if(c==='nadie')return[T('n.sinmin'),T('x.min.espera')];if(c)return dosFrases('x.min.noleo');if(q.est==='viejo')return dosFrases('x.nodo.cayo');if(!D.conex)return abajo('t.min.viejo');const v=V();return[T((mio?'f.nodo.':'f.pool.')+(q.on===q.total?'todos':'parte'),v),q.hash[0]>0?T('t.min.pot',v):'']}};
const LEYENDO={red:'x.red.busca',mineria:'x.pool.busca'};

// El nombre del bloque sigue para quien navega con lector de pantalla. Lo que se toca va adentro, para que el título siga siendo un título
function titular(s,k,nombre,x){const t=NOTICIA[k](),no=T(nombre),e=$(s);e.classList.toggle('dice',!!t);if(!t){pon(e,esc(no));return}const sr=`<span class="sr">${esc(no)}${/[?？]$/.test(no)?'':/ja|zh/.test(X.l)?'：':':'} </span>`;pon(e,sr+(t==='lee'?hueso(14)+`<span class="sr">${esc(T(LEYENDO[k]||'x.leyendo'))}</span> `+hueso(22):`<b${tocable(x)}>${esc(t[0])}${t[1]?(/ja|zh/.test(X.l)?'':' ')+`<span>${esc(t[1])}</span>`:''}</b>`))}
function hoyMercado(){const e=D.dex.est;if(e==='no')return;const m=e==='lee'?null:mercado(),f=(l,v,x)=>fila(esc(M(T(l))),m?v():hueso(8),m&&x),nh=m&&(m.sin||m.n24==null),h=(l,v)=>nh?fila(esc(M(T(l))),D.dex.h==='lee'?hueso(8):esc(T('c.no'))):f(l,v,'movida');
 muda('#mhoy',D.dex);muda('#directo',D.dex.est==='viejo'?D.dex:D.red);titular('#tmer','mercado','_caja.mercado','movida');titular('#tman','maneras','n.maneras','directo');
 pon('#mhoyc','<div class="lista"><div class="tres">'+h('e.dex.n24',()=>n(m.n24))+h('e.dex.vol24',()=>qi(m.vol,0))+f('x.hondo',()=>qi(hastaQi(m.hondo),0),'costo')+`</div><details class="mas2"><summary>${esc(M(T('x.mas.ver')))}</summary><div class="dentro">`+f('e.dex.fondo.qi',()=>n(D.dex.r0)+N+'WQI','fondo')+f('e.dex.fondo.quai',()=>quai(D.dex.r1,0),'fondo')+'</div></details></div>');
 const ok=m&&hay('red')&&D.red.qiQuai>0,p=ok&&conRed(),mx=ok&&Math.max(m.p,D.red.qiQuai),b=(c,l,v,x)=>`<div class="${c}${ok?'':' sin'}"><div class="r1"${ok?tocable(x):''}><span>${esc(M(T(l)))}</span><b>${ok?quai(v):hueso(11)}</b></div><i style="width:${ok?(v/mx*100).toFixed(1):40}%"></i></div>`;
 pon('#directoc',`<div class="barras">${b('red','_caja.red',D.red.qiQuai,'directo')}${b('mer','_caja.mercado',ok&&m.p,'precio')}</div><div class="lee">`+`<p>${esc(T('t.man.nota'))}</p></div>`)}
// ——— La red: cada nudo es un bloque, en su hora; lo que separa dos nudos es el tiempo que pasó. El borde derecho es «ahora».
const tira=$('#tira');let corre=null;
function laRed(){const e=D.red.est,l=e==='ok'||e==='viejo'?red():null;muda('#red',D.red);pon('#sred',l&&!vivo('red')?sello(D.red):'');
 titular('#redd','red','_caja.red','red');
 pon('#redf',fila(esc(M(T(l&&!vivo('red')?'n.visto':'x.red.edad'))),l?dur(hace(l)):hueso(3),l&&'red')+(l&&l.media==null?'':fila(esc(M(T('x.red.media'))),l?dur(l.media,1):hueso(5),l&&'red'))+fila(esc(M(T('x.red.normal'))),l?dur(NORMAL(),1):hueso(5)));dibujaTira()}
// Dos bloques que salieron casi juntos no entran como dos nudos separados. No se corre ni se saca ninguno: van en un solo nudo largo,
// de la hora del primero a la del último, con la cantidad escrita encima. «sep» es el tiempo que ocupa en el dibujo un nudo con su borde.
const juntos=(bl,sep)=>{const g=[];for(const q of bl){const u=g.at(-1);if(u&&q-u.at(-1)<sep)u.push(q);else g.push([q])}return g};
const NUDO=6,FILO=1; // el radio de un nudo y lo que su borde le agrega afuera: de acá sale la distancia mínima
function dibujaTira(){const W=tira.clientWidth;if(!W)return;const e=D.red.est,ok=e==='ok'||e==='viejo',va=vivo('red'),H=42,y=26,R=NUDO+FILO,xr=W-R,pxs=(ESC()?5.5:Math.max(3.6,W/70))/1000,aca=ENRED(),t=va?aca:ok?D.red.leido-(D.red.desvio||0):0,f=v=>v.toFixed(1);let s,izq='';
 if(!ok){s=`<path class="h e" d="M2 ${y}H${W-2}"/>`;if(e==='no')izq=M(T('c.no'))}else{const b=D.red.bl,u=b.at(-1),r=Math.max(t,u),x=q=>xr-(r-q)*pxs,xu=Math.max(0,x(u));izq=T('n.hastaaca',{x:dur(xr/pxs+aca-r)});
  // antes del primer bloque leído no va hilo: no se sabe qué hubo ahí
  s=`<path class="h" d="M${f(Math.max(0,x(b[0])))} ${y}H${f(xu)}"/>`+(t>u?`<path class="h e" d="M${f(xu)} ${y}H${W}"/>`:'')+juntos(b,2*R/pxs).filter(g=>x(g.at(-1))>-R).map(g=>{
   // el que acaba de salir crece en su lugar; si queda junto a otro, el nudo se estira hasta su hora
   const ya=corre?g.filter(q=>q<=corre.antes).length:g.length,k=corre?corre.k:1,x0=x(g[0]),x1=x(g.at(-1)),xa=ya?x(g[ya-1]):x1,h=ya?NUDO:3+3*k;
   return`<rect x="${f(x0-h)}" y="${f(y-h)}" width="${f(xa+(x1-xa)*k-x0+2*h)}" height="${f(2*h)}" rx="${f(h)}"/>`+(g.length>1?`<text x="${f((x0+x1)/2)}" y="${y-R-5}">×${g.length}</text>`:'')}).join('')}
 let v=$('svg',tira);if(!v){tira.innerHTML='<svg></svg><div class="pt"><span></span><span></span></div>';v=$('svg',tira)}tira.classList.toggle('vacia',!ok);{const s=estadoRed();for(const k of ESTADOS)tira.classList.toggle(k,k===s)}
 if(tira._s!==s+W){tira._s=s+W;v.setAttribute('width',W);v.setAttribute('height',H);v.setAttribute('viewBox',`0 0 ${W} ${H}`);v.innerHTML=s}const[a,c]=$$('.pt span',tira),c1=!ok?'':va?T('x.ahora'):T('n.hastaaca',{x:dur(aca-t)});if(a.textContent!==izq)a.textContent=izq;if(c.textContent!==c1)c.textContent=c1;
 const l=ok?T(va?'f.fresh.'+red().salud:'f.antes',V()):T(e==='no'?'x.sinred':'x.red.busca'),de=X.l+e+va;if(Math.abs((tira._t||0)-t)>5e3||tira._l!==de){tira._t=t;tira._l=de;tira.setAttribute('aria-label',l)}}
// ——— Minería: el nodo de Kataribe o el tuyo. Un nudo por minero.
const hashT=s=>{if(!s)return'—';const[v,u]=s.split(' ');return auto(parseFloat(v.replace(',','.')))+N+u};
// En pantalla ancha lo que se abre va a la derecha, debajo de «Buscar un minero»; en el teléfono sigue en la misma columna
const otros=q=>`<div class="fl"><button type="button" class="pill" data-h="cambia">${esc(T('n.otro'))}</button><button type="button" class="pill" data-h="kata">${esc(M(T('x.nodo.volver')))}</button></div>`;
// «No hay nadie» se dice sólo si el nodo lo acaba de decir. Si dejó de contestar, o no dijo cuántos hay, es «no pude leer». '' = hay mineros para mostrar
const vacia=q=>q.on==null||q.total==null?'nolei':q.on>0?'':vivo('nodo')?'nadie':'nolei';
const tres=h=>h&&`<div class="tres">${h}</div>`;
// Con un nodo propio, Minería va primero. Se muda el bloque de verdad, no sólo su dibujo: el teclado y el lector siguen el orden que se ve
function primero(va){if(va===!!E.prim)return;E.prim=va;const s=$('#mineria'),f=document.activeElement,mio=s.contains(f);$('main').classList.toggle('primero-nodo',va);$(va?'#banda':'#red').after(s);if(mio)f.focus({preventScroll:true})}
function mineria(){titular('#tmin','mineria','n.min',hay('nodo')?'pool':'');$$('#cual button').forEach(b=>{b.textContent=T(b.dataset.n==='mio'?'n.mio':'n.kata');b.setAttribute('aria-pressed',b.dataset.n===E.ve)});const q=nodoVe(),mio=E.ve==='mio',e=q&&q.est,form=mio&&(!q||E.cambia||E.pide);$('#nodoc').classList.toggle('apagado',!!q&&!form&&(e==='viejo'||!D.conex));primero(!!E.mia);$('.casa[data-casa=mineria]').hidden=!E.mia;$('#fmin').hidden=!q||form||e==='no'||e!=='lee'&&!q.gente.length;
 if(form){pon('#nodoc',`<form class="fnodo" id="fnodo" novalidate><div class="campo"><label for="ndir"><span class="sr">${esc(T('x.nodo.campo'))}</span></label><input id="ndir" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(T('x.nodo.ejemplo'))}" maxlength="120"${E.dirNodo?` value="${esc(E.dirNodo)}"`:''}></div><div class="fl"><button class="boton">${esc(M(T('x.nodo.ver')))}</button>${E.cambia?`<button type="button" class="pill" data-h="nocambia">${esc(T('b.cerrar'))}</button>`:''}</div><div aria-live="polite">${E.aviso?`<p class="err">${esc(T(E.aviso))}</p>`:''}</div><p class="nota">${esc(T('x.nodo.ayuda'))}</p></form>`);return}
 if(e==='no'){pon('#nodoc',mio?otros():'');return}if(e==='lee'){pon('#nodoc',`<div class="mins" aria-hidden="true">${'<i class="no"></i>'.repeat(16)}</div>`+`<div class="tres">${['e.pool.hash','e.pool.val','e.pool.blocks'].map(k=>fila(esc(M(T(k))),hueso(9))).join('')}</div>`+(mio?otros():''));return}
 const t=AHORA(),vac=vacia(q),s=partes(q),on=Math.max(0,Math.floor(Math.min(q.on??0,q.total??0))),tot=Math.max(0,Math.floor(q.total??0)),ac=(l,h)=>`<details class="mas2"><summary>${esc(M(T(l)))}</summary><div class="dentro">${h}</div></details>`,sh=[['val',q.ok],['stale',q.stale],['inv',q.inv]],R3=(a,b,c)=>`<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`,TB=(cab,l)=>`<table class="tab"><thead><tr>${cab.map(c=>`<th scope="col">${esc(T(c))}</th>`).join('')}</tr></thead><tbody>${l.join('')}</tbody></table>`,con=q.gente.filter(g=>g.on>0),algo=q.algo.filter(a=>a[1]>0),bls=q.ult.filter(b=>b[1]!=null),via={directo:'x.nodo.directo',proxy:'x.nodo.proxy'}[q.via]; // lo que no hay no se muestra: ni un acordeón vacío ni un porcentaje de nada
 const mas=(algo.length?ac('x.pool.algo',TB(['x.pool.tipo','x.pool.n','e.pool.hash'],algo.map(([a,c,h])=>R3(esc(a),n(c),hashT(h))))):'')
  +(con.length?ac('x.pool.mineros',TB(['x.min.col','e.pool.hash','x.min.ok'],con.slice(0,5).map(g=>R3(esc(corta(g.d)),pot(g.h,g.u)??'—',pct(g.ok/(g.ok+g.stale+g.inv)))))+(con.length>5?`<p class="nota">${esc(T('x.pool.mas',{n:n(con.length-5)}))}</p>`:'')):'')
  +(bls.length?ac('x.pool.bloques',bls.map(([h,z])=>fila(esc(M(T('x.pool.hace',{x:dur(z*6e4)}))),n(h))).join('')):'')
  +(s?ac('x.sh.rot',TB(['x.pool.tipo','x.sh.n','x.sh.p'],sh.map(([k,v])=>R3(esc(T('x.sh.'+k)),n(v),pct(v/s,2))))+`<p class="nota">${esc(T('x.pool.share'))}</p>`):'')
  +ac('x.nodo',fila(esc(M(T('x.nodo.nombre'))),mio?esc(q.nombre||q.dir.replace(/^https?:\/\//,'')):'Kataribe')+(via?fila(esc(M(T('x.nodo.via'))),esc(T(via))):'')+(q.desde==null?'':fila(esc(M(T('e.pool.uptime'))),dur(t-q.desde)))+(q.altura==null?'':fila(esc(M(T('e.pool.altura'))),n(q.altura))));
 pon('#nodoc',(vac?(vac==='nadie'||vivo('nodo')?'':sello(q))
  :(vivo('nodo')?'':sello(q)+`<p class="cuantos"${tocable('pool')}>${esc(T('n.demin',{a:n(q.on),b:n(q.total)}))}</p>`)+(tot>40?`<div class="mins barra" aria-hidden="true"><i style="width:${(on/tot*100).toFixed(1)}%"></i></div>`:`<div class="mins" aria-hidden="true">${'<i></i>'.repeat(on)}${'<i class="no"></i>'.repeat(tot-on)}</div>`))
  // sin mineros a la vista, un cero no es un dato: va sólo lo que el nodo contó de verdad
  +tres(((vac?q.hash[0]>0:q.hash[0]!=null)?fila(esc(M(T('e.pool.hash'))),pot(...q.hash),'hash'):'')+(s?fila(esc(M(T('e.pool.val'))),pct(q.ok/s),'shares'):'')+((vac?q.bloques>0:q.bloques!=null)?fila(esc(M(T('e.pool.blocks'))),n(q.bloques),q.desde==null?'':'blocks'):''))+mas+(mio?otros():''))}
function minero(){const m=E.min;if(!m){pon('#mres','');return}if(m.mal){pon('#mres',`<p class="err">${esc(T(m.mal))}</p>`);return}const g=elMinero();if(!g){pon('#mres',`<p class="ahora">${esc(T(nodoVe()?.est==='lee'?'x.pool.busca':'x.min.no'))}</p>`);return}const s=g.ok+g.stale+g.inv,c=cobra(g.d),r=(k,v,x)=>fila(esc(M(T(k))),v,x),est=c?L.minero().gan:'',gan=est==='ok'&&g.gan;
 pon('#mres',r('x.min.col',esc(corta(g.d)))+r('x.min.equipos',esc(T('n.de',{a:n(g.on),b:n(g.total)})),'min')+r('e.min.hash',pot(g.h,g.u)??'—')+(s?r('e.min.ok',pct(g.ok/s),'minok')+r('e.min.stale',pct(g.stale/s,2))+r('e.min.inv',pct(g.inv/s,2)):'')+(g.bl==null?'':r('e.min.bl',n(g.bl)))+(g.visto?r('e.min.ult',dur(Math.max(0,AHORA()-g.visto))):'')+(c?r('x.min.cobra',c):'')+(gan?r('e.gan.bloq',monto(g,gan[0]),'gan')+(gan[1]==null?'':r('e.gan.libre',monto(g,gan[1]))):'')+`<p class="nota">${esc(T(gan?'x.gan.nota':!c?'x.min.gano':est==='falla'?'x.gan.falla':'x.gan.lee'))}</p>`)}
// ——— La barra de abajo ya cuenta algo: con sólo abrir la página se leen los tres temas
function barra(){const m=D.dex.est,r=estadoRed(),q=D.nodo.mio||D.nodo.kata,h=l=>D.conex&&l.est==='ok'?'':`<i class="lat hueco"></i><span class="sr">${esc(T('x.viejo'))} </span>`;/* un número viejo lleva el nudo hueco también acá */pon('#v-mercado',m==='lee'?'…':m==='no'?esc(T('c.no')):h(D.dex)+n(P(),2));pon('#v-red',r==='lee'?'…':r==='no'?esc(T('c.no')):`<i class="lat ${r}${r==='viejo'?' hueco':''}"></i>${esc(T('c.'+r))}`);pon('#v-min',q.est==='lee'?'…':q.est==='no'||q.on==null||q.total==null?esc(T('c.no')):h(q)+(D.nodo.mio||q.on?q.total?esc(T('n.de',{a:n(q.on),b:n(q.total)})):'0':esc(T('c.nadie'))))/* el «0» sólo si se leyó en tu nodo; en el de Kataribe se dice con la misma palabra que la sección */}
function espia(){const y=innerHeight*.42,q=E.toco;let c=null;/* el que tocaste manda hasta que muevas la página; al final de todo, el último */if(q){if(performance.now()-q.t<700)q.y=scrollY;if(Math.abs(scrollY-q.y)<48)c=q.c;else E.toco=null}else if(scrollY>80&&document.documentElement.scrollHeight-innerHeight-scrollY<4)c=$$('.tema').reduce((a,b)=>b.getBoundingClientRect().bottom>a.getBoundingClientRect().bottom?b:a).id;if(!c)for(const s of $$('.tema')){const r=s.getBoundingClientRect();if(r.top<y&&r.bottom>y)c=s.id}if(!c){let d=1e9;for(const s of $$('.tema')){const r=s.getBoundingClientRect(),q=Math.max(r.top-y,y-r.bottom);if(q<=d){d=q;c=s.id}}}/* en el hueco entre dos temas, el más cercano */$$('#temas a').forEach(a=>{const v=a.hash==='#'+c;if(v!==a.hasAttribute('aria-current'))v?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}
addEventListener('scroll',espia,{passive:true});
function banda(){const e=$('#banda'),v=!D.conex;e.hidden=!v;if(v)pon(e,`<span>${esc(T('x.sin'))}</span>`)}
const nudos=()=>[vivo('dex'),vivo('dex')&&D.usd.est==='ok',vivo('red'),D.conex&&(D.nodo.mio||D.nodo.kata).est==='ok'].map(Number);
function pinta(){hero();calcula();hoyMercado();laRed();mineria();minero();barra();banda();espia();const nu=B.nudos[0];B.ponNudos(nudos());if(B.nudos[0]!==nu&&!Curva.en)grafico();/* el nudo de la punta: lleno si el precio es de ahora, hueco si no */B.base=D.conex?undefined:'preocupado';if(!B.hueco())B.animo=B.base||'tranquilo'}
function rotulos(){document.documentElement.lang=X.l==='zh'?'zh-Hans':X.l;for(const e of $$('[data-t]'))e.textContent=/_t\.|x\.dir|x\.min\.bus|x\.nodo\.ver/.test(e.dataset.t)?M(T(e.dataset.t)):T(e.dataset.t);for(const e of $$('[data-ta]'))e.setAttribute('aria-label',T(e.dataset.ta));for(const e of $$('[data-tl]'))e.setAttribute('aria-label',T(e.dataset.tl));$('#bidioma').textContent=X.l.toUpperCase();$('#bidioma').setAttribute('aria-label',T('a.idioma')+': '+IDI[X.l]);nombraLuz();nombraVoz();$$('#rango button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.r===E.R))}
const NOCHE=matchMedia('(prefers-color-scheme: dark)'),esOscuro=()=>(luzPuesta()||(NOCHE.matches?'oscuro':'claro'))==='oscuro',nombraLuz=()=>$('#bluz').setAttribute('aria-label',T(esOscuro()?'a.aclara':'a.oscurece')),nombraVoz=()=>{const b=$('#bvoz');b.hidden=!X.hayVoz();b.setAttribute('aria-label',T('a.voz'));b.setAttribute('aria-pressed',!!B.voz)};
const IDI={es:'Español',en:'English',pt:'Português',ru:'Русский',ja:'日本語',zh:'中文'};
const idioma=l=>{const v=lee(E.cant);B.tira();vuelve();X.l=l;MEM.idioma=l;guarda();if(v>0)E.cant=n(v,8,0);$('#cant').value=E.cant;rotulos();pinta();B.rotulo();ALID.forEach(f=>f());grafico()};
// ——— Hablar: siempre al lado de lo que explica
const di=o=>{o.t=o.t.replace(/ (\S{1,4})$/,N+'$1');return B.dice(o)},ancla=el=>el===G?$('#rango'):ESC()&&el.closest('.tres')||/* en ancho los datos van en fila: se explica debajo de la fila entera */el.closest('.fila,.titulo,.cuantos,.g,.r1')||el;
// «¿Qué más?» dice además el nombre exacto de la fuente (lo que hoy está en «cómo lo sé»), con el mismo nudo: lleno si es de ahora, hueco si no
const FUENTE={saldo:()=>'rpc.quai.network',dex:()=>'Quainance · rpc.quai.network',usd:()=>'Quainance × MEXC, Gate, XT',red:()=>'rpc.quai.network · '+T('x.red.normal')+N+dur(NORMAL(),1)+' ('+new Intl.DateTimeFormat(LOC(),{dateStyle:'short',timeZone:'UTC'}).format(Date.parse(L.NORMAL.medido))+')',nodo:()=>E.ve==='mio'?D.nodo.mio?.dir||E.mia:'proxy.kataribe.org'};
// Se toca la fila entera: vale por su único dato. Un botón, un enlace o un campo de adentro hace lo suyo
const dato=t=>{const x=t.closest('[data-x]'),f=x?null:t.closest('.fila'),d=f?$$('[data-x]',f):[];return x||(d.length===1?d[0]:null)},zona=x=>{const f=x.closest('.fila');return f&&dato(f)===x?f:x};
const conFuente=(k,det)=>det&&det.replace(/<\/i>[^]*$/,()=>'</i>'+esc(FUENTE[k==='usd'?'usd':k==='gan'?'saldo':FALTA[k]]()));
function explicaEl(el){const h=B.hueco();if(h&&h.de===el)return B.cierra(true);const k=el.dataset.x,r=explica(k),o={k,tras:ancla(el),de:el};di({...o,t:r.t,det:r.det,sigue:r.q&&(()=>di({...o,t:r.q,det:conFuente(k,r.det)}))})}
document.addEventListener('click',e=>{if(e.target.closest('a,button,input,select,textarea,label,summary,.habla'))return;const x=dato(e.target);if(x&&x!==G)explicaEl(x)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('[data-x]')&&e.target!==G){e.preventDefault();explicaEl(e.target)}});
const HILOS=['precio','costo','red','pool'],RONDA=['precio','semana','movida','directo','costo','red','pool'];
const sitio=()=>D.dex.est==='no'?$('#sinmercado'):E.mia?$('#mineria .titulo'):$('#rango'),aca=(s,t)=>{E.toco={c:s.id,t,y:scrollY};espia()},lleva=s=>{const e=$(s);if(B.hueco()){B.tira();vuelve()}/* de golpe: si se fuera de a poco, se mediría con el hueco todavía abierto */B.baja(e.getBoundingClientRect().top-(ESC()?86:16));const f=e.closest('.tema')||e;f.focus({preventScroll:true});aca(f,performance.now())/* sólo acá la página se está moviendo sola */};
// Donde tocás o escribís es donde estás, aunque esa sección sea corta y a la altura de los ojos haya quedado otra
for(const t of['click','focusin'])document.addEventListener(t,e=>{const s=e.target.closest?.('.tema');if(s)aca(s)},true);
// Cuenta un tema desde donde está. Si el dato está lejos, un botón lleva hasta ahí.
const cuentaTema=(k,o={})=>{const r=explica(k),R=D.dex.hist?RONDA:RONDA.filter(q=>!/semana|movida/.test(q)),sigue=R[(R.indexOf(k)+1)%R.length];di({k:'tema:'+k,t:r.t,det:r.det,tras:sitio(),sigue:()=>cuentaTema(sigue),...o})};
const avisa=(t,o={})=>di({k:'aviso',t,tras:sitio(),...o});
function llama(){if(!D.conex)return avisa(T('h.sinred'));if(D.dex.est==='lee')return avisa(T('h.lee'));if(D.dex.est==='viejo')return avisa(T('h.viejo',{x:durL(AHORA()-D.dex.leido)}));if(D.dex.est==='no')return cuentaTema(hay('red')?'red':'pool');if(hay('red')&&red().salud!=='bien')return cuentaTema('red');cuentaTema(E.mia?'pool':'precio')}

// ——— Lo que pasa: cada reacción tiene un dato detrás
B.G.bloque={n:1,f:()=>({largos:[1,1,2,1]})};B.G.nota={n:2,f:k=>({ojos:k?'abiertos':'grandes',mira:1})};
const libre=()=>!B.hueco()&&!Curva.en&&!B.fijo&&!$('dialog[open]');
let _alt=null,_ulb=null,_sal='',_dicho=-1e9,_pre=null,_volvio=false;
// Un bloque nuevo: su nudo crece en el hilo, en la hora en que salió, y él lo acusa
function bloque(antes){corre={antes,k:0};B.anima(.5,k=>{if(corre){corre.k=B.suave(k);dibujaTira()}},()=>{corre=null;dibujaTira()});
 const l=$('#v-red .lat');if(l&&!QUIETO)l.classList.add('late');if(!B.sent&&!B.g&&!B.anda&&!B.hueco()&&!QUIETO){const z=B.ahora();B.g={n:'bloque',o:{},t0:z,fin:z+1/3}}}
function llegoRed(){const u=D.red.bl.at(-1),v=vivo('red');laRed();barra();if(!v||!u)return;if(_alt!=null&&D.red.altura>_alt&&!document.hidden)bloque(_ulb);_alt=D.red.altura;_ulb=u;
 // se frenó y volvió a andar: eso sí es novedad. Una vez cada diez minutos como mucho
 const s=red().salud;if(_sal==='frenada'&&s==='bien'&&!document.hidden&&libre()&&AHORA()-_dicho>6e5){_dicho=AHORA();cuentaTema('red',{solo:1})}if(s!=='lenta')_sal=s}
// El precio cambió: el último escalón se mueve de a poco. Si fue un golpe de 5 % o más, lo cuenta
function precio(a,p){const m=mercado(),x=p/a-1;if(!m.sin&&!document.hidden){E.de=a;E.tseg=Math.min(D.dex.ult||AHORA(),AHORA())-1e3;E.seg=0;B.anima(.6,k=>{E.seg=k<1?B.suave(k):1;grafico()},()=>{E.seg=1;grafico()})}
 if(document.hidden)return;if(Math.abs(x)>=.05){B.hace('susto');const y={x:pct(x),y:quai(p)};if(!Curva.en){if(B.hueco())B.cierra(true);setTimeout(()=>libre()&&di({k:'golpe',t:T(x>0?'h.subio':'h.bajo',y),det:de('mercado',D.dex),tras:sitio(),sigue:()=>cuentaTema('semana'),solo:1}),QUIETO?0:900)}}else if(!B.hueco()&&!B.sent)B.hace('nota')}
function llegoPrecio(){const p=hay('dex')?P():null,a=_pre;if(p!=null)_pre=p;pinta();if(a!=null&&p!=null&&Math.abs(p/a-1)>1e-9)precio(a,p);else if(!Curva.en&&!B.sigue)grafico()}
function llegoConexion(){if(!D.conex){B.hueco()&&B.cierra(true);_volvio=true}pinta();dibujaTira()}
// «Volvió la conexión» se dice cuando volvió a llegar un dato, no cuando el aparato dice que hay red
function volvio(){if(!_volvio||!D.conex||!vivo('dex')||!vivo('red'))return;_volvio=false;if(!document.hidden)setTimeout(()=>libre()&&avisa(T('h.volvio'),{solo:1}),QUIETO?0:500)}
// ——— Botones y formularios
$('#rango').addEventListener('click',e=>{const b=e.target.closest('button[data-r]');if(!b||+b.dataset.r===E.R)return;const h=B.hueco();if(h&&/^(tema:)?(precio|dia|semana)$/.test(h.k))B.cierra(true);E.R=+b.dataset.r;fresca();rotulos();hero();grafico()});
// Dar vuelta: lo que ibas a recibir pasa a ser lo que vendés. Si no hay cuenta, cambia el sentido y queda lo escrito
$('#dar').addEventListener('click',()=>{const c=E.x==null?null:cuenta(E.x),s=c&&n(c.q,decs(c),0);E.dir=E.dir==='qi'?'quai':'qi';if(s&&lee(s)>0)$('#cant').value=E.cant=s;const h=B.hueco();h&&h.k==='calc'&&B.cierra(true);calcula()});
$('#cant').addEventListener('input',e=>{E.cant=e.target.value;const h=B.hueco();if(h&&h.k==='calc')B.cierra(true);calcula()});$('#cant').addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur()});
$('#montos').addEventListener('click',e=>{const r=e.target.closest('button[data-m]');if(!r)return;const h=B.hueco();h&&h.k==='calc'&&B.cierra(true);E.dir='qi';E.cant=n(+r.dataset.m);$('#cant').value=E.cant;calcula();const c=$('#conv').getBoundingClientRect().top-(ESC()?86:16);if(c<0)B.baja(c)});
// ——— De quién es el nodo que se mira. Se lee uno solo por vez; el tuyo queda recordado hasta que volvés al de Kataribe o lo olvidás
const quieto=f=>{const y=$('#cual').getBoundingClientRect().top;f();scrollBy(0,$('#cual').getBoundingClientRect().top-y)},sinMin=()=>{E.min=null;$('#mdir').value='';L.buscarMinero('')};
$('#cual').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.n===E.ve)return;B.hueco()&&B.cierra(true);E.aviso=null;E.cambia=false;E.dirNodo='';sinMin();E.ve=b.dataset.n;if(E.ve==='mio'){if(E.mia)L.verNodo(E.mia)}else{E.pide='';if(D.nodo.mio)L.volverKata()}pinta()});
const olvidaNodo=()=>{E.mia='';E.pide='';E.dirNodo='';E.cambia=false;E.aviso=null;E.ve='kata';delete MEM.pagina.nodo;guarda();if(D.nodo.mio)L.volverKata()};
$('#nodoc').addEventListener('click',e=>{const h=e.target.dataset&&e.target.dataset.h;if(!h)return;B.hueco()&&B.cierra(true);quieto(()=>{if(h==='cambia'){E.cambia=true;E.aviso=null;E.dirNodo=E.mia}else if(h==='nocambia'){E.cambia=false;E.aviso=null;if(E.pide){E.pide='';E.mia?L.verNodo(E.mia):L.volverKata()}}else{sinMin();olvidaNodo()}pinta();vuelve()});if(h==='cambia'&&matchMedia('(pointer:fine)').matches)$('#ndir').focus()});
$('#nodoc').addEventListener('submit',e=>{e.preventDefault();const v=$('#ndir').value.trim();if(!v)return;E.dirNodo=v;const dice=k=>{E.aviso=k;$('#ndir').setAttribute('value',v);mineria()};sinMin();E.pide=v;const r=L.verNodo(v);if(r!=='pide'){E.pide='';return dice(r==='casa'?'x.nodo.casa':'x.nodo.mal')}dice('x.nodo.pide')});
// Contestó el nodo que se probaba: si anda, pasa a ser el tuyo; si no, se vuelve al que estaba y queda escrito por qué
function llegoNodo(){const q=D.nodo.mio;if(E.pide&&q&&q.est!=='lee'){if(q.est==='ok'){E.mia=E.pide;MEM.pagina.nodo=E.mia;E.pide='';E.aviso=null;E.cambia=false;E.ve='mio';guarda();quieto(pinta);vuelve();return}
  E.pide='';E.aviso='x.nodo.red';if(E.mia){E.cambia=true;L.verNodo(E.mia)}else L.volverKata()}
 mineria();minero();barra();B.ponNudos(nudos())}
$('#fmin').addEventListener('submit',e=>{e.preventDefault();const v=$('#mdir').value.trim();B.hueco()&&/^(min|minok|gan)$/.test(B.hueco().k)&&B.cierra(true);const r=L.buscarMinero(v);E.min=r.est==='mal'?{mal:'x.min.mal'}:r.q?{q:r.q}:null;minero()});
$('#temas').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();lleva(a.hash)});$('.logo').addEventListener('click',e=>{e.preventDefault();B.baja(-scrollY)});$('.saltar').addEventListener('click',e=>{e.preventDefault();lleva('#mercado')});
// ——— Los tres botones de arriba: idioma, luz y voz
const EQUIS='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const arr=(id,t)=>`<div class="arr"><h2 id="${id}">${esc(t)}</h2><button type="button" class="ico" data-h="cierra" aria-label="${esc(T('b.cerrar'))}">${EQUIS}</button></div>`;
$('#bidioma').onclick=()=>{const d=$('#idiomas');d.innerHTML=`<div>${arr('idt',T('a.idioma'))}<div class="idi">${Object.entries(IDI).map(([k,v])=>`<button type="button" lang="${k}" data-l="${k}" aria-pressed="${k===X.l}">${v}</button>`).join('')}</div></div>`;d.showModal();$(`[data-l=${X.l}]`,d).focus()};
$('#idiomas').addEventListener('click',e=>{const d=$('#idiomas');if(e.target===d)return d.close();const b=e.target.closest('button');if(!b)return;d.close();if(b.dataset.l)idioma(b.dataset.l)});
// Un toque pone la otra luz. Quien nunca eligió sigue la de su aparato, también si cambia con la página abierta
$('#bluz').onclick=()=>{MEM.tema=esOscuro()?'claro':'oscuro';alumbra(MEM.tema);guarda();nombraLuz();B.sent||B.hace('luz')};NOCHE.onchange=()=>nombraLuz();
$('#bvoz').onclick=()=>{B.habla(!B.voz);nombraVoz()};X.alOtra=v=>{B.ponVoz(v);nombraVoz()};ALID.push(()=>X.hayVoz()?Voz.prende():Voz.apaga());
