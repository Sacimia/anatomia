import { useState } from "react";
import { useApp } from "../AppContext";

/** Foto de uma questão; clicar abre o visualizador com zoom. */
export default function QuestionImage({ img, titulo }) {
  const { abrirVisualizador } = useApp();
  const [erro, setErro] = useState(false);

  const abrir = (e) => {
    if (e.target.tagName === "A") return; // clique no link "fonte"
    abrirVisualizador({ src: img.src, page: img.page, cr: img.cr, t: titulo, leg: [] });
  };

  return (
    <figure className="qi" onClick={abrir}>
      {erro ? (
        <div className="imgerr">
          Não foi possível carregar a foto (é preciso internet).
          <br />
          <a
            style={{ color: "#9cc0ff" }}
            target="_blank"
            rel="noreferrer"
            href={img.page}
          >
            Abrir no Wikimedia Commons
          </a>
        </div>
      ) : (
        <img
          loading="lazy"
          src={img.src}
          alt="Foto anatômica"
          onError={() => setErro(true)}
        />
      )}
      <figcaption>
        {img.cr} ·{" "}
        <a target="_blank" rel="noreferrer" href={img.page}>
          fonte
        </a>
      </figcaption>
    </figure>
  );
}
