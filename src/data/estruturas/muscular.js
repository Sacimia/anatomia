// Sistema muscular — fichas.
// Além dos campos comuns, músculos têm: origem, insercao, acao, nervos (inervação) e vasos.

export default [
  /* ===================== cabeça e pescoço ===================== */
  {
    id: "occipitofrontal",
    nome: "Músculo occipitofrontal",
    latim: "Musculus occipitofrontalis",
    regiao: "Cabeça",
    modelo: "Ventres frontal e occipital e gálea aponeurótica.",
    resumo:
      "Músculo da expressão facial que move o couro cabeludo e eleva as sobrancelhas.",
    descricao:
      "Formado pelos ventres frontal e occipital, unidos pela gálea aponeurótica (aponeurose epicrânica).",
    origem:
      "Ventre frontal: pele da fronte. Ventre occipital: linha nucal suprema do occipital e processo mastoide.",
    insercao: "Gálea aponeurótica.",
    acao: "Eleva as sobrancelhas e enruga a fronte (ventre frontal); traciona o couro cabeludo para trás (ventre occipital).",
    nervos: "Nervo facial (NC VII): ramos temporais e auricular posterior.",
    vasos: "Artérias supraorbital, supratroclear, temporal superficial e occipital.",
    clinica:
      "Paralisia facial periférica (de Bell) abole as rugas da fronte do lado afetado; na paralisia central a fronte é poupada.",
  },
  {
    id: "orbicular-do-olho",
    nome: "Músculo orbicular do olho",
    latim: "Musculus orbicularis oculi",
    regiao: "Cabeça",
    modelo: "Partes orbital e palpebral.",
    resumo: "Esfíncter que fecha as pálpebras.",
    descricao:
      "Tem parte orbital (fechamento forçado), palpebral (piscar suave) e lacrimal (drenagem da lágrima).",
    origem:
      "Parte nasal do frontal, processo frontal da maxila, osso lacrimal e ligamento palpebral medial.",
    insercao: "Pele ao redor da órbita e rafe palpebral lateral.",
    acao: "Fecha as pálpebras; a parte lacrimal dilata o saco lacrimal.",
    nervos: "Nervo facial (ramos temporal e zigomático).",
    vasos: "Ramos das artérias facial, temporal superficial e oftálmica.",
    clinica:
      "Na paralisia facial o paciente não fecha o olho (lagoftalmo), com risco de úlcera de córnea e epífora.",
  },
  {
    id: "orbicular-da-boca",
    nome: "Músculo orbicular da boca",
    latim: "Musculus orbicularis oris",
    regiao: "Cabeça",
    resumo: "Esfíncter dos lábios.",
    descricao:
      "Fibras circulares nos lábios, nas quais se entrelaçam vários outros músculos da expressão no modíolo.",
    origem:
      "Maxila e mandíbula próximas à linha mediana; fibras de outros músculos faciais.",
    insercao: "Pele e mucosa dos lábios.",
    acao: "Fecha e projeta os lábios (assobiar, beijar); participa da fala e da sucção.",
    nervos: "Nervo facial (ramos bucal e marginal da mandíbula).",
    vasos: "Artérias labiais superior e inferior (da facial).",
    clinica: "Fraqueza causa escape de líquidos pelo canto da boca na paralisia facial.",
  },
  {
    id: "zigomatico-maior",
    nome: "Músculo zigomático maior",
    latim: "Musculus zygomaticus major",
    regiao: "Cabeça",
    resumo: "Músculo do sorriso.",
    descricao: "Faixa muscular oblíqua que vai do osso zigomático ao ângulo da boca.",
    origem: "Face lateral do osso zigomático.",
    insercao: "Modíolo, no ângulo da boca.",
    acao: "Traciona o ângulo da boca para cima e para fora (sorriso).",
    nervos: "Nervo facial (ramos zigomático e bucal).",
    vasos: "Artéria facial.",
    clinica: "Avaliado no exame do nervo facial ('mostre os dentes').",
  },
  {
    id: "bucinador",
    nome: "Músculo bucinador",
    latim: "Musculus buccinator",
    regiao: "Cabeça",
    resumo: "Músculo da bochecha que mantém o alimento entre os dentes.",
    descricao:
      "Músculo fino e quadrilátero, profundo, perfurado pelo ducto parotídeo na altura do segundo molar superior.",
    origem:
      "Processos alveolares da maxila e da mandíbula (região dos molares) e rafe pterigomandibular.",
    insercao: "Ângulo da boca e orbicular da boca.",
    acao: "Comprime a bochecha contra os dentes (mastigação, sopro).",
    nervos:
      "Nervo facial (ramo bucal). Atenção: o nervo bucal do V3 é sensitivo para a mucosa.",
    vasos: "Artérias facial e bucal.",
    clinica: "Na paralisia facial o alimento acumula no vestíbulo da boca.",
  },
  {
    id: "masseter",
    nome: "Músculo masseter",
    latim: "Musculus masseter",
    regiao: "Cabeça",
    modelo: "Partes superficial e profunda.",
    resumo: "O mais potente músculo da mastigação, palpável ao cerrar os dentes.",
    descricao:
      "Músculo quadrilátero com partes superficial e profunda, sobre o ramo da mandíbula.",
    origem: "Margem inferior e face medial do arco zigomático.",
    insercao: "Face lateral do ramo e ângulo da mandíbula.",
    acao: "Eleva a mandíbula (fecha a boca); a parte superficial auxilia a protrusão.",
    nervos: "Nervo massetérico (V3, nervo mandibular).",
    vasos: "Artéria massetérica (da maxilar), facial e transversa da face.",
    clinica:
      "Hipertrofia em bruxismo; trismo em infecções do espaço mastigatório e no tétano.",
  },
  {
    id: "temporal-musculo",
    nome: "Músculo temporal",
    latim: "Musculus temporalis",
    regiao: "Cabeça",
    resumo: "Músculo em leque da fossa temporal que eleva e retrai a mandíbula.",
    descricao:
      "Ocupa a fossa temporal, coberto pela fáscia temporal; suas fibras convergem para um tendão que passa sob o arco zigomático.",
    origem: "Fossa temporal e face profunda da fáscia temporal.",
    insercao: "Processo coronoide e margem anterior do ramo da mandíbula.",
    acao: "Eleva a mandíbula; fibras posteriores retraem a mandíbula.",
    nervos: "Nervos temporais profundos (V3).",
    vasos: "Artérias temporais profundas (maxilar) e temporal média.",
    clinica:
      "Usado em retalhos para reconstrução facial; cefaleia tensional pode envolver sua tensão.",
  },
  {
    id: "platisma",
    nome: "Platisma",
    latim: "Platysma",
    regiao: "Pescoço",
    resumo: "Lâmina muscular fina e superficial do pescoço.",
    descricao:
      "Situada na tela subcutânea do pescoço, estende-se do tórax superior até a mandíbula. É um músculo da expressão facial.",
    origem: "Tela subcutânea das regiões infraclavicular e supraclavicular.",
    insercao: "Base da mandíbula, pele da bochecha e lábio inferior.",
    acao: "Tensiona a pele do pescoço e deprime a mandíbula e o lábio inferior (expressão de horror).",
    nervos: "Nervo facial (ramo cervical).",
    vasos: "Artérias submentual e supraescapular.",
    clinica:
      "Deve ser suturado separadamente em incisões cervicais para evitar cicatriz alargada.",
  },
  {
    id: "esternocleidomastoideo",
    nome: "Músculo esternocleidomastóideo",
    latim: "Musculus sternocleidomastoideus",
    regiao: "Pescoço",
    resumo:
      "Grande músculo do pescoço que divide os trígonos cervicais anterior e posterior.",
    descricao:
      "Possui uma cabeça esternal e uma clavicular. É referência topográfica fundamental do pescoço.",
    origem:
      "Cabeça esternal: face anterior do manúbrio. Cabeça clavicular: terço medial da clavícula.",
    insercao: "Processo mastoide do temporal e metade lateral da linha nucal superior.",
    acao: "Unilateral: inclina a cabeça para o mesmo lado e roda a face para o lado oposto. Bilateral: flexiona o pescoço; músculo acessório da inspiração.",
    nervos: "Nervo acessório (NC XI); propriocepção de C2–C3.",
    vasos: "Artérias occipital, tireóidea superior e supraescapular.",
    clinica:
      "Torcicolo congênito por fibrose do músculo. Paralisia do NC XI dificulta rodar a cabeça contra resistência.",
  },
  {
    id: "escalenos",
    nome: "Músculos escalenos",
    latim: "Musculi scaleni",
    regiao: "Pescoço",
    modelo: "Escalenos anterior, médio e posterior.",
    resumo: "Três músculos laterais do pescoço que elevam as primeiras costelas.",
    descricao:
      "O plexo braquial e a artéria subclávia passam entre o escaleno anterior e o médio (fissura dos escalenos); a veia subclávia passa anteriormente ao escaleno anterior.",
    origem: "Tubérculos anteriores e posteriores dos processos transversos de C2–C7.",
    insercao: "Anterior e médio: 1ª costela. Posterior: 2ª costela.",
    acao: "Elevam a 1ª e a 2ª costela (inspiração forçada); inclinam lateralmente o pescoço.",
    nervos:
      "Ramos anteriores dos nervos cervicais (C3–C8). O nervo frênico desce sobre o escaleno anterior.",
    vasos: "Artéria cervical ascendente.",
    clinica:
      "Síndrome do desfiladeiro torácico: compressão do plexo braquial e da subclávia entre os escalenos ou por costela cervical. Bloqueio interescalênico para cirurgia do ombro.",
  },

  /* ===================== tórax e dorso ===================== */
  {
    id: "trapezio",
    nome: "Músculo trapézio",
    latim: "Musculus trapezius",
    regiao: "Dorso",
    modelo: "Partes descendente, transversa e ascendente.",
    resumo: "Grande músculo superficial do dorso que move e estabiliza a escápula.",
    descricao:
      "Músculo triangular; os dois juntos formam um trapézio. Tem partes descendente (superior), transversa (média) e ascendente (inferior).",
    origem:
      "Linha nucal superior, protuberância occipital externa, ligamento nucal e processos espinhosos de C7–T12.",
    insercao: "Terço lateral da clavícula, acrômio e espinha da escápula.",
    acao: "Descendente: eleva a escápula. Transversa: retrai. Ascendente: deprime. Descendente e ascendente juntas rodam a escápula para cima (abdução do braço acima de 90°).",
    nervos: "Nervo acessório (NC XI); propriocepção por C3–C4.",
    vasos: "Artéria cervical transversa (superficial).",
    clinica:
      "Lesão do NC XI (biópsia de linfonodo no trígono posterior) causa queda do ombro e dificuldade de abduzir acima de 90°.",
  },
  {
    id: "latissimo-do-dorso",
    nome: "Músculo latíssimo do dorso",
    latim: "Musculus latissimus dorsi",
    regiao: "Dorso",
    resumo: "O músculo mais largo do dorso; potente adutor e extensor do braço.",
    descricao:
      "Músculo plano e triangular que cobre a parte inferior do dorso e forma a prega axilar posterior junto com o redondo maior.",
    origem:
      "Processos espinhosos de T7–T12, fáscia toracolombar, crista ilíaca e três ou quatro últimas costelas.",
    insercao: "Assoalho do sulco intertubercular do úmero.",
    acao: "Estende, aduz e roda medialmente o úmero; eleva o tronco ao escalar; auxilia na expiração forçada.",
    nervos: "Nervo toracodorsal (C6–C8).",
    vasos: "Artéria toracodorsal (da subescapular).",
    clinica:
      "Muito usado como retalho miocutâneo pediculado em reconstrução mamária. Lesão do nervo toracodorsal em esvaziamento axilar.",
  },
  {
    id: "romboides",
    nome: "Músculos romboides",
    latim: "Musculi rhomboidei",
    regiao: "Dorso",
    modelo: "Romboide maior e menor.",
    resumo: "Músculos profundos ao trapézio que retraem a escápula.",
    descricao:
      "O romboide menor fica acima do maior; ambos unem os processos espinhosos à margem medial da escápula.",
    origem:
      "Menor: ligamento nucal e processos espinhosos de C7–T1. Maior: processos espinhosos de T2–T5.",
    insercao: "Margem medial da escápula (menor ao nível da espinha; maior abaixo dela).",
    acao: "Retraem e elevam a escápula, rodando a cavidade glenoidal para baixo; fixam a escápula na parede torácica.",
    nervos: "Nervo dorsal da escápula (C4–C5).",
    vasos: "Artéria dorsal da escápula.",
    clinica:
      "Paralisia causa afastamento da margem medial da escápula, menos acentuado que na lesão do torácico longo.",
  },
  {
    id: "levantador-da-escapula",
    nome: "Músculo levantador da escápula",
    latim: "Musculus levator scapulae",
    regiao: "Pescoço",
    resumo: "Músculo que eleva a escápula, no assoalho do trígono posterior do pescoço.",
    descricao:
      "Músculo em fita que desce do pescoço ao ângulo superior da escápula, profundo ao esternocleidomastóideo e ao trapézio.",
    origem: "Tubérculos posteriores dos processos transversos de C1–C4.",
    insercao: "Margem medial da escápula, acima da espinha.",
    acao: "Eleva a escápula e roda a cavidade glenoidal para baixo; inclina o pescoço.",
    nervos: "Nervo dorsal da escápula (C5) e ramos de C3–C4.",
    vasos: "Artérias dorsal da escápula e cervical transversa.",
    clinica:
      "Local frequente de pontos-gatilho miofasciais e dor cervical ('torcicolo' postural).",
  },
  {
    id: "peitoral-maior",
    nome: "Músculo peitoral maior",
    latim: "Musculus pectoralis major",
    regiao: "Tórax",
    modelo: "Partes clavicular, esternocostal e abdominal.",
    resumo: "Grande músculo em leque da parede anterior do tórax.",
    descricao:
      "Forma a prega axilar anterior. A parte clavicular é separada da esternocostal pelo sulco deltopeitoral e pela veia cefálica, lateralmente.",
    origem:
      "Parte clavicular: metade medial da clavícula. Esternocostal: esterno e seis primeiras cartilagens costais. Abdominal: bainha do reto do abdome.",
    insercao: "Lábio lateral do sulco intertubercular do úmero.",
    acao: "Aduz e roda medialmente o úmero; parte clavicular flexiona o braço, parte esternocostal o estende a partir da flexão.",
    nervos: "Nervos peitorais lateral (C5–C7) e medial (C8–T1).",
    vasos: "Ramo peitoral da artéria toracoacromial; perfurantes da torácica interna.",
    clinica:
      "Síndrome de Poland: ausência congênita da parte esternocostal. Ruptura do tendão em levantamento de peso. O câncer de mama pode fixar-se à fáscia peitoral.",
  },
  {
    id: "peitoral-menor",
    nome: "Músculo peitoral menor",
    latim: "Musculus pectoralis minor",
    regiao: "Tórax",
    resumo:
      "Músculo triangular profundo ao peitoral maior; referência da artéria axilar.",
    descricao:
      "Divide a artéria axilar em três partes (medial, posterior e lateral ao músculo).",
    origem: "Faces externas da 3ª à 5ª costela.",
    insercao: "Processo coracoide da escápula.",
    acao: "Estabiliza a escápula tracionando-a anteroinferiormente; eleva as costelas na inspiração forçada.",
    nervos: "Nervo peitoral medial (C8–T1).",
    vasos: "Ramo peitoral da artéria toracoacromial.",
    clinica:
      "Referência para os níveis I, II e III dos linfonodos axilares no estadiamento do câncer de mama.",
  },
  {
    id: "serratil-anterior",
    nome: "Músculo serrátil anterior",
    latim: "Musculus serratus anterior",
    regiao: "Tórax",
    resumo: "Músculo da parede lateral do tórax que mantém a escápula junto ao tórax.",
    descricao:
      "Lâmina muscular com digitações em forma de serra que se originam das costelas e passam entre a escápula e a parede torácica.",
    origem: "Faces externas da 1ª à 8ª ou 9ª costela.",
    insercao: "Face costal da margem medial da escápula.",
    acao: "Protrai a escápula (soco) e a roda para cima; mantém a escápula contra o tórax.",
    nervos: "Nervo torácico longo (C5–C7).",
    vasos: "Artérias torácica lateral e toracodorsal.",
    clinica:
      "Lesão do nervo torácico longo (mastectomia, esvaziamento axilar, trauma) causa escápula alada, evidente ao empurrar uma parede.",
  },
  {
    id: "intercostais",
    nome: "Músculos intercostais",
    latim: "Musculi intercostales",
    regiao: "Tórax",
    modelo: "Intercostais externos, internos e íntimos.",
    resumo: "Três camadas musculares que ocupam os espaços entre as costelas.",
    descricao:
      "Externos: fibras para baixo e para frente. Internos: perpendiculares aos externos. Íntimos: profundos, separados dos internos pelo feixe vasculonervoso intercostal.",
    origem: "Margem inferior da costela acima.",
    insercao: "Margem superior da costela abaixo.",
    acao: "Externos elevam as costelas (inspiração); internos e íntimos as abaixam (expiração forçada); todos enrijecem os espaços intercostais.",
    nervos: "Nervos intercostais (T1–T11).",
    vasos: "Artérias intercostais posteriores e anteriores.",
    clinica:
      "Herpes-zóster segue o dermátomo de um nervo intercostal. Bloqueio intercostal para analgesia de fraturas de costela.",
  },
  {
    id: "diafragma",
    nome: "Diafragma",
    latim: "Diaphragma",
    regiao: "Tórax / Abdome",
    resumo: "Principal músculo da respiração, que separa o tórax do abdome.",
    descricao:
      "Septo musculotendíneo em cúpula, com partes esternal, costal e lombar (pilares direito e esquerdo), que convergem para o centro tendíneo. A cúpula direita é mais alta por causa do fígado.",
    origem:
      "Processo xifoide, faces internas das seis últimas cartilagens costais, ligamentos arqueados e corpos de L1–L3 (pilares).",
    insercao: "Centro tendíneo.",
    acao: "Ao contrair, desce o centro tendíneo e aumenta o diâmetro vertical do tórax (inspiração); aumenta a pressão intra-abdominal.",
    nervos:
      "Motor: nervo frênico (C3–C5). Sensitivo periférico: nervos intercostais inferiores.",
    vasos: "Artérias frênicas superior e inferior, musculofrênica e pericardicofrênica.",
    clinica:
      "Aberturas: forame da veia cava (T8), hiato esofágico (T10) e hiato aórtico (T12). Hérnia hiatal; dor diafragmática irradiada ao ombro (C4). Lesão do frênico eleva a hemicúpula.",
  },
  {
    id: "eretor-da-espinha",
    nome: "Músculo eretor da espinha",
    latim: "Musculus erector spinae",
    regiao: "Dorso",
    modelo:
      "Iliocostal, longuíssimo e espinal (porções lombar, torácica, cervical e da cabeça).",
    resumo: "Conjunto de músculos profundos do dorso que estendem a coluna.",
    descricao:
      "Forma colunas paravertebrais: iliocostal (lateral), longuíssimo (intermédio) e espinal (medial). Envolvido pela fáscia toracolombar.",
    origem:
      "Tendão comum na crista ilíaca, face posterior do sacro, processos espinhosos lombares e ligamento sacroilíaco.",
    insercao:
      "Costelas (iliocostal), processos transversos e processo mastoide (longuíssimo), processos espinhosos (espinal).",
    acao: "Bilateral: estende a coluna e a cabeça; controla a flexão. Unilateral: inclina lateralmente a coluna.",
    nervos: "Ramos posteriores dos nervos espinais.",
    vasos: "Ramos dorsais das artérias intercostais posteriores e lombares.",
    clinica: "Contratura e espasmo na lombalgia mecânica. Mantém a postura ereta.",
  },
  {
    id: "supraespinal",
    nome: "Músculo supraespinal",
    latim: "Musculus supraspinatus",
    regiao: "Membro superior",
    resumo: "Músculo do manguito rotador que inicia a abdução do braço.",
    descricao:
      "Ocupa a fossa supraespinal; o tendão passa sob o acrômio e o ligamento coracoacromial, sobre a cabeça do úmero.",
    origem: "Fossa supraespinal da escápula.",
    insercao: "Face superior do tubérculo maior do úmero.",
    acao: "Inicia a abdução (0–15°) e estabiliza a cabeça do úmero na cavidade glenoidal.",
    nervos: "Nervo supraescapular (C5–C6).",
    vasos: "Artéria supraescapular.",
    clinica:
      "É o tendão do manguito mais lesado: síndrome do impacto, tendinopatia e ruptura (teste de Jobe, arco doloroso entre 60° e 120°).",
  },
  {
    id: "infraespinal",
    nome: "Músculo infraespinal",
    latim: "Musculus infraspinatus",
    regiao: "Membro superior",
    resumo: "Músculo do manguito rotador e principal rotador lateral do braço.",
    descricao: "Músculo triangular que ocupa a fossa infraespinal.",
    origem: "Fossa infraespinal da escápula.",
    insercao: "Face média do tubérculo maior do úmero.",
    acao: "Roda lateralmente o úmero; estabiliza a articulação do ombro.",
    nervos: "Nervo supraescapular (C5–C6).",
    vasos: "Artérias supraescapular e circunflexa da escápula.",
    clinica:
      "Compressão do nervo supraescapular na incisura espinoglenoidal (cisto paralabral) atrofia isoladamente o infraespinal.",
  },
  {
    id: "redondo-menor",
    nome: "Músculo redondo menor",
    latim: "Musculus teres minor",
    regiao: "Membro superior",
    resumo: "Pequeno músculo do manguito rotador, rotador lateral do braço.",
    descricao:
      "Situa-se abaixo do infraespinal e acima do redondo maior; delimita o espaço quadrangular.",
    origem: "Dois terços superiores da margem lateral da escápula.",
    insercao: "Face inferior do tubérculo maior do úmero.",
    acao: "Roda lateralmente o úmero; estabiliza o ombro.",
    nervos: "Nervo axilar (C5–C6).",
    vasos: "Artéria circunflexa da escápula.",
    clinica:
      "Espaço quadrangular (redondo menor, redondo maior, cabeça longa do tríceps e úmero): passagem do nervo axilar e da artéria circunflexa posterior do úmero.",
  },
  {
    id: "redondo-maior",
    nome: "Músculo redondo maior",
    latim: "Musculus teres major",
    regiao: "Membro superior",
    resumo:
      "Músculo que aduz e roda medialmente o braço; não faz parte do manguito rotador.",
    descricao:
      "Forma, com o latíssimo do dorso, a prega axilar posterior. Sua margem inferior marca o fim da artéria axilar.",
    origem: "Face posterior do ângulo inferior da escápula.",
    insercao: "Lábio medial do sulco intertubercular do úmero.",
    acao: "Aduz e roda medialmente o úmero; estende o braço.",
    nervos: "Nervo subescapular inferior (C5–C6).",
    vasos: "Artéria toracodorsal e circunflexa da escápula.",
    clinica:
      "A artéria axilar passa a chamar-se braquial na margem inferior do redondo maior.",
  },
  {
    id: "subescapular",
    nome: "Músculo subescapular",
    latim: "Musculus subscapularis",
    regiao: "Membro superior",
    resumo: "O maior músculo do manguito rotador, na face anterior da escápula.",
    descricao:
      "Ocupa a fossa subescapular e forma a maior parte da parede posterior da axila.",
    origem: "Fossa subescapular.",
    insercao: "Tubérculo menor do úmero.",
    acao: "Roda medialmente e aduz o úmero; estabiliza a cabeça do úmero anteriormente.",
    nervos: "Nervos subescapulares superior e inferior (C5–C7).",
    vasos: "Artéria subescapular.",
    clinica:
      "Ruptura associada a luxação anterior do ombro; teste do 'lift-off' de Gerber.",
  },
  {
    id: "deltoide",
    nome: "Músculo deltoide",
    latim: "Musculus deltoideus",
    regiao: "Membro superior",
    modelo: "Partes clavicular, acromial e espinal.",
    resumo: "Músculo espesso e triangular que forma o contorno arredondado do ombro.",
    descricao:
      "Formado por três partes: clavicular (anterior), acromial (média, multipenada) e espinal (posterior).",
    origem: "Terço lateral da clavícula, acrômio e espinha da escápula.",
    insercao: "Tuberosidade para o músculo deltoide do úmero.",
    acao: "Parte acromial: abduz o braço de 15° a 90°. Clavicular: flexiona e roda medialmente. Espinal: estende e roda lateralmente.",
    nervos: "Nervo axilar (C5–C6).",
    vasos:
      "Artérias circunflexas posterior e anterior do úmero e ramo deltóideo da toracoacromial.",
    clinica:
      "Local de injeções intramusculares (terço superior, para poupar o nervo axilar). Lesão do nervo axilar (luxação do ombro, fratura do colo cirúrgico) causa atrofia e perda da abdução.",
  },

  /* ===================== braço ===================== */
  {
    id: "biceps-braquial",
    nome: "Músculo bíceps braquial",
    latim: "Musculus biceps brachii",
    regiao: "Membro superior",
    modelo: "Cabeças longa e curta.",
    resumo: "Músculo anterior do braço, principal supinador do antebraço.",
    descricao:
      "Duas cabeças que se unem num ventre comum. O tendão da cabeça longa é intra-articular no ombro; distalmente, o tendão e a aponeurose bicipital cruzam o cotovelo.",
    origem:
      "Cabeça longa: tubérculo supraglenoidal. Cabeça curta: ápice do processo coracoide.",
    insercao: "Tuberosidade do rádio e, pela aponeurose bicipital, fáscia do antebraço.",
    acao: "Supina o antebraço (mais potente com o cotovelo fletido); flexiona o cotovelo; flexiona fracamente o ombro.",
    nervos: "Nervo musculocutâneo (C5–C6).",
    vasos: "Ramos musculares da artéria braquial.",
    clinica:
      "Reflexo bicipital testa C5–C6. Ruptura da cabeça longa produz o 'sinal de Popeye'. A aponeurose bicipital protege a artéria braquial e o nervo mediano na fossa cubital.",
  },
  {
    id: "coracobraquial",
    nome: "Músculo coracobraquial",
    latim: "Musculus coracobrachialis",
    regiao: "Membro superior",
    resumo: "Pequeno músculo anteromedial do braço, perfurado pelo nervo musculocutâneo.",
    descricao:
      "Situa-se medialmente à cabeça curta do bíceps, com a qual compartilha a origem.",
    origem: "Ápice do processo coracoide.",
    insercao: "Terço médio da face medial do úmero.",
    acao: "Flexiona e aduz o braço.",
    nervos: "Nervo musculocutâneo (C5–C7).",
    vasos: "Artéria braquial.",
    clinica:
      "Referência para localizar o nervo musculocutâneo e a artéria braquial na axila.",
  },
  {
    id: "braquial",
    nome: "Músculo braquial",
    latim: "Musculus brachialis",
    regiao: "Membro superior",
    resumo: "Principal flexor do cotovelo, profundo ao bíceps.",
    descricao:
      "Músculo achatado que cobre a face anterior da articulação do cotovelo; flexiona em qualquer posição do antebraço.",
    origem: "Metade distal da face anterior do úmero.",
    insercao: "Processo coronoide e tuberosidade da ulna.",
    acao: "Flexiona o cotovelo.",
    nervos: "Nervo musculocutâneo (C5–C6); parte lateral também pelo nervo radial.",
    vasos: "Artérias braquial e recorrente radial.",
    clinica: "Miosite ossificante após fraturas ou luxações do cotovelo.",
  },
  {
    id: "triceps-braquial",
    nome: "Músculo tríceps braquial",
    latim: "Musculus triceps brachii",
    regiao: "Membro superior",
    modelo: "Cabeças longa, lateral e medial.",
    resumo: "Único músculo do compartimento posterior do braço; extensor do cotovelo.",
    descricao:
      "Três cabeças que se unem num tendão comum. O nervo radial e a artéria braquial profunda passam entre as cabeças lateral e medial, no sulco do nervo radial.",
    origem:
      "Longa: tubérculo infraglenoidal. Lateral: face posterior do úmero, acima do sulco radial. Medial: face posterior abaixo do sulco radial.",
    insercao: "Olécrano da ulna.",
    acao: "Estende o cotovelo; a cabeça longa estende e aduz o braço.",
    nervos: "Nervo radial (C6–C8).",
    vasos: "Artéria braquial profunda.",
    clinica:
      "Reflexo tricipital testa C7. Fratura do corpo do úmero lesa o nervo radial, mas a extensão do cotovelo costuma ser preservada (ramos saem antes).",
  },

  /* ===================== antebraço ===================== */
  {
    id: "braquiorradial",
    nome: "Músculo braquiorradial",
    latim: "Musculus brachioradialis",
    regiao: "Membro superior",
    resumo:
      "Flexor do cotovelo situado no compartimento posterior, mas com ação anterior.",
    descricao:
      "Forma a margem lateral da fossa cubital; é inervado pelo nervo radial apesar de flexionar o cotovelo.",
    origem: "Crista supraepicondilar lateral do úmero.",
    insercao:
      "Face lateral da extremidade distal do rádio, proximal ao processo estiloide.",
    acao: "Flexiona o cotovelo, sobretudo em posição neutra (semipronação).",
    nervos: "Nervo radial (C5–C6).",
    vasos: "Artéria recorrente radial.",
    clinica:
      "Reflexo braquiorradial testa C6. O ramo superficial do nervo radial corre profundamente a ele.",
  },
  {
    id: "pronador-redondo",
    nome: "Músculo pronador redondo",
    latim: "Musculus pronator teres",
    regiao: "Membro superior",
    modelo: "Cabeças umeral e ulnar.",
    resumo: "Pronador do antebraço; forma a margem medial da fossa cubital.",
    descricao: "O nervo mediano passa entre suas duas cabeças.",
    origem:
      "Cabeça umeral: epicôndilo medial (origem comum dos flexores). Cabeça ulnar: processo coronoide.",
    insercao: "Meio da face lateral do rádio.",
    acao: "Prona o antebraço e auxilia a flexão do cotovelo.",
    nervos: "Nervo mediano (C6–C7).",
    vasos: "Artérias ulnar e recorrente ulnar.",
    clinica:
      "Síndrome do pronador: compressão do nervo mediano entre as cabeças do músculo.",
  },
  {
    id: "flexor-radial-do-carpo",
    nome: "Músculo flexor radial do carpo",
    latim: "Musculus flexor carpi radialis",
    regiao: "Membro superior",
    resumo: "Flexor e abdutor do punho; seu tendão é guia para a artéria radial.",
    descricao: "Músculo superficial do compartimento anterior do antebraço.",
    origem: "Epicôndilo medial do úmero (tendão flexor comum).",
    insercao: "Base do II metacarpal.",
    acao: "Flexiona e abduz (desvio radial) o punho.",
    nervos: "Nervo mediano (C6–C7).",
    vasos: "Artéria radial.",
    clinica:
      "A artéria radial é palpada lateralmente ao seu tendão no punho (local do pulso radial e de punção arterial).",
  },
  {
    id: "palmar-longo",
    nome: "Músculo palmar longo",
    latim: "Musculus palmaris longus",
    regiao: "Membro superior",
    resumo:
      "Músculo pequeno e inconstante do antebraço, ausente em cerca de 14% das pessoas.",
    descricao:
      "Tem ventre curto e tendão longo que passa superficialmente ao retináculo dos flexores.",
    origem: "Epicôndilo medial do úmero.",
    insercao: "Metade distal do retináculo dos flexores e aponeurose palmar.",
    acao: "Flexiona o punho e tensiona a aponeurose palmar.",
    nervos: "Nervo mediano (C7–C8).",
    vasos: "Artéria ulnar.",
    clinica:
      "Tendão usado como enxerto em reconstruções. O nervo mediano fica logo profundo e lateral ao tendão no punho.",
  },
  {
    id: "flexor-ulnar-do-carpo",
    nome: "Músculo flexor ulnar do carpo",
    latim: "Musculus flexor carpi ulnaris",
    regiao: "Membro superior",
    modelo: "Cabeças umeral e ulnar.",
    resumo: "O mais medial dos flexores superficiais do antebraço.",
    descricao:
      "O nervo ulnar entra no antebraço passando entre suas duas cabeças (túnel cubital).",
    origem:
      "Cabeça umeral: epicôndilo medial. Cabeça ulnar: olécrano e margem posterior da ulna.",
    insercao: "Pisiforme, hâmulo do hamato e base do V metacarpal.",
    acao: "Flexiona e aduz (desvio ulnar) o punho.",
    nervos: "Nervo ulnar (C7–C8).",
    vasos: "Artéria recorrente ulnar posterior.",
    clinica:
      "Síndrome do túnel cubital: compressão do nervo ulnar entre as cabeças do músculo.",
  },
  {
    id: "flexor-superficial-dos-dedos",
    nome: "Músculo flexor superficial dos dedos",
    latim: "Musculus flexor digitorum superficialis",
    regiao: "Membro superior",
    modelo: "Cabeças umeroulnar e radial.",
    resumo:
      "Maior músculo superficial do antebraço; flexiona as articulações interfalângicas proximais.",
    descricao:
      "Forma a camada intermédia dos flexores. Seus quatro tendões passam pelo túnel do carpo e se dividem para dar passagem aos tendões do flexor profundo.",
    origem:
      "Cabeça umeroulnar: epicôndilo medial e processo coronoide. Cabeça radial: metade superior da margem anterior do rádio.",
    insercao: "Lados das falanges médias do 2º ao 5º dedo.",
    acao: "Flexiona as interfalângicas proximais, as metacarpofalângicas e o punho.",
    nervos: "Nervo mediano (C7–T1).",
    vasos: "Artérias ulnar e radial.",
    clinica:
      "Teste isolado: segurar os outros dedos em extensão e pedir flexão da interfalângica proximal.",
  },
  {
    id: "flexor-profundo-dos-dedos",
    nome: "Músculo flexor profundo dos dedos",
    latim: "Musculus flexor digitorum profundus",
    regiao: "Membro superior",
    resumo: "Flexor das falanges distais, com inervação dupla.",
    descricao:
      "Situado na camada profunda do compartimento anterior; seus tendões dão origem aos músculos lumbricais na palma.",
    origem:
      "Três quartos proximais das faces medial e anterior da ulna e membrana interóssea.",
    insercao: "Bases das falanges distais do 2º ao 5º dedo.",
    acao: "Flexiona as interfalângicas distais (única ação sobre elas) e auxilia as demais flexões.",
    nervos:
      "Parte medial (4º e 5º dedos): nervo ulnar. Parte lateral (2º e 3º dedos): nervo interósseo anterior (do mediano).",
    vasos: "Artérias ulnar e interóssea anterior.",
    clinica:
      "Teste: flexão da falange distal com a média fixada. Lesões do mediano ou do ulnar comprometem partes diferentes.",
  },
  {
    id: "extensores-radiais-do-carpo",
    nome: "Músculos extensores radiais longo e curto do carpo",
    latim: "Musculi extensores carpi radiales longus et brevis",
    regiao: "Membro superior",
    resumo: "Extensores e abdutores do punho, no compartimento posterior lateral.",
    descricao:
      "O longo está acima e lateral; o curto, abaixo. Seus tendões passam no 2º compartimento dorsal do punho.",
    origem:
      "Longo: crista supraepicondilar lateral. Curto: epicôndilo lateral (tendão extensor comum).",
    insercao: "Longo: base do II metacarpal. Curto: base do III metacarpal.",
    acao: "Estendem e abduzem o punho; essenciais para a preensão firme (estabilizam o punho em extensão).",
    nervos: "Longo: nervo radial. Curto: ramo profundo do nervo radial (C6–C7).",
    vasos: "Artérias radial e recorrente radial.",
    clinica:
      "Epicondilite lateral ('cotovelo de tenista'): tendinopatia na origem do extensor radial curto do carpo.",
  },
  {
    id: "extensor-dos-dedos",
    nome: "Músculo extensor dos dedos",
    latim: "Musculus extensor digitorum",
    regiao: "Membro superior",
    resumo: "Principal extensor dos dedos.",
    descricao:
      "Seus quatro tendões formam as expansões dorsais (capuzes extensores) sobre as falanges, ligados por conexões intertendíneas no dorso da mão.",
    origem: "Epicôndilo lateral do úmero.",
    insercao: "Expansões extensoras do 2º ao 5º dedo.",
    acao: "Estende as metacarpofalângicas e, com interósseos e lumbricais, as interfalângicas; auxilia a extensão do punho.",
    nervos: "Nervo interósseo posterior (C7–C8).",
    vasos: "Artéria interóssea posterior.",
    clinica:
      "Lesão do nervo interósseo posterior impede estender os dedos, mas o punho ainda estende (extensor radial longo poupado).",
  },
  {
    id: "extensor-ulnar-do-carpo",
    nome: "Músculo extensor ulnar do carpo",
    latim: "Musculus extensor carpi ulnaris",
    regiao: "Membro superior",
    modelo: "Cabeças umeral e ulnar.",
    resumo: "Extensor e adutor do punho, o mais medial dos extensores superficiais.",
    descricao:
      "Seu tendão passa no 6º compartimento dorsal, num sulco entre a cabeça e o processo estiloide da ulna.",
    origem: "Epicôndilo lateral e margem posterior da ulna.",
    insercao: "Base do V metacarpal.",
    acao: "Estende e aduz (desvio ulnar) o punho.",
    nervos: "Nervo interósseo posterior (C7–C8).",
    vasos: "Artéria interóssea posterior.",
    clinica: "Tendinite e subluxação do tendão em esportes de raquete.",
  },
  {
    id: "supinador",
    nome: "Músculo supinador",
    latim: "Musculus supinator",
    regiao: "Membro superior",
    resumo: "Músculo profundo que envolve o colo do rádio e supina o antebraço.",
    descricao:
      "O ramo profundo do nervo radial atravessa o músculo e emerge como nervo interósseo posterior.",
    origem:
      "Epicôndilo lateral, ligamentos colateral radial e anular, crista do músculo supinador da ulna.",
    insercao: "Faces lateral, posterior e anterior do terço proximal do rádio.",
    acao: "Supina o antebraço (principal supinador com o cotovelo estendido).",
    nervos: "Ramo profundo do nervo radial (C7–C8).",
    vasos: "Artérias recorrente radial e interóssea recorrente.",
    clinica:
      "Arcada de Frohse: borda proximal do supinador, local de compressão do nervo interósseo posterior.",
  },

  /* ===================== abdome ===================== */
  {
    id: "reto-do-abdome",
    nome: "Músculo reto do abdome",
    latim: "Musculus rectus abdominis",
    regiao: "Abdome",
    resumo: "Músculo longo e vertical da parede anterior do abdome.",
    descricao:
      "Envolvido pela bainha do reto e dividido por três ou mais interseções tendíneas ('tanquinho'). Os dois retos são separados pela linha alba.",
    origem: "Sínfise púbica e crista púbica.",
    insercao: "Processo xifoide e cartilagens costais da 5ª à 7ª costela.",
    acao: "Flexiona o tronco; comprime as vísceras abdominais; estabiliza a pelve.",
    nervos: "Nervos toracoabdominais (T7–T11) e subcostal (T12).",
    vasos: "Artérias epigástricas superior e inferior.",
    clinica:
      "Diástase dos retos (gestação). Linha arqueada: abaixo dela a bainha posterior desaparece. Retalho TRAM em reconstrução mamária.",
  },
  {
    id: "obliquo-externo",
    nome: "Músculo oblíquo externo do abdome",
    latim: "Musculus obliquus externus abdominis",
    regiao: "Abdome",
    resumo: "O maior e mais superficial músculo plano do abdome.",
    descricao:
      "Fibras dirigidas para baixo e medialmente ('mãos nos bolsos'). Sua aponeurose forma o ligamento inguinal e o anel inguinal superficial.",
    origem: "Faces externas da 5ª à 12ª costela.",
    insercao: "Linha alba, tubérculo púbico e metade anterior da crista ilíaca.",
    acao: "Comprime o abdome; flexiona o tronco; rotação do tronco para o lado oposto.",
    nervos: "Nervos toracoabdominais (T7–T11) e subcostal.",
    vasos:
      "Artérias intercostais inferiores, epigástricas e circunflexa ilíaca profunda.",
    clinica:
      "O ligamento inguinal (margem inferior da aponeurose) é a base do canal inguinal e referência das hérnias.",
  },
  {
    id: "obliquo-interno",
    nome: "Músculo oblíquo interno do abdome",
    latim: "Musculus obliquus internus abdominis",
    regiao: "Abdome",
    resumo: "Músculo plano intermédio da parede abdominal.",
    descricao:
      "Fibras em leque, perpendiculares às do oblíquo externo. Suas fibras inferiores formam o músculo cremaster.",
    origem:
      "Fáscia toracolombar, dois terços anteriores da crista ilíaca e metade lateral do ligamento inguinal.",
    insercao:
      "Margens inferiores da 10ª à 12ª costela, linha alba e púbis (pela foice inguinal).",
    acao: "Comprime o abdome; flexiona o tronco; rotação para o mesmo lado.",
    nervos: "Nervos toracoabdominais, ílio-hipogástrico e ilioinguinal (T7–L1).",
    vasos: "Artérias epigástricas e circunflexa ilíaca profunda.",
    clinica: "Reflexo cremastérico (L1–L2) depende das fibras do cremaster.",
  },
  {
    id: "transverso-do-abdome",
    nome: "Músculo transverso do abdome",
    latim: "Musculus transversus abdominis",
    regiao: "Abdome",
    resumo: "O mais profundo dos músculos planos do abdome.",
    descricao:
      "Fibras horizontais que funcionam como um 'cinto' natural; o plano entre ele e o oblíquo interno contém os nervos da parede abdominal.",
    origem:
      "Faces internas das cartilagens costais 7–12, fáscia toracolombar, crista ilíaca e terço lateral do ligamento inguinal.",
    insercao: "Linha alba, crista púbica e linha pectínea (foice inguinal).",
    acao: "Comprime e sustenta as vísceras; estabiliza o tronco.",
    nervos: "Nervos toracoabdominais, ílio-hipogástrico e ilioinguinal (T7–L1).",
    vasos: "Artérias intercostais inferiores e circunflexa ilíaca profunda.",
    clinica: "Bloqueio TAP (plano transverso do abdome) para analgesia pós-operatória.",
  },
  {
    id: "quadrado-do-lombo",
    nome: "Músculo quadrado do lombo",
    latim: "Musculus quadratus lumborum",
    regiao: "Abdome",
    resumo:
      "Músculo da parede posterior do abdome, entre a 12ª costela e a crista ilíaca.",
    descricao:
      "Quadrilátero, situado lateralmente ao psoas maior; o rim repousa sobre ele.",
    origem: "Crista ilíaca e ligamento iliolombar.",
    insercao: "12ª costela e processos costais de L1–L4.",
    acao: "Estende e inclina lateralmente a coluna lombar; fixa a 12ª costela na inspiração.",
    nervos: "Nervo subcostal e ramos anteriores de L1–L4.",
    vasos: "Artérias lombares e subcostal.",
    clinica:
      "Frequentemente envolvido na lombalgia; bloqueio do quadrado lombar para analgesia abdominal.",
  },
  {
    id: "psoas-maior",
    nome: "Músculo psoas maior",
    latim: "Musculus psoas major",
    regiao: "Abdome / Membro inferior",
    resumo: "Músculo longo da parede posterior do abdome; principal flexor do quadril.",
    descricao:
      "Junta-se ao ilíaco para formar o iliopsoas, que passa sob o ligamento inguinal. O plexo lombar forma-se dentro do músculo.",
    origem: "Processos costais, corpos e discos de T12–L5.",
    insercao: "Trocanter menor do fêmur (com o ilíaco).",
    acao: "Flexiona o quadril; flexiona e inclina lateralmente a coluna lombar.",
    nervos: "Ramos anteriores de L1–L3.",
    vasos: "Artérias lombares e iliolombar.",
    clinica:
      "Abscesso do psoas (tuberculose vertebral) pode descer até a coxa. Sinal do psoas na apendicite retrocecal.",
  },
  {
    id: "iliaco",
    nome: "Músculo ilíaco",
    latim: "Musculus iliacus",
    regiao: "Pelve / Membro inferior",
    resumo: "Músculo triangular da fossa ilíaca que forma o iliopsoas.",
    descricao: "Ocupa a fossa ilíaca; seu tendão funde-se ao do psoas maior.",
    origem: "Fossa ilíaca, crista ilíaca e asa do sacro.",
    insercao: "Tendão do psoas e trocanter menor do fêmur.",
    acao: "Flexiona o quadril e estabiliza a articulação.",
    nervos: "Nervo femoral (L2–L3).",
    vasos: "Artéria iliolombar.",
    clinica: "Hematoma do ilíaco (anticoagulação) pode comprimir o nervo femoral.",
  },

  /* ===================== quadril e coxa ===================== */
  {
    id: "gluteo-maximo",
    nome: "Músculo glúteo máximo",
    latim: "Musculus gluteus maximus",
    regiao: "Membro inferior",
    resumo: "O maior e mais superficial músculo glúteo; potente extensor do quadril.",
    descricao:
      "Músculo espesso e quadrilátero que forma o relevo da nádega. Atua principalmente ao subir escadas, levantar-se e correr.",
    origem:
      "Ílio posterior à linha glútea posterior, face dorsal do sacro e cóccix, ligamento sacrotuberal.",
    insercao: "Trato iliotibial (maior parte) e tuberosidade glútea do fêmur.",
    acao: "Estende e roda lateralmente a coxa; estabiliza o joelho pelo trato iliotibial.",
    nervos: "Nervo glúteo inferior (L5–S2).",
    vasos: "Artérias glúteas inferior e superior.",
    clinica:
      "Injeções IM devem ser feitas no quadrante superolateral da nádega, para evitar o nervo isquiático.",
  },
  {
    id: "gluteo-medio",
    nome: "Músculo glúteo médio",
    latim: "Musculus gluteus medius",
    regiao: "Membro inferior",
    resumo: "Músculo em leque que mantém a pelve nivelada durante a marcha.",
    descricao: "Situa-se entre o glúteo máximo e o mínimo, na face externa do ílio.",
    origem: "Face externa do ílio entre as linhas glúteas anterior e posterior.",
    insercao: "Face lateral do trocanter maior do fêmur.",
    acao: "Abduz e roda medialmente a coxa; na fase de apoio, impede a queda da pelve do lado oposto.",
    nervos: "Nervo glúteo superior (L4–S1).",
    vasos: "Artéria glútea superior.",
    clinica:
      "Lesão do nervo glúteo superior: sinal de Trendelenburg positivo (a pelve cai do lado não apoiado) e marcha anserina.",
  },
  {
    id: "gluteo-minimo",
    nome: "Músculo glúteo mínimo",
    latim: "Musculus gluteus minimus",
    regiao: "Membro inferior",
    resumo: "O menor e mais profundo dos glúteos.",
    descricao: "Músculo em leque profundo ao glúteo médio, com função semelhante.",
    origem: "Face externa do ílio entre as linhas glúteas anterior e inferior.",
    insercao: "Face anterior do trocanter maior.",
    acao: "Abduz e roda medialmente a coxa; estabiliza a pelve.",
    nervos: "Nervo glúteo superior (L4–S1).",
    vasos: "Artéria glútea superior.",
    clinica:
      "Tendinopatia glútea causa dor trocantérica lateral, comum em mulheres de meia-idade.",
  },
  {
    id: "piriforme",
    nome: "Músculo piriforme",
    latim: "Musculus piriformis",
    regiao: "Membro inferior",
    resumo: "Músculo-chave da região glútea, que passa pelo forame isquiático maior.",
    descricao:
      "Divide o forame isquiático maior em partes supra e infrapiriforme, dando referência aos vasos e nervos glúteos.",
    origem: "Face pélvica do sacro (S2–S4) e ligamento sacrotuberal.",
    insercao: "Margem superior do trocanter maior.",
    acao: "Roda lateralmente a coxa estendida; abduz a coxa fletida.",
    nervos: "Nervo para o piriforme (S1–S2).",
    vasos: "Artérias glúteas superior e inferior.",
    clinica:
      "O nervo isquiático costuma passar abaixo dele; variações (nervo atravessando o músculo) podem causar a síndrome do piriforme.",
  },
  {
    id: "tensor-da-fascia-lata",
    nome: "Músculo tensor da fáscia lata",
    latim: "Musculus tensor fasciae latae",
    regiao: "Membro inferior",
    resumo: "Pequeno músculo anterolateral do quadril que tensiona o trato iliotibial.",
    descricao: "Envolvido por duas lâminas da fáscia lata.",
    origem: "Espinha ilíaca anterossuperior e parte anterior da crista ilíaca.",
    insercao:
      "Trato iliotibial, que se fixa ao côndilo lateral da tíbia (tubérculo de Gerdy).",
    acao: "Abduz, roda medialmente e flexiona a coxa; estabiliza o joelho em extensão.",
    nervos: "Nervo glúteo superior (L4–S1).",
    vasos: "Artérias glútea superior e circunflexa femoral lateral.",
    clinica: "Síndrome do trato iliotibial em corredores (dor lateral do joelho).",
  },
  {
    id: "sartorio",
    nome: "Músculo sartório",
    latim: "Musculus sartorius",
    regiao: "Membro inferior",
    resumo: "O músculo mais longo do corpo; cruza a coxa obliquamente.",
    descricao:
      "Forma a margem lateral do trígono femoral e o teto do canal dos adutores. Seu tendão integra a pata de ganso.",
    origem: "Espinha ilíaca anterossuperior.",
    insercao: "Parte superior da face medial da tíbia (pata de ganso).",
    acao: "Flexiona, abduz e roda lateralmente a coxa; flexiona o joelho (posição de 'alfaiate').",
    nervos: "Nervo femoral (L2–L3).",
    vasos: "Artérias femoral e circunflexa femoral lateral.",
    clinica:
      "Bursite da pata de ganso (sartório, grácil e semitendíneo) causa dor medial no joelho.",
  },
  {
    id: "reto-femoral",
    nome: "Músculo reto femoral",
    latim: "Musculus rectus femoris",
    regiao: "Membro inferior",
    resumo: "Parte do quadríceps que cruza o quadril e o joelho.",
    descricao:
      "Único componente do quadríceps que atua sobre duas articulações; fica superficial e no centro da coxa.",
    origem: "Espinha ilíaca anteroinferior e ílio acima do acetábulo.",
    insercao: "Base da patela e, pelo ligamento da patela, tuberosidade da tíbia.",
    acao: "Estende o joelho e flexiona o quadril.",
    nervos: "Nervo femoral (L2–L4).",
    vasos: "Artéria circunflexa femoral lateral.",
    clinica: "Avulsão da espinha ilíaca anteroinferior em adolescentes atletas (chute).",
  },
  {
    id: "vastos",
    nome: "Músculos vastos",
    latim: "Musculi vasti",
    regiao: "Membro inferior",
    modelo: "Vastos lateral, medial e intermédio.",
    resumo: "Três cabeças do quadríceps femoral que estendem o joelho.",
    descricao:
      "O vasto lateral é o maior; o vasto medial forma uma saliência acima e medial à patela (vasto medial oblíquo), importante para estabilizá-la.",
    origem:
      "Lateral: trocanter maior e lábio lateral da linha áspera. Medial: linha intertrocantérica e lábio medial. Intermédio: faces anterior e lateral do corpo do fêmur.",
    insercao: "Patela e, pelo ligamento da patela, tuberosidade da tíbia.",
    acao: "Estendem o joelho.",
    nervos: "Nervo femoral (L2–L4).",
    vasos: "Artérias femoral profunda e circunflexa femoral lateral.",
    clinica:
      "Reflexo patelar testa L3–L4. Fraqueza do vasto medial oblíquo favorece luxação lateral da patela. Vasto lateral é local de injeção IM em lactentes.",
  },
  {
    id: "adutores-da-coxa",
    nome: "Músculos adutores da coxa",
    latim: "Musculi adductores",
    regiao: "Membro inferior",
    modelo: "Adutores longo, curto, magno e mínimo.",
    resumo: "Grupo do compartimento medial da coxa.",
    descricao:
      "O adutor magno tem parte adutora (obturatório) e parte isquiotibial (tibial). O hiato dos adutores dá passagem aos vasos femorais para a fossa poplítea.",
    origem: "Corpo e ramo inferior do púbis, ramo do ísquio e túber isquiático (magno).",
    insercao: "Linha áspera do fêmur e tubérculo do adutor (magno).",
    acao: "Aduzem a coxa; o magno também flexiona (parte adutora) e estende (parte isquiotibial).",
    nervos:
      "Nervo obturatório (L2–L4); parte isquiotibial do magno pelo nervo isquiático (tibial).",
    vasos: "Artérias femoral profunda e obturatória.",
    clinica:
      "Estiramento da virilha em atletas. O adutor longo forma a margem medial do trígono femoral.",
  },
  {
    id: "gracil",
    nome: "Músculo grácil",
    latim: "Musculus gracilis",
    regiao: "Membro inferior",
    resumo: "O músculo mais medial e superficial da coxa.",
    descricao: "Longo e fino, cruza o quadril e o joelho; integra a pata de ganso.",
    origem: "Corpo e ramo inferior do púbis.",
    insercao: "Parte superior da face medial da tíbia (pata de ganso).",
    acao: "Aduz a coxa; flexiona e roda medialmente a perna.",
    nervos: "Nervo obturatório (L2–L3).",
    vasos: "Artéria femoral profunda.",
    clinica:
      "Muito usado como retalho muscular livre ou para reconstrução de ligamentos.",
  },
  {
    id: "pectineo",
    nome: "Músculo pectíneo",
    latim: "Musculus pectineus",
    regiao: "Membro inferior",
    resumo: "Músculo quadrangular no assoalho do trígono femoral.",
    descricao: "Situa-se entre o iliopsoas e o adutor longo; pode ter inervação dupla.",
    origem: "Ramo superior do púbis (linha pectínea).",
    insercao: "Linha pectínea do fêmur, abaixo do trocanter menor.",
    acao: "Aduz e flexiona a coxa.",
    nervos: "Nervo femoral (L2–L3); às vezes também o obturatório.",
    vasos: "Artérias circunflexa femoral medial e obturatória.",
    clinica:
      "Parte do assoalho do trígono femoral, onde se acessa a artéria e a veia femorais.",
  },
  {
    id: "biceps-femoral",
    nome: "Músculo bíceps femoral",
    latim: "Musculus biceps femoris",
    regiao: "Membro inferior",
    modelo: "Cabeças longa e curta.",
    resumo: "O músculo lateral do grupo isquiotibial.",
    descricao:
      "A cabeça longa cruza o quadril e o joelho; a cabeça curta só o joelho. O tendão é palpável na face lateral da fossa poplítea.",
    origem:
      "Cabeça longa: túber isquiático. Cabeça curta: lábio lateral da linha áspera.",
    insercao: "Cabeça da fíbula.",
    acao: "Flexiona o joelho e roda lateralmente a perna fletida; a cabeça longa estende o quadril.",
    nervos:
      "Cabeça longa: divisão tibial do isquiático. Cabeça curta: divisão fibular comum (L5–S2).",
    vasos: "Artérias perfurantes da femoral profunda.",
    clinica:
      "Estiramento dos isquiotibiais é uma das lesões mais comuns em corredores. O nervo fibular comum segue a margem medial do tendão.",
  },
  {
    id: "semitendineo",
    nome: "Músculo semitendíneo",
    latim: "Musculus semitendinosus",
    regiao: "Membro inferior",
    resumo: "Isquiotibial medial com tendão longo e fino.",
    descricao: "Superficial ao semimembranáceo; seu tendão integra a pata de ganso.",
    origem: "Túber isquiático.",
    insercao: "Parte superior da face medial da tíbia (pata de ganso).",
    acao: "Estende o quadril; flexiona o joelho e roda medialmente a perna fletida.",
    nervos: "Divisão tibial do nervo isquiático (L5–S2).",
    vasos: "Artérias perfurantes.",
    clinica:
      "O tendão é muito usado como enxerto na reconstrução do ligamento cruzado anterior.",
  },
  {
    id: "semimembranaceo",
    nome: "Músculo semimembranáceo",
    latim: "Musculus semimembranosus",
    regiao: "Membro inferior",
    resumo: "Isquiotibial medial largo e profundo.",
    descricao: "Começa com um tendão membranáceo achatado; profundo ao semitendíneo.",
    origem: "Túber isquiático.",
    insercao:
      "Parte posterior do côndilo medial da tíbia; reflexão forma o ligamento poplíteo oblíquo.",
    acao: "Estende o quadril; flexiona o joelho e roda medialmente a perna.",
    nervos: "Divisão tibial do nervo isquiático (L5–S2).",
    vasos: "Artérias perfurantes.",
    clinica:
      "Cisto de Baker: distensão da bolsa entre o semimembranáceo e a cabeça medial do gastrocnêmio.",
  },

  /* ===================== perna ===================== */
  {
    id: "gastrocnemio",
    nome: "Músculo gastrocnêmio",
    latim: "Musculus gastrocnemius",
    regiao: "Membro inferior",
    modelo: "Cabeças medial e lateral.",
    resumo: "Músculo superficial da panturrilha que cruza o joelho e o tornozelo.",
    descricao:
      "Duas cabeças que formam a margem inferior da fossa poplítea. Junto com o sóleo forma o tríceps sural.",
    origem:
      "Cabeça lateral: face lateral do côndilo lateral do fêmur. Cabeça medial: face poplítea, acima do côndilo medial.",
    insercao: "Túber do calcâneo, pelo tendão do calcâneo.",
    acao: "Flexão plantar do pé (impulso na marcha, corrida, salto); flexiona o joelho.",
    nervos: "Nervo tibial (S1–S2).",
    vasos: "Artérias surais (da poplítea).",
    clinica: "Ruptura da cabeça medial ('perna de tenista'). Reflexo aquileu testa S1.",
  },
  {
    id: "soleo",
    nome: "Músculo sóleo",
    latim: "Musculus soleus",
    regiao: "Membro inferior",
    resumo: "Músculo largo e plano, profundo ao gastrocnêmio; essencial para a postura.",
    descricao:
      "Rico em fibras tipo I; funciona como 'coração periférico', bombeando sangue venoso pelos plexos venosos intramusculares.",
    origem:
      "Face posterior da cabeça e do colo da fíbula, linha do sóleo e arco tendíneo do sóleo.",
    insercao: "Túber do calcâneo, pelo tendão do calcâneo.",
    acao: "Flexão plantar do pé; estabiliza a perna sobre o pé na posição de pé.",
    nervos: "Nervo tibial (S1–S2).",
    vasos: "Artérias poplítea, tibial posterior e fibular.",
    clinica:
      "As veias do sóleo são local frequente de início da trombose venosa profunda.",
  },
  {
    id: "tendao-do-calcaneo",
    nome: "Tendão do calcâneo",
    latim: "Tendo calcaneus",
    regiao: "Membro inferior",
    resumo: "O tendão mais forte e espesso do corpo (tendão de Aquiles).",
    descricao:
      "Formado pela união dos tendões do gastrocnêmio e do sóleo; suas fibras giram cerca de 90° antes de se inserir no calcâneo.",
    origem: "Junção miotendínea do tríceps sural, no meio da perna.",
    insercao: "Face posterior do túber do calcâneo.",
    acao: "Transmite a força do tríceps sural para a flexão plantar.",
    nervos: "Pele sobrejacente: nervo sural.",
    vasos: "Zona pouco vascularizada 2–6 cm acima da inserção.",
    clinica:
      "Ruptura típica na zona hipovascular, em esportes com arrancada. Teste de Thompson: compressão da panturrilha não produz flexão plantar.",
  },
  {
    id: "tibial-anterior",
    nome: "Músculo tibial anterior",
    latim: "Musculus tibialis anterior",
    regiao: "Membro inferior",
    resumo: "Principal dorsiflexor do pé, palpável lateral à tíbia.",
    descricao: "O músculo mais medial do compartimento anterior da perna.",
    origem:
      "Côndilo lateral e metade superior da face lateral da tíbia, membrana interóssea.",
    insercao: "Cuneiforme medial e base do I metatarsal.",
    acao: "Dorsiflexão e inversão do pé; sustenta o arco longitudinal medial.",
    nervos: "Nervo fibular profundo (L4–L5).",
    vasos: "Artéria tibial anterior.",
    clinica:
      "Paralisia (lesão do nervo fibular) causa pé caído e marcha escarvante. Síndrome compartimental anterior.",
  },
  {
    id: "extensor-longo-dos-dedos",
    nome: "Músculo extensor longo dos dedos",
    latim: "Musculus extensor digitorum longus",
    regiao: "Membro inferior",
    resumo: "Extensor dos quatro dedos laterais do pé.",
    descricao:
      "Situado lateralmente no compartimento anterior; seus tendões passam sob os retináculos dos extensores.",
    origem:
      "Côndilo lateral da tíbia, três quartos superiores da fíbula e membrana interóssea.",
    insercao: "Falanges média e distal do 2º ao 5º dedo (expansões extensoras).",
    acao: "Estende os dedos 2–5 e faz dorsiflexão do pé.",
    nervos: "Nervo fibular profundo (L5–S1).",
    vasos: "Artéria tibial anterior.",
    clinica: "Avaliado no teste da raiz L5.",
  },
  {
    id: "extensor-longo-do-halux",
    nome: "Músculo extensor longo do hálux",
    latim: "Musculus extensor hallucis longus",
    regiao: "Membro inferior",
    resumo:
      "Extensor do hálux, situado entre o tibial anterior e o extensor longo dos dedos.",
    descricao:
      "Seu tendão é palpável no dorso do pé; a artéria dorsal do pé pulsa lateral a ele.",
    origem: "Parte média da face anterior da fíbula e membrana interóssea.",
    insercao: "Base da falange distal do hálux.",
    acao: "Estende o hálux e faz dorsiflexão do pé.",
    nervos: "Nervo fibular profundo (L5).",
    vasos: "Artéria tibial anterior.",
    clinica:
      "A extensão do hálux contra resistência é o teste mais específico da raiz L5.",
  },
  {
    id: "fibulares",
    nome: "Músculos fibulares longo e curto",
    latim: "Musculi fibulares longus et brevis",
    regiao: "Membro inferior",
    resumo: "Músculos do compartimento lateral da perna; principais eversores do pé.",
    descricao:
      "Seus tendões passam atrás do maléolo lateral. O tendão do longo cruza a planta do pé, sustentando os arcos.",
    origem:
      "Longo: cabeça e dois terços superiores da face lateral da fíbula. Curto: dois terços inferiores da face lateral da fíbula.",
    insercao:
      "Longo: cuneiforme medial e base do I metatarsal. Curto: tuberosidade do V metatarsal.",
    acao: "Everção do pé e flexão plantar fraca; estabilizam o tornozelo.",
    nervos: "Nervo fibular superficial (L5–S2).",
    vasos: "Artérias tibial anterior e fibular.",
    clinica:
      "Na entorse em inversão, o fibular curto pode avulsionar a base do V metatarsal.",
  },
  {
    id: "tibial-posterior",
    nome: "Músculo tibial posterior",
    latim: "Musculus tibialis posterior",
    regiao: "Membro inferior",
    resumo: "O músculo mais profundo da panturrilha; sustenta o arco medial do pé.",
    descricao:
      "Seu tendão passa atrás do maléolo medial (com o flexor longo dos dedos, vasos tibiais posteriores, nervo tibial e flexor longo do hálux).",
    origem: "Membrana interóssea e faces adjacentes da tíbia e da fíbula.",
    insercao:
      "Tuberosidade do navicular, cuneiformes, cuboide e bases dos metatarsais II–IV.",
    acao: "Flexão plantar e inversão do pé; sustenta o arco longitudinal medial.",
    nervos: "Nervo tibial (L4–L5).",
    vasos: "Artéria fibular.",
    clinica:
      "Disfunção do tendão do tibial posterior é a causa mais comum de pé plano adquirido no adulto.",
  },
];
