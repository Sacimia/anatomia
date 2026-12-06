// Fichas dos sistemas respiratório, digestório, urinário, genital, endócrino/linfático e tegumentar.
// Cada lista é exportada separadamente e indexada pelo sistema em estruturas/index.js.

export const respiratorio = [
  {
    id: "cartilagens-nasais",
    nome: "Cartilagens do nariz",
    latim: "Cartilagines nasi",
    regiao: "Cabeça",
    resumo:
      "Cartilagens hialinas que formam o esqueleto da parte móvel do nariz externo.",
    descricao:
      "Incluem a cartilagem do septo nasal, as cartilagens laterais (processos laterais do septo), as alares maiores (que formam as narinas) e as alares menores.",
    pontos: [
      "Cartilagem do septo",
      "Cartilagens alares maiores (ramos medial e lateral)",
      "Processos laterais",
    ],
    relacoes:
      "Unem-se aos ossos nasais e à maxila; o septo continua-se com o vômer e o etmoide.",
    vasos:
      "Área de Kiesselbach (septo anterior): anastomose das artérias esfenopalatina, etmoidal anterior, palatina maior e labial superior.",
    nervos: "Nervo etmoidal anterior (ramo nasal externo) e nervo infraorbital.",
    clinica:
      "A maioria das epistaxes ocorre na área de Kiesselbach. Rinoplastia remodela essas cartilagens.",
  },
  {
    id: "laringe",
    nome: "Laringe (cartilagem tireóidea)",
    latim: "Larynx — cartilago thyroidea",
    regiao: "Pescoço",
    modelo: "Cartilagem tireóidea.",
    resumo:
      "Órgão da fonação e protetor das vias aéreas inferiores; a tireóidea é sua maior cartilagem.",
    descricao:
      "A laringe estende-se de C3 a C6. A cartilagem tireóidea tem duas lâminas que se unem anteriormente na proeminência laríngea ('pomo de Adão'). As pregas vocais fixam-se na face interna do ângulo da tireóidea e nas aritenóideas.",
    pontos: [
      "Proeminência laríngea e incisura tireóidea superior",
      "Cornos superiores e inferiores",
      "Cartilagens cricóidea, aritenóideas e epiglote (não representadas no modelo)",
      "Membrana cricotireóidea",
    ],
    relacoes: "Glândula tireoide abraça a laringe e a traqueia abaixo; hioide acima.",
    vasos:
      "Artérias laríngeas superior (tireóidea superior) e inferior (tireóidea inferior).",
    nervos:
      "Nervo laríngeo superior (sensibilidade acima das pregas vocais; ramo externo para o cricotireóideo) e laríngeo recorrente (demais músculos e sensibilidade abaixo das pregas).",
    clinica:
      "Cricotireoidostomia de emergência pela membrana cricotireóidea. Lesão do laríngeo recorrente (tireoidectomia, aneurisma do arco aórtico à esquerda) causa rouquidão; bilateral pode causar obstrução respiratória.",
  },
  {
    id: "traqueia",
    nome: "Traqueia",
    latim: "Trachea",
    regiao: "Pescoço / Tórax",
    resumo: "Tubo fibrocartilagíneo que conduz o ar da laringe aos brônquios.",
    descricao:
      "Estende-se de C6 até o ângulo do esterno (T4–T5), onde se bifurca. É formada por 16 a 20 anéis de cartilagem em forma de C, abertos posteriormente, onde o músculo traqueal a separa do esôfago.",
    pontos: [
      "Anéis traqueais em C",
      "Músculo traqueal (parede membranácea)",
      "Carina (crista na bifurcação)",
    ],
    relacoes:
      "Esôfago posteriormente; istmo da tireoide sobre os anéis 2–4; arco da aorta e tronco braquiocefálico anteriormente no tórax.",
    vasos: "Artérias tireóideas inferiores e bronquiais.",
    nervos: "Nervos laríngeos recorrentes e tronco simpático.",
    clinica:
      "Traqueostomia abaixo do istmo da tireoide. Alargamento da carina na broncoscopia sugere linfonodos subcarinais aumentados (câncer de pulmão).",
  },
  {
    id: "bronquios",
    nome: "Brônquios principais",
    latim: "Bronchi principales",
    regiao: "Tórax",
    resumo: "Ramos da traqueia que entram nos pulmões pelo hilo.",
    descricao:
      "O brônquio principal direito é mais curto, mais largo e mais vertical que o esquerdo. Dividem-se em brônquios lobares (3 à direita, 2 à esquerda) e segmentares (cerca de 10 em cada pulmão).",
    pontos: [
      "Brônquio principal direito (mais vertical)",
      "Brônquios lobares",
      "Brônquios segmentares",
    ],
    relacoes:
      "O arco da aorta cruza o brônquio esquerdo; a veia ázigo arqueia sobre o direito.",
    vasos: "Artérias bronquiais (da aorta).",
    nervos: "Plexo pulmonar: vago (broncoconstrição) e simpático (broncodilatação).",
    clinica:
      "Corpos estranhos aspirados vão mais para o brônquio direito (e para os segmentos posteriores em decúbito). Pneumonia aspirativa no lobo inferior direito.",
  },
  {
    id: "pulmao-direito",
    animacao: "/respiracao",
    nome: "Pulmão direito",
    latim: "Pulmo dexter",
    regiao: "Tórax",
    modelo: "Lobos superior, médio e inferior.",
    resumo:
      "O pulmão maior, com três lobos separados pelas fissuras oblíqua e horizontal.",
    descricao:
      "Mais curto e largo que o esquerdo por causa da cúpula diafragmática direita, elevada pelo fígado. Tem 10 segmentos broncopulmonares. A fissura horizontal segue a 4ª costela na frente.",
    pontos: [
      "Lobos superior, médio e inferior",
      "Fissuras oblíqua e horizontal",
      "Hilo: brônquio posterior e superior, artéria anterior, veias anteriores e inferiores",
      "Sulcos da ázigo e da veia cava superior",
    ],
    relacoes:
      "Mediastino medialmente (coração, veia cava superior, ázigo, esôfago); diafragma e fígado abaixo.",
    vasos: "Artéria e veias pulmonares (troca gasosa); artérias bronquiais (nutrição).",
    nervos: "Plexo pulmonar (vago e simpático). A pleura visceral é insensível à dor.",
    clinica:
      "Câncer do ápice (tumor de Pancoast) pode causar síndrome de Horner e dor no braço. Pneumonia do lobo médio apaga a borda direita do coração na radiografia.",
  },
  {
    id: "pulmao-esquerdo",
    animacao: "/respiracao",
    nome: "Pulmão esquerdo",
    latim: "Pulmo sinister",
    regiao: "Tórax",
    modelo: "Lobos superior e inferior.",
    resumo: "Pulmão menor, com dois lobos e a incisura cardíaca.",
    descricao:
      "Dividido pela fissura oblíqua em lobos superior e inferior. O lobo superior tem a incisura cardíaca e a língula, equivalente do lobo médio direito. Tem 8 a 10 segmentos.",
    pontos: [
      "Lobos superior e inferior",
      "Fissura oblíqua",
      "Incisura cardíaca e língula",
      "Sulcos da aorta e da subclávia",
    ],
    relacoes: "Coração, arco da aorta e aorta descendente medialmente.",
    vasos: "Artéria e veias pulmonares; artérias bronquiais.",
    nervos: "Plexo pulmonar.",
    clinica:
      "Pneumonia da língula apaga a borda esquerda do coração na radiografia. A incisura cardíaca é a janela para pericardiocentese.",
  },
];

