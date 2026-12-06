"""Questões novas, escritas à mão, no formato do Anatomia em Questões.

Foco nas áreas que tinham poucas questões no banco original: membro inferior,
sistema muscular, urinário e genitais masculino e feminino, com todos os tipos
(múltipla escolha, V/F, associação, sequência, lacunas e discursiva).
Gera src/questoes/data/questoes-novas.json.
"""
import json

REFS = [
    "Moore KL, Dalley AF, Agur AMR. Anatomia orientada para a clínica. 8ª ed. Guanabara Koogan, 2019.",
    "Netter FH. Atlas de Anatomia Humana. 7ª ed. Elsevier, 2019.",
    "Tortora GJ, Nielsen MT. Princípios de Anatomia Humana. 12ª ed. Guanabara Koogan, 2013.",
]
SUB = {
    "mc": "Múltipla escolha",
    "vf": "Verdadeiro ou falso com múltipla escolha",
    "assoc": "Associação de colunas",
    "seq": "Sequência anatômica",
    "gap": "Preenchimento de lacunas",
    "disc": "Discursiva",
}
Q = []


def add(k, s, a, n, r, **campos):
    q = {"k": k, "sub": SUB[k], "s": s, "a": a, "n": n, "r": r, "img": None,
         "added": "2026-12-05", "refs": REFS,
         "tags": [a.split(" · ")[0], r, SUB[k]]}
    q.update(campos)
    q["id"] = 10001 + len(Q)
    Q.append(q)


def vf(itens, gabarito, comentarios):
    """Monta as 5 alternativas de sequência V/F com explicação de cada uma."""
    certa = " – ".join(gabarito)
    import itertools
    todas = [" – ".join(c) for c in itertools.product("VF", repeat=len(itens))]
    outras = [x for x in todas if x != certa]
    # alternativas determinísticas: as que mais se parecem com a correta
    outras.sort(key=lambda x: (sum(a != b for a, b in zip(x.split(" – "), gabarito)), x))
    opcoes = [certa] + outras[:4]
    ordem = [2, 0, 4, 1, 3]
    opcoes = [opcoes[i] for i in ordem]
    c = opcoes.index(certa)
    ex = []
    romanos = ["I", "II", "III", "IV", "V"]
    for o in opcoes:
        if o == certa:
            ex.append("Sequência correta: todas as afirmativas foram julgadas corretamente.")
        else:
            erros = [romanos[i] for i, (a, b) in enumerate(zip(o.split(" – "), gabarito)) if a != b]
            ex.append("Erra em " + ", ".join(erros) + ".")
    return dict(it=itens, o=opcoes, c=c, ex=ex, e=list(zip(gabarito, comentarios)))


MI, MS = "Membro inferior", "Membro superior"
MUSC, ESQ, URI, GEN = "Sistema Muscular", "Sistema Esquelético", "Sistema Urinário", "Sistema Genital"

# ---------------------------------------------------------------- membro inferior
add("mc", MUSC, "Miologia · Região glútea", 3, MI,
    t="Um paciente, ao apoiar-se só no membro inferior direito, deixa a pelve cair do lado esquerdo (sinal de Trendelenburg positivo à direita). Qual nervo provavelmente está lesado?",
    o=["Nervo glúteo inferior direito", "Nervo glúteo superior direito", "Nervo femoral direito", "Nervo obturatório esquerdo", "Nervo isquiático esquerdo"],
    c=1,
    ex=["Inerva o glúteo máximo (extensão do quadril); sua lesão dificulta subir escadas, não causa Trendelenburg.",
        "Correta. Inerva glúteo médio e mínimo, que mantêm a pelve nivelada no apoio unipodal; a pelve cai do lado oposto ao lesado.",
        "Inerva o quadríceps: a lesão compromete a extensão do joelho.",
        "Inerva os adutores; não sustenta a pelve no apoio unipodal.",
        "O lado do apoio é o direito; além disso o isquiático não inerva os glúteos médio e mínimo."],
    j="Os abdutores do quadril do lado de apoio (glúteos médio e mínimo, nervo glúteo superior) seguram a pelve; se falham, a pelve cai para o lado do membro que está no ar.")

