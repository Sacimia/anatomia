// Revisão espaçada com cartões 3D.
//
// Frente do cartão: a estrutura destacada no modelo (resto transparente).
// Verso: nome, latim e resumo. O estudante avalia a própria resposta e o
// cartão volta mais tarde ou mais cedo (esquema SM-2, ver store/useAtlas.js).

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Cena from "../three/Cena";
import SistemaModelo from "../three/SistemaModelo";
import Carregando from "../components/Carregando";
import { SeletorQuantidade } from "../components/Personalizar";
import { SISTEMAS } from "../data/sistemas";
import { ESTRUTURAS, ESTRUTURA_POR_ID } from "../data/estruturas";
import { nomeDoLado } from "../lib/texto";
import { useAtlas } from "../store/useAtlas";
import { modoRoteiroLigado } from "../lib/modoRoteiro";
import { estaNoRoteiro } from "../lib/roteiroFichas";

const AVALIACOES = [
  { nota: 1, nome: "Errei", dica: "volta em 10 min", classe: "erro" },
  { nota: 3, nome: "Difícil", dica: "intervalo curto", classe: "" },
  { nota: 4, nome: "Bom", dica: "intervalo normal", classe: "" },
  { nota: 5, nome: "Fácil", dica: "intervalo longo", classe: "ok" },
];

const SISTEMAS_COM_CARTOES = SISTEMAS.filter((s) => s.id !== "tegumentar");

function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Quantos cartões estão vencidos, novos e aprendidos num conjunto. */
function contar(lista, revisao, agora) {
  let vencidos = 0;
  let novos = 0;
  let aprendidos = 0;
  for (const e of lista) {
    const r = revisao[e.id];
    if (!r) novos++;
    else if (r.vence <= agora) vencidos++;
    else aprendidos++;
  }
  return { vencidos, novos, aprendidos };
}

export default function Revisao() {
  const revisao = useAtlas((s) => s.revisao);
  // "todos" ou uma lista de sistemas (pode misturar vários)
  const [sistema, setSistema] = useState("todos");
  const alternarSistema = (id) =>
    setSistema((atual) => {
      const lista = atual === "todos" ? [] : atual;
      const novo = lista.includes(id) ? lista.filter((x) => x !== id) : [...lista, id];
      return novo.length ? novo : "todos";
    });
  const [novosPorSessao, setNovosPorSessao] = useState(10);
  const [sessao, setSessao] = useState(null); // { fila: [id], feitos, acertos }
  const [agora] = useState(() => Date.now());

  const conjunto = useMemo(
    () =>
      ESTRUTURAS.filter(
        (e) =>
          e.temModelo &&
          !(
            ["urinario", "tegumentar"].includes(e.sistema) &&
            e.sexo &&
            e.sexo !== useAtlas.getState().sexo
          ) &&
          e.sistema !== "tegumentar" &&
          (!modoRoteiroLigado() || estaNoRoteiro(e)) &&
          (sistema === "todos" || sistema.includes(e.sistema)),
      ),
    [sistema],
  );
  const total = contar(conjunto, revisao, agora);

  function comecar() {
    const hoje = Date.now();
    const vencidos = conjunto
      .filter((e) => revisao[e.id] && revisao[e.id].vence <= hoje)
      .sort((a, b) => revisao[a.id].vence - revisao[b.id].vence)
      .map((e) => e.id);
    const novos = embaralhar(
      conjunto.filter((e) => !revisao[e.id]).map((e) => e.id),
    ).slice(0, novosPorSessao);
    const fila = [...vencidos, ...novos];
    if (fila.length) setSessao({ fila, feitos: 0, acertos: 0 });
  }

  if (sessao) return <Sessao sessao={sessao} setSessao={setSessao} />;

  return (
    <main className="pagina">
      <div className="prancha-topo">
        <div className="prancha-num">Prancha IV · Revisão</div>
        <h1>Revisão espaçada com cartões 3D</h1>
        <p className="mut" style={{ margin: 0 }}>
          A estrutura aparece destacada no modelo; tente lembrar o nome, vire o cartão e
          diga como foi. Cartões difíceis voltam logo, os fáceis espaçam cada vez mais.
        </p>
      </div>

        {modoRoteiroLigado() && (
          <p className="aviso">🎮 <b>Modo roteiro:</b> só cartões de estruturas do roteiro prático.</p>
        )}

      <div className="grade g2">
        <div className="cartao">
          <h3>O que revisar</h3>
          <div className="chips">
            <button
              className={"chip" + (sistema === "todos" ? " on" : "")}
              onClick={() => setSistema("todos")}
            >
              Todos os sistemas
            </button>
            {SISTEMAS_COM_CARTOES.map((s) => (
              <button
                key={s.id}
                className={"chip" + (sistema !== "todos" && sistema.includes(s.id) ? " on" : "")}
                aria-pressed={sistema !== "todos" && sistema.includes(s.id)}
                onClick={() => alternarSistema(s.id)}
              >
                <span className="amostra" style={{ background: s.cor }} />
                {s.nome}
              </button>
            ))}
          </div>

          <h3 style={{ marginTop: 18 }}>Cartões novos por sessão</h3>
          <SeletorQuantidade
            valor={Math.min(novosPorSessao, Math.max(1, total.novos))}
            maximo={Math.max(1, total.novos)}
            atalhos={[5, 10, 20, 30, 50]}
            rotulo="cartões novos"
            onChange={setNovosPorSessao}
          />

          <button
            className="btn pri"
            style={{ marginTop: 20, width: "100%" }}
            onClick={comecar}
            disabled={!total.vencidos && !total.novos}
          >
            Começar sessão ({total.vencidos + Math.min(total.novos, novosPorSessao)}{" "}
            cartões)
          </button>
        </div>

        <div className="cartao">
          <h3>Situação</h3>
          <div className="numeros" style={{ margin: "8px 0 14px" }}>
            <div>
              <b>{total.vencidos}</b>
              <span>para revisar hoje</span>
            </div>
            <div>
              <b>{total.novos}</b>
              <span>ainda não vistos</span>
            </div>
            <div>
              <b>{total.aprendidos}</b>
              <span>em dia</span>
            </div>
          </div>
          <div className="barra">
            <i style={{ width: `${(total.aprendidos / conjunto.length) * 100}%` }} />
          </div>
          <p className="peq mut" style={{ marginTop: 10 }}>
            O progresso fica salvo neste navegador.
          </p>
        </div>
      </div>
    </main>
  );
}

