// Encaixa as fichas musculares antigas na árvore de grupos.
//
// GRUPO_DE: grupo de cada ficha que ainda não declara o seu.
// VIRARAM_GRUPO: fichas que eram uma peça única e agora reúnem músculos
// individuais (o texto antigo vira a visão geral do grupo).

export const VIRARAM_GRUPO = new Set([
  "escalenos",
  "romboides",
  "intercostais",
  "eretor-da-espinha",
  "extensores-radiais-do-carpo",
  "vastos",
  "adutores-da-coxa",
  "fibulares",
  "esplenio",
  "semiespinal",
  "interespinais-e-intertransversarios",
  "suboccipitais",
  "pre-vertebrais",
  "serratil-posterior",
  "abdutor-e-extensores-do-polegar",
  "musculos-tenares",
  "musculos-hipotenares",
  "lumbricais-e-interosseos-da-mao",
  "diafragma-da-pelve",
  "obturador-interno-e-gemeos",
  "extensores-curtos-do-pe",
  "musculos-plantares",
]);

/** Nomes melhores para alguns grupos antigos. */
export const NOVOS_NOMES = {
  vastos: "Músculos vastos",
  fibulares: "Músculos fibulares (compartimento lateral da perna)",
  "obturador-interno-e-gemeos": "Obturador interno e gêmeos",
  "musculos-plantares": "Músculos da planta do pé",
  "diafragma-da-pelve": "Diafragma da pelve (levantador do ânus e coccígeo)",
};

const lista = (grupo, ids) => Object.fromEntries(ids.map((id) => [id, grupo]));

