// Fichas acrescentadas na segunda versão do atlas: músculos da face, do pescoço,
// do dorso profundo, da mão, do pé e do assoalho pélvico, além de estruturas
// do sistema nervoso e da orelha externa. Mesmo formato dos outros arquivos.

export const esqueleticoExtra = [
  {
    id: "membranas-interosseas",
    grupo: "articulacoes",
    nome: "Membranas interósseas do antebraço e da perna",
    latim: "Membranae interosseae antebrachii et cruris",
    regiao: "Membros",
    modelo:
      "Membrana interóssea do antebraço (rádio–ulna) e da perna (tíbia–fíbula), de cada lado.",
    resumo:
      "Lâminas fibrosas que unem os dois ossos do antebraço e os dois ossos da perna.",
    descricao:
      "São sindesmoses. No antebraço, as fibras descem obliquamente do rádio para a ulna e transmitem à ulna parte da força que chega ao rádio pela mão. Na perna, unem tíbia e fíbula e separam os compartimentos anterior e posterior. Servem de origem a vários músculos profundos.",
    pontos: [
      "Fibras oblíquas (rádio → ulna)",
      "Aberturas para vasos interósseos",
      "Separam compartimentos musculares",
    ],
    relacoes:
      "Antebraço: vasos e nervo interósseos anteriores à frente, posteriores atrás. Perna: vasos tibiais anteriores passam pela abertura superior.",
    vasos: "Artérias interósseas (antebraço) e tibial anterior (perna).",
    nervos: "Ramos dos nervos interósseos anterior e posterior e fibular profundo.",
    clinica:
      "Lesão de Essex-Lopresti: fratura da cabeça do rádio com ruptura da membrana interóssea e instabilidade radioulnar distal.",
  },
  {
    id: "ligamento-plantar-longo",
    grupo: "articulacoes",
    nome: "Ligamento plantar longo",
    latim: "Ligamentum plantare longum",
    regiao: "Membro inferior",
    resumo:
      "O mais longo dos ligamentos do tarso; sustenta o arco longitudinal lateral do pé.",
    descricao:
      "Estende-se da face plantar do calcâneo até o cuboide e as bases dos metatarsais II a V, formando um túnel por onde passa o tendão do fibular longo.",
    pontos: ["Fixação no calcâneo e no cuboide", "Túnel para o tendão do fibular longo"],
    relacoes: "Profundo aos músculos plantares; superficial ao ligamento plantar curto.",
    vasos: "Ramos das artérias plantares.",
    nervos: "Nervo plantar lateral.",
    clinica:
      "Junto com o ligamento calcaneonavicular plantar ('ligamento mola') e a aponeurose plantar, mantém os arcos do pé; sua insuficiência participa do pé plano.",
  },
];

