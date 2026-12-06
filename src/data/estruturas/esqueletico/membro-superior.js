// Membro superior: cíngulo (clavícula e escápula), braço, antebraço e mão.

import { a } from "./util";

/* ---------- carpo ---------- */

function carpal(id, nome, latim, fileira, resumo, descricao, acidentes, clinica) {
  return {
    id,
    nome,
    latim,
    regiao: "Membro superior",
    grupo: "ossos-do-carpo",
    resumo,
    descricao: `Osso da fileira ${fileira} do carpo. ${descricao}`,
    acidentes,
    relacoes:
      "Unido aos vizinhos por ligamentos intercarpais; o carpo forma o assoalho do túnel do carpo.",
    vasos: "Ramos dos arcos carpais palmar e dorsal (artérias radial e ulnar).",
    nervos: "Articulações: nervos interósseos anterior e posterior.",
    clinica,
  };
}

/* ---------- metacarpais ---------- */

const METACARPAL = {
  1: {
    nome: "I metacarpal (do polegar)",
    descricao:
      "O mais curto e robusto; base em sela articulada com o trapézio (articulação carpometacarpal do polegar, que permite a oposição).",
    acidentes: [
      a("articular", "Base em sela", "Articula-se com o trapézio (articulação selar)."),
      a(
        "tuberosidade",
        "Tubérculo lateral da base",
        "Inserção do abdutor longo do polegar.",
      ),
    ],
    clinica:
      "Fratura de Bennett (intra-articular da base, com subluxação) e de Rolando. Rizartrose (artrose trapeziometacarpal).",
  },
  2: {
    nome: "II metacarpal",
    descricao:
      "O mais longo; base em entalhe que se encaixa no trapezoide, o que o torna o mais estável da mão.",
    acidentes: [
      a(
        "tuberosidade",
        "Base",
        "Inserção do extensor radial longo do carpo (dorsal) e do flexor radial do carpo (palmar).",
      ),
    ],
    clinica: "Base de apoio do punho na preensão; raramente fraturado isoladamente.",
  },
  3: {
    nome: "III metacarpal",
    descricao: "Tem o processo estiloide na base dorsal, que se apoia no capitato.",
    acidentes: [
      a(
        "processo",
        "Processo estiloide",
        "Na base, face dorsal; inserção do extensor radial curto do carpo.",
      ),
    ],
    clinica: "Bossa carpometacarpal: saliência dolorosa na base dorsal.",
  },
  4: {
    nome: "IV metacarpal",
    descricao: "Mais fino; articula-se com o hamato e tem alguma mobilidade.",
    acidentes: [
      a("articular", "Base", "Articula-se com o hamato e com o III e V metacarpais."),
    ],
    clinica: "Fraturas do colo por soco, menos comuns que as do V.",
  },
  5: {
    nome: "V metacarpal",
    descricao:
      "Articula-se com o hamato; a articulação carpometacarpal tem mobilidade que ajuda a 'fechar' a mão.",
    acidentes: [
      a("tuberosidade", "Tubérculo da base", "Inserção do extensor ulnar do carpo."),
    ],
    clinica: "Fratura do boxeador: colo do V metacarpal, com angulação palmar da cabeça.",
  },
};

function metacarpal(n) {
  const m = METACARPAL[n];
  return {
    id: `metacarpal-${n}`,
    nome: m.nome,
    latim: `Os metacarpi ${["", "I", "II", "III", "IV", "V"][n]}`,
    regiao: "Membro superior",
    grupo: "metacarpais",
    resumo: `Osso longo da palma${n === 1 ? ", do polegar" : ""}.`,
    descricao: `Tem base (proximal), corpo e cabeça (distal, forma o 'nó' do dedo). ${m.descricao}`,
    acidentes: [
      ...m.acidentes,
      a(
        "articular",
        "Cabeça",
        "Articula-se com a falange proximal (metacarpofalângica).",
      ),
      a(
        "tuberosidade",
        "Tubérculos laterais da cabeça",
        "Fixação dos ligamentos colaterais.",
      ),
      a("linha", "Corpo", "Origem dos músculos interósseos."),
    ],
    relacoes:
      "Interósseos entre os corpos; tendões flexores na palma e extensores no dorso.",
    vasos: "Artérias metacarpais palmares e dorsais.",
    nervos: "Nervos digitais e ramo profundo do ulnar.",
    clinica: m.clinica,
  };
}