add("mc", MUSC, "Miologia · Perna", 2, MI,
    t="Uma fratura do colo da fíbula lesou o nervo fibular comum. Qual alteração da marcha é esperada?",
    o=["Marcha com pé caído (escarvante) por perda da dorsiflexão",
        "Incapacidade de ficar na ponta dos pés",
        "Joelho que cede por perda da extensão",
        "Queda da pelve para o lado oposto",
        "Perda da flexão do joelho"],
    c=0,
    ex=["Correta. O fibular comum dá o fibular profundo (dorsiflexores) e o superficial (eversores): o pé cai e arrasta, e o paciente eleva muito o joelho.",
        "A flexão plantar depende do tríceps sural, inervado pelo nervo tibial.",
        "A extensão do joelho é do quadríceps (nervo femoral).",
        "É o sinal de Trendelenburg, por lesão do nervo glúteo superior.",
        "A flexão do joelho é feita pelos isquiotibiais (nervo isquiático, parte tibial)."],
    j="O nervo fibular comum contorna o colo da fíbula logo abaixo da pele, o ponto mais vulnerável do nervo no membro inferior.")

add("mc", ESQ, "Artrologia · Joelho", 3, MI,
    t="No teste da gaveta anterior, a tíbia desliza para a frente em relação ao fêmur. Qual estrutura está rompida?",
    o=["Ligamento cruzado posterior", "Ligamento colateral tibial", "Ligamento cruzado anterior", "Menisco lateral", "Ligamento da patela"],
    c=2,
    ex=["Impede o deslizamento posterior da tíbia (gaveta posterior).",
        "Resiste ao valgo; é testado com estresse em valgo.",
        "Correta. O LCA vai da área intercondilar anterior da tíbia à face medial do côndilo lateral do fêmur e impede a anteriorização da tíbia.",
        "Lesões meniscais dão dor na interlinha e bloqueio, não gaveta.",
        "Sua ruptura impede a extensão ativa do joelho."],
    j="A tríade infeliz (de O'Donoghue) associa lesão do LCA, do colateral tibial e do menisco medial.")

add("assoc", MUSC, "Miologia · Compartimentos da coxa e da perna", 3, MI,
    t="Associe cada compartimento ao seu nervo principal.",
    left=["Compartimento anterior da coxa", "Compartimento medial da coxa", "Compartimento posterior da coxa",
          "Compartimento anterior da perna", "Compartimento lateral da perna", "Compartimento posterior da perna"],
    right=["Nervo tibial", "Nervo fibular superficial", "Nervo femoral", "Nervo isquiático (parte tibial)",
           "Nervo obturatório", "Nervo fibular profundo"],
    ans=[2, 4, 3, 5, 1, 0],
    j="Regra prática: cada compartimento tem um nervo; na perna, anterior = fibular profundo, lateral = fibular superficial, posterior = tibial.")

add("vf", ESQ, "Osteologia · Fêmur e quadril", 3, MI,
    t="Julgue as afirmativas como verdadeiras (V) ou falsas (F) e assinale a sequência correta.",
    **vf(["O trocanter maior recebe a inserção dos glúteos médio e mínimo.",
          "O trocanter menor recebe a inserção do músculo iliopsoas.",
          "A linha áspera fica na face anterior do corpo do fêmur.",
          "O tubérculo do adutor recebe a parte isquiotibial do adutor magno."],
         ["V", "V", "F", "V"],
         ["Os abdutores do quadril se inserem nas faces lateral e anterior do trocanter maior.",
          "O tendão comum do psoas maior e do ilíaco se insere no trocanter menor.",
          "A linha áspera fica na face posterior; nela se fixam adutores, vastos e a cabeça curta do bíceps femoral.",
          "É o ponto de inserção da parte 'isquiotibial' do adutor magno, acima do epicôndilo medial."]),
    j="O fêmur tem relevos que marcam as inserções musculares: trocanteres no quadril, linha áspera atrás, tubérculo do adutor embaixo.")

add("seq", ESQ, "Osteologia · Pé", 2, MI,
    t="Ordene os ossos do arco longitudinal medial do pé, de posterior para anterior.",
    correct=["Calcâneo", "Tálus", "Navicular", "Cuneiformes medial, intermédio e lateral", "Três primeiros metatarsais"],
    start=["Navicular", "Três primeiros metatarsais", "Calcâneo", "Cuneiformes medial, intermédio e lateral", "Tálus"],
    j="A cabeça do tálus é a 'pedra angular' do arco medial, sustentada pelo ligamento calcaneonavicular plantar (mola) e pelo tibial posterior.")