export const muscularExtra = [
  /* ---------- face ---------- */
  {
    id: "temporoparietal",
    nome: "Músculo temporoparietal",
    latim: "Musculus temporoparietalis",
    regiao: "Cabeça",
    resumo: "Lâmina muscular fina entre o occipitofrontal e os músculos auriculares.",
    descricao:
      "Situa-se na região temporal, sobre a fáscia temporal; é inconstante e variável em espessura.",
    origem: "Fáscia temporal, acima da orelha.",
    insercao: "Margem lateral da gálea aponeurótica.",
    acao: "Tensiona a gálea aponeurótica e eleva levemente a orelha.",
    nervos: "Nervo facial (ramos temporais).",
    vasos: "Artéria temporal superficial.",
    clinica:
      "A fáscia temporoparietal é usada como retalho vascularizado em reconstruções de orelha e face.",
  },
  {
    id: "corrugador-do-supercilio",
    nome: "Músculo corrugador do supercílio",
    latim: "Musculus corrugator supercilii",
    regiao: "Cabeça",
    resumo:
      "Pequeno músculo que aproxima as sobrancelhas e forma as rugas verticais da glabela.",
    descricao:
      "Profundo ao orbicular do olho e ao frontal, na parte medial do arco superciliar.",
    origem: "Extremidade medial do arco superciliar.",
    insercao: "Pele da metade medial da sobrancelha.",
    acao: "Traciona a sobrancelha para baixo e medialmente (franzir a testa).",
    nervos: "Nervo facial (ramo temporal).",
    vasos: "Artérias supratroclear e supraorbital.",
    clinica:
      "Alvo da toxina botulínica para rugas glabelares; os nervos supraorbital e supratroclear o atravessam (enxaqueca por compressão).",
  },
  {
    id: "procero",
    nome: "Músculo prócero",
    latim: "Musculus procerus",
    regiao: "Cabeça",
    resumo:
      "Músculo da raiz do nariz que forma as rugas transversais entre as sobrancelhas.",
    descricao:
      "Pequena faixa piramidal contínua com o ventre frontal do occipitofrontal.",
    origem:
      "Fáscia sobre o osso nasal e a parte superior da cartilagem lateral do nariz.",
    insercao: "Pele da região entre as sobrancelhas.",
    acao: "Abaixa a parte medial das sobrancelhas e enruga a pele da raiz do nariz.",
    nervos: "Nervo facial (ramos temporal e zigomático).",
    vasos: "Artéria dorsal do nariz.",
    clinica: "Também tratado com toxina botulínica junto com o corrugador.",
  },
  {
    id: "nasal-musculo",
    nome: "Músculo nasal",
    latim: "Musculus nasalis",
    regiao: "Cabeça",
    modelo: "Músculo nasal e músculo abaixador do septo nasal.",
    resumo:
      "Músculo das narinas, com partes transversa (compressora) e alar (dilatadora).",
    descricao:
      "A parte transversa cruza o dorso do nariz; a parte alar fixa-se na asa do nariz. O abaixador do septo traciona o septo para baixo.",
    origem: "Maxila, acima dos incisivos e do canino.",
    insercao: "Aponeurose sobre o dorso do nariz (transversa) e cartilagem alar (alar).",
    acao: "Comprime (transversa) ou dilata (alar) as narinas.",
    nervos: "Nervo facial (ramo bucal).",
    vasos: "Artérias labial superior e angular.",
    clinica:
      "Batimento de asa do nariz (dilatação das narinas) é sinal de desconforto respiratório em crianças.",
  },
  {
    id: "levantador-do-labio-superior",
    nome: "Músculos levantadores do lábio superior",
    latim: "Musculus levator labii superioris (et alaeque nasi)",
    regiao: "Cabeça",
    modelo:
      "Levantador do lábio superior e levantador do lábio superior e da asa do nariz.",
    resumo: "Músculos que elevam o lábio superior e dilatam a narina.",
    descricao:
      "O levantador do lábio superior nasce acima do forame infraorbital; o levantador do lábio superior e da asa do nariz corre ao longo do nariz.",
    origem:
      "Margem infraorbital (levantador do lábio superior) e processo frontal da maxila (o da asa do nariz).",
    insercao: "Pele e músculo do lábio superior; cartilagem alar.",
    acao: "Elevam e evertem o lábio superior; dilatam a narina (expressão de desprezo).",
    nervos: "Nervo facial (ramos zigomático e bucal).",
    vasos: "Artérias facial e infraorbital.",
    clinica:
      "Formam parte do sulco nasolabial, que se aprofunda com a idade e desaparece na paralisia facial.",
  },
  {
    id: "zigomatico-menor",
    nome: "Músculo zigomático menor",
    latim: "Musculus zygomaticus minor",
    regiao: "Cabeça",
    resumo: "Pequeno músculo que eleva o lábio superior, medial ao zigomático maior.",
    descricao: "Faixa estreita que desce do osso zigomático até o lábio superior.",
    origem: "Face lateral do osso zigomático.",
    insercao: "Lábio superior, lateral ao levantador do lábio superior.",
    acao: "Eleva o lábio superior, expondo os dentes superiores.",
    nervos: "Nervo facial (ramos zigomático e bucal).",
    vasos: "Artéria facial.",
    clinica: "Contribui para o sulco nasolabial.",
  },
  {
    id: "levantador-do-angulo-da-boca",
    nome: "Músculo levantador do ângulo da boca",
    latim: "Musculus levator anguli oris",
    regiao: "Cabeça",
    resumo: "Músculo profundo que eleva o canto da boca.",
    descricao: "Situado profundamente ao levantador do lábio superior, na fossa canina.",
    origem: "Fossa canina da maxila, abaixo do forame infraorbital.",
    insercao: "Modíolo, no ângulo da boca.",
    acao: "Eleva o ângulo da boca.",
    nervos: "Nervo facial (ramos zigomático e bucal).",
    vasos: "Artérias facial e infraorbital.",
    clinica:
      "O nervo e os vasos infraorbitais emergem entre ele e o levantador do lábio superior (referência para bloqueio infraorbital).",
  },
  {
    id: "risorio",
    nome: "Músculo risório",
    latim: "Musculus risorius",
    regiao: "Cabeça",
    resumo: "Músculo fino e superficial que retrai o ângulo da boca lateralmente.",
    descricao: "Inconstante; nasce da fáscia sobre a parótida e o masseter.",
    origem: "Fáscia parotídea e massetérica.",
    insercao: "Modíolo, no ângulo da boca.",
    acao: "Traciona o ângulo da boca lateralmente (sorriso 'forçado').",
    nervos: "Nervo facial (ramo bucal).",
    vasos: "Artéria facial.",
    clinica:
      "Contração contínua dos músculos faciais no tétano produz o 'riso sardônico'.",
  },
  {
    id: "abaixador-do-angulo-da-boca",
    nome: "Músculo abaixador do ângulo da boca",
    latim: "Musculus depressor anguli oris",
    regiao: "Cabeça",
    resumo: "Músculo triangular que abaixa o canto da boca (expressão de tristeza).",
    descricao: "Superficial ao abaixador do lábio inferior, sobre a mandíbula.",
    origem: "Linha oblíqua da mandíbula.",
    insercao: "Modíolo, no ângulo da boca.",
    acao: "Abaixa o ângulo da boca.",
    nervos: "Nervo facial (ramos marginal da mandíbula e bucal).",
    vasos: "Artérias facial e mentual.",
    clinica:
      "A lesão do ramo marginal da mandíbula (cirurgia submandibular) causa assimetria do lábio inferior ao sorrir.",
  },
  {
    id: "abaixador-do-labio-inferior",
    nome: "Músculo abaixador do lábio inferior",
    latim: "Musculus depressor labii inferioris",
    regiao: "Cabeça",
    resumo: "Músculo quadrilátero que abaixa e everte o lábio inferior.",
    descricao: "Profundo ao abaixador do ângulo da boca, contínuo com o platisma.",
    origem: "Linha oblíqua da mandíbula, entre a sínfise e o forame mentual.",
    insercao: "Pele e mucosa do lábio inferior.",
    acao: "Abaixa e desloca lateralmente o lábio inferior.",
    nervos: "Nervo facial (ramo marginal da mandíbula).",
    vasos: "Artérias labial inferior e mentual.",
    clinica: "É o músculo mais afetado na lesão do ramo marginal da mandíbula.",
  },
  {
    id: "mentual",
    nome: "Músculo mentual",
    latim: "Musculus mentalis",
    regiao: "Cabeça",
    resumo: "Músculo do queixo que projeta o lábio inferior.",
    descricao:
      "Pequeno feixe pareado, profundo, que nasce próximo aos incisivos inferiores.",
    origem: "Fossa incisiva da mandíbula.",
    insercao: "Pele do queixo.",
    acao: "Eleva e enruga a pele do queixo e projeta o lábio inferior (expressão de dúvida, beicinho).",
    nervos: "Nervo facial (ramo marginal da mandíbula).",
    vasos: "Artérias mentual e labial inferior.",
    clinica:
      "Hiperatividade causa o queixo em 'casca de laranja'; deve ser reinserido após acessos cirúrgicos ao mento.",
  },

  /* ---------- mastigação e pescoço ---------- */
  {
    id: "pterigoideo-lateral",
    nome: "Músculo pterigóideo lateral",
    latim: "Musculus pterygoideus lateralis",
    regiao: "Cabeça",
    modelo: "Cabeças superior e inferior.",
    resumo: "Único músculo da mastigação que abre a boca e protrai a mandíbula.",
    descricao:
      "Ocupa a fossa infratemporal, com fibras quase horizontais; a cabeça superior fixa-se no disco articular da ATM.",
    origem:
      "Cabeça superior: face infratemporal da asa maior do esfenoide. Cabeça inferior: face lateral da lâmina lateral do processo pterigoide.",
    insercao:
      "Fóvea pterigóidea do colo da mandíbula, cápsula e disco da articulação temporomandibular.",
    acao: "Bilateral: protrai a mandíbula e abre a boca. Unilateral: desloca a mandíbula para o lado oposto (lateralidade).",
    nervos: "Nervo pterigóideo lateral (V3).",
    vasos: "Ramos pterigóideos da artéria maxilar.",
    clinica:
      "Seu espasmo participa das disfunções da ATM; na luxação da mandíbula o côndilo é tracionado à frente da eminência articular.",
  },
  {
    id: "pterigoideo-medial",
    nome: "Músculo pterigóideo medial",
    latim: "Musculus pterygoideus medialis",
    regiao: "Cabeça",
    resumo:
      "Músculo espesso que, com o masseter, forma uma 'tipoia' para o ângulo da mandíbula.",
    descricao: "Situado na face medial do ramo da mandíbula, paralelo ao masseter.",
    origem:
      "Face medial da lâmina lateral do processo pterigoide, processo piramidal do palatino e túber da maxila.",
    insercao: "Face medial do ramo e do ângulo da mandíbula.",
    acao: "Eleva a mandíbula; auxilia a protrusão; movimentos de lateralidade (moagem).",
    nervos: "Nervo pterigóideo medial (V3).",
    vasos: "Ramos pterigóideos da artéria maxilar.",
    clinica:
      "O nervo lingual e o alveolar inferior passam entre ele e o ramo da mandíbula (espaço pterigomandibular, local do bloqueio anestésico).",
  },
  {
    id: "digastrico",
    nome: "Músculo digástrico",
    latim: "Musculus digastricus",
    regiao: "Pescoço",
    modelo: "Ventres anterior e posterior e tendão intermédio.",
    resumo:
      "Músculo supra-hióideo com dois ventres unidos por um tendão preso ao hioide.",
    descricao:
      "Os dois ventres têm origens embrionárias e inervações diferentes. Delimita os trígonos submandibular e carótico.",
    origem:
      "Ventre posterior: incisura mastóidea do temporal. Ventre anterior: fossa digástrica da mandíbula.",
    insercao:
      "Tendão intermédio, preso ao corpo e corno maior do hioide por alça fibrosa.",
    acao: "Abaixa a mandíbula; eleva e fixa o hioide na deglutição.",
    nervos:
      "Ventre anterior: nervo milo-hióideo (V3). Ventre posterior: nervo facial (NC VII).",
    vasos: "Artérias submentual e occipital.",
    clinica:
      "O ventre posterior é referência cirúrgica no pescoço: acima e profundamente a ele passam a carótida externa, o hipoglosso e a veia jugular interna.",
  },
  {
    id: "milo-hioideo",
    nome: "Músculo milo-hióideo",
    latim: "Musculus mylohyoideus",
    regiao: "Pescoço",
    resumo: "Músculo que forma o assoalho da boca.",
    descricao:
      "Os dois milo-hióideos unem-se numa rafe mediana, formando um diafragma muscular sob a língua.",
    origem: "Linha milo-hióidea da mandíbula.",
    insercao: "Rafe milo-hióidea e corpo do hioide.",
    acao: "Eleva o assoalho da boca e a língua (deglutição); eleva o hioide ou abaixa a mandíbula.",
    nervos: "Nervo milo-hióideo (V3).",
    vasos: "Artérias submentual e lingual.",
    clinica:
      "Infecções dentárias acima da linha milo-hióidea drenam para o espaço sublingual; abaixo dela, para o submandibular (angina de Ludwig).",
  },
  {
    id: "estilo-hioideo",
    nome: "Músculo estilo-hióideo",
    latim: "Musculus stylohyoideus",
    regiao: "Pescoço",
    resumo: "Músculo fino que acompanha o ventre posterior do digástrico.",
    descricao:
      "Perto da inserção, divide-se para dar passagem ao tendão intermédio do digástrico.",
    origem: "Processo estiloide do temporal.",
    insercao: "Corpo do hioide, na junção com o corno maior.",
    acao: "Eleva e retrai o hioide, alongando o assoalho da boca.",
    nervos: "Nervo facial (NC VII).",
    vasos: "Artérias facial e occipital.",
    clinica:
      "Na síndrome de Eagle, um processo estiloide alongado ou ligamento estilo-hióideo calcificado causa dor cervical e ao deglutir.",
  },
  {
    id: "genio-hioideo",
    nome: "Músculo gênio-hióideo",
    latim: "Musculus geniohyoideus",
    regiao: "Pescoço",
    resumo: "Músculo curto acima do milo-hióideo, junto à linha mediana.",
    descricao: "Situa-se profundamente ao milo-hióideo, entre a mandíbula e o hioide.",
    origem: "Espinha geniana inferior da mandíbula.",
    insercao: "Face anterior do corpo do hioide.",
    acao: "Traciona o hioide para cima e para a frente; abaixa a mandíbula com o hioide fixo.",
    nervos: "Fibras de C1 conduzidas pelo nervo hipoglosso.",
    vasos: "Artéria lingual.",
    clinica:
      "Contribui para manter a via aérea pérvia ao anteriorizar o hioide (relevante na apneia obstrutiva do sono).",
  },
  {
    id: "esterno-hioideo",
    nome: "Músculo esterno-hióideo",
    latim: "Musculus sternohyoideus",
    regiao: "Pescoço",
    resumo: "Músculo infra-hióideo superficial, em fita, ao lado da linha mediana.",
    descricao: "Um dos 'músculos em fita' do pescoço, sobre a laringe e a tireoide.",
    origem: "Manúbrio do esterno e extremidade medial da clavícula.",
    insercao: "Corpo do hioide.",
    acao: "Abaixa o hioide após a deglutição.",
    nervos: "Alça cervical (C1–C3).",
    vasos: "Artéria tireóidea superior.",
    clinica:
      "Afastado lateralmente (ou seccionado) na tireoidectomia para expor a glândula.",
  },
  {
    id: "esternotireoideo",
    nome: "Músculo esternotireóideo",
    latim: "Musculus sternothyroideus",
    regiao: "Pescoço",
    resumo: "Músculo infra-hióideo profundo, que cobre a glândula tireoide.",
    descricao: "Mais largo e curto que o esterno-hióideo, situado profundamente a ele.",
    origem: "Face posterior do manúbrio.",
    insercao: "Linha oblíqua da cartilagem tireóidea.",
    acao: "Abaixa a laringe e o hioide.",
    nervos: "Alça cervical (C2–C3).",
    vasos: "Artéria tireóidea superior.",
    clinica:
      "Limita a expansão superior de um bócio, que tende a crescer para o mediastino (bócio mergulhante).",
  },
  {
    id: "tireo-hioideo",
    nome: "Músculo tíreo-hióideo",
    latim: "Musculus thyrohyoideus",
    regiao: "Pescoço",
    resumo: "Pequeno músculo que continua o esternotireóideo até o hioide.",
    descricao: "Cobre a membrana tíreo-hióidea, perfurada pelo nervo laríngeo interno.",
    origem: "Linha oblíqua da cartilagem tireóidea.",
    insercao: "Corno maior e corpo do hioide.",
    acao: "Abaixa o hioide; eleva a laringe quando o hioide está fixo.",
    nervos: "Fibras de C1 pelo nervo hipoglosso.",
    vasos: "Artéria tireóidea superior.",
    clinica: "Referência para o bloqueio do nervo laríngeo superior.",
  },
  {
    id: "omo-hioideo",
    nome: "Músculo omo-hióideo",
    latim: "Musculus omohyoideus",
    regiao: "Pescoço",
    resumo: "Músculo com dois ventres que cruza o pescoço do ombro ao hioide.",
    descricao:
      "O tendão intermédio fica preso à clavícula por uma alça fascial, sobre a veia jugular interna. Divide os trígonos do pescoço.",
    origem: "Ventre inferior: margem superior da escápula, perto da incisura.",
    insercao: "Ventre superior: margem inferior do corpo do hioide.",
    acao: "Abaixa e retrai o hioide; tensiona a fáscia cervical e a parede da jugular interna.",
    nervos: "Alça cervical (C1–C3).",
    vasos: "Artérias tireóidea superior e transversa do pescoço.",
    clinica:
      "Marca cirúrgica no esvaziamento cervical: separa os níveis linfonodais III e IV.",
  },

  /* ---------- dorso profundo ---------- */
  {
    id: "esplenio",
    nome: "Músculos esplênios",
    latim: "Musculi splenius capitis et cervicis",
    regiao: "Dorso / Pescoço",
    modelo: "Esplênio da cabeça e esplênio do pescoço.",
    resumo: "Músculos que envolvem os músculos profundos do pescoço como um curativo.",
    descricao:
      "Camada superficial dos músculos intrínsecos do dorso, profunda ao trapézio e ao esternocleidomastóideo.",
    origem: "Ligamento nucal e processos espinhosos de C7–T6.",
    insercao:
      "Cabeça: processo mastoide e linha nucal superior. Pescoço: tubérculos posteriores dos processos transversos de C1–C3.",
    acao: "Bilateral: estendem a cabeça e o pescoço. Unilateral: inclinam e rodam a face para o mesmo lado.",
    nervos: "Ramos posteriores dos nervos cervicais médios.",
    vasos: "Ramos musculares das artérias occipital e cervical transversa.",
    clinica: "Frequentemente lesados no 'chicote' cervical (whiplash).",
  },
  {
    id: "semiespinal",
    nome: "Músculo semiespinal",
    latim: "Musculus semispinalis",
    regiao: "Dorso / Pescoço",
    modelo: "Semiespinais da cabeça, do pescoço e do tórax.",
    resumo: "O mais superficial dos músculos transversoespinais; forma o volume da nuca.",
    descricao:
      "Fibras que sobem de processos transversos a processos espinhosos 4 a 6 segmentos acima. O semiespinal da cabeça é o maior músculo da nuca.",
    origem: "Processos transversos de C4–T12.",
    insercao:
      "Processos espinhosos de C2–T4 e, na cabeça, entre as linhas nucais superior e inferior do occipital.",
    acao: "Estende a cabeça e as colunas cervical e torácica; roda para o lado oposto.",
    nervos: "Ramos posteriores dos nervos espinais.",
    vasos: "Artérias occipital, cervical profunda e intercostais posteriores.",
    clinica:
      "O nervo occipital maior perfura o semiespinal da cabeça; sua compressão causa neuralgia occipital.",
  },
  {
    id: "multifido",
    nome: "Músculo multífido",
    latim: "Musculus multifidus",
    regiao: "Dorso",
    resumo:
      "Músculo profundo e segmentar, mais desenvolvido na região lombar, que estabiliza as vértebras.",
    descricao:
      "Feixes curtos que saltam 2 a 4 segmentos, do sacro até C2, ocupando o sulco ao lado dos processos espinhosos.",
    origem:
      "Sacro, espinha ilíaca posterossuperior, processos mamilares lombares, processos transversos torácicos e articulares cervicais.",
    insercao: "Processos espinhosos 2 a 4 segmentos acima.",
    acao: "Estabiliza as vértebras durante os movimentos locais; estende e roda a coluna.",
    nervos: "Ramos posteriores dos nervos espinais.",
    vasos: "Ramos dorsais das artérias intercostais posteriores e lombares.",
    clinica:
      "Atrofia e infiltração gordurosa do multífido lombar associam-se à lombalgia crônica; é alvo de exercícios de estabilização.",
  },
  {
    id: "rotadores",
    nome: "Músculos rotadores",
    latim: "Musculi rotatores",
    regiao: "Dorso",
    modelo: "Rotadores do pescoço, do tórax e do lombo.",
    resumo:
      "Os mais profundos e curtos dos transversoespinais, mais desenvolvidos no tórax.",
    descricao:
      "Unem o processo transverso de uma vértebra à lâmina e ao processo espinhoso da vértebra acima (curtos) ou duas acima (longos).",
    origem: "Processos transversos das vértebras.",
    insercao: "Lâmina e base do processo espinhoso de 1 ou 2 vértebras acima.",
    acao: "Estabilizam as vértebras; ação de rotação fraca; ricos em fusos musculares (propriocepção).",
    nervos: "Ramos posteriores dos nervos espinais.",
    vasos: "Ramos dorsais das artérias segmentares.",
    clinica: "Funcionam mais como órgãos sensoriais de posição do que como motores.",
  },
  {
    id: "interespinais-e-intertransversarios",
    nome: "Músculos interespinais e intertransversários",
    latim: "Musculi interspinales et intertransversarii",
    regiao: "Dorso",
    resumo:
      "Pequenos músculos entre processos espinhosos e entre processos transversos adjacentes.",
    descricao:
      "São mais desenvolvidos nas regiões cervical e lombar; quase ausentes no tórax.",
    origem: "Processos espinhosos (interespinais) e transversos (intertransversários).",
    insercao: "Processo correspondente da vértebra imediatamente acima.",
    acao: "Auxiliam a extensão (interespinais) e a inclinação lateral (intertransversários); estabilizam segmentos.",
    nervos:
      "Ramos posteriores e, nos intertransversários anteriores, ramos anteriores dos nervos espinais.",
    vasos: "Artérias segmentares.",
    clinica: "Parte da musculatura segmentar envolvida na lombalgia mecânica.",
  },
  {
    id: "suboccipitais",
    nome: "Músculos suboccipitais",
    latim: "Musculi suboccipitales",
    regiao: "Pescoço",
    modelo:
      "Retos posteriores maior e menor da cabeça e oblíquos superior e inferior da cabeça.",
    resumo: "Quatro pequenos músculos entre o occipital, o atlas e o áxis.",
    descricao:
      "Três deles delimitam o trígono suboccipital, que contém a artéria vertebral e o nervo suboccipital (C1).",
    origem:
      "Processo espinhoso do áxis (reto maior, oblíquo inferior), tubérculo posterior do atlas (reto menor), processo transverso do atlas (oblíquo superior).",
    insercao:
      "Linha nucal inferior do occipital (retos e oblíquo superior) e processo transverso do atlas (oblíquo inferior).",
    acao: "Estendem a cabeça e rodam a face para o mesmo lado; ajuste fino da postura da cabeça.",
    nervos: "Nervo suboccipital (ramo posterior de C1).",
    vasos: "Artérias vertebral e occipital.",
    clinica:
      "Muito ricos em fusos musculares; envolvidos na cefaleia cervicogênica. O nervo occipital maior contorna o oblíquo inferior.",
  },
  {
    id: "pre-vertebrais",
    nome: "Músculos pré-vertebrais",
    latim: "Musculi prevertebrales",
    regiao: "Pescoço",
    modelo: "Longo do pescoço, longo da cabeça e retos anterior e lateral da cabeça.",
    resumo:
      "Músculos profundos na face anterior da coluna cervical, que flexionam o pescoço.",
    descricao:
      "Ficam atrás da faringe e do esôfago, envoltos pela lâmina pré-vertebral da fáscia cervical.",
    origem:
      "Corpos e processos transversos das vértebras cervicais e torácicas superiores; atlas (retos).",
    insercao:
      "Corpos vertebrais acima, tubérculo anterior do atlas e parte basilar do occipital.",
    acao: "Flexionam a cabeça e o pescoço; estabilizam a lordose cervical.",
    nervos: "Ramos anteriores dos nervos cervicais (C1–C6).",
    vasos: "Artérias vertebral, faríngea ascendente e cervical ascendente.",
    clinica:
      "Abscesso retrofaríngeo/pré-vertebral e tendinite calcificada do longo do pescoço causam dor e dificuldade para engolir.",
  },
  {
    id: "serratil-posterior",
    nome: "Músculos serráteis posteriores",
    latim: "Musculi serrati posteriores superior et inferior",
    regiao: "Dorso",
    modelo: "Serráteis posteriores superior e inferior.",
    resumo: "Músculos finos do dorso que se fixam nas costelas.",
    descricao:
      "O superior fica profundo aos romboides; o inferior, profundo ao latíssimo do dorso.",
    origem:
      "Superior: ligamento nucal e processos espinhosos de C7–T3. Inferior: processos espinhosos de T11–L2.",
    insercao:
      "Superior: margens superiores das costelas 2–5. Inferior: margens inferiores das costelas 9–12.",
    acao: "Função respiratória discutida; atuam mais como estruturas proprioceptivas.",
    nervos: "Nervos intercostais (superior: T2–T5; inferior: T9–T12).",
    vasos: "Artérias intercostais posteriores.",
    clinica: "Fonte possível de dor miofascial interescapular.",
  },
  {
    id: "levantadores-das-costelas",
    nome: "Músculos levantadores das costelas",
    latim: "Musculi levatores costarum",
    regiao: "Dorso",
    modelo: "Levantadores curtos e longos das costelas.",
    resumo: "Doze pares de músculos curtos entre os processos transversos e as costelas.",
    descricao: "Curtos vão à costela imediatamente abaixo; longos saltam uma costela.",
    origem: "Processos transversos de C7–T11.",
    insercao: "Costela abaixo, entre o tubérculo e o ângulo.",
    acao: "Elevam as costelas; participação discreta na inclinação da coluna.",
    nervos: "Ramos posteriores dos nervos espinais C8–T11.",
    vasos: "Artérias intercostais posteriores.",
    clinica: "De pouca importância clínica isolada; atuam na respiração forçada.",
  },
  {
    id: "transverso-do-torax",
    nome: "Músculo transverso do tórax",
    latim: "Musculus transversus thoracis",
    regiao: "Tórax",
    resumo: "Músculo fino na face interna da parede torácica anterior.",
    descricao:
      "Continuação torácica do transverso do abdome; os vasos torácicos internos passam entre ele e as cartilagens costais.",
    origem: "Face posterior da parte inferior do esterno e do processo xifoide.",
    insercao: "Faces internas das cartilagens costais 2–6.",
    acao: "Abaixa fracamente as costelas (expiração).",
    nervos: "Nervos intercostais (T2–T6).",
    vasos: "Artéria torácica interna.",
    clinica:
      "Plano usado no bloqueio do plano transverso do tórax para analgesia em esternotomias.",
  },
  {
    id: "subclavio",
    nome: "Músculo subclávio",
    latim: "Musculus subclavius",
    regiao: "Tórax",
    resumo: "Pequeno músculo sob a clavícula que protege os vasos subclávios.",
    descricao: "Situado entre a clavícula e a 1ª costela.",
    origem: "Junção da 1ª costela com sua cartilagem.",
    insercao: "Sulco do músculo subclávio na face inferior do terço médio da clavícula.",
    acao: "Ancora e abaixa a clavícula, estabilizando a articulação esternoclavicular.",
    nervos: "Nervo para o subclávio (C5–C6).",
    vasos: "Ramo clavicular da artéria toracoacromial.",
    clinica:
      "Amortece fragmentos em fraturas da clavícula, protegendo artéria e veia subclávias e o plexo braquial.",
  },

  /* ---------- membro superior ---------- */
  {
    id: "anconeo",
    nome: "Músculo ancôneo",
    latim: "Musculus anconeus",
    regiao: "Membro superior",
    resumo: "Pequeno músculo triangular na face posterior do cotovelo.",
    descricao:
      "Parcialmente fundido com o tríceps; situado no compartimento posterior do antebraço.",
    origem: "Epicôndilo lateral do úmero.",
    insercao: "Face lateral do olécrano e parte superior da face posterior da ulna.",
    acao: "Auxilia a extensão do cotovelo; estabiliza a articulação e abduz a ulna na pronação.",
    nervos: "Nervo radial (C7–T1).",
    vasos: "Artéria interóssea recorrente.",
    clinica: "Usado como retalho local para cobertura de defeitos do cotovelo.",
  },
  {
    id: "pronador-quadrado",
    nome: "Músculo pronador quadrado",
    latim: "Musculus pronator quadratus",
    regiao: "Membro superior",
    resumo:
      "Músculo profundo e quadrangular no quarto distal do antebraço; principal pronador.",
    descricao:
      "O mais profundo dos músculos anteriores do antebraço, logo acima do punho.",
    origem: "Quarto distal da face anterior da ulna.",
    insercao: "Quarto distal da face anterior do rádio.",
    acao: "Prona o antebraço; mantém unidos rádio e ulna distais.",
    nervos: "Nervo interósseo anterior (do mediano, C8–T1).",
    vasos: "Artéria interóssea anterior.",
    clinica:
      "Na síndrome do interósseo anterior a pronação com o cotovelo fletido (isolando o pronador quadrado) fica fraca.",
  },
  {
    id: "flexor-longo-do-polegar",
    nome: "Músculo flexor longo do polegar",
    latim: "Musculus flexor pollicis longus",
    regiao: "Membro superior",
    resumo: "Único flexor da falange distal do polegar.",
    descricao:
      "Situado na camada profunda do compartimento anterior; seu tendão atravessa o túnel do carpo na sua própria bainha.",
    origem: "Face anterior do rádio e membrana interóssea.",
    insercao: "Base da falange distal do polegar.",
    acao: "Flexiona as articulações do polegar, em especial a interfalângica.",
    nervos: "Nervo interósseo anterior (do mediano, C7–C8).",
    vasos: "Artéria interóssea anterior.",
    clinica:
      "Na lesão do interósseo anterior o paciente não consegue fazer o 'sinal de OK' (perde a flexão da falange distal do polegar e do indicador).",
  },
  {
    id: "abdutor-e-extensores-do-polegar",
    nome: "Abdutor longo e extensores do polegar",
    latim: "Musculi abductor pollicis longus, extensores pollicis brevis et longus",
    regiao: "Membro superior",
    modelo: "Abdutor longo do polegar e extensores curto e longo do polegar.",
    resumo: "Músculos profundos posteriores que delimitam a tabaqueira anatômica.",
    descricao:
      "Seus tendões emergem na face lateral do punho: abdutor longo e extensor curto anteriormente, extensor longo posteriormente, limitando a tabaqueira anatômica.",
    origem: "Faces posteriores do rádio, da ulna e da membrana interóssea.",
    insercao:
      "Base do I metacarpal (abdutor longo), falange proximal (extensor curto) e falange distal (extensor longo) do polegar.",
    acao: "Abduzem e estendem o polegar; auxiliam a abdução do punho.",
    nervos: "Nervo interósseo posterior (C7–C8).",
    vasos: "Artéria interóssea posterior.",
    clinica:
      "Tenossinovite de De Quervain: estenose do 1º compartimento dorsal (abdutor longo e extensor curto); teste de Finkelstein. O extensor longo pode romper após fratura distal do rádio.",
  },
  {
    id: "extensor-do-indicador",
    nome: "Músculo extensor do indicador",
    latim: "Musculus extensor indicis",
    regiao: "Membro superior",
    resumo:
      "Músculo que permite estender o indicador independentemente dos outros dedos.",
    descricao:
      "O mais distal dos músculos profundos do compartimento posterior; seu tendão fica medial ao do extensor dos dedos para o indicador.",
    origem: "Face posterior da ulna e membrana interóssea.",
    insercao: "Expansão extensora do indicador.",
    acao: "Estende o indicador e auxilia a extensão do punho.",
    nervos: "Nervo interósseo posterior (C7–C8).",
    vasos: "Artéria interóssea posterior.",
    clinica: "Seu tendão é usado em transferências para restaurar a extensão do polegar.",
  },
  {
    id: "extensor-do-dedo-minimo",
    nome: "Músculo extensor do dedo mínimo",
    latim: "Musculus extensor digiti minimi",
    regiao: "Membro superior",
    resumo: "Extensor próprio do dedo mínimo, desprendido do extensor dos dedos.",
    descricao: "Seu tendão passa no 5º compartimento dorsal do punho.",
    origem: "Epicôndilo lateral do úmero (tendão extensor comum).",
    insercao: "Expansão extensora do dedo mínimo.",
    acao: "Estende o dedo mínimo.",
    nervos: "Nervo interósseo posterior (C7–C8).",
    vasos: "Artéria interóssea posterior.",
    clinica:
      "Na síndrome de Vaughan-Jackson (artrite reumatoide) os tendões extensores rompem do lado ulnar para o radial, começando por ele.",
  },
  {
    id: "musculos-tenares",
    nome: "Músculos tenares e adutor do polegar",
    latim: "Musculi thenares et adductor pollicis",
    regiao: "Membro superior",
    modelo:
      "Abdutor curto, flexor curto (cabeças superficial e profunda) e oponente do polegar, e adutor do polegar (cabeças oblíqua e transversa).",
    resumo: "Músculos da eminência tenar que permitem a oposição do polegar.",
    descricao:
      "A eminência tenar contém o abdutor curto, o flexor curto e o oponente do polegar. O adutor do polegar fica profundo, na palma.",
    origem:
      "Retináculo dos flexores, escafoide e trapézio (tenares); capitato e II–III metacarpais (adutor).",
    insercao:
      "Falange proximal do polegar (abdutor, flexor, adutor) e margem lateral do I metacarpal (oponente).",
    acao: "Abdução, flexão, oposição e adução do polegar.",
    nervos:
      "Ramo recorrente do mediano (abdutor curto, oponente, cabeça superficial do flexor curto); ramo profundo do ulnar (adutor e cabeça profunda do flexor curto).",
    vasos: "Ramo palmar superficial da artéria radial e arco palmar profundo.",
    clinica:
      "Atrofia tenar na síndrome do túnel do carpo. Sinal de Froment: na lesão do ulnar o paciente flexiona a falange distal do polegar para compensar o adutor fraco.",
  },
  {
    id: "musculos-hipotenares",
    nome: "Músculos hipotenares",
    latim: "Musculi hypothenares",
    regiao: "Membro superior",
    modelo: "Abdutor, flexor curto e oponente do dedo mínimo.",
    resumo: "Músculos da eminência hipotenar, que movem o dedo mínimo.",
    descricao: "Formam a saliência da margem medial da palma.",
    origem: "Pisiforme, hâmulo do hamato e retináculo dos flexores.",
    insercao:
      "Falange proximal do dedo mínimo (abdutor e flexor) e margem medial do V metacarpal (oponente).",
    acao: "Abduzem, flexionam e opõem o dedo mínimo; aprofundam a concavidade da palma.",
    nervos: "Ramo profundo do nervo ulnar (C8–T1).",
    vasos: "Artéria ulnar (ramo palmar profundo).",
    clinica: "Atrofiam na compressão do nervo ulnar no canal de Guyon ou no cotovelo.",
  },
  {
    id: "lumbricais-e-interosseos-da-mao",
    nome: "Lumbricais e interósseos da mão",
    latim: "Musculi lumbricales et interossei manus",
    regiao: "Membro superior",
    modelo: "Lumbricais, interósseos dorsais e interósseos palmares.",
    resumo:
      "Músculos intrínsecos que flexionam as metacarpofalângicas e estendem as interfalângicas.",
    descricao:
      "Os quatro lumbricais nascem dos tendões do flexor profundo. Os interósseos dorsais (4) abduzem e os palmares (3) aduzem os dedos em relação ao eixo do dedo médio.",
    origem:
      "Tendões do flexor profundo dos dedos (lumbricais); faces dos metacarpais (interósseos).",
    insercao: "Expansões extensoras dos dedos e bases das falanges proximais.",
    acao: "Flexão das metacarpofalângicas com extensão das interfalângicas (posição de 'escrever'); abdução (DAB: dorsais abduzem) e adução (PAD: palmares aduzem).",
    nervos:
      "Lumbricais 1–2: mediano. Lumbricais 3–4 e todos os interósseos: ramo profundo do ulnar.",
    vasos: "Arcos palmares e artérias metacarpais.",
    clinica:
      "Mão em garra na lesão do ulnar (4º e 5º dedos). Teste do papel (cartão entre os dedos) avalia os interósseos palmares.",
  },
  {
    id: "retinaculo-dos-flexores",
    nome: "Retináculo dos flexores",
    latim: "Retinaculum musculorum flexorum",
    regiao: "Membro superior",
    resumo: "Faixa fibrosa que fecha o túnel do carpo.",
    descricao:
      "Liga o escafoide e o trapézio (lateral) ao pisiforme e ao hâmulo do hamato (medial), transformando o sulco do carpo em túnel.",
    origem: "Tubérculos do escafoide e do trapézio.",
    insercao: "Pisiforme e hâmulo do hamato.",
    acao: "Mantém os tendões flexores junto ao carpo (polia); origem dos músculos tenares e hipotenares.",
    nervos:
      "O nervo mediano passa sob ele; o ramo cutâneo palmar do mediano passa sobre ele.",
    vasos: "A artéria e o nervo ulnares passam superficialmente, no canal de Guyon.",
    clinica:
      "Na cirurgia da síndrome do túnel do carpo, o retináculo é seccionado longitudinalmente para descomprimir o nervo mediano.",
  },

  /* ---------- abdome e pelve ---------- */
  {
    id: "piramidal",
    nome: "Músculo piramidal",
    latim: "Musculus pyramidalis",
    regiao: "Abdome",
    resumo:
      "Pequeno músculo triangular, inconstante, à frente da parte inferior do reto do abdome.",
    descricao: "Ausente em cerca de 20% das pessoas.",
    origem: "Corpo do púbis e ligamento púbico anterior.",
    insercao: "Linha alba.",
    acao: "Tensiona a linha alba.",
    nervos: "Nervo subcostal (T12).",
    vasos: "Artéria epigástrica inferior.",
    clinica: "Referência na incisão de Pfannenstiel para identificar a linha mediana.",
  },
  {
    id: "linha-alba",
    nome: "Linha alba",
    latim: "Linea alba",
    regiao: "Abdome",
    resumo:
      "Rafe tendínea mediana formada pelo entrecruzamento das aponeuroses dos músculos planos do abdome.",
    descricao:
      "Estende-se do processo xifoide à sínfise púbica; é mais larga acima do umbigo. O umbigo é uma cicatriz em sua parte média.",
    pontos: ["Anel umbilical", "Mais larga acima do umbigo", "Pouco vascularizada"],
    relacoes: "Separa os dois músculos retos do abdome.",
    vasos: "Pouco vascularizada (incisões medianas sangram pouco).",
    nervos: "Sem nervos importantes.",
    clinica:
      "Incisões medianas (laparotomia) atravessam a linha alba. Hérnias epigástricas e umbilicais ocorrem nela; diástase dos retos alarga a linha.",
  },
  {
    id: "ligamento-inguinal",
    nome: "Ligamento inguinal",
    latim: "Ligamentum inguinale",
    regiao: "Abdome / Membro inferior",
    resumo:
      "Margem inferior espessada da aponeurose do oblíquo externo, entre a espinha ilíaca e o púbis.",
    descricao:
      "Vai da espinha ilíaca anterossuperior ao tubérculo púbico e forma o assoalho do canal inguinal. Sob ele passam os vasos femorais, o nervo femoral e o iliopsoas.",
    pontos: [
      "Espinha ilíaca anterossuperior ao tubérculo púbico",
      "Ligamento lacunar (medial)",
      "Assoalho do canal inguinal",
    ],
    relacoes:
      "Abaixo dele, de lateral para medial: nervo, artéria, veia femorais e canal femoral (NAVaL).",
    vasos: "Artéria femoral passa no ponto médio inguinal.",
    nervos:
      "Nervo femoral lateral à artéria; nervo cutâneo femoral lateral perto da espinha ilíaca.",
    clinica:
      "Hérnias inguinais emergem acima dele; hérnias femorais, abaixo e lateral ao tubérculo púbico. Meralgia parestésica: compressão do cutâneo femoral lateral sob sua extremidade lateral.",
  },
  {
    id: "diafragma-da-pelve",
    nome: "Diafragma da pelve (levantador do ânus)",
    latim: "Diaphragma pelvis — musculus levator ani",
    regiao: "Pelve",
    modelo:
      "Iliococcígeo, pubococcígeo, puborretal e arco tendíneo do levantador do ânus.",
    resumo: "Assoalho muscular da pelve, que sustenta as vísceras pélvicas.",
    descricao:
      "O levantador do ânus é formado pelo puborretal (alça em U ao redor da junção anorretal), pubococcígeo e iliococcígeo. Com o coccígeo, forma o diafragma da pelve, perfurado pelo hiato urogenital e pelo canal anal.",
    origem:
      "Corpo do púbis, arco tendíneo da fáscia do obturador interno e espinha isquiática.",
    insercao: "Corpo do períneo, canal anal, ligamento anococcígeo e cóccix.",
    acao: "Sustenta as vísceras pélvicas; resiste ao aumento da pressão abdominal; o puborretal mantém o ângulo anorretal (continência fecal).",
    nervos: "Nervo para o levantador do ânus (S4) e ramos do nervo pudendo.",
    vasos: "Artérias glútea inferior, pudenda interna e vesical inferior.",
    clinica:
      "Lesões no parto vaginal predispõem ao prolapso genital e à incontinência urinária e fecal; exercícios do assoalho pélvico (Kegel) fortalecem o músculo.",
  },
  {
    id: "coccigeo",
    nome: "Músculo coccígeo (isquiococcígeo)",
    latim: "Musculus coccygeus",
    regiao: "Pelve",
    resumo: "Parte posterior do diafragma da pelve, sobre o ligamento sacroespinal.",
    descricao:
      "Triangular, em grande parte fibroso nos adultos, fundido ao ligamento sacroespinal.",
    origem: "Espinha isquiática.",
    insercao: "Margens laterais do cóccix e da parte inferior do sacro.",
    acao: "Sustenta as vísceras pélvicas e traciona o cóccix para frente (após defecação e parto).",
    nervos: "Ramos de S4–S5.",
    vasos: "Artéria glútea inferior.",
    clinica: "Espasmo associado à coccigodínia.",
  },
  {
    id: "esfincter-externo-do-anus",
    nome: "Músculo esfíncter externo do ânus",
    latim: "Musculus sphincter ani externus",
    regiao: "Períneo",
    resumo: "Esfíncter voluntário que envolve os dois terços inferiores do canal anal.",
    descricao:
      "Tem partes subcutânea, superficial e profunda; a parte profunda funde-se ao puborretal.",
    origem: "Pele e fáscia perianal, corpo do períneo.",
    insercao: "Ligamento anococcígeo e cóccix.",
    acao: "Fecha voluntariamente o canal anal (continência).",
    nervos: "Nervo retal inferior (do pudendo, S2–S4).",
    vasos: "Artéria retal inferior.",
    clinica:
      "Lesões obstétricas (laceração de 3º grau) e cirurgias de fístula podem causar incontinência fecal. Reflexo anocutâneo testa S2–S4.",
  },

  /* ---------- quadril, perna e pé ---------- */
  {
    id: "obturador-interno-e-gemeos",
    nome: "Obturador interno e músculos gêmeos",
    latim: "Musculi obturator internus et gemelli",
    regiao: "Membro inferior",
    modelo: "Obturador interno e gêmeos superior e inferior.",
    resumo:
      "Rotadores laterais do quadril que saem da pelve pelo forame isquiático menor.",
    descricao:
      "O obturador interno reveste a parede lateral da pelve menor; seu tendão dobra-se na incisura isquiática menor, acompanhado pelos gêmeos acima e abaixo (tríceps do quadril).",
    origem:
      "Face interna da membrana obturadora e margens do forame obturado (obturador interno); espinha isquiática (gêmeo superior) e túber isquiático (gêmeo inferior).",
    insercao: "Face medial do trocanter maior.",
    acao: "Rodam lateralmente a coxa estendida; abduzem a coxa fletida; estabilizam a cabeça do fêmur no acetábulo.",
    nervos:
      "Nervo para o obturador interno (L5–S2), que inerva também o gêmeo superior; nervo para o quadrado femoral inerva o gêmeo inferior.",
    vasos: "Artérias pudenda interna, glútea inferior e obturatória.",
    clinica:
      "A fáscia do obturador interno forma o canal pudendo (de Alcock), por onde passam o nervo e os vasos pudendos.",
  },
  {
    id: "obturador-externo",
    nome: "Músculo obturador externo",
    latim: "Musculus obturator externus",
    regiao: "Membro inferior",
    resumo: "Rotador lateral profundo que cobre a face externa da membrana obturadora.",
    descricao:
      "Situa-se profundamente no compartimento medial da coxa, passando sob o colo do fêmur.",
    origem: "Face externa da membrana obturadora e margens do forame obturado.",
    insercao: "Fossa trocantérica do fêmur.",
    acao: "Roda lateralmente a coxa; estabiliza a cabeça do fêmur.",
    nervos: "Nervo obturatório (L3–L4).",
    vasos: "Artérias obturatória e circunflexa femoral medial.",
    clinica:
      "A artéria circunflexa femoral medial passa junto a seu tendão: referência para preservar a irrigação da cabeça do fêmur em cirurgias do quadril.",
  },
  {
    id: "quadrado-femoral",
    nome: "Músculo quadrado femoral",
    latim: "Musculus quadratus femoris",
    regiao: "Membro inferior",
    resumo: "Rotador lateral curto e retangular, abaixo do gêmeo inferior.",
    descricao: "O mais inferior dos rotadores laterais profundos do quadril.",
    origem: "Margem lateral do túber isquiático.",
    insercao: "Tubérculo quadrado na crista intertrocantérica.",
    acao: "Roda lateralmente a coxa.",
    nervos: "Nervo para o quadrado femoral (L4–S1).",
    vasos: "Artéria circunflexa femoral medial.",
    clinica:
      "Síndrome do impacto isquiofemoral: compressão do músculo entre o túber isquiático e o trocanter menor.",
  },
  {
    id: "trato-iliotibial",
    nome: "Trato iliotibial",
    latim: "Tractus iliotibialis",
    regiao: "Membro inferior",
    resumo: "Espessamento lateral da fáscia lata, do ílio até a tíbia.",
    descricao:
      "Recebe o tensor da fáscia lata e grande parte do glúteo máximo e fixa-se no tubérculo de Gerdy do côndilo lateral da tíbia.",
    origem: "Tubérculo da crista ilíaca (com a fáscia lata).",
    insercao: "Tubérculo anterolateral da tíbia (de Gerdy).",
    acao: "Estabiliza lateralmente o quadril e o joelho em extensão; tensiona a fáscia lata.",
    nervos: "Pele: nervo cutâneo femoral lateral.",
    vasos: "Pouco vascularizado.",
    clinica:
      "Síndrome do atrito do trato iliotibial em corredores e ciclistas (dor sobre o epicôndilo lateral do fêmur). Usado como enxerto em reconstruções.",
  },
  {
    id: "popliteo",
    nome: "Músculo poplíteo",
    latim: "Musculus popliteus",
    regiao: "Membro inferior",
    resumo: "Músculo que 'destrava' o joelho estendido.",
    descricao:
      "Forma parte do assoalho da fossa poplítea; seu tendão é intra-articular e passa entre o menisco lateral e o ligamento colateral fibular.",
    origem: "Face lateral do côndilo lateral do fêmur e menisco lateral.",
    insercao: "Face posterior da tíbia, acima da linha do músculo sóleo.",
    acao: "Roda lateralmente o fêmur sobre a tíbia fixa (destrava o joelho) e traciona o menisco lateral para trás na flexão.",
    nervos: "Nervo tibial (L4–S1).",
    vasos: "Artérias geniculares inferiores.",
    clinica:
      "Parte do canto posterolateral do joelho; lesões associadas a instabilidade rotatória.",
  },
  {
    id: "plantar-musculo",
    nome: "Músculo plantar",
    latim: "Musculus plantaris",
    regiao: "Membro inferior",
    resumo:
      "Músculo de ventre pequeno e tendão muito longo na panturrilha, ausente em parte das pessoas.",
    descricao: "O tendão desce entre o gastrocnêmio e o sóleo até o calcâneo.",
    origem: "Linha supracondilar lateral do fêmur.",
    insercao: "Túber do calcâneo (medial ao tendão do calcâneo).",
    acao: "Auxilia fracamente a flexão plantar e a flexão do joelho; função proprioceptiva.",
    nervos: "Nervo tibial (S1–S2).",
    vasos: "Artéria poplítea.",
    clinica:
      "Ruptura causa dor súbita na panturrilha que imita TVP; tendão usado como enxerto.",
  },
  {
    id: "flexor-longo-dos-dedos",
    nome: "Músculo flexor longo dos dedos",
    latim: "Musculus flexor digitorum longus",
    regiao: "Membro inferior",
    resumo:
      "Flexor dos quatro dedos laterais do pé, no compartimento posterior profundo.",
    descricao:
      "Seu tendão passa atrás do maléolo medial e, na planta, cruza superficialmente o tendão do flexor longo do hálux (nó de Henry).",
    origem: "Parte média da face posterior da tíbia.",
    insercao: "Bases das falanges distais do 2º ao 5º dedo.",
    acao: "Flexiona os dedos 2–5; auxilia a flexão plantar e a inversão; sustenta os arcos.",
    nervos: "Nervo tibial (S2–S3).",
    vasos: "Artéria tibial posterior.",
    clinica:
      "Usado em transferência tendínea para reforçar o tibial posterior insuficiente.",
  },
  {
    id: "flexor-longo-do-halux",
    nome: "Músculo flexor longo do hálux",
    latim: "Musculus flexor hallucis longus",
    regiao: "Membro inferior",
    resumo: "Potente flexor do hálux, essencial no impulso final da marcha.",
    descricao: "Seu tendão corre num sulco do tálus e sob o sustentáculo do tálus.",
    origem: "Dois terços inferiores da face posterior da fíbula e membrana interóssea.",
    insercao: "Base da falange distal do hálux.",
    acao: "Flexiona o hálux; auxilia a flexão plantar; sustenta o arco longitudinal medial.",
    nervos: "Nervo tibial (S2–S3).",
    vasos: "Artéria fibular.",
    clinica: "Tendinite comum em bailarinos ('tendinite do bailarino').",
  },
  {
    id: "fibular-terceiro",
    nome: "Músculo fibular terceiro",
    latim: "Musculus fibularis tertius",
    regiao: "Membro inferior",
    resumo: "Parte destacada do extensor longo dos dedos, no compartimento anterior.",
    descricao: "Inconstante; seu tendão vai ao dorso do V metatarsal.",
    origem: "Terço inferior da face anterior da fíbula e membrana interóssea.",
    insercao: "Dorso da base do V metatarsal.",
    acao: "Dorsiflexão e eversão do pé.",
    nervos: "Nervo fibular profundo (L5–S1).",
    vasos: "Artéria tibial anterior.",
    clinica: "Exclusivo dos humanos; relacionado à marcha bípede.",
  },
  {
    id: "extensores-curtos-do-pe",
    nome: "Extensores curtos dos dedos e do hálux",
    latim: "Musculi extensor digitorum brevis et extensor hallucis brevis",
    regiao: "Membro inferior",
    modelo: "Extensor curto dos dedos e extensor curto do hálux.",
    resumo: "Únicos músculos do dorso do pé.",
    descricao: "Formam um ventre carnoso palpável na face lateral do dorso do pé.",
    origem: "Face superolateral do calcâneo e retináculo inferior dos extensores.",
    insercao:
      "Falange proximal do hálux (extensor curto do hálux) e tendões do extensor longo dos dedos 2–4.",
    acao: "Auxiliam a extensão dos dedos.",
    nervos: "Nervo fibular profundo (L5–S1).",
    vasos: "Artéria dorsal do pé (artéria tarsal lateral).",
    clinica:
      "Sua massa pode ser confundida com edema ou tumor; atrofia indica lesão do fibular profundo ou de L5.",
  },
  {
    id: "musculos-plantares",
    nome: "Músculos intrínsecos da planta do pé",
    latim: "Musculi plantares",
    regiao: "Membro inferior",
    modelo:
      "Abdutor do hálux, flexor curto dos dedos, abdutor do dedo mínimo, quadrado plantar, lumbricais, interósseos, flexor curto e adutor do hálux, flexor curto e oponente do dedo mínimo.",
    resumo: "Quatro camadas de músculos que movem os dedos e sustentam os arcos do pé.",
    descricao:
      "1ª camada: abdutor do hálux, flexor curto dos dedos, abdutor do dedo mínimo. 2ª: quadrado plantar e lumbricais. 3ª: flexor curto e adutor do hálux, flexor curto do dedo mínimo. 4ª: interósseos plantares e dorsais.",
    origem:
      "Calcâneo, aponeurose plantar, tendões do flexor longo dos dedos e metatarsais.",
    insercao: "Falanges proximais e expansões extensoras dos dedos.",
    acao: "Movem os dedos e, sobretudo, sustentam os arcos do pé durante a marcha.",
    nervos:
      "Nervo plantar medial (abdutor e flexor curto do hálux, flexor curto dos dedos, 1º lumbrical) e plantar lateral (os demais).",
    vasos: "Artérias plantares medial e lateral e arco plantar.",
    clinica:
      "Fraqueza intrínseca causa dedos em garra (neuropatia diabética). Síndrome do túnel do tarso comprime os nervos plantares.",
  },
];

