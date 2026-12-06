// Conversa com o Claude pela capacidade "sample" da página publicada.
//
// Três tipos de chamada:
// 1. lerImagens: slides, figuras e páginas digitalizadas → estruturas e temas;
// 2. resumirPedaco: um trecho do texto → temas, ênfase e pistas de prova;
// 3. sintetizar: junta tudo e devolve o plano (prioridades com chance de cair,
//    estruturas complementares e roteiro), usando ids do catálogo do atlas.
//    O Claude pode chamar a ferramenta buscar_estrutura para achar ids.
//
// Sem a capacidade (servidor local, permissão negada), a página segue só com
// a análise local (catalogo.js) e avisa.

import { buscar } from "./catalogo";
import { ESTRUTURA_POR_ID } from "../../data/estruturas";

let promessa = null;

/** A função sample, ou null se a IA não estiver disponível nesta página. */
export function obterIA() {
  if (!promessa) {
    promessa = (async () => {
      try {
        if (!window.claude?.use) return null;
        return (await window.claude.use("sample")) || null;
      } catch {
        return null;
      }
    })();
  }
  return promessa;
}

export async function limiteDeImagens(sample) {
  try {
    const l = await sample.limits?.();
    if (!l?.images) return 0;
    return typeof l.images === "number" ? Math.max(1, Math.min(l.images, 6)) : 4;
  } catch {
    return 0;
  }
}

const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));

/** Chama sample.json com nova tentativa quando há limite de uso. */
async function chamar(sample, prompt, opcoes = {}) {
  for (let tentativa = 0; tentativa < 3; tentativa++) {
    try {
      return await sample.json(prompt, opcoes);
    } catch (e) {
      if (e?.code === "rate_limited" && tentativa < 2) {
        await espera(15000 * (tentativa + 1));
        continue;
      }
      throw e;
    }
  }
  return null;
}

const CONTEXTO =
  "Você ajuda um estudante de engenharia biomédica a se preparar para uma prova de " +
  "anatomia humana (nomenclatura em português do Brasil, Terminologia Anatômica). ";

export async function lerImagens(sample, blobs, sinal) {
  const prompt =
    CONTEXTO +
    "As imagens são do material da disciplina (slides, figuras de atlas, páginas " +
    "digitalizadas ou fotos de peças). Liste as estruturas anatômicas que aparecem " +
    "nomeadas ou apontadas (legendas, setas, títulos) e os temas tratados. Use os nomes " +
    "oficiais em português. Responda só em JSON: " +
    '{"estruturas": ["nome", ...], "temas": ["tema", ...], "texto": "títulos e frases importantes, até 600 caracteres"}';
  return chamar(sample, prompt, { images: blobs, modelTier: "default", signal: sinal });
}

export async function resumirPedaco(sample, texto, sinal) {
  const prompt =
    CONTEXTO +
    "Abaixo está um trecho do material da disciplina. Identifique os temas, a ênfase " +
    "que o material dá a cada um (3 = muito destacado, repetido, com detalhe; 1 = só " +
    "citado) e pistas do que o professor costuma cobrar (listas, quadros, 'importante', " +
    "relações clínicas, objetivos de aprendizagem). Responda só em JSON: " +
    '{"temas": [{"nome": "...", "enfase": 1}], "estruturas": ["nome oficial", ...], "pistas": ["..."]}' +
    "\n\nTRECHO:\n" +
    texto;
  return chamar(sample, prompt, { modelTier: "quick", signal: sinal });
}

const FERRAMENTA_BUSCA = {
  name: "buscar_estrutura",
  description:
    "Procura estruturas no catálogo do atlas pelo nome em português (aceita latim e " +
    "sinônimos) e devolve até 8 resultados com id, nome e sistema. Use para obter o id " +
    "de qualquer estrutura que você queira incluir no plano.",
  inputSchema: {
    type: "object",
    properties: { termo: { type: "string" } },
    required: ["termo"],
  },
  execute: ({ termo }) => buscar(String(termo || ""), 8),
};

/**
 * Plano final. entrada: { temas, citadas: [{id, nome, vezes}], candidatas: [{id, nome}],
 * pistas, observacoes }
 */
export async function sintetizar(sample, entrada, sinal) {
  const lista = (xs) =>
    xs.map((x) => `${x.id} | ${x.nome}${x.vezes ? ` | ${x.vezes}x` : ""}`).join("\n");
  const prompt =
    CONTEXTO +
    "Monte um plano de estudo para a prova a partir da análise do material do semestre.\n\n" +
    (entrada.observacoes ? `OBSERVAÇÕES DO ESTUDANTE: ${entrada.observacoes}\n\n` : "") +
    "TEMAS DO MATERIAL (ênfase 1–3):\n" +
    entrada.temas.map((t) => `- ${t.nome} (${t.enfase})`).join("\n") +
    "\n\nPISTAS DE COBRANÇA:\n" +
    (entrada.pistas.map((p) => `- ${p}`).join("\n") || "- (nenhuma)") +
    "\n\nESTRUTURAS CITADAS NO MATERIAL (id | nome | vezes):\n" +
    lista(entrada.citadas) +
    "\n\nESTRUTURAS VIZINHAS QUE NÃO APARECEM NO MATERIAL (id | nome):\n" +
    lista(entrada.candidatas) +
    "\n\nTarefa:\n" +
    "1. prioridades: até 60 estruturas do material, cada uma com a chance de cair na " +
    "prova (alta, media ou baixa) e o motivo em uma frase curta.\n" +
    "2. complementares: até 25 estruturas que NÃO estão no material mas costumam cair " +
    "junto com esses temas (relações, inervação, irrigação, acidentes, vizinhança), com " +
    "o motivo. Pode escolher da lista de vizinhas ou usar buscar_estrutura.\n" +
    "3. roteiro: 4 a 8 passos de estudo em ordem, curtos.\n" +
    "4. resumo: 2 a 3 frases sobre o foco da prova.\n" +
    "Use SOMENTE ids do catálogo (das listas acima ou da ferramenta). Responda só em JSON: " +
    '{"resumo": "...", "prioridades": [{"id": "...", "chance": "alta", "motivo": "..."}], ' +
    '"complementares": [{"id": "...", "motivo": "..."}], "roteiro": ["..."]}';
  const r = await chamar(sample, prompt, {
    modelTier: "complex",
    tools: [FERRAMENTA_BUSCA],
    signal: sinal,
  });
  if (!r) return null;
  const valido = (x) => x && ESTRUTURA_POR_ID[x.id];
  return {
    resumo: String(r.resumo || ""),
    prioridades: (r.prioridades || []).filter(valido).map((x) => ({
      id: x.id,
      chance: ["alta", "media", "baixa"].includes(x.chance) ? x.chance : "media",
      motivo: String(x.motivo || ""),
    })),
    complementares: (r.complementares || [])
      .filter(valido)
      .map((x) => ({ id: x.id, motivo: String(x.motivo || "") })),
    roteiro: (r.roteiro || []).map(String).slice(0, 10),
  };
}
