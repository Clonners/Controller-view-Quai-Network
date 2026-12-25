# Las fuentes del Panel

`index.html` sale de esta carpeta y de `_estandar/`. No se edita a mano.

```
node _panel/armar.mjs                arma los siete archivos: la página, las cuatro letras y dos licencias
node _panel/armar.mjs --comprobar    no escribe: falla si lo publicado no es lo que sale de acá (lo corre la prueba del repo)
node _panel/grabar-muestra.mjs       vuelve a grabar los datos de la página sin programa; después, armar
```

No hace falta instalar nada ni tener internet para armar. Con las mismas fuentes sale siempre lo mismo, letra por letra.

| Dónde | Qué |
|---|---|
| `lecturas.js` | las lecturas y las cuentas; no toca la pantalla |
| `pagina/panel.html`, `pagina/panel.css` | el armado, y lo que el estándar no trae: cómo se acomoda esta página |
| `pagina/textos.{js,json}` | todo lo que dice, en seis idiomas |
| `pagina/panel.js` | escribe los datos en la página |
| `pagina/{bichito,borde,lugar,pista}.js` | el bichito: cómo es, dónde está, qué explica |
| `pagina/dibujo.js` | prende el dibujo del bichito encima de sus letras; si falla, quedan las letras |
| `pagina/voz.js` | qué voz habla y qué no se dice nunca (direcciones, correos, números tapados). El parlante se ve sólo en los idiomas de `CON_VOZ` (`pagina/memoria.js`), hoy `es`. `VOZ`, al lado, elige `grabada` o `aparato`; con `aparato` el banco no se pide nunca |
| `pagina/{memoria,ayudas,app,arranque}.js` | lo que recuerda el aparato, las ayudas, la app instalada y el arranque |
| `estatica.mjs`, `muestra.json` | la página sin programa |
| `pruebas/cambio-y-filas.mjs` | la línea de cambio bajo el precio, las filas que se tocan enteras, los tres botones de arriba (idioma, luz y voz), que el bichito calle si nadie le habló y que la página dé una sola respuesta sin lectura; se corre igual |
| `pruebas/curva.mjs` | que la curva sea la pieza del estándar sin copiarla, con su verde y su rojo en «Un día» y «7 días», que se toque y se arrastre, que «tocame» quede debajo del bichito sin pisarla y que un número marcado no cambie de signo; se corre igual |
| `pruebas/curva-neutra.mjs` | que el tramo justo en el precio de salida vaya en tinta neutra, sin color encima, también en la punta; que lo que está apenas arriba o apenas abajo vaya entero de un solo color, el de su signo; cada número una sola vez; la pastilla con su signo y su color, o neutra sin cambio; que tejido, toque, arrastre y teclado sigan igual, y que nadie reciba la curva nueva con el estilo viejo; se corre igual |
| `pruebas/arreglos.mjs` | defectos vistos en la página puesta, uno por caso: el salto con el saludo abierto, el monto vacío, los números de la curva, el nudo de la barra, la explicación del fondo, la sección que marca el menú, la lista de idiomas, «sin datos» a la vez y los dólares como en el Portal |
| `pruebas/cajas-y-orden.mjs` | las dos cajas de «Cambiar» y las cinco columnas, el orden de las secciones con y sin nodo propio, el nudo de «estás acá» y que no tenga el color del punto de la red, los dólares y los renglones del recibo, y las barras de «Dos maneras»; se corre igual |
| `pruebas/dibujo.mjs` | que la página traiga la pieza que dibuja al bichito y la prenda, y que si falta o falla queden las letras; se corre igual |
| `pruebas/voz.mjs` | cuándo se pide el banco de la voz, qué voz habla, qué no se dice nunca y el parlante; se corre igual |
| `pruebas/cobertura-voz.mjs` | qué frases en castellano salen enteras con la voz grabada y qué palabras faltan, y `SIN_GRABAR`, la lista de las que dice el aparato con su motivo (hoy vacía). `voz.mjs` lo usa: un texto sin tomas y fuera de la lista da rojo. `node _panel/pruebas/cobertura-voz.mjs . --frases` las lista |
| `pruebas/estilo.mjs` | qué color y qué medida le tocan a cada cosa según las hojas de la página, a un ancho y de día o de noche; lo usan `cajas-y-orden.mjs` y `arreglos.mjs` |
| `pruebas/mundo.mjs` | el documento mínimo y la red inventada que usan las pruebas |
| `pruebas/red-y-mineria.mjs` | qué muestran «La red» y «Minería» con datos, sin datos, con la red frenada y sin mineros; se corre con `node`, sin instalar nada |
| `pruebas/titulos.mjs` | la noticia que abre cada bloque: que diga lo mismo que las filas y que el bichito, y que no afirme nada sin lectura |

## Lo que viene del estándar de la marca: no se cambia acá

`armar.mjs` lo toma de `_estandar/` y lo mete en la página:

| Dónde | Qué |
|---|---|
| `_estandar/estandar/piezas/{marca,piezas,bichito}.css` | colores, letras, medidas y el aspecto de cada pieza |
| `_estandar/estandar/piezas/letra/` | las letras; `armar.mjs` las copia a `letra/` y a `fonts/` |
| `_estandar/estandar/piezas/logo.svg` | el logo |
| `_estandar/ser/ser.js` | las letras y la voz del bichito |
| `_estandar/ser/{hilo,pixel,habla,voz-grabada}.js`, `voz/es.bin` | la voz grabada: cómo se arma cada frase, y el banco propio del Panel, sólo con las tomas de sus frases (el del Portal es otro) |
| `_estandar/marca/bichito.js` | el dibujo del bichito, encima de las letras |

