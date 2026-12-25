// armar.mjs — junta las fuentes en lo que se publica: index.html y las letras.
//   node _panel/armar.mjs              escribe
//   node _panel/armar.mjs --comprobar  no escribe: avisa si lo publicado no es lo que sale de las fuentes (lo corre la prueba del repo)
// No usa internet ni nada instalado. Con las mismas fuentes da siempre el mismo resultado, letra por letra.
import fs from 'node:fs';import {createHash} from 'node:crypto';
import {sinPrograma} from './estatica.mjs';
const raiz=new URL('../',import.meta.url),lee=(...p)=>fs.readFileSync(new URL(p.join('/'),raiz)),txt=(...p)=>lee(...p).toString('utf8'),pag=n=>txt('_panel/pagina',n);
const huella=r=>createHash('sha256').update(lee(r)).digest('hex').slice(0,8),v=r=>`${r}?v=${huella(r)}`;
// Lo que es de la marca sale de _estandar/, que lo trae el estándar y lo cuida su lista de huellas. Pages no publica esa carpeta:
// los estilos, el dibujo del bichito y el logo van adentro de index.html, y las letras con sus licencias se copian a letra/ y fonts/.
const PZ='_estandar/estandar/piezas',copia={'fonts/LICENSE-InstrumentSans.txt':PZ+'/letra/LICENSE-_fontsource-variable_instrument-sans.txt','fonts/LICENSE-Onest.txt':PZ+'/letra/LICENSE-onest.txt'},letras=[];
const corta=b=>createHash('sha256').update(b).digest('hex').slice(0,8);
const delEstandar=n=>txt(PZ,n).replace(/url\(((?:\.\.\/)*[\w/-]*?([\w-]+\.woff2))\)/g,(_,r,n)=>{const de=PZ+'/'+r,a='letra/'+n;copia[a]=de;letras.push(a);return`url(${a}?v=${corta(lee(de))})`});
const css=[...['marca.css','piezas.css','bichito.css'].map(delEstandar),pag('panel.css')].join('\n');
const guion=s=>'<script>\n'+s.trim().replace(/<\/(script)/gi,'<\\/$1').replace(/<!--/g,'<\\!--')+'\n</script>';
const logo=txt(PZ,'logo.svg').trim(),muestra=JSON.parse(txt('_panel/muestra.json')),textos=JSON.parse(pag('textos.json'));
// La voz: voz-local.js va ANTES de ser.js (deja hablar sólo a las voces que están en el aparato); lo que arma las frases grabadas, después. Viajan adentro
// de la página: al prender la voz se pide un solo archivo, el banco. Su dirección lleva la huella: si se graba de nuevo, cambia sola
const ser=n=>txt('_estandar/ser',n+'.js'),GRABADA=['hilo','pixel','habla','voz-grabada'].map(ser).join('\n');
// La curva es la pieza del estándar, la misma del Portal: marca.js le da los nombres que espera y panel.js, los datos
const PIEZAS=[...['memoria','ayudas','marca'].map(n=>pag(n+'.js')),txt(PZ,'curva.js'),...['voz','bichito','panel','borde','lugar','pista','app','arranque','dibujo'].map(n=>pag(n+'.js'))].join('\n');
const html=`<!doctype html>
<!-- Este archivo lo arma _panel/armar.mjs con las fuentes de _panel/. No se edita a mano. -->
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="format-detection" content="telephone=no">
<meta name="robots" content="noindex">
<meta name="color-scheme" content="dark light">
<title>Kataribe Dashboard</title>
<link rel="icon" href="brand/favicon.svg" type="image/svg+xml">
<link rel="icon" href="brand/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="brand/icon-180.png">
<link rel="manifest" href="site.webmanifest">
<meta name="theme-color" content="#0D1311" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)">
${letras.filter(a=>!/cyrillic/.test(a)).map(a=>`<link rel="preload" href="${a}?v=${corta(lee(copia[a]))}" as="font" type="font/woff2" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${v('app/app.css')}">
<script src="${v('app/app.js')}" data-sitio="panel" data-sw="sw.js"></script>
<script>document.documentElement.className='js'</script>
<style>
${css.trim()}
</style>
</head>
<body class="con-barra">
<div id="sin">${sinPrograma(muestra,logo)}</div>
<div id="lienzo">${pag('panel.html').trim().replace(/\{\{logo\}\}/g,logo)}</div>
${guion('const TEXTOS='+JSON.stringify(textos)+';\n'+pag('textos.js'))}
${guion(txt('_panel/lecturas.js'))}
${guion(ser('voz-local'))}
${guion('window.__SIN_PANTALLA=true;\n'+ser('ser'))}
${guion(`const BANCO=${JSON.stringify(v('voz/es.bin'))};\n`+GRABADA)}
${guion(txt('_estandar/marca/bichito.js'))}
${guion(`(()=>{"use strict";
// Si el programa no puede arrancar en este aparato, queda a la vista la página sin programa
try{(()=>{
${PIEZAS}
})();document.getElementById('sin').remove()}catch(e){document.documentElement.className='';document.documentElement.removeAttribute('data-ka-entrada');document.getElementById('lienzo').remove();console.error(e)}
})()`)}
</body>
</html>
`;
if(/\{\{\w/.test(html.replace(/<script[\s\S]*?<\/script>/g,'')))throw new Error('quedó un hueco {{…}} sin llenar');
const sale={'index.html':html,...Object.fromEntries(Object.entries(copia).map(([a,de])=>[a,lee(de)]))};
if(process.argv.includes('--comprobar')){const mal=Object.entries(sale).filter(([f,s])=>!fs.existsSync(new URL(f,raiz))||!lee(f).equals(Buffer.from(s))).map(([f])=>f);if(mal.length){console.error('No es lo que sale de _panel/ y _estandar/: '+mal.join(', ')+'\nCorré: node _panel/armar.mjs');process.exit(1)}console.log(`Bien: ${Object.keys(sale).length} archivos iguales a lo que arman _panel/ y _estandar/`)}
else for(const[f,s]of Object.entries(sale)){fs.writeFileSync(new URL(f,raiz),s);console.log(f,(Buffer.byteLength(s)/1024).toFixed(0)+' KB')}
