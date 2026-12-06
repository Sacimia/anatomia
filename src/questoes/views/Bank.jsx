// Banco de questões: busca com sinônimos, filtros e lista.

import { useEffect, useMemo, useState } from "react";
import { useApp } from "../AppContext";
import {
  Q,
  REGIONS,
  TIPOS,
  NIVEIS,
  ICONES,
  SISTEMAS_COM_QUESTOES,
  ORIGENS,
} from "../lib/constants";
import {
  alternar,
  assuntoPrincipal,
  subassunto,
  nomeCurto,
  previaQuestao,
  embaralhar,
} from "../lib/utils";
import { SeletorQuantidade } from "../../components/Personalizar";
import { situacao } from "../lib/progress";
import { filtrosPadrao, filtrarQuestoes } from "../lib/search";
import Level from "../components/Level";
import FavButton from "../components/FavButton";
import Chip from "../components/Chip";

const LIMITE_LISTA = 300;

const SITUACOES = [
  ["todas", "Todas"],
  ["nao", "Não respondidas"],
  ["respondidas", "Respondidas"],
  ["erradas", "Erradas"],
  ["favoritas", "Favoritas ★"],
  ["revisar", "Para revisar hoje"],
];

const ORDENS = [
  ["padrao", "Ordem padrão"],
  ["nivel", "Por nível"],
  ["dificeis", "Mais difíceis"],
  ["recentes", "Mais recentes"],
];

const ICONE_SITUACAO = { ok: "✓", bad: "✕", part: "½" };