export const digestorio = [
  {
    id: "dentes",
    nome: "Dentes",
    latim: "Dentes",
    regiao: "Cabeça",
    modelo:
      "Incisivos, caninos, pré-molares e primeiros e segundos molares superiores e inferiores.",
    resumo: "Órgãos da mastigação implantados nos alvéolos da maxila e da mandíbula.",
    descricao:
      "A dentição permanente tem 32 dentes (2 incisivos, 1 canino, 2 pré-molares e 3 molares por hemiarcada). Cada dente tem coroa, colo e raiz, com esmalte, dentina, polpa e cemento.",
    pontos: [
      "Esmalte, dentina e polpa",
      "Periodonto e ligamento periodontal",
      "Fórmula dentária 2-1-2-3",
    ],
    relacoes:
      "Raízes dos molares superiores próximas ao seio maxilar; molares inferiores próximos ao canal da mandíbula.",
    vasos: "Artérias alveolares superiores e inferior (da maxilar).",
    nervos:
      "Superiores: nervos alveolares superiores (V2). Inferiores: nervo alveolar inferior (V3).",
    clinica:
      "Infecções dos molares inferiores podem drenar para o espaço submandibular (angina de Ludwig). Dor de dente superior pode simular sinusite.",
  },
  {
    id: "esofago",
    nome: "Esôfago",
    latim: "Oesophagus",
    regiao: "Pescoço / Tórax / Abdome",
    resumo: "Tubo muscular de cerca de 25 cm que leva o alimento da faringe ao estômago.",
    descricao:
      "Começa em C6, desce no mediastino posterior, atravessa o hiato esofágico do diafragma (T10) e termina na cárdia (T11). Músculo esquelético no terço superior, misto no médio e liso no inferior.",
    pontos: [
      "Constrições: cricofaríngea, aórtica, brônquica e diafragmática",
      "Esfíncter esofágico inferior (fisiológico)",
      "Junção esofagogástrica (linha Z)",
    ],
    relacoes:
      "Traqueia anteriormente (pescoço), átrio esquerdo anteriormente (tórax), aorta à esquerda e depois posterior.",
    vasos:
      "Artérias tireóideas inferiores, ramos esofágicos da aorta e gástrica esquerda. Drenagem venosa sistêmica e portal no terço inferior.",
    nervos: "Plexo esofágico (vagos e tronco simpático).",
    clinica:
      "Varizes esofágicas na hipertensão portal. Doença do refluxo e esôfago de Barrett. Aumento do átrio esquerdo comprime o esôfago (disfagia).",
  },
  {
    id: "estomago",
    nome: "Estômago",
    latim: "Gaster",
    regiao: "Abdome",
    resumo: "Porção dilatada do tubo digestório entre o esôfago e o duodeno.",
    descricao:
      "Situado no quadrante superior esquerdo. Partes: cárdia, fundo, corpo e parte pilórica (antro e canal pilórico). Tem curvaturas menor (omento menor) e maior (omento maior e ligamento gastroesplênico).",
    pontos: [
      "Cárdia e incisura cárdica",
      "Fundo e corpo",
      "Antro e piloro (esfíncter pilórico)",
      "Curvaturas menor e maior",
      "Pregas gástricas",
    ],
    relacoes:
      "Leito gástrico posterior: bolsa omental, pâncreas, rim e suprarrenal esquerdos, baço, colo transverso.",
    vasos:
      "Artérias gástricas direita e esquerda (curvatura menor), gastromentais direita e esquerda (curvatura maior), gástricas curtas (fundo).",
    nervos:
      "Vagos (secreção e motilidade) e simpático do plexo celíaco (dor referida no epigástrio).",
    clinica:
      "Úlcera gástrica na curvatura menor pode erodir a artéria gástrica esquerda. Câncer gástrico pode dar linfonodo supraclavicular esquerdo (Virchow).",
  },
  {
    id: "duodeno",
    nome: "Duodeno",
    latim: "Duodenum",
    regiao: "Abdome",
    resumo:
      "Primeira e mais curta parte do intestino delgado, em forma de C ao redor da cabeça do pâncreas.",
    descricao:
      "Tem cerca de 25 cm e quatro partes: superior (bulbo, intraperitoneal), descendente (papila maior), horizontal e ascendente (termina na flexura duodenojejunal, presa pelo músculo suspensor de Treitz). É quase todo retroperitoneal.",
    pontos: [
      "Bulbo duodenal",
      "Papila maior (ampola hepatopancreática)",
      "Papila menor (ducto pancreático acessório)",
      "Flexura duodenojejunal e ângulo de Treitz",
    ],
    relacoes: "A terceira parte passa entre a aorta e a artéria mesentérica superior.",
    vasos:
      "Artérias pancreaticoduodenais superiores (gastroduodenal) e inferiores (mesentérica superior).",
    nervos: "Vagos e plexos celíaco e mesentérico superior.",
    clinica:
      "Úlcera péptica duodenal é mais comum no bulbo. O ângulo de Treitz separa hemorragia digestiva alta e baixa.",
  },
  {
    id: "jejuno-e-ileo",
    nome: "Jejuno e íleo",
    latim: "Jejunum et ileum",
    regiao: "Abdome",
    modelo: "Jejuno e íleo.",
    resumo: "Partes móveis do intestino delgado, suspensas pelo mesentério.",
    descricao:
      "Somam cerca de 6 m. O jejuno (2/5 proximais) tem parede mais espessa, pregas circulares altas e poucas arcadas com vasos retos longos; o íleo (3/5 distais) tem mais gordura mesentérica, arcadas numerosas e placas de Peyer.",
    pontos: [
      "Pregas circulares e vilosidades",
      "Arcadas arteriais e vasos retos",
      "Placas de Peyer (íleo)",
      "Papila ileal (junção ileocecal)",
    ],
    relacoes:
      "Ocupam a parte central e inferior da cavidade abdominal, emoldurados pelo colo.",
    vasos: "Artérias jejunais e ileais (mesentérica superior).",
    nervos: "Plexo mesentérico superior (dor visceral periumbilical).",
    clinica:
      "O íleo terminal absorve vitamina B12 e sais biliares (doença de Crohn, ressecções). Divertículo de Meckel: no íleo, ~60 cm da junção ileocecal.",
  },
  {
    id: "colo",
    nome: "Colo",
    latim: "Colon",
    regiao: "Abdome",
    modelo: "Colo ascendente, transverso, descendente e sigmoide, com as tênias.",
    resumo: "Parte do intestino grosso que absorve água e forma as fezes.",
    descricao:
      "Divide-se em ceco, colos ascendente (retroperitoneal), transverso (com mesocolo), descendente (retroperitoneal) e sigmoide (com mesocolo). Caracteriza-se pelas tênias do colo, haustros e apêndices omentais.",
    pontos: [
      "Tênias livre, mesocólica e omental",
      "Haustros",
      "Apêndices omentais",
      "Flexuras direita (hepática) e esquerda (esplênica)",
    ],
    relacoes:
      "Emoldura o intestino delgado; o transverso está ligado ao estômago pelo omento maior.",
    vasos:
      "Mesentérica superior (até 2/3 do transverso) e mesentérica inferior (restante); arcada marginal (de Drummond).",
    nervos:
      "Plexos mesentéricos superior e inferior; parassimpático pelos vagos e nervos esplâncnicos pélvicos.",
    clinica:
      "Doença diverticular e volvo são mais comuns no sigmoide. O câncer colorretal à direita costuma sangrar; à esquerda, obstruir.",
  },
  {
    id: "apendice-vermiforme",
    nome: "Apêndice vermiforme",
    latim: "Appendix vermiformis",
    regiao: "Abdome",
    resumo: "Divertículo intestinal estreito que parte do ceco.",
    descricao:
      "Tem 6 a 10 cm e posição variável (mais comum retrocecal). Sua base fica onde convergem as tênias do ceco. Rico em tecido linfoide. Tem mesoapêndice próprio.",
    pontos: [
      "Base na convergência das tênias",
      "Mesoapêndice",
      "Ponto de McBurney (projeção na pele)",
    ],
    relacoes: "Fossa ilíaca direita; pode ser pélvico, retrocecal ou pré/pós-ileal.",
    vasos: "Artéria apendicular (da ileocólica), terminal.",
    nervos: "Plexo mesentérico superior (T10): dor inicial periumbilical.",
    clinica:
      "Apendicite: dor periumbilical migra para a fossa ilíaca direita quando o peritônio parietal é irritado. Sinais de Blumberg, Rovsing, psoas e obturador.",
  },
  {
    id: "reto",
    nome: "Reto",
    latim: "Rectum",
    regiao: "Pelve",
    resumo: "Parte terminal do intestino grosso, entre o sigmoide e o canal anal.",
    descricao:
      "Começa em S3 e acompanha a curvatura do sacro. Não tem tênias, haustros nem apêndices omentais. Sua parte inferior dilatada é a ampola do reto; tem pregas transversais (de Houston).",
    pontos: [
      "Ampola do reto",
      "Pregas transversais",
      "Flexura anorretal (alça do puborretal)",
    ],
    relacoes:
      "Homem: bexiga, glândulas seminais e próstata anteriormente. Mulher: útero e vagina (escavação retouterina).",
    vasos:
      "Artérias retais superior (mesentérica inferior), média (ilíaca interna) e inferior (pudenda interna).",
    nervos: "Plexo hipogástrico inferior.",
    clinica:
      "Toque retal palpa a próstata. Câncer retal: excisão total do mesorreto. Anastomose portossistêmica nas veias retais.",
  },
  {
    id: "figado",
    nome: "Fígado",
    latim: "Hepar",
    regiao: "Abdome",
    resumo:
      "A maior glândula do corpo, com funções metabólicas, de síntese, armazenamento e produção de bile.",
    descricao:
      "Ocupa o hipocôndrio direito e o epigástrio. Anatomicamente tem lobos direito, esquerdo, caudado e quadrado; funcionalmente divide-se em 8 segmentos (Couinaud) com suprimento portal, arterial e biliar próprios.",
    pontos: [
      "Ligamento falciforme e ligamento redondo",
      "Área nua (sem peritônio)",
      "Porta do fígado: veia porta, artéria hepática própria e ducto hepático comum",
      "Lobos caudado e quadrado",
      "Segmentos de Couinaud",
    ],
    relacoes:
      "Diafragma acima; estômago, duodeno, flexura direita do colo, rim direito e vesícula biliar em sua face visceral.",
    vasos:
      "Dupla irrigação: veia porta (~75%) e artéria hepática própria (~25%). Drenagem pelas veias hepáticas para a cava inferior.",
    nervos:
      "Plexo hepático (vago e simpático); a cápsula de Glisson é inervada por nervos intercostais (dor bem localizada).",
    clinica:
      "Cirrose e hipertensão portal. Ressecções segmentares seguem a anatomia de Couinaud. Manobra de Pringle (clampar o ligamento hepatoduodenal) em sangramentos.",
  },
  {
    id: "vesicula-biliar",
    nome: "Vesícula biliar",
    latim: "Vesica biliaris",
    regiao: "Abdome",
    resumo: "Reservatório em forma de pera que armazena e concentra a bile.",
    descricao:
      "Situa-se na fossa da vesícula, na face visceral do fígado. Tem fundo, corpo e colo, que continua com o ducto cístico (com pregas espirais).",
    pontos: [
      "Fundo (9ª cartilagem costal na linha hemiclavicular)",
      "Corpo e colo (bolsa de Hartmann)",
      "Ducto cístico",
      "Trígono cisto-hepático (de Calot)",
    ],
    relacoes: "Duodeno e colo transverso inferiormente.",
    vasos: "Artéria cística (geralmente da hepática direita), no trígono de Calot.",
    nervos:
      "Plexo celíaco; dor referida no ombro direito por irritação do diafragma (nervo frênico).",
    clinica:
      "Colelitíase e colecistite (sinal de Murphy). Na colecistectomia identifica-se a 'visão crítica de segurança' no trígono de Calot.",
  },
  {
    id: "pancreas",
    nome: "Pâncreas",
    latim: "Pancreas",
    regiao: "Abdome",
    modelo: "Pâncreas e ducto pancreático.",
    resumo:
      "Glândula mista retroperitoneal: exócrina (enzimas digestivas) e endócrina (insulina, glucagon).",
    descricao:
      "Estende-se do duodeno ao hilo do baço, atravessando a parede posterior do abdome em L1–L2. Partes: cabeça (com o processo uncinado), colo, corpo e cauda. O ducto pancreático principal (de Wirsung) une-se ao colédoco na ampola hepatopancreática.",
    pontos: [
      "Cabeça e processo uncinado",
      "Colo, corpo e cauda",
      "Ducto pancreático principal e acessório",
      "Ilhotas pancreáticas (mais na cauda)",
    ],
    relacoes:
      "Atrás do estômago (bolsa omental); vasos mesentéricos superiores passam atrás do colo e na frente do processo uncinado.",
    vasos:
      "Artérias pancreaticoduodenais (cabeça) e ramos pancreáticos da esplênica (corpo e cauda).",
    nervos: "Vagos e nervos esplâncnicos (dor no epigástrio irradiada para o dorso).",
    clinica:
      "Pancreatite aguda (litíase biliar, álcool). Câncer de cabeça de pâncreas obstrui o colédoco: icterícia e vesícula palpável (sinal de Courvoisier). Cirurgia de Whipple.",
  },
];

