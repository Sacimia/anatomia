// Gera questões de múltipla escolha a partir das fichas do atlas.
//
// Tipos gerados:
//   inervação, ação, origem e inserção (músculos), osso de inserção,
//   acidente → osso, descrição → acidente, classificação das articulações.
// As alternativas erradas vêm de estruturas parecidas (mesma região ou mesmo
// osso), e cada uma tem uma explicação curta dizendo a que ela corresponde.
// Saída: src/questoes/data/questoes-atlas.json (determinística).
// Uso: npx vite-node scripts/gerar-questoes.mjs

import { writeFileSync } from "node:fs";

const { ESTRUTURAS, ESTRUTURA_POR_ID } = await import("../src/data/estruturas/index.js");
const { FIXACOES } = await import("../src/data/estruturas/musculos/index.js");

/* ---------------- utilitários ---------------- */

// gerador pseudoaleatório com semente: o arquivo sai igual a cada execução
let semente = 20261205;
function aleatorio() {
  semente = (semente * 1664525 + 1013904223) % 4294967296;
  return semente / 4294967296;
}
function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const normalizar = (t) =>
  String(t || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();

/** Primeira frase, sem o ponto final. */
function frase(texto) {
  const t = String(texto || "")
    .split(/(?<=\.)\s/)[0]
    .trim();
  return t.replace(/\.$/, "");
}

const SISTEMA = {
  esqueletico: "Sistema Esquelético",
  articular: "Sistema Articular",
  muscular: "Sistema Muscular",
  nervoso: "Sistema Nervoso",
  cardiovascular: "Sistema Cardiovascular",
  respiratorio: "Sistema Respiratório",
  digestorio: "Sistema Digestório",
  urinario: "Sistema Urinário",
  genital: "Sistema Genital",
  "genital-feminino": "Sistema Genital",
  endocrino: "Sistema Endócrino",
  tegumentar: "Sistema Tegumentar",
};

const REGIOES = [
  "Cabeça",
  "Pescoço",
  "Tórax",
  "Abdome",
  "Pelve",
  "Dorso",
  "Membro superior",
  "Membro inferior",
];
function regiao(e) {
  const primeira = String(e.regiao || "")
    .split("/")[0]
    .replace(/\(.*\)/, "")
    .trim();
  if (primeira === "Encéfalo") return "Cabeça";
  if (primeira === "Coluna vertebral") return "Dorso";
  if (primeira === "Períneo") return "Pelve";
  return REGIOES.includes(primeira) ? primeira : "Geral";
}

const REFERENCIAS = [
  "Moore KL, Dalley AF, Agur AMR. Anatomia orientada para a clínica. 8ª ed. Guanabara Koogan, 2019.",
  "Netter FH. Atlas de Anatomia Humana. 7ª ed. Elsevier, 2019.",
];

const LETRAS = "abcde";
let proximoId = 20000;
const saida = [];

/**
 * Cria uma questão de múltipla escolha.
 * opcoes: [{ texto, ex }]; a primeira é a correta (a ordem é embaralhada).
 */
function questao({ ficha, assunto, nivel, enunciado, correta, distratores, comentario }) {
  const unicos = [];
  const vistos = new Set([normalizar(correta.texto)]);
  for (const d of distratores) {
    const k = normalizar(d.texto);
    if (!k || vistos.has(k)) continue;
    vistos.add(k);
    unicos.push(d);
    if (unicos.length === 4) break;
  }
  if (unicos.length < 3) return; // poucas alternativas boas: descarta
  const opcoes = embaralhar([{ ...correta, certa: true }, ...unicos]);
  const c = opcoes.findIndex((o) => o.certa);
  saida.push({
    k: "mc",
    sub: "Múltipla escolha",
    s: SISTEMA[ficha.sistema] || "Sistema Esquelético",
    a: assunto,
    n: nivel,
    r: regiao(ficha),
    t: enunciado,
    o: opcoes.map((o) => o.texto),
    c,
    ex: opcoes.map((o) => (o.certa ? `Correta. ${o.ex}` : o.ex)),
    j: comentario,
    img: null,
    added: "2026-12-05",
    id: proximoId++,
    refs: [`Atlas Anatômico Humano — ficha "${ficha.nome}".`, ...REFERENCIAS],
    tags: [assunto.split(" · ")[0], regiao(ficha), "Gerada do atlas", ficha.nome],
    ficha: ficha.id,
  });
  void LETRAS;
}

/** Candidatos parecidos: mesma região primeiro, depois o resto. */
function parecidos(lista, alvo) {
  const mesmaRegiao = lista.filter((e) => e.id !== alvo.id && regiao(e) === regiao(alvo));
  const outros = lista.filter((e) => e.id !== alvo.id && regiao(e) !== regiao(alvo));
  return [...embaralhar(mesmaRegiao), ...embaralhar(outros)];
}

const nomeMin = (e) => e.nome.charAt(0).toLowerCase() + e.nome.slice(1);
const grupoDe = (e) => ESTRUTURA_POR_ID[e.grupo]?.nome || "Miologia";

/* ---------------- músculos ---------------- */

const MUSCULOS = ESTRUTURAS.filter(
  (e) =>
    e.sistema === "muscular" && e.tipo === "estrutura" && e.origem && e.nervos && e.acao,
).sort((a, b) => a.id.localeCompare(b.id));

for (const m of MUSCULOS) {
  const outros = parecidos(MUSCULOS, m);
  const assunto = `Miologia · ${grupoDe(m)}`;

  // inervação
  questao({
    ficha: m,
    assunto,
    nivel: 3,
    enunciado: `Qual é a inervação do ${nomeMin(m)}?`,
    correta: { texto: frase(m.nervos), ex: m.nervos },
    distratores: outros.map((o) => ({
      texto: frase(o.nervos),
      ex: `Inerva o ${nomeMin(o)}.`,
    })),
    comentario: `${m.nome}: ${m.nervos}${m.clinica ? " " + m.clinica : ""}`,
  });

  // ação
  questao({
    ficha: m,
    assunto,
    nivel: 2,
    enunciado: `Qual é a principal ação do ${nomeMin(m)}?`,
    correta: { texto: frase(m.acao), ex: m.acao },
    distratores: outros.map((o) => ({
      texto: frase(o.acao),
      ex: `É a ação do ${nomeMin(o)}.`,
    })),
    comentario: `${m.nome} — origem: ${frase(m.origem)}; inserção: ${frase(m.insercao)}. Ação: ${m.acao}`,
  });

  // origem e inserção → músculo
  questao({
    ficha: m,
    assunto,
    nivel: 3,
    enunciado: `Qual músculo tem origem em "${frase(m.origem)}" e inserção em "${frase(m.insercao)}"?`,
    correta: { texto: m.nome, ex: m.acao },
    distratores: outros.map((o) => ({
      texto: o.nome,
      ex: `Origem: ${frase(o.origem)}; inserção: ${frase(o.insercao)}.`,
    })),
    comentario: `${m.nome}. ${m.acao}`,
  });

  // osso de inserção (quando há um único osso de inserção)
  const insercoes = (FIXACOES[m.id] || []).filter(([t]) => t === "i").map(([, o]) => o);
  if (insercoes.length === 1 && ESTRUTURA_POR_ID[insercoes[0]]) {
    const osso = ESTRUTURA_POR_ID[insercoes[0]];
    const ossos = ESTRUTURAS.filter(
      (e) =>
        e.sistema === "esqueletico" &&
        e.tipo === "estrutura" &&
        e.temModelo &&
        e.id !== osso.id,
    );
    questao({
      ficha: m,
      assunto,
      nivel: 2,
      enunciado: `Em qual osso se insere o ${nomeMin(m)}?`,
      correta: { texto: osso.nome, ex: `Inserção: ${m.insercao}` },
      distratores: parecidos(ossos, m).map((o) => ({
        texto: o.nome,
        ex: `O ${nomeMin(m)} não se insere no(a) ${nomeMin(o)}.`,
      })),
      comentario: `${m.nome} — inserção: ${m.insercao}`,
    });
  }
}

/* ---------------- acidentes e partes ---------------- */

const COM_ACIDENTES = ESTRUTURAS.filter(
  (e) =>
    e.acidentes?.length && e.tipo !== "articulacao" && !e.id.startsWith("nervo-espinal-"),
).sort((a, b) => a.id.localeCompare(b.id));

// quantas fichas usam cada nome de acidente (só os exclusivos viram "a qual osso pertence")
const usoDoNome = {};
for (const e of COM_ACIDENTES) {
  for (const a of e.acidentes)
    usoDoNome[normalizar(a.nome)] = (usoDoNome[normalizar(a.nome)] || 0) + 1;
}
const descricoesUsadas = new Set();
const GENERICOS =
  /^(corpo|base|cabeca|apice|colo|parte|faces?|margens?|corpo vertebral|parede|conteudo|camada|forame vertebral|processo espinhoso|processos? transversos?)/;

for (const e of COM_ACIDENTES) {
  const ehOsso = e.sistema === "esqueletico";
  const tipoNome = ehOsso ? "osso" : "estrutura";
  const assunto = `${ehOsso ? "Osteologia" : "Anatomia dos órgãos"} · ${e.nome}`;
  const palavras = normalizar(e.nome)
    .split(/[\s()-]+/)
    .filter((p) => p.length > 3 && !["osso", "ossos", "musculo"].includes(p));
  const vizinhos = parecidos(
    COM_ACIDENTES.filter(
      (x) =>
        (x.sistema === "esqueletico") === ehOsso &&
        x.tipo === "estrutura" &&
        (ehOsso || x.sistema.split("-")[0] === e.sistema.split("-")[0]),
    ),
    e,
  );

  for (const a of e.acidentes) {
    const nomeN = normalizar(a.nome);
    const trivial = palavras.some((p) => nomeN.includes(p));

    // acidente → osso (nome exclusivo e que não entrega a resposta)
    if (
      usoDoNome[nomeN] === 1 &&
      !trivial &&
      !GENERICOS.test(nomeN) &&
      e.tipo === "estrutura"
    ) {
      questao({
        ficha: e,
        assunto,
        nivel: ehOsso ? 2 : 3,
        enunciado: `${ehOsso ? "O acidente ósseo" : "A parte"} "${a.nome}" pertence a qual ${tipoNome}?`,
        correta: { texto: e.nome, ex: a.desc },
        distratores: vizinhos.map((o) => ({
          texto: o.nome,
          ex: `${o.nome}: ${o.acidentes
            .slice(0, 2)
            .map((x) => x.nome.toLowerCase())
            .join(", ")}…`,
        })),
        comentario: `${a.nome} (${e.nome.toLowerCase()}): ${a.desc}`,
      });
    }

    // descrição → acidente (dentro do mesmo osso ou órgão); vértebras e costelas
    // repetem descrições, então cada par descrição/resposta entra uma vez só
    const chaveDesc = normalizar(a.desc) + "|" + nomeN;
    const repetida = descricoesUsadas.has(chaveDesc);
    descricoesUsadas.add(chaveDesc);
    const outrosDoMesmo = e.acidentes.filter((x) => x.nome !== a.nome);
    const descN = normalizar(a.desc);
    const descEntrega = nomeN
      .split(/\s+/)
      .filter((p) => p.length > 4)
      .some((p) => descN.includes(p));
    if (
      !repetida &&
      outrosDoMesmo.length >= 3 &&
      a.desc &&
      a.desc.length > 25 &&
      !descEntrega
    ) {
      questao({
        ficha: e,
        assunto,
        nivel: 3,
        enunciado: `No(a) ${nomeMin(e)}, qual ${ehOsso ? "acidente" : "parte"} corresponde à descrição: "${frase(a.desc)}"?`,
        correta: { texto: a.nome, ex: a.desc },
        distratores: embaralhar(outrosDoMesmo).map((x) => ({
          texto: x.nome,
          ex: x.desc,
        })),
        comentario: `${a.nome}: ${a.desc}`,
      });
    }
  }
}

/* ---------------- nervos ---------------- */

const ESPINAIS = ESTRUTURAS.filter((e) => e.id.startsWith("nervo-espinal-"));
const parteDe = (e, nome) => e.acidentes.find((x) => x.nome.startsWith(nome))?.desc || "";
const nivelDe = (e) => e.nome.replace("Nervo espinal ", "");
// distratores: níveis vizinhos primeiro (são os erros mais comuns)
const vizinhosDoNivel = (e) => {
  const i = ESPINAIS.indexOf(e);
  return ESPINAIS.filter((x) => x !== e).sort(
    (x, y) => Math.abs(ESPINAIS.indexOf(x) - i) - Math.abs(ESPINAIS.indexOf(y) - i),
  );
};
for (const e of ESPINAIS) {
  const derm = parteDe(e, "Dermátomo");
  const mio = parteDe(e, "Miótomo");
  if (derm && !/sem dermátomo/.test(derm))
    questao({
      ficha: e,
      assunto: "Neuroanatomia · Dermátomos",
      nivel: 3,
      enunciado: `Qual nervo espinal (raiz) é responsável pelo dermátomo: "${frase(derm)}"?`,
      correta: { texto: nivelDe(e), ex: `Dermátomo de ${nivelDe(e)}: ${derm}` },
      distratores: vizinhosDoNivel(e).map((x) => ({
        texto: nivelDe(x),
        ex: `${nivelDe(x)}: ${parteDe(x, "Dermátomo")}`,
      })),
      comentario: `${e.nome}. Dermátomo: ${derm} ${e.clinica || ""}`.trim(),
    });
  if (mio)
    questao({
      ficha: e,
      assunto: "Neuroanatomia · Miótomos",
      nivel: 4,
      enunciado: `Fraqueza em "${frase(mio).toLowerCase()}" sugere lesão de qual raiz?`,
      correta: { texto: nivelDe(e), ex: `Miótomo de ${nivelDe(e)}: ${mio}` },
      distratores: vizinhosDoNivel(e).map((x) => ({
        texto: nivelDe(x),
        ex: `${nivelDe(x)}: ${parteDe(x, "Miótomo")}`,
      })),
      comentario: `${e.nome}. Miótomo: ${mio}`,
    });
}

const NERVOS = ESTRUTURAS.filter(
  (e) =>
    e.sistema === "nervoso" &&
    e.tipo === "estrutura" &&
    (e.id.startsWith("nervo-") ||
      e.id === "via-optica" ||
      /^(trato-|via-coluna|plexo-|plexos-|nervos-|alca-|ganglios-|arco-|foice|tenda|dura-)/.test(
        e.id,
      )) &&
    !e.id.startsWith("nervo-espinal-") &&
    e.clinica,
).sort((a, b) => a.id.localeCompare(b.id));
const CRANIANOS = NERVOS.filter((e) => e.numero);
const PERIFERICOS = NERVOS.filter((e) => !e.numero);
const entrega = (texto, e) =>
  normalizar(e.nome)
    .replace(/\(.*\)/, "")
    .split(/\s+/)
    .filter((p) => p.length > 4 && p !== "nervo" && p !== "nervos")
    .some((p) => normalizar(texto).includes(p));

for (const e of NERVOS) {
  const grupo = e.numero ? CRANIANOS : PERIFERICOS;
  const assunto = `Neuroanatomia · ${e.numero ? "Nervos cranianos" : "Nervos periféricos"}`;
  const outros = parecidos(grupo, e);
  // quadro clínico → nervo
  const quadro = frase(
    e.clinica
      .split(/(?<=\.)\s/)
      .find((f) => /les|paralis|síndrome|queda|caíd/i.test(f)) || "",
  );
  if (quadro && !entrega(quadro, e))
    questao({
      ficha: e,
      assunto,
      nivel: 4,
      enunciado: `Qual nervo está relacionado ao seguinte quadro: "${quadro}"?`,
      correta: { texto: e.nome, ex: e.clinica },
      distratores: outros.map((o) => ({
        texto: o.nome,
        ex: `${o.nome}: ${frase(o.resumo)}.`,
      })),
      comentario: `${e.nome}: ${e.clinica}`,
    });
  // função / território → nervo
  if (!entrega(frase(e.resumo), e))
    questao({
      ficha: e,
      assunto,
      nivel: 2,
      enunciado: `Qual nervo corresponde à descrição: "${frase(e.resumo)}"?`,
      correta: { texto: e.nome, ex: e.resumo },
      distratores: outros.map((o) => ({
        texto: o.nome,
        ex: `${o.nome}: ${frase(o.resumo)}.`,
      })),
      comentario: `${e.nome}: ${e.resumo} ${e.descricao}`,
    });
  // forame de passagem (nervos cranianos)
  const forames = (e.acidentes || []).filter((x) => x.tipo === "forame");
  if (e.numero && forames.length) {
    const f = forames[forames.length > 1 && /meato|magno/i.test(forames[0].nome) ? 1 : 0];
    const usam = new Set(
      CRANIANOS.filter((o) => (o.acidentes || []).some((x) => x.nome === f.nome)).map(
        (o) => o.id,
      ),
    );
    questao({
      ficha: e,
      assunto,
      nivel: 3,
      enunciado: `Qual destes nervos passa pelo(a) ${f.nome.toLowerCase()}?`,
      correta: { texto: e.nome, ex: f.desc },
      distratores: outros
        .filter((o) => !usam.has(o.id))
        .map((o) => ({
          texto: o.nome,
          ex: `${o.nome}: ${(o.acidentes || []).find((x) => x.tipo === "forame")?.nome || "outro trajeto"}.`,
        })),
      comentario: `${e.nome} — ${f.nome}: ${f.desc}`,
    });
  }
}

/* ---------------- vasos e ciclo cardíaco ---------------- */

const VASOS_CV = ESTRUTURAS.filter(
  (e) =>
    e.sistema === "cardiovascular" &&
    e.tipo === "estrutura" &&
    e.clinica &&
    e.id !== "coracao",
).sort((a, b) => a.id.localeCompare(b.id));
for (const e of VASOS_CV) {
  const outros = parecidos(VASOS_CV, e);
  if (!entrega(frase(e.resumo), e))
    questao({
      ficha: e,
      assunto: "Angiologia · Trajeto e território",
      nivel: 3,
      enunciado: `Qual vaso corresponde à descrição: "${frase(e.resumo)}"?`,
      correta: { texto: e.nome, ex: e.resumo },
      distratores: outros.map((o) => ({
        texto: o.nome,
        ex: `${o.nome}: ${frase(o.resumo)}.`,
      })),
      comentario: `${e.nome}: ${e.resumo} ${e.descricao}`,
    });
  const quadro = frase(
    e.clinica
      .split(/(?<=\.)\s/)
      .find((f) => /les|oclus|aneur|varic|trombo|pulso|punç|acesso|enxerto/i.test(f)) ||
      "",
  );
  if (quadro && !entrega(quadro, e))
    questao({
      ficha: e,
      assunto: "Angiologia · Correlação clínica",
      nivel: 4,
      enunciado: `Qual vaso está relacionado a: "${quadro}"?`,
      correta: { texto: e.nome, ex: e.clinica },
      distratores: outros.map((o) => ({
        texto: o.nome,
        ex: `${o.nome}: ${frase(o.clinica)}.`,
      })),
      comentario: `${e.nome}: ${e.clinica}`,
    });
}

const CORACAO = ESTRUTURA_POR_ID.coracao;
const CICLO = [
  [
    "Qual evento produz a primeira bulha cardíaca (B1)?",
    "Fechamento das valvas tricúspide e mitral",
    [
      "Fechamento das valvas aórtica e pulmonar",
      "Abertura das valvas aórtica e pulmonar",
      "Contração dos átrios",
      "Abertura das valvas tricúspide e mitral",
    ],
    "B1 marca o início da sístole ventricular: a pressão do ventrículo supera a do átrio e fecha as valvas atrioventriculares.",
  ],
  [
    "Qual evento produz a segunda bulha cardíaca (B2)?",
    "Fechamento das valvas aórtica e pulmonar",
    [
      "Fechamento das valvas tricúspide e mitral",
      "Enchimento ventricular rápido",
      "Contração dos átrios",
      "Abertura da valva mitral",
    ],
    "B2 marca o início da diástole: a pressão arterial supera a ventricular e fecha as valvas semilunares.",
  ],
  [
    "Em qual fase do ciclo cardíaco as quatro valvas estão fechadas e o volume ventricular não muda?",
    "Contração isovolumétrica",
    ["Ejeção ventricular", "Enchimento ventricular rápido", "Sístole atrial", "Diástase"],
    "Nas fases isovolumétricas (contração e relaxamento) todas as valvas estão fechadas: muda a pressão, não o volume.",
  ],
  [
    "Qual câmara recebe o sangue das veias cavas superior e inferior?",
    "Átrio direito",
    ["Átrio esquerdo", "Ventrículo direito", "Ventrículo esquerdo", "Seio coronário"],
    "As cavas desembocam no átrio direito, que também recebe o seio coronário.",
  ],
  [
    "Qual câmara recebe o sangue das veias pulmonares?",
    "Átrio esquerdo",
    ["Átrio direito", "Ventrículo direito", "Ventrículo esquerdo", "Tronco pulmonar"],
    "As quatro veias pulmonares trazem sangue oxigenado ao átrio esquerdo.",
  ],
  [
    "Qual valva separa o átrio esquerdo do ventrículo esquerdo?",
    "Valva mitral (bicúspide)",
    [
      "Valva tricúspide",
      "Valva aórtica",
      "Valva pulmonar",
      "Valva da veia cava inferior",
    ],
    "A mitral tem duas válvulas presas por cordas tendíneas aos músculos papilares.",
  ],
  [
    "Por qual sequência passa uma hemácia que chega pela veia cava superior até sair pela aorta?",
    "AD → tricúspide → VD → pulmonar → pulmões → veias pulmonares → AE → mitral → VE → aórtica",
    [
      "AD → mitral → VE → aórtica → pulmões → AE → tricúspide → VD",
      "AE → mitral → VE → pulmonar → pulmões → AD → tricúspide → VD",
      "AD → tricúspide → VD → aórtica → corpo → veias pulmonares → AE",
      "VD → tricúspide → AD → pulmonar → pulmões → AE → mitral → VE",
    ],
    "As duas circulações estão em série: o lado direito manda o sangue aos pulmões e o esquerdo o manda ao corpo.",
  ],
  [
    "Qual vaso, apesar de se chamar artéria, transporta sangue pobre em oxigênio?",
    "Tronco pulmonar (artérias pulmonares)",
    ["Aorta", "Artéria carótida comum", "Veias pulmonares", "Artérias coronárias"],
    "Artéria é o vaso que sai do coração; na circulação pulmonar ela leva sangue venoso aos pulmões.",
  ],
  [
    "Em qual fase ocorre a maior parte do enchimento ventricular (cerca de 70%)?",
    "Enchimento ventricular rápido",
    ["Sístole atrial", "Diástase", "Relaxamento isovolumétrico", "Ejeção ventricular"],
    "Logo que as AV abrem, o sangue acumulado nos átrios entra rapidamente; a sístole atrial completa só 20–30%.",
  ],
  [
    "Quando a frequência cardíaca aumenta muito, qual fase do ciclo encurta mais?",
    "Diástase (enchimento lento)",
    [
      "Ejeção ventricular",
      "Contração isovolumétrica",
      "Sístole atrial",
      "Relaxamento isovolumétrico",
    ],
    "A sístole muda pouco de duração; é a diástole, sobretudo a diástase, que encurta.",
  ],
  [
    "Com frequência de 75 bpm e volume sistólico de 70 mL, qual é o débito cardíaco aproximado?",
    "5,25 L/min",
    ["0,93 L/min", "52,5 L/min", "7,5 L/min", "1,07 L/min"],
    "Débito cardíaco = frequência × volume sistólico = 75 × 70 mL = 5.250 mL/min.",
  ],
  [
    "Na ejeção ventricular, quais valvas estão abertas?",
    "Aórtica e pulmonar",
    ["Tricúspide e mitral", "Todas as quatro", "Nenhuma", "Mitral e aórtica"],
    "Na ejeção as semilunares abrem e as atrioventriculares permanecem fechadas, impedindo o refluxo para os átrios.",
  ],
];
for (const [enunciado, certa, erradas, ex] of CICLO)
  questao({
    ficha: CORACAO,
    assunto: "Fisiologia cardíaca · Ciclo cardíaco",
    nivel: 3,
    enunciado,
    correta: { texto: certa, ex },
    distratores: erradas.map((t) => ({ texto: t, ex: `Incorreta. ${ex}` })),
    comentario: `${ex} Veja a animação "Coração em ação" no atlas.`,
  });

/* ---------------- corpo feminino ---------------- */
const FEMININO = [
  [
    "mama",
    "Para qual grupo de linfonodos drena a maior parte (cerca de 75%) da linfa da mama?",
    "Linfonodos axilares",
    [
      "Linfonodos paraesternais",
      "Linfonodos inguinais superficiais",
      "Linfonodos cervicais profundos",
      "Linfonodos mediastinais posteriores",
    ],
    "A maior parte da linfa da mama segue para a axila; o restante, sobretudo dos quadrantes mediais, vai para os paraesternais.",
  ],
  [
    "mama",
    "Em qual quadrante da mama o câncer é mais frequente?",
    "Superolateral",
    ["Superomedial", "Inferolateral", "Inferomedial", "Retroareolar"],
    "O quadrante superolateral, com o processo axilar, concentra mais tecido glandular.",
  ],
  [
    "ligamentos-suspensores-da-mama",
    "Que estrutura, tracionada por um tumor, causa retração da pele da mama (aspecto de casca de laranja)?",
    "Ligamentos suspensores (de Cooper)",
    [
      "Ductos lactíferos",
      "Músculo peitoral maior",
      "Fáscia clavipeitoral",
      "Glândulas areolares",
    ],
    "Os ligamentos suspensores vão da fáscia profunda à derme: se o tumor os encurta, a pele afunda.",
  ],
  [
    "papila-mamaria",
    "A papila mamária é referência de qual dermátomo?",
    "T4",
    ["T2", "T6", "T8", "T10"],
    "A pele da papila mamária é inervada pelo 4.º nervo intercostal.",
  ],
  [
    "ligamento-redondo-do-utero",
    "Na mulher, o que atravessa o canal inguinal?",
    "Ligamento redondo do útero",
    [
      "Ligamento útero-ovárico",
      "Ligamento suspensor do ovário",
      "Artéria uterina",
      "Ureter",
    ],
    "O ligamento redondo vai do corno do útero ao lábio maior, passando pelo canal inguinal.",
  ],
  [
    "ligamento-suspensor-do-ovario",
    "Qual ligamento leva a artéria e a veia ováricas até o ovário?",
    "Ligamento suspensor do ovário",
    [
      "Ligamento útero-ovárico",
      "Ligamento redondo do útero",
      "Mesométrio",
      "Ligamento cardinal",
    ],
    "O ligamento suspensor (infundibulopélvico) contém os vasos ováricos; o ureter passa logo atrás.",
  ],
  [
    "glandulas-vestibulares-maiores",
    "Onde se abrem os ductos das glândulas vestibulares maiores (de Bartholin)?",
    "Ao lado do óstio da vagina, entre o hímen e o lábio menor",
    [
      "Ao lado do óstio externo da uretra",
      "Na glande do clitóris",
      "No fórnice da vagina",
      "No monte do púbis",
    ],
    "As glândulas ficam atrás dos bulbos do vestíbulo e se abrem nas posições de 4 e 8 horas do óstio da vagina.",
  ],
  [
    "clitoris",
    "Qual estrutura masculina é homóloga ao clitóris?",
    "Pênis (corpos cavernosos e glande)",
    ["Escroto", "Próstata", "Glândula bulbouretral", "Corpo esponjoso apenas"],
    "O clitóris tem ramos, corpo (dois corpos cavernosos) e glande, como o pênis; os lábios maiores correspondem ao escroto.",
  ],
  [
    "vestibulo-da-vagina",
    "No vestíbulo da vagina, qual é a ordem das estruturas de frente para trás?",
    "Glande do clitóris, óstio externo da uretra, óstio da vagina",
    [
      "Óstio externo da uretra, glande do clitóris, óstio da vagina",
      "Óstio da vagina, óstio externo da uretra, glande do clitóris",
      "Glande do clitóris, óstio da vagina, óstio externo da uretra",
      "Óstio da vagina, glande do clitóris, óstio externo da uretra",
    ],
    "A uretra se abre entre o clitóris e a vagina, o que guia o cateterismo vesical na mulher.",
  ],
  [
    "pele-feminina",
    "Qual é o ângulo subpúbico típico da pelve feminina?",
    "Cerca de 90°",
    ["Cerca de 60°", "Cerca de 45°", "Cerca de 120°", "Cerca de 30°"],
    "A pelve feminina é mais larga, com abertura superior oval e ângulo subpúbico próximo de 90°; no homem, cerca de 60°.",
  ],
];
for (const [id, enunciado, certa, erradas, ex] of FEMININO) {
  const ficha = ESTRUTURA_POR_ID[id];
  if (!ficha) throw new Error("ficha inexistente: " + id);
  questao({
    ficha,
    assunto: "Corpo feminino · " + ficha.nome,
    nivel: 2,
    enunciado,
    correta: { texto: certa, ex },
    distratores: erradas.map((t) => ({ texto: t, ex: `Incorreta. ${ex}` })),
    comentario: ex,
  });
}

/* ---------------- órgãos ---------------- */

const ASSUNTO_ORGAO = {
  respiratorio: "Esplancnologia · Respiratório",
  digestorio: "Esplancnologia · Digestório",
  endocrino: "Esplancnologia · Endócrino e linfático",
};
const ORGAOS = ESTRUTURAS.filter(
  (e) => ASSUNTO_ORGAO[e.sistema] && e.tipo === "estrutura" && e.clinica,
).sort((a, b) => a.id.localeCompare(b.id));
for (const e of ORGAOS) {
  const outros = parecidos(
    ORGAOS.filter((o) => o.sistema === e.sistema),
    e,
  );
  if (!entrega(frase(e.resumo), e))
    questao({
      ficha: e,
      assunto: ASSUNTO_ORGAO[e.sistema],
      nivel: 2,
      enunciado: `Qual estrutura corresponde à descrição: "${frase(e.resumo)}"?`,
      correta: { texto: e.nome, ex: e.resumo },
      distratores: outros.map((o) => ({
        texto: o.nome,
        ex: `${o.nome}: ${frase(o.resumo)}.`,
      })),
      comentario: `${e.nome}: ${e.resumo} ${e.descricao}`,
    });
  const quadro = frase(
    e.clinica
      .split(/(?<=\.)\s/)
      .find((x) =>
        /les|câncer|cálculo|infec|obstru|inflam|aument|síndrome|perfur/i.test(x),
      ) || "",
  );
  if (quadro && !entrega(quadro, e))
    questao({
      ficha: e,
      assunto: ASSUNTO_ORGAO[e.sistema] + " · Clínica",
      nivel: 4,
      enunciado: `Qual estrutura está relacionada a: "${quadro}"?`,
      correta: { texto: e.nome, ex: e.clinica },
      distratores: outros.map((o) => ({
        texto: o.nome,
        ex: `${o.nome}: ${frase(o.clinica)}.`,
      })),
      comentario: `${e.nome}: ${e.clinica}`,
    });
}

/* ---------------- peças das articulações ---------------- */

const PECAS_ARTICULARES = ESTRUTURAS.filter(
  (e) => e.sistema === "articular" && e.tipo === "estrutura" && e.clinica,
).sort((a, b) => a.id.localeCompare(b.id));
const ARTS = ESTRUTURAS.filter((e) => e.tipo === "articulacao");
for (const e of PECAS_ARTICULARES) {
  const dona = ESTRUTURA_POR_ID[e.grupo];
  const outras = parecidos(PECAS_ARTICULARES, e);
  if (dona?.tipo === "articulacao")
    questao({
      ficha: e,
      assunto: "Artrologia · Componentes",
      nivel: 2,
      enunciado: `O(A) ${e.nome.replace(/\s*\(.*\)/, "").toLowerCase()} faz parte de qual articulação?`,
      correta: { texto: dona.nome, ex: `${e.nome}: ${frase(e.resumo)}.` },
      distratores: parecidos(ARTS, dona).map((x) => ({
        texto: x.nome,
        ex: `${x.nome}: ${frase(x.resumo)}.`,
      })),
      comentario: `${e.nome} — ${dona.nome}. ${e.descricao}`,
    });
  if (!entrega(frase(e.resumo), e))
    questao({
      ficha: e,
      assunto: "Artrologia · Ligamentos e acessórios",
      nivel: 3,
      enunciado: `Qual estrutura corresponde à descrição: "${frase(e.resumo)}"?`,
      correta: { texto: e.nome, ex: e.resumo },
      distratores: outras.map((o) => ({
        texto: o.nome,
        ex: `${o.nome}: ${frase(o.resumo)}.`,
      })),
      comentario: `${e.nome}: ${e.resumo} ${e.descricao}`,
    });
  const quadro = frase(
    e.clinica
      .split(/(?<=\.)\s/)
      .find((f) => /les|romp|rupt|entorse|luxa|síndrome|teste/i.test(f)) || "",
  );
  if (quadro && !entrega(quadro, e))
    questao({
      ficha: e,
      assunto: "Artrologia · Correlação clínica",
      nivel: 4,
      enunciado: `Qual estrutura articular está relacionada a: "${quadro}"?`,
      correta: { texto: e.nome, ex: e.clinica },
      distratores: outras.map((o) => ({
        texto: o.nome,
        ex: `${o.nome}: ${frase(o.clinica)}.`,
      })),
      comentario: `${e.nome}: ${e.clinica}`,
    });
}

/* ---------------- articulações ---------------- */

const ARTICULACOES = ESTRUTURAS.filter(
  (e) => e.tipo === "articulacao" && e.classificacao,
).sort((a, b) => a.id.localeCompare(b.id));
for (const j of ARTICULACOES) {
  questao({
    ficha: j,
    assunto: "Artrologia · Classificação",
    nivel: 3,
    enunciado: `Como se classifica a ${nomeMin(j)}?`,
    correta: { texto: frase(j.classificacao), ex: j.classificacao },
    distratores: embaralhar(ARTICULACOES.filter((x) => x.id !== j.id)).map((x) => ({
      texto: frase(x.classificacao),
      ex: `É a classificação da ${nomeMin(x)}.`,
    })),
    comentario: `${j.nome}: ${j.classificacao}. Movimentos: ${j.movimentos}`,
  });
  if (j.movimentos) {
    questao({
      ficha: j,
      assunto: "Artrologia · Movimentos",
      nivel: 2,
      enunciado: `Quais movimentos ocorrem na ${nomeMin(j)}?`,
      correta: { texto: frase(j.movimentos), ex: j.movimentos },
      distratores: embaralhar(
        ARTICULACOES.filter((x) => x.id !== j.id && x.movimentos),
      ).map((x) => ({
        texto: frase(x.movimentos),
        ex: `São os movimentos da ${nomeMin(x)}.`,
      })),
      comentario: `${j.nome}: ${j.movimentos}`,
    });
  }
}

writeFileSync("src/questoes/data/questoes-atlas.json", JSON.stringify(saida));
const porSistema = {};
for (const q of saida) porSistema[q.s] = (porSistema[q.s] || 0) + 1;
console.log(saida.length, "questões geradas", porSistema);
