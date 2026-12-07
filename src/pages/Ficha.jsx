// Ficha completa de uma estrutura, grupo ou articulação.

import { useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import Cena from "../three/Cena";
import SistemaModelo from "../three/SistemaModelo";
import Carregando from "../components/Carregando";
import Amostra from "../components/Amostra";
import ListaDeAcidentes from "../components/ListaDeAcidentes";
import DicaPassar from "../components/DicaPassar";
import Fixacoes from "../components/Fixacoes";
import QUESTOES_POR_FICHA from "../data/questoes-por-ficha.json";
import { ESTRUTURAS, ESTRUTURA_POR_ID, nosDaFicha } from "../data/estruturas";
import { SISTEMA_POR_ID } from "../data/sistemas";
import { nomeDoLado } from "../lib/texto";
import { useAtlas } from "../store/useAtlas";

/** Número da prancha: posição da ficha na lista geral. */
const NUMERO = Object.fromEntries(ESTRUTURAS.map((e, i) => [e.id, i + 1]));

const ROTULO_DO_TIPO = { grupo: "Visão geral", articulacao: "Artrologia" };

/** Ângulo em que cada osso é mais bem visto na ficha (padrão: anterior). */
const VISTA_DA_FICHA = {
  "osso-occipital": "posterior",
  vomer: "lateral-direita",
  "osso-parietal": "lateral-direita",
  "osso-temporal": "lateral-direita",
  "osso-zigomatico": "anterolateral-direita",
  "osso-esfenoide": "anterolateral-direita",
  mandibula: "anterolateral-direita",
  maxila: "anterolateral-direita",
  escapula: "posterolateral-direita",
  sacro: "posterolateral-direita",
  "osso-do-quadril": "anterolateral-direita",
  calcaneo: "lateral-direita",
  "menisco-medial": "superior",
  "menisco-lateral": "superior",
  "ligamento-cruzado-posterior": "posterior",
  "ligamento-deltoide": "lateral-esquerda",
  "ligamento-colateral-tibial": "lateral-esquerda",
  "ligamento-colateral-fibular": "lateral-direita",
  "ligamento-calcaneofibular": "lateral-direita",
  "ligamento-talofibular-anterior": "anterolateral-direita",
  "ligamento-talofibular-posterior": "posterolateral-direita",
  "ligamento-colateral-ulnar": "anterolateral-direita",
  "ligamento-sacrotuberal": "posterior",
  "ligamento-sacroespinal": "posterior",
  "ligamento-iliolombar": "posterior",
  "ligamento-isquiofemoral": "posterior",
  "ligamentos-sacroiliacos": "posterior",
  "ligamento-nucal": "lateral-direita",
  "ligamento-supraespinal": "lateral-direita",
  "ligamento-longitudinal-anterior": "anterolateral-direita",
  "ligamento-longitudinal-posterior": "lateral-direita",
  "ligamentos-amarelos": "posterolateral-direita",
  "discos-intervertebrais": "lateral-direita",
  "disco-articular-da-atm": "lateral-direita",
  "ligamento-lateral-da-atm": "lateral-direita",
  "capsula-da-atm": "lateral-direita",
  "articulacao-temporomandibular": "lateral-direita",
  "articulacoes-intervertebrais": "lateral-direita",
  "articulacao-sacroiliaca": "posterior",
  "articulacao-do-ombro": "anterolateral-direita",
  "articulacao-do-joelho": "anterolateral-direita",
  "articulacao-talocrural": "anterolateral-direita",
  "trato-corticospinal": "anterolateral-direita",
  "trato-corticonuclear": "anterolateral-direita",
  "via-coluna-dorsal-lemnisco-medial": "posterolateral-direita",
  "trato-espinotalamico": "anterolateral-direita",
  "foice-do-cerebro": "lateral-direita",
  "tenda-do-cerebelo": "posterolateral-direita",
  "nervo-supraescapular": "posterior",
  "nervo-dorsal-da-escapula": "posterior",
  "nervo-toracodorsal": "posterolateral-direita",
  "nervo-toracico-longo": "lateral-direita",
  "nervo-sural": "posterior",
  "nervo-cutaneo-femoral-posterior": "posterior",
  "nervo-laringeo-recorrente": "anterolateral-direita",
  "medula-espinal": "posterior",
  "cauda-equina": "posterior",
  "meninges-espinais": "posterior",
  "nervo-isquiatico": "posterior",
  "nervo-tibial": "posterior",
  "nervo-fibular-comum": "posterolateral-direita",
  "nervo-gluteo-superior": "posterior",
  "nervo-gluteo-inferior": "posterior",
  "nervo-pudendo": "posterior",
  "nervo-axilar": "posterolateral-direita",
  "nervo-radial": "posterolateral-direita",
  "nervo-ulnar": "anterolateral-direita",
  "nervo-facial": "lateral-direita",
  "nervo-trigemeo": "anterolateral-direita",
  "nervo-mandibular": "lateral-direita",
  "nervo-maxilar": "anterolateral-direita",
  "nervo-vago": "anterolateral-direita",
  "nervo-acessorio": "lateral-direita",
  "nervo-hipoglosso": "lateral-direita",
  "nervo-glossofaringeo": "lateral-direita",
  "tronco-simpatico": "anterolateral-direita",
  "nervos-intercostais": "lateral-direita",
  talus: "anterolateral-direita",
  fibula: "lateral-direita",
  "vertebras-cervicais": "lateral-direita",
  "vertebras-toracicas": "lateral-direita",
  "vertebras-lombares": "lateral-direita",
  "coluna-vertebral": "lateral-direita",
  "bexiga-urinaria": "lateral-direita",
  uretra: "lateral-direita",
  "uretra-feminina": "lateral-direita",
  "labios-menores": "inferior",
  "vestibulo-da-vagina": "inferior",
  himen: "inferior",
  "bulbos-do-vestibulo": "inferior",
  "glandulas-vestibulares-maiores": "inferior",
  clitoris: "anterolateral-direita",
  "ligamento-redondo-do-utero": "anterolateral-direita",
  "ligamento-suspensor-do-ovario": "anterolateral-direita",
  "ligamento-utero-ovarico": "anterolateral-direita",
  "ductos-lactiferos": "anterolateral-direita",
  "ligamentos-suspensores-da-mama": "lateral-direita",
  vagina: "lateral-direita",
  prostata: "lateral-direita",
  "glandula-seminal": "posterior",
  "corpo-esponjoso": "lateral-direita",
  "corpos-cavernosos": "lateral-direita",
  utero: "anterolateral-direita",
  "vias-urinarias": "anterior",
};

/** Grupos musculares vistos por trás. */
const GRUPOS_POSTERIORES = new Set([
  "musculos-do-dorso",
  "compartimento-posterior-do-braco",
  "compartimento-posterior-do-antebraco",
  "compartimento-posterior-da-coxa",
  "compartimento-posterior-da-perna",
  "regiao-glutea",
]);
const MUSCULOS_POSTERIORES = new Set([
  "supraespinal",
  "infraespinal",
  "redondo-menor",
  "redondo-maior",
]);

function vistaDoMusculo(e) {
  if (MUSCULOS_POSTERIORES.has(e.id) || e.id === "manguito-rotador") return "posterior";
  if (/dorsais/.test(e.id)) return "posterior";
  for (let g = e; g; g = ESTRUTURA_POR_ID[g.grupo]) {
    if (GRUPOS_POSTERIORES.has(g.id)) return "posterior";
    if (g.id === "fibulares") return "lateral-direita";
    if (g.id === "musculos-da-mastigacao") return "lateral-direita";
  }
  return "anterior";
}

function vistaDaFicha(e) {
  if (VISTA_DA_FICHA[e.id]) return VISTA_DA_FICHA[e.id];
  if (e.sistema === "muscular") return vistaDoMusculo(e);
  if (/^vertebra-|^atlas|^axis|^costela-/.test(e.id)) return "posterolateral-direita";
  if (/^nervo-espinal-/.test(e.id)) return "posterior";
  // dedos e metatarsais vistos pelo dorso do pé (o eixo do dedo fica na tela)
  if (/^falange-.*-do-pe-|^falanges-.*-do-pe$|^metatarsa/.test(e.id)) return "superior";
  return "anterior";
}

/** Ossos e grupos pares abrem mostrando só o lado direito (menos rótulos sobrepostos). */
function ladoInicial(e) {
  return (["esqueletico", "muscular", "articular"].includes(e.sistema) ||
    /^nervo-/.test(e.id)) &&
    (e.tipo !== "articulacao" || e.sistema === "articular") &&
    e.lados.includes("D")
    ? "D"
    : "";
}

function Secao({ titulo, children }) {
  if (!children) return null;
  return (
    <section className="ficha-secao">
      <h3>{titulo}</h3>
      {typeof children === "string" ? <p style={{ margin: 0 }}>{children}</p> : children}
    </section>
  );
}

/** Caminho de grupos até a raiz: [esqueleto-axial, coluna-vertebral, ...]. */
function caminho(e) {
  const lista = [];
  let atual = e.grupo && ESTRUTURA_POR_ID[e.grupo];
  while (atual) {
    lista.unshift(atual);
    atual = atual.grupo && ESTRUTURA_POR_ID[atual.grupo];
  }
  return lista;
}

const TEXTO_ANIMACAO = {
  "/coracao": [
    "Veja o ciclo cardíaco: valvas abrindo e fechando, câmaras contraindo e o sangue indo das veias ao átrio, ao ventrículo e às artérias.",
    "Ver o coração em ação",
  ],
  "/nefron": [
    "Veja o néfron filtrando o sangue: glomérulo, túbulos, alça de Henle e ducto coletor.",
    "Ver o néfron em ação",
  ],
  "/respiracao": [
    "Veja o diafragma e as costelas movendo os pulmões, o espirograma com volumes e capacidades, as pressões e a troca gasosa no alvéolo.",
    "Ver a respiração em ação",
  ],
};

export default function Ficha() {
  const { id } = useParams();
  const [busca] = useSearchParams();
  const acidentePedido = busca.get("ac"); // vindo do roteiro: destaca este acidente
  const [dica, setDica] = useState(null); // nome da peça sob o mouse ou o dedo
  const e = ESTRUTURA_POR_ID[id];
  const { anotacoes, anotar, favoritas, alternarFavorita } = useAtlas();

  // lado e acidente escolhidos valem só para esta ficha (zeram ao navegar)
  const inicial = { id, lado: e ? ladoInicial(e) : "", marcador: null };
  const [escolha, setEscolha] = useState(inicial);
  const atual = escolha.id === id ? escolha : inicial;
  const lado = atual.lado;
  const marcador = atual.marcador;
  const setLado = (l) => setEscolha({ ...atual, lado: l });
  const setMarcador = (m) =>
    setEscolha({ ...atual, marcador: atual.marcador === m ? null : m });

  const selecionada = useMemo(() => ({ id, lado }), [id, lado]);
  // articulação com peças no modelo: enquadra as peças (cápsula, ligamentos), não os ossos inteiros
  const foco = useMemo(() => {
    const ficha = ESTRUTURA_POR_ID[id];
    const pecas =
      ficha?.tipo === "articulacao" ? ficha.filhos.flatMap((f) => nosDaFicha(f)) : [];
    return pecas.length ? { ids: pecas, lado } : { id, lado };
  }, [id, lado]);

  if (!e) {
    return (
      <main className="pagina vazio">
        Estrutura não encontrada. <Link to="/estruturas">Voltar ao índice</Link>
      </main>
    );
  }

  const sistema = SISTEMA_POR_ID[e.sistema];
  const irmaos = ESTRUTURAS.filter((x) => x.sistema === e.sistema && x.tipo === e.tipo);
  const pos = irmaos.findIndex((x) => x.id === e.id);
  const anterior = irmaos[pos - 1];
  const proxima = irmaos[pos + 1];
  const ehMusculo = e.sistema === "muscular" && Boolean(e.origem);
  const trilha = caminho(e);
  const articulacoesDoOsso = ESTRUTURAS.filter(
    (x) => x.tipo === "articulacao" && e.temModelo && x.nos.includes(e.id),
  );

  return (
    <main className="pagina">
      <div className="prancha-topo">
        <div className="linha">
          <div className="prancha-num">
            Prancha {NUMERO[e.id]} · {ROTULO_DO_TIPO[e.tipo] || sistema.nome}
          </div>
          <span className="esp" />
          <Link to="/estruturas" className="peq">
            ← Índice
          </Link>
        </div>

        {trilha.length > 0 && (
          <nav className="trilha peq" aria-label="Grupos">
            {trilha.map((g) => (
              <Link key={g.id} to={`/estrutura/${g.id}`}>
                {g.nome}
              </Link>
            ))}
          </nav>
        )}

        <div className="linha" style={{ alignItems: "flex-end" }}>
          <div>
            <h1 style={{ marginBottom: 2 }}>{e.nome}</h1>
            <div className="latim" style={{ fontSize: 20 }}>
              {e.latim}
            </div>
          </div>
          <span className="esp" />
          <button
            className={"estrela" + (favoritas[e.id] ? " on" : "")}
            onClick={() => alternarFavorita(e.id)}
            aria-label={
              favoritas[e.id] ? "Remover das favoritas" : "Adicionar às favoritas"
            }
            title="Favorita"
          >
            ★
          </button>
        </div>
      </div>

      <div className="ficha">
        {/* ---------- figura ---------- */}
        <div>
          <figure className="ficha-figura" style={{ margin: 0 }}>
            <Cena foco={foco} key={e.id} vistaInicial={vistaDaFicha(e)} aoPassar={setDica}>
              <SistemaModelo
                sistema={e.sistema}
                selecionada={selecionada}
                raioX
                rotulos
                acidentes
                marcadorAtivo={marcador}
                sexo={e.sexo || null}
              />
              {e.sistema === "articular" ? (
                // articulações acendem os seus ossos; nas outras peças o osso é contexto
                <SistemaModelo
                  sistema="esqueletico"
                  comArticular
                  opacidade={e.tipo === "articulacao" ? 0.45 : 1}
                  selecionada={selecionada}
                  raioX
                  rotulos={e.tipo === "articulacao"}
                />
              ) : (
                e.sistema !== "esqueletico" && (
                  <SistemaModelo sistema="esqueletico" opacidade={0.14} />
                )
              )}
              {e.sistema === "genital-feminino" && (
                // o contorno do corpo feminino ajuda a situar vulva e mamas
                <SistemaModelo sistema="tegumentar" opacidade={0.1} sexo="feminino" />
              )}
            </Cena>
            <DicaPassar dica={dica} />
            <Carregando />
          </figure>

          <div className="linha" style={{ marginTop: 10 }}>
            {e.lados.length > 1 &&
              [
                ["", "Ambos os lados"],
                ...e.lados.map((l) => [l, "Lado " + nomeDoLado(l)]),
              ].map(([l, nome]) => (
                <button
                  key={l || "ambos"}
                  className={"chip" + (lado === l ? " on" : "")}
                  onClick={() => setLado(l)}
                >
                  {nome}
                </button>
              ))}
            <span className="esp" />
            <Link
              className="btn sm"
              to={`/atlas?sel=${e.id}${lado ? "&lado=" + lado : ""}`}
            >
              Abrir no atlas 3D
            </Link>
          </div>
          {e.referencia && !e.temModelo && (
            <p className="aviso-ref peq">
              Este osso não existe na base de modelos (BodyParts3D), então não tem peça
              própria no 3D. O destaque mostra o{" "}
              <b>{ESTRUTURA_POR_ID[e.referencia]?.nome.toLowerCase()}</b>, onde ele fica.
            </p>
          )}
          {e.acidentes?.some((a) => a.marcador) && (
            <p className="peq mut" style={{ marginTop: 8 }}>
              Clique num acidente marcado com ◉ para destacá-lo no modelo.
            </p>
          )}
        </div>

        {/* ---------- texto ---------- */}
        <article>
          <div className="linha peq mut" style={{ gap: 8 }}>
            <Amostra sistema={e.sistema} />
            {sistema.nome} · {e.regiao}
          </div>

          <p style={{ fontSize: 19, fontFamily: "var(--serif)", marginTop: 10 }}>
            {e.resumo}
          </p>

          {e.modelo && <p className="aviso">No modelo 3D: {e.modelo}</p>}

          <Secao titulo="Descrição">{e.descricao}</Secao>

          {e.tipo === "articulacao" && (
            <section className="ficha-secao">
              <h3>Artrologia</h3>
              <table className="tabela-musculo">
                <tbody>
                  <tr>
                    <th>Classificação</th>
                    <td>{e.classificacao}</td>
                  </tr>
                  <tr>
                    <th>Ossos</th>
                    <td>
                      {e.ossos.map((o, i) => (
                        <span key={o}>
                          {i > 0 && ", "}
                          <Link to={`/estrutura/${o}`}>{ESTRUTURA_POR_ID[o]?.nome}</Link>
                        </span>
                      ))}
                    </td>
                  </tr>
                  <tr>
                    <th>Movimentos</th>
                    <td>{e.movimentos}</td>
                  </tr>
                  <tr>
                    <th>Músculos</th>
                    <td>{e.musculos}</td>
                  </tr>
                </tbody>
              </table>
              <h3 style={{ marginTop: 14 }}>Ligamentos e estruturas acessórias</h3>
              <ul>
                {e.ligamentos.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </section>
          )}

          {(e.tipo === "grupo" || e.tipo === "articulacao") && e.filhos.length > 0 && (
            <Secao
              titulo={`${e.tipo === "articulacao" ? "Peças no modelo 3D" : "Componentes"} (${e.filhos.length})`}
            >
              <ul className="lista-componentes">
                {e.filhos.map((f) => (
                  <li key={f}>
                    <Link to={`/estrutura/${f}`}>{ESTRUTURA_POR_ID[f].nome}</Link>
                    <span className="peq mut"> — {ESTRUTURA_POR_ID[f].resumo}</span>
                  </li>
                ))}
              </ul>
            </Secao>
          )}

          {ehMusculo && (
            <section className="ficha-secao">
              <h3>Fixações, ação e inervação</h3>
              <table className="tabela-musculo">
                <tbody>
                  <tr>
                    <th>Origem</th>
                    <td>{e.origem}</td>
                  </tr>
                  <tr>
                    <th>Inserção</th>
                    <td>{e.insercao}</td>
                  </tr>
                  <tr>
                    <th>Ação</th>
                    <td>{e.acao}</td>
                  </tr>
                  <tr>
                    <th>Inervação</th>
                    <td>{e.nervos}</td>
                  </tr>
                  <tr>
                    <th>Vascularização</th>
                    <td>{e.vasos}</td>
                  </tr>
                </tbody>
              </table>
            </section>
          )}

          <Fixacoes ficha={e} />

          {e.acidentes?.length > 0 && (
            <Secao
              titulo={`${e.sistema === "esqueletico" ? "Acidentes ósseos" : "Partes e estruturas"} (${e.acidentes.length})`}
            >
              <ListaDeAcidentes
                acidentes={e.acidentes}
                ativo={marcador}
                aoEscolher={setMarcador}
                destaque={acidentePedido}
              />
            </Secao>
          )}

          {e.pontos?.length > 0 && (
            <Secao
              titulo={
                e.tipo === "grupo" ? "Pontos principais" : "Acidentes e características"
              }
            >
              <ul>
                {e.pontos.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Secao>
          )}

          {e.animacao && (
            <section className="ficha-secao">
              <h3>Animação</h3>
              <p className="mut" style={{ marginTop: 0 }}>
                {(TEXTO_ANIMACAO[e.animacao] || TEXTO_ANIMACAO["/coracao"])[0]}
              </p>
              <Link className="btn pri" to={e.animacao}>
                {(TEXTO_ANIMACAO[e.animacao] || TEXTO_ANIMACAO["/coracao"])[1]}
              </Link>
            </section>
          )}

          <Secao titulo="Relações">{e.relacoes}</Secao>
          {!ehMusculo && <Secao titulo="Vascularização">{e.vasos}</Secao>}
          {!ehMusculo && e.nervos && e.nervos !== "—" && (
            <Secao titulo="Inervação">{e.nervos}</Secao>
          )}
          <Secao titulo="Correlação clínica">{e.clinica}</Secao>

          {QUESTOES_POR_FICHA[e.id] && (
            <section className="ficha-secao questoes-da-ficha">
              <h3>Questões sobre {e.nome.toLowerCase()}</h3>
              <p className="mut" style={{ marginTop: 0 }}>
                {QUESTOES_POR_FICHA[e.id].length}{" "}
                {QUESTOES_POR_FICHA[e.id].length === 1
                  ? "questão cita"
                  : "questões citam"}{" "}
                esta estrutura no banco do Anatomia em Questões.
              </p>
              <Link
                className="btn pri"
                to={`/questoes?ids=${QUESTOES_POR_FICHA[e.id].join(",")}&rotulo=${encodeURIComponent(e.nome)}`}
              >
                Praticar estas questões
              </Link>
            </section>
          )}

          {articulacoesDoOsso.length > 0 && (
            <Secao titulo="Articulações">
              <ul>
                {articulacoesDoOsso.map((a) => (
                  <li key={a.id}>
                    <Link to={`/estrutura/${a.id}`}>{a.nome}</Link>
                  </li>
                ))}
              </ul>
            </Secao>
          )}

          <section className="ficha-secao">
            <h3>Minhas anotações</h3>
            <textarea
              value={anotacoes[e.id] || ""}
              placeholder="Escreva aqui. Fica salvo neste navegador."
              onChange={(ev) => anotar(e.id, ev.target.value)}
              aria-label="Anotações"
            />
          </section>

          <nav className="linha" style={{ marginTop: 18 }}>
            {anterior && (
              <Link className="btn" to={`/estrutura/${anterior.id}`}>
                ← {anterior.nome}
              </Link>
            )}
            <span className="esp" />
            {proxima && (
              <Link className="btn" to={`/estrutura/${proxima.id}`}>
                {proxima.nome} →
              </Link>
            )}
          </nav>
        </article>
      </div>
    </main>
  );
}
