// Roteiro de estudo prático da disciplina (Anatomia Humana Básica, Eng. Biomédica).
// Lista todos os itens por sistema, guarda o que já foi estudado e leva às
// fichas e às questões do roteiro.

import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ROTEIRO from "../data/roteiro.json";
import QUESTOES from "../questoes/data/questoes-roteiro.json";
import { modoRoteiroLigado } from "../lib/modoRoteiro";
import { exportarProgresso, importarProgresso } from "../lib/backup";

const CHAVE = "atlas-roteiro-feitos";

function lerFeitos() {
  try {
    return new Set(JSON.parse(localStorage.getItem(CHAVE) || "[]"));
  } catch {
    return new Set();
  }
}

const chave = (s, g, i) => `${s}|${g}|${i}`;
const sem = (t) =>
  t
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Questões do roteiro de cada sistema, pelo rótulo "Roteiro prático · grupo". */
const QUESTOES_POR_SISTEMA = (() => {
  const grupoParaSistema = {};
  for (const s of ROTEIRO.sistemas) for (const g of s.grupos) grupoParaSistema[g.nome] = s.id;
  const mapa = {};
  for (const q of QUESTOES) {
    const g = q.a.split("·").slice(1).join("·").trim();
    const s = grupoParaSistema[g];
    if (s) (mapa[s] = mapa[s] || []).push(q.id);
  }
  return mapa;
})();

function linkTreino(ids, rotulo) {
  const escolhidas = embaralhar(ids).slice(0, 30);
  return `/questoes?ids=${escolhidas.join(",")}&rotulo=${encodeURIComponent(rotulo)}`;
}

