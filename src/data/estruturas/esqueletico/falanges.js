// Falanges individuais da mão e do pé (14 em cada mão e em cada pé).
// Cada uma é uma peça própria no modelo 3D; as fileiras (proximais, médias,
// distais) são os grupos que as reúnem.

import { a } from "./util";

const ROMANO = ["", "I", "II", "III", "IV", "V"];

const DEDOS = {
  mao: ["", "polegar", "indicador", "dedo médio", "anular", "dedo mínimo"],
  pe: ["", "hálux", "2º dedo", "3º dedo", "4º dedo", "dedo mínimo"],
};

const LATIM_DEDO = {
  mao: ["", "pollicis", "indicis", "digiti medii", "digiti anularis", "digiti minimi"],
  pe: [
    "",
    "hallucis",
    "digiti II pedis",
    "digiti III pedis",
    "digiti IV pedis",
    "digiti minimi pedis",
  ],
};

const FILEIRA = {
  proximal: { nome: "proximal", latim: "proximalis", grupo: "proximais" },
  media: { nome: "média", latim: "media", grupo: "medias" },
  distal: { nome: "distal", latim: "distalis", grupo: "distais" },
};

/** Inserções e particularidades de cada falange (mão). */
const DETALHES_MAO = {
  "proximal-1": {
    acidentes: [
      a(
        "tuberosidade",
        "Tubérculo lateral da base",
        "Inserção do abdutor curto e do flexor curto do polegar.",
      ),
      a("tuberosidade", "Tubérculo medial da base", "Inserção do adutor do polegar."),
      a("tuberosidade", "Base dorsal", "Inserção do extensor curto do polegar."),
    ],
    nota: "O polegar tem só duas falanges: a cabeça articula-se direto com a falange distal.",
    clinica:
      "Lesão do ligamento colateral ulnar da metacarpofalângica ('polegar do esquiador'); lesão de Stener quando a aponeurose do adutor se interpõe.",
  },
  "distal-1": {
    acidentes: [
      a("tuberosidade", "Base palmar", "Inserção do flexor longo do polegar."),
      a("tuberosidade", "Base dorsal", "Inserção do extensor longo do polegar."),
    ],
    clinica:
      "Ruptura do extensor longo do polegar é complicação tardia da fratura de Colles.",
  },
  "proximal-5": {
    acidentes: [
      a(
        "tuberosidade",
        "Tubérculo medial da base",
        "Inserção do abdutor e do flexor curto do dedo mínimo.",
      ),
    ],
  },
  "proximal-2": {
    acidentes: [
      a(
        "tuberosidade",
        "Tubérculo lateral da base",
        "Inserção do 1º interósseo dorsal e do 1º lumbrical (via expansão extensora).",
      ),
    ],
  },
};

/** Inserções e particularidades de cada falange (pé). */
const DETALHES_PE = {
  "proximal-1": {
    acidentes: [
      a(
        "tuberosidade",
        "Tubérculo medial da base",
        "Inserção do abdutor do hálux e da cabeça medial do flexor curto do hálux.",
      ),
      a(
        "tuberosidade",
        "Tubérculo lateral da base",
        "Inserção do adutor do hálux e da cabeça lateral do flexor curto do hálux.",
      ),
      a("tuberosidade", "Base dorsal", "Inserção do extensor curto do hálux."),
    ],
    nota: "O hálux tem só duas falanges; os sesamoides ficam sob a cabeça do I metatarsal.",
    clinica:
      "Hálux valgo (joanete): desvio lateral da falange proximal. 'Turf toe': entorse da 1ª metatarsofalângica em hiperextensão.",
  },
  "distal-1": {
    acidentes: [
      a("tuberosidade", "Base plantar", "Inserção do flexor longo do hálux."),
      a("tuberosidade", "Base dorsal", "Inserção do extensor longo do hálux."),
    ],
    clinica: "Unha encravada; fraturas por esmagamento com hematoma subungueal.",
  },
  "media-5": {
    nota: "Pode estar fundida à falange distal (variação frequente).",
  },
};

