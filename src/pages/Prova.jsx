// Preparar para a prova: o estudante envia o material do semestre (PDFs e
// imagens, quantos quiser), a página reconhece as estruturas, a IA aponta o
// que tem mais chance de cair e completa com o que costuma vir junto, e o
// banco de questões e o Quiz 3D treinam exatamente esse conteúdo.

import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ESTRUTURA_POR_ID } from "../data/estruturas";
import { SISTEMAS, SISTEMA_POR_ID } from "../data/sistemas";
import QUESTOES_POR_FICHA from "../data/questoes-por-ficha.json";
import { lerPdf, prepararImagem, emPedacos } from "../lib/prova/extrair";
import { reconhecer, idDoNome, vizinhos } from "../lib/prova/catalogo";
import {
  obterIA,
  limiteDeImagens,
  lerImagens,
  resumirPedaco,
  sintetizar,
} from "../lib/prova/ia";
import {
  carregarProva,
  salvarProva,
  apagarProva,
  novaAnalise,
  montarPlano,
  selecionarQuestoes,
  questoesNoPlano,
} from "../lib/prova/plano";
import { normalizar } from "../lib/respostas";
import { modoRoteiroLigado } from "../lib/modoRoteiro";
import { planoDoRoteiro } from "../lib/roteiroFichas";

const MAX_CHAMADAS_TEXTO = 40;
const MAX_IMAGENS = 80;
const NOME_CHANCE = { alta: "Alta chance", media: "Média chance", baixa: "Pode cair" };

function tamanhoLegivel(b) {
  return b > 1e6 ? (b / 1e6).toFixed(1) + " MB" : Math.round(b / 1e3) + " kB";
}

function somarContagem(analise, mapa, fator = 1) {
  for (const [id, r] of mapa) {
    analise.contagem[id] = (analise.contagem[id] || 0) + r.pontos * fator;
    const [termo] = [...r.termos.entries()].sort((a, b) => b[1] - a[1])[0] || [];
    if (termo) analise.termos[id] = termo;
  }
}

function somarTema(analise, nome, enfase) {
  const k = normalizar(nome);
  if (!k) return;
  const t = analise.temas[k] || { nome, enfase: 0, vezes: 0 };
  t.enfase = Math.max(t.enfase, Math.min(3, Math.max(1, Number(enfase) || 1)));
  t.vezes += 1;
  analise.temas[k] = t;
}

function somarNomes(analise, nomes, peso) {
  for (const nome of nomes || []) {
    const id = idDoNome(String(nome));
    if (id) analise.contagem[id] = (analise.contagem[id] || 0) + peso;
  }
}