export const nervosoExtra = [
  {
    id: "capsula-interna",
    nome: "Cápsula interna",
    latim: "Capsula interna",
    regiao: "Encéfalo",
    modelo: "Ramos anteriores da cápsula interna.",
    resumo:
      "Lâmina de substância branca por onde passam quase todas as fibras entre córtex e centros inferiores.",
    descricao:
      "Em corte horizontal tem forma de V: ramo anterior (entre caudado e lentiforme), joelho e ramo posterior (entre tálamo e lentiforme). Continua acima como coroa radiada e abaixo na base do pedúnculo cerebral.",
    pontos: [
      "Ramo anterior: radiação talâmica anterior e fibras frontopontinas",
      "Joelho: fibras corticonucleares",
      "Ramo posterior: trato corticospinal e radiações sensitivas",
      "Partes retrolentiforme e sublentiforme: radiações ópticas e auditivas",
    ],
    relacoes: "Medialmente, núcleo caudado e tálamo; lateralmente, núcleo lentiforme.",
    vasos:
      "Artérias lenticuloestriadas (cerebral média), corióidea anterior e recorrente de Heubner.",
    nervos: "—",
    clinica:
      "Pequenos infartos lacunares no ramo posterior causam hemiplegia pura contralateral, sem alteração cortical (sem afasia nem negligência).",
  },
  {
    id: "comissuras-cerebrais",
    nome: "Comissuras anterior e posterior e lâmina terminal",
    latim: "Commissura anterior, commissura posterior, lamina terminalis",
    regiao: "Encéfalo",
    modelo: "Comissura anterior, comissura posterior e lâmina terminal.",
    resumo: "Feixes que cruzam a linha mediana na parede do terceiro ventrículo.",
    descricao:
      "A comissura anterior une os lobos temporais e as vias olfatórias. A comissura posterior, junto ao aqueduto, conduz fibras dos reflexos pupilares. A lâmina terminal fecha anteriormente o terceiro ventrículo.",
    pontos: [
      "Comissura anterior (linha AC–PC usada em neurocirurgia estereotáxica)",
      "Comissura posterior",
      "Lâmina terminal e órgão vascular",
    ],
    relacoes:
      "Ambas na parede do terceiro ventrículo; a lâmina terminal acima do quiasma óptico.",
    vasos: "Ramos da cerebral anterior e comunicante anterior.",
    nervos: "—",
    clinica:
      "A linha entre as comissuras anterior e posterior (AC–PC) é a referência para cirurgias estereotáxicas e atlas encefálicos.",
  },
  {
    id: "plexo-corioide",
    nome: "Plexo corióideo dos ventrículos laterais",
    latim: "Plexus choroideus ventriculi lateralis",
    regiao: "Encéfalo",
    resumo: "Tufos vasculares que produzem a maior parte do líquido cerebrospinal.",
    descricao:
      "Formado por capilares fenestrados cobertos pelo epitélio corióideo (ependimário modificado). No átrio do ventrículo lateral forma uma massa maior, o glomo corióideo.",
    pontos: ["Epitélio corióideo", "Glomo corióideo (átrio)", "Barreira hematoliquórica"],
    relacoes: "Preso à fissura corióidea, entre o fórnice e o tálamo.",
    vasos:
      "Artérias corióideas anterior (carótida interna) e posteriores (cerebral posterior).",
    nervos: "—",
    clinica:
      "O glomo corióideo calcifica com frequência (marco radiológico). Papilomas do plexo corióideo superproduzem líquor (hidrocefalia).",
  },
  {
    id: "septo-pelucido",
    nome: "Septo pelúcido",
    latim: "Septum pellucidum",
    regiao: "Encéfalo",
    resumo: "Lâmina fina e dupla que separa os cornos frontais dos ventrículos laterais.",
    descricao: "Estende-se do corpo caloso, acima, ao fórnice, abaixo.",
    pontos: ["Duas lâminas", "Cavo do septo pelúcido (variação)"],
    relacoes: "Entre o corpo caloso e o fórnice, na linha mediana.",
    vasos: "Veias septais e ramos da cerebral anterior.",
    nervos: "—",
    clinica:
      "Cavo do septo pelúcido persistente é variação comum; ausência do septo associa-se à displasia septo-óptica.",
  },
  {
    id: "epitalamo",
    nome: "Epitálamo (habênulas e estrias medulares)",
    latim: "Epithalamus",
    regiao: "Encéfalo",
    modelo: "Habênulas e estrias medulares do tálamo.",
    resumo:
      "Parte dorsal do diencéfalo que conecta o sistema límbico ao tronco encefálico.",
    descricao:
      "Formado pelos trígonos das habênulas, estrias medulares do tálamo, comissura das habênulas e glândula pineal. A habênula participa de circuitos de recompensa e aversão.",
    pontos: [
      "Trígonos das habênulas",
      "Estrias medulares do tálamo",
      "Glândula pineal (ficha própria)",
    ],
    relacoes: "Na margem dorsomedial do tálamo, junto ao teto do terceiro ventrículo.",
    vasos: "Artérias corióideas posteriores.",
    nervos: "Trato habênulo-interpeduncular até o mesencéfalo.",
    clinica:
      "A habênula lateral é estudada como alvo de estimulação cerebral profunda na depressão refratária.",
  },
];

export const tegumentarExtra = [
  {
    id: "orelha-externa",
    nome: "Orelha externa",
    latim: "Auris externa",
    regiao: "Cabeça",
    resumo: "Pavilhão auricular e meato acústico externo, que captam e conduzem o som.",
    descricao:
      "O pavilhão é formado por cartilagem elástica coberta por pele, exceto o lóbulo, que é só tecido fibroadiposo. O meato acústico externo tem cerca de 2,5 cm, com terço lateral cartilagíneo e dois terços mediais ósseos.",
    pontos: [
      "Hélice e anti-hélice",
      "Trago e antitrago",
      "Concha",
      "Lóbulo",
      "Meato acústico externo",
    ],
    relacoes:
      "Glândula parótida anteroinferiormente; articulação temporomandibular à frente do meato.",
    vasos: "Artérias auricular posterior e temporal superficial.",
    nervos:
      "Nervos auriculotemporal (V3), auricular magno (C2–C3), ramo auricular do vago e facial.",
    clinica:
      "Hematoma do pavilhão deve ser drenado para evitar a 'orelha em couve-flor'. Tosse ao examinar o meato: estímulo do ramo auricular do vago.",
  },
];
