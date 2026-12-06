// Página de um sistema: visão geral, glossário e árvore das estruturas.

import { Link, useParams } from "react-router-dom";
import { SISTEMA_POR_ID } from "../data/sistemas";
import { ESTRUTURAS, ESTRUTURA_POR_ID } from "../data/estruturas";
import { VISOES } from "../data/visoes";

/** Item da árvore: a ficha e, se for grupo, seus filhos. */
function NoDaArvore({ id }) {
  const e = ESTRUTURA_POR_ID[id];
  if (!e) return null;
  return (
    <li>
      <Link to={`/estrutura/${e.id}`} className={e.tipo === "grupo" ? "no-grupo" : ""}>
        {e.nome}
      </Link>
      {e.tipo === "estrutura" && e.acidentes?.length > 0 && (
        <span className="peq mut"> · {e.acidentes.length} acidentes</span>
      )}
      {e.filhos.length > 0 && (
        <ul>
          {e.filhos.map((f) => (
            <NoDaArvore key={f} id={f} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function SistemaDetalhe() {
  const { id } = useParams();
  const sistema = SISTEMA_POR_ID[id];
  if (!sistema) return <main className="pagina vazio">Sistema não encontrado.</main>;

  const visao = VISOES[id];
  const lista = ESTRUTURAS.filter((e) => e.sistema === id);
  const raizes = lista.filter((e) => !e.grupo && e.tipo !== "articulacao");
  const articulacoes = lista.filter((e) => e.tipo === "articulacao");
  const totalAcidentes = lista.reduce((n, e) => n + (e.acidentes?.length || 0), 0);
  const ossos = lista.filter((e) => e.temModelo).length;

  return (
    <main className="pagina">
      <div className="prancha-topo" style={{ borderBottomColor: sistema.cor }}>
        <div className="prancha-num">Sistema</div>
        <h1>{visao?.titulo || sistema.nome}</h1>
        <p className="mut" style={{ margin: 0, maxWidth: "70ch" }}>
          {visao?.introducao || sistema.descricao}
        </p>
      </div>

      {id === "respiratorio" && (
        <Link to="/respiracao" className="cartao-animacao">
          <b>▶ Respiração em ação</b>
          <span>
            Diafragma e costelas, espirograma (VC, VRI, VRE, VR), pressões e troca gasosa
            no alvéolo.
          </span>
        </Link>
      )}
      {id === "cardiovascular" && (
        <Link to="/coracao" className="cartao-animacao">
          <b>▶ Coração em ação</b>
          <span>
            Animação do ciclo cardíaco e do caminho do sangue: veias → átrio → ventrículo
            → artérias.
          </span>
        </Link>
      )}

      <div className="numeros">
        <div>
          <b>{ossos}</b>
          <span>peças no modelo 3D</span>
        </div>
        <div>
          <b>{lista.length}</b>
          <span>fichas</span>
        </div>
        {totalAcidentes > 0 && (
          <div>
            <b>{totalAcidentes}</b>
            <span>acidentes descritos</span>
          </div>
        )}
        {articulacoes.length > 0 && id !== "articular" && (
          <div>
            <b>{articulacoes.length}</b>
            <span>articulações</span>
          </div>
        )}
      </div>

      <div className="linha" style={{ marginBottom: 24 }}>
        <Link className="btn pri" to={`/atlas?sistema=${id}`}>
          Ver no atlas 3D
        </Link>
        <Link className="btn" to={`/estruturas?sistema=${id}`}>
          Índice do sistema
        </Link>
        <Link className="btn" to={`/quiz?sistema=${id}`}>
          Quiz
        </Link>
      </div>

      {visao?.secoes && (
        <div className="grade g3">
          {visao.secoes.map((s) => (
            <section key={s.titulo} className="cartao">
              <h3>{s.titulo}</h3>
              <dl className="definicoes">
                {s.itens.map(([termo, def]) => (
                  <div key={termo}>
                    <dt>{termo}</dt>
                    <dd>{def}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      )}

      {visao?.glossario && (
        <section style={{ marginTop: 36 }}>
          <div className="prancha-topo">
            <div className="prancha-num">Terminologia</div>
            <h2>{visao.glossario.titulo}</h2>
            <p className="mut" style={{ margin: 0, maxWidth: "70ch" }}>
              {visao.glossario.texto}
            </p>
          </div>
          <dl className="glossario">
            {visao.glossario.itens.map(([termo, def]) => (
              <div key={termo}>
                <dt>{termo}</dt>
                <dd>{def}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section style={{ marginTop: 36 }} className="grade g2">
        <div>
          <div className="prancha-topo">
            <div className="prancha-num">Organização</div>
            <h2>
              {id === "esqueletico"
                ? "Osteologia"
                : id === "articular"
                  ? "Artrologia"
                  : "Estruturas"}
            </h2>
          </div>
          <ul className="arvore">
            {raizes.map((r) => (
              <NoDaArvore key={r.id} id={r.id} />
            ))}
          </ul>
        </div>

        {articulacoes.length > 0 && id !== "articular" && (
          <div>
            <div className="prancha-topo">
              <div className="prancha-num">Artrologia</div>
              <h2>Articulações</h2>
            </div>
            <ul className="arvore">
              {articulacoes.map((a) => (
                <li key={a.id}>
                  <Link to={`/estrutura/${a.id}`}>{a.nome}</Link>
                  <div className="peq mut">{a.classificacao}</div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  );
}