/* ---------- falanges ---------- */

function falanges(id, nome, latim, resumo, descricao, acidentes, clinica) {
  return {
    id,
    nome,
    latim,
    regiao: "Membro superior",
    tipo: "grupo",
    grupo: "falanges-da-mao",
    resumo,
    descricao,
    acidentes,
    relacoes:
      "Tendões flexores na bainha fibrosa (polias A1–A5) na face palmar; aparelho extensor no dorso.",
    vasos: "Artérias digitais palmares próprias.",
    nervos: "Nervos digitais palmares próprios (mediano e ulnar) e digitais dorsais.",
    clinica,
  };
}

export default [
  {
    id: "clavicula",
    nome: "Clavícula",
    latim: "Clavicula",
    regiao: "Membro superior",
    grupo: "cingulo-do-membro-superior",
    resumo: "Osso longo em forma de S que une o membro superior ao tronco.",
    descricao:
      "Única ligação óssea entre o membro superior e o esqueleto axial. Os dois terços mediais são convexos anteriormente e o terço lateral côncavo. Primeiro osso a ossificar (ossificação intramembranosa).",
    acidentes: [
      a(
        "articular",
        "Extremidade esternal",
        "Articula-se com o manúbrio e a 1ª cartilagem costal (esternoclavicular).",
        "extremidade-esternal",
      ),
      a(
        "articular",
        "Extremidade acromial",
        "Articula-se com o acrômio (acromioclavicular).",
        "extremidade-acromial",
      ),
      a(
        "tuberosidade",
        "Tubérculo conoide",
        "Face inferior lateral; fixação do ligamento conoide.",
        "tuberculo-conoide",
      ),
      a(
        "linha",
        "Linha trapezóidea",
        "Lateral ao tubérculo conoide; fixação do ligamento trapezoide.",
      ),
      a(
        "tuberosidade",
        "Impressão do ligamento costoclavicular",
        "Face inferior medial.",
      ),
      a("sulco", "Sulco do músculo subclávio", "Face inferior do terço médio."),
      a("forame", "Forame nutrício", "Na face inferior do corpo."),
    ],
    relacoes:
      "Abaixo dela passam os vasos subclávios e o plexo braquial (espaço costoclavicular).",
    vasos: "Artérias supraescapular e toracoacromial.",
    nervos: "Nervos supraclaviculares (pele).",
    clinica:
      "É o osso mais fraturado do corpo, geralmente no terço médio. O fragmento medial sobe (esternocleidomastóideo) e o lateral desce (peso do membro e peitoral maior).",
  },
  {
    id: "escapula",
    nome: "Escápula",
    latim: "Scapula",
    regiao: "Membro superior",
    grupo: "cingulo-do-membro-superior",
    resumo:
      "Osso plano e triangular da parte posterior do tórax, base do cíngulo do membro superior.",
    descricao:
      "Situa-se entre a 2ª e a 7ª costela. Tem duas faces (costal e posterior), três margens (superior, medial e lateral) e três ângulos (superior, inferior e lateral).",
    acidentes: [
      a(
        "articular",
        "Cavidade glenoidal",
        "Articula-se com a cabeça do úmero (glenoumeral); aprofundada pelo lábio glenoidal.",
        "cavidade-glenoidal",
      ),
      a(
        "processo",
        "Acrômio",
        "Extremidade lateral da espinha; ponto mais alto do ombro; articula-se com a clavícula.",
        "acromio",
      ),
      a(
        "processo",
        "Processo coracoide",
        "Projeção anterior; fixação do peitoral menor, coracobraquial, cabeça curta do bíceps e ligamentos coracoclavicular e coracoacromial.",
        "processo-coracoide",
      ),
      a(
        "linha",
        "Espinha da escápula",
        "Divide a face posterior; fixação do trapézio e do deltoide.",
        "espinha-da-escapula",
      ),
      a(
        "tuberosidade",
        "Tubérculo supraglenoidal",
        "Origem da cabeça longa do bíceps braquial.",
      ),
      a(
        "tuberosidade",
        "Tubérculo infraglenoidal",
        "Origem da cabeça longa do tríceps braquial.",
      ),
      a(
        "incisura",
        "Incisura da escápula",
        "Na margem superior; o ligamento transverso a converte em forame para o nervo supraescapular (a artéria passa por cima).",
      ),
      a(
        "incisura",
        "Incisura espinoglenoidal",
        "Entre a espinha e a cavidade glenoidal; vasos e nervo supraescapulares.",
      ),
      a("fossa", "Fossa supraespinal", "Origem do supraespinal."),
      a("fossa", "Fossa infraespinal", "Origem do infraespinal."),
      a("fossa", "Fossa subescapular", "Face costal; origem do subescapular."),
      a(
        "linha",
        "Ângulo inferior",
        "Nível de T7; origem do redondo maior.",
        "angulo-inferior",
      ),
      a(
        "linha",
        "Ângulo superior",
        "Inserção do levantador da escápula.",
        "angulo-superior",
      ),
      a("linha", "Margem medial", "Inserção dos romboides e do serrátil anterior."),
      a("linha", "Margem lateral", "Origem dos redondos maior e menor."),
      a("linha", "Colo da escápula", "Constrição junto à cavidade glenoidal."),
    ],
    relacoes:
      "Origem dos músculos do manguito rotador; serrátil anterior fixa a margem medial ao tórax.",
    vasos:
      "Artérias supraescapular, dorsal da escápula e circunflexa da escápula (anastomose escapular).",
    nervos:
      "Músculos relacionados: nervos supraescapular, subescapulares, axilar, dorsal da escápula e torácico longo.",
    clinica:
      "Escápula alada por lesão do nervo torácico longo. Compressão do supraescapular na incisura da escápula ou na espinoglenoidal. Fraturas da glenoide associam-se a luxações.",
  },
  {
    id: "umero",
    nome: "Úmero",
    latim: "Humerus",
    regiao: "Membro superior",
    grupo: "ossos-do-membro-superior",
    resumo: "O osso do braço, o maior do membro superior.",
    descricao:
      "Osso longo com extremidade proximal (cabeça, colos e tubérculos), corpo (com a tuberosidade para o deltoide e o sulco do nervo radial) e extremidade distal (côndilo com capítulo e tróclea, epicôndilos e fossas).",
    acidentes: [
      a(
        "articular",
        "Cabeça do úmero",
        "Articula-se com a cavidade glenoidal.",
        "cabeca-do-umero",
      ),
      a("linha", "Colo anatômico", "Limite da cabeça; fixação da cápsula articular."),
      a(
        "linha",
        "Colo cirúrgico",
        "Abaixo dos tubérculos; relação com o nervo axilar e vasos circunflexos (local frequente de fratura).",
      ),
      a(
        "tuberosidade",
        "Tubérculo maior",
        "Inserção do supraespinal, infraespinal e redondo menor.",
        "tuberculo-maior",
      ),
      a(
        "tuberosidade",
        "Tubérculo menor",
        "Inserção do subescapular.",
        "tuberculo-menor",
      ),
      a(
        "sulco",
        "Sulco intertubercular",
        "Tendão da cabeça longa do bíceps; lábios lateral (peitoral maior) e medial (redondo maior), assoalho (latíssimo do dorso).",
      ),
      a(
        "tuberosidade",
        "Tuberosidade para o músculo deltoide",
        "Face lateral do corpo.",
        "tuberosidade-deltoidea",
      ),
      a(
        "sulco",
        "Sulco do nervo radial",
        "Face posterior; nervo radial e artéria braquial profunda.",
      ),
      a(
        "linha",
        "Cristas supraepicondilares medial e lateral",
        "Origem do braquiorradial e do extensor radial longo do carpo (lateral).",
      ),
      a(
        "tuberosidade",
        "Epicôndilo medial",
        "Origem dos flexores do antebraço; o nervo ulnar passa atrás dele.",
        "epicondilo-medial",
      ),
      a(
        "tuberosidade",
        "Epicôndilo lateral",
        "Origem dos extensores do antebraço.",
        "epicondilo-lateral",
      ),
      a("articular", "Capítulo", "Articula-se com a cabeça do rádio.", "capitulo"),
      a(
        "articular",
        "Tróclea",
        "Articula-se com a incisura troclear da ulna.",
        "troclea",
      ),
      a("fossa", "Fossa do olécrano", "Posterior; recebe o olécrano na extensão."),
      a("fossa", "Fossa coronóidea", "Anterior; recebe o processo coronoide na flexão."),
      a("fossa", "Fossa radial", "Anterior; recebe a cabeça do rádio na flexão."),
      a("sulco", "Sulco do nervo ulnar", "Atrás do epicôndilo medial."),
      a("forame", "Forame nutrício", "Face anteromedial do corpo."),
    ],
    relacoes:
      "Três nervos em risco: axilar (colo cirúrgico), radial (corpo) e ulnar (epicôndilo medial).",
    vasos: "Artéria braquial e braquial profunda; artérias circunflexas do úmero.",
    nervos: "Periósteo pelos nervos que cruzam o osso.",
    clinica:
      "Fratura do colo cirúrgico (idosos) lesa o nervo axilar; fratura do corpo lesa o radial (mão caída); fratura supracondilar (crianças) ameaça a artéria braquial (contratura de Volkmann).",
  },
  {
    id: "radio",
    nome: "Rádio",
    latim: "Radius",
    regiao: "Membro superior",
    grupo: "ossos-do-membro-superior",
    resumo: "Osso lateral do antebraço, do lado do polegar.",
    descricao:
      "Proximalmente estreito (cabeça discoide que gira no capítulo e na incisura radial da ulna), distalmente largo, articulando-se com o carpo. Gira em torno da ulna na pronação e supinação.",
    acidentes: [
      a(
        "articular",
        "Cabeça do rádio",
        "Fóvea articular para o capítulo e circunferência articular para a ulna.",
        "cabeca-do-radio",
      ),
      a("linha", "Colo do rádio", "Envolto pelo ligamento anular."),
      a(
        "tuberosidade",
        "Tuberosidade do rádio",
        "Inserção do bíceps braquial.",
        "tuberosidade-do-radio",
      ),
      a("linha", "Margem interóssea", "Fixa a membrana interóssea."),
      a(
        "tuberosidade",
        "Tuberosidade pronadora",
        "Meio da face lateral; inserção do pronador redondo.",
      ),
      a(
        "processo",
        "Processo estiloide do rádio",
        "Distal e lateral; fixação do braquiorradial e do ligamento colateral radial.",
        "processo-estiloide-do-radio",
      ),
      a(
        "tuberosidade",
        "Tubérculo dorsal (de Lister)",
        "Polia para o tendão do extensor longo do polegar.",
        "tuberculo-dorsal",
      ),
      a(
        "incisura",
        "Incisura ulnar",
        "Articula-se com a cabeça da ulna (radioulnar distal).",
      ),
      a(
        "articular",
        "Face articular carpal",
        "Articula-se com o escafoide e o semilunar.",
      ),
      a("sulco", "Sulcos dos tendões extensores", "Face dorsal da extremidade distal."),
    ],
    relacoes:
      "Unido à ulna pela membrana interóssea; artéria radial pulsa à frente da extremidade distal.",
    vasos: "Artérias radial e interósseas.",
    nervos: "Ramos dos nervos interósseos anterior e posterior.",
    clinica:
      "Fratura de Colles (desvio dorsal, 'dorso de garfo') e de Smith (desvio palmar). Pronação dolorosa em crianças: subluxação da cabeça do rádio sob o ligamento anular.",
  },
  {
    id: "ulna",
    nome: "Ulna",
    latim: "Ulna",
    regiao: "Membro superior",
    grupo: "ossos-do-membro-superior",
    resumo: "Osso medial do antebraço, principal osso da articulação do cotovelo.",
    descricao:
      "Proximalmente robusta (olécrano e processo coronoide formam a incisura troclear), distalmente estreita (cabeça e processo estiloide); não se articula diretamente com o carpo (disco articular).",
    acidentes: [
      a("processo", "Olécrano", "Ponta do cotovelo; inserção do tríceps.", "olecrano"),
      a(
        "processo",
        "Processo coronoide",
        "Projeção anterior; limita a incisura troclear.",
        "processo-coronoide-da-ulna",
      ),
      a("articular", "Incisura troclear", "Articula-se com a tróclea do úmero."),
      a(
        "articular",
        "Incisura radial",
        "Articula-se com a cabeça do rádio (radioulnar proximal).",
      ),
      a("tuberosidade", "Tuberosidade da ulna", "Inserção do braquial."),
      a("linha", "Crista do músculo supinador", "Origem do supinador."),
      a("linha", "Margem interóssea", "Fixa a membrana interóssea."),
      a(
        "articular",
        "Cabeça da ulna",
        "Articula-se com a incisura ulnar do rádio.",
        "cabeca-da-ulna",
      ),
      a(
        "processo",
        "Processo estiloide da ulna",
        "Fixação do ligamento colateral ulnar do carpo.",
        "processo-estiloide-da-ulna",
      ),
      a(
        "sulco",
        "Sulco do tendão do extensor ulnar do carpo",
        "Entre a cabeça e o processo estiloide.",
      ),
    ],
    relacoes:
      "Nervo ulnar passa atrás do epicôndilo medial e entra no antebraço entre as cabeças do flexor ulnar do carpo.",
    vasos: "Artérias ulnar e interósseas.",
    nervos: "Ramos dos nervos interósseos.",
    clinica:
      "Fratura de Monteggia (ulna proximal com luxação da cabeça do rádio). Fratura do olécrano em quedas sobre o cotovelo. Fratura do cassetete (corpo, ao se defender).",
  },

  carpal(
    "escafoide",
    "Escafoide",
    "Os scaphoideum",
    "proximal",
    "O maior osso da fileira proximal, em forma de barco; o mais fraturado do carpo.",
    "Articula-se com o rádio, semilunar, capitato, trapézio e trapezoide. Ocupa o assoalho da tabaqueira anatômica.",
    [
      a(
        "tuberosidade",
        "Tubérculo do escafoide",
        "Palpável na base da eminência tenar; fixa o retináculo dos flexores.",
        "tuberculo-do-escafoide",
      ),
      a("linha", "Cintura (colo)", "Parte média estreita; local típico de fratura."),
      a(
        "articular",
        "Faces articulares",
        "Para rádio, semilunar, capitato, trapézio e trapezoide.",
      ),
    ],
    "A irrigação entra pela parte distal: fraturas da cintura podem levar a necrose avascular do polo proximal e pseudoartrose. Dor na tabaqueira anatômica após queda exige investigação.",
  ),
  carpal(
    "semilunar",
    "Semilunar",
    "Os lunatum",
    "proximal",
    "Osso em meia-lua no centro da fileira proximal.",
    "Articula-se com o rádio, escafoide, piramidal, capitato e, às vezes, hamato.",
    [
      a(
        "articular",
        "Faces articulares",
        "Convexa proximal (rádio) e côncava distal (capitato).",
      ),
    ],
    "É o osso do carpo mais luxado (luxação palmar pode comprimir o nervo mediano). Doença de Kienböck: necrose avascular do semilunar.",
  ),
  carpal(
    "piramidal-osso",
    "Piramidal",
    "Os triquetrum",
    "proximal",
    "Osso piramidal da fileira proximal, medial ao semilunar.",
    "Articula-se com o semilunar, hamato, pisiforme e com o disco articular radioulnar.",
    [a("articular", "Face para o pisiforme", "Face palmar oval.")],
    "Fraturas por avulsão dorsal são a segunda fratura mais comum do carpo.",
  ),
  carpal(
    "pisiforme",
    "Pisiforme",
    "Os pisiforme",
    "proximal",
    "Pequeno osso em forma de ervilha; sesamoide no tendão do flexor ulnar do carpo.",
    "Articula-se só com o piramidal e é palpável na base da eminência hipotenar.",
    [
      a(
        "tuberosidade",
        "Corpo do pisiforme",
        "Inserção do flexor ulnar do carpo e origem do abdutor do dedo mínimo; fixa o retináculo dos flexores.",
      ),
      a("articular", "Face articular", "Para o piramidal."),
    ],
    "Limite medial do canal de Guyon (nervo e artéria ulnares).",
  ),
  carpal(
    "trapezio-osso",
    "Trapézio",
    "Os trapezium",
    "distal",
    "Osso lateral da fileira distal, na base do polegar.",
    "Articula-se com escafoide, trapezoide e I e II metacarpais; a face selar para o I metacarpal permite a oposição do polegar.",
    [
      a(
        "tuberosidade",
        "Tubérculo do trapézio",
        "Fixa o retináculo dos flexores; origem de músculos tenares.",
        "tuberculo-do-trapezio",
      ),
      a("sulco", "Sulco do flexor radial do carpo", "Medial ao tubérculo."),
      a("articular", "Face selar", "Para o I metacarpal."),
    ],
    "Rizartrose (artrose trapeziometacarpal), muito comum em mulheres após os 50 anos.",
  ),
  carpal(
    "trapezoide",
    "Trapezoide",
    "Os trapezoideum",
    "distal",
    "O menor osso da fileira distal, em forma de cunha.",
    "Articula-se com escafoide, trapézio, capitato e base do II metacarpal, encaixado em seu entalhe.",
    [
      a(
        "articular",
        "Face para o II metacarpal",
        "Encaixe que estabiliza o II metacarpal.",
      ),
    ],
    "Raramente fraturado isoladamente.",
  ),
  carpal(
    "capitato",
    "Capitato",
    "Os capitatum",
    "distal",
    "O maior osso do carpo, no centro do punho.",
    "Sua cabeça articula-se com o escafoide e o semilunar; é o primeiro osso do carpo a ossificar.",
    [
      a(
        "articular",
        "Cabeça",
        "Proximal, encaixada no côncavo do escafoide e do semilunar.",
      ),
      a("articular", "Face distal", "Para o III metacarpal (e parte do II e IV)."),
    ],
    "Eixo central do movimento do punho; fraturas associadas a lesões perisemilunares.",
  ),
  carpal(
    "hamato",
    "Hamato",
    "Os hamatum",
    "distal",
    "Osso medial da fileira distal, com um gancho (hâmulo) palmar.",
    "Articula-se com semilunar, piramidal, capitato e IV e V metacarpais.",
    [
      a(
        "processo",
        "Hâmulo do hamato",
        "Fixa o retináculo dos flexores; limite lateral do canal de Guyon.",
        "hamulo-do-hamato",
      ),
      a("articular", "Faces para IV e V metacarpais", "Superfície distal."),
    ],
    "Fratura do hâmulo em golfistas e tenistas pode lesar o nervo ulnar e romper tendões flexores.",
  ),

  ...[1, 2, 3, 4, 5].map(metacarpal),

  falanges(
    "falanges-proximais-da-mao",
    "Falanges proximais da mão",
    "Phalanges proximales manus",
    "Primeira fileira de falanges, uma em cada dedo (5 por mão).",
    "As mais longas; base côncava para a cabeça do metacarpal e cabeça em tróclea para a falange média (ou distal, no polegar).",
    [
      a("articular", "Base", "Côncava; articula-se com a cabeça do metacarpal."),
      a(
        "articular",
        "Cabeça (tróclea)",
        "Articula-se com a falange média (interfalângica proximal).",
      ),
      a("linha", "Face palmar", "Côncava; fixação das bainhas fibrosas dos flexores."),
    ],
    "Fraturas com desvio rotacional fazem os dedos se cruzarem ao fechar a mão.",
  ),
  falanges(
    "falanges-medias-da-mao",
    "Falanges médias da mão",
    "Phalanges mediae manus",
    "Segunda fileira de falanges, do 2º ao 5º dedo (o polegar não tem).",
    "Base com duas fóveas para a tróclea da falange proximal; inserção do flexor superficial dos dedos nas laterais.",
    [
      a("articular", "Base com duas fóveas", "Para a cabeça da falange proximal."),
      a("tuberosidade", "Cristas laterais", "Inserção do flexor superficial dos dedos."),
      a("tuberosidade", "Base dorsal", "Inserção da banda central do extensor."),
    ],
    "Ruptura da banda central do extensor causa a deformidade em botoeira.",
  ),
  falanges(
    "falanges-distais-da-mao",
    "Falanges distais da mão",
    "Phalanges distales manus",
    "Última fileira de falanges, que sustenta a polpa e a unha.",
    "Curtas, com tuberosidade da falange distal em forma de ferradura sob a polpa.",
    [
      a("tuberosidade", "Tuberosidade da falange distal", "Sustenta a polpa digital."),
      a(
        "tuberosidade",
        "Base palmar",
        "Inserção do flexor profundo dos dedos (e do flexor longo do polegar).",
      ),
      a("tuberosidade", "Base dorsal", "Inserção do tendão extensor terminal."),
    ],
    "Dedo em martelo (avulsão do extensor). Fraturas em tufo por esmagamento. Unha em 'dedo de jersey': avulsão do flexor profundo.",
  ),
];
