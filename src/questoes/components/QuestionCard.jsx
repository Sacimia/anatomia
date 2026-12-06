// Cartão de questão: enunciado, área de resposta e correção comentada.
//
// Modos:
//   "practice" — corrige na hora (prática e simulado em modo estudo)
//   "exam"     — só guarda a resposta (simulado em modo prova)
//   "review"   — somente leitura, já corrigida (revisão do simulado)
//
// Props:
//   q         questão
//   mode      modo (acima)
//   ans       resposta já dada antes (ou null)
//   done      a questão já foi corrigida (modo practice)
//   onChange  (resposta) => void — a cada alteração
//   onDone    (resposta, nota) => void — ao corrigir

import { forwardRef, useImperativeHandle, useState } from "react";
import { useApp } from "../AppContext";
import { ICONES, LETRAS, ROMANOS } from "../lib/constants";
import { clonar, nomeCurto, pct } from "../lib/utils";
import { corrigir, respondida, classeDaNota } from "../lib/grading";
import Level from "./Level";
import FavButton from "./FavButton";
import References from "./References";
import RichText from "./RichText";
import QuestionImage from "./QuestionImage";

/** Resposta inicial: a já dada, ou uma vazia no formato do tipo. */
function respostaInicial(q, ans) {
  if (ans != null) return clonar(ans);
  switch (q.k) {
    case "assoc":
      return q.left.map(() => -1);
    case "gap":
      return q.blanks.map(() => -1);
    case "seq":
      return q.start.slice();
    case "disc":
      return { txt: "", self: null };
    default:
      return null;
  }
}

