// Plano de prova: guardado no navegador, montado a partir da análise local e
// (quando houver) da IA; escolhe as questões do banco para treinar.

import QUESTOES_POR_FICHA from "../../data/questoes-por-ficha.json";
import { ESTRUTURA_POR_ID } from "../../data/estruturas";
import { vizinhos } from "./catalogo";

const CHAVE = "atlas-prova-v1";

export function carregarProva() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) || null;
  } catch {
    return null;
  }
}

export function salvarProva(p) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(p));
  } catch {
    /* armazenamento cheio ou bloqueado: o plano vale só nesta visita */
  }
}

export function apagarProva() {
  try {
    localStorage.removeItem(CHAVE);
  } catch {
    /* nada a fazer */
  }
}

/** Estado vazio da análise acumulada. */
export function novaAnalise() {
  return {
    arquivos: [], // { nome, tamanho, paginas, imagens, tipo }
    contagem: {}, // id -> pontos (texto do material)
    termos: {}, // id -> termo mais citado
    temas: {}, // nome normalizado -> { nome, enfase, vezes }
    pistas: [],
    observacoes: "",
  };
}

const PESO_CHANCE = { alta: 3, media: 2, baixa: 1 };

/** Classifica pela frequência quando não há IA. */
function chancePorFrequencia(pontos, maximo) {
  const r = pontos / maximo;
  return r > 0.35 ? "alta" : r > 0.12 ? "media" : "baixa";
}

/**
 * Plano final: itens do material (com chance) e complementares.
 * ia: resultado de sintetizar() ou null.
 */
export function montarPlano(analise, ia) {
  const citadas = Object.entries(analise.contagem)
    .filter(([id]) => ESTRUTURA_POR_ID[id])
    .sort((a, b) => b[1] - a[1]);
  const maximo = citadas[0]?.[1] || 1;
  const vezes = Object.fromEntries(citadas);
  const itens = [];
  const usados = new Set();
  if (ia?.prioridades?.length) {
    for (const p of ia.prioridades) {
      if (usados.has(p.id)) continue;
      usados.add(p.id);
      itens.push({ ...p, origem: "material", vezes: Math.round(vezes[p.id] || 0) });
    }
  }
  // o que a IA não classificou entra pela frequência (até 80 itens)
  for (const [id, pontos] of citadas) {
    if (itens.length >= 80) break;
    if (usados.has(id) || pontos < 1) continue;
    usados.add(id);
    itens.push({
      id,
      chance: chancePorFrequencia(pontos, maximo),
      motivo: ia
        ? "Aparece no material."
        : `Citado ${Math.round(pontos)} vez(es) no material.`,
      origem: "material",
      vezes: Math.round(pontos),
    });
  }
  let complementares = (ia?.complementares || []).filter((c) => !usados.has(c.id));
  if (!complementares.length) {
    complementares = vizinhos(
      itens.slice(0, 40).map((i) => i.id),
      20,
    ).map((id) => ({
      id,
      motivo: "Vizinha das estruturas do material (mesmo grupo ou região).",
    }));
  }
  for (const c of complementares) {
    if (usados.has(c.id)) continue;
    usados.add(c.id);
    itens.push({
      id: c.id,
      chance: "baixa",
      motivo: c.motivo,
      origem: "complemento",
      vezes: 0,
    });
  }
  return {
    itens,
    resumo:
      ia?.resumo ||
      "Plano montado pela frequência com que cada estrutura aparece no material, mais as estruturas vizinhas.",
    roteiro: ia?.roteiro || [],
    comIA: !!ia,
    criado: new Date().toISOString(),
  };
}

function embaralhar(xs) {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Sorteia questões do banco proporcionalmente à chance de cada estrutura.
 * opcoes: { n, complementos (bool), chances: Set }
 */
export function selecionarQuestoes(plano, { n = 30, complementos = true, chances } = {}) {
  const pesos = [];
  for (const it of plano.itens) {
    if (!complementos && it.origem === "complemento") continue;
    if (chances && !chances.has(it.chance)) continue;
    const qs = QUESTOES_POR_FICHA[it.id];
    if (!qs?.length) continue;
    const peso = it.origem === "complemento" ? 1 : PESO_CHANCE[it.chance] || 1;
    pesos.push({ qs: embaralhar(qs), peso });
  }
  const escolhidas = new Set();
  // rodadas: cada estrutura entrega questões na proporção do peso
  let rodada = 0;
  while (escolhidas.size < n && pesos.some((p) => p.qs.length)) {
    for (const p of embaralhar(pesos)) {
      const quantas = Math.max(1, Math.round(p.peso * (rodada === 0 ? 1 : 0.6)));
      for (let k = 0; k < quantas && p.qs.length && escolhidas.size < n; k++) {
        escolhidas.add(p.qs.shift());
      }
    }
    rodada++;
  }
  return embaralhar([...escolhidas]);
}

/** Quantas questões do banco cobrem o plano. */
export function questoesNoPlano(plano) {
  const s = new Set();
  for (const it of plano.itens) for (const q of QUESTOES_POR_FICHA[it.id] || []) s.add(q);
  return s.size;
}

/** Ids das fichas do plano (para o Quiz 3D). */
export function fichasDoPlano(plano, comComplementos = true) {
  return plano.itens
    .filter((i) => comComplementos || i.origem === "material")
    .map((i) => i.id);
}
