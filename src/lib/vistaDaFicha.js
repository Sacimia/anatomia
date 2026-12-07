// Vista e lado com que cada ficha abre no 3D (usado na ficha e no livrinho).

import { ESTRUTURA_POR_ID } from "../data/estruturas";
const VISTA_DA_FICHA = {
  "osso-occipital": "posterior",
  vomer: "lateral-direita",
  "osso-parietal": "lateral-direita",
  "osso-temporal": "lateral-direita",
  "osso-zigomatico": "anterolateral-direita",
  "osso-esfenoide": "anterolateral-direita",
  mandibula: "anterolateral-direita",
  maxila: "anterolateral-direita",
  escapula: "posterolateral-direita",
  sacro: "posterolateral-direita",
  "osso-do-quadril": "anterolateral-direita",
  calcaneo: "lateral-direita",
  "menisco-medial": "superior",
  "menisco-lateral": "superior",
  "ligamento-cruzado-posterior": "posterior",
  "ligamento-deltoide": "lateral-esquerda",
  "ligamento-colateral-tibial": "lateral-esquerda",
  "ligamento-colateral-fibular": "lateral-direita",
  "ligamento-calcaneofibular": "lateral-direita",
  "ligamento-talofibular-anterior": "anterolateral-direita",
  "ligamento-talofibular-posterior": "posterolateral-direita",
  "ligamento-colateral-ulnar": "anterolateral-direita",
  "ligamento-sacrotuberal": "posterior",
  "ligamento-sacroespinal": "posterior",
  "ligamento-iliolombar": "posterior",
  "ligamento-isquiofemoral": "posterior",
  "ligamentos-sacroiliacos": "posterior",
  "ligamento-nucal": "lateral-direita",
  "ligamento-supraespinal": "lateral-direita",
  "ligamento-longitudinal-anterior": "anterolateral-direita",
  "ligamento-longitudinal-posterior": "lateral-direita",
  "ligamentos-amarelos": "posterolateral-direita",
  "discos-intervertebrais": "lateral-direita",
  "disco-articular-da-atm": "lateral-direita",
  "ligamento-lateral-da-atm": "lateral-direita",
  "capsula-da-atm": "lateral-direita",
  "articulacao-temporomandibular": "lateral-direita",
  "articulacoes-intervertebrais": "lateral-direita",
  "articulacao-sacroiliaca": "posterior",
  "articulacao-do-ombro": "anterolateral-direita",
  "articulacao-do-joelho": "anterolateral-direita",
  "articulacao-talocrural": "anterolateral-direita",
  "trato-corticospinal": "anterolateral-direita",
  "trato-corticonuclear": "anterolateral-direita",
  "via-coluna-dorsal-lemnisco-medial": "posterolateral-direita",
  "trato-espinotalamico": "anterolateral-direita",
  "foice-do-cerebro": "lateral-direita",
  "tenda-do-cerebelo": "posterolateral-direita",
  "nervo-supraescapular": "posterior",
  "nervo-dorsal-da-escapula": "posterior",
  "nervo-toracodorsal": "posterolateral-direita",
  "nervo-toracico-longo": "lateral-direita",
  "nervo-sural": "posterior",
  "nervo-cutaneo-femoral-posterior": "posterior",
  "nervo-laringeo-recorrente": "anterolateral-direita",
  "medula-espinal": "posterior",
  "cauda-equina": "posterior",
  "meninges-espinais": "posterior",
  "nervo-isquiatico": "posterior",
  "nervo-tibial": "posterior",
  "nervo-fibular-comum": "posterolateral-direita",
  "nervo-gluteo-superior": "posterior",
  "nervo-gluteo-inferior": "posterior",
  "nervo-pudendo": "posterior",
  "nervo-axilar": "posterolateral-direita",
  "nervo-radial": "posterolateral-direita",
  "nervo-ulnar": "anterolateral-direita",
  "nervo-facial": "lateral-direita",
  "nervo-trigemeo": "anterolateral-direita",
  "nervo-mandibular": "lateral-direita",
  "nervo-maxilar": "anterolateral-direita",
  "nervo-vago": "anterolateral-direita",
  "nervo-acessorio": "lateral-direita",
  "nervo-hipoglosso": "lateral-direita",
  "nervo-glossofaringeo": "lateral-direita",
  "tronco-simpatico": "anterolateral-direita",
  "nervos-intercostais": "lateral-direita",
  talus: "anterolateral-direita",
  fibula: "lateral-direita",
  "vertebras-cervicais": "lateral-direita",
  "vertebras-toracicas": "lateral-direita",
  "vertebras-lombares": "lateral-direita",
  "coluna-vertebral": "lateral-direita",
  "bexiga-urinaria": "lateral-direita",
  uretra: "lateral-direita",
  "uretra-feminina": "lateral-direita",
  "labios-menores": "inferior",
  "vestibulo-da-vagina": "inferior",
  himen: "inferior",
  "bulbos-do-vestibulo": "inferior",
  "glandulas-vestibulares-maiores": "inferior",
  clitoris: "anterolateral-direita",
  "ligamento-redondo-do-utero": "anterolateral-direita",
  "ligamento-suspensor-do-ovario": "anterolateral-direita",
  "ligamento-utero-ovarico": "anterolateral-direita",
  "ductos-lactiferos": "anterolateral-direita",
  "ligamentos-suspensores-da-mama": "lateral-direita",
  vagina: "lateral-direita",
  prostata: "lateral-direita",
  "glandula-seminal": "posterior",
  "corpo-esponjoso": "lateral-direita",
  "corpos-cavernosos": "lateral-direita",
  utero: "anterolateral-direita",
  "vias-urinarias": "anterior",
};

