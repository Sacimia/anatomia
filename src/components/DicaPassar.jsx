import { ESTRUTURA_POR_ID } from "../data/estruturas";
import { nomeDoLado } from "../lib/texto";

/** Nome da estrutura sob o cursor, seguindo o mouse. */
export default function DicaPassar({ dica }) {
  if (!dica) return null;
  const ficha = ESTRUTURA_POR_ID[dica.dados.id];
  if (!ficha) return null;
  return (
    <div className="dica-passar" style={{ left: dica.x + 14, top: dica.y + 12 }}>
      {ficha.nome}
      {dica.dados.lado && ` (${nomeDoLado(dica.dados.lado)})`}
    </div>
  );
}
