// Catálogo das fichas do atlas para reconhecer estruturas num texto qualquer.
//
// Cada ficha entra com o nome, o latim, as formas entre parênteses e os
// sinônimos do banco; os acidentes (trocânter maior, forame magno...) entram
// apontando para a ficha a que pertencem, com peso menor. A busca no texto
// conta n-gramas de palavras normalizadas (sem acento, minúsculas), o que é
// rápido mesmo para centenas de páginas.

import { ESTRUTURAS, ESTRUTURA_POR_ID } from "../../data/estruturas";
import SINONIMOS from "../../questoes/data/sinonimos.json";
import { normalizar, distancia, variantes } from "../respostas";

// palavras soltas que não identificam uma estrutura sozinhas
const VAGAS = new Set(
  (
    "osso ossos nervo nervos arteria arterias veia veias musculo musculos face faces margem " +
    "corpo cabeca colo base apice parte partes ramo ramos raiz raizes tronco lobo lobos polo " +
    "seio forame processo tuberculo linha sulco fossa ligamento ligamentos glandula ducto canal " +
    "membrana camada nucleo area regiao plexo fascia bainha bolsa disco cavidade orgao orgaos " +
    "sistema tecido lado anterior posterior superior inferior medial lateral direito esquerdo " +
    "maior menor profundo superficial interno externo cordao trato via vias fibras centro " +
    "septo istmo hilo fundo asa espinha crista colunas coluna eixo arco"
  ).split(" "),
);
const MAX_N = 6;

let indice = null; // termo normalizado -> [{ id, peso }]
let primeiras = null; // primeira palavra de algum termo (filtra n-gramas)
let termosPorTamanho = null;

function adicionar(termo, id, peso) {
  const t = normalizar(termo);
  if (!t || t.length < 3) return;
  const palavras = t.split(" ");
  if (palavras.length > MAX_N) return;
  if (palavras.length === 1 && (VAGAS.has(t) || t.length < 4)) return;
  const lista = indice.get(t) || [];
  if (!lista.some((x) => x.id === id)) lista.push({ id, peso });
  indice.set(t, lista);
}

function montar() {
  if (indice) return;
  indice = new Map();
  for (const e of ESTRUTURAS) {
    for (const v of variantes(e.nome, e.latim)) adicionar(v, e.id, 1);
    for (const ac of e.acidentes || []) adicionar(ac.nome, e.id, 0.4);
  }
  // sinônimos clássicos (trompa de Falópio, líquor, Bertin...)
  for (const [apelido, alvo] of Object.entries(SINONIMOS)) {
    const destino = indice.get(normalizar(alvo));
    if (destino) for (const d of destino) adicionar(apelido, d.id, d.peso);
  }
  primeiras = new Set([...indice.keys()].map((t) => t.split(" ")[0]));
  termosPorTamanho = [...indice.keys()];
}

/**
 * Conta as estruturas citadas num texto.
 * Devolve Map id -> { pontos, termos: Map termo -> vezes }.
 */
export function reconhecer(texto, acumulado = new Map()) {
  montar();
  const tok = normalizar(texto).split(" ").filter(Boolean);
  for (let i = 0; i < tok.length; i++) {
    if (!primeiras.has(tok[i])) continue;
    // o termo mais longo que casar a partir desta palavra vence
    let achado = null;
    let fim = i;
    let gram = "";
    for (let n = 1; n <= MAX_N && i + n <= tok.length; n++) {
      gram = n === 1 ? tok[i] : gram + " " + tok[i + n - 1];
      if (indice.has(gram)) {
        achado = gram;
        fim = i + n - 1;
      }
    }
    if (!achado) continue;
    for (const { id, peso } of indice.get(achado)) {
      const r = acumulado.get(id) || { pontos: 0, termos: new Map() };
      r.pontos += peso;
      r.termos.set(achado, (r.termos.get(achado) || 0) + 1);
      acumulado.set(id, r);
    }
    i = fim;
  }
  return acumulado;
}

/** Procura fichas por um nome (exato, depois aproximado). */
export function buscar(termo, max = 8) {
  montar();
  const t = normalizar(termo);
  if (!t) return [];
  const saida = new Map();
  const juntar = (lista) => {
    for (const { id } of lista || [])
      if (!saida.has(id)) saida.set(id, ESTRUTURA_POR_ID[id]);
  };
  juntar(indice.get(t));
  if (saida.size < max) {
    // contém o termo
    for (const k of termosPorTamanho) {
      if (saida.size >= max) break;
      if (k.includes(t) && k.length - t.length < 25) juntar(indice.get(k));
    }
  }
  if (saida.size < max) {
    const tol = t.length <= 6 ? 1 : Math.max(2, Math.floor(t.length * 0.18));
    const perto = [];
    for (const k of termosPorTamanho) {
      if (Math.abs(k.length - t.length) > tol) continue;
      const d = distancia(k, t);
      if (d <= tol) perto.push([d, k]);
    }
    perto.sort((a, b) => a[0] - b[0]);
    for (const [, k] of perto) {
      if (saida.size >= max) break;
      juntar(indice.get(k));
    }
  }
  return [...saida.values()]
    .filter(Boolean)
    .slice(0, max)
    .map((e) => ({ id: e.id, nome: e.nome, sistema: e.sistema }));
}

/** Melhor ficha para um nome (ou null). */
export function idDoNome(nome) {
  return buscar(nome, 1)[0]?.id || null;
}

/**
 * Estruturas vizinhas das escolhidas (mesmo grupo, grupo-pai, filhas e,
 * para músculos e nervos, mesma região): candidatas a "pode cair também".
 */
export function vizinhos(ids, max = 160) {
  const escolhidos = new Set(ids);
  const pontos = new Map();
  const somar = (id, p) => {
    if (!id || escolhidos.has(id) || !ESTRUTURA_POR_ID[id]) return;
    pontos.set(id, (pontos.get(id) || 0) + p);
  };
  for (const id of ids) {
    const e = ESTRUTURA_POR_ID[id];
    if (!e) continue;
    somar(e.grupo, 2);
    for (const o of ESTRUTURAS) {
      if (o.grupo && o.grupo === e.grupo) somar(o.id, 1.5);
      if (o.grupo === e.id) somar(o.id, 2);
      if (
        ["muscular", "nervoso", "cardiovascular"].includes(e.sistema) &&
        o.sistema === e.sistema &&
        o.regiao &&
        o.regiao === e.regiao
      )
        somar(o.id, 0.5);
    }
  }
  return [...pontos.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, max)
    .map(([id]) => id);
}
