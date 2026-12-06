// Coluna vertebral: atlas, áxis, vértebras cervicais, torácicas e lombares, sacro e discos.
// As vértebras típicas são geradas a partir das características da região,
// mais as particularidades de cada uma.

import { a } from "./util";

/* ---------- acidentes comuns a toda vértebra típica ---------- */

const ACIDENTES_GERAIS = [
  a(
    "articular",
    "Corpo vertebral",
    "Parte anterior que suporta peso; une-se aos discos intervertebrais.",
    "corpo-vertebral",
  ),
  a(
    "processo",
    "Processo espinhoso",
    "Projeção posterior; fixação de ligamentos interespinal e supraespinal e de músculos do dorso.",
    "processo-espinhoso",
  ),
  a(
    "processo",
    "Processos transversos",
    "Projeções laterais; fixação de músculos e ligamentos.",
    "processo-transverso",
  ),
  a(
    "articular",
    "Processos articulares superiores e inferiores",
    "Formam as articulações dos processos articulares (zigapofisárias).",
  ),
  a(
    "linha",
    "Pedículos e lâminas",
    "Formam o arco vertebral; a pars interarticularis fica entre os processos articulares.",
  ),
  a(
    "forame",
    "Forame vertebral",
    "Juntos, formam o canal vertebral, que contém a medula e as meninges.",
  ),
  a(
    "incisura",
    "Incisuras vertebrais superior e inferior",
    "Formam o forame intervertebral, por onde sai o nervo espinal.",
  ),
];

/* ---------- cervicais ---------- */

const ACIDENTES_CERVICAIS = [
  a(
    "forame",
    "Forame transversário",
    "Passagem da artéria e veia vertebrais (a artéria entra em C6).",
  ),
  a(
    "tuberosidade",
    "Tubérculos anterior e posterior do processo transverso",
    "Fixação dos escalenos e do levantador da escápula.",
  ),
  a("sulco", "Sulco do nervo espinal", "Na face superior do processo transverso."),
  a(
    "processo",
    "Uncos do corpo (processos unciformes)",
    "Bordas elevadas que formam as articulações uncovertebrais.",
  ),
];

const CERVICAL = {
  3: { extra: "Vértebra cervical típica." },
  4: {
    extra:
      "Vértebra cervical típica; nível aproximado da bifurcação da carótida comum (margem superior da cartilagem tireóidea).",
  },
  5: {
    extra: "Vértebra cervical típica; o disco C5–C6 é um dos mais acometidos por hérnia.",
  },
  6: {
    extra:
      "Tubérculo anterior do processo transverso muito saliente (tubérculo carótico), contra o qual a carótida comum pode ser comprimida. Nível da cartilagem cricóidea e do início do esôfago e da traqueia.",
    acidentes: [
      a(
        "tuberosidade",
        "Tubérculo carótico",
        "Tubérculo anterior do processo transverso de C6; referência para compressão da carótida e bloqueio do gânglio estrelado.",
      ),
    ],
  },
  7: {
    nome: "Vértebra C7 (vértebra proeminente)",
    extra:
      "Processo espinhoso longo e não bífido, o primeiro facilmente palpável na nuca. O forame transversário é pequeno e geralmente não contém a artéria vertebral (só veias).",
    acidentes: [
      a(
        "processo",
        "Processo espinhoso longo e não bífido",
        "Palpável na base do pescoço; marco para contar as vértebras.",
      ),
    ],
  },
};

