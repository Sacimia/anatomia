// Sistema nervoso central e órgão da visão — fichas.

export default [
  /* ===================== telencéfalo: córtex ===================== */
  {
    id: "lobo-frontal",
    nome: "Lobo frontal",
    latim: "Lobus frontalis",
    regiao: "Encéfalo",
    modelo:
      "Giros frontais superior e médio e giros orbitais (o giro pré-central tem ficha própria).",
    resumo:
      "O maior lobo cerebral, sede das funções executivas, do planejamento motor e da personalidade.",
    descricao:
      "Situado anterior ao sulco central e acima do sulco lateral. Compreende o giro pré-central (área motora primária), os giros frontais superior, médio e inferior e a face orbital. O córtex pré-frontal integra memória de trabalho, tomada de decisão e comportamento social.",
    pontos: [
      "Giros frontais superior, médio e inferior",
      "Área de Broca (partes opercular e triangular do giro frontal inferior, hemisfério dominante)",
      "Área motora suplementar e pré-motora",
      "Córtex pré-frontal dorsolateral e orbitofrontal",
      "Campo ocular frontal",
    ],
    relacoes:
      "Repousa na fossa anterior do crânio; separado do lobo parietal pelo sulco central e do temporal pelo sulco lateral.",
    vasos: "Artérias cerebral anterior (face medial) e cerebral média (face lateral).",
    nervos: "Projeções eferentes formam o trato corticospinal e corticonuclear.",
    clinica:
      "Lesões pré-frontais causam desinibição, apatia e prejuízo do julgamento (caso Phineas Gage). Lesão da área de Broca produz afasia de expressão (não fluente) com compreensão preservada.",
  },
  {
    id: "giro-pre-central",
    nome: "Giro pré-central",
    latim: "Gyrus precentralis",
    regiao: "Encéfalo",
    resumo: "Área motora primária (área 4 de Brodmann).",
    descricao:
      "Situado imediatamente anterior ao sulco central. Contém as células piramidais gigantes de Betz e o homúnculo motor: a face fica lateral e inferior; o membro inferior, na face medial (lóbulo paracentral).",
    pontos: [
      "Homúnculo motor",
      "Células de Betz (camada V)",
      "Lóbulo paracentral (membro inferior)",
    ],
    relacoes: "Anterior ao sulco central e ao giro pós-central.",
    vasos:
      "Artéria cerebral média (face e membro superior) e cerebral anterior (membro inferior).",
    nervos: "Origem principal dos tratos corticospinal e corticonuclear.",
    clinica:
      "AVC da artéria cerebral média causa hemiparesia contralateral de predomínio braquiofacial; da cerebral anterior, predomínio crural.",
  },
  {
    id: "giro-pos-central",
    nome: "Giro pós-central",
    latim: "Gyrus postcentralis",
    regiao: "Encéfalo",
    resumo: "Área somestésica primária (áreas 3, 1 e 2 de Brodmann).",
    descricao:
      "Situado imediatamente posterior ao sulco central, no lobo parietal. Recebe a sensibilidade do lado oposto do corpo, via tálamo (núcleos ventral posterolateral e posteromedial), organizada no homúnculo sensitivo.",
    pontos: ["Homúnculo sensitivo", "Representação ampliada de mãos, lábios e língua"],
    relacoes:
      "Posterior ao sulco central; anterior ao lóbulo parietal superior e ao giro supramarginal.",
    vasos: "Artérias cerebral média e cerebral anterior.",
    nervos: "Recebe radiações talâmicas pela cápsula interna.",
    clinica:
      "Lesões causam déficits sensitivos discriminativos contralaterais (astereognosia, perda da discriminação entre dois pontos).",
  },
  {
    id: "lobo-parietal",
    nome: "Lobo parietal",
    latim: "Lobus parietalis",
    regiao: "Encéfalo",
    modelo:
      "Lóbulo parietal superior/pré-cúneo, giros supramarginal e angular (o giro pós-central tem ficha própria).",
    resumo: "Lobo da integração sensitiva, da atenção espacial e da linguagem escrita.",
    descricao:
      "Situado entre o sulco central, o sulco parieto-occipital e o sulco lateral. O lóbulo parietal inferior inclui os giros supramarginal e angular, que no hemisfério dominante participam da linguagem e do cálculo.",
    pontos: [
      "Lóbulo parietal superior",
      "Giro supramarginal (ao redor da extremidade do sulco lateral)",
      "Giro angular (ao redor do sulco temporal superior)",
      "Pré-cúneo (face medial)",
    ],
    relacoes:
      "Posterior ao lobo frontal; acima do lobo temporal; anterior ao lobo occipital.",
    vasos: "Artéria cerebral média (lateral) e cerebral anterior/posterior (medial).",
    nervos: "Conexões com o tálamo e com as áreas visuais e motoras.",
    clinica:
      "Lesão do lobo parietal não dominante causa heminegligência espacial esquerda. Lesão do giro angular dominante causa síndrome de Gerstmann (agrafia, acalculia, agnosia digital, confusão direita-esquerda).",
  },
  {
    id: "lobo-temporal",
    nome: "Lobo temporal",
    latim: "Lobus temporalis",
    regiao: "Encéfalo",
    modelo: "Giros temporais superior, médio e inferior e giro fusiforme.",
    resumo:
      "Lobo da audição, da compreensão da linguagem e do reconhecimento visual de objetos e faces.",
    descricao:
      "Situado abaixo do sulco lateral, na fossa média do crânio. O giro temporal superior contém a área auditiva primária (giros temporais transversos de Heschl) e, no hemisfério dominante, a área de Wernicke. A face inferior (giro fusiforme) participa do reconhecimento de faces.",
    pontos: [
      "Giros temporais superior, médio e inferior",
      "Giros temporais transversos (área auditiva primária, 41 e 42)",
      "Área de Wernicke (parte posterior do giro temporal superior)",
      "Giro fusiforme (área facial fusiforme)",
    ],
    relacoes:
      "Repousa na fossa média do crânio, sobre a parte petrosa do temporal; medialmente, o hipocampo e o úncus.",
    vasos: "Artérias cerebral média e cerebral posterior (face inferior).",
    nervos: "Radiações auditivas a partir do corpo geniculado medial.",
    clinica:
      "Lesão de Wernicke causa afasia de compreensão (fluente, com parafasias). Lesões bilaterais do giro fusiforme causam prosopagnosia. Epilepsia do lobo temporal é a forma focal mais comum.",
  },
  {
    id: "lobo-occipital",
    nome: "Lobo occipital",
    latim: "Lobus occipitalis",
    regiao: "Encéfalo",
    resumo: "Lobo da visão, que contém o córtex visual primário.",
    descricao:
      "Polo posterior do hemisfério. Na face medial, o sulco calcarino divide o cúneo (acima) e o giro lingual (abaixo); suas margens formam o córtex visual primário (área 17, córtex estriado).",
    pontos: [
      "Sulco calcarino",
      "Cúneo e giro lingual",
      "Áreas visuais de associação (18 e 19)",
      "Polo occipital (visão macular)",
    ],
    relacoes:
      "Repousa sobre o tentório do cerebelo; separado do parietal pelo sulco parieto-occipital.",
    vasos:
      "Artéria cerebral posterior (artéria calcarina); o polo também recebe a cerebral média.",
    nervos: "Recebe as radiações ópticas do corpo geniculado lateral.",
    clinica:
      "Infarto da artéria cerebral posterior causa hemianopsia homônima contralateral com preservação macular (dupla irrigação do polo).",
  },
  {
    id: "insula",
    nome: "Ínsula",
    latim: "Insula",
    regiao: "Encéfalo",
    resumo:
      "Lobo escondido no fundo do sulco lateral, ligado à interocepção, ao paladar e às emoções.",
    descricao:
      "Coberta pelos opérculos frontal, parietal e temporal. Dividida pelo sulco central da ínsula em giros curtos (anteriores) e longos (posteriores). Contém o córtex gustativo e integra sensações viscerais.",
    pontos: ["Giros curtos e longos", "Sulco circular da ínsula", "Límen da ínsula"],
    relacoes:
      "Profundamente a ela: cápsula extrema, claustro, cápsula externa e núcleo lentiforme.",
    vasos: "Ramos M2 da artéria cerebral média, que correm sobre sua superfície.",
    nervos: "Conexões com o tálamo, a amígdala e o córtex cingulado.",
    clinica:
      "Perda precoce da diferenciação córtex-substância branca da ínsula na TC é sinal inicial de AVC da artéria cerebral média.",
  },
  {
    id: "lobo-limbico",
    nome: "Lobo límbico (giros do cíngulo e para-hipocampal)",
    latim: "Lobus limbicus",
    regiao: "Encéfalo",
    modelo: "Giro do cíngulo e giro para-hipocampal.",
    resumo:
      "Anel cortical medial que circunda o corpo caloso e participa da emoção e da memória.",
    descricao:
      "O giro do cíngulo contorna o corpo caloso e continua-se, pelo istmo, com o giro para-hipocampal, cuja parte anterior forma o úncus. Faz parte do circuito de Papez.",
    pontos: [
      "Giro do cíngulo",
      "Istmo do giro do cíngulo",
      "Giro para-hipocampal e úncus",
      "Córtex entorrinal",
    ],
    relacoes:
      "Acima do corpo caloso (cíngulo); medial ao lobo temporal (para-hipocampal).",
    vasos: "Artérias cerebral anterior (cíngulo) e cerebral posterior (para-hipocampal).",
    nervos: "Feixe do cíngulo conecta as áreas límbicas.",
    clinica:
      "Herniação do úncus pela incisura do tentório comprime o nervo oculomotor (midríase ipsilateral) e o mesencéfalo. O córtex entorrinal é das primeiras áreas afetadas na doença de Alzheimer.",
  },
  {
    id: "substancia-branca-cerebral",
    nome: "Substância branca dos hemisférios",
    latim: "Substantia alba hemispherii cerebri",
    regiao: "Encéfalo",
    resumo:
      "Conjunto de fibras mielinizadas que conectam as áreas corticais entre si e com estruturas subcorticais.",
    descricao:
      "Organizada em fibras de associação (mesmo hemisfério), comissurais (entre hemisférios) e de projeção (córtex-centros inferiores). O centro semioval é a massa de substância branca acima dos ventrículos.",
    pontos: [
      "Fibras de associação: fascículo longitudinal superior, fascículo arqueado, fascículo uncinado",
      "Fibras comissurais: corpo caloso, comissuras anterior e posterior",
      "Fibras de projeção: cápsula interna e coroa radiada",
    ],
    relacoes: "Envolve os núcleos da base e os ventrículos laterais.",
    vasos:
      "Artérias medulares profundas, ramos das cerebrais (território vulnerável à isquemia).",
    nervos: "—",
    clinica:
      "Esclerose múltipla produz placas desmielinizantes periventriculares. Lesão do fascículo arqueado causa afasia de condução (repetição prejudicada).",
  },

  /* ===================== telencéfalo: estruturas profundas ===================== */
  {
    id: "hipocampo",
    nome: "Hipocampo",
    latim: "Hippocampus",
    regiao: "Encéfalo",
    resumo:
      "Estrutura do lobo temporal medial essencial para formar novas memórias declarativas.",
    descricao:
      "Forma uma saliência no assoalho do corno inferior do ventrículo lateral. É composto pelo corno de Ámon (CA1–CA4), giro denteado e subículo. Sua eferência principal é o fórnice.",
    pontos: ["Corno de Ámon (CA1–CA4)", "Giro denteado", "Pé do hipocampo", "Fímbria"],
    relacoes:
      "Assoalho do corno temporal do ventrículo lateral; medialmente ao giro para-hipocampal.",
    vasos: "Artérias hipocampais (da cerebral posterior) e artéria corióidea anterior.",
    nervos:
      "Recebe o córtex entorrinal pela via perfurante; eferência pelo fórnice aos corpos mamilares.",
    clinica:
      "Lesão bilateral causa amnésia anterógrada (paciente H.M.). CA1 é muito sensível à hipóxia. Esclerose mesial temporal é causa frequente de epilepsia refratária.",
  },
  {
    id: "corpo-amigdaloide",
    nome: "Corpo amigdaloide (amígdala)",
    latim: "Corpus amygdaloideum",
    regiao: "Encéfalo",
    modelo: "Corpo amigdaloide e estria terminal.",
    resumo:
      "Complexo nuclear do lobo temporal medial ligado ao medo e ao processamento emocional.",
    descricao:
      "Massa de núcleos situada no úncus, anterior ao hipocampo e à extremidade do corno inferior do ventrículo lateral. Conecta-se ao hipotálamo pela estria terminal e pela via amigdalofugal ventral.",
    pontos: ["Núcleos basolaterais", "Núcleo central", "Núcleos corticomediais"],
    relacoes: "Anterior ao hipocampo; profunda ao úncus.",
    vasos: "Artéria corióidea anterior e ramos da cerebral média.",
    nervos: "Estria terminal até o hipotálamo e a área septal.",
    clinica:
      "Lesões bilaterais (com o polo temporal) causam a síndrome de Klüver-Bucy: placidez, hiperoralidade e hipersexualidade.",
  },
  {
    id: "corpo-caloso",
    nome: "Corpo caloso",
    latim: "Corpus callosum",
    regiao: "Encéfalo",
    resumo: "A maior comissura do encéfalo, que une os dois hemisférios cerebrais.",
    descricao:
      "Lâmina de cerca de 200 milhões de fibras no fundo da fissura longitudinal. Partes: rostro, joelho, tronco e esplênio. Forma o teto dos ventrículos laterais.",
    pontos: [
      "Rostro e joelho (fibras frontais: fórceps menor)",
      "Tronco",
      "Esplênio (fibras occipitais: fórceps maior)",
    ],
    relacoes: "Abaixo do giro do cíngulo; acima do septo pelúcido e do fórnice.",
    vasos: "Artéria pericalosa (da cerebral anterior); esplênio pela cerebral posterior.",
    nervos: "—",
    clinica:
      "Calosotomia em epilepsia refratária gera a síndrome de desconexão inter-hemisférica. Agenesia do corpo caloso pode ser assintomática. Lesões do esplênio são vistas em várias encefalopatias.",
  },
  {
    id: "fornice",
    nome: "Fórnice",
    latim: "Fornix",
    regiao: "Encéfalo",
    resumo: "Feixe arqueado que leva as eferências do hipocampo aos corpos mamilares.",
    descricao:
      "Começa como fímbria do hipocampo, forma os pilares posteriores, une-se no corpo do fórnice (sob o corpo caloso) e desce pelas colunas até os corpos mamilares. A comissura do fórnice conecta os dois hipocampos.",
    pontos: [
      "Pilares (crura)",
      "Comissura do fórnice",
      "Corpo",
      "Colunas",
      "Forame interventricular (entre a coluna e o tálamo)",
    ],
    relacoes:
      "Abaixo do corpo caloso, unido a ele pelo septo pelúcido; forma a margem do forame interventricular.",
    vasos: "Artérias pericalosas e corióideas.",
    nervos:
      "Parte do circuito de Papez (hipocampo → fórnice → corpos mamilares → tálamo anterior → cíngulo).",
    clinica:
      "Lesão bilateral do fórnice (cirurgia de terceiro ventrículo, cistos coloides) causa amnésia anterógrada.",
  },
  {
    id: "nucleo-caudado",
    nome: "Núcleo caudado",
    latim: "Nucleus caudatus",
    regiao: "Encéfalo",
    resumo: "Núcleo da base em forma de C que acompanha o ventrículo lateral.",
    descricao:
      "Dividido em cabeça (na parede lateral do corno frontal), corpo e cauda (no teto do corno temporal). Com o putame forma o estriado, principal entrada dos núcleos da base.",
    pontos: [
      "Cabeça",
      "Corpo",
      "Cauda",
      "Pontes de substância cinzenta com o putame (estriado)",
    ],
    relacoes:
      "Separado do núcleo lentiforme pelo ramo anterior da cápsula interna; separado do tálamo pelo sulco terminal.",
    vasos:
      "Artérias lenticuloestriadas (cerebral média) e artéria recorrente de Heubner (cerebral anterior).",
    nervos: "Recebe projeções dopaminérgicas da substância negra (via nigroestriatal).",
    clinica:
      "Na doença de Huntington há atrofia do caudado (dilatação dos cornos frontais) e coreia.",
  },
  {
    id: "nucleo-lentiforme",
    nome: "Núcleo lentiforme (putame e globo pálido)",
    latim: "Nucleus lentiformis",
    regiao: "Encéfalo",
    modelo: "Putame e globo pálido.",
    resumo: "Núcleos da base em forma de lente, lateral à cápsula interna.",
    descricao:
      "O putame (lateral) faz parte do estriado; o globo pálido (medial) é a principal saída dos núcleos da base para o tálamo. Participam do controle dos movimentos voluntários.",
    pontos: ["Putame", "Globo pálido lateral e medial", "Lâmina medular"],
    relacoes:
      "Lateralmente: cápsula externa, claustro e ínsula. Medialmente: cápsula interna.",
    vasos: "Artérias lenticuloestriadas (ramos da cerebral média).",
    nervos: "Alças lenticular e fascículo lenticular para o tálamo.",
    clinica:
      "As lenticuloestriadas são as 'artérias do AVC hemorrágico hipertensivo' (putame é o local mais comum). Doença de Wilson acomete o putame.",
  },
  {
    id: "sistema-ventricular",
    nome: "Sistema ventricular",
    latim: "Systema ventriculare",
    regiao: "Encéfalo",
    modelo:
      "Ventrículos laterais, terceiro ventrículo, aqueduto do mesencéfalo, quarto ventrículo e forames interventriculares.",
    resumo: "Cavidades encefálicas preenchidas por líquido cerebrospinal.",
    descricao:
      "Os ventrículos laterais (cornos frontal, occipital e temporal, corpo e átrio) comunicam-se com o terceiro ventrículo pelos forames interventriculares (de Monro). O aqueduto do mesencéfalo liga o terceiro ao quarto ventrículo, que se abre no espaço subaracnóideo pelas aberturas mediana (Magendie) e laterais (Luschka).",
    pontos: [
      "Ventrículos laterais",
      "Forames interventriculares (Monro)",
      "Terceiro ventrículo",
      "Aqueduto do mesencéfalo (Sylvius)",
      "Quarto ventrículo e aberturas mediana e laterais",
      "Plexos corióideos",
    ],
    relacoes:
      "Terceiro ventrículo entre os tálamos; quarto ventrículo entre a ponte/bulbo e o cerebelo.",
    vasos: "Plexos corióideos: artérias corióideas anterior e posteriores.",
    nervos: "—",
    clinica:
      "O líquor é produzido pelos plexos corióideos (~500 mL/dia) e absorvido nas granulações aracnóideas. Estenose do aqueduto causa hidrocefalia não comunicante. Derivação ventriculoperitoneal.",
  },

  /* ===================== diencéfalo ===================== */
  {
    id: "talamo",
    nome: "Tálamo",
    latim: "Thalamus",
    regiao: "Encéfalo",
    modelo: "Tálamo e corpos geniculados lateral e medial.",
    resumo:
      "Grande massa ovoide de núcleos que retransmite quase toda informação sensitiva ao córtex.",
    descricao:
      "Forma as paredes laterais do terceiro ventrículo; os dois tálamos costumam unir-se pela aderência intertalâmica. A lâmina medular interna divide-o em grupos anterior, medial e lateral.",
    pontos: [
      "Núcleo anterior (circuito de Papez)",
      "Núcleos ventral posterolateral e posteromedial (sensibilidade do corpo e da face)",
      "Núcleos ventral anterior e ventral lateral (motor)",
      "Corpos geniculados lateral (visão) e medial (audição)",
      "Pulvinar",
    ],
    relacoes:
      "Medialmente, terceiro ventrículo; lateralmente, ramo posterior da cápsula interna; acima, o corpo do ventrículo lateral.",
    vasos:
      "Artérias talamoperfurantes e talamogeniculadas (cerebral posterior e comunicante posterior).",
    nervos: "Radiações talâmicas pela cápsula interna.",
    clinica:
      "Síndrome talâmica (Dejerine-Roussy): hemi-hipoestesia contralateral seguida de dor neuropática intensa após AVC.",
  },
  {
    id: "hipotalamo",
    nome: "Hipotálamo",
    latim: "Hypothalamus",
    regiao: "Encéfalo",
    modelo: "Hipotálamo, corpos mamilares e túber cinéreo.",
    resumo: "Centro de controle autonômico e endócrino, que mantém a homeostase.",
    descricao:
      "Forma o assoalho e a parte inferior das paredes do terceiro ventrículo. Controla temperatura, fome, sede, ritmo circadiano e a hipófise (pelo infundíbulo e pelo sistema porta-hipofisário).",
    pontos: [
      "Núcleos supraóptico e paraventricular (ADH e ocitocina)",
      "Núcleo supraquiasmático (ritmo circadiano)",
      "Túber cinéreo e eminência mediana",
      "Corpos mamilares",
    ],
    relacoes:
      "Quiasma óptico anteriormente; corpos mamilares posteriormente; hipófise abaixo, pelo infundíbulo.",
    vasos: "Ramos do círculo arterial do cérebro (de Willis).",
    nervos: "Fórnice (aferência dos corpos mamilares); trato hipotálamo-hipofisial.",
    clinica:
      "Diabetes insípido central por lesão dos núcleos supraóptico/paraventricular. Na síndrome de Wernicke-Korsakoff (deficiência de tiamina) os corpos mamilares atrofiam.",
  },

  /* ===================== tronco encefálico e cerebelo ===================== */
  {
    id: "mesencefalo",
    nome: "Mesencéfalo",
    latim: "Mesencephalon",
    regiao: "Encéfalo",
    modelo: "Mesencéfalo, pedúnculos cerebrais, colículos e fossa interpeduncular.",
    resumo: "Porção superior do tronco encefálico, atravessada pelo aqueduto.",
    descricao:
      "Formado pelo teto (colículos superiores e inferiores, posterior ao aqueduto) e pelos pedúnculos cerebrais (tegmento, substância negra e base). Contém os núcleos dos nervos oculomotor (III) e troclear (IV).",
    pontos: [
      "Colículos superiores (reflexos visuais) e inferiores (via auditiva)",
      "Pedúnculos cerebrais e fossa interpeduncular",
      "Substância negra e núcleo rubro",
      "Aqueduto do mesencéfalo",
      "Saída do NC III (fossa interpeduncular) e do NC IV (dorsal)",
    ],
    relacoes:
      "Passa pela incisura do tentório; artéria cerebral posterior e superior do cerebelo o contornam.",
    vasos: "Ramos da artéria basilar, cerebral posterior e cerebelar superior.",
    nervos: "Núcleos dos NC III e IV.",
    clinica:
      "Degeneração da substância negra na doença de Parkinson. Síndrome de Weber: lesão da base do pedúnculo com paralisia do NC III ipsilateral e hemiparesia contralateral. Síndrome de Parinaud (lesão do teto).",
  },
  {
    id: "ponte",
    nome: "Ponte",
    latim: "Pons",
    regiao: "Encéfalo",
    resumo: "Parte média do tronco encefálico, que liga o cérebro ao cerebelo.",
    descricao:
      "A parte basilar (anterior) contém os núcleos pontinos e as fibras transversais que formam os pedúnculos cerebelares médios. O tegmento contém os núcleos dos NC V, VI, VII e VIII.",
    pontos: [
      "Sulco basilar (artéria basilar)",
      "Pedúnculos cerebelares médios",
      "Saída do NC V (face lateral)",
      "Sulco bulbopontino (NC VI, VII e VIII)",
      "Colículo facial (assoalho do IV ventrículo)",
    ],
    relacoes:
      "Anteriormente, artéria basilar e clivo; posteriormente, quarto ventrículo e cerebelo.",
    vasos: "Ramos pontinos da artéria basilar.",
    nervos: "Núcleos dos NC V, VI, VII e VIII.",
    clinica:
      "Trombose da basilar com infarto da base da ponte causa a síndrome do encarceramento (locked-in): tetraplegia e anartria com consciência e movimentos oculares verticais preservados. Mielinólise pontina central por correção rápida da hiponatremia.",
  },
  {
    id: "bulbo",
    nome: "Bulbo (medula oblonga)",
    latim: "Medulla oblongata",
    regiao: "Encéfalo",
    resumo:
      "Parte inferior do tronco encefálico, com centros vitais da respiração e da circulação.",
    descricao:
      "Continua-se com a medula espinal ao nível do forame magno. Na face anterior estão as pirâmides (decussação motora) e as olivas. Contém os núcleos dos NC IX, X, XI e XII.",
    pontos: [
      "Pirâmides e decussação das pirâmides",
      "Olivas",
      "Sulco pré-olivar (NC XII) e retro-olivar (NC IX, X e XI)",
      "Tubérculos grácil e cuneiforme",
      "Pedúnculos cerebelares inferiores",
    ],
    relacoes:
      "Acima do forame magno; artérias vertebrais à frente; quarto ventrículo (parte inferior) atrás.",
    vasos: "Artérias vertebrais, espinal anterior e cerebelar inferior posterior (PICA).",
    nervos:
      "Núcleos dos NC IX, X, XI e XII; núcleo do trato solitário; centros respiratórios.",
    clinica:
      "Síndrome bulbar lateral (Wallenberg, oclusão da PICA ou vertebral): disfagia, rouquidão, ataxia ipsilateral, síndrome de Horner, perda termoalgésica cruzada. Herniação das tonsilas comprime o bulbo e causa parada respiratória.",
  },
  {
    id: "cerebelo",
    nome: "Cerebelo",
    latim: "Cerebellum",
    regiao: "Encéfalo",
    resumo: "Órgão que coordena o movimento, o equilíbrio e o tônus muscular.",
    descricao:
      "Situado na fossa posterior, sob o tentório. Formado pelo verme (mediano) e pelos hemisférios, com córtex muito pregueado (folhas) e núcleos profundos (denteado, emboliforme, globoso e fastigial). Liga-se ao tronco pelos pedúnculos cerebelares superior, médio e inferior.",
    pontos: [
      "Verme e hemisférios",
      "Lobos anterior, posterior e floculonodular",
      "Tonsilas cerebelares",
      "Núcleos profundos (denteado, interpósito, fastigial)",
      "Árvore da vida (substância branca)",
    ],
    relacoes:
      "Atrás da ponte e do bulbo, separado deles pelo quarto ventrículo; tentório do cerebelo acima.",
    vasos:
      "Artérias cerebelares superior, inferior anterior (AICA) e inferior posterior (PICA).",
    nervos:
      "Aferências pelos pedúnculos inferior e médio; eferências pelo pedúnculo superior.",
    clinica:
      "Lesões causam ataxia ipsilateral, dismetria, disdiadococinesia, tremor de intenção e nistagmo. Lesão do verme causa ataxia de tronco (alcoolismo). Infartos cerebelares podem causar hidrocefalia aguda por compressão do quarto ventrículo.",
  },

  /* ===================== visão ===================== */
  {
    id: "via-optica",
    nome: "Via óptica (nervo, quiasma e trato ópticos)",
    latim: "Nervus opticus, chiasma opticum, tractus opticus",
    regiao: "Encéfalo",
    modelo: "Nervos ópticos, quiasma óptico e tratos ópticos.",
    resumo: "Caminho das fibras visuais da retina até o corpo geniculado lateral.",
    descricao:
      "O nervo óptico (NC II) é um trato do SNC envolto pelas meninges. No quiasma, as fibras das hemirretinas nasais cruzam; os tratos ópticos levam ao corpo geniculado lateral as informações do campo visual contralateral.",
    pontos: [
      "Parte intraorbital, intracanalicular e intracraniana do nervo",
      "Quiasma óptico",
      "Tratos ópticos",
      "Corpo geniculado lateral",
    ],
    relacoes:
      "O quiasma fica acima da sela turca e da hipófise; artérias carótidas internas lateralmente.",
    vasos:
      "Artéria oftálmica e artéria central da retina; ramos do círculo arterial do cérebro.",
    nervos: "—",
    clinica:
      "Lesão do nervo: cegueira monocular. Lesão do quiasma (adenoma hipofisário): hemianopsia bitemporal. Lesão do trato: hemianopsia homônima contralateral. Papiledema na hipertensão intracraniana.",
  },
  {
    id: "bulbo-do-olho",
    nome: "Bulbo do olho",
    latim: "Bulbus oculi",
    regiao: "Cabeça",
    resumo: "Órgão da visão, alojado na órbita.",
    descricao:
      "Formado por três túnicas: fibrosa (esclera e córnea), vascular (corioide, corpo ciliar e íris) e interna (retina). Contém humor aquoso, lente e corpo vítreo.",
    pontos: [
      "Córnea e esclera",
      "Íris, pupila e corpo ciliar",
      "Lente",
      "Retina, mácula e disco do nervo óptico",
      "Câmaras anterior e posterior",
    ],
    relacoes:
      "Envolto pela bainha do bulbo (cápsula de Tenon); músculos extrínsecos inseridos na esclera.",
    vasos: "Artéria oftálmica: artéria central da retina e artérias ciliares.",
    nervos:
      "NC II (visão); nervos ciliares (V1, simpático e parassimpático via gânglio ciliar).",
    clinica:
      "Glaucoma (aumento da pressão intraocular), descolamento de retina, oclusão da artéria central da retina ('mancha vermelho-cereja'). Catarata: opacificação da lente.",
  },
];
