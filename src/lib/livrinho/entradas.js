// Entradas do livrinho: estruturas (fichas) e acidentes (forames, processos,
// partes), na ordem em que aparecem no material enviado ou no roteiro.

import { ESTRUTURAS, ESTRUTURA_POR_ID, nosDaFicha } from "../../data/estruturas";
import ROTEIRO from "../../data/roteiro.json";
import { PROVAS_ANTIGAS } from "../../data/provasAntigas";
import { MARCADORES } from "../marcadores";
import { normalizar } from "../respostas";
import { reconhecer } from "../prova/catalogo";
import { vistaDaFicha, ladoInicial } from "../vistaDaFicha";

const OSSOS_DO_CRANIO = new Set([
  "cranio", "osso-frontal", "osso-parietal", "osso-temporal", "osso-occipital",
  "osso-esfenoide", "osso-etmoide", "maxila", "mandibula", "osso-zigomatico",
  "osso-palatino", "osso-nasal", "vomer", "osso-lacrimal",
]);

/**
 * Forames e aberturas do crânio que não têm ponto próprio no modelo: o livrinho
 * destaca os ossos que os formam, na vista em que aparecem (superior = base
 * interna vista de cima, com o resto do crânio transparente; inferior = base externa).
 */
const FORAMES = {
  "forame jugular": { ossos: ["osso-temporal", "osso-occipital"], vista: "inferior" },
  "forame redondo": { ossos: ["osso-esfenoide"], vista: "superior" },
  "forame oval": { ossos: ["osso-esfenoide"], vista: "inferior" },
  "forame espinhoso": { ossos: ["osso-esfenoide"], vista: "inferior" },
  "canal optico": { ossos: ["osso-esfenoide"], vista: "superior" },
  "fissura orbital superior": { ossos: ["osso-esfenoide"], vista: "anterior" },
  "fissura orbital inferior": { ossos: ["osso-esfenoide", "maxila"], vista: "anterior" },
  "canal do hipoglosso": { ossos: ["osso-occipital"], vista: "inferior" },
  "forame magno": { ossos: ["osso-occipital"], vista: "inferior" },
  "meato acustico interno": { ossos: ["osso-temporal"], vista: "superior" },
  "meato acustico externo": { ossos: ["osso-temporal"], vista: "lateral-direita" },
  "forame lacero": { ossos: ["osso-esfenoide", "osso-temporal", "osso-occipital"], vista: "inferior" },
  "canal carotico": { ossos: ["osso-temporal"], vista: "inferior" },
  "forame estilomastoideo": { ossos: ["osso-temporal"], vista: "inferior" },
  "lamina cribriforme": { ossos: ["osso-etmoide"], vista: "superior" },
  "fossa anterior do cranio": { ossos: ["osso-frontal", "osso-etmoide", "osso-esfenoide"], vista: "superior" },
  "fossa media do cranio": { ossos: ["osso-esfenoide", "osso-temporal"], vista: "superior" },
  "fossa posterior do cranio": { ossos: ["osso-occipital", "osso-temporal"], vista: "superior" },
};
const ABERTURA = /^(forame|forames|canal|meato|fissura|fossa|lamina)\b/;

const ultimoTrecho = (nome) => nome.split("›").pop().trim();

function vistaDoAcidente(e, nome) {
  const n = normalizar(nome);
  if (FORAMES[n]) return FORAMES[n].vista;
  if (OSSOS_DO_CRANIO.has(e.id) && ABERTURA.test(n)) return "inferior";
  return vistaDaFicha(e);
}

/** Uma entrada de estrutura. */
export function entradaDeFicha(e) {
  return { chave: e.id, tipo: "ficha", nome: e.nome, e };
}

