import { NIVEIS } from "../lib/constants";

/** Cinco barrinhas indicando o nível de dificuldade. */
export default function Level({ n }) {
  return (
    <span className="lvl" title={`Nível ${n}: ${NIVEIS[n]}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <i key={i} className={i <= n ? "f" : ""} />
      ))}
    </span>
  );
}
