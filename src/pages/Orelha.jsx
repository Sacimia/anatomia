// Página da orelha: esquema em corte, clicável, com o caminho do som passo a passo.

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { svgOrelha, PARTES_DA_ORELHA } from "../components/EsquemaOrelha";
import { ESTRUTURA_POR_ID } from "../data/estruturas";

const CAMINHO_DO_SOM = [
  ["pavilhao", "O pavilhão auricular capta as ondas sonoras e as direciona para o canal."],
  ["meato", "O meato acústico externo conduz o som até o tímpano (e ajuda a amplificar 2–5 kHz)."],
  ["membrana", "A membrana timpânica vibra com as ondas de pressão do ar."],
  ["martelo", "O martelo, preso ao tímpano, recebe a vibração…"],
  ["bigorna", "…passa para a bigorna…"],
  ["estribo", "…e o estribo empurra a janela do vestíbulo. Os ossículos aumentam a pressão cerca de 20 vezes."],
  ["coclea", "Na cóclea, a perilinfa se move e a membrana basilar vibra: as células ciliadas do órgão espiral geram o impulso (agudos na base, graves no ápice)."],
  ["nervo", "A parte coclear do nervo vestibulococlear (VIII) leva o impulso ao tronco encefálico e ao córtex auditivo."],
];

const GRUPOS = [
  ["", "Tudo"],
  ["externa", "Externa"],
  ["media", "Média"],
  ["interna", "Interna"],
  ["equilibrio", "Equilíbrio"],
];

export default function Orelha() {
  const [escolhida, setEscolhida] = useState(null);
  const [passando, setPassando] = useState(null);
  const [grupo, setGrupo] = useState("");
  const [passo, setPasso] = useState(-1); // -1 = sem animação

  // caminho do som: avança sozinho a cada 2,6 s
  useEffect(() => {
    if (passo < 0) return;
    const id = setTimeout(
      () => setPasso((p) => (p + 1 < CAMINHO_DO_SOM.length ? p + 1 : -1)),
      2600,
    );
    return () => clearTimeout(id);
  }, [passo]);

  const destaque = useMemo(() => {
    if (passo >= 0) return CAMINHO_DO_SOM.slice(0, passo + 1).map(([k]) => k);
    if (escolhida) return [escolhida];
    if (grupo === "equilibrio") return ["vestibulo", "canais", "nervo"];
    if (grupo) return Object.keys(PARTES_DA_ORELHA).filter((k) => PARTES_DA_ORELHA[k].grupo === grupo);
    return null;
  }, [passo, escolhida, grupo]);

  const svg = useMemo(
    () => svgOrelha(destaque, { ativa: passo >= 0 ? CAMINHO_DO_SOM[passo][0] : passando, som: passo >= 0 }),
    [destaque, passando, passo],
  );

  const parte = passo >= 0 ? CAMINHO_DO_SOM[passo][0] : escolhida;
  const info = parte ? PARTES_DA_ORELHA[parte] : null;
  const ficha = info ? ESTRUTURA_POR_ID[info.ficha] : null;

  return (
    <main className="pagina" style={{ maxWidth: 1180 }}>
      <div className="prancha-topo">
        <div className="prancha-num">Animações · Audição e equilíbrio</div>
        <h1>Orelha</h1>
        <p className="mut">
          Orelha externa, média e interna em corte. Passe o mouse ou toque numa parte para ver o que
          é; o botão mostra o caminho do som do pavilhão até o nervo.
        </p>
      </div>

      <div className="orelha-layout">
        <div>
          <div className="linha" style={{ marginBottom: 10 }}>
            {GRUPOS.map(([id, nome]) => (
              <button
                key={id}
                className={"chip" + (grupo === id && passo < 0 && !escolhida ? " on" : "")}
                onClick={() => {
                  setGrupo(id);
                  setEscolhida(null);
                  setPasso(-1);
                }}
              >
                {nome}
              </button>
            ))}
            <span className="esp" />
            <button
              className="btn pri sm"
              onClick={() => {
                setEscolhida(null);
                setPasso(passo >= 0 ? -1 : 0);
              }}
            >
              {passo >= 0 ? "Parar" : "▶ Caminho do som"}
            </button>
          </div>
          <div
            className="orelha-svg cartao"
            dangerouslySetInnerHTML={{ __html: svg }}
            onClick={(e) => {
              const k = e.target.closest?.("[data-parte]")?.dataset.parte || null;
              setPasso(-1);
              setEscolhida(k === escolhida ? null : k);
            }}
            onMouseMove={(e) => {
              const k = e.target.closest?.("[data-parte]")?.dataset.parte || null;
              if (k !== passando) setPassando(k);
            }}
            onMouseLeave={() => setPassando(null)}
          />
        </div>

        <aside className="cartao orelha-info" aria-live="polite">
          {passo >= 0 && (
            <div className="prancha-num" style={{ marginBottom: 6 }}>
              Caminho do som · {passo + 1} de {CAMINHO_DO_SOM.length}
            </div>
          )}
          {info ? (
            <>
              <h2 style={{ marginTop: 0 }}>{info.nome}</h2>
              {passo >= 0 ? <p>{CAMINHO_DO_SOM[passo][1]}</p> : <p>{ficha?.resumo}</p>}
              {ficha?.descricao && passo < 0 && <p className="mut peq">{ficha.descricao}</p>}
              {ficha && (
                <Link className="btn sm" to={`/estrutura/${ficha.id}`}>
                  Abrir a ficha
                </Link>
              )}
            </>
          ) : (
            <>
              <h2 style={{ marginTop: 0 }}>Como funciona</h2>
              <p>
                <b style={{ color: "#c0765a" }}>Externa</b> capta e conduz o som.{" "}
                <b style={{ color: "#c8553d" }}>Média</b> transmite a vibração pelos ossículos.{" "}
                <b style={{ color: "#5b8fb0" }}>Interna</b> transforma a vibração em impulso nervoso
                (cóclea) e percebe o equilíbrio (vestíbulo e canais semicirculares).
              </p>
              <p className="mut peq">
                Fichas: <Link to="/estrutura/orelha">Orelha</Link> ·{" "}
                <Link to="/estrutura/orelha-media">Orelha média</Link> ·{" "}
                <Link to="/estrutura/orelha-interna">Orelha interna</Link>
              </p>
            </>
          )}
        </aside>
      </div>
    </main>
  );
}
