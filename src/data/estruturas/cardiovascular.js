// Sistema cardiovascular — fichas.
import { a } from "./esqueletico/util";

export default [
  /* ===================== coração ===================== */
  {
    id: "coracao",
    nome: "Coração",
    latim: "Cor",
    regiao: "Tórax",
    modelo: "Parede do coração (miocárdio das quatro câmaras).",
    resumo:
      "Órgão muscular oco que bombeia o sangue pelas circulações pulmonar e sistêmica.",
    descricao:
      "Situado no mediastino médio, dentro do pericárdio, com dois terços à esquerda da linha mediana. Tem quatro câmaras: átrios direito e esquerdo e ventrículos direito e esquerdo. O ápice aponta para baixo, para frente e para a esquerda (5º espaço intercostal, linha hemiclavicular).",
    pontos: [
      "Faces esternocostal (VD), diafragmática (VE e VD) e pulmonares",
      "Sulco coronário e sulcos interventriculares anterior e posterior",
      "Átrio direito: aurícula, crista terminal, fossa oval, óstios das cavas e do seio coronário",
      "Ventrículo direito: trabécula septomarginal, cone arterial",
      "Ventrículo esquerdo: parede três vezes mais espessa que a do direito",
      "Sistema de condução: nós sinoatrial e atrioventricular, feixe de His, ramos e fibras de Purkinje",
    ],
    acidentes: [
      a(
        "seio",
        "Átrio direito",
        "Recebe as veias cavas e o seio coronário; tem a fossa oval no septo.",
        "atrio-direito-cavidade",
      ),
      a(
        "seio",
        "Ventrículo direito",
        "Parede fina e trabeculada; bombeia para o tronco pulmonar pelo cone arterial.",
        "ventriculo-direito-cavidade",
      ),
      a(
        "seio",
        "Átrio esquerdo",
        "Recebe as quatro veias pulmonares; parede lisa, posterior.",
        "atrio-esquerdo-cavidade",
      ),
      a(
        "seio",
        "Ventrículo esquerdo",
        "Parede de 8 a 12 mm; bombeia para a aorta.",
        "ventriculo-esquerdo-cavidade",
      ),
      a(
        "camada",
        "Septo interventricular",
        "Muscular embaixo e membranáceo em cima; separa os ventrículos.",
        "septo-interventricular",
      ),
      a(
        "camada",
        "Septo interatrial",
        "Com a fossa oval, resto do forame oval fetal.",
        "septo-interatrial",
      ),
      a(
        "camada",
        "Endocárdio",
        "Revestimento interno das câmaras e das valvas (no modelo, a superfície interna mais clara).",
      ),
      a("camada", "Miocárdio", "Músculo estriado cardíaco: a parede vista no corte."),
    ],
    relacoes:
      "Anteriormente, esterno e cartilagens 3–6; posteriormente, esôfago e aorta descendente; lateralmente, pulmões e nervos frênicos.",
    vasos:
      "Artérias coronárias direita e esquerda; drenagem pelo seio coronário e veias cardíacas anteriores.",
    nervos:
      "Plexo cardíaco: simpático (T1–T4, aumenta frequência e força) e parassimpático (nervos vagos, reduz frequência). Dor visceral referida em T1–T4.",
    clinica:
      "Infarto agudo do miocárdio pela oclusão de uma coronária. Dor anginosa irradia para o braço esquerdo e a mandíbula (dor referida). Focos de ausculta: aórtico, pulmonar, tricúspide e mitral.",
  },
  {
    id: "valvas-cardiacas",
    nome: "Valvas cardíacas",
    latim: "Valvae cordis",
    regiao: "Tórax",
    modelo:
      "Valvas atrioventricular esquerda (mitral), atrioventricular direita (tricúspide) e do tronco pulmonar.",
    resumo: "Estruturas que garantem o fluxo unidirecional do sangue pelo coração.",
    descricao:
      "As valvas atrioventriculares (tricúspide à direita, mitral à esquerda) têm válvulas presas por cordas tendíneas aos músculos papilares. As valvas semilunares (pulmonar e aórtica) têm três válvulas em forma de bolso e não possuem cordas.",
    pontos: [
      "Valva tricúspide: válvulas anterior, posterior e septal",
      "Valva mitral (bicúspide): válvulas anterior e posterior",
      "Valva do tronco pulmonar: válvulas semilunares",
      "Esqueleto fibroso do coração (anéis fibrosos)",
    ],
    relacoes:
      "A valva mitral é posterior e a mais próxima do esôfago; a pulmonar é a mais anterior e superior.",
    vasos: "Avasculares nas válvulas (nutrição pelo sangue das câmaras).",
    nervos: "—",
    clinica:
      "Estenose e insuficiência valvares causam sopros. Febre reumática afeta sobretudo a mitral. Prolapso da valva mitral é a valvopatia mais comum. A primeira bulha (B1) corresponde ao fechamento das AV e a segunda (B2) ao das semilunares.",
  },
  {
    id: "musculos-papilares",
    nome: "Músculos papilares",
    latim: "Musculi papillares",
    regiao: "Tórax",
    modelo:
      "Músculos papilares do ventrículo direito (anterior, posterior e septal) e do esquerdo (anterior e posterior).",
    resumo: "Projeções musculares dos ventrículos que tensionam as cordas tendíneas.",
    descricao:
      "Contraem-se junto com o ventrículo e impedem que as válvulas atrioventriculares sofram eversão (prolapso) para os átrios durante a sístole.",
    pontos: [
      "VD: anterior, posterior e septal",
      "VE: anterior (anterolateral) e posterior (posteromedial)",
      "Cordas tendíneas",
    ],
    relacoes: "Ligados às válvulas tricúspide (VD) e mitral (VE).",
    vasos:
      "O papilar posteromedial do VE costuma ter irrigação única (coronária direita ou circunflexa).",
    nervos: "—",
    clinica:
      "Ruptura de músculo papilar após infarto (sobretudo o posteromedial) causa insuficiência mitral aguda e edema pulmonar.",
  },
  {
    id: "arterias-coronarias",
    nome: "Artérias coronárias",
    latim: "Arteriae coronariae",
    regiao: "Tórax",
    modelo:
      "Coronária esquerda (tronco, interventricular anterior, circunflexa e ramos septais) e direita (tronco, marginal, interventricular posterior e posterolateral).",
    resumo: "Primeiros ramos da aorta, que irrigam o próprio coração.",
    descricao:
      "Nascem dos seios da aorta, logo acima da valva aórtica. A coronária esquerda divide-se em interventricular anterior (descendente anterior) e circunflexa; a direita corre no sulco coronário e dá o ramo marginal e, na maioria das pessoas, a interventricular posterior.",
    pontos: [
      "Tronco da coronária esquerda",
      "Ramo interventricular anterior e ramos septais e diagonais",
      "Ramo circunflexo e ramo marginal esquerdo",
      "Coronária direita: ramo do nó sinoatrial (60%), marginal direito, ramo do nó AV (80%)",
      "Ramo interventricular posterior (dominância direita em ~70%)",
    ],
    relacoes:
      "Correm no tecido adiposo subepicárdico, nos sulcos coronário e interventriculares.",
    vasos: "—",
    nervos: "Plexo cardíaco.",
    clinica:
      "Interventricular anterior: 'artéria da morte súbita', infarto anterior. Coronária direita: infarto inferior e bradiarritmias (nó SA e AV). Revascularização por angioplastia ou ponte com veia safena / artéria torácica interna.",
  },
  {
    id: "veias-cardiacas",
    nome: "Veias cardíacas e seio coronário",
    latim: "Venae cordis, sinus coronarius",
    regiao: "Tórax",
    modelo:
      "Seio coronário, veias cardíacas magna e média, veias posteriores do VE e veias cardíacas anteriores.",
    resumo: "Veias que drenam o miocárdio, a maioria para o seio coronário.",
    descricao:
      "O seio coronário corre no sulco coronário posterior e desemboca no átrio direito. Recebe a veia cardíaca magna (acompanha a interventricular anterior), média (acompanha a interventricular posterior) e parva. As veias cardíacas anteriores drenam diretamente no átrio direito.",
    pontos: [
      "Seio coronário e sua valva",
      "Veia cardíaca magna",
      "Veia cardíaca média",
      "Veias cardíacas anteriores",
      "Veias cardíacas mínimas (de Tebésio)",
    ],
    relacoes:
      "Seio coronário entre o átrio e o ventrículo esquerdos, na face diafragmática.",
    vasos: "—",
    nervos: "—",
    clinica:
      "O seio coronário é usado para posicionar o eletrodo do ventrículo esquerdo na terapia de ressincronização cardíaca.",
  },

  /* ===================== grandes vasos ===================== */
  {
    id: "aorta",
    nome: "Aorta",
    latim: "Aorta",
    regiao: "Tórax / Abdome",
    modelo: "Aorta ascendente, arco da aorta e aorta descendente.",
    resumo:
      "A maior artéria do corpo, que leva o sangue do ventrículo esquerdo a toda a circulação sistêmica.",
    descricao:
      "A aorta ascendente sai do VE e dá as coronárias. O arco da aorta (ao nível do ângulo do esterno) dá origem ao tronco braquiocefálico, à carótida comum esquerda e à subclávia esquerda. A aorta descendente torácica passa pelo hiato aórtico (T12) e torna-se abdominal, bifurcando-se em L4 nas ilíacas comuns.",
    pontos: [
      "Seios da aorta e origem das coronárias",
      "Ramos do arco: tronco braquiocefálico, carótida comum esquerda e subclávia esquerda",
      "Istmo da aorta e ligamento arterial",
      "Ramos torácicos: intercostais posteriores, bronquiais, esofágicos",
      "Ramos abdominais: tronco celíaco, mesentéricas, renais, lombares e gonadais",
      "Bifurcação aórtica (L4)",
    ],
    relacoes:
      "O arco cruza o brônquio principal esquerdo; o nervo laríngeo recorrente esquerdo passa sob ele. Aorta descendente à esquerda do esôfago.",
    vasos: "Vasa vasorum.",
    nervos: "Barorreceptores no arco (nervo vago).",
    clinica:
      "Dissecção da aorta (dor torácica lancinante irradiada para o dorso). Coarctação no istmo (pulsos femorais fracos, erosões costais). Aneurisma de aorta abdominal infrarrenal: massa pulsátil.",
  },
  {
    id: "tronco-braquiocefalico",
    nome: "Tronco braquiocefálico",
    latim: "Truncus brachiocephalicus",
    regiao: "Tórax",
    resumo: "Primeiro e maior ramo do arco da aorta.",
    descricao:
      "Sobe para a direita e, atrás da articulação esternoclavicular direita, divide-se em artéria subclávia direita e carótida comum direita.",
    pontos: [
      "Bifurcação atrás da articulação esternoclavicular direita",
      "Artéria tireóidea ima (variante)",
    ],
    relacoes:
      "Anteriormente, veia braquiocefálica esquerda e timo; posteriormente, traqueia.",
    vasos: "—",
    nervos: "—",
    clinica:
      "Risco de lesão em traqueostomias baixas; compressão da traqueia por tronco anômalo em crianças.",
  },
  {
    id: "carotida-comum",
    nome: "Artéria carótida comum",
    latim: "Arteria carotis communis",
    regiao: "Pescoço",
    resumo: "Principal artéria da cabeça e do pescoço.",
    descricao:
      "A direita nasce do tronco braquiocefálico e a esquerda do arco da aorta. Sobe na bainha carótica e, na margem superior da cartilagem tireóidea (C4), divide-se em carótidas interna (encéfalo e órbita, sem ramos no pescoço) e externa (face e pescoço).",
    pontos: [
      "Bainha carótica (com veia jugular interna e nervo vago)",
      "Bifurcação em C4",
      "Seio carótico (barorreceptor) e glomo carótico (quimiorreceptor)",
    ],
    relacoes:
      "Medial à jugular interna; vago posterior entre as duas; esternocleidomastóideo a cobre.",
    vasos: "—",
    nervos: "Nervo do seio carótico (NC IX).",
    clinica:
      "Pulso carotídeo palpado na margem anterior do esternocleidomastóideo. Aterosclerose da bifurcação é fonte de AVC isquêmico (endarterectomia). Massagem do seio carótico reduz a frequência cardíaca.",
  },
  {
    id: "arteria-subclavia",
    nome: "Artéria subclávia",
    latim: "Arteria subclavia",
    regiao: "Pescoço / Tórax",
    resumo: "Artéria que irriga o membro superior e parte do pescoço e do encéfalo.",
    descricao:
      "A direita nasce do tronco braquiocefálico; a esquerda, do arco da aorta. Passa entre os escalenos anterior e médio, sobre a 1ª costela, e torna-se axilar na margem lateral dessa costela.",
    pontos: [
      "1ª parte: artéria vertebral, torácica interna e tronco tireocervical",
      "2ª parte (atrás do escaleno anterior): tronco costocervical",
      "3ª parte: artéria dorsal da escápula (variável)",
    ],
    relacoes: "Cúpula da pleura abaixo; veia subclávia anterior ao escaleno anterior.",
    vasos: "—",
    nervos: "Plexo braquial acompanha a artéria na fissura dos escalenos.",
    clinica:
      "Síndrome do roubo da subclávia: estenose proximal à vertebral faz fluxo reverso na vertebral durante esforço do braço (tontura). Compressão na síndrome do desfiladeiro torácico.",
  },
  {
    id: "tronco-pulmonar",
    nome: "Tronco pulmonar",
    latim: "Truncus pulmonalis",
    regiao: "Tórax",
    modelo: "Tronco e artérias pulmonares.",
    resumo: "Vaso que leva o sangue venoso do ventrículo direito aos pulmões.",
    descricao:
      "Sai do cone arterial do VD, sobe à esquerda da aorta ascendente e divide-se sob o arco da aorta em artérias pulmonares direita (mais longa, passa atrás da aorta ascendente e da cava superior) e esquerda.",
    pontos: [
      "Valva do tronco pulmonar",
      "Bifurcação sob o arco da aorta",
      "Ligamento arterial (resquício do ducto arterial)",
    ],
    relacoes: "Anterior à aorta na origem; espirala-se em torno dela.",
    vasos: "—",
    nervos: "Plexo pulmonar.",
    clinica:
      "Tromboembolia pulmonar: êmbolos em sela na bifurcação podem causar morte súbita. Persistência do canal arterial.",
  },
  {
    id: "veias-pulmonares",
    nome: "Veias pulmonares",
    latim: "Venae pulmonales",
    regiao: "Tórax",
    resumo: "Quatro veias que levam o sangue oxigenado dos pulmões ao átrio esquerdo.",
    descricao:
      "Normalmente duas de cada pulmão (superior e inferior), sem valvas, desembocando na parede posterior do átrio esquerdo.",
    pontos: ["Veias pulmonares superiores e inferiores direitas e esquerdas"],
    relacoes: "No hilo pulmonar, são as estruturas mais anteriores e inferiores.",
    vasos: "—",
    nervos: "—",
    clinica:
      "Focos ectópicos nos óstios das veias pulmonares desencadeiam fibrilação atrial; isolamento elétrico por ablação.",
  },
  {
    id: "veia-cava-superior",
    nome: "Veia cava superior",
    latim: "Vena cava superior",
    regiao: "Tórax",
    resumo:
      "Veia que drena a cabeça, o pescoço, os membros superiores e o tórax para o átrio direito.",
    descricao:
      "Formada pela união das veias braquiocefálicas atrás da 1ª cartilagem costal direita; recebe a veia ázigo e desemboca no átrio direito ao nível da 3ª cartilagem costal. Não tem valvas.",
    pontos: [
      "Formação pela união das braquiocefálicas",
      "Desembocadura da veia ázigo",
      "Óstio no átrio direito",
    ],
    relacoes: "À direita da aorta ascendente; nervo frênico direito em sua face lateral.",
    vasos: "—",
    nervos: "—",
    clinica:
      "Síndrome da veia cava superior (tumor de pulmão, linfoma): edema e cianose de face e membros superiores, circulação colateral no tórax.",
  },
  {
    id: "veias-braquiocefalicas",
    nome: "Veias braquiocefálicas",
    latim: "Venae brachiocephalicae",
    regiao: "Tórax",
    resumo: "Veias formadas pela união das jugulares internas com as subclávias.",
    descricao:
      "Formam-se atrás das articulações esternoclaviculares. A esquerda é mais longa e cruza obliquamente atrás do manúbrio; ambas se unem para formar a veia cava superior.",
    pontos: [
      "Ângulo venoso (junção jugular-subclávia): ducto torácico à esquerda, ducto linfático direito à direita",
    ],
    relacoes: "A esquerda passa anterior aos ramos do arco aórtico.",
    vasos: "—",
    nervos: "—",
    clinica: "Local de desembocadura da linfa; lesão do ducto torácico causa quilotórax.",
  },
  {
    id: "veia-cava-inferior",
    nome: "Veia cava inferior",
    latim: "Vena cava inferior",
    regiao: "Abdome / Tórax",
    resumo:
      "A maior veia do corpo, que drena tudo abaixo do diafragma para o átrio direito.",
    descricao:
      "Formada pela união das ilíacas comuns em L5, à direita da aorta. Sobe no retroperitônio, passa pela área nua do fígado e atravessa o diafragma no forame da veia cava (T8).",
    pontos: [
      "Formação em L5",
      "Recebe veias renais, hepáticas, lombares e gonadal direita",
      "Forame da veia cava (T8)",
    ],
    relacoes:
      "À direita da aorta; posterior à cabeça do pâncreas, ao duodeno e ao fígado.",
    vasos: "—",
    nervos: "—",
    clinica:
      "Compressão pelo útero gravídico em decúbito dorsal causa hipotensão (síndrome da hipotensão supina). Filtro de cava na prevenção de embolia pulmonar.",
  },
  {
    id: "jugular-interna",
    nome: "Veia jugular interna",
    latim: "Vena jugularis interna",
    regiao: "Pescoço",
    resumo: "Principal veia de drenagem do encéfalo, da face e do pescoço.",
    descricao:
      "Continuação do seio sigmoide no forame jugular. Desce na bainha carótica, lateral à carótida, e une-se à subclávia para formar a braquiocefálica.",
    pontos: [
      "Bulbo superior (forame jugular)",
      "Bulbo inferior (acima da valva)",
      "Bainha carótica",
    ],
    relacoes: "Lateral à carótida comum e interna; vago posterior entre elas.",
    vasos: "—",
    nervos: "—",
    clinica:
      "Via preferencial para acesso venoso central (à direita, guiado por ultrassom). Pulso venoso jugular reflete a pressão no átrio direito.",
  },
  {
    id: "veia-subclavia",
    nome: "Veia subclávia",
    latim: "Vena subclavia",
    regiao: "Pescoço / Tórax",
    resumo: "Continuação da veia axilar, que drena o membro superior.",
    descricao:
      "Começa na margem lateral da 1ª costela e passa anteriormente ao escaleno anterior, unindo-se à jugular interna atrás da articulação esternoclavicular.",
    pontos: ["Passa anterior ao escaleno anterior", "Ângulo venoso"],
    relacoes: "Atrás da clavícula e do músculo subclávio.",
    vasos: "—",
    nervos: "—",
    clinica:
      "Acesso venoso central infraclavicular (risco de pneumotórax). Trombose de esforço (Paget-Schroetter).",
  },

  /* ===================== abdome e pelve ===================== */
  {
    id: "tronco-celiaco",
    nome: "Tronco celíaco",
    latim: "Truncus coeliacus",
    regiao: "Abdome",
    modelo: "Tronco celíaco, artérias hepática comum, esplênica e gástrica esquerda.",
    resumo: "Primeiro ramo ímpar da aorta abdominal, que irriga o intestino anterior.",
    descricao:
      "Nasce em T12, logo abaixo do hiato aórtico, e trifurca-se em gástrica esquerda, esplênica e hepática comum. Irriga estômago, duodeno proximal, fígado, vesícula, pâncreas e baço.",
    pontos: [
      "Artéria gástrica esquerda (ramos esofágicos)",
      "Artéria esplênica (tortuosa, sobre o pâncreas)",
      "Artéria hepática comum → hepática própria e gastroduodenal",
    ],
    relacoes: "Cercado pelo plexo e gânglios celíacos; acima do pâncreas.",
    vasos: "—",
    nervos: "Plexo celíaco.",
    clinica:
      "Úlcera duodenal posterior pode erodir a artéria gastroduodenal (hemorragia digestiva grave). Bloqueio do plexo celíaco para dor do câncer de pâncreas.",
  },
  {
    id: "mesenterica-superior",
    nome: "Artéria mesentérica superior",
    latim: "Arteria mesenterica superior",
    regiao: "Abdome",
    resumo:
      "Artéria do intestino médio (do duodeno distal até o terço proximal do colo transverso).",
    descricao:
      "Nasce em L1, desce posterior ao colo do pâncreas e anterior à terceira parte do duodeno e à veia renal esquerda, entrando na raiz do mesentério.",
    pontos: [
      "Artérias jejunais e ileais (arcadas e vasos retos)",
      "Artéria ileocólica",
      "Artérias cólicas direita e média",
    ],
    relacoes: "A veia mesentérica superior fica à sua direita.",
    vasos: "—",
    nervos: "Plexo mesentérico superior.",
    clinica:
      "Isquemia mesentérica aguda (embolia): dor desproporcional ao exame físico. Síndrome da pinça aortomesentérica comprime o duodeno ou a veia renal esquerda.",
  },
  {
    id: "mesenterica-inferior",
    nome: "Artéria mesentérica inferior",
    latim: "Arteria mesenterica inferior",
    regiao: "Abdome",
    resumo:
      "Artéria do intestino posterior (do terço distal do colo transverso ao reto superior).",
    descricao:
      "Nasce em L3 e dá a artéria cólica esquerda, as sigmóideas e a retal superior.",
    pontos: ["Artéria cólica esquerda", "Artérias sigmóideas", "Artéria retal superior"],
    relacoes: "Retroperitoneal, à esquerda da aorta.",
    vasos: "—",
    nervos: "Plexo mesentérico inferior.",
    clinica:
      "A flexura esquerda do colo (ponto de Griffiths) é zona limítrofe entre mesentéricas, vulnerável à colite isquêmica.",
  },
  {
    id: "arteria-renal",
    nome: "Artéria renal",
    latim: "Arteria renalis",
    regiao: "Abdome",
    resumo: "Artérias que levam ao rim cerca de 20% do débito cardíaco.",
    descricao:
      "Nascem da aorta em L1–L2. A direita é mais longa e passa atrás da veia cava inferior. No hilo, dividem-se em ramos segmentares (artérias terminais).",
    pontos: [
      "Ramos segmentares",
      "Artérias renais acessórias (frequentes)",
      "Artéria suprarrenal inferior",
    ],
    relacoes: "Posterior à veia renal no hilo; a pelve renal é a mais posterior.",
    vasos: "—",
    nervos: "Plexo renal (simpático).",
    clinica:
      "Estenose da artéria renal (aterosclerose ou displasia fibromuscular) causa hipertensão renovascular.",
  },
  {
    id: "arterias-iliacas",
    nome: "Artérias ilíacas",
    latim: "Arteriae iliacae",
    regiao: "Pelve",
    modelo: "Artérias ilíacas comum, externa e interna.",
    resumo: "Ramos terminais da aorta que irrigam a pelve e os membros inferiores.",
    descricao:
      "As ilíacas comuns dividem-se na frente da articulação sacroilíaca em interna (vísceras e paredes da pelve, períneo, região glútea) e externa (membro inferior), que se torna femoral ao passar sob o ligamento inguinal.",
    pontos: [
      "Divisão anterior e posterior da ilíaca interna",
      "Artérias epigástrica inferior e circunflexa ilíaca profunda (da externa)",
    ],
    relacoes: "O ureter cruza a bifurcação da ilíaca comum ao entrar na pelve.",
    vasos: "—",
    nervos: "—",
    clinica:
      "Doença arterial obstrutiva aortoilíaca: claudicação glútea e impotência (síndrome de Leriche). Ligadura da ilíaca interna em hemorragia obstétrica.",
  },
  {
    id: "sistema-porta",
    nome: "Sistema porta hepático",
    latim: "Systema portale hepatis",
    regiao: "Abdome",
    modelo: "Veias esplênica e mesentérica superior.",
    resumo: "Sistema venoso que leva o sangue do trato digestório e do baço ao fígado.",
    descricao:
      "A veia porta forma-se atrás do colo do pâncreas pela união da veia mesentérica superior com a esplênica (que recebe a mesentérica inferior). Leva cerca de 75% do fluxo sanguíneo hepático, rico em nutrientes.",
    pontos: [
      "Veia esplênica",
      "Veia mesentérica superior",
      "Veia porta no ligamento hepatoduodenal",
    ],
    relacoes:
      "A veia porta fica posterior ao ducto colédoco e à artéria hepática própria.",
    vasos: "—",
    nervos: "—",
    clinica:
      "Hipertensão portal (cirrose) abre anastomoses portossistêmicas: varizes esofágicas, cabeça de medusa e varizes retais. Esplenomegalia congestiva.",
  },
  {
    id: "veia-renal",
    nome: "Veia renal",
    latim: "Vena renalis",
    regiao: "Abdome",
    resumo: "Veias que drenam os rins para a veia cava inferior.",
    descricao:
      "A esquerda é mais longa, passa entre a aorta e a artéria mesentérica superior e recebe as veias gonadal e suprarrenal esquerdas.",
    pontos: ["Veia renal esquerda recebe gonadal e suprarrenal esquerdas"],
    relacoes: "Anteriores às artérias renais no hilo.",
    vasos: "—",
    nervos: "—",
    clinica:
      "Síndrome de quebra-nozes: compressão da veia renal esquerda causa hematúria e varicocele à esquerda. Carcinoma renal pode invadir a veia renal e a cava.",
  },
  {
    id: "veias-iliacas",
    nome: "Veias ilíacas",
    latim: "Venae iliacae",
    regiao: "Pelve",
    modelo: "Veias ilíacas comum, externa e interna.",
    resumo: "Veias que drenam a pelve e os membros inferiores.",
    descricao:
      "Acompanham as artérias correspondentes; as ilíacas comuns unem-se em L5 para formar a veia cava inferior.",
    pontos: ["Veia ilíaca comum esquerda passa sob a artéria ilíaca comum direita"],
    relacoes: "Posteriores e mediais às artérias homônimas.",
    vasos: "—",
    nervos: "—",
    clinica:
      "Síndrome de May-Thurner: compressão da veia ilíaca comum esquerda pela artéria direita, predispondo à trombose venosa profunda à esquerda.",
  },
];