add("gap", MUSC, "Miologia · Perna", 2, MI,
    t="Complete sobre o tríceps sural.",
    texto="O tríceps sural é formado pelo gastrocnêmio e pelo {0}; os dois se unem no tendão do {1}, que se insere na tuberosidade do calcâneo. São inervados pelo nervo {2} e fazem a {3} do pé.",
    blanks=[{"o": ["tibial anterior", "sóleo", "plantar"], "c": 1},
            {"o": ["calcâneo", "tibial posterior", "fibular longo"], "c": 0},
            {"o": ["fibular profundo", "tibial", "femoral"], "c": 1},
            {"o": ["dorsiflexão", "flexão plantar", "eversão"], "c": 1}],
    j="O reflexo aquileu testa a raiz S1. A ruptura do tendão do calcâneo impede ficar na ponta dos pés.")

add("mc", MUSC, "Miologia · Coxa", 2, MI,
    t="Qual músculo é o mais longo do corpo e forma o limite lateral do trígono femoral?",
    o=["Grácil", "Adutor longo", "Sartório", "Reto femoral", "Tensor da fáscia lata"],
    c=2,
    ex=["É longo, mas fica medialmente na coxa.",
        "Forma o limite medial do trígono femoral.",
        "Correta. Vai da espinha ilíaca anterossuperior à face medial da tíbia (pata de ganso) e cruza a coxa obliquamente.",
        "Fica no centro da face anterior da coxa.",
        "Fica na face lateral do quadril."],
    j="Trígono femoral: ligamento inguinal (base), sartório (lateral) e adutor longo (medial); contém nervo, artéria e veia femorais (de lateral para medial: NAV).")

add("disc", MUSC, "Miologia · Pé", 4, MI,
    t="Explique como os músculos e ligamentos mantêm os arcos do pé e cite uma consequência clínica da falha desses mecanismos.",
    modelo="Os arcos longitudinal medial, longitudinal lateral e transverso são mantidos pela forma dos ossos (tálus como pedra angular), por ligamentos (aponeurose plantar, ligamento plantar longo e curto, ligamento calcaneonavicular plantar, a 'mola') e por músculos: tibial posterior e flexores longos sustentam o arco medial; fibular longo e tibial anterior formam um estribo sob o pé; os intrínsecos plantares encurtam o pé. A falha do tibial posterior ou do ligamento mola leva ao pé plano adquirido do adulto; a fraqueza dos intrínsecos favorece dedos em garra.",
    pontos=["Cita os três arcos", "Papel do tálus e da aponeurose plantar", "Tibial posterior e fibular longo",
            "Ligamento calcaneonavicular plantar", "Consequência clínica (pé plano ou dedos em garra)"],
    j="")

# ---------------------------------------------------------------- membro superior e músculos
add("mc", MUSC, "Miologia · Manguito rotador", 2, MS,
    t="Qual músculo do manguito rotador é o mais lesado e passa sob o acrômio?",
    o=["Subescapular", "Redondo menor", "Infraespinal", "Supraespinal", "Redondo maior"],
    c=3,
    ex=["Fica na face anterior; roda medialmente e lesa-se menos.",
        "Roda lateralmente; raramente se rompe isolado.",
        "Roda lateralmente; lesa-se junto com o supraespinal nas roturas extensas.",
        "Correta. Seu tendão passa no espaço subacromial e sofre impacto entre o acrômio e o tubérculo maior.",
        "Não faz parte do manguito rotador."],
    j="Manguito rotador = SIRS (supraespinal, infraespinal, redondo menor, subescapular). O supraespinal inicia a abdução.")

add("assoc", MUSC, "Miologia · Plexo braquial", 3, MS,
    t="Associe cada lesão nervosa ao sinal clássico.",
    left=["Nervo radial", "Nervo ulnar", "Nervo mediano (no punho)", "Nervo torácico longo", "Nervo axilar"],
    right=["Escápula alada", "Mão caída", "Atrofia tenar e perda da oposição", "Perda da abdução do ombro além de 15°", "Mão em garra (4º e 5º dedos)"],
    ans=[1, 4, 2, 0, 3],
    j="O nervo axilar contorna o colo cirúrgico do úmero e inerva o deltoide e o redondo menor.")

