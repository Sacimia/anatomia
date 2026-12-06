// Órgãos completos: respiratório, digestório e endócrino/linfático.
// Junta as fichas originais (visceras.js) com as partes separadas do modelo
// (lobos, dentes por tipo, segmentos do colo) e os órgãos esquemáticos
// (scripts/orgaos.py), organizando tudo em grupos.

import { a } from "../esqueletico/util";

const ESQ = "Modelo esquemático: forma e posição aproximadas.";
const REAL = "Malha do BodyParts3D.";

function g(id, nome, latim, regiao, pai, resumo, descricao, clinica, extra = {}) {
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
function f(id, grupo, nome, latim, regiao, campos) {
  return { id, grupo, nome, latim, regiao, modelo: ESQ, ...campos };
}

/* ================================================================ respiratório */

const GRUPOS_RESP = [
  g(
    "sistema-respiratorio",
    "Sistema respiratório",
    "Systema respiratorium",
    "Cabeça / Pescoço / Tórax",
    null,
    "Vias aéreas que conduzem, aquecem e filtram o ar, e pulmões onde acontecem as trocas gasosas.",
    "Divide-se em porção condutora (nariz, faringe, laringe, traqueia, brônquios até os bronquíolos terminais) e porção respiratória (bronquíolos respiratórios, ductos e alvéolos). São cerca de 300 milhões de alvéolos, com área próxima à de uma quadra de tênis.",
    "Asma, DPOC, pneumonias e câncer de pulmão estão entre as doenças mais frequentes.",
  ),
  g(
    "vias-aereas-superiores",
    "Vias aéreas superiores",
    "Tractus respiratorius superior",
    "Cabeça / Pescoço",
    "sistema-respiratorio",
    "Nariz, cavidade nasal, seios paranasais, faringe e laringe.",
    "Aquecem, umedecem e filtram o ar; a laringe também protege a via aérea e produz a voz.",
    "Resfriados, sinusites e laringites são infecções das vias aéreas superiores.",
  ),
  g(
    "vias-aereas-inferiores",
    "Vias aéreas inferiores",
    "Tractus respiratorius inferior",
    "Pescoço / Tórax",
    "sistema-respiratorio",
    "Traqueia e árvore brônquica.",
    "A traqueia se divide na carina em brônquios principais, depois lobares (3 à direita, 2 à esquerda), segmentares (10 de cada lado, mais ou menos) e assim por diante, por cerca de 23 gerações.",
    "Corpos estranhos aspirados vão mais para o brônquio principal direito, mais vertical e largo.",
  ),
  g(
    "pulmoes-e-pleura",
    "Pulmões e pleura",
    "Pulmones et pleura",
    "Tórax",
    "sistema-respiratorio",
    "Os dois pulmões, divididos em lobos, e as pleuras que os envolvem.",
    "O pulmão direito tem três lobos (superior, médio, inferior); o esquerdo tem dois (superior com a língula, e inferior), porque o coração ocupa espaço à esquerda.",
    "Pneumotórax, derrame pleural e embolia pulmonar.",
  ),
];

const LOBO = (id, pai, nome, latim, resumo, descricao, clinica, acidentes = []) =>
  f(id, pai, nome, latim, "Tórax", {
    modelo: REAL,
    resumo,
    descricao,
    acidentes,
    relacoes:
      pai === "pulmao-direito"
        ? "Separado dos outros lobos pelas fissuras do pulmão direito."
        : "Separado do outro lobo pela fissura oblíqua.",
    vasos: "Ramos lobares da artéria pulmonar; veias pulmonares; artérias bronquiais.",
    nervos: "Plexo pulmonar.",
    clinica,
  });

const NOVOS_RESP = [
  f(
    "seios-paranasais",
    "vias-aereas-superiores",
    "Seios paranasais",
    "Sinus paranasales",
    "Cabeça",
    {
      modelo: "Modelo esquemático translúcido: os espaços de ar dentro dos ossos.",
      resumo:
        "Cavidades com ar nos ossos frontal, maxila, etmoide e esfenoide, abertas na cavidade nasal.",
      descricao:
        "Revestidos por mucosa respiratória, deixam o crânio mais leve e dão ressonância à voz. Os maxilares são os maiores e já existem ao nascer; o frontal só aparece por volta dos 7 anos.",
      acidentes: [
        a(
          "seio",
          "Seio maxilar",
          "O maior; drena no meato médio por um óstio alto, o que dificulta a drenagem.",
          "seio-maxilar",
        ),
        a(
          "seio",
          "Seio frontal",
          "Drena no meato médio pelo ducto frontonasal.",
          "seio-frontal",
        ),
        a(
          "seio",
          "Células etmoidais",
          "Anteriores e médias (meato médio) e posteriores (meato superior).",
        ),
        a(
          "seio",
          "Seio esfenoidal",
          "Logo abaixo da sela turca; drena no recesso esfenoetmoidal.",
          "seio-esfenoidal",
        ),
      ],
      relacoes:
        "O seio maxilar fica acima das raízes dos dentes molares superiores; o esfenoidal, abaixo da hipófise.",
      vasos: "Ramos das artérias maxilar e oftálmica.",
      nervos: "Ramos do nervo trigêmeo (V1 e V2).",
      clinica:
        "Sinusite maxilar pode vir de infecção dentária (e causar dor de dente). A hipófise é operada pelo seio esfenoidal (via transesfenoidal).",
    },
  ),
  f(
    "cartilagem-tireoidea",
    "laringe",
    "Cartilagem tireóidea",
    "Cartilago thyroidea",
    "Pescoço",
    {
      modelo: REAL,
      resumo:
        "A maior cartilagem da laringe: duas lâminas unidas na frente formando a proeminência laríngea ('pomo de Adão').",
      descricao:
        "Protege as pregas vocais, que se prendem na face interna do ângulo. Seus cornos superiores se ligam ao osso hioide e os inferiores se articulam com a cricoide.",
      acidentes: [
        a(
          "parte",
          "Proeminência laríngea",
          "Mais saliente nos homens depois da puberdade.",
        ),
        a(
          "parte",
          "Cornos superior e inferior",
          "Ligação ao hioide e articulação cricotireóidea.",
        ),
      ],
      relacoes:
        "Coberta pelos músculos infra-hióideos; a glândula tireoide fica logo abaixo e dos lados.",
      vasos: "Artérias laríngeas superior e inferior.",
      nervos:
        "Nervo laríngeo superior (ramo interno atravessa a membrana tíreo-hióidea).",
      clinica:
        "Referência para a cricotireoidostomia: logo abaixo dela fica a membrana cricotireóidea, acesso de emergência à via aérea.",
    },
  ),
  f(
    "cartilagem-cricoide",
    "laringe",
    "Cartilagem cricoide",
    "Cartilago cricoidea",
    "Pescoço",
    {
      resumo:
        "O único anel cartilagíneo completo da via aérea, em forma de anel de sinete (alto atrás).",
      descricao:
        "Fica no nível de C6, entre a tireóidea e a traqueia. Na lâmina posterior se articulam as aritenoides.",
      relacoes:
        "Marca o fim da faringe e o início do esôfago, e o fim da laringe e o início da traqueia.",
      vasos: "Artéria laríngea inferior.",
      nervos: "Nervo laríngeo recorrente.",
      clinica:
        "Manobra de Sellick: pressionar a cricoide comprime o esôfago contra a coluna. Membrana cricotireóidea acima dela: local da cricotireoidostomia.",
    },
  ),
  f("epiglote", "laringe", "Epiglote", "Epiglottis", "Pescoço", {
    resumo:
      "Cartilagem elástica em forma de folha atrás da raiz da língua; dobra-se sobre a entrada da laringe ao engolir.",
    descricao:
      "Presa ao ângulo da tireóidea pelo pecíolo. Entre ela e a língua ficam as valéculas.",
    acidentes: [
      a(
        "parte",
        "Ponta da epiglote",
        "Visível ao abaixar a língua em algumas pessoas.",
        "ponta-da-epiglote",
      ),
      a(
        "fossa",
        "Valéculas",
        "Recessos entre a epiglote e a raiz da língua; ponto de apoio do laringoscópio curvo.",
      ),
    ],
    relacoes: "À frente da entrada da laringe, atrás da raiz da língua e do osso hioide.",
    vasos: "Artéria laríngea superior.",
    nervos: "Nervo laríngeo superior (ramo interno).",
    clinica:
      "Epiglotite (Haemophilus influenzae): criança sentada inclinada para frente, babando, com risco de obstrução total.",
  }),
  f(
    "cartilagens-aritenoides",
    "laringe",
    "Cartilagens aritenoides",
    "Cartilagines arytenoideae",
    "Pescoço",
    {
      resumo:
        "Duas pequenas cartilagens piramidais sobre a cricoide, onde se prendem as pregas vocais.",
      descricao:
        "Giram e deslizam sobre a cricoide, abrindo (abdução) e fechando (adução) a rima da glote. O processo vocal recebe o ligamento vocal; o processo muscular, os músculos cricoaritenóideos.",
      relacoes: "Na parte posterior da laringe, sobre a lâmina da cricoide.",
      vasos: "Artéria laríngea inferior.",
      nervos:
        "Nervo laríngeo recorrente (todos os músculos que as movem, exceto o cricotireóideo).",
      clinica:
        "O cricoaritenóideo posterior é o único músculo que abre a glote: sua paralisia bilateral causa falta de ar grave.",
    },
  ),
  f("pregas-vocais", "laringe", "Pregas vocais", "Plicae vocales", "Pescoço", {
    resumo:
      "Duas pregas de mucosa sobre os ligamentos vocais, da tireóidea às aritenoides; vibram para produzir a voz.",
    descricao:
      "O espaço entre elas é a rima da glote, a parte mais estreita da via aérea no adulto. Acima ficam as pregas vestibulares ('falsas cordas vocais').",
    acidentes: [
      a(
        "parte",
        "Rima da glote",
        "Abre na inspiração e fecha na fala e na tosse.",
        "rima-da-glote",
      ),
    ],
    relacoes:
      "Dividem a laringe em vestíbulo (acima), ventrículo e cavidade infraglótica (abaixo).",
    vasos: "Artérias laríngeas.",
    nervos: "Acima das pregas: laríngeo superior; abaixo: laríngeo recorrente.",
    clinica:
      "Nódulos vocais em quem força a voz (professores, cantores). Rouquidão persistente em fumante exige laringoscopia (câncer de laringe).",
  }),
  LOBO(
    "lobo-superior-direito",
    "pulmao-direito",
    "Lobo superior do pulmão direito",
    "Lobus superior pulmonis dextri",
    "Lobo do ápice do pulmão direito, acima da fissura horizontal.",
    "Tem três segmentos: apical, posterior e anterior. Recebe o brônquio lobar superior, o primeiro a sair do brônquio principal direito (brônquio epiarterial).",
    "Local típico da tuberculose de reativação (ápice) e do tumor de Pancoast.",
    [
      a(
        "sulco",
        "Fissura horizontal",
        "Separa-o do lobo médio, na altura da 4ª cartilagem costal.",
      ),
    ],
  ),
  LOBO(
    "lobo-medio-direito",
    "pulmao-direito",
    "Lobo médio do pulmão direito",
    "Lobus medius pulmonis dextri",
    "Lobo em cunha entre as fissuras horizontal e oblíqua, só no pulmão direito.",
    "Tem dois segmentos: lateral e medial. Encosta no coração (borda direita).",
    "Pneumonia do lobo médio apaga a borda direita do coração na radiografia (sinal da silhueta). Síndrome do lobo médio: brônquio estreito e longo, propenso a obstrução.",
  ),
  LOBO(
    "lobo-inferior-direito",
    "pulmao-direito",
    "Lobo inferior do pulmão direito",
    "Lobus inferior pulmonis dextri",
    "O maior lobo do pulmão direito, abaixo e atrás da fissura oblíqua, apoiado no diafragma.",
    "Tem cinco segmentos: superior e quatro basais (medial, anterior, lateral, posterior).",
    "Aspiração em pessoa deitada vai para o segmento superior do lobo inferior direito; em pé, para os segmentos basais.",
    [
      a(
        "sulco",
        "Fissura oblíqua",
        "Do nível de T3/T4 atrás até a 6ª cartilagem costal na frente.",
      ),
    ],
  ),
  LOBO(
    "lobo-superior-esquerdo",
    "pulmao-esquerdo",
    "Lobo superior do pulmão esquerdo",
    "Lobus superior pulmonis sinistri",
    "Lobo grande do pulmão esquerdo, acima da fissura oblíqua, com a língula.",
    "A língula é a parte inferior e anterior, que corresponde ao lobo médio direito. Tem a incisura cardíaca, onde o coração fica descoberto pelo pulmão.",
    "Pneumonia da língula apaga a borda esquerda do coração. A incisura cardíaca é a 'janela' usada na punção do pericárdio.",
    [
      a("parte", "Língula", "Projeção inferior, equivalente ao lobo médio."),
      a("incisura", "Incisura cardíaca", "Recorte da margem anterior pelo coração."),
    ],
  ),
  LOBO(
    "lobo-inferior-esquerdo",
    "pulmao-esquerdo",
    "Lobo inferior do pulmão esquerdo",
    "Lobus inferior pulmonis sinistri",
    "Lobo posterior e inferior do pulmão esquerdo, abaixo da fissura oblíqua.",
    "Tem segmentos superior e basais; apoia-se na cúpula esquerda do diafragma.",
    "Atelectasia do lobo inferior esquerdo se esconde atrás do coração na radiografia (sinal da vela).",
  ),
  f("pleura", "pulmoes-e-pleura", "Pleura", "Pleura", "Tórax", {
    modelo: "Modelo esquemático translúcido: a pleura parietal em volta de cada pulmão.",
    resumo:
      "Membrana serosa dupla: visceral (colada ao pulmão) e parietal (forra a parede), com a cavidade pleural entre elas.",
    descricao:
      "A cavidade pleural tem só uma fina camada de líquido, que permite o deslizamento e mantém o pulmão 'grudado' na parede. A pleura parietal desce mais que o pulmão, formando os recessos costodiafragmáticos.",
    acidentes: [
      a(
        "camada",
        "Pleura visceral",
        "Insensível à dor; reveste o pulmão e entra nas fissuras.",
      ),
      a(
        "camada",
        "Pleura parietal",
        "Partes costal, diafragmática, mediastinal e cervical (cúpula); sensível à dor.",
      ),
      a(
        "seio",
        "Recesso costodiafragmático",
        "Ponto mais baixo da cavidade; acumula líquido.",
      ),
    ],
    relacoes:
      "A cúpula pleural sobe acima da clavícula, junto ao plexo braquial e à artéria subclávia.",
    vasos: "Parietal: artérias intercostais e torácica interna. Visceral: bronquiais.",
    nervos:
      "Parietal: intercostais e frênico (dor referida no ombro). Visceral: autônomos.",
    clinica:
      "Pneumotórax (ar) e derrame pleural (líquido). A toracocentese é feita na linha axilar média, na margem superior da costela, no 8º–9º espaço. A cúpula pode ser perfurada em punções da subclávia.",
  }),
];

/* ================================================================ digestório */

const GRUPOS_DIG = [
  g(
    "sistema-digestorio",
    "Sistema digestório",
    "Systema digestorium",
    "Cabeça / Abdome",
    null,
    "Tubo digestivo da boca ao ânus e glândulas anexas (salivares, fígado e pâncreas).",
    "O tubo tem a mesma estrutura em camadas: mucosa, submucosa, muscular e serosa (ou adventícia). Cada parte é especializada: mastigação e deglutição, digestão química, absorção, absorção de água e eliminação.",
    "Doença do refluxo, úlcera péptica, apendicite, colelitíase, câncer colorretal.",
  ),
  g(
    "cavidade-oral",
    "Cavidade oral",
    "Cavitas oris",
    "Cabeça",
    "sistema-digestorio",
    "Dentes, língua e glândulas salivares.",
    "Onde começa a digestão: mastigação, saliva (amilase) e formação do bolo alimentar.",
    "Cárie, doença periodontal e câncer de boca (borda da língua).",
  ),
  g(
    "faringe-e-esofago",
    "Faringe e esôfago",
    "Pharynx et oesophagus",
    "Pescoço / Tórax",
    "sistema-digestorio",
    "Condutos da deglutição.",
    "A faringe é compartilhada com a respiração; o esôfago leva o bolo ao estômago por peristaltismo.",
    "Disfagia, refluxo e câncer de esôfago.",
  ),
  g(
    "intestino-delgado",
    "Intestino delgado",
    "Intestinum tenue",
    "Abdome",
    "sistema-digestorio",
    "Duodeno, jejuno e íleo: cerca de 6 m, onde se absorve a maior parte dos nutrientes.",
    "Pregas circulares, vilosidades e microvilosidades multiplicam a área de absorção.",
    "Doença celíaca, doença de Crohn, obstrução intestinal.",
  ),
  g(
    "intestino-grosso",
    "Intestino grosso",
    "Intestinum crassum",
    "Abdome / Pelve",
    "sistema-digestorio",
    "Ceco, apêndice, colos ascendente, transverso, descendente e sigmoide, reto e canal anal.",
    "Absorve água e eletrólitos e forma as fezes. Tem tênias, haustros e apêndices omentais (o delgado não tem).",
    "Câncer colorretal, diverticulite (sigmoide), apendicite.",
  ),
  g(
    "glandulas-anexas",
    "Glândulas anexas",
    "Glandulae digestoriae",
    "Abdome",
    "sistema-digestorio",
    "Fígado, vesícula e vias biliares, pâncreas.",
    "Produzem e lançam no duodeno a bile e o suco pancreático.",
    "Hepatites, cirrose, cálculos biliares, pancreatite.",
  ),
  g(
    "peritonio",
    "Peritônio",
    "Peritoneum",
    "Abdome",
    "sistema-digestorio",
    "Serosa que reveste a cavidade abdominal e os órgãos; forma omentos e mesentérios.",
    "Órgãos intraperitoneais (estômago, jejuno, íleo, colo transverso, sigmoide, fígado, baço) têm mesentério; retroperitoneais (duodeno 2ª–4ª partes, pâncreas, colos ascendente e descendente, rins) ficam atrás.",
    "Peritonite: abdome rígido e doloroso.",
  ),
];

const DENTE = (id, nome, latim, numero, desc, clinica) =>
  f(id, "dentes", nome, latim, "Cabeça", {
    modelo: REAL,
    resumo: `${numero} na dentição permanente. ${desc}`,
    descricao:
      "Cada dente tem coroa (esmalte), colo e raiz (cemento), com dentina e polpa por dentro. Fica preso ao alvéolo pelo ligamento periodontal (gonfose).",
    relacoes: "Superiores na maxila; inferiores na mandíbula.",
    vasos: "Artérias alveolares superiores e inferior.",
    nervos:
      "Superiores: nervos alveolares superiores (V2). Inferiores: alveolar inferior (V3).",
    clinica,
  });

const NOVOS_DIG = [
  DENTE(
    "dentes-incisivos",
    "Dentes incisivos",
    "Dentes incisivi",
    "8 (2 centrais e 2 laterais por arcada)",
    "Coroa em lâmina para cortar; uma raiz.",
    "Primeiros dentes a erupcionar (6–8 meses os decíduos; 6–8 anos os permanentes centrais). Muito expostos a traumas.",
  ),
  DENTE(
    "dentes-caninos",
    "Dentes caninos",
    "Dentes canini",
    "4",
    "Coroa pontiaguda para rasgar; a raiz mais longa de todas.",
    "O canino superior tem raiz tão longa que se aproxima do canto do olho ('dente do olho'); é o dente que mais fica incluso depois do terceiro molar.",
  ),
  DENTE(
    "dentes-pre-molares",
    "Dentes pré-molares",
    "Dentes premolares",
    "8",
    "Duas cúspides; uma ou duas raízes. Não existem na dentição decídua.",
    "São extraídos com frequência em tratamentos ortodônticos para ganhar espaço.",
  ),
  DENTE(
    "dentes-molares",
    "Dentes molares",
    "Dentes molares",
    "12 (incluindo os terceiros molares)",
    "Coroa larga com 4–5 cúspides para triturar; 2–3 raízes.",
    "Os primeiros molares erupcionam aos 6 anos e são os mais atingidos por cárie. Raízes dos molares superiores ficam junto ao seio maxilar; o terceiro molar inferior fica perto do nervo alveolar inferior e do lingual.",
  ),
  f("lingua", "cavidade-oral", "Língua", "Lingua", "Cabeça", {
    resumo: "Órgão muscular da gustação, mastigação, deglutição e fala.",
    descricao:
      "O sulco terminal (em V) separa os 2/3 anteriores (corpo, na boca) do 1/3 posterior (raiz, na faringe). Tem músculos intrínsecos (mudam a forma) e extrínsecos (genioglosso, hioglosso, estiloglosso, palatoglosso: mudam a posição). Papilas filiformes, fungiformes, valadas e folhadas.",
    acidentes: [
      a("parte", "Ápice e corpo", "2/3 anteriores, na cavidade oral.", "apice"),
      a("parte", "Raiz", "1/3 posterior, com a tonsila lingual.", "raiz"),
      a("parte", "Papilas valadas", "8–12 grandes papilas na frente do sulco terminal."),
      a("parte", "Frênulo da língua", "Prega mediana que a prende ao assoalho da boca."),
    ],
    relacoes: "Assoalho da boca abaixo; palato acima; epiglote atrás.",
    vasos: "Artéria lingual; veias linguais (na face inferior, visíveis sob a mucosa).",
    nervos:
      "Motor: hipoglosso (exceto palatoglosso, vago). Sensibilidade: lingual (V3) nos 2/3 anteriores, glossofaríngeo no 1/3 posterior. Paladar: corda do tímpano (VII) e glossofaríngeo.",
    clinica:
      "Lesão do hipoglosso: a língua desvia para o lado lesado. Medicamentos sublinguais são absorvidos rapidamente pelas veias da face inferior. Câncer de boca é mais comum na borda lateral.",
  }),
  f(
    "glandula-parotida",
    "cavidade-oral",
    "Glândula parótida",
    "Glandula parotidea",
    "Cabeça",
    {
      resumo: "A maior glândula salivar, na frente da orelha; produz saliva serosa.",
      descricao:
        "Envolve o ramo da mandíbula. O ducto parotídeo (de Stensen) cruza o masseter, perfura o bucinador e abre na bochecha na altura do 2º molar superior. O nervo facial se divide dentro dela.",
      acidentes: [
        a(
          "parte",
          "Ducto parotídeo",
          "Abre na papila parotídea, junto ao 2º molar superior.",
          "ducto-parotideo",
        ),
      ],
      relacoes:
        "Atravessada pelo nervo facial, pela veia retromandibular e pela artéria carótida externa.",
      vasos: "Ramos da carótida externa.",
      nervos:
        "Parassimpático: glossofaríngeo → gânglio ótico → auriculotemporal. O facial passa por ela sem inervá-la.",
      clinica:
        "Caxumba (parotidite) causa dor ao mastigar porque a cápsula é inextensível. Na parotidectomia é preciso preservar o nervo facial.",
    },
  ),
  f(
    "glandula-submandibular",
    "cavidade-oral",
    "Glândula submandibular",
    "Glandula submandibularis",
    "Pescoço",
    {
      resumo:
        "Glândula salivar mista sob a mandíbula; produz cerca de 70% da saliva em repouso.",
      descricao:
        "Contorna a margem posterior do milo-hióideo; seu ducto (de Wharton) corre no assoalho da boca e abre na carúncula sublingual, ao lado do frênulo.",
      relacoes:
        "O nervo lingual cruza o ducto ('passa por baixo e por cima'); a artéria facial sulca a glândula.",
      vasos: "Artéria facial.",
      nervos: "Parassimpático: corda do tímpano (VII) → gânglio submandibular.",
      clinica:
        "É a glândula que mais forma cálculos (saliva mais viscosa e ducto ascendente): inchaço doloroso ao comer.",
    },
  ),
  f(
    "glandula-sublingual",
    "cavidade-oral",
    "Glândula sublingual",
    "Glandula sublingualis",
    "Cabeça",
    {
      resumo:
        "A menor das glândulas salivares maiores, no assoalho da boca; saliva mucosa.",
      descricao: "Abre por vários pequenos ductos na prega sublingual.",
      relacoes: "Acima do milo-hióideo, ao lado do ducto submandibular.",
      vasos: "Artérias sublingual e submentual.",
      nervos: "Parassimpático: corda do tímpano → gânglio submandibular.",
      clinica: "Rânula: cisto de retenção no assoalho da boca.",
    },
  ),
  f("faringe", "faringe-e-esofago", "Faringe", "Pharynx", "Pescoço", {
    resumo:
      "Tubo musculomembranáceo atrás do nariz, da boca e da laringe, da base do crânio até C6.",
    descricao:
      "Parte nasal (com a tonsila faríngea e os óstios das tubas auditivas), oral (com as tonsilas palatinas) e laríngea (até a cricoide). Os músculos constritores empurram o bolo para o esôfago.",
    acidentes: [
      a("parte", "Parte nasal (nasofaringe)", "Atrás das cóanas.", "parte-nasal"),
      a(
        "parte",
        "Parte oral (orofaringe)",
        "Atrás da boca, do palato mole ao hioide.",
        "parte-oral",
      ),
      a(
        "parte",
        "Parte laríngea (laringofaringe)",
        "Atrás da laringe; recessos piriformes dos lados.",
        "parte-laringea",
      ),
    ],
    relacoes: "Atrás dela: espaço retrofaríngeo e coluna cervical.",
    vasos: "Faríngea ascendente, palatina ascendente, tireóideas.",
    nervos: "Plexo faríngeo (IX e X).",
    clinica:
      "Espinhas de peixe se prendem nos recessos piriformes. Abscesso retrofaríngeo pode descer ao mediastino.",
  }),
  f("ceco", "colo", "Ceco", "Caecum", "Abdome", {
    modelo: "Parte inferior do colo do BodyParts3D, separada pela posição.",
    resumo:
      "Fundo de saco inicial do intestino grosso, na fossa ilíaca direita, onde desemboca o íleo.",
    descricao:
      "Recebe o íleo pela papila ileal (valva ileocecal) e dá origem ao apêndice vermiforme, onde as três tênias convergem.",
    acidentes: [
      a(
        "parte",
        "Papila ileal (valva ileocecal)",
        "Impede o refluxo do colo para o íleo.",
        "ceco",
      ),
    ],
    relacoes: "Sobre o ilíaco e o psoas, na fossa ilíaca direita.",
    vasos: "Artéria ileocólica (da mesentérica superior).",
    nervos: "Plexo mesentérico superior.",
    clinica:
      "Na obstrução do colo com valva ileocecal competente, o ceco é o ponto que mais dilata e pode perfurar.",
  }),
  f("colo-ascendente", "colo", "Colo ascendente", "Colon ascendens", "Abdome", {
    modelo: "Parte do colo do BodyParts3D, separada pela posição.",
    resumo: "Sobe pelo lado direito do abdome, do ceco à flexura direita (hepática).",
    descricao: "Retroperitoneal secundário, sem mesentério.",
    acidentes: [
      a("parte", "Flexura direita do colo", "Curva sob o fígado.", "flexura-direita"),
    ],
    relacoes:
      "Atrás: rim direito e quadrado do lombo. Lateral: goteira paracólica direita.",
    vasos: "Artérias ileocólica e cólica direita.",
    nervos: "Plexo mesentérico superior.",
    clinica: "Tumores do lado direito costumam sangrar (anemia) mais que obstruir.",
  }),
  f("colo-transverso", "colo", "Colo transverso", "Colon transversum", "Abdome", {
    modelo: "Parte do colo do BodyParts3D, separada pela posição.",
    resumo:
      "A parte mais longa e móvel do colo, cruzando o abdome de uma flexura à outra, pendurada pelo mesocolo transverso.",
    descricao:
      "Intraperitoneal. O omento maior se prende à sua margem anterior. O terço direito é irrigado pela mesentérica superior e o resto pela inferior.",
    relacoes: "Acima: fígado, vesícula, estômago e baço. Abaixo: alças do delgado.",
    vasos: "Artéria cólica média (mesentérica superior) e cólica esquerda.",
    nervos: "Vago nos 2/3 direitos; esplâncnicos pélvicos no restante.",
    clinica:
      "A flexura esquerda (ponto de Griffiths) é zona de transição vascular, sujeita a colite isquêmica.",
  }),
  f("colo-descendente", "colo", "Colo descendente", "Colon descendens", "Abdome", {
    modelo: "Parte do colo do BodyParts3D, separada pela posição.",
    resumo:
      "Desce pelo lado esquerdo, da flexura esquerda (esplênica) à fossa ilíaca esquerda.",
    descricao: "Retroperitoneal secundário, mais estreito que o ascendente.",
    acidentes: [
      a(
        "parte",
        "Flexura esquerda do colo",
        "Mais alta e aguda que a direita, junto ao baço.",
        "flexura-esquerda",
      ),
    ],
    relacoes: "Atrás: rim esquerdo e quadrado do lombo.",
    vasos: "Artéria cólica esquerda (mesentérica inferior).",
    nervos: "Plexo mesentérico inferior; esplâncnicos pélvicos.",
    clinica: "Tumores do lado esquerdo tendem a obstruir (fezes já sólidas, luz menor).",
  }),
  f("colo-sigmoide", "colo", "Colo sigmoide", "Colon sigmoideum", "Pelve", {
    modelo: "Parte do colo do BodyParts3D, separada pela posição.",
    resumo:
      "Alça em forma de S da fossa ilíaca esquerda até o reto (S3), com mesocolo sigmoide.",
    descricao:
      "Intraperitoneal e muito móvel; termina na junção retossigmóidea, onde as tênias se espalham.",
    relacoes:
      "Sobre a bexiga (e o útero na mulher); cruza os vasos ilíacos esquerdos e o ureter.",
    vasos: "Artérias sigmóideas (mesentérica inferior).",
    nervos: "Plexo mesentérico inferior; esplâncnicos pélvicos.",
    clinica:
      "Local mais comum de divertículos e de diverticulite (dor na fossa ilíaca esquerda). Volvo do sigmoide em idosos.",
  }),
  f("tenias-do-colo", "colo", "Tênias do colo", "Taeniae coli", "Abdome", {
    modelo: REAL,
    resumo:
      "Três faixas de músculo longitudinal ao longo do colo: livre, omental e mesocólica.",
    descricao:
      "Mais curtas que o tubo, franzem a parede formando os haustros. Convergem na base do apêndice e se espalham no reto.",
    relacoes:
      "A tênia livre fica na face anterior; a omental, onde se prende o omento maior; a mesocólica, junto ao mesocolo.",
    vasos: "As mesmas artérias de cada segmento do colo.",
    nervos: "Plexo mioentérico.",
    clinica:
      "Na cirurgia, seguir as tênias até onde se juntam é o jeito de achar o apêndice.",
  }),
  f("vias-biliares", "glandulas-anexas", "Vias biliares", "Ductus biliferi", "Abdome", {
    resumo:
      "Ductos hepáticos, cístico e colédoco, que levam a bile do fígado e da vesícula ao duodeno.",
    descricao:
      "Os ductos hepáticos direito e esquerdo formam o hepático comum, que se une ao cístico (da vesícula) formando o colédoco. Este desce atrás do duodeno e através da cabeça do pâncreas e se une ao ducto pancreático na ampola hepatopancreática, que abre na papila maior do duodeno (esfíncter de Oddi).",
    acidentes: [
      a(
        "parte",
        "Ducto colédoco",
        "Cerca de 7 cm; parte supraduodenal, retroduodenal e pancreática.",
        "ducto-coledoco",
      ),
      a(
        "parte",
        "Papila maior do duodeno",
        "Na parte descendente do duodeno.",
        "papila-maior-do-duodeno",
      ),
      a("parte", "Ducto cístico", "Tem as pregas espirais (de Heister)."),
      a(
        "fossa",
        "Trígono cistohepático (de Calot)",
        "Entre o cístico, o hepático comum e o fígado; contém a artéria cística.",
      ),
    ],
    relacoes:
      "No ligamento hepatoduodenal: colédoco à direita, artéria hepática à esquerda e veia porta atrás.",
    vasos: "Artéria cística e ramos da hepática própria e da gastroduodenal.",
    nervos:
      "Plexo celíaco; dor referida no ombro direito (frênico) quando irrita o diafragma.",
    clinica:
      "Cálculo no colédoco: icterícia obstrutiva e colangite. Cálculo na ampola pode causar pancreatite biliar. Lesão do colédoco é a complicação temida da colecistectomia.",
  }),
  f("omento-maior", "peritonio", "Omento maior", "Omentum majus", "Abdome", {
    modelo: "Modelo esquemático translúcido: o avental de peritônio na frente das alças.",
    resumo:
      "Avental de peritônio com gordura que desce da curvatura maior do estômago e cobre as alças intestinais.",
    descricao:
      "Formado por quatro camadas de peritônio fundidas; prende-se ao colo transverso. Rico em gordura e tecido linfoide (manchas leitosas).",
    relacoes: "Na frente do colo transverso e do intestino delgado.",
    vasos: "Artérias gastromentais direita e esquerda.",
    nervos: "Plexo celíaco.",
    clinica:
      "É o 'policial do abdome': migra e envolve focos de inflamação (apendicite, úlcera perfurada), limitando a peritonite. Metástases de câncer de ovário formam o 'bolo omental'.",
  }),
];

// acidentes e marcadores nos órgãos reais que já tinham ficha
const ACIDENTES_REAIS = {
  estomago: [
    a("parte", "Cárdia", "Junção com o esôfago, à esquerda de T11.", "cardia"),
    a(
      "parte",
      "Fundo gástrico",
      "Cúpula acima da cárdia; acumula gás (bolha gástrica na radiografia).",
      "fundo-gastrico",
    ),
    a(
      "parte",
      "Corpo e parte pilórica (antro e canal)",
      "O corpo secreta ácido; o antro mistura e produz gastrina.",
    ),
    a(
      "parte",
      "Piloro",
      "Esfíncter que controla a saída para o duodeno (L1, plano transpilórico).",
      "piloro",
    ),
    a(
      "parte",
      "Curvatura maior",
      "Margem lateral convexa, onde se prende o omento maior.",
      "curvatura-maior",
    ),
    a(
      "parte",
      "Curvatura menor",
      "Margem medial côncava, com a incisura angular.",
      "curvatura-menor",
    ),
  ],
  duodeno: [
    a(
      "parte",
      "Parte superior (bulbo)",
      "Intraperitoneal; local das úlceras duodenais.",
      "parte-superior",
    ),
    a(
      "parte",
      "Parte descendente",
      "Recebe o colédoco e o ducto pancreático na papila maior.",
      "parte-descendente",
    ),
    a(
      "parte",
      "Parte horizontal",
      "Cruza a coluna em L3, entre a aorta e a artéria mesentérica superior.",
      "parte-horizontal",
    ),
    a(
      "parte",
      "Papila maior do duodeno",
      "Abertura da ampola hepatopancreática.",
      "papila-maior",
    ),
  ],
  figado: [
    a("parte", "Lobo direito", "O maior; os segmentos V–VIII.", "lobo-direito"),
    a("parte", "Lobo esquerdo", "Segmentos II–III (e IV medial).", "lobo-esquerdo"),
    a(
      "parte",
      "Porta do fígado",
      "Entrada da veia porta e da artéria hepática; saída dos ductos hepáticos.",
      "porta-do-figado",
    ),
    a(
      "fossa",
      "Fossa da vesícula biliar",
      "Na face visceral, separa o lobo direito do quadrado.",
      "fossa-da-vesicula",
    ),
    a(
      "parte",
      "Lobos quadrado e caudado",
      "Entre a vesícula e o ligamento redondo (quadrado) e junto à veia cava (caudado).",
    ),
  ],
  pancreas: [
    a("parte", "Cabeça", "Na curva do duodeno; atravessada pelo colédoco.", "cabeca"),
    a("parte", "Corpo", "Cruza a aorta e a coluna em L1–L2.", "corpo"),
    a("parte", "Cauda", "Chega ao hilo do baço, no ligamento esplenorrenal.", "cauda"),
    a(
      "parte",
      "Ducto pancreático principal (de Wirsung)",
      "Une-se ao colédoco na ampola.",
    ),
  ],
  "apendice-vermiforme": [
    a(
      "parte",
      "Ponto de McBurney",
      "A 1/3 da distância da EIAS ao umbigo: projeção da base do apêndice.",
      "ponto-de-mcburney",
    ),
  ],
  traqueia: [
    a(
      "parte",
      "Carina",
      "Crista na bifurcação, em T4–T5; muito sensível (reflexo da tosse).",
      "carina",
    ),
  ],
};

/* ================================================================ endócrino e linfático */

const GRUPOS_END = [
  g(
    "sistema-endocrino-e-linfatico",
    "Sistema endócrino e linfático",
    "Systema endocrinum et lymphaticum",
    "Corpo todo",
    null,
    "Glândulas que lançam hormônios no sangue e órgãos que produzem e abrigam células de defesa.",
    "As glândulas endócrinas não têm ductos: liberam os hormônios nos capilares. O sistema linfático devolve ao sangue o líquido que sai dos capilares e filtra a linfa nos linfonodos.",
    "Diabetes, doenças da tireoide e linfomas.",
  ),
  g(
    "glandulas-endocrinas",
    "Glândulas endócrinas",
    "Glandulae endocrinae",
    "Corpo todo",
    "sistema-endocrino-e-linfatico",
    "Hipófise, pineal, tireoide, paratireoides, suprarrenais e as ilhotas do pâncreas (e as gônadas).",
    "O eixo hipotálamo-hipófise controla tireoide, suprarrenais e gônadas por retroalimentação.",
    "Excesso ou falta de hormônio produz síndromes clínicas típicas (Cushing, Addison, hipo e hipertireoidismo).",
  ),
  g(
    "orgaos-linfaticos",
    "Órgãos e vias linfáticas",
    "Organa lymphoidea",
    "Corpo todo",
    "sistema-endocrino-e-linfatico",
    "Timo (primário), baço, tonsilas e linfonodos (secundários), ducto torácico.",
    "Nos órgãos primários (medula óssea e timo) os linfócitos se formam e amadurecem; nos secundários encontram os antígenos.",
    "Linfonodos aumentados indicam infecção ou câncer na região que drenam.",
  ),
];

const NOVOS_END = [
  f(
    "glandula-tireoide",
    "glandulas-endocrinas",
    "Glândula tireoide",
    "Glandula thyroidea",
    "Pescoço",
    {
      resumo:
        "Glândula em forma de H na frente da traqueia (C5–T1): lobos direito e esquerdo unidos pelo istmo.",
      descricao:
        "Produz T3 e T4 (metabolismo) nas células foliculares e calcitonina nas células parafoliculares (C). Envolvida pela fáscia pré-traqueal, sobe com a deglutição.",
      acidentes: [
        a("parte", "Istmo", "Sobre o 2º–4º anéis da traqueia.", "istmo"),
        a(
          "parte",
          "Lobos direito e esquerdo",
          "Dos lados da laringe e da traqueia.",
          "lobo",
        ),
        a(
          "parte",
          "Lobo piramidal",
          "Presente em cerca de metade das pessoas; resto do ducto tireoglosso.",
        ),
      ],
      relacoes:
        "Atrás dos músculos infra-hióideos; atrás dos lobos ficam as paratireoides e os nervos laríngeos recorrentes; lateralmente, a bainha carótica.",
      vasos:
        "Artérias tireóideas superior (carótida externa) e inferior (tronco tireocervical); veias tireóideas superior, média e inferior.",
      nervos: "Simpático cervical (vasomotor). Função controlada pelo TSH.",
      clinica:
        "Bócio, nódulos e câncer de tireoide. Na tireoidectomia os riscos são lesar o laríngeo recorrente (rouquidão) e retirar as paratireoides (hipocalcemia). Cisto do ducto tireoglosso: nódulo mediano que sobe ao pôr a língua para fora.",
    },
  ),
  f(
    "glandulas-paratireoides",
    "glandulas-endocrinas",
    "Glândulas paratireoides",
    "Glandulae parathyroideae",
    "Pescoço",
    {
      resumo:
        "Quatro glândulas do tamanho de um grão de arroz atrás dos lobos da tireoide; produzem o paratormônio.",
      descricao:
        "O PTH aumenta o cálcio do sangue (osso, rim e, via vitamina D, intestino). As superiores vêm da 4ª bolsa faríngea; as inferiores, da 3ª (junto com o timo), por isso têm posição mais variável.",
      relacoes: "Na face posterior da tireoide, dentro ou fora da cápsula.",
      vasos: "Principalmente a artéria tireóidea inferior.",
      nervos: "Autônomos vasomotores; secreção regulada pelo cálcio.",
      clinica:
        "Retirada acidental na tireoidectomia: hipocalcemia com formigamento e tetania (sinais de Chvostek e Trousseau). Adenoma: hiperparatireoidismo com cálculos renais e perda óssea.",
    },
  ),
  f(
    "ilhotas-pancreaticas",
    "glandulas-endocrinas",
    "Ilhotas pancreáticas (pâncreas endócrino)",
    "Insulae pancreaticae",
    "Abdome",
    {
      modelo:
        "Usa o modelo do pâncreas: as ilhotas são microscópicas e espalhadas pela glândula.",
      referencia: "pancreas",
      resumo:
        "Cerca de 1 milhão de grupos de células endócrinas espalhados no pâncreas, mais na cauda.",
      descricao:
        "Células beta (insulina), alfa (glucagon), delta (somatostatina) e PP. São só 1–2% da massa do pâncreas, mas recebem fluxo sanguíneo desproporcional.",
      relacoes: "Dentro do tecido exócrino pancreático.",
      vasos:
        "Ramos das artérias pancreáticas; drenam para a veia porta (o fígado recebe insulina primeiro).",
      nervos: "Vago (estimula insulina) e simpático (inibe).",
      clinica:
        "Diabetes tipo 1: destruição autoimune das células beta. Insulinoma: hipoglicemias.",
    },
  ),
  f(
    "tonsilas",
    "orgaos-linfaticos",
    "Tonsilas (anel linfático da faringe)",
    "Tonsillae",
    "Cabeça / Pescoço",
    {
      resumo:
        "Tonsilas faríngea (adenoide), palatinas, linguais e tubárias: anel de tecido linfoide em volta da faringe (anel de Waldeyer).",
      descricao:
        "Vigiam a entrada das vias aéreas e digestivas. As palatinas ficam na fossa tonsilar, entre os arcos palatoglosso e palatofaríngeo.",
      acidentes: [
        a("parte", "Tonsilas palatinas", "As 'amígdalas'."),
        a(
          "parte",
          "Tonsila faríngea (adenoide)",
          "No teto da nasofaringe; maior na infância.",
        ),
        a("parte", "Tonsila lingual", "Na raiz da língua."),
      ],
      relacoes:
        "As palatinas ficam junto ao constritor superior; a artéria carótida interna passa cerca de 2,5 cm atrás e lateralmente.",
      vasos:
        "Artéria tonsilar (da facial) e outras; veia palatina externa (sangramento pós-amigdalectomia).",
      nervos: "Glossofaríngeo (dor de garganta referida no ouvido).",
      clinica:
        "Amigdalite e abscesso periamigdaliano (desvio da úvula). Adenoides grandes: respiração pela boca, ronco e otites (obstruem a tuba auditiva).",
    },
  ),
  f(
    "linfonodos-cervicais",
    "orgaos-linfaticos",
    "Linfonodos cervicais",
    "Nodi lymphoidei cervicales",
    "Pescoço",
    {
      resumo:
        "Cadeias de linfonodos ao longo da veia jugular interna que drenam cabeça e pescoço.",
      descricao:
        "Organizados em níveis (I a VI) para estadiamento de câncer. O jugulodigástrico drena a tonsila palatina; o supraclavicular esquerdo (de Virchow) recebe linfa do abdome pelo ducto torácico.",
      relacoes: "Sob o esternocleidomastóideo, junto à bainha carótica.",
      vasos:
        "Drenam nos troncos jugulares e no ducto torácico (esquerda) ou ducto linfático direito.",
      nervos: "—",
      clinica:
        "Linfonodo de Virchow aumentado (sinal de Troisier) pode indicar câncer de estômago. Aumentados e dolorosos em infecções de garganta.",
    },
  ),
  f(
    "linfonodos-axilares",
    "orgaos-linfaticos",
    "Linfonodos axilares",
    "Nodi lymphoidei axillares",
    "Axila",
    {
      resumo:
        "Grupos peitorais, umerais, subescapulares, centrais e apicais que drenam o membro superior e a mama.",
      descricao:
        "Recebem cerca de 75% da linfa da mama. Divididos em níveis I, II e III pela relação com o peitoral menor.",
      relacoes: "Na gordura da axila, em volta dos vasos axilares.",
      vasos: "Drenam no tronco subclávio.",
      nervos: "Junto aos nervos torácico longo e toracodorsal.",
      clinica:
        "Linfonodo sentinela no câncer de mama. O esvaziamento axilar causa linfedema do braço.",
    },
  ),
  f(
    "linfonodos-inguinais",
    "orgaos-linfaticos",
    "Linfonodos inguinais",
    "Nodi lymphoidei inguinales",
    "Membro inferior",
    {
      resumo:
        "Superficiais (abaixo do ligamento inguinal) e profundos (junto à veia femoral) que drenam o membro inferior, o períneo e a parede abdominal baixa.",
      descricao:
        "Os superficiais recebem a linfa da pele do membro inferior, do períneo, do canal anal abaixo da linha pectinada e da genitália externa (exceto testículos).",
      relacoes: "No trígono femoral, junto à veia safena magna e à femoral.",
      vasos: "Drenam nos linfonodos ilíacos externos.",
      nervos: "—",
      clinica:
        "Câncer de testículo NÃO vai aos inguinais (drena para os para-aórticos); câncer do escroto, sim. Aumentam em infecções do pé e da perna.",
    },
  ),
  f(
    "linfonodos-toracicos",
    "orgaos-linfaticos",
    "Linfonodos torácicos",
    "Nodi lymphoidei thoracis",
    "Tórax",
    {
      resumo:
        "Linfonodos mediastinais e traqueobrônquicos, em volta da traqueia, da carina e dos hilos pulmonares.",
      descricao:
        "Drenam pulmões, coração e esôfago. O grupo subcarinal fica logo abaixo da bifurcação da traqueia.",
      relacoes: "No mediastino, junto à traqueia, aos brônquios e aos grandes vasos.",
      vasos: "Drenam nos troncos broncomediastinais.",
      nervos: "Junto ao vago e ao laríngeo recorrente esquerdo.",
      clinica:
        "Estadiamento do câncer de pulmão (mediastinoscopia, ecobroncoscopia). Aumentam na sarcoidose e na tuberculose.",
    },
  ),
  f(
    "linfonodos-abdominais",
    "orgaos-linfaticos",
    "Linfonodos abdominais",
    "Nodi lymphoidei abdominis",
    "Abdome",
    {
      resumo:
        "Para-aórticos (lombares), celíacos e mesentéricos, que drenam vísceras, gônadas e membros inferiores.",
      descricao:
        "Os mesentéricos ficam no mesentério, ao longo das artérias; os pré-aórticos acompanham o tronco celíaco e as mesentéricas; os lombares ladeiam a aorta e recebem gônadas e rins.",
      relacoes: "Em volta da aorta e da veia cava inferior, e no mesentério.",
      vasos: "Formam os troncos intestinal e lombares, que chegam à cisterna do quilo.",
      nervos: "—",
      clinica:
        "Linfadenite mesentérica imita apendicite em crianças. Câncer de testículo metastatiza para os para-aórticos.",
    },
  ),
  f(
    "ducto-toracico",
    "orgaos-linfaticos",
    "Ducto torácico e cisterna do quilo",
    "Ductus thoracicus",
    "Abdome / Tórax / Pescoço",
    {
      resumo:
        "O maior vaso linfático: da cisterna do quilo (L1–L2) sobe pelo tórax e desemboca no ângulo venoso esquerdo.",
      descricao:
        "Drena a linfa de todo o corpo, exceto o quadrante superior direito (que vai ao ducto linfático direito). Atravessa o hiato aórtico, sobe à direita da aorta atrás do esôfago, cruza para a esquerda em T5 e arqueia no pescoço até a junção das veias jugular interna e subclávia esquerdas.",
      acidentes: [
        a(
          "parte",
          "Cisterna do quilo",
          "Dilatação inicial à direita da aorta, em L1–L2.",
          "cisterna-do-quilo",
        ),
        a(
          "parte",
          "Ângulo venoso esquerdo",
          "Desembocadura entre jugular interna e subclávia.",
          "angulo-venoso-esquerdo",
        ),
      ],
      relacoes: "No tórax, entre a aorta e a veia ázigo, atrás do esôfago.",
      vasos:
        "Recebe os troncos intestinal, lombares, broncomediastinal, subclávio e jugular esquerdos.",
      nervos: "—",
      clinica:
        "Lesão em cirurgias do tórax ou do pescoço causa quilotórax (líquido leitoso na pleura).",
    },
  ),
];

/* ================================================================ organização */

const GRUPO_DAS_ORIGINAIS = {
  "cartilagens-nasais": "vias-aereas-superiores",
  laringe: "vias-aereas-superiores",
  traqueia: "vias-aereas-inferiores",
  bronquios: "vias-aereas-inferiores",
  "pulmao-direito": "pulmoes-e-pleura",
  "pulmao-esquerdo": "pulmoes-e-pleura",
  dentes: "cavidade-oral",
  esofago: "faringe-e-esofago",
  estomago: "sistema-digestorio",
  duodeno: "intestino-delgado",
  "jejuno-e-ileo": "intestino-delgado",
  colo: "intestino-grosso",
  "apendice-vermiforme": "intestino-grosso",
  reto: "intestino-grosso",
  figado: "glandulas-anexas",
  "vesicula-biliar": "glandulas-anexas",
  pancreas: "glandulas-anexas",
  hipofise: "glandulas-endocrinas",
  "glandula-pineal": "glandulas-endocrinas",
  "glandula-suprarrenal": "glandulas-endocrinas",
  timo: "orgaos-linfaticos",
  baco: "orgaos-linfaticos",
};

// fichas que viram grupos das partes separadas no modelo
const VIRAM_GRUPO = {
  laringe:
    "Cartilagens tireóidea, cricoide, epiglote e aritenoides, com as pregas vocais.",
  "pulmao-direito": "Lobos superior, médio e inferior (malhas do BodyParts3D).",
  "pulmao-esquerdo": "Lobos superior e inferior (malhas do BodyParts3D).",
  dentes: "Incisivos, caninos, pré-molares e molares (malhas do BodyParts3D).",
  colo: "Ceco, colos ascendente, transverso, descendente e sigmoide e tênias.",
};

function organizar(originais) {
  return originais.map((e) => {
    const extra = {};
    if (VIRAM_GRUPO[e.id])
      Object.assign(extra, { tipo: "grupo", modelo: VIRAM_GRUPO[e.id] });
    if (ACIDENTES_REAIS[e.id])
      extra.acidentes = [...(e.acidentes || []), ...ACIDENTES_REAIS[e.id]];
    if (e.id === "pulmao-direito" || e.id === "pulmao-esquerdo")
      extra.acidentes = [
        a(
          "parte",
          "Ápice",
          "Sobe 2–3 cm acima da clavícula, na raiz do pescoço.",
          "apice",
        ),
        a("parte", "Hilo", "Entrada do brônquio, artéria e veias pulmonares.", "hilo"),
        a("parte", "Base", "Apoia-se na cúpula do diafragma.", "base"),
      ];
    return { ...e, grupo: e.grupo || GRUPO_DAS_ORIGINAIS[e.id], ...extra };
  });
}

// Segmentos broncopulmonares (scripts/interior_orgaos.py): peças que substituem
// os lobos quando a chave "Segmentos pulmonares" está ligada.
// [id, número, nome, lobo, pulmão, nota]
const SEGMENTOS = [
  [
    "segmento-apical-direito",
    "B1",
    "apical",
    "lobo-superior-direito",
    "direito",
    "No ápice, acima da clavícula; local típico da tuberculose de reativação.",
  ],
  [
    "segmento-posterior-direito",
    "B2",
    "posterior",
    "lobo-superior-direito",
    "direito",
    "Com o superior do lobo inferior, recebe a aspiração em quem está deitado de lado.",
  ],
  [
    "segmento-anterior-direito",
    "B3",
    "anterior",
    "lobo-superior-direito",
    "direito",
    "Projeta-se na frente, abaixo da clavícula.",
  ],
  [
    "segmento-lateral-medio",
    "B4",
    "lateral",
    "lobo-medio-direito",
    "direito",
    "Parte lateral do lobo médio.",
  ],
  [
    "segmento-medial-medio",
    "B5",
    "medial",
    "lobo-medio-direito",
    "direito",
    "Encosta no coração: sua pneumonia apaga a borda direita do coração.",
  ],
  [
    "segmento-superior-direito",
    "B6",
    "superior",
    "lobo-inferior-direito",
    "direito",
    "Primeiro ramo posterior do brônquio lobar inferior: recebe a aspiração em quem está deitado de costas.",
  ],
  [
    "segmento-basal-medial-direito",
    "B7",
    "basal medial",
    "lobo-inferior-direito",
    "direito",
    "Junto ao coração e à veia cava inferior; só existe no pulmão direito como segmento separado.",
  ],
  [
    "segmento-basal-anterior-direito",
    "B8",
    "basal anterior",
    "lobo-inferior-direito",
    "direito",
    "Base anterior, sobre o diafragma.",
  ],
  [
    "segmento-basal-lateral-direito",
    "B9",
    "basal lateral",
    "lobo-inferior-direito",
    "direito",
    "Base lateral, no recesso costodiafragmático.",
  ],
  [
    "segmento-basal-posterior-direito",
    "B10",
    "basal posterior",
    "lobo-inferior-direito",
    "direito",
    "O mais baixo e posterior: recebe a aspiração em quem está em pé.",
  ],
  [
    "segmento-apicoposterior-esquerdo",
    "B1+2",
    "apicoposterior",
    "lobo-superior-esquerdo",
    "esquerdo",
    "No esquerdo, os segmentos apical e posterior partilham um brônquio.",
  ],
  [
    "segmento-anterior-esquerdo",
    "B3",
    "anterior",
    "lobo-superior-esquerdo",
    "esquerdo",
    "Frente do lobo superior esquerdo.",
  ],
  [
    "segmento-lingular-superior",
    "B4",
    "lingular superior",
    "lobo-superior-esquerdo",
    "esquerdo",
    "Parte de cima da língula (equivale ao lateral do lobo médio).",
  ],
  [
    "segmento-lingular-inferior",
    "B5",
    "lingular inferior",
    "lobo-superior-esquerdo",
    "esquerdo",
    "Parte de baixo da língula; sua pneumonia apaga a borda esquerda do coração.",
  ],
  [
    "segmento-superior-esquerdo",
    "B6",
    "superior",
    "lobo-inferior-esquerdo",
    "esquerdo",
    "Ápice do lobo inferior esquerdo, atrás.",
  ],
  [
    "segmento-basal-anteromedial-esquerdo",
    "B7+8",
    "basal anteromedial",
    "lobo-inferior-esquerdo",
    "esquerdo",
    "No esquerdo, o basal medial e o anterior costumam partilhar um brônquio.",
  ],
  [
    "segmento-basal-lateral-esquerdo",
    "B9",
    "basal lateral",
    "lobo-inferior-esquerdo",
    "esquerdo",
    "Base lateral esquerda.",
  ],
  [
    "segmento-basal-posterior-esquerdo",
    "B10",
    "basal posterior",
    "lobo-inferior-esquerdo",
    "esquerdo",
    "Base posterior esquerda.",
  ],
];

const NOMES_LOBO = {
  "lobo-superior-direito": "lobo superior direito",
  "lobo-medio-direito": "lobo médio",
  "lobo-inferior-direito": "lobo inferior direito",
  "lobo-superior-esquerdo": "lobo superior esquerdo",
  "lobo-inferior-esquerdo": "lobo inferior esquerdo",
};

const FICHAS_SEGMENTOS = SEGMENTOS.map(([id, num, nome, lobo, lado, nota]) => ({
  id,
  nome: `Segmento ${nome} (${num}) do pulmão ${lado}`,
  latim: `Segmentum ${num}`,
  regiao: "Tórax",
  grupo: "pulmao-" + lado,
  modelo:
    "Divisão esquemática do lobo do modelo (pelas direções anatômicas de cada segmento).",
  resumo: `Segmento broncopulmonar do ${NOMES_LOBO[lobo]}, ventilado pelo brônquio segmentar ${num}.`,
  descricao:
    nota +
    " Cada segmento broncopulmonar é a unidade anatômica e cirúrgica do pulmão: tem seu brônquio segmentar e seu ramo da artéria pulmonar no centro, e as veias pulmonares correm entre os segmentos.",
  relacoes: `Parte do ${NOMES_LOBO[lobo]}.`,
  vasos:
    "Ramo segmentar da artéria pulmonar (central); veias intersegmentares na periferia.",
  nervos: "Plexo pulmonar.",
  clinica:
    "A segmentectomia retira só o segmento doente (câncer inicial, bronquiectasia localizada). A broncoscopia e a tomografia descrevem lesões pelo segmento.",
}));

const EXTRA_RESP = {
  bronquios: [
    a(
      "parte",
      "Brônquio principal direito",
      "Mais curto, largo e vertical que o esquerdo: corpos estranhos aspirados vão mais para a direita.",
      "principal-direito",
    ),
    a(
      "parte",
      "Brônquio principal esquerdo",
      "Mais longo e horizontal, passa sob o arco da aorta e à frente do esôfago.",
      "principal-esquerdo",
    ),
    a(
      "parte",
      "Brônquios lobares direitos",
      "Superior (epiarterial, acima da artéria pulmonar), médio e inferior.",
      "lobares-D",
    ),
    a(
      "parte",
      "Brônquios lobares esquerdos",
      "Superior (com o brônquio lingular) e inferior.",
      "lobares-E",
    ),
  ],
  traqueia: [
    a(
      "parte",
      "Carina",
      "Crista na bifurcação da traqueia (nível de T4–T5); muito sensível, desencadeia tosse.",
      "carina",
    ),
    a(
      "camada",
      "Cartilagens traqueais",
      "16 a 20 anéis em C de cartilagem hialina, abertos atrás.",
      "cartilagens-traqueais",
    ),
    a(
      "camada",
      "Parede membranácea",
      "Parede posterior, com o músculo traqueal, encostada no esôfago.",
      "parede-membranacea",
    ),
  ],
  ...Object.fromEntries(
    Object.keys(NOMES_LOBO).map((lobo) => [
      lobo,
      SEGMENTOS.filter((x) => x[3] === lobo).map(([id, num, nome]) =>
        a(
          "parte",
          `Segmento ${nome} (${num})`,
          "Segmento broncopulmonar (ligue 'Segmentos pulmonares' no atlas para vê-lo).",
          "seg-" + id,
        ),
      ),
    ]),
  ),
};

const CARTILAGENS = {
  id: "cartilagens-traqueais",
  nome: "Cartilagens traqueais",
  latim: "Cartilagines tracheales",
  regiao: "Pescoço e tórax",
  grupo: null,
  modelo: "Anéis em C esquemáticos, abertos atrás, ao longo da traqueia.",
  resumo: "Anéis incompletos de cartilagem hialina que mantêm a traqueia sempre aberta.",
  descricao:
    "São 16 a 20 anéis em forma de C, unidos pelos ligamentos anulares. A abertura fica atrás, fechada pela parede membranácea com o músculo traqueal, o que permite que o esôfago se dilate na deglutição. O primeiro anel se prende à cartilagem cricóidea; o último forma a carina.",
  relacoes:
    "Atrás, o esôfago; na frente, o istmo da glândula tireoide (2.º ao 4.º anéis).",
  vasos: "Artérias tireóideas inferiores e brônquicas.",
  nervos: "Laríngeos recorrentes (ramos do vago).",
  clinica:
    "Traqueostomia entre o 2.º e o 4.º anéis. Traqueomalácia: anéis moles que colapsam na expiração. Intubação prolongada pode causar estenose traqueal.",
};

// Por dentro dos pulmões (scripts/interior_orgaos.py, pulmoes_por_dentro): árvores
// crescidas das pontas das árvores do modelo até encher cada pulmão.
const INTERIOR_PULMAO = [
  {
    id: "bronquiolos",
    nome: "Bronquíolos",
    latim: "Bronchioli",
    regiao: "Tórax",
    grupo: null,
    modelo:
      "Árvore esquemática que continua os brônquios segmentares até a periferia de cada pulmão.",
    resumo:
      "Ramos da árvore brônquica com menos de 1 mm, sem cartilagem, que levam o ar até os ácinos.",
    descricao:
      "A árvore brônquica se divide cerca de 23 vezes (gerações de Weibel). Até a 16.ª geração é zona de condução: traqueia, brônquios, bronquíolos e bronquíolos terminais, sem troca gasosa (espaço morto anatômico, cerca de 150 mL). Da 17.ª à 23.ª é a zona respiratória: bronquíolos respiratórios, ductos alveolares e sacos alveolares. Os bronquíolos não têm cartilagem nem glândulas; a parede tem músculo liso em espiral e células clube (de Clara). O ácino é a região ventilada por um bronquíolo terminal.",
    acidentes: [
      a(
        "parte",
        "Bronquíolos terminais",
        "Último segmento da zona de condução (geração 16).",
        "bronquiolos-terminais",
      ),
      a(
        "parte",
        "Bronquíolos respiratórios",
        "Começam a ter alvéolos na parede (gerações 17 a 19).",
      ),
      a(
        "parte",
        "Ductos e sacos alveolares",
        "Fim da árvore (gerações 20 a 23): cerca de 300 milhões de alvéolos.",
      ),
    ],
    relacoes:
      "Acompanhados pelos ramos das artérias pulmonares; as veias correm entre os lóbulos e segmentos.",
    vasos:
      "Artérias brônquicas (nutrição da parede) e capilares pulmonares (troca gasosa).",
    nervos: "Vago (broncoconstrição) e simpático (broncodilatação, via receptores β2).",
    clinica:
      "Na asma, o músculo liso dos bronquíolos contrai e a mucosa incha: a resistência sobe e a expiração fica difícil (sibilos). Broncodilatadores agonistas β2 relaxam esse músculo. Bronquiolite (vírus sincicial respiratório) é comum em bebês.",
  },
  {
    id: "ramos-das-arterias-pulmonares",
    nome: "Ramos intrapulmonares das artérias pulmonares",
    latim: "Rami arteriae pulmonalis",
    regiao: "Tórax",
    grupo: null,
    modelo:
      "Ramos do modelo dentro do pulmão, continuados por uma árvore esquemática até a periferia.",
    resumo:
      "Levam o sangue pobre em oxigênio do ventrículo direito até os capilares alveolares, acompanhando os brônquios.",
    descricao:
      "As artérias pulmonares direita e esquerda entram pelo hilo e se dividem como os brônquios: ramos lobares, segmentares e subsegmentares, sempre ao lado do brônquio correspondente, até as arteríolas e a rede capilar em volta dos alvéolos. São vasos de baixa pressão (média de cerca de 15 mmHg) e paredes finas. Na hipóxia, contraem (vasoconstrição hipóxica), desviando o sangue para regiões bem ventiladas.",
    acidentes: [
      a(
        "parte",
        "Artéria pulmonar no hilo",
        "No hilo direito fica à frente do brônquio; no esquerdo, é a estrutura mais alta.",
        "hilo-arterial",
      ),
      a(
        "parte",
        "Ramos segmentares e periféricos",
        "Um ramo para cada segmento broncopulmonar, no centro dele, junto do brônquio.",
        "ramos-perifericos",
      ),
    ],
    relacoes:
      "Acompanham os brônquios e bronquíolos; as veias pulmonares correm separadas, entre os segmentos.",
    vasos: "Continuam o tronco pulmonar (ventrículo direito).",
    nervos: "Plexo pulmonar.",
    clinica:
      "Embolia pulmonar: um coágulo (geralmente de veia profunda da perna) entope um ramo arterial; a região continua ventilada mas não perfundida (espaço morto). Hipertensão pulmonar: pressão média acima de 20 mmHg, sobrecarregando o ventrículo direito.",
  },
  {
    id: "ramos-das-veias-pulmonares",
    nome: "Ramos intrapulmonares das veias pulmonares",
    latim: "Rami venarum pulmonalium",
    regiao: "Tórax",
    grupo: null,
    modelo:
      "Ramos do modelo dentro do pulmão e árvore esquemática que corre entre os segmentos.",
    resumo:
      "Levam o sangue oxigenado dos capilares alveolares para as veias pulmonares e o átrio esquerdo.",
    descricao:
      "Começam nos capilares, correm entre os lóbulos e entre os segmentos broncopulmonares (veias intersegmentares, longe dos brônquios) e se juntam em duas veias pulmonares de cada lado, superior e inferior, que desembocam no átrio esquerdo. São as únicas veias do adulto com sangue rico em oxigênio. Recebem também parte do sangue das veias brônquicas (pequeno desvio que baixa um pouco o O₂ do sangue arterial).",
    acidentes: [
      a(
        "parte",
        "Veias pulmonares no hilo",
        "As mais anteriores e inferiores do hilo.",
        "hilo-venoso",
      ),
      a(
        "parte",
        "Veias intersegmentares",
        "Correm nos planos entre os segmentos: guia do cirurgião na segmentectomia.",
        "veias-intersegmentares",
      ),
    ],
    relacoes:
      "Ficam na periferia dos segmentos, enquanto artéria e brônquio ficam no centro.",
    vasos: "Drenam no átrio esquerdo (geralmente quatro veias pulmonares).",
    nervos: "Plexo pulmonar.",
    clinica:
      "A fibrilação atrial costuma começar no músculo que entra nas veias pulmonares; a ablação isola essas veias. Insuficiência do ventrículo esquerdo aumenta a pressão nas veias pulmonares e causa edema pulmonar.",
  },
  {
    id: "arterias-bronquicas",
    nome: "Artérias brônquicas",
    latim: "Arteriae bronchiales",
    regiao: "Tórax",
    grupo: null,
    modelo:
      "Trajeto esquemático da aorta descendente até a face posterior dos brônquios principais e lobares.",
    resumo:
      "Ramos da circulação sistêmica que nutrem a parede dos brônquios, a pleura visceral e os linfonodos do hilo.",
    descricao:
      "Geralmente uma à direita (do tronco intercostobrônquico ou da 3.ª intercostal posterior) e duas à esquerda (direto da aorta torácica). Correm na face posterior dos brônquios até os bronquíolos respiratórios. Levam sangue oxigenado em alta pressão: são a nutrição do pulmão, enquanto as artérias pulmonares servem à troca gasosa. As veias brônquicas drenam para as veias ázigo e hemiázigo, e uma parte para as veias pulmonares.",
    acidentes: [
      a(
        "parte",
        "Origem na aorta torácica",
        "Face anterior da aorta descendente, perto de T5–T6.",
        "origem-na-aorta",
      ),
    ],
    relacoes: "Atrás dos brônquios, perto do esôfago.",
    vasos: "Aorta torácica descendente.",
    nervos: "Plexo pulmonar.",
    clinica:
      "São a origem da maioria das hemoptises maciças (bronquiectasias, tuberculose); o tratamento é a embolização das artérias brônquicas. Como o pulmão tem dupla irrigação, a embolia pulmonar raramente causa infarto do pulmão.",
  },
];

export function organizarRespiratorio(lista) {
  return [
    ...GRUPOS_RESP,
    ...organizar(lista),
    ...NOVOS_RESP,
    CARTILAGENS,
    ...FICHAS_SEGMENTOS,
    ...INTERIOR_PULMAO,
  ].map((e) =>
    EXTRA_RESP[e.id]
      ? { ...e, acidentes: [...(e.acidentes || []), ...EXTRA_RESP[e.id]] }
      : e,
  );
}
// Pregas da mucosa, modeladas por dentro das vísceras ocas
// (scripts/interior_orgaos.py); aparecem no corte anatômico.
const SEMILUNARES = a(
  "camada",
  "Pregas semilunares",
  "Pregas transversais entre os haustros, interrompidas nas tênias; vistas por dentro no corte.",
  "pregas-semilunares",
);
const PREGAS = {
  esofago: [
    a(
      "camada",
      "Pregas longitudinais da mucosa",
      "Com o esôfago vazio, a mucosa forma pregas longitudinais e a luz fica estrelada; elas se desfazem na passagem do bolo.",
      "pregas-longitudinais-esofago",
    ),
  ],
  estomago: [
    a(
      "camada",
      "Pregas gástricas (rugas)",
      "Pregas longitudinais da mucosa, mais marcadas ao longo da curvatura maior; desaparecem com o estômago cheio. Ao longo da curvatura menor formam o 'canal gástrico'.",
      "pregas-gastricas",
    ),
  ],
  duodeno: [
    a(
      "camada",
      "Pregas circulares (de Kerckring)",
      "Começam na parte descendente; aumentam a superfície de absorção.",
      "pregas-circulares-duodeno",
    ),
  ],
  "jejuno-e-ileo": [
    a(
      "camada",
      "Pregas circulares (de Kerckring)",
      "Altas e numerosas no jejuno, baixas e esparsas no íleo distal; com as vilosidades e microvilosidades, multiplicam a área de absorção.",
      "pregas-circulares",
    ),
  ],
  "colo-ascendente": [SEMILUNARES],
  "colo-transverso": [SEMILUNARES],
  "colo-descendente": [SEMILUNARES],
  "colo-sigmoide": [SEMILUNARES],
  reto: [
    a(
      "camada",
      "Pregas transversais do reto (de Houston)",
      "Geralmente três, alternando os lados (esquerda, direita, esquerda); a média, mais constante, fica à direita, cerca de 7 a 8 cm do ânus.",
      "pregas-transversais-reto",
    ),
  ],
};

// Túnica mucosa (com a tela submucosa) de cada víscera oca: peça própria
// dentro da túnica muscular, com as pregas; no corte aparecem as duas camadas.
const MUCOSAS = [
  [
    "esofago",
    "do esôfago",
    "Tunica mucosa oesophagi",
    "Epitélio estratificado pavimentoso não queratinizado, resistente ao atrito. Na tela submucosa ficam as glândulas esofágicas (muco) e um plexo venoso que, na junção com o estômago, forma anastomoses portossistêmicas.",
    "Varizes esofágicas na hipertensão portal. Esôfago de Barrett: o epitélio vira colunar pelo refluxo.",
  ],
  [
    "estomago",
    "do estômago",
    "Tunica mucosa gastris",
    "Epitélio simples colunar secretor de muco, com fovéolas que levam às glândulas gástricas: células parietais (ácido clorídrico e fator intrínseco), principais (pepsinogênio) e enteroendócrinas (gastrina no antro). Forma as rugas.",
    "Gastrite e úlcera péptica (Helicobacter pylori, anti-inflamatórios). A falta de fator intrínseco causa anemia perniciosa (vitamina B12).",
  ],
  [
    "duodeno",
    "do duodeno",
    "Tunica mucosa duodeni",
    "Vilosidades e criptas intestinais; na tela submucosa, as glândulas duodenais (de Brunner) secretam muco alcalino que neutraliza o ácido. As pregas circulares começam na parte descendente.",
    "Úlcera duodenal, mais comum na parte superior (bulbo). Doença celíaca atrofia as vilosidades.",
  ],
  [
    "jejuno-e-ileo",
    "do jejuno e do íleo",
    "Tunica mucosa jejuni et ilei",
    "Vilosidades com enterócitos e microvilosidades (borda em escova): pregas, vilosidades e microvilosidades multiplicam a área de absorção. No íleo, a lâmina própria tem as placas de Peyer (tecido linfoide).",
    "Doença de Crohn (íleo terminal). O íleo absorve a vitamina B12 e os sais biliares.",
  ],
  [
    "colo-ascendente",
    "do colo ascendente",
    "Tunica mucosa coli",
    "Sem vilosidades; glândulas retas com muitas células caliciformes (muco). Absorve água e eletrólitos.",
    "Pólipos e câncer colorretal; colite.",
  ],
  [
    "colo-transverso",
    "do colo transverso",
    "Tunica mucosa coli",
    "Sem vilosidades; glândulas retas com muitas células caliciformes (muco). Absorve água e eletrólitos.",
    "Pólipos e câncer colorretal; colite.",
  ],
  [
    "colo-descendente",
    "do colo descendente",
    "Tunica mucosa coli",
    "Sem vilosidades; glândulas retas com muitas células caliciformes (muco). Absorve água e eletrólitos.",
    "Diverticulose (mais comum no colo descendente e sigmoide).",
  ],
  [
    "colo-sigmoide",
    "do colo sigmoide",
    "Tunica mucosa coli",
    "Sem vilosidades; glândulas retas com muitas células caliciformes (muco). Absorve água e eletrólitos.",
    "Diverticulite; volvo do sigmoide.",
  ],
  [
    "reto",
    "do reto",
    "Tunica mucosa recti",
    "Como a do colo; forma as pregas transversais e, na parte inferior, continua-se com as colunas anais.",
    "O toque retal e a retossigmoidoscopia avaliam essa mucosa.",
  ],
];

function fichasDeMucosa(lista) {
  const porId = Object.fromEntries(lista.map((e) => [e.id, e]));
  return MUCOSAS.map(([orgao, de, latim, descricao, clinica]) => ({
    id: "mucosa-" + orgao,
    nome: "Túnica mucosa " + de,
    latim,
    regiao: porId[orgao]?.regiao || "Abdome",
    grupo: porId[orgao]?.grupo || null,
    modelo: "Camada interna da parede, com as pregas; vista no corte anatômico.",
    resumo:
      "Camada interna da parede " +
      de +
      " (mucosa e tela submucosa), voltada para a luz.",
    descricao:
      descricao +
      " A parede do tubo digestório tem quatro camadas: túnica mucosa, tela submucosa, túnica muscular e túnica serosa (ou adventícia).",
    acidentes: [
      a(
        "camada",
        "Pregas da mucosa",
        "Relevo da mucosa e da submucosa voltado para a luz.",
        "pregas-da-mucosa",
      ),
      a(
        "camada",
        "Tela submucosa",
        "Tecido conjuntivo frouxo com vasos, linfáticos e o plexo submucoso (de Meissner).",
        "tela-submucosa",
      ),
      a(
        "camada",
        "Túnica muscular (por fora)",
        "Camadas circular interna e longitudinal externa, com o plexo mioentérico (de Auerbach) entre elas.",
      ),
    ],
    relacoes: "Por fora dela, a túnica muscular " + de + ".",
    vasos: porId[orgao]?.vasos || "Ramos dos vasos do órgão.",
    nervos: "Plexo submucoso (de Meissner): controla secreção e fluxo sanguíneo local.",
    clinica,
  }));
}

const INTERIOR_DIG = [
  {
    id: "ramos-da-veia-porta",
    nome: "Ramos intra-hepáticos da veia porta",
    latim: "Rami venae portae hepatis",
    regiao: "Abdome",
    grupo: null,
    modelo: "Árvore esquemática dentro do fígado, a partir da porta do fígado.",
    resumo:
      "A veia porta entra pela porta do fígado e se ramifica até os sinusoides, levando o sangue do intestino, do baço e do pâncreas.",
    descricao:
      "Divide-se em ramos direito e esquerdo e depois em ramos segmentares, acompanhada pela artéria hepática e pelos ductos biliares (tríade portal). Os segmentos de Couinaud são definidos por esses ramos: cada segmento tem seu ramo portal, arterial e biliar, e as veias hepáticas correm entre os segmentos.",
    acidentes: [
      a("parte", "Ramo direito", "Para os segmentos V a VIII."),
      a("parte", "Ramo esquerdo", "Com a parte umbilical, para os segmentos II a IV."),
    ],
    relacoes:
      "Junto com a artéria hepática própria e os ductos biliares, dentro da cápsula fibrosa perivascular (de Glisson).",
    vasos:
      "Formada atrás do colo do pâncreas pela união das veias mesentérica superior e esplênica.",
    nervos: "Plexo hepático.",
    clinica:
      "Hipertensão portal (cirrose): o sangue procura anastomoses portossistêmicas (varizes esofágicas, cabeça de medusa, hemorroidas). Os segmentos permitem ressecções hepáticas segmentares.",
  },
  {
    id: "veias-hepaticas",
    nome: "Veias hepáticas",
    latim: "Venae hepaticae",
    regiao: "Abdome",
    grupo: null,
    modelo:
      "Veias direita, média e esquerda, esquemáticas, drenando na veia cava inferior.",
    resumo:
      "Três veias principais levam o sangue do fígado para a veia cava inferior, logo abaixo do diafragma.",
    descricao:
      "Começam nas veias centrais dos lóbulos e correm entre os segmentos (intersegmentares): a direita separa os setores anterior e posterior do lobo direito, a média separa os lobos direito e esquerdo funcionais, e a esquerda, os segmentos II e III. Não têm válvulas.",
    relacoes: "Desembocam na veia cava inferior, na face posterior do fígado (área nua).",
    vasos: "Drenam na veia cava inferior.",
    nervos: "Plexo hepático.",
    clinica:
      "Síndrome de Budd-Chiari: obstrução das veias hepáticas (ascite e hepatomegalia). São referências para separar os segmentos na cirurgia.",
  },
  {
    id: "ductos-biliares-intra-hepaticos",
    nome: "Ductos biliares intra-hepáticos",
    latim: "Ductus biliferi intrahepatici",
    regiao: "Abdome",
    grupo: null,
    modelo: "Ramos esquemáticos que acompanham os ramos maiores da veia porta.",
    resumo:
      "Recolhem a bile dos canalículos e a levam aos ductos hepáticos direito e esquerdo.",
    descricao:
      "Os canalículos biliares, entre os hepatócitos, drenam para os ductos interlobulares (nos espaços portais) e daí para ductos cada vez maiores, que acompanham os ramos da veia porta até a porta do fígado, onde formam os ductos hepáticos direito e esquerdo.",
    relacoes: "Na tríade portal, com o ramo da veia porta e da artéria hepática.",
    vasos: "Irrigados pela artéria hepática (plexo peribiliar).",
    nervos: "Plexo hepático.",
    clinica:
      "Dilatação dos ductos intra-hepáticos na ultrassonografia indica obstrução da via biliar (cálculo, tumor). Colangite.",
  },
  {
    id: "ducto-pancreatico",
    nome: "Ductos pancreáticos",
    latim: "Ductus pancreaticus; ductus pancreaticus accessorius",
    regiao: "Abdome",
    grupo: null,
    modelo:
      "Ducto principal da cauda à papila maior do duodeno e ducto acessório até a papila menor (esquemáticos).",
    resumo:
      "O ducto principal (de Wirsung) percorre o pâncreas e leva o suco pancreático ao duodeno.",
    descricao:
      "O ducto principal começa na cauda, recebe ductos interlobulares ao longo do corpo e, na cabeça, junta-se ao ducto colédoco para formar a ampola hepatopancreática (de Vater), que se abre na papila maior do duodeno, controlada pelo esfíncter de Oddi. O ducto acessório (de Santorini) drena parte da cabeça na papila menor, cerca de 2 cm acima.",
    acidentes: [
      a(
        "parte",
        "Ducto pancreático principal",
        "Da cauda à cabeça, no meio da glândula.",
        "ducto-principal",
      ),
      a(
        "parte",
        "Papila maior do duodeno",
        "Na parte descendente, com a ampola hepatopancreática.",
        "papila-maior",
      ),
      a(
        "parte",
        "Ducto pancreático acessório",
        "Drena a parte superior da cabeça.",
        "ducto-acessorio",
      ),
      a(
        "parte",
        "Papila menor do duodeno",
        "Cerca de 2 cm acima da maior.",
        "papila-menor",
      ),
    ],
    relacoes: "O colédoco desce atrás da cabeça do pâncreas até a ampola.",
    vasos: "Ramos das artérias pancreaticoduodenais e esplênica.",
    nervos: "Vago (secreção) e fibras simpáticas (dor pancreática referida no dorso).",
    clinica:
      "Um cálculo impactado na ampola obstrui os dois ductos e pode causar pancreatite aguda. A CPRE examina e trata a via biliar e o ducto pancreático pela papila maior. Pâncreas divisum: os ductos não se fundem.",
  },
];

PREGAS.figado = [
  a(
    "parte",
    "Porta do fígado",
    "Hilo: entram a veia porta e a artéria hepática; saem os ductos hepáticos.",
    "porta-do-figado",
  ),
  a(
    "parte",
    "Ramos da veia porta",
    "Ramificação intra-hepática (vista no corte).",
    "ramos-portais",
  ),
  a(
    "parte",
    "Veias hepáticas",
    "Drenam na veia cava inferior, atrás do fígado.",
    "veias-hepaticas-ponto",
  ),
];

export function organizarDigestorio(lista) {
  return [
    ...GRUPOS_DIG,
    ...organizar(lista),
    ...NOVOS_DIG,
    ...fichasDeMucosa(lista),
    ...INTERIOR_DIG,
  ].map((e) =>
    PREGAS[e.id] ? { ...e, acidentes: [...(e.acidentes || []), ...PREGAS[e.id]] } : e,
  );
}
export function organizarEndocrino(lista) {
  return [...GRUPOS_END, ...organizar(lista), ...NOVOS_END];
}
