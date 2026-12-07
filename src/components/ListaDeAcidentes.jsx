// Lista de acidentes ósseos agrupada por tipo (forames, processos, incisuras...).
// Acidentes marcados no modelo 3D aparecem com ◉; clicar neles destaca o ponto.

import { TIPOS_DE_ACIDENTE } from "../data/estruturas/esqueletico";

export default function ListaDeAcidentes({
  acidentes,
  compacta = false,
  ativo,
  aoEscolher,
  destaque,
}) {
  const porTipo = Object.keys(TIPOS_DE_ACIDENTE)
    .map((tipo) => [tipo, acidentes.filter((a) => a.tipo === tipo)])
    .filter(([, lista]) => lista.length);

  return (
    <div className={"acidentes" + (compacta ? " compacta" : "")}>
      {porTipo.map(([tipo, lista]) => (
        <section key={tipo}>
          <h5>{TIPOS_DE_ACIDENTE[tipo]}</h5>
          <ul>
            {lista.map((a) => {
              const clicavel = a.marcador && aoEscolher;
              return (
                <li
                  key={a.nome}
                  className={
                    (a.marcador && a.marcador === ativo ? "ativo" : "") +
                    (destaque === a.nome ? " destaque" : "")
                  }
                  ref={
                    destaque === a.nome
                      ? (no) =>
                          no &&
                          setTimeout(
                            () => no.scrollIntoView({ behavior: "smooth", block: "center" }),
                            200,
                          )
                      : undefined
                  }
                >
                  {clicavel ? (
                    <button
                      className="acidente-nome"
                      onClick={() => aoEscolher(a.marcador)}
                    >
                      <span className="no3d" title="Marcado no modelo 3D">
                        ◉
                      </span>{" "}
                      {a.nome}
                    </button>
                  ) : (
                    <span className="acidente-nome">
                      {a.marcador && (
                        <span className="no3d" title="Marcado no modelo 3D">
                          ◉
                        </span>
                      )}{" "}
                      {a.nome}
                    </span>
                  )}
                  {!compacta && <span className="acidente-desc">{a.desc}</span>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
