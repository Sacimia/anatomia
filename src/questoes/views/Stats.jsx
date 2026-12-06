// Desempenho: indicadores, gráficos, revisão espaçada, assuntos e exportação.

import { useState } from "react";
import { useApp } from "../AppContext";
import { Q, SYSTEMS, NIVEIS, ICONES } from "../lib/constants";
import { embaralhar, formatarTempo, nomeCurto, pct } from "../lib/utils";
import { estatisticas, idsParaRevisar, ultima } from "../lib/progress";
import { BarChart, LineChart } from "../components/Charts";
import Kpi from "../components/Kpi";
import Segmented from "../components/Segmented";

/* ---------- preparação dos dados ---------- */

function acertoPorSistema(S) {
  return SYSTEMS.map((s) => {
    const x = estatisticas(
      S,
      Q.filter((q) => q.s === s).map((q) => q.id),
    );
    return { l: nomeCurto(s), v: x.acc, n: x.n };
  }).filter((d) => d.n);
}

function acertoPorNivel(S) {
  return [1, 2, 3, 4, 5]
    .map((n) => {
      const x = estatisticas(
        S,
        Q.filter((q) => q.n === n).map((q) => q.id),
      );
      return { l: `${n} · ${NIVEIS[n]}`, v: x.acc, n: x.n };
    })
    .filter((d) => d.n);
}

/** Chave do período: "2026-11" (mês) ou "2026-11-23" (segunda-feira da semana). */
function chavePeriodo(t, periodo) {
  const d = new Date(t);
  if (periodo === "mes") {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  }
  const segunda = new Date(d);
  segunda.setHours(0, 0, 0, 0);
  segunda.setDate(segunda.getDate() - ((segunda.getDay() + 6) % 7));
  return segunda.toISOString().slice(0, 10);
}

/** Taxa de acerto de todas as tentativas, agrupada por período (últimos 12). */
function evolucao(S, periodo) {
  const grupos = {};
  Object.values(S.hist).forEach((tentativas) =>
    tentativas.forEach((h) => {
      const k = chavePeriodo(h.t, periodo);
      grupos[k] = grupos[k] || [0, 0];
      grupos[k][0] += h.sc;
      grupos[k][1]++;
    }),
  );

  return Object.keys(grupos)
    .sort()
    .slice(-12)
    .map((k) => ({
      // mês: "11/26" · semana: "23/11"
      l:
        periodo === "mes"
          ? k.slice(5) + "/" + k.slice(2, 4)
          : k.slice(8) + "/" + k.slice(5, 7),
      v: grupos[k][0] / grupos[k][1],
      n: grupos[k][1],
    }));
}

function notasDosSimulados(S) {
  return S.sims.slice(-15).map((s) => ({
    l: new Date(s.id).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }),
    v: s.nota / 10,
    n: s.ids.length,
    raw: s.nota.toFixed(1),
  }));
}

/** Por assunto: [soma das últimas notas, quantidade, sistema]. */
function desempenhoPorAssunto(S) {
  const porAssunto = {};
  Q.forEach((q) => {
    const l = ultima(S, q.id);
    if (!l) return;
    porAssunto[q.a] = porAssunto[q.a] || [0, 0, q.s];
    porAssunto[q.a][0] += l.sc;
    porAssunto[q.a][1]++;
  });
  return Object.entries(porAssunto);
}

/* ---------- tela ---------- */

