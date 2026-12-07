// Dados e constantes usados em todo o app.

import questoesBanco from "../data/questoes.json";
import questoesNovas from "../data/questoes-novas.json";
import questoesAtlas from "../data/questoes-atlas.json";
import sistemas from "../data/sistemas.json";
import regioes from "../data/regioes.json";
import atlas from "../data/atlas.json";
import sinonimos from "../data/sinonimos.json";
import questoesRoteiro from "../data/questoes-roteiro.json";
import { modoRoteiroLigado } from "../../lib/modoRoteiro";

/** Origem de cada questão: banco original, novas curadas ou geradas das fichas do atlas. */
export const ORIGENS = {
  banco: "Banco original",
  novas: "Novas questões",
  atlas: "Geradas das fichas do atlas",
  // as questões do roteiro só existem no site com o código secreto ligado
  ...(modoRoteiroLigado() ? { roteiro: "Roteiro prático" } : {}),
};

const doRoteiro = questoesRoteiro.map((q) => ({ ...q, origem: "roteiro" }));

/** No modo roteiro (código secreto) só entram as questões do roteiro prático. */
export const Q = modoRoteiroLigado()
  ? doRoteiro
  : [
      ...questoesBanco.map((q) => ({ ...q, origem: "banco" })),
      ...questoesNovas.map((q) => ({ ...q, origem: "novas" })),
      ...questoesAtlas.map((q) => ({ ...q, origem: "atlas" })),
    ];
export const SYSTEMS = sistemas;
export const REGIONS = regioes;
export const ATLAS = atlas;
export const SYN = sinonimos;

/** Acesso rápido a uma questão pelo id. */
export const byId = Object.fromEntries(Q.map((q) => [q.id, q]));

/** Letras das alternativas e algarismos romanos dos itens V/F. */
export const LETRAS = "abcde";
export const ROMANOS = ["I", "II", "III", "IV", "V"];

/** Nomes dos níveis de dificuldade (índice 1 a 5). */
export const NIVEIS = [
  "",
  "Introdução",
  "Básico",
  "Intermediário",
  "Avançado",
  "Especialista",
];

export const ICONES = {
  "Sistema Esquelético": "🦴",
  "Sistema Articular": "🔗",
  "Sistema Muscular": "💪",
  "Sistema Nervoso": "🧠",
  "Sistema Cardiovascular": "🫀",
  "Sistema Respiratório": "🫁",
  "Sistema Digestório": "🍽️",
  "Sistema Urinário": "💧",
  "Sistema Genital": "⚥",
  "Sistema Tegumentar": "✋",
  "Sistema Endócrino": "🧪",
  "Sistema Linfático e Imunológico": "🛡️",
};

/** Todos os tipos de questão existentes, em ordem alfabética. */
export const TIPOS = [...new Set(Q.map((q) => q.sub))].sort();

/** Um dia em milissegundos. */
export const DIA = 864e5;

/** Sistemas que têm pelo menos uma questão. */
export const SISTEMAS_COM_QUESTOES = SYSTEMS.filter((s) => Q.some((q) => q.s === s));
