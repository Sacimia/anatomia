// Sistema urinário: rins, ureteres, bexiga e uretras masculina e feminina.

import { a } from "../esqueletico/util";

export default [
  {
    id: "vias-urinarias",
    nome: "Vias urinárias",
    latim: "Viae urinariae",
    regiao: "Abdome / Pelve",
    tipo: "grupo",
    grupo: null,
    resumo:
      "Rins, que produzem a urina, e as vias que a conduzem e armazenam: ureteres, bexiga e uretra.",
    descricao:
      "Os rins filtram cerca de 180 L de plasma por dia e produzem 1 a 2 L de urina. A urina desce pelos ureteres por peristalse, é armazenada na bexiga e eliminada pela uretra, cujo comprimento é muito diferente no homem (cerca de 20 cm) e na mulher (cerca de 4 cm).",
    pontos: [
      "Órgãos retroperitoneais: rins e ureteres",
      "Bexiga: subperitoneal, na pelve menor",
      "Uretra masculina também conduz o sêmen",
    ],
    clinica:
      "A uretra curta explica a maior frequência de infecções urinárias nas mulheres. Cálculos renais se impactam nas constrições do ureter.",
  },
  {
    id: "rim",
    nome: "Rim",
    animacao: "/nefron",
    latim: "Ren",
    regiao: "Abdome",
    grupo: "vias-urinarias",
    resumo:
      "Órgão retroperitoneal par, em forma de feijão, que filtra o sangue e produz a urina.",
    descricao:
      "Mede cerca de 11 × 6 × 3 cm e situa-se entre T12 e L3; o direito é um pouco mais baixo por causa do fígado. Envolto, de dentro para fora, pela cápsula fibrosa, gordura perirrenal, fáscia renal (de Gerota) e gordura pararrenal. A unidade funcional é o néfron (cerca de 1 milhão por rim): corpúsculo renal, túbulos e alça de Henle, drenando nos ductos coletores.",
    acidentes: [
      a(
        "parte",
        "Polo superior",
        "Mais largo e mais próximo da linha mediana; coberto pela glândula suprarrenal.",
        "polo-superior-rim",
      ),
      a(
        "parte",
        "Polo inferior",
        "Mais estreito; no direito fica cerca de 2 cm mais baixo.",
        "polo-inferior-rim",
      ),
      a(
        "linha",
        "Margem lateral",
        "Convexa, voltada para trás e para fora.",
        "margem-lateral-rim",
      ),
      a("linha", "Margem medial", "Côncava, com o hilo renal no meio."),
      a(
        "fossa",
        "Faces anterior e posterior",
        "A anterior relaciona-se com as vísceras; a posterior apoia-se no diafragma, psoas maior e quadrado do lombo.",
      ),
      a(
        "ostio",
        "Hilo renal",
        "Entrada do seio renal: de anterior para posterior, veia renal, artéria renal e pelve renal (VAP).",
        "hilo-renal",
      ),
      a(
        "seio",
        "Seio renal",
        "Cavidade central com a pelve, os cálices, vasos, nervos e gordura.",
        "seio-renal",
      ),
      a(
        "camada",
        "Cápsula fibrosa",
        "Envoltório fino e resistente, fácil de destacar do rim saudável.",
      ),
      a(
        "camada",
        "Córtex renal",
        "Camada externa, granulosa, com os corpúsculos renais; avança entre as pirâmides como colunas renais.",
        "cortex-renal",
      ),
      a(
        "camada",
        "Colunas renais",
        "Córtex que desce entre as pirâmides até o seio; por elas passam as artérias interlobares.",
        "colunas-renais",
      ),

      a("camada", "Pelve renal", "Expansão afunilada do ureter dentro do seio renal."),
    ],
    relacoes:
      "Posteriormente: diafragma, psoas maior, quadrado do lombo, transverso do abdome e 12ª costela. Anteriormente: fígado, duodeno e flexura direita do colo à direita; estômago, baço, pâncreas, jejuno e flexura esquerda à esquerda.",
    vasos:
      "Artéria renal (da aorta, nível L1–L2), que se divide em artérias segmentares terminais (sem anastomoses); veia renal para a veia cava inferior (a esquerda é mais longa e passa à frente da aorta).",
    nervos: "Plexo renal (simpático T10–L1); a dor renal vai do flanco à virilha.",
    clinica:
      "Cólica renal por cálculo. Biópsia renal pelo dorso. Rim em ferradura fica retido sob a artéria mesentérica inferior. A veia renal esquerda pode ser comprimida entre a aorta e a mesentérica superior (síndrome do quebra-nozes).",
  },
  {
    id: "ureter",
    nome: "Ureter",
    latim: "Ureter",
    regiao: "Abdome / Pelve",
    grupo: "vias-urinarias",
    resumo:
      "Tubo muscular de 25 a 30 cm que leva a urina da pelve renal à bexiga por peristalse.",
    descricao:
      "Desce sobre o psoas maior, cruza a bifurcação da artéria ilíaca comum na abertura superior da pelve, percorre a parede lateral da pelve e entra obliquamente na bexiga, o que funciona como válvula antirrefluxo.",
    acidentes: [
      a(
        "parte",
        "Parte abdominal",
        "Da pelve renal até a abertura superior da pelve, sobre o psoas maior.",
      ),
      a("parte", "Parte pélvica", "Na parede lateral da pelve, até a bexiga."),
      a(
        "parte",
        "Parte intramural",
        "Trajeto oblíquo de cerca de 2 cm dentro da parede da bexiga.",
      ),
      a(
        "ostio",
        "Junção ureteropélvica",
        "1ª constrição: saída da pelve renal.",
        "juncao-ureteropelvica",
      ),
      a(
        "parte",
        "Cruzamento dos vasos ilíacos",
        "2ª constrição, na abertura superior da pelve.",
        "cruzamento-iliaco",
      ),
      a(
        "ostio",
        "Junção ureterovesical",
        "3ª constrição e a mais estreita: entrada na bexiga.",
        "juncao-ureterovesical",
      ),
      a(
        "camada",
        "Parede",
        "Mucosa com urotélio, camada muscular (longitudinal interna e circular externa; uma terceira na parte inferior) e adventícia.",
      ),
    ],
    relacoes:
      "Cruzado anteriormente pelos vasos gonadais. No homem, o ducto deferente cruza acima dele perto da bexiga; na mulher, passa sob a artéria uterina, a 1–2 cm do colo do útero ('a água passa debaixo da ponte').",
    vasos:
      "Ramos das artérias renal, gonadal, aorta, ilíacas e vesicais (irrigação segmentar).",
    nervos: "Plexos renal, aórtico e hipogástrico (T11–L2).",
    clinica:
      "Cálculos impactam nas três constrições. O ureter pode ser lesado na histerectomia, ao ligar a artéria uterina.",
  },
  {
    id: "bexiga-urinaria",
    nome: "Bexiga urinária",
    latim: "Vesica urinaria",
    regiao: "Pelve",
    grupo: "vias-urinarias",
    resumo:
      "Reservatório muscular e distensível da urina, com capacidade de 400 a 600 mL.",
    descricao:
      "Vazia, fica na pelve menor, atrás do púbis, com forma de pirâmide; cheia, sobe para o abdome e fica ovoide. A parede é formada pelo músculo detrusor, e o trígono, entre os óstios dos ureteres e o óstio interno da uretra, tem mucosa sempre lisa.",
    acidentes: [
      a(
        "parte",
        "Ápice",
        "Voltado para a sínfise púbica; continua-se com o ligamento umbilical mediano (úraco).",
        "apice-bexiga",
      ),
      a("parte", "Corpo", "Entre o ápice e o fundo.", "corpo-bexiga"),
      a(
        "parte",
        "Fundo (base)",
        "Face posterior, voltada para o reto (homem) ou a vagina (mulher).",
        "fundo-bexiga",
      ),
      a("parte", "Colo", "Parte mais baixa e fixa, onde começa a uretra.", "colo-bexiga"),
      a(
        "fossa",
        "Face superior e faces inferolaterais",
        "A superior é coberta por peritônio; as inferolaterais tocam o espaço retropúbico.",
      ),
      a(
        "camada",
        "Trígono da bexiga",
        "Área triangular lisa entre os dois óstios ureterais e o óstio interno da uretra.",
        "trigono-vesical",
      ),
      a(
        "parte",
        "Prega interuretérica",
        "Crista entre os dois óstios dos ureteres; limite superior do trígono.",
        "prega-interureterica",
      ),
      a(
        "camada",
        "Músculo detrusor",
        "Camadas de músculo liso entrelaçadas que contraem na micção.",
      ),
      a(
        "camada",
        "Úvula da bexiga",
        "Saliência no óstio interno, causada pelo lobo médio da próstata.",
        "uvula-da-bexiga",
      ),
      a(
        "ostio",
        "Óstios dos ureteres",
        "Fendas nos ângulos posterolaterais do trígono.",
        "ostio-do-ureter",
      ),
      a(
        "ostio",
        "Óstio interno da uretra",
        "No colo; no homem, cercado pelo esfíncter interno (involuntário).",
        "ostio-interno-da-uretra",
      ),
    ],
    relacoes:
      "Anteriormente: púbis e espaço retropúbico (de Retzius). Homem: reto, glândulas seminais e ductos deferentes atrás; próstata abaixo. Mulher: útero apoiado sobre ela e vagina atrás.",
    vasos:
      "Artérias vesicais superiores e inferiores (na mulher, ramos vaginais); plexo venoso vesical.",
    nervos:
      "Parassimpático S2–S4 (contração do detrusor, micção); simpático T11–L2 (relaxa o detrusor, fecha o colo); nervo pudendo (esfíncter externo, voluntário).",
    clinica:
      "Cheia, permite punção suprapúbica sem atravessar o peritônio. Lesão medular causa bexiga neurogênica. Na gravidez e com o útero aumentado, a bexiga é comprimida (aumento da frequência urinária).",
  },
  {
    id: "uretra",
    nome: "Uretra masculina",
    latim: "Urethra masculina",
    regiao: "Pelve / Períneo",
    grupo: "vias-urinarias",
    sexo: "masculino",
    resumo:
      "Canal de cerca de 20 cm, do colo da bexiga à glande, que conduz a urina e o sêmen.",
    descricao:
      "Tem duas curvaturas no pênis flácido. As partes, de cima para baixo, são intramural (pré-prostática), prostática, membranácea e esponjosa.",
    acidentes: [
      a(
        "parte",
        "Parte intramural (pré-prostática)",
        "No colo da bexiga, cercada pelo esfíncter interno.",
      ),
      a(
        "parte",
        "Parte prostática",
        "A mais larga e dilatável; recebe os ductos ejaculatórios e prostáticos.",
        "parte-prostatica",
      ),
      a(
        "parte",
        "Parte membranácea",
        "A mais curta, estreita e menos distensível; atravessa o esfíncter externo da uretra.",
        "parte-membranacea",
      ),
      a(
        "parte",
        "Parte esponjosa",
        "A mais longa (cerca de 15 cm), no corpo esponjoso; dilata-se no bulbo e na fossa navicular.",
        "parte-esponjosa",
      ),
      a(
        "camada",
        "Crista uretral e colículo seminal",
        "Na parte prostática; no colículo abrem-se o utrículo prostático e os ductos ejaculatórios.",
      ),
      a("seio", "Fossa navicular", "Dilatação terminal dentro da glande."),
      a(
        "ostio",
        "Óstio externo da uretra",
        "Fenda vertical na ponta da glande; o ponto mais estreito.",
        "ostio-externo-uretra",
      ),
    ],
    relacoes:
      "Atravessa a próstata, o esfíncter externo no espaço profundo do períneo e o corpo esponjoso do pênis.",
    vasos:
      "Artérias vesical inferior, retal média e pudenda interna (artéria do bulbo e uretral).",
    nervos: "Plexo prostático e nervo pudendo.",
    clinica:
      "Fraturas pélvicas rompem a parte membranácea; quedas a cavaleiro rompem a esponjosa, com extravasamento de urina no períneo. A sonda vesical precisa vencer as curvaturas e a parte membranácea.",
  },
  {
    id: "uretra-feminina",
    nome: "Uretra feminina",
    latim: "Urethra feminina",
    regiao: "Pelve / Períneo",
    grupo: "vias-urinarias",
    sexo: "feminino",
    modelo: "Modelo esquemático (o BodyParts3D é um corpo masculino).",
    resumo: "Canal curto, de cerca de 4 cm, do colo da bexiga ao vestíbulo da vagina.",
    descricao:
      "Desce para a frente, logo atrás da sínfise púbica e à frente da parede anterior da vagina, à qual está unida. Só conduz urina.",
    acidentes: [
      a(
        "ostio",
        "Óstio interno da uretra",
        "No colo da bexiga.",
        "ostio-interno-uretra-f",
      ),
      a(
        "ostio",
        "Óstio externo da uretra",
        "No vestíbulo, entre o clitóris (à frente) e o óstio da vagina (atrás).",
        "ostio-externo-uretra-f",
      ),
      a(
        "camada",
        "Esfíncter externo da uretra",
        "Músculo estriado voluntário no espaço profundo do períneo; inclui o compressor da uretra e o esfíncter uretrovaginal.",
      ),
      a(
        "camada",
        "Glândulas parauretrais (de Skene)",
        "Pequenas glândulas cujos ductos se abrem ao lado do óstio externo; homólogas da próstata.",
      ),
    ],
    relacoes:
      "Anterior: sínfise púbica e plexo venoso. Posterior: parede anterior da vagina.",
    vasos: "Artérias pudenda interna e vaginal.",
    nervos: "Plexo vesical e nervo pudendo.",
    clinica:
      "O pequeno comprimento e a proximidade do ânus e da vagina explicam por que as mulheres têm muito mais cistites. A sonda vesical é bem mais fácil de passar do que no homem.",
  },

  {
    id: "piramides-renais",
    nome: "Pirâmides renais (medula renal)",
    latim: "Pyramides renales",
    regiao: "Abdome",
    grupo: "vias-urinarias",
    modelo:
      "Peças esquemáticas dentro do rim: 8 pirâmides com a base no córtex e a papila voltada ao seio renal.",
    resumo:
      "Massas cônicas da medula renal, estriadas pelos túbulos e ductos coletores; a papila goteja a urina no cálice menor.",
    descricao:
      "Cada rim tem de 8 a 18 pirâmides. A base fica na junção corticomedular e emite raios medulares para o córtex; o ápice forma a papila renal, perfurada pelos ductos papilares (área crivosa). Uma pirâmide com o córtex que a cobre forma um lobo renal. Na medula ficam as alças de Henle e os ductos coletores, que concentram a urina.",
    acidentes: [
      a(
        "parte",
        "Papila renal",
        "Ápice da pirâmide, encaixado num cálice menor.",
        "papila-renal",
      ),
      a(
        "parte",
        "Base da pirâmide",
        "Voltada para o córtex, na junção corticomedular.",
        "base-da-piramide",
      ),
      a(
        "parte",
        "Raios medulares",
        "Feixes de túbulos que sobem da base da pirâmide para o córtex.",
      ),
    ],
    relacoes:
      "Separadas umas das outras pelas colunas renais; cada papila se abre num cálice menor.",
    vasos: "Artérias arqueadas na base; vasos retos acompanham as alças de Henle.",
    nervos: "Plexo renal.",
    clinica:
      "Necrose de papila (diabetes, analgésicos, anemia falciforme). Cálculos se formam nas papilas (placas de Randall). A medula é sensível à isquemia por receber pouco sangue.",
  },
  {
    id: "pelve-renal",
    nome: "Pelve renal e cálices",
    latim: "Pelvis renalis; calices renales",
    regiao: "Abdome",
    grupo: "vias-urinarias",
    modelo:
      "Peça esquemática oca no seio renal: pelve afunilada, dois cálices maiores e um cálice menor por papila.",
    resumo: "Funil que recolhe a urina das papilas e a leva ao ureter.",
    descricao:
      "Cada papila se abre num cálice menor; dois ou três cálices menores se unem num cálice maior, e os cálices maiores formam a pelve renal, que sai pelo hilo e se estreita na junção ureteropélvica. A parede tem músculo liso que impulsiona a urina por peristaltismo.",
    acidentes: [
      a("parte", "Cálices menores", "Abraçam as papilas renais.", "calices-menores"),
      a(
        "parte",
        "Cálices maiores",
        "Superior e inferior (às vezes médio).",
        "calices-maiores",
      ),
      a(
        "parte",
        "Pelve propriamente dita",
        "Funil que se continua com o ureter.",
        "pelve-propriamente-dita",
      ),
      a("parte", "Junção ureteropélvica", "Primeiro estreitamento do trajeto da urina."),
    ],
    relacoes: "No seio renal, atrás da veia e da artéria renal.",
    vasos: "Ramos das artérias renais.",
    nervos: "Plexo renal (dor de cólica renal referida no flanco e na virilha, T11–L2).",
    clinica:
      "Cálculo coraliforme molda os cálices. Estenose da junção ureteropélvica causa hidronefrose. A urografia e a tomografia mostram a pelve e os cálices preenchidos por contraste.",
  },

  {
    id: "trigono-da-bexiga",
    nome: "Trígono da bexiga",
    latim: "Trigonum vesicae",
    regiao: "Pelve",
    grupo: "vias-urinarias",
    modelo:
      "Placa lisa sobre a mucosa da parede posteroinferior da bexiga, entre os três óstios.",
    resumo:
      "Área triangular de mucosa lisa entre os óstios dos ureteres e o óstio interno da uretra.",
    descricao:
      "Ao contrário do resto da bexiga, a mucosa do trígono não forma pregas, mesmo com a bexiga vazia, porque está firmemente presa ao músculo. Tem origem embrionária diferente (dos ductos mesonéfricos). Os ureteres atravessam a parede obliquamente antes de se abrir nos ângulos posterolaterais, o que funciona como válvula contra o refluxo.",
    acidentes: [
      a("parte", "Trígono vesical", "A área lisa triangular.", "trigono-vesical"),
      a(
        "parte",
        "Prega interuretérica",
        "Limite superior, entre os óstios dos ureteres.",
      ),
    ],
    relacoes:
      "Atrás dele: no homem, as glândulas seminais e as ampolas dos ductos deferentes; na mulher, a parede anterior da vagina.",
    vasos: "Artérias vesicais inferiores.",
    nervos: "Plexo vesical; muito sensível (é a área que dá a sensação de urgência).",
    clinica:
      "Refluxo vesicoureteral quando o trajeto intramural do ureter é curto (infecções urinárias de repetição em crianças). Tumores da bexiga e a cistoscopia usam o trígono e os óstios como referência.",
  },
  {
    id: "arterias-intrarrenais",
    nome: "Artérias intrarrenais",
    latim: "Arteriae renis",
    regiao: "Abdome",
    grupo: "vias-urinarias",
    modelo:
      "Árvore esquemática dentro do rim: renal, segmentares, interlobares, arqueadas e interlobulares.",
    resumo: "Ramos da artéria renal dentro do rim, da hilo até o córtex.",
    descricao:
      "A artéria renal se divide no hilo em cinco artérias segmentares (apical, superior, média, inferior e posterior), terminais e sem anastomoses. Elas dão as interlobares, que sobem pelas colunas renais entre as pirâmides; na base das pirâmides formam as arqueadas, que dão as interlobulares para o córtex. Das interlobulares saem as arteríolas aferentes de cada glomérulo.",
    acidentes: [
      a(
        "parte",
        "Artéria renal no hilo",
        "Entra no hilo entre a veia (anterior) e a pelve (posterior).",
        "arteria-renal-hilo",
      ),
      a(
        "parte",
        "Artérias segmentares",
        "Terminais: a oclusão de uma causa infarto de um segmento.",
        "arterias-segmentares",
      ),
      a(
        "parte",
        "Artérias interlobares",
        "Nas colunas renais, entre as pirâmides.",
        "arterias-interlobares",
      ),
      a(
        "parte",
        "Artérias arqueadas",
        "Na junção corticomedular, sobre a base das pirâmides.",
        "arterias-arqueadas",
      ),
      a(
        "parte",
        "Artérias interlobulares",
        "Sobem pelo córtex e dão as arteríolas aferentes.",
        "arterias-interlobulares",
      ),
    ],
    relacoes:
      "As segmentares passam pelo seio renal; as interlobares, pelas colunas renais.",
    vasos: "Ramos da artéria renal (aorta, nível de L1–L2).",
    nervos: "Plexo renal acompanha as artérias.",
    clinica:
      "Por serem terminais, as segmentares definem segmentos que podem ser retirados isoladamente (nefrectomia parcial). Infarto renal causa área cuneiforme de necrose. A linha avascular de Brödel orienta as incisões no rim.",
  },
];
