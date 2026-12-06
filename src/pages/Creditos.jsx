// Créditos, licenças, referências e notas sobre o projeto.

import { ESTRUTURAS } from "../data/estruturas";

export default function Creditos() {
  return (
    <main className="pagina" style={{ maxWidth: 820 }}>
      <div className="prancha-topo">
        <div className="prancha-num">Colofão</div>
        <h1>Créditos e referências</h1>
      </div>

      <section className="ficha-secao">
        <h3>Modelos 3D</h3>
        <p>
          Os modelos tridimensionais derivam do <b>BodyParts3D</b>, © 2008 Life Science
          Integrated Database Center (DBCLS), Japão, reconstruídos a partir de imagens de
          ressonância magnética de um voluntário adulto do sexo masculino.
        </p>
        <p>
          Licença:{" "}
          <a
            href="https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en"
            target="_blank"
            rel="noreferrer"
          >
            Creative Commons Atribuição-CompartilhaIgual 2.1 Japão (CC BY-SA 2.1 JP)
          </a>
          . As malhas foram agrupadas por estrutura, simplificadas e convertidas para glTF
          neste projeto; esses arquivos derivados seguem a mesma licença.
        </p>
        <p className="peq mut">
          Cópia usada: repositório público Kevin-Mattheus-Moerman/BodyParts3D (versão 3.0,
          arquivos STL). O processamento está em <code>scripts/</code> no código-fonte.
        </p>
      </section>

      <section className="ficha-secao">
        <h3>Conteúdo das fichas</h3>
        <p>
          As {ESTRUTURAS.length} fichas foram redigidas para este atlas, em nível de
          graduação, seguindo a Terminologia Anatômica. Confira sempre com a bibliografia
          indicada pela sua disciplina.
        </p>
        <ul>
          <li>
            Moore KL, Dalley AF, Agur AMR. <i>Anatomia orientada para a clínica</i>.
          </li>
          <li>
            Netter FH. <i>Atlas de anatomia humana</i>.
          </li>
          <li>
            Standring S (ed.).{" "}
            <i>Gray's Anatomy: the anatomical basis of clinical practice</i>.
          </li>
          <li>
            Machado ABM, Haertel LM. <i>Neuroanatomia funcional</i>.
          </li>
          <li>
            Tortora GJ, Derrickson B. <i>Princípios de anatomia e fisiologia</i>.
          </li>
          <li>
            FIPAT. <i>Terminologia Anatomica</i>, 2ª ed.
          </li>
        </ul>
      </section>

      <section className="ficha-secao">
        <h3>Limitações</h3>
        <ul>
          <li>
            O modelo representa um único indivíduo masculino; não mostra variações
            anatômicas nem o sistema genital feminino.
          </li>
          <li>
            Nervos periféricos, linfonodos, glândula tireoide e vários vasos menores não
            fazem parte do conjunto de malhas.
          </li>
          <li>
            As malhas foram simplificadas para rodar em computadores modestos; detalhes
            finos de superfície podem estar suavizados.
          </li>
        </ul>
      </section>

      <section className="ficha-secao">
        <h3>Tecnologia</h3>
        <p className="peq">
          React, three.js com @react-three/fiber e @react-three/drei, zustand, React
          Router e Vite. Fontes EB Garamond e Source Sans 3 (SIL Open Font License),
          embutidas no site.
        </p>
      </section>
    </main>
  );
}
