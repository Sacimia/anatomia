// Segunda etapa do sistema nervoso: vias de condução, arco reflexo, dura-máter
// craniana, nervos periféricos que faltavam e o sistema autônomo visceral.

import { a } from "../esqueletico/util";

const ESQ = "Modelo esquemático: trajeto aproximado.";
const VIA =
  "Modelo esquemático: o trajeto da via dentro do encéfalo e da medula (vista em raio X). O lado indica o hemisfério de origem (vias motoras) ou o lado do corpo (vias sensitivas).";

function f(id, grupo, nome, latim, regiao, campos) {
  return { id, grupo, nome, latim, regiao, modelo: ESQ, ...campos };
}

function g(id, nome, latim, regiao, pai, resumo, descricao, clinica) {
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

export const GRUPOS_COMPLEMENTARES = [
  g(
    "vias-de-conducao",
    "Vias de condução (tratos)",
    "Tractus",
    "Encéfalo / Medula",
    "sistema-nervoso-central",
    "Feixes de axônios que levam a informação entre o córtex, o tronco encefálico e a medula.",
    "Vias descendentes (motoras) partem do córtex; vias ascendentes (sensitivas) sobem da medula ao tálamo e ao córtex. Quase todas cruzam a linha mediana (decussam) em algum ponto: por isso o hemisfério esquerdo controla e sente o lado direito do corpo. Ligue 'Impulsos nervosos' no atlas 3D para ver o sinal percorrendo cada via.",
    "Saber onde cada via cruza permite localizar lesões: na medula, a perda de dor fica do lado oposto, mas a de tato fino e a motora ficam do mesmo lado (síndrome de Brown-Séquard).",
  ),
  g(
    "meninges-cranianas",
    "Meninges cranianas",
    "Meninges encephali",
    "Cabeça",
    "encefalo",
    "Dura-máter (com a foice do cérebro e a tenda do cerebelo), aracnoide e pia-máter.",
    "No crânio a dura-máter tem duas lâminas: a periosteal, colada ao osso, e a meníngea, que forma pregas (foice, tenda, foice do cerebelo, diafragma da sela) e, entre as lâminas, os seios venosos.",
    "Hematoma extradural (artéria meníngea média, entre osso e dura) e subdural (veias-ponte, entre dura e aracnoide); hemorragia subaracnóidea (aneurismas).",
  ),
  g(
    "plexos-autonomos",
    "Plexos e nervos autônomos viscerais",
    "Plexus autonomici",
    "Tórax / Abdome / Pelve",
    "sistema-nervoso-autonomo",
    "Nervos esplâncnicos, gânglios pré-vertebrais e plexos em volta da aorta e dos órgãos.",
    "Fibras simpáticas (dos esplâncnicos) e parassimpáticas (do vago e dos esplâncnicos pélvicos) se misturam em plexos que acompanham as artérias até as vísceras: cardíaco, pulmonar, celíaco, mesentéricos e hipogástricos.",
    "A dor visceral viaja com as fibras simpáticas e é referida nos dermátomos correspondentes (coração em T1–T4, estômago em T6–T9, apêndice em T10).",
  ),
];

export const COMPLEMENTOS = [
  /* ---------------- vias de condução ---------------- */
  f(
    "trato-corticospinal",
    "vias-de-conducao",
    "Trato corticospinal (via piramidal)",
    "Tractus corticospinalis",
    "Encéfalo / Medula",
    {
      modelo: VIA,
      resumo:
        "Via motora voluntária: do giro pré-central à medula, cruzando na decussação das pirâmides.",
      descricao:
        "O primeiro neurônio (neurônio motor superior) está no córtex motor; seu axônio desce pela coroa radiada, pelo ramo posterior da cápsula interna, pelos pedúnculos cerebrais, pela base da ponte e pelas pirâmides do bulbo. Cerca de 85–90% das fibras cruzam na decussação das pirâmides e descem no funículo lateral do lado oposto (trato corticospinal lateral) até o corno anterior, onde fazem sinapse com o neurônio motor inferior.",
      acidentes: [
        a(
          "parte",
          "Cápsula interna (ramo posterior)",
          "Fibras concentradas: pequenas lesões aqui dão grandes déficits.",
          "capsula-interna",
        ),
        a(
          "parte",
          "Decussação das pirâmides",
          "Cruzamento na transição bulbo-medula.",
          "decussacao-das-piramides",
        ),
        a(
          "parte",
          "Trato corticospinal anterior",
          "10–15% que não cruzam no bulbo e descem no funículo anterior.",
        ),
      ],
      relacoes:
        "Na medula, no funículo lateral, ao lado do trato espinocerebelar posterior.",
      vasos:
        "Cápsula interna: lenticuloestriadas (cerebral média); tronco: basilar e vertebrais; medula: espinal anterior.",
      nervos:
        "Termina nos neurônios motores do corno anterior, que formam as raízes anteriores dos nervos espinais.",
      clinica:
        "Lesão do neurônio motor superior: paralisia espástica, hiper-reflexia e sinal de Babinski. Lesão acima da decussação (AVC na cápsula) afeta o lado oposto; lesão na medula afeta o mesmo lado.",
    },
  ),
  f(
    "trato-corticonuclear",
    "vias-de-conducao",
    "Trato corticonuclear (corticobulbar)",
    "Tractus corticonuclearis",
    "Encéfalo",
    {
      modelo: VIA,
      resumo:
        "Via motora do córtex aos núcleos motores dos nervos cranianos no tronco encefálico.",
      descricao:
        "Parte da área da face do giro pré-central, passa pelo joelho da cápsula interna e termina nos núcleos motores dos nervos cranianos (V, VII, IX, X, XI, XII). A maioria dos núcleos recebe fibras dos dois hemisférios (inervação bilateral).",
      relacoes: "No joelho da cápsula interna, à frente do corticospinal.",
      vasos: "Artéria cerebral média e lenticuloestriadas.",
      nervos: "Termina nos núcleos dos nervos cranianos motores.",
      clinica:
        "No AVC, só a metade inferior da face fica paralisada do lado oposto: a parte do núcleo facial que move a testa recebe fibras dos dois hemisférios. A paralisia periférica (de Bell) pega a face inteira.",
    },
  ),
  f(
    "via-coluna-dorsal-lemnisco-medial",
    "vias-de-conducao",
    "Via da coluna dorsal – lemnisco medial",
    "Fasciculus gracilis et cuneatus – lemniscus medialis",
    "Medula / Encéfalo",
    {
      modelo: VIA,
      resumo:
        "Via do tato fino, vibração e propriocepção consciente: sobe do mesmo lado na medula e cruza no bulbo.",
      descricao:
        "O primeiro neurônio (no gânglio da raiz posterior) sobe nos fascículos grácil (membro inferior) e cuneiforme (membro superior) do funículo posterior até os núcleos grácil e cuneiforme no bulbo. O segundo neurônio cruza (fibras arqueadas internas, decussação sensitiva) e sobe como lemnisco medial até o núcleo ventral posterolateral do tálamo; o terceiro vai ao giro pós-central.",
      acidentes: [
        a(
          "parte",
          "Fascículos grácil e cuneiforme",
          "No funículo posterior da medula, do mesmo lado da entrada.",
        ),
        a(
          "parte",
          "Decussação sensitiva",
          "Cruzamento no bulbo.",
          "decussacao-sensitiva",
        ),
        a("parte", "Tálamo (VPL)", "Estação do terceiro neurônio.", "talamo"),
      ],
      relacoes:
        "Na medula ocupa o funículo posterior; no tronco, o lemnisco medial fica perto da linha mediana.",
      vasos: "Artérias espinais posteriores (medula), vertebral e basilar.",
      nervos: "Recebe fibras grossas mielinizadas das raízes posteriores.",
      clinica:
        "Lesão do funículo posterior (deficiência de vitamina B12, tabes dorsalis): perda de vibração e posição, marcha atáxica, sinal de Romberg positivo, do mesmo lado da lesão na medula.",
    },
  ),
  f(
    "trato-espinotalamico",
    "vias-de-conducao",
    "Trato espinotalâmico (via anterolateral)",
    "Tractus spinothalamicus",
    "Medula / Encéfalo",
    {
      modelo: VIA,
      resumo:
        "Via da dor, temperatura e tato grosseiro: cruza logo na medula e sobe do lado oposto.",
      descricao:
        "O primeiro neurônio entra pela raiz posterior e faz sinapse no corno posterior. O segundo neurônio cruza na comissura branca anterior, em um ou dois segmentos, e sobe no funículo anterolateral do lado oposto até o tálamo (VPL), de onde o terceiro neurônio vai ao giro pós-central.",
      acidentes: [
        a(
          "parte",
          "Comissura branca anterior",
          "Onde as fibras cruzam, à frente do canal central.",
          "comissura-branca-anterior",
        ),
        a("parte", "Funículo anterolateral", "Trajeto ascendente do lado oposto."),
      ],
      relacoes:
        "Na medula, no funículo anterolateral; no tronco, lateral ao lemnisco medial.",
      vasos: "Artéria espinal anterior (medula); PICA e cerebelares no tronco.",
      nervos: "Recebe fibras finas (Aδ e C) das raízes posteriores.",
      clinica:
        "Siringomielia (cavidade no centro da medula) destrói as fibras que cruzam: perda de dor e temperatura 'em capa' nos ombros, com tato preservado. Na síndrome bulbar lateral, a perda de dor no corpo é do lado oposto.",
    },
  ),
  f(
    "arco-reflexo-patelar",
    "vias-de-conducao",
    "Arco reflexo patelar",
    "Arcus reflexus patellaris",
    "Membro inferior / Medula",
    {
      modelo:
        "Modelo esquemático: via aferente e eferente acompanhando o nervo femoral até os segmentos L2–L4.",
      resumo:
        "Reflexo miotático: a percussão do ligamento da patela estira o quadríceps e ele se contrai, sem passar pelo encéfalo.",
      descricao:
        "O estiramento ativa o fuso muscular; a fibra sensitiva Ia sobe pelo nervo femoral, entra pela raiz posterior (L2–L4) e faz sinapse direta (monossináptica) com o neurônio motor alfa do corno anterior, cujo axônio desce pelo mesmo nervo e contrai o quadríceps. Ao mesmo tempo, um interneurônio inibe os isquiotibiais (inibição recíproca).",
      acidentes: [
        a(
          "parte",
          "Receptor: fuso muscular",
          "Detecta o estiramento do quadríceps.",
          "fuso-muscular",
        ),
        a(
          "parte",
          "Sinapse no corno anterior",
          "Única sinapse do arco (L2–L4).",
          "sinapse-na-medula",
        ),
        a("parte", "Efetor: músculo quadríceps femoral", "Estende o joelho."),
      ],
      relacoes: "Usa o nervo femoral e os segmentos lombares da medula.",
      vasos: "—",
      nervos: "Nervo femoral (aferente e eferente), raízes L2–L4.",
      clinica:
        "Reflexo ausente: lesão do arco (neuropatia, raiz L3–L4, nervo femoral). Reflexo exaltado: lesão do neurônio motor superior, que deixa de inibir o arco. Ligue 'Impulsos nervosos' no atlas para ver o sinal ir e voltar.",
    },
  ),

  /* ---------------- meninges cranianas ---------------- */
  f(
    "dura-mater-craniana",
    "meninges-cranianas",
    "Dura-máter craniana",
    "Dura mater encephali",
    "Cabeça",
    {
      modelo: "Modelo esquemático translúcido: o envoltório em volta do encéfalo.",
      resumo: "A meninge externa, espessa e fibrosa, presa à face interna do crânio.",
      descricao:
        "Tem lâmina periosteal (colada ao osso) e lâmina meníngea. Forma pregas que separam partes do encéfalo e contém os seios venosos entre as lâminas. É sensível à dor (inervação do trigêmeo e de C1–C3).",
      acidentes: [
        a(
          "camada",
          "Lâminas periosteal e meníngea",
          "Separam-se para formar os seios venosos.",
        ),
        a(
          "seio",
          "Espaço extradural (potencial)",
          "Entre o osso e a dura; abre-se no hematoma extradural.",
        ),
        a(
          "seio",
          "Espaço subdural (potencial)",
          "Entre a dura e a aracnoide; cruzado pelas veias-ponte.",
        ),
      ],
      relacoes:
        "Por fora: ossos do crânio. Por dentro: aracnoide e espaço subaracnóideo.",
      vasos: "Artérias meníngeas (sobretudo a meníngea média).",
      nervos: "Ramos meníngeos do trigêmeo, do vago e de C1–C3.",
      clinica:
        "Hematoma extradural: lente biconvexa na tomografia, intervalo lúcido. Hematoma subdural: crescente, comum em idosos e alcoolistas. A cefaleia vem em grande parte da dura e dos vasos.",
    },
  ),
  f(
    "foice-do-cerebro",
    "meninges-cranianas",
    "Foice do cérebro",
    "Falx cerebri",
    "Cabeça",
    {
      resumo:
        "Prega sagital da dura-máter entre os dois hemisférios, da crista etmoidal à tenda do cerebelo.",
      descricao:
        "Tem forma de foice: estreita na frente, presa à crista etmoidal, e larga atrás, onde se une à tenda. Na margem superior está o seio sagital superior; na margem livre inferior, o seio sagital inferior.",
      relacoes: "Na fissura longitudinal do cérebro, acima do corpo caloso.",
      vasos: "Seios sagitais superior e inferior; seio reto na junção com a tenda.",
      nervos: "Ramos meníngeos do nervo oftálmico.",
      clinica:
        "Herniação subfalcina: um hemisfério inchado passa sob a foice e pode comprimir a artéria cerebral anterior.",
    },
  ),
  f(
    "tenda-do-cerebelo",
    "meninges-cranianas",
    "Tenda do cerebelo",
    "Tentorium cerebelli",
    "Cabeça",
    {
      resumo: "Prega horizontal da dura-máter entre os lobos occipitais e o cerebelo.",
      descricao:
        "Divide a cavidade craniana em compartimento supratentorial (cérebro) e infratentorial (fossa posterior: cerebelo e tronco). Sua margem livre forma a incisura da tenda, por onde passa o mesencéfalo.",
      acidentes: [
        a(
          "forame",
          "Incisura da tenda",
          "Abertura anterior por onde passa o mesencéfalo.",
        ),
      ],
      relacoes:
        "Presa aos sulcos dos seios transversos e à margem superior da parte petrosa do temporal.",
      vasos: "Seios transverso, petroso superior e reto.",
      nervos: "Ramo tentorial do nervo oftálmico.",
      clinica:
        "Herniação do úncus pela incisura da tenda comprime o oculomotor (pupila dilatada do mesmo lado) e o pedúnculo cerebral: emergência neurocirúrgica.",
    },
  ),

  /* ---------------- nervos periféricos ---------------- */
  f(
    "nervo-supraescapular",
    "nervos-do-membro-superior",
    "Nervo supraescapular",
    "Nervus suprascapularis",
    "Ombro",
    {
      resumo:
        "Do tronco superior (C5–C6); passa pela incisura da escápula e inerva supraespinal e infraespinal.",
      descricao:
        "Passa sob o ligamento transverso superior da escápula (a artéria passa por cima), inerva o supraespinal e contorna a espinha da escápula pela incisura espinoglenoidal até o infraespinal.",
      relacoes: "Sob o ligamento transverso superior da escápula.",
      vasos: "Artéria supraescapular.",
      nervos: "Ramo do tronco superior do plexo braquial.",
      clinica:
        "Compressão na incisura (cistos do lábio, atletas de vôlei): fraqueza na abdução inicial e na rotação lateral, atrofia das fossas da escápula.",
    },
  ),
  f(
    "nervo-toracico-longo",
    "nervos-do-membro-superior",
    "Nervo torácico longo",
    "Nervus thoracicus longus",
    "Tórax",
    {
      resumo:
        "Das raízes C5–C7; desce na parede lateral do tórax e inerva o serrátil anterior.",
      descricao:
        "Corre superficialmente sobre o serrátil anterior, atrás da linha axilar média.",
      relacoes: "Na parede medial da axila, sobre o serrátil.",
      vasos: "Artéria torácica lateral.",
      nervos: "Ramo das raízes do plexo braquial.",
      clinica:
        "Lesado em mastectomia com esvaziamento axilar e em traumas: escápula alada (a margem medial se afasta do tórax ao empurrar a parede).",
    },
  ),
  f(
    "nervo-toracodorsal",
    "nervos-do-membro-superior",
    "Nervo toracodorsal",
    "Nervus thoracodorsalis",
    "Tórax / Dorso",
    {
      resumo: "Do fascículo posterior (C6–C8); inerva o latíssimo do dorso.",
      descricao: "Desce na parede posterior da axila com a artéria toracodorsal.",
      relacoes: "Parede posterior da axila.",
      vasos: "Artéria toracodorsal.",
      nervos: "Ramo do fascículo posterior.",
      clinica:
        "Preservado no esvaziamento axilar; o latíssimo do dorso com seu pedículo é usado em retalhos de reconstrução mamária.",
    },
  ),
  f(
    "nervo-dorsal-da-escapula",
    "nervos-do-membro-superior",
    "Nervo dorsal da escápula",
    "Nervus dorsalis scapulae",
    "Dorso",
    {
      resumo: "Da raiz C5; inerva os romboides e o levantador da escápula.",
      descricao: "Perfura o escaleno médio e desce junto à margem medial da escápula.",
      relacoes: "Profundo aos romboides, junto à margem medial da escápula.",
      vasos: "Artéria dorsal da escápula.",
      nervos: "Ramo da raiz C5 do plexo braquial.",
      clinica: "Lesão rara: escápula levemente alada e fraqueza para retrair a escápula.",
    },
  ),
  f(
    "nervos-peitorais",
    "nervos-do-membro-superior",
    "Nervos peitorais lateral e medial",
    "Nervi pectorales",
    "Tórax",
    {
      resumo:
        "Dos fascículos lateral e medial; inervam o peitoral maior e o peitoral menor.",
      descricao:
        "O lateral (C5–C7) inerva o peitoral maior; o medial (C8–T1) atravessa o peitoral menor e inerva os dois. Os nomes vêm do fascículo de origem, não da posição.",
      relacoes: "Sob os músculos peitorais.",
      vasos: "Artéria toracoacromial.",
      nervos: "Ramos dos fascículos lateral e medial.",
      clinica:
        "Podem ser lesados em cirurgias da mama e da axila, com atrofia do peitoral.",
    },
  ),
  f(
    "nervo-cutaneo-medial-do-antebraco",
    "nervos-do-membro-superior",
    "Nervo cutâneo medial do antebraço",
    "Nervus cutaneus antebrachii medialis",
    "Membro superior",
    {
      resumo:
        "Do fascículo medial (C8–T1); sensitivo para a pele da face medial do antebraço.",
      descricao: "Desce junto à veia basílica e perfura a fáscia no meio do braço.",
      relacoes: "Ao lado da veia basílica.",
      vasos: "Veia basílica.",
      nervos: "Ramo do fascículo medial (junto com o cutâneo medial do braço).",
      clinica:
        "Pode ser lesado em punções da basílica e na confecção de fístulas para hemodiálise.",
    },
  ),
  f(
    "nervo-safeno",
    "nervos-do-membro-inferior",
    "Nervo safeno",
    "Nervus saphenus",
    "Membro inferior",
    {
      resumo:
        "Maior ramo cutâneo do femoral; desce pelo canal dos adutores e acompanha a safena magna até o pé.",
      descricao:
        "Sensitivo para a pele da face medial do joelho, da perna e do pé. Sai do canal dos adutores entre o sartório e o grácil.",
      relacoes: "Acompanha a veia safena magna na perna.",
      vasos: "Veia safena magna; ramo safeno da artéria descendente do joelho.",
      nervos: "Ramo terminal do nervo femoral.",
      clinica:
        "Lesado na retirada da safena (ponte de safena) e em artroscopias: dormência na face medial da perna.",
    },
  ),
  f(
    "nervo-sural",
    "nervos-do-membro-inferior",
    "Nervo sural",
    "Nervus suralis",
    "Membro inferior",
    {
      resumo:
        "Nervo sensitivo da panturrilha e da face lateral do pé, formado por ramos do tibial e do fibular comum.",
      descricao:
        "Desce entre as cabeças do gastrocnêmio com a veia safena parva e passa atrás do maléolo lateral.",
      relacoes: "Ao lado da veia safena parva.",
      vasos: "Veia safena parva.",
      nervos: "Cutâneo sural medial (tibial) + ramo comunicante (fibular comum).",
      clinica:
        "É o nervo preferido para biópsia de nervo e para enxertos nervosos, porque sua retirada só deixa uma pequena área dormente.",
    },
  ),
  f(
    "nervo-cutaneo-femoral-posterior",
    "nervos-do-membro-inferior",
    "Nervo cutâneo femoral posterior",
    "Nervus cutaneus femoris posterior",
    "Membro inferior",
    {
      resumo:
        "Do plexo sacral (S1–S3); sensitivo para a face posterior da coxa e parte do períneo.",
      descricao:
        "Sai pelo forame isquiático maior abaixo do piriforme, junto ao isquiático, e desce sob a fáscia até a fossa poplítea.",
      relacoes: "Superficial ao nervo isquiático, sob o glúteo máximo.",
      vasos: "Ramos da artéria glútea inferior.",
      nervos: "Ramo do plexo sacral.",
      clinica:
        "Compressão ao ficar muito tempo sentado (ciclistas): dormência na parte de trás da coxa.",
    },
  ),
  f(
    "nervos-plantares",
    "nervos-do-membro-inferior",
    "Nervos plantares medial e lateral",
    "Nervi plantares",
    "Pé",
    {
      resumo:
        "Ramos terminais do tibial no túnel do tarso; inervam os músculos e a pele da planta.",
      descricao:
        "O plantar medial é como o mediano na mão (abdutor e flexor curto do hálux, pele dos 3 dedos e meio mediais); o plantar lateral, como o ulnar (a maioria dos intrínsecos, pele do lado lateral).",
      relacoes: "Sob o abdutor do hálux, com as artérias plantares.",
      vasos: "Artérias plantares medial e lateral.",
      nervos: "Ramos do nervo tibial.",
      clinica:
        "Neuroma de Morton: espessamento do nervo digital entre o 3º e o 4º metatarsais, com dor ao pisar.",
    },
  ),
  f("alca-cervical", "plexos-nervosos", "Alça cervical", "Ansa cervicalis", "Pescoço", {
    resumo:
      "Alça de fibras de C1–C3 sobre a bainha carótica que inerva os músculos infra-hióideos.",
    descricao:
      "A raiz superior (C1) desce junto com o hipoglosso; a inferior (C2–C3) vem do plexo cervical. As duas se unem formando uma alça na frente da veia jugular interna.",
    relacoes: "Na parede anterior da bainha carótica.",
    vasos: "Veia jugular interna e artéria carótida comum.",
    nervos: "Ramo do plexo cervical; a raiz superior pega carona no hipoglosso.",
    clinica:
      "Usada para reinervar a laringe ou o hipoglosso em cirurgias reconstrutivas; poupada na tireoidectomia.",
  }),
  f(
    "nervo-laringeo-recorrente",
    "nervos-cranianos",
    "Nervo laríngeo recorrente",
    "Nervus laryngeus recurrens",
    "Pescoço / Tórax",
    {
      resumo:
        "Ramo do vago que contorna a subclávia (direito) ou o arco da aorta (esquerdo) e sobe até a laringe.",
      descricao:
        "Sobe no sulco entre a traqueia e o esôfago e entra na laringe atrás da articulação cricotireóidea. Inerva todos os músculos intrínsecos da laringe exceto o cricotireóideo, e a mucosa abaixo das pregas vocais.",
      acidentes: [
        a(
          "sulco",
          "Sulco traqueoesofágico",
          "Trajeto ascendente até a laringe.",
          "sulco-traqueoesofagico",
        ),
      ],
      relacoes: "Cruza a artéria tireóidea inferior perto do polo inferior da tireoide.",
      vasos: "Artéria tireóidea inferior.",
      nervos: "Ramo do nervo vago.",
      clinica:
        "Lesão na tireoidectomia ou por aneurisma do arco da aorta e câncer de pulmão (o esquerdo é mais longo e mais exposto): rouquidão; lesão bilateral pode fechar a glote.",
    },
  ),

  /* ---------------- autônomo ---------------- */
  f(
    "ganglios-parassimpaticos-cranianos",
    "sistema-nervoso-autonomo",
    "Gânglios parassimpáticos da cabeça",
    "Ganglia parasympathica capitis",
    "Cabeça",
    {
      resumo:
        "Ciliar, pterigopalatino, ótico e submandibular: onde fazem sinapse as fibras parassimpáticas dos nervos III, VII e IX.",
      descricao:
        "Ciliar (III): esfíncter da pupila e músculo ciliar (acomodação). Pterigopalatino (VII, petroso maior): glândula lacrimal e glândulas nasais. Submandibular (VII, corda do tímpano): glândulas submandibular e sublingual. Ótico (IX, petroso menor): glândula parótida.",
      acidentes: [
        a("parte", "Gânglio ciliar", "Na órbita, lateral ao nervo óptico."),
        a("parte", "Gânglio pterigopalatino", "Na fossa pterigopalatina."),
        a("parte", "Gânglio ótico", "Abaixo do forame oval, medial ao nervo mandibular."),
        a(
          "parte",
          "Gânglio submandibular",
          "Suspenso do nervo lingual, sobre a glândula submandibular.",
        ),
      ],
      relacoes:
        "Ficam junto a ramos do trigêmeo, que levam as fibras pós-ganglionares aos órgãos.",
      vasos: "Ramos das artérias oftálmica e maxilar.",
      nervos:
        "Pré-ganglionares dos nervos III, VII e IX; pós-ganglionares seguem ramos do V.",
      clinica:
        "Pupila tônica de Adie (gânglio ciliar). Olho seco na lesão do facial proximal ao gânglio geniculado.",
    },
  ),
  f(
    "nervos-esplancnicos",
    "plexos-autonomos",
    "Nervos esplâncnicos torácicos",
    "Nervi splanchnici thoracici",
    "Tórax / Abdome",
    {
      resumo:
        "Maior (T5–T9), menor (T10–T11) e imo (T12): fibras simpáticas pré-ganglionares que atravessam o diafragma até os gânglios celíacos e aorticorrenais.",
      descricao:
        "Saem do tronco simpático sem fazer sinapse nele, descem sobre os corpos vertebrais e perfuram os pilares do diafragma.",
      relacoes:
        "Sobre as faces laterais dos corpos vertebrais torácicos, medial ao tronco simpático.",
      vasos: "Ramos das intercostais posteriores.",
      nervos: "Pré-ganglionares do corno lateral T5–T12.",
      clinica:
        "Levam a dor visceral do abdome superior; podem ser bloqueados (neurólise esplâncnica ou celíaca) na dor do câncer de pâncreas.",
    },
  ),
  f(
    "nervos-esplancnicos-pelvicos",
    "plexos-autonomos",
    "Nervos esplâncnicos pélvicos",
    "Nervi splanchnici pelvici",
    "Pelve",
    {
      resumo:
        "Fibras parassimpáticas de S2–S4 para o plexo hipogástrico inferior: bexiga, reto e ereção.",
      descricao:
        "Saem dos ramos anteriores sacrais e vão ao plexo hipogástrico inferior; inervam o cólon descendente e sigmoide, o reto, a bexiga (contração do detrusor) e os corpos eréteis.",
      relacoes: "Na parede lateral da pelve, junto ao reto.",
      vasos: "Ramos da artéria ilíaca interna.",
      nervos: "Únicos esplâncnicos parassimpáticos (os outros são simpáticos).",
      clinica:
        "Lesados em cirurgias do reto e da próstata: retenção urinária e disfunção erétil ('Point and Shoot': parassimpático faz a ereção, simpático a ejaculação).",
    },
  ),
  f("plexo-cardiaco", "plexos-autonomos", "Plexo cardíaco", "Plexus cardiacus", "Tórax", {
    resumo:
      "Rede simpática e parassimpática na base do coração, em volta do arco da aorta e da bifurcação da traqueia.",
    descricao:
      "Recebe os nervos cardíacos cervicais e torácicos do tronco simpático (aumentam frequência e força) e os ramos cardíacos do vago (reduzem a frequência). Dele saem fibras para os nós sinoatrial e atrioventricular e para as coronárias.",
    relacoes:
      "Parte superficial sob o arco da aorta; parte profunda à frente da bifurcação da traqueia.",
    vasos: "Arco da aorta e tronco pulmonar.",
    nervos: "Tronco simpático (T1–T4) e nervo vago.",
    clinica:
      "Dor do infarto viaja com as fibras simpáticas até T1–T4 e é referida no peito e no braço esquerdo.",
  }),
  f(
    "plexo-pulmonar",
    "plexos-autonomos",
    "Plexo pulmonar",
    "Plexus pulmonalis",
    "Tórax",
    {
      resumo:
        "Plexos em volta do hilo de cada pulmão: vago (broncoconstrição) e simpático (broncodilatação).",
      descricao: "Acompanha os brônquios e vasos pulmonares para dentro do pulmão.",
      relacoes: "Na frente e atrás da raiz do pulmão.",
      vasos: "Artérias e veias pulmonares e brônquicas.",
      nervos: "Nervo vago e tronco simpático T2–T4.",
      clinica:
        "O tônus vagal participa da broncoconstrição na asma; broncodilatadores agem nos receptores β2 simpáticos.",
    },
  ),
  f(
    "plexo-celiaco",
    "plexos-autonomos",
    "Plexo e gânglios celíacos",
    "Plexus coeliacus",
    "Abdome",
    {
      resumo:
        "O maior plexo autônomo ('plexo solar'), em volta do tronco celíaco, com os gânglios celíacos, aorticorrenais e mesentérico superior.",
      descricao:
        "Os esplâncnicos fazem sinapse nos gânglios; as fibras pós-ganglionares, junto com fibras do vago, seguem as artérias até estômago, fígado, pâncreas, baço, intestino delgado e rins.",
      acidentes: [
        a(
          "parte",
          "Gânglios celíacos",
          "Dois gânglios grandes ao lado do tronco celíaco.",
          "ganglio-celiaco",
        ),
        a("parte", "Gânglios aorticorrenais", "Na origem das artérias renais."),
        a(
          "parte",
          "Gânglio mesentérico superior",
          "Na origem da artéria mesentérica superior.",
        ),
      ],
      relacoes:
        "Na frente da aorta, entre as glândulas suprarrenais, atrás do estômago e do pâncreas.",
      vasos: "Tronco celíaco e artéria mesentérica superior.",
      nervos: "Esplâncnicos maior e menor; vago (troncos vagais).",
      clinica:
        "Golpe no 'plexo solar' tira o fôlego. Bloqueio do plexo celíaco alivia a dor do câncer de pâncreas.",
    },
  ),
  f(
    "plexos-hipogastricos",
    "plexos-autonomos",
    "Plexos hipogástricos superior e inferior",
    "Plexus hypogastricus",
    "Pelve",
    {
      resumo:
        "O superior fica sobre o promontório; dele saem os nervos hipogástricos para o plexo inferior, na parede lateral da pelve.",
      descricao:
        "O inferior (plexo pélvico) recebe simpático (nervos hipogástricos e esplâncnicos sacrais) e parassimpático (esplâncnicos pélvicos) e inerva reto, bexiga, órgãos genitais internos e corpos eréteis.",
      relacoes:
        "Superior: à frente de L5 e do promontório, abaixo da bifurcação da aorta. Inferior: ao lado do reto e da bexiga.",
      vasos: "Artérias ilíacas internas e seus ramos viscerais.",
      nervos: "Plexo aórtico, nervos hipogástricos, esplâncnicos sacrais e pélvicos.",
      clinica:
        "Lesão do plexo hipogástrico superior em cirurgias retroperitoneais causa ejaculação retrógrada. Bloqueio do plexo superior trata dor pélvica do câncer.",
    },
  ),
];