add("mc", MUSC, "Miologia · Antebraço", 3, MS,
    t="Qual músculo é o principal supinador do antebraço quando o cotovelo está fletido?",
    o=["Supinador", "Braquiorradial", "Bíceps braquial", "Braquial", "Pronador redondo"],
    c=2,
    ex=["Supina com o cotovelo estendido ou contra pouca resistência.",
        "Leva o antebraço à posição intermediária; não é o supinador principal.",
        "Correta. Inserido na tuberosidade do rádio, é o supinador mais potente com o cotovelo fletido (ex.: apertar um parafuso).",
        "Só flete o cotovelo; insere-se na ulna.",
        "Faz pronação."],
    j="Por isso parafusos têm rosca para a direita: a supinação do destro é o movimento mais forte.")

add("gap", MUSC, "Miologia · Mão", 3, MS,
    t="Complete sobre os músculos intrínsecos da mão.",
    texto="Os interósseos {0} abduzem os dedos e os {1} aduzem. Os lumbricais fletem as articulações {2} e estendem as interfalângicas. A maioria dos intrínsecos é inervada pelo ramo profundo do nervo {3}.",
    blanks=[{"o": ["palmares", "dorsais", "lumbricais"], "c": 1},
            {"o": ["palmares", "dorsais", "tenares"], "c": 0},
            {"o": ["metacarpofalângicas", "radiocarpais", "carpometacarpais"], "c": 0},
            {"o": ["mediano", "radial", "ulnar"], "c": 2}],
    j="DAB (dorsais abduzem) e PAD (palmares aduzem). O mediano inerva a eminência tenar e os dois primeiros lumbricais.")

add("vf", MUSC, "Miologia · Dorso", 3, "Dorso",
    t="Julgue as afirmativas sobre os músculos do dorso.",
    **vf(["O eretor da espinha é formado, de lateral para medial, pelo iliocostal, longuíssimo e espinal.",
          "Os músculos intrínsecos do dorso são inervados pelos ramos ventrais dos nervos espinais.",
          "O trapézio é inervado pelo nervo acessório (NC XI).",
          "O latíssimo do dorso se insere no sulco intertubercular do úmero."],
         ["V", "F", "V", "V"],
         ["Mnemônico 'I Love Spine' (iliocostal, longuíssimo, espinal).",
          "São inervados pelos ramos dorsais; os ventrais inervam os músculos extrínsecos e os membros.",
          "Lesões do nervo acessório no trígono posterior causam queda do ombro.",
          "Insere-se no assoalho do sulco intertubercular, entre o peitoral maior e o redondo maior."]),
    j="Os extrínsecos superficiais (trapézio, latíssimo, romboides, levantador) ligam o tronco ao membro superior.")

add("mc", MUSC, "Miologia · Pescoço", 2, "Pescoço",
    t="Entre quais músculos passam a artéria subclávia e os troncos do plexo braquial?",
    o=["Esternocleidomastoideo e trapézio", "Escaleno anterior e escaleno médio", "Escaleno médio e escaleno posterior",
       "Longo do pescoço e escaleno anterior", "Omo-hioideo e esterno-hioideo"],
    c=1,
    ex=["Delimitam o trígono posterior do pescoço, não o hiato dos escalenos.",
        "Correta. É o hiato (fenda) dos escalenos; a veia subclávia passa à frente do escaleno anterior.",
        "Esses dois se fundem quase totalmente; não há passagem importante entre eles.",
        "O longo do pescoço é pré-vertebral e medial.",
        "São infra-hioideos, à frente da laringe."],
    j="Compressão nesse hiato (costela cervical, hipertrofia dos escalenos) causa a síndrome do desfiladeiro torácico.")

add("seq", MUSC, "Miologia · Parede abdominal", 2, "Abdome",
    t="Ordene as camadas da parede anterolateral do abdome, da pele até o peritônio (lateral à bainha do reto).",
    correct=["Pele", "Tela subcutânea (fáscias de Camper e de Scarpa)", "Músculo oblíquo externo",
             "Músculo oblíquo interno", "Músculo transverso do abdome", "Fáscia transversal",
             "Gordura extraperitoneal", "Peritônio parietal"],
    start=["Músculo transverso do abdome", "Pele", "Peritônio parietal", "Músculo oblíquo externo",
           "Fáscia transversal", "Tela subcutânea (fáscias de Camper e de Scarpa)", "Gordura extraperitoneal",
           "Músculo oblíquo interno"],
    j="As camadas são atravessadas na incisão de McBurney (apendicectomia), separando as fibras de cada músculo plano.")