export default function Prova() {
  const navegar = useNavigate();
  const salvo = useMemo(() => carregarProva(), []);
  const [analise, setAnalise] = useState(() => salvo?.analise || novaAnalise());
  const [plano, setPlano] = useState(() => salvo?.plano || null);
  const [fila, setFila] = useState([]);
  const [estado, setEstado] = useState(null); // { texto, progresso }
  const [aviso, setAviso] = useState("");
  const [ia, setIa] = useState(undefined); // undefined: verificando; null: indisponível
  const [arrastando, setArrastando] = useState(false);
  const [filtro, setFiltro] = useState(
    new Set(["alta", "media", "baixa", "complemento"]),
  );
  const [nQuestoes, setNQuestoes] = useState(30);
  const [comComplementos, setComComplementos] = useState(true);
  const cancelar = useRef(null);
  const entrada = useRef(null);

  useEffect(() => {
    let vivo = true;
    // a IA é uma função: guardada com () => s para o React não a chamar como atualizador
    obterIA().then((s) => vivo && setIa(() => s));
    return () => {
      vivo = false;
    };
  }, []);

  function adicionar(lista) {
    const novos = [...lista].filter(
      (f) =>
        f.type === "application/pdf" ||
        /\.pdf$/i.test(f.name) ||
        f.type.startsWith("image/"),
    );
    if (novos.length < lista.length)
      setAviso("Alguns arquivos foram ignorados: só PDF e imagens.");
    setFila((f) => [...f, ...novos]);
  }

  async function analisar() {
    if (!fila.length && !plano) return;
    const controle = new AbortController();
    cancelar.current = controle;
    const sinal = controle.signal;
    const a = structuredClone(analise);
    const textos = [];
    const imagens = [];
    setAviso("");
    try {
      // 1. extração local
      for (let i = 0; i < fila.length; i++) {
        if (sinal.aborted) throw new Error("cancelado");
        const f = fila[i];
        const rotulo = `Lendo ${f.name} (${i + 1}/${fila.length})`;
        setEstado({ texto: rotulo, progresso: i / fila.length / 3 });
        if (f.type.startsWith("image/")) {
          imagens.push({ origem: f.name, blob: await prepararImagem(f) });
          a.arquivos.push({
            nome: f.name,
            tamanho: f.size,
            tipo: "imagem",
            paginas: 1,
            imagens: 1,
          });
          continue;
        }
        const { paginas, imagens: imgs } = await lerPdf(
          f,
          (n, total) =>
            setEstado({
              texto: `${rotulo}: página ${n} de ${total}`,
              progresso: (i + n / total) / fila.length / 3,
            }),
          sinal,
        );
        const texto = paginas.map((p) => p.texto).join("\n");
        somarContagem(a, reconhecer(texto));
        textos.push(texto);
        for (const im of imgs)
          imagens.push({ origem: `${f.name} p.${im.n}`, blob: im.blob });
        a.arquivos.push({
          nome: f.name,
          tamanho: f.size,
          tipo: "pdf",
          paginas: paginas.length,
          imagens: imgs.length,
        });
      }

      // 2. IA (se houver): trechos de texto, imagens e síntese
      let resultadoIA = null;
      const sample = ia;
      if (sample) {
        const tudo = textos.join("\n\n");
        const tamanho = Math.max(12000, Math.ceil(tudo.length / MAX_CHAMADAS_TEXTO));
        const pedacos = tudo.trim() ? emPedacos(tudo, tamanho) : [];
        let usadas = imagens;
        if (imagens.length > MAX_IMAGENS) {
          // amostra espaçada: cobre o material inteiro sem estourar o limite
          const passo = imagens.length / MAX_IMAGENS;
          usadas = Array.from(
            { length: MAX_IMAGENS },
            (_, k) => imagens[Math.floor(k * passo)],
          );
          setAviso(
            `Havia ${imagens.length} páginas em imagem; a IA leu ${MAX_IMAGENS} espaçadas. ` +
              "O texto de todos os PDFs foi lido inteiro.",
          );
        }
        const porLote = (await limiteDeImagens(sample)) || 0;
        const lotes = [];
        if (porLote)
          for (let k = 0; k < usadas.length; k += porLote)
            lotes.push(usadas.slice(k, k + porLote));
        const totalPassos = pedacos.length + lotes.length + 1;
        let passo = 0;
        const andar = (texto) => {
          passo++;
          setEstado({ texto, progresso: 1 / 3 + (passo / totalPassos) * (2 / 3) });
        };
        for (const [k, p] of pedacos.entries()) {
          if (sinal.aborted) throw new Error("cancelado");
          andar(`IA lendo o texto (${k + 1}/${pedacos.length})`);
          const r = await resumirPedaco(sample, p, sinal);
          for (const t of r?.temas || []) somarTema(a, t.nome, t.enfase);
          somarNomes(a, r?.estruturas, 1);
          for (const pista of r?.pistas || [])
            if (a.pistas.length < 60) a.pistas.push(String(pista));
        }
        for (const [k, lote] of lotes.entries()) {
          if (sinal.aborted) throw new Error("cancelado");
          andar(`IA olhando as imagens (${k + 1}/${lotes.length})`);
          const r = await lerImagens(
            sample,
            lote.map((x) => x.blob),
            sinal,
          );
          somarNomes(a, r?.estruturas, 1.5);
          for (const t of r?.temas || []) somarTema(a, t, 2);
          if (r?.texto) somarContagem(a, reconhecer(String(r.texto)), 0.5);
        }
        andar("IA montando o plano da prova");
        const citadas = Object.entries(a.contagem)
          .filter(([id]) => ESTRUTURA_POR_ID[id])
          .sort((x, y) => y[1] - x[1])
          .slice(0, 120);
        const idsCitadas = citadas.map(([id]) => id);
        resultadoIA = await sintetizar(
          sample,
          {
            observacoes: a.observacoes,
            temas: Object.values(a.temas)
              .sort((x, y) => y.enfase * y.vezes - x.enfase * x.vezes)
              .slice(0, 40),
            pistas: [...new Set(a.pistas)].slice(0, 30),
            citadas: citadas.map(([id, v]) => ({
              id,
              nome: ESTRUTURA_POR_ID[id].nome,
              vezes: Math.round(v),
            })),
            candidatas: vizinhos(idsCitadas.slice(0, 60), 120).map((id) => ({
              id,
              nome: ESTRUTURA_POR_ID[id].nome,
            })),
          },
          sinal,
        );
      }

      const novo = montarPlano(a, resultadoIA);
      setAnalise(a);
      setPlano(novo);
      setFila([]);
      salvarProva({ analise: a, plano: novo });
      if (!sample)
        setAviso(
          (aviso ? aviso + " " : "") +
            "A IA não está disponível aqui, então o plano foi feito pela frequência das estruturas no material.",
        );
    } catch (e) {
      if (e?.message === "cancelado" || e?.name === "AbortError")
        setAviso("Análise cancelada.");
      else if (e?.code === "not_granted") {
        setIa(null);
        setAviso(
          "A IA não foi autorizada. Clique em Analisar de novo para usar só a análise local.",
        );
      } else setAviso("Algo deu errado: " + (e?.message || e) + ". Tente de novo.");
    } finally {
      setEstado(null);
      cancelar.current = null;
    }
  }

  function apagar() {
    apagarProva();
    setAnalise(novaAnalise());
    setPlano(null);
    setFila([]);
    setAviso("");
  }

  function treinar() {
    const ids = selecionarQuestoes(plano, {
      n: nQuestoes,
      complementos: comComplementos,
    });
    if (!ids.length) return setAviso("Não há questões do banco para essas estruturas.");
    navegar(`/questoes?ids=${ids.join(",")}&rotulo=${encodeURIComponent("Minha prova")}`);
  }

  const itensVisiveis = (plano?.itens || []).filter((i) =>
    filtro.has(i.origem === "complemento" ? "complemento" : i.chance),
  );
  const porSistema = SISTEMAS.map((s) => ({
    sistema: s,
    itens: itensVisiveis.filter((i) => ESTRUTURA_POR_ID[i.id]?.sistema === s.id),
  })).filter((g) => g.itens.length);
  const totalPaginas = analise.arquivos.reduce((s, f) => s + (f.paginas || 0), 0);
  const ocupado = !!estado;

  return (
    <main className="pagina prova">
      <div className="prancha-topo">
        <div className="prancha-num">Prancha IV · Estudo dirigido</div>
        <h1>Preparar para a prova</h1>
        <p className="mut" style={{ margin: 0 }}>
          Envie o material do semestre (PDFs de aula, slides, fotos do caderno ou de
          peças). A página reconhece as estruturas, a IA aponta o que tem mais chance de
          cair, completa com o que costuma vir junto e monta o treino com o banco de
          questões e o Quiz 3D.
        </p>
      </div>

      {modoRoteiroLigado() && (
        <div className="cartao" style={{ marginBottom: 16 }}>
          <div className="linha">
            <div style={{ flex: 1, minWidth: 220 }}>
              <b>📋 Prova prática de Anatomia Humana Básica</b>
              <p className="mut peq" style={{ margin: "4px 0 0" }}>
                Monte o plano direto com o roteiro do laboratório, sem enviar arquivos.
                Depois treine pelo banco de questões ou pelo Quiz 3D, opção “Minha prova”.
              </p>
            </div>
            <button
              className="btn pri"
              onClick={() => {
                const novo = planoDoRoteiro();
                setPlano(novo);
                salvarProva({ analise, plano: novo });
                setAviso("Plano montado com o roteiro prático.");
              }}
            >
              Usar o roteiro como plano
            </button>
          </div>
        </div>
      )}

      <div className="grade g2">
        <div className="cartao">
          <h3>Material</h3>
          <div
            className={"prova-soltar" + (arrastando ? " on" : "")}
            onDragOver={(e) => {
              e.preventDefault();
              setArrastando(true);
            }}
            onDragLeave={() => setArrastando(false)}
            onDrop={(e) => {
              e.preventDefault();
              setArrastando(false);
              adicionar(e.dataTransfer.files);
            }}
            onClick={() => entrada.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && entrada.current?.click()}
          >
            <b>Arraste PDFs e imagens aqui</b>
            <span className="peq mut">
              ou clique para escolher (sem limite de quantidade)
            </span>
            <input
              ref={entrada}
              type="file"
              accept="application/pdf,image/*"
              multiple
              hidden
              onChange={(e) => {
                adicionar(e.target.files);
                e.target.value = "";
              }}
            />
          </div>
          {fila.length > 0 && (
            <ul className="prova-arquivos">
              {fila.map((f, i) => (
                <li key={f.name + i}>
                  <span>{f.type.startsWith("image/") ? "🖼" : "📄"}</span> {f.name}
                  <span className="peq mut"> · {tamanhoLegivel(f.size)}</span>
                  <button
                    className="btn sm ghost"
                    disabled={ocupado}
                    onClick={() => setFila((x) => x.filter((_, k) => k !== i))}
                    aria-label={"Tirar " + f.name}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
          <label className="peq" style={{ display: "block", marginTop: 10 }}>
            O que você sabe da prova (opcional)
            <textarea
              rows={2}
              placeholder="Ex.: prova prática de membro inferior e pelve; o professor cobra inervação e irrigação."
              value={analise.observacoes}
              onChange={(e) => setAnalise((a) => ({ ...a, observacoes: e.target.value }))}
              disabled={ocupado}
            />
          </label>
          <div className="linha" style={{ gap: 8, marginTop: 10, flexWrap: "wrap" }}>
            {!ocupado ? (
              <button
                className="btn pri"
                disabled={!fila.length && !plano}
                onClick={analisar}
              >
                {plano && !fila.length
                  ? "Refazer o plano"
                  : plano
                    ? "Somar ao plano"
                    : "Analisar"}
              </button>
            ) : (
              <button className="btn" onClick={() => cancelar.current?.abort()}>
                Cancelar
              </button>
            )}
            {plano && !ocupado && (
              <button className="btn ghost" onClick={apagar}>
                Apagar plano e material
              </button>
            )}
          </div>
          {estado && (
            <div className="prova-progresso" aria-live="polite">
              <div className="barra">
                <div style={{ width: `${Math.round(estado.progresso * 100)}%` }} />
              </div>
              <span className="peq">{estado.texto}</span>
            </div>
          )}
          {aviso && <p className="peq prova-aviso">{aviso}</p>}
          <p className="peq mut" style={{ marginTop: 10 }}>
            {ia === undefined
              ? "Verificando a IA…"
              : ia
                ? "IA disponível. Os arquivos ficam no seu navegador; só o texto extraído e as páginas em imagem são enviados ao Claude para análise."
                : "IA indisponível nesta visualização: a análise usa só o reconhecimento local das estruturas."}
          </p>
          {analise.arquivos.length > 0 && (
            <p className="peq mut">
              Já analisados: {analise.arquivos.length} arquivo(s), {totalPaginas}{" "}
              página(s).
            </p>
          )}
        </div>

        <div className="cartao">
          <h3>Treinar</h3>
          {plano ? (
            <>
              <p className="peq mut">
                {plano.itens.length} estruturas no plano · {questoesNoPlano(plano)}{" "}
                questões do banco cobrem esse conteúdo.
              </p>
              <label className="peq" style={{ display: "block" }}>
                Questões na sessão: <b>{nQuestoes}</b>
                <input
                  type="range"
                  min="10"
                  max="120"
                  step="5"
                  value={nQuestoes}
                  onChange={(e) => setNQuestoes(Number(e.target.value))}
                />
              </label>
              <label className="linha-check">
                <input
                  type="checkbox"
                  checked={comComplementos}
                  onChange={(e) => setComComplementos(e.target.checked)}
                />
                Incluir o que não está no material, mas pode cair
              </label>
              <div className="linha" style={{ gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                <button className="btn pri" onClick={treinar}>
                  Treinar com questões
                </button>
                <Link className="btn" to="/quiz?sistema=prova">
                  Quiz 3D das peças
                </Link>
              </div>
              <p className="peq mut" style={{ marginTop: 8 }}>
                As questões são sorteadas com mais peso para o que tem mais chance de
                cair. Cada nova sessão sorteia de novo.
              </p>
            </>
          ) : (
            <p className="mut">
              Envie o material e clique em Analisar para montar o plano.
            </p>
          )}
        </div>
      </div>

      {plano && (
        <>
          <div className="cartao">
            <h3>Foco da prova {plano.comIA ? "· análise da IA" : "· análise local"}</h3>
            <p>{plano.resumo}</p>
            {plano.roteiro.length > 0 && (
              <ol className="prova-roteiro">
                {plano.roteiro.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ol>
            )}
          </div>

          <div className="cartao">
            <div className="linha" style={{ flexWrap: "wrap", gap: 8 }}>
              <h3 style={{ margin: 0 }}>Estruturas</h3>
              <span className="esp" />
              <div className="chips">
                {[
                  ["alta", "Alta chance"],
                  ["media", "Média"],
                  ["baixa", "Pode cair"],
                  ["complemento", "Fora do material"],
                ].map(([id, nome]) => (
                  <button
                    key={id}
                    className={"chip sm" + (filtro.has(id) ? " on" : "")}
                    onClick={() =>
                      setFiltro((f) => {
                        const n = new Set(f);
                        if (n.has(id)) n.delete(id);
                        else n.add(id);
                        return n;
                      })
                    }
                  >
                    {nome}
                  </button>
                ))}
              </div>
            </div>
            {porSistema.map(({ sistema, itens }) => (
              <details key={sistema.id} open>
                <summary>
                  <span className="ponto-cor" style={{ background: sistema.cor }} />{" "}
                  {sistema.nome} ({itens.length})
                </summary>
                <ul className="prova-itens">
                  {itens.map((it) => {
                    const e = ESTRUTURA_POR_ID[it.id];
                    const nq = QUESTOES_POR_FICHA[it.id]?.length || 0;
                    const classe =
                      it.origem === "complemento" ? "complemento" : it.chance;
                    return (
                      <li key={it.id}>
                        <span className={"prova-selo " + classe}>
                          {it.origem === "complemento"
                            ? "Fora do material"
                            : NOME_CHANCE[it.chance]}
                        </span>
                        <Link to={`/estrutura/${it.id}`}>
                          <b>{e.nome}</b>
                        </Link>
                        <span className="peq mut">
                          {" "}
                          · {SISTEMA_POR_ID[e.sistema]?.nome}
                          {it.vezes ? ` · ${it.vezes}x no material` : ""}
                        </span>
                        <div className="peq">{it.motivo}</div>
                        <div className="linha peq" style={{ gap: 10 }}>
                          {nq > 0 && (
                            <Link
                              to={`/questoes?ids=${QUESTOES_POR_FICHA[it.id].join(",")}&rotulo=${encodeURIComponent(e.nome)}`}
                            >
                              {nq} questões
                            </Link>
                          )}
                          <Link to={`/atlas?sel=${it.id}`}>ver no 3D</Link>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </details>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
