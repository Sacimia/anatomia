// Vasos esquemáticos do sistema cardiovascular (scripts/vasos_esquematicos.py).

const ESQ =
  "Modelo esquemático: trajeto aproximado, ancorado nos ossos e nos vasos reais do modelo.";

function v(id, grupo, nome, latim, regiao, campos) {
  return { id, grupo, nome, latim, regiao, modelo: ESQ, ...campos };
}

export const VASOS = [
  /* ---------------- cabeça e pescoço: artérias ---------------- */
  v(
    "carotida-interna",
    "arterias-da-cabeca-e-do-pescoco",
    "Artéria carótida interna",
    "Arteria carotis interna",
    "Pescoço / Cabeça",
    {
      resumo:
        "Ramo da carótida comum que nutre o encéfalo e o olho; não dá ramos no pescoço.",
      descricao:
        "Sobe da bifurcação (C3–C4) até a base do crânio, entra pelo canal carótico do temporal, faz o sifão carótico dentro do seio cavernoso e termina dividindo-se em artérias cerebrais anterior e média. Dá a artéria oftálmica e a comunicante posterior.",
      acidentes: [
        {
          tipo: "parte",
          nome: "Seio carótico",
          desc: "Dilatação na origem com barorreceptores (inervada pelo IX).",
        },
        {
          tipo: "parte",
          nome: "Parte cervical, petrosa, cavernosa e cerebral",
          desc: "Segmentos do pescoço ao encéfalo.",
        },
        {
          tipo: "parte",
          nome: "Artéria oftálmica",
          desc: "Primeiro ramo intracraniano; dá a artéria central da retina.",
        },
      ],
      relacoes:
        "Na bainha carótica com a veia jugular interna (lateral) e o nervo vago (posterior).",
      vasos:
        "Origem: carótida comum. Ramos: oftálmica, comunicante posterior, coróidea anterior, cerebrais anterior e média.",
      nervos: "Plexo simpático carótico interno (do gânglio cervical superior).",
      clinica:
        "Placas de ateroma na bifurcação causam AVC isquêmico e amaurose fugaz; tratamento com endarterectomia. No seio cavernoso, fístula carotidocavernosa causa olho pulsátil.",
    },
  ),
  v(
    "carotida-externa",
    "arterias-da-cabeca-e-do-pescoco",
    "Artéria carótida externa",
    "Arteria carotis externa",
    "Pescoço / Cabeça",
    {
      resumo: "Ramo da carótida comum que irriga pescoço, face e couro cabeludo.",
      descricao:
        "Sobe dentro da glândula parótida e termina atrás do colo da mandíbula, dividindo-se em artérias temporal superficial e maxilar. Ramos (de baixo para cima): tireóidea superior, faríngea ascendente, lingual, facial, occipital, auricular posterior, maxilar e temporal superficial.",
      relacoes:
        "Inicialmente medial e anterior à carótida interna; cruzada pelo nervo hipoglosso e pelo ventre posterior do digástrico.",
      vasos: "Origem: carótida comum. Anastomosa-se com a interna em volta da órbita.",
      nervos: "Plexo simpático carótico externo.",
      clinica:
        "Pode ser ligada em hemorragias graves da face sem dano, graças às anastomoses com o lado oposto. Distingue-se da interna por ter ramos no pescoço.",
    },
  ),
  v(
    "arteria-facial",
    "arterias-da-cabeca-e-do-pescoco",
    "Artéria facial",
    "Arteria facialis",
    "Cabeça",
    {
      resumo:
        "Ramo da carótida externa que cruza a margem da mandíbula e sobe tortuosa pela face até o ângulo do olho.",
      descricao:
        "Passa pela glândula submandibular, cruza a mandíbula na frente do masseter (onde o pulso é palpável) e dá as labiais inferior e superior e o ramo nasal lateral, terminando como artéria angular.",
      relacoes: "Anterior à veia facial, que é mais reta e superficial.",
      vasos: "Ramos: palatina ascendente, submentual, labiais, angular.",
      nervos: "Acompanha ramos do nervo facial.",
      clinica:
        "Pulso facial palpável na margem da mandíbula. Lesões do lábio sangram muito pela anastomose das labiais dos dois lados.",
    },
  ),
  v(
    "arteria-lingual",
    "arterias-da-cabeca-e-do-pescoco",
    "Artéria lingual",
    "Arteria lingualis",
    "Cabeça",
    {
      resumo:
        "Ramo da carótida externa ao nível do hioide; irriga a língua e o assoalho da boca.",
      descricao:
        "Passa profundamente ao músculo hioglosso e termina como artéria profunda da língua.",
      relacoes: "Medial ao hioglosso; o nervo hipoglosso passa lateral a esse músculo.",
      vasos: "Ramos: supra-hióideo, dorsais da língua, sublingual, profunda da língua.",
      nervos: "Acompanhada pelo nervo hipoglosso.",
      clinica: "Ligada em hemorragias da língua e em cirurgias de tumores linguais.",
    },
  ),
  v(
    "arteria-tireoidea-superior",
    "arterias-da-cabeca-e-do-pescoco",
    "Artéria tireóidea superior",
    "Arteria thyroidea superior",
    "Pescoço",
    {
      resumo:
        "Primeiro ramo da carótida externa; desce para o polo superior da tireoide.",
      descricao:
        "Dá a artéria laríngea superior, que entra na laringe com o ramo interno do nervo laríngeo superior.",
      relacoes: "Acompanhada pelo ramo externo do nervo laríngeo superior.",
      vasos: "Anastomosa-se com a tireóidea inferior (do tronco tireocervical).",
      nervos: "Ramo externo do nervo laríngeo superior junto ao polo superior.",
      clinica:
        "Na tireoidectomia é ligada junto à glândula para poupar o nervo laríngeo superior (voz aguda).",
    },
  ),
  v(
    "arteria-occipital",
    "arterias-da-cabeca-e-do-pescoco",
    "Artéria occipital",
    "Arteria occipitalis",
    "Cabeça",
    {
      resumo: "Ramo posterior da carótida externa para o couro cabeludo da nuca.",
      descricao:
        "Corre sob o ventre posterior do digástrico, no sulco occipital do temporal, e sobe pelo couro cabeludo posterior.",
      relacoes: "Cruzada pelo nervo hipoglosso na sua origem.",
      vasos: "Anastomosa-se com a temporal superficial e a vertebral.",
      nervos: "Acompanha o nervo occipital maior.",
      clinica:
        "Couro cabeludo sangra muito: as artérias ficam presas no tecido denso e não se retraem.",
    },
  ),
  v(
    "arteria-maxilar",
    "arterias-da-cabeca-e-do-pescoco",
    "Artéria maxilar",
    "Arteria maxillaris",
    "Cabeça",
    {
      resumo:
        "Ramo terminal da carótida externa que vai à fossa infratemporal e pterigopalatina.",
      descricao:
        "Irriga dentes, músculos da mastigação, cavidade nasal e meninges. Seu ramo mais importante clinicamente é a artéria meníngea média, que entra no crânio pelo forame espinhoso.",
      acidentes: [
        {
          tipo: "parte",
          nome: "Artéria meníngea média",
          desc: "Sobe pelo forame espinhoso e corre sob o ptério.",
        },
        {
          tipo: "parte",
          nome: "Artéria alveolar inferior",
          desc: "Entra no forame da mandíbula com o nervo.",
        },
        {
          tipo: "parte",
          nome: "Artéria esfenopalatina",
          desc: "Principal artéria da cavidade nasal.",
        },
      ],
      relacoes: "Passa medial ao colo da mandíbula, junto ao pterigóideo lateral.",
      vasos: "Ramo terminal da carótida externa.",
      nervos: "Acompanha os ramos do nervo mandibular e maxilar.",
      clinica:
        "Fratura do ptério rompe a meníngea média: hematoma extradural com intervalo lúcido. Epistaxes posteriores vêm da esfenopalatina.",
    },
  ),
  v(
    "arteria-temporal-superficial",
    "arterias-da-cabeca-e-do-pescoco",
    "Artéria temporal superficial",
    "Arteria temporalis superficialis",
    "Cabeça",
    {
      resumo:
        "Ramo terminal da carótida externa que sobe na frente da orelha até a têmpora.",
      descricao:
        "Cruza o arco zigomático, onde o pulso é palpável, e se divide em ramos frontal e parietal.",
      relacoes: "Acompanhada pelo nervo auriculotemporal, atrás dela.",
      vasos: "Ramo terminal da carótida externa.",
      nervos: "Nervo auriculotemporal.",
      clinica:
        "Arterite temporal (de células gigantes): cefaleia, artéria endurecida e risco de cegueira; diagnóstico por biópsia desta artéria.",
    },
  ),
  v(
    "arteria-vertebral",
    "arterias-da-cabeca-e-do-pescoco",
    "Artéria vertebral",
    "Arteria vertebralis",
    "Pescoço / Cabeça",
    {
      resumo:
        "Primeiro ramo da subclávia; sobe pelos forames transversários de C6 a C1 e entra no crânio pelo forame magno.",
      descricao:
        "Depois de sair do atlas, contorna sua massa lateral (sulco da artéria vertebral), perfura a dura-máter e entra pelo forame magno. As duas vertebrais se unem na margem inferior da ponte formando a artéria basilar.",
      acidentes: [
        {
          tipo: "forame",
          nome: "Forames transversários (C6–C1)",
          desc: "Canal ósseo que protege a artéria no pescoço.",
        },
        {
          tipo: "parte",
          nome: "Artéria cerebelar inferior posterior (PICA)",
          desc: "Maior ramo intracraniano; irriga bulbo e cerebelo.",
        },
      ],
      relacoes: "No trígono suboccipital, sobre o arco posterior do atlas.",
      vasos: "Origem: subclávia. Forma a basilar com a do lado oposto.",
      nervos: "Plexo simpático vertebral.",
      clinica:
        "Oclusão da PICA: síndrome bulbar lateral (de Wallenberg). Dissecção vertebral em manipulações bruscas do pescoço.",
    },
  ),
  v(
    "arteria-basilar",
    "arterias-do-encefalo",
    "Artéria basilar",
    "Arteria basilaris",
    "Cabeça",
    {
      resumo: "Formada pela união das vertebrais; corre no sulco basilar da ponte.",
      descricao:
        "Dá ramos para a ponte, o cerebelo (cerebelares inferior anterior e superior) e a orelha interna (artéria do labirinto) e termina dividindo-se nas duas cerebrais posteriores.",
      relacoes: "Na frente da ponte, sobre o clivo.",
      vasos:
        "Ramos: pontinas, AICA, labirinto, cerebelar superior, cerebrais posteriores.",
      nervos: "O oculomotor passa entre a cerebral posterior e a cerebelar superior.",
      clinica:
        "Trombose basilar pode causar a síndrome do encarceramento (locked-in): consciente, mas só mexe os olhos.",
    },
  ),
  v(
    "arteria-cerebral-anterior",
    "arterias-do-encefalo",
    "Artéria cerebral anterior",
    "Arteria cerebri anterior",
    "Cabeça",
    {
      resumo:
        "Ramo terminal da carótida interna para a face medial dos lobos frontal e parietal.",
      descricao:
        "Corre na fissura longitudinal sobre o corpo caloso. As duas cerebrais anteriores se unem pela comunicante anterior.",
      relacoes: "Acima do nervo óptico e do quiasma.",
      vasos:
        "Origem: carótida interna. Ramos: pericalosa, calosomarginal, estriada medial (de Heubner).",
      nervos: "—",
      clinica:
        "Oclusão: paralisia e perda sensitiva da perna do lado oposto (área do pé e da perna no homúnculo medial).",
    },
  ),
  v(
    "arteria-cerebral-media",
    "arterias-do-encefalo",
    "Artéria cerebral média",
    "Arteria cerebri media",
    "Cabeça",
    {
      resumo:
        "Continuação direta da carótida interna; corre no sulco lateral e irriga a face lateral do hemisfério.",
      descricao:
        "Dá as artérias lenticuloestriadas para os núcleos da base e a cápsula interna e ramos corticais para os lobos frontal, parietal e temporal.",
      relacoes: "No sulco lateral, sobre a ínsula.",
      vasos: "Origem: carótida interna.",
      nervos: "—",
      clinica:
        "Artéria mais acometida no AVC: hemiplegia e hemianestesia da face e do braço opostos; afasia se for o hemisfério dominante. As lenticuloestriadas rompem no AVC hemorrágico hipertensivo.",
    },
  ),
  v(
    "arteria-cerebral-posterior",
    "arterias-do-encefalo",
    "Artéria cerebral posterior",
    "Arteria cerebri posterior",
    "Cabeça",
    {
      resumo: "Ramo terminal da basilar; contorna o mesencéfalo até o lobo occipital.",
      descricao:
        "Irriga o lobo occipital (córtex visual), a face inferior do temporal, o tálamo e o mesencéfalo. Recebe a comunicante posterior.",
      relacoes: "O nervo oculomotor passa entre ela e a cerebelar superior.",
      vasos: "Origem: basilar.",
      nervos: "Nervo oculomotor logo abaixo.",
      clinica: "Oclusão: hemianopsia homônima do lado oposto, com preservação macular.",
    },
  ),
  v(
    "arterias-comunicantes",
    "arterias-do-encefalo",
    "Polígono de Willis (artérias comunicantes)",
    "Circulus arteriosus cerebri",
    "Cabeça",
    {
      resumo:
        "Anel arterial na base do encéfalo: comunicante anterior e comunicantes posteriores ligando os sistemas carotídeo e vertebrobasilar.",
      descricao:
        "Formado pelas cerebrais anteriores, comunicante anterior, carótidas internas, comunicantes posteriores e cerebrais posteriores. Permite circulação colateral se uma artéria for obstruída lentamente.",
      relacoes: "Em volta do quiasma óptico e do infundíbulo da hipófise.",
      vasos: "Une carótidas internas e basilar.",
      nervos: "Nervo oculomotor junto à comunicante posterior.",
      clinica:
        "Local típico de aneurismas saculares (sobretudo na comunicante anterior), causa de hemorragia subaracnóidea ('a pior dor de cabeça da vida'). Aneurisma da comunicante posterior comprime o oculomotor.",
    },
  ),

  /* ---------------- cabeça e pescoço: veias ---------------- */
  v(
    "seios-da-dura-mater",
    "veias-da-cabeca-e-do-pescoco",
    "Seios da dura-máter",
    "Sinus durae matris",
    "Cabeça",
    {
      resumo:
        "Canais venosos entre as lâminas da dura-máter que drenam o encéfalo para as veias jugulares internas.",
      descricao:
        "O seio sagital superior corre na foice do cérebro até a confluência dos seios; daí os seios transversos seguem pelo occipital e continuam como seios sigmoides até o forame jugular. Não têm válvulas.",
      acidentes: [
        {
          tipo: "seio",
          nome: "Seio sagital superior",
          desc: "Na margem superior da foice; recebe o líquor pelas granulações aracnóideas.",
        },
        {
          tipo: "seio",
          nome: "Confluência dos seios",
          desc: "Junto à protuberância occipital interna.",
        },
        {
          tipo: "seio",
          nome: "Seios transverso e sigmoide",
          desc: "Levam o sangue ao forame jugular.",
        },
        {
          tipo: "seio",
          nome: "Seio cavernoso",
          desc: "Ao lado da sela turca; contém a carótida interna e o nervo abducente.",
        },
      ],
      relacoes: "Sulcos dos seios na face interna do crânio.",
      vasos: "Recebem as veias cerebrais e emissárias; drenam para a jugular interna.",
      nervos: "—",
      clinica:
        "Infecções da face (triângulo de perigo) podem chegar ao seio cavernoso pela veia oftálmica: trombose do seio cavernoso. Trombose venosa cerebral causa cefaleia e convulsões.",
    },
  ),
  v(
    "veia-jugular-externa",
    "veias-da-cabeca-e-do-pescoco",
    "Veia jugular externa",
    "Vena jugularis externa",
    "Pescoço",
    {
      resumo:
        "Veia superficial que desce sobre o esternocleidomastóideo até a subclávia.",
      descricao:
        "Forma-se atrás do ângulo da mandíbula (união da retromandibular posterior com a auricular posterior) e drena couro cabeludo e face.",
      relacoes: "Sob o platisma, cruzando o esternocleidomastóideo.",
      vasos: "Drena para a veia subclávia.",
      nervos: "Paralela ao nervo auricular magno.",
      clinica:
        "Turgência jugular (com o paciente a 45°) indica pressão venosa central elevada, como na insuficiência cardíaca direita.",
    },
  ),

  /* ---------------- membro superior ---------------- */
  v(
    "arteria-axilar",
    "arterias-do-membro-superior",
    "Artéria axilar",
    "Arteria axillaris",
    "Axila",
    {
      resumo:
        "Continuação da subclávia da margem lateral da 1ª costela à margem inferior do redondo maior.",
      descricao:
        "Dividida em três partes pelo músculo peitoral menor. Ramos: torácica superior; toracoacromial e torácica lateral; subescapular e circunflexas anterior e posterior do úmero.",
      relacoes:
        "Envolvida pelos fascículos do plexo braquial e acompanhada pela veia axilar (medial).",
      vasos: "Continua como artéria braquial.",
      nervos: "Fascículos lateral, medial e posterior do plexo braquial.",
      clinica:
        "Anastomoses em volta da escápula permitem ligá-la entre o tronco tireocervical e a subescapular.",
    },
  ),
  v(
    "arteria-braquial",
    "arterias-do-membro-superior",
    "Artéria braquial",
    "Arteria brachialis",
    "Membro superior",
    {
      resumo:
        "Principal artéria do braço; desce medial ao bíceps e se divide em radial e ulnar na fossa cubital.",
      descricao:
        "Começa na margem inferior do redondo maior; dá a braquial profunda e as colaterais ulnares; na fossa cubital fica medial ao tendão do bíceps, sob a aponeurose bicipital.",
      acidentes: [
        {
          tipo: "fossa",
          nome: "Fossa cubital",
          desc: "Ordem de lateral para medial: tendão do bíceps, artéria braquial, nervo mediano.",
        },
      ],
      relacoes: "Acompanhada pelo nervo mediano, que a cruza de lateral para medial.",
      vasos: "Ramos: braquial profunda, colaterais ulnares, radial e ulnar.",
      nervos: "Nervo mediano.",
      clinica:
        "É onde se mede a pressão arterial (esfigmomanômetro) e se ausculta o pulso. Fratura supracondiliar do úmero em crianças pode lesá-la (contratura isquêmica de Volkmann).",
    },
  ),
  v(
    "arteria-braquial-profunda",
    "arterias-do-membro-superior",
    "Artéria braquial profunda",
    "Arteria profunda brachii",
    "Membro superior",
    {
      resumo: "Ramo da braquial que acompanha o nervo radial no sulco do nervo radial.",
      descricao:
        "Irriga o tríceps e participa da rede articular do cotovelo pelas colaterais média e radial.",
      relacoes: "No sulco do nervo radial, atrás do úmero.",
      vasos: "Origem: braquial.",
      nervos: "Nervo radial.",
      clinica: "Lesada com o nervo radial nas fraturas da diáfise do úmero.",
    },
  ),
  v(
    "arteria-radial",
    "arterias-do-membro-superior",
    "Artéria radial",
    "Arteria radialis",
    "Membro superior",
    {
      resumo:
        "Ramo lateral da braquial; desce pelo antebraço até o punho, onde se palpa o pulso.",
      descricao:
        "Corre sob o braquiorradial, fica superficial no punho (lateral ao flexor radial do carpo), passa pela tabaqueira anatômica e entra na palma para formar o arco palmar profundo.",
      relacoes:
        "No punho, entre o tendão do braquiorradial e o do flexor radial do carpo.",
      vasos:
        "Ramos: recorrente radial, palmar superficial, principal do polegar; forma o arco palmar profundo.",
      nervos: "Ramo superficial do nervo radial no antebraço.",
      clinica:
        "Local do pulso radial, da gasometria arterial e do acesso para cateterismo cardíaco. Teste de Allen avalia a circulação colateral pela ulnar antes de puncionar.",
    },
  ),
  v(
    "arteria-ulnar",
    "arterias-do-membro-superior",
    "Artéria ulnar",
    "Arteria ulnaris",
    "Membro superior",
    {
      resumo:
        "Ramo medial da braquial; desce pelo lado medial do antebraço e forma o arco palmar superficial.",
      descricao:
        "Dá a artéria interóssea comum logo na origem; no punho passa lateral ao pisiforme, pelo canal de Guyon, junto com o nervo ulnar.",
      relacoes: "Sob o flexor ulnar do carpo; lateral ao nervo ulnar no punho.",
      vasos:
        "Ramos: recorrentes ulnares, interóssea comum (anterior e posterior); arco palmar superficial.",
      nervos: "Nervo ulnar.",
      clinica:
        "Síndrome do martelo hipotenar: trauma repetido na palma lesa a ulnar no canal de Guyon.",
    },
  ),
  v(
    "arcos-palmares",
    "arterias-do-membro-superior",
    "Arcos palmares superficial e profundo",
    "Arcus palmaris superficialis et profundus",
    "Mão",
    {
      resumo: "Anastomoses da radial e da ulnar na palma que dão as artérias digitais.",
      descricao:
        "O arco superficial (principalmente da ulnar) fica no nível da margem distal do polegar estendido e dá as digitais palmares comuns; o profundo (principalmente da radial) fica cerca de 1 cm acima, sobre as bases dos metacarpais.",
      relacoes:
        "O superficial sob a aponeurose palmar; o profundo sob os tendões flexores.",
      vasos: "Unem radial e ulnar.",
      nervos:
        "Ramos digitais dos nervos mediano e ulnar acompanham as artérias digitais.",
      clinica:
        "Graças aos arcos, a mão sobrevive à lesão de uma das artérias do antebraço (teste de Allen).",
    },
  ),
  v("veia-axilar", "veias-do-membro-superior", "Veia axilar", "Vena axillaris", "Axila", {
    resumo:
      "Formada pela união da basílica com as veias braquiais; continua como subclávia na 1ª costela.",
    descricao:
      "Recebe a veia cefálica e as tributárias correspondentes aos ramos da artéria axilar.",
    relacoes: "Medial à artéria axilar.",
    vasos: "Continua como veia subclávia.",
    nervos: "Fascículo medial do plexo braquial entre ela e a artéria.",
    clinica:
      "Trombose de esforço (Paget-Schroetter) em quem levanta peso ou faz movimentos repetidos acima da cabeça.",
  }),
  v(
    "veia-cefalica",
    "veias-do-membro-superior",
    "Veia cefálica",
    "Vena cephalica",
    "Membro superior",
    {
      resumo:
        "Veia superficial do lado lateral (radial) do membro superior; termina na veia axilar.",
      descricao:
        "Começa na rede venosa dorsal da mão, sobe pela margem lateral do antebraço e do bíceps e passa pelo sulco deltopeitoral, perfurando a fáscia clavipeitoral.",
      acidentes: [
        {
          tipo: "sulco",
          nome: "Sulco deltopeitoral",
          desc: "Entre o deltoide e o peitoral maior.",
        },
      ],
      relacoes:
        "Ao lado do ramo superficial do nervo radial no punho e do cutâneo lateral do antebraço.",
      vasos: "Liga-se à basílica pela veia intermédia do cotovelo.",
      nervos: "Nervo cutâneo lateral do antebraço.",
      clinica:
        "Usada para acesso venoso e para implantar marcapassos (no sulco deltopeitoral).",
    },
  ),
  v(
    "veia-basilica",
    "veias-do-membro-superior",
    "Veia basílica",
    "Vena basilica",
    "Membro superior",
    {
      resumo:
        "Veia superficial do lado medial (ulnar); perfura a fáscia no meio do braço e forma a veia axilar.",
      descricao:
        "Sobe pela margem medial do antebraço, passa na frente do epicôndilo medial e aprofunda-se no braço, unindo-se às veias braquiais.",
      relacoes: "Junto ao nervo cutâneo medial do antebraço.",
      vasos: "Recebe a veia intermédia do cotovelo.",
      nervos: "Nervo cutâneo medial do antebraço.",
      clinica:
        "Usada para cateteres centrais de inserção periférica (PICC) e fístulas arteriovenosas para hemodiálise.",
    },
  ),
  v(
    "veia-intermedia-do-cotovelo",
    "veias-do-membro-superior",
    "Veia intermédia do cotovelo",
    "Vena mediana cubiti",
    "Membro superior",
    {
      resumo:
        "Liga a cefálica à basílica na frente do cotovelo; a veia preferida para coleta de sangue.",
      descricao:
        "Cruza obliquamente a fossa cubital sobre a aponeurose bicipital, que a separa da artéria braquial e do nervo mediano.",
      relacoes: "Superficial à aponeurose bicipital.",
      vasos: "Une cefálica e basílica; tem padrão variável (em 'M' ou 'H').",
      nervos: "Ramos cutâneos do antebraço.",
      clinica:
        "Local mais comum de punção venosa; a aponeurose bicipital protege a artéria e o nervo de punções profundas.",
    },
  ),

  /* ---------------- tórax ---------------- */
  v(
    "arteria-toracica-interna",
    "arterias-do-torax",
    "Artéria torácica interna (mamária interna)",
    "Arteria thoracica interna",
    "Tórax",
    {
      resumo:
        "Ramo da subclávia que desce 1 cm lateral ao esterno, atrás das cartilagens costais.",
      descricao:
        "Dá as intercostais anteriores e ramos perfurantes (mama) e termina no 6º espaço em musculofrênica e epigástrica superior, que desce na bainha do reto.",
      relacoes: "Atrás das cartilagens costais e na frente da pleura.",
      vasos: "Origem: subclávia. Anastomosa-se com a epigástrica inferior.",
      nervos: "Acompanhada pelos ramos cutâneos anteriores dos intercostais.",
      clinica:
        "Enxerto preferido na revascularização do miocárdio (ponte de mamária para a descendente anterior), com ótima durabilidade.",
    },
  ),
  v(
    "arterias-intercostais-posteriores",
    "arterias-do-torax",
    "Artérias intercostais posteriores",
    "Arteriae intercostales posteriores",
    "Tórax",
    {
      resumo:
        "Ramos da aorta torácica (3º ao 11º espaço) que correm no sulco da costela.",
      descricao:
        "As duas primeiras vêm do tronco costocervical. Dão ramos dorsais (medula espinal e dorso) e se anastomosam na frente com as intercostais anteriores.",
      relacoes:
        "Feixe VAN: veia, artéria e nervo de cima para baixo no sulco da costela.",
      vasos: "Origem: aorta torácica.",
      nervos: "Nervos intercostais logo abaixo.",
      clinica:
        "Na coarctação da aorta dilatam-se como circulação colateral e corroem as costelas (sinal de Roesler na radiografia).",
    },
  ),
  v("sistema-azigo", "veias-do-torax", "Sistema ázigo", "Systema venae azygos", "Tórax", {
    resumo:
      "Veias ázigo (direita) e hemiázigo (esquerda) que drenam a parede do tórax e desembocam na veia cava superior.",
    descricao:
      "A ázigo sobe à direita dos corpos vertebrais, arqueia sobre a raiz do pulmão direito no nível de T4 e entra na cava superior. A hemiázigo sobe à esquerda e cruza para a ázigo por volta de T8.",
    relacoes: "Atrás do esôfago, à direita da aorta e do ducto torácico.",
    vasos:
      "Recebe as intercostais posteriores, esofágicas e bronquiais; liga as cavas superior e inferior.",
    nervos: "Tronco simpático lateral a ela.",
    clinica:
      "Via colateral importante na obstrução de uma das cavas. Na hipertensão porta, as veias esofágicas que drenam para a ázigo formam varizes.",
  }),

  /* ---------------- abdome e pelve ---------------- */
  v(
    "arteria-testicular",
    "arterias-do-abdome-e-da-pelve",
    "Artéria testicular (gonadal)",
    "Arteria testicularis",
    "Abdome / Pelve",
    {
      resumo:
        "Ramo fino da aorta abaixo das renais; desce pelo retroperitônio e pelo canal inguinal até o testículo.",
      descricao:
        "Faz parte do funículo espermático. Na mulher, a artéria correspondente é a ovárica, que vai ao ovário pelo ligamento suspensor.",
      relacoes:
        "Cruza o ureter pela frente; no canal inguinal, dentro do funículo espermático.",
      vasos: "Origem: aorta abdominal (L2).",
      nervos: "Plexo testicular (T10).",
      clinica:
        "A origem alta (perto do rim) explica a dor testicular referida no abdome e a disseminação linfática do câncer testicular para linfonodos para-aórticos. Torção testicular obstrui o fluxo.",
    },
  ),
  v(
    "veia-testicular",
    "veias-do-abdome-e-da-pelve",
    "Veia testicular (gonadal)",
    "Vena testicularis",
    "Abdome / Pelve",
    {
      resumo:
        "Sai do plexo pampiniforme; a direita drena na cava inferior e a esquerda na veia renal esquerda.",
      descricao:
        "No funículo forma o plexo pampiniforme, que esfria o sangue arterial que chega ao testículo.",
      relacoes: "Acompanha a artéria testicular.",
      vasos: "Direita → cava inferior; esquerda → renal esquerda (em ângulo reto).",
      nervos: "Plexo testicular.",
      clinica:
        "Varicocele é mais comum à esquerda (drenagem em ângulo reto na renal). Varicocele de surgimento súbito à esquerda pode indicar tumor renal.",
    },
  ),
  v(
    "arterias-gluteas",
    "arterias-do-abdome-e-da-pelve",
    "Artérias glúteas superior e inferior",
    "Arteriae gluteae",
    "Pelve / Região glútea",
    {
      resumo:
        "Ramos da ilíaca interna que saem pelo forame isquiático maior acima e abaixo do piriforme.",
      descricao:
        "A glútea superior irriga os glúteos médio e mínimo; a inferior, o glúteo máximo, e participa da anastomose cruzada da coxa.",
      relacoes: "Acompanham os nervos glúteos superior e inferior.",
      vasos: "Origem: ilíaca interna.",
      nervos: "Nervos glúteos superior e inferior.",
      clinica: "Lesadas em fraturas da pelve, com sangramento retroperitoneal intenso.",
    },
  ),

  /* ---------------- membro inferior ---------------- */
  v(
    "arteria-femoral",
    "arterias-do-membro-inferior",
    "Artéria femoral",
    "Arteria femoralis",
    "Membro inferior",
    {
      resumo:
        "Continuação da ilíaca externa abaixo do ligamento inguinal; desce pelo trígono femoral e pelo canal dos adutores.",
      descricao:
        "No ponto médio inguinal o pulso é palpável. Dá a femoral profunda e termina no hiato dos adutores, continuando como poplítea.",
      acidentes: [
        {
          tipo: "fossa",
          nome: "Trígono femoral",
          desc: "De lateral para medial: nervo, artéria, veia (NAV).",
        },
        {
          tipo: "forame",
          nome: "Canal dos adutores e hiato dos adutores",
          desc: "Passagem para a fossa poplítea.",
        },
      ],
      relacoes: "Lateral à veia femoral; sob o sartório no canal dos adutores.",
      vasos:
        "Ramos: epigástrica superficial, circunflexa ilíaca superficial, pudendas externas, femoral profunda, descendente do joelho.",
      nervos:
        "Nervo femoral (lateral, fora da bainha) e nervo safeno no canal dos adutores.",
      clinica:
        "Acesso para cateterismo e angiografia; pulso femoral no ponto médio entre a EIAS e a sínfise púbica. Aterosclerose do canal dos adutores causa claudicação.",
    },
  ),
  v(
    "arteria-femoral-profunda",
    "arterias-do-membro-inferior",
    "Artéria femoral profunda",
    "Arteria profunda femoris",
    "Membro inferior",
    {
      resumo: "Principal artéria da coxa; dá as circunflexas femorais e as perfurantes.",
      descricao:
        "Nasce 3–4 cm abaixo do ligamento inguinal e desce atrás do adutor longo.",
      relacoes: "Separada da femoral pelo adutor longo.",
      vasos: "Ramos: circunflexas femorais medial e lateral, quatro perfurantes.",
      nervos: "—",
      clinica:
        "A circunflexa femoral medial é a principal artéria da cabeça do fêmur: lesada nas fraturas do colo (necrose avascular).",
    },
  ),
  v(
    "arteria-poplitea",
    "arterias-do-membro-inferior",
    "Artéria poplítea",
    "Arteria poplitea",
    "Membro inferior",
    {
      resumo:
        "Continuação da femoral pela fossa poplítea; a estrutura mais profunda do feixe.",
      descricao:
        "Dá as artérias geniculares e se divide, na margem inferior do poplíteo, em tibial anterior e tronco tibiofibular.",
      relacoes:
        "De superficial para profundo: nervo tibial, veia poplítea, artéria poplítea (encostada no fêmur).",
      vasos: "Ramos: cinco geniculares, surais, tibiais.",
      nervos: "Nervo tibial, superficial a ela.",
      clinica:
        "Pulso difícil de palpar (joelho fletido). Lesada em luxações do joelho. Aneurisma poplíteo é o aneurisma periférico mais comum.",
    },
  ),
  v(
    "arteria-tibial-anterior",
    "arterias-do-membro-inferior",
    "Artéria tibial anterior",
    "Arteria tibialis anterior",
    "Membro inferior",
    {
      resumo:
        "Atravessa a membrana interóssea e desce no compartimento anterior da perna.",
      descricao:
        "No tornozelo passa entre os tendões do tibial anterior e do extensor longo do hálux e continua como artéria dorsal do pé.",
      relacoes: "Acompanhada pelo nervo fibular profundo.",
      vasos: "Origem: poplítea.",
      nervos: "Nervo fibular profundo.",
      clinica: "Síndrome compartimental anterior compromete artéria e nervo.",
    },
  ),
  v(
    "arteria-dorsal-do-pe",
    "arterias-do-membro-inferior",
    "Artéria dorsal do pé",
    "Arteria dorsalis pedis",
    "Pé",
    {
      resumo:
        "Continuação da tibial anterior no dorso do pé; pulso palpável lateral ao tendão do extensor longo do hálux.",
      descricao:
        "Dá a arqueada e a primeira metatarsal dorsal e se une ao arco plantar pelo primeiro espaço.",
      relacoes: "Lateral ao tendão do extensor longo do hálux.",
      vasos: "Continua a tibial anterior.",
      nervos: "Ramo terminal do fibular profundo.",
      clinica:
        "Pulso pedioso avaliado na doença arterial periférica e no pé diabético; ausente em cerca de 10% das pessoas normais.",
    },
  ),
  v(
    "arteria-tibial-posterior",
    "arterias-do-membro-inferior",
    "Artéria tibial posterior",
    "Arteria tibialis posterior",
    "Membro inferior",
    {
      resumo:
        "Desce no compartimento posterior da perna e passa atrás do maléolo medial.",
      descricao: "No túnel do tarso divide-se em artérias plantares medial e lateral.",
      relacoes:
        "No maléolo medial: tibial posterior, flexor longo dos dedos, ARTÉRIA, veia, nervo, flexor longo do hálux ('Tom, Dick And Very Nervous Harry').",
      vasos: "Ramos: fibular, plantares.",
      nervos: "Nervo tibial.",
      clinica: "Pulso tibial posterior palpável entre o maléolo medial e o calcâneo.",
    },
  ),
  v(
    "arteria-fibular",
    "arterias-do-membro-inferior",
    "Artéria fibular",
    "Arteria fibularis",
    "Membro inferior",
    {
      resumo: "Maior ramo da tibial posterior; desce junto à fíbula.",
      descricao:
        "Irriga o compartimento lateral e a fíbula e termina em ramos calcâneos laterais.",
      relacoes: "Dentro do flexor longo do hálux, junto à fíbula.",
      vasos: "Origem: tibial posterior.",
      nervos: "—",
      clinica:
        "Sua relação com a fíbula permite o retalho livre de fíbula vascularizado para reconstrução da mandíbula.",
    },
  ),
  v(
    "arterias-plantares",
    "arterias-do-membro-inferior",
    "Artérias plantares e arco plantar",
    "Arteriae plantares",
    "Pé",
    {
      resumo:
        "Ramos terminais da tibial posterior; a plantar lateral forma o arco plantar com a dorsal do pé.",
      descricao: "O arco plantar profundo dá as metatarsais plantares e as digitais.",
      relacoes: "Acompanhadas pelos nervos plantares.",
      vasos: "Unem tibial posterior e dorsal do pé.",
      nervos: "Nervos plantares medial e lateral.",
      clinica:
        "Doença de pequenos vasos no diabetes compromete essas artérias (úlceras do pé).",
    },
  ),
  v(
    "veia-femoral",
    "veias-do-membro-inferior",
    "Veia femoral",
    "Vena femoralis",
    "Membro inferior",
    {
      resumo:
        "Continuação da poplítea; sobe medial à artéria femoral e passa sob o ligamento inguinal como ilíaca externa.",
      descricao:
        "Recebe a safena magna no hiato safeno, 3–4 cm abaixo do ligamento inguinal.",
      relacoes:
        "Medial à artéria femoral, dentro da bainha femoral; medial a ela fica o canal femoral.",
      vasos: "Recebe a femoral profunda e a safena magna.",
      nervos: "—",
      clinica:
        "Local de acesso venoso central (1 cm medial ao pulso femoral). Trombose venosa profunda iliofemoral pode causar embolia pulmonar.",
    },
  ),
  v(
    "veia-poplitea",
    "veias-do-membro-inferior",
    "Veia poplítea",
    "Vena poplitea",
    "Membro inferior",
    {
      resumo:
        "Formada pelas veias tibiais; sobe pela fossa poplítea entre o nervo e a artéria.",
      descricao:
        "Recebe a safena parva e continua como veia femoral no hiato dos adutores.",
      relacoes: "Entre o nervo tibial (superficial) e a artéria poplítea (profunda).",
      vasos: "Recebe a safena parva.",
      nervos: "Nervo tibial.",
      clinica: "Local comum de trombose venosa profunda (dor e edema da panturrilha).",
    },
  ),
  v(
    "veia-safena-magna",
    "veias-do-membro-inferior",
    "Veia safena magna",
    "Vena saphena magna",
    "Membro inferior",
    {
      resumo:
        "A veia mais longa do corpo: do dorso do pé, na frente do maléolo medial, até a veia femoral na virilha.",
      descricao:
        "Sobe pela face medial da perna, passa atrás do côndilo medial do fêmur e atravessa o hiato safeno. Tem 10–20 válvulas e várias veias perfurantes que a ligam às veias profundas.",
      acidentes: [
        {
          tipo: "parte",
          nome: "Na frente do maléolo medial",
          desc: "Sempre presente aí: acesso venoso de urgência (dissecção).",
        },
        {
          tipo: "forame",
          nome: "Hiato safeno",
          desc: "Abertura na fáscia lata onde entra na femoral.",
        },
      ],
      relacoes: "Acompanhada pelo nervo safeno na perna.",
      vasos: "Drena para a veia femoral.",
      nervos: "Nervo safeno.",
      clinica:
        "Varizes por insuficiência das válvulas. É o enxerto venoso mais usado na revascularização do miocárdio (ponte de safena).",
    },
  ),
  v(
    "veia-safena-parva",
    "veias-do-membro-inferior",
    "Veia safena parva",
    "Vena saphena parva",
    "Membro inferior",
    {
      resumo:
        "Começa atrás do maléolo lateral e sobe pela panturrilha até a veia poplítea.",
      descricao:
        "Corre entre as cabeças do gastrocnêmio e perfura a fáscia na fossa poplítea.",
      relacoes: "Acompanhada pelo nervo sural.",
      vasos: "Drena para a veia poplítea.",
      nervos: "Nervo sural.",
      clinica:
        "Também sofre varizes; na cirurgia, o nervo sural junto dela pode ser lesado.",
    },
  ),
];
