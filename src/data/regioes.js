// Regiões para estudo topográfico e camadas predefinidas do visualizador.

import { ESTRUTURAS } from "./estruturas";

/**
 * Regiões de estudo. "inclui" lista os valores do campo "regiao" das fichas
 * que pertencem a cada uma (uma ficha como "Tórax / Abdome" entra nas duas).
 */
export const REGIOES_ESTUDO = [
  { id: "cabeca", nome: "Cabeça", inclui: ["Cabeça", "Encéfalo"] },
  { id: "pescoco", nome: "Pescoço", inclui: ["Pescoço"] },
  { id: "torax", nome: "Tórax", inclui: ["Tórax"] },
  { id: "dorso", nome: "Dorso e coluna", inclui: ["Dorso", "Coluna vertebral"] },
  { id: "abdome", nome: "Abdome", inclui: ["Abdome"] },
  { id: "pelve", nome: "Pelve e períneo", inclui: ["Pelve", "Períneo"] },
  {
    id: "membro-superior",
    nome: "Membro superior",
    inclui: ["Membro superior", "Membros"],
  },
  {
    id: "membro-inferior",
    nome: "Membro inferior",
    inclui: ["Membro inferior", "Membros"],
  },
];

export const REGIAO_POR_ID = Object.fromEntries(REGIOES_ESTUDO.map((r) => [r.id, r]));

/** "Tórax / Abdome" -> ["Tórax", "Abdome"]; "Períneo (escroto)" -> ["Períneo"] */
function partesDaRegiao(texto) {
  return texto.split("/").map((p) => p.replace(/\(.*\)/, "").trim());
}

/** Estruturas de uma região de estudo. */
export function estruturasDaRegiao(id) {
  const regiao = REGIAO_POR_ID[id];
  if (!regiao) return [];
  return ESTRUTURAS.filter(
    (e) =>
      e.sistema !== "tegumentar" &&
      partesDaRegiao(e.regiao).some((p) => regiao.inclui.includes(p)),
  );
}

/** Camadas predefinidas: opacidade de cada sistema. */
export const CAMADAS = [
  { id: "esqueleto", nome: "Esqueleto", opacidade: { esqueletico: 1 } },
  {
    id: "articulacoes",
    nome: "Articulações",
    opacidade: { esqueletico: 0.5, articular: 1 },
  },
  { id: "musculos", nome: "Músculos", opacidade: { esqueletico: 1, muscular: 1 } },
  {
    id: "orgaos",
    nome: "Órgãos",
    opacidade: {
      esqueletico: 0.25,
      cardiovascular: 1,
      respiratorio: 1,
      digestorio: 1,
      urinario: 1,
      genital: 1, // vira "genital-feminino" quando o modelo é feminino
      endocrino: 1,
    },
  },
  { id: "neuro", nome: "Neuro", opacidade: { esqueletico: 0.18, nervoso: 1 } },
  { id: "vasos", nome: "Vasos", opacidade: { esqueletico: 0.25, cardiovascular: 1 } },
  {
    id: "pele",
    nome: "Pele",
    opacidade: {
      tegumentar: 0.35,
      esqueletico: 1,
      cardiovascular: 1,
      digestorio: 1,
      respiratorio: 1,
    },
  },
];