function falange(regiao, fileira, n) {
  const mao = regiao === "mao";
  const dedo = DEDOS[regiao][n];
  const f = FILEIRA[fileira];
  const detalhes = (mao ? DETALHES_MAO : DETALHES_PE)[`${fileira}-${n}`] || {};
  const doDedo = `do ${dedo}`;

  // segmento seguinte: no polegar e no hálux a proximal articula-se com a distal
  const proxima = fileira === "proximal" ? (n === 1 ? "distal" : "média") : "distal";
  const anterior =
    fileira === "proximal"
      ? `cabeça do ${mao ? "metacarpal" : "metatarsal"} ${ROMANO[n]}`
      : `cabeça da falange ${fileira === "media" || n === 1 ? "proximal" : "média"}`;

  const base = a(
    "articular",
    "Base",
    `${fileira === "proximal" ? "Côncava, única" : "Com duas fóveas separadas por crista"}; articula-se com a ${anterior}.`,
    "base-da-falange",
  );

  const geral =
    fileira === "distal"
      ? [
          base,
          a(
            "tuberosidade",
            "Tuberosidade da falange distal",
            mao
              ? "Em ferradura; sustenta a polpa e o leito ungueal."
              : "Sustenta a polpa sob a unha.",
            "tuberosidade-da-falange-distal",
          ),
        ]
      : [
          base,
          a(
            "linha",
            "Corpo",
            mao
              ? "Face palmar plana, com bordas para a bainha fibrosa dos flexores."
              : "Curto e estreito.",
          ),
          a(
            "articular",
            "Cabeça (tróclea)",
            `Articula-se com a falange ${proxima} (${n === 1 ? "interfalângica" : fileira === "proximal" ? "interfalângica proximal" : "interfalângica distal"}).`,
            "cabeca-da-falange",
          ),
        ];

  if (fileira === "media" && mao) {
    geral.push(
      a(
        "tuberosidade",
        "Cristas laterais do corpo",
        "Inserção do flexor superficial dos dedos.",
      ),
      a("tuberosidade", "Base dorsal", "Inserção da banda central do extensor."),
    );
  }
  if (fileira === "distal" && n !== 1) {
    geral.push(
      a(
        "tuberosidade",
        `Base ${mao ? "palmar" : "plantar"}`,
        `Inserção do flexor ${mao ? "profundo dos dedos" : "longo dos dedos"}.`,
      ),
    );
    if (mao)
      geral.push(
        a("tuberosidade", "Base dorsal", "Inserção do tendão extensor terminal."),
      );
  }
  if (fileira === "media" && !mao) {
    geral.push(
      a("tuberosidade", "Laterais da base", "Inserção do flexor curto dos dedos."),
    );
  }

  const grupo = `falanges-${f.grupo}-${mao ? "da-mao" : "do-pe"}`;

  return {
    id: `falange-${fileira}-${mao ? "da-mao" : "do-pe"}-${n}`,
    nome: `Falange ${f.nome} ${doDedo} (${ROMANO[n]})`,
    latim: `Phalanx ${f.latim} ${LATIM_DEDO[regiao][n]}`,
    regiao: mao ? "Membro superior" : "Membro inferior",
    grupo,
    resumo: `Osso longo em miniatura do ${ROMANO[n]} dedo ${mao ? "da mão" : "do pé"}, na fileira ${f.nome}.`,
    descricao: [
      "Como todo osso longo, tem base (proximal), corpo e cabeça (distal).",
      detalhes.nota,
    ]
      .filter(Boolean)
      .join(" "),
    acidentes: [...geral, ...(detalhes.acidentes || [])],
    relacoes: mao
      ? "Tendões flexores na bainha fibrosa (polias anulares e cruciformes) na face palmar; aparelho extensor no dorso."
      : "Tendões flexores longo e curto na planta; extensores no dorso.",
    vasos: mao
      ? "Artérias digitais palmares próprias e dorsais."
      : "Artérias digitais plantares e dorsais.",
    nervos: mao
      ? n <= 3
        ? "Nervos digitais palmares próprios do mediano; dorsais do radial."
        : n === 4
          ? "Metade lateral pelo mediano, metade medial pelo ulnar."
          : "Nervos digitais do ulnar."
      : "Nervos digitais plantares (medial e lateral) e dorsais (fibulares).",
    clinica:
      detalhes.clinica ||
      (mao
        ? fileira === "distal"
          ? "Dedo em martelo (avulsão do extensor terminal) e dedo de jersey (avulsão do flexor profundo)."
          : fileira === "media"
            ? "Ruptura da banda central do extensor causa a deformidade em botoeira."
            : "Fraturas com desvio rotacional fazem os dedos se cruzarem ao fechar a mão."
        : "Dedos em garra e em martelo alteram o alinhamento entre as falanges."),
  };
}

const lista = [];
for (const regiao of ["mao", "pe"]) {
  for (const fileira of ["proximal", "media", "distal"]) {
    for (let n = 1; n <= 5; n++) {
      if (fileira === "media" && n === 1) continue; // polegar e hálux não têm média
      lista.push(falange(regiao, fileira, n));
    }
  }
}

export default lista;