/* ================= sessão em andamento ================= */

function Sessao({ sessao, setSessao }) {
  const avaliarCartao = useAtlas((s) => s.avaliarCartao);
  const [virado, setVirado] = useState(false);

  const id = sessao.fila[0];
  const e = id ? ESTRUTURA_POR_ID[id] : null;
  // alterna o lado mostrado a cada cartão (estruturas pares)
  const ladoDoCartao = e && e.lados.length ? e.lados[sessao.feitos % e.lados.length] : "";

  const selecionada = useMemo(
    () => (e ? { id: e.id, lado: ladoDoCartao } : null),
    [e, ladoDoCartao],
  );
  const foco = useMemo(
    () => (e ? { id: e.id, lado: ladoDoCartao, t: sessao.feitos } : null),
    [e, ladoDoCartao, sessao.feitos],
  );

  function avaliar(nota) {
    avaliarCartao(id, nota);
    // errou: o cartão volta para o fim da fila desta sessão
    const resto = sessao.fila.slice(1);
    const fila = nota < 3 ? [...resto, id] : resto;
    setSessao({
      fila,
      feitos: sessao.feitos + 1,
      acertos: sessao.acertos + (nota >= 3 ? 1 : 0),
    });
    setVirado(false);
  }

  if (!e) {
    return (
      <main className="pagina">
        <div className="prancha-topo">
          <div className="prancha-num">Sessão concluída</div>
          <h1>Bom trabalho!</h1>
        </div>
        <div className="cartao" style={{ maxWidth: 520 }}>
          <div className="placar">{sessao.feitos}</div>
          <p className="mut">
            cartões respondidos, {sessao.acertos} lembrados de primeira ou na repetição.
          </p>
          <div className="linha">
            <button className="btn pri" onClick={() => setSessao(null)}>
              Voltar
            </button>
            <Link className="btn" to="/atlas">
              Ir para o atlas 3D
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="pagina">
      <div className="linha" style={{ marginBottom: 12 }}>
        <button className="btn sm ghost" onClick={() => setSessao(null)}>
          ← Encerrar
        </button>
        <b>{sessao.fila.length} restantes</b>
        <span className="esp" />
        <span className="peq mut">{sessao.feitos} respondidos</span>
      </div>

      <div className="quiz">
        <figure className="quiz-figura" style={{ margin: 0 }}>
          <Cena foco={foco}>
            <SistemaModelo
              sistema={e.sistema}
              selecionada={selecionada}
              raioX
              rotulos={virado}
            />
            {e.sistema !== "esqueletico" && (
              <SistemaModelo sistema="esqueletico" opacidade={0.12} />
            )}
          </Cena>
          <Carregando />
        </figure>

        <div className={"cartao-revisao" + (virado ? " virado" : "")}>
          {!virado ? (
            <>
              <div className="prancha-num">Frente</div>
              <h2>Que estrutura é esta?</h2>
              <p className="mut">
                Gire e aproxime o modelo à vontade.
                {ladoDoCartao && ` Lado ${nomeDoLado(ladoDoCartao)} do corpo.`}
              </p>
              <button className="btn pri" onClick={() => setVirado(true)}>
                Mostrar resposta
              </button>
            </>
          ) : (
            <>
              <div className="prancha-num">Verso</div>
              <h2 style={{ marginBottom: 2 }}>{e.nome}</h2>
              <div className="latim" style={{ marginBottom: 10 }}>
                {e.latim}
              </div>
              <p>{e.resumo}</p>
              <p className="peq mut">Como foi?</p>
              <div className="avaliacoes">
                {AVALIACOES.map((a) => (
                  <button
                    key={a.nota}
                    className={
                      "opcao " +
                      (a.classe === "erro" ? "errada" : a.classe === "ok" ? "certa" : "")
                    }
                    onClick={() => avaliar(a.nota)}
                  >
                    <b>{a.nome}</b>
                    <span className="peq mut">{a.dica}</span>
                  </button>
                ))}
              </div>
              <Link
                className="peq"
                to={`/estrutura/${e.id}`}
                style={{ display: "inline-block", marginTop: 12 }}
              >
                Abrir ficha completa
              </Link>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
