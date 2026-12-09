// Quiz 3D.
//
// Modos abertos (a resposta é digitada):
//   escrever  — uma estrutura aparece destacada; escreva o nome
//   acidentes — um ponto aparece sobre a peça; escreva o acidente ou a parte
//   fixacoes  — um ponto de origem ou inserção aparece no osso; escreva o músculo
// Modos de clique e alternativas:
//   identificar — estrutura destacada, escolha entre 4 nomes
//   localizar   — o nome é dado; clique na estrutura no modelo
//
// O tempo é personalizado (livre, total ou por questão, com valor digitado).

import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { carregarProva, fichasDoPlano } from "../lib/prova/plano";
import Cena from "../three/Cena";
import SistemaModelo from "../three/SistemaModelo";
import Carregando from "../components/Carregando";
import Segmented from "../components/Segmented";
import {
  SeletorQuantidade,
  SeletorTempo,
  TEMPO_PADRAO,
  useContagem,
  Relogio,
} from "../components/Personalizar";
import { SISTEMAS } from "../data/sistemas";
import { ESTRUTURAS, ESTRUTURA_POR_ID } from "../data/estruturas";
import { nomeDoLado } from "../lib/texto";
import { conferir, dica, variantes } from "../lib/respostas";
import { useAtlas } from "../store/useAtlas";
import { MARCADORES } from "../lib/marcadores";
import { PROVAS_ANTIGAS } from "../data/provasAntigas";
import { modoRoteiroLigado } from "../lib/modoRoteiro";
import { estaNoRoteiro, ACIDENTES_DO_ROTEIRO, FICHAS_DO_ROTEIRO } from "../lib/roteiroFichas";
import FIXACOES_3D from "../data/fixacoes3d.json";


/** Peças com malha própria (não grupos nem articulações). */
// segmentos pulmonares e o interior dos pulmões só aparecem com as chaves do atlas: ficam fora do quiz 3D
const SO_POR_DENTRO = new Set([
  "bronquiolos",
  "ramos-das-arterias-pulmonares",
  "ramos-das-veias-pulmonares",
  "arterias-bronquicas",
]);
const PECAS = ESTRUTURAS.filter(
  (e) => e.temModelo && !e.id.startsWith("segmento-") && !SO_POR_DENTRO.has(e.id),
);

const SISTEMAS_DO_QUIZ = SISTEMAS.filter(
  (s) => PECAS.filter((e) => e.sistema === s.id).length >= 4,
);

const MODOS = [
  [
    "escrever",
    "Escrever o nome",
    "Uma estrutura aparece em laranja. Digite o nome dela.",
  ],
  [
    "acidentes",
    "Acidentes e partes",
    "Um ponto com “?” aparece sobre a peça. Digite o nome do acidente ou da parte.",
  ],
  [
    "fixacoes",
    "Origem e inserção",
    "Um ponto de origem ou de inserção aparece no osso. Digite o músculo que se prende ali.",
  ],
  [
    "identificar",
    "Alternativas",
    "Estrutura em laranja: escolha o nome entre quatro opções.",
  ],
  [
    "localizar",
    "Clicar no modelo",
    "Você recebe um nome e clica na estrutura no modelo.",
  ],
];
const ABERTOS = new Set(["escrever", "acidentes", "fixacoes"]);

function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const sorteio = (lista) => lista[Math.floor(Math.random() * lista.length)];

const MODO_ROTEIRO = modoRoteiroLigado();

/** Sistemas em que a peça mostrada depende do sexo do modelo (uretra, pele). */
const SO_UM_SEXO = new Set(["urinario", "tegumentar"]);

/** Peças sorteáveis (a uretra e a pele mostradas dependem do sexo do modelo). */
/** Fichas do plano de prova (página "Prova"), para o sistema especial "prova". */
function fichasDaProva() {
  const p = carregarProva();
  return new Set(p?.plano ? fichasDoPlano(p.plano) : []);
}

/** A ficha entra no "sistema" escolhido (um sistema, todos, ou a prova). */
/** O sistema escolhido pode ser "todos", "prova" ou uma lista (vários sistemas misturados). */
const listaDe = (sistema) => (Array.isArray(sistema) ? sistema : [sistema]);
const comProva = (sistema) => listaDe(sistema).includes("prova");

function noSistema(e, sistema, prova) {
  // modo roteiro (código secreto): só o que está no roteiro prático
  if (MODO_ROTEIRO && !estaNoRoteiro(e)) return false;
  if (sistema === "todos") return true;
  const lista = listaDe(sistema);
  if (lista.includes(e.sistema)) return true;
  return Boolean(prova && lista.includes("prova") && (prova.has(e.id) || (e.grupo && prova.has(e.grupo))));
}

function pecasDoSistema(sistema) {
  const sexo = useAtlas.getState().sexo;
  const prova = comProva(sistema) ? fichasDaProva() : null;
  return PECAS.filter(
    (e) =>
      noSistema(e, sistema, prova) &&
      (!e.sexo || e.sexo === sexo || !SO_UM_SEXO.has(e.sistema)),
  );
}

