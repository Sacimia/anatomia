// Página inicial: frontispício do atlas com o esqueleto em 3D e os sistemas.

import { modoRoteiroLigado } from "../lib/modoRoteiro";
import { Link, useNavigate } from "react-router-dom";
import Cena from "../three/Cena";
import SistemaModelo from "../three/SistemaModelo";
import Carregando from "../components/Carregando";
import { SISTEMAS } from "../data/sistemas";
import { REGIOES_ESTUDO, estruturasDaRegiao } from "../data/regioes";
import { ESTRUTURAS } from "../data/estruturas";
import catalogo from "../data/lados.json";

const POR_SISTEMA = ESTRUTURAS.reduce((acc, e) => {
  acc[e.sistema] = (acc[e.sistema] || 0) + 1;
  return acc;
}, {});

const TOTAL_PECAS = Object.values(catalogo).reduce(
  (n, lados) => n + Math.max(1, lados.length),
  0,
);

export default function Inicio() {
  const navegar = useNavigate();

  return (
    <main className="pagina">
      <section className="capa">
        <div className="capa-texto">
          <div className="prancha-num">Frontispício</div>
          <h1>Atlas Anatômico Humano</h1>
          <p>
            Explore o corpo humano em três dimensões, a partir de modelos reconstruídos de
            imagens reais. Cada estrutura tem ficha em nível universitário: nomenclatura
            oficial, relações, vascularização, inervação e correlação clínica.
          </p>

          <div className="linha">
            <Link className="btn pri" to="/atlas">
              Abrir o atlas 3D
            </Link>
            {modoRoteiroLigado() ? (
              <Link className="btn" to="/roteiro">
                📋 Estudar para a prova
              </Link>
            ) : (
              <Link className="btn" to="/quiz">
                Simulado prático
              </Link>
            )}
          </div>
          <p className="capa-atalhos">
            <Link to="/estruturas">Índice de estruturas</Link>
            <Link to="/questoes">Questões</Link>
            <Link to="/revisao">Cartões de revisão</Link>
            <Link to="/atlas?sistema=tegumentar&corpo=feminino">Corpo feminino</Link>
          </p>

          <div className="numeros">
            <div>
              <b>{ESTRUTURAS.length}</b>
              <span>fichas de estudo</span>
            </div>
            <div>
              <b>{TOTAL_PECAS}</b>
              <span>peças 3D selecionáveis</span>
            </div>
            <div>
              <b>{SISTEMAS.length}</b>
              <span>sistemas</span>
            </div>
          </div>
        </div>

        <figure className="capa-figura" style={{ margin: 0 }}>
          <Cena
            girar
            vistaInicial="anterior"
            aoSelecionar={(d) => d && navegar(`/atlas?sel=${d.id}&lado=${d.lado}`)}
          >
            <SistemaModelo sistema="esqueletico" />
          </Cena>
          <Carregando />
          <figcaption>
            Fig. 1 — Esqueleto humano. Arraste para girar; clique num osso para abri-lo no
            atlas.
          </figcaption>
        </figure>
      </section>

      <section style={{ marginTop: 40 }}>
        <div className="prancha-topo">
          <div className="prancha-num">Sumário</div>
          <h2>Sistemas do corpo</h2>
        </div>
        <div className="grade g3">
          {SISTEMAS.map((s) => (
            <Link
              key={s.id}
              to={`/atlas?sistema=${s.id}`}
              className="cartao placa-sistema"
            >
              <span className="faixa" style={{ background: s.cor }} />
              <div>
                <h3>{s.nome}</h3>
                <p className="peq mut" style={{ marginBottom: 4 }}>
                  {s.descricao}
                </p>
                <span className="peq">{POR_SISTEMA[s.id]} estruturas →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 40 }}>
        <div className="prancha-topo">
          <div className="prancha-num">Topografia</div>
          <h2>Estudo por região</h2>
          <p className="mut" style={{ margin: 0 }}>
            Abre o atlas mostrando apenas as estruturas da região, de todos os sistemas.
          </p>
        </div>
        <div className="chips">
          {REGIOES_ESTUDO.map((r) => (
            <Link key={r.id} className="chip" to={`/atlas?regiao=${r.id}`}>
              {r.nome} <span className="mut">· {estruturasDaRegiao(r.id).length}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="grade g3" style={{ marginTop: 40 }}>
        <div>
          <h3>Visualizador 3D</h3>
          <p className="mut">
            Ligue e desligue sistemas, ajuste a transparência, isole estruturas, aplique
            planos de corte sagital, coronal e transversal e afaste as peças na vista
            explodida.
          </p>
        </div>
        <div>
          <h3>Fichas de estudo</h3>
          <p className="mut">
            Nome em português e latim, acidentes anatômicos, relações topográficas,
            vascularização, inervação e clínica. Músculos com origem, inserção, ação e
            inervação. Suas anotações ficam salvas no navegador.
          </p>
        </div>
        <div>
          <h3>Quiz e revisão espaçada</h3>
          <p className="mut">
            Identifique estruturas no modelo em quizzes por sistema ou revise com cartões
            3D: os que você erra voltam logo, os que domina espaçam cada vez mais.
          </p>
        </div>
      </section>
    </main>
  );
}
