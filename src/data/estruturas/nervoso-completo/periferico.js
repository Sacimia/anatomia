// Sistema nervoso periférico: plexos e nervos periféricos (modelos esquemáticos).

import { a } from "../esqueletico/util";

const ESQ = "Modelo esquemático: trajeto aproximado, ancorado nos marcadores ósseos.";

function grupo(id, nome, latim, regiao, pai, resumo, descricao, clinica) {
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
  };
}

function n(id, nome, latim, regiao, pai, campos) {
  return { id, nome, latim, regiao, grupo: pai, modelo: ESQ, ...campos };
}

export const GRUPOS_PERIFERICOS = [
  grupo(
    "sistema-nervoso-periferico",
    "Sistema nervoso periférico",
    "Systema nervosum periphericum",
    "Corpo todo",
    null,
    "Nervos cranianos, nervos espinais, plexos, gânglios e terminações nervosas fora do SNC.",
    "Leva informação sensitiva ao SNC (fibras aferentes) e comandos aos músculos e glândulas (eferentes). Cada nervo é um feixe de fascículos envolvidos por endoneuro, perineuro e epineuro.",
    "Lesões periféricas causam paralisia flácida, atrofia e perda sensitiva na área do nervo; os axônios podem regenerar cerca de 1 mm por dia se o envoltório estiver preservado.",
  ),
  grupo(
    "nervos-espinais",
    "Nervos espinais",
    "Nervi spinales",
    "Dorso",
    "sistema-nervoso-periferico",
    "31 pares: 8 cervicais, 12 torácicos, 5 lombares, 5 sacrais e 1 coccígeo.",
    "São nervos mistos formados pela união das raízes anterior e posterior no forame intervertebral. Cada um inerva uma faixa de pele (dermátomo) e um grupo de músculos (miótomo).",
    "O mapa de dermátomos e os reflexos permitem localizar o nível de uma hérnia de disco ou lesão medular.",
  ),
  grupo(
    "nervos-cervicais",
    "Nervos cervicais (C1–C8)",
    "Nervi cervicales",
    "Pescoço",
    "nervos-espinais",
    "Oito pares; formam os plexos cervical (C1–C4) e braquial (C5–T1).",
    "C1 a C7 saem acima da vértebra de mesmo número; C8 sai entre C7 e T1.",
    "Radiculopatias cervicais mais comuns: C6 e C7.",
  ),
  grupo(
    "nervos-toracicos",
    "Nervos torácicos (T1–T12)",
    "Nervi thoracici",
    "Tórax",
    "nervos-espinais",
    "Doze pares; não formam plexos (exceto T1): correm como nervos intercostais.",
    "Inervam a parede do tórax e do abdome em faixas segmentares.",
    "Herpes-zóster aparece seguindo um dermátomo torácico.",
  ),
  grupo(
    "nervos-lombares",
    "Nervos lombares (L1–L5)",
    "Nervi lumbales",
    "Abdome / Dorso",
    "nervos-espinais",
    "Cinco pares; formam o plexo lombar (L1–L4) e o tronco lombossacral (L4–L5).",
    "Suas raízes descem na cauda equina antes de sair.",
    "Hérnias L4–L5 e L5–S1 são as mais frequentes (ciatalgia).",
  ),
  grupo(
    "nervos-sacrais",
    "Nervos sacrais e coccígeo (S1–Co1)",
    "Nervi sacrales et coccygeus",
    "Pelve",
    "nervos-espinais",
    "Saem pelos forames sacrais anteriores (ramos anteriores) e posteriores.",
    "Formam os plexos sacral e coccígeo; S2–S4 levam o parassimpático pélvico.",
    "Síndrome da cauda equina: anestesia em sela e disfunção esfincteriana.",
  ),
  grupo(
    "plexos-nervosos",
    "Plexos nervosos",
    "Plexus nervorum spinalium",
    "Corpo todo",
    "sistema-nervoso-periferico",
    "Redes formadas pelos ramos anteriores dos nervos espinais: cervical, braquial, lombar, sacral e coccígeo.",
    "Nos plexos as fibras de vários níveis se misturam, de modo que cada nervo periférico tem fibras de mais de um segmento e cada segmento chega a vários nervos.",
    "Por isso a lesão de uma raiz só causa fraqueza parcial, enquanto a de um nervo periférico pode paralisar um músculo inteiro.",
  ),
  grupo(
    "nervos-do-membro-superior",
    "Nervos do membro superior",
    "Nervi membri superioris",
    "Membro superior",
    "sistema-nervoso-periferico",
    "Ramos terminais do plexo braquial: musculocutâneo, axilar, radial, mediano e ulnar.",
    "Regra prática: o compartimento anterior do braço é do musculocutâneo; o posterior do braço e do antebraço, do radial; o anterior do antebraço, do mediano (e ulnar); a mão, do ulnar (e mediano na eminência tenar).",
    "Mão caída (radial), mão do pregador/benção (mediano), mão em garra (ulnar).",
  ),
  grupo(
    "nervos-do-membro-inferior",
    "Nervos do membro inferior",
    "Nervi membri inferioris",
    "Membro inferior",
    "sistema-nervoso-periferico",
    "Ramos dos plexos lombar (femoral, obturatório) e sacral (isquiático, tibial, fibulares, glúteos, pudendo).",
    "Coxa anterior: femoral; medial: obturatório; posterior: isquiático. Perna posterior e planta: tibial; perna anterior: fibular profundo; lateral: fibular superficial.",
    "Pé caído (fibular comum), marcha de Trendelenburg (glúteo superior).",
  ),
  grupo(
    "nervos-da-parede-do-tronco",
    "Nervos da parede do tronco e do pescoço",
    "Nervi trunci",
    "Tórax / Abdome",
    "sistema-nervoso-periferico",
    "Nervos intercostais, frênico e ramos do plexo lombar para a parede abdominal.",
    "Inervam a parede torácica e abdominal e o diafragma.",
    "Bloqueio intercostal alivia a dor de fraturas de costela.",
  ),
];

