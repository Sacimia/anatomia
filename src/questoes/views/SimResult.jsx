// Resultado de um simulado: nota, desempenho por sistema e revisão de cada questão.

import { useEffect } from "react";
import { useApp } from "../AppContext";
import { byId, ICONES } from "../lib/constants";
import { embaralhar, formatarTempo, nomeCurto, pct } from "../lib/utils";
import { respondida, classeDaNota } from "../lib/grading";
import { criarSimulado } from "../lib/simulado";
import QuestionCard from "../components/QuestionCard";

/** Soma notas e contagens agrupando por uma chave da questão. */
function agrupar(R, chave) {
  const grupos = {};
  R.ids.forEach((id) => {
    const k = byId[id][chave];
    grupos[k] = grupos[k] || [0, 0]; // [soma das notas, quantidade]
    grupos[k][0] += R.scores[id];
    grupos[k][1]++;
  });
  return grupos;
}

export default function SimResult({ params }) {
  const { S, update, go, toast } = useApp();
  const R = S.sims.find((s) => s.id === params.id);

  useEffect(() => {
    if (!R) go("sims");
  }, [R, go]);

  if (!R) return null;

  const total = R.ids.length;
  const corretas = R.ids.filter((id) => R.scores[id] >= 1).length;
  const emBranco = R.ids.filter((id) => !respondida(byId[id], R.ans[id])).length;

  const porSistema = agrupar(R, "s");
  const porAssunto = agrupar(R, "a");
  const assuntosFracos = Object.entries(porAssunto)
    .filter(([, v]) => v[0] / v[1] < 0.6)
    .sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])
    .slice(0, 8);

  function refazerErradas() {
    const erradas = R.ids.filter((id) => R.scores[id] < 1);
    if (!erradas.length) {
      toast("Você acertou tudo!");
      return;
    }
    const limite = R.lim ? Math.max(60, Math.round((R.lim * erradas.length) / total)) : 0;
    const sim = criarSimulado(
      { ...R.cfg, n: erradas.length, lim: limite },
      embaralhar(erradas.slice()),
    );
    update((d) => {
      d.cur = sim;
    });
    go("simrun");
  }

  const rolarAte = (i) => {
    document.getElementById("rq" + i)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        <button className="btn sm ghost" onClick={() => go("sims")}>
          ← Simulados
        </button>
      </div>

      <div className="grid g2">
        {/* nota */}
        <div className="card">
          <div className="small mut">
            Resultado · {new Date(R.id).toLocaleString("pt-BR")}
          </div>

          {R.auto && (
            <div className="note" style={{ margin: "8px 0" }}>
              ⏱ O tempo acabou e o simulado foi finalizado automaticamente.
            </div>
          )}

          <div className="nota" style={{ margin: "10px 0" }}>
            {R.nota.toFixed(2).replace(".", ",")} <small>/ 10</small>
          </div>

          <div>
            {corretas} corretas · {total - corretas - emBranco} erradas ou parciais ·{" "}
            {emBranco} em branco
          </div>
          <div className="small mut">
            Tempo: {formatarTempo(R.used)}
            {R.lim ? ` de ${formatarTempo(R.lim)}` : ""} · média{" "}
            {formatarTempo(R.used / total)} por questão
          </div>

          <div className="row" style={{ marginTop: 14 }}>
            <button className="btn pri" onClick={refazerErradas}>
              Refazer só as erradas
            </button>
            <button className="btn" onClick={() => go("sims")}>
              Novo simulado
            </button>
          </div>
        </div>

        {/* desempenho */}
        <div className="card">
          <h2>Desempenho por sistema</h2>
          <table className="t">
            <tbody>
              {Object.entries(porSistema).map(([sistema, [soma, qtd]]) => (
                <tr key={sistema}>
                  <td>
                    {ICONES[sistema]} {nomeCurto(sistema)}
                  </td>
                  <td style={{ width: "40%" }}>
                    <div className="bar">
                      <i style={{ width: `${(soma / qtd) * 100}%` }} />
                    </div>
                  </td>
                  <td className="n">
                    {Math.round(soma * 10) / 10}/{qtd}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 style={{ marginTop: 16 }}>Assuntos com mais dificuldade</h3>
          {assuntosFracos.length ? (
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {assuntosFracos.map(([assunto, [soma, qtd]]) => (
                <li key={assunto}>
                  {assunto} <span className="mut small">({pct(soma / qtd)})</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="small mut">
              Nenhum assunto abaixo de 60% neste simulado. 🎉
            </div>
          )}
        </div>
      </div>

      {/* revisão */}
      <h2 className="sec">Revisão das respostas</h2>
      <div className="qgrid" style={{ marginBottom: 12 }}>
        {R.ids.map((id, i) => (
          <button
            key={id}
            className={classeDaNota(R.scores[id])}
            onClick={() => rolarAte(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <div className="grid">
        {R.ids.map((id, i) => (
          <div key={id} id={"rq" + i}>
            <div className="small mut" style={{ margin: "4px 0" }}>
              Questão {i + 1}
            </div>
            <QuestionCard q={byId[id]} mode="review" ans={R.ans[id]} />
          </div>
        ))}
      </div>
    </>
  );
}