/** Acidentes com ponto no modelo: [{ ficha, acidente }]. */
function acidentesDoSistema(sistema) {
  const saida = [];
  const prova = comProva(sistema) ? fichasDaProva() : null;
  for (const e of ESTRUTURAS) {
    if (!noSistema(e, sistema, prova)) continue;
    if (!e.nos?.length || !MARCADORES[e.id]) continue;
    for (const ac of e.acidentes || []) {
      if (MODO_ROTEIRO && !ACIDENTES_DO_ROTEIRO.has(`${e.id}|${ac.nome}`)) continue;
      if (ac.marcador && MARCADORES[e.id][ac.marcador])
        saida.push({ ficha: e, acidente: ac });
    }
  }
  return saida;
}

/** Fixações musculares com ponto no osso: [{ musculo, f }]. */
function fixacoesDoSistema(sistema) {
  if (!listaDe(sistema).some((x) => ["todos", "esqueletico", "muscular", "prova"].includes(x)))
    return [];
  const prova = comProva(sistema) ? fichasDaProva() : null;
  const saida = [];
  for (const [id, lista] of Object.entries(FIXACOES_3D)) {
    const musculo = ESTRUTURA_POR_ID[id];
    if (!musculo) continue;
    if (MODO_ROTEIRO && !FICHAS_DO_ROTEIRO.has(id)) continue;
    for (const f of lista)
      if (ESTRUTURA_POR_ID[f.osso] && (!prova || prova.has(id) || prova.has(f.osso)))
        saida.push({ musculo, f });
  }
  return saida;
}

function tamanhoDoBanco(sistema, modo) {
  if (modo === "acidentes") return acidentesDoSistema(sistema).length;
  if (modo === "fixacoes") return fixacoesDoSistema(sistema).length;
  return pecasDoSistema(sistema).length;
}

/** Monta as perguntas da rodada. */
function montarPerguntas(sistema, modo, quantidade) {
  if (modo === "acidentes") {
    return embaralhar(acidentesDoSistema(sistema))
      .slice(0, quantidade)
      .map(({ ficha, acidente }) => {
        const porLado = MARCADORES[ficha.id][acidente.marcador];
        const lados = Object.keys(porLado);
        const lado = sorteio(lados);
        return {
          tipo: "acidentes",
          sistema: ficha.sistema,
          alvo: ficha.id,
          lado: lado === "" ? "" : ficha.lados.includes(lado) ? lado : "",
          ladoDoPonto: lado,
          ponto: porLado[lado],
          resposta: acidente.nome,
          explicacao: acidente.desc,
          aceitas: variantes(acidente.nome),
        };
      });
  }
  if (modo === "fixacoes") {
    const todas = fixacoesDoSistema(sistema);
    return embaralhar(todas)
      .slice(0, quantidade)
      .map(({ musculo, f }) => {
        // aceita qualquer músculo com fixação do mesmo tipo no mesmo osso e bem perto
        const vizinhos = todas.filter(
          (x) =>
            x.f.osso === f.osso &&
            x.f.t === f.t &&
            Math.hypot(x.f.p[0] - f.p[0], x.f.p[1] - f.p[1], x.f.p[2] - f.p[2]) < 0.012,
        );
        const nomes = [...new Set(vizinhos.map((x) => x.musculo.id))].map(
          (id) => ESTRUTURA_POR_ID[id],
        );
        return {
          tipo: "fixacoes",
          sistema: "esqueletico",
          alvo: f.osso,
          lado: ESTRUTURA_POR_ID[f.osso].lados.includes(f.lado) ? f.lado : "",
          ponto: f.p,
          origem: f.t === "o",
          musculo: musculo.id,
          resposta: musculo.nome,
          outrosAceitos: nomes.filter((m) => m.id !== musculo.id).map((m) => m.nome),
          aceitas: nomes.flatMap((m) => variantes(m.nome, m.latim)),
        };
      });
  }
  const doSistema = pecasDoSistema(sistema);
  return embaralhar(doSistema)
    .slice(0, quantidade)
    .map((alvo) => {
      const lado = alvo.lados.length ? sorteio(alvo.lados) : "";
      const mesmos = doSistema.filter(
        (e) => e.id !== alvo.id && e.sistema === alvo.sistema,
      );
      return {
        tipo: modo,
        sistema: alvo.sistema,
        alvo: alvo.id,
        lado,
        resposta: alvo.nome,
        aceitas: variantes(alvo.nome, alvo.latim),
        opcoes: embaralhar([alvo, ...embaralhar(mesmos).slice(0, 3)]).map((e) => e.id),
      };
    });
}

/**
 * Simulado de prova prática: estações com estruturas e acidentes do roteiro,
 * misturados como na prova do laboratório (sempre só o roteiro).
 */
