// Ossos em que cada músculo se fixa: "o" = origem, "i" = inserção.
//
// Os ids são fichas do esquelético (ossos ou grupos de ossos). Servem para:
//   - marcar no 3D, sobre o osso, onde o músculo se prende
//     (pontos calculados por scripts/fixacoes.py a partir das malhas);
//   - listar, na ficha de cada osso, os músculos que nascem ou terminam nele.
// Inserções em pele, fáscia ou tendão não entram aqui.

const VC = "vertebras-cervicais";
const VT = "vertebras-toracicas";
const VL = "vertebras-lombares";

export const FIXACOES = {
  /* ---------------- cabeça ---------------- */
  occipitofrontal: [["o", "osso-occipital"]],
  "orbicular-do-olho": [
    ["o", "osso-frontal"],
    ["o", "maxila"],
    ["o", "osso-lacrimal"],
  ],
  "orbicular-da-boca": [
    ["o", "maxila"],
    ["o", "mandibula"],
  ],
  "zigomatico-maior": [["o", "osso-zigomatico"]],
  "zigomatico-menor": [["o", "osso-zigomatico"]],
  bucinador: [
    ["o", "maxila"],
    ["o", "mandibula"],
  ],
  masseter: [
    ["o", "osso-zigomatico"],
    ["o", "maxila"],
    ["i", "mandibula"],
  ],
  "temporal-musculo": [
    ["o", "osso-temporal"],
    ["o", "osso-parietal"],
    ["o", "osso-frontal"],
    ["o", "osso-esfenoide"],
    ["i", "mandibula"],
  ],
  "pterigoideo-lateral": [
    ["o", "osso-esfenoide"],
    ["i", "mandibula"],
  ],
  "pterigoideo-medial": [
    ["o", "osso-esfenoide"],
    ["o", "maxila"],
    ["i", "mandibula"],
  ],
  "corrugador-do-supercilio": [["o", "osso-frontal"]],
  procero: [["o", "osso-nasal"]],
  "nasal-musculo": [["o", "maxila"]],
  "abaixador-do-septo-nasal": [["o", "maxila"]],
  "levantador-do-labio-superior": [["o", "maxila"]],
  "levantador-do-labio-superior-e-da-asa-do-nariz": [["o", "maxila"]],
  "levantador-do-angulo-da-boca": [["o", "maxila"]],
  "abaixador-do-angulo-da-boca": [["o", "mandibula"]],
  "abaixador-do-labio-inferior": [["o", "mandibula"]],
  mentual: [["o", "mandibula"]],
  platisma: [["i", "mandibula"]],

  /* ---------------- pescoço ---------------- */
  esternocleidomastoideo: [
    ["o", "manubrio-do-esterno"],
    ["o", "clavicula"],
    ["i", "osso-temporal"],
    ["i", "osso-occipital"],
  ],
  digastrico: [
    ["o", "osso-temporal"],
    ["i", "mandibula"],
    ["i", "osso-hioide"],
  ],
  "estilo-hioideo": [
    ["o", "osso-temporal"],
    ["i", "osso-hioide"],
  ],
  "milo-hioideo": [
    ["o", "mandibula"],
    ["i", "osso-hioide"],
  ],
  "genio-hioideo": [
    ["o", "mandibula"],
    ["i", "osso-hioide"],
  ],
  "esterno-hioideo": [
    ["o", "manubrio-do-esterno"],
    ["o", "clavicula"],
    ["i", "osso-hioide"],
  ],
  esternotireoideo: [["o", "manubrio-do-esterno"]],
  "tireo-hioideo": [["i", "osso-hioide"]],
  "omo-hioideo": [
    ["o", "escapula"],
    ["i", "osso-hioide"],
  ],
  "escaleno-anterior": [
    ["o", VC],
    ["i", "costela-1"],
  ],
  "escaleno-medio": [
    ["o", VC],
    ["i", "costela-1"],
  ],
  "escaleno-posterior": [
    ["o", VC],
    ["i", "costela-2"],
  ],
  "longo-do-pescoco": [
    ["o", VC],
    ["o", VT],
    ["i", "atlas-c1"],
  ],
  "longo-da-cabeca": [
    ["o", VC],
    ["i", "osso-occipital"],
  ],
  "reto-anterior-da-cabeca": [
    ["o", "atlas-c1"],
    ["i", "osso-occipital"],
  ],
  "reto-lateral-da-cabeca": [
    ["o", "atlas-c1"],
    ["i", "osso-occipital"],
  ],
  "reto-posterior-maior-da-cabeca": [
    ["o", "axis-c2"],
    ["i", "osso-occipital"],
  ],
  "reto-posterior-menor-da-cabeca": [
    ["o", "atlas-c1"],
    ["i", "osso-occipital"],
  ],
  "obliquo-superior-da-cabeca": [
    ["o", "atlas-c1"],
    ["i", "osso-occipital"],
  ],
  "obliquo-inferior-da-cabeca": [
    ["o", "axis-c2"],
    ["i", "atlas-c1"],
  ],

  /* ---------------- dorso ---------------- */
  trapezio: [
    ["o", "osso-occipital"],
    ["o", VC],
    ["o", VT],
    ["i", "clavicula"],
    ["i", "escapula"],
  ],
  "latissimo-do-dorso": [
    ["o", VT],
    ["o", VL],
    ["o", "osso-do-quadril"],
    ["o", "costelas"],
    ["i", "umero"],
  ],
  "levantador-da-escapula": [
    ["o", VC],
    ["i", "escapula"],
  ],
  "romboide-maior": [
    ["o", VT],
    ["i", "escapula"],
  ],
  "romboide-menor": [
    ["o", VC],
    ["o", VT],
    ["i", "escapula"],
  ],
  "serratil-posterior-superior": [
    ["o", VC],
    ["o", VT],
    ["i", "costelas"],
  ],
  "serratil-posterior-inferior": [
    ["o", VT],
    ["o", VL],
    ["i", "costelas"],
  ],
  "esplenio-da-cabeca": [
    ["o", VC],
    ["o", VT],
    ["i", "osso-temporal"],
    ["i", "osso-occipital"],
  ],
  "esplenio-do-pescoco": [
    ["o", VT],
    ["i", VC],
  ],
  iliocostal: [
    ["o", "osso-do-quadril"],
    ["o", "sacro"],
    ["i", "costelas"],
    ["i", VC],
  ],
  longuissimo: [
    ["o", "sacro"],
    ["o", VL],
    ["i", VT],
    ["i", "costelas"],
    ["i", "osso-temporal"],
  ],
  "espinal-musculo": [
    ["o", VL],
    ["o", VT],
    ["i", VT],
    ["i", VC],
  ],
  "semiespinal-da-cabeca": [
    ["o", VC],
    ["o", VT],
    ["i", "osso-occipital"],
  ],
  "semiespinal-do-pescoco": [
    ["o", VT],
    ["i", VC],
  ],
  "semiespinal-do-torax": [
    ["o", VT],
    ["i", VT],
  ],
  multifido: [
    ["o", "sacro"],
    ["o", VL],
    ["i", VL],
    ["i", VT],
  ],
  rotadores: [
    ["o", VT],
    ["i", VT],
  ],
  interespinais: [["o", VL]],
  intertransversarios: [["o", VL]],
  "levantadores-das-costelas": [
    ["o", VT],
    ["i", "costelas"],
  ],

  /* ---------------- tórax ---------------- */
  "peitoral-maior": [
    ["o", "clavicula"],
    ["o", "corpo-do-esterno"],
    ["o", "cartilagens-costais"],
    ["i", "umero"],
  ],
  "peitoral-menor": [
    ["o", "costelas"],
    ["i", "escapula"],
  ],
  subclavio: [
    ["o", "costela-1"],
    ["i", "clavicula"],
  ],
  "serratil-anterior": [
    ["o", "costelas"],
    ["i", "escapula"],
  ],
  "intercostais-externos": [["o", "costelas"]],
  "intercostais-internos": [["o", "costelas"]],
  "intercostais-intimos": [["o", "costelas"]],
  "transverso-do-torax": [
    ["o", "corpo-do-esterno"],
    ["o", "processo-xifoide"],
    ["i", "cartilagens-costais"],
  ],
  diafragma: [
    ["o", "processo-xifoide"],
    ["o", "costelas"],
    ["o", VL],
  ],

  /* ---------------- abdome ---------------- */
  "reto-do-abdome": [
    ["o", "osso-do-quadril"],
    ["i", "processo-xifoide"],
    ["i", "cartilagens-costais"],
  ],
  piramidal: [["o", "osso-do-quadril"]],
  "obliquo-externo": [
    ["o", "costelas"],
    ["i", "osso-do-quadril"],
  ],
  "obliquo-interno": [
    ["o", "osso-do-quadril"],
    ["i", "costelas"],
  ],
  "transverso-do-abdome": [
    ["o", "cartilagens-costais"],
    ["o", "osso-do-quadril"],
  ],
  "quadrado-do-lombo": [
    ["o", "osso-do-quadril"],
    ["i", "costela-12"],
    ["i", VL],
  ],
  "psoas-maior": [
    ["o", VL],
    ["o", VT],
    ["i", "femur"],
  ],
  iliaco: [
    ["o", "osso-do-quadril"],
    ["o", "sacro"],
    ["i", "femur"],
  ],
  "ligamento-inguinal": [["o", "osso-do-quadril"]],

  /* ---------------- pelve ---------------- */
  pubococcigeo: [["o", "osso-do-quadril"]],
  puborretal: [["o", "osso-do-quadril"]],
  iliococcigeo: [["o", "osso-do-quadril"]],
  "arco-tendineo-do-levantador-do-anus": [["o", "osso-do-quadril"]],
  coccigeo: [
    ["o", "osso-do-quadril"],
    ["i", "sacro"],
  ],

  /* ---------------- ombro e braço ---------------- */
  deltoide: [
    ["o", "clavicula"],
    ["o", "escapula"],
    ["i", "umero"],
  ],
  supraespinal: [
    ["o", "escapula"],
    ["i", "umero"],
  ],
  infraespinal: [
    ["o", "escapula"],
    ["i", "umero"],
  ],
  "redondo-menor": [
    ["o", "escapula"],
    ["i", "umero"],
  ],
  "redondo-maior": [
    ["o", "escapula"],
    ["i", "umero"],
  ],
  subescapular: [
    ["o", "escapula"],
    ["i", "umero"],
  ],
  "biceps-braquial": [
    ["o", "escapula"],
    ["i", "radio"],
  ],
  coracobraquial: [
    ["o", "escapula"],
    ["i", "umero"],
  ],
  braquial: [
    ["o", "umero"],
    ["i", "ulna"],
  ],
  "triceps-braquial": [
    ["o", "escapula"],
    ["o", "umero"],
    ["i", "ulna"],
  ],
  anconeo: [
    ["o", "umero"],
    ["i", "ulna"],
  ],

  /* ---------------- antebraço ---------------- */
  braquiorradial: [
    ["o", "umero"],
    ["i", "radio"],
  ],
  "pronador-redondo": [
    ["o", "umero"],
    ["o", "ulna"],
    ["i", "radio"],
  ],
  "flexor-radial-do-carpo": [
    ["o", "umero"],
    ["i", "metacarpal-2"],
  ],
  "palmar-longo": [["o", "umero"]],
  "flexor-ulnar-do-carpo": [
    ["o", "umero"],
    ["o", "ulna"],
    ["i", "pisiforme"],
  ],
  "flexor-superficial-dos-dedos": [
    ["o", "umero"],
    ["o", "ulna"],
    ["o", "radio"],
    ["i", "falanges-medias-da-mao"],
  ],
  "flexor-profundo-dos-dedos": [
    ["o", "ulna"],
    ["i", "falanges-distais-da-mao"],
  ],
  "flexor-longo-do-polegar": [
    ["o", "radio"],
    ["i", "falange-distal-da-mao-1"],
  ],
  "pronador-quadrado": [
    ["o", "ulna"],
    ["i", "radio"],
  ],
  "extensor-radial-longo-do-carpo": [
    ["o", "umero"],
    ["i", "metacarpal-2"],
  ],
  "extensor-radial-curto-do-carpo": [
    ["o", "umero"],
    ["i", "metacarpal-3"],
  ],
  "extensor-dos-dedos": [
    ["o", "umero"],
    ["i", "falanges-medias-da-mao"],
    ["i", "falanges-distais-da-mao"],
  ],
  "extensor-do-dedo-minimo": [
    ["o", "umero"],
    ["i", "falange-proximal-da-mao-5"],
  ],
  "extensor-ulnar-do-carpo": [
    ["o", "umero"],
    ["o", "ulna"],
    ["i", "metacarpal-5"],
  ],
  supinador: [
    ["o", "umero"],
    ["o", "ulna"],
    ["i", "radio"],
  ],
  "abdutor-longo-do-polegar": [
    ["o", "ulna"],
    ["o", "radio"],
    ["i", "metacarpal-1"],
  ],
  "extensor-curto-do-polegar": [
    ["o", "radio"],
    ["i", "falange-proximal-da-mao-1"],
  ],
  "extensor-longo-do-polegar": [
    ["o", "ulna"],
    ["i", "falange-distal-da-mao-1"],
  ],
  "extensor-do-indicador": [
    ["o", "ulna"],
    ["i", "falange-proximal-da-mao-2"],
  ],

  /* ---------------- mão ---------------- */
  "retinaculo-dos-flexores": [
    ["o", "escafoide"],
    ["o", "trapezio-osso"],
    ["i", "pisiforme"],
    ["i", "hamato"],
  ],
  "abdutor-curto-do-polegar": [
    ["o", "escafoide"],
    ["o", "trapezio-osso"],
    ["i", "falange-proximal-da-mao-1"],
  ],
  "flexor-curto-do-polegar": [
    ["o", "trapezio-osso"],
    ["o", "capitato"],
    ["i", "falange-proximal-da-mao-1"],
  ],
  "oponente-do-polegar": [
    ["o", "trapezio-osso"],
    ["i", "metacarpal-1"],
  ],
  "adutor-do-polegar": [
    ["o", "capitato"],
    ["o", "metacarpal-3"],
    ["i", "falange-proximal-da-mao-1"],
  ],
  "abdutor-do-dedo-minimo-da-mao": [
    ["o", "pisiforme"],
    ["i", "falange-proximal-da-mao-5"],
  ],
  "flexor-curto-do-dedo-minimo-da-mao": [
    ["o", "hamato"],
    ["i", "falange-proximal-da-mao-5"],
  ],
  "oponente-do-dedo-minimo": [
    ["o", "hamato"],
    ["i", "metacarpal-5"],
  ],
  "interosseos-palmares": [
    ["o", "metacarpal-2"],
    ["o", "metacarpal-4"],
    ["o", "metacarpal-5"],
    ["i", "falanges-proximais-da-mao"],
  ],
  "interosseos-dorsais-da-mao": [
    ["o", "metacarpal-2"],
    ["o", "metacarpal-3"],
    ["o", "metacarpal-4"],
    ["i", "falanges-proximais-da-mao"],
  ],

  /* ---------------- quadril ---------------- */
  "gluteo-maximo": [
    ["o", "osso-do-quadril"],
    ["o", "sacro"],
    ["i", "femur"],
  ],
  "gluteo-medio": [
    ["o", "osso-do-quadril"],
    ["i", "femur"],
  ],
  "gluteo-minimo": [
    ["o", "osso-do-quadril"],
    ["i", "femur"],
  ],
  "tensor-da-fascia-lata": [["o", "osso-do-quadril"]],
  piriforme: [
    ["o", "sacro"],
    ["i", "femur"],
  ],
  "obturador-interno": [
    ["o", "osso-do-quadril"],
    ["i", "femur"],
  ],
  "gemeo-superior": [
    ["o", "osso-do-quadril"],
    ["i", "femur"],
  ],
  "gemeo-inferior": [
    ["o", "osso-do-quadril"],
    ["i", "femur"],
  ],
  "quadrado-femoral": [
    ["o", "osso-do-quadril"],
    ["i", "femur"],
  ],
  "obturador-externo": [
    ["o", "osso-do-quadril"],
    ["i", "femur"],
  ],
  "trato-iliotibial": [
    ["o", "osso-do-quadril"],
    ["i", "tibia"],
  ],

  /* ---------------- coxa ---------------- */
  sartorio: [
    ["o", "osso-do-quadril"],
    ["i", "tibia"],
  ],
  "reto-femoral": [
    ["o", "osso-do-quadril"],
    ["i", "patela"],
  ],
  "vasto-lateral": [
    ["o", "femur"],
    ["i", "patela"],
  ],
  "vasto-medial": [
    ["o", "femur"],
    ["i", "patela"],
  ],
  "vasto-intermedio": [
    ["o", "femur"],
    ["i", "patela"],
  ],
  "adutor-longo": [
    ["o", "osso-do-quadril"],
    ["i", "femur"],
  ],
  "adutor-curto": [
    ["o", "osso-do-quadril"],
    ["i", "femur"],
  ],
  "adutor-magno": [
    ["o", "osso-do-quadril"],
    ["i", "femur"],
  ],
  gracil: [
    ["o", "osso-do-quadril"],
    ["i", "tibia"],
  ],
  pectineo: [
    ["o", "osso-do-quadril"],
    ["i", "femur"],
  ],
  "biceps-femoral": [
    ["o", "osso-do-quadril"],
    ["o", "femur"],
    ["i", "fibula"],
  ],
  semitendineo: [
    ["o", "osso-do-quadril"],
    ["i", "tibia"],
  ],
  semimembranaceo: [
    ["o", "osso-do-quadril"],
    ["i", "tibia"],
  ],

  /* ---------------- perna ---------------- */
  "tibial-anterior": [
    ["o", "tibia"],
    ["i", "cuneiforme-medial"],
    ["i", "metatarsal-1"],
  ],
  "extensor-longo-dos-dedos": [
    ["o", "tibia"],
    ["o", "fibula"],
    ["i", "falanges-distais-do-pe"],
  ],
  "extensor-longo-do-halux": [
    ["o", "fibula"],
    ["i", "falange-distal-do-pe-1"],
  ],
  "fibular-terceiro": [
    ["o", "fibula"],
    ["i", "metatarsal-5"],
  ],
  "fibular-longo": [
    ["o", "fibula"],
    ["i", "metatarsal-1"],
    ["i", "cuneiforme-medial"],
  ],
  "fibular-curto": [
    ["o", "fibula"],
    ["i", "metatarsal-5"],
  ],
  gastrocnemio: [
    ["o", "femur"],
    ["i", "calcaneo"],
  ],
  soleo: [
    ["o", "tibia"],
    ["o", "fibula"],
    ["i", "calcaneo"],
  ],
  "plantar-musculo": [["o", "femur"]],
  "tendao-do-calcaneo": [["i", "calcaneo"]],
  popliteo: [
    ["o", "femur"],
    ["i", "tibia"],
  ],
  "flexor-longo-dos-dedos": [
    ["o", "tibia"],
    ["i", "falanges-distais-do-pe"],
  ],
  "flexor-longo-do-halux": [
    ["o", "fibula"],
    ["i", "falange-distal-do-pe-1"],
  ],
  "tibial-posterior": [
    ["o", "tibia"],
    ["o", "fibula"],
    ["i", "navicular"],
    ["i", "cuneiforme-medial"],
  ],

  /* ---------------- pé ---------------- */
  "extensor-curto-dos-dedos": [["o", "calcaneo"]],
  "extensor-curto-do-halux": [
    ["o", "calcaneo"],
    ["i", "falange-proximal-do-pe-1"],
  ],
  "abdutor-do-halux": [
    ["o", "calcaneo"],
    ["i", "falange-proximal-do-pe-1"],
  ],
  "flexor-curto-dos-dedos": [
    ["o", "calcaneo"],
    ["i", "falanges-medias-do-pe"],
  ],
  "abdutor-do-dedo-minimo-do-pe": [
    ["o", "calcaneo"],
    ["i", "falange-proximal-do-pe-5"],
  ],
  "quadrado-plantar": [["o", "calcaneo"]],
  "flexor-curto-do-halux": [
    ["o", "cuboide"],
    ["o", "cuneiforme-lateral"],
    ["i", "falange-proximal-do-pe-1"],
  ],
  "adutor-do-halux": [
    ["o", "metatarsal-2"],
    ["o", "metatarsal-3"],
    ["o", "metatarsal-4"],
    ["i", "falange-proximal-do-pe-1"],
  ],
  "flexor-curto-do-dedo-minimo-do-pe": [
    ["o", "metatarsal-5"],
    ["i", "falange-proximal-do-pe-5"],
  ],
  "interosseos-plantares": [
    ["o", "metatarsal-3"],
    ["o", "metatarsal-4"],
    ["o", "metatarsal-5"],
    ["i", "falanges-proximais-do-pe"],
  ],
  "interosseos-dorsais-do-pe": [
    ["o", "metatarsal-2"],
    ["o", "metatarsal-3"],
    ["o", "metatarsal-4"],
    ["i", "falanges-proximais-do-pe"],
  ],
};

/** Índice inverso: osso -> { origem: [músculos], insercao: [músculos] }. */
export const MUSCULOS_DO_OSSO = {};
for (const [musculo, lista] of Object.entries(FIXACOES)) {
  for (const [tipo, osso] of lista) {
    const r = (MUSCULOS_DO_OSSO[osso] ||= { origem: [], insercao: [] });
    r[tipo === "o" ? "origem" : "insercao"].push(musculo);
  }
}
