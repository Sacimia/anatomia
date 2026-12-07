// Orelha: externa, média e interna. A orelha média e a interna não existem no
// modelo 3D; as fichas destacam o osso temporal (referência) e o site mostra o
// esquema em corte (components/EsquemaOrelha.jsx).

const BASE = { regiao: "Cabeça", referencia: "osso-temporal" };

export const fichasDaOrelha = [
  {
    ...BASE,
    id: "orelha",
    nome: "Orelha",
    latim: "Auris",
    sistema: "nervoso",
    tipo: "grupo",
    resumo: "Órgão da audição e do equilíbrio, dividido em orelha externa, média e interna.",
    descricao:
      "A orelha externa capta o som e o conduz até a membrana timpânica. A orelha média, cheia de ar, transmite a vibração pelos ossículos até a janela do vestíbulo, ampliando a pressão. A orelha interna, dentro da parte petrosa do temporal, transforma a vibração em impulso nervoso (cóclea) e percebe a posição e o movimento da cabeça (vestíbulo e canais semicirculares).",
    relacoes:
      "A orelha média e a interna ficam na parte petrosa do osso temporal, entre a fossa média do crânio (acima) e a veia jugular interna e a artéria carótida interna (abaixo e à frente).",
    vasos: "Ramos das artérias carótida externa (auricular posterior, timpânica anterior) e a artéria labiríntica (da basilar) para a orelha interna.",
    nervos: "Nervo vestibulococlear (VIII) para a audição e o equilíbrio; sensibilidade por V3, VII, IX e X.",
    clinica:
      "Perda auditiva de condução (orelha externa ou média, ex.: cerume, otite, otosclerose) versus neurossensorial (cóclea ou nervo). Os testes de Rinne e Weber ajudam a diferenciar.",
  },
  {
    ...BASE,
    id: "meato-acustico-externo",
    nome: "Meato acústico externo",
    latim: "Meatus acusticus externus",
    sistema: "tegumentar",
    grupo: "orelha",
    resumo: "Canal de cerca de 2,5 cm que leva o som do pavilhão até a membrana timpânica.",
    descricao:
      "Tem forma de S suave. O terço lateral é cartilagíneo, com pelos e glândulas ceruminosas; os dois terços mediais são ósseos, no osso temporal. Para examinar o tímpano no adulto, puxa-se o pavilhão para cima e para trás, o que endireita o canal.",
    acidentes: [
      { tipo: "parte", nome: "Parte cartilagínea", desc: "Terço lateral, com glândulas ceruminosas e pelos." },
      { tipo: "parte", nome: "Parte óssea", desc: "Dois terços mediais, no osso temporal; pele fina e muito sensível." },
      { tipo: "forame", nome: "Poro acústico externo", desc: "Abertura óssea do meato na face lateral do temporal." },
    ],
    relacoes: "À frente: articulação temporomandibular. Atrás: processo mastoide. Medialmente termina na membrana timpânica.",
    vasos: "Artérias auricular posterior, temporal superficial e auricular profunda (da maxilar).",
    nervos: "Nervo auriculotemporal (V3) e ramo auricular do vago (X).",
    clinica:
      "Tosse ou náusea ao limpar o canal: estímulo do ramo auricular do vago. Otite externa ('orelha de nadador') dói ao puxar o pavilhão.",
  },
  {
    ...BASE,
    id: "orelha-media",
    nome: "Orelha média",
    latim: "Auris media",
    sistema: "nervoso",
    tipo: "grupo",
    grupo: "orelha",
    resumo: "Cavidade cheia de ar no temporal que leva a vibração do tímpano até a orelha interna.",
    descricao:
      "Formada pela cavidade timpânica e pelo recesso epitimpânico, com os três ossículos (martelo, bigorna e estribo) e dois músculos (tensor do tímpano e estapédio). Comunica-se com a nasofaringe pela tuba auditiva e, atrás, com as células mastóideas pelo ádito ao antro.",
    relacoes:
      "Teto: tegme timpânico (fossa média do crânio). Assoalho: veia jugular interna. Parede anterior: artéria carótida interna e tuba auditiva. Parede medial: promontório, janelas do vestíbulo e da cóclea. Parede lateral: membrana timpânica.",
    vasos: "Artéria timpânica anterior (da maxilar) e ramos estilomastóideo e caroticotimpânicos.",
    nervos: "Plexo timpânico (nervo glossofaríngeo, IX). O nervo facial passa na parede medial; a corda do tímpano cruza a cavidade.",
    clinica:
      "Otite média aguda, comum em crianças pela tuba auditiva curta e horizontal. Pode se espalhar para as células mastóideas (mastoidite).",
  },
  {
    ...BASE,
    id: "membrana-timpanica",
    nome: "Membrana timpânica",
    latim: "Membrana tympanica",
    sistema: "nervoso",
    grupo: "orelha-media",
    resumo: "Membrana fina e oval que separa a orelha externa da média e vibra com o som.",
    descricao:
      "Mede cerca de 1 cm e fica inclinada. Tem três camadas (pele, fibrosa e mucosa). O cabo do martelo está preso à face interna, formando o umbigo. Divide-se em parte tensa (maior) e parte flácida (acima).",
    acidentes: [
      { tipo: "parte", nome: "Parte tensa", desc: "Maior parte da membrana, com camada fibrosa." },
      { tipo: "parte", nome: "Parte flácida", desc: "Pequena área superior, sem camada fibrosa." },
      { tipo: "fossa", nome: "Umbigo da membrana timpânica", desc: "Ponto mais côncavo, na ponta do cabo do martelo." },
      { tipo: "parte", nome: "Cone de luz", desc: "Reflexo luminoso anteroinferior visto na otoscopia." },
    ],
    relacoes: "Lateralmente: meato acústico externo. Medialmente: cavidade timpânica e cabo do martelo.",
    vasos: "Artérias auricular profunda e timpânica anterior.",
    nervos: "Face externa: auriculotemporal (V3) e ramo auricular do vago. Face interna: glossofaríngeo (IX).",
    clinica:
      "Na otite média a membrana fica abaulada e avermelhada; a perfuração pode cicatrizar sozinha. A miringotomia é feita na parte posteroinferior para não lesar os ossículos.",
  },
  {
    ...BASE,
    id: "cavidade-timpanica",
    nome: "Cavidade timpânica",
    latim: "Cavitas tympani",
    sistema: "nervoso",
    grupo: "orelha-media",
    resumo: "Espaço cheio de ar da orelha média, onde ficam os ossículos.",
    descricao:
      "Tem seis paredes. A medial tem o promontório (relevo da primeira volta da cóclea) e as duas janelas: a do vestíbulo, fechada pela base do estribo, e a da cóclea, fechada por uma membrana.",
    acidentes: [
      { tipo: "ostio", nome: "Janela do vestíbulo (oval)", desc: "Na parede medial; fechada pela base do estribo." },
      { tipo: "ostio", nome: "Janela da cóclea (redonda)", desc: "Abaixo da janela do vestíbulo; fechada pela membrana timpânica secundária." },
      { tipo: "tuberosidade", nome: "Promontório", desc: "Relevo da primeira volta da cóclea na parede medial." },
      { tipo: "seio", nome: "Recesso epitimpânico", desc: "Parte superior, acima da membrana, com a cabeça do martelo e o corpo da bigorna." },
      { tipo: "ostio", nome: "Ádito ao antro mastóideo", desc: "Comunicação posterior com as células mastóideas." },
    ],
    relacoes: "Ver orelha média: teto (tegme timpânico), assoalho (jugular interna), paredes anterior (carótida, tuba) e medial (orelha interna).",
    vasos: "Ramos timpânicos das artérias maxilar e carótida interna.",
    nervos: "Plexo timpânico (IX); o nervo facial passa no canal da parede medial.",
    clinica:
      "Colesteatoma: crescimento de pele dentro da cavidade, que corrói os ossículos e pode lesar o nervo facial.",
  },
  {
    ...BASE,
    id: "tuba-auditiva",
    nome: "Tuba auditiva",
    latim: "Tuba auditiva",
    sistema: "nervoso",
    grupo: "orelha-media",
    resumo: "Canal que liga a orelha média à nasofaringe e iguala a pressão dos dois lados do tímpano.",
    descricao:
      "Mede cerca de 3,5 cm: o terço posterior é ósseo e os dois terços anteriores cartilagíneos. Abre-se ao engolir e bocejar, pela ação dos músculos tensor e levantador do véu palatino.",
    acidentes: [
      { tipo: "ostio", nome: "Óstio timpânico da tuba", desc: "Abertura na parede anterior da cavidade timpânica." },
      { tipo: "ostio", nome: "Óstio faríngeo da tuba auditiva", desc: "Na parede lateral da nasofaringe, atrás da concha nasal inferior." },
    ],
    relacoes: "Acima e atrás: músculo tensor do tímpano. Abaixo: artéria carótida interna (parte óssea).",
    vasos: "Artérias faríngea ascendente e meníngea média.",
    nervos: "Plexo timpânico (IX) e ramo faríngeo do gânglio pterigopalatino.",
    clinica:
      "Na criança a tuba é mais curta, larga e horizontal, o que facilita a otite média após resfriados. Sensação de ouvido tampado em avião: diferença de pressão não equalizada.",
  },
  {
    ...BASE,
    id: "musculo-tensor-do-timpano",
    nome: "Músculo tensor do tímpano",
    latim: "Musculus tensor tympani",
    sistema: "muscular",
    grupo: "orelha-media",
    resumo: "Músculo da orelha média que tensiona a membrana timpânica.",
    origem: "Parte cartilagínea da tuba auditiva e asa maior do esfenoide.",
    insercao: "Cabo do martelo.",
    acao: "Puxa o martelo medialmente, tensionando o tímpano e diminuindo a vibração (proteção contra sons fortes).",
    nervos: "Nervo para o tensor do tímpano (mandibular, V3).",
    vasos: "Artéria timpânica superior.",
    descricao: "Fica num semicanal acima da tuba auditiva e faz uma curva no processo cocleariforme antes de chegar ao martelo.",
    clinica: "Junto com o estapédio, forma o reflexo de atenuação acústica.",
  },
  {
    ...BASE,
    id: "musculo-estapedio",
    nome: "Músculo estapédio",
    latim: "Musculus stapedius",
    sistema: "muscular",
    grupo: "orelha-media",
    resumo: "O menor músculo esquelético do corpo; estabiliza o estribo.",
    origem: "Eminência piramidal, na parede posterior da cavidade timpânica.",
    insercao: "Colo do estribo.",
    acao: "Puxa o estribo para trás, diminuindo a vibração transmitida à orelha interna.",
    nervos: "Nervo para o músculo estapédio (facial, VII).",
    vasos: "Ramo estilomastóideo da artéria auricular posterior.",
    descricao: "Sai de dentro da eminência piramidal por um tendão fino até o estribo.",
    clinica:
      "Na paralisia do nervo facial acima desse ramo, sons normais parecem altos demais (hiperacusia).",
  },
  {
    ...BASE,
    id: "orelha-interna",
    nome: "Orelha interna",
    latim: "Auris interna",
    sistema: "nervoso",
    tipo: "grupo",
    grupo: "orelha",
    resumo: "Labirinto na parte petrosa do temporal, com os órgãos da audição e do equilíbrio.",
    descricao:
      "O labirinto ósseo (vestíbulo, canais semicirculares e cóclea) contém perilinfa e envolve o labirinto membranáceo (utrículo, sáculo, ductos semicirculares e ducto coclear), cheio de endolinfa.",
    acidentes: [
      { tipo: "camada", nome: "Labirinto ósseo", desc: "Cavidades escavadas no temporal, com perilinfa." },
      { tipo: "camada", nome: "Labirinto membranáceo", desc: "Sacos e ductos dentro do labirinto ósseo, com endolinfa." },
      { tipo: "forame", nome: "Meato acústico interno", desc: "Canal por onde passam os nervos facial e vestibulococlear e a artéria labiríntica." },
    ],
    relacoes: "Lateralmente: cavidade timpânica. Medialmente: meato acústico interno e fossa posterior do crânio.",
    vasos: "Artéria labiríntica (ramo da basilar ou da cerebelar inferior anterior).",
    nervos: "Nervo vestibulococlear (VIII): partes coclear e vestibular.",
    clinica:
      "Doença de Ménière (excesso de endolinfa): crises de vertigem, zumbido e perda auditiva. Vertigem posicional paroxística benigna: otólitos soltos nos canais semicirculares.",
  },
  {
    ...BASE,
    id: "vestibulo-da-orelha",
    nome: "Vestíbulo",
    latim: "Vestibulum",
    sistema: "nervoso",
    grupo: "orelha-interna",
    resumo: "Parte central do labirinto ósseo; contém o utrículo e o sáculo, sensores da posição da cabeça.",
    descricao:
      "Fica entre a cóclea (à frente) e os canais semicirculares (atrás). A janela do vestíbulo, na parede lateral, recebe a base do estribo. Utrículo e sáculo têm máculas com otólitos que percebem a gravidade e a aceleração linear.",
    acidentes: [
      { tipo: "camada", nome: "Utrículo", desc: "Mácula horizontal: aceleração horizontal e inclinação da cabeça." },
      { tipo: "camada", nome: "Sáculo", desc: "Mácula vertical: aceleração vertical." },
    ],
    relacoes: "Lateralmente: janela do vestíbulo e estribo. Posteriormente: canais semicirculares. Anteriormente: cóclea.",
    vasos: "Artéria labiríntica.",
    nervos: "Parte vestibular do nervo vestibulococlear (VIII).",
    clinica: "Lesões vestibulares causam vertigem, desequilíbrio e nistagmo.",
  },
  {
    ...BASE,
    id: "canais-semicirculares",
    nome: "Canais semicirculares",
    latim: "Canales semicirculares",
    sistema: "nervoso",
    grupo: "orelha-interna",
    resumo: "Três canais em planos perpendiculares que percebem a rotação da cabeça.",
    descricao:
      "Anterior, posterior e lateral, cada um com uma dilatação (ampola) que contém a crista ampular. O movimento da endolinfa dentro dos ductos semicirculares dobra a cúpula e informa a rotação.",
    acidentes: [
      { tipo: "parte", nome: "Canal semicircular anterior", desc: "Vertical, perpendicular ao eixo do temporal." },
      { tipo: "parte", nome: "Canal semicircular posterior", desc: "Vertical, paralelo ao eixo do temporal." },
      { tipo: "parte", nome: "Canal semicircular lateral", desc: "Quase horizontal; forma uma saliência na parede medial do ádito." },
      { tipo: "parte", nome: "Ampolas", desc: "Dilatações com a crista ampular, o receptor da rotação." },
    ],
    relacoes: "Atrás e acima do vestíbulo; o canal anterior faz relevo no teto da parte petrosa (eminência arqueada).",
    vasos: "Artéria labiríntica.",
    nervos: "Parte vestibular do nervo vestibulococlear (VIII).",
    clinica:
      "Vertigem posicional paroxística benigna, quase sempre no canal posterior; tratada com manobras de reposicionamento (Epley).",
  },
  {
    ...BASE,
    id: "coclea",
    nome: "Cóclea",
    latim: "Cochlea",
    sistema: "nervoso",
    grupo: "orelha-interna",
    resumo: "Tubo ósseo em espiral (2,5 voltas) onde está o órgão da audição.",
    descricao:
      "Enrola-se em torno de um eixo ósseo, o modíolo. Por dentro, divide-se em rampa do vestíbulo, ducto coclear e rampa do tímpano. O órgão espiral (de Corti), sobre a membrana basilar, tem as células ciliadas que transformam a vibração em impulso nervoso: sons agudos na base e graves no ápice.",
    acidentes: [
      { tipo: "camada", nome: "Modíolo", desc: "Eixo ósseo central, com o gânglio espiral." },
      { tipo: "camada", nome: "Rampa do vestíbulo", desc: "Começa na janela do vestíbulo; contém perilinfa." },
      { tipo: "camada", nome: "Rampa do tímpano", desc: "Termina na janela da cóclea; contém perilinfa." },
      { tipo: "camada", nome: "Ducto coclear", desc: "Entre as duas rampas; contém endolinfa e o órgão espiral." },
      { tipo: "camada", nome: "Órgão espiral (de Corti)", desc: "Células ciliadas sobre a membrana basilar: o receptor da audição." },
      { tipo: "ostio", nome: "Helicotrema", desc: "No ápice, onde as rampas do vestíbulo e do tímpano se comunicam." },
    ],
    relacoes: "À frente do vestíbulo; a primeira volta forma o promontório na parede medial da cavidade timpânica.",
    vasos: "Artéria labiríntica (ramo coclear).",
    nervos: "Parte coclear do nervo vestibulococlear (VIII).",
    clinica:
      "Perda auditiva por ruído e pela idade (presbiacusia) começa nos agudos, na base da cóclea. O implante coclear estimula diretamente o nervo.",
  },
];

/** Ajustes em fichas que já existiam: entram no grupo da orelha. */
export const ajustesDaOrelha = {
  "orelha-externa": { grupo: "orelha" },
};