/** Uma entrada de acidente da ficha `e` (nome como aparece no material). */
export function entradaDeAcidente(e, nomeDoAcidente, nomeMostrado = nomeDoAcidente) {
  const ac = (e.acidentes || []).find((a) => a.nome === nomeDoAcidente) || null;
  const n = normalizar(nomeMostrado);
  const especial = FORAMES[n];
  let foco = null;
  let ponto = null;
  if (especial) {
    foco = { ids: especial.ossos.flatMap((o) => nosDaFicha(o)), lado: "" };
    // a figura mostra os ossos (ex.: forame jugular citado num nervo): a dona vira o osso
    e = ESTRUTURA_POR_ID[especial.ossos[0]] || e;
  } else if (e.nos?.length) {
    let lado = ladoInicial(e);
    const porLado = ac?.marcador && MARCADORES[e.id]?.[ac.marcador];
    if (porLado) {
      if (!(lado in porLado)) lado = Object.keys(porLado)[0];
      ponto = porLado[lado];
      if (lado && !e.lados.includes(lado)) lado = "";
    }
    foco = { id: e.id, lado };
  }
  return {
    chave: `${e.id}|${nomeMostrado}`,
    tipo: "acidente",
    nome: nomeMostrado,
    e,
    desc: ac?.desc || "",
    acTipo: ac?.tipo,
    foco,
    vista: vistaDoAcidente(e, nomeMostrado),
    ponto,
  };
}

/** Todas as entradas do roteiro prático, na ordem do roteiro. */
export function entradasDoRoteiro() {
  const vistas = new Set();
  const saida = [];
  for (const s of ROTEIRO.sistemas)
    for (const g of s.grupos)
      for (const i of g.itens) {
        const e = ESTRUTURA_POR_ID[i.f];
        if (!e) continue;
        const ent = i.a ? entradaDeAcidente(e, i.a, ultimoTrecho(i.n)) : entradaDeFicha(e);
        if (vistas.has(ent.chave)) continue;
        vistas.add(ent.chave);
        saida.push(ent);
      }
  return saida;
}

// índice de nomes de acidentes: nome normalizado -> [{ e, nome }]
let indiceDeAcidentes = null;
function montarIndice() {
  if (indiceDeAcidentes) return indiceDeAcidentes;
  indiceDeAcidentes = new Map();
  for (const e of ESTRUTURAS)
    for (const a of e.acidentes || []) {
      const n = normalizar(a.nome.replace(/\(.*?\)/g, ""));
      if (n.split(" ").length < 2 || n.length < 8) continue; // "Corpo", "Cabeça": genérico demais
      if (!indiceDeAcidentes.has(n)) indiceDeAcidentes.set(n, []);
      indiceDeAcidentes.get(n).push({ e, nome: a.nome });
    }
  return indiceDeAcidentes;
}

const AMBIGUOS = {
  atlas: / atlas (?!(de|do|da|of|humano|anatomico|fotografico|netter|sobotta|colorido|interativo)\b)/,
};

/**
 * Posição de um termo no material. Vale mais a linha que COMEÇA com o termo
 * (item de lista, título, legenda de figura) do que uma citação no meio de um
 * parágrafo de introdução, que bagunçaria a ordem.
 */
function criarLocalizador(texto) {
  const plano = " " + normalizar(texto) + " ";
  const linhas = [];
  let pos = 0;
  for (const bruta of texto.split(/\n/)) {
    const n = normalizar(bruta);
    if (n) {
      // tira marcadores de lista no começo ("a", "1", "iv"...)
      const semMarcador = n.replace(/^((\d+|[a-z]|[ivx]+) )+/, "");
      linhas.push({ pos, n: semMarcador });
      pos += n.length + 1;
    }
  }
  const cache = new Map();
  return (termo) => {
    if (cache.has(termo)) return cache.get(termo);
    const ambiguo = AMBIGUOS[termo];
    if (ambiguo) {
      // "atlas" de livro (Atlas de Anatomia, Netter...) não é a vértebra C1
      const m = ambiguo.exec(plano);
      const p = m ? m.index : Infinity;
      cache.set(termo, p);
      return p;
    }
    let melhor = Infinity;
    for (const l of linhas)
      if (l.n === termo || l.n.startsWith(termo + " ")) {
        melhor = l.pos;
        break;
      }
    if (melhor === Infinity) {
      const i = plano.indexOf(" " + termo + " ");
      if (i >= 0) {
        // converte para a mesma escala das linhas (aproximada pela proporção do texto)
        melhor = i;
      }
    }
    cache.set(termo, melhor);
    return melhor;
  };
}

