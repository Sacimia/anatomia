// Sistema genital feminino e mamas. O BodyParts3D é um corpo masculino; o corpo
// feminino do atlas é gerado por scripts/corpo_feminino.py (pele) e as peças 3D
// (órgãos internos, vulva, ligamentos e mamas) são esquemáticas, geradas por
// scripts/genital_feminino.py e scripts/feminino_extras.py.

import { a } from "../esqueletico/util";

const S = { sexo: "feminino" };
const MODELO = "Modelo esquemático: forma e posição aproximadas.";

export default [
  {
    ...S,
    id: "genitais-femininos-internos",
    nome: "Órgãos genitais femininos internos",
    latim: "Organa genitalia feminina interna",
    regiao: "Pelve",
    tipo: "grupo",
    grupo: null,
    resumo: "Ovários, tubas uterinas, útero e vagina.",
    descricao:
      "Ficam na pelve menor, entre a bexiga (à frente) e o reto (atrás), cobertos pelo peritônio que forma o ligamento largo. Os ovários produzem os oócitos e os hormônios sexuais; as tubas captam o oócito e são o local habitual da fecundação; o útero abriga o embrião; a vagina é o canal do parto e da cópula.",
    pontos: [
      "Escavação vesicouterina (à frente do útero)",
      "Escavação retouterina (de Douglas): ponto mais baixo da cavidade peritoneal",
    ],
    clinica:
      "Líquido livre (sangue, pus) acumula-se na escavação retouterina e pode ser puncionado pelo fórnice posterior da vagina (culdocentese).",
  },
  {
    ...S,
    id: "genitais-femininos-externos",
    nome: "Órgãos genitais femininos externos (vulva)",
    latim: "Organa genitalia feminina externa (vulva)",
    regiao: "Períneo",
    tipo: "grupo",
    grupo: null,
    resumo:
      "Monte do púbis, lábios maiores e menores, clitóris, vestíbulo e suas glândulas e bulbos.",
    descricao:
      "Ocupam o trígono urogenital do períneo. No vestíbulo, entre os lábios menores, abrem-se a uretra e a vagina.",
    clinica:
      "Episiotomia: incisão do períneo no parto, que pode atingir o corpo do períneo.",
  },
  {
    ...S,
    id: "ovario",
    nome: "Ovário",
    latim: "Ovarium",
    regiao: "Pelve",
    grupo: "genitais-femininos-internos",
    modelo: MODELO,
    resumo:
      "Gônada feminina, em forma de amêndoa: produz oócitos, estrogênios e progesterona.",
    descricao:
      "Mede cerca de 3 × 1,5 × 1 cm na mulher adulta e fica na fossa ovárica, na parede lateral da pelve, junto à bifurcação da artéria ilíaca comum. Não é coberto por peritônio, mas por um epitélio próprio; abaixo dele, a túnica albugínea e o córtex com os folículos. Preso ao ligamento largo pelo mesovário.",
    acidentes: [
      a(
        "parte",
        "Extremidade tubária",
        "Superior, ligada às fímbrias da tuba e ao ligamento suspensor do ovário.",
        "extremidade-tubaria",
      ),
      a(
        "parte",
        "Extremidade uterina",
        "Inferior, ligada ao útero pelo ligamento útero-ovárico.",
        "extremidade-uterina",
      ),
      a("ostio", "Hilo do ovário", "Na margem mesovárica; entrada de vasos e nervos."),
      a(
        "camada",
        "Córtex",
        "Folículos em vários estágios, corpo lúteo e corpos albicantes.",
      ),
      a("camada", "Medula", "Tecido conjuntivo frouxo com vasos."),
    ],
    relacoes:
      "Na fossa ovárica, limitada pelos vasos ilíacos externos e pelo ureter; o nervo obturatório passa logo abaixo.",
    vasos:
      "Artéria ovárica (da aorta, nível L2) e ramos da uterina; veia ovárica (a direita para a cava, a esquerda para a renal esquerda).",
    nervos: "Plexo ovárico (T10–T11).",
    clinica:
      "Dor ovárica pode irradiar para a face medial da coxa (nervo obturatório). Torção do ovário, cistos e síndrome dos ovários policísticos. A linfa drena para os linfonodos lombares.",
  },
  {
    ...S,
    id: "tuba-uterina",
    nome: "Tuba uterina",
    latim: "Tuba uterina",
    regiao: "Pelve",
    grupo: "genitais-femininos-internos",
    modelo: MODELO,
    resumo:
      "Tubo de cerca de 10 cm que capta o oócito e o leva ao útero; local habitual da fecundação.",
    descricao:
      "Corre na margem superior do ligamento largo (mesossalpinge), do corno do útero até perto do ovário. O epitélio ciliado e a peristalse movem o oócito ou o embrião em direção ao útero.",
    acidentes: [
      a(
        "parte",
        "Parte uterina (intramural)",
        "Atravessa a parede do útero; abre-se no óstio uterino da tuba.",
        "parte-uterina-tuba",
      ),
      a("parte", "Istmo", "Terço medial, estreito e de parede espessa.", "istmo-da-tuba"),
      a(
        "parte",
        "Ampola",
        "A parte mais larga e longa; local habitual da fecundação.",
        "ampola-da-tuba",
      ),
      a(
        "parte",
        "Infundíbulo e fímbrias",
        "Funil que se abre na cavidade peritoneal; as fímbrias envolvem o ovário e captam o oócito.",
        "infundibulo",
      ),
      a(
        "ostio",
        "Óstio abdominal da tuba",
        "Comunicação direta da cavidade peritoneal com o meio externo, através do útero e da vagina.",
      ),
    ],
    relacoes:
      "Acima do ovário; alças intestinais e, à direita, o apêndice vermiforme por perto.",
    vasos: "Ramos tubários das artérias uterina e ovárica.",
    nervos: "Plexos ovárico e uterino.",
    clinica:
      "Gravidez ectópica (geralmente na ampola) pode romper e sangrar. Salpingite pode causar infertilidade por obstrução. A laqueadura tubária é um método contraceptivo definitivo.",
  },
  {
    ...S,
    id: "utero",
    nome: "Útero",
    latim: "Uterus",
    regiao: "Pelve",
    grupo: "genitais-femininos-internos",
    modelo: MODELO,
    resumo:
      "Órgão muscular oco, em forma de pera invertida, onde o embrião se implanta e se desenvolve.",
    descricao:
      "Na nulípara mede cerca de 7,5 × 5 × 2,5 cm. Normalmente fica em anteversão (inclinado para a frente em relação à vagina) e anteflexão (corpo dobrado para a frente sobre o colo), apoiado sobre a bexiga. A parede tem perimétrio (seroso), miométrio (músculo liso espesso) e endométrio (mucosa que descama na menstruação).",
    acidentes: [
      a(
        "parte",
        "Fundo",
        "Parte arredondada acima da entrada das tubas.",
        "fundo-do-utero",
      ),
      a(
        "parte",
        "Corpo",
        "Dois terços superiores; tem cavidade triangular.",
        "corpo-do-utero",
      ),
      a(
        "parte",
        "Istmo",
        "Estreitamento de cerca de 1 cm entre corpo e colo; na gravidez forma o segmento inferior.",
        "istmo-do-utero",
      ),
      a(
        "parte",
        "Colo (cérvix)",
        "Terço inferior, cilíndrico; parte supravaginal e parte vaginal (projeta-se na vagina).",
        "colo-do-utero",
      ),
      a("parte", "Cornos", "Ângulos superolaterais, onde entram as tubas."),
      a(
        "ostio",
        "Óstio do útero",
        "Abertura do colo na vagina: puntiforme na nulípara, em fenda após o parto.",
      ),
      a(
        "seio",
        "Cavidade do útero e canal do colo",
        "Cavidade triangular do corpo e canal fusiforme do colo, entre os óstios anatômico interno e externo.",
      ),
      a("camada", "Endométrio", "Camada funcional (descama) e basal (regenera)."),
      a(
        "camada",
        "Miométrio",
        "Músculo liso em camadas entrelaçadas; as fibras comprimem os vasos após o parto.",
      ),
      a("camada", "Perimétrio", "Peritônio visceral que cobre o fundo e o corpo."),
    ],
    relacoes:
      "Anteriormente: bexiga (escavação vesicouterina). Posteriormente: reto (escavação retouterina, de Douglas). Lateralmente: ligamentos largos, com a artéria uterina cruzando sobre o ureter perto do colo.",
    vasos:
      "Artéria uterina (da ilíaca interna), que sobe tortuosa ao longo do útero e se anastomosa com a ovárica.",
    nervos:
      "Plexo uterovaginal: fibras de dor do corpo seguem com o simpático (T10–L1); as do colo, com o parassimpático (S2–S4).",
    clinica:
      "Miomas (tumores benignos do miométrio), endometriose e câncer do colo (rastreado pelo exame citopatológico). A histerectomia exige cuidado com o ureter junto à artéria uterina. O útero retrovertido é uma variação comum.",
  },
  {
    ...S,
    id: "vagina",
    nome: "Vagina",
    latim: "Vagina",
    regiao: "Pelve / Períneo",
    grupo: "genitais-femininos-internos",
    modelo: MODELO,
    resumo: "Canal fibromuscular de 7 a 9 cm, do colo do útero ao vestíbulo.",
    descricao:
      "Dirige-se para cima e para trás, quase paralela à abertura superior da pelve. As paredes anterior e posterior ficam encostadas (luz em forma de H). Na parte superior, envolve o colo do útero e forma o fórnice, mais profundo atrás.",
    acidentes: [
      a(
        "parte",
        "Fórnice da vagina",
        "Recesso ao redor do colo; o posterior é o mais profundo e toca a escavação retouterina.",
        "fornice-vagina",
      ),
      a(
        "fossa",
        "Paredes anterior e posterior",
        "A anterior (mais curta) une-se à uretra e à bexiga; a posterior, ao corpo do períneo e ao reto.",
      ),
      a(
        "ostio",
        "Óstio da vagina",
        "No vestíbulo, atrás do óstio externo da uretra; pode ser parcialmente fechado pelo hímen.",
        "ostio-da-vagina",
      ),
      a(
        "camada",
        "Rugas vaginais",
        "Pregas transversais da mucosa (epitélio estratificado não queratinizado).",
      ),
    ],
    relacoes:
      "Anterior: bexiga e uretra. Posterior: escavação retouterina, reto e canal anal. Lateral: levantador do ânus e ureteres (perto do fórnice lateral).",
    vasos: "Artérias vaginal e ramos da uterina, retal média e pudenda interna.",
    nervos:
      "Plexo uterovaginal (dois terços superiores); nervo pudendo (terço inferior, sensível).",
    clinica:
      "Culdocentese pelo fórnice posterior. Prolapso das paredes (cistocele, retocele) por fraqueza do assoalho pélvico.",
  },

  /* ---------------- ligamentos ---------------- */
  {
    ...S,
    id: "ligamento-largo-do-utero",
    nome: "Ligamento largo do útero",
    latim: "Ligamentum latum uteri",
    regiao: "Pelve",
    grupo: "genitais-femininos-internos",
    modelo: MODELO,
    resumo:
      "Dupla lâmina de peritônio que vai das margens do útero à parede lateral da pelve.",
    descricao:
      "Divide-se em mesométrio (ao lado do útero), mesossalpinge (em torno da tuba) e mesovário (prende o ovário). Contém a artéria uterina, o ligamento redondo, o ligamento útero-ovárico e, na base, o ureter.",
    acidentes: [
      a(
        "parte",
        "Mesossalpinge",
        "Parte superior, em torno da tuba uterina.",
        "mesossalpinge",
      ),
      a("parte", "Mesovário", "Prega posterior que prende o ovário.", "mesovario"),
      a(
        "parte",
        "Mesométrio",
        "A maior parte, ao lado do útero; contém a artéria uterina.",
        "mesometrio",
      ),
    ],
    relacoes: "Separa a escavação vesicouterina, à frente, da retouterina, atrás.",
    vasos: "Artérias uterina e ovárica entre suas lâminas.",
    nervos: "Plexo uterovaginal.",
    clinica:
      "O paramétrio, tecido na base do ligamento, é avaliado no estadiamento do câncer do colo.",
  },
  {
    ...S,
    id: "ligamento-redondo-do-utero",
    nome: "Ligamento redondo do útero",
    latim: "Ligamentum teres uteri",
    regiao: "Pelve",
    grupo: "genitais-femininos-internos",
    modelo: MODELO,
    resumo:
      "Cordão fibromuscular que vai do corno do útero ao lábio maior, passando pelo canal inguinal.",
    descricao:
      "Resto do gubernáculo embrionário, como o ligamento útero-ovárico. Ajuda a manter a anteversão.",
    acidentes: [
      a(
        "forame",
        "Anel inguinal profundo",
        "Entrada do canal inguinal, lateral aos vasos epigástricos inferiores.",
        "anel-inguinal-profundo-f",
      ),
      a(
        "forame",
        "Anel inguinal superficial",
        "Saída do canal, acima do tubérculo púbico; dali o ligamento se espalha no lábio maior.",
        "anel-inguinal-superficial-f",
      ),
    ],
    relacoes:
      "Atravessa o canal inguinal, que na mulher é ocupado por ele e não pelo funículo espermático.",
    vasos: "Artéria do ligamento redondo.",
    nervos: "Ramo genital do nervo genitofemoral.",
    clinica: "Sua distensão na gravidez causa dor na virilha.",
  },
  {
    ...S,
    id: "ligamento-suspensor-do-ovario",
    nome: "Ligamento suspensor do ovário",
    latim: "Ligamentum suspensorium ovarii",
    regiao: "Pelve",
    grupo: "genitais-femininos-internos",
    modelo: MODELO,
    resumo:
      "Prega de peritônio que vai da extremidade tubária do ovário à parede lateral da pelve.",
    descricao:
      "Leva os vasos ováricos, linfáticos e nervos (por isso também é chamado de ligamento infundibulopélvico).",
    relacoes: "Cruza os vasos ilíacos externos, perto do ureter.",
    vasos: "Artéria e veia ováricas.",
    nervos: "Plexo ovárico.",
    clinica: "Ligado na ooforectomia; o ureter corre logo atrás e pode ser lesado.",
  },

  /* ---------------- vulva ---------------- */
  {
    ...S,
    id: "monte-do-pubis",
    nome: "Monte do púbis",
    latim: "Mons pubis",
    regiao: "Períneo",
    grupo: "genitais-femininos-externos",
    modelo: MODELO,
    resumo:
      "Elevação de gordura à frente da sínfise púbica, coberta de pelos após a puberdade.",
    descricao: "Continua-se para trás com os lábios maiores.",
    acidentes: [
      a(
        "camada",
        "Coxim adiposo",
        "Gordura subcutânea sobre a sínfise púbica.",
        "coxim-adiposo-do-monte",
      ),
    ],
    relacoes: "Sobre a sínfise e os corpos dos púbis.",
    vasos: "Artérias pudendas externas.",
    nervos: "Nervo ilioinguinal.",
    clinica: "Referência para o exame ginecológico.",
  },
  {
    ...S,
    id: "labios-maiores",
    nome: "Lábios maiores do pudendo",
    latim: "Labia majora pudendi",
    regiao: "Períneo",
    grupo: "genitais-femininos-externos",
    modelo: MODELO,
    resumo: "Duas pregas de pele com gordura que limitam a rima do pudendo.",
    descricao:
      "Homólogos do escroto. Unem-se nas comissuras anterior e posterior e recebem a terminação do ligamento redondo.",
    acidentes: [
      a(
        "parte",
        "Comissura anterior",
        "União dos lábios maiores à frente, abaixo do monte do púbis.",
        "comissura-anterior-dos-labios",
      ),
      a(
        "parte",
        "Comissura posterior",
        "União atrás, à frente do corpo do períneo.",
        "comissura-posterior-dos-labios",
      ),
    ],
    relacoes: "Lateral aos lábios menores.",
    vasos: "Artérias pudendas externas e labiais posteriores.",
    nervos: "Ilioinguinal e genitofemoral (frente); pudendo (trás).",
    clinica: "A linfa drena para os linfonodos inguinais superficiais.",
  },
  {
    ...S,
    id: "labios-menores",
    nome: "Lábios menores do pudendo",
    latim: "Labia minora pudendi",
    regiao: "Períneo",
    grupo: "genitais-femininos-externos",
    modelo: MODELO,
    resumo: "Pregas finas, sem gordura, que delimitam o vestíbulo da vagina.",
    descricao:
      "À frente se dividem e formam o prepúcio e o frênulo do clitóris; atrás se unem no frênulo dos lábios.",
    acidentes: [
      a(
        "parte",
        "Prepúcio do clitóris",
        "Prega anterior que cobre a glande do clitóris.",
        "prepucio-do-clitoris",
      ),
      a(
        "parte",
        "Frênulo dos lábios menores",
        "União posterior dos lábios menores (fúrcula).",
        "frenulo-dos-labios-menores",
      ),
    ],
    relacoes: "Medial aos lábios maiores; cobrem os bulbos do vestíbulo.",
    vasos: "Artérias labiais posteriores (pudenda interna).",
    nervos: "Nervo pudendo.",
    clinica: "Muito sensíveis e vascularizados.",
  },
  {
    ...S,
    id: "clitoris",
    nome: "Clitóris",
    latim: "Clitoris",
    regiao: "Períneo",
    grupo: "genitais-femininos-externos",
    modelo: MODELO,
    resumo: "Órgão erétil homólogo do pênis, formado por ramos, corpo e glande.",
    descricao:
      "Dois corpos cavernosos (presos aos ramos isquiopúbicos pelos ramos do clitóris) formam o corpo; a glande é a única parte visível, coberta pelo prepúcio. Tem a maior densidade de terminações sensitivas do corpo.",
    acidentes: [
      a(
        "parte",
        "Glande do clitóris",
        "Parte visível, coberta pelo prepúcio.",
        "glande-do-clitoris",
      ),
      a(
        "parte",
        "Corpo do clitóris",
        "Dois corpos cavernosos unidos; dobra-se em joelho sob a sínfise.",
        "corpo-do-clitoris",
      ),
      a(
        "parte",
        "Ramo do clitóris",
        "Continuação de cada corpo cavernoso, presa ao ramo isquiopúbico e coberta pelo músculo isquiocavernoso.",
        "ramo-do-clitoris",
      ),
    ],
    relacoes:
      "À frente do óstio externo da uretra; os bulbos do vestíbulo ficam dos lados do vestíbulo.",
    vasos: "Artérias dorsal e profunda do clitóris (pudenda interna).",
    nervos: "Nervo dorsal do clitóris (pudendo); nervos cavernosos (ereção).",
    clinica: "Pode ser lesado em lacerações do parto e na mutilação genital.",
  },
  {
    ...S,
    id: "vestibulo-da-vagina",
    nome: "Vestíbulo da vagina",
    latim: "Vestibulum vaginae",
    regiao: "Períneo",
    grupo: "genitais-femininos-externos",
    modelo: MODELO,
    resumo:
      "Espaço entre os lábios menores onde se abrem a uretra, a vagina e as glândulas vestibulares.",
    descricao:
      "De frente para trás: glande do clitóris, óstio externo da uretra e óstio da vagina, com os ductos das glândulas vestibulares maiores ao lado deste.",
    acidentes: [
      a(
        "forame",
        "Óstio externo da uretra",
        "Entre a glande do clitóris e o óstio da vagina.",
        "ostio-externo-uretra-vestibulo",
      ),
      a(
        "forame",
        "Óstio da vagina",
        "Na parte posterior do vestíbulo, parcialmente fechado pelo hímen ou suas carúnculas.",
        "ostio-da-vagina-vestibulo",
      ),
      a(
        "fossa",
        "Fossa do vestíbulo",
        "Pequena depressão entre o óstio da vagina e o frênulo dos lábios.",
        "fossa-do-vestibulo",
      ),
    ],
    relacoes: "Cercado pelos bulbos do vestíbulo e pelos músculos bulboesponjosos.",
    vasos: "Ramos da pudenda interna.",
    nervos: "Nervo pudendo.",
    clinica: "Local de cateterismo vesical e do exame especular.",
  },
  {
    ...S,
    id: "bulbos-do-vestibulo",
    nome: "Bulbos do vestíbulo",
    latim: "Bulbi vestibuli",
    regiao: "Períneo",
    grupo: "genitais-femininos-externos",
    modelo: MODELO,
    resumo: "Massas pares de tecido erétil ao lado do óstio da vagina.",
    descricao:
      "Homólogas do bulbo do pênis e do corpo esponjoso; cobertas pelos músculos bulboesponjosos.",
    acidentes: [
      a(
        "parte",
        "Extremidade posterior",
        "Mais larga, junto à glândula vestibular maior.",
        "extremidade-posterior-do-bulbo",
      ),
    ],
    relacoes: "Sob os lábios menores, apoiadas na membrana do períneo.",
    vasos: "Artéria do bulbo do vestíbulo.",
    nervos: "Nervos cavernosos.",
    clinica: "Podem sangrar bastante em lacerações do parto.",
  },
  {
    ...S,
    id: "glandulas-vestibulares-maiores",
    nome: "Glândulas vestibulares maiores (de Bartholin)",
    latim: "Glandulae vestibulares majores",
    regiao: "Períneo",
    grupo: "genitais-femininos-externos",
    modelo: MODELO,
    resumo: "Glândulas pares, do tamanho de uma ervilha, que lubrificam o vestíbulo.",
    descricao:
      "Ficam atrás dos bulbos do vestíbulo; seus ductos se abrem ao lado do óstio da vagina, nas posições de 4 e 8 horas.",
    acidentes: [
      a(
        "forame",
        "Abertura do ducto",
        "No sulco entre o hímen e o lábio menor, a 4 e 8 horas.",
        "abertura-do-ducto-vestibular",
      ),
    ],
    relacoes: "Homólogas das glândulas bulbouretrais do homem.",
    vasos: "Artéria do bulbo do vestíbulo.",
    nervos: "Nervo pudendo.",
    clinica:
      "Obstrução do ducto causa cisto; infecção causa abscesso de Bartholin, tratado com drenagem.",
  },

  {
    ...S,
    id: "ligamento-utero-ovarico",
    nome: "Ligamento útero-ovárico",
    latim: "Ligamentum ovarii proprium",
    regiao: "Pelve",
    grupo: "genitais-femininos-internos",
    modelo: MODELO,
    resumo:
      "Cordão fibromuscular que liga a extremidade uterina do ovário ao ângulo do útero, logo abaixo da tuba.",
    descricao:
      "Também chamado ligamento próprio do ovário. Corre entre as lâminas do ligamento largo. Junto com o ligamento redondo, é resto do gubernáculo embrionário: os dois se continuam no ângulo do útero.",
    relacoes: "Abaixo e atrás da tuba uterina; à frente dele fica o ligamento redondo.",
    vasos: "Ramo ovárico da artéria uterina, que se anastomosa com a artéria ovárica.",
    nervos: "Plexo uterovaginal.",
    clinica: "É seccionado na retirada do ovário com preservação do útero.",
  },
  {
    ...S,
    id: "himen",
    nome: "Hímen",
    latim: "Hymen",
    regiao: "Períneo",
    grupo: "genitais-femininos-externos",
    modelo: MODELO,
    resumo: "Prega fina de mucosa na margem do óstio da vagina.",
    descricao:
      "Tem forma e espessura muito variáveis (anular, semilunar, cribriforme). Depois de distendido ou rompido, seus restos formam as carúnculas himenais.",
    acidentes: [
      a(
        "parte",
        "Carúnculas himenais",
        "Pequenos restos do hímen na margem do óstio.",
        "carunculas-himenais",
      ),
    ],
    relacoes: "Separa o vestíbulo da vagina propriamente dita.",
    vasos: "Ramos da artéria pudenda interna.",
    nervos: "Nervo pudendo.",
    clinica:
      "Hímen imperfurado retém o sangue menstrual (hematocolpo) e é corrigido com uma incisão simples. O aspecto do hímen não comprova se houve relação sexual.",
  },

  /* ---------------- mamas ---------------- */
  {
    ...S,
    id: "mama",
    nome: "Mama",
    latim: "Mamma",
    regiao: "Tórax",
    tipo: "grupo",
    grupo: null,
    modelo: MODELO,
    resumo:
      "Glândula sudorípara modificada, desenvolvida na mulher após a puberdade, que produz o leite.",
    descricao:
      "Fica na tela subcutânea da parede anterior do tórax, da 2.ª à 6.ª costela e da margem do esterno à linha axilar média, sobre a fáscia dos músculos peitoral maior e serrátil anterior. É formada pela glândula mamária (15 a 20 lobos), pelo tecido adiposo, que dá a forma e o volume, e pelo estroma fibroso dos ligamentos suspensores. No centro, a papila e a aréola.",
    acidentes: [
      a(
        "parte",
        "Papila mamária",
        "Projeção central onde se abrem os ductos lactíferos; na nulípara, em geral no 4.º espaço intercostal.",
        "papila-mamaria-ponto",
      ),
      a(
        "parte",
        "Aréola",
        "Anel pigmentado ao redor da papila, com as glândulas areolares (de Montgomery).",
        "areola-ponto",
      ),
      a(
        "processo",
        "Processo axilar",
        "Prolongamento da glândula em direção à axila (cauda de Spence).",
        "processo-axilar",
      ),
      a(
        "sulco",
        "Sulco inframamário",
        "Prega da pele no limite inferior da mama.",
        "sulco-inframamario",
      ),
      a(
        "camada",
        "Espaço retromamário",
        "Camada de tecido frouxo entre a mama e a fáscia peitoral; permite a mobilidade da mama.",
      ),
    ],
    relacoes:
      "Atrás: fáscia peitoral, músculos peitoral maior, serrátil anterior e oblíquo externo. O quadrante superolateral, com o processo axilar, concentra mais tecido glandular.",
    vasos:
      "Artéria torácica interna (ramos perfurantes), artéria torácica lateral e ramos das intercostais posteriores. A linfa (cerca de 75%) drena para os linfonodos axilares; o restante para os paraesternais.",
    nervos: "Ramos cutâneos anteriores e laterais dos nervos intercostais T4–T6.",
    clinica:
      "O câncer de mama é mais comum no quadrante superolateral. Retração da pele (casca de laranja) ou da papila indica tumor que traciona os ligamentos suspensores. A drenagem para a axila explica a pesquisa do linfonodo sentinela. No homem a mama é rudimentar (ginecomastia é o aumento dela).",
  },
  {
    ...S,
    id: "glandula-mamaria",
    nome: "Glândula mamária",
    latim: "Glandula mammaria",
    regiao: "Tórax",
    grupo: "mama",
    modelo: MODELO,
    resumo:
      "Parte secretora da mama: 15 a 20 lobos dispostos em raio ao redor da papila.",
    descricao:
      "Cada lobo é uma glândula túbulo-alveolar composta, dividida em lóbulos, com seu próprio ducto lactífero. Cresce na puberdade (estrogênio) e se diferencia por completo na gravidez e na lactação (progesterona e prolactina); a ocitocina contrai as células mioepiteliais e ejeta o leite.",
    acidentes: [
      a(
        "parte",
        "Lobos glandulares",
        "15 a 20, separados por septos fibrosos e gordura.",
        "lobos-glandulares",
      ),
      a(
        "processo",
        "Processo axilar",
        "Lobo que se estende para a axila, atravessando a fáscia axilar.",
        "processo-axilar-glandula",
      ),
      a(
        "parte",
        "Lóbulos e ácinos",
        "Unidades secretoras terminais (unidade ductolobular terminal), onde surge a maioria dos cânceres.",
      ),
    ],
    relacoes: "Envolvida pelo corpo adiposo; os ligamentos suspensores a prendem à pele.",
    vasos: "Ramos mamários das artérias torácica interna e torácica lateral.",
    nervos: "Nervos intercostais (fibras simpáticas para vasos e células mioepiteliais).",
    clinica:
      "Fibroadenoma (tumor benigno comum na jovem) e carcinoma ductal e lobular. Mastite na lactação.",
  },
  {
    ...S,
    id: "ductos-lactiferos",
    nome: "Ductos lactíferos e seios lactíferos",
    latim: "Ductus lactiferi; sinus lactiferi",
    regiao: "Tórax",
    grupo: "mama",
    modelo: MODELO,
    resumo:
      "Um ducto por lobo, convergindo para a papila, com uma dilatação (seio lactífero) logo antes dela.",
    descricao:
      "Os ductos lactíferos drenam cada lobo e se abrem por 15 a 20 poros na papila. O seio lactífero, sob a aréola, armazena um pouco de leite na lactação.",
    acidentes: [
      a(
        "seio",
        "Seios lactíferos",
        "Dilatações dos ductos sob a aréola.",
        "seios-lactiferos",
      ),
      a("forame", "Poros lactíferos", "Aberturas dos ductos no ápice da papila."),
    ],
    relacoes: "Convergem da glândula para a papila, sob a aréola.",
    vasos: "Ramos mamários.",
    nervos: "Ramos dos intercostais T4.",
    clinica:
      "Secreção papilar com sangue pode indicar papiloma intraductal. Ectasia ductal em mulheres mais velhas.",
  },
  {
    ...S,
    id: "papila-mamaria",
    nome: "Papila mamária",
    latim: "Papilla mammaria",
    regiao: "Tórax",
    grupo: "mama",
    modelo: MODELO,
    resumo:
      "Projeção cilíndrica no centro da aréola, onde se abrem os ductos lactíferos.",
    descricao:
      "Tem músculo liso em feixes circulares e longitudinais, que a tornam ereta ao frio ou ao toque. Não tem gordura, pelos nem glândulas sudoríparas.",
    relacoes:
      "No centro da aréola; no homem e na nulípara, em geral ao nível do 4.º espaço intercostal.",
    vasos: "Ramos da torácica interna e da torácica lateral.",
    nervos: "Ramo cutâneo lateral do 4.º nervo intercostal (dermátomo T4).",
    clinica:
      "Referência do dermátomo T4. Papilas acessórias podem ocorrer ao longo da linha mamária embrionária (da axila à virilha). Doença de Paget da mama começa como eczema da papila.",
  },
  {
    ...S,
    id: "areola-mamaria",
    nome: "Aréola mamária",
    latim: "Areola mammae",
    regiao: "Tórax",
    grupo: "mama",
    modelo: MODELO,
    resumo: "Anel de pele pigmentada ao redor da papila.",
    descricao:
      "Escurece na gravidez. Tem glândulas areolares (de Montgomery), que formam pequenas elevações e lubrificam a pele durante a amamentação.",
    relacoes: "Sobre os seios lactíferos.",
    vasos: "Plexo subareolar.",
    nervos: "Ramos do 4.º nervo intercostal.",
    clinica:
      "A pega correta na amamentação abocanha boa parte da aréola, não só a papila.",
  },
  {
    ...S,
    id: "corpo-adiposo-da-mama",
    nome: "Corpo adiposo da mama",
    latim: "Corpus adiposum mammae",
    regiao: "Tórax",
    grupo: "mama",
    modelo: MODELO,
    resumo:
      "Gordura que envolve a glândula e dá à mama a maior parte da forma e do volume.",
    descricao:
      "A proporção de gordura e glândula varia com a idade, o peso e o ciclo; depois da menopausa a glândula involui e a gordura predomina, o que facilita a leitura da mamografia.",
    relacoes: "Entre a pele e a fáscia peitoral; não há gordura sob a aréola e a papila.",
    vasos: "Ramos mamários.",
    nervos: "Nervos intercostais.",
    clinica: "Mamas densas (muita glândula) reduzem a sensibilidade da mamografia.",
  },
  {
    ...S,
    id: "ligamentos-suspensores-da-mama",
    nome: "Ligamentos suspensores da mama (de Cooper)",
    latim: "Ligamenta suspensoria mammaria",
    regiao: "Tórax",
    grupo: "mama",
    modelo: MODELO,
    resumo: "Septos fibrosos que vão da fáscia profunda à derme, sustentando a glândula.",
    descricao:
      "Dividem a glândula em lobos e prendem a mama à pele. Afrouxam com a idade e após a lactação (ptose mamária).",
    relacoes: "Atravessam o corpo adiposo, da fáscia peitoral à pele.",
    vasos: "Acompanhados por pequenos vasos.",
    nervos: "Não têm inervação própria relevante.",
    clinica:
      "Um tumor que infiltra e encurta esses ligamentos repuxa a pele (depressão ou aspecto de casca de laranja).",
  },
];
