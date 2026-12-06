// Sistema nervoso completo: junta as fichas do encéfalo (BodyParts3D) com as
// estruturas esquemáticas e organiza tudo numa hierarquia SNC / SNP / SNA.

import { GRUPOS_CENTRAIS, CENTRAIS } from "./central";
import { GRUPOS_PERIFERICOS, PERIFERICOS } from "./periferico";
import { ESPINAIS } from "./espinais";
import { GRUPOS_CRANIANOS, CRANIANOS, AUTONOMOS } from "./cranianos";
import { GRUPOS_COMPLEMENTARES, COMPLEMENTOS } from "./complementos";

/** Grupo de cada ficha do encéfalo que veio do modelo original. */
const GRUPO_DO_ENCEFALO = {
  "lobo-frontal": "cortex-cerebral",
  "giro-pre-central": "cortex-cerebral",
  "giro-pos-central": "cortex-cerebral",
  "lobo-parietal": "cortex-cerebral",
  "lobo-temporal": "cortex-cerebral",
  "lobo-occipital": "cortex-cerebral",
  insula: "cortex-cerebral",
  "lobo-limbico": "cortex-cerebral",
  hipocampo: "nucleos-da-base",
  "corpo-amigdaloide": "nucleos-da-base",
  "nucleo-caudado": "nucleos-da-base",
  "nucleo-lentiforme": "nucleos-da-base",
  "substancia-branca-cerebral": "substancia-branca-e-comissuras",
  "corpo-caloso": "substancia-branca-e-comissuras",
  fornice: "substancia-branca-e-comissuras",
  "capsula-interna": "substancia-branca-e-comissuras",
  "comissuras-cerebrais": "substancia-branca-e-comissuras",
  "septo-pelucido": "substancia-branca-e-comissuras",
  talamo: "diencefalo",
  hipotalamo: "diencefalo",
  epitalamo: "diencefalo",
  mesencefalo: "tronco-encefalico",
  ponte: "tronco-encefalico",
  bulbo: "tronco-encefalico",
  cerebelo: "encefalo",
  "sistema-ventricular": "ventriculos-e-liquor",
  "plexo-corioide": "ventriculos-e-liquor",
  "via-optica": "nervos-cranianos",
  "bulbo-do-olho": "encefalo",
};

/** A via óptica do modelo faz o papel do nervo óptico (II) na lista dos cranianos. */
function ajustar(e) {
  const grupo = GRUPO_DO_ENCEFALO[e.id];
  const f = grupo && !e.grupo ? { ...e, grupo } : e;
  if (e.id === "via-optica")
    return { ...f, numero: "II", nome: "Nervo óptico e via óptica (II)" };
  return f;
}

const ORDEM_CRANIANOS = [
  "I",
  "II",
  "III",
  "IV",
  "V",
  "V1",
  "V2",
  "V3",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
  "XII",
];

export function organizarNervoso(fichasDoEncefalo) {
  const encefalo = fichasDoEncefalo.map(ajustar);
  const otica = encefalo.find((e) => e.id === "via-optica");
  const cranianos = [...CRANIANOS, ...(otica ? [otica] : [])].sort(
    (x, y) => ORDEM_CRANIANOS.indexOf(x.numero) - ORDEM_CRANIANOS.indexOf(y.numero),
  );
  return [
    ...GRUPOS_CENTRAIS,
    ...encefalo.filter((e) => e.id !== "via-optica"),
    ...CENTRAIS,
    ...GRUPOS_PERIFERICOS,
    ...GRUPOS_CRANIANOS,
    ...cranianos,
    ...ESPINAIS,
    ...PERIFERICOS,
    ...AUTONOMOS,
    ...GRUPOS_COMPLEMENTARES,
    ...COMPLEMENTOS,
  ];
}
