// Os 12 pares de nervos cranianos e o sistema nervoso autônomo.
// O nervo óptico (II) usa a malha "via-optica" do BodyParts3D; os outros são
// esquemáticos.

import { a } from "../esqueletico/util";

const ESQ =
  "Modelo esquemático: trajeto aproximado do tronco encefálico até a saída do crânio e os principais ramos.";

function c(id, numero, nome, latim, campos, regiao = "Cabeça") {
  return {
    id,
    nome: `Nervo ${nome} (${numero})`,
    latim,
    regiao,
    grupo: "nervos-cranianos",
    modelo: ESQ,
    numero,
    ...campos,
  };
}

export const GRUPOS_CRANIANOS = [
  {
    id: "nervos-cranianos",
    nome: "Nervos cranianos",
    latim: "Nervi craniales",
    regiao: "Cabeça / Pescoço",
    grupo: "sistema-nervoso-periferico",
    tipo: "grupo",
    resumo: "12 pares que saem do encéfalo e atravessam forames da base do crânio.",
    descricao:
      "I olfatório, II óptico, III oculomotor, IV troclear, V trigêmeo, VI abducente, VII facial, VIII vestibulococlear, IX glossofaríngeo, X vago, XI acessório e XII hipoglosso. Podem ser sensitivos (I, II, VIII), motores (III, IV, VI, XI, XII) ou mistos (V, VII, IX, X); III, VII, IX e X levam fibras parassimpáticas.",
    clinica:
      "O exame dos nervos cranianos localiza lesões no tronco encefálico: III no mesencéfalo, V a VIII na ponte, IX a XII no bulbo.",
  },
  {
    id: "sistema-nervoso-autonomo",
    nome: "Sistema nervoso autônomo",
    latim: "Systema nervosum autonomicum",
    regiao: "Corpo todo",
    grupo: "sistema-nervoso-periferico",
    tipo: "grupo",
    resumo:
      "Simpático (toracolombar, T1–L2) e parassimpático (craniossacral: III, VII, IX, X e S2–S4).",
    descricao:
      "Controla vísceras, vasos e glândulas com uma cadeia de dois neurônios: pré-ganglionar (no SNC) e pós-ganglionar (no gânglio). O simpático prepara para 'luta ou fuga'; o parassimpático para 'repouso e digestão'. O sistema entérico, na parede do tubo digestivo, funciona com relativa autonomia.",
    clinica:
      "Síndrome de Horner (lesão simpática da cabeça): ptose, miose e anidrose do mesmo lado.",
  },
];

