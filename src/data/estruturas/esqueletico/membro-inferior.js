// Membro inferior: cíngulo (osso do quadril), coxa, perna e pé.

import { a } from "./util";

function tarsal(id, nome, latim, resumo, descricao, acidentes, clinica, relacoes) {
  return {
    id,
    nome,
    latim,
    regiao: "Membro inferior",
    grupo: "ossos-do-tarso",
    resumo,
    descricao,
    acidentes,
    relacoes:
      relacoes ||
      "Unido aos vizinhos por ligamentos dorsais, plantares e interósseos; participa dos arcos do pé.",
    vasos: "Artérias dorsal do pé, plantares medial e lateral e ramos da fibular.",
    nervos: "Nervos plantares e fibular profundo.",
    clinica,
  };
}

const METATARSAL = {
  1: {
    nome: "I metatarsal (do hálux)",
    descricao:
      "O mais curto e robusto; suporta grande parte do peso no apoio. Sob a cabeça ficam dois ossos sesamoides.",
    acidentes: [
      a(
        "tuberosidade",
        "Tuberosidade do I metatarsal",
        "Face plantar da base; inserção do fibular longo.",
      ),
      a(
        "articular",
        "Cabeça",
        "Articula-se com a falange proximal do hálux e com os sesamoides.",
        "cabeca-do-i-metatarsal",
      ),
    ],
    clinica: "Hálux valgo (joanete): desvio medial do I metatarsal e lateral do hálux.",
  },
  2: {
    nome: "II metatarsal",
    descricao:
      "O mais longo; sua base encaixa-se entre os cuneiformes, o que o torna o mais estável e a 'pedra angular' do arco transverso.",
    acidentes: [
      a(
        "articular",
        "Base encaixada",
        "Entre os cuneiformes medial e lateral; ligamento de Lisfranc.",
      ),
    ],
    clinica:
      "Local mais comum da fratura de estresse ('fratura da marcha'). Lesão de Lisfranc rompe o ligamento entre sua base e o cuneiforme medial.",
  },
  3: {
    nome: "III metatarsal",
    descricao: "Articula-se com o cuneiforme lateral.",
    acidentes: [
      a("articular", "Base", "Para o cuneiforme lateral e II e IV metatarsais."),
    ],
    clinica: "Neuroma de Morton costuma ficar entre as cabeças do III e IV metatarsais.",
  },
  4: {
    nome: "IV metatarsal",
    descricao: "Articula-se com o cuboide e o cuneiforme lateral.",
    acidentes: [a("articular", "Base", "Para o cuboide.")],
    clinica: "Fraturas de estresse menos frequentes que as do II.",
  },
  5: {
    nome: "V metatarsal",
    descricao: "Tem uma tuberosidade saliente na base, palpável na margem lateral do pé.",
    acidentes: [
      a(
        "tuberosidade",
        "Tuberosidade do V metatarsal",
        "Inserção do fibular curto.",
        "tuberosidade-do-v-metatarsal",
      ),
    ],
    clinica:
      "Fratura por avulsão da tuberosidade em entorses em inversão; fratura de Jones (junção metáfise-diáfise) tem alto risco de pseudoartrose.",
  },
};

function metatarsal(n) {
  const m = METATARSAL[n];
  return {
    id: `metatarsal-${n}`,
    nome: m.nome,
    latim: `Os metatarsi ${["", "I", "II", "III", "IV", "V"][n]}`,
    regiao: "Membro inferior",
    grupo: "metatarsais",
    resumo: `Osso longo do antepé${n === 1 ? ", do hálux" : ""}.`,
    descricao: `Tem base (proximal), corpo e cabeça (distal). ${m.descricao}`,
    acidentes: [
      ...m.acidentes,
      a(
        "articular",
        "Cabeça",
        "Articula-se com a falange proximal (metatarsofalângica).",
      ),
      a("linha", "Corpo", "Origem dos interósseos."),
    ],
    relacoes:
      "Interósseos entre os corpos; tendões extensores no dorso e flexores na planta.",
    vasos: "Artérias metatarsais dorsais e plantares.",
    nervos: "Nervos plantares e digitais.",
    clinica: m.clinica,
  };
}

