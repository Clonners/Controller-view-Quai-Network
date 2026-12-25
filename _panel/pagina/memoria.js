// memoria.js — lo que esta página recuerda, sólo en este aparato, con la misma clave y la misma forma que la página anterior: quien ya venía conserva su visita, su idioma, su luz y su nodo.
const LIENZO=document.getElementById('lienzo'),RAIZ=document.documentElement,CLAVE='kataribe.ser.v5.panel5',IDIOMAS=['es','en','pt','ru','ja','zh'],SOLO=new URLSearchParams(location.search);
const _obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const _leida=(()=>{try{return _obj(JSON.parse(localStorage.getItem(CLAVE)))}catch(e){return{}}})();
// La visita anterior se lee ANTES de anotar ésta. Volver antes de media hora es la misma visita.
const VISITA=Lecturas.visitaDe(_leida),PRIMERA=!_leida.visitas;
const MEM=(()=>{const m=_leida,ya=Math.floor(Date.now()/1e3),sigue=!!m.visitas&&ya-m.ultima<1800&&!m.ejemplo,ant=!m.visitas?null:sigue?m.ant||null:{ultima:m.ultima,valores:_obj(m.valores),visitas:m.visitas};
 return{...m,visitas:(+m.visitas||0)+(sigue?0:1),ultima:ya,valores:_obj(m.valores),ant,nacio:m.nacio||ya,pagina:_obj(m.pagina)}})();
const L=Lecturas.crear({visita:VISITA});
const guarda=()=>{const r=L.paraRecordar();MEM.ultima=r.ultima;if(r.precio)MEM.valores['dex.precio']={v:r.precio.v,t:r.precio.t};try{localStorage.setItem(CLAVE,JSON.stringify(MEM))}catch(e){/* sin lugar donde anotar: vale por esta vez */}};
// Idioma: el que dice la dirección, el que se eligió, el del navegador o inglés
const _idi=()=>{const q=SOLO.get('idioma');if(IDIOMAS.includes(q))return q;if(IDIOMAS.includes(MEM.idioma))return MEM.idioma;return[...(navigator.languages||[]),navigator.language].map(x=>String(x||'').slice(0,2).toLowerCase()).find(x=>IDIOMAS.includes(x))||'en'};
const X={l:_idi(),mundo:L.D};
// Luz: '' sigue al aparato; 'claro' u 'oscuro' si la persona eligió
const LUZ=()=>/^(claro|oscuro)$/.test(MEM.tema)?MEM.tema:'';
// La barra del teléfono toma el mismo color que el fondo, también si la luz se eligió a mano
// En el aparato se guarda «claro» u «oscuro», como siempre; en la página manda data-theme, el nombre del estándar
const luzPuesta=()=>({light:'claro',dark:'oscuro'})[RAIZ.dataset.theme]||'';
const alumbra=v=>{if(v)RAIZ.dataset.theme=v==='oscuro'?'dark':'light';else delete RAIZ.dataset.theme;for(const m of document.querySelectorAll('meta[name=theme-color]'))m.content=(v?v==='oscuro':/dark/.test(m.media))?'#0D1311':'#FFFFFF'};
{const q=SOLO.get('tema');alumbra(/^(claro|oscuro)$/.test(q)?q:LUZ())}
delete MEM.pagina.chico; // ya no se achica: quien lo tenía así lo ve entero
// Voz: los idiomas con voz grabada APROBADA. Es la única lista: decide si se ve el parlante y si algo suena. En los demás no suena nada, tampoco para quien la tenía prendida.
const CON_VOZ=['es'];
// «grabada»: el banco, y mientras no llegó la del aparato. «aparato»: sólo la del aparato, y el banco no se pide nunca
const VOZ='grabada';
delete MEM.vozDe; // era de la voz anterior
X.hayVoz=()=>CON_VOZ.includes(X.l);
X.voz=!!MEM.pagina.voz;X.alVoz=v=>{X.voz=!!v;MEM.pagina.voz=v?1:0;guarda()};
// Si la prendés o la apagás en otra pestaña, ésta se entera; también al volver con «atrás» a una página que había quedado dormida
const otraVoz=()=>{let m=null;try{m=JSON.parse(localStorage.getItem(CLAVE))}catch(e){/* no se puede leer: queda como estaba acá */}const v=!!m?.pagina?.voz;if(!m||v===X.voz)return;X.voz=v;MEM.pagina.voz=v?1:0;X.alOtra&&X.alOtra(v)};
addEventListener('storage',e=>{if(e.key===CLAVE)otraVoz()});addEventListener('pageshow',e=>{if(e.persisted)otraVoz()});