function montarProvaPratica(quantidade) {
  const sexo = useAtlas.getState().sexo;
  // com o código secreto: só o roteiro; sem ele, todas as peças do atlas
  const pecas = PECAS.filter(
    (e) =>
      (!MODO_ROTEIRO || estaNoRoteiro(e)) &&
      (!e.sexo || e.sexo === sexo || !SO_UM_SEXO.has(e.sistema)),
  );
  const acidentes = [];
  for (const e of ESTRUTURAS) {
    if (!e.nos?.length || !MARCADORES[e.id]) continue;
    for (const ac of e.acidentes || [])
      if (
        ac.marcador &&
        MARCADORES[e.id][ac.marcador] &&
        (!MODO_ROTEIRO || ACIDENTES_DO_ROTEIRO.has(`${e.id}|${ac.nome}`))
      )
        acidentes.push({ ficha: e, acidente: ac });
  }
  const nAc = Math.min(acidentes.length, Math.round(quantidade * 0.4));
  const estacoes = [
    ...embaralhar(pecas)
      .slice(0, quantidade - nAc)
      .map((alvo) => ({
        tipo: "escrever",
        sistema: alvo.sistema,
        alvo: alvo.id,
        lado: alvo.lados.length ? sorteio(alvo.lados) : "",
        resposta: alvo.nome,
        aceitas: variantes(alvo.nome, alvo.latim),
      })),
    ...embaralhar(acidentes)
      .slice(0, nAc)
      .map(({ ficha, acidente }) => {
        const porLado = MARCADORES[ficha.id][acidente.marcador];
        const lado = sorteio(Object.keys(porLado));
        return {
          tipo: "acidentes",
          sistema: ficha.sistema,
          alvo: ficha.id,
          lado: lado === "" ? "" : ficha.lados.includes(lado) ? lado : "",
          ladoDoPonto: lado,
          ponto: porLado[lado],
          resposta: acidente.nome,
          explicacao: acidente.desc,
          aceitas: variantes(acidente.nome),
        };
      }),
  ];
  return embaralhar(estacoes);
}

/** As 60 estações das provas anteriores, na ordem das provas (botão especial). */
function montarProvasAntigas() {
  const saida = [];
  for (const prova of PROVAS_ANTIGAS)
    prova.estacoes.forEach((st, k) => {
      const ficha = ESTRUTURA_POR_ID[st.ficha];
      if (!ficha) return;
      const base = {
        sistema: ficha.sistema,
        alvo: ficha.id,
        resposta: st.resposta,
        aceitas: variantes(st.resposta, null, st.aceitas || []),
        rotulo: `${prova.nome} · ${k + 1}`,
        sexo: st.sexo || ficha.sexo || null,
      };
      const ac = st.acidente && (ficha.acidentes || []).find((a) => a.nome === st.acidente);
      const porLado = ac?.marcador && MARCADORES[ficha.id]?.[ac.marcador];
      if (porLado) {
        const lados = Object.keys(porLado);
        const lado = st.lado && lados.includes(st.lado) ? st.lado : lados[0];
        saida.push({
          ...base,
          tipo: "acidentes",
          lado: lado === "" ? "" : ficha.lados.includes(lado) ? lado : "",
          ladoDoPonto: lado,
          ponto: porLado[lado],
          explicacao: ac.desc,
        });
      } else {
        // sem ponto no modelo: destaca a peça e diz qual parte dela é pedida
        const desc = st.semPonto && (ficha.acidentes || []).find((a) => a.nome === st.semPonto)?.desc;
        saida.push({
          ...base,
          tipo: "escrever",
          lado: st.lado || (ficha.lados.length ? ficha.lados[0] : ""),
          enunciado: st.semPonto
            ? `Qual parte de “${ficha.nome}” é esta? ${desc ? "Pista: " + desc : ""}`
            : null,
          explicacao: desc || ficha.resumo,
        });
      }
    });
  return saida;
}

