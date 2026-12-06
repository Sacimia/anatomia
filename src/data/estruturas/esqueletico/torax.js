// Tórax ósseo: costelas, cartilagens costais e esterno.

import { a } from "./util";

const ACIDENTES_COSTELA_TIPICA = [
  a(
    "articular",
    "Cabeça da costela (duas faces articulares e crista)",
    "Articula-se com as fóveas de duas vértebras e o disco entre elas.",
    "cabeca-da-costela",
  ),
  a(
    "linha",
    "Colo da costela",
    "Entre a cabeça e o tubérculo; crista do colo fixa o ligamento costotransversário superior.",
  ),
  a(
    "articular",
    "Tubérculo da costela (parte articular)",
    "Articula-se com a fóvea do processo transverso da vértebra de mesmo número.",
  ),
  a(
    "tuberosidade",
    "Tubérculo da costela (parte não articular)",
    "Fixação do ligamento costotransversário lateral.",
  ),
  a(
    "linha",
    "Ângulo da costela",
    "Ponto de maior curvatura posterior; limite lateral do eretor da espinha; local mais frágil.",
    "angulo-da-costela",
  ),
  a(
    "sulco",
    "Sulco da costela",
    "Margem inferior interna; aloja veia, artéria e nervo intercostais (de cima para baixo).",
  ),
  a(
    "linha",
    "Corpo (faces externa e interna, margens superior e inferior)",
    "Fixação dos músculos intercostais.",
  ),
  a(
    "fossa",
    "Extremidade esternal (fosseta)",
    "Recebe a cartilagem costal.",
    "extremidade-esternal",
  ),
];

const ORDEM = [
  "",
  "1ª",
  "2ª",
  "3ª",
  "4ª",
  "5ª",
  "6ª",
  "7ª",
  "8ª",
  "9ª",
  "10ª",
  "11ª",
  "12ª",
];
const LATIM = [
  "",
  "prima",
  "secunda",
  "tertia",
  "quarta",
  "quinta",
  "sexta",
  "septima",
  "octava",
  "nona",
  "decima",
  "undecima",
  "duodecima",
];

const COSTELA = {
  1: {
    tipo: "verdadeira e atípica",
    descricao:
      "A mais curta, larga e curva; achatada de cima para baixo. Cabeça com uma só face articular (para T1), sem ângulo nítido. Sua face superior tem os sulcos dos vasos subclávios separados pelo tubérculo do escaleno anterior.",
    acidentes: [
      a(
        "articular",
        "Cabeça com face articular única",
        "Articula-se só com T1.",
        "cabeca-da-costela",
      ),
      a("articular", "Tubérculo", "Articula-se com o processo transverso de T1."),
      a(
        "tuberosidade",
        "Tubérculo do escaleno anterior",
        "Inserção do escaleno anterior.",
        "tuberculo-do-escaleno",
      ),
      a(
        "sulco",
        "Sulco da artéria subclávia",
        "Atrás do tubérculo do escaleno; artéria subclávia e tronco inferior do plexo braquial.",
      ),
      a("sulco", "Sulco da veia subclávia", "À frente do tubérculo do escaleno."),
      a("tuberosidade", "Área do escaleno médio", "Atrás do sulco da artéria subclávia."),
      a(
        "fossa",
        "Extremidade esternal",
        "Une-se ao manúbrio pela 1ª cartilagem costal (sincondrose).",
        "extremidade-esternal",
      ),
    ],
    clinica:
      "Fratura da 1ª costela indica trauma de alta energia e pode lesar vasos subclávios e plexo braquial. Síndrome do desfiladeiro torácico.",
  },
  2: {
    tipo: "verdadeira e atípica",
    descricao:
      "Mais fina e duas vezes mais longa que a 1ª; tem a tuberosidade do serrátil anterior na face externa. Articula-se com o esterno no ângulo do esterno (referência para contar costelas).",
    acidentes: [
      a(
        "tuberosidade",
        "Tuberosidade do músculo serrátil anterior",
        "Origem da primeira digitação do serrátil anterior.",
      ),
    ],
    clinica:
      "A 2ª cartilagem costal, ao lado do ângulo do esterno, é o ponto de partida para contar costelas e espaços intercostais no exame físico.",
  },
  10: {
    tipo: "falsa e atípica",
    descricao:
      "Cabeça com uma só face articular (para T10). Sua cartilagem une-se à da 9ª, completando a margem costal.",
    acidentes: [
      a(
        "articular",
        "Cabeça com face articular única",
        "Articula-se só com T10.",
        "cabeca-da-costela",
      ),
    ],
  },
  11: {
    tipo: "flutuante e atípica",
    descricao:
      "Curta, sem colo nem tubérculo articular; a extremidade anterior termina livre na musculatura da parede abdominal.",
    acidentes: [
      a(
        "articular",
        "Cabeça com face articular única",
        "Articula-se só com T11.",
        "cabeca-da-costela",
      ),
      a(
        "linha",
        "Extremidade anterior pontiaguda",
        "Termina livre, coberta de cartilagem.",
      ),
    ],
  },
  12: {
    tipo: "flutuante e atípica",
    descricao:
      "A mais curta; sem colo, tubérculo nem ângulo nítido. Relaciona-se com o rim, o diafragma e a pleura (o recesso costodiafragmático passa abaixo dela medialmente).",
    acidentes: [
      a(
        "articular",
        "Cabeça com face articular única",
        "Articula-se só com T12.",
        "cabeca-da-costela",
      ),
      a(
        "linha",
        "Extremidade anterior livre",
        "Fixação do quadrado do lombo e do diafragma.",
      ),
    ],
    clinica:
      "Em incisões lombares (nefrectomia) a pleura pode ser lesada abaixo da 12ª costela, causando pneumotórax.",
  },
};

