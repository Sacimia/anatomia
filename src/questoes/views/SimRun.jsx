// Simulado em andamento: cronômetro, navegação entre questões e finalização.

import { useEffect, useRef, useState } from "react";
import { useApp } from "../AppContext";
import { byId } from "../lib/constants";
import { formatarTempo } from "../lib/utils";
import { useContagem, Relogio } from "../../components/Personalizar";
import { corrigir, respondida, classeDaNota } from "../lib/grading";
import { registrarEm } from "../lib/progress";
import { finalizarSimuladoEm } from "../lib/simulado";
import QuestionCard from "../components/QuestionCard";

export default function SimRun() {
  const { S, update, go, toast } = useApp();
  const C = S.cur;

  const [agora, setAgora] = useState(Date.now());
  const inicioQuestao = useRef(Date.now()); // tempo gasto na questão atual
  const confirmacao = useRef(0); // momento do 1º toque em "Finalizar"
  const finalizado = useRef(false);

  // Sem simulado: volta para a tela de simulados
  useEffect(() => {
    if (!C || C.done) go("sims");
  }, [C, go]);

  // Relógio
  useEffect(() => {
    const t = setInterval(() => setAgora(Date.now()), 500);
    return () => clearInterval(t);
  }, []);

  const decorrido = C ? (agora - C.t0) / 1000 : 0;
  const restante = C?.lim ? C.lim - decorrido : null;

  // Tempo esgotado: finaliza automaticamente
  useEffect(() => {
    if (C && restante !== null && restante <= 0) finalizar(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restante]);

  // tempo por questão: ao acabar, vai para a próxima (ou encerra na última)
  const porQuestao = C?.cfg?.porQuestao || 0;
  const restanteQuestao = useContagem(C && !C.done ? porQuestao : 0, C ? C.i : -1, () => {
    if (!C || C.done) return;
    if (C.i < C.ids.length - 1) irPara(C.i + 1);
    else finalizar(true);
  });

  if (!C || C.done) return null;

  const q = byId[C.ids[C.i]];
  const qtdRespondidas = C.ids.filter((id) => respondida(byId[id], C.ans[id])).length;
  const modo = C.fb === "now" ? "practice" : "exam";

  /* ---------- tempo por questão ---------- */

  /** Milissegundos desde a última medição (e reinicia a contagem). */
  function medirTempo() {
    const ms = Date.now() - inicioQuestao.current;
    inicioQuestao.current = Date.now();
    return ms;
  }

  /** Soma o tempo gasto na questão atual em C.ms (use dentro de update). */
  function acumularTempo(d, ms) {
    const id = d.cur.ids[d.cur.i];
    d.cur.ms = d.cur.ms || {};
    d.cur.ms[id] = (d.cur.ms[id] || 0) + ms;
  }

  /* ---------- navegação ---------- */

  function irPara(i) {
    const ms = medirTempo();
    update((d) => {
      acumularTempo(d, ms);
      d.cur.i = i;
    });
    window.scrollTo(0, 0);
  }

  function proxima() {
    if (C.i < C.ids.length - 1) irPara(C.i + 1);
    else finalizar(false);
  }

  function alternarGrade() {
    update((d) => {
      d.cur.showGrid = !d.cur.showGrid;
    });
  }

  /* ---------- finalização ---------- */

  function finalizar(automatico) {
    if (finalizado.current) return;

    if (!automatico) {
      const emBranco = C.ids.length - qtdRespondidas;
      // pede um segundo toque se houver questões em branco
      if (emBranco && Date.now() - confirmacao.current > 4000) {
        confirmacao.current = Date.now();
        toast(
          `Ainda há ${emBranco} em branco. Toque em Finalizar de novo para encerrar.`,
        );
        return;
      }
    }

    finalizado.current = true;
    const id = C.id;
    const ms = medirTempo();
    update((d) => {
      if (!d.cur) return;
      acumularTempo(d, ms);
      finalizarSimuladoEm(d, automatico);
    });
    go("simres", { id });
  }

  /* ---------- respostas ---------- */

  function aoMudar(resposta) {
    update((d) => {
      d.cur.ans[q.id] = resposta;
    });
  }

  // só no modo estudo (correção imediata)
  function aoCorrigir(resposta, nota) {
    const ms = medirTempo();
    update((d) => {
      d.cur.ans[q.id] = resposta;
      d.cur.checked[q.id] = 1;
      acumularTempo(d, ms);
      registrarEm(d, q, nota, d.cur.ms[q.id], "simulado");
    });
  }

  function classeBotaoGrade(id) {
    const qq = byId[id];
    if (C.fb === "now" && C.checked[id]) return classeDaNota(corrigir(qq, C.ans[id]));
    return respondida(qq, C.ans[id]) ? "a" : "";
  }

  /* ---------- tela ---------- */

  return (
    <>
      <div className="simbar">
        <div className="row">
          <span className={"timer" + (restante !== null && restante <= 60 ? " low" : "")}>
            ⏱ {formatarTempo(restante !== null ? restante : decorrido)}
          </span>
          {porQuestao > 0 && (
            <span title="Tempo desta questão">
              <Relogio restante={restanteQuestao} total={porQuestao} />
            </span>
          )}
          <b className="hide-m">Simulado</b>
          <span className="small mut">
            {qtdRespondidas}/{C.ids.length} respondidas
          </span>
          <span className="sp" />
          <button className="btn sm" onClick={alternarGrade}>
            Questões
          </button>
          <button className="btn pri sm" onClick={() => finalizar(false)}>
            Finalizar
          </button>
        </div>

        <div className="prog">
          <i style={{ width: `${(qtdRespondidas / C.ids.length) * 100}%` }} />
        </div>

        {C.showGrid && (
          <div className="qgrid" style={{ marginTop: 10 }}>
            {C.ids.map((id, i) => (
              <button
                key={id}
                className={classeBotaoGrade(id) + (i === C.i ? " cur" : "")}
                onClick={() => irPara(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="small mut" style={{ marginBottom: 8 }}>
        Questão {C.i + 1} de {C.ids.length}
      </div>

      <QuestionCard
        key={`${C.i}-${q.id}`}
        q={q}
        mode={modo}
        ans={C.ans[q.id]}
        done={C.checked[q.id]}
        onChange={aoMudar}
        onDone={aoCorrigir}
      />

      <div className="pnav">
        <button className="btn" disabled={!C.i} onClick={() => irPara(C.i - 1)}>
          ← Anterior
        </button>
        <span className="sp" />
        <button className="btn pri" onClick={proxima}>
          {C.i < C.ids.length - 1 ? "Próxima →" : "Revisar e finalizar"}
        </button>
      </div>
    </>
  );
}
