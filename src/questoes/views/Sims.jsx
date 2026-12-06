// Simulados: montar uma prova personalizada e ver o histórico.

import { useState } from "react";
import { useApp } from "../AppContext";
import {
  SYSTEMS,
  REGIONS,
  TIPOS,
  NIVEIS,
  ICONES,
  SISTEMAS_COM_QUESTOES,
  ORIGENS,
} from "../lib/constants";
import { alternar, nomeCurto } from "../lib/utils";
import {
  configPadrao,
  questoesDisponiveis,
  criarSimulado,
  descreverEscopo,
} from "../lib/simulado";
import Chip from "../components/Chip";
import Segmented from "../components/Segmented";
import { SeletorQuantidade, SeletorTempo } from "../../components/Personalizar";

export default function Sims() {
  const { S, update, go } = useApp();
  const emAndamento = S.cur && !S.cur.done;

  return (
    <>
      <h1>Simulados e avaliações</h1>
      <div className="mut small" style={{ marginBottom: 16 }}>
        Monte uma prova do seu jeito: escopo, quantidade, cronômetro, proporção de
        dificuldade e momento da correção.
      </div>

      {emAndamento && (
        <div className="card row" style={{ borderColor: "var(--acc)", marginBottom: 14 }}>
          <div className="sp">
            <b>Você tem um simulado em andamento</b>
            <div className="small mut">
              {Object.keys(S.cur.ans).length}/{S.cur.ids.length} respondidas
            </div>
          </div>
          <button className="btn pri" onClick={() => go("simrun")}>
            Continuar
          </button>
          <button
            className="btn"
            onClick={() =>
              update((d) => {
                d.cur = null;
              })
            }
          >
            Descartar
          </button>
        </div>
      )}

      <div className="grid g2">
        <NovoSimulado />
        <div className="card">
          <h2>Histórico de avaliações</h2>
          <Historico />
        </div>
      </div>
    </>
  );
}

/* ================= formulário ================= */

/** Limite total do simulado em segundos (0 = sem limite). */
function limiteDoTempo(c, n) {
  const t = c.tempo || { modo: c.useT ? "total" : "livre", minutos: Number(c.min) || 60 };
  if (t.modo === "total") return t.minutos * 60;
  if (t.modo === "questao") return t.segundos * n;
  return 0;
}

