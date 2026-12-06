// Anatomia em Questões dentro do atlas: banco, prática, simulados, fotos e desempenho.
//
// O app antigo navegava por estado interno (go("bank")...), e isso foi mantido:
// tudo vive na rota /questoes do atlas. Parâmetros aceitos na URL:
//   ?ids=1,2,3&rotulo=Fêmur   abre uma sessão de prática com essas questões
//   ?tela=sims                abre direto uma das telas

import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { AppProvider, useApp } from "./AppContext";
import { byId } from "./lib/constants";

import Home from "./views/Home";
import Bank from "./views/Bank";
import Practice from "./views/Practice";
import Sims from "./views/Sims";
import SimRun from "./views/SimRun";
import SimResult from "./views/SimResult";
import Atlas from "./views/Atlas";
import Stats from "./views/Stats";

import ImageViewer from "./components/ImageViewer";
import CompareViewer from "./components/CompareViewer";

import "./questoes.css";

const TELAS = {
  home: Home,
  bank: Bank,
  practice: Practice,
  sims: Sims,
  simrun: SimRun,
  simres: SimResult,
  atlas: Atlas,
  stats: Stats,
};

const MENU = [
  { view: "home", nome: "Início" },
  { view: "bank", nome: "Banco de questões" },
  { view: "sims", nome: "Simulados" },
  { view: "atlas", nome: "Fotos de peças" },
  { view: "stats", nome: "Desempenho" },
];

/** Telas internas que acendem um item do submenu. */
const MENU_DA_TELA = { practice: "bank", simrun: "sims", simres: "sims" };

function Conteudo() {
  const { rota, go, update, toasts, overlay, fecharOverlay } = useApp();
  const [params, setParams] = useSearchParams();

  // Parâmetros vindos de outras páginas do atlas (ex.: questões de uma ficha)
  useEffect(() => {
    const ids = (params.get("ids") || "")
      .split(",")
      .map(Number)
      .filter((id) => byId[id]);
    const tela = params.get("tela");
    if (ids.length) {
      update((d) => {
        d.practice = {
          ids,
          i: 0,
          ans: {},
          done: {},
          label: params.get("rotulo") || "Atlas",
        };
      });
      go("practice");
    } else if (tela && TELAS[tela]) {
      go(tela);
    }
    if (ids.length || tela) setParams({}, { replace: true });
  }, [params, setParams, update, go]);

  const Tela = TELAS[rota.view];
  const ativo = MENU_DA_TELA[rota.view] || rota.view;

  return (
    <div className="qz pagina-questoes">
      <nav className="sub-menu" aria-label="Seções de questões">
        {MENU.map((m) => (
          <button
            key={m.view}
            className={ativo === m.view ? "on" : ""}
            onClick={() => go(m.view)}
          >
            {m.nome}
          </button>
        ))}
      </nav>

      <div className="view" key={rota.view + JSON.stringify(rota.params)}>
        <Tela params={rota.params} />
      </div>

      {toasts.map((t) => (
        <div key={t.id} className="toast">
          {t.mensagem}
        </div>
      ))}

      {overlay?.tipo === "viewer" && (
        <ImageViewer peca={overlay.peca} onClose={fecharOverlay} />
      )}
      {overlay?.tipo === "compare" && (
        <CompareViewer pecas={overlay.pecas} onClose={fecharOverlay} />
      )}
    </div>
  );
}

export default function QuestoesApp() {
  return (
    <AppProvider>
      <Conteudo />
    </AppProvider>
  );
}