export const CRANIANOS = [
  c("nervo-olfatorio", "I", "olfatório", "Nervi olfactorii", {
    resumo:
      "Sensitivo: olfação. Filetes atravessam a lâmina cribriforme do etmoide até o bulbo olfatório.",
    descricao:
      "Os neurônios olfatórios da mucosa do teto da cavidade nasal enviam 15–20 filetes pela lâmina cribriforme ao bulbo olfatório; dele o trato olfatório vai às áreas olfatórias do lobo temporal, sem passar pelo tálamo.",
    acidentes: [
      a(
        "forame",
        "Lâmina cribriforme do etmoide",
        "Atravessada pelos filetes olfatórios.",
      ),
      a(
        "parte",
        "Bulbo olfatório",
        "Sobre a lâmina cribriforme, ao lado da crista etmoidal.",
      ),
      a("parte", "Trato olfatório", "Corre no sulco olfatório do lobo frontal."),
    ],
    relacoes: "Sob o lobo frontal, ao lado da crista etmoidal (crista galli).",
    vasos: "Artéria cerebral anterior.",
    nervos: "Único nervo sensitivo que chega ao córtex sem passar pelo tálamo.",
    clinica:
      "Anosmia por fratura da fossa anterior do crânio (com rinorreia de líquor), meningioma do sulco olfatório, infecções virais e doenças neurodegenerativas.",
  }),
  c("nervo-oculomotor", "III", "oculomotor", "Nervus oculomotorius", {
    resumo:
      "Motor (quatro músculos extrínsecos do olho e levantador da pálpebra) e parassimpático (miose e acomodação).",
    descricao:
      "Sai do mesencéfalo na fossa interpeduncular, passa entre as artérias cerebral posterior e cerebelar superior, corre na parede lateral do seio cavernoso e entra na órbita pela fissura orbital superior.",
    acidentes: [
      a(
        "forame",
        "Fissura orbital superior",
        "Entrada na órbita, dentro do anel tendíneo comum.",
      ),
      a("parte", "Ramo superior", "Reto superior e levantador da pálpebra superior."),
      a(
        "parte",
        "Ramo inferior",
        "Retos medial e inferior, oblíquo inferior e raiz parassimpática do gânglio ciliar.",
      ),
    ],
    relacoes:
      "Parede lateral do seio cavernoso; próximo à artéria comunicante posterior.",
    vasos: "Artérias cerebral posterior e cerebelar superior o 'abraçam'.",
    nervos:
      "Fibras parassimpáticas do núcleo de Edinger-Westphal fazem sinapse no gânglio ciliar.",
    clinica:
      "Lesão: olho 'para baixo e para fora', ptose e pupila dilatada. Aneurisma da comunicante posterior ou herniação do úncus comprimem primeiro as fibras pupilares (midríase).",
  }),
  c("nervo-troclear", "IV", "troclear", "Nervus trochlearis", {
    resumo:
      "Motor do músculo oblíquo superior. O único que sai pela face posterior do tronco e o mais fino.",
    descricao:
      "Emerge abaixo do colículo inferior, cruza para o lado oposto, contorna o pedúnculo cerebral, corre no seio cavernoso e entra na órbita pela fissura orbital superior, fora do anel tendíneo.",
    acidentes: [a("forame", "Fissura orbital superior", "Fora do anel tendíneo comum.")],
    relacoes: "Trajeto intracraniano mais longo de todos os nervos cranianos.",
    vasos: "Artérias cerebral posterior e cerebelar superior.",
    nervos: "Totalmente cruzado: o núcleo esquerdo inerva o oblíquo superior direito.",
    clinica:
      "Lesão (trauma craniano): diplopia vertical ao descer escadas ou ler; o paciente inclina a cabeça para o lado oposto.",
  }),
  c("nervo-trigemeo", "V", "trigêmeo", "Nervus trigeminus", {
    resumo:
      "Maior nervo craniano: sensibilidade da face e motor dos músculos da mastigação. Raiz na ponte, gânglio trigeminal no ápice do temporal.",
    descricao:
      "A grande raiz sensitiva e a pequena raiz motora saem da face lateral da ponte. O gânglio trigeminal (de Gasser) fica numa bolsa de dura-máter (cavo trigeminal) sobre o ápice da parte petrosa e dá as três divisões: oftálmica (V1), maxilar (V2) e mandibular (V3).",
    acidentes: [
      a(
        "parte",
        "Gânglio trigeminal",
        "Corpos dos neurônios sensitivos, no cavo trigeminal.",
        "ganglio-trigeminal",
      ),
      a("parte", "Raiz motora", "Acompanha V3 até os músculos da mastigação."),
    ],
    relacoes: "Ao lado do seio cavernoso e da artéria carótida interna.",
    vasos: "Artéria cerebelar superior pode comprimir a raiz.",
    nervos: "Divisões oftálmica, maxilar e mandibular.",
    clinica:
      "Neuralgia do trigêmeo: choques de dor na face, frequentemente por compressão vascular da raiz. Reflexo corneano (aferente V1, eferente VII).",
  }),
  c("nervo-oftalmico", "V1", "oftálmico", "Nervus ophthalmicus", {
    resumo:
      "Divisão sensitiva do trigêmeo para a fronte, o olho e o dorso do nariz. Entra na órbita pela fissura orbital superior.",
    descricao:
      "Corre na parede lateral do seio cavernoso e se divide em nervos frontal (supraorbital e supratroclear), lacrimal e nasociliar.",
    acidentes: [
      a("forame", "Fissura orbital superior", "Entrada na órbita."),
      a(
        "incisura",
        "Incisura (forame) supraorbital",
        "Saída do nervo supraorbital para a fronte.",
        "incisura-supraorbital",
      ),
      a("parte", "Nervo nasociliar", "Córnea (via ciliares longos) e ponta do nariz."),
    ],
    relacoes: "Teto e parede lateral da órbita.",
    vasos: "Artéria oftálmica.",
    nervos: "Divisão do trigêmeo.",
    clinica:
      "Herpes-zóster oftálmico: vesículas na ponta do nariz (sinal de Hutchinson) indicam risco de lesão da córnea.",
  }),
  c("nervo-maxilar", "V2", "maxilar", "Nervus maxillaris", {
    resumo:
      "Divisão sensitiva do trigêmeo para a face média, dentes superiores, palato e cavidade nasal. Sai pelo forame redondo.",
    descricao:
      "Atravessa o forame redondo até a fossa pterigopalatina, entra na órbita pela fissura orbital inferior e corre no sulco e canal infraorbital, saindo na face pelo forame infraorbital.",
    acidentes: [
      a("forame", "Forame redondo", "Saída do crânio, na asa maior do esfenoide."),
      a(
        "forame",
        "Forame infraorbital",
        "Emergência do nervo infraorbital na face.",
        "forame-infraorbital",
      ),
      a("parte", "Nervos alveolares superiores", "Dentes superiores e seio maxilar."),
      a("parte", "Nervos palatinos", "Palato duro e mole."),
    ],
    relacoes: "Fossa pterigopalatina, assoalho da órbita, seio maxilar.",
    vasos: "Artéria maxilar e ramo infraorbital.",
    nervos: "Ligado ao gânglio pterigopalatino.",
    clinica:
      "Fraturas do assoalho da órbita causam dormência na bochecha e no lábio superior. Bloqueio infraorbital em odontologia.",
  }),
  c("nervo-mandibular", "V3", "mandibular", "Nervus mandibularis", {
    resumo:
      "Divisão mista do trigêmeo: músculos da mastigação, dentes inferiores, língua (sensibilidade geral) e pele da mandíbula. Sai pelo forame oval.",
    descricao:
      "Passa pelo forame oval até a fossa infratemporal e dá os nervos para os músculos mastigatórios, o bucal, o auriculotemporal, o lingual e o alveolar inferior, que entra no forame da mandíbula e sai no forame mentual.",
    acidentes: [
      a("forame", "Forame oval", "Saída do crânio, na asa maior do esfenoide."),
      a(
        "forame",
        "Forame da mandíbula",
        "Entrada do nervo alveolar inferior.",
        "forame-da-mandibula",
      ),
      a(
        "forame",
        "Forame mentual",
        "Saída do nervo mentual (pele do queixo e lábio inferior).",
        "forame-mentual",
      ),
      a(
        "parte",
        "Nervo lingual",
        "Sensibilidade dos 2/3 anteriores da língua; recebe a corda do tímpano (VII).",
      ),
    ],
    relacoes: "Fossa infratemporal, entre os músculos pterigóideos.",
    vasos: "Artéria maxilar.",
    nervos: "Ligado ao gânglio ótico.",
    clinica:
      "Bloqueio do alveolar inferior anestesia os dentes inferiores e o lábio. O nervo lingual pode ser lesado na extração do terceiro molar.",
  }),
  c("nervo-abducente", "VI", "abducente", "Nervus abducens", {
    resumo: "Motor do músculo reto lateral (abdução do olho).",
    descricao:
      "Sai no sulco bulbopontino, sobe pelo clivo, dobra-se sobre o ápice da parte petrosa e corre DENTRO do seio cavernoso, ao lado da carótida interna, até a fissura orbital superior.",
    acidentes: [
      a("forame", "Fissura orbital superior", "Dentro do anel tendíneo comum."),
    ],
    relacoes: "Dentro do seio cavernoso, junto à artéria carótida interna.",
    vasos: "Artéria carótida interna no seio cavernoso.",
    nervos:
      "Seu núcleo, na ponte, é contornado pelas fibras do facial (colículo facial).",
    clinica:
      "Por seu longo trajeto sobre o clivo, é o primeiro a ser afetado pela hipertensão intracraniana: olho desviado para dentro e diplopia horizontal.",
  }),
  c("nervo-facial", "VII", "facial", "Nervus facialis", {
    resumo:
      "Motor da mímica facial; também paladar dos 2/3 anteriores da língua e parassimpático para glândulas lacrimal, submandibular e sublingual.",
    descricao:
      "Entra no meato acústico interno com o VIII, percorre o canal facial no temporal (gânglio geniculado), sai pelo forame estilomastóideo e, dentro da parótida, divide-se em cinco ramos: temporal, zigomático, bucal, marginal da mandíbula e cervical.",
    acidentes: [
      a(
        "forame",
        "Meato acústico interno",
        "Entrada no temporal, junto ao vestibulococlear.",
        "meato-acustico-interno",
      ),
      a(
        "forame",
        "Forame estilomastóideo",
        "Saída do crânio, entre o processo estiloide e o mastoide.",
        "forame-estilomastoideo",
      ),
      a(
        "parte",
        "Nervo petroso maior",
        "Parassimpático para a glândula lacrimal (via gânglio pterigopalatino).",
      ),
      a(
        "parte",
        "Corda do tímpano",
        "Paladar e parassimpático para as glândulas submandibular e sublingual.",
      ),
      a(
        "parte",
        "Ramos temporal, zigomático, bucal, marginal da mandíbula e cervical",
        "Saem em leque da parótida para os músculos da mímica.",
      ),
    ],
    relacoes: "Atravessa a glândula parótida sem inervá-la (quem a inerva é o IX).",
    vasos: "Artéria estilomastóidea.",
    nervos: "Nervo para o estapédio (amortece sons altos).",
    clinica:
      "Paralisia de Bell: toda a hemiface paralisada (não fecha o olho, não franze a testa). Num AVC (lesão central) a testa é poupada, porque a parte superior do núcleo recebe fibras dos dois hemisférios.",
  }),
  c("nervo-vestibulococlear", "VIII", "vestibulococlear", "Nervus vestibulocochlearis", {
    resumo: "Sensitivo: audição (parte coclear) e equilíbrio (parte vestibular).",
    descricao:
      "Sai no ângulo pontocerebelar e entra no meato acústico interno, onde se divide em nervos coclear e vestibular, que chegam à orelha interna.",
    acidentes: [
      a(
        "forame",
        "Meato acústico interno",
        "Entrada na parte petrosa do temporal.",
        "meato-acustico-interno",
      ),
      a("parte", "Nervo coclear", "Do gânglio espiral da cóclea."),
      a(
        "parte",
        "Nervo vestibular",
        "Do gânglio vestibular (utrículo, sáculo e canais semicirculares).",
      ),
    ],
    relacoes: "Ângulo pontocerebelar, junto ao facial e ao intermédio.",
    vasos: "Artéria do labirinto (da cerebelar inferior anterior).",
    nervos: "Acompanha o VII no meato acústico interno.",
    clinica:
      "Schwannoma vestibular (neurinoma do acústico): perda auditiva unilateral, zumbido e desequilíbrio; pode comprimir o V e o VII.",
  }),
  c(
    "nervo-glossofaringeo",
    "IX",
    "glossofaríngeo",
    "Nervus glossopharyngeus",
    {
      resumo:
        "Misto: sensibilidade e paladar do 1/3 posterior da língua, faringe, seio e corpo carotídeos; parassimpático da parótida; motor do estilofaríngeo.",
      descricao:
        "Sai do bulbo pelo sulco posterolateral e deixa o crânio pelo forame jugular com o X e o XI; desce entre a carótida interna e a jugular interna e curva-se para a raiz da língua.",
      acidentes: [
        a(
          "forame",
          "Forame jugular",
          "Saída do crânio, parte anterior.",
          "forame-jugular",
        ),
        a(
          "parte",
          "Nervo timpânico / petroso menor",
          "Parassimpático para a parótida via gânglio ótico.",
        ),
        a(
          "parte",
          "Ramo do seio carotídeo",
          "Informa a pressão arterial e o O₂ ao bulbo.",
        ),
      ],
      relacoes: "Contorna o músculo estilofaríngeo.",
      vasos: "Entre as artérias carótidas interna e externa.",
      nervos: "Junto com o vago forma o plexo faríngeo.",
      clinica:
        "Via aferente do reflexo do vômito (o eferente é o X). Neuralgia do glossofaríngeo: dor na garganta ao engolir.",
    },
    "Cabeça / Pescoço",
  ),
  c(
    "nervo-vago",
    "X",
    "vago",
    "Nervus vagus",
    {
      resumo:
        "O nervo craniano mais longo: parassimpático para coração, pulmões e tubo digestivo até o cólon transverso; motor da laringe e da faringe.",
      descricao:
        "Sai pelo forame jugular, desce na bainha carótica entre a carótida e a jugular interna, entra no tórax (passa atrás do hilo pulmonar), forma o plexo esofágico e atravessa o diafragma como troncos vagais anterior (esquerdo) e posterior (direito).",
      acidentes: [
        a(
          "forame",
          "Forame jugular",
          "Saída do crânio, com o IX e o XI.",
          "forame-jugular",
        ),
        a(
          "parte",
          "Nervo laríngeo superior",
          "Ramo interno (sensibilidade acima das pregas vocais) e externo (cricotireóideo).",
        ),
        a(
          "parte",
          "Nervo laríngeo recorrente",
          "Contorna a subclávia (à direita) ou o arco da aorta (à esquerda); inerva todos os músculos intrínsecos da laringe exceto o cricotireóideo.",
        ),
        a("parte", "Ramos cardíacos e pulmonares", "Plexos cardíaco e pulmonar."),
        a("parte", "Troncos vagais", "Passam pelo hiato esofágico do diafragma."),
      ],
      relacoes:
        "Na bainha carótica, atrás e entre a artéria carótida e a veia jugular interna.",
      vasos: "Artérias carótidas comum e interna, veia jugular interna.",
      nervos: "Recebe a raiz craniana do acessório.",
      clinica:
        "Lesão do laríngeo recorrente (cirurgia da tireoide, aneurisma da aorta, câncer de pulmão): rouquidão. Úvula desviada para o lado são. Manobra vagal reduz a frequência cardíaca.",
    },
    "Cabeça / Pescoço / Tórax",
  ),
  c(
    "nervo-acessorio",
    "XI",
    "acessório",
    "Nervus accessorius",
    {
      resumo: "Motor do esternocleidomastóideo e do trapézio.",
      descricao:
        "Sua raiz espinal nasce dos segmentos C1–C5, sobe pelo forame magno e sai pelo forame jugular; desce sob o esternocleidomastóideo, cruza o trígono posterior do pescoço e entra no trapézio.",
      acidentes: [
        a("forame", "Forame magno", "Entrada da raiz espinal no crânio."),
        a("forame", "Forame jugular", "Saída do crânio.", "forame-jugular"),
      ],
      relacoes:
        "Muito superficial no trígono posterior do pescoço, coberto só pela fáscia.",
      vasos: "Ramos da artéria occipital.",
      nervos: "Recebe fibras sensitivas de C2–C4.",
      clinica:
        "Lesado em biópsias de linfonodos do trígono posterior: ombro caído e dificuldade para elevar o braço acima de 90°.",
    },
    "Pescoço",
  ),
  c(
    "nervo-hipoglosso",
    "XII",
    "hipoglosso",
    "Nervus hypoglossus",
    {
      resumo: "Motor de todos os músculos da língua (exceto o palatoglosso).",
      descricao:
        "Sai entre a pirâmide e a oliva do bulbo, atravessa o canal do hipoglosso (acima do côndilo occipital), cruza as carótidas e entra na língua acima do hioide.",
      acidentes: [
        a(
          "forame",
          "Canal do hipoglosso",
          "No occipital, acima do côndilo.",
          "canal-do-hipoglosso",
        ),
      ],
      relacoes:
        "Cruza lateralmente as carótidas interna e externa, abaixo do ventre posterior do digástrico.",
      vasos: "Cruza a artéria lingual.",
      nervos: "Carrega fibras de C1 que formam a raiz superior da alça cervical.",
      clinica:
        "Lesão: a língua protraída desvia PARA O LADO DA LESÃO, com atrofia e fasciculações.",
    },
    "Cabeça / Pescoço",
  ),
];

