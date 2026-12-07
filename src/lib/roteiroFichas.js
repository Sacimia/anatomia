// Fichas e acidentes do roteiro prático, para filtrar as ferramentas de estudo
// quando o modo roteiro (código secreto) está ligado.

import ROTEIRO from "../data/roteiro.json";
import { ESTRUTURA_POR_ID } from "../data/estruturas";

/** Itens do roteiro por ficha: id -> quantidade. */
export const ITENS_POR_FICHA = {};
/** Pares "ficha|acidente" citados no roteiro. */
export const ACIDENTES_DO_ROTEIRO = new Set();
for (const s of ROTEIRO.sistemas)
  for (const g of s.grupos)
    for (const i of g.itens) {
      if (!i.f) continue;
      ITENS_POR_FICHA[i.f] = (ITENS_POR_FICHA[i.f] || 0) + 1;
      if (i.a) ACIDENTES_DO_ROTEIRO.add(`${i.f}|${i.a}`);
    }

/**
 * Fichas que contam como "do roteiro": as citadas, as peças de um grupo citado
 * e as peças que uma ficha citada acende no 3D (ex.: iliopsoas → ilíaco, psoas).
 */
export const FICHAS_DO_ROTEIRO = new Set(Object.keys(ITENS_POR_FICHA));
for (const id of Object.keys(ITENS_POR_FICHA)) {
  const e = ESTRUTURA_POR_ID[id];
  if (!e) continue;
  for (const f of e.filhos || []) FICHAS_DO_ROTEIRO.add(f);
  if ((e.nos || []).length <= 40) for (const n of e.nos || []) FICHAS_DO_ROTEIRO.add(n);
}

export const estaNoRoteiro = (e) =>
  FICHAS_DO_ROTEIRO.has(e.id) || (e.grupo && FICHAS_DO_ROTEIRO.has(e.grupo));

/** Plano de prova (formato da página Prova) montado com as fichas do roteiro. */
export function planoDoRoteiro() {
  const itens = Object.entries(ITENS_POR_FICHA)
    .filter(([id]) => ESTRUTURA_POR_ID[id])
    .sort((a, b) => b[1] - a[1])
    .map(([id, n]) => ({
      id,
      chance: n >= 5 ? "alta" : n >= 2 ? "media" : "baixa",
      motivo: `${n} item(ns) no roteiro prático.`,
      origem: "material",
      vezes: n,
    }));
  return {
    itens,
    resumo:
      "Plano montado com o roteiro prático da disciplina: quanto mais itens a estrutura tem no roteiro, maior a prioridade.",
    roteiro: [],
    comIA: false,
    criado: new Date().toISOString(),
  };
}