export const PERIFERICOS = [
  // ------------------------------------------------------------ plexos
  n(
    "plexo-cervical",
    "Plexo cervical",
    "Plexus cervicalis",
    "Pescoço",
    "plexos-nervosos",
    {
      resumo: "Ramos anteriores de C1–C4, sob o músculo esternocleidomastóideo.",
      descricao:
        "Dá ramos cutâneos que emergem no ponto nervoso do pescoço (margem posterior do esternocleidomastóideo) e ramos motores: alça cervical (músculos infra-hióideos) e nervo frênico.",
      acidentes: [
        a("parte", "Nervo occipital menor (C2)", "Pele atrás da orelha."),
        a(
          "parte",
          "Nervo auricular magno (C2–C3)",
          "Pele sobre a parótida e o ângulo da mandíbula.",
        ),
        a(
          "parte",
          "Nervo cervical transverso (C2–C3)",
          "Pele da face anterior do pescoço.",
        ),
        a(
          "parte",
          "Nervos supraclaviculares (C3–C4)",
          "Pele sobre a clavícula e o ombro.",
        ),
        a(
          "parte",
          "Alça cervical (C1–C3)",
          "Alça motora para os músculos infra-hióideos.",
        ),
        a("parte", "Nervo frênico (C3–C5)", "Único nervo motor do diafragma."),
      ],
      relacoes:
        "Profundo ao esternocleidomastóideo, sobre os músculos escaleno médio e levantador da escápula.",
      vasos: "Ramos da artéria cervical ascendente.",
      nervos: "Comunica-se com o hipoglosso (alça cervical) e com o acessório.",
      clinica:
        "O bloqueio do plexo cervical superficial (no ponto de Erb do pescoço) anestesia a pele do pescoço para cirurgias da tireoide e da carótida.",
    },
  ),
  n(
    "plexo-braquial",
    "Plexo braquial",
    "Plexus brachialis",
    "Pescoço / Axila",
    "plexos-nervosos",
    {
      resumo: "Ramos anteriores de C5–T1; inerva todo o membro superior.",
      descricao:
        "Organiza-se em raízes, troncos, divisões, fascículos e ramos terminais ('Raízes Tomam Decisões Fazendo Ramos'). As raízes passam entre os escalenos anterior e médio, os troncos no trígono posterior do pescoço, as divisões atrás da clavícula e os fascículos na axila, em volta da artéria axilar.",
      acidentes: [
        a(
          "parte",
          "Raízes (C5–T1)",
          "Ramos anteriores, entre os músculos escalenos; dão o dorsal da escápula e o torácico longo.",
          "raizes",
        ),
        a(
          "parte",
          "Troncos superior, médio e inferior",
          "C5–C6, C7 e C8–T1; do superior sai o supraescapular.",
          "troncos",
        ),
        a(
          "parte",
          "Divisões anteriores e posteriores",
          "Atrás da clavícula; as anteriores vão para os flexores e as posteriores para os extensores.",
        ),
        a(
          "parte",
          "Fascículos lateral, medial e posterior",
          "Nomeados pela posição em relação à artéria axilar.",
          "fasciculos",
        ),
        a(
          "parte",
          "Ramos terminais",
          "Musculocutâneo (lateral), ulnar (medial), mediano (lateral + medial, em 'M'), axilar e radial (posterior).",
        ),
      ],
      relacoes:
        "Acompanha a artéria subclávia e depois a axilar; passa sobre a primeira costela, abaixo da clavícula e do músculo peitoral menor.",
      vasos: "Artérias subclávia e axilar no centro do plexo.",
      nervos:
        "Dá também os nervos peitorais, subescapulares, toracodorsal e cutâneos mediais do braço e do antebraço.",
      clinica:
        "Paralisia de Erb (C5–C6, tração do ombro no parto): braço pendente em rotação medial, 'gorjeta do garçom'. Paralisia de Klumpke (C8–T1): mão em garra, às vezes com síndrome de Horner. Bloqueio do plexo braquial (interescalênico, axilar) para cirurgias do membro superior.",
    },
  ),
  n("plexo-lombar", "Plexo lombar", "Plexus lumbalis", "Abdome", "plexos-nervosos", {
    resumo: "Ramos anteriores de L1–L4, dentro do músculo psoas maior.",
    descricao:
      "Dá ramos para a parede abdominal inferior, a região inguinal e a coxa anterior e medial. Saem pela margem lateral do psoas (ílio-hipogástrico, ilioinguinal, cutâneo femoral lateral, femoral), pela face anterior (genitofemoral) e pela margem medial (obturatório).",
    acidentes: [
      a(
        "parte",
        "Nervo ílio-hipogástrico (L1)",
        "Pele suprapúbica e músculos abdominais inferiores.",
      ),
      a(
        "parte",
        "Nervo ilioinguinal (L1)",
        "Passa pelo canal inguinal; pele do escroto ou lábio maior e coxa medial superior.",
      ),
      a(
        "parte",
        "Nervo genitofemoral (L1–L2)",
        "Ramo genital (cremaster) e ramo femoral (pele do trígono femoral).",
      ),
      a(
        "parte",
        "Nervo cutâneo femoral lateral (L2–L3)",
        "Pele da face lateral da coxa.",
      ),
      a(
        "parte",
        "Nervo femoral (L2–L4)",
        "Maior ramo: quadríceps e pele da coxa anterior e da perna medial.",
      ),
      a("parte", "Nervo obturatório (L2–L4)", "Adutores da coxa."),
    ],
    relacoes: "Na espessura do psoas maior, à frente dos processos transversos lombares.",
    vasos: "Artérias lombares e iliolombar.",
    nervos: "O tronco lombossacral (L4–L5) liga o plexo lombar ao sacral.",
    clinica:
      "Abscesso ou hematoma do psoas pode irritar o plexo, causando dor na coxa e flexão do quadril antálgica.",
  }),
  n("plexo-sacral", "Plexo sacral", "Plexus sacralis", "Pelve", "plexos-nervosos", {
    resumo:
      "Tronco lombossacral (L4–L5) e ramos anteriores de S1–S4, sobre o músculo piriforme.",
    descricao:
      "Forma uma lâmina triangular na parede posterior da pelve e sai pelo forame isquiático maior. Seu principal ramo é o nervo isquiático; dá também os glúteos, o pudendo e o cutâneo femoral posterior.",
    acidentes: [
      a(
        "parte",
        "Tronco lombossacral",
        "União de parte de L4 com L5, que desce sobre a asa do sacro.",
      ),
      a("parte", "Nervo isquiático (L4–S3)", "O maior nervo do corpo."),
      a(
        "parte",
        "Nervos glúteos superior (L4–S1) e inferior (L5–S2)",
        "Glúteos médio e mínimo e tensor da fáscia lata; glúteo máximo.",
      ),
      a("parte", "Nervo pudendo (S2–S4)", "Períneo e esfíncteres externos."),
      a(
        "parte",
        "Nervo cutâneo femoral posterior (S1–S3)",
        "Pele da face posterior da coxa.",
      ),
      a(
        "parte",
        "Nervos esplâncnicos pélvicos (S2–S4)",
        "Parassimpático para as vísceras pélvicas.",
      ),
    ],
    relacoes: "Sobre o piriforme, atrás dos vasos ilíacos internos e do ureter.",
    vasos:
      "Ramos da artéria ilíaca interna passam entre suas raízes (glúteas superior e inferior).",
    nervos: "Recebe ramos comunicantes cinzentos do tronco simpático sacral.",
    clinica:
      "Tumores pélvicos ou a cabeça fetal no parto podem comprimir o plexo, causando dor e fraqueza no membro inferior.",
  }),
  // ------------------------------------------------------------ membro superior
  n(
    "nervo-musculocutaneo",
    "Nervo musculocutâneo",
    "Nervus musculocutaneus",
    "Membro superior",
    "nervos-do-membro-superior",
    {
      resumo:
        "Do fascículo lateral (C5–C7); inerva os flexores do braço e a pele lateral do antebraço.",
      descricao:
        "Perfura o músculo coracobraquial, desce entre o bíceps e o braquial e, acima do cotovelo, continua como nervo cutâneo lateral do antebraço.",
      acidentes: [
        a("parte", "Ramos musculares", "Coracobraquial, bíceps braquial e braquial."),
        a(
          "parte",
          "Nervo cutâneo lateral do antebraço",
          "Ramo terminal sensitivo, lateral ao tendão do bíceps.",
        ),
      ],
      relacoes: "Perfura o coracobraquial; fica entre o bíceps e o braquial.",
      vasos: "Ramos da artéria braquial.",
      nervos: "Pode se comunicar com o mediano no braço.",
      clinica:
        "Lesão rara (isolada): fraqueza da flexão e da supinação do cotovelo e perda do reflexo bicipital.",
    },
  ),
  n(
    "nervo-axilar",
    "Nervo axilar",
    "Nervus axillaris",
    "Ombro",
    "nervos-do-membro-superior",
    {
      resumo:
        "Do fascículo posterior (C5–C6); passa pelo espaço quadrangular e contorna o colo cirúrgico do úmero.",
      descricao:
        "Acompanha a artéria circunflexa posterior do úmero pelo espaço quadrangular (redondo menor, redondo maior, cabeça longa do tríceps e úmero) e inerva o deltoide, o redondo menor e a pele sobre o deltoide.",
      acidentes: [
        a(
          "forame",
          "Espaço quadrangular",
          "Passagem para a região posterior do ombro.",
          "espaco-quadrangular",
        ),
        a("parte", "Ramos musculares", "Deltoide e redondo menor."),
        a(
          "parte",
          "Nervo cutâneo lateral superior do braço",
          "Pele sobre a metade inferior do deltoide ('área do distintivo').",
        ),
      ],
      relacoes: "Junto ao colo cirúrgico do úmero e abaixo da cápsula do ombro.",
      vasos: "Artéria circunflexa posterior do úmero.",
      nervos: "Ramo terminal do fascículo posterior, junto com o radial.",
      clinica:
        "Lesado em fraturas do colo cirúrgico e na luxação anterior do ombro: perda da abdução após 15° e anestesia na 'área do distintivo'.",
    },
  ),
  n(
    "nervo-radial",
    "Nervo radial",
    "Nervus radialis",
    "Membro superior",
    "nervos-do-membro-superior",
    {
      resumo:
        "Maior ramo do fascículo posterior (C5–T1); inerva todos os extensores do braço e do antebraço.",
      descricao:
        "Passa atrás do úmero no sulco do nervo radial, perfura o septo lateral, cruza à frente do epicôndilo lateral e se divide em ramo superficial (sensitivo, dorso da mão) e ramo profundo (interósseo posterior, que atravessa o supinador).",
      acidentes: [
        a(
          "sulco",
          "Sulco do nervo radial",
          "Na face posterior do úmero, com a artéria braquial profunda.",
          "sulco-do-nervo-radial",
        ),
        a(
          "parte",
          "Ramos musculares no braço",
          "Tríceps, ancôneo, braquiorradial e extensor radial longo do carpo.",
        ),
        a(
          "parte",
          "Ramo superficial",
          "Pele do dorso lateral da mão e dos três dedos e meio laterais (até a falange média).",
        ),
        a(
          "parte",
          "Ramo profundo (nervo interósseo posterior)",
          "Atravessa o supinador e inerva os extensores do antebraço.",
        ),
      ],
      relacoes:
        "Contato direto com o úmero no sulco; no cotovelo, entre o braquial e o braquiorradial.",
      vasos: "Artéria braquial profunda no sulco.",
      nervos: "Ramo terminal do fascículo posterior.",
      clinica:
        "Fratura da diáfise do úmero ou 'paralisia do sábado à noite' (compressão do braço no encosto): mão caída (punho e dedos não estendem). O tríceps costuma ser poupado porque seus ramos saem antes do sulco.",
    },
  ),
  n(
    "nervo-mediano",
    "Nervo mediano",
    "Nervus medianus",
    "Membro superior",
    "nervos-do-membro-superior",
    {
      resumo:
        "Dos fascículos lateral e medial (C6–T1); flexores do antebraço, músculos tenares e pele palmar lateral.",
      descricao:
        "Desce com a artéria braquial, passa na fossa cubital medial ao tendão do bíceps, entre as cabeças do pronador redondo, corre entre os flexores superficial e profundo dos dedos e entra na mão pelo túnel do carpo.",
      acidentes: [
        a(
          "fossa",
          "Fossa cubital",
          "Medial à artéria braquial e ao tendão do bíceps.",
          "fossa-cubital",
        ),
        a(
          "forame",
          "Túnel do carpo",
          "Sob o retináculo dos músculos flexores, com nove tendões.",
          "tunel-do-carpo",
        ),
        a(
          "parte",
          "Nervo interósseo anterior",
          "Flexor longo do polegar, metade lateral do flexor profundo dos dedos e pronador quadrado.",
        ),
        a(
          "parte",
          "Ramo recorrente (tenar)",
          "Músculos da eminência tenar (oponente, abdutor curto e flexor curto do polegar).",
        ),
        a(
          "parte",
          "Nervos digitais palmares",
          "Pele palmar dos três dedos e meio laterais e dois lumbricais laterais.",
        ),
      ],
      relacoes: "Cruza a artéria braquial de lateral para medial no braço.",
      vasos: "Artéria braquial; no antebraço, artéria mediana (às vezes persistente).",
      nervos:
        "Pode trocar fibras com o ulnar no antebraço (anastomose de Martin-Gruber).",
      clinica:
        "Síndrome do túnel do carpo: formigamento noturno nos três primeiros dedos, atrofia tenar (sinais de Tinel e Phalen). Lesão no cotovelo: 'mão de bênção' ao tentar fechar a mão.",
    },
  ),
  n(
    "nervo-ulnar",
    "Nervo ulnar",
    "Nervus ulnaris",
    "Membro superior",
    "nervos-do-membro-superior",
    {
      resumo:
        "Do fascículo medial (C8–T1); passa atrás do epicôndilo medial e inerva a maioria dos músculos intrínsecos da mão.",
      descricao:
        "Desce medial à artéria braquial, passa atrás do epicôndilo medial no sulco do nervo ulnar ('osso do cotovelo'), entra no antebraço entre as cabeças do flexor ulnar do carpo e chega à mão pelo canal de Guyon, ao lado do pisiforme.",
      acidentes: [
        a(
          "sulco",
          "Sulco do nervo ulnar",
          "Atrás do epicôndilo medial; o nervo é palpável ali.",
          "sulco-do-nervo-ulnar",
        ),
        a(
          "forame",
          "Canal de Guyon",
          "Entre o pisiforme e o hâmulo do hamato.",
          "canal-de-guyon",
        ),
        a(
          "parte",
          "Ramos musculares no antebraço",
          "Flexor ulnar do carpo e metade medial do flexor profundo dos dedos.",
        ),
        a(
          "parte",
          "Ramo profundo",
          "Hipotenares, interósseos, dois lumbricais mediais, adutor do polegar.",
        ),
        a(
          "parte",
          "Ramo superficial",
          "Pele do dedo mínimo e da metade medial do anular.",
        ),
      ],
      relacoes: "No cotovelo fica sobre a cápsula articular, coberto só por pele.",
      vasos: "Artéria ulnar, lateral ao nervo no antebraço e no punho.",
      nervos: "Ramo terminal do fascículo medial.",
      clinica:
        "Lesão no cotovelo (fratura do epicôndilo medial, síndrome do túnel cubital): mão em garra do 4º e 5º dedos, sinal de Froment (adutor do polegar fraco), atrofia dos interósseos.",
    },
  ),
  // ------------------------------------------------------------ parede do tronco
  n(
    "nervos-intercostais",
    "Nervos intercostais",
    "Nervi intercostales",
    "Tórax",
    "nervos-da-parede-do-tronco",
    {
      resumo: "Ramos anteriores de T1–T11 (e o subcostal, T12), no sulco da costela.",
      descricao:
        "Correm entre os músculos intercostais interno e íntimo, abaixo da veia e da artéria intercostais (ordem VAN de cima para baixo). Os seis superiores ficam no tórax; os inferiores (toracoabdominais) continuam para a parede do abdome.",
      acidentes: [
        a(
          "sulco",
          "Sulco da costela",
          "Na margem inferior de cada costela, protege o feixe vasculonervoso.",
        ),
        a("parte", "Ramo cutâneo lateral", "Emerge na linha axilar média."),
        a(
          "parte",
          "Ramo cutâneo anterior",
          "Emerge junto ao esterno ou na bainha do reto.",
        ),
        a(
          "parte",
          "Nervo intercostobraquial (T2)",
          "Pele da axila e da face medial do braço.",
        ),
      ],
      relacoes:
        "Entre os intercostais interno e íntimo, sob a margem inferior da costela.",
      vasos: "Artéria e veia intercostais posteriores (ordem VAN: veia, artéria, nervo).",
      nervos: "Recebem ramos comunicantes do tronco simpático.",
      clinica:
        "A drenagem torácica é feita na margem SUPERIOR da costela de baixo para não lesar o feixe. Herpes-zóster e bloqueio intercostal.",
    },
  ),
  n(
    "nervo-frenico",
    "Nervo frênico",
    "Nervus phrenicus",
    "Pescoço / Tórax",
    "nervos-da-parede-do-tronco",
    {
      resumo: "C3–C5; desce sobre o escaleno anterior e pelo mediastino até o diafragma.",
      descricao:
        "Único nervo motor do diafragma; também é sensitivo para o pericárdio, a pleura mediastinal e o peritônio diafragmático. Passa à frente do hilo do pulmão (o vago passa atrás).",
      acidentes: [
        a(
          "parte",
          "Parte cervical",
          "Sobre o músculo escaleno anterior, sob a fáscia pré-vertebral.",
        ),
        a(
          "parte",
          "Parte torácica",
          "Entre o pericárdio fibroso e a pleura mediastinal, à frente do hilo pulmonar.",
        ),
        a(
          "parte",
          "Ramos frenicoabdominais",
          "Atravessam o diafragma e inervam o peritônio subjacente.",
        ),
      ],
      relacoes:
        "Direito: ao lado da veia cava superior. Esquerdo: cruza o arco da aorta e o ventrículo esquerdo.",
      vasos: "Artéria pericardicofrênica (ramo da torácica interna) acompanha-o.",
      nervos: "Pode ter um nervo frênico acessório (do subclávio).",
      clinica:
        "Irritação do diafragma (abscesso subfrênico, sangue da ruptura do baço) dá dor referida no ombro (C4). Lesão causa elevação da cúpula diafragmática; soluço por irritação.",
    },
  ),
  n(
    "nervo-ilio-hipogastrico",
    "Nervo ílio-hipogástrico",
    "Nervus iliohypogastricus",
    "Abdome",
    "nervos-da-parede-do-tronco",
    {
      resumo:
        "L1; pele suprapúbica e da região glútea lateral, músculos abdominais inferiores.",
      descricao:
        "Sai pela margem lateral do psoas, passa à frente do quadrado do lombo, perfura o transverso do abdome e corre entre ele e o oblíquo interno.",
      relacoes: "Acima e paralelo ao ilioinguinal.",
      vasos: "Ramos da artéria circunflexa ilíaca profunda.",
      nervos: "Ramo do plexo lombar.",
      clinica:
        "Pode ser lesado em incisões baixas (Pfannenstiel, apendicectomia), causando dor ou dormência suprapúbica.",
    },
  ),
  n(
    "nervo-ilioinguinal",
    "Nervo ilioinguinal",
    "Nervus ilioinguinalis",
    "Abdome",
    "nervos-da-parede-do-tronco",
    {
      resumo: "L1; atravessa o canal inguinal e sai pelo anel inguinal superficial.",
      descricao:
        "Inerva os músculos oblíquo interno e transverso e a pele da coxa medial superior, da raiz do pênis e do escroto anterior (ou do monte do púbis e lábio maior).",
      relacoes: "No canal inguinal, sobre o funículo espermático (ou ligamento redondo).",
      vasos: "Ramos da artéria circunflexa ilíaca profunda.",
      nervos: "Ramo do plexo lombar.",
      clinica:
        "Lesão ou aprisionamento na cirurgia de hérnia inguinal: dor crônica na virilha.",
    },
  ),
  n(
    "nervo-genitofemoral",
    "Nervo genitofemoral",
    "Nervus genitofemoralis",
    "Abdome",
    "nervos-da-parede-do-tronco",
    {
      resumo: "L1–L2; perfura e desce na face anterior do psoas.",
      descricao:
        "Divide-se em ramo genital (entra no canal inguinal; músculo cremaster e pele do escroto) e ramo femoral (pele do trígono femoral).",
      relacoes: "Sobre o psoas, atrás do ureter.",
      vasos: "Acompanha a artéria ilíaca externa.",
      nervos: "Ramo do plexo lombar.",
      clinica:
        "Via aferente (ramo femoral) e eferente (ramo genital) do reflexo cremastérico (L1–L2).",
    },
  ),
  // ------------------------------------------------------------ membro inferior
  n(
    "nervo-cutaneo-femoral-lateral",
    "Nervo cutâneo femoral lateral",
    "Nervus cutaneus femoris lateralis",
    "Membro inferior",
    "nervos-do-membro-inferior",
    {
      resumo:
        "L2–L3; passa sob o ligamento inguinal, junto à espinha ilíaca anterossuperior.",
      descricao: "Nervo puramente sensitivo da face anterolateral da coxa.",
      relacoes:
        "Cruza o ilíaco e passa sob ou através do ligamento inguinal, 1–2 cm medial à EIAS.",
      vasos: "Ramos da circunflexa ilíaca profunda.",
      nervos: "Ramo do plexo lombar.",
      clinica:
        "Meralgia parestésica: ardor e dormência na coxa lateral por compressão (cintos apertados, obesidade, gestação).",
    },
  ),
  n(
    "nervo-femoral",
    "Nervo femoral",
    "Nervus femoralis",
    "Membro inferior",
    "nervos-do-membro-inferior",
    {
      resumo: "L2–L4; maior ramo do plexo lombar: quadríceps e pele da coxa anterior.",
      descricao:
        "Desce no sulco entre o psoas e o ilíaco, passa sob o ligamento inguinal lateral à artéria femoral (fora da bainha femoral) e se abre em leque no trígono femoral. Seu ramo mais longo, o nervo safeno (ficha própria), acompanha a veia safena magna até o pé.",
      acidentes: [
        a(
          "fossa",
          "Trígono femoral",
          "Ordem de lateral para medial: Nervo, Artéria, Veia, espaço vazio, Linfáticos (NAVEL).",
          "trigono-femoral",
        ),
        a("parte", "Ramos musculares", "Quadríceps femoral, sartório, pectíneo, ilíaco."),
        a(
          "parte",
          "Ramos cutâneos anteriores",
          "Pele da face anterior e medial da coxa.",
        ),
        a(
          "parte",
          "Nervo safeno",
          "Atravessa o canal dos adutores; pele da face medial da perna e do pé.",
        ),
      ],
      relacoes: "Lateral à artéria femoral, fora da bainha femoral.",
      vasos: "Artéria e veia femorais; o safeno acompanha a veia safena magna.",
      nervos: "Ramo do plexo lombar.",
      clinica:
        "Lesão: fraqueza para estender o joelho (cai ao subir escadas) e perda do reflexo patelar. Bloqueio femoral para cirurgias do joelho e fratura do fêmur.",
    },
  ),
  n(
    "nervo-obturatorio",
    "Nervo obturatório",
    "Nervus obturatorius",
    "Membro inferior",
    "nervos-do-membro-inferior",
    {
      resumo: "L2–L4; sai pelo canal obturatório e inerva os adutores da coxa.",
      descricao:
        "Emerge na margem medial do psoas, corre na parede lateral da pelve e atravessa o canal obturatório, dividindo-se em ramos anterior e posterior em volta do adutor curto.",
      acidentes: [
        a(
          "forame",
          "Canal obturatório",
          "Na parte superior do forame obturado, com os vasos obturatórios.",
        ),
        a(
          "parte",
          "Ramo anterior",
          "Adutor longo, adutor curto, grácil; pele da coxa medial.",
        ),
        a(
          "parte",
          "Ramo posterior",
          "Obturador externo e parte adutora do adutor magno.",
        ),
      ],
      relacoes: "Parede lateral da pelve, junto ao ovário na mulher.",
      vasos: "Artéria e veia obturatórias.",
      nervos: "Ramo do plexo lombar.",
      clinica:
        "Doenças do ovário podem dar dor referida na coxa medial. Lesão: fraqueza da adução e marcha com o membro em abdução.",
    },
  ),
  n(
    "nervo-isquiatico",
    "Nervo isquiático",
    "Nervus ischiadicus",
    "Membro inferior",
    "nervos-do-membro-inferior",
    {
      resumo:
        "L4–S3; o maior nervo do corpo, sai pelo forame isquiático maior abaixo do piriforme.",
      descricao:
        "Desce entre o trocanter maior e o túber isquiático, sob o glúteo máximo, e pela face posterior da coxa, sob o bíceps femoral. Na verdade são dois nervos numa bainha comum (tibial e fibular comum), que se separam geralmente no ápice da fossa poplítea.",
      acidentes: [
        a(
          "forame",
          "Forame isquiático maior",
          "Sai abaixo do músculo piriforme.",
          "forame-isquiatico-maior",
        ),
        a(
          "parte",
          "Divisão tibial",
          "Isquiotibiais (exceto cabeça curta do bíceps) e parte do adutor magno.",
        ),
        a("parte", "Divisão fibular", "Cabeça curta do bíceps femoral."),
        a(
          "fossa",
          "Divisão na fossa poplítea",
          "Separação em nervos tibial e fibular comum.",
          "divisao-na-fossa-poplitea",
        ),
      ],
      relacoes:
        "Abaixo do piriforme, sobre os gêmeos, o obturador interno e o quadrado femoral; na coxa, sobre o adutor magno.",
      vasos: "Artéria glútea inferior e artéria do nervo isquiático.",
      nervos: "Ramo do plexo sacral.",
      clinica:
        "Injeções intramusculares devem ser aplicadas no quadrante superolateral da nádega para evitar o nervo. Ciatalgia (hérnia L4–L5/L5–S1) e síndrome do piriforme.",
    },
  ),
  n(
    "nervo-tibial",
    "Nervo tibial",
    "Nervus tibialis",
    "Membro inferior",
    "nervos-do-membro-inferior",
    {
      resumo:
        "L4–S3; continua o isquiático pela fossa poplítea e pela perna posterior até a planta.",
      descricao:
        "Atravessa a fossa poplítea (a estrutura mais superficial do feixe), desce sob o sóleo e passa atrás do maléolo medial no túnel do tarso, dividindo-se em plantares medial e lateral.",
      acidentes: [
        a(
          "forame",
          "Túnel do tarso",
          "Sob o retináculo dos flexores, atrás do maléolo medial.",
          "tunel-do-tarso",
        ),
        a(
          "parte",
          "Ramos musculares",
          "Gastrocnêmio, sóleo, poplíteo, tibial posterior, flexores longos dos dedos e do hálux.",
        ),
        a(
          "parte",
          "Nervo sural",
          "Formado com ramo do fibular comum; pele da face lateral do pé.",
        ),
        a(
          "parte",
          "Nervos plantares medial e lateral",
          "Músculos e pele da planta (como o mediano e o ulnar na mão).",
        ),
      ],
      relacoes: "Na fossa poplítea, superficial à veia e à artéria poplíteas.",
      vasos: "Artéria tibial posterior na perna.",
      nervos: "Ramo terminal do isquiático.",
      clinica:
        "Síndrome do túnel do tarso: dor e queimação na planta. Lesão alta: perda da flexão plantar e do reflexo aquileu.",
    },
  ),
  n(
    "nervo-fibular-comum",
    "Nervo fibular comum",
    "Nervus fibularis communis",
    "Membro inferior",
    "nervos-do-membro-inferior",
    {
      resumo: "L4–S2; contorna o colo da fíbula, onde é muito superficial.",
      descricao:
        "Segue a margem medial do bíceps femoral até a cabeça da fíbula, contorna o colo e, dentro do fibular longo, divide-se em fibular superficial e profundo.",
      acidentes: [
        a(
          "parte",
          "Colo da fíbula",
          "Ponto onde o nervo é palpável e vulnerável.",
          "colo-da-fibula",
        ),
        a("parte", "Nervo cutâneo sural lateral", "Pele da face lateral da perna."),
      ],
      relacoes: "Sobre o osso, coberto só por pele e fáscia no colo da fíbula.",
      vasos: "Ramos da artéria poplítea (geniculares).",
      nervos: "Ramo terminal do isquiático.",
      clinica:
        "Nervo mais lesado do membro inferior (fratura da fíbula, gesso apertado, cruzar as pernas): pé caído com marcha escarvante e perda sensitiva no dorso do pé.",
    },
  ),
  n(
    "nervo-fibular-superficial",
    "Nervo fibular superficial",
    "Nervus fibularis superficialis",
    "Membro inferior",
    "nervos-do-membro-inferior",
    {
      resumo: "Músculos fibulares longo e curto e pele do dorso do pé.",
      descricao:
        "Desce no compartimento lateral da perna, perfura a fáscia no terço distal e se divide em nervos cutâneos dorsais do pé.",
      relacoes: "Entre os músculos fibulares e o extensor longo dos dedos.",
      vasos:
        "Sem artéria acompanhante importante (o compartimento lateral recebe ramos da fibular).",
      nervos: "Ramo do fibular comum.",
      clinica:
        "Lesão: perda da eversão do pé e dormência no dorso (poupa o 1º espaço interdigital).",
    },
  ),
  n(
    "nervo-fibular-profundo",
    "Nervo fibular profundo",
    "Nervus fibularis profundus",
    "Membro inferior",
    "nervos-do-membro-inferior",
    {
      resumo:
        "Músculos do compartimento anterior da perna e pele do 1º espaço interdigital.",
      descricao:
        "Acompanha a artéria tibial anterior sobre a membrana interóssea, passa sob o retináculo dos extensores e termina no dorso do pé.",
      relacoes:
        "Junto à artéria tibial anterior, entre o tibial anterior e o extensor longo do hálux.",
      vasos: "Artéria tibial anterior e artéria dorsal do pé.",
      nervos: "Ramo do fibular comum.",
      clinica:
        "Lesão: pé caído (perda da dorsiflexão). Síndrome compartimental anterior.",
    },
  ),
  n(
    "nervo-gluteo-superior",
    "Nervo glúteo superior",
    "Nervus gluteus superior",
    "Região glútea",
    "nervos-do-membro-inferior",
    {
      resumo:
        "L4–S1; sai acima do piriforme e inerva glúteo médio, glúteo mínimo e tensor da fáscia lata.",
      descricao: "Corre entre os glúteos médio e mínimo com os vasos glúteos superiores.",
      relacoes: "Acima do piriforme no forame isquiático maior.",
      vasos: "Artéria glútea superior.",
      nervos: "Ramo do plexo sacral.",
      clinica:
        "Lesão: sinal de Trendelenburg (a pelve cai do lado oposto ao apoio) e marcha anserina.",
    },
  ),
  n(
    "nervo-gluteo-inferior",
    "Nervo glúteo inferior",
    "Nervus gluteus inferior",
    "Região glútea",
    "nervos-do-membro-inferior",
    {
      resumo: "L5–S2; sai abaixo do piriforme e inerva o glúteo máximo.",
      descricao:
        "Entra pela face profunda do glúteo máximo com os vasos glúteos inferiores.",
      relacoes: "Abaixo do piriforme, junto ao isquiático.",
      vasos: "Artéria glútea inferior.",
      nervos: "Ramo do plexo sacral.",
      clinica:
        "Lesão: dificuldade para levantar da cadeira e subir escadas (extensão do quadril).",
    },
  ),
  n(
    "nervo-pudendo",
    "Nervo pudendo",
    "Nervus pudendus",
    "Pelve / Períneo",
    "nervos-do-membro-inferior",
    {
      resumo:
        "S2–S4; sai pelo forame isquiático maior, contorna a espinha isquiática e volta pelo menor até o períneo.",
      descricao:
        "Corre no canal pudendo (de Alcock), na parede lateral da fossa isquioanal, e dá o nervo retal inferior, os perineais e o nervo dorsal do pênis ou do clitóris.",
      acidentes: [
        a("parte", "Nervo retal inferior", "Esfíncter externo do ânus e pele perianal."),
        a(
          "parte",
          "Nervos perineais",
          "Músculos do períneo, esfíncter externo da uretra, pele do escroto ou lábios.",
        ),
        a("parte", "Nervo dorsal do pênis/clitóris", "Sensibilidade da glande."),
        a(
          "forame",
          "Canal pudendo (de Alcock)",
          "Desdobramento da fáscia do obturador interno.",
        ),
      ],
      relacoes: "Contorna o ligamento sacroespinal junto à espinha isquiática.",
      vasos: "Artéria e veia pudendas internas.",
      nervos: "Ramo do plexo sacral.",
      clinica:
        "Bloqueio do pudendo (palpando a espinha isquiática pela vagina) para o parto. Ciclistas podem ter neuropatia pudenda.",
    },
  ),
];
