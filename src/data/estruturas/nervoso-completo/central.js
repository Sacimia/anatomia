// Sistema nervoso central: grupos do encéfalo, medula espinal e meninges.
// Medula, cauda equina e meninges espinais têm modelo esquemático
// (scripts/nervos_esquematicos.py), dentro do canal vertebral do modelo.

import { a } from "../esqueletico/util";

const ESQ = "Modelo esquemático: trajeto e posição aproximados.";

function g(id, nome, latim, regiao, pai, resumo, descricao, clinica, pontos) {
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
    pontos,
  };
}

export const GRUPOS_CENTRAIS = [
  g(
    "sistema-nervoso-central",
    "Sistema nervoso central",
    "Systema nervosum centrale",
    "Cabeça / Dorso",
    null,
    "Encéfalo e medula espinal, protegidos pelo crânio, pela coluna e pelas meninges.",
    "Recebe as informações sensitivas, as integra e comanda as respostas motoras e viscerais. A substância cinzenta (corpos de neurônios) fica no córtex e nos núcleos; a substância branca (axônios mielinizados) forma os tratos.",
    "Lesões do SNC (AVC, traumas, tumores) causam déficits conforme a área atingida; a lesão do neurônio motor superior dá paralisia espástica com reflexos aumentados.",
  ),
  g(
    "encefalo",
    "Encéfalo",
    "Encephalon",
    "Cabeça",
    "sistema-nervoso-central",
    "Cérebro (telencéfalo e diencéfalo), tronco encefálico e cerebelo.",
    "Pesa cerca de 1,4 kg e recebe 15% do débito cardíaco. Fica na cavidade craniana, envolvido pelas meninges e banhado pelo líquido cerebrospinal.",
    "Hipertensão intracraniana causa cefaleia, vômitos e papiledema; pode levar a herniações.",
  ),
  g(
    "telencefalo",
    "Telencéfalo",
    "Telencephalon",
    "Cabeça",
    "encefalo",
    "Os dois hemisférios cerebrais: córtex, substância branca e núcleos da base.",
    "Cada hemisfério tem lobos frontal, parietal, temporal, occipital, a ínsula e o lobo límbico. O córtex controla movimentos voluntários, sensibilidade consciente, linguagem, memória e comportamento.",
    "A lateralização da linguagem (hemisfério esquerdo na maioria) explica a afasia em AVCs à esquerda.",
  ),
  g(
    "cortex-cerebral",
    "Córtex cerebral e lobos",
    "Cortex cerebri",
    "Cabeça",
    "telencefalo",
    "Lobos frontal, parietal, temporal, occipital, ínsula e lobo límbico.",
    "O sulco central separa o giro pré-central (motor primário) do pós-central (somestésico primário); o sulco lateral separa o lobo temporal.",
    "O homúnculo mostra a representação do corpo nos giros pré e pós-central: mão e face ocupam áreas enormes.",
  ),
  g(
    "nucleos-da-base",
    "Núcleos da base e sistema límbico",
    "Nuclei basales",
    "Cabeça",
    "telencefalo",
    "Núcleo caudado, núcleo lentiforme (putame e globo pálido), corpo amigdaloide e hipocampo.",
    "Os núcleos da base modulam o movimento em circuitos com o córtex e o tálamo; o hipocampo e a amígdala fazem parte do sistema límbico (memória e emoção).",
    "Doença de Parkinson (via nigroestriatal) e de Huntington (atrofia do caudado). Doença de Alzheimer começa pelo hipocampo.",
  ),
  g(
    "substancia-branca-e-comissuras",
    "Substância branca e comissuras",
    "Substantia alba cerebri",
    "Cabeça",
    "telencefalo",
    "Corpo caloso, cápsula interna, fórnice, comissuras e septo pelúcido.",
    "Fibras de associação (no mesmo hemisfério), comissurais (entre hemisférios, como o corpo caloso) e de projeção (para baixo, como a cápsula interna).",
    "Um AVC pequeno na cápsula interna causa hemiplegia completa do lado oposto.",
  ),
  g(
    "diencefalo",
    "Diencéfalo",
    "Diencephalon",
    "Cabeça",
    "encefalo",
    "Tálamo, hipotálamo e epitálamo, em volta do terceiro ventrículo.",
    "O tálamo é a estação de relé para o córtex; o hipotálamo controla o sistema autônomo e a hipófise; o epitálamo contém a glândula pineal.",
    "Lesões talâmicas causam perda sensitiva e dor central (síndrome de Dejerine-Roussy).",
  ),
  g(
    "tronco-encefalico",
    "Tronco encefálico",
    "Truncus encephali",
    "Cabeça",
    "encefalo",
    "Mesencéfalo, ponte e bulbo: liga o cérebro à medula e abriga os núcleos dos nervos cranianos III a XII.",
    "Contém os centros respiratório e cardiovascular (bulbo), a formação reticular (vigília) e os tratos ascendentes e descendentes.",
    "Lesões do tronco dão síndromes 'cruzadas': nervo craniano do mesmo lado e hemiplegia do lado oposto.",
  ),
  g(
    "ventriculos-e-liquor",
    "Ventrículos e líquido cerebrospinal",
    "Ventriculi encephali",
    "Cabeça",
    "encefalo",
    "Sistema ventricular e plexos corioides, que produzem o líquido cerebrospinal.",
    "Ventrículos laterais → forames interventriculares → terceiro ventrículo → aqueduto do mesencéfalo → quarto ventrículo → espaço subaracnóideo; reabsorção nas granulações aracnóideas.",
    "Hidrocefalia obstrutiva (estenose do aqueduto) ou comunicante (má reabsorção).",
  ),
  g(
    "medula-e-meninges",
    "Medula espinal e meninges",
    "Medulla spinalis et meninges",
    "Dorso",
    "sistema-nervoso-central",
    "Medula espinal, cauda equina e meninges espinais.",
    "A medula ocupa o canal vertebral do forame magno até L1–L2 no adulto; abaixo, as raízes formam a cauda equina dentro do saco dural, que vai até S2.",
    "A punção lombar é feita entre L3–L4 ou L4–L5, abaixo do fim da medula.",
  ),
];