export default function Bank() {
  const { S, update, go } = useApp();
  const f = { ...filtrosPadrao(), ...(S.bankF || {}) };

  // texto digitado na busca (aplicado com atraso, para não filtrar a cada tecla)
  const [busca, setBusca] = useState(f.q);

  function mudarFiltros(alteracoes) {
    update((d) => {
      d.bankF = { ...filtrosPadrao(), ...(d.bankF || {}), ...alteracoes };
    });
  }

  useEffect(() => {
    if (busca === f.q) return;
    const t = setTimeout(() => mudarFiltros({ q: busca }), 180);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busca]);

  const resultado = useMemo(
    () => filtrarQuestoes(S, f),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [S.bankF, S.hist, S.fav, S.srs],
  );

  /* ---------- opções dependentes ---------- */

  const doSistema = (q) => !f.sys.length || f.sys.includes(q.s);

  const assuntos = [...new Set(Q.filter(doSistema).map(assuntoPrincipal))].sort();

  const subassuntos = [
    ...new Set(
      Q.filter((q) => doSistema(q) && assuntoPrincipal(q) === f.ass)
        .map(subassunto)
        .filter(Boolean),
    ),
  ].sort();

  /* ---------- ações ---------- */

  // sessão personalizada: quantas questões e em que ordem
  const [qtd, setQtd] = useState(20);
  const [aleatoria, setAleatoria] = useState(true);
  const [mostrarSessao, setMostrarSessao] = useState(false);

  function praticarSessao() {
    if (!resultado.length) return;
    let ids = resultado.map((q) => q.id);
    if (aleatoria) ids = embaralhar(ids);
    ids = ids.slice(0, Math.min(qtd, ids.length));
    update((d) => {
      d.practice = { ids, i: 0, ans: {}, done: {}, label: `Sessão de ${ids.length}` };
    });
    go("practice");
  }

  function praticar(inicio) {
    if (!resultado.length) return;
    update((d) => {
      d.practice = {
        ids: resultado.map((q) => q.id),
        i: inicio,
        ans: {},
        done: {},
        label: "Banco",
      };
    });
    go("practice");
  }

  function limpar() {
    setBusca("");
    update((d) => {
      d.bankF = filtrosPadrao();
    });
  }

  /* ---------- tela ---------- */

  return (
    <>
      <div className="row" style={{ marginBottom: 14 }}>
        <div>
          <h1>Banco de questões</h1>
          <div className="mut small">
            Combine filtros, pesquise por estruturas e sinônimos, e pratique.
          </div>
        </div>
      </div>

      <div className="search" style={{ marginBottom: 14 }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          placeholder="Pesquisar: ex. ‘trompa’, ‘Wharton’, ‘nervo facial’, ‘quiasma’…"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      <div className="layout">
        {/* ---------- filtros ---------- */}
        <aside className="card filters">
          <div className="row">
            <b>Filtros</b>
            <span className="sp" />
            <button className="btn sm ghost" onClick={limpar}>
              Limpar
            </button>
          </div>

          <label className="f">Sistema anatômico</label>
          <div className="chips">
            {SISTEMAS_COM_QUESTOES.map((s) => (
              <Chip
                key={s}
                on={f.sys.includes(s)}
                onClick={() =>
                  mudarFiltros({ sys: alternar(f.sys, s), ass: "", sub: "" })
                }
              >
                {ICONES[s]} {nomeCurto(s)}
              </Chip>
            ))}
          </div>

          <label className="f">Região corporal (topografia)</label>
          <select value={f.reg} onChange={(e) => mudarFiltros({ reg: e.target.value })}>
            <option value="">Todas</option>
            {REGIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>

          <label className="f">Assunto</label>
          <select
            value={f.ass}
            onChange={(e) => mudarFiltros({ ass: e.target.value, sub: "" })}
          >
            <option value="">Todos</option>
            {assuntos.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>

          {f.ass && subassuntos.length > 0 && (
            <>
              <label className="f">Subassunto / estrutura</label>
              <select
                value={f.sub}
                onChange={(e) => mudarFiltros({ sub: e.target.value })}
              >
                <option value="">Todos</option>
                {subassuntos.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </>
          )}

          <label className="f">Dificuldade</label>
          <div className="chips">
            {[1, 2, 3, 4, 5].map((n) => (
              <Chip
                key={n}
                on={f.lv.includes(n)}
                title={NIVEIS[n]}
                onClick={() => mudarFiltros({ lv: alternar(f.lv, n) })}
              >
                {n} · {NIVEIS[n]}
              </Chip>
            ))}
          </div>

          <label className="f">Tipo de questão</label>
          <div className="chips">
            {TIPOS.map((t) => (
              <Chip
                key={t}
                on={f.types.includes(t)}
                onClick={() => mudarFiltros({ types: alternar(f.types, t) })}
              >
                {t}
              </Chip>
            ))}
          </div>

          <label className="f">Origem</label>
          <div className="chips">
            {Object.entries(ORIGENS).map(([id, nome]) => (
              <Chip
                key={id}
                on={(f.orig || []).includes(id)}
                onClick={() => mudarFiltros({ orig: alternar(f.orig || [], id) })}
              >
                {nome}
              </Chip>
            ))}
          </div>

          <label className="f">Situação</label>
          <select value={f.st} onChange={(e) => mudarFiltros({ st: e.target.value })}>
            {SITUACOES.map(([v, t]) => (
              <option key={v} value={v}>
                {t}
              </option>
            ))}
          </select>
        </aside>

        {/* ---------- lista ---------- */}
        <section>
          <div className="row" style={{ marginBottom: 10 }}>
            <b>
              {resultado.length} {resultado.length === 1 ? "questão" : "questões"}
            </b>
            <span className="sp" />
            <select
              style={{ width: "auto" }}
              value={f.sort}
              onChange={(e) => mudarFiltros({ sort: e.target.value })}
            >
              {ORDENS.map(([v, t]) => (
                <option key={v} value={v}>
                  {t}
                </option>
              ))}
            </select>
            <button className="btn" onClick={() => praticar(0)}>
              ▶ Praticar todas
            </button>
            <button className="btn pri" onClick={() => setMostrarSessao((v) => !v)}>
              ⚙ Sessão personalizada
            </button>
          </div>

          {mostrarSessao && resultado.length > 0 && (
            <div className="card" style={{ marginBottom: 12 }}>
              <b>Quantas questões?</b>
              <div style={{ marginTop: 8 }}>
                <SeletorQuantidade
                  valor={Math.min(qtd, resultado.length)}
                  maximo={resultado.length}
                  onChange={setQtd}
                />
              </div>
              <label className="row small" style={{ gap: 6, marginTop: 10 }}>
                <input
                  type="checkbox"
                  checked={aleatoria}
                  onChange={(e) => setAleatoria(e.target.checked)}
                />
                Sortear em ordem aleatória
              </label>
              <button
                className="btn pri"
                style={{ marginTop: 10 }}
                onClick={praticarSessao}
              >
                ▶ Começar ({Math.min(qtd, resultado.length)} questões)
              </button>
            </div>
          )}

          <div className="list">
            {!resultado.length && (
              <div className="empty">Nenhuma questão com esses filtros.</div>
            )}

            {resultado.slice(0, LIMITE_LISTA).map((q, i) => {
              const st = situacao(S, q.id);
              return (
                <div key={q.id} className="qrow" onClick={() => praticar(i)}>
                  <div className={"st " + st}>{ICONE_SITUACAO[st] || ""}</div>
                  <div className="tx">
                    <p>{previaQuestao(q)}</p>
                    <div className="meta">
                      <span className="tag t">{nomeCurto(q.s)}</span>
                      <span className="tag">{q.sub}</span>
                      <span className="tag hide-m">{q.a}</span>
                      <Level n={q.n} />
                    </div>
                  </div>
                  <FavButton id={q.id} />
                </div>
              );
            })}

            {resultado.length > LIMITE_LISTA && (
              <div className="empty">
                Mostrando {LIMITE_LISTA} de {resultado.length}. Refine os filtros.
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