export const GRUPO_DE = {
  ...lista("musculos-da-expressao-facial", [
    "occipitofrontal",
    "temporoparietal",
    "orbicular-do-olho",
    "corrugador-do-supercilio",
    "procero",
    "nasal-musculo",
    "abaixador-do-septo-nasal",
    "levantador-do-labio-superior-e-da-asa-do-nariz",
    "levantador-do-labio-superior",
    "zigomatico-maior",
    "zigomatico-menor",
    "levantador-do-angulo-da-boca",
    "risorio",
    "bucinador",
    "orbicular-da-boca",
    "abaixador-do-angulo-da-boca",
    "abaixador-do-labio-inferior",
    "mentual",
    "platisma",
  ]),
  ...lista("musculos-da-mastigacao", [
    "masseter",
    "temporal-musculo",
    "pterigoideo-lateral",
    "pterigoideo-medial",
  ]),
  ...lista("musculos-do-pescoco", [
    "esternocleidomastoideo",
    "supra-hioideos",
    "infra-hioideos",
    "escalenos",
    "pre-vertebrais",
  ]),
  ...lista("supra-hioideos", [
    "digastrico",
    "estilo-hioideo",
    "milo-hioideo",
    "genio-hioideo",
  ]),
  ...lista("infra-hioideos", [
    "esterno-hioideo",
    "esternotireoideo",
    "tireo-hioideo",
    "omo-hioideo",
  ]),
  ...lista("musculos-extrinsecos-do-dorso", [
    "trapezio",
    "latissimo-do-dorso",
    "levantador-da-escapula",
    "romboides",
    "serratil-posterior",
  ]),
  ...lista("musculos-intrinsecos-do-dorso", [
    "esplenio",
    "eretor-da-espinha",
    "transversoespinais",
    "interespinais-e-intertransversarios",
    "levantadores-das-costelas",
    "suboccipitais",
  ]),
  ...lista("transversoespinais", ["semiespinal", "multifido", "rotadores"]),
  ...lista("musculos-do-torax", [
    "peitoral-maior",
    "peitoral-menor",
    "subclavio",
    "serratil-anterior",
    "intercostais",
    "transverso-do-torax",
    "diafragma",
  ]),
  ...lista("parede-anterolateral-do-abdome", [
    "reto-do-abdome",
    "piramidal",
    "obliquo-externo",
    "obliquo-interno",
    "transverso-do-abdome",
    "linha-alba",
    "ligamento-inguinal",
  ]),
  ...lista("parede-posterior-do-abdome", ["quadrado-do-lombo", "psoas-maior", "iliaco"]),
  ...lista("musculos-da-pelve-e-perineo", [
    "diafragma-da-pelve",
    "esfincter-externo-do-anus",
  ]),
  coccigeo: "diafragma-da-pelve",
  ...lista("musculos-do-ombro", ["deltoide", "redondo-maior", "manguito-rotador"]),
  ...lista("manguito-rotador", [
    "supraespinal",
    "infraespinal",
    "redondo-menor",
    "subescapular",
  ]),
  ...lista("compartimento-anterior-do-braco", [
    "biceps-braquial",
    "coracobraquial",
    "braquial",
  ]),
  ...lista("compartimento-posterior-do-braco", ["triceps-braquial", "anconeo"]),
  ...lista("compartimento-anterior-do-antebraco", [
    "pronador-redondo",
    "flexor-radial-do-carpo",
    "palmar-longo",
    "flexor-ulnar-do-carpo",
    "flexor-superficial-dos-dedos",
    "flexor-profundo-dos-dedos",
    "flexor-longo-do-polegar",
    "pronador-quadrado",
  ]),
  ...lista("compartimento-posterior-do-antebraco", [
    "braquiorradial",
    "extensores-radiais-do-carpo",
    "extensor-dos-dedos",
    "extensor-do-dedo-minimo",
    "extensor-ulnar-do-carpo",
    "supinador",
    "abdutor-e-extensores-do-polegar",
    "extensor-do-indicador",
  ]),
  ...lista("musculos-da-mao", [
    "musculos-tenares",
    "musculos-hipotenares",
    "lumbricais-e-interosseos-da-mao",
    "retinaculo-dos-flexores",
  ]),
  ...lista("regiao-glutea", [
    "gluteo-maximo",
    "gluteo-medio",
    "gluteo-minimo",
    "tensor-da-fascia-lata",
    "piriforme",
    "obturador-interno-e-gemeos",
    "quadrado-femoral",
    "trato-iliotibial",
  ]),
  ...lista("compartimento-anterior-da-coxa", ["sartorio", "quadriceps-femoral"]),
  ...lista("quadriceps-femoral", ["reto-femoral", "vastos"]),
  ...lista("compartimento-medial-da-coxa", [
    "adutores-da-coxa",
    "gracil",
    "pectineo",
    "obturador-externo",
  ]),
  ...lista("compartimento-posterior-da-coxa", [
    "biceps-femoral",
    "semitendineo",
    "semimembranaceo",
  ]),
  ...lista("compartimento-anterior-da-perna", [
    "tibial-anterior",
    "extensor-longo-dos-dedos",
    "extensor-longo-do-halux",
    "fibular-terceiro",
  ]),
  fibulares: "musculos-do-membro-inferior",
  ...lista("compartimento-posterior-da-perna", [
    "gastrocnemio",
    "soleo",
    "plantar-musculo",
    "tendao-do-calcaneo",
    "popliteo",
    "flexor-longo-dos-dedos",
    "flexor-longo-do-halux",
    "tibial-posterior",
  ]),
  ...lista("musculos-do-pe", ["extensores-curtos-do-pe", "musculos-plantares"]),
};

/** Aplica grupo, tipo e nomes novos às fichas musculares. */
export function organizarMusculos(fichas) {
  return fichas.map((e) => {
    const r = { ...e };
    if (!r.grupo && GRUPO_DE[e.id]) r.grupo = GRUPO_DE[e.id];
    if (VIRARAM_GRUPO.has(e.id)) {
      r.tipo = "grupo";
      delete r.modelo;
    }
    if (NOVOS_NOMES[e.id]) r.nome = NOVOS_NOMES[e.id];
    return r;
  });
}