export const CENTRAIS = [
  {
    id: "medula-espinal",
    nome: "Medula espinal",
    latim: "Medulla spinalis",
    regiao: "Dorso",
    grupo: "medula-e-meninges",
    modelo: ESQ,
    resumo:
      "Cordão de tecido nervoso no canal vertebral, do forame magno até L1–L2; liga o encéfalo aos nervos espinais.",
    descricao:
      "Mede cerca de 45 cm e tem 31 segmentos (8 cervicais, 12 torácicos, 5 lombares, 5 sacrais e 1 coccígeo), cada um dando um par de nervos espinais. Em corte, a substância cinzenta em forma de H (cornos anterior motor, posterior sensitivo e lateral autônomo de T1 a L2) fica dentro da substância branca, organizada em funículos com os tratos.",
    acidentes: [
      a(
        "parte",
        "Intumescência cervical",
        "Alargamento de C4 a T1, origem do plexo braquial.",
        "intumescencia-cervical",
      ),
      a(
        "parte",
        "Intumescência lombossacral",
        "Alargamento de L1 a S3, origem dos plexos lombar e sacral.",
        "intumescencia-lombossacral",
      ),
      a(
        "parte",
        "Cone medular",
        "Extremidade afilada, no nível de L1–L2 no adulto (L3 no recém-nascido).",
        "cone-medular",
      ),
      a(
        "parte",
        "Filamento terminal",
        "Prolongamento da pia-máter do cone até o cóccix; fixa a medula.",
      ),
      a(
        "sulco",
        "Fissura mediana anterior e sulco mediano posterior",
        "Dividem a medula em metades direita e esquerda.",
      ),
      a(
        "sulco",
        "Sulcos laterais anterior e posterior",
        "Por onde saem as raízes anteriores (motoras) e entram as posteriores (sensitivas).",
      ),
      a(
        "camada",
        "Funículos anterior, lateral e posterior",
        "Colunas de substância branca com os tratos (ex.: corticospinal lateral no funículo lateral; fascículos grácil e cuneiforme no posterior).",
      ),
      a(
        "camada",
        "Cornos anterior, posterior e lateral",
        "Substância cinzenta: neurônios motores (anterior), sensitivos (posterior) e pré-ganglionares simpáticos (lateral, T1–L2).",
      ),
      a(
        "seio",
        "Canal central",
        "Resto da luz do tubo neural, continua com o quarto ventrículo.",
      ),
    ],
    relacoes:
      "Envolta pelas meninges; espaço extradural com gordura e plexo venoso vertebral interno entre a dura e o osso.",
    vasos:
      "Artéria espinal anterior (dois terços anteriores) e duas posteriores, reforçadas por radiculares; artéria radicular magna (de Adamkiewicz), geralmente à esquerda entre T9 e L2.",
    nervos: "Dá origem aos 31 pares de nervos espinais.",
    clinica:
      "Lesão medular completa causa paraplegia ou tetraplegia abaixo do nível. Hemissecção (Brown-Séquard): perda motora e proprioceptiva do mesmo lado e de dor e temperatura do lado oposto. Oclusão da artéria espinal anterior poupa a sensibilidade profunda.",
  },
  {
    id: "cauda-equina",
    nome: "Cauda equina",
    latim: "Cauda equina",
    regiao: "Dorso",
    grupo: "medula-e-meninges",
    modelo: ESQ,
    resumo:
      "Feixe de raízes lombares, sacrais e coccígeas que descem no saco dural abaixo do cone medular.",
    descricao:
      "Como a coluna cresce mais que a medula, as raízes dos segmentos inferiores precisam descer até seus forames, formando um feixe semelhante à cauda de um cavalo. Contém também o filamento terminal.",
    relacoes: "Banhada pelo líquido cerebrospinal na cisterna lombar, entre L2 e S2.",
    vasos: "Artérias radiculares lombares e sacrais.",
    nervos: "Raízes de L2 a Co1.",
    clinica:
      "Por flutuarem no líquor, as raízes se afastam da agulha na punção lombar. A síndrome da cauda equina (hérnia de disco volumosa, tumor) causa anestesia em sela, retenção urinária e fraqueza nas pernas: emergência cirúrgica.",
  },
  {
    id: "meninges-espinais",
    nome: "Meninges espinais",
    latim: "Meninges spinales",
    regiao: "Dorso",
    grupo: "medula-e-meninges",
    modelo: "Modelo esquemático: o saco dural, do forame magno até S2.",
    resumo: "Dura-máter, aracnoide e pia-máter que envolvem a medula e as raízes.",
    descricao:
      "A dura-máter espinal forma um saco que termina em S2; a aracnoide se encosta nela; a pia-máter adere à medula e forma os ligamentos denticulados (de cada lado) e o filamento terminal.",
    acidentes: [
      a(
        "camada",
        "Dura-máter",
        "Camada externa, fibrosa e resistente; na coluna é uma lâmina só (no crânio são duas).",
      ),
      a("camada", "Aracnoide", "Camada média, fina e avascular."),
      a(
        "camada",
        "Pia-máter",
        "Camada interna, aderida à medula; forma os ligamentos denticulados.",
      ),
      a(
        "seio",
        "Espaço extradural (peridural)",
        "Entre a dura e o osso, com gordura e o plexo venoso vertebral interno: local da anestesia peridural.",
      ),
      a(
        "seio",
        "Espaço subaracnóideo",
        "Entre a aracnoide e a pia, com o líquido cerebrospinal; abaixo de L2 forma a cisterna lombar.",
      ),
    ],
    relacoes: "Ficam dentro do canal vertebral, com os ligamentos amarelos atrás.",
    vasos: "Ramos espinais das artérias segmentares.",
    nervos: "Ramos meníngeos recorrentes dos nervos espinais.",
    clinica:
      "Na raquianestesia a agulha atravessa ligamento amarelo, dura e aracnoide até o líquor; na peridural, para no espaço extradural. Cefaleia pós-punção por perda de líquor.",
  },
];