function vertebraCervical(n) {
  const c = CERVICAL[n];
  return {
    id: `vertebra-c${n}`,
    nome: c.nome || `Vértebra C${n}`,
    latim: `Vertebra cervicalis ${["", "", "", "III", "IV", "V", "VI", "VII"][n]}`,
    regiao: "Pescoço",
    grupo: "vertebras-cervicais",
    resumo: `${n}ª vértebra cervical. ${c.extra.split(".")[0]}.`,
    descricao: `Corpo pequeno e retangular, com uncos laterais; forame vertebral grande e triangular; processos articulares em plano oblíquo (permitem flexão, extensão e rotação); processo espinhoso curto e bífido (C3–C6). ${c.extra}`,
    acidentes: [...ACIDENTES_GERAIS, ...ACIDENTES_CERVICAIS, ...(c.acidentes || [])],
    relacoes: `Medula cervical no canal; raiz C${n + 1 > 8 ? 8 : n + 1} sai pelo forame abaixo dela (as raízes cervicais saem acima da vértebra de mesmo número). Artéria vertebral nos forames transversários.`,
    vasos: "Ramos das artérias vertebrais e cervicais ascendentes.",
    nervos:
      "Ramos meníngeos recorrentes; articulações zigapofisárias pelos ramos posteriores.",
    clinica:
      n === 7
        ? "Marco palpável para exame físico e punções. Costela cervical (em C7) pode comprimir o plexo braquial e a artéria subclávia."
        : "Osteófitos uncovertebrais podem comprimir raízes (radiculopatia) e a artéria vertebral. Fraturas por hiperflexão e hiperextensão em acidentes.",
  };
}

/* ---------- torácicas ---------- */

const ACIDENTES_TORACICOS = [
  a(
    "articular",
    "Fóveas costais superior e inferior do corpo",
    "Articulam-se com as cabeças das costelas.",
  ),
  a(
    "articular",
    "Fóvea costal do processo transverso",
    "Articula-se com o tubérculo da costela de mesmo número.",
  ),
];

const TORACICA = {
  1: {
    extra:
      "Fóvea costal superior completa para a 1ª costela e meia fóvea inferior para a 2ª. Processo espinhoso longo e quase horizontal, semelhante ao de C7.",
    acidentes: [
      a("articular", "Fóvea costal superior completa", "Para a cabeça da 1ª costela."),
    ],
  },
  2: { extra: "Vértebra torácica típica, com corpo ainda semelhante ao cervical." },
  3: { extra: "Vértebra torácica típica." },
  4: {
    extra:
      "Vértebra torácica típica; o disco T4–T5 está no plano do ângulo do esterno (bifurcação da traqueia, arco da aorta).",
  },
  5: {
    extra:
      "Vértebra torácica típica; a aorta descendente apoia-se no lado esquerdo do corpo.",
  },
  6: { extra: "Vértebra torácica típica." },
  7: {
    extra:
      "Vértebra torácica típica; o processo espinhoso fica ao nível do ângulo inferior da escápula.",
  },
  8: {
    extra:
      "Vértebra torácica típica; nível do forame da veia cava inferior no diafragma.",
  },
  9: {
    extra:
      "Pode não ter a meia fóvea costal inferior (quando a 10ª costela se articula só com T10).",
  },
  10: {
    extra:
      "Uma só fóvea costal completa no corpo, para a 10ª costela; nível do hiato esofágico.",
    acidentes: [
      a("articular", "Fóvea costal única completa", "Para a cabeça da 10ª costela."),
    ],
  },
  11: {
    extra:
      "Fóvea costal completa no pedículo e sem fóvea no processo transverso (a 11ª costela não tem tubérculo articular).",
    acidentes: [
      a(
        "articular",
        "Fóvea costal única, sem fóvea transversal",
        "Costela flutuante: articula-se só pela cabeça.",
      ),
    ],
  },
  12: {
    extra:
      "Vértebra de transição: processos articulares inferiores lombares (no plano sagital), processo transverso curto com tubérculos mamilar e acessório. Nível do hiato aórtico.",
    acidentes: [
      a("articular", "Fóvea costal única, sem fóvea transversal", "Para a 12ª costela."),
      a(
        "tuberosidade",
        "Tubérculos mamilar e acessório",
        "Como nas lombares; fixação do multífido e intertransversários.",
      ),
    ],
  },
};

const ROMANOS = [
  "",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
  "XII",
];

