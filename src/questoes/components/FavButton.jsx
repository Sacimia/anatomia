import { useApp } from "../AppContext";

/** Estrela para favoritar/desfavoritar uma questão. */
export default function FavButton({ id }) {
  const { S, update } = useApp();
  const ativa = !!S.fav[id];

  const alternar = (e) => {
    e.stopPropagation();
    update((d) => {
      if (d.fav[id]) delete d.fav[id];
      else d.fav[id] = 1;
    });
  };

  return (
    <button
      className={"star" + (ativa ? " on" : "")}
      aria-label="Favoritar"
      onClick={alternar}
    >
      ★
    </button>
  );
}