function costela(n) {
  const c = COSTELA[n] || {};
  const tipo =
    c.tipo || (n <= 7 ? "verdadeira (vertebroesternal)" : "falsa (vertebrocondral)");
  const tipica = !COSTELA[n];
  return {
    id: `costela-${n}`,
    nome: `${ORDEM[n]} costela`,
    latim: `Costa ${LATIM[n]}`,
    regiao: "Tórax",
    grupo: "costelas",
    resumo: `Costela ${tipo}${tipica ? ", de morfologia típica" : ""}.`,
    descricao:
      c.descricao ||
      `Costela típica: cabeça com duas faces articulares (para T${n - 1} e T${n}), colo, tubérculo, ângulo e corpo longo e curvo com sulco da costela. ${
        n <= 7
          ? "Une-se diretamente ao esterno pela sua cartilagem costal."
          : "Sua cartilagem une-se à cartilagem da costela de cima."
      }`,
    // a 1ª costela não tem sulco da costela; as demais atípicas mantêm corpo e sulco
    acidentes: !c.acidentes
      ? ACIDENTES_COSTELA_TIPICA
      : n === 1
        ? c.acidentes
        : [
            ...c.acidentes,
            ...ACIDENTES_COSTELA_TIPICA.filter(
              (x) =>
                /Corpo|Sulco|Ângulo/.test(x.nome) ||
                (n <= 10 && /Extremidade/.test(x.nome)) ||
                (n === 2 && /Cabeça|Colo|Tubérculo/.test(x.nome)),
            ),
          ],
    relacoes: `Músculos intercostais acima e abaixo; pleura parietal na face interna; feixe intercostal ${n} no sulco da costela.`,
    vasos:
      "Artérias intercostais posteriores (aorta) e anteriores (torácica interna, até o 6º espaço; musculofrênica abaixo).",
    nervos: `Nervo intercostal ${n <= 11 ? n : "— subcostal (T12)"}.`,
    clinica:
      c.clinica ||
      "Fraturas costais são mais comuns nas costelas médias, junto ao ângulo. Toracocentese na margem superior da costela inferior, para poupar o feixe intercostal.",
  };
}

