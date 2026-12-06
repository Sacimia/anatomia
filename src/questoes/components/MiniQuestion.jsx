import Level from "./Level";
import { nomeCurto, previaQuestao } from "../lib/utils";

/** Linha compacta de questão (usada na página inicial). */
export default function MiniQuestion({ q, onClick }) {
  return (
    <div className="mini" onClick={onClick}>
      <span className="tag t">{nomeCurto(q.s)}</span>
      <p>{previaQuestao(q)}</p>
      <Level n={q.n} />
    </div>
  );
}
