// Sessão de prática: uma questão por vez, com correção imediata.

import { useEffect, useRef } from "react";
import { useApp } from "../AppContext";
import { byId } from "../lib/constants";
import { registrarEm } from "../lib/progress";
import QuestionCard from "../components/QuestionCard";

export default function Practice() {
  const { S, update, go, toast } = useApp();
  const P = S.practice;

  const cartaoRef = useRef(null);
  const inicio = useRef(Date.now()); // para medir o tempo de resposta

  // Sem sessão: volta ao banco
  useEffect(() => {
    if (!P || !P.ids.length) go("bank");
  }, [P, go]);

  // Nova questão: zera o cronômetro e sobe a página
  useEffect(() => {
    inicio.current = Date.now();
    window.scrollTo(0, 0);
  }, [P?.i]);

  /* ---------- navegação ---------- */

  function anterior() {
    if (!P.i) return;
    update((d) => {
      d.practice.i--;
    });
  }

  function proxima() {
    if (P.i < P.ids.length - 1) {
      update((d) => {
        d.practice.i++;
      });
    } else {
      toast(`Sessão concluída: ${Object.keys(P.done).length} respondidas.`);
      update((d) => {
        d.practice = null;
      });
      go("stats");
    }
  }

  // Atalhos: A–E responde, ← → navega
  const atalhos = useRef();
  atalhos.current = (e) => {
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.key === "ArrowRight") proxima();
    else if (e.key === "ArrowLeft") anterior();
    else {
      const k = "abcde".indexOf(e.key.toLowerCase());
      if (k >= 0) cartaoRef.current?.escolher(k);
    }
  };
  useEffect(() => {
    const ouvir = (e) => atalhos.current(e);
    document.addEventListener("keydown", ouvir);
    return () => document.removeEventListener("keydown", ouvir);
  }, []);

  if (!P || !P.ids.length) return null;

  const q = byId[P.ids[P.i]];
  const ultima = P.i === P.ids.length - 1;

  function aoCorrigir(resposta, nota) {
    const ms = Date.now() - inicio.current;
    update((d) => {
      d.practice.ans[q.id] = resposta;
      d.practice.done[q.id] = 1;
      registrarEm(d, q, nota, ms, "pratica");
    });
  }

  return (
    <>
      <div className="row" style={{ marginBottom: 12 }}>
        <button
          className="btn sm ghost"
          onClick={() => go(P.label === "Banco" ? "bank" : "home")}
        >
          ← Voltar
        </button>
        <b>{P.label}</b>
        <span className="mut small">
          questão {P.i + 1} de {P.ids.length}
        </span>
        <span className="sp" />
        <span className="small mut hide-m">Atalhos: A–E responde · ← → navega</span>
      </div>

      <div className="prog" style={{ margin: "0 0 14px" }}>
        <i style={{ width: `${((P.i + 1) / P.ids.length) * 100}%` }} />
      </div>

      <QuestionCard
        key={`${P.i}-${q.id}`}
        ref={cartaoRef}
        q={q}
        mode="practice"
        ans={P.ans[q.id]}
        done={P.done[q.id]}
        onDone={aoCorrigir}
      />

      <div className="pnav">
        <button className="btn" disabled={!P.i} onClick={anterior}>
          ← Anterior
        </button>
        <span className="sp" />
        <button className="btn pri" onClick={proxima}>
          {ultima ? "Concluir" : "Próxima →"}
        </button>
      </div>
    </>
  );
}
