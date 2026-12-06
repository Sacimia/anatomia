// Sistema genital masculino (modelo BodyParts3D) com fichas de texto para o
// que não tem peça própria (escroto, funículo, glândulas bulbouretrais...).

import { a } from "../esqueletico/util";

const S = { sexo: "masculino" };

export default [
  {
    ...S,
    id: "genitais-masculinos-internos",
    nome: "Órgãos genitais masculinos internos",
    latim: "Organa genitalia masculina interna",
    regiao: "Pelve / Períneo",
    tipo: "grupo",
    grupo: null,
    resumo:
      "Testículos, epidídimos, ductos deferentes, glândulas seminais, ductos ejaculatórios, próstata e glândulas bulbouretrais.",
    descricao:
      "Os testículos produzem espermatozoides e testosterona; os ductos os levam até a uretra, e as glândulas acessórias produzem o líquido seminal (cerca de 60% das glândulas seminais, 30% da próstata).",
    pontos: [
      "Caminho do espermatozoide: túbulos seminíferos → rede do testículo → ductos eferentes → epidídimo → ducto deferente → ducto ejaculatório → uretra",
    ],
    clinica:
      "A vasectomia interrompe o ducto deferente no escroto; a próstata é sede da hiperplasia benigna e do câncer mais comum no homem.",
  },
  {
    ...S,
    id: "genitais-masculinos-externos",
    nome: "Órgãos genitais masculinos externos",
    latim: "Organa genitalia masculina externa",
    regiao: "Períneo",
    tipo: "grupo",
    grupo: null,
    resumo: "Pênis e escroto.",
    descricao:
      "O pênis tem raiz (presa ao períneo), corpo e glande, formados por três corpos eréteis. O escroto é a bolsa de pele e músculo que aloja os testículos fora da cavidade abdominal, cerca de 2 °C abaixo da temperatura corporal.",
    clinica:
      "Criptorquidia: testículo que não desceu ao escroto, com risco de infertilidade e câncer.",
  },
  {
    ...S,
    id: "testiculo",
    nome: "Testículo",
    latim: "Testis",
    regiao: "Períneo (escroto)",
    grupo: "genitais-masculinos-internos",
    resumo: "Gônada masculina: produz espermatozoides e testosterona.",
    descricao:
      "Ovoide, com cerca de 4 × 3 × 2,5 cm. Envolto pela túnica vaginal (serosa, derivada do peritônio) e pela túnica albugínea (fibrosa), que envia septos e divide o órgão em 250 a 300 lóbulos com túbulos seminíferos.",
    acidentes: [
      a(
        "parte",
        "Polo superior",
        "Coberto pela cabeça do epidídimo.",
        "polo-superior-testiculo",
      ),
      a(
        "parte",
        "Polo inferior",
        "Fixado ao escroto pelo ligamento escrotal (resto do gubernáculo).",
        "polo-inferior-testiculo",
      ),
      a(
        "linha",
        "Margem posterior",
        "Onde se fixam o epidídimo e entram vasos e nervos.",
      ),
      a(
        "camada",
        "Túnica vaginal",
        "Lâminas parietal e visceral com uma cavidade virtual entre elas.",
      ),
      a("camada", "Túnica albugínea", "Cápsula fibrosa espessa e branca."),
      a(
        "camada",
        "Mediastino do testículo",
        "Espessamento posterior da albugínea, com a rede do testículo.",
      ),
      a(
        "camada",
        "Túbulos seminíferos",
        "Local da espermatogênese; entre eles, as células intersticiais (de Leydig) produzem testosterona.",
      ),
    ],
    relacoes:
      "Epidídimo posterolateralmente; funículo espermático acima; septo do escroto medialmente.",
    vasos:
      "Artéria testicular (da aorta, nível L2); veias do plexo pampiniforme para a veia testicular (a direita drena na cava inferior, a esquerda na veia renal esquerda).",
    nervos:
      "Plexo testicular (T10); a dor visceral pode irradiar para a região umbilical.",
    clinica:
      "Torção testicular é emergência (dor súbita, testículo alto, reflexo cremastérico ausente). A linfa drena para os linfonodos lombares, não para os inguinais. Varicocele é mais comum à esquerda. Hidrocele: líquido na túnica vaginal.",
  },
  {
    ...S,
    id: "epididimo",
    nome: "Epidídimo",
    latim: "Epididymis",
    regiao: "Períneo (escroto)",
    grupo: "genitais-masculinos-internos",
    resumo: "Ducto enovelado onde os espermatozoides amadurecem e ficam armazenados.",
    descricao:
      "Fica na margem posterior do testículo. Recebe os ductos eferentes na cabeça; o ducto do epidídimo, com cerca de 6 m enovelados, forma o corpo e a cauda e continua como ducto deferente.",
    acidentes: [
      a(
        "parte",
        "Cabeça",
        "Sobre o polo superior do testículo; recebe os ductos eferentes.",
        "cabeca-epididimo",
      ),
      a("parte", "Corpo", "Ao longo da margem posterolateral."),
      a(
        "parte",
        "Cauda",
        "No polo inferior; continua-se com o ducto deferente.",
        "cauda-epididimo",
      ),
      a(
        "seio",
        "Seio do epidídimo",
        "Recesso da túnica vaginal entre o corpo do epidídimo e o testículo.",
      ),
    ],
    relacoes: "Posterolateral ao testículo, dentro da túnica vaginal.",
    vasos: "Artéria testicular e artéria do ducto deferente.",
    nervos: "Plexo testicular.",
    clinica:
      "Epididimite (ISTs em jovens, infecção urinária em idosos) melhora ao elevar o escroto (sinal de Prehn).",
  },
  {
    ...S,
    id: "ducto-deferente",
    nome: "Ducto deferente",
    latim: "Ductus deferens",
    regiao: "Pelve / Períneo",
    grupo: "genitais-masculinos-internos",
    resumo:
      "Ducto muscular de cerca de 45 cm que leva os espermatozoides do epidídimo ao ducto ejaculatório.",
    descricao:
      "Sobe no funículo espermático, atravessa o canal inguinal, contorna os vasos epigástricos inferiores, cruza acima do ureter na pelve e dilata-se na ampola, atrás da bexiga, antes de se unir ao ducto da glândula seminal.",
    acidentes: [
      a(
        "parte",
        "Parte escrotal e funicular",
        "No funículo espermático; palpável como um cordão firme.",
        "parte-funicular",
      ),
      a("parte", "Parte inguinal", "Atravessa o canal inguinal."),
      a(
        "parte",
        "Parte pélvica",
        "Na parede lateral da pelve, cruzando o ureter por cima.",
      ),
      a(
        "parte",
        "Ampola",
        "Dilatação final, atrás da bexiga, medial à glândula seminal.",
        "ampola-ducto",
      ),
      a(
        "camada",
        "Parede muscular",
        "Muito espessa (três camadas de músculo liso), responsável pela ejaculação.",
      ),
    ],
    relacoes:
      "No funículo, com artéria testicular, plexo pampiniforme, artéria do ducto e nervos.",
    vasos: "Artéria do ducto deferente (geralmente da vesical superior ou inferior).",
    nervos: "Plexo pélvico (simpático: emissão e ejaculação).",
    clinica:
      "Vasectomia: ligadura bilateral no escroto. Ausência congênita bilateral associa-se à fibrose cística.",
  },
  {
    ...S,
    id: "funiculo-espermatico",
    nome: "Funículo espermático",
    latim: "Funiculus spermaticus",
    regiao: "Períneo (escroto)",
    grupo: "genitais-masculinos-internos",
    referencia: "ducto-deferente",
    resumo:
      "Cordão que suspende o testículo e leva seus vasos, nervos e o ducto deferente.",
    descricao:
      "Começa no anel inguinal profundo e termina na margem posterior do testículo. É envolto por três fáscias, derivadas da parede abdominal: espermática externa (do oblíquo externo), cremastérica (do oblíquo interno) e espermática interna (da fáscia transversal).",
    acidentes: [
      a(
        "camada",
        "Conteúdo",
        "Ducto deferente, artérias testicular, do ducto e cremastérica, plexo pampiniforme, linfáticos, nervos (ramo genital do genitofemoral e fibras autônomas) e resto do processo vaginal.",
      ),
      a(
        "camada",
        "Músculo cremaster",
        "Eleva o testículo (reflexo cremastérico: L1–L2).",
      ),
    ],
    relacoes:
      "Atravessa o canal inguinal ao lado de onde surgem as hérnias inguinais indiretas.",
    vasos: "Artéria testicular e plexo pampiniforme.",
    nervos: "Ramo genital do nervo genitofemoral.",
    clinica:
      "Na torção testicular, o funículo gira e estrangula os vasos; a hérnia inguinal indireta desce dentro dele.",
  },
  {
    ...S,
    id: "glandula-seminal",
    nome: "Glândula seminal",
    latim: "Glandula vesiculosa",
    regiao: "Pelve",
    grupo: "genitais-masculinos-internos",
    resumo: "Glândula par, alongada, que produz a maior parte do líquido seminal.",
    descricao:
      "Mede cerca de 5 cm e fica entre o fundo da bexiga e o reto. É um tubo enovelado cujo ducto se une à ampola do ducto deferente para formar o ducto ejaculatório. A secreção é rica em frutose (energia dos espermatozoides) e proteínas de coagulação.",
    acidentes: [
      a(
        "parte",
        "Extremidade superior",
        "Coberta por peritônio, perto do ureter.",
        "extremidade-superior-gs",
      ),
      a("ostio", "Ducto excretor", "Une-se ao ducto deferente na base da próstata."),
    ],
    relacoes:
      "Anteriormente: fundo da bexiga. Posteriormente: reto (separada pela fáscia retoprostática).",
    vasos: "Artérias vesical inferior e retal média.",
    nervos: "Plexo hipogástrico inferior.",
    clinica:
      "Palpáveis no toque retal quando aumentadas; a invasão por câncer de próstata piora o prognóstico.",
  },
  {
    ...S,
    id: "ducto-ejaculatorio",
    nome: "Ducto ejaculatório",
    latim: "Ductus ejaculatorius",
    regiao: "Pelve",
    grupo: "genitais-masculinos-internos",
    referencia: "prostata",
    resumo:
      "Ducto curto, de cerca de 2 cm, formado pela união do ducto deferente com o da glândula seminal.",
    descricao:
      "Atravessa a próstata de cima para baixo e para a frente e se abre no colículo seminal da uretra prostática, ao lado do utrículo prostático.",
    relacoes: "Dentro da próstata, entre as zonas central e de transição.",
    vasos: "Artéria do ducto deferente e ramos prostáticos.",
    nervos: "Plexo prostático.",
    clinica:
      "Obstrução dos ductos ejaculatórios causa baixo volume de sêmen e infertilidade.",
  },
  {
    ...S,
    id: "prostata",
    nome: "Próstata",
    latim: "Prostata",
    regiao: "Pelve",
    grupo: "genitais-masculinos-internos",
    resumo:
      "Glândula exócrina do tamanho de uma noz que envolve a uretra logo abaixo da bexiga.",
    descricao:
      "Tem cerca de 3 × 4 × 2 cm e 20 g. A secreção, levemente ácida, tem antígeno prostático específico (PSA) e enzimas que liquefazem o sêmen. Divide-se em zonas periférica, central e de transição e no estroma fibromuscular anterior.",
    acidentes: [
      a("parte", "Base", "Superior, junto ao colo da bexiga.", "base-prostata"),
      a(
        "parte",
        "Ápice",
        "Inferior, sobre o esfíncter externo da uretra.",
        "apice-prostata",
      ),
      a(
        "fossa",
        "Face posterior",
        "Plana, com o sulco mediano; palpável no toque retal.",
        "face-posterior-prostata",
      ),
      a(
        "fossa",
        "Faces anterior e inferolaterais",
        "Voltadas para a sínfise púbica e o levantador do ânus.",
      ),
      a(
        "camada",
        "Zona periférica",
        "Posterior e lateral; origem de cerca de 70% dos carcinomas.",
      ),
      a(
        "camada",
        "Zona de transição",
        "Ao redor da uretra prostática; sede da hiperplasia benigna.",
      ),
      a("camada", "Zona central", "Envolve os ductos ejaculatórios."),
      a(
        "camada",
        "Utrículo prostático",
        "Pequeno saco cego no colículo seminal, resto embrionário homólogo do útero e da vagina.",
      ),
    ],
    relacoes:
      "Reto atrás (palpável no toque retal); sínfise púbica e plexo venoso prostático à frente; levantador do ânus dos lados.",
    vasos:
      "Artérias vesical inferior, pudenda interna e retal média; plexo venoso prostático, ligado ao plexo vertebral (metástases ósseas na coluna).",
    nervos:
      "Plexo prostático; feixes neurovasculares posterolaterais com os nervos cavernosos (ereção).",
    clinica:
      "Hiperplasia benigna (zona de transição) causa jato fraco e retenção. Câncer da zona periférica é palpável no toque retal. A prostatectomia pode lesar os nervos cavernosos (disfunção erétil).",
  },
  {
    ...S,
    id: "glandulas-bulbouretrais",
    nome: "Glândulas bulbouretrais",
    latim: "Glandulae bulbourethrales",
    regiao: "Períneo",
    grupo: "genitais-masculinos-internos",
    referencia: "corpo-esponjoso",
    resumo:
      "Duas glândulas do tamanho de uma ervilha que lubrificam a uretra antes da ejaculação.",
    descricao:
      "Ficam no espaço profundo do períneo, ao lado da uretra membranácea; seus ductos atravessam a membrana do períneo e se abrem na parte esponjosa da uretra, no bulbo.",
    relacoes: "Dentro do esfíncter externo da uretra, acima do bulbo do pênis.",
    vasos: "Artéria do bulbo do pênis.",
    nervos: "Nervo pudendo e plexo pélvico.",
    clinica: "Homólogas das glândulas vestibulares maiores (de Bartholin) da mulher.",
  },

  /* ---------------- genitais externos ---------------- */
  {
    ...S,
    id: "penis",
    nome: "Pênis",
    latim: "Penis",
    regiao: "Períneo",
    tipo: "grupo",
    grupo: "genitais-masculinos-externos",
    resumo: "Órgão copulador, atravessado pela uretra, formado por três corpos eréteis.",
    descricao:
      "Dois corpos cavernosos (dorsais) e o corpo esponjoso (ventral, envolve a uretra), que se dilata no bulbo e na glande. Todos são envoltos pela túnica albugínea e pela fáscia profunda (de Buck).",
    pontos: [
      "Raiz (ramos e bulbo), corpo e glande",
      "Túnica albugínea",
      "Fáscia profunda (de Buck)",
      "Prepúcio e frênulo",
    ],
    relacoes: "Raiz fixada aos ramos do ísquio e do púbis e à membrana do períneo.",
    vasos:
      "Artérias dorsais, profundas (cavernosas) e do bulbo (da pudenda interna); veia dorsal profunda para o plexo prostático.",
    nervos:
      "Nervo dorsal do pênis (pudendo: sensibilidade); nervos cavernosos (parassimpático S2–S4: ereção); simpático (ejaculação).",
    clinica:
      "Doença de Peyronie, priapismo e fratura de pênis (ruptura da túnica albugínea dos corpos cavernosos).",
  },
  {
    ...S,
    id: "corpos-cavernosos",
    nome: "Corpos cavernosos do pênis",
    latim: "Corpora cavernosa penis",
    regiao: "Períneo",
    grupo: "penis",
    resumo: "Dois cilindros eréteis dorsais, responsáveis pela rigidez da ereção.",
    descricao:
      "Separam-se atrás nos ramos do pênis, presos aos ramos do ísquio e do púbis e cobertos pelos músculos isquiocavernosos. Na frente se unem, separados só por um septo incompleto, e terminam sob a glande.",
    acidentes: [
      a(
        "parte",
        "Ramos do pênis",
        "Partes posteriores, divergentes, presas ao arco púbico.",
        "ramo-do-penis",
      ),
      a(
        "camada",
        "Túnica albugínea",
        "Muito espessa; na ereção comprime as veias e mantém o sangue retido.",
      ),
      a(
        "camada",
        "Artéria profunda (cavernosa)",
        "No centro de cada corpo; suas artérias helicinas enchem os espaços cavernosos.",
      ),
    ],
    relacoes: "Dorsalmente, a veia dorsal profunda, as artérias e os nervos dorsais.",
    vasos: "Artérias profundas do pênis.",
    nervos: "Nervos cavernosos.",
    clinica:
      "Medicamentos para disfunção erétil relaxam o músculo liso dos espaços cavernosos.",
  },
  {
    ...S,
    id: "corpo-esponjoso",
    nome: "Corpo esponjoso do pênis",
    latim: "Corpus spongiosum penis",
    regiao: "Períneo",
    grupo: "penis",
    resumo:
      "Corpo erétil ventral que envolve a uretra; começa no bulbo e termina na glande.",
    descricao:
      "Fica no sulco inferior entre os corpos cavernosos. Sua túnica albugínea é fina, o que mantém a uretra aberta durante a ereção.",
    acidentes: [
      a(
        "parte",
        "Bulbo do pênis",
        "Parte posterior dilatada, presa à membrana do períneo e coberta pelo bulboesponjoso.",
        "bulbo-do-penis",
      ),
      a("camada", "Uretra esponjosa", "Atravessa todo o corpo esponjoso."),
    ],
    relacoes: "Entre os ramos do pênis, no espaço superficial do períneo.",
    vasos: "Artéria do bulbo do pênis e artérias uretrais.",
    nervos: "Nervos cavernosos e pudendo.",
    clinica: "Queda a cavaleiro pode romper o bulbo e a uretra esponjosa.",
  },
  {
    ...S,
    id: "glande-do-penis",
    nome: "Glande do pênis",
    latim: "Glans penis",
    regiao: "Períneo",
    grupo: "penis",
    resumo: "Expansão distal do corpo esponjoso, cobre as pontas dos corpos cavernosos.",
    descricao:
      "Muito inervada. Sua margem saliente é a coroa da glande; o colo a separa do corpo do pênis. Coberta pelo prepúcio, preso por baixo pelo frênulo.",
    acidentes: [
      a(
        "linha",
        "Coroa da glande",
        "Margem saliente na base da glande.",
        "coroa-da-glande",
      ),
      a("ostio", "Óstio externo da uretra", "Na ponta da glande.", "ostio-glande"),
      a(
        "camada",
        "Prepúcio e frênulo",
        "Prega de pele que cobre a glande e sua ligação ventral.",
      ),
    ],
    relacoes: "Contém a fossa navicular da uretra.",
    vasos: "Artérias dorsais do pênis.",
    nervos: "Nervo dorsal do pênis (pudendo).",
    clinica:
      "Fimose (prepúcio que não retrai) e parafimose; hipospádia quando o óstio uretral se abre na face ventral.",
  },
  {
    ...S,
    id: "escroto",
    nome: "Escroto",
    latim: "Scrotum",
    regiao: "Períneo (escroto)",
    grupo: "genitais-masculinos-externos",
    referencia: "testiculo",
    resumo: "Bolsa de pele e músculo que aloja os testículos e regula sua temperatura.",
    descricao:
      "Dividido pela rafe e por um septo em dois compartimentos. A camada de músculo liso (túnica dartos) enruga a pele no frio; junto com o cremaster, aproxima os testículos do corpo.",
    acidentes: [
      a(
        "camada",
        "Pele e túnica dartos",
        "Pele fina, pigmentada; dartos é músculo liso sem gordura.",
      ),
      a(
        "linha",
        "Rafe do escroto",
        "Linha mediana, continua com a rafe do pênis e do períneo.",
      ),
      a("camada", "Septo do escroto", "Separa os dois testículos."),
    ],
    relacoes: "Contém os testículos, epidídimos e a parte inferior dos funículos.",
    vasos: "Artérias pudendas externas e escrotais posteriores (da pudenda interna).",
    nervos:
      "Ilioinguinal e genitofemoral (frente); pudendo e cutâneo femoral posterior (trás).",
    clinica:
      "A linfa do escroto (diferente da do testículo) drena para os linfonodos inguinais superficiais.",
  },
];
