// Progresso do estudante: estado salvo, histórico, revisão espaçada e estatísticas.
//
// Todas as funções recebem o estado (S) como parâmetro. As que terminam em
// "Em" (ex.: registrarEm) alteram o objeto recebido — use-as dentro de update().

import { Q, byId, DIA } from "./constants";

/** Mesma chave do arquivo original, para manter o progresso já salvo. */
const CHAVE = "anatomia_plataforma_v1";

export function estadoInicial() {
  return {
    hist: {}, // id -> [{ t, sc, ms, src }]
    fav: {}, // id -> 1
    srs: {}, // id -> { reps, int, ef, due }
    sims: [], // simulados concluídos
    cur: null, // simulado em andamento
    theme: null,
    practice: null, // sessão de prática em andamento
    bankF: null, // filtros do banco
    simCfg: null, // última configuração de simulado
    atlasF: null, // filtros do atlas
    statsP: null, // período do gráfico de evolução
  };
}

export function carregarEstado() {
  const base = estadoInicial();
  try {
    return Object.assign(base, JSON.parse(localStorage.getItem(CHAVE)) || {});
  } catch {
    return base;
  }
}

export function salvarEstado(S) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(S));
  } catch {
    // armazenamento indisponível: segue sem salvar
  }
}

/* ---------------- histórico ---------------- */

/** Última tentativa registrada para a questão (ou null). */
export function ultima(S, id) {
  const h = S.hist[id];
  return h && h.length ? h[h.length - 1] : null;
}

/** "ok", "part", "bad" ou "" (nunca respondida). */
export function situacao(S, id) {
  const l = ultima(S, id);
  if (!l) return "";
  if (l.sc >= 1) return "ok";
  return l.sc > 0 ? "part" : "bad";
}

/** Registra uma tentativa e atualiza a revisão espaçada. */
export function registrarEm(S, q, sc, ms, origem) {
  if (!S.hist[q.id]) S.hist[q.id] = [];
  S.hist[q.id].push({
    t: Date.now(),
    sc,
    ms: Math.min(ms, 30 * 60e3),
    src: origem,
  });
  atualizarRevisaoEm(S, q.id, sc);
}

/* ---------------- revisão espaçada (estilo SM-2 simplificado) ---------------- */

function atualizarRevisaoEm(S, id, sc) {
  const r = S.srs[id] || { reps: 0, int: 0, ef: 2.5, due: 0 };

  if (sc >= 1) {
    // acertou: intervalo cresce (1 → 3 → int × fator)
    r.reps++;
    r.int = r.reps === 1 ? 1 : r.reps === 2 ? 3 : Math.round(r.int * r.ef);
    r.ef = Math.min(3, r.ef + 0.1);
  } else if (sc > 0) {
    // parcial: volta amanhã
    r.reps = 0;
    r.int = 1;
    r.ef = Math.max(1.3, r.ef - 0.15);
  } else {
    // errou: volta em 10 minutos
    r.reps = 0;
    r.int = 0;
    r.ef = Math.max(1.3, r.ef - 0.2);
  }

  r.due = Date.now() + (r.int ? r.int * DIA : 10 * 60e3);
  S.srs[id] = r;
}

/** Ids das questões cuja revisão já venceu, das mais atrasadas para as mais recentes. */
export function idsParaRevisar(S) {
  return Object.entries(S.srs)
    .filter(([id, r]) => r.due <= Date.now() && byId[id])
    .sort((a, b) => a[1].due - b[1].due)
    .map(([id]) => Number(id));
}

/* ---------------- estatísticas ---------------- */

/**
 * Para um conjunto de ids:
 *   n   = quantas foram respondidas
 *   acc = média da última nota de cada uma
 *   att = total de tentativas
 *   avg = tempo médio por tentativa (ms)
 */
export function estatisticas(S, ids) {
  let n = 0;
  let sc = 0;
  let ms = 0;
  let att = 0;

  ids.forEach((id) => {
    const l = ultima(S, id);
    if (l) {
      n++;
      sc += l.sc;
    }
    (S.hist[id] || []).forEach((h) => {
      att++;
      ms += h.ms || 0;
    });
  });

  return { n, acc: n ? sc / n : 0, att, avg: att ? ms / att : 0 };
}

/** Questões que o estudante mais erra (proporção de erros, depois nº de tentativas). */
export function maisDificeisParaVoce(S) {
  return Q.filter((q) => S.hist[q.id])
    .map((q) => {
      const h = S.hist[q.id];
      const taxaErro = h.filter((x) => x.sc < 1).length / h.length;
      return [q, taxaErro, h.length];
    })
    .filter((x) => x[1] > 0)
    .sort((a, b) => b[1] - a[1] || b[2] - a[2])
    .map((x) => x[0]);
}

/** Todas as questões: primeiro as difíceis para você, depois por nível decrescente. */
export function maisDificeis(S) {
  const doUsuario = maisDificeisParaVoce(S);
  const resto = Q.filter((q) => !doUsuario.includes(q)).sort((a, b) => b.n - a.n);
  return [...doUsuario, ...resto];
}