export default function Stats() {
  const { S, update, go, toast } = useApp();
  const periodo = S.statsP || "sem";

  // quais gráficos estão no modo "tabela"
  const [tabelas, setTabelas] = useState({});
  const alternarTabela = (id) => setTabelas((t) => ({ ...t, [id]: !t[id] }));

  const est = estatisticas(
    S,
    Q.map((q) => q.id),
  );
  const paraRevisar = idsParaRevisar(S);
  const noCiclo = Object.keys(S.srs).length;

  const assuntos = desempenhoPorAssunto(S);
  const taxa = (v) => v[0] / v[1];
  const dominados = assuntos
    .filter(([, v]) => v[1] >= 2 && taxa(v) >= 0.8)
    .sort((a, b) => taxa(b[1]) - taxa(a[1]));
  const paraRevisarAssuntos = assuntos
    .filter(([, v]) => taxa(v) < 0.6)
    .sort((a, b) => taxa(a[1]) - taxa(b[1]));

  /* ---------- ações ---------- */

  function praticar(ids, rotulo) {
    update((d) => {
      d.practice = { ids, i: 0, ans: {}, done: {}, label: rotulo };
    });
    go("practice");
  }

  function exportar() {
    const dados = {
      v: 1,
      date: new Date().toISOString(),
      hist: S.hist,
      fav: S.fav,
      srs: S.srs,
      sims: S.sims,
    };
    const blob = new Blob([JSON.stringify(dados)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "progresso-anatomia.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importar(e) {
    const arquivo = e.target.files[0];
    if (!arquivo) return;
    const leitor = new FileReader();
    leitor.onload = () => {
      try {
        const d = JSON.parse(leitor.result);
        update((s) => {
          ["hist", "fav", "srs", "sims"].forEach((k) => {
            if (d[k]) s[k] = d[k];
          });
        });
        toast("Progresso importado.");
      } catch {
        toast("Arquivo inválido.");
      }
    };
    leitor.readAsText(arquivo);
  }

  /* ---------- pedaços da tela ---------- */

  const botaoTabela = (id) => (
    <button className="btn sm ghost" onClick={() => alternarTabela(id)}>
      Tabela
    </button>
  );

  const listaAssuntos = (itens, comBotao = false) =>
    itens.length ? (
      itens.slice(0, 10).map(([assunto, v]) => (
        <div
          key={assunto}
          className="mini"
          onClick={
            comBotao
              ? () =>
                  praticar(
                    embaralhar(Q.filter((q) => q.a === assunto).map((q) => q.id)),
                    "Revisão: " + assunto,
                  )
              : undefined
          }
        >
          <span>{ICONES[v[2]]}</span>
          <p>{assunto}</p>
          <span className="small mut">
            {pct(taxa(v))} · {v[1]}
          </span>
          {comBotao && <button className="btn sm">Praticar</button>}
        </div>
      ))
    ) : (
      <div className="small mut">Ainda não há dados suficientes.</div>
    );

  return (
    <>
      <div className="row">
        <h1 className="sp">Desempenho</h1>
        <button className="btn sm" onClick={exportar}>
          ⬇ Exportar progresso
        </button>
        <label className="btn sm" style={{ cursor: "pointer" }}>
          ⬆ Importar
          <input type="file" accept=".json" hidden onChange={importar} />
        </label>
      </div>

      <div className="grid g4 sec" style={{ marginTop: 12 }}>
        <Kpi
          valor={
            <>
              {est.n} <span className="small mut">/ {Q.length}</span>
            </>
          }
          legenda="questões respondidas"
        />
        <Kpi valor={est.n ? pct(est.acc) : "—"} legenda="taxa de acertos" />
        <Kpi valor={est.n ? pct(1 - est.acc) : "—"} legenda="taxa de erros" />
        <Kpi
          valor={est.att ? formatarTempo(est.avg / 1000) : "—"}
          legenda="tempo médio por resposta"
        />
      </div>

      {!est.n && (
        <div className="card sec empty">
          Responda algumas questões no banco ou num simulado para ver seus gráficos aqui.
        </div>
      )}

      <div className="grid g2 sec">
        <div className="card">
          <div className="row">
            <h2 className="sp">Acerto por sistema</h2>
            {botaoTabela("c1")}
          </div>
          <BarChart dados={acertoPorSistema(S)} oQue="acerto" comoTabela={tabelas.c1} />
        </div>

        <div className="card">
          <div className="row">
            <h2 className="sp">Acerto por dificuldade</h2>
            {botaoTabela("c2")}
          </div>
          <BarChart dados={acertoPorNivel(S)} oQue="acerto" comoTabela={tabelas.c2} />
        </div>
      </div>

      <div className="card sec">
        <div className="row">
          <h2 className="sp">Evolução da taxa de acertos</h2>
          <Segmented
            opcoes={[
              ["sem", "Semanal"],
              ["mes", "Mensal"],
            ]}
            valor={periodo}
            onChange={(p) =>
              update((d) => {
                d.statsP = p;
              })
            }
          />
          {botaoTabela("c3")}
        </div>
        <LineChart
          dados={evolucao(S, periodo)}
          rotulo={periodo === "mes" ? "mês" : "semana de"}
          comoTabela={tabelas.c3}
        />
      </div>

      <div className="grid g2 sec">
        <div className="card">
          <div className="row">
            <h2 className="sp">Notas dos simulados</h2>
            {botaoTabela("c4")}
          </div>
          <LineChart
            dados={notasDosSimulados(S)}
            rotulo="simulado de"
            ehNota
            comoTabela={tabelas.c4}
          />
        </div>

        <div className="card">
          <h2>Revisão espaçada</h2>
          <p className="small mut" style={{ marginTop: -6 }}>
            Cada questão volta para revisão num intervalo que cresce quando você acerta (1
            → 3 → 8 dias…) e encurta quando erra.
          </p>
          <div className="grid g2">
            <Kpi valor={paraRevisar.length} legenda="para revisar agora" />
            <Kpi valor={noCiclo} legenda="questões no ciclo" />
          </div>
          <button
            className="btn pri wide"
            style={{ marginTop: 12 }}
            disabled={!paraRevisar.length}
            onClick={() => praticar(paraRevisar, "Revisão espaçada")}
          >
            🔁 Começar revisão ({paraRevisar.length})
          </button>
        </div>
      </div>

      <div className="grid g2 sec">
        <div className="card">
          <h2>Assuntos dominados</h2>
          {listaAssuntos(dominados)}
        </div>
        <div className="card">
          <h2>Assuntos para revisar</h2>
          {listaAssuntos(paraRevisarAssuntos, true)}
        </div>
      </div>
    </>
  );
}
