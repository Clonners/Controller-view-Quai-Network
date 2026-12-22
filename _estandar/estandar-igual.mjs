// Igual al estándar: cada archivo de la lista de huellas (huellas.sha256, en esta misma carpeta) tiene los bytes del
// estándar de la marca. La lista y esta prueba las escribe el estándar; no se editan a mano en este repo: si un archivo
// de la lista tiene que cambiar, cambia en el estándar y vuelve con su lista nueva.
//
//   node <esta carpeta>/estandar-igual.mjs     sale 0 si todo es igual; 1 y qué difiere si no
//
// También se importa: comprobar(raiz) da la lista de lo que difiere (vacía si todo es igual).
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const CARPETA = dirname(fileURLToPath(import.meta.url));
const LISTA = "huellas.sha256";
const LINEA = /^([0-9a-f]{64}) {2}([^\s].*)$/;

export function comprobar(raiz = resolve(CARPETA, "..")) {
  const lista = join(raiz, basename(CARPETA), LISTA);
  if (!existsSync(lista)) return [`falta la lista de huellas ${LISTA}`];
  const lineas = readFileSync(lista, "utf8").split("\n");
  if (lineas.pop() !== "") return [`${LISTA}: no termina en salto de línea`];
  if (!lineas.length) return [`${LISTA}: está vacía`];
  const mal = [];
  const vistos = new Set();
  for (const linea of lineas) {
    const m = LINEA.exec(linea);
    if (!m) { mal.push(`${LISTA}: línea que no es «sha256  camino»: ${JSON.stringify(linea)}`); continue; }
    const [, huella, camino] = m;
    if (camino.startsWith("/") || camino.split("/").some((p) => p === "" || p === "." || p === "..")) {
      mal.push(`${LISTA}: camino fuera del repo: ${camino}`); continue;
    }
    if (vistos.has(camino)) { mal.push(`${LISTA}: camino repetido: ${camino}`); continue; }
    vistos.add(camino);
    const archivo = join(raiz, ...camino.split("/"));
    if (!existsSync(archivo) || !statSync(archivo).isFile()) { mal.push(`falta ${camino}`); continue; }
    if (createHash("sha256").update(readFileSync(archivo)).digest("hex") !== huella) {
      mal.push(`${camino} no tiene los bytes del estándar`);
    }
  }
  return mal;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const mal = comprobar();
  for (const m of mal) console.error(m);
  console.log(mal.length ? `igual al estándar: NO (${mal.length})` : "igual al estándar: sí");
  process.exit(mal.length ? 1 : 0);
}