export const endocrino = [
  {
    id: "hipofise",
    nome: "Hipófise",
    latim: "Hypophysis (glandula pituitaria)",
    regiao: "Cabeça",
    resumo: "Glândula 'mestra' situada na sela turca, controlada pelo hipotálamo.",
    descricao:
      "Formada pela adeno-hipófise (lobo anterior, origem na bolsa de Rathke) e pela neuro-hipófise (lobo posterior, prolongamento do hipotálamo). Ligada ao hipotálamo pelo infundíbulo.",
    pontos: [
      "Adeno-hipófise: GH, prolactina, TSH, ACTH, FSH e LH",
      "Neuro-hipófise: armazena ADH e ocitocina",
      "Infundíbulo e sistema porta-hipofisário",
      "Diafragma da sela",
    ],
    relacoes:
      "Quiasma óptico acima; seios cavernosos lateralmente (com a carótida interna e os NC III, IV, V1, V2 e VI); seio esfenoidal abaixo.",
    vasos: "Artérias hipofisárias superior e inferior (carótida interna).",
    nervos: "Trato hipotálamo-hipofisial (neuro-hipófise).",
    clinica:
      "Adenomas hipofisários: síndromes hormonais (acromegalia, Cushing, prolactinoma) ou compressão do quiasma (hemianopsia bitemporal). Síndrome de Sheehan após hemorragia pós-parto.",
  },
  {
    id: "glandula-pineal",
    nome: "Glândula pineal",
    latim: "Glandula pinealis",
    regiao: "Encéfalo",
    resumo: "Pequena glândula do epitálamo que secreta melatonina.",
    descricao:
      "Estrutura em forma de pinha presa ao teto do terceiro ventrículo, acima dos colículos superiores. Regula o ritmo circadiano em resposta à luz (via núcleo supraquiasmático e simpático).",
    pontos: ["Pinealócitos", "Calcificações (areia cerebral)"],
    relacoes: "Acima dos colículos superiores; abaixo do esplênio do corpo caloso.",
    vasos: "Ramos das artérias corióideas posteriores.",
    nervos: "Fibras simpáticas do gânglio cervical superior.",
    clinica:
      "Calcificada em adultos, serve de marco na radiografia. Tumores da pineal comprimem o aqueduto (hidrocefalia) e o teto (síndrome de Parinaud).",
  },
  {
    id: "glandula-suprarrenal",
    nome: "Glândula suprarrenal",
    latim: "Glandula suprarenalis",
    regiao: "Abdome",
    resumo:
      "Glândulas sobre os polos superiores dos rins, com córtex e medula de origens distintas.",
    descricao:
      "A direita é piramidal e a esquerda semilunar. O córtex (mesodérmico) produz mineralocorticoides (zona glomerulosa), glicocorticoides (fasciculada) e androgênios (reticular). A medula (crista neural) secreta adrenalina e noradrenalina.",
    pontos: ["Zonas glomerulosa, fasciculada e reticular", "Medula (células cromafins)"],
    relacoes:
      "Direita: atrás da veia cava inferior. Esquerda: atrás do estômago e do pâncreas, perto da aorta.",
    vasos:
      "Três artérias (suprarrenais superior, média e inferior); uma veia (a direita drena na cava, a esquerda na renal esquerda).",
    nervos:
      "Fibras simpáticas pré-ganglionares diretamente na medula (nervos esplâncnicos).",
    clinica:
      "Feocromocitoma (crises hipertensivas), síndrome de Cushing, hiperaldosteronismo (Conn) e insuficiência adrenal (Addison).",
  },
  {
    id: "timo",
    nome: "Timo",
    latim: "Thymus",
    regiao: "Tórax",
    resumo: "Órgão linfoide primário onde amadurecem os linfócitos T.",
    descricao:
      "Situado no mediastino superior e anterior, com dois lobos. É grande na infância e involui após a puberdade, sendo substituído por gordura.",
    pontos: ["Lobos direito e esquerdo", "Córtex e medula (corpúsculos de Hassall)"],
    relacoes: "Atrás do manúbrio; na frente dos grandes vasos e do pericárdio.",
    vasos: "Artérias torácicas internas; veias tímicas para a braquiocefálica esquerda.",
    nervos: "Vagos e simpático.",
    clinica:
      "Timoma associado à miastenia grave (timectomia melhora muitos pacientes). Aplasia tímica na síndrome de DiGeorge.",
  },
  {
    id: "baco",
    nome: "Baço",
    latim: "Splen (lien)",
    regiao: "Abdome",
    resumo: "O maior órgão linfoide do corpo; filtra o sangue e remove hemácias velhas.",
    descricao:
      "Situado no hipocôndrio esquerdo, entre a 9ª e a 11ª costela, intraperitoneal. Formado por polpa vermelha (filtração) e polpa branca (tecido linfoide). Normalmente não é palpável.",
    pontos: [
      "Hilo esplênico",
      "Faces diafragmática e visceral",
      "Margem superior com incisuras",
      "Ligamentos gastroesplênico e esplenorrenal",
    ],
    relacoes:
      "Diafragma separa-o das costelas 9–11; estômago, rim esquerdo, flexura esquerda do colo e cauda do pâncreas.",
    vasos: "Artéria esplênica (do tronco celíaco); veia esplênica (sistema porta).",
    nervos: "Plexo celíaco.",
    clinica:
      "É o órgão mais lesado no trauma abdominal fechado (fraturas de costelas inferiores esquerdas). Asplenia predispõe a infecções por germes encapsulados (vacinar).",
  },
];

