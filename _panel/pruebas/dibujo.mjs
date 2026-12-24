// dibujo.mjs — que la página publicada traiga la pieza que dibuja al bichito, la prenda, y no dependa de ella. Sin dependencias: node _panel/pruebas/dibujo.mjs
// Corre los guiones que están adentro de index.html, no las fuentes: si la pieza no viaja en la página, se pone roja.
import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import{RAIZ}from'./mundo.mjs';
const html=fs.readFileSync(RAIZ+'/index.html','utf8'),guiones=[...html.matchAll(/<script>\n([\s\S]*?)\n<\/script>/g)].map(m=>m[1]),casos=[],caso=(n,f)=>casos.push([n,f]);
const iP=guiones.findIndex(s=>s.includes('const BichitoA=')),iU=guiones.findIndex(s=>s.includes('BichitoA.arranca()')),prende=/^\{const falla=[\s\S]*?catch\(e\)\{falla\(e\)\}\}$/m.exec(guiones[iU]||'')?.[0];
// un documento con las letras del bichito, y nada más
const mundo=()=>{const letras={style:{opacity:'0'}},dichos=[],S={$$:()=>[letras],console:{error:e=>dichos.push(String(e.message||e))},matchMedia:()=>({matches:false,addEventListener(){}}),IntersectionObserver:class{observe(){}},addEventListener(){},document:{hidden:false,addEventListener(){}}};vm.createContext(S);return{S,letras,dichos,corre:s=>vm.runInContext(s,S)}};
const pieza=v=>({arranca:()=>[v]});

caso('la página trae la pieza, y antes del programa que la prende',()=>{assert.ok(iP>=0,'la pieza no está en index.html');assert.ok(iU>=0&&prende,'nadie la prende');assert.ok(iP<iU,'la pieza va después de quien la usa')});
caso('la pieza carga sola y dibuja: cuerpo, ojos y cara',()=>{const m=mundo();m.corre(guiones[iP]);assert.equal(m.corre('typeof BichitoA.arranca'),'function');const d=m.corre("BichitoA.plano({ojos:'abiertos',largos:[1,1,1,1],nudos:[1,1,1,1]})");assert.match(d,/<svg/);assert.ok((d.match(/<path/g)||[]).length>3)});
caso('sin la pieza quedan las letras y el programa sigue',()=>{const m=mundo();m.corre(prende);assert.equal(m.letras.style.opacity,'');assert.equal(m.dichos.length,1)});
caso('si no puede arrancar quedan las letras y el programa sigue',()=>{const m=mundo();m.S.BichitoA={arranca(){throw Error('x')}};m.corre(prende);assert.equal(m.letras.style.opacity,'');assert.deepEqual(m.dichos,['x'])});
caso('si se rompe dibujando, se la saca y vuelven las letras',()=>{const m=mundo();let sacada=0;const v={_late(){throw Error('y')},quita(){sacada++}};m.S.BichitoA=pieza(v);m.corre(prende);assert.equal(m.letras.style.opacity,'0');v._late(16);assert.equal(sacada,1);assert.equal(m.letras.style.opacity,'')});
caso('si anda, no se la toca',()=>{const m=mundo();let ms=0,sacada=0;const v={_late(t){ms=t},quita(){sacada++}};m.S.BichitoA=pieza(v);m.corre(prende);v._late(16);assert.equal(ms,16);assert.equal(sacada,0);assert.equal(m.letras.style.opacity,'0');assert.equal(m.dichos.length,0)});
caso('la pieza de verdad tiene el cuadro que se vigila',()=>{const m=mundo();m.corre(guiones[iP]);assert.equal(m.corre('typeof BichitoA.Vivo.prototype._late'),'function');assert.equal(m.corre('typeof BichitoA.Vivo.prototype.quita'),'function')});

let mal=0;for(const[n,f]of casos)try{await f();console.log('bien  '+n)}catch(e){mal++;console.log('MAL   '+n+'\n      '+String(e.message).split('\n')[0].slice(0,300))}
console.log(`${casos.length-mal} de ${casos.length} casos bien`);process.exitCode=mal?1:0;
