// Carrega os dados do atlas (pasta dados/) uma vez só e monta os índices.

let carregando = null;

export const D = {
  estruturas: [],
  porId: {},
  sistemas: [],
  sistemaPorId: {},
  cores: {},
  regioes: [],
  camadas: [],
  tiposDeAcidente: {},
  marcadores: {},
  lados: {},
};

async function json(caminho) {
  const r = await fetch(caminho);
  if (!r.ok) throw new Error(`Não consegui abrir ${caminho} (${r.status})`);
  return r.json();
}

/** Carrega fichas, sistemas, marcadores e lados (as questões vêm à parte). */
export function carregarDados() {
  if (carregando) return carregando;
  carregando = (async () => {
    const [estruturas, sis, marcadores, lados] = await Promise.all([
      json("dados/estruturas.json"),
      json("dados/sistemas.json"),
      json("dados/marcadores.json"),
      json("dados/lados.json"),
    ]);
    D.estruturas = estruturas;
    D.porId = Object.fromEntries(estruturas.map((e) => [e.id, e]));
    D.sistemas = sis.sistemas;
    D.sistemaPorId = Object.fromEntries(sis.sistemas.map((s) => [s.id, s]));
    D.cores = sis.cores;
    D.regioes = sis.regioes;
    D.camadas = sis.camadas;
    D.tiposDeAcidente = sis.tiposDeAcidente;
    D.marcadores = marcadores;
    D.lados = lados;
    return D;
  })();
  return carregando;
}

let questoes = null;
/** Banco de questões completo (arquivo grande: só carrega quando precisa), com as do roteiro. */
export function carregarQuestoes() {
  if (!questoes)
    questoes = Promise.all([json("dados/questoes.json"), json("dados/questoes-roteiro.json")]).then(
      ([banco, roteiro]) => [...banco, ...roteiro],
    );
  return questoes;
}

let roteiro = null;
/** Itens do roteiro de estudo prático, ligados às fichas, e as questões relacionadas. */
export function carregarRoteiro() {
  if (!roteiro)
    roteiro = json("dados/roteiro.json").then((r) => {
      r.idsQuestoes = new Set(r.questoes);
      r.fichas = new Set(r.sistemas.flatMap((s) => s.grupos.flatMap((g) => g.itens.map((i) => i.ficha))));
      return r;
    });
  return roteiro;
}

/* ---------------- modo roteiro (ligado pelo código secreto) ---------------- */

export function modoRoteiro() {
  return lerLocal("modo-roteiro", false) === true;
}

export function definirModoRoteiro(ligado) {
  gravarLocal("modo-roteiro", !!ligado);
  window.dispatchEvent(new CustomEvent("modo-roteiro", { detail: !!ligado }));
}

/** Questões em uso: no modo roteiro, só as ligadas ao roteiro prático. */
export async function questoesAtivas() {
  const banco = await carregarQuestoes();
  if (!modoRoteiro()) return banco;
  const r = await carregarRoteiro();
  return banco.filter((q) => q.roteiro || r.idsQuestoes.has(q.id));
}

/* ---------------- texto ---------------- */

/** Minúsculas e sem acentos ("Fêmur" -> "femur"). */
export function normalizar(texto) {
  return String(texto ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/** Escapa texto para colocar dentro de HTML. */
export function esc(texto) {
  return String(texto ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
}

/** Busca fichas: todas as palavras precisam aparecer; nome que começa com a busca vem primeiro. */
export function buscarEstruturas(lista, consulta) {
  const termos = normalizar(consulta).split(/\s+/).filter(Boolean);
  if (!termos.length) return lista;
  const pontuadas = [];
  for (const e of lista) {
    const nome = normalizar(e.nome);
    const texto = normalizar(
      [e.nome, e.latim, e.regiao, ...(e.acidentes || []).map((a) => a.nome)].join(" "),
    );
    if (!termos.every((t) => texto.includes(t))) continue;
    const p = nome.startsWith(termos[0]) ? 0 : nome.includes(termos[0]) ? 1 : 2;
    pontuadas.push([p, e]);
  }
  return pontuadas.sort((a, b) => a[0] - b[0]).map((x) => x[1]);
}

export function nomeDoLado(lado) {
  return lado === "D" ? "direito" : lado === "E" ? "esquerdo" : "";
}

/** Cor de uma estrutura no modelo (cor especial, tecido articular ou cor do sistema). */
export function corDaEstrutura(id, sistema) {
  if (D.cores[id]) return D.cores[id];
  if (sistema === "articular") {
    if (id.startsWith("capsula-")) return "#a9c1d9";
    if (/^(disco|discos|menisco|labio)-/.test(id)) return "#7fb0c4";
    if (id.startsWith("membranas-")) return "#c4d3da";
    return "#cfdde3";
  }
  return D.sistemaPorId[sistema]?.cor || "#cccccc";
}

/** Partes da região ("Tórax / Abdome" -> ["Tórax", "Abdome"]). */
export function partesDaRegiao(texto) {
  return String(texto || "")
    .split("/")
    .map((p) => p.replace(/\(.*\)/, "").trim());
}

/* ---------------- armazenamento local (pode falhar em modo privado) ---------------- */

export function lerLocal(chave, padrao) {
  try {
    const v = localStorage.getItem("atlas:" + chave);
    return v == null ? padrao : JSON.parse(v);
  } catch {
    return padrao;
  }
}

export function gravarLocal(chave, valor) {
  try {
    localStorage.setItem("atlas:" + chave, JSON.stringify(valor));
  } catch {
    /* sem armazenamento: segue sem salvar */
  }
}

/** Qualidade dos modelos: "leve" em aparelhos modestos. */
export function qualidadePadrao() {
  const memoria = navigator.deviceMemory;
  const nucleos = navigator.hardwareConcurrency || 8;
  const pequena = window.matchMedia("(max-width: 760px)").matches;
  return (memoria !== undefined && memoria <= 4) || nucleos <= 4 || pequena
    ? "leve"
    : "normal";
}
