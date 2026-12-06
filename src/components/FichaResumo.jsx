// Resumo da estrutura selecionada, no painel direito do visualizador.
// Trata três tipos de ficha: estrutura (com malha), grupo e articulação.

import { Link } from "react-router-dom";
import { ESTRUTURA_POR_ID } from "../data/estruturas";
import { SISTEMA_POR_ID } from "../data/sistemas";
import { nomeDoNo } from "../lib/modelos";
import { nomeDoLado } from "../lib/texto";
import { useAtlas } from "../store/useAtlas";
import Amostra from "./Amostra";
import ListaDeAcidentes from "./ListaDeAcidentes";
import Fixacoes from "./Fixacoes";
import QUESTOES_POR_FICHA from "../data/questoes-por-ficha.json";

const ROTULO_DO_TIPO = { grupo: "Grupo", articulacao: "Articulação" };

export default function FichaResumo({ selecionada, aoEnquadrar }) {
  const { esconder, selecionar, alternar, isolar, favoritas, alternarFavorita } =
    useAtlas();
  const e = ESTRUTURA_POR_ID[selecionada.id];
  if (!e) return null;

  const ehMusculo = e.sistema === "muscular" && Boolean(e.origem);
  const lado = selecionada.lado;
  const pai = e.grupo && ESTRUTURA_POR_ID[e.grupo];

  function esconderSelecao() {
    for (const no of e.nos) {
      const lados = ESTRUTURA_POR_ID[no]?.lados || [];
      if (!lados.length) esconder(nomeDoNo(no, ""));
      else for (const l of lado ? [lado] : lados) esconder(nomeDoNo(no, l));
    }
    selecionar(null);
  }

  return (
    <div className="ficha-mini">
      <div className="linha">
        <span className="linha peq mut" style={{ gap: 6 }}>
          <Amostra sistema={e.sistema} />
          {ROTULO_DO_TIPO[e.tipo] || SISTEMA_POR_ID[e.sistema].nome} · {e.regiao}
        </span>
        <span className="esp" />
        <button
          className={"estrela" + (favoritas[e.id] ? " on" : "")}
          onClick={() => alternarFavorita(e.id)}
          aria-label={
            favoritas[e.id] ? "Remover das favoritas" : "Adicionar às favoritas"
          }
        >
          ★
        </button>
      </div>

      {pai && (
        <button className="migalha" onClick={() => selecionar(pai.id, lado)}>
          ↑ {pai.nome}
        </button>
      )}

      <div className="nome">{e.nome}</div>
      <div className="latim">
        {e.latim}
        {lado && ` · lado ${nomeDoLado(lado)}`}
      </div>

      <p style={{ marginTop: 10 }}>{e.resumo}</p>

      {e.referencia && !e.temModelo && (
        <p className="aviso-ref peq">
          Sem peça própria no 3D: o destaque mostra o{" "}
          {ESTRUTURA_POR_ID[e.referencia]?.nome.toLowerCase()}, onde ele fica.
        </p>
      )}

      {/* lados da estrutura par */}
      {e.lados.length > 1 && (
        <div className="chips" style={{ marginBottom: 10 }}>
          {[["", "Ambos"], ...e.lados.map((l) => [l, nomeDoLado(l)])].map(([l, nome]) => (
            <button
              key={l || "ambos"}
              className={"chip" + (lado === l ? " on" : "")}
              onClick={() => selecionar(e.id, l)}
            >
              {nome}
            </button>
          ))}
        </div>
      )}

      <div className="ferramentas">
        <button className="btn sm" onClick={aoEnquadrar}>
          Enquadrar
        </button>
        <button
          className={"btn sm" + (isolar ? " on" : "")}
          onClick={() => alternar("isolar")}
        >
          Isolar
        </button>
        <button className="btn sm" onClick={esconderSelecao}>
          Esconder
        </button>
        <Link className="btn sm pri" to={`/estrutura/${e.id}`}>
          Ficha completa
        </Link>
      </div>

      {/* componentes de um grupo */}
      {e.tipo === "grupo" && e.filhos.length > 0 && (
        <>
          <h4 className="subtitulo">Componentes</h4>
          <div className="chips">
            {e.filhos.map((id) => (
              <button key={id} className="chip" onClick={() => selecionar(id, lado)}>
                {ESTRUTURA_POR_ID[id].nome}
              </button>
            ))}
          </div>
        </>
      )}

      <dl>
        {e.tipo === "articulacao" && (
          <>
            <dt>Classificação</dt>
            <dd>{e.classificacao}</dd>
            <dt>Movimentos</dt>
            <dd>{e.movimentos}</dd>
            <dt>Ligamentos</dt>
            <dd>{e.ligamentos.join("; ")}.</dd>
          </>
        )}
        {ehMusculo && (
          <>
            <dt>Origem</dt>
            <dd>{e.origem}</dd>
            <dt>Inserção</dt>
            <dd>{e.insercao}</dd>
            <dt>Ação</dt>
            <dd>{e.acao}</dd>
            <dt>Inervação</dt>
            <dd>{e.nervos}</dd>
          </>
        )}
        {!ehMusculo && e.tipo === "estrutura" && e.relacoes && (
          <>
            <dt>Relações</dt>
            <dd>{e.relacoes}</dd>
          </>
        )}
      </dl>

      <Fixacoes
        ficha={e}
        aoEscolher={(id) => {
          // o osso (ou músculo) escolhido precisa estar visível
          const st = useAtlas.getState();
          const alvo = ESTRUTURA_POR_ID[id];
          if (alvo && !st.opacidade[alvo.sistema]) st.definirOpacidade(alvo.sistema, 1);
          selecionar(id, lado);
        }}
      />

      {e.acidentes?.length > 0 && (
        <>
          <h4 className="subtitulo">
            {e.sistema === "esqueletico" ? "Acidentes ósseos" : "Partes e estruturas"} (
            {e.acidentes.length})
          </h4>
          <ListaDeAcidentes acidentes={e.acidentes} compacta />
        </>
      )}

      {e.clinica && (
        <dl>
          <dt>Correlação clínica</dt>
          <dd>{e.clinica}</dd>
        </dl>
      )}

      {QUESTOES_POR_FICHA[e.id] && (
        <Link
          className="btn sm"
          style={{ marginTop: 6 }}
          to={`/questoes?ids=${QUESTOES_POR_FICHA[e.id].join(",")}&rotulo=${encodeURIComponent(e.nome)}`}
        >
          Praticar {QUESTOES_POR_FICHA[e.id].length}{" "}
          {QUESTOES_POR_FICHA[e.id].length === 1 ? "questão" : "questões"}
        </Link>
      )}
    </div>
  );
}