function vertebraToracica(n) {
  const t = TORACICA[n];
  return {
    id: `vertebra-t${n}`,
    nome: `Vértebra T${n}`,
    latim: `Vertebra thoracica ${ROMANOS[n]}`,
    regiao: "Tórax",
    grupo: "vertebras-toracicas",
    resumo: `${n}ª vértebra torácica. ${t.extra.split(".")[0]}.`,
    descricao: `Corpo em forma de coração com fóveas costais, forame vertebral pequeno e circular, processos articulares no plano frontal (favorecem rotação, limitam flexão), processo espinhoso longo e inclinado para baixo. ${t.extra}`,
    acidentes: [
      ...ACIDENTES_GERAIS,
      ...(n <= 10 ? ACIDENTES_TORACICOS : []),
      ...(t.acidentes || []),
    ],
    relacoes:
      "Medula torácica no canal; nervo T" +
      n +
      " sai pelo forame intervertebral abaixo dela. Aorta à esquerda, ázigo à direita, ducto torácico anterior aos corpos.",
    vasos: "Artérias intercostais posteriores.",
    nervos: "Ramos meníngeos e posteriores dos nervos torácicos.",
    clinica:
      n >= 11
        ? "Junção toracolombar (T11–L2) é o local mais comum de fraturas da coluna no trauma."
        : "Sede comum de fraturas osteoporóticas por compressão e de metástases; escoliose idiopática acomete sobretudo a coluna torácica.",
  };
}

/* ---------- lombares ---------- */

const ACIDENTES_LOMBARES = [
  a(
    "tuberosidade",
    "Processo mamilar",
    "Na margem posterior do processo articular superior; fixação do multífido.",
  ),
  a(
    "tuberosidade",
    "Processo acessório",
    "Na base do processo costal; fixação dos intertransversários.",
  ),
  a(
    "linha",
    "Pars interarticularis",
    "Istmo entre os processos articulares; local da espondilólise.",
  ),
];

const LOMBAR = {
  1: { extra: "O cone medular termina geralmente no nível de L1–L2." },
  2: {
    extra:
      "Abaixo dela o canal contém a cauda equina; os pilares do diafragma fixam-se nos corpos de L1–L3.",
  },
  3: { extra: "Processos costais mais longos da região lombar." },
  4: {
    extra:
      "A linha que une as cristas ilíacas (linha de Tuffier) passa no processo espinhoso de L4: referência para punção lombar; bifurcação da aorta.",
  },
  5: {
    extra:
      "A maior vértebra móvel: corpo mais alto à frente (em cunha), processos transversos robustos ligados ao ílio pelo ligamento iliolombar. Articula-se com o sacro.",
    acidentes: [
      a("processo", "Processos transversos robustos", "Fixação do ligamento iliolombar."),
    ],
  },
};

function vertebraLombar(n) {
  const l = LOMBAR[n];
  return {
    id: `vertebra-l${n}`,
    nome: `Vértebra L${n}`,
    latim: `Vertebra lumbalis ${ROMANOS[n]}`,
    regiao: "Abdome",
    grupo: "vertebras-lombares",
    resumo: `${n}ª vértebra lombar. ${l.extra.split(".")[0]}.`,
    descricao: `Corpo grande e reniforme, forame vertebral triangular, processos costais (transversos) longos, processos articulares no plano sagital (favorecem flexão-extensão, limitam rotação) e processo espinhoso quadrilátero e horizontal. ${l.extra}`,
    acidentes: [...ACIDENTES_GERAIS, ...ACIDENTES_LOMBARES, ...(l.acidentes || [])],
    relacoes: `Psoas maior e quadrado do lombo lateralmente; raiz L${n} sai pelo forame abaixo dela.`,
    vasos: "Artérias lombares (da aorta).",
    nervos: "Ramos meníngeos e posteriores dos nervos lombares.",
    clinica:
      n >= 4
        ? "Hérnias de disco L4–L5 e L5–S1 são as mais comuns; a hérnia posterolateral comprime a raiz que sai abaixo. Espondilólise e espondilolistese em L5."
        : "Punção lombar deve ficar abaixo de L2 para não atingir o cone medular.",
  };
}

/* ---------- lista final ---------- */