Todo eso está en `_estandar/huellas.sha256`. Si algo tiene que cambiar, cambia en el estándar y vuelve con su lista nueva;
después se corre `armar.mjs`. Son dos controles y van juntos: `estandar-igual` mira que `_estandar/` sea el del estándar, y
`armar.mjs --comprobar`, que lo publicado salga de ahí.

`panel.css` va después de las hojas del estándar. Ahí va sólo lo propio de esta página; un color o una pieza nueva, no.

El estándar trae también el programa de sus piezas (`textos.js`, `ayudas.js`, `curva.js`, `bichito.js`, `voz-local.js`). De
ésos esta página usa `curva.js` (la misma curva del Portal, con el puente `pagina/marca.js`) y `voz-local.js`; para el resto tiene el suyo en `pagina/`, que hace más cosas (el camino del bichito).

# Los datos, separados del dibujo

`lecturas.js` hace las lecturas y las cuentas del Panel. No toca la pantalla, no escribe textos y no guarda nada.
Es un guion clásico: se pega antes del que dibuja y deja un solo nombre, `Lecturas`.

```js
const L=Lecturas.crear({visita:Lecturas.visitaDe(memoria)}); // memoria: lo guardado en kataribe.ser.v5.panel5, leído ANTES de anotar esta visita
L.alCambiar((que,nuevo,D)=>pinta());                         // que: red, dex, usd, historia, nodo, saldo o conexion
L.arranca();                                                 // L.para() corta todo
```

- `L.D` es siempre el mismo objeto: `X.mundo=L.D`. Antes de dibujar por reloj, `L.alDia()`: hay datos que vencen solos (el dólar a los 15 minutos).
- `L.cuentas(dias)` da los números con los nombres de siempre (`dex.precio`, `dex.d24`, `v100.costo`, `zona.media`, `red.salud`…). Los cambios y las partes van en %, los tiempos en segundos. Conviene usar éstos y no volver a calcular en el dibujo.
- `L.fuentes()` da por cada fuente `{id, de, est, leido, edad (s), fallas, error:{que,t}|null}`. El error va aparte: puede haber error y todavía un dato bueno, con su edad.
- `est`: `lee` (todavía no llegó), `ok`, `viejo` (falló, queda lo último), `no` (no hay). El precio pasa a `no` en la tercera falla seguida; al abrir, sin ningún dato todavía, un tropiezo que se va a reintentar sigue en `lee`.
- `L.cambiar('qi'|'quai',cantidad)`; `L.buscarMinero(texto)` y `L.minero()` (`gan`: lee, ok, falla); `L.verNodo(direccion)` contesta `pide`, `mal` o `casa`; `L.volverKata()`; `L.paraRecordar()` da lo que hay que anotar en la memoria.

## Lo que falta es null

Nunca NaN, undefined ni un cero inventado. El dibujo tiene que mirar null antes de escribir, sobre todo en: `usd.quai`, `red.qiQuai`, `dex.n24`, `dex.vol24`, `nodo.*.desde`, `altura`, `bloques`, `gente[].bl`, `gente[].gan`, el tercer dato de `algo` y los minutos de `ult`.

## De dónde sale lo que se presta a confusión

- Lo ganado (`gan`) se lee sólo para la dirección buscada. En los demás mineros va en null.
- El último share de cada minero es `gente[].visto`; el del nodo entero, `cuentas()['min.ult']`.
- El nodo de Kataribe se lee por el puente público: `nodo.kata.via` lo dice.
- Se lee un nodo por vez: con un nodo propio puesto, `nodo.kata` queda en `lee`.
- La salud de la red, el cambio de un día y el máximo y el mínimo salen de `cuentas()`; «cambió hace», de `dex.ult`. El dibujo no los vuelve a calcular.

## Diferencias a propósito con la página anterior

- Los pedidos al RPC se cortan a los 10 s; antes no tenían límite y uno colgado deja el dato viejo como si fuera de ahora.
- Si el RPC contesta un error en vez del número de bloque, cuenta como falla; antes pasaba por lectura buena.
- Si el nodo no manda los conectados, va null; antes se mostraba 0.
- Con la pestaña escondida la red no se consulta nunca; antes sí, mientras sonaba la voz.

## Lo normal (`NORMAL`)

Son los números con que la página dice «anda lenta», «está frenada», «quieto» y «movido». No se eligen: se miden, y va la fecha.

| Número | Principio | 15/11/2026 | 23/12/2026 |
|---|---|---|---|
| `paso` | espera media de 6.000 bloques seguidos | 5,17 s | 7,40 s |
| `lenta` | espera que a este paso pasa menos de una vez por día | 9,72 veces | 9,37 veces (69 s) |
| `frenada` | espera que pasaría menos de una vez por año | 15,62 veces | 15,27 veces (113 s) |
| `lento30` | treinta bloques seguidos así de lentos, menos de una vez por día | 1,86 veces | 1,84 veces |
| `quieto` | menos cambios en 24 horas que en tres de cada cuatro días de los últimos 60 | 12 | 8 |
| `movido` | más cambios en 24 horas que en tres de cada cuatro días de los últimos 60 | 204 | 63 |

El paso viene cambiando: el 23/12 el promedio de 48 días era 5,53 s, el de una semana 6,93 s y el de las últimas 12 horas 7,40 s.
Conviene volver a medir cada tanto.