function NovoSimulado() {
  const { S, update, go, toast } = useApp();
  const [c, setC] = useState(() => ({ ...configPadrao(), ...(S.simCfg || {}) }));
  const mudar = (alteracoes) => setC((atual) => ({ ...atual, ...alteracoes }));
  const disponiveis = questoesDisponiveis(c).length;

  function iniciar() {
    if (!disponiveis) {
      toast("Escolha pelo menos um sistema ou região.");
      return;
    }
    const cfg = {
      mode: c.mode,
      sys: c.mode === "geral" ? SYSTEMS.slice() : c.sys,
      regs: c.regs,
      n: Math.min(Math.max(1, Number(c.n) || 1), disponiveis),
      lim: limiteDoTempo(c, Math.min(Math.max(1, Number(c.n) || 1), disponiveis)),
      porQuestao: c.tempo?.modo === "questao" ? c.tempo.segundos : 0,
      orig: c.orig || [],
      feedback: c.feedback,
      types: c.types,
      levels: c.lvOn ? c.levels : null,
      disc: c.disc,
    };
    const sim = criarSimulado(cfg);
    if (!sim) {
      toast("Nenhuma questão com essa configuração.");
      return;
    }
    update((d) => {
      d.simCfg = c;
      d.cur = sim;
    });
    go("simrun");
  }

  return (
    <div className="card">
      <h2>Novo simulado</h2>

      {/* escopo */}
      <div className="row">
        <Segmented
          opcoes={[
            ["geral", "Geral"],
            ["sistema", "Por sistema"],
            ["regiao", "Por região"],
          ]}
          valor={c.mode}
          onChange={(mode) =>
            mudar(mode === "geral" ? { mode, sys: SYSTEMS.slice() } : { mode })
          }
        />
      </div>

      {c.mode === "regiao" && (
        <>
          <label className="f">Regiões</label>
          <div className="chips">
            {REGIONS.map((r) => (
              <Chip
                key={r}
                on={c.regs.includes(r)}
                onClick={() => mudar({ regs: alternar(c.regs, r) })}
              >
                {r}
              </Chip>
            ))}
          </div>
        </>
      )}

      {c.mode === "sistema" && (
        <>
          <label className="f">Sistemas</label>
          <div className="chips">
            {SISTEMAS_COM_QUESTOES.map((s) => (
              <Chip
                key={s}
                on={c.sys.includes(s)}
                onClick={() => mudar({ sys: alternar(c.sys, s) })}
              >
                {ICONES[s]} {nomeCurto(s)}
              </Chip>
            ))}
          </div>
        </>
      )}

      {c.mode === "geral" && (
        <div className="small mut" style={{ marginTop: 10 }}>
          Questões aleatórias de todos os sistemas do corpo humano.
        </div>
      )}

      {/* tipos */}
      <label className="f">Tipos de questão (vazio = todos)</label>
      <div className="chips">
        {TIPOS.filter((t) => t !== "Discursiva").map((t) => (
          <Chip
            key={t}
            on={c.types.includes(t)}
            onClick={() => mudar({ types: alternar(c.types, t) })}
          >
            {t}
          </Chip>
        ))}
      </div>
      <label className="row small" style={{ marginTop: 8, gap: 6 }}>
        <input
          type="checkbox"
          checked={c.disc}
          onChange={(e) => mudar({ disc: e.target.checked })}
        />
        Incluir discursivas (correção por autoavaliação)
      </label>

      {/* origem */}
      <label className="f">Origem das questões (vazio = todas)</label>
      <div className="chips">
        {Object.entries(ORIGENS).map(([id, nome]) => (
          <Chip
            key={id}
            on={(c.orig || []).includes(id)}
            onClick={() => mudar({ orig: alternar(c.orig || [], id) })}
          >
            {nome}
          </Chip>
        ))}
      </div>

      {/* quantidade */}
      <label className="f">Quantidade de questões</label>
      {disponiveis > 0 ? (
        <SeletorQuantidade
          valor={Math.min(Math.max(1, Number(c.n) || 1), disponiveis)}
          maximo={disponiveis}
          atalhos={[5, 10, 15, 20, 30, 40, 50, 60, 80, 100, 150, 200]}
          onChange={(n) => mudar({ n })}
        />
      ) : (
        <div className="small mut">Nenhuma questão com esses filtros.</div>
      )}

      {/* tempo */}
      <label className="f">Tempo</label>
      <SeletorTempo
        valor={
          c.tempo || {
            modo: c.useT ? "total" : "livre",
            minutos: c.min || 60,
            segundos: 90,
          }
        }
        quantidade={Math.min(Math.max(1, Number(c.n) || 1), disponiveis)}
        onChange={(tempo) => mudar({ tempo })}
      />
      {c.tempo?.modo === "questao" && (
        <div className="small mut" style={{ marginTop: 4 }}>
          Ao acabar o tempo de uma questão, o simulado passa para a próxima.
        </div>
      )}

      {/* correção */}
      <label className="f">Correção</label>
      <Segmented
        opcoes={[
          ["end", "Ao final (modo prova)"],
          ["now", "Imediata (modo estudo)"],
        ]}
        valor={c.feedback}
        onChange={(feedback) => mudar({ feedback })}
      />

      {/* proporção por nível */}
      <label className="f">Proporção por dificuldade</label>
      <label className="row small" style={{ gap: 6 }}>
        <input
          type="checkbox"
          checked={c.lvOn}
          onChange={(e) => mudar({ lvOn: e.target.checked })}
        />
        Definir proporção de cada nível
      </label>

      {c.lvOn && (
        <div style={{ marginTop: 6 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="lvlrow">
              <span className="small">
                {n} · {NIVEIS[n]}
              </span>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={c.levels[n]}
                onChange={(e) =>
                  mudar({ levels: { ...c.levels, [n]: Number(e.target.value) } })
                }
              />
              <span className="small">{c.levels[n]}%</span>
            </div>
          ))}
          <div className="small mut">
            Se faltar questão de algum nível, o simulado completa com questões de outros
            níveis.
          </div>
        </div>
      )}

      <button className="btn red lg wide" style={{ marginTop: 18 }} onClick={iniciar}>
        Iniciar simulado
      </button>
    </div>
  );
}

/* ================= histórico ================= */

function Historico() {
  const { S, go } = useApp();
  if (!S.sims.length) {
    return <div className="empty">Nenhum simulado concluído ainda.</div>;
  }
  return (
    <table className="t">
      <tbody>
        <tr>
          <th>Data</th>
          <th>Escopo</th>
          <th className="n">Questões</th>
          <th className="n">Nota</th>
          <th />
        </tr>
        {S.sims
          .slice()
          .reverse()
          .map((s) => (
            <tr key={s.id}>
              <td>{new Date(s.id).toLocaleDateString("pt-BR")}</td>
              <td>{descreverEscopo(s.cfg, nomeCurto)}</td>
              <td className="n">{s.ids.length}</td>
              <td className="n">
                <b>{s.nota.toFixed(1).replace(".", ",")}</b>
              </td>
              <td>
                <button className="btn sm" onClick={() => go("simres", { id: s.id })}>
                  Revisar
                </button>
              </td>
            </tr>
          ))}
      </tbody>
    </table>
  );
}
