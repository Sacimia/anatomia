// Visualizador 3D principal.
//
// Painel esquerdo: camadas, sistemas, região, vistas, ferramentas e qualidade.
// Centro: cena 3D com busca.
// Painel direito: resumo da estrutura selecionada.
//
// Parâmetros aceitos na URL:
//   #/atlas?sel=femur&lado=D   abre com a estrutura selecionada
//   #/atlas?sistema=nervoso     mostra só um sistema
//   #/atlas?regiao=torax        estudo por região

import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Cena, {
  VISTAS,
  criarPlanosDeCorte,
  NIVEIS,
  posicaoTransversal,
} from "../three/Cena";
import ListaDoCorte from "../three/ListaDoCorte";
import CentroDaSelecao from "../three/CentroDaSelecao";
import SistemaModelo from "../three/SistemaModelo";
import FluxoSangue from "../three/FluxoSangue";
import Impulsos from "../three/Impulsos";
import { NOME_DO_EIXO } from "../three/orientacao";
import { salvarImagemDaCena } from "../three/captura";
import Carregando from "../components/Carregando";
import DicaPassar from "../components/DicaPassar";
import BuscaEstruturas from "../components/BuscaEstruturas";
import FichaResumo from "../components/FichaResumo";
import Amostra from "../components/Amostra";
import Segmented from "../components/Segmented";
import { SISTEMAS } from "../data/sistemas";
import { ESTRUTURA_POR_ID } from "../data/estruturas";
import {
  CAMADAS,
  REGIOES_ESTUDO,
  REGIAO_POR_ID,
  estruturasDaRegiao,
} from "../data/regioes";
import { nomeDoNo } from "../lib/modelos";
import { nomeDoLado } from "../lib/texto";
import { qualidadeEfetiva } from "../lib/desempenho";
import { useAtlas } from "../store/useAtlas";

/** Número novo a cada pedido de foco (refaz o enquadramento mesmo na mesma peça). */
let sequenciaFoco = 0;
const proximoFoco = () => ++sequenciaFoco;

const EIXOS = [
  ["sagital", "Sagital"],
  ["coronal", "Coronal"],
  ["transversal", "Transversal"],
];

/** Sistemas presentes numa lista de estruturas. */
function sistemasDe(estruturas) {
  return [...new Set(estruturas.map((e) => e.sistema))];
}

/** Seção recolhível do painel. */
function Secao({ titulo, aberta = true, children }) {
  return (
    <details className="secao-painel" open={aberta}>
      <summary>{titulo}</summary>
      <div className="secao-conteudo">{children}</div>
    </details>
  );
}

function maiuscula(t) {
  return t ? t[0].toUpperCase() + t.slice(1) : "";
}

const CHAVE_PAINEIS = "atlas-paineis";

function lerPaineis() {
  try {
    const p = JSON.parse(localStorage.getItem(CHAVE_PAINEIS));
    if (p && typeof p.esq === "boolean" && typeof p.dir === "boolean") return p;
  } catch {
    /* sem preferência guardada */
  }
  return { esq: true, dir: true };
}