# ---------------------------------------------------------------- urinário
add("mc", URI, "Sistema urinário · Ureter", 2, "Abdome",
    t="Um cálculo renal costuma ficar impactado em pontos de estreitamento do ureter. Qual NÃO é um desses pontos?",
    o=["Junção ureteropélvica", "Cruzamento com os vasos ilíacos", "Junção ureterovesical",
       "Cruzamento com os vasos gonadais", "Nenhuma das anteriores: todos são constrições"],
    c=3,
    ex=["É a primeira constrição, na saída da pelve renal.",
        "É a segunda constrição, na abertura superior da pelve.",
        "É a terceira e mais estreita.",
        "Correta. Os vasos gonadais cruzam o ureter à frente, mas esse ponto não é uma constrição clássica.",
        "Há uma alternativa que não é constrição."],
    j="A dor da cólica renal migra do flanco para a virilha conforme o cálculo desce.")

add("vf", URI, "Sistema urinário · Rim", 3, "Abdome",
    t="Julgue as afirmativas sobre o rim.",
    **vf(["No hilo renal, de anterior para posterior, encontram-se veia, artéria e pelve renal.",
          "O rim direito costuma ficar mais alto que o esquerdo.",
          "As artérias segmentares do rim são terminais, sem anastomoses importantes entre si.",
          "A veia renal esquerda passa à frente da aorta, abaixo da artéria mesentérica superior."],
         ["V", "F", "V", "V"],
         ["Mnemônico VAP.",
          "O direito fica mais baixo por causa do fígado.",
          "Por isso a oclusão de uma segmentar causa infarto do segmento correspondente.",
          "Pode ser comprimida entre a aorta e a mesentérica superior (síndrome do quebra-nozes)."]),
    j="")

add("seq", URI, "Sistema urinário · Vias urinárias", 1, "Abdome",
    t="Ordene o trajeto da urina desde a papila renal até o meio externo.",
    correct=["Papila renal", "Cálice menor", "Cálice maior", "Pelve renal", "Ureter", "Bexiga urinária", "Uretra"],
    start=["Ureter", "Cálice maior", "Uretra", "Papila renal", "Bexiga urinária", "Pelve renal", "Cálice menor"],
    j="A urina é levada pelos ureteres por peristalse, não só pela gravidade.")

add("mc", URI, "Sistema urinário · Uretra", 2, "Pelve",
    t="Qual parte da uretra masculina é a mais estreita, curta e menos distensível, e costuma se romper em fraturas pélvicas?",
    o=["Parte intramural", "Parte prostática", "Parte membranácea", "Parte esponjosa", "Fossa navicular"],
    c=2,
    ex=["Fica no colo da bexiga; é curta, mas não é a mais lesada em fraturas.",
        "É a mais larga e dilatável.",
        "Correta. Atravessa o esfíncter externo no espaço profundo do períneo, presa ao arco púbico.",
        "É a mais longa; rompe-se em quedas a cavaleiro.",
        "É uma dilatação dentro da glande."],
    j="Na mulher a uretra mede cerca de 4 cm, o que explica a maior frequência de cistites.")

add("gap", URI, "Sistema urinário · Bexiga", 2, "Pelve",
    t="Complete sobre a bexiga urinária.",
    texto="O {0} da bexiga é a área lisa entre os óstios dos dois ureteres e o óstio interno da uretra. O músculo da parede, o {1}, contrai na micção por ação do sistema {2}, que chega pelos nervos esplâncnicos pélvicos (S2–S4).",
    blanks=[{"o": ["fundo", "trígono", "ápice"], "c": 1},
            {"o": ["detrusor", "esfíncter externo", "levantador do ânus"], "c": 0},
            {"o": ["simpático", "parassimpático", "somático"], "c": 1}],
    j="O simpático (T11–L2) relaxa o detrusor e fecha o colo; o nervo pudendo controla o esfíncter externo voluntário.")

