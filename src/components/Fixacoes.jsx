// Ligações entre músculos e ossos.
//
// Na ficha de um músculo: ossos de origem e de inserção.
// Na ficha de um osso: músculos que nascem ou terminam nele (incluindo os
// que a ficha herda dos grupos a que o osso pertence, como "vértebras cervicais").

import { Link } from "react-router-dom";
import { ESTRUTURA_POR_ID } from "../data/estruturas";
import { MUSCULOS_DO_OSSO } from "../data/estruturas/musculos";

/** O osso e seus grupos ancestrais (fêmur -> ossos da coxa -> ...). */
function comAncestrais(id) {
  const ids = [];
  for (let e = ESTRUTURA_POR_ID[id]; e; e = ESTRUTURA_POR_ID[e.grupo]) ids.push(e.id);
  return ids;
}

function ListaDeLinks({ ids, aoEscolher }) {
  const vistos = [...new Set(ids)].filter((id) => ESTRUTURA_POR_ID[id]);
  return vistos.map((id, i) => (
    <span key={id}>
      {i > 0 && ", "}
      {aoEscolher ? (
        <button className="link-botao" onClick={() => aoEscolher(id)}>
          {ESTRUTURA_POR_ID[id].nome}
        </button>
      ) : (
        <Link to={`/estrutura/${id}`}>{ESTRUTURA_POR_ID[id].nome}</Link>
      )}
    </span>
  ));
}

export default function Fixacoes({ ficha, aoEscolher, titulo = true }) {
  if (ficha.sistema === "muscular" && ficha.fixacoes?.length) {
    const origem = ficha.fixacoes.filter(([t]) => t === "o").map(([, o]) => o);
    const insercao = ficha.fixacoes.filter(([t]) => t === "i").map(([, o]) => o);
    return (
      <div className="fixacoes">
        {titulo && <h4 className="subtitulo">Ossos de fixação</h4>}
        <dl className="definicoes">
          {origem.length > 0 && (
            <div>
              <dt>
                <span className="ponto-fix origem" /> Origem
              </dt>
              <dd>
                <ListaDeLinks ids={origem} aoEscolher={aoEscolher} />
              </dd>
            </div>
          )}
          {insercao.length > 0 && (
            <div>
              <dt>
                <span className="ponto-fix insercao" /> Inserção
              </dt>
              <dd>
                <ListaDeLinks ids={insercao} aoEscolher={aoEscolher} />
              </dd>
            </div>
          )}
        </dl>
      </div>
    );
  }

  if (ficha.sistema === "esqueletico" && ficha.tipo !== "articulacao") {
    const origem = [];
    const insercao = [];
    for (const id of comAncestrais(ficha.id)) {
      origem.push(...(MUSCULOS_DO_OSSO[id]?.origem || []));
      insercao.push(...(MUSCULOS_DO_OSSO[id]?.insercao || []));
    }
    if (!origem.length && !insercao.length) return null;
    return (
      <div className="fixacoes">
        {titulo && <h4 className="subtitulo">Músculos que se fixam aqui</h4>}
        <dl className="definicoes">
          {origem.length > 0 && (
            <div>
              <dt>
                <span className="ponto-fix origem" /> Origem de
              </dt>
              <dd>
                <ListaDeLinks ids={origem} aoEscolher={aoEscolher} />
              </dd>
            </div>
          )}
          {insercao.length > 0 && (
            <div>
              <dt>
                <span className="ponto-fix insercao" /> Inserção de
              </dt>
              <dd>
                <ListaDeLinks ids={insercao} aoEscolher={aoEscolher} />
              </dd>
            </div>
          )}
        </dl>
      </div>
    );
  }
  return null;
}
