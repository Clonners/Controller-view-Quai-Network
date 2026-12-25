// lecturas.js — los datos del Panel, separados del dibujo. Mismas fuentes, cuentas y ritmos que la página publicada
// hasta el 23/12/2026; no toca la pantalla, no escribe textos y no guarda nada. Cómo se usa: LEEME.md, al lado.
// Regla de la casa: lo que una fuente no dijo es null. Nunca un cero inventado, NaN ni undefined.
const Lecturas=(()=>{
'use strict';
const PROXY='https://proxy.kataribe.org/api/proxy',RPC='https://rpc.quai.network/cyprus1',PAR='0x00602F12EA0491F02865aa6C418815319e2A645B';
const SYNC='0x1c411e9a96e071241c2f21f7726b17ae89e3cab4c78be50e062b03a9fffbbad1',SWAP='0xd78ad95fa46c994b6551d0da85fc275fe613ce37657fb8d5e3d130840159d822';
// Lo normal, medido contra la red el 23/12/2026 con el mismo método que el 15/11 (LEEME.md, «Lo normal»). Los tres del medio son veces el paso.
const NORMAL={paso:7.40,lenta:9.37,frenada:15.27,lento30:1.84,quieto:8,movido:63,medido:'2026-12-23'};
// Cómo está el mercado según cuántos cambios hubo en un día; la página sin programa usa la misma cuenta
const pulso=n=>n==null?null:n>NORMAL.movido?'movido':n<NORMAL.quieto?'quieto':'tranquilo';
const QIS=[1,10,100,1e3,1e4],VENT=1e4,DIA=86400,USD_VIEJO=900,LIMITE_RPC=10e3,ALGOS=[['sha256','SHA-256'],['scrypt','Scrypt'],['kawpow','KawPoW']];
const archivo=ruta=>PROXY+'?ip=prime.kataribe.org&port=3337&path='+encodeURIComponent(ruta);
const KATA={host:'prime.kataribe.org',port:3336,https:false,base:'',propio:false};

// ——— Limpiar lo que llega
const numero=x=>{const n=typeof x==='string'&&x.trim()!==''?Number(x):x;return typeof n==='number'&&isFinite(n)&&n>=0?n:null};
const ascii=(x,n)=>{const t=(typeof x==='string'||typeof x==='number'?String(x):'').slice(0,400);return/[<>"'`&=(){}\\]/.test(t)?'':t.replace(/[^A-Za-z0-9 ._:#@+-]+/g,' ').replace(/ +/g,' ').trim().slice(0,n)};
const lista=(j,k)=>(Array.isArray(j)?j:j&&Array.isArray(j[k])?j[k]:j&&Array.isArray(j.data)?j.data:[]).filter(x=>x&&typeof x==='object').slice(0,500);
const cuandoDe=(x,ya)=>{if(typeof x!=='number'&&typeof x!=='string'||x==='')return null;let t;if(typeof x==='number'||/^\d{1,16}(\.\d+)?$/.test(x)){const n=Number(x);t=n>1e11?n:n*1e3}else t=Date.parse(x.slice(0,40));return isFinite(t)&&t>15e11&&t<ya+6e5?t:null};
const hex=n=>'0x'+n.toString(16),HEX=/^0x[0-9a-f]+$/i;
const potencia=h=>{if(h==null)return[null,'H/s'];let i=0;while(h>=1e3&&i<5){h/=1e3;i++}return[h,['H/s','KH/s','MH/s','GH/s','TH/s','PH/s'][i]]};
// El tercer dato de «algo» viaja escrito, como lo parte la página: '2,14 PH/s', sin redondear
const conComa=h=>{const[v,u]=potencia(h);return v==null?null:String(v).replace('.',',')+' '+u};
const cobra=d=>/^0x[0-9a-f]{40}$/i.test(d)?parseInt(d.slice(4,6),16)>127?'Qi':'Quai':'';
const falla=que=>Object.assign(new Error(que),{que}),queFue=e=>e&&e.que?e.que:'sin respuesta';

// ——— La dirección de un nodo propio: null si está mal escrita, 'casa' si es de una red privada
const CASA=/^(?:10\.|127\.|0\.|169\.254\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.)/;
const nodoDe=escrito=>{const m=/^(?:(https?):\/\/)?([a-z0-9](?:[a-z0-9.-]*[a-z0-9])?)(?::(\d{1,5}))?(\/[\w.~\/-]*)?$/i.exec(String(escrito||'').trim());if(!m)return null;
  const host=m[2].toLowerCase(),https=m[1]?m[1].toLowerCase()==='https':!m[3]||m[3]==='443',port=Number(m[3]||(https?443:80)),base=(m[4]||'').replace(/\/api(?:\/.*)?$/i,'').replace(/\/+$/,'');
  if(port<1||port>65535||host.length>253||host.includes('..')||base.length>64||base.includes('..')||base.includes('//'))return null;
  if(host==='localhost'||/\.(?:local|lan|home|internal|localhost|localdomain)$/.test(host))return'casa';
  if(/^[\d.]+$/.test(host)){if(!/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)||host.split('.').some(x=>Number(x)>255))return null;if(CASA.test(host)||Number(host.split('.')[0])>=224)return'casa'}else if(!/\.[a-z]{2,}$/.test(host)||/^0x/.test(host))return null;
  return{host,port,https,base,propio:true}};

// ——— El mercado: cuentas puras
const sale=(x,a,b)=>x*.997*b/(a+x*.997),acota=x=>Math.min(100,Math.max(0,x));
const tiempoDe=(A,n)=>{if(!A.length)return 0;if(n<=A[0][0])return A[0][1];for(let i=1;i<A.length;i++)if(n<=A[i][0]){const[n0,t0]=A[i-1],[n1,t1]=A[i];return t0+(n-n0)/(n1-n0)*(t1-t0)}const[nu,tu]=A.at(-1);return tu+(n-nu)*5.3};
const palabras=h=>{h=h.slice(2);const o=[];for(let i=0;i+64<=h.length;i+=64)o.push(BigInt('0x'+h.slice(i,i+64)));return o};
// De los registros del par saca [bloque, precio, signo (1 vendió Qi, -1 compró, 0 movió el fondo), Qi]
const eventos=logs=>{const ev=[],r={r0:0,r1:0};let pend=null;logs=logs.filter(l=>l&&typeof l.data==='string'&&Array.isArray(l.topics)).sort((a,b)=>Number(a.blockNumber)-Number(b.blockNumber)||Number(a.logIndex)-Number(b.logIndex));
  for(const l of logs){const n=Number(l.blockNumber),w=palabras(l.data);
    if(l.topics[0]===SYNC&&w.length>=2){if(pend)ev.push(pend);r.r0=Number(w[0])/1e18;r.r1=Number(w[1])/1e18;if(!(r.r0>0)){pend=null;continue}pend=[n,r.r1/r.r0,0,0]}
    else if(l.topics[0]===SWAP&&w.length>=4){const[a0,,o0,o1]=w,vende=a0>0n&&o1>0n;if(!pend){if(!(r.r0>0))continue;pend=[n,r.r1/r.r0,0,0]}pend[2]=vende?1:-1;pend[3]=Number(vende?a0:o0)/1e18;ev.push(pend);pend=null}}
  if(pend)ev.push(pend);return ev};
const archivoSirve=j=>{const nums=(f,n)=>Array.isArray(f)&&f.length===n&&f.every(x=>typeof x==='number'&&isFinite(x));
  if(!j||j.v!==1||String(j.par).toLowerCase()!==PAR.toLowerCase()||!Array.isArray(j.anclas)||!Array.isArray(j.ev)||!(j.n>0)||j.anclas.length<2||j.anclas.length>400||j.ev.length>2e4)return false;
  for(let i=0;i<j.anclas.length;i++){const f=j.anclas[i];if(!nums(f,2)||!(f[1]>15e8)||i&&!(f[0]>j.anclas[i-1][0]&&f[1]>=j.anclas[i-1][1]))return false}
  if(j.anclas.at(-1)[0]>j.n)return false;
  for(let i=0;i<j.ev.length;i++){const f=j.ev[i];if(!nums(f,4)||!(f[1]>0)||f[0]>j.n||f[0]<j.anclas[0][0]||i&&f[0]<j.ev[i-1][0])return false}return true};

// ——— La visita anterior, sacada de lo que el Panel ya guarda en el navegador (el módulo no abre la memoria)
const visitaDe=(m,ahora=Date.now())=>{const ya=Math.floor(ahora/1e3);if(!m||typeof m!=='object'||!m.visitas||m.ejemplo)return null;const a=ya-m.ultima<1800?m.ant:m,g=a&&a.valores&&a.valores['dex.precio'],p=g?Number(g.v):0;return a&&!a.ejemplo&&p>0&&isFinite(p)&&a.ultima>0?{t:a.ultima*1e3,p}:null};

function crear(op={}){
  const ahora=op.ahora||(()=>Date.now()),pide=op.fetch||((...a)=>fetch(...a)),tras=op.tras||((f,ms)=>setTimeout(f,ms)),corta=op.corta||(r=>clearTimeout(r));
  const oculto=op.oculto||(()=>typeof document!=='undefined'&&document.hidden),conex=op.conex||(()=>typeof navigator==='undefined'||navigator.onLine!==false);
  let anda=false,avisar=op.alCambiar||null;const relojes=new Set();
  const luego=(f,ms)=>{const r=tras(()=>{relojes.delete(r);if(anda)f()},ms);relojes.add(r);return r},espera=ms=>new Promise(si=>luego(si,ms));
  // Un registro por fuente: cuándo contestó bien por última vez y qué falló desde entonces
  const S={};for(const[id,de]of[['red','rpc.quai.network'],['dex','rpc.quai.network · Quainance'],['usd','kataribe.org · Quainance × MEXC, Gate, XT'],['historia','kataribe.org + rpc.quai.network · Quainance'],['nodo','proxy.kataribe.org'],['saldo','rpc.quai.network']])S[id]={id,de,leido:null,fallas:0,error:null};
  const bien=id=>Object.assign(S[id],{leido:ahora(),fallas:0,error:null}),mal=(id,e)=>{S[id].fallas++;S[id].error={que:queFue(e),t:ahora()}};

  // ——— Pedir. Todo pedido tiene un límite: una fuente muda es una fuente caída
  const traer=async(url,o,ms)=>{const c=new AbortController;let r;const fin=new Promise((_,no)=>{r=tras(()=>{no(falla('tarde'));c.abort()},ms)});
    const va=(async()=>{let x;try{x=await pide(url,{...o,signal:c.signal})}catch(e){throw falla('sin respuesta')}if(!x.ok)throw falla('http '+x.status);let t;try{t=await x.text()}catch(e){throw falla('cortada')}if(!t.trim())throw falla('vacía');try{return JSON.parse(t)}catch(e){throw falla('cortada')}})();
    va.catch(()=>{});try{return await Promise.race([va,fin])}finally{corta(r)}};
  const rpc=async ps=>{const j=await traer(RPC,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(ps.map(([method,params],i)=>({jsonrpc:'2.0',id:i+1,method,params})))},LIMITE_RPC),m=new Map((Array.isArray(j)?j:[j]).filter(x=>x&&typeof x==='object').map(x=>[x.id,x.result]));return ps.map((_,i)=>m.get(i+1)??null)};
  const quai=w=>typeof w==='string'&&HEX.test(w)?Number(BigInt(w)/10n**10n)/1e8:null;

  // ——— La red: cada 2,5 s con la pestaña a la vista
  const R={bl:[],sorda:false,oyo:null,desvio:null,llegadas:[]};
  const bloques=async ns=>{const r=await rpc([...ns.map(n=>['quai_getBlockByNumber',[hex(n),false]]),...ns.map(n=>['quai_qiToQuai',['0x3e8',hex(n)]])]);return ns.map((_,i)=>{const w=r[i]&&r[i].woHeader;if(!w)throw falla('vacía');const n=Number(w.number),t=Number(w.timestamp);if(!(n>0&&t>15e8))throw falla('formato');return{n,t,qi:quai(r[ns.length+i])}})};
  const escuchar=async()=>{let nuevo=false;try{const[tp]=await rpc([['quai_blockNumber',[]]]),fin=typeof tp==='string'&&HEX.test(tp)?Number(tp):0;if(!(fin>0))throw falla('vacía');
      const ult=R.bl.at(-1)?.n,rango=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
      if(ult==null||fin-ult>35){R.bl=await bloques(rango(Math.max(1,fin-30),fin));nuevo=true}
      else if(fin>ult){R.bl=R.bl.concat(await bloques(rango(ult+1,fin))).slice(-45);nuevo=true;R.llegadas.push(ahora()/1e3-R.bl.at(-1).t);if(R.llegadas.length>31)R.llegadas.shift();if(R.llegadas.length>=5){const o=[...R.llegadas].sort((a,b)=>a-b);R.desvio=o[o.length>>1]}}
      R.sorda=false;R.oyo=ahora();bien('red')}catch(e){mal('red',e);if(S.red.fallas>=3)R.sorda=true}
    cambio('red',nuevo)};
  // La vuelta siguiente se cuenta desde que empezó ésta; si tardó más, sale enseguida (como hoy)
  const ronda=async()=>{const t0=ahora();if(!oculto())await escuchar();if(anda)luego(ronda,Math.max(50,2500-(ahora()-t0)))};
  const media=()=>{const b=R.bl.slice(-31);return b.length>5?(b.at(-1).t-b[0].t)/(b.length-1):null};
  const salud=()=>{const u=R.bl.at(-1);if(R.sorda)return'sorda';if(!u)return'';const e=Math.max(0,(R.oyo??ahora())/1e3-u.t-(R.desvio||0)),m=media();return e>NORMAL.frenada*NORMAL.paso?'frenada':e>NORMAL.lenta*NORMAL.paso||m!=null&&m>NORMAL.lento30*NORMAL.paso?'lenta':'bien'};

  // ——— El mercado: las reservas cada 60 s (120 s escondida); si falla, a los 5 y 10 s, y desde la tercera cada 60 s
  const M={r0:null,r1:null,ts:null,hist:'',anclas:[],ev:[],te:[],hasta:0,tsHist:0,arch:false,alDia:false},U={q:null,t:0,pedido:-1e15,probo:false};
  const leerFondo=async()=>{let ok=false;try{const[r]=await rpc([['quai_call',[{to:PAR,data:'0x0902f1ac'},'latest']]]),h=typeof r==='string'?r.slice(2):'';if(!h)throw falla('vacía');if(h.length<192||!/^[0-9a-f]+$/i.test(h))throw falla('cortada');
      const w=palabras(r),r0=Number(w[0])/1e18,r1=Number(w[1])/1e18;if(!(r0>0&&r1>0))throw falla('formato');Object.assign(M,{r0,r1,ts:Number(w[2])});bien('dex');ok=true}catch(e){mal('dex',e);if(S.dex.fallas>=3)Object.assign(M,{r0:null,r1:null})}
    if(ok&&M.hist==='ok'&&M.ts>M.tsHist)ponerAlDia();cambio('dex',ok);leerUsd();luego(leerFondo,ok?oculto()?12e4:6e4:S.dex.fallas<3?5e3*S.dex.fallas:6e4)};
  const leerUsd=async()=>{if(ahora()-U.pedido<5e4)return;U.pedido=ahora();try{const j=await traer(archivo('/usd.json'),{},8e3);if(!(j&&j.v===1&&typeof j.usd==='number'&&j.usd>0&&j.usd<1e6&&j.t>15e8&&isFinite(j.t)&&Array.isArray(j.de)&&j.de.length>=2))throw falla('formato');U.q=j.usd;U.t=j.t;bien('usd')}catch(e){mal('usd',e)}U.probo=true;cambio('usd',true)};
  const usdVale=()=>U.q>0&&ahora()/1e3-U.t<USD_VIEJO?U.q:null;

  // ——— La historia: primero el archivo de la semana; si no sirve, la misma cuenta desde la cadena
  const fechar=()=>{M.te=M.ev.map(e=>tiempoDe(M.anclas,e[0]))};
  const registros=(a,b)=>['quai_getLogs',[{address:PAR,fromBlock:hex(a),toBlock:hex(b),topics:[[SYNC,SWAP]]}]];
  const leerSemana=async()=>{let ok=false;try{const j=await traer(archivo('/semana.json'),{},8e3);if(!archivoSirve(j))throw falla('formato');if(M.hist!=='ok'){Object.assign(M,{anclas:j.anclas,ev:j.ev,hasta:j.n,arch:true,hist:'ok',tsHist:0});fechar();bien('historia');ok=true;cambio('historia',true)}}catch(e){mal('historia',e);cambio('historia',false)}
    if(!ok){if(M.hist!=='ok'&&M.hist!=='lee')leerHistoria();return}const sigue=()=>{if(!M.arch)return;if(!R.bl.length)return void luego(sigue,1e3);ponerAlDia()};sigue()};
  const leerHistoria=async()=>{const u=R.bl.at(-1);if(!u)return void luego(leerHistoria,1500);M.hist='lee';const N0=u.n,ya=u.t,sem=7*DIA;let b=N0,anclas=[[N0,u.t]],ev=[];
    try{for(let i=0;i<16&&b>0;i++){const a=Math.max(0,b-VENT+1),[logs,cab]=await rpc([registros(a,b),['quai_getHeaderByNumber',[hex(a)]]]);if(!anda)return;if(!Array.isArray(logs)||!cab)throw falla('vacía');const t=Number((cab.woHeader||cab).timestamp);if(!(t>15e8))throw falla('formato');
        anclas.unshift([a,t]);ev=eventos(logs).concat(ev);b=a-1;Object.assign(M,{anclas:anclas.slice(),ev:ev.slice(),hasta:N0});fechar();cambio('historia',true);
        if(t<=ya-sem&&ev.length&&tiempoDe(anclas,ev[0][0])<=ya-sem||t<=ya-sem-3*DIA)break;await espera(200)}
      Object.assign(M,{hist:'ok',tsHist:0});bien('historia')}catch(e){M.hist='falla';mal('historia',e);luego(leerHistoria,6e4)}cambio('historia',true)};
  const ponerAlDia=async()=>{if(M.alDia)return;M.alDia=true;try{const u=R.bl.at(-1);if(!u||u.n<=M.hasta)return;if(u.n-M.hasta>=(M.arch?8:1)*VENT){M.hist='';M.arch=false;leerHistoria();return}
      for(let a=M.hasta+1;a<=u.n;a=M.hasta+1){const b=Math.min(u.n,a+VENT-1),[logs]=await rpc([registros(a,b)]);if(!Array.isArray(logs))throw falla('vacía');M.ev=M.ev.concat(eventos(logs));M.hasta=b;if(b===u.n)M.anclas=M.anclas.concat([[b,u.t]]);fechar();if(b<u.n)await espera(200)}
      const ult=M.ev.at(-1);if(ult&&M.r0>0&&Math.abs(ult[1]/(M.r1/M.r0)-1)<1e-6)M.tsHist=M.ts;bien('historia')}catch(e){mal('historia',e)}finally{M.alDia=false;cambio('historia',true)}};
  const precioEn=t=>{let p=null;for(let i=0;i<M.ev.length;i++){if(M.te[i]>t)break;p=M.ev[i][1]}return p};
  const resumen=dias=>{const ya=ahora()/1e3,lapso=dias*DIA,r={ini:null,min:null,max:null,span:null,dia:null,n24:null,vol:null};if(!(M.r0>0))return r;const p=M.r1/M.r0;
    if(M.ev.length&&M.anclas.length){if(M.hist==='ok'){const tI=Math.max(ya-lapso,M.te[0]),ini=precioEn(tI);if(ini!=null&&ya-tI>3600){let mn=Math.min(ini,p),mx=Math.max(ini,p);M.ev.forEach((e,i)=>{if(M.te[i]>=tI&&M.te[i]<=ya){mn=Math.min(mn,e[1]);mx=Math.max(mx,e[1])}});Object.assign(r,{ini,span:ya-tI,min:mn,max:mx})}}
      if(M.anclas[0][1]<=ya-DIA){r.n24=r.vol=0;M.ev.forEach((e,i)=>{if(M.te[i]>ya-DIA&&M.te[i]<=ya&&e[2]){r.n24++;r.vol+=e[3]}});r.dia=precioEn(ya-DIA)}}
    else if(M.hist==='ok')Object.assign(r,{ini:p,min:p,max:p,span:lapso,dia:p,n24:0,vol:0});return r};

  // ——— El nodo: cada 20 s (60 s escondida); si falla, a los 45 s, y tras más de cinco fallas cada 120 s
  const vacio=()=>({est:'lee',motivo:null,leido:null,on:null,total:null,hash:[null,'H/s'],hs:null,ok:null,stale:null,inv:null,bloques:null,desde:null,altura:null,nombre:'',algo:[],gente:[],ult:[]});
  const N={nodo:KATA,escrito:'',via:'',n:0,reloj:0,fallas:0,sin:{},q:vacio(),blq:[]},G={d:'',t:0,n:0,est:'',v:null},B={q:'',mal:false};
  const url=(nd,ruta,puente)=>puente?PROXY+'?ip='+encodeURIComponent(nd.host)+'&port='+nd.port+'&path='+encodeURIComponent(nd.base+ruta):'https://'+nd.host+(nd.port===443?'':':'+nd.port)+nd.base+ruta;
  // «via» es de la vuelta que la pidió: una respuesta atrasada del nodo anterior no la cambia
  const pedirNodo=async(nd,ruta,n)=>{if(nd.https&&N.via!=='proxy'){try{const j=await traer(url(nd,ruta,false),{},N.via?8e3:5e3);if(n===N.n)N.via='directo';return j}catch(e){if(N.via==='directo'||n!==N.n)throw e}}const j=await traer(url(nd,ruta,true),{},1e4);if(n===N.n)N.via='proxy';return j};
  const entender=(st,ws,bs)=>{const ya=ahora(),up=numero(st.uptime),q=Object.assign(vacio(),{est:'ok',leido:ya,on:numero(st.workersConnected),total:numero(st.workersTotal??st.workersConnected),hs:numero(st.hashrate),ok:numero(st.sharesValid),stale:numero(st.sharesStale),inv:numero(st.sharesInvalid),bloques:numero(st.blocksFound),altura:numero(st.blockHeight),desde:up==null?null:ya-up*1e3,nombre:ascii(typeof st.nodeName==='string'?st.nodeName.slice(0,400).replace(/^bitquai-/i,''):'',24)});
    q.hash=potencia(q.hs);q.algo=ALGOS.map(([k,nombre])=>{const a=st[k]&&typeof st[k]==='object'?st[k]:{};return{nombre,n:numero(a.workers),hs:numero(a.hashrate)}}).filter(a=>a.n>0||a.hs>0);
    const por=new Map;for(const x of lista(ws,'workers')){const full=ascii(x.address||x.miner||'',64),nombre=ascii(x.name||x.workerName||x.worker||x.rigName||x.rig||'',16),k=(full||'#'+nombre).toLowerCase();let g=por.get(k);if(!g)por.set(k,g={d:full.toLowerCase()||nombre||'—',full,on:0,total:0,hs:0,ok:0,stale:0,inv:0,visto:null});
      g.total++;if(x.isConnected!==false){g.on++;g.hs+=numero(x.hashrate)||0}g.ok+=numero(x.sharesValid)||0;g.stale+=numero(x.sharesStale)||0;g.inv+=numero(x.sharesInvalid)||0;const v=cuandoDe(x.lastShareAt,ya);if(v&&(!g.visto||v>g.visto))g.visto=v}
    N.blq=lista(bs,'blocks').map(x=>({n:numero(x.height??x.blockHeight??x.number),t:cuandoDe(x.timestamp??x.foundAt??x.time,ya),de:ascii(x.worker||x.miner||'',80).toLowerCase()})).filter(x=>Number.isInteger(x.n)&&x.n<1e12).sort((a,b)=>b.n-a.n);
    const dicen=N.blq.some(b=>/^0x[0-9a-f]{40}/.test(b.de));q.gente=[...por.values()].sort((a,b)=>b.hs-a.hs||b.ok-a.ok).map(g=>{const[h,u]=potencia(g.hs);return{...g,h,u,bl:dicen&&cobra(g.d)?N.blq.filter(b=>b.de===g.d||b.de.startsWith(g.d+'.')).length:null,gan:null}});N.q=q};
  const leerNodo=async()=>{const n=++N.n,nd=N.nodo;corta(N.reloj);const otra=ms=>{if(n===N.n)N.reloj=luego(leerNodo,ms)};
    try{const st=await pedirNodo(nd,'/api/pool/stats',n);if(n!==N.n)return;if(!st||typeof st!=='object'||[st.workersTotal,st.workersConnected,st.hashrate].every(x=>numero(x)==null))throw falla('formato');
      const extra=async(k,rutas)=>{if((N.sin[k]||0)>=2)return null;for(const r of rutas){try{const j=await pedirNodo(nd,r,n);if(n===N.n)N.sin[k]=0;return j}catch(e){}}if(n===N.n)N.sin[k]=(N.sin[k]||0)+1;return null};
      const ws=await extra('w',['/api/pool/workers']);if(n!==N.n)return;const bs=await extra('b',['/api/pool/blocks','/api/blocks']);if(n!==N.n)return;
      entender(st,ws,bs);N.fallas=0;bien('nodo');leerSaldo();cambio('nodo',true);otra(oculto()?6e4:2e4)}
    catch(e){if(n!==N.n)return;N.fallas++;mal('nodo',e);N.q.est=N.q.leido?'viejo':'no';N.q.motivo=S.nodo.error.que;cambio('nodo',false);otra(N.fallas>5?12e4:45e3)}};
  const otroNodo=(nd,escrito)=>{N.n++;corta(N.reloj);Object.assign(N,{nodo:nd,escrito,via:'',fallas:0,sin:{},q:vacio(),blq:[]});Object.assign(S.nodo,{leido:null,fallas:0,error:null});B.q='';B.mal=false;leerSaldo();cambio('nodo',true);if(anda)leerNodo()};

  // ——— Lo ganado: sólo de la dirección que alguien buscó, cada 5 minutos (o al minuto si falló)
  const minero=()=>{if(!B.q)return null;const l=N.q.gente,ps=l.filter(g=>g.d.startsWith(B.q));return l.find(g=>g.d===B.q)||(ps.length===1?ps[0]:null)};
  const leerSaldo=async()=>{const g=minero(),d=g&&cobra(g.d)?g.full:'',ya=ahora();if(!d){if(G.d)Object.assign(G,{d:'',n:G.n+1,est:'',v:null});return}if(d===G.d&&ya-G.t<3e5)return;
    const nueva=d!==G.d,n=++G.n,div=cobra(d)==='Qi'?1e3:1e18;Object.assign(G,{d,t:ya});if(nueva)Object.assign(G,{est:'lee',v:null});
    try{const r=await rpc([['quai_getLockedBalance',[d]],['quai_getBalance',[d,'latest']]]);if(n!==G.n)return;const[a,b]=r.map(h=>typeof h==='string'&&HEX.test(h)?Number(BigInt(h))/div:null);if(a==null)throw falla('vacía');Object.assign(G,{est:'ok',v:[a,b]});bien('saldo')}
    catch(e){if(n!==G.n)return;mal('saldo',e);if(!G.v)G.est='falla';G.t=ya-24e4}cambio('saldo',true)};

  // ——— Lo que se entrega. D es siempre el mismo objeto, con la forma que usa la página; se pone al día en el lugar
  const D={t:0,conex:true,dex:{},usd:{},red:{},nodo:{kata:null,mio:null},visita:op.visita||null};
  const deNodo=(q,nd)=>({...q,dir:nd.propio?(nd.https?'https://':'http://')+nd.host+(nd.port===(nd.https?443:80)?'':':'+nd.port)+nd.base:undefined,via:N.via,algo:q.algo.map(a=>[a.nombre,a.n,conComa(a.hs)]),gente:q.gente.map(({full,...g})=>({...g,gan:G.v&&full===G.d?[...G.v]:null})),ult:N.blq.slice(0,3).map(b=>[b.n,b.t==null?null:Math.max(0,(ahora()-b.t)/6e4)])});
  const alDia=()=>{const ya=ahora(),r=resumen(7),hay=M.r0>0,u=R.bl.at(-1),us=usdVale();D.t=ya;D.conex=!!conex();
    Object.assign(D.dex,{est:hay?S.dex.fallas?'viejo':'ok':S.dex.fallas>=3||S.dex.fallas&&(S.red.fallas||S.dex.error.que==='formato')?'no':'lee'/* un tropiezo de la conexión, con la red contestando, se vuelve a pedir enseguida: decir «no puedo» y desdecirse sería un parpadeo */,leido:S.dex.leido,r0:M.r0,r1:M.r1,ult:hay&&M.ts?M.ts*1e3:null,hist:M.hist!=='ok'?null:M.ev.length?M.ev.map((e,i)=>[M.te[i]*1e3,e[1]]):hay?[[ya-7*DIA*1e3,M.r1/M.r0]]:null,h:M.hist==='ok'?'ok':M.hist==='falla'?'no':'lee',n24:r.n24,vol24:r.vol});
    Object.assign(D.usd,{est:us?'ok':U.probo?'no':'lee',leido:U.t?U.t*1e3:null,quai:us});
    Object.assign(D.red,{est:u?R.sorda?'viejo':'ok':S.red.fallas?'no':'lee',leido:R.oyo,bl:R.bl.map(b=>b.t*1e3),normal:NORMAL.paso*1e3,altura:u?u.n:null,qiQuai:u?u.qi:null,desvio:R.desvio==null?null:R.desvio*1e3,salud:salud()});
    const q=deNodo(N.q,N.nodo);if(!N.nodo.propio)delete q.dir;D.nodo.kata=N.nodo.propio?deNodo(vacio(),KATA):q;if(N.nodo.propio){D.nodo.kata.ult=[];delete D.nodo.kata.dir}D.nodo.mio=N.nodo.propio?q:null;return D};
  const cambio=(que,nuevo)=>{if(!anda)return;alDia();if(avisar)try{avisar(que,!!nuevo,D)}catch(e){if(typeof console!=='undefined')console.error(e)}};

  // Los números de la página publicada, con los mismos nombres; null si hoy no se puede saber. Los cambios van en %
  const cambiar=(dir,x)=>{if(!(typeof x==='number'&&isFinite(x)&&x>0))return{est:'mal'};if(x<.001||x>1e9)return{est:'tope'};if(!(M.r0>0))return{est:'red'};const p=M.r1/M.r0,qi=dir!=='quai',con=qi?sale(x,M.r0,M.r1):sale(x,M.r1,M.r0),base=qi?x*p:x/p,us=usdVale();return con<1e-4?{est:'tope'}:{est:'ok',dir:qi?'qi':'quai',de:x,con,base,costo:acota((base-con)/base*100),usd:us?(qi?con:con*p)*us:null}};
  const cuentas=(dias=7)=>{const ya=ahora(),hay=M.r0>0,p=hay?M.r1/M.r0:null,r=resumen(dias),us=usdVale(),u=R.bl.at(-1),q=N.q,pc=(a,b)=>a!=null&&b>0?(a/b-1)*100:null,s=q.ok!=null&&q.stale!=null&&q.inv!=null?q.ok+q.stale+q.inv:0,parte=x=>s>0?x/s*100:null,o={};
    Object.assign(o,{'dex.precio':p,'dex.usd':hay&&us?p*us:null,'dex.fondo.qi':M.r0,'dex.fondo.quai':M.r1,'v.hondo':hay?M.r0*.007092:null,'dex.d24':pc(p,r.dia),'dex.d7':pc(p,r.ini),'dex.ini':r.ini,'dex.min':r.ini==null?null:r.min,'dex.max':r.ini==null?null:r.max,'dex.horas':r.ini==null?null:r.span,'dex.n24':r.n24,'dex.vol24':r.vol,'dex.pulso':pulso(r.n24),'dex.edad':hay&&M.ts?Math.max(0,ya/1e3-M.ts):null});
    for(const x of QIS){const con=hay?sale(x,M.r0,M.r1):null;o['v'+x+'.con']=con;o['v'+x+'.costo']=hay?acota((x*p-con)/(x*p)*100):null}
    Object.assign(o,{'zona.n':u?u.n:null,'zona.edad':u?Math.max(0,ya/1e3-u.t-(R.desvio||0)):null,'zona.media':media(),'red.normal':NORMAL.paso,'red.salud':u?salud():null,'red.qi':u?u.qi:null,'red.dif':u?pc(p,u.qi):null});
    Object.assign(o,{'pool.on':q.on,'pool.total':q.total,'pool.hash':q.hs,'pool.blocks':q.bloques,'pool.val':q.ok,'pool.stale':q.stale,'pool.inv':q.inv,'pool.val.p':parte(q.ok),'pool.stale.p':parte(q.stale),'pool.inv.p':parte(q.inv),'pool.altura':q.altura,'pool.uptime':q.desde==null?null:Math.max(0,(ya-q.desde)/1e3)});
    const g=minero(),t=g?g.ok+g.stale+g.inv:0,m=x=>t>0?x/t*100:null;Object.assign(o,{'min.on':g?g.on:null,'min.total':g?g.total:null,'min.hash':g?g.hs:null,'min.ok':g?m(g.ok):null,'min.stale':g?m(g.stale):null,'min.inv':g?m(g.inv):null,'min.bl':g?g.bl:null,'min.ult':g&&g.visto?Math.max(0,(ya-g.visto)/1e3):null,'gan.bloq':G.v?G.v[0]:null,'gan.libre':G.v?G.v[1]:null});
    const v=D.visita;Object.assign(o,{'dex.antes':v&&hay?v.p:null,'dex.delta':v?pc(p,v.p):null,'visita.hace':v&&hay?Math.max(0,(ya-v.t)/1e3):null});return o};
  const fuentes=()=>{alDia();const ya=ahora(),est={red:D.red.est,dex:D.dex.est,usd:D.usd.est,historia:D.dex.h==='ok'?S.historia.error?'viejo':'ok':D.dex.h,nodo:N.q.est,saldo:{lee:'lee',ok:'ok',falla:'no'}[G.est]||'nada'};
    return Object.values(S).map(s=>({id:s.id,de:s.id==='nodo'&&N.nodo.propio?N.nodo.host+(N.via==='proxy'?' · proxy.kataribe.org':''):s.id==='historia'&&!M.arch&&M.hist?'rpc.quai.network · Quainance':s.de,est:est[s.id],leido:s.leido,edad:s.leido==null?null:Math.max(0,(ya-s.leido)/1e3),fallas:s.fallas,error:s.error&&{...s.error}}))};
  const alVolver=()=>cambio('conexion',true);
  alDia();
  return{D,NORMAL,alDia,cuentas,cambiar,fuentes,
    arranca(){if(anda)return;anda=true;R.oyo=R.oyo??null;ronda();leerFondo();leerSemana();leerNodo();if(typeof addEventListener==='function'){addEventListener('online',alVolver);addEventListener('offline',alVolver)}},
    para(){anda=false;N.n++;G.n++;for(const r of relojes)corta(r);relojes.clear();if(typeof removeEventListener==='function'){removeEventListener('online',alVolver);removeEventListener('offline',alVolver)}},
    alCambiar(f){avisar=f},
    verNodo(escrito){const nd=nodoDe(escrito);if(!nd)return'mal';if(nd==='casa')return'casa';otroNodo(nd,String(escrito).trim().slice(0,120));return'pide'},
    volverKata(){otroNodo(KATA,'')},
    buscarMinero(escrito){const q=ascii(String(escrito??'').trim(),64).toLowerCase();B.mal=!!q&&!/^0x[0-9a-f]{4,40}$/.test(q);B.q=B.mal?'':q;leerSaldo();cambio('saldo',true);return this.minero()},
    minero(){const g=minero();return{est:B.mal?'mal':!B.q?'':g?'ok':'no',q:B.q,d:g?g.d:null,cobra:g?cobra(g.d):'',gan:G.est}},
    paraRecordar(){return{ultima:Math.floor(ahora()/1e3),precio:M.r0>0?{v:M.r1/M.r0,t:Math.floor(S.dex.leido/1e3)}:null,nodo:N.nodo.propio?N.escrito:null}}};
}
return{crear,visitaDe,nodoDe,cobra,potencia,pulso,NORMAL};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Lecturas;
