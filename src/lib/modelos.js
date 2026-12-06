// Ligação entre os nós dos arquivos GLB e as fichas.
//
// Cada nó do modelo se chama "chave" (estrutura ímpar) ou "chave__D" / "chave__E".

/**
 * Endereços alternativos dos modelos, definidos no build pela variável
 * VITE_MODELOS (JSON { sistema: url }). Sem ela, usa a pasta public/modelos.
 */
const ENDERECOS = (() => {
  try {
    return JSON.parse(import.meta.env.VITE_MODELOS || "{}");
  } catch {
    return {};
  }
})();

/** Sistemas que têm versão simplificada ("-leve"). */
export const SISTEMAS_COM_VERSAO_LEVE = [
  "esqueletico",
  "muscular",
  "nervoso",
  "cardiovascular",
];

/** Sistemas que têm versão com mais detalhe ("-alta"), cerca de 3× os triângulos. */
export const SISTEMAS_COM_VERSAO_ALTA = ["esqueletico", "muscular"];

/**
 * Endereço do modelo de um sistema.
 * qualidade: "leve", "detalhada" ou "alta" (já resolvida, sem "auto").
 */
export function urlDoModelo(sistema, qualidade = "detalhada") {
  let nome = sistema;
  if (qualidade === "leve" && SISTEMAS_COM_VERSAO_LEVE.includes(sistema)) nome += "-leve";
  if (qualidade === "alta" && SISTEMAS_COM_VERSAO_ALTA.includes(sistema)) nome += "-alta";
  return ENDERECOS[nome] || `${import.meta.env.BASE_URL}modelos/${nome}.glb`;
}

/** "femur__D" -> { id: "femur", lado: "D" } */
export function lerNomeDoNo(nome) {
  const [id, lado = ""] = String(nome).split("__");
  return { id, lado };
}

/** { id: "femur", lado: "D" } -> "femur__D" */
export function nomeDoNo(id, lado) {
  return lado ? `${id}__${lado}` : id;
}

/**
 * Centro do corpo no modelo (metros). Usado para centralizar a cena e
 * para a vista explodida. O modelo tem 1,64 m de altura, frente para +Z
 * e o lado direito do corpo em -X (posição anatômica).
 */
export const CENTRO_DO_CORPO = [0, 0.82, 0.11];