export default [
  {
    id: "atlas-c1",
    nome: "Atlas (C1)",
    latim: "Atlas",
    regiao: "Pescoço",
    grupo: "vertebras-cervicais",
    resumo:
      "Primeira vértebra cervical; anel ósseo sem corpo e sem processo espinhoso que sustenta o crânio.",
    descricao:
      "Formado por arcos anterior e posterior e duas massas laterais. As faces articulares superiores recebem os côndilos occipitais (articulação atlanto-occipital: flexão-extensão) e as inferiores articulam-se com o áxis.",
    acidentes: [
      a(
        "tuberosidade",
        "Tubérculo anterior",
        "No arco anterior; fixação do longo do pescoço e do ligamento longitudinal anterior.",
        "tuberculo-anterior-atlas",
      ),
      a(
        "tuberosidade",
        "Tubérculo posterior",
        "Rudimento do processo espinhoso; origem do reto posterior menor da cabeça.",
        "tuberculo-posterior-atlas",
      ),
      a(
        "articular",
        "Fóvea do dente",
        "Face posterior do arco anterior; articula-se com o dente do áxis.",
      ),
      a(
        "articular",
        "Faces articulares superiores",
        "Côncavas, recebem os côndilos occipitais.",
      ),
      a(
        "articular",
        "Faces articulares inferiores",
        "Articulam-se com o áxis (articulações atlantoaxiais laterais).",
      ),
      a("linha", "Massas laterais", "Suportam o peso do crânio."),
      a(
        "tuberosidade",
        "Tubérculo do ligamento transverso",
        "Face medial da massa lateral; fixa o ligamento transverso do atlas.",
      ),
      a(
        "processo",
        "Processos transversos",
        "Longos e largos, palpáveis entre o mastoide e o ângulo da mandíbula.",
        "processo-transverso",
      ),
      a("forame", "Forame transversário", "Passagem da artéria vertebral."),
      a(
        "sulco",
        "Sulco da artéria vertebral",
        "Face superior do arco posterior; artéria vertebral e nervo suboccipital.",
      ),
    ],
    relacoes: "Artéria vertebral cruza o arco posterior antes de entrar no forame magno.",
    vasos: "Ramos das artérias vertebrais.",
    nervos: "Ramo posterior de C1 (nervo suboccipital).",
    clinica:
      "Fratura de Jefferson: fratura em explosão do anel por carga axial (mergulho em água rasa).",
  },
  {
    id: "axis-c2",
    nome: "Áxis (C2)",
    latim: "Axis",
    regiao: "Pescoço",
    grupo: "vertebras-cervicais",
    resumo: "Segunda vértebra cervical, caracterizada pelo dente (processo odontoide).",
    descricao:
      "O dente articula-se com o arco anterior do atlas, mantido pelo ligamento transverso. A articulação atlantoaxial mediana é responsável por cerca de metade da rotação do pescoço.",
    acidentes: [
      a(
        "processo",
        "Dente do áxis",
        "Pivô da rotação; fixação dos ligamentos alares e do ápice do dente.",
        "dente-do-axis",
      ),
      a(
        "articular",
        "Faces articulares anterior e posterior do dente",
        "Para o atlas e para o ligamento transverso.",
      ),
      a("articular", "Faces articulares superiores", "Grandes e planas, para o atlas."),
      a("articular", "Corpo", "Une-se ao disco C2–C3.", "corpo-vertebral"),
      a(
        "processo",
        "Processo espinhoso",
        "Robusto e bífido; primeiro palpável abaixo do occipital.",
        "processo-espinhoso",
      ),
      a("forame", "Forames transversários", "Artéria vertebral."),
    ],
    relacoes: "Ligamentos alares e transverso do atlas estabilizam o dente.",
    vasos: "Artérias vertebrais.",
    nervos: "Ramos de C2.",
    clinica:
      "Fraturas do dente (tipos I–III). Fratura do enforcado: fratura bilateral dos pedículos de C2 por hiperextensão.",
  },
  ...[3, 4, 5, 6, 7].map(vertebraCervical),
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(vertebraToracica),
  ...[1, 2, 3, 4, 5].map(vertebraLombar),
  {
    id: "sacro",
    nome: "Sacro",
    latim: "Os sacrum",
    regiao: "Pelve",
    grupo: "coluna-vertebral",
    resumo: "Osso triangular formado pela fusão das cinco vértebras sacrais.",
    descricao:
      "Forma a parede posterior da pelve e articula-se com os ossos do quadril nas articulações sacroilíacas, transmitindo o peso do tronco aos membros inferiores.",
    acidentes: [
      a(
        "articular",
        "Base do sacro e promontório",
        "Face superior de S1; o promontório é a margem anterior saliente.",
        "promontorio",
      ),
      a(
        "linha",
        "Asas do sacro",
        "Laterais à base; cruzadas pelo tronco lombossacral.",
        "asa-do-sacro",
      ),
      a("articular", "Face auricular", "Articula-se com o ílio (sacroilíaca)."),
      a(
        "tuberosidade",
        "Tuberosidade sacral",
        "Fixação dos ligamentos sacroilíacos interósseo e posterior.",
      ),
      a(
        "forame",
        "Forames sacrais anteriores",
        "Ramos anteriores dos nervos sacrais (plexo sacral).",
      ),
      a("forame", "Forames sacrais posteriores", "Ramos posteriores dos nervos sacrais."),
      a(
        "forame",
        "Canal sacral",
        "Continuação do canal vertebral; contém a cauda equina e o fim do saco dural (S2).",
      ),
      a(
        "forame",
        "Hiato sacral",
        "Abertura inferior do canal; acesso da anestesia caudal.",
      ),
      a(
        "linha",
        "Crista sacral mediana",
        "Processos espinhosos fundidos.",
        "crista-sacral-mediana",
      ),
      a(
        "linha",
        "Cristas sacrais medial e lateral",
        "Processos articulares e transversos fundidos.",
      ),
      a("processo", "Cornos sacrais", "Limitam o hiato sacral; palpáveis."),
      a("tuberosidade", "Ápice", "Articula-se com o cóccix.", "apice-do-sacro"),
    ],
    relacoes: "Reto e mesorreto anteriormente; plexo sacral sobre o piriforme.",
    vasos: "Artérias sacrais laterais e sacral mediana.",
    nervos: "Atravessado pelos ramos dos nervos sacrais.",
    clinica:
      "Anestesia caudal pelo hiato sacral. Sacroileíte nas espondiloartrites. Fraturas sacrais por insuficiência em idosos.",
  },
  {
    id: "discos-intervertebrais",
    nome: "Discos intervertebrais",
    latim: "Disci intervertebrales",
    regiao: "Coluna vertebral",
    grupo: "coluna-vertebral",
    modelo: "Discos de C2–C3 a L5–S1.",
    resumo:
      "Articulações fibrocartilagíneas entre os corpos vertebrais, que absorvem impacto e permitem movimento.",
    descricao:
      "Cada disco tem anel fibroso externo (lamelas concêntricas) e núcleo pulposo central gelatinoso. Não há disco entre occipital e atlas nem entre atlas e áxis. Respondem por cerca de um quarto da altura da coluna.",
    acidentes: [
      a(
        "linha",
        "Anel fibroso",
        "Lamelas de fibrocartilagem com fibras cruzadas; mais fino posteriormente.",
      ),
      a(
        "articular",
        "Núcleo pulposo",
        "Centro gelatinoso, rico em água e proteoglicanos; perde água com a idade.",
      ),
      a(
        "fossa",
        "Lâminas cartilagíneas (placas terminais)",
        "Cartilagem hialina entre o disco e o corpo; via de nutrição.",
      ),
    ],
    relacoes: "Ligamento longitudinal posterior (mais estreito lateralmente) e anterior.",
    vasos: "Avascular no adulto (nutrição por difusão).",
    nervos: "Terço externo do anel: nervo sinuvertebral (meníngeo recorrente).",
    clinica:
      "Hérnia discal posterolateral comprime a raiz que sai abaixo (ex.: L4–L5 comprime L5). Degeneração discal reduz altura e estreita os forames.",
  },
];