export default function Roteiro() {
  const [feitos, setFeitos] = useState(lerFeitos);
  const [busca, setBusca] = useState("");
  const [soFaltam, setSoFaltam] = useState(false);
  const [abertos, setAbertos] = useState(() => new Set());
  const [descAberta, setDescAberta] = useState(null);
  const [comDescricao, setComDescricao] = useState(false);
  const [gerando, setGerando] = useState(false);
  const [recado, setRecado] = useState("");
  const entrada = useRef(null);

  async function baixarPdf() {
    setGerando(true);
    try {
      const { gerarPdfRoteiro } = await import("../lib/pdfRoteiro");
      await gerarPdfRoteiro({ feitos, comDescricao, chave });
    } catch {
      setRecado("Não foi possível gerar o PDF. Tente de novo.");
    }
    setGerando(false);
  }

  async function importar(arquivo) {
    if (!arquivo) return;
    try {
      const n = await importarProgresso(arquivo);
      setRecado(`Progresso importado (${n} itens salvos). Recarregando…`);
      setTimeout(() => window.location.reload(), 1200);
    } catch (erro) {
      setRecado(erro.message);
    }
  }

  function marcar(k, ligado) {
    setFeitos((antes) => {
      const novo = new Set(antes);
      if (ligado) novo.add(k);
      else novo.delete(k);
      try {
        localStorage.setItem(CHAVE, JSON.stringify([...novo]));
      } catch {
        // sem armazenamento: vale só nesta visita
      }
      return novo;
    });
  }

  const resumo = useMemo(
    () =>
      ROTEIRO.sistemas.map((s) => {
        const todos = s.grupos.flatMap((g) => g.itens.map((i) => chave(s.id, g.nome, i.n)));
        return { s, ok: todos.filter((k) => feitos.has(k)).length, total: todos.length };
      }),
    [feitos],
  );
  const totalOk = resumo.reduce((a, x) => a + x.ok, 0);
  const termo = sem(busca.trim());

  return (
    <div className="pagina" style={{ maxWidth: 1000 }}>
      <div className="prancha-topo">
        <div className="prancha-num">Anatomia Humana Básica · Engenharia Biomédica</div>
        <h1>Roteiro de estudo prático</h1>
        <p className="mut">
          Os {ROTEIRO.total} itens do roteiro do laboratório, por sistema. Clique num item para
          ver a descrição, abra a ficha e marque o que você já sabe identificar. O progresso fica
          salvo neste navegador.
        </p>
      </div>

      {modoRoteiroLigado() && (
        <p className="aviso">
          🎮 <b>Modo roteiro ligado:</b> a página Questões mostra só as {QUESTOES.length}{" "}
          questões do roteiro. Digite o código de novo para voltar a todas.
        </p>
      )}

      <div className="cartao" style={{ marginBottom: 16 }}>
        <div className="linha" style={{ marginBottom: 10 }}>
          <b>
            Progresso: {totalOk} de {ROTEIRO.total} (
            {Math.round((totalOk / ROTEIRO.total) * 100)}%)
          </b>
          <span className="esp" />
          <Link
            className="btn"
            to={linkTreino(
              QUESTOES.map((q) => q.id),
              "Roteiro prático",
            )}
          >
            Treinar 30 questões do roteiro
          </Link>
        </div>
        {resumo.map(({ s, ok, total }) => (
          <div className="roteiro-barra" key={s.id}>
            <button
              className="link-botao"
              onClick={() => {
                setAbertos((a) => new Set(a).add(s.id));
                setTimeout(
                  () =>
                    document
                      .getElementById("roteiro-" + s.id)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" }),
                  30,
                );
              }}
            >
              {s.titulo}
            </button>
            <div className="barra">
              <i style={{ width: `${(ok / total) * 100}%` }} />
            </div>
            <small className="mut">
              {ok}/{total}
            </small>
          </div>
        ))}
      </div>

      <div className="cartao roteiro-ferramentas">
        <div>
          <b>PDF do roteiro</b>
          <p className="mut peq">
            Lista para imprimir ou estudar no celular, com o que você já marcou. Quer as fichas
            com imagens 3D? Use o <Link to="/livrinho">Livrinho em PDF</Link>.
          </p>
          <div className="linha">
            <label className="linha peq" style={{ gap: 6 }}>
              <input
                type="checkbox"
                checked={comDescricao}
                onChange={(e) => setComDescricao(e.target.checked)}
              />
              Com as descrições
            </label>
            <button className="btn sm pri" onClick={baixarPdf} disabled={gerando}>
              {gerando ? "Gerando…" : "Baixar PDF"}
            </button>
          </div>
        </div>
        <div>
          <b>Meu progresso</b>
          <p className="mut peq">
            Leve suas marcações, questões e revisões para outro aparelho ou guarde uma cópia.
          </p>
          <div className="linha">
            <button
              className="btn sm"
              onClick={() => {
                const n = exportarProgresso();
                setRecado(`Arquivo de progresso baixado (${n} itens).`);
              }}
            >
              Exportar
            </button>
            <button className="btn sm" onClick={() => entrada.current?.click()}>
              Importar
            </button>
            <input
              ref={entrada}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => importar(e.target.files[0])}
            />
          </div>
        </div>
        {recado && (
          <p className="peq" role="status" style={{ gridColumn: "1 / -1", margin: 0 }}>
            {recado}
          </p>
        )}
      </div>

      <div className="filtros" style={{ gridTemplateColumns: "minmax(0,2fr) auto" }}>
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar no roteiro: forame oval, menisco, nervo vago…"
        />
        <label className="linha" style={{ gap: 6 }}>
          <input
            type="checkbox"
            checked={soFaltam}
            onChange={(e) => setSoFaltam(e.target.checked)}
          />
          Só o que falta estudar
        </label>
      </div>

      {ROTEIRO.sistemas.map((s) => {
        const grupos = s.grupos
          .map((g) => ({
            ...g,
            itens: g.itens.filter((i) => {
              const k = chave(s.id, g.nome, i.n);
              if (soFaltam && feitos.has(k)) return false;
              if (termo && !sem(i.n + " " + i.d).includes(termo)) return false;
              return true;
            }),
          }))
          .filter((g) => g.itens.length);
        if (!grupos.length) return null;
        const aberto = Boolean(termo) || abertos.has(s.id);
        const qtd = grupos.reduce((a, g) => a + g.itens.length, 0);
        const ids = QUESTOES_POR_SISTEMA[s.id] || [];
        return (
          <section className="cartao roteiro-sistema" id={"roteiro-" + s.id} key={s.id}>
            <div className="linha">
              <button
                className="roteiro-titulo"
                aria-expanded={aberto}
                onClick={() =>
                  setAbertos((a) => {
                    const n = new Set(a);
                    if (n.has(s.id)) n.delete(s.id);
                    else n.add(s.id);
                    return n;
                  })
                }
              >
                {aberto ? "▾" : "▸"} {s.titulo} <small className="mut">{qtd} itens</small>
              </button>
              <span className="esp" />
              {ids.length > 0 && (
                <Link className="btn sm" to={linkTreino(ids, "Roteiro · " + s.titulo)}>
                  Treinar este sistema
                </Link>
              )}
            </div>
            {aberto &&
              grupos.map((g) => (
                <div key={g.nome}>
                  <h3 className="roteiro-grupo">{g.nome}</h3>
                  <ul className="roteiro-itens">
                    {g.itens.map((i) => {
                      const k = chave(s.id, g.nome, i.n);
                      const feito = feitos.has(k);
                      const mostrar = descAberta === k;
                      return (
                        <li key={k} className={feito ? "feito" : ""}>
                          <div className="roteiro-item">
                            <input
                              type="checkbox"
                              checked={feito}
                              onChange={(e) => marcar(k, e.target.checked)}
                              aria-label={"Já estudei: " + i.n}
                            />
                            <button
                              className="link-botao roteiro-nome"
                              onClick={() => setDescAberta(mostrar ? null : k)}
                              aria-expanded={mostrar}
                            >
                              {i.n}
                            </button>
                            {i.f && (
                              <Link
                                className="roteiro-ficha"
                                to={`/estrutura/${i.f}${i.a ? `?ac=${encodeURIComponent(i.a)}` : ""}`}
                              >
                                ficha
                              </Link>
                            )}
                          </div>
                          {mostrar && (
                            <p className="roteiro-desc">{i.d || "Sem descrição ainda."}</p>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
          </section>
        );
      })}
    </div>
  );
}
