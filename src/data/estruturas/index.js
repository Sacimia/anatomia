// Junta as fichas de todos os sistemas numa lista única e resolve as ligações
// com o modelo 3D.
//
// Três tipos de ficha:
//   estrutura   tem malha própria no modelo (id = nome do nó no GLB)
//   grupo       conjunto de estruturas (ex.: vértebras torácicas); membros são
//               as fichas cujo campo "grupo" aponta para ele
//   articulacao lista em "ossos" as estruturas (ou grupos) que a formam
//
// Uma ficha sem malha pode indicar em "referencia" o osso vizinho a destacar.

import esqueletico from "./esqueletico";
import muscular from "./muscular";
import nervoso from "./nervoso";
import cardiovascular from "./cardiovascular";
import { respiratorio, digestorio, endocrino, tegumentar } from "./visceras";
import {
  esqueleticoExtra,
  muscularExtra,
  nervosoExtra,
  tegumentarExtra,
} from "./ampliacao";
import musculosNovos, { organizarMusculos, FIXACOES } from "./musculos";
import urinarioNovo from "./urogenital/urinario";
import genitalMasculino from "./urogenital/genital-masculino";
import genitalFeminino from "./urogenital/genital-feminino";
import { organizarNervoso } from "./nervoso-completo";
import { organizarArticular } from "./articular";
import { organizarCardiovascular } from "./cardiovascular-completo";
import { organizarRespiratorio, organizarDigestorio, organizarEndocrino } from "./orgaos";
import ladosDoModelo from "../lados.json";
import extrasRoteiro from "./roteiro.json";
import { fichasDaOrelha, ajustesDaOrelha } from "./orelha";

/** Peças reais do esqueleto que passam a ser mostradas pelo sistema articular. */
const DO_ARTICULAR = new Set([
  "discos-intervertebrais",
  "membranas-interosseas",
  "ligamento-plantar-longo",
]);
const ossos = [...esqueletico, ...esqueleticoExtra];

const POR_SISTEMA = {
  esqueletico: ossos.filter((e) => !DO_ARTICULAR.has(e.id)),
  articular: organizarArticular(ossos.filter((e) => DO_ARTICULAR.has(e.id))),
  muscular: organizarMusculos([...musculosNovos, ...muscular, ...muscularExtra]),
  nervoso: organizarNervoso([...nervoso, ...nervosoExtra]),
  cardiovascular: organizarCardiovascular(cardiovascular),
  respiratorio: organizarRespiratorio(respiratorio),
  digestorio: organizarDigestorio(digestorio),
  urinario: urinarioNovo,
  genital: genitalMasculino,
  "genital-feminino": genitalFeminino,
  endocrino: organizarEndocrino(endocrino),
  tegumentar: [...tegumentar, ...tegumentarExtra],
};

const brutas = [
  ...Object.entries(POR_SISTEMA).flatMap(([sistema, lista]) =>
    lista.map((e) => ({ ...e, sistema, tipo: e.tipo || "estrutura" })),
  ),
  // fichas novas do roteiro prático (o campo "partes" diz o que acende no 3D)
  ...extrasRoteiro.fichas.map((e) => ({ ...e, tipo: e.tipo || "estrutura" })),
  // orelha externa, média e interna (esquema em components/EsquemaOrelha.jsx)
  ...fichasDaOrelha.map((e) => ({ ...e, tipo: e.tipo || "estrutura" })),
];
for (const e of brutas) if (ajustesDaOrelha[e.id]) Object.assign(e, ajustesDaOrelha[e.id]);

// acidentes e partes do roteiro prático que faltavam nas fichas existentes
for (const e of brutas) {
  const extras = extrasRoteiro.acidentes[e.id];
  if (extras) e.acidentes = [...(e.acidentes || []), ...extras];
}

const porId = Object.fromEntries(brutas.map((e) => [e.id, e]));

/** Filhos diretos de cada grupo (fichas cujo "grupo" aponta para ele). */
const FILHOS = {};
for (const e of brutas) {
  if (e.grupo) (FILHOS[e.grupo] = FILHOS[e.grupo] || []).push(e.id);
}

/** Ids com malha no modelo 3D que uma ficha representa (recursivo). */
function nosDe(id, visitados = new Set()) {
  if (visitados.has(id)) return [];
  visitados.add(id);
  if (ladosDoModelo[id]) return [id];
  const e = porId[id];
  if (!e) return [];
  // articulação: os ossos que a formam + as suas peças (cápsula, ligamentos...)
  const partes =
    e.tipo === "articulacao"
      ? [...e.ossos, ...(FILHOS[id] || [])]
      : [...(FILHOS[id] || []), ...(e.partes || [])];
  const nos = [...new Set(partes.flatMap((p) => nosDe(p, visitados)))];
  // ossos sem malha (cóccix, ossículos) mostram o osso vizinho de referência
  if (!nos.length && e.referencia) return nosDe(e.referencia, new Set());
  return nos;
}

/** Todas as fichas, com sistema, tipo, lados e ligações resolvidas. */
export const ESTRUTURAS = brutas.map((e) => {
  const temModelo = Boolean(ladosDoModelo[e.id]);
  const nos = nosDe(e.id);
  const lados = temModelo
    ? ladosDoModelo[e.id]
    : [...new Set(nos.flatMap((n) => ladosDoModelo[n] || []))].sort();
  return {
    ...e,
    temModelo,
    nos, // estruturas 3D que acendem quando esta ficha é selecionada
    lados, // ex.: ["D", "E"] para estruturas pares
    filhos: FILHOS[e.id] || [],
    fixacoes: FIXACOES[e.id] || null, // ossos de origem e inserção (músculos)
  };
});

export const ESTRUTURA_POR_ID = Object.fromEntries(ESTRUTURAS.map((e) => [e.id, e]));

/** Ids de nós 3D que uma ficha acende (para seleção e enquadramento). */
export function nosDaFicha(id) {
  return ESTRUTURA_POR_ID[id]?.nos || [id];
}
