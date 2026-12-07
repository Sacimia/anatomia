// Campo de busca com sugestões (setas e Enter funcionam).

import { useMemo, useState } from "react";
import { ESTRUTURAS } from "../data/estruturas";
import { buscarEstruturas } from "../lib/texto";
import Amostra from "./Amostra";

export default function BuscaEstruturas({ aoEscolher, placeholder, autoFoco, aoFechar }) {
  const [texto, setTexto] = useState("");
  const [ativo, setAtivo] = useState(0);
  const [aberto, setAberto] = useState(false);

  const resultados = useMemo(
    () => (texto.trim() ? buscarEstruturas(ESTRUTURAS, texto).slice(0, 8) : []),
    [texto],
  );

  function escolher(e) {
    aoEscolher(e);
    setTexto("");
    setAberto(false);
  }

  function aoTeclar(e) {
    if (e.key === "Escape" && aoFechar && (!texto || !aberto)) return aoFechar();
    if (!resultados.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setAtivo((a) => Math.min(a + 1, resultados.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setAtivo((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      escolher(resultados[ativo]);
    } else if (e.key === "Escape") {
      setAberto(false);
    }
  }

  return (
    <div onBlur={() => setTimeout(() => setAberto(false), 150)}>
      <input
        type="search"
        value={texto}
        placeholder={placeholder || "Buscar estrutura: fêmur, hipocampo, aorta…"}
        aria-label="Buscar estrutura"
        onChange={(e) => {
          setTexto(e.target.value);
          setAtivo(0);
          setAberto(true);
        }}
        onFocus={() => setAberto(true)}
        autoFocus={autoFoco}
        onKeyDown={aoTeclar}
      />
      {aberto && texto.trim() && (
        <div className="sugestoes" role="listbox">
          {resultados.length ? (
            resultados.map((e, i) => (
              <button
                key={e.id}
                className={i === ativo ? "ativo" : ""}
                onMouseDown={(ev) => ev.preventDefault()}
                onClick={() => escolher(e)}
              >
                <Amostra sistema={e.sistema} />
                <span>
                  {e.nome} <span className="latim peq">{e.latim}</span>
                </span>
              </button>
            ))
          ) : (
            <div className="vazio peq">Nada encontrado.</div>
          )}
        </div>
      )}
    </div>
  );
}
