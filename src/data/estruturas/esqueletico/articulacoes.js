// Artrologia: principais articulações.
//
// Uma articulação não tem malha própria: "ossos" lista os ossos (ou grupos) que
// a formam, destacados juntos no 3D. Campos próprios: classificacao, ligamentos,
// movimentos e musculos.

function art(dados) {
  return { tipo: "articulacao", grupo: "articulacoes", ...dados };
}

export default [
  {
    id: "articulacoes",
    nome: "Articulações (artrologia)",
    latim: "Juncturae",
    regiao: "Corpo todo",
    tipo: "grupo",
    grupo: null,
    resumo: "Conexões entre ossos: fibrosas, cartilagíneas e sinoviais.",
    descricao:
      "As articulações fibrosas (suturas, sindesmoses, gonfoses) e cartilagíneas (sincondroses e sínfises) permitem pouco ou nenhum movimento. As sinoviais têm cavidade articular, cápsula, membrana sinovial e cartilagem hialina, e são classificadas pela forma: plana, gínglimo, trocoide, condilar (elipsóidea), selar e esferóidea.",
    pontos: [
      "Fibrosas: suturas, sindesmoses e gonfoses",
      "Cartilagíneas: sincondroses (primárias) e sínfises (secundárias)",
      "Sinoviais: plana, gínglimo, trocoide, elipsóidea, selar e esferóidea",
      "Lei de Hilton: os nervos de uma articulação são os mesmos dos músculos que a movem",
    ],
    clinica:
      "Artrose (degeneração da cartilagem), artrite reumatoide (sinovite), luxações e entorses.",
  },
  art({
    id: "articulacao-temporomandibular",
    nome: "Articulação temporomandibular (ATM)",
    latim: "Articulatio temporomandibularis",
    regiao: "Cabeça",
    ossos: ["mandibula", "osso-temporal"],
    classificacao:
      "Sinovial, bicondilar, com disco articular que a divide em dois compartimentos (gínglimo no inferior, plana no superior).",
    resumo: "Articulação entre o côndilo da mandíbula e a fossa mandibular do temporal.",
    descricao:
      "Na abertura da boca, a cabeça da mandíbula primeiro gira no compartimento inferior e depois desliza com o disco para frente, sobre o tubérculo articular. As duas ATMs funcionam sempre juntas.",
    ligamentos: [
      "Ligamento lateral (temporomandibular)",
      "Ligamento esfenomandibular",
      "Ligamento estilomandibular",
      "Disco articular e zona bilaminar retrodiscal",
    ],
    movimentos:
      "Abaixamento e elevação, protrusão e retrusão, lateralidade (mastigação).",
    musculos:
      "Elevação: temporal, masseter e pterigóideo medial. Abaixamento e protrusão: pterigóideo lateral, digástrico e supra-hióideos.",
    vasos: "Artérias temporal superficial e maxilar.",
    nervos: "Nervos auriculotemporal e massetérico (V3).",
    clinica:
      "Disfunção temporomandibular (dor, estalos, deslocamento do disco). Luxação anterior: o côndilo fica à frente do tubérculo articular (redução por pressão para baixo e para trás).",
  }),
  art({
    id: "articulacoes-craniovertebrais",
    nome: "Articulações atlanto-occipital e atlantoaxiais",
    latim: "Articulationes atlantooccipitalis et atlantoaxiales",
    regiao: "Pescoço",
    ossos: ["osso-occipital", "atlas-c1", "axis-c2"],
    classificacao:
      "Atlanto-occipital: sinovial elipsóidea. Atlantoaxial mediana: sinovial trocoide. Atlantoaxiais laterais: sinoviais planas.",
    resumo:
      "Articulações sem disco entre o crânio, o atlas e o áxis, responsáveis pelos movimentos de 'sim' e 'não'.",
    descricao:
      "A atlanto-occipital (côndilos occipitais com o atlas) permite flexão-extensão e inclinação; a atlantoaxial mediana (dente do áxis no anel formado pelo arco anterior do atlas e o ligamento transverso) responde por cerca de metade da rotação cervical.",
    ligamentos: [
      "Membranas atlanto-occipitais anterior e posterior",
      "Ligamento cruciforme do atlas (ligamento transverso)",
      "Ligamentos alares",
      "Ligamento do ápice do dente",
      "Membrana tectória",
    ],
    movimentos:
      "Flexão, extensão e inclinação lateral da cabeça (atlanto-occipital); rotação (atlantoaxial).",
    musculos:
      "Suboccipitais, esternocleidomastóideo, esplênio, semiespinal da cabeça e pré-vertebrais.",
    vasos: "Artérias vertebrais.",
    nervos: "Ramos de C1 e C2.",
    clinica:
      "Instabilidade atlantoaxial na artrite reumatoide e na síndrome de Down; ruptura do ligamento transverso pode comprimir a medula.",
  }),
  art({
    id: "articulacoes-intervertebrais",
    nome: "Articulações intervertebrais",
    latim: "Articulationes intervertebrales",
    regiao: "Coluna vertebral",
    ossos: [
      "vertebras-cervicais",
      "vertebras-toracicas",
      "vertebras-lombares",
      "discos-intervertebrais",
    ],
    classificacao:
      "Entre os corpos: sínfises (discos intervertebrais). Entre os processos articulares: sinoviais planas (zigapofisárias).",
    resumo:
      "Conexões entre vértebras adjacentes pelos discos e pelas articulações dos processos articulares.",
    descricao:
      "Cada segmento móvel tem um disco e duas articulações zigapofisárias. A orientação das faces articulares define o movimento predominante de cada região.",
    ligamentos: [
      "Ligamento longitudinal anterior",
      "Ligamento longitudinal posterior",
      "Ligamentos amarelos (elásticos)",
      "Ligamentos interespinais e supraespinal",
      "Ligamento nucal (cervical)",
      "Ligamentos intertransversários",
    ],
    movimentos:
      "Flexão, extensão, inclinação lateral e rotação; amplitude maior nas regiões cervical e lombar.",
    musculos: "Eretor da espinha, transversoespinais, reto do abdome, oblíquos e psoas.",
    vasos: "Artérias segmentares (vertebrais, intercostais, lombares).",
    nervos:
      "Ramos meníngeos (discos) e ramos mediais dos ramos posteriores (zigapofisárias).",
    clinica:
      "Síndrome facetária, hérnia discal e hipertrofia do ligamento amarelo (estenose do canal). Bloqueio de ramo medial e radiofrequência na dor facetária.",
  }),
  art({
    id: "articulacoes-costovertebrais",
    nome: "Articulações costovertebrais e costotransversárias",
    latim: "Articulationes costovertebrales",
    regiao: "Tórax",
    ossos: ["costelas", "vertebras-toracicas"],
    classificacao: "Sinoviais planas.",
    resumo:
      "Articulações das costelas com os corpos e os processos transversos das vértebras torácicas.",
    descricao:
      "A cabeça da costela articula-se com duas vértebras e o disco entre elas (exceto 1ª, 10ª, 11ª e 12ª); o tubérculo articula-se com o processo transverso (até a 10ª).",
    ligamentos: [
      "Ligamento radiado da cabeça da costela",
      "Ligamento intra-articular",
      "Ligamentos costotransversários (superior, lateral e do colo)",
    ],
    movimentos:
      "Rotação do colo da costela: 'braço de bomba' (costelas superiores) e 'alça de balde' (inferiores) na respiração.",
    musculos: "Intercostais, escalenos, levantadores das costelas e diafragma.",
    vasos: "Artérias intercostais posteriores.",
    nervos: "Ramos posteriores dos nervos torácicos.",
    clinica:
      "Espondilite anquilosante pode fundir essas articulações e reduzir a expansibilidade torácica.",
  }),
  art({
    id: "articulacao-esternoclavicular",
    nome: "Articulação esternoclavicular",
    latim: "Articulatio sternoclavicularis",
    regiao: "Tórax",
    ossos: ["clavicula", "manubrio-do-esterno", "cartilagens-costais"],
    classificacao: "Sinovial selar, com disco articular (funcionalmente esferóidea).",
    resumo: "Única articulação entre o membro superior e o esqueleto axial.",
    descricao:
      "Une a extremidade esternal da clavícula ao manúbrio e à 1ª cartilagem costal. O disco articular divide a cavidade em duas e absorve choques transmitidos pelo membro.",
    ligamentos: [
      "Ligamentos esternoclaviculares anterior e posterior",
      "Ligamento interclavicular",
      "Ligamento costoclavicular (o mais forte)",
    ],
    movimentos: "Elevação, depressão, protração, retração e rotação da clavícula.",
    musculos: "Esternocleidomastóideo, subclávio, trapézio e peitoral maior.",
    vasos: "Artérias torácica interna e supraescapular.",
    nervos: "Nervos supraclavicular medial e para o subclávio.",
    clinica:
      "Luxação posterior é rara mas grave (compressão de traqueia e grandes vasos). Fraturas da clavícula são muito mais comuns que a luxação.",
  }),
  art({
    id: "articulacao-acromioclavicular",
    nome: "Articulação acromioclavicular",
    latim: "Articulatio acromioclavicularis",
    regiao: "Membro superior",
    ossos: ["clavicula", "escapula"],
    classificacao: "Sinovial plana.",
    resumo: "Articulação entre a extremidade acromial da clavícula e o acrômio.",
    descricao:
      "Pequena e pouco estável por si só; sua estabilidade depende sobretudo dos ligamentos coracoclaviculares.",
    ligamentos: [
      "Ligamento acromioclavicular",
      "Ligamento coracoclavicular: partes conoide e trapezoide",
    ],
    movimentos: "Deslizamentos e rotação da escápula sobre a clavícula.",
    musculos: "Trapézio e deltoide (sobre a articulação).",
    vasos: "Artérias supraescapular e toracoacromial.",
    nervos: "Nervos supraclavicular lateral, peitoral lateral e axilar.",
    clinica:
      "Luxação acromioclavicular ('ombro separado') em quedas sobre o ombro; classificação de Rockwood conforme a lesão dos coracoclaviculares.",
  }),
  art({
    id: "articulacao-do-ombro",
    nome: "Articulação do ombro (glenoumeral)",
    latim: "Articulatio humeri",
    regiao: "Membro superior",
    ossos: ["umero", "escapula"],
    classificacao: "Sinovial esferóidea (multiaxial).",
    resumo:
      "A articulação de maior amplitude do corpo, entre a cabeça do úmero e a cavidade glenoidal.",
    descricao:
      "A cabeça do úmero é cerca de quatro vezes maior que a cavidade glenoidal; a estabilidade depende do lábio glenoidal, da cápsula frouxa reforçada pelos ligamentos glenoumerais e, sobretudo, do manguito rotador.",
    ligamentos: [
      "Lábio glenoidal",
      "Ligamentos glenoumerais superior, médio e inferior",
      "Ligamento coracoumeral",
      "Ligamento transverso do úmero",
      "Arco coracoacromial (acima da articulação)",
    ],
    movimentos:
      "Flexão, extensão, abdução, adução, rotações medial e lateral e circundução.",
    musculos:
      "Manguito rotador (supraespinal, infraespinal, redondo menor, subescapular), deltoide, peitoral maior, latíssimo do dorso, redondo maior e bíceps.",
    vasos: "Artérias circunflexas do úmero e supraescapular.",
    nervos: "Nervos supraescapular, axilar e peitoral lateral.",
    clinica:
      "É a grande articulação mais luxada; 95% das luxações são anteriores (risco ao nervo axilar). Lesão de Bankart (lábio anteroinferior) e de Hill-Sachs (impressão na cabeça). Capsulite adesiva ('ombro congelado').",
  }),
  art({
    id: "articulacao-do-cotovelo",
    nome: "Articulação do cotovelo",
    latim: "Articulatio cubiti",
    regiao: "Membro superior",
    ossos: ["umero", "ulna", "radio"],
    classificacao:
      "Sinovial composta: umeroulnar (gínglimo), umerorradial e radioulnar proximal (trocoide), numa só cápsula.",
    resumo:
      "Articulação entre o úmero, a ulna e o rádio, que permite flexão-extensão e participa da pronossupinação.",
    descricao:
      "A tróclea encaixa-se na incisura troclear da ulna; o capítulo articula-se com a cabeça do rádio. No cotovelo estendido, olécrano e epicôndilos ficam alinhados; fletido a 90°, formam um triângulo.",
    ligamentos: [
      "Ligamento colateral ulnar (feixes anterior, posterior e oblíquo)",
      "Ligamento colateral radial",
      "Ligamento anular do rádio",
      "Ligamento quadrado",
    ],
    movimentos:
      "Flexão e extensão (umeroulnar); pronação e supinação (radioulnar proximal).",
    musculos: "Flexão: braquial, bíceps e braquiorradial. Extensão: tríceps e ancôneo.",
    vasos: "Rede articular do cotovelo (colaterais e recorrentes).",
    nervos: "Nervos musculocutâneo, radial, ulnar e mediano.",
    clinica:
      "Luxação posterior do cotovelo (a segunda mais comum). Epicondilites lateral e medial. Ruptura do colateral ulnar em arremessadores. Pronação dolorosa em crianças.",
  }),
  art({
    id: "articulacoes-radioulnares",
    nome: "Articulações radioulnares",
    latim: "Articulationes radioulnares",
    regiao: "Membro superior",
    ossos: ["radio", "ulna", "membranas-interosseas"],
    classificacao:
      "Proximal e distal: sinoviais trocoides. Intermédia: sindesmose (membrana interóssea).",
    resumo: "Articulações entre rádio e ulna que permitem a pronação e a supinação.",
    descricao:
      "Na proximal, a cabeça do rádio gira no anel formado pela incisura radial da ulna e pelo ligamento anular; na distal, a incisura ulnar do rádio gira em torno da cabeça da ulna, unida pelo disco articular.",
    ligamentos: [
      "Ligamento anular do rádio",
      "Membrana interóssea do antebraço",
      "Complexo da fibrocartilagem triangular (disco articular)",
      "Ligamentos radioulnares anterior e posterior",
    ],
    movimentos:
      "Pronação (palma para baixo) e supinação (palma para cima), cerca de 160° no total.",
    musculos:
      "Pronação: pronador quadrado e pronador redondo. Supinação: supinador e bíceps braquial.",
    vasos: "Artérias interósseas anterior e posterior.",
    nervos: "Nervos interósseos anterior e posterior.",
    clinica:
      "Lesão do complexo da fibrocartilagem triangular causa dor ulnar no punho. Fraturas de Galeazzi e Monteggia associam fratura a luxação radioulnar.",
  }),
  art({
    id: "articulacao-radiocarpal",
    nome: "Articulação radiocarpal (punho)",
    latim: "Articulatio radiocarpalis",
    regiao: "Membro superior",
    ossos: ["radio", "escafoide", "semilunar", "piramidal-osso"],
    classificacao: "Sinovial elipsóidea (biaxial).",
    resumo:
      "Articulação entre o rádio (e o disco articular) e a fileira proximal do carpo.",
    descricao:
      "A face articular carpal do rádio e o disco articular recebem o escafoide, o semilunar e o piramidal. Trabalha junto com a articulação mediocarpal, entre as duas fileiras do carpo.",
    ligamentos: [
      "Ligamentos radiocarpais palmar e dorsal",
      "Ligamento ulnocarpal palmar",
      "Ligamentos colaterais radial e ulnar do carpo",
      "Ligamentos escafossemilunar e semilunopiramidal (intrínsecos)",
    ],
    movimentos:
      "Flexão, extensão, abdução (desvio radial), adução (desvio ulnar) e circundução.",
    musculos:
      "Flexores e extensores radiais e ulnares do carpo, palmar longo e flexores e extensores dos dedos.",
    vasos: "Arcos carpais palmar e dorsal.",
    nervos: "Nervos interósseos anterior e posterior.",
    clinica:
      "Lesão do ligamento escafossemilunar leva à instabilidade do carpo e à artrose (punho SLAC). Cistos sinoviais dorsais.",
  }),
  art({
    id: "articulacao-carpometacarpal-do-polegar",
    nome: "Articulação carpometacarpal do polegar",
    latim: "Articulatio carpometacarpalis pollicis",
    regiao: "Membro superior",
    ossos: ["trapezio-osso", "metacarpal-1"],
    classificacao: "Sinovial selar (biaxial).",
    resumo:
      "Articulação entre o trapézio e o I metacarpal, responsável pela oposição do polegar.",
    descricao:
      "As superfícies em sela, côncava numa direção e convexa na outra, permitem flexão-extensão e abdução-adução; a combinação gera a oposição.",
    ligamentos: [
      "Ligamento oblíquo anterior ('beak ligament')",
      "Ligamento dorsorradial",
      "Ligamento intermetacarpal",
    ],
    movimentos: "Flexão, extensão, abdução, adução, oposição e reposição.",
    musculos:
      "Músculos tenares, adutor do polegar, abdutor longo e extensores do polegar.",
    vasos: "Ramos da artéria radial.",
    nervos: "Ramos do nervo radial e do mediano.",
    clinica: "Rizartrose (artrose trapeziometacarpal). Fratura de Bennett.",
  }),
  art({
    id: "articulacao-sacroiliaca",
    nome: "Articulação sacroilíaca",
    latim: "Articulatio sacroiliaca",
    regiao: "Pelve",
    ossos: ["sacro", "osso-do-quadril"],
    classificacao: "Sinovial plana anteriormente e sindesmose posteriormente.",
    resumo:
      "Articulação entre as faces auriculares do sacro e do ílio, que transmite o peso do tronco à pelve.",
    descricao:
      "Superfícies irregulares que se encaixam, mais ligamentos muito fortes, deixam apenas pequenos movimentos de nutação e contranutação.",
    ligamentos: [
      "Ligamento sacroilíaco interósseo (o mais forte)",
      "Ligamentos sacroilíacos anterior e posterior",
      "Ligamento iliolombar",
      "Ligamentos sacrotuberal e sacroespinal (acessórios)",
    ],
    movimentos: "Nutação e contranutação (poucos graus), aumentados na gestação.",
    musculos:
      "Não há músculos motores próprios; glúteo máximo e piriforme cruzam a região.",
    vasos: "Artérias iliolombar e sacrais laterais.",
    nervos: "Ramos posteriores de L5–S3 e ramos do plexo sacral.",
    clinica:
      "Sacroileíte (espondiloartrites); dor sacroilíaca na gestação pelo relaxamento ligamentar.",
  }),
  art({
    id: "sinfise-pubica",
    nome: "Sínfise púbica",
    latim: "Symphysis pubica",
    regiao: "Pelve",
    ossos: ["osso-do-quadril"],
    classificacao: "Cartilagínea secundária (sínfise), com disco interpúbico.",
    resumo: "União mediana entre as faces sinfisiais dos dois púbis.",
    descricao:
      "Fibrocartilagem entre lâminas de cartilagem hialina; pode ter uma pequena cavidade no disco.",
    ligamentos: [
      "Ligamento púbico superior",
      "Ligamento púbico inferior (arqueado)",
      "Disco interpúbico",
    ],
    movimentos: "Mínimos; alargamento discreto no fim da gestação e no parto.",
    musculos: "Reto do abdome e adutores fixam-se perto dela.",
    vasos: "Ramos das artérias obturatória e pudenda interna.",
    nervos: "Nervos ílio-hipogástrico, ilioinguinal e pudendo.",
    clinica: "Diástase da sínfise no parto; osteíte púbica em atletas.",
  }),
  art({
    id: "articulacao-do-quadril",
    nome: "Articulação do quadril (coxofemoral)",
    latim: "Articulatio coxae",
    regiao: "Membro inferior",
    ossos: ["osso-do-quadril", "femur"],
    classificacao: "Sinovial esferóidea (multiaxial).",
    resumo:
      "Articulação entre a cabeça do fêmur e o acetábulo, muito estável e de grande carga.",
    descricao:
      "O acetábulo profundo, aprofundado pelo lábio do acetábulo, cobre mais da metade da cabeça. A cápsula é reforçada por três ligamentos espirais que se tensionam na extensão.",
    ligamentos: [
      "Lábio do acetábulo",
      "Ligamento iliofemoral (em Y, o mais forte do corpo)",
      "Ligamento pubofemoral",
      "Ligamento isquiofemoral",
      "Ligamento da cabeça do fêmur",
      "Ligamento transverso do acetábulo",
      "Zona orbicular",
    ],
    movimentos:
      "Flexão, extensão, abdução, adução, rotações medial e lateral e circundução.",
    musculos:
      "Iliopsoas (flexão), glúteo máximo e isquiotibiais (extensão), glúteos médio e mínimo (abdução), adutores, rotadores laterais profundos.",
    vasos:
      "Artérias circunflexas femorais medial e lateral, obturatória e glútea superior.",
    nervos: "Nervos femoral, obturatório e para o quadrado femoral.",
    clinica:
      "Fratura do colo do fêmur e necrose avascular da cabeça. Displasia do desenvolvimento do quadril (manobras de Ortolani e Barlow). Impacto femoroacetabular. Luxação posterior em traumas com joelho fletido (lesão do nervo isquiático).",
  }),
  art({
    id: "articulacao-do-joelho",
    nome: "Articulação do joelho",
    latim: "Articulatio genus",
    regiao: "Membro inferior",
    ossos: ["femur", "tibia", "patela"],
    classificacao:
      "Sinovial composta: femorotibial (bicondilar, gínglimo modificado) e femoropatelar (selar).",
    resumo: "A maior articulação do corpo, entre fêmur, tíbia e patela.",
    descricao:
      "Os côndilos do fêmur rolam e deslizam sobre o platô tibial, aprofundado pelos meniscos. A estabilidade depende dos ligamentos e do quadríceps. No fim da extensão, o fêmur roda medialmente sobre a tíbia ('trava'); o poplíteo 'destrava'.",
    ligamentos: [
      "Ligamento cruzado anterior (impede a anteriorização da tíbia)",
      "Ligamento cruzado posterior (impede a posteriorização da tíbia)",
      "Ligamento colateral tibial (aderido ao menisco medial)",
      "Ligamento colateral fibular",
      "Meniscos medial (em C) e lateral (quase circular)",
      "Ligamento da patela, retináculos e ligamento poplíteo oblíquo",
    ],
    movimentos: "Flexão e extensão; rotação medial e lateral com o joelho fletido.",
    musculos:
      "Extensão: quadríceps femoral. Flexão: isquiotibiais, gastrocnêmio, grácil, sartório e poplíteo.",
    vasos: "Artérias geniculares (da poplítea) formando a rede articular do joelho.",
    nervos: "Ramos geniculares dos nervos femoral, obturatório, tibial e fibular comum.",
    clinica:
      "'Tríade infeliz' (cruzado anterior, colateral tibial e menisco medial) em traumas em valgo com rotação. Testes de gaveta e de Lachman (cruzados), McMurray (meniscos). Cisto de Baker. Artrose do joelho.",
  }),
  art({
    id: "articulacoes-tibiofibulares",
    nome: "Articulações tibiofibulares",
    latim: "Articulationes tibiofibulares",
    regiao: "Membro inferior",
    ossos: ["tibia", "fibula", "membranas-interosseas"],
    classificacao:
      "Proximal: sinovial plana. Intermédia: membrana interóssea. Distal: sindesmose.",
    resumo: "Uniões entre tíbia e fíbula, que mantêm a pinça do tornozelo.",
    descricao:
      "A sindesmose distal mantém a fíbula firmemente encaixada na incisura fibular da tíbia, formando a pinça maleolar que abraça o tálus.",
    ligamentos: [
      "Ligamentos da cabeça da fíbula anterior e posterior",
      "Membrana interóssea da perna",
      "Ligamentos tibiofibulares anterior e posterior (sindesmose)",
      "Ligamento interósseo distal",
    ],
    movimentos: "Pequenos deslizamentos e afastamento da pinça na dorsiflexão.",
    musculos: "Origem de músculos da perna na membrana interóssea.",
    vasos: "Artérias tibial anterior e fibular.",
    nervos: "Nervos fibular profundo e tibial.",
    clinica:
      "Entorse 'alta' do tornozelo (lesão da sindesmose) demora mais a recuperar. Fratura de Maisonneuve: fíbula proximal com lesão da sindesmose.",
  }),
  art({
    id: "articulacao-talocrural",
    nome: "Articulação talocrural (tornozelo)",
    latim: "Articulatio talocruralis",
    regiao: "Membro inferior",
    ossos: ["tibia", "fibula", "talus"],
    classificacao: "Sinovial em gínglimo.",
    resumo: "Articulação entre a pinça maleolar (tíbia e fíbula) e a tróclea do tálus.",
    descricao:
      "A tróclea é mais larga à frente: a articulação fica mais estável em dorsiflexão e mais vulnerável em flexão plantar.",
    ligamentos: [
      "Ligamento colateral medial (deltóideo: partes tibionavicular, tibiocalcânea e tibiotalares)",
      "Ligamento talofibular anterior (o mais lesado)",
      "Ligamento calcaneofibular",
      "Ligamento talofibular posterior",
    ],
    movimentos: "Dorsiflexão e flexão plantar.",
    musculos:
      "Dorsiflexão: tibial anterior e extensores. Flexão plantar: tríceps sural, tibial posterior, fibulares e flexores longos.",
    vasos: "Ramos maleolares das artérias tibiais e fibular.",
    nervos: "Nervos tibial e fibular profundo.",
    clinica:
      "Entorse em inversão lesa primeiro o talofibular anterior. Fraturas bimaleolares e trimaleolares. Regras de Ottawa para indicar radiografia.",
  }),
  art({
    id: "articulacoes-do-tarso",
    nome: "Articulações subtalar e transversa do tarso",
    latim: "Articulationes subtalaris et tarsi transversa",
    regiao: "Membro inferior",
    ossos: ["talus", "calcaneo", "navicular", "cuboide"],
    classificacao:
      "Subtalar: sinovial plana (funcionalmente trocoide). Transversa do tarso (Chopart): talocalcaneonavicular e calcaneocubóidea.",
    resumo: "Articulações do retropé que permitem inversão e eversão do pé.",
    descricao:
      "A subtalar une tálus e calcâneo; a talocalcaneonavicular inclui a cabeça do tálus, o navicular e o ligamento calcaneonavicular plantar ('ligamento mola').",
    ligamentos: [
      "Ligamento talocalcâneo interósseo (no seio do tarso)",
      "Ligamento calcaneonavicular plantar (mola)",
      "Ligamento bifurcado",
      "Ligamentos plantares longo e curto",
    ],
    movimentos: "Inversão e eversão (com adução-abdução e supinação-pronação do pé).",
    musculos:
      "Inversão: tibial posterior e tibial anterior. Eversão: fibulares longo, curto e terceiro.",
    vasos: "Artérias tarsais e plantares.",
    nervos: "Nervos plantares e fibular profundo.",
    clinica:
      "Coalizão tarsal (pé plano rígido em adolescentes); amputação de Chopart na transversa do tarso.",
  }),
];