# ---------------------------------------------------------------- genital masculino
add("mc", GEN, "Sistema genital masculino · Testículo", 3, "Pelve",
    t="Para onde drena a linfa do testículo, o que é importante no estadiamento do câncer testicular?",
    o=["Linfonodos inguinais superficiais", "Linfonodos inguinais profundos", "Linfonodos lombares (para-aórticos)",
       "Linfonodos ilíacos externos", "Linfonodos poplíteos"],
    c=2,
    ex=["Recebem a linfa do escroto, não a do testículo.",
        "Recebem a linfa do pênis e de estruturas profundas do membro inferior.",
        "Correta. O testículo se forma no abdome e leva junto vasos e linfáticos; drena para os linfonodos ao lado da aorta, perto das veias renais.",
        "Drenam parte da pelve e do membro inferior.",
        "Drenam a perna e o pé."],
    j="Já a linfa do escroto vai para os inguinais superficiais: tumores de pele do escroto e do testículo se espalham por caminhos diferentes.")

add("seq", GEN, "Sistema genital masculino · Vias espermáticas", 2, "Pelve",
    t="Ordene o caminho do espermatozoide desde a sua produção até a uretra.",
    correct=["Túbulos seminíferos", "Rede do testículo", "Ductos eferentes", "Ducto do epidídimo",
             "Ducto deferente", "Ducto ejaculatório", "Uretra prostática"],
    start=["Ducto deferente", "Rede do testículo", "Uretra prostática", "Túbulos seminíferos",
           "Ducto ejaculatório", "Ductos eferentes", "Ducto do epidídimo"],
    j="O ducto ejaculatório se forma pela união da ampola do ducto deferente com o ducto da glândula seminal e se abre no colículo seminal.")

add("vf", GEN, "Sistema genital masculino · Próstata", 3, "Pelve",
    t="Julgue as afirmativas sobre a próstata.",
    **vf(["A hiperplasia prostática benigna acomete principalmente a zona de transição.",
          "A maioria dos carcinomas surge na zona periférica, palpável no toque retal.",
          "O plexo venoso prostático não tem comunicação com as veias vertebrais.",
          "Os ductos ejaculatórios atravessam a próstata e se abrem no colículo seminal."],
         ["V", "V", "F", "V"],
         ["A zona de transição envolve a uretra; por isso a hiperplasia causa jato fraco.",
          "A zona periférica fica junto ao reto.",
          "Comunica-se com o plexo vertebral, o que explica metástases ósseas na coluna.",
          "Ao lado deles abre-se o utrículo prostático."]),
    j="")

add("assoc", GEN, "Sistema genital · Homologias", 3, "Pelve",
    t="Associe cada estrutura masculina à sua homóloga feminina.",
    left=["Testículo", "Escroto", "Corpo esponjoso e bulbo do pênis", "Glândulas bulbouretrais", "Próstata", "Glande do pênis"],
    right=["Glândulas vestibulares maiores (de Bartholin)", "Ovário", "Glândulas parauretrais (de Skene)",
           "Glande do clitóris", "Lábios maiores", "Bulbos do vestíbulo"],
    ans=[1, 4, 5, 0, 2, 3],
    j="As homologias vêm do desenvolvimento a partir das mesmas estruturas embrionárias (gônada indiferenciada, tubérculo genital, pregas e saliências labioescrotais).")

# ---------------------------------------------------------------- genital feminino
add("mc", GEN, "Sistema genital feminino · Útero", 2, "Pelve",
    t="Qual é a posição mais comum do útero na mulher adulta?",
    o=["Retroversão e retroflexão", "Anteversão e anteflexão", "Anteversão e retroflexão",
       "Posição vertical, alinhada com a vagina", "Retroversão e anteflexão"],
    c=1,
    ex=["É uma variação (cerca de 20% das mulheres).",
        "Correta. O útero se inclina para a frente em relação à vagina (anteversão) e o corpo se dobra para a frente sobre o colo (anteflexão), apoiando-se na bexiga.",
        "Combinação incomum.",
        "Não é a posição habitual.",
        "Combinação incomum."],
    j="Anteversão = ângulo entre colo e vagina; anteflexão = ângulo entre corpo e colo.")