export default [
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(costela),
  {
    id: "cartilagens-costais",
    nome: "Cartilagens costais",
    latim: "Cartilagines costales",
    regiao: "Tórax",
    grupo: "torax-osseo",
    modelo:
      "Cartilagens das sete primeiras costelas de cada lado e cartilagens das costelas falsas.",
    resumo: "Barras de cartilagem hialina que prolongam as costelas anteriormente.",
    descricao:
      "Dão elasticidade à parede torácica. As sete primeiras unem-se ao esterno; as da 8ª à 10ª unem-se à de cima, formando a margem costal.",
    acidentes: [
      a(
        "articular",
        "Articulações esternocostais",
        "A 1ª é sincondrose; da 2ª à 7ª, articulações sinoviais planas.",
      ),
      a("articular", "Articulações intercondrais", "Entre as cartilagens 6ª a 9ª."),
      a(
        "linha",
        "Margem costal (arco costal)",
        "Formada pelas cartilagens 7ª a 10ª; limite inferior do tórax anterior.",
      ),
    ],
    relacoes: "Vasos torácicos internos passam atrás delas, junto à margem do esterno.",
    vasos: "Artérias torácicas internas.",
    nervos: "Nervos intercostais.",
    clinica:
      "Costocondrite (síndrome de Tietze). Calcificam com a idade. Usadas como enxerto em rinoplastia e reconstrução de orelha.",
  },
  {
    id: "manubrio-do-esterno",
    nome: "Manúbrio do esterno",
    latim: "Manubrium sterni",
    regiao: "Tórax",
    grupo: "esterno",
    resumo: "Parte superior e mais larga do esterno.",
    descricao:
      "Quadrilátero, articula-se com as clavículas e com as primeiras cartilagens costais. Une-se ao corpo pela sínfise manubrioesternal (ângulo do esterno).",
    acidentes: [
      a(
        "incisura",
        "Incisura jugular",
        "Margem superior, palpável na base do pescoço (T2–T3).",
        "incisura-jugular",
      ),
      a(
        "incisura",
        "Incisuras claviculares",
        "Articulam-se com as clavículas (esternoclaviculares).",
        "incisura-clavicular",
      ),
      a("incisura", "Incisura costal da 1ª costela", "Recebe a 1ª cartilagem costal."),
      a(
        "incisura",
        "Meia incisura da 2ª costela",
        "Com o corpo, recebe a 2ª cartilagem.",
      ),
    ],
    relacoes: "Atrás: veia braquiocefálica esquerda, arco da aorta e seus ramos, timo.",
    vasos: "Artérias torácicas internas.",
    nervos: "Nervos intercostais e supraclaviculares.",
    clinica:
      "Esternotomia mediana atravessa o manúbrio; a incisura jugular é referência para traqueostomia e acesso venoso.",
  },
  {
    id: "corpo-do-esterno",
    nome: "Corpo do esterno",
    latim: "Corpus sterni",
    regiao: "Tórax",
    grupo: "esterno",
    resumo: "Parte média e mais longa do esterno, formada pela fusão das esternebras.",
    descricao:
      "Mais longo e estreito que o manúbrio; suas margens laterais recebem as cartilagens da 2ª à 7ª costela. Mostra cristas transversais da fusão das esternebras.",
    acidentes: [
      a(
        "articular",
        "Ângulo do esterno (de Louis)",
        "Junção com o manúbrio, ao nível da 2ª cartilagem costal e do disco T4–T5.",
        "angulo-do-esterno",
      ),
      a("incisura", "Incisuras costais (2ª a 7ª)", "Recebem as cartilagens costais."),
      a("linha", "Cristas transversais", "Linhas de fusão das esternebras."),
      a(
        "forame",
        "Forame esternal",
        "Variação: falha de fusão, sem significado clínico mas importante em punções.",
      ),
    ],
    relacoes: "Atrás: pericárdio e coração; lateralmente, vasos torácicos internos.",
    vasos: "Artérias torácicas internas.",
    nervos: "Nervos intercostais anteriores.",
    clinica:
      "No plano do ângulo do esterno: bifurcação da traqueia, início e fim do arco da aorta, entrada da ázigo na cava superior. Punção de medula óssea e compressões da RCP sobre o corpo.",
  },
  {
    id: "processo-xifoide",
    nome: "Processo xifoide",
    latim: "Processus xiphoideus",
    regiao: "Tórax",
    grupo: "esterno",
    resumo: "Parte inferior, menor e mais variável do esterno.",
    descricao:
      "Cartilagíneo no jovem, ossifica-se por volta dos 40 anos. Pode ser bífido ou perfurado. Marca o nível de T10 e o limite superior do abdome.",
    acidentes: [
      a(
        "tuberosidade",
        "Ápice",
        "Fixação da linha alba e do diafragma (parte esternal).",
        "apice-xifoide",
      ),
      a(
        "articular",
        "Junção xifoesternal",
        "Nível de T9–T10; marca o centro tendíneo do diafragma e o limite inferior do coração.",
      ),
    ],
    relacoes: "Atrás: diafragma e lobo esquerdo do fígado.",
    vasos: "Ramos das artérias torácicas internas e musculofrênicas.",
    nervos: "Nervos intercostais inferiores.",
    clinica:
      "Compressões torácicas mal posicionadas podem fraturá-lo e lesar o fígado. Referência para pericardiocentese subxifóidea.",
  },
];
