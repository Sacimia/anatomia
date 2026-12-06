// Componentes das articulações: cápsulas, ligamentos, discos, meniscos e lábios.
// Cada peça aponta em "grupo" para a articulação a que pertence. As malhas são
// esquemáticas (scripts/articular_esquematico.py), exceto as marcadas "real".

import { a } from "../esqueletico/util";

const ESQ =
  "Modelo esquemático: posição e direção das fibras aproximadas, ancoradas nos acidentes ósseos.";
const CAPSULA =
  "Modelo esquemático translúcido: o volume da cápsula em volta da articulação.";

function p(id, grupo, nome, latim, regiao, campos) {
  return { id, grupo, nome, latim, regiao, modelo: ESQ, ...campos };
}

export const PARTES = [
  /* ---------------- ATM ---------------- */
  p(
    "disco-articular-da-atm",
    "articulacao-temporomandibular",
    "Disco articular da ATM",
    "Discus articularis articulationis temporomandibularis",
    "Cabeça",
    {
      resumo:
        "Placa de fibrocartilagem bicôncava entre a cabeça da mandíbula e a fossa mandibular.",
      descricao:
        "Divide a ATM em compartimento superior (deslizamento) e inferior (rotação). Tem banda anterior, zona intermediária fina e banda posterior espessa, ligada atrás à zona bilaminar (retrodiscal), muito vascularizada e inervada. O feixe superior do pterigóideo lateral se prende na sua frente.",
      acidentes: [
        a(
          "parte",
          "Zona intermediária",
          "Parte central fina, onde a cabeça da mandíbula se apoia.",
          "centro-do-disco",
        ),
        a(
          "parte",
          "Bandas anterior e posterior",
          "Margens espessas que mantêm o disco centrado.",
        ),
        a(
          "parte",
          "Zona bilaminar (retrodiscal)",
          "Tecido frouxo atrás do disco; fonte de dor na disfunção da ATM.",
        ),
      ],
      relacoes:
        "Acima: fossa mandibular e tubérculo articular. Abaixo: cabeça da mandíbula. À frente: pterigóideo lateral.",
      vasos:
        "Avascular no centro; a zona bilaminar recebe ramos da temporal superficial e da maxilar.",
      nervos: "Nervo auriculotemporal e massetérico (V3).",
      clinica:
        "Deslocamento anterior do disco: estalido ao abrir a boca (com redução) ou travamento (sem redução).",
    },
  ),
  p(
    "capsula-da-atm",
    "articulacao-temporomandibular",
    "Cápsula articular da ATM",
    "Capsula articularis temporomandibularis",
    "Cabeça",
    {
      modelo: CAPSULA,
      resumo:
        "Manguito fibroso frouxo que envolve a ATM, fixo na margem da fossa mandibular, no tubérculo articular e no colo da mandíbula.",
      descricao:
        "É frouxa em cima e firme embaixo; funde-se com a periferia do disco, que por isso acompanha os movimentos da cabeça da mandíbula.",
      relacoes:
        "Reforçada lateralmente pelo ligamento lateral; medialmente relaciona-se com o pterigóideo lateral.",
      vasos: "Artérias temporal superficial e maxilar.",
      nervos: "Nervo auriculotemporal.",
      clinica: "Capsulite após trauma ou bruxismo: dor pré-auricular ao mastigar.",
    },
  ),
  p(
    "ligamento-lateral-da-atm",
    "articulacao-temporomandibular",
    "Ligamento lateral (temporomandibular)",
    "Ligamentum laterale",
    "Cabeça",
    {
      resumo:
        "Espessamento lateral da cápsula, do tubérculo articular ao colo da mandíbula.",
      descricao:
        "Suas fibras oblíquas limitam o deslocamento posterior e inferior da cabeça da mandíbula; é o principal ligamento da ATM. Os ligamentos esfenomandibular e estilomandibular são acessórios, mediais.",
      relacoes: "Coberto pela glândula parótida.",
      vasos: "Artéria temporal superficial.",
      nervos: "Nervo auriculotemporal.",
      clinica:
        "Impede que a cabeça da mandíbula seja empurrada para trás contra o meato acústico em traumas do mento.",
    },
  ),

  /* ---------------- coluna ---------------- */
  p(
    "ligamento-longitudinal-anterior",
    "articulacoes-intervertebrais",
    "Ligamento longitudinal anterior",
    "Ligamentum longitudinale anterius",
    "Coluna vertebral",
    {
      resumo:
        "Faixa larga na face anterior dos corpos vertebrais, do occipital ao sacro.",
      descricao:
        "Fixa-se firmemente nos corpos e nos discos; alarga-se de cima para baixo. É o único ligamento que limita a extensão da coluna.",
      acidentes: [
        a(
          "parte",
          "Face anterior dos corpos",
          "Aderido aos corpos e às margens dos discos.",
          "frente-dos-corpos",
        ),
      ],
      relacoes: "À frente: faringe, esôfago, aorta e veia cava. Atrás: corpos e discos.",
      vasos: "Ramos das artérias segmentares.",
      nervos: "Ramos do tronco simpático.",
      clinica:
        "Lesado em hiperextensão do pescoço ('chicote'). Ossifica na hiperostose esquelética difusa (DISH).",
    },
  ),
  p(
    "ligamento-longitudinal-posterior",
    "articulacoes-intervertebrais",
    "Ligamento longitudinal posterior",
    "Ligamentum longitudinale posterius",
    "Coluna vertebral",
    {
      resumo:
        "Faixa estreita na face posterior dos corpos, DENTRO do canal vertebral, do áxis ao sacro.",
      descricao:
        "Mais fino que o anterior, alarga-se sobre os discos (forma de fita denteada). No alto continua como membrana tectória até o occipital. Limita a flexão.",
      acidentes: [
        a(
          "parte",
          "Dentro do canal vertebral",
          "Na parede anterior do canal, à frente da dura-máter.",
          "dentro-do-canal",
        ),
      ],
      relacoes:
        "Atrás: dura-máter e plexo venoso vertebral interno. À frente: corpos e discos.",
      vasos: "Ramos espinais das artérias segmentares.",
      nervos: "Ramos meníngeos recorrentes; muito sensível à dor.",
      clinica:
        "Por ser mais estreito nas laterais, a hérnia de disco costuma sair posterolateral, onde ele não cobre, comprimindo a raiz nervosa.",
    },
  ),
  p(
    "ligamentos-amarelos",
    "articulacoes-intervertebrais",
    "Ligamentos amarelos",
    "Ligamenta flava",
    "Coluna vertebral",
    {
      resumo:
        "Ligamentos elásticos entre as lâminas de vértebras vizinhas, na parede posterior do canal.",
      descricao:
        "Ricos em fibras elásticas (daí a cor amarela), ajudam a coluna a voltar da flexão e evitam que a parede do canal se dobre para dentro.",
      relacoes: "À frente: espaço extradural e dura-máter.",
      vasos: "Ramos dorsais das artérias segmentares.",
      nervos: "Ramos mediais dos ramos posteriores.",
      clinica:
        "A agulha da raquianestesia e da peridural atravessa o ligamento amarelo (sensação de 'perda de resistência'). Seu espessamento contribui para a estenose do canal lombar.",
    },
  ),
  p(
    "ligamento-supraespinal",
    "articulacoes-intervertebrais",
    "Ligamentos supraespinal e interespinais",
    "Ligamentum supraspinale et ligamenta interspinalia",
    "Coluna vertebral",
    {
      resumo:
        "Cordão sobre as pontas dos processos espinhosos (C7 ao sacro) e lâminas entre processos vizinhos.",
      descricao:
        "Limitam a flexão. Acima de C7 o supraespinal continua como ligamento nucal.",
      relacoes: "Logo abaixo da pele e da fáscia toracolombar.",
      vasos: "Ramos dorsais das artérias segmentares.",
      nervos: "Ramos posteriores dos nervos espinais.",
      clinica:
        "Na punção lombar pela linha mediana, a agulha passa pelos ligamentos supraespinal, interespinal e amarelo.",
    },
  ),
  p(
    "ligamento-nucal",
    "articulacoes-intervertebrais",
    "Ligamento nucal",
    "Ligamentum nuchae",
    "Pescoço",
    {
      resumo:
        "Septo fibroso sagital da protuberância occipital externa ao processo espinhoso de C7.",
      descricao:
        "Continuação do supraespinal no pescoço; separa os músculos dos dois lados e serve de inserção ao trapézio e ao esplênio. É curto e fraco no ser humano (forte em quadrúpedes).",
      acidentes: [
        a(
          "parte",
          "Fixação occipital",
          "Protuberância e crista occipital externa.",
          "protuberancia-occipital",
        ),
      ],
      relacoes: "Entre os músculos posteriores do pescoço direito e esquerdo.",
      vasos: "Ramos da artéria occipital.",
      nervos: "Ramos posteriores cervicais.",
      clinica:
        "Referência para a palpação dos processos espinhosos cervicais (C7, 'vértebra proeminente').",
    },
  ),

  /* ---------------- cíngulo do membro superior ---------------- */
  p(
    "disco-esternoclavicular",
    "articulacao-esternoclavicular",
    "Disco articular esternoclavicular",
    "Discus articularis sternoclavicularis",
    "Tórax",
    {
      resumo:
        "Disco fibrocartilagíneo que divide a articulação esternoclavicular em dois compartimentos.",
      descricao:
        "Prende-se em cima na clavícula e embaixo na 1ª cartilagem costal; funciona como amortecedor e impede que a clavícula deslize para dentro (medialmente).",
      relacoes:
        "Entre a extremidade esternal da clavícula e a incisura clavicular do manúbrio.",
      vasos: "Artérias torácica interna e supraescapular.",
      nervos: "Nervo supraclavicular medial.",
      clinica:
        "Graças ao disco e aos ligamentos, a articulação raramente luxa: é mais comum a fratura da clavícula.",
    },
  ),
  p(
    "ligamento-costoclavicular",
    "articulacao-esternoclavicular",
    "Ligamento costoclavicular",
    "Ligamentum costoclaviculare",
    "Tórax",
    {
      resumo:
        "Liga a face inferior da clavícula à 1ª costela; principal estabilizador esternoclavicular.",
      descricao:
        "Limita a elevação da clavícula e funciona como eixo dos seus movimentos.",
      relacoes: "Abaixo da clavícula, junto ao músculo subclávio.",
      vasos: "Ramos da artéria torácica interna.",
      nervos: "Nervo supraclavicular medial.",
      clinica: "Deixa uma impressão (tuberosidade) na face inferior da clavícula.",
    },
  ),
  p(
    "ligamento-acromioclavicular",
    "articulacao-acromioclavicular",
    "Ligamento acromioclavicular",
    "Ligamentum acromioclaviculare",
    "Ombro",
    {
      resumo: "Espessamento superior da cápsula acromioclavicular.",
      descricao:
        "Controla a estabilidade horizontal (anteroposterior) da articulação; a vertical depende do coracoclavicular.",
      relacoes: "Coberto pelas fixações do trapézio e do deltoide.",
      vasos: "Artéria toracoacromial.",
      nervos: "Nervos supraescapular e peitoral lateral.",
      clinica:
        "É o primeiro a romper na 'separação do ombro' (luxação acromioclavicular grau I–II).",
    },
  ),
  p(
    "ligamento-coracoclavicular",
    "articulacao-acromioclavicular",
    "Ligamento coracoclavicular",
    "Ligamentum coracoclaviculare",
    "Ombro",
    {
      resumo:
        "Liga o processo coracoide à clavícula: partes conoide (medial) e trapezoide (lateral).",
      descricao:
        "Suspende a escápula pela clavícula e transmite a ela o peso do membro superior; é o estabilizador vertical da articulação acromioclavicular.",
      acidentes: [
        a(
          "parte",
          "Ligamento conoide",
          "Em cone invertido, até o tubérculo conoide.",
          "tuberculo-conoide",
        ),
        a("parte", "Ligamento trapezoide", "Quadrilátero, até a linha trapezoide."),
      ],
      relacoes: "Abaixo da clavícula, acima do processo coracoide.",
      vasos: "Artéria supraescapular.",
      nervos: "Nervo supraescapular.",
      clinica:
        "Sua ruptura (graus III a VI) deixa a clavícula saliente (sinal da tecla de piano).",
    },
  ),
  p(
    "ligamento-coracoacromial",
    "articulacao-do-ombro",
    "Ligamento coracoacromial",
    "Ligamentum coracoacromiale",
    "Ombro",
    {
      resumo:
        "Faixa triangular do processo coracoide ao acrômio; forma o arco coracoacromial.",
      descricao:
        "Junto com o acrômio e o coracoide forma um teto sobre a cabeça do úmero, que impede seu deslocamento para cima. Sob ele passam a bolsa subacromial e o tendão do supraespinal.",
      relacoes: "Acima do tendão do supraespinal e da bolsa subacromial.",
      vasos: "Artéria toracoacromial.",
      nervos: "Nervo supraescapular.",
      clinica:
        "Na síndrome do impacto, o supraespinal é comprimido sob o arco; pode ser liberado na acromioplastia.",
    },
  ),
  p(
    "labio-glenoidal",
    "articulacao-do-ombro",
    "Lábio glenoidal",
    "Labrum glenoidale",
    "Ombro",
    {
      resumo:
        "Anel de fibrocartilagem na margem da cavidade glenoidal, que aprofunda a 'tigela' rasa do ombro.",
      descricao:
        "Aumenta a área e a profundidade da cavidade e serve de inserção à cápsula e à cabeça longa do bíceps (no alto).",
      acidentes: [
        a(
          "parte",
          "Margem da cavidade glenoidal",
          "O lábio contorna toda a borda.",
          "cavidade-glenoidal",
        ),
      ],
      relacoes:
        "Entre a cavidade glenoidal e a cabeça do úmero; no topo recebe o tendão da cabeça longa do bíceps.",
      vasos: "Ramos das artérias circunflexas e supraescapular.",
      nervos: "Nervos supraescapular e axilar.",
      clinica:
        "Lesão de Bankart (anteroinferior) após luxação anterior; lesão SLAP (superior, de anterior a posterior) em arremessadores.",
    },
  ),
  p(
    "capsula-do-ombro",
    "articulacao-do-ombro",
    "Cápsula articular do ombro",
    "Capsula articularis humeri",
    "Ombro",
    {
      modelo: CAPSULA,
      resumo: "Cápsula frouxa e ampla, da margem da glenoide ao colo anatômico do úmero.",
      descricao:
        "É tão frouxa que as superfícies podem se separar 2–3 cm; isso dá a grande mobilidade do ombro. É reforçada pelos ligamentos glenoumerais (superior, médio, inferior), pelo coracoumeral e pelos tendões do manguito rotador. Embaixo forma um recesso axilar frouxo.",
      acidentes: [
        a(
          "parte",
          "Ligamentos glenoumerais",
          "Três espessamentos anteriores; o inferior é o mais importante na estabilidade.",
        ),
        a(
          "parte",
          "Recesso axilar",
          "Parte inferior frouxa, sem reforço muscular: ponto fraco.",
        ),
      ],
      relacoes:
        "Fundida aos tendões do supraespinal, infraespinal, redondo menor e subescapular.",
      vasos: "Artérias circunflexas do úmero e supraescapular.",
      nervos: "Nervos axilar, supraescapular e peitoral lateral.",
      clinica:
        "Capsulite adesiva ('ombro congelado'): a cápsula retrai e o ombro perde movimento. Luxações acontecem pelo ponto fraco inferior.",
    },
  ),
  p(
    "ligamento-coracoumeral",
    "articulacao-do-ombro",
    "Ligamento coracoumeral",
    "Ligamentum coracohumerale",
    "Ombro",
    {
      resumo:
        "Do processo coracoide aos tubérculos do úmero; reforça a parte superior da cápsula.",
      descricao:
        "Fecha o intervalo dos rotadores (entre supraespinal e subescapular) e sustenta a cabeça do úmero com o braço pendente.",
      relacoes: "Sobre o tendão da cabeça longa do bíceps.",
      vasos: "Artéria toracoacromial.",
      nervos: "Nervo supraescapular.",
      clinica: "Seu espessamento é característico da capsulite adesiva.",
    },
  ),

  /* ---------------- cotovelo e radioulnares ---------------- */
  p(
    "capsula-do-cotovelo",
    "articulacao-do-cotovelo",
    "Cápsula articular do cotovelo",
    "Capsula articularis cubiti",
    "Membro superior",
    {
      modelo: CAPSULA,
      resumo:
        "Envolve as articulações umeroulnar, umerorradial e radioulnar proximal numa só cavidade.",
      descricao:
        "Fina na frente e atrás (permite flexão e extensão), espessa dos lados, onde estão os ligamentos colaterais.",
      relacoes: "À frente: braquial; atrás: tríceps e ancôneo.",
      vasos: "Rede articular do cotovelo (colaterais e recorrentes).",
      nervos: "Musculocutâneo, radial, mediano e ulnar (lei de Hilton).",
      clinica:
        "Derrame articular eleva os coxins gordurosos (sinal da 'vela' na radiografia de fratura oculta).",
    },
  ),
  p(
    "ligamento-colateral-ulnar",
    "articulacao-do-cotovelo",
    "Ligamento colateral ulnar",
    "Ligamentum collaterale ulnare",
    "Membro superior",
    {
      resumo: "Leque medial do epicôndilo medial até o processo coronoide e o olécrano.",
      descricao:
        "Tem feixes anterior (o mais forte, ao coronoide), posterior (ao olécrano) e oblíquo. Resiste ao estresse em valgo.",
      relacoes: "O nervo ulnar passa logo atrás dele, no sulco do nervo ulnar.",
      vasos: "Artérias colaterais ulnares.",
      nervos: "Nervo ulnar.",
      clinica:
        "Rompe em arremessadores de beisebol (cirurgia de Tommy John, com enxerto de tendão).",
    },
  ),
  p(
    "ligamento-colateral-radial",
    "articulacao-do-cotovelo",
    "Ligamento colateral radial",
    "Ligamentum collaterale radiale",
    "Membro superior",
    {
      resumo:
        "Do epicôndilo lateral até o ligamento anular; resiste ao estresse em varo.",
      descricao:
        "Não se prende ao rádio (que precisa girar): termina fundindo-se ao ligamento anular. Inclui o feixe colateral ulnar lateral, importante na instabilidade rotatória.",
      relacoes: "Sob os músculos extensores que nascem no epicôndilo lateral.",
      vasos: "Artéria colateral radial.",
      nervos: "Nervo radial.",
      clinica: "Instabilidade posterolateral rotatória após luxação do cotovelo.",
    },
  ),
  p(
    "ligamento-anular-do-radio",
    "articulacoes-radioulnares",
    "Ligamento anular do rádio",
    "Ligamentum anulare radii",
    "Membro superior",
    {
      resumo:
        "Anel fibroso que envolve a cabeça do rádio e a mantém contra a incisura radial da ulna.",
      descricao:
        "Forma 4/5 de um anel (o resto é a incisura radial da ulna); é mais estreito embaixo, o que segura a cabeça do rádio enquanto ela gira na pronação e na supinação.",
      acidentes: [
        a(
          "parte",
          "Em volta do colo do rádio",
          "Mais estreito embaixo, como um funil.",
          "colo-do-radio",
        ),
      ],
      relacoes: "Recebe o ligamento colateral radial e fibras do supinador.",
      vasos: "Artéria recorrente radial.",
      nervos: "Nervo radial.",
      clinica:
        "Pronação dolorosa ('cotovelo de babá'): em crianças pequenas, puxar a mão faz a cabeça do rádio escapar parcialmente do anel.",
    },
  ),
  p(
    "disco-articular-do-punho",
    "articulacao-radiocarpal",
    "Disco articular do punho (complexo fibrocartilagíneo triangular)",
    "Discus articularis radioulnaris distalis",
    "Membro superior",
    {
      resumo:
        "Disco triangular entre a cabeça da ulna e o carpo; une rádio e ulna distalmente.",
      descricao:
        "Prende-se na margem ulnar do rádio e no processo estiloide da ulna. Separa a articulação radioulnar distal da radiocarpal e transmite cerca de 20% da carga do punho à ulna.",
      acidentes: [
        a(
          "parte",
          "Complexo fibrocartilagíneo triangular",
          "Disco, ligamentos radioulnares e menisco ulnocarpal.",
          "complexo-fibrocartilagineo-triangular",
        ),
      ],
      relacoes: "Acima: cabeça da ulna. Abaixo: semilunar e piramidal.",
      vasos:
        "Periferia vascularizada (artérias interóssea anterior e ulnar); centro avascular.",
      nervos: "Nervos interósseos anterior e posterior e ramo dorsal do ulnar.",
      clinica:
        "Lesão do complexo: dor no lado ulnar do punho, frequente em quedas e em esportes com raquete.",
    },
  ),
  p(
    "ligamentos-colaterais-do-carpo",
    "articulacao-radiocarpal",
    "Ligamentos colaterais do carpo",
    "Ligamenta collateralia carpi",
    "Membro superior",
    {
      resumo:
        "Colateral radial (estiloide do rádio → escafoide) e ulnar (estiloide da ulna → piramidal e pisiforme).",
      descricao:
        "Limitam os desvios ulnar e radial do punho; os ligamentos radiocarpais palmares e dorsais completam a estabilização.",
      relacoes: "O colateral radial fica junto à artéria radial na tabaqueira anatômica.",
      vasos: "Arcos carpais palmar e dorsal.",
      nervos: "Nervos interósseos e ramos do radial e do ulnar.",
      clinica:
        "Entorses do punho; a instabilidade escafossemilunar envolve ligamentos intrínsecos do carpo.",
    },
  ),

  /* ---------------- pelve ---------------- */
  p(
    "disco-interpubico",
    "sinfise-pubica",
    "Disco interpúbico",
    "Discus interpubicus",
    "Pelve",
    {
      resumo: "Disco fibrocartilagíneo que une os dois ossos púbis na sínfise púbica.",
      descricao:
        "As faces articulares são cobertas por cartilagem hialina e unidas pelo disco, que costuma ter uma pequena fenda no centro. Reforçado pelos ligamentos púbico superior e púbico inferior (arqueado).",
      acidentes: [
        a(
          "parte",
          "Sínfise púbica",
          "Linha mediana, à frente da bexiga.",
          "sinfise-pubica",
        ),
      ],
      relacoes: "Atrás: bexiga (espaço retropúbico). Embaixo: arco púbico.",
      vasos: "Ramos das artérias obturatória e pudenda interna.",
      nervos: "Nervos ílio-hipogástrico, ilioinguinal e pudendo.",
      clinica:
        "Amolece na gestação (relaxina) e pode separar no parto (diástase da sínfise). Osteíte púbica em atletas.",
    },
  ),
  p(
    "ligamentos-sacroiliacos",
    "articulacao-sacroiliaca",
    "Ligamentos sacroilíacos",
    "Ligamenta sacroiliaca",
    "Pelve",
    {
      resumo:
        "Ligamentos anterior (fino), interósseo (o mais forte) e posterior que unem sacro e ílio.",
      descricao:
        "O interósseo ocupa o espaço atrás da face auricular e sustenta a maior parte do peso do tronco, que tende a empurrar o sacro para baixo e para frente.",
      relacoes:
        "À frente: músculo piriforme e plexo sacral. Atrás: músculos eretores da espinha.",
      vasos: "Artérias iliolombar e sacrais laterais.",
      nervos: "Ramos posteriores de L5–S2.",
      clinica: "Sacroileíte (espondilite anquilosante) causa dor lombar baixa e glútea.",
    },
  ),
  p(
    "ligamento-sacroespinal",
    "articulacao-sacroiliaca",
    "Ligamento sacroespinal",
    "Ligamentum sacrospinale",
    "Pelve",
    {
      resumo:
        "Ligamento triangular da espinha isquiática à margem lateral do sacro e do cóccix.",
      descricao:
        "Transforma a incisura isquiática maior em forame isquiático maior e, com o sacrotuberal, delimita o forame isquiático menor. Impede que o sacro gire para frente (nutação).",
      acidentes: [
        a("parte", "Espinha isquiática", "Ápice do triângulo.", "espinha-isquiatica"),
      ],
      relacoes:
        "Abaixo do piriforme; o nervo pudendo contorna o ligamento junto à espinha isquiática.",
      vasos: "Artéria pudenda interna passa sobre ele.",
      nervos: "Nervo pudendo cruza sua face posterior.",
      clinica:
        "Referência para o bloqueio do nervo pudendo. Suspensão sacroespinal na cirurgia de prolapso vaginal.",
    },
  ),
  p(
    "ligamento-sacrotuberal",
    "articulacao-sacroiliaca",
    "Ligamento sacrotuberal",
    "Ligamentum sacrotuberale",
    "Pelve",
    {
      resumo:
        "Faixa forte do túber isquiático até o sacro, o cóccix e a espinha ilíaca posteroinferior.",
      descricao:
        "Junto com o sacroespinal, prende o sacro à pelve e resiste à rotação para frente. Dá origem a parte do glúteo máximo.",
      acidentes: [
        a("parte", "Túber isquiático", "Fixação inferior.", "tuber-isquiatico"),
      ],
      relacoes: "Coberto pelo glúteo máximo; delimita os forames isquiáticos.",
      vasos: "Ramos da artéria glútea inferior.",
      nervos: "Perfurado pelo nervo cutâneo perfurante (S2–S3).",
      clinica:
        "Pode comprimir o nervo pudendo entre ele e o sacroespinal (síndrome do canal de Alcock).",
    },
  ),
  p(
    "ligamento-iliolombar",
    "articulacao-sacroiliaca",
    "Ligamento iliolombar",
    "Ligamentum iliolumbale",
    "Pelve",
    {
      resumo: "Do processo transverso de L5 à crista ilíaca posterior.",
      descricao:
        "Ancora a última vértebra lombar à pelve, impedindo que deslize para frente sobre o sacro.",
      relacoes: "À frente do quadrado do lombo e do eretor da espinha.",
      vasos: "Artéria iliolombar.",
      nervos: "Ramos posteriores de L4–L5.",
      clinica: "Fonte de dor lombar baixa; protege contra a espondilolistese L5–S1.",
    },
  ),

  /* ---------------- quadril ---------------- */
  p(
    "labio-do-acetabulo",
    "articulacao-do-quadril",
    "Lábio do acetábulo",
    "Labrum acetabuli",
    "Pelve",
    {
      resumo:
        "Anel fibrocartilagíneo na margem do acetábulo; aprofunda a cavidade e 'veda' a articulação.",
      descricao:
        "Fecha a incisura do acetábulo como ligamento transverso. Abraça a cabeça do fêmur além do equador e cria uma vedação que mantém o líquido sinovial e uma pressão negativa (efeito de sucção).",
      acidentes: [
        a(
          "parte",
          "Margem do acetábulo",
          "Contorno onde o lábio se fixa.",
          "margem-do-acetabulo",
        ),
        a(
          "parte",
          "Ligamento transverso do acetábulo",
          "Completa o anel sobre a incisura do acetábulo.",
        ),
      ],
      relacoes: "Em volta da cabeça do fêmur; por fora, a cápsula.",
      vasos: "Ramos das artérias circunflexas femorais e obturatória.",
      nervos: "Nervos femoral, obturatório e para o quadrado femoral.",
      clinica:
        "Lesões do lábio são comuns no impacto femoroacetabular (dor na virilha ao fletir e girar o quadril).",
    },
  ),
  p(
    "capsula-do-quadril",
    "articulacao-do-quadril",
    "Cápsula articular do quadril",
    "Capsula articularis coxae",
    "Pelve",
    {
      modelo: CAPSULA,
      resumo:
        "Cápsula forte do contorno do acetábulo à linha intertrocantérica (frente) e ao meio do colo (atrás).",
      descricao:
        "Suas fibras longitudinais são reforçadas pelos ligamentos iliofemoral, pubofemoral e isquiofemoral, e as circulares formam a zona orbicular, que abraça o colo. As artérias que nutrem a cabeça (retinaculares) sobem pelo colo dentro dela.",
      acidentes: [
        a("parte", "Zona orbicular", "Fibras circulares em volta do colo do fêmur."),
        a("parte", "Retináculos", "Pregas com as artérias da cabeça do fêmur."),
      ],
      relacoes: "À frente: psoas maior (com bolsa). Atrás: rotadores laterais curtos.",
      vasos: "Artérias circunflexas femorais medial e lateral.",
      nervos:
        "Femoral, obturatório e nervo para o quadrado femoral (por isso a dor do quadril irradia ao joelho).",
      clinica:
        "Fraturas do colo dentro da cápsula (intracapsulares) rompem as artérias retinaculares: risco de necrose da cabeça do fêmur.",
    },
  ),
  p(
    "ligamento-iliofemoral",
    "articulacao-do-quadril",
    "Ligamento iliofemoral (em Y)",
    "Ligamentum iliofemorale",
    "Pelve",
    {
      resumo:
        "O ligamento mais forte do corpo: da espinha ilíaca anteroinferior à linha intertrocantérica, em Y invertido.",
      descricao:
        "Fica tenso na extensão: permite ficar em pé com pouco esforço muscular, 'pendurado' nele. Limita também a rotação lateral.",
      acidentes: [
        a(
          "parte",
          "Espinha ilíaca anteroinferior",
          "Fixação proximal.",
          "espinha-iliaca-anteroinferior",
        ),
      ],
      relacoes: "Coberto pelo reto femoral e pelo iliopsoas.",
      vasos: "Artéria circunflexa femoral lateral.",
      nervos: "Nervo femoral.",
      clinica:
        "Na luxação posterior do quadril costuma ficar intacto e serve de dobradiça na redução.",
    },
  ),
  p(
    "ligamento-pubofemoral",
    "articulacao-do-quadril",
    "Ligamento pubofemoral",
    "Ligamentum pubofemorale",
    "Pelve",
    {
      resumo: "Do ramo superior do púbis à parte inferior da cápsula e do colo.",
      descricao: "Limita a abdução e a extensão excessivas.",
      relacoes: "Junto ao pectíneo e ao obturador externo.",
      vasos: "Artéria circunflexa femoral medial.",
      nervos: "Nervo obturatório.",
      clinica: "Entre ele e o iliofemoral fica um ponto fraco anterior da cápsula.",
    },
  ),
  p(
    "ligamento-isquiofemoral",
    "articulacao-do-quadril",
    "Ligamento isquiofemoral",
    "Ligamentum ischiofemorale",
    "Pelve",
    {
      resumo: "Do ísquio, atrás do acetábulo, espiralando até a face posterior do colo.",
      descricao: "O mais fraco dos três; limita a rotação medial e a adução em flexão.",
      relacoes:
        "Coberto pelos rotadores laterais curtos (obturador interno, gêmeos, quadrado femoral).",
      vasos: "Artéria circunflexa femoral medial.",
      nervos: "Nervo para o quadrado femoral.",
      clinica:
        "Luxação posterior do quadril (joelho contra o painel do carro) acontece com o quadril fletido e aduzido, quando ele está frouxo.",
    },
  ),
  p(
    "ligamento-da-cabeca-do-femur",
    "articulacao-do-quadril",
    "Ligamento da cabeça do fêmur",
    "Ligamentum capitis femoris",
    "Pelve",
    {
      resumo:
        "Faixa intra-articular da fóvea da cabeça do fêmur à incisura do acetábulo.",
      descricao:
        "Fraco como estabilizador; leva a artéria do ligamento da cabeça (ramo da obturatória), importante na criança.",
      relacoes: "Coberto por membrana sinovial dentro da articulação.",
      vasos: "Artéria do ligamento da cabeça do fêmur.",
      nervos: "Nervo obturatório.",
      clinica:
        "No adulto sua artéria nutre só uma pequena área, por isso não evita a necrose após fratura do colo.",
    },
  ),

  /* ---------------- joelho ---------------- */
  p(
    "menisco-medial",
    "articulacao-do-joelho",
    "Menisco medial",
    "Meniscus medialis",
    "Membro inferior",
    {
      resumo:
        "Fibrocartilagem em forma de 'C' sobre o côndilo medial da tíbia; aderido ao ligamento colateral tibial.",
      descricao:
        "Mais aberto e menos móvel que o lateral. Aprofunda a superfície da tíbia, distribui a carga, absorve impacto e lubrifica. Só o terço periférico (zona vermelha) é vascularizado.",
      acidentes: [
        a(
          "parte",
          "Corno posterior",
          "Mais largo e onde ocorre a maioria das lesões.",
          "corno-posterior",
        ),
        a("parte", "Corno anterior", "Fixo à área intercondilar anterior."),
        a(
          "parte",
          "Zonas vermelha e branca",
          "Periferia vascularizada (cicatriza) e centro avascular.",
        ),
      ],
      relacoes:
        "Fixo à cápsula e ao ligamento colateral tibial, o que o torna menos móvel.",
      vasos: "Artérias geniculares medial superior e inferior.",
      nervos: "Ramos geniculares do tibial e do obturatório.",
      clinica:
        "Lesado mais que o lateral por ser fixo. Tríade infeliz (de O'Donoghue): LCA + colateral tibial + menisco medial. Teste de McMurray.",
    },
  ),
  p(
    "menisco-lateral",
    "articulacao-do-joelho",
    "Menisco lateral",
    "Meniscus lateralis",
    "Membro inferior",
    {
      resumo:
        "Fibrocartilagem quase circular ('O') sobre o côndilo lateral da tíbia; mais móvel que o medial.",
      descricao:
        "Não se prende ao ligamento colateral fibular; o tendão do poplíteo o separa da cápsula e puxa seu corno posterior para trás na flexão. Ligado ao côndilo medial do fêmur pelos ligamentos meniscofemorais.",
      acidentes: [
        a(
          "parte",
          "Corpo do menisco",
          "Parte lateral, mais uniforme em largura que a do medial.",
          "corpo-do-menisco",
        ),
        a(
          "parte",
          "Ligamentos meniscofemorais",
          "Anterior (de Humphry) e posterior (de Wrisberg), junto ao LCP.",
        ),
      ],
      relacoes: "Separado da cápsula pelo tendão do poplíteo.",
      vasos: "Artérias geniculares laterais.",
      nervos: "Ramos geniculares do tibial e do fibular comum.",
      clinica:
        "Menisco discoide (variante) é mais comum no lateral. Cistos meniscais aparecem na interlinha lateral.",
    },
  ),
  p(
    "ligamento-cruzado-anterior",
    "articulacao-do-joelho",
    "Ligamento cruzado anterior (LCA)",
    "Ligamentum cruciatum anterius",
    "Membro inferior",
    {
      resumo:
        "Da área intercondilar ANTERIOR da tíbia à face medial do côndilo lateral do fêmur; impede a tíbia de deslizar para frente.",
      descricao:
        "Sobe para trás e para fora. Tem feixes anteromedial e posterolateral; limita a translação anterior da tíbia e a rotação medial, e fica tenso na extensão.",
      acidentes: [
        a(
          "parte",
          "Área intercondilar anterior",
          "Fixação na tíbia.",
          "area-intercondilar-anterior",
        ),
      ],
      relacoes: "Intra-articular mas extrassinovial; cruza o LCP em 'X'.",
      vasos: "Artéria genicular média.",
      nervos: "Ramos do nervo tibial (proprioceptivos).",
      clinica:
        "Rompe em giros com o pé fixo e em desaceleração (futebol, basquete). Testes da gaveta anterior e de Lachman; tratamento com reconstrução por enxerto.",
    },
  ),
  p(
    "ligamento-cruzado-posterior",
    "articulacao-do-joelho",
    "Ligamento cruzado posterior (LCP)",
    "Ligamentum cruciatum posterius",
    "Membro inferior",
    {
      resumo:
        "Da área intercondilar POSTERIOR da tíbia à face lateral do côndilo medial do fêmur; impede a tíbia de recuar.",
      descricao:
        "Mais forte e mais curto que o LCA; fica tenso na flexão e é o principal estabilizador do joelho fletido (descer escadas, ladeiras).",
      acidentes: [
        a(
          "parte",
          "Área intercondilar posterior",
          "Fixação na tíbia, abaixo do platô.",
          "area-intercondilar-posterior",
        ),
      ],
      relacoes: "Atrás do LCA; acompanhado pelos ligamentos meniscofemorais.",
      vasos: "Artéria genicular média.",
      nervos: "Ramos do nervo tibial.",
      clinica:
        "Lesado em batida do joelho fletido contra o painel do carro. Teste da gaveta posterior; sinal do afundamento (sag) da tíbia.",
    },
  ),
  p(
    "ligamento-colateral-tibial",
    "articulacao-do-joelho",
    "Ligamento colateral tibial (medial)",
    "Ligamentum collaterale tibiale",
    "Membro inferior",
    {
      resumo:
        "Faixa larga e plana do epicôndilo medial do fêmur à face medial da tíbia; resiste ao valgo.",
      descricao:
        "Tem camadas superficial e profunda; a profunda se funde à cápsula e ao menisco medial.",
      acidentes: [
        a(
          "parte",
          "Epicôndilo medial do fêmur",
          "Fixação proximal.",
          "epicondilo-medial",
        ),
      ],
      relacoes:
        "Coberto pelos tendões da pata de ganso (sartório, grácil, semitendíneo).",
      vasos: "Artérias geniculares mediais.",
      nervos: "Nervo safeno e ramos do obturatório.",
      clinica:
        "Lesado por golpe na face lateral do joelho (valgo forçado); costuma cicatrizar sem cirurgia.",
    },
  ),
  p(
    "ligamento-colateral-fibular",
    "articulacao-do-joelho",
    "Ligamento colateral fibular (lateral)",
    "Ligamentum collaterale fibulare",
    "Membro inferior",
    {
      resumo:
        "Cordão arredondado do epicôndilo lateral à cabeça da fíbula; resiste ao varo.",
      descricao:
        "Separado da cápsula e do menisco lateral pelo tendão do poplíteo. Faz parte do canto posterolateral do joelho.",
      relacoes: "Abraçado pelo tendão do bíceps femoral na cabeça da fíbula.",
      vasos: "Artérias geniculares laterais.",
      nervos: "Nervo fibular comum (passa logo atrás).",
      clinica:
        "Lesões do canto posterolateral podem lesar junto o nervo fibular comum (pé caído).",
    },
  ),
  p(
    "ligamento-da-patela",
    "articulacao-do-joelho",
    "Ligamento da patela",
    "Ligamentum patellae",
    "Membro inferior",
    {
      resumo:
        "Continuação do tendão do quadríceps do ápice da patela à tuberosidade da tíbia.",
      descricao:
        "A patela é um sesamoide no tendão do quadríceps: acima dela é tendão, abaixo é chamado ligamento. Atrás fica o coxim adiposo infrapatelar.",
      acidentes: [
        a("parte", "Tuberosidade da tíbia", "Inserção distal.", "tuberosidade-da-tibia"),
      ],
      relacoes: "Atrás: coxim adiposo infrapatelar e bolsa infrapatelar profunda.",
      vasos: "Rede patelar (artérias geniculares).",
      nervos: "Ramo infrapatelar do safeno.",
      clinica:
        "Percutido no reflexo patelar (L2–L4). Tendinite patelar ('joelho de saltador'); doença de Osgood-Schlatter na tuberosidade, em adolescentes. Fonte de enxerto para o LCA.",
    },
  ),
  p(
    "capsula-do-joelho",
    "articulacao-do-joelho",
    "Cápsula articular e membrana sinovial do joelho",
    "Capsula articularis genus",
    "Membro inferior",
    {
      modelo: CAPSULA,
      resumo:
        "A maior cavidade sinovial do corpo; sobe acima da patela como bolsa suprapatelar.",
      descricao:
        "A cápsula fibrosa é incompleta na frente (substituída pelo tendão do quadríceps, patela e ligamento da patela, com os retináculos). A membrana sinovial envolve os cruzados pela frente e pelos lados, deixando-os fora da cavidade sinovial.",
      acidentes: [
        a(
          "parte",
          "Bolsa suprapatelar",
          "Recesso até ~5 cm acima da patela, sob o quadríceps.",
        ),
        a(
          "parte",
          "Ligamento poplíteo oblíquo",
          "Expansão do semimembranáceo que reforça a parte posterior.",
        ),
        a(
          "parte",
          "Retináculos medial e lateral da patela",
          "Expansões dos vastos que completam a frente.",
        ),
      ],
      relacoes: "Atrás: vasos poplíteos e cabeças do gastrocnêmio.",
      vasos: "Rede articular do joelho (cinco artérias geniculares).",
      nervos: "Femoral, obturatório, tibial e fibular comum.",
      clinica:
        "Derrames do joelho enchem a bolsa suprapatelar (sinal da tecla patelar). Artrocentese pela face lateral da patela.",
    },
  ),

  /* ---------------- tornozelo ---------------- */
  p(
    "ligamento-deltoide",
    "articulacao-talocrural",
    "Ligamento deltoide (colateral medial)",
    "Ligamentum mediale (deltoideum)",
    "Membro inferior",
    {
      resumo:
        "Leque forte do maléolo medial ao navicular, tálus e sustentáculo do tálus.",
      descricao:
        "Partes tibionavicular, tibiocalcânea e tibiotalares anterior e posterior. Resiste à eversão e é tão forte que, em entorses graves, costuma arrancar o maléolo medial em vez de romper.",
      acidentes: [
        a("parte", "Maléolo medial", "Ápice comum do leque.", "maleolo-medial"),
        a(
          "parte",
          "Partes tibionavicular, tibiocalcânea e tibiotalares",
          "Os feixes que formam o leque.",
        ),
      ],
      relacoes: "Cruzado pelos tendões do tibial posterior e do flexor longo dos dedos.",
      vasos: "Ramos maleolares mediais.",
      nervos: "Nervos safeno e tibial.",
      clinica:
        "Fratura por avulsão do maléolo medial em entorses em eversão (fratura de Pott).",
    },
  ),
  p(
    "ligamento-talofibular-anterior",
    "articulacao-talocrural",
    "Ligamento talofibular anterior",
    "Ligamentum talofibulare anterius",
    "Membro inferior",
    {
      resumo: "Do maléolo lateral ao colo do tálus; o ligamento mais lesado do corpo.",
      descricao:
        "Fica tenso com o pé em flexão plantar e inversão, exatamente a posição da entorse comum ('virar o pé').",
      acidentes: [a("parte", "Maléolo lateral", "Margem anterior.", "maleolo-lateral")],
      relacoes:
        "Faz parte do complexo colateral lateral com o calcaneofibular e o talofibular posterior.",
      vasos: "Ramos maleolares laterais.",
      nervos: "Nervo fibular superficial e sural.",
      clinica:
        "Entorse em inversão: primeiro rompe o talofibular anterior, depois o calcaneofibular. Teste da gaveta anterior do tornozelo.",
    },
  ),
  p(
    "ligamento-calcaneofibular",
    "articulacao-talocrural",
    "Ligamento calcaneofibular",
    "Ligamentum calcaneofibulare",
    "Membro inferior",
    {
      resumo: "Cordão do ápice do maléolo lateral à face lateral do calcâneo.",
      descricao:
        "Estabiliza ao mesmo tempo o tornozelo e a articulação subtalar; tenso em dorsiflexão e inversão.",
      relacoes: "Cruzado por fora pelos tendões fibulares.",
      vasos: "Ramos maleolares laterais.",
      nervos: "Nervo sural.",
      clinica:
        "Rompe nas entorses mais graves em inversão, depois do talofibular anterior.",
    },
  ),
  p(
    "ligamento-talofibular-posterior",
    "articulacao-talocrural",
    "Ligamento talofibular posterior",
    "Ligamentum talofibulare posterius",
    "Membro inferior",
    {
      resumo:
        "Da fossa maleolar da fíbula ao processo posterior do tálus; o mais forte dos laterais.",
      descricao:
        "Horizontal, impede o deslizamento posterior do tálus; raramente rompe isoladamente.",
      relacoes: "Atrás do tornozelo, sob os tendões fibulares.",
      vasos: "Artéria fibular.",
      nervos: "Nervo sural.",
      clinica: "Lesado só em luxações completas do tornozelo.",
    },
  ),
  p(
    "ligamento-tibiofibular-anterior",
    "articulacoes-tibiofibulares",
    "Ligamento tibiofibular anterior (sindesmose)",
    "Ligamentum tibiofibulare anterius",
    "Membro inferior",
    {
      resumo:
        "Une tíbia e fíbula à frente, logo acima do tornozelo; parte da sindesmose tibiofibular.",
      descricao:
        "Com o ligamento tibiofibular posterior, o interósseo e a membrana interóssea, mantém a pinça maleolar que abraça o tálus.",
      relacoes: "Acima do talofibular anterior.",
      vasos: "Ramo perfurante da artéria fibular.",
      nervos: "Nervo fibular profundo.",
      clinica:
        "'Entorse alta' do tornozelo (rotação externa): lesão da sindesmose, recuperação mais lenta.",
    },
  ),
];

/** Peças reais do BodyParts3D que mudam do esquelético para o articular, com o grupo novo. */
export const GRUPO_DAS_REAIS = {
  "discos-intervertebrais": "articulacoes-intervertebrais",
  "membranas-interosseas": "articulacoes-radioulnares",
  "ligamento-plantar-longo": "articulacoes-do-tarso",
};
