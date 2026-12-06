// Montagem e finalização de simulados.

import { Q, byId, SYSTEMS, REGIONS } from "./constants";
import { embaralhar } from "./utils";
import { corrigir, respondida } from "./grading";
import { registrarEm } from "./progress";

/** Configuração padrão da tela "Novo simulado". */
export function configPadrao() {
  return {
    mode: "geral", // geral | sistema | regiao
    sys: SYSTEMS.slice(),
    regs: REGIONS.slice(),
    n: 40,
    useT: true,
    min: 60,
    feedback: "end", // end = modo prova | now = modo estudo
    types: [],
    lvOn: false,
    levels: { 1: 15, 2: 35, 3: 30, 4: 15, 5: 5 },
    disc: false,
    orig: [], // vazio = todas as origens
    tempo: { modo: "total", minutos: 60, segundos: 90 },
  };
}

/** Questões disponíveis para a configuração da tela. */
export function questoesDisponiveis(c) {
  return Q.filter(
    (q) =>
      (c.mode === "regiao"
        ? c.regs.includes(q.r)
        : c.mode === "geral" || c.sys.includes(q.s)) &&
      (!c.types.length || c.types.includes(q.sub)) &&
      (!c.orig?.length || c.orig.includes(q.origem)) &&
      (c.disc || q.k !== "disc"),
  );
}

/** Sorteia os ids do simulado, respeitando a proporção por nível se houver. */
export function sortearQuestoes(cfg) {
  const pool = Q.filter(
    (q) =>
      (cfg.mode === "regiao" ? cfg.regs.includes(q.r) : cfg.sys.includes(q.s)) &&
      (!cfg.types || !cfg.types.length || cfg.types.includes(q.sub)) &&
      (!cfg.orig?.length || cfg.orig.includes(q.origem)) &&
      (cfg.disc || q.k !== "disc"),
  );
  const n = Math.min(cfg.n, pool.length);

  if (!cfg.levels) {
    return embaralhar(pool.map((q) => q.id)).slice(0, n);
  }

  // separa por nível e pega a fatia proporcional de cada um
  const total = Object.values(cfg.levels).reduce((a, b) => a + b, 0) || 1;
  const porNivel = {};
  pool.forEach((q) => {
    (porNivel[q.n] = porNivel[q.n] || []).push(q.id);
  });

  let ids = [];
  Object.entries(cfg.levels).forEach(([nivel, peso]) => {
    const k = Math.round((n * peso) / total);
    ids.push(...embaralhar(porNivel[nivel] || []).slice(0, k));
  });

  // completa com outras questões se faltar algum nível
  const resto = embaralhar(pool.map((q) => q.id).filter((id) => !ids.includes(id)));
  while (ids.length < n && resto.length) ids.push(resto.pop());

  return embaralhar(ids.slice(0, n));
}

/** Cria o objeto de um simulado em andamento (ou null se não houver questões). */
export function criarSimulado(cfg, ids = sortearQuestoes(cfg)) {
  if (!ids.length) return null;
  return {
    id: Date.now(),
    cfg,
    ids,
    ans: {},
    lim: cfg.lim || 0,
    t0: Date.now(),
    i: 0,
    done: false,
    fb: cfg.feedback,
    checked: {},
    ms: {},
    showGrid: false,
  };
}

/**
 * Finaliza o simulado em andamento (S.cur): calcula as notas, registra as
 * respostas no histórico e guarda o resultado em S.sims. Devolve o id do resultado.
 */
export function finalizarSimuladoEm(S, automatico) {
  const C = S.cur;
  const usado = Math.min((Date.now() - C.t0) / 1000, C.lim || 1e9);

  const scores = {};
  C.ids.forEach((id) => {
    const q = byId[id];
    const a = C.ans[id];
    const sc = corrigir(q, a);
    scores[id] = sc;
    // no modo estudo, questões já verificadas já foram registradas
    const jaRegistrada = C.fb === "now" && C.checked[id];
    if (respondida(q, a) && !jaRegistrada) {
      registrarEm(S, q, sc, (C.ms && C.ms[id]) || 0, "simulado");
    }
  });

  const nota = (C.ids.reduce((s, id) => s + scores[id], 0) / C.ids.length) * 10;

  const resultado = {
    id: C.id,
    cfg: C.cfg,
    ids: C.ids,
    ans: C.ans,
    scores,
    nota,
    used: usado,
    lim: C.lim,
    auto: automatico,
  };

  S.sims.push(resultado);
  if (S.sims.length > 60) S.sims.shift();
  S.cur = null;

  return resultado.id;
}

/** Texto do escopo de um simulado, para o histórico. */
export function descreverEscopo(cfg, nomeCurto) {
  if (cfg.mode === "geral") return "Geral";
  if (cfg.mode === "regiao") return "Regiões";
  return cfg.sys.map(nomeCurto).join(", ");
}
