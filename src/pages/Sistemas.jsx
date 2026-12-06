// Visão geral dos sistemas, com a lista de estruturas de cada um.

import { Link } from "react-router-dom";
import { SISTEMAS } from "../data/sistemas";
import { ESTRUTURAS } from "../data/estruturas";
import { REGIOES_ESTUDO, estruturasDaRegiao } from "../data/regioes";
import { useAtlas } from "../store/useAtlas";

export default function Sistemas() {
  const quiz = useAtlas((s) => s.quiz);

  return (
    <main className="pagina">
      <div className="prancha-topo">
        <div className="prancha-num">Prancha II · Sistemas</div>
        <h1>Sistemas e regiões</h1>
        <p className="mut" style={{ margin: 0 }}>
          As cores seguem a convenção dos atlas clássicos e são as mesmas usadas no modelo
          3D.
        </p>
      </div>

      <div className="grade g2">
        {SISTEMAS.map((s) => {
          const lista = ESTRUTURAS.filter((e) => e.sistema === s.id).sort((a, b) =>
            a.nome.localeCompare(b.nome, "pt"),
          );
          const q = quiz[s.id];
          return (
            <section
              key={s.id}
              className="cartao"
              style={{ borderTop: `6px solid ${s.cor}` }}
            >
              <div className="linha">
                <h2 style={{ margin: 0 }}>{s.nome}</h2>
                <span className="esp" />
                <span className="peq mut">{lista.length} estruturas</span>
              </div>
              <p className="mut" style={{ marginTop: 6 }}>
                {s.descricao}
              </p>

              <details>
                <summary style={{ cursor: "pointer", fontWeight: 600 }}>
                  Ver estruturas
                </summary>
                <ul
                  style={{
                    columns: 2,
                    columnGap: 20,
                    paddingLeft: 18,
                    margin: "8px 0 0",
                  }}
                >
                  {lista.map((e) => (
                    <li key={e.id} style={{ breakInside: "avoid" }}>
                      <Link to={`/estrutura/${e.id}`}>{e.nome}</Link>
                    </li>
                  ))}
                </ul>
              </details>

              <div className="linha" style={{ marginTop: 14 }}>
                <Link className="btn sm pri" to={`/atlas?sistema=${s.id}`}>
                  Ver no 3D
                </Link>
                {s.id === "tegumentar" && (
                  <Link className="btn sm" to="/atlas?sistema=tegumentar&corpo=feminino">
                    ♀ Corpo feminino
                  </Link>
                )}
                <Link className="btn sm" to={`/sistema/${s.id}`}>
                  Visão geral
                </Link>
                <Link className="btn sm" to={`/estruturas?sistema=${s.id}`}>
                  Índice
                </Link>
                <Link className="btn sm" to={`/quiz?sistema=${s.id}`}>
                  Quiz
                </Link>
                <span className="esp" />
                {q && (
                  <span className="peq mut">
                    Quiz: melhor {Math.round(q.melhor * 100)}% · {q.total} respostas
                  </span>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <div className="prancha-topo" style={{ marginTop: 40 }}>
        <div className="prancha-num">Topografia</div>
        <h2>Regiões do corpo</h2>
        <p className="mut" style={{ margin: 0 }}>
          A anatomia topográfica junta estruturas de vários sistemas numa mesma região.
        </p>
      </div>
      <div className="grade g3">
        {REGIOES_ESTUDO.map((r) => {
          const lista = estruturasDaRegiao(r.id);
          return (
            <Link
              key={r.id}
              to={`/atlas?regiao=${r.id}`}
              className="cartao placa-sistema"
            >
              <span className="faixa" style={{ background: "var(--acento)" }} />
              <div>
                <h3>{r.nome}</h3>
                <p className="peq mut" style={{ marginBottom: 4 }}>
                  {[...new Set(lista.map((e) => e.sistema))].length} sistemas
                </p>
                <span className="peq">{lista.length} estruturas no 3D →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
