// Créditos, licenças e referências.

import { D } from "../dados.js";

export async function render(el) {
  el.innerHTML = `
  <section class="pagina" style="max-width:820px">
    <h1>Créditos e referências</h1>
    <div class="ficha-secao"><h3>Autoria e direitos</h3>
      <p>© 2026 Sacimia. O código do site, as fichas, o banco de questões, o roteiro organizado e as
      ilustrações são de autoria própria, com todos os direitos reservados: use à vontade para estudar,
      mas não copie, republique ou redistribua sem autorização. Os modelos 3D seguem a licença aberta
      descrita abaixo. Detalhes no arquivo LICENSE do repositório.</p></div>
    <div class="ficha-secao"><h3>Modelos 3D</h3>
      <p>Os modelos tridimensionais derivam do <b>BodyParts3D</b>, © 2008 Life Science Integrated
      Database Center (DBCLS), Japão, reconstruídos a partir de ressonância magnética de um
      voluntário adulto do sexo masculino. Licença
      <a href="https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en" target="_blank" rel="noreferrer">Creative Commons Atribuição-CompartilhaIgual 2.1 Japão (CC BY-SA 2.1 JP)</a>.
      As malhas foram agrupadas por estrutura, simplificadas e convertidas para glTF; o corpo
      feminino, os cortes e o interior dos órgãos foram construídos a partir delas. Esses
      arquivos derivados seguem a mesma licença.</p>
    </div>
    <div class="ficha-secao"><h3>Conteúdo</h3>
      <p>As ${D.estruturas.length} fichas foram redigidas para este atlas, em nível de graduação,
      seguindo a Terminologia Anatômica. Confira sempre com a bibliografia da sua disciplina:</p>
      <ul>
        <li>Moore KL, Dalley AF, Agur AMR. <i>Anatomia orientada para a clínica</i>.</li>
        <li>Netter FH. <i>Atlas de anatomia humana</i>.</li>
        <li>Standring S (ed.). <i>Gray's Anatomy</i>.</li>
        <li>Machado ABM, Haertel LM. <i>Neuroanatomia funcional</i>.</li>
        <li>Tortora GJ, Derrickson B. <i>Princípios de anatomia e fisiologia</i>.</li>
        <li>Guyton AC, Hall JE. <i>Tratado de fisiologia médica</i>.</li>
      </ul>
    </div>
    <div class="ficha-secao"><h3>Tecnologia</h3>
      <p>HTML, CSS e JavaScript puros, sem etapa de compilação. Visualização 3D com
      <a href="https://threejs.org" target="_blank" rel="noreferrer">three.js</a> (licença MIT),
      incluído na pasta <code>js/vendor</code>.</p>
    </div>
    <div class="ficha-secao"><h3>Aviso</h3>
      <p>Material de estudo. Não substitui livros-texto, aulas práticas nem a orientação docente.</p>
    </div>
  </section>`;
}
