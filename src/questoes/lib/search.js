// Busca com sinônimos e filtros do banco de questões.

import { Q, SYN } from "./constants";
import { normalizar, assuntoPrincipal, subassunto } from "./utils";
import { ultima, idsParaRevisar, maisDificeis } from "./progress";

export function filtrosPadrao() {
  return {
    q: "", // texto da busca
    sys: [], // sistemas
    reg: "", // região
    ass: "", // assunto
    sub: "", // subassunto
    lv: [], // níveis
    types: [], // tipos de questão
    orig: [], // origem (banco, novas, atlas)
    st: "todas", // situação
    sort: "padrao",
    showReg: false,
  };
}

/* ---------------- texto pesquisável de cada questão ---------------- */

const cacheTexto = {};

function textoPesquisavel(q) {
  if (!cacheTexto[q.id]) {
    cacheTexto[q.id] = normalizar(
      [
        q.t,
        q.a,
        q.s,
        q.r,
        q.sub,
        q.j,
        ...(q.it || []),
        ...(q.o || []),
        ...(q.left || []),
        ...(q.right || []),
        ...(q.correct || []),
        q.texto || "",
        ...(q.e || []).map((x) => x[1]),
        ...(q.ex || []),
        ...(q.tags || []),
      ].join(" "),
    );
  }
  return cacheTexto[q.id];
}

/* ---------------- expansão da busca com sinônimos ---------------- */

const sinonimos = Object.fromEntries(
  Object.entries(SYN).map(([k, v]) => [normalizar(k), normalizar(v)]),
);

/**
 * Transforma a busca numa lista de termos; cada termo é uma lista de alternativas.
 * Ex.: "trompa direita" -> [["trompa", "tuba uterina"], ["direita"]]
 * A questão precisa conter pelo menos uma alternativa de cada termo.
 */
export function expandirBusca(texto) {
  let resto = normalizar(texto).trim();
  if (!resto) return [];

  const termos = [];

  // 1) expressões com espaço ("trompa de eustáquio"), das mais longas às mais curtas
  Object.keys(sinonimos)
    .sort((a, b) => b.length - a.length)
    .forEach((k) => {
      if (k.includes(" ") && resto.includes(k)) {
        termos.push([k, sinonimos[k]]);
        resto = resto.replace(k, " ");
      }
    });

  // 2) palavras soltas, com sinônimos nos dois sentidos
  resto
    .split(/\s+/)
    .filter((w) => w.length > 1)
    .forEach((w) => {
      const alternativas = [w];
      if (sinonimos[w]) alternativas.push(sinonimos[w]);
      Object.entries(sinonimos).forEach(([k, v]) => {
        if (v === w) alternativas.push(k);
      });
      termos.push(alternativas);
    });

  return termos;
}

/* ---------------- filtragem ---------------- */

export function filtrarQuestoes(S, f) {
  const termos = expandirBusca(f.q);

  let r = Q.filter(
    (q) =>
      (!f.sys.length || f.sys.includes(q.s)) &&
      (!f.reg || q.r === f.reg) &&
      (!f.ass || assuntoPrincipal(q) === f.ass) &&
      (!f.sub || subassunto(q) === f.sub) &&
      (!f.lv.length || f.lv.includes(q.n)) &&
      (!f.types.length || f.types.includes(q.sub)) &&
      (!f.orig?.length || f.orig.includes(q.origem)),
  );

  // situação
  if (f.st === "respondidas") r = r.filter((q) => S.hist[q.id]);
  if (f.st === "nao") r = r.filter((q) => !S.hist[q.id]);
  if (f.st === "erradas") {
    r = r.filter((q) => {
      const l = ultima(S, q.id);
      return l && l.sc < 1;
    });
  }
  if (f.st === "favoritas") r = r.filter((q) => S.fav[q.id]);
  if (f.st === "revisar") {
    const vencidas = new Set(idsParaRevisar(S));
    r = r.filter((q) => vencidas.has(q.id));
  }

  // busca
  if (termos.length) {
    r = r.filter((q) => {
      const texto = textoPesquisavel(q);
      return termos.every((alts) => alts.some((t) => texto.includes(t)));
    });
  }

  // ordenação
  if (f.sort === "dificeis") {
    const ordem = maisDificeis(S);
    r.sort((a, b) => ordem.indexOf(a) - ordem.indexOf(b));
  }
  if (f.sort === "recentes") {
    r.sort((a, b) => b.added.localeCompare(a.added) || b.id - a.id);
  }
  if (f.sort === "nivel") {
    r.sort((a, b) => a.n - b.n || a.id - b.id);
  }

  return r;
}
