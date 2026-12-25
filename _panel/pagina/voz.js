// voz.js — la voz del bichito: la grabada (_estandar/ser/voz-grabada.js, un solo archivo: voz/es.bin) y, mientras no llegó o si no puede, la del aparato.
// Sólo lee lo que le preguntás, y sólo si el parlante de arriba está prendido. Apagada no pide nada.
// El filtro va antes de elegir la voz: una frase con una dirección, un correo, una clave o un número tapado no la dice ninguna de las dos. Queda escrita.
const SER=window.Ser5;
const Voz=(()=>{const privado={test:t=>Habla.PRIVADO.test(t)||/0x[0-9a-f]|[•●*]{2}/i.test(t)};/* también la dirección acortada, «0x12…ab», que el filtro del estándar deja pasar */
 // La pieza guarda el banco entero mientras alguien la escuche, y ella misma se anota en la ventana. Lo que anota se guarda acá para poder soltarla al apagar: así el banco no queda en memoria.
 let grabada=null,suyo=[],baja=null;/* baja: la bajada en curso, o null */
 const abre=()=>{const era=window.addEventListener;window.addEventListener=(t,f)=>{suyo.push([t,f]);era.call(window,t,f)};
  try{return VozGrabada.crear({motor:[],banco:BANCO,fichas:t=>Decir6.fichas(t,'es'),privado,prendida:()=>X.voz&&X.hayVoz()})}finally{window.addEventListener=era}};
 const prende=()=>{if(VOZ!=='grabada'||!X.voz||!X.hayVoz())return;grabada=grabada||abre();const yo=baja=Promise.all([baja,grabada.prende()]).then(()=>{if(baja===yo)baja=null})};
 const apaga=()=>{if(!grabada)return;grabada.apaga();for(const[t,f]of suyo)removeEventListener(t,f);suyo=[];grabada=baja=null};
 for(const t of['online','pageshow'])addEventListener(t,prende);/* van antes que los de la pieza: así se sabe que está bajando */
 let suena=null;/* lo que se está diciendo: {calla, pista} */
 const seg=()=>performance.now()/1e3,calla=()=>{const s=suena;suena=null;if(s)s.calla()};
 // la boca sigue al sonido: la misma pista de siempre, estirada a lo que dura de verdad
 const boca=(yo,t,l,dura)=>{const p=SER.pistaDe(t,l),k=dura&&p.fin?dura/p.fin:1,t0=seg();yo.pista={ev:p.ev.map(([a,f])=>[a*k,f]),reloj:()=>seg()-t0}};
 const delAparato=(t,l,no)=>{const yo=suena={calla(){try{speechSynthesis.cancel()}catch(e){}}},fin=()=>{if(suena===yo)suena=null},
   // el aparato no puede. Si el banco está llegando todavía no se sabe si hay voz: se espera a que termine y ahí la dice la grabada, o sale el aviso
   mal=()=>{if(suena!==yo)return;if(!baja){suena=null;return no()}const g=grabada;baja.then(()=>{if(suena!==yo)return;suena=null;if(g===grabada)g.puede(t)?dice(t,l,no):no()})};
  try{const u=yo.u=new SpeechSynthesisUtterance(SER.decir?SER.decir(t,l):t);u.lang=LOC();u.onstart=()=>{if(suena===yo)boca(yo,t,l)};u.onend=fin;u.onerror=mal;speechSynthesis.speak(u)}catch(e){mal()}};
 return{calla,privado,prende,apaga,pista:()=>suena&&suena.pista||null,dice};
 function dice(t,l,no){calla();if(!X.hayVoz()||privado.test(t))return;const plan=grabada&&grabada.puede(t);if(!plan)return delAparato(t,l,no);
   const yo=suena={calla(){}};yo.calla=grabada.di(plan,{empieza:dura=>{if(suena===yo)boca(yo,t,l,dura)},termina(){if(suena===yo)suena=null},falla(){if(suena===yo){suena=null;delAparato(t,l,no)}}}).calla}})();
Voz.prende(); // quien la dejó prendida la encuentra lista; con la voz apagada esto no pide nada
