// Atlas: fotos de peças anatômicas com filtros, visualizador e comparação.

import { useState } from "react";
import { useApp } from "../AppContext";
import { ATLAS, ICONES } from "../lib/constants";
import { nomeCurto } from "../lib/utils";
import Segmented from "../components/Segmented";

const SISTEMAS_DO_ATLAS = [...new Set(ATLAS.map((a) => a.s))];
const VISTAS_DO_ATLAS = [...new Set(ATLAS.map((a) => a.v))];

export default function Atlas() {
  const { S, update, toast, abrirVisualizador, abrirComparacao } = useApp();
  const f = S.atlasF || { s: "", v: "", lab: true };

  // peças marcadas para comparar (no máximo 2)
  const [selecionadas, setSelecionadas] = useState([]);

  const mudarFiltros = (alteracoes) =>
    update((d) => {
      d.atlasF = { ...f, ...alteracoes };
    });

  const visiveis = ATLAS.filter((a) => (!f.s || a.s === f.s) && (!f.v || a.v === f.v));

  function marcar(peca, marcada) {
    setSelecionadas((sel) => {
      if (!marcada) return sel.filter((x) => x !== peca);
      const nova = [...sel, peca];
      return nova.length > 2 ? nova.slice(1) : nova;
    });
  }

  function comparar() {
    if (selecionadas.length < 2) {
      toast("Marque duas peças para comparar.");
      return;
    }
    abrirComparacao(selecionadas);
  }

  const abrir = (peca) => abrirVisualizador({ ...peca, hide: !f.lab });

  return (
    <>
      <h1>Atlas anatômico</h1>
      <div className="mut small" style={{ marginBottom: 12 }}>
        Fotografias reais de peças anatômicas com licença livre, origem identificada e
        legendas com a nomenclatura. Toque numa peça para ampliar (zoom com roda, pinça ou
        botões). As fotos carregam da internet.
      </div>

      <div className="row" style={{ marginBottom: 12 }}>
        <select
          style={{ width: "auto" }}
          value={f.s}
          onChange={(e) => mudarFiltros({ s: e.target.value })}
        >
          <option value="">Todos os sistemas</option>
          {SISTEMAS_DO_ATLAS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <select
          style={{ width: "auto" }}
          value={f.v}
          onChange={(e) => mudarFiltros({ v: e.target.value })}
        >
          <option value="">Todas as vistas</option>
          {VISTAS_DO_ATLAS.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>

        <Segmented
          opcoes={[
            [true, "Identificadas"],
            [false, "Não identificadas"],
          ]}
          valor={f.lab}
          onChange={(lab) => mudarFiltros({ lab })}
        />

        <span className="sp" />
        <button className="btn sm" onClick={comparar}>
          ⇆ Comparar selecionadas
        </button>
      </div>

      <div className="atlas">
        {visiveis.map((peca) => (
          <AtlasCard
            key={peca.f + peca.t}
            peca={peca}
            selecionada={selecionadas.includes(peca)}
            onAbrir={() => abrir(peca)}
            onMarcar={(marcada) => marcar(peca, marcada)}
          />
        ))}
      </div>

      <div className="note sec">
        Acervo inicial ({ATLAS.length} peças). Novas peças, vistas e camadas entram junto
        com as próximas fases do banco de questões.
      </div>
    </>
  );
}

function AtlasCard({ peca, selecionada, onAbrir, onMarcar }) {
  const [erro, setErro] = useState(false);

  return (
    <div className={"acard" + (selecionada ? " sel" : "")}>
      <div className="th" onClick={onAbrir}>
        {erro ? (
          <span style={{ color: "#8b95a7", fontSize: 12 }}>
            Sem conexão para carregar
          </span>
        ) : (
          <img
            loading="lazy"
            src={peca.src.replace("width=900", "width=400")}
            alt={peca.t}
            onError={() => setErro(true)}
          />
        )}
      </div>

      <div className="bd">
        <b>{peca.t}</b>
        <div className="small mut">
          {ICONES[peca.s]} {nomeCurto(peca.s)} · {peca.v} ·{" "}
          {peca.leg.length ? peca.leg.length + " estruturas" : "sem legenda numerada"}
        </div>
        <div className="row" style={{ marginTop: 8 }}>
          <button className="btn sm" onClick={onAbrir}>
            Abrir
          </button>
          <label className="row small" style={{ gap: 5 }}>
            <input
              type="checkbox"
              checked={selecionada}
              onChange={(e) => onMarcar(e.target.checked)}
            />{" "}
            comparar
          </label>
        </div>
      </div>
    </div>
  );
}
