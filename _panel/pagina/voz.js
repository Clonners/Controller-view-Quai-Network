// voz.js — la voz grabada de siempre (carpeta voz/), frase por frase. Sólo lee lo que le preguntás, y sólo si el parlante de arriba está prendido.
// ser.js arma cada frase con pedazos grabados. Si a una frase le falta un pedazo, o la grabación no baja, la dice la voz del aparato.
const SER=window.Ser5;
const Voz=(()=>{const S=SER.vozS;let de=null,bt=null,alFin=null,ronda=0;
 SER.cfg=SER.cfg||{};SER.mem=SER.mem||{};SER.mem.vozDe=MEM.vozDe;SER.guardar=()=>{MEM.vozDe=SER.mem.vozDe||{};guarda()};
 const LETRAS={ru:'lengua/ru.js',ja:'lengua/ja.js',zh:'lengua/zh.js'},_pide={};
 // ruso, japonés y chino traen sus reglas aparte: se bajan recién cuando alguien quiere escuchar en ese idioma
 const lengua=l=>!LETRAS[l]?Promise.resolve():_pide[l]??=new Promise(si=>{const s=document.createElement('script');s.src=LETRAS[l]+(HUELLA[LETRAS[l]]?'?v='+HUELLA[LETRAS[l]]:'');s.onload=s.onerror=()=>si();document.head.append(s)});
 const calla=()=>{ronda++;const h=!!de;de=null;alFin=null;if(bt){bt.setAttribute('aria-pressed','false');bt=null}if(h||S.on)try{SER.vozOnOff(false)}catch(e){}};
 const suelta=()=>{const f=alFin;calla();f&&f()};
 // «despierta» el audio dentro del toque: después de bajar una grabación, el navegador ya no lo permitiría
 const despierta=()=>{try{const A=window.AudioContext||window.webkitAudioContext;if(A&&!S.ac)S.ac=new A();S.ac&&S.ac.state!=='running'&&S.ac.resume().catch(()=>{});const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}};
 const di=(t,l,modo)=>{const antes=S.modo;if(modo)S.modo=modo;try{SER.idioma=l;SER.voz={partes:[t],regla:'x'};SER.vozOnOff(true)}finally{S.modo=antes}};
 return{suena:()=>!!de,pista:()=>de&&S.hablando&&S.pista||null,calla,
  dice(t,l,boton,no,fin){calla();const yo=++ronda;de=t;bt=boton;alFin=fin;boton&&boton.setAttribute('aria-pressed','true');despierta();
   lengua(l).then(()=>{if(yo!==ronda)return;let aparato=false;di(t,l);const t0=performance.now();
    const mira=()=>{if(yo!==ronda)return;const f=S.fila||{};
     if(f.via==='falta'&&!aparato){aparato=true;di(t,l,'a');return setTimeout(mira,60)}
     if(f.via==='sin'||f.via==='bloqueada'){calla();return no&&no(f.via)}
     if(!S.hablando&&performance.now()-t0>150)return suelta();
     setTimeout(mira,80)};setTimeout(mira,60)})},
  otras:l=>{try{return SER.vozOtras(l).length}catch(e){return 0}},nombre:l=>{try{return SER.vozNombre(l)}catch(e){return null}},
  otra(l){SER.idioma=l;SER.voz=null;try{SER.otraVoz()}catch(e){}guarda()},ultima:()=>S.ultima,calienta(l){SER.idioma=l;try{SER.vozCalentar()}catch(e){}}}})();
