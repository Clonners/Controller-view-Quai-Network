// arranque.js — prende la página, la mantiene al día y decide si el bichito tiene algo para contar al entrar.
// Los datos los pide lecturas.js, cada uno a su ritmo; acá sólo se pinta lo que llega y se hace correr el reloj.
rotulos();$('#cant').value=E.cant;pinta();grafico();
const _mide=()=>{grafico();dibujaTira()};addEventListener('resize',_mide);new ResizeObserver(_mide).observe(G);
if(document.fonts)document.fonts.ready.then(_mide);
let _seg=0,_min=AHORA();
setInterval(()=>{if(document.hidden)return;
 if(++_seg%4===0){_seg=0;fresca();pinta();/* la edad de lo que ya dijo también sigue corriendo */$$('.det [data-l]').forEach(e=>{e.innerHTML=lei(+e.dataset.l)});if(AHORA()-_min>6e4){_min=AHORA();Curva.en||B.sigue||grafico()}}else if(!corre)dibujaTira()},250);
B.nace();
// Entrar: si no hay nada nuevo, no habla. Saluda la primera vez; si volviste, camina desde el día que viniste hasta hoy y cuenta la diferencia.
// Cada cosa espera a tener el dato de verdad. Si tarda más de veinte segundos, ya no es la entrada: se queda callado.
const _entro=AHORA();let _entrada=B.chico||E.mia||document.hidden?'':PRIMERA?'hola':D.visita?'volviste':'red';
const _luego=(ms,f)=>setTimeout(()=>!document.hidden&&libre()&&f(),QUIETO?0:ms);
function entrada(){if(!_entrada)return;if(AHORA()-_entro>2e4){_entrada='';return}
 if(_entrada==='hola'){if(!vivo('dex'))return;_entrada='';_luego(900,()=>{B.hace('saludo');avisa(T('h.hola'),{acc:[[T('b.mas'),()=>cuentaTema('precio')],achica()]})});return}
 if(_entrada==='volviste'){if(!vivo('dex')||mercado().sin||E.trazo<1||!G._g)return;_entrada='';if(!libre())return;const k=G._g.kt(D.visita.t),x=P()/D.visita.p-1,dice=()=>libre()&&di({k:'volviste',t:T('f.precio.'+signo(x,'mas','menos','igual'),V()),tras:sitio(),acc:[[T('b.mas'),()=>cuentaTema('semana')],achica()]});QUIETO?dice():recorre(k,1.6,dice);return}
 if(!vivo('red'))return;_entrada='';if(/^(lenta|frenada)$/.test(red().salud))_luego(900,()=>cuentaTema('red',{det:null}))}
// La línea de la semana se dibuja una sola vez, cuando llega la historia; después sólo se corre
let _trazada=false;
function llegoHistoria(){if(mercado()?.sin||_trazada){E.trazo=1;Curva.en||grafico();return}_trazada=true;if(QUIETO){E.trazo=1;grafico();return}E.trazo=0;grafico();B.anima(.7,k=>{E.trazo=k<1?B.suave(k):1;grafico()},()=>{E.trazo=1;grafico();entrada()})}
L.alCambiar(que=>{fresca();
 if(que==='red')llegoRed();else if(que==='dex')llegoPrecio();else if(que==='historia'){pinta();llegoHistoria()}else if(que==='conexion')llegoConexion();else if(que==='nodo')llegoNodo();else if(que==='saldo')minero();else pinta();
 volvio();entrada()});
// Lo que se recuerda se anota al irse, y cada minuto por si el aparato cierra la página sin avisar
addEventListener('pagehide',guarda);document.addEventListener('visibilitychange',()=>{if(document.hidden)guarda();else{fresca();pinta();_mide()}});setInterval(guarda,6e4);
if(E.mia)L.verNodo(E.mia);L.arranca();