/**
 * Entradas encontradas no texto do material, na ordem em que aparecem:
 * as estruturas e, se pedido, os acidentes citados (forames, processos...).
 */
export function entradasDoTexto(texto) {
  const posicaoNoTexto = criarLocalizador(texto);
  const achadas = reconhecer(texto);
  const entradas = [];
  const posFicha = new Map();
  // fichas com o mesmo nome (ex.: "Coração" e o grupo "Coração e pericárdio"): fica uma só
  const porNome = new Map();
  for (const id of achadas.keys()) {
    const e = ESTRUTURA_POR_ID[id];
    if (!e) continue;
    const n = normalizar(e.nome);
    const atual = porNome.get(n);
    if (!atual || (e.temModelo && !ESTRUTURA_POR_ID[atual].temModelo)) porNome.set(n, id);
  }
  const escolhidas = new Set(porNome.values());
  for (const [id, r] of achadas) {
    const e = ESTRUTURA_POR_ID[id];
    if (!e || !escolhidas.has(id)) continue;
    const pos = Math.min(...[...r.termos.keys()].map((t) => posicaoNoTexto(t)));
    if (pos === Infinity) continue; // só citações ambíguas (ex.: "Atlas de Anatomia")
    posFicha.set(id, pos);
    entradas.push({ pos, ent: entradaDeFicha(e) });
  }
  // acidentes: o nome precisa aparecer e a estrutura dona também (ou o nome ser único)
  const vistos = new Set();
  for (const [n, donos] of montarIndice()) {
    const pos = posicaoNoTexto(n);
    if (pos === Infinity) continue;
    const citados = donos.filter((d) => posFicha.has(d.e.id));
    let dono = null;
    if (citados.length) {
      // a estrutura citada mais perto, antes do acidente
      dono = citados.reduce((a, b) => {
        const da = pos - posFicha.get(a.e.id);
        const db = pos - posFicha.get(b.e.id);
        return (db >= 0 && (da < 0 || db < da)) ? b : a;
      });
    } else if (donos.length === 1) dono = donos[0];
    if (!dono) continue;
    const ent = entradaDeAcidente(dono.e, dono.nome);
    if (vistos.has(ent.chave)) continue;
    vistos.add(ent.chave);
    entradas.push({ pos, ent });
  }
  // forames do crânio sem acidente próprio (ex.: forame jugular)
  for (const n of Object.keys(FORAMES)) {
    const pos = posicaoNoTexto(n);
    if (pos === Infinity) continue;
    if (entradas.some((x) => x.ent.tipo === "acidente" && normalizar(x.ent.nome) === n)) continue;
    const nome = n.charAt(0).toUpperCase() + n.slice(1);
    const bonito = nome
      .replace("optico", "óptico")
      .replace("acustico", "acústico")
      .replace("lacero", "lácero")
      .replace("carotico", "carótico")
      .replace("estilomastoideo", "estilomastóideo")
      .replace("lamina", "Lâmina")
      .replace("media", "média")
      .replace("cranio", "crânio");
    entradas.push({ pos, ent: entradaDeAcidente(ESTRUTURA_POR_ID.cranio, "Forames da base do crânio", bonito) });
  }
  entradas.sort((a, b) => a.pos - b.pos);
  return entradas.map((x) => x.ent);
}

/** As 60 estações das provas anteriores, na ordem do gabarito (uma entrada por estação). */
export function entradasDasProvas() {
  const saida = [];
  let n = 0;
  for (const prova of PROVAS_ANTIGAS)
    for (const st of prova.estacoes) {
      n++;
      const e = ESTRUTURA_POR_ID[st.ficha];
      if (!e) continue;
      const nomeAc = st.acidente || st.semPonto;
      const ent = nomeAc ? entradaDeAcidente(e, nomeAc, st.resposta) : entradaDeFicha(e);
      saida.push({ ...ent, chave: `prova${n}|${ent.chave}`, estacao: n, prova: prova.nome, resposta: st.resposta });
    }
  return saida;
}
