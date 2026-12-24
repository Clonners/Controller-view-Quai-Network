// estilo.mjs — con qué estilo queda un elemento, sin navegador: las mismas hojas y en el mismo orden que mete armar.mjs, y la regla que gana.
// Entiende lo que estas pruebas preguntan: etiqueta, id, clase, atributo, hijo y descendiente, ::before, ancho de pantalla, tema y var(). Un selector que no entiende no cuenta.
import fs from 'node:fs';import path from 'node:path';import{RAIZ,lee}from'./mundo.mjs';
const PIEZAS=['marca.css','piezas.css','bichito.css'].map(f=>fs.readFileSync(path.join(RAIZ,'_estandar/estandar/piezas',f),'utf8'));
const parte=(s,c)=>{const r=[];let n=0,a=0;for(let i=0;i<s.length;i++){if('([{'.includes(s[i]))n++;else if(')]}'.includes(s[i]))n--;else if(s[i]===c&&!n){r.push(s.slice(a,i));a=i+1}}return[...r,s.slice(a)].map(x=>x.trim()).filter(Boolean)};
const REGLAS=[];(function abre(css,medio){for(let i=0;i<css.length;){const a=css.indexOf('{',i);if(a<0)break;let n=1,b=a+1;while(n&&b<css.length){n+=css[b]==='{'?1:css[b]==='}'?-1:0;b++}const cab=css.slice(i,a).split(';').pop().trim(),q=css.slice(a+1,b-1);i=b;
 if(cab.startsWith('@media'))abre(q,[...medio,cab.slice(6).trim()]);else if(cab[0]!=='@')for(const sel of parte(cab,','))REGLAS.push({sel,medio,pone:parte(q,';').map(d=>{const k=d.indexOf(':');return[d.slice(0,k).trim(),d.slice(k+1).trim()]})})}})([...PIEZAS,lee('pagina/panel.css')].join('\n').replace(/\/\*[^]*?\*\//g,''),[]);
const vale=(m,{ancho,equipo})=>parte(m,',').some(o=>o.split(/\s+and\s+/).every(c=>{const[,k,v]=/^\(([\w-]+):\s*([^)]+)\)$/.exec(c)||[];return k==='min-width'?ancho>=parseFloat(v):k==='max-width'?ancho<=parseFloat(v):k==='prefers-color-scheme'?v===(equipo==='oscuro'?'dark':'light'):false}));
// un elemento se escribe {de:'a', id:'red', clases:['x'], attrs:{…}, padre:otro}
const es=(s,e)=>{let r=s;const come=(re,f)=>{r=r.replace(re,(...m)=>f(...m)?'':'✗')};
 come(/:not\(\[([\w-]+)\]\)/g,(_,k)=>!(k in(e.attrs||{})));come(/:root/g,()=>e.de==='html');come(/\[([\w-]+)(?:="?([^"\]]*)"?)?\]/g,(_,k,v)=>k in(e.attrs||{})&&(v===undefined||e.attrs[k]===v));come(/#([\w-]+)/g,(_,i)=>e.id===i);come(/\.([\w-]+)/g,(_,c)=>(e.clases||[]).includes(c));return r===''||r==='*'||r===e.de};
const toca=(p,e)=>{const s=p.at(-1),q=p.slice(0,-2),u=p.at(-2);if(!es(s,e))return false;if(!q.length)return true;if(u==='>')return!!e.padre&&toca(q,e.padre);for(let a=e.padre;a;a=a.padre)if(toca(q,a))return true;return false};
const pasos=s=>s.replace(/\s*>\s*/g,' > ').split(/\s+/).reduce((r,x)=>(x==='>'?r.push('>'):(r.length&&r.at(-1)!=='>'&&r.push(' '),r.push(x)),r),[]);
const peso=s=>(s.match(/#[\w-]+/g)||[]).length*1e4+(s.match(/\.[\w-]+|\[[^\]]+\]|:root/g)||[]).length*100+(s.match(/(^|[\s>])[a-z]\w*/g)||[]).length;
// lo que queda puesto en el elemento (o en su ::before) con ese ancho y ese tema; tema '' es el del equipo
export function estilo(e,{ancho=390,tema='claro',equipo='claro',antes=false}={}){let raiz=e;while(raiz.padre)raiz=raiz.padre;if(raiz.de!=='html')raiz.padre={de:'html'};let html=e;while(html.padre)html=html.padre;html.attrs=tema?{'data-theme':tema==='oscuro'?'dark':'light'}:{};
 const junta=(x,ps)=>{const o={};for(const r of REGLAS){const s=r.sel.replace(/::before$/,'');if((s!==r.sel)!==ps||/:(?!root|not\(\[)|\+|~/.test(s)||!r.medio.every(m=>vale(m,{ancho,equipo}))||!toca(pasos(s),x))continue;const w=peso(s);for(const[k,v]of r.pone){const i=/!important$/.test(v)?1e6:0;if(!o[k]||w+i>=o[k].w)o[k]={w:w+i,v:v.replace(/\s*!important$/,'')}}}return o};
 const vars=junta(html,false),fin=v=>{for(let i=0;i<9&&/var\(/.test(v);i++)v=v.replace(/var\((--[\w-]+)\)/g,(_,k)=>vars[k]?.v??'✗');return v.toLowerCase()};
 return Object.fromEntries(Object.entries(junta(e,antes)).map(([k,{v}])=>[k,fin(v)]))}
// qué tan lejos están dos colores escritos en #hex: 0 es el mismo, 765 es negro contra blanco
export const lejos=(a,b)=>{const c=h=>{const x=/^#([\da-f]{3}|[\da-f]{6})$/.exec(h)?.[1];if(!x)throw Error('no es un color liso: '+h);return(x.length===3?[...x].map(q=>q+q):x.match(/../g)).map(q=>parseInt(q,16))},p=c(a),q=c(b);return p.reduce((s,v,i)=>s+Math.abs(v-q[i]),0)};
