// Tela inicial: destaque, desempenho, simulados rápidos, sistemas e listas.

import { useApp } from "../AppContext";
import { Q, SYSTEMS, ATLAS, TIPOS, ICONES } from "../lib/constants";
import { nomeCurto, pct } from "../lib/utils";
import {
  estatisticas,
  idsParaRevisar,
  maisDificeis,
  maisDificeisParaVoce,
} from "../lib/progress";
import { filtrosPadrao } from "../lib/search";
import { criarSimulado } from "../lib/simulado";
import BodyIcon from "../components/BodyIcon";
import Kpi from "../components/Kpi";
import MiniQuestion from "../components/MiniQuestion";

const SIMULADOS_RAPIDOS = [
  { n: 10, min: 15, titulo: "Aquecimento", desc: "10 questões · 15 min" },
  { n: 20, min: 30, titulo: "Formato prova", desc: "20 questões · 30 min" },
  { n: 40, min: 60, titulo: "Prova completa", desc: "40 questões · 1 hora" },
];

export default function Home() {
  const { S, update, go, toast } = useApp();

  const est = estatisticas(
    S,
    Q.map((q) => q.id),
  );
  const paraRevisar = idsParaRevisar(S);
  const recentes = [...Q]
    .sort((a, b) => b.added.localeCompare(a.added) || b.id - a.id)
    .slice(0, 5);
  const dificeis = maisDificeis(S).slice(0, 5);
  const temDificeisDoUsuario = maisDificeisParaVoce(S).length > 0;

  /* ---------- ações ---------- */

  function iniciarSimulado(n, minutos) {
    const sim = criarSimulado({
      n,
      lim: minutos * 60,
      feedback: "end",
      sys: SYSTEMS,
      types: null,
      levels: null,
      mode: "geral",
    });
    if (!sim) return toast("Nenhuma questão com essa configuração.");
    update((d) => {
      d.cur = sim;
    });
    go("simrun");
  }

  function iniciarPratica(ids, rotulo = "Prática") {
    update((d) => {
      d.practice = { ids, i: 0, ans: {}, done: {}, label: rotulo };
    });
    go("practice");
  }

  function abrirBanco(filtrosExtras) {
    update((d) => {
      d.bankF = { ...filtrosPadrao(), ...filtrosExtras };
    });
    go("bank");
  }

  /* ---------- tela ---------- */

  return (
    <>
      <section className="hero">
        <BodyIcon className="deco" />
        <div
          className="small"
          style={{ opacity: 0.75, fontWeight: 700, letterSpacing: 1 }}
        >
          PLATAFORMA DE QUESTÕES · ANATOMIA HUMANA
        </div>
        <h1>Estude anatomia por questões, simulados e revisão inteligente</h1>
        <p>
          Banco organizado por sistema, região e nível, com justificativa de cada
          alternativa, referências (Tortora, Netter, Moore, Machado), atlas de peças reais
          e acompanhamento do seu desempenho.
        </p>

        <div className="row">
          <button className="btn red lg" onClick={() => iniciarSimulado(20, 30)}>
            ⚡ Simulado rápido
          </button>
          <button className="btn lg" onClick={() => go("bank")}>
            📚 Banco de questões
          </button>
          {paraRevisar.length > 0 && (
            <button
              className="btn lg"
              onClick={() => iniciarPratica(paraRevisar, "Revisão espaçada")}
            >
              🔁 Revisar hoje ({paraRevisar.length})
            </button>
          )}
        </div>

        <div className="hstats">
          <div>
            <b>{Q.length}</b>
            <span>questões</span>
          </div>
          <div>
            <b>{new Set(Q.map((q) => q.s)).size}</b>
            <span>sistemas com questões</span>
          </div>
          <div>
            <b>{TIPOS.length}</b>
            <span>tipos de questão</span>
          </div>
          <div>
            <b>{ATLAS.length}</b>
            <span>peças no atlas</span>
          </div>
        </div>
      </section>

      {/* sessões em andamento */}
      {S.cur && !S.cur.done && (
        <div className="card sec row" style={{ borderColor: "var(--acc)" }}>
          <div className="sp">
            <b>Simulado em andamento</b>
            <div className="small mut">
              {Object.keys(S.cur.ans).length}/{S.cur.ids.length} respondidas
              {S.cur.lim ? " · tempo correndo" : ""}
            </div>
          </div>
          <button className="btn pri" onClick={() => go("simrun")}>
            Continuar simulado
          </button>
        </div>
      )}

      {S.practice && S.practice.ids.length > 0 && (
        <div className="card sec row">
          <div className="sp">
            <b>Continuar estudando</b>
            <div className="small mut">
              Sessão de prática: questão {S.practice.i + 1} de {S.practice.ids.length}
            </div>
          </div>
          <button className="btn" onClick={() => go("practice")}>
            Retomar
          </button>
        </div>
      )}

      {/* desempenho */}
      <div className="sec">
        <h2>Seu desempenho</h2>
        <div className="grid g4">
          <Kpi valor={est.n} legenda="questões respondidas" />
          <Kpi valor={est.n ? pct(est.acc) : "—"} legenda="taxa de acertos" />
          <Kpi valor={paraRevisar.length} legenda="para revisar hoje" />
          <Kpi valor={S.sims.length} legenda="simulados feitos" />
        </div>
      </div>

      {/* simulados rápidos */}
      <div className="sec">
        <h2>Simulados rápidos</h2>
        <div className="grid g3">
          {SIMULADOS_RAPIDOS.map((s) => (
            <button key={s.n} className="sys" onClick={() => iniciarSimulado(s.n, s.min)}>
              <div className="ic">⏱️</div>
              <div>
                <b>{s.titulo}</b>
                <small>{s.desc} · todos os sistemas</small>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* sistemas */}
      <div className="sec">
        <h2>Sistemas anatômicos</h2>
        <div className="grid g3">
          {SYSTEMS.map((s) => {
            const idsDoSistema = Q.filter((q) => q.s === s).map((q) => q.id);
            const qtd = idsDoSistema.length;
            const es = estatisticas(S, idsDoSistema);
            return (
              <button
                key={s}
                className={"sys" + (qtd ? "" : " empty")}
                onClick={() => abrirBanco({ sys: [s] })}
              >
                <div className="ic">{ICONES[s] || "🔬"}</div>
                <div className="sp">
                  <b>{nomeCurto(s)}</b>
                  <small>
                    {qtd
                      ? `${qtd} questões${es.n ? ` · ${pct(es.acc)} de acerto` : ""}`
                      : "em construção"}
                  </small>
                </div>
              </button>
            );
          })}

          <button className="sys" onClick={() => abrirBanco({ showReg: true })}>
            <div className="ic">🗺️</div>
            <div>
              <b>Anatomia regional e topográfica</b>
              <small>filtrar por região do corpo</small>
            </div>
          </button>
        </div>
        <p className="small mut" style={{ marginTop: 8 }}>
          Os temas de anatomia geral (terminologia, posição, planos e eixos, variações,
          organização do corpo) aparecem misturados dentro dos sistemas.
        </p>
      </div>

      {/* listas */}
      <div className="sec grid g2">
        <div className="card">
          <h2>Adicionadas recentemente</h2>
          {recentes.map((q) => (
            <MiniQuestion key={q.id} q={q} onClick={() => iniciarPratica([q.id])} />
          ))}
        </div>
        <div className="card">
          <h2>
            {temDificeisDoUsuario ? "Mais difíceis para você" : "Mais difíceis (nível)"}
          </h2>
          {dificeis.map((q) => (
            <MiniQuestion key={q.id} q={q} onClick={() => iniciarPratica([q.id])} />
          ))}
        </div>
      </div>

      <div className="sec card row">
        <div className="sp">
          <b>Ranking</b>
          <div className="small mut">
            Esta versão funciona offline e guarda tudo só neste navegador, por isso o
            ranking entre estudantes fica desabilitado. Use “Exportar progresso” em
            Desempenho para levar seus dados a outro aparelho.
          </div>
        </div>
      </div>
    </>
  );
}