export const tegumentar = [
  {
    id: "pele",
    sexo: "masculino",
    nome: "Pele",
    latim: "Cutis",
    regiao: "Corpo todo",
    resumo:
      "O maior órgão do corpo, que protege, regula a temperatura e percebe estímulos.",
    descricao:
      "Formada pela epiderme (epitélio estratificado queratinizado) e pela derme (tecido conjuntivo), apoiadas na tela subcutânea (hipoderme). Contém anexos: pelos, glândulas sebáceas e sudoríparas e unhas.",
    pontos: [
      "Epiderme: camadas basal, espinhosa, granulosa, lúcida e córnea",
      "Derme papilar e reticular",
      "Linhas de clivagem (de Langer)",
      "Dermátomos",
    ],
    relacoes: "Recobre todo o corpo; continua-se com as mucosas nos orifícios naturais.",
    vasos: "Plexos arteriais subdérmico e subpapilar; a epiderme é avascular.",
    nervos:
      "Nervos cutâneos organizados em dermátomos; receptores (Meissner, Pacini, Merkel, Ruffini, terminações livres).",
    clinica:
      "Incisões paralelas às linhas de Langer cicatrizam melhor. Regra dos nove para estimar a área queimada. Mapas de dermátomos localizam lesões radiculares.",
  },
  {
    id: "pele-feminina",
    sexo: "feminino",
    nome: "Pele (corpo feminino)",
    latim: "Cutis",
    regiao: "Corpo todo",
    modelo:
      "Superfície refeita a partir da pele do BodyParts3D (corpo masculino), com mamas, contorno feminino do tronco e vulva; proporções médias.",
    resumo:
      "A pele do corpo feminino do atlas: mesma estrutura, com mamas, cintura mais estreita, quadris mais largos e vulva.",
    descricao:
      "A estrutura da pele é a mesma nos dois sexos (epiderme, derme e tela subcutânea com seus anexos). O que muda é o contorno: sob a ação do estrogênio, a gordura subcutânea se acumula nas mamas, nos quadris, nas nádegas e nas coxas (distribuição ginoide), a cintura fica relativamente mais estreita e a pelve, mais larga. Na região do períneo aparecem o monte do púbis e os lábios maiores.",
    pontos: [
      "Distribuição ginoide da gordura (quadris, nádegas, coxas, mamas)",
      "Relação cintura-quadril menor que no homem",
      "Mamas sobre a fáscia peitoral, da 2.ª à 6.ª costela",
      "Monte do púbis e lábios maiores no períneo",
    ],
    relacoes:
      "Recobre todo o corpo; continua-se com as mucosas nos orifícios naturais (no vestíbulo da vagina, com a mucosa dos lábios menores).",
    vasos: "Plexos arteriais subdérmico e subpapilar; a epiderme é avascular.",
    nervos:
      "Dermátomos iguais aos do homem: a papila mamária marca T4; a pele da vulva é inervada pelos nervos ilioinguinal, genitofemoral e pudendo.",
    clinica:
      "Estrias na gravidez (distensão da derme). Na mulher, o autoexame e o exame clínico das mamas observam a pele (retração, casca de laranja, alterações da papila).",
  },
];