export const AUTONOMOS = [
  {
    id: "tronco-simpatico",
    nome: "Tronco simpático",
    latim: "Truncus sympathicus",
    regiao: "Pescoço / Tórax / Abdome",
    grupo: "sistema-nervoso-autonomo",
    modelo:
      "Modelo esquemático: a cadeia de gânglios ao lado dos corpos vertebrais, da base do crânio ao cóccix.",
    resumo:
      "Cadeia de gânglios paravertebrais de cada lado da coluna, do crânio ao cóccix, onde se unem os dois troncos (gânglio ímpar).",
    descricao:
      "Os neurônios pré-ganglionares estão no corno lateral de T1 a L2 e chegam ao tronco pelos ramos comunicantes brancos. No gânglio podem fazer sinapse, subir ou descer na cadeia, ou passar direto como nervos esplâncnicos para os gânglios pré-vertebrais (celíaco, mesentéricos). As fibras pós-ganglionares voltam aos nervos espinais pelos ramos comunicantes cinzentos.",
    acidentes: [
      a(
        "parte",
        "Gânglio cervical superior",
        "O maior; inerva a cabeça (pupila, glândulas, vasos) via plexo carótico interno.",
        "ganglio-cervical-superior",
      ),
      a(
        "parte",
        "Gânglio cervicotorácico (estrelado)",
        "Fusão do cervical inferior com o 1º torácico, à frente do colo da 1ª costela.",
        "ganglio-estrelado",
      ),
      a(
        "parte",
        "Ramos comunicantes brancos e cinzentos",
        "Brancos (mielínicos) só de T1 a L2; cinzentos para todos os nervos espinais.",
      ),
      a(
        "parte",
        "Nervos esplâncnicos maior, menor e imo",
        "De T5–T12 para os gânglios celíaco e aorticorrenal (vísceras abdominais).",
      ),
      a("parte", "Gânglio ímpar", "União dos dois troncos à frente do cóccix."),
    ],
    relacoes:
      "No pescoço, atrás da bainha carótica; no tórax, sobre as cabeças das costelas; no abdome, ao lado dos corpos lombares, junto ao psoas.",
    vasos: "Artérias segmentares (intercostais e lombares).",
    nervos:
      "Comunica-se com todos os nervos espinais e forma os plexos cardíaco, pulmonar, celíaco e hipogástricos.",
    clinica:
      "Síndrome de Horner (tumor do ápice pulmonar de Pancoast, dissecção da carótida): ptose, miose e anidrose. Bloqueio do gânglio estrelado para dor simpática do membro superior; simpatectomia torácica para hiperidrose.",
  },
];