add("mc", GEN, "Sistema genital feminino · Tuba uterina", 2, "Pelve",
    t="Em qual parte da tuba uterina ocorre habitualmente a fecundação?",
    o=["Infundíbulo", "Ampola", "Istmo", "Parte uterina (intramural)", "Fímbrias"],
    c=1,
    ex=["Capta o oócito com as fímbrias, mas a fecundação ocorre um pouco adiante.",
        "Correta. A ampola é a parte mais longa e larga; é também o local mais comum da gravidez ectópica.",
        "É estreita, de parede espessa, perto do útero.",
        "Atravessa a parede do útero.",
        "São projeções do infundíbulo que envolvem o ovário."],
    j="A ruptura de uma gravidez ectópica tubária é emergência cirúrgica.")

add("vf", GEN, "Sistema genital feminino · Relações", 4, "Pelve",
    t="Julgue as afirmativas sobre as relações dos órgãos genitais femininos.",
    **vf(["A artéria uterina cruza por cima do ureter perto do colo do útero.",
          "A escavação retouterina (de Douglas) é o ponto mais baixo da cavidade peritoneal na mulher em pé.",
          "O ovário é totalmente coberto pelo peritônio visceral.",
          "O ligamento redondo do útero atravessa o canal inguinal até o lábio maior."],
         ["V", "V", "F", "V"],
         ["'A água (urina, no ureter) passa debaixo da ponte (artéria uterina)': risco na histerectomia.",
          "Coleções de sangue ou pus acumulam-se ali e podem ser puncionadas pelo fórnice posterior da vagina.",
          "O ovário é coberto por um epitélio próprio, não pelo peritônio; liga-se ao ligamento largo pelo mesovário.",
          "Na mulher o canal inguinal é ocupado pelo ligamento redondo."]),
    j="")

add("seq", GEN, "Sistema genital feminino · Trajeto do oócito", 1, "Pelve",
    t="Ordene o caminho do oócito desde a ovulação até a cavidade do útero.",
    correct=["Ovário (folículo maduro)", "Fímbrias", "Infundíbulo", "Ampola", "Istmo", "Parte uterina da tuba", "Cavidade do útero"],
    start=["Istmo", "Cavidade do útero", "Fímbrias", "Ovário (folículo maduro)", "Ampola", "Parte uterina da tuba", "Infundíbulo"],
    j="O transporte depende dos cílios do epitélio tubário e da peristalse; leva cerca de 3 a 4 dias.")

add("gap", GEN, "Sistema genital feminino · Útero", 3, "Pelve",
    t="Complete sobre a parede e a irrigação do útero.",
    texto="A parede do útero tem três camadas: o {0} (seroso), o miométrio e o {1}, que descama na menstruação. A artéria uterina é ramo da artéria {2} e sobe tortuosa ao lado do útero, anastomosando-se com a artéria {3}.",
    blanks=[{"o": ["perimétrio", "paramétrio", "endocárdio"], "c": 0},
            {"o": ["endométrio", "epimísio", "periósteo"], "c": 0},
            {"o": ["ilíaca externa", "ilíaca interna", "femoral"], "c": 1},
            {"o": ["ovárica", "renal", "epigástrica inferior"], "c": 0}],
    j="A ovárica vem diretamente da aorta (nível L2); a anastomose explica sangramentos que persistem após ligar só a uterina.")

add("disc", GEN, "Sistema genital feminino · Ligamentos e sustentação", 4, "Pelve",
    t="Descreva os meios de fixação do útero e explique por que a lesão do assoalho pélvico pode causar prolapso.",
    modelo="O útero é mantido em posição por ligamentos e pelo assoalho pélvico. O ligamento largo (dupla lâmina de peritônio) e o ligamento redondo dão pouca sustentação mecânica; os principais suportes são o ligamento transverso do colo (cardinal), os ligamentos uterossacrais e o anel pericervical, que prendem o colo à parede pélvica e ao sacro. Abaixo, o diafragma da pelve (levantador do ânus e coccígeo) e o corpo do períneo formam um assoalho ativo. Partos vaginais, envelhecimento e aumento crônico da pressão abdominal enfraquecem esses elementos, e o útero (ou bexiga e reto) desce pela vagina: prolapso uterino, cistocele, retocele.",
    pontos=["Ligamento largo e redondo (suporte fraco)", "Ligamentos cardinal e uterossacrais (suporte principal)",
            "Diafragma da pelve e corpo do períneo", "Fatores de risco (parto, idade, pressão abdominal)",
            "Tipos de prolapso"],
    j="")

json.dump(Q, open("../src/questoes/data/questoes-novas.json", "w"), ensure_ascii=False, indent=1)
print(len(Q), "questões novas")
