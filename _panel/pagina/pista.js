// pista.js — que se note que al bichito se lo puede tocar. Una palabra chica debajo de él; se va para siempre la primera vez que lo tocás.
if(!MEM.pagina.tocado){const p=document.createElement('span');p.id='tocame';p.textContent=T('b.toca');p.setAttribute('aria-hidden','true');p.hidden=true;B.capa.append(p);let q=0,n=0,ult='',lug=null;
 // Debajo de él está la curva: la palabra baja hasta pasar la línea y su relleno en todo su ancho, y si ahí hay un número, también lo pasa
 const bajo=(x,w,y)=>{const g=Curva._g,r=G.getBoundingClientRect();if(!g||!r.width||y<r.top||y>r.bottom)return y;let m=g.alt(g.ml);for(let i=x-2;i<=x+w+2;i++)m=Math.max(m,g.alt(i-r.left));return Math.max(y,r.top+m+Curva.radio+1)};
 // sólo se escribe en un hueco: si pisaría un texto, un botón o la curva, no se muestra
 const libre=(x,y,w,h)=>{
  if(x<4||x+w>document.documentElement.clientWidth-10)return false;
  const toca=r=>r.width&&r.left<x+w+2&&r.right>x-2&&r.top<y+h&&r.bottom>y+1;
  if($$('main button,main input,main a').some(e=>!B.capa.contains(e)&&toca(e.getBoundingClientRect())))return false;
  if($$('main .recibo,main .banda').some(e=>{const r=e.getBoundingClientRect();return toca(r)&&!(r.left<=x&&r.right>=x+w&&r.top<=y&&r.bottom>=y+h)}))return false;
  const g=G.getBoundingClientRect();if(toca(g)&&y<bajo(x,w,g.top))return false;
  const t=document.createTreeWalker($('main')||document.body,4);
  for(let o=t.nextNode();o;o=t.nextNode()){if(!o.data.trim()||B.capa.contains(o)||o.parentElement.closest('.sr'))continue;const g=document.createRange();g.selectNodeContents(o);if([...g.getClientRects()].some(toca))return false}
  return true};
 let ya=false;const listo=()=>{ya=true;MEM.pagina.tocado=1;guarda();p.remove()};B.boton.addEventListener('click',listo);
 ALID.push(()=>{p.textContent=T('b.toca');ult=''});
 const mira=()=>{if(ya)return p.remove();const b=B.pos,ok=b&&!B.fijo&&!B.hueco()&&!B.viaje&&!B.anda;q=ok?q+1:0;p.hidden=q<30;
  if(ok&&!p.hidden){const w=p.offsetWidth||44,h=p.offsetHeight||18,r=B.boton.getBoundingClientRect(),cw=document.documentElement.clientWidth;n++;const k=[r.left,r.top,cw].map(Math.round).join();
   if(k!==ult||n%30===0){ult=k;const m=r.top+r.height/2-8,g=B.atado?G.getBoundingClientRect().left+Curva._g.fin.x+Curva.radio:cw-12,ax=Math.min(r.left+(r.width-w)/2,g-w),ay=bajo(ax,w,r.bottom+2),abajo=[ay,...$$('#graf text').map(e=>e.getBoundingClientRect().bottom+1).filter(y=>y>ay).sort((a,b)=>a-b)].map(y=>[ax,y]),der=[r.right+8,m],izq=[r.left-w-8,m];
    lug=[...abajo,der,izq].find(([x,y])=>libre(x,y,w,h))||null}
   p.style.visibility=lug?'':'hidden';if(lug)p.style.transform=`translate(${lug[0]+scrollX}px,${lug[1]+scrollY}px)`}
  requestAnimationFrame(mira)};
 requestAnimationFrame(mira)}
