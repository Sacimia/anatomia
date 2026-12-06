// Sistema articular: articulações (antes dentro do esquelético) e seus
// componentes, organizados por região e por tipo.

import articulacoes from "../esqueletico/articulacoes";
import { PARTES, GRUPO_DAS_REAIS } from "./partes";

/** Região de cada articulação (grupo na árvore). */
const REGIAO_DA_ARTICULACAO = {
  "articulacao-temporomandibular": "articulacoes-da-cabeca-e-do-tronco",
  "articulacoes-craniovertebrais": "articulacoes-da-cabeca-e-do-tronco",
  "articulacoes-intervertebrais": "articulacoes-da-cabeca-e-do-tronco",
  "articulacoes-costovertebrais": "articulacoes-da-cabeca-e-do-tronco",
  "articulacao-esternoclavicular": "articulacoes-do-membro-superior",
  "articulacao-acromioclavicular": "articulacoes-do-membro-superior",
  "articulacao-do-ombro": "articulacoes-do-membro-superior",
  "articulacao-do-cotovelo": "articulacoes-do-membro-superior",
  "articulacoes-radioulnares": "articulacoes-do-membro-superior",
  "articulacao-radiocarpal": "articulacoes-do-membro-superior",
  "articulacao-carpometacarpal-do-polegar": "articulacoes-do-membro-superior",
  "articulacao-sacroiliaca": "articulacoes-da-pelve-e-do-membro-inferior",
  "sinfise-pubica": "articulacoes-da-pelve-e-do-membro-inferior",
  "articulacao-do-quadril": "articulacoes-da-pelve-e-do-membro-inferior",
  "articulacao-do-joelho": "articulacoes-da-pelve-e-do-membro-inferior",
  "articulacoes-tibiofibulares": "articulacoes-da-pelve-e-do-membro-inferior",
  "articulacao-talocrural": "articulacoes-da-pelve-e-do-membro-inferior",
  "articulacoes-do-tarso": "articulacoes-da-pelve-e-do-membro-inferior",
};

function grupo(id, nome, latim, regiao, pai, resumo, descricao, clinica, extra = {}) {
  return {
    id,
    nome,
    latim,
    regiao,
    grupo: pai,
    tipo: "grupo",
    resumo,
    descricao,
    clinica,
    ...extra,
  };
}

const GRUPOS = [
  grupo(
    "articulacoes-da-cabeca-e-do-tronco",
    "Articulações da cabeça e do tronco",
    "Juncturae capitis et trunci",
    "Cabeça / Tronco",
    "articulacoes",
    "ATM, articulações craniovertebrais, intervertebrais e costovertebrais.",
    "Na coluna, cada segmento móvel tem um disco (sínfise) e duas articulações dos processos articulares (sinoviais planas), unidos por ligamentos longos (longitudinais) e curtos (amarelos, interespinais).",
    "Hérnia de disco, artrose facetária e disfunção da ATM estão entre as queixas mais comuns.",
  ),
  grupo(
    "articulacoes-do-membro-superior",
    "Articulações do membro superior",
    "Juncturae membri superioris",
    "Membro superior",
    "articulacoes",
    "Do cíngulo (esternoclavicular, acromioclavicular) à mão.",
    "O membro superior troca estabilidade por mobilidade: o ombro é a articulação mais móvel e mais luxada do corpo.",
    "Luxação do ombro, lesões do manguito, epicondilites e lesões do complexo fibrocartilagíneo triangular.",
  ),
  grupo(
    "articulacoes-da-pelve-e-do-membro-inferior",
    "Articulações da pelve e do membro inferior",
    "Juncturae cinguli pelvici et membri inferioris",
    "Pelve / Membro inferior",
    "articulacoes",
    "Sacroilíaca, sínfise púbica, quadril, joelho, tornozelo e pé.",
    "O membro inferior troca mobilidade por estabilidade para sustentar o peso: superfícies mais congruentes e ligamentos mais fortes.",
    "Lesões do LCA e dos meniscos, entorses do tornozelo e artrose do quadril e do joelho.",
  ),
  grupo(
    "tipos-de-articulacao",
    "Tipos de articulação",
    "Classificatio juncturarum",
    "Corpo todo",
    "articulacoes",
    "Classificação pelo tecido que une os ossos: fibrosas, cartilagíneas e sinoviais.",
    "Funcionalmente: sinartroses (imóveis), anfiartroses (pouco móveis) e diartroses (móveis), que correspondem em geral a fibrosas, cartilagíneas e sinoviais.",
    "A artrite reumatoide ataca a membrana sinovial; a artrose, a cartilagem articular.",
  ),
  grupo(
    "articulacoes-fibrosas",
    "Articulações fibrosas",
    "Juncturae fibrosae",
    "Corpo todo",
    "tipos-de-articulacao",
    "Ossos unidos por tecido conjuntivo denso: suturas, sindesmoses e gonfoses.",
    "Suturas: entre os ossos do crânio (serrátil, escamosa, plana). Sindesmoses: membranas interósseas e ligamento tibiofibular. Gonfoses: dente no alvéolo, pelo ligamento periodontal.",
    "Craniossinostose: fechamento precoce de uma sutura deforma o crânio do bebê.",
    { referencia: "cranio" },
  ),
  grupo(
    "articulacoes-cartilagineas",
    "Articulações cartilagíneas",
    "Juncturae cartilagineae",
    "Corpo todo",
    "tipos-de-articulacao",
    "Ossos unidos por cartilagem: sincondroses (hialina) e sínfises (fibrocartilagem).",
    "Sincondroses primárias: lâminas epifisárias e a 1ª articulação esternocostal (temporárias ou imóveis). Sínfises: discos intervertebrais, sínfise púbica e sínfise manubrioesternal, na linha mediana.",
    "Fraturas que atravessam a lâmina epifisária (Salter-Harris) podem alterar o crescimento do osso.",
    { referencia: "discos-intervertebrais" },
  ),
  grupo(
    "articulacoes-sinoviais",
    "Articulações sinoviais",
    "Juncturae synoviales",
    "Corpo todo",
    "tipos-de-articulacao",
    "Cavidade articular com líquido sinovial, cápsula, membrana sinovial e cartilagem hialina.",
    "Pela forma: plana (acromioclavicular), gínglimo (umeroulnar), trocoide (radioulnar proximal, atlantoaxial mediana), condilar/elipsóidea (radiocarpal), selar (carpometacarpal do polegar) e esferóidea (ombro, quadril). Acessórios: discos, meniscos, lábios, bolsas e coxins de gordura.",
    "A cartilagem articular não tem vasos nem nervos: nutre-se do líquido sinovial, que circula com o movimento.",
    { referencia: "articulacao-do-joelho" },
  ),
];

export function organizarArticular(movidas) {
  const raiz = articulacoes.find((e) => e.id === "articulacoes");
  const arts = articulacoes
    .filter((e) => e.id !== "articulacoes")
    .map((e) => ({ ...e, grupo: REGIAO_DA_ARTICULACAO[e.id] || "articulacoes" }));
  const reais = movidas.map((e) => ({ ...e, grupo: GRUPO_DAS_REAIS[e.id] || e.grupo }));
  return [
    {
      ...raiz,
      nome: "Sistema articular (artrologia)",
      resumo:
        "Articulações e seus componentes: cápsulas, ligamentos, discos, meniscos e lábios.",
    },
    ...GRUPOS,
    ...arts,
    ...reais,
    ...PARTES,
  ];
}