const QuestionCard = forwardRef(function QuestionCard(
  { q, mode, ans, done, onChange, onDone },
  ref,
) {
  const { toast } = useApp();

  const [a, setA] = useState(() => respostaInicial(q, ans));
  const [locked, setLocked] = useState(
    mode === "review" || (mode === "practice" && !!done),
  );

  const emBranco = ans == null && mode === "review";
  const ehObjetiva = q.k === "mc" || q.k === "vf";

  /* ---------- ações ---------- */

  function mudar(nova) {
    setA(nova);
    onChange?.(nova);
  }

  function finalizar(resposta) {
    setLocked(true);
    onDone?.(resposta, corrigir(q, resposta));
  }

  function escolherAlternativa(i) {
    if (locked) return;
    if (mode === "practice") {
      setA(i);
      finalizar(i);
    } else {
      mudar(i);
    }
  }

  function verificar() {
    if (!respondida(q, a)) {
      toast("Responda todos os itens antes de verificar.");
      return;
    }
    finalizar(a);
  }

  function alterarItem(i, valor) {
    const nova = a.slice();
    nova[i] = valor;
    mudar(nova);
  }

  function moverItem(i, direcao) {
    const j = i + direcao;
    if (j < 0 || j >= a.length) return;
    const nova = a.slice();
    [nova[i], nova[j]] = [nova[j], nova[i]];
    mudar(nova);
  }

  function autoavaliar(valor) {
    const nova = { ...a, self: valor };
    mudar(nova);
    if (mode === "practice") finalizar(nova);
  }

  // Permite à tela de prática responder pelo teclado (A–E)
  useImperativeHandle(ref, () => ({
    escolher(i) {
      if (ehObjetiva && i < q.o.length) escolherAlternativa(i);
    },
  }));

  /* ---------- área de resposta ---------- */

  function classeAlternativa(i) {
    if (locked) {
      if (i === q.c) return "opt right";
      if (i === a) return "opt wrong";
      return "opt";
    }
    if (mode === "exam" && i === a) return "opt sel";
    return "opt";
  }

  /** Classe de acerto de um item (assoc/gap/seq) depois de corrigida. */
  function classeItem(certo) {
    if (!locked) return "";
    return certo ? "right" : "wrong";
  }

  function renderResposta() {
    switch (q.k) {
      case "mc":
      case "vf":
        return (
          <>
            {q.k === "vf" && (
              <ul className="items">
                {q.it.map((item, i) => (
                  <li key={i}>
                    <b>{ROMANOS[i]}.</b>
                    {item}
                  </li>
                ))}
              </ul>
            )}
            <div className="opts">
              {q.o.map((texto, i) => (
                <button
                  key={i}
                  className={classeAlternativa(i)}
                  disabled={locked}
                  onClick={() => escolherAlternativa(i)}
                >
                  <span className="k">{LETRAS[i]})</span>
                  <span>{texto}</span>
                </button>
              ))}
            </div>
          </>
        );

      case "assoc":
        return (
          <>
            <div className="small mut" style={{ marginBottom: 8 }}>
              Escolha, para cada item da coluna A, o correspondente da coluna B.
            </div>
            <div className="assoc">
              {q.left.map((esquerda, i) => (
                <div key={i} className={"ar " + classeItem(a[i] === q.ans[i])}>
                  <span>{esquerda}</span>
                  <select
                    value={a[i]}
                    disabled={locked}
                    onChange={(e) => alterarItem(i, Number(e.target.value))}
                  >
                    <option value={-1}>— selecione —</option>
                    {q.right.map((direita, j) => (
                      <option key={j} value={j}>
                        {direita}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </>
        );

      case "gap": {
        // "texto {0} texto {1}" -> ["texto ", "0", " texto ", "1", ""]
        const partes = q.texto.split(/\{(\d)\}/);
        return (
          <div className="gaptext">
            {partes.map((parte, k) => {
              if (k % 2 === 0) return parte;
              const i = Number(parte);
              const lacuna = q.blanks[i];
              return (
                <select
                  key={k}
                  className={classeItem(a[i] === lacuna.c)}
                  value={a[i]}
                  disabled={locked}
                  onChange={(e) => alterarItem(i, Number(e.target.value))}
                >
                  <option value={-1}>…</option>
                  {lacuna.o.map((op, j) => (
                    <option key={j} value={j}>
                      {op}
                    </option>
                  ))}
                </select>
              );
            })}
          </div>
        );
      }

      case "seq":
        return (
          <>
            <div className="small mut" style={{ marginBottom: 8 }}>
              Use as setas para colocar os itens na ordem correta.
            </div>
            <ol className="seq">
              {a.map((item, i) => (
                <li key={item} className={classeItem(item === q.correct[i])}>
                  <span className="n">{i + 1}</span>
                  <span className="tx">{item}</span>
                  <button
                    aria-label="Subir"
                    disabled={locked}
                    onClick={() => moverItem(i, -1)}
                  >
                    ↑
                  </button>
                  <button
                    aria-label="Descer"
                    disabled={locked}
                    onClick={() => moverItem(i, +1)}
                  >
                    ↓
                  </button>
                </li>
              ))}
            </ol>
          </>
        );

      case "disc":
        return (
          <textarea
            placeholder="Escreva sua resposta…"
            value={a.txt || ""}
            readOnly={locked}
            onChange={(e) => mudar({ ...a, txt: e.target.value })}
          />
        );

      default:
        return null;
    }
  }

  /* ---------- correção ---------- */

  /** Faixa com o resultado da discursiva (mostrada acima da resposta-modelo). */
  function renderResultadoDiscursiva() {
    let titulo;
    let classe = "";
    if (emBranco) titulo = "Em branco";
    else if (a.self == null) titulo = "Sem autoavaliação";
    else {
      const nome = a.self >= 1 ? "completa" : a.self > 0 ? "parcial" : "insuficiente";
      titulo = `Autoavaliação: ${nome}`;
      classe = classeDaNota(a.self);
    }
    return (
      <div className={"fb " + classe} style={{ marginBottom: -6 }}>
        <span className="h">{titulo}</span>
      </div>
    );
  }

  /** Correção das questões não discursivas. */
  function renderCorrecao() {
    const sc = emBranco ? 0 : corrigir(q, a);
    const classe = emBranco ? "" : classeDaNota(sc);

    let titulo;
    if (emBranco) titulo = "Em branco";
    else if (sc >= 1) titulo = "✓ Correto";
    else if (sc > 0) titulo = `Parcialmente correto (${pct(sc)})`;
    else titulo = "✕ Incorreto";

    return (
      <div className={"fb " + classe}>
        <span className="h">{titulo}</span>
        {renderComentario()}
        <References q={q} />
      </div>
    );
  }

  function renderComentario() {
    switch (q.k) {
      case "mc":
      case "vf":
        return (
          <>
            <b>
              Resposta: {LETRAS[q.c]}) {q.o[q.c]}
            </b>

            {q.k === "vf" ? (
              <div style={{ marginTop: 8 }}>
                {q.e.map(([vf, comentario], i) => (
                  <div key={i} style={{ marginTop: 4 }}>
                    <b>
                      {ROMANOS[i]} – {vf}:
                    </b>{" "}
                    <RichText texto={comentario} />
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ marginTop: 6 }}>{q.j}</div>
            )}

            <ul className="exl">
              {q.o.map((op, i) => (
                <li key={i} className={i === q.c ? "c" : "w"}>
                  <span className="k">{LETRAS[i]})</span>
                  {i === q.c && <b>Correta. </b>}
                  {q.ex[i]}
                </li>
              ))}
            </ul>
          </>
        );

      case "assoc":
        return (
          <>
            <b>Gabarito:</b>
            <ul className="exl">
              {q.left.map((esquerda, i) => {
                const certo = a[i] === q.ans[i];
                return (
                  <li key={i} className={certo ? "c" : "w"}>
                    <span className="k">{certo ? "✓" : "✕"}</span>
                    {esquerda} → <b>{q.right[q.ans[i]]}</b>
                  </li>
                );
              })}
            </ul>
            <div style={{ marginTop: 8 }}>{q.j}</div>
          </>
        );

      case "gap":
        return (
          <>
            <b>Lacunas corretas:</b>{" "}
            {q.blanks.map((b, i) => `(${i + 1}) ${b.o[b.c]}`).join(" · ")}
            <div style={{ marginTop: 8 }}>{q.j}</div>
          </>
        );

      case "seq":
        return (
          <>
            <b>Ordem correta:</b>
            <ol style={{ margin: "6px 0 0", paddingLeft: 20 }}>
              {q.correct.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
            <div style={{ marginTop: 8 }}>{q.j}</div>
          </>
        );

      default:
        return null;
    }
  }

  /** Discursiva: resposta-modelo, pontos esperados e autoavaliação. */
  function renderModelo() {
    const podeAvaliar = mode !== "review" && !locked;
    return (
      <div className="fb">
        <span className="h">Resposta-modelo</span>
        {q.modelo}

        <div style={{ marginTop: 10 }}>
          <b>Pontos que a resposta deve conter:</b>
          <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
            {q.pontos.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>

        {podeAvaliar && (
          <div style={{ marginTop: 12 }}>
            <b>Como foi sua resposta?</b>
            <div className="row" style={{ marginTop: 6 }}>
              {[
                [1, "✓ Completa"],
                [0.5, "½ Parcial"],
                [0, "✕ Insuficiente"],
              ].map(([v, rotulo]) => (
                <button
                  key={v}
                  className={"btn sm" + (a.self === v ? " pri" : "")}
                  onClick={() => autoavaliar(v)}
                >
                  {rotulo}
                </button>
              ))}
            </div>
          </div>
        )}

        <References q={q} />
      </div>
    );
  }

  /* ---------- montagem ---------- */

  const mostrarVerificar =
    mode === "practice" && !locked && ["assoc", "gap", "seq"].includes(q.k);

  const mostrarBotaoModelo = q.k === "disc" && mode !== "review" && !locked && !a.shown;

  return (
    <div className="q">
      <div className="qhead">
        <span className="tag t">
          {ICONES[q.s]} {nomeCurto(q.s)}
        </span>
        <span className="tag">{q.sub}</span>
        <span className="tag hide-m">{q.a}</span>
        <span className="tag hide-m">{q.r}</span>
        <Level n={q.n} />
        <span className="sp" />
        <FavButton id={q.id} />
      </div>

      <div className="qt">{q.t}</div>

      {q.img && <QuestionImage img={q.img} titulo={q.a} />}

      {renderResposta()}

      {mostrarVerificar && (
        <div className="row" style={{ marginTop: 12 }}>
          <button className="btn pri" onClick={verificar}>
            Verificar resposta
          </button>
        </div>
      )}

      {mostrarBotaoModelo && (
        <div className="row" style={{ marginTop: 12 }}>
          <button className="btn pri" onClick={() => mudar({ ...a, shown: true })}>
            Ver resposta-modelo e corrigir
          </button>
        </div>
      )}

      {/* correção */}
      {q.k === "disc"
        ? (locked || a.shown) && (
            <>
              {locked && renderResultadoDiscursiva()}
              {renderModelo()}
            </>
          )
        : locked && renderCorrecao()}
    </div>
  );
});

export default QuestionCard;