export default function Quiz() {
  const [params] = useSearchParams();
  const [temProva] = useState(() => fichasDaProva().size > 0);
  const registrarQuiz = useAtlas((s) => s.registrarQuiz);
  const historico = useAtlas((s) => s.quiz);

  const [config, setConfig] = useState({
    sistema:
      params.get("sistema") === "prova" && temProva
        ? "prova"
        : params.get("sistema") &&
            SISTEMAS_DO_QUIZ.some((s) => s.id === params.get("sistema"))
          ? params.get("sistema")
          : "esqueletico",
    modo: "escrever",
    quantidade: 10,
    tempo: { ...TEMPO_PADRAO, modo: "questao", segundos: 45 },
  });
  const maximo = tamanhoDoBanco(config.sistema, config.modo);
  const [rodada, setRodada] = useState(null);

  // clicar em "Quiz 3D" no menu durante uma rodada volta para a configuração
  const local = useLocation();
  const chaveInicial = useRef(local.key);
  useEffect(() => {
    if (local.key !== chaveInicial.current) {
      chaveInicial.current = local.key;
      setRodada(null);
    }
  }, [local.key]);

  const [pratica, setPratica] = useState({ estacoes: 30, segundos: 60 });

  function comecarPratica() {
    window.scrollTo(0, 0);
    setConfig({
      ...config,
      sistema: "todos",
      semCorrecao: true,
      tempo: { ...config.tempo, modo: "questao", segundos: pratica.segundos },
    });
    setRodada({ perguntas: montarProvaPratica(pratica.estacoes), i: 0, respostas: [] });
  }

  function comecarProvasAntigas() {
    window.scrollTo(0, 0);
    setConfig({
      ...config,
      semCorrecao: true,
      tempo: { ...config.tempo, modo: "questao", segundos: pratica.segundos },
    });
    setRodada({ perguntas: montarProvasAntigas(), i: 0, respostas: [] });
  }

  function comecar(perguntas) {
    window.scrollTo(0, 0);
    if (!perguntas && config.semCorrecao) setConfig({ ...config, semCorrecao: false });
    setRodada({
      perguntas:
        perguntas ||
        montarPerguntas(config.sistema, config.modo, Math.min(config.quantidade, maximo)),
      i: 0,
      respostas: [],
    });
  }

  /* ================= tela de configuração ================= */
  if (!rodada) {
    const modoAtual = MODOS.find((m) => m[0] === config.modo);
    const fixDisponivel = listaDe(config.sistema).some((x) =>
      ["todos", "esqueletico", "muscular", "prova"].includes(x),
    );
    return (
      <main className="pagina">
        <div className="prancha-topo">
          <div className="prancha-num">Prancha III · Avaliação</div>
          <h1>Quiz 3D</h1>
          <p className="mut" style={{ margin: 0 }}>
            Questões abertas direto no modelo: você escreve o nome, sem alternativas para
            chutar. Acentos, maiúsculas e pequenos erros de digitação são tolerados.
          </p>
        </div>

        {modoRoteiroLigado() && (
          <p className="aviso">🎮 <b>Modo roteiro:</b> só estruturas e acidentes do roteiro prático.</p>
        )}

        {MODO_ROTEIRO && (
          <div className="cartao pratica-cartao provas-antigas">
            <div style={{ flex: "1 1 260px" }}>
              <h3 style={{ marginTop: 0 }}>🏆 Provas anteriores · 60 estações</h3>
              <p className="mut peq" style={{ margin: 0 }}>
                As três provas práticas de 2026 juntas (N1 locomotor, Prova 2 vísceras e vasos, N3
                nervoso e genitourinário), na ordem do gabarito. Usa o tempo por estação ao lado.
              </p>
            </div>
            <button className="btn pri" onClick={comecarProvasAntigas}>
              Fazer as 60 questões
            </button>
          </div>
        )}

        <div className="cartao pratica-cartao">
          <div style={{ flex: "1 1 260px" }}>
            <h3 style={{ marginTop: 0 }}>🧪 Simulado da prova prática</h3>
            <p className="mut peq" style={{ margin: 0 }}>
              Como no laboratório: cada estação mostra uma peça ou um acidente
              {MODO_ROTEIRO ? " do roteiro" : ""}, com tempo contado. Sem correção durante a
              prova; o gabarito vem no fim.
            </p>
          </div>
          <label className="peq">
            Estações
            <select
              value={pratica.estacoes}
              onChange={(e) => setPratica({ ...pratica, estacoes: +e.target.value })}
            >
              {[10, 20, 30, 40, 50].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className="peq">
            Tempo por estação
            <select
              value={pratica.segundos}
              onChange={(e) => setPratica({ ...pratica, segundos: +e.target.value })}
            >
              {[30, 45, 60, 90, 120].map((n) => (
                <option key={n} value={n}>
                  {n} s
                </option>
              ))}
            </select>
          </label>
          <button className="btn pri" onClick={comecarPratica}>
            Começar simulado
          </button>
        </div>

        <div className="grade g2">
          <div className="cartao">
            <h3>Tipo de questão</h3>
            <div className="chips">
              {MODOS.map(([id, nome]) => {
                const desabilitado = id === "fixacoes" && !fixDisponivel;
                return (
                  <button
                    key={id}
                    className={"chip" + (config.modo === id ? " on" : "")}
                    disabled={desabilitado}
                    title={
                      desabilitado ? "Disponível com Esquelético, Muscular ou Todos" : ""
                    }
                    onClick={() => setConfig({ ...config, modo: id })}
                  >
                    {ABERTOS.has(id) ? "✎ " : ""}
                    {nome}
                  </button>
                );
              })}
            </div>
            <p className="peq mut" style={{ marginTop: 8 }}>
              {modoAtual[2]} {ABERTOS.has(config.modo) ? "(questão aberta)" : ""}
            </p>

            <h3 style={{ marginTop: 18 }}>Sistema</h3>
            <div className="chips">
              {[
                {
                  id: "todos",
                  nome: "Todos os sistemas",
                  cor: "linear-gradient(90deg,#e8dcc4,#a8382f,#e3c16f,#c0392b)",
                },
                ...(temProva
                  ? [{ id: "prova", nome: "★ Minha prova", cor: "var(--acento)" }]
                  : []),
                ...SISTEMAS_DO_QUIZ,
              ].map((s) => (
                <button
                  key={s.id}
                  className={
                    "chip" +
                    (config.sistema === s.id ||
                    (Array.isArray(config.sistema) && config.sistema.includes(s.id))
                      ? " on"
                      : "")
                  }
                  aria-pressed={
                    config.sistema === s.id ||
                    (Array.isArray(config.sistema) && config.sistema.includes(s.id))
                  }
                  onClick={() => {
                    // "Todos" é único; os outros podem ser marcados juntos
                    let novo;
                    if (s.id === "todos") novo = "todos";
                    else {
                      const atual = config.sistema === "todos" ? [] : listaDe(config.sistema);
                      novo = atual.includes(s.id)
                        ? atual.filter((x) => x !== s.id)
                        : [...atual, s.id];
                      if (!novo.length) novo = "todos";
                    }
                    const fix = listaDe(novo).some((x) =>
                      ["todos", "esqueletico", "muscular", "prova"].includes(x),
                    );
                    setConfig({
                      ...config,
                      sistema: novo,
                      modo: config.modo === "fixacoes" && !fix ? "escrever" : config.modo,
                    });
                  }}
                >
                  <span className="amostra" style={{ background: s.cor }} />
                  {s.nome}
                </button>
              ))}
            </div>
            <p className="peq mut" style={{ marginTop: 6 }}>
              Toque em vários sistemas para misturar. {maximo} questões possíveis com esta
              combinação.
            </p>

            <h3 style={{ marginTop: 18 }}>Número de questões</h3>
            <SeletorQuantidade
              valor={Math.min(config.quantidade, maximo)}
              maximo={maximo}
              onChange={(quantidade) => setConfig({ ...config, quantidade })}
            />

            <h3 style={{ marginTop: 18 }}>Tempo</h3>
            <SeletorTempo
              valor={config.tempo}
              quantidade={Math.min(config.quantidade, maximo)}
              onChange={(tempo) => setConfig({ ...config, tempo })}
            />

            <button
              className="btn pri"
              style={{ marginTop: 20, width: "100%" }}
              disabled={!maximo}
              onClick={() => comecar()}
            >
              Começar
            </button>
          </div>

          <div className="cartao">
            <h3>Seu desempenho</h3>
            {Object.keys(historico).length ? (
              [
                { id: "todos", nome: "Todos os sistemas" },
                { id: "prova", nome: "Minha prova" },
                { id: "varios", nome: "Vários sistemas" },
                ...SISTEMAS_DO_QUIZ,
              ]
                .filter((s) => historico[s.id])
                .map((s) => {
                  const h = historico[s.id];
                  return (
                    <div key={s.id} style={{ margin: "10px 0" }}>
                      <div className="linha peq">
                        <b>{s.nome}</b>
                        <span className="esp" />
                        <span className="mut">
                          {Math.round((h.acertos / h.total) * 100)}% geral · melhor{" "}
                          {Math.round(h.melhor * 100)}%
                        </span>
                      </div>
                      <div className="barra">
                        <i style={{ width: `${(h.acertos / h.total) * 100}%` }} />
                      </div>
                    </div>
                  );
                })
            ) : (
              <p className="mut">
                Ainda não há respostas. O placar fica salvo neste navegador.
              </p>
            )}
            <h3 style={{ marginTop: 18 }}>Como a resposta é corrigida</h3>
            <ul className="peq mut" style={{ paddingLeft: 18, margin: 0 }}>
              <li>Acentos, maiúsculas e artigos não importam.</li>
              <li>
                “Músculo”, “osso”, “nervo” no começo são opcionais: “bíceps braquial”
                vale.
              </li>
              <li>Vale o nome em latim e o nome alternativo entre parênteses.</li>
              <li>Erros pequenos de digitação são aceitos, com aviso da grafia certa.</li>
              <li>
                Se você escreveu um sinônimo válido que não foi aceito, use “Considerar
                correta”.
              </li>
              <li>
                A dica mostra a inicial de cada palavra; acerto com dica vale meio ponto.
              </li>
            </ul>
          </div>
        </div>
      </main>
    );
  }

  return (
    <Rodada
      config={config}
      rodada={rodada}
      setRodada={setRodada}
      aoTerminar={(pontos, total) =>
        registrarQuiz(
          listaDe(config.sistema).length === 1 ? listaDe(config.sistema)[0] : "varios",
          pontos,
          total,
        )
      }
      aoRecomecar={() => comecar()}
      aoRefazerErros={(perguntas) => comecar(perguntas)}
      aoSair={() => setRodada(null)}
    />
  );
}

/* ================= rodada em andamento ================= */

const valor = (r) => (r?.certo ? (r.dica ? 0.5 : 1) : 0);

function Rodada({
  config,
  rodada,
  setRodada,
  aoTerminar,
  aoRecomecar,
  aoRefazerErros,
  aoSair,
}) {
  const [errouClique, setErrouClique] = useState(null);
  const [texto, setTexto] = useState("");
  const [usouDica, setUsouDica] = useState(false);
  const campo = useRef(null);
  const fim = rodada.i >= rodada.perguntas.length;
  const p = rodada.perguntas[rodada.i];
  const respondida = rodada.respostas.length > rodada.i;
  const resposta = rodada.respostas[rodada.i];
  const aberta = p && ABERTOS.has(p.tipo);

  const selecionada = useMemo(() => (p ? { id: p.alvo, lado: p.lado } : null), [p]);
  const foco = useMemo(
    () =>
      // contexto em volta: peças pequenas (falanges, ossículos) não enchem a tela
      p && p.tipo !== "localizar"
        ? {
            id: p.alvo,
            lado: p.lado,
            t: rodada.i,
            raioMinimo: p.tipo === "fixacoes" ? 0.12 : 0.08,
          }
        : null,
    [p, rodada.i],
  );
  // só o entorno da peça é desenhado (até 25 cm): muito mais leve em
  // notebooks modestos; no "clicar no modelo" o sistema inteiro fica visível
  const vizinhanca = useMemo(
    () => (p && p.tipo !== "localizar" ? { id: p.alvo, lado: p.lado, raio: 0.25 } : null),
    [p],
  );
  const pontos = useMemo(() => {
    if (!p?.ponto) return null;
    if (p.tipo === "acidentes")
      return [{ p: p.ponto, texto: respondida ? p.resposta : "?" }];
    const rotulo = p.origem ? "Origem" : "Inserção";
    return [
      {
        p: p.ponto,
        texto: respondida ? `${rotulo}: ${p.resposta}` : `${rotulo} de qual músculo?`,
      },
    ];
  }, [p, respondida]);
  const selMusculo = useMemo(
    () => (p?.tipo === "fixacoes" && respondida ? { id: p.musculo, lado: p.lado } : null),
    [p, respondida],
  );

  // tempo personalizado: por questão (conta como errada) ou total (encerra a rodada)
  const t = config.tempo;
  const segundosQuestao = t.modo === "questao" ? t.segundos : 0;
  const segundosTotal = t.modo === "total" ? t.minutos * 60 : 0;
  const restanteQuestao = useContagem(
    fim ? 0 : segundosQuestao,
    rodada.i,
    () => !respondida && responder({ certo: false, escolha: texto || null, tempo: true }),
    respondida,
  );
  const restanteTotal = useContagem(fim ? 0 : segundosTotal, "total", () =>
    encerrarPorTempo(),
  );

  function encerrarPorTempo() {
    const respostas = rodada.perguntas.map(
      (_, i) => rodada.respostas[i] || { certo: false, escolha: null, tempo: true },
    );
    setRodada({ ...rodada, respostas, i: rodada.perguntas.length });
    aoTerminar(
      respostas.reduce((s, r) => s + valor(r), 0),
      respostas.length,
    );
  }

  function responder(r) {
    const respostas = [...rodada.respostas, r];
    if (config.semCorrecao) {
      // simulado prático: sem mostrar a correção, vai direto para a próxima estação
      setTexto("");
      setUsouDica(false);
      setRodada({ ...rodada, respostas, i: rodada.i + 1 });
      setTimeout(() => campo.current?.focus({ preventScroll: true }), 50);
    } else setRodada({ ...rodada, respostas });
    if (respostas.length === rodada.perguntas.length) {
      aoTerminar(
        respostas.reduce((s, x) => s + valor(x), 0),
        respostas.length,
      );
    }
  }

  function enviarTexto(e) {
    e?.preventDefault();
    if (respondida || !texto.trim()) return;
    const c = conferir(texto, p.aceitas);
    responder({
      certo: c.certo,
      exato: c.exato,
      escolha: texto.trim(),
      dica: usouDica,
      aceitaComo: c.alvo,
    });
  }

  function considerarCorreta() {
    const respostas = [...rodada.respostas];
    respostas[rodada.i] = { ...respostas[rodada.i], certo: true, manual: true };
    setRodada({ ...rodada, respostas });
  }

  function aoClicarNoModelo(dados) {
    if (p.tipo !== "localizar" || respondida || !dados) return;
    const certo = dados.id === p.alvo;
    setErrouClique(certo ? null : dados.id);
    responder({ certo, escolha: dados.id });
  }

  function proxima() {
    setErrouClique(null);
    setTexto("");
    setUsouDica(false);
    setRodada({ ...rodada, i: rodada.i + 1 });
    setTimeout(() => campo.current?.focus({ preventScroll: true }), 50);
  }

  /* ---------- resultado final ---------- */
  if (fim) {
    const pontosTot = rodada.respostas.reduce((s, r) => s + valor(r), 0);
    const total = rodada.perguntas.length;
    const erradas = rodada.perguntas
      .map((q, i) => ({ q, r: rodada.respostas[i] }))
      .filter(({ r }) => !r?.certo);
    return (
      <main className="pagina">
        <div className="prancha-topo">
          <div className="prancha-num">Resultado</div>
          <h1>Quiz concluído</h1>
        </div>
        <div className="grade g2">
          <div className="cartao">
            <div className="placar">
              {String(pontosTot).replace(".", ",")}/{total}
            </div>
            <p className="mut">
              {Math.round((pontosTot / total) * 100)}% de aproveitamento
            </p>
            <div className="linha" style={{ flexWrap: "wrap" }}>
              <button className="btn pri" onClick={aoRecomecar}>
                Nova rodada
              </button>
              {erradas.length > 0 && (
                <button
                  className="btn"
                  onClick={() => aoRefazerErros(embaralhar(erradas.map((x) => x.q)))}
                >
                  Refazer as {erradas.length} erradas
                </button>
              )}
              <button className="btn" onClick={aoSair}>
                Mudar configuração
              </button>
            </div>
          </div>
          <div className="cartao">
            {config.semCorrecao && (
              <>
                <h3>Gabarito das estações</h3>
                <ol className="quiz-revisar gabarito">
                  {rodada.perguntas.map((q, k) => {
                    const r = rodada.respostas[k];
                    return (
                      <li key={k} className={r?.certo ? "certo" : "errado"}>
                        {r?.certo ? "✓" : "✗"}{" "}
                        {q.rotulo && <small className="mut">{q.rotulo} · </small>}
                        <Link to={`/estrutura/${q.alvo}`}>{q.resposta}</Link>
                        {q.tipo === "acidentes" && (
                          <span className="mut"> · em {ESTRUTURA_POR_ID[q.alvo].nome}</span>
                        )}
                        {!r?.certo && (
                          <div className="peq mut">
                            {r?.escolha ? `Você escreveu: “${r.escolha}”` : "Sem resposta (tempo esgotado)"}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </>
            )}
            <h3>Para revisar</h3>
            {erradas.length ? (
              <ul className="quiz-revisar">
                {erradas.map(({ q, r }, k) => (
                  <li key={k}>
                    <Link to={`/estrutura/${q.tipo === "fixacoes" ? q.musculo : q.alvo}`}>
                      {q.resposta}
                    </Link>
                    {q.tipo === "acidentes" && (
                      <span className="mut"> · em {ESTRUTURA_POR_ID[q.alvo].nome}</span>
                    )}
                    {q.tipo === "fixacoes" && (
                      <span className="mut">
                        {" "}
                        · {q.origem ? "origem" : "inserção"} em{" "}
                        {ESTRUTURA_POR_ID[q.alvo].nome}
                      </span>
                    )}
                    {r?.escolha && ABERTOS.has(q.tipo) && (
                      <div className="peq mut">Você escreveu: “{r.escolha}”</div>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mut">Nenhum erro. Excelente!</p>
            )}
          </div>
        </div>
      </main>
    );
  }

  const alvo = ESTRUTURA_POR_ID[p.alvo];
  const mostrarAlvo = p.tipo !== "localizar" || respondida;
  const acertos = rodada.respostas.reduce((s, r) => s + valor(r), 0);

  let pergunta = p.enunciado || "Qual é a estrutura destacada?";
  if (p.tipo === "acidentes")
    pergunta = `Qual acidente ou parte está marcado com “?” em: ${alvo.nome}?`;
  if (p.tipo === "fixacoes")
    pergunta = `Qual músculo tem ${p.origem ? "origem" : "inserção"} no ponto marcado em: ${alvo.nome}?`;

  return (
    <main className="pagina">
      <div className="linha" style={{ marginBottom: 12 }}>
        <button className="btn sm ghost" onClick={aoSair}>
          ← Sair
        </button>
        <b>
          {config.semCorrecao ? "Estação" : "Questão"} {rodada.i + 1} de {rodada.perguntas.length}
        </b>
        <span className="esp" />
        <Relogio restante={restanteTotal} total={segundosTotal} />
        <Relogio restante={respondida ? null : restanteQuestao} total={segundosQuestao} />
        {!config.semCorrecao && (
          <span className="peq mut">{String(acertos).replace(".", ",")} pontos</span>
        )}
      </div>
      <div className="barra" style={{ marginBottom: 16 }}>
        <i style={{ width: `${(rodada.i / rodada.perguntas.length) * 100}%` }} />
      </div>

      <div className="quiz">
        <figure className="quiz-figura" style={{ margin: 0 }}>
          <Cena foco={foco} aoSelecionar={aoClicarNoModelo}>
            <SistemaModelo
              sistema={p.sistema}
              sexo={p.sexo || null}
              selecionada={mostrarAlvo ? selecionada : null}
              destaques={
                errouClique
                  ? ESTRUTURA_POR_ID[errouClique].lados.length
                    ? ESTRUTURA_POR_ID[errouClique].lados.map(
                        (l) => `${errouClique}__${l}`,
                      )
                    : [errouClique]
                  : []
              }
              raioX={mostrarAlvo}
              realceForte
              vizinhanca={vizinhanca}
              rotulos={respondida || Boolean(pontos)}
              pontosQuiz={pontos}
            />
            {p.tipo === "fixacoes" && respondida && (
              <SistemaModelo
                sistema="muscular"
                selecionada={selMusculo}
                realceForte
                raioX
                opacidade={0.9}
              />
            )}
            {p.sistema !== "esqueletico" && (
              <SistemaModelo sistema="esqueletico" opacidade={0.12} />
            )}
          </Cena>
          <Carregando />
        </figure>

        <div>
          {aberta && (
            <>
              <h2 style={{ marginBottom: 4 }}>{pergunta}</h2>
              {p.lado && p.tipo === "escrever" && (
                <p className="mut">Lado {nomeDoLado(p.lado)} do corpo.</p>
              )}
              <form onSubmit={enviarTexto} className="quiz-aberta">
                <input
                  ref={campo}
                  type="text"
                  value={texto}
                  disabled={respondida}
                  placeholder="Digite sua resposta…"
                  aria-label="Sua resposta"
                  autoComplete="off"
                  spellCheck={false}
                  onChange={(e) => setTexto(e.target.value)}
                />
                <button
                  className="btn pri"
                  type="submit"
                  disabled={respondida || !texto.trim()}
                >
                  Responder
                </button>
              </form>
              {!respondida && (
                <div className="linha" style={{ marginTop: 8 }}>
                  <button
                    className="btn sm"
                    type="button"
                    onClick={() => setUsouDica(true)}
                    disabled={usouDica}
                  >
                    {usouDica ? "Dica:" : "Dica (vale ½ ponto)"}
                  </button>
                  {usouDica && <code className="quiz-dica">{dica(p.resposta)}</code>}
                  <span className="esp" />
                  <button
                    className="btn sm ghost"
                    type="button"
                    onClick={() => responder({ certo: false, escolha: null })}
                  >
                    Não sei
                  </button>
                </div>
              )}
            </>
          )}

          {p.tipo === "identificar" && (
            <>
              <h2>Qual é a estrutura destacada?</h2>
              {p.lado && <p className="mut">Lado {nomeDoLado(p.lado)} do corpo.</p>}
              <div className="opcoes">
                {p.opcoes.map((id) => {
                  let classe = "opcao";
                  if (respondida && id === p.alvo) classe += " certa";
                  else if (respondida && id === resposta.escolha) classe += " errada";
                  return (
                    <button
                      key={id}
                      className={classe}
                      disabled={respondida}
                      onClick={() => responder({ certo: id === p.alvo, escolha: id })}
                    >
                      {ESTRUTURA_POR_ID[id].nome}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {p.tipo === "localizar" && (
            <>
              <h2>Clique no modelo:</h2>
              <p
                style={{ fontFamily: "var(--serif)", fontSize: 28, margin: "4px 0 12px" }}
              >
                {alvo.nome}
              </p>
              <p className="peq mut">
                Gire, aproxime e clique. Estruturas profundas podem exigir girar o modelo.
              </p>
              {!respondida && (
                <button
                  className="btn sm"
                  onClick={() => responder({ certo: false, escolha: null })}
                >
                  Não sei / pular
                </button>
              )}
            </>
          )}

          {respondida && (
            <div style={{ marginTop: 16 }}>
              <div className={"retorno " + (resposta.certo ? "ok" : "erro")}>
                {resposta.certo
                  ? resposta.manual
                    ? `Considerada correta. Nome no atlas: ${p.resposta}.`
                    : resposta.exato === false
                      ? `Correto, com pequeno erro de grafia. Escreve-se: ${resposta.aceitaComo || p.resposta}.`
                      : `Correto!${resposta.dica ? " (com dica: ½ ponto)" : ""}`
                  : resposta.tempo
                    ? `Tempo esgotado. Resposta: ${p.resposta}.`
                    : p.tipo === "localizar" && resposta.escolha
                      ? `Você clicou em: ${ESTRUTURA_POR_ID[resposta.escolha].nome} (em azul). A correta está em laranja.`
                      : `Resposta: ${p.resposta}.`}
              </div>
              {aberta && !resposta.certo && resposta.escolha && (
                <p className="peq" style={{ marginTop: 8 }}>
                  Você escreveu: “{resposta.escolha}”.{" "}
                  <button className="btn sm ghost" onClick={considerarCorreta}>
                    Considerar correta
                  </button>
                </p>
              )}
              {p.tipo === "fixacoes" && p.outrosAceitos.length > 0 && (
                <p className="peq mut">
                  Também aceitos neste ponto: {p.outrosAceitos.join(", ")}.
                </p>
              )}
              <p className="peq" style={{ marginTop: 10 }}>
                {p.tipo === "acidentes"
                  ? p.explicacao
                  : p.tipo === "fixacoes"
                    ? ESTRUTURA_POR_ID[p.musculo].resumo
                    : alvo.resumo}
              </p>
              <div className="linha">
                <button
                  className="btn pri"
                  onClick={proxima}
                  ref={(b) => b?.focus({ preventScroll: true })}
                >
                  {rodada.i + 1 < rodada.perguntas.length ? "Próxima" : "Ver resultado"}
                </button>
                <Link
                  className="btn sm ghost"
                  to={`/estrutura/${p.tipo === "fixacoes" ? p.musculo : alvo.id}`}
                >
                  Ver ficha
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
