// Textos de visão geral dos sistemas (página /sistema/:id).

export const VISOES = {
  esqueletico: {
    titulo: "Sistema esquelético",
    introducao:
      "O esqueleto do adulto tem cerca de 206 ossos, divididos em esqueleto axial (80) e apendicular (126). Além de sustentar o corpo e servir de alavanca para os músculos, os ossos protegem órgãos, produzem células do sangue (medula vermelha), armazenam cálcio e fósforo e participam do equilíbrio ácido-base.",
    secoes: [
      {
        titulo: "Classificação dos ossos pela forma",
        itens: [
          [
            "Longos",
            "Comprimento maior que largura, com diáfise e duas epífises (fêmur, úmero, falanges).",
          ],
          [
            "Curtos",
            "Dimensões semelhantes, com predomínio de osso esponjoso (ossos do carpo e do tarso).",
          ],
          [
            "Planos",
            "Finos e achatados, com duas lâminas compactas e díploe entre elas (parietal, esterno, escápula).",
          ],
          ["Irregulares", "Forma complexa (vértebras, esfenoide, osso do quadril)."],
          [
            "Pneumáticos",
            "Contêm cavidades com ar, os seios (frontal, maxila, esfenoide, etmoide).",
          ],
          [
            "Sesamoides",
            "Desenvolvem-se dentro de tendões (patela, pisiforme, sesamoides do hálux).",
          ],
        ],
      },
      {
        titulo: "Estrutura de um osso longo",
        itens: [
          ["Diáfise", "Corpo tubular de osso compacto, com a cavidade medular."],
          [
            "Epífises",
            "Extremidades de osso esponjoso cobertas por cartilagem articular.",
          ],
          [
            "Metáfise e lâmina epifisial",
            "Zona de crescimento em comprimento até a fusão (linha epifisial no adulto).",
          ],
          [
            "Periósteo",
            "Membrana externa, vascularizada e sensível à dor; forma osso novo nas fraturas.",
          ],
          ["Endósteo", "Reveste a cavidade medular."],
          [
            "Medula óssea",
            "Vermelha (hematopoética) nos ossos planos e epífises do adulto; amarela (gordura) nas diáfises.",
          ],
          [
            "Artéria nutrícia",
            "Entra pelo forame nutrício e irriga a medula e o osso compacto interno.",
          ],
        ],
      },
      {
        titulo: "Ossificação",
        itens: [
          [
            "Intramembranosa",
            "Direto do mesênquima, sem molde cartilagíneo (ossos da calvária, face, clavícula).",
          ],
          [
            "Endocondral",
            "Substitui um molde de cartilagem hialina (a maioria dos ossos).",
          ],
          [
            "Centros de ossificação",
            "Primário na diáfise (vida fetal) e secundários nas epífises (após o nascimento).",
          ],
          [
            "Idade óssea",
            "A sequência de aparecimento e fusão dos centros permite estimar a idade (radiografia da mão).",
          ],
        ],
      },
    ],
    glossario: {
      titulo: "Glossário de acidentes ósseos",
      texto:
        "Acidentes ósseos são as saliências, depressões e aberturas da superfície dos ossos. Indicam onde se fixam músculos e ligamentos, por onde passam vasos e nervos e onde os ossos se articulam.",
      itens: [
        [
          "Forame",
          "Abertura que atravessa o osso, por onde passam vasos e nervos (forame magno, forame obturado).",
        ],
        ["Canal", "Forame longo, em túnel (canal carótico, canal da mandíbula)."],
        ["Meato", "Canal curto que se abre numa cavidade (meato acústico externo)."],
        [
          "Fissura",
          "Fenda estreita entre ossos ou partes de um osso (fissura orbital superior).",
        ],
        [
          "Incisura",
          "Entalhe na margem de um osso (incisura isquiática maior, incisura jugular).",
        ],
        ["Fossa", "Depressão rasa e larga (fossa do olécrano, fossa ilíaca)."],
        ["Fóvea", "Depressão pequena (fóvea da cabeça do fêmur, fóveas costais)."],
        [
          "Sulco",
          "Depressão alongada que aloja vaso, nervo ou tendão (sulco do nervo radial).",
        ],
        ["Seio", "Cavidade dentro de um osso, geralmente com ar (seio maxilar)."],
        [
          "Processo",
          "Projeção de qualquer forma (processo mastoide, processo coracoide).",
        ],
        [
          "Espinha",
          "Projeção pontiaguda (espinha isquiática, espinha ilíaca anterossuperior).",
        ],
        [
          "Tuberosidade",
          "Elevação grande e rugosa para inserção muscular (tuberosidade da tíbia).",
        ],
        ["Tubérculo", "Elevação pequena e arredondada (tubérculo maior do úmero)."],
        ["Túber", "Elevação grande e arredondada (túber isquiático, túber do calcâneo)."],
        ["Trocanter", "Grande processo exclusivo do fêmur (trocanter maior e menor)."],
        ["Protuberância", "Saliência arredondada (protuberância occipital externa)."],
        ["Eminência", "Elevação discreta (eminência intercondilar)."],
        ["Crista", "Margem óssea saliente e longa (crista ilíaca)."],
        ["Linha", "Elevação estreita, menos marcada que a crista (linha áspera)."],
        ["Margem", "Borda de um osso plano (margem medial da escápula)."],
        ["Cabeça", "Extremidade articular arredondada (cabeça do fêmur)."],
        ["Colo", "Parte estreitada entre a cabeça e o corpo (colo do fêmur)."],
        ["Côndilo", "Saliência articular arredondada (côndilos do fêmur)."],
        [
          "Epicôndilo",
          "Saliência não articular acima de um côndilo (epicôndilo medial do úmero).",
        ],
        ["Tróclea", "Superfície articular em forma de polia (tróclea do úmero)."],
        [
          "Face articular",
          "Superfície lisa coberta por cartilagem, onde o osso se articula.",
        ],
        ["Maléolo", "Saliência arredondada no tornozelo (maléolos medial e lateral)."],
        ["Hâmulo", "Processo em forma de gancho (hâmulo do hamato)."],
      ],
    },
  },
  articular: {
    titulo: "Sistema articular",
    introducao:
      "As articulações (junturas) unem os ossos e definem quanto e como eles se movem. A artrologia estuda os tipos de articulação e seus componentes: cartilagem articular, cápsula, membrana sinovial, ligamentos e estruturas acessórias como discos, meniscos e lábios. No modelo, discos intervertebrais, membranas interósseas e o ligamento plantar longo são malhas reais; cápsulas, ligamentos, meniscos e lábios são esquemáticos.",
    secoes: [
      {
        titulo: "Classificação estrutural",
        itens: [
          [
            "Fibrosas",
            "Tecido conjuntivo denso: suturas do crânio, sindesmoses (membrana interóssea) e gonfoses (dente no alvéolo).",
          ],
          [
            "Cartilagíneas",
            "Sincondroses (cartilagem hialina, como a lâmina epifisária) e sínfises (fibrocartilagem: discos intervertebrais, sínfise púbica).",
          ],
          [
            "Sinoviais",
            "Cavidade com líquido sinovial, cápsula e cartilagem hialina: as articulações móveis dos membros.",
          ],
        ],
      },
      {
        titulo: "Tipos de articulação sinovial",
        itens: [
          ["Plana", "Deslizamento: acromioclavicular, intercarpais, zigapofisárias."],
          [
            "Gínglimo (dobradiça)",
            "Uniaxial, flexão e extensão: umeroulnar, interfalângicas.",
          ],
          [
            "Trocoide (pivô)",
            "Rotação em torno de um eixo: radioulnar proximal, atlantoaxial mediana.",
          ],
          ["Condilar / elipsóidea", "Biaxial: radiocarpal, metacarpofalângicas."],
          ["Selar", "Biaxial em sela: carpometacarpal do polegar."],
          ["Esferóidea", "Multiaxial: ombro e quadril."],
        ],
      },
      {
        titulo: "Componentes de uma articulação sinovial",
        itens: [
          [
            "Cartilagem articular",
            "Hialina, sem vasos nem nervos; nutrida pelo líquido sinovial.",
          ],
          [
            "Cápsula fibrosa",
            "Envolve a articulação; seus espessamentos são os ligamentos capsulares.",
          ],
          [
            "Membrana sinovial",
            "Reveste a cápsula por dentro e produz o líquido sinovial.",
          ],
          [
            "Ligamentos",
            "Extracapsulares (colaterais) ou intracapsulares (cruzados do joelho).",
          ],
          [
            "Discos e meniscos",
            "Fibrocartilagem que melhora o encaixe e amortece (ATM, joelho, punho).",
          ],
          [
            "Lábios",
            "Anéis de fibrocartilagem que aprofundam cavidades rasas (glenoide, acetábulo).",
          ],
        ],
      },
    ],
  },
  respiratorio: {
    titulo: "Sistema respiratório",
    introducao:
      "Leva o ar até os alvéolos e faz a troca gasosa: entra oxigênio no sangue e sai gás carbônico. No modelo, os pulmões estão separados em lobos (BodyParts3D) e foram acrescentados, de forma esquemática, os seios paranasais, as cartilagens da laringe com as pregas vocais e a pleura.",
    secoes: [
      {
        titulo: "Caminho do ar",
        itens: [
          [
            "Nariz e cavidade nasal",
            "Filtram, aquecem e umedecem o ar; os seios paranasais se abrem aqui.",
          ],
          ["Faringe", "Cruzamento com a via digestiva."],
          ["Laringe", "Protege a via aérea (epiglote) e produz a voz (pregas vocais)."],
          [
            "Traqueia e brônquios",
            "Anéis de cartilagem em C mantêm a via aberta; a carina fica em T4–T5.",
          ],
          [
            "Bronquíolos e alvéolos",
            "Onde acontece a troca gasosa, através da membrana alveolocapilar.",
          ],
        ],
      },
      {
        titulo: "Pulmões",
        itens: [
          [
            "Direito",
            "Três lobos (superior, médio, inferior), fissuras oblíqua e horizontal.",
          ],
          [
            "Esquerdo",
            "Dois lobos (superior com a língula, e inferior), incisura cardíaca.",
          ],
          ["Pleura", "Visceral e parietal, com a cavidade pleural entre elas."],
        ],
      },
    ],
  },
  digestorio: {
    titulo: "Sistema digestório",
    introducao:
      "Transforma o alimento em nutrientes absorvíveis e elimina o que sobra. No modelo, o colo está dividido em segmentos e os dentes em grupos (BodyParts3D); língua, glândulas salivares, faringe, vias biliares e omento maior são esquemáticos.",
    secoes: [
      {
        titulo: "Tubo digestivo",
        itens: [
          ["Boca", "Mastigação, saliva e formação do bolo."],
          ["Faringe e esôfago", "Deglutição e peristaltismo."],
          [
            "Estômago",
            "Digestão ácida das proteínas; cárdia, fundo, corpo, antro e piloro.",
          ],
          [
            "Intestino delgado",
            "Duodeno, jejuno e íleo: absorção da maior parte dos nutrientes.",
          ],
          [
            "Intestino grosso",
            "Ceco, colos e reto: absorção de água e formação das fezes.",
          ],
        ],
      },
      {
        titulo: "Glândulas anexas",
        itens: [
          ["Glândulas salivares", "Parótida, submandibular e sublingual."],
          ["Fígado e vias biliares", "Produção e armazenamento da bile."],
          ["Pâncreas", "Enzimas digestivas (exócrino) e insulina/glucagon (endócrino)."],
        ],
      },
    ],
  },
  endocrino: {
    titulo: "Sistema endócrino e linfático",
    introducao:
      "Glândulas que regulam o corpo por hormônios e órgãos que defendem o corpo e drenam a linfa. A tireoide, as paratireoides, as tonsilas, os linfonodos e o ducto torácico foram acrescentados de forma esquemática.",
    secoes: [
      {
        titulo: "Glândulas endócrinas",
        itens: [
          ["Hipófise", "A 'glândula mestra', sob o hipotálamo, na sela turca."],
          ["Tireoide e paratireoides", "Metabolismo (T3/T4) e cálcio (PTH)."],
          ["Suprarrenais", "Cortisol, aldosterona e adrenalina."],
          ["Pâncreas endócrino", "Insulina e glucagon nas ilhotas."],
          ["Pineal", "Melatonina e ritmo circadiano."],
        ],
      },
      {
        titulo: "Sistema linfático",
        itens: [
          [
            "Órgãos primários",
            "Medula óssea e timo: formação e maturação dos linfócitos.",
          ],
          ["Órgãos secundários", "Baço, tonsilas e linfonodos: resposta imune."],
          [
            "Vias",
            "Vasos linfáticos, troncos, ducto torácico e ducto linfático direito.",
          ],
        ],
      },
    ],
  },
  muscular: {
    titulo: "Sistema muscular",
    introducao:
      "O corpo tem mais de 600 músculos esqueléticos, cerca de 40% da massa corporal. Cada um vai de um osso a outro (ou à pele, na face) atravessando uma ou mais articulações: ao se contrair, aproxima seus pontos de fixação e produz movimento. Também mantêm a postura, estabilizam as articulações e produzem calor.",
    secoes: [
      {
        titulo: "Partes e fixações",
        itens: [
          [
            "Origem",
            "Fixação mais proximal ou mais fixa, que se move menos durante a contração.",
          ],
          ["Inserção", "Fixação mais distal ou mais móvel, puxada em direção à origem."],
          ["Ventre", "Parte carnosa, contrátil, do músculo."],
          ["Tendão", "Cordão de tecido conjuntivo denso que liga o ventre ao osso."],
          [
            "Aponeurose",
            "Tendão achatado em lâmina (aponeurose do oblíquo externo, gálea).",
          ],
        ],
      },
      {
        titulo: "Forma e disposição das fibras",
        itens: [
          [
            "Fusiformes",
            "Fibras paralelas que convergem nas extremidades (bíceps braquial).",
          ],
          [
            "Peniformes",
            "Fibras oblíquas ao tendão: uni, bi ou multipenados; mais força, menos amplitude (deltoide, reto femoral).",
          ],
          ["Planos", "Fibras paralelas em lâmina, com aponeurose (oblíquo externo)."],
          [
            "Esfíncteres",
            "Fibras circulares ao redor de um orifício (orbicular da boca).",
          ],
          ["Com vários ventres ou cabeças", "Bíceps, tríceps, quadríceps, digástrico."],
        ],
      },
      {
        titulo: "Função no movimento",
        itens: [
          [
            "Agonista",
            "Principal responsável por um movimento (braquial na flexão do cotovelo).",
          ],
          ["Antagonista", "Faz o movimento oposto e relaxa para permiti-lo (tríceps)."],
          ["Sinergista", "Auxilia o agonista ou elimina movimentos indesejados."],
          [
            "Fixador",
            "Estabiliza o osso de origem para que o agonista atue (romboides fixando a escápula).",
          ],
        ],
      },
      {
        titulo: "Como ler o atlas",
        itens: [
          [
            "Peças individuais",
            "Cada músculo é uma peça própria; os grupos (manguito rotador, quadríceps, isquiotibiais) acendem todos os seus membros.",
          ],
          [
            "Origem e inserção no 3D",
            "Com 'Acidentes' ligado, o músculo selecionado mostra pontos verdes (origem) e roxos (inserção) onde encosta nos ossos.",
          ],
          [
            "Do osso ao músculo",
            "A ficha de cada osso lista os músculos que nascem e terminam nele.",
          ],
        ],
      },
    ],
    glossario: {
      titulo: "Glossário",
      texto:
        "Termos que aparecem nas fichas dos músculos e na descrição dos compartimentos.",
      itens: [
        [
          "Fáscia",
          "Lâmina de tecido conjuntivo que envolve músculos e grupos musculares.",
        ],
        ["Septo intermuscular", "Fáscia que separa os compartimentos de um membro."],
        [
          "Compartimento",
          "Grupo de músculos com função e inervação comuns, delimitado por fáscias e ossos.",
        ],
        [
          "Retináculo",
          "Faixa fibrosa que mantém os tendões no lugar ao cruzar uma articulação.",
        ],
        ["Bainha sinovial", "Tubo com líquido que reduz o atrito de um tendão."],
        ["Bolsa sinovial", "Saco com líquido entre tendão e osso ou pele."],
        [
          "Unidade motora",
          "Um neurônio motor e todas as fibras musculares que ele inerva.",
        ],
        ["Miótomo", "Grupo de músculos inervado por uma mesma raiz espinal."],
        ["Contração isométrica", "Gera tensão sem mudar o comprimento do músculo."],
        ["Contração concêntrica", "O músculo encurta enquanto produz força."],
        ["Contração excêntrica", "O músculo se alonga sob tensão (descer uma escada)."],
        ["Tônus", "Leve contração permanente do músculo em repouso."],
      ],
    },
  },
  "genital-feminino": {
    titulo: "Sistema genital feminino e mamas",
    introducao:
      "Produz os oócitos e os hormônios sexuais (estrogênios e progesterona), recebe os espermatozoides, abriga a gestação e permite o parto; as mamas produzem o leite. No atlas, o corpo feminino tem pele própria (mamas, contorno e vulva) e as peças deste sistema são modelos esquemáticos com dimensões médias, posicionados na pelve e no tórax.",
    secoes: [
      {
        titulo: "Órgãos internos",
        itens: [
          ["Ovários", "Gônadas: folículos, oócitos e hormônios; presos pelo mesovário."],
          [
            "Tubas uterinas",
            "Infundíbulo com fímbrias, ampola (fecundação), istmo e parte uterina.",
          ],
          [
            "Útero",
            "Fundo, corpo, istmo e colo; em anteversão e anteflexão sobre a bexiga.",
          ],
          [
            "Vagina",
            "Canal fibromuscular do colo ao vestíbulo; fórnice em torno do colo.",
          ],
        ],
      },
      {
        titulo: "Ligamentos",
        itens: [
          ["Largo", "Dupla lâmina de peritônio: mesométrio, mesossalpinge e mesovário."],
          [
            "Redondo",
            "Do corno do útero ao lábio maior, pelo canal inguinal; mantém a anteversão.",
          ],
          [
            "Útero-ovárico",
            "Do ovário ao ângulo do útero (resto do gubernáculo, com o redondo).",
          ],
          ["Suspensor do ovário", "Leva os vasos ováricos da parede da pelve ao ovário."],
        ],
      },
      {
        titulo: "Vulva (órgãos externos)",
        itens: [
          ["Monte do púbis e lábios maiores", "Gordura e pele; homólogos do escroto."],
          [
            "Lábios menores",
            "Delimitam o vestíbulo; formam prepúcio e frênulo do clitóris.",
          ],
          ["Clitóris", "Glande, corpo e ramos; homólogo do pênis."],
          [
            "Vestíbulo",
            "Óstios da uretra e da vagina, hímen e ductos das glândulas vestibulares.",
          ],
          [
            "Bulbos e glândulas vestibulares",
            "Tecido erétil e glândulas de Bartholin, dos lados do óstio da vagina.",
          ],
        ],
      },
      {
        titulo: "Mama",
        itens: [
          ["Glândula mamária", "15 a 20 lobos em raio, com processo axilar."],
          ["Ductos e seios lactíferos", "Um ducto por lobo, abrindo-se na papila."],
          ["Papila e aréola", "No centro; a papila marca o dermátomo T4."],
          [
            "Corpo adiposo e ligamentos suspensores",
            "Dão forma e sustentação; tumor que os traciona retrai a pele.",
          ],
        ],
      },
      {
        titulo: "Diferenças em relação ao corpo masculino",
        itens: [
          [
            "Pelve",
            "Abertura superior oval e mais larga, ângulo subpúbico de cerca de 90° (no homem, 60°).",
          ],
          [
            "Uretra",
            "Curta (cerca de 4 cm), por isso as infecções urinárias são mais comuns.",
          ],
          [
            "Canal inguinal",
            "Contém o ligamento redondo em vez do funículo espermático.",
          ],
          ["Gordura", "Distribuição ginoide: quadris, nádegas, coxas e mamas."],
        ],
      },
    ],
  },
};
