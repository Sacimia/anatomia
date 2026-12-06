// Ossos que não existem no BodyParts3D: cóccix e ossículos da audição.
//
// Têm ficha completa, mas não têm peça própria no 3D. O campo "referencia"
// indica o osso vizinho que a cena destaca no lugar deles.

import { a } from "./util";

export default [
  {
    id: "coccix",
    nome: "Cóccix",
    latim: "Os coccygis",
    regiao: "Pelve",
    grupo: "coluna-vertebral",
    referencia: "sacro",
    resumo:
      "Osso triangular formado pela fusão de 3 a 5 vértebras coccígeas rudimentares; extremidade inferior da coluna.",
    descricao:
      "A base (1ª vértebra coccígea) articula-se com o ápice do sacro pela articulação sacrococcígea, uma sínfise com disco rudimentar. As vértebras perdem arcos e processos de cima para baixo: só a primeira guarda cornos e processos transversos.",
    acidentes: [
      a("articular", "Base", "Face oval que se articula com o ápice do sacro."),
      a(
        "processo",
        "Cornos coccígeos",
        "Pedículos e processos articulares rudimentares da 1ª vértebra; unem-se aos cornos sacrais por ligamentos e delimitam o 5º forame intervertebral sacral.",
      ),
      a(
        "processo",
        "Processos transversos rudimentares",
        "Da 1ª vértebra coccígea; fixação do ligamento sacrococcígeo lateral.",
      ),
      a(
        "processo",
        "Ápice",
        "Extremidade inferior arredondada; fixação do corpo anococcígeo.",
      ),
      a(
        "linha",
        "Face pélvica",
        "Côncava; inserção dos músculos coccígeo e levantador do ânus (iliococcígeo).",
      ),
      a(
        "linha",
        "Face dorsal",
        "Fixação dos ligamentos sacrococcígeos posteriores e de fibras do glúteo máximo.",
      ),
    ],
    relacoes:
      "Anterior: reto e corpo anococcígeo. Lateral: ligamentos sacrotuberal e sacroespinal. Posterior: pele da fenda interglútea.",
    vasos: "Artéria sacral mediana e ramos das sacrais laterais.",
    nervos: "Plexo coccígeo (S4–Co1) e nervo anococcígeo.",
    clinica:
      "Coccidínia (dor no cóccix), comum após quedas sentado e partos. Fraturas e luxações sacrococcígeas. O cisto pilonidal ocorre na pele sobre o cóccix.",
  },

  {
    id: "ossiculos-da-audicao",
    nome: "Ossículos da audição",
    latim: "Ossicula auditus",
    regiao: "Cabeça",
    grupo: "cranio",
    tipo: "grupo",
    referencia: "osso-temporal",
    resumo:
      "Martelo, bigorna e estribo: cadeia de três ossos em cada orelha média que leva a vibração do tímpano à janela do vestíbulo.",
    descricao:
      "Ficam na cavidade timpânica, dentro da parte petrosa do temporal. Funcionam como alavanca e concentrador de pressão: a área do tímpano é cerca de 17 vezes a da base do estribo, o que compensa a perda de energia na passagem do ar para o líquido da orelha interna. São os menores ossos do corpo e já têm o tamanho adulto ao nascer.",
    pontos: [
      "Articulação incudomalear: selar (sinovial)",
      "Articulação incudoestapédica: esferoide (sinovial)",
      "Sindesmose timpanoestapédica: base do estribo na janela do vestíbulo",
      "Músculos tensor do tímpano (V3) e estapédio (VII) amortecem sons intensos",
    ],
    clinica:
      "Otosclerose fixa o estribo e causa perda auditiva condutiva (tratada com estapedotomia). Otite média crônica e colesteatoma podem erodir a cadeia. Paralisia facial com perda do estapédio causa hiperacusia.",
  },
  {
    id: "martelo",
    nome: "Martelo",
    latim: "Malleus",
    regiao: "Cabeça",
    grupo: "ossiculos-da-audicao",
    referencia: "osso-temporal",
    pares: true,
    resumo:
      "O maior e mais lateral dos ossículos; o cabo fica preso à membrana timpânica.",
    descricao:
      "Tem cabeça, colo, cabo (manúbrio) e dois processos. A cabeça fica no recesso epitimpânico e articula-se com o corpo da bigorna.",
    acidentes: [
      a(
        "articular",
        "Cabeça",
        "Arredondada; face posterior em sela para a bigorna (incudomalear).",
      ),
      a(
        "linha",
        "Colo",
        "Estreitamento abaixo da cabeça, junto à parte flácida do tímpano.",
      ),
      a(
        "processo",
        "Cabo (manúbrio)",
        "Inserido na membrana timpânica; sua ponta forma o umbigo do tímpano.",
      ),
      a(
        "processo",
        "Processo lateral",
        "Faz saliência no tímpano (proeminência malear) e fixa as pregas maleares.",
      ),
      a(
        "processo",
        "Processo anterior",
        "Dirige-se à fissura petrotimpânica, fixado pelo ligamento anterior do martelo.",
      ),
      a("tuberosidade", "Face medial do cabo", "Inserção do músculo tensor do tímpano."),
    ],
    relacoes:
      "O nervo corda do tímpano cruza a face medial do colo. Ligamentos superior, anterior e lateral o suspendem na cavidade timpânica.",
    vasos: "Artéria timpânica anterior (da maxilar).",
    nervos: "Músculo tensor do tímpano inervado pelo nervo mandibular (V3).",
    clinica:
      "Na otoscopia, o cabo e o processo lateral são os pontos de referência do tímpano; o triângulo luminoso fica anteroinferior ao umbigo.",
  },
  {
    id: "bigorna",
    nome: "Bigorna",
    latim: "Incus",
    regiao: "Cabeça",
    grupo: "ossiculos-da-audicao",
    referencia: "osso-temporal",
    pares: true,
    resumo:
      "Ossículo intermediário, entre o martelo e o estribo; lembra um dente pré-molar.",
    descricao:
      "Tem corpo e dois ramos. O corpo articula-se com a cabeça do martelo; o ramo longo desce paralelo ao cabo do martelo e termina no processo lenticular, que se articula com o estribo.",
    acidentes: [
      a("articular", "Corpo", "Face anterior em sela para a cabeça do martelo."),
      a(
        "processo",
        "Ramo curto",
        "Projeta-se para trás até a fossa da bigorna, na entrada do antro mastóideo.",
      ),
      a("processo", "Ramo longo", "Desce atrás e paralelo ao cabo do martelo."),
      a(
        "processo",
        "Processo lenticular",
        "Na ponta do ramo longo; articula-se com a cabeça do estribo (incudoestapédica).",
      ),
    ],
    relacoes:
      "Ligamentos superior e posterior da bigorna. O corpo fica no recesso epitimpânico, junto ao ádito do antro.",
    vasos: "Ramos das artérias timpânica anterior e estilomastóidea.",
    nervos: "Mucosa pelo plexo timpânico (IX).",
    clinica:
      "O ramo longo tem irrigação frágil e é o ponto da cadeia mais erodido na otite média crônica; a reconstrução usa próteses (ossiculoplastia).",
  },
  {
    id: "estribo",
    nome: "Estribo",
    latim: "Stapes",
    regiao: "Cabeça",
    grupo: "ossiculos-da-audicao",
    referencia: "osso-temporal",
    pares: true,
    resumo:
      "O menor osso do corpo (cerca de 3 mm); sua base fecha a janela do vestíbulo.",
    descricao:
      "Tem cabeça, colo, dois ramos e base (platina). A base, presa pelo ligamento anular, transmite a vibração para a perilinfa da orelha interna.",
    acidentes: [
      a("articular", "Cabeça", "Articula-se com o processo lenticular da bigorna."),
      a("tuberosidade", "Colo", "Inserção do tendão do músculo estapédio."),
      a(
        "processo",
        "Ramos anterior e posterior",
        "Unem a cabeça à base, formando um arco.",
      ),
      a(
        "forame",
        "Forame obturado do estribo",
        "Espaço entre os ramos, fechado pela membrana do estribo.",
      ),
      a(
        "articular",
        "Base (platina)",
        "Oval; fixada na janela do vestíbulo pelo ligamento anular (sindesmose timpanoestapédica).",
      ),
    ],
    relacoes:
      "O nervo facial corre logo acima, no canal facial; o tendão do estapédio sai da eminência piramidal.",
    vasos: "Ramos da artéria timpânica posterior.",
    nervos: "Músculo estapédio inervado pelo nervo facial (VII).",
    clinica:
      "Otosclerose: osso novo fixa a base na janela do vestíbulo e causa surdez condutiva progressiva. O reflexo estapediano é usado na audiometria.",
  },
];
