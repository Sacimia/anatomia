// Crânio: neurocrânio, viscerocrânio, mandíbula e hioide.

import { a } from "./util";

export default [
  {
    id: "osso-frontal",
    nome: "Osso frontal",
    latim: "Os frontale",
    regiao: "Cabeça",
    grupo: "cranio",
    resumo:
      "Osso ímpar que forma a fronte, o teto das órbitas e a parte anterior da fossa anterior do crânio.",
    descricao:
      "Osso plano e pneumático com parte escamosa (fronte), duas partes orbitais (teto das órbitas) e parte nasal. Articula-se com os parietais (sutura coronal), esfenoide, etmoide, nasais, maxilas, lacrimais e zigomáticos. Contém o seio frontal, que drena para o meato nasal médio.",
    acidentes: [
      a(
        "tuberosidade",
        "Túber frontal",
        "Saliência de cada lado da fronte; centro de ossificação.",
        "tuber-frontal",
      ),
      a(
        "tuberosidade",
        "Glabela",
        "Área lisa entre os arcos superciliares; ponto craniométrico.",
        "glabela",
      ),
      a(
        "tuberosidade",
        "Arcos superciliares",
        "Elevações acima das margens supraorbitais, mais marcadas no homem.",
      ),
      a("linha", "Margem supraorbital", "Limite superior da abertura da órbita."),
      a(
        "linha",
        "Linha temporal",
        "Continua-se com as linhas temporais do parietal; fixa a fáscia temporal.",
      ),
      a(
        "incisura",
        "Incisura (ou forame) supraorbital",
        "Passagem do nervo e vasos supraorbitais.",
        "incisura-supraorbital",
      ),
      a(
        "incisura",
        "Incisura (ou forame) frontal",
        "Medial à supraorbital; passagem do nervo supratroclear.",
      ),
      a(
        "incisura",
        "Incisura etmoidal",
        "Espaço entre as partes orbitais, ocupado pela lâmina cribriforme do etmoide.",
      ),
      a(
        "processo",
        "Processo zigomático",
        "Articula-se com o osso zigomático na parede lateral da órbita.",
        "processo-zigomatico-frontal",
      ),
      a("processo", "Espinha nasal", "Projeção mediana que sustenta os ossos nasais."),
      a(
        "fossa",
        "Fossa da glândula lacrimal",
        "Depressão anterolateral no teto da órbita.",
      ),
      a("fossa", "Fóvea troclear", "Fixação da tróclea do músculo oblíquo superior."),
      a("sulco", "Sulco do seio sagital superior", "Na face interna, na linha mediana."),
      a(
        "linha",
        "Crista frontal",
        "Crista mediana interna; fixação da foice do cérebro.",
      ),
      a(
        "forame",
        "Forame cego",
        "Anterior à crista etmoidal; pode conter veia emissária na criança.",
      ),
      a(
        "seio",
        "Seio frontal",
        "Seio paranasal par; drena pelo ducto frontonasal no meato médio.",
      ),
    ],
    relacoes:
      "Posteriormente, lobos frontais do cérebro; inferiormente, conteúdo da órbita e cavidade nasal.",
    vasos:
      "Artérias supraorbital e supratroclear (da oftálmica) e ramos da meníngea média.",
    nervos: "Pele suprajacente: nervos supraorbital e supratroclear (V1).",
    clinica:
      "Fraturas do seio frontal podem comprometer o ducto frontonasal e a dura-máter (fístula liquórica). Sutura metópica persistente pode ser confundida com fratura.",
  },
  {
    id: "osso-parietal",
    nome: "Osso parietal",
    latim: "Os parietale",
    regiao: "Cabeça",
    grupo: "cranio",
    resumo:
      "Par de ossos que forma a maior parte do teto e das paredes laterais da calvária.",
    descricao:
      "Ossos quadriláteros e convexos, com quatro margens (sagital, frontal, occipital e escamosa) e quatro ângulos (frontal, esfenoidal, occipital e mastóideo). Unem-se pela sutura sagital.",
    acidentes: [
      a(
        "tuberosidade",
        "Túber parietal",
        "Ponto mais convexo; centro de ossificação.",
        "tuber-parietal",
      ),
      a(
        "linha",
        "Linhas temporais superior e inferior",
        "Fixação da fáscia temporal (superior) e do músculo temporal (inferior).",
      ),
      a(
        "forame",
        "Forame parietal",
        "Perto da margem sagital; passagem de veia emissária.",
      ),
      a("sulco", "Sulcos arteriais", "Face interna; ramos da artéria meníngea média."),
      a(
        "sulco",
        "Sulco do seio sagital superior",
        "Ao longo da margem sagital, face interna.",
      ),
      a("sulco", "Sulco do seio sigmoide", "No ângulo mastóideo, face interna."),
      a(
        "fossa",
        "Fovéolas granulares",
        "Depressões das granulações aracnóideas junto ao seio sagital.",
      ),
      a(
        "tuberosidade",
        "Bregma",
        "Encontro das suturas sagital e coronal (fontanela anterior no recém-nascido).",
        "bregma",
      ),
      a(
        "tuberosidade",
        "Lambda",
        "Encontro das suturas sagital e lambdóidea (fontanela posterior).",
        "lambda",
      ),
    ],
    relacoes:
      "Internamente, dura-máter, ramos da artéria meníngea média e lobos parietais.",
    vasos: "Ramos da artéria meníngea média e artérias temporais superficiais.",
    nervos: "Pele: nervos auriculotemporal (V3), occipital maior e supraorbital.",
    clinica:
      "No ptério (junção de frontal, parietal, temporal e esfenoide) o osso é fino e cobre o ramo anterior da artéria meníngea média; fraturas aí causam hematoma extradural.",
  },
  {
    id: "osso-temporal",
    nome: "Osso temporal",
    latim: "Os temporale",
    regiao: "Cabeça",
    grupo: "cranio",
    resumo:
      "Osso par e complexo que abriga os órgãos da audição e do equilíbrio e articula-se com a mandíbula.",
    descricao:
      "Formado pelas partes escamosa, timpânica, petrosa (com o processo mastoide) e pelo processo estiloide. A parte petrosa contém a orelha média e interna e separa as fossas média e posterior do crânio.",
    acidentes: [
      a(
        "processo",
        "Processo mastoide",
        "Fixação do esternocleidomastóideo, esplênio e longuíssimo da cabeça; contém as células mastóideas.",
        "processo-mastoide",
      ),
      a(
        "processo",
        "Processo estiloide",
        "Fixação dos músculos estiloglosso, estilo-hióideo e estilofaríngeo e dos ligamentos estilo-hióideo e estilomandibular.",
        "processo-estiloide",
      ),
      a(
        "processo",
        "Processo zigomático",
        "Une-se ao osso zigomático formando o arco zigomático.",
        "processo-zigomatico-temporal",
      ),
      a(
        "tuberosidade",
        "Tubérculo articular (eminência articular)",
        "Anterior à fossa mandibular; o côndilo desliza sobre ele ao abrir a boca.",
      ),
      a(
        "fossa",
        "Fossa mandibular",
        "Recebe o côndilo da mandíbula na ATM.",
        "fossa-mandibular",
      ),
      a(
        "forame",
        "Meato acústico externo",
        "Canal da orelha externa, limitado pela parte timpânica.",
        "meato-acustico-externo",
      ),
      a(
        "forame",
        "Meato acústico interno",
        "Face posterior da parte petrosa; nervos facial (VII) e vestibulococlear (VIII) e artéria do labirinto.",
      ),
      a(
        "forame",
        "Forame estilomastóideo",
        "Entre os processos estiloide e mastoide; saída do nervo facial.",
      ),
      a(
        "forame",
        "Canal carótico",
        "Atravessa a parte petrosa; artéria carótida interna e plexo simpático.",
      ),
      a(
        "forame",
        "Forame mastóideo",
        "Posterior ao processo mastoide; veia emissária mastóidea.",
      ),
      a(
        "fossa",
        "Fossa jugular",
        "Aloja o bulbo superior da veia jugular interna; com o occipital forma o forame jugular.",
      ),
      a(
        "incisura",
        "Incisura mastóidea",
        "Medial ao processo mastoide; origem do ventre posterior do digástrico.",
      ),
      a("forame", "Fissura petrotimpânica", "Passagem do nervo corda do tímpano."),
      a(
        "tuberosidade",
        "Eminência arqueada",
        "Face superior da parte petrosa; relevo do canal semicircular anterior.",
      ),
      a(
        "linha",
        "Margem superior da parte petrosa",
        "Fixa o tentório do cerebelo; sulco do seio petroso superior.",
      ),
      a("sulco", "Sulco do seio sigmoide", "Face interna da parte mastóidea."),
      a(
        "seio",
        "Cavidade timpânica e células mastóideas",
        "Orelha média, comunicada à faringe pela tuba auditiva.",
      ),
    ],
    relacoes:
      "Lobo temporal (fossa média), cerebelo e seio sigmoide (fossa posterior), articulação temporomandibular.",
    vasos:
      "Artérias temporal superficial, auricular posterior, meníngea média e estilomastóidea.",
    nervos: "Atravessado pelos nervos facial e vestibulococlear.",
    clinica:
      "Fraturas da parte petrosa podem causar otorreia liquórica, perda auditiva, paralisia facial e equimose retroauricular (sinal de Battle). Mastoidite pode levar a trombose do seio sigmoide.",
  },
  {
    id: "osso-occipital",
    nome: "Osso occipital",
    latim: "Os occipitale",
    regiao: "Cabeça",
    grupo: "cranio",
    resumo:
      "Osso ímpar da parte posterior e inferior do crânio, perfurado pelo forame magno.",
    descricao:
      "Formado pela escama occipital, pelas partes laterais (com os côndilos) e pela parte basilar (clivo). Articula-se com o atlas pelos côndilos (articulação atlanto-occipital: flexão-extensão da cabeça).",
    acidentes: [
      a(
        "forame",
        "Forame magno",
        "Passagem do bulbo/medula, meninges, artérias vertebrais e espinais e raízes espinais do nervo acessório.",
        "forame-magno",
      ),
      a(
        "articular",
        "Côndilos occipitais",
        "Articulam-se com as faces articulares superiores do atlas.",
        "condilo-occipital",
      ),
      a(
        "forame",
        "Canal do nervo hipoglosso",
        "Acima de cada côndilo; passagem do nervo hipoglosso (XII).",
      ),
      a("forame", "Canal condilar", "Atrás do côndilo; veia emissária condilar."),
      a(
        "incisura",
        "Incisura jugular",
        "Forma, com o temporal, o forame jugular (NC IX, X, XI e veia jugular interna).",
      ),
      a(
        "tuberosidade",
        "Protuberância occipital externa (ínio)",
        "Palpável na nuca; fixação do ligamento nucal e do trapézio.",
        "protuberancia-occipital-externa",
      ),
      a(
        "linha",
        "Linhas nucais suprema, superior e inferior",
        "Fixação de trapézio, esternocleidomastóideo, esplênio, semiespinal e músculos suboccipitais.",
      ),
      a(
        "linha",
        "Crista occipital externa",
        "Do ínio ao forame magno; fixa o ligamento nucal.",
      ),
      a(
        "tuberosidade",
        "Protuberância occipital interna",
        "Na confluência dos seios venosos.",
      ),
      a(
        "sulco",
        "Sulcos dos seios transversos e sagital superior",
        "Face interna, formando a eminência cruciforme.",
      ),
      a(
        "fossa",
        "Fossas cerebrais e cerebelares",
        "Alojam os lobos occipitais e os hemisférios cerebelares.",
      ),
      a("linha", "Clivo", "Face superior da parte basilar; sustenta ponte e bulbo."),
      a(
        "tuberosidade",
        "Tubérculo faríngeo",
        "Face inferior da parte basilar; fixação da rafe da faringe.",
      ),
    ],
    relacoes:
      "Bulbo e artérias vertebrais passam pelo forame magno; cerebelo e lobos occipitais repousam em suas fossas.",
    vasos: "Artéria occipital e ramos meníngeos das artérias vertebrais.",
    nervos: "Pele: nervos occipital maior (C2) e occipital menor.",
    clinica:
      "Malformação de Chiari: herniação das tonsilas cerebelares pelo forame magno. Fraturas do côndilo occipital podem lesar o nervo hipoglosso. Craniometria usa o ínio e o opístio.",
  },
  {
    id: "osso-esfenoide",
    nome: "Osso esfenoide",
    latim: "Os sphenoidale",
    regiao: "Cabeça",
    grupo: "cranio",
    resumo: "Osso ímpar em forma de borboleta, no centro da base do crânio.",
    descricao:
      "Composto por corpo (com o seio esfenoidal e a sela turca), asas menores, asas maiores e processos pterigoides. Articula-se com todos os ossos do neurocrânio e é atravessado por vários nervos cranianos.",
    acidentes: [
      a(
        "fossa",
        "Sela turca e fossa hipofisial",
        "Aloja a hipófise; limitada pelos tubérculo e dorso da sela.",
      ),
      a(
        "processo",
        "Processos clinoides anteriores e posteriores",
        "Fixação do diafragma da sela e do tentório.",
      ),
      a(
        "forame",
        "Canal óptico",
        "Entre corpo e asa menor; nervo óptico (II) e artéria oftálmica.",
      ),
      a(
        "forame",
        "Fissura orbital superior",
        "Entre asas maior e menor; NC III, IV, V1 (lacrimal, frontal, nasociliar), VI e veias oftálmicas.",
      ),
      a("forame", "Forame redondo", "Nervo maxilar (V2) para a fossa pterigopalatina."),
      a(
        "forame",
        "Forame oval",
        "Nervo mandibular (V3), artéria meníngea acessória e nervo petroso menor.",
      ),
      a(
        "forame",
        "Forame espinhoso",
        "Artéria e veias meníngeas médias e ramo meníngeo do V3.",
      ),
      a(
        "forame",
        "Canal pterigóideo",
        "Na base do processo pterigoide; nervo e artéria do canal pterigóideo.",
      ),
      a(
        "processo",
        "Processo pterigoide (lâminas medial e lateral)",
        "Origem dos músculos pterigóideos; o hâmulo da lâmina medial guia o tensor do véu palatino.",
        "processo-pterigoide",
      ),
      a(
        "fossa",
        "Asa maior: faces cerebral, temporal, infratemporal e orbital",
        "Forma parte da fossa média do crânio e da parede lateral da órbita.",
        "asa-maior",
      ),
      a("processo", "Espinha do esfenoide", "Fixação do ligamento esfenomandibular."),
      a(
        "linha",
        "Crista infratemporal",
        "Separa as faces temporal e infratemporal da asa maior.",
      ),
      a(
        "seio",
        "Seio esfenoidal",
        "Drena para o recesso esfenoetmoidal; relação íntima com a hipófise e os seios cavernosos.",
      ),
    ],
    relacoes:
      "Hipófise acima do corpo; seios cavernosos lateralmente; quiasma óptico anterossuperior.",
    vasos: "Ramos da artéria maxilar e meníngea média.",
    nervos:
      "Mucosa do seio: nervos etmoidal posterior e ramos orbitais do gânglio pterigopalatino.",
    clinica:
      "Acesso transesfenoidal à hipófise atravessa o seio esfenoidal. Tumores hipofisários comprimem o quiasma (hemianopsia bitemporal). Lesões da fissura orbital superior causam oftalmoplegia.",
  },
  {
    id: "osso-etmoide",
    nome: "Osso etmoide",
    latim: "Os ethmoidale",
    regiao: "Cabeça",
    grupo: "cranio",
    resumo:
      "Osso ímpar e leve entre as órbitas, que forma parte do teto e das paredes da cavidade nasal.",
    descricao:
      "Formado pela lâmina cribriforme, lâmina perpendicular e dois labirintos com células etmoidais. Os labirintos originam as conchas nasais superior e média.",
    acidentes: [
      a(
        "forame",
        "Lâmina cribriforme e seus forames",
        "Passagem dos filamentos do nervo olfatório (I).",
      ),
      a(
        "processo",
        "Crista etmoidal (crista galli)",
        "Fixação anterior da foice do cérebro.",
      ),
      a("linha", "Lâmina perpendicular", "Parte superior do septo nasal ósseo."),
      a("fossa", "Lâmina orbital (papirácea)", "Parede medial da órbita, muito fina."),
      a(
        "processo",
        "Conchas nasais superior e média",
        "Delimitam os meatos nasais superior e médio.",
      ),
      a(
        "tuberosidade",
        "Bolha etmoidal",
        "Saliência das células etmoidais médias no meato médio.",
      ),
      a(
        "processo",
        "Processo uncinado",
        "Delimita o hiato semilunar, onde drenam seios maxilar e frontal.",
      ),
      a("forame", "Forames etmoidais anterior e posterior", "Nervos e vasos etmoidais."),
      a("seio", "Células etmoidais anteriores, médias e posteriores", "Seios etmoidais."),
    ],
    relacoes: "Bulbos olfatórios acima; órbitas lateralmente; cavidade nasal abaixo.",
    vasos: "Artérias etmoidais anterior e posterior (da oftálmica).",
    nervos: "Nervos etmoidais (do nasociliar, V1); nervo olfatório.",
    clinica:
      "Fraturas da lâmina cribriforme causam anosmia e rinorreia liquórica. Etmoidite pode atravessar a lâmina papirácea (celulite orbitária).",
  },
  {
    id: "maxila",
    nome: "Maxila",
    latim: "Maxilla",
    regiao: "Cabeça",
    grupo: "cranio",
    resumo:
      "Osso par que forma a maior parte da face média e sustenta os dentes superiores.",
    descricao:
      "As duas maxilas formam a arcada dentária superior, a maior parte do palato duro, o assoalho das órbitas e paredes da cavidade nasal. O corpo contém o seio maxilar.",
    acidentes: [
      a(
        "processo",
        "Processo frontal",
        "Sobe até o frontal; forma a margem medial da órbita.",
        "processo-frontal-maxila",
      ),
      a("processo", "Processo zigomático", "Articula-se com o osso zigomático."),
      a("processo", "Processo palatino", "Forma dois terços anteriores do palato duro."),
      a("processo", "Processo alveolar", "Contém os alvéolos dos dentes superiores."),
      a(
        "processo",
        "Espinha nasal anterior",
        "Projeção mediana na margem da abertura piriforme.",
        "espinha-nasal-anterior",
      ),
      a(
        "forame",
        "Forame infraorbital",
        "Saída do nervo e vasos infraorbitais.",
        "forame-infraorbital",
      ),
      a(
        "sulco",
        "Sulco e canal infraorbital",
        "No assoalho da órbita; conduz o nervo infraorbital.",
      ),
      a(
        "forame",
        "Canal incisivo",
        "Atrás dos incisivos; nervo nasopalatino e artéria esfenopalatina.",
      ),
      a(
        "forame",
        "Forames alveolares",
        "No túber; nervos alveolares superiores posteriores.",
      ),
      a(
        "tuberosidade",
        "Túber da maxila",
        "Saliência posterior do corpo.",
        "tuber-maxila",
      ),
      a(
        "fossa",
        "Fossa canina",
        "Abaixo do forame infraorbital; origem do levantador do ângulo da boca.",
      ),
      a("fossa", "Face orbital", "Maior parte do assoalho da órbita."),
      a("incisura", "Incisura nasal", "Margem da abertura piriforme."),
      a(
        "seio",
        "Seio maxilar e hiato maxilar",
        "Maior seio paranasal; drena no meato médio.",
      ),
    ],
    relacoes:
      "Órbita acima, cavidade nasal medialmente, cavidade oral abaixo, fossa pterigopalatina atrás.",
    vasos: "Artéria maxilar (ramos alveolares superiores, infraorbital, palatina maior).",
    nervos: "Nervo maxilar (V2): nervos alveolares superiores e infraorbital.",
    clinica:
      "Fraturas de Le Fort (I, II, III). Raízes dos molares superiores podem projetar-se no seio maxilar (comunicação buco-sinusal após extração). Fratura do assoalho da órbita ('blow-out').",
  },
  {
    id: "osso-zigomatico",
    nome: "Osso zigomático",
    latim: "Os zygomaticum",
    regiao: "Cabeça",
    grupo: "cranio",
    resumo:
      "Osso par da maçã do rosto, que forma a proeminência malar e parte da parede lateral da órbita.",
    descricao:
      "Articula-se com frontal, esfenoide, temporal e maxila. Com o processo zigomático do temporal forma o arco zigomático.",
    acidentes: [
      a(
        "processo",
        "Processo frontal",
        "Articula-se com o frontal na margem lateral da órbita.",
        "processo-frontal-zigomatico",
      ),
      a(
        "processo",
        "Processo temporal",
        "Forma a parte anterior do arco zigomático.",
        "processo-temporal-zigomatico",
      ),
      a("forame", "Forame zigomaticofacial", "Nervo zigomaticofacial (V2)."),
      a("forame", "Forame zigomaticotemporal", "Nervo zigomaticotemporal (V2)."),
      a(
        "forame",
        "Forame zigomático-orbital",
        "Na face orbital; entrada do nervo zigomático.",
      ),
      a("tuberosidade", "Tubérculo marginal", "Fixação da fáscia temporal."),
      a(
        "tuberosidade",
        "Tubérculo orbital (de Whitnall)",
        "Fixação do ligamento palpebral lateral.",
      ),
    ],
    relacoes: "Origem do masseter (margem inferior) e dos músculos zigomáticos.",
    vasos: "Ramos das artérias facial, infraorbital e temporal superficial.",
    nervos: "Nervos zigomaticofacial e zigomaticotemporal (V2).",
    clinica:
      "Fratura do complexo zigomático: afundamento malar, diplopia e parestesia infraorbital.",
  },
  {
    id: "osso-nasal",
    nome: "Osso nasal",
    latim: "Os nasale",
    regiao: "Cabeça",
    grupo: "cranio",
    resumo: "Pequenos ossos pares que formam o dorso do nariz.",
    descricao:
      "Articulam-se entre si, com o frontal e com os processos frontais das maxilas.",
    acidentes: [
      a(
        "tuberosidade",
        "Násio",
        "Junção frontonasal na linha mediana (ponto craniométrico).",
      ),
      a("forame", "Forame nasal", "Veia emissária pequena."),
      a(
        "sulco",
        "Sulco etmoidal",
        "Face interna; ramo nasal externo do nervo etmoidal anterior.",
      ),
    ],
    relacoes: "Cartilagens laterais do nariz abaixo; septo nasal atrás.",
    vasos: "Artéria etmoidal anterior e ramos da facial.",
    nervos: "Ramo nasal externo do nervo etmoidal anterior.",
    clinica: "É o osso da face mais fraturado; avaliar hematoma de septo.",
  },
  {
    id: "osso-lacrimal",
    nome: "Osso lacrimal",
    latim: "Os lacrimale",
    regiao: "Cabeça",
    grupo: "cranio",
    resumo: "O menor osso da face, na parede medial da órbita.",
    descricao:
      "Lâmina fina que, com o processo frontal da maxila, forma a fossa do saco lacrimal.",
    acidentes: [
      a(
        "linha",
        "Crista lacrimal posterior",
        "Fixação da parte lacrimal do orbicular do olho.",
      ),
      a(
        "fossa",
        "Fossa do saco lacrimal",
        "Com a maxila; continua-se com o canal lacrimonasal.",
      ),
      a(
        "processo",
        "Hâmulo lacrimal",
        "Contorna a abertura superior do canal lacrimonasal.",
      ),
    ],
    relacoes: "Saco lacrimal à frente; células etmoidais medialmente.",
    vasos: "Artéria dorsal do nariz e ramos da infraorbital.",
    nervos: "Sem inervação própria relevante.",
    clinica: "Referência na dacriocistorrinostomia (obstrução do ducto lacrimonasal).",
  },
  {
    id: "osso-palatino",
    nome: "Osso palatino",
    latim: "Os palatinum",
    regiao: "Cabeça",
    grupo: "cranio",
    resumo: "Osso par em forma de L que forma a parte posterior do palato duro.",
    descricao:
      "Tem lâmina horizontal (terço posterior do palato), lâmina perpendicular (parede lateral da cavidade nasal) e processos orbital, esfenoidal e piramidal.",
    acidentes: [
      a("forame", "Forame palatino maior", "Nervo e vasos palatinos maiores."),
      a(
        "forame",
        "Forames palatinos menores",
        "Nervos e vasos palatinos menores (palato mole).",
      ),
      a("processo", "Espinha nasal posterior", "Fixação da úvula (músculo da úvula)."),
      a("processo", "Processo piramidal", "Encaixa-se entre as lâminas pterigóideas."),
      a(
        "incisura",
        "Incisura esfenopalatina",
        "Forma o forame esfenopalatino com o esfenoide.",
      ),
      a("linha", "Crista conchal", "Fixa a concha nasal inferior."),
    ],
    relacoes: "Fossa pterigopalatina lateralmente à lâmina perpendicular.",
    vasos: "Artérias palatinas maior e menores.",
    nervos: "Nervos palatinos maior e menores (V2).",
    clinica: "Fissura palatina; bloqueio anestésico no forame palatino maior.",
  },
  {
    id: "vomer",
    nome: "Vômer",
    latim: "Vomer",
    regiao: "Cabeça",
    grupo: "cranio",
    resumo:
      "Osso ímpar, fino e em forma de relha de arado, que forma a parte posteroinferior do septo nasal.",
    descricao:
      "Lâmina óssea quadrilátera na linha mediana. Articula-se com seis ossos (esfenoide, etmoide, duas maxilas e dois palatinos) e com a cartilagem do septo nasal. Ossifica-se a partir de dois centros, um de cada lado, que se fundem ao longo da margem inferior; por isso a margem superior é dividida em duas asas.",
    acidentes: [
      a(
        "processo",
        "Asas do vômer",
        "Na margem superior; abraçam o rostro do esfenoide e tocam os processos vaginais da lâmina medial do pterigoide.",
        "asas-do-vomer",
      ),
      a(
        "linha",
        "Margem posterior",
        "Livre, côncava e espessa; separa os dois cóanos (aberturas nasais posteriores).",
        "margem-posterior-vomer",
      ),
      a(
        "linha",
        "Margem anterior",
        "A parte superior une-se à lâmina perpendicular do etmoide; a inferior, à cartilagem do septo nasal.",
        "margem-anterior-vomer",
      ),
      a(
        "linha",
        "Margem inferior",
        "Articula-se com a crista nasal formada pelas maxilas e pelos palatinos.",
      ),
      a(
        "fossa",
        "Faces laterais",
        "Formam a parede medial de cada cavidade nasal, cobertas por mucosa respiratória.",
      ),
      a(
        "sulco",
        "Sulco vomeriano",
        "Oblíquo em cada face lateral; aloja o nervo e os vasos nasopalatinos a caminho do canal incisivo.",
      ),
      a(
        "forame",
        "Canal vomerovaginal",
        "Entre a asa do vômer e o processo vaginal do esfenoide; passagem de ramos faríngeos.",
      ),
    ],
    relacoes:
      "Septo nasal = lâmina perpendicular do etmoide (posterossuperior) + vômer (posteroinferior) + cartilagem do septo (anterior). Nos cóanos, a margem posterior marca a linha mediana vista pela nasofaringe.",
    vasos: "Ramos septais da artéria esfenopalatina e da artéria etmoidal anterior.",
    nervos: "Nervo nasopalatino (V2), no sulco vomeriano.",
    clinica:
      "Desvios de septo frequentemente envolvem a junção vômer-cartilagem e podem causar obstrução nasal. Esporões do vômer. Na atresia coanal, a margem posterior e a placa óssea fecham o cóano. A cartilagem do septo e o vômer servem de enxerto em cirurgias nasais.",
  },
  {
    id: "concha-nasal-inferior",
    nome: "Concha nasal inferior",
    latim: "Concha nasalis inferior",
    regiao: "Cabeça",
    grupo: "cranio",
    resumo: "Osso independente e par na parede lateral da cavidade nasal.",
    descricao:
      "Lâmina curva que delimita o meato nasal inferior, onde desemboca o ducto lacrimonasal.",
    acidentes: [
      a(
        "processo",
        "Processo lacrimal",
        "Articula-se com o lacrimal; completa o canal lacrimonasal.",
      ),
      a("processo", "Processo maxilar", "Fecha parcialmente o hiato maxilar."),
      a("processo", "Processo etmoidal", "Articula-se com o processo uncinado."),
    ],
    relacoes: "Coberta por mucosa com tecido erétil.",
    vasos: "Ramos da artéria esfenopalatina.",
    nervos: "Ramos nasais posteroinferiores (V2).",
    clinica: "Hipertrofia das conchas causa obstrução nasal (turbinoplastia).",
  },
  {
    id: "mandibula",
    nome: "Mandíbula",
    latim: "Mandibula",
    regiao: "Cabeça",
    grupo: "cranio",
    resumo: "O maior e mais forte osso da face; único osso móvel do crânio.",
    descricao:
      "Formada por corpo em ferradura (com a parte alveolar) e dois ramos. Cada ramo termina nos processos coronoide e condilar, separados pela incisura da mandíbula.",
    acidentes: [
      a(
        "articular",
        "Processo condilar (cabeça e colo)",
        "A cabeça articula-se com a fossa mandibular do temporal (ATM).",
        "processo-condilar",
      ),
      a(
        "processo",
        "Processo coronoide",
        "Inserção do músculo temporal.",
        "processo-coronoide",
      ),
      a(
        "incisura",
        "Incisura da mandíbula",
        "Entre os processos; passagem do nervo e vasos massetéricos.",
      ),
      a(
        "tuberosidade",
        "Protuberância mentual e tubérculos mentuais",
        "Formam o queixo.",
        "protuberancia-mentual",
      ),
      a(
        "forame",
        "Forame mentual",
        "Abaixo do 2º pré-molar; nervo e vasos mentuais.",
        "forame-mentual",
      ),
      a(
        "forame",
        "Forame da mandíbula",
        "Face medial do ramo; entrada do nervo e vasos alveolares inferiores.",
      ),
      a(
        "forame",
        "Canal da mandíbula",
        "Conduz o feixe alveolar inferior até o forame mentual.",
      ),
      a(
        "processo",
        "Língula",
        "Cobre o forame da mandíbula; fixação do ligamento esfenomandibular.",
      ),
      a(
        "linha",
        "Ângulo da mandíbula",
        "Junção do corpo com o ramo; inserção do masseter e pterigóideo medial.",
        "angulo-da-mandibula",
      ),
      a("linha", "Linha milo-hióidea", "Face interna do corpo; origem do milo-hióideo."),
      a(
        "linha",
        "Linha oblíqua",
        "Face externa; origem dos abaixadores do lábio e do ângulo da boca.",
      ),
      a("sulco", "Sulco milo-hióideo", "Abaixo da língula; nervo e vasos milo-hióideos."),
      a(
        "processo",
        "Espinhas genianas (mentuais) superior e inferior",
        "Origem do genioglosso e do gênio-hióideo.",
      ),
      a("fossa", "Fossa digástrica", "Origem do ventre anterior do digástrico."),
      a("fossa", "Fóveas sublingual e submandibular", "Alojam as glândulas homônimas."),
      a("fossa", "Fóvea pterigóidea", "No colo; inserção do pterigóideo lateral."),
    ],
    relacoes:
      "Músculos da mastigação inserem-se no ramo; glândula submandibular abaixo da linha milo-hióidea.",
    vasos: "Artéria alveolar inferior (da maxilar) e artéria facial no corpo.",
    nervos: "Nervo alveolar inferior (V3) e nervo mentual.",
    clinica:
      "Fraturas costumam ser bilaterais (anel ósseo), frequentes no colo do côndilo e no ângulo. Bloqueio do alveolar inferior na língula anestesia dentes, lábio e queixo do mesmo lado.",
  },
  {
    id: "osso-hioide",
    nome: "Osso hioide",
    latim: "Os hyoideum",
    regiao: "Pescoço",
    grupo: "cranio",
    resumo: "Osso em forma de U no pescoço, que não se articula com nenhum outro osso.",
    descricao:
      "Suspenso por músculos e ligamentos ao nível de C3. Formado por corpo e cornos maiores e menores.",
    acidentes: [
      a(
        "linha",
        "Corpo",
        "Inserção de gênio-hióideo, milo-hióideo, esterno-hióideo e omo-hióideo.",
        "corpo-hioide",
      ),
      a(
        "processo",
        "Cornos maiores",
        "Inserção do constritor médio da faringe e do hioglosso.",
        "corno-maior",
      ),
      a("processo", "Cornos menores", "Fixação do ligamento estilo-hióideo."),
    ],
    relacoes: "Acima da cartilagem tireóidea, unido a ela pela membrana tíreo-hióidea.",
    vasos: "Ramos das artérias lingual e tireóidea superior.",
    nervos: "Sem inervação própria; músculos inseridos: NC V, VII, XII e alça cervical.",
    clinica: "Fratura do hioide sugere estrangulamento em medicina legal.",
  },
];