/** Grupos musculares vistos por trás. */
const GRUPOS_POSTERIORES = new Set([
  "musculos-do-dorso",
  "compartimento-posterior-do-braco",
  "compartimento-posterior-do-antebraco",
  "compartimento-posterior-da-coxa",
  "compartimento-posterior-da-perna",
  "regiao-glutea",
]);
const MUSCULOS_POSTERIORES = new Set([
  "supraespinal",
  "infraespinal",
  "redondo-menor",
  "redondo-maior",
]);

function vistaDoMusculo(e) {
  if (MUSCULOS_POSTERIORES.has(e.id) || e.id === "manguito-rotador") return "posterior";
  if (/dorsais/.test(e.id)) return "posterior";
  for (let g = e; g; g = ESTRUTURA_POR_ID[g.grupo]) {
    if (GRUPOS_POSTERIORES.has(g.id)) return "posterior";
    if (g.id === "fibulares") return "lateral-direita";
    if (g.id === "musculos-da-mastigacao") return "lateral-direita";
  }
  return "anterior";
}

export function vistaDaFicha(e) {
  if (VISTA_DA_FICHA[e.id]) return VISTA_DA_FICHA[e.id];
  if (e.sistema === "muscular") return vistaDoMusculo(e);
  if (/^vertebra-|^atlas|^axis|^costela-/.test(e.id)) return "posterolateral-direita";
  if (/^nervo-espinal-/.test(e.id)) return "posterior";
  // dedos e metatarsais vistos pelo dorso do pé (o eixo do dedo fica na tela)
  if (/^falange-.*-do-pe-|^falanges-.*-do-pe$|^metatarsa/.test(e.id)) return "superior";
  return "anterior";
}

/** Ossos e grupos pares abrem mostrando só o lado direito (menos rótulos sobrepostos). */
export function ladoInicial(e) {
  return (["esqueletico", "muscular", "articular"].includes(e.sistema) ||
    /^nervo-/.test(e.id)) &&
    (e.tipo !== "articulacao" || e.sistema === "articular") &&
    e.lados.includes("D")
    ? "D"
    : "";
}