function falangesPe(id, nome, latim, resumo, descricao, acidentes, clinica) {
  return {
    id,
    nome,
    latim,
    regiao: "Membro inferior",
    tipo: "grupo",
    grupo: "falanges-do-pe",
    resumo,
    descricao,
    acidentes,
    relacoes: "Tendões flexores longos e curtos na planta; extensores no dorso.",
    vasos: "Artérias digitais plantares e dorsais.",
    nervos:
      "Nervos digitais (plantares medial e lateral, fibulares superficial e profundo).",
    clinica,
  };
}

export default [
  {
    id: "osso-do-quadril",
    nome: "Osso do quadril",
    latim: "Os coxae",
    regiao: "Pelve",
    grupo: "cingulo-do-membro-inferior",
    resumo: "Osso grande e irregular formado pela fusão do ílio, ísquio e púbis.",
    descricao:
      "Os três ossos fundem-se no acetábulo por volta dos 16 anos (cartilagem trirradiada). Os dois ossos do quadril e o sacro formam a pelve óssea.",
    acidentes: [
      a(
        "articular",
        "Acetábulo",
        "Cavidade que recebe a cabeça do fêmur; face semilunar articular e fossa do acetábulo central.",
        "acetabulo",
      ),
      a(
        "incisura",
        "Incisura do acetábulo",
        "Inferior; fechada pelo ligamento transverso do acetábulo; passagem da artéria do ligamento da cabeça do fêmur.",
      ),
      a(
        "linha",
        "Crista ilíaca",
        "Margem superior; fixação dos músculos abdominais e do latíssimo do dorso; tubérculo ilíaco.",
        "crista-iliaca",
      ),
      a(
        "processo",
        "Espinha ilíaca anterossuperior (EIAS)",
        "Origem do sartório e do tensor da fáscia lata; fixa o ligamento inguinal.",
        "eias",
      ),
      a(
        "processo",
        "Espinha ilíaca anteroinferior (EIAI)",
        "Origem do reto femoral e do ligamento iliofemoral.",
        "eiai",
      ),
      a(
        "processo",
        "Espinha ilíaca posterossuperior (EIPS)",
        "Sob as 'covinhas' lombares, ao nível de S2.",
        "eips",
      ),
      a(
        "processo",
        "Espinha ilíaca posteroinferior",
        "Margem superior da incisura isquiática maior.",
      ),
      a("fossa", "Fossa ilíaca", "Face interna; origem do músculo ilíaco."),
      a(
        "linha",
        "Linhas glúteas anterior, posterior e inferior",
        "Delimitam as origens dos glúteos na face externa.",
      ),
      a("articular", "Face auricular", "Articula-se com o sacro (sacroilíaca)."),
      a(
        "linha",
        "Linha arqueada",
        "Parte da linha terminal; limite entre pelve maior e menor.",
      ),
      a(
        "incisura",
        "Incisura isquiática maior",
        "Convertida em forame pelos ligamentos sacroespinal e sacrotuberal: piriforme, nervo isquiático, vasos e nervos glúteos e pudendos.",
      ),
      a(
        "processo",
        "Espinha isquiática",
        "Fixação do ligamento sacroespinal; referência para o bloqueio pudendo.",
        "espinha-isquiatica",
      ),
      a(
        "incisura",
        "Incisura isquiática menor",
        "Forame isquiático menor: tendão do obturador interno e feixe pudendo.",
      ),
      a(
        "tuberosidade",
        "Túber isquiático",
        "Apoio ao sentar; origem dos isquiotibiais e fixação do ligamento sacrotuberal.",
        "tuber-isquiatico",
      ),
      a(
        "forame",
        "Forame obturado",
        "Fechado pela membrana obturadora, exceto o canal obturatório (nervo e vasos obturatórios).",
        "forame-obturado",
      ),
      a("sulco", "Sulco obturatório", "Forma o teto do canal obturatório."),
      a(
        "tuberosidade",
        "Tubérculo púbico",
        "Fixação medial do ligamento inguinal.",
        "tuberculo-pubico",
      ),
      a(
        "linha",
        "Crista púbica e linha pectínea (pécten do púbis)",
        "Origem do reto do abdome e do pectíneo; fixa o ligamento pectíneo.",
      ),
      a(
        "articular",
        "Face sinfisial",
        "Articula-se com o lado oposto na sínfise púbica.",
        "sinfise-pubica",
      ),
      a(
        "linha",
        "Ramos superior e inferior do púbis e ramo do ísquio",
        "O ramo isquiopúbico fixa os corpos cavernosos e músculos do períneo.",
      ),
      a("tuberosidade", "Eminência iliopúbica", "Junção do ílio com o púbis."),
    ],
    relacoes:
      "Forame isquiático maior: piriforme, nervo isquiático e vasos glúteos. Canal obturatório: nervo e vasos obturatórios.",
    vasos: "Artérias iliolombar, obturatória, glúteas e circunflexas femorais.",
    nervos: "Ramos dos nervos que cruzam a pelve.",
    clinica:
      "Fraturas do anel pélvico causam hemorragia retroperitoneal grave. Avulsões da EIAS e EIAI em adolescentes atletas. Crista ilíaca: fonte de enxerto e biópsia de medula. Dimorfismo sexual (abertura superior, ângulo subpúbico).",
  },
  {
    id: "femur",
    nome: "Fêmur",
    latim: "Femur",
    regiao: "Membro inferior",
    grupo: "ossos-do-membro-inferior",
    resumo: "O osso mais longo e mais forte do corpo.",
    descricao:
      "A cabeça articula-se com o acetábulo; o colo forma com o corpo o ângulo de inclinação (~125°) e tem anteversão de ~10–15°. Distalmente, os côndilos articulam-se com a tíbia e a face patelar com a patela.",
    acidentes: [
      a(
        "articular",
        "Cabeça do fêmur",
        "Articula-se com o acetábulo.",
        "cabeca-do-femur",
      ),
      a("fossa", "Fóvea da cabeça do fêmur", "Fixação do ligamento da cabeça do fêmur."),
      a(
        "linha",
        "Colo do fêmur",
        "Liga a cabeça ao corpo; local frequente de fratura em idosos.",
      ),
      a(
        "tuberosidade",
        "Trocanter maior",
        "Inserção dos glúteos médio e mínimo, piriforme e rotadores laterais; palpável.",
        "trocanter-maior",
      ),
      a("tuberosidade", "Trocanter menor", "Inserção do iliopsoas.", "trocanter-menor"),
      a(
        "fossa",
        "Fossa trocantérica",
        "Medial ao trocanter maior; inserção do obturador externo.",
      ),
      a(
        "linha",
        "Linha intertrocantérica",
        "Anterior; fixação do ligamento iliofemoral e da cápsula.",
      ),
      a(
        "linha",
        "Crista intertrocantérica",
        "Posterior; tubérculo quadrado (quadrado femoral).",
      ),
      a("tuberosidade", "Tuberosidade glútea", "Inserção profunda do glúteo máximo."),
      a(
        "linha",
        "Linha áspera (lábios medial e lateral)",
        "Origem dos vastos e inserção dos adutores; septos intermusculares.",
        "linha-aspera",
      ),
      a("linha", "Linha pectínea", "Inserção do pectíneo."),
      a("linha", "Linhas supracondilares medial e lateral", "Delimitam a face poplítea."),
      a(
        "fossa",
        "Face poplítea",
        "Assoalho da fossa poplítea; artéria poplítea apoiada nela.",
      ),
      a(
        "tuberosidade",
        "Tubérculo do adutor",
        "Inserção da parte isquiotibial do adutor magno.",
      ),
      a(
        "articular",
        "Côndilo medial",
        "Articula-se com o côndilo medial da tíbia e o menisco medial; mais longo.",
        "condilo-medial",
      ),
      a(
        "articular",
        "Côndilo lateral",
        "Mais largo à frente; impede a luxação lateral da patela.",
        "condilo-lateral",
      ),
      a(
        "tuberosidade",
        "Epicôndilo medial",
        "Fixação do ligamento colateral tibial.",
        "epicondilo-medial",
      ),
      a(
        "tuberosidade",
        "Epicôndilo lateral",
        "Fixação do ligamento colateral fibular.",
        "epicondilo-lateral",
      ),
      a("fossa", "Fossa intercondilar", "Fixação dos ligamentos cruzados."),
      a("articular", "Face patelar", "Anterior; articula-se com a patela."),
      a("forame", "Forame nutrício", "Na linha áspera."),
    ],
    relacoes: "Artéria femoral anterior e medial ao corpo; nervo isquiático posterior.",
    vasos:
      "Artérias circunflexas femorais medial (principal da cabeça) e lateral; perfurantes da femoral profunda.",
    nervos: "Ramos dos nervos femoral, obturatório e isquiático.",
    clinica:
      "Fratura do colo em idosos: membro encurtado e rodado lateralmente; fraturas intracapsulares podem levar a necrose avascular da cabeça. Fraturas do corpo sangram até 1,5 L.",
  },
  {
    id: "patela",
    nome: "Patela",
    latim: "Patella",
    regiao: "Membro inferior",
    grupo: "ossos-do-membro-inferior",
    resumo: "O maior osso sesamoide do corpo, no tendão do quadríceps.",
    descricao:
      "Triangular, com base superior e ápice inferior. Aumenta o braço de alavanca do quadríceps na extensão do joelho.",
    acidentes: [
      a("linha", "Base", "Superior; inserção do tendão do quadríceps.", "base-da-patela"),
      a(
        "tuberosidade",
        "Ápice",
        "Inferior; origem do ligamento da patela.",
        "apice-da-patela",
      ),
      a(
        "articular",
        "Faces articulares medial e lateral",
        "Separadas por crista vertical; a lateral é maior.",
      ),
      a(
        "linha",
        "Margens medial e lateral",
        "Fixação dos retináculos da patela e do vasto medial oblíquo.",
      ),
    ],
    relacoes:
      "Ligamento da patela até a tuberosidade da tíbia; bolsas pré-patelar e infrapatelar.",
    vasos: "Rede patelar (artérias geniculares).",
    nervos: "Ramos do nervo femoral e geniculares.",
    clinica:
      "Luxação lateral (ângulo Q aumentado). Patela bipartida pode simular fratura. Bursite pré-patelar.",
  },
  {
    id: "tibia",
    nome: "Tíbia",
    latim: "Tibia",
    regiao: "Membro inferior",
    grupo: "ossos-do-membro-inferior",
    resumo: "Osso medial e maior da perna, que suporta o peso do corpo.",
    descricao:
      "A extremidade proximal tem os côndilos (platô tibial) e a eminência intercondilar. O corpo é triangular, com face medial subcutânea. Distalmente forma o maléolo medial e articula-se com o tálus.",
    acidentes: [
      a(
        "articular",
        "Côndilo medial",
        "Face articular oval; fixação do semimembranáceo.",
        "condilo-medial-tibia",
      ),
      a(
        "articular",
        "Côndilo lateral",
        "Face articular circular; face articular fibular posterolateral.",
        "condilo-lateral-tibia",
      ),
      a(
        "tuberosidade",
        "Eminência intercondilar (tubérculos medial e lateral)",
        "Entre as faces articulares.",
        "eminencia-intercondilar",
      ),
      a(
        "fossa",
        "Áreas intercondilares anterior e posterior",
        "Fixação dos ligamentos cruzados e dos cornos dos meniscos.",
      ),
      a(
        "tuberosidade",
        "Tuberosidade da tíbia",
        "Inserção do ligamento da patela.",
        "tuberosidade-da-tibia",
      ),
      a(
        "tuberosidade",
        "Tubérculo de Gerdy",
        "Anterolateral; inserção do trato iliotibial.",
      ),
      a("linha", "Margem anterior ('canela')", "Subcutânea e palpável."),
      a("linha", "Margem interóssea", "Fixa a membrana interóssea."),
      a("linha", "Linha do músculo sóleo", "Face posterior; origem do sóleo."),
      a(
        "processo",
        "Maléolo medial",
        "Forma a parte medial da pinça do tornozelo; fixa o ligamento deltóideo.",
        "maleolo-medial",
      ),
      a(
        "sulco",
        "Sulco maleolar",
        "Atrás do maléolo medial; tendões do tibial posterior e do flexor longo dos dedos.",
      ),
      a("incisura", "Incisura fibular", "Recebe a fíbula (sindesmose tibiofibular)."),
      a("articular", "Face articular inferior", "Articula-se com a tróclea do tálus."),
      a("forame", "Forame nutrício", "Face posterior, um dos maiores do corpo."),
    ],
    relacoes:
      "Vasos tibiais anteriores na membrana interóssea; nervo tibial e vasos tibiais posteriores atrás.",
    vasos: "Artéria nutrícia da tibial posterior.",
    nervos: "Ramos do nervo tibial.",
    clinica:
      "Fraturas expostas são frequentes (face subcutânea). Fraturas do platô tibial. Osgood-Schlatter: apofisite da tuberosidade em adolescentes. Acesso intraósseo na face medial proximal em emergências.",
  },
  {
    id: "fibula",
    nome: "Fíbula",
    latim: "Fibula",
    regiao: "Membro inferior",
    grupo: "ossos-do-membro-inferior",
    resumo: "Osso fino e lateral da perna, sem função de carga importante.",
    descricao:
      "Serve de inserção muscular. A cabeça articula-se com o côndilo lateral da tíbia; distalmente forma o maléolo lateral, que estabiliza o tornozelo.",
    acidentes: [
      a(
        "articular",
        "Cabeça da fíbula",
        "Articula-se com a tíbia; inserção do bíceps femoral e do ligamento colateral fibular.",
        "cabeca-da-fibula",
      ),
      a("processo", "Ápice da cabeça", "Projeção superior."),
      a("linha", "Colo da fíbula", "O nervo fibular comum contorna-o, superficial."),
      a("linha", "Margem interóssea", "Fixa a membrana interóssea."),
      a(
        "processo",
        "Maléolo lateral",
        "Mais distal e posterior que o medial; fixa os ligamentos laterais do tornozelo.",
        "maleolo-lateral",
      ),
      a("fossa", "Fossa maleolar lateral", "Fixação do ligamento talofibular posterior."),
      a("sulco", "Sulco maleolar", "Tendões dos fibulares."),
    ],
    relacoes: "O nervo fibular comum contorna o colo da fíbula, onde é superficial.",
    vasos: "Artéria fibular.",
    nervos: "Ramos do nervo fibular.",
    clinica:
      "Lesão do nervo fibular comum no colo causa pé caído. A fíbula é enxerto ósseo vascularizado. Fraturas maleolares (classificação de Weber).",
  },

  tarsal(
    "talus",
    "Tálus",
    "Talus",
    "Osso do tarso que transmite o peso da perna ao pé; não tem inserções musculares.",
    "Formado por corpo (com a tróclea), colo e cabeça. Articula-se com tíbia e fíbula (talocrural), calcâneo (subtalar) e navicular.",
    [
      a(
        "articular",
        "Tróclea do tálus",
        "Articula-se com a tíbia e os maléolos; mais larga à frente.",
        "troclea-do-talus",
      ),
      a(
        "articular",
        "Cabeça do tálus",
        "Articula-se com o navicular e com o ligamento calcaneonavicular plantar.",
        "cabeca-do-talus",
      ),
      a("linha", "Colo do tálus", "Entre corpo e cabeça; local de fratura grave."),
      a("processo", "Processo lateral", "Fixa o ligamento talocalcâneo lateral."),
      a(
        "processo",
        "Processo posterior (tubérculos medial e lateral)",
        "Entre eles, o sulco do flexor longo do hálux; pode existir o osso trígono.",
      ),
      a("sulco", "Sulco do tálus", "Com o sulco do calcâneo forma o seio do tarso."),
      a(
        "articular",
        "Faces articulares calcâneas anterior, média e posterior",
        "Articulação subtalar.",
      ),
    ],
    "Fratura do colo do tálus pode levar a necrose avascular do corpo. Osso trígono pode causar impacto posterior em bailarinas.",
  ),
  tarsal(
    "calcaneo",
    "Calcâneo",
    "Calcaneus",
    "O maior osso do pé, que forma o calcanhar.",
    "Recebe o tendão do calcâneo e sustenta o tálus. Articula-se com o tálus e o cuboide.",
    [
      a(
        "tuberosidade",
        "Túber do calcâneo",
        "Inserção do tendão do calcâneo; processos medial e lateral apoiam no solo e originam músculos plantares.",
        "tuber-do-calcaneo",
      ),
      a(
        "processo",
        "Sustentáculo do tálus",
        "Projeção medial que sustenta o colo do tálus.",
        "sustentaculo-do-talus",
      ),
      a(
        "sulco",
        "Sulco do tendão do flexor longo do hálux",
        "Sob o sustentáculo do tálus.",
      ),
      a(
        "tuberosidade",
        "Tróclea fibular",
        "Face lateral; separa os tendões dos fibulares longo e curto.",
      ),
      a("sulco", "Sulco do calcâneo", "Forma o seio do tarso com o tálus."),
      a(
        "articular",
        "Faces articulares talares e cuboide",
        "Subtalar e calcaneocubóidea.",
      ),
    ],
    "Fratura em quedas de altura (associada a fraturas vertebrais). Esporão do calcâneo e fasciite plantar na tuberosidade medial. Doença de Sever em crianças.",
  ),
  tarsal(
    "navicular",
    "Navicular",
    "Os naviculare",
    "Osso em forma de barco no lado medial do tarso.",
    "Articula-se com a cabeça do tálus e com os três cuneiformes; chave do arco longitudinal medial.",
    [
      a(
        "tuberosidade",
        "Tuberosidade do navicular",
        "Palpável no lado medial do pé; inserção principal do tibial posterior.",
        "tuberosidade-do-navicular",
      ),
      a("articular", "Face posterior côncava", "Para a cabeça do tálus."),
      a("articular", "Face anterior com três facetas", "Para os cuneiformes."),
    ],
    "Navicular acessório pode causar dor medial. Fraturas de estresse em atletas de salto.",
  ),
  tarsal(
    "cuboide",
    "Cuboide",
    "Os cuboideum",
    "Osso lateral do tarso, entre o calcâneo e os IV e V metatarsais.",
    "Pedra angular do arco longitudinal lateral.",
    [
      a(
        "sulco",
        "Sulco do tendão do fibular longo",
        "Face plantar; o tendão cruza a planta do pé.",
      ),
      a(
        "tuberosidade",
        "Tuberosidade do cuboide",
        "Atrás do sulco; fixação do ligamento plantar longo.",
      ),
      a(
        "articular",
        "Faces para calcâneo e IV–V metatarsais",
        "Articulações calcaneocubóidea e tarsometatarsais.",
      ),
    ],
    "Síndrome do cuboide (subluxação) causa dor lateral do pé após entorses.",
  ),
  tarsal(
    "cuneiforme-medial",
    "Cuneiforme medial",
    "Os cuneiforme mediale",
    "O maior dos cuneiformes, na base do I metatarsal.",
    "Articula-se com navicular, cuneiforme intermédio e I e II metatarsais.",
    [
      a("tuberosidade", "Face medial", "Inserção do tibial anterior e do fibular longo."),
      a("articular", "Face distal", "Para o I metatarsal."),
    ],
    "Ligamento de Lisfranc une-o à base do II metatarsal.",
  ),
  tarsal(
    "cuneiforme-intermedio",
    "Cuneiforme intermédio",
    "Os cuneiforme intermedium",
    "O menor dos cuneiformes.",
    "Articula-se com navicular, cuneiformes medial e lateral e II metatarsal; recuado, cria o encaixe da base do II metatarsal.",
    [a("articular", "Face distal", "Para o II metatarsal.")],
    "O recuo que forma o encaixe do II metatarsal estabiliza a articulação tarsometatarsal.",
  ),
  tarsal(
    "cuneiforme-lateral",
    "Cuneiforme lateral",
    "Os cuneiforme laterale",
    "Cuneiforme entre o intermédio e o cuboide.",
    "Articula-se com navicular, cuneiforme intermédio, cuboide e II, III e IV metatarsais.",
    [a("articular", "Face distal", "Para o III metatarsal.")],
    "Participa do arco transverso do pé.",
  ),

  ...[1, 2, 3, 4, 5].map(metatarsal),

  {
    id: "sesamoides-do-pe",
    nome: "Ossos sesamoides do hálux",
    latim: "Ossa sesamoidea pedis",
    regiao: "Membro inferior",
    grupo: "metatarsais",
    resumo:
      "Dois pequenos ossos nos tendões do flexor curto do hálux, sob a cabeça do I metatarsal.",
    descricao:
      "O medial (tibial) e o lateral (fibular) protegem o tendão do flexor longo do hálux e aumentam a força de flexão.",
    acidentes: [
      a(
        "articular",
        "Faces articulares",
        "Para a face plantar da cabeça do I metatarsal.",
      ),
    ],
    relacoes: "Tendão do flexor longo do hálux passa entre eles.",
    vasos: "Ramos da artéria plantar medial.",
    nervos: "Nervos digitais plantares do hálux.",
    clinica:
      "Sesamoidite e fraturas de estresse em bailarinos e corredores; sesamoide bipartido é variação comum.",
  },

  falangesPe(
    "falanges-proximais-do-pe",
    "Falanges proximais do pé",
    "Phalanges proximales pedis",
    "Primeira fileira de falanges, uma em cada dedo do pé.",
    "Mais curtas e finas que as da mão, exceto a do hálux, que é robusta.",
    [
      a("articular", "Base", "Articula-se com a cabeça do metatarsal."),
      a(
        "articular",
        "Cabeça (tróclea)",
        "Articula-se com a falange média (ou distal, no hálux).",
      ),
    ],
    "Dedos em garra e em martelo alteram a posição dessas falanges.",
  ),
  falangesPe(
    "falanges-medias-do-pe",
    "Falanges médias do pé",
    "Phalanges mediae pedis",
    "Segunda fileira, do 2º ao 5º dedo (o hálux não tem).",
    "Muito curtas; no 5º dedo podem estar fundidas à falange distal.",
    [
      a("tuberosidade", "Laterais da base", "Inserção do flexor curto dos dedos."),
      a("articular", "Base e cabeça", "Articulações interfalângicas proximal e distal."),
    ],
    "Fusão das falanges média e distal do 5º dedo é variação frequente.",
  ),
  falangesPe(
    "falanges-distais-do-pe",
    "Falanges distais do pé",
    "Phalanges distales pedis",
    "Última fileira de falanges, sob as unhas.",
    "Pequenas, com tuberosidade distal; a do hálux é larga e achatada.",
    [
      a(
        "tuberosidade",
        "Base plantar",
        "Inserção do flexor longo dos dedos (e do flexor longo do hálux).",
      ),
      a("tuberosidade", "Tuberosidade da falange distal", "Sustenta a polpa."),
    ],
    "Fraturas por esmagamento (queda de objetos). Unha encravada no hálux.",
  ),
];