export default function Atlas3D() {
  const s = useAtlas();
  const [params, setParams] = useSearchParams();
  const [dica, setDica] = useState(null);
  const [fluxo, setFluxo] = useState(false);
  const [impulsos, setImpulsos] = useState(false);
  const [painelAberto, setPainelAberto] = useState(false);
  // painéis laterais recolhíveis (cada um de forma independente);
  // a escolha fica guardada no navegador
  const [paineis, setPaineis] = useState(lerPaineis);
  const semEsq = !paineis.esq;
  const semDir = !paineis.dir;
  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_PAINEIS, JSON.stringify(paineis));
    } catch {
      /* armazenamento indisponível: só não lembra */
    }
  }, [paineis]);
  const alternarPainel = (lado) => setPaineis((p) => ({ ...p, [lado]: !p[lado] }));
  // recolhe os dois; se já estão recolhidos, mostra os dois
  const alternarAmbos = () =>
    setPaineis((p) =>
      p.esq || p.dir ? { esq: false, dir: false } : { esq: true, dir: true },
    );
  const [telaCheia, setTelaCheia] = useState(false);
  // a busca fica escondida atrás do ícone 🔍 até ser pedida (tecla "/" também abre)
  const [buscaAberta, setBuscaAberta] = useState(false);
  // vista detectada pela câmera (atualizada enquanto o usuário gira)
  const [orientacao, setOrientacao] = useState(null);
  const raiz = useRef(null);

  useEffect(() => {
    const aoMudar = () => setTelaCheia(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", aoMudar);
    return () => document.removeEventListener("fullscreenchange", aoMudar);
  }, []);

  function alternarTelaCheia() {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else raiz.current?.requestFullscreen?.().catch(() => {});
  }
  const regiao = REGIAO_POR_ID[params.get("regiao")] ? params.get("regiao") : "";

  const idsDaRegiao = useMemo(
    () => (regiao ? estruturasDaRegiao(regiao).map((e) => e.id) : null),
    [regiao],
  );

  // enquadramento inicial conforme a URL (a página remonta quando a URL muda)
  const [foco, setFoco] = useState(() => {
    const sel = params.get("sel");
    if (sel && ESTRUTURA_POR_ID[sel])
      return { id: sel, lado: params.get("lado") || "", t: 0 };
    if (idsDaRegiao) return { ids: idsDaRegiao, t: 0 };
    const sistema = params.get("sistema");
    return sistema ? { sistema, t: 0 } : null;
  });

  /* ---------- parâmetros da URL → estado da cena ---------- */
  useEffect(() => {
    const st = useAtlas.getState();
    const sel = params.get("sel");
    const sistema = params.get("sistema");
    // corpo pedido na URL, ou exigido pelo sistema ou pela peça escolhida
    const corpo =
      params.get("corpo") ||
      (sistema === "genital-feminino"
        ? "feminino"
        : sistema === "genital"
          ? "masculino"
          : null) ||
      ESTRUTURA_POR_ID[sel]?.sexo;
    if (corpo === "feminino" || corpo === "masculino") st.definirSexo(corpo);
    if (sistema) {
      st.limparCena();
      st.mostrarSomente([sistema]);
      // vulva e mamas ficam mais claras com o contorno do corpo
      if (sistema === "genital-feminino") st.definirOpacidade("tegumentar", 0.15);
    }
    if (idsDaRegiao) {
      st.limparCena();
      st.mostrarSomente(sistemasDe(idsDaRegiao.map((id) => ESTRUTURA_POR_ID[id])));
    }
    if (sel && ESTRUTURA_POR_ID[sel]) {
      const ficha = ESTRUTURA_POR_ID[sel];
      if (!st.opacidade[ficha.sistema]) st.definirOpacidade(ficha.sistema, 1);
      if (ficha.sistema === "articular" && !st.opacidade.esqueletico)
        st.definirOpacidade("esqueletico", 1);
      st.selecionar(sel, params.get("lado") || "");
    }
  }, [params, idsDaRegiao]);

  /* ---------- atalhos de teclado ---------- */
  useEffect(() => {
    const aoTeclar = (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      const st = useAtlas.getState();
      const sel = st.selecionada;
      if (e.key === "Escape") st.selecionar(null);
      if (e.key === "h" && sel) {
        st.esconder(nomeDoNo(sel.id, sel.lado));
        st.selecionar(null);
      }
      if (e.key === "i" && sel) st.alternar("isolar");
      if (e.key === "x") st.alternar("raioX");
      if (e.key === "f" && sel) setFoco({ ...sel, t: proximoFoco() });
      if (e.key === "0") st.mostrarTudo();
      if (e.key === "m") alternarAmbos();
      if (e.key === "[") alternarPainel("esq");
      if (e.key === "]") alternarPainel("dir");
      if (e.key === "/") {
        e.preventDefault();
        setBuscaAberta(true);
      }
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, []);

  const plano = useMemo(
    () => (s.corte.ativo ? criarPlanosDeCorte(s.corte) : null),
    [s.corte],
  );
  const [cortadas, setCortadas] = useState([]);
  const [centroSel, setCentroSel] = useState(null);
  const corteSo =
    s.corte.ativo && s.corte.soSelecao && s.selecionada?.id ? s.selecionada.id : null;

  /** Plano de corte passando pelo centro da peça selecionada, já virado para a face cortada. */
  function cortarAtraves(eixo) {
    if (!centroSel || !s.selecionada) return;
    const c = centroSel;
    const bruto =
      eixo === "sagital" ? c.x / 0.34 : eixo === "coronal" ? c.z / 0.16 : c.y / 0.84;
    s.definirCorte({
      ativo: true,
      eixo,
      posicao: Math.max(-1, Math.min(1, bruto)),
      fatia: false,
      inverter: false,
    });
    s.irParaVista(
      eixo === "sagital"
        ? "lateral-direita"
        : eixo === "coronal"
          ? "anterior"
          : "superior",
    );
    const alvo = s.selecionada;
    setTimeout(() => setFoco({ ...alvo, t: proximoFoco() }), 750);
  }

  /* ---------- ações ---------- */

  function aoSelecionar(dados) {
    if (!dados) return s.selecionar(null);
    s.selecionar(dados.id, dados.lado);
  }

  // vinda da busca: liga o raio X para a estrutura aparecer mesmo se for profunda
  function irParaEstrutura(id, lado = "") {
    const ficha = ESTRUTURA_POR_ID[id];
    if (ficha.sexo && ficha.sexo !== s.sexo) s.definirSexo(ficha.sexo);
    if (!useAtlas.getState().opacidade[ficha.sistema])
      s.definirOpacidade(ficha.sistema, 1);
    if (ficha.sistema === "articular" && !s.opacidade.esqueletico)
      s.definirOpacidade("esqueletico", 1);
    if (!s.raioX) s.alternar("raioX");
    s.selecionar(id, lado);
    setFoco({ id, lado, t: proximoFoco() });
  }

  function escolherRegiao(id) {
    const novo = new URLSearchParams();
    if (id) novo.set("regiao", id);
    setParams(novo);
  }

  const escondidasQtd = Object.keys(s.escondidas).length;
  const qualidadeAtual = qualidadeEfetiva(s.qualidade);

  return (
    <div
      ref={raiz}
      className={
        "atlas3d" +
        (semEsq ? " sem-esq" : "") +
        (semDir ? " sem-dir" : "") +
        (telaCheia ? " tela-cheia" : "")
      }
    >
      {/* ================= painel esquerdo ================= */}
      <aside className={"painel esq" + (painelAberto ? " aberto" : "")}>
        <button
          type="button"
          className="recolher-painel"
          onClick={() => alternarPainel("esq")}
          title="Recolher este painel ( [ )"
          aria-label="Recolher o painel de controles"
        >
          «
        </button>
        <Secao titulo="Camadas">
          <div className="chips">
            {CAMADAS.map((c) => (
              <button
                key={c.id}
                className="chip"
                onClick={() => s.aplicarCamada(c.opacidade)}
              >
                {c.nome}
              </button>
            ))}
          </div>
        </Secao>

        <Secao titulo="Sistemas">
          <div className="linha-sexo">
            <span className="peq mut">Corpo</span>
            <Segmented
              opcoes={[
                ["masculino", "Masculino"],
                ["feminino", "Feminino"],
              ]}
              valor={s.sexo}
              onChange={s.definirSexo}
            />
          </div>
          {s.sexo === "feminino" && (
            <p className="peq mut" style={{ margin: "0 0 8px" }}>
              Corpo feminino: pele com mamas, contorno e vulva; útero, tubas, ovários,
              vagina, vulva, mamas e ligamentos (sistema Genital feminino) são
              esquemáticos. O esqueleto, os músculos e os demais órgãos vêm do
              BodyParts3D, que é um corpo masculino.
            </p>
          )}
          {SISTEMAS.map((sis) => {
            const valor = s.opacidade[sis.id];
            return (
              <div key={sis.id} className="sis-linha">
                <input
                  type="checkbox"
                  id={"sis-" + sis.id}
                  checked={valor > 0}
                  onChange={() => s.alternarSistema(sis.id)}
                />
                <label htmlFor={"sis-" + sis.id}>
                  <Amostra sistema={sis.id} />
                  {sis.nome}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={valor}
                  aria-label={`Opacidade do sistema ${sis.nome}`}
                  onChange={(e) => s.definirOpacidade(sis.id, Number(e.target.value))}
                />
              </div>
            );
          })}
          <label className="linha-check" style={{ marginTop: 8 }}>
            <input
              type="checkbox"
              checked={fluxo}
              onChange={() => {
                if (!fluxo && !s.opacidade.cardiovascular)
                  s.definirOpacidade("cardiovascular", 1);
                setFluxo((v) => !v);
              }}
            />
            Fluxo de sangue (artérias em vermelho, veias em azul)
          </label>
          <label className="linha-check" style={{ marginTop: 6 }}>
            <input
              type="checkbox"
              checked={impulsos}
              onChange={() => {
                if (!impulsos && !s.opacidade.nervoso) s.definirOpacidade("nervoso", 1);
                setImpulsos((v) => !v);
              }}
            />
            Impulsos nervosos (vias de condução e arco reflexo)
          </label>
          <label className="linha-check" style={{ marginTop: 6 }}>
            <input
              type="checkbox"
              checked={!!s.segmentosPulmonares}
              onChange={() => {
                if (!s.segmentosPulmonares && !s.opacidade.respiratorio)
                  s.definirOpacidade("respiratorio", 1);
                s.alternar("segmentosPulmonares");
              }}
            />
            Segmentos broncopulmonares (pulmões coloridos por segmento)
          </label>
          <label className="linha-check" style={{ marginTop: 6 }}>
            <input
              type="checkbox"
              checked={!!s.pulmaoPorDentro}
              onChange={() => {
                if (!s.pulmaoPorDentro && !s.opacidade.respiratorio)
                  s.definirOpacidade("respiratorio", 1);
                s.alternar("pulmaoPorDentro");
              }}
            />
            Pulmões por dentro (brônquios, bronquíolos, artérias e veias pulmonares)
          </label>
          {impulsos && (
            <p className="peq mut legenda-impulsos" style={{ margin: "2px 0 0" }}>
              <span style={{ color: "#e5392e" }}>●</span> motor (desce) ·{" "}
              <span style={{ color: "#3f74e0" }}>●</span> tato e posição (sobe) ·{" "}
              <span style={{ color: "#23a862" }}>●</span> dor e temperatura (sobe). O
              sistema nervoso fica translúcido.
            </p>
          )}
          {fluxo && (
            <p className="peq mut" style={{ margin: "2px 0 0" }}>
              Os vasos ficam translúcidos para mostrar o sangue.{" "}
              <Link to="/coracao">Ver o ciclo cardíaco animado</Link>
            </p>
          )}
        </Secao>

        <Secao titulo="Estudo por região">
          <select
            value={regiao}
            onChange={(e) => escolherRegiao(e.target.value)}
            aria-label="Região de estudo"
          >
            <option value="">Corpo inteiro</option>
            {REGIOES_ESTUDO.map((r) => (
              <option key={r.id} value={r.id}>
                {r.nome}
              </option>
            ))}
          </select>
          {regiao && (
            <p className="peq mut" style={{ margin: "6px 0 0" }}>
              {idsDaRegiao.length} estruturas da região. As demais ficam ocultas.
            </p>
          )}
        </Secao>

        <Secao titulo="Vistas">
          <div className="vistas">
            {Object.entries(VISTAS).map(([id, v]) => (
              <button
                key={id}
                className={"btn sm" + (orientacao?.chave === id ? " on" : "")}
                aria-pressed={orientacao?.chave === id}
                onClick={() => s.irParaVista(id)}
              >
                {v.nome.replace("Lateral ", "Lat. ")}
              </button>
            ))}
          </div>
        </Secao>

        <Secao titulo="Ferramentas">
          <div className="ferramentas">
            <button
              className={"btn sm" + (s.raioX ? " on" : "")}
              onClick={() => s.alternar("raioX")}
              title="Deixa tudo transparente, menos a seleção (X)"
            >
              Raio X
            </button>
            <button
              className={"btn sm" + (s.isolar ? " on" : "")}
              onClick={() => s.alternar("isolar")}
              disabled={!s.selecionada}
              title="Mostra apenas a estrutura selecionada (I)"
            >
              Isolar
            </button>
            <button
              className={"btn sm" + (s.rotulos ? " on" : "")}
              onClick={() => s.alternar("rotulos")}
            >
              Rótulos
            </button>
            <button
              className={"btn sm" + (s.acidentes ? " on" : "")}
              onClick={() => s.alternar("acidentes")}
              title="Marca forames, processos, tubérculos e outros acidentes no osso selecionado"
            >
              Acidentes
            </button>
            <button
              className="btn sm"
              onClick={() => s.mostrarTudo()}
              disabled={!escondidasQtd && !s.isolar}
              title="Mostra as estruturas escondidas (0)"
            >
              Mostrar tudo{escondidasQtd ? ` (${escondidasQtd})` : ""}
            </button>
            <button className="btn sm" onClick={() => salvarImagemDaCena()}>
              Salvar imagem
            </button>
            <button className="btn sm" onClick={() => s.reiniciarCena()}>
              Reiniciar
            </button>
          </div>

          <label className="rotulo-controle">Vista explodida</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.02"
            value={s.explodir}
            aria-label="Afastamento das peças"
            onChange={(e) => s.definirExplodir(Number(e.target.value))}
          />
        </Secao>

        <Secao titulo="Plano de corte" aberta={s.corte.ativo}>
          <label className="linha peq" style={{ gap: 8 }}>
            <input
              type="checkbox"
              checked={s.corte.ativo}
              onChange={(e) => s.definirCorte({ ativo: e.target.checked })}
            />
            Ativar corte
          </label>
          <div className="chips" style={{ margin: "8px 0" }}>
            {EIXOS.map(([id, nome]) => (
              <button
                key={id}
                className={"chip" + (s.corte.eixo === id ? " on" : "")}
                onClick={() => s.definirCorte({ eixo: id, ativo: true })}
              >
                {nome}
              </button>
            ))}
          </div>
          <input
            type="range"
            min="-1"
            max="1"
            step="0.002"
            value={s.corte.posicao}
            disabled={!s.corte.ativo}
            aria-label="Posição do plano de corte"
            onChange={(e) => s.definirCorte({ posicao: Number(e.target.value) })}
          />
          {s.selecionada?.id && ESTRUTURA_POR_ID[s.selecionada.id] && (
            <div className="corte-peca">
              <p className="peq" style={{ margin: "8px 0 4px" }}>
                Cortar através de <b>{ESTRUTURA_POR_ID[s.selecionada.id].nome}</b>:
              </p>
              <div className="chips">
                {EIXOS.map(([id, nome]) => (
                  <button
                    key={id}
                    className="chip sm"
                    disabled={!centroSel}
                    onClick={() => cortarAtraves(id)}
                  >
                    {nome}
                  </button>
                ))}
              </div>
              <label className="linha-check">
                <input
                  type="checkbox"
                  checked={!!s.corte.soSelecao}
                  onChange={(e) =>
                    s.definirCorte({ soSelecao: e.target.checked, ativo: true })
                  }
                />
                Cortar só esta peça (o resto do corpo fica inteiro)
              </label>
            </div>
          )}
          <div className="corte-opcoes">
            <label className="linha-check">
              <input
                type="checkbox"
                checked={s.corte.tampas}
                onChange={(e) =>
                  s.definirCorte({ tampas: e.target.checked, ativo: true })
                }
              />
              Preencher a face cortada
            </label>
            <label className="linha-check">
              <input
                type="checkbox"
                checked={s.corte.fatia}
                onChange={(e) => s.definirCorte({ fatia: e.target.checked, ativo: true })}
              />
              Fatia (como na tomografia)
            </label>
            {s.corte.fatia ? (
              <label className="peq mut corte-espessura">
                Espessura: {Math.round(s.corte.espessura * 1000)} mm
                <input
                  type="range"
                  min="0.003"
                  max="0.12"
                  step="0.001"
                  value={s.corte.espessura}
                  onChange={(e) => s.definirCorte({ espessura: Number(e.target.value) })}
                />
              </label>
            ) : (
              <button
                className="btn sm"
                disabled={!s.corte.ativo}
                onClick={() => s.definirCorte({ inverter: !s.corte.inverter })}
              >
                ⇄ Mostrar o outro lado
              </button>
            )}
          </div>
          {s.corte.eixo === "transversal" && (
            <>
              <p className="peq mut" style={{ margin: "10px 0 4px" }}>
                Níveis vertebrais
              </p>
              <div className="chips">
                {NIVEIS.map((n) => (
                  <button
                    key={n.id}
                    className={
                      "chip sm" +
                      (s.corte.ativo &&
                      Math.abs(s.corte.posicao - posicaoTransversal(n.y)) < 0.004
                        ? " on"
                        : "")
                    }
                    title={n.nota}
                    onClick={() =>
                      s.definirCorte({ ativo: true, posicao: posicaoTransversal(n.y) })
                    }
                  >
                    {n.nome}
                  </button>
                ))}
              </div>
              {(() => {
                const n = NIVEIS.find(
                  (x) =>
                    s.corte.ativo &&
                    Math.abs(s.corte.posicao - posicaoTransversal(x.y)) < 0.004,
                );
                return n ? (
                  <p className="peq nivel-nota">
                    {n.nome}: {n.nota}
                  </p>
                ) : null;
              })()}
            </>
          )}
          {s.corte.ativo && cortadas.length > 0 && (
            <div className="corte-lista">
              <p className="peq mut" style={{ margin: "10px 0 4px" }}>
                {cortadas.length} estruturas{" "}
                {s.corte.fatia ? "nesta fatia" : "neste corte"}
              </p>
              {SISTEMAS.filter((sis) => cortadas.some((c) => c.sistema === sis.id)).map(
                (sis) => (
                  <details key={sis.id} open={cortadas.length < 25}>
                    <summary className="peq">
                      <span className="ponto-cor" style={{ background: sis.cor }} />{" "}
                      {sis.nome} ({cortadas.filter((c) => c.sistema === sis.id).length})
                    </summary>
                    <div className="chips">
                      {cortadas
                        .filter((c) => c.sistema === sis.id)
                        .map((c) => ESTRUTURA_POR_ID[c.id])
                        .filter(Boolean)
                        .sort((a, b) => a.nome.localeCompare(b.nome, "pt"))
                        .map((e) => (
                          <button
                            key={e.id}
                            className="chip sm"
                            onClick={() => irParaEstrutura(e.id)}
                          >
                            {e.nome}
                          </button>
                        ))}
                    </div>
                  </details>
                ),
              )}
            </div>
          )}
        </Secao>

        <Secao titulo="Qualidade dos modelos" aberta={false}>
          <label className="linha-check">
            <input type="checkbox" checked={s.realismo} onChange={s.alternarRealismo} />
            Aparência realista (tecidos, relevo e sombras de contato)
          </label>
          <Segmented
            opcoes={[
              ["auto", "Automática"],
              ["leve", "Leve"],
              ["detalhada", "Detalhada"],
              ["alta", "Alta"],
            ]}
            valor={s.qualidade}
            onChange={s.definirQualidade}
          />
          <p className="peq mut" style={{ margin: "6px 0 0" }}>
            Usando a versão {qualidadeAtual}. A leve tem cerca de 40% dos polígonos e roda
            melhor em computadores com pouca memória. A alta (esqueleto e músculos) tem 3×
            mais detalhe para ver os acidentes de perto, mas pesa mais para baixar.
          </p>
        </Secao>

        <Secao titulo="Atalhos" aberta={false}>
          <p className="peq mut" style={{ margin: 0 }}>
            Arraste para girar · roda ou pinça para zoom · botão direito para mover ·
            duplo clique numa peça para girar em torno dela.
            <br />
            <b>← →</b> giram · <b>↑ ↓</b> inclinam (com <b>Shift</b>, 45°) · <b>+ −</b>{" "}
            zoom
            <br />
            <b>Esc</b> limpa · <b>F</b> enquadra · <b>H</b> esconde · <b>I</b> isola ·{" "}
            <b>X</b> raio X · <b>0</b> mostra tudo · <b>[</b> e <b>]</b> recolhem cada
            painel · <b>M</b> recolhe os dois
          </p>
        </Secao>
      </aside>

      {/* ================= cena ================= */}
      <section className="centro3d">
        <div className="controles-tela">
          <button
            type="button"
            className={"btn-icone" + (buscaAberta ? " on" : "")}
            onClick={() => setBuscaAberta((v) => !v)}
            aria-pressed={buscaAberta}
            aria-label={buscaAberta ? "Fechar a busca" : "Buscar estrutura"}
            title={buscaAberta ? "Fechar a busca (Esc)" : "Buscar estrutura ( / )"}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
              <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            className="btn-icone btn-recolher"
            onClick={alternarAmbos}
            aria-pressed={semEsq && semDir}
            aria-label={semEsq && semDir ? "Mostrar os painéis" : "Recolher os painéis"}
            title={
              semEsq && semDir ? "Mostrar os painéis (M)" : "Recolher os painéis (M)"
            }
          >
            {semEsq && semDir ? "⇥" : "⇤"}
          </button>
          {document.fullscreenEnabled && (
            <button
              type="button"
              className={"btn-icone" + (telaCheia ? " on" : "")}
              onClick={alternarTelaCheia}
              aria-pressed={telaCheia}
              aria-label={telaCheia ? "Sair da tela cheia" : "Tela cheia"}
              title={telaCheia ? "Sair da tela cheia (Esc)" : "Tela cheia"}
            >
              ⛶
            </button>
          )}
        </div>

        {buscaAberta && (
          <div className="busca3d">
            <BuscaEstruturas
              autoFoco
              aoFechar={() => setBuscaAberta(false)}
              aoEscolher={(e) => {
                irParaEstrutura(e.id);
                setBuscaAberta(false);
              }}
            />
          </div>
        )}

        <Cena
          principal
          vista={s.vista}
          foco={foco}
          aoSelecionar={aoSelecionar}
          aoPassar={setDica}
          aoMudarOrientacao={setOrientacao}
          ao={!s.raioX && !s.corte.ativo && !fluxo && !impulsos}
        >
          {SISTEMAS.map((sis) =>
            s.opacidade[sis.id] > 0 ? (
              <SistemaModelo
                key={sis.id}
                sistema={sis.id}
                comArticular={s.opacidade.articular > 0}
                opacidade={
                  (fluxo && sis.id === "cardiovascular") ||
                  (impulsos && sis.id === "nervoso")
                    ? Math.min(s.opacidade[sis.id], 0.35)
                    : s.opacidade[sis.id]
                }
                selecionada={s.selecionada}
                escondidas={s.escondidas}
                isolar={s.isolar}
                raioX={s.raioX}
                explodir={s.explodir}
                planoDeCorte={plano}
                tampas={s.corte.tampas}
                corteSo={corteSo}
                segmentos={!!s.segmentosPulmonares}
                pulmaoPorDentro={!!s.pulmaoPorDentro}
                rotulos={s.rotulos}
                somente={idsDaRegiao}
                passando={dica?.dados?.no ?? null}
                acidentes={s.acidentes}
              />
            ) : null,
          )}
          {fluxo && (
            <FluxoSangue visivel={s.opacidade.cardiovascular > 0 && !s.explodir} />
          )}
          {impulsos && <Impulsos visivel={s.opacidade.nervoso > 0 && !s.explodir} />}
          <CentroDaSelecao
            selecionada={s.selecionada}
            aoMudar={setCentroSel}
            chave={JSON.stringify([s.opacidade, s.sexo])}
          />
          <ListaDoCorte
            planos={plano}
            aoMudar={setCortadas}
            chave={JSON.stringify([
              s.opacidade,
              s.escondidas,
              s.sexo,
              regiao,
              s.explodir,
            ])}
          />
        </Cena>

        <Carregando />
        <DicaPassar dica={dica} />
        {regiao && (
          <div className="faixa-regiao">
            Região: <b>{REGIAO_POR_ID[regiao].nome}</b>
            <button className="btn sm ghost" onClick={() => escolherRegiao("")}>
              ✕ Corpo inteiro
            </button>
          </div>
        )}
        {semEsq && (
          <button
            type="button"
            className="aba-painel esq"
            onClick={() => alternarPainel("esq")}
            title="Mostrar os controles ( [ )"
          >
            <span>Controles</span> »
          </button>
        )}
        {semDir && (
          <button
            type="button"
            className="aba-painel dir"
            onClick={() => alternarPainel("dir")}
            title="Mostrar as informações ( ] )"
          >
            « <span>Informações</span>
          </button>
        )}

        {semDir && s.selecionada && ESTRUTURA_POR_ID[s.selecionada.id] && (
          <div className="sel-flutuante">
            <b>{ESTRUTURA_POR_ID[s.selecionada.id].nome}</b>
            {s.selecionada.lado && (
              <span className="mut"> · {nomeDoLado(s.selecionada.lado)}</span>
            )}
            <button className="btn sm" onClick={() => alternarPainel("dir")}>
              Ver ficha
            </button>
          </div>
        )}
        <div className="legenda3d">
          {orientacao
            ? `${maiuscula(NOME_DO_EIXO[orientacao.esquerda])} à esquerda da tela · ${NOME_DO_EIXO[orientacao.direita]} à direita · ${NOME_DO_EIXO[orientacao.cima]} para cima`
            : "Posição anatômica"}
        </div>
      </section>

      {/* ================= painel direito ================= */}
      <aside className={"painel dir" + (s.selecionada ? "" : " vazio-sel")}>
        <button
          type="button"
          className="recolher-painel"
          onClick={() => alternarPainel("dir")}
          title="Recolher este painel ( ] )"
          aria-label="Recolher o painel de informações"
        >
          »
        </button>
        {s.selecionada ? (
          <FichaResumo
            selecionada={s.selecionada}
            aoEnquadrar={() => setFoco({ ...s.selecionada, t: proximoFoco() })}
          />
        ) : (
          <div className="ficha-mini">
            <div className="prancha-num">Como usar</div>
            <div className="nome">Clique numa estrutura</div>
            <p className="mut" style={{ marginTop: 8 }}>
              A ficha resumida aparece aqui. Passe o mouse sobre o modelo para ver os
              nomes, ou use a busca no alto.
            </p>
            <p className="mut">
              Use as <b>camadas</b> para trocar rapidamente o que aparece, ou escolha uma{" "}
              <b>região</b> para estudar a topografia.
            </p>
            <Link className="btn sm" to="/revisao">
              Revisar com cartões 3D
            </Link>
          </div>
        )}
      </aside>

      {/* abas no celular */}
      <div className="abas-mobile">
        <button
          className={"btn sm" + (painelAberto ? " on" : "")}
          onClick={() => setPainelAberto((v) => !v)}
        >
          {painelAberto ? "Fechar controles" : "Camadas e ferramentas"}
        </button>
        <Link className="btn sm" to="/estruturas">
          Índice
        </Link>
      </div>
    </div>
  );
}
